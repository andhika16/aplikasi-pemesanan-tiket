<template>
  <div class="flex min-h-screen bg-gray-100">

    <!-- Sidebar -->
    <aside class="w-64 bg-white shadow-lg px-6 py-8">
      <h2 class="text-xl font-bold mb-6">Admin Panel</h2>

      <nav class="flex flex-col space-y-3">
        <router-link to="/admin/dashboard" class="menu">Dashboard</router-link>
        <router-link to="/admin/users" class="menu">Daftar Pengguna</router-link>
        <router-link to="/admin/travel" class="menu">Jadwal Travel</router-link>
        <router-link to="/admin/orders" class="menu">Pemesanan</router-link>
      </nav>

      <button
        class="mt-10 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        @click="logout"
      >
        Logout
      </button>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-10">
      <h1 class="text-2xl font-bold mb-4">Selamat datang, {{ admin?.name }}</h1>

       <div class="grid grid-cols-3 gap-6">

        <div class="card">
          <h3 class="title">Total Pengguna</h3>
          <p class="number">{{ stats.users }}</p>
        </div>

        <div class="card">
          <h3 class="title">Total Jadwal Travel</h3>
          <p class="number">{{ stats.travel }}</p>
        </div>

        <div class="card">
          <h3 class="title">Total Booking</h3>
          <p class="number">{{ stats.orders }}</p>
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
      admin: null,
      stats: {
        users: 0,
        travel: 0,
        orders: 0,
      },
    };
  },

  async mounted() {
    const token = localStorage.getItem("admin_token");

    if (!token) {
      return this.$router.push("/admin/login");
    }

    // Cek admin, jika gagal dan status 401 baru logout,
    // Jika error lain, tampilkan pesan error tanpa auto-logout
    await this.fetchAdmin();
    // Jika ingin statistik diaktifkan lagi, aktifkan baris di bawah
    // await this.fetchStats();
  },

  methods: {
    async fetchAdmin() {
      const token = localStorage.getItem("admin_token");

      try {
        const res = await axios.get("/api/admin/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.admin = res.data;
      } catch (error) {
        console.error("Error memuat admin:", error);
        // Hanya logout jika error karena token expired/invalid
        if (error.response && error.response.status === 401) {
          this.logout();
        }
      }
    },

    async fetchStats() {
      const token = localStorage.getItem("admin_token");

      try {
        const res = await axios.get("/api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.stats = res.data;
      } catch (error) {
        console.error("Gagal mengambil statistik:", error);
        // Hanya logout jika 401 (token invalid), error lain cukup tampilkan pesan
        if (error.response && error.response.status === 401) {
          this.logout();
        }
      }
    },

    logout() {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      this.admin = null;
      this.stats = { users: 0, travel: 0, orders: 0 };
      this.$router.push("/admin/login");
    },
  },
};
</script>
