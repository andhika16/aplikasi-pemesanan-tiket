<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Manajemen Jadwal Travel</h2>

    <!-- FORM TAMBAH JADWAL -->
    <div class="bg-white p-4 rounded shadow mb-6">
      <h3 class="text-lg font-semibold mb-2">Tambah Jadwal</h3>

      <form @submit.prevent="createSchedule">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="font-medium">Tujuan</label>
            <input v-model="form.tujuan" class="w-full border p-2 rounded" required />
          </div>

          <div>
            <label class="font-medium">Tanggal Berangkat</label>
            <input type="date" v-model="form.tanggal_berangkat" class="w-full border p-2 rounded" required />
          </div>

          <div>
            <label class="font-medium">Jam Berangkat</label>
            <input type="time" v-model="form.jam_berangkat" class="w-full border p-2 rounded" required />
          </div>

          <div>
            <label class="font-medium">Kuota</label>
            <input type="number" v-model="form.kuota" class="w-full border p-2 rounded" required />
          </div>

          <div>
            <label class="font-medium">Harga</label>
            <input type="number" v-model="form.harga" class="w-full border p-2 rounded" required />
          </div>
        </div>

        <button class="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Simpan</button>
      </form>
    </div>

    <!-- TABEL LIST JADWAL -->
    <div class="bg-white p-4 rounded shadow">
      <h3 class="text-lg font-semibold mb-2">Daftar Jadwal</h3>

      <table class="w-full border-collapse">
        <thead>
          <tr class="bg-gray-100">
            <th class="border p-2">Tujuan</th>
            <th class="border p-2">Tanggal</th>
            <th class="border p-2">Jam</th>
            <th class="border p-2">Kuota</th>
            <th class="border p-2">Harga</th>
            <th class="border p-2">Aksi</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="item in schedules" :key="item.id">
            <td class="border p-2">{{ item.tujuan }}</td>
            <td class="border p-2">{{ item.tanggal_berangkat }}</td>
            <td class="border p-2">{{ item.jam_berangkat }}</td>
            <td class="border p-2">{{ item.kuota }}</td>
            <td class="border p-2">Rp {{ item.harga.toLocaleString() }}</td>
            <td class="border p-2 text-center">
              <button @click="deleteSchedule(item.id)" class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      schedules: [],
      form: {
        tujuan: '',
        tanggal_berangkat: '',
        jam_berangkat: '',
        kuota: '',
        harga: ''
      }
    };
  },

  async mounted() {
    this.fetchSchedules();
  },

  methods: {
    async fetchSchedules() {
      const token = localStorage.getItem('auth_token');
      const res = await axios.get('/api/admin/schedules', {
        headers: { Authorization: `Bearer ${token}` }
      });
      this.schedules = res.data.data;
    },

    async createSchedule() {
      const token = localStorage.getItem('auth_token');
      await axios.post('/api/admin/schedules', this.form, {
        headers: { Authorization: `Bearer ${token}` }
      });

      this.fetchSchedules();
      alert('Jadwal berhasil ditambahkan');

      this.form = {
        tujuan: '',
        tanggal_berangkat: '',
        jam_berangkat: '',
        kuota: '',
        harga: ''
      };
    },

    async deleteSchedule(id) {
      const token = localStorage.getItem('auth_token');

      if (!confirm('Yakin ingin menghapus jadwal ini?')) return;

      await axios.delete(`/api/admin/schedules/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      this.fetchSchedules();
      alert('Jadwal berhasil dihapus');
    }
  }
};
</script>

<style>
/* opsional */
</style>
