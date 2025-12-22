<template>
  <div class="d-flex">

    <!-- Sidebar -->
    <AppSidebar class="sidebar" />

    <!-- Conteúdo principal -->
    <div class="flex-grow-1 main-content">
      <AppHeader />
      <div class="container py-4">
        <router-view />
      </div>
    </div>

  </div>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
import AppSidebar from '../components/AppSidebar.vue'

import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

onMounted(() => {
  if (auth.token && !auth.user) {
    auth.fetchUser()
  }
})
</script>


<style scoped>
.sidebar {
  width: 240px;
  min-height: 100vh;
  background: #f8f9fa;
  border-right: 1px solid #ddd;
  position: fixed;
}

.main-content {
  margin-left: 240px;
  width: calc(100% - 240px);
}

@media (max-width: 768px) {
  .sidebar {
    display: none;
  }

  .main-content {
    margin-left: 0;
    width: 100%;
  }
}
</style>
