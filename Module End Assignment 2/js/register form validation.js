
const register = document.getElementById("register-form");

const fullname = document.getElementById("full-name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

const successMessage = document.getElementById("successMessage");

// Name validation
function validateName() {
  if (fullname.value.trim() === "") {
    showError(fullname, "Full name is required");
    return false;
  } else if (fullname.value.trim().length < 3) {
    showError(fullname, "Name must contain at least 3 characters");
    return false;
  } else {
    clearError(fullname);
    return true;
  }
}

// Email validation
function validateEmail() {
  if (email.value.trim() === "") {
    showError(email, "Email is required");
    return false;
  } else if (!email.checkValidity()) {
    showError(email, "Please enter a valid email address");
    return false;
  } else {
    clearError(email);
    return true;
  }
}

// Phone validation
function validatePhone() {
  const phonePattern = /^\+?[0-9\s()-]{7,20}$/;

  if (phone.value.trim() === "") {
    showError(phone, "Phone number is required");
    return false;
  } else if (!phonePattern.test(phone.value.trim())) {
    showError(phone, "Please enter a valid phone number");
    return false;
  } else {
    clearError(phone);
    return true;
  }
}

// Password validation
function validatePassword() {
  if (password.value === "") {
    showError(password, "Password is required");
    return false;
  } else if (password.value.length < 8) {
    showError(password, "Password must be at least 8 characters");
    return false;
  } else {
    clearError(password);
    return true;
  }
}

// Confirm password validation
function validateConfirmPassword() {
  if (confirmPassword.value === "") {
    showError(confirmPassword, "Please confirm your password");
    return false;
  } else if (confirmPassword.value !== password.value) {
    showError(confirmPassword, "Passwords do not match");
    return false;
  } else {
    clearError(confirmPassword);
    return true;
  }
}

// Blur events
fullname.addEventListener("blur", validateName);
email.addEventListener("blur", validateEmail);
phone.addEventListener("blur", validatePhone);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);

// Form submit event
register.addEventListener("submit", function (event) {
  event.preventDefault();

  successMessage.textContent = "";
  successMessage.classList.remove("success");

  let isValid = true;

  if (!validateName()) isValid = false;
  if (!validateEmail()) isValid = false;
  if (!validatePhone()) isValid = false;
  if (!validatePassword()) isValid = false;
  if (!validateConfirmPassword()) isValid = false;

  if (isValid) {
    successMessage.textContent =
      "Your account has been registered successfully!";

    successMessage.classList.add("success");

    register.reset();
  }
});

// Show error
function showError(input, message) {
  const error = input.closest(".field").querySelector(".error");

  error.textContent = message;
  input.classList.add("invalid");
}

// Clear error
function clearError(input) {
  const error = input.closest(".field").querySelector(".error");

  error.textContent = "";
  input.classList.remove("invalid");
}
