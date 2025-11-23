<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
          <div class="flex items-center gap-3">
            <span class="text-sm text-gray-600">{{ user?.email }}</span>
            <button
              @click="handleLogout"
              class="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
            >Logout</button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>

      <div v-else>
        <!-- Welcome Card -->
        <div class="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-8 mb-8 text-white">
          <div class="flex items-center gap-4">
            <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h2 class="text-3xl font-bold mb-1">Selamat Datang, {{ user?.name }}! 👋</h2>
              <p class="text-indigo-100">Senang melihat Anda kembali</p>
            </div>
          </div>
        </div>

        <!-- Filter Jadwal -->
        <div class="flex flex-col md:flex-row gap-6 mb-6">
          <div class="flex flex-row gap-4 items-center w-full">
            <input
              v-model="filters.tujuan"
              class="border px-4 py-2 rounded-lg w-48"
              placeholder="Cari tujuan..."
            />
            <input
              type="date"
              v-model="filters.tanggal"
              class="border px-4 py-2 rounded-lg w-48"
              placeholder="Pilih tanggal..."
            />
            <button
              @click="resetFilter"
              class="bg-gray-200 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-300 text-sm"
            >Reset</button>
          </div>
        </div>

        <!-- Jadwal Grid / Cards -->
       <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
  <div
    v-for="item in filteredSchedules"
    :key="item.id"
    @click="goBooking(item.id)"
    class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-colors duration-200"
  >
    <div class="flex items-center justify-between">
      <div>
        <p class="text-base uppercase font-bold text-blue-700 mb-1">{{ item.tujuan }}</p>
        <p class="font-medium text-gray-700">Pemberangkatan: <br> {{ formatDate(item.tanggal_berangkat) }}</p>
      <p class="font-bold text-red-500">Jam: {{ item.jam_berangkat }}</p>

        <p :class="item.kuota > 0 ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'" class="mt-2">
          Kuota: {{ item.kuota > 0 ? item.kuota : 'Habis' }}
        </p>
      </div>
      <div class="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
        <svg class="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
    </div>
    <div class="mt-4 text-lg flex items-center gap-1">
      <span class="bg-green-50 text-green-700 font-semibold rounded-full px-3 py-1">Rp {{ formatRupiah(item.harga) }}</span>
      <span class="text-xs text-gray-400 mt-1">/tiket</span>
    </div>
    <button
      :disabled="item.kuota < 1"
      @click="goBooking(item.id)"
      class="w-full mt-6 py-2 rounded-xl text-white font-semibold text-base transition
        disabled:bg-gray-400 disabled:cursor-not-allowed
        bg-blue-600 hover:bg-blue-700"
    >
      {{ item.kuota < 1 ? "Kuota Habis" : "Pesan Tiket" }}
    </button>
  </div>
</div>


        <!-- Riwayat Pemesanan -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8" v-if="orders.length">
          <h3 class="text-lg uppercase font-semibold text-gray-800 mb-4">Riwayat Pemesanan Anda</h3>
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-gray-100">
                <th class="border p-2">Tujuan</th>
                <th class="border p-2">Tanggal</th>
                <th class="border p-2">Jam</th>
                <th class="border p-2">Jumlah</th>
                <th class="border p-2">Status</th>
                <th class="border p-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orders" :key="order.id" class="hover:bg-blue-50 uppercase tracking-wide">
                <td class="border p-2">{{ order.schedule?.tujuan }}</td>
                <td class="border p-2">{{ order.schedule?.tanggal_berangkat }}</td>
                <td class="border p-2">{{ order.schedule?.jam_berangkat }}</td>
                <td class="border p-2 text-center">{{ order.jumlah_tiket }}</td>
                <td class="border p-2">
                  <span
                    :class="{
                      'text-green-700 font-semibold': order.status_pembayaran === 'completed',
                      'text-yellow-700 font-semibold': order.status_pembayaran !== 'completed'
                    }"
                  >{{ order.status_pembayaran }}</span>
                </td>
                <td class="border p-2 text-center text-base font-bold">
                  <button
                    v-if="order.status_pembayaran === 'completed'"
                    @click="cetakInvoice(order.id)"
                    class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded  mr-1"
                  >Invoice</button>
                  <button
                    v-else
                    @click="startEdit(order)"
                    class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded  mr-1"
                  >Ganti Jadwal</button>
                  <button
                    @click="deleteOrder(order.id)"
                    class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded "
                  >Hapus</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Edit Modal -->
     <!-- Edit Ticket Modal -->
<div v-if="editOrder" class="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black/40 z-50">
  <div class="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm relative">
    <button @click="editOrder = null" class="absolute top-2 right-3 text-gray-400 hover:text-gray-800 text-xl">&times;</button>
    <h4 class="text-lg font-bold mb-3">Edit Jadwal Tiket</h4>
    <form @submit.prevent="submitEditOrder">
      <div class="mb-3">
        <label class="block font-medium mb-1">Jadwal Travel:</label>
        <select v-model="editOrder.travel_schedule_id" class="border px-4 py-2 rounded-lg w-full" required>
          <option value="" disabled>Pilih Jadwal Baru</option>
          <option
            v-for="schedule in schedules"
            :key="schedule.id"
            :value="schedule.id"
          >
            {{ schedule.tujuan }} - {{ schedule.tanggal_berangkat }} - {{ schedule.jam_berangkat }}
          </option>
        </select>
      </div>
      <button
        type="submit"
        class="w-full py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600"
      >Simpan Perubahan</button>
    </form>
  </div>
</div>


        <!-- Invoice Modal/Alert -->
        <div v-if="invoiceModal" class="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black/40 z-50">
          <div class="bg-white p-6 rounded-2xl shadow-xl w-full max-w-lg relative">
            <button @click="invoiceModal = ''" class="absolute top-2 right-3 text-gray-400 hover:text-gray-800 text-xl">&times;</button>
            <h4 class="text-lg font-bold mb-3">Invoice Tiket</h4>
            <pre class="text-xs bg-gray-50 p-3 rounded whitespace-pre-line">{{ invoiceModal }}</pre>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      schedules: [],
      orders: [],
      loading: false,
      filters: { tujuan: "", tanggal: "" },
      user: null,
      invoiceModal: "",
      editOrder: null,
    };
  },

  computed: {
    filteredSchedules() {
      return this.schedules.filter(item => {
        const matchTujuan = this.filters.tujuan
          ? item.tujuan?.toLowerCase()?.includes(this.filters.tujuan.toLowerCase())
          : true;
        const matchTanggal = this.filters.tanggal
          ? item.tanggal_berangkat === this.filters.tanggal
          : true;
        return matchTujuan && matchTanggal;
      });
    },
  },

  async mounted() {
    this.loading = true;
    try {
      const token = localStorage.getItem('auth_token');
      const userRes = await axios.get('/api/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.user = userRes.data;
      const schedRes = await axios.get("/api/schedules");
      this.schedules = schedRes.data;
      const ordersRes = await axios.get("/api/orders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      this.orders = ordersRes.data;
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
    } finally {
      this.loading = false;
    }
  },

  methods: {
    async handleLogout() {
      try {
        const token = localStorage.getItem('auth_token');
        await axios.post('/api/logout', {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      } catch (error) {
        console.error('Logout error:', error);
      }
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    formatRupiah(num) {

    return num ? num.toLocaleString('id-ID') : "000";
  },
    formatNumber(num) {
      return new Intl.NumberFormat("id-ID").format(num);
    },
    resetFilter() {
      this.filters.tujuan = "";
      this.filters.tanggal = "";
    },
    goBooking(id) {
      window.location.href = `/booking/${id}`;
    },
    async cetakInvoice(orderId) {
      try {
        const token = localStorage.getItem('auth_token');
        const res = await axios.get(`/api/orders/${orderId}/invoice`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.invoiceModal = JSON.stringify(res.data.invoice, null, 2);
      } catch {
        this.invoiceModal = "Invoice hanya tersedia untuk pesanan yang sudah lunas.";
      }
    },
    startEdit(order) {
      this.editOrder = { ...order };
    },
   async submitEditOrder() {
  try {
    const token = localStorage.getItem('auth_token');
    await axios.put(`/api/orders/${this.editOrder.id}`, {
      travel_schedule_id: this.editOrder.travel_schedule_id
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    this.editOrder = null;
    await this.fetchOrders();
    alert("Jadwal tiket berhasil diupdate!");
  } catch (e) {
    alert(e.response?.data?.message || "Gagal update jadwal tiket!");
  }
},

    async fetchOrders() {
      try {
        const token = localStorage.getItem('auth_token');
        const res = await axios.get("/api/orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.orders = res.data;
      } catch {
        this.orders = [];
      }
    },
    async deleteOrder(orderId) {
      if (!confirm("Yakin ingin menghapus tiket?")) return;
      try {
        const token = localStorage.getItem('auth_token');
        await axios.delete(`/api/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        await this.fetchOrders();
        alert("Tiket berhasil dihapus!");
      } catch (e) {
        alert(e.response?.data?.message || "Gagal hapus tiket!");
      }
    },
  }
};
</script>

<style scoped>
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
