
const API = "/api";

let products = [];
let cart = [];

const grid = document.getElementById("products-grid");
const cartPanel = document.getElementById("cart-panel");

function formatPrice(value) {
  return Number(value).toLocaleString("en-PK");
}

async function loadProducts() {
  try {
    const response = await fetch(`${API}/products`);
    if (!response.ok) throw new Error("Could not load products");

    products = await response.json();
    renderProducts(products);
  } catch (error) {
    grid.innerHTML = "<p>Unable to load products. Please try again.</p>";
  }
}

function renderProducts(items) {
  if (!items.length) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  grid.innerHTML = items.map(product => `
    <article class="product-card">
      <img
        src="${escapeHTML(product.image_url)}"
        alt="${escapeHTML(product.name)}"
        onerror="this.onerror=null;this.src='https://placehold.co/400x300?text=ShopSphere'"
      >
      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.category)}</p>
        <div class="price">PKR ${formatPrice(product.price)}</div>
        <button class="primary-btn" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity, 0
  );

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent = formatPrice(total);

  document.getElementById("cart-items").innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${escapeHTML(item.name)}</strong>
        <p>${item.quantity} × PKR ${formatPrice(item.price)}</p>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join("") || "<p>Your cart is empty.</p>";
}

document.getElementById("cart-toggle").onclick = () => {
  cartPanel.classList.add("open");
};

document.getElementById("close-cart").onclick = () => {
  cartPanel.classList.remove("open");
};

document.getElementById("search").addEventListener("input", event => {
  const query = event.target.value.toLowerCase();
  renderProducts(products.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  ));
});

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  document.querySelectorAll(".filter").forEach(btn =>
    btn.classList.remove("active")
  );

  button.classList.add("active");

  const category = button.dataset.category;

  renderProducts(category === "All"
    ? products
    : products.filter(p => p.category === category)
  );
});

document.getElementById("checkout").onclick = async () => {
  const message = document.getElementById("cart-message");

  if (!cart.length) {
    message.textContent = "Your cart is empty.";
    return;
  }

  message.textContent = "Placing your demo order...";

  try {
    const response = await fetch(`${API}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity
        }))
      })
    });

    const result = await response.json();

    if (!response.ok) throw new Error(result.error || "Order failed");

    message.textContent = `Demo order #${result.orderId} placed successfully!`;
    cart = [];
    renderCart();
  } catch (error) {
    message.textContent = error.message;
  }
};

loadProducts();
renderCart();
