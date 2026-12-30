/* =========================================
   HEART OF TEXAS ORGANICS CART
   ========================================= */

const PRODUCTS = {
  'japanese-milk-loaf': { name: 'Japanese Milk Loaf', price: 1500, subPrice: null, image: 'images/japanese-milk-loaf.jpg' },
  'whole-wheat-loaf':   { name: 'Whole Wheat Loaf',   price: 1800, subPrice: null, image: 'images/whole-wheat-loaf.webp' },
  'cinnamon-rolls':     { name: 'Cinnamon Rolls',      price: 600,  subPrice: null, image: 'images/cinnamon-rolls.webp' },
  'yeast-rolls':        { name: 'Yeast Rolls',         price: 2400, subPrice: null, image: 'images/yeast-rolls.webp' },
  'focaccia-loaf':      { name: 'Focaccia Loaf',       price: 3200, subPrice: null, image: 'images/focaccia-loaf.webp' },
  'whole-chicken':      { name: 'Whole Chicken',       price: 4900, subPrice: null, image: 'images/chicken.webp' },
  'cultured-butter':    { name: 'Real Cream Butter',   price: 1700, subPrice: null, image: 'images/butter.webp' },
  'farm-eggs':          { name: 'Farm Eggs (1 dozen)', price: 1300, subPrice: null, image: 'images/eggs.webp' },
  'chicken-sausage-plain': { name: 'Seasoned Italian Chicken Sausage (8 patties)', price: 1800, subPrice: null, image: 'images/placeholder.svg' },
  'chicken-sausage-apple': { name: 'Chicken Apple Sausage (8 patties)', price: 2400, subPrice: null, image: 'images/placeholder.svg' },
  'harvest-basket':        { name: 'Harvest Basket',        price: 0, subPrice: null, image: 'images/harvest.webp' },
  'thanksgiving-turkey':   { name: 'Thanksgiving Turkey',   price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'addon-turkey-smoke':    { name: 'Smoking Service — Good BBQ Lake Travis', price: 7500, subPrice: null, image: null },
  'thanksgiving-hen':      { name: 'Mature Hen — Thanksgiving Reservation ($100 Deposit)',     price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'thanksgiving-rooster':  { name: 'Mature Rooster — Thanksgiving Reservation ($100 Deposit)', price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'turkey-thanksgiving-2027':  { name: 'Turkey — Thanksgiving 2027 Reservation ($100 Deposit)',         price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'turkey-christmas-2027':     { name: 'Turkey — Christmas 2027 Reservation ($100 Deposit)',            price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'hen-thanksgiving-2027':     { name: 'Mature Hen — Thanksgiving 2027 Reservation ($100 Deposit)',     price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'rooster-thanksgiving-2027': { name: 'Mature Rooster — Thanksgiving 2027 Reservation ($100 Deposit)', price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'hen-christmas-2027':        { name: 'Mature Hen — Christmas 2027 Reservation ($100 Deposit)',        price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'rooster-christmas-2027':    { name: 'Mature Rooster — Christmas 2027 Reservation ($100 Deposit)',    price: 10000, subPrice: null, image: 'images/chicken.webp' },
  'addon-hen-smoke-request': { name: 'Hen & Rooster Smoking Service — Price TBD (we\'ll contact you)', price: 0, subPrice: null, image: null },
  'sampler-box':           { name: 'The Farm Sampler Box',  price: 14900, subPrice: null, image: null },
  'chicken-dinner-roll-bundle': { name: 'Chicken & Dinner Roll Bundle', price: 9900, subPrice: null, image: null },
  'breakfast-bundle':      { name: 'Farm Breakfast Bundle', price: 7500, subPrice: null, image: 'images/cinnamon-rolls.webp' },
  'garlic-chili-crunch':   { name: 'Garlic Chili Crunch',   price: 1800, subPrice: null, image: 'images/chili-crunch.webp' },
  'herb-dipping-oil':      { name: 'Tuscany Herb Dipping Oil', price: 1800, subPrice: null, image: 'images/herb-dipping-oil.webp' },
  'seasonal-preserves':    { name: 'Seasonal Preserves',    price: 1500, subPrice: null, image: 'images/preserves.webp' },
  // Subscription boxes — shown as a single line item in the cart
  'bread-box':            { name: 'The Bread & Butter Board Box', price: 5500, subPrice: null, image: null },
  'harvest-subscription': { name: 'The Supper Starter Box',       price: 15000, subPrice: null, image: null },
  'farm-box':             { name: "Monthly Farm Butcher's Box",   price: 0, subPrice: null, image: null },
  // Add-on items selectable from the box customizer
  'addon-yeast-rolls':    { name: 'Yeast Rolls (1 doz)',              price: 2400,  subPrice: null, image: null },
  'addon-cinnamon-rolls': { name: 'Extra Cinnamon Rolls (½ doz)',    price: 3500, subPrice: null, image: null },
  'addon-butter':         { name: 'Extra Real Cream Butter (½ lb)',  price: 1700, subPrice: null, image: null },
  'addon-eggs':           { name: 'Farm Eggs — add-on (1 doz)',      price: 1300, subPrice: null, image: null },
  'addon-preserves':      { name: 'Seasonal Preserves — add-on',     price: 1500, subPrice: null, image: null },
  'addon-chili-crunch':   { name: 'Garlic Chili Crunch — add-on',    price: 1800, subPrice: null, image: null },
  'addon-herb-oil':       { name: 'Tuscany Herb Dipping Oil — add-on', price: 1800, subPrice: null, image: null },
  'addon-whole-chicken':  { name: 'Whole Chicken — add-on',          price: 0,    subPrice: null, image: null },
  'addon-neckbone':       { name: 'Neckbone',                          price: 200,  subPrice: null, image: null },
  'addon-chicken-broth':  { name: 'Chicken Bone Broth (16 oz)',         price: 2000, subPrice: null, image: null },
};

const BUNDLE_IDS = new Set(['sampler-box', 'bread-box', 'harvest-subscription', 'farm-box', 'chicken-dinner-roll-bundle', 'breakfast-bundle']);

const STORAGE_KEY   = 'hoto-cart';
const SHIP_MINIMUM  = 0;

// Approximate product weights in lbs (used for shipping rate calculation)
const PRODUCT_WEIGHTS = {
  'japanese-milk-loaf': 2.0,
  'whole-wheat-loaf':   2.0,
  'cinnamon-rolls':     1.5,
  'yeast-rolls':        1.0,
  'focaccia-loaf':      1.5,
  'whole-chicken':      4.5,
  'cultured-butter':    1.0,
  'farm-eggs':          1.5,
  'chicken-sausage-plain': 1.5,
  'chicken-sausage-apple': 1.5,
  'harvest-basket':     5.0,
  'garlic-chili-crunch': 0.8,
  'herb-dipping-oil':   1.0,
  'seasonal-preserves': 1.2,
  'sampler-box':        4.0,
  'chicken-dinner-roll-bundle': 6.0,
  'breakfast-bundle': 4.0,
};

function calcCartWeight() {
  const cart = getCart();
  return cart.items.reduce((sum, { id, qty }) => sum + (PRODUCT_WEIGHTS[id] || 1) * qty, 0);
}

function getBoxDims(lbs) {
  if (lbs <= 5)  return { length: 12, width: 10, height: 6 };
  if (lbs <= 10) return { length: 14, width: 12, height: 8 };
  return { length: 18, width: 14, height: 10 };
}

// --- State ---

function getCart() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { items: [] }; }
  catch { return { items: [] }; }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

// Closes a modal on backdrop click, but only when the drag actually started
// on the backdrop too — otherwise dragging to select text inside a field
// and releasing the mouse a pixel past the modal's edge closes the whole
// thing mid-selection.
function addBackdropClose(overlay, closeFn) {
  let downOnBackdrop = false;
  overlay.addEventListener('mousedown', e => { downOnBackdrop = (e.target === overlay); });
  overlay.addEventListener('click', e => { if (e.target === overlay && downOnBackdrop) closeFn(); });
}

// Workshop seats (ids prefixed "workshop-") don't need shipping or pickup —
// a cart made up entirely of them skips straight to checkout.
function isWorkshopOnlyCart() {
  const items = getCart().items;
  return items.length > 0 && items.every(i => (i.id || '').startsWith('workshop-'));
}

// Per-item sale from a cart link: regular price struck through, sale price,
// and the amount saved on that line.
function appendSalePrice(el, item, qty) {
  const was = document.createElement('span');
  was.style.cssText = 'text-decoration:line-through;opacity:0.6;';
  was.textContent = fmt(item.regularPrice);
  const now = document.createElement('span');
  now.textContent = ' ' + fmt(item.price);
  const off = document.createElement('span');
  off.style.cssText = 'display:block;font-size:0.72rem;font-weight:600;color:#2a7a2a;';
  off.textContent = 'Sale: −' + fmt((item.regularPrice - item.price) * (qty || 1));
  el.append(was, now, off);
}

// Items sold only in fixed increments (e.g. cinnamon rolls: half-dozen minimum)
const QTY_STEP = { 'cinnamon-rolls': 6 };

// ─── Hen & Rooster smoking service request (Thanksgiving) ────────────────────
// The smoking add-on has no price yet, so instead of charging for it we collect
// name / email / phone and save it as a lead for the farm to follow up on.
function _birdsInCart() {
  const ids = getCart().items.map(i => i.id);
  const birds = [];
  if (ids.includes('thanksgiving-hen')) birds.push('Mature Hen');
  if (ids.includes('thanksgiving-rooster')) birds.push('Mature Rooster');
  return birds.join(' + ');
}

function openHenSmokeForm(source, onDone) {
  let overlay = document.getElementById('hen-smoke-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'hen-smoke-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(28,28,28,0.6);z-index:9500;display:flex;align-items:center;justify-content:center;padding:16px;';
    const IN = 'width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid rgba(44,62,45,0.25);border-radius:8px;font-family:var(--font-sans);font-size:0.9rem;margin-bottom:10px;';
    overlay.innerHTML = `
      <div style="background:#fff;border-radius:16px;max-width:440px;width:100%;padding:26px 24px;box-shadow:0 24px 80px rgba(0,0,0,0.25);">
        <p style="font-family:var(--font-sans);font-size:0.68rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);margin:0 0 6px;">Thanksgiving Add-On</p>
        <h2 style="font-family:var(--font-serif,Georgia,serif);font-size:1.35rem;color:var(--color-green,#2C3E2D);margin:0 0 8px;font-weight:400;">Hen &amp; Rooster Smoking Service</h2>
        <p style="font-family:var(--font-sans);font-size:0.84rem;line-height:1.5;color:rgba(44,62,45,0.75);margin:0 0 16px;">Pricing is to be determined. Leave your contact info and we'll reach out with service and price details. You won't be charged for smoking now.</p>
        <form id="hen-smoke-form" novalidate>
          <input id="hs-name"  type="text"  placeholder="Full name"     autocomplete="name"  style="${IN}" required />
          <input id="hs-email" type="email" placeholder="Email"         autocomplete="email" style="${IN}" required />
          <input id="hs-phone" type="tel"   placeholder="Phone"         autocomplete="tel"   style="${IN}" required />
          <input id="hs-website" type="text" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;" aria-hidden="true" />
          <p id="hs-msg" style="display:none;font-family:var(--font-sans);font-size:0.8rem;margin:0 0 10px;"></p>
          <div style="display:flex;gap:10px;">
            <button type="button" id="hs-cancel" style="flex:1;padding:12px;border:1px solid rgba(44,62,45,0.25);background:#fff;border-radius:8px;font-family:var(--font-sans);font-size:0.75rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;cursor:pointer;">Cancel</button>
            <button type="submit" id="hs-submit" style="flex:2;padding:12px;border:none;background:var(--color-green,#2C3E2D);color:var(--color-cream,#F5F0E8);border-radius:8px;font-family:var(--font-sans);font-size:0.75rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;cursor:pointer;">Request Service / Price Info</button>
          </div>
        </form>
      </div>`;
    document.body.appendChild(overlay);
  }
  overlay.style.display = 'flex';
  overlay.dataset.ts = String(Date.now());
  const msg = document.getElementById('hs-msg');
  msg.style.display = 'none';
  const submitBtn = document.getElementById('hs-submit');
  submitBtn.disabled = false;
  submitBtn.textContent = source === 'checkout' ? 'Submit & Continue to Checkout' : 'Request Service / Price Info';
  const close = () => { overlay.style.display = 'none'; };
  document.getElementById('hs-cancel').onclick = close;
  overlay.onclick = e => { if (e.target === overlay) close(); };
  document.getElementById('hen-smoke-form').onsubmit = async e => {
    e.preventDefault();
    const name  = document.getElementById('hs-name').value.trim();
    const email = document.getElementById('hs-email').value.trim();
    const phone = document.getElementById('hs-phone').value.trim();
    const showErr = t => { msg.style.color = '#c0392b'; msg.textContent = t; msg.style.display = 'block'; };
    if (!name || !email || !phone) return showErr('Please fill in your name, email, and phone.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showErr('Please enter a valid email address.');
    submitBtn.disabled = true; submitBtn.textContent = 'Sending…';
    try {
      const r = await fetch('/api/hen-smoke-request', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, bird: _birdsInCart(), source,
          website: document.getElementById('hs-website').value, form_ts: overlay.dataset.ts }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Could not send your request — please try again.');
      close();
      onDone && onDone();
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = source === 'checkout' ? 'Submit & Continue to Checkout' : 'Request Service / Price Info';
      showErr(err.message);
    }
  };
}

// Runs before checkout: if the smoking request is in the cart, collect contact
// info first. A request with nothing to pay for is sent and removed from the cart.
function withHenSmokeRequest(proceed) {
  const cart = getCart();
  if (!cart.items.some(i => i.id === 'addon-hen-smoke-request')) return proceed();
  openHenSmokeForm('checkout', () => {
    const c = getCart();
    const onlyRequest = c.items.every(i => i.id === 'addon-hen-smoke-request');
    if (onlyRequest) {
      c.items = [];
      saveCart(c);
      renderCart();
      alert("Thanks! Your smoking service request was sent — we'll be in touch with pricing.");
      return;
    }
    proceed();
  });
}

function addItem(productId, priceOverride) {
  if (!PRODUCTS[productId]) return;
  const cart = getCart();
  const existing = cart.items.find(i => i.id === productId);
  const price = priceOverride ?? null;
  const step = QTY_STEP[productId] || 1;
  if (existing) { existing.qty += step; existing.price = price; }
  else { cart.items.push({ id: productId, qty: step, price }); }
  saveCart(cart);
  renderCart();
  openCart();
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.items.find(i => i.id === productId);
  if (!item) return;
  const step = QTY_STEP[productId] || 1;
  item.qty += delta * step;
  if (item.qty <= 0) cart.items = cart.items.filter(i => i.id !== productId);
  saveCart(cart);
  renderCart();
}

function removeItem(productId) {
  const cart = getCart();
  cart.items = cart.items.filter(i => i.id !== productId);
  saveCart(cart);
  renderCart();
}

function getTotal() {
  return getCart().items.reduce((sum, item) => {
    const p = PRODUCTS[item.id];
    const price = item.price ?? (p ? p.price : 0);
    return sum + price * item.qty;
  }, 0);
}

function getItemCount() {
  return getCart().items.reduce((sum, item) => sum + item.qty, 0);
}

function fmt(cents) {
  return '$' + (cents / 100).toFixed(2);
}

function isSubscribing() {
  return localStorage.getItem('hoto-subscribe') === '1';
}

function setSubscribing(v) {
  localStorage.setItem('hoto-subscribe', v ? '1' : '0');
}

function getAdminSub() {
  try { return JSON.parse(localStorage.getItem('hoto-admin-sub') || 'null'); } catch { return null; }
}
function clearAdminSub() { localStorage.removeItem('hoto-admin-sub'); }

function getDiscountedTotal() {
  return getCart().items.reduce((sum, item) => {
    const p = PRODUCTS[item.id];
    const price = item.price ?? (p ? p.price : 0);
    return sum + Math.round(price * 0.90) * item.qty;
  }, 0);
}

function getMonthlyTotal() {
  const sub = getAdminSub();
  const multiplier = (sub && sub.frequency) ? sub.frequency.multiplier : 4;
  return getTotal() * multiplier;
}

// --- DOM Setup ---

function injectCartDrawer() {
  if (document.getElementById('cart-drawer')) return; // already injected
  const overlay = document.createElement('div');
  overlay.className = 'cart-overlay';
  overlay.id = 'cart-overlay';

  const drawer = document.createElement('aside');
  drawer.className = 'cart-drawer';
  drawer.id = 'cart-drawer';
  drawer.setAttribute('aria-label', 'Shopping cart');

  const header = document.createElement('div');
  header.className = 'cart-drawer__header';

  const title = document.createElement('h2');
  title.className = 'cart-drawer__title';
  title.textContent = 'Your Cart';

  const closeBtn = document.createElement('button');
  closeBtn.className = 'cart-drawer__close';
  closeBtn.id = 'cart-close';
  closeBtn.setAttribute('aria-label', 'Close cart');
  closeBtn.textContent = '✕';

  header.appendChild(title);
  header.appendChild(closeBtn);

  const body = document.createElement('div');
  body.className = 'cart-drawer__body';
  body.id = 'cart-body';

  drawer.appendChild(header);
  drawer.appendChild(body);

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  overlay.addEventListener('click', closeCart);
  closeBtn.addEventListener('click', closeCart);
}

function injectCartIcon() {
  if (document.getElementById('cart-icon-btn')) return; // already injected
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const btn = document.createElement('button');
  btn.className = 'nav__cart';
  btn.id = 'cart-icon-btn';
  btn.setAttribute('aria-label', 'Open cart');

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '20');
  svg.setAttribute('height', '20');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = '<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>';

  const label = document.createElement('span');
  label.className = 'nav__cart-label';
  label.textContent = 'Cart';

  const badge = document.createElement('span');
  badge.className = 'nav__cart-count';
  badge.id = 'cart-count';
  badge.setAttribute('aria-live', 'polite');
  badge.textContent = '0';

  btn.appendChild(svg);
  btn.appendChild(label);
  btn.appendChild(badge);
  btn.addEventListener('click', openCart);

  const toggle = nav.querySelector('.nav__toggle');
  toggle ? nav.insertBefore(btn, toggle) : nav.appendChild(btn);
}

// --- Render ---

function renderCart() {
  const cart = getCart();
  const body = document.getElementById('cart-body');
  const countEl = document.getElementById('cart-count');
  if (!body) return;

  const count = getItemCount();
  if (countEl) {
    countEl.textContent = count;
    countEl.classList.toggle('has-items', count > 0);
  }

  // Clear current content
  body.textContent = '';

  if (!cart.items.length) {
    const empty = document.createElement('div');
    empty.className = 'cart-empty';

    const msg = document.createElement('p');
    msg.className = 'cart-empty__text';
    msg.textContent = 'Your cart is empty.';

    const link = document.createElement('a');
    link.className = 'btn btn--dark';
    link.href = 'offerings.html';
    link.textContent = 'Browse Offerings';

    empty.appendChild(msg);
    empty.appendChild(link);
    body.appendChild(empty);
    return;
  }

  const itemsWrap = document.createElement('div');
  itemsWrap.className = 'cart-items';

  // Render known products AND custom items (those with a stored name field)
  const adminSub   = getAdminSub();
  const SUBSCRIPTION_BOX_IDS = new Set(['bread-box', 'harvest-subscription', 'farm-box']);
  const subscribing = !!adminSub && SUBSCRIPTION_BOX_IDS.has(adminSub.token);

  cart.items.filter(({ id, name }) => PRODUCTS[id] || name).forEach(({ id, qty, price: itemPrice, name: storedName, regularPrice, free }) => {
    const p = PRODUCTS[id];
    const displayName  = storedName || (p && p.name) || id;
    const basePrice    = itemPrice || (p ? p.price : 0);
    const displayPrice = basePrice;
    const item = document.createElement('div');
    item.className = 'cart-item';
    item.dataset.id = id;

    const img = document.createElement('img');
    img.className = 'cart-item__image';
    img.src = (p && p.image) || '';
    img.alt = displayName;
    if (!p || !p.image) img.style.display = 'none';

    const info = document.createElement('div');
    info.className = 'cart-item__info';

    const name = document.createElement('p');
    name.className = 'cart-item__name';
    name.textContent = displayName;

    const price = document.createElement('p');
    price.className = 'cart-item__price';
    if (displayPrice < 0) {
      price.textContent = '-' + fmt(Math.abs(displayPrice));
      price.style.color = '#2a7a2a';
    } else if (!free && regularPrice > displayPrice) {
      appendSalePrice(price, { regularPrice, price: displayPrice }, qty);
    } else {
      price.textContent = fmt(displayPrice);
    }

    const qtyRow = document.createElement('div');
    qtyRow.className = 'cart-item__qty';

    const minusBtn = document.createElement('button');
    minusBtn.className = 'cart-qty-btn';
    minusBtn.setAttribute('aria-label', 'Decrease quantity');
    minusBtn.textContent = '−';
    minusBtn.addEventListener('click', () => updateQty(id, -1));

    const qtyNum = document.createElement('span');
    qtyNum.className = 'cart-qty-num';
    qtyNum.textContent = qty;

    const plusBtn = document.createElement('button');
    plusBtn.className = 'cart-qty-btn';
    plusBtn.setAttribute('aria-label', 'Increase quantity');
    plusBtn.textContent = '+';
    plusBtn.addEventListener('click', () => updateQty(id, 1));

    qtyRow.appendChild(minusBtn);
    qtyRow.appendChild(qtyNum);
    qtyRow.appendChild(plusBtn);

    info.appendChild(name);
    info.appendChild(price);
    info.appendChild(qtyRow);

    const removeBtn = document.createElement('button');
    removeBtn.className = 'cart-item__remove';
    removeBtn.setAttribute('aria-label', 'Remove ' + displayName);
    removeBtn.textContent = '✕';
    removeBtn.addEventListener('click', () => removeItem(id));

    item.appendChild(img);
    item.appendChild(info);
    item.appendChild(removeBtn);
    itemsWrap.appendChild(item);

    // If this is a sampler/box item and we have saved included items, show them as sub-rows
    if ((id === 'sampler-box' || id === 'chicken-dinner-roll-bundle') && adminSub && adminSub.token === id && adminSub.includedItems && adminSub.includedItems.length) {
      const subList = document.createElement('div');
      subList.style.cssText = 'padding:6px 12px 10px 12px;display:flex;flex-direction:column;gap:4px;border-bottom:1px solid rgba(44,62,45,0.08);margin-bottom:4px;';
      const subHeader = document.createElement('p');
      subHeader.style.cssText = 'font-family:var(--font-sans);font-size:0.62rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(44,62,45,0.4);margin:0 0 6px;';
      subHeader.textContent = "What's Inside";
      subList.appendChild(subHeader);
      adminSub.includedItems.forEach(inc => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
        const incName = document.createElement('span');
        incName.style.cssText = 'font-family:var(--font-sans);font-size:0.8rem;color:var(--color-green,#2C3E2D);';
        incName.textContent = '· ' + inc.name;
        const incPrice = document.createElement('span');
        incPrice.style.cssText = 'font-family:var(--font-sans);font-size:0.75rem;color:rgba(44,62,45,0.4);';
        incPrice.textContent = 'Included';
        row.appendChild(incName);
        row.appendChild(incPrice);
        subList.appendChild(row);
      });
      // Also show paid add-ons that came from the customizer
      if (adminSub.addons && adminSub.addons.length) {
        adminSub.addons.filter(a => a.price > 0).forEach(addon => {
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;';
          const aName = document.createElement('span');
          aName.style.cssText = 'font-family:var(--font-sans);font-size:0.8rem;color:var(--color-green,#2C3E2D);';
          aName.textContent = '+ ' + addon.name;
          const aPrice = document.createElement('span');
          aPrice.style.cssText = 'font-family:var(--font-sans);font-size:0.75rem;color:var(--color-rust,#8B4A2F);';
          aPrice.textContent = fmt(addon.price);
          row.appendChild(aName);
          row.appendChild(aPrice);
          subList.appendChild(row);
        });
      }
      itemsWrap.appendChild(subList);
    }
  });

  const footer = document.createElement('div');
  footer.className = 'cart-footer';

  // Promo code row — the typed input box is subscription-only, but an
  // already-applied code (e.g. from the cart-abandonment save offer) is
  // honored and shown for any cart type
  const hasTurkey = getCart().items.some(i => i.id === 'thanksgiving-turkey');
  const savedPromo    = localStorage.getItem('hoto-promo-code') || '';
  const savedPromoAmt = parseInt(localStorage.getItem('hoto-promo-amt') || '0', 10);

  const promoRow = document.createElement('div');
  promoRow.style.cssText = 'display:' + (subscribing ? 'flex' : 'none') + ';align-items:center;gap:8px;margin-bottom:8px;';

  const promoInput = document.createElement('input');
  promoInput.type = 'text';
  promoInput.placeholder = 'Promo code';
  promoInput.value = savedPromo;
  promoInput.style.cssText = 'flex:1;padding:8px 10px;border:1px solid rgba(44,62,45,0.2);border-radius:8px;font-family:var(--font-sans);font-size:0.82rem;color:var(--color-green);text-transform:uppercase;';

  const promoBtn = document.createElement('button');
  promoBtn.textContent = savedPromo ? 'Remove' : 'Apply';
  promoBtn.style.cssText = 'padding:8px 14px;background:var(--color-green);color:#fff;border:none;border-radius:8px;font-family:var(--font-sans);font-size:0.78rem;font-weight:700;cursor:pointer;white-space:nowrap;';

  const promoMsg = document.createElement('p');
  promoMsg.style.cssText = 'font-family:var(--font-sans);font-size:0.75rem;margin:0 0 6px;padding:0;';
  if (savedPromo && savedPromoAmt) {
    promoMsg.style.color = '#2a7a2a';
    promoMsg.textContent = subscribing
      ? savedPromo + ' applied — ' + fmt(savedPromoAmt) + ' off your first week'
      : savedPromo + ' applied — -' + fmt(savedPromoAmt) + ' off order';
  }

  const BOX_ITEM_IDS = new Set(['bread-box', 'harvest-subscription', 'farm-box']);

  promoBtn.addEventListener('click', async () => {
    if (savedPromo) {
      localStorage.removeItem('hoto-promo-code');
      localStorage.removeItem('hoto-promo-amt');
      renderCart();
      return;
    }
    const code = promoInput.value.trim().toUpperCase();
    if (!code) return;
    promoBtn.textContent = '…';
    promoBtn.disabled = true;
    try {
      const r = await fetch('/api/validate-promo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const d = await r.json();
      if (d.valid) {
        localStorage.setItem('hoto-promo-code', code);
        // Subscription: 10% off ONE week only; one-time: off full order
        const weeklyTotal = getTotal();
        const discountAmt = Math.round(weeklyTotal * (d.percent_off / 100));
        localStorage.setItem('hoto-promo-amt', discountAmt);
        renderCart();
      } else {
        promoMsg.style.color = '#c0392b';
        promoMsg.textContent = d.error || 'Invalid code';
        promoBtn.textContent = 'Apply';
        promoBtn.disabled = false;
      }
    } catch {
      promoMsg.style.color = '#c0392b';
      promoMsg.textContent = 'Could not validate code';
      promoBtn.textContent = 'Apply';
      promoBtn.disabled = false;
    }
  });

  promoRow.appendChild(promoInput);
  promoRow.appendChild(promoBtn);

  const totalRow = document.createElement('div');
  totalRow.className = 'cart-footer__total';

  const totalLabel = document.createElement('span');
  const monthlyPrice = getMonthlyTotal();
  // For subscriptions with promo: monthly total shows full recurring price;
  // first-week discount is shown separately in promoMsg
  const baseTotal    = subscribing ? monthlyPrice : getTotal();
  // Sales tax from an admin cart link — same math the server uses at checkout
  // (taxable, non-free, non-bundle items only), so the drawer total matches Stripe.
  const cartTaxRatePct = parseFloat(localStorage.getItem('hoto-cart-tax-rate') || '0');
  const cartTaxCents = (!subscribing && cartTaxRatePct > 0)
    ? Math.round(cart.items.reduce((s, i) =>
        s + (i.taxable && !i.free && !BUNDLE_IDS.has(i.id) ? (i.price || 0) * i.qty : 0), 0) * cartTaxRatePct / 100)
    : 0;
  const displayTotal = ((!subscribing && savedPromoAmt) ? baseTotal - savedPromoAmt : baseTotal) + cartTaxCents;
  totalLabel.textContent = subscribing ? 'Monthly total' : (cartTaxCents > 0 ? 'Total' : 'Subtotal');

  const totalAmount = document.createElement('span');
  totalAmount.id = 'cart-total';
  totalAmount.textContent = subscribing ? fmt(monthlyPrice) + '/mo' : fmt(displayTotal);

  totalRow.appendChild(totalLabel);
  totalRow.appendChild(totalAmount);

  // Subscribe & Save toggle — only show when weekly spend is $55 or more
  const hasSamplerBox = cart.items.some(i => i.id === 'sampler-box');
  if (!adminSub && !hasSamplerBox && getTotal() >= 5500) {
    const subToggleWrap = document.createElement('label');
    subToggleWrap.style.cssText = 'display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--color-cream,#F5F0E8);border-radius:10px;cursor:pointer;margin-bottom:10px;';
    const subToggleCb = document.createElement('input');
    subToggleCb.type = 'checkbox';
    subToggleCb.checked = subscribing;
    subToggleCb.style.cssText = 'width:16px;height:16px;accent-color:var(--color-green,#2C3E2D);flex-shrink:0;';
    const subToggleText = document.createElement('div');
    const subToggleLine1 = document.createElement('span');
    subToggleLine1.style.cssText = 'font-family:var(--font-sans);font-size:0.86rem;font-weight:600;color:var(--color-green,#2C3E2D);display:block;';
    subToggleLine1.textContent = 'Subscribe & Save — 10% off your first box';
    const subToggleLine2 = document.createElement('span');
    subToggleLine2.style.cssText = 'font-family:var(--font-sans);font-size:0.72rem;color:rgba(44,62,45,0.55);display:block;margin-top:2px;';
    subToggleLine2.textContent = 'Monthly · cancel anytime · subsequent boxes at full price';
    subToggleText.appendChild(subToggleLine1);
    subToggleText.appendChild(subToggleLine2);
    subToggleWrap.appendChild(subToggleCb);
    subToggleWrap.appendChild(subToggleText);

    // Email capture section — shows below toggle when subscribe is checked and email not yet captured
    const emailCaptureDiv = document.createElement('div');
    emailCaptureDiv.id = 'cart-email-capture';
    emailCaptureDiv.style.cssText = 'display:' + (subscribing && !localStorage.getItem('hoto-email-signup') ? 'block' : 'none') + ';padding:12px 14px;background:#fff;border:1px solid rgba(44,62,45,0.12);border-radius:10px;margin-bottom:10px;';
    const ecLabel = document.createElement('p');
    ecLabel.style.cssText = 'font-family:var(--font-sans);font-size:0.8rem;color:var(--color-green,#2C3E2D);margin:0 0 8px;font-weight:600;';
    ecLabel.textContent = '🌿 Enter your email to receive your 10% off code';
    const ecRow = document.createElement('div');
    ecRow.style.cssText = 'display:flex;gap:8px;';
    const ecInput = document.createElement('input');
    ecInput.type = 'email';
    ecInput.placeholder = 'your@email.com';
    ecInput.style.cssText = 'flex:1;padding:8px 10px;border:1px solid rgba(44,62,45,0.2);border-radius:8px;font-family:var(--font-sans);font-size:0.82rem;color:var(--color-green,#2C3E2D);';
    const ecBtn = document.createElement('button');
    ecBtn.type = 'button';
    ecBtn.textContent = 'Claim →';
    ecBtn.style.cssText = 'padding:8px 14px;background:var(--color-green,#2C3E2D);color:#F5F0E8;border:none;border-radius:8px;font-family:var(--font-sans);font-size:0.78rem;font-weight:700;cursor:pointer;white-space:nowrap;';
    const ecMsg = document.createElement('p');
    ecMsg.style.cssText = 'font-family:var(--font-sans);font-size:0.75rem;margin:6px 0 0;display:none;';
    ecBtn.addEventListener('click', async () => {
      const em = ecInput.value.trim();
      if (!em || !em.includes('@')) { ecMsg.style.color='#c0392b'; ecMsg.style.display='block'; ecMsg.textContent='Please enter a valid email.'; return; }
      ecBtn.textContent = '…'; ecBtn.disabled = true;
      try {
        const r = await fetch('/subscribe', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email: em, source: 'cart' }) });
        const d = await r.json();
        localStorage.setItem('hoto-email-signup', em);
        if (d.promoCode) {
          localStorage.setItem('hoto-promo-code', d.promoCode);
          const weeklyTotal = getTotal();
          localStorage.setItem('hoto-promo-amt', String(Math.round(weeklyTotal * 0.10)));
        }
        ecMsg.style.color = '#2a7a2a'; ecMsg.style.display = 'block';
        ecMsg.textContent = d.already ? 'Welcome back! Check your inbox for your code.' : 'Code sent to ' + em + '! Applied below.';
        setTimeout(renderCart, 1200);
      } catch { ecBtn.textContent='Claim →'; ecBtn.disabled=false; }
    });
    ecRow.appendChild(ecInput);
    ecRow.appendChild(ecBtn);
    emailCaptureDiv.appendChild(ecLabel);
    emailCaptureDiv.appendChild(ecRow);
    emailCaptureDiv.appendChild(ecMsg);

    subToggleCb.addEventListener('change', () => {
      setSubscribing(subToggleCb.checked);
      if (!subToggleCb.checked) { localStorage.removeItem('hoto-subscribe'); }
      renderCart();
    });
    footer.appendChild(subToggleWrap);
    footer.appendChild(emailCaptureDiv);
  }

  const workshopOnly = isWorkshopOnlyCart();

  const note = document.createElement('p');
  note.className = 'cart-footer__note';
  const freqNote = (subscribing && adminSub && adminSub.frequency) ? adminSub.frequency.note + ' · cancel anytime' : 'Charged monthly · cancel anytime';
  note.textContent = subscribing ? freqNote : workshopOnly ? 'You\'ll get a confirmation email once payment goes through.' : 'Shipping calculated at checkout';

  const checkoutBtn = document.createElement('button');
  checkoutBtn.className = 'btn btn--dark cart-footer__checkout';
  checkoutBtn.id = 'cart-checkout';
  checkoutBtn.textContent = subscribing ? `Subscribe — ${fmt(monthlyPrice)}/mo` : 'Proceed to Checkout';
  const checkoutHandler = adminSub ? openAdminSubDeliveryModal
                        : subscribing ? openCartDeliveryModal
                        // Workshops aren't tied to a pickup location — skip straight to
                        // the (workshop-aware) contact info step.
                        : workshopOnly ? () => openPickupContactModal('your workshop', contact => checkout('pickup', null, contact))
                        : openOneTimeDeliveryChoice;
  checkoutBtn.addEventListener('click', () => withHenSmokeRequest(checkoutHandler));

  const divider = document.createElement('div');
  divider.className = 'cart-footer__divider';
  const dividerLabel = document.createElement('span');
  dividerLabel.textContent = 'or';
  divider.appendChild(dividerLabel);

  const cryptoBtn = document.createElement('button');
  cryptoBtn.className = 'cart-footer__crypto';
  cryptoBtn.id = 'cart-checkout-crypto';
  cryptoBtn.textContent = '₿  Pay with Bitcoin';
  cryptoBtn.addEventListener('click', checkoutCrypto);

  const clearBtn = document.createElement('button');
  clearBtn.className = 'cart-footer__clear';
  clearBtn.id = 'cart-clear';
  clearBtn.textContent = 'Clear Cart';
  clearBtn.addEventListener('click', openClearCartModal);

  footer.appendChild(promoRow);
  footer.appendChild(promoMsg);
  if (cartTaxCents > 0) {
    const taxRow = document.createElement('p');
    taxRow.style.cssText = 'font-family:var(--font-sans);font-size:0.78rem;color:#888;margin:0 0 6px;display:flex;justify-content:space-between;';
    const taxLbl = document.createElement('span'); taxLbl.textContent = 'Sales Tax (' + cartTaxRatePct + '%)';
    const taxAmt = document.createElement('span'); taxAmt.textContent = fmt(cartTaxCents);
    taxRow.appendChild(taxLbl); taxRow.appendChild(taxAmt);
    footer.appendChild(taxRow);
  }
  footer.appendChild(totalRow);
  footer.appendChild(note);
  footer.appendChild(checkoutBtn);
  footer.appendChild(divider);
  footer.appendChild(cryptoBtn);
  footer.appendChild(clearBtn);

  body.appendChild(itemsWrap);
  body.appendChild(footer);
}

// --- Clear Cart (with a save-the-sale offer) ---

function injectClearCartModal() {
  if (document.getElementById('clear-cart-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'clear-cart-overlay';
  overlay.className = 'sub-prompt-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const box = document.createElement('div');
  box.className = 'sub-prompt';

  const heading = document.createElement('p');
  heading.className = 'sub-prompt__heading';
  heading.textContent = 'Wait — are you sure?';

  const body = document.createElement('p');
  body.className = 'sub-prompt__body';
  body.id = 'clear-cart-body';

  const keepBtn = document.createElement('button');
  keepBtn.className = 'sub-prompt__btn sub-prompt__btn--yes';
  keepBtn.id = 'clear-cart-keep';
  keepBtn.textContent = 'Keep My Cart & Receive Free Gift';

  const confirmBtn = document.createElement('button');
  confirmBtn.className = 'sub-prompt__btn sub-prompt__btn--no';
  confirmBtn.id = 'clear-cart-confirm';
  confirmBtn.textContent = 'No thanks, clear my cart';

  const actions = document.createElement('div');
  actions.className = 'sub-prompt__actions';
  actions.appendChild(keepBtn);
  actions.appendChild(confirmBtn);

  box.appendChild(heading);
  box.appendChild(body);
  box.appendChild(actions);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  addBackdropClose(overlay, () => closeClearCartModal());

  keepBtn.addEventListener('click', () => {
    localStorage.setItem('hoto-free-gift-eligible', 'true');
    closeClearCartModal();
    document.getElementById('cart-checkout')?.click();
  });

  confirmBtn.addEventListener('click', () => {
    saveCart({ items: [] });
    localStorage.removeItem('hoto-promo-code');
    localStorage.removeItem('hoto-promo-amt');
    closeClearCartModal();
    renderCart();
  });
}

function openClearCartModal() {
  const bodyText = document.getElementById('clear-cart-body');
  if (bodyText) {
    bodyText.textContent = "You're so close to having real, local food on your table. Stick around and enjoy a free gift from us.";
  }
  document.getElementById('clear-cart-overlay')?.classList.add('open');
}

function closeClearCartModal() {
  document.getElementById('clear-cart-overlay')?.classList.remove('open');
}

// --- Whole Chicken — weight + processing modal ---

const CHICKEN_PRICE_PER_LB = 700; // $7/lb
const CHICKEN_PROCESSING_PRICE = 1000; // $10
const CHICKEN_WEIGHTS = [
  { lbs: 7,  available: true },
  { lbs: 8,  available: true },
  { lbs: 9,  available: false },
  { lbs: 10, available: false },
];

function injectChickenModal() {
  if (document.getElementById('chicken-modal-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'chicken-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(28,28,28,0.6);z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity 0.3s,visibility 0.3s;';
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;max-width:440px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,0.25);">
      <div style="padding:24px 28px 16px;border-bottom:1px solid rgba(44,62,45,0.08);">
        <p style="font-family:var(--font-sans);font-size:0.65rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);margin:0 0 4px;">Pasture-Raised</p>
        <h2 style="font-family:var(--font-serif);font-size:1.4rem;color:var(--color-green);margin:0;font-weight:400;">Whole Chicken</h2>
      </div>
      <div style="padding:24px 28px;">
        <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 12px;">Choose a Weight</p>
        <div id="chk-weights" style="display:flex;flex-direction:column;gap:8px;margin-bottom:24px;"></div>

        <label style="display:flex;align-items:flex-start;gap:10px;padding:12px 14px;background:var(--color-cream,#F5F0E8);border-radius:10px;cursor:pointer;margin-bottom:20px;">
          <input type="checkbox" id="chk-processing" style="width:16px;height:16px;accent-color:var(--color-rust,#8B4A2F);flex-shrink:0;margin-top:2px;">
          <div>
            <span style="font-family:var(--font-sans);font-size:0.86rem;color:var(--color-green);display:block;">Cut into 10 Premium Cuts <strong style="color:var(--color-rust,#8B4A2F);">+$10</strong></span>
            <span style="font-family:var(--font-sans);font-size:0.72rem;color:rgba(44,62,45,0.5);display:block;margin-top:3px;">2 Breasts · 2 Leg Quarters · 2 Tenders · 2 Drums · 2 Flats</span>
          </div>
        </label>

        <div style="background:var(--color-cream,#F5F0E8);border-radius:10px;padding:14px 16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-green);">Total</span>
          <span id="chk-total" style="font-family:var(--font-serif);font-size:1.3rem;color:var(--color-green);font-weight:400;"></span>
        </div>
        <div style="display:flex;gap:12px;">
          <button id="chk-cancel" style="flex:1;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;border:1.5px solid rgba(44,62,45,0.2);background:transparent;color:rgba(44,62,45,0.6);border-radius:8px;cursor:pointer;">Cancel</button>
          <button id="chk-add" style="flex:2;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;border:none;background:var(--color-green);color:var(--color-cream,#F5F0E8);border-radius:8px;cursor:pointer;">Add to Cart</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  addBackdropClose(overlay, () => closeChickenModal());
  document.getElementById('chk-cancel').onclick = closeChickenModal;

  const weightsEl = document.getElementById('chk-weights');
  CHICKEN_WEIGHTS.forEach((w, i) => {
    const label = document.createElement('label');
    label.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 14px;border:1.5px solid rgba(44,62,45,0.15);border-radius:8px;cursor:' + (w.available ? 'pointer' : 'not-allowed') + ';opacity:' + (w.available ? '1' : '0.45') + ';';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'chk-weight';
    radio.value = String(w.lbs);
    radio.disabled = !w.available;
    radio.checked = w.available && !CHICKEN_WEIGHTS.slice(0, i).some(x => x.available);
    radio.style.cssText = 'width:16px;height:16px;accent-color:var(--color-rust,#8B4A2F);';
    radio.addEventListener('change', chkUpdateTotal);
    const text = document.createElement('span');
    text.style.cssText = 'font-family:var(--font-sans);font-size:0.88rem;color:var(--color-green);flex:1;';
    text.textContent = w.lbs + ' lb' + (w.available ? '' : ' — Sold Out');
    const price = document.createElement('span');
    price.style.cssText = 'font-family:var(--font-sans);font-size:0.82rem;color:rgba(44,62,45,0.5);';
    price.textContent = w.available ? '$' + (w.lbs * CHICKEN_PRICE_PER_LB / 100).toFixed(2) : '';
    label.appendChild(radio); label.appendChild(text); label.appendChild(price);
    weightsEl.appendChild(label);
  });

  document.getElementById('chk-processing').addEventListener('change', chkUpdateTotal);

  document.getElementById('chk-add').onclick = () => {
    const lbs = parseInt(document.querySelector('input[name="chk-weight"]:checked')?.value || '7', 10);
    const processing = document.getElementById('chk-processing').checked;
    const priceCents = lbs * CHICKEN_PRICE_PER_LB + (processing ? CHICKEN_PROCESSING_PRICE : 0);
    const name = 'Whole Chicken — ' + lbs + ' lb' + (processing ? ' (Cut into 10 Premium Cuts)' : '');

    const cart = getCart();
    cart.items = cart.items.filter(i => i.id !== 'whole-chicken');
    cart.items.unshift({ id: 'whole-chicken', qty: 1, price: priceCents, name });
    saveCart(cart);

    closeChickenModal();
    renderCart();
    openCart();
  };
}

function chkUpdateTotal() {
  const lbs = parseInt(document.querySelector('input[name="chk-weight"]:checked')?.value || '7', 10);
  const processing = document.getElementById('chk-processing')?.checked;
  const total = lbs * CHICKEN_PRICE_PER_LB + (processing ? CHICKEN_PROCESSING_PRICE : 0);
  const el = document.getElementById('chk-total');
  if (el) el.textContent = fmt(total);
}

function openChickenModal() {
  if (!document.getElementById('chicken-modal-overlay')) injectChickenModal();
  chkUpdateTotal();
  const overlay = document.getElementById('chicken-modal-overlay');
  overlay.style.visibility = 'visible';
  overlay.style.pointerEvents = 'all';
  requestAnimationFrame(() => { overlay.style.opacity = '1'; });
}

function closeChickenModal() {
  const overlay = document.getElementById('chicken-modal-overlay');
  if (!overlay) return;
  overlay.style.opacity = '0';
  setTimeout(() => { overlay.style.visibility = 'hidden'; overlay.style.pointerEvents = 'none'; }, 300);
}

// --- Real Cream Butter — size + salt type modal ---

const BUTTER_SIZES = [
  { id: 'half', label: '½ lb', price: 1700 },
  { id: 'full', label: '1 lb',  price: 2499 },
];
const BUTTER_TYPES = ['Sea Salt', 'Unsalted', 'Rosemary (+$4)'];
const BUTTER_ROSEMARY_UPCHARGE = 400; // $4
// ½ lb salted (Sea Salt) is $18; ½ lb unsalted stays $17
const BUTTER_SALTED_HALF_UPCHARGE = 100; // $1

function butterPrice(sizeId, type) {
  const size = BUTTER_SIZES.find(s => s.id === sizeId) || BUTTER_SIZES[0];
  let cents = size.price;
  if (type.startsWith('Rosemary')) cents += BUTTER_ROSEMARY_UPCHARGE;
  if (size.id === 'half' && type === 'Sea Salt') cents += BUTTER_SALTED_HALF_UPCHARGE;
  return cents;
}

function injectButterModal() {
  if (document.getElementById('butter-modal-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'butter-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(28,28,28,0.6);z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity 0.3s,visibility 0.3s;';
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;max-width:440px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,0.25);">
      <div style="padding:24px 28px 16px;border-bottom:1px solid rgba(44,62,45,0.08);">
        <p style="font-family:var(--font-sans);font-size:0.65rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);margin:0 0 4px;">Dairy</p>
        <h2 style="font-family:var(--font-serif);font-size:1.4rem;color:var(--color-green);margin:0;font-weight:400;">Real Cream Butter</h2>
      </div>
      <div style="padding:24px 28px;">
        <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 12px;">Choose a Size</p>
        <div id="but-sizes" style="display:flex;flex-direction:column;gap:8px;margin-bottom:24px;"></div>

        <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 12px;">Choose a Type</p>
        <select id="but-type" style="width:100%;padding:10px 12px;font-family:var(--font-sans);font-size:0.88rem;color:var(--color-green);border:1.5px solid rgba(44,62,45,0.15);border-radius:8px;background:#fff;cursor:pointer;margin-bottom:24px;"></select>

        <div style="background:var(--color-cream,#F5F0E8);border-radius:10px;padding:14px 16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-green);">Total</span>
          <span id="but-total" style="font-family:var(--font-serif);font-size:1.3rem;color:var(--color-green);font-weight:400;"></span>
        </div>
        <div style="display:flex;gap:12px;">
          <button id="but-cancel" style="flex:1;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;border:1.5px solid rgba(44,62,45,0.2);background:transparent;color:rgba(44,62,45,0.6);border-radius:8px;cursor:pointer;">Cancel</button>
          <button id="but-add" style="flex:2;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;border:none;background:var(--color-green);color:var(--color-cream,#F5F0E8);border-radius:8px;cursor:pointer;">Add to Cart</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  addBackdropClose(overlay, () => closeButterModal());
  document.getElementById('but-cancel').onclick = closeButterModal;

  const sizesEl = document.getElementById('but-sizes');
  BUTTER_SIZES.forEach((s, i) => {
    const label = document.createElement('label');
    label.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 14px;border:1.5px solid rgba(44,62,45,0.15);border-radius:8px;cursor:pointer;';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'but-size';
    radio.value = s.id;
    radio.checked = i === 0;
    radio.style.cssText = 'width:16px;height:16px;accent-color:var(--color-rust,#8B4A2F);';
    radio.addEventListener('change', butUpdateTotal);
    const text = document.createElement('span');
    text.style.cssText = 'font-family:var(--font-sans);font-size:0.88rem;color:var(--color-green);flex:1;';
    text.textContent = s.label;
    const price = document.createElement('span');
    price.style.cssText = 'font-family:var(--font-sans);font-size:0.82rem;color:rgba(44,62,45,0.5);';
    price.dataset.butSize = s.id;
    price.textContent = fmt(s.price);
    label.appendChild(radio); label.appendChild(text); label.appendChild(price);
    sizesEl.appendChild(label);
  });

  const typeSel = document.getElementById('but-type');
  BUTTER_TYPES.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    typeSel.appendChild(opt);
  });
  typeSel.addEventListener('change', butUpdateTotal);

  document.getElementById('but-add').onclick = () => {
    const sizeId = document.querySelector('input[name="but-size"]:checked')?.value || 'half';
    const size = BUTTER_SIZES.find(s => s.id === sizeId) || BUTTER_SIZES[0];
    const type = document.getElementById('but-type').value;
    const rosemary = type.startsWith('Rosemary');
    const priceCents = butterPrice(size.id, type);
    const typeLabel = rosemary ? 'Rosemary' : type;
    const name = 'Real Cream Butter — ' + size.label + ', ' + typeLabel;

    const cart = getCart();
    cart.items = cart.items.filter(i => i.id !== 'cultured-butter');
    cart.items.unshift({ id: 'cultured-butter', qty: 1, price: priceCents, name });
    saveCart(cart);

    closeButterModal();
    renderCart();
    openCart();
  };
}

function butUpdateTotal() {
  const sizeId = document.querySelector('input[name="but-size"]:checked')?.value || 'half';
  const size = BUTTER_SIZES.find(s => s.id === sizeId) || BUTTER_SIZES[0];
  const type = document.getElementById('but-type')?.value || '';
  const total = butterPrice(size.id, type);
  // Each size row shows its price for the type currently chosen
  document.querySelectorAll('[data-but-size]').forEach(el => { el.textContent = fmt(butterPrice(el.dataset.butSize, type)); });
  const el = document.getElementById('but-total');
  if (el) el.textContent = fmt(total);
}

function openButterModal() {
  if (!document.getElementById('butter-modal-overlay')) injectButterModal();
  butUpdateTotal();
  const overlay = document.getElementById('butter-modal-overlay');
  overlay.style.visibility = 'visible';
  overlay.style.pointerEvents = 'all';
  requestAnimationFrame(() => { overlay.style.opacity = '1'; });
}

function closeButterModal() {
  const overlay = document.getElementById('butter-modal-overlay');
  if (!overlay) return;
  overlay.style.opacity = '0';
  setTimeout(() => { overlay.style.visibility = 'hidden'; overlay.style.pointerEvents = 'none'; }, 300);
}

// --- Seasonal Preserves — flavor modal ---
// PRESERVES_FLAVORS is declared further down this file (with the box-customizer
// data); by the time a shopper can actually open this modal, the whole script
// has already run, so the later declaration is already in scope here.

function injectPreservesModal() {
  if (document.getElementById('preserves-modal-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'preserves-modal-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(28,28,28,0.6);z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity 0.3s,visibility 0.3s;';
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:20px;max-width:440px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,0.25);">
      <div style="padding:24px 28px 16px;border-bottom:1px solid rgba(44,62,45,0.08);">
        <p style="font-family:var(--font-sans);font-size:0.65rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);margin:0 0 4px;">Farmhouse Staple</p>
        <h2 style="font-family:var(--font-serif);font-size:1.4rem;color:var(--color-green);margin:0;font-weight:400;">Seasonal Preserves</h2>
      </div>
      <div style="padding:24px 28px;">
        <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 12px;">Choose a Flavor</p>
        <div id="psv-flavors" style="display:flex;flex-direction:column;gap:8px;margin-bottom:24px;"></div>

        <div style="background:var(--color-cream,#F5F0E8);border-radius:10px;padding:14px 16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-green);">Total</span>
          <span id="psv-total" style="font-family:var(--font-serif);font-size:1.3rem;color:var(--color-green);font-weight:400;"></span>
        </div>
        <div style="display:flex;gap:12px;">
          <button id="psv-cancel" style="flex:1;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;border:1.5px solid rgba(44,62,45,0.2);background:transparent;color:rgba(44,62,45,0.6);border-radius:8px;cursor:pointer;">Cancel</button>
          <button id="psv-add" style="flex:2;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;border:none;background:var(--color-green);color:var(--color-cream,#F5F0E8);border-radius:8px;cursor:pointer;">Add to Cart</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  addBackdropClose(overlay, () => closePreservesModal());
  document.getElementById('psv-cancel').onclick = closePreservesModal;

  const flavorsEl = document.getElementById('psv-flavors');
  PRESERVES_FLAVORS.forEach((f, i) => {
    const available = f.available !== false;
    const label = document.createElement('label');
    label.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 14px;border:1.5px solid rgba(44,62,45,0.15);border-radius:8px;cursor:' + (available ? 'pointer' : 'not-allowed') + ';opacity:' + (available ? '1' : '0.45') + ';';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'psv-flavor';
    radio.value = String(i);
    radio.disabled = !available;
    radio.checked = available && !PRESERVES_FLAVORS.slice(0, i).some(x => x.available !== false);
    radio.style.cssText = 'width:16px;height:16px;accent-color:var(--color-rust,#8B4A2F);';
    radio.addEventListener('change', psvUpdateTotal);
    const text = document.createElement('span');
    text.style.cssText = 'font-family:var(--font-sans);font-size:0.88rem;color:var(--color-green);flex:1;';
    text.textContent = f.name + (available ? '' : ' — Sold Out');
    const price = document.createElement('span');
    price.style.cssText = 'font-family:var(--font-sans);font-size:0.82rem;color:rgba(44,62,45,0.5);';
    price.textContent = available ? fmt(f.price) : '';
    label.appendChild(radio); label.appendChild(text); label.appendChild(price);
    flavorsEl.appendChild(label);
  });

  document.getElementById('psv-add').onclick = () => {
    const idx = parseInt(document.querySelector('input[name="psv-flavor"]:checked')?.value ?? '-1', 10);
    const flavor = PRESERVES_FLAVORS[idx];
    if (!flavor) return;
    const name = 'Seasonal Preserves — ' + flavor.name;

    const cart = getCart();
    cart.items = cart.items.filter(i => i.id !== 'seasonal-preserves');
    cart.items.unshift({ id: 'seasonal-preserves', qty: 1, price: flavor.price, name });
    saveCart(cart);

    closePreservesModal();
    renderCart();
    openCart();
  };
}

function psvUpdateTotal() {
  const idx = parseInt(document.querySelector('input[name="psv-flavor"]:checked')?.value ?? '-1', 10);
  const flavor = PRESERVES_FLAVORS[idx];
  const el = document.getElementById('psv-total');
  if (el) el.textContent = flavor ? fmt(flavor.price) : '—';
}

function openPreservesModal() {
  if (!document.getElementById('preserves-modal-overlay')) injectPreservesModal();
  psvUpdateTotal();
  const overlay = document.getElementById('preserves-modal-overlay');
  overlay.style.visibility = 'visible';
  overlay.style.pointerEvents = 'all';
  requestAnimationFrame(() => { overlay.style.opacity = '1'; });
}

function closePreservesModal() {
  const overlay = document.getElementById('preserves-modal-overlay');
  if (!overlay) return;
  overlay.style.opacity = '0';
  setTimeout(() => { overlay.style.visibility = 'hidden'; overlay.style.pointerEvents = 'none'; }, 300);
}

// --- Open / Close ---

function openCart() {
  document.getElementById('cart-drawer')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}


// --- Shipping Calculator Modal ---

let _shipCalcRate = null;

// ---- Address Confirmation Modal ----

function injectAddressConfirmModal() {
  if (document.getElementById('addr-confirm-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'addr-confirm-overlay';
  overlay.className = 'sub-prompt-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const box = document.createElement('div');
  box.className = 'sub-prompt addr-confirm-modal';

  const heading = document.createElement('p');
  heading.className = 'sub-prompt__heading';
  heading.textContent = 'Confirm Your Address';

  const subtitle = document.createElement('p');
  subtitle.className = 'addr-confirm-subtitle';
  subtitle.textContent = 'USPS returned a standardized version. Select which to use:';

  const cols = document.createElement('div');
  cols.className = 'addr-confirm-cols';
  cols.id = 'addr-confirm-cols';

  const cancelLink = document.createElement('button');
  cancelLink.className = 'addr-confirm-cancel';
  cancelLink.textContent = 'Cancel — let me correct it';
  cancelLink.addEventListener('click', () => overlay.classList.remove('open'));

  box.appendChild(heading);
  box.appendChild(subtitle);
  box.appendChild(cols);
  box.appendChild(cancelLink);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  addBackdropClose(overlay, () => overlay.classList.remove('open'));
}

function showAddressConfirmModal(entered, suggested, onSelect) {
  const cols = document.getElementById('addr-confirm-cols');
  cols.textContent = '';

  function makeAddrCol(labelText, addr, btnText, choice) {
    const col = document.createElement('div');
    col.className = 'addr-confirm-col';

    const lbl = document.createElement('div');
    lbl.className = 'addr-confirm-col-label';
    lbl.textContent = labelText;

    const zip = addr.zip + (addr.zip4 ? '-' + addr.zip4 : '');
    const text = document.createElement('div');
    text.className = 'addr-confirm-col-text';
    text.appendChild(document.createTextNode(addr.street));
    text.appendChild(document.createElement('br'));
    text.appendChild(document.createTextNode(addr.city + ', ' + addr.state + ' ' + zip));

    const btn = document.createElement('button');
    btn.className = 'addr-confirm-col-btn';
    btn.textContent = btnText;
    btn.addEventListener('click', () => {
      document.getElementById('addr-confirm-overlay').classList.remove('open');
      onSelect(choice, addr);
    });

    col.appendChild(lbl);
    col.appendChild(text);
    col.appendChild(btn);
    return col;
  }

  cols.appendChild(makeAddrCol('You Entered', entered, 'Use What I Entered', 'entered'));
  cols.appendChild(makeAddrCol('USPS Standardized', suggested, 'Use USPS Version', 'suggested'));

  document.getElementById('addr-confirm-overlay').classList.add('open');
}

function makeField(id, labelText, placeholder, maxLen) {
  const wrap = document.createElement('div');
  wrap.className = 'ship-calc-field';
  const lbl = document.createElement('label');
  lbl.className = 'ship-calc-label';
  lbl.textContent = labelText;
  lbl.htmlFor = id;
  const inp = document.createElement('input');
  inp.type = 'text'; inp.id = id; inp.placeholder = placeholder;
  inp.className = 'ship-calc-input';
  if (maxLen) inp.maxLength = maxLen;
  wrap.appendChild(lbl);
  wrap.appendChild(inp);
  return wrap;
}

function injectShipCalcModal() {
  if (document.getElementById('ship-calc-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'ship-calc-overlay';
  overlay.className = 'sub-prompt-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const box = document.createElement('div');
  box.className = 'sub-prompt ship-calc-modal';

  const heading = document.createElement('p');
  heading.className = 'sub-prompt__heading';
  heading.textContent = 'Calculate Shipping';

  const form = document.createElement('div');
  form.className = 'ship-calc-form';
  form.appendChild(makeField('sc-name',   'Full Name',      'Jane Smith'));
  form.appendChild(makeField('sc-street', 'Street Address', '123 Main St'));
  // City on its own row (full width)
  form.appendChild(makeField('sc-city',   'City',           'Austin'));

  // State / ZIP / ZIP+4 on one row
  const zipRow = document.createElement('div');
  zipRow.className = 'ship-calc-row';

  const stateF = makeField('sc-state', 'State', 'TX', 2);
  const zipF   = makeField('sc-zip',   'ZIP',   '78701', 5);

  // ZIP+4 field (optional 4-digit extension)
  const zip4F = document.createElement('div');
  zip4F.className = 'ship-calc-field';
  const zip4Lbl = document.createElement('label');
  zip4Lbl.className = 'ship-calc-label';
  zip4Lbl.htmlFor = 'sc-zip4';
  zip4Lbl.textContent = 'ZIP+4';
  const zip4Row = document.createElement('div');
  zip4Row.className = 'ship-calc-zip4-row';
  const zip4Dash = document.createElement('span');
  zip4Dash.className = 'ship-calc-zip4-dash';
  zip4Dash.textContent = '-';
  const zip4Inp = document.createElement('input');
  zip4Inp.type = 'text'; zip4Inp.id = 'sc-zip4'; zip4Inp.placeholder = '0000';
  zip4Inp.className = 'ship-calc-input'; zip4Inp.maxLength = 4;
  zip4Row.appendChild(zip4Dash);
  zip4Row.appendChild(zip4Inp);
  zip4F.appendChild(zip4Lbl);
  zip4F.appendChild(zip4Row);

  stateF.style.flex = '0 0 70px';
  zipF.style.flex   = '0 0 96px';
  zip4F.style.flex  = '0 0 92px';

  zipRow.appendChild(stateF);
  zipRow.appendChild(zipF);
  zipRow.appendChild(zip4F);
  form.appendChild(zipRow);

  const getRatesBtn = document.createElement('button');
  getRatesBtn.className = 'sub-prompt__btn sub-prompt__btn--yes';
  getRatesBtn.id = 'sc-get-rates';
  getRatesBtn.textContent = 'Calculate Shipping Rates';
  getRatesBtn.style.marginTop = '4px';

  const ratesDiv = document.createElement('div');
  ratesDiv.id = 'sc-rates';
  ratesDiv.style.display = 'none';

  const continueBtn = document.createElement('button');
  continueBtn.className = 'ship-calc-continue';
  continueBtn.id = 'sc-continue';
  continueBtn.textContent = 'Continue to Payment →';
  continueBtn.style.display = 'none';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'sub-prompt__btn sub-prompt__btn--no';
  cancelBtn.id = 'sc-cancel';
  cancelBtn.textContent = 'Cancel';

  box.appendChild(heading);
  box.appendChild(form);
  box.appendChild(getRatesBtn);
  box.appendChild(ratesDiv);
  box.appendChild(continueBtn);
  box.appendChild(cancelBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  // Autocomplete hints for browser autofill
  document.getElementById('sc-name').setAttribute('autocomplete', 'name');
  document.getElementById('sc-street').setAttribute('autocomplete', 'shipping street-address');
  document.getElementById('sc-city').setAttribute('autocomplete', 'shipping address-level2');
  document.getElementById('sc-state').setAttribute('autocomplete', 'shipping address-level1');
  document.getElementById('sc-zip').setAttribute('autocomplete', 'shipping postal-code');

  // ── ZIP input: as soon as 5 digits are typed, fetch city + state from Zippopotam.us
  document.getElementById('sc-zip').addEventListener('input', async function() {
    const zip = this.value.trim();
    if (!/^\d{5}$/.test(zip)) return;
    const cityEl  = document.getElementById('sc-city');
    const stateEl = document.getElementById('sc-state');
    if (cityEl.value.trim() && stateEl.value.trim()) return; // already filled
    try {
      const res = await fetch('/api/zip-lookup?zip=' + zip);
      if (!res.ok) return;
      const data = await res.json();
      if (data.city  && !cityEl.value.trim())  cityEl.value  = data.city;
      if (data.state && !stateEl.value.trim()) stateEl.value = data.state;
    } catch { /* silent */ }
  });

  // ── City blur: best-effort state guess via Nominatim (state only — zip unreliable from city name)
  document.getElementById('sc-city').addEventListener('blur', async function() {
    const city = this.value.trim();
    if (!city) return;
    const stateEl = document.getElementById('sc-state');
    if (stateEl.value.trim()) return; // already have state
    try {
      const street = document.getElementById('sc-street').value.trim();
      const params = new URLSearchParams({ city });
      if (street) params.set('street', street);
      const res = await fetch('/api/geocode?' + params);
      if (!res.ok) return;
      const data = await res.json();
      if (data.state && !stateEl.value.trim()) stateEl.value = data.state;
    } catch { /* silent */ }
  });

  // ── ZIP blur: verify full address via EasyPost → fill ZIP+4, show comparison modal if address differs
  document.getElementById('sc-zip').addEventListener('blur', async function() {
    const zip = this.value.trim();
    if (!/^\d{5}$/.test(zip)) return;
    const name   = document.getElementById('sc-name').value.trim();
    const street = document.getElementById('sc-street').value.trim();
    const city   = document.getElementById('sc-city').value.trim();
    const state  = document.getElementById('sc-state').value.trim();
    if (!street || !city || !state) return;
    try {
      const res = await fetch('/api/verify-address', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, street1: street, city, state, zip }),
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data.success || !data.standardized) return;
      const std = data.standardized;
      // Always fill ZIP+4
      if (std.zip4) document.getElementById('sc-zip4').value = std.zip4;
      // Show comparison modal only if the standardized address differs from what was entered
      const differs =
        std.street1.toUpperCase() !== street.toUpperCase() ||
        std.city.toUpperCase()    !== city.toUpperCase()   ||
        std.state.toUpperCase()   !== state.toUpperCase()  ||
        std.zip                   !== zip;
      if (differs) {
        showAddressConfirmModal(
          { street, city, state, zip, zip4: '' },
          { street: std.street1, city: std.city, state: std.state, zip: std.zip, zip4: std.zip4 || '' },
          (choice, addr) => {
            if (choice === 'suggested') {
              document.getElementById('sc-street').value = addr.street;
              document.getElementById('sc-city').value   = addr.city;
              document.getElementById('sc-state').value  = addr.state;
              document.getElementById('sc-zip').value    = addr.zip;
              document.getElementById('sc-zip4').value   = addr.zip4 || '';
            }
          }
        );
      }
    } catch { /* silent — not critical */ }
  });

  addBackdropClose(overlay, () => closeShipCalcModal());
  cancelBtn.addEventListener('click', closeShipCalcModal);
  getRatesBtn.addEventListener('click', fetchShippingRates);
  continueBtn.addEventListener('click', checkoutWithShipping);
}

function openShipCalcModal(opts) {
  if (!opts?.preserveRates) {
    _shipCalcRate = null;
    const ratesDiv = document.getElementById('sc-rates');
    if (ratesDiv) { ratesDiv.style.display = 'none'; ratesDiv.textContent = ''; }
    const cont = document.getElementById('sc-continue');
    if (cont) cont.style.display = 'none';
  }
  document.getElementById('ship-calc-overlay').classList.add('open');
}

function closeShipCalcModal() {
  document.getElementById('ship-calc-overlay')?.classList.remove('open');
}

async function fetchShippingRates() {
  const name   = document.getElementById('sc-name').value.trim();
  const street = document.getElementById('sc-street').value.trim();
  const city   = document.getElementById('sc-city').value.trim();
  const state  = document.getElementById('sc-state').value.trim().toUpperCase();
  const zip    = document.getElementById('sc-zip').value.trim();
  if (!name || !street || !city || !state || !zip) {
    alert('Please fill in all address fields.'); return;
  }

  const totalWeight = calcCartWeight();
  const box = getBoxDims(totalWeight);
  const btn = document.getElementById('sc-get-rates');
  btn.textContent = 'Calculating…'; btn.disabled = true;
  _shipCalcRate = null;
  const cont = document.getElementById('sc-continue');
  cont.style.display = 'none';

  try {
    const res = await fetch('/api/shipping-rates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: { name, street1: street, city, state, zip }, weight_lbs: totalWeight, ...box }),
    });
    const data = await res.json();
    if (!res.ok) { alert(data.error || 'Could not get rates'); return; }
    renderCalcRates(data.rates);
  } catch { alert('Connection error. Please try again.'); }
  finally { btn.textContent = 'Recalculate Rates'; btn.disabled = false; }
}

function renderCalcRates(rates) {
  const div = document.getElementById('sc-rates');
  div.textContent = '';

  if (!rates.length) {
    const p = document.createElement('p');
    p.style.cssText = 'color:#888;font-size:0.85rem;margin:12px 0;';
    p.textContent = 'No rates available for this address.';
    div.appendChild(p);
    div.style.display = '';
    return;
  }

  const hdr = document.createElement('p');
  hdr.className = 'ship-rates-label';
  hdr.textContent = 'Select a shipping option:';
  div.appendChild(hdr);

  rates.forEach(r => {
    const card = document.createElement('button');
    card.className = 'ship-rate-option';
    card.dataset.rateId = r.id;

    const info = document.createElement('span');
    info.className = 'ship-rate-option__info';
    const name = document.createElement('strong');
    name.textContent = r.carrier + ' ' + r.service;
    const days = document.createElement('span');
    days.style.cssText = 'color:#27ae60;font-size:0.78rem;margin-top:2px;';
    days.textContent = r.delivery_days ? r.delivery_days + ' day' + (r.delivery_days !== 1 ? 's' : '') : '';
    info.appendChild(name);
    info.appendChild(days);

    const price = document.createElement('span');
    price.className = 'ship-rate-option__price';
    price.textContent = '$' + parseFloat(r.rate).toFixed(2);

    card.appendChild(info);
    card.appendChild(price);

    card.addEventListener('click', () => {
      document.querySelectorAll('.ship-rate-option').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      _shipCalcRate = { id: r.id, rate: r.rate, carrier: r.carrier, service: r.service };
      const cont = document.getElementById('sc-continue');
      if (cont) { cont.style.display = 'block'; cont.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    });

    div.appendChild(card);
  });

  div.style.display = '';
}

function checkoutWithShipping() {
  if (!_shipCalcRate) return;
  closeShipCalcModal();
  openOrderDetailsModal();
}

// --- Order Details Modal (billing address + gift options) ---

function injectOrderDetailsModal() {
  if (document.getElementById('order-details-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'order-details-overlay';
  overlay.className = 'sub-prompt-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const box = document.createElement('div');
  box.className = 'sub-prompt order-details-modal';

  const heading = document.createElement('p');
  heading.className = 'sub-prompt__heading';
  heading.textContent = 'Complete Your Order';

  // ── Billing Address ──────────────────────────────────────────
  const billSection = document.createElement('div');
  billSection.className = 'order-section';

  const billTitle = document.createElement('p');
  billTitle.className = 'order-section__title';
  billTitle.textContent = 'Billing Address';

  const sameLabel = document.createElement('label');
  sameLabel.className = 'order-same-ship';
  sameLabel.htmlFor = 'od-same-ship';

  const sameCheck = document.createElement('input');
  sameCheck.type = 'checkbox';
  sameCheck.id = 'od-same-ship';
  sameCheck.checked = true;

  const sameBox = document.createElement('span');
  sameBox.className = 'order-same-ship__box';

  const sameText = document.createElement('span');
  sameText.textContent = 'Same as shipping address';

  sameLabel.appendChild(sameCheck);
  sameLabel.appendChild(sameBox);
  sameLabel.appendChild(sameText);

  const billFields = document.createElement('div');
  billFields.className = 'order-bill-fields';
  billFields.id = 'od-bill-fields';
  billFields.style.display = 'none';
  billFields.appendChild(makeField('od-bill-name',   'Full Name',      'Jane Smith'));
  billFields.appendChild(makeField('od-bill-street', 'Street Address', '123 Main St'));
  const bCityRow = document.createElement('div');
  bCityRow.className = 'ship-calc-row';
  const bCityF  = makeField('od-bill-city',  'City',  'Austin');
  const bStateF = makeField('od-bill-state', 'State', 'TX', 2);
  const bZipF   = makeField('od-bill-zip',   'ZIP',   '78701', 5);
  bStateF.style.flex = '0 0 70px';
  bZipF.style.flex   = '0 0 96px';
  bCityRow.appendChild(bCityF);
  bCityRow.appendChild(bStateF);
  bCityRow.appendChild(bZipF);
  billFields.appendChild(bCityRow);

  sameCheck.addEventListener('change', () => {
    billFields.style.display = sameCheck.checked ? 'none' : 'flex';
  });

  billSection.appendChild(billTitle);
  billSection.appendChild(sameLabel);
  billSection.appendChild(billFields);

  // ── Gift Options ────────────────────────────────────────────
  const giftSection = document.createElement('div');
  giftSection.className = 'order-section';

  const giftTitle = document.createElement('p');
  giftTitle.className = 'order-section__title';
  giftTitle.textContent = 'Is This a Gift?';

  const giftToggle = document.createElement('div');
  giftToggle.className = 'gift-toggle';

  const giftNo = document.createElement('button');
  giftNo.type = 'button';
  giftNo.className = 'gift-toggle__btn gift-toggle__btn--active';
  giftNo.id = 'od-gift-no';
  giftNo.textContent = 'No';

  const giftYes = document.createElement('button');
  giftYes.type = 'button';
  giftYes.className = 'gift-toggle__btn';
  giftYes.id = 'od-gift-yes';
  giftYes.textContent = 'Yes — it\'s a gift!';

  giftToggle.appendChild(giftNo);
  giftToggle.appendChild(giftYes);

  const giftDetails = document.createElement('div');
  giftDetails.className = 'gift-details';
  giftDetails.id = 'od-gift-details';
  giftDetails.style.display = 'none';

  // Occasion select
  const occWrap = document.createElement('div');
  occWrap.className = 'ship-calc-field';
  const occLbl = document.createElement('label');
  occLbl.className = 'ship-calc-label';
  occLbl.htmlFor = 'od-occasion';
  occLbl.textContent = 'Occasion';
  const occSel = document.createElement('select');
  occSel.id = 'od-occasion';
  occSel.className = 'ship-calc-input gift-occasion-select';
  [
    ['', '— Select an occasion —'],
    ['birthday',     'Birthday'],
    ['anniversary',  'Anniversary'],
    ['thank-you',    'Thank You'],
    ['get-well',     'Get Well'],
    ['holiday',      'Holiday'],
    ['wedding',      'Wedding'],
    ['baby-shower',  'Baby Shower'],
    ['graduation',   'Graduation'],
    ['just-because', 'Just Because'],
    ['other',        'Other'],
  ].forEach(([val, label]) => {
    const opt = document.createElement('option');
    opt.value = val;
    opt.textContent = label;
    occSel.appendChild(opt);
  });
  occWrap.appendChild(occLbl);
  occWrap.appendChild(occSel);

  // Gift message
  const msgWrap = document.createElement('div');
  msgWrap.className = 'ship-calc-field';
  const msgLbl = document.createElement('label');
  msgLbl.className = 'ship-calc-label';
  msgLbl.htmlFor = 'od-gift-msg';
  msgLbl.textContent = 'Gift Message (optional)';
  const msgArea = document.createElement('textarea');
  msgArea.id = 'od-gift-msg';
  msgArea.className = 'ship-calc-input gift-message-area';
  msgArea.placeholder = 'Write a personal message to include in the package…';
  msgArea.maxLength = 250;
  msgArea.rows = 3;
  const msgCount = document.createElement('p');
  msgCount.className = 'gift-msg-count';
  msgCount.id = 'od-msg-count';
  msgCount.textContent = '0 / 250';
  msgArea.addEventListener('input', () => { msgCount.textContent = msgArea.value.length + ' / 250'; });
  msgWrap.appendChild(msgLbl);
  msgWrap.appendChild(msgArea);
  msgWrap.appendChild(msgCount);

  giftDetails.appendChild(occWrap);
  giftDetails.appendChild(msgWrap);

  giftNo.addEventListener('click', () => {
    giftNo.classList.add('gift-toggle__btn--active');
    giftYes.classList.remove('gift-toggle__btn--active');
    giftDetails.style.display = 'none';
  });
  giftYes.addEventListener('click', () => {
    giftYes.classList.add('gift-toggle__btn--active');
    giftNo.classList.remove('gift-toggle__btn--active');
    giftDetails.style.display = 'flex';
  });

  giftSection.appendChild(giftTitle);
  giftSection.appendChild(giftToggle);
  giftSection.appendChild(giftDetails);

  // ── Action buttons ─────────────────────────────────────────
  const proceedBtn = document.createElement('button');
  proceedBtn.className = 'sub-prompt__btn sub-prompt__btn--yes';
  proceedBtn.id = 'od-proceed';
  proceedBtn.textContent = 'Proceed to Payment →';

  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'sub-prompt__btn sub-prompt__btn--no';
  backBtn.textContent = '← Back to Shipping';
  backBtn.addEventListener('click', () => {
    overlay.classList.remove('open');
    openShipCalcModal({ preserveRates: true });
  });

  box.appendChild(heading);
  box.appendChild(billSection);
  box.appendChild(giftSection);
  box.appendChild(proceedBtn);
  box.appendChild(backBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  proceedBtn.addEventListener('click', submitOrderWithDetails);
}

function openOrderDetailsModal() {
  document.getElementById('order-details-overlay').classList.add('open');
}

async function submitOrderWithDetails() {
  if (!_shipCalcRate) return;
  const btn = document.getElementById('od-proceed');
  btn.textContent = 'Redirecting…'; btn.disabled = true;

  // Billing address
  const sameAsShip = document.getElementById('od-same-ship').checked;
  let billing = null;
  if (!sameAsShip) {
    billing = {
      name:   document.getElementById('od-bill-name').value.trim(),
      street: document.getElementById('od-bill-street').value.trim(),
      city:   document.getElementById('od-bill-city').value.trim(),
      state:  document.getElementById('od-bill-state').value.trim(),
      zip:    document.getElementById('od-bill-zip').value.trim(),
    };
    if (!billing.name || !billing.street || !billing.city || !billing.state || !billing.zip) {
      alert('Please complete all billing address fields.');
      btn.textContent = 'Proceed to Payment →'; btn.disabled = false;
      return;
    }
  }

  // Gift info
  const isGift = document.getElementById('od-gift-yes').classList.contains('gift-toggle__btn--active');
  let gift = null;
  if (isGift) {
    gift = {
      occasion: document.getElementById('od-occasion').value,
      message:  document.getElementById('od-gift-msg').value.trim(),
    };
  }

  const cart = getCart();
  if (!cart.items.length) return;

  const items = cart.items
    .filter(({ id, name }) => PRODUCTS[id] || name)
    .map(({ id, qty, price, name: storedName, taxable, free, regularPrice }) => {
      const p = PRODUCTS[id];
      const out = { id, name: storedName || (p && p.name) || id, price: free ? 0 : (price ?? (p ? p.price : 0)), quantity: qty, taxable: !!taxable };
      if (!free && regularPrice > out.price) out.regularPrice = regularPrice;
      return out;
    });

  const promoCode = localStorage.getItem('hoto-promo-code') || null;
  const promoAmt  = parseInt(localStorage.getItem('hoto-promo-amt') || '0', 10);
  const taxRatePct = parseFloat(localStorage.getItem('hoto-cart-tax-rate') || '0');
  const freeGiftEligible = localStorage.getItem('hoto-free-gift-eligible') === 'true';
  const shipBody  = { items, shipping: _shipCalcRate, delivery_method: 'ship', billing, gift };
  if (promoCode && promoAmt) { shipBody.promo_code = promoCode; shipBody.promo_discount_cents = promoAmt; }
  if (taxRatePct > 0) shipBody.tax_rate_pct = taxRatePct;
  if (freeGiftEligible) shipBody.free_gift_eligible = true;
  const shipLinkToken = localStorage.getItem('hoto-cart-link-token');
  if (shipLinkToken) shipBody.cart_link_token = shipLinkToken;

  try {
    const res = await fetch('/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shipBody),
    });
    const data = await res.json();
    if (data.url) {
      localStorage.removeItem('hoto-free-gift-eligible');
      window.location.href = data.url;
    } else if (data.cancelled) {
      btn.textContent = 'Proceed to Payment →'; btn.disabled = false;
      handleCancelledCartLink(shipLinkToken, data.error, data.expired);
    } else {
      alert(data.error || 'Checkout error');
      btn.textContent = 'Proceed to Payment →'; btn.disabled = false;
    }
  } catch {
    alert('Connection error.');
    btn.textContent = 'Proceed to Payment →'; btn.disabled = false;
  }
}

// --- Checkout ---

// Unchecked by default: texting a cart reminder needs the shopper's own yes.
// Keep the wording in step with CART_TEXT_CONSENT in server.js.
function mkTextConsent(id = 'cart-text-consent') {
  // Starts checked only if this shopper already said yes for this same phone number
  const saved = getSavedContact();
  const label = document.createElement('label');
  label.style.cssText = 'display:flex;gap:10px;align-items:flex-start;text-align:left;font-size:0.8rem;line-height:1.45;color:#555;margin:14px 0;cursor:pointer;';
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.id = id;
  box.checked = !!(saved.textOk && saved.phone && saved.textOk === _digits(saved.phone));
  box.style.cssText = 'margin-top:3px;width:18px;height:18px;flex:none;';
  const txt = document.createElement('span');
  txt.textContent = 'Text me a reminder if I leave items in my cart. One text per cart. Message and data rates may apply. Reply STOP to opt out. Not required to order.';
  label.appendChild(box); label.appendChild(txt);
  return { label, box };
}

function mkReminderNote() {
  const p = document.createElement('p');
  p.style.cssText = 'font-size:0.76rem;color:#888;line-height:1.45;margin:0 0 12px;text-align:left;';
  p.textContent = 'If you don\'t finish checking out, we may email you a reminder. You can stop those anytime.';
  return p;
}

// Contact info this shopper gave us before, kept only in their own browser.
// Never look contact info up on the server from a typed email: that would show
// one customer's details to anyone who knows their address.
function getSavedContact() {
  try { return JSON.parse(localStorage.getItem('hoto-pickup-contact') || '{}') || {}; } catch { return {}; }
}
function saveContact(c) {
  localStorage.setItem('hoto-pickup-contact', JSON.stringify({ ...getSavedContact(), ...c }));
}
const _digits = v => String(v || '').replace(/\D/g, '').slice(-10);
const validEmail = v => /^\S+@\S+\.\S+$/.test(v || '');

async function checkout(deliveryMethod, pickupLocation, pickupContact) {
  const cart = getCart();
  if (!cart.items.length) return;

  const btn = document.getElementById('cart-checkout');
  const original = btn.textContent;
  btn.textContent = 'Redirecting…';
  btn.disabled = true;

  const items = cart.items
    .filter(({ id, name }) => PRODUCTS[id] || name)
    .map(({ id, qty, price, name: storedName, taxable, free, regularPrice }) => {
      const p = PRODUCTS[id];
      const out = { id, name: storedName || (p && p.name) || id, price: free ? 0 : (price || (p ? p.price : 0)), quantity: qty, taxable: !!taxable };
      if (!free && regularPrice > out.price) out.regularPrice = regularPrice;
      return out;
    });

  const promoCode = localStorage.getItem('hoto-promo-code') || null;
  const promoAmt  = parseInt(localStorage.getItem('hoto-promo-amt') || '0', 10);
  const taxRatePct = parseFloat(localStorage.getItem('hoto-cart-tax-rate') || '0');
  const freeGiftEligible = localStorage.getItem('hoto-free-gift-eligible') === 'true';
  const cartLinkToken = localStorage.getItem('hoto-cart-link-token') || null;

  // If this is a sampler box delivery (QR flow), override method and inject delivery details
  const samplerDelivery = (() => { try { return JSON.parse(localStorage.getItem('hoto-sampler-delivery') || 'null'); } catch { return null; } })();
  const hasSamplerBox = items.some(i => i.id === 'sampler-box');
  if (hasSamplerBox && samplerDelivery) {
    deliveryMethod = 'delivery';
    pickupContact = {
      address: { street: samplerDelivery.street, city: samplerDelivery.city, state: samplerDelivery.state, zip: samplerDelivery.zip },
      deliveryFeeCents: samplerDelivery.feeCents,
    };
  }

  try {
    const body = { items, delivery_method: deliveryMethod || 'pickup' };
    if (cartLinkToken) body.cart_link_token = cartLinkToken;
    if (pickupLocation)                body.pickup_location    = pickupLocation;
    if (pickupContact)                 body.pickup_contact     = pickupContact;
    if (pickupContact?.address)        body.delivery_address   = pickupContact.address;
    if (pickupContact?.contact)        body.delivery_contact   = pickupContact.contact;
    if (pickupContact?.deliveryFeeCents)  body.delivery_fee_cents    = pickupContact.deliveryFeeCents;
    if (pickupContact?.deliveryPromoCode) body.delivery_promo_code   = pickupContact.deliveryPromoCode;
    if (items.some(i => i.id === 'breakfast-bundle')) {
      try { const g = JSON.parse(localStorage.getItem('hoto-bundle-gift') || 'null'); if (g) body.gift = g; } catch (_) {}
    }
    if (promoCode && promoAmt)            { body.promo_code = promoCode; body.promo_discount_cents = promoAmt; }
    if (taxRatePct > 0)                body.tax_rate_pct = taxRatePct;
    if (freeGiftEligible)              body.free_gift_eligible = true;
    // Attendee name/allergies were collected as extra fields on the same
    // Contact Info step used for regular pickup orders — applied to every
    // workshop line item in the cart (seats are just the cart quantity).
    const workshopItemIds = items.filter(i => (i.id || '').startsWith('workshop-')).map(i => i.id);
    if (workshopItemIds.length && pickupContact) {
      const workshopDetails = {};
      workshopItemIds.forEach(id => {
        workshopDetails[id] = {
          name: pickupContact.name || '', email: pickupContact.email || '',
          phone: pickupContact.phone || '', notes: pickupContact.notes || '', guests: [],
        };
      });
      body.workshop_details = workshopDetails;
    }
    const res = await fetch('/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (data.url) {
      localStorage.setItem('hoto-checkout-delivery', deliveryMethod || 'pickup');
      localStorage.setItem('hoto-checkout-location', pickupLocation || '');
      localStorage.removeItem('hoto-promo-code');
      localStorage.removeItem('hoto-promo-amt');
      localStorage.removeItem('hoto-cart-tax-rate');
      localStorage.removeItem('hoto-free-gift-eligible');
      localStorage.removeItem('hoto-cart-link-token');
      localStorage.removeItem('hoto-sampler-delivery');
      localStorage.removeItem('hoto-workshop-details');
      // Save the cart so we can send a reminder if they don't finish paying.
      // Carts opened from a link are already saved.
    const _rem = deliveryMethod === 'pickup' ? pickupContact : pickupContact?.contact;
      if (!cartLinkToken && _rem && (_rem.phone || _rem.email)) {
        try {
          await fetch('/api/save-pending-cart', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              phone:    _rem.phone || '',
              email:    _rem.email || '',
              smsConsent: !!_rem.smsConsent,
              sessionId: data.sessionId || '',
              items,
              location: pickupLocation || '',
            }),
          });
        } catch {}
      }
      window.location.href = data.url;
    } else if (data.cancelled) {
      btn.textContent = original;
      btn.disabled = false;
      handleCancelledCartLink(cartLinkToken, data.error, data.expired);
      return;
    } else {
      throw new Error(data.error || 'Unknown error');
    }
  } catch (err) {
    btn.textContent = original;
    btn.disabled = false;
    console.error('Checkout error:', err);
    alert('Checkout error: ' + (err.message || 'Please try again.'));
  }
}

// --- Subscription Checkout ---

function applyShipMinimum() {} // shipping disabled — no-op

const DELIVERY_MIN_CENTS = 3500;

function updateDeliveryMinimumState() {
  const btn = document.getElementById('dm-delivery');
  if (!btn) return;
  const note  = btn.querySelector('.delivery-modal__note');
  const total = getTotal();

  // Farm Breakfast Bundle is delivery only — disable pick-up while it's in the cart
  const pickupBtn = document.getElementById('dm-pickup');
  if (pickupBtn) {
    const pickupNote = pickupBtn.querySelector('.delivery-modal__note');
    const hasBreakfast = getCart().items.some(i => i.id === 'breakfast-bundle');
    pickupBtn.disabled = hasBreakfast;
    if (pickupNote) pickupNote.textContent = hasBreakfast
      ? 'Not available — the Farm Breakfast Bundle is delivery only'
      : 'Pick-up details confirmed after checkout';
  }

  // The turkey smoking add-on (Good BBQ Lake Travis) is pick-up only — no delivery
  // when it's in the cart. A plain turkey with no smoking add-on can still be delivered.
  const hasSmokeAddon = getCart().items.some(i => i.id === 'addon-turkey-smoke');
  if (hasSmokeAddon) {
    btn.disabled = true;
    if (note) note.textContent = 'Not available with the turkey smoking add-on — that item is pick-up only';
    return;
  }

  if (total < DELIVERY_MIN_CENTS) {
    btn.disabled = true;
    if (note) note.textContent = 'Requires a $' + (DELIVERY_MIN_CENTS / 100).toFixed(0) + ' minimum order — add ' + fmt(DELIVERY_MIN_CENTS - total) + ' more to qualify';
  } else {
    btn.disabled = false;
    if (note) note.textContent = 'Free delivery for eligible orders · Enter your delivery address';
  }
}

function openCartDeliveryModal() {
  const overlay = document.getElementById('delivery-modal-overlay');
  if (!overlay) return;
  const s1 = document.getElementById('dm-step1'), s2 = document.getElementById('dm-step2');
  if (s1) s1.style.display = 'block';
  if (s2) s2.style.display = 'none';
  overlay.classList.add('open');
  updateDeliveryMinimumState();
  document.getElementById('dm-pickup').onclick   = () => { closeDeliveryModal(); openPickupLocationModal((loc, contact) => checkoutSubscription('pickup', loc, contact)); };
  document.getElementById('dm-delivery').onclick = () => { _openDeliveryStep2((addr, fee, delivPromo) => checkoutSubscription('delivery', null, { address: addr, deliveryFeeCents: fee, deliveryPromoCode: delivPromo })); };
  document.getElementById('dm-cancel').onclick   = closeDeliveryModal;
}

function openAdminSubDeliveryModal() {
  const meta = getAdminSub();
  if (!meta) return openCartDeliveryModal();
  const overlay = document.getElementById('delivery-modal-overlay');
  if (!overlay) return;
  const s1 = document.getElementById('dm-step1'), s2 = document.getElementById('dm-step2'), s3 = document.getElementById('dm-step3');
  if (s1) s1.style.display = 'block';
  if (s2) s2.style.display = 'none';
  if (s3) s3.style.display = 'none';
  overlay.classList.add('open');
  updateDeliveryMinimumState();
  document.getElementById('dm-pickup').onclick = () => {
    closeDeliveryModal();
    openPickupLocationModal(loc => subscribe(meta.token, meta.subName, meta.subPrice, 'pickup', loc, meta.swaps || [], meta.addons || []));
  };
  const _adminSubIsSubscription = new Set(['bread-box', 'harvest-subscription', 'farm-box']).has(meta.token);
  document.getElementById('dm-delivery').onclick = () => {
    _openDeliveryStep2((addr, fee, delivPromo, contact) => {
      if (_adminSubIsSubscription) {
        checkoutSubscription('delivery', null, { address: addr, deliveryFeeCents: fee, deliveryPromoCode: delivPromo });
      } else {
        checkout('delivery', null, { address: addr, deliveryFeeCents: fee, deliveryPromoCode: delivPromo, contact });
      }
    }, !_adminSubIsSubscription);
  };
  document.getElementById('dm-cancel').onclick = closeDeliveryModal;
}

function openOneTimeDeliveryChoice() {
  // Sampler box QR flow — delivery already verified in the modal, skip straight to checkout
  const samplerDelivery = (() => { try { return JSON.parse(localStorage.getItem('hoto-sampler-delivery') || 'null'); } catch { return null; } })();
  const cartItems = getCart().items;
  if (samplerDelivery && cartItems.some(i => i.id === 'sampler-box')) {
    checkout('delivery', null, {
      address: { street: samplerDelivery.street, city: samplerDelivery.city, state: samplerDelivery.state, zip: samplerDelivery.zip },
      deliveryFeeCents: samplerDelivery.feeCents,
    });
    return;
  }

  const overlay = document.getElementById('delivery-modal-overlay');
  if (!overlay) return;
  // Reset to step 1
  const s1 = document.getElementById('dm-step1'), s2 = document.getElementById('dm-step2');
  if (s1) s1.style.display = 'block';
  if (s2) s2.style.display = 'none';
  overlay.classList.add('open');
  updateDeliveryMinimumState();
  document.getElementById('dm-pickup').onclick = () => { closeDeliveryModal(); openPickupLocationModal((loc, contact) => checkout('pickup', loc, contact)); };
  document.getElementById('dm-delivery').onclick = () => { _openDeliveryStep2((addr, fee, delivPromo, contact) => checkout('delivery', null, { address: addr, deliveryFeeCents: fee, deliveryPromoCode: delivPromo, contact }), true); };
  document.getElementById('dm-cancel').onclick = closeDeliveryModal;
}

async function checkoutSubscription(deliveryMethod, pickupLocation, pickupContact) {
  const cart = getCart();
  if (!cart.items.length) return;

  const btn = document.getElementById('cart-checkout');
  btn.textContent = 'Redirecting…';
  btn.disabled = true;

  const items = cart.items
    .filter(({ id, name }) => PRODUCTS[id] || name)
    .map(({ id, qty, price, name: storedName }) => {
      const p = PRODUCTS[id];
      return { name: storedName || (p && p.name) || id, price: price || (p ? p.price : 0), quantity: qty };
    });

  try {
    const body = { items, delivery_method: deliveryMethod || 'ship' };
    if (pickupLocation) body.pickup_location = pickupLocation;
    if (pickupContact)  body.pickup_contact  = pickupContact;
    const cartSubLinkToken = localStorage.getItem('hoto-cart-link-token');
    if (cartSubLinkToken) body.cart_link_token = cartSubLinkToken;
    const res = await fetch('/create-cart-subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (data.url) {
      localStorage.setItem('hoto-checkout-delivery', deliveryMethod || 'ship');
      localStorage.setItem('hoto-checkout-location', pickupLocation || '');
      window.location.href = data.url;
    } else if (data.cancelled) {
      btn.textContent = `Subscribe — ${fmt(getMonthlyTotal())}/mo`;
      btn.disabled = false;
      handleCancelledCartLink(cartSubLinkToken, data.error, data.expired);
    } else {
      throw new Error(data.error || 'Unknown error');
    }
  } catch (err) {
    btn.textContent = `Subscribe — ${fmt(getMonthlyTotal())}/mo`;
    btn.disabled = false;
    console.error('Subscription checkout error:', err);
  }
}

// --- Crypto Checkout ---

async function checkoutCrypto() {
  const cart = getCart();
  if (!cart.items.length) return;

  const btn = document.getElementById('cart-checkout-crypto');
  const original = btn.textContent;
  btn.textContent = 'Redirecting…';
  btn.disabled = true;

  const items = cart.items
    .filter(({ id, name }) => PRODUCTS[id] || name)
    .map(({ id, qty, price, name: storedName }) => {
      const p = PRODUCTS[id];
      return { name: storedName || (p && p.name) || id, price: price ?? (p ? p.price : 0), quantity: qty };
    });

  try {
    const res = await fetch('/create-crypto-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items, cart_link_token: localStorage.getItem('hoto-cart-link-token') || undefined }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    } else if (data.cancelled) {
      btn.textContent = original;
      btn.disabled = false;
      handleCancelledCartLink(localStorage.getItem('hoto-cart-link-token'), data.error, data.expired);
    } else {
      throw new Error(data.error || 'Unknown error');
    }
  } catch (err) {
    btn.textContent = original;
    btn.disabled = false;
    console.error('Crypto checkout error:', err);
  }
}

// --- Subscriber Prompt Modal ---

function injectSubscriberModal() {
  const overlay = document.createElement('div');
  overlay.id = 'sub-prompt-overlay';
  overlay.className = 'sub-prompt-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const box = document.createElement('div');
  box.className = 'sub-prompt';

  const heading = document.createElement('p');
  heading.className = 'sub-prompt__heading';
  heading.textContent = 'Want the subscriber price?';

  const body = document.createElement('p');
  body.className = 'sub-prompt__body';
  body.textContent = 'Join our subscription and save on every order.';

  const prices = document.createElement('div');
  prices.className = 'sub-prompt__prices';
  prices.id = 'sub-prompt-prices';

  const yesBtn = document.createElement('button');
  yesBtn.className = 'sub-prompt__btn sub-prompt__btn--yes';
  yesBtn.id = 'sub-prompt-yes';
  yesBtn.textContent = 'Subscribe & Save';

  const noBtn = document.createElement('button');
  noBtn.className = 'sub-prompt__btn sub-prompt__btn--no';
  noBtn.id = 'sub-prompt-no';
  noBtn.textContent = 'No thanks, add at full price';

  const actions = document.createElement('div');
  actions.className = 'sub-prompt__actions';
  actions.appendChild(yesBtn);
  actions.appendChild(noBtn);

  box.appendChild(heading);
  box.appendChild(body);
  box.appendChild(prices);
  box.appendChild(actions);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  addBackdropClose(overlay, () => closeSubPrompt());
}

function openSubPrompt(productId) {
  const p = PRODUCTS[productId];
  const overlay = document.getElementById('sub-prompt-overlay');
  const prices = document.getElementById('sub-prompt-prices');
  const yesBtn = document.getElementById('sub-prompt-yes');
  const noBtn = document.getElementById('sub-prompt-no');

  prices.textContent = '';
  const reg = document.createElement('span');
  reg.className = 'sub-prompt__regular';
  reg.textContent = `Regular: ${fmt(p.price)}`;
  const sub = document.createElement('span');
  sub.className = 'sub-prompt__subscriber';
  sub.textContent = `Subscribers: ${fmt(p.subPrice)}`;
  prices.appendChild(reg);
  prices.appendChild(sub);

  yesBtn.onclick = () => { addItem(productId, p.subPrice); closeSubPrompt(); };
  noBtn.onclick = () => { addItem(productId, p.price); closeSubPrompt(); };

  overlay.classList.add('open');
}

function closeSubPrompt() {
  document.getElementById('sub-prompt-overlay')?.classList.remove('open');
}

// --- Pickup Location Modal ---

function injectPickupLocationModal() {
  if (document.getElementById('pickup-loc-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'pickup-loc-overlay';
  overlay.className = 'sub-prompt-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const box = document.createElement('div');
  box.className = 'pickup-loc-modal';

  const heading = document.createElement('p');
  heading.className = 'pickup-loc-modal__heading';
  heading.textContent = 'Choose a pick-up location';

  const sub = document.createElement('p');
  sub.className = 'pickup-loc-modal__sub';
  sub.textContent = 'Pick-up details will be sent after your order is placed.';

  const opts = document.createElement('div');
  opts.className = 'pickup-loc-opts';

  const locations = [
    { id: 'pl-lakeway',   icon: '📍', label: 'Lakeway / Bee Cave',  note: 'Central location near Lake Travis', disabled: true },
    { id: 'pl-dripping',  icon: '📍', label: 'Dripping Springs',    note: 'Hill Country pick-up point',        disabled: false },
    { id: 'pl-austin',    icon: '📍', label: 'Austin',              note: 'South Austin area pick-up',         disabled: true },
  ];

  locations.forEach(({ id, icon, label, note, disabled }) => {
    const btn = document.createElement('button');
    btn.className = 'pickup-loc-opt' + (disabled ? ' pickup-loc-opt--disabled' : '');
    btn.id = id;
    if (disabled) btn.disabled = true;

    const iconSpan = document.createElement('span');
    iconSpan.className = 'pickup-loc-opt__icon';
    iconSpan.textContent = icon;

    const textWrap = document.createElement('span');

    const labelSpan = document.createElement('span');
    labelSpan.className = 'pickup-loc-opt__label';
    labelSpan.textContent = label;

    const noteSpan = document.createElement('span');
    noteSpan.className = 'pickup-loc-opt__note';
    noteSpan.textContent = note;

    textWrap.appendChild(labelSpan);
    textWrap.appendChild(noteSpan);
    if (disabled) {
      const comingSoon = document.createElement('span');
      comingSoon.className = 'pickup-loc-opt__coming-soon';
      comingSoon.textContent = '*Location Coming Soon';
      textWrap.appendChild(comingSoon);
    }
    btn.appendChild(iconSpan);
    btn.appendChild(textWrap);
    opts.appendChild(btn);
  });

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'pickup-loc-cancel';
  cancelBtn.id = 'pl-cancel';
  cancelBtn.textContent = 'Cancel';

  box.appendChild(heading);
  box.appendChild(sub);
  box.appendChild(opts);
  box.appendChild(cancelBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  addBackdropClose(overlay, () => closePickupLocationModal());
}

function closePickupLocationModal() {
  document.getElementById('pickup-loc-overlay')?.classList.remove('open');
}

function openPickupContactModal(location, onConfirm) {
  document.getElementById('pickup-contact-overlay')?.remove();

  // Workshops need a name (for the registration record) and allergies, on
  // top of the phone/email already collected here — reusing this one step
  // instead of a second popup so nothing is asked for twice.
  const cartNow = getCart();
  const hasWorkshop = cartNow.items.some(i => (i.id || '').startsWith('workshop-'));
  const workshopOnlyCheckout = hasWorkshop && cartNow.items.every(i => (i.id || '').startsWith('workshop-'));

  const overlay = document.createElement('div');
  overlay.id = 'pickup-contact-overlay';
  overlay.className = 'sub-prompt-overlay';

  const box = document.createElement('div');
  box.className = 'pickup-contact-box';

  function mkLabel(text) {
    const l = document.createElement('p');
    l.className = 'pickup-contact__label';
    l.textContent = text;
    return l;
  }
  function mkInput(type, placeholder, id) {
    const i = document.createElement('input');
    i.type = type; i.placeholder = placeholder;
    if (id) i.id = id;
    i.className = 'pickup-contact__input';
    return i;
  }

  const heading = document.createElement('h2');
  heading.className = 'pickup-contact__heading';
  heading.textContent = 'Your Contact Info';

  const sub = document.createElement('p');
  sub.className = 'pickup-contact__sub';
  sub.textContent = workshopOnlyCheckout
    ? 'So we can confirm your seat and any dietary notes.'
    : hasWorkshop
      ? 'So we can coordinate your ' + location + ' pick-up and confirm your workshop seat.'
      : 'So we can coordinate your ' + location + ' pick-up.';

  // Restore previously entered info (same browser)
  var _saved = {};
  try { _saved = JSON.parse(localStorage.getItem('hoto-pickup-contact') || '{}'); } catch {}

  // Full name + allergies — only asked when a workshop is in the cart
  const nameInput  = mkInput('text', 'Jane Smith', 'pc-name');
  const notesInput = document.createElement('textarea');
  notesInput.id = 'pc-notes';
  notesInput.className = 'pickup-contact__input';
  notesInput.rows = 2;
  notesInput.placeholder = 'List any allergies, or type None';
  if (_saved.name) nameInput.value = _saved.name;

  // Phone
  const phoneInput  = mkInput('tel',   '(555) 000-0000',           'pc-phone');
  // Email
  const emailInput  = mkInput('email', 'you@example.com',           'pc-email');
  // Address fields
  const street1Input = mkInput('text', 'Street Address',            'pc-street1');
  const street2Input = mkInput('text', 'Apt, Suite, Unit (optional)','pc-street2');

  const cityRow = document.createElement('div');
  cityRow.className = 'pickup-contact__city-row';
  const cityInput  = mkInput('text', 'City',  'pc-city');
  const stateInput = mkInput('text', 'State', 'pc-state');
  const zipInput   = mkInput('text', 'ZIP',   'pc-zip');
  stateInput.maxLength = 2;
  zipInput.maxLength = 5;
  zipInput.setAttribute('inputmode', 'numeric');
  cityRow.appendChild(cityInput);
  cityRow.appendChild(stateInput);
  cityRow.appendChild(zipInput);

  // Pre-fill from saved info
  if (_saved.phone)   phoneInput.value   = _saved.phone;
  if (_saved.email)   emailInput.value   = _saved.email;
  if (_saved.street1) street1Input.value = _saved.street1;
  if (_saved.street2) street2Input.value = _saved.street2;
  if (_saved.city)    cityInput.value    = _saved.city;
  if (_saved.state)   stateInput.value   = _saved.state;
  if (_saved.zip)     zipInput.value     = _saved.zip;

  // Auto-fill city/state from ZIP
  zipInput.addEventListener('input', async () => {
    const z = zipInput.value.replace(/\D/g, '');
    if (z.length === 5) {
      try {
        const r = await fetch('/api/zip-lookup?zip=' + z);
        if (r.ok) {
          const d = await r.json();
          if (d.city  && !cityInput.value)  cityInput.value  = d.city;
          if (d.state && !stateInput.value) stateInput.value = d.state;
        }
      } catch {}
    }
  });

  // Comm preference — multi-select, ordered
  const commNote = document.createElement('p');
  commNote.className = 'pickup-contact__sub';
  commNote.style.margin = '4px 0 10px';
  commNote.textContent = 'Select up to 2 in order of preference.';

  const commOpts = document.createElement('div');
  commOpts.className = 'pickup-contact__comm-opts';
  let commSelected = [];

  ['Text', 'Call', 'Email'].forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pickup-contact__comm-btn';
    btn.dataset.value = opt.toLowerCase();

    const badge = document.createElement('span');
    badge.className = 'pickup-contact__comm-badge';
    badge.style.display = 'none';

    const lbl = document.createElement('span');
    lbl.textContent = opt;

    btn.appendChild(badge);
    btn.appendChild(lbl);
    commOpts.appendChild(btn);

    btn.addEventListener('click', () => {
      const val = btn.dataset.value;
      const idx = commSelected.indexOf(val);
      if (idx !== -1) {
        commSelected.splice(idx, 1);
      } else if (commSelected.length < 2) {
        commSelected.push(val);
      } else { return; }

      commOpts.querySelectorAll('.pickup-contact__comm-btn').forEach(b => {
        const i = commSelected.indexOf(b.dataset.value);
        const bg = b.querySelector('.pickup-contact__comm-badge');
        if (i !== -1) {
          b.classList.add('selected');
          bg.textContent = (i + 1) + (i === 0 ? 'st' : 'nd');
          bg.style.display = 'inline-flex';
        } else {
          b.classList.remove('selected');
          bg.textContent = '';
          bg.style.display = 'none';
        }
      });
    });
  });

  // Pre-select saved comm prefs
  if (_saved.commPref) {
    const savedPrefs = _saved.commPref.split(',').filter(Boolean);
    commSelected = savedPrefs.slice(0, 2);
    commOpts.querySelectorAll('.pickup-contact__comm-btn').forEach(b => {
      const i = commSelected.indexOf(b.dataset.value);
      const bg = b.querySelector('.pickup-contact__comm-badge');
      if (i !== -1) {
        b.classList.add('selected');
        bg.textContent = (i + 1) + (i === 0 ? 'st' : 'nd');
        bg.style.display = 'inline-flex';
      }
    });
  }

  const textConsent = mkTextConsent();

  const errMsg = document.createElement('p');
  errMsg.className = 'pickup-contact__error';

  const continueBtn = document.createElement('button');
  continueBtn.className = 'pickup-contact__submit';
  continueBtn.textContent = 'Continue';

  async function verifyAndContinue() {
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const name  = hasWorkshop ? nameInput.value.trim() : '';
    const notes = hasWorkshop ? notesInput.value.trim() : '';

    if (!phone)                { errMsg.textContent = 'Please enter your phone number.'; return; }
    if (!email)                { errMsg.textContent = 'Please enter your email address.'; return; }
    if (hasWorkshop && !name)  { errMsg.textContent = 'Please enter your full name.'; return; }
    if (hasWorkshop && !notes) { errMsg.textContent = 'Please list any allergies, or type None.'; return; }
    if (!validEmail(email))    { errMsg.textContent = 'Please enter a valid email address.'; return; }
    if (_digits(phone).length !== 10) { errMsg.textContent = 'Please enter a 10-digit phone number.'; return; }
    if (!commSelected.length)  { errMsg.textContent = 'Please select at least one contact method.'; return; }
    errMsg.textContent = '';

    overlay.remove();
    var _contact = { phone, email, street1: '', street2: '', city: '', state: '', zip: '', commPref: commSelected.join(','), name, notes };
    _contact.smsConsent = textConsent.box.checked;
    saveContact({ phone, email, commPref: _contact.commPref, textOk: _contact.smsConsent ? _digits(phone) : '', ...(name ? { name } : {}) });
    onConfirm(_contact);
  }

  continueBtn.addEventListener('click', verifyAndContinue);

  box.appendChild(heading);
  box.appendChild(sub);
  if (hasWorkshop) {
    box.appendChild(mkLabel('Full Name'));
    box.appendChild(nameInput);
  }
  box.appendChild(mkLabel('Phone Number'));
  box.appendChild(phoneInput);
  box.appendChild(mkLabel('Email Address'));
  box.appendChild(emailInput);
  box.appendChild(mkLabel('Preferred Contact Methods'));
  box.appendChild(commNote);
  box.appendChild(commOpts);
  if (hasWorkshop) {
    box.appendChild(mkLabel('Any allergies? If none, list None'));
    box.appendChild(notesInput);
  }
  // Repeat customer: show what we have instead of asking again
  if (!hasWorkshop && validEmail(_saved.email) && _digits(_saved.phone).length === 10 && commSelected.length) {
    const asked = [...box.children].slice(2);
    asked.forEach(e => { e.dataset.show = e.style.display; e.style.display = 'none'; });
    const card = document.createElement('div');
    card.id = 'pc-saved';
    card.style.cssText = 'background:var(--color-cream,#F5F0E8);border-radius:8px;padding:12px 14px;margin-bottom:12px;font-size:0.85rem;line-height:1.5;text-align:left;';
    fillSavedNotice(card, [_saved.name, _saved.email, _saved.phone, 'Contact by: ' + commSelected.join(', then ')],
      () => { card.remove(); asked.forEach(e => { e.style.display = e.dataset.show; }); });
    box.appendChild(card);
  }
  box.appendChild(textConsent.label);
  box.appendChild(mkReminderNote());
  box.appendChild(errMsg);
  box.appendChild(continueBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('open'));
  addBackdropClose(overlay, () => overlay.remove());
}

function showAddressChoice(entered, verified, onSelect) {
  const overlay = document.createElement('div');
  overlay.className = 'sub-prompt-overlay';
  overlay.style.zIndex = '10001';

  const box = document.createElement('div');
  box.className = 'pickup-contact-box';

  const h = document.createElement('h2');
  h.className = 'pickup-contact__heading';
  h.textContent = 'Confirm Your Address';

  const sub = document.createElement('p');
  sub.className = 'pickup-contact__sub';
  sub.textContent = 'USPS found a standardized version. Which would you like to use?';

  box.appendChild(h);
  box.appendChild(sub);

  let chosen = 'verified';

  function mkAddrBtn(labelText, addr, value) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'addr-choice-btn' + (value === 'verified' ? ' selected' : '');
    btn.dataset.choice = value;

    const lbl = document.createElement('strong');
    lbl.textContent = labelText;
    const br = document.createElement('br');
    const addrTxt = document.createTextNode(
      [addr.street1, addr.street2, addr.city, addr.state, addr.zip].filter(Boolean).join(', ')
    );
    btn.appendChild(lbl);
    btn.appendChild(br);
    btn.appendChild(addrTxt);
    btn.addEventListener('click', () => {
      chosen = value;
      box.querySelectorAll('.addr-choice-btn').forEach(b =>
        b.classList.toggle('selected', b.dataset.choice === value)
      );
    });
    return btn;
  }

  box.appendChild(mkAddrBtn('✅ USPS Verified', verified, 'verified'));

  const or = document.createElement('p');
  or.style.cssText = 'text-align:center;color:#aaa;font-size:0.8rem;margin:8px 0;';
  or.textContent = '— or —';
  box.appendChild(or);

  box.appendChild(mkAddrBtn('✏️ My Entered Address', entered, 'entered'));

  const useBtn = document.createElement('button');
  useBtn.className = 'pickup-contact__submit';
  useBtn.style.marginTop = '16px';
  useBtn.textContent = 'Use This Address';
  useBtn.addEventListener('click', () => {
    overlay.remove();
    onSelect(chosen === 'verified' ? verified : entered);
  });
  box.appendChild(useBtn);

  overlay.appendChild(box);
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('open'));
}

function openPickupLocationModal(onSelect) {
  const overlay = document.getElementById('pickup-loc-overlay');
  if (!overlay) return;
  overlay.classList.add('open');

  const locations = [
    { id: 'pl-lakeway',  label: 'Lakeway / Bee Cave' },
    { id: 'pl-dripping', label: 'Dripping Springs' },
    { id: 'pl-austin',   label: 'Austin' },
  ];

  locations.forEach(({ id, label }) => {
    document.getElementById(id).onclick = () => {
      closePickupLocationModal();
      openPickupContactModal(label, contact => onSelect(label, contact));
    };
  });

  document.getElementById('pl-cancel').onclick = closePickupLocationModal;
}

// --- Delivery Choice Modal ---

function makeDeliveryOpt(id, icon, label, note) {
  const btn = document.createElement('button');
  btn.className = 'delivery-modal__opt';
  btn.id = id;

  const iconSpan = document.createElement('span');
  iconSpan.className = 'delivery-modal__icon';
  iconSpan.textContent = icon;

  const textWrap = document.createElement('span');

  const labelSpan = document.createElement('span');
  labelSpan.className = 'delivery-modal__label';
  labelSpan.textContent = label;

  const noteSpan = document.createElement('span');
  noteSpan.className = 'delivery-modal__note';
  noteSpan.textContent = note;

  textWrap.appendChild(labelSpan);
  textWrap.appendChild(noteSpan);
  btn.appendChild(iconSpan);
  btn.appendChild(textWrap);
  return btn;
}

// ─── Box Customizer ──────────────────────────────────────────────────────────

const BOX_CONTENTS = {
  'bread-box': {
    label: 'The Bread & Butter Board Box',
    items: [
      { id: 'japanese-milk-loaf', name: 'Japanese Milk Loaf',       swapGroup: 'bread' },
      { id: 'cultured-butter',    name: 'Real Cream Butter (½ lb)', swapGroup: null },
    ],
  },
  'harvest-subscription': {
    label: 'The Supper Starter Box',
    items: [
      { id: 'yeast-rolls',        name: 'Dinner Rolls (1 doz)',      swapGroup: null },
      { id: 'whole-chicken',      name: 'Whole Chicken',             swapGroup: null },
      { id: 'cultured-butter',    name: 'Real Cream Butter',         swapGroup: null },
      { id: 'cinnamon-rolls',     name: 'Cinnamon Rolls',            swapGroup: null },
    ],
  },
  'farm-box': {
    label: "Monthly Farm Butcher's Box",
    items: [
      { id: 'whole-chicken',      name: 'Whole Chicken',            swapGroup: null },
      { id: 'farm-eggs',          name: 'Farm Eggs (1 doz)',         swapGroup: null },
      { id: 'cultured-butter',    name: 'Real Cream Butter',        swapGroup: null },
      { id: 'japanese-milk-loaf', name: 'Japanese Milk Loaf',       swapGroup: 'bread' },
      { id: 'garlic-chili-crunch',name: 'Garlic Chili Crunch',      swapGroup: null },
    ],
  },
  'sampler-box': {
    label: 'The Farm Sampler Box',
    items: [
      { id: 'whole-chicken',      name: 'Whole Chicken — Processed into 10 Cuts', swapGroup: null, subtitle: '2 Boneless/Skinless Breasts · 2 Leg Quarters · 2 Tenders · 2 Drums · 2 Flats' },
      { id: 'farm-eggs',          name: 'Farm Eggs — 1 dozen',           swapGroup: null },
      { id: 'cultured-butter',    name: 'Real Cream Butter — ½ lb',      swapGroup: null },
      { id: 'garlic-chili-crunch',name: 'Garlic Chili Crunch (4oz)',     swapGroup: null },
    ],
  },
  'chicken-dinner-roll-bundle': {
    label: 'Chicken & Dinner Roll Bundle',
    items: [
      { id: 'whole-chicken', name: 'Pasture-Raised Chicken — 10 Premium Cuts', swapGroup: null, subtitle: '2 Breasts · 2 Leg Quarters · 2 Tenders · 2 Flats · 2 Drummettes' },
      { id: 'yeast-rolls',   name: 'Dinner Rolls — 1 Dozen',                              swapGroup: null },
    ],
  },
  'breakfast-bundle': {
    label: 'Farm Breakfast Bundle',
    items: [
      { id: 'chicken-sausage-plain', name: 'Seasoned Italian Chicken Sausage Patties — over 1 lb', swapGroup: null },
      { id: 'cinnamon-rolls',        name: 'Cinnamon Rolls — ½ Dozen',            swapGroup: null, subtitle: 'With cream cheese frosting' },
      { id: 'farm-eggs',             name: 'Pasture-Raised Eggs — 1 Dozen',       swapGroup: null },
    ],
  },
};

const SWAP_OPTIONS = {
  larder: [
    { id: 'garlic-chili-crunch', name: 'Garlic Chili Crunch' },
  ],
};

// Flavors shown in the included preserves picker (upcharge = extra above base box price)
const INCLUDED_PRESERVES_FLAVORS = [
  { name: 'Strawberry',                           upcharge: 0 },
  { name: 'Blackberry (+$3)',                     upcharge: 300 },
  { name: 'Peach (+$3)',                          upcharge: 300 },
  { name: 'Fig (+$3)',                            upcharge: 300 },
  { name: 'Orange Marmalade (+$3)',               upcharge: 300 },
];

// Flavors for the add-on preserves (standalone purchase)
const PRESERVES_FLAVORS = [
  { name: 'Strawberry',       price: 1500 },
  { name: 'Blackberry',       price: 1800 },
  { name: 'Peach',            price: 1800 },
  { name: 'Fig',              price: 1800 },
  { name: 'Orange Marmalade', price: 1800 },
];

// Per-box add-on overrides (set after PRESERVES_FLAVORS so we can reference it)
BOX_CONTENTS['sampler-box'].addons = [
  { id: 'addon-neckbone',      name: 'Neckbone',                    price: 180,  regularPrice: 200 },
  { id: 'addon-chicken-broth', name: 'Chicken Bone Broth (16 oz)',   price: 1800, regularPrice: 2000, note: '*12+ hr slow simmered bone broth w/ onion and garlic.' },
  { id: 'addon-cinnamon-rolls',name: 'Cinnamon Rolls (½ doz)',       price: 3150, regularPrice: 3500 },
];

BOX_CONTENTS['chicken-dinner-roll-bundle'].addons = [
  { id: 'addon-cinnamon-rolls', name: 'Cinnamon Rolls (½ doz)',     price: 3150, regularPrice: 3500 },
  { id: 'addon-butter',         name: 'Real Cream Butter (½ lb)',    price: 1530, regularPrice: 1700 },
  { id: 'addon-eggs',           name: 'Farm Eggs (1 doz)',           price: 1170, regularPrice: 1300 },
  { id: 'addon-chili-crunch',   name: 'Garlic Chili Crunch (4 oz)', price: 1620, regularPrice: 1800 },
];

BOX_CONTENTS['breakfast-bundle'].addons = [
  { id: 'addon-cinnamon-rolls', name: 'Extra Cinnamon Rolls (½ doz)', price: 3500 },
  { id: 'addon-eggs',           name: 'Extra Farm Eggs (1 doz)',      price: 1300 },
  { id: 'addon-butter',         name: 'Real Cream Butter (½ lb)',     price: 1700 },
];

const ADDON_OPTIONS = [
  { id: 'addon-cinnamon-rolls', name: 'Cinnamon Rolls (½ doz)',   price: 3500 },
  { id: 'addon-butter',         name: 'Extra Real Cream Butter (½ lb)', price: 1700 },
  { id: 'addon-eggs',           name: 'Farm Eggs (1 doz)',           price: 1300 },
  { id: 'addon-chili-crunch',   name: 'Garlic Chili Crunch',        price: 1800 },
  { id: 'addon-whole-chicken',  name: 'Whole Chicken',              price: 0, priceLabel: '$7/lb' },
  { id: 'addon-turkey-reserve', name: 'Reserve Your Thanksgiving Turkey', price: 10000 },
];

// Supper Starter Box and Bread & Butter Board: eggs are $11/doz (subscriber price)
const _eggsAt11 = a => a.id === 'addon-eggs' ? Object.assign({}, a, { price: 1100 }) : a;
BOX_CONTENTS['harvest-subscription'].addons = ADDON_OPTIONS.map(_eggsAt11);
BOX_CONTENTS['bread-box'].addons = ADDON_OPTIONS.map(_eggsAt11);

function injectBoxCustomizer() {
  if (document.getElementById('box-customizer-overlay')) return;
  const overlay = document.createElement('div');
  overlay.id = 'box-customizer-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(28,28,28,0.6);z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;visibility:hidden;transition:opacity 0.3s,visibility 0.3s;';
  overlay.innerHTML = `
    <div id="box-customizer-panel" style="background:#fff;border-radius:20px;max-width:560px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(0,0,0,0.25);">
      <div style="position:sticky;top:0;background:#fff;padding:24px 28px 16px;border-bottom:1px solid rgba(44,62,45,0.08);z-index:1;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <p style="font-family:var(--font-sans);font-size:0.65rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);margin:0 0 4px;">Your Box</p>
          <h2 id="bc-title" style="font-family:var(--font-serif);font-size:1.4rem;color:var(--color-green);margin:0;font-weight:400;"></h2>
        </div>
        <button id="bc-close" style="background:none;border:none;font-size:1.2rem;color:rgba(44,62,45,0.4);cursor:pointer;padding:4px;">✕</button>
      </div>
      <div style="padding:24px 28px;">
        <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 16px;">What's Included</p>
        <div id="bc-items" style="display:flex;flex-direction:column;gap:10px;margin-bottom:28px;"></div>
        <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 16px;">Add-Ons <span style="font-weight:400;color:rgba(44,62,45,0.4);font-size:0.7rem;text-transform:none;letter-spacing:0;">(optional — we'll confirm availability)</span></p>
        <div id="bc-addons" style="display:flex;flex-direction:column;gap:8px;margin-bottom:32px;"></div>
        <!-- Gift selector — Farm Breakfast Bundle only -->
        <div id="bc-gift" style="display:none;margin-bottom:28px;">
          <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 12px;">Is This a Gift?</p>
          <div class="gift-toggle" style="margin-bottom:10px;">
            <button type="button" class="gift-toggle__btn gift-toggle__btn--active" id="bc-gift-no">No</button>
            <button type="button" class="gift-toggle__btn" id="bc-gift-yes">Yes — it's a gift!</button>
          </div>
          <div id="bc-gift-fields" style="display:none;flex-direction:column;gap:8px;">
            <input id="bc-gift-to" type="text" maxlength="80" placeholder="Recipient's name" style="font-family:var(--font-sans);font-size:0.85rem;padding:10px 12px;border:1px solid rgba(44,62,45,0.2);border-radius:8px;" />
            <textarea id="bc-gift-msg" rows="3" maxlength="400" placeholder="Gift message (optional)" style="font-family:var(--font-sans);font-size:0.85rem;padding:10px 12px;border:1px solid rgba(44,62,45,0.2);border-radius:8px;resize:vertical;"></textarea>
            <p style="font-family:var(--font-sans);font-size:0.72rem;color:rgba(44,62,45,0.5);margin:0;">Enter the recipient's address at checkout — we'll deliver it to them.</p>
          </div>
        </div>
        <!-- Delivery frequency selector — subscription boxes only -->
        <div id="bc-frequency" style="display:none;margin-bottom:28px;">
          <p style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--color-green);margin:0 0 12px;">Delivery Frequency</p>
          <div id="bc-freq-btns" style="display:flex;gap:8px;margin-bottom:10px;"></div>
          <p id="bc-freq-note" style="font-family:var(--font-sans);font-size:0.75rem;color:rgba(44,62,45,0.5);margin:0;"></p>
        </div>
        <!-- Live price summary -->
        <div id="bc-price-summary" style="background:var(--color-cream,#F5F0E8);border-radius:10px;padding:14px 16px;margin-bottom:16px;">
          <div id="bc-price-lines" style="font-family:var(--font-sans);font-size:0.78rem;color:rgba(44,62,45,0.6);display:flex;flex-direction:column;gap:4px;margin-bottom:10px;"></div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(44,62,45,0.15);padding-top:10px;">
            <span style="font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-green);">Your Total</span>
            <span id="bc-price-total" style="font-family:var(--font-serif);font-size:1.3rem;color:var(--color-green);font-weight:400;"></span>
          </div>
        </div>
        <div style="display:flex;gap:12px;">
          <button id="bc-cancel" style="flex:1;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;border:1.5px solid rgba(44,62,45,0.2);background:transparent;color:rgba(44,62,45,0.6);border-radius:8px;cursor:pointer;">Cancel</button>
          <button id="bc-continue" style="flex:2;padding:14px;font-family:var(--font-sans);font-size:0.72rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;border:none;background:var(--color-green);color:var(--color-cream,#F5F0E8);border-radius:8px;cursor:pointer;">Continue →</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  addBackdropClose(overlay, () => closeBoxCustomizer());
  document.getElementById('bc-close').onclick = closeBoxCustomizer;
  document.getElementById('bc-cancel').onclick = closeBoxCustomizer;
}

let _bcPendingArgs = null;

function openBoxCustomizer(subId, name, price) {
  _bcPendingArgs = { subId, name, price };
  const box = BOX_CONTENTS[subId];
  const overlay = document.getElementById('box-customizer-overlay');
  document.getElementById('bc-title').textContent = box ? box.label : name;

  // Gift selector — Farm Breakfast Bundle only
  const giftWrap = document.getElementById('bc-gift');
  if (giftWrap) {
    giftWrap.style.display = subId === 'breakfast-bundle' ? 'block' : 'none';
    const gNo = document.getElementById('bc-gift-no'), gYes = document.getElementById('bc-gift-yes');
    const gFields = document.getElementById('bc-gift-fields');
    const setGift = on => {
      gYes.classList.toggle('gift-toggle__btn--active', on);
      gNo.classList.toggle('gift-toggle__btn--active', !on);
      gFields.style.display = on ? 'flex' : 'none';
      giftWrap.dataset.gift = on ? 'yes' : 'no';
    };
    gNo.onclick = () => setGift(false);
    gYes.onclick = () => setGift(true);
    setGift(false);
    document.getElementById('bc-gift-to').value = '';
    document.getElementById('bc-gift-msg').value = '';
  }

  // Mirror the main card's waitlist state — checked live against the DOM so
  // this stays in sync if a box goes on/off the waitlist without a second edit.
  const isWaitlisted = !!document.querySelector(`.waitlist-btn[data-waitlist-id="${subId}"]`);
  const continueBtn = document.getElementById('bc-continue');
  continueBtn.disabled = isWaitlisted;
  continueBtn.style.opacity = isWaitlisted ? '0.5' : '';
  continueBtn.style.cursor = isWaitlisted ? 'not-allowed' : 'pointer';

  // Render items
  const itemsEl = document.getElementById('bc-items');
  itemsEl.innerHTML = '';
  const defaultItems = box ? box.items : [];
  defaultItems.forEach(item => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:var(--color-cream,#F5F0E8);border-radius:10px;gap:12px;';
    const nameWrap = document.createElement('div');
    nameWrap.style.cssText = 'flex:1;display:flex;flex-direction:column;gap:2px;';
    const nameSpan = document.createElement('span');
    nameSpan.style.cssText = 'font-family:var(--font-sans);font-size:0.88rem;color:var(--color-green);';
    nameSpan.textContent = item.name;
    nameWrap.appendChild(nameSpan);
    if (item.subtitle) {
      const subSpan = document.createElement('span');
      subSpan.style.cssText = 'font-family:var(--font-sans);font-size:0.72rem;color:rgba(44,62,45,0.5);';
      subSpan.textContent = item.subtitle;
      nameWrap.appendChild(subSpan);
    }
    row.appendChild(nameWrap);
    let extraPanel = null;
    if (item.swapGroup && SWAP_OPTIONS[item.swapGroup]) {
      const sel = document.createElement('select');
      sel.dataset.originalId = item.id;
      sel.style.cssText = 'font-family:var(--font-sans);font-size:0.78rem;border:1px solid rgba(44,62,45,0.2);border-radius:6px;padding:5px 8px;background:#fff;color:var(--color-green);cursor:pointer;';
      SWAP_OPTIONS[item.swapGroup].forEach(opt => {
        const o = document.createElement('option');
        o.value = opt.id;
        o.textContent = opt.id === item.id ? opt.name + ' ✓' : opt.name;
        o.selected = opt.id === item.id;
        sel.appendChild(o);
      });
      // Flavor sub-panel — shown below the row when seasonal-preserves is chosen
      const swapFlavorPanel = document.createElement('div');
      swapFlavorPanel.style.cssText = 'display:none;align-items:center;gap:12px;padding:8px 16px 10px;background:rgba(44,62,45,0.04);border-radius:0 0 10px 10px;margin-top:-4px;';
      const sfLabel = document.createElement('span');
      sfLabel.style.cssText = 'font-family:var(--font-sans);font-size:0.72rem;color:rgba(44,62,45,0.5);flex:1;font-style:italic;';
      sfLabel.textContent = 'other flavors available';
      const swapFlavorSel = document.createElement('select');
      swapFlavorSel.dataset.swapPreservesFlavor = 'true';
      swapFlavorSel.style.cssText = 'font-family:var(--font-sans);font-size:0.78rem;border:1px solid rgba(44,62,45,0.2);border-radius:6px;padding:5px 8px;background:#fff;color:var(--color-green);cursor:pointer;';
      [
        { name: 'Strawberry',       upcharge: 0 },
        { name: 'Blackberry',       upcharge: 300 },
        { name: 'Peach',            upcharge: 300 },
        { name: 'Fig',              upcharge: 300 },
        { name: 'Orange Marmalade', upcharge: 300 },
      ].forEach(function(f) {
        const o = document.createElement('option');
        o.value = String(f.upcharge);
        o.dataset.flavorLabel = f.name;
        o.textContent = f.upcharge > 0 ? f.name + ' (+$' + (f.upcharge / 100) + ')' : f.name;
        swapFlavorSel.appendChild(o);
      });
      swapFlavorSel.addEventListener('change', function() {
        const lbl = swapFlavorSel.options[swapFlavorSel.selectedIndex].dataset.flavorLabel;
        nameSpan.textContent = lbl + ' Preserves';
        recalcBoxTotal();
      });
      swapFlavorPanel.appendChild(sfLabel);
      swapFlavorPanel.appendChild(swapFlavorSel);
      extraPanel = swapFlavorPanel;

      sel.onchange = () => {
        if (sel.value === 'seasonal-preserves') {
          swapFlavorSel.selectedIndex = 0;
          nameSpan.textContent = 'Strawberry Preserves';
          swapFlavorPanel.style.display = 'flex';
          row.style.borderRadius = '10px 10px 0 0';
        } else {
          swapFlavorPanel.style.display = 'none';
          row.style.borderRadius = '10px';
          nameSpan.textContent = sel.options[sel.selectedIndex].text.replace(' ✓','');
        }
        recalcBoxTotal();
      };
      const swapWrap = document.createElement('div');
      swapWrap.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end;gap:2px;';
      const swapLabel = document.createElement('span');
      swapLabel.style.cssText = 'font-family:var(--font-sans);font-size:0.6rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);';
      swapLabel.textContent = 'Swap';
      swapWrap.appendChild(swapLabel);
      swapWrap.appendChild(sel);
      row.appendChild(swapWrap);
    } else if (item.id === 'seasonal-preserves') {
      // Flavor picker for included preserves — no extra charge, just preference
      const flavorWrap = document.createElement('div');
      flavorWrap.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end;gap:2px;';
      const flavorLabel = document.createElement('span');
      flavorLabel.style.cssText = 'font-family:var(--font-sans);font-size:0.6rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);';
      flavorLabel.textContent = 'Flavor';
      const flavorSel = document.createElement('select');
      flavorSel.dataset.preservesFlavor = 'included';
      flavorSel.style.cssText = 'font-family:var(--font-sans);font-size:0.78rem;border:1px solid rgba(44,62,45,0.2);border-radius:6px;padding:5px 8px;background:#fff;color:var(--color-green);cursor:pointer;';
      INCLUDED_PRESERVES_FLAVORS.forEach(f => {
        const o = document.createElement('option');
        o.value = f.name;
        o.textContent = f.name;
        flavorSel.appendChild(o);
      });
      flavorWrap.appendChild(flavorLabel);
      flavorWrap.appendChild(flavorSel);
      row.appendChild(flavorWrap);
    } else if (item.id === 'cultured-butter') {
      // Salted / Unsalted picker for included butter
      const butterWrap = document.createElement('div');
      butterWrap.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end;gap:2px;';
      const butterLabel = document.createElement('span');
      butterLabel.style.cssText = 'font-family:var(--font-sans);font-size:0.6rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);';
      butterLabel.textContent = 'Type';
      const butterSel = document.createElement('select');
      butterSel.dataset.butterType = 'included';
      butterSel.style.cssText = 'font-family:var(--font-sans);font-size:0.78rem;border:1px solid rgba(44,62,45,0.2);border-radius:6px;padding:5px 8px;background:#fff;color:var(--color-green);cursor:pointer;';
      ['Sea Salt', 'Unsalted', 'Rosemary (+$4)'].forEach(type => {
        const o = document.createElement('option');
        o.value = type;
        o.textContent = type;
        butterSel.appendChild(o);
      });
      butterWrap.appendChild(butterLabel);
      butterWrap.appendChild(butterSel);
      row.appendChild(butterWrap);
    } else {
      const fixed = document.createElement('span');
      fixed.style.cssText = 'font-family:var(--font-sans);font-size:0.65rem;color:rgba(44,62,45,0.35);letter-spacing:0.06em;';
      fixed.textContent = 'included';
      row.appendChild(fixed);
    }
    itemsEl.appendChild(row);
    if (extraPanel) itemsEl.appendChild(extraPanel);
  });

  // Render add-ons (use per-box list if defined, otherwise fall back to global ADDON_OPTIONS)
  const boxItemIds = new Set(defaultItems.map(i => i.id));
  const addonsEl = document.getElementById('bc-addons');
  addonsEl.innerHTML = '';
  const addonList = (box && box.addons) ? box.addons : ADDON_OPTIONS.filter(a => !boxItemIds.has(a.id.replace('addon-','')));

  // Show savings banner when this box has exclusive (discounted) add-on pricing
  if (addonList.length && addonList[0].regularPrice) {
    const banner = document.createElement('div');
    banner.style.cssText = 'background:#8B4A2F;color:#F5F0E8;border-radius:8px;padding:10px 16px;margin-bottom:10px;text-align:center;font-family:var(--font-sans);font-size:0.78rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;';
    banner.textContent = '★  Save 10% on every add-on with this bundle thru 7/31  ★';
    addonsEl.appendChild(banner);
  }

  addonList.forEach(addon => {
    const wrapper = document.createElement('div');

    const label = document.createElement('label');
    label.style.cssText = addon.highlight
      ? 'display:flex;align-items:center;gap:12px;padding:10px 16px;border:1.5px solid var(--color-rust,#8B4A2F);border-radius:10px;cursor:pointer;'
      : 'display:flex;align-items:center;gap:12px;padding:10px 16px;border:1px solid rgba(44,62,45,0.1);border-radius:10px;cursor:pointer;';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = addon.id;
    cb.dataset.addonName = addon.name;
    cb.dataset.addonPrice = addon.price;
    cb.style.cssText = 'accent-color:var(--color-rust,#8B4A2F);width:16px;height:16px;flex-shrink:0;';
    const nameWrap = document.createElement('div');
    nameWrap.style.cssText = 'flex:1;display:flex;flex-direction:column;gap:2px;';
    const nameSpan = document.createElement('span');
    nameSpan.style.cssText = 'font-family:var(--font-sans);font-size:0.88rem;color:var(--color-green);';
    nameSpan.textContent = addon.name;
    nameWrap.appendChild(nameSpan);
    if (addon.note) {
      const noteSpan = document.createElement('span');
      noteSpan.style.cssText = 'font-family:var(--font-sans);font-size:0.7rem;color:rgba(44,62,45,0.45);font-style:italic;';
      noteSpan.textContent = addon.note;
      nameWrap.appendChild(noteSpan);
    }
    const priceWrap = document.createElement('div');
    priceWrap.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end;gap:1px;white-space:nowrap;';
    if (addon.regularPrice) {
      const origSpan = document.createElement('span');
      origSpan.style.cssText = 'font-family:var(--font-sans);font-size:0.72rem;color:#c0392b;text-decoration:line-through;';
      origSpan.textContent = addon.regularPriceLabel || ('$' + (addon.regularPrice / 100).toFixed(2).replace(/\.00$/, ''));
      const saleSpan = document.createElement('span');
      saleSpan.style.cssText = 'font-family:var(--font-serif);font-size:0.95rem;color:var(--color-rust,#8B4A2F);';
      saleSpan.textContent = addon.priceLabel || ('$' + (addon.price / 100).toFixed(2).replace(/\.00$/, ''));
      const exclBadge = document.createElement('span');
      exclBadge.style.cssText = 'font-family:var(--font-sans);font-size:0.58rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);';
      exclBadge.textContent = '★ bundle price';
      priceWrap.appendChild(origSpan);
      priceWrap.appendChild(saleSpan);
      priceWrap.appendChild(exclBadge);
    } else {
      const priceSpan = document.createElement('span');
      priceSpan.style.cssText = 'font-family:var(--font-serif);font-size:0.95rem;color:var(--color-rust,#8B4A2F);';
      priceSpan.textContent = addon.priceLabel ? addon.priceLabel : (addon.price === 0 ? '$0' : '$' + (addon.price / 100).toFixed(2).replace(/\.00$/, ''));
      priceWrap.appendChild(priceSpan);
    }
    label.appendChild(cb);
    label.appendChild(nameWrap);
    label.appendChild(priceWrap);
    wrapper.appendChild(label);
    if (addon.highlight) {
      const hlSpan = document.createElement('p');
      hlSpan.style.cssText = 'font-family:var(--font-sans);font-size:0.65rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--color-rust,#8B4A2F);margin:4px 0 0 16px;';
      hlSpan.textContent = addon.highlight;
      wrapper.appendChild(hlSpan);
    }

    // Weight + processing selector for whole chicken add-on
    if (addon.id === 'addon-whole-chicken') {
      const chickenPanel = document.createElement('div');
      chickenPanel.style.cssText = 'display:none;padding:10px 14px 12px;border:1px solid rgba(44,62,45,0.08);border-top:none;border-radius:0 0 10px 10px;background:var(--color-cream,#F5F0E8);';

      // Weight dropdown
      const weightRow = document.createElement('div');
      weightRow.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:10px;';
      const weightLbl = document.createElement('span');
      weightLbl.style.cssText = 'font-family:var(--font-sans);font-size:0.82rem;color:var(--color-green);flex:1;';
      weightLbl.textContent = 'Estimated weight:';
      const weightSel = document.createElement('select');
      weightSel.style.cssText = 'font-family:var(--font-sans);font-size:0.82rem;border:1px solid rgba(44,62,45,0.2);border-radius:6px;padding:6px 10px;background:#fff;color:var(--color-green);cursor:pointer;';
      [7, 8].forEach(lbs => {
        const o = document.createElement('option');
        o.value = String(lbs * 700);
        o.textContent = `~${lbs} lbs  ·  $${lbs * 7}`;
        weightSel.appendChild(o);
      });
      weightRow.appendChild(weightLbl);
      weightRow.appendChild(weightSel);
      chickenPanel.appendChild(weightRow);

      // Processing sub-option
      const procLbl = document.createElement('label');
      procLbl.style.cssText = 'display:flex;align-items:flex-start;gap:10px;padding:10px 12px;background:#fff;border:1px solid rgba(44,62,45,0.12);border-radius:8px;cursor:pointer;';
      const procCb = document.createElement('input');
      procCb.type = 'checkbox';
      procCb.style.cssText = 'accent-color:var(--color-rust,#8B4A2F);width:16px;height:16px;flex-shrink:0;margin-top:2px;';
      const procText = document.createElement('div');
      const procLine = document.createElement('span');
      procLine.style.cssText = 'font-family:var(--font-sans);font-size:0.85rem;color:var(--color-green);display:block;';
      procLine.textContent = 'Skip the butchering at home ';
      const procTag = document.createElement('strong');
      procTag.style.color = 'var(--color-rust,#8B4A2F)';
      procTag.textContent = '+$10';
      procLine.appendChild(procTag);
      const procCuts = document.createElement('span');
      procCuts.style.cssText = 'font-family:var(--font-sans);font-size:0.72rem;color:rgba(44,62,45,0.5);display:block;margin-top:3px;';
      procCuts.textContent = '2 Breasts · 2 Leg Quarters · 2 Tenders · 2 Drumsticks · 2 Wings';
      procText.appendChild(procLine);
      procText.appendChild(procCuts);
      procLbl.appendChild(procCb);
      procLbl.appendChild(procText);
      chickenPanel.appendChild(procLbl);

      // Neckbone add-on
      const neckLbl = document.createElement('label');
      neckLbl.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 12px;background:#fff;border:1px solid rgba(44,62,45,0.12);border-radius:8px;cursor:pointer;margin-top:8px;';
      const neckCb = document.createElement('input');
      neckCb.type = 'checkbox';
      neckCb.style.cssText = 'accent-color:var(--color-rust,#8B4A2F);width:16px;height:16px;flex-shrink:0;';
      const neckText = document.createElement('span');
      neckText.style.cssText = 'font-family:var(--font-sans);font-size:0.85rem;color:var(--color-green);flex:1;';
      neckText.textContent = 'Neckbone ';
      const neckTag = document.createElement('strong');
      neckTag.style.color = 'var(--color-rust,#8B4A2F)';
      neckTag.textContent = '+$2';
      neckText.appendChild(neckTag);
      neckLbl.appendChild(neckCb);
      neckLbl.appendChild(neckText);
      neckLbl.style.display = 'none';
      chickenPanel.appendChild(neckLbl);

      procCb.addEventListener('change', () => {
        neckLbl.style.display = procCb.checked ? 'flex' : 'none';
        if (!procCb.checked) neckCb.checked = false;
      });
      neckCb.addEventListener('change', updateChickenAddon);

      wrapper.appendChild(chickenPanel);

      function updateChickenAddon() {
        const baseCents = parseInt(weightSel.value, 10);
        const procExtra = procCb.checked ? 1000 : 0;
        const neckExtra = neckCb.checked ? 200 : 0;
        const totalCents = baseCents + procExtra + neckExtra;
        cb.dataset.addonPrice = String(totalCents);
        const lbs = Math.round(baseCents / 700);
        const extras = [procCb.checked ? 'Cut-Up Processing' : '', neckCb.checked ? 'Neckbone' : ''].filter(Boolean).join(' + ');
        cb.dataset.addonName = `Whole Chicken (~${lbs} lbs)${extras ? ' + ' + extras : ''}`;
        priceSpan.textContent = '$' + (totalCents / 100).toFixed(0);
        recalcBoxTotal();
      }

      weightSel.addEventListener('change', updateChickenAddon);
      procCb.addEventListener('change', updateChickenAddon);

      cb.addEventListener('change', () => {
        chickenPanel.style.display = cb.checked ? 'block' : 'none';
        label.style.borderRadius = cb.checked ? '10px 10px 0 0' : '10px';
        if (cb.checked) {
          updateChickenAddon();
        } else {
          cb.dataset.addonPrice = '0';
          cb.dataset.addonName = addon.name;
          priceSpan.textContent = addon.priceLabel || '$7/lb';
        }
      });
    }

    // Flavor dropdown for preserves
    if (addon.flavors) {
      const flavorWrap = document.createElement('div');
      flavorWrap.style.cssText = 'display:none;padding:8px 16px 4px;';
      const flavorSelect = document.createElement('select');
      flavorSelect.dataset.flavorFor = addon.id;
      flavorSelect.style.cssText = 'width:100%;padding:8px 10px;border:1px solid rgba(44,62,45,0.2);border-radius:8px;font-family:var(--font-sans);font-size:0.88rem;color:var(--color-green);background:#fff;cursor:pointer;';
      addon.flavors.forEach(f => {
        const opt = document.createElement('option');
        opt.value = f.price;
        opt.dataset.flavorName = f.name;
        opt.textContent = f.name + ' — $' + (f.price / 100).toFixed(2).replace(/\.00$/, '');
        flavorSelect.appendChild(opt);
      });
      flavorSelect.addEventListener('change', () => {
        cb.dataset.addonPrice = flavorSelect.value;
        cb.dataset.addonName = addon.name + ' (' + flavorSelect.options[flavorSelect.selectedIndex].dataset.flavorName + ')';
      });
      flavorWrap.appendChild(flavorSelect);
      wrapper.appendChild(flavorWrap);

      cb.addEventListener('change', () => {
        flavorWrap.style.display = cb.checked ? 'block' : 'none';
        if (cb.checked) {
          cb.dataset.addonPrice = flavorSelect.value;
          cb.dataset.addonName = addon.name + ' (' + flavorSelect.options[flavorSelect.selectedIndex].dataset.flavorName + ')';
        } else {
          cb.dataset.addonPrice = addon.price;
          cb.dataset.addonName = addon.name;
        }
      });
    }

    addonsEl.appendChild(wrapper);
  });

  // ── Live price calculator ──────────────────────────────────────────────────
  const BASE_PRICE = PRODUCTS[subId] ? PRODUCTS[subId].price : 5500; // cents

  function recalcBoxTotal() {
    const lines = [];
    let total = BASE_PRICE;

    lines.push({ label: 'Box base', amount: BASE_PRICE });

    // Bread swap upcharge
    const breadSel = document.querySelector('#bc-items select[data-original-id="japanese-milk-loaf"]');
    if (breadSel && breadSel.value === 'whole-wheat-loaf') {
      lines.push({ label: 'Whole Wheat upgrade', amount: 200 });
      total += 200;
    }

    // Butter type upcharge
    const butterSel = document.querySelector('#bc-items select[data-butter-type="included"]');
    if (butterSel && butterSel.value === 'Rosemary (+$4)') {
      lines.push({ label: 'Rosemary butter upgrade', amount: 400 });
      total += 400;
    }

    // Swap-to-preserves flavor upcharge (garlic chili crunch → seasonal preserves)
    const swapToPreservesSel = document.querySelector('#bc-items select[data-original-id="garlic-chili-crunch"]');
    const swapFlavorPickerSel = document.querySelector('#bc-items select[data-swap-preserves-flavor]');
    if (swapToPreservesSel && swapToPreservesSel.value === 'seasonal-preserves' && swapFlavorPickerSel) {
      const up = parseInt(swapFlavorPickerSel.value, 10) || 0;
      if (up > 0) {
        const lbl = swapFlavorPickerSel.options[swapFlavorPickerSel.selectedIndex].dataset.flavorLabel;
        lines.push({ label: lbl + ' preserves upgrade', amount: up });
        total += up;
      }
    }

    // Preserves flavor upcharge
    const flavorSel = document.querySelector('#bc-items select[data-preserves-flavor="included"]');
    if (flavorSel) {
      const val = flavorSel.value;
      if (val.includes('+$4')) {
        lines.push({ label: 'Herb dipping oil swap', amount: 400 });
        total += 400;
      } else if (val.includes('+$3')) {
        lines.push({ label: 'Premium preserves flavor', amount: 300 });
        total += 300;
      }
    }

    // Add-ons
    document.querySelectorAll('#bc-addons input:checked').forEach(cb => {
      const price = parseFloat(cb.dataset.addonPrice) || 0;
      if (price > 0) {
        lines.push({ label: cb.dataset.addonName, amount: price });
        total += price;
      }
    });

    // Render lines (safe DOM — no innerHTML with user data)
    const linesEl = document.getElementById('bc-price-lines');
    while (linesEl.firstChild) linesEl.removeChild(linesEl.firstChild);
    lines.forEach(l => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;justify-content:space-between;';
      const labelSpan = document.createElement('span');
      labelSpan.textContent = l.label;
      const amountSpan = document.createElement('span');
      amountSpan.textContent = l.amount < 0
        ? '-$' + (Math.abs(l.amount) / 100).toFixed(2).replace(/\.00$/, '')
        : '$' + (l.amount / 100).toFixed(2).replace(/\.00$/, '');
      row.appendChild(labelSpan);
      row.appendChild(amountSpan);
      linesEl.appendChild(row);
    });

    const activeFreqBtn = document.querySelector('#bc-freq-btns button[data-active="true"]');
    const freqMult = activeFreqBtn ? parseInt(activeFreqBtn.dataset.freq, 10) : 1;
    const isSubBox = new Set(['bread-box','harvest-subscription','farm-box']).has(_bcPendingArgs ? _bcPendingArgs.subId : '');
    const displayTotal = isSubBox ? total * freqMult : total;
    const suffix = isSubBox ? '/mo' : '';
    document.getElementById('bc-price-total').textContent = '$' + (displayTotal / 100).toFixed(2).replace(/\.00$/, '') + suffix;
    return total; // always return per-delivery total
  }

  // Frequency selector — subscription boxes only
  const freqSection = document.getElementById('bc-frequency');
  const freqBtnsEl  = document.getElementById('bc-freq-btns');
  const freqNoteEl  = document.getElementById('bc-freq-note');
  const FREQ_OPTIONS = [
    { label: 'Monthly',   freq: 1, note: '1 delivery per month' },
    { label: 'Bi-Weekly', freq: 2, note: '2 deliveries per month' },
    { label: 'Weekly',    freq: 4, note: '4 deliveries per month' },
  ];
  const SUBSCRIPTION_BOX_IDS_BC = new Set(['bread-box', 'harvest-subscription', 'farm-box']);
  if (SUBSCRIPTION_BOX_IDS_BC.has(subId)) {
    freqSection.style.display = 'block';
    freqBtnsEl.innerHTML = '';
    FREQ_OPTIONS.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.freq = String(opt.freq);
      btn.dataset.freqLabel = opt.label;
      btn.dataset.freqNote  = opt.note;
      const active = i === 0;
      btn.style.cssText = 'flex:1;padding:10px 4px;font-family:var(--font-sans);font-size:0.7rem;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;border-radius:8px;cursor:pointer;transition:background 0.15s,color 0.15s;border:1.5px solid var(--color-green);'
        + (active ? 'background:var(--color-green);color:var(--color-cream,#F5F0E8);' : 'background:transparent;color:var(--color-green);');
      btn.textContent = opt.label;
      if (active) { btn.dataset.active = 'true'; freqNoteEl.textContent = opt.note; }
      btn.addEventListener('click', () => {
        freqBtnsEl.querySelectorAll('button').forEach(b => {
          b.dataset.active = '';
          b.style.background = 'transparent';
          b.style.color = 'var(--color-green)';
        });
        btn.dataset.active = 'true';
        btn.style.background = 'var(--color-green)';
        btn.style.color = 'var(--color-cream,#F5F0E8)';
        freqNoteEl.textContent = opt.note;
        recalcBoxTotal();
      });
      freqBtnsEl.appendChild(btn);
    });
  } else {
    freqSection.style.display = 'none';
  }

  // Wire to all interactive elements
  document.querySelectorAll('#bc-items select, #bc-addons input').forEach(el => {
    el.addEventListener('change', recalcBoxTotal);
  });
  recalcBoxTotal(); // initial render

  // Continue → populate cart with box items, open cart drawer
  document.getElementById('bc-continue').onclick = () => {
    if (document.getElementById('bc-continue').disabled) return;
    const calculatedTotal = recalcBoxTotal();
    const swaps = [...document.querySelectorAll('#bc-items select[data-original-id]')].map(s => ({ from: s.dataset.originalId, to: s.value })).filter(s => s.from !== s.to);

    // Collect checked add-on inputs for both metadata and cart items
    const addonInputs = [...document.querySelectorAll('#bc-addons input:checked')];
    const addons = addonInputs.map(c => ({
      id: c.value,
      name: c.dataset.addonName,
      price: parseFloat(c.dataset.addonPrice) || 0,
    }));
    // Capture included preserves flavor
    const includedFlavorSel = document.querySelector('#bc-items select[data-preserves-flavor="included"]');
    if (includedFlavorSel) {
      addons.unshift({ id: 'preserves-flavor', name: 'Seasonal Preserves flavor: ' + includedFlavorSel.value, price: 0 });
    }
    // Capture butter type preference
    const butterSel = document.querySelector('#bc-items select[data-butter-type="included"]');
    if (butterSel) {
      addons.unshift({ id: 'butter-type', name: 'Butter: ' + butterSel.value, price: 0 });
    }

    const { subId, name } = _bcPendingArgs;
    const box = BOX_CONTENTS[subId];
    const subName = box ? box.label : name;

    // Gift choice (Farm Breakfast Bundle) — sent with the order at checkout
    const giftWrap = document.getElementById('bc-gift');
    if (subId === 'breakfast-bundle' && giftWrap && giftWrap.dataset.gift === 'yes') {
      const to = document.getElementById('bc-gift-to').value.trim();
      localStorage.setItem('hoto-bundle-gift', JSON.stringify({
        occasion: to ? 'Gift for ' + to : 'Gift',
        message: document.getElementById('bc-gift-msg').value.trim(),
      }));
    } else {
      localStorage.removeItem('hoto-bundle-gift');
    }

    // Capture delivery frequency (subscription boxes only)
    const activeFreqBtn2 = document.querySelector('#bc-freq-btns button[data-active="true"]');
    const frequency = activeFreqBtn2
      ? { multiplier: parseInt(activeFreqBtn2.dataset.freq, 10), label: activeFreqBtn2.dataset.freqLabel, note: activeFreqBtn2.dataset.freqNote }
      : null;

    // Single cart item — per-delivery price (frequency tracked in adminSub)
    const cartItems = [{ id: subId, qty: 1, price: calculatedTotal }];

    localStorage.setItem('hoto-cart', JSON.stringify({ items: cartItems }));

    // Build the final list of included items (applying swaps) for cart itemization display
    const includedItems = box ? box.items.map(item => {
      const swap = swaps.find(s => s.from === item.id);
      const finalId   = swap ? swap.to   : item.id;
      const finalName = swap ? (PRODUCTS[finalId] ? PRODUCTS[finalId].name : finalId) : item.name;
      // Append flavor/type notes
      let displayName = finalName;
      if (item.id === 'seasonal-preserves') {
        const flavorSel = document.querySelector('#bc-items select[data-preserves-flavor="included"]');
        if (flavorSel && flavorSel.value) displayName += ' — ' + flavorSel.value;
      }
      if (item.id === 'cultured-butter') {
        const butterSel = document.querySelector('#bc-items select[data-butter-type="included"]');
        if (butterSel && butterSel.value) displayName += ' — ' + butterSel.value;
      }
      if (item.id === 'garlic-chili-crunch' && finalId === 'seasonal-preserves') {
        const sfSel = document.querySelector('#bc-items select[data-swap-preserves-flavor]');
        if (sfSel) displayName = sfSel.options[sfSel.selectedIndex].dataset.flavorLabel + ' Preserves';
      }
      return { id: finalId, name: displayName };
    }) : [];

    // Persist subscription metadata (swaps + flavor/type notes carried through to checkout)
    localStorage.setItem('hoto-admin-sub', JSON.stringify({
      token: subId, subName, subPrice: calculatedTotal, swaps, addons, includedItems, frequency,
    }));

    closeBoxCustomizer();
    renderCart();
    openCart();
  };

  overlay.style.opacity = '0';
  overlay.style.visibility = 'visible';
  overlay.style.pointerEvents = 'all';
  requestAnimationFrame(() => { overlay.style.opacity = '1'; });
}

function closeBoxCustomizer() {
  const overlay = document.getElementById('box-customizer-overlay');
  if (!overlay) return;
  overlay.style.opacity = '0';
  setTimeout(() => { overlay.style.visibility = 'hidden'; overlay.style.pointerEvents = 'none'; }, 300);
  _bcPendingArgs = null;
}

function _fireConfetti() {
  if (!document.getElementById('_hoto_confetti_style')) {
    const s = document.createElement('style');
    s.id = '_hoto_confetti_style';
    s.textContent = '@keyframes _hcf{0%{transform:translateY(0) rotate(0deg) scale(1);opacity:1}85%{opacity:1}100%{transform:translateY(110vh) rotate(800deg) scale(0.6);opacity:0}}';
    document.head.appendChild(s);
  }
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:99999;overflow:hidden;';
  document.body.appendChild(wrap);
  const colors = ['#e74c3c','#f39c12','#27ae60','#3498db','#9b59b6','#1abc9c','#e67e22','#f1c40f','#c0392b','#16a085'];
  for (let i = 0; i < 140; i++) {
    const p = document.createElement('div');
    const c = colors[i % colors.length];
    const sz = (Math.random() * 9 + 5).toFixed(1);
    const left = (Math.random() * 100).toFixed(1);
    const delay = (Math.random() * 2.2).toFixed(2);
    const dur = (Math.random() * 2.5 + 2.5).toFixed(2);
    const isRect = Math.random() > 0.35;
    p.style.cssText = `position:absolute;width:${sz}px;height:${isRect ? (sz * 0.45).toFixed(1) : sz}px;background:${c};left:${left}%;top:-15px;border-radius:${isRect ? '3px' : '50%'};animation:_hcf ${dur}s ${delay}s ease-in both;`;
    wrap.appendChild(p);
  }
  setTimeout(() => wrap.remove(), 5800);
}

function injectDeliveryModal() {
  if (document.getElementById('delivery-modal-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'delivery-modal-overlay';
  overlay.className = 'sub-prompt-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');

  const box = document.createElement('div');
  box.className = 'sub-prompt delivery-modal';

  // ── Step 1: Pick-up or Delivery ──────────────────────────────────────
  const step1 = document.createElement('div');
  step1.id = 'dm-step1';

  const heading = document.createElement('p');
  heading.className = 'sub-prompt__heading';
  heading.textContent = 'How would you like to receive your order?';

  const opts = document.createElement('div');
  opts.className = 'delivery-modal__options';
  opts.appendChild(makeDeliveryOpt('dm-pickup', '📍', 'Local pick-up (free)', 'Pick-up details confirmed after checkout'));
  opts.appendChild(makeDeliveryOpt('dm-delivery', '🚚', 'Delivery', 'Free delivery for eligible orders · Enter your delivery address'));

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'sub-prompt__btn sub-prompt__btn--no';
  cancelBtn.id = 'dm-cancel';
  cancelBtn.textContent = 'Cancel';

  step1.appendChild(heading);
  step1.appendChild(opts);
  step1.appendChild(cancelBtn);

  // ── Step 2: Delivery address ──────────────────────────────────────────
  const step2 = document.createElement('div');
  step2.id = 'dm-step2';
  step2.style.display = 'none';

  const addrHeading = document.createElement('p');
  addrHeading.className = 'sub-prompt__heading';
  addrHeading.textContent = 'Delivery Details';

  const INP_S = 'width:100%;box-sizing:border-box;padding:9px 11px;margin-bottom:8px;border:1px solid rgba(44,62,45,0.2);border-radius:8px;font-family:var(--font-sans);font-size:0.85rem;color:var(--color-green,#2C3E2D);';

  // Saved address notice
  const savedNotice = document.createElement('div');
  savedNotice.id = 'dm-saved-addr-notice';
  savedNotice.style.cssText = 'display:none;background:var(--color-cream,#F5F0E8);border-radius:8px;padding:10px 14px;margin-bottom:12px;font-family:var(--font-sans);font-size:0.82rem;color:var(--color-green,#2C3E2D);';

  const addrStreet = document.createElement('input');
  addrStreet.id = 'dm-addr-street'; addrStreet.placeholder = 'Street address'; addrStreet.style.cssText = INP_S;
  addrStreet.autocomplete = 'address-line1';
  // Contact fields: shown for one-time orders, so payment doesn't ask for them again
  const mkContact = (id, type, ph, ac) => {
    const i = document.createElement('input');
    i.id = id; i.type = type; i.placeholder = ph; i.autocomplete = ac; i.style.cssText = INP_S;
    i.setAttribute('aria-label', ph);
    return i;
  };
  const contactWrap = document.createElement('div');
  contactWrap.id = 'dm-contact';
  contactWrap.appendChild(mkContact('dm-name',  'text',  'Full name', 'name'));
  contactWrap.appendChild(mkContact('dm-email', 'email', 'Email', 'email'));
  contactWrap.appendChild(mkContact('dm-phone', 'tel',   'Phone', 'tel'));
  const addrStreet2 = mkContact('dm-addr-street2', 'text', 'Apt, suite, gate code (optional)', 'address-line2');
  const fieldsWrap = document.createElement('div');
  fieldsWrap.id = 'dm-fields';
  const consentWrap = document.createElement('div');
  consentWrap.id = 'dm-consent-wrap';
  const addrCity = document.createElement('input');
  addrCity.id = 'dm-addr-city'; addrCity.placeholder = 'City'; addrCity.style.cssText = INP_S;

  const addrRow2 = document.createElement('div');
  addrRow2.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;';
  const addrState = document.createElement('input');
  addrState.id = 'dm-addr-state'; addrState.placeholder = 'State'; addrState.style.cssText = INP_S + 'margin-bottom:0;';
  const addrZip = document.createElement('input');
  addrZip.id = 'dm-addr-zip'; addrZip.placeholder = 'ZIP'; addrZip.style.cssText = INP_S + 'margin-bottom:0;';
  addrRow2.appendChild(addrState);
  addrRow2.appendChild(addrZip);

  const delivPromoRow = document.createElement('div');
  delivPromoRow.style.cssText = 'display:flex;gap:6px;margin-bottom:8px;';
  const delivPromoInput = document.createElement('input');
  delivPromoInput.id = 'dm-delivery-promo';
  delivPromoInput.placeholder = 'Delivery promo code (optional)';
  delivPromoInput.style.cssText = 'flex:1;padding:9px 12px;border:1px solid #d5c9bb;border-radius:6px;font-family:var(--font-sans);font-size:0.85rem;';
  const delivPromoBtn = document.createElement('button');
  delivPromoBtn.type = 'button';
  delivPromoBtn.textContent = 'Apply';
  delivPromoBtn.style.cssText = 'padding:9px 14px;background:var(--color-rust,#8B3A2A);color:#fff;border:none;border-radius:6px;font-family:var(--font-sans);font-size:0.85rem;cursor:pointer;white-space:nowrap;';
  const delivPromoMsg = document.createElement('p');
  delivPromoMsg.id = 'dm-delivery-promo-msg';
  delivPromoMsg.style.cssText = 'font-family:var(--font-sans);font-size:0.75rem;margin:0 0 8px;display:none;';
  delivPromoRow.appendChild(delivPromoInput);
  delivPromoRow.appendChild(delivPromoBtn);

  _validatedDeliveryPromo = null;
  delivPromoBtn.onclick = async () => {
    const code = delivPromoInput.value.trim().toUpperCase();
    delivPromoMsg.style.display = 'none';
    if (!code) return;
    delivPromoBtn.textContent = '…'; delivPromoBtn.disabled = true;
    try {
      const r = await fetch('/api/validate-delivery-promo', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, item_ids: getCart().items.map(i => i.id) }),
      });
      const d = await r.json();
      if (d.valid) {
        _validatedDeliveryPromo = code;
        delivPromoMsg.style.color = '#2a7a2a';
        delivPromoMsg.textContent = `✓ ${d.pct_off}% off delivery applied!`;
      } else {
        _validatedDeliveryPromo = null;
        delivPromoMsg.style.color = '#c0392b';
        delivPromoMsg.textContent = d.error || 'Invalid code';
      }
    } catch (_) {
      delivPromoMsg.style.color = '#c0392b';
      delivPromoMsg.textContent = 'Could not validate — try again';
    }
    delivPromoMsg.style.display = 'block';
    delivPromoBtn.textContent = 'Apply'; delivPromoBtn.disabled = false;
  };

  const addrErrMsg = document.createElement('p');
  addrErrMsg.id = 'dm-addr-err';
  addrErrMsg.style.cssText = 'color:#c0392b;font-family:var(--font-sans);font-size:0.75rem;margin:0 0 8px;display:none;';

  const addrActions = document.createElement('div');
  addrActions.style.cssText = 'display:flex;gap:8px;margin-top:4px;';

  const addrBack = document.createElement('button');
  addrBack.className = 'sub-prompt__btn sub-prompt__btn--no';
  addrBack.textContent = '← Back';
  addrBack.onclick = () => { step2.style.display = 'none'; step1.style.display = 'block'; };

  const addrConfirm = document.createElement('button');
  addrConfirm.className = 'sub-prompt__btn sub-prompt__btn--yes';
  addrConfirm.id = 'dm-addr-confirm';
  addrConfirm.textContent = 'Continue to Checkout →';

  addrActions.appendChild(addrBack);
  addrActions.appendChild(addrConfirm);

  step2.appendChild(addrHeading);
  step2.appendChild(savedNotice);
  fieldsWrap.appendChild(contactWrap);
  fieldsWrap.appendChild(addrStreet);
  fieldsWrap.appendChild(addrStreet2);
  fieldsWrap.appendChild(addrCity);
  fieldsWrap.appendChild(addrRow2);
  step2.appendChild(fieldsWrap);
  step2.appendChild(delivPromoRow);
  step2.appendChild(delivPromoMsg);
  step2.appendChild(consentWrap);
  step2.appendChild(addrErrMsg);
  step2.appendChild(addrActions);

  // ── Step 3: Delivery fee result ────────────────────────────────────────
  const step3 = document.createElement('div');
  step3.id = 'dm-step3';
  step3.style.cssText = 'display:none;text-align:center;padding:8px 0;';

  const r3icon = document.createElement('div');
  r3icon.id = 'dm-r3-icon';
  r3icon.style.cssText = 'font-size:2.6rem;margin-bottom:10px;line-height:1;';

  const r3head = document.createElement('p');
  r3head.id = 'dm-r3-head';
  r3head.className = 'sub-prompt__heading';
  r3head.style.marginBottom = '8px';

  const r3msg = document.createElement('p');
  r3msg.id = 'dm-r3-msg';
  r3msg.style.cssText = 'font-family:var(--font-sans);font-size:0.88rem;color:#5a5a5a;margin:0 0 14px;line-height:1.55;';

  const r3fee = document.createElement('div');
  r3fee.id = 'dm-r3-fee';
  r3fee.style.cssText = 'font-family:var(--font-sans);font-size:1.15rem;font-weight:700;color:var(--color-green,#2C3E2D);margin-bottom:22px;';

  const r3actions = document.createElement('div');
  r3actions.style.cssText = 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;';

  const r3back = document.createElement('button');
  r3back.className = 'sub-prompt__btn sub-prompt__btn--no';
  r3back.textContent = '← Edit Address';
  r3back.onclick = () => { step3.style.display = 'none'; step2.style.display = 'block'; };

  const r3confirm = document.createElement('button');
  r3confirm.className = 'sub-prompt__btn sub-prompt__btn--yes';
  r3confirm.id = 'dm-r3-confirm';
  r3confirm.textContent = 'Continue to Checkout →';

  r3actions.appendChild(r3back);
  r3actions.appendChild(r3confirm);
  step3.appendChild(r3icon);
  step3.appendChild(r3head);
  step3.appendChild(r3msg);
  step3.appendChild(r3fee);
  step3.appendChild(r3actions);

  box.appendChild(step1);
  box.appendChild(step2);
  box.appendChild(step3);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  addBackdropClose(overlay, () => closeDeliveryModal());
}

// "Welcome back" card with the saved details and a way to change them
function fillSavedNotice(box, lines, onChange) {
  box.textContent = '';
  const hi = document.createElement('strong');
  hi.textContent = 'Welcome back! We saved your details:';
  box.appendChild(hi);
  lines.filter(Boolean).forEach(t => {
    const d = document.createElement('div');
    d.style.cssText = 'margin-top:4px;overflow-wrap:anywhere;';
    d.textContent = t;
    box.appendChild(d);
  });
  const ch = document.createElement('button');
  ch.type = 'button';
  ch.className = 'saved-details-change';
  ch.textContent = 'Change or not you?';
  ch.style.cssText = 'margin-top:8px;padding:6px 0;background:none;border:0;color:var(--color-rust,#8B3A2A);text-decoration:underline;font:inherit;cursor:pointer;';
  ch.onclick = onChange;
  box.appendChild(ch);
}

function _openDeliveryStep2(onConfirm, askContact) {
  const step1 = document.getElementById('dm-step1');
  const step2 = document.getElementById('dm-step2');
  if (!step2) return;
  step1.style.display = 'none';
  step2.style.display = 'block';

  // Always reset — a failed previous attempt leaves the button disabled
  const confirmBtn = document.getElementById('dm-addr-confirm');
  confirmBtn.disabled = false;
  confirmBtn.textContent = 'Continue to Checkout →';

  // Pre-fill from localStorage if saved
  const saved = (() => { try { return JSON.parse(localStorage.getItem('hoto-delivery-address') || 'null'); } catch { return null; } })();
  const notice = document.getElementById('dm-saved-addr-notice');
  const el = id => document.getElementById(id);
  const me = getSavedContact();
  if (saved && saved.street) {
    el('dm-addr-street').value  = saved.street  || '';
    el('dm-addr-street2').value = saved.street2 || '';
    el('dm-addr-city').value    = saved.city    || '';
    el('dm-addr-state').value   = saved.state   || '';
    el('dm-addr-zip').value     = saved.zip     || '';
  }
  el('dm-name').value  = me.name  || '';
  el('dm-email').value = me.email || '';
  el('dm-phone').value = me.phone || '';
  el('dm-contact').style.display = askContact ? 'block' : 'none';
  const consentWrap = el('dm-consent-wrap');
  consentWrap.textContent = '';
  let textConsent = null;
  if (askContact) {
    textConsent = mkTextConsent('dm-text-consent');
    consentWrap.appendChild(textConsent.label);
    consentWrap.appendChild(mkReminderNote());
  }

  // Repeat customer with everything saved: show it, don't ask again
  const allSaved = saved && saved.street && saved.city && saved.state && saved.zip
    && (!askContact || (me.name && validEmail(me.email) && _digits(me.phone).length === 10));
  el('dm-fields').style.display = allSaved ? 'none' : 'block';
  notice.style.display = allSaved ? 'block' : 'none';
  if (allSaved) {
    fillSavedNotice(notice, [
      ...(askContact ? [me.name, me.email + ' · ' + me.phone] : []),
      [saved.street, saved.street2, saved.city, saved.state + ' ' + saved.zip].filter(Boolean).join(', '),
    ], () => { notice.style.display = 'none'; el('dm-fields').style.display = 'block'; });
  }

  confirmBtn.onclick = async () => {
    const street = document.getElementById('dm-addr-street').value.trim();
    const city   = document.getElementById('dm-addr-city').value.trim();
    const state  = document.getElementById('dm-addr-state').value.trim();
    const zip    = document.getElementById('dm-addr-zip').value.trim();
    const errEl  = document.getElementById('dm-addr-err');
    if (!street || !city || !state || !zip) {
      errEl.textContent = 'Please fill in all address fields.'; errEl.style.display = 'block'; return;
    }
    let contact = null;
    if (askContact) {
      contact = { name: el('dm-name').value.trim(), email: el('dm-email').value.trim(), phone: el('dm-phone').value.trim(), smsConsent: textConsent.box.checked };
      const problem = !contact.name ? 'Please enter your name.'
        : !validEmail(contact.email) ? 'Please enter a valid email address.'
        : _digits(contact.phone).length !== 10 ? 'Please enter a 10-digit phone number.' : '';
      if (problem) { errEl.textContent = problem; errEl.style.display = 'block'; return; }
      saveContact({ name: contact.name, email: contact.email, phone: contact.phone, textOk: contact.smsConsent ? _digits(contact.phone) : '' });
    }
    errEl.style.display = 'none';
    confirmBtn.textContent = 'Proceeding to checkout…'; confirmBtn.disabled = true;

    const address = { street, street2: el('dm-addr-street2').value.trim(), city, state, zip };
    localStorage.setItem('hoto-delivery-address', JSON.stringify(address));
    // Capture promo BEFORE closeDeliveryModal resets _validatedDeliveryPromo
    const capturedPromo = _validatedDeliveryPromo || null;

    // Calculate distance-based delivery fee; fall back to $15 flat if unreachable
    let feeCents = 1500;
    let feeData = null;
    try {
      const feeRes = await fetch('/api/sampler-delivery-fee', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ street, city, state, zip, order_total_cents: getTotal(), item_ids: getCart().items.map(i => i.id), delivery_promo_code: capturedPromo }),
      });
      feeData = await feeRes.json();
      if (feeRes.ok && feeData && typeof feeData.fee_cents === 'number') {
        feeCents = feeData.fee_cents;
      }
    } catch (_) {
      // network error — $15 flat fallback so checkout is never blocked
    }

    // Show step3 result panel with messaging
    const step3 = document.getElementById('dm-step3');
    const r3icon = document.getElementById('dm-r3-icon');
    const r3head = document.getElementById('dm-r3-head');
    const r3msg  = document.getElementById('dm-r3-msg');
    const r3fee  = document.getElementById('dm-r3-fee');
    const r3confirm = document.getElementById('dm-r3-confirm');

    if (step3 && r3confirm) {
      const withinZone   = !!(feeData && feeData.within_free_zone);
      const discountApplied = !!(feeData && feeData.discount_cents > 0);
      const centsNeeded  = (feeData && feeData.cents_to_threshold) || 0;
      const miles        = feeData && feeData.miles;
      const origFee      = (feeData && feeData.original_fee_cents) != null ? feeData.original_fee_cents : feeCents;
      const feeStr       = `$${(feeCents / 100).toFixed(2)}`;
      const origStr      = `$${(origFee / 100).toFixed(2)}`;
      const neededStr    = `$${(centsNeeded / 100).toFixed(2)}`;
      const milesNote    = miles ? ` (~${miles} mi from the farm)` : '';

      if (feeCents === 0 && withinZone && centsNeeded === 0) {
        // 🎉 FREE delivery — ≤10mi AND ≥$99
        r3icon.textContent = '🎉';
        r3head.textContent = 'You Qualify for FREE Home Delivery!';
        r3msg.textContent  = "Congratulations! Your order earns FREE home delivery — we're bringing the farm straight to your door. Thank you for being part of the Heart of Texas family!";
        r3fee.textContent  = 'Delivery: FREE';
        r3fee.style.color  = '#2a7a2a';
        _fireConfetti();
      } else if (withinZone && centsNeeded > 0) {
        // ≤10mi but under $99 — delivery is still free, nudge toward threshold
        r3icon.textContent = '🌱';
        r3head.textContent = 'You\'re in Our Free Delivery Zone!';
        r3msg.innerHTML    = `You're right in our backyard! Add just <strong>${neededStr}</strong> more to your order and unlock our FREE delivery celebration. Either way, we're delivering to your door for <strong>free</strong> — no fee today.`;
        r3fee.textContent  = 'Delivery: FREE';
        r3fee.style.color  = '#2a7a2a';
      } else if (discountApplied) {
        // >10mi AND ≥$99 — $5 off the fee
        _fireConfetti();
        r3icon.textContent = '🌟';
        r3head.textContent = 'Your Order Earns $5 Off Delivery!';
        r3msg.innerHTML    = `Your support goes a long way — literally! We're taking <strong>$5 off</strong> your delivery fee as a thank-you for your larger order. Farm-fresh to your door for just <strong>${feeStr}</strong>${milesNote}.`;
        r3fee.innerHTML    = `<span style="text-decoration:line-through;color:#999;font-weight:400;margin-right:6px;">${origStr}</span>${feeStr}`;
        r3fee.style.color  = 'var(--color-rust,#8B3A2A)';
      } else {
        // >10mi AND <$99 — standard fee, nudge to $99 to save $5
        r3icon.textContent = '🚚';
        r3head.textContent = 'Delivery to Your Door';
        r3msg.innerHTML    = `Your delivery fee is <strong>${feeStr}</strong>${milesNote}. Add just <strong>${neededStr}</strong> more to your order and we'll knock <strong>$5 off</strong> that fee — basically a free add-on just for stocking up!`;
        r3fee.textContent  = `Delivery: ${feeStr}`;
        r3fee.style.color  = '';
      }

      step2.style.display = 'none';
      step3.style.display = 'block';
      confirmBtn.disabled = false;
      confirmBtn.textContent = 'Continue to Checkout →';

      r3confirm.onclick = async () => {
        r3confirm.disabled = true;
        r3confirm.textContent = 'Going to checkout…';
        closeDeliveryModal();
        try { await onConfirm(address, feeCents, capturedPromo, contact); }
        catch (_) { r3confirm.disabled = false; r3confirm.textContent = 'Continue to Checkout →'; }
      };
    } else {
      // Fallback if step3 missing from DOM
      closeDeliveryModal();
      try { await onConfirm(address, feeCents, capturedPromo, contact); }
      catch (err) { confirmBtn.disabled = false; confirmBtn.textContent = 'Continue to Checkout →'; }
    }
  };
}

let _validatedDeliveryPromo = null;
let _pendingSubArgs = null;

function openDeliveryModal(subId, name, price, swaps = [], addons = []) {
  _pendingSubArgs = { subId, name, price, swaps, addons };
  const overlay = document.getElementById('delivery-modal-overlay');
  overlay.classList.add('open');
  document.getElementById('dm-pickup').onclick = () => { closeDeliveryModal(); openPickupLocationModal(loc => subscribe(_pendingSubArgs.subId, _pendingSubArgs.name, _pendingSubArgs.price, 'pickup', loc, _pendingSubArgs.swaps, _pendingSubArgs.addons)); };
  document.getElementById('dm-cancel').onclick = closeDeliveryModal;
}

function closeDeliveryModal() {
  document.getElementById('delivery-modal-overlay')?.classList.remove('open');
  _pendingSubArgs = null;
  _validatedDeliveryPromo = null;
}

// --- Subscribe ---

async function subscribe(subId, name, price, deliveryMethod, pickupLocation, swaps = [], addons = []) {
  const btn = document.querySelector(`[data-sub-id="${CSS.escape(subId)}"]`);
  const original = btn?.textContent;
  if (btn) { btn.textContent = 'Redirecting…'; btn.disabled = true; }

  try {
    const body = { item: { name, price }, delivery_method: deliveryMethod || 'ship' };
    if (pickupLocation) body.pickup_location = pickupLocation;
    const adminSubMeta = getAdminSub();
    if (adminSubMeta && adminSubMeta.token === subId) body.cart_link_token = subId;
    if (swaps && swaps.length) body.swaps = swaps;
    if (addons && addons.length) body.addons = addons;
    const res = await fetch('/create-subscription-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (data.url) {
      clearAdminSub();
      window.location.href = data.url;
    } else if (data.cancelled) {
      if (btn) { btn.textContent = original; btn.disabled = false; }
      handleCancelledCartLink(subId, data.error, data.expired);
      return;
    } else {
      throw new Error(data.error || 'Unknown error');
    }
  } catch (err) {
    if (btn) { btn.textContent = original; btn.disabled = false; }
    console.error('Subscription error:', err);
  }
}

// --- Init ---

// A cart link the farm cancelled: empty the cart it filled (if it's still
// in this browser) and tell the customer the link is no longer active.
function handleCancelledCartLink(token, message, expired) {
  var linkToken = localStorage.getItem('hoto-cart-link-token');
  var sub = getAdminSub();
  var fromThisLink = !token || linkToken === token || (sub && sub.token === token);
  if (fromThisLink) {
    localStorage.removeItem('hoto-cart');
    localStorage.removeItem('hoto-cart-link-token');
    localStorage.removeItem('hoto-promo-code');
    localStorage.removeItem('hoto-promo-amt');
    localStorage.removeItem('hoto-cart-tax-rate');
    if (sub && (!token || sub.token === token)) clearAdminSub();
    try { renderCart(); } catch (_) {}
  }
  var old = document.getElementById('hoto-link-cancelled');
  if (old) old.parentNode.removeChild(old);
  var ov = document.createElement('div');
  ov.id = 'hoto-link-cancelled';
  ov.setAttribute('role', 'dialog');
  ov.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(20,30,20,.55);display:flex;align-items:center;justify-content:center;padding:20px;';
  var box = document.createElement('div');
  box.style.cssText = 'background:#fffdf7;max-width:420px;width:100%;border-radius:14px;padding:28px 26px;text-align:center;font-family:inherit;color:#2d3a2d;box-shadow:0 12px 40px rgba(0,0,0,.25);';
  var h = document.createElement('h3');
  h.textContent = expired ? 'This cart flew the coop 🐔' : 'This Link is no longer active.';
  h.style.cssText = 'margin:0 0 ' + (expired ? '12px' : '20px') + ';font-size:1.25rem;';
  var p = null;
  if (expired) {
    p = document.createElement('p');
    p.style.cssText = 'margin:0 0 22px;line-height:1.55;';
    var mail = document.createElement('a');
    mail.href = 'mailto:operations@heartoftexasorganics.com?subject=' + encodeURIComponent('Please reactivate my cart link');
    mail.textContent = 'operations@heartoftexasorganics.com';
    mail.style.cssText = 'color:#2f5d3a;font-weight:600;display:inline-block;font-size:0.92em;white-space:nowrap;';
    p.appendChild(document.createTextNode('Your order link waited 72 hours, and the hens got restless. Feel free to browse our offerings or contact '));
    p.appendChild(mail);
    p.appendChild(document.createTextNode(' to reactivate your cart link.'));
  }
  var b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'OK';
  b.style.cssText = 'background:#2f5d3a;color:#fff;border:none;border-radius:8px;padding:10px 28px;font-size:1rem;cursor:pointer;';
  b.onclick = function() { ov.parentNode.removeChild(ov); };
  box.appendChild(h); if (p) box.appendChild(p); box.appendChild(b);
  ov.appendChild(box);
  (document.body || document.documentElement).appendChild(ov);
}

// Restore cart from SMS abandon-link or admin cart link (?rc=TOKEN)
(function() {
  var params = new URLSearchParams(window.location.search);
  var rc = params.get('rc');
  if (!rc) return;
  fetch('/api/restore-cart?token=' + encodeURIComponent(rc))
    .then(function(r) {
      if (r.status === 410) return r.json().then(function(j) { return { _cancelled: true, error: j && j.error, expired: !!(j && j.expired) }; });
      return r.ok ? r.json() : null;
    })
    .then(function(d) {
      if (d && d._cancelled) {
        var url0 = new URL(window.location.href);
        url0.searchParams.delete('rc');
        window.history.replaceState({}, '', url0.toString());
        var show = function() { handleCancelledCartLink(rc, d.error, d.expired); };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
        return;
      }
      if (!d || !d.items || !d.items.length) return;

      // Subscription link — load items into cart, store metadata, open cart drawer
      if (d.subscription && d.subPrice && d.subName) {
        var subCart = { items: [] };
        d.items.forEach(function(item) {
          var pid = (item.id && PRODUCTS[item.id]) ? item.id :
            Object.keys(PRODUCTS).find(function(k) { return PRODUCTS[k].name === item.name; });
          var cartItem = { id: pid || item.id, qty: item.quantity || item.qty || 1, price: item.price != null ? item.price : (pid ? PRODUCTS[pid].price : 0) };
          if (!pid && item.name) cartItem.name = item.name;
          subCart.items.push(cartItem);
        });
        if (subCart.items.length) localStorage.setItem('hoto-cart', JSON.stringify(subCart));
        localStorage.setItem('hoto-admin-sub', JSON.stringify({ token: rc, subName: d.subName, subPrice: d.subPrice }));
        var url = new URL(window.location.href);
        url.searchParams.delete('rc');
        window.history.replaceState({}, '', url.toString());
        function launchSubCart() {
          var od = document.getElementById('cart-drawer');
          var oo = document.getElementById('cart-overlay');
          var oi = document.getElementById('cart-icon-btn');
          if (od) od.parentNode.removeChild(od);
          if (oo) oo.parentNode.removeChild(oo);
          if (oi) oi.parentNode.removeChild(oi);
          injectCartDrawer();
          injectCartIcon();
          renderCart();
          openCart();
        }
        if (window._hotoCartReady) {
          launchSubCart();
        } else {
          window._hotoRestorePending = launchSubCart;
        }
        return;
      }

      var cart = { items: [] };
      d.items.forEach(function(item) {
        // Prefer id-based lookup; fall back to name match; keep custom items with stored name
        var pid = (item.id && PRODUCTS[item.id]) ? item.id :
          Object.keys(PRODUCTS).find(function(k) { return PRODUCTS[k].name === item.name; });
        var itemId = pid || item.id;
        var cartItem = { id: itemId, qty: item.quantity || item.qty || 1, price: item.price != null ? item.price : (pid ? PRODUCTS[pid].price : 0), taxable: BUNDLE_IDS.has(itemId) ? false : !!item.taxable, free: !!item.free };
        if (!pid && item.name) cartItem.name = item.name;
        if (!cartItem.free && item.regularPrice > cartItem.price) cartItem.regularPrice = item.regularPrice;
        cart.items.push(cartItem);
      });
      if (cart.items.length) {
        localStorage.setItem('hoto-cart', JSON.stringify(cart));
        // Calculate discount cents — kept in closure so showRestoredCart can use it directly
        // (charged subtotal — free items contribute $0 even though their real price is shown to the customer)
        var chargedSubtotal = cart.items.reduce(function(s, i) { return s + (i.free ? 0 : (i.price || 0)) * i.qty; }, 0);
        var taxableSubtotal = cart.items.reduce(function(s, i) { return s + (i.taxable && !i.free ? (i.price || 0) * i.qty : 0); }, 0);
        var discCents = 0;
        if (d.discount && d.discount.amount > 0) {
          discCents = d.discount.type === 'percent'
            ? Math.round(chargedSubtotal * d.discount.amount / 100)
            : Math.round(d.discount.amount * 100);
        }
        var taxRatePct = d.taxRate || 0;
        var taxCents = taxRatePct > 0 ? Math.round(taxableSubtotal * taxRatePct / 100) : 0;
        localStorage.setItem('hoto-cart-tax-rate', String(taxRatePct));
        // One-time purchase link — clear any stale subscription state so
        // the cart doesn't inherit a previous box customizer session
        localStorage.removeItem('hoto-admin-sub');
        localStorage.removeItem('hoto-subscribe');
        // Store token so checkout can pass it to Stripe metadata for precise webhook matching
        localStorage.setItem('hoto-cart-link-token', rc);
        // Persist cart-link discount so checkout() picks it up via the normal promo path
        if (discCents > 0) {
          localStorage.setItem('hoto-promo-code', d.discount.label || 'Discount');
          localStorage.setItem('hoto-promo-amt', String(discCents));
        }
        var url = new URL(window.location.href);
        url.searchParams.delete('rc');
        window.history.replaceState({}, '', url.toString());
        function showRestoredCart() {
          // Rebuild drawer completely fresh
          ['cart-drawer','cart-overlay','cart-icon-btn'].forEach(function(id) {
            var el = document.getElementById(id);
            if (el) el.parentNode.removeChild(el);
          });
          injectCartDrawer();
          injectCartIcon();

          // Build cart content directly — bypass renderCart() to avoid any hidden failure
          var body = document.getElementById('cart-body');
          var cartData = getCart();
          if (body && cartData && cartData.items && cartData.items.length) {
            body.textContent = '';
            var wrap = document.createElement('div');
            wrap.className = 'cart-items';
            cartData.items.forEach(function(item) {
              var p = PRODUCTS[item.id];
              var displayName = (p && p.name) || item.name || item.id;
              var price = item.price || (p ? p.price : 0);
              var div = document.createElement('div');
              div.className = 'cart-item';
              div.dataset.id = item.id;
              if (p && p.image) {
                var img = document.createElement('img');
                img.className = 'cart-item__image'; img.src = p.image; img.alt = displayName;
                div.appendChild(img);
              }
              var info = document.createElement('div');
              info.className = 'cart-item__info';
              var nameEl = document.createElement('p');
              nameEl.className = 'cart-item__name'; nameEl.textContent = displayName;
              var priceEl = document.createElement('p');
              priceEl.className = 'cart-item__price';
              if (item.free) {
                var origPriceSpan = document.createElement('span');
                origPriceSpan.style.cssText = 'text-decoration:line-through;opacity:0.6;';
                origPriceSpan.textContent = '$' + (price / 100).toFixed(2);
                var freeSpan = document.createElement('span');
                freeSpan.style.color = '#2a7a2a';
                freeSpan.textContent = ' FREE';
                priceEl.appendChild(origPriceSpan);
                priceEl.appendChild(freeSpan);
              } else if (item.regularPrice > price) {
                appendSalePrice(priceEl, { regularPrice: item.regularPrice, price: price }, item.qty);
              } else {
                priceEl.textContent = '$' + (price / 100).toFixed(2);
              }
              var qtyRow = document.createElement('div');
              qtyRow.className = 'cart-item__qty';
              var minus = document.createElement('button'); minus.className='cart-qty-btn'; minus.textContent='−';
              minus.addEventListener('click', function() { updateQty(item.id, -1); });
              var qtyNum = document.createElement('span'); qtyNum.className='cart-qty-num'; qtyNum.textContent=item.qty;
              var plus = document.createElement('button'); plus.className='cart-qty-btn'; plus.textContent='+';
              plus.addEventListener('click', function() { updateQty(item.id, 1); });
              qtyRow.appendChild(minus); qtyRow.appendChild(qtyNum); qtyRow.appendChild(plus);
              info.appendChild(nameEl); info.appendChild(priceEl); info.appendChild(qtyRow);
              var removeBtn = document.createElement('button');
              removeBtn.className='cart-item__remove'; removeBtn.textContent='✕';
              removeBtn.addEventListener('click', function() { removeItem(item.id); });
              div.appendChild(info); div.appendChild(removeBtn);
              wrap.appendChild(div);

              // Delivery fee info card shown beneath the delivery item
              if (displayName.toLowerCase().startsWith('delivery fee')) {
                var dNote = document.createElement('div');
                dNote.style.cssText = 'margin:-4px 0 10px;padding:9px 12px;background:rgba(44,62,45,0.06);border-radius:6px;border-left:2px solid rgba(44,62,45,0.3);';
                var dTitle = document.createElement('p');
                dTitle.style.cssText = 'font-family:var(--font-sans);font-size:0.68rem;font-weight:700;color:#2C3E2D;margin:0 0 3px;';
                dTitle.textContent = '🚚 Delivery from our farm';
                var dAddr = document.createElement('p');
                dAddr.style.cssText = 'font-family:var(--font-sans);font-size:0.65rem;color:#888;margin:0 0 5px;line-height:1.6;';
                dAddr.textContent = '7678 E US Hwy 290, Johnson City, TX 78636';
                var dRates = document.createElement('p');
                dRates.style.cssText = 'font-family:var(--font-sans);font-size:0.65rem;color:#888;margin:0 0 5px;line-height:1.6;';
                dRates.textContent = '0–10 mi: Free  ·  11–20 mi: $15 flat  ·  20+ mi: $15 + $0.70/mi over 20';
                var dLink = document.createElement('a');
                dLink.href = 'https://www.google.com/maps/dir//7678+E+US+Highway+290,+Johnson+City,+TX+78636';
                dLink.target = '_blank';
                dLink.rel = 'noopener';
                dLink.style.cssText = 'font-family:var(--font-sans);font-size:0.65rem;color:#5a7a5a;text-decoration:underline;';
                dLink.textContent = 'Check your distance on Google Maps →';
                dNote.appendChild(dTitle);
                dNote.appendChild(dAddr);
                dNote.appendChild(dRates);
                dNote.appendChild(dLink);
                wrap.appendChild(dNote);
              }
            });
            var subtotal = cartData.items.reduce(function(s, i) { return s + (i.free ? 0 : (i.price || 0)) * i.qty; }, 0);
            var footer = document.createElement('div');
            footer.className = 'cart-footer';

            // Show discount row if one was set on this cart link
            var appliedDiscCents = (typeof discCents !== 'undefined' && discCents > 0) ? discCents : 0;
            var appliedDiscLabel = (d.discount && d.discount.label) ? d.discount.label : 'Discount';
            if (appliedDiscCents > 0) {
              var discRow = document.createElement('p');
              discRow.style.cssText = 'font-family:var(--font-sans);font-size:0.78rem;color:#2a7a2a;margin:0 0 6px;display:flex;justify-content:space-between;';
              var discLbl = document.createElement('span'); discLbl.textContent = appliedDiscLabel;
              var discAmt = document.createElement('span'); discAmt.textContent = '-$' + (appliedDiscCents / 100).toFixed(2);
              discRow.appendChild(discLbl); discRow.appendChild(discAmt);
              footer.appendChild(discRow);
            }

            // Show sales tax row if this cart link has taxable items
            var appliedTaxCents = (typeof taxCents !== 'undefined' && taxCents > 0) ? taxCents : 0;
            if (appliedTaxCents > 0) {
              var taxRow = document.createElement('p');
              taxRow.style.cssText = 'font-family:var(--font-sans);font-size:0.78rem;color:#888;margin:0 0 6px;display:flex;justify-content:space-between;';
              var taxLbl = document.createElement('span'); taxLbl.textContent = 'Sales Tax (' + taxRatePct + '%)';
              var taxAmt = document.createElement('span'); taxAmt.textContent = '$' + (appliedTaxCents / 100).toFixed(2);
              taxRow.appendChild(taxLbl); taxRow.appendChild(taxAmt);
              footer.appendChild(taxRow);
            }

            var displayTotal = subtotal - appliedDiscCents + appliedTaxCents;
            var totalRow = document.createElement('div');
            totalRow.className = 'cart-footer__total';
            var lbl = document.createElement('span'); lbl.textContent = (appliedDiscCents > 0 || appliedTaxCents > 0) ? 'Total' : 'Subtotal';
            var amt = document.createElement('span'); amt.id = 'cart-total';
            amt.textContent = '$' + (displayTotal / 100).toFixed(2);
            totalRow.appendChild(lbl); totalRow.appendChild(amt);
            var noteEl = document.createElement('p');
            noteEl.className = 'cart-footer__note';
            noteEl.textContent = 'Shipping calculated at checkout';
            var checkoutBtn = document.createElement('button');
            checkoutBtn.className = 'btn btn--dark cart-footer__checkout';
            checkoutBtn.id = 'cart-checkout';
            checkoutBtn.textContent = 'Proceed to Checkout';

            // If the admin already added a delivery fee line item in the Cart
            // Links builder, the fee and delivery decision are already final —
            // skip our own pickup/delivery + address modal entirely (which would
            // otherwise ask again AND let the server tack on a second, freshly
            // recalculated "Local Delivery Fee" line item plus its own $5-off
            // incentive on top of the one already included here).
            var hasPreloadedDeliveryFee = cartData.items.some(function(i) {
              return i.name && i.name.toLowerCase().indexOf('delivery fee') === 0;
            });

            // If sampler box is in the cart, show a customize prompt before checkout
            var hasSamplerInLink = cartData.items.some(function(i) { return i.id === 'sampler-box'; });
            if (hasSamplerInLink) {
              var _samplerCustomized = false;

              var customizeBtn = document.createElement('button');
              customizeBtn.style.cssText = 'width:100%;padding:12px;background:rgba(139,74,47,0.08);border:1.5px solid rgba(139,74,47,0.35);border-radius:8px;font-family:var(--font-sans);font-size:0.78rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#8B4A2F;cursor:pointer;margin-bottom:8px;';
              customizeBtn.textContent = 'Customize Your Box →';
              customizeBtn.addEventListener('click', function() {
                _samplerCustomized = true;
                if (!document.getElementById('box-customizer-overlay')) injectBoxCustomizer();
                openBoxCustomizer('sampler-box', 'The Farm Sampler Box', 14900);
              });

              checkoutBtn.addEventListener('click', function() {
                if (!_samplerCustomized) {
                  if (!document.getElementById('box-customizer-overlay')) injectBoxCustomizer();
                  openBoxCustomizer('sampler-box', 'The Farm Sampler Box', 14900);
                  _samplerCustomized = true;
                  return;
                }
                openOneTimeDeliveryChoice();
              });

              footer.appendChild(totalRow);
              footer.appendChild(noteEl);
              footer.appendChild(customizeBtn);
              footer.appendChild(checkoutBtn);
            } else {
              checkoutBtn.addEventListener('click', hasPreloadedDeliveryFee
                ? function() { checkout('delivery', null, null); }
                : openOneTimeDeliveryChoice);
              footer.appendChild(totalRow);
              footer.appendChild(noteEl);
              footer.appendChild(checkoutBtn);
            }
            body.appendChild(wrap);
            body.appendChild(footer);

            // Update badge
            var badge = document.getElementById('cart-count');
            if (badge) { badge.textContent = cartData.items.reduce(function(s,i){return s+i.qty;},0); badge.classList.add('has-items'); }
          }
          openCart();
        }
        if (window._hotoCartReady) {
          showRestoredCart();
        } else {
          window._hotoRestorePending = showRestoredCart;
        }
      }
    })
    .catch(function() {});
})();

// Event delegation for subscribe buttons — runs immediately, not gated on DOMContentLoaded
document.addEventListener('click', function(e) {
  const btn = e.target.closest('[data-sub-id]');
  if (!btn) return;
  // Ensure the box customizer overlay exists before trying to open it
  if (!document.getElementById('box-customizer-overlay')) injectBoxCustomizer();
  openBoxCustomizer(btn.dataset.subId, btn.dataset.subName, parseInt(btn.dataset.subPrice || '0', 10));
});

document.addEventListener('DOMContentLoaded', () => {
  try { injectCartDrawer(); } catch(e) { console.error('injectCartDrawer', e); }
  try { injectCartIcon(); } catch(e) { console.error('injectCartIcon', e); }
  try { injectSubscriberModal(); } catch(e) { console.error('injectSubscriberModal', e); }
  try { injectDeliveryModal(); } catch(e) { console.error('injectDeliveryModal', e); }
  try { injectPickupLocationModal(); } catch(e) { console.error('injectPickupLocationModal', e); }
  try { injectShipCalcModal(); } catch(e) { console.error('injectShipCalcModal', e); }
  try { injectAddressConfirmModal(); } catch(e) { console.error('injectAddressConfirmModal', e); }
  try { injectOrderDetailsModal(); } catch(e) { console.error('injectOrderDetailsModal', e); }
  try { injectBoxCustomizer(); } catch(e) { console.error('injectBoxCustomizer', e); }
  try { injectClearCartModal(); } catch(e) { console.error('injectClearCartModal', e); }
  try { injectChickenModal(); } catch(e) { console.error('injectChickenModal', e); }
  try { injectButterModal(); } catch(e) { console.error('injectButterModal', e); }
  try { renderCart(); } catch(e) { console.error('renderCart', e); }

  document.querySelectorAll('[data-add-to-cart]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.addToCart;
      if (id === 'whole-chicken')      { openChickenModal(); }
      else if (id === 'cultured-butter') { openButterModal(); }
      else if (id === 'seasonal-preserves') { openPreservesModal(); }
      else if (PRODUCTS[id]?.subPrice) { openSubPrompt(id); }
      else if (id === 'thanksgiving-turkey') {
        addItem(id);
        var smokeChk = document.getElementById('turkey-card-smoke');
        if (smokeChk && smokeChk.checked) addItem('addon-turkey-smoke');
      }
      else if (id === 'holiday-turkey-2027') {
        var tHol = document.querySelector('input[name="turkey-card-holiday"]:checked');
        if (tHol) addItem('turkey-' + tHol.value + '-2027');
      }
      else if (id === 'holiday-hen-rooster-2027') {
        var hHol  = document.querySelector('input[name="hen-card-holiday"]:checked');
        var hBird = document.querySelector('input[name="hen-card-bird"]:checked');
        if (hHol) addItem((hBird && hBird.value === 'rooster' ? 'rooster-' : 'hen-') + hHol.value + '-2027');
      }
      else if (id === 'thanksgiving-hen-rooster') {
        var birdSel = document.querySelector('input[name="hen-card-bird"]:checked');
        addItem(birdSel && birdSel.value === 'rooster' ? 'thanksgiving-rooster' : 'thanksgiving-hen');
        var henSmokeChk = document.getElementById('hen-card-smoke');
        if (henSmokeChk && henSmokeChk.checked && !getCart().items.some(function(i) { return i.id === 'addon-hen-smoke-request'; })) {
          addItem('addon-hen-smoke-request');
        }
      }
      else { addItem(id); }
    });
  });

  // Signal that cart is fully initialised — fire any pending restore from a cart link
  window._hotoCartReady = true;
  if (typeof window._hotoRestorePending === 'function') {
    window._hotoRestorePending();
    window._hotoRestorePending = null;
  }

  // Auto-open product flow when arriving via QR code scan
  const _qrStart = new URLSearchParams(window.location.search).get('start');
  if (_qrStart) {
    // Suppress popup overlays so QR visitors go straight to their box
    sessionStorage.setItem('turkeyPopupSeen', '1');
    sessionStorage.setItem('hoto_refresh_seen', '1');
  }
  if (_qrStart === 'sampler-box') {
    openBoxCustomizer('sampler-box', 'The Farm Sampler Box', 14900);
  } else if (_qrStart === 'chicken-bundle') {
    openBoxCustomizer('chicken-dinner-roll-bundle', 'Chicken & Dinner Roll Bundle', 9900);
  } else if (_qrStart === 'breakfast-bundle') {
    openBoxCustomizer('breakfast-bundle', 'Farm Breakfast Bundle', 7500);
  }
});
