/* =========================================================================
   core.js — shared shell behaviour for every page
   Theme + accent, command palette, cart/wishlist drawer, currency,
   toasts, live clock, scroll reveal, count-up, spotlight, mobile nav.
   Depends on: data.js (SITE_INDEX / PRODUCTS / DEMO_PRODUCTS, optional CONFIG)
   Exposes:  window.APP, window.SEARCH
   ========================================================================= */
(function () {
  'use strict';

  /* ---------------- tiny helpers ---------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ready = function (fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  };
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- APP state ---------------- */
  var APP = {
    currency: LS.get('rik_cur', 'usd'),
    rate: 120,
    accent: LS.get('rik_accent', 'blue'),
    theme: LS.get('rik_theme', ''),
    version: '2.0'
  };
  window.APP = APP;

  /* ---------------- product lookup ---------------- */
  function allProducts() {
    var a = [];
    if (typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS)) a = a.concat(PRODUCTS);
    if (typeof DEMO_PRODUCTS !== 'undefined' && Array.isArray(DEMO_PRODUCTS)) a = a.concat(DEMO_PRODUCTS);
    return a;
  }
  function product(id) {
    return allProducts().filter(function (p) { return p.id === id; })[0] || null;
  }
  APP.product = product;

  /* ---------------- money ---------------- */
  APP.fmt = function (usd) {
    var n = Number(usd) || 0;
    if (APP.currency === 'bdt') return '\u09F3' + Math.round(n * APP.rate).toLocaleString('en-US');
    return '$' + (n % 1 === 0 ? n : n.toFixed(2));
  };
  APP.fmtPlain = function (usd) { var n = Number(usd) || 0; return APP.currency === 'bdt' ? Math.round(n * APP.rate) : n; };
  APP.repaintPrices = function () {
    $$('[data-usd]').forEach(function (el) {
      var v = parseFloat(el.getAttribute('data-usd'));
      if (!isNaN(v)) el.textContent = APP.fmt(v);
    });
    window.dispatchEvent(new CustomEvent('currencychange', { detail: APP.currency }));
  };
  APP.setCurrency = function (cur) {
    APP.currency = cur === 'bdt' ? 'bdt' : 'usd';
    LS.set('rik_cur', APP.currency);
    $$('[data-cur]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-cur') === APP.currency); });
    APP.repaintPrices();
  };

  /* ---------------- theme + accent ---------------- */
  function applyTheme(t) {
    var light = t === 'light';
    document.documentElement.setAttribute('data-theme', light ? 'light' : 'dark');
    document.documentElement.setAttribute('data-bs-theme', light ? 'light' : 'dark');
    $$('[data-theme-toggle] .bi').forEach(function (i) {
      i.className = 'bi ' + (light ? 'bi-moon-stars' : 'bi-sun');
    });
    $$('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
      b.setAttribute('title', light ? 'Dark theme' : 'Light theme');
    });
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#ffffff' : '#101214');
  }
  APP.setTheme = function (t) {
    APP.theme = t;
    LS.set('rik_theme', t);
    applyTheme(t);
  };
  APP.toggleTheme = function () {
    APP.setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    if (APP.toast) APP.toast((APP.theme === 'light' ? 'Light' : 'Dark') + ' theme on', 'ok');
  };
  APP.setAccent = function (a) {
    APP.accent = a;
    LS.set('rik_accent', a);
    document.documentElement.setAttribute('data-accent', a);
    $$('[data-accent-dot]').forEach(function (d) { d.classList.toggle('on', d.getAttribute('data-accent-dot') === a); });
  };

  /* ---------------- toasts ---------------- */
  var toastWrap = null;
  APP.toast = function (msg, type) {
    if (!toastWrap) {
      toastWrap = document.createElement('div');
      toastWrap.className = 'toasts';
      toastWrap.setAttribute('role', 'status');
      toastWrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastWrap);
    }
    var t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    var icon = type === 'ok' ? 'bi-check2-circle' : type === 'err' ? 'bi-exclamation-circle' : 'bi-stars';
    t.innerHTML = '<i class="bi ' + icon + '"></i><span>' + esc(msg) + '</span>';
    toastWrap.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 2600);
    setTimeout(function () { t.remove(); }, 2950);
  };

  /* ---------------- cart + wishlist ---------------- */
  var CART_KEY = 'rik_cart', WISH_KEY = 'rik_wish';
  APP.cart = LS.get(CART_KEY, []);
  APP.wish = LS.get(WISH_KEY, []);
  if (!Array.isArray(APP.cart)) APP.cart = [];
  if (!Array.isArray(APP.wish)) APP.wish = [];
  APP.cart = APP.cart.filter(function (l) { return l && product(l.id) && l.qty > 0; });
  APP.wish = APP.wish.filter(function (id) { return !!product(id); });

  function saveCart() { LS.set(CART_KEY, APP.cart); }
  function saveWish() { LS.set(WISH_KEY, APP.wish); }
  APP.cartCount = function () { return APP.cart.reduce(function (n, l) { return n + l.qty; }, 0); };
  APP.cartTotal = function () {
    return APP.cart.reduce(function (n, l) { var p = product(l.id); return n + (p ? p.p * l.qty : 0); }, 0);
  };
  APP.inCart = function (id) { return APP.cart.some(function (l) { return l.id === id; }); };

  function paintBadges() {
    var n = APP.cartCount();
    $$('#cartCount, [data-cart-count]').forEach(function (b) {
      b.textContent = n;
      if (b.tagName !== 'SPAN') b.hidden = n === 0;
    });
    $$('[data-add]').forEach(function (b) {
      var id = b.getAttribute('data-add');
      var p = product(id);
      if (p && p.p > 0) {
        b.classList.toggle('in-cart', APP.inCart(id));
        b.innerHTML = APP.inCart(id)
          ? '<i class="bi bi-check2"></i> In cart'
          : '<i class="bi bi-plus-lg"></i> Add';
      }
    });
    $$('[data-wish]').forEach(function (b) {
      var on = APP.wish.indexOf(b.getAttribute('data-wish')) > -1;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.innerHTML = '<i class="bi ' + (on ? 'bi-heart-fill' : 'bi-heart') + '"></i>';
    });
  }

  function renderCart() {
    var box = $('#cartItems');
    if (!box) return;
    var count = APP.cartCount();
    var dc = $('#cartDrawerCount'); if (dc) dc.textContent = count + (count === 1 ? ' item' : ' items');
    if (!count) {
      box.innerHTML = '<div class="empty-state"><i class="bi bi-bag"></i><div><b>Your cart is empty</b><br><span class="small">Templates and guides land here.</span></div><a class="btn-grad" href="gallery.html">Browse the shop</a></div>';
    } else {
      box.innerHTML = APP.cart.map(function (l) {
        var p = product(l.id); if (!p) return '';
        return '<div class="cart-item" data-line="' + esc(p.id) + '">' +
          '<div class="ci-img"><img src="images/' + esc(p.img) + '.svg" alt="' + esc(p.t) + '"></div>' +
          '<div style="flex:1;min-width:0">' +
            '<h4>' + esc(p.t) + '</h4><small>' + esc(p.f) + '</small>' +
            '<div class="d-flex align-items-center gap-2">' +
              '<div class="qty"><button type="button" data-q="-1" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>' +
              '<span>' + l.qty + '</span>' +
              '<button type="button" data-q="1" aria-label="Increase quantity"><i class="bi bi-plus"></i></button></div>' +
              '<b class="small">' + APP.fmt(p.p * l.qty) + '</b>' +
            '</div>' +
          '</div>' +
          '<button class="ci-remove" data-remove aria-label="Remove ' + esc(p.t) + '"><i class="bi bi-x-lg"></i></button>' +
        '</div>';
      }).join('');
    }
    var sub = $('#cartSubtotal'); if (sub) sub.textContent = APP.fmt(APP.cartTotal());
    var approx = $('#cartApprox');
    if (approx) approx.textContent = APP.currency === 'usd' ? '≈ \u09F3' + Math.round(APP.cartTotal() * APP.rate).toLocaleString('en-US') + ' at today\u2019s sample rate' : '≈ $' + APP.cartTotal() + ' at today\u2019s sample rate';
    var co = $('#cartCheckout');
    if (co) {
      if (count) { co.removeAttribute('aria-disabled'); co.classList.remove('disabled'); co.href = 'checkout.html?cart=1'; }
      else { co.setAttribute('aria-disabled', 'true'); co.classList.add('disabled'); co.href = 'gallery.html'; }
    }
  }

  function openCart(open) {
    var d = $('#cartDrawer'), bd = $('#cartBd');
    if (!d) return;
    d.classList.toggle('show', open);
    bd && bd.classList.toggle('show', open);
    d.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) { renderCart(); var c = $('#cartClose'); c && c.focus(); }
  }
  APP.openCart = openCart;

  APP.add = function (id, qty, silent) {
    var p = product(id);
    if (!p) return;
    var line = APP.cart.filter(function (l) { return l.id === id; })[0];
    if (p.p === 0) { window.location.href = 'checkout.html?p=' + encodeURIComponent(id); return; }
    if (line) line.qty += (qty || 1); else APP.cart.push({ id: id, qty: qty || 1 });
    saveCart(); paintBadges(); renderCart();
    APP.toast(p.t + ' added to cart', 'ok');
    if (!silent) openCart(true);
  };
  APP.clearCart = function () {
    APP.cart = [];
    saveCart(); paintBadges(); renderCart();
  };
  APP.remove = function (id) {
    APP.cart = APP.cart.filter(function (l) { return l.id !== id; });
    saveCart(); paintBadges(); renderCart();
  };
  APP.setQty = function (id, delta) {
    var line = APP.cart.filter(function (l) { return l.id === id; })[0];
    if (!line) return;
    line.qty = Math.max(1, line.qty + delta);
    saveCart(); paintBadges(); renderCart();
  };
  APP.wishToggle = function (id) {
    var p = product(id);
    var i = APP.wish.indexOf(id);
    if (i > -1) { APP.wish.splice(i, 1); APP.toast('Removed from wishlist'); }
    else { APP.wish.push(id); APP.toast((p ? p.t : 'Item') + ' saved', 'ok'); }
    saveWish(); paintBadges();
    window.dispatchEvent(new CustomEvent('wishchange', { detail: id }));
  };

  /* drawer markup (injected once per page) */
  function injectCart() {
    if ($('#cartDrawer')) return;
    var bd = document.createElement('div');
    bd.className = 'drawer-bd'; bd.id = 'cartBd';
    var d = document.createElement('aside');
    d.className = 'drawer'; d.id = 'cartDrawer'; d.setAttribute('aria-label', 'Shopping cart'); d.setAttribute('aria-hidden', 'true');
    d.innerHTML =
      '<div class="drawer-head"><h3><i class="bi bi-bag" style="color:var(--accent-2)"></i> Your cart <span class="badge-soft" id="cartDrawerCount">0 items</span></h3>' +
      '<button class="icon-btn" id="cartClose" aria-label="Close cart"><i class="bi bi-x-lg"></i></button></div>' +
      '<div class="drawer-body" id="cartItems"></div>' +
      '<div class="drawer-foot">' +
        '<div class="sum-total"><span class="muted small">Subtotal</span><b id="cartSubtotal">$0</b></div>' +
        '<div id="cartApprox" class="small muted"></div>' +
        '<div class="d-flex gap-2"><a class="btn-grad" id="cartCheckout" href="checkout.html?cart=1" style="flex:1;justify-content:center">Checkout</a>' +
        '<a class="btn-ghost" href="gallery.html" id="cartContinue">Shop</a></div>' +
        '<p class="small muted mb-0 d-flex align-items-center gap-1"><i class="bi bi-shield-check"></i> Digital delivery by email after payment is verified.</p>' +
      '</div>';
    document.body.appendChild(bd);
    document.body.appendChild(d);

    bd.addEventListener('click', function () { openCart(false); });
    $('#cartClose').addEventListener('click', function () { openCart(false); });
    d.addEventListener('click', function (e) {
      var rm = e.target.closest('[data-remove]');
      if (rm) { APP.remove(rm.closest('[data-line]').getAttribute('data-line')); return; }
      var q = e.target.closest('[data-q]');
      if (q) { APP.setQty(q.closest('[data-line]').getAttribute('data-line'), parseInt(q.getAttribute('data-q'), 10)); }
    });
  }

  /* ---------------- command palette ---------------- */
  var cmd = null, cmdInput = null, cmdList = null, cmdIdx = 0, cmdItems = [];
  var ICON = { Page: 'bi-file-earmark-text', Product: 'bi-bag', Service: 'bi-tools', Blog: 'bi-journal-text', Section: 'bi-hash', Work: 'bi-briefcase' };

  function actionItems() {
    return [
      { t: 'Toggle dark / light theme', d: 'Appearance', ic: 'bi-circle-half', run: function () { APP.toggleTheme(); } },
      { t: 'Colour: Blue', d: 'Appearance', ic: 'bi-palette', run: function () { APP.setAccent('blue'); } },
      { t: 'Colour: Emerald', d: 'Appearance', ic: 'bi-palette', run: function () { APP.setAccent('emerald'); } },
      { t: 'Colour: Amber', d: 'Appearance', ic: 'bi-palette', run: function () { APP.setAccent('amber'); } },
      { t: 'Colour: Rose', d: 'Appearance', ic: 'bi-palette', run: function () { APP.setAccent('rose'); } },
      { t: 'Colour: Violet', d: 'Appearance', ic: 'bi-palette', run: function () { APP.setAccent('violet'); } },
      { t: 'Open documents', d: 'Downloads', ic: 'bi-folder2-open', run: function () { location.href = 'documents.html'; } },
      { t: 'Download CV', d: 'Profile', ic: 'bi-download', run: function () { openCV(); } },
      { t: 'Copy email address', d: 'Contact', ic: 'bi-clipboard', run: function () { copyText(contactEmail(), 'Email copied'); } },
      { t: 'Get a quote', d: 'Services', ic: 'bi-calculator', run: function () { location.href = 'contact.html?subject=Quote%20request'; } }
    ];
  }
  function contactEmail() { return (typeof CONFIG !== 'undefined' && CONFIG.email) ? CONFIG.email : 'rakib.kst7@gmail.com'; }
  function openCV() { var m = $('#cvModal'); if (m && window.bootstrap) new bootstrap.Modal(m).show(); }

  function copyText(txt, okMsg) {
    var done = function () { APP.toast(okMsg || 'Copied', 'ok'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { fallback(); });
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { APP.toast('Could not copy', 'err'); }
      ta.remove();
    }
  }
  APP.copy = copyText;

  function buildCmd() {
    if (cmd) return;
    var wrap = document.createElement('div');
    wrap.className = 'cmdk'; wrap.id = 'cmdk'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Command palette');
    wrap.innerHTML =
      '<div class="cmdk-bd"></div>' +
      '<div class="cmdk-panel">' +
        '<div class="cmdk-top"><i class="bi bi-search"></i><input id="cmdInput" class="cmdk-input" placeholder="Search pages, products, posts, actions\u2026" autocomplete="off" spellcheck="false" aria-label="Search">' +
        '<kbd class="kbd">ESC</kbd><button type="button" class="cmdk-x" id="cmdClose" aria-label="Close search" title="Close"><i class="bi bi-x-lg"></i></button></div>' +
        '<div class="cmdk-list" id="cmdList" role="listbox"></div>' +
        '<div class="cmdk-foot"><span><kbd class="kbd">\u2191</kbd><kbd class="kbd">\u2193</kbd> navigate</span><span><kbd class="kbd">\u21B5</kbd> open</span><span class="ms-auto"><i class="bi bi-stars"></i> Site search</span></div>' +
      '</div>';
    document.body.appendChild(wrap);
    cmd = wrap; cmdInput = $('#cmdInput'); cmdList = $('#cmdList');
    wrap.querySelector('.cmdk-bd').addEventListener('click', function () { closeCmd(); });
    $('#cmdClose').addEventListener('click', function () { closeCmd(); });
    cmdInput.addEventListener('input', function () { cmdIdx = 0; renderCmd(); });
    cmdInput.addEventListener('keydown', onCmdKey);
  }
  function searchItems(q) {
    var items = [];
    if (typeof SITE_INDEX !== 'undefined') {
      var tk = q.toLowerCase().split(/\s+/).filter(Boolean);
      var scored = SITE_INDEX.map(function (it) {
        var t = it.t.toLowerCase(), h = t + ' ' + String(it.d || '').toLowerCase() + ' ' + String(it.k || '').toLowerCase();
        if (tk.length && !tk.every(function (w) { return h.indexOf(w) > -1; })) return null;
        var s = tk.length ? tk.reduce(function (n, w) { return n + (t.indexOf(w) === 0 ? 5 : h.indexOf(w) > -1 ? 3 : 1); }, 0) : 0;
        if (it.ty === 'Blog') s += 2;
        return { it: it, s: s };
      }).filter(Boolean).sort(function (a, b) { return b.s - a.s; });
      scored.slice(0, q ? 8 : 5).forEach(function (x) {
        items.push({ t: x.it.t, d: x.it.ty + ' \u00b7 ' + x.it.d, ic: ICON[x.it.ty] || 'bi-search', href: x.it.u });
      });
    }
    if (!q) actionItems().forEach(function (a) { items.unshift(a); });
    else {
      actionItems().forEach(function (a) {
        if ((a.t + ' ' + a.d).toLowerCase().indexOf(q.toLowerCase()) > -1) items.push(a);
      });
    }
    return items;
  }
  var HKEY = 'rik_recent_cmd', HMAX = 4;
  APP.recent = LS.get(HKEY, []);
  APP.pushRecent = function (t) {
    APP.recent = [t].concat(APP.recent.filter(function (x) { return x !== t; })).slice(0, HMAX);
    LS.set(HKEY, APP.recent);
  };

  function renderCmd() {
    var q = cmdInput.value.trim();
    cmdItems = searchItems(q);
    if (!q && APP.recent && APP.recent.length) {
      var rec = APP.recent.map(function (t) {
        var found = (typeof SITE_INDEX !== 'undefined') && SITE_INDEX.filter(function (s) { return s.t === t; })[0];
        return found ? { t: found.t, d: 'Recent \u00b7 ' + found.ty, ic: ICON[found.ty] || 'bi-search', href: found.u } : null;
      }).filter(Boolean);
      if (rec.length) cmdItems = rec.concat(cmdItems);
    }
    if (!cmdItems.length) {
      cmdList.innerHTML = '<div class="cmdk-empty"><i class="bi bi-search"></i><div class="mt-2">No matches for \u201c' + esc(q) + '\u201d</div></div>';
      return;
    }
    var html = '', group = '';
    cmdItems.forEach(function (it, i) {
      var g = it.d && it.d.indexOf('Recent') === 0 ? 'Recent' : (!q ? (it.href ? 'Jump to' : 'Actions') : '');
      if (g && g !== group) { group = g; html += '<div class="cmdk-group">' + g + '</div>'; }
      html += '<div class="cmdk-item' + (i === 0 ? ' on' : '') + '" role="option" data-i="' + i + '" aria-selected="' + (i === 0) + '">' +
        '<i class="bi ' + esc(it.ic || 'bi-arrow-right') + '"></i><span>' + esc(it.t) + '</span>' + (it.d ? '<small>' + esc(it.d) + '</small>' : '') + '</div>';
    });
    cmdList.innerHTML = html;
    cmdIdx = 0;
  }
  function moveCmd(d) {
    if (!cmdItems.length) return;
    cmdIdx = (cmdIdx + d + cmdItems.length) % cmdItems.length;
    $$('.cmdk-item', cmdList).forEach(function (el, i) {
      var on = i === cmdIdx;
      el.classList.toggle('on', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) el.scrollIntoView({ block: 'nearest' });
    });
  }
  function runCmd(i) {
    var it = cmdItems[i];
    if (!it) return;
    closeCmd();
    if (it.run) it.run();
    else if (it.href) {
      if (APP.pushRecent && typeof SITE_INDEX !== 'undefined' && SITE_INDEX.some(function (s) { return s.t === it.t; })) APP.pushRecent(it.t);
      location.href = it.href;
    }
  }
  function onCmdKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveCmd(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveCmd(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); runCmd(cmdIdx); }
    else if (e.key === 'Escape') { e.preventDefault(); closeCmd(); }
    else if (e.key === 'Tab') { e.preventDefault(); moveCmd(e.shiftKey ? -1 : 1); }
  }
  function openCmd() {
    buildCmd();
    cmd.classList.add('show');
    document.body.style.overflow = 'hidden';
    cmdInput.value = ''; renderCmd();
    setTimeout(function () { cmdInput.focus(); }, 40);
  }
  function closeCmd() {
    if (!cmd) return;
    cmd.classList.remove('show');
    document.body.style.overflow = '';
  }
  APP.openCmd = openCmd;

  /* ---------------- clock ---------------- */
  function startClock() {
    var el = $('#clock'); if (!el) return;
    var out = $('span', el) || el;
    var tick = function () {
      var t;
      try {
        t = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false });
      } catch (e) { t = new Date().toTimeString().slice(0, 5); }
      out.textContent = t;
      el.setAttribute('datetime', new Date().toISOString());
    };
    tick(); setInterval(tick, 15000);
  }

  /* ---------------- reveal + count-up ---------------- */
  function startReveal() {
    var root = $('.content') || document.documentElement;
    var sel = '.app-card,.section-title,.stat,.bp,.tile-wrap,.step,.accordion-item,.widget,.quote,.profile-card,.hero-card,.fact,.prod-card,.timeline .tl-item,.search-hero,.contact-card,.ck-card';
    if (reduceMotion || !('IntersectionObserver' in window)) {
      $$(sel, root).forEach(function (el) { el.classList.add('rv', 'in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
        en.target.addEventListener('transitionend', function () { en.target.style.transitionDelay = ''; }, { once: true });
      });
    }, { root: root === document.documentElement ? null : root, threshold: 0.06 });
    $$(sel, root).forEach(function (el, k) {
      if (el.closest('.hero-card') && el !== el.closest('.hero-card')) return;
      el.classList.add('rv');
      el.style.transitionDelay = ((k % 7) * 55) + 'ms';
      io.observe(el);
    });
    // meters
    var mio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); mio.unobserve(e.target); } });
    }, { threshold: .2 });
    $$('.meter', root).forEach(function (m) { mio.observe(m); });
  }

  function countUp() {
    var els = $$('[data-count]');
    if (!els.length) return;
    els.forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduceMotion) { el.textContent = target + suffix; return; }
      var t0 = null, dur = 1300;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * e) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { requestAnimationFrame(step); io.unobserve(el); } });
      }, { threshold: .4 });
      io.observe(el);
    });
  }

  /* ---------------- spotlight + magnetic hover ---------------- */
  function spotlight() {
    if (reduceMotion || !window.matchMedia('(pointer:fine)').matches) return;
    var raf = null, last = null;
    document.addEventListener('pointermove', function (e) {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var el = last.target.closest && last.target.closest('.app-card,.prod-card,.stat,.hero-card,.dm-card');
        if (!el) return;
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (last.clientX - r.left) + 'px');
        el.style.setProperty('--my', (last.clientY - r.top) + 'px');
      });
    }, { passive: true });
  }

  /* ---------------- install shell ---------------- */
  function installShell() {
    // theme toggle + accent dots
    $$('[data-theme-toggle]').forEach(function (b) { b.addEventListener('click', APP.toggleTheme); });
    $$('[data-accent-dot]').forEach(function (d) {
      d.addEventListener('click', function () { APP.setAccent(d.getAttribute('data-accent-dot')); APP.toast('Accent: ' + d.getAttribute('data-accent-dot'), 'ok'); });
    });
    // command palette triggers
    $$('#cmdBtn, [data-cmdk]').forEach(function (b) { b.addEventListener('click', openCmd); });
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmd(); }
      else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey) { e.preventDefault(); openCmd(); }
      else if (e.key === 'Escape') {
        if (cmd && cmd.classList.contains('show')) { closeCmd(); return; }
        var d = $('#cartDrawer');
        if (d && d.classList.contains('show')) openCart(false);
        var s = $('#side');
        if (s && s.classList.contains('open')) toggleSide(false);
      }
    });
    // cart
    injectCart();
    $$('#cartBtn, [data-open-cart]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); openCart(true); });
    });
    document.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) { e.preventDefault(); APP.add(add.getAttribute('data-add')); return; }
      var buy = e.target.closest('[data-buy]');
      if (buy) {
        e.preventDefault();
        var id = buy.getAttribute('data-buy'), p = product(id);
        if (p && p.p === 0) { location.href = 'checkout.html?p=' + encodeURIComponent(id); return; }
        if (p) { APP.add(id, 1, true); setTimeout(function () { location.href = 'checkout.html?cart=1'; }, 300); }
        return;
      }
      var wish = e.target.closest('[data-wish]');
      if (wish) { e.preventDefault(); APP.wishToggle(wish.getAttribute('data-wish')); return; }
      var copy = e.target.closest('[data-copy]');
      if (copy) { e.preventDefault(); copyText(copy.getAttribute('data-copy'), 'Copied'); return; }
    });
    // mobile sidebar
    $('#menuBtn') && $('#menuBtn').addEventListener('click', function () { toggleSide(true); });
    $('#backdrop') && $('#backdrop').addEventListener('click', function () { toggleSide(false); });
    $$('#side a').forEach(function (a) { a.addEventListener('click', function () { toggleSide(false); }); });
    // CV modal links
    if (typeof CONFIG !== 'undefined') {
      var dl = $('#cvDownload'), vw = $('#cvView');
      if (dl) dl.href = 'https://drive.google.com/uc?export=download&id=' + CONFIG.cvFileId;
      if (vw) vw.href = 'https://drive.google.com/file/d/' + CONFIG.cvFileId + '/view';
    }
    // width switch (legacy feature, still supported)
    var r = document.documentElement;
    $$('.wsw button').forEach(function (b) {
      b.addEventListener('click', function () {
        r.dataset.w = b.dataset.w;
        try { localStorage.setItem('pw', b.dataset.w); } catch (e) { }
        $$('.wsw button').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
      b.classList.toggle('on', b.dataset.w === (r.dataset.w || 'default'));
    });
    if (typeof CONFIG !== 'undefined' && CONFIG.linkedin) $$('[data-linkedin]').forEach(function (a) { a.href = CONFIG.linkedin; });
    // currency switches
    $$('[data-cur]').forEach(function (b) { b.addEventListener('click', function () { APP.setCurrency(b.getAttribute('data-cur')); }); });
    // year
    $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    // badges/state
    paintBadges(); renderCart();
    $$('[data-cur]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-cur') === APP.currency); });
    APP.repaintPrices();
    // back to top
    var c = $('.content');
    if (c) {
      var btt = document.createElement('button');
      btt.className = 'to-top'; btt.setAttribute('aria-label', 'Back to top');
      btt.innerHTML = '<i class="bi bi-arrow-up"></i>';
      document.body.appendChild(btt);
      btt.addEventListener('click', function () { c.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });
      c.addEventListener('scroll', function () { btt.classList.toggle('show', c.scrollTop > 420); }, { passive: true });
    }
    // prefetch on hover (small speed win)
    var seen = {};
    document.addEventListener('mouseover', function (e) {
      var a = e.target.closest && e.target.closest('a[href$=".html"],a[href*=".html?"]');
      if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || /^https?:/.test(href) || seen[href]) return;
      seen[href] = 1;
      var l = document.createElement('link');
      l.rel = 'prefetch'; l.href = href; document.head.appendChild(l);
    }, { passive: true });
  }
  function toggleSide(open) {
    var side = $('#side'), bd = $('#backdrop');
    if (!side) return;
    side.classList.toggle('open', open);
    bd && bd.classList.toggle('show', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  /* ---------------- search API (shared with search page) ---------------- */
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  window.SEARCH = {
    find: function (q) {
      if (typeof SITE_INDEX === 'undefined') return [];
      var tk = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
      if (!tk.length) return [];
      return SITE_INDEX.map(function (it) {
        var t = it.t.toLowerCase(), h = t + ' ' + String(it.d || '').toLowerCase() + ' ' + String(it.k || '').toLowerCase();
        if (!tk.every(function (w) { return h.indexOf(w) > -1; })) return null;
        var s = tk.reduce(function (n, w) { return n + (t.indexOf(w) === 0 ? 5 : t.indexOf(w) > -1 ? 4 : 2); }, 0);
        if (it.ty === 'Blog') s += 2;
        if (it.ty === 'Page') s += 1;
        return { it: it, s: s };
      }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.it; });
    },
    hl: function (txt, q) {
      var tk = String(q || '').trim().split(/\s+/).filter(Boolean).map(escapeRe);
      if (!tk.length) return esc(txt);
      return esc(txt).replace(new RegExp('(' + tk.join('|') + ')', 'ig'), '<mark>$1</mark>');
    }
  };

  /* ---------------- boot ---------------- */
  ready(function () {
    if (typeof CONFIG !== 'undefined' && CONFIG.usdToBdt) APP.rate = CONFIG.usdToBdt;
    APP.setCurrency(APP.currency);
    if (!document.documentElement.getAttribute('data-theme')) {
      var saved = APP.theme || 'light';
      applyTheme(saved);
    } else {
      applyTheme(document.documentElement.getAttribute('data-theme'));
    }
    APP.setAccent(APP.accent);
    installShell();
    startClock();
    startReveal();
    countUp();
    spotlight();
  });

  /* view-transition + page title helper */
  APP.page = function () { return location.pathname.split('/').pop() || 'index.html'; };
})();
