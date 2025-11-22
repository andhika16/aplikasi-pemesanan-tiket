import { createRouter, createWebHistory } from "vue-router";

import pelangganRoutes from "./pelanggan";
import adminRoutes from "./admin";

const routes = [
    { path: "/", redirect: "/login" },

    ...pelangganRoutes,
    ...adminRoutes,

    // fallback jika URL tidak ditemukan
    { path: "/:catchAll(.*)", redirect: "/login" },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

// Middleware Global Router
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem("auth_token");
    const user = JSON.parse(localStorage.getItem("auth_user") || "null");

    // Jika route butuh login tapi tidak ada token → redirect ke login
    if (to.meta.requiresAuth && !token) {
        return next("/login");
    }

    // Jika butuh role tertentu
    if (to.meta.role && (!user || user.role !== to.meta.role)) {
        return next(
            user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/login"
        );
    }

    next();
});

export default router;
