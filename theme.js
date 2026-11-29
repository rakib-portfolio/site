/* pre-paint: restore width, theme and accent before first render */
try {
  var r = document.documentElement;
  var w = localStorage.getItem('pw');
  r.dataset.w = (w === 'mid' || w === 'full') ? w : 'default';
  var t = localStorage.getItem('rik_theme');
  var th = (t === 'light' || t === 'dark') ? t : 'light';
  r.dataset.theme = th;
  r.dataset.bsTheme = th;
  var a = localStorage.getItem('rik_accent');
  r.dataset.accent = ['blue','emerald','amber','rose','violet'].indexOf(a && JSON.parse(a)) > -1 ? JSON.parse(a) : 'blue';
} catch (e) { document.documentElement.dataset.theme = 'dark'; }