// Settings JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeSettings();
});

function initializeSettings() {
    // Initialize all forms
    initializeForms();
    
    // Initialize delete account confirmation
    initializeDeleteConfirmation();
    
    // Load saved settings
    loadSettings();
    
    console.log('Settings system initialized');
}

function initializeForms() {
    // Profile form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // Password form
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', handlePasswordUpdate);
    }

    // Notification form
    const notificationForm = document.getElementById('notificationForm');
    if (notificationForm) {
        notificationForm.addEventListener('submit', handleNotificationUpdate);
    }

    // Preferences form
    const preferencesForm = document.getElementById('preferencesForm');
    if (preferencesForm) {
        preferencesForm.addEventListener('submit', handlePreferencesUpdate);
    }

    // Password confirmation validation
    const confirmNewPassword = document.getElementById('confirmNewPassword');
    if (confirmNewPassword) {
        confirmNewPassword.addEventListener('input', validatePasswordMatch);
    }

    // Theme change handler
    const themeSelect = document.getElementById('theme');
    if (themeSelect) {
        themeSelect.addEventListener('change', handleThemeChange);
    }
}

function initializeDeleteConfirmation() {
    const deleteConfirmationInput = document.getElementById('deleteConfirmation');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');

    if (deleteConfirmationInput && confirmDeleteBtn) {
        deleteConfirmationInput.addEventListener('input', function() {
            const isValid = this.value === 'DELETE';
            confirmDeleteBtn.disabled = !isValid;
            
            if (isValid) {
                confirmDeleteBtn.classList.remove('btn-danger');
                confirmDeleteBtn.classList.add('btn-danger');
            }
        });

        confirmDeleteBtn.addEventListener('click', handleAccountDeletion);
    }
}

function loadSettings() {
    // Load settings from localStorage or API
    const savedSettings = loadFromStorage('userSettings') || getDefaultSettings();
    
    // Apply saved settings to form fields
    applySettingsToForm(savedSettings);
}

function getDefaultSettings() {
    return {
        profile: {
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@example.com',
            phone: '(555) 123-4567',
            dateOfBirth: '1990-01-15',
            gender: 'male',
            address: '123 Main Street\nNew York, NY 10001',
            emergencyContact: 'Jane Doe',
            emergencyPhone: '(555) 987-6543'
        },
        notifications: {
            appointmentEmail: true,
            appointmentSMS: true,
            appointmentPush: true,
            messageEmail: true,
            messageSMS: false,
            messagePush: true,
            reminderEmail: true,
            reminderSMS: true,
            reminderPush: true,
            quietHoursStart: '22:00',
            quietHoursEnd: '08:00'
        },
        preferences: {
            theme: 'light',
            language: 'en',
            timezone: 'America/New_York',
            dateFormat: 'MM/DD/YYYY',
            emailUpdates: true,
            healthTips: true,
            surveyInvites: false
        },
        privacy: {
            profileVisibility: 'doctors',
            medicalHistorySharing: true,
            analyticsSharing: true
        }
    };
}

function applySettingsToForm(settings) {
    // Profile settings
    if (settings.profile) {
        Object.keys(settings.profile).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                element.value = settings.profile[key];
            }
        });
    }

    // Notification settings
    if (settings.notifications) {
        Object.keys(settings.notifications).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'checkbox') {
                    element.checked = settings.notifications[key];
                } else {
                    element.value = settings.notifications[key];
                }
            }
        });
    }

    // Preference settings
    if (settings.preferences) {
        Object.keys(settings.preferences).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'checkbox') {
                    element.checked = settings.preferences[key];
                } else {
                    element.value = settings.preferences[key];
                }
            }
        });
    }

    // Privacy settings
    if (settings.privacy) {
        Object.keys(settings.privacy).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'checkbox') {
                    element.checked = settings.privacy[key];
                } else {
                    element.value = settings.privacy[key];
                }
            }
        });
    }
}

function handleProfileUpdate(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const profileData = {};
    
    // Collect form data
    ['firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'gender', 'address', 'emergencyContact', 'emergencyPhone'].forEach(field => {
        const element = document.getElementById(field);
        if (element) {
            profileData[field] = element.value;
        }
    });

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);

    // Simulate API call
    setTimeout(() => {
        // Save to localStorage
        const currentSettings = loadFromStorage('userSettings') || getDefaultSettings();
        currentSettings.profile = { ...currentSettings.profile, ...profileData };
        saveToStorage('userSettings', currentSettings);

        showToast('Profile updated successfully!', 'success');
        setLoadingState(submitBtn, false);
    }, 1500);
}

function handlePasswordUpdate(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;

    // Validate passwords
    if (newPassword !== confirmNewPassword) {
        showToast('New passwords do not match', 'danger');
        return;
    }

    if (newPassword.length < 8) {
        showToast('Password must be at least 8 characters long', 'danger');
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);

    // Simulate API call
    setTimeout(() => {
        showToast('Password updated successfully!', 'success');
        setLoadingState(submitBtn, false);
        
        // Clear form
        e.target.reset();
    }, 2000);
}

function handleNotificationUpdate(e) {
    e.preventDefault();
    
    const notificationData = {};
    
    // Collect notification preferences
    const checkboxes = e.target.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        notificationData[checkbox.id] = checkbox.checked;
    });

    // Collect time inputs
    const timeInputs = e.target.querySelectorAll('input[type="time"]');
    timeInputs.forEach(input => {
        notificationData[input.id] = input.value;
    });

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);

    // Simulate API call
    setTimeout(() => {
        // Save to localStorage
        const currentSettings = loadFromStorage('userSettings') || getDefaultSettings();
        currentSettings.notifications = { ...currentSettings.notifications, ...notificationData };
        saveToStorage('userSettings', currentSettings);

        showToast('Notification preferences updated!', 'success');
        setLoadingState(submitBtn, false);
    }, 1000);
}

function handlePreferencesUpdate(e) {
    e.preventDefault();
    
    const preferencesData = {};
    
    // Collect all form inputs
    const inputs = e.target.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (input.type === 'checkbox') {
            preferencesData[input.id] = input.checked;
        } else {
            preferencesData[input.id] = input.value;
        }
    });

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);

    // Simulate API call
    setTimeout(() => {
        // Save to localStorage
        const currentSettings = loadFromStorage('userSettings') || getDefaultSettings();
        currentSettings.preferences = { ...currentSettings.preferences, ...preferencesData };
        saveToStorage('userSettings', currentSettings);

        showToast('Preferences updated successfully!', 'success');
        setLoadingState(submitBtn, false);
    }, 1000);
}

function validatePasswordMatch() {
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;
    const confirmInput = document.getElementById('confirmNewPassword');

    if (confirmNewPassword && newPassword !== confirmNewPassword) {
        confirmInput.classList.add('is-invalid');
        
        // Add or update invalid feedback
        let feedback = confirmInput.parentNode.querySelector('.invalid-feedback');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            confirmInput.parentNode.appendChild(feedback);
        }
        feedback.textContent = 'Passwords do not match';
    } else {
        confirmInput.classList.remove('is-invalid');
        const feedback = confirmInput.parentNode.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.remove();
        }
    }
}

function handleThemeChange(e) {
    const theme = e.target.value;
    
    // Apply theme immediately
    applyTheme(theme);
    
    // Save preference
    const currentSettings = loadFromStorage('userSettings') || getDefaultSettings();
    currentSettings.preferences.theme = theme;
    saveToStorage('userSettings', currentSettings);
    
    showToast(`Theme changed to ${theme}`, 'info');
}

function applyTheme(theme) {
    const body = document.body;
    
    // Remove existing theme classes
    body.classList.remove('theme-light', 'theme-dark');
    
    if (theme === 'dark') {
        body.classList.add('theme-dark');
    } else if (theme === 'light') {
        body.classList.add('theme-light');
    } else if (theme === 'auto') {
        // Use system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        body.classList.add(prefersDark ? 'theme-dark' : 'theme-light');
    }
}

function handleAccountDeletion() {
    const confirmationInput = document.getElementById('deleteConfirmation');
    
    if (confirmationInput.value !== 'DELETE') {
        showToast('Please type DELETE to confirm', 'danger');
        return;
    }

    // Show loading state
    const deleteBtn = document.getElementById('confirmDeleteBtn');
    setLoadingState(deleteBtn, true);

    // Simulate API call
    setTimeout(() => {
        // Clear all user data
        localStorage.clear();
        
        showToast('Account deleted successfully', 'info');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = '../index.html';
        }, 2000);
    }, 3000);
}

// Utility functions
function setLoadingState(element, loading) {
    if (loading) {
        element.disabled = true;
        element.dataset.originalText = element.innerHTML;
        element.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Saving...';
    } else {
        element.disabled = false;
        element.innerHTML = element.dataset.originalText || 'Save';
    }
}

function showToast(message, type = 'info') {
    // Use global toast function if available
    if (window.showToast) {
        window.showToast(message, type);
    } else {
        alert(message); // Fallback
    }
}

function loadFromStorage(key) {
    // Use global storage function if available
    if (window.loadFromStorage) {
        return window.loadFromStorage(key);
    }
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

function saveToStorage(key, data) {
    // Use global storage function if available
    if (window.saveToStorage) {
        return window.saveToStorage(key, data);
    }
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    const savedSettings = loadFromStorage('userSettings');
    if (savedSettings && savedSettings.preferences && savedSettings.preferences.theme) {
        applyTheme(savedSettings.preferences.theme);
    }
});