// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeAdminDashboard();
});

function initializeAdminDashboard() {
    // Load dashboard data
    loadAdminDashboardData();
    
    // Initialize management tables
    initializeManagementTables();
    
    // Initialize quick actions
    initializeQuickActions();
    
    // Update stats with animation
    animateStats();
    
    console.log('Admin dashboard initialized');
}

function loadAdminDashboardData() {
    // Load admin data from localStorage or API
    const userData = loadFromStorage('userSession');
    if (userData) {
        updateAdminInfo(userData);
    }
    
    // Load system statistics
    loadSystemStats();
    loadRecentDoctors();
    loadSystemAlerts();
    loadRecentActivity();
}

function updateAdminInfo(userData) {
    // Update admin name in navigation
    const adminNameElements = document.querySelectorAll('[data-admin-name]');
    adminNameElements.forEach(element => {
        element.textContent = userData.name || 'Healthcare Admin';
    });
}

function loadSystemStats() {
    // Demo system statistics
    const stats = {
        totalDoctors: 42,
        activePatients: 1247,
        totalAppointments: 156,
        systemRevenue: 42350
    };
    
    updateStatCard('total-doctors', stats.totalDoctors);
    updateStatCard('active-patients', stats.activePatients);
    updateStatCard('total-appointments', stats.totalAppointments);
    updateStatCard('system-revenue', stats.systemRevenue);
}

function loadRecentDoctors() {
    // Demo recent doctor registrations
    const recentDoctors = [
        {
            id: 'dr-thompson',
            name: 'Dr. Alex Thompson',
            email: 'alex.thompson@email.com',
            specialty: 'Orthopedics',
            status: 'pending',
            registrationDate: 'Dec 23, 2024'
        },
        {
            id: 'dr-garcia',
            name: 'Dr. Maria Garcia',
            email: 'maria.garcia@email.com',
            specialty: 'Dermatology',
            status: 'approved',
            registrationDate: 'Dec 22, 2024'
        },
        {
            id: 'dr-lee',
            name: 'Dr. James Lee',
            email: 'james.lee@email.com',
            specialty: 'Psychiatry',
            status: 'pending',
            registrationDate: 'Dec 21, 2024'
        }
    ];
    
    updateDoctorTable(recentDoctors);
}

function loadSystemAlerts() {
    // Demo system alerts
    const alerts = [
        {
            type: 'warning',
            icon: 'fas fa-exclamation-triangle',
            title: 'High Server Load',
            message: 'CPU usage at 85%'
        },
        {
            type: 'info',
            icon: 'fas fa-user-clock',
            title: '3 Doctor Approvals Pending',
            message: 'Review required'
        },
        {
            type: 'success',
            icon: 'fas fa-database',
            title: 'Database Backup Complete',
            message: 'Last backup: 2 hours ago'
        },
        {
            type: 'danger',
            icon: 'fas fa-shield-alt',
            title: 'Security Update Available',
            message: 'Critical patch ready'
        }
    ];
    
    updateSystemAlerts(alerts);
}

function loadRecentActivity() {
    // Demo recent system activity
    const activities = [
        {
            time: '2:30 PM',
            user: 'Dr. Sarah Johnson',
            userType: 'doctor',
            action: 'Login',
            details: 'Accessed patient dashboard',
            status: 'success'
        },
        {
            time: '2:15 PM',
            user: 'John Doe',
            userType: 'patient',
            action: 'Appointment',
            details: 'Booked consultation with Dr. Johnson',
            status: 'success'
        },
        {
            time: '1:45 PM',
            user: 'Healthcare Admin',
            userType: 'admin',
            action: 'Approval',
            details: 'Approved Dr. Garcia registration',
            status: 'success'
        }
    ];
    
    updateActivityTable(activities);
}

function updateStatCard(cardType, value) {
    const statCards = {
        'total-doctors': '.border-left-primary .h5',
        'active-patients': '.border-left-success .h5',
        'total-appointments': '.border-left-info .h5',
        'system-revenue': '.border-left-warning .h5'
    };
    
    const selector = statCards[cardType];
    if (selector) {
        const element = document.querySelector(selector);
        if (element) {
            if (cardType === 'system-revenue') {
                // Format as currency
                animateValue(element, 0, value, 2000, (val) => `$${val.toLocaleString()}`);
            } else {
                animateValue(element, 0, value, 2000, (val) => val.toLocaleString());
            }
        }
    }
}

function updateDoctorTable(doctors) {
    const tableBody = document.querySelector('.table tbody');
    if (!tableBody) return;
    
    // Clear existing rows (keep demo ones for now)
    // tableBody.innerHTML = '';
    
    doctors.forEach(doctor => {
        const row = createDoctorRow(doctor);
        // tableBody.appendChild(row);
    });
}

function createDoctorRow(doctor) {
    const row = document.createElement('tr');
    
    const statusBadgeClass = doctor.status === 'approved' ? 'bg-success' : 'bg-warning';
    const statusText = doctor.status === 'approved' ? 'Approved' : 'Pending';
    
    const actionButtons = doctor.status === 'pending' ? 
        `<button class="btn btn-outline-success btn-sm" onclick="approveDoctor('${doctor.id}')">Approve</button>
         <button class="btn btn-outline-danger btn-sm" onclick="rejectDoctor('${doctor.id}')">Reject</button>` :
        `<button class="btn btn-outline-primary btn-sm" onclick="viewDoctor('${doctor.id}')">View</button>
         <button class="btn btn-outline-secondary btn-sm" onclick="editDoctor('${doctor.id}')">Edit</button>`;
    
    row.innerHTML = `
        <td>
            <div class="d-flex align-items-center">
                <i class="fas fa-user-md text-primary me-3"></i>
                <div>
                    <div class="font-weight-bold">${doctor.name}</div>
                    <div class="text-muted small">${doctor.email}</div>
                </div>
            </div>
        </td>
        <td>${doctor.specialty}</td>
        <td><span class="badge ${statusBadgeClass}">${statusText}</span></td>
        <td>${doctor.registrationDate}</td>
        <td>
            <div class="btn-group btn-group-sm">
                ${actionButtons}
            </div>
        </td>
    `;
    
    return row;
}

function updateSystemAlerts(alerts) {
    const alertsList = document.querySelector('.card .list-group-flush');
    if (!alertsList) return;
    
    // Update existing alerts or add new ones
    alerts.forEach((alert, index) => {
        const alertItem = alertsList.children[index];
        if (alertItem) {
            const icon = alertItem.querySelector('i');
            const title = alertItem.querySelector('h6');
            const message = alertItem.querySelector('small');
            
            if (icon) icon.className = `${alert.icon} text-${alert.type}`;
            if (title) title.textContent = alert.title;
            if (message) message.textContent = alert.message;
        }
    });
}

function updateActivityTable(activities) {
    const activityTableBody = document.querySelector('.card:last-child .table tbody');
    if (!activityTableBody) return;
    
    // Clear existing rows (keep demo ones for now)
    // activityTableBody.innerHTML = '';
    
    activities.forEach(activity => {
        const row = createActivityRow(activity);
        // activityTableBody.appendChild(row);
    });
}

function createActivityRow(activity) {
    const row = document.createElement('tr');
    
    const userIcons = {
        'doctor': 'fas fa-user-md text-primary',
        'patient': 'fas fa-user text-info',
        'admin': 'fas fa-user-shield text-warning'
    };
    
    const actionBadges = {
        'Login': 'bg-success',
        'Appointment': 'bg-info',
        'Approval': 'bg-warning'
    };
    
    const userIcon = userIcons[activity.userType] || 'fas fa-user';
    const actionBadge = actionBadges[activity.action] || 'bg-secondary';
    
    row.innerHTML = `
        <td class="text-muted small">${activity.time}</td>
        <td>
            <div class="d-flex align-items-center">
                <i class="${userIcon} me-2"></i>
                <span class="small">${activity.user}</span>
            </div>
        </td>
        <td><span class="badge ${actionBadge}">${activity.action}</span></td>
        <td class="text-muted small">${activity.details}</td>
        <td><i class="fas fa-check text-success"></i></td>
    `;
    
    return row;
}

function initializeManagementTables() {
    // Initialize table sorting, filtering, etc.
    const tables = document.querySelectorAll('.table');
    tables.forEach(table => {
        // Add hover effects
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#f8f9fa';
            });
            row.addEventListener('mouseleave', function() {
                this.style.backgroundColor = '';
            });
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
        case 'add new doctor':
            showToast('Opening doctor registration form...', 'info');
            // Implement doctor addition
            break;
        case 'export reports':
            showToast('Generating reports...', 'info');
            // Implement report export
            break;
        case 'system settings':
            showToast('Opening system settings...', 'info');
            // Implement settings
            break;
        case 'send announcements':
            showToast('Opening announcement composer...', 'info');
            // Implement announcements
            break;
        default:
            console.log('Unknown quick action:', action);
    }
}

function animateStats() {
    // Animate all stat numbers on page load
    const statElements = document.querySelectorAll('.h5.mb-0.font-weight-bold');
    
    statElements.forEach(element => {
        const originalText = element.textContent;
        const numericValue = parseInt(originalText.replace(/[^0-9]/g, '')) || 0;
        
        element.textContent = '0';
        
        setTimeout(() => {
            if (originalText.includes('$')) {
                animateValue(element, 0, numericValue, 2000, (val) => `$${val.toLocaleString()}`);
            } else {
                animateValue(element, 0, numericValue, 2000, (val) => val.toLocaleString());
            }
        }, 500);
    });
}

function animateValue(element, start, end, duration, formatter = null) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * (end - start) + start);
        element.textContent = formatter ? formatter(currentValue) : currentValue;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Doctor management functions
function approveDoctor(doctorId) {
    if (confirm('Are you sure you want to approve this doctor?')) {
        showToast('Doctor approved successfully', 'success');
        
        // Update UI
        const row = document.querySelector(`[data-doctor-id="${doctorId}"]`);
        if (row) {
            const statusBadge = row.querySelector('.badge');
            const actionButtons = row.querySelector('.btn-group');
            
            if (statusBadge) {
                statusBadge.className = 'badge bg-success';
                statusBadge.textContent = 'Approved';
            }
            
            if (actionButtons) {
                actionButtons.innerHTML = `
                    <button class="btn btn-outline-primary btn-sm">View</button>
                    <button class="btn btn-outline-secondary btn-sm">Edit</button>
                `;
            }
        }
    }
}

function rejectDoctor(doctorId) {
    if (confirm('Are you sure you want to reject this doctor application?')) {
        showToast('Doctor application rejected', 'warning');
        
        // Update UI
        const row = document.querySelector(`[data-doctor-id="${doctorId}"]`);
        if (row) {
            row.style.opacity = '0.5';
            const statusBadge = row.querySelector('.badge');
            if (statusBadge) {
                statusBadge.className = 'badge bg-danger';
                statusBadge.textContent = 'Rejected';
            }
        }
    }
}

function viewDoctor(doctorId) {
    showToast('Opening doctor profile...', 'info');
    // Implement doctor profile view
}

function editDoctor(doctorId) {
    showToast('Opening doctor edit form...', 'info');
    // Implement doctor editing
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
window.approveDoctor = approveDoctor;
window.rejectDoctor = rejectDoctor;
window.viewDoctor = viewDoctor;
window.editDoctor = editDoctor;