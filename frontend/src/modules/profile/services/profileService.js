import api from '@/services/api'

export default {
  get() {
    return api.get('/profile')
  },

  update(data) {
    return api.put('/profile', data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}
