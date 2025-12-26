import BaseLayout from '@/layouts/BaseLayout.vue'
import UserList from './views/UserList.vue'
import UserForm from './views/UserForm.vue'
import Profile from './views/Profile.vue'

export default [
  {
    path: '/users',
    component: BaseLayout,
    meta: { requiresAuth: true, roles: [1] }, // admin
    children: [
      {
        path: '',
        name: 'users.index',
        component: UserList
      },
      {
        path: 'create',
        name: 'users.create',
        component: UserForm
      },
      {
        path: ':id/edit',
        name: 'users.edit',
        component: UserForm
      }
    ]
  },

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
