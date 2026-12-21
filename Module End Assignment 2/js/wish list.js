let wishlist = JSON.parse(
  localStorage.getItem("shopnestWishlist")
) || [];

let products = [];

async function fetchProducts() {
  try {
    const response = await fetch("./products.json");

    if (!response.ok) {
      throw new Error("Products could not be loaded");
    }

    products = await response.json();

    displayWishlist();

  } catch (error) {
    console.error(error);
  }
}

function displayWishlist() {
  wishlistGrid.innerHTML = "";

  const wishlistProducts = wishlist
    .map((item) =>
      products.find(
        (product) => Number(product.id) === Number(item.id)
      )
    )
    .filter(Boolean);

  wishlistCount.textContent =
    `${wishlistProducts.length} items`;

  emptyWishlistMessage.hidden = wishlistProducts.length > 0;
  wishlistGrid.hidden = wishlistProducts.length === 0;

  wishlistProducts.forEach((product) => {
    wishlistGrid.innerHTML += `
      <li class="wishlist-card">
        <div class="card-media">
          <img src="${product.imageUrl}" alt="${product.name}">
          <button
        class="remove-button"
        type="button"
        data-id="${product.id}"
        aria-label="Remove ${product.name} from wishlist"
        title="Remove from Wishlist"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M18 6L6 18" />
          <path d="M6 6L18 18" />
        </svg>
      </button>
        </div>

        <div class="card-info">
          <p class="card-category">${product.category}</p>
          <h2 class="card-name">${product.name}</h2>
          <p class="card-price">₹${product.price.toFixed(2)}</p>
        </div>
      </li>
    `;
  });
}
// ==========================================
// REMOVE PRODUCT FROM WISHLIST
// ==========================================

function removeFromWishlist(productId) {
  wishlist = wishlist.filter(
    (item) => Number(item.id) !== Number(productId)
  );

  localStorage.setItem(
    "shopnestWishlist",
    JSON.stringify(wishlist)
  );

  displayWishlist();
}
// ==========================================
// HANDLE REMOVE BUTTON CLICK
// ==========================================

wishlistGrid.addEventListener("click", function (event) {
  const removeButton = event.target.closest(".remove-button");

  if (!removeButton) return;

  const productId = removeButton.dataset.id;

  removeFromWishlist(productId);
});
fetchProducts();