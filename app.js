// Main application controller for Smart Parking app

const App = {
    currentScreen: 'login',
    screens: {},

    init() {
        // Get all screens
        this.screens = {
            login: document.getElementById('login-screen'),
            verify: document.getElementById('verify-screen'),
            home: document.getElementById('home-screen'),
            parking: document.getElementById('parking-screen'),
            spot: document.getElementById('spot-screen'),
            payment: document.getElementById('payment-screen'),
            confirmation: document.getElementById('confirmation-screen'),
            profile: document.getElementById('profile-screen'),
            map: document.getElementById('map-screen'),
            settings: document.getElementById('settings-screen'),
            wallet: document.getElementById('wallet-screen')
        };

        // Initialize modules
        i18n.init();
        Theme.init();
        Notifications.init();
        Favorites.init();
        ParkingMap.init();
        Search.init();
        Wallet.init();
        Promo.init();
        Reviews.init();
        Settings.init();
        Auth.init();
        Parking.init();
        Payment.init();

        // Setup navigation
        this.setupNavigation();

        // Check authentication
        if (Auth.isAuthenticated()) {
            this.navigateTo('home');
            Auth.updateHomeScreen();
        } else {
            this.navigateTo('login');
        }

        // Register service worker for PWA
        this.registerServiceWorker();

        // Update available spots periodically
        this.startPeriodicUpdates();
    },

    setupNavigation() {
        // Profile button
        const profileBtn = document.getElementById('profile-btn');
        if (profileBtn) {
            profileBtn.addEventListener('click', () => {
                Auth.updateHomeScreen();
                this.navigateTo('profile');
            });
        }

        // Profile back button
        const profileBackBtn = document.getElementById('profile-back-btn');
        if (profileBackBtn) {
            profileBackBtn.addEventListener('click', () => {
                this.navigateTo('home');
            });
        }

        // Map back button
        const mapBackBtn = document.getElementById('map-back-btn');
        if (mapBackBtn) {
            mapBackBtn.addEventListener('click', () => {
                this.navigateTo('home');
            });
        }

        // Language selector buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                i18n.setLanguage(btn.dataset.lang);
            });
        });
    },

    navigateTo(screenName) {
        // Hide current screen
        if (this.screens[this.currentScreen]) {
            this.screens[this.currentScreen].classList.remove('active');
            this.screens[this.currentScreen].classList.add('slide-left');
        }

        // Show new screen
        if (this.screens[screenName]) {
            setTimeout(() => {
                // Reset all screens
                Object.values(this.screens).forEach(screen => {
                    screen.classList.remove('active', 'slide-left');
                });

                // Activate new screen
                this.screens[screenName].classList.add('active');
                this.currentScreen = screenName;

                // Scroll to top
                this.screens[screenName].querySelector('.screen-content')?.scrollTo(0, 0);
            }, 50);
        }
    },

    showLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.add('active');
        }
    },

    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
    },

    registerServiceWorker() {
        if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.protocol === 'http:')) {
            navigator.serviceWorker.register('/service-worker.js')
                .then(registration => {
                    console.log('Service Worker registered:', registration);
                })
                .catch(error => {
                    console.log('Service Worker registration failed:', error);
                });
        }
    },

    startPeriodicUpdates() {
        // Update available spots count every 30 seconds
        setInterval(() => {
            if (this.currentScreen === 'home') {
                const availableSpotsEl = document.getElementById('available-spots');
                if (availableSpotsEl) {
                    const total = Parking.parkings.reduce((sum, p) => sum + p.availableSpots, 0);
                    availableSpotsEl.textContent = total;
                }
            }
        }, 30000);

        // Update booking timer every minute
        setInterval(() => {
            if (Parking.currentBooking) {
                Parking.updateBookingTimer();
            }
        }, 60000);
    },

    // Handle browser back button
    handleBackButton() {
        window.addEventListener('popstate', (e) => {
            e.preventDefault();

            // Navigate based on current screen
            switch (this.currentScreen) {
                case 'verify':
                    this.navigateTo('login');
                    break;
                case 'home':
                    // Don't go back from home
                    break;
                case 'parking':
                    this.navigateTo('home');
                    break;
                case 'spot':
                    this.navigateTo('parking');
                    break;
                case 'payment':
                    Payment.cancelPayment();
                    break;
                case 'confirmation':
                    this.navigateTo('home');
                    break;
                case 'profile':
                    this.navigateTo('home');
                    break;
                default:
                    this.navigateTo('login');
            }
        });
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    App.init();
}

// Make App available globally
window.App = App;
