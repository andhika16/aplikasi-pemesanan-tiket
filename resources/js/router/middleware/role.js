/**
 * Role-based Authorization Middleware
 * Checks if user has the required role to access a route
 */

import authService from '../../services/authService';

/**
 * Admin Role Guard
 * Only allows users with 'admin' role
 */
export function requireAdmin(to, from, next) {
    if (!authService.isAuthenticated()) {
        // Not authenticated - redirect to login
        authService.clearAuthData();
        next({
            path: '/login',
            query: { redirect: to.fullPath }
        });
        return;
    }
    
    if (!authService.isAdmin()) {
        // Not an admin - redirect to appropriate dashboard
        console.warn('Access denied: Admin role required');
        
        if (authService.isPassenger()) {
            next('/dashboard');
        } else {
            authService.clearAuthData();
            next('/login');
        }
        return;
    }
    
    next();
}

/**
 * Passenger Role Guard
 * Only allows users with 'penumpang' role
 */
export function requirePassenger(to, from, next) {
    if (!authService.isAuthenticated()) {
        // Not authenticated - redirect to login
        authService.clearAuthData();
        next({
            path: '/login',
            query: { redirect: to.fullPath }
        });
        return;
    }
    
    if (!authService.isPassenger()) {
        // Not a passenger - redirect to appropriate dashboard
        console.warn('Access denied: Passenger role required');
        
        if (authService.isAdmin()) {
            next('/admin/dashboard');
        } else {
            authService.clearAuthData();
            next('/login');
        }
        return;
    }
    
    next();
}

/**
 * Generic Role Checker
 * Checks if user has one of the allowed roles
 */
export function requireRole(allowedRoles) {
    return (to, from, next) => {
        if (!authService.isAuthenticated()) {
            authService.clearAuthData();
            next({
                path: '/login',
                query: { redirect: to.fullPath }
            });
            return;
        }
        
        const role = authService.getRole();
        
        if (!allowedRoles.includes(role)) {
            console.warn(`Access denied: Required roles: ${allowedRoles.join(', ')}`);
            
            // Redirect to appropriate dashboard
            if (authService.isAdmin()) {
                next('/admin/dashboard');
            } else if (authService.isPassenger()) {
                next('/dashboard');
            } else {
                authService.clearAuthData();
                next('/login');
            }
            return;
        }
        
        next();
    };
}

