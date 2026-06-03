import { defineStore } from 'pinia'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
<<<<<<< HEAD
    user: {
      id: 1,
      name: 'Administrador',
      email: 'admin@harpia.com',
      role_id: 1
    },
    token: 'mock-token-prototipo',
=======
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || null,
>>>>>>> 1fcca3f192b70d035ba19880770222135d787334
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    setAuth(token, user) {
      this.token = token
      this.user = user

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    },

    async fetchUser() {
      if (!this.token) return

      this.loading = true
      try {
        const res = await api.get('/me')
        const payload = res.data

        // aceitar ambos formatos: { success: true, data: {...} } ou {...user...}
        const user = (payload && payload.success && payload.data) ? payload.data : payload

        this.user = user
        localStorage.setItem('user', JSON.stringify(user))
      } catch (e) {
        const status = e?.response?.status

        // ✅ token inválido/expirado -> derruba sessão
        if (status === 401) {
          this.logout()
          return
        }

        console.warn('Falha ao recuperar usuário', e)
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
})
