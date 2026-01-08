import api from '@/services/api'

export default {
  get(id) {
    return api.get(`/users/${id}`)
  },

  update(id, data) {
    return api.put(`/users/${id}`, data)
  },

  profile() {
    return api.get('/me')
  },

  updateProfile(data) {
    return api.put('/me', data)
  }
}
