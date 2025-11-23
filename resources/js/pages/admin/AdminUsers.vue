<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">Daftar Pengguna</h2>
    <table class="w-full table-auto border border-gray-200 rounded-lg bg-white">
      <thead class="bg-gray-50 text-gray-700">
        <tr>
          <th class="px-4 py-2">ID</th>
          <th class="px-4 py-2">Nama</th>
          <th class="px-4 py-2">Email</th>
          <th class="px-4 py-2">Role</th>
          <th class="px-4 py-2">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td class="px-4 py-2">{{ user.id }}</td>
          <td class="px-4 py-2">{{ user.name }}</td>
          <td class="px-4 py-2">{{ user.email }}</td>
          <td class="px-4 py-2">{{ user.role }}</td>
          <td class="px-4 py-2">
            <button
              v-if="user.role !== 'admin'"
              @click="setAsAdmin(user.id)"
              class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
            >
              Jadikan Admin
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      users: [],
    };
  },

  async mounted() {
    const token = localStorage.getItem('admin_token');
    try {
      const res = await axios.get('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      this.users = res.data;
    } catch (error) {
      console.error('Gagal mengambil data user:', error);
    }
  },

  methods: {
    async setAsAdmin(userId) {
      const token = localStorage.getItem('admin_token');
      try {
        await axios.put(`/api/admin/users/${userId}/role`, {
          role: 'admin',
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.users = this.users.map(u =>
          u.id === userId ? { ...u, role: 'admin' } : u
        );
      } catch (error) {
        alert('Gagal update role!');
      }
    },
  }
};
</script>
