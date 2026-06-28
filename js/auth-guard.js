import { supabase } from '../src/lib/supabase.js';

const AuthGuard = {
    async init() {
        try {
            const mockUser = localStorage.getItem('mock_current_user');
            
            if (!mockUser) {
                console.warn('AuthGuard: No active session. Redirecting to login.');
                window.location.replace('/auth.html#login');
                return;
            }

            const session = { user: JSON.parse(mockUser) };
            document.dispatchEvent(new CustomEvent('auth-guard:passed', { detail: { session } }));
            
        } catch (err) {
            console.error('AuthGuard Error:', err);
            window.location.replace('/auth.html#login');
        }
    }
};

// Run the guard immediately
AuthGuard.init();

export { AuthGuard };
