/**
 * Authentication Service
 * Handles all authentication-related operations
 */

import api from './api';

class AuthService {
    /**
     * Login user
     * @param {Object} credentials - { email, password }
     * @returns {Promise<Object>} User data and token
     */
    async login(credentials) {
        const response = await api.post('/login', credentials);
        const { token, user, role } = response.data;

        // Store authentication data
        this.setAuthData(token, user, role);

        return response.data;
    }

    /**
     * Register new user
     * @param {Object} userData - { name, email, password, role }
     * @returns {Promise<Object>} User data
     */
    async register(userData) {
        const response = await api.post('/register', userData);
        return response.data;
    }

    /**
     * Logout current user
     * @returns {Promise<void>}
     */
    async logout() {
        try {
            await api.post('/logout');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            this.clearAuthData();
        }
    }

    /**
     * Get current authenticated user
     * @returns {Promise<Object>} User data
     */
    async getCurrentUser() {
        const response = await api.get('/me');
        return response.data;
    }

    /**
     * Get admin dashboard statistics
     * @returns {Promise<Object>} Statistics data
     */
    async getStats() {
        const response = await api.get('/admin/stats');
        return response.data;
    }

    /**
     * Set authentication data in localStorage
     * @param {string} token - Authentication token
     * @param {Object} user - User object
     * @param {string} role - User role
     */
    setAuthData(token, user, role) {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('auth_user', JSON.stringify(user));
        localStorage.setItem('user_role', role);
    }

    /**
     * Clear authentication data from localStorage
     */
    clearAuthData() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        localStorage.removeItem('user_role');
        // Clean up legacy token storage
        localStorage.removeItem('admin_token');
        localStorage.removeItem('role');
    }

    /**
     * Get authentication token
     * @returns {string|null} Token or null
     */
    getToken() {
        return localStorage.getItem('auth_token');
    }

    /**
     * Get user role
     * @returns {string|null} Role or null
     */
    getRole() {
        return localStorage.getItem('user_role');
    }

    /**
     * Get stored user data
     * @returns {Object|null} User object or null
     */
    getUser() {
        const userStr = localStorage.getItem('auth_user');
        return userStr ? JSON.parse(userStr) : null;
    }

    /**
     * Check if user is authenticated
     * @returns {boolean} True if authenticated
     */
    isAuthenticated() {
        return !!this.getToken();
    }

    /**
     * Check if user has specific role
     * @param {string} role - Role to check
     * @returns {boolean} True if user has role
     */
    hasRole(role) {
        return this.getRole() === role;
    }

    /**
     * Check if user is admin
     * @returns {boolean} True if admin
     */
    isAdmin() {
        return this.hasRole('admin');
    }

    /**
     * Check if user is passenger
     * @returns {boolean} True if passenger
     */
    isPassenger() {
        return this.hasRole('penumpang');
    }
}

// Export singleton instance
export default new AuthService();
