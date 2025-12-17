// Authentication module for Smart Parking app

const Auth = {
    currentUser: null,
    currentPhone: null,

    init() {
        // Check if user is already logged in
        const savedUser = Utils.loadFromStorage('smartparking_user');
        if (savedUser) {
            this.currentUser = savedUser;
            this.currentPhone = savedUser.phone;
        }

        this.setupEventListeners();
    },

    setupEventListeners() {
        // Phone input formatting
        const phoneInput = document.getElementById('phone-input');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                e.target.value = Utils.formatPhone(e.target.value);
            });

            phoneInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    document.getElementById('send-code-btn').click();
                }
            });
        }

        // Send code button
        const sendCodeBtn = document.getElementById('send-code-btn');
        if (sendCodeBtn) {
            sendCodeBtn.addEventListener('click', () => this.sendVerificationCode());
        }

        // Verify code button
        const verifyCodeBtn = document.getElementById('verify-code-btn');
        if (verifyCodeBtn) {
            verifyCodeBtn.addEventListener('click', () => this.verifyCode());
        }

        // Code input
        const codeInput = document.getElementById('code-input');
        if (codeInput) {
            codeInput.addEventListener('input', (e) => {
                // Only allow digits
                e.target.value = e.target.value.replace(/\D/g, '');
            });

            codeInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    document.getElementById('verify-code-btn').click();
                }
            });
        }

        // Resend code button
        const resendCodeBtn = document.getElementById('resend-code-btn');
        if (resendCodeBtn) {
            resendCodeBtn.addEventListener('click', () => this.resendCode());
        }

        // Back button on verify screen
        const verifyBackBtn = document.getElementById('verify-back-btn');
        if (verifyBackBtn) {
            verifyBackBtn.addEventListener('click', () => {
                window.App.navigateTo('login');
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    },

    sendVerificationCode() {
        const phoneInput = document.getElementById('phone-input');
        const phone = phoneInput.value;

        // Validate phone number
        if (!Utils.validatePhone(phone)) {
            Notifications.error('Введите корректный номер телефона');
            return;
        }

        // Show loading
        window.App.showLoading();

        // Simulate API call
        setTimeout(() => {
            window.App.hideLoading();

            // Save phone for verification
            this.currentPhone = phone;

            // Show verification screen
            document.getElementById('verify-phone').textContent = phone;
            window.App.navigateTo('verify');

            Notifications.success('Код отправлен на ваш номер');
        }, 1000);
    },

    verifyCode() {
        const codeInput = document.getElementById('code-input');
        const code = codeInput.value;

        // Validate code
        if (code.length !== 4) {
            Notifications.error('Введите 4-значный код');
            return;
        }

        // Show loading
        window.App.showLoading();

        // Simulate API call
        setTimeout(() => {
            window.App.hideLoading();

            // For demo, accept code 1234
            if (code === '1234') {
                this.loginSuccess();
            } else {
                Notifications.error('Неверный код. Попробуйте снова');
                codeInput.value = '';
            }
        }, 1000);
    },

    resendCode() {
        Notifications.info('Код отправлен повторно');

        // In real app, this would trigger another SMS
        setTimeout(() => {
            Notifications.success('Новый код отправлен');
        }, 1000);
    },

    loginSuccess() {
        // Create user object
        const user = {
            phone: this.currentPhone,
            loginDate: new Date().toISOString(),
            totalParkings: 0,
            totalSpent: 0,
            history: []
        };

        // Check if user exists
        const existingUser = Utils.loadFromStorage('smartparking_user');
        if (existingUser && existingUser.phone === this.currentPhone) {
            this.currentUser = existingUser;
        } else {
            this.currentUser = user;
            Utils.saveToStorage('smartparking_user', user);
        }

        Notifications.success('Вход выполнен успешно');

        // Navigate to home
        setTimeout(() => {
            window.App.navigateTo('home');

            // Update home screen with user data
            this.updateHomeScreen();
        }, 500);
    },

    updateHomeScreen() {
        // Update profile button or any user-specific data
        if (this.currentUser) {
            const profilePhone = document.getElementById('profile-phone');
            if (profilePhone) {
                profilePhone.textContent = this.currentUser.phone;
            }

            const totalParkings = document.getElementById('total-parkings');
            if (totalParkings) {
                totalParkings.textContent = this.currentUser.totalParkings || 0;
            }

            const totalSpent = document.getElementById('total-spent');
            if (totalSpent) {
                totalSpent.textContent = this.currentUser.totalSpent || 0;
            }

            // Update history
            this.updateHistory();
        }
    },

    updateHistory() {
        const historyContainer = document.getElementById('parking-history');
        if (!historyContainer || !this.currentUser) return;

        if (!this.currentUser.history || this.currentUser.history.length === 0) {
            historyContainer.innerHTML = '<div class="empty-state"><p>История пуста</p></div>';
            return;
        }

        historyContainer.innerHTML = this.currentUser.history
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map(item => `
                <div class="history-item">
                    <div class="history-date">${Utils.formatDateTime(item.date)}</div>
                    <div class="history-location">${item.parkingName}</div>
                    <div class="history-details">Место ${item.spot} • ${item.duration} • ${Utils.formatPrice(item.price)}</div>
                </div>
            `).join('');
    },

    addToHistory(booking) {
        if (!this.currentUser) return;

        const historyItem = {
            date: booking.startTime,
            parkingName: booking.parkingName,
            spot: booking.spot,
            duration: Utils.formatDuration(booking.duration),
            price: booking.totalPrice
        };

        if (!this.currentUser.history) {
            this.currentUser.history = [];
        }

        this.currentUser.history.push(historyItem);
        this.currentUser.totalParkings = (this.currentUser.totalParkings || 0) + 1;
        this.currentUser.totalSpent = (this.currentUser.totalSpent || 0) + booking.totalPrice;

        Utils.saveToStorage('smartparking_user', this.currentUser);
        this.updateHistory();
    },

    logout() {
        // Clear user data
        this.currentUser = null;
        this.currentPhone = null;
        Utils.removeFromStorage('smartparking_user');
        Utils.removeFromStorage('smartparking_booking');

        Notifications.info('Вы вышли из системы');

        // Navigate to login
        setTimeout(() => {
            window.App.navigateTo('login');
        }, 500);
    },

    isAuthenticated() {
        return this.currentUser !== null;
    },

    getUser() {
        return this.currentUser;
    }
};

// Make Auth available globally
window.Auth = Auth;
