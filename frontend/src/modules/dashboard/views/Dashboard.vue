<script setup>
  import { useAuthStore } from '@/modules/auth/store/authStore'
  const auth = useAuthStore()
</script>

<template>
  <div>
    <h1>Dashboard</h1>
    <p>Bem-vindo, {{ auth.user.name }}</p>
  </div>
</template>
