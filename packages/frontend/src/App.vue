<template>
  <div class="app-container">
    <router-view />
    <nav class="bottom-nav" v-if="showNav">
      <router-link 
        v-for="item in navItems" 
        :key="item.path"
        :to="item.path"
        class="nav-item"
        :class="{ active: $route.path === item.path }"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <span class="nav-label">{{ item.label }}</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { path: '/', icon: '🏠', label: '首页' },
  { path: '/artists', icon: '👩‍🎨', label: '美甲师' },
  { path: '/bookings', icon: '📅', label: '预约' },
  { path: '/profile', icon: '👤', label: '我的' },
]

const showNav = computed(() => {
  const paths = ['/', '/artists', '/bookings', '/profile']
  return paths.includes(route.path)
})
</script>

<style scoped>
.app-container {
  min-height: 100vh;
  background: var(--pop-bg);
  padding-bottom: 70px;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 70px;
  background: var(--pop-white);
  border-top: 4px solid var(--pop-black);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 1000;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  padding: 8px 16px;
  transition: transform 0.2s;
}

.nav-item:active {
  transform: scale(0.95);
}

.nav-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.nav-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--pop-black);
}

.nav-item.active .nav-label {
  color: var(--pop-pink);
}

.nav-item.active {
  position: relative;
}

.nav-item.active::after {
  content: '';
  position: absolute;
  top: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 4px;
  background: var(--pop-pink);
}
</style>
