// Payment processing module for Smart Parking app

const Payment = {
    currentBooking: null,
    paymentTimer: null,
    timeRemaining: 900, // 15 minutes in seconds

    init() {
        this.setupEventListeners();
    },

    setupEventListeners() {
        // Back button
        const paymentBackBtn = document.getElementById('payment-back-btn');
        if (paymentBackBtn) {
            paymentBackBtn.addEventListener('click', () => {
                this.cancelPayment();
            });
        }

        // Payment method selection
        const paymentMethods = document.querySelectorAll('.payment-method');
        paymentMethods.forEach(method => {
            method.addEventListener('click', (e) => {
                paymentMethods.forEach(m => m.classList.remove('active'));
                e.currentTarget.classList.add('active');

                const selectedMethod = e.currentTarget.dataset.method;
                this.selectPaymentMethod(selectedMethod);
            });
        });

        // Card number formatting
        const cardNumberInput = document.getElementById('card-number');
        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', (e) => {
                e.target.value = Utils.formatCardNumber(e.target.value);
            });
        }

        // Card expiry formatting
        const cardExpiryInput = document.getElementById('card-expiry');
        if (cardExpiryInput) {
            cardExpiryInput.addEventListener('input', (e) => {
                e.target.value = Utils.formatCardExpiry(e.target.value);
            });
        }

        // CVV input
        const cardCvvInput = document.getElementById('card-cvv');
        if (cardCvvInput) {
            cardCvvInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').substr(0, 3);
            });
        }

        // Pay button
        const payBtn = document.getElementById('pay-btn');
        if (payBtn) {
            payBtn.addEventListener('click', () => this.processPayment());
        }

        // Go home button
        const goHomeBtn = document.getElementById('go-home-btn');
        if (goHomeBtn) {
            goHomeBtn.addEventListener('click', () => {
                window.App.navigateTo('home');
                window.Parking.showActiveBooking();
            });
        }
    },

    initPayment(booking) {
        this.currentBooking = booking;
        this.timeRemaining = 900; // Reset to 15 minutes

        // Update payment screen
        document.getElementById('payment-parking').textContent = booking.parkingName;
        document.getElementById('payment-spot').textContent = `№${booking.spot}`;
        document.getElementById('payment-duration').textContent = Utils.formatDuration(booking.duration);
        document.getElementById('payment-total').textContent = Utils.formatPrice(booking.totalPrice);
        document.getElementById('pay-amount').textContent = Utils.formatPrice(booking.totalPrice);

        // Navigate to payment screen
        window.App.navigateTo('payment');

        // Start payment timer
        this.startPaymentTimer();
    },

    selectPaymentMethod(method) {
        const cardForm = document.getElementById('card-form');

        if (method === 'card') {
            cardForm.style.display = 'block';
        } else {
            cardForm.style.display = 'none';
        }
    },

    startPaymentTimer() {
        // Clear existing timer
        if (this.paymentTimer) {
            clearInterval(this.paymentTimer);
        }

        // Update timer display
        this.updateTimerDisplay();

        // Start countdown
        this.paymentTimer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();

            if (this.timeRemaining <= 0) {
                this.timeoutPayment();
            }
        }, 1000);
    },

    updateTimerDisplay() {
        const timerEl = document.getElementById('payment-timer');
        if (timerEl) {
            timerEl.textContent = Utils.formatTimer(this.timeRemaining);

            // Change color when time is running out
            if (this.timeRemaining < 60) {
                timerEl.style.color = 'var(--error)';
            } else if (this.timeRemaining < 300) {
                timerEl.style.color = 'var(--warning)';
            }
        }
    },

    processPayment() {
        // Get selected payment method
        const selectedMethod = document.querySelector('.payment-method.active');
        if (!selectedMethod) {
            Notifications.error(i18n.t('payment.methods'));
            return;
        }

        const method = selectedMethod.dataset.method;

        // Wallet payment
        if (method === 'wallet-balance') {
            const totalAmount = this.getTotalAmount();

            if (window.Wallet && window.Wallet.hasEnoughBalance(totalAmount)) {
                if (confirm(`Оплатить ${totalAmount} сом с баланса?`)) {
                    if (window.Wallet.pay(totalAmount, 'Оплата парковки')) {
                        // Mark promo as used
                        if (window.Promo && window.Promo.currentPromo) {
                            window.Promo.markPromoUsed(window.Promo.currentPromo.code);
                        }

                        this.paymentSuccess();
                        return;
                    }
                }
                return;
            } else {
                Notifications.error(i18n.t('wallet.insufficientFunds'));
                return;
            }
        }

        // For demo purposes, skip strict validation
        // Just check if card method has some input
        if (method === 'card') {
            const cardNumber = document.getElementById('card-number').value;
            if (!cardNumber || cardNumber.trim().length < 10) {
                Notifications.error(i18n.t('payment.cardNumber'));
                return;
            }
        }

        // Show loading
        window.App.showLoading();

        // Simulate payment processing
        setTimeout(() => {
            window.App.hideLoading();

            // Random success/failure for demo (90% success rate)
            const success = Math.random() > 0.1;

            if (success) {
                // Mark promo as used if paying by card
                if (window.Promo && window.Promo.currentPromo) {
                    window.Promo.markPromoUsed(window.Promo.currentPromo.code);
                }
                this.paymentSuccess();
            } else {
                this.paymentFailed();
            }
        }, 2000);
    },

    getTotalAmount() {
        if (!this.currentBooking) return 0;

        let amount = this.currentBooking.totalPrice;

        // Apply discount if promo active
        if (window.Promo && window.Promo.currentPromo) {
            const discount = window.Promo.calculateDiscount(amount);
            amount -= discount;
        }

        return Math.max(0, amount);
    },

    updatePaymentSummary() {
        if (!this.currentBooking) return;

        let amount = this.currentBooking.totalPrice;
        let discount = 0;

        if (window.Promo && window.Promo.currentPromo) {
            discount = window.Promo.calculateDiscount(amount);
        }

        const finalAmount = Math.max(0, amount - discount);

        document.getElementById('payment-total').textContent = Utils.formatPrice(finalAmount);
        document.getElementById('pay-amount').textContent = Utils.formatPrice(finalAmount);

        // Show/hide discount info if you want to extend UI for that
    },

    validateCardDetails() {
        const cardNumber = document.getElementById('card-number').value;
        const cardExpiry = document.getElementById('card-expiry').value;
        const cardCvv = document.getElementById('card-cvv').value;

        if (!Utils.validateCardNumber(cardNumber)) {
            Notifications.error('Неверный номер карты');
            return false;
        }

        if (!Utils.validateCardExpiry(cardExpiry)) {
            Notifications.error('Неверный срок действия карты');
            return false;
        }

        if (!Utils.validateCVV(cardCvv)) {
            Notifications.error('Неверный CVV код');
            return false;
        }

        return true;
    },

    paymentSuccess() {
        // Stop timer
        if (this.paymentTimer) {
            clearInterval(this.paymentTimer);
            this.paymentTimer = null;
        }

        // Show success notification
        Notifications.notifyPaymentSuccess(Utils.formatPrice(this.currentBooking.totalPrice));

        // Confirm booking
        window.Parking.confirmBooking(this.currentBooking);

        // Clear form
        this.clearPaymentForm();
    },

    paymentFailed() {
        Notifications.notifyPaymentFailed();
    },

    cancelPayment() {
        if (this.paymentTimer) {
            clearInterval(this.paymentTimer);
            this.paymentTimer = null;
        }

        this.clearPaymentForm();
        window.App.navigateTo('spot');
    },

    timeoutPayment() {
        if (this.paymentTimer) {
            clearInterval(this.paymentTimer);
            this.paymentTimer = null;
        }

        Notifications.error('Время оплаты истекло');

        setTimeout(() => {
            this.clearPaymentForm();
            window.App.navigateTo('spot');
        }, 2000);
    },

    clearPaymentForm() {
        const cardNumber = document.getElementById('card-number');
        const cardExpiry = document.getElementById('card-expiry');
        const cardCvv = document.getElementById('card-cvv');

        if (cardNumber) cardNumber.value = '';
        if (cardExpiry) cardExpiry.value = '';
        if (cardCvv) cardCvv.value = '';
    }
};

// Make Payment available globally
window.Payment = Payment;
