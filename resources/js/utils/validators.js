/**
 * Validation Utilities
 * Centralized validation functions for form inputs
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export function validateEmail(email) {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @param {number} minLength - Minimum length (default: 6)
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validatePassword(password, minLength = 6) {
    const errors = [];
    
    if (!password) {
        errors.push('Password wajib diisi');
        return { valid: false, errors };
    }
    
    if (password.length < minLength) {
        errors.push(`Password minimal ${minLength} karakter`);
    }
    
    return {
        valid: errors.length === 0,
        errors,
    };
}

/**
 * Validate required field
 * @param {any} value - Value to validate
 * @param {string} fieldName - Field name for error message
 * @returns {Object} { valid: boolean, error: string }
 */
export function validateRequired(value, fieldName = 'Field') {
    const isEmpty = value === null || 
                   value === undefined || 
                   value === '' || 
                   (Array.isArray(value) && value.length === 0);
    
    return {
        valid: !isEmpty,
        error: isEmpty ? `${fieldName} wajib diisi` : null,
    };
}

/**
 * Validate phone number (Indonesian format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid
 */
export function validatePhone(phone) {
    if (!phone) return false;
    // Indonesian phone: starts with 08 or +62, 10-13 digits
    const phoneRegex = /^(\+62|62|0)[0-9]{9,12}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

/**
 * Validate number range
 * @param {number} value - Value to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {Object} { valid: boolean, error: string }
 */
export function validateRange(value, min, max) {
    const num = Number(value);
    
    if (isNaN(num)) {
        return { valid: false, error: 'Harus berupa angka' };
    }
    
    if (num < min) {
        return { valid: false, error: `Nilai minimal ${min}` };
    }
    
    if (num > max) {
        return { valid: false, error: `Nilai maksimal ${max}` };
    }
    
    return { valid: true, error: null };
}

/**
 * Validate file upload
 * @param {File} file - File to validate
 * @param {Object} options - { maxSize, allowedTypes }
 * @returns {Object} { valid: boolean, error: string }
 */
export function validateFile(file, options = {}) {
    const {
        maxSize = 2 * 1024 * 1024, // 2MB default
        allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
    } = options;
    
    if (!file) {
        return { valid: false, error: 'File wajib dipilih' };
    }
    
    if (file.size > maxSize) {
        const maxSizeMB = maxSize / (1024 * 1024);
        return { valid: false, error: `Ukuran file maksimal ${maxSizeMB}MB` };
    }
    
    if (!allowedTypes.includes(file.type)) {
        return { valid: false, error: 'Tipe file tidak diizinkan' };
    }
    
    return { valid: true, error: null };
}

/**
 * Validate date (not in the past)
 * @param {string|Date} date - Date to validate
 * @param {boolean} allowToday - Allow today's date
 * @returns {Object} { valid: boolean, error: string }
 */
export function validateFutureDate(date, allowToday = true) {
    if (!date) {
        return { valid: false, error: 'Tanggal wajib dipilih' };
    }
    
    const inputDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (allowToday) {
        if (inputDate < today) {
            return { valid: false, error: 'Tanggal tidak boleh di masa lalu' };
        }
    } else {
        if (inputDate <= today) {
            return { valid: false, error: 'Tanggal harus di masa depan' };
        }
    }
    
    return { valid: true, error: null };
}

/**
 * Validate form with multiple fields
 * @param {Object} formData - Form data object
 * @param {Object} rules - Validation rules
 * @returns {Object} { valid: boolean, errors: Object }
 */
export function validateForm(formData, rules) {
    const errors = {};
    let isValid = true;
    
    Object.keys(rules).forEach(field => {
        const rule = rules[field];
        const value = formData[field];
        
        // Required validation
        if (rule.required) {
            const result = validateRequired(value, rule.label || field);
            if (!result.valid) {
                errors[field] = result.error;
                isValid = false;
                return;
            }
        }
        
        // Skip other validations if value is empty and not required
        if (!value && !rule.required) return;
        
        // Email validation
        if (rule.email && !validateEmail(value)) {
            errors[field] = 'Format email tidak valid';
            isValid = false;
        }
        
        // Min length validation
        if (rule.minLength && value.length < rule.minLength) {
            errors[field] = `Minimal ${rule.minLength} karakter`;
            isValid = false;
        }
        
        // Max length validation
        if (rule.maxLength && value.length > rule.maxLength) {
            errors[field] = `Maksimal ${rule.maxLength} karakter`;
            isValid = false;
        }
        
        // Custom validation
        if (rule.custom && typeof rule.custom === 'function') {
            const result = rule.custom(value);
            if (!result.valid) {
                errors[field] = result.error;
                isValid = false;
            }
        }
    });
    
    return { valid: isValid, errors };
}
