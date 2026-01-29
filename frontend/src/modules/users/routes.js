import UserList from './views/UserList.vue'
import UserForm from './views/UserForm.vue'
import Profile from '../profile/views/Profile.vue'

export default [
  {
    path: 'users',
    meta: { requiresAuth: true, roles: [1] },
    children: [
      {
        path: '',
        name: 'users.index',
        component: UserList
      },
      {
        path: 'novo',
        name: 'users.create',
        component: UserForm
      },
      {
        path: ':id/editar',
        name: 'users.edit',
        component: UserForm
      }
    ]
  },

  {
    path: 'profile',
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
