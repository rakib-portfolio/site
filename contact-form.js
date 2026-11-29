/* =========================================================================
   contact-form.js  -  contact form that tells you WHY it failed.

   - works with FormSubmit (default) or Web3Forms
   - shows the real error message from the mail service
   - if sending fails, the visitor still gets "Email me" and "WhatsApp" buttons
     with the message already filled in, so no message is lost
   Loaded only on contact.html (<body data-scripts="contact-form.js">).
   ========================================================================= */
(function () {
  'use strict';

  /* ===================== SETTINGS ===================== */
  var MAIL = {
    provider: 'formsubmit',   // 'formsubmit'  or  'web3forms'
    formsubmitTarget: '',     // empty = use CONFIG.email. After activation you may paste the
                              // random id FormSubmit gives you here to hide your email address
    web3formsKey: ''          // Access Key from web3forms.com (needed when provider = 'web3forms')
  };
  var WHATSAPP = '8801723270948';   // number for the WhatsApp fallback button (country code, no +)
  /* ==================================================== */

  var $ = function (s) { return document.querySelector(s); };
  var EMAIL = (typeof CONFIG !== 'undefined' && CONFIG.email) || '';

  async function send(d) {
    var url, body;
    if (MAIL.provider === 'web3forms') {
      if (!MAIL.web3formsKey) throw fail('Web3Forms access key is missing in contact-form.js (web3formsKey).');
      url = 'https://api.web3forms.com/submit';
      body = Object.assign({}, d, { access_key: MAIL.web3formsKey, subject: d.subject || 'New message from your portfolio', from_name: d.name, botcheck: '' });
    } else {
      url = 'https://formsubmit.co/ajax/' + (MAIL.formsubmitTarget || EMAIL);
      body = Object.assign({}, d, { _subject: 'New message from your portfolio', _template: 'table', _captcha: 'false' });
    }
    var r;
    try {
      r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
    } catch (e) {
      throw fail('Could not reach the mail service. Check the internet connection, and turn off ad-blocker / privacy shields for this site, then try again.');
    }
    var j = null; try { j = await r.json(); } catch (e) { /* not JSON */ }
    var good = j && (j.success === true || j.success === 'true');
    if (!r.ok || !good) throw fail((j && j.message) ? j.message : 'The mail service answered with HTTP ' + r.status + '.');
  }
  function fail(m) { var e = new Error(m); e.userMsg = m; return e; }

  function hint(msg) {
    if (/activat/i.test(msg)) return 'Fix: open the inbox of ' + EMAIL + ' (also check Spam and Promotions), find the mail from FormSubmit and click "Activate Form". Then send again.';
    if (/access.?key|invalid/i.test(msg) && MAIL.provider === 'web3forms') return 'Fix: check the Access Key in contact-form.js.';
    return '';
  }

  function showError(er, err, d) {
    er.textContent = '';
    var b = document.createElement('b'); b.textContent = 'Could not send automatically. '; er.appendChild(b);
    er.appendChild(document.createTextNode(err.userMsg || 'Unexpected error.'));
    var h = hint(err.userMsg || ''); if (h) { er.appendChild(document.createElement('br')); er.appendChild(document.createTextNode(h)); }
    var text = 'Name: ' + (d.name || '') + '\nEmail: ' + (d.email || '') + '\n\n' + (d.message || '');
    var row = document.createElement('div'); row.className = 'd-flex flex-wrap gap-2 mt-2';
    row.innerHTML = '<a class="btn-soft" target="_blank" rel="noopener"><i class="bi bi-envelope"></i>Email me instead</a><a class="btn-soft" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i>WhatsApp me</a>';
    row.children[0].href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(d.subject || 'Message from website') + '&body=' + encodeURIComponent(text);
    row.children[1].href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent((d.subject ? d.subject + '\n' : '') + text);
    er.appendChild(row);
    er.classList.remove('d-none');
  }

  function init() {
    var old = document.getElementById('contactForm'); if (!old) return;
    var f = old.cloneNode(true);                 // clone = drop the old submit handler from script.js
    old.parentNode.replaceChild(f, old);
    f.addEventListener('submit', async function (e) {
      e.preventDefault();
      f.classList.add('was-validated');
      if (!f.checkValidity()) return;
      var ok = $('#okMsg'), er = $('#errMsg'), btn = f.querySelector('button[type=submit]'), label = btn.innerHTML;
      ok.classList.add('d-none'); er.classList.add('d-none');
      btn.disabled = true; btn.innerHTML = '<i class="bi bi-hourglass-split"></i>Sending…';
      var d = Object.fromEntries(new FormData(f));
      try {
        await send(d);
        ok.classList.remove('d-none');
        f.reset(); f.classList.remove('was-validated');
        btn.innerHTML = '<i class="bi bi-check2"></i>Sent';
        setTimeout(function () { btn.disabled = false; btn.innerHTML = label; }, 2600);
        return;
      } catch (err) {
        console.error('[contact-form]', err);
        showError(er, err, d);
      }
      btn.disabled = false; btn.innerHTML = label;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
