<template>
  <div class="d-flex">

    <!-- Sidebar -->
    <AppSidebar v-show="sidebarVisible" class="sidebar" />

    <!-- Conteúdo principal -->
    <div class="flex-grow-1 main-content">
      <AppHeader v-if="!hideHeader" />
      <div :class="hideHeader ? 'main-container-full' : 'container py-4'">
        <BaseAlert />
        <router-view />
      </div>
    </div>

  </div>
</template>

<script setup>
import AppHeader from '../components/AppHeader.vue'
import AppSidebar from '../components/AppSidebar.vue'

import BaseAlert from '@/components/ui/BaseAlert.vue'

import { onMounted, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRoute } from 'vue-router'
import { useSidebar } from '@/composables/useSidebar'

const auth = useAuthStore()
const route = useRoute()
const { sidebarVisible } = useSidebar()

const hideHeader = computed(() => {
  return route.meta.hideHeader === true
})

onMounted(() => {
  if (auth.token && !auth.user) {
    auth.fetchUser()
  }

  console.log('Layout montou')
  console.log(auth)
})
</script>


<style scoped>
.d-flex {
  transition: none;
}

.sidebar {
  width: 240px;
  min-height: 100vh;
  background: #0f172a;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  position: fixed;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.main-content {
  margin-left: 240px;
  width: calc(100% - 240px);
  transition: margin-left 0.3s ease, width 0.3s ease;
}

.main-container-full {
  width: 100%;
  padding: 0;
  margin: 0;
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
