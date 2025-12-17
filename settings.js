// Settings management for Smart Parking

const Settings = {
    init() {
        this.setupEventListeners();
        this.loadSettings();
    },

    setupEventListeners() {
        // Settings button
        const settingsBtn = document.getElementById('settings-btn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                window.App.navigateTo('settings');
                this.updateSettingsUI();
            });
        }

        // Settings back button
        const settingsBackBtn = document.getElementById('settings-back-btn');
        if (settingsBackBtn) {
            settingsBackBtn.addEventListener('click', () => {
                window.App.navigateTo('profile');
            });
        }

        // Language options
        document.querySelectorAll('.settings-option[data-lang]').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                this.changeLanguage(lang);
            });
        });

        // Theme options
        document.querySelectorAll('.settings-option[data-theme]').forEach(btn => {
            btn.addEventListener('click', () => {
                const theme = btn.dataset.theme;
                this.changeTheme(theme);
            });
        });

        // Notification toggles
        const pushToggle = document.getElementById('push-toggle');
        if (pushToggle) {
            pushToggle.addEventListener('change', (e) => {
                this.togglePushNotifications(e.target.checked);
            });
        }

        const soundToggle = document.getElementById('sound-toggle');
        if (soundToggle) {
            soundToggle.addEventListener('change', (e) => {
                this.toggleSoundNotifications(e.target.checked);
            });
        }
    },

    loadSettings() {
        // Load notification settings
        const pushEnabled = Utils.loadFromStorage('smartparking_push_notifications');
        const soundEnabled = Utils.loadFromStorage('smartparking_sound_notifications');

        const pushToggle = document.getElementById('push-toggle');
        const soundToggle = document.getElementById('sound-toggle');

        if (pushToggle) pushToggle.checked = pushEnabled !== false;
        if (soundToggle) soundToggle.checked = soundEnabled !== false;
    },

    changeLanguage(lang) {
        if (window.i18n) {
            i18n.setLanguage(lang);

            // Update UI
            this.updateSettingsUI();

            // Show success notification with language name
            const languageNames = {
                ru: 'Русский',
                en: 'English',
                ky: 'Кыргызча'
            };

            setTimeout(() => {
                Notifications.success(`✓ ${languageNames[lang]}`);
            }, 100);
        }
    },

    changeTheme(theme) {
        if (window.Theme) {
            if (theme === 'auto') {
                // Auto theme - detect system preference
                const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                Theme.applyTheme(prefersDark ? 'dark' : 'light');
                Utils.saveToStorage('smartparking_theme', 'auto');
            } else {
                Theme.applyTheme(theme);
                Utils.saveToStorage('smartparking_theme', theme);
            }

            // Update UI
            this.updateSettingsUI();

            // Show success notification
            Notifications.success(i18n.t('settings.themeChanged'));
        }
    },

    togglePushNotifications(enabled) {
        Utils.saveToStorage('smartparking_push_notifications', enabled);

        if (enabled) {
            // Request permission if not granted
            if ('Notification' in window && Notification.permission === 'default') {
                Notification.requestPermission();
            }
            Notifications.success('✓ Push-уведомления включены');
        } else {
            Notifications.info('Push-уведомления отключены');
        }
    },

    toggleSoundNotifications(enabled) {
        Utils.saveToStorage('smartparking_sound_notifications', enabled);

        if (enabled) {
            Notifications.success('✓ Звуковые уведомления включены');
        } else {
            Notifications.info('Звуковые уведомления отключены');
        }
    },

    updateSettingsUI() {
        // Update language options
        document.querySelectorAll('.settings-option[data-lang]').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === i18n.currentLang) {
                btn.classList.add('active');
            }
        });

        // Update theme options
        const savedTheme = Utils.loadFromStorage('smartparking_theme') || 'light';
        document.querySelectorAll('.settings-option[data-theme]').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.theme === savedTheme) {
                btn.classList.add('active');
            } else if (savedTheme === 'auto' && btn.dataset.theme === 'auto') {
                btn.classList.add('active');
            } else if (!savedTheme && btn.dataset.theme === Theme.currentTheme) {
                btn.classList.add('active');
            }
        });
    }
};

// Make Settings available globally
window.Settings = Settings;
