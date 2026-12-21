let products = [];
let currentProducts = [];
let selectedCategory = "all";

const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cart-count");
const productGrid = document.getElementById("productGrid");
const categoryButtons = document.querySelectorAll(".categoryButton");

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// Display Product Cards

function displayProducts(productsToDisplay) {

    const productCount = document.getElementById("productCount");
    const noProductsMessage = document.getElementById("noProductsMessage");

    productGrid.innerHTML = "";

    productCount.textContent = `Showing ${productsToDisplay.length} products`;

    if (productsToDisplay.length === 0) {

        noProductsMessage.style.display = "block";
        return;

    } else {

        noProductsMessage.style.display = "none";

    }

    productsToDisplay.forEach(product => {

        const productCard = document.createElement("article");

        productCard.className = "productCard";
        productCard.dataset.productId = product.id;

        productCard.innerHTML = `

            <div class="productImageContainer">

                <img
                    src="${product.imageUrl}"
                    alt="${product.name}"
                    class="productImage"
                >

                <button class="wishlistButton" aria-label="Add to wishlist">
                    &#9825;
                </button>

            </div>

            <div class="productDetails">

                <div class="productTitleRating">

                    <h3 class="productName">${product.name}</h3>

                    ${
                        product.rating !== null && product.rating !== undefined
                        ? `<span class="productRating">&#9733; ${product.rating}</span>`
                        : ""
                    }

                </div>

                <p class="productCategory">${product.category}</p>

                <p class="productPrice">
                    $${product.price}
                    ${
                        product.originalPrice !== null && product.originalPrice !== undefined
                        ? `<del>$${product.originalPrice}</del>`
                        : ""
                    }
                </p>

                <button class="addToCartButton">
                    Add to Cart
                </button>

            </div>

        `;

        productGrid.appendChild(productCard);

    });

}


// Update Active Navigation

function updateActiveNavigation() {

    const params = new URLSearchParams(window.location.search);
    const selectedDepartment = params.get("category");

    const menLink = document.getElementById("menLink");
    const accessoriesLink = document.getElementById("accessoriesLink");

    menLink.classList.remove("activeLink");
    accessoriesLink.classList.remove("activeLink");

    if (selectedDepartment === "men") {

        menLink.classList.add("activeLink");

    } else if (selectedDepartment === "accessories") {

        accessoriesLink.classList.add("activeLink");

    }

}


// Apply Search and Category Filters

function applyFilters() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredProducts = currentProducts.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue);

        let matchesCategory = false;

        if (selectedCategory === "all") {

            matchesCategory = true;

        } else if (selectedCategory === "Clothing") {

            matchesCategory = ["Outerwear", "Tops", "Bottoms"]
                .includes(product.category);

        } else {

            matchesCategory = product.category === selectedCategory;

        }

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}


// Update Cart Count

function updateCartCount() {

    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
    });

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

}


// Fetch Products from JSON

async function fetchProducts() {

    try {

        const res = await fetch("../products.json");

        if (!res.ok) {
            throw new Error("Failed to fetch products");
        }

        products = await res.json();

        console.log(products);

        const params = new URLSearchParams(window.location.search);
        const selectedDepartment = params.get("category");

        const filteredProducts = products.filter(product => {
            return String(product.department || "").toLowerCase() === selectedDepartment;
        });

        currentProducts = filteredProducts;

        applyFilters();

        updateActiveNavigation();

    } catch (error) {

        console.error("Error fetching products:", error);

    }

}


// Live Product Search

searchInput.addEventListener("input", function() {

    applyFilters();

});


// Category Filtering

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(item => {
            item.classList.remove("activeCategory");
        });

        button.classList.add("activeCategory");

        applyFilters();

    });

});


// Add Product to Cart

productGrid.addEventListener("click", function(event) {

    if (event.target.classList.contains("addToCartButton")) {

        const productCard = event.target.closest(".productCard");

        const productId = Number(productCard.dataset.productId);

        const selectedProduct = products.find(product => {
            return product.id === productId;
        });

        const existingProduct = cart.find(item => {
            return item.id === productId;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: selectedProduct.price,
                image: selectedProduct.imageUrl,
                quantity: 1
            });

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert("Product added to cart!");

    }

});


// Initialize Page

updateCartCount();

fetchProducts();