import axios from 'axios'
import { useAuthStore } from '@/modules/auth/store/authStore'

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  withCredentials: true,
  headers: {
    Accept: 'application/json'
  }
})

// request → adiciona token
api.interceptors.request.use(config => {
  const auth = useAuthStore()

  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`
  }

  return config
})

// response → trata 401
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      const auth = useAuthStore()
      auth.logout()
      window.location.href = '/login'
    }

    return Promise.reject(error)
  }
)

export default api
