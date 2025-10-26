import { defineStore } from 'pinia'

const STORAGE_KEY = 'bw_progress_v1'

function loadSet(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Set()
    const arr = JSON.parse(raw)
    if (Array.isArray(arr)) return new Set(arr)
  } catch {}
  return new Set()
}

function saveSet(set: Set<number>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)))
  } catch {}
}

export const useProgressStore = defineStore('progress', {
  state: () => ({
    completed: loadSet(),
  }),
  getters: {
    isCompleted: (state) => (index: number) => state.completed.has(index),
    completedCount: (state) => state.completed.size,
  },
  actions: {
    markCompleted(index: number) {
      if (!this.completed.has(index)) {
        this.completed.add(index)
        saveSet(this.completed)
      }
    },
    reset() {
      this.completed.clear()
      saveSet(this.completed)
    }
  }
})