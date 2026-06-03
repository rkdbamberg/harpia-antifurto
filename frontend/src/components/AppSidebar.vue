<script setup>
import { useAuthStore } from '@/modules/auth/store/authStore'
import BaseIcon from '@/components/ui/BaseIcon.vue'
const auth = useAuthStore()
</script>

<template>
  <div class="sidebar-wrapper p-3">

    <h5 class="sidebar-title mb-4">Menu</h5>

    <ul class="nav flex-column">

      <li class="nav-item">
        <router-link to="/dashboard" class="nav-link">
          <BaseIcon name="house" class="me-2" /> Dashboard
        </router-link>
      </li>

      <li v-if="auth.user?.role_id === 1" class="nav-item">
        <router-link to="/monitoring" class="nav-link">
          <BaseIcon name="camera-video" class="me-2" /> Monitoramento
        </router-link>
      </li>

      <li v-if="auth.user?.role_id === 1" class="nav-item">
        <router-link to="/alerts" class="nav-link">
          <BaseIcon name="bell" class="me-2" /> Alertas
        </router-link>
      </li>

      <li v-if="auth.user?.role_id === 1" class="nav-item">
        <router-link to="/settings" class="nav-link">
          <BaseIcon name="gear" class="me-2" /> Configurações
        </router-link>
      </li>

      <li v-if="auth.user?.role_id === 1" class="nav-item">
        <router-link to="/users" class="nav-link">
          <BaseIcon name="people" class="me-2" /> Usuários
        </router-link>
      </li>

    </ul>

  </div>
</template>

<style scoped>
.sidebar-wrapper {
  background-color: #ffffff;
  border-radius: 4px;
  min-height: 100vh;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.sidebar-title {
  color: #2d3436;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
}

.nav-link {
  color: #636e72 !important;
  font-weight: 500;
  padding: 0.75rem 1rem !important;
  margin-bottom: 0.5rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
}

.nav-link:hover {
  color: #2d3436 !important;
  background-color: rgba(52, 152, 219, 0.1);
}

.nav-link.router-link-active {
  color: #ffffff !important;
  background-color: #3498db;
  box-shadow: 0 2px 8px rgba(52, 152, 219, 0.3);
}

.nav-link.router-link-active:hover {
  background-color: #2980b9;
}

:deep(.nav-link svg) {
  color: inherit !important;
}

:deep(.nav-link svg path),
:deep(.nav-link svg circle),
:deep(.nav-link svg rect) {
  fill: currentColor;
  stroke: currentColor;
}
</style>
