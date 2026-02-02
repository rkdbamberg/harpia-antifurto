<template>
  <div class="mb-3">
    <label v-if="label" class="form-label">{{ label }}</label>

    <input
      v-bind="$attrs"
      :type="type"
      :value="modelValue"
      @input="onInput"
      class="form-control"
      :class="{ 'is-invalid': !!error }"
    />

    <div class="invalid-feedback" v-if="error">
      {{ error }}
    </div>

    <small class="text-muted" v-if="hint && !error">
      {{ hint }}
    </small>
  </div>
</template>

<script setup>
const props = defineProps({
  label: { type: String, default: '' },
  modelValue: { type: [String, Number], default: '' },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  type: { type: String, default: 'text' }
})

const emit = defineEmits(['update:modelValue', 'input'])

function onInput(e) {
  emit('update:modelValue', e.target.value)
  emit('input', e.target.value)
}
</script>
