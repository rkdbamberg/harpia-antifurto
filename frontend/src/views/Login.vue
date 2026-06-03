<template>
  <div
    class="container d-flex justify-content-center align-items-center"
    style="height: 100vh; width: 100vw;"
  >
    <div class="col-md-4">
      <div class="card shadow">
        <div class="card-body">
          <h4 class="text-center mb-3">Login - Protótipo</h4>
          <div class="alert alert-info mb-3">
            <small>Para demonstração: Use qualquer email e senha para entrar.</small>
          </div>

          <BaseInput
            label="Email"
            type="email"
            autocomplete="username"
            v-model="form.email"
            :error="errors.email"
            @keyup.enter="doLogin"
            @input="errors.email = null; error = null"
          />

          <BaseInput
            label="Senha"
            type="password"
            autocomplete="current-password"
            v-model="form.password"
            :error="errors.password"
            @keyup.enter="doLogin"
            @input="errors.password = null; error = null"
          />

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
            :disabled="loading"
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
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
<<<<<<< HEAD

const email = ref('admin@harpia.com')
const password = ref('123456')
const error = ref(null)
const loading = ref(false)
=======
import BaseInput from '@/components/ui/BaseInput.vue'
import { rules, validateAll } from '@/utils/validator'
import { extractFieldErrors, extractMessage } from '@/utils/httpErrors'
>>>>>>> 1fcca3f192b70d035ba19880770222135d787334

const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  email: '',
  password: ''
})

const errors = reactive({
  email: null,
  password: null
})

const error = ref(null)
const loading = ref(false)

function clearErrors() {
  errors.email = null
  errors.password = null
}

const doLogin = async () => {
  error.value = null
  clearErrors()

  // ✅ valida no front antes
  const { valid, errors: e } = validateAll(form, {
    email: [rules.required('E-mail'), rules.email()],
    password: [rules.required('Senha')]
  })

  errors.email = e.email || null
  errors.password = e.password || null

  if (!valid) return

  loading.value = true

  try {
<<<<<<< HEAD
    // Para protótipo: aceitar qualquer credencial
    const mockUser = {
      id: 1,
      name: 'Administrador',
      email: email.value,
      role_id: 1
    }

    const mockToken = 'mock-token-prototipo-' + Date.now()

    // Salva dados mockados
    auth.setAuth(mockToken, mockUser)

    // Redireciona para dashboard
    await router.push({ name: 'dashboard' })

=======
    const { data } = await api.post('/login', form)

    // ✅ sucesso conforme seu backend
    if (data?.statusCode !== 200 || !data?.token) {
      error.value = data?.message || 'Falha no login'
      return
    }

    // ✅ ESSENCIAL: salvar token e user
    auth.setAuth(data.token, data.user)

    // ✅ volta pra rota anterior ou dashboard
    const redirect = router.currentRoute.value.query.redirect
    await router.push(typeof redirect === 'string' ? redirect : { name: 'dashboard' })
>>>>>>> 1fcca3f192b70d035ba19880770222135d787334
  } catch (err) {
    // ✅ 422 por campo (Laravel validate)
    const fieldErrors = extractFieldErrors(err)
    if (fieldErrors) {
      errors.email = fieldErrors.email || null
      errors.password = fieldErrors.password || null
      return
    }

    // ✅ seu padrão de erro: { statusCode: 401, message, data: "new|blocked" }
    const payload = err?.response?.data
    if (payload?.statusCode === 401) {
      if (payload.data === 'new') {
        await router.push({ name: 'awaiting-approval' })
        return
      }
      if (payload.data === 'blocked') {
        error.value = 'Seu usuário está bloqueado. Entre em contato com o administrador.'
        return
      }
      error.value = payload.message || 'Credenciais inválidas'
      return
    }

    error.value = extractMessage(err, 'Erro ao tentar entrar. Tente novamente.')
  } finally {
    loading.value = false
  }
}
</script>
