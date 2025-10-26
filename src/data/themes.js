import { extraThemes } from './themes_extra'
import wordsLarge from './words_large.json'

// 3.5岁起适用的词汇主题，后续可持续扩展
// 每个主题包含若干词条：中文名、英文、emoji（用于生成器表现）

export const baseThemes = [
  {
    key: '动物',
    name: '小动物乐园',
    items: [
      { name: '牛', en: 'cow', emoji: '🐄' },
      { name: '猪', en: 'pig', emoji: '🐷' },
      { name: '羊', en: 'sheep', emoji: '🐑' },
      { name: '狗', en: 'dog', emoji: '🐶' },
      { name: '猫', en: 'cat', emoji: '🐱' },
      { name: '鸡', en: 'chicken', emoji: '🐔' },
      { name: '鸭', en: 'duck', emoji: '🦆' },
      { name: '马', en: 'horse', emoji: '🐴' },
      { name: '鸟', en: 'bird', emoji: '🐦' },
      { name: '鱼', en: 'fish', emoji: '🐟' },
      { name: '猴子', en: 'monkey', emoji: '🐒' },
      { name: '熊', en: 'bear', emoji: '🐻' }
    ]
  },
  {
    key: '水果',
    name: '水果派对',
    items: [
      { name: '苹果', en: 'apple', emoji: '🍎' },
      { name: '香蕉', en: 'banana', emoji: '🍌' },
      { name: '橙子', en: 'orange', emoji: '🍊' },
      { name: '草莓', en: 'strawberry', emoji: '🍓' },
      { name: '葡萄', en: 'grape', emoji: '🍇' },
      { name: '西瓜', en: 'watermelon', emoji: '🍉' },
      { name: '梨', en: 'pear', emoji: '🍐' },
      { name: '桃子', en: 'peach', emoji: '🍑' },
      { name: '菠萝', en: 'pineapple', emoji: '🍍' },
      { name: '柠檬', en: 'lemon', emoji: '🍋' },
      { name: '樱桃', en: 'cherry', emoji: '🍒' },
      { name: '猕猴桃', en: 'kiwi', emoji: '🥝' }
    ]
  },
  {
    key: '交通',
    name: '交通工具城',
    items: [
      { name: '汽车', en: 'car', emoji: '🚗' },
      { name: '公交车', en: 'bus', emoji: '🚌' },
      { name: '火车', en: 'train', emoji: '🚆' },
      { name: '自行车', en: 'bicycle', emoji: '🚲' },
      { name: '飞机', en: 'airplane', emoji: '✈️' },
      { name: '船', en: 'ship', emoji: '🚢' },
      { name: '摩托车', en: 'motorcycle', emoji: '🏍️' },
      { name: '出租车', en: 'taxi', emoji: '🚖' },
      { name: '卡车', en: 'truck', emoji: '🚚' },
      { name: '救护车', en: 'ambulance', emoji: '🚑' },
      { name: '消防车', en: 'fire engine', emoji: '🚒' },
      { name: '警车', en: 'police car', emoji: '🚓' }
    ]
  },
  {
    key: '食物',
    name: '美味餐厅',
    items: [
      { name: '面包', en: 'bread', emoji: '🍞' },
      { name: '牛奶', en: 'milk', emoji: '🥛' },
      { name: '鸡蛋', en: 'egg', emoji: '🥚' },
      { name: '米饭', en: 'rice', emoji: '🍚' },
      { name: '面条', en: 'noodles', emoji: '🍜' },
      { name: '汤', en: 'soup', emoji: '🍲' },
      { name: '奶酪', en: 'cheese', emoji: '🧀' },
      { name: '蛋糕', en: 'cake', emoji: '🍰' },
      { name: '糖果', en: 'candy', emoji: '🍬' },
      { name: '汉堡', en: 'hamburger', emoji: '🍔' },
      { name: '披萨', en: 'pizza', emoji: '🍕' },
      { name: '冰淇淋', en: 'ice cream', emoji: '🍦' }
    ]
  },
  {
    key: '自然',
    name: '自然世界',
    items: [
      { name: '太阳', en: 'sun', emoji: '☀️' },
      { name: '云', en: 'cloud', emoji: '☁️' },
      { name: '雨', en: 'rain', emoji: '🌧️' },
      { name: '雪', en: 'snow', emoji: '❄️' },
      { name: '树', en: 'tree', emoji: '🌳' },
      { name: '花', en: 'flower', emoji: '🌸' },
      { name: '山', en: 'mountain', emoji: '⛰️' },
      { name: '河', en: 'river', emoji: '🏞️' },
      { name: '月亮', en: 'moon', emoji: '🌙' },
      { name: '星星', en: 'star', emoji: '⭐' },
      { name: '海洋', en: 'ocean', emoji: '🌊' },
      { name: '沙子', en: 'sand', emoji: '🏖️' }
    ]
  },
  {
    key: '家庭',
    name: '我的家人',
    items: [
      { name: '妈妈', en: 'mom', emoji: '👩' },
      { name: '爸爸', en: 'dad', emoji: '👨' },
      { name: '奶奶', en: 'grandma', emoji: '👵' },
      { name: '爷爷', en: 'grandpa', emoji: '👴' },
      { name: '哥哥', en: 'brother', emoji: '👦' },
      { name: '姐姐', en: 'sister', emoji: '👧' },
      { name: '弟弟', en: 'younger brother', emoji: '👦' },
      { name: '妹妹', en: 'younger sister', emoji: '👧' },
      { name: '宝宝', en: 'baby', emoji: '👶' },
      { name: '家庭', en: 'family', emoji: '👪' },
      { name: '叔叔', en: 'uncle', emoji: '🧔' },
      { name: '阿姨', en: 'aunt', emoji: '👩‍🦰' }
    ]
  },
  {
    key: '颜色',
    name: '颜色王国',
    items: [
      { name: '红色', en: 'red', emoji: '❤️' },
      { name: '橙色', en: 'orange', emoji: '🟧' },
      { name: '黄色', en: 'yellow', emoji: '💛' },
      { name: '绿色', en: 'green', emoji: '💚' },
      { name: '蓝色', en: 'blue', emoji: '💙' },
      { name: '紫色', en: 'purple', emoji: '💜' },
      { name: '粉色', en: 'pink', emoji: '🩷' },
      { name: '黑色', en: 'black', emoji: '⬛' },
      { name: '棕色', en: 'brown', emoji: '🟫' },
      { name: '灰色', en: 'gray', emoji: '◽' },
      { name: '金色', en: 'gold', emoji: '🟨' }
    ]
  },
  {
    key: '身体',
    name: '身体部位',
    items: [
      { name: '眼睛', en: 'eyes', emoji: '👀' },
      { name: '嘴巴', en: 'mouth', emoji: '👄' },
      { name: '手', en: 'hand', emoji: '✋' },
      { name: '脚', en: 'foot', emoji: '👣' },
      { name: '鼻子', en: 'nose', emoji: '👃' },
      { name: '耳朵', en: 'ear', emoji: '👂' },
      { name: '头', en: 'head', emoji: '🙂' },
      { name: '头发', en: 'hair', emoji: '💇' },
      { name: '牙齿', en: 'teeth', emoji: '🦷' },
      { name: '舌头', en: 'tongue', emoji: '👅' },
      { name: '膝盖', en: 'knee', emoji: '🦵' },
      { name: '手臂', en: 'arm', emoji: '💪' }
    ]
  },
  {
    key: '衣物',
    name: '衣柜世界',
    items: [
      { name: '上衣', en: 'shirt', emoji: '👕' },
      { name: '裤子', en: 'pants', emoji: '👖' },
      { name: '裙子', en: 'dress', emoji: '👗' },
      { name: '鞋子', en: 'shoes', emoji: '👟' },
      { name: '帽子', en: 'hat', emoji: '🎩' },
      { name: '袜子', en: 'socks', emoji: '🧦' },
      { name: '外套', en: 'coat', emoji: '🧥' },
      { name: '手套', en: 'gloves', emoji: '🧤' },
      { name: '围巾', en: 'scarf', emoji: '🧣' },
      { name: '包', en: 'bag', emoji: '👜' },
      { name: '背包', en: 'backpack', emoji: '🎒' },
      { name: '雨衣', en: 'raincoat', emoji: '🧥☔' }
    ]
  },
  {
    key: '学校',
    name: '学校用品',
    items: [
      { name: '书', en: 'book', emoji: '📖' },
      { name: '铅笔', en: 'pencil', emoji: '✏️' },
      { name: '钢笔', en: 'pen', emoji: '🖊️' },
      { name: '蜡笔', en: 'crayon', emoji: '🖍️' },
      { name: '尺子', en: 'ruler', emoji: '📏' },
      { name: '剪刀', en: 'scissors', emoji: '✂️' },
      { name: '书包', en: 'schoolbag', emoji: '🎒' },
      { name: '桌子', en: 'desk', emoji: '🪑' },
      { name: '胶水', en: 'glue', emoji: '🧴' },
      { name: '笔记本', en: 'notebook', emoji: '📒' },
      { name: '黑板', en: 'blackboard', emoji: '🖤' },
      { name: '粉笔', en: 'chalk', emoji: '🧱' }
    ]
  }
]

function groupBulkWordsToThemes(words) {
  const map = new Map()
  for (const w of (words || [])) {
    const key = w.themeKey || w.key || '其他'
    const name = w.themeName || key
    if (!map.has(key)) map.set(key, { key, name, items: [] })
    const items = map.get(key).items
    const exists = items.some(it => (
      (it.en && w.en && it.en === w.en) ||
      (it.name && w.name && it.name === w.name)
    ))
    if (!exists) {
      items.push({ name: w.name, en: w.en, emoji: w.emoji || '' })
    }
  }
  return Array.from(map.values())
}

function mergeItemsUnique(targetItems, newItems) {
  const out = Array.isArray(targetItems) ? targetItems.slice() : []
  for (const w of (newItems || [])) {
    const exists = out.some(it => (
      (it.en && w.en && it.en === w.en) ||
      (it.name && w.name && it.name === w.name)
    ))
    if (!exists) out.push({ name: w.name, en: w.en, emoji: w.emoji || '', icon: w.icon || '' })
  }
  return out
}

// 合并策略：
// - 将 words_large 聚合出的同名主题并入原主题，作为第5-7关注入内容
// - 将部分扩展主题按别名映射并入原主题（如“蔬菜园”“厨房与餐具”并入“食物”）
// - 若没有同名原主题则不并入，保留为独立主题
function stripExtTag(name) {
  return String(name || '')
    .replace(/（\s*扩展\s*）/g, '')
    .replace(/\(\s*扩展\s*\)/g, '')
    .trim()
}
const bulkThemes = groupBulkWordsToThemes(wordsLarge)
const baseMap = new Map(baseThemes.map(t => [t.key, { ...t }]))
for (const t of baseMap.values()) {
  t.name = stripExtTag(t.name)
}
const bulksRemain = []

for (const bt of (bulkThemes || [])) {
  const target = baseMap.get(bt.key)
  if (target) {
    target.injectRange = target.injectRange || [5, 7]
    target.injectItems = mergeItemsUnique(target.injectItems, bt.items || [])
  } else {
    bulksRemain.push({ ...bt, name: stripExtTag(bt.name) })
  }
}

const MERGE_ALIAS = {
  '蔬菜园': '食物',
  '厨房与餐具': '食物'
}

const extrasRemain = []
for (const ex of (extraThemes || [])) {
  const mergeKey = MERGE_ALIAS[ex.key] || ex.key
  const target = baseMap.get(mergeKey)
  if (target) {
    target.injectRange = target.injectRange || [5, 7]
    target.injectItems = mergeItemsUnique(target.injectItems, ex.items || [])
  } else {
    extrasRemain.push({ ...ex, name: stripExtTag(ex.name) })
  }
}

export const themes = [...Array.from(baseMap.values()), ...extrasRemain, ...bulksRemain]