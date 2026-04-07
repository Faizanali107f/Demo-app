/* ============================================
   FreshCart — Main Application
   ============================================ */

// --- State ---
const state = {
  currentPage: 'home',
  currentCategory: '',
  searchQuery: '',
  products: [],
  cart: { items: [], itemCount: 0, total: 0 },
  orders: [],
  lastOrder: null
};

const categories = [
  { id: '', label: 'All', emoji: '🏪' },
  { id: 'fruits', label: 'Fruits', emoji: '🍎' },
  { id: 'vegetables', label: 'Vegetables', emoji: '🥬' },
  { id: 'dairy', label: 'Dairy & Eggs', emoji: '🥛' },
  { id: 'bakery', label: 'Bakery', emoji: '🍞' },
  { id: 'beverages', label: 'Beverages', emoji: '🥤' },
  { id: 'snacks', label: 'Snacks', emoji: '🍿' }
];

// --- Initialization ---
document.addEventListener('DOMContentLoaded', async () => {
  await loadCart();
  navigateTo('home');

  // Search handling with debounce
  const searchInput = document.getElementById('search-input');
  let searchTimeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      state.searchQuery = e.target.value.trim();
      if (state.currentPage === 'home') renderHome();
    }, 300);
  });
});

// --- Navigation ---
function navigateTo(page, data = {}) {
  state.currentPage = page;

  // Update active nav
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  const navMap = { home: 'nav-home', cart: 'nav-cart', orders: 'nav-orders', checkout: 'nav-cart' };
  const activeNav = document.getElementById(navMap[page]);
  if (activeNav) activeNav.classList.add('active');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch (page) {
    case 'home': renderHome(); break;
    case 'cart': renderCart(); break;
    case 'checkout': renderCheckout(); break;
    case 'orders': renderOrders(); break;
    case 'confirmation': renderConfirmation(data); break;
  }
}

// --- Load Data ---
async function loadProducts() {
  try {
    const res = await API.getProducts(state.currentCategory, state.searchQuery);
    state.products = res.data;
  } catch (err) {
    showToast('Failed to load products', 'error');
  }
}

async function loadCart() {
  try {
    const res = await API.getCart();
    state.cart = res.data;
    updateCartBadge();
  } catch (err) {
    console.error('Failed to load cart:', err);
  }
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  badge.textContent = state.cart.itemCount;
  badge.classList.toggle('visible', state.cart.itemCount > 0);
}

// --- Toast ---
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-emoji">${type === 'success' ? '✅' : '❌'}</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOutRight 0.3s ease-out forwards';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// --- Render: Home ---
async function renderHome() {
  const main = document.getElementById('main-content');

  // Show loading skeletons
  main.innerHTML = `
    <div class="hero">
      <div class="hero-floating-icons">
        <span class="floating-icon" style="--i:0; --x:58%; --y:15%">🍎</span>
        <span class="floating-icon" style="--i:1; --x:72%; --y:60%">🥑</span>
        <span class="floating-icon" style="--i:2; --x:85%; --y:25%">🍞</span>
        <span class="floating-icon" style="--i:3; --x:65%; --y:75%">🥕</span>
        <span class="floating-icon" style="--i:4; --x:90%; --y:65%">🧀</span>
        <span class="floating-icon" style="--i:5; --x:55%; --y:45%">🍓</span>
        <span class="floating-icon" style="--i:6; --x:78%; --y:42%">🥦</span>
        <span class="floating-icon" style="--i:7; --x:92%; --y:10%">🍌</span>
        <span class="floating-icon" style="--i:8; --x:62%; --y:88%">🥐</span>
        <span class="floating-icon" style="--i:9; --x:82%; --y:82%">🍇</span>
      </div>
      <div class="hero-content">
        <span class="hero-badge">✨ Fresh Daily</span>
        <h1>Groceries delivered in minutes</h1>
        <p>Premium quality, farm-fresh produce, dairy, bakery items and more. Browse our curated selection and get everything delivered to your door.</p>
        <button class="hero-btn" onclick="document.querySelector('.categories-section').scrollIntoView({behavior:'smooth'})">
          Start Shopping
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    </div>
    <div class="categories-section">
      <div class="section-header">
        <h2 class="section-title">Categories</h2>
      </div>
      <div class="category-tabs" id="category-tabs"></div>
    </div>
    <div class="products-section">
      <div class="section-header">
        <h2 class="section-title" id="products-title">All Products</h2>
        <span class="page-subtitle" id="products-count"></span>
      </div>
      <div class="products-grid" id="products-grid">
        ${Array(8).fill('<div class="skeleton skeleton-card"></div>').join('')}
      </div>
    </div>
  `;

  // Render category tabs
  renderCategoryTabs();

  // Load and render products
  await loadProducts();
  renderProductGrid();
}

function renderCategoryTabs() {
  const container = document.getElementById('category-tabs');
  container.innerHTML = categories.map(cat => `
    <button class="category-tab ${state.currentCategory === cat.id ? 'active' : ''}"
            onclick="selectCategory('${cat.id}')" id="cat-tab-${cat.id || 'all'}">
      <span class="tab-emoji">${cat.emoji}</span>
      ${cat.label}
    </button>
  `).join('');
}

async function selectCategory(categoryId) {
  state.currentCategory = categoryId;
  renderCategoryTabs();
  await loadProducts();
  renderProductGrid();
}

function renderProductGrid() {
  const grid = document.getElementById('products-grid');
  const title = document.getElementById('products-title');
  const count = document.getElementById('products-count');

  const activeCat = categories.find(c => c.id === state.currentCategory);
  title.textContent = state.searchQuery
    ? `Results for "${state.searchQuery}"`
    : activeCat ? `${activeCat.emoji} ${activeCat.label}` : 'All Products';
  count.textContent = `${state.products.length} items`;

  if (state.products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <span class="empty-state-emoji">🔍</span>
        <h2>No products found</h2>
        <p>Try a different search or category.</p>
        <button class="empty-state-btn" onclick="state.searchQuery=''; document.getElementById('search-input').value=''; selectCategory('')">
          Browse All
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = state.products.map((product, i) => `
    <div class="product-card" style="animation-delay: ${i * 0.05}s" id="product-${product.id}">
      <div class="product-card-inner">
        <span class="product-emoji">${product.emoji}</span>
        <div class="product-rating">
          <span class="stars">${getStars(product.rating)}</span>
          <span class="rating-value">${product.rating}</span>
        </div>
        <div class="product-name">${product.name}</div>
        <div class="product-desc">${product.description}</div>
        <div class="product-footer">
          <div>
            <span class="product-price">$${product.price.toFixed(2)}</span>
            <span class="product-unit">/ ${product.unit}</span>
          </div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart('${product.id}')" 
                  title="Add to cart" id="add-btn-${product.id}">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

// --- Cart Actions ---
async function addToCart(productId) {
  try {
    const btn = document.getElementById(`add-btn-${productId}`);
    if (btn) {
      btn.textContent = '✓';
      btn.style.background = 'var(--accent-primary-hover)';
      setTimeout(() => {
        btn.textContent = '+';
        btn.style.background = '';
      }, 800);
    }
    const res = await API.addToCart(productId);
    state.cart = res.data;
    updateCartBadge();
    const product = state.products.find(p => p.id === productId);
    showToast(`${product?.emoji || ''} ${product?.name || 'Item'} added to cart`);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function updateQuantity(productId, quantity) {
  try {
    const res = await API.updateCartItem(productId, quantity);
    state.cart = res.data;
    updateCartBadge();
    if (state.currentPage === 'cart') renderCart();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function removeFromCart(productId) {
  try {
    const res = await API.removeFromCart(productId);
    state.cart = res.data;
    updateCartBadge();
    showToast('Item removed from cart');
    if (state.currentPage === 'cart') renderCart();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function clearEntireCart() {
  try {
    const res = await API.clearCart();
    state.cart = res.data;
    updateCartBadge();
    showToast('Cart cleared');
    renderCart();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// --- Render: Cart ---
async function renderCart() {
  await loadCart();
  const main = document.getElementById('main-content');

  if (state.cart.items.length === 0) {
    main.innerHTML = `
      <div class="cart-page">
        <div class="page-header">
          <div>
            <h1 class="page-title">Your Cart</h1>
            <p class="page-subtitle">0 items</p>
          </div>
        </div>
        <div class="empty-state">
          <span class="empty-state-emoji">🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items yet. Start shopping to fill it up!</p>
          <button class="empty-state-btn" onclick="navigateTo('home')">
            🛍️ Start Shopping
          </button>
        </div>
      </div>
    `;
    return;
  }

  const deliveryFee = state.cart.total > 35 ? 0 : 4.99;
  const grandTotal = state.cart.total + deliveryFee;

  main.innerHTML = `
    <div class="cart-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">Your Cart</h1>
          <p class="page-subtitle">${state.cart.itemCount} item${state.cart.itemCount > 1 ? 's' : ''}</p>
        </div>
        <button class="back-btn" onclick="navigateTo('home')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
          Continue Shopping
        </button>
      </div>
      <div class="cart-layout">
        <div class="cart-items" id="cart-items-list">
          ${state.cart.items.map((item, i) => `
            <div class="cart-item" style="animation-delay: ${i * 0.05}s" id="cart-item-${item.productId}">
              <span class="cart-item-emoji">${item.product.emoji}</span>
              <div class="cart-item-info">
                <div class="cart-item-name">${item.product.name}</div>
                <div class="cart-item-price">$${item.product.price.toFixed(2)} / ${item.product.unit}</div>
              </div>
              <div class="quantity-control">
                <button class="qty-btn" onclick="updateQuantity('${item.productId}', ${item.quantity - 1})" 
                        id="qty-minus-${item.productId}">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity('${item.productId}', ${item.quantity + 1})"
                        id="qty-plus-${item.productId}">+</button>
              </div>
              <span class="cart-item-subtotal">$${(item.product.price * item.quantity).toFixed(2)}</span>
              <button class="cart-item-remove" onclick="removeFromCart('${item.productId}')" 
                      title="Remove" id="remove-${item.productId}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>
            </div>
          `).join('')}
        </div>
        <div class="cart-summary">
          <div class="summary-title">Order Summary</div>
          <div class="summary-row">
            <span class="label">Subtotal (${state.cart.itemCount} items)</span>
            <span class="value">$${state.cart.total.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span class="label">Delivery Fee</span>
            <span class="value">${deliveryFee === 0 ? '<span style="color: var(--accent-primary)">FREE</span>' : '$' + deliveryFee.toFixed(2)}</span>
          </div>
          ${deliveryFee > 0 ? `
          <div class="summary-row savings">
            <span class="label">Free delivery on orders $35+</span>
            <span class="value">Save $4.99</span>
          </div>` : ''}
          <div class="summary-row total">
            <span class="label">Total</span>
            <span class="value">$${grandTotal.toFixed(2)}</span>
          </div>
          <button class="checkout-btn" onclick="navigateTo('checkout')" id="checkout-btn">
            Proceed to Checkout
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
          <button class="clear-cart-btn" onclick="clearEntireCart()" id="clear-cart-btn">Clear Cart</button>
        </div>
      </div>
    </div>
  `;
}

// --- Render: Checkout ---
async function renderCheckout() {
  await loadCart();
  const main = document.getElementById('main-content');

  if (state.cart.items.length === 0) {
    navigateTo('cart');
    return;
  }

  const deliveryFee = state.cart.total > 35 ? 0 : 4.99;
  const grandTotal = state.cart.total + deliveryFee;

  main.innerHTML = `
    <div class="checkout-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">Checkout</h1>
          <p class="page-subtitle">Complete your order</p>
        </div>
        <button class="back-btn" onclick="navigateTo('cart')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
          Back to Cart
        </button>
      </div>
      <div class="checkout-layout">
        <div class="checkout-form-section">
          <div class="form-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Delivery Information
          </div>
          <form id="checkout-form" onsubmit="handlePlaceOrder(event)">
            <div class="form-group">
              <label class="form-label" for="customer-name">Full Name</label>
              <input class="form-input" type="text" id="customer-name" placeholder="John Doe" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="customer-phone">Phone Number</label>
              <input class="form-input" type="tel" id="customer-phone" placeholder="+1 (555) 000-0000" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="customer-address">Delivery Address</label>
              <textarea class="form-input" id="customer-address" placeholder="123 Main St, Apt 4B, New York, NY 10001" required></textarea>
            </div>
            <div class="form-group">
              <label class="form-label" for="delivery-notes">Delivery Notes (optional)</label>
              <input class="form-input" type="text" id="delivery-notes" placeholder="Leave at door, ring doorbell, etc.">
            </div>
            <button type="submit" class="place-order-btn" id="place-order-btn">
              🛒 Place Order — $${grandTotal.toFixed(2)}
            </button>
          </form>
        </div>
        <div class="checkout-order-summary">
          <div class="summary-title">Your Order</div>
          <ul class="order-items-list">
            ${state.cart.items.map(item => `
              <li>
                <div class="order-item-left">
                  <span class="emoji">${item.product.emoji}</span>
                  <span class="name">${item.product.name}</span>
                  <span class="qty">×${item.quantity}</span>
                </div>
                <span class="order-item-right">$${(item.product.price * item.quantity).toFixed(2)}</span>
              </li>
            `).join('')}
          </ul>
          <div class="summary-row">
            <span class="label">Subtotal</span>
            <span class="value">$${state.cart.total.toFixed(2)}</span>
          </div>
          <div class="summary-row">
            <span class="label">Delivery</span>
            <span class="value">${deliveryFee === 0 ? 'FREE' : '$' + deliveryFee.toFixed(2)}</span>
          </div>
          <div class="summary-row total">
            <span class="label">Total</span>
            <span class="value">$${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function handlePlaceOrder(event) {
  event.preventDefault();

  const btn = document.getElementById('place-order-btn');
  btn.disabled = true;
  btn.innerHTML = '⏳ Placing Order...';

  const customer = {
    name: document.getElementById('customer-name').value.trim(),
    phone: document.getElementById('customer-phone').value.trim(),
    address: document.getElementById('customer-address').value.trim(),
    notes: document.getElementById('delivery-notes').value.trim()
  };

  try {
    const res = await API.placeOrder(customer);
    state.lastOrder = res.data;
    state.cart = { items: [], itemCount: 0, total: 0 };
    updateCartBadge();
    showToast('Order placed successfully! 🎉');
    navigateTo('confirmation', res.data);
  } catch (err) {
    btn.disabled = false;
    btn.innerHTML = '🛒 Place Order';
    showToast(err.message, 'error');
  }
}

// --- Render: Order Confirmation ---
function renderConfirmation(order) {
  const main = document.getElementById('main-content');
  const deliveryFee = order.total > 35 ? 0 : 4.99;

  main.innerHTML = `
    <div class="order-confirmation">
      <div class="confirmation-icon">✅</div>
      <h1>Order Confirmed!</h1>
      <span class="order-id">Order #${order.id}</span>
      <div class="confirmation-details">
        <div class="detail-row">
          <span class="detail-label">Status</span>
          <span class="detail-value" style="color: var(--accent-primary); text-transform: capitalize">${order.status}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Items</span>
          <span class="detail-value">${order.items.length} items</span>
        </div>
        ${order.items.map(item => `
          <div class="detail-row">
            <span class="detail-label">${item.emoji} ${item.name} ×${item.quantity}</span>
            <span class="detail-value">$${item.subtotal.toFixed(2)}</span>
          </div>
        `).join('')}
        <div class="detail-row">
          <span class="detail-label">Delivery</span>
          <span class="detail-value">${deliveryFee === 0 ? 'FREE' : '$' + deliveryFee.toFixed(2)}</span>
        </div>
        <div class="detail-row" style="border-top: 1px solid var(--border-subtle); margin-top: 4px; padding-top: 14px;">
          <span class="detail-label" style="font-weight: 700; color: var(--text-primary);">Total</span>
          <span class="detail-value" style="color: var(--accent-primary); font-size: 18px;">$${(order.total + deliveryFee).toFixed(2)}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Deliver to</span>
          <span class="detail-value">${order.customer.name}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Address</span>
          <span class="detail-value">${order.customer.address}</span>
        </div>
      </div>
      <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <button class="empty-state-btn" onclick="navigateTo('home')">🛍️ Continue Shopping</button>
        <button class="empty-state-btn" onclick="navigateTo('orders')" style="background: var(--accent-secondary)">📋 View All Orders</button>
      </div>
    </div>
  `;
}

// --- Render: Orders ---
async function renderOrders() {
  const main = document.getElementById('main-content');

  main.innerHTML = `
    <div class="orders-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">My Orders</h1>
          <p class="page-subtitle">Track your order history</p>
        </div>
        <button class="back-btn" onclick="navigateTo('home')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
          Back to Shopping
        </button>
      </div>
      <div class="orders-list" id="orders-list">
        <div class="skeleton skeleton-card" style="height: 120px;"></div>
      </div>
    </div>
  `;

  try {
    const res = await API.getOrders();
    state.orders = res.data;
    const list = document.getElementById('orders-list');

    if (state.orders.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <span class="empty-state-emoji">📦</span>
          <h2>No orders yet</h2>
          <p>Once you place your first order, it'll appear here.</p>
          <button class="empty-state-btn" onclick="navigateTo('home')">🛍️ Start Shopping</button>
        </div>
      `;
      return;
    }

    list.innerHTML = state.orders.map((order, i) => `
      <div class="order-card" style="animation-delay: ${i * 0.08}s" id="order-${order.id}">
        <div class="order-card-header">
          <div class="order-card-id">Order <span>#${order.id}</span></div>
          <div class="order-status">${order.status}</div>
        </div>
        <div class="order-card-items">
          ${order.items.map(item => `
            <span class="order-card-item">${item.emoji} ${item.name} ×${item.quantity}</span>
          `).join('')}
        </div>
        <div class="order-card-footer">
          <span class="order-card-date">${new Date(order.createdAt).toLocaleDateString('en-US', {
            weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
          })}</span>
          <span class="order-card-total">$${order.total.toFixed(2)}</span>
        </div>
      </div>
    `).join('');
  } catch (err) {
    showToast('Failed to load orders', 'error');
  }
}
