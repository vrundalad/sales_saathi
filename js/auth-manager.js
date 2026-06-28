import { supabase } from '../src/lib/supabase.js';
import { SubscriptionService } from './permissions/subscriptionService.js';

// Ensure Alpine store is created before Alpine initializes if possible
document.addEventListener('alpine:init', () => {
    window.Alpine.store('auth', {
        isAuthenticated: false,
        user: null
    });
});

const AuthManager = {
    async init() {
        try {
            const mockUser = localStorage.getItem('mock_current_user');
            if (mockUser) {
                this.updateState({ user: JSON.parse(mockUser) });
            } else {
                this.updateState(null);
            }
        } catch (err) {
            console.error('AuthManager Initialization Error:', err);
        }
    },

    async updateState(session) {
        const isAuthenticated = !!session;
        const user = session ? session.user : null;

        if (user) {
            await SubscriptionService.loadFromSupabase(user.id);
        } else {
            SubscriptionService.setPlan('free');
        }

        const updateAlpine = () => {
            if (window.Alpine && window.Alpine.store) {
                try {
                    const store = window.Alpine.store('auth');
                    if (store) {
                        store.isAuthenticated = isAuthenticated;
                        store.user = user;
                    } else {
                        window.Alpine.store('auth', { isAuthenticated, user });
                    }
                } catch (e) {
                    window.Alpine.store('auth', { isAuthenticated, user });
                }
            }
        };

        // Try to update immediately, or wait if Alpine isn't ready
        if (window.Alpine) {
            updateAlpine();
        } else {
            document.addEventListener('alpine:initialized', updateAlpine, { once: true });
        }
    },

    async logout() {
        try {
            // Clear local mock user state
            localStorage.removeItem('mock_current_user');
            localStorage.removeItem('_x_userPlan');
            
            // Redirect user to home or login
            if (window.location.pathname.includes('dashboard') || window.location.pathname.includes('settings') || window.location.pathname.includes('deal-risk-tracking')) {
                window.location.href = '/auth.html#login';
            } else {
                window.location.href = '/index.html';
            }
        } catch (err) {
            console.error('Error during logout:', err);
        }
    }
};

// Bind globally for the Alpine.js header click handlers
window.logoutUser = () => AuthManager.logout();

// Start the manager
AuthManager.init();

export { AuthManager };
