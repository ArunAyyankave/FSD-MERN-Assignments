let products = [];
let cart = [];
let activeCategory = 'All';
let searchQuery = '';

const productsGrid = document.getElementById('products-grid');
const resultsCount = document.getElementById('results-count');
const noResults = document.getElementById('no-results');
const fetchError = document.getElementById('fetch-error');
const searchInput = document.getElementById('search-input');
const categoryFilters = document.getElementById('category-filters');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const cartCountEl = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartEmptyEl = document.getElementById('cart-empty');
const cartFooterEl = document.getElementById('cart-footer');
const cartTotalEl = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');
const toastEl = document.getElementById('cart-toast');
const toastBodyEl = document.getElementById('cart-toast-body');

function showToast(msg) {
    if (!toastEl || !window.bootstrap) return;
    toastBodyEl.textContent = msg;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 1800 }).show();
}

function loadCart() {
    try {
        const saved = localStorage.getItem('shopnest_cart');
        cart = saved ? JSON.parse(saved) : [];
    } catch {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem('shopnest_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = total;
}

function addToCart(id) {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    const existing = cart.find((item) => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    updateCartCount();
    showToast(`Added "${product.name}" to cart`);
}

function updateQuantity(id, change) {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter((entry) => entry.id !== id);
    }

    saveCart();
    renderCart();
    updateCartCount();
}

function removeFromCart(id) {
    cart = cart.filter((entry) => entry.id !== id);
    saveCart();
    renderCart();
    updateCartCount();
}

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    updateCartCount();
}

function renderCart() {
    cartItemsEl.innerHTML = '';

    if (cart.length === 0) {
        cartEmptyEl.classList.remove('d-none');
        cartFooterEl.classList.add('d-none');
        cartTotalEl.textContent = '$0.00';
        return;
    }

    cartEmptyEl.classList.add('d-none');
    cartFooterEl.classList.remove('d-none');

    let total = 0;

    cart.forEach((item) => {
        total += item.price * item.quantity;

        const card = document.createElement('div');
        card.className = 'cart-item-card';

        const img = document.createElement('img');
        img.className = 'cart-item-img';
        img.src = item.imageUrl;
        img.alt = item.name;

        const details = document.createElement('div');
        details.className = 'cart-item-details';

        const title = document.createElement('h6');
        title.className = 'cart-item-title text-truncate';
        title.textContent = item.name;

        const price = document.createElement('p');
        price.className = 'cart-item-price';
        price.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

        const actions = document.createElement('div');
        actions.className = 'd-flex align-items-center justify-content-between';

        const qtyControls = document.createElement('div');
        qtyControls.className = 'qty-controls';

        const decBtn = document.createElement('button');
        decBtn.type = 'button';
        decBtn.className = 'qty-btn';
        decBtn.textContent = '–';
        decBtn.addEventListener('click', () => updateQuantity(item.id, -1));

        const qtyVal = document.createElement('span');
        qtyVal.className = 'qty-value';
        qtyVal.textContent = item.quantity;

        const incBtn = document.createElement('button');
        incBtn.type = 'button';
        incBtn.className = 'qty-btn';
        incBtn.textContent = '+';
        incBtn.addEventListener('click', () => updateQuantity(item.id, 1));

        qtyControls.append(decBtn, qtyVal, incBtn);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-item-btn';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => removeFromCart(item.id));

        actions.append(qtyControls, removeBtn);
        details.append(title, price, actions);
        card.append(img, details);
        cartItemsEl.appendChild(card);
    });

    cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

function buildStars(rating) {
    const wrapper = document.createElement('div');
    wrapper.className = 'product-rating';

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
        wrapper.appendChild(star);
    }

    const label = document.createElement('span');
    label.textContent = `(${rating.toFixed(1)})`;
    wrapper.appendChild(label);

    return wrapper;
}

function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';

    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
        window.location.href = `product-details.html?id=${product.id}`;
    });

    const imgWrap = document.createElement('div');
    imgWrap.className = 'product-img-wrap';

    const img = document.createElement('img');
    img.src = product.imageUrl;
    img.alt = product.name;
    img.loading = 'lazy';
    imgWrap.appendChild(img);

    if (product.originalPrice > product.price) {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        const badge = document.createElement('span');
        badge.className = 'discount-badge';
        badge.textContent = `-${discount}%`;
        imgWrap.appendChild(badge);
    }

    const body = document.createElement('div');
    body.className = 'product-body';

    const category = document.createElement('span');
    category.className = 'product-category';
    category.textContent = product.category;

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = product.name;

    const ratingEl = buildStars(product.rating);

    const priceRow = document.createElement('div');
    priceRow.className = 'product-price-row';

    const price = document.createElement('span');
    price.className = 'product-price';
    price.textContent = `$${product.price.toFixed(2)}`;
    priceRow.appendChild(price);

    if (product.originalPrice > product.price) {
        const original = document.createElement('del');
        original.className = 'product-original-price';
        original.textContent = `$${product.originalPrice.toFixed(2)}`;
        priceRow.appendChild(original);
    }

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-dark w-100 add-to-cart-btn';
    addBtn.textContent = 'Add to Cart';
    addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(product.id);
    });

    body.append(category, title, ratingEl, priceRow, addBtn);
    card.append(imgWrap, body);
    col.appendChild(card);

    return col;
}

function renderProducts(list) {
    productsGrid.innerHTML = '';
    resultsCount.textContent = `Showing ${list.length} of ${products.length} products`;

    if (list.length === 0) {
        noResults.classList.remove('d-none');
        return;
    }

    noResults.classList.add('d-none');
    list.forEach((product) => {
        productsGrid.appendChild(createProductCard(product));
    });
}

function applyFilters() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = products.filter((p) => {
        const matchCategory = activeCategory === 'All' || p.category === activeCategory;
        const matchSearch = p.name.toLowerCase().includes(query);
        return matchCategory && matchSearch;
    });
    renderProducts(filtered);
}

async function fetchProducts() {
    try {
        const res = await fetch('./data/products.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        products = await res.json();
        fetchError.classList.add('d-none');
        applyFilters();
    } catch {
        resultsCount.textContent = 'Unable to load products';
        fetchError.textContent = 'Could not load products. Please serve this app over a local HTTP server (e.g. Live Server).';
        fetchError.classList.remove('d-none');
    }
}

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    applyFilters();
});

categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    activeCategory = btn.dataset.category;
    categoryFilters.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
    });
    applyFilters();
});

resetFiltersBtn.addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    searchInput.value = '';
    categoryFilters.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.category === 'All');
    });
    applyFilters();
});

clearCartBtn.addEventListener('click', clearCart);

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    clearCart();
    const drawer = bootstrap.Offcanvas.getInstance(document.getElementById('cartDrawer'));
    if (drawer) drawer.hide();
    showToast('Order placed successfully!');
});

document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderCart();
    updateCartCount();
    fetchProducts();
});
