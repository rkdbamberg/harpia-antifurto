import { defineStore } from 'pinia'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    loading: false
  }),

  actions: {
    setAuth(token, user) {
      this.token = token
      this.user = user
      localStorage.setItem('token', token)
    },

    async fetchUser() {
      if (!this.token) return

      this.loading = true
      try {
        const { data } = await api.get('/me')

        if (data.success) {
          this.user = data.data
        }
      } catch (e) {
        //this.logout()
        console.warn('Falha ao recuperar usuário')
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
    }
  }
})
