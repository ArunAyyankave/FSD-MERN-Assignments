function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('#cartCount');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}
updateCartCount();