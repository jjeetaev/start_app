// Notification system for Smart Parking app

const Notifications = {
    container: null,

    init() {
        this.container = document.getElementById('toast-container');
    },

    // Show toast notification
    show(message, type = 'info', duration = 3000) {
        if (!this.container) this.init();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        this.container.appendChild(toast);

        // Auto remove after duration
        setTimeout(() => {
            toast.style.animation = 'toastSlide 0.3s reverse';
            setTimeout(() => {
                if (toast.parentNode) {
                    this.container.removeChild(toast);
                }
            }, 300);
        }, duration);
    },

    success(message, duration) {
        this.show(message, 'success', duration);
    },

    error(message, duration) {
        this.show(message, 'error', duration);
    },

    warning(message, duration) {
        this.show(message, 'warning', duration);
    },

    info(message, duration) {
        this.show(message, 'info', duration);
    },

    // Request notification permission
    async requestPermission() {
        if (!('Notification' in window)) {
            console.log('This browser does not support notifications');
            return false;
        }

        if (Notification.permission === 'granted') {
            return true;
        }

        if (Notification.permission !== 'denied') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }

        return false;
    },

    // Send push notification
    async sendPush(title, options = {}) {
        const hasPermission = await this.requestPermission();

        if (hasPermission) {
            new Notification(title, {
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%236366f1"/><text x="50" y="70" font-size="60" text-anchor="middle" fill="white">P</text></svg>',
                badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%236366f1"/><text x="50" y="70" font-size="60" text-anchor="middle" fill="white">P</text></svg>',
                ...options
            });
        }
    },

    // Notify about parking status
    notifyParkingStart(parkingName, spot) {
        this.success(`Парковка забронирована: ${parkingName}, место ${spot}`);
        this.sendPush('Парковка активна', {
            body: `${parkingName}, место ${spot}`,
            tag: 'parking-active'
        });
    },

    notifyParkingExpiring(minutes) {
        this.warning(`Парковка заканчивается через ${minutes} минут`);
        this.sendPush('Парковка заканчивается', {
            body: `Осталось ${minutes} минут`,
            tag: 'parking-expiring',
            requireInteraction: true
        });
    },

    notifyParkingEnded() {
        this.info('Время парковки истекло');
        this.sendPush('Парковка завершена', {
            body: 'Время парковки истекло',
            tag: 'parking-ended',
            requireInteraction: true
        });
    },

    notifyPaymentSuccess(amount) {
        this.success(`Оплата ${amount} прошла успешно`);
    },

    notifyPaymentFailed() {
        this.error('Ошибка оплаты. Попробуйте снова');
    }
};

// Make Notifications available globally
window.Notifications = Notifications;
