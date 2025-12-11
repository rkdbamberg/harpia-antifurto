<template>
  <div class="container mt-4">
    <h3>Bem-vindo, {{ auth.user?.name }}</h3>

    <button class="btn btn-danger mt-3" @click="logout">
      Sair
    </button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

onMounted(() => {
  auth.fetchUser()
})

const logout = () => {
  auth.logout()
  window.location.href = '/login'
}
</script>
