import { ref, watch } from 'vue'

const STORAGE_KEY = 'sidebar-collapsed'

const sidebarCollapsed = ref(
  (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw === null ? false : JSON.parse(raw)
    } catch {
      return false
    }
  })()
)

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

function setSidebarCollapsed(value) {
  sidebarCollapsed.value = !!value
}

watch(
  sidebarCollapsed,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
    } catch {
      // ignore storage errors
    }
  },
  { immediate: false }
)

export default function useSidebar() {
  return {
    sidebarCollapsed,
    toggleSidebar,
    setSidebarCollapsed
  }
}

export { sidebarCollapsed, toggleSidebar, setSidebarCollapsed }
