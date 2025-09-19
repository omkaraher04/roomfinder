// ===== STUDENT PAGE FUNCTIONALITY =====

// DOM Elements
let studentInfo = null;
let authSection = null;
let dashboardSection = null;
let profileSection = null;
let loginForm = null;
let signupForm = null;
let loginTab = null;
let signupTab = null;
let logoutBtn = null;
let profileLink = null;
let editProfileBtn = null;
let searchForm = null;
let resultsGrid = null;
let favoritesGrid = null;
let resultsCount = null;
let roomDetailsModal = null;
let groupChatModal = null;
let editProfileModal = null;
let profileForm = null;
let backToDashboardBtn = null;

// Search filters
let currentFilters = {};
let searchResults = [];

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeStudentPage();
});

function initializeStudentPage() {
    // Get DOM elements
    getDOMElements();
    
    // Setup event listeners
    setupEventListeners();
    
    // Check if user is already logged in
    checkStudentSession();
    
    // Load initial data
    loadInitialData();
}

function getDOMElements() {
    studentInfo = document.getElementById('studentInfo');
    authSection = document.getElementById('authSection');
    dashboardSection = document.getElementById('dashboardSection');
    profileSection = document.getElementById('profileSection');
    loginForm = document.getElementById('loginForm');
    signupForm = document.getElementById('signupForm');
    loginTab = document.getElementById('loginTab');
    signupTab = document.getElementById('signupTab');
    logoutBtn = document.getElementById('logoutBtn');
    profileLink = document.getElementById('profileLink');
    editProfileBtn = document.getElementById('editProfileBtn');
    searchForm = document.getElementById('searchForm');
    resultsGrid = document.getElementById('resultsGrid');
    favoritesGrid = document.getElementById('favoritesGrid');
    resultsCount = document.getElementById('resultsCount');
    roomDetailsModal = document.getElementById('roomDetailsModal');
    groupChatModal = document.getElementById('groupChatModal');
    editProfileModal = document.getElementById('editProfileModal');
    profileForm = document.getElementById('profileForm');
    backToDashboardBtn = document.getElementById('backToDashboardBtn');
}

function setupEventListeners() {
    // Auth tab switching
    if (loginTab && signupTab) {
        loginTab.addEventListener('click', () => switchAuthTab('login'));
        signupTab.addEventListener('click', () => switchAuthTab('signup'));
    }
    
    // Form submissions
    if (loginForm) {
        loginForm.addEventListener('submit', handleStudentLogin);
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleStudentSignup);
    }
    
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }
    
    // Button clicks
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (profileLink) {
        profileLink.addEventListener('click', showProfile);
    }
    
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', showEditProfile);
    }
    
    if (profileForm) {
        profileForm.addEventListener('submit', handleUpdateProfile);
    }
    
    // Back to dashboard button
    if (backToDashboardBtn) {
        backToDashboardBtn.addEventListener('click', backToDashboard);
    }
    
    // Filter tags
    setupFilterTags();
    
    // Range input handlers
    setupRangeInputHandlers();
    
    // Modal close handlers
    setupModalCloseHandlers();
    
    // Chat functionality
    setupChatHandlers();
}

function switchAuthTab(tab) {
    if (tab === 'login') {
        loginTab.classList.add('active');
        signupTab.classList.remove('active');
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
    } else {
        signupTab.classList.add('active');
        loginTab.classList.remove('active');
        signupForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    }
}

function handleStudentLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Basic validation
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    // Check user credentials
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password && u.type === 'student');
    
    if (user) {
        setCurrentUser(user);
        showStudentDashboard();
        showNotification('Welcome back!', 'success');
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

function handleStudentSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const age = document.getElementById('signupAge').value;
    const gender = document.getElementById('signupGender').value;
    const preferredCity = document.getElementById('preferredCity').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (!name || name.length < 2) {
        showNotification('Please enter a valid name', 'error');
        return;
    }
    
    if (!age || age < 16 || age > 35) {
        showNotification('Age must be between 16 and 35', 'error');
        return;
    }
    
    if (!gender) {
        showNotification('Please select your gender', 'error');
        return;
    }
    
    if (!preferredCity) {
        showNotification('Please enter your preferred city', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Check if user already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
        showNotification('User with this email already exists', 'error');
        return;
    }
    
    // Create new student
    const userData = {
        name: name,
        age: parseInt(age),
        gender: gender,
        preferredCity: preferredCity,
        email: email,
        password: password,
        type: 'student'
    };
    
    const newUser = saveUser(userData);
    
    // Clear form
    signupForm.reset();
    
    // Show success message and switch to login
    showNotification('Account created successfully! Please log in with your credentials.', 'success');
    
    // Enable login access and switch to login form
    enableLoginAccess();
    
    // Pre-fill email in login form
    document.getElementById('loginEmail').value = email;
}

function checkStudentSession() {
    const currentUser = getCurrentUser();
    
    if (currentUser && currentUser.type === 'student') {
        showStudentDashboard();
    } else {
        showAuthSection();
        
        // Check if any users exist in the system
        const users = getUsers();
        const allStudents = users.filter(u => u.type === 'student');
        
        if (allStudents.length === 0) {
            // No student accounts exist - force signup first
            enforceSignupFirst();
            showNotification('Welcome! Please create your first student account.', 'info');
        } else {
            // Student accounts exist - show both signup and login options
            enableBothOptions();
            showNotification('Welcome back! Please log in or create a new account.', 'info');
        }
    }
}

function enforceSignupFirst() {
    // Hide login tab and show only signup
    loginTab.style.display = 'none';
    signupTab.classList.add('active');
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
    
    // Update signup tab text to be more prominent
    signupTab.textContent = 'Create First Account';
}

function enableBothOptions() {
    // Show both login and signup tabs
    loginTab.style.display = 'inline-block';
    signupTab.style.display = 'inline-block';
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    
    // Reset tab text
    signupTab.textContent = 'Sign Up';
    loginTab.textContent = 'Login';
}

function enableLoginAccess() {
    // Enable both options after successful signup
    enableBothOptions();
    
    // Switch to login tab after signup
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
}

function showAuthSection() {
    authSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    profileSection.classList.add('hidden');
    
    // Hide navigation elements
    if (profileLink) profileLink.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
}

function showStudentDashboard() {
    const currentUser = getCurrentUser();
    
    if (currentUser) {
        authSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        profileSection.classList.add('hidden');
        
        // Show profile link but hide logout button in dashboard
        if (profileLink) profileLink.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        
        // Update UI with user info
        studentInfo.textContent = `Welcome, ${currentUser.name}`;
        
        // Add testing mode notice
        if (TESTING_MODE) {
            const testingNotice = document.createElement('div');
            testingNotice.className = 'testing-notice';
            testingNotice.innerHTML = `
                <i class="fas fa-info-circle"></i>
                <strong>Testing Mode:</strong> Showing both verified and pending rooms. 
                Pending rooms need owner verification to be fully available.
            `;
            
            // Insert after the search section
            const searchSection = document.querySelector('.search-section');
            if (searchSection && !document.querySelector('.testing-notice')) {
                searchSection.insertAdjacentElement('afterend', testingNotice);
            }
        }
        
        // Pre-fill search with user's preferred city
        document.getElementById('searchCity').value = currentUser.preferredCity || '';
        
        // Load initial search results
        performSearch();
        
        // Load favorites
        loadFavorites();
    }
}

function loadInitialData() {
    // Load all verified rooms initially
    searchResults = getVerifiedRooms();
    
    // For testing: also show pending rooms with a notice
    const allRooms = getRooms();
    const pendingRooms = allRooms.filter(room => room.status === 'pending');
    
    if (pendingRooms.length > 0) {
        console.log(`Found ${pendingRooms.length} pending rooms waiting for owner verification`);
    }
    
    displaySearchResults(searchResults);
}

function handleSearch(e) {
    e.preventDefault();
    performSearch();
}

// ===== SEARCH AND FILTER FUNCTIONS =====

// Testing mode flag - set to true to show all rooms including pending
const TESTING_MODE = true;

function performSearch() {
    // Get search filters
    currentFilters = {
        city: document.getElementById('searchCity').value.trim(),
        roomType: document.getElementById('searchRoomType').value,
        minPrice: document.getElementById('minPrice').value,
        maxPrice: document.getElementById('maxPrice').value,
        forWhom: document.getElementById('genderPreference').value
    };
    
    // Start with verified rooms (main results)
    searchResults = searchRooms(currentFilters);
    
    // In testing mode or for demonstration, also include pending rooms
    if (TESTING_MODE) {
        const allRooms = getRooms();
        const pendingRooms = allRooms.filter(room => room.status === 'pending');
        const filteredPendingRooms = applySearchFilters(pendingRooms, currentFilters);
        
        // Add pending rooms to results with a flag
        filteredPendingRooms.forEach(room => {
            room._isPending = true;
        });
        
        // Combine verified and pending rooms
        searchResults = [...searchResults, ...filteredPendingRooms];
        
        // Sort results: verified first, then pending
        searchResults.sort((a, b) => {
            if (a._isPending && !b._isPending) return 1;
            if (!a._isPending && b._isPending) return -1;
            return new Date(b.createdAt) - new Date(a.createdAt); // Newest first
        });
    }
    
    // Apply active filter tags
    const activeTags = document.querySelectorAll('.filter-tag.active');
    activeTags.forEach(tag => {
        const filter = tag.dataset.filter;
        searchResults = applyFilterTag(searchResults, filter);
    });
    
    displaySearchResults(searchResults);
    
    // Show helpful message for new rooms
    if (TESTING_MODE && searchResults.some(room => room._isPending)) {
        setTimeout(() => {
            showNotification('ℹ️ Some rooms are pending owner verification. They will be fully available once verified.', 'info');
        }, 1000);
    }
}

function applySearchFilters(rooms, filters) {
    let filteredRooms = rooms;
    
    if (filters.city) {
        filteredRooms = filteredRooms.filter(room => 
            room.city.toLowerCase().includes(filters.city.toLowerCase()) ||
            room.location.toLowerCase().includes(filters.city.toLowerCase())
        );
    }
    
    if (filters.roomType) {
        filteredRooms = filteredRooms.filter(room => room.roomType === filters.roomType);
    }
    
    if (filters.minPrice) {
        filteredRooms = filteredRooms.filter(room => room.rent >= parseInt(filters.minPrice));
    }
    
    if (filters.maxPrice) {
        filteredRooms = filteredRooms.filter(room => room.rent <= parseInt(filters.maxPrice));
    }
    
    if (filters.forWhom) {
        filteredRooms = filteredRooms.filter(room => room.forWhom === filters.forWhom);
    }
    
    return filteredRooms;
}

function applyFilterTag(rooms, filter) {
    switch (filter) {
        case 'verified':
            return rooms.filter(room => room.status === 'verified');
        case 'immediate':
            return rooms.filter(room => room.availableSeats > 0);
        case 'students':
            return rooms.filter(room => room.forWhom === 'Students');
        case 'pg':
            return rooms.filter(room => room.roomType === 'PG');
        default:
            return rooms;
    }
}

function displaySearchResults(rooms) {
    if (resultsCount) {
        const verifiedCount = rooms.filter(room => !room._isPending).length;
        const pendingCount = rooms.filter(room => room._isPending).length;
        
        let countText = `${verifiedCount} verified room${verifiedCount !== 1 ? 's' : ''} found`;
        if (TESTING_MODE && pendingCount > 0) {
            countText += ` (+${pendingCount} pending verification)`;
        }
        
        resultsCount.textContent = countText;
    }
    
    if (rooms.length === 0) {
        resultsGrid.innerHTML = `
            <div class="empty-state" id="emptyResults">
                <i class="fas fa-search"></i>
                <p>No rooms found matching your criteria</p>
                <p>Try adjusting your search filters</p>
            </div>
        `;
        return;
    }
    
    resultsGrid.innerHTML = rooms.map(room => createRoomCard(room, true)).join('');
}

function createRoomCard(room, showActions = false) {
    const currentUser = getCurrentUser();
    const isFavorited = currentUser ? checkIfFavorited(currentUser.id, room.id) : false;
    
    // Determine room availability status
    const isVerified = room.status === 'verified';
    const isPending = room._isPending || room.status === 'pending';
    
    return `
        <div class="room-card ${isPending ? 'pending-room' : ''} ${isVerified ? 'verified-room' : ''}" data-room-id="${room.id}">
            <div class="room-card-header">
                <span class="room-type">${room.roomType}</span>
                ${isVerified ? '<span class="room-status status-verified">✅ Verified</span>' : ''}
                ${isPending ? '<span class="room-status status-pending">⏳ Pending Verification</span>' : ''}
            </div>
            <div class="room-rent">${formatCurrency(room.rent)}/month</div>
            <div class="room-deposit">Deposit: ${formatCurrency(room.depositPerPerson || 0)}/person</div>
            <div class="room-location">${room.location}, ${room.city}</div>
            <div class="room-details">
                <span><i class="fas fa-users"></i> ${room.forWhom}</span>
                <span><i class="fas fa-bed"></i> ${room.availableSeats} seats</span>
            </div>
            ${room.amenities && room.amenities.length > 0 ? `
                <div class="room-amenities">
                    ${room.amenities.slice(0, 3).map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
                    ${room.amenities.length > 3 ? `<span class="more-amenities">+${room.amenities.length - 3} more</span>` : ''}
                </div>
            ` : ''}
            ${isPending ? `
                <div class="pending-notice">
                    <i class="fas fa-info-circle"></i>
                    <small>This room is awaiting owner verification. Contact info will be available once verified.</small>
                </div>
            ` : ''}
            ${showActions ? `
                <div class="room-actions">
                    <button class="btn btn-secondary" onclick="toggleFavorite('${room.id}')" 
                            ${isFavorited ? 'style="background: #ef4444; color: white;"' : ''}>
                        <i class="fas fa-heart"></i> ${isFavorited ? 'Favorited' : 'Favorite'}
                    </button>
                    <button class="btn btn-primary" onclick="viewRoomDetails('${room.id}')">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    ${isVerified ? `
                        <button class="btn btn-success" onclick="requestJoinRoom('${room.id}')">
                            <i class="fas fa-plus"></i> Request to Join
                        </button>
                    ` : `
                        <button class="btn btn-secondary" disabled title="Available after verification">
                            <i class="fas fa-clock"></i> Pending Verification
                        </button>
                    `}
                </div>
            ` : ''}
        </div>
    `;
}

function checkIfFavorited(userId, roomId) {
    const favorites = getFavorites(userId);
    return favorites.some(fav => fav.roomId === roomId);
}

function loadFavorites() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const favorites = getFavorites(currentUser.id);
    const rooms = getRooms();
    const favoriteRooms = favorites.map(fav => rooms.find(room => room.id === fav.roomId)).filter(Boolean);
    
    if (favoriteRooms.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-heart"></i>
                <p>No favorites yet</p>
                <p>Save rooms you like to see them here</p>
            </div>
        `;
    } else {
        favoritesGrid.innerHTML = favoriteRooms.map(room => createRoomCard(room, true)).join('');
    }
}

function setupFilterTags() {
    const filterTags = document.querySelectorAll('.filter-tag');
    
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            this.classList.toggle('active');
            performSearch(); // Re-run search with new filters
        });
    });
}

function toggleFavorite(roomId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login to save favorites', 'error');
        return;
    }
    
    const isFavorited = checkIfFavorited(currentUser.id, roomId);
    
    if (isFavorited) {
        removeFromFavorites(currentUser.id, roomId);
        showNotification('Removed from favorites', 'info');
    } else {
        const added = addToFavorites(currentUser.id, roomId);
        if (added) {
            showNotification('Added to favorites!', 'success');
        } else {
            showNotification('Already in favorites', 'info');
        }
    }
    
    // Refresh displays
    performSearch();
    loadFavorites();
}

// Range input synchronization functions
function setupRangeInputHandlers() {
    // Min Price range and input synchronization
    const minPriceRange = document.getElementById('minPriceRange');
    const minPriceInput = document.getElementById('minPrice');
    
    if (minPriceRange && minPriceInput) {
        // Update number input when range changes
        minPriceRange.addEventListener('input', function() {
            minPriceInput.value = this.value;
            updateRangeBackground(this);
            
            // Auto-adjust max price if needed
            const maxPriceInput = document.getElementById('maxPrice');
            const maxPriceRange = document.getElementById('maxPriceRange');
            if (maxPriceInput && parseInt(maxPriceInput.value) < parseInt(this.value)) {
                const newMaxValue = Math.max(parseInt(this.value) + 5000, parseInt(this.value));
                maxPriceInput.value = newMaxValue;
                if (maxPriceRange) {
                    maxPriceRange.value = newMaxValue;
                    updateRangeBackground(maxPriceRange);
                }
            }
        });
        
        // Update range when number input changes
        minPriceInput.addEventListener('input', function() {
            const value = Math.max(1000, Math.min(50000, parseInt(this.value) || 1000));
            this.value = value;
            minPriceRange.value = value;
            updateRangeBackground(minPriceRange);
        });
        
        // Initialize background
        updateRangeBackground(minPriceRange);
    }
    
    // Max Price range and input synchronization
    const maxPriceRange = document.getElementById('maxPriceRange');
    const maxPriceInput = document.getElementById('maxPrice');
    
    if (maxPriceRange && maxPriceInput) {
        // Update number input when range changes
        maxPriceRange.addEventListener('input', function() {
            maxPriceInput.value = this.value;
            updateRangeBackground(this);
            
            // Auto-adjust min price if needed
            const minPriceInput = document.getElementById('minPrice');
            const minPriceRange = document.getElementById('minPriceRange');
            if (minPriceInput && parseInt(minPriceInput.value) > parseInt(this.value)) {
                const newMinValue = Math.min(parseInt(this.value) - 1000, parseInt(this.value));
                minPriceInput.value = Math.max(1000, newMinValue);
                if (minPriceRange) {
                    minPriceRange.value = Math.max(1000, newMinValue);
                    updateRangeBackground(minPriceRange);
                }
            }
        });
        
        // Update range when number input changes
        maxPriceInput.addEventListener('input', function() {
            const value = Math.max(5000, Math.min(100000, parseInt(this.value) || 25000));
            this.value = value;
            maxPriceRange.value = value;
            updateRangeBackground(maxPriceRange);
        });
        
        // Initialize background
        updateRangeBackground(maxPriceRange);
    }
    
    // Add event listeners for automatic search on range change
    [minPriceRange, maxPriceRange, minPriceInput, maxPriceInput].forEach(element => {
        if (element) {
            element.addEventListener('change', () => {
                // Delay search to avoid too many calls while sliding
                clearTimeout(element.searchTimeout);
                element.searchTimeout = setTimeout(() => {
                    performSearch();
                }, 300);
            });
        }
    });
}

function updateRangeBackground(rangeInput) {
    const value = rangeInput.value;
    const min = rangeInput.min || 0;
    const max = rangeInput.max || 100;
    const percentage = ((value - min) / (max - min)) * 100;
    
    // Create gradient background to show progress
    rangeInput.style.background = `linear-gradient(90deg, #2563eb 0%, #2563eb ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`;
}

function requestJoinRoom(roomId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login to request joining a room', 'error');
        return;
    }
    
    const rooms = getRooms();
    const room = rooms.find(r => r.id === roomId);
    
    if (!room) {
        showNotification('Room not found', 'error');
        return;
    }
    
    if (room.status !== 'verified') {
        showNotification('This room is still pending verification', 'error');
        return;
    }
    
    // Check if already requested
    const existingRequests = getJoinRequests();
    const existingRequest = existingRequests.find(req => 
        req.studentId === currentUser.id && req.roomId === roomId
    );
    
    if (existingRequest) {
        if (existingRequest.status === 'pending') {
            showNotification('You have already requested to join this room', 'info');
        } else if (existingRequest.status === 'approved') {
            showNotification('You are already a member of this room', 'info');
        } else {
            showNotification('Your previous request was rejected', 'error');
        }
        return;
    }
    
    // Create join request
    const joinRequest = {
        studentId: currentUser.id,
        roomId: roomId,
        message: `Hi! I'm ${currentUser.name} and I'm interested in joining your room.`,
        status: 'pending'
    };
    
    const newRequest = createJoinRequest(joinRequest);
    
    if (newRequest) {
        showNotification('🎉 Join request sent successfully! The owner will review your request.', 'success');
        
        // Refresh the room card to show updated status
        performSearch();
    } else {
        showNotification('Failed to send join request. Please try again.', 'error');
    }
}

function viewRoomDetails(roomId) {
    const rooms = getRooms();
    const room = rooms.find(r => r.id === roomId);
    
    if (!room) {
        showNotification('Room not found', 'error');
        return;
    }
    
    // Get owner details
    const users = getUsers();
    const owner = users.find(u => u.id === room.ownerId);
    
    // Populate modal content
    const roomDetailsContent = document.getElementById('roomDetailsContent');
    roomDetailsContent.innerHTML = `
        <div class="room-details-content">
            <div class="room-header">
                <h3>${room.roomType} in ${room.location}</h3>
                <div class="room-price">${formatCurrency(room.rent)}/month</div>
            </div>
            
            <div class="room-deposit-info">
                <strong>Deposit:</strong> ${formatCurrency(room.depositPerPerson || 0)} per person
            </div>
            
            <div class="room-info-grid">
                <div class="info-item">
                    <label>Location:</label>
                    <span>${room.location}, ${room.city}</span>
                </div>
                <div class="info-item">
                    <label>For:</label>
                    <span>${room.forWhom}</span>
                </div>
                <div class="info-item">
                    <label>Available Seats:</label>
                    <span>${room.availableSeats}</span>
                </div>
                <div class="info-item">
                    <label>Posted:</label>
                    <span>${formatDate(room.createdAt)}</span>
                </div>
            </div>
            
            ${room.description ? `
                <div class="room-description">
                    <h4>Description</h4>
                    <p>${room.description}</p>
                </div>
            ` : ''}
            
            ${room.amenities && room.amenities.length > 0 ? `
                <div class="room-amenities">
                    <h4>Amenities</h4>
                    <div class="amenities-list">
                        ${room.amenities.map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
            
            <div class="owner-info">
                <h4>Owner Information</h4>
                <div class="owner-card">
                    <div class="owner-details">
                        <span class="owner-name">${owner ? owner.name : 'Unknown'}</span>
                        ${owner && owner.verified ? '<span class="verified-badge">✅ Verified</span>' : ''}
                    </div>
                    <div class="owner-contact">
                        <span>Contact: ${owner ? owner.phone || 'Available after joining' : 'N/A'}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Update modal buttons
    const saveToFavorites = document.getElementById('saveToFavorites');
    const requestToJoin = document.getElementById('requestToJoin');
    
    const currentUser = getCurrentUser();
    
    if (currentUser) {
        const isFavorited = checkIfFavorited(currentUser.id, roomId);
        saveToFavorites.innerHTML = `
            <i class="fas fa-heart"></i> ${isFavorited ? 'Remove from Favorites' : 'Save to Favorites'}
        `;
        saveToFavorites.onclick = () => {
            toggleFavorite(roomId);
            viewRoomDetails(roomId); // Refresh modal
        };
        
        requestToJoin.onclick = () => requestJoinRoom(roomId);
    } else {
        saveToFavorites.onclick = () => showNotification('Please login first', 'error');
        requestToJoin.onclick = () => showNotification('Please login first', 'error');
    }
    
    // Store current room ID for chat
    roomDetailsModal.dataset.roomId = roomId;
    
    // Show modal
    roomDetailsModal.classList.remove('hidden');
}

function requestJoinRoom(roomId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login first', 'error');
        return;
    }
    
    // Check if request already exists
    const requests = getJoinRequests();
    const existingRequest = requests.find(req => 
        req.studentId === currentUser.id && 
        req.roomId === roomId && 
        req.status === 'pending'
    );
    
    if (existingRequest) {
        showNotification('You already have a pending request for this room', 'info');
        return;
    }
    
    // Create join request with optional message
    const message = prompt('Add a message for the owner (optional):') || '';
    
    const request = createJoinRequest(currentUser.id, roomId, message);
    
    if (request) {
        showNotification('Join request sent! Owner will review and respond.', 'success');
        roomDetailsModal.classList.add('hidden');
    } else {
        showNotification('Failed to send request', 'error');
    }
}

function setupModalCloseHandlers() {
    // Room Details Modal
    const closeRoomModal = document.getElementById('closeRoomModal');
    if (closeRoomModal) {
        closeRoomModal.addEventListener('click', () => {
            roomDetailsModal.classList.add('hidden');
        });
    }
    
    // Group Chat Modal
    const closeChatModal = document.getElementById('closeChatModal');
    if (closeChatModal) {
        closeChatModal.addEventListener('click', () => {
            groupChatModal.classList.add('hidden');
        });
    }
    
    // Edit Profile Modal
    const closeEditProfileModal = document.getElementById('closeEditProfileModal');
    const cancelProfileEdit = document.getElementById('cancelProfileEdit');
    
    if (closeEditProfileModal) {
        closeEditProfileModal.addEventListener('click', () => {
            editProfileModal.classList.add('hidden');
        });
    }
    
    if (cancelProfileEdit) {
        cancelProfileEdit.addEventListener('click', () => {
            editProfileModal.classList.add('hidden');
        });
    }
    
    // Click outside to close
    roomDetailsModal?.addEventListener('click', (e) => {
        if (e.target === roomDetailsModal) {
            roomDetailsModal.classList.add('hidden');
        }
    });
    
    groupChatModal?.addEventListener('click', (e) => {
        if (e.target === groupChatModal) {
            groupChatModal.classList.add('hidden');
        }
    });
    
    editProfileModal?.addEventListener('click', (e) => {
        if (e.target === editProfileModal) {
            editProfileModal.classList.add('hidden');
        }
    });
}

function setupChatHandlers() {
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const messageInput = document.getElementById('messageInput');
    
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessage);
    }
    
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function openGroupChat(roomId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login first', 'error');
        return;
    }
    
    // Check if user is member of the room chat
    const room = getRooms().find(r => r.id === roomId);
    if (!room || !room.chatMembers.includes(currentUser.id)) {
        showNotification('You need to join the room group first', 'error');
        return;
    }
    
    // Load and display chat
    loadChatMessages(roomId);
    
    // Set room ID for chat
    groupChatModal.dataset.roomId = roomId;
    
    // Update chat title
    const chatTitle = document.getElementById('chatTitle');
    chatTitle.textContent = `${room.roomType} - ${room.location}`;
    
    // Show chat modal
    groupChatModal.classList.remove('hidden');
}

function loadChatMessages(roomId) {
    const messages = getChatMessages(roomId);
    const chatMessages = document.getElementById('chatMessages');
    const currentUser = getCurrentUser();
    
    if (messages.length === 0) {
        chatMessages.innerHTML = `
            <div class="empty-chat">
                <p>No messages yet. Start the conversation!</p>
            </div>
        `;
        return;
    }
    
    const users = getUsers();
    
    chatMessages.innerHTML = messages.map(msg => {
        const sender = users.find(u => u.id === msg.senderId);
        const isOwn = msg.senderId === currentUser.id;
        
        return `
            <div class="message ${isOwn ? 'own' : ''}">
                <div class="message-content">
                    ${!isOwn ? `<div class="message-sender">${sender ? sender.name : 'Unknown'}</div>` : ''}
                    <div class="message-text">${msg.message}</div>
                    <div class="message-time">${formatDate(msg.timestamp)}</div>
                </div>
            </div>
        `;
    }).join('');
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    const roomId = groupChatModal.dataset.roomId;
    const currentUser = getCurrentUser();
    
    if (!message || !roomId || !currentUser) return;
    
    // Send message
    sendChatMessage(roomId, currentUser.id, message);
    
    // Clear input
    messageInput.value = '';
    
    // Refresh chat
    loadChatMessages(roomId);
    
    showNotification('Message sent!', 'success');
}

function handleLogout() {
    clearCurrentUser();
    showAuthSection();
    showNotification('Logged out successfully', 'info');
}

function focusLogoutButton() {
    // Scroll to and highlight the logout button in navbar
    if (logoutBtn) {
        // Scroll to top of page to show navbar
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Wait for scroll to complete, then highlight
        setTimeout(() => {
            // Add a highlight effect to the logout button
            logoutBtn.classList.add('highlight-button');
            
            // Focus on the logout button
            logoutBtn.focus();
            
            showNotification('✨ Logout button is highlighted in the navigation bar above', 'info');
            
            // Remove highlight after 3 seconds
            setTimeout(() => {
                logoutBtn.classList.remove('highlight-button');
            }, 3000);
        }, 500);
    }
}

function backToDashboard() {
    // Navigate back to the dashboard from profile section
    const currentUser = getCurrentUser();
    if (currentUser) {
        showStudentDashboard();
        showNotification('Returned to dashboard', 'info');
    }
}

function showProfile(e) {
    e.preventDefault();
    
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    authSection.classList.add('hidden');
    dashboardSection.classList.add('hidden');
    profileSection.classList.remove('hidden');
    
    // Show logout button only when profile is open
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    // Hide profile link since we're already in profile
    if (profileLink) profileLink.style.display = 'none';
    
    loadProfileInfo(currentUser);
    loadStudentStats(currentUser);
}

function loadProfileInfo(user) {
    const profileInfo = document.getElementById('profileInfo');
    
    profileInfo.innerHTML = `
        <div class="info-item">
            <label>Name:</label>
            <span>${user.name}</span>
        </div>
        <div class="info-item">
            <label>Age:</label>
            <span>${user.age || 'Not provided'}</span>
        </div>
        <div class="info-item">
            <label>Gender:</label>
            <span>${user.gender || 'Not provided'}</span>
        </div>
        <div class="info-item">
            <label>Email:</label>
            <span>${user.email}</span>
        </div>
        <div class="info-item">
            <label>Preferred City:</label>
            <span>${user.preferredCity || 'Not provided'}</span>
        </div>
        <div class="info-item">
            <label>Bio:</label>
            <span>${user.bio || 'No bio added yet'}</span>
        </div>
        <div class="info-item">
            <label>Member Since:</label>
            <span>${formatDate(user.createdAt)}</span>
        </div>
    `;
}

function loadStudentStats(user) {
    const favorites = getFavorites(user.id);
    const joinRequests = getJoinRequests().filter(req => req.studentId === user.id);
    const approvedRequests = joinRequests.filter(req => req.status === 'approved');
    
    const studentStats = document.getElementById('studentStats');
    
    studentStats.innerHTML = `
        <div class="stat-item">
            <div class="stat-number">${favorites.length}</div>
            <div class="stat-label">Saved Favorites</div>
        </div>
        <div class="stat-item">
            <div class="stat-number">${joinRequests.length}</div>
            <div class="stat-label">Join Requests</div>
        </div>
        <div class="stat-item">
            <div class="stat-number">${approvedRequests.length}</div>
            <div class="stat-label">Groups Joined</div>
        </div>
    `;
}

function showEditProfile() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    // Pre-fill form with current user data
    document.getElementById('profileName').value = currentUser.name || '';
    document.getElementById('profileAge').value = currentUser.age || '';
    document.getElementById('profileGender').value = currentUser.gender || '';
    document.getElementById('profileCity').value = currentUser.preferredCity || '';
    document.getElementById('profileEmail').value = currentUser.email || '';
    document.getElementById('profileBio').value = currentUser.bio || '';
    
    editProfileModal.classList.remove('hidden');
}

function handleUpdateProfile(e) {
    e.preventDefault();
    
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const updatedData = {
        name: document.getElementById('profileName').value,
        age: parseInt(document.getElementById('profileAge').value),
        gender: document.getElementById('profileGender').value,
        preferredCity: document.getElementById('profileCity').value,
        email: document.getElementById('profileEmail').value,
        bio: document.getElementById('profileBio').value
    };
    
    // Validation
    if (!updatedData.name || updatedData.name.length < 2) {
        showNotification('Please enter a valid name', 'error');
        return;
    }
    
    if (!updatedData.age || updatedData.age < 16 || updatedData.age > 35) {
        showNotification('Age must be between 16 and 35', 'error');
        return;
    }
    
    if (!updatedData.gender) {
        showNotification('Please select your gender', 'error');
        return;
    }
    
    if (!updatedData.preferredCity) {
        showNotification('Please enter your preferred city', 'error');
        return;
    }
    
    if (!validateEmail(updatedData.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Update user
    const updatedUser = updateUser(currentUser.id, updatedData);
    setCurrentUser(updatedUser);
    
    // Refresh profile display
    loadProfileInfo(updatedUser);
    
    // Close modal
    editProfileModal.classList.add('hidden');
    
    showNotification('Profile updated successfully!', 'success');
}

// Global functions for onclick handlers
window.toggleFavorite = toggleFavorite;
window.viewRoomDetails = viewRoomDetails;
window.requestJoinRoom = requestJoinRoom;
window.openGroupChat = openGroupChat;

// Navigation update function for main.js
window.updateNavigation = function(user) {
    if (user && user.type === 'student') {
        showStudentDashboard();
    }
};

window.resetNavigation = function() {
    showAuthSection();
};