<template>
  <form @submit.prevent="emitSubmit">
    <div class="row">

      <!-- Avatar (opcional) -->
      <div v-if="showAvatar" class="col-md-3">
        <div class="card text-center">
          <div class="card-body">
            <img :src="avatarPreview" class="rounded-circle mb-3" width="120" height="120" />
            <input type="file" class="form-control" @change="onAvatarChange" />
          </div>
        </div>
      </div>

      <div :class="showAvatar ? 'col-md-9' : 'col-md-12'">
        <div class="row">

          <div class="col-md-6 mb-3">
            <label>Nome</label>
            <input v-model="form.name" class="form-control" />
          </div>

          <div class="col-md-6 mb-3">
            <label>E-mail</label>
            <input v-model="form.email" class="form-control" :disabled="disableEmail" />
          </div>

          <div class="col-md-4 mb-3">
            <label>CPF/CNPJ</label>
            <input
              v-model="form.cpf_cnpj"
              class="form-control"
              maxlength="18"
              @input="onCpfCnpjInput"
            />
          </div>

          <div class="col-md-4 mb-3">
            <label>Telefone</label>
            <input
              v-model="form.telefone"
              class="form-control"
              maxlength="15"
              @input="onPhoneInput"
            />
          </div>

          <div class="col-md-4 mb-3">
            <label>CEP</label>
            <input
              v-model="form.cep"
              class="form-control"
              maxlength="9"
              @input="onCepInput"
              @blur="fetchCEP"
            />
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

          <div class="col-md-6 mb-3">
            <label>Complemento</label>
            <input v-model="form.complemento" class="form-control" />
          </div>

          <div class="col-md-4 mb-3">
            <label>País</label>
            <select v-model="form.pais_id" class="form-control">
              <option value="">Selecione</option>
              <option v-for="p in paises" :key="p.id" :value="p.id">
                {{ p.nome }}
              </option>
            </select>
          </div>

          <div class="col-md-4 mb-3">
            <label>Estado</label>
            <select v-model="form.estado_id" class="form-control" :disabled="!estados.length">
              <option value="">Selecione</option>
              <option v-for="e in estados" :key="e.id" :value="e.id">
                {{ e.nome }}
              </option>
            </select>
          </div>

          <div class="col-md-4 mb-3">
            <label>Cidade</label>
            <select v-model="form.cidade_id" class="form-control" :disabled="!cidades.length">
              <option value="">Selecione</option>
              <option v-for="c in cidades" :key="c.id" :value="c.id">
                {{ c.nome }}
              </option>
            </select>
          </div>

        </div>
      </div>
    </div>

    <!-- Campos extras (Admin: perfil/status) -->
    <slot name="extra-fields" />

    <!-- Ações -->
    <div class="text-end mt-3">
      <slot name="actions" />
    </div>
  </form>
</template>

<script setup>
import { reactive, ref, watch, computed, onMounted } from 'vue'
import api from '@/services/api'
import avatarDefault from '@/assets/avatar-default.png'
import { formatCPFValue, formatPhoneValue, formatCEPValue } from '@/utils/formatters'

const props = defineProps({
  modelValue: { type: Object, required: true },
  showAvatar: { type: Boolean, default: false },
  disableEmail: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'submit'])

/**
 * Local form (cópia mutável do v-model)
 */
const form = reactive({
  ...props.modelValue,
})

watch(
  () => props.modelValue,
  (v) => Object.assign(form, v || {}),
  { deep: true, immediate: true }
)

watch(
  () => [props.modelValue?.pais_id, props.modelValue?.estado_id],
  async ([paisId, estadoId]) => {
    // só hidrata depois que paises já carregaram
    if (!readyPaises.value) return

    // se vierem ids (edição), carrega combos para o select mostrar selecionado
    if (paisId) {
      await loadEstados(paisId)
    } else {
      estados.value = []
    }

    if (estadoId) {
      await loadCidades(estadoId)
    } else {
      cidades.value = []
    }
  },
  { immediate: true }
)

watch(
  form,
  () => emit('update:modelValue', { ...form }),
  { deep: true }
)

/**
 * Combos
 */
const paises = ref([])
const estados = ref([])
const cidades = ref([])

/**
 * Aux CEP
 */
const cepUF = ref(null)
const cepCidadeIbge = ref(null)

/**
 * Avatar
 */
const avatarPreview = computed(() => {
  if (form.imagem) return URL.createObjectURL(form.imagem)
  return form.photo || avatarDefault
})

const onAvatarChange = (e) => {
  form.imagem = e.target.files?.[0] || null
}

/**
 * Máscaras (rodando no INPUT)
 */
const onCpfCnpjInput = (e) => {
  form.cpf_cnpj = formatCPFValue(e.target.value)
}

const onPhoneInput = (e) => {
  form.telefone = formatPhoneValue(e.target.value)
}

const onCepInput = (e) => {
  form.cep = formatCEPValue(e.target.value)
}

/**
 * Loads
 */
const readyPaises = ref(false)

const loadPaises = async () => {
  const { data } = await api.get('/paises')
  paises.value = data
  readyPaises.value = true
}

/**
 * CEP
 */
const fetchCEP = async () => {
  const cep = (form.cep || '').replace(/\D/g, '')
  if (cep.length !== 8) return

  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await res.json()

    if (data.erro) return

    form.logradouro = data.logradouro ?? ''
    form.bairro = data.bairro ?? ''

    // Brasil fixo
    const brasil = paises.value.find(p => p.codigo === 'BR')
    if (brasil) form.pais_id = brasil.id

    cepUF.value = data.uf
    cepCidadeIbge.value = data.ibge
  } catch (e) {
    console.error('Erro ao buscar CEP', e)
  }
}

const loadEstados = async (paisId) => {
  if (!paisId) { estados.value = []; return }
  const { data } = await api.get(`/paises/${paisId}/estados`)
  estados.value = data
}

const loadCidades = async (estadoId) => {
  if (!estadoId) { cidades.value = []; return }
  const { data } = await api.get(`/estados/${estadoId}/cidades`)
  cidades.value = data
}

const hydrateCombosFromValues = async () => {
  // precisa de paises carregados primeiro
  await loadEstados(form.pais_id)
  await loadCidades(form.estado_id)
}

/**
 * Watch: País -> Estados
 */
watch(() => form.pais_id, async (paisId) => {
  form.estado_id = ''
  form.cidade_id = ''
  estados.value = []
  cidades.value = []

  if (!paisId) return

  const { data } = await api.get(`/paises/${paisId}/estados`)
  estados.value = data

  // se CEP trouxe uf, seleciona
  if (cepUF.value) {
    const estado = estados.value.find(e => e.uf === cepUF.value)
    if (estado) form.estado_id = estado.id
  }
})

/**
 * Watch: Estado -> Cidades
 */
watch(() => form.estado_id, async (estadoId) => {
  form.cidade_id = ''
  cidades.value = []

  if (!estadoId) return

  const { data } = await api.get(`/estados/${estadoId}/cidades`)
  cidades.value = data

  // se CEP trouxe IBGE e o ID da cidade é o IBGE:
  if (cepCidadeIbge.value) {
    form.cidade_id = cepCidadeIbge.value
    cepCidadeIbge.value = null
    cepUF.value = null
  }
})

/**
 * Init
 */
onMounted(async () => {
  await loadPaises()
  await hydrateCombosFromValues()
})

const emitSubmit = () => emit('submit', { ...form })
</script>
