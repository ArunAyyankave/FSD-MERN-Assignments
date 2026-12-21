// Search Navigation
const searchButton = document.getElementById("search-btn");

searchButton.addEventListener("click", () => {
    window.location.href = "../Products Catalog/productCatalog.html";
});


// Wishlist Navigation
const wishlistButton = document.getElementById("wishlist-btn");

wishlistButton.addEventListener("click", () => {
    window.location.href = "../Wishlist/wishlist.html";
});


// Profile Navigation
const profileButton = document.getElementById("profile-btn");

profileButton.addEventListener("click", () => {
    window.location.href = "../Login/login.html";
});


// Cart Navigation
const cartButton = document.getElementById("cart-btn");

cartButton.addEventListener("click", () => {
    window.location.href = "../Shopping Cart/shoppingCart.html";
});
// Get all Add to Cart buttons

const addToCartButtons = document.querySelectorAll(".addToCartButton");


// Get cart count element

const cartCount = document.getElementById("cart-count");


// Retrieve existing cart from localStorage

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// Update Cart Count

function updateCartCount() {

    let totalItems = 0;

    cart.forEach((item) => {

        totalItems += item.quantity;

    });

    cartCount.textContent = totalItems;

}


// Add Product to Cart

addToCartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Get product card

        const productCard = button.closest(".productCard");


        // Get product details

        const productId = productCard.dataset.productId;

        const productName = productCard.querySelector(".productName").textContent;

        const productPrice = productCard.querySelector(".productPrice").textContent;

        const productImage = productCard.querySelector(".productBackground img").getAttribute("src");


        // Check whether product already exists

        const existingProduct = cart.find((item) => item.id === productId);


        if (existingProduct) {

            // Increase quantity

            existingProduct.quantity++;

        }

        else {

            // Create new product object

            const newProduct = {

                id: productId,

                name: productName,

                price: parseFloat(productPrice.replace("$", "")),

                image: productImage,

                quantity: 1

            };


            // Add product to cart

            cart.push(newProduct);

        }


        // Save cart to localStorage

        localStorage.setItem("cart", JSON.stringify(cart));


        // Update cart count

        updateCartCount();


        alert("Product added to cart!");

    });

});


// Display existing cart count when page loads

updateCartCount();