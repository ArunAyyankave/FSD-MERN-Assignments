
// ==========================================
// 1. DOM ELEMENTS
// ==========================================

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");
const sortSelect = document.getElementById("sortSelect");

const cartToggle = document.getElementById("cartToggle");
const cartCount = document.getElementById("cartCount");


// ==========================================
// 2. APPLICATION DATA
// ==========================================

let products = [];
let selectedCategory = "All";

let cart =
  JSON.parse(localStorage.getItem("shopnestCart")) || [];

let wishlist =
  JSON.parse(localStorage.getItem("shopnestWishlist")) || [];


// ==========================================
// 3. FETCH PRODUCTS USING ASYNC/AWAIT
// ==========================================

async function fetchProducts() {
  try {
    const response = await fetch("./products.json");

    if (!response.ok) {
      throw new Error("Failed to load products");
    }

    products = await response.json();

    displayProducts(products);

  } catch (error) {
    console.error("Error loading products:", error);

    productGrid.innerHTML =
      "<li>Unable to load products. Please try again.</li>";

    productCount.textContent =
      "Products could not be loaded.";
  }
}


// ==========================================
// 4. DISPLAY PRODUCTS DYNAMICALLY
// ==========================================

function displayProducts(productList) {

  productGrid.innerHTML = productList.map((product) => `
    <div class="product-card" data-id="${product.id}">

      <a href="Product%20Details.html?id=${product.id}"
         class="product-card-link">

        <img src="${product.imageUrl}" alt="${product.name}">

        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.category}</p>

          <div class="product-price">
            <span>₹${product.price}</span>
            <del>₹${product.originalPrice}</del>
          </div>

          <p>⭐ ${product.rating}</p>
        </div>

      </a>

      <button
        class="wishlist-btn"
        type="button"
        data-id="${product.id}"
        aria-label="Add to wishlist"
      >
        ♡
      </button>

      <button
        class="add-to-cart"
        data-id="${product.id}"
        type="button"
      >
        Add to Cart
      </button>

    </div>
  `).join("");

  productCount.textContent =
    `Showing ${productList.length} products`;
}


// ==========================================
// 5. LIVE SEARCH AND CATEGORY FILTER
// ==========================================

function filterProducts() {

  const searchValue = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchValue);

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  sortProducts(filteredProducts);
}


// Live search
searchInput.addEventListener("input", filterProducts);


// Category filter buttons
categoryButtons.forEach((button) => {

  button.addEventListener("click", () => {

    selectedCategory = button.dataset.category;

    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filterProducts();

  });

});


// ==========================================
// 6. SORT PRODUCTS
// ==========================================

function sortProducts(productList) {

  const sortValue = sortSelect.value;

  let sortedProducts = [...productList];

  if (sortValue === "low-to-high") {

    sortedProducts.sort((a, b) => a.price - b.price);

  } else if (sortValue === "high-to-low") {

    sortedProducts.sort((a, b) => b.price - a.price);

  } else if (sortValue === "top-rated") {

    sortedProducts.sort((a, b) => b.rating - a.rating);

  } else {

    sortedProducts.sort((a, b) => a.id - b.id);

  }

  displayProducts(sortedProducts);
}


sortSelect.addEventListener("change", filterProducts);


// ==========================================
// 7. ADD PRODUCTS TO CART
// ==========================================

function addToCart(productId) {

  const existingItem = cart.find(
    (item) => Number(item.id) === Number(productId)
  );

  if (existingItem) {

    existingItem.quantity++;

  } else {

    cart.push({
      id: productId,
      quantity: 1
    });

  }

  saveCart();
  updateCartCount();

}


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
// 9. UPDATE CART HEADER COUNT
// ==========================================

function updateCartCount() {

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalItems;
  }

}


// ==========================================
// 10. WISHLIST FUNCTIONALITY
// ==========================================

function addToWishlist(productId) {

  const alreadyExists = wishlist.some(
    (item) => String(item.id) === String(productId)
  );

  if (alreadyExists) {
    alert("Product is already in your wishlist!");
    return;
  }

  wishlist.push({
    id: productId
  });

  localStorage.setItem(
    "shopnestWishlist",
    JSON.stringify(wishlist)
  );

  // Update wishlist header badge
  if (typeof updateWishlistCount === "function") {
    updateWishlistCount();
  }

  alert("Product added to wishlist!");

}


// ==========================================
// 11. HANDLE PRODUCT CARD BUTTON CLICKS
// ==========================================

productGrid.addEventListener("click", function (event) {

  // Wishlist button
  const wishlistButton = event.target.closest(".wishlist-btn");

  if (wishlistButton) {

    event.preventDefault();

    const productId = Number(wishlistButton.dataset.id);

    addToWishlist(productId);

    return;
  }

  // Add to Cart button
  const addButton = event.target.closest(".add-to-cart");

  if (addButton) {

    event.preventDefault();

    const productId = Number(addButton.dataset.id);

    addToCart(productId);

    return;
  }

});


// ==========================================
// 12. INITIALIZE APPLICATION
// ==========================================

fetchProducts();

updateCartCount();
