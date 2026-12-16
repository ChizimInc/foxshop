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
   ===================================================================== */

window.SHOP = {

  /* ---------------------------- MAGAZIN ---------------------------- */
  store: {
    name: "",          // Numele magazinului (apare în header, footer, titlul paginilor)
    phone: "",         // ex. "+373 69 123 456"
    whatsapp: "",      // ex. "+373 69 123 456" (se folosesc doar cifrele)
    hours: "",         // ex. "Luni–Sâmbătă, 9:00–18:00"
    legalName: "",     // Denumirea juridică
    idno: "",          // IDNO
    address: "",       // Adresa juridică
    currency: "lei",   // moneda afișată lângă prețuri

    // URL-ul webhook-ului CRM. Comenzile se trimit aici prin POST
    // (application/x-www-form-urlencoded). Dacă e gol, formularul arată eroare.
    crmWebhook: ""
  },

  /* ---------------------------- PRODUSE ---------------------------- */
  products: [
    {
      key: "boxa-karaoke",       // = folderul produsului și adresa /boxa-karaoke
      name: "",                  // Numele produsului
      icon: "",                  // emoji pentru cardul din pagina principală (opțional)
      popular: false,            // true = apare ca „produs popular” pe pagina principală

      price: 0,                  // Preț nou (număr, fără „lei”)
      oldPrice: 0,               // Preț vechi REAL (0 = nu se afișează nici reducerea)
      offerUntil: "",            // Termen ofertă REAL, format "2026-12-31" ("" = ascuns;
                                 //   după această dată dispare singur)

      // ---- Hero ----
      headline: "",              // Titlu „problemă → soluție”. Dacă e gol, se folosește numele
      intro: "",                 // 1–2 propoziții sub titlu
      heroSpecs: [],             // exact 3 specificații scurte, ex. ["10 W", "Bluetooth", "8 ore"]

      // ---- „Știi cum e” ----
      situations: [],            // 3 situații frustrante, ex. ["Vecinii bat în perete la 21:00."]
      solution: "",              // textul din caseta portocalie cu soluția

      // ---- Tabel comparativ ----
      comparison: [],            // [{ ordinary: "Varianta obișnuită…", ours: "Produsul acesta…" }]

      // ---- Frază de impact (cu al doilea buton) ----
      impact: "",

      // ---- „Ce primești” (grilă 2x3, se afișează primele 6) ----
      features: [],              // [{ icon: "🔋", title: "8 ore", text: "…" }]

      // ---- Specificații tehnice ----
      specs: {},                 // { "Putere": "10 W", "Greutate": "400 g" }

      // ---- În cutie ----
      box: [],                   // ["Boxa", "Cablu USB", "Manual"]

      // ---- Garanție / livrare / rate ----
      warranty: "",              // ex. "12 luni garanție oficială"
      delivery: "",              // ex. "Livrare în toată Moldova, 1–2 zile"
      installments: "",          // ex. "Rate de la 150 lei/lună" ("" = ascuns)

      // ---- Recenzii REALE ----
      // rating (1–5) e opțional; nota medie se calculează doar din recenziile care au rating.
      reviews: [],               // [{ name: "Ion", city: "Bălți", text: "…", rating: 5 }]

      // ---- Poze ----
      images: {
        hero: "",                // ex. "/img/boxa-karaoke/hero.webp"
        infographics: []         // 2–3 imagini, ex. ["/img/boxa-karaoke/info-1.webp"]
      }
    }
  ]
};
