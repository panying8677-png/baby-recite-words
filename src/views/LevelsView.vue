<template>
  <div class="levels-page">
    <header class="header">
      <h1>关卡选择</h1>
      <p>共 {{ TOTAL_LEVELS }} 关 · 已完成 {{ progress.completedCount }} 关</p>
    </header>

    <section class="themes">
      <div v-for="(t, ti) in themes" :key="t.key" class="theme-card">
        <div class="theme-head">
          <h2 class="theme-title">{{ t.name }}</h2>
          <span class="theme-sub">第 {{ ti + 1 }} 主题 · 共 {{ levelsPerTheme[ti] }} 关</span>
        </div>
        <div class="levels-grid">
          <router-link
            v-for="li in levelsPerTheme[ti]"
            :key="li"
            class="level-btn"
            :class="{ completed: progress.isCompleted(toIndex(ti, li)) }"
            :to="{ name: 'play', params: { index: toIndex(ti, li) } }"
          >
            <span class="num">{{ li }}</span>
            <span v-if="progress.isCompleted(toIndex(ti, li))" class="check">✓</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { themes } from '../data/themes'
import { LEVELS_PLAN as levelsPerTheme, TOTAL_LEVELS, getThemeStartIndex } from '../levelEngine'
import { useProgressStore } from '../stores/progress'

const progress = useProgressStore()

const toIndex = (themeIndex, levelNum) => getThemeStartIndex(themeIndex) + (levelNum - 1)
</script>

<style scoped>
.levels-page {
  max-width: clamp(720px, 96vw, 1024px);
  margin: 0 auto;
  padding: 20px;
}
.header {
  text-align: center;
  margin-bottom: 20px;
}
.header h1 {
  color: #1976D2;
  margin: 0;
}
.themes {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
.theme-card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 16px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.06);
}
.theme-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
}
.theme-title { color: #333; }
.theme-sub { color: #999; font-size: 0.9em; }
.levels-grid {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 8px;
}
.level-btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  padding: 8px 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  color: #333;
  text-decoration: none;
  background: #fafafa;
}
.level-btn:hover { background: #f0f0f0; }
.level-btn.completed { border-color: #4CAF50; background: #e8f5e8; color: #2e7d32; }
.num { font-weight: 600; }
.check { color: #4CAF50; font-weight: bold; }

@media (max-width: 1024px) {
  .levels-grid { grid-template-columns: repeat(8, 1fr); }
}
@media (max-width: 900px) {
  .levels-grid { grid-template-columns: repeat(5, 1fr); }
}
</style>