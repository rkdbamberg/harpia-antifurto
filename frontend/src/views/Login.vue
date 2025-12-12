<template>
    <div class="container d-flex justify-content-center align-items-center" style="height: 100vh; width: 200vh;">
        <div class="col-md-4">

            <div class="card shadow">
                <div class="card-body">
                    <h4 class="text-center mb-3">Login</h4>

                    <div class="mb-3">
                        <label>Email</label>
                        <input v-model="email" type="email" class="form-control" />
                    </div>

                    <div class="mb-3">
                        <label>Senha</label>
                        <input v-model="password" type="password" class="form-control" />
                    </div>

                    <button
                        class="btn btn-primary w-100"
                        @click="doLogin"
                        :disabled="loading"
                    >
                        <span v-if="loading">Entrando...</span>
                        <span v-else>Entrar</span>
                    </button>

                    <button class="btn btn-link w-100 mt-2" @click="$router.push('/register')">
                        Registrar-se
                    </button>

                    <p class="text-danger mt-3 text-center" v-if="error">{{ error }}</p>

                    <div class="mb-3">
                        <button class="btn btn-secondary w-100" @click="generateHash">
                            Gerar hash da senha
                        </button>
                    </div>

                    <div v-if="generatedHash" class="alert alert-info mt-2 small">
                        <strong>Hash gerado:</strong><br>
                        <code>{{ generatedHash }}</code>
                    </div>

                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import bcrypt from 'bcryptjs'

const email = ref('')
const password = ref('')
const error = ref(null)
const loading = ref(false)

const router = useRouter()
const auth = useAuthStore()

const doLogin = async () => {
  error.value = null

  // Validações simples
  if (!email.value) {
    error.value = 'Informe o email'
    return
  }
  if (!password.value) {
    error.value = 'Informe a senha'
    return
  }

  loading.value = true

  try {
    const result = await auth.login(email.value, password.value)

    // Backend vai retornar algo como:
    // statusCode: 401, message: 'blocked' | 'new' | 'deleted' | 'invalid'
    if (result?.statusCode === 401) {
      switch (result.message) {
        case 'blocked':
          error.value = 'Usuário bloqueado.'
          break
        case 'new':
          error.value = 'Usuário ainda não habilitado.'
          break
        case 'deleted':
          error.value = 'Usuário excluído.'
          break
        default:
          error.value = 'Credenciais inválidas.'
      }

      loading.value = false
      return
    }

    router.push('/')
  } catch (err) {
    error.value = 'Erro ao tentar entrar. Tente novamente.'
  }

  loading.value = false
}

const generatedHash = ref(null)

const generateHash = () => {
  if (!password.value) {
    error.value = 'Digite uma senha para gerar o hash'
    return
  }

  generatedHash.value = bcrypt.hashSync(password.value, 10)
  error.value = null
}
</script>
