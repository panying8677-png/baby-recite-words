<template>
  <div class="game-scene">
    <div class="scene-wrapper" ref="wrapper">
      <img
        ref="sceneImage"
        :src="imageError ? fallbackSrc : actualSrc"
        alt="游戏场景"
        @click="handleClick"
        @error="onError"
        @load="updateBadgePositions"
        class="scene-image"
      />
      <div
        v-for="pos in badgePositions"
        :key="pos.id"
        class="found-badge"
        :style="{ left: pos.left + 'px', top: pos.top + 'px' }"
        aria-hidden="true"
      >✓</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  image: {
    type: String,
    required: true
  },
  items: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['found'])

const sceneImage = ref(null)
const wrapper = ref(null)
const imageError = ref(false)
const fallbackSrc = '/farm-scene.jpg'
const actualSrc = computed(() => props.image || fallbackSrc)

const badgePositions = ref([])

const onError = () => {
  imageError.value = true
}

function updateBadgePositions() {
  const el = sceneImage.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const naturalW = el.naturalWidth || rect.width || 800
  const naturalH = el.naturalHeight || rect.height || 600
  const ratioX = rect.width / naturalW
  const ratioY = rect.height / naturalH

  const arr = []
  for (const item of props.items) {
    if (!item.isFound) continue
    const { hotspot } = item
    if (!hotspot) continue
    const cx = hotspot.x + hotspot.w / 2
    const cy = hotspot.y + hotspot.h / 2
    arr.push({ id: item.id, left: cx * ratioX, top: cy * ratioY })
  }
  badgePositions.value = arr
}

const handleClick = (event) => {
  const el = sceneImage.value
  if (!el) return

  const rect = el.getBoundingClientRect()
  const naturalW = el.naturalWidth || rect.width
  const naturalH = el.naturalHeight || rect.height
  const scaleX = naturalW / rect.width
  const scaleY = naturalH / rect.height

  const x = (event.clientX - rect.left) * scaleX
  const y = (event.clientY - rect.top) * scaleY

  // 命中未找到的物品热点则发出 found 事件
  for (const item of props.items) {
    if (item.isFound) continue
    const { hotspot } = item
    if (!hotspot) continue
    if (
      x >= hotspot.x &&
      x <= hotspot.x + hotspot.w &&
      y >= hotspot.y &&
      y <= hotspot.y + hotspot.h
    ) {
      emit('found', item.id)
      break
    }
  }
}

onMounted(() => {
  nextTick(() => updateBadgePositions())
  window.addEventListener('resize', updateBadgePositions)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateBadgePositions)
})

watch(() => props.items, () => updateBadgePositions(), { deep: true })
</script>

<style scoped>
.game-scene {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20px 0;
  flex-direction: column;
}

.scene-wrapper { position: relative; display: inline-block; }

.scene-image {
  max-width: 100%;
  max-height: 500px;
  border: 3px solid #4CAF50;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.scene-image:hover {
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

.found-badge {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 24px;
  height: 24px;
  background: rgba(76, 175, 80, 0.95);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  border: 2px solid #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  pointer-events: none;
}
</style>