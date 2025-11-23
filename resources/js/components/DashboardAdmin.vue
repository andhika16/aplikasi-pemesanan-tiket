<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->


    <!-- Main Content -->
    <main class="flex-1 p-10">
      <h1 class="text-2xl font-bold mb-4">Dashboard Admin</h1>

      <!-- Statistik -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div class="card bg-white rounded-xl shadow-sm p-6 text-center">
          <h3 class="title text-gray-600 text-lg mb-2 font-medium">Total Pengguna</h3>
          <p class="number text-2xl font-bold text-indigo-600">{{ stats.users }}</p>
        </div>

        <div class="card bg-white rounded-xl shadow-sm p-6 text-center">
          <h3 class="title text-gray-600 text-lg mb-2 font-medium">Total Jadwal Travel</h3>
          <p class="number text-2xl font-bold text-blue-600">{{ stats.travel }}</p>
        </div>

        <div class="card bg-white rounded-xl shadow-sm p-6 text-center">
          <h3 class="title text-gray-600 text-lg mb-2 font-medium">Total Pesanan</h3>
          <p class="number text-2xl font-bold text-green-600">{{ stats.orders }}</p>
        </div>

        <div class="card bg-white rounded-xl shadow-sm p-6 text-center">
          <h3 class="title text-gray-600 text-lg mb-2 font-medium">Pembayaran Masuk</h3>
          <p class="number text-2xl font-bold text-red-600">{{ stats.payments }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      stats: {
        users: 0,
        travel: 0,
        orders: 0,
        payments: 0,
      },
    };
  },

  mounted() {
    axios.get("/api/stats").then((response) => {
      this.stats = response.data;
    });
  },
};
</script>
