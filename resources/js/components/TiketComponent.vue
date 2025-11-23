<template>
  <div class="min-h-screen bg-gray-100 p-6">

    <!-- Header -->
    <h1 class="text-2xl font-bold text-gray-800 mb-4">
      Daftar Jadwal Travel
    </h1>

    <!-- Filter -->
    <div class="bg-white p-4 rounded-lg shadow mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">

      <!-- Filter Tujuan -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Tujuan</label>
        <input
          v-model="filters.tujuan"
          type="text"
          placeholder="Cari tujuan..."
          class="mt-1 w-full p-2 border rounded-lg focus:ring focus:ring-blue-200"
        />
      </div>

      <!-- Filter Tanggal -->
      <div>
        <label class="block text-sm font-medium text-gray-700">Tanggal Keberangkatan</label>
        <input
          v-model="filters.tanggal"
          type="date"
          class="mt-1 w-full p-2 border rounded-lg focus:ring focus:ring-blue-200"
        />
      </div>

      <!-- Tombol Reset -->
      <button
        @click="resetFilter"
        class="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg self-end"
      >
        Reset
      </button>
    </div>

    <!-- List Jadwal Travel -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

      <div
        v-for="(item, index) in filteredSchedules"
        :key="index"
        class="bg-white rounded-xl shadow p-5 border"
      >
        <h2 class="text-xl font-semibold text-blue-600">
          {{ item.tujuan }}
        </h2>

        <p class="text-gray-600 mt-1">
          Tanggal: <b>{{ formatDate(item.tanggal_berangkat) }}</b>
        </p>
        <p class="text-gray-600">
          Jam: <b>{{ item.jam_berangkat }}</b>
        </p>

        <!-- Kuota -->
        <p class="mt-2" :class="item.kuota > 0 ? 'text-green-600' : 'text-red-500 font-semibold'">
          Kuota: {{ item.kuota > 0 ? item.kuota : "Habis" }}
        </p>

        <!-- Harga -->
        <p class="text-gray-700 font-bold mt-2">
          Rp {{ formatNumber(item.harga) }}
        </p>

        <!-- Tombol Pesan -->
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
  </div>
</template>


<script>
import axios from "axios";

export default {
name:"TiketComponent",
  data() {
    return {
      schedules: [],
      loading: false,

      filters: {
        tujuan: "",
        tanggal: "",
      },
    };
  },

  computed: {
    // Filter jadwal
    filteredSchedules() {
      return this.schedules.filter((item) => {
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
    await this.fetchSchedules();
  },

  methods: {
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

    goBooking(id) {
      this.$router.push(`/booking/${id}`);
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
  }
};
</script>


<style scoped>
/* (optional custom styles) */
</style>
