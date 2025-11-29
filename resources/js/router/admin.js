/**
 * Admin Routes
 * All routes require authentication and 'admin' role
 * Routes are nested under AdminLayout for consistent UI
 */

import Dashboard from "../pages/admin/Dashboard.vue";
import AdminUsers from "../pages/admin/AdminUsers.vue";
import AdminJadwalTravel from "../pages/admin/AdminJadwalTravel.vue";
import AdminOrders from "../pages/admin/AdminOrders.vue";
import AdminLayout from "../pages/admin/Adminlayout.vue";
import { requireAdmin } from './middleware/role';

const adminRoutes = [
    {
        path: "/admin",
        component: AdminLayout,
        meta: { 
            requiresAuth: true, 
            role: "admin",
            title: "Admin Panel"
        },
        beforeEnter: requireAdmin,
        redirect: '/admin/dashboard', // Default redirect to dashboard
        children: [
            {
                path: "dashboard",
                name: "admin.dashboard",
                component: Dashboard,
                meta: { 
                    requiresAuth: true, 
                    role: "admin",
                    title: "Dashboard Admin",
                    breadcrumb: "Dashboard"
                }
            },
            {
                path: "travel",
                name: "admin.travel",
                component: AdminJadwalTravel,
                meta: { 
                    requiresAuth: true, 
                    role: "admin",
                    title: "Jadwal Travel",
                    breadcrumb: "Jadwal Travel"
                }
            },
            {
                path: "orders",
                name: "admin.orders",
                component: AdminOrders,
                meta: { 
                    requiresAuth: true, 
                    role: "admin",
                    title: "Pemesanan",
                    breadcrumb: "Pemesanan"
                }
            },
            {
                path: "users",
                name: "admin.users",
                component: AdminUsers,
                meta: { 
                    requiresAuth: true, 
                    role: "admin",
                    title: "Daftar Pengguna",
                    breadcrumb: "Pengguna"
                }
            },
            {
                path: "payments",
                name: "admin.payments",
                component: AdminOrders, // Create AdminPayments component later
                meta: { 
                    requiresAuth: true, 
                    role: "admin",
                    title: "Pembayaran",
                    breadcrumb: "Pembayaran"
                }
            },
            {
                path: "reports",
                name: "admin.reports",
                component: Dashboard, // Create AdminReports component later
                meta: { 
                    requiresAuth: true, 
                    role: "admin",
                    title: "Laporan",
                    breadcrumb: "Laporan"
                }
            }
        ]
    }
];

export default adminRoutes;
