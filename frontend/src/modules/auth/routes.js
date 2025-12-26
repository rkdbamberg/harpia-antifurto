export default [
  {
    path: '/auth',
    meta: { public: true },
    children: [
      {
        path: 'login',
        name: 'login',
        meta: { public: true, guestOnly: true },
        component: () => import('./views/Login.vue')
      },
      {
        path: 'register',
        name: 'register',
        meta: { public: true, guestOnly: true },
        component: () => import('./views/Register.vue')
      }
    ]
  }
]
