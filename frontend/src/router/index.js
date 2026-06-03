import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Layouts
import BaseLayout from '@/layouts/BaseLayout.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

// Views públicas
import Home from '@/views/Home.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'

// Views privadas
import Dashboard from '@/pages/Dashboard.vue'

// Rotas de módulos
import profileRoutes from '@/modules/profile/routes'
import usersRoutes from '@/modules/users/routes'
import monitoringRoutes from '@/modules/monitoring/routes'

const routes = [
  /**
   * =========================
   * 🌍 ROTAS PÚBLICAS
   * =========================
   */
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

  /**
   * =========================
   * 🔐 ROTAS PRIVADAS
   * =========================
   */
  {
    path: '/',
    component: DefaultLayout,
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: Dashboard,
        meta: { requiresAuth: true }
      },

      // módulos
      ...profileRoutes,
      ...usersRoutes,
      ...monitoringRoutes
    ]
  },

  /**
   * =========================
   * ❌ FALLBACK (404)
   * =========================
   */
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard'
  }
]

const router = createRouter({
  // 🔥 ESSA LINHA É O SEGREDO
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

/**
 * =========================
 * 🔒 GUARD GLOBAL (DESABILITADO PARA PROTÓTIPO)
 * =========================
 */
router.beforeEach(async (to, from, next) => {
  // Para protótipo, permitir acesso a todas as rotas
  next()
})

export default router