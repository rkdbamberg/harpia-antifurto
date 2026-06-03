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
            <label>Nascimento</label>
            <input v-model="form.nascimento" type="date" class="form-control" />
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

    <!-- Campos extras (Admin: role/status etc.) -->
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

const normalizeIds = () => {
  form.pais_id = form.pais_id ? Number(form.pais_id) : ''
  form.estado_id = form.estado_id ? Number(form.estado_id) : ''
  form.cidade_id = form.cidade_id ? Number(form.cidade_id) : ''
}

const normalizeNascimento = () => {
  if (!form.nascimento) return

  // Se vier como ISO/datetime, corta para YYYY-MM-DD
  if (typeof form.nascimento === 'string' && form.nascimento.length >= 10) {
    form.nascimento = form.nascimento.slice(0, 10)
  }
}

const props = defineProps({
  modelValue: { type: Object, required: true },
  showAvatar: { type: Boolean, default: false },
  disableEmail: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'submit'])

/**
 * Local form (mutável)
 */
const form = reactive({ ...props.modelValue })

const syncing = ref(false)

watch(
  () => props.modelValue,
  (v) => {
    syncing.value = true
    Object.assign(form, v || {})
    normalizeIds()
    normalizeNascimento()
    syncing.value = false
  },
  { deep: true, immediate: true }
)

watch(
  form,
  () => {
    if (!syncing.value) emit('update:modelValue', { ...form })
  },
  { deep: true }
)

/**
 * Combos
 */
const paises = ref([])
const estados = ref([])
const cidades = ref([])
const readyPaises = ref(false)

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
 * Máscaras
 */
const onCpfCnpjInput = (e) => (form.cpf_cnpj = formatCPFValue(e.target.value))
const onPhoneInput = (e) => (form.telefone = formatPhoneValue(e.target.value))
const onCepInput = (e) => (form.cep = formatCEPValue(e.target.value))

/**
 * Loads
 */
const loadPaises = async () => {
  const { data } = await api.get('/paises')
  paises.value = data
  readyPaises.value = true
}

const loadEstados = async (paisId) => {
  if (!paisId) {
    estados.value = []
    return
  }
  const { data } = await api.get(`/paises/${paisId}/estados`)
  estados.value = data
}

const loadCidades = async (estadoId) => {
  if (!estadoId) {
    cidades.value = []
    return
  }
  const { data } = await api.get(`/estados/${estadoId}/cidades`)
  cidades.value = data

  normalizeIds()
}

/**
 * Hidrata combos quando abre em edição
 */
const hydrate = async () => {
  if (!readyPaises.value) return

  syncing.value = true
  await loadEstados(form.pais_id)
  await loadCidades(form.estado_id)
  syncing.value = false
}

/**
 * Quando o pai seta ids depois (ex.: loadUser no UserForm),
 * precisamos hidratar os combos para o select exibir selecionado.
 */
watch(
  () => [props.modelValue?.pais_id, props.modelValue?.estado_id],
  async () => {
    await hydrate()
  },
  { immediate: true }
)

/**
 * Watchers de seleção manual
 * - se usuário mudou país, carrega estados e limpa dependências
 * - se usuário mudou estado, carrega cidades e limpa cidade
 */
watch(() => form.pais_id, async (paisId, old) => {
  if (!readyPaises.value) return
  if (paisId === old) return

  // ✅ se veio do banco/hydrate, não apaga estado/cidade
  if (syncing.value) {
    await loadEstados(paisId)
    return
  }

  // ✅ mudança manual: reseta dependências
  form.estado_id = ''
  form.cidade_id = ''
  await loadEstados(paisId)
  cidades.value = []
})

watch(() => form.estado_id, async (estadoId, old) => {
  if (estadoId === old) return

  // ✅ se veio do banco/hydrate, não apaga cidade
  if (syncing.value) {
    await loadCidades(estadoId)
    return
  }

  // ✅ mudança manual: reseta cidade
  form.cidade_id = ''
  await loadCidades(estadoId)
})

// aplica máscara no CEP também quando vier do backend (edição) ou via populate
watch(
  () => form.cep,
  (v) => {
    if (!v) return
    const masked = formatCEPValue(String(v))
    if (masked !== v) form.cep = masked
  }
)

watch(
  () => form.cpf_cnpj,
  (v) => {
    if (!v) return
    const masked = formatCPFValue(String(v))
    if (masked !== v) form.cpf_cnpj = masked
  }
)

watch(
  () => form.telefone,
  (v) => {
    if (!v) return
    const masked = formatPhoneValue(String(v))
    if (masked !== v) form.telefone = masked
  }
)

/**
 * CEP: orquestra o carregamento completo (sem depender dos watchers)
 */
const fetchCEP = async () => {
  const cep = (form.cep || '').replace(/\D/g, '')
  if (cep.length !== 8) return
  if (!readyPaises.value) return

  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await res.json()
    if (data.erro) return

    form.logradouro = data.logradouro ?? ''
    form.bairro = data.bairro ?? ''

    // Brasil fixo
    const brasil = paises.value.find((p) => p.codigo === 'BR')
    if (!brasil) return

    // 1) país
    form.pais_id = brasil.id

    // 2) estados do país
    await loadEstados(form.pais_id)

    // 3) selecionar estado pela UF
    const estado = estados.value.find((e) => e.uf === data.uf)
    if (estado) {
      form.estado_id = estado.id

      // 4) cidades do estado
      await loadCidades(form.estado_id)

      // 5) cidade_id = IBGE (id da sua tabela)
      if (data.ibge) {
        form.cidade_id = Number(data.ibge)
      }
    }
  } catch (e) {
    console.error('Erro ao buscar CEP', e)
  }
}

/**
 * Init
 */
onMounted(async () => {
  await loadPaises()
  await hydrate()
})

const emitSubmit = () => emit('submit', { ...form })
</script>
