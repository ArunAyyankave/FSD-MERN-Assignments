// login form validation.js


const loginForm = document.getElementById("loginForm");

const loginemail = document.getElementById("login-email");
const password = document.getElementById("login-password");

const loginSuccess = document.getElementById("loginSuccess");

// Email validation
function validateEmail() {
  if (loginemail.value.trim() === "") {
    showError(loginemail, "Email is required");
    return false;
  } else if (!loginemail.checkValidity()) {
    showError(loginemail, "Please enter a valid email address");
    return false;
  } else {
    clearError(loginemail);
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

// Email blur event
loginemail.addEventListener("blur", function () {
  validateEmail();
});

// Password blur event
password.addEventListener("blur", function () {
  validatePassword();
});

// Form submit event
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  loginSuccess.textContent = "";

  let isValid = true;

  // Validate email
  if (!validateEmail()) {
    isValid = false;
  }

  // Validate password
  if (!validatePassword()) {
    isValid = false;
  }

  // Final result
  if (isValid) {
    loginSuccess.textContent = "Login form validated successfully!";

    loginForm.reset();
  }
});

// Show error message
function showError(input, message) {
  const error = input.closest(".field").querySelector(".error");

  error.textContent = message;
  input.classList.add("invalid");
}

// Clear error message
function clearError(input) {
  const error = input.closest(".field").querySelector(".error");

  error.textContent = "";
  input.classList.remove("invalid");
}
