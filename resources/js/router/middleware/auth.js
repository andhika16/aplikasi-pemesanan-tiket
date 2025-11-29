/**
 * Authentication Middleware
 * Checks if user is authenticated
 */

import authService from '../../services/authService';

export function requireAuth(to, from, next) {
    if (!authService.isAuthenticated()) {
        // Clear any stale data
        authService.clearAuthData();
        
        // Redirect to login
        next({
            path: '/login',
            query: { redirect: to.fullPath } // Save intended destination
        });
    } else {
        next();
    }
}

/**
 * Guest Middleware
 * Redirects authenticated users away from guest-only pages
 */
export function requireGuest(to, from, next) {
    if (authService.isAuthenticated()) {
        const role = authService.getRole();
        
        // Redirect based on role
        if (role === 'admin') {
            next('/admin/dashboard');
        } else if (role === 'penumpang') {
            next('/dashboard');
        } else {
            // Unknown role, allow access
            next();
        }
    } else {
        next();
    }
}

