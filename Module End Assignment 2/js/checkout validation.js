
// ==========================================
// 1. CHECKOUT FORM ELEMENTS
// ==========================================

const checkoutForm = document.getElementById("checkout-form");

const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const street = document.getElementById("street");
const city = document.getElementById("city");
const state = document.getElementById("state");
const zip = document.getElementById("zip");

// ==========================================
// 2. CHECKOUT SUMMARY ELEMENTS
// ==========================================

const checkoutItems = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutShipping = document.getElementById("checkoutShipping");
const checkoutTax = document.getElementById("checkoutTax");
const checkoutTotal = document.getElementById("checkoutTotal");
const emptyCheckoutMessage = document.getElementById("emptyCheckoutMessage");
const cartCount = document.getElementById("cartCount");

const continueButton = document.querySelector(".continue-button");

// ==========================================
// 3. APPLICATION DATA
// ==========================================

let products = [];
let cart = JSON.parse(localStorage.getItem("shopnestCart")) || [];

const TAX_RATE = 0.08;
const SHIPPING_CHARGE = 0;

// ==========================================
// 4. FETCH PRODUCTS FROM JSON
// ==========================================

async function fetchProducts() {
  try {
    const response = await fetch("./products.json");

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    products = await response.json();

    displayCheckoutItems();

  } catch (error) {
    console.error("Error loading products:", error);

    checkoutItems.innerHTML = "<li>Unable to load order details.</li>";
  }
}

// ==========================================
// 5. DISPLAY CHECKOUT PRODUCTS
// ==========================================

function displayCheckoutItems() {

  checkoutItems.innerHTML = "";

  let subtotal = 0;
  let totalItems = 0;

  cart.forEach((cartItem) => {

    const product = products.find(
      (item) => String(item.id) === String(cartItem.id)
    );

    if (!product) return;

    const itemTotal = product.price * cartItem.quantity;

    subtotal += itemTotal;
    totalItems += cartItem.quantity;

    const itemElement = document.createElement("li");

    itemElement.className = "summary-item";

    itemElement.innerHTML = `
      <div class="summary-item-image">
        <img src="${product.imageUrl}" alt="${product.name}">
        <span class="item-quantity">${cartItem.quantity}</span>
      </div>

      <div class="summary-item-details">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
      </div>

      <p class="summary-item-price">
        ₹${itemTotal.toFixed(2)}
      </p>
    `;

    checkoutItems.appendChild(itemElement);
  });

  // ========================================
  // 6. CALCULATE ORDER TOTALS
  // ========================================

  const shipping = subtotal > 0 ? SHIPPING_CHARGE : 0;

  const tax = subtotal * TAX_RATE;

  const total = subtotal + shipping + tax;

  checkoutSubtotal.textContent = `₹${subtotal.toFixed(2)}`;

  checkoutShipping.textContent =
    shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`;

  checkoutTax.textContent = `₹${tax.toFixed(2)}`;

  checkoutTotal.textContent = `₹${total.toFixed(2)}`;

  // Update header cart badge
  cartCount.textContent = totalItems;

  // Show empty cart message
  emptyCheckoutMessage.hidden = totalItems !== 0;

  checkoutItems.hidden = totalItems === 0;

  // Disable payment button when cart is empty
  continueButton.disabled = totalItems === 0;
}

// ==========================================
// 7. FORM VALIDATION FUNCTIONS
// ==========================================

function showError(input, message) {
  const field = input.closest(".field");
  const error = field.querySelector(".error");

  error.textContent = message;
  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  const field = input.closest(".field");
  const error = field.querySelector(".error");

  error.textContent = "";
  input.classList.remove("invalid");
  input.removeAttribute("aria-invalid");
}

// Validate First Name
function validateFirstName() {
  if (firstName.value.trim() === "") {
    showError(firstName, "First name is required");
    return false;
  }

  clearError(firstName);
  return true;
}

// Validate Email
function validateEmail() {
  const emailValue = email.value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === "") {
    showError(email, "Email address is required");
    return false;
  }

  if (!emailPattern.test(emailValue)) {
    showError(email, "Please enter a valid email address");
    return false;
  }

  clearError(email);
  return true;
}

// Validate Street Address
function validateStreet() {
  if (street.value.trim() === "") {
    showError(street, "Street address is required");
    return false;
  }

  clearError(street);
  return true;
}

// Validate City
function validateCity() {
  if (city.value.trim() === "") {
    showError(city, "City is required");
    return false;
  }

  clearError(city);
  return true;
}

// Validate State
function validateState() {
  if (state.value === "") {
    showError(state, "Please select your state");
    return false;
  }

  clearError(state);
  return true;
}

// Validate ZIP Code
function validateZip() {
  const zipValue = zip.value.trim();

  const zipPattern = /^\d{5}(-\d{4})?$/;

  if (zipValue === "") {
    clearError(zip);
    return true;
  }

  if (!zipPattern.test(zipValue)) {
    showError(zip, "Enter a valid ZIP code");
    return false;
  }

  clearError(zip);
  return true;
}

// ==========================================
// 8. FORM SUBMISSION
// ==========================================

checkoutForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const isFirstNameValid = validateFirstName();
  const isEmailValid = validateEmail();
  const isStreetValid = validateStreet();
  const isCityValid = validateCity();
  const isStateValid = validateState();
  const isZipValid = validateZip();

  const isFormValid =
    isFirstNameValid &&
    isEmailValid &&
    isStreetValid &&
    isCityValid &&
    isStateValid &&
    isZipValid;

  if (isFormValid) {
  window.location.href = "Order%20Success.html";
}
});

// ==========================================
// 9. REAL-TIME VALIDATION
// ==========================================

firstName.addEventListener("input", validateFirstName);

email.addEventListener("input", validateEmail);

street.addEventListener("input", validateStreet);

city.addEventListener("input", validateCity);

state.addEventListener("change", validateState);

zip.addEventListener("input", validateZip);

// ==========================================
// 10. INITIALIZE CHECKOUT PAGE
// ==========================================

fetchProducts();
