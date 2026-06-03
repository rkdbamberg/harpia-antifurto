import { defineStore } from 'pinia'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: {
      id: 1,
      name: 'Administrador',
      email: 'admin@harpia.com',
      role_id: 1
    },
    token: 'mock-token-prototipo',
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
        const res = await api.get('/me')
        const payload = res.data

        // aceitar ambos formatos: { success: true, data: {...} } ou {...user...}
        if (payload && payload.success && payload.data) {
          this.user = payload.data
        } else if (payload) {
          this.user = payload
        }
      } catch (e) {
        //this.logout()
        console.warn('Falha ao recuperar usuário', e)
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
