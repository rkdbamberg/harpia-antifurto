<template>
  <div>
    <div class="d-flex justify-content-between mb-3">
      <h4>Usuários</h4>

      <RouterLink
        :to="{ name: 'users.create' }"
        class="btn btn-primary"
      >
        Novo Usuário
      </RouterLink>
    </div>

    <div class="mb-3 d-flex gap-2">
      <input v-model="search" @input="applyFilters" placeholder="Buscar..." class="form-control" />

      <select v-model="sortBy" @change="applyFilters" class="form-select">
        <option value="id">ID</option>
        <option value="name">Nome</option>
        <option value="email">Email</option>
      </select>

      <select v-model="sortDir" @change="applyFilters" class="form-select">
        <option value="asc">Crescente</option>
        <option value="desc">Descrescente</option>
      </select>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Email</th>
          <th>Perfil</th>
          <th>Status</th>
          <th width="150">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="user in store.users" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.role.nome }}</td>
          <td>{{ user.status.nome }}</td>
          <td>
            <RouterLink
              :to="{ name: 'users.edit', params: { id: user.id } }"
              class="btn btn-sm btn-warning me-2"
            >
              Editar
            </RouterLink>

            <button
              class="btn btn-sm btn-danger"
              @click="remove(user.id)"
            >
              Excluir
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <nav class="mt-3">
      <ul class="pagination">
        <li
          class="page-item"
          :class="{ disabled: store.pagination.current_page === 1 }"
        >
          <button
            class="page-link"
            @click="changePage(store.pagination.current_page - 1)"
          >
            Anterior
          </button>
        </li>

        <li
          v-for="page in store.pagination.last_page"
          :key="page"
          class="page-item"
          :class="{ active: page === store.pagination.current_page }"
        >
          <button class="page-link" @click="changePage(page)">
            {{ page }}
          </button>
        </li>

        <li
          class="page-item"
          :class="{ disabled: store.pagination.current_page === store.pagination.last_page }"
        >
          <button
            class="page-link"
            @click="changePage(store.pagination.current_page + 1)"
          >
            Próxima
          </button>
        </li>
      </ul>
    </nav>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '../store/userStore'

const store = useUserStore()

const search = ref('')
const sortBy = ref('id')
const sortDir = ref('asc')

const applyFilters = () => {
  store.fetch({ page: 1, search: search.value, sortBy: sortBy.value, sortDir: sortDir.value })
}

const changePage = (page) => {
  store.fetch({ page, search: search.value, sortBy: sortBy.value, sortDir: sortDir.value })
}

onMounted(() => {
  store.fetch({ page: 1 })
})

/*const changePage = (page) => {
  store.fetch(page)
}*/

const remove = id => {
  if (confirm('Deseja realmente excluir este usuário?')) {
    store.remove(id)
  }
}
</script>
