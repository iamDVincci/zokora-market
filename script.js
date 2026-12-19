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
      short: 'Brushed silver wireless ANC studio headphones',
      desc: 'Precision-milled anodized aluminum over-ear headphones engineered with adaptive noise cancellation, lambskin cushions, and 38-hour battery life.',
      material: 'Anodized aluminum, lambskin leather, memory foam',
      dims: '195 x 165 x 82 mm · 285 g',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Raw Silver', 'Warm Titanium', 'Graphite'],
      drop: true
    },
    {
      id: 'zk-speaker',
      name: 'Mono Ceramic Speaker',
      category: 'audio',
      priceNGN: 295000,
      rating: 4.8,
      img: './assets/item-02.webp',
      short: '360-degree alabaster wireless home speaker',
      desc: 'Cylindrical matte ceramic enclosure paired with a perforated aluminum acoustic grille delivering balanced room-filling sound via AirPlay and Bluetooth.',
      material: 'Slip-cast stoneware ceramic, brushed aluminum',
      dims: '124 mm diameter x 210 mm height',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Alabaster', 'Chalk Stone', 'Basalt'],
      drop: true
    },
    {
      id: 'zk-dac',
      name: 'Kilo Desktop DAC Amp',
      category: 'audio',
      priceNGN: 345000,
      rating: 4.9,
      img: './assets/item-03.webp',
      short: 'Matte-black balanced headphone amplifier',
      desc: 'Solid CNC-machined matte aluminum desktop DAC and headphone stage featuring a weighted stepped volume dial and ultra-low noise floor.',
      material: 'CNC anodized 6061 aluminum',
      dims: '148 x 136 x 42 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Obsidian Black', 'Raw Silver'],
      drop: false
    },
    {
      id: 'zk-earbuds',
      name: 'Pebble ANC Earbuds',
      category: 'audio',
      priceNGN: 195000,
      rating: 4.7,
      img: './assets/item-04.webp',
      short: 'Compact matte-slate wireless in-ear monitors',
      desc: 'Sweat-resistant daily acoustic earbuds resting inside a smooth pocketable pebble charging case with Qi wireless charging.',
      material: 'Soft-touch polycarbonate, silicone tips',
      dims: '64 x 46 x 28 mm case',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Slate Grey', 'Mineral Sand'],
      drop: true
    },
    {
      id: 'zk-kettle',
      name: 'Pour Cobalt Kettle',
      category: 'home',
      priceNGN: 185000,
      rating: 4.9,
      img: './assets/item-05.webp',
      short: 'Precision gooseneck kettle with walnut handle',
      desc: 'Counterbalanced gooseneck electric pour-over kettle coated in matte cobalt powder finish with degree-accurate hold control.',
      material: '304 stainless steel, American walnut',
      dims: '900 ml · 292 x 171 x 203 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Cobalt Matte', 'Obsidian', 'Alabaster'],
      drop: true
    },
    {
      id: 'zk-lamp',
      name: 'Fluted Travertine Lamp',
      category: 'home',
      priceNGN: 265000,
      rating: 4.8,
      img: './assets/item-06.webp',
      short: 'Carved stone base with opal glass dome',
      desc: 'Architectural bedside and console lamp pairing a ribbed natural cream travertine column with a hand-blown frosted glass diffuser.',
      material: 'Honed travertine stone, acid-etched opal glass',
      dims: '185 mm diameter x 320 mm height',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Cream Travertine', 'Silver Travertine'],
      drop: true
    },
    {
      id: 'zk-carafe',
      name: 'Atelier Pour-Over Set',
      category: 'home',
      priceNGN: 110000,
      rating: 4.6,
      img: './assets/item-07.webp',
      short: 'Ivory stoneware dripper and glass server',
      desc: 'Hand-thrown matte stoneware cone dripper nested cleanly atop a borosilicate thermal carafe sized for two morning pours.',
      material: 'Glazed stoneware, borosilicate glass',
      dims: '600 ml server · 118 x 195 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Raw Ivory', 'Speckled Ash'],
      drop: false
    },
    {
      id: 'zk-clock',
      name: 'Meridian Desk Clock',
      category: 'home',
      priceNGN: 145000,
      rating: 4.5,
      img: './assets/item-08.webp',
      short: 'Brushed steel analog clock with cobalt hand',
      desc: 'Silent-sweep architectural timepiece machined from brushed stainless steel beneath domed smoked mineral glass.',
      material: 'Brushed steel, mineral glass',
      dims: '112 mm diameter x 48 mm depth',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Steel & Cobalt', 'Dark Gunmetal'],
      drop: false
    },
    {
      id: 'zk-sweater',
      name: 'Fisherman Merino Knit',
      category: 'fashion',
      priceNGN: 215000,
      rating: 4.9,
      img: './assets/item-09.webp',
      short: 'Heavyweight heather-grey merino wool crewneck',
      desc: 'Dense 5-gauge ribbed fisherman sweater spun from extra-fine merino wool for breathable structure in Lagos evenings and cool transit.',
      material: '100% RWS extra-fine merino wool',
      dims: 'Sizes S, M, L, XL (relaxed fit)',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Heather Grey', 'Ink Navy', 'Oatmeal'],
      drop: true
    },
    {
      id: 'zk-overshirt',
      name: 'Architectural Chore Shirt',
      category: 'fashion',
      priceNGN: 165000,
      rating: 4.7,
      img: './assets/item-10.webp',
      short: 'Structured slate-navy cotton twill overshirt',
      desc: 'Unlined utilitarian layer cut from brushed organic cotton twill with matte horn buttons and reinforced double patch pockets.',
      material: '100% organic cotton cavalry twill',
      dims: 'Sizes S, M, L, XL (boxy fit)',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Slate Navy', 'Stone Khaki'],
      drop: false
    },
    {
      id: 'zk-tote',
      name: 'Transit Leather Weekender',
      category: 'fashion',
      priceNGN: 580000,
      rating: 4.9,
      img: './assets/item-11.webp',
      short: 'Full-grain matte-black structured tote bag',
      desc: 'Cabin-ready structured travel tote built from vegetable-tanned full-grain calfskin with rolled handles and brushed steel hardware.',
      material: 'Full-grain calfskin, cotton canvas lining',
      dims: '440 x 320 x 165 mm',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Matte Black', 'Espresso'],
      drop: false
    },
    {
      id: 'zk-eyewear',
      name: 'Axis Titanium Sunglasses',
      category: 'fashion',
      priceNGN: 240000,
      rating: 4.8,
      img: './assets/item-12.webp',
      short: 'Smoked-slate acetate and brushed titanium frames',
      desc: 'Sculptural square sun frames combining Japanese translucent acetate fronts with spring-hinged titanium temples and UV400 lenses.',
      material: 'Bio-acetate, Grade-5 beta titanium',
      dims: '50-21-145 mm fit',
      eta: 'Lagos same-day · Global 3 to 5 days',
      finishes: ['Smoked Slate', 'Tortoise Clear'],
      drop: false
    }
  ];

  const HERO_CHAPTERS = [
    {
      title: 'Audio & Acoustics',
      copy: 'Precision-milled aluminum headphones and ceramic acoustic columns engineered for warm, effortless clarity.',
      cat: 'audio',
      pct: 25
    },
    {
      title: 'Kitchen & Pour',
      copy: 'Balanced gooseneck geometry and natural walnut joinery built around slow morning coffee rituals.',
      cat: 'home',
      pct: 50
    },
    {
      title: 'Apparel Knitwear',
      copy: 'Heavyweight merino rib and architectural cotton twill designed for quiet structure across climates.',
      cat: 'fashion',
      pct: 75
    },
    {
      title: 'Living Objects',
      copy: 'Curated tools, lamps, and vessels uniting Nigerian convenience with international industrial craft.',
      cat: 'all',
      pct: 100
    }
  ];

  // Safe localStorage helpers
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
    currency: 'NGN',
    category: 'all',
    search: '',
    maxPriceNGN: 650000,
    minRating: 0,
    wishlistOnly: false,
    promoApplied: false,
    shipTier: 'lagos',
    wishlist: new Set(loadJSON('zokora_wishlist_v1', [])),
    cart: loadJSON('zokora_cart_v1', []),
    qvId: null,
    qvFinish: '',
    activeChapterCat: 'audio'
  };

  function formatMoney(ngn) {
    const cfg = CURRENCIES[state.currency];
    const amt = Math.round(ngn * cfg.rate);
    return cfg.symbol + amt.toLocaleString('en-US');
  }

  let toastTimer = null;
  function notify(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2400);
  }

  // Sticky Header scroll tone
  const siteHeader = document.getElementById('site-header');
  function syncHeader() {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 30);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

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

  // Hero 60fps Canvas Scrubber
  const heroSection = document.getElementById('hero');
  const heroCanvas = document.getElementById('hero-canvas');
  const heroCtx = heroCanvas ? heroCanvas.getContext('2d') : null;
  const heroIntro = document.getElementById('hero-intro');
  const heroChapter = document.getElementById('hero-chapter');
  const chapterTitle = document.getElementById('chapter-title');
  const chapterCopy = document.getElementById('chapter-copy');
  const chapterFill = document.getElementById('chapter-fill');
  const chapterFilterBtn = document.getElementById('chapter-filter-btn');

  const HERO_OBJECTS = [
    { name: 'headphones', src: './assets/obj-headphones.webp', end: { x: 434, y: 337, w: 194, h: 210 }, dropDy: 120, rotEnd: -6 },
    { name: 'kettle',     src: './assets/obj-kettle.webp',     end: { x: 563, y: 214, w: 284, h: 190 }, dropDy: 205, rotEnd: -4 },
    { name: 'knit',       src: './assets/obj-knit.webp',       end: { x: 761, y: 350, w: 314, h: 221 }, dropDy: 112, rotEnd: 5 },
    { name: 'speaker',    src: './assets/obj-speaker.webp',    end: { x: 1096, y: 369, w: 130, h: 186 }, dropDy: 78,  rotEnd: 7 }
  ];

  const heroAssets = {};
  const loadImg = (key, src) => {
    const im = new Image();
    im.onload = () => { heroAssets[key] = im; drawHero(lastHeroP); };
    im.src = src;
  };
  loadImg('start', './assets/hero-start.webp');
  loadImg('backdrop', './assets/zokora-backdrop.webp');
  HERO_OBJECTS.forEach((o) => loadImg(o.name, o.src));

  let lastHeroP = 0;
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function drawHero(p) {
    if (!heroCtx) return;
    const W = 1440;
    const H = 810;
    const bg = heroAssets.backdrop;
    const start = heroAssets.start;
    heroCtx.clearRect(0, 0, W, H);

    // Phase 0..0.16 crossfades photorealistic resting hero-start directly into clean animated layers
    const liftT = Math.max(0, Math.min(1, (p - 0.08) / 0.86));
    const eased = easeOutCubic(liftT);

    if (bg) {
      heroCtx.drawImage(bg, 0, 0, W, H);
    }

    if (bg) {
      HERO_OBJECTS.forEach((o, idx) => {
        const im = heroAssets[o.name];
        if (!im) return;
        const stagger = Math.max(0, Math.min(1, (liftT - idx * 0.04) / 0.88));
        const e = easeOutCubic(stagger);
        const cx = o.end.x + o.end.w / 2;
        const cy = o.end.y + o.end.h / 2 + (1 - e) * o.dropDy;
        const rot = ((o.rotEnd * e) * Math.PI) / 180;
        const sc = 0.94 + 0.06 * e;

        // Soft cast plinth shadow underneath each floating object
        const shadowAlpha = 0.22 - 0.1 * e;
        const shadowRx = (o.end.w * 0.42) * (0.75 + 0.25 * (1 - e));
        const shadowRy = 10 + 4 * e;
        heroCtx.save();
        heroCtx.fillStyle = `rgba(38, 32, 24, ${shadowAlpha.toFixed(3)})`;
        heroCtx.filter = `blur(${(6 + 10 * e).toFixed(1)}px)`;
        heroCtx.beginPath();
        heroCtx.ellipse(cx + 8 * e, 578, shadowRx, shadowRy, 0, 0, Math.PI * 2);
        heroCtx.fill();
        heroCtx.restore();

        // Object sprite
        heroCtx.save();
        heroCtx.translate(cx, cy);
        heroCtx.rotate(rot);
        heroCtx.scale(sc, sc);
        heroCtx.drawImage(im, -o.end.w / 2, -o.end.h / 2, o.end.w, o.end.h);
        heroCtx.restore();
      });
    }

    // Blend photorealistic resting frame smoothly at top of scroll (p < 0.22)
    if (start && p < 0.24) {
      const a = Math.max(0, 1 - p / 0.22);
      heroCtx.save();
      heroCtx.globalAlpha = a;
      heroCtx.drawImage(start, 0, 0, W, H);
      heroCtx.restore();
    }
  }

  let heroChapterIdx = -1;
  function updateHeroScroll() {
    if (window.innerWidth <= 900 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroIntro.hidden = false;
      heroChapter.hidden = true;
      return;
    }
    const rect = heroSection.getBoundingClientRect();
    const travel = Math.max(1, heroSection.offsetHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, -rect.top / travel));
    lastHeroP = p;
    drawHero(p);

    if (p < 0.22) {
      heroIntro.hidden = false;
      heroChapter.hidden = true;
      heroChapterIdx = -1;
    } else {
      heroIntro.hidden = true;
      heroChapter.hidden = false;
      const idx = p < 0.42 ? 0 : p < 0.62 ? 1 : p < 0.82 ? 2 : 3;
      if (idx !== heroChapterIdx) {
        heroChapterIdx = idx;
        const ch = HERO_CHAPTERS[idx];
        chapterTitle.textContent = ch.title;
        chapterCopy.textContent = ch.copy;
        chapterFill.style.width = `${ch.pct}%`;
        state.activeChapterCat = ch.cat;
      }
    }
  }

  chapterFilterBtn.addEventListener('click', () => {
    setCategoryFilter(state.activeChapterCat);
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-jump-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategoryFilter(btn.dataset.jumpCat);
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  let scrollRaf = false;
  window.addEventListener('scroll', () => {
    if (!scrollRaf) {
      scrollRaf = true;
      requestAnimationFrame(() => {
        scrollRaf = false;
        updateHeroScroll();
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateHeroScroll, { passive: true });

  // Interactive Drops Horizontal Slider
  const dropsViewport = document.getElementById('drops-viewport');
  const dropsTrack = document.getElementById('drops-track');
  const dropsCounter = document.getElementById('drops-counter');
  const dropsProgress = document.getElementById('drops-progress');
  const dropsThumb = document.getElementById('drops-thumb');
  const dropItems = PRODUCTS.filter((p) => p.drop);

  let dropCur = 0;
  let dropTarget = 0;
  let dropRaf = null;
  let dropSuppressUntil = 0;

  function dropMaxShift() {
    return Math.max(0, dropsTrack.scrollWidth - dropsViewport.clientWidth);
  }

  function syncDropsUI(x, ms) {
    const p = ms > 0 ? Math.max(0, Math.min(1, x / ms)) : 0;
    dropsThumb.style.left = `${(p * 62).toFixed(2)}%`;
    dropsProgress.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    const idx = Math.min(dropItems.length, Math.max(1, Math.round(p * (dropItems.length - 1)) + 1));
    dropsCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(dropItems.length).padStart(2, '0')}`;
  }

  function stepDrops() {
    dropRaf = null;
    if (window.innerWidth <= 900) return;
    const ms = dropMaxShift();
    dropTarget = Math.max(0, Math.min(ms, dropTarget));
    dropCur += (dropTarget - dropCur) * 0.16;
    if (Math.abs(dropTarget - dropCur) < 0.4) dropCur = dropTarget;
    dropsTrack.style.transform = `translate3d(${(-dropCur).toFixed(1)}px, 0, 0)`;
    syncDropsUI(dropCur, ms);
    if (Math.abs(dropTarget - dropCur) >= 0.4) dropRaf = requestAnimationFrame(stepDrops);
  }

  function kickDrops() {
    if (dropRaf === null) dropRaf = requestAnimationFrame(stepDrops);
  }

  function renderDrops() {
    dropsTrack.innerHTML = dropItems.map((it) => `
      <article class="drop-card">
        <div class="drop-card-img" data-qv-open="${it.id}">
          <img src="${it.img}" alt="${it.name}" draggable="false">
        </div>
        <div class="drop-card-body">
          <div class="drop-top">
            <h3>${it.name}</h3>
            <span class="drop-price tabular-val">${formatMoney(it.priceNGN)}</span>
          </div>
          <p class="drop-meta">${it.short}</p>
          <div class="drop-actions">
            <button type="button" class="drop-btn is-solid" data-quick-add="${it.id}">Add to bag</button>
            <button type="button" class="drop-btn" data-qv-open="${it.id}">Inspect</button>
          </div>
        </div>
      </article>
    `).join('');

    dropsTrack.querySelectorAll('[data-qv-open]').forEach((el) => {
      el.addEventListener('click', () => {
        if (performance.now() < dropSuppressUntil) return;
        openQV(el.dataset.qvOpen);
      });
    });
    dropsTrack.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (performance.now() < dropSuppressUntil) return;
        const p = PRODUCTS.find((x) => x.id === btn.dataset.quickAdd);
        if (p) addToCart(p.id, p.finishes[0]);
      });
    });
  }

  document.getElementById('drops-prev').addEventListener('click', () => {
    if (window.innerWidth <= 900) dropsTrack.scrollBy({ left: -294, behavior: 'smooth' });
    else { dropTarget = Math.max(0, dropTarget - 344); kickDrops(); }
  });
  document.getElementById('drops-next').addEventListener('click', () => {
    if (window.innerWidth <= 900) dropsTrack.scrollBy({ left: 294, behavior: 'smooth' });
    else { dropTarget = Math.min(dropMaxShift(), dropTarget + 344); kickDrops(); }
  });
  dropsProgress.addEventListener('click', (e) => {
    const r = dropsProgress.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    if (window.innerWidth <= 900) {
      const ms = Math.max(0, dropsTrack.scrollWidth - dropsTrack.clientWidth);
      dropsTrack.scrollTo({ left: frac * ms, behavior: 'smooth' });
    } else {
      dropTarget = frac * dropMaxShift();
      kickDrops();
    }
  });

  let dropDrag = null;
  dropsViewport.addEventListener('pointerdown', (e) => {
    if (window.innerWidth <= 900 || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target.closest('button')) return;
    dropDrag = { x: e.clientX, start: dropTarget, moved: false, lx: e.clientX, v: 0, tm: performance.now() };
  });
  window.addEventListener('pointermove', (e) => {
    if (!dropDrag) return;
    const dx = e.clientX - dropDrag.x;
    if (!dropDrag.moved && Math.abs(dx) > 6) {
      dropDrag.moved = true;
      dropsViewport.classList.add('is-dragging');
    }
    if (dropDrag.moved) {
      const now = performance.now();
      dropDrag.v = (e.clientX - dropDrag.lx) / Math.max(1, now - dropDrag.tm);
      dropDrag.lx = e.clientX;
      dropDrag.tm = now;
      dropTarget = Math.max(0, Math.min(dropMaxShift(), dropDrag.start - dx * 1.15));
      kickDrops();
    }
  });
  window.addEventListener('pointerup', () => {
    if (!dropDrag) return;
    if (dropDrag.moved) {
      dropTarget = Math.max(0, Math.min(dropMaxShift(), dropTarget - dropDrag.v * 200));
      dropSuppressUntil = performance.now() + 90;
      kickDrops();
    }
    dropDrag = null;
    dropsViewport.classList.remove('is-dragging');
  });
  dropsViewport.addEventListener('wheel', (e) => {
    if (window.innerWidth <= 900) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
      e.preventDefault();
      dropTarget = Math.max(0, Math.min(dropMaxShift(), dropTarget + e.deltaX));
      kickDrops();
    }
  }, { passive: false });
  dropsTrack.addEventListener('scroll', () => {
    if (window.innerWidth <= 900) {
      const ms = Math.max(0, dropsTrack.scrollWidth - dropsTrack.clientWidth);
      syncDropsUI(dropsTrack.scrollLeft, ms);
    }
  }, { passive: true });

  // Marketplace Search, Filters & Wishlist
  const catalogGrid = document.getElementById('catalog-grid');
  const catalogCount = document.getElementById('catalog-count');
  const catalogEmpty = document.getElementById('catalog-empty');
  const searchInput = document.getElementById('search-input');
  const priceRange = document.getElementById('price-range');
  const priceLabel = document.getElementById('price-ceiling-label');
  const ratingSelect = document.getElementById('rating-select');
  const wishlistOnly = document.getElementById('wishlist-only');

  function setCategoryFilter(cat) {
    state.category = cat;
    document.querySelectorAll('input[name="cat-filter"]').forEach((r) => {
      r.checked = r.value === cat;
    });
    renderCatalog();
  }

  function toggleWishlist(id) {
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
      notify('Removed from wishlist');
    } else {
      state.wishlist.add(id);
      notify('Saved to wishlist');
    }
    saveJSON('zokora_wishlist_v1', Array.from(state.wishlist));
    syncCounts();
    renderCatalog();
    if (state.qvId === id) syncQvWishBtn();
  }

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
      if (state.wishlistOnly && !state.wishlist.has(it.id)) return false;
      if (q && !(`${it.name} ${it.short} ${it.material} ${it.category}`.toLowerCase().includes(q))) return false;
      return true;
    });

    catalogCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'object' : 'objects'}`;
    catalogEmpty.hidden = filtered.length > 0;

    catalogGrid.innerHTML = filtered.map((it) => {
      const saved = state.wishlist.has(it.id);
      return `
        <article class="product-card">
          <div class="product-media" data-open-qv="${it.id}">
            <img src="${it.img}" alt="${it.name}" loading="lazy">
            <button type="button" class="wish-btn ${saved ? 'is-saved' : ''}" data-wish-id="${it.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove from wishlist' : 'Save to wishlist'}: ${it.name}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M12 21s-7.5-4.7-9.6-9.2C.9 8.4 3.1 5 6.8 5c2.2 0 3.9 1.2 5.2 2.8C13.3 6.2 15 5 17.2 5c3.7 0 5.9 3.4 4.4 6.8C19.5 16.3 12 21 12 21z"/>
              </svg>
            </button>
          </div>
          <div class="product-meta">
            <h3>${it.name}</h3>
            <span class="product-price tabular-val">${formatMoney(it.priceNGN)}</span>
          </div>
          <div class="product-sub">
            <span>${it.short}</span>
            <span class="tabular-val">${it.rating.toFixed(1)}★</span>
          </div>
          <button type="button" class="product-add" data-add-id="${it.id}">Add to bag</button>
        </article>
      `;
    }).join('');

    catalogGrid.querySelectorAll('[data-open-qv]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-wish-id]')) return;
        openQV(el.dataset.openQv);
      });
    });
    catalogGrid.querySelectorAll('[data-wish-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.wishId);
      });
    });
    catalogGrid.querySelectorAll('[data-add-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = PRODUCTS.find((x) => x.id === btn.dataset.addId);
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
  wishlistOnly.addEventListener('change', (e) => {
    state.wishlistOnly = e.target.checked;
    renderCatalog();
  });
  document.getElementById('open-wishlist').addEventListener('click', () => {
    wishlistOnly.checked = !wishlistOnly.checked;
    state.wishlistOnly = wishlistOnly.checked;
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.category = 'all';
    state.search = '';
    state.minRating = 0;
    state.wishlistOnly = false;
    state.maxPriceNGN = 650000;
    searchInput.value = '';
    ratingSelect.value = '0';
    wishlistOnly.checked = false;
    syncPriceSliderBounds();
    setCategoryFilter('all');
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
    document.querySelectorAll('input[name="currency"], input[name="currency-mobile"]').forEach((r) => {
      r.checked = r.value === curr;
    });
    syncPriceSliderBounds();
    renderDrops();
    renderCatalog();
    renderCart();
    if (state.qvId) {
      const p = PRODUCTS.find((x) => x.id === state.qvId);
      if (p) document.getElementById('qv-price').textContent = formatMoney(p.priceNGN);
    }
  }
  document.querySelectorAll('input[name="currency"], input[name="currency-mobile"]').forEach((r) => {
    r.addEventListener('change', (e) => syncCurrency(e.target.value));
  });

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
    document.getElementById('qv-rating').textContent = `${p.rating.toFixed(1)}★ rated`;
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

  qvWishBtn.addEventListener('click', () => {
    if (state.qvId) toggleWishlist(state.qvId);
  });
  document.getElementById('qv-close').addEventListener('click', closeQV);
  qvModal.addEventListener('click', (e) => { if (e.target === qvModal) closeQV(); });
  document.getElementById('qv-add-btn').addEventListener('click', () => {
    if (state.qvId) {
      addToCart(state.qvId, state.qvFinish);
      closeQV();
    }
  });

  // Slide-Over Cart & Checkout Drawer
  const cartDrawer = document.getElementById('cart-drawer');
  const drawerScrim = document.getElementById('drawer-scrim');
  const cartItemsEl = document.getElementById('cart-items');

  function openCart() {
    document.getElementById('order-status').textContent = '';
    renderCart();
    drawerScrim.hidden = false;
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    drawerScrim.hidden = true;
    document.body.style.overflow = '';
  }

  function addToCart(id, finish) {
    const existing = state.cart.find((x) => x.id === id && x.finish === finish);
    if (existing) existing.qty = Math.min(20, existing.qty + 1);
    else state.cart.push({ id, finish, qty: 1 });
    saveJSON('zokora_cart_v1', state.cart);
    syncCounts();
    renderCart();
    notify('Added to bag');
  }

  function renderCart() {
    document.getElementById('ship-lagos-cost').textContent = formatMoney(SHIPPING_NGN.lagos);
    document.getElementById('ship-global-cost').textContent = formatMoney(SHIPPING_NGN.global);

    if (!state.cart.length) {
      cartItemsEl.innerHTML = '<p class="cart-empty">Your Zokora bag is currently empty. Select any object to add it to your shortlist.</p>';
      document.getElementById('cart-subtotal').textContent = formatMoney(0);
      document.getElementById('discount-row').hidden = true;
      document.getElementById('cart-shipping').textContent = formatMoney(0);
      document.getElementById('cart-total').textContent = formatMoney(0);
      return;
    }

    let subtotalNGN = 0;
    cartItemsEl.innerHTML = state.cart.map((entry, idx) => {
      const p = PRODUCTS.find((x) => x.id === entry.id);
      if (!p) return '';
      const lineNGN = p.priceNGN * entry.qty;
      subtotalNGN += lineNGN;
      return `
        <div class="cart-row">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <h3>${p.name}</h3>
            <p>${entry.finish} · ${formatMoney(lineNGN)}</p>
            <div class="qty-box">
              <button type="button" data-dec="${idx}" aria-label="Decrease quantity">−</button>
              <span class="tabular-val">${entry.qty}</span>
              <button type="button" data-inc="${idx}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button type="button" class="rm-btn" data-rm="${idx}" aria-label="Remove ${p.name}">×</button>
        </div>
      `;
    }).join('');

    cartItemsEl.querySelectorAll('[data-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = Number(b.dataset.dec);
        state.cart[i].qty -= 1;
        if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
        saveJSON('zokora_cart_v1', state.cart);
        syncCounts();
        renderCart();
      });
    });
    cartItemsEl.querySelectorAll('[data-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const i = Number(b.dataset.inc);
        state.cart[i].qty = Math.min(20, state.cart[i].qty + 1);
        saveJSON('zokora_cart_v1', state.cart);
        syncCounts();
        renderCart();
      });
    });
    cartItemsEl.querySelectorAll('[data-rm]').forEach((b) => {
      b.addEventListener('click', () => {
        state.cart.splice(Number(b.dataset.rm), 1);
        saveJSON('zokora_cart_v1', state.cart);
        syncCounts();
        renderCart();
      });
    });

    const discountNGN = state.promoApplied ? Math.round(subtotalNGN * 0.1) : 0;
    const shipNGN = SHIPPING_NGN[state.shipTier] || 6500;
    document.getElementById('cart-subtotal').textContent = formatMoney(subtotalNGN);
    document.getElementById('discount-row').hidden = !state.promoApplied;
    document.getElementById('cart-discount').textContent = '-' + formatMoney(discountNGN);
    document.getElementById('cart-shipping').textContent = formatMoney(shipNGN);
    document.getElementById('cart-total').textContent = formatMoney(subtotalNGN - discountNGN + shipNGN);
  }

  document.getElementById('open-cart').addEventListener('click', openCart);
  document.getElementById('close-cart').addEventListener('click', closeCart);
  drawerScrim.addEventListener('click', closeCart);

  document.querySelectorAll('input[name="ship-tier"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.shipTier = e.target.value;
      renderCart();
    });
  });

  document.getElementById('promo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('promo-input').value.trim().toUpperCase();
    const msg = document.getElementById('promo-status');
    if (code === 'ZOKORA10') {
      state.promoApplied = true;
      msg.textContent = 'ZOKORA10 applied: 10% off your subtotal.';
    } else {
      state.promoApplied = false;
      msg.textContent = code ? 'Code not recognized. Try ZOKORA10.' : '';
    }
    renderCart();
  });

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('order-status');
    if (!state.cart.length) {
      status.textContent = 'Add at least one object before checking out.';
      return;
    }
    const nameEl = document.getElementById('chk-name');
    const emailEl = document.getElementById('chk-email');
    if (!nameEl.value.trim() || !emailEl.validity.valid) {
      status.textContent = 'Enter your name and a valid email for the receipt.';
      return;
    }
    const ref = `ZKR-${Math.floor(100000 + Math.random() * 899999)}`;
    status.textContent = `Order confirmed (${ref}) for ${nameEl.value.trim()}. No payment was collected.`;
    state.cart = [];
    state.promoApplied = false;
    saveJSON('zokora_cart_v1', state.cart);
    syncCounts();
    renderCart();
    nameEl.value = '';
    emailEl.value = '';
  });

  // Newsletter & Escape
  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email');
    const status = document.getElementById('newsletter-status');
    if (!email.value || !email.validity.valid) {
      status.textContent = 'Enter a valid email address.';
      return;
    }
    status.textContent = 'Subscribed to Zokora release notes.';
    email.value = '';
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!qvModal.hidden) closeQV();
      else if (cartDrawer.classList.contains('is-open')) closeCart();
    }
  });

  // Fitted Footer Wordmark
  const wordmarkEl = document.getElementById('giant-wordmark');
  function sizeFooterWord() {
    if (!wordmarkEl || !wordmarkEl.parentElement) return;
    const m = document.createElement('div');
    m.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:700 100px/0.85 "Space Grotesk",sans-serif;letter-spacing:0.06em';
    m.textContent = 'ZOKORA';
    document.body.append(m);
    const ratio = m.getBoundingClientRect().width / 100;
    m.remove();
    const cs = getComputedStyle(wordmarkEl.parentElement);
    const avail = wordmarkEl.parentElement.clientWidth - parseFloat(cs.paddingLeft || '0') - parseFloat(cs.paddingRight || '0');
    const fit = (Math.max(180, avail) * 0.94) / Math.max(1, ratio);
    wordmarkEl.style.fontSize = `${Math.max(36, Math.min(fit, 190))}px`;
  }
  sizeFooterWord();
  document.fonts.ready.then(sizeFooterWord);
  window.addEventListener('resize', sizeFooterWord, { passive: true });

  // Boot
  syncCounts();
  syncPriceSliderBounds();
  renderDrops();
  renderCatalog();
  renderCart();
  updateHeroScroll();
})();
