<template>
  <div class="camera-grid">
    <div class="row g-3">
      <div
        v-for="camera in cameras"
        :key="camera.id"
        class="col-12 col-md-6 col-lg-4 col-xl-3"
      >
        <CameraCard :camera="camera" />
      </div>
    </div>

    <!-- Mensagem quando não há câmeras -->
    <div v-if="cameras.length === 0" class="text-center py-5">
      <i class="bi bi-camera-video-off display-1 text-muted"></i>
      <h4 class="mt-3 text-muted">Nenhuma câmera configurada</h4>
      <p class="text-muted">Adicione câmeras para começar o monitoramento.</p>
    </div>
  </div>
</template>

<script setup>
import CameraCard from './CameraCard.vue'

defineProps({
  cameras: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.camera-grid {
  min-height: 400px;
}
</style>