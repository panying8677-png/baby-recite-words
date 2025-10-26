<template>
  <div class="item-list">
    <h3>找找看：</h3>
    <ul class="items">
      <li
        v-for="item in displayItems"
        :key="item.id"
        :class="{ 'found': item.isFound, 'selected': item.id === selectedId }"
        class="item"
        role="button"
        tabindex="0"
        @click="onSelectAndSpeakEn(item)"
        @keydown.enter.prevent="onSelectAndSpeakEn(item)"
        @keydown.space.prevent="onSelectAndSpeakEn(item)"
      >
        <span
          class="item-name"
          tabindex="0"
          @click="onSelectAndSpeakEn(item)"
          @keydown.enter.prevent="onSelectAndSpeakEn(item)"
          @keydown.space.prevent="onSelectAndSpeakEn(item)"
        >
          {{ item.name }}
          <span
            v-if="displayEn(item)"
            class="en"
            tabindex="0"
            @click="onSelectAndSpeakEn(item)"
            @keydown.enter.prevent="onSelectAndSpeakEn(item)"
            @keydown.space.prevent="onSelectAndSpeakEn(item)"
          >
            ({{ displayEn(item) }})
          </span>
        </span>
        <span
          class="speaker"
          title="点击发音"
          tabindex="0"
          @click="onSelectAndSpeakEn(item)"
          @keydown.enter.prevent="onSelectAndSpeakEn(item)"
          @keydown.space.prevent="onSelectAndSpeakEn(item)"
        >🔊</span>
        <span v-if="item.isFound" class="check-mark">✓</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  items: { type: Array, required: true },
  selectedId: { type: String, default: null }
})

const emit = defineEmits(['select'])

// 显示用的打乱顺序（稳定随机：随关卡而变，关卡内不变）
const displayItems = ref([])

function mulberry32(seed) {
  let t = seed >>> 0
  return function () {
    t += 0x6D2B79F5
    let r = Math.imul(t ^ (t >>> 15), t | 1)
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}
function seedFromIds(arr) {
  const s = arr.map(i => i.id).join('|')
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h || 1
}
function shuffleBySeed(arr, seed) {
  const rng = mulberry32(seed)
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
function refreshDisplayItems() {
  displayItems.value = shuffleBySeed(props.items, seedFromIds(props.items))
}

// 预加载系统语音
const voices = ref([])

onMounted(() => {
  const loadVoices = () => {
    voices.value = window.speechSynthesis ? window.speechSynthesis.getVoices() : []
  }
  loadVoices()
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = loadVoices
  }
  refreshDisplayItems()
})

// 当切换到新关卡（数组引用变化）时，重置打乱顺序；找到了物品不会触发此重置
watch(() => props.items, (nv, ov) => { if (nv !== ov) refreshDisplayItems() })

// 简单的中英映射，若数据里没有英文单词则用此表
const cn2en = { '奶牛': 'cow', '小猪': 'pig', '绵羊': 'sheep', '太阳': 'sun', '大树': 'tree' }

const displayEn = (item) => item.en || cn2en[item.name] || ''

const speak = (item, forceLang) => {
  try {
    const synth = window.speechSynthesis
    if (!synth) return
    if (!voices.value.length) voices.value = synth.getVoices() || []

    const textEn = item.en || cn2en[item.name] || ''
    const content = textEn
    if (!content || !content.trim()) return

    const utter = new SpeechSynthesisUtterance(content)
    const v = (voices.value || []).find(v => v.lang && v.lang.toLowerCase().startsWith('en'))
    if (v) utter.voice = v
    utter.lang = (v && v.lang) || 'en-US'
    utter.rate = 1.0
    utter.pitch = 1
    utter.volume = 1

    if (synth.speaking || synth.pending) synth.cancel()
    try { synth.resume && synth.resume() } catch {}
    synth.speak(utter)
  } catch (e) {
    console.warn('Speech synthesis failed:', e)
  }
}
const speakZh = (item) => speakEn(item)
const speakEn = (item) => speak(item, 'en')

const onSelectAndSpeakZh = (item) => {
  emit('select', item.id)
  speakZh(item)
}

const onSelectAndSpeakEn = (item) => {
  emit('select', item.id)
  speakEn(item)
}

</script>

<style scoped>
.item-list {
  background-color: #f9f9f9;
  border: 2px solid #ddd;
  border-radius: 10px;
  padding: 20px;
  margin: 20px 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.item-list h3 {
  margin-top: 0;
  color: #333;
  font-size: 1.2em;
  text-align: center;
}

.items {
  list-style: none;
  padding: 0;
  margin: 0;
}

.item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  margin: 5px 0;
  background-color: white;
  border-radius: 5px;
  border: 1px solid #e0e0e0;
  transition: all 0.3s ease;
  cursor: pointer;
}

.item.found {
  background-color: #e8f5e8;
  border-color: #4CAF50;
}

.item.selected {
  background-color: #e3f2fd;
  border-color: #1976D2;
}

.item-name {
  font-weight: 500;
  color: #333;
}
.item-name .en { margin-left: 6px; color: #666; font-size: 0.92em; }

.speaker {
  margin-left: 8px;
  color: #888;
}

.item:hover .speaker {
  color: #000;
}

.item.found .item-name {
  text-decoration: line-through;
  color: #666;
}

.check-mark {
  color: #4CAF50;
  font-weight: bold;
  font-size: 1.2em;
}
.item-name { cursor: pointer; }
.item-name .en { cursor: pointer; }
.speaker { cursor: pointer; }

</style>