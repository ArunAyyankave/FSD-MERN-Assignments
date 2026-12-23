const registerForm = document.querySelector('.register_form');

const fName = document.querySelector('#name');
const email = document.querySelector('#email');
const phone = document.querySelector('#phone');
const pwd = document.querySelector('#password');
const cpwd = document.querySelector('#confirmPassword');

const nameError = document.querySelector('.name_error');
const emailError = document.querySelector('.email_error');
const phoneError = document.querySelector('.phone_error');
const passwordError = document.querySelector('.password_error');
const confirmPasswordError = document.querySelector('.confirm_password_error');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

registerForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const isFormValid = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validatePassword(),
        validateCPassword()
    ].every(Boolean);

    if (!isFormValid) {
        return;
    }

    // Get existing users from Local Storage
    let users = JSON.parse(localStorage.getItem('users')) || [];

    const userEmail = email.value.trim().toLowerCase();

    // Check whether email is already registered
    const existingUser = users.find(function(user) {
        return user.email === userEmail;
    });

    if (existingUser) {
        emailError.textContent = "This email is already registered";
        return;
    }

    // Create new user
    const newUser = {
        name: fName.value.trim(),
        email: userEmail,
        phone: phone.value.trim(),
        password: pwd.value
    };

    // Store user
    users.push(newUser);

    localStorage.setItem('users', JSON.stringify(users));

    alert("Registration successful!");

    window.location.href = "./login.html";
});


function validateName() {
    const userName = fName.value.trim();

    if (userName === "") {
        nameError.textContent = "Name is required";
        return false;
    } else {
        nameError.textContent = "";
        return true;
    }
}
fName.addEventListener('input', validateName);

function validateEmail() {
    const userEmail = email.value.trim();

    if (userEmail === "") {
        emailError.textContent = "Email is required";
        return false;
    }
    else if (!emailPattern.test(userEmail)) {
        emailError.textContent = "Please enter a valid email";
        return false;
    }
    else {
        emailError.textContent = "";
        return true;
    }
}
email.addEventListener('input', validateEmail);

// phone Validation
function validatePhone() {
    const userPhone = phone.value.trim();

    if (userPhone === "") {
        phoneError.textContent = "Phone number is required";
        return false;
    }
    else if (!/^[0-9]{10}$/.test(userPhone)) {
        phoneError.textContent = "Please enter a valid 10-digit phone number";
        return false;
    }
    else {
        phoneError.textContent = "";
        return true;
    }
}
phone.addEventListener('input', validatePhone);

// password Validation
function validatePassword() {
    const userPassword = pwd.value;

    if (userPassword === "") {
        passwordError.textContent = "Password is required";
        return false;
    }
    else if (userPassword.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters";
        return false;
    }
    else {
        passwordError.textContent = "";
        return true;
    }
}
pwd.addEventListener('input', validatePassword);
pwd.addEventListener('input', validateCPassword);

//Confirm password Validation
function validateCPassword() {
    const confirmPassword = cpwd.value;
    const userPassword = pwd.value;

    if (confirmPassword === "") {
        confirmPasswordError.textContent = "Please confirm your password";
        return false;
    }
    else if (confirmPassword !== userPassword) {
        confirmPasswordError.textContent = "Passwords do not match";
        return false;
    }
    else {
        confirmPasswordError.textContent = "";
        return true;
    }
}
cpwd.addEventListener('input', validateCPassword);
    