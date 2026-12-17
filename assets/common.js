/* Utilitare comune: UTM/fbclid, formatare, scroll lin */
(function () {
  'use strict';

  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
  var STORE_KEY = 'shop_tracking';

  function fromUrl() {
    var q = new URLSearchParams(location.search), o = {};
    KEYS.forEach(function (k) { var v = q.get(k); if (v) o[k] = v; });
    return o;
  }
  function fromSession() {
    try { return JSON.parse(sessionStorage.getItem(STORE_KEY) || '{}'); } catch (e) { return {}; }
  }

  // Parametrii din URL au prioritate; dacă lipsesc, folosim ce am salvat în sesiune
  var params = fromUrl();
  if (Object.keys(params).length) {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(params)); } catch (e) {}
  } else {
    params = fromSession();
  }

  // Adaugă UTM + fbclid la toate linkurile interne
  function decorate(root) {
    var keys = Object.keys(params);
    if (!keys.length) return;
    (root || document).querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!h || h.charAt(0) === '#') return;
      if (a.protocol.indexOf('http') !== 0 || a.origin !== location.origin) return;
      var u = new URL(a.href);
      keys.forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, params[k]); });
      a.setAttribute('href', u.pathname + u.search + u.hash);
    });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) {
    var x = Number(n);
    if (!isFinite(x)) return '';
    var s = (Math.round(x * 100) / 100).toString().split('.');
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return s.join(',');
  }
  function telHref(p) { return 'tel:' + String(p).replace(/[^\d+]/g, ''); }
  function waHref(p) { return 'https://wa.me/' + String(p).replace(/\D/g, ''); }

  // Scroll lin pentru toate elementele cu data-scroll="#id"
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-scroll]');
    if (!t) return;
    var el = document.querySelector(t.getAttribute('data-scroll'));
    if (!el) return;
    e.preventDefault();
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });

  // Meta Pixel: se încarcă doar dacă store.pixelId e completat
  var store = (window.SHOP || {}).store || {};
  if (store.pixelId) {
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    fbq('init', String(store.pixelId));
    fbq('track', 'PageView');
  }

  // track('Purchase', {...}, 'id-unic'). Nu face nimic dacă Pixel-ul e dezactivat.
  function track(event, data, eventId) {
    if (!store.pixelId || typeof window.fbq !== 'function') return;
    try { fbq('track', event, data || {}, eventId ? { eventID: eventId } : undefined); } catch (e) {}
  }
  // Valoarea în lei → { value, currency } în moneda acceptată de Meta
  function pixelValue(lei) {
    var rate = Number(store.pixelRate) || 1;
    return { value: Math.round(Number(lei) / rate * 100) / 100, currency: store.pixelCurrency || 'EUR' };
  }

  window.Shop = {
    params: params, decorate: decorate, esc: esc, money: money,
    telHref: telHref, waHref: waHref, track: track, pixelValue: pixelValue
  };
})();
