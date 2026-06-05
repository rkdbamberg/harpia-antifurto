<template>
  <div class="monitoring-page">
    <!-- Header/hero now handled by AppHeader via route meta (see routes meta.header) -->

    <div class="monitoring-container">
      <div class="row gx-3 gy-3 mb-4">
      <div class="col-12 col-sm-6 col-xl-3">
        <div class="status-card bg-dark text-white">
          <div class="status-card-title">Câmeras Online</div>
          <div class="status-card-value text-success">{{ onlineCameras }}</div>
          <div class="status-card-meta">{{ totalCameras }} câmeras no total</div>
        </div>
      </div>
      <div class="col-12 col-sm-6 col-xl-3">
        <div class="status-card bg-dark text-white">
          <div class="status-card-title">Gravações</div>
          <div class="status-card-value text-info">7.8 GB</div>
          <div class="status-card-meta">Armazenamento usado</div>
        </div>
      </div>
      <div class="col-12 col-sm-6 col-xl-3">
        <div class="status-card bg-dark text-white">
          <div class="status-card-title">Alertas</div>
          <div class="status-card-value text-warning">{{ activeAlerts }}</div>
          <div class="status-card-meta">Alertas ativos</div>
        </div>
      </div>
      <div class="col-12 col-sm-6 col-xl-3">
        <div class="status-card bg-dark text-white">
          <div class="status-card-title">Rede</div>
          <div class="status-card-value text-info">19.8 Kbps</div>
          <div class="status-card-meta">Tráfego atual</div>
        </div>
      </div>
    </div>

    <div class="monitoring-filters mb-4">
      <button class="btn btn-outline-light btn-sm">Todas as Redes</button>
      <button class="btn btn-outline-light btn-sm">Todos Fabricantes</button>
      <button class="btn btn-outline-light btn-sm">Qualquer Status</button>
      <button class="btn btn-outline-light btn-sm">Mostrar Favoritas</button>
    </div>

    <CameraGrid :cameras="filteredCameras" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, provide } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { SYSTEM_CONFIG } from '@/config/system'
import CameraGrid from '@/modules/monitoring/components/CameraGrid.vue'

const auth = useAuthStore()
const router = useRouter()
const systemName = SYSTEM_CONFIG.name

const heroBadges = [
  { label: 'SISTEMA ATIVO', class: 'bg-success' },
  { label: 'V2.4.1', class: 'bg-secondary' }
]

// Importar vídeos reais dos assets
import video1 from '@/assets/videos/VID-20210105-WA0085.mp4'
import video2 from '@/assets/videos/VID-20210106-WA0192.mp4'
import video3 from '@/assets/videos/VID-20210206-WA0002.mp4'
import video4 from '@/assets/videos/VID-20210207-WA0032.mp4'
import video5 from '@/assets/videos/VID-20210213-WA0005.mp4'
import video6 from '@/assets/videos/VID-20210219-WA0146.mp4'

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

const searchQuery = ref('')
provide('heroSearchModel', searchQuery)
const activeFilter = ref('all')

const totalCameras = computed(() => cameras.value.length)
const onlineCameras = computed(() => cameras.value.filter(c => c.status === 'online').length)
const offlineCameras = computed(() => cameras.value.filter(c => c.status === 'offline').length)
const activeAlerts = computed(() => cameras.value.reduce((total, camera) => total + camera.alerts.length, 0))

const filteredCameras = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return cameras.value.filter(camera => {
    const matchesSearch = !query || camera.name.toLowerCase().includes(query) || camera.location.toLowerCase().includes(query)
    return matchesSearch
  })
})

const refreshCameras = () => {
  console.log('Atualizando câmeras...')
}

const addCamera = () => {
  console.log('Adicionar câmera...')
}

onMounted(() => {
  console.log('Página de monitoramento carregada')
})
</script>

<style scoped>
.monitoring-page {
  padding: 0;
}

.status-card {
  border-radius: 20px;
  padding: 1.25rem;
  min-height: 140px;
  box-shadow: 0 16px 50px rgba(16, 24, 40, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(16, 24, 40, 0.92);
}

.status-card-title {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.72);
  margin-bottom: 1rem;
}

.status-card-value {
  font-size: 2.15rem;
  font-weight: 700;
}

.status-card-meta {
  color: rgba(255, 255, 255, 0.65);
  margin-top: 0.75rem;
  font-size: 0.9rem;
}

.monitoring-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 0 2rem 1rem 2rem;
}

.monitoring-container {
  margin: 0 2rem;
}

.monitoring-filters .btn {
  border-radius: 999px;
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.05);
}

.monitoring-filters .btn:hover {
  color: #ffffff;
}

/* Estilos para search box dentro do SectionHero */
:deep(.hero-search-row) {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  margin-top: 1.5rem;
}

:deep(.search-box) {
  max-width: 540px;
}

:deep(.search-box .form-control) {
  border-radius: 999px;
  box-shadow: none;
}

:deep(.hero-status) {
  align-items: center;
}

:deep(.status-pill) {
  padding: 0.55rem 0.9rem;
  border-radius: 999px;
  font-size: 0.8rem;
  color: #ffffff;
}

:deep(.status-pill.bg-success) {
  background: rgba(25, 135, 84, 0.22);
}

:deep(.status-pill.bg-info) {
  background: rgba(13, 202, 240, 0.22);
}

:deep(.status-pill.bg-secondary) {
  background: rgba(255, 255, 255, 0.14);
}

@media (max-width: 768px) {
  :deep(.hero-search-row) {
    grid-template-columns: 1fr;
  }
}
</style>