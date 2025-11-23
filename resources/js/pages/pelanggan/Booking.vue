<template>
  <div class="booking-page min-h-screen bg-gradient-to-br from-blue-50 via-slate-100 to-purple-100 flex items-center justify-center">
    <div class="bg-white rounded-2xl shadow-lg px-8 py-10 w-full max-w-md">
      <h2 class="text-2xl font-bold mb-4 text-blue-700">Pemesanan Tiket</h2>

      <!-- DETAIL JADWAL -->
      <div v-if="schedule" class="mb-6 border-b pb-4">
        <p class="text-gray-700"><b>Tujuan:</b> {{ schedule.tujuan }}</p>
        <p class="text-gray-700"><b>Tanggal Berangkat:</b> {{ schedule.tanggal_berangkat }}</p>
        <p class="text-gray-700"><b>Jam Berangkat:</b> {{ schedule.jam_berangkat }}</p>
        <p class="text-gray-700">
          <b>Kuota:</b>
          <span :class="schedule.kuota > 0 ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'">
            {{ schedule.kuota > 0 ? schedule.kuota : 'Habis' }}
          </span>
        </p>
        <p class="text-gray-800 text-lg mt-2">Harga Tiket: <b>Rp {{ schedule.harga?.toLocaleString() }}</b></p>
      </div>

      <!-- FORM PESAN TIKET: hanya 1 tiket, tidak bisa diubah -->
      <form @submit.prevent="pesan" class="space-y-3 mb-4">
        <div class="flex items-center gap-4">
          <label class="text-sm font-medium">Jumlah Tiket:</label>
         <input
  type="number"
  v-model="jumlah"
  min="1"
  max="1"
  disabled
  class="w-16 px-2 py-1 border rounded bg-slate-100 font-bold text-center"
/>

        </div>
        <button
          type="submit"
          class="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          :disabled="!schedule || schedule.kuota < 1 || jumlah < 1 || order"
        >
          PESAN
        </button>
      </form>
      <!-- MESSAGE -->
      <p v-if="message" class="mt-2 text-center text-sm font-medium" :class="message.includes('berhasil') ? 'text-green-600' : 'text-red-500'">
        {{ message }}
      </p>

      <!-- FORM PEMBAYARAN -->
      <div v-if="order" class="mt-6 space-y-2">
        <h3 class="text-base font-semibold text-gray-700 mb-2">Konfirmasi Pembayaran</h3>
        <form @submit.prevent="konfirmasiPembayaran" class="space-y-2">
          <select v-model="payment_method"
            class="block w-full px-4 py-2 border rounded bg-slate-50 focus:ring focus:ring-green-100"
            required>
            <option value="" disabled>Pilih Metode Pembayaran</option>
            <option v-for="method in paymentMethods" :key="method" :value="method">
              {{ method }}
            </option>
          </select>
          <input
            type="file"
            ref="fileInput"
            @change="onFileChange"
            accept="image/*,application/pdf"
            class="block w-full px-4 py-2 border rounded bg-slate-50 focus:ring focus:ring-green-100"
            required
          />
          <button
            type="submit"
            class="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg"
            :disabled="!payment_method || !payment_file"
          >
            Konfirmasi Pembayaran
          </button>
        </form>
      </div>

      <!-- CETAK INVOICE -->
      <div v-if="order" class="mt-4">
        <button
          @click="getInvoice"
          class="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg"
        >
          Cetak Invoice
        </button>
        <p v-if="invoice" class="mt-2 text-xs bg-gray-50 p-2 rounded whitespace-pre-line">{{ invoice }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      schedule: null,
      jumlah: 1, // selalu 1 tiket
      message: "",
      order: null,
      invoice: null,
      payment_method: "",
      payment_file: null,
      paymentMethods: [
        "Bank Rakyat Indonesia (BRI)", "Bank Mega", "Bank CIMB Niaga", "Bank Mandiri", "Bank Negara Indonesia (BNI)", "Bank Central Asia (BCA)", "Bank DKI", "Bank Permata", "Bank Sinarmas", "Bank BPD Bali", "Bank NationalNobu", "Superbank", "SeaBank", "Bank Jago", "Jenius (by BTPN)", "Honest", "Digibank by DBS", "Bank Danamon", "GoPay", "DANA", "OVO", "ShopeePay", "LinkAja", "Netzme", "Sakuku", "Jenius Pay", "iSaku", "Doku", "Virgo"
      ],
    };
  },
  async mounted() {
    try {
      const id = this.$route.params.id;
      const res = await axios.get(`/api/schedules/${id}`);
      this.schedule = res.data;
      this.jumlah = 1; // force hanya satu tiket
    } catch (error) {
      this.message = "Gagal memuat data jadwal";
    }
  },
  methods: {
    async pesan() {
      const token = localStorage.getItem("auth_token");
      if (!token) {
        this.message = "Anda harus login dahulu.";
        return this.$router.push("/login");
      }
      try {
        const res = await axios.post(
          "/api/orders",
          {
            travel_schedule_id: this.schedule.id,
            jumlah_tiket: 1, // hanya satu tiket
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        this.message = "Pemesanan berhasil!";
        this.order = res.data.data;
      } catch (error) {
        this.message = error.response?.data?.message || "Gagal memesan";
      }
    },
    onFileChange(event) {
      const file = event.target.files[0];
      this.payment_file = file;
    },
    async konfirmasiPembayaran() {
  if (!this.order?.id) return;
  const token = localStorage.getItem("auth_token");
  const formData = new FormData();

  formData.append("order_id", this.order.id + "");
  formData.append("metode_pembayaran", String(this.payment_method));
  if (this.payment_file) formData.append("bukti_transfer", this.payment_file);

  try {
    await axios.post(
      "/api/payments",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    this.message = "Pembayaran berhasil terkonfirmasi secara otomatis!"; // update pesan
    this.payment_file = null;
    if (this.$refs.fileInput) this.$refs.fileInput.value = "";
    // Reload order status jika ingin update tampilan (opsional)
    // Bisa tambahkan: this.refreshOrder();
  } catch (error) {
    this.message =
      error.response?.data?.message || "Konfirmasi pembayaran gagal";
  }
},
async refreshOrder() {
  const token = localStorage.getItem("auth_token");
  try {
    const res = await axios.get(`/api/orders/${this.order.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    this.order = res.data.data;
  } catch (error) {
    // bisa kosongkan atau tampilkan pesan gagal di sini
  }
},

    async getInvoice() {
      if (!this.order?.id) return;
      const token = localStorage.getItem("auth_token");
      try {
        const res = await axios.get(
          `/api/orders/${this.order.id}/invoice`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        this.invoice = JSON.stringify(res.data.invoice, null, 2);
      } catch (error) {
        this.invoice = "Invoice hanya tersedia setelah pembayaran selesai";
      }
    },
  },
};
</script>

<style>
/* Style opsional, UI responsif dan clean */
.booking-page {
  background: linear-gradient(to bottom right, #e0e7ff, #c7d2fe, #ede9fe);
}
</style>
