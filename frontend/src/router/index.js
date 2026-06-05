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

import AwaitingApproval from '@/views/AwaitingApproval.vue'
import AccessBlocked from '@/views/AccessBlocked.vue'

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

  {
    path: '/aguardando-liberacao',
    component: BaseLayout,
    children: [
      {
        path: '',
        name: 'awaiting-approval',
        component: AwaitingApproval,
        meta: { public: true }
      }
    ]
  },

  {
    path: '/acesso-bloqueado',
    component: BaseLayout,
    children: [
      {
        path: '',
        name: 'access-blocked',
        component: AccessBlocked,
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
        meta: {
          requiresAuth: true,
          header: {
            title: 'Dashboard',
            description: 'Visão geral e estatísticas do sistema.'
          }
        }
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
    redirect: '/'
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
  const auth = useAuthStore()

  const isPublic = to.matched.some(route => route.meta.public)
  const requiresAuth = to.matched.some(route => route.meta.requiresAuth)
  const allowedRoles = to.matched
    .map(r => r.meta.roles)
    .find(v => Array.isArray(v) && v.length)

  // ✅ rotas públicas sempre liberadas
  if (isPublic) return next()

  // ✅ rota privada sem token -> login + redirect
  if (requiresAuth && !auth.token) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  // ✅ se tem token mas user não carregou, carrega
  if (requiresAuth && auth.token && !auth.user) {
    await auth.fetchUser()
    if (!auth.user) {
      return next({ name: 'login', query: { redirect: to.fullPath } })
    }
  }

  // ✅ valida STATUS do usuário (blindagem)
  if (requiresAuth && auth.user) {
    const st = Number(auth.user.status_id)

    // 1 = novo
    if (st === 1) {
      // derruba sessão por segurança (evita ficar "meio logado")
      auth.logout()
      return next({ name: 'awaiting-approval', query: { email: auth.user.email } })
    }

    // 3 = bloqueado
    if (st === 3) {
      auth.logout()
      return next({ name: 'access-blocked', query: { code: 'blocked' } })
    }

    // 4 = excluído
    if (st === 4) {
      auth.logout()
      return next({ name: 'access-blocked', query: { code: 'deleted' } })
    }
  }

  // ✅ validação de perfil (role)
  if (allowedRoles && auth.user && !allowedRoles.includes(auth.user.role_id)) {
    return next({ name: 'dashboard' })
  }

  return next()
})

export default router