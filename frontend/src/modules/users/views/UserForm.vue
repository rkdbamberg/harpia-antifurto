<template>
  <div class="container-fluid">
    <h4 class="mb-4">Editar Usuário</h4>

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
                <!-- Nome -->
                <div class="col-md-6 mb-3">
                  <label>Nome</label>
                  <input v-model="form.name" class="form-control" />
                </div>

                <!-- Email -->
                <div class="col-md-6 mb-3">
                  <label>E-mail</label>
                  <input v-model="form.email" class="form-control" />
                </div>

                <!-- Perfil -->
                <div class="col-md-4 mb-3">
                  <label>Perfil</label>
                  <select v-model="form.role_id" class="form-control">
                    <option value="">Selecione</option>
                    <option value="1">Administrador</option>
                    <option value="2">Usuário</option>
                  </select>
                </div>

                <!-- Status -->
                <div class="col-md-4 mb-3">
                  <label>Status</label>
                  <select v-model="form.active" class="form-control">
                    <option :value="1">Ativo</option>
                    <option :value="0">Inativo</option>
                  </select>
                </div>

                <!-- CPF -->
                <div class="col-md-4 mb-3">
                  <label>CPF</label>
                  <input v-model="form.cpf_cnpj" class="form-control" />
                </div>

                <!-- Telefone -->
                <div class="col-md-4 mb-3">
                  <label>Telefone</label>
                  <input v-model="form.telefone" class="form-control" />
                </div>

                <!-- CEP -->
                <div class="col-md-4 mb-3">
                  <label>CEP</label>
                  <input v-model="form.cep" class="form-control" />
                </div>

                <!-- Logradouro -->
                <div class="col-md-8 mb-3">
                  <label>Logradouro</label>
                  <input v-model="form.logradouro" class="form-control" />
                </div>

                <!-- Número -->
                <div class="col-md-4 mb-3">
                  <label>Número</label>
                  <input v-model="form.numero" class="form-control" />
                </div>

                <!-- Bairro -->
                <div class="col-md-6 mb-3">
                  <label>Bairro</label>
                  <input v-model="form.bairro" class="form-control" />
                </div>

                <!-- Cidade -->
                <div class="col-md-4 mb-3">
                  <label>Cidade</label>
                  <input v-model="form.cidade_id" class="form-control" />
                </div>

                <!-- UF -->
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
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/modules/users/store/userStore'
import avatarDefault from '@/assets/avatar-default.png'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useAlertStore } from '@/stores/alert'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const alert = useAlertStore()

const loading = computed(() => userStore.loading)
const user = ref(null)

/**
 * Form
 */
const form = reactive({
  id: null,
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
  estado_id: '',

  role_id: '',
  active: 1
})

/**
 * Avatar
 */
const avatarPreview = computed(() => {
  return user.value?.photo || avatarDefault
})

const onAvatarChange = (e) => {
  form.imagem = e.target.files[0]
}

/**
 * Carregar usuário
 */
onMounted(async () => {
  try {
    user.value = await userStore.get(route.params.id)
    populateForm()
  } catch (e) {
    alert.error('Erro ao carregar usuário')
    router.push('/users')
  }
})

const populateForm = () => {
  if (!user.value) return

  form.id    = user.value.id
  form.name  = user.value.name ?? ''
  form.email = user.value.email ?? ''

  const profile = user.value.profile ?? {}

  form.cpf_cnpj    = profile.cpf_cnpj ?? ''
  form.telefone    = profile.telefone ?? ''
  form.cep         = profile.cep ?? ''
  form.logradouro  = profile.logradouro ?? ''
  form.bairro      = profile.bairro ?? ''
  form.numero      = profile.numero ?? ''
  form.complemento = profile.complemento ?? ''
  form.cidade_id   = profile.cidade_id ?? ''
  form.estado_id   = profile.estado_id ?? ''

  form.role_id = user.value.role_id ?? ''
  form.active  = user.value.active ?? 1
}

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

    await userStore.save(payload)

    alert.success('Usuário atualizado com sucesso!')
    router.push('/users')
  } catch (e) {
    console.error(e)
    alert.error('Erro ao salvar usuário')
  }
}
</script>
