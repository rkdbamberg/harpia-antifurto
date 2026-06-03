<template>
  <nav class="navbar navbar-light bg-white shadow-sm px-3 d-flex justify-content-between">
    <!-- Título -->
    <span class="navbar-brand mb-0 h5">
<<<<<<< HEAD
      {{ SYSTEM_CONFIG.name }}
=======
      STP_VL - Starter Pack (Vue3 + Laravel)
>>>>>>> 1fcca3f192b70d035ba19880770222135d787334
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
        <div v-if="auth.user?.photo" class="me-2">
          <img
            :src="auth.user.photo"
            alt="Avatar"
            class="rounded-circle"
            width="32"
            height="32"
          />
        </div>
        <div v-else class="me-2">
          <BaseIcon name="person" size="lg" />
        </div>

        <!-- Nome -->
        <span class="fw-semibold text-dark">
          {{ auth.user?.name }}
        </span>
      </button>

      <!-- Menu -->
      <ul class="dropdown-menu dropdown-menu-end shadow-sm">
        <li>
          <RouterLink class="dropdown-item d-flex align-items-center" to="/profile">
            <BaseIcon name="person" size="sm" class="me-2" />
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

const auth = useAuthStore()
const router = useRouter()

const logout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>
