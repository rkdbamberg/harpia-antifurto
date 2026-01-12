<template>
  <div class="card">
    <div class="card-body">
      <h4 class="mb-3">
        {{ isEdit ? 'Editar Usuário' : 'Novo Usuário' }}
      </h4>

      <form @submit.prevent="save">
        <div class="mb-3">
          <label>Nome</label>
          <input v-model="form.name" class="form-control" />
        </div>

        <div class="mb-3">
          <label>Email</label>
          <input v-model="form.email" class="form-control" />
        </div>

        <div class="mb-3">
          <label>Senha</label>
          <input
            type="password"
            v-model="form.password"
            class="form-control"
            :placeholder="isEdit ? 'Deixe em branco para manter' : ''"
          />
        </div>

        <div class="mb-3">
          <label>Perfil</label>
          <select v-model="form.perfil_id" class="form-select">
            <option value="">Selecione</option>
            <option
              v-for="perfil in perfis"
              :key="perfil.id"
              :value="perfil.id"
            >
              {{ perfil.nome }}
            </option>
          </select>
        </div>

        <button class="btn btn-success">Salvar</button>
        <RouterLink to="/usuarios" class="btn btn-secondary ms-2">
          Voltar
        </RouterLink>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/modules/users/store/userStore'
import api from '@/services/api'

const store = useUserStore()
const route = useRoute()
const router = useRouter()

const form = reactive({
  id: null,
  name: '',
  email: '',
  password: '',
  perfil_id: ''
})

const isEdit = computed(() => !!route.params.id)

const perfis = reactive([])

onMounted(async () => {
  const { data } = await api.get('/perfis')
  perfis.push(...data)

  if (isEdit.value) {
    const user = await store.get(route.params.id)
    Object.assign(form, user)
    form.password = ''
  }
})

const save = async () => {
  await store.save(form)
  router.push('/usuarios')
}
</script>
