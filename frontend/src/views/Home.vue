<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(() => {
  // Redirecionar automaticamente para o dashboard no protótipo
  router.push('/dashboard')
})
</script>

<template>
  <div class="container text-center mt-5">
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Carregando...</span>
    </div>
    <p class="mt-3">Redirecionando para o sistema...</p>
  </div>
</template>
