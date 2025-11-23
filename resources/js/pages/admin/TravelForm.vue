<template>
  <div class="max-w-xl mx-auto bg-white shadow rounded-lg p-6">
    <h2 class="text-2xl font-semibold mb-4">
      {{ isEdit ? 'Edit Jadwal Travel' : 'Tambah Jadwal Travel' }}
    </h2>

    <!-- Alert sukses -->
    <div
      v-if="successMessage"
      class="mb-4 rounded border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-700"
    >
      {{ successMessage }}
    </div>

    <!-- Alert error umum -->
    <div
      v-if="generalError"
      class="mb-4 rounded border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700"
    >
      {{ generalError }}
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- tujuan -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Tujuan
        </label>
        <input
          v-model="form.tujuan"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Contoh: Jakarta - Bandung"
        />
        <p v-if="errors.tujuan" class="mt-1 text-xs text-red-600">
          {{ errors.tujuan }}
        </p>
      </div>

      <!-- tanggal_berangkat -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Tanggal Berangkat
        </label>
        <input
          v-model="form.tanggal_berangkat"
          type="date"
          class="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <p v-if="errors.tanggal_berangkat" class="mt-1 text-xs text-red-600">
          {{ errors.tanggal_berangkat }}
        </p>
      </div>

      <!-- jam_berangkat -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Jam Berangkat
        </label>
        <input
          v-model="form.jam_berangkat"
          type="time"
          class="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <p v-if="errors.jam_berangkat" class="mt-1 text-xs text-red-600">
          {{ errors.jam_berangkat }}
        </p>
      </div>

      <!-- kuota -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Kuota Penumpang
        </label>
        <input
          v-model.number="form.kuota"
          type="number"
          min="1"
          class="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Contoh: 10"
        />
        <p v-if="errors.kuota" class="mt-1 text-xs text-red-600">
          {{ errors.kuota }}
        </p>
      </div>

      <!-- harga -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Harga Tiket (Rp)
        </label>
        <input
          v-model.number="form.harga"
          type="number"
          min="0"
          step="1000"
          class="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          placeholder="Contoh: 150000"
        />
        <p v-if="errors.harga" class="mt-1 text-xs text-red-600">
          {{ errors.harga }}
        </p>
      </div>

      <!-- tombol -->
      <div class="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100">
        <button
          type="button"
          class="rounded border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
          @click="$emit('cancel')"
        >
          Batal
        </button>
        <button
          type="submit"
          :disabled="submitting"
          class="inline-flex items-center rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          <svg
            v-if="submitting"
            class="mr-2 h-4 w-4 animate-spin text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
            />
          </svg>
          {{ submitting ? 'Menyimpan...' : (isEdit ? 'Update Jadwal' : 'Simpan Jadwal') }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => null
  },
  isEdit: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit', 'cancel', 'update:modelValue'])

const form = reactive({
  tujuan: '',
  tanggal_berangkat: '',
  jam_berangkat: '',
  kuota: 1,
  harga: 0
})

const errors = reactive({
  tujuan: '',
  tanggal_berangkat: '',
  jam_berangkat: '',
  kuota: '',
  harga: ''
})

const submitting = ref(false)
const successMessage = ref('')
const generalError = ref('')

watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      form.tujuan = val.tujuan || ''
      form.tanggal_berangkat = val.tanggal_berangkat?.slice(0, 10) || ''
      form.jam_berangkat = val.jam_berangkat || ''
      form.kuota = val.kuota ?? 1
      form.harga = val.harga ?? 0
    }
  },
  { immediate: true }
)

const isEdit = computed(() => props.isEdit)

const validate = () => {
  let valid = true
  Object.keys(errors).forEach((k) => (errors[k] = ''))

  if (!form.tujuan) {
    errors.tujuan = 'Tujuan wajib diisi'
    valid = false
  }
  if (!form.tanggal_berangkat) {
    errors.tanggal_berangkat = 'Tanggal berangkat wajib diisi'
    valid = false
  }
  if (!form.jam_berangkat) {
    errors.jam_berangkat = 'Jam berangkat wajib diisi'
    valid = false
  }
  if (!form.kuota || form.kuota < 1) {
    errors.kuota = 'Kuota minimal 1'
    valid = false
  }
  if (!form.harga || form.harga <= 0) {
    errors.harga = 'Harga harus lebih dari 0'
    valid = false
  }

  return valid
}

const handleSubmit = async () => {
  successMessage.value = ''
  generalError.value = ''

  if (!validate()) return

  submitting.value = true
  try {
    const payload = { ...form }
    emit('submit', payload)
    successMessage.value = isEdit.value
      ? 'Jadwal travel berhasil diperbarui'
      : 'Jadwal travel berhasil dibuat'
  } catch (e) {
    generalError.value = 'Terjadi kesalahan saat menyimpan data'
  } finally {
    submitting.value = false
  }
}
</script>
