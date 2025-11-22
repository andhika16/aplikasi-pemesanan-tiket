<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
    <!-- Header -->
    <div class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 py-6">
        <div class="flex justify-between items-center">
          <h1 class="text-3xl font-bold text-indigo-600">TravelGo</h1>
          <button
            @click="showCart = !showCart"
            class="relative bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Keranjang
            <span v-if="cart.length > 0" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
              {{ cart.length }}
            </span>
          </button>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Search & Filter -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 class="text-xl font-semibold mb-4 text-gray-800">Cari Tiket Perjalanan</h2>
        <div class="grid md:grid-cols-2 gap-4">
          <div class="relative">
            <svg class="absolute left-3 top-3 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              v-model="searchTerm"
              type="text"
              placeholder="Cari tujuan..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div class="relative">
            <svg class="absolute left-3 top-3 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <input
              v-model="selectedDate"
              type="date"
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <!-- Ticket List -->
        <div class="lg:col-span-2 space-y-4">
          <h2 class="text-2xl font-bold text-gray-800 mb-4">Tiket Tersedia</h2>

          <div v-if="filteredTickets.length === 0" class="bg-white rounded-lg shadow-md p-8 text-center">
            <p class="text-gray-500">Tidak ada tiket yang sesuai dengan pencarian Anda</p>
          </div>

          <div v-else v-for="ticket in filteredTickets" :key="ticket.id" class="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
            <div class="flex justify-between items-start mb-4">
              <div class="flex-1">
                <h3 class="text-xl font-bold text-gray-800 mb-2">{{ ticket.tujuan }}</h3>
                <div class="space-y-2">
                  <div class="flex items-center text-gray-600">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{{ formatDate(ticket.tanggal_berangkat) }}</span>
                  </div>
                  <div class="flex items-center text-gray-600">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{{ ticket.jam_berangkat }} WIB</span>
                  </div>
                  <div class="flex items-center text-gray-600">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span v-if="ticket.kuota > 0" class="text-green-600 font-semibold">{{ ticket.kuota }} kursi tersedia</span>
                    <span v-else class="text-red-600 font-semibold">Penuh</span>
                  </div>
                </div>
              </div>
              <div class="text-right">
                <p class="text-2xl font-bold text-indigo-600">{{ formatCurrency(ticket.harga) }}</p>
                <button
                  @click="addToCart(ticket)"
                  :disabled="ticket.kuota === 0"
                  :class="[
                    'mt-4 px-6 py-2 rounded-lg font-semibold transition',
                    ticket.kuota > 0
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  ]"
                >
                  {{ ticket.kuota > 0 ? 'Pesan Tiket' : 'Tidak Tersedia' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Cart Sidebar (Desktop) -->
        <div class="hidden lg:block">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h3 class="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Keranjang Pemesanan
            </h3>

            <p v-if="cart.length === 0" class="text-gray-500 text-center py-8">Keranjang kosong</p>

            <template v-else>
              <div class="space-y-4 mb-6 max-h-96 overflow-y-auto">
                <div v-for="item in cart" :key="item.id" class="border-b pb-4">
                  <div class="flex justify-between items-start mb-2">
                    <p class="font-semibold text-sm">{{ item.tujuan }}</p>
                    <button @click="removeFromCart(item.id)" class="text-red-500 hover:text-red-700 text-sm">
                      Hapus
                    </button>
                  </div>
                  <p class="text-xs text-gray-600 mb-2">{{ formatDate(item.tanggal_berangkat) }}</p>
                  <div class="flex justify-between items-center">
                    <div class="flex items-center gap-2">
                      <button @click="updateQuantity(item.id, item.quantity - 1)" class="w-6 h-6 bg-gray-200 rounded hover:bg-gray-300">
                        -
                      </button>
                      <span class="w-8 text-center">{{ item.quantity }}</span>
                      <button @click="updateQuantity(item.id, item.quantity + 1)" class="w-6 h-6 bg-gray-200 rounded hover:bg-gray-300">
                        +
                      </button>
                    </div>
                    <p class="font-semibold text-indigo-600">{{ formatCurrency(item.harga * item.quantity) }}</p>
                  </div>
                </div>
              </div>

              <div class="border-t pt-4">
                <div class="flex justify-between items-center mb-4">
                  <span class="font-bold text-lg">Total:</span>
                  <span class="font-bold text-2xl text-indigo-600">{{ formatCurrency(totalPrice) }}</span>
                </div>
                <button class="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                  Checkout
                </button>
              </div>
            </template>
          </div>
        </div>
      </div>

      <!-- Mobile Cart Modal -->
      <div v-if="showCart" class="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end" @click.self="showCart = false">
        <div class="bg-white w-full rounded-t-2xl p-6 max-h-96 overflow-y-auto">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-xl font-bold">Keranjang</h3>
            <button @click="showCart = false" class="text-gray-500 text-2xl">✕</button>
          </div>

          <p v-if="cart.length === 0" class="text-gray-500 text-center py-8">Keranjang kosong</p>

          <template v-else>
            <div class="space-y-4 mb-6">
              <div v-for="item in cart" :key="item.id" class="border-b pb-4">
                <div class="flex justify-between items-start mb-2">
                  <p class="font-semibold text-sm">{{ item.tujuan }}</p>
                  <button @click="removeFromCart(item.id)" class="text-red-500 text-sm">
                    Hapus
                  </button>
                </div>
                <div class="flex justify-between items-center">
                  <div class="flex items-center gap-2">
                    <button @click="updateQuantity(item.id, item.quantity - 1)" class="w-6 h-6 bg-gray-200 rounded">
                      -
                    </button>
                    <span>{{ item.quantity }}</span>
                    <button @click="updateQuantity(item.id, item.quantity + 1)" class="w-6 h-6 bg-gray-200 rounded">
                      +
                    </button>
                  </div>
                  <p class="font-semibold text-indigo-600">{{ formatCurrency(item.harga * item.quantity) }}</p>
                </div>
              </div>
            </div>

            <div class="border-t pt-4">
              <div class="flex justify-between items-center mb-4">
                <span class="font-bold">Total:</span>
                <span class="font-bold text-xl text-indigo-600">{{ formatCurrency(totalPrice) }}</span>
              </div>
              <button class="w-full bg-green-600 text-white py-3 rounded-lg font-semibold">
                Checkout
              </button>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// State
const tickets = ref([
  {
    id: 1,
    tujuan: 'Jakarta - Surabaya',
    tanggal_berangkat: '2024-12-01',
    jam_berangkat: '08:00',
    kuota: 45,
    harga: 250000
  },
  {
    id: 2,
    tujuan: 'Jakarta - Bandung',
    tanggal_berangkat: '2024-12-01',
    jam_berangkat: '10:30',
    kuota: 30,
    harga: 150000
  },
  {
    id: 3,
    tujuan: 'Surabaya - Malang',
    tanggal_berangkat: '2024-12-02',
    jam_berangkat: '09:00',
    kuota: 0,
    harga: 120000
  },
  {
    id: 4,
    tujuan: 'Jakarta - Yogyakarta',
    tanggal_berangkat: '2024-12-02',
    jam_berangkat: '07:00',
    kuota: 20,
    harga: 200000
  }
])

const searchTerm = ref('')
const selectedDate = ref('')
const cart = ref([])
const showCart = ref(false)

// Computed
const filteredTickets = computed(() => {
  return tickets.value.filter(ticket => {
    const matchesSearch = ticket.tujuan.toLowerCase().includes(searchTerm.value.toLowerCase())
    const matchesDate = !selectedDate.value || ticket.tanggal_berangkat === selectedDate.value
    return matchesSearch && matchesDate
  })
})

const totalPrice = computed(() => {
  return cart.value.reduce((total, item) => total + (item.harga * item.quantity), 0)
})

// Methods
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount)
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const addToCart = (ticket) => {
  if (ticket.kuota > 0) {
    const existingItem = cart.value.find(item => item.id === ticket.id)
    if (existingItem) {
      if (existingItem.quantity < ticket.kuota) {
        existingItem.quantity++
      } else {
        alert('Jumlah melebihi kuota tersedia')
      }
    } else {
      cart.value.push({ ...ticket, quantity: 1 })
    }
  }
}

const removeFromCart = (ticketId) => {
  cart.value = cart.value.filter(item => item.id !== ticketId)
}

const updateQuantity = (ticketId, newQuantity) => {
  const ticket = tickets.value.find(t => t.id === ticketId)
  const cartItem = cart.value.find(item => item.id === ticketId)

  if (newQuantity > 0 && newQuantity <= ticket.kuota) {
    cartItem.quantity = newQuantity
  } else if (newQuantity <= 0) {
    removeFromCart(ticketId)
  }
}
</script>

<style scoped>
/* Tailwind akan handle semua styling */
</style>
