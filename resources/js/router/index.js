/**
 * Main Router Configuration
 * Handles all application routing with strict authentication and authorization
 */

import { createRouter, createWebHistory } from "vue-router";
import Login from "../pages/login.vue";
import Register from "../pages/register.vue";
import passengerRoutes from "./pelanggan";
import adminRoutes from "./admin";
import { requireGuest } from './middleware/auth';
import authService from '../services/authService';

/**
 * Public Routes
 * Accessible without authentication
 */
const publicRoutes = [
    {
        path: "/",
        redirect: "/login"
    },
    {
        path: "/login",
        name: "login",
        component: Login,
        meta: { 
            requiresAuth: false,
            requiresGuest: true,
            title: "Login"
        },
        beforeEnter: requireGuest
    },
    {
        path: "/register",
        name: "register",
        component: Register,
        meta: { 
            requiresAuth: false,
            requiresGuest: true,
            title: "Register"
        },
        beforeEnter: requireGuest
    }
];

/**
 * Combine all routes
 */
const routes = [
    ...publicRoutes,
    ...passengerRoutes,
    ...adminRoutes,
    
    // 404 Catch-all route - must be last
    {
        path: "/:pathMatch(.*)*",
        name: "not-found",
        redirect: (to) => {
            // Redirect based on authentication status
            if (authService.isAuthenticated()) {
                const role = authService.getRole();
                return role === 'admin' ? '/admin/dashboard' : '/dashboard';
            }
            return '/login';
        }
    }
];

/**
 * Create Router Instance
 */
const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        // Scroll to top on route change, or restore saved position
        if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0 };
        }
    }
});

/**
 * Global Navigation Guard
 * Handles authentication and authorization for all routes
 */
router.beforeEach((to, from, next) => {
    // Update page title
    if (to.meta.title) {
        document.title = `${to.meta.title} - Aplikasi Pemesanan Tiket`;
    } else {
        document.title = "Aplikasi Pemesanan Tiket";
    }

    // Check if route requires authentication
    if (to.meta.requiresAuth) {
        if (!authService.isAuthenticated()) {
            // Not authenticated - clear storage and redirect to login
            console.warn('Authentication required - redirecting to login');
            authService.clearAuthData();
            next({
                path: '/login',
                query: { redirect: to.fullPath }
            });
            return;
        }

        // Check role-based access
        const userRole = authService.getRole();
        if (to.meta.role && to.meta.role !== userRole) {
            console.warn(`Access denied - Required role: ${to.meta.role}, User role: ${userRole}`);
            
            // Redirect to appropriate dashboard based on actual role
            if (userRole === 'admin') {
                next('/admin/dashboard');
            } else if (userRole === 'penumpang') {
                next('/dashboard');
            } else {
                // Unknown role - clear and redirect to login
                authService.clearAuthData();
                next('/login');
            }
            return;
        }
    }

    // Proceed to route
    next();
});

/**
 * Global After Hook
 * Runs after navigation is confirmed
 */
router.afterEach((to, from) => {
    // Log navigation for debugging (remove in production)
    if (process.env.NODE_ENV === 'development') {
        console.log(`Navigated from ${from.path} to ${to.path}`);
    }
});

/**
 * Error Handler
 * Catches navigation errors
 */
router.onError((error) => {
    console.error('Router error:', error);
    
    // Handle specific error types
    if (error.message.includes('Failed to fetch dynamically imported module')) {
        // Chunk loading error - reload the page
        window.location.reload();
    }
});

export default router;

