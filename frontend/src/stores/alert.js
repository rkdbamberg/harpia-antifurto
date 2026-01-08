import { defineStore } from 'pinia'

export const useAlertStore = defineStore('alert', {
  state: () => ({
    show: false,
    message: '',
    type: 'success' // success | danger | warning | info
  }),

  actions: {
    success(message) {
      this.show = true
      this.type = 'success'
      this.message = message
    },

    error(message) {
      this.show = true
      this.type = 'danger'
      this.message = message
    },

    warning(message) {
      this.show = true
      this.type = 'warning'
      this.message = message
    },

    hide() {
      this.show = false
      this.message = ''
    }
  }
})
