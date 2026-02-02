<template>
  <div
    class="container d-flex justify-content-center align-items-center"
    style="height: 100vh; width: 100vw;"
  >
    <div class="col-md-4">
      <div class="card shadow">
        <div class="card-body">
          <h4 class="text-center mb-3">Registrar</h4>

          <BaseInput
            label="Nome"
            type="text"
            autocomplete="name"
            v-model="form.name"
            :error="errors.name"
            @input="errors.name = null; error = null"
            @keyup.enter="doRegister"
          />

          <BaseInput
            label="Email"
            type="email"
            autocomplete="username"
            v-model="form.email"
            :error="errors.email"
            @input="errors.email = null; error = null"
            @keyup.enter="doRegister"
          />

          <BaseInput
            label="Senha"
            type="password"
            autocomplete="new-password"
            v-model="form.password"
            :error="errors.password"
            @input="errors.password = null; error = null"
            @keyup.enter="doRegister"
          />

          <BaseInput
            label="Confirmar senha"
            type="password"
            autocomplete="new-password"
            v-model="form.password_confirmation"
            :error="errors.password_confirmation"
            @input="errors.password_confirmation = null; error = null"
            @keyup.enter="doRegister"
          />

          <button
            class="btn btn-primary w-100"
            @click="doRegister"
            :disabled="loading"
          >
            <span v-if="loading">Criando conta...</span>
            <span v-else>Criar conta</span>
          </button>

          <button
            class="btn btn-link w-100 mt-2"
            @click="router.push('/login')"
            :disabled="loading"
          >
            Já tenho conta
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
import api from '@/services/api'
import BaseInput from '@/components/ui/BaseInput.vue'
import { rules, validateAll } from '@/utils/validator'
import { extractFieldErrors } from '@/utils/httpErrors'

const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const errors = reactive({
  name: null,
  email: null,
  password: null,
  password_confirmation: null
})

const error = ref(null)
const loading = ref(false)

function clearErrors() {
  errors.name = null
  errors.email = null
  errors.password = null
  errors.password_confirmation = null
}

const doRegister = async () => {
  error.value = null
  clearErrors()

  // ✅ validação front igual ao backend
  const { valid, errors: e } = validateAll(form, {
    name: [rules.required('Nome')],
    email: [rules.required('E-mail'), rules.email()],
    password: [rules.required('Senha'), rules.min(6, 'Senha')],
    password_confirmation: [
      rules.required('Confirmação de senha'),
      rules.sameAs(() => form.password, 'Confirmação de senha')
    ]
  })

  errors.name = e.name || null
  errors.email = e.email || null
  errors.password = e.password || null
  errors.password_confirmation = e.password_confirmation || null

  if (!valid) return

  loading.value = true

  try {
    const { data } = await api.post('/register', form)

    // ✅ backend retorna { message, erro }
    if (data?.erro === false) {
      // 👉 vai para tela aguardando liberação
      await router.push({
        name: 'awaiting-approval',
        query: { email: form.email }
      })
      return
    }

    error.value = data?.message || 'Não foi possível realizar o cadastro.'
  } catch (err) {
    // ✅ 422 (Laravel validate)
    const fieldErrors = extractFieldErrors(err)
    if (fieldErrors) {
      errors.name = fieldErrors.name || null
      errors.email = fieldErrors.email || null
      errors.password = fieldErrors.password || null
      errors.password_confirmation = fieldErrors.password_confirmation || null
      return
    }

    error.value = 'Erro ao tentar registrar. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>
