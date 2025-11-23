<template>
  <div class="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
          <div class="flex items-center gap-3">
            <span class="text-md border-2 p-2 rounded-2xl text-gray-600">{{ user?.email }}</span>
            <button
              @click="handleLogout"
              class="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Welcome Card -->
  <div class="bg-linear-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-8 mb-8 text-white">
  <div class="flex items-center gap-4">
    <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
      <svg class="w-8 h-8 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    </div>
    <div>
      <h2 class="text-3xl font-bold mb-1">Mau pergi kemana hari ini, {{ user?.name }}! 👋</h2>
      <p class="text-indigo-100 mb-2">Senang bertemu kembali di aplikasi pemesanan tiket kami!</p>
      <button
        class="bg-white text-indigo-600 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-indigo-100 transition"
        @click="goToBooking">
        Mulai Pesan Tiket
      </button>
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

      <!-- Jadwal Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
        <div
          v-for="item in filteredSchedules"
          :key="item.id"
          class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition"
        >
          <div>
            <p class="text-base uppercase font-bold text-blue-700 mb-1">{{ item.tujuan }}</p>
            <p class="font-medium text-gray-700">Pemberangkatan: <br> {{ formatDate(item.tanggal_berangkat) }}</p>
            <p class="font-bold text-red-500">Jam: {{ item.jam_berangkat }}</p>
            <p :class="item.kuota > 0 ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'" class="mt-2">
              Kuota: {{ item.kuota > 0 ? item.kuota : 'Habis' }}
            </p>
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

      <!-- Riwayat Pemesanan & Invoice -->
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
                <span :class="order.status_pembayaran === 'lunas' ? 'text-green-700 font-semibold' : 'text-yellow-700 font-semibold'">
                  {{ order.status_pembayaran }}
                </span>
              </td>
              <td class="border p-2 text-center text-base font-bold">
                <button
                  v-if="order.status_pembayaran === 'lunas'"
                  @click="showInvoice(order.id)"
                  class=" hover:text-blue-500 text-blue-700 px-3 py-1 rounded mr-1"
                >Cetak/Unduh Invoice</button>
                <button
                  v-else
                  @click="startEdit(order)"
                  class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-1"
                >Ganti Jadwal</button>
                <button
                  @click="deleteOrder(order.id)"
                  class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >Hapus</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Edit Modal -->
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
                >{{ schedule.tujuan }} - {{ schedule.tanggal_berangkat }} - {{ schedule.jam_berangkat }}</option>
              </select>
            </div>
            <button
              type="submit"
              class="w-full py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600"
            >Simpan Perubahan</button>
          </form>
        </div>
      </div>

      <!-- Invoice Modal -->
      <div v-if="invoiceModal" class="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black/40 z-50">
        <div class="bg-white p-6 rounded-2xl shadow-xl w-full max-w-lg relative">
          <button @click="closeInvoiceModal" class="absolute top-2 right-3 text-gray-400 hover:text-gray-800 text-xl">&times;</button>
          <h4 class="text-lg font-bold mb-3">Invoice Tiket Travel</h4>
          <div id="printInvoiceArea">
            <table class="w-full text-xs mb-3">
              <tbody>
                <tr v-for="(value, key) in parsedInvoice" :key="key">
                  <td class="font-semibold py-1 pr-3 w-48 text-gray-700">{{ key }}</td>
                  <td class="py-1 text-right">{{ value }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <button
            @click="printInvoice"
            class="mt-2 w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold"
          >Print Invoice</button>
          <button
            @click="downloadInvoice"
            class="mt-2 w-full py-2 px-4 bg-green-600 hover:bg-green-700 rounded-lg text-white font-semibold"
          >Unduh Invoice PDF</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import axios from 'axios'
import jsPDF from 'jspdf'

export default {
  data() {
    return {
      schedules: [],
      orders: [],
      loading: false,
      filters: { tujuan: "", tanggal: "" },
      user: null,
      invoiceModal: false,
      parsedInvoice: {},
      editOrder: null,
    }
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
      const userRes = await axios.get('/api/me', { headers: { Authorization: `Bearer ${token}` } });
      this.user = userRes.data;
      const schedRes = await axios.get("/api/schedules");
      this.schedules = schedRes.data;
      const ordersRes = await axios.get("/api/orders", { headers: { Authorization: `Bearer ${token}` } });
      this.orders = ordersRes.data;
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
    } finally {
      this.loading = false;
    }
  },
  methods: {
    handleLogout() {
      const token = localStorage.getItem('auth_token');
      axios.post('/api/logout', {}, { headers: { Authorization: `Bearer ${token}` } }).finally(() => {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      });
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
    resetFilter() {
      this.filters.tujuan = "";
      this.filters.tanggal = "";
    },
    goBooking(id) {
      window.location.href = `/booking/${id}`;
    },
    async showInvoice(orderId) {
      try {
        const token = localStorage.getItem('auth_token');
        const res = await axios.get(`/api/orders/${orderId}/invoice`, { headers: { Authorization: `Bearer ${token}` } });
        this.parsedInvoice = res.data.invoice;
        this.invoiceModal = true;
      } catch {
        this.invoiceModal = false;
        alert("Invoice hanya tersedia untuk pesanan yang sudah lunas.");
      }
    },
    printInvoice() {
      const printContents = document.getElementById('printInvoiceArea').innerHTML;
      const win = window.open('', '_blank');
      win.document.write(`
        <html>
          <head>
            <title>Invoice Tiket Travel</title>
            <style>
              body { font-family: sans-serif; margin:32px; }
              table { width:100%; border-collapse:collapse; }
              td { padding: 6px 8px; border-bottom: 1px solid #eee; }
              .font-semibold { font-weight: bold; }
            </style>
          </head>
          <body>
            <h2 style="margin-bottom:20px;color:#4338ca;">Invoice Tiket Travel</h2>
            ${printContents}
          </body>
        </html>
      `);
      win.document.close();
      win.focus();
      win.print();
      win.close();
    },
    downloadInvoice() {
      if (!this.parsedInvoice) return;
      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.text("Invoice Tiket Travel", 15, 15);
      doc.setFontSize(12);
      let y = 30;
      Object.entries(this.parsedInvoice).forEach(([key, value]) => {
        doc.text(`${key}: ${value}`, 15, y);
        y += 10;
      });
      doc.save("invoice-tiket-travel.pdf");
    },
    closeInvoiceModal() {
      this.invoiceModal = false;
      this.parsedInvoice = {};
    },
    startEdit(order) {
      this.editOrder = { ...order };
    },
    async submitEditOrder() {
      try {
        const token = localStorage.getItem('auth_token');
        await axios.put(`/api/orders/${this.editOrder.id}`, {
          travel_schedule_id: this.editOrder.travel_schedule_id
        }, { headers: { Authorization: `Bearer ${token}` } });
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
        const res = await axios.get("/api/orders", { headers: { Authorization: `Bearer ${token}` } });
        this.orders = res.data;
      } catch {
        this.orders = [];
      }
    },
    async deleteOrder(orderId) {
      if (!confirm("Yakin ingin menghapus tiket?")) return;
      try {
        const token = localStorage.getItem('auth_token');
        await axios.delete(`/api/orders/${orderId}`, { headers: { Authorization: `Bearer ${token}` } });
        await this.fetchOrders();
        alert("Tiket berhasil dihapus!");
      } catch (e) {
        alert(e.response?.data?.message || "Gagal hapus tiket!");
      }
    },
  }
}
</script>

<style scoped>
@keyframes spin {
  to { transform: rotate(360deg); }
}
.animate-spin { animation: spin 1s linear infinite; }
</style>
