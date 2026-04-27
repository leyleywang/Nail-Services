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
        <Icon :name="item.icon" :size="24" :color="isActive(item.path) ? 'var(--pop-pink)' : 'var(--pop-black)'" />
        <span class="nav-label">{{ item.label }}</span>
      </router-link>
    </nav>

    <TransitionGroup name="toast-list">
      <div v-for="toast in toastStore.topToasts" :key="toast.id" class="toast-wrapper toast-top">
        <Toast
          :visible="true"
          :message="toast.message"
          :type="toast.type"
          :position="toast.position"
          :closable="toast.closable"
          @close="toastStore.remove(toast.id)"
        />
      </div>
    </TransitionGroup>

    <TransitionGroup name="toast-list">
      <div v-for="toast in toastStore.bottomToasts" :key="toast.id" class="toast-wrapper toast-bottom">
        <Toast
          :visible="true"
          :message="toast.message"
          :type="toast.type"
          :position="toast.position"
          :closable="toast.closable"
          @close="toastStore.remove(toast.id)"
        />
      </div>
    </TransitionGroup>

    <TransitionGroup name="toast-list">
      <div v-for="toast in toastStore.centerToasts" :key="toast.id" class="toast-wrapper toast-center">
        <Toast
          :visible="true"
          :message="toast.message"
          :type="toast.type"
          :position="toast.position"
          :closable="toast.closable"
          @close="toastStore.remove(toast.id)"
        />
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Icon from '@/components/Icon.vue'
import Toast from '@/components/Toast.vue'
import { useToastStore } from '@/stores/toast'

const route = useRoute()
const toastStore = useToastStore()

const navItems = [
  { path: '/', icon: 'home', label: '首页' },
  { path: '/artists', icon: 'artist', label: '美甲师' },
  { path: '/bookings', icon: 'booking', label: '预约' },
  { path: '/profile', icon: 'profile', label: '我的' },
]

const showNav = computed(() => {
  const paths = ['/', '/artists', '/bookings', '/profile']
  return paths.includes(route.path)
})

function isActive(path: string): boolean {
  return route.path === path
}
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

.nav-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--pop-black);
  margin-top: 4px;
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

.toast-wrapper {
  position: fixed;
  z-index: 9999;
  left: 50%;
  transform: translateX(-50%);
  pointer-events: none;
}

.toast-top {
  top: 20px;
}

.toast-bottom {
  bottom: 20px;
}

.toast-center {
  top: 50%;
  transform: translate(-50%, -50%);
}

.toast-list-enter-active,
.toast-list-leave-active {
  transition: all 0.3s ease;
}

.toast-list-enter-from,
.toast-list-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}

.toast-list-move {
  transition: transform 0.3s ease;
}
</style>
