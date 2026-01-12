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
router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  const isPublic = to.matched.some(route => route.meta.public)
  const requiresAuth = to.matched.some(route => route.meta.requiresAuth)
  const allowedRoles = to.meta.roles

  // rota pública
  if (isPublic) {
    return next()
  }

  // rota protegida e usuário não logado
  if (requiresAuth && !auth.user) {
    return next({ name: 'login' })
  }

  // validação de perfil (role)
  if (
    allowedRoles &&
    auth.user &&
    !allowedRoles.includes(auth.user.role_id)
  ) {
    return next({ name: 'dashboard' })
  }

  next()
})

export default router
