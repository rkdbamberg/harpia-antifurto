<template>
  <form @submit.prevent="onSubmit">
    <div class="row">

      <!-- AVATAR (opcional) -->
      <div v-if="showAvatar" class="col-md-3 text-center mb-4">
        <img
          :src="avatarPreview"
          class="img-thumbnail rounded-circle mb-2"
          style="width:120px;height:120px"
        />
        <input type="file" class="form-control" @change="onAvatarChange" />
      </div>

      <div :class="showAvatar ? 'col-md-9' : 'col-md-12'">
        <div class="row">

          <div class="col-md-6 mb-3">
            <label>Nome</label>
            <input v-model="localForm.name" class="form-control" required />
          </div>

          <div class="col-md-6 mb-3">
            <label>E-mail</label>
            <input
              v-model="localForm.email"
              type="email"
              class="form-control"
              required
            />
          </div>

          <div class="col-md-4 mb-3">
            <label>CPF / CNPJ</label>
            <input v-model="localForm.cpf_cnpj" class="form-control" />
          </div>

          <div class="col-md-4 mb-3">
            <label>Telefone</label>
            <input v-model="localForm.telefone" class="form-control" />
          </div>

          <div class="col-md-4 mb-3">
            <label>CEP</label>
            <input
              v-model="localForm.cep"
              class="form-control"
              @blur="buscarCep"
            />
          </div>

          <div class="col-md-6 mb-3">
            <label>Logradouro</label>
            <input v-model="localForm.logradouro" class="form-control" />
          </div>

          <div class="col-md-3 mb-3">
            <label>Número</label>
            <input v-model="localForm.numero" class="form-control" />
          </div>

          <div class="col-md-3 mb-3">
            <label>Complemento</label>
            <input v-model="localForm.complemento" class="form-control" />
          </div>

          <div class="col-md-4 mb-3">
            <label>País</label>
            <select
              v-model="localForm.pais_id"
              class="form-control"
              @change="loadEstados"
            >
              <option value="">Selecione</option>
              <option v-for="p in paises" :key="p.id" :value="p.id">
                {{ p.nome }}
              </option>
            </select>
          </div>

          <div class="col-md-4 mb-3">
            <label>Estado</label>
            <select
              v-model="localForm.estado_id"
              class="form-control"
              @change="loadCidades"
            >
              <option value="">Selecione</option>
              <option v-for="e in estados" :key="e.id" :value="e.id">
                {{ e.nome }}
              </option>
            </select>
          </div>

          <div class="col-md-4 mb-3">
            <label>Cidade</label>
            <select v-model="localForm.cidade_id" class="form-control">
              <option value="">Selecione</option>
              <option v-for="c in cidades" :key="c.id" :value="c.id">
                {{ c.nome }}
              </option>
            </select>
          </div>

        </div>
      </div>
    </div>

    <!-- CAMPOS EXTRAS (ADMIN) -->
    <slot name="extra-fields"></slot>

    <!-- AÇÕES -->
    <div class="mt-4">
      <slot name="actions">
        <button class="btn btn-primary">Salvar</button>
      </slot>
    </div>
  </form>
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import api from '@/services/api'

/**
 * Props / Emits
 */
const props = defineProps({
  modelValue: { type: Object, required: true },
  showAvatar: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue', 'submit'])

/**
 * Form local (clone)
 */
const localForm = ref({ ...props.modelValue })

watch(
  () => props.modelValue,
  v => (localForm.value = { ...v }),
  { deep: true }
)

watch(
  localForm,
  v => emit('update:modelValue', v),
  { deep: true }
)

/**
 * Avatar
 */
const avatarPreview = ref('/img/avatar-default.png')

const onAvatarChange = e => {
  const file = e.target.files[0]
  if (!file) return
  localForm.value.avatar = file
  avatarPreview.value = URL.createObjectURL(file)
}

/**
 * Combos
 */
const paises = ref([])
const estados = ref([])
const cidades = ref([])

/**
 * Loaders
 */
const loadPaises = async () => {
  const { data } = await api.get('/paises')
  paises.value = data
}

const loadEstados = async () => {
  if (!localForm.value.pais_id) return
  const { data } = await api.get(`/estados/${localForm.value.pais_id}`)
  estados.value = data
}

const loadCidades = async () => {
  if (!localForm.value.estado_id) return
  const { data } = await api.get(`/cidades/${localForm.value.estado_id}`)
  cidades.value = data
}

/**
 * CEP
 */
const buscarCep = async () => {
  const cep = localForm.value.cep?.replace(/\D/g, '')
  if (!cep || cep.length !== 8) return

  const { data } = await api.get(`/cep/${cep}`)

  localForm.value.logradouro = data.logradouro
  localForm.value.bairro = data.bairro

  // Brasil fixo
  localForm.value.pais_id = 1

  // Estado via UF
  const estado = estados.value.find(e => e.uf === data.uf)
  if (estado) {
    localForm.value.estado_id = estado.id
    await loadCidades()
  }

  // Cidade via IBGE (id)
  localForm.value.cidade_id = data.ibge
}

/**
 * Submit
 */
const onSubmit = () => {
  emit('submit', { ...localForm.value })
}

/**
 * Init
 */
onMounted(async () => {
  await loadPaises()

  if (localForm.value.pais_id) {
    await loadEstados()
  }

  if (localForm.value.estado_id) {
    await loadCidades()
  }
})
</script>
