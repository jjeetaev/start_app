// Parking management module for Smart Parking app

const Parking = {
    parkings: [],
    selectedParking: null,
    selectedSpot: null,
    selectedDuration: 1,
    currentBooking: null,

    init() {
        this.loadParkings();
        this.loadCurrentBooking();
        this.setupEventListeners();
    },

    loadParkings() {
        // Mock parking data for Bishkek
        this.parkings = [
            {
                id: 1,
                name: 'ТРЦ Дордой Плаза',
                address: 'пр. Чуй, 265',
                area: 'center',
                availableSpots: 45,
                totalSpots: 120,
                pricePerHour: 50,
                coordinates: { lat: 42.8746, lng: 74.5698 }
            },
            {
                id: 2,
                name: 'Ала-Тоо',
                address: 'пл. Ала-Тоо',
                area: 'center',
                availableSpots: 23,
                totalSpots: 80,
                pricePerHour: 40,
                coordinates: { lat: 42.8765, lng: 74.6057 }
            },
            {
                id: 3,
                name: 'ТРЦ Вефа Центр',
                address: 'ул. Московская, 180',
                area: 'center',
                availableSpots: 67,
                totalSpots: 150,
                pricePerHour: 60,
                coordinates: { lat: 42.8708, lng: 74.6149 }
            },
            {
                id: 4,
                name: 'Ошский рынок',
                address: 'ул. Киевская',
                area: 'south',
                availableSpots: 34,
                totalSpots: 100,
                pricePerHour: 30,
                coordinates: { lat: 42.8542, lng: 74.6189 }
            },
            {
                id: 5,
                name: 'ТРЦ Азия Молл',
                address: 'пр. Чуй, 147',
                area: 'center',
                availableSpots: 89,
                totalSpots: 200,
                pricePerHour: 50,
                coordinates: { lat: 42.8754, lng: 74.5892 }
            },
            {
                id: 6,
                name: 'Парк Ататюрк',
                address: 'ул. Ибраимова',
                area: 'north',
                availableSpots: 12,
                totalSpots: 50,
                pricePerHour: 25,
                coordinates: { lat: 42.8912, lng: 74.6145 }
            },
            {
                id: 7,
                name: 'ТРЦ Bishkek Park',
                address: 'пр. Манаса, 25',
                area: 'center',
                availableSpots: 56,
                totalSpots: 180,
                pricePerHour: 55,
                coordinates: { lat: 42.8732, lng: 74.6023 }
            },
            {
                id: 8,
                name: 'Аэропорт Манас',
                address: 'с. Манас',
                area: 'north',
                availableSpots: 145,
                totalSpots: 300,
                pricePerHour: 70,
                coordinates: { lat: 43.0612, lng: 74.4776 }
            }
        ];
    },

    loadCurrentBooking() {
        const booking = Utils.loadFromStorage('smartparking_booking');
        if (booking && new Date(booking.endTime) > new Date()) {
            this.currentBooking = booking;
            this.showActiveBooking();
        } else {
            Utils.removeFromStorage('smartparking_booking');
            this.currentBooking = null;
        }
    },

    setupEventListeners() {
        // Find parking button
        const findParkingBtn = document.getElementById('find-parking-btn');
        if (findParkingBtn) {
            findParkingBtn.addEventListener('click', () => {
                window.App.navigateTo('parking');
                this.renderParkingList();
            });
        }

        // Area filter
        const areaFilter = document.getElementById('area-filter');
        if (areaFilter) {
            areaFilter.addEventListener('change', () => {
                this.renderParkingList();
            });
        }

        // Back buttons
        const parkingBackBtn = document.getElementById('parking-back-btn');
        if (parkingBackBtn) {
            parkingBackBtn.addEventListener('click', () => window.App.navigateTo('home'));
        }

        const spotBackBtn = document.getElementById('spot-back-btn');
        if (spotBackBtn) {
            spotBackBtn.addEventListener('click', () => window.App.navigateTo('parking'));
        }

        // Duration buttons
        const durationBtns = document.querySelectorAll('.duration-btn');

        // Custom duration input
        const customDurationInput = document.getElementById('custom-duration-input');
        if (customDurationInput) {
            customDurationInput.addEventListener('input', (e) => {
                const val = parseInt(e.target.value);
                if (val && val > 0 && val <= 24) {
                    this.selectedDuration = val;
                    // Deselect buttons
                    document.querySelectorAll('.duration-btn').forEach(b => b.classList.remove('active'));
                    this.updateBookingSummary();
                }
            });
        }

        durationBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                durationBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.selectedDuration = parseInt(e.target.dataset.hours);

                // Clear custom input
                if (customDurationInput) customDurationInput.value = '';

                this.updateBookingSummary();
            });
        });

        // Proceed to payment
        const proceedPaymentBtn = document.getElementById('proceed-payment-btn');
        if (proceedPaymentBtn) {
            proceedPaymentBtn.addEventListener('click', () => {
                if (this.selectedSpot) {
                    window.Payment.initPayment(this.createBooking());
                }
            });
        }

        // View booking button
        // View booking button
        const viewBookingBtn = document.getElementById('view-booking-btn');
        if (viewBookingBtn) {
            viewBookingBtn.addEventListener('click', () => {
                this.showBookingDetails();
            });
        }

        // Rating button
        const ratingBtn = document.getElementById('spot-rating-btn');
        if (ratingBtn) {
            ratingBtn.addEventListener('click', () => {
                if (this.selectedParking && window.Reviews) {
                    window.Reviews.openReviews(this.selectedParking.id);
                }
            });
        }
    },

    renderParkingList() {
        const parkingList = document.getElementById('parking-list');
        const areaFilter = document.getElementById('area-filter');
        const selectedArea = areaFilter ? areaFilter.value : 'all';

        const filteredParkings = selectedArea === 'all'
            ? this.parkings
            : this.parkings.filter(p => p.area === selectedArea);

        parkingList.innerHTML = filteredParkings.map(parking => `
            <div class="parking-item" data-parking-id="${parking.id}">
                <div class="parking-item-header">
                    <div>
                        <div class="parking-name">${parking.name}</div>
                        <div class="parking-address">${parking.address}</div>
                    </div>
                    <div class="parking-badge">
                        ${parking.availableSpots} мест
                    </div>
                </div>
                <div class="parking-item-footer">
                    <div>
                        <div class="parking-price">${parking.pricePerHour} сом</div>
                        <div class="parking-price-label">за час</div>
                    </div>
                </div>
            </div>
        `).join('');

        // Add click listeners
        parkingList.querySelectorAll('.parking-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const parkingId = parseInt(e.currentTarget.dataset.parkingId);
                this.selectParking(parkingId);
            });
        });
    },

    selectParking(parkingId) {
        this.selectedParking = this.parkings.find(p => p.id === parkingId);
        this.selectedSpot = null;

        // Update spot screen
        document.getElementById('spot-parking-name').textContent = this.selectedParking.name;
        document.getElementById('spot-parking-address').textContent = this.selectedParking.address;
        document.getElementById('spot-price').textContent = this.selectedParking.pricePerHour;

        // Update rating
        if (window.Reviews) {
            const avg = window.Reviews.getAverageRating(parkingId);
            const reviews = window.Reviews.reviews[parkingId] || [];
            document.getElementById('spot-rating-value').textContent = avg.toFixed(1);
            document.getElementById('spot-rating-count').textContent = `(${reviews.length})`;
        }

        // Generate spots
        this.renderSpots();

        // Navigate to spot selection
        window.App.navigateTo('spot');
    },

    renderSpots() {
        const spotGrid = document.getElementById('spot-grid');
        const totalSpots = 24; // Show 24 spots for demo

        const spots = [];
        for (let i = 1; i <= totalSpots; i++) {
            const isOccupied = Math.random() > 0.6; // 40% occupied
            spots.push({
                number: i,
                available: !isOccupied
            });
        }

        spotGrid.innerHTML = spots.map(spot => `
            <div class="spot-item ${spot.available ? 'available' : 'occupied'}" 
                 data-spot="${spot.number}"
                 ${!spot.available ? 'style="pointer-events: none;"' : ''}>
                ${spot.number}
            </div>
        `).join('');

        // Add click listeners
        spotGrid.querySelectorAll('.spot-item.available').forEach(item => {
            item.addEventListener('click', (e) => {
                spotGrid.querySelectorAll('.spot-item').forEach(s => s.classList.remove('selected'));
                e.currentTarget.classList.add('selected');
                this.selectedSpot = e.currentTarget.dataset.spot;
                this.updateBookingSummary();
            });
        });

        this.updateBookingSummary();
    },

    updateBookingSummary() {
        const selectedSpotDisplay = document.getElementById('selected-spot-display');
        const selectedDurationDisplay = document.getElementById('selected-duration-display');
        const totalPriceDisplay = document.getElementById('total-price-display');
        const proceedBtn = document.getElementById('proceed-payment-btn');

        if (this.selectedSpot) {
            selectedSpotDisplay.textContent = `№${this.selectedSpot}`;
            proceedBtn.disabled = false;
        } else {
            selectedSpotDisplay.textContent = 'Не выбрано';
            proceedBtn.disabled = true;
        }

        selectedDurationDisplay.textContent = Utils.formatDuration(this.selectedDuration);

        if (this.selectedParking) {
            const totalPrice = this.selectedParking.pricePerHour * this.selectedDuration;
            totalPriceDisplay.textContent = Utils.formatPrice(totalPrice);
        }
    },

    createBooking() {
        const startTime = new Date();
        const endTime = Utils.calculateEndTime(startTime, this.selectedDuration);
        const totalPrice = this.selectedParking.pricePerHour * this.selectedDuration;

        return {
            id: Utils.generateId(),
            parkingId: this.selectedParking.id,
            parkingName: this.selectedParking.name,
            parkingAddress: this.selectedParking.address,
            spot: this.selectedSpot,
            duration: this.selectedDuration,
            pricePerHour: this.selectedParking.pricePerHour,
            totalPrice: totalPrice,
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString(),
            status: 'pending'
        };
    },

    confirmBooking(booking) {
        booking.status = 'active';
        this.currentBooking = booking;
        Utils.saveToStorage('smartparking_booking', booking);

        // Add to user history
        Auth.addToHistory(booking);

        // Show confirmation screen
        this.showConfirmation(booking);

        // Send notification
        Notifications.notifyParkingStart(booking.parkingName, booking.spot);

        // Start parking timer
        this.startParkingTimer();
    },

    showConfirmation(booking) {
        document.getElementById('conf-parking').textContent = booking.parkingName;
        document.getElementById('conf-spot').textContent = `№${booking.spot}`;
        document.getElementById('conf-time').textContent = Utils.formatDuration(booking.duration);
        document.getElementById('conf-until').textContent = Utils.formatTime(booking.endTime);

        window.App.navigateTo('confirmation');
    },

    showActiveBooking() {
        const activeBookingEl = document.getElementById('active-booking');
        if (!this.currentBooking || !activeBookingEl) return;

        activeBookingEl.style.display = 'block';
        document.getElementById('booking-location').textContent = this.currentBooking.parkingName;
        document.getElementById('booking-spot').textContent = `Место №${this.currentBooking.spot}`;

        this.updateBookingTimer();
    },

    updateBookingTimer() {
        if (!this.currentBooking) return;

        const timerEl = document.getElementById('booking-timer');
        if (!timerEl) return;

        const endTime = new Date(this.currentBooking.endTime);
        const now = new Date();
        const remaining = Math.max(0, Math.floor((endTime - now) / 1000));

        if (remaining > 0) {
            const hours = Math.floor(remaining / 3600);
            const minutes = Math.floor((remaining % 3600) / 60);
            timerEl.textContent = `${hours}:${minutes.toString().padStart(2, '0')}`;

            // Check for expiration warnings
            if (remaining === 600) { // 10 minutes
                Notifications.notifyParkingExpiring(10);
            } else if (remaining === 300) { // 5 minutes
                Notifications.notifyParkingExpiring(5);
            }
        } else {
            timerEl.textContent = '0:00';
            this.endBooking();
        }
    },

    startParkingTimer() {
        setInterval(() => {
            this.updateBookingTimer();
        }, 60000); // Update every minute
    },

    endBooking() {
        if (this.currentBooking) {
            Notifications.notifyParkingEnded();
            Utils.removeFromStorage('smartparking_booking');
            this.currentBooking = null;

            const activeBookingEl = document.getElementById('active-booking');
            if (activeBookingEl) {
                activeBookingEl.style.display = 'none';
            }
        }
    },

    showBookingDetails() {
        if (this.currentBooking) {
            this.showConfirmation(this.currentBooking);
        }
    }
};

// Make Parking available globally
window.Parking = Parking;
