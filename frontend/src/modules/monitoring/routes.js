export default [
  {
    path: '/monitoring',
    name: 'monitoring',
    component: () => import('@/modules/monitoring/pages/Monitoring.vue'),
    meta: { requiresAuth: true }
  }
]