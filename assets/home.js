(function () {
  'use strict';
  var S = window.SHOP || {}, store = S.store || {}, U = window.Shop;
  var esc = U.esc, money = U.money, cur = store.currency || 'lei';
  var $ = function (id) { return document.getElementById(id); };

  /* ---- Header + titlu ---- */
  var name = (store.name || '').trim();
  $('storeName').textContent = name;
  $('logo').textContent = name ? name.charAt(0).toUpperCase() : '';
  if (name) document.title = name + ' · Echipamente pentru casă, livrare în toată Moldova';
  if (store.phone) {
    var hc = $('hdrCall');
    hc.href = U.telHref(store.phone);
    hc.querySelector('span').textContent = store.phone;
    hc.hidden = false;
  }

  /* ---- Carduri ---- */
  var ready = (S.products || []).filter(function (p) { return p.name && Number(p.price) > 0; });
  var popular = ready.filter(function (p) { return p.popular; })[0] || ready[0];
  var cards = [];

  function pct(p) {
    var o = Number(p.oldPrice), n = Number(p.price);
    return o > n ? Math.round((o - n) / o * 100) : 0;
  }
  function card(o) {
    return '<a class="card" href="' + esc(o.href) + '"' + (o.ext ? ' target="_blank" rel="noopener"' : '') + '>' +
      (o.tag ? '<span class="tag">' + esc(o.tag) + '</span>' : '') +
      '<div class="card-body"><div class="ic" aria-hidden="true">' + o.icon + '</div>' +
      '<h3>' + esc(o.title) + '</h3><p>' + o.desc + '</p></div>' +
      '<div class="bar ' + o.bar + '"><span>' + esc(o.cta) + '</span><span aria-hidden="true">→</span></div></a>';
  }
  function priceDesc(p) {
    return (Number(p.oldPrice) > Number(p.price) ? '<s>' + money(p.oldPrice) + ' ' + esc(cur) + '</s> ' : '') +
      '<b>' + money(p.price) + ' ' + esc(cur) + '</b>';
  }

  // 1. Produsul popular (+ eventualele alte produse, în același stil)
  ready.slice().sort(function (a, b) { return (b === popular) - (a === popular); }).forEach(function (p) {
    cards.push(card({
      href: '/' + p.key + '/', icon: p.icon || '🔥', title: p.name, desc: priceDesc(p),
      tag: p === popular ? 'POPULAR' : '', bar: 'bar-product', cta: 'Vezi oferta'
    }));
  });

  // 2. Rate — doar dacă un produs are rate
  var withRates = ready.filter(function (p) { return p.installments; })[0];
  if (withRates) {
    cards.push(card({
      href: '/' + withRates.key + '/', icon: '💳', title: 'Cumpărare în rate',
      desc: esc(withRates.installments), tag: 'RATE', bar: 'bar-rate', cta: 'Află mai mult'
    }));
  }

  // 3. Consultare gratuită — doar dacă avem telefon
  if (store.phone) {
    cards.push(card({
      href: U.telHref(store.phone), icon: '🎧', title: 'Consultare gratuită',
      desc: 'Sunați-ne și vă ajutăm să alegeți.', tag: 'GRATUIT', bar: 'bar-consult', cta: 'Sună acum'
    }));
  }

  // 4. Ofertă specială — produsul cu cea mai mare reducere REALĂ
  var best = ready.filter(function (p) { return pct(p) > 0; })
    .sort(function (a, b) { return pct(b) - pct(a); })[0];
  if (best) {
    cards.push(card({
      href: '/' + best.key + '/', icon: '🏷️', title: 'Ofertă specială',
      desc: esc(best.name) + ' — <b>' + money(best.price) + ' ' + esc(cur) + '</b> în loc de <s>' +
        money(best.oldPrice) + ' ' + esc(cur) + '</s>',
      tag: '-' + pct(best) + '%', bar: 'bar-offer', cta: 'Vezi oferta'
    }));
  }

  if (cards.length) {
    $('cards').innerHTML = cards.join('');
    $('oferte').hidden = false;
  }

  /* ---- Contact ---- */
  var any = false;
  if (store.phone) { var c = $('callNow'); c.href = U.telHref(store.phone); c.hidden = false; any = true; }
  if (store.whatsapp) { var w = $('waNow'); w.href = U.waHref(store.whatsapp); w.hidden = false; any = true; }
  if (store.hours) { var h = $('hours'); h.textContent = '🕘 Program: ' + store.hours; h.hidden = false; any = true; }
  if (any) $('contact').hidden = false;

  /* ---- Footer ---- */
  var f = [];
  if (store.legalName) f.push('<b>' + esc(store.legalName) + '</b>');
  if (store.idno) f.push('IDNO: ' + esc(store.idno));
  if (store.address) f.push('Adresă: ' + esc(store.address));
  f.push('<a href="/confidentialitate/">Politica de confidențialitate</a>');
  $('footInfo').innerHTML = f.join('<br>');

  U.decorate(document);
})();
