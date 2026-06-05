<template>
  <header class="app-header hero-header">
    <div class="hero-top d-flex flex-column flex-lg-row justify-content-between align-items-start gap-3">
      <div class="hero-title-block">
        <div v-if="badges.length" class="hero-badges mb-3">
          <span v-for="(b, i) in badges" :key="i" :class="['badge', b.class]">{{ b.label }}</span>
        </div>

        <h1 class="hero-title mb-2">{{ title }}</h1>
        <p v-if="description" class="hero-subtitle mb-0">{{ description }}</p>
      </div>

      <div class="hero-right d-flex flex-column align-items-end gap-3">
        <div class="d-flex align-items-center gap-2">
          <button 
            class="btn btn-outline-light btn-sm"
            @click="toggleSidebar"
            title="Toggle Menu"
          >
            <i class="bi bi-list"></i>
          </button>
          
          <div v-if="showActions" class="hero-actions d-flex flex-wrap gap-2">
            <button class="btn btn-light btn-sm px-3">
              <i class="bi bi-camera-video me-2"></i>
              Descobrir Câmeras
            </button>
            <button class="btn btn-outline-light btn-sm px-3">
              <i class="bi bi-grid-3x3-gap me-2"></i>
              Abrir Mosaico
            </button>
          </div>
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
              <BaseIcon name="person" size="lg" />
            </div>
            <span class="fw-semibold text-white">
              {{ auth.user?.name }}
            </span>
          </button>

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
      </div>
    </div>

    <div v-if="showSearch" class="hero-search-row mt-4">
      <div class="search-box input-group">
        <span class="input-group-text bg-white border-0"><i class="bi bi-search"></i></span>
        <input
          type="text"
          class="form-control bg-white border-0"
          placeholder="Buscar..."
          v-model="searchValue"
        />
      </div>
      <div class="hero-status d-flex gap-2 flex-wrap">
        <span class="status-pill bg-success">Online</span>
        <span class="status-pill bg-info">Scanner</span>
        <span class="status-pill bg-secondary">Todas</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { SYSTEM_CONFIG } from '@/config/system'
import { computed, inject } from 'vue'
import { useSidebar } from '@/composables/useSidebar'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const { toggleSidebar } = useSidebar()

const headerMeta = computed(() => route.meta && route.meta.header ? route.meta.header : {})

const title = computed(() => headerMeta.value.title || SYSTEM_CONFIG.name)
const description = computed(() => headerMeta.value.description || '')
const badges = computed(() => headerMeta.value.badges || [])
const showActions = computed(() => headerMeta.value.showActions === true)
const showSearch = computed(() => headerMeta.value.showSearch === true)

// search model can be provided by pages using provide('heroSearchModel', searchQuery)
const heroSearchModel = inject('heroSearchModel', null)
const searchValue = computed({
  get() {
    return heroSearchModel ? heroSearchModel.value : ''
  },
  set(v) {
    if (heroSearchModel) heroSearchModel.value = v
  }
})

const logout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.app-header {
  margin: 1rem 1.5rem;
  border-radius: 24px;
  padding: 2rem;
  background: linear-gradient(135deg, #1f1b3a 0%, #3d2b80 48%, #2b1b40 100%);
  color: #ffffff;
  box-shadow: 0 18px 50px rgba(16, 24, 40, 0.12);
}

.hero-top {
  align-items: flex-start;
}

.hero-title-block {
  max-width: 720px;
}

.hero-badges .badge {
  margin-right: 0.5rem;
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  opacity: 0.92;
}

.hero-title {
  font-size: clamp(2rem, 2.4vw, 3rem);
  font-weight: 700;
}

.hero-subtitle {
  color: rgba(255, 255, 255, 0.78);
  max-width: 46rem;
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
  align-items: center;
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

.header-user .dropdown-toggle {
  color: #ffffff;
}

.header-user .dropdown-toggle:hover {
  opacity: 0.9;
}

.header-user .dropdown-menu {
  min-width: 180px;
}

@media (max-width: 768px) {
  .hero-top {
    flex-direction: column;
  }

  .hero-search-row {
    grid-template-columns: 1fr;
  }
}
</style>
