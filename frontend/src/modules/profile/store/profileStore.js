import { defineStore } from 'pinia'
import profileService from '../services/profileService'

export const useProfileStore = defineStore('profile', {
  state: () => ({
    profile: null,
    loading: false
  }),

  actions: {
    async loadProfile() {
      this.loading = true
      try {
        const { data } = await profileService.get()
        this.profile = data
      } finally {
        this.loading = false
      }
    },

    async updateProfile(payload) {
      this.loading = true
      try {
        const { data } = await profileService.update(payload)
        this.profile = data
      } finally {
        this.loading = false
      }
    }
  }
})
