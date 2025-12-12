<template>
    <div class="container d-flex justify-content-center align-items-center" style="width: 400vh;">
        <div class="col-md-6">
            <div class="card shadow">
                <div class="card-body">
                    <h4 class="text-center mb-3">Registrar Usuário</h4>

                    <div class="mb-3">
                        <label>Nome</label>
                        <input v-model="name" type="text" class="form-control" required />
                    </div>

                    <div class="mb-3">
                        <label>Email</label>
                        <input v-model="email" type="email" class="form-control" required/>
                    </div>

                    <div class="mb-3">
                        <label>Senha</label>
                        <input v-model="password" type="password" class="form-control" />
                    </div>

                    <div class="mb-3">
                        <label>Confirmação de Senha</label>
                        <input v-model="password_confirmation" type="password" class="form-control" />
                    </div>

                    <button class="btn btn-primary w-100" @click="registerUser">
                        Registrar
                    </button>

                    <p class="text-danger mt-3 text-center" v-if="error">{{ error }}</p>
                    <p class="text-success mt-3 text-center" v-if="success">{{ success }}</p>

                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')
const error = ref(null)
const success = ref(null)

const registerUser = async () => {
  error.value = null
  success.value = null

  try {
    await axios.post('http://localhost:8000/api/register', {
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value
    })

    success.value = 'Usuário criado com sucesso!'

    setTimeout(() => {
      window.location.href = '/'
    }, 1200)

  } catch (err) {
    error.value = err.response?.data?.message || 'Erro ao registrar usuário'
  }
}
</script>