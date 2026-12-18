(function () {
  'use strict';

  var S = window.SHOP || {}, U = window.Shop, store = U.loc(S.store || {});
  var esc = U.esc, money = U.money, t = U.t, cur = esc(store.currency || 'lei');
  var app = document.getElementById('app');
  var MONTHS = t({
    ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
    ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря']
  });

  var key = document.documentElement.getAttribute('data-product') ||
    location.pathname.split('/').filter(Boolean)[0] || '';
  var p = U.loc((S.products || []).filter(function (x) { return x.key === key; })[0]);
  var pRo = (S.products || []).filter(function (x) { return x.key === key; })[0] || {};  // numele românesc pentru CRM și Pixel

  if (!p || !p.name || !(Number(p.price) > 0)) {
    app.innerHTML = '<div class="nf"><div>' + U.langSwitch() + '<h1>' + t({ ro: 'Oferta nu este disponibilă', ru: 'Предложение недоступно' }) + '</h1>' +
      '<p>' + t({ ro: 'Produsul căutat nu există sau nu mai este în stoc.', ru: 'Такого товара нет или он закончился.' }) + '</p>' +
      '<a href="/">← ' + t({ ro: 'Pagina principală', ru: 'Главная страница' }) + '</a></div></div>';
    U.decorate(app);
    return;
  }

  /* ---------- Date calculate ---------- */
  var price = Number(p.price), old = Number(p.oldPrice) || 0;
  var hasOld = old > price, pct = hasOld ? Math.round((old - price) / old * 100) : 0;
  var img = p.images || {};
  function list(x) { return Array.isArray(x) ? x.filter(Boolean) : []; }
  function P(n) { return money(n) + ' ' + cur; }

  function deadline() {
    if (!p.offerUntil) return '';
    var d = new Date(p.offerUntil + 'T23:59:59');
    if (isNaN(d) || d < new Date()) return '';       // termen expirat → ascuns
    return d.getDate() + ' ' + MONTHS[d.getMonth()];
  }

  document.title = p.name + (store.name ? ' · ' + store.name : '');

  /* ---------- Secțiuni ---------- */
  function sec(id, inner, cls) {
    return '<section class="sec ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + '><div class="wrap">' + inner + '</div></section>';
  }
  var ORDER = t({ ro: 'Comandă acum', ru: 'Заказать сейчас' });
  var PAY_NOTE = t({ ro: '<b>Plătești la livrare</b>, după ce verifici coletul', ru: '<b>Оплата при получении</b>, после проверки посылки' });
  var BTN = '<button type="button" class="btn" data-scroll="#comanda">' + ORDER + '</button>';

  function topbar() {
    return '<div class="topbar"><div class="wrap">' + t({ ro: '<span>✓ Plătești la livrare</span><span>✓ Verifici înainte să plătești</span><span>✓ Garanție</span>', ru: '<span>✓ Оплата при получении</span><span>✓ Проверка перед оплатой</span><span>✓ Гарантия</span>' }) + '</div></div>';
  }

  function sticky() {
    return '<div class="sticky" id="sticky"><div class="wrap"><div class="sticky-price">' +
      (hasOld ? '<s>' + P(old) + '</s>' : '') + '<b>' + P(price) + '</b></div>' +
      '<button type="button" class="btn" data-scroll="#comanda">' + ORDER + '</button></div></div>';
  }

  function hero() {
    var specs = list(p.heroSpecs).slice(0, 3);
    var DISC = t({ ro: 'Reducere ', ru: 'Скидка ' });
    var LANG = '<div class="hero-lang">' + U.langSwitch() + '</div>';
    var media = '';
    if (img.hero) {
      media = '<div class="hero-media">' + LANG + '<img src="' + esc(img.hero) + '" alt="' + esc(p.name) + '" fetchpriority="high" decoding="async">' +
        (pct ? '<div class="disc" aria-label="' + DISC + pct + '%">-' + pct + '%</div>' : '') + '</div>';
    } else if (pct) {
      media = LANG + '<div class="disc" aria-label="' + DISC + pct + '%">-' + pct + '%</div>';
    } else {
      media = LANG;
    }
    return '<header class="hero' + (img.hero ? '' : ' no-img') + '" id="hero">' + media +
      '<div class="hero-text">' +
      (specs.length ? '<div class="spec-tag">' + specs.map(esc).join('<i>•</i>') + '</div>' : '') +
      '<h1>' + esc(p.headline || p.name) + '</h1>' +
      (p.intro ? '<p>' + esc(p.intro) + '</p>' : '') +
      '</div></header>';
  }

  function priceBlock() {
    var dl = deadline();
    var notes = [];
    if (p.delivery) notes.push('🚚 <span>' + esc(p.delivery) + '</span>');
    notes.push('💵 <span>' + PAY_NOTE + '</span>');
    if (p.installments) notes.push('💳 <span>' + esc(p.installments) + '</span>');
    return '<section class="price-sec sec" id="pret"><div class="wrap">' +
      '<div class="price-card">' +
      (hasOld ? '<div class="old">' + P(old) + '</div>' : '') +
      '<div class="new">' + money(price) + '<small>' + cur + '</small></div>' +
      (hasOld ? '<div class="save">' + t({ ro: 'Economisești ', ru: 'Экономия ' }) + P(old - price) + '</div>' : '') +
      (dl ? '<div class="until">⏰ ' + t({ ro: 'Oferta e valabilă până la ', ru: 'Предложение действует до ' }) + dl + '</div>' : '') +
      '</div>' + BTN +
      '<div class="cta-note">' + notes.map(function (n) { return '<div>' + n + '</div>'; }).join('') + '</div>' +
      '</div></section>';
  }

  function situations() {
    var s = list(p.situations);
    if (!s.length) return '';
    var icons = ['😤', '😩', '🤦'];
    return sec('situatii', '<h2>' + t({ ro: 'Știi cum e?', ru: 'Знакомо?' }) + '</h2><div class="situations">' +
      s.map(function (t, i) { return '<div class="sit"><span aria-hidden="true">' + icons[i % 3] + '</span><div>' + esc(t) + '</div></div>'; }).join('') +
      '</div>' + (p.solution ? '<div class="solution"><b>' + t({ ro: 'Soluția', ru: 'Решение' }) + '</b><p>' + esc(p.solution) + '</p></div>' : ''));
  }

  function compare() {
    var rows = list(p.comparison).filter(function (r) { return r && (r.ordinary || r.ours); });
    if (!rows.length) return '';
    return sec('comparatie', t({ ro: '<h2>Care e <em>diferența</em>?</h2>', ru: '<h2>В чём <em>разница</em>?</h2>' }) +
      '<table class="cmp"><thead><tr>' + t({ ro: '<th>Varianta obișnuită</th><th>Produsul acesta</th>', ru: '<th>Обычная колонка</th><th>Эта колонка</th>' }) + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + esc(r.ordinary) + '</td><td>' + esc(r.ours) + '</td></tr>'; }).join('') +
      '</tbody></table>');
  }

  function impact() {
    if (!p.impact) return '';
    return sec('impact', '<div class="impact"><p>' + esc(p.impact) + '</p>' + BTN + '</div>');
  }

  function features() {
    var f = list(p.features).slice(0, 6);
    if (!f.length) return '';
    return sec('primesti', t({ ro: '<h2>Ce <em>primești</em></h2>', ru: '<h2>Что вы <em>получаете</em></h2>' }) + '<div class="grid2">' + f.map(function (x) {
      if (typeof x === 'string') x = { icon: '✅', title: x };
      return '<div class="feat"><span aria-hidden="true">' + esc(x.icon || '✅') + '</span><h3>' + esc(x.title) + '</h3>' +
        (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '</div>';
    }).join('') + '</div>');
  }

  function infographics() {
    var im = list(img.infographics).slice(0, 3);
    if (!im.length) return '';
    return sec('infografice', '<div class="infos">' + im.map(function (s) {
      return '<img src="' + esc(s) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">';
    }).join('') + '</div>');
  }

  function stars(n) {
    n = Math.max(0, Math.min(5, Math.round(n)));
    return '<span class="stars" aria-label="' + n + t({ ro: ' din 5', ru: ' из 5' }) + '">' + '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n) + '</span>';
  }
  function plural(n) {
    if (U.lang !== 'ru') return n === 1 ? 'recenzie' : 'recenzii';
    var m10 = n % 10, m100 = n % 100;
    return m10 === 1 && m100 !== 11 ? 'отзыва' : 'отзывов';
  }
  function reviews() {
    var r = list(p.reviews).filter(function (x) { return x && x.text; });
    if (!r.length) return '';
    var rated = r.filter(function (x) { return Number(x.rating) >= 1 && Number(x.rating) <= 5; });
    var head = '';
    if (rated.length) {
      var avg = rated.reduce(function (a, x) { return a + Number(x.rating); }, 0) / rated.length;
      head = '<div class="rating"><b>' + (Math.round(avg * 10) / 10).toString().replace('.', ',') + '</b> ' + stars(avg) +
        '<small>' + t({ ro: 'nota medie din ', ru: 'средняя оценка из ' }) + rated.length + ' ' + plural(rated.length) + '</small></div>';
    }
    return sec('recenzii', t({ ro: '<h2>Ce spun <em>clienții</em></h2>', ru: '<h2>Что говорят <em>покупатели</em></h2>' }) + head + '<div class="reviews">' + r.map(function (x) {
      return '<div class="rev">' + (Number(x.rating) >= 1 ? stars(Number(x.rating)) : '') +
        '<p>' + t({ ro: '„', ru: '«' }) + esc(x.text) + t({ ro: '”', ru: '»' }) + '</p><footer>' + esc(x.name || '') +
        (x.city ? ' <span>· ' + esc(x.city) + '</span>' : '') + '</footer></div>';
    }).join('') + '</div>');
  }

  function warranty() {
    if (!p.warranty) return '';
    return sec('garantie', '<div class="guarantee"><div class="sh" aria-hidden="true">🛡️</div><div><h3>' + t({ ro: 'Garanție', ru: 'Гарантия' }) + '</h3><p>' + esc(p.warranty) + '</p></div></div>');
  }

  function specs() {
    var keys = Object.keys(p.specs || {}).filter(function (k) { return p.specs[k]; });
    if (!keys.length) return '';
    return sec('specificatii', t({ ro: '<h2>Specificații <em>tehnice</em></h2>', ru: '<h2>Технические <em>характеристики</em></h2>' }) + '<table class="specs"><tbody>' +
      keys.map(function (k) { return '<tr><td>' + esc(k) + '</td><td>' + esc(p.specs[k]) + '</td></tr>'; }).join('') +
      '</tbody></table>');
  }

  function box() {
    var b = list(p.box);
    if (!b.length) return '';
    return sec('cutie', t({ ro: '<h2>În <em>cutie</em></h2>', ru: '<h2>В <em>комплекте</em></h2>' }) + '<div class="chips">' +
      b.map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div>');
  }

  function steps() {
    var s = t({
      ro: [
        ['📝', 'Formularul', 'Completezi numele și telefonul'],
        ['📞', 'Te sunăm', 'Confirmăm comanda'],
        ['🚚', 'Curierul', 'Îți aduce coletul'],
        ['💵', 'Plătești', 'Verifici, apoi plătești']
      ],
      ru: [
        ['📝', 'Заявка', 'Оставляете имя и телефон'],
        ['📞', 'Звоним вам', 'Подтверждаем заказ'],
        ['🚚', 'Курьер', 'Привозит посылку'],
        ['💵', 'Оплата', 'Проверяете, потом платите']
      ]
    });
    return sec('cum', t({ ro: '<h2>Cum <em>comanzi</em></h2>', ru: '<h2>Как <em>заказать</em></h2>' }) + '<div class="steps">' + s.map(function (x) {
      return '<div class="step"><span aria-hidden="true">' + x[0] + '</span><h3>' + x[1] + '</h3><p>' + x[2] + '</p></div>';
    }).join('') + '</div>');
  }

  var SEND = t({ ro: 'Trimite comanda', ru: 'Отправить заказ' });
  function form() {
    return '<section class="form-sec" id="comanda"><div class="wrap"><div class="form-card" id="formCard">' +
      '<h2>' + t({ ro: 'Comandă acum', ru: 'Оформить заказ' }) + '</h2>' +
      '<p class="order-sum"><b>' + esc(p.name) + '</b> · ' + P(price) + ' · ' + t({ ro: 'plata la livrare', ru: 'оплата при получении' }) + '</p>' +
      '<div class="form-err" id="formErr" role="alert" hidden></div>' +
      '<form id="orderForm" novalidate autocomplete="on">' +
      '<div class="field" id="f-name"><label for="name">' + t({ ro: 'Numele tău', ru: 'Ваше имя' }) + '</label>' +
      '<input id="name" name="name" type="text" autocomplete="name" placeholder="' + t({ ro: 'Ex: Ion Popescu', ru: 'Например: Иван Попеску' }) + '"><div class="err" id="e-name" role="alert"></div></div>' +
      '<div class="field" id="f-phone"><label for="phone">' + t({ ro: 'Număr de telefon', ru: 'Номер телефона' }) + '</label>' +
      '<input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+373 6X XXX XXX"><div class="err" id="e-phone" role="alert"></div></div>' +
      '<div class="field" id="f-address"><label for="address">' + t({ ro: 'Adresă / localitate', ru: 'Адрес / населённый пункт' }) + '</label>' +
      '<input id="address" name="address" type="text" autocomplete="street-address" placeholder="' + t({ ro: 'Ex: Chișinău, str. Ștefan cel Mare 1', ru: 'Например: Кишинёв, ул. Штефан чел Маре 1' }) + '"><div class="err" id="e-address" role="alert"></div></div>' +
      '<input class="hp" type="text" name="website" id="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn" type="submit" id="submitBtn">' + SEND + '</button>' +
      '</form>' +
      '<p class="form-note">🔒 ' + t({ ro: 'Datele tale sunt în siguranță și se folosesc doar pentru comandă.', ru: 'Ваши данные в безопасности и используются только для заказа.' }) + '</p>' +
      '</div></div></section>';
  }

  function footer() {
    var l = [];
    if (store.legalName) l.push('<b>' + esc(store.legalName) + '</b>');
    if (store.idno) l.push('IDNO: ' + esc(store.idno));
    if (store.address) l.push(esc(store.address));
    return '<footer class="foot"><div class="wrap">' + l.join('<br>') +
      '<div class="links"><a href="/confidentialitate/">' + t({ ro: 'Politica de confidențialitate', ru: 'Политика конфиденциальности' }) + '</a>' +
      '<a href="/">' + t({ ro: 'Pagina principală', ru: 'Главная страница' }) + '</a></div></div></footer>';
  }

  /* ---------- Randare ---------- */
  app.innerHTML = topbar() + sticky() + hero() + priceBlock() +
    situations() + compare() + impact() + features() + infographics() + reviews() +
    warranty() + specs() + box() + steps() + form() + footer();

  // Teme alternante: secțiunile care s-au randat se alternează deschis / închis
  var n = 0;
  [].forEach.call(app.querySelectorAll('section.sec'), function (s) {
    s.classList.add(n++ % 2 === 0 ? 'light' : 'dark');
  });

  U.decorate(app);

  /* ---------- Meta Pixel: date comune pentru evenimente ---------- */
  function pixelData() {
    var v = U.pixelValue(price);
    return { content_name: pRo.name || p.name, content_ids: [p.key], content_type: 'product', value: v.value, currency: v.currency };
  }
  if (!U.langReload) U.track('ViewContent', pixelData());

  /* ---------- Bara fixă: apare după hero, se ascunde la formular ---------- */
  (function () {
    var bar = document.getElementById('sticky'), hero = document.getElementById('hero'),
      formEl = document.getElementById('comanda');
    var heroGone = false, formVisible = false;
    function upd() { bar.classList.toggle('on', heroGone && !formVisible); }
    if (!('IntersectionObserver' in window)) {
      window.addEventListener('scroll', function () {
        heroGone = hero.getBoundingClientRect().bottom < 0;
        var r = formEl.getBoundingClientRect();
        formVisible = r.top < innerHeight && r.bottom > 0;
        upd();
      }, { passive: true });
      return;
    }
    new IntersectionObserver(function (e) {
      heroGone = !e[0].isIntersecting && e[0].boundingClientRect.bottom < 0; upd();
    }).observe(hero);
    new IntersectionObserver(function (e) { formVisible = e[0].isIntersecting; upd(); }).observe(formEl);
  })();

  /* ---------- Formular ---------- */
  var f = document.getElementById('orderForm'), btn = document.getElementById('submitBtn');
  var sending = false;
  var DUP_KEY = 'shop_order_' + p.key, DUP_MS = 10 * 60 * 1000;

  // +373 + 8 cifre (primul 2–9). Acceptă 069123456, +37369123456, 0037369123456, 69123456
  function normPhone(v) {
    var d = String(v).replace(/\D/g, '');
    if (d.indexOf('00373') === 0) d = d.slice(2);
    if (d.length === 9 && d.charAt(0) === '0') d = '373' + d.slice(1);
    else if (d.length === 8) d = '373' + d;
    return /^373[2-9]\d{7}$/.test(d) ? '+' + d : '';
  }
  function prettyPhone(n) { return n.replace(/^\+373(\d{2})(\d{3})(\d{3})$/, '+373 $1 $2 $3'); }

  function setErr(field, msg) {
    var box = document.getElementById('f-' + field);
    box.classList.toggle('bad', !!msg);
    document.getElementById('e-' + field).textContent = msg || '';
    document.getElementById(field).setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function validate() {
    var name = f.elements['name'].value.trim(), phone = normPhone(f.elements['phone'].value), addr = f.elements['address'].value.trim(), first = '';
    var en = !/\p{L}{2,}/u.test(name) ? t({ ro: 'Scrie numele tău (minim 2 litere).', ru: 'Напишите ваше имя (минимум 2 буквы).' }) : '';
    var ep = !phone ? t({ ro: 'Introdu un număr valid din Moldova, ex. 069 123 456.', ru: 'Введите номер из Молдовы, например 069 123 456.' }) : '';
    var ea = addr.length < 3 ? t({ ro: 'Scrie localitatea sau adresa.', ru: 'Укажите населённый пункт или адрес.' }) : '';
    setErr('name', en); setErr('phone', ep); setErr('address', ea);
    first = en ? 'name' : ep ? 'phone' : ea ? 'address' : '';
    if (first) { document.getElementById(first).focus(); return null; }
    return { name: name, phone: phone, address: addr };
  }

  f.elements['phone'].addEventListener('blur', function () {
    var n = normPhone(f.elements['phone'].value); if (n) f.elements['phone'].value = prettyPhone(n);
  });
  ['name', 'phone', 'address'].forEach(function (id) {
    f.elements[id].addEventListener('input', function () { setErr(id, ''); });
  });

  // Pixel: InitiateCheckout o singură dată, când omul începe să completeze formularul
  var started = false;
  f.addEventListener('focusin', function () {
    if (started) return;
    started = true;
    U.track('InitiateCheckout', pixelData());
  });

  function showError() {
    var e = document.getElementById('formErr');
    e.innerHTML = t({ ro: 'Nu am putut trimite comanda. Încearcă din nou', ru: 'Не удалось отправить заказ. Попробуйте ещё раз' }) +
      (store.phone ? t({ ro: ' sau sună-ne la ', ru: ' или позвоните нам: ' }) + '<a href="' + esc(U.telHref(store.phone)) + '">' + esc(store.phone) + '</a>' : '') + '.';
    e.hidden = false;
  }
  function showThanks(name) {
    var first = String(name).split(/\s+/)[0];
    document.getElementById('formCard').innerHTML = '<div class="thanks"><div class="ok" aria-hidden="true">✅</div>' +
      '<h2>' + t({ ro: 'Mulțumim, ', ru: 'Спасибо, ' }) + esc(first) + '!</h2><p>' +
      t({ ro: 'Comanda ta a fost trimisă. Te sunăm în curând pentru confirmare.<br>Plătești la livrare, după ce verifici coletul.',
         ru: 'Ваш заказ отправлен. Скоро перезвоним для подтверждения.<br>Оплата при получении, после проверки посылки.' }) + '</p></div>';
    document.getElementById('formCard').scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function recentlySent(phone) {
    try {
      var o = JSON.parse(sessionStorage.getItem(DUP_KEY) || 'null');
      return o && o.phone === phone && Date.now() - o.t < DUP_MS;
    } catch (e) { return false; }
  }

  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (sending) return;                                    // protecție la dublă trimitere
    document.getElementById('formErr').hidden = true;
    var v = validate(); if (!v) return;
    if (f.elements['website'].value) { showThanks(v.name); return; }    // honeypot: boții primesc „succes” fals
    if (recentlySent(v.phone)) { showThanks(v.name); return; }

    if (!store.crmWebhook) {
      console.error('store.crmWebhook nu este setat în products.js');
      showError(); return;
    }

    var body = new URLSearchParams();
    body.set('name', v.name);
    body.set('phone', v.phone);
    body.set('address', v.address);
    body.set('product', pRo.name || p.name);
    body.set('product_key', p.key);
    body.set('price', String(price));
    body.set('currency', (S.store || {}).currency || 'lei');
    body.set('page_url', location.href);
    body.set('referrer', document.referrer || '');
    body.set('submitted_at', new Date().toISOString());
    body.set('lang', U.lang);                               // în ce limbă să sune operatorul
    Object.keys(U.params).forEach(function (k) { body.set(k, U.params[k]); });

    sending = true; btn.disabled = true; btn.textContent = t({ ro: 'Se trimite…', ru: 'Отправляем…' });
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);

    // `no-cors`: webhook-urile CRM de obicei nu trimit anteturi CORS; cererea simplă
    // (form-urlencoded) ajunge la CRM, iar răspunsul nu poate fi citit din browser.
    fetch(store.crmWebhook, { method: 'POST', mode: 'no-cors', body: body, signal: ctl ? ctl.signal : undefined, keepalive: true })
      .then(function () {
        try { sessionStorage.setItem(DUP_KEY, JSON.stringify({ phone: v.phone, t: Date.now() })); } catch (e) {}
        U.track('Purchase', pixelData(), 'order-' + p.key + '-' + Date.now());
        showThanks(v.name);                                 // formularul dispare → nu se mai poate retrimite
      })
      .catch(function () {
        sending = false; btn.disabled = false; btn.textContent = SEND;
        showError();
      })
      .then(function () { clearTimeout(timer); });
  });
})();
