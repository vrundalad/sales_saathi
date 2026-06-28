import { supabase } from '../../src/lib/supabase.js';

export const SubscriptionService = {
    /**
     * Loads the user's subscription from Supabase, caches it in localStorage,
     * and fires an event so UI components can reactively update.
     */
    async loadFromSupabase(userId) {
        try {
            if (!userId) {
                this.setPlan('free');
                return 'free';
            }

            // [MOCK MODE] Bypass Supabase network call and resolve instantly
            const mockUserStr = localStorage.getItem('mock_current_user');
            if (mockUserStr) {
                const mockUser = JSON.parse(mockUserStr);
                const plan = mockUser.plan || (mockUser.subscription_tier ? mockUser.subscription_tier.toLowerCase() : 'free');
                this.setPlan(plan);
                return plan;
            }

            this.setPlan('free');
            return 'free';
        } catch (err) {
            console.error('SubscriptionService error:', err);
            this.setPlan('free');
            return 'free';
        }
    },

    /**
     * Updates localStorage and dispatches a global event.
     */
    setPlan(planId) {
        const plan = planId.toLowerCase();
        localStorage.setItem('ss_plan', plan);
        // Also update the legacy key for backward compatibility with existing components
        localStorage.setItem('_x_userPlan', JSON.stringify(plan));
        
        window.dispatchEvent(new CustomEvent('ss:planChanged', { detail: { plan } }));
    },

    /**
     * Reads the plan synchronously from localStorage.
     */
    getPlan() {
        return localStorage.getItem('ss_plan') || 'free';
    }
};
