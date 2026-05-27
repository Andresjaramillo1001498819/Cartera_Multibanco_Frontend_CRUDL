document.addEventListener('DOMContentLoaded', () => {
    if (sessionStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'index.html';
        return;
    }

    const loginForm = document.getElementById('login-form');
    const errorMsg = document.getElementById('error-msg');

    const SUPERADMIN_USER = "admin";
    const SUPERADMIN_PASS = "admin123";

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const usernameInput = document.getElementById('username').value.trim();
        const passwordInput = document.getElementById('password').value;

        if (usernameInput === SUPERADMIN_USER && passwordInput === SUPERADMIN_PASS) {
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('username', usernameInput);
            
            window.location.href = 'index.html';
        } else {
            errorMsg.style.display = 'block';
            document.getElementById('password').value = '';
        }
    });
});