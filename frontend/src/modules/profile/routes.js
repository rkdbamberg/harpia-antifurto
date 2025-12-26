import BaseLayout from '@/layouts/BaseLayout.vue'
import Profile from './views/Profile.vue'

export default [
  {
    path: '/profile',
    component: BaseLayout,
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
