<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Main Content -->
    <main class="flex-1 p-10">
      <!-- Loading State -->
      <LoadingSpinner v-if="loading" :size="lg" text="Memuat data..." center />

      <!-- Dashboard Content -->
      <div v-else>
        <h1 class="text-2xl font-bold mb-4">Selamat datang, {{ admin?.name }}</h1>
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
      </div>
    </main>
  </div>
</template>

<script>
import authService from "../../services/authService";
import LoadingSpinner from "../../components/ui/LoadingSpinner.vue";

export default {
  components: {
    LoadingSpinner,
  },
  data() {
    return {
      admin: null,
      stats: {
        users: 0,
        travel: 0,
        orders: 0,
        payments: 0,
      },
      loading: false,
    };
  },

  async mounted() {
    // Check authentication
    if (!authService.isAuthenticated() || !authService.isAdmin()) {
      this.$router.push('/login');
      return;
    }

    await this.loadData();
  },

  methods: {
    async loadData() {
      this.loading = true;
      try {
        await this.fetchAdmin();
        await this.fetchStats();
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        this.loading = false;
      }
    },

    async fetchAdmin() {
      try {
        this.admin = await authService.getCurrentUser();
      } catch (error) {
        console.error("Error loading admin:", error);
        if (error.response?.status === 401) {
          this.logout();
        }
      }
    },

    async fetchStats() {
      try {
        this.stats = await authService.getStats();
      } catch (error) {
        console.error("Failed to fetch statistics:", error);
        if (error.response?.status === 401) {
          this.logout();
        }
      }
    },

    async logout() {
      try {
        await authService.logout();
      } catch (error) {
        console.error('Logout error:', error);
      } finally {
        authService.clearAuthData();
        this.$router.push('/login');
      }
    },
  },
};
</script>
