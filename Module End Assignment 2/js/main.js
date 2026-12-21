
// ==========================================
// 1. SELECT ELEMENTS
// ==========================================

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

// ==========================================
// 2. MOBILE NAVIGATION
// ==========================================

// Toggle mobile navigation
if (mobileMenuBtn && navMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    // Update accessibility attribute
    mobileMenuBtn.setAttribute("aria-expanded", isOpen);

    // Toggle hamburger animation
    mobileMenuBtn.classList.toggle("open", isOpen);
  });

  // Close menu when clicking a navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      mobileMenuBtn.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = mobileMenuBtn.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      navMenu.classList.remove("active");
      mobileMenuBtn.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

// ==========================================
// 3. UPDATE WISHLIST HEADER COUNT
// ==========================================

function updateWishlistCount() {
  const wishlistBadge = document.getElementById("wishlistBadge");

  // Stop if this page does not have a wishlist badge
  if (!wishlistBadge) return;

  // Get wishlist items from localStorage
  const wishlist =
    JSON.parse(localStorage.getItem("shopnestWishlist")) || [];

  // Display the number of wishlist products
  wishlistBadge.textContent = wishlist.length;
}

// Update count when the page loads
updateWishlistCount();
