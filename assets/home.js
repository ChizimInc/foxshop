(function () {
  'use strict';
  var S = window.SHOP || {}, U = window.Shop, store = U.loc(S.store || {});
  var esc = U.esc, money = U.money, t = U.t, cur = store.currency || 'lei';
  var $ = function (id) { return document.getElementById(id); };

  /* ---- Texte fixe în rusă (româna e deja în index.html) ---- */
  var RU = {
    eyebrow: 'ИНТЕРНЕТ-МАГАЗИН · МОЛДОВА',
    h1: 'Товары для дома с доставкой по всей Молдове',
    sub: 'Оплата при получении · Рассрочка · Официальная гарантия',
    seeOffers: 'СМОТРЕТЬ ПРЕДЛОЖЕНИЯ',
    lookingFor: 'Что вы ищете?',
    whyUs: 'Почему мы?',
    w1: 'Доставка', w1s: 'по всей Молдове',
    w2: 'Оплата при получении', w2s: 'сначала проверяете',
    w3: 'Гарантия', w3s: 'официальная',
    w4: 'Рассрочка', w4s: 'доступна',
    w5: 'Перезвоним за 10 минут', w5s: 'после заказа',
    w6: 'Оригинальные товары', w6s: 'только оригинал',
    questions: 'Есть вопросы? Мы на связи.',
    callNow: 'ПОЗВОНИТЬ',
    waNow: 'Написать в WhatsApp'
  };
  if (U.lang === 'ru') {
    [].forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var k = el.getAttribute('data-i18n');
      if (RU[k]) el.textContent = RU[k];
    });
    $('metaDesc').setAttribute('content', 'Товары для дома с доставкой по всей Молдове. Оплата при получении, рассрочка, официальная гарантия.');
  }
  $('langSlot').outerHTML = U.langSwitch();

  /* ---- Header + titlu ---- */
  var name = (store.name || '').trim();
  $('storeName').textContent = name;
  $('logo').textContent = name ? name.charAt(0).toUpperCase() : '';
  if (name) document.title = name + t({ ro: ' · Echipamente pentru casă, livrare în toată Moldova', ru: ' · Товары для дома, доставка по всей Молдове' });
  if (store.phone) {
    var hc = $('hdrCall');
    hc.href = U.telHref(store.phone);
    hc.querySelector('span').textContent = store.phone;
    hc.hidden = false;
  }

  /* ---- Carduri ---- */
  var ready = (S.products || []).map(U.loc).filter(function (p) { return p.name && Number(p.price) > 0; });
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
      tag: p === popular ? t({ ro: 'POPULAR', ru: 'ХИТ' }) : '', bar: 'bar-product', cta: t({ ro: 'Vezi oferta', ru: 'Смотреть' })
    }));
  });

  // 2. Rate — doar dacă un produs are rate
  var withRates = ready.filter(function (p) { return p.installments; })[0];
  if (withRates) {
    cards.push(card({
      href: '/' + withRates.key + '/', icon: '💳', title: t({ ro: 'Cumpărare în rate', ru: 'Покупка в рассрочку' }),
      desc: esc(withRates.installments), tag: t({ ro: 'RATE', ru: 'РАССРОЧКА' }), bar: 'bar-rate', cta: t({ ro: 'Află mai mult', ru: 'Подробнее' })
    }));
  }

  // 3. Consultare gratuită — doar dacă avem telefon
  if (store.phone) {
    cards.push(card({
      href: U.telHref(store.phone), icon: '🎧', title: t({ ro: 'Consultare gratuită', ru: 'Бесплатная консультация' }),
      desc: t({ ro: 'Sunați-ne și vă ajutăm să alegeți.', ru: 'Позвоните, и мы поможем выбрать.' }),
      tag: t({ ro: 'GRATUIT', ru: 'БЕСПЛАТНО' }), bar: 'bar-consult', cta: t({ ro: 'Sună acum', ru: 'Позвонить' })
    }));
  }

  // 4. Ofertă specială — produsul cu cea mai mare reducere REALĂ
  var best = ready.filter(function (p) { return pct(p) > 0; })
    .sort(function (a, b) { return pct(b) - pct(a); })[0];
  if (best) {
    cards.push(card({
      href: '/' + best.key + '/', icon: '🏷️', title: t({ ro: 'Ofertă specială', ru: 'Спецпредложение' }),
      desc: esc(best.name) + ' — <b>' + money(best.price) + ' ' + esc(cur) + '</b> ' + t({ ro: 'în loc de', ru: 'вместо' }) + ' <s>' +
        money(best.oldPrice) + ' ' + esc(cur) + '</s>',
      tag: '-' + pct(best) + '%', bar: 'bar-offer', cta: t({ ro: 'Vezi oferta', ru: 'Смотреть' })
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
  if (store.hours) { var h = $('hours'); h.textContent = '🕘 ' + t({ ro: 'Program: ', ru: 'Режим работы: ' }) + store.hours; h.hidden = false; any = true; }
  if (any) $('contact').hidden = false;

  /* ---- Footer ---- */
  var f = [];
  if (store.legalName) f.push('<b>' + esc(store.legalName) + '</b>');
  if (store.idno) f.push('IDNO: ' + esc(store.idno));
  if (store.address) f.push(t({ ro: 'Adresă: ', ru: 'Адрес: ' }) + esc(store.address));
  f.push('<a href="/confidentialitate/">' + t({ ro: 'Politica de confidențialitate', ru: 'Политика конфиденциальности' }) + '</a>');
  $('footInfo').innerHTML = f.join('<br>');

  U.decorate(document);
})();
