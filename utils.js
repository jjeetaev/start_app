// Utility functions for the Smart Parking app

const Utils = {
    // Format phone number to Kyrgyzstan format
    formatPhone(phone) {
        // Remove all non-digits
        const digits = phone.replace(/\D/g, '');
        
        // Format as +996 XXX XXX XXX
        if (digits.length === 0) return '';
        if (digits.length <= 3) return `+${digits}`;
        if (digits.length <= 6) return `+${digits.slice(0, 3)} ${digits.slice(3)}`;
        if (digits.length <= 9) return `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
        return `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9, 12)}`;
    },

    // Validate Kyrgyzstan phone number
    validatePhone(phone) {
        const digits = phone.replace(/\D/g, '');
        return digits.length === 12 && digits.startsWith('996');
    },

    // Format time duration
    formatDuration(hours) {
        if (hours === 1) return '1 час';
        if (hours >= 2 && hours <= 4) return `${hours} часа`;
        return `${hours} часов`;
    },

    // Format price
    formatPrice(amount) {
        return `${amount} сом`;
    },

    // Format date and time
    formatDateTime(date) {
        const options = {
            day: 'numeric',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(date).toLocaleDateString('ru-RU', options);
    },

    // Format time only
    formatTime(date) {
        const options = {
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(date).toLocaleTimeString('ru-RU', options);
    },

    // Calculate end time
    calculateEndTime(startTime, hours) {
        const end = new Date(startTime);
        end.setHours(end.getHours() + hours);
        return end;
    },

    // Format timer (MM:SS)
    formatTimer(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    },

    // Generate random ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },

    // Save to localStorage
    saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },

    // Load from localStorage
    loadFromStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Storage error:', e);
            return null;
        }
    },

    // Remove from localStorage
    removeFromStorage(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Format card number
    formatCardNumber(value) {
        const digits = value.replace(/\D/g, '');
        const groups = digits.match(/.{1,4}/g) || [];
        return groups.join(' ').substr(0, 19);
    },

    // Format card expiry
    formatCardExpiry(value) {
        const digits = value.replace(/\D/g, '');
        if (digits.length >= 2) {
            return digits.substr(0, 2) + '/' + digits.substr(2, 2);
        }
        return digits;
    },

    // Validate card number (basic Luhn algorithm)
    validateCardNumber(cardNumber) {
        const digits = cardNumber.replace(/\D/g, '');
        if (digits.length < 13 || digits.length > 19) return false;
        
        let sum = 0;
        let isEven = false;
        
        for (let i = digits.length - 1; i >= 0; i--) {
            let digit = parseInt(digits[i]);
            
            if (isEven) {
                digit *= 2;
                if (digit > 9) digit -= 9;
            }
            
            sum += digit;
            isEven = !isEven;
        }
        
        return sum % 10 === 0;
    },

    // Validate card expiry
    validateCardExpiry(expiry) {
        const parts = expiry.split('/');
        if (parts.length !== 2) return false;
        
        const month = parseInt(parts[0]);
        const year = parseInt('20' + parts[1]);
        
        if (month < 1 || month > 12) return false;
        
        const now = new Date();
        const expDate = new Date(year, month - 1);
        
        return expDate > now;
    },

    // Validate CVV
    validateCVV(cvv) {
        return /^\d{3,4}$/.test(cvv);
    }
};

// Make Utils available globally
window.Utils = Utils;
