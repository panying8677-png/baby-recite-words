<template>
  <div v-if="visible" class="modal-overlay" @click="replay">
    <div class="modal-content" @click.stop>
      <div class="success-icon">🎉</div>
      <h2 class="success-title">宝宝真棒！</h2>
      <p class="success-message">你找到了所有的物品！</p>
      <div class="buttons">
        <button v-if="hasNext" @click="next" class="next-button">下一关</button>
        <button @click="replay" class="close-button">再玩一次</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  visible: {
    type: Boolean,
    required: true
  },
  hasNext: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'next', 'replay'])

const replay = () => {
  emit('replay')
  emit('close') // 兼容旧用法
}
const next = () => emit('next')
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  border-radius: 20px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  max-width: 420px;
  width: 90%;
}

.success-icon {
  font-size: 4em;
  margin-bottom: 20px;
}

.success-title {
  color: #4CAF50;
  margin-bottom: 15px;
  font-size: 2em;
}

.success-message {
  color: #666;
  margin-bottom: 25px;
  font-size: 1.1em;
}

.buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.close-button, .next-button {
  border: none;
  padding: 12px 24px;
  border-radius: 25px;
  font-size: 1em;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.close-button {
  background-color: #4CAF50;
  color: white;
}
.close-button:hover { background-color: #45a049; }

.next-button {
  background-color: #1976D2;
  color: white;
}
.next-button:hover { background-color: #1565C0; }
</style>