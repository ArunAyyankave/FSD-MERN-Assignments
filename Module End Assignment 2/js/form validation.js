

// contact form validation.js
const contactForm = document.getElementById("contactForm");

// Get form values
const names = document.getElementById("full-name");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

const successMessage = document.getElementById("successMessage");

// Name blur validation
names.addEventListener("blur", function () {
  validateName();
});

// Email blur validation
email.addEventListener("blur", function () {
  validateEmail();
});

// Subject blur validation
subject.addEventListener("blur", function () {
  validateSubject();
});

// Message blur validation
message.addEventListener("blur", function () {
  validateMessage();
});

// Name validation function
function validateName() {
  if (names.value.trim() === "") {
    showError(names, "Full name is required");
    return false;
  } else if (names.value.trim().length < 3) {
    showError(names, "Name must contain at least 3 characters");
    return false;
  } else {
    clearError(names);
    return true;
  }
}

// Email validation function
function validateEmail() {
  if (email.value.trim() === "") {
    showError(email, "Email address is required");
    return false;
  } else if (!email.checkValidity()) {
    showError(email, "Please enter a valid email address");
    return false;
  } else {
    clearError(email);
    return true;
  }
}

// Subject validation function
function validateSubject() {
  if (subject.value === "") {
    showError(subject, "Please select a subject");
    return false;
  } else {
    clearError(subject);
    return true;
  }
}

// Message validation function
function validateMessage() {
  if (message.value.trim() === "") {
    showError(message, "Message is required");
    return false;
  } else if (message.value.trim().length < 10) {
    showError(message, "Message must contain at least 10 characters");
    return false;
  } else {
    clearError(message);
    return true;
  }
}

// Form submit validation
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;

  successMessage.textContent = "";

  // Validate all fields
  if (!validateName()) isValid = false;
  if (!validateEmail()) isValid = false;
  if (!validateSubject()) isValid = false;
  if (!validateMessage()) isValid = false;

  // Final result
  if (isValid) {
    successMessage.textContent =
      "Your message has been submitted successfully!";

    successMessage.classList.add("success");

    contactForm.reset();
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



