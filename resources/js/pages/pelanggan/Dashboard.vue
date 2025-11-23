<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
          <!-- User Menu -->
          <div class="flex items-center gap-3">
            <span class="text-sm text-gray-600">{{ user?.email }}</span>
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
      <!-- Loading State -->
      <div v-if="loading" class="flex items-center justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>

      <!-- Content -->
      <div v-else>
        <!-- Welcome Card -->
        <div class="bg-linear-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-8 mb-8 text-white">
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

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div
            v-for="item in filteredSchedules"
            :key="item.id"
            class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium text-gray-600 mb-1">{{ item.tujuan }}</p>
                <p class="font-semibold text-gray-800">Tanggal: {{ formatDate(item.tanggal_berangkat) }}</p>
                <p class="font-semibold text-gray-800">Jam: {{ item.jam_berangkat }}</p>
                <p :class="item.kuota > 0 ? 'text-green-600' : 'text-red-500 font-semibold'" class="mt-2">
                  Kuota: {{ item.kuota > 0 ? item.kuota : 'Habis' }}
                </p>
              </div>
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
              <span class="text-green-600 font-medium">{{ formatNumber(item.harga) }}</span>
              <span class="text-gray-500 ml-2">dari bulan lalu</span>
            </div>
            <button
              :disabled="item.kuota < 1"
              @click="goBooking(item.id)"
              class="w-full mt-4 py-2 rounded-lg text-white font-semibold
                          transition
                          disabled:bg-gray-400
                          disabled:cursor-not-allowed
                          bg-blue-600 hover:bg-blue-700"
            >
              {{ item.kuota < 1 ? "Kuota Habis" : "Pesan Tiket" }}
            </button>
          </div>
        </div>

        <!-- TODO:ini nanti buat riwayat penumpang setelah melakukan pememsanana -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Activity Card -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Aktivitas Terbaru</h3>
            <div class="space-y-4">
              <!-- List of Activity Placeholder, replace with real data as needed -->
              <div class="flex items-start gap-3 pb-4 border-b border-gray-100">
                <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-800">Task completed</p>
                  <p class="text-sm text-gray-500">Design new homepage layout</p>
                  <p class="text-xs text-gray-400 mt-1">2 jam yang lalu</p>
                </div>
              </div>
              <!-- Add more activity cards here as needed -->
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <div class="grid grid-cols-2 gap-3">
              <button class="p-4 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition text-left">
                <div class="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mb-3">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <p class="text-sm font-medium text-gray-800">New Project</p>
              </button>
              <!-- Add more quick actions as needed -->
            </div>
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
      loading: false,
      filters: {
        tujuan: "",
        tanggal: "",
      },
      user: null,
    };
  },

  computed: {
    filteredSchedules() {
      return this.schedules.filter(item => {
        const matchTujuan = this.filters.tujuan
          ? item.tujuan.toLowerCase().includes(this.filters.tujuan.toLowerCase())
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
      const response = await axios.get('/api/me', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
        },
      });
      this.user = response.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
    } finally {
      this.loading = false;
    }

    await this.fetchSchedules();
  },

  methods: {
    async handleLogout() {
      try {
        const token = localStorage.getItem('auth_token');
        await axios.post('/api/logout', {}, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      } catch (error) {
        console.error('Logout error:', error);
      }
    },

    async fetchSchedules() {
      this.loading = true;
      try {
        const res = await axios.get("/api/schedules");
        this.schedules = res.data;
      } catch (error) {
        console.error("Gagal memuat jadwal:", error);
      } finally {
        this.loading = false;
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

    formatNumber(num) {
      return new Intl.NumberFormat("id-ID").format(num);
    },

    resetFilter() {
      this.filters.tujuan = "";
      this.filters.tanggal = "";
    },

    goBooking(id) {
      // Implementasi routing atau pemesanan bisa disesuaikan dengan kebutuhan Anda
      window.location.href = `/booking/${id}`;
    },
  },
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
