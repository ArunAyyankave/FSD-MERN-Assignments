const wishlistGrid = document.querySelector(".wishlist-grid");
const wishlistCount = document.querySelector(".wishlist-header p");

let wishlist = JSON.parse(localStorage.getItem("wishlist"));


// INITIALIZE WISHLIST

function initializeWishlist() {

    // Get existing products from HTML on the first visit
    if (wishlist === null) {

        wishlist = [];

        const wishlistCards = document.querySelectorAll(".wishlist-card");

        wishlistCards.forEach((card) => {

            const name = card.querySelector("h3").textContent.trim();
            const priceText = card.querySelector(".discount-price, .price").textContent;
            const price = Number(priceText.replace(/[^0-9.]/g, ""));
            const image = card.querySelector("img").getAttribute("src");
            const category = card.querySelector(".category").textContent.trim();

            const productIds = {
                "Structured Wool Coat": 9,
                "Essential Leather Tote": 5,
                "Chronograph Zero": 10,
                "Aero Trainer": 11
            };

            wishlist.push({
                id: productIds[name],
                name: name,
                price: price,
                image: image,
                category: category
            });
        });

        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }

    displayWishlist();
}


// DISPLAY WISHLIST

function displayWishlist() {

    const wishlistCards = document.querySelectorAll(".wishlist-card");

    wishlistCards.forEach((card) => {

        const productName = card.querySelector("h3").textContent.trim();

        const isAvailable = wishlist.some((item) => item.name === productName);

        if (!isAvailable) {
            card.remove();
        }
    });

    updateWishlistCount();
}


// UPDATE WISHLIST COUNT

function updateWishlistCount() {

    wishlistCount.textContent = `${wishlist.length} items`;
}


// REMOVE PRODUCT FROM WISHLIST

wishlistGrid.addEventListener("click", (event) => {

    const removeButton = event.target.closest(".remove-button");

    if (removeButton) {

        const wishlistCard = removeButton.closest(".wishlist-card");
        const productName = wishlistCard.querySelector("h3").textContent.trim();

        wishlist = wishlist.filter((item) => item.name !== productName);

        localStorage.setItem("wishlist", JSON.stringify(wishlist));

        wishlistCard.remove();

        updateWishlistCount();
    }
});


// ADD PRODUCT TO CART

wishlistGrid.addEventListener("click", (event) => {

    const cartButton = event.target.closest(".cart-button");

    if (cartButton && !cartButton.disabled) {

        const wishlistCard = cartButton.closest(".wishlist-card");
        const productName = wishlistCard.querySelector("h3").textContent.trim();

        const product = wishlist.find((item) => item.name === productName);

        if (!product) {
            return;
        }

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = cart.find((item) => item.id === product.id);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        alert(`${product.name} added to your cart!`);
    }
});


// UPDATE CART COUNT

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}


// INITIALIZE PAGE

initializeWishlist();
updateCartCount();