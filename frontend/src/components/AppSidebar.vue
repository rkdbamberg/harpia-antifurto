<template>
  <div class="p-3">

    <h5 class="mb-4">Menu</h5>

    <ul class="nav flex-column">

      <li class="nav-item">
        <router-link to="/" class="nav-link">🏠 Início</router-link>
      </li>

      <li class="nav-item">
        <router-link to="/noticias" class="nav-link">📰 Notícias</router-link>
      </li>

      <li class="nav-item">
        <router-link to="/usuarios" class="nav-link">👤 Usuários</router-link>
      </li>

    </ul>

  </div>
</template>

<style scoped>
.nav-link {
  color: #333;
  padding: 8px 0;
}

.nav-link:hover {
  color: #0d6efd;
  text-decoration: none;
}
</style>
