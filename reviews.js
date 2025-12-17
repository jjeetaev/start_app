// Reviews and Ratings module for Smart Parking

const Reviews = {
    reviews: {
        // Mock reviews for parking ID 1 (TsUM)
        1: [
            { id: 101, user: 'Азамат', rating: 5, date: '2023-12-10', text: 'Отличная парковка, всегда есть места!' },
            { id: 102, user: 'Ольга', rating: 4, date: '2023-12-12', text: 'Удобный заезд, но немного узковато.' },
            { id: 103, user: 'Марат', rating: 5, date: '2023-12-14', text: 'Все супер, оплата через приложение работает.' }
        ],
        // Mock reviews for parking ID 2 (Dordoy)
        2: [
            { id: 201, user: 'Гулназ', rating: 3, date: '2023-12-11', text: 'Дороговато, но удобно.' },
            { id: 202, user: 'Бек', rating: 5, date: '2023-12-13', text: 'Чисто и светло.' }
        ]
    },

    init() {
        this.loadReviews();
        this.setupEventListeners();
    },

    loadReviews() {
        const saved = Utils.loadFromStorage('smartparking_reviews');
        if (saved) {
            // Merge saved reviews with mock reviews
            Object.keys(saved).forEach(parkingId => {
                if (!this.reviews[parkingId]) {
                    this.reviews[parkingId] = [];
                }
                // Add saved reviews to the beginning
                this.reviews[parkingId] = [...saved[parkingId], ...(this.reviews[parkingId] || [])];

                // Remove duplicates based on ID
                const unique = new Map();
                this.reviews[parkingId].forEach(r => unique.set(r.id, r));
                this.reviews[parkingId] = Array.from(unique.values());
            });
        }
    },

    setupEventListeners() {
        // Star rating input
        document.querySelectorAll('.star-rating-input span').forEach(star => {
            star.addEventListener('click', (e) => {
                const rating = parseInt(e.target.dataset.rating);
                this.setRating(rating);
            });
        });

        // Submit review button
        const submitBtn = document.getElementById('submit-review-btn');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                this.submitReview();
            });
        }

        // Close reviews button
        const closeBtn = document.getElementById('reviews-back-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                window.App.goBack();
            });
        }

        // Open review modal button (floating action button)
        const addReviewBtn = document.getElementById('add-review-fab');
        if (addReviewBtn) {
            addReviewBtn.addEventListener('click', () => {
                this.openReviewForm();
            });
        }

        // Close review form
        const closeFormBtn = document.getElementById('close-review-form');
        if (closeFormBtn) {
            closeFormBtn.addEventListener('click', () => {
                this.closeReviewForm();
            });
        }
    },

    openReviews(parkingId) {
        this.currentParkingId = parkingId;
        window.App.navigateTo('reviews');
        this.renderReviews(parkingId);

        // Update header logic if needed
        const parkingName = window.Parking.getParkingName(parkingId);
        const titleEl = document.getElementById('reviews-parking-name');
        if (titleEl) titleEl.textContent = parkingName;
    },

    renderReviews(parkingId) {
        const list = document.getElementById('reviews-list');
        if (!list) return;

        const reviews = this.reviews[parkingId] || [];

        // Calculate stats
        const avg = this.getAverageRating(parkingId);
        const count = reviews.length;

        // Update stats header
        document.getElementById('reviews-avg-rating').textContent = avg.toFixed(1);
        document.getElementById('reviews-count').textContent = `${count} отзыва`;
        this.renderStars('reviews-avg-stars', avg);

        if (reviews.length === 0) {
            list.innerHTML = `
                <div class="empty-state">
                    <p>Нет отзывов. Будьте первым!</p>
                </div>
            `;
            return;
        }

        list.innerHTML = reviews.map(r => `
            <div class="review-card">
                <div class="review-header">
                    <span class="review-user">${r.user}</span>
                    <span class="review-date">${Utils.formatDate(new Date(r.date))}</span>
                </div>
                <div class="review-rating">${this.getStarsHtml(r.rating)}</div>
                <div class="review-text">${r.text}</div>
            </div>
        `).join('');
    },

    getAverageRating(parkingId) {
        const reviews = this.reviews[parkingId];
        if (!reviews || reviews.length === 0) return 0;
        const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
        return sum / reviews.length;
    },

    renderStars(elementId, rating) {
        const el = document.getElementById(elementId);
        if (el) {
            el.innerHTML = this.getStarsHtml(rating);
        }
    },

    getStarsHtml(rating) {
        let html = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.round(rating)) {
                html += '<span class="star filled">★</span>';
            } else {
                html += '<span class="star">☆</span>';
            }
        }
        return html;
    },

    setRating(rating) {
        this.currentRating = rating;
        document.querySelectorAll('.star-rating-input span').forEach(star => {
            const val = parseInt(star.dataset.rating);
            if (val <= rating) {
                star.classList.add('active');
                star.textContent = '★';
            } else {
                star.classList.remove('active');
                star.textContent = '☆';
            }
        });
    },

    openReviewForm() {
        const modal = document.getElementById('review-form-modal');
        if (modal) {
            modal.style.display = 'flex';
            this.setRating(0);
            document.getElementById('review-text').value = '';
        }
    },

    closeReviewForm() {
        const modal = document.getElementById('review-form-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    },

    submitReview() {
        if (!this.currentRating) {
            Notifications.error('Поставьте оценку');
            return;
        }

        const text = document.getElementById('review-text').value;
        if (!text.trim()) {
            Notifications.error('Напишите отзыв');
            return;
        }

        const newReview = {
            id: Date.now(),
            user: 'Я', // In real app, get from Auth
            rating: this.currentRating,
            date: new Date().toISOString(),
            text: text.trim()
        };

        if (!this.reviews[this.currentParkingId]) {
            this.reviews[this.currentParkingId] = [];
        }

        this.reviews[this.currentParkingId].unshift(newReview);

        // Save to specific storage key for user's reviews if needed, or just keep in memory/mock persistence
        // For this demo, let's just save to localStorage locally
        const saved = Utils.loadFromStorage('smartparking_reviews') || {};
        if (!saved[this.currentParkingId]) saved[this.currentParkingId] = [];
        saved[this.currentParkingId].unshift(newReview);
        Utils.saveToStorage('smartparking_reviews', saved);

        Notifications.success('Отзыв опубликован');
        this.closeReviewForm();
        this.renderReviews(this.currentParkingId);
    }
};

window.Reviews = Reviews;
