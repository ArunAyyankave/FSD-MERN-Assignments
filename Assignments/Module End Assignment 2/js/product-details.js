const cartCountEl = document.getElementById('cart-count');
const detailCard = document.getElementById('product-detail-card');
const notFoundEl = document.getElementById('product-not-found');
const breadcrumbCategory = document.getElementById('breadcrumb-category');
const breadcrumbName = document.getElementById('breadcrumb-name');
const detailImg = document.getElementById('detail-img');
const detailDiscount = document.getElementById('detail-discount');
const detailCategory = document.getElementById('detail-category');
const detailName = document.getElementById('detail-name');
const detailRating = document.getElementById('detail-rating');
const detailPrice = document.getElementById('detail-price');
const detailOriginalPrice = document.getElementById('detail-original-price');
const qtyMinus = document.getElementById('qty-minus');
const qtyPlus = document.getElementById('qty-plus');
const qtyValue = document.getElementById('qty-value');
const addBtn = document.getElementById('detail-add-btn');
const toastEl = document.getElementById('cart-toast');
const toastBodyEl = document.getElementById('cart-toast-body');

let cart = [];
let selectedProduct = null;
let quantity = 1;

function loadCart() {
    try {
        const saved = localStorage.getItem('shopnest_cart');
        cart = saved ? JSON.parse(saved) : [];
    } catch {
        cart = [];
    }
}

function updateCartCount() {
    cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

function renderRating(rating) {
    detailRating.innerHTML = '';
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;

    for (let i = 0; i < 5; i++) {
        const star = document.createElement('i');
        if (i < full) {
            star.className = 'bi bi-star-fill';
        } else if (i === full && half) {
            star.className = 'bi bi-star-half';
        } else {
            star.className = 'bi bi-star';
        }
        detailRating.appendChild(star);
    }

    const label = document.createElement('span');
    label.textContent = `(${rating.toFixed(1)})`;
    detailRating.appendChild(label);
}

function renderProduct(product) {
    selectedProduct = product;
    document.title = `${product.name} — ShopNest`;
    breadcrumbCategory.textContent = product.category;
    breadcrumbName.textContent = product.name;

    detailImg.src = product.imageUrl;
    detailImg.alt = product.name;
    detailCategory.textContent = product.category;
    detailName.textContent = product.name;
    detailPrice.textContent = `$${product.price.toFixed(2)}`;
    renderRating(product.rating);

    if (product.originalPrice > product.price) {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        detailDiscount.textContent = `-${discount}%`;
        detailDiscount.classList.remove('d-none');
        detailOriginalPrice.textContent = `$${product.originalPrice.toFixed(2)}`;
        detailOriginalPrice.classList.remove('d-none');
    }
}

async function loadProduct() {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get('id'));

    if (!id) {
        detailCard.classList.add('d-none');
        notFoundEl.classList.remove('d-none');
        return;
    }

    try {
        const res = await fetch('./data/products.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const products = await res.json();
        const product = products.find((p) => p.id === id);

        if (!product) {
            detailCard.classList.add('d-none');
            notFoundEl.classList.remove('d-none');
            return;
        }

        renderProduct(product);
    } catch {
        detailCard.classList.add('d-none');
        notFoundEl.classList.remove('d-none');
    }
}

qtyMinus.addEventListener('click', () => {
    if (quantity > 1) {
        quantity -= 1;
        qtyValue.textContent = quantity;
    }
});

qtyPlus.addEventListener('click', () => {
    quantity += 1;
    qtyValue.textContent = quantity;
});

addBtn.addEventListener('click', () => {
    if (!selectedProduct) return;

    const existing = cart.find((item) => item.id === selectedProduct.id);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            imageUrl: selectedProduct.imageUrl,
            quantity
        });
    }

    localStorage.setItem('shopnest_cart', JSON.stringify(cart));
    updateCartCount();

    if (toastEl && window.bootstrap) {
        toastBodyEl.textContent = `Added ${quantity} × "${selectedProduct.name}" to cart`;
        bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 1800 }).show();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    updateCartCount();
    loadProduct();
});
