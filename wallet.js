// Wallet management for Smart Parking

const Wallet = {
    balance: 0,
    transactions: [],

    init() {
        this.loadWallet();
        this.setupEventListeners();
        this.updateUI();
    },

    setupEventListeners() {
        // Wallet button on home screen (make whole widget clickable)
        const walletWidget = document.getElementById('wallet-widget');
        if (walletWidget) {
            walletWidget.addEventListener('click', (e) => {
                // Prevent double trigger if clicking the button inside
                if (e.target.closest('#wallet-btn')) return;

                window.App.navigateTo('wallet');
                this.updateWalletScreen();
            });
        }

        // Wallet small button (keep for safety)
        const walletBtn = document.getElementById('wallet-btn');
        if (walletBtn) {
            walletBtn.addEventListener('click', () => {
                window.App.navigateTo('wallet');
                this.updateWalletScreen();
            });
        }

        // Profile wallet button
        const profileWalletBtn = document.getElementById('profile-wallet-btn');
        if (profileWalletBtn) {
            profileWalletBtn.addEventListener('click', () => {
                window.App.navigateTo('wallet');
                this.updateWalletScreen();
            });
        }

        // Wallet back button
        const walletBackBtn = document.getElementById('wallet-back-btn');
        if (walletBackBtn) {
            walletBackBtn.addEventListener('click', () => {
                window.App.navigateTo('home');
            });
        }

        // Top-up buttons
        document.querySelectorAll('.topup-amount').forEach(btn => {
            btn.addEventListener('click', () => {
                const amount = parseInt(btn.dataset.amount);
                this.topUp(amount);
            });
        });

        // Custom amount
        const customTopupBtn = document.getElementById('custom-topup-btn');
        if (customTopupBtn) {
            customTopupBtn.addEventListener('click', () => {
                const input = document.getElementById('custom-amount');
                const amount = parseInt(input.value);
                if (amount && amount >= 100) {
                    this.topUp(amount);
                    input.value = '';
                } else {
                    Notifications.error('Минимальная сумма: 100 сом');
                }
            });
        }
    },

    loadWallet() {
        const saved = Utils.loadFromStorage('smartparking_wallet');
        if (saved) {
            this.balance = saved.balance || 0;
            this.transactions = saved.transactions || [];
        }
    },

    saveWallet() {
        Utils.saveToStorage('smartparking_wallet', {
            balance: this.balance,
            transactions: this.transactions
        });
    },

    topUp(amount) {
        // Simulate payment processing
        window.App.showLoading();

        setTimeout(() => {
            window.App.hideLoading();

            // Add to balance
            this.balance += amount;

            // Add transaction
            this.transactions.unshift({
                id: Date.now(),
                type: 'topup',
                amount: amount,
                date: new Date().toISOString(),
                description: 'Пополнение баланса'
            });

            // Save
            this.saveWallet();

            // Update UI
            this.updateUI();
            this.updateWalletScreen();

            // Show success
            Notifications.success(`✓ Баланс пополнен на ${amount} сом`);
        }, 1000);
    },

    pay(amount, description) {
        if (this.balance >= amount) {
            this.balance -= amount;

            this.transactions.unshift({
                id: Date.now(),
                type: 'payment',
                amount: -amount,
                date: new Date().toISOString(),
                description: description || 'Оплата парковки'
            });

            this.saveWallet();
            this.updateUI();

            return true;
        }
        return false;
    },

    refund(amount, description) {
        this.balance += amount;

        this.transactions.unshift({
            id: Date.now(),
            type: 'refund',
            amount: amount,
            date: new Date().toISOString(),
            description: description || 'Возврат средств'
        });

        this.saveWallet();
        this.updateUI();
    },

    updateUI() {
        // Update balance displays
        const balanceElements = document.querySelectorAll('.wallet-balance');
        balanceElements.forEach(el => {
            el.textContent = `${this.balance} сом`;
        });

        // Update home screen balance
        const homeBalance = document.getElementById('home-wallet-balance');
        if (homeBalance) {
            homeBalance.textContent = this.balance;
        }
    },

    updateWalletScreen() {
        // Update balance
        const balanceEl = document.getElementById('wallet-balance-amount');
        if (balanceEl) {
            balanceEl.textContent = this.balance;
        }

        // Update transactions list
        const transactionsList = document.getElementById('transactions-list');
        if (transactionsList) {
            if (this.transactions.length === 0) {
                transactionsList.innerHTML = `
                    <div class="empty-state">
                        <p>Нет транзакций</p>
                    </div>
                `;
            } else {
                transactionsList.innerHTML = this.transactions.map(tx => {
                    const isPositive = tx.amount > 0;
                    const icon = tx.type === 'topup' ? '💰' : tx.type === 'refund' ? '↩️' : '🅿️';
                    const date = new Date(tx.date);
                    const dateStr = Utils.formatDate(date);

                    return `
                        <div class="transaction-item">
                            <div class="transaction-icon">${icon}</div>
                            <div class="transaction-info">
                                <div class="transaction-desc">${tx.description}</div>
                                <div class="transaction-date">${dateStr}</div>
                            </div>
                            <div class="transaction-amount ${isPositive ? 'positive' : 'negative'}">
                                ${isPositive ? '+' : ''}${tx.amount} сом
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }
    },

    hasEnoughBalance(amount) {
        return this.balance >= amount;
    }
};

// Make Wallet available globally
window.Wallet = Wallet;
