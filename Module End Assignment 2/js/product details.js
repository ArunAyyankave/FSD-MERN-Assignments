
// ==========================================
// 1. DOM ELEMENTS
// ==========================================

const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productRating = document.getElementById("productRating");
const productPrice = document.getElementById("productPrice");
const originalPrice = document.getElementById("originalPrice");
const productImage = document.getElementById("mainProductImage");
const thumbnailImage = document.getElementById("thumbnailImage");
const breadcrumbProduct = document.getElementById("breadcrumbProduct");
const productMessage = document.getElementById("productMessage");

const quantityValue = document.getElementById("quantityValue");
const decreaseQty = document.getElementById("decreaseQty");
const increaseQty = document.getElementById("increaseQty");

const addToCartButton = document.getElementById("addToCartButton");
const buyNowButton = document.getElementById("buyNowButton");

const cartToggle = document.getElementById("cartToggle");
const cartCount = document.getElementById("cartCount");
const cartSection = document.getElementById("cartSection");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");


// ==========================================
// 2. APPLICATION VARIABLES
// ==========================================

let products = [];

let selectedProduct = null;

let quantity = 1;

// Use the same localStorage key as the listing page.

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("shopnestCart")) || [];
} catch (error) {
  console.error("Unable to read saved cart:", error);
  cart = [];
}


// ==========================================
// 3. GET PRODUCT ID FROM URL
// ==========================================

// Example URL:
// Product Details.html?id=6

const urlParams = new URLSearchParams(window.location.search);

const productId = Number(urlParams.get("id")) || 1;


// ==========================================
// 4. FETCH PRODUCT DATA
// ==========================================

async function fetchProducts() {

  try {

    const response = await fetch("./products.json");

    if (!response.ok) {
      throw new Error("Unable to fetch product data");
    }

    products = await response.json();

    // Find the selected product using its ID.

    selectedProduct = products.find(
      (product) => product.id === productId
    );

    if (!selectedProduct) {

      productMessage.textContent = "Product not found.";

      document.getElementById("productDetails").hidden = true;

      return;

    }

    displayProduct();

    displayCart();

  } catch (error) {

    console.error("Error:", error);

    productMessage.textContent =
      "Unable to load product details. Please try again.";

  }

}


// ==========================================
// 5. DISPLAY PRODUCT DETAILS
// ==========================================

function displayProduct() {

  productName.textContent = selectedProduct.name;

  productCategory.textContent = selectedProduct.category;

  productRating.textContent =
    `★ ${selectedProduct.rating} / 5`;

  productPrice.textContent =
    `$${selectedProduct.price.toFixed(2)}`;

  originalPrice.textContent =
    `$${selectedProduct.originalPrice.toFixed(2)}`;

  productImage.src = selectedProduct.imageUrl;

  productImage.alt = selectedProduct.name;

  thumbnailImage.src = selectedProduct.imageUrl;

  thumbnailImage.alt = selectedProduct.name;

  breadcrumbProduct.textContent = selectedProduct.name;

  document.title = `${selectedProduct.name} | FashionHub`;

}


// ==========================================
// 6. PRODUCT QUANTITY
// ==========================================

// Increase quantity

increaseQty.addEventListener("click", () => {

  quantity++;

  quantityValue.textContent = quantity;

});


// Decrease quantity

decreaseQty.addEventListener("click", () => {

  if (quantity > 1) {

    quantity--;

    quantityValue.textContent = quantity;

  }

});


// ==========================================
// 7. ADD PRODUCT TO CART
// ==========================================

function addToCart() {

  if (!selectedProduct) return;

  const existingItem = cart.find(
    (item) => item.id === selectedProduct.id
  );

  if (existingItem) {

    existingItem.quantity += quantity;

  } else {

    cart.push({

      id: selectedProduct.id,

      quantity: quantity

    });

  }

  saveCart();

  displayCart();

  // Reset selected quantity after adding.

  quantity = 1;

  quantityValue.textContent = quantity;

  cartSection.hidden = false;

}


addToCartButton.addEventListener("click", addToCart);


// Buy Now

buyNowButton.addEventListener("click", () => {

  addToCart();

  cartSection.scrollIntoView({
    behavior: "smooth"
  });

});


// ==========================================
// 8. SAVE CART TO LOCAL STORAGE
// ==========================================

function saveCart() {

  localStorage.setItem(
    "shopnestCart",
    JSON.stringify(cart)
  );

}


// ==========================================
// 9. DISPLAY CART
// ==========================================

function displayCart() {

  cartItems.innerHTML = "";

  let total = 0;

  let totalQuantity = 0;

  cart.forEach((item) => {

    const product = products.find(
      (product) => product.id === item.id
    );

    if (!product) return;

    const itemTotal = product.price * item.quantity;

    total += itemTotal;

    totalQuantity += item.quantity;

    const cartItem = document.createElement("div");

    cartItem.className = "cart-item";

    cartItem.innerHTML = `

      <div class="cart-item-info">

        <h4>${product.name}</h4>

        <p>$${product.price.toFixed(2)}</p>

      </div>

      <div class="cart-item-actions">

        <button
          type="button"
          class="decrease-quantity"
          data-id="${product.id}"
          aria-label="Decrease quantity"
        >
          -
        </button>

        <span>${item.quantity}</span>

        <button
          type="button"
          class="increase-quantity"
          data-id="${product.id}"
          aria-label="Increase quantity"
        >
          +
        </button>

        <button
          type="button"
          class="remove-item"
          data-id="${product.id}"
        >
          Remove
        </button>

      </div>

    `;

    cartItems.appendChild(cartItem);

  });


  // Update total price.

  cartTotal.textContent = `$${total.toFixed(2)}`;


  // Update header cart count.

  cartCount.textContent = totalQuantity;


  // Show empty cart message.

  if (totalQuantity === 0) {

    cartItems.innerHTML = "<p>Your cart is empty.</p>";

  }

}


// ==========================================
// 10. CART QUANTITY AND REMOVE EVENTS
// ==========================================

cartItems.addEventListener("click", (event) => {

  const button = event.target.closest("button");

  if (!button) return;

  const productId = Number(button.dataset.id);

  const cartItem = cart.find(
    (item) => item.id === productId
  );

  if (!cartItem) return;


  // Increase quantity.

  if (button.classList.contains("increase-quantity")) {

    cartItem.quantity++;

  }


  // Decrease quantity.

  else if (button.classList.contains("decrease-quantity")) {

    cartItem.quantity--;

    if (cartItem.quantity <= 0) {

      cart = cart.filter(
        (item) => item.id !== productId
      );

    }

  }


  // Remove product.

  else if (button.classList.contains("remove-item")) {

    cart = cart.filter(
      (item) => item.id !== productId
    );

  }


  saveCart();

  displayCart();

});


// ==========================================
// 11. OPEN AND CLOSE CART
// ==========================================

cartToggle.addEventListener("click", () => {

  cartSection.hidden = !cartSection.hidden;

});


closeCart.addEventListener("click", () => {

  cartSection.hidden = true;

});


// ==========================================
// 12. PRODUCT GALLERY
// ==========================================

const thumbnail = document.querySelector(".thumb");

thumbnail.addEventListener("click", () => {

  productImage.src = thumbnailImage.src;

  thumbnail.setAttribute("aria-pressed", "true");

});


// ==========================================
// 13. WISHLIST BUTTON
// ==========================================

const wishlistButton = document.getElementById("wishlistButton");

wishlistButton.addEventListener("click", () => {

  const isSelected =
    wishlistButton.classList.toggle("selected");

  wishlistButton.textContent = isSelected ? "♥" : "♡";

});


// ==========================================
// 14. DESCRIPTION ACCORDION
// ==========================================

const accordionTrigger =
  document.querySelector(".accordion-trigger");

const description =
  document.getElementById("productDescription");

accordionTrigger.addEventListener("click", () => {

  const isOpen =
    accordionTrigger.getAttribute("aria-expanded") === "true";

  accordionTrigger.setAttribute(
    "aria-expanded",
    String(!isOpen)
  );

  description.hidden = isOpen;

});


// ==========================================
// 15. INITIALIZE APPLICATION
// ==========================================

fetchProducts();
