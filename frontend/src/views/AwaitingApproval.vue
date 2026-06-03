<template>
  <div class="container d-flex justify-content-center align-items-center" style="height: 100vh; width: 100vw;">
    <div class="col-md-6 col-lg-5">
      <div class="card shadow">
        <div class="card-body text-center">
          <div class="mb-3" style="font-size: 48px;">⏳</div>

          <h4 class="mb-2">Cadastro recebido</h4>
          <p class="text-muted mb-4">
            Sua conta foi criada com sucesso e está <strong>aguardando liberação</strong>.
            Assim que um administrador habilitar seu acesso, você poderá entrar normalmente.
          </p>

          <div class="alert alert-info text-start" v-if="email">
            <strong>Email cadastrado:</strong> {{ email }}
          </div>

          <button class="btn btn-primary w-100" @click="goLogin">
            Ir para o Login
          </button>

          <button class="btn btn-link w-100 mt-2" @click="goRegister">
            Cadastrar outro e-mail
          </button>

          <small class="d-block text-muted mt-3">
            Se você acredita que isso é um engano, entre em contato com o suporte/administrador.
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

const email = computed(() => {
  const q = router.currentRoute.value.query.email
  return typeof q === 'string' ? q : ''
})

function goLogin() {
  router.push({ name: 'login' })
}

function goRegister() {
  router.push({ name: 'register' })
}
</script>
