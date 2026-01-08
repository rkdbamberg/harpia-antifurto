import Profile from './views/Profile.vue'

export default [
  {
    path: '/profile',
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'profile',
        component: Profile
      }
    ]
  }
]
