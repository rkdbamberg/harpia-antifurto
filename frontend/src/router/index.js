import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import { useAuthStore } from '../stores/auth'

import BaseLayout from '../layouts/BaseLayout.vue'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [

    // ROTAS AUTENTICADAS (usam BaseLayout)
    {
      path: '/',
      component: BaseLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', component: Home },
        // você pode colocar mais rotas internas aqui depois
        // { path: 'usuarios', component: UsuariosIndex },
      ]
    },

    // ROTAS PÚBLICAS
    { path: '/login', component: Login },
    { path: '/register', component: Register },
  ],
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.token) {
    next('/login')
  } else {
    next()
  }
})

export default router
