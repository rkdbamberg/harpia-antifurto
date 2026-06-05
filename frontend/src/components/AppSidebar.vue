<script setup>
import { useAuthStore } from '@/modules/auth/store/authStore'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import logoImg from '@/assets/logo.png'

const auth = useAuthStore()

</script>

<template>
  <div class="sidebar-wrapper p-3">
    
    <img :src="logoImg" alt="Logo" class="mb-4" style="width: 200px;" />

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
  background-color: #0f172a;
  border-radius: 0;
  min-height: 100vh;
  box-shadow: none;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar-title {
  color: #2d3436;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
}

.nav-link {
  color: #cbd5e1 !important;
  font-weight: 500;
  padding: 0.75rem 1rem !important;
  margin-bottom: 0.35rem;
  border-radius: 0.75rem;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
}

.nav-link:hover {
  color: #ffffff !important;
  background-color: rgba(255, 255, 255, 0.08);
}

.nav-link.router-link-active {
  color: #ffffff !important;
  background-color: rgba(59, 130, 246, 0.18);
  box-shadow: inset 0 0 0 1px rgba(59, 130, 246, 0.22);
}

.nav-link.router-link-active:hover {
  background-color: rgba(59, 130, 246, 0.26);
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