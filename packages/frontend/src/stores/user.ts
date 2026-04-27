import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api'

export const useUserStore = defineStore('user', () => {
  const user = ref<any>(null)
  const userId = ref('user-001')
  const loading = ref(false)

  const isLoggedIn = computed(() => !!user.value)

  async function fetchUser() {
    loading.value = true
    try {
      const response = await api.get(`/users/profile?userId=${userId.value}`)
      user.value = response.data
    } catch (error) {
      console.error('Failed to fetch user:', error)
    } finally {
      loading.value = false
    }
  }

  async function updateProfile(data: any) {
    loading.value = true
    try {
      const response = await api.put(`/users/profile?userId=${userId.value}`, data)
      user.value = response.data
      return true
    } catch (error) {
      console.error('Failed to update profile:', error)
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    userId,
    loading,
    isLoggedIn,
    fetchUser,
    updateProfile,
  }
})
