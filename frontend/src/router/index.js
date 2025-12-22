import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import DefaultLayout from '@/layouts/DefaultLayout.vue'
import BaseLayout from '@/layouts/BaseLayout.vue'

// Views
import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import Dashboard from '@/pages/Dashboard.vue'

const routes = [
  {
    path: '/',
    component: BaseLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: Home,
        meta: { public: true }
      }
    ]
  },
  {
    path: '/login',
    component: BaseLayout,
    children: [
      {
        path: '',
        name: 'login',
        component: Login,
        meta: { public: true }
      }
    ]
  },
  {
    path: '/register',
    component: BaseLayout,
    children: [
      {
        path: '',
        name: 'register',
        component: Register,
        meta: { public: true }
      }
    ]
  },
  {
    path: '/dashboard',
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

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  const isPublic = to.matched.some(r => r.meta.public)

  // usuário logado tentando acessar login/register
  if (
    auth.token &&
    (to.name === 'login' || to.name === 'register')
  ) {
    return next({ name: 'dashboard' })
  }

  // rota pública
  if (isPublic) {
    return next()
  }

  // rota privada sem token
  if (!auth.token) {
    return next({ name: 'login' })
  }

  next()
})


export default router
