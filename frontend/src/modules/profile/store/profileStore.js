// src/modules/profile/stores/profile.store.js

import { defineStore } from 'pinia'
import ProfileService from '@/modules/profile/services/profileService'
import { useAuthStore } from '@/modules/auth/store/authStore'

export const useProfileStore = defineStore('profile', {
  state: () => ({
    loading: false,
    errors: null
  }),

  actions: {
    async update(payload) {
      this.loading = true
      this.errors = null

      try {
        await ProfileService.update(payload)

        // 🔥 forma correta
        const authStore = useAuthStore()
        await authStore.fetchMe()

        return true
      } catch (e) {
        this.errors = e.response?.data
        return false
      } finally {
        this.loading = false
      }
    }
  }
})
