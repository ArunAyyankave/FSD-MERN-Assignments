// ========== COMMON FUNCTIONS ==========

// show red error text under the input
function showError(input, message) {
    const error = document.createElement("span");
    error.className = "error-message";
    error.textContent = message;
    error.style.color = "red";
    error.style.fontSize = "12px";
    input.after(error);
}

// remove old errors
function clearErrors() {
    const errors = document.querySelectorAll(".error-message");
    errors.forEach(function (error) {
        error.remove();
    });
}

// check input is empty or not
function isEmpty(input) {
    return input.value.trim() === "";
}

// check email is correct or not
function isEmailValid(input) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
}

// keep only numbers, remove spaces and symbols
function onlyNumbers(text) {
    return text.replace(/[^0-9]/g, "");
}

// "$1,250.00" to 1250
function getPrice(text) {
    return Number(text.replace("$", "").replace(",", ""));
}

// 1250 to "$1250.00"
function showPrice(number) {
    return "$" + number.toFixed(2);
}


// ========== LOGIN FORM ==========

const loginForm = document.querySelector(".login-form");

// this js file is used in all pages, so check the form is there first
if (loginForm) {

    // stop default browser error popup
    loginForm.noValidate = true;

    loginForm.addEventListener("submit", function (event) {

        // stop page refresh
        event.preventDefault();
        clearErrors();

        const email = document.getElementById("email");
        const password = document.getElementById("password");
        let isValid = true;

        // email
        if (!isEmailValid(email)) {
            showError(email, "Please enter a valid email.");
            isValid = false;
        }

        // password
        if (isEmpty(password)) {
            showError(password, "Please enter your password.");
            isValid = false;
        }

        // no errors, go to home page
        if (isValid) {
            alert("Login form is valid!");
            window.location.href = "index.html";
        }
    });
}


// ========== REGISTER FORM ==========

const registerForm = document.querySelector(".register-form");

if (registerForm) {

    registerForm.noValidate = true;

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();
        clearErrors();

        const fullName = document.getElementById("full-name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirm-password");
        let isValid = true;

        // name
        if (isEmpty(fullName)) {
            showError(fullName, "Please enter your full name.");
            isValid = false;
        }

        // email
        if (!isEmailValid(email)) {
            showError(email, "Please enter a valid email.");
            isValid = false;
        }

        // phone
        if (onlyNumbers(phone.value).length < 10) {
            showError(phone, "Phone number must have at least 10 digits.");
            isValid = false;
        }

        // password
        if (password.value.length < 6) {
            showError(password, "Password must have at least 6 characters.");
            isValid = false;
        }

        // both passwords should be same
        if (isEmpty(confirmPassword)) {
            showError(confirmPassword, "Please confirm your password.");
            isValid = false;
        } else if (confirmPassword.value !== password.value) {
            showError(confirmPassword, "Passwords do not match.");
            isValid = false;
        }

        if (isValid) {
            alert("Register form is valid! Please log in.");
            window.location.href = "login.html";
        }
    });
}


// ========== CONTACT FORM ==========

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.noValidate = true;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();
        clearErrors();

        const fullName = document.getElementById("full-name");
        const email = document.getElementById("email");
        const message = document.getElementById("message");
        let isValid = true;

        // name
        if (isEmpty(fullName)) {
            showError(fullName, "Please enter your full name.");
            isValid = false;
        }

        // email
        if (!isEmailValid(email)) {
            showError(email, "Please enter a valid email.");
            isValid = false;
        }

        // message
        if (message.value.trim().length < 10) {
            showError(message, "Message must have at least 10 characters.");
            isValid = false;
        }

        // clear the form after submit
        if (isValid) {
            alert("Contact form is valid. Thank you!");
            contactForm.reset();
        }
    });
}


// ========== CART ==========

let cart = [];

// get old cart from localStorage
if (localStorage.getItem("cart")) {
    cart = JSON.parse(localStorage.getItem("cart"));
}

// save cart in localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    showCartCount();
}

// add product to cart
function addToCart(name, price, image, info, quantity) {

    let found = false;

    // same product is already there, so only increase quantity
    cart.forEach(function (item) {
        if (item.name === name && item.info === info) {
            item.quantity = item.quantity + quantity;
            found = true;
        }
    });

    // new product
    if (found === false) {
        cart.push({
            name: name,
            price: price,
            image: image,
            info: info,
            quantity: quantity
        });
    }

    saveCart();
}


// ========== CART TOTAL ==========

// total number of items
function getCartCount() {
    let count = 0;
    cart.forEach(function (item) {
        count = count + item.quantity;
    });
    return count;
}

// price x quantity of all items
function getSubtotal() {
    let subtotal = 0;
    cart.forEach(function (item) {
        subtotal = subtotal + item.price * item.quantity;
    });
    return subtotal;
}

// 10% off if promo code is used
function getDiscount() {
    if (localStorage.getItem("promo") === "WELCOME10") {
        return getSubtotal() * 0.10;
    } else {
        return 0;
    }
}

// tax is 8%
function getTax() {
    return (getSubtotal() - getDiscount()) * 0.08;
}

function getTotal() {
    return getSubtotal() - getDiscount() + getTax();
}

// check promo code
function applyPromo(input) {
    if (input.value.trim().toUpperCase() === "WELCOME10") {
        localStorage.setItem("promo", "WELCOME10");
        alert("Promo code applied! You get 10% off.");
    } else {
        alert("Invalid promo code.");
    }
}


// ========== NUMBER ON CART ICON ==========

const cartIcon = document.querySelector('[aria-label="Shopping Bag"]');
const cartCount = document.createElement("span");
cartCount.className = "cart-count";

function showCartCount() {
    cartCount.textContent = getCartCount();

    // hide number if cart is empty
    if (getCartCount() === 0) {
        cartCount.style.display = "none";
    } else {
        cartCount.style.display = "block";
    }
}

if (cartIcon) {
    cartIcon.append(cartCount);
    showCartCount();
}

// back button was showing old cart, so reload the page
window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
        window.location.reload();
    }
});


// ========== MOBILE MENU ==========

const header = document.querySelector("header");
const menu = document.querySelector("header nav");

if (menu) {

    // make menu button
    const menuButton = document.createElement("button");
    menuButton.type = "button";
    menuButton.className = "menu-button";
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-label", "Menu");
    document.querySelector(".header-icons, .trailing-actions").append(menuButton);

    // open and close menu
    menuButton.addEventListener("click", function () {
        header.classList.toggle("menu-open");

        if (header.classList.contains("menu-open")) {
            menuButton.textContent = "✕";
        } else {
            menuButton.textContent = "☰";
        }
    });
}


// ========== HOME PAGE AND PRODUCTS PAGE ==========

const products = document.querySelectorAll(".product-item");

products.forEach(function (product) {

    const name = product.querySelector("h3").textContent;
    const image = product.querySelector("img").getAttribute("src");

    // price in products page
    let priceTag = product.querySelector(".product-price span");

    // price in home page (last p tag)
    if (!priceTag) {
        priceTag = product.querySelector("p:last-of-type");
    }

    // make add to cart button
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Add to Cart";
    button.className = "checkout-button";
    product.append(button);

    button.addEventListener("click", function () {
        addToCart(name, getPrice(priceTag.textContent), image, "", 1);
        alert(name + " added to cart!");
    });
});

// heart button
const heartButtons = document.querySelectorAll('.wishlist-button, [aria-label="Add to Wishlist"]');

heartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (button.textContent.trim() === "♡") {
            button.textContent = "♥";
        } else {
            button.textContent = "♡";
        }
    });
});


// ========== PRODUCT DETAILS PAGE ==========

const productPage = document.querySelector(".product-details-section");

if (productPage) {

    const quantityText = document.querySelector(".product-quantity span");
    const quantityButtons = document.querySelectorAll(".product-quantity button");
    let quantity = 1;

    // minus button
    quantityButtons[0].addEventListener("click", function () {
        if (quantity > 1) {
            quantity = quantity - 1;
            quantityText.textContent = quantity;
        }
    });

    // plus button
    quantityButtons[1].addEventListener("click", function () {
        quantity = quantity + 1;
        quantityText.textContent = quantity;
    });

    // change color name when we select color
    const colors = document.querySelectorAll('[name="color"]');
    colors.forEach(function (color) {
        color.addEventListener("change", function () {
            document.querySelector(".product-colors h3").textContent = "COLOR: " + color.value.toUpperCase();
        });
    });

    // change size when we select size
    const sizes = document.querySelectorAll('[name="size"]');
    sizes.forEach(function (size) {
        size.addEventListener("change", function () {
            document.querySelector(".product-sizes h3").textContent = "SIZE: " + size.value;
        });
    });

    // take product details from the page and add to cart
    function addThisProduct() {
        const name = document.querySelector(".product-title h1").textContent;
        const price = getPrice(document.querySelector(".product-price p").textContent);
        const image = document.querySelector(".main-product-image img").getAttribute("src");
        const size = document.querySelector('[name="size"]:checked').value;
        const color = document.querySelector('[name="color"]:checked').value;
        const info = "Size: " + size + " | Color: " + color;

        addToCart(name, price, image, info, quantity);
    }

    const buttons = document.querySelectorAll(".purchase-buttons button");

    // add to cart button
    buttons[0].addEventListener("click", function () {
        addThisProduct();
        alert("Product added to cart!");
    });

    // buy now button
    buttons[1].addEventListener("click", function () {
        addThisProduct();
        window.location.href = "checkout.html";
    });
}


// ========== WISHLIST PAGE ==========

const wishlistItems = document.querySelectorAll(".wishlist-item");

wishlistItems.forEach(function (item) {

    const removeButton = item.querySelector(".remove-wishlist");
    const cartButton = item.querySelector(".wishlist-cart");

    // remove item
    removeButton.addEventListener("click", function () {
        item.remove();
        const count = document.querySelectorAll(".wishlist-item").length;
        document.querySelector(".wishlist-heading p").textContent = count + " items";
    });

    // add to cart
    cartButton.addEventListener("click", function () {
        const name = item.querySelector("h3").textContent;
        const image = item.querySelector("img").getAttribute("src");

        // offer price is inside strong tag
        let priceTag = item.querySelector(".product-price strong");
        if (!priceTag) {
            priceTag = item.querySelector(".product-price");
        }

        addToCart(name, getPrice(priceTag.textContent), image, "", 1);
        alert(name + " added to cart!");
    });
});


// ========== CART PAGE ==========

const cartBox = document.querySelector(".cart-items");

// show cart items in the page
function showCart() {

    cartBox.innerHTML = "";

    if (cart.length === 0) {
        cartBox.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function (item, index) {
        cartBox.innerHTML += `
            <div class="cart-item">
                <div class="cart-product-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-product-info">
                    <h3>${item.name}</h3>
                    <p>${item.info}</p>
                    <div class="quantity-selector">
                        <button type="button" aria-label="Decrease quantity" onclick="decreaseQuantity(${index})">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" aria-label="Increase quantity" onclick="increaseQuantity(${index})">+</button>
                    </div>
                </div>
                <div class="cart-product-price">
                    <p>${showPrice(item.price * item.quantity)}</p>
                </div>
                <div class="remove-product">
                    <a href="#" onclick="removeItem(${index}); return false;">REMOVE</a>
                </div>
            </div>
        `;
    });

    showCartPrices();
}

// show prices in order summary
function showCartPrices() {

    const rows = document.querySelectorAll(".order-summary .summary-row");
    const discountRow = document.querySelector(".summary-discount");
    const total = document.querySelector(".summary-total strong");
    const oldTotal = document.querySelector(".summary-total del");

    rows[0].querySelector("span").textContent = "Subtotal (" + getCartCount() + " items)";
    rows[0].querySelector("strong").textContent = showPrice(getSubtotal());
    rows[1].querySelector("strong").textContent = showPrice(getTax());
    total.textContent = showPrice(getTotal());

    // show discount only if promo code is used
    if (getDiscount() > 0) {
        discountRow.style.display = "";
        oldTotal.style.display = "";
        discountRow.querySelector("strong").textContent = "-" + showPrice(getDiscount());
        oldTotal.textContent = showPrice(getSubtotal() * 1.08);
    } else {
        discountRow.style.display = "none";
        oldTotal.style.display = "none";
    }
}

// plus button
function increaseQuantity(index) {
    cart[index].quantity = cart[index].quantity + 1;
    saveCart();
    showCart();
}

// minus button
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity = cart[index].quantity - 1;
        saveCart();
        showCart();
    }
}

// remove button
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    showCart();
}

if (cartBox) {

    showCart();

    const promoInput = document.querySelector(".promo-code input");
    const promoButton = document.querySelector(".promo-code button");
    const checkoutButton = document.querySelector(".checkout-button");

    // promo code
    promoButton.addEventListener("click", function () {
        applyPromo(promoInput);
        showCart();
    });

    // go to checkout page
    checkoutButton.addEventListener("click", function () {
        if (cart.length === 0) {
            alert("Your cart is empty.");
        } else {
            window.location.href = "checkout.html";
        }
    });
}


// ========== CHECKOUT PAGE ==========

const checkoutBox = document.querySelector(".checkout-summary");

// show prices in order summary
function showCheckoutPrices() {
    const rows = document.querySelectorAll(".checkout-summary .summary-row");

    rows[0].querySelector("strong").textContent = showPrice(getSubtotal());
    rows[1].querySelector("span:last-child").textContent = "Complimentary";
    rows[2].querySelector("strong").textContent = showPrice(getTax());
    document.querySelector(".summary-total strong").textContent = showPrice(getTotal());

    if (getDiscount() > 0) {
        document.querySelector(".summary-total span").textContent = "Total (10% off)";
    }
}

// check address form
function isAddressValid() {

    const firstName = document.getElementById("first-name");
    const lastName = document.getElementById("last-name");
    const email = document.getElementById("email");
    const address = document.getElementById("address");
    const city = document.getElementById("city");
    const state = document.getElementById("state");
    const postalCode = document.getElementById("postal-code");
    let isValid = true;

    if (isEmpty(firstName)) {
        showError(firstName, "Please enter first name.");
        isValid = false;
    }

    if (isEmpty(lastName)) {
        showError(lastName, "Please enter last name.");
        isValid = false;
    }

    if (!isEmailValid(email)) {
        showError(email, "Please enter a valid email.");
        isValid = false;
    }

    if (isEmpty(address)) {
        showError(address, "Please enter your address.");
        isValid = false;
    }

    if (isEmpty(city)) {
        showError(city, "Please enter your city.");
        isValid = false;
    }

    if (state.value === "") {
        showError(state, "Please select a state.");
        isValid = false;
    }

    if (onlyNumbers(postalCode.value).length < 5) {
        showError(postalCode, "Enter a valid ZIP code.");
        isValid = false;
    }

    return isValid;
}

// check card details
function isCardValid() {

    // these inputs have no id, so i used placeholder
    const cardNumber = document.querySelector('[placeholder="Card number"]');
    const expiry = document.querySelector('[placeholder="MM / YY"]');
    const cvc = document.querySelector('[placeholder="CVC"]');
    const cardName = document.querySelector('[placeholder="Name on card"]');
    const cardRow = document.querySelector(".card-information .form-row");
    let isValid = true;

    if (onlyNumbers(cardNumber.value).length !== 16) {
        showError(cardNumber, "Card number must have 16 digits.");
        isValid = false;
    }

    // expiry and cvc are in same row, so one error for both
    if (onlyNumbers(expiry.value).length !== 4 || onlyNumbers(cvc.value).length !== 3) {
        showError(cardRow, "Enter expiry as MM / YY and a 3 digit CVC.");
        isValid = false;
    }

    if (isEmpty(cardName)) {
        showError(cardName, "Please enter the name on the card.");
        isValid = false;
    }

    return isValid;
}

if (checkoutBox) {

    // remove sample products
    const sampleProducts = document.querySelectorAll(".summary-product");
    sampleProducts.forEach(function (product) {
        product.remove();
    });

    // add cart products above discount code
    const discountBox = document.querySelector(".discount-code");
    const productBox = document.createElement("div");
    discountBox.before(productBox);

    cart.forEach(function (item) {
        productBox.innerHTML += `
            <div class="summary-product">
                <img src="${item.image}" alt="${item.name}">
                <div class="summary-product-info">
                    <h3>${item.name}</h3>
                    <p>${item.info}</p>
                    <p>${showPrice(item.price)}</p>
                </div>
                <span>${item.quantity}</span>
            </div>
        `;
    });

    showCheckoutPrices();

    // discount code
    const discountInput = document.querySelector(".discount-code input");
    const discountButton = document.querySelector(".discount-code button");

    discountButton.addEventListener("click", function () {
        applyPromo(discountInput);
        showCheckoutPrices();
    });

    // hide card inputs for UPI and cash on delivery
    const cardBox = document.querySelector(".card-information");
    const payments = document.querySelectorAll('[name="payment"]');

    payments.forEach(function (payment) {
        payment.addEventListener("change", function () {
            if (payment.value === "card") {
                cardBox.style.display = "";
            } else {
                cardBox.style.display = "none";
            }
        });
    });

    // continue to payment button
    const continueButton = document.querySelector(".continue-payment");

    continueButton.addEventListener("click", function () {

        clearErrors();

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        let isValid = isAddressValid();
        const payment = document.querySelector('[name="payment"]:checked').value;

        // check card only if card is selected
        if (payment === "card") {
            if (!isCardValid()) {
                isValid = false;
            }
        }

        // order done, clear the cart
        if (isValid) {
            localStorage.removeItem("cart");
            localStorage.removeItem("promo");
            window.location.href = "order-success.html";
        } else {
            alert("Please fix the errors in the form.");
        }
    });
}
