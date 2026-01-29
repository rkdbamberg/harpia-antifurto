<template>
  <div class="container-fluid">
    <h4 class="mb-4">
      {{ isEdit ? 'Editar Usuário' : 'Novo Usuário' }}
    </h4>

    <UserProfileForm
      v-model="form"
      :show-avatar="false"
      @submit="submit"
    >

      <!-- CAMPOS EXCLUSIVOS DO ADMIN -->
      <template #extra-fields>

        <div class="row">
          <div class="col-md-4 mb-3">
            <label>Perfil</label>
            <select v-model="form.perfil_id" class="form-control">
              <option value="">Selecione</option>
              <option v-for="p in perfis" :key="p.id" :value="p.id">
                {{ p.nome }}
              </option>
            </select>
          </div>

          <div class="col-md-4 mb-3">
            <label>Status</label>
            <select v-model="form.status_id" class="form-control">
              <option value="">Selecione</option>
              <option v-for="s in statusList" :key="s.id" :value="s.id">
                {{ s.nome }}
              </option>
            </select>
          </div>

        </div>

      </template>

      <template #actions>
        <BaseButton icon="save" :loading="loading">
          Salvar
        </BaseButton>
      </template>

    </UserProfileForm>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import UserProfileForm from '@/components/user/UserProfileForm.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import api from '@/services/api'
import { useAlertStore } from '@/stores/alert'
import { validateCPF, validateCNPJ } from '@/utils/formatters'

const route = useRoute()
const router = useRouter()
const alert = useAlertStore()

const isEdit = computed(() => !!route.params.id)
const loading = computed(() => false)

/**
 * Form
 */
const form = reactive({
  // users
  name: '',
  email: '',
  password: '',

  // admin
  perfil_id: '',
  status_id: '',

  // profile
  cpf_cnpj: '',
  telefone: '',
  cep: '',
  logradouro: '',
  bairro: '',
  numero: '',
  complemento: '',
  pais_id: '',
  estado_id: '',
  cidade_id: '',
})

/**
 * Combos admin
 */
const perfis = reactive([])
const statusList = reactive([])

/**
 * Load combos
 */
const loadPerfis = async () => {
  const { data } = await api.get('/perfis')
  perfis.splice(0, perfis.length, ...data)
}

const loadStatus = async () => {
  const { data } = await api.get('/status')
  statusList.splice(0, statusList.length, ...data)
}

/**
 * Load user (edit)
 */
const loadUser = async () => {
  if (!isEdit.value) return

  const { data } = await api.get(`/users/${route.params.id}`)

  form.name = data.name
  form.email = data.email
  form.perfil_id = data.perfil_id
  form.status_id = data.status_id

  const profile = data.profile || {}

  Object.assign(form, {
    cpf_cnpj: profile.cpf_cnpj ?? '',
    telefone: profile.telefone ?? '',
    cep: profile.cep ?? '',
    logradouro: profile.logradouro ?? '',
    bairro: profile.bairro ?? '',
    numero: profile.numero ?? '',
    complemento: profile.complemento ?? '',
    pais_id: profile.pais_id ?? '',
    estado_id: profile.estado_id ?? '',
    cidade_id: profile.cidade_id ?? '',
  })
}

/**
 * Mounted
 */
onMounted(async () => {
  await Promise.all([
    loadPerfis(),
    loadStatus(),
  ])

  await loadUser()
})

/**
 * Submit
 */
const submit = async (data) => {
  try {
    const cleaned = { ...data }

    cleaned.cpf_cnpj = cleaned.cpf_cnpj?.replace(/\D/g, '')
    cleaned.telefone = cleaned.telefone?.replace(/\D/g, '')
    cleaned.cep = cleaned.cep?.replace(/\D/g, '')

    if (cleaned.cpf_cnpj) {
      const valid =
        cleaned.cpf_cnpj.length <= 11
          ? validateCPF(cleaned.cpf_cnpj)
          : validateCNPJ(cleaned.cpf_cnpj)

      if (!valid) {
        alert.error('CPF/CNPJ inválido')
        return
      }
    }

    if (isEdit.value) {
      await api.put(`/users/${route.params.id}`, cleaned)
    } else {
      await api.post('/users', cleaned)
    }

    alert.success('Usuário salvo com sucesso')
    router.push('/users')
  } catch (e) {
    console.error(e)
    alert.error('Erro ao salvar usuário')
  }
}
</script>
