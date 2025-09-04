// Events page JavaScript for EduUnity Platform

document.addEventListener('DOMContentLoaded', function() {
    initializeEventTabs();
    initializeEventFilters();
    initializeEventCards();
    loadEvents();
});

// Initialize event tabs
function initializeEventTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('onclick').match(/'([^']+)'/)[1];
            showTab(tabName);
        });
    });
}

// Show specific tab
function showTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all buttons
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // Show selected tab content
    const selectedTab = document.getElementById(tabName + '-tab');
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to selected button
    const selectedButton = Array.from(tabButtons).find(button => 
        button.getAttribute('onclick') && button.getAttribute('onclick').includes(tabName)
    );
    if (selectedButton) {
        selectedButton.classList.add('active');
    }

    // Load tab-specific content
    switch (tabName) {
        case 'upcoming':
            loadUpcomingEvents();
            break;
        case 'past':
            loadPastEvents();
            break;
        case 'gallery':
            loadEventGallery();
            break;
    }
}

// Initialize event filters
function initializeEventFilters() {
    const filterSelects = document.querySelectorAll('#event-type, #college-filter, #department-filter');
    
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            // Auto-apply filters when selection changes
            applyFilters();
        });
    });
}

// Apply event filters
function applyFilters() {
    const eventType = document.getElementById('event-type').value;
    const college = document.getElementById('college-filter').value;
    const department = document.getElementById('department-filter').value;

    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        let shouldShow = true;

        // Check event type filter
        if (eventType) {
            const cardType = card.querySelector('.event-badge').textContent.toLowerCase();
            if (cardType !== eventType) {
                shouldShow = false;
            }
        }

        // Check college filter
        if (college) {
            const cardCollege = card.querySelector('.event-organizer').textContent.toLowerCase();
            if (!cardCollege.includes(college)) {
                shouldShow = false;
            }
        }

        // Check department filter
        if (department) {
            const cardDepartment = card.querySelector('.event-organizer').textContent.toLowerCase();
            const departmentMap = {
                'cs': 'computer science',
                'engineering': 'engineering',
                'business': 'business',
                'arts': 'arts'
            };
            if (!cardDepartment.includes(departmentMap[department] || department)) {
                shouldShow = false;
            }
        }

        // Show or hide card
        card.style.display = shouldShow ? 'block' : 'none';
    });

    // Show filter results message
    const visibleCards = Array.from(eventCards).filter(card => card.style.display !== 'none');
    showFilterResults(visibleCards.length, eventCards.length);
}

// Show filter results
function showFilterResults(visible, total) {
    // Remove existing results message
    const existingMessage = document.querySelector('.filter-results');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Add new results message
    const message = document.createElement('div');
    message.className = 'filter-results';
    message.style.cssText = `
        padding: 1rem;
        background-color: var(--surface);
        border-radius: var(--radius-md);
        margin-bottom: 1rem;
        text-align: center;
        color: var(--text-secondary);
    `;
    message.textContent = `Showing ${visible} of ${total} events`;

    const eventsGrid = document.querySelector('.events-grid');
    if (eventsGrid) {
        eventsGrid.parentNode.insertBefore(message, eventsGrid);
    }
}

// Initialize event cards
function initializeEventCards() {
    // Add event listeners to register buttons
    document.addEventListener('click', function(event) {
        if (event.target.textContent === 'Register') {
            handleEventRegistration(event.target);
        } else if (event.target.textContent === 'Learn More') {
            handleLearnMore(event.target);
        }
    });
}

// Handle event registration
function handleEventRegistration(button) {
    const eventCard = button.closest('.event-card');
    const eventTitle = eventCard.querySelector('h3').textContent;
    
    // Show registration modal or redirect
    showRegistrationModal(eventTitle);
}

// Handle learn more
function handleLearnMore(button) {
    const eventCard = button.closest('.event-card');
    const eventTitle = eventCard.querySelector('h3').textContent;
    
    // Show event details modal
    showEventDetailsModal(eventTitle);
}

// Show registration modal
function showRegistrationModal(eventTitle) {
    const modal = createModal('Event Registration', `
        <div style="text-align: center;">
            <h4 style="margin-bottom: 1rem;">Register for ${eventTitle}</h4>
            <p style="margin-bottom: 2rem;">You're about to register for this event. Please confirm your registration.</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <button class="btn btn-primary" onclick="confirmRegistration('${eventTitle}')">Confirm Registration</button>
                <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
    modal.classList.add('active');
}

// Show event details modal
function showEventDetailsModal(eventTitle) {
    const eventDetails = getEventDetails(eventTitle);
    
    const modal = createModal('Event Details', `
        <div>
            <h4 style="margin-bottom: 1rem;">${eventDetails.title}</h4>
            <div style="margin-bottom: 1rem;">
                <strong>Date:</strong> ${eventDetails.date}<br>
                <strong>Time:</strong> ${eventDetails.time}<br>
                <strong>Location:</strong> ${eventDetails.location}<br>
                <strong>Organizer:</strong> ${eventDetails.organizer}
            </div>
            <div style="margin-bottom: 1rem;">
                <strong>Description:</strong><br>
                <p>${eventDetails.description}</p>
            </div>
            <div style="margin-bottom: 1rem;">
                <strong>Speakers:</strong><br>
                <ul>
                    ${eventDetails.speakers.map(speaker => `<li>${speaker}</li>`).join('')}
                </ul>
            </div>
            <div style="text-align: center;">
                <button class="btn btn-primary" onclick="confirmRegistration('${eventTitle}')">Register Now</button>
                <button class="btn btn-outline" onclick="closeModal()">Close</button>
            </div>
        </div>
    `);
    
    document.body.appendChild(modal);
    modal.classList.add('active');
}

// Create modal
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    return modal;
}

// Close modal
function closeModal() {
    const modal = document.querySelector('.modal.active');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    }
}

// Confirm registration
function confirmRegistration(eventTitle) {
    // Simulate registration process
    window.EduUnity.showToast(`Successfully registered for ${eventTitle}!`, 'success');
    closeModal();
    
    // Update button state
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        const title = card.querySelector('h3').textContent;
        if (title === eventTitle) {
            const registerBtn = card.querySelector('.btn-primary');
            if (registerBtn && registerBtn.textContent === 'Register') {
                registerBtn.textContent = 'Registered';
                registerBtn.style.backgroundColor = 'var(--success)';
                registerBtn.disabled = true;
            }
        }
    });
}

// Get event details
function getEventDetails(eventTitle) {
    const eventDetailsMap = {
        'AI & Ethics Symposium': {
            title: 'AI & Ethics Symposium',
            date: 'December 15, 2024',
            time: '2:00 PM - 6:00 PM',
            location: 'MIT Campus, Building 32, Room 271',
            organizer: 'MIT Computer Science Department',
            description: 'Join leading researchers and ethicists for a comprehensive discussion on the future of AI and its ethical implications. This symposium will cover topics including algorithmic bias, privacy concerns, and the societal impact of artificial intelligence.',
            speakers: [
                'Dr. Sarah Chen - AI Ethics Researcher, MIT',
                'Prof. Michael Rodriguez - Philosophy of Technology, Harvard',
                'Dr. Aisha Patel - Machine Learning Engineer, Google',
                'Prof. James Wilson - Computer Science, Stanford'
            ]
        },
        'Startup Pitch Competition': {
            title: 'Startup Pitch Competition',
            date: 'December 18, 2024',
            time: '6:00 PM - 9:00 PM',
            location: 'Stanford Innovation Hub, Main Auditorium',
            organizer: 'Stanford Business School',
            description: 'Present your innovative startup ideas to a panel of investors and industry experts. Win funding opportunities, mentorship, and networking connections that could launch your entrepreneurial journey.',
            speakers: [
                'Lisa Chang - Venture Capitalist, Sequoia Capital',
                'Mark Thompson - Serial Entrepreneur',
                'Dr. Rachel Kim - Innovation Director, Y Combinator',
                'Alex Johnson - Angel Investor'
            ]
        },
        'Research Collaboration Meet': {
            title: 'Research Collaboration Meet',
            date: 'December 22, 2024',
            time: '3:00 PM - 5:00 PM',
            location: 'Virtual Event (Zoom)',
            organizer: 'Inter-University Research Office',
            description: 'Connect with researchers across disciplines to explore collaboration opportunities and share ongoing projects. This virtual meetup facilitates cross-institutional partnerships and interdisciplinary research initiatives.',
            speakers: [
                'Dr. Emily Foster - Research Coordinator',
                'Prof. David Liu - Interdisciplinary Studies',
                'Dr. Maria Santos - Grant Writing Specialist',
                'Prof. Robert Chen - Research Methodology'
            ]
        }
    };

    return eventDetailsMap[eventTitle] || {
        title: eventTitle,
        date: 'TBD',
        time: 'TBD',
        location: 'TBD',
        organizer: 'TBD',
        description: 'Event details will be updated soon.',
        speakers: ['TBD']
    };
}

// Load events data
function loadEvents() {
    loadUpcomingEvents();
}

// Load upcoming events
function loadUpcomingEvents() {
    // Events are already loaded in HTML, just add any dynamic functionality
    console.log('Upcoming events loaded');
}

// Load past events
function loadPastEvents() {
    const pastTab = document.getElementById('past-tab');
    if (!pastTab) return;

    // Add more past events dynamically
    const additionalPastEvents = [
        {
            title: 'Innovation Workshop Series',
            date: 'November 15, 2024',
            image: '/placeholder.svg?height=200&width=300',
            type: 'Workshop',
            attendees: 180,
            rating: 4.7
        },
        {
            title: 'Student Research Symposium',
            date: 'October 30, 2024',
            image: '/placeholder.svg?height=200&width=300',
            type: 'Conference',
            attendees: 320,
            rating: 4.9
        }
    ];

    const eventsGrid = pastTab.querySelector('.events-grid');
    if (eventsGrid) {
        additionalPastEvents.forEach(event => {
            const eventCard = createPastEventCard(event);
            eventsGrid.appendChild(eventCard);
        });
    }
}

// Create past event card
function createPastEventCard(event) {
    const card = document.createElement('div');
    card.className = 'event-card past-event';
    card.innerHTML = `
        <div class="event-image">
            <img src="${event.image}" alt="${event.title}">
            <div class="event-badge">${event.type}</div>
        </div>
        <div class="event-content">
            <div class="event-date">${event.date}</div>
            <h3>${event.title}</h3>
            <p>A successful event that brought together students and professionals.</p>
            <div class="event-meta">
                <span class="event-attendance">${event.attendees} attendees</span>
                <span class="event-rating">★★★★★ ${event.rating}/5</span>
            </div>
            <div class="event-actions">
                <button class="btn btn-outline">View Summary</button>
                <button class="btn btn-outline">Download Materials</button>
            </div>
        </div>
    `;
    return card;
}

// Load event gallery
function loadEventGallery() {
    const galleryTab = document.getElementById('gallery-tab');
    if (!galleryTab) return;

    // Add more gallery items dynamically
    const additionalGalleryItems = [
        {
            title: 'Tech Career Fair',
            date: 'August 2024',
            image: '/placeholder.svg?height=250&width=350'
        },
        {
            title: 'Hackathon 2024',
            date: 'July 2024',
            image: '/placeholder.svg?height=250&width=350'
        },
        {
            title: 'Alumni Meetup',
            date: 'June 2024',
            image: '/placeholder.svg?height=250&width=350'
        }
    ];

    const galleryGrid = galleryTab.querySelector('.gallery-grid');
    if (galleryGrid) {
        additionalGalleryItems.forEach(item => {
            const galleryItem = createGalleryItem(item);
            galleryGrid.appendChild(galleryItem);
        });
    }
}

// Create gallery item
function createGalleryItem(item) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <div class="gallery-overlay">
            <h4>${item.title}</h4>
            <p>${item.date}</p>
        </div>
    `;
    
    // Add click handler for gallery item
    galleryItem.addEventListener('click', function() {
        showGalleryModal(item);
    });
    
    return galleryItem;
}

// Show gallery modal
function showGalleryModal(item) {
    const modal = createModal('Event Gallery', `
        <div style="text-align: center;">
            <img src="${item.image}" alt="${item.title}" style="width: 100%; max-width: 500px; border-radius: var(--radius-md); margin-bottom: 1rem;">
            <h4>${item.title}</h4>
            <p>${item.date}</p>
            <button class="btn btn-outline" onclick="closeModal()">Close</button>
        </div>
    `);
    
    document.body.appendChild(modal);
    modal.classList.add('active');
}

// Export functions for global use
window.showTab = showTab;
window.applyFilters = applyFilters;
window.closeModal = closeModal;
window.confirmRegistration = confirmRegistration;