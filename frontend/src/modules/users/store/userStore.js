// src/modules/users/stores/user.store.js
import { defineStore } from 'pinia'
import userService from '../services/userService'

export const useUserStore = defineStore('users', {
  state: () => ({
    users: [],
    loading: false
  }),

  actions: {
    async fetch() {
      this.loading = true
      const { data } = await userService.list()
      this.users = data.data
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
