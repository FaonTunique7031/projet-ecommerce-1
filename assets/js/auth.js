// Authentication JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize authentication functionality
    initializeAuth();
});

function initializeAuth() {
    // Toggle password visibility
    const togglePasswordButtons = document.querySelectorAll('#togglePassword');
    togglePasswordButtons.forEach(button => {
        button.addEventListener('click', function() {
            const passwordInput = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });

    // Handle login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Handle signup form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Show/hide role-specific fields in signup
    const userRoleSelect = document.getElementById('userRole');
    if (userRoleSelect) {
        userRoleSelect.addEventListener('change', showRoleSpecificFields);
    }

    // Password strength indicator
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', checkPasswordStrength);
    }

    // Confirm password validation
    const confirmPasswordInput = document.getElementById('confirmPassword');
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', validatePasswordMatch);
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const userRole = document.getElementById('userRole').value;

    // Validate form
    if (!email || !password || !userRole) {
        showAlert('Please fill in all fields', 'danger');
        return;
    }

    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Signing In...';
    submitButton.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Store user session (demo purposes)
        const userData = {
            email: email,
            role: userRole,
            name: 'John Doe', // Demo name
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('userSession', JSON.stringify(userData));
        
        // Redirect based on role
        redirectToDashboard(userRole);
    }, 2000);
}

function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userData = Object.fromEntries(formData.entries());

    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'userRole', 'location', 'password'];
    for (let field of requiredFields) {
        if (!userData[field]) {
            showAlert(`Please fill in the ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`, 'danger');
            return;
        }
    }

    // Validate password match
    if (userData.password !== userData.confirmPassword) {
        showAlert('Passwords do not match', 'danger');
        return;
    }

    // Validate terms agreement
    if (!document.getElementById('agreeTerms').checked) {
        showAlert('Please agree to the terms and conditions', 'danger');
        return;
    }

    // Show loading state
    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Creating Account...';
    submitButton.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Store user session (demo purposes)
        const sessionData = {
            email: userData.email,
            role: userData.userRole,
            name: `${userData.firstName} ${userData.lastName}`,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem('userSession', JSON.stringify(sessionData));
        
        showAlert('Account created successfully!', 'success');
        
        // Redirect to login or dashboard
        setTimeout(() => {
            redirectToDashboard(userData.userRole);
        }, 1500);
    }, 2500);
}

function showRoleSpecificFields() {
    const userRole = document.getElementById('userRole').value;
    const doctorFields = document.getElementById('doctorFields');
    const clientFields = document.getElementById('clientFields');

    // Hide all role-specific fields first
    if (doctorFields) doctorFields.classList.add('d-none');
    if (clientFields) clientFields.classList.add('d-none');

    // Show relevant fields
    if (userRole === 'doctor' && doctorFields) {
        doctorFields.classList.remove('d-none');
        // Make doctor-specific fields required
        document.getElementById('specialty').required = true;
        document.getElementById('licenseNumber').required = true;
        document.getElementById('experience').required = true;
    } else if (userRole === 'client' && clientFields) {
        clientFields.classList.remove('d-none');
        // Make client-specific fields required
        document.getElementById('dateOfBirth').required = true;
        document.getElementById('gender').required = true;
    }
}

function checkPasswordStrength(e) {
    const password = e.target.value;
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (!strengthIndicator) return;

    let strength = 0;
    let feedback = [];

    // Length check
    if (password.length >= 8) strength++;
    else feedback.push('At least 8 characters');

    // Uppercase check
    if (/[A-Z]/.test(password)) strength++;
    else feedback.push('One uppercase letter');

    // Lowercase check
    if (/[a-z]/.test(password)) strength++;
    else feedback.push('One lowercase letter');

    // Number check
    if (/\d/.test(password)) strength++;
    else feedback.push('One number');

    // Special character check
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
    else feedback.push('One special character');

    // Update strength indicator
    const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const strengthColors = ['danger', 'warning', 'warning', 'info', 'success'];
    
    const level = Math.min(strength, 4);
    strengthIndicator.innerHTML = `
        <div class="text-${strengthColors[level]} small">
            Password strength: ${strengthLevels[level]}
            ${feedback.length > 0 ? `<br>Missing: ${feedback.join(', ')}` : ''}
        </div>
    `;
}

function validatePasswordMatch() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const matchIndicator = document.getElementById('passwordMatch');

    if (!confirmPassword) return;

    if (password === confirmPassword) {
        if (matchIndicator) {
            matchIndicator.innerHTML = '<div class="text-success small">Passwords match</div>';
        }
        document.getElementById('confirmPassword').classList.remove('is-invalid');
        document.getElementById('confirmPassword').classList.add('is-valid');
    } else {
        if (matchIndicator) {
            matchIndicator.innerHTML = '<div class="text-danger small">Passwords do not match</div>';
        }
        document.getElementById('confirmPassword').classList.remove('is-valid');
        document.getElementById('confirmPassword').classList.add('is-invalid');
    }
}

function demoLogin(role) {
    // Quick demo login functionality
    const demoData = {
        client: {
            email: 'john.doe@example.com',
            role: 'client',
            name: 'John Doe'
        },
        doctor: {
            email: 'dr.sarah@example.com',
            role: 'doctor',
            name: 'Dr. Sarah Johnson'
        },
        admin: {
            email: 'admin@healthcare.com',
            role: 'admin',
            name: 'Healthcare Admin'
        }
    };

    const userData = {
        ...demoData[role],
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('userSession', JSON.stringify(userData));
    
    showAlert(`Demo login as ${role}`, 'success');
    
    setTimeout(() => {
        redirectToDashboard(role);
    }, 1000);
}

function redirectToDashboard(role) {
    let redirectUrl;
    
    switch (role) {
        case 'client':
            redirectUrl = '../client/dashboard.html';
            break;
        case 'doctor':
            redirectUrl = '../doctor/dashboard.html';
            break;
        case 'admin':
            redirectUrl = '../admin/dashboard.html';
            break;
        default:
            redirectUrl = '../index.html';
    }
    
    window.location.href = redirectUrl;
}

function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.auth-alert');
    existingAlerts.forEach(alert => alert.remove());

    // Create new alert
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show auth-alert`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Insert alert at the top of the form container
    const formContainer = document.querySelector('.auth-form-container');
    if (formContainer) {
        formContainer.insertBefore(alertDiv, formContainer.firstChild);
    }

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        if (alertDiv) {
            alertDiv.remove();
        }
    }, 5000);
}

// Check if user is already logged in
function checkAuthStatus() {
    const userSession = localStorage.getItem('userSession');
    if (userSession && (window.location.pathname.includes('/auth/'))) {
        const userData = JSON.parse(userSession);
        redirectToDashboard(userData.role);
    }
}

// Initialize auth status check
document.addEventListener('DOMContentLoaded', checkAuthStatus);

// Logout functionality
function logout() {
    localStorage.removeItem('userSession');
    window.location.href = '/auth/login.html';
}

// Export functions for global use
window.demoLogin = demoLogin;
window.logout = logout;
window.showRoleSpecificFields = showRoleSpecificFields;