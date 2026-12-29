// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

// Get HTML elements
const productName = document.querySelector('#productName');
const productImage = document.querySelector('#productImage');
const productPrice = document.querySelector('#productPrice');
const productRating = document.querySelector('#productRating');

const sizeGuide = document.querySelector('.size_guide');

const addCartBtn = document.querySelector('.add_cart');
const buyNowBtn = document.querySelector('#buyNow');

const breadcrumbCategory = document.querySelector('#breadcrumbCategory');
const breadcrumbProduct = document.querySelector('#breadcrumbProduct');

let selectedProduct = null;

// Load product details
async function loadProductDetails() {
    try {
        const response = await fetch('./data/products.json');

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const products = await response.json();

        // Find selected product
        selectedProduct = products.find(function(product) {
            return String(product.id) === productId;
        });

        if (selectedProduct) {
            productName.textContent = selectedProduct.name;
            productImage.src = selectedProduct.imageUrl;
            productImage.alt = selectedProduct.name;
            productPrice.textContent = "$" + selectedProduct.price;
            productRating.textContent = selectedProduct.rating;
            // Update breadcrumb dynamically
            breadcrumbCategory.textContent = selectedProduct.category;
            breadcrumbProduct.textContent = selectedProduct.name;    // Show or hide size selection
            
            if (
                selectedProduct.category === "Clothing" ||
                selectedProduct.category === "Footwear"
            ) {
                sizeGuide.style.display = "";
            } else {
                sizeGuide.style.display = "none";
            } 

        } else {
            productName.textContent = "Product not found";
        }

    } catch (error) {
        console.log("Error:", error);
    }
}

loadProductDetails();

// Add product to cart
// Add product to cart
function addProductToCart(redirectToCart = false) {

    if (!selectedProduct) {
        alert("Product is still loading. Please try again.");
        return;
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingProduct = cart.find(function(item) {
        return String(item.id) === String(selectedProduct.id);
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            imageUrl: selectedProduct.imageUrl,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartCount();

    if (redirectToCart) {
        window.location.href = "./shopping_cart.html";
    } else {
        alert("Product added to cart successfully!");
    }
}

// Add to Cart button
addCartBtn.addEventListener('click', function() {
    addProductToCart();
});

// Buy Now button
buyNowBtn.addEventListener('click', function(event) {
    event.preventDefault();
    addProductToCart(true);
});
