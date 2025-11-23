<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">Laporan Jumlah Penumpang Per Travel</h2>
    <table class="w-full table-auto border border-gray-200 rounded-lg bg-white mb-8">
      <thead class="bg-gray-50 text-gray-700">
        <tr>
          <th class="px-4 py-2">ID Travel</th>
          <th class="px-4 py-2">Tujuan</th>
          <th class="px-4 py-2">Tanggal</th>
          <th class="px-4 py-2">Kuota</th>
          <th class="px-4 py-2">Jumlah Pemesanan</th>
          <th class="px-4 py-2">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="schedule in schedules" :key="schedule.id">
          <td class="px-4 py-2">{{ schedule.id }}</td>
          <td class="px-4 py-2">{{ schedule.tujuan }}</td>
          <td class="px-4 py-2">{{ formatDate(schedule.tanggal_berangkat) }}</td>
          <td class="px-4 py-2">{{ schedule.kuota }}</td>
          <td class="px-4 py-2">{{ schedule.orders.length }}</td>
          <td class="px-4 py-2">
            <button
              @click="showPenumpang(schedule)"
              class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs"
            >
              Detail Penumpang
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="selectedSchedule" class="bg-white border rounded-lg shadow p-6 mb-6">
      <h3 class="text-lg font-semibold mb-3">Riwayat Penumpang - Jadwal {{ selectedSchedule.tujuan }} ({{ formatDate(selectedSchedule.tanggal_berangkat) }})</h3>
      <table class="w-full table-auto border bg-gray-50">
        <thead>
          <tr>
            <th class="px-3 py-2">No</th>
            <th class="px-3 py-2">Nama Penumpang</th>
            <th class="px-3 py-2">Email</th>
            <th class="px-3 py-2">Jumlah Tiket</th>
            <th class="px-3 py-2">Status Pembayaran</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(order, idx) in selectedSchedule.orders" :key="order.id">
            <td class="px-3 py-2">{{ idx + 1 }}</td>
            <td class="px-3 py-2">{{ order.user?.name || '-' }}</td>
            <td class="px-3 py-2">{{ order.user?.email || '-' }}</td>
            <td class="px-3 py-2">{{ order.jumlah_tiket }}</td>
            <td class="px-3 py-2">{{ order.status_pembayaran }}</td>
          </tr>
        </tbody>
      </table>
      <button class="mt-4 bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400" @click="selectedSchedule = null">Tutup</button>
    </div>

    <p v-if="message" class="mt-4 text-center text-red-600 text-sm">{{ message }}</p>
  </div>
</template>


<script>
import axios from "axios";
export default {

  data() {
    return {
      schedules: [],
      selectedSchedule: null,
      message: "",
    };
  },
  async mounted() {
    await this.loadSchedulesWithOrders();
  },
  methods: {
    async loadSchedulesWithOrders() {
      const token = localStorage.getItem('admin_token');
      try {
        // Backend harus mengirim schedules dengan relasi orders + user
        const res = await axios.get('/api/admin/schedules?with_orders=true', {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.schedules = res.data;
        this.message = "";
      } catch (error) {
        this.message = "Gagal memuat laporan!";
      }
    },
    showPenumpang(schedule) {
      this.selectedSchedule = schedule;
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString("id-ID", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    },
  }
};

</script>
