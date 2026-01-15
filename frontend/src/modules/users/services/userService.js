// frontend/src/modules/users/services/userService.js
import api from '@/services/api'

export default {
  list(params = {}) {
    return api.get('/users', { params })
  },

  get(id) {
    return api.get(`/users/${id}`)
  },

  create(data) {
    return api.post('/users', data)
  },

  update(id, data) {
    return api.put(`/users/${id}`, data)
  },

  delete(id) {
    return api.delete(`/users/${id}`)
  },

  profile() {
    return api.get('/me')
  },

  updateProfile(data) {
    return api.put('/me', data)
  }
}
