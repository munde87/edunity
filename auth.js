// Authentication JavaScript for EduUnity Platform

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (loginForm) {
        initializeLoginForm();
    }

    if (signupForm) {
        initializeSignupForm();
    }
});

// Initialize login form
function initializeLoginForm() {
    const form = document.getElementById('login-form');
    const emailField = document.getElementById('email');
    const passwordField = document.getElementById('password');

    // Real-time validation
    emailField.addEventListener('blur', function() {
        validateLoginEmail();
    });

    passwordField.addEventListener('blur', function() {
        validateLoginPassword();
    });

    // Form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const isEmailValid = validateLoginEmail();
        const isPasswordValid = validateLoginPassword();

        if (isEmailValid && isPasswordValid) {
            handleLogin();
        }
    });
}

// Initialize signup form
function initializeSignupForm() {
    const form = document.getElementById('signup-form');
    const fields = {
        firstName: document.getElementById('firstName'),
        lastName: document.getElementById('lastName'),
        email: document.getElementById('email'),
        college: document.getElementById('college'),
        department: document.getElementById('department'),
        password: document.getElementById('password'),
        confirmPassword: document.getElementById('confirmPassword'),
        terms: document.getElementById('terms')
    };

    // Real-time validation
    Object.keys(fields).forEach(fieldName => {
        const field = fields[fieldName];
        if (field && fieldName !== 'terms') {
            field.addEventListener('blur', function() {
                validateSignupField(fieldName);
            });
        }
    });

    // Password confirmation validation
    fields.confirmPassword.addEventListener('input', function() {
        validatePasswordMatch();
    });

    // Form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const validations = [
            validateSignupField('firstName'),
            validateSignupField('lastName'),
            validateSignupField('email'),
            validateSignupField('college'),
            validateSignupField('department'),
            validateSignupField('password'),
            validatePasswordMatch(),
            validateTermsAcceptance()
        ];

        if (validations.every(validation => validation)) {
            handleSignup();
        }
    });
}

// Login validation functions
function validateLoginEmail() {
    const email = document.getElementById('email').value.trim();
    
    if (!email) {
        window.EduUnity.showError('email', 'Email is required');
        return false;
    }
    
    if (!window.EduUnity.validateEmail(email)) {
        window.EduUnity.showError('email', 'Please enter a valid email address');
        return false;
    }
    
    window.EduUnity.clearError('email');
    return true;
}

function validateLoginPassword() {
    const password = document.getElementById('password').value;
    
    if (!password) {
        window.EduUnity.showError('password', 'Password is required');
        return false;
    }
    
    window.EduUnity.clearError('password');
    return true;
}

// Signup validation functions
function validateSignupField(fieldName) {
    const field = document.getElementById(fieldName);
    const value = field.value.trim();

    switch (fieldName) {
        case 'firstName':
        case 'lastName':
            if (!value) {
                window.EduUnity.showError(fieldName, `${fieldName === 'firstName' ? 'First' : 'Last'} name is required`);
                return false;
            }
            if (value.length < 2) {
                window.EduUnity.showError(fieldName, `${fieldName === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters`);
                return false;
            }
            break;

        case 'email':
            if (!value) {
                window.EduUnity.showError('email', 'Email is required');
                return false;
            }
            if (!window.EduUnity.validateEmail(value)) {
                window.EduUnity.showError('email', 'Please enter a valid email address');
                return false;
            }
            // Check if email already exists (simulation)
            if (isEmailTaken(value)) {
                window.EduUnity.showError('email', 'This email is already registered');
                return false;
            }
            break;

        case 'college':
            if (!value) {
                window.EduUnity.showError('college', 'Please select your college');
                return false;
            }
            break;

        case 'department':
            if (!value) {
                window.EduUnity.showError('department', 'Please select your department');
                return false;
            }
            break;

        case 'password':
            if (!value) {
                window.EduUnity.showError('password', 'Password is required');
                return false;
            }
            if (!window.EduUnity.validatePassword(value)) {
                window.EduUnity.showError('password', 'Password must be at least 8 characters long');
                return false;
            }
            if (!isPasswordStrong(value)) {
                window.EduUnity.showError('password', 'Password should contain uppercase, lowercase, number, and special character');
                return false;
            }
            break;
    }

    window.EduUnity.clearError(fieldName);
    return true;
}

function validatePasswordMatch() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!confirmPassword) {
        window.EduUnity.showError('confirmPassword', 'Please confirm your password');
        return false;
    }

    if (password !== confirmPassword) {
        window.EduUnity.showError('confirmPassword', 'Passwords do not match');
        return false;
    }

    window.EduUnity.clearError('confirmPassword');
    return true;
}

function validateTermsAcceptance() {
    const terms = document.getElementById('terms');
    
    if (!terms.checked) {
        window.EduUnity.showToast('Please accept the Terms of Service and Privacy Policy', 'error');
        return false;
    }
    
    return true;
}

// Utility functions
function isEmailTaken(email) {
    // Simulate checking if email exists
    const takenEmails = ['john@example.com', 'jane@example.com', 'admin@eduunity.com'];
    return takenEmails.includes(email.toLowerCase());
}

function isPasswordStrong(password) {
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
    return strongPasswordRegex.test(password);
}

// Handle login
function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Signing In...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Simulate successful login
        const userData = {
            email: email,
            name: 'John Doe',
            college: 'MIT',
            department: 'Computer Science',
            loginTime: new Date().toISOString()
        };

        // Store user data
        if (remember) {
            localStorage.setItem('eduunity_user', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('eduunity_user', JSON.stringify(userData));
        }

        window.EduUnity.showToast('Login successful! Redirecting...', 'success');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);

    }, 2000);
}

// Handle signup
function handleSignup() {
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        college: document.getElementById('college').value,
        department: document.getElementById('department').value,
        password: document.getElementById('password').value
    };

    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Creating Account...';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Simulate successful signup
        const userData = {
            ...formData,
            name: `${formData.firstName} ${formData.lastName}`,
            id: generateUserId(),
            joinDate: new Date().toISOString()
        };

        // Store user data
        sessionStorage.setItem('eduunity_user', JSON.stringify(userData));

        window.EduUnity.showToast('Account created successfully! Welcome to EduUnity!', 'success');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);

    }, 2000);
}

// Generate user ID
function generateUserId() {
    return 'user_' + Math.random().toString(36).substr(2, 9);
}

// Check if user is already logged in
function checkAuthStatus() {
    const userData = localStorage.getItem('eduunity_user') || sessionStorage.getItem('eduunity_user');
    
    if (userData) {
        // User is logged in, redirect to dashboard if on auth pages
        const currentPage = window.location.pathname;
        if (currentPage.includes('login.html') || currentPage.includes('signup.html')) {
            window.location.href = 'dashboard.html';
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('eduunity_user');
    sessionStorage.removeItem('eduunity_user');
    window.EduUnity.showToast('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Password visibility toggle
function togglePasswordVisibility(fieldId) {
    const field = document.getElementById(fieldId);
    const type = field.getAttribute('type') === 'password' ? 'text' : 'password';
    field.setAttribute('type', type);
}

// Initialize auth status check
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
});

// Export logout function for global use
window.logout = logout;