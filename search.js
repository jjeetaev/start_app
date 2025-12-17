// Search functionality for Smart Parking

const Search = {
    searchResults: [],

    init() {
        this.setupEventListeners();
    },

    setupEventListeners() {
        const searchInput = document.getElementById('parking-search');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.performSearch(e.target.value);
            }, 300));
        }

        const clearSearchBtn = document.getElementById('clear-search');
        if (clearSearchBtn) {
            clearSearchBtn.addEventListener('click', () => {
                this.clearSearch();
            });
        }
    },

    performSearch(query) {
        if (!window.Parking) return;

        query = query.toLowerCase().trim();

        if (query.length === 0) {
            this.clearSearch();
            return;
        }

        // Search in parking names and addresses
        this.searchResults = window.Parking.parkings.filter(parking => {
            return parking.name.toLowerCase().includes(query) ||
                parking.address.toLowerCase().includes(query);
        });

        this.displayResults();
    },

    displayResults() {
        const parkingList = document.getElementById('parking-list');
        if (!parkingList) return;

        if (this.searchResults.length === 0) {
            parkingList.innerHTML = `
                <div class="empty-state">
                    <p>${i18n.t('common.search')}: ${i18n.t('favorites.empty')}</p>
                </div>
            `;
            return;
        }

        // Use the same rendering as parking list
        parkingList.innerHTML = this.searchResults.map(parking => {
            const isFavorite = window.Favorites && window.Favorites.isFavorite(parking.id);
            return `
                <div class="parking-item" data-parking-id="${parking.id}">
                    <div class="parking-item-header">
                        <div>
                            <div class="parking-name">${parking.name}</div>
                            <div class="parking-address">${parking.address}</div>
                        </div>
                        <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-parking-id="${parking.id}">
                            ${isFavorite ? '⭐' : '☆'}
                        </button>
                    </div>
                    <div class="parking-item-footer">
                        <div>
                            <div class="parking-badge">${parking.availableSpots} ${i18n.t('parkingList.spots')}</div>
                        </div>
                        <div>
                            <div class="parking-price">${parking.pricePerHour} ${i18n.t('common.som')}</div>
                            <div class="parking-price-label">${i18n.t('parkingList.perHour')}</div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Add click listeners
        parkingList.querySelectorAll('.parking-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.target.closest('.favorite-btn')) {
                    const parkingId = parseInt(e.currentTarget.dataset.parkingId);
                    window.Parking.selectParking(parkingId);
                }
            });
        });
    },

    clearSearch() {
        const searchInput = document.getElementById('parking-search');
        if (searchInput) {
            searchInput.value = '';
        }

        this.searchResults = [];

        // Restore full parking list
        if (window.Parking) {
            window.Parking.renderParkingList();
        }
    },

    searchByLocation(lat, lng, radiusKm = 5) {
        if (!window.Parking || !window.ParkingMap) return [];

        return window.Parking.parkings.filter(parking => {
            const distance = window.ParkingMap.calculateDistance(
                lat, lng,
                parking.coordinates.lat,
                parking.coordinates.lng
            );
            return distance <= radiusKm;
        }).sort((a, b) => {
            const distA = window.ParkingMap.calculateDistance(lat, lng, a.coordinates.lat, a.coordinates.lng);
            const distB = window.ParkingMap.calculateDistance(lat, lng, b.coordinates.lat, b.coordinates.lng);
            return distA - distB;
        });
    },

    findNearestParking() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const nearest = window.ParkingMap.findNearestParking(latitude, longitude);

                    if (nearest) {
                        Notifications.success(`${i18n.t('map.nearest')}: ${nearest.name}`);
                        window.Parking.selectParking(nearest.id);
                    }
                },
                (error) => {
                    Notifications.error(i18n.t('common.error'));
                }
            );
        } else {
            Notifications.error('Geolocation not supported');
        }
    }
};

// Make Search available globally
window.Search = Search;
