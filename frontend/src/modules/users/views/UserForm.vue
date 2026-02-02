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
            <select v-model="form.role_id" class="form-control">
              <option value="">Selecione</option>
              <option v-for="r in roles" :key="r.id" :value="r.id">
                {{ r.nome }}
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
        <BaseButton  type="submit" icon="save" :loading="loading">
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
  role_id: '',
  status_id: '',

  // profile
  cpf_cnpj: '',
  telefone: '',
  cep: '',
  logradouro: '',
  bairro: '',
  numero: '',
  complemento: '',
  nascimento: '',
  pais_id: '',
  estado_id: '',
  cidade_id: '',
})

/**
 * Combos admin
 */
const roles = reactive([])
const statusList = reactive([])

/**
 * Load combos
 */
const loadRoles = async () => {
  const { data } = await api.get('/roles')
  roles.splice(0, roles.length, ...data)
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
  form.role_id = data.role_id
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
    nascimento: (profile.nascimento ?? '').slice(0, 10),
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
    loadRoles(),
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

    cleaned.pais_id = cleaned.pais_id ? Number(cleaned.pais_id) : null
    cleaned.estado_id = cleaned.estado_id ? Number(cleaned.estado_id) : null
    cleaned.cidade_id = cleaned.cidade_id ? Number(cleaned.cidade_id) : null

    if (isEdit.value) {
      await api.put(`/users/${route.params.id}`, cleaned)
    } else {
      await api.post('/users', cleaned)
    }

    console.log('SALVANDO cleaned:', cleaned)

    alert.success('Usuário salvo com sucesso')
    router.push('/users')
  } catch (e) {
    console.error(e)
    alert.error('Erro ao salvar usuário')
  }
}
</script>
