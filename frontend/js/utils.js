/**
 * Utility Functions Module
 * Common utility functions for the health monitoring dashboard
 */

const Utils = {
    /**
     * Format file size to human-readable format
     * @param {number} bytes - Size in bytes
     * @returns {string} Formatted size string
     */
    formatFileSize: (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    },

    /**
     * Format timestamp to readable format
     * @param {string|Date} timestamp - ISO timestamp or Date object
     * @returns {string} Formatted time string
     */
    formatTime: (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    },

    /**
     * Format date to readable format
     * @param {string|Date} timestamp - ISO timestamp or Date object
     * @returns {string} Formatted date string
     */
    formatDate: (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString([], { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    },

    /**
     * Smooth transition for number updates
     * @param {HTMLElement} element - DOM element to update
     * @param {number} start - Starting value
     * @param {number} end - Ending value
     * @param {number} duration - Animation duration in ms
     * @param {function} callback - Optional callback to format the value
     */
    animateValue: (element, start, end, duration = 800, callback) => {
        const range = end - start;
        const increment = end > start ? 1 : -1;
        let current = start;
        const stepTime = Math.abs(Math.floor(duration / range));

        const timer = setInterval(() => {
            current += increment;
            element.textContent = callback ? callback(current) : current;
            if (current === end) clearInterval(timer);
        }, stepTime);
    },

    /**
     * Debounce function
     * @param {function} func - Function to debounce
     * @param {number} delay - Delay in milliseconds
     * @returns {function} Debounced function
     */
    debounce: (func, delay) => {
        let timeoutId;
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    },

    /**
     * Throttle function
     * @param {function} func - Function to throttle
     * @param {number} limit - Limit in milliseconds
     * @returns {function} Throttled function
     */
    throttle: (func, limit) => {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * Generate random color
     * @returns {string} Random color in hex format
     */
    getRandomColor: () => {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8'];
        return colors[Math.floor(Math.random() * colors.length)];
    },

    /**
     * Get color based on status
     * @param {string} status - Status type
     * @returns {string} Color hex code
     */
    getStatusColor: (status) => {
        const statusColors = {
            'excellent': '#10B981',
            'good': '#FFD93D',
            'fair': '#F59E0B',
            'warning': '#EF4444',
            'normal': '#10B981',
            'elevated': '#F59E0B',
            'high': '#EF4444',
            'critical': '#DC2626'
        };
        return statusColors[status] || '#6B8A8A';
    },

    /**
     * Check if value is within range
     * @param {number} value - Value to check
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {boolean} True if value is within range
     */
    isInRange: (value, min, max) => {
        return value >= min && value <= max;
    },

    /**
     * Calculate percentage change
     * @param {number} oldValue - Old value
     * @param {number} newValue - New value
     * @returns {number} Percentage change
     */
    calculatePercentageChange: (oldValue, newValue) => {
        if (oldValue === 0) return 100;
        return ((newValue - oldValue) / oldValue) * 100;
    },

    /**
     * Calculate average of array
     * @param {array} arr - Array of numbers
     * @returns {number} Average value
     */
    calculateAverage: (arr) => {
        if (arr.length === 0) return 0;
        return arr.reduce((a, b) => a + b, 0) / arr.length;
    },

    /**
     * Sanitize HTML string (basic protection against XSS)
     * @param {string} str - String to sanitize
     * @returns {string} Sanitized string
     */
    sanitizeHTML: (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    /**
     * Copy text to clipboard
     * @param {string} text - Text to copy
     * @returns {Promise} Promise that resolves when copy is complete
     */
    copyToClipboard: (text) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        } else {
            return new Promise((resolve, reject) => {
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                try {
                    document.execCommand('copy');
                    resolve();
                } catch (e) {
                    reject(e);
                }
                document.body.removeChild(textarea);
            });
        }
    },

    /**
     * Show toast notification
     * @param {string} message - Message to display
     * @param {string} type - Type: 'success', 'error', 'info', 'warning'
     * @param {number} duration - Duration in milliseconds
     */
    showToast: (message, type = 'info', duration = 3000) => {
        // Create toast element if doesn't exist
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                display: flex;
                flex-direction: column;
                gap: 10px;
            `;
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        const colors = {
            'success': '#10B981',
            'error': '#EF4444',
            'info': '#3B82F6',
            'warning': '#F59E0B'
        };

        toast.style.cssText = `
            background-color: ${colors[type] || colors['info'}};
            color: white;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            font-weight: 500;
            animation: slideInRight 0.3s ease-out;
        `;
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },

    /**
     * Get system performance metrics
     * @returns {object} Performance metrics
     */
    getPerformanceMetrics: () => {
        const perfData = performance.getEntriesByType('navigation')[0] || {};
        return {
            pageLoadTime: perfData.loadEventEnd ? perfData.loadEventEnd - perfData.fetchStart : 0,
            domContentLoaded: perfData.domContentLoadedEventEnd ? perfData.domContentLoadedEventEnd - perfData.fetchStart : 0,
            memoryUsage: performance.memory ? {
                usedJSHeapSize: (performance.memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB',
                totalJSHeapSize: (performance.memory.totalJSHeapSize / 1048576).toFixed(2) + ' MB'
            } : null
        };
    },

    /**
     * Validate email address
     * @param {string} email - Email to validate
     * @returns {boolean} True if valid email
     */
    isValidEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Validate phone number
     * @param {string} phone - Phone to validate
     * @returns {boolean} True if valid phone
     */
    isValidPhone: (phone) => {
        const phoneRegex = /^\d{10,}$/;
        return phoneRegex.test(phone.replace(/\D/g, ''));
    },

    /**
     * Sleep promise for async operations
     * @param {number} ms - Milliseconds to sleep
     * @returns {Promise} Promise that resolves after delay
     */
    sleep: (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * Parse query string parameters
     * @param {string} query - Query string
     * @returns {object} Parsed parameters
     */
    parseQueryString: (query) => {
        const params = new URLSearchParams(query || window.location.search);
        const result = {};
        for (let [key, value] of params) {
            result[key] = value;
        }
        return result;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
