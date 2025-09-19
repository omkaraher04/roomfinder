// ===== OWNER PAGE FUNCTIONALITY =====

// DOM Elements
let ownerInfo = null;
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
let addRoomBtn = null;
let verifyBtn = null;
let addRoomModal = null;
let verificationModal = null;
let editProfileModal = null;
let roomsGrid = null;
let emptyState = null;
let roomForm = null;
let profileForm = null;
let requestsList = null;
let backToDashboardBtn = null;

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeOwnerPage();
});

function initializeOwnerPage() {
    // Get DOM elements
    getDOMElements();
    
    // Setup event listeners
    setupEventListeners();
    
    // Check if user is already logged in
    checkOwnerSession();
    
    // Load existing data
    loadOwnerData();
}

function loadOwnerData() {
    // This function can be used to load any initial data
    // For now, it's just a placeholder as data loading happens
    // when the dashboard is shown
}

function getDOMElements() {
    console.log('Getting DOM elements for owner page'); // Debug log
    
    ownerInfo = document.getElementById('ownerInfo');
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
    addRoomBtn = document.getElementById('addRoomBtn');
    verifyBtn = document.getElementById('verifyBtn');
    addRoomModal = document.getElementById('addRoomModal');
    verificationModal = document.getElementById('verificationModal');
    editProfileModal = document.getElementById('editProfileModal');
    roomsGrid = document.getElementById('roomsGrid');
    emptyState = document.getElementById('emptyState');
    roomForm = document.getElementById('roomForm');
    profileForm = document.getElementById('profileForm');
    requestsList = document.getElementById('requestsList');
    backToDashboardBtn = document.getElementById('backToDashboardBtn');
    
    // Debug log essential elements
    console.log('Key elements found:', {
        signupForm: !!signupForm,
        loginForm: !!loginForm,
        signupTab: !!signupTab,
        loginTab: !!loginTab,
        authSection: !!authSection
    });
    
    if (!signupForm) {
        console.error('Signup form not found! Looking for element with ID: signupForm');
    }
    if (!loginForm) {
        console.error('Login form not found! Looking for element with ID: loginForm');
    }
}

function setupEventListeners() {
    console.log('Setting up event listeners for owner page'); // Debug log
    
    // Auth tab switching
    if (loginTab && signupTab) {
        loginTab.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Login tab clicked'); // Debug log
            switchAuthTab('login');
        });
        signupTab.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Signup tab clicked'); // Debug log
            switchAuthTab('signup');
        });
        console.log('Auth tabs event listeners added'); // Debug log
    } else {
        console.error('Auth tabs not found:', { loginTab: !!loginTab, signupTab: !!signupTab }); // Debug log
    }
    
    // Form submissions
    if (loginForm) {
        loginForm.addEventListener('submit', handleOwnerLogin);
        console.log('Login form event listener added'); // Debug log
    } else {
        console.error('Login form not found'); // Debug log
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleOwnerSignup);
        console.log('Signup form event listener added'); // Debug log
    } else {
        console.error('Signup form not found'); // Debug log
    }
    
    if (roomForm) {
        roomForm.addEventListener('submit', handleAddRoom);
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
    
    if (addRoomBtn) {
        addRoomBtn.addEventListener('click', showAddRoomForm);
    }
    
    if (verifyBtn) {
        verifyBtn.addEventListener('click', showVerificationForm);
    }
    
    if (profileForm) {
        profileForm.addEventListener('submit', handleUpdateProfile);
    }
    
    // Back to dashboard button
    if (backToDashboardBtn) {
        backToDashboardBtn.addEventListener('click', backToDashboard);
    }
    
    // Modal close buttons
    setupModalCloseHandlers();
    
    // Verification functionality
    setupVerificationHandlers();
    
    // File upload handlers
    setupFileUploadHandlers();
    
    // Range input handlers
    setupRangeInputHandlers();
}

function switchAuthTab(tab) {
    console.log('Switching to tab:', tab); // Debug log
    
    if (tab === 'login') {
        if (loginTab) {
            loginTab.classList.add('active');
        }
        if (signupTab) {
            signupTab.classList.remove('active');
        }
        if (loginForm) {
            loginForm.classList.remove('hidden');
        }
        if (signupForm) {
            signupForm.classList.add('hidden');
        }
    } else {
        if (signupTab) {
            signupTab.classList.add('active');
        }
        if (loginTab) {
            loginTab.classList.remove('active');
        }
        if (signupForm) {
            signupForm.classList.remove('hidden');
        }
        if (loginForm) {
            loginForm.classList.add('hidden');
        }
    }
}

function handleOwnerLogin(e) {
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
    const user = users.find(u => u.email === email && u.password === password && u.type === 'owner');
    
    if (user) {
        setCurrentUser(user);
        showOwnerDashboard();
        showNotification('Welcome back!', 'success');
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

function handleOwnerSignup(e) {
    e.preventDefault();
    
    console.log('Owner signup form submitted'); // Debug log
    
    // Get form elements with detailed checking
    const nameElement = document.getElementById('signupName');
    const emailElement = document.getElementById('signupEmail');
    const phoneElement = document.getElementById('signupPhone');
    const passwordElement = document.getElementById('signupPassword');
    const confirmPasswordElement = document.getElementById('confirmPassword');
    
    if (!nameElement || !emailElement || !phoneElement || !passwordElement || !confirmPasswordElement) {
        console.error('One or more form elements not found:', {
            nameElement: !!nameElement,
            emailElement: !!emailElement,
            phoneElement: !!phoneElement,
            passwordElement: !!passwordElement,
            confirmPasswordElement: !!confirmPasswordElement
        });
        showNotification('Form error: Please refresh the page and try again.', 'error');
        return;
    }
    
    const name = nameElement.value.trim();
    const email = emailElement.value.trim();
    const phone = phoneElement.value.trim();
    const password = passwordElement.value;
    const confirmPassword = confirmPasswordElement.value;
    
    console.log('Form data:', { name, email, phone, password: '***', confirmPassword: '***' }); // Debug log
    
    // Enhanced validation with specific error messages
    if (!name || name.length < 2) {
        showNotification('Please enter a valid name (at least 2 characters)', 'error');
        nameElement.focus();
        return;
    }
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        emailElement.focus();
        return;
    }
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address (e.g., user@example.com)', 'error');
        emailElement.focus();
        return;
    }
    
    if (!phone) {
        showNotification('Please enter your phone number', 'error');
        phoneElement.focus();
        return;
    }
    
    if (!validatePhone(phone)) {
        showNotification('Please enter a valid phone number (at least 7 digits)', 'error');
        phoneElement.focus();
        return;
    }
    
    if (!password) {
        showNotification('Please enter a password', 'error');
        passwordElement.focus();
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        passwordElement.focus();
        return;
    }
    
    if (!confirmPassword) {
        showNotification('Please confirm your password', 'error');
        confirmPasswordElement.focus();
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        confirmPasswordElement.focus();
        return;
    }
    
    // Check if user already exists
    const existingUser = getUserByEmail(email);
    if (existingUser) {
        showNotification('An account with this email already exists. Please use the login form.', 'error');
        emailElement.focus();
        return;
    }
    
    try {
        console.log('Validation passed, creating user...'); // Debug log
        
        // Create new owner
        const userData = {
            name: name,
            email: email,
            phone: phone,
            password: password,
            type: 'owner'
        };
        
        console.log('Creating user with data:', userData); // Debug log
        
        const newUser = saveUser(userData);
        
        console.log('User created successfully:', newUser); // Debug log
        
        // Clear form
        signupForm.reset();
        
        // Show success message and switch to login
        showNotification('🎉 Account created successfully! Please log in with your credentials.', 'success');
        
        // Enable login access and switch to login form
        enableLoginAccess();
        
        // Pre-fill email in login form
        const loginEmailElement = document.getElementById('loginEmail');
        if (loginEmailElement) {
            loginEmailElement.value = email;
        }
        
        console.log('Signup process completed successfully'); // Debug log
        
    } catch (error) {
        console.error('Error during signup:', error);
        showNotification('An error occurred during account creation. Please try again.', 'error');
    }
}

function checkOwnerSession() {
    const currentUser = getCurrentUser();
    
    if (currentUser && currentUser.type === 'owner') {
        showOwnerDashboard();
    } else {
        showAuthSection();
        
        // Check if any users exist in the system
        const users = getUsers();
        const allOwners = users.filter(u => u.type === 'owner');
        
        if (allOwners.length === 0) {
            // No owner accounts exist - force signup first
            enforceSignupFirst();
            showNotification('Welcome! Please create your first owner account.', 'info');
        } else {
            // Owner accounts exist - show both signup and login options
            enableBothOptions();
            showNotification('Welcome back! Please log in or create a new account.', 'info');
        }
    }
}

function enforceSignupFirst() {
    console.log('Enforcing signup first'); // Debug log
    
    // Hide login tab and show only signup
    if (loginTab) {
        loginTab.style.display = 'none';
    }
    if (signupTab) {
        signupTab.classList.add('active');
        signupTab.style.display = 'inline-block';
        signupTab.style.pointerEvents = 'auto';
        signupTab.textContent = 'Create First Account';
    }
    if (loginForm) {
        loginForm.classList.add('hidden');
    }
    if (signupForm) {
        signupForm.classList.remove('hidden');
    }
}

function enableBothOptions() {
    console.log('Enabling both auth options'); // Debug log
    
    // Show both login and signup tabs
    if (loginTab) {
        loginTab.style.display = 'inline-block';
        loginTab.style.pointerEvents = 'auto';
        loginTab.classList.add('active');
        loginTab.textContent = 'Login';
    }
    if (signupTab) {
        signupTab.style.display = 'inline-block';
        signupTab.style.pointerEvents = 'auto';
        signupTab.classList.remove('active');
        signupTab.textContent = 'Sign Up';
    }
    if (loginForm) {
        loginForm.classList.remove('hidden');
    }
    if (signupForm) {
        signupForm.classList.add('hidden');
    }
}

function enableLoginAccess() {
    console.log('Enabling login access after signup'); // Debug log
    
    // Enable both options after successful signup
    enableBothOptions();
    
    // Switch to login tab after signup
    if (loginTab) {
        loginTab.classList.add('active');
    }
    if (signupTab) {
        signupTab.classList.remove('active');
    }
    if (loginForm) {
        loginForm.classList.remove('hidden');
    }
    if (signupForm) {
        signupForm.classList.add('hidden');
    }
}

function showAuthSection() {
    authSection.classList.remove('hidden');
    dashboardSection.classList.add('hidden');
    profileSection.classList.add('hidden');
    
    // Hide navigation elements
    if (profileLink) profileLink.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'none';
}

function showOwnerDashboard() {
    const currentUser = getCurrentUser();
    
    if (currentUser) {
        authSection.classList.add('hidden');
        dashboardSection.classList.remove('hidden');
        profileSection.classList.add('hidden');
        
        // Show profile link but hide logout button in dashboard
        if (profileLink) profileLink.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        
        // Update UI with user info
        ownerInfo.textContent = `Welcome, ${currentUser.name}`;
        
        // Update verification status
        updateVerificationStatus(currentUser);
        
        // Load owner's rooms
        loadOwnerRooms();
        
        // Load join requests
        loadJoinRequests();
    }
}

function updateVerificationStatus(user) {
    const verificationStatus = document.getElementById('verificationStatus');
    
    if (user.verified) {
        verificationStatus.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>Verified Owner</span>
        `;
        verificationStatus.className = 'verification-status verified';
        verifyBtn.style.display = 'none';
    } else {
        verificationStatus.innerHTML = `
            <i class="fas fa-clock"></i>
            <span>Verification Pending</span>
        `;
        verificationStatus.className = 'verification-status';
        verifyBtn.style.display = 'flex';
    }
}

function loadOwnerRooms() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const ownerRooms = getRoomsByOwner(currentUser.id);
    
    if (ownerRooms.length === 0) {
        roomsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-home"></i>
                <p>No rooms listed yet</p>
                <button class="btn" onclick="showAddRoomForm()">Add Your First Room</button>
            </div>
        `;
    } else {
        roomsGrid.innerHTML = ownerRooms.map(room => createRoomCard(room)).join('');
    }
}

function createRoomCard(room) {
    const statusClass = room.status === 'verified' ? 'status-verified' : 'status-pending';
    const statusText = room.status === 'verified' ? 'Verified' : 'Pending Verification';
    
    return `
        <div class="room-card owner-room-card" data-room-id="${room.id}">
            <div class="room-card-header">
                <span class="room-type">${room.roomType}</span>
                <span class="room-status ${statusClass}">${statusText}</span>
            </div>
            <div class="room-rent">${formatCurrency(room.rent)}/month</div>
            <div class="room-deposit">Deposit: ${formatCurrency(room.depositPerPerson || 0)}/person</div>
            <div class="room-location">
                <i class="fas fa-map-marker-alt"></i> ${room.location}, ${room.city}
            </div>
            <div class="room-details">
                <span><i class="fas fa-users"></i> ${room.forWhom}</span>
                <span><i class="fas fa-bed"></i> ${room.availableSeats} seats</span>
            </div>
            ${room.amenities && room.amenities.length > 0 ? `
                <div class="room-amenities-preview">
                    ${room.amenities.slice(0, 3).map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
                    ${room.amenities.length > 3 ? `<span class="more-amenities">+${room.amenities.length - 3} more</span>` : ''}
                </div>
            ` : ''}
            <div class="room-actions">
                <button class="btn btn-primary" onclick="viewRoomDetails('${room.id}')">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-secondary" onclick="editRoom('${room.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger" onclick="deleteRoom('${room.id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
}

function loadJoinRequests() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const requests = getJoinRequestsForOwner(currentUser.id);
    const pendingRequests = requests.filter(req => req.status === 'pending');
    
    if (pendingRequests.length === 0) {
        requestsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <p>No join requests yet</p>
            </div>
        `;
    } else {
        requestsList.innerHTML = pendingRequests.map(request => createRequestCard(request)).join('');
    }
}

function createRequestCard(request) {
    const users = getUsers();
    const student = users.find(u => u.id === request.studentId);
    const rooms = getRooms();
    const room = rooms.find(r => r.id === request.roomId);
    
    if (!student || !room) return '';
    
    return `
        <div class="request-card">
            <div class="request-header">
                <h4>${student.name}</h4>
                <span class="request-date">${formatDate(request.createdAt)}</span>
            </div>
            <div class="request-details">
                <p><strong>Room:</strong> ${room.roomType} in ${room.location}</p>
                <p><strong>Message:</strong> ${request.message || 'No message'}</p>
            </div>
            <div class="request-actions">
                <button class="btn btn-primary" onclick="approveRequest('${request.id}')">
                    <i class="fas fa-check"></i> Approve
                </button>
                <button class="btn btn-danger" onclick="rejectRequest('${request.id}')">
                    <i class="fas fa-times"></i> Reject
                </button>
            </div>
        </div>
    `;
}

function showAddRoomForm() {
    addRoomModal.classList.remove('hidden');
    roomForm.reset();
}

function handleAddRoom(e) {
    e.preventDefault();
    
    const user = getCurrentUser();
    if (!user) return;
    
    const form = e.target;
    const isEditing = form.dataset.editingRoomId;
    
    // Get form data
    const formData = new FormData(roomForm);
    const amenities = Array.from(document.querySelectorAll('input[name="amenities"]:checked')).map(cb => cb.value);
    
    const roomData = {
        ownerId: user.id,
        roomType: document.getElementById('roomType').value,
        rent: parseInt(document.getElementById('rent').value),
        depositPerPerson: parseInt(document.getElementById('depositPerPerson').value),
        city: document.getElementById('city').value,
        location: document.getElementById('location').value,
        forWhom: document.getElementById('forWhom').value,
        availableSeats: parseInt(document.getElementById('availableSeats').value),
        description: document.getElementById('description').value,
        amenities: amenities,
        mainPhoto: [], // Will be populated by file upload handler
        additionalPhotos: [], // Will be populated by file upload handler
        roomVideo: null // Will be populated by file upload handler
    };
    
    // Validation
    if (!roomData.roomType || !roomData.rent || !roomData.depositPerPerson || !roomData.city || !roomData.location || 
        !roomData.forWhom || !roomData.availableSeats) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (roomData.rent < 1000 || roomData.rent > 100000) {
        showNotification('Please enter a valid rent amount', 'error');
        return;
    }
    
    if (roomData.depositPerPerson < 0 || roomData.depositPerPerson > 50000) {
        showNotification('Please enter a valid deposit amount', 'error');
        return;
    }
    
    if (roomData.availableSeats < 1 || roomData.availableSeats > 10) {
        showNotification('Available seats must be between 1 and 10', 'error');
        return;
    }
    
    if (isEditing) {
        // Update existing room
        updateRoom(isEditing, roomData);
        showNotification('🏠 Room updated successfully!', 'success');
    } else {
        // Save new room
        const newRoom = saveRoom(roomData);
        const userAfterSave = getCurrentUser();
        if (userAfterSave && userAfterSave.verified) {
            showNotification('🏠 Room added successfully! It\'s now visible to students.', 'success');
        } else {
            showNotification('🏠 Room added successfully! Complete verification to make it visible to students.', 'success');
            setTimeout(() => {
                showNotification('🔄 Click "Complete Verification" to publish your rooms', 'info');
            }, 3000);
        }
    }
    
    // Reset form and close modal
    form.reset();
    delete form.dataset.editingRoomId;
    document.querySelector('#addRoomModal .modal-header h2').textContent = 'Add New Room';
    document.querySelector('#addRoomModal .btn-primary').textContent = 'Add Room';
    addRoomModal.classList.add('hidden');
    loadOwnerRooms();
}

function editRoom(roomId) {
    const rooms = getRooms();
    const room = rooms.find(r => r.id === roomId);
    
    if (!room) {
        showNotification('Room not found', 'error');
        return;
    }
    
    // Populate the form with existing room data
    document.getElementById('roomType').value = room.roomType || '';
    document.getElementById('rent').value = room.rent || '';
    document.getElementById('rentRange').value = room.rent || '';
    document.getElementById('depositPerPerson').value = room.depositPerPerson || '';
    document.getElementById('depositRange').value = room.depositPerPerson || '';
    document.getElementById('city').value = room.city || '';
    document.getElementById('location').value = room.location || '';
    document.getElementById('forWhom').value = room.forWhom || '';
    document.getElementById('availableSeats').value = room.availableSeats || '';
    document.getElementById('description').value = room.description || '';
    
    // Set amenities checkboxes
    const amenityCheckboxes = document.querySelectorAll('input[name="amenities"]');
    amenityCheckboxes.forEach(checkbox => {
        checkbox.checked = room.amenities && room.amenities.includes(checkbox.value);
    });
    
    // Store the room ID for updating
    roomForm.dataset.editingRoomId = roomId;
    
    // Change modal title and button text
    document.querySelector('#addRoomModal .modal-header h2').textContent = 'Edit Room';
    document.querySelector('#addRoomModal .btn-primary').textContent = 'Update Room';
    
    // Show the modal
    addRoomModal.classList.remove('hidden');
    
    showNotification('Room loaded for editing', 'info');
}

function viewRoomDetails(roomId) {
    const rooms = getRooms();
    const room = rooms.find(r => r.id === roomId);
    
    if (room) {
        // Create and show room details modal
        showRoomDetailsModal(room);
    } else {
        showNotification('Room not found', 'error');
    }
}

function showRoomDetailsModal(room) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('roomDetailsModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'roomDetailsModal';
        modal.className = 'modal hidden';
        modal.innerHTML = `
            <div class="modal-content room-details-modal">
                <div class="modal-header">
                    <h2 id="roomDetailsTitle">Room Details</h2>
                    <button class="close-btn" onclick="closeRoomDetailsModal()">&times;</button>
                </div>
                <div class="room-details-content" id="roomDetailsContent">
                    <!-- Room details will be populated here -->
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    // Populate modal content
    const roomDetailsContent = document.getElementById('roomDetailsContent');
    roomDetailsContent.innerHTML = `
        <div class="room-details-wrapper">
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
                    <label>Status:</label>
                    <span class="status-badge ${room.status === 'verified' ? 'status-verified' : 'status-pending'}">
                        ${room.status === 'verified' ? '✅ Verified' : '⏳ Pending Verification'}
                    </span>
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
            
            <div class="room-stats">
                <h4>Statistics</h4>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-number">${getJoinRequestsForRoom(room.id).length}</span>
                        <span class="stat-label">Join Requests</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${getJoinRequestsForRoom(room.id).filter(r => r.status === 'pending').length}</span>
                        <span class="stat-label">Pending Requests</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${getJoinRequestsForRoom(room.id).filter(r => r.status === 'approved').length}</span>
                        <span class="stat-label">Approved</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Show modal
    modal.classList.remove('hidden');
}

function closeRoomDetailsModal() {
    const modal = document.getElementById('roomDetailsModal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function getJoinRequestsForRoom(roomId) {
    const requests = getJoinRequests();
    return requests.filter(req => req.roomId === roomId);
}

function approveRequest(requestId) {
    updateJoinRequest(requestId, 'approved');
    loadJoinRequests();
    showNotification('Join request approved!', 'success');
}

function rejectRequest(requestId) {
    updateJoinRequest(requestId, 'rejected');
    loadJoinRequests();
    showNotification('Join request rejected', 'info');
}

function showVerificationForm() {
    verificationModal.classList.remove('hidden');
}

function setupModalCloseHandlers() {
    // Add Room Modal
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            addRoomModal.classList.add('hidden');
        });
    }
    
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            addRoomModal.classList.add('hidden');
        });
    }
    
    // Verification Modal
    const closeVerificationModal = document.getElementById('closeVerificationModal');
    if (closeVerificationModal) {
        closeVerificationModal.addEventListener('click', () => {
            verificationModal.classList.add('hidden');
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
    addRoomModal?.addEventListener('click', (e) => {
        if (e.target === addRoomModal) {
            addRoomModal.classList.add('hidden');
        }
    });
    
    verificationModal?.addEventListener('click', (e) => {
        if (e.target === verificationModal) {
            verificationModal.classList.add('hidden');
        }
    });
    
    editProfileModal?.addEventListener('click', (e) => {
        if (e.target === editProfileModal) {
            editProfileModal.classList.add('hidden');
        }
    });
}

function setupVerificationHandlers() {
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const verifyOtpBtn = document.getElementById('verifyOtpBtn');
    const submitVerificationBtn = document.getElementById('submitVerificationBtn');
    
    if (sendOtpBtn) {
        sendOtpBtn.addEventListener('click', handleSendOTP);
    }
    
    if (verifyOtpBtn) {
        verifyOtpBtn.addEventListener('click', handleVerifyOTP);
    }
    
    if (submitVerificationBtn) {
        submitVerificationBtn.addEventListener('click', handleSubmitVerification);
    }
}

function handleSendOTP() {
    const phone = document.getElementById('verificationPhone').value;
    
    if (!validatePhone(phone)) {
        showNotification('Please enter a valid phone number', 'error');
        return;
    }
    
    // Simulate OTP sending
    showNotification('OTP sent to your phone!', 'success');
    document.getElementById('otpForm').classList.remove('hidden');
}

function handleVerifyOTP() {
    const otp = document.getElementById('otpCode').value;
    
    if (otp.length !== 6) {
        showNotification('Please enter a valid 6-digit OTP', 'error');
        return;
    }
    
    // Simulate OTP verification
    showNotification('Phone verified successfully!', 'success');
    document.getElementById('otpCode').disabled = true;
    document.getElementById('verifyOtpBtn').disabled = true;
}

function handleSubmitVerification() {
    const ownerUser = getCurrentUser();
    if (!ownerUser) return;
    
    // Update user verification status
    const updatedUser = updateUser(ownerUser.id, { 
        verified: true,
        verificationDate: new Date().toISOString()
    });
    
    setCurrentUser(updatedUser);
    updateVerificationStatus(updatedUser);
    
    verificationModal.classList.add('hidden');
    showNotification('✅ Verification completed! Your listings are now live and visible to students.', 'success');
    
    // Update room statuses to verified
    const ownerRooms = getRoomsByOwner(ownerUser.id);
    const roomCount = ownerRooms.length;
    ownerRooms.forEach(room => {
        updateRoom(room.id, { status: 'verified' });
    });
    
    // Show additional success message for rooms
    if (roomCount > 0) {
        setTimeout(() => {
            showNotification(`🏠 ${roomCount} room${roomCount > 1 ? 's' : ''} ${roomCount > 1 ? 'are' : 'is'} now visible to students!`, 'success');
        }, 2000);
    }
    
    loadOwnerRooms();
}

function setupFileUploadHandlers() {
    const mainPhotoInput = document.getElementById('mainPhoto');
    const additionalPhotosInput = document.getElementById('additionalPhotos');
    const roomVideoInput = document.getElementById('roomVideo');
    const mainPhotoPreview = document.getElementById('mainPhotoPreview');
    const additionalPhotosPreview = document.getElementById('additionalPhotosPreview');
    const videoPreview = document.getElementById('videoPreview');
    
    // Main photo upload handler
    if (mainPhotoInput && mainPhotoPreview) {
        mainPhotoInput.addEventListener('change', function() {
            mainPhotoPreview.innerHTML = '';
            
            if (this.files[0]) {
                const file = this.files[0];
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const previewItem = document.createElement('div');
                        previewItem.className = 'preview-item';
                        previewItem.innerHTML = `
                            <img src="${e.target.result}" alt="Main Photo">
                            <button type="button" class="remove-btn" onclick="removeMainPhoto()">&times;</button>
                        `;
                        mainPhotoPreview.appendChild(previewItem);
                    };
                    reader.readAsDataURL(file);
                } else {
                    showNotification('Please select a valid image file for main photo', 'error');
                    this.value = '';
                }
            }
        });
    }
    
    // Additional photos upload handler
    if (additionalPhotosInput && additionalPhotosPreview) {
        additionalPhotosInput.addEventListener('change', function() {
            additionalPhotosPreview.innerHTML = '';
            
            for (let i = 0; i < this.files.length; i++) {
                const file = this.files[i];
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const previewItem = document.createElement('div');
                        previewItem.className = 'preview-item';
                        previewItem.innerHTML = `
                            <img src="${e.target.result}" alt="Additional Photo ${i + 1}">
                            <button type="button" class="remove-btn" onclick="removeAdditionalPhoto(${i})">&times;</button>
                        `;
                        additionalPhotosPreview.appendChild(previewItem);
                    };
                    reader.readAsDataURL(file);
                } else {
                    showNotification(`File ${file.name} is not a valid image`, 'error');
                }
            }
        });
    }
    
    // Video upload handler
    if (roomVideoInput && videoPreview) {
        roomVideoInput.addEventListener('change', function() {
            videoPreview.innerHTML = '';
            
            if (this.files[0]) {
                const file = this.files[0];
                if (file.type.startsWith('video/')) {
                    // Check file size (50MB limit)
                    if (file.size > 50 * 1024 * 1024) {
                        showNotification('Video file size must be less than 50MB', 'error');
                        this.value = '';
                        return;
                    }
                    
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const previewItem = document.createElement('div');
                        previewItem.className = 'preview-item';
                        previewItem.innerHTML = `
                            <video controls>
                                <source src="${e.target.result}" type="${file.type}">
                                Your browser does not support the video tag.
                            </video>
                            <button type="button" class="remove-btn" onclick="removeVideo()">&times;</button>
                        `;
                        videoPreview.appendChild(previewItem);
                    };
                    reader.readAsDataURL(file);
                } else {
                    showNotification('Please select a valid video file', 'error');
                    this.value = '';
                }
            }
        });
    }
}

// File removal functions
function removeMainPhoto() {
    const mainPhotoInput = document.getElementById('mainPhoto');
    const mainPhotoPreview = document.getElementById('mainPhotoPreview');
    
    if (mainPhotoInput) mainPhotoInput.value = '';
    if (mainPhotoPreview) mainPhotoPreview.innerHTML = '';
    
    showNotification('Main photo removed', 'info');
}

function removeAdditionalPhoto(index) {
    const additionalPhotosInput = document.getElementById('additionalPhotos');
    const additionalPhotosPreview = document.getElementById('additionalPhotosPreview');
    
    if (additionalPhotosInput) {
        // Create a new FileList without the removed file
        const dt = new DataTransfer();
        const files = additionalPhotosInput.files;
        
        for (let i = 0; i < files.length; i++) {
            if (i !== index) {
                dt.items.add(files[i]);
            }
        }
        
        additionalPhotosInput.files = dt.files;
        
        // Trigger change event to refresh preview
        additionalPhotosInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    
    showNotification('Photo removed', 'info');
}

function removeVideo() {
    const roomVideoInput = document.getElementById('roomVideo');
    const videoPreview = document.getElementById('videoPreview');
    
    if (roomVideoInput) roomVideoInput.value = '';
    if (videoPreview) videoPreview.innerHTML = '';
    
    showNotification('Video removed', 'info');
}

// Range input synchronization functions
function setupRangeInputHandlers() {
    // Rent range and input synchronization
    const rentRange = document.getElementById('rentRange');
    const rentInput = document.getElementById('rent');
    
    if (rentRange && rentInput) {
        // Update number input when range changes
        rentRange.addEventListener('input', function() {
            rentInput.value = this.value;
            updateRangeBackground(this);
        });
        
        // Update range when number input changes
        rentInput.addEventListener('input', function() {
            const value = Math.max(1000, Math.min(100000, parseInt(this.value) || 1000));
            this.value = value;
            rentRange.value = value;
            updateRangeBackground(rentRange);
        });
        
        // Initialize background
        updateRangeBackground(rentRange);
    }
    
    // Deposit range and input synchronization
    const depositRange = document.getElementById('depositRange');
    const depositInput = document.getElementById('depositPerPerson');
    
    if (depositRange && depositInput) {
        // Update number input when range changes
        depositRange.addEventListener('input', function() {
            depositInput.value = this.value;
            updateRangeBackground(this);
        });
        
        // Update range when number input changes
        depositInput.addEventListener('input', function() {
            const value = Math.max(0, Math.min(50000, parseInt(this.value) || 0));
            this.value = value;
            depositRange.value = value;
            updateRangeBackground(depositRange);
        });
        
        // Initialize background
        updateRangeBackground(depositRange);
    }
}

function updateRangeBackground(rangeInput) {
    const value = rangeInput.value;
    const min = rangeInput.min || 0;
    const max = rangeInput.max || 100;
    const percentage = ((value - min) / (max - min)) * 100;
    
    // Create gradient background to show progress
    rangeInput.style.background = `linear-gradient(90deg, #2563eb 0%, #2563eb ${percentage}%, #e5e7eb ${percentage}%, #e5e7eb 100%)`;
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
        showOwnerDashboard();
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
    loadOwnerStats(currentUser);
}

function loadProfileInfo(user) {
    const profileInfo = document.getElementById('profileInfo');
    
    profileInfo.innerHTML = `
        <div class="info-item">
            <label>Name:</label>
            <span>${user.name}</span>
        </div>
        <div class="info-item">
            <label>Email:</label>
            <span>${user.email}</span>
        </div>
        <div class="info-item">
            <label>Phone:</label>
            <span>${user.phone || 'Not provided'}</span>
        </div>
        <div class="info-item">
            <label>Address:</label>
            <span>${user.address || 'Not provided'}</span>
        </div>
        <div class="info-item">
            <label>Verification Status:</label>
            <span class="${user.verified ? 'status-verified' : 'status-pending'}">
                ${user.verified ? '✅ Verified' : '⏳ Pending'}
            </span>
        </div>
        <div class="info-item">
            <label>Member Since:</label>
            <span>${formatDate(user.createdAt)}</span>
        </div>
    `;
}

function loadOwnerStats(user) {
    const ownerRooms = getRoomsByOwner(user.id);
    const verifiedRooms = ownerRooms.filter(room => room.status === 'verified');
    const pendingRequests = getJoinRequestsForOwner(user.id).filter(req => req.status === 'pending');
    
    const ownerStats = document.getElementById('ownerStats');
    
    ownerStats.innerHTML = `
        <div class="stat-item">
            <div class="stat-number">${ownerRooms.length}</div>
            <div class="stat-label">Total Listings</div>
        </div>
        <div class="stat-item">
            <div class="stat-number">${verifiedRooms.length}</div>
            <div class="stat-label">Verified Listings</div>
        </div>
        <div class="stat-item">
            <div class="stat-number">${pendingRequests.length}</div>
            <div class="stat-label">Pending Requests</div>
        </div>
    `;
}

function showEditProfile() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    // Pre-fill form with current user data
    document.getElementById('profileName').value = currentUser.name || '';
    document.getElementById('profileEmail').value = currentUser.email || '';
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('profileAddress').value = currentUser.address || '';
    
    editProfileModal.classList.remove('hidden');
}

function handleUpdateProfile(e) {
    e.preventDefault();
    
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    
    const updatedData = {
        name: document.getElementById('profileName').value,
        email: document.getElementById('profileEmail').value,
        phone: document.getElementById('profilePhone').value,
        address: document.getElementById('profileAddress').value
    };
    
    // Validation
    if (!updatedData.name || updatedData.name.length < 2) {
        showNotification('Please enter a valid name', 'error');
        return;
    }
    
    if (!validateEmail(updatedData.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    if (updatedData.phone && !validatePhone(updatedData.phone)) {
        showNotification('Please enter a valid phone number', 'error');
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
window.showAddRoomForm = showAddRoomForm;
window.editRoom = editRoom;
window.viewRoomDetails = viewRoomDetails;
window.closeRoomDetailsModal = closeRoomDetailsModal;
window.deleteRoom = function(roomId) {
    if (confirm('Are you sure you want to delete this room? This action cannot be undone.')) {
        deleteRoom(roomId);
        loadOwnerRooms();
        showNotification('Room deleted successfully', 'success');
    }
};
window.approveRequest = approveRequest;
window.rejectRequest = rejectRequest;
window.removeMainPhoto = removeMainPhoto;
window.removeAdditionalPhoto = removeAdditionalPhoto;
window.removeVideo = removeVideo;
window.removeVideo = removeVideo;

// Navigation update function for main.js
window.updateNavigation = function(user) {
    if (user && user.type === 'owner') {
        showOwnerDashboard();
    }
};

window.resetNavigation = function() {
    showAuthSection();
};