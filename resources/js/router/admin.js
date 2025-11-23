// adminRoutes.js
import Dashboard from "../pages/admin/Dashboard.vue";
import AdminUsers from "../pages/admin/AdminUsers.vue";
import AdminJadwalTravel from "../pages/admin/AdminJadwalTravel.vue";
import AdminOrders from "../pages/admin/AdminOrders.vue";

const adminRoutes = [

    {
        path: "/admin",
        label: "Dashboard",
        component: Dashboard,
        meta: { requiresAuth: true, role: "admin" },
    },
    {
        path: "/admin/travel",
        label: "Jadwal Travel",
        component: AdminJadwalTravel,
        meta: { requiresAuth: true, role: "admin" },
    },
    {
        path: "/admin/orders",
        label: "Pemesanan",
        component: AdminOrders,
        meta: { requiresAuth: true, role: "admin" },
    },
    {
        path: "/admin/users",
        label: "Daftar Pengguna",
        component: AdminUsers,
        meta: { requiresAuth: true, role: "admin" },
    },
];

export default adminRoutes;
