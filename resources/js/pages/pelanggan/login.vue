<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-gray-800">Selamat Datang</h1>
        <p class="text-gray-600 mt-2">Masuk ke akun Anda</p>
      </div>

      <!-- General Error Alert -->
      <div v-if="generalError" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
        <svg class="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <span class="text-sm text-red-700">{{ generalError }}</span>
      </div>

      <!-- Form -->
      <div class="space-y-5">
        <!-- Email Field -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <div class="relative">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <input
              type="email"
              id="email"
              v-model="formData.email"
              @input="clearError('email')"
              @keypress.enter="handleSubmit"
              :class="['w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition', errors.email ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-indigo-200']"
              placeholder="nama@email.com"
            />
          </div>
          <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email }}</p>
        </div>

        <!-- Password Field -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <div class="relative">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
            <input
              :type="showPassword ? 'text' : 'password'"
              id="password"
              v-model="formData.password"
              @input="clearError('password')"
              @keypress.enter="handleSubmit"
              :class="['w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition', errors.password ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-indigo-200']"
              placeholder="Masukkan password"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <svg v-if="showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </button>
          </div>
          <p v-if="errors.password" class="mt-1 text-sm text-red-600">{{ errors.password }}</p>
        </div>

        <!-- Remember & Forgot Password -->
        <div class="flex items-center justify-between">
          <label class="flex items-center cursor-pointer">
            <input
              type="checkbox"
              v-model="formData.remember"
              class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <span class="ml-2 text-sm text-gray-600">Ingat saya</span>
          </label>
          <a href="#" class="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            Lupa password?
          </a>
        </div>

        <!-- Submit Button -->
        <button
          type="button"
          @click="handleSubmit"
          :disabled="loading"
          class="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ loading ? 'Memproses...' : 'Masuk' }}
        </button>
      </div>

      <!-- Register Link -->
      <p class="text-center text-sm text-gray-600 mt-6">
        Belum punya akun?
        <a href="/register" class="text-indigo-600 hover:text-indigo-700 font-medium">
          Daftar sekarang
        </a>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'login',
  data() {
    return {
      formData: {
        email: '',
        password: '',
        remember: false
      },
      errors: {},
      showPassword: false,
      loading: false,
      generalError: ''
    }
  },
  methods: {
    clearError(field) {
      if (this.errors[field]) {
        this.$delete(this.errors, field);
      }
      this.generalError = '';
    },

    validateForm() {
      const newErrors = {};

      if (!this.formData.email) {
        newErrors.email = 'Email wajib diisi';
      } else if (!/\S+@\S+\.\S+/.test(this.formData.email)) {
        newErrors.email = 'Format email tidak valid';
      }

      if (!this.formData.password) {
        newErrors.password = 'Password wajib diisi';
      } else if (this.formData.password.length < 6) {
        newErrors.password = 'Password minimal 6 karakter';
      }

      this.errors = newErrors;
      return Object.keys(newErrors).length === 0;
    },

    async handleSubmit() {
      this.generalError = '';

      if (!this.validateForm()) return;

      this.loading = true;

      try {
        // API call ke Laravel backend
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
          },
          body: JSON.stringify(this.formData)
        });

        const data = await response.json();

        if (response.ok) {
          // Login berhasil
          console.log('Login berhasil:', data);

          // Simpan token jika menggunakan Laravel Sanctum
          if (data.token) {
            localStorage.setItem('auth_token', data.token);
          }

          // Redirect ke dashboard atau halaman lain
          this.$router.push('/dashboard');
          alert('Login berhasil!');

        } else {
          // Handle error dari Laravel
          if (data.errors) {
            this.errors = data.errors;
          } else {
            this.generalError = data.message || 'Login gagal. Silakan coba lagi.';
          }
        }
      } catch (error) {
        this.generalError = 'Terjadi kesalahan. Silakan coba lagi.';
        console.error('Login error:', error);
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>

<style scoped>
/* Tambahkan custom styles jika diperlukan */
</style>
