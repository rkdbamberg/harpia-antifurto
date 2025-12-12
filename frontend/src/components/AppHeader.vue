<template>
  <nav class="navbar navbar-light bg-white shadow-sm px-3">
    <span class="navbar-brand mb-0 h5">SGAN - Sistema de Gerenciamento e Avaliação de Notícias</span>

    <div>
      <span class="me-3">{{ user?.name }}</span>
      <button @click="logout" class="btn btn-outline-danger btn-sm">
        Sair
      </button>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const user = auth.user

const logout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>
