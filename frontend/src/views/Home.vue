<template>
  <div class="container text-center mt-5">
    <h1>Bem-vindo ao sistema</h1>

    <p class="mt-3">
      <router-link
        v-if="!auth.token"
        to="/login"
        class="btn btn-primary"
      >
        Entrar
      </router-link>

      <router-link
        v-else
        to="/dashboard"
        class="btn btn-success"
      >
        Ir para o Dashboard
      </router-link>
    </p>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>
