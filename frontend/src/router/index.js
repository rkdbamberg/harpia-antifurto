import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import DefaultLayout from '@/layouts/DefaultLayout.vue'
import BaseLayout from '@/layouts/BaseLayout.vue'

// Views
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import Dashboard from '@/pages/Dashboard.vue'

const routes = [
  {
    path: '/login',
    component: BaseLayout,
    meta: { public: true },
    children: [
      {
        path: '',
        name: 'login',
        component: Login
      }
    ]
  },
  {
    path: '/register',
    component: BaseLayout,
    meta: { public: true },
    children: [
      {
        path: '',
        name: 'register',
        component: Register
      }
    ]
  },
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: '',
        name: 'dashboard',
        component: Dashboard
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

/**
 * 🔐 ROUTE GUARD GLOBAL
 */
router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  // rota pública → sempre pode acessar
  if (to.meta.public) {
    return next()
  }

  // rota privada sem token → login
  if (!auth.token) {
    return next({ name: 'login' })
  }

  // autenticado → segue
  next()
})

export default router
