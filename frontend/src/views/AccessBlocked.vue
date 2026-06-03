<template>
  <div class="container d-flex justify-content-center align-items-center" style="height: 100vh; width: 100vw;">
    <div class="col-md-6 col-lg-5">
      <div class="card shadow">
        <div class="card-body text-center">
          <div class="mb-3" style="font-size: 48px;">🚫</div>

          <h4 class="mb-2">{{ title }}</h4>
          <p class="text-muted mb-4">
            {{ message }}
          </p>

          <button class="btn btn-primary w-100" @click="goLogin">
            Voltar para o Login
          </button>

          <button class="btn btn-link w-100 mt-2" @click="goHome">
            Ir para o Início
          </button>

          <small class="d-block text-muted mt-3">
            Se você acredita que isso é um engano, entre em contato com o administrador.
          </small>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const code = computed(() => {
  const q = router.currentRoute.value.query.code
  return typeof q === 'string' ? q : ''
})

const title = computed(() => {
  if (code.value === 'blocked') return 'Acesso bloqueado'
  if (code.value === 'deleted') return 'Conta indisponível'
  return 'Acesso indisponível'
})

const message = computed(() => {
  if (code.value === 'blocked') return 'Sua conta está bloqueada e não pode acessar o sistema no momento.'
  if (code.value === 'deleted') return 'Sua conta está marcada como excluída e não pode acessar o sistema.'
  return 'Não foi possível liberar o acesso para sua conta.'
})

function goLogin() {
  router.push({ name: 'login' })
}
function goHome() {
  router.push({ name: 'home' })
}
</script>
