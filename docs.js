/* docs.js - Documents page: filter, search, Google Drive download links */
(function () {
  'use strict';
  function init() {
    var list = document.getElementById('docList'); if (!list || typeof DOCS === 'undefined') return;
    var $ = function (s) { return document.querySelector(s); }, cat = 'all', q = '';
    var ICON = { 'Academic Papers': ['bi-mortarboard-fill', '#3daee9'], 'Other Papers': ['bi-file-earmark-text-fill', '#27ae60'], 'Photo': ['bi-person-square', '#e67e22'], 'Passport': ['bi-passport-fill', '#9b59b6'], 'Signature': ['bi-pen-fill', '#e74c3c'] };
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
    var cats = DOCS.map(function (d) { return d.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; });
    var cnt = function (c) { return c === 'all' ? DOCS.length : DOCS.filter(function (d) { return d.cat === c; }).length; };
    $('#docFilters').innerHTML = ['all'].concat(cats).map(function (c) {
      return '<button type="button" class="btn-soft' + (c === 'all' ? ' on' : '') + '" data-c="' + esc(c) + '">' + (c === 'all' ? 'All' : esc(c)) + ' <small>' + cnt(c) + '</small></button>';
    }).join('');
    if (DOCS.some(function (d) { return /^YOUR_/.test(d.id); })) $('#docDemo').hidden = false;
    var dl = function (d) { return 'https://drive.google.com/uc?export=download&id=' + d.id; };
    var vw = function (d) { return 'https://drive.google.com/file/d/' + d.id + '/view'; };
    function draw() {
      var tk = q.toLowerCase().split(/\s+/).filter(Boolean);
      var r = DOCS.filter(function (d) { return (cat === 'all' || d.cat === cat) && tk.every(function (w) { return (d.t + ' ' + d.cat + ' ' + d.d).toLowerCase().indexOf(w) > -1; }); });
      list.innerHTML = r.map(function (d) {
        var ic = ICON[d.cat] || ['bi-file-earmark-pdf-fill', '#d93025'];
        var act = d.lock
          ? '<a class="btn-grad" href="contact.html?subject=' + encodeURIComponent('Document request: ' + d.t) + '"><i class="bi bi-lock-fill"></i> Request access</a>'
          : '<a class="btn-grad" href="' + dl(d) + '" target="_blank" rel="noopener"><i class="bi bi-download"></i> Download PDF</a><a class="btn-ghost" href="' + vw(d) + '" target="_blank" rel="noopener"><i class="bi bi-eye"></i> View</a>';
        return '<article class="app-card doc-card"><div class="doc-head"><div class="doc-ic" style="background:' + ic[1] + '"><i class="bi ' + ic[0] + '"></i></div><div><h3>' + esc(d.t) + '</h3><p>' + esc(d.d) + '</p><div class="d-flex flex-wrap gap-1 mt-2"><span class="tag">' + esc(d.cat) + '</span><span class="tag">PDF</span>' + (d.lock ? '<span class="tag tag-warn"><i class="bi bi-shield-lock"></i> Sensitive</span>' : '') + '</div></div></div><div class="doc-act">' + act + '</div></article>';
      }).join('');
      $('#docEmpty').hidden = r.length > 0;
    }
    $('#docFilters').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; cat = b.getAttribute('data-c');
      [].forEach.call($('#docFilters').querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); }); draw();
    });
    $('#docSearch').addEventListener('input', function (e) { q = e.target.value.trim(); draw(); });
    draw();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
