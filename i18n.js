// Internationalization (i18n) module for Smart Parking
// Supports: Russian (ru), English (en), Kyrgyz (ky)

const i18n = {
    currentLang: 'ru',

    translations: {
        ru: {
            // Common
            common: {
                back: 'Назад',
                next: 'Далее',
                cancel: 'Отмена',
                confirm: 'Подтвердить',
                save: 'Сохранить',
                delete: 'Удалить',
                edit: 'Изменить',
                close: 'Закрыть',
                loading: 'Загрузка...',
                error: 'Ошибка',
                success: 'Успешно',
                search: 'Поиск',
                filter: 'Фильтр',
                all: 'Все'
            },

            // Login screen
            login: {
                title: 'Smart Parking',
                subtitle: 'Умная парковка в Бишкеке',
                phone: 'Номер телефона',
                phonePlaceholder: '+996 XXX XXX XXX',
                phoneHint: 'Введите номер телефона для входа',
                sendCode: 'Получить код'
            },

            // Verification
            verify: {
                title: 'Подтверждение',
                sentTo: 'Код отправлен на номер',
                code: 'Код из SMS',
                codePlaceholder: 'XXXX',
                codeHint: 'Для демо используйте код:',
                verify: 'Подтвердить',
                resend: 'Отправить код повторно'
            },

            // Home screen
            home: {
                title: 'Smart Parking',
                welcome: 'Найдите парковку',
                subtitle: 'Быстро и удобно',
                availableSpots: 'Свободных мест',
                parkings: 'Парковок',
                activeBooking: 'Активная парковка',
                findParking: 'Найти парковку',
                viewDetails: 'Подробнее',
                favorites: 'Избранные',
                viewOnMap: 'Показать на карте'
            },

            // Parking list
            parkingList: {
                title: 'Выбор парковки',
                allAreas: 'Все районы',
                center: 'Центр',
                south: 'Южные районы',
                north: 'Северные районы',
                spots: 'мест',
                perHour: 'за час',
                showFavorites: 'Только избранные',
                showAll: 'Показать все'
            },

            // Spot selection
            spotSelection: {
                title: 'Парковка',
                duration: 'Длительность парковки',
                hour: 'час',
                hours: 'часа',
                hours2: 'часов',
                spot: 'Место:',
                time: 'Время:',
                total: 'Итого:',
                notSelected: 'Не выбрано',
                proceedPayment: 'Перейти к оплате',
                extendParking: 'Продлить парковку'
            },

            // Payment
            payment: {
                title: 'Оплата',
                completeIn: 'Завершите оплату в течение',
                details: 'Детали бронирования',
                parking: 'Парковка:',
                spot: 'Место:',
                duration: 'Время:',
                toPay: 'К оплате:',
                methods: 'Способ оплаты',
                card: 'Банковская карта',
                cardDesc: 'Visa, MasterCard, Элкарт',
                wallet: 'Электронный кошелек',
                walletDesc: 'MBank, ЭЛСОМ',
                balance: 'Баланс кошелька',
                balanceDesc: 'Оплатить с баланса',
                cardNumber: 'Номер карты',
                expiry: 'Срок',
                cvv: 'CVV',
                saveCard: 'Сохранить карту',
                savedCards: 'Сохраненные карты',
                pay: 'Оплатить',
                usePromo: 'Использовать промокод',
                promoPlaceholder: 'Введите промокод',
                apply: 'Применить'
            },

            // Confirmation
            confirmation: {
                title: 'Парковка забронирована!',
                subtitle: 'Ваше место готово',
                qrHint: 'Покажите этот QR-код на въезде',
                parking: 'Парковка',
                spot: 'Место',
                time: 'Время',
                until: 'До',
                goHome: 'На главную'
            },

            // Profile
            profile: {
                title: 'Профиль',
                user: 'Пользователь Smart Parking',
                totalParkings: 'Парковок',
                totalSpent: 'Потрачено (сом)',
                history: 'История парковок',
                emptyHistory: 'История пуста',
                statistics: 'Статистика',
                vehicles: 'Мои автомобили',
                settings: 'Настройки',
                logout: 'Выйти',
                language: 'Язык',
                theme: 'Тема',
                light: 'Светлая',
                dark: 'Темная'
            },

            // Notifications
            notifications: {
                codeSent: 'Код отправлен на ваш номер',
                invalidCode: 'Неверный код. Попробуйте снова',
                loginSuccess: 'Вход выполнен успешно',
                invalidPhone: 'Введите корректный номер телефона',
                enterCode: 'Введите 4-значный код',
                bookingConfirmed: 'Парковка забронирована',
                paymentSuccess: 'Оплата прошла успешно',
                paymentFailed: 'Ошибка оплаты. Попробуйте снова',
                parkingExpiring: 'Парковка заканчивается через',
                parkingEnded: 'Время парковки истекло',
                addedToFavorites: 'Добавлено в избранное',
                removedFromFavorites: 'Удалено из избранного',
                cardSaved: 'Карта сохранена',
                promoApplied: 'Промокод применен',
                promoInvalid: 'Неверный промокод',
                minutes: 'минут'
            },

            // Map
            map: {
                title: 'Карта парковок',
                myLocation: 'Моя локация',
                available: 'Свободно',
                busy: 'Занято',
                full: 'Заполнено'
            },

            // Favorites
            favorites: {
                title: 'Избранные парковки',
                empty: 'Нет избранных парковок',
                addToFavorites: 'В избранное',
                removeFromFavorites: 'Удалить из избранного'
            },

            // Vehicles
            vehicles: {
                title: 'Мои автомобили',
                add: 'Добавить автомобиль',
                brand: 'Марка',
                model: 'Модель',
                plateNumber: 'Госномер',
                color: 'Цвет',
                empty: 'Нет добавленных автомобилей'
            },

            // Settings
            settings: {
                languageDesc: 'Выберите язык интерфейса',
                themeDesc: 'Выберите тему оформления',
                auto: 'Авто',
                notifications: 'Уведомления',
                notificationsDesc: 'Управление уведомлениями',
                pushNotifications: 'Push-уведомления',
                pushDesc: 'Получать уведомления о парковке',
                soundNotifications: 'Звуковые уведомления',
                soundDesc: 'Воспроизводить звук при уведомлениях',
                languageChanged: 'Язык изменен на Русский',
                languageChanged: 'Язык изменен на Русский',
                themeChanged: 'Тема изменена'
            },

            // Wallet
            wallet: {
                title: 'Кошелек',
                balance: 'Баланс',
                topup: 'Пополнить',
                history: 'История',
                topupSuccess: 'Баланс пополнен',
                paymentSuccess: 'Оплачено с баланса',
                insufficientFunds: 'Недостаточно средств'
            },

            // Promo
            promo: {
                title: 'Промокод',
                enter: 'Введите промокод',
                apply: 'Применить',
                applied: 'Промокод применен',
                invalid: 'Неверный промокод',
                applied: 'Промокод применен',
                invalid: 'Неверный промокод',
                used: 'Промокод уже использован'
            },

            // Reviews
            reviews: {
                title: 'Отзывы',
                leaveReview: 'Оставить отзыв',
                submit: 'Отправить',
                avgRating: 'средняя оценка',
                count: 'отзывов',
                noReviews: 'Нет отзывов',
                success: 'Отзыв опубликован',
                enterText: 'Напишите отзыв',
                selectRating: 'Поставьте оценку'
            }
        },

        en: {
            // Common
            common: {
                back: 'Back',
                next: 'Next',
                cancel: 'Cancel',
                confirm: 'Confirm',
                save: 'Save',
                delete: 'Delete',
                edit: 'Edit',
                close: 'Close',
                loading: 'Loading...',
                error: 'Error',
                success: 'Success',
                search: 'Search',
                filter: 'Filter',
                all: 'All'
            },

            // Login screen
            login: {
                title: 'Smart Parking',
                subtitle: 'Smart parking in Bishkek',
                phone: 'Phone Number',
                phonePlaceholder: '+996 XXX XXX XXX',
                phoneHint: 'Enter your phone number to login',
                sendCode: 'Get Code'
            },

            // Verification
            verify: {
                title: 'Verification',
                sentTo: 'Code sent to',
                code: 'SMS Code',
                codePlaceholder: 'XXXX',
                codeHint: 'For demo use code:',
                verify: 'Verify',
                resend: 'Resend Code'
            },

            // Home screen
            home: {
                title: 'Smart Parking',
                welcome: 'Find Parking',
                subtitle: 'Fast and convenient',
                availableSpots: 'Available Spots',
                parkings: 'Parkings',
                activeBooking: 'Active Parking',
                findParking: 'Find Parking',
                viewDetails: 'Details',
                favorites: 'Favorites',
                viewOnMap: 'Show on Map'
            },

            // Parking list
            parkingList: {
                title: 'Select Parking',
                allAreas: 'All Areas',
                center: 'Center',
                south: 'South',
                north: 'North',
                spots: 'spots',
                perHour: 'per hour',
                showFavorites: 'Favorites Only',
                showAll: 'Show All'
            },

            // Spot selection
            spotSelection: {
                title: 'Parking',
                duration: 'Parking Duration',
                hour: 'hour',
                hours: 'hours',
                hours2: 'hours',
                spot: 'Spot:',
                time: 'Time:',
                total: 'Total:',
                notSelected: 'Not Selected',
                proceedPayment: 'Proceed to Payment',
                extendParking: 'Extend Parking'
            },

            // Payment
            payment: {
                title: 'Payment',
                completeIn: 'Complete payment within',
                details: 'Booking Details',
                parking: 'Parking:',
                spot: 'Spot:',
                duration: 'Time:',
                toPay: 'To Pay:',
                methods: 'Payment Method',
                card: 'Bank Card',
                cardDesc: 'Visa, MasterCard, Elcart',
                wallet: 'E-Wallet',
                walletDesc: 'MBank, ELSOM',
                balance: 'Wallet Balance',
                balanceDesc: 'Pay with balance',
                cardNumber: 'Card Number',
                expiry: 'Expiry',
                cvv: 'CVV',
                saveCard: 'Save Card',
                savedCards: 'Saved Cards',
                pay: 'Pay',
                usePromo: 'Use Promo Code',
                promoPlaceholder: 'Enter promo code',
                apply: 'Apply'
            },

            // Confirmation
            confirmation: {
                title: 'Parking Booked!',
                subtitle: 'Your spot is ready',
                qrHint: 'Show this QR code at entrance',
                parking: 'Parking',
                spot: 'Spot',
                time: 'Time',
                until: 'Until',
                goHome: 'Go Home'
            },

            // Profile
            profile: {
                title: 'Profile',
                user: 'Smart Parking User',
                totalParkings: 'Parkings',
                totalSpent: 'Spent (som)',
                history: 'Parking History',
                emptyHistory: 'No history',
                statistics: 'Statistics',
                vehicles: 'My Vehicles',
                settings: 'Settings',
                logout: 'Logout',
                language: 'Language',
                theme: 'Theme',
                light: 'Light',
                dark: 'Dark'
            },

            // Notifications
            notifications: {
                codeSent: 'Code sent to your number',
                invalidCode: 'Invalid code. Try again',
                loginSuccess: 'Login successful',
                invalidPhone: 'Enter valid phone number',
                enterCode: 'Enter 4-digit code',
                bookingConfirmed: 'Parking booked',
                paymentSuccess: 'Payment successful',
                paymentFailed: 'Payment failed. Try again',
                parkingExpiring: 'Parking expires in',
                parkingEnded: 'Parking time expired',
                addedToFavorites: 'Added to favorites',
                removedFromFavorites: 'Removed from favorites',
                cardSaved: 'Card saved',
                promoApplied: 'Promo code applied',
                promoInvalid: 'Invalid promo code',
                minutes: 'minutes'
            },

            // Map
            map: {
                title: 'Parking Map',
                myLocation: 'My Location',
                available: 'Available',
                busy: 'Busy',
                full: 'Full'
            },

            // Favorites
            favorites: {
                title: 'Favorite Parkings',
                empty: 'No favorite parkings',
                addToFavorites: 'Add to Favorites',
                removeFromFavorites: 'Remove from Favorites'
            },

            // Vehicles
            vehicles: {
                title: 'My Vehicles',
                add: 'Add Vehicle',
                brand: 'Brand',
                model: 'Model',
                plateNumber: 'Plate Number',
                color: 'Color',
                empty: 'No vehicles added'
            },

            // Settings
            settings: {
                languageDesc: 'Select interface language',
                themeDesc: 'Select theme',
                auto: 'Auto',
                notifications: 'Notifications',
                notificationsDesc: 'Manage notifications',
                pushNotifications: 'Push notifications',
                pushDesc: 'Receive parking notifications',
                soundNotifications: 'Sound notifications',
                soundDesc: 'Play sound for notifications',
                languageChanged: 'Language changed to English',
                languageChanged: 'Language changed to English',
                themeChanged: 'Theme changed'
            },

            // Wallet
            wallet: {
                title: 'Wallet',
                balance: 'Balance',
                topup: 'Top Up',
                history: 'History',
                topupSuccess: 'Balance topped up',
                paymentSuccess: 'Paid from balance',
                insufficientFunds: 'Insufficient funds'
            },

            // Promo
            promo: {
                title: 'Promo Code',
                enter: 'Enter promo code',
                apply: 'Apply',
                applied: 'Promo code applied',
                invalid: 'Invalid promo code',
                applied: 'Promo code applied',
                invalid: 'Invalid promo code',
                used: 'Promo code already used'
            },

            // Reviews
            reviews: {
                title: 'Reviews',
                leaveReview: 'Leave Review',
                submit: 'Submit',
                avgRating: 'average rating',
                count: 'reviews',
                noReviews: 'No reviews',
                success: 'Review published',
                enterText: 'Write a review',
                selectRating: 'Select rating'
            }
        },

        ky: {
            // Common
            common: {
                back: 'Артка',
                next: 'Кийинки',
                cancel: 'Жокко чыгаруу',
                confirm: 'Ырастоо',
                save: 'Сактоо',
                delete: 'Өчүрүү',
                edit: 'Өзгөртүү',
                close: 'Жабуу',
                loading: 'Жүктөлүүдө...',
                error: 'Ката',
                success: 'Ийгиликтүү',
                search: 'Издөө',
                filter: 'Чыпка',
                all: 'Баары'
            },

            // Login screen
            login: {
                title: 'Smart Parking',
                subtitle: 'Бишкектеги акылдуу токтотмо',
                phone: 'Телефон номери',
                phonePlaceholder: '+996 XXX XXX XXX',
                phoneHint: 'Кирүү үчүн телефон номериңизди киргизиңиз',
                sendCode: 'Код алуу'
            },

            // Verification
            verify: {
                title: 'Ырастоо',
                sentTo: 'Код жөнөтүлдү',
                code: 'SMS коду',
                codePlaceholder: 'XXXX',
                codeHint: 'Демо үчүн кодду колдонуңуз:',
                verify: 'Ырастоо',
                resend: 'Кодду кайра жөнөтүү'
            },

            // Home screen
            home: {
                title: 'Smart Parking',
                welcome: 'Токтотмо табуу',
                subtitle: 'Тез жана ыңгайлуу',
                availableSpots: 'Бош орундар',
                parkings: 'Токтотмолор',
                activeBooking: 'Активдүү токтотмо',
                findParking: 'Токтотмо табуу',
                viewDetails: 'Толук маалымат',
                favorites: 'Тандалмалар',
                viewOnMap: 'Картада көрсөтүү'
            },

            // Parking list
            parkingList: {
                title: 'Токтотмо тандоо',
                allAreas: 'Бардык аймактар',
                center: 'Борбор',
                south: 'Түштүк',
                north: 'Түндүк',
                spots: 'орун',
                perHour: 'саатына',
                showFavorites: 'Тандалмалар гана',
                showAll: 'Баарын көрсөтүү'
            },

            // Spot selection
            spotSelection: {
                title: 'Токтотмо',
                duration: 'Токтотмо убактысы',
                hour: 'саат',
                hours: 'саат',
                hours2: 'саат',
                spot: 'Орун:',
                time: 'Убакыт:',
                total: 'Жалпы:',
                notSelected: 'Тандалган жок',
                proceedPayment: 'Төлөмгө өтүү',
                extendParking: 'Токтотмону узартуу'
            },

            // Payment
            payment: {
                title: 'Төлөм',
                completeIn: 'Төлөмдү аяктаңыз',
                details: 'Брондоо маалыматы',
                parking: 'Токтотмо:',
                spot: 'Орун:',
                duration: 'Убакыт:',
                toPay: 'Төлөө:',
                methods: 'Төлөм ыкмасы',
                card: 'Банк картасы',
                cardDesc: 'Visa, MasterCard, Элкарт',
                wallet: 'Электрондук капчык',
                walletDesc: 'MBank, ЭЛСОМ',
                balance: 'Капчык балансы',
                balanceDesc: 'Баланстан төлөө',
                cardNumber: 'Карта номери',
                expiry: 'Мөөнөт',
                cvv: 'CVV',
                saveCard: 'Картаны сактоо',
                savedCards: 'Сакталган карталар',
                pay: 'Төлөө',
                usePromo: 'Промокод колдонуу',
                promoPlaceholder: 'Промокодду киргизиңиз',
                apply: 'Колдонуу'
            },

            // Confirmation
            confirmation: {
                title: 'Токтотмо брондолду!',
                subtitle: 'Сиздин орун даяр',
                qrHint: 'Кирүүдө бул QR кодду көрсөтүңүз',
                parking: 'Токтотмо',
                spot: 'Орун',
                time: 'Убакыт',
                until: 'Чейин',
                goHome: 'Башкы бетке'
            },

            // Profile
            profile: {
                title: 'Профиль',
                user: 'Smart Parking колдонуучусу',
                totalParkings: 'Токтотмолор',
                totalSpent: 'Коротулган (сом)',
                history: 'Токтотмолор тарыхы',
                emptyHistory: 'Тарых бош',
                statistics: 'Статистика',
                vehicles: 'Менин унааларым',
                settings: 'Жөндөөлөр',
                logout: 'Чыгуу',
                language: 'Тил',
                theme: 'Тема',
                light: 'Жарык',
                dark: 'Караңгы'
            },

            // Notifications
            notifications: {
                codeSent: 'Код номериңизге жөнөтүлдү',
                invalidCode: 'Туура эмес код. Кайра аракет кылыңыз',
                loginSuccess: 'Кирүү ийгиликтүү',
                invalidPhone: 'Туура телефон номерин киргизиңиз',
                enterCode: '4 сандуу кодду киргизиңиз',
                bookingConfirmed: 'Токтотмо брондолду',
                paymentSuccess: 'Төлөм ийгиликтүү өттү',
                paymentFailed: 'Төлөм катасы. Кайра аракет кылыңыз',
                parkingExpiring: 'Токтотмо бүтөт',
                parkingEnded: 'Токтотмо убактысы бүттү',
                addedToFavorites: 'Тандалмаларга кошулду',
                removedFromFavorites: 'Тандалмалардан өчүрүлдү',
                cardSaved: 'Карта сакталды',
                promoApplied: 'Промокод колдонулду',
                promoInvalid: 'Туура эмес промокод',
                minutes: 'мүнөт'
            },

            // Map
            map: {
                title: 'Токтотмолор картасы',
                myLocation: 'Менин жайгашуум',
                available: 'Бош',
                busy: 'Бош эмес',
                full: 'Толук'
            },

            // Favorites
            favorites: {
                title: 'Тандалма токтотмолор',
                empty: 'Тандалма токтотмолор жок',
                addToFavorites: 'Тандалмаларга кошуу',
                removeFromFavorites: 'Тандалмалардан өчүрүү'
            },

            // Vehicles
            vehicles: {
                title: 'Менин унааларым',
                add: 'Унаа кошуу',
                brand: 'Марка',
                model: 'Модель',
                plateNumber: 'Мамлекеттик номер',
                color: 'Түс',
                empty: 'Унаалар кошулган жок'
            },

            // Settings
            settings: {
                languageDesc: 'Интерфейс тилин тандаңыз',
                themeDesc: 'Теманы тандаңыз',
                auto: 'Авто',
                notifications: 'Эскертүүлөр',
                notificationsDesc: 'Эскертүүлөрдү башкаруу',
                pushNotifications: 'Push-эскертүүлөр',
                pushDesc: 'Токтотмо жөнүндө эскертүүлөрдү алуу',
                soundNotifications: 'Үн эскертүүлөр',
                soundDesc: 'Эскертүүлөрдө үн кошуу',
                languageChanged: 'Тил Кыргызчага өзгөртүлдү',
                languageChanged: 'Тил Кыргызчага өзгөртүлдү',
                themeChanged: 'Тема өзгөртүлдү'
            },

            // Wallet
            wallet: {
                title: 'Капчык',
                balance: 'Баланс',
                topup: 'Толуктоо',
                history: 'Тарых',
                topupSuccess: 'Баланс толукталды',
                paymentSuccess: 'Баланстан төлөндү',
                insufficientFunds: 'К каражат жетишсиз'
            },

            // Promo
            promo: {
                title: 'Промокод',
                enter: 'Промокодду киргизиңиз',
                apply: 'Колдонуу',
                applied: 'Промокод колдонулду',
                invalid: 'Туура эмес промокод',
                applied: 'Промокод колдонулду',
                invalid: 'Туура эмес промокод',
                used: 'Промокод колдонулган'
            },

            // Reviews
            reviews: {
                title: 'Сын-пикирлер',
                leaveReview: 'Пикир калтыруу',
                submit: 'Жөнөтүү',
                avgRating: 'орточо баа',
                count: 'пикир',
                noReviews: 'Пикирлер жок',
                success: 'Пикир жарыяланды',
                enterText: 'Пикир жазыңыз',
                selectRating: 'Баа бериңиз'
            }
        }
    },

    init() {
        // Load saved language or detect browser language
        const savedLang = Utils.loadFromStorage('smartparking_lang');
        if (savedLang && this.translations[savedLang]) {
            this.currentLang = savedLang;
        } else {
            // Detect browser language
            const browserLang = navigator.language.split('-')[0];
            if (this.translations[browserLang]) {
                this.currentLang = browserLang;
            }
        }

        this.updateUI();
    },

    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            Utils.saveToStorage('smartparking_lang', lang);
            this.updateUI();

            // Reload dynamic content
            if (window.Parking) {
                window.Parking.renderParkingList();
            }

            Notifications.success(this.t('notifications.success'));
        }
    },

    t(key) {
        const keys = key.split('.');
        let value = this.translations[this.currentLang];

        for (const k of keys) {
            value = value[k];
            if (!value) {
                console.warn(`Translation not found: ${key}`);
                return key;
            }
        }

        return value;
    },

    updateUI() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.t(key);

            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.hasAttribute('placeholder')) {
                    element.placeholder = translation;
                } else {
                    element.value = translation;
                }
            } else {
                element.textContent = translation;
            }
        });

        // Update language selector
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === this.currentLang) {
                btn.classList.add('active');
            }
        });
    },

    formatDuration(hours) {
        if (this.currentLang === 'ru') {
            if (hours === 1) return `1 ${this.t('spotSelection.hour')}`;
            if (hours >= 2 && hours <= 4) return `${hours} ${this.t('spotSelection.hours')}`;
            return `${hours} ${this.t('spotSelection.hours2')}`;
        } else if (this.currentLang === 'ky') {
            return `${hours} ${this.t('spotSelection.hour')}`;
        } else {
            return hours === 1 ? `1 ${this.t('spotSelection.hour')}` : `${hours} ${this.t('spotSelection.hours')}`;
        }
    }
};

// Make i18n available globally
window.i18n = i18n;
