const productsContainer = document.querySelector('#productsContainer');

const noProducts = document.querySelector('#noProducts');
let products = [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let selectedCategories = [];

function displayProducts(productList) {

    productsContainer.innerHTML = "";

    if (productList.length === 0) {
        noProducts.style.display = "block";
        return;
    }

    noProducts.style.display = "none";

    productList.forEach(function(product) {

        // Product card
        const card = document.createElement('div');
        card.classList.add('card');

        // Image container
        const imageBox = document.createElement('div');
        imageBox.classList.add('img-box');

        const image = document.createElement('img');
        image.src = product.imageUrl;
        image.alt = product.name;

        imageBox.appendChild(image);

// Wishlist button
const wishlistBtn = document.createElement('button');
wishlistBtn.classList.add('wishlist_btn');

const heartIcon = document.createElement('i');

const isWishlisted = wishlist.some(function(item) {
    return String(item.id) === String(product.id);
});

heartIcon.classList.add('bi',
    isWishlisted ? 'bi-heart-fill' : 'bi-heart'
);

wishlistBtn.appendChild(heartIcon);

// Wishlist click event
wishlistBtn.addEventListener('click', function(event) {

    event.stopPropagation();

    const existingProduct = wishlist.find(function(item) {
        return String(item.id) === String(product.id);
    });

    if (existingProduct) {

        wishlist = wishlist.filter(function(item) {
            return String(item.id) !== String(product.id);
        });

        heartIcon.classList.replace('bi-heart-fill', 'bi-heart');

    } else {

        wishlist.push(product);

        heartIcon.classList.replace('bi-heart', 'bi-heart-fill');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));

});

imageBox.appendChild(wishlistBtn);

        // Product heading and rating
        const cardHeader = document.createElement('div');
        cardHeader.classList.add('card_header', 'mt-2');

        const name = document.createElement('h4');
        name.textContent = product.name;

        const rating = document.createElement('span');

        const star = document.createElement('i');
        star.classList.add('bi', 'bi-star-fill');

        rating.appendChild(star);
        rating.append(" " + product.rating);

        cardHeader.appendChild(name);
        cardHeader.appendChild(rating);

        // Category
        const category = document.createElement('p');
        category.classList.add('category');
        category.textContent = product.category;

        // Price
        const price = document.createElement('p');
        price.classList.add('price');


        price.textContent = "$" + product.price;

        if (product.originalPrice > product.price) {

            price.classList.add('sale-price');

            const originalPrice = document.createElement('del');
            originalPrice.textContent = "$" + product.originalPrice;

            price.appendChild(originalPrice);
        }

        // Append all elements
        card.appendChild(imageBox);
        card.appendChild(cardHeader);
        card.appendChild(category);
        card.appendChild(price);

        card.style.cursor = "pointer";
        card.addEventListener('click', function() {
            window.location.href = `./product_details.html?id=${product.id}`;
        });
        productsContainer.appendChild(card);

    });    
}

async function loadProducts() {
    try {
        const response = await fetch('./data/products.json');

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {
        console.log("Error:", error);
    }
}

loadProducts();


/* --- Search and Filter --- */

const searchInput = document.querySelector('#searchInput');
const categoryInputs = document.querySelectorAll('input[name="category"]');
const applyFilterBtn = document.querySelector('.btn-apply');

// Filter products
function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {

        const matchesSearch = product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(product.category);

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);
}

// Search products
searchInput.addEventListener('input', filterProducts);

// Apply category filters
applyFilterBtn.addEventListener('click', function() {

    selectedCategories = [];

    categoryInputs.forEach(function(input) {

        if (input.checked) {
            selectedCategories.push(input.value);
        }

    });

    filterProducts();

});