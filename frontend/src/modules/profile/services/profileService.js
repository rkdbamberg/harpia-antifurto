import api from '@/services/api'

export default {
  get() {
    return api.get('/profile')
  },

  update(data) {
    return api.post('/profile', data, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}
