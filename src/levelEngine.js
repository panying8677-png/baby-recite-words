import { themes } from './data/themes'
import { buildEmojiLevel } from './utils/emojiLevelFactory'
import { hasRenderableEmoji } from './utils/emojiResolver'

// 配置：每关物品数量与单物品最大出现次数
export const ITEMS_PER_LEVEL = 8
export const MAX_OCCUR_PER_ITEM = 3
export const DEFAULT_LEVELS_PER_THEME = 20

// 主题到场景风格的映射，确保不同主题呈现不同视觉
const THEME_STYLE_MAP = {
  '动物': ['farm', 'orchard', 'forest'],
  '水果': ['orchard', 'kitchen', 'forest'],
  '交通': ['city', 'river', 'night'],
  '食物': ['kitchen', 'city'],
  '自然': ['forest', 'beach', 'desert', 'river', 'night'],
  '家庭': ['city', 'forest'],
  '颜色': ['city', 'forest', 'beach'],
  '身体': ['classroom', 'city'],
  '衣物': ['city', 'forest'],
  '学校': ['classroom', 'city']
}

function mulberry32(seed) {
  let t = seed >>> 0
  return function () {
    t += 0x6D2B79F5
    let r = Math.imul(t ^ (t >>> 15), t | 1)
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function shuffle(arr, rng) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[i], a[j]]
  }
  return a
}

// 返回第一个可玩主题索引（至少有一个可渲染条目），若都不可玩返回 -1
function firstPlayableThemeIndex() {
  for (let i = 0; i < themes.length; i++) {
    if ((themes[i].items || []).filter(hasRenderableEmoji).length > 0) return i
  }
  return -1
}

// 按主题计算每主题可生成的关卡数量，使单物品出现次数不超过 MAX_OCCUR_PER_ITEM
export const LEVELS_PLAN = themes.map((t) => {
  const itemsCount = (t.items || []).filter(hasRenderableEmoji).length
  const injectCount = (t.injectItems || []).filter?.(hasRenderableEmoji)?.length || 0
  const totalCount = itemsCount + injectCount
  if (totalCount <= 0) return 0
  const maxByCap = Math.floor((itemsCount * MAX_OCCUR_PER_ITEM) / ITEMS_PER_LEVEL)
  const baseLevels = Math.max(1, Math.min(DEFAULT_LEVELS_PER_THEME, maxByCap))
  const minByInject = (t.injectRange && Array.isArray(t.injectRange)) ? (t.injectRange[1] || 0) : 0
  return Math.max(baseLevels, minByInject)
})

// 主题起始索引（前缀和）与总关卡数
export const THEME_STARTS = (() => {
  const starts = []
  let sum = 0
  for (let i = 0; i < themes.length; i++) {
    starts.push(sum)
    sum += LEVELS_PLAN[i]
  }
  return starts
})()

export const TOTAL_LEVELS = LEVELS_PLAN.reduce((acc, n) => acc + n, 0)

export function getThemeStartIndex(themeIndex) {
  return THEME_STARTS[themeIndex] || 0
}

export function getThemeAndLocalIndex(globalIndex) {
  let themeIndex = 0
  while (
    themeIndex < themes.length &&
    globalIndex >= (THEME_STARTS[themeIndex] + LEVELS_PLAN[themeIndex])
  ) {
    themeIndex++
  }
  const localIndex = globalIndex - THEME_STARTS[themeIndex]
  return { themeIndex, localIndex }
}

// 为每个主题生成更均匀的关卡物品分配表：
// - 总出现次数 N = 关卡数 * 每关物品数
// - 平均分配到每个物品，并在上限 MAX_OCCUR_PER_ITEM 内
// - 通过步进与偏移将同一物品的出现均匀分散到各关卡
const scheduleCache = new Map()

function buildThemeSchedule(themeIndex) {
  const theme = themes[themeIndex]
  const L = LEVELS_PLAN[themeIndex]
  if (L <= 0) return []
  const items = (theme.items || []).filter(hasRenderableEmoji)
  const M = items.length
  const N = L * ITEMS_PER_LEVEL
  const rng = mulberry32(10000 + themeIndex)

  // 出现次数均匀分配
  const base = Math.floor(N / M)
  const extra = N % M
  const order = shuffle([...Array(M).keys()], rng)
  const occCounts = new Array(M).fill(base)
  for (let k = 0; k < extra; k++) {
    occCounts[order[k]]++
  }
  for (let i = 0; i < M; i++) {
    occCounts[i] = Math.min(occCounts[i], MAX_OCCUR_PER_ITEM)
  }

  // 为每个关卡准备物品容器
  const bins = Array.from({ length: L }, () => [])
  const usedByItem = Array.from({ length: M }, () => new Set())

  // 将每个物品的出现尽量均匀分布到各关卡
  for (let i = 0; i < M; i++) {
    const occ = occCounts[i]
    if (occ <= 0) continue

    const step = Math.max(1, Math.floor(L / occ))
    const offset = Math.floor(rng() * L)

    for (let t = 0; t < occ; t++) {
      let pos = (offset + t * step) % L
      // 若碰到已满或重复关卡，向前寻找下一个有空位且未使用该物品的关卡
      let tries = 0
      while (
        (bins[pos].length >= ITEMS_PER_LEVEL || usedByItem[i].has(pos)) &&
        tries < L
      ) {
        pos = (pos + 1) % L
        tries++
      }
      // 放入该关卡
      bins[pos].push(items[i])
      usedByItem[i].add(pos)
    }
  }

  // 注入：若主题声明 injectRange 与 injectItems，将其优先填充到指定关卡
  if (Array.isArray(theme.injectItems) && Array.isArray(theme.injectRange)) {
    const start = Math.max(0, (theme.injectRange[0] || 5) - 1)
    const end = Math.min(L - 1, (theme.injectRange[1] || 7) - 1)
    const injects = (theme.injectItems || []).filter(hasRenderableEmoji)
    for (let li = start; li <= end; li++) {
      const level = bins[li]
      const existEn = new Set(level.map(it => it.en))
      for (const it of injects) {
        if (!existEn.has(it.en)) {
          level.unshift(it)
          existEn.add(it.en)
          if (level.length > ITEMS_PER_LEVEL) {
            level.pop()
          }
        }
      }
    }
  }

  // 断言：所有关卡应该填满 ITEMS_PER_LEVEL 个物品；若不足则用随机补齐（理论上不会出现）
  for (let li = 0; li < L; li++) {
    while (bins[li].length < ITEMS_PER_LEVEL) {
      const pickIdx = Math.floor(rng() * M)
      // 避免同一关重复同一物品
      const picked = items[pickIdx]
      if (!bins[li].includes(picked)) bins[li].push(picked)
    }
    // 若超过则截断到 ITEMS_PER_LEVEL（极少发生）
    if (bins[li].length > ITEMS_PER_LEVEL) {
      bins[li] = bins[li].slice(0, ITEMS_PER_LEVEL)
    }
  }

  // 生成每关具体物品（含唯一 id）
  const startIndex = getThemeStartIndex(themeIndex)
  const levels = bins.map((levelItems, li) => {
    return levelItems.map((it, i) => ({
      ...it,
      id: `${theme.key}-${it.en}-${startIndex + li}-${i}`
    }))
  })

  return levels
}

function getThemeSchedule(themeIndex) {
  if (scheduleCache.has(themeIndex)) return scheduleCache.get(themeIndex)
  const schedule = buildThemeSchedule(themeIndex)
  scheduleCache.set(themeIndex, schedule)
  return schedule
}

// 根据全局索引生成稳定的关卡（相同索引生成一致内容）
export function getLevelByIndex(index) {
  let { themeIndex, localIndex } = getThemeAndLocalIndex(index)
  if (themeIndex >= themes.length || LEVELS_PLAN[themeIndex] <= 0) {
    const fp = firstPlayableThemeIndex()
    themeIndex = fp >= 0 ? fp : 0
    localIndex = 0
  }
  const theme = themes[themeIndex]
  const schedule = getThemeSchedule(themeIndex)
  const styles = THEME_STYLE_MAP[theme.key] || ['forest']
  const style = styles[localIndex % styles.length]
  const metaName = `${theme.name} · 第 ${localIndex + 1} 关`
  const seed = 1000 + index
  const levelItems = (schedule[localIndex] || (theme.items || []).filter(hasRenderableEmoji).slice(0, ITEMS_PER_LEVEL))
  const { image, items } = buildEmojiLevel(metaName, levelItems, seed, style)
  return {
    id: index + 1,
    name: metaName,
    image,
    items
  }
}