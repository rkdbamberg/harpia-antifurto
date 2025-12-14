<script setup>
import { onMounted } from 'vue'
import api from '@/services/api'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

onMounted(async () => {
  if (!auth.user) {
    const { data } = await api.get('/me')
    auth.user = data
  }
})
</script>

<template>
  <h1>Bem-vindo, {{ auth.user?.name }}</h1>
</template>
