import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null
  }),

  actions: {
    async login(email, password) {
      const response = await axios.post('http://localhost/api/login', {
        email,
        password
      })

      this.token = response.data.token
      this.user = response.data.user

      axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
      localStorage.setItem('token', this.token)
    },

    async fetchUser() {
      if (!this.token) return

      axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`

      const response = await axios.get('http://localhost/api/me')
      this.user = response.data
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
    }
  }
})
