/**
 * Admin Service
 * Handles admin-specific operations
 */

import api from './api';

class AdminService {
    /**
     * Get admin statistics for dashboard
     * @returns {Promise<Object>} Statistics data
     */
    async getStats() {
        const response = await api.get('/admin/stats');
        return response.data;
    }

    /**
     * Get all users (admin only)
     * @returns {Promise<Array>} List of users
     */
    async getUsers() {
        const response = await api.get('/admin/users');
        return response.data;
    }

    /**
     * Get user by ID
     * @param {number} userId - User ID
     * @returns {Promise<Object>} User data
     */
    async getUser(userId) {
        const response = await api.get(`/admin/users/${userId}`);
        return response.data;
    }

    /**
     * Update user role
     * @param {number} userId - User ID
     * @param {string} role - New role (admin/penumpang)
     * @returns {Promise<Object>} Updated user
     */
    async updateUserRole(userId, role) {
        const response = await api.put(`/admin/users/${userId}/role`, { role });
        return response.data;
    }

    /**
     * Delete user
     * @param {number} userId - User ID
     * @returns {Promise<Object>} Deletion confirmation
     */
    async deleteUser(userId) {
        const response = await api.delete(`/admin/users/${userId}`);
        return response.data;
    }

    /**
     * Get all orders (admin)
     * @returns {Promise<Array>} List of all orders
     */
    async getAllOrders() {
        const response = await api.get('/admin/orders');
        return response.data;
    }

    /**
     * Confirm payment
     * @param {number} paymentId - Payment ID
     * @returns {Promise<Object>} Confirmation result
     */
    async confirmPayment(paymentId) {
        const response = await api.post(`/admin/payments/confirm/${paymentId}`);
        return response.data;
    }

    /**
     * Get all schedules (admin)
     * @returns {Promise<Array>} List of schedules
     */
    async getSchedules() {
        const response = await api.get('/admin/schedules');
        return response.data;
    }

    /**
     * Create new schedule
     * @param {Object} scheduleData - Schedule data
     * @returns {Promise<Object>} Created schedule
     */
    async createSchedule(scheduleData) {
        const response = await api.post('/admin/schedules', scheduleData);
        return response.data;
    }

    /**
     * Update schedule
     * @param {number} scheduleId - Schedule ID
     * @param {Object} updateData - Updated schedule data
     * @returns {Promise<Object>} Updated schedule
     */
    async updateSchedule(scheduleId, updateData) {
        const response = await api.put(`/admin/schedules/${scheduleId}`, updateData);
        return response.data;
    }

    /**
     * Delete schedule
     * @param {number} scheduleId - Schedule ID
     * @returns {Promise<Object>} Deletion confirmation
     */
    async deleteSchedule(scheduleId) {
        const response = await api.delete(`/admin/schedules/${scheduleId}`);
        return response.data;
    }
}

// Export singleton instance
export default new AdminService();
