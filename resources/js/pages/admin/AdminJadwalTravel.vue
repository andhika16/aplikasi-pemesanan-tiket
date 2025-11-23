<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4">Manajemen Jadwal Travel</h2>

    <!-- FORM FILTER AWAL TUJUAN -->
    <div class="bg-white p-4 rounded shadow mb-6">
      <h3 class="text-lg font-semibold mb-2">Filter Jadwal Berdasarkan Awal Tujuan</h3>
      <div class="mb-3 flex flex-col md:flex-row gap-3">
        <input
          v-model="searchTujuan"
          class="w-full md:w-60 border p-2 rounded"
          placeholder="Masukkan tujuan awal"
        />
        <button
          @click="fetchSchedules"
          class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Cari
        </button>
        <button
          @click="resetFilter"
          class="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
        >
          Reset
        </button>
      </div>
    </div>

    <!-- FORM TAMBAH/EDIT JADWAL -->
    <div class="bg-white p-4 rounded shadow mb-6">
      <h3 class="text-lg font-semibold mb-2">
        {{ editMode ? 'Edit Jadwal' : 'Tambah Jadwal' }}
      </h3>
      <form @submit.prevent="editMode ? updateSchedule() : createSchedule()">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="font-medium mb-1 block">Tujuan</label>
            <input v-model="form.tujuan" class="w-full border p-2 rounded" required />
          </div>
          <div>
            <label class="font-medium mb-1 block">Tanggal Berangkat</label>
            <input type="date" v-model="form.tanggal_berangkat" class="w-full border p-2 rounded" required />
          </div>
          <div>
            <label class="font-medium mb-1 block">Jam Berangkat</label>
            <input type="time" v-model="form.jam_berangkat" class="w-full border p-2 rounded" required />
          </div>
          <div>
            <label class="font-medium mb-1 block">Kuota</label>
            <input type="number" min="1" v-model="form.kuota" class="w-full border p-2 rounded" required />
          </div>
          <div>
            <label class="font-medium mb-1 block">Harga</label>
            <input type="number" min="0" v-model="form.harga" class="w-full border p-2 rounded" required />
          </div>
        </div>
        <button class="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full md:w-auto">
          {{ editMode ? 'Update Jadwal' : 'Simpan' }}
        </button>
        <button
          v-if="editMode"
          type="button"
          class="mt-4 ml-2 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
          @click="cancelEdit"
        >
          Batal
        </button>
      </form>
    </div>

    <!-- TABEL LIST JADWAL -->
    <div class="bg-white p-4 rounded shadow">
      <h3 class="text-lg font-semibold mb-2">Daftar Jadwal</h3>
      <table class="w-full border-collapse mt-2">
        <thead>
          <tr class="bg-blue-100">
            <th class="border p-2">Tujuan</th>
            <th class="border p-2">Tanggal</th>
            <th class="border p-2">Jam</th>
            <th class="border p-2">Kuota</th>
            <th class="border p-2">Harga</th>
            <th class="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in filteredSchedules" :key="item.id">
            <td class="border p-2 font-semibold">{{ item.tujuan }}</td>
            <td class="border p-2">{{ item.tanggal_berangkat }}</td>
            <td class="border p-2">{{ item.jam_berangkat }}</td>
            <td class="border p-2">{{ item.kuota }}</td>
            <td class="border p-2 text-right">Rp {{ item.harga.toLocaleString() }}</td>
            <td class="border p-2 text-center">
              <button
                @click="editSchedule(item)"
                class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 mr-2"
              >
                Edit
              </button>
              <button
                @click="deleteSchedule(item.id)"
                class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
              >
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
      searchTujuan: '',
      form: {
        tujuan: '',
        tanggal_berangkat: '',
        jam_berangkat: '',
        kuota: '',
        harga: ''
      },
      editMode: false,
      editId: null,
    };
  },

  computed: {
    filteredSchedules() {
      if (!this.searchTujuan) return this.schedules;
      const tujuan = this.searchTujuan.toLowerCase();
      return this.schedules.filter(item =>
        item.tujuan.toLowerCase().includes(tujuan)
      );
    }
  },

  async mounted() {
    this.fetchSchedules();
  },

  methods: {
    async fetchSchedules() {
      const token = localStorage.getItem('admin_token');
      try {
        const res = await axios.get('/api/admin/schedules', {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.schedules = Array.isArray(res.data) ? res.data : res.data.data;
      } catch (error) {
        alert(error.response?.data?.message || 'Tidak bisa memuat jadwal!');
      }
    },

    resetFilter() {
      this.searchTujuan = '';
    },

    async createSchedule() {
      const token = localStorage.getItem('admin_token');
      try {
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
      } catch (error) {
        alert(error.response?.data?.message || 'Gagal menambah jadwal!');
      }
    },

    editSchedule(item) {
      this.editMode = true;
      this.editId = item.id;
      this.form = { ...item };
    },

    cancelEdit() {
      this.editMode = false;
      this.editId = null;
      this.form = {
        tujuan: '',
        tanggal_berangkat: '',
        jam_berangkat: '',
        kuota: '',
        harga: ''
      };
    },

    async updateSchedule() {
      const token = localStorage.getItem('admin_token');
      try {
        await axios.put(`/api/admin/schedules/${this.editId}`, this.form, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.fetchSchedules();
        alert('Jadwal berhasil diupdate');
        this.cancelEdit();
      } catch (error) {
        alert(error.response?.data?.message || 'Gagal update jadwal!');
      }
    },

    async deleteSchedule(id) {
      const token = localStorage.getItem('admin_token');
      if (!confirm('Yakin ingin menghapus jadwal ini?')) return;
      try {
        await axios.delete(`/api/admin/schedules/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.fetchSchedules();
        alert('Jadwal berhasil dihapus');
      } catch (error) {
        alert(error.response?.data?.message || 'Gagal menghapus jadwal!');
      }
    }
  }
};
</script>
