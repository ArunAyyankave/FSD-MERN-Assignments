let cart = JSON.parse(localStorage.getItem("cart")) || [];

let promoApplied = false;

const cartItemsContainer = document.getElementById("cartItems");
const promoInput = document.getElementById("promoInput");
const applyPromoButton = document.getElementById("applyPromo");


// Check the retrieved cart data

console.log("Cart Items:", cart);


// Update Cart Count

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) {
        return;
    }

    let totalItems = 0;

    cart.forEach(product => {
        totalItems += product.quantity;
    });

    cartCount.textContent = totalItems;
}


// Update Order Summary

function updateOrderSummary() {

    let subtotal = 0;

    cart.forEach(product => {
        subtotal += product.price * product.quantity;
    });

    // Calculate discount (10%)
    let discount = promoApplied ? subtotal * 0.10 : 0;

    // Tax is currently 0 because no tax rate was specified
    let tax = 0;

    // Shipping is free
    let shipping = 0;

    // Calculate final total
    let total = subtotal + tax + shipping - discount;

    // Update subtotal
    document.getElementById("subtotal").textContent =
        `$${subtotal.toFixed(2)}`;

    document.getElementById("subtotal-label").textContent =
        `Subtotal (${cart.reduce((sum, product) => sum + product.quantity, 0)} items)`;

    // Update tax
    document.getElementById("tax").textContent =
        `$${tax.toFixed(2)}`;

    // Update discount
    document.getElementById("discount").textContent =
        `-$${discount.toFixed(2)}`;

    // Update total
    document.getElementById("old-total").textContent =
        `$${subtotal.toFixed(2)}`;

    document.getElementById("total").textContent =
        `$${total.toFixed(2)}`;
}


// Display Cart Products Dynamically

function displayCartItems() {

    // Clear the existing hardcoded products
    cartItemsContainer.innerHTML = "";

    // Create a cart card for each product
    cart.forEach(product => {

        const cartItem = document.createElement("article");
        cartItem.className = "cart-item";
        cartItem.dataset.productId = product.id;

        // Product image
        const productImage = document.createElement("img");
        productImage.src = product.image;
        productImage.alt = product.name;

        // Product details
        const itemDetails = document.createElement("div");
        itemDetails.className = "item-details";

        const productName = document.createElement("h3");
        productName.textContent = product.name;

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const decreaseButton = document.createElement("button");
        decreaseButton.type = "button";
        decreaseButton.textContent = "−";
        decreaseButton.dataset.action = "decrease";

        const quantity = document.createElement("span");
        quantity.textContent = product.quantity;

        const increaseButton = document.createElement("button");
        increaseButton.type = "button";
        increaseButton.textContent = "+";
        increaseButton.dataset.action = "increase";

        quantityControl.append(
            decreaseButton,
            quantity,
            increaseButton
        );

        itemDetails.append(productName, quantityControl);

        // Product price and remove button
        const itemPrice = document.createElement("div");
        itemPrice.className = "item-price";

        const newPrice = document.createElement("span");
        newPrice.className = "new-price";
        newPrice.textContent =
            `$${(product.price * product.quantity).toFixed(2)}`;

        const removeButton = document.createElement("button");
        removeButton.className = "remove-button";
        removeButton.type = "button";
        removeButton.textContent = "🗑 REMOVE";
        removeButton.dataset.action = "remove";

        itemPrice.append(newPrice, removeButton);

        // Add everything to the product card
        cartItem.append(
            productImage,
            itemDetails,
            itemPrice
        );

        cartItemsContainer.appendChild(cartItem);

    });

    updateCartCount();
    updateOrderSummary();

}


// Handle Cart Quantity and Remove Buttons

cartItemsContainer.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const action = button.dataset.action;

    if (!action) return;

    const cartItem = button.closest(".cart-item");
    const productId = Number(cartItem.dataset.productId);

    const selectedProduct = cart.find(item => item.id === productId);

    if (!selectedProduct) return;

    if (action === "increase") {

        selectedProduct.quantity++;

    }

    else if (action === "decrease") {

        if (selectedProduct.quantity > 1) {
            selectedProduct.quantity--;
        }

    }

    else if (action === "remove") {

        cart = cart.filter(item => item.id !== productId);

    }

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Refresh cart display
    displayCartItems();

});


// Apply Promo Code

applyPromoButton.addEventListener("click", function() {

    const enteredCode = promoInput.value.trim().toUpperCase();

    if (enteredCode === "WELCOME10") {

        promoApplied = true;

        alert("Promo code applied successfully!");

    } else {

        promoApplied = false;

        alert("Invalid promo code!");

    }

    updateOrderSummary();

});


// Initialize Shopping Cart

displayCartItems();