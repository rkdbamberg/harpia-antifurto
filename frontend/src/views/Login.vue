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

          <button class="btn btn-primary w-100" @click="doLogin">Entrar</button>

          <p class="text-danger mt-3 text-center" v-if="error">{{ error }}</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref(null)

const router = useRouter()
const auth = useAuthStore()

const doLogin = async () => {
  try {
    error.value = null
    await auth.login(email.value, password.value)
    router.push('/')
  } catch (err) {
    error.value = 'Credenciais inválidas'
  }
}
</script>
