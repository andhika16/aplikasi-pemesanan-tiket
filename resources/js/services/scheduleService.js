/**
 * Schedule Service
 * Handles all travel schedule-related operations
 */

import api from './api';

class ScheduleService {
    /**
     * Get all travel schedules
     * @param {Object} filters - Optional filters { tujuan, tanggal }
     * @returns {Promise<Array>} List of schedules
     */
    async getSchedules(filters = {}) {
        const params = new URLSearchParams();
        
        if (filters.tujuan) {
            params.append('tujuan', filters.tujuan);
        }
        if (filters.tanggal) {
            params.append('tanggal', filters.tanggal);
        }

        const queryString = params.toString();
        const url = queryString ? `/schedules?${queryString}` : '/schedules';
        
        const response = await api.get(url);
        return response.data;
    }

    /**
     * Get single schedule by ID
     * @param {number} scheduleId - Schedule ID
     * @returns {Promise<Object>} Schedule data
     */
    async getSchedule(scheduleId) {
        const response = await api.get(`/schedules/${scheduleId}`);
        return response.data;
    }

    /**
     * Create new schedule (admin only)
     * @param {Object} scheduleData - Schedule data
     * @returns {Promise<Object>} Created schedule
     */
    async createSchedule(scheduleData) {
        const response = await api.post('/admin/schedules', scheduleData);
        return response.data;
    }

    /**
     * Update schedule (admin only)
     * @param {number} scheduleId - Schedule ID
     * @param {Object} updateData - Updated schedule data
     * @returns {Promise<Object>} Updated schedule
     */
    async updateSchedule(scheduleId, updateData) {
        const response = await api.put(`/admin/schedules/${scheduleId}`, updateData);
        return response.data;
    }

    /**
     * Delete schedule (admin only)
     * @param {number} scheduleId - Schedule ID
     * @returns {Promise<Object>} Deletion confirmation
     */
    async deleteSchedule(scheduleId) {
        const response = await api.delete(`/admin/schedules/${scheduleId}`);
        return response.data;
    }

    /**
     * Get available schedules (with kuota > 0)
     * @returns {Promise<Array>} List of available schedules
     */
    async getAvailableSchedules() {
        const response = await api.get('/schedules?available=true');
        return response.data;
    }
}

// Export singleton instance
export default new ScheduleService();
