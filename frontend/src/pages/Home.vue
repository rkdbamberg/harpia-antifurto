<template>
  <div>
    <h3>Bem-vindo, {{ user?.name }}!</h3>
    <p class="text-muted">Aqui será o painel principal.</p>

    <div class="alert alert-info mt-4">
      Seu sistema está pronto para começar!
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const user = auth.user
</script>
