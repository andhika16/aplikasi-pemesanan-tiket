/**
 * Order Service
 * Handles all order-related operations
 */

import api from './api';

class OrderService {
    /**
     * Get all orders for current user
     * @returns {Promise<Array>} List of orders
     */
    async getOrders() {
        const response = await api.get('/orders');
        return response.data;
    }

    /**
     * Get all orders (admin only)
     * @returns {Promise<Array>} List of all orders
     */
    async getAllOrders() {
        const response = await api.get('/admin/orders');
        return response.data;
    }

    /**
     * Get single order by ID
     * @param {number} orderId - Order ID
     * @returns {Promise<Object>} Order data
     */
    async getOrder(orderId) {
        const response = await api.get(`/orders/${orderId}`);
        return response.data;
    }

    /**
     * Create new order
     * @param {Object} orderData - { travel_schedule_id, jumlah_tiket }
     * @returns {Promise<Object>} Created order
     */
    async createOrder(orderData) {
        const response = await api.post('/orders', orderData);
        return response.data;
    }

    /**
     * Update existing order
     * @param {number} orderId - Order ID
     * @param {Object} updateData - { travel_schedule_id }
     * @returns {Promise<Object>} Updated order
     */
    async updateOrder(orderId, updateData) {
        const response = await api.put(`/orders/${orderId}`, updateData);
        return response.data;
    }

    /**
     * Delete order
     * @param {number} orderId - Order ID
     * @returns {Promise<Object>} Deletion confirmation
     */
    async deleteOrder(orderId) {
        const response = await api.delete(`/orders/${orderId}`);
        return response.data;
    }

    /**
     * Get order invoice
     * @param {number} orderId - Order ID
     * @returns {Promise<Object>} Invoice data
     */
    async getInvoice(orderId) {
        const response = await api.get(`/orders/${orderId}/invoice`);
        return response.data;
    }

    /**
     * Submit payment for order
     * @param {number} orderId - Order ID
     * @param {FormData} paymentData - Payment data including file
     * @returns {Promise<Object>} Payment confirmation
     */
    async submitPayment(orderId, paymentData) {
        const response = await api.post(`/orders/${orderId}/payment`, paymentData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
}

// Export singleton instance
export default new OrderService();
