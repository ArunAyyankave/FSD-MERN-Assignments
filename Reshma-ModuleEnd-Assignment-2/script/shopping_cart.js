
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartItems = document.querySelector('#cartItems');

// Display cart products
function displayCart() {
    cartItems.innerHTML = "";

    cart.forEach(function(product) {

        const cartItem = document.createElement('div');
        cartItem.classList.add('cart_item');

        // Product image
        const image = document.createElement('img');
        image.src = product.imageUrl;
        image.alt = product.name;

        // Product description
        const productDesc = document.createElement('div');
        productDesc.classList.add('product_desc');

        const desc = document.createElement('div');
        desc.classList.add('desc');

        const productName = document.createElement('div');
        productName.classList.add('product_name');

        const name = document.createElement('p');
        name.textContent = product.name;
        productName.appendChild(name);

        const productPrice = document.createElement('div');
        productPrice.classList.add('product_price');

        const price = document.createElement('p');
        price.textContent = "$" + product.price;
        productPrice.appendChild(price);

        desc.appendChild(productName);
        desc.appendChild(productPrice);

        // Quantity controls
        const quantity = document.createElement('div');
        quantity.classList.add('quantity');

        const unit = document.createElement('div');
        unit.classList.add('unit');

        const decreaseBtn = document.createElement('button');
        decreaseBtn.type = "button";
        decreaseBtn.textContent = "−";

        decreaseBtn.addEventListener('click', function() {

            if (product.quantity > 1) {
                product.quantity--;
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            displayCart();
            updateCartCount();
        });

        const quantityValue = document.createElement('span');
        quantityValue.textContent = product.quantity;

        const increaseBtn = document.createElement('button');
        increaseBtn.type = "button";
        increaseBtn.textContent = "+";
        
        increaseBtn.addEventListener('click', function() {

            product.quantity++;

            localStorage.setItem('cart', JSON.stringify(cart));
            displayCart();
            updateCartCount();
        });

        unit.appendChild(decreaseBtn);
        unit.appendChild(quantityValue);
        unit.appendChild(increaseBtn);

        quantity.appendChild(unit);

        // Remove button
        const remove = document.createElement('div');
        remove.classList.add('remove');

        const removeBtn = document.createElement('button');
        removeBtn.type = "button";
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener('click', function() {

            cart = cart.filter(function(item) {
                return item.id !== product.id;
            });

            localStorage.setItem('cart', JSON.stringify(cart));
            displayCart();
            updateCartCount();
        });

        remove.appendChild(removeBtn);

        // Append elements
        productDesc.appendChild(desc);
        productDesc.appendChild(quantity);
        productDesc.appendChild(remove);

        cartItem.appendChild(image);
        cartItem.appendChild(productDesc);

        cartItems.appendChild(cartItem);
    });
    updateOrderSummary();

}

function updateOrderSummary() {

    // Calculate subtotal
    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(function(product) {
        subtotal += product.price * product.quantity;
        totalItems += product.quantity;
    });

    // Calculate tax and discount
    const tax = subtotal * 0.0732;
    const discount = subtotal * 0.10;
    const shipping = 0;

    const total = subtotal + tax + shipping - discount;

    // Update HTML
    document.querySelector('#totalItems').textContent = totalItems;

    document.querySelector('#subtotalAmount').textContent =
        "$" + subtotal.toFixed(2);

    document.querySelector('#taxAmount').textContent =
        "$" + tax.toFixed(2);

    document.querySelector('#discountAmount').textContent =
        "-$" + discount.toFixed(2);

    document.querySelector('#originalTotal').textContent =
        "$" + (subtotal + tax).toFixed(2);

    document.querySelector('#totalAmount').textContent =
        "$" + total.toFixed(2);
}

displayCart();
updateCartCount();

const proceedCheckoutBtn = document.querySelector('#proceedCheckout');

proceedCheckoutBtn.addEventListener('click', function(event) {

    if (cart.length === 0) {
        event.preventDefault();
        alert('Your cart is empty.');
    }
});