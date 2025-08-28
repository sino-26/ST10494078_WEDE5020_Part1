// ==============================
// App State
// ==============================
const STATE_KEY = 'myAppState';
const defaultState = {
  cart: [],
  users: [],
  session: null,
  newsletter: []
};

// Safe clone helper
function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STATE_KEY)) || clone(defaultState);
  } catch (e) {
    return clone(defaultState);
  }
}

function saveState(s) {
  localStorage.setItem(STATE_KEY, JSON.stringify(s));
}

function currency(n) {
  return 'R ' + Number(n).toFixed(2);
}

// ==============================
// Products (matches products.html)
// ==============================
const PRODUCTS = [
  { id: 'g001', name: 'Fresh Apples', price: 25.00, cat: 'Groceries', img: 'images/WhatsApp Image 2025-08-27 at 14.57.03 (1).jpeg' },
  { id: 'g002', name: 'Full Cream Milk', price: 130.00, cat: 'Groceries', img: 'images/WhatsApp Image 2025-08-27 at 15.14.35.jpeg' },
  { id: 'g003', name: 'Brown Bread', price: 19.99, cat: 'Groceries', img: 'images/WhatsApp Image 2025-08-27 at 15.14.36.jpeg' },
  { id: 'c201', name: 'Basic T-Shirt', price: 89.99, cat: 'Clothing', img: 'images/WhatsApp Image 2025-08-27 at 15.14.36 (1).jpeg' },
  { id: 'c202', name: 'Denim Jeans', price: 299.00, cat: 'Clothing', img: 'images/WhatsApp Image 2025-08-27 at 14.57.03.jpeg' },
  { id: 'h102', name: 'Casual Shoes', price: 450.00, cat: 'Clothing', img: 'images/WhatsApp Image 2025-08-27 at 15.34.16.jpeg' }
];

// ==============================
// Cart Functions
// ==============================
function addToCart(id) {
  const s = loadState();
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) {
    alert('Product not found!');
    return;
  }

  const existing = s.cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    s.cart.push({ id, qty: 1 });
  }

  saveState(s);
  updateCartBadge();
  renderCart();
  alert(product.name + ' added to cart!');
}

function getCartItems() {
  const s = loadState();
  return s.cart.map(ci => ({ ...PRODUCTS.find(p => p.id === ci.id), qty: ci.qty }));
}

function removeFromCart(id) {
  const s = loadState();
  s.cart = s.cart.filter(i => i.id !== id);
  saveState(s);
  updateCartBadge();
  renderCart();
}

function clearCart() {
  const s = loadState();
  s.cart = [];
  saveState(s);
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const badge = document.querySelector('.cart-icon a');
  if (!badge) return;
  const s = loadState();
  const count = s.cart.reduce((sum, i) => sum + i.qty, 0);
  badge.textContent = `🛒 (${count})`;
}

// ==============================
// Render Products
// ==============================
function renderProducts() {
  const grid = document.querySelector('.product-grid');
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(p => `
    <div class="product-card">
      <img src="${p.img}" width="300" height="300" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">${currency(p.price)}</p>
      <button class="button" onclick="addToCart('${p.id}')">Add to Cart</button>
    </div>
  `).join('');
}

// ==============================
// Render Cart
// ==============================
function renderCart() {
  const wrap = document.querySelector('#cart-wrap');
  if (!wrap) return;
  const items = getCartItems();
  if (items.length === 0) {
    wrap.innerHTML = '<p>Your cart is empty.</p>';
    const summary = document.querySelector('#cart-summary');
    if (summary) summary.innerHTML = '';
    return;
  }

  const rows = items.map(i => `
    <tr>
      <td>${i.name}</td>
      <td>${currency(i.price)}</td>
      <td>${i.qty}</td>
      <td>${currency(i.price * i.qty)}</td>
      <td><button onclick="removeFromCart('${i.id}')">Remove</button></td>
    </tr>
  `).join('');

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  wrap.innerHTML = `<table>
    <thead><tr><th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;

  const summary = document.querySelector('#cart-summary');
  if (summary) {
    summary.innerHTML = `
      <div class="kpi"><strong>Items:</strong> ${items.length}</div>
      <div class="kpi"><strong>Total:</strong> ${currency(total)}</div>
      <button class="button" onclick="alert('Demo checkout complete!')">Checkout</button>
      <button class="button sec" onclick="clearCart()">Clear Cart</button>
    `;
  }
}

// ==============================
// On Load
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderProducts();
  renderCart();
});

// ==============================
// Make Functions Global for Buttons
// ==============================
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
