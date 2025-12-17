// Promo code system for Smart Parking

const Promo = {
    currentPromo: null,
    usedPromos: [],

    // Available promo codes
    promoCodes: {
        'FIRST': {
            code: 'FIRST',
            discount: 50, // percentage
            type: 'percentage',
            description: '50% скидка на первую парковку',
            minAmount: 0,
            maxUses: 1
        },
        'BISHKEK': {
            code: 'BISHKEK',
            discount: 20, // percentage
            type: 'percentage',
            description: '20% скидка',
            minAmount: 50,
            maxUses: null // unlimited
        },
        'WELCOME': {
            code: 'WELCOME',
            discount: 100, // fixed amount
            type: 'fixed',
            description: '100 сом на баланс',
            minAmount: 0,
            maxUses: 1,
            isWalletBonus: true
        },
        'SAVE50': {
            code: 'SAVE50',
            discount: 50, // fixed amount
            type: 'fixed',
            description: 'Скидка 50 сом',
            minAmount: 100,
            maxUses: null
        },
        'WEEKEND': {
            code: 'WEEKEND',
            discount: 30, // percentage
            type: 'percentage',
            description: '30% скидка на выходных',
            minAmount: 0,
            maxUses: null,
            validDays: [0, 6] // Sunday, Saturday
        }
    },

    init() {
        this.loadUsedPromos();
        this.setupEventListeners();
    },

    setupEventListeners() {
        const applyBtn = document.getElementById('apply-promo-btn');
        if (applyBtn) {
            applyBtn.addEventListener('click', () => {
                const input = document.getElementById('promo-code-input');
                if (input) {
                    this.applyPromo(input.value.trim().toUpperCase());
                }
            });
        }

        const removeBtn = document.getElementById('remove-promo-btn');
        if (removeBtn) {
            removeBtn.addEventListener('click', () => {
                this.removePromo();
            });
        }

        // Enter key on promo input
        const promoInput = document.getElementById('promo-code-input');
        if (promoInput) {
            promoInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.applyPromo(e.target.value.trim().toUpperCase());
                }
            });
        }
    },

    loadUsedPromos() {
        this.usedPromos = Utils.loadFromStorage('smartparking_used_promos') || [];
    },

    saveUsedPromos() {
        Utils.saveToStorage('smartparking_used_promos', this.usedPromos);
    },

    applyPromo(code) {
        const promo = this.promoCodes[code];

        if (!promo) {
            Notifications.error('Промокод не найден');
            return false;
        }

        // Check if already used
        if (promo.maxUses && this.getPromoUseCount(code) >= promo.maxUses) {
            Notifications.error('Промокод уже использован');
            return false;
        }

        // Check day restriction
        if (promo.validDays) {
            const today = new Date().getDay();
            if (!promo.validDays.includes(today)) {
                Notifications.error('Промокод действует только на выходных');
                return false;
            }
        }

        // Special handling for wallet bonus
        if (promo.isWalletBonus) {
            if (this.getPromoUseCount(code) === 0) {
                window.Wallet.topUp(promo.discount);
                this.markPromoUsed(code);
                Notifications.success(`✓ ${promo.discount} сом добавлено на баланс!`);

                // Clear input
                const input = document.getElementById('promo-code-input');
                if (input) input.value = '';

                return true;
            } else {
                Notifications.error('Промокод уже использован');
                return false;
            }
        }

        // Apply promo
        this.currentPromo = promo;
        this.updatePromoUI();
        Notifications.success(`✓ Промокод применен: ${promo.description}`);

        // Update payment summary
        if (window.Payment) {
            window.Payment.updatePaymentSummary();
        }

        return true;
    },

    removePromo() {
        this.currentPromo = null;
        this.updatePromoUI();

        if (window.Payment) {
            window.Payment.updatePaymentSummary();
        }

        Notifications.info('Промокод удален');
    },

    calculateDiscount(amount) {
        if (!this.currentPromo) return 0;

        const promo = this.currentPromo;

        // Check minimum amount
        if (amount < promo.minAmount) {
            return 0;
        }

        if (promo.type === 'percentage') {
            return Math.round(amount * promo.discount / 100);
        } else {
            return Math.min(promo.discount, amount);
        }
    },

    markPromoUsed(code) {
        this.usedPromos.push({
            code: code,
            date: new Date().toISOString()
        });
        this.saveUsedPromos();
    },

    getPromoUseCount(code) {
        return this.usedPromos.filter(p => p.code === code).length;
    },

    updatePromoUI() {
        const promoSection = document.getElementById('promo-applied-section');
        const promoInput = document.getElementById('promo-code-input');

        if (this.currentPromo) {
            if (promoSection) {
                promoSection.style.display = 'flex';
                const promoText = promoSection.querySelector('.promo-text');
                if (promoText) {
                    promoText.textContent = this.currentPromo.description;
                }
            }
            if (promoInput) {
                promoInput.value = '';
                promoInput.disabled = true;
            }

            const applyBtn = document.getElementById('apply-promo-btn');
            if (applyBtn) applyBtn.disabled = true;
        } else {
            if (promoSection) {
                promoSection.style.display = 'none';
            }
            if (promoInput) {
                promoInput.disabled = false;
            }

            const applyBtn = document.getElementById('apply-promo-btn');
            if (applyBtn) applyBtn.disabled = false;
        }
    },

    reset() {
        this.currentPromo = null;
        this.updatePromoUI();
    }
};

// Make Promo available globally
window.Promo = Promo;
