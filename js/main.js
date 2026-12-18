/* =========================================================
   Fruitkha — Interactive Storefront, Cart, Search & Animations
   ========================================================= */

const ICONS = {
  cart: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zM7.17 14.75l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0 0 20 4H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 15.37 5.48 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25z"/></svg>`,
  trash: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  user: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>`,
  calendar: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`
};

const PRODUCTS = [
  {
    id: 'strawberry',
    name: 'Strawberry',
    unit: 'Per Kg',
    price: 85,
    category: 'berries',
    image: 'assets/images/product-strawberry.jpg',
    featured: true,
    badge: 'Popular'
  },
  {
    id: 'berry',
    name: 'Berry',
    unit: 'Per Kg',
    price: 70,
    category: 'berries',
    image: 'assets/images/product-berry.jpg',
    featured: true,
    badge: ''
  },
  {
    id: 'lemon',
    name: 'Lemon',
    unit: 'Per Kg',
    price: 35,
    category: 'citrus',
    image: 'assets/images/product-lemon.svg',
    featured: true,
    badge: 'Fresh'
  },
  {
    id: 'hikan-strawberry',
    name: 'Hikan Strawberry',
    unit: 'Per Kg',
    price: 59,
    originalPrice: 85,
    category: 'berries',
    image: 'assets/images/deal-strawberry.jpg',
    featured: false,
    badge: '30% Off'
  },
  {
    id: 'green-apple',
    name: 'Green Apple',
    unit: 'Per Kg',
    price: 45,
    category: 'orchard',
    image: 'assets/images/product-apple.svg',
    featured: false,
    badge: 'Organic'
  },
  {
    id: 'kiwi',
    name: 'Kiwi',
    unit: 'Per Kg',
    price: 50,
    category: 'tropical',
    image: 'assets/images/product-kiwi.svg',
    featured: false,
    badge: ''
  },
  {
    id: 'orange',
    name: 'Valencia Orange',
    unit: 'Per Kg',
    price: 40,
    category: 'citrus',
    image: 'assets/images/product-orange.svg',
    featured: false,
    badge: 'Juicy'
  }
];

const NEWS_POSTS = [
  {
    id: 'autumn-fruit',
    title: 'You will vainly look for fruit on it in autumn.',
    author: 'Admin',
    date: '27 December, 2026',
    image: 'assets/images/news-1.jpg',
    excerpt: 'Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros.',
    body: [
      'Every season brings its own natural harvest rhythm. Understanding when berries, citrus, and stone fruits reach peak sweetness helps you enjoy better flavor and higher nutrition all year long.',
      'Our partner farms pick strawberries at dawn while natural sugars are concentrated and stems stay crisp. Within hours of harvest, crates are cooled and dispatched directly to your kitchen.',
      'Whether you love fresh morning smoothies, homemade jams, or crisp fruit bowls, choosing in-season organic produce guarantees vibrant aroma and zero artificial waxing.'
    ]
  },
  {
    id: 'season-tomato',
    title: "A man's worth has its season, like tomato.",
    author: 'Admin',
    date: '27 December, 2026',
    image: 'assets/images/news-2.svg',
    excerpt: 'Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros.',
    body: [
      'Colorful fruit bowls and cold-pressed berry drinks are one of the easiest ways to boost daily antioxidants and hydration without refined sugars.',
      'Try pairing tart kiwi slices with sweet strawberries and wild blueberries over chilled Greek yogurt, or infuse sparkling water with crushed berries and fresh mint leaves.',
      'At Fruitkha, every batch is washed, graded for ripeness, and packed in breathable eco-friendly boxes so delicate berries arrive bruise-free.'
    ]
  },
  {
    id: 'fresh-juicy-fruit',
    title: 'Good thoughts bear good fresh juicy fruit.',
    author: 'Admin',
    date: '27 December, 2026',
    image: 'assets/images/news-3.jpg',
    excerpt: 'Vivamus lacus enim, pulvinar vel nulla sed, scelerisque rhoncus nisi. Praesent vitae mattis nunc, egestas viverra eros.',
    body: [
      'Sun-ripened black grapes develop deep resveratrol-rich skins and balanced sweetness only when vines are pruned carefully and watered naturally.',
      'Before serving, rinse grapes gently under cool water just prior to eating so their natural protective bloom remains intact while stored in the refrigerator.',
      'Explore our seasonal grape and berry collection in the Shop to build your custom weekly fruit crate with free shipping on orders over $75.'
    ]
  },
  {
    id: 'citrus-morning',
    title: 'Why fresh organic lemons transform your morning.',
    author: 'Admin',
    date: '19 December, 2026',
    image: 'assets/images/product-lemon.svg',
    excerpt: 'Bright vitamin-C packed citrus straight from sunlit groves makes every glass of water and salad dressing burst with zest.',
    body: [
      'Unwaxed organic lemons give you both aromatic zest and clean, bright juice. Store whole lemons in a breathable crisper drawer for up to three weeks of freshness.',
      'A squeeze of fresh lemon over sliced apples or avocados also prevents browning naturally while elevating flavor.'
    ]
  },
  {
    id: 'orchard-care',
    title: 'From family orchards to your doorstep in 24 hours.',
    author: 'Admin',
    date: '12 December, 2026',
    image: 'assets/images/hero-bg.jpg',
    excerpt: 'Discover how our cold-chain farm network keeps seasonal harvests crisp, sweet, and pesticide-free without long warehouse delays.',
    body: [
      'Traditional supermarkets often store fruit for weeks before it reaches shelves. Our direct farm-to-home model cuts out unnecessary middlemen.',
      'Every order over $75 qualifies automatically for complimentary express delivery, backed by our 3-day freshness refund guarantee.'
    ]
  },
  {
    id: 'kiwi-nutrition',
    title: 'The tiny green powerhouse: five benefits of daily kiwi.',
    author: 'Admin',
    date: '05 December, 2026',
    image: 'assets/images/product-kiwi.svg',
    excerpt: 'Packed with vitamin C, fiber, and natural enzymes, golden and green kiwis are a delicious snack any time of day.',
    body: [
      'One medium kiwi provides more vitamin C than an orange along with gentle digestive enzymes and potassium.',
      'Choose kiwis that yield slightly to gentle thumb pressure for immediate eating, or ripen firm ones at room temperature for two days.'
    ]
  }
];

const TESTIMONIALS = [
  {
    initials: 'SS',
    name: 'Saira Hakim',
    role: 'Local shop owner',
    quote: '"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."'
  },
  {
    initials: 'DN',
    name: 'David Niph',
    role: 'Organic food chef',
    quote: '"Every crate from Fruitkha arrives chilled and fragrant. The Hikan strawberries and black grapes are consistently sweeter and fresher than anything at local markets."'
  },
  {
    initials: 'JS',
    name: 'Jacob Sikim',
    role: 'Fitness nutritionist',
    quote: '"Fast delivery, crisp packaging, and zero bruised fruit. My clients love ordering weekly seasonal fruit boxes with the free shipping over $75 offer."'
  }
];

const CART_KEY = 'fruitkha_cart_v1';
const FREE_SHIPPING_THRESHOLD = 75;

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);

  // Badge bump animation
  document.querySelectorAll('.cart-badge').forEach(badge => {
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 350);
  });

  showToast(`Added ${product.name} to your cart!`);
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  const next = item.qty <= 0 ? cart.filter(i => i.id !== productId) : cart;
  saveCart(next);
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  showToast('Item removed from cart.');
}

function clearCart() {
  saveCart([]);
}

function getCartTotals() {
  const cart = getCart();
  let subtotal = 0;
  let totalItems = 0;
  const enriched = [];

  for (const entry of cart) {
    const prod = PRODUCTS.find(p => p.id === entry.id);
    if (!prod) continue;
    const lineTotal = prod.price * entry.qty;
    subtotal += lineTotal;
    totalItems += entry.qty;
    enriched.push({ ...prod, qty: entry.qty, lineTotal });
  }

  const shipping = subtotal === 0 ? 0 : (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 12);
  return { items: enriched, totalItems, subtotal, shipping, total: subtotal + shipping };
}

function updateCartUI() {
  const { items, totalItems, subtotal, shipping, total } = getCartTotals();

  // Badges
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = totalItems;
    el.style.display = totalItems > 0 ? 'inline-flex' : 'none';
  });

  // Free shipping bar inside drawer
  const barText = document.getElementById('shipping-bar-text');
  const barFill = document.getElementById('shipping-progress-fill');
  if (barText && barFill) {
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    barFill.style.width = `${pct}%`;
    if (subtotal === 0) {
      barText.innerHTML = `Free shipping on orders over <strong>$${FREE_SHIPPING_THRESHOLD}</strong>`;
    } else if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      barText.innerHTML = `<span class="orange-text">${ICONS.check}</span> Congrats! You unlocked <strong>Free Shipping</strong>!`;
    } else {
      const remain = FREE_SHIPPING_THRESHOLD - subtotal;
      barText.innerHTML = `Add <strong>$${remain}</strong> more for <strong>Free Shipping</strong>!`;
    }
  }

  // Drawer items
  const drawerItems = document.getElementById('drawer-items');
  const drawerSubtotal = document.getElementById('drawer-subtotal-val');
  if (drawerItems) {
    if (items.length === 0) {
      drawerItems.innerHTML = `
        <div class="empty-cart-box">
          <div style="font-size:2.4rem;color:#ccc;margin-bottom:10px;">${ICONS.cart}</div>
          <p>Your fruit basket is currently empty.</p>
          <a href="shop.html" class="btn-pill btn-orange" style="margin-top:16px;">Browse Fruits</a>
        </div>
      `;
    } else {
      drawerItems.innerHTML = items.map(item => `
        <div class="drawer-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="drawer-item-info">
            <h4>${item.name}</h4>
            <div class="drawer-item-price">$${item.price} <small style="color:#888;font-weight:400;">/ ${item.unit}</small></div>
            <div class="qty-stepper">
              <button type="button" onclick="updateCartQty('${item.id}', -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" onclick="updateCartQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-weight:700;color:#051922;margin-bottom:6px;">$${item.lineTotal}</div>
            <button type="button" class="remove-item-btn" onclick="removeFromCart('${item.id}')" title="Remove item">
              ${ICONS.trash}
            </button>
          </div>
        </div>
      `).join('');
    }
  }
  if (drawerSubtotal) {
    drawerSubtotal.textContent = `$${subtotal}`;
  }

  // Full Cart Page (cart.html)
  const cartTableBody = document.getElementById('cart-page-body');
  if (cartTableBody) {
    if (items.length === 0) {
      cartTableBody.innerHTML = `
        <tr>
          <td colspan="6" style="padding:45px 15px;color:#777;">
            Your cart is empty. <a href="shop.html" class="orange-text" style="font-weight:700;">Go to Shop &rarr;</a>
          </td>
        </tr>
      `;
    } else {
      cartTableBody.innerHTML = items.map(item => `
        <tr>
          <td>
            <button type="button" class="remove-item-btn" onclick="removeFromCart('${item.id}')" title="Remove">
              ${ICONS.trash}
            </button>
          </td>
          <td><img src="${item.image}" alt="${item.name}"></td>
          <td style="font-weight:600;color:#051922;">${item.name}</td>
          <td>$${item.price}</td>
          <td>
            <div class="qty-stepper">
              <button type="button" onclick="updateCartQty('${item.id}', -1)">-</button>
              <span>${item.qty}</span>
              <button type="button" onclick="updateCartQty('${item.id}', 1)">+</button>
            </div>
          </td>
          <td style="font-weight:700;color:#051922;">$${item.lineTotal}</td>
        </tr>
      `).join('');
    }

    const subEl = document.getElementById('cart-summary-subtotal');
    const shipEl = document.getElementById('cart-summary-shipping');
    const totEl = document.getElementById('cart-summary-total');
    if (subEl) subEl.textContent = `$${subtotal}`;
    if (shipEl) shipEl.textContent = shipping === 0 && subtotal > 0 ? 'Free ($0)' : `$${shipping}`;
    if (totEl) totEl.textContent = `$${total}`;
  }
}

/* =========================================================
   Toast Notifications
   ========================================================= */
function showToast(message) {
  let stack = document.getElementById('toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'toast-stack';
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }
  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.innerHTML = `<span class="orange-text">${ICONS.check}</span> <span>${message}</span>`;
  stack.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(30px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 320);
  }, 2800);
}

/* =========================================================
   Cart Drawer, Search Overlay & Modals
   ========================================================= */
function injectGlobalOverlays() {
  if (document.getElementById('cart-drawer')) return;

  const overlaysHTML = `
    <div id="drawer-backdrop" class="drawer-backdrop" onclick="closeCartDrawer()"></div>
    <aside id="cart-drawer" class="cart-drawer" aria-label="Shopping Cart">
      <div class="drawer-header">
        <h3><span class="orange-text">${ICONS.cart}</span> Your Fruit Basket</h3>
        <button type="button" class="drawer-close-btn" onclick="closeCartDrawer()" aria-label="Close cart">
          ${ICONS.close}
        </button>
      </div>
      <div class="free-shipping-bar">
        <div id="shipping-bar-text">Free shipping on orders over <strong>$75</strong></div>
        <div class="shipping-progress-track">
          <div id="shipping-progress-fill" class="shipping-progress-fill" style="width:0%"></div>
        </div>
      </div>
      <div id="drawer-items" class="drawer-items"></div>
      <div class="drawer-footer">
        <div class="drawer-subtotal">
          <span>Subtotal</span>
          <span id="drawer-subtotal-val">$0</span>
        </div>
        <div class="drawer-actions">
          <a href="cart.html" class="btn-pill btn-outline-orange" style="color:#051922;padding:10px 14px;font-size:0.85rem;">View Cart</a>
          <button type="button" class="btn-pill btn-orange" style="padding:10px 14px;font-size:0.85rem;" onclick="openCheckoutModal()">Checkout</button>
        </div>
      </div>
    </aside>

    <!-- Search Overlay -->
    <div id="search-overlay" class="search-overlay" aria-hidden="true">
      <button type="button" class="search-close-btn" onclick="closeSearchOverlay()" aria-label="Close search">
        ${ICONS.close}
      </button>
      <div class="search-box-inner">
        <h3>Search For:</h3>
        <div class="search-input-wrap">
          <input type="text" id="global-search-input" placeholder="Strawberry, Berry, Lemon, Kiwi..." oninput="handleGlobalSearch(this.value)">
          <button type="button" style="background:none;border:none;color:#F28123;font-size:1.3rem;cursor:pointer;">
            ${ICONS.search}
          </button>
        </div>
        <div id="search-results-list" class="search-results-list"></div>
      </div>
    </div>

    <!-- Article / Checkout Modal -->
    <div id="content-modal" class="modal-overlay" onclick="if(event.target===this) closeContentModal()">
      <div class="modal-card">
        <button type="button" class="modal-close" onclick="closeContentModal()" aria-label="Close modal">
          ${ICONS.close}
        </button>
        <div id="content-modal-body"></div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', overlaysHTML);
}

function openCartDrawer() {
  document.getElementById('drawer-backdrop')?.classList.add('open');
  document.getElementById('cart-drawer')?.classList.add('open');
}

function closeCartDrawer() {
  document.getElementById('drawer-backdrop')?.classList.remove('open');
  document.getElementById('cart-drawer')?.classList.remove('open');
}

function openSearchOverlay() {
  const overlay = document.getElementById('search-overlay');
  if (!overlay) return;
  overlay.classList.add('open');
  const inp = document.getElementById('global-search-input');
  if (inp) {
    inp.value = '';
    handleGlobalSearch('');
    setTimeout(() => inp.focus(), 120);
  }
}

function closeSearchOverlay() {
  document.getElementById('search-overlay')?.classList.remove('open');
}

function handleGlobalSearch(query) {
  const list = document.getElementById('search-results-list');
  if (!list) return;
  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    : PRODUCTS.slice(0, 4);

  if (matches.length === 0) {
    list.innerHTML = `<div style="color:#ccc;padding:18px;text-align:center;">No fruits matched "<strong>${query}</strong>". Try Strawberry, Berry, Lemon, Kiwi, or Orange.</div>`;
    return;
  }

  list.innerHTML = matches.map(p => `
    <div class="search-result-row">
      <div class="search-result-left">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <div style="font-weight:700;">${p.name}</div>
          <div style="font-size:0.82rem;color:#ccc;">$${p.price} ${p.unit}</div>
        </div>
      </div>
      <button type="button" class="btn-pill btn-orange" style="padding:7px 16px;font-size:0.8rem;" onclick="addToCart('${p.id}')">
        ${ICONS.cart} Add
      </button>
    </div>
  `).join('');
}

function openNewsModal(postId) {
  const post = NEWS_POSTS.find(n => n.id === postId);
  if (!post) return;
  const modalBody = document.getElementById('content-modal-body');
  modalBody.innerHTML = `
    <img src="${post.image}" alt="${post.title}" style="width:100%;height:260px;object-fit:cover;border-radius:6px;margin-bottom:18px;">
    <div class="news-meta" style="margin-bottom:10px;">
      <span>${ICONS.user} ${post.author}</span>
      <span>${ICONS.calendar} ${post.date}</span>
    </div>
    <h2 style="font-size:1.55rem;margin-bottom:16px;">${post.title}</h2>
    ${post.body.map(p => `<p style="margin-bottom:14px;line-height:1.8;">${p}</p>`).join('')}
    <div style="margin-top:22px;display:flex;justify-content:space-between;align-items:center;">
      <a href="shop.html" class="btn-pill btn-orange">Shop Fresh Fruits</a>
      <button type="button" class="btn-pill" style="background:#eee;color:#051922;" onclick="closeContentModal()">Close</button>
    </div>
  `;
  document.getElementById('content-modal').classList.add('open');
}

function openCheckoutModal() {
  const { items, subtotal, shipping, total } = getCartTotals();
  if (items.length === 0) {
    showToast('Add at least one fruit before checking out.');
    return;
  }
  closeCartDrawer();
  const modalBody = document.getElementById('content-modal-body');
  modalBody.innerHTML = `
    <h2 style="font-size:1.6rem;margin-bottom:6px;"><span class="orange-text">Express</span> Checkout</h2>
    <p style="font-size:0.9rem;color:#777;margin-bottom:18px;">Complete your fresh organic fruit delivery order.</p>
    <div style="background:#f5f5f5;padding:14px 18px;border-radius:6px;margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        <span>Items (${items.reduce((s, i) => s + i.qty, 0)})</span>
        <strong>$${subtotal}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        <span>Shipping</span>
        <strong>${shipping === 0 ? 'Free' : '$' + shipping}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:1.1rem;border-top:1px solid #ddd;padding-top:8px;">
        <span>Total Payable</span>
        <strong class="orange-text">$${total}</strong>
      </div>
    </div>
    <form onsubmit="submitDemoOrder(event)" style="display:grid;gap:12px;">
      <input type="text" class="form-control" placeholder="Full Name" required>
      <input type="email" class="form-control" placeholder="Email Address" required>
      <input type="tel" class="form-control" placeholder="Phone Number" required>
      <input type="text" class="form-control" placeholder="Delivery Address" required>
      <button type="submit" class="btn-pill btn-orange" style="width:100%;margin-top:6px;">Place Order ($${total})</button>
    </form>
  `;
  document.getElementById('content-modal').classList.add('open');
}

function submitDemoOrder(e) {
  e.preventDefault();
  const orderCode = 'FRK-' + Math.floor(100000 + Math.random() * 900000);
  clearCart();
  const modalBody = document.getElementById('content-modal-body');
  modalBody.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="width:72px;height:72px;border-radius:50%;background:rgba(242,129,35,0.14);color:#F28123;font-size:2.2rem;display:flex;align-items:center;justify-content:center;margin:0 auto 18px;">
        ${ICONS.check}
      </div>
      <h2 style="margin-bottom:8px;">Order Confirmed!</h2>
      <p style="margin-bottom:14px;">Thank you for ordering fresh fruits from <strong>Fruitkha</strong>. Your order ID is <strong>${orderCode}</strong>.</p>
      <button type="button" class="btn-pill btn-orange" onclick="closeContentModal()">Continue Shopping</button>
    </div>
  `;
  showToast(`Order ${orderCode} placed successfully!`);
}

function closeContentModal() {
  document.getElementById('content-modal')?.classList.remove('open');
}

/* =========================================================
   Deal of the Month Live Countdown Timer
   ========================================================= */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  // 14 days 11 hrs 38 mins from initial load, persisted in sessionStorage
  let target = Number(sessionStorage.getItem('fruitkha_deal_end'));
  if (!target || target <= Date.now()) {
    target = Date.now() + ((14 * 86400) + (11 * 3600) + (38 * 60) + 45) * 1000;
    sessionStorage.setItem('fruitkha_deal_end', String(target));
  }

  const pad = n => String(Math.max(0, n)).padStart(2, '0');

  function tick() {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    daysEl.textContent = pad(d);
    hoursEl.textContent = pad(h);
    minsEl.textContent = pad(m);
    secsEl.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
}

/* =========================================================
   Shop Filtering & Rendering
   ========================================================= */
function renderProductCard(p, delayIdx = 0) {
  return `
    <div class="product-card reveal" style="transition-delay:${delayIdx * 90}ms;">
      ${p.badge ? `<span class="product-badge-tag">${p.badge}</span>` : ''}
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <h3 class="product-title">${p.name}</h3>
      <span class="product-unit">${p.unit}</span>
      <div class="product-price">${p.price}$</div>
      <button type="button" class="btn-pill btn-orange" onclick="addToCart('${p.id}')">
        ${ICONS.cart} Add to Cart
      </button>
    </div>
  `;
}

function initHomeProducts() {
  const container = document.getElementById('home-products-grid');
  if (!container) return;
  const featured = PRODUCTS.filter(p => p.featured);
  container.innerHTML = featured.map((p, idx) => renderProductCard(p, idx)).join('');
}

let activeShopCategory = 'all';
let activeShopSort = 'default';

function renderShopGrid() {
  const grid = document.getElementById('shop-products-grid');
  if (!grid) return;

  let list = activeShopCategory === 'all'
    ? [...PRODUCTS]
    : PRODUCTS.filter(p => p.category === activeShopCategory);

  if (activeShopSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (activeShopSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (activeShopSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  grid.innerHTML = list.map((p, idx) => renderProductCard(p, idx)).join('');
  observeReveals();
}

function setShopCategory(cat, btnEl) {
  activeShopCategory = cat;
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  btnEl?.classList.add('active');
  renderShopGrid();
}

function setShopSort(val) {
  activeShopSort = val;
  renderShopGrid();
}

/* =========================================================
   News Rendering
   ========================================================= */
function renderNewsCard(post, idx = 0) {
  return `
    <article class="news-card reveal" style="transition-delay:${idx * 95}ms;">
      <div class="news-thumb">
        <a href="javascript:void(0)" onclick="openNewsModal('${post.id}')">
          <img src="${post.image}" alt="${post.title}">
        </a>
      </div>
      <div class="news-body">
        <h3><a href="javascript:void(0)" onclick="openNewsModal('${post.id}')">${post.title}</a></h3>
        <div class="news-meta">
          <span>${ICONS.user} ${post.author}</span>
          <span>${ICONS.calendar} ${post.date}</span>
        </div>
        <p class="news-excerpt">${post.excerpt}</p>
        <a href="javascript:void(0)" class="read-more-link" onclick="openNewsModal('${post.id}')">
          read more <span>&rsaquo;</span>
        </a>
      </div>
    </article>
  `;
}

function initNewsGrids() {
  const homeNews = document.getElementById('home-news-grid');
  if (homeNews) {
    homeNews.innerHTML = NEWS_POSTS.slice(0, 3).map((p, i) => renderNewsCard(p, i)).join('');
  }
  const allNews = document.getElementById('all-news-grid');
  if (allNews) {
    allNews.innerHTML = NEWS_POSTS.map((p, i) => renderNewsCard(p, i)).join('');
  }
}

/* =========================================================
   Testimonial Carousel
   ========================================================= */
function initTestimonials() {
  const box = document.getElementById('testimonial-box');
  if (!box) return;
  let idx = 0;

  function show(i) {
    idx = i;
    const t = TESTIMONIALS[idx];
    box.innerHTML = `
      <div class="testimonial-avatar">${t.initials}</div>
      <h4>${t.name}</h4>
      <span class="testimonial-role">${t.role}</span>
      <p class="testimonial-quote">${t.quote}</p>
      <div class="testimonial-dots">
        ${TESTIMONIALS.map((_, di) => `<button type="button" class="testimonial-dot ${di === idx ? 'active' : ''}" aria-label="Slide ${di + 1}" data-slide="${di}"></button>`).join('')}
      </div>
    `;
    box.querySelectorAll('.testimonial-dot').forEach(dot => {
      dot.addEventListener('click', () => show(Number(dot.dataset.slide)));
    });
  }

  show(0);
  setInterval(() => show((idx + 1) % TESTIMONIALS.length), 6000);
}

/* =========================================================
   Scroll Reveal & Sticky Header & Forms
   ========================================================= */
function observeReveals() {
  const els = document.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const isHome = header.dataset.home === 'true';
  function update() {
    if (!isHome || window.scrollY > 75) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function toggleMobileMenu() {
  document.getElementById('main-nav')?.classList.toggle('open');
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  const inp = e.target.querySelector('input[type="email"]');
  if (inp && inp.value.trim()) {
    showToast(`Subscribed ${inp.value.trim()} to Fruitkha updates!`);
    inp.value = '';
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  showToast('Message received! Our fruit team will reply within 24 hours.');
  e.target.reset();
}

function applyCouponCode(e) {
  e.preventDefault();
  const inp = document.getElementById('coupon-input');
  const code = (inp?.value || '').trim().toUpperCase();
  if (!code) return;
  if (code === 'FRESH15' || code === 'FRUIT50') {
    showToast(`Coupon ${code} applied! Enjoy your organic fruit savings.`);
  } else {
    showToast('Try coupon code FRESH15 or FRUIT50!');
  }
}

/* =========================================================
   Initialize Everything on DOMContentLoaded
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  // Preloader dismissal
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 350);
  }

  injectGlobalOverlays();
  initHeaderScroll();
  initHomeProducts();
  renderShopGrid();
  initNewsGrids();
  initTestimonials();
  initCountdown();
  updateCartUI();
  observeReveals();

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeSearchOverlay();
      closeContentModal();
    }
  });
});
