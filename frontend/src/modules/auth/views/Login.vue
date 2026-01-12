<template>
  <div
    class="container d-flex justify-content-center align-items-center"
    style="height: 100vh; width: 100vw;"
  >
    <div class="col-md-4">
      <div class="card shadow">
        <div class="card-body">
          <h4 class="text-center mb-3">Login</h4>

          <div class="mb-3">
            <label>Email</label>
            <input
              v-model="email"
              type="email"
              class="form-control"
              autocomplete="username"
            />
          </div>

          <div class="mb-3">
            <label>Senha</label>
            <input
              v-model="password"
              type="password"
              class="form-control"
              autocomplete="current-password"
            />
          </div>

          <button
            class="btn btn-primary w-100"
            @click="doLogin"
            :disabled="loading"
          >
            <span v-if="loading">Entrando...</span>
            <span v-else>Entrar</span>
          </button>

          <button
            class="btn btn-link w-100 mt-2"
            @click="router.push('/register')"
          >
            Registrar-se
          </button>

          <p class="text-danger mt-3 text-center" v-if="error">
            {{ error }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/modules/auth/store/authStore'
import api from '@/services/api'

const email = ref('')
const password = ref('')
const error = ref(null)
const loading = ref(false)

const router = useRouter()
const auth = useAuthStore()

const doLogin = async () => {
  error.value = null

  if (!email.value || !password.value) {
    error.value = 'Informe email e senha'
    return
  }

  loading.value = true

  try {
    const { data } = await api.post('/login', {
      email: email.value,
      password: password.value
    })

    // validação correta
    if (data.statusCode !== 200 || !data.token) {
      error.value = data.message || 'Falha no login'
      return
    }

    // salva token e usuário corretamente
    auth.setAuth(data.token, data.user)

    // redireciona
    await router.push({ name: 'dashboard' })

  } catch (err) {
    error.value = 'Erro ao tentar entrar. Tente novamente.'
  } finally {
    loading.value = false
  }
}

</script>
