<template>
  <div class="booking-page">
    <h2>Pemesanan Tiket</h2>

    <div v-if="schedule">
      <p><b>Tujuan:</b> {{ schedule.tujuan }}</p>
      <p><b>Tanggal Berangkat:</b> {{ schedule.tanggal_berangkat }}</p>
      <p><b>Jam Berangkat:</b> {{ schedule.jam_berangkat }}</p>
      <p><b>Kuota:</b> {{ schedule.kuota }}</p>
    </div>

    <form @submit.prevent="pesan">
      <input
        type="number"
        min="1"
        v-model="jumlah"
        placeholder="Jumlah tiket"
      />

      <button>PESAN</button>
    </form>

    <p>{{ message }}</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      schedule: null,
      jumlah: 1,
      message: "",
    };
  },

  async mounted() {
    const id = this.$route.params.id;
    const res = await axios.get(`/api/schedules/${id}`);
    this.schedule = res.data;
  },

  methods: {
    async pesan() {
      try {
        const res = await axios.post("/api/order", {
          travel_schedule_id: this.schedule.id,
          jumlah_tiket: this.jumlah,
        });
        this.message = "Pemesanan berhasil!";
      } catch (error) {
        this.message = error.response?.data?.message || "Gagal memesan";
      }
    },
  },
};
</script>
