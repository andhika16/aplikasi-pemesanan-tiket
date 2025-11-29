/**
 * Formatting Utilities
 * Centralized formatting functions for consistent display
 */

/**
 * Format date to Indonesian locale
 * @param {string|Date} date - Date to format
 * @param {Object} options - Intl.DateTimeFormat options
 * @returns {string} Formatted date
 */
export function formatDate(date, options = {}) {
    if (!date) return '-';
    
    const defaultOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    };

    const formatOptions = { ...defaultOptions, ...options };
    
    try {
        return new Date(date).toLocaleDateString('id-ID', formatOptions);
    } catch (error) {
        console.error('Date formatting error:', error);
        return String(date);
    }
}

/**
 * Format date to short format (DD/MM/YYYY)
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date
 */
export function formatDateShort(date) {
    if (!date) return '-';
    
    try {
        return new Date(date).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    } catch (error) {
        console.error('Date formatting error:', error);
        return String(date);
    }
}

/**
 * Format time (HH:MM)
 * @param {string} time - Time to format
 * @returns {string} Formatted time
 */
export function formatTime(time) {
    if (!time) return '-';
    
    // If already in HH:MM format, return as is
    if (/^\d{2}:\d{2}$/.test(time)) {
        return time;
    }
    
    try {
        const date = new Date(`2000-01-01 ${time}`);
        return date.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        });
    } catch (error) {
        console.error('Time formatting error:', error);
        return String(time);
    }
}

/**
 * Format currency to Indonesian Rupiah
 * @param {number} amount - Amount to format
 * @param {boolean} includeSymbol - Include Rp symbol
 * @returns {string} Formatted currency
 */
export function formatCurrency(amount, includeSymbol = true) {
    if (amount === null || amount === undefined) return includeSymbol ? 'Rp 0' : '0';
    
    const formatted = Number(amount).toLocaleString('id-ID');
    return includeSymbol ? `Rp ${formatted}` : formatted;
}

/**
 * Format number with thousand separators
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export function formatNumber(num) {
    if (num === null || num === undefined) return '0';
    return Number(num).toLocaleString('id-ID');
}

/**
 * Format file size to human readable format
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
export function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @param {string} suffix - Suffix to add (default: '...')
 * @returns {string} Truncated text
 */
export function truncateText(text, maxLength, suffix = '...') {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + suffix;
}

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Format status text with proper casing
 * @param {string} status - Status to format
 * @returns {string} Formatted status
 */
export function formatStatus(status) {
    if (!status) return '-';
    
    const statusMap = {
        'pending': 'Pending',
        'lunas': 'Lunas',
        'menunggu_konfirmasi': 'Menunggu Konfirmasi',
        'completed': 'Selesai',
        'cancelled': 'Dibatalkan',
        'berhasil': 'Berhasil',
        'gagal': 'Gagal',
    };
    
    return statusMap[status] || capitalize(status);
}
