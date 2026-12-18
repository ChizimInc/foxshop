/* =====================================================================
   DATELE SITE-ULUI — singurul fișier pe care îl editezi.

   • Câmp gol ("" sau []) = elementul / secțiunea respectivă se ascunde.
   • Nimic nu este inventat: recenziile, nota medie, prețul vechi și
     termenul ofertei apar doar dacă le completezi tu.
   • Un produs apare pe site doar dacă are cel puțin `name` și `price`.

   CUM ADAUGI UN PRODUS NOU
   1. Copiază folderul `boxa-karaoke/` și redenumește-l cu cheia produsului
      (ex. `aspirator-robot/`). Adresa va fi  /aspirator-robot
   2. În `<html data-product="...">` din noul folder pune aceeași cheie.
   3. Copiază blocul produsului de mai jos în lista `products` și completează-l.
   4. Pozele pune-le în folderul `img/<cheie>/` (WebP/JPG, hero ~1000px lățime,
      sub 150 KB; infografice ~900px lățime).
   5. Pentru limba rusă completează blocul `ru: { ... }` al produsului
      (vezi exemplul de la boxa karaoke). Fără el, pagina în rusă arată
      textele produsului în română.
   ===================================================================== */

window.SHOP = {

  /* ---------------------------- MAGAZIN ---------------------------- */
  store: {
    name: "FoxShop",   // Numele magazinului (apare în header, footer, titlul paginilor)
    phone: "+373 60 999 331",     // ex. "+373 69 123 456"
    whatsapp: "+373 60 999 331",  // ex. "+373 69 123 456" (se folosesc doar cifrele)
    hours: "Luni–Sâmbătă: 09:00–16:00, Duminică: 10:00–17:00",
    legalName: "SRL FoxShop Market",  // Denumirea juridică
    idno: "1024600029088",            // IDNO
    address: "Ștefan cel Mare 201",  // Adresa juridică
    currency: "lei",   // moneda afișată lângă prețuri

    // Meta Pixel ("" = dezactivat). Meta nu acceptă MDL, așa că valoarea comenzii
    // se trimite convertită: preț în lei / pixelRate, în moneda pixelCurrency.
    pixelId: "1764413725111497",
    pixelCurrency: "EUR",  // pune moneda contului de reclame (EUR sau USD)
    pixelRate: 19.5,       // câți lei face 1 EUR (curs aproximativ, actualizează-l din când în când)

    // URL-ul webhook-ului CRM. Comenzile se trimit aici prin POST
    // (application/x-www-form-urlencoded). Dacă e gol, formularul arată eroare.
    crmWebhook: "https://script.google.com/macros/s/AKfycbyH_DHWjJxn2xohJhMHNdC_FDB_7r1NREUXcMXkMpWFEgboiv8feU-jJmuVxafzSB_S/exec",

    // Varianta în rusă: doar câmpurile care diferă. Ce lipsește aici se ia din română.
    ru: {
      hours: "Пн–Сб: 09:00–16:00, Вс: 10:00–17:00",
      currency: "лей",
      address: "ул. Штефан чел Маре, 201"
    }
  },

  /* ---------------------------- PRODUSE ---------------------------- */
  products: [
    {
      key: "boxa-karaoke",       // = folderul produsului și adresa /boxa-karaoke
      name: "Boxă karaoke 80W pe roți",  // Numele produsului
      icon: "🔊",                // emoji pentru cardul din pagina principală (opțional)
      popular: true,             // true = apare ca „produs popular” pe pagina principală

      price: 1499,               // Preț nou (număr, fără „lei”)
      oldPrice: 4409,            // Preț vechi REAL (0 = nu se afișează nici reducerea)
      offerUntil: "2026-12-31",  // Termen ofertă REAL, format "2026-12-31" ("" = ascuns;
                                 //   după această dată dispare singur)

      // ---- Hero ----
      headline: "Telefonul nu se aude afară. Asta se aude.",
      intro: "Pui muzica de pe telefon, iar boxa o duce în toată curtea. Bas curat, fără hârâit.",
      heroSpecs: ["80W", "2 difuzoare de 8″", "Pe roți"],

      // ---- „Știi cum e” ----
      situations: [
        "Pui muzică de pe telefon sau de pe o boxă mică. În casă sună ok.",
        "Ieși în curte și sunetul dispare. Dai volumul la maxim și începe să hârâie.",
        "Până la urmă stați toți lângă telefon, ca să auziți ceva."
      ],
      solution: "Boxa asta are 80W și două difuzoare mari de 8 inch. Afară sunetul nu se pierde, iar basul se simte și la volum mediu.",

      // ---- Tabel comparativ ----
      comparison: [
        { ordinary: "5–20W", ours: "80W" },
        { ordinary: "1 difuzor mic", ours: "2 difuzoare de 8″" },
        { ordinary: "Afară se pierde", ours: "Umple curtea" },
        { ordinary: "Fără microfon", ours: "Microfon inclus" },
        { ordinary: "Fără lumini", ours: "Lumini RGB" }
      ],

      // ---- Frază de impact (cu al doilea buton) ----
      impact: "Aceeași muzică de pe telefon. Altă curte.",

      // ---- „Ce primești” (grilă 2x3, se afișează primele 6) ----
      features: [
        { icon: "🔊", title: "80W · Se aude afară", text: "Putere reală, nu umflată pe cutie." },
        { icon: "🎵", title: "2 × 8″ · Bas fără hârâit", text: "Un difuzor pe bas, unul pe voce." },
        { icon: "🛞", title: "O tragi ca pe troler", text: "Roți și mâner telescopic, fără cărat în brațe." },
        { icon: "🔋", title: "3–5 h fără priză", text: "Baterie reîncărcabilă, o iei unde vrei." },
        { icon: "🌈", title: "Lumini RGB seara", text: "Atmosferă în curte după apus." },
        { icon: "🎤", title: "Microfon inclus", text: "Wireless, pentru când ai chef să cânți." }
      ],

      // ---- Specificații tehnice ----
      specs: {
        "Putere": "80W",
        "Difuzoare": "2 × 8 inch",
        "Bluetooth": "v5.3",
        "Conectivitate": "BT / USB / SD / AUX",
        "Baterie": "3–5 ore",
        "Încărcare": "5–7 ore",
        "Microfon": "Wireless, inclus",
        "Lumini": "RGB LED",
        "Telecomandă": "Da, inclusă",
        "Dimensiuni": "80 × 27,5 cm",
        "Greutate": "~7,5 kg",
        "Transport": "Roți + mâner telescopic"
      },

      // ---- În cutie ----
      box: [
        "Boxă cu 2 difuzoare de 8″",
        "Microfon wireless",
        "Telecomandă",
        "Cablu de încărcare",
        "Cablu AUX",
        "Manual de utilizare"
      ],

      // ---- Garanție / livrare / rate ----
      warranty: "Garanție 30 de zile. Dacă se strică în primele 30 de zile, o reparăm gratuit.",
      delivery: "Livrare în toată Moldova în 2–3 zile. Verifici la curier și abia apoi plătești cash.",
      installments: "",          // ex. "Rate de la 150 lei/lună" ("" = ascuns)

      // ---- Recenzii REALE ----
      // rating (1–5) e opțional; nota medie se calculează doar din recenziile care au rating.
      reviews: [
        { name: "Vasile", city: "Chișinău", text: "Aveam o boxă mică, afară nu se auzea nimic. Asta umple toată curtea, iar luminile fac atmosferă seara." },
        { name: "Cristian", city: "Comrat", text: "O trag pe roți până la mașină și o iau la lac. Afară basul nu se pierde. Prietenii n-au crezut cât a costat." },
        { name: "Andrei", city: "Bălți", text: "Basul se simte bine și la volum mediu. Stăm pe terasă câteva ore cu ea pornită, fără priză." },
        { name: "Gheorghe", city: "Soroca", text: "Credeam că nu vine. A venit în 2 zile, totul în cutie. Am verificat-o la curier și abia apoi am plătit." }
      ],

      // ---- Poze ----
      images: {
        hero: "/img/boxa-karaoke/hero.jpg",
        infographics: []         // 2–3 imagini, ex. ["/img/boxa-karaoke/info-1.webp"]
      },

      // ---- Varianta în rusă ----
      // Aceleași câmpuri ca mai sus, traduse. Un câmp lipsă se afișează în română.
      ru: {
        name: "Караоке-колонка 80 Вт на колёсах",
        headline: "Телефон во дворе не слышно. Эту колонку — слышно.",
        intro: "Включаете музыку с телефона, а колонка разносит её на весь двор. Чистый бас, без хрипа.",
        heroSpecs: ["80 Вт", "2 динамика по 8″", "На колёсах"],
        situations: [
          "Включаете музыку с телефона или с маленькой колонки. Дома звучит нормально.",
          "Выходите во двор, и звук пропадает. Ставите громкость на максимум, и начинается хрип.",
          "В итоге все сидят возле телефона, чтобы хоть что-то услышать."
        ],
        solution: "У этой колонки 80 Вт и два больших динамика по 8 дюймов. На улице звук не теряется, а бас чувствуется даже на средней громкости.",
        comparison: [
          { ordinary: "5–20 Вт", ours: "80 Вт" },
          { ordinary: "1 маленький динамик", ours: "2 динамика по 8″" },
          { ordinary: "На улице теряется", ours: "Слышно на весь двор" },
          { ordinary: "Без микрофона", ours: "Микрофон в комплекте" },
          { ordinary: "Без подсветки", ours: "RGB-подсветка" }
        ],
        impact: "Та же музыка с телефона. Другой двор.",
        features: [
          { icon: "🔊", title: "80 Вт · Слышно на улице", text: "Реальная мощность, а не цифра на коробке." },
          { icon: "🎵", title: "2 × 8″ · Бас без хрипа", text: "Один динамик для баса, второй для голоса." },
          { icon: "🛞", title: "Катите как чемодан", text: "Колёса и выдвижная ручка, не нужно носить в руках." },
          { icon: "🔋", title: "3–5 ч без розетки", text: "Встроенный аккумулятор, берёте куда угодно." },
          { icon: "🌈", title: "RGB-подсветка вечером", text: "Атмосфера во дворе после заката." },
          { icon: "🎤", title: "Микрофон в комплекте", text: "Беспроводной, если захочется спеть." }
        ],
        specs: {
          "Мощность": "80 Вт",
          "Динамики": "2 × 8 дюймов",
          "Bluetooth": "v5.3",
          "Подключение": "BT / USB / SD / AUX",
          "Аккумулятор": "3–5 часов",
          "Зарядка": "5–7 часов",
          "Микрофон": "Беспроводной, в комплекте",
          "Подсветка": "RGB LED",
          "Пульт": "Да, в комплекте",
          "Размеры": "80 × 27,5 см",
          "Вес": "~7,5 кг",
          "Перемещение": "Колёса + выдвижная ручка"
        },
        box: [
          "Колонка с 2 динамиками по 8″",
          "Беспроводной микрофон",
          "Пульт ДУ",
          "Кабель для зарядки",
          "Кабель AUX",
          "Инструкция"
        ],
        warranty: "Гарантия 30 дней. Если в первые 30 дней колонка сломается, отремонтируем бесплатно.",
        delivery: "Доставка по всей Молдове за 2–3 дня. Проверяете у курьера и только потом платите наличными.",
        reviews: [
          { name: "Василе", city: "Кишинёв", text: "Была маленькая колонка, на улице её вообще не было слышно. Эта звучит на весь двор, а подсветка вечером создаёт атмосферу." },
          { name: "Кристиан", city: "Комрат", text: "Качу её на колёсах до машины и беру на озеро. На улице бас не теряется. Друзья не поверили, сколько она стоила." },
          { name: "Андрей", city: "Бельцы", text: "Бас хорошо чувствуется и на средней громкости. Сидим с ней на террасе по несколько часов без розетки." },
          { name: "Георге", city: "Сорока", text: "Думал, не придёт. Пришла за 2 дня, всё в коробке. Проверил у курьера и только потом заплатил." }
        ]
      }
    }
  ]
};
