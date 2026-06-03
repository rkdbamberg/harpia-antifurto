<template>
  <div class="camera-card border rounded shadow-sm bg-dark text-white">
    <div class="camera-header d-flex justify-content-between align-items-center p-2">
      <div class="camera-info">
        <h6 class="mb-0">{{ camera.name }}</h6>
        <small class="text-muted">{{ camera.location }}</small>
      </div>
      <div class="camera-status">
        <span
          class="badge"
          :class="camera.status === 'online' ? 'bg-success' : 'bg-danger'"
        >
          {{ camera.status === 'online' ? 'Online' : 'Offline' }}
        </span>
      </div>
    </div>

    <div class="camera-video position-relative">
      <video
        ref="videoElement"
        :src="camera.videoSrc"
        class="video-player"
        autoplay
        muted
        loop
        @loadeddata="onVideoLoaded"
        @error="onVideoError"
      ></video>

      <!-- Overlay de controles -->
      <div class="video-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
        <div class="video-controls d-flex gap-2">
          <button
            class="btn btn-sm btn-outline-light"
            @click="togglePlay"
            :disabled="!isVideoLoaded"
          >
            <i :class="isPlaying ? 'bi bi-pause' : 'bi bi-play'"></i>
          </button>
          <button
            class="btn btn-sm btn-outline-light"
            @click="toggleFullscreen"
          >
            <i class="bi bi-fullscreen"></i>
          </button>
        </div>
      </div>

      <!-- Loading indicator -->
      <div
        v-if="!isVideoLoaded"
        class="loading-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark"
      >
        <div class="spinner-border text-light" role="status">
          <span class="visually-hidden">Carregando...</span>
        </div>
      </div>
    </div>

    <!-- Alertas -->
    <div v-if="camera.alerts && camera.alerts.length > 0" class="camera-alerts p-2">
      <div
        v-for="alert in camera.alerts"
        :key="alert.id"
        class="alert alert-warning alert-sm mb-1"
      >
        <small>{{ alert.message }}</small>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  camera: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.name && value.location && value.videoSrc
    }
  }
})

const videoElement = ref(null)
const isPlaying = ref(true)
const isVideoLoaded = ref(false)

const onVideoLoaded = () => {
  isVideoLoaded.value = true
}

const onVideoError = (error) => {
  console.error('Erro ao carregar vídeo:', error)
  isVideoLoaded.value = false
}

const togglePlay = () => {
  if (!videoElement.value) return

  if (isPlaying.value) {
    videoElement.value.pause()
  } else {
    videoElement.value.play()
  }
  isPlaying.value = !isPlaying.value
}

const toggleFullscreen = () => {
  if (!videoElement.value) return

  if (document.fullscreenElement) {
    document.exitFullscreen()
  } else {
    videoElement.value.requestFullscreen()
  }
}

onMounted(() => {
  // Verificar se o vídeo está carregando
  if (videoElement.value) {
    videoElement.value.addEventListener('loadstart', () => {
      isVideoLoaded.value = false
    })
  }
})
</script>

<style scoped>
.camera-card {
  min-height: 300px;
  overflow: hidden;
}

.camera-video {
  aspect-ratio: 16/9;
  background: #000;
  width: 100%;
  height: auto;
  display: block;
  position: relative;
}

.video-player {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-overlay {
  background: rgba(0, 0, 0, 0.3);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.camera-card:hover .video-overlay {
  opacity: 1;
}

video {
  display: block;
  object-fit: cover;
}

.loading-overlay {
  z-index: 10;
}

.camera-alerts .alert {
  margin-bottom: 0.25rem;
  padding: 0.25rem 0.5rem;
}
</style>