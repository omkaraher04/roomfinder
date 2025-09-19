// ===== EMPTY STORAGE INITIALIZATION =====
// This script initializes empty localStorage for signup-first flow
// Users must sign up to create accounts - no demo data is auto-loaded

// Function to initialize empty storage structure
function initializeEmptyStorage() {
    // Initialize storage structure only if it doesn't exist
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    if (!localStorage.getItem('rooms')) {
        localStorage.setItem('rooms', JSON.stringify([]));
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
    
    console.log('Empty storage initialized. Users must sign up to create accounts.');
}

// Function to create demo data (now just initializes empty storage for signup-first flow)
function createDemoData() {
    // Initialize empty storage structure for fresh start
    // This ensures clean setup without pre-loaded demo users
    initializeEmptyStorage();
    
    console.log('Demo data function called - initializing empty storage for signup-first flow.');
}

// Function to reset demo data (now clears all data for fresh start)
function resetDemoData() {
    const confirmed = confirm('This will clear all data and start fresh. Are you sure?');
    if (confirmed) {
        localStorage.clear();
        initializeEmptyStorage();
        location.reload();
    }
}

// Auto-initialize empty storage if localStorage is empty
if (!localStorage.getItem('users')) {
    initializeEmptyStorage();
}

// Make functions globally available
window.createDemoData = createDemoData;
window.resetDemoData = resetDemoData;
window.initializeEmptyStorage = initializeEmptyStorage;