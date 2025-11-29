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
      <form @submit.prevent="handleSubmit" class="space-y-5">
        <!-- Email Field -->
        <BaseInput
          v-model="formData.email"
          type="email"
          label="Email"
          placeholder="nama@email.com"
          :error="errors.email"
          required
          @input="clearError('email')"
        >
          <template #icon>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
          </template>
        </BaseInput>

        <!-- Password Field -->
        <BaseInput
          v-model="formData.password"
          type="password"
          label="Password"
          placeholder="Masukkan password"
          :error="errors.password"
          required
          @input="clearError('password')"
        >
          <template #icon>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
          </template>
        </BaseInput>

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
        <BaseButton
          type="submit"
          variant="primary"
          size="lg"
          :loading="loading"
          :disabled="loading"
          full-width
        >
          Masuk
        </BaseButton>
      </form>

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
import BaseInput from '../components/ui/BaseInput.vue';
import BaseButton from '../components/ui/BaseButton.vue';
import authService from '../services/authService';
import { validateEmail, validateRequired } from '../utils/validators';

export default {
  name: 'LoginPage',
  components: {
    BaseInput,
    BaseButton,
  },
  data() {
    return {
      formData: {
        email: '',
        password: '',
        remember: false,
      },
      errors: {},
      loading: false,
      generalError: '',
    };
  },
  methods: {
    clearError(field) {
      if (this.errors[field]) {
        delete this.errors[field];
      }
      this.generalError = '';
    },

    validateForm() {
      const newErrors = {};

      // Validate email
      const emailValidation = validateRequired(this.formData.email, 'Email');
      if (!emailValidation.valid) {
        newErrors.email = emailValidation.error;
      } else if (!validateEmail(this.formData.email)) {
        newErrors.email = 'Format email tidak valid';
      }

      // Validate password
      const passwordValidation = validateRequired(this.formData.password, 'Password');
      if (!passwordValidation.valid) {
        newErrors.password = passwordValidation.error;
      }

      this.errors = newErrors;
      return Object.keys(newErrors).length === 0;
    },

    async handleSubmit() {
      this.generalError = '';

      if (!this.validateForm()) {
        return;
      }

      this.loading = true;

      try {
        // Use authService for login
        const data = await authService.login({
          email: this.formData.email,
          password: this.formData.password,
        });

        console.log('Login sukses:', data);

        // Redirect based on role
        if (data.role === 'admin') {
          this.$router.push('/admin/dashboard');
        } else {
          this.$router.push('/dashboard');
        }

      } catch (error) {
        console.error('Login error:', error);
        
        if (error.response?.data) {
          this.generalError = error.response.data.message || 'Login gagal';
          this.errors = error.response.data.errors || {};
        } else {
          this.generalError = 'Terjadi kesalahan saat login';
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
/* Custom styles if needed */
</style>
