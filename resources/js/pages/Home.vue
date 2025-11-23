<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-white shadow-lg px-6 py-8">
      <h2 class="text-xl font-bold mb-6">Admin Panel</h2>
      <nav class="flex flex-col space-y-3">
        <router-link
          v-for="route in sidebarRoutes"
          :key="route.path"
          :to="route.path"
          class="menu"
          exact
          active-class="font-bold text-indigo-700"
        >
          {{ route.label }}
        </router-link>
      </nav>
      <button
        class="mt-10 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        @click="logout"
      >
        Logout
      </button>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-10">
        <router-view/>
    </main>
  </div>
</template>


<script>
import adminRoutes from '../router/admin'; // Adjust path accordingly

export default {

  data() {
    return {
      sidebarRoutes: adminRoutes, // Use routes as sidebar menu items
    };
  },
  methods: {
    logout() {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      this.$router.push("/admin/login");
    },
  },
};
</script>

<style>
.menu {
  color: #4a5568; /* gray-600 */
  padding: 8px 12px;
  border-radius: 0.375rem; /* rounded */
}
.menu.router-link-exact-active {
  font-weight: 700;
  color: #4c51bf; /* indigo-700 */
}
</style>
