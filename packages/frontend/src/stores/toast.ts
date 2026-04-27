import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type ToastType = 'success' | 'error' | 'warning' | 'info'
export type ToastPosition = 'top' | 'bottom' | 'center'

interface Toast {
  id: number
  message: string
  type: ToastType
  position: ToastPosition
  closable: boolean
  duration: number
}

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<Toast[]>([])
  let toastIdCounter = 0

  function show(options: {
    message: string
    type?: ToastType
    position?: ToastPosition
    closable?: boolean
    duration?: number
  }) {
    const id = ++toastIdCounter
    const toast: Toast = {
      id,
      message: options.message,
      type: options.type || 'info',
      position: options.position || 'top',
      closable: options.closable !== false,
      duration: options.duration || 3000
    }
    
    toasts.value.push(toast)

    if (toast.duration > 0) {
      setTimeout(() => {
        remove(id)
      }, toast.duration)
    }

    return id
  }

  function remove(id: number) {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  function clear() {
    toasts.value = []
  }

  function success(message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) {
    return show({ ...options, message, type: 'success' })
  }

  function error(message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) {
    return show({ ...options, message, type: 'error' })
  }

  function warning(message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) {
    return show({ ...options, message, type: 'warning' })
  }

  function info(message: string, options?: Partial<Omit<Toast, 'id' | 'message' | 'type'>>) {
    return show({ ...options, message, type: 'info' })
  }

  const topToasts = computed(() => toasts.value.filter(t => t.position === 'top'))
  const bottomToasts = computed(() => toasts.value.filter(t => t.position === 'bottom'))
  const centerToasts = computed(() => toasts.value.filter(t => t.position === 'center'))

  return {
    toasts,
    topToasts,
    bottomToasts,
    centerToasts,
    show,
    remove,
    clear,
    success,
    error,
    warning,
    info
  }
})
