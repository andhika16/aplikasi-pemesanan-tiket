import Dashboard from '../pages/admin/Dashboard.vue';
import AdminUsers from '../pages/admin/AdminUsers.vue';
import AdminJadwalTravel from '../pages/admin/AdminJadwalTravel.vue';
import AdminOrders from '../pages/admin/AdminOrders.vue'; // Buat atau pastikan file ini ada

export default [
    {
        path: '/admin',
        component: Dashboard,
        meta: { requiresAuth: true, role: 'admin' },
    },
    {
        path: '/admin/travel',
        component: AdminJadwalTravel,
        meta: { requiresAuth: true, role: 'admin' },
    },
    {
        path: '/admin/orders',
        component: AdminOrders,
        meta: { requiresAuth: true, role: 'admin' },
    },
    {
        path: '/admin/users',
        component: AdminUsers,
        meta: { requiresAuth: true, role: 'admin' },
    },
];
