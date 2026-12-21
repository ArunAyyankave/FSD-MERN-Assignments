const thumbnails = document.querySelectorAll(".thumbnail");
const mainImage = document.querySelector(".main-image img");

const decreaseButton = document.querySelector(".quantity-control button:first-child");
const increaseButton = document.querySelector(".quantity-control button:last-child");
const quantityDisplay = document.querySelector(".quantity-control span");

const colorOptions = document.querySelectorAll(".color-circle");
const selectedColorDisplay = document.getElementById("selectedColor");

const sizeOptions = document.querySelectorAll(".size-option");
const selectedSizeDisplay = document.getElementById("selectedSize");

const addCartButton = document.querySelector(".add-cart-button");

let quantity = 1;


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


// PRODUCT IMAGE GALLERY

thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {

        // Change the main image
        mainImage.src = thumbnail.src;

        // Remove active class from all thumbnails
        thumbnails.forEach((image) => {
            image.classList.remove("active");
        });

        // Highlight the selected thumbnail
        thumbnail.classList.add("active");
    });
});


// PRODUCT QUANTITY SELECTOR

// Increase quantity
increaseButton.addEventListener("click", () => {
    quantity++;
    quantityDisplay.textContent = quantity;
});

// Decrease quantity
decreaseButton.addEventListener("click", () => {
    if (quantity > 1) {
        quantity--;
        quantityDisplay.textContent = quantity;
    }
});


// PRODUCT COLOUR SELECTION

colorOptions.forEach((color) => {
    color.addEventListener("click", () => {

        // Remove active class from all colours
        colorOptions.forEach((option) => {
            option.classList.remove("active");
        });

        // Highlight selected colour
        color.classList.add("active");

        // Update colour heading
        selectedColorDisplay.textContent = color.getAttribute("aria-label").toUpperCase();
    });
});


// PRODUCT SIZE SELECTION

sizeOptions.forEach((size) => {

    if (!size.disabled) {

        size.addEventListener("click", () => {

            // Remove previous selection
            sizeOptions.forEach((option) => {
                option.classList.remove("selected");
            });

            // Highlight selected size
            size.classList.add("selected");

            // Update size heading
            selectedSizeDisplay.textContent = size.textContent + " (FR)";
        });
    }
});


// ADD PRODUCT TO CART

addCartButton.addEventListener("click", async () => {
    try {
        const response = await fetch("../products.json");

        if (!response.ok) {
            throw new Error("Unable to fetch product data");
        }

        const products = await response.json();

        // Find the beige Structured Wool Coat
        const product = products.find((item) => item.id === 13);

        if (!product) {
            alert("Product not found!");
            return;
        }

        const selectedSize = document.querySelector(".size-option.selected");
        const selectedColor = document.querySelector(".color-circle.active");

        if (!selectedSize || !selectedColor) {
            alert("Please select a size and colour.");
            return;
        }

        const productQuantity = Number(quantityDisplay.textContent);

        // Get existing cart items from localStorage
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Check whether the same product with the same size and colour already exists
        const existingProduct = cart.find((item) =>
            item.id === product.id &&
            item.size === selectedSize.textContent.trim() &&
            item.color === selectedColor.getAttribute("aria-label")
        );

        if (existingProduct) {
            existingProduct.quantity += productQuantity;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.imageUrl,
                quantity: productQuantity,
                size: selectedSize.textContent.trim(),
                color: selectedColor.getAttribute("aria-label")
            });
        }

        // Save updated cart to localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update cart count
        updateCartCount();

        alert(`${product.name} added to your cart!`);

    } catch (error) {
        console.error("Error adding product to cart:", error);
        alert("Something went wrong. Please try again.");
    }
});


// INITIALIZE CART COUNT

updateCartCount();