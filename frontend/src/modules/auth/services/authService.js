import api from '@/services/api'

export default {
  login(data) {
    return api.post('/login', data)
  },

  me() {
    return api.get('/me')
  },

  profile() {
    return api.get('/profile')
  },

  updateProfile(data) {
    return api.post('/profile', data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  logout() {
    return api.post('/logout')
  }
}
