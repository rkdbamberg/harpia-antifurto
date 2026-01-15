// src/modules/users/stores/userStore.js
import { defineStore } from 'pinia'
import userService from '../services/userService'

export const useUserStore = defineStore('users', {
  state: () => ({
    users: [],
    loading: false,
    pagination: {
      current_page: 1,
      last_page: 1,
      per_page: 10,
      total: 0
    }
  }),

  actions: {
    async fetch({ page = 1, search = '', sortBy = 'id', sortDir = 'asc' } = {}) {
      this.loading = true

      const { data } = await userService.list({
        page,
        search,
        sort_by: sortBy,
        sort_dir: sortDir
      })

      this.users = data.data
      this.pagination = {
        current_page: data.current_page,
        last_page: data.last_page,
        per_page: data.per_page,
        total: data.total
      }

      this.loading = false
    },
    async get(id) {
      const { data } = await userService.get(id)
      return data
    },

    async save(payload) {
      if (payload.id) {
        return userService.update(payload.id, payload)
      }
      return userService.create(payload)
    },

    async remove(id) {
      await userService.delete(id)
      await this.fetch()
    }
  }
})
