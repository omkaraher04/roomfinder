// ===== MAIN HOMEPAGE FUNCTIONALITY =====

// DOM Elements
const ownerBtn = document.getElementById('ownerBtn');
const rentalBtn = document.getElementById('rentalBtn');
const mobileMenuToggle = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    initializeMobileMenu();
});

function initializeApp() {
    // Check if user is already logged in
    checkExistingSession();
    
    // Initialize localStorage structure if not exists
    initializeLocalStorage();
    
    // Add smooth scrolling for navigation links
    setupSmoothScrolling();
    
    // Initialize contact form if it exists
    initializeContactForm();
}

function initializeLocalStorage() {
    // Initialize storage structure if it doesn't exist
    if (!localStorage.getItem('rooms')) {
        localStorage.setItem('rooms', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('favorites')) {
        localStorage.setItem('favorites', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('joinRequests')) {
        localStorage.setItem('joinRequests', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('chatMessages')) {
        localStorage.setItem('chatMessages', JSON.stringify({}));
    }
    
    // Clear any existing user session on fresh start
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.length === 0) {
        localStorage.removeItem('currentUser');
        console.log('No users found. Please sign up to create an account.');
    }
}

function setupEventListeners() {
    // Owner button click
    if (ownerBtn) {
        ownerBtn.addEventListener('click', function() {
            window.location.href = 'owner.html';
        });
    }
    
    // Rental button click
    if (rentalBtn) {
        rentalBtn.addEventListener('click', function() {
            window.location.href = 'student.html';
        });
    }
    
    // Add hover effects
    addHoverEffects();
}

function checkExistingSession() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        // Update navigation to show logged in state
        updateNavigationForLoggedInUser(currentUser);
    }
}

function updateNavigationForLoggedInUser(user) {
    // This function will be called to update navigation
    // Implementation depends on the page
    if (typeof updateNavigation === 'function') {
        updateNavigation(user);
    }
}

function getCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    return userData ? JSON.parse(userData) : null;
}

function addHoverEffects() {
    const ctaButtons = document.querySelectorAll('.cta-btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initializeMobileMenu() {
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const bars = this.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.classList.toggle('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                const bars = mobileMenuToggle.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.classList.remove('active');
                });
            }
        });
    }
}

// ===== CONTACT FORM FUNCTIONALITY =====

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', handleContactFormSubmit);
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        timestamp: new Date().toISOString(),
        id: Date.now().toString()
    };
    
    // Validate the form
    if (!validateContactForm(contactData)) {
        return;
    }
    
    // Store the contact message (in a real app, this would be sent to a server)
    storeContactMessage(contactData);
    
    // Show success message
    showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
    
    // Reset form
    e.target.reset();
}

function validateContactForm(data) {
    if (!data.name || data.name.trim().length < 2) {
        showNotification('Please enter a valid name (at least 2 characters)', 'error');
        return false;
    }
    
    if (!validateEmail(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!data.subject) {
        showNotification('Please select a subject', 'error');
        return false;
    }
    
    if (!data.message || data.message.trim().length < 10) {
        showNotification('Please enter a message (at least 10 characters)', 'error');
        return false;
    }
    
    return true;
}

function storeContactMessage(contactData) {
    try {
        // Get existing contact messages or initialize empty array
        const contactMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        
        // Add new message
        contactMessages.push(contactData);
        
        // Store back to localStorage
        localStorage.setItem('contactMessages', JSON.stringify(contactMessages));
        
        console.log('Contact message stored:', contactData);
    } catch (error) {
        console.error('Error storing contact message:', error);
        showNotification('There was an error saving your message. Please try again.', 'error');
    }
}

// ===== UTILITY FUNCTIONS =====

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#059669' : type === 'error' ? '#ef4444' : '#2563eb'};
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 3000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', function() {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(date));
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const result = emailRegex.test(email);
    console.log('Email validation:', { email, result }); // Debug log
    return result;
}

function validatePhone(phone) {
    // More flexible phone validation - accepts various formats
    const phoneRegex = /^[+]?[\d\s\-\(\)]{7,}$/;
    const result = phoneRegex.test(phone);
    console.log('Phone validation:', { phone, result }); // Debug log
    return result;
}

// ===== ROOM MANAGEMENT FUNCTIONS =====

function saveRoom(roomData) {
    const rooms = getRooms();
    roomData.id = generateId();
    roomData.createdAt = new Date().toISOString();
    roomData.status = 'pending'; // pending, verified, rejected
    roomData.joinRequests = [];
    roomData.chatMembers = [roomData.ownerId]; // Owner is automatically in chat
    
    rooms.push(roomData);
    localStorage.setItem('rooms', JSON.stringify(rooms));
    
    return roomData;
}

function getRooms() {
    return JSON.parse(localStorage.getItem('rooms') || '[]');
}

function getVerifiedRooms() {
    return getRooms().filter(room => room.status === 'verified');
}

function getRoomsByOwner(ownerId) {
    return getRooms().filter(room => room.ownerId === ownerId);
}

function updateRoom(roomId, updates) {
    const rooms = getRooms();
    const roomIndex = rooms.findIndex(room => room.id === roomId);
    
    if (roomIndex !== -1) {
        rooms[roomIndex] = { ...rooms[roomIndex], ...updates };
        localStorage.setItem('rooms', JSON.stringify(rooms));
        return rooms[roomIndex];
    }
    
    return null;
}

function deleteRoom(roomId) {
    const rooms = getRooms();
    const filteredRooms = rooms.filter(room => room.id !== roomId);
    localStorage.setItem('rooms', JSON.stringify(filteredRooms));
}

// ===== USER MANAGEMENT FUNCTIONS =====

function saveUser(userData) {
    console.log('Saving user:', userData); // Debug log
    const users = getUsers();
    console.log('Existing users:', users); // Debug log
    
    userData.id = generateId();
    userData.createdAt = new Date().toISOString();
    userData.verified = false;
    
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    
    console.log('User saved successfully. Total users:', users.length); // Debug log
    return userData;
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

function getUserByEmail(email) {
    const users = getUsers();
    const result = users.find(user => user.email === email);
    console.log('Getting user by email:', { email, found: !!result }); // Debug log
    return result;
}

function updateUser(userId, updates) {
    const users = getUsers();
    const userIndex = users.findIndex(user => user.id === userId);
    
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        localStorage.setItem('users', JSON.stringify(users));
        return users[userIndex];
    }
    
    return null;
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    // Update navigation when user logs in
    updateNavigationForLoggedInUser(user);
}

function clearCurrentUser() {
    localStorage.removeItem('currentUser');
    // Reset navigation when user logs out
    if (typeof resetNavigation === 'function') {
        resetNavigation();
    }
}

// ===== FAVORITES MANAGEMENT =====

function getFavorites(userId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    return favorites.filter(fav => fav.userId === userId);
}

function addToFavorites(userId, roomId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    // Check if already in favorites
    const existing = favorites.find(fav => fav.userId === userId && fav.roomId === roomId);
    if (existing) {
        return false; // Already in favorites
    }
    
    favorites.push({
        id: generateId(),
        userId: userId,
        roomId: roomId,
        addedAt: new Date().toISOString()
    });
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    return true;
}

function removeFromFavorites(userId, roomId) {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const filtered = favorites.filter(fav => !(fav.userId === userId && fav.roomId === roomId));
    localStorage.setItem('favorites', JSON.stringify(filtered));
}

// ===== JOIN REQUESTS MANAGEMENT =====

function createJoinRequest(studentId, roomId, message = '') {
    const requests = getJoinRequests();
    
    // Check if request already exists
    const existing = requests.find(req => 
        req.studentId === studentId && 
        req.roomId === roomId && 
        req.status === 'pending'
    );
    
    if (existing) {
        return false; // Request already exists
    }
    
    const request = {
        id: generateId(),
        studentId: studentId,
        roomId: roomId,
        message: message,
        status: 'pending', // pending, approved, rejected
        createdAt: new Date().toISOString()
    };
    
    requests.push(request);
    localStorage.setItem('joinRequests', JSON.stringify(requests));
    
    return request;
}

function getJoinRequests() {
    return JSON.parse(localStorage.getItem('joinRequests') || '[]');
}

function getJoinRequestsForOwner(ownerId) {
    const rooms = getRoomsByOwner(ownerId);
    const roomIds = rooms.map(room => room.id);
    const requests = getJoinRequests();
    
    return requests.filter(req => roomIds.includes(req.roomId));
}

function updateJoinRequest(requestId, status) {
    const requests = getJoinRequests();
    const requestIndex = requests.findIndex(req => req.id === requestId);
    
    if (requestIndex !== -1) {
        requests[requestIndex].status = status;
        requests[requestIndex].updatedAt = new Date().toISOString();
        
        // If approved, add student to room's chat members
        if (status === 'approved') {
            const request = requests[requestIndex];
            const room = getRooms().find(r => r.id === request.roomId);
            if (room && !room.chatMembers.includes(request.studentId)) {
                room.chatMembers.push(request.studentId);
                updateRoom(room.id, { chatMembers: room.chatMembers });
            }
        }
        
        localStorage.setItem('joinRequests', JSON.stringify(requests));
        return requests[requestIndex];
    }
    
    return null;
}

// ===== SEARCH AND FILTER FUNCTIONS =====

function searchRooms(filters) {
    let rooms = getVerifiedRooms();
    
    if (filters.city) {
        rooms = rooms.filter(room => 
            room.city.toLowerCase().includes(filters.city.toLowerCase()) ||
            room.location.toLowerCase().includes(filters.city.toLowerCase())
        );
    }
    
    if (filters.roomType) {
        rooms = rooms.filter(room => room.roomType === filters.roomType);
    }
    
    if (filters.minPrice) {
        rooms = rooms.filter(room => room.rent >= parseInt(filters.minPrice));
    }
    
    if (filters.maxPrice) {
        rooms = rooms.filter(room => room.rent <= parseInt(filters.maxPrice));
    }
    
    if (filters.forWhom) {
        rooms = rooms.filter(room => room.forWhom === filters.forWhom);
    }
    
    return rooms;
}

// ===== CHAT FUNCTIONS =====

function getChatMessages(roomId) {
    const allMessages = JSON.parse(localStorage.getItem('chatMessages') || '{}');
    return allMessages[roomId] || [];
}

function sendChatMessage(roomId, senderId, message) {
    const allMessages = JSON.parse(localStorage.getItem('chatMessages') || '{}');
    
    if (!allMessages[roomId]) {
        allMessages[roomId] = [];
    }
    
    const messageData = {
        id: generateId(),
        senderId: senderId,
        message: message,
        timestamp: new Date().toISOString(),
        type: 'text'
    };
    
    allMessages[roomId].push(messageData);
    localStorage.setItem('chatMessages', JSON.stringify(allMessages));
    
    return messageData;
}

// Function to clear all data and start fresh
function clearAllData() {
    localStorage.clear();
    initializeLocalStorage();
    showNotification('All data cleared. Please sign up to create new accounts.', 'info');
    // Reload the page to reset the UI
    setTimeout(() => {
        location.reload();
    }, 1500);
}

// Make clearAllData globally available
window.clearAllData = clearAllData;

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showNotification,
        formatCurrency,
        formatDate,
        generateId,
        validateEmail,
        validatePhone,
        saveRoom,
        getRooms,
        getVerifiedRooms,
        getRoomsByOwner,
        updateRoom,
        deleteRoom,
        saveUser,
        getUsers,
        getUserByEmail,
        updateUser,
        getCurrentUser,
        setCurrentUser,
        clearCurrentUser,
        getFavorites,
        addToFavorites,
        removeFromFavorites,
        createJoinRequest,
        getJoinRequests,
        getJoinRequestsForOwner,
        updateJoinRequest,
        searchRooms,
        getChatMessages,
        sendChatMessage,
        clearAllData,
        handleContactFormSubmit,
        storeContactMessage
    };
}