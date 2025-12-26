import axios from 'axios'
import { useAuthStore } from '@/modules/auth/store/authStore'
import router from '@/router'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true
})

/**
 * REQUEST INTERCEPTOR
 * Injeta token automaticamente
 */
http.interceptors.request.use(config => {
  const auth = useAuthStore()

  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`
  }

  return config
})

/**
 * RESPONSE INTERCEPTOR
 * Trata 401 globalmente
 */
http.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      const auth = useAuthStore()

      auth.logout()

      router.push({ name: 'login' })
    }

    return Promise.reject(error)
  }
)

export default http
