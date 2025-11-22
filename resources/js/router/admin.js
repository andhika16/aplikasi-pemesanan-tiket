import Dashboard from '../pages/admin/Dashboard.vue';
// import AdminUsers from '../pages/admin/AdminUsers.vue';
import AdminJadwalTravel from '../pages/admin/AdminJadwalTravel.vue';

export default [
    {
        path: '/admin',
        component: Dashboard,
        meta: { requiresAuth: true, role: 'admin' },
    },
    {
        path: '/admin/schedules',
        component: AdminJadwalTravel,
        meta: { requiresAuth: true, role: 'admin' },
    },
    // {
    //     path: '/admin/users',
    //     component: AdminUsers,
    //     meta: { requiresAuth: true, role: 'admin' },
    // },
];
