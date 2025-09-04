// Main JavaScript file for EduUnity Platform

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const searchClose = document.getElementById('search-close');
const notificationBtn = document.getElementById('notification-btn');

// Chatbot elements
const chatbot = document.getElementById('chatbot');
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotBody = document.getElementById('chatbot-body');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSend = document.getElementById('chatbot-send');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeSearch();
    initializeChatbot();
    initializeAnimations();
    initializeStats();
});

// Navigation functionality
function initializeNavigation() {
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navMenu && navMenu.classList.contains('active')) {
            if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
}

// Search functionality
function initializeSearch() {
    if (searchBtn && searchModal) {
        searchBtn.addEventListener('click', function() {
            searchModal.classList.add('active');
            const searchInput = searchModal.querySelector('.search-input');
            if (searchInput) {
                setTimeout(() => searchInput.focus(), 100);
            }
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', function() {
            searchModal.classList.remove('active');
        });
    }

    // Close modal when clicking outside
    if (searchModal) {
        searchModal.addEventListener('click', function(event) {
            if (event.target === searchModal) {
                searchModal.classList.remove('active');
            }
        });
    }

    // Handle search input
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            handleSearch(this.value);
        });
    }
}

// Search handler
function handleSearch(query) {
    const searchResults = document.querySelector('.search-results');
    if (!searchResults) return;

    if (query.trim() === '') {
        searchResults.innerHTML = '<p>Start typing to see results...</p>';
        return;
    }

    // Simulate search results
    const mockResults = [
        { type: 'College', name: 'MIT Computer Science', url: '#' },
        { type: 'Event', name: 'AI Ethics Symposium', url: '#' },
        { type: 'Department', name: 'Engineering Department', url: '#' },
        { type: 'User', name: 'John Doe - Stanford', url: '#' }
    ];

    const filteredResults = mockResults.filter(result => 
        result.name.toLowerCase().includes(query.toLowerCase())
    );

    if (filteredResults.length === 0) {
        searchResults.innerHTML = '<p>No results found.</p>';
        return;
    }

    const resultsHTML = filteredResults.map(result => `
        <div class="search-result-item" style="padding: 0.75rem; border-bottom: 1px solid var(--border); cursor: pointer;">
            <div style="font-weight: 500;">${result.name}</div>
            <div style="font-size: 0.875rem; color: var(--text-secondary);">${result.type}</div>
        </div>
    `).join('');

    searchResults.innerHTML = resultsHTML;

    // Add click handlers to results
    const resultItems = searchResults.querySelectorAll('.search-result-item');
    resultItems.forEach(item => {
        item.addEventListener('click', function() {
            searchModal.classList.remove('active');
            // Handle result selection
            console.log('Selected:', this.textContent);
        });
    });
}

// Chatbot functionality
function initializeChatbot() {
    let chatbotOpen = false;

    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', function() {
            chatbotOpen = !chatbotOpen;
            if (chatbotOpen) {
                chatbotBody.style.display = 'flex';
                chatbotToggle.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                `;
            } else {
                chatbotBody.style.display = 'none';
                chatbotToggle.innerHTML = `
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                `;
            }
        });
    }

    if (chatbotSend && chatbotInput) {
        chatbotSend.addEventListener('click', sendChatMessage);
        chatbotInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                sendChatMessage();
            }
        });
    }
}

// Send chat message
function sendChatMessage() {
    const input = chatbotInput;
    const message = input.value.trim();
    
    if (message === '') return;

    // Add user message
    addChatMessage(message, 'user');
    input.value = '';

    // Simulate bot response
    setTimeout(() => {
        const response = getChatbotResponse(message);
        addChatMessage(response, 'bot');
    }, 1000);
}

// Add message to chat
function addChatMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `<p>${message}</p>`;
    
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Get chatbot response
function getChatbotResponse(message) {
    const responses = {
        'hello': 'Hello! How can I help you with EduUnity today?',
        'hi': 'Hi there! What would you like to know about our platform?',
        'help': 'I can help you with information about colleges, events, departments, and networking. What specific topic interests you?',
        'events': 'You can find upcoming events in the Events section. We have conferences, workshops, seminars, and networking events from various colleges.',
        'colleges': 'EduUnity connects students from over 150 partner colleges. You can explore college networks in the Colleges section.',
        'departments': 'We support various departments including Computer Science, Engineering, Business, Arts & Humanities, and Natural Sciences.',
        'projects': 'You can collaborate on projects with other students in the Projects section. Create or join existing projects!',
        'forums': 'Join discussions in our Forums section where you can connect with peers and share knowledge.',
        'signup': 'You can sign up by clicking the "Sign Up" button in the top navigation. It\'s free to join!',
        'login': 'Click the "Login" button in the top navigation to access your account.',
        'default': 'I\'m here to help! You can ask me about events, colleges, departments, projects, forums, or how to get started with EduUnity.'
    };

    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return responses.default;
}

// Initialize animations
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .stat-item, .dashboard-card');
    animatedElements.forEach(el => observer.observe(el));
}

// Initialize stats counter animation
function initializeStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateStats = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    };

    const statsObserver = new IntersectionObserver(animateStats, {
        threshold: 0.5
    });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Animate counter
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 100;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
}

// Notification functionality
if (notificationBtn) {
    notificationBtn.addEventListener('click', function() {
        // Simulate notification dropdown
        alert('Notifications:\n• New event: AI Ethics Symposium\n• Forum reply in Machine Learning Study Group\n• Project update: EcoTracker Mobile App');
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form validation utilities
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + '-error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(fieldId) {
    const errorElement = document.getElementById(fieldId + '-error');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

// Utility functions
function showToast(message, type = 'info') {
    // Create toast notification
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--error)' : 'var(--primary-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 1001;
        animation: slideInRight 0.3s ease;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Export functions for use in other files
window.EduUnity = {
    validateEmail,
    validatePassword,
    showError,
    clearError,
    showToast
};