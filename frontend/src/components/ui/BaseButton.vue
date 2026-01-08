<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'btn',
      `btn-${variant}`,
      size && `btn-${size}`
    ]"
  >
    <!-- loading -->
    <span
      v-if="loading"
      class="spinner-border spinner-border-sm me-2"
    ></span>

    <!-- icon -->
    <BaseIcon
      v-else-if="icon"
      :name="icon"
      size="sm"
      class="me-2"
    />

    <slot />
  </button>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'

defineProps({
  type: { type: String, default: 'button' },
  variant: { type: String, default: 'primary' },
  size: { type: String, default: null },
  icon: { type: String, default: null },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false }
})
</script>
