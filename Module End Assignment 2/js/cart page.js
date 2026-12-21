
// ==========================================
// 1. CART PAGE ELEMENTS
// ==========================================

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");
const emptyCartMessage = document.getElementById("emptyCartMessage");

// ==========================================
// 2. APPLICATION DATA
// ==========================================

let products = [];

let cart = JSON.parse(localStorage.getItem("shopnestCart")) || [];

// ==========================================
// 3. FETCH PRODUCTS FROM JSON
// ==========================================

async function fetchProducts() {
  try {
    const response = await fetch("./products.json");

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    products = await response.json();

    displayCart();

  } catch (error) {
    console.error("Error loading products:", error);

    cartItems.innerHTML =
      "<li>Unable to load cart products. Please try again.</li>";
  }
}

// ==========================================
// 4. SAVE CART TO LOCAL STORAGE
// ==========================================

function saveCart() {
  localStorage.setItem("shopnestCart", JSON.stringify(cart));
}

// ==========================================
// 5. UPDATE CART BADGE
// ==========================================

function updateCartCount() {
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.textContent = totalItems;
}

// ==========================================
// 6. DISPLAY CART PRODUCTS
// ==========================================

function displayCart() {
  cartItems.innerHTML = "";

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

    const cartItemElement = document.createElement("li");

    cartItemElement.className = "cart-item";

    cartItemElement.innerHTML = `
      <div class="card-media">
        <img src="${product.imageUrl}" alt="${product.name}">
      </div>

      <div class="cart-item-info">

        <div class="cart-item-top">
          <div class="cart-item-details">
            <h2 class="card-name">${product.name}</h2>
            <p class="cart-variant">${product.category}</p>
          </div>

          <p class="card-price">
            ₹${itemTotal.toFixed(2)}
          </p>
        </div>

        <div class="cart-item-bottom">

          <div class="quantity">

            <button
              class="quantity-button"
              type="button"
              data-action="decrease"
              data-id="${product.id}"
              aria-label="Decrease quantity"
            >−</button>

            <span class="quantity-value">
              ${cartItem.quantity}
            </span>

            <button
              class="quantity-button"
              type="button"
              data-action="increase"
              data-id="${product.id}"
              aria-label="Increase quantity"
            >+</button>

          </div>

          <button
            class="remove-link"
            type="button"
            data-action="remove"
            data-id="${product.id}"
          >
            Remove
          </button>

        </div>
      </div>
    `;

    cartItems.appendChild(cartItemElement);
  });

  // Update subtotal and total
  cartSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
  cartTotal.textContent = `₹${subtotal.toFixed(2)}`;

  // Update header badge
  updateCartCount();

  // Show empty cart message
  emptyCartMessage.hidden = totalItems !== 0;
  cartItems.hidden = totalItems === 0;
}

// ==========================================
// 7. HANDLE QUANTITY AND REMOVE BUTTONS
// ==========================================

cartItems.addEventListener("click", (event) => {

  const button = event.target.closest("button");

  if (!button) return;

  const productId = button.dataset.id;
  const action = button.dataset.action;

  const cartItem = cart.find(
    (item) => String(item.id) === String(productId)
  );

  if (!cartItem) return;

  if (action === "increase") {
    cartItem.quantity++;
  }

  else if (action === "decrease") {
    cartItem.quantity--;

    if (cartItem.quantity <= 0) {
      cart = cart.filter(
        (item) => String(item.id) !== String(productId)
      );
    }
  }

  else if (action === "remove") {
    cart = cart.filter(
      (item) => String(item.id) !== String(productId)
    );
  }

  saveCart();
  displayCart();
});

// ==========================================
// 8. INITIALIZE CART PAGE
// ==========================================

fetchProducts();
