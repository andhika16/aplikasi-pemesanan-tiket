<template>
  <div class="admin-layout">
    <AdminNavbar />   <!-- navbar khusus admin -->
    <main>
      <router-view /> <!-- konten tiap halaman admin -->
    </main>
  </div>
</template>

<script setup>
import AdminNavbar from '../../components/admin/AdminNavbar.vue';
</script>
