(() => {
  'use strict';

  const CURRENCIES = {
    NGN: { symbol: '₦', rate: 1, maxPrice: 650000, step: 25000 },
    USD: { symbol: '$', rate: 1 / 1550, maxPrice: 420, step: 20 }
  };

  const SHIPPING_NGN = { lagos: 6500, global: 48000 };

  const PRODUCTS = [
    {
      id: 'zk-headphones',
      name: 'Arc Aluminum Headphones',
      category: 'audio',
      priceNGN: 420000,
      rating: 4.9,
      img: './assets/item-01.webp',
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
    maxPriceNGN: 650000,
    minRating: 0,
    promoApplied: false,
    shipTier: 'lagos',
    wishlist: new Set(loadJSON('zokora_wishlist_v1', [])),
    cart: loadJSON('zokora_cart_v1', []),
    qvId: null,
    qvFinish: ''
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
    const targetDy = (window.innerWidth <= 900 ? 0 : 0);
    const startCenterY = window.innerHeight / 2;
    const endCenterY = 28;
    const travelY = endCenterY - startCenterY;
    const startCenterX = window.innerWidth / 2;
    const endCenterX = brandRect.left + brandRect.width / 2;
    const travelX = endCenterX - startCenterX;

    const t0 = performance.now();

    function tick(now) {
      const elapsed = now - t0;

      // Phase 1: 0..1150ms, wordmark unclips cleanly left-to-right synced to loading bar
      if (elapsed <= 1150) {
        const p = easeInOutCubic(elapsed / 1150);
        introBarFill.style.transform = `scaleX(${p.toFixed(4)})`;
        introWord.style.clipPath = `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;
      } else {
        introBarFill.style.transform = 'scaleX(1)';
        introWord.style.clipPath = 'inset(0 0% 0 0)';
      }

      // Phase 2: 1150..1320ms, hairline dissolves out
      if (elapsed > 1150 && elapsed <= 1320) {
        introBar.style.opacity = String((1 - (elapsed - 1150) / 170).toFixed(3));
      } else if (elapsed > 1320) {
        introBar.style.opacity = '0';
      }

      // Phase 3: 1320..2120ms, black curtain rises to 56px header, wordmark lands in nav center
      if (elapsed > 1320) {
        const cp = Math.min(1, (elapsed - 1320) / 800);
        const e = easeCurtain(cp);
        const liftPx = -(window.innerHeight - 56) * e;
        introBg.style.transform = `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;
        const dx = travelX * e;
        const dy = (travelY + targetDy) * e;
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

  // Waterfall Catalog Render & Observer
  const catalogGrid = document.getElementById('catalog-grid');
  const catalogCount = document.getElementById('catalog-count');
  const catalogEmpty = document.getElementById('catalog-empty');
  const searchInput = document.getElementById('search-input');
  const priceRange = document.getElementById('price-range');
  const priceLabel = document.getElementById('price-ceiling-label');
  const ratingSelect = document.getElementById('rating-select');

  const tileObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        tileObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  function syncCounts() {
    document.querySelectorAll('[data-wish-count]').forEach((el) => {
      el.textContent = String(state.wishlist.size);
    });
    const totalQty = state.cart.reduce((s, x) => s + x.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(totalQty);
    });
  }

  function renderCatalog() {
    const q = state.search.trim().toLowerCase();
    const filtered = PRODUCTS.filter((it) => {
      if (state.category !== 'all' && it.category !== state.category) return false;
      if (it.priceNGN > state.maxPriceNGN) return false;
      if (it.rating < state.minRating) return false;
      if (q && !(`${it.name} ${it.short} ${it.material} ${it.category}`.toLowerCase().includes(q))) return false;
      return true;
    });

    catalogCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'object' : 'objects'}`;
    catalogEmpty.hidden = filtered.length > 0;

    catalogGrid.innerHTML = filtered.map((it, i) => {
      const saved = state.wishlist.has(it.id);
      const col = i % 4;
      return `
        <article class="gallery-tile ${reducedMotion ? 'is-inview' : ''}" style="--col:${col}">
          <div class="tile-plate" data-open-qv="${it.id}">
            <img src="${it.img}" alt="${it.name}" loading="lazy">
            <div class="tile-actions ${saved ? 'has-saved' : ''}">
              <button type="button" class="tile-icon-btn ${saved ? 'is-saved' : ''}" data-wish-id="${it.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove from saved' : 'Save object'}: ${it.name}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M12 21s-7.5-4.7-9.6-9.2C.9 8.4 3.1 5 6.8 5c2.2 0 3.9 1.2 5.2 2.8C13.3 6.2 15 5 17.2 5c3.7 0 5.9 3.4 4.4 6.8C19.5 16.3 12 21 12 21z"></path>
                </svg>
              </button>
              <button type="button" class="tile-icon-btn" data-quick-add="${it.id}" aria-label="Quick add ${it.name} to bag">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M12 5v14M5 12h14"></path>
                </svg>
              </button>
            </div>
          </div>
          <div class="tile-info" data-open-qv="${it.id}">
            <h3>${it.name}</h3>
            <span class="tile-price tabular-val">${formatMoney(it.priceNGN)}</span>
          </div>
          <p class="tile-sub">${it.short}</p>
        </article>
      `;
    }).join('');

    catalogGrid.querySelectorAll('.gallery-tile').forEach((tile) => {
      if (!reducedMotion) tileObserver.observe(tile);
    });
    catalogGrid.querySelectorAll('[data-open-qv]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.tile-actions')) return;
        openQV(el.dataset.openQv);
      });
    });
    catalogGrid.querySelectorAll('[data-wish-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.wishId);
      });
    });
    catalogGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = PRODUCTS.find((x) => x.id === btn.dataset.quickAdd);
        if (p) addToCart(p.id, p.finishes[0]);
      });
    });
  }

  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });
  document.querySelectorAll('input[name="cat-filter"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.category = e.target.value;
      renderCatalog();
    });
  });
  priceRange.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    state.maxPriceNGN = state.currency === 'NGN' ? val : Math.round(val / CURRENCIES.USD.rate);
    priceLabel.textContent = formatMoney(state.maxPriceNGN);
    renderCatalog();
  });
  ratingSelect.addEventListener('change', (e) => {
    state.minRating = Number(e.target.value);
    renderCatalog();
  });
  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.category = 'all';
    state.search = '';
    state.minRating = 0;
    state.maxPriceNGN = 650000;
    searchInput.value = '';
    ratingSelect.value = '0';
    document.querySelectorAll('input[name="cat-filter"]').forEach((r) => { r.checked = r.value === 'all'; });
    syncPriceSliderBounds();
    renderCatalog();
  });

  function syncPriceSliderBounds() {
    const cfg = CURRENCIES[state.currency];
    priceRange.min = state.currency === 'NGN' ? '100000' : '60';
    priceRange.max = String(cfg.maxPrice);
    priceRange.step = String(cfg.step);
    const curShown = Math.min(cfg.maxPrice, Math.max(Number(priceRange.min), Math.round(state.maxPriceNGN * cfg.rate)));
    priceRange.value = String(curShown);
    priceLabel.textContent = formatMoney(state.maxPriceNGN);
  }

  function syncCurrency(curr) {
    state.currency = curr;
    document.getElementById('currency-toggle').textContent = curr === 'NGN' ? 'NGN ₦' : 'USD $';
    document.querySelectorAll('input[name="currency-mobile"]').forEach((r) => { r.checked = r.value === curr; });
    syncPriceSliderBounds();
    renderCatalog();
    renderWishlist();
    renderCart();
    if (state.qvId) {
      const p = PRODUCTS.find((x) => x.id === state.qvId);
      if (p) document.getElementById('qv-price').textContent = formatMoney(p.priceNGN);
    }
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
    renderCatalog();
    renderWishlist();
    if (state.qvId === id) syncQvWishBtn();
  }

  function renderWishlist() {
    const wrap = document.getElementById('wishlist-items');
    const items = PRODUCTS.filter((p) => state.wishlist.has(p.id));
    if (!items.length) {
      wrap.innerHTML = '<p class="cart-empty">No saved objects yet. Tap the heart icon on any piece to keep it here.</p>';
      return;
    }
    wrap.innerHTML = items.map((p) => `
      <div class="cart-row">
        <img src="${p.img}" alt="${p.name}">
        <div>
          <h3>${p.name}</h3>
          <p class="tabular-val">${formatMoney(p.priceNGN)}</p>
          <button type="button" class="pill-cta pill-dark pill-sm" data-wish-add="${p.id}">Add to bag</button>
        </div>
        <button type="button" class="rm-btn" data-wish-rm="${p.id}" aria-label="Remove ${p.name}">&times;</button>
      </div>
    `).join('');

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

  // Quick-View Modal
  const qvModal = document.getElementById('qv-modal');
  const qvWishBtn = document.getElementById('qv-wish-btn');

  function syncQvWishBtn() {
    const saved = state.wishlist.has(state.qvId);
    qvWishBtn.classList.toggle('is-saved', saved);
    qvWishBtn.setAttribute('aria-pressed', String(saved));
    qvWishBtn.textContent = saved ? 'Saved' : 'Save';
  }

  function openQV(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    state.qvId = id;
    state.qvFinish = p.finishes[0];
    document.getElementById('qv-img').src = p.img;
    document.getElementById('qv-img').alt = p.name;
    document.getElementById('qv-title').textContent = p.name;
    document.getElementById('qv-price').textContent = formatMoney(p.priceNGN);
    document.getElementById('qv-rating').textContent = `${p.rating.toFixed(1)} rated`;
    document.getElementById('qv-desc').textContent = p.desc;
    document.getElementById('qv-material').textContent = p.material;
    document.getElementById('qv-dims').textContent = p.dims;
    document.getElementById('qv-eta').textContent = p.eta;
    syncQvWishBtn();

    const finishWrap = document.getElementById('qv-finishes');
    finishWrap.innerHTML = p.finishes.map((fn, i) => `
      <button type="button" class="finish-pill ${i === 0 ? 'is-selected' : ''}" data-finish="${fn}">${fn}</button>
    `).join('');
    finishWrap.querySelectorAll('.finish-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.qvFinish = btn.dataset.finish;
        finishWrap.querySelectorAll('.finish-pill').forEach((b) => b.classList.toggle('is-selected', b === btn));
      });
    });

    qvModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeQV() {
    qvModal.hidden = true;
    state.qvId = null;
    document.body.style.overflow = '';
  }

  document.getElementById('qv-close').addEventListener('click', closeQV);
  qvModal.addEventListener('click', (e) => { if (e.target === qvModal) closeQV(); });
  qvWishBtn.addEventListener('click', () => { if (state.qvId) toggleWishlist(state.qvId); });
  document.getElementById('qv-add-btn').addEventListener('click', () => {
    if (!state.qvId) return;
    addToCart(state.qvId, state.qvFinish);
    closeQV();
    openDrawer(cartDrawer);
  });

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
      if (!qvModal.hidden) closeQV();
      else closeDrawers();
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
  syncPriceSliderBounds();
  renderCatalog();
  renderWishlist();
  renderCart();
  playOpeningSequence();
})();
