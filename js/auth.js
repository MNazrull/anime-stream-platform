document.addEventListener('DOMContentLoaded', function() {
    const togglePasswordBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password');
    
    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
        });
    }
    
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember-me').checked;
            
            if (!email || !password) {
                showAuthMessage('error', 'Harap isi semua field.');
                return;
            }
            
            showAuthMessage('success', 'Login berhasil! Mengalihkan...');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        });
    }
    
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username')?.value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password')?.value;
            const agreeTerms = document.getElementById('agree-terms')?.checked;
            
            if (!email || !password || !confirmPassword) {
                showAuthMessage('error', 'Harap isi semua field.');
                return;
            }
            
            if (password !== confirmPassword) {
                showAuthMessage('error', 'Kata sandi tidak cocok.');
                return;
            }
            
            if (agreeTerms !== undefined && !agreeTerms) {
                showAuthMessage('error', 'Anda harus menyetujui syarat dan ketentuan.');
                return;
            }
            
            showAuthMessage('success', 'Pendaftaran berhasil! Mengalihkan ke halaman login...');
            
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        });
    }
    
    const googleBtn = document.querySelector('.btn-social.google');
    const facebookBtn = document.querySelector('.btn-social.facebook');
    
    if (googleBtn) {
        googleBtn.addEventListener('click', function() {
            showAuthMessage('info', 'Fitur login dengan Google akan segera hadir.');
        });
    }
    
    if (facebookBtn) {
        facebookBtn.addEventListener('click', function() {
            showAuthMessage('info', 'Fitur login dengan Facebook akan segera hadir.');
        });
    }
    
    const forgotPasswordLink = document.querySelector('.forgot-password');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthMessage('info', 'Fitur reset kata sandi akan segera hadir.');
        });
    }
});

function showAuthMessage(type, message) {
    const existingMessage = document.querySelector('.auth-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageEl = document.createElement('div');
    messageEl.className = `auth-message auth-message-${type}`;
    messageEl.innerHTML = `
        <span>${message}</span>
        <button class="close-message"><i class="fas fa-times"></i></button>
    `;
    
    const authForm = document.querySelector('.auth-form');
    if (authForm) {
        authForm.insertBefore(messageEl, authForm.firstChild);
    } else {
        document.body.insertBefore(messageEl, document.body.firstChild);
    }
    
    const closeBtn = messageEl.querySelector('.close-message');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            messageEl.remove();
        });
    }
    
    if (type !== 'error') {
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.remove();
            }
        }, 5000);
    }
}

const authMessageStyles = `
    .auth-message {
        padding: 15px 20px;
        border-radius: 10px;
        margin-bottom: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        animation: fadeIn 0.3s ease;
    }
    
    .auth-message-error {
        background: rgba(231, 76, 60, 0.2);
        border: 1px solid rgba(231, 76, 60, 0.3);
        color: #e74c3c;
    }
    
    .auth-message-success {
        background: rgba(46, 204, 113, 0.2);
        border: 1px solid rgba(46, 204, 113, 0.3);
        color: #2ecc71;
    }
    
    .auth-message-info {
        background: rgba(52, 152, 219, 0.2);
        border: 1px solid rgba(52, 152, 219, 0.3);
        color: #3498db;
    }
    
    .close-message {
        background: transparent;
        border: none;
        color: inherit;
        cursor: pointer;
        font-size: 16px;
        padding: 0;
        margin-left: 10px;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = authMessageStyles;
document.head.appendChild(styleSheet);