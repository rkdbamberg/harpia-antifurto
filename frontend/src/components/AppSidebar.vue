<script setup>
import { useAuthStore } from '@/modules/auth/store/authStore'
import BaseIcon from '@/components/ui/BaseIcon.vue'
const auth = useAuthStore()
</script>

<template>
  <div class="p-3">

    <h5 class="mb-4">Menu</h5>

    <ul class="nav flex-column">

      <li class="nav-item">
        <router-link to="/dashboard" class="nav-link">
          <BaseIcon name="house" class="me-2" /> Dashboard
        </router-link>
      </li>

      <li v-if="auth.user?.role_id >= 2" class="nav-item">
        <router-link to="/noticias" class="nav-link">📰 Notícias</router-link>
      </li>

      <li v-if="auth.user?.role_id === 1" class="nav-item">
        <router-link to="/users" class="nav-link">
          <BaseIcon name="people" class="me-2" /> Usuários
        </router-link>
      </li>

    </ul>

  </div>
</template>
