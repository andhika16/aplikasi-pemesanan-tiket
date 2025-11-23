<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-4">Daftar Seluruh Pesanan</h2>
    <table class="w-full table-auto border border-gray-200 rounded-lg bg-white">
      <thead class="bg-gray-50 text-gray-700">
        <tr>
          <th class="px-4 py-2">ID</th>
          <th class="px-4 py-2">User</th>
          <th class="px-4 py-2">Tujuan</th>
          <th class="px-4 py-2">Tanggal</th>
          <th class="px-4 py-2">Jumlah Tiket</th>
          <th class="px-4 py-2">Status</th>
          <th class="px-4 py-2">Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order.id">
          <td class="px-4 py-2">{{ order.id }}</td>
          <td class="px-4 py-2">{{ order.user?.name || '-' }}</td>
          <td class="px-4 py-2">{{ order.schedule?.tujuan }}</td>
          <td class="px-4 py-2">{{ order.schedule?.tanggal_berangkat }}</td>
          <td class="px-4 py-2">{{ order.jumlah_tiket }}</td>
          <td class="px-4 py-2">
            {{ order.status_pembayaran }}
            <span v-if="order.payment?.status" class="ml-2 px-2 py-0.5 rounded text-xs"
              :class="{
                'bg-green-100 text-green-700': order.payment.status === 'berhasil',
                'bg-yellow-100 text-yellow-700': order.payment.status === 'waiting'
              }"
            >{{ order.payment.status }}</span>
          </td>
          <td class="px-4 py-2">
            <button
              v-if="order.payment && order.payment.status === 'waiting'"
              @click="confirmPayment(order.payment.id)"
              class="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs"
            >
              Konfirmasi Pembayaran
            </button>
            <span v-else-if="order.payment && order.payment.status === 'berhasil'" class="text-green-600 font-semibold text-xs">
              Sudah Dikonfirmasi
            </span>
            <span v-else class="text-gray-400 text-xs">
              -
            </span>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="message" class="mt-4 text-center text-red-600 text-sm">{{ message }}</p>
  </div>
</template>

<script>
import axios from "axios";
export default {
  data() {
    return {
      orders: [],
      message: "",
    };
  },
  async mounted() {
    await this.loadOrders();
  },
  methods: {
    async loadOrders() {
      const token = localStorage.getItem('admin_token');
      try {
        const res = await axios.get('/api/admin/orders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.orders = res.data;
        this.message = "";
      } catch (error) {
        this.message = "Gagal memuat pesanan!";
      }
    },
    async confirmPayment(paymentId) {
      const token = localStorage.getItem('admin_token');
      try {
        await axios.post(`/api/admin/payments/confirm/${paymentId}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.message = "Pembayaran berhasil dikonfirmasi.";
        await this.loadOrders(); // refresh data
      } catch (error) {
        this.message = error.response?.data?.message || "Konfirmasi gagal!";
      }
    }
  }
};
</script>
