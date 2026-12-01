// Doctor Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeDoctorDashboard();
});

function initializeDoctorDashboard() {
    // Load dashboard data
    loadDoctorDashboardData();
    
    // Initialize timeline
    initializeTimeline();
    
    // Initialize quick actions
    initializeQuickActions();
    
    // Update stats with animation
    animateStats();
    
    console.log('Doctor dashboard initialized');
}

function loadDoctorDashboardData() {
    // Load doctor data from localStorage or API
    const userData = loadFromStorage('userSession');
    if (userData) {
        updateDoctorInfo(userData);
    }
    
    // Load today's appointments, messages, etc.
    loadTodaysAppointments();
    loadPatientStats();
    loadRecentMessages();
}

function updateDoctorInfo(userData) {
    // Update doctor name in navigation
    const doctorNameElements = document.querySelectorAll('[data-doctor-name]');
    doctorNameElements.forEach(element => {
        element.textContent = userData.name || 'Doctor';
    });
}

function loadTodaysAppointments() {
    // Demo appointments for today
    const todaysAppointments = [
        {
            id: 'apt-001',
            patient: 'John Doe',
            type: 'Cardiology Consultation',
            time: '9:00 AM - 9:30 AM',
            status: 'completed'
        },
        {
            id: 'apt-002',
            patient: 'Jane Smith',
            type: 'Follow-up Visit',
            time: '10:00 AM - 10:30 AM',
            status: 'in-progress'
        },
        {
            id: 'apt-003',
            patient: 'Michael Brown',
            type: 'General Checkup',
            time: '11:00 AM - 11:30 AM',
            status: 'upcoming'
        },
        {
            id: 'apt-004',
            patient: 'Sarah Wilson',
            type: 'Video Consultation',
            time: '2:00 PM - 2:30 PM',
            status: 'scheduled'
        }
    ];
    
    // Update today's appointments count
    updateStatCard('todays-appointments', todaysAppointments.length);
    
    // Update timeline
    updateTimeline(todaysAppointments);
}

function loadPatientStats() {
    // Demo patient statistics
    const stats = {
        totalPatients: 245,
        unreadMessages: 5,
        averageRating: 4.9
    };
    
    updateStatCard('total-patients', stats.totalPatients);
    updateStatCard('unread-messages', stats.unreadMessages);
    updateStatCard('average-rating', stats.averageRating);
}

function loadRecentMessages() {
    // Demo recent messages
    const messages = [
        {
            from: 'John Doe',
            preview: 'Thank you for the consultation...',
            time: '2 hours ago',
            unread: true
        },
        {
            from: 'Jane Smith',
            preview: 'I have some questions about...',
            time: '4 hours ago',
            unread: true
        },
        {
            from: 'Sarah Wilson',
            preview: 'Prescription refill request',
            time: '1 day ago',
            unread: true
        }
    ];
    
    // Update messages in the sidebar
    updateRecentMessages(messages);
}

function updateStatCard(cardType, value) {
    const statCards = {
        'todays-appointments': '.border-left-primary .h5',
        'total-patients': '.border-left-success .h5',
        'unread-messages': '.border-left-info .h5',
        'average-rating': '.border-left-warning .h5'
    };
    
    const selector = statCards[cardType];
    if (selector) {
        const element = document.querySelector(selector);
        if (element) {
            if (cardType === 'average-rating') {
                element.textContent = value.toFixed(1);
            } else {
                animateValue(element, parseInt(element.textContent) || 0, value, 1000);
            }
        }
    }
}

function updateTimeline(appointments) {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;
    
    // Clear existing timeline items (keep demo ones for now)
    // timeline.innerHTML = '';
    
    appointments.forEach(appointment => {
        const timelineItem = createTimelineItem(appointment);
        // timeline.appendChild(timelineItem);
    });
}

function createTimelineItem(appointment) {
    const item = document.createElement('div');
    item.className = 'timeline-item';
    
    const statusColors = {
        'completed': 'success',
        'in-progress': 'primary',
        'upcoming': 'warning',
        'scheduled': 'info'
    };
    
    const statusColor = statusColors[appointment.status] || 'secondary';
    
    item.innerHTML = `
        <div class="timeline-marker bg-${statusColor}"></div>
        <div class="timeline-content">
            <div class="d-flex justify-content-between align-items-start">
                <div>
                    <h6 class="mb-1">${appointment.patient}</h6>
                    <p class="text-muted mb-1">${appointment.type}</p>
                    <small class="text-${statusColor}">${appointment.time}</small>
                </div>
                <span class="badge bg-${statusColor}">${capitalizeFirst(appointment.status.replace('-', ' '))}</span>
            </div>
        </div>
    `;
    
    return item;
}

function updateRecentMessages(messages) {
    const messagesList = document.querySelector('.card-body .list-group-flush');
    if (!messagesList) return;
    
    // Update unread count badges
    messages.forEach((message, index) => {
        const messageItem = messagesList.children[index];
        if (messageItem && message.unread) {
            const badge = messageItem.querySelector('.badge');
            if (badge) {
                badge.textContent = '1';
                badge.classList.add('bg-primary');
            }
        }
    });
}

function initializeTimeline() {
    // Add click handlers for timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            // Handle timeline item click
            const patientName = this.querySelector('h6').textContent;
            showToast(`Opening details for ${patientName}`, 'info');
        });
    });
}

function initializeQuickActions() {
    // Quick action button handlers
    const quickActionButtons = document.querySelectorAll('.card .btn-outline-primary, .card .btn-outline-success, .card .btn-outline-info, .card .btn-outline-warning');
    
    quickActionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.trim().toLowerCase();
            handleQuickAction(action);
        });
    });
}

function handleQuickAction(action) {
    switch (action) {
        case 'start video call':
            showToast('Starting video call...', 'info');
            // Implement video call functionality
            break;
        case 'create prescription':
            showToast('Opening prescription form...', 'info');
            // Implement prescription creation
            break;
        case 'add notes':
            showToast('Opening notes editor...', 'info');
            // Implement notes functionality
            break;
        case 'block time slot':
            showToast('Opening availability settings...', 'info');
            // Implement time blocking
            break;
        default:
            console.log('Unknown quick action:', action);
    }
}

function animateStats() {
    // Animate all stat numbers on page load
    const statElements = document.querySelectorAll('.h5.mb-0.font-weight-bold');
    
    statElements.forEach(element => {
        const finalValue = parseFloat(element.textContent) || 0;
        element.textContent = '0';
        
        setTimeout(() => {
            if (element.textContent.includes('.')) {
                // Handle decimal values (like ratings)
                animateDecimalValue(element, 0, finalValue, 2000);
            } else {
                animateValue(element, 0, finalValue, 2000);
            }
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

function animateDecimalValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = progress * (end - start) + start;
        element.textContent = currentValue.toFixed(1);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Appointment management functions
function startVideoCall(appointmentId) {
    showToast('Initiating video call...', 'info');
    // Implement video call functionality
}

function addPatientNotes(patientId) {
    showToast('Opening patient notes...', 'info');
    // Implement notes functionality
}

function createPrescription(patientId) {
    showToast('Opening prescription form...', 'info');
    // Implement prescription creation
}

// Utility functions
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
window.startVideoCall = startVideoCall;
window.addPatientNotes = addPatientNotes;
window.createPrescription = createPrescription;