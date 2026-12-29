const cartStorageKey = "ynot-cart";
const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const categoryButtons = document.querySelectorAll(".store-category");
const noProductsMessage = document.querySelector("#no-products");
const productCount = document.querySelector("#product-count");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartHeadingCount = document.querySelector("#cart-heading-count");
const cartTotal = document.querySelector("#cart-total");
const emptyCartMessage = document.querySelector("#empty-cart");
const appMessage = document.querySelector("#app-message");

let products = [];
let selectedCategory = "All";
let cart = loadCart();

function formatPrice(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function loadCart() {
  try {
    const savedCart = localStorage.getItem(cartStorageKey);
    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) throw new Error("Saved cart data is not a list.");

    return parsedCart.filter((item) => (
      Number.isInteger(item.id) && Number.isInteger(item.quantity) && item.quantity > 0
    ));
  } catch (error) {
    appMessage.textContent = "We couldn't restore your saved cart. You can still shop and add items.";
    console.error("Could not restore the saved cart:", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    appMessage.textContent = "";
  } catch (error) {
    appMessage.textContent = "Your cart changed, but we couldn't save it on this device.";
    console.error("Could not save the cart:", error);
  }
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const image = document.createElement("img");
  image.src = product.imageUrl;
  image.alt = product.name;
  image.loading = "lazy";

  const details = document.createElement("div");
  details.className = "store-product-details";

  const category = document.createElement("p");
  category.className = "store-product-category";
  category.textContent = product.category;

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const rating = document.createElement("p");
  rating.className = "store-rating";
  rating.textContent = `★ ${product.rating.toFixed(1)}`;
  rating.setAttribute("aria-label", `Rated ${product.rating.toFixed(1)} out of 5`);

  const priceRow = document.createElement("div");
  priceRow.className = "store-price-row";

  const price = document.createElement("strong");
  price.textContent = formatPrice(product.price);

  const originalPrice = document.createElement("del");
  originalPrice.textContent = formatPrice(product.originalPrice);

  const addButton = document.createElement("button");
  addButton.className = "store-add-button";
  addButton.type = "button";
  addButton.textContent = "Add to cart";
  addButton.addEventListener("click", () => changeQuantity(product.id, 1));

  priceRow.append(price, originalPrice);
  details.append(category, name, rating, priceRow, addButton);
  card.append(image, details);
  return card;
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const visibleProducts = products.filter((product) => {
    const matchesName = product.name.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesName && matchesCategory;
  });

  productGrid.replaceChildren(...visibleProducts.map(createProductCard));
  noProductsMessage.hidden = visibleProducts.length > 0;
  productCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "find" : "finds"}`;
}

function renderCart() {
  cart = cart.filter((item) => products.some((product) => product.id === item.id));
  cartItems.replaceChildren();

  let itemCount = 0;
  let total = 0;

  cart.forEach((item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    if (!product) return;

    itemCount += item.quantity;
    total += product.price * item.quantity;

    const row = document.createElement("div");
    row.className = "store-cart-item";

    const image = document.createElement("img");
    image.src = product.imageUrl;
    image.alt = "";
    image.loading = "lazy";

    const details = document.createElement("div");
    details.className = "store-cart-item-details";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(product.price * item.quantity);

    const controls = document.createElement("div");
    controls.className = "store-quantity-controls";

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.textContent = "−";
    decreaseButton.setAttribute("aria-label", `Decrease ${product.name} quantity`);
    decreaseButton.addEventListener("click", () => changeQuantity(product.id, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;
    quantity.setAttribute("aria-label", `Quantity: ${item.quantity}`);

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.textContent = "+";
    increaseButton.setAttribute("aria-label", `Increase ${product.name} quantity`);
    increaseButton.addEventListener("click", () => changeQuantity(product.id, 1));

    const removeButton = document.createElement("button");
    removeButton.className = "store-remove-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.addEventListener("click", () => removeFromCart(product.id));

    controls.append(decreaseButton, quantity, increaseButton, removeButton);
    details.append(name, price, controls);
    row.append(image, details);
    cartItems.append(row);
  });

  cartCount.textContent = itemCount;
  cartHeadingCount.textContent = `(${itemCount})`;
  cartTotal.textContent = formatPrice(total);
  emptyCartMessage.hidden = cart.length > 0;
}

function changeQuantity(productId, amount) {
  const cartItem = cart.find((item) => item.id === productId);

  if (cartItem) {
    cartItem.quantity += amount;
    if (cartItem.quantity <= 0) {
      cart = cart.filter((item) => item.id !== productId);
    }
  } else if (amount > 0) {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

async function loadProducts() {
  try {
    const response = await fetch("products.json");
    if (!response.ok) throw new Error(`Product request failed (${response.status}).`);

    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Product data must be a list.");

    products = data;
    renderProducts();
    renderCart();
  } catch (error) {
    appMessage.textContent = "We couldn't load the products. Please try again after refreshing the page.";
    console.error("Could not load products:", error);
  }
}

searchInput.addEventListener("input", renderProducts);

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((categoryButton) => {
      const isSelected = categoryButton === button;
      categoryButton.classList.toggle("active", isSelected);
      categoryButton.setAttribute("aria-pressed", isSelected);
    });
    renderProducts();
  });
});

loadProducts();
