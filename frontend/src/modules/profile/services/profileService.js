import api from '@/services/api'

export default {
  get() {
    return api.get('/me')
  },

  update(data) {
    return api.put('/me', data)
  }
}
