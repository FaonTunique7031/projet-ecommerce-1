// Reservations/Appointments JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeReservations();
});

function initializeReservations() {
    // Initialize date picker with minimum date as today
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('appointmentDate');
    if (dateInput) {
        dateInput.min = today;
    }

    // Initialize rating system
    initializeRatingSystem();
    
    // Load appointments data
    loadAppointments();
    
    console.log('Reservations system initialized');
}

function initializeRatingSystem() {
    const ratingStars = document.querySelectorAll('.rating-input i');
    let selectedRating = 0;

    ratingStars.forEach(star => {
        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.dataset.rating);
            highlightStars(rating);
        });

        star.addEventListener('mouseout', function() {
            highlightStars(selectedRating);
        });

        star.addEventListener('click', function() {
            selectedRating = parseInt(this.dataset.rating);
            highlightStars(selectedRating);
            // Store rating for form submission
            document.getElementById('selectedRating').value = selectedRating;
        });
    });

    // Add hidden input for rating
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm && !document.getElementById('selectedRating')) {
        const ratingInput = document.createElement('input');
        ratingInput.type = 'hidden';
        ratingInput.id = 'selectedRating';
        ratingInput.name = 'rating';
        reviewForm.appendChild(ratingInput);
    }
}

function highlightStars(rating) {
    const stars = document.querySelectorAll('.rating-input i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas');
            star.style.color = '#ffc107';
        } else {
            star.classList.remove('fas');
            star.classList.add('far');
            star.style.color = '#6c757d';
        }
    });
}

function loadAppointments() {
    // Load appointments from localStorage or API
    const appointments = loadFromStorage('userAppointments') || getDemoAppointments();
    displayAppointments(appointments);
}

function getDemoAppointments() {
    return [
        {
            id: 'apt-001',
            doctor: {
                id: 'dr-johnson',
                name: 'Dr. Sarah Johnson',
                specialty: 'Cardiology',
                avatar: '/api/placeholder/80/80'
            },
            date: '2024-12-25',
            time: '10:00',
            duration: 30,
            type: 'Consultation',
            location: 'Medical Center, Room 301',
            status: 'upcoming',
            isVideoCall: false
        },
        {
            id: 'apt-002',
            doctor: {
                id: 'dr-chen',
                name: 'Dr. Michael Chen',
                specialty: 'Neurology'
            },
            date: '2024-12-28',
            time: '14:30',
            duration: 30,
            type: 'Follow-up',
            location: 'Video Consultation',
            status: 'confirmed',
            isVideoCall: true
        },
        {
            id: 'apt-003',
            doctor: {
                id: 'dr-rodriguez',
                name: 'Dr. Emily Rodriguez',
                specialty: 'Pediatrics'
            },
            date: '2024-12-20',
            time: '09:00',
            duration: 30,
            type: 'General Checkup',
            location: 'Pediatric Center',
            status: 'completed',
            isVideoCall: false
        }
    ];
}

function displayAppointments(appointments) {
    const appointmentsList = document.getElementById('appointmentsList');
    if (!appointmentsList) return;

    // Clear existing appointments except demo ones
    // appointmentsList.innerHTML = '';

    appointments.forEach(appointment => {
        const appointmentCard = createAppointmentCard(appointment);
        // appointmentsList.appendChild(appointmentCard);
    });
}

function createAppointmentCard(appointment) {
    const card = document.createElement('div');
    card.className = `card mb-3 border-start border-${getStatusColor(appointment.status)} border-4`;
    
    card.innerHTML = `
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-start">
                <div class="d-flex">
                    <div class="me-3">
                        <i class="fas fa-user-md fa-3x text-primary"></i>
                    </div>
                    <div>
                        <h5 class="card-title mb-1">${appointment.doctor.name}</h5>
                        <p class="text-primary mb-1">${appointment.type}</p>
                        <p class="text-muted mb-2">
                            <i class="fas fa-calendar me-2"></i>${formatAppointmentDate(appointment.date)}
                            <i class="fas fa-clock ms-3 me-2"></i>${formatAppointmentTime(appointment.time, appointment.duration)}
                        </p>
                        <p class="text-muted mb-0">
                            <i class="fas fa-${appointment.isVideoCall ? 'video' : 'map-marker-alt'} me-2"></i>${appointment.location}
                        </p>
                        <span class="badge bg-${getStatusColor(appointment.status)} mt-2">${capitalizeFirst(appointment.status)}</span>
                    </div>
                </div>
                <div class="btn-group" role="group">
                    ${getActionButtons(appointment)}
                </div>
            </div>
        </div>
    `;

    return card;
}

function getStatusColor(status) {
    const colors = {
        'upcoming': 'success',
        'confirmed': 'warning',
        'completed': 'primary',
        'cancelled': 'danger'
    };
    return colors[status] || 'secondary';
}

function formatAppointmentDate(dateStr) {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
        return 'Tomorrow';
    } else {
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
}

function formatAppointmentTime(time, duration) {
    const [hours, minutes] = time.split(':');
    const startTime = new Date();
    startTime.setHours(parseInt(hours), parseInt(minutes));
    
    const endTime = new Date(startTime);
    endTime.setMinutes(startTime.getMinutes() + duration);

    const timeOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    };

    return `${startTime.toLocaleTimeString('en-US', timeOptions)} - ${endTime.toLocaleTimeString('en-US', timeOptions)}`;
}

function getActionButtons(appointment) {
    if (appointment.status === 'upcoming' || appointment.status === 'confirmed') {
        return `
            <button class="btn btn-sm btn-outline-primary" onclick="rescheduleAppointment('${appointment.id}')">
                <i class="fas fa-edit me-1"></i>Reschedule
            </button>
            <button class="btn btn-sm btn-outline-danger" onclick="cancelAppointment('${appointment.id}')">
                <i class="fas fa-times me-1"></i>Cancel
            </button>
            ${appointment.isVideoCall ? `
                <button class="btn btn-sm btn-outline-info" onclick="joinVideoCall('${appointment.id}')">
                    <i class="fas fa-video me-1"></i>Join Call
                </button>
            ` : ''}
        `;
    } else if (appointment.status === 'completed') {
        return `
            <button class="btn btn-sm btn-outline-success" data-bs-toggle="modal" data-bs-target="#reviewModal">
                <i class="fas fa-star me-1"></i>Leave Review
            </button>
            <button class="btn btn-sm btn-outline-info" onclick="viewReport('${appointment.id}')">
                <i class="fas fa-file-medical me-1"></i>View Report
            </button>
            <button class="btn btn-sm btn-outline-primary" onclick="bookFollowUp('${appointment.doctor.id}')">
                <i class="fas fa-calendar-plus me-1"></i>Follow-up
            </button>
        `;
    } else {
        return `
            <button class="btn btn-sm btn-outline-secondary" disabled>
                <i class="fas fa-times me-1"></i>Cancelled
            </button>
        `;
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function submitBooking() {
    const form = document.getElementById('bookAppointmentForm');
    const formData = new FormData(form);
    
    // Validate form
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Get form values
    const booking = {
        id: 'apt-' + Date.now(),
        doctorId: formData.get('doctorSelect') || document.getElementById('doctorSelect').value,
        appointmentType: formData.get('appointmentType') || document.getElementById('appointmentType').value,
        date: formData.get('appointmentDate') || document.getElementById('appointmentDate').value,
        time: formData.get('appointmentTime') || document.getElementById('appointmentTime').value,
        consultationType: formData.get('consultationType') || document.querySelector('input[name="consultationType"]:checked')?.value,
        reason: document.getElementById('reasonForVisit').value,
        notes: document.getElementById('notes').value,
        status: 'upcoming',
        createdAt: new Date().toISOString()
    };

    // Show loading state
    const submitBtn = document.querySelector('#bookAppointmentModal .btn-primary');
    setLoadingState(submitBtn, true);

    // Simulate API call
    setTimeout(() => {
        // Save booking
        const existingBookings = loadFromStorage('userBookings') || [];
        existingBookings.push(booking);
        saveToStorage('userBookings', existingBookings);

        // Show success message
        showToast('Appointment booked successfully!', 'success');
        
        // Hide modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookAppointmentModal'));
        modal.hide();
        
        // Reset form
        form.reset();
        
        // Reload appointments
        loadAppointments();
        
        setLoadingState(submitBtn, false);
    }, 2000);
}

function cancelAppointment(appointmentId) {
    if (confirm('Are you sure you want to cancel this appointment?')) {
        // Show loading state
        const appointments = loadFromStorage('userAppointments') || [];
        const updatedAppointments = appointments.map(apt => 
            apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
        );
        
        saveToStorage('userAppointments', updatedAppointments);
        showToast('Appointment cancelled successfully', 'info');
        loadAppointments();
    }
}

function rescheduleAppointment(appointmentId) {
    // Open reschedule modal or redirect to booking with prefilled data
    showToast('Reschedule functionality would be implemented here', 'info');
}

function joinVideoCall(appointmentId) {
    // Implement video call functionality
    showModal('videoCallModal');
    showToast('Joining video call...', 'info');
}

function viewReport(appointmentId) {
    // Show medical report
    showToast('Opening medical report...', 'info');
}

function bookFollowUp(doctorId) {
    // Pre-fill booking form with doctor selection
    const modal = new bootstrap.Modal(document.getElementById('bookAppointmentModal'));
    document.getElementById('doctorSelect').value = doctorId;
    document.getElementById('appointmentType').value = 'followup';
    modal.show();
}

function submitReview() {
    const rating = document.getElementById('selectedRating')?.value;
    const reviewText = document.getElementById('reviewText').value;
    const recommend = document.getElementById('recommendDoctor').checked;

    if (!rating) {
        showToast('Please select a rating', 'warning');
        return;
    }

    const review = {
        id: 'review-' + Date.now(),
        rating: parseInt(rating),
        text: reviewText,
        recommend: recommend,
        createdAt: new Date().toISOString()
    };

    // Save review
    const reviews = loadFromStorage('userReviews') || [];
    reviews.push(review);
    saveToStorage('userReviews', reviews);

    showToast('Review submitted successfully!', 'success');
    
    // Hide modal and reset form
    const modal = bootstrap.Modal.getInstance(document.getElementById('reviewModal'));
    modal.hide();
    document.getElementById('reviewForm').reset();
    document.getElementById('selectedRating').value = '';
    highlightStars(0);
}

function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('doctorFilter').value = '';
    document.getElementById('monthFilter').value = '';
    loadAppointments();
}

// Utility functions
function setLoadingState(element, loading) {
    if (loading) {
        element.disabled = true;
        element.dataset.originalText = element.innerHTML;
        element.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Loading...';
    } else {
        element.disabled = false;
        element.innerHTML = element.dataset.originalText || 'Submit';
    }
}

function showToast(message, type = 'info') {
    // This function should be imported from main.js
    if (window.showToast) {
        window.showToast(message, type);
    } else {
        alert(message); // Fallback
    }
}

function loadFromStorage(key) {
    // This function should be imported from main.js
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
    // This function should be imported from main.js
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

function showModal(modalId) {
    if (window.showModal) {
        window.showModal(modalId);
    } else {
        const modal = document.getElementById(modalId);
        if (modal) {
            const bsModal = new bootstrap.Modal(modal);
            bsModal.show();
        }
    }
}

// Export functions for global access
window.submitBooking = submitBooking;
window.cancelAppointment = cancelAppointment;
window.rescheduleAppointment = rescheduleAppointment;
window.joinVideoCall = joinVideoCall;
window.viewReport = viewReport;
window.bookFollowUp = bookFollowUp;
window.submitReview = submitReview;
window.clearFilters = clearFilters;