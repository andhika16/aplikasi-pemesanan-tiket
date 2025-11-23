import { createRouter, createWebHistory } from "vue-router";
import login from "../pages/login.vue";
import register from "../pages/register.vue";
import pelangganRoutes from "./pelanggan";
import adminRoutes from "./admin";

const routes = [
    { path: "/", redirect: "/login" },
    { path: "/login", component: login, meta: { requiresAuth: false } },
    { path: "/register", component: register, meta: { requiresAuth: false } },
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

export default router;
