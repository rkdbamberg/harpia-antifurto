<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'
import { useAuthStore } from '@/stores/auth'
import BaseIcon from '@/components/ui/BaseIcon.vue'
// Header handled by AppHeader via route meta

const auth = useAuthStore()
const router = useRouter()

const heroBadges = [
  { label: 'SISTEMA ATIVO', class: 'bg-success' },
  { label: 'V2.4.1', class: 'bg-secondary' }
]

onMounted(async () => {
  if (!auth.user) {
    const { data } = await api.get('/me')
    auth.user = data
  }
})

const navigateToMonitoring = () => {
  router.push('/monitoring')
}
</script>

<template>
  <div class="dashboard">
    <!-- Header handled by AppHeader via route meta -->

    <div class="dashboard-container">

    <!-- Cards de navegação -->
    <div class="row g-4">
      <div class="col-md-6 col-lg-4">
        <div class="dashboard-card bg-primary" @click="navigateToMonitoring" style="cursor: pointer;">
          <div class="card-icon">
            <BaseIcon name="camera-video" size="xl" />
          </div>
          <div class="card-content">
            <h5 class="card-title">Monitoramento</h5>
            <p class="card-text">Visualize todas as câmeras do sistema de segurança em tempo real.</p>
            <span class="badge bg-white text-primary">6 câmeras ativas</span>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4">
        <div class="dashboard-card bg-success">
          <div class="card-icon">
            <BaseIcon name="bell" size="xl" />
          </div>
          <div class="card-content">
            <h5 class="card-title">Alertas</h5>
            <p class="card-text">Gerencie alertas e notificações de segurança.</p>
            <span class="badge bg-white text-success">2 alertas ativos</span>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4">
        <div class="dashboard-card bg-info">
          <div class="card-icon">
            <BaseIcon name="gear" size="xl" />
          </div>
          <div class="card-content">
            <h5 class="card-title">Configurações</h5>
            <p class="card-text">Configure câmeras, zonas e parâmetros do sistema.</p>
            <span class="badge bg-white text-info">Em breve</span>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4">
        <div class="dashboard-card bg-warning">
          <div class="card-icon">
            <BaseIcon name="house" size="xl" />
          </div>
          <div class="card-content">
            <h5 class="card-title">Relatórios</h5>
            <p class="card-text">Visualize estatísticas e relatórios de atividade.</p>
            <span class="badge bg-white text-warning">Em breve</span>
          </div>
        </div>
      </div>

      <div class="col-md-6 col-lg-4">
        <div class="dashboard-card bg-danger">
          <div class="card-icon">
            <BaseIcon name="people" size="xl" />
          </div>
          <div class="card-content">
            <h5 class="card-title">Usuários</h5>
            <p class="card-text">Gerencie usuários e permissões do sistema.</p>
            <span class="badge bg-white text-danger">Em breve</span>
          </div>
        </div>
      </div>
    </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  padding: 0;
}

.dashboard-container {
  margin: 0 2rem;
  padding-bottom: 2rem;
}

.dashboard-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 200px;
  padding: 20px;
  color: white;
  border: none;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.dashboard-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.card-icon {
  position: absolute;
  top: 15px;
  right: 20px;
  opacity: 0.15;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.card-icon svg) {
  width: 120px;
  height: 120px;
  filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.1));
}

:deep(.card-icon svg path),
:deep(.card-icon svg circle),
:deep(.card-icon svg rect),
:deep(.card-icon svg line),
:deep(.card-icon svg polyline),
:deep(.card-icon svg polygon) {
  fill: white;
  stroke: white;
}

.card-content {
  position: relative;
  z-index: 2;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 10px;
  color: white;
}

.card-text {
  font-size: 0.9rem;
  margin-bottom: 15px;
  color: rgba(255, 255, 255, 0.9);
}

.badge {
  font-size: 0.85rem;
  padding: 0.5rem 0.75rem;
}

/* Cores específicas para badges de texto */
.bg-primary .badge.bg-white {
  color: #0d6efd !important;
}

.bg-success .badge.bg-white {
  color: #198754 !important;
}

.bg-info .badge.bg-white {
  color: #0dcaf0 !important;
}

.bg-warning .badge.bg-white {
  color: #ffc107 !important;
}

.bg-danger .badge.bg-white {
  color: #dc3545 !important;
}
</style>
