<template>
  <div>
    <div class="d-flex justify-content-between mb-3">
      <h4>Usuários</h4>

      <RouterLink
        to="/usuarios/novo"
        class="btn btn-primary"
      >
        Novo Usuário
      </RouterLink>
    </div>

    <table class="table table-striped">
      <thead>
        <tr>
          <th>Nome</th>
          <th>Email</th>
          <th>Perfil</th>
          <th width="150">Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="user in store.users" :key="user.id">
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.perfil?.nome }}</td>
          <td>
            <RouterLink
              :to="`/usuarios/${user.id}/editar`"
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
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserStore } from '../stores/user.store'

const store = useUserStore()

onMounted(() => {
  store.fetch()
})

const remove = id => {
  if (confirm('Deseja realmente excluir este usuário?')) {
    store.remove(id)
  }
}
</script>
