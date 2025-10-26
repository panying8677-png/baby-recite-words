import { EMOJI_MAP } from '../data/emojiMap'

export function resolveEmoji(item) {
  if (!item) return ''
  if (item.emoji) return item.emoji
  const key = (item.en || item.name || '').toLowerCase()
  return EMOJI_MAP[key] || ''
}

// 兼容：如果存在自定义图片也视为“可渲染”
export function hasRenderableEmoji(item) {
  return !!resolveEmoji(item) || !!(item && item.icon)
}