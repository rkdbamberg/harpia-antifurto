import { defineStore } from 'pinia'
import authService from '../services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token'),
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    async login(credentials) {
      this.loading = true

      try {
        const { data } = await authService.login(credentials)

        this.token = data.token
        this.user = data.user

        localStorage.setItem('token', data.token)
      } finally {
        this.loading = false
      }
    },

    async fetchMe() {
      if (!this.token) return

      const { data } = await authService.me()
      this.user = data
    },

    /*async updateProfile(payload) {
      const { data } = await authService.updateProfile(payload)
      this.user = data.user
    },*/

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('token')
    }
  }
})
