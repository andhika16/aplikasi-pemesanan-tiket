<template>
  <div class="min-h-screen bg-linear-to-br from-purple-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-linear-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"/>
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-gray-800">Buat Akun Baru</h1>
        <p class="text-gray-600 mt-2">Daftar untuk memulai</p>
      </div>

      <div v-if="generalError" class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
        <svg class="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <span class="text-sm text-red-700">{{ generalError }}</span>
      </div>

      <div v-if="successMessage" class="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
        <svg class="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <span class="text-sm text-green-700">{{ successMessage }}</span>
      </div>


      <div class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700 mb-2">
            Nama Lengkap
          </label>
          <div class="relative">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
            <input
              type="text"
              id="name"
              v-model="name"
              @input="clearError('name')"
              @keypress.enter="register"
              :class="['w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition', errors.name ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-purple-200']"
              placeholder="Masukkan nama lengkap"
            />
          </div>
          <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name[0] }}</p>
        </div>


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
              v-model="email"
              @input="clearError('email')"
              @keypress.enter="register"
              :class="['w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition', errors.email ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-purple-200']"
              placeholder="nama@email.com"
            />
          </div>
          <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ errors.email[0] }}</p>
        </div>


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
              v-model="password"
              @input="clearError('password')"
              @keypress.enter="register"
              :class="['w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition', errors.password ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-purple-200']"
              placeholder="Minimal 8 karakter"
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
          <p v-if="errors.password" class="mt-1 text-sm text-red-600">{{ errors.password[0] }}</p>


          <div v-if="password" class="mt-2">
            <div class="flex items-center gap-2 text-xs">
              <div class="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  :class="['h-full transition-all', passwordStrengthColor]"
                  :style="{ width: passwordStrength + '%' }"
                ></div>
              </div>
              <span :class="['font-medium', passwordStrengthTextColor]">{{ passwordStrengthText }}</span>
            </div>
          </div>
        </div>

        <div>
          <label for="password_confirmation" class="block text-sm font-medium text-gray-700 mb-2">
            Konfirmasi Password
          </label>
          <div class="relative">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.012-1.857l-.867-3.113A3 3 0 0012.177 3H11.823a3 3 0 00-2.968 2.03l-.867 3.113A3.978 3.978 0 006 12v5.586l-1.293 1.293A1 1 0 005.414 21H11v-2.5"/>
            </svg>
            <input
              :type="showPasswordConfirmation ? 'text' : 'password'"
              id="password_confirmation"
              v-model="password_confirmation"
              @input="clearError('password_confirmation')"
              @keypress.enter="register"
              :class="['w-full pl-10 pr-12 py-3 border rounded-lg focus:outline-none focus:ring-2 transition', errors.password_confirmation ? 'border-red-300 focus:ring-red-200' : 'border-gray-300 focus:ring-purple-200']"
              placeholder="Ulangi password"
            />
            <button
              type="button"
              @click="showPasswordConfirmation = !showPasswordConfirmation"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <svg v-if="showPasswordConfirmation" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </button>
          </div>
          <p v-if="errors.password_confirmation" class="mt-1 text-sm text-red-600">{{ errors.password_confirmation[0] }}</p>

          <p v-if="password && password_confirmation && password === password_confirmation" class="mt-1 text-sm text-green-600 flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
            Password cocok
          </p>
        </div>

        <div class="flex items-start">
          <input
            type="checkbox"
            id="terms"
            v-model="agreeTerms"
            class="w-4 h-4 mt-1 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
          />
          <label for="terms" class="ml-2 text-sm text-gray-600">
            Saya setuju dengan
            <a href="#" class="text-purple-600 hover:text-purple-700 font-medium">Syarat & Ketentuan</a>
            dan
            <a href="#" class="text-purple-600 hover:text-purple-700 font-medium">Kebijakan Privasi</a>
          </label>
        </div>

        <!-- Submit Button -->
        <button
          type="button"
          @click="register"
          :disabled="loading || !agreeTerms"
          class="w-full bg-linear-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-medium hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          <span v-if="loading" class="flex items-center justify-center gap-2">
            <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Memproses...
          </span>
          <span v-else>Daftar Sekarang</span>
        </button>
      </div>

      <p class="text-center text-sm text-gray-600 mt-6">
        Sudah punya akun?
        <router-link to="/login" class="text-purple-600 hover:text-purple-700 font-medium">
          Login di sini
        </router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'RegisterPage',
  data() {
    return {
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      agreeTerms: false,
      showPassword: false,
      showPasswordConfirmation: false,
      errors: {},
      loading: false,
      generalError: '',
      successMessage: ''
    };
  },

  computed: {
    passwordStrength() {
      if (!this.password) return 0;
      let strength = 0;
      if (this.password.length >= 8) strength += 25;
      if (this.password.length >= 12) strength += 25;
      if (/[a-z]/.test(this.password) && /[A-Z]/.test(this.password)) strength += 25;
      if (/\d/.test(this.password)) strength += 12.5;
      if (/[^a-zA-Z\d]/.test(this.password)) strength += 12.5;
      return strength;
    },

    passwordStrengthText() {
      if (this.passwordStrength < 25) return 'Lemah';
      if (this.passwordStrength < 50) return 'Sedang';
      if (this.passwordStrength < 75) return 'Kuat';
      return 'Sangat Kuat';
    },

    passwordStrengthColor() {
      if (this.passwordStrength < 25) return 'bg-red-500';
      if (this.passwordStrength < 50) return 'bg-orange-500';
      if (this.passwordStrength < 75) return 'bg-yellow-500';
      return 'bg-green-500';
    },

    passwordStrengthTextColor() {
      if (this.passwordStrength < 25) return 'text-red-600';
      if (this.passwordStrength < 50) return 'text-orange-600';
      if (this.passwordStrength < 75) return 'text-yellow-600';
      return 'text-green-600';
    }
  },

  methods: {
    clearError(field) {
      if (this.errors[field]) {
        this.$delete(this.errors, field);
      }
      this.generalError = '';
    },

    async register() {
      this.errors = {};
      this.generalError = '';
      this.successMessage = '';

      if (!this.agreeTerms) {
        this.generalError = 'Anda harus menyetujui syarat dan ketentuan';
        return;
      }

      this.loading = true;

      try {
        const response = await axios.post('/api/register', {
          name: this.name,
          email: this.email,
          password: this.password,
          password_confirmation: this.password_confirmation,
        });




        this.successMessage = 'Pendaftaran berhasil! Mengalihkan...';

        if (response.data.token) {
          localStorage.setItem('auth_token', response.data.token);
        }

        setTimeout(() => {
          window.location.href = '/login';
        }, 1500);

      } catch (error) {
        if (error.response?.status === 422) {
          // Validation errors dari Laravel
          if(this.errors = error.response.data.errors || {}) {

          }else {

              this.generalError = 'Terdapat kesalahan pada form. Silakan periksa kembali.';
          }
        } else {
          this.generalError = error.response?.data?.message || 'Pendaftaran gagal. Silakan coba lagi.';
        }
        console.error('Registration error:', error);
      } finally {
        this.loading = false;
      }
    }
  }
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
