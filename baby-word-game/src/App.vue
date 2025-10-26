<script setup>
</script>

<template>
  <div class="layout">
    <nav class="topbar">
      <router-link to="/levels" class="logo">宝宝找找看</router-link>
      <div class="nav-actions">
        <router-link to="/levels">关卡选择</router-link>
        <router-link to="/about">关于</router-link>
      </div>
    </nav>
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
* { box-sizing: border-box; }
.layout { min-height: 100vh; background: #f0f8ff; }
.topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 16px; background: #fff; border-bottom: 1px solid #e0e0e0;
}
.topbar a { text-decoration: none; color: #333; }
.logo { font-weight: 700; color: #1976D2; }
.nav-actions { display: flex; gap: 12px; }
.content { max-width: clamp(720px, 92vw, 1024px); margin: 0 auto; padding: 16px; }
</style>
