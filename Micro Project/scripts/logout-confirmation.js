/**
 * Logout Confirmation System
 * Reusable logout confirmation modal for admin dashboard
 */

// Logout confirmation modal HTML with inline styles for better compatibility
const LOGOUT_MODAL_HTML = `
    <div id="logoutModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: none; align-items: center; justify-content: center; z-index: 50;">
        <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md mx-4" style="background-color: white; border-radius: 0.5rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); padding: 2rem; width: 100%; max-width: 28rem; margin: 0 1rem;">
            <div class="flex items-center justify-center mb-6" style="display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
                <div class="bg-red-100 p-3 rounded-full" style="background-color: #fee2e2; padding: 0.75rem; border-radius: 50%;">
                    <i class="fas fa-sign-out-alt text-2xl text-red-500" style="font-size: 1.5rem; color: #ef4444;"></i>
                </div>
            </div>
            <h3 class="text-xl font-bold text-center mb-4" style="font-size: 1.25rem; font-weight: 700; text-align: center; margin-bottom: 1rem;">Confirm Logout</h3>
            <p class="text-gray-600 text-center mb-6" style="color: #4b5563; text-align: center; margin-bottom: 1.5rem;">Are you sure you want to logout from the admin panel?</p>
            <div class="flex justify-center space-x-4" style="display: flex; justify-content: center; gap: 1rem;">
                <button id="cancelLogoutBtn" class="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition duration-200" style="padding: 0.5rem 1.5rem; background-color: #e5e7eb; color: #374151; font-weight: 600; border-radius: 0.5rem; border: none; cursor: pointer; transition: background-color 0.2s;">
                    Cancel
                </button>
                <button id="confirmLogoutBtn" class="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-200" style="padding: 0.5rem 1.5rem; background-color: #ef4444; color: white; font-weight: 600; border-radius: 0.5rem; border: none; cursor: pointer; transition: background-color 0.2s;">
                    Logout
                </button>
            </div>
        </div>
    </div>
`;

/**
 * Initialize logout confirmation system
 * This function should be called on page load
 */
function initializeLogoutConfirmation() {
    // Add modal HTML to the page if it doesn't exist
    if (!document.getElementById('logoutModal')) {
        document.body.insertAdjacentHTML('beforeend', LOGOUT_MODAL_HTML);
        
        // Add additional CSS to ensure modal works properly
        const style = document.createElement('style');
        style.textContent = `
            #logoutModal {
                position: fixed !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                bottom: 0 !important;
                background-color: rgba(0, 0, 0, 0.5) !important;
                display: none !important;
                align-items: center !important;
                justify-content: center !important;
                z-index: 9999 !important;
            }
            #logoutModal.show {
                display: flex !important;
            }
            #logoutModal .modal-content {
                background-color: white !important;
                border-radius: 0.5rem !important;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25) !important;
                padding: 2rem !important;
                width: 100% !important;
                max-width: 28rem !important;
                margin: 0 1rem !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Get modal elements
    const logoutModal = document.getElementById('logoutModal');
    const cancelBtn = document.getElementById('cancelLogoutBtn');
    const confirmBtn = document.getElementById('confirmLogoutBtn');

    // Find all logout links and add click handlers
    const logoutLinks = document.querySelectorAll('a[href="login.html"]');
    
    logoutLinks.forEach(link => {
        // Check if it's actually a logout link (has logout icon or text)
        const icon = link.querySelector('i.fa-sign-out-alt');
        const text = link.textContent.toLowerCase().includes('logout');
        
        if (icon || text) {
            link.addEventListener('click', function(e) {
                e.preventDefault(); // Prevent default navigation
                showLogoutModal();
            });
        }
    });

    // Cancel button handler
    cancelBtn.addEventListener('click', hideLogoutModal);

    // Confirm logout button handler
    confirmBtn.addEventListener('click', function() {
        hideLogoutModal();
        // Navigate to login page
        window.location.href = 'login.html';
    });

    // Close modal when clicking outside
    logoutModal.addEventListener('click', function(e) {
        if (e.target === logoutModal) {
            hideLogoutModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && logoutModal.classList.contains('show')) {
            hideLogoutModal();
        }
    });
}

/**
 * Show the logout confirmation modal
 */
function showLogoutModal() {
    const logoutModal = document.getElementById('logoutModal');
    if (logoutModal) {
        logoutModal.classList.add('show');
        logoutModal.style.display = 'flex';
        // Focus on cancel button for accessibility
        document.getElementById('cancelLogoutBtn').focus();
    }
}

/**
 * Hide the logout confirmation modal
 */
function hideLogoutModal() {
    const logoutModal = document.getElementById('logoutModal');
    if (logoutModal) {
        logoutModal.classList.remove('show');
        logoutModal.style.display = 'none';
    }
}

/**
 * Add logout confirmation to a specific element
 * Useful for custom logout buttons
 */
function addLogoutConfirmation(element) {
    if (element) {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            showLogoutModal();
        });
    }
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeLogoutConfirmation);
