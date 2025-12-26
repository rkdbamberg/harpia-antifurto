import AppLayout from '@/layouts/AppLayout.vue'
import Dashboard from './views/Dashboard.vue'

export default [
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: Dashboard
      }
    ]
  }
]
