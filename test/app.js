const { createApp, ref, reactive, computed, onMounted } = Vue;

// ============================================
// TRAVEL DATABASE
// ============================================
const travelDatabase = {
  travels: [
    {
      id: 1,
      origin: "Jakarta",
      destination: "Bandung",
      date: "2025-11-23",
      departureTime: "08:00",
      arrivalTime: "10:30",
      busType: "AC Executive",
      duration: "2.5 Jam",
      price: 150000,
      quota: 10,
      totalQuota: 10
    },
    {
      id: 2,
      origin: "Jakarta",
      destination: "Bandung",
      date: "2025-11-23",
      departureTime: "10:00",
      arrivalTime: "12:30",
      busType: "AC Premium",
      duration: "2.5 Jam",
      price: 200000,
      quota: 5,
      totalQuota: 10
    },
    {
      id: 3,
      origin: "Bandung",
      destination: "Yogyakarta",
      date: "2025-11-23",
      departureTime: "14:00",
      arrivalTime: "21:00",
      busType: "AC Executive",
      duration: "7 Jam",
      price: 250000,
      quota: 0,
      totalQuota: 10
    },
    {
      id: 4,
      origin: "Jakarta",
      destination: "Surabaya",
      date: "2025-11-24",
      departureTime: "19:00",
      arrivalTime: "06:00",
      busType: "AC Premium",
      duration: "11 Jam",
      price: 350000,
      quota: 8,
      totalQuota: 10
    },
    {
      id: 5,
      origin: "Bandung",
      destination: "Jakarta",
      date: "2025-11-25",
      departureTime: "09:00",
      arrivalTime: "11:30",
      busType: "AC Executive",
      duration: "2.5 Jam",
      price: 150000,
      quota: 10,
      totalQuota: 10
    },
    {
      id: 6,
      origin: "Jakarta",
      destination: "Bali",
      date: "2025-11-26",
      departureTime: "20:00",
      arrivalTime: "07:00",
      busType: "AC Premium",
      duration: "11 Jam",
      price: 400000,
      quota: 3,
      totalQuota: 15
    }
  ]
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('id-ID', options);
};

const getTodayString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};





// ============================================
// MAIN APP COMPONENT
// ============================================
const App = {
  setup() {
    // State
    const travels = ref(JSON.parse(JSON.stringify(travelDatabase.travels)));
    const selectedDestination = ref('Semua Tujuan');
    const selectedDate = ref('');
    const ticketQuantities = ref({});
    const sidebarOpen = ref(true);

    const toast = reactive({
      visible: false,
      message: '',
      type: 'success'
    });

    const modal = reactive({
      visible: false,
      travel: null,
      quantity: 0
    });

    // Computed
    const destinations = computed(() => {
      const dests = new Set();
      travelDatabase.travels.forEach(t => {
        dests.add(t.destination);
      });
      return ['Semua Tujuan', ...Array.from(dests)];
    });

    const filteredTravels = computed(() => {
      let filtered = travels.value;

      if (selectedDestination.value !== 'Semua Tujuan') {
        filtered = filtered.filter(t => t.destination === selectedDestination.value);
      }

      if (selectedDate.value) {
        filtered = filtered.filter(t => t.date === selectedDate.value);
      }

      return filtered;
    });

    // Methods
    const showToast = (message, type = 'success') => {
      toast.message = message;
      toast.type = type;
      toast.visible = true;
      setTimeout(() => {
        toast.visible = false;
      }, 3000);
    };

    const searchSchedule = () => {
      if (filteredTravels.value.length === 0) {
        showToast('Tidak ada jadwal yang ditemukan', 'warning');
      } else {
        showToast(`Ditemukan ${filteredTravels.value.length} jadwal`, 'success');
      }
    };

    const openBookingModal = (travel) => {
      const quantity = ticketQuantities.value[travel.id] || 0;

      // Validasi 1: Input jumlah harus > 0
      if (quantity <= 0) {
        showToast('Jumlah tiket harus lebih dari 0', 'error');
        return;
      }

      // Validasi 2: Jumlah tidak boleh melebihi quota tersedia
      if (quantity > travel.quota) {
        showToast(`Jumlah tiket melebihi kuota tersedia (${travel.quota})`, 'error');
        return;
      }

      modal.travel = travel;
      modal.quantity = quantity;
      modal.visible = true;
    };

    const closeModal = () => {
      modal.visible = false;
      modal.travel = null;
      modal.quantity = 0;
    };

    const confirmBooking = () => {
      const travel = travels.value.find(t => t.id === modal.travel.id);
      
      // Validasi 4: Update quota
      travel.quota -= modal.quantity;
      
      showToast(
        `Pemesanan berhasil! ${modal.quantity} tiket dipesan. Sisa kuota: ${travel.quota}`,
        'success'
      );

      // Reset quantity input
      ticketQuantities.value[travel.id] = 0;
      
      closeModal();
    };

    const getQuotaPercentage = (travel) => {
      return (travel.quota / travel.totalQuota) * 100;
    };

    const getQuotaColor = (travel) => {
      const percentage = getQuotaPercentage(travel);
      if (percentage > 50) return 'bg-green-500';
      if (percentage > 20) return 'bg-yellow-500';
      return 'bg-red-500';
    };

    const toggleSidebar = () => {
      sidebarOpen.value = !sidebarOpen.value;
    };

    // Lifecycle
    onMounted(() => {
      selectedDate.value = getTodayString();
    });

    return {
      travels,
      selectedDestination,
      selectedDate,
      ticketQuantities,
      sidebarOpen,
      toast,
      modal,
      destinations,
      filteredTravels,
      showToast,
      searchSchedule,
      openBookingModal,
      closeModal,
      confirmBooking,
      getQuotaPercentage,
      getQuotaColor,
      toggleSidebar,
      formatCurrency,
      formatDate,
      getTodayString
    };
  },

  template: `
    <div class="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600">
      <!-- Toast Notification -->
      <transition name="fade">
        <div v-if="toast.visible" class="toast animate-slideInRight">
          <div 
            :class="[
              'px-6 py-4 rounded-lg shadow-lg text-white font-medium flex items-center gap-3',
              toast.type === 'success' ? 'bg-green-500' : toast.type === 'error' ? 'bg-red-500' : toast.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
            ]"
          >
            <svg v-if="toast.type === 'success'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <svg v-else-if="toast.type === 'error'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <svg v-else-if="toast.type === 'warning'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
            <span>{{ toast.message }}</span>
          </div>
        </div>
      </transition>

      <!-- Booking Modal -->
      <div v-if="modal.visible" class="modal-backdrop" @click="closeModal">
        <div class="bg-white rounded-2xl p-8 max-w-lg mx-4 animate-fadeIn" @click.stop>
          <h3 class="text-2xl font-bold text-gray-800 mb-6">Konfirmasi Pemesanan</h3>
          
          <div class="space-y-4 mb-6">
            <div class="flex justify-between py-3 border-b border-gray-200">
              <span class="text-gray-600">Rute</span>
              <span class="font-semibold text-gray-800">{{ modal.travel?.origin }} → {{ modal.travel?.destination }}</span>
            </div>
            <div class="flex justify-between py-3 border-b border-gray-200">
              <span class="text-gray-600">Tanggal</span>
              <span class="font-semibold text-gray-800">{{ formatDate(modal.travel?.date) }}</span>
            </div>
            <div class="flex justify-between py-3 border-b border-gray-200">
              <span class="text-gray-600">Waktu Berangkat</span>
              <span class="font-semibold text-gray-800">{{ modal.travel?.departureTime }}</span>
            </div>
            <div class="flex justify-between py-3 border-b border-gray-200">
              <span class="text-gray-600">Tipe Bus</span>
              <span class="font-semibold text-gray-800">{{ modal.travel?.busType }}</span>
            </div>
            <div class="flex justify-between py-3 border-b border-gray-200">
              <span class="text-gray-600">Jumlah Tiket</span>
              <span class="font-semibold text-gray-800">{{ modal.quantity }} Tiket</span>
            </div>
            <div class="flex justify-between py-3 border-b border-gray-200">
              <span class="text-gray-600">Harga Satuan</span>
              <span class="font-semibold text-gray-800">{{ formatCurrency(modal.travel?.price) }}</span>
            </div>
            <div class="flex justify-between py-4 bg-indigo-50 rounded-lg px-4">
              <span class="text-lg font-bold text-gray-800">Total Harga</span>
              <span class="text-lg font-bold text-indigo-600">{{ formatCurrency(modal.travel?.price * modal.quantity) }}</span>
            </div>
          </div>

          <div class="flex gap-3">
            <button 
              @click="closeModal"
              class="flex-1 px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-all font-medium"
            >
              Batalkan
            </button>
            <button 
              @click="confirmBooking"
              class="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium"
            >
              Konfirmasi Pemesanan
            </button>
          </div>
        </div>
      </div>

      <!-- Header -->
      <header class="bg-white shadow-lg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between py-6">
            <div class="flex items-center gap-3">
              <button 
                @click="toggleSidebar"
                class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-all"
              >
                <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
              <div>
                <h1 class="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                  🚌 Pemesanan Tiket Travel
                </h1>
                <p class="text-sm text-gray-600 mt-1">Booking tiket travel dengan mudah dan cepat</p>
              </div>
            </div>
            <div class="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-lg">
              <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              <span class="text-sm font-medium text-gray-700">{{ formatDate(getTodayString()) }}</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex flex-col lg:flex-row gap-6">
          <!-- Sidebar Filter -->
          <aside 
            :class="[
              'lg:w-80 bg-white rounded-2xl shadow-lg p-6 h-fit transition-all',
              sidebarOpen ? 'block' : 'hidden lg:block'
            ]"
          >
            <h2 class="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
              </svg>
              Filter Pencarian
            </h2>
            
            <div class="space-y-5">
              <!-- Destination Filter -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  Tujuan
                </label>
                <select 
                  v-model="selectedDestination"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                >
                  <option v-for="dest in destinations" :key="dest" :value="dest">
                    {{ dest }}
                  </option>
                </select>
              </div>

              <!-- Date Filter -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggal Keberangkatan
                </label>
                <input 
                  type="date"
                  v-model="selectedDate"
                  :min="getTodayString()"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                >
              </div>

              <!-- Search Button -->
              <button 
                @click="searchSchedule"
                class="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                Cari Jadwal
              </button>

              <!-- Info Card -->
              <div class="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                  <div>
                    <p class="text-xs font-semibold text-blue-800 mb-1">Tips</p>
                    <p class="text-xs text-blue-700">Pesan tiket Anda lebih awal untuk mendapatkan kursi terbaik!</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <!-- Travel List -->
          <div class="flex-1">
            <!-- Results Header -->
            <div class="mb-6 flex items-center justify-between">
              <h2 class="text-2xl font-bold text-white">
                Jadwal Tersedia
                <span class="text-lg font-normal text-indigo-200 ml-2">
                  ({{ filteredTravels.length }} jadwal)
                </span>
              </h2>
            </div>

            <!-- Empty State -->
            <div v-if="filteredTravels.length === 0" class="bg-white rounded-2xl shadow-lg p-12 text-center animate-fadeIn">
              <svg class="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              <h3 class="text-2xl font-bold text-gray-800 mb-2">Tidak Ada Jadwal Tersedia</h3>
              <p class="text-gray-600">Coba ubah filter pencarian Anda untuk menemukan jadwal lain.</p>
            </div>

            <!-- Travel Cards -->
            <div v-else class="space-y-4">
              <div 
                v-for="(travel, index) in filteredTravels" 
                :key="travel.id"
                class="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 animate-fadeIn"
                :style="{ animationDelay: (index * 50) + 'ms' }"
              >
                <div class="flex flex-col lg:flex-row lg:items-center gap-6">
                  <!-- Route Info -->
                  <div class="flex-1">
                    <div class="flex items-center gap-4 mb-4">
                      <div class="flex items-center gap-2">
                        <span class="text-2xl font-bold text-gray-800">{{ travel.origin }}</span>
                        <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                        </svg>
                        <span class="text-2xl font-bold text-gray-800">{{ travel.destination }}</span>
                      </div>
                    </div>

                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p class="text-xs text-gray-500 mb-1">Tanggal</p>
                        <p class="text-sm font-semibold text-gray-800">{{ formatDate(travel.date) }}</p>
                      </div>
                      <div>
                        <p class="text-xs text-gray-500 mb-1">Berangkat</p>
                        <p class="text-sm font-semibold text-gray-800">{{ travel.departureTime }}</p>
                      </div>
                      <div>
                        <p class="text-xs text-gray-500 mb-1">Tiba</p>
                        <p class="text-sm font-semibold text-gray-800">{{ travel.arrivalTime }}</p>
                      </div>
                      <div>
                        <p class="text-xs text-gray-500 mb-1">Durasi</p>
                        <p class="text-sm font-semibold text-gray-800">{{ travel.duration }}</p>
                      </div>
                    </div>

                    <div class="flex items-center gap-4">
                      <span class="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full">
                        {{ travel.busType }}
                      </span>
                      <div class="flex-1">
                        <div class="flex items-center justify-between mb-1">
                          <span class="text-xs text-gray-600">Kuota Tersedia</span>
                          <span class="text-xs font-semibold text-gray-800">{{ travel.quota }}/{{ travel.totalQuota }}</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            :class="['h-2 rounded-full transition-all', getQuotaColor(travel)]"
                            :style="{ width: getQuotaPercentage(travel) + '%' }"
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Booking Section -->
                  <div class="lg:w-64 flex flex-col items-end gap-3">
                    <div class="text-right">
                      <p class="text-sm text-gray-600">Harga per Penumpang</p>
                      <p class="text-3xl font-bold text-indigo-600">{{ formatCurrency(travel.price) }}</p>
                    </div>

                    <div class="w-full">
                      <label class="block text-sm font-medium text-gray-700 mb-2">Jumlah Tiket</label>
                      <input 
                        type="number"
                        v-model.number="ticketQuantities[travel.id]"
                        :max="travel.quota"
                        min="0"
                        :disabled="travel.quota === 0"
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                        placeholder="0"
                      >
                    </div>

                    <button 
                      v-if="travel.quota > 0"
                      @click="openBookingModal(travel)"
                      class="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-medium shadow-md hover:shadow-lg transform hover:scale-105"
                    >
                      Pesan Sekarang
                    </button>
                    <button 
                      v-else
                      disabled
                      class="w-full px-6 py-3 bg-gray-300 text-gray-600 rounded-lg cursor-not-allowed font-medium"
                    >
                      Penuh
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  `
};

// Create and mount the app
createApp(App).mount('#app');