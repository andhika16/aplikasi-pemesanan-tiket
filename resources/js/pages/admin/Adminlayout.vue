<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <!-- Top Header (Optional, mostly for mobile menu toggle in future) -->
      <header class="bg-white shadow-sm h-16 flex items-center justify-between px-6 lg:hidden">
        <h1 class="text-lg font-bold text-gray-800">Admin Panel</h1>
        <!-- Mobile menu button could go here -->
      </header>

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto p-6">
        <div class="max-w-7xl mx-auto">
          <!-- Breadcrumb/Title Area -->
          <div class="mb-6 flex items-center justify-between">
            <h2 class="text-2xl font-bold text-gray-800">{{ $route.meta.title || 'Admin' }}</h2>
            <div class="text-sm text-gray-500">
              Admin / <span class="text-indigo-600 font-medium">{{ $route.meta.breadcrumb || 'Dashboard' }}</span>
            </div>
          </div>

          <!-- Router View -->
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../../components/admin/Sidebar.vue';
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
