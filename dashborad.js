// Dashboard JavaScript for EduUnity Platform

document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
    loadUserData();
    initializeDashboard();
    loadDashboardData();
});

// Check if user is authenticated
function checkAuthentication() {
    const userData = localStorage.getItem('eduunity_user') || sessionStorage.getItem('eduunity_user');
    
    if (!userData) {
        // User not logged in, redirect to login
        window.location.href = 'login.html';
        return;
    }
    
    return JSON.parse(userData);
}

// Load user data into dashboard
function loadUserData() {
    const userData = checkAuthentication();
    if (!userData) return;

    // Update user name in navigation
    const userNameElement = document.querySelector('.user-menu span');
    if (userNameElement) {
        userNameElement.textContent = userData.name || `${userData.firstName} ${userData.lastName}`;
    }

    // Update welcome message
    const welcomeMessage = document.querySelector('.dashboard-header h1');
    if (welcomeMessage) {
        const firstName = userData.firstName || userData.name.split(' ')[0];
        welcomeMessage.textContent = `Welcome back, ${firstName}!`;
    }
}

// Initialize dashboard functionality
function initializeDashboard() {
    // Add click handlers for dashboard cards
    initializeCardInteractions();
    
    // Initialize real-time updates
    initializeRealTimeUpdates();
    
    // Initialize dashboard animations
    initializeDashboardAnimations();
}

// Initialize card interactions
function initializeCardInteractions() {
    // Forum items click handlers
    const forumItems = document.querySelectorAll('.forum-item');
    forumItems.forEach(item => {
        item.addEventListener('click', function() {
            const forumTitle = this.querySelector('h4').textContent;
            navigateToForum(forumTitle);
        });
    });

    // Event items click handlers
    const eventItems = document.querySelectorAll('.event-item');
    eventItems.forEach(item => {
        item.addEventListener('click', function() {
            const eventTitle = this.querySelector('h4').textContent;
            navigateToEvent(eventTitle);
        });
    });

    // Project items click handlers
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach(item => {
        item.addEventListener('click', function() {
            const projectTitle = this.querySelector('h4').textContent;
            navigateToProject(projectTitle);
        });
    });

    // View all links
    const viewAllLinks = document.querySelectorAll('.view-all');
    viewAllLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href) {
                window.location.href = href;
            }
        });
    });
}

// Navigate to forum
function navigateToForum(forumTitle) {
    // Store selected forum in session storage
    sessionStorage.setItem('selectedForum', forumTitle);
    window.location.href = 'forums.html';
}

// Navigate to event
function navigateToEvent(eventTitle) {
    // Store selected event in session storage
    sessionStorage.setItem('selectedEvent', eventTitle);
    window.location.href = 'events.html';
}

// Navigate to project
function navigateToProject(projectTitle) {
    // Store selected project in session storage
    sessionStorage.setItem('selectedProject', projectTitle);
    window.location.href = 'projects.html';
}

// Initialize real-time updates
function initializeRealTimeUpdates() {
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        updateNotificationBadge();
        updateRecentActivity();
    }, 30000);
}

// Update notification badge
function updateNotificationBadge() {
    const badge = document.querySelector('.notification-badge');
    if (badge) {
        const currentCount = parseInt(badge.textContent);
        // Randomly add new notifications
        if (Math.random() > 0.7) {
            badge.textContent = currentCount + 1;
            showNotificationToast();
        }
    }
}

// Show notification toast
function showNotificationToast() {
    const notifications = [
        'New reply in Machine Learning Study Group',
        'Upcoming event: AI Ethics Symposium',
        'Project update: EcoTracker Mobile App',
        'New member joined your department',
        'Event reminder: Startup Pitch Competition'
    ];
    
    const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
    window.EduUnity.showToast(randomNotification, 'info');
}

// Update recent activity
function updateRecentActivity() {
    // This would typically fetch new data from an API
    console.log('Checking for new activity...');
}

// Initialize dashboard animations
function initializeDashboardAnimations() {
    // Animate dashboard cards on load
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    dashboardCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animate progress bars
    setTimeout(() => {
        animateProgressBars();
    }, 500);
}

// Animate progress bars
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.transition = 'width 1s ease';
            bar.style.width = targetWidth;
        }, 100);
    });
}

// Load dashboard data
function loadDashboardData() {
    loadQuickStats();
    loadRecentForums();
    loadUpcomingEvents();
    loadActiveProjects();
}

// Load quick stats
function loadQuickStats() {
    const userData = checkAuthentication();
    if (!userData) return;

    // Simulate loading user-specific stats
    const stats = {
        activeForums: Math.floor(Math.random() * 20) + 5,
        upcomingEvents: Math.floor(Math.random() * 10) + 2,
        activeProjects: Math.floor(Math.random() * 5) + 1,
        networkConnections: Math.floor(Math.random() * 100) + 20
    };

    // Update stats in the UI
    updateStatValue('Active Forums', stats.activeForums);
    updateStatValue('Upcoming Events', stats.upcomingEvents);
    updateStatValue('Active Projects', stats.activeProjects);
    updateStatValue('Network Connections', stats.networkConnections);
}

// Update stat value
function updateStatValue(label, value) {
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        const statLabel = item.querySelector('.stat-label');
        if (statLabel && statLabel.textContent === label) {
            const statValue = item.querySelector('.stat-value');
            if (statValue) {
                // Animate the number change
                animateNumber(statValue, parseInt(statValue.textContent), value);
            }
        }
    });
}

// Animate number change
function animateNumber(element, start, end) {
    const duration = 1000;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = Math.floor(start + (end - start) * progress);
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Load recent forums
function loadRecentForums() {
    // Forums are already loaded in HTML, add any dynamic updates here
    const forumItems = document.querySelectorAll('.forum-item');
    
    // Add hover effects
    forumItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// Load upcoming events
function loadUpcomingEvents() {
    // Events are already loaded in HTML, add any dynamic updates here
    const eventItems = document.querySelectorAll('.event-item');
    
    // Add hover effects and click handlers
    eventItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Load active projects
function loadActiveProjects() {
    // Projects are already loaded in HTML, add any dynamic updates here
    const projectItems = document.querySelectorAll('.project-item');
    
    // Add interactive effects
    projectItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const progressBar = this.querySelector('.progress-fill');
            if (progressBar) {
                progressBar.style.backgroundColor = '#E55A00';
                progressBar.style.transition = 'background-color 0.2s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const progressBar = this.querySelector('.progress-fill');
            if (progressBar) {
                progressBar.style.backgroundColor = 'var(--primary-color)';
            }
        });
    });
}

// Refresh dashboard data
function refreshDashboard() {
    window.EduUnity.showToast('Refreshing dashboard...', 'info');
    
    setTimeout(() => {
        loadDashboardData();
        window.EduUnity.showToast('Dashboard updated!', 'success');
    }, 1000);
}

// Export functions for global use
window.refreshDashboard = refreshDashboard;