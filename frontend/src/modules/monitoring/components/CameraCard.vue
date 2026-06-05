<template>
  <div class="camera-card position-relative overflow-hidden rounded-4 shadow-sm bg-black text-white">
    <div class="camera-header d-flex justify-content-between align-items-center p-3">
      <div class="camera-info">
        <small class="text-uppercase text-muted">Câmera</small>
        <h6 class="mb-1">{{ camera.name }}</h6>
        <small class="text-muted">{{ camera.location }}</small>
      </div>
      <span
        class="badge status-badge"
        :class="camera.status === 'online' ? 'online' : 'offline'"
      >
        {{ camera.status === 'online' ? 'Online' : 'Offline' }}
      </span>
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

      <div class="camera-overlay position-absolute top-0 start-0 w-100 h-100"></div>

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

      <div
        v-if="!isVideoLoaded"
        class="loading-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark"
      >
        <div class="spinner-border text-light" role="status">
          <span class="visually-hidden">Carregando...</span>
        </div>
      </div>
    </div>

    <div class="camera-details px-3 py-2 bg-dark bg-opacity-90">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div>
          <small class="text-muted">IP</small>
          <div class="fw-semibold">192.168.1.187</div>
        </div>
        <div>
          <small class="text-muted">Canal</small>
          <div class="fw-semibold">2</div>
        </div>
      </div>
      <div class="d-flex justify-content-between align-items-center">
        <span class="badge bg-secondary">Hikvision</span>
        <button class="btn btn-sm btn-outline-light">Assistir</button>
      </div>
    </div>

    <div v-if="camera.alerts && camera.alerts.length > 0" class="camera-alerts p-3">
      <div
        v-for="alert in camera.alerts"
        :key="alert.id"
        class="alert alert-warning alert-sm mb-2"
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
  if (videoElement.value) {
    videoElement.value.addEventListener('loadstart', () => {
      isVideoLoaded.value = false
    })
  }
})
</script>

<style scoped>
.camera-card {
  min-height: 360px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #0f1220;
}

.camera-header {
  z-index: 2;
}

.camera-info h6 {
  font-size: 1rem;
  margin-bottom: 0.15rem;
}

.status-badge {
  padding: 0.5rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.status-badge.online {
  background: rgba(25, 135, 84, 0.18);
  color: #5cd65c;
}

.status-badge.offline {
  background: rgba(220, 53, 69, 0.18);
  color: #ff7d8a;
}

.camera-video {
  aspect-ratio: 16/9;
  background: #000;
  width: 100%;
  position: relative;
}

.video-player {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.camera-overlay {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.5));
}

.video-overlay {
  opacity: 0;
  transition: opacity 0.25s ease;
}

.camera-card:hover .video-overlay {
  opacity: 1;
}

.video-controls .btn {
  min-width: 2.5rem;
}

.camera-details {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.camera-details .fw-semibold {
  color: #ffffff;
}

.camera-alerts .alert {
  margin-bottom: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: rgba(255, 193, 7, 0.12);
  color: #fff3cd;
  border: none;
}
</style>