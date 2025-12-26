<script setup>
import { onMounted, reactive } from 'vue'
import { useProfileStore } from '../store/profileStore'

const store = useProfileStore()

const form = reactive({
  name: '',
  email: ''
})

onMounted(async () => {
  await store.loadProfile()
  Object.assign(form, store.profile)
})

const submit = async () => {
  await store.updateProfile(form)
  alert('Perfil atualizado com sucesso')
}
</script>

<template>
  <div class="container mt-4">
    <h3>Meu Perfil</h3>

    <form @submit.prevent="submit" class="mt-3">
      <div class="mb-3">
        <label class="form-label">Nome</label>
        <input v-model="form.name" class="form-control" />
      </div>

      <div class="mb-3">
        <label class="form-label">E-mail</label>
        <input v-model="form.email" class="form-control" disabled />
      </div>

      <button class="btn btn-primary">Salvar</button>
    </form>
  </div>
</template>
