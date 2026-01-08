<template>
  <span
    class="d-inline-flex align-items-center"
    :class="sizeClass"
    v-html="icon"
  />
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: String, default: 'md' }
})

const icons = import.meta.glob('./icons/*.svg', {
  eager: true,
  as: 'raw'
})

const icon = computed(() => {
  return icons[`./icons/${props.name}.svg`] || ''
})

const sizeClass = computed(() => ({
  sm: 'icon-sm',
  md: 'icon-md',
  lg: 'icon-lg'
}[props.size]))
</script>

<style scoped>
.icon-sm svg { width: 16px; height: 16px }
.icon-md svg { width: 20px; height: 20px }
.icon-lg svg { width: 24px; height: 24px }
</style>
