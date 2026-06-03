<template>
  <nav class="navbar navbar-light bg-white shadow-sm px-3 d-flex justify-content-between">
    <!-- Título -->
    <span class="navbar-brand mb-0 h5">
      {{ SYSTEM_CONFIG.name }}
    </span>

    <!-- Avatar Dropdown -->
    <div class="dropdown">
      <button
        class="btn btn-link dropdown-toggle d-flex align-items-center text-decoration-none"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <!-- Avatar -->
        <img
          :src="avatarPreview"
          alt="Avatar"
          class="rounded-circle me-2"
          width="32"
          height="32"
        />

        <!-- Nome -->
        <span class="fw-semibold text-dark">
          {{ auth.user?.name }}
        </span>
      </button>

      <!-- Menu -->
      <ul class="dropdown-menu dropdown-menu-end shadow-sm">
        <li>
          <RouterLink class="dropdown-item d-flex align-items-center" to="/profile">
            <BaseIcon name="user" size="sm" class="me-2" />
            Perfil
          </RouterLink>
        </li>

        <li><hr class="dropdown-divider" /></li>

        <li>
          <button
            class="dropdown-item d-flex align-items-center text-danger"
            @click="logout"
          >
            <BaseIcon name="logout" size="sm" class="me-2" />
            Sair
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { SYSTEM_CONFIG } from '@/config/system'

import avatarDefault from '@/assets/avatar-default.png'

const auth = useAuthStore()
const router = useRouter()

/**
 * Avatar (mesma lógica do Profile)
 */
const avatarPreview = computed(() => {
  return auth.user?.photo || avatarDefault
})

const logout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>
