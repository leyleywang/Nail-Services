<template>
  <Transition name="toast-fade">
    <div v-if="visible" class="toast-container" :class="positionClass">
      <div class="toast pop-card" :class="typeClass">
        <div class="toast-icon">
          <Icon v-if="type === 'success'" name="check_circle" :size="24" :color="successColor" />
          <Icon v-else-if="type === 'error'" name="x_circle" :size="24" :color="errorColor" />
          <Icon v-else-if="type === 'warning'" name="alert_triangle" :size="24" :color="warningColor" />
          <Icon v-else name="info_circle" :size="24" :color="infoColor" />
        </div>
        <div class="toast-content">
          <p class="toast-message">{{ message }}</p>
        </div>
        <button v-if="closable" class="toast-close" @click="handleClose">
          <Icon name="close" :size="18" />
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'

const props = withDefaults(defineProps<{
  visible: boolean
  message: string
  type?: 'success' | 'error' | 'warning' | 'info'
  position?: 'top' | 'bottom' | 'center'
  closable?: boolean
}>(), {
  type: 'info',
  position: 'top',
  closable: true
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const successColor = '#32CD32'
const errorColor = '#FF6347'
const warningColor = '#FFD700'
const infoColor = '#00BFFF'

const positionClass = computed(() => {
  const map: Record<string, string> = {
    top: 'toast-top',
    bottom: 'toast-bottom',
    center: 'toast-center'
  }
  return map[props.position] || 'toast-top'
})

const typeClass = computed(() => `toast-${props.type}`)

function handleClose() {
  emit('close')
}
</script>

<style scoped>
.toast-container {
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

.toast {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  min-width: 300px;
  pointer-events: auto;
}

.toast-success {
  background: linear-gradient(135deg, #E8FFE8, #FFFFFF);
  border-left: 4px solid var(--pop-green);
}

.toast-error {
  background: linear-gradient(135deg, #FFF0F0, #FFFFFF);
  border-left: 4px solid var(--pop-orange);
}

.toast-warning {
  background: linear-gradient(135deg, #FFFDE8, #FFFFFF);
  border-left: 4px solid var(--pop-yellow);
}

.toast-info {
  background: linear-gradient(135deg, #E8F8FF, #FFFFFF);
  border-left: 4px solid var(--pop-blue);
}

.toast-icon {
  flex-shrink: 0;
}

.toast-content {
  flex: 1;
}

.toast-message {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
}

.toast-close {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  margin: -4px;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.toast-close:hover {
  opacity: 1;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 0.3s ease;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}
</style>
