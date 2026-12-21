const form = document.getElementById('login-form');
const emailInput = document.getElementById('login-email');
const passwordInput = document.getElementById('login-password');
const emailBox = document.getElementById('email-box');
const passwordBox = document.getElementById('password-box');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const loginStatus = document.getElementById('login-status');
const toggleBtn = document.getElementById('toggle-password');
const eyeOpen = document.getElementById('eye-open-icon');
const eyeClosed = document.getElementById('eye-closed-icon');
const rememberMe = document.getElementById('remember');

function checkEmail(val) {
    const email = val.trim();
    if (!email) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return 'Please enter a valid email address.';
    }
    return '';
}

function checkPassword(pw) {
    if (!pw) return 'Password is required.';
    if (pw.length < 5) return 'Password must be at least 5 characters long.';
    if (!/[^A-Za-z0-9\s]/.test(pw)) {
        return 'Password must include at least one symbol (e.g. @, #, !, $).';
    }
    return '';
}

function showError(box, errorEl, msg) {
    errorEl.textContent = msg;
    if (msg) {
        box.classList.add('input-error');
    } else {
        box.classList.remove('input-error');
    }
}

const savedEmail = localStorage.getItem('shopnest_remember_email');
if (savedEmail) {
    emailInput.value = savedEmail;
    rememberMe.checked = true;
}

toggleBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    eyeOpen.classList.toggle('d-none', isHidden);
    eyeClosed.classList.toggle('d-none', !isHidden);
});

emailInput.addEventListener('input', () => {
    showError(emailBox, emailError, checkEmail(emailInput.value));
});

passwordInput.addEventListener('input', () => {
    showError(passwordBox, passwordError, checkPassword(passwordInput.value));
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    loginStatus.textContent = '';

    const emailMsg = checkEmail(emailInput.value);
    const pwMsg = checkPassword(passwordInput.value);

    showError(emailBox, emailError, emailMsg);
    showError(passwordBox, passwordError, pwMsg);

    if (emailMsg || pwMsg) return;

    if (rememberMe.checked) {
        localStorage.setItem('shopnest_remember_email', emailInput.value.trim());
    } else {
        localStorage.removeItem('shopnest_remember_email');
    }

    loginStatus.textContent = 'Login successful! Redirecting...';
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 700);
});
