<template>
  <div class="container-fluid">
    <h4 class="mb-4">Meu Perfil</h4>

    <UserProfileForm
      v-model="form"
      show-avatar
      @submit="submit"
    >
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
import { useAuthStore } from '@/modules/auth/store/authStore'
import { useProfileStore } from '@/modules/profile/store/profileStore'
import UserProfileForm from '@/components/user/UserProfileForm.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useAlertStore } from '@/stores/alert'
import { validateCPF, validateCNPJ } from '@/utils/formatters'

const authStore = useAuthStore()
const profileStore = useProfileStore()
const alert = useAlertStore()

const loading = computed(() => profileStore.loading)

/**
 * Form base
 */
const form = reactive({
  // users
  name: '',
  email: '',
  photo: '',

  // profile
  imagem: null,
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
 * Populate form
 */
const populateForm = () => {
  const user = authStore.user
  if (!user) return

  // users
  form.name = user.name ?? ''
  form.email = user.email ?? ''
  form.photo = user.photo ?? ''

  // profile (pode ser null)
  const profile = user.profile || {}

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
  if (!authStore.user && authStore.token) {
    await authStore.fetchMe()
  }

  populateForm()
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

    const payload = new FormData()
    Object.entries(cleaned).forEach(([k, v]) => {
      if (v !== null && v !== '') payload.append(k, v)
    })

    await profileStore.update(payload)
    await authStore.fetchMe()

    alert.success('Perfil atualizado com sucesso!')
  } catch (e) {
    console.error(e)
    alert.error('Erro ao salvar perfil')
  }
}
</script>
