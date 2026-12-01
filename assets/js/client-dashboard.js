// Client Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeClientDashboard();
});

function initializeClientDashboard() {
    // Load dashboard data
    loadDashboardData();
    
    // Initialize quick actions
    initializeQuickActions();
    
    // Initialize modals
    initializeModals();
    
    // Update stats with animation
    animateStats();
    
    console.log('Client dashboard initialized');
}

function loadDashboardData() {
    // Load user data from localStorage or API
    const userData = loadFromStorage('userSession');
    if (userData) {
        updateUserInfo(userData);
    }
    
    // Load appointments, messages, etc.
    loadUpcomingAppointments();
    loadRecentMessages();
    loadNotifications();
}

function updateUserInfo(userData) {
    // Update user name in navigation
    const userNameElements = document.querySelectorAll('[data-user-name]');
    userNameElements.forEach(element => {
        element.textContent = userData.name || 'User';
    });
}

function loadUpcomingAppointments() {
    // Demo appointments data
    const appointments = [
        {
            id: 'apt-001',
            doctor: 'Dr. Sarah Johnson',
            specialty: 'Cardiology Consultation',
            date: 'Tomorrow, 10:00 AM',
            status: 'upcoming'
        },
        {
            id: 'apt-002',
            doctor: 'Dr. Michael Chen',
            specialty: 'Follow-up Visit',
            date: 'Dec 28, 2024, 2:30 PM',
            status: 'confirmed'
        }
    ];
    
    // Update appointments count
    updateStatCard('upcoming-appointments', appointments.length);
}

function loadRecentMessages() {
    // Demo messages data
    const messages = [
        {
            from: 'Dr. Sarah Johnson',
            preview: 'Your test results are ready...',
            time: '2 hours ago',
            unread: true
        },
        {
            from: 'Dr. Michael Chen',
            preview: 'Please remember to take...',
            time: '1 day ago',
            unread: false
        }
    ];
    
    // Update unread messages count
    const unreadCount = messages.filter(msg => msg.unread).length;
    updateStatCard('unread-messages', unreadCount);
}

function loadNotifications() {
    // Update notification badge
    const notificationBadge = document.querySelector('.nav-link[href="notifications.html"] .badge');
    if (notificationBadge) {
        notificationBadge.textContent = '3'; // Demo count
    }
}

function updateStatCard(cardType, value) {
    // Update stat cards with new values
    const statCards = {
        'upcoming-appointments': '.border-left-primary .h5',
        'completed-visits': '.border-left-success .h5',
        'unread-messages': '.border-left-info .h5',
        'favorite-doctors': '.border-left-warning .h5'
    };
    
    const selector = statCards[cardType];
    if (selector) {
        const element = document.querySelector(selector);
        if (element) {
            // Animate the value change
            animateValue(element, parseInt(element.textContent) || 0, value, 1000);
        }
    }
}

function animateStats() {
    // Animate all stat numbers on page load
    const statElements = document.querySelectorAll('.h5.mb-0.font-weight-bold');
    
    statElements.forEach(element => {
        const finalValue = parseInt(element.textContent) || 0;
        element.textContent = '0';
        
        setTimeout(() => {
            animateValue(element, 0, finalValue, 2000);
        }, 500);
    });
}

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function initializeQuickActions() {
    // Quick book modal functionality
    const quickBookModal = document.getElementById('quickBookModal');
    if (quickBookModal) {
        quickBookModal.addEventListener('show.bs.modal', function() {
            // Set minimum date to today
            const dateInput = document.getElementById('quickDate');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.min = today;
                dateInput.value = today;
            }
        });
    }
    
    // Quick action buttons
    const quickActionButtons = document.querySelectorAll('[data-quick-action]');
    quickActionButtons.forEach(button => {
        button.addEventListener('click', handleQuickAction);
    });
}

function initializeModals() {
    // Initialize all Bootstrap modals
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        new bootstrap.Modal(modal);
    });
}

function handleQuickAction(e) {
    const action = e.target.dataset.quickAction;
    
    switch (action) {
        case 'find-doctor':
            window.location.href = 'doctors.html';
            break;
        case 'book-appointment':
            window.location.href = 'reservations.html';
            break;
        case 'send-message':
            window.location.href = 'chat.html';
            break;
        default:
            console.log('Unknown quick action:', action);
    }
}

// Quick booking functionality
function submitQuickBooking() {
    const form = document.querySelector('#quickBookModal form');
    const formData = new FormData(form);
    
    // Validate form
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Get form values
    const booking = {
        doctor: document.getElementById('quickDoctor').value,
        date: document.getElementById('quickDate').value,
        time: document.getElementById('quickTime').value,
        reason: document.getElementById('quickReason').value
    };
    
    // Show loading state
    const submitBtn = document.querySelector('#quickBookModal .btn-primary');
    setLoadingState(submitBtn, true);
    
    // Simulate API call
    setTimeout(() => {
        // Save booking
        const bookings = loadFromStorage('quickBookings') || [];
        bookings.push({
            ...booking,
            id: 'qb-' + Date.now(),
            status: 'pending',
            createdAt: new Date().toISOString()
        });
        saveToStorage('quickBookings', bookings);
        
        // Show success message
        showToast('Quick booking request submitted!', 'success');
        
        // Hide modal and reset form
        const modal = bootstrap.Modal.getInstance(document.getElementById('quickBookModal'));
        modal.hide();
        form.reset();
        
        setLoadingState(submitBtn, false);
        
        // Update dashboard stats
        loadUpcomingAppointments();
    }, 2000);
}

// Appointment management functions
function rescheduleAppointment(appointmentId) {
    showToast('Redirecting to reschedule...', 'info');
    setTimeout(() => {
        window.location.href = `reservations.html?reschedule=${appointmentId}`;
    }, 1000);
}

function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        showToast('Appointment cancelled', 'warning');
        // Update UI to reflect cancellation
        const appointmentElement = document.querySelector(`[data-appointment-id="${appointmentId}"]`);
        if (appointmentElement) {
            appointmentElement.style.opacity = '0.5';
            appointmentElement.querySelector('.btn-group').innerHTML = '<span class="badge bg-secondary">Cancelled</span>';
        }
    }
}

// Utility functions
function setLoadingState(element, loading) {
    if (loading) {
        element.disabled = true;
        element.dataset.originalText = element.innerHTML;
        element.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
    } else {
        element.disabled = false;
        element.innerHTML = element.dataset.originalText || 'Submit';
    }
}

function showToast(message, type = 'info') {
    // Use global toast function if available
    if (window.showToast) {
        window.showToast(message, type);
    } else {
        // Create a simple toast fallback
        const toast = document.createElement('div');
        toast.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
        toast.style.zIndex = '9999';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

function loadFromStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

// Export functions for global access
window.submitQuickBooking = submitQuickBooking;
window.rescheduleAppointment = rescheduleAppointment;
window.cancelAppointment = cancelAppointment;