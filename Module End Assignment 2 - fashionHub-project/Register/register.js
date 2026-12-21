const form = document.querySelector(".register-form");

const namePattern = /^[A-Za-z ]+$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]{10}$/;

// Get input elements
const nameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Get error elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");


// REAL-TIME VALIDATION

form.addEventListener("input", (event) => {

    // NAME VALIDATION

    if (event.target === nameInput) {

        const fullName = nameInput.value.trim();

        if (fullName === "") {
            nameError.textContent = "Please enter your full name";
        }
        else if (!namePattern.test(fullName)) {
            nameError.textContent = "Name should contain only letters and spaces";
        }
        else {
            nameError.textContent = "";
        }

        nameError.style.color = "red";
    }


    // EMAIL VALIDATION

    if (event.target === emailInput) {

        const email = emailInput.value.trim();

        if (email === "") {
            emailError.textContent = "Please enter your email";
        }
        else if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email";
        }
        else {
            emailError.textContent = "";
        }

        emailError.style.color = "red";
    }


    // PHONE VALIDATION

    if (event.target === phoneInput) {

        const phone = phoneInput.value;

        if (phone === "") {
            phoneError.textContent = "Please enter your phone number";
        }
        else if (!/^[0-9]*$/.test(phone)) {
            phoneError.textContent = "Phone number should contain numbers only";
        }
        else if (phone.length !== 10) {
            phoneError.textContent = "Phone number must contain exactly 10 digits";
        }
        else {
            phoneError.textContent = "";
        }

        phoneError.style.color = "red";
    }


    // PASSWORD VALIDATION

    if (event.target === passwordInput) {

        const password = passwordInput.value;

        if (password === "") {
            passwordError.textContent = "Please enter your password";
        }
        else if (password.length < 8) {
            passwordError.textContent = "Password must contain at least 8 characters";
        }
        else {
            passwordError.textContent = "";
        }

        passwordError.style.color = "red";

        // Recheck confirm password if password changes
        if (confirmPasswordInput.value !== "") {

            if (password !== confirmPasswordInput.value) {
                confirmPasswordError.textContent = "Passwords do not match";
            }
            else {
                confirmPasswordError.textContent = "";
            }

            confirmPasswordError.style.color = "red";
        }
    }


    // CONFIRM PASSWORD VALIDATION

    if (event.target === confirmPasswordInput) {

        const confirmPassword = confirmPasswordInput.value;

        if (confirmPassword === "") {
            confirmPasswordError.textContent = "Please confirm your password";
        }
        else if (confirmPassword !== passwordInput.value) {
            confirmPasswordError.textContent = "Passwords do not match";
        }
        else {
            confirmPasswordError.textContent = "";
        }

        confirmPasswordError.style.color = "red";
    }

});


// FORM SUBMISSION VALIDATION

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value;
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    // Clear previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";

    let isValid = true;


    // NAME VALIDATION

    if (fullName === "") {
        nameError.textContent = "Please enter your full name";
        isValid = false;
    }
    else if (!namePattern.test(fullName)) {
        nameError.textContent = "Name should contain only letters and spaces";
        isValid = false;
    }


    // EMAIL VALIDATION

    if (email === "") {
        emailError.textContent = "Please enter your email";
        isValid = false;
    }
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email";
        isValid = false;
    }


    // PHONE VALIDATION

    if (phone === "") {
        phoneError.textContent = "Please enter your phone number";
        isValid = false;
    }
    else if (!phonePattern.test(phone)) {
        phoneError.textContent = "Please enter a valid 10-digit phone number";
        isValid = false;
    }


    // PASSWORD VALIDATION

    if (password === "") {
        passwordError.textContent = "Please enter your password";
        isValid = false;
    }
    else if (password.length < 8) {
        passwordError.textContent = "Password must contain at least 8 characters";
        isValid = false;
    }


    // CONFIRM PASSWORD VALIDATION

    if (confirmPassword === "") {
        confirmPasswordError.textContent = "Please confirm your password";
        isValid = false;
    }
    else if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Passwords do not match";
        isValid = false;
    }


    // REGISTRATION SUCCESS

    if (isValid) {
        alert("Registration successful!");
    }

});