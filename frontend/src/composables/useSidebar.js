import { ref, watch } from 'vue'

const sidebarVisible = ref(true)

// Carrega a preferência salva no localStorage
if (typeof window !== 'undefined') {
  const saved = localStorage.getItem('sidebarVisible')
  if (saved !== null) {
    sidebarVisible.value = JSON.parse(saved)
  }
}

// Salva a preferência quando muda
watch(sidebarVisible, (newVal) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('sidebarVisible', JSON.stringify(newVal))
  }
})

export function useSidebar() {
  const toggleSidebar = () => {
    sidebarVisible.value = !sidebarVisible.value
  }

  const closeSidebar = () => {
    sidebarVisible.value = false
  }

  const openSidebar = () => {
    sidebarVisible.value = true
  }

  return {
    sidebarVisible,
    toggleSidebar,
    closeSidebar,
    openSidebar
  }
}
