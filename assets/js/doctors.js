// Doctor search and management JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeDoctorSearch();
});

function initializeDoctorSearch() {
    // Initialize search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterDoctors);
    }

    // Initialize filter functionality
    initializeFilters();
    
    // Load doctors data
    loadDoctors();
    
    console.log('Doctor search system initialized');
}

function initializeFilters() {
    const filters = ['specialtyFilter', 'locationFilter', 'ratingFilter', 'experienceFilter'];
    
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', filterDoctors);
        }
    });

    // Availability checkboxes
    const availabilityFilters = ['availableToday', 'availableWeekend'];
    availabilityFilters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', filterDoctors);
        }
    });
}

function loadDoctors() {
    // Load doctors from localStorage or use demo data
    const doctors = getDemoDoctors();
    displayDoctors(doctors);
}

function getDemoDoctors() {
    return [
        {
            id: 'dr-johnson',
            name: 'Dr. Sarah Johnson',
            specialty: 'cardiology',
            location: 'New York, NY',
            experience: 15,
            rating: 5.0,
            reviewCount: 120,
            description: '15+ years experience in cardiovascular medicine',
            availability: {
                today: true,
                weekend: true
            },
            languages: ['English', 'Spanish'],
            education: ['MD - Harvard Medical School', 'Residency - Johns Hopkins Hospital'],
            office_hours: 'Monday - Friday: 9:00 AM - 5:00 PM, Saturday: 9:00 AM - 1:00 PM'
        },
        {
            id: 'dr-chen',
            name: 'Dr. Michael Chen',
            specialty: 'neurology',
            location: 'Los Angeles, CA',
            experience: 12,
            rating: 4.9,
            reviewCount: 98,
            description: 'Specialist in neurological disorders and brain health',
            availability: {
                today: false,
                weekend: false
            },
            languages: ['English', 'Mandarin'],
            education: ['MD - UCLA Medical School', 'Fellowship - Mayo Clinic'],
            office_hours: 'Monday - Friday: 8:00 AM - 4:00 PM'
        },
        {
            id: 'dr-rodriguez',
            name: 'Dr. Emily Rodriguez',
            specialty: 'pediatrics',
            location: 'Chicago, IL',
            experience: 10,
            rating: 5.0,
            reviewCount: 156,
            description: 'Dedicated to children\'s health and development',
            availability: {
                today: true,
                weekend: true
            },
            languages: ['English', 'Spanish'],
            education: ['MD - Northwestern University', 'Residency - Children\'s Hospital'],
            office_hours: 'Monday - Saturday: 7:00 AM - 6:00 PM'
        },
        {
            id: 'dr-wilson',
            name: 'Dr. Robert Wilson',
            specialty: 'dermatology',
            location: 'Miami, FL',
            experience: 8,
            rating: 4.2,
            reviewCount: 87,
            description: 'Expert in skin conditions and cosmetic dermatology',
            availability: {
                today: false,
                weekend: false
            },
            languages: ['English'],
            education: ['MD - University of Miami', 'Dermatology Residency'],
            office_hours: 'Tuesday - Friday: 9:00 AM - 5:00 PM'
        },
        {
            id: 'dr-patel',
            name: 'Dr. Priya Patel',
            specialty: 'psychiatry',
            location: 'Boston, MA',
            experience: 7,
            rating: 4.8,
            reviewCount: 134,
            description: 'Mental health specialist with holistic approach',
            availability: {
                today: true,
                weekend: false
            },
            languages: ['English', 'Hindi'],
            education: ['MD - Harvard Medical School', 'Psychiatry Residency - MGH'],
            office_hours: 'Monday - Thursday: 10:00 AM - 6:00 PM'
        },
        {
            id: 'dr-anderson',
            name: 'Dr. Mark Anderson',
            specialty: 'orthopedics',
            location: 'Denver, CO',
            experience: 20,
            rating: 4.7,
            reviewCount: 203,
            description: 'Orthopedic surgeon specializing in sports medicine',
            availability: {
                today: false,
                weekend: true
            },
            languages: ['English'],
            education: ['MD - University of Colorado', 'Orthopedic Surgery Fellowship'],
            office_hours: 'Monday - Friday: 7:00 AM - 4:00 PM'
        }
    ];
}

function displayDoctors(doctors) {
    const doctorsList = document.getElementById('doctorsList');
    if (!doctorsList) return;

    // Clear existing results (except demo ones if they should stay)
    // doctorsList.innerHTML = '';

    doctors.forEach(doctor => {
        const doctorCard = createDoctorCard(doctor);
        // doctorsList.appendChild(doctorCard);
    });

    // Update results count
    updateResultsCount(doctors.length);
}

function createDoctorCard(doctor) {
    const card = document.createElement('div');
    card.className = 'col-lg-6 mb-4';
    
    const availabilityBadge = getAvailabilityBadge(doctor.availability);
    const stars = generateStarRating(doctor.rating);
    
    card.innerHTML = `
        <div class="card h-100 shadow-sm doctor-card" data-doctor-id="${doctor.id}">
            <div class="card-body">
                <div class="row">
                    <div class="col-md-4 text-center">
                        <i class="fas fa-user-md fa-4x text-primary mb-2"></i>
                        <div class="availability-badge">
                            ${availabilityBadge}
                        </div>
                    </div>
                    <div class="col-md-8">
                        <h5 class="card-title mb-1">${doctor.name}</h5>
                        <p class="text-primary mb-1">${capitalizeFirst(doctor.specialty)}</p>
                        <div class="rating mb-2">
                            ${stars}
                            <span class="ms-2">${doctor.rating} (${doctor.reviewCount} reviews)</span>
                        </div>
                        <p class="text-muted small mb-2">
                            <i class="fas fa-map-marker-alt me-1"></i>${doctor.location}
                        </p>
                        <p class="text-muted small mb-3">${doctor.description}</p>
                        <div class="btn-group w-100" role="group">
                            <button class="btn btn-primary btn-sm" onclick="bookAppointment('${doctor.id}')">
                                <i class="fas fa-calendar me-1"></i>Book
                            </button>
                            <button class="btn btn-outline-primary btn-sm" onclick="viewProfile('${doctor.id}')">
                                <i class="fas fa-eye me-1"></i>Profile
                            </button>
                            <button class="btn btn-outline-success btn-sm" onclick="sendMessage('${doctor.id}')">
                                <i class="fas fa-comments me-1"></i>Message
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function getAvailabilityBadge(availability) {
    if (availability.today) {
        return '<span class="badge bg-success">Available Today</span>';
    } else if (availability.weekend) {
        return '<span class="badge bg-info">Weekend Available</span>';
    } else {
        return '<span class="badge bg-warning">Next Available: Tomorrow</span>';
    }
}

function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-warning"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    
    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
        stars += '<i class="far fa-star text-warning"></i>';
    }
    
    return stars;
}

function filterDoctors() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const specialty = document.getElementById('specialtyFilter')?.value || '';
    const location = document.getElementById('locationFilter')?.value.toLowerCase() || '';
    const minRating = parseFloat(document.getElementById('ratingFilter')?.value) || 0;
    const minExperience = parseInt(document.getElementById('experienceFilter')?.value) || 0;
    const availableToday = document.getElementById('availableToday')?.checked || false;
    const availableWeekend = document.getElementById('availableWeekend')?.checked || false;

    const doctors = getDemoDoctors();
    
    const filteredDoctors = doctors.filter(doctor => {
        // Search filter
        if (searchTerm && !doctor.name.toLowerCase().includes(searchTerm)) {
            return false;
        }
        
        // Specialty filter
        if (specialty && doctor.specialty !== specialty) {
            return false;
        }
        
        // Location filter
        if (location && !doctor.location.toLowerCase().includes(location)) {
            return false;
        }
        
        // Rating filter
        if (doctor.rating < minRating) {
            return false;
        }
        
        // Experience filter
        if (doctor.experience < minExperience) {
            return false;
        }
        
        // Availability filters
        if (availableToday && !doctor.availability.today) {
            return false;
        }
        
        if (availableWeekend && !doctor.availability.weekend) {
            return false;
        }
        
        return true;
    });

    displayDoctors(filteredDoctors);
}

function applyFilters() {
    filterDoctors();
}

function clearFilters() {
    // Reset all filter inputs
    document.getElementById('searchInput').value = '';
    document.getElementById('specialtyFilter').value = '';
    document.getElementById('locationFilter').value = '';
    document.getElementById('ratingFilter').value = '';
    document.getElementById('experienceFilter').value = '';
    document.getElementById('availableToday').checked = false;
    document.getElementById('availableWeekend').checked = false;
    
    // Reload all doctors
    loadDoctors();
}

function updateResultsCount(count) {
    const resultsText = document.querySelector('.d-flex.justify-content-between span');
    if (resultsText) {
        resultsText.textContent = `Found ${count} doctors`;
    }
}

function viewProfile(doctorId) {
    const doctors = getDemoDoctors();
    const doctor = doctors.find(d => d.id === doctorId);
    
    if (!doctor) return;
    
    // Update modal content
    updateDoctorProfileModal(doctor);
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('doctorProfileModal'));
    modal.show();
}

function updateDoctorProfileModal(doctor) {
    const modal = document.getElementById('doctorProfileModal');
    if (!modal) return;
    
    // Update modal title and header info
    modal.querySelector('#doctorProfileTitle').textContent = doctor.name;
    modal.querySelector('.modal-body h5').textContent = doctor.name;
    modal.querySelector('.modal-body .text-primary').textContent = capitalizeFirst(doctor.specialty);
    modal.querySelector('.rating span').textContent = `${doctor.rating} (${doctor.reviewCount} reviews)`;
    
    // Update about section
    modal.querySelector('.modal-body p').textContent = doctor.description;
    
    // Update education
    const educationList = modal.querySelector('.modal-body ul');
    if (educationList) {
        educationList.innerHTML = doctor.education.map(edu => `<li>${edu}</li>`).join('');
    }
    
    // Update languages
    const languagesP = modal.querySelector('.modal-body p:nth-of-type(2)');
    if (languagesP) {
        languagesP.textContent = doctor.languages.join(', ');
    }
    
    // Update office hours
    const hoursP = modal.querySelector('.modal-body p:last-of-type');
    if (hoursP) {
        hoursP.innerHTML = doctor.office_hours;
    }
}

function bookAppointment(doctorId) {
    // Redirect to booking page or open booking modal
    const doctor = getDemoDoctors().find(d => d.id === doctorId);
    if (doctor) {
        // For demo, show toast
        showToast(`Booking appointment with ${doctor.name}...`, 'info');
        // In real app, redirect to: window.location.href = `../client/reservations.html?doctor=${doctorId}`;
    }
}

function sendMessage(doctorId) {
    // Redirect to chat with specific doctor
    const doctor = getDemoDoctors().find(d => d.id === doctorId);
    if (doctor) {
        showToast(`Opening chat with ${doctor.name}...`, 'info');
        // In real app, redirect to: window.location.href = `../client/chat.html?doctor=${doctorId}`;
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function showToast(message, type = 'info') {
    // Use global toast function if available
    if (window.showToast) {
        window.showToast(message, type);
    } else {
        alert(message); // Fallback
    }
}

// Export functions for global access
window.applyFilters = applyFilters;
window.clearFilters = clearFilters;
window.viewProfile = viewProfile;
window.bookAppointment = bookAppointment;
window.sendMessage = sendMessage;