import { defineStore } from 'pinia'
import axios from 'axios'

axios.defaults.baseURL = 'http://localhost:8000'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
  }),

  actions: {
    async login(email, password) {
      try {
        const response = await axios.post('/api/login', {
          email,
          password
        })

        // mensagens personalizadas do backend
        if (response.data.statusCode === 401) {
          return {
            statusCode: 401,
            message: response.data.message
          }
        }

        // login OK
        this.user = response.data.user
        this.token = response.data.token

        localStorage.setItem('user', JSON.stringify(this.user))
        localStorage.setItem('token', this.token)

        axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`

        return { statusCode: 200 }

      } catch (error) {
        console.error('Erro ao fazer login:', error)

        if (error.response && error.response.data) {
          return {
            statusCode: 401,
            message: error.response.data.message || 'invalid'
          }
        }

        return { statusCode: 500, message: 'server_error' }
      }
    },

    async me() {
      if (!this.token) throw new Error('Token ausente')

      axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`

      const resp = await axios.get('/api/me')
      this.user = resp.data

      localStorage.setItem('user', JSON.stringify(resp.data))

      return resp.data
    },

    async logout() {
      try {
        await axios.post('/api/logout')
      } catch (e) {}

      this.user = null
      this.token = null

      localStorage.removeItem('user')
      localStorage.removeItem('token')

      delete axios.defaults.headers.common['Authorization']
    },

    async checkAuth() {
      if (!this.token) return false

      try {
        axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`

        const resp = await axios.get('/api/me')

        this.user = resp.data
        localStorage.setItem('user', JSON.stringify(resp.data))
        return true

      } catch (e) {
        this.logout()
        return false
      }
    }
  }
})
