// Favorites management for Smart Parking

const Favorites = {
    favorites: [],

    init() {
        this.loadFavorites();
        this.setupEventListeners();
    },

    loadFavorites() {
        const saved = Utils.loadFromStorage('smartparking_favorites');
        this.favorites = saved || [];
    },

    setupEventListeners() {
        // Event delegation for favorite buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.favorite-btn')) {
                const btn = e.target.closest('.favorite-btn');
                const parkingId = parseInt(btn.dataset.parkingId);
                this.toggleFavorite(parkingId);
            }
        });
    },

    isFavorite(parkingId) {
        return this.favorites.includes(parkingId);
    },

    toggleFavorite(parkingId) {
        if (this.isFavorite(parkingId)) {
            this.removeFavorite(parkingId);
        } else {
            this.addFavorite(parkingId);
        }
    },

    addFavorite(parkingId) {
        if (!this.isFavorite(parkingId)) {
            this.favorites.push(parkingId);
            this.saveFavorites();
            Notifications.success(i18n.t('notifications.addedToFavorites'));
            this.updateUI();
        }
    },

    removeFavorite(parkingId) {
        this.favorites = this.favorites.filter(id => id !== parkingId);
        this.saveFavorites();
        Notifications.info(i18n.t('notifications.removedFromFavorites'));
        this.updateUI();
    },

    saveFavorites() {
        Utils.saveToStorage('smartparking_favorites', this.favorites);
    },

    getFavorites() {
        return this.favorites;
    },

    getFavoriteParkings() {
        if (!window.Parking) return [];
        return window.Parking.parkings.filter(p => this.isFavorite(p.id));
    },

    updateUI() {
        // Update favorite buttons
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            const parkingId = parseInt(btn.dataset.parkingId);
            if (this.isFavorite(parkingId)) {
                btn.classList.add('active');
                btn.innerHTML = '⭐';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '☆';
            }
        });

        // Update home screen favorites section
        this.renderHomeFavorites();
    },

    renderHomeFavorites() {
        const container = document.getElementById('home-favorites');
        if (!container) return;

        const favoriteParkings = this.getFavoriteParkings().slice(0, 3);

        if (favoriteParkings.length === 0) {
            container.innerHTML = '<p class="empty-state">' + i18n.t('favorites.empty') + '</p>';
            return;
        }

        container.innerHTML = favoriteParkings.map(parking => `
            <div class="favorite-item" data-parking-id="${parking.id}">
                <div class="favorite-name">${parking.name}</div>
                <div class="favorite-price">${parking.pricePerHour} ${i18n.t('parkingList.perHour')}</div>
            </div>
        `).join('');

        // Add click listeners
        container.querySelectorAll('.favorite-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const parkingId = parseInt(e.currentTarget.dataset.parkingId);
                window.Parking.selectParking(parkingId);
            });
        });
    }
};

// Make Favorites available globally
window.Favorites = Favorites;
