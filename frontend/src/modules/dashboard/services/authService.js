import axios from '@/services/api' // ou axios direto

export default {
  login(credentials) {
    return axios.post('/login', credentials)
  },

  logout() {
    return axios.post('/logout')
  },

  me() {
    return axios.get('/me')
  }
}
