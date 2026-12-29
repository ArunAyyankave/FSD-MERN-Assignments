const featuredProducts = document.querySelector("#featured-products");
const featuredProductsMessage = document.querySelector("#featured-products-message");

function formatFeaturedPrice(price) {
  return `₹${price.toLocaleString("en-IN")}`;
}

function createFeaturedCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";

  const link = document.createElement("a");
  link.href = "productcollection.html";

  const image = document.createElement("img");
  image.src = product.imageUrl;
  image.alt = product.name;
  image.loading = "lazy";
  link.append(image);

  const name = document.createElement("p");
  name.className = "product-name";
  name.textContent = product.name;

  const price = document.createElement("span");
  price.className = "price";
  price.textContent = `${product.category} · ${formatFeaturedPrice(product.price)}`;

  const actions = document.createElement("div");
  actions.className = "product-buttons";

  const shopLink = document.createElement("a");
  shopLink.className = "link-button";
  shopLink.href = "productcollection.html";
  shopLink.textContent = "View collection";

  actions.append(shopLink);
  card.append(link, name, price, actions);
  return card;
}

async function loadFeaturedProducts() {
  try {
    const response = await fetch("products.json");
    if (!response.ok) throw new Error(`Product request failed (${response.status}).`);

    const products = await response.json();
    if (!Array.isArray(products)) throw new Error("Product data must be a list.");

    const featured = products
      .filter((product) => product.category === "Clothing" || product.category === "Footwear")
      .slice(0, 4);

    featuredProducts.replaceChildren(...featured.map(createFeaturedCard));
  } catch (error) {
    featuredProductsMessage.textContent = "We couldn't load the collection. Please try again after refreshing.";
    console.error("Could not load featured products:", error);
  }
}

loadFeaturedProducts();
