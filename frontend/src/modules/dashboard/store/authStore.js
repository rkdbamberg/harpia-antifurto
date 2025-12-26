import { defineStore } from 'pinia'
import authService from '../services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.user
  },

  actions: {
    async login(credentials) {
      this.loading = true

      try {
        const { data } = await authService.login(credentials)
        this.user = data.user
      } finally {
        this.loading = false
      }
    },

    async fetchUser() {
      const { data } = await authService.me()
      this.user = data
    },

    logout() {
      this.user = null
    }
  }
})
