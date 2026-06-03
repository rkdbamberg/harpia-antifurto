<template>
  <div class="layout-wrapper">

    <!-- Header -->
    <!--header class="header">
      <h2>S.G.A.N</h2>

      <button @click="logout" class="logout-btn">Sair</button>
    </header-->

    <!-- Conteúdo principal -->
    <main class="main-content">
      <BaseAlert />
      <router-view />
    </main>

    <!-- Rodapé -->
    <footer class="footer">
      <p>{{ SYSTEM_CONFIG.fullName }} - v{{ SYSTEM_CONFIG.version }}</p>
    </footer>

  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import { SYSTEM_CONFIG } from '@/config/system'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  background: #1e293b;
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logout-btn {
  background: #ef4444;
  border: none;
  padding: 8px 14px;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.main-content {
  flex: 1;
  padding: 20px;
}

.footer {
  background: #f1f5f9;
  text-align: center;
  padding: 10px;
  font-size: 14px;
  border-top: 1px solid #e2e8f0;
}
</style>
