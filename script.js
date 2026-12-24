(() => {
  'use strict';

  const CURRENCIES = {
    NGN: { symbol: '₦', rate: 1 },
    USD: { symbol: '$', rate: 1 / 1550 }
  };

  const SHIPPING_NGN = { lagos: 6500, global: 48000 };

  const CATEGORY_LABELS = {
    audio: 'Tech & Audio',
    home: 'Home',
    fashion: 'Fashion'
  };

  const PRODUCTS = [
    {
      id: 'zk-headphones',
      name: 'Arc Aluminum Headphones',
      category: 'audio',
      priceNGN: 420000,
      rating: 4.9,
      img: './assets/item-01.webp',
      cutout: './assets/cutout-01.webp',
      rowH: 315,
      short: 'Brushed silver ANC studio headphones',
      desc: 'Precision-milled anodized aluminum over-ear headphones engineered with adaptive noise cancellation, lambskin cushions, and 38-hour battery life.',
      material: 'Anodized aluminum, lambskin leather, memory foam',
      dims: '195 x 165 x 82 mm · 285 g',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Raw Silver', 'Warm Titanium', 'Graphite']
    },
    {
      id: 'zk-speaker',
      name: 'Mono Ceramic Speaker',
      category: 'audio',
      priceNGN: 295000,
      rating: 4.8,
      img: './assets/item-02.webp',
      cutout: './assets/cutout-02.webp',
      rowH: 345,
      short: '360-degree alabaster wireless speaker',
      desc: 'Cylindrical matte ceramic enclosure paired with a perforated aluminum acoustic grille delivering balanced room-filling sound via AirPlay and Bluetooth.',
      material: 'Slip-cast stoneware ceramic, brushed aluminum',
      dims: '124 mm diameter x 210 mm height',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Alabaster', 'Chalk Stone', 'Basalt']
    },
    {
      id: 'zk-dac',
      name: 'Kilo Desktop DAC Amp',
      category: 'audio',
      priceNGN: 345000,
      rating: 4.9,
      img: './assets/item-03.webp',
      cutout: './assets/cutout-03.webp',
      rowH: 205,
      short: 'Matte-black balanced headphone amp',
      desc: 'Solid CNC-machined matte aluminum desktop DAC and headphone stage featuring a weighted stepped volume dial and ultra-low noise floor.',
      material: 'CNC anodized 6061 aluminum',
      dims: '148 x 136 x 42 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Obsidian Black', 'Raw Silver']
    },
    {
      id: 'zk-earbuds',
      name: 'Pebble ANC Earbuds',
      category: 'audio',
      priceNGN: 195000,
      rating: 4.7,
      img: './assets/item-04.webp',
      cutout: './assets/cutout-04.webp',
      rowH: 215,
      short: 'Compact matte-slate wireless earbuds',
      desc: 'Sweat-resistant daily acoustic earbuds resting inside a smooth pocketable pebble charging case with Qi wireless charging.',
      material: 'Soft-touch polycarbonate, silicone tips',
      dims: '64 x 46 x 28 mm case',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Slate Grey', 'Mineral Sand']
    },
    {
      id: 'zk-kettle',
      name: 'Pour Cobalt Kettle',
      category: 'home',
      priceNGN: 185000,
      rating: 4.9,
      img: './assets/item-05.webp',
      cutout: './assets/cutout-05.webp',
      rowH: 320,
      short: 'Gooseneck kettle with walnut handle',
      desc: 'Counterbalanced gooseneck electric pour-over kettle coated in matte cobalt powder finish with degree-accurate hold control.',
      material: '304 stainless steel, American walnut',
      dims: '900 ml · 292 x 171 x 203 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Cobalt Matte', 'Obsidian', 'Alabaster']
    },
    {
      id: 'zk-lamp',
      name: 'Fluted Travertine Lamp',
      category: 'home',
      priceNGN: 265000,
      rating: 4.8,
      img: './assets/item-06.webp',
      cutout: './assets/cutout-06.webp',
      rowH: 375,
      short: 'Carved stone base and opal dome',
      desc: 'Architectural bedside and console lamp pairing a ribbed natural cream travertine column with a hand-blown frosted glass diffuser.',
      material: 'Honed travertine stone, acid-etched opal glass',
      dims: '185 mm diameter x 320 mm height',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Cream Travertine', 'Silver Travertine']
    },
    {
      id: 'zk-carafe',
      name: 'Atelier Pour-Over Set',
      category: 'home',
      priceNGN: 110000,
      rating: 4.6,
      img: './assets/item-07.webp',
      cutout: './assets/cutout-07.webp',
      rowH: 335,
      short: 'Ivory stoneware dripper and server',
      desc: 'Hand-thrown matte stoneware cone dripper nested cleanly atop a borosilicate thermal carafe sized for two morning pours.',
      material: 'Glazed stoneware, borosilicate glass',
      dims: '600 ml server · 118 x 195 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Raw Ivory', 'Speckled Ash']
    },
    {
      id: 'zk-clock',
      name: 'Meridian Desk Clock',
      category: 'home',
      priceNGN: 145000,
      rating: 4.5,
      img: './assets/item-08.webp',
      cutout: './assets/cutout-08.webp',
      rowH: 255,
      short: 'Brushed steel clock with cobalt hand',
      desc: 'Silent-sweep architectural timepiece machined from brushed stainless steel beneath domed smoked mineral glass.',
      material: 'Brushed steel, mineral glass',
      dims: '112 mm diameter x 48 mm depth',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Steel & Cobalt', 'Dark Gunmetal']
    },
    {
      id: 'zk-sweater',
      name: 'Fisherman Merino Knit',
      category: 'fashion',
      priceNGN: 215000,
      rating: 4.9,
      img: './assets/item-09.webp',
      cutout: './assets/cutout-09.webp',
      rowH: 285,
      short: 'Heavyweight heather-grey wool knit',
      desc: 'Dense 5-gauge ribbed fisherman sweater spun from extra-fine merino wool for breathable structure in Lagos evenings and cool transit.',
      material: '100% RWS extra-fine merino wool',
      dims: 'Sizes S, M, L, XL (relaxed fit)',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Heather Grey', 'Ink Navy', 'Oatmeal']
    },
    {
      id: 'zk-overshirt',
      name: 'Architectural Chore Shirt',
      category: 'fashion',
      priceNGN: 165000,
      rating: 4.7,
      img: './assets/item-10.webp',
      cutout: './assets/cutout-10.webp',
      rowH: 360,
      short: 'Slate-navy cotton twill overshirt',
      desc: 'Unlined utilitarian layer cut from brushed organic cotton twill with matte horn buttons and reinforced double patch pockets.',
      material: '100% organic cotton cavalry twill',
      dims: 'Sizes S, M, L, XL (boxy fit)',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Slate Navy', 'Stone Khaki']
    },
    {
      id: 'zk-tote',
      name: 'Transit Leather Weekender',
      category: 'fashion',
      priceNGN: 580000,
      rating: 4.9,
      img: './assets/item-11.webp',
      cutout: './assets/cutout-11.webp',
      rowH: 340,
      short: 'Full-grain matte-black travel tote',
      desc: 'Cabin-ready structured travel tote built from vegetable-tanned full-grain calfskin with rolled handles and brushed steel hardware.',
      material: 'Full-grain calfskin, cotton canvas lining',
      dims: '440 x 320 x 165 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Matte Black', 'Espresso']
    },
    {
      id: 'zk-eyewear',
      name: 'Axis Titanium Sunglasses',
      category: 'fashion',
      priceNGN: 240000,
      rating: 4.8,
      img: './assets/item-12.webp',
      cutout: './assets/cutout-12.webp',
      rowH: 190,
      short: 'Smoked-slate acetate and titanium',
      desc: 'Sculptural square sun frames combining Japanese translucent acetate fronts with spring-hinged titanium temples and UV400 lenses.',
      material: 'Bio-acetate, Grade-5 beta titanium',
      dims: '50-21-145 mm fit',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Smoked Slate', 'Tortoise Clear']
    }
  ];

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }

  const state = {
    lit: false,
    currency: 'NGN',
    category: 'all',
    search: '',
    promoApplied: false,
    shipTier: 'lagos',
    wishlist: new Set(loadJSON('zokora_wishlist_v1', [])),
    cart: loadJSON('zokora_cart_v1', [])
  };

  function formatMoney(ngn) {
    const cfg = CURRENCIES[state.currency];
    return cfg.symbol + Math.round(ngn * cfg.rate).toLocaleString('en-US');
  }

  let toastTimer = null;
  function notify(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2400);
  }

  // ===========================
  // NOCTA Opening Sequence
  // ===========================
  const curtain = document.getElementById('intro-curtain');
  const introBg = document.getElementById('intro-bg');
  const introLockup = document.getElementById('intro-lockup');
  const introWord = document.getElementById('intro-word');
  const introBar = document.getElementById('intro-bar');
  const introBarFill = document.getElementById('intro-bar-fill');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let introRaf = null;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeCurtain(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function finishIntroInstant() {
    if (introRaf) cancelAnimationFrame(introRaf);
    curtain.classList.add('is-done');
    curtain.hidden = true;
    document.body.classList.remove('is-intro');
    document.body.classList.add('intro-ready');
  }

  function playOpeningSequence() {
    if (reducedMotion) {
      finishIntroInstant();
      return;
    }
    if (introRaf) cancelAnimationFrame(introRaf);
    window.scrollTo({ top: 0, behavior: 'instant' });

    curtain.hidden = false;
    curtain.classList.remove('is-done');
    document.body.classList.add('is-intro');
    document.body.classList.remove('intro-ready');

    introBg.style.transform = 'translate3d(0, 0, 0)';
    introLockup.style.transform = 'translate(-50%, -50%) scale(1)';
    introWord.style.clipPath = 'inset(0 100% 0 0)';
    introBar.style.opacity = '1';
    introBarFill.style.transform = 'scaleX(0)';

    const headerBrand = document.getElementById('replay-brand');
    const brandRect = headerBrand.getBoundingClientRect();
    const startRect = introWord.getBoundingClientRect();
    const targetScale = Math.max(0.2, (brandRect.height * 0.85) / Math.max(1, startRect.height));
    const startCenterY = window.innerHeight / 2;
    const endCenterY = 28;
    const travelY = endCenterY - startCenterY;
    const startCenterX = window.innerWidth / 2;
    const endCenterX = brandRect.left + brandRect.width / 2;
    const travelX = endCenterX - startCenterX;

    const t0 = performance.now();

    function tick(now) {
      const elapsed = now - t0;

      if (elapsed <= 1150) {
        const p = easeInOutCubic(elapsed / 1150);
        introBarFill.style.transform = `scaleX(${p.toFixed(4)})`;
        introWord.style.clipPath = `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;
      } else {
        introBarFill.style.transform = 'scaleX(1)';
        introWord.style.clipPath = 'inset(0 0% 0 0)';
      }

      if (elapsed > 1150 && elapsed <= 1320) {
        introBar.style.opacity = String((1 - (elapsed - 1150) / 170).toFixed(3));
      } else if (elapsed > 1320) {
        introBar.style.opacity = '0';
      }

      if (elapsed > 1320) {
        const cp = Math.min(1, (elapsed - 1320) / 800);
        const e = easeCurtain(cp);
        const liftPx = -(window.innerHeight - 56) * e;
        introBg.style.transform = `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;
        const dx = travelX * e;
        const dy = travelY * e;
        const sc = 1 + (targetScale - 1) * e;
        introLockup.style.transform = `translate(calc(-50% + ${dx.toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px)) scale(${sc.toFixed(4)})`;

        if (cp >= 0.68 && !document.body.classList.contains('intro-ready')) {
          document.body.classList.add('intro-ready');
        }
      }

      if (elapsed < 2280) {
        introRaf = requestAnimationFrame(tick);
      } else {
        document.body.classList.remove('is-intro');
        document.body.classList.add('intro-ready');
        curtain.classList.add('is-done');
        setTimeout(() => { curtain.hidden = true; }, 280);
      }
    }

    introRaf = requestAnimationFrame(tick);
  }

  document.getElementById('replay-brand').addEventListener('click', playOpeningSequence);
  document.getElementById('footer-replay-btn').addEventListener('click', playOpeningSequence);

  // Synced ON / OFF Studio Lighting Toggle
  function setLighting(on) {
    state.lit = Boolean(on);
    document.body.classList.toggle('is-lit', state.lit);
    document.querySelectorAll('[data-light-toggle]').forEach((btn) => {
      btn.setAttribute('aria-checked', String(state.lit));
    });
    document.querySelectorAll('[data-light-label]').forEach((lbl) => {
      lbl.textContent = state.lit ? 'ON' : 'OFF';
    });
    if (window.__zokoraMotion) window.__zokoraMotion.wake();
  }

  document.querySelectorAll('[data-light-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => setLighting(!state.lit));
  });

  document.getElementById('explore-in-use-btn').addEventListener('click', () => {
    setLighting(true);
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Header search shortcut
  document.getElementById('header-search-btn').addEventListener('click', () => {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('search-input').focus(), 420);
  });

  function syncCounts() {
    document.querySelectorAll('[data-wish-count]').forEach((el) => {
      el.textContent = String(state.wishlist.size);
    });
    const totalQty = state.cart.reduce((s, x) => s + x.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(totalQty);
    });
  }

  function syncCurrency(curr) {
    state.currency = curr;
    document.getElementById('currency-toggle').textContent = curr === 'NGN' ? 'NGN ₦' : 'USD $';
    document.querySelectorAll('input[name="currency-mobile"]').forEach((r) => { r.checked = r.value === curr; });
    renderWishlist();
    renderCart();
    if (window.__zokoraMotion) window.__zokoraMotion.syncPrices();
  }

  document.getElementById('currency-toggle').addEventListener('click', () => {
    syncCurrency(state.currency === 'NGN' ? 'USD' : 'NGN');
  });
  document.querySelectorAll('input[name="currency-mobile"]').forEach((r) => {
    r.addEventListener('change', (e) => syncCurrency(e.target.value));
  });

  // Wishlist Drawer
  function toggleWishlist(id) {
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
      notify('Removed from saved objects');
    } else {
      state.wishlist.add(id);
      notify('Saved object');
    }
    saveJSON('zokora_wishlist_v1', Array.from(state.wishlist));
    syncCounts();
    renderWishlist();
    if (window.__zokoraMotion) window.__zokoraMotion.syncWish();
  }

  function renderWishlist() {
    const wrap = document.getElementById('wishlist-items');
    const items = PRODUCTS.filter((p) => state.wishlist.has(p.id));
    if (!items.length) {
      wrap.innerHTML = '<p class="cart-empty">No saved objects yet. Open any piece in Objects in Motion and tap Save to keep it here.</p>';
      return;
    }
    wrap.innerHTML = items.map((p) => `
      <div class="cart-row">
        <img src="${p.img}" alt="${p.name}" data-wish-open="${p.id}" style="cursor:pointer">
        <div>
          <h3 data-wish-open="${p.id}" style="cursor:pointer">${p.name}</h3>
          <p class="tabular-val">${formatMoney(p.priceNGN)}</p>
          <button type="button" class="pill-cta pill-dark pill-sm" data-wish-add="${p.id}">Add to bag</button>
        </div>
        <button type="button" class="rm-btn" data-wish-rm="${p.id}" aria-label="Remove ${p.name}">&times;</button>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-wish-open]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.wishOpen;
        closeDrawers();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (window.__zokoraMotion) window.__zokoraMotion.openById(id);
        }, 380);
      });
    });
    wrap.querySelectorAll('[data-wish-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRODUCTS.find((x) => x.id === btn.dataset.wishAdd);
        if (p) addToCart(p.id, p.finishes[0]);
      });
    });
    wrap.querySelectorAll('[data-wish-rm]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(btn.dataset.wishRm));
    });
  }

  // Cart & Drawers
  const cartDrawer = document.getElementById('cart-drawer');
  const wishDrawer = document.getElementById('wishlist-drawer');
  const scrim = document.getElementById('drawer-scrim');

  function closeDrawers() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    wishDrawer.classList.remove('is-open');
    wishDrawer.setAttribute('aria-hidden', 'true');
    scrim.hidden = true;
    document.body.style.overflow = '';
  }

  function openDrawer(drawer) {
    closeDrawers();
    scrim.hidden = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  document.getElementById('open-wishlist').addEventListener('click', () => {
    renderWishlist();
    openDrawer(wishDrawer);
  });
  document.getElementById('open-cart').addEventListener('click', () => {
    renderCart();
    openDrawer(cartDrawer);
  });
  document.getElementById('close-wishlist').addEventListener('click', closeDrawers);
  document.getElementById('close-cart').addEventListener('click', closeDrawers);
  scrim.addEventListener('click', closeDrawers);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (cartDrawer.classList.contains('is-open') || wishDrawer.classList.contains('is-open')) closeDrawers();
      else if (window.__zokoraMotion && window.__zokoraMotion.mode !== 'row') window.__zokoraMotion.close();
    }
  });

  function addToCart(id, finish) {
    const existing = state.cart.find((x) => x.id === id && x.finish === finish);
    if (existing) existing.qty += 1;
    else state.cart.push({ id, finish, qty: 1 });
    saveJSON('zokora_cart_v1', state.cart);
    syncCounts();
    renderCart();
    const p = PRODUCTS.find((x) => x.id === id);
    if (p) notify(`Added ${p.name} to bag`);
  }

  function renderCart() {
    const list = document.getElementById('cart-items');
    document.getElementById('ship-lagos-cost').textContent = formatMoney(SHIPPING_NGN.lagos);
    document.getElementById('ship-global-cost').textContent = formatMoney(SHIPPING_NGN.global);

    if (!state.cart.length) {
      list.innerHTML = '<p class="cart-empty">Your bag is empty. Select any object to add it to your order.</p>';
      document.getElementById('cart-subtotal').textContent = formatMoney(0);
      document.getElementById('discount-row').hidden = true;
      document.getElementById('cart-shipping').textContent = formatMoney(0);
      document.getElementById('cart-total').textContent = formatMoney(0);
      return;
    }

    let subNGN = 0;
    list.innerHTML = state.cart.map((row, idx) => {
      const p = PRODUCTS.find((x) => x.id === row.id);
      if (!p) return '';
      subNGN += p.priceNGN * row.qty;
      return `
        <div class="cart-row">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <h3>${p.name}</h3>
            <p>${row.finish} · <span class="tabular-val">${formatMoney(p.priceNGN)}</span></p>
            <div class="qty-box">
              <button type="button" data-qty-delta="-1" data-idx="${idx}" aria-label="Decrease quantity">-</button>
              <span class="tabular-val">${row.qty}</span>
              <button type="button" data-qty-delta="1" data-idx="${idx}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button type="button" class="rm-btn" data-rm-idx="${idx}" aria-label="Remove ${p.name}">&times;</button>
        </div>
      `;
    }).join('');

    list.querySelectorAll('[data-qty-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const d = Number(btn.dataset.qtyDelta);
        if (!state.cart[idx]) return;
        state.cart[idx].qty += d;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        saveJSON('zokora_cart_v1', state.cart);
        syncCounts();
        renderCart();
      });
    });
    list.querySelectorAll('[data-rm-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart.splice(Number(btn.dataset.rmIdx), 1);
        saveJSON('zokora_cart_v1', state.cart);
        syncCounts();
        renderCart();
      });
    });

    const discountNGN = state.promoApplied ? Math.round(subNGN * 0.1) : 0;
    const shipNGN = SHIPPING_NGN[state.shipTier];
    document.getElementById('cart-subtotal').textContent = formatMoney(subNGN);
    document.getElementById('discount-row').hidden = !state.promoApplied;
    document.getElementById('cart-discount').textContent = '-' + formatMoney(discountNGN);
    document.getElementById('cart-shipping').textContent = formatMoney(shipNGN);
    document.getElementById('cart-total').textContent = formatMoney(subNGN - discountNGN + shipNGN);
  }

  document.getElementById('promo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    const status = document.getElementById('promo-status');
    if (code === 'ZOKORA10') {
      state.promoApplied = true;
      status.textContent = 'ZOKORA10 applied: 10% off your subtotal.';
    } else {
      state.promoApplied = false;
      status.textContent = 'Invalid promo code. Try ZOKORA10.';
    }
    renderCart();
  });

  document.querySelectorAll('input[name="ship-tier"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.shipTier = e.target.value;
      renderCart();
    });
  });

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('chk-name');
    const email = document.getElementById('chk-email');
    const status = document.getElementById('order-status');
    if (!state.cart.length) {
      status.textContent = 'Add at least one object before checking out.';
      return;
    }
    if (!name.value.trim() || !email.value.trim() || !email.validity.valid) {
      status.textContent = 'Enter your name and a valid email address.';
      return;
    }
    const orderId = `ZKR-${Math.floor(100000 + Math.random() * 900000)}`;
    const emailVal = email.value.trim();
    state.cart = [];
    state.promoApplied = false;
    saveJSON('zokora_cart_v1', state.cart);
    syncCounts();
    renderCart();
    e.target.reset();
    document.getElementById('promo-status').textContent = '';
    status.textContent = `Order ${orderId} confirmed. Receipt simulated for ${emailVal}.`;
  });

  // Newsletter
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const status = document.getElementById('newsletter-status');
    if (!email.value.trim() || !email.validity.valid) {
      status.textContent = 'Enter a valid email address.';
      return;
    }
    status.textContent = 'Subscribed to Zokora release notes.';
    email.value = '';
  });

  // ===========================
  // Objects in Motion Interactive WebGL2 Gallery
  // ===========================
  function initMotionGallery() {
    const section = document.getElementById('catalog');
    const stage = document.getElementById('mg-stage');
    const canvas = document.getElementById('mg-gl');
    const room = document.getElementById('mg-room');
    const roomScrim = document.getElementById('mg-room-scrim');
    const chrome = document.getElementById('mg-chrome');
    const hoverLabel = document.getElementById('mg-hover-label');
    const emptyEl = document.getElementById('catalog-empty');
    const pdpWrap = document.getElementById('mg-pdp');
    const titleEl = document.getElementById('mg-pTitle');
    const metaEl = document.getElementById('mg-pMeta');
    const descEl = document.getElementById('mg-pDesc');
    const finishesWrap = document.getElementById('mg-finishes');
    const specsEl = document.getElementById('mg-pSpecs');
    const priceEl = document.getElementById('mg-pPrice');
    const wishBtn = document.getElementById('mg-wish-btn');
    const addBtn = document.getElementById('mg-add-btn');
    const card = document.getElementById('mg-card');
    const closeBtn = document.getElementById('mg-close');
    const shadow = document.getElementById('mg-shadow');
    const searchInput = document.getElementById('search-input');
    const resetBtn = document.getElementById('reset-filters-btn');
    const srList = document.getElementById('mg-sr-list');
    if (!section || !stage || !canvas || !room) return;

    const PLATE = {
      url: './assets/zokora-backdrop.webp',
      w: 1440,
      h: 810,
      px: 720,
      py: 584,
      refH: 380
    };
    const SLOT = 385;
    const OVER = 1.05;
    const TAU = 0.38;
    const T = { turn: [0, 0.72], ui: [0.58, 0.98], room: [0.78, 1.35], fly: [0.82, 1.58], title: [1.58, 2.02], card: [1.80, 2.30], end: 2.30 };
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const seg = (t, [a, b]) => clamp((t - a) / (b - a));
    const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const eo = (x) => 1 - Math.pow(1 - x, 3);
    const sine = (x) => -(Math.cos(Math.PI * x) - 1) / 2;

    let W = 0;
    let H = 0;
    let DPR = 1;
    let S = 1;
    let SI = 1;
    let BASE = 0;
    let mobile = false;

    let visibleItems = PRODUCTS.slice();
    let scroll = 0;
    let vel = 0;
    let dragging = false;
    let dragLocked = 'none';
    let downX = 0;
    let downY = 0;
    let lastX = 0;
    let lastT = 0;
    let moved = 0;
    let wheelTarget = null;
    let hoveredItem = null;
    let mode = 'row';
    let active = null;
    let activeFinish = '';
    let t0 = 0;
    let tl = 0;
    let from = null;
    let loadT = 0;
    let isVisible = false;
    let rafId = 0;
    let lastFrameTime = 0;
    let plateReady = false;
    let litVal = state.lit ? 1 : 0;

    const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, alpha: true, antialias: false });
    const rgl = room.getContext('webgl2', { premultipliedAlpha: true, alpha: false, antialias: false });
    if (!gl || !rgl) return;

    function layout() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w === 0 || h === 0) return;
      W = w;
      H = h;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      mobile = W <= 820 || H > W;
      S = Math.min(W / 1440, H / 900);
      SI = mobile ? Math.min((H / 900) * 0.64, W / 490) : S;
      BASE = mobile ? H - Math.max(66, H * 0.11) : H - 96 * S;
      stage.style.setProperty('--mg-u', S.toFixed(4) + 'px');
      stage.style.setProperty('--mg-ui', Math.max(0.76, Math.min(1.08, W / 1440)).toFixed(4) + 'px');
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      room.width = Math.round(W * DPR);
      room.height = Math.round(H * DPR);
      if (active) fitTitle(active);
      scheduleFrame();
    }

    function plateToScreen(x, y) {
      const sc = Math.max(W / PLATE.w, H / PLATE.h) * OVER;
      const dx = (W - PLATE.w * sc) * 0.5;
      const dy = (H - PLATE.h * sc) * 0.5;
      return { x: dx + x * sc, y: dy + y * sc, sc };
    }

    function localPoint(e) {
      const rect = stage.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    function compile(ctx, type, src) {
      const s = ctx.createShader(type);
      ctx.shaderSource(s, src);
      ctx.compileShader(s);
      if (!ctx.getShaderParameter(s, ctx.COMPILE_STATUS)) console.error(ctx.getShaderInfoLog(s));
      return s;
    }

    // Object WebGL2 program with 3D turn perspective warp + traveling specular sheen
    const VS = `#version 300 es
in vec2 p;
uniform vec4 r;
uniform vec2 res;
uniform vec4 uvr;
uniform float turn;
out vec2 uv;
out float vSheen;
void main() {
  vec2 local = p - vec2(0.5, 0.5);
  float ang = turn * 6.2831853;
  float cs = cos(ang);
  float sn = sin(ang);
  float sx = (cs >= 0.0 ? 1.0 : -1.0) * mix(0.18, 1.0, abs(cs));
  float persp = 1.0 + local.x * sn * 0.16;
  vec2 warped = vec2(local.x * sx, local.y * persp) + vec2(0.5, 0.5);
  vec2 px = r.xy + warped * r.zw;
  px.y -= sin(turn * 3.14159265) * r.w * 0.06;
  uv = uvr.xy + p * uvr.zw;
  vSheen = abs(sn);
  gl_Position = vec4(px / res * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;
}`;
    const FS = `#version 300 es
precision highp float;
in vec2 uv;
in float vSheen;
uniform sampler2D tex;
uniform float alpha;
uniform float lit;
uniform float turn;
out vec4 o;
void main() {
  vec4 c = texture(tex, uv);
  vec3 col = c.rgb * mix(1.0, 0.92, lit);
  col += vec3(0.08, 0.06, 0.025) * lit * c.a * (1.0 - uv.y * 0.6);
  float band = exp(-pow((uv.x - fract(turn * 1.35)) * 5.0, 2.0));
  col += vec3(0.24, 0.26, 0.30) * band * vSheen * c.a * 0.55;
  col *= mix(1.0, 0.80, vSheen);
  o = vec4(col * c.a, c.a) * alpha;
}`;
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const U = (n) => gl.getUniformLocation(prog, n);
    const u = { r: U('r'), res: U('res'), uvr: U('uvr'), tex: U('tex'), alpha: U('alpha'), lit: U('lit'), turn: U('turn') };
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1i(u.tex, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // Room WebGL2 depth-parallax program with smooth daylight / nocturnal spotlight shift
    const PX = { kx: 0.04, ky: 0.028, tau: 0.07, tx: 0, ty: 0, x: 0, y: 0 };
    if (reducedMotion) {
      PX.kx = 0;
      PX.ky = 0;
    }
    const RVS = `#version 300 es
in vec2 p; out vec2 sp; void main(){ sp = p; gl_Position = vec4(p * 2.0 - 1.0, 0, 1); gl_Position.y *= -1.0; }`;
    const RFS = `#version 300 es
precision highp float;
in vec2 sp;
uniform sampler2D plate, depth;
uniform vec2 res, off, plateSize, shift;
uniform float sc, lit;
out vec4 o;
vec2 toUV(vec2 px){ return (px - off) / sc / plateSize; }
void main(){
  vec2 px = sp * res;
  float d = texture(depth, toUV(px)).r;
  d = texture(depth, toUV(px - shift * d)).r;
  d = texture(depth, toUV(px - shift * d)).r;
  vec2 uv = toUV(px - shift * d);
  vec3 col = texture(plate, uv).rgb;
  vec2 spot = (uv - vec2(0.50, 0.62)) * vec2(1.45, 1.9);
  float pool = exp(-dot(spot, spot) * 2.6);
  vec3 nightCol = col * (0.20 + pool * 0.56) + vec3(0.11, 0.08, 0.036) * pool * 0.34;
  col = mix(col, nightCol, lit);
  o = vec4(col, 1.0);
}`;
    const rprog = rgl.createProgram();
    rgl.attachShader(rprog, compile(rgl, rgl.VERTEX_SHADER, RVS));
    rgl.attachShader(rprog, compile(rgl, rgl.FRAGMENT_SHADER, RFS));
    rgl.linkProgram(rprog);
    rgl.useProgram(rprog);
    const ru = (n) => rgl.getUniformLocation(rprog, n);
    const RU = { res: ru('res'), off: ru('off'), ps: ru('plateSize'), shift: ru('shift'), sc: ru('sc'), lit: ru('lit') };
    rgl.bindBuffer(rgl.ARRAY_BUFFER, rgl.createBuffer());
    rgl.bufferData(rgl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), rgl.STATIC_DRAW);
    const rloc = rgl.getAttribLocation(rprog, 'p');
    rgl.enableVertexAttribArray(rloc);
    rgl.vertexAttribPointer(rloc, 2, rgl.FLOAT, false, 0, 0);
    rgl.uniform1i(ru('plate'), 0);
    rgl.uniform1i(ru('depth'), 1);

    function rtex(unit, src) {
      const t = rgl.createTexture();
      rgl.activeTexture(rgl.TEXTURE0 + unit);
      rgl.bindTexture(rgl.TEXTURE_2D, t);
      rgl.texImage2D(rgl.TEXTURE_2D, 0, rgl.RGBA, rgl.RGBA, rgl.UNSIGNED_BYTE, src);
      rgl.texParameteri(rgl.TEXTURE_2D, rgl.TEXTURE_MIN_FILTER, rgl.LINEAR);
      rgl.texParameteri(rgl.TEXTURE_2D, rgl.TEXTURE_MAG_FILTER, rgl.LINEAR);
      rgl.texParameteri(rgl.TEXTURE_2D, rgl.TEXTURE_WRAP_S, rgl.CLAMP_TO_EDGE);
      rgl.texParameteri(rgl.TEXTURE_2D, rgl.TEXTURE_WRAP_T, rgl.CLAMP_TO_EDGE);
      return t;
    }

    // Feathered depth map matching zokora-backdrop.webp (1440x810 alabaster wall, cobalt glass panel, honed travertine plinth)
    function depthMap() {
      const c = document.createElement('canvas');
      c.width = 720;
      c.height = 405;
      const g = c.getContext('2d');
      g.scale(0.5, 0.5);
      const f = (v) => `rgb(${(v * 255) | 0},0,0)`;
      g.fillStyle = f(0.55); // alabaster plaster wall
      g.fillRect(0, 0, 1440, 810);
      g.fillStyle = f(0.82); // left architectural window reveal
      g.fillRect(0, 0, 108, 545);
      g.fillStyle = f(0.95); // right cobalt glass panel (deepest layer)
      g.fillRect(982, 0, 458, 810);
      const fl = g.createLinearGradient(0, 665, 0, 810);
      fl.addColorStop(0, f(0.36));
      fl.addColorStop(1, f(0.16));
      g.fillStyle = fl;
      g.fillRect(0, 665, 1440, 145);
      g.fillStyle = f(0.12); // travertine plinth top + slab + pedestal (moves least with product)
      g.fillRect(42, 522, 1356, 188);
      g.fillRect(288, 705, 864, 105);
      const o = document.createElement('canvas');
      o.width = 720;
      o.height = 405;
      const og = o.getContext('2d');
      og.filter = 'blur(5px)';
      og.drawImage(c, 0, 0);
      return o;
    }

    function alphaBox(src, sw, sh) {
      const w = 160;
      const h = Math.max(8, Math.round((160 * sh) / sw));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(src, 0, 0, w, h);
      const d = g.getImageData(0, 0, w, h).data;
      let x0 = w;
      let y0 = h;
      let x1 = 0;
      let y1 = 0;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (d[(y * w + x) * 4 + 3] > 20) {
            if (x < x0) x0 = x;
            if (x > x1) x1 = x;
            if (y < y0) y0 = y;
            if (y > y1) y1 = y;
          }
        }
      }
      if (x1 <= x0) return { x: 0, y: 0, w: 1, h: 1 };
      return { x: x0 / w, y: y0 / h, w: (x1 - x0 + 1) / w, h: (y1 - y0 + 1) / h };
    }

    function loadCutout(p) {
      return new Promise((res) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          p.box = alphaBox(img, img.naturalWidth, img.naturalHeight);
          p.aspect = img.naturalWidth / img.naturalHeight;
          p.tex = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, p.tex);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          res();
        };
        img.onerror = () => res();
        img.src = p.cutout;
      });
    }

    function rowRect(p, x, liftY = 0) {
      const h = p.rowH * SI;
      const w = (h * (p.box.w * p.aspect)) / p.box.h;
      return { x: x - w / 2, y: BASE - h - liftY, w, h };
    }

    function itemX(idx, k) {
      const n = visibleItems.length;
      if (n <= 2) {
        const spacing = SLOT * SI * 0.92;
        const start = W / 2 - ((n - 1) * spacing) / 2;
        return start + idx * spacing;
      }
      const P = n * SLOT * SI;
      let x = (idx * SLOT + 215) * SI + scroll;
      x = ((x % P) + P) % P;
      return x - P + k * P;
    }

    function roomRect(p) {
      const targetX = mobile ? PLATE.px : 650;
      const pt = plateToScreen(targetX, PLATE.py);
      const rawH = PLATE.refH * pt.sc * (p.rowH / 345);
      const h = mobile ? Math.min(rawH, H * 0.36) : Math.min(rawH, H * 0.56);
      const w = (h * (p.box.w * p.aspect)) / p.box.h;
      const bottomY = mobile ? Math.min(pt.y, H - 252) : pt.y;
      return { x: pt.x - w / 2, y: bottomY - h, w, h };
    }

    function drawObject(p, r, alpha, turnVal) {
      if (!p.tex || !p.box || alpha <= 0) return;
      const box = p.box;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, p.tex);
      gl.uniform4f(u.r, r.x * DPR, r.y * DPR, r.w * DPR, r.h * DPR);
      gl.uniform4f(u.uvr, box.x, box.y, box.w, box.h);
      gl.uniform1f(u.alpha, alpha);
      gl.uniform1f(u.lit, litVal);
      gl.uniform1f(u.turn, turnVal);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    function lerpRect(a, b, tx, ty, ts, lift) {
      const w = a.w + (b.w - a.w) * ts;
      const h = a.h + (b.h - a.h) * ts;
      const cx = a.x + a.w / 2 + (b.x + b.w / 2 - a.x - a.w / 2) * tx;
      const by = a.y + a.h + (b.y + b.h - a.y - a.h) * ty - lift;
      return { x: cx - w / 2, y: by - h, w, h };
    }

    function parallax(dt) {
      const k = 1 - Math.exp(-dt / PX.tau);
      PX.x += (PX.tx - PX.x) * k;
      PX.y += (PX.ty - PX.y) * k;
      return { x: -PX.kx * PX.x, y: -PX.ky * PX.y };
    }

    function drawRoom(alpha, sh) {
      if (!plateReady || alpha <= 0) return;
      const pt = plateToScreen(0, 0);
      rgl.viewport(0, 0, room.width, room.height);
      rgl.uniform2f(RU.res, W, H);
      rgl.uniform2f(RU.off, pt.x, pt.y);
      rgl.uniform2f(RU.ps, PLATE.w, PLATE.h);
      rgl.uniform1f(RU.sc, pt.sc);
      rgl.uniform2f(RU.shift, sh.x, sh.y);
      rgl.uniform1f(RU.lit, litVal);
      rgl.drawArrays(rgl.TRIANGLE_STRIP, 0, 4);
    }

    function scheduleFrame() {
      if (!rafId) rafId = requestAnimationFrame(frame);
    }

    function wake() {
      scheduleFrame();
    }

    function frame(now) {
      rafId = 0;
      if (!W || !H) return;
      const dt = lastFrameTime ? Math.min(0.05, (now - lastFrameTime) / 1000) : 0.016;
      lastFrameTime = now;

      const litTarget = state.lit ? 1 : 0;
      const litDiff = Math.abs(litTarget - litVal);
      if (reducedMotion) litVal = litTarget;
      else litVal += (litTarget - litVal) * (1 - Math.exp(-dt / 0.14));

      if (!loadT && PRODUCTS.every((p) => p.box)) loadT = now;

      if (mode === 'row' && !dragging && visibleItems.length > 2) {
        if (wheelTarget !== null) {
          const d = wheelTarget - scroll;
          scroll += d * (1 - Math.exp(-dt / 0.16));
          if (Math.abs(d) < 0.3) wheelTarget = null;
        } else if (Math.abs(vel) > 1) {
          scroll += vel * dt;
          vel *= Math.exp(-dt / TAU);
        } else {
          vel = 0;
        }
      }

      let t = tl;
      if (mode === 'opening') {
        tl = Math.min(T.end, (now - t0) / 1000);
        t = tl;
        if (tl >= T.end) setMode('open');
      } else if (mode === 'closing') {
        tl = Math.max(T.turn[1], T.end - ((now - t0) / 1000) * 1.15);
        t = tl;
        if (tl <= T.turn[1]) setMode('row');
      } else if (mode === 'open') {
        t = T.end;
      } else {
        t = 0;
      }
      if (reducedMotion && (mode === 'opening' || mode === 'closing')) {
        t = mode === 'opening' ? T.end : 0;
        setMode(mode === 'opening' ? 'open' : 'row');
      }

      const ui = 1 - eo(seg(t, T.ui));
      const roomA = sine(seg(t, T.room));
      const titleA = eo(seg(t, T.title));
      const cardA = eo(seg(t, T.card));
      const intro = loadT ? (reducedMotion ? 1 : eo(clamp((now - loadT) / 900))) : 0;

      room.style.opacity = roomA.toFixed(3);
      roomScrim.style.opacity = roomA.toFixed(3);
      const sh = parallax(dt);
      drawRoom(roomA, sh);
      const fg = { x: sh.x * 0.12 * roomA, y: sh.y * 0.12 * roomA };

      chrome.style.opacity = (ui * intro).toFixed(3);
      chrome.style.visibility = ui < 0.02 ? 'hidden' : 'visible';
      titleEl.style.opacity = titleA.toFixed(3);
      titleEl.style.transform = `translateY(${((1 - titleA) * 18 * S).toFixed(1)}px)`;
      card.style.opacity = cardA.toFixed(3);
      closeBtn.style.opacity = cardA.toFixed(3);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.res, canvas.width, canvas.height);

      if (loadT && visibleItems.length > 0) {
        const copies = visibleItems.length <= 2 ? [0] : [0, 1, 2];
        for (let idx = 0; idx < visibleItems.length; idx++) {
          const p = visibleItems[idx];
          if (!p.box) continue;
          if (p === active && mode !== 'row') continue;
          for (const k of copies) {
            const x = itemX(idx, k);
            const isHov = mode === 'row' && hoveredItem === p;
            const r = rowRect(p, x, isHov ? 10 * S : 0);
            if (r.x > W + 40 || r.x + r.w < -40) continue;
            const rise = (1 - intro) * 36 * SI;
            drawObject(p, { x: r.x, y: r.y + rise, w: r.w, h: r.h }, ui * intro, 0);
          }
        }
        if (active && mode !== 'row' && active.box) {
          const a = from;
          const b = roomRect(active);
          const ft = seg(t, T.fly);
          const tx = eio(seg(t, [T.fly[0], T.fly[1] - 0.05]));
          const ty = eio(ft);
          const ts = eio(seg(t, [T.fly[0] + 0.04, T.fly[1]]));
          const lift = Math.pow(Math.sin(Math.PI * Math.pow(ft, 0.8)), 1.4) * 62 * S;
          const r = lerpRect(a, b, tx, ty, ts, lift);
          r.x += fg.x;
          r.y += fg.y;
          const turnVal = mode === 'opening' && !reducedMotion ? sine(seg(t, T.turn)) : 0;
          drawObject(active, r, 1, turnVal);
          const sa = roomA * Math.pow(seg(t, [T.fly[1] - 0.25, T.fly[1]]), 2);
          shadow.style.opacity = sa.toFixed(3);
          shadow.style.left = `${(r.x + r.w * 0.08).toFixed(1)}px`;
          shadow.style.top = `${(r.y + r.h - r.w * 0.05).toFixed(1)}px`;
          shadow.style.width = `${(r.w * 0.84).toFixed(1)}px`;
          shadow.style.height = `${(r.w * 0.1).toFixed(1)}px`;
        } else {
          shadow.style.opacity = '0';
        }
      } else {
        shadow.style.opacity = '0';
      }

      if (isVisible || mode !== 'row' || litDiff > 0.005) scheduleFrame();
      else lastFrameTime = 0;
    }

    function setMode(m) {
      mode = m;
      stage.classList.toggle('open', m === 'open' || m === 'opening');
      pdpWrap.setAttribute('aria-hidden', m === 'row' ? 'true' : 'false');
      if (m === 'row') {
        active = null;
        stage.classList.remove('over');
      } else {
        hoverLabel.classList.remove('is-on');
      }
      if (m === 'open') closeBtn.focus({ preventScroll: true });
      scheduleFrame();
    }

    function syncWishBtn() {
      if (!active) return;
      const saved = state.wishlist.has(active.id);
      wishBtn.classList.toggle('is-saved', saved);
      wishBtn.setAttribute('aria-pressed', String(saved));
      wishBtn.textContent = saved ? 'Saved' : 'Save';
    }

    function syncPrices() {
      if (active) priceEl.textContent = formatMoney(active.priceNGN);
      if (hoveredItem && mode === 'row') {
        hoverLabel.textContent = `${hoveredItem.name} · ${formatMoney(hoveredItem.priceNGN)}`;
      }
    }

    function fitTitle(p) {
      titleEl.style.fontSize = '';
      if (!p || !p.box || !W) return;
      const stageRect = stage.getBoundingClientRect();
      const r = titleEl.getBoundingClientRect();
      const relLeft = r.left - stageRect.left;
      const max = mobile ? W - 32 : Math.max(180, roomRect(p).x - 28 * S - relLeft);
      if (r.width > max) {
        const curSize = parseFloat(getComputedStyle(titleEl).fontSize);
        titleEl.style.fontSize = Math.max(26, (curSize * max) / r.width).toFixed(1) + 'px';
      }
    }

    function openItem(p, idx, k) {
      if (mode !== 'row' || !p || !p.box) return;
      vel = 0;
      wheelTarget = null;
      active = p;
      activeFinish = p.finishes[0];
      from = rowRect(p, itemX(idx, k));
      titleEl.textContent = p.name;
      metaEl.textContent = `${CATEGORY_LABELS[p.category] || p.category} · ${p.rating.toFixed(1)} rated`;
      descEl.textContent = p.desc;
      specsEl.textContent = `${p.material} · ${p.dims}`;
      priceEl.textContent = formatMoney(p.priceNGN);
      finishesWrap.innerHTML = p.finishes.map((fn, i) => `
        <button type="button" class="mg-finish-btn" data-finish="${fn}" aria-pressed="${i === 0 ? 'true' : 'false'}">${fn}</button>
      `).join('');
      finishesWrap.querySelectorAll('.mg-finish-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFinish = btn.dataset.finish;
          finishesWrap.querySelectorAll('.mg-finish-btn').forEach((b) => {
            b.setAttribute('aria-pressed', String(b === btn));
          });
        });
      });
      syncWishBtn();
      fitTitle(p);
      t0 = performance.now();
      tl = 0;
      setMode('opening');
    }

    function openById(id) {
      const idx = visibleItems.findIndex((x) => x.id === id);
      if (idx >= 0) {
        openItem(visibleItems[idx], idx, visibleItems.length <= 2 ? 0 : 1);
        return;
      }
      // Reset filters if saved item isn't currently visible
      applyFilters('all', '');
      const fullIdx = visibleItems.findIndex((x) => x.id === id);
      if (fullIdx >= 0) openItem(visibleItems[fullIdx], fullIdx, 1);
    }

    function nearestCopyX(p) {
      const idx = visibleItems.indexOf(p);
      if (idx < 0) return W / 2;
      if (visibleItems.length <= 2) return itemX(idx, 0);
      let best = 0;
      let bd = 1e9;
      for (let k = 0; k < 3; k++) {
        const x = itemX(idx, k);
        const d = Math.abs(x - (from ? from.x + from.w / 2 : W / 2));
        if (d < bd) {
          bd = d;
          best = x;
        }
      }
      return best;
    }

    function closeItem() {
      if (mode !== 'open' && mode !== 'opening') return;
      from = rowRect(active, nearestCopyX(active));
      t0 = performance.now() - ((T.end - Math.max(tl, T.turn[1])) / 1.15) * 1000;
      tl = Math.max(tl, T.turn[1]);
      setMode('closing');
    }

    function hit(px, py) {
      if (!visibleItems.length) return null;
      const copies = visibleItems.length <= 2 ? [0] : [0, 1, 2];
      for (let idx = visibleItems.length - 1; idx >= 0; idx--) {
        const p = visibleItems[idx];
        if (!p.box) continue;
        for (const k of copies) {
          const r = rowRect(p, itemX(idx, k));
          if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return [p, idx, k];
        }
      }
      return null;
    }

    function applyFilters(cat, query) {
      state.category = cat;
      state.search = query;
      document.querySelectorAll('input[name="cat-filter"]').forEach((r) => { r.checked = r.value === cat; });
      if (searchInput && searchInput.value !== query) searchInput.value = query;
      const q = query.trim().toLowerCase();
      visibleItems = PRODUCTS.filter((it) => {
        if (cat !== 'all' && it.category !== cat) return false;
        if (q && !(`${it.name} ${it.short} ${it.material} ${it.category}`.toLowerCase().includes(q))) return false;
        return true;
      });
      scroll = 0;
      vel = 0;
      wheelTarget = null;
      hoveredItem = null;
      hoverLabel.classList.remove('is-on');
      if (mode !== 'row') setMode('row');
      emptyEl.hidden = visibleItems.length > 0;
      scheduleFrame();
    }

    document.querySelectorAll('input[name="cat-filter"]').forEach((r) => {
      r.addEventListener('change', (e) => applyFilters(e.target.value, state.search));
    });
    if (searchInput) {
      searchInput.addEventListener('input', (e) => applyFilters(state.category, e.target.value));
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => applyFilters('all', ''));
    }

    // Input handlers (container-scoped, vertical scroll friendly)
    stage.addEventListener('pointerdown', (e) => {
      if (mode !== 'row' || e.target.closest('.mg-topbar, #mg-card, #mg-close, #catalog-empty')) return;
      const pt = localPoint(e);
      dragging = true;
      dragLocked = e.pointerType === 'mouse' ? 'x' : 'none';
      moved = 0;
      downX = lastX = pt.x;
      downY = pt.y;
      lastT = performance.now();
      vel = 0;
      wheelTarget = null;
      if (dragLocked === 'x' && visibleItems.length > 2) {
        stage.setPointerCapture(e.pointerId);
        stage.classList.add('dragging');
      }
    });

    stage.addEventListener('pointermove', (e) => {
      const pt = localPoint(e);
      if (e.pointerType === 'mouse') {
        PX.tx = pt.x - W / 2;
        PX.ty = pt.y - H / 2;
      }
      if (dragging) {
        if (dragLocked === 'none') {
          const adx = Math.abs(pt.x - downX);
          const ady = Math.abs(pt.y - downY);
          if (ady > 8 && ady > adx) {
            dragging = false;
            dragLocked = 'y';
            return;
          }
          if (adx > 6) {
            dragLocked = 'x';
            if (visibleItems.length > 2) {
              try { stage.setPointerCapture(e.pointerId); } catch (_) {}
              stage.classList.add('dragging');
            }
          } else {
            return;
          }
        }
        const nowT = performance.now();
        const dx = pt.x - lastX;
        const dts = Math.max(1, nowT - lastT) / 1000;
        if (visibleItems.length > 2) {
          scroll += dx;
          vel = vel * 0.6 + (dx / dts) * 0.4;
        }
        moved = Math.max(moved, Math.abs(pt.x - downX));
        lastX = pt.x;
        lastT = nowT;
        hoveredItem = null;
        hoverLabel.classList.remove('is-on');
        scheduleFrame();
      } else if (mode === 'row' && !e.target.closest('.mg-topbar, #mg-card, #mg-close, #catalog-empty')) {
        const h = hit(pt.x, pt.y);
        hoveredItem = h ? h[0] : null;
        stage.classList.toggle('over', !!hoveredItem);
        if (hoveredItem) {
          hoverLabel.textContent = `${hoveredItem.name} · ${formatMoney(hoveredItem.priceNGN)}`;
          hoverLabel.classList.add('is-on');
        } else {
          hoverLabel.classList.remove('is-on');
        }
        scheduleFrame();
      }
    });

    stage.addEventListener('pointerleave', () => {
      PX.tx = 0;
      PX.ty = 0;
      hoveredItem = null;
      hoverLabel.classList.remove('is-on');
      stage.classList.remove('over');
    });

    const handleUp = (e) => {
      if (!dragging) return;
      dragging = false;
      dragLocked = 'none';
      stage.classList.remove('dragging');
      if (performance.now() - lastT > 80) vel = 0;
      if (moved < 6) {
        vel = 0;
        const pt = localPoint(e);
        const h = hit(pt.x, pt.y);
        if (h) openItem(h[0], h[1], h[2]);
      }
      scheduleFrame();
    };
    stage.addEventListener('pointerup', handleUp);
    stage.addEventListener('pointercancel', handleUp);

    // Horizontal wheel only so vertical page scroll never traps
    stage.addEventListener('wheel', (e) => {
      if (mode !== 'row' || visibleItems.length <= 2) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        wheelTarget = (wheelTarget ?? scroll) - e.deltaX * (e.deltaMode === 1 ? 32 : 1);
        vel = 0;
        scheduleFrame();
      }
    }, { passive: false });

    closeBtn.addEventListener('click', closeItem);
    wishBtn.addEventListener('click', () => { if (active) toggleWishlist(active.id); });
    addBtn.addEventListener('click', () => {
      if (!active) return;
      addToCart(active.id, activeFinish);
      openDrawer(cartDrawer);
    });

    window.addEventListener('keydown', (e) => {
      if (mode !== 'row') return;
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (!stage.matches(':hover') && !stage.contains(document.activeElement)) return;
      if (e.key === 'ArrowRight' && visibleItems.length > 2) {
        wheelTarget = (wheelTarget ?? scroll) - SLOT * SI;
        scheduleFrame();
      } else if (e.key === 'ArrowLeft' && visibleItems.length > 2) {
        wheelTarget = (wheelTarget ?? scroll) + SLOT * SI;
        scheduleFrame();
      } else if (e.key === 'Enter' && document.activeElement === stage && visibleItems.length > 0) {
        let best = null;
        let bd = 1e9;
        const copies = visibleItems.length <= 2 ? [0] : [0, 1, 2];
        for (let idx = 0; idx < visibleItems.length; idx++) {
          for (const k of copies) {
            const d = Math.abs(itemX(idx, k) - W / 2);
            if (d < bd) {
              bd = d;
              best = [visibleItems[idx], idx, k];
            }
          }
        }
        if (best) openItem(best[0], best[1], best[2]);
      }
    });

    if (srList) {
      PRODUCTS.forEach((p) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'listitem');
        b.textContent = `${p.name}, ${formatMoney(p.priceNGN)}`;
        b.addEventListener('click', () => openById(p.id));
        srList.appendChild(b);
      });
    }

    const plateImg = new Image();
    plateImg.onload = () => {
      rtex(0, plateImg);
      rtex(1, depthMap());
      plateReady = true;
      scheduleFrame();
    };
    plateImg.src = PLATE.url;

    if (typeof IntersectionObserver === 'function') {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            lastFrameTime = 0;
            scheduleFrame();
          }
        });
      }, { rootMargin: '250px 0px' });
      io.observe(section);
    } else {
      isVisible = true;
    }

    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(layout).observe(stage);
    }
    window.addEventListener('resize', layout, { passive: true });

    layout();
    Promise.all(PRODUCTS.map(loadCutout)).then(() => {
      if (!loadT) loadT = performance.now();
      scheduleFrame();
    });

    window.__zokoraMotion = {
      openById,
      open: (i) => {
        const p = visibleItems[i];
        if (p) openItem(p, i, visibleItems.length <= 2 ? 0 : 1);
      },
      close: closeItem,
      syncPrices,
      syncWish: syncWishBtn,
      wake,
      get mode() { return mode; },
      get count() { return visibleItems.length; },
      rects: () => {
        const copies = visibleItems.length <= 2 ? [0] : [0, 1, 2];
        return visibleItems.flatMap((p, idx) => p.box ? copies.map((k) => ({ id: p.id, k, ...rowRect(p, itemX(idx, k)) })) : []).filter((r) => r.x + r.w > 0 && r.x < W);
      }
    };
  }

  // Giant Footer Wordmark
  const wordmarkEl = document.getElementById('giant-wordmark');
  function sizeWordmark() {
    if (!wordmarkEl || !wordmarkEl.parentElement) return;
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:400 100px/0.88 "Jost",sans-serif;letter-spacing:0.1em';
    probe.textContent = 'ZOKORA';
    document.body.append(probe);
    const ratio = probe.getBoundingClientRect().width / 100;
    probe.remove();
    const cs = getComputedStyle(wordmarkEl.parentElement);
    const avail = wordmarkEl.parentElement.clientWidth - parseFloat(cs.paddingLeft || '0') - parseFloat(cs.paddingRight || '0');
    const fit = (Math.max(180, avail) * 0.94) / Math.max(1, ratio);
    wordmarkEl.style.fontSize = `${Math.max(40, Math.min(fit, 220))}px`;
  }
  sizeWordmark();
  document.fonts.ready.then(sizeWordmark);
  window.addEventListener('resize', sizeWordmark, { passive: true });

  // Boot
  syncCounts();
  renderWishlist();
  renderCart();
  initMotionGallery();
  playOpeningSequence();
})();
