// Get cart products from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const checkoutItems = document.querySelector('#checkoutItems');

// Display cart products
function displayCheckoutItems() {

    checkoutItems.innerHTML = "";

    cart.forEach(function(product) {

        const item = document.createElement('div');
        item.classList.add('checkout_item');

        // Product image
        const image = document.createElement('img');
        image.src = product.imageUrl;
        image.alt = product.name;

        // Product details
        const productDesc = document.createElement('div');
        productDesc.classList.add('product_desc');

        const name = document.createElement('p');
        name.textContent = product.name;

        const quantity = document.createElement('p');
        quantity.textContent = "Quantity: " + product.quantity;

        const price = document.createElement('p');
        price.textContent = "$" + (product.price * product.quantity).toFixed(2);

        productDesc.appendChild(name);
        productDesc.appendChild(quantity);
        productDesc.appendChild(price);

        item.appendChild(image);
        item.appendChild(productDesc);

        checkoutItems.appendChild(item);
    });
}

// Calculate order summary
function updateCheckoutSummary() {

    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(function(product) {
        subtotal += product.price * product.quantity;
        totalItems += product.quantity;
    });

    const tax = subtotal * 0.0732;
    const discount = subtotal * 0.10;
    const total = subtotal + tax - discount;

    document.querySelector('#totalItems').textContent = totalItems;
    document.querySelector('#subtotalAmount').textContent = "$" + subtotal.toFixed(2);
    document.querySelector('#taxAmount').textContent = "$" + tax.toFixed(2);
    document.querySelector('#discountAmount').textContent = "-$" + discount.toFixed(2);
    document.querySelector('#totalAmount').textContent = "$" + total.toFixed(2);
}

// Run functions
displayCheckoutItems();
updateCheckoutSummary();


// Checkout Form Validation

const continuePaymentBtn = document.querySelector('#continuePayment');
const contactForm = document.querySelector('.contact_form');

continuePaymentBtn.addEventListener('click', function() {

    let isValid = true;

    // Get shipping input elements
    const firstName = document.querySelector('#firstName');
    const lastName = document.querySelector('#lastName');
    const email = document.querySelector('#email');
    const streetAddress = document.querySelector('#streetAddress');
    const city = document.querySelector('#city');
    const state = document.querySelector('#state');
    const zipcode = document.querySelector('#zipcode');

    // Get card input elements
    const cardNumber = document.querySelector('#cardNumber');
    const expiryDate = document.querySelector('#expiryDate');
    const cvc = document.querySelector('#cvc');
    const cardName = document.querySelector('#cardName');

    // Remove previous error messages
    document.querySelectorAll('.error_message').forEach(function(error) {
        error.remove();
    });

    contactForm.querySelectorAll('input, select').forEach(function(input) {
        input.classList.remove('input_error', 'input_success');
    });

    // Function to display errors
    function showError(input, message) {

        const error = document.createElement('p');

        error.classList.add('error_message');
        error.textContent = message;

        input.insertAdjacentElement('afterend', error);
        input.classList.add('input_error');

        isValid = false;
    }

    // First Name
    if (firstName.value.trim() === '') {
        showError(firstName, 'First name is required');
    }

    // Last Name
    if (lastName.value.trim() === '') {
        showError(lastName, 'Last name is required');
    }

    // Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === '') {
        showError(email, 'Email is required');
    } else if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Enter a valid email address');
    }

    // Street Address
    if (streetAddress.value.trim() === '') {
        showError(streetAddress, 'Street address is required');
    }

    // City
    if (city.value.trim() === '') {
        showError(city, 'City is required');
    }

    // State
    if (state.value === '') {
        showError(state, 'Please select a state');
    }

    // ZIP Code
    if (zipcode.value.trim() === '') {
        showError(zipcode, 'ZIP code is required');
    }

    // Payment Method
    const paymentMethod = document.querySelector(
        'input[name="payment"]:checked'
    );

    if (!paymentMethod) {

        alert('Please select a payment method.');
        isValid = false;

    } else if (paymentMethod.id === 'card') {

        // Card Number
        const cardNumberValue = cardNumber.value.replace(/[\s-]/g, '');

        if (cardNumberValue === '') {
            showError(cardNumber, 'Card number is required');
        } else if (!/^\d{16}$/.test(cardNumberValue)) {
            showError(cardNumber, 'Enter a valid 16-digit card number');
        }

        // Expiry Date
        const expiryValue = expiryDate.value.trim();
        const expiryPattern = /^(0[1-9]|1[0-2])\/(\d{2})$/;

        if (expiryValue === '') {
            showError(expiryDate, 'Expiry date is required');
        } else if (!expiryPattern.test(expiryValue)) {
            showError(expiryDate, 'Enter expiry date in MM/YY format');
        } else {

            const parts = expiryValue.split('/');
            const month = Number(parts[0]);
            const year = Number(parts[1]);

            const currentDate = new Date();
            const currentMonth = currentDate.getMonth() + 1;
            const currentYear = currentDate.getFullYear() % 100;

            if (
                year < currentYear ||
                (year === currentYear && month < currentMonth)
            ) {
                showError(expiryDate, 'Card has expired');
            }
        }

        // CVC
        if (cvc.value.trim() === '') {
            showError(cvc, 'CVC is required');
        } else if (!/^\d{3,4}$/.test(cvc.value.trim())) {
            showError(cvc, 'CVC must contain 3 or 4 digits');
        }

        // Name on Card
        const cardNamePattern = /^[A-Za-z\s'-]+$/;

        if (cardName.value.trim() === '') {
            showError(cardName, 'Name on card is required');
        } else if (!cardNamePattern.test(cardName.value.trim())) {
            showError(cardName, 'Enter a valid name');
        }
    }

    // Final Validation
    if (isValid) {
        alert('Checkout details validated successfully! This is a demo checkout; no payment has been processed.');
    }

});