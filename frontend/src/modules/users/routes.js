import UserList from './views/UserList.vue'
import UserForm from './views/UserForm.vue'
import Profile from '../profile/views/Profile.vue'

const ADMIN = [1]

export default [
  {
    path: 'users',
    children: [
      {
        path: '',
        name: 'users.index',
        component: UserList,
        meta: { requiresAuth: true, roles: ADMIN }
      },
      {
        path: 'novo',
        name: 'users.create',
        component: UserForm,
        meta: { requiresAuth: true, roles: ADMIN }
      },
      {
        path: ':id/editar',
        name: 'users.edit',
        component: UserForm,
        meta: { requiresAuth: true, roles: ADMIN }
      }
    ]
  },
  {
    path: 'profile',
    children: [
      {
        path: '',
        name: 'profile',
        component: Profile,
        meta: { requiresAuth: true }
      }
    ]
  }
]
