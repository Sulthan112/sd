/* ===================================================
   Shahanas Designing Hub — App Logic (Multi-page)
   =================================================== */

// ─── Products Data ────────────────────────────────────
const PRODUCTS = [
  // ── Dress Materials ──
  { id: 1,  category: 'dress', tag: 'silk',    name: 'Royal Silk Banarasi',       emoji: '🥻', price: 1899, oldPrice: 2499, rating: 4.8, reviews: 124, badge: 'bestseller' },
  { id: 2,  category: 'dress', tag: 'chiffon', name: 'Chiffon Georgette Floral',  emoji: '👗', price: 1299, oldPrice: 1599, rating: 4.7, reviews: 89,  badge: 'new' },
  { id: 3,  category: 'dress', tag: 'velvet',  name: 'Velvet Embroidered Set',    emoji: '🧵', price: 2199, oldPrice: 2799, rating: 4.9, reviews: 67,  badge: null },
  { id: 4,  category: 'dress', tag: 'ethnic',  name: 'Cotton Ikkat Kurti',        emoji: '👘', price: 899,  oldPrice: 1199, rating: 4.6, reviews: 213, badge: 'sale' },
  { id: 13, category: 'dress', tag: 'silk',    name: 'Kanjivaram Pure Silk',      emoji: '🌸', price: 3499, oldPrice: 4299, rating: 5.0, reviews: 56,  badge: 'bestseller' },
  { id: 14, category: 'dress', tag: 'chiffon', name: 'Printed Chiffon Saree',     emoji: '🌺', price: 1099, oldPrice: 1499, rating: 4.6, reviews: 102, badge: null },
  { id: 15, category: 'dress', tag: 'ethnic',  name: 'Chanderi Block Print',      emoji: '🦚', price: 1599, oldPrice: 1999, rating: 4.7, reviews: 78,  badge: 'new' },
  { id: 16, category: 'dress', tag: 'velvet',  name: 'Velvet Lehenga Fabric',     emoji: '💜', price: 2699, oldPrice: 3299, rating: 4.8, reviews: 45,  badge: null },

  // ── Accessories ──
  { id: 5,  category: 'accessories', tag: 'jewellery', name: 'Pearl Drop Earrings',     emoji: '💎', price: 649,  oldPrice: 899,  rating: 4.9, reviews: 156, badge: 'bestseller' },
  { id: 6,  category: 'accessories', tag: 'bangles',   name: 'Gold-Tone Bangles Set',   emoji: '📿', price: 799,  oldPrice: 999,  rating: 4.7, reviews: 94,  badge: null },
  { id: 7,  category: 'accessories', tag: 'scarves',   name: 'Embroidered Silk Scarf',  emoji: '🧣', price: 549,  oldPrice: 749,  rating: 4.6, reviews: 72,  badge: 'new' },
  { id: 8,  category: 'accessories', tag: 'jewellery', name: 'Crystal Choker Necklace', emoji: '💫', price: 999,  oldPrice: 1299, rating: 4.8, reviews: 61,  badge: null },
  { id: 17, category: 'accessories', tag: 'bags',      name: 'Beaded Clutch Bag',       emoji: '👜', price: 1299, oldPrice: 1599, rating: 4.7, reviews: 83,  badge: 'new' },
  { id: 18, category: 'accessories', tag: 'bangles',   name: 'Kundan Bangle Set',       emoji: '🔮', price: 1099, oldPrice: 1399, rating: 4.8, reviews: 49,  badge: null },
  { id: 19, category: 'accessories', tag: 'jewellery', name: 'Temple Gold Maang Tikka', emoji: '⭐', price: 849,  oldPrice: 1099, rating: 4.9, reviews: 67,  badge: 'bestseller' },
  { id: 20, category: 'accessories', tag: 'scarves',   name: 'Cashmere Wool Stole',     emoji: '🌿', price: 899,  oldPrice: 1199, rating: 4.6, reviews: 38,  badge: null },

  // ── Perfumes ──
  { id: 9,  category: 'perfumes', tag: 'oriental', name: 'Rose Oud Oriental',     emoji: '🌹', price: 1499, oldPrice: 1999, rating: 4.9, reviews: 203, badge: 'bestseller' },
  { id: 10, category: 'perfumes', tag: 'musk',     name: 'White Musk Serenity',   emoji: '🕯️', price: 1199, oldPrice: 1499, rating: 4.7, reviews: 118, badge: null },
  { id: 11, category: 'perfumes', tag: 'floral',   name: 'Jasmine Bloom Elixir',  emoji: '🌸', price: 999,  oldPrice: 1299, rating: 4.8, reviews: 87,  badge: 'new' },
  { id: 12, category: 'perfumes', tag: 'oriental', name: 'Oud Al Arabia Premium', emoji: '✨', price: 2499, oldPrice: 2999, rating: 5.0, reviews: 44,  badge: null },
  { id: 21, category: 'perfumes', tag: 'woody',    name: 'Sandalwood Elixir',     emoji: '🪵', price: 1299, oldPrice: 1699, rating: 4.7, reviews: 91,  badge: null },
  { id: 22, category: 'perfumes', tag: 'floral',   name: 'Bulgarian Rose Attar',  emoji: '🌺', price: 1799, oldPrice: 2199, rating: 4.8, reviews: 62,  badge: 'new' },
  { id: 23, category: 'perfumes', tag: 'musk',     name: 'Amber & Musk Noir',     emoji: '🌙', price: 1599, oldPrice: 1999, rating: 4.9, reviews: 77,  badge: 'bestseller' },
  { id: 24, category: 'perfumes', tag: 'woody',    name: 'Cedarwood & Vetiver',   emoji: '🌲', price: 1099, oldPrice: 1399, rating: 4.6, reviews: 53,  badge: null },
];

// ─── Cart State ──────────────────────────────────────
let cart = JSON.parse(sessionStorage.getItem('sdCart') || '[]');
const wishlist = new Set(JSON.parse(sessionStorage.getItem('sdWish') || '[]'));

// ─── Current page category (set by each page) ────────
let _pageCategory = null;

// ─── Build a product card ────────────────────────────
function buildProductCard(p) {
  const fullStars  = Math.floor(p.rating);
  const hasHalf    = p.rating % 1 >= 0.5;
  const starsHTML  = '★'.repeat(fullStars) + (hasHalf ? '½' : '') + '☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0));
  const badgeHTML  = p.badge
    ? `<span class="product-badge ${p.badge === 'new' ? 'new' : p.badge === 'sale' ? 'sale' : ''}">${p.badge.toUpperCase()}</span>`
    : '';
  const wishedIcon = wishlist.has(p.id) ? '❤️' : '🤍';
  const discount   = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;

  return `
    <div class="product-card" id="product-${p.id}">
      <div class="product-img-wrap">
        <div class="product-emoji">${p.emoji}</div>
        ${badgeHTML}
        ${discount > 0 ? `<span class="discount-tag">-${discount}%</span>` : ''}
        <button class="product-wishlist ${wishlist.has(p.id) ? 'active' : ''}"
          id="wish-${p.id}" onclick="toggleWishlist(this,${p.id})" aria-label="Wishlist">${wishedIcon}</button>
      </div>
      <div class="product-info">
        <p class="product-category">${capitalize(p.tag)}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars-text">${starsHTML}</span>
          <span class="review-count">(${p.reviews})</span>
        </div>
        <div class="product-footer">
          <div class="price-wrap">
            <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
            ${p.oldPrice ? `<span class="product-old-price">₹${p.oldPrice.toLocaleString('en-IN')}</span>` : ''}
          </div>
          <button class="product-add-btn" id="add-${p.id}" onclick="addToCart(${p.id})" aria-label="Add to cart">+</button>
        </div>
      </div>
    </div>`;
}

// ─── Render grid with animation ──────────────────────
function renderGrid(containerId, items) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  // Update results count if present
  const countEl = document.getElementById('resultsCount');
  if (countEl) countEl.textContent = `${items.length} item${items.length !== 1 ? 's' : ''} found`;

  if (items.length === 0) {
    grid.innerHTML = '<p class="no-results">No items found in this filter. Try another category.</p>';
    return;
  }

  grid.innerHTML = items.map(buildProductCard).join('');

  // Staggered fade-in
  grid.querySelectorAll('.product-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });
}

// ─── Page init — called by each category page ────────
function renderCategoryPage(category) {
  _pageCategory = category;
  const items = PRODUCTS.filter(p => p.category === category);
  renderGrid('productsGrid', items);
  updateCartUI();
}

// ─── Sub-filter pills (category pages) ───────────────
function setCatFilter(btn, tag) {
  // Deactivate all sibling filters
  btn.closest('.category-filters').querySelectorAll('.cat-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const items = tag === 'all'
    ? PRODUCTS.filter(p => p.category === _pageCategory)
    : PRODUCTS.filter(p => p.category === _pageCategory && p.tag === tag);

  renderGrid('productsGrid', items);
}

// ─── Cart ────────────────────────────────────────────
function addToCart(id) {
  const product  = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`✨ "${product.name}" added to cart!`);
  toggleCart(true);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
}

function saveCart() {
  sessionStorage.setItem('sdCart', JSON.stringify(cart));
}

function updateCartUI() {
  const badge  = document.getElementById('cartBadge');
  const items  = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  const total  = document.getElementById('cartTotal');
  if (!badge) return;

  const totalQty = cart.reduce((acc, c) => acc + c.qty, 0);
  badge.textContent = totalQty;
  badge.style.transform = 'scale(1.3)';
  setTimeout(() => badge.style.transform = 'scale(1)', 300);

  if (!items) return;
  if (cart.length === 0) {
    items.innerHTML = '<p class="cart-empty">Your cart is empty.<br />Start shopping! ✨</p>';
    if (footer) footer.style.display = 'none';
    return;
  }

  items.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div class="cart-item-emoji">${c.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name} <span style="color:var(--text-muted);font-size:.8rem;">x${c.qty}</span></div>
        <div class="cart-item-price">₹${(c.price * c.qty).toLocaleString('en-IN')}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${c.id})">Remove</button>
    </div>
  `).join('');

  const totalPrice = cart.reduce((acc, c) => acc + c.price * c.qty, 0);
  if (total) total.textContent = '₹' + totalPrice.toLocaleString('en-IN');
  if (footer) footer.style.display = 'block';
}

function toggleCart(open) {
  const sidebar  = document.getElementById('cartSidebar');
  const backdrop = document.getElementById('cartBackdrop');
  if (!sidebar) return;
  if (open) {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
  } else {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
    document.body.style.overflow = '';
  }
}

function handleCheckout() {
  showToast('🛍️ Thank you! Redirecting to checkout…');
  setTimeout(() => toggleCart(false), 800);
}

// ─── Wishlist ────────────────────────────────────────
function toggleWishlist(btn, id) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.textContent = '🤍';
    btn.classList.remove('active');
    showToast('Removed from wishlist');
  } else {
    wishlist.add(id);
    btn.textContent = '❤️';
    btn.classList.add('active');
    showToast('Added to wishlist ❤️');
  }
  sessionStorage.setItem('sdWish', JSON.stringify([...wishlist]));
}

// ─── Toast ───────────────────────────────────────────
let _toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ─── Navbar scroll ───────────────────────────────────
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── Hamburger ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
  }
  if (navLinks) {
    navLinks.addEventListener('click', () => {
      if (hamburger) hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  }

  // Cart / Search buttons
  const cartBtn  = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const searchBtn = document.getElementById('searchBtn');
  if (cartBtn)   cartBtn.addEventListener('click', () => toggleCart(true));
  if (cartClose) cartClose.addEventListener('click', () => toggleCart(false));
  if (searchBtn) searchBtn.addEventListener('click', () => showToast('🔍 Search coming soon!'));

  // Scroll-reveal for collection cards
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.collection-card, .testimonial-card, .about-icon-card, .contact-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`;
    revealObserver.observe(el);
  });

  // Stats counter (home page)
  const statsStrip = document.querySelector('.stats-strip');
  if (statsStrip) {
    const statsObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsStrip);
  }

  // Update cart badge on load
  updateCartUI();
});

// ─── Stats Counter ───────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target   = parseInt(el.dataset.target);
    const duration = 1800;
    const step     = target / (duration / 16);
    let current    = 0;
    const timer    = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString('en-IN');
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString('en-IN');
      }
    }, 16);
  });
}

// ─── Forms ───────────────────────────────────────────
function handleSubscribe(e) {
  e.preventDefault();
  const note = document.getElementById('ctaNote');
  if (note) note.textContent = '🎉 You\'re in! Check your inbox for your 20% off code.';
  document.getElementById('ctaForm').reset();
  showToast('🎉 Subscribed successfully!');
}

function handleContactForm(e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  if (success) success.textContent = '✅ Message sent! We will get back to you soon.';
  document.getElementById('contactForm').reset();
  showToast('✅ Message sent successfully!');
}

// ─── Utility ─────────────────────────────────────────
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
