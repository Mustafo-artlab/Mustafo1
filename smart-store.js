(function(app) {
  if (!app) return;

  // =========================================================================
  // 1. SMARTFONLAR BAZASI, POCHTA XIZMATLARI VA TO'LOV SOZLAMALARI
  // =========================================================================
  var STORE_KEY = "yr_smartstore_items_v2";
  var CART_KEY = "yr_smartstore_cart_v2";

  var DEFAULT_PHONES = [
    {
      id: "s1",
      brand: "REDMI",
      name: "Redmi Note 14 Pro 8/256GB",
      priceNum: 3450000,
      badge: "HIT",
      color: "#E8EEF7",
      specs: "Ekran: 6.67\" AMOLED 120Hz | Kamera: 200MP OIS | Batareya: 5500 mAh (67W) | Chip: Helio G100-Ultra",
      perks: "200MP tiniq kamera, 2 kunga yetadigan 5500 mAh batareya, 40 daqiqada to'liq quvvat"
    },
    {
      id: "s2",
      brand: "SAMSUNG",
      name: "Samsung Galaxy A55 5G 8/256GB",
      priceNum: 4690000,
      badge: "PREMIUM",
      color: "#EAE6F5",
      specs: "Ekran: 6.6\" Super AMOLED 120Hz | Kamera: 50MP OIS + 32MP selfi | Batareya: 5000 mAh | Himoya: IP67",
      perks: "Suv va changdan IP67 himoya, metall korpus, 4 yil rasmiy yangilanish, tungi tiniq video"
    },
    {
      id: "s3",
      brand: "IPHONE",
      name: "iPhone 15 Pro 128GB",
      priceNum: 11800000,
      badge: "FLAGMAN",
      color: "#F5ECE2",
      specs: "Ekran: 6.1\" Super Retina XDR 120Hz | Kamera: 48MP ProRAW | Chip: Apple A17 Pro | Korpus: Titan",
      perks: "Yengil va mustahkam titan korpus, kino darajasidagi video, eng tezkor A17 Pro protsessor"
    },
    {
      id: "s4",
      brand: "REDMI",
      name: "Xiaomi 14T 12/512GB Leica",
      priceNum: 6150000,
      badge: "LEICA",
      color: "#E5F2EC",
      specs: "Ekran: 6.67\" 144Hz 4000 nit | Kamera: 50MP Leica Summilux | Batareya: 5000 mAh (67W) | Chip: Dimensity 8300-Ultra",
      perks: "Leica professional kamera linzalari, og'ir o'yinlarda qizimaydigan kuchli chip, 512GB katta xotira"
    },
    {
      id: "s5",
      brand: "SAMSUNG",
      name: "Samsung Galaxy S24 Ultra 12/256GB",
      priceNum: 12900000,
      badge: "TOP 1",
      color: "#F3E6E6",
      specs: "Ekran: 6.8\" QHD+ 120Hz | Kamera: 200MP + 100x Zoom | Batareya: 5000 mAh | Chip: Snapdragon 8 Gen 3 + S-Pen",
      perks: "Ichki S-Pen ruchka, 100x uzoqni yaqinlashtirish, quyoshda yarqiramaydigan Gorilla Armor ekran"
    },
    {
      id: "s6",
      brand: "IPHONE",
      name: "iPhone 13 128GB (Yangi)",
      priceNum: 6950000,
      badge: "OMMABOP",
      color: "#E6F1F5",
      specs: "Ekran: 6.1\" OLED Super Retina | Kamera: 12MP Dual Kino | Chip: Apple A15 Bionic | Face ID",
      perks: "Eng hamyonbop va ishonchli iPhone, kechasi ham tiniq rasm, 1 kunlik barqaror quvvat"
    },
    {
      id: "s7",
      brand: "AKSESUAR",
      name: "AirPods Pro 2 (USB-C)",
      priceNum: 2890000,
      badge: "AUDIO",
      color: "#EFECE6",
      specs: "Chip: Apple H2 | Shovqinni bosish: ANC 2x | Himoya: IP54 | Quvvat: 30 soat keys bilan",
      perks: "Tashqi shovqinni 2 baravar kuchli bosadi, tiniq qo'ng'iroq ovozi, iPhone va Android ga ulanadi"
    }
  ];

  var COURIERS = [
    { id: "bts", name: "BTS Express (O'zbekiston bo'ylab)", fee: 35000, eta: "1-2 kun" },
    { id: "emu", name: "EMU Express (Tezkor pochta)", fee: 30000, eta: "1-2 kun" },
    { id: "fargo", name: "Fargo Pochta (Eshikgacha)", fee: 40000, eta: "1-3 kun" },
    { id: "uzpost", name: "O'zbekiston Pochtasi (Tuman markazigacha)", fee: 20000, eta: "2-4 kun" }
  ];

  function fmtSum(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  }

  function loadItems() {
    try {
      var d = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (Array.isArray(d) && d.length) return d;
    } catch (e) {}
    return DEFAULT_PHONES.slice();
  }

  function saveItems(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function loadCart() {
    try {
      var c = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (Array.isArray(c)) return c;
    } catch (e) {}
    return [];
  }

  function saveCart(c) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch (e) {}
  }

  var items = loadItems();
  var cart = loadCart();
  var activeBrand = "BARCHASI";
  var compareQueue = []; // Solishtirish uchun tanlangan 2 ta telefon ID si

  // =========================================================================
  // 2. LIQUID GLASS VITRINA, SOLISHTIRISH VA TO'LOV OYNASI CSS
  // =========================================================================
  var st = document.createElement("style");
  st.textContent = [
    "#yrStoreWrap{position:relative;z-index:6;background:rgba(255,255,255,.58);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border-bottom:1px solid rgba(255,255,255,.92);padding:8px 12px 10px;display:flex;flex-direction:column;gap:8px;flex-shrink:0}",
    ".st-head{display:flex;align-items:center;justify-content:space-between;gap:6px}",
    ".st-brand{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:#1B1A18}",
    ".st-pill{background:#1B5E40;color:#FFF;font-size:10px;padding:2px 7px;border-radius:10px;font-weight:600}",
    ".st-acts{display:flex;align-items:center;gap:5px}",
    ".st-btn{background:rgba(255,255,255,.9);border:1px solid rgba(0,0,0,.08);border-radius:12px;padding:5px 8px;font-size:11px;font-weight:600;color:#1B1A18;cursor:pointer;display:inline-flex;align-items:center;gap:4px;touch-action:manipulation}",
    ".st-btn.blk{background:#0D0D0D;color:#FFF;border-color:#0D0D0D}",
    ".st-btn.grn{background:#1B5E40;color:#FFF;border-color:#1B5E40}",
    ".st-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}",
    ".st-tabs::-webkit-scrollbar{display:none}",
    ".st-tab{background:rgba(255,255,255,.74);border:1px solid rgba(255,255,255,.95);border-radius:11px;padding:4px 10px;font-size:11px;font-weight:600;color:#66625B;cursor:pointer;white-space:nowrap;touch-action:manipulation}",
    ".st-tab.on{background:#0D0D0D;color:#FFF;border-color:#0D0D0D}",
    ".st-grid{display:flex;gap:9px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch;scrollbar-width:none}",
    ".st-grid::-webkit-scrollbar{display:none}",
    ".ph-card{min-width:170px;max-width:170px;background:rgba(255,255,255,.92);border:1px solid #FFF;border-radius:18px;padding:10px;box-shadow:0 4px 14px rgba(35,30,22,.06);display:flex;flex-direction:column;justify-content:space-between;gap:5px;flex-shrink:0;transition:transform .14s}",
    ".ph-card.hit{border:1.8px solid #0D0D0D;box-shadow:0 6px 18px rgba(13,13,13,.16)}",
    ".ph-card.cmp{border:1.8px solid #1B5E40;background:#F6FBF8}",
    ".ph-top{display:flex;align-items:center;justify-content:space-between;gap:4px}",
    ".ph-br{font-size:9.5px;font-weight:700;color:#66625B}",
    ".ph-bg{font-size:9px;font-weight:700;padding:2px 6px;border-radius:8px;color:#1B1A18}",
    ".ph-nm{font-size:12.5px;font-weight:700;color:#1B1A18;line-height:1.25;min-height:31px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".ph-sp{font-size:10.5px;color:#66625B;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".ph-pr{font-size:12.5px;font-weight:700;color:#1B5E40}",
    ".ph-btns{display:flex;gap:4px;margin-top:2px}",
    ".ph-ai{flex:1;padding:6px 5px;border-radius:10px;border:1px solid rgba(0,0,0,.1);background:#F5F3EE;color:#1B1A18;font-size:10.5px;font-weight:600;cursor:pointer}",
    ".ph-cmp{padding:6px 7px;border-radius:10px;border:1px solid rgba(0,0,0,.1);background:#FFF;color:#1B1A18;font-size:10.5px;font-weight:600;cursor:pointer}",
    ".ph-cmp.on{background:#1B5E40;color:#FFF;border-color:#1B5E40}",
    ".ph-buy{width:100%;padding:6px 8px;border-radius:10px;border:none;background:#0D0D0D;color:#FFF;font-size:11px;font-weight:700;cursor:pointer;margin-top:2px}",
    ".yr-modal{display:none;position:fixed;inset:0;background:rgba(25,23,20,.42);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);z-index:130;align-items:center;justify-content:center;padding:16px}",
    ".yr-modal .mc{width:100%;max-width:375px;max-height:90dvh;overflow-y:auto;background:rgba(255,253,249,.98);border:1px solid #FFF;border-radius:24px;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.2)}",
    ".yr-modal h3{font-size:16px;margin-bottom:4px}",
    ".yr-modal p{font-size:12px;color:#66625B;margin-bottom:10px}",
    ".yr-modal input,.yr-modal select{width:100%;padding:10px 12px;border-radius:13px;border:1px solid rgba(0,0,0,.12);background:#FFF;font-size:14px;margin-bottom:8px;outline:none}",
    ".ct-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid rgba(0,0,0,.06);font-size:13px}",
    ".ct-qty{display:flex;align-items:center;gap:6px}",
    ".ct-qbtn{width:26px;height:26px;border-radius:8px;border:1px solid rgba(0,0,0,.12);background:#FFF;font-weight:700;cursor:pointer}",
    ".ct-sum{background:#F5F3EE;border-radius:14px;padding:10px 12px;margin:8px 0;font-size:12.5px;line-height:1.55}",
    ".pay-tabs{display:flex;gap:6px;margin-bottom:8px}",
    ".pay-tab{flex:1;padding:8px;border-radius:12px;border:1px solid rgba(0,0,0,.12);background:#FFF;font-size:12px;font-weight:700;cursor:pointer;text-align:center}",
    ".pay-tab.humo.on{background:#1B5E40;color:#FFF;border-color:#1B5E40}",
    ".pay-tab.uzcard.on{background:#1A5FB4;color:#FFF;border-color:#1A5FB4}",
    ".card-box{background:#F8F7F4;border:1px solid rgba(0,0,0,.08);border-radius:14px;padding:10px;margin-bottom:8px}",
    ".card-row{display:flex;gap:8px}",
    ".card-row input{margin-bottom:0}"
  ].join("");
  document.head.appendChild(st);
