<template>
  <div
    v-if="alert.show"
    class="alert alert-dismissible fade show"
    :class="`alert-${alert.type}`"
    role="alert"
  >
    {{ alert.message }}

    <button
      type="button"
      class="btn-close"
      @click="alert.hide()"
    />
  </div>
</template>

<script setup>
import { useAlertStore } from '@/stores/alert'

const alert = useAlertStore()
</script>
