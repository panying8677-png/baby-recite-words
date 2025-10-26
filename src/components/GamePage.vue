<template>
  <div class="game-page">
    <header class="game-header">
      <h1>宝宝找找看</h1>
      <p class="level-title">第 {{ currentLevelIndex + 1 }} / {{ totalLevels }} 关：{{ currentLevel.name }}</p>
      <div class="hint-message">{{ message }}</div>
    </header>

    <main class="game-content">
      <GameScene
        :image="currentLevel.image"
        :items="currentLevel.items"
        @found="onItemFound"
      />

      <ItemList :items="currentLevel.items" :selected-id="selectedId" @select="onSelect" />
    </main>

    <SuccessModal
      :visible="showSuccessModal"
      :has-next="currentLevelIndex < totalLevels - 1"
      @replay="resetGame"
      @next="gotoNextLevel"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProgressStore } from '../stores/progress'
import GameScene from './GameScene.vue'
import ItemList from './ItemList.vue'
import SuccessModal from './SuccessModal.vue'
import { getLevelByIndex, TOTAL_LEVELS } from '../levelEngine'

const route = useRoute()
const router = useRouter()
const progress = useProgressStore()

const totalLevels = TOTAL_LEVELS
const currentLevelIndex = ref(Number(route.params.index ?? 0))
const currentLevel = ref(getLevelByIndex(currentLevelIndex.value))
const showSuccessModal = ref(false)
const selectedId = ref(null)
const message = ref('请先在右侧选择一个中文名字')

function playBeep(freq = 400, duration = 0.12) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = freq
    osc.type = 'square'
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    gain.gain.setValueAtTime(0.15, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)
    osc.stop(ctx.currentTime + duration)
    setTimeout(() => ctx.close(), (duration + 0.08) * 1000)
  } catch {}
}
function playWrong() { playBeep(220, 0.12); setTimeout(() => playBeep(180, 0.12), 150) }

const onSelect = (itemId) => {
  selectedId.value = itemId
  const it = currentLevel.value.items.find(i => i.id === itemId)
  message.value = it ? `已选择：${it.name}${it.en ? ` (${it.en})` : ''}` : '已选择'
}

const onItemFound = (itemId) => {
  // 未选择任何词：提示并不给予通过
  if (!selectedId.value) {
    message.value = '请先选择要找的中文名字'
    playWrong()
    return
  }

  // 基于“物品类型”匹配（英文或中文名），允许重复物品任意一个被点击
  const clicked = currentLevel.value.items.find(i => i.id === itemId)
  const selected = currentLevel.value.items.find(i => i.id === selectedId.value)
  if (!clicked || !selected) {
    message.value = '出现了一点问题，请重试'
    playWrong()
    return
  }

  const keyClicked = (clicked.en || clicked.name || '').toLowerCase()
  const keySelected = (selected.en || selected.name || '').toLowerCase()

  // 选择错误目标：错误音效，不标记为找到
  if (keyClicked !== keySelected) {
    message.value = '不对哦，试试别的！'
    playWrong()
    return
  }

  // 选择正确：标记场景中被点击的物品为找到，并勾选对应的清单项
  if (!clicked.isFound) clicked.isFound = true
  if (!selected.isFound) selected.isFound = true

  selectedId.value = null
  message.value = ''

  if (currentLevel.value.items.every(i => i.isFound)) {
    progress.markCompleted(currentLevelIndex.value)
    showSuccessModal.value = true
  }
}

const resetGame = () => {
  currentLevel.value = getLevelByIndex(currentLevelIndex.value)
  selectedId.value = null
  message.value = '请先在右侧选择一个中文名字'
  showSuccessModal.value = false
}

const gotoNextLevel = () => {
  const next = currentLevelIndex.value < totalLevels - 1 ? currentLevelIndex.value + 1 : 0
  router.push({ name: 'play', params: { index: next } })
  selectedId.value = null
  message.value = '请先在右侧选择一个中文名字'
  showSuccessModal.value = false
}

watch(() => route.params.index, (val) => {
  const idx = Number(val ?? 0)
  currentLevelIndex.value = isNaN(idx) ? 0 : idx
  currentLevel.value = getLevelByIndex(currentLevelIndex.value)
  selectedId.value = null
  message.value = '请先在右侧选择一个中文名字'
  showSuccessModal.value = false
})
</script>

<style scoped>
.game-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f9f9f9;
}

.game-header {
  background-color: #fffae5;
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

.game-header h1 {
  margin: 0;
  font-size: 2rem;
  color: #ff7b00;
}

.level-title {
  margin-top: 8px;
  color: #666;
}

.hint-message { margin-top: 6px; color: #1976D2; min-height: 24px; }

.game-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  padding: 20px;
  max-width: clamp(720px, 96vw, 1024px);
  width: 100%;
  margin: 0 auto;
}

@media (max-width: 1024px) {
  .game-content { gap: 16px; }
}
@media (max-width: 900px) {
  .game-content {
    grid-template-columns: 1fr;
  }
}
</style>