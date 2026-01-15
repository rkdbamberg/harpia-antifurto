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

      // 👇 ROTAS DO MÓDULO PROFILE
      ...profileRoutes,
      // 👇 ROTAS DO MÓDULO USERS
      ...usersRoutes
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
  history: createWebHistory(),
  routes
})

/**
 * =========================
 * 🔒 GUARD GLOBAL
 * =========================
 */
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()

  const isPublic = to.matched.some(r => r.meta.public)
  const requiresAuth = to.matched.some(r => r.meta.requiresAuth)

  const allowedRoles = to.matched
    .flatMap(r => r.meta.roles || [])

  console.log('ROTA:', to.fullPath)
  console.log('ROLES DA ROTA:', allowedRoles)
  console.log('ROLE DO USER:', auth.user?.role_id)  

  // rota pública
  if (isPublic) {
    return next()
  }

  // rota protegida e sem usuário
  if (requiresAuth && !auth.user) {
    try {
      // 👇 tenta carregar o usuário ANTES de validar role
      await auth.fetchMe()
    } catch (e) {
      return next({ name: 'login' })
    }
  }

  // agora sim valida role
  if (
    allowedRoles.length &&
    auth.user &&
    !allowedRoles.includes(auth.user.role_id)
  ) {
    return next({ name: 'dashboard' })
  }

  next()
})


export default router
