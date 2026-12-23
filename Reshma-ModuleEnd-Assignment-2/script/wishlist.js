// Get wishlist from localStorage
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

const wishlistItems = document.querySelector('#wishlistItems');
const wishlistCount = document.querySelector('#wishlistCount');
const emptyWishlist = document.querySelector('#emptyWishlist');

// Display wishlist products
function displayWishlist() {

    wishlistItems.innerHTML = "";

    // Update item count
    wishlistCount.textContent =
        wishlist.length + (wishlist.length === 1 ? " Item" : " Items");

    // Check if wishlist is empty
    if (wishlist.length === 0) {
        emptyWishlist.style.display = "block";
        return;
    }

    emptyWishlist.style.display = "none";

    wishlist.forEach(function(product) {

        // Product card
        const article = document.createElement('article');
        article.classList.add('product');

        // Product image
        const image = document.createElement('img');
        image.src = product.imageUrl;
        image.alt = product.name;

        // Product category
        const category = document.createElement('p');
        category.classList.add('product_name');
        category.textContent = product.category.toUpperCase();

        // Product name
        const name = document.createElement('p');
        name.textContent = product.name;

        // Product price
        const price = document.createElement('p');
        price.classList.add('price');
        price.textContent = "$" + product.price;

        // Add to Cart button
        const cartBtn = document.createElement('button');
        cartBtn.type = "button";
        cartBtn.classList.add('btn', 'btn-dark', 'cart');
        cartBtn.textContent = "Add to Cart";

        cartBtn.addEventListener('click', function() {
            addToCart(product);
        });

        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.type = "button";
        removeBtn.classList.add('btn', 'btn-light', 'remove_btn');
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener('click', function() {
            removeFromWishlist(product.id);
        });

        // Append elements
        article.appendChild(image);
        article.appendChild(category);
        article.appendChild(name);
        article.appendChild(price);
        article.appendChild(cartBtn);
        article.appendChild(removeBtn);

        wishlistItems.appendChild(article);
    });
}

// Remove product from wishlist
function removeFromWishlist(productId) {

    wishlist = wishlist.filter(function(product) {
        return String(product.id) !== String(productId);
    });

    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    displayWishlist();
}

// Add product to cart
function addToCart(product) {

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingProduct = cart.find(function(item) {
        return String(item.id) === String(product.id);
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartCount();

    alert("Product added to cart!");
}

// Display wishlist when page loads
displayWishlist();