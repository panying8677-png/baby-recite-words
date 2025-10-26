// 通过 Emoji 生成 800x600 SVG 场景，并为每个目标生成热点
// 采用固定 4x2 网格，垂直居中，弱化背景，无树形与底端色带

import { resolveEmoji } from './emojiResolver'

function rng(seed) {
  let t = seed >>> 0
  return function () {
    t += 0x6D2B79F5
    let r = Math.imul(t ^ (t >>> 15), t | 1)
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function layoutPositions(n, seed) {
  // 使用规整网格布局：带边距、无抖动，确保位置整齐
  const r = rng(seed)
  const padX = 40
  const padY = 40
  const usableW = 800 - padX * 2
  const usableH = 600 - padY * 2
  const cols = Math.max(1, Math.ceil(Math.sqrt(n)))
  const rows = Math.max(1, Math.ceil(n / cols))
  const cellW = usableW / cols
  const cellH = usableH / rows
  const positions = []
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols)
    const col = i % cols
    positions.push({
      x: Math.round(padX + col * cellW + cellW / 2),
      y: Math.round(padY + row * cellH + cellH / 2),
      cellW,
      cellH
    })
  }
  return positions
}

function buildBackground(style) {
  const styles = {
    forest: '#D8F3DC',
    beach: '#FFF3B0',
    desert: '#F4D35E',
    river: '#A9DEF9',
    night: '#CDB4DB',
    city: '#E9ECEF',
    classroom: '#FAF3DD',
    orchard: '#E6F4EA',
    farm: '#F5E6CC',
    kitchen: '#FFE8D6'
  }
  const fill = styles[style] || '#E9ECEF'
  return `<rect x="0" y="0" width="800" height="600" fill="${fill}" />`
}

function dedupeItems(items) {
  const seen = new Set()
  const out = []
  for (const it of (items || [])) {
    const key = (it.en || it.name || it.id || '').toLowerCase()
    if (!key) {
      out.push(it)
      continue
    }
    if (seen.has(key)) continue
    seen.add(key)
    out.push(it)
  }
  return out
}

export function buildEmojiLevel(title, items, seed = 1234, style = 'forest') {
  const itemsUnique = dedupeItems(items)
  const pos = layoutPositions(itemsUnique.length, seed)
  const bg = buildBackground(style)
  const parts = [bg]

  const SCALE = 1.5
  // 热区尺寸基于单元格计算，整体放大 1.5 倍
  const boxW = (pos[0]?.cellW || 200) * 0.6 * SCALE
  const boxH = (pos[0]?.cellH || 200) * 0.6 * SCALE

  for (let i = 0; i < itemsUnique.length; i++) {
    const it = itemsUnique[i]
    const p = pos[i]
    const emoji = resolveEmoji(it)
    if (it.icon) {
      const href = it.icon
      const size = Math.min(boxW, boxH)
      parts.push(
        `<image href="${href}" x="${p.x - size / 2}" y="${p.y - size / 2}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" />`
      )
    } else {
      const fontSize = Math.floor(Math.min(boxW, boxH) * 0.6)
      parts.push(
        `<text x="${p.x}" y="${p.y}" font-size="${fontSize}" text-anchor="middle" dominant-baseline="central">${emoji}</text>`
      )
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">${parts.join('')}</svg>`
  const image = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)

  // 输出包含热点与初始状态的数据结构，放大后的点击范围
  const itemsOut = itemsUnique.map((it, i) => {
    const p = pos[i]
    return {
      id: it.id,
      name: it.name,
      en: it.en,
      emoji: resolveEmoji(it),
      icon: it.icon || '',
      isFound: false,
      hotspot: {
        x: Math.round(p.x - boxW / 2),
        y: Math.round(p.y - boxH / 2),
        w: Math.round(boxW),
        h: Math.round(boxH)
      }
    }
  })

  return { image, items: itemsOut }
}