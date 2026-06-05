<template>
  <section class="section-hero mb-4">
    <div class="hero-content">
      <div class="hero-top d-flex flex-column flex-lg-row justify-content-between align-items-start gap-3">
        <div class="hero-left">
          <div v-if="badges.length > 0" class="hero-badges mb-3">
            <span v-for="(badge, index) in badges" :key="index" :class="['badge', badge.class]">
              {{ badge.label }}
            </span>
          </div>
          <h1 class="hero-title mb-2">{{ title }}</h1>
          <p v-if="description" class="hero-subtitle mb-0">{{ description }}</p>
        </div>

        <div class="hero-right d-flex flex-column align-items-end gap-3">
          <div v-if="$slots.actions" class="hero-actions d-flex flex-wrap gap-2 align-items-center">
            <slot name="actions" />
          </div>

          <div class="header-user dropdown">
            <button
              class="btn btn-link dropdown-toggle d-flex align-items-center text-decoration-none"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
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
                <i class="bi bi-person-circle"></i>
              </div>
              <span class="fw-semibold text-white">{{ auth.user?.name }}</span>
            </button>
            <ul class="dropdown-menu dropdown-menu-end shadow-sm">
              <li>
                <RouterLink class="dropdown-item d-flex align-items-center" to="/profile">
                  <i class="bi bi-person me-2"></i>
                  Perfil
                </RouterLink>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <button
                  class="dropdown-item d-flex align-items-center text-danger"
                  @click="logout"
                >
                  <i class="bi bi-box-arrow-right me-2"></i>
                  Sair
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div v-if="$slots.default" class="hero-search-row mt-4">
        <slot />
      </div>
    </div>
  </section>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  badges: {
    type: Array,
    default: () => []
    // Formato esperado: [{ label: 'SISTEMA ATIVO', class: 'bg-success' }, ...]
  }
})

const logout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.section-hero {
  border-radius: 24px;
  margin: 2rem;
  margin-top: 0;
  padding: 2.5rem;
  background: linear-gradient(135deg, #1f1b3a 0%, #3d2b80 48%, #2b1b40 100%);
  color: white;
}

.hero-top {
  align-items: flex-start;
}

.hero-left {
  flex: 1;
}

.hero-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1rem;
}

.header-user .dropdown-toggle {
  color: #ffffff;
}

.header-user .dropdown-toggle:hover {
  opacity: 0.9;
}

.hero-badges .badge {
  margin-right: 0.5rem;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  opacity: 0.92;
}

.hero-title {
  font-size: clamp(2.4rem, 3vw, 4rem);
  font-weight: 700;
}

.hero-subtitle {
  color: rgba(255, 255, 255, 0.8);
  max-width: 48rem;
}

.hero-actions .btn {
  min-width: 180px;
  border-radius: 999px;
}

.hero-search-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  margin-top: 1.5rem;
}

.search-box {
  max-width: 540px;
}

.search-box .form-control {
  border-radius: 999px;
  box-shadow: none;
}

.hero-status {
  align-items: center;
}

.status-pill {
  padding: 0.55rem 0.9rem;
  border-radius: 999px;
  font-size: 0.8rem;
  color: #ffffff;
}

.status-pill.bg-success {
  background: rgba(25, 135, 84, 0.22);
}

.status-pill.bg-info {
  background: rgba(13, 202, 240, 0.22);
}

.status-pill.bg-secondary {
  background: rgba(255, 255, 255, 0.14);
}

@media (max-width: 768px) {
  .hero-search-row {
    grid-template-columns: 1fr;
  }

  .section-hero {
    margin: 1rem;
  }
}
</style>
