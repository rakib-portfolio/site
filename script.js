/* =========================================================================
   script.js — page logic
   Home widgets, quote estimator, blog, single post, gallery demos,
   checkout (single product + cart) and the contact form.
   Shared shell behaviour lives in core.js.
   ========================================================================= */

/* ====== SETTINGS (edit these lines) ====== */
const CONFIG = {
  linkedin: 'https://www.linkedin.com/in/rakib-kst7', // your LinkedIn profile link
  email: 'rakib.kst7@gmail.com',            // orders & messages arrive here
  cvFileId: '1IHqC10fyD8qnNIFmIHae7IPhhJWrwYCR', // CV file id (Google Drive)
  freeLink: 'https://drive.google.com/',     // download link of the FREE product
  usdToBdt: 120,                              // set your own USD -> BDT rate
  pay: [                                      // payment methods shown on checkout
    { id: 'bkash', name: 'bKash', icon: 'bi-phone', type: 'mobile', number: '01723270948' },
    { id: 'nagad', name: 'Nagad', icon: 'bi-phone', type: 'mobile', number: '01723270948' },
    { id: 'rocket', name: 'Rocket', icon: 'bi-phone', type: 'mobile', number: '01XXXXXXXXXX' },
    { id: 'paypal', name: 'PayPal', icon: 'bi-paypal', type: 'link', url: 'https://paypal.me/yourname' },
    { id: 'card', name: 'Card / other payment link', icon: 'bi-credit-card', type: 'link', url: '' }
  ]
};

(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ready = function (fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  };
  var money = function (n, dec) { return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: dec == null ? 2 : dec, maximumFractionDigits: dec == null ? 2 : dec }); };
  var dt = function (d) {
    try { return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); }
    catch (e) { return d; }
  };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function postCard(p) {
    return '<a class="bp" href="post.html?id=' + esc(p.id) + '">' +
      '<div class="bt" style="background:' + p.g + '"><i class="bi ' + esc(p.ic) + '"></i></div>' +
      '<div class="bb"><span class="bcat">' + esc(p.cat) + '</span><h3>' + esc(p.t) + '</h3><p>' + esc(p.ex) + '</p>' +
      '<div class="bm"><span class="av">RI</span><b>Rakibul Islam</b><span>' + dt(p.date) + '</span>' +
      '<span><i class="bi bi-clock"></i> ' + p.rt + ' min</span></div></div></a>';
  }

  /* ---------------------------------------------------------------- HOME */
  function initHome() {
    // rotating role label
    var rot = $('#roleRotator');
    if (rot) {
      var roles = ['Assistant Accountant', 'Production Cost Accountant', 'Production & Warehouse Professional', 'Web Design & Development', 'WordPress Builder', 'Spreadsheet Builder'];
      var i = 0;
      if (reduce) {
        setInterval(function () { i = (i + 1) % roles.length; rot.textContent = roles[i]; }, 3200);
      } else {
        var pos = 0, deleting = false;
        var tick = function () {
          if (!deleting) {
            pos++;
            if (pos > roles[i].length) { deleting = true; pos = roles[i].length; return setTimeout(tick, 2100); }
          } else {
            pos--;
            if (pos < 1) { deleting = false; i = (i + 1) % roles.length; pos = 0; return setTimeout(tick, 260); }
          }
          rot.textContent = roles[i].slice(0, pos);
          setTimeout(tick, deleting ? 34 : 62);
        };
        rot.textContent = '';
        setTimeout(tick, 700);
      }
    }

    // latest posts
    var latest = $('#latestPosts');
    if (latest && typeof POSTS !== 'undefined') {
      latest.innerHTML = POSTS.slice(0, 3).map(postCard).join('');
    }

    // live cost sheet
    var widget = $('#costWidget');
    if (widget) {
      var inputs = {
        material: $('#cMaterial'), labour: $('#cLabour'), overhead: $('#cOverhead'),
        qty: $('#cQty'), margin: $('#cMargin')
      };
      var defaults = { material: 4.2, labour: 2.5, overhead: 1.8, qty: 1000, margin: 18 };
      var paintRange = function (el) {
        var min = parseFloat(el.min), max = parseFloat(el.max), v = parseFloat(el.value);
        el.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%');
      };
      var calc = function () {
        var m = parseFloat(inputs.material.value), l = parseFloat(inputs.labour.value), o = parseFloat(inputs.overhead.value);
        var qty = parseFloat(inputs.qty.value), margin = parseFloat(inputs.margin.value);
        var unit = m + l + o;
        var price = margin >= 100 ? unit : unit / (1 - margin / 100);
        $('#oMaterial').textContent = money(m);
        $('#oLabour').textContent = money(l);
        $('#oOverhead').textContent = money(o);
        $('#oQty').textContent = qty.toLocaleString('en-US');
        $('#oMargin').textContent = margin + '%';
        $('#cUnit').textContent = money(unit);
        $('#cPrice').textContent = money(price);
        $('#cMarginOut').textContent = money(price - unit);
        $('#cBatch').textContent = money(unit * qty, 0);
        var sum = unit || 1;
        $('#barMat').style.width = (m / sum * 100) + '%';
        $('#barLab').style.width = (l / sum * 100) + '%';
        $('#barOh').style.width = (o / sum * 100) + '%';
      };
      Object.keys(inputs).forEach(function (k) {
        inputs[k].addEventListener('input', function () { paintRange(inputs[k]); calc(); });
        paintRange(inputs[k]);
      });
      $('#costReset') && $('#costReset').addEventListener('click', function () {
        inputs.material.value = defaults.material; inputs.labour.value = defaults.labour;
        inputs.overhead.value = defaults.overhead; inputs.qty.value = defaults.qty; inputs.margin.value = defaults.margin;
        Object.keys(inputs).forEach(function (k) { paintRange(inputs[k]); });
        calc();
      });
      calc();
    }
  }

  /* ------------------------------------------------------------ SERVICES */
  function initQuote() {
    var box = $('#quoteWidget');
    if (!box || typeof QUOTE === 'undefined') return;
    var sel = $('#qService'), scope = $('#qScope'), label = $('#qScopeLabel'), value = $('#qScopeValue');
    var speeds = $('#qSpeeds'), low = $('#qLow'), high = $('#qHigh'), days = $('#qDays'), req = $('#qRequest');
    var speedId = 'standard';

    sel.innerHTML = QUOTE.services.map(function (s) { return '<option value="' + esc(s.id) + '">' + esc(s.t) + '</option>'; }).join('');
    speeds.innerHTML = QUOTE.speeds.map(function (s) {
      return '<button type="button" class="chip' + (s.id === 'standard' ? ' on' : '') + '" data-speed="' + esc(s.id) + '" aria-pressed="' + (s.id === 'standard') + '"><i class="bi bi-lightning-charge"></i>' + esc(s.t) + ' <span class="muted">' + esc(s.note) + '</span></button>';
    }).join('');

    var service = function () { return QUOTE.services.filter(function (s) { return s.id === sel.value; })[0] || QUOTE.services[0]; };
    var speed = function () { return QUOTE.speeds.filter(function (s) { return s.id === speedId; })[0] || QUOTE.speeds[0]; };

    var syncScope = function () {
      var s = service();
      scope.min = s.min; scope.max = s.max;
      if (+scope.value < s.min) scope.value = s.min;
      if (+scope.value > s.max) scope.value = s.max;
      label.textContent = s.label;
      scope.style.setProperty('--p', ((scope.value - s.min) / Math.max(1, s.max - s.min) * 100) + '%');
      value.textContent = scope.value;
    };

    var calc = function () {
      var s = service(), sp = speed();
      var base = s.base + s.step * (Number(scope.value) - 1);
      var est = base * sp.m;
      var lo = Math.round(est * 0.9 / 10) * 10, hi = Math.round(est * 1.1 / 10) * 10;
      low.textContent = money(lo, 0);
      high.textContent = money(hi, 0);
      var d = Math.round(s.days + Number(scope.value) * (s.id === 'ongoing-support' ? 0 : 0.4));
      days.textContent = 'about ' + d;
      var subject = 'Quote request: ' + s.t;
      var msg = 'Service: ' + s.t + '\nScope: ' + scope.value + ' ' + s.label.toLowerCase() + '\nPace: ' + sp.t + '\nEstimate shown on site: ' + money(lo, 0) + '–' + money(hi, 0) + '\n\nAbout the project: ';
      req.setAttribute('href', 'contact.html?subject=' + encodeURIComponent(subject) + '&msg=' + encodeURIComponent(msg));
    };

    sel.addEventListener('change', function () { syncScope(); calc(); });
    scope.addEventListener('input', function () { syncScope(); calc(); });
    speeds.addEventListener('click', function (e) {
      var b = e.target.closest('[data-speed]'); if (!b) return;
      speedId = b.getAttribute('data-speed');
      $$('[data-speed]', speeds).forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      calc();
    });
    syncScope(); calc();
  }

  /* --------------------------------------------------------------- SEARCH */
  function initSearch() {
    var results = $('#results');
    if (!results || !window.SEARCH) return;
    var title = $('#srTitle'), input = $('#searchPageInput');
    var params = new URLSearchParams(location.search);
    var initial = params.get('q') || '';
    if (input) input.value = initial;

    var render = function (q) {
      q = (q || '').trim();
      if (title) title.textContent = q ? 'Results for “' + q + '”' : 'Search';
      if (!q) {
        results.innerHTML = '<p class="text-muted" style="grid-column:1/-1">Type a keyword above, or try one of the popular searches below.</p>';
        return;
      }
      var r = window.SEARCH.find(q);
      title.textContent = 'Results for “' + q + '” (' + r.length + ')';
      results.innerHTML = r.length ? r.map(function (x) {
        var icon = { Page: 'bi-file-earmark-text', Product: 'bi-bag', Service: 'bi-tools', Blog: 'bi-journal-text', Section: 'bi-hash', Work: 'bi-briefcase' }[x.ty] || 'bi-search';
        return '<a class="app-card" href="' + esc(x.u) + '"><span class="ic" style="background:var(--grad)"><i class="bi ' + icon + '"></i></span><div><h3>' + window.SEARCH.hl(x.t, q) + '</h3><p>' + esc(x.ty) + ' · ' + window.SEARCH.hl(x.d, q) + '</p></div></a>';
      }).join('') : '<p class="text-muted" style="grid-column:1/-1">No results found. Try a broader keyword, or <a href="contact.html">ask me directly</a>.</p>';
    };

    if (input) {
      var t;
      input.addEventListener('input', function () {
        clearTimeout(t);
        t = setTimeout(function () {
          render(input.value);
          var u = new URL(location.href);
          if (input.value.trim()) u.searchParams.set('q', input.value.trim()); else u.searchParams.delete('q');
          history.replaceState(null, '', u);
        }, 160);
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); render(input.value); } });
    }
    render(initial);
  }

  /* ----------------------------------------------------------------- BLOG */
  function initBlog() {
    var list = $('#blogList');
    if (!list || typeof POSTS === 'undefined') return;
    var inp = $('#blogSearch'), sg = $('#blogSugg'), fb = $('#bFilters'), empty = $('#blogEmpty'), count = $('#blogCount');
    var cat = 'all', q = new URLSearchParams(location.search).get('q') || '';
    var layout = '1';
    try { layout = localStorage.getItem('bs') || '1'; } catch (e) { }
    if (inp) inp.value = q;

    fb.innerHTML = ['all'].concat(Array.from(new Set(POSTS.map(function (p) { return p.cat; })))).map(function (c) {
      var n = c === 'all' ? POSTS.length : POSTS.filter(function (p) { return p.cat === c; }).length;
      return '<button type="button" class="btn' + (c === 'all' ? ' on' : '') + '" data-c="' + esc(c) + '">' + esc(c === 'all' ? 'All' : c) + ' <small>' + n + '</small></button>';
    }).join('');

    var match = function (p, query) {
      var h = (p.t + ' ' + p.ex + ' ' + p.cat + ' ' + p.tags).toLowerCase();
      return query.toLowerCase().split(/\s+/).filter(Boolean).every(function (w) { return h.indexOf(w) > -1; });
    };
    var hl = function (t, query) {
      var k = query.trim().split(/\s+/).filter(Boolean).map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
      return k.length ? t.replace(new RegExp('(' + k.join('|') + ')', 'ig'), '<mark>$1</mark>') : t;
    };

    var draw = function () {
      var r = POSTS.filter(function (p) { return (cat === 'all' || p.cat === cat) && match(p, q); });
      list.className = 'bl s' + layout;
      list.innerHTML = r.map(function (p) {
        var card = postCard(p);
        return q ? card.replace(esc(p.t), hl(p.t, q)) : card;
      }).join('');
      if (empty) empty.classList.toggle('d-none', r.length > 0);
      if (count) count.textContent = r.length + (r.length === 1 ? ' post' : ' posts');
      $$('.layout-sw button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-s') === layout); });
    };

    fb.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return;
      cat = b.getAttribute('data-c');
      $$('button', fb).forEach(function (x) { x.classList.toggle('on', x === b); });
      draw();
    });
    $$('.layout-sw button').forEach(function (b) {
      b.addEventListener('click', function () {
        layout = b.getAttribute('data-s');
        try { localStorage.setItem('bs', layout); } catch (e) { }
        draw();
      });
    });

    var idx = -1;
    var sug = function () {
      if (!inp) return;
      var v = inp.value.trim(); idx = -1;
      if (!v) { sg.style.display = 'none'; return; }
      var r = POSTS.filter(function (p) { return match(p, v); }).slice(0, 6);
      sg.innerHTML = r.length ? r.map(function (p) {
        return '<a class="sg" href="post.html?id=' + esc(p.id) + '"><i class="bi ' + esc(p.ic) + '"></i><span><b>' + hl(p.t, v) + '</b><small>' + esc(p.cat) + ' · ' + dt(p.date) + '</small></span></a>';
      }).join('') : '<div class="sg-no">No matching posts</div>';
      sg.style.display = 'block';
    };
    if (inp) {
      inp.addEventListener('input', function () { q = inp.value.trim(); draw(); sug(); });
      inp.addEventListener('focus', sug);
      inp.addEventListener('keydown', function (e) {
        var a = sg.querySelectorAll('.sg');
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault(); if (!a.length) return;
          idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length;
          a.forEach(function (x, k) { x.classList.toggle('on', k === idx); });
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (idx >= 0 && a[idx]) location.href = a[idx].getAttribute('href');
          else sg.style.display = 'none';
        } else if (e.key === 'Escape') sg.style.display = 'none';
      });
      document.addEventListener('click', function (e) { if (!e.target.closest('.bsearch')) sg.style.display = 'none'; });
    }
    draw();
  }

  /* ------------------------------------------------------------- BLOG POST */
  function initPost() {
    var box = $('#postView');
    if (!box || typeof POSTS === 'undefined') return;
    var id = new URLSearchParams(location.search).get('id');
    var p = POSTS.filter(function (x) { return x.id === id; })[0];
    if (!p) {
      box.innerHTML = '<div class="alert alert-warning">Post not found. <a href="blog.html">Back to the blog</a></div>';
      return;
    }
    document.title = p.t + ' — Rakibul Islam';
    var rel = POSTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 3);
    var shareUrl = encodeURIComponent(location.href);
    var shareTxt = encodeURIComponent(p.t);

    box.innerHTML =
      '<a class="btn-soft" href="blog.html"><i class="bi bi-arrow-left"></i>All articles</a>' +
      '<article class="post-full mt-3">' +
        '<span class="bcat">' + esc(p.cat) + '</span>' +
        '<h1 class="post-title">' + esc(p.t) + '</h1>' +
        '<div class="bm mb-3"><span class="av">RI</span><b>Rakibul Islam</b><span>' + dt(p.date) + '</span>' +
        '<span><i class="bi bi-clock"></i> ' + p.rt + ' min read</span></div>' +
        '<div class="bt big" style="background:' + p.g + '"><i class="bi ' + esc(p.ic) + '"></i></div>' +
        p.b.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') +
        '<div class="post-tags mt-4">' + String(p.tags).split(' ').filter(Boolean).map(function (t) { return '<span class="tag">#' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="post-share">' +
          '<b>Share this article</b>' +
          '<button class="btn-soft" type="button" id="copyPost"><i class="bi bi-link-45deg"></i>Copy link</button>' +
          '<a class="btn-soft" target="_blank" rel="noopener" href="https://wa.me/?text=' + shareTxt + '%20' + shareUrl + '"><i class="bi bi-whatsapp"></i>WhatsApp</a>' +
          '<a class="btn-soft" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' + shareUrl + '"><i class="bi bi-linkedin"></i>LinkedIn</a>' +
          '<a class="btn-soft" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' + shareTxt + '&url=' + shareUrl + '"><i class="bi bi-twitter-x"></i>Post</a>' +
        '</div>' +
        '<div class="author-box"><span class="avatar" style="width:56px;height:56px;font-size:18px;flex:0 0 56px;border-radius:17px">RI</span>' +
          '<div><b>Rakibul Islam</b><p class="small mb-0" style="color:var(--muted)">Assistant accountant and web developer in Kushtia, Bangladesh. Writes about cost accounting, Excel systems and small business websites.</p></div>' +
          '<a class="btn-soft ms-auto" href="contact.html">Hire me</a></div>' +
      '</article>' +
      (rel.length ? '<h2 class="section-title" style="margin-top:34px">Related posts</h2><div class="related-grid" style="margin-top:14px">' + rel.map(postCard).join('') + '</div>' : '');

    // reading progress
    var bar = document.createElement('div');
    bar.className = 'read-progress';
    document.body.appendChild(bar);
    var content = $('.content');
    var update = function () {
      var max = content.scrollHeight - content.clientHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, content.scrollTop / max * 100)) : 0;
      bar.style.width = pct + '%';
    };
    content.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    var cp = $('#copyPost');
    if (cp) cp.addEventListener('click', function () { window.APP.copy(location.href, 'Link copied'); });
  }

  /* -------------------------------------------------------------- GALLERY */
  function initGallery() {
    // demo modal
    var m = document.getElementById('demoModal');
    if (m && typeof DEMOS !== 'undefined' && window.bootstrap) {
      var box = $('#dmBody'), title = $('#dmTitle'), act = $('#dmActions'), back = $('#dmBack');
      var modal = new bootstrap.Modal(m), cur = null;
      var moneyF = window.APP ? window.APP.fmt : function (n) { return '$' + n; };
      var fit = function () {
        $$('.dm-th', box).forEach(function (t) {
          t.firstElementChild.style.transform = 'scale(' + (t.clientWidth / 1280) + ')';
        });
      };
      var list = function (k) {
        cur = k; var g = DEMOS[k];
        title.textContent = g.title + ' — samples';
        back.classList.add('d-none'); act.innerHTML = '';
        box.innerHTML = '<div class="dm-grid">' + g.items.map(function (x, i) {
          return '<article class="dm-card">' +
            '<div class="dm-th"><iframe src="' + esc(x.u) + '" loading="lazy" tabindex="-1" title="' + esc(x.t) + ' preview"></iframe></div>' +
            '<div class="prod-body"><h3>' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p>' +
            '<div class="prod-foot"><b class="price">' + moneyF(x.p) + '</b>' +
            '<div class="prod-actions"><button class="buy-btn ghost" type="button" data-v="' + i + '"><i class="bi bi-eye"></i> Preview</button>' +
            '<a class="buy-btn" href="checkout.html?p=' + esc(x.id) + '"><i class="bi bi-bag"></i> Buy</a></div></div></div></article>';
        }).join('') + '</div>';
        fit();
      };
      var view = function (i) {
        var x = DEMOS[cur].items[i];
        title.textContent = x.t;
        back.classList.remove('d-none');
        act.innerHTML = '<a class="btn-ghost" target="_blank" rel="noopener" href="' + esc(x.u) + '"><i class="bi bi-box-arrow-up-right"></i> Open site</a>' +
          '<a class="btn-grad" href="checkout.html?p=' + esc(x.id) + '"><i class="bi bi-bag"></i> Buy — ' + moneyF(x.p) + '</a>';
        box.innerHTML = '<iframe class="dm-frame" src="' + esc(x.u) + '" title="' + esc(x.t) + ' full preview"></iframe>';
      };
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-v]');
        if (b) view(+b.getAttribute('data-v'));
      });
      back.onclick = function () { list(cur); };
      m.addEventListener('shown.bs.modal', fit);
      window.addEventListener('resize', fit);
      var map = { 'Portfolio Website': 'portfolio', 'WordPress Theme': 'wordpress', 'UI Layout': 'ui', 'Report Dashboard': 'dashboard' };
      $$('.tile-wrap').forEach(function (w) {
        var span = w.querySelector('span');
        if (!span) return;
        var k = map[span.textContent.trim()];
        if (!k) return;
        w.classList.add('has-demo');
        w.querySelector('.tile').insertAdjacentHTML('beforeend', '<em class="tbadge"><i class="bi bi-play-circle"></i> View samples</em>');
        w.addEventListener('click', function () { list(k); modal.show(); });
      });
    }

    // filters
    var f = $('#galleryFilters');
    if (f) {
      f.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-f]'); if (!b) return;
        $$('button', f).forEach(function (x) { x.classList.toggle('on', x === b); });
        var cat = b.getAttribute('data-f');
        $$('.tile-wrap').forEach(function (t) {
          t.style.display = (cat === 'all' || t.getAttribute('data-cat') === cat) ? '' : 'none';
        });
      });
    }
  }

  /* ----------------------------------------------------------------- SHOP */
  function initShop() {
    var bar = $('#shopFilters');
    if (!bar) return;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return;
      $$('button', bar).forEach(function (x) { x.classList.toggle('on', x === b); });
      var cat = b.getAttribute('data-f');
      var shown = 0;
      $$('.tile-wrap[data-cat]').forEach(function (t) {
        var show = cat === 'all' || t.getAttribute('data-cat') === cat;
        t.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      var note = $('#shopCount');
      if (note) note.textContent = shown + (shown === 1 ? ' product' : ' products');
    });
  }

  /* ------------------------------------------------------------- CHECKOUT */
  function initCheckout() {
    var wrap = document.getElementById('checkout');
    if (!wrap || typeof PRODUCTS === 'undefined') return;
    var APP = window.APP || {};
    var $ = function (s) { return wrap.parentNode.querySelector(s); };
    var params = new URLSearchParams(location.search);
    var cartMode = params.get('cart') === '1';
    var catalog = PRODUCTS.concat(typeof DEMO_PRODUCTS !== 'undefined' ? DEMO_PRODUCTS : []);
    var items = [];

    if (cartMode) {
      items = (APP.cart || []).map(function (l) {
        var p = catalog.filter(function (x) { return x.id === l.id; })[0];
        return p ? { p: p, qty: l.qty } : null;
      }).filter(Boolean);
    } else {
      var pid = params.get('p');
      var prod = catalog.filter(function (x) { return x.id === pid; })[0];
      if (prod) items = [{ p: prod, qty: 1 }];
    }

    if (!items.length) {
      wrap.innerHTML = '<div class="ck-card empty-state" style="padding:60px 20px"><i class="bi bi-bag"></i><div><b>Nothing to check out yet</b><br><span class="small">Pick a template from the shop, then come back.</span></div><a class="btn-grad" href="shop.html"><i class="bi bi-bag"></i>Browse the shop</a></div>';
      return;
    }

    var totalUSD = items.reduce(function (n, it) { return n + it.p.p * it.qty; }, 0);
    var free = totalUSD === 0;
    var orderBtn = $('#orderBtn'), form = $('#orderForm');
    var payWrap = $('#payWrap'), payMethods = $('#payMethods'), payInfo = $('#payInfo'), trxWrap = $('#trxWrap'), trxInput = $('#ckTrx');
    var selected = null;

    var renderSummary = function () {
      var rows = items.map(function (it) {
        return '<div class="sum-item"><div class="si-img"><img src="images/' + esc(it.p.img) + '.svg" alt=""></div>' +
          '<div style="flex:1;min-width:0"><h4>' + esc(it.p.t) + '</h4><small>' + esc(it.p.f) + ' · ×' + it.qty + '</small></div>' +
          '<b class="small">' + (it.p.p === 0 ? 'Free' : APP.fmt(it.p.p * it.qty)) + '</b></div>';
      }).join('');
      wrap.querySelector('#ckSummary').innerHTML = rows +
        (free ? '<div class="alert alert-success mt-3 mb-0 small"><i class="bi bi-gift"></i> This one is free. The download button appears after you submit the form.</div>' : '') +
        '<div class="sum-total"><span class="muted small">Total</span><b>' + (free ? 'Free' : APP.fmt(totalUSD)) + '</b></div>' +
        (free || APP.currency === 'bdt' ? '' : '<p class="small muted mt-2 mb-0">≈ <b>৳' + Math.round(totalUSD * (APP.rate || CONFIG.usdToBdt)).toLocaleString('en-US') + '</b> at the sample rate used on this site.</p>') +
        '<p class="small muted mt-3 mb-0"><i class="bi bi-lock"></i> Digital product. The download link is emailed after the order is confirmed.</p>';
    };

    var renderPay = function () {
      var methods = CONFIG.pay.filter(function (m) { return m.type === 'mobile' || items.some(function (it) { return it.p.link; }) || m.url; });
      payMethods.innerHTML = methods.map(function (m) {
        return '<label class="pm"><input type="radio" name="payment_method" value="' + esc(m.name) + '" required><i class="bi ' + esc(m.icon) + '"></i><span>' + esc(m.name) + '</span></label>';
      }).join('');
      $$('[name=payment_method]').forEach(function (r, k) {
        r.addEventListener('change', function () {
          selected = methods[k];
          payInfo.classList.remove('d-none'); trxWrap.classList.remove('d-none');
          trxInput.required = true;
          if (selected.type === 'mobile') {
            payInfo.innerHTML = 'Send <b>৳' + Math.round(totalUSD * (APP.rate || CONFIG.usdToBdt)).toLocaleString('en-US') + '</b> to <b>' + esc(selected.number) + '</b> using ' + esc(selected.name) + ', then enter the transaction ID below.';
          } else {
            var u = (items[0] && items[0].p.link) || selected.url || '';
            if (/paypal\.me/.test(u)) u = u.replace(/\/$/, '') + '/' + totalUSD;
            payInfo.innerHTML = '<a class="btn-soft" target="_blank" rel="noopener" href="' + esc(u) + '">Pay ' + APP.fmt(totalUSD) + ' with ' + esc(selected.name) + ' <i class="bi bi-box-arrow-up-right"></i></a><div class="mt-2">After paying, enter the transaction ID / reference below.</div>';
          }
        });
      });
    };

    if (free) {
      payWrap.remove();
      orderBtn.innerHTML = '<i class="bi bi-download"></i> Get free download';
    } else {
      renderPay();
      orderBtn.innerHTML = '<i class="bi bi-bag-check"></i> Place order — ' + APP.fmt(totalUSD);
    }
    renderSummary();
    window.addEventListener('currencychange', function () {
      renderSummary();
      if (!free && selected) {
        if (selected.type === 'mobile') {
          payInfo.innerHTML = 'Send <b>৳' + Math.round(totalUSD * (APP.rate || CONFIG.usdToBdt)).toLocaleString('en-US') + '</b> to <b>' + esc(selected.number) + '</b> using ' + esc(selected.name) + ', then enter the transaction ID below.';
        }
      }
      orderBtn.innerHTML = '<i class="bi bi-bag-check"></i> Place order — ' + APP.fmt(totalUSD);
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;
      var ok = $('#okMsg'), er = $('#errMsg'), old = orderBtn.innerHTML;
      ok.classList.add('d-none'); er.classList.add('d-none');
      orderBtn.disabled = true; orderBtn.textContent = 'Sending…';
      var oid = 'ORD-' + Date.now().toString(36).toUpperCase();
      var body = Object.fromEntries(new FormData(form));
      body.items = items.map(function (it) { return it.p.t + ' ×' + it.qty; }).join(' | ');
      body.total_usd = totalUSD;
      body.total_bdt = Math.round(totalUSD * (APP.rate || CONFIG.usdToBdt));
      try {
        var r = await fetch('https://formsubmit.co/ajax/' + CONFIG.email, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.assign(body, {
            order_id: oid,
            _subject: 'New order ' + oid,
            _template: 'table'
          }))
        });
        var j = await r.json();
        if (!(j.success === 'true' || j.success === true)) throw new Error('send failed');
        ok.innerHTML = free
          ? 'Thank you! <a href="' + CONFIG.freeLink + '" target="_blank" rel="noopener">Click here to download your free file</a>.'
          : 'Order <b>' + oid + '</b> received. I will check the payment and email the download link — usually within one working day.';
        ok.classList.remove('d-none');
        form.reset(); form.classList.remove('was-validated');
        if (APP.clearCart && !free) APP.clearCart();
      } catch (err) {
        er.classList.remove('d-none');
        orderBtn.disabled = false; orderBtn.innerHTML = old;
        return;
      }
      orderBtn.innerHTML = old;
      if (!free) orderBtn.disabled = true;
    });
  }

  /* -------------------------------------------------------------- CONTACT */
  function initContact() {
    var f = $('#contactForm');
    if (!f) return;
    var params = new URLSearchParams(location.search);
    var sub = params.get('subject'), msg = params.get('msg');
    var subEl = f.querySelector('[name=subject]'), msgEl = f.querySelector('[name=message]');
    if (sub && subEl) subEl.value = sub;
    if (msg && msgEl) msgEl.value = msg;

    f.addEventListener('submit', async function (e) {
      e.preventDefault();
      f.classList.add('was-validated');
      if (!f.checkValidity()) return;
      var ok = $('#okMsg'), er = $('#errMsg'), btn = f.querySelector('button[type=submit]');
      ok.classList.add('d-none'); er.classList.add('d-none');
      btn.disabled = true; btn.innerHTML = '<i class="bi bi-hourglass-split"></i>Sending…';
      try {
        var r = await fetch('https://formsubmit.co/ajax/' + CONFIG.email, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.assign(Object.fromEntries(new FormData(f)), {
            _subject: 'New message from your portfolio',
            _template: 'table'
          }))
        });
        var d = await r.json();
        if (!(d.success === 'true' || d.success === true)) throw new Error('send failed');
        ok.classList.remove('d-none');
        f.reset(); f.classList.remove('was-validated');
        btn.innerHTML = '<i class="bi bi-check2"></i>Sent';
        setTimeout(function () { btn.disabled = false; btn.innerHTML = '<i class="bi bi-send"></i>Send message'; }, 2600);
        return;
      } catch (err) {
        er.classList.remove('d-none');
      }
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-send"></i>Send message';
    });
  }

  /* ----------------------------------------------------------------- boot */
  ready(function () {
    initHome();
    initQuote();
    initShop();
    initSearch();
    initBlog();
    initPost();
    initGallery();
    initCheckout();
    initContact();
  });
})();


/* =========================================================================
   Home slider (slow fade, progress bar, arrows, swipe) - synced with the
   "Selected work" cards below it.
   ========================================================================= */
(function () {
  'use strict';
  function init() {
    var hs = document.querySelector('.hs'); if (!hs) return;
    var sl = [].slice.call(hs.querySelectorAll('.hs-slide')), dots = [].slice.call(hs.querySelectorAll('.hs-dots button'));
    var cards = [].slice.call(document.querySelectorAll('#workGrid > .app-card')).slice(0, sl.length);
    var bar = hs.querySelector('.hs-prog span'), cnt = hs.querySelector('.hs-cnt'), D = 7000, i = 0, t, x0 = 0;
    var go = function (n) {
      i = (n + sl.length) % sl.length;
      [sl, dots, cards].forEach(function (l) { l.forEach(function (e, k) { e.classList.toggle('on', k === i); }); });
      if (cnt) cnt.textContent = ('0' + (i + 1)).slice(-2) + ' / ' + ('0' + sl.length).slice(-2);
      if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = 'hsfill ' + D + 'ms linear'; }
    };
    var run = function () { clearInterval(t); t = setInterval(function () { go(i + 1); }, D); };
    hs.querySelector('.hs-prev').addEventListener('click', function () { go(i - 1); run(); });
    hs.querySelector('.hs-next').addEventListener('click', function () { go(i + 1); run(); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); run(); }); });
    hs.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hs.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) { go(i + (d < 0 ? 1 : -1)); run(); } });
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(t); else run(); });
    go(0); run();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
