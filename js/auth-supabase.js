import { supabase, authHelper } from '../src/lib/supabase.js';

// Toggle password visibility function (global so it works with inline onclick)
window.toggleVisibility = function(targetId, btnElement) {
    const input = document.getElementById(targetId);
    const eyeIcon = btnElement.querySelector('.eye-icon');
    const eyeOffIcon = btnElement.querySelector('.eye-off-icon');

    if (input.type === 'password') {
        input.type = 'text';
        eyeIcon.classList.add('hidden');
        eyeOffIcon.classList.remove('hidden');
    } else {
        input.type = 'password';
        eyeIcon.classList.remove('hidden');
        eyeOffIcon.classList.add('hidden');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // LOGOUT SUCCESS MESSAGE HANDLING
    // -------------------------------------------------------------
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('logout') === 'success') {
        const loginSuccessAlert = document.getElementById('loginSuccessAlert');
        if (loginSuccessAlert) {
            loginSuccessAlert.textContent = "Logged out successfully.";
            loginSuccessAlert.classList.remove('hidden');
            // Clean up the URL without reloading the page
            window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
        }
    }
    // -------------------------------------------------------------
    // SIGNUP LOGIC (Using the shared authHelper)
    // -------------------------------------------------------------
    const signupForm = document.getElementById('supabaseSignupForm');
    
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Elements
            const fullNameInput = document.getElementById('signupFullName');
            const emailInput = document.getElementById('signupEmail');
            const passwordInput = document.getElementById('signupPassword');
            const confirmPasswordInput = document.getElementById('signupConfirmPassword');
            const submitBtn = document.getElementById('signupSubmitBtn');
            const btnText = document.getElementById('signupBtnText');
            const spinner = document.getElementById('signupSpinner');
            
            // Error blocks
            const errorAlert = document.getElementById('signupErrorAlert');
            const successAlert = document.getElementById('signupSuccessAlert');
            const fullNameError = document.getElementById('signupFullNameError');
            const emailError = document.getElementById('signupEmailError');
            const passwordError = document.getElementById('signupPasswordError');
            const confirmPasswordError = document.getElementById('signupConfirmPasswordError');
            
            // Reset state
            errorAlert.classList.add('hidden');
            successAlert.classList.add('hidden');
            fullNameError.classList.add('hidden');
            emailError.classList.add('hidden');
            passwordError.classList.add('hidden');
            confirmPasswordError.classList.add('hidden');

            const fullName = fullNameInput.value.trim();
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const confirmPassword = confirmPasswordInput.value;
            
            let isValid = true;
            
            if (!fullName) {
                fullNameError.textContent = "Full name is required.";
                fullNameError.classList.remove('hidden');
                isValid = false;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                emailError.textContent = "Please enter a valid email address.";
                emailError.classList.remove('hidden');
                isValid = false;
            }
            
            if (password.length < 8) {
                passwordError.textContent = "Password must be at least 8 characters.";
                passwordError.classList.remove('hidden');
                isValid = false;
            }
            
            if (password !== confirmPassword) {
                confirmPasswordError.textContent = "Passwords do not match.";
                confirmPasswordError.classList.remove('hidden');
                isValid = false;
            }
            
            if (!isValid) return;
            
            // Loading state
            submitBtn.disabled = true;
            btnText.classList.add('hidden');
            spinner.classList.remove('hidden');
            
            try {
                // Simulate Network Delay
                setTimeout(() => {
                    const users = JSON.parse(localStorage.getItem('mock_users') || '{}');
                    if (users[email]) {
                        errorAlert.textContent = "Email is already registered.";
                        errorAlert.classList.remove('hidden');
                        
                        submitBtn.disabled = false;
                        btnText.classList.remove('hidden');
                        spinner.classList.add('hidden');
                        return;
                    }
                    
                    // Save user to localStorage
                    users[email] = {
                        id: 'usr_' + Math.random().toString(36).substr(2, 9),
                        full_name: fullName,
                        email: email,
                        password: password
                    };
                    localStorage.setItem('mock_users', JSON.stringify(users));
                    
                    successAlert.textContent = "Account created successfully.";
                    successAlert.classList.remove('hidden');
                    
                    // Set mock plan and redirect straight to dashboard
                    localStorage.setItem('_x_userPlan', JSON.stringify('free'));
                    localStorage.setItem('mock_current_user', JSON.stringify(users[email]));
                    
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1500);
                }, 800);
                
            } catch (error) {
                errorAlert.textContent = error.message;
                errorAlert.classList.remove('hidden');
                
                // Restore button state
                submitBtn.disabled = false;
                btnText.classList.remove('hidden');
                spinner.classList.add('hidden');
            }
        });
    }

    // -------------------------------------------------------------
    // LOGIN LOGIC (Using the shared authHelper)
    // -------------------------------------------------------------
    const loginForm = document.getElementById('supabaseLoginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const emailInput = document.getElementById('loginEmail');
            const passwordInput = document.getElementById('loginPassword');
            const submitBtn = document.getElementById('loginSubmitBtn');
            const btnText = document.getElementById('loginBtnText');
            const spinner = document.getElementById('loginSpinner');
            const errorAlert = document.getElementById('loginErrorAlert');
            
            errorAlert.classList.add('hidden');

            const email = emailInput.value.trim();
            const password = passwordInput.value;
            
            if (!email || !password) {
                errorAlert.textContent = "Email and password are required.";
                errorAlert.classList.remove('hidden');
                return;
            }
            
            // Show loading spinner
            submitBtn.disabled = true;
            btnText.classList.add('hidden');
            spinner.classList.remove('hidden');
            
            try {
                // Simulate Network Delay
                setTimeout(() => {
                    const users = JSON.parse(localStorage.getItem('mock_users') || '{}');
                    const user = users[email];
                    
                    if (!user || user.password !== password) {
                        errorAlert.textContent = "Invalid email or password.";
                        errorAlert.classList.remove('hidden');
                        
                        submitBtn.disabled = false;
                        btnText.classList.remove('hidden');
                        spinner.classList.add('hidden');
                        return;
                    }
                    
                    const successAlert = document.getElementById('loginSuccessAlert');
                    if (successAlert) {
                        successAlert.textContent = "Logged in successfully.";
                        successAlert.classList.remove('hidden');
                    }
                    
                    localStorage.setItem('_x_userPlan', JSON.stringify('pro')); // Default to pro for mock
                    localStorage.setItem('mock_current_user', JSON.stringify(user));
                    
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1000);
                }, 800);
                
            } catch (error) {
                errorAlert.textContent = error.message;
                errorAlert.classList.remove('hidden');
                
                submitBtn.disabled = false;
                btnText.classList.remove('hidden');
                spinner.classList.add('hidden');
            }
        });
    }
});

