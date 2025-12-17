// Interactive map for Smart Parking using Leaflet.js

const ParkingMap = {
    map: null,
    markers: [],
    userMarker: null,

    init() {
        // Map will be initialized when map screen is opened
        this.setupEventListeners();
    },

    setupEventListeners() {
        const mapBtn = document.getElementById('view-map-btn');
        if (mapBtn) {
            mapBtn.addEventListener('click', () => {
                window.App.navigateTo('map');
                setTimeout(() => this.initMap(), 100);
            });
        }

        const myLocationBtn = document.getElementById('my-location-btn');
        if (myLocationBtn) {
            myLocationBtn.addEventListener('click', () => this.centerOnUser());
        }
    },

    initMap() {
        if (this.map) {
            this.map.invalidateSize();
            return;
        }

        const mapContainer = document.getElementById('parking-map');
        if (!mapContainer) return;

        // Initialize map centered on Bishkek
        this.map = L.map('parking-map').setView([42.8746, 74.5698], 13);

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);

        // Add parking markers
        this.addParkingMarkers();

        // Try to get user location
        this.getUserLocation();
    },

    addParkingMarkers() {
        if (!window.Parking) return;

        // Clear existing markers
        this.markers.forEach(marker => marker.remove());
        this.markers = [];

        window.Parking.parkings.forEach(parking => {
            const isFavorite = window.Favorites && window.Favorites.isFavorite(parking.id);

            // Determine marker color based on availability
            const availabilityPercent = (parking.availableSpots / parking.totalSpots) * 100;
            let markerColor = '#10b981'; // green
            if (availabilityPercent < 20) markerColor = '#ef4444'; // red
            else if (availabilityPercent < 50) markerColor = '#f59e0b'; // orange

            // Create custom icon
            const icon = L.divIcon({
                className: 'custom-marker',
                html: `
                    <div class="marker-pin" style="background: ${markerColor};">
                        <div class="marker-icon">${isFavorite ? '⭐' : '🅿️'}</div>
                    </div>
                `,
                iconSize: [40, 40],
                iconAnchor: [20, 40]
            });

            const marker = L.marker([parking.coordinates.lat, parking.coordinates.lng], { icon })
                .addTo(this.map);

            // Add popup
            const popupContent = `
                <div class="map-popup">
                    <h3>${parking.name}</h3>
                    <p class="popup-address">${parking.address}</p>
                    <div class="popup-info">
                        <span class="popup-spots">${parking.availableSpots} ${i18n.t('parkingList.spots')}</span>
                        <span class="popup-price">${parking.pricePerHour} ${i18n.t('parkingList.perHour')}</span>
                    </div>
                    <button class="btn btn-primary btn-sm popup-select" data-parking-id="${parking.id}">
                        ${i18n.t('parkingList.title')}
                    </button>
                </div>
            `;

            marker.bindPopup(popupContent);

            // Handle select button click
            marker.on('popupopen', () => {
                const selectBtn = document.querySelector('.popup-select');
                if (selectBtn) {
                    selectBtn.addEventListener('click', () => {
                        window.Parking.selectParking(parking.id);
                        this.map.closePopup();
                    });
                }
            });

            this.markers.push(marker);
        });
    },

    getUserLocation() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;

                    // Add user marker
                    if (this.userMarker) {
                        this.userMarker.remove();
                    }

                    const userIcon = L.divIcon({
                        className: 'user-marker',
                        html: '<div class="user-marker-dot"></div>',
                        iconSize: [20, 20],
                        iconAnchor: [10, 10]
                    });

                    this.userMarker = L.marker([latitude, longitude], { icon: userIcon })
                        .addTo(this.map)
                        .bindPopup(i18n.t('map.myLocation'));
                },
                (error) => {
                    console.log('Geolocation error:', error);
                }
            );
        }
    },

    centerOnUser() {
        if (this.userMarker) {
            this.map.setView(this.userMarker.getLatLng(), 15);
            this.userMarker.openPopup();
        } else {
            this.getUserLocation();
        }
    },

    findNearestParking(userLat, userLng) {
        if (!window.Parking) return null;

        let nearest = null;
        let minDistance = Infinity;

        window.Parking.parkings.forEach(parking => {
            const distance = this.calculateDistance(
                userLat, userLng,
                parking.coordinates.lat, parking.coordinates.lng
            );

            if (distance < minDistance && parking.availableSpots > 0) {
                minDistance = distance;
                nearest = parking;
            }
        });

        return nearest;
    },

    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
};

// Make ParkingMap available globally
window.ParkingMap = ParkingMap;
