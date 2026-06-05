export default [
  {
    path: '/monitoring',
    name: 'monitoring',
    component: () => import('@/modules/monitoring/pages/Monitoring.vue'),
    meta: {
      requiresAuth: true,
      header: {
        title: 'VMS',
        description: 'Sistema de videomonitoramento inteligente. Gerencie suas câmeras, gravações e alertas em tempo real.',
        badges: [
          { label: 'SISTEMA ATIVO', class: 'bg-success' },
          { label: 'V2.4.1', class: 'bg-secondary' }
        ],
        showActions: true,
        showSearch: true
      }
    }
  }
]