<template>
  <div class="container-fluid">
    <h4 class="mb-4">Meu Perfil</h4>

    <div class="row">
      <!-- Avatar -->
      <div class="col-md-3">
        <div class="card text-center">
          <div class="card-body">
            <img
              :src="avatarPreview"
              class="rounded-circle mb-3"
              width="120"
              height="120"
            />
            <input
              type="file"
              class="form-control"
              @change="onAvatarChange"
            />
          </div>
        </div>
      </div>

      <!-- Dados -->
      <div class="col-md-9">
        <div class="card">
          <div class="card-body">
            <form @submit.prevent="submit">

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label>Nome</label>
                  <input v-model="form.name" class="form-control" />
                </div>

                <div class="col-md-6 mb-3">
                  <label>E-mail</label>
                  <input v-model="form.email" class="form-control" disabled />
                </div>

                <div class="col-md-4 mb-3">
                  <label>CPF</label>
                  <input v-model="form.cpf_cnpj" class="form-control" />
                </div>

                <div class="col-md-4 mb-3">
                  <label>Telefone</label>
                  <input v-model="form.telefone" class="form-control" />
                </div>

                <div class="col-md-4 mb-3">
                  <label>CEP</label>
                  <input v-model="form.cep" class="form-control" />
                </div>

                <div class="col-md-8 mb-3">
                  <label>Logradouro</label>
                  <input v-model="form.logradouro" class="form-control" />
                </div>

                <div class="col-md-4 mb-3">
                  <label>Número</label>
                  <input v-model="form.numero" class="form-control" />
                </div>

                <div class="col-md-6 mb-3">
                  <label>Bairro</label>
                  <input v-model="form.bairro" class="form-control" />
                </div>

                <div class="col-md-4 mb-3">
                  <label>Cidade</label>
                  <input type="hidden" v-model="form.cidade_id" class="form-control" />
                  <input v-model="form.cidade" class="form-control" />
                </div>

                <div class="col-md-2 mb-3">
                  <label>UF</label>
                  <select v-model="form.estado_id" class="form-control">
                    <option value="">Selecione</option>
                    <option value="1">AC</option>
                    <option value="2">AL</option>
                    <option value="3">AP</option>
                    <option value="4">AM</option>
                    <option value="5">BA</option>
                    <option value="6">CE</option>
                    <option value="7">DF</option>
                    <option value="8">ES</option>
                    <option value="9">GO</option>
                    <option value="10">MA</option>
                    <option value="11">MT</option>
                    <option value="12">MS</option>
                    <option value="13">MG</option>
                    <option value="14">PA</option>
                    <option value="15">PB</option>
                    <option value="16">PR</option>
                    <option value="17">PE</option>
                    <option value="18">PI</option>
                    <option value="19">RJ</option>
                    <option value="20">RN</option>
                    <option value="21">RS</option>
                    <option value="22">RO</option>
                    <option value="23">RR</option>
                    <option value="24">SC</option>
                    <option value="25">SP</option>
                    <option value="26">SE</option>
                    <option value="27">TO</option>
                  </select>
                </div>
              </div>

              <div class="text-end">
                <BaseButton icon="save" :loading="loading">
                  Salvar
                </BaseButton>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, computed, onMounted } from 'vue'
import { useAuthStore } from '@/modules/auth/store/authStore'
import authService from '@/modules/auth/services/authService'
import { useProfileStore } from '@/modules/profile/store/profileStore'
import avatarDefault from '@/assets/avatar-default.png'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useAlertStore } from '@/stores/alert'

const authStore = useAuthStore()
const profileStore = useProfileStore()
const loading = computed(() => profileStore.loading)
const alert = useAlertStore()

onMounted(async () => {

  // Se não tivermos user ou profile, tentar buscar (apenas se houver token)
  if (!authStore.user || !authStore.user.profile) {
    if (!authStore.token) {
      console.warn('Profile: token ausente, não vou chamar fetch')
    } else {
      try {
        if (typeof authStore.fetchMe === 'function') {
          await authStore.fetchMe()
        } else if (typeof authStore.fetchUser === 'function') {
          await authStore.fetchUser()
        } else {
          const { data } = await authService.me()
          authStore.user = data
        }
      } catch (e) {
        console.error('Profile: erro ao chamar fetch do authStore', e)
      }
    }
  }

  // Garantir que o profile é carregado (se já estiver disponível)
  if (authStore.user?.profile) {
    populateForm()
  }
})

/**
 * Formulário
 * nomes = backend
 */
const form = reactive({
  name: '',
  email: '',
  imagem: null,
  cpf_cnpj: '',
  telefone: '',
  cep: '',
  logradouro: '',
  bairro: '',
  numero: '',
  complemento: '',
  cidade_id: '',
  estado_id: ''
})

/**
 * Avatar
 */
const avatarPreview = computed(() => {
  return authStore.user?.photo || avatarDefault
})

const onAvatarChange = (e) => {
  form.imagem = e.target.files[0]
}

/**
 * Popular form quando o usuário carregar
 */
const populateForm = () => {
  const user = authStore.user
  if (!user) return

  // dados do usuário
  form.name  = user.name ?? ''
  form.email = user.email ?? ''

  // dados do profile
  const profile = user.profile ?? {}

  form.cpf_cnpj    = profile.cpf_cnpj ?? ''
  form.telefone    = profile.telefone ?? ''
  form.cep         = profile.cep ?? ''
  form.logradouro  = profile.logradouro ?? ''
  form.bairro      = profile.bairro ?? ''
  form.numero      = profile.numero ?? ''
  form.complemento = profile.complemento ?? ''
  form.cidade_id   = profile.cidade_id ?? ''
  form.estado_id   = profile.estado_id ?? ''
}

// Observar user com deep para capturar mudanças no objeto
watch(
  () => authStore.user,
  () => {
    populateForm()
  },
  { immediate: true, deep: true }
)


/**
 * Submit
 */
const submit = async () => {
  try {
    const payload = new FormData()

    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== '') {
        payload.append(key, value)
      }
    })

    await profileStore.update(payload)

    alert.success('Perfil atualizado com sucesso!')
  } catch (e) {
    console.error(e)
    alert.error('Erro ao salvar o perfil. Tente novamente.')
  }
}

</script>
