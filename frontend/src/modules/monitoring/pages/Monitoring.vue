<template>
  <div class="monitoring-page">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
        <h1 class="h3 mb-1">
          <i class="bi bi-camera-video me-2"></i>
          Monitoramento de Câmeras
        </h1>
        <p class="text-muted mb-0">Sistema de vigilância antifurto Harpia</p>
      </div>

      <div class="d-flex gap-2">
        <button class="btn btn-outline-primary" @click="refreshCameras">
          <i class="bi bi-arrow-clockwise"></i>
          Atualizar
        </button>
        <button class="btn btn-primary" @click="addCamera">
          <i class="bi bi-plus-circle"></i>
          Adicionar Câmera
        </button>
      </div>
    </div>

    <!-- Status geral -->
    <div class="row mb-4">
      <div class="col-md-3">
        <div class="card">
          <div class="card-body text-center">
            <div class="display-4 text-success">{{ onlineCameras }}</div>
            <div class="text-muted">Câmeras Online</div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card">
          <div class="card-body text-center">
            <div class="display-4 text-danger">{{ offlineCameras }}</div>
            <div class="text-muted">Câmeras Offline</div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card">
          <div class="card-body text-center">
            <div class="display-4 text-warning">{{ activeAlerts }}</div>
            <div class="text-muted">Alertas Ativos</div>
          </div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="card">
          <div class="card-body text-center">
            <div class="display-4 text-info">{{ totalCameras }}</div>
            <div class="text-muted">Total de Câmeras</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Grid de câmeras -->
    <CameraGrid :cameras="cameras" />

    <!-- Modal para adicionar câmera (placeholder) -->
    <div class="modal fade" id="addCameraModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Adicionar Nova Câmera</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <p>Funcionalidade em desenvolvimento para o protótipo.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import CameraGrid from '@/modules/monitoring/components/CameraGrid.vue'

// Importar vídeos reais dos assets
import video1 from '@/assets/videos/VID-20210105-WA0085.mp4'
import video2 from '@/assets/videos/VID-20210106-WA0192.mp4'
import video3 from '@/assets/videos/VID-20210206-WA0002.mp4'
import video4 from '@/assets/videos/VID-20210207-WA0032.mp4'
import video5 from '@/assets/videos/VID-20210213-WA0005.mp4'
import video6 from '@/assets/videos/VID-20210219-WA0146.mp4'

// Dados mockados para o protótipo com vídeos reais
const cameras = ref([
  {
    id: 1,
    name: 'Câmera Principal - Entrada',
    location: 'Portão Principal',
    status: 'online',
    videoSrc: video1,
    alerts: []
  },
  {
    id: 2,
    name: 'Câmera Lateral - Jardim',
    location: 'Jardim Lateral',
    status: 'online',
    videoSrc: video2,
    alerts: [
      { id: 1, message: 'Movimento detectado às 14:30' }
    ]
  },
  {
    id: 3,
    name: 'Câmera Interna - Sala',
    location: 'Sala de Estar',
    status: 'offline',
    videoSrc: video3,
    alerts: []
  },
  {
    id: 4,
    name: 'Câmera Fundos - Garagem',
    location: 'Garagem',
    status: 'online',
    videoSrc: video4,
    alerts: []
  },
  {
    id: 5,
    name: 'Câmera Perimetral - Quintal',
    location: 'Quintal Traseiro',
    status: 'online',
    videoSrc: video5,
    alerts: [
      { id: 2, message: 'Alerta de intrusão às 15:45' }
    ]
  },
  {
    id: 6,
    name: 'Câmera Externa - Rua',
    location: 'Rua Lateral',
    status: 'offline',
    videoSrc: video6,
    alerts: []
  }
])

// Computeds para estatísticas
const totalCameras = computed(() => cameras.value.length)
const onlineCameras = computed(() => cameras.value.filter(c => c.status === 'online').length)
const offlineCameras = computed(() => cameras.value.filter(c => c.status === 'offline').length)
const activeAlerts = computed(() => cameras.value.reduce((total, camera) => total + camera.alerts.length, 0))

const refreshCameras = () => {
  // Simular atualização
  console.log('Atualizando câmeras...')
  // Em um protótipo, isso poderia simular mudança de status ou alertas
}

const addCamera = () => {
  // Placeholder para funcionalidade futura
  console.log('Adicionar câmera...')
}

onMounted(() => {
  // Inicialização da página
  console.log('Página de monitoramento carregada')
})
</script>

<style scoped>
.monitoring-page {
  padding: 2rem 0;
}

.card {
  border: none;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.display-4 {
  font-size: 2.5rem;
  font-weight: bold;
}
</style>