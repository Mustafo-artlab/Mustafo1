(function(app) {
  if (!app) return;

  var STORE_KEY = "yr_pro_market_items_v9";
  var CART_KEY = "yr_pro_market_cart_v9";
  var FAV_KEY = "yr_pro_market_favs_v9";

  var DEFAULT_PHONES = [
    {
      id: "s1",
      brand: "REDMI",
      name: "Redmi Note 14 Pro 8/256GB",
      priceNum: 3450000,
      tone: "#1E2D3D",
      accent: "#4DA3FF",
      specs: "Ekran: 6.67\" AMOLED 120Hz | Kamera: 200MP OIS | Batareya: 5500 mAh (67W) | Chip: Helio G100-Ultra",
      perks: "200MP tiniq kamera, 2 kunga yetadigan 5500 mAh batareya, 40 daqiqada to'liq quvvat"
    },
    {
      id: "s2",
      brand: "SAMSUNG",
      name: "Samsung Galaxy A55 5G 8/256GB",
      priceNum: 4690000,
      tone: "#2C2446",
      accent: "#8A75FF",
      specs: "Ekran: 6.6\" Super AMOLED 120Hz | Kamera: 50MP OIS + 32MP selfi | Batareya: 5000 mAh | Himoya: IP67",
      perks: "Suv va changdan IP67 himoya, metall korpus, 4 yil rasmiy yangilanish, tungi tiniq video"
    },
    {
      id: "s3",
      brand: "IPHONE",
      name: "iPhone 15 Pro 128GB Titanium",
      priceNum: 11800000,
      tone: "#3B342D",
      accent: "#D4B483",
      specs: "Ekran: 6.1\" Super Retina XDR 120Hz | Kamera: 48MP ProRAW | Chip: Apple A17 Pro | Korpus: Titan",
      perks: "Yengil va mustahkam titan korpus, kino darajasidagi video, eng tezkor A17 Pro protsessor"
    },
    {
      id: "s4",
      brand: "REDMI",
      name: "Xiaomi 14T 12/512GB Leica",
      priceNum: 6150000,
      tone: "#183329",
      accent: "#38B87C",
      specs: "Ekran: 6.67\" 144Hz 4000 nit | Kamera: 50MP Leica Summilux | Batareya: 5000 mAh (67W) | Chip: Dimensity 8300-Ultra",
      perks: "Leica professional kamera linzalari, og'ir o'yinlarda qizimaydigan kuchli chip, 512GB katta xotira"
    },
    {
      id: "s5",
      brand: "SAMSUNG",
      name: "Samsung Galaxy S24 Ultra 12/256GB",
      priceNum: 12900000,
      tone: "#262220",
      accent: "#E08E5A",
      specs: "Ekran: 6.8\" QHD+ 120Hz | Kamera: 200MP + 100x Zoom | Batareya: 5000 mAh | Chip: Snapdragon 8 Gen 3 + S-Pen",
      perks: "Ichki S-Pen ruchka, 100x uzoqni yaqinlashtirish, quyoshda yarqiramaydigan Gorilla Armor ekran"
    },
    {
      id: "s6",
      brand: "IPHONE",
      name: "iPhone 13 128GB (Yangi)",
      priceNum: 6950000,
      tone: "#1B3142",
      accent: "#58B4E8",
      specs: "Ekran: 6.1\" OLED Super Retina | Kamera: 12MP Dual Kino | Chip: Apple A15 Bionic | Face ID",
      perks: "Eng hamyonbop va ishonchli iPhone, kechasi ham tiniq rasm, 1 kunlik barqaror quvvat"
    },
    {
      id: "s7",
      brand: "AKSESUAR",
      name: "AirPods Pro 2 (USB-C)",
      priceNum: 2890000,
      tone: "#2E2C29",
      accent: "#A69F95",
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

  function phoneSvg(it) {
    var t = it.tone || "#1E2D3D";
    var a = it.accent || "#4DA3FF";
    if (it.brand === "AKSESUAR") {
      return '<svg viewBox="0 0 84 68" width="68" height="54" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="18" y="10" width="48" height="48" rx="16" fill="' + t + '" stroke="rgba(255,255,255,0.8)" stroke-width="1.5"/>' +
        '<rect x="24" y="16" width="36" height="36" rx="11" fill="rgba(255,255,255,0.92)"/>' +
        '<circle cx="35" cy="31" r="5" fill="' + t + '"/><circle cx="49" cy="31" r="5" fill="' + t + '"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 68 82" width="52" height="64" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="11" y="4" width="46" height="74" rx="10" fill="' + t + '" stroke="rgba(255,255,255,0.85)" stroke-width="1.5"/>' +
      '<rect x="14.5" y="7.5" width="39" height="67" rx="7.5" fill="rgba(255,255,255,0.94)"/>' +
      '<rect x="18" y="11" width="19" height="21" rx="5.5" fill="' + t + '"/>' +
      '<circle cx="24.5" cy="17.5" r="3.4" fill="#FFF"/><circle cx="24.5" cy="17.5" r="1.6" fill="' + a + '"/>' +
      '<circle cx="24.5" cy="26" r="3.4" fill="#FFF"/><circle cx="24.5" cy="26" r="1.6" fill="' + a + '"/>' +
      '</svg>';
  }

  function loadJSON(key, fallback) {
    try {
      var d = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(d)) return d;
    } catch (e) {}
    return fallback;
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  var items = loadJSON(STORE_KEY, DEFAULT_PHONES.slice());
  if (!items.length) items = DEFAULT_PHONES.slice();
  var cart = loadJSON(CART_KEY, []);
  var favs = loadJSON(FAV_KEY, []);

  var activeBrand = "BARCHASI";
  var searchQuery = "";
  var compareQueue = [];

  var st = document.createElement("style");
  st.textContent = [
    "@keyframes yrCardIn{0%{opacity:0;transform:translateY(16px) scale(.96)}100%{opacity:1;transform:translateY(0) scale(1)}}",
    "html,body{height:100dvh!important;min-height:100dvh!important;margin:0;padding:0;overflow:hidden!important;background:radial-gradient(circle at 10% 15%,rgba(186,218,255,.58),transparent 42%),radial-gradient(circle at 88% 82%,rgba(195,238,218,.58),transparent 46%),linear-gradient(145deg,#F2F0EB,#E6EBF0 50%,#EEEBE4)!important}",
    "header{background:rgba(255,255,255,.46)!important;backdrop-filter:blur(22px) saturate(165%)!important;-webkit-backdrop-filter:blur(22px) saturate(165%)!important;border-bottom:1px solid rgba(255,255,255,.82)!important}",

    ".hdr-shop-grp{display:flex;align-items:center;gap:7px}",
    ".h-ico{position:relative;width:35px;height:35px;border:1px solid rgba(255,255,255,.88);background:rgba(255,255,255,.52);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 4px 12px rgba(20,25,35,.06);color:#1B1A18;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:14.5px;touch-action:manipulation;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);transition:transform .15s}",
    ".h-ico:active{transform:scale(.88)}",
    ".h-ico.dark{background:rgba(15,16,18,.88);color:#FFF;border-color:rgba(255,255,255,.25)}",
    ".h-badge{position:absolute;top:-2px;right:-2px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#C8332B;color:#FFF;font-size:9.5px;font-weight:700;display:none;align-items:center;justify-content:center}",
    ".h-badge.on{display:inline-flex}",

    "#yrStoreFull{position:relative;flex:1 1 auto;width:100%;height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 11px 22px;display:flex;flex-direction:column;gap:9px}",
    "#yrStoreFull::-webkit-scrollbar{display:none}",

    ".mk-ai-search{display:flex;align-items:center;gap:6px;padding:4px 5px 4px 15px;border:1px solid rgba(255,255,255,.94);background:rgba(255,255,255,.82);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 6px 18px rgba(20,25,35,.06);flex-shrink:0;border-radius:25px}",
    ".mk-search{flex:1;height:36px;border:none;background:transparent;font-size:13.5px;color:#1B1A18;outline:none;min-width:0}",
    ".mk-mic-btn,.mk-ai-btn{width:36px;height:36px;border-radius:50%;border:none;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;touch-action:manipulation;transition:transform .14s,background .14s}",
    ".mk-mic-btn{background:rgba(0,0,0,.04);color:#1B1A18}",
    ".mk-mic-btn:active,.mk-ai-btn:active{transform:scale(.9)}",
    ".mk-ai-btn{background:#D5D2CA;color:#FFF}",
    ".mk-ai-btn.ready{background:#0D0D0D;color:#FFF}",

    ".st-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;flex-shrink:0}",
    ".st-tabs::-webkit-scrollbar{display:none}",
    ".st-tab{background:rgba(255,255,255,.52);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.85);padding:5px 11px;font-size:11px;font-weight:700;color:#4B4843;cursor:pointer;white-space:nowrap;touch-action:manipulation;clip-path:polygon(7px 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%,0 7px)}",
    ".st-tab.on{background:rgba(15,16,18,.9);color:#FFF;border-color:rgba(255,255,255,.25)}",

    ".st-vgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}",
    ".ph-wrap{position:relative;filter:drop-shadow(0 8px 18px rgba(25,35,50,.08));animation:yrCardIn .36s cubic-bezier(.2,.8,.2,1) both}",
    ".ph-card{position:relative;overflow:hidden;background:linear-gradient(155deg,rgba(255,255,255,.76),rgba(255,255,255,.36));backdrop-filter:blur(22px) saturate(165%);-webkit-backdrop-filter:blur(22px) saturate(165%);border:1px solid rgba(255,255,255,.9);padding:9px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;clip-path:polygon(15px 0,100% 0,100% calc(100% - 15px),calc(100% - 15px) 100%,0 100%,0 15px);transition:transform .16s}",
    ".ph-card:active{transform:scale(.97)}",
    ".ph-card.hit{background:linear-gradient(155deg,rgba(255,255,255,.94),rgba(218,236,255,.55));border-color:#0D0D0D}",
    ".ph-card.cmp{background:linear-gradient(155deg,rgba(232,250,240,.9),rgba(202,240,222,.5));border-color:#1B5E40}",

    ".ph-img{position:relative;height:112px;background:#FFF;border:1px solid rgba(255,255,255,.85);display:flex;align-items:center;justify-content:center;clip-path:polygon(11px 0,100% 0,100% calc(100% - 11px),calc(100% - 11px) 100%,0 100%,0 11px);cursor:pointer;overflow:hidden;padding:4px}",
    ".ph-fav{position:absolute;top:14px;right:14px;z-index:4;width:26px;height:26px;border:none;background:rgba(255,255,255,.86);backdrop-filter:blur(6px);color:#666;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.08)}",
    ".ph-fav.on{color:#C8332B;background:rgba(255,235,235,.96)}",
    ".ph-nm{font-size:12px;font-weight:700;color:#161513;line-height:1.25;min-height:30px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".ph-pr{font-size:13px;font-weight:800;color:#145A3B;line-height:1.1}",
    ".ph-btns{display:flex;gap:4px}",
    ".ph-det{flex:1;padding:6px 4px;border:1px solid rgba(255,255,255,.88);background:rgba(255,255,255,.65);color:#1B1A18;font-size:10px;font-weight:700;cursor:pointer;clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px)}",
    ".ph-cmp{padding:6px 7px;border:1px solid rgba(255,255,255,.88);background:rgba(255,255,255,.48);color:#1B1A18;font-size:10px;font-weight:700;cursor:pointer;clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px)}",
    ".ph-cmp.on{background:#1B5E40;color:#FFF;border-color:#1B5E40}",
    ".ph-buy{width:100%;padding:7.5px 8px;border:none;background:rgba(15,16,18,.92);color:#FFF;font-size:11px;font-weight:700;letter-spacing:.2px;cursor:pointer;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}",
    ".ph-buy:active{transform:scale(.96)}",

    ".yr-uz-toast{position:fixed;left:50%;bottom:22px;transform:translate(-50%,16px) scale(.94);opacity:0;pointer-events:none;z-index:9998;display:inline-flex;align-items:center;gap:10px;padding:11px 18px;border-radius:16px;background:rgba(28,30,34,.94);color:#FFF;font-size:13.5px;font-weight:600;box-shadow:0 12px 30px rgba(0,0,0,.28);transition:all .24s cubic-bezier(.2,.8,.2,1);white-space:nowrap}",
    ".yr-uz-toast.show{opacity:1;transform:translate(-50%,0) scale(1)}",
    ".yr-uz-chk{width:24px;height:24px;border-radius:50%;background:#12B76A;color:#FFF;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}",

    "#yrCornerChatDrawer{display:none;position:fixed;left:10px;right:10px;bottom:10px;max-width:420px;margin:0 auto;height:72dvh;max-height:580px;z-index:110;background:rgba(255,255,255,.88);backdrop-filter:blur(28px) saturate(180%);-webkit-backdrop-filter:blur(28px) saturate(180%);border:1px solid rgba(255,255,255,.96);box-shadow:0 22px 54px rgba(15,20,30,.28);flex-direction:column;overflow:hidden;clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px);animation:yrCardIn .24s ease both}",
    "#yrCornerChatDrawer.open{display:flex}",
    ".cc-hdr{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(255,255,255,.78);background:rgba(255,255,255,.55)}",
    ".cc-hdr strong{font-size:13px;color:#161513}",
    ".cc-cls{width:28px;height:28px;border:none;background:rgba(0,0,0,.08);color:#161513;font-weight:700;cursor:pointer;clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px)}",
    "#yrCornerChatDrawer #cc{flex:1 1 auto;padding:10px 12px;overflow-y:auto}",
    "#yrCornerChatDrawer .yr-moved-bar{position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;width:100%!important;padding:8px 10px!important;background:rgba(255,255,255,.68)!important;border-top:1px solid rgba(255,255,255,.85)!important}",

    ".yr-modal{display:none;position:fixed;inset:0;background:rgba(18,22,28,.4);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);z-index:130;align-items:center;justify-content:center;padding:16px}",
    ".yr-modal .mc{width:100%;max-width:375px;max-height:90dvh;overflow-y:auto;background:rgba(255,255,255,.9);backdrop-filter:blur(26px) saturate(170%);border:1px solid rgba(255,255,255,.95);padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.22);clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px);animation:yrCardIn .24s ease both}",
    ".yr-modal h3{font-size:16px;margin-bottom:4px}",
    ".yr-modal p{font-size:12px;color:#55524C;margin-bottom:10px;line-height:1.45}",
    ".yr-modal input,.yr-modal select{width:100%;padding:10px 12px;border:1px solid rgba(0,0,0,.1);background:rgba(255,255,255,.94);font-size:14px;margin-bottom:8px;outline:none;border-radius:10px}",
    ".ct-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid rgba(0,0,0,.06);font-size:13px}",
    ".ct-qty{display:flex;align-items:center;gap:6px}",
    ".ct-qbtn{width:26px;height:26px;border-radius:8px;border:1px solid rgba(0,0,0,.12);background:#FFF;font-weight:700;cursor:pointer}",
    ".ct-sum{background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.92);border-radius:12px;padding:10px 12px;margin:8px 0;font-size:12.5px;line-height:1.55}",
    ".pay-tabs{display:flex;gap:6px;margin-bottom:8px}",
    ".pay-tab{flex:1;padding:8px;border:1px solid rgba(0,0,0,.12);background:rgba(255,255,255,.84);font-size:12px;font-weight:700;cursor:pointer;text-align:center;clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px)}",
    ".pay-tab.humo.on{background:#1B5E40;color:#FFF;border-color:#1B5E40}",
    ".pay-tab.uzcard.on{background:#1A5FB4;color:#FFF;border-color:#1A5FB4}",
    ".card-box{background:rgba(255,255,255,.68);border:1px solid rgba(255,255,255,.92);border-radius:12px;padding:10px;margin-bottom:8px}",
    ".card-row{display:flex;gap:8px}",
    ".card-row input{margin-bottom:0}"
  ].join("");
  document.head.appendChild(st);
    var header = document.querySelector("header");
  var brandEl = header ? header.querySelector(".brand") : null;
  var cc = document.getElementById("cc");

  if (brandEl) {
    brandEl.innerHTML = [
      '<div class="hdr-shop-grp">',
      '  <button type="button" class="h-ico" id="hFavBtn" title="Sevimlilar">&#9829;<span class="h-badge" id="hFavBadge">0</span></button>',
      '  <button type="button" class="h-ico" id="hCartBtn" title="Savat">&#128722;<span class="h-badge" id="hCartBadge">0</span></button>',
      '  <button type="button" class="h-ico dark" id="hAddBtn" title="Yangi tovar">+</button>',
      '</div>'
    ].join("");
  }

  var fullWrap = document.createElement("section");
  fullWrap.id = "yrStoreFull";
  fullWrap.innerHTML = [
    '<div class="mk-ai-search">',
    '  <input type="search" class="mk-search" id="mkSearchInp" placeholder="Smartfon qidiring yoki AI dan so\'rang...">',
    '  <button type="button" class="mk-mic-btn" id="mkVoiceBtn" title="Ovozli AI"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg></button>',
    '  <button type="button" class="mk-ai-btn" id="mkAskAiBtn" title="Yuborish / AI"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg></button>',
    '</div>',
    '<div class="st-tabs" id="stTabs">',
    '  <button type="button" class="st-tab on" data-b="BARCHASI">Barchasi</button>',
    '  <button type="button" class="st-tab" data-b="REDMI">Xiaomi / Redmi</button>',
    '  <button type="button" class="st-tab" data-b="SAMSUNG">Samsung</button>',
    '  <button type="button" class="st-tab" data-b="IPHONE">iPhone</button>',
    '  <button type="button" class="st-tab" data-b="AKSESUAR">Aksessuarlar</button>',
    '</div>',
    '<div class="st-vgrid" id="stGrid"></div>'
  ].join("");

  if (header && header.parentNode) {
    header.parentNode.insertBefore(fullWrap, header.nextSibling);
  }

  var chatDrawer = document.createElement("div");
  chatDrawer.id = "yrCornerChatDrawer";
  chatDrawer.innerHTML = [
    '<div class="cc-hdr">',
    '  <strong>AI Smartfon Sotuvchi</strong>',
    '  <button type="button" class="cc-cls" id="ccCloseBtn">&#10005;</button>',
    '</div>'
  ].join("");

  if (cc) chatDrawer.appendChild(cc);

  var inpEl = document.getElementById("inp");
  var bottomBar = document.querySelector(".composer") || (inpEl ? (inpEl.closest("footer, .foot, .in-wrap, .bar") || inpEl.parentNode.parentNode) : null);
  if (bottomBar && bottomBar !== document.body) {
    bottomBar.classList.add("yr-moved-bar");
    chatDrawer.appendChild(bottomBar);
  }
  document.body.appendChild(chatDrawer);

  function setChatOpen(open) {
    chatDrawer.classList.toggle("open", !!open);
    if (open && cc) {
      setTimeout(function() { cc.scrollTop = cc.scrollHeight; }, 60);
    }
  }

  document.getElementById("ccCloseBtn").addEventListener("click", function() { setChatOpen(false); });

  var detModal = document.createElement("div");
  detModal.className = "yr-modal";
  detModal.innerHTML = [
    '<div class="mc">',
    '  <div id="detImgBox" style="display:flex;justify-content:center;padding:10px;background:#FFF;border:1px solid rgba(0,0,0,.06);margin-bottom:10px;border-radius:12px"></div>',
    '  <h3 id="detTitle"></h3>',
    '  <div id="detPrice" style="color:#145A3B;font-weight:800;font-size:15px;margin-bottom:8px"></div>',
    '  <p id="detSpecs"></p>',
    '  <p id="detPerks"></p>',
    '  <div class="ma">',
    '    <button type="button" class="btn bc" id="detClose">Yopish</button>',
    '    <button type="button" class="btn bs" id="detAddCart">Xaridga</button>',
    '  </div>',
    '</div>'
  ].join("");
  document.body.appendChild(detModal);
  var currentDetailItem = null;

  var favModal = document.createElement("div");
  favModal.className = "yr-modal";
  favModal.innerHTML = [
    '<div class="mc">',
    '  <h3>Sevimli smartfonlar</h3>',
    '  <p>Saqlab qo\'ygan modellaringizni bir bosishda savatga soling.</p>',
    '  <div id="favList"></div>',
    '  <div class="ma"><button type="button" class="btn bs" id="favClose">Yopish</button></div>',
    '</div>'
  ].join("");
  document.body.appendChild(favModal);

  var courierOptions = COURIERS.map(function(c) {
    return '<option value="' + c.id + '">' + c.name + ' (+' + fmtSum(c.fee) + ' | ' + c.eta + ')</option>';
  }).join("");

  var cartModal = document.createElement("div");
  cartModal.className = "yr-modal";
  cartModal.innerHTML = [
    '<div class="mc">',
    '  <h3>Savat, Pochta va Avto-To\'lov</h3>',
    '  <p>Pochta xizmatini tanlang va Humo yoki Uzcard orqali avtomatik to\'lov qiling.</p>',
    '  <div id="ctList"></div>',
    '  <label style="font-size:11px;font-weight:700;color:#55524C;display:block;margin:6px 0 4px">Yetkazib berish (Pochta xizmati)</label>',
    '  <select id="ctCourier">' + courierOptions + '</select>',
    '  <input type="text" id="ctAddress" placeholder="Manzil: Viloyat, tuman, ko\'cha / mo\'ljal">',
    '  <input type="text" id="ctUserName" placeholder="Qabul qiluvchi ismi">',
    '  <input type="tel" id="ctUserPhone" placeholder="Telefon (+998 90 123 45 67)">',
    '  <div class="ct-sum" id="ctSummary">Savat bo\'sh</div>',
    '  <label style="font-size:11px;font-weight:700;color:#55524C;display:block;margin:4px 0">To\'lov tizimi (Avtomatik yechish)</label>',
    '  <div class="pay-tabs">',
    '    <button type="button" class="pay-tab humo on" id="payTabHumo">HUMO (9860)</button>',
    '    <button type="button" class="pay-tab uzcard" id="payTabUzcard">UZCARD (8600)</button>',
    '  </div>',
    '  <div class="card-box">',
    '    <input type="tel" id="ctCardNum" maxlength="19" placeholder="9860 •••• •••• ••••">',
    '    <div class="card-row">',
    '      <input type="tel" id="ctCardExp" maxlength="5" placeholder="OO/YY (08/28)">',
    '      <input type="tel" id="ctCardSms" maxlength="6" placeholder="SMS kod">',
    '    </div>',
    '  </div>',
    '  <div class="ma">',
    '    <button type="button" class="btn bc" id="ctClose">Yopish</button>',
    '    <button type="button" class="btn bs" id="ctOrder">Avto-to\'lov va Buyurtma</button>',
    '  </div>',
    '</div>'
  ].join("");
  document.body.appendChild(cartModal);

  var addModal = document.createElement("div");
  addModal.className = "yr-modal";
  addModal.innerHTML = [
    '<div class="mc">',
    '  <h3>Yangi smartfon joylash</h3>',
    '  <p>Qo\'shilgan model darhol vitrinaga chiqadi.</p>',
    '  <select id="adBrand">',
    '    <option value="REDMI">Xiaomi / Redmi</option>',
    '    <option value="SAMSUNG">Samsung</option>',
    '    <option value="IPHONE">iPhone</option>',
    '    <option value="AKSESUAR">Aksessuar</option>',
    '  </select>',
    '  <input type="text" id="adName" placeholder="Model nomi (masalan: Poco X7 Pro 12/512GB)">',
    '  <input type="number" id="adPrice" placeholder="Narxi so\'mda (masalan: 4200000)">',
    '  <input type="text" id="adSpecs" placeholder="Xarakteristikasi (Ekran, Kamera, Batareya, Chip)">',
    '  <input type="text" id="adPerks" placeholder="Asosiy afzalligi (qisqa)">',
    '  <div class="ma">',
    '    <button type="button" class="btn bc" id="adCancel">Bekor</button>',
    '    <button type="button" class="btn bs" id="adSave">Joylashtirish</button>',
    '  </div>',
    '</div>'
  ].join("");
  document.body.appendChild(addModal);
                                                                     var grid = document.getElementById("stGrid");
  var cartBadge = document.getElementById("hCartBadge");
  var favBadge = document.getElementById("hFavBadge");
  var paySystem = "HUMO";
  var uzToastTimer = null;

  function showAddedToast() {
    var el = document.getElementById("yrUzToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "yrUzToast";
      el.className = "yr-uz-toast";
      el.innerHTML = '<span class="yr-uz-chk"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span><span>Tovar savatga qo\'shildi</span>';
      document.body.appendChild(el);
    }
    el.classList.add("show");
    clearTimeout(uzToastTimer);
    uzToastTimer = setTimeout(function() {
      el.classList.remove("show");
    }, 2000);
  }

  function updateBadges() {
    var totalQty = 0;
    cart.forEach(function(c) { totalQty += c.qty; });
    if (cartBadge) {
      cartBadge.textContent = String(totalQty);
      cartBadge.classList.toggle("on", totalQty > 0);
    }
    if (favBadge) {
      favBadge.textContent = String(favs.length);
      favBadge.classList.toggle("on", favs.length > 0);
    }
  }

  function addToCart(item) {
    var found = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === item.id) { found = cart[i]; break; }
    }
    if (found) found.qty += 1;
    else cart.push({ id: item.id, name: item.name, priceNum: item.priceNum, qty: 1 });
    saveJSON(CART_KEY, cart);
    updateBadges();
    showAddedToast();
  }

  function toggleFav(id) {
    var idx = favs.indexOf(id);
    if (idx !== -1) favs.splice(idx, 1);
    else favs.push(id);
    saveJSON(FAV_KEY, favs);
    updateBadges();
    renderGrid("");
  }

  function openDetail(item) {
    currentDetailItem = item;
    document.getElementById("detImgBox").innerHTML = phoneSvg(item);
    document.getElementById("detTitle").textContent = item.name;
    document.getElementById("detPrice").textContent = fmtSum(item.priceNum);
    document.getElementById("detSpecs").textContent = "Xarakteristika: " + (item.specs || "");
    document.getElementById("detPerks").textContent = "Afzalliklari: " + (item.perks || "");
    detModal.style.display = "flex";
  }

  function toggleCompare(item) {
    var idx = compareQueue.indexOf(item.id);
    if (idx !== -1) {
      compareQueue.splice(idx, 1);
      renderGrid("");
      return;
    }
    compareQueue.push(item.id);
    if (compareQueue.length < 2) {
      renderGrid("");
      app.showToast("Solishtirish uchun 2-smartfonni tanlang");
      return;
    }
    var p1 = items.filter(function(x) { return x.id === compareQueue[0]; })[0];
    var p2 = items.filter(function(x) { return x.id === compareQueue[1]; })[0];
    compareQueue = [];
    renderGrid("");
    if (!p1 || !p2) return;

    setChatOpen(true);
    if (typeof app.unlockAudio === "function") app.unlockAudio();
    var cmpPrompt = [
      "Ikkita smartfonni xarakteristikasi va narxi bo'yicha qisqa, aniq va tushunarli solishtirib ber:",
      "1) " + p1.name + " (" + fmtSum(p1.priceNum) + "): " + p1.specs + ". Afzallik: " + p1.perks,
      "2) " + p2.name + " (" + fmtSum(p2.priceNum) + "): " + p2.specs + ". Afzallik: " + p2.perks,
      "Qaysi biri qaysi foydalanuvchiga mosligini aytib yakunla."
    ].join("\n");

    if (typeof app.sendMessage === "function") {
      app.sendMessage(cmpPrompt, { fromVoice: true });
    }
  }

  function renderGrid(highlightText) {
    if (!grid) return;
    grid.innerHTML = "";
    var hl = (highlightText || "").toLowerCase();
    var q = searchQuery.toLowerCase().trim();

    var filtered = items.filter(function(it) {
      var okBrand = activeBrand === "BARCHASI" || it.brand === activeBrand;
      if (!okBrand) return false;
      if (!q) return true;
      var hay = (it.name + " " + it.brand + " " + (it.specs || "") + " " + (it.perks || "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:28px 12px;color:#55524C;font-size:13px">Mos smartfon topilmadi. Yuqoridagi <b>↑</b> tugmasini bosib AI sotuvchidan so\'rang.</div>';
      return;
    }

    filtered.forEach(function(it, idx) {
      var isHit = hl && hl.indexOf(it.name.toLowerCase().slice(0, 11)) !== -1;
      var isCmp = compareQueue.indexOf(it.id) !== -1;
      var isFav = favs.indexOf(it.id) !== -1;

      var wrapDiv = document.createElement("div");
      wrapDiv.className = "ph-wrap";
      wrapDiv.style.animationDelay = (idx * 0.04) + "s";

      var card = document.createElement("div");
      card.className = "ph-card" + (isHit ? " hit" : "") + (isCmp ? " cmp" : "");
      card.innerHTML = [
        '<button type="button" class="ph-fav' + (isFav ? " on" : "") + '" title="Sevimlilar">' + (isFav ? "&#9829;" : "&#9825;") + '</button>',
        '<div class="ph-img">' + phoneSvg(it) + '</div>',
        '<div class="ph-nm">' + app.esc(it.name) + '</div>',
        '<div class="ph-pr">' + fmtSum(it.priceNum) + '</div>',
        '<div class="ph-btns">',
        '  <button type="button" class="ph-det">Batafsil</button>',
        '  <button type="button" class="ph-cmp' + (isCmp ? " on" : "") + '">' + (isCmp ? "Tanlandi" : "Solishtir") + '</button>',
        '</div>',
        '<button type="button" class="ph-buy">Xaridga</button>'
      ].join("");

      card.querySelector(".ph-fav").addEventListener("click", function() { toggleFav(it.id); });
      card.querySelector(".ph-img").addEventListener("click", function() { openDetail(it); });
      card.querySelector(".ph-det").addEventListener("click", function() { openDetail(it); });
      card.querySelector(".ph-cmp").addEventListener("click", function() { toggleCompare(it); });
      card.querySelector(".ph-buy").addEventListener("click", function() { addToCart(it); });

      wrapDiv.appendChild(card);
      grid.appendChild(wrapDiv);
    });
  }

  function renderFavModal() {
    var box = document.getElementById("favList");
    box.innerHTML = "";
    var list = items.filter(function(it) { return favs.indexOf(it.id) !== -1; });
    if (!list.length) {
      box.innerHTML = '<div class="ct-sum">Sevimlilar ro\'yxati bo\'sh. Kartochkadagi yurakcha (&#9825;) belgisini bosing.</div>';
      return;
    }
    list.forEach(function(it) {
      var row = document.createElement("div");
      row.className = "ct-row";
      row.innerHTML = [
        '<div style="flex:1;padding-right:6px"><strong>' + app.esc(it.name) + '</strong><br><span style="color:#145A3B;font-size:12px">' + fmtSum(it.priceNum) + '</span></div>',
        '<button type="button" class="st-tab on" style="padding:5px 9px">Xaridga</button>'
      ].join("");
      row.querySelector("button").addEventListener("click", function() { addToCart(it); });
      box.appendChild(row);
    });
  }

  function getSelectedCourier() {
    var sel = document.getElementById("ctCourier");
    var id = sel ? sel.value : "bts";
    for (var i = 0; i < COURIERS.length; i++) {
      if (COURIERS[i].id === id) return COURIERS[i];
    }
    return COURIERS[0];
  }

  function renderCartModal() {
    var listEl = document.getElementById("ctList");
    var sumEl = document.getElementById("ctSummary");
    listEl.innerHTML = "";

    if (!cart.length) {
      sumEl.innerHTML = "Savat hozircha bo'sh. Vitrinadan <strong>Xaridga</strong> tugmasini bosing.";
      return;
    }

    var subTotal = 0;
    cart.forEach(function(c, idx) {
      subTotal += c.priceNum * c.qty;
      var row = document.createElement("div");
      row.className = "ct-row";
      row.innerHTML = [
        '<div style="flex:1;padding-right:6px"><strong>' + app.esc(c.name) + '</strong><br><span style="color:#145A3B;font-size:12px">' + fmtSum(c.priceNum * c.qty) + '</span></div>',
        '<div class="ct-qty">',
        '  <button type="button" class="ct-qbtn" data-act="dec">-</button>',
        '  <span>' + c.qty + '</span>',
        '  <button type="button" class="ct-qbtn" data-act="inc">+</button>',
        '</div>'
      ].join("");

      row.querySelector('[data-act="dec"]').addEventListener("click", function() {
        if (c.qty > 1) c.qty--;
        else cart.splice(idx, 1);
        saveJSON(CART_KEY, cart);
        updateBadges();
        renderCartModal();
      });

      row.querySelector('[data-act="inc"]').addEventListener("click", function() {
        c.qty++;
        saveJSON(CART_KEY, cart);
        updateBadges();
        renderCartModal();
      });

      listEl.appendChild(row);
    });

    var cour = getSelectedCourier();
    var grandTotal = subTotal + cour.fee;
    sumEl.innerHTML = [
      "Tovarlar narxi: <strong>" + fmtSum(subTotal) + "</strong>",
      "Pochta (" + app.esc(cour.name.split(" (")[0]) + "): <strong>" + fmtSum(cour.fee) + "</strong> (" + cour.eta + ")",
      "Jami avtomatik to'lov: <strong style='color:#145A3B;font-size:14px'>" + fmtSum(grandTotal) + "</strong>"
    ].join("<br>");
  }

  app.getOwnerContextForAI = function() {
    var catalog = items.map(function(it, i) {
      return (i + 1) + ". " + it.name + " [" + it.brand + "] — Narxi: " + fmtSum(it.priceNum) + ". Xarakteristika: " + (it.specs || "") + ". Ustunligi: " + it.perks;
    }).join("\n");

    return [
      "SEN FAQAT USHBU «SMARTFON MARKET» DO'KONINING RASMIY AI SOTUVCHI-MASLAHATCHISISAN.",
      "",
      "QAT'IY CHEKLOV:",
      "- Sen FAQAT smartfonlar, aksessuarlar, telefon tanlash, narxlar, xarakteristikalar, solishtirish, pochta yetkazib berish (BTS Express, EMU Express, Fargo, O'zbekiston Pochtasi) va to'lov (Humo, Uzcard) haqida gapirasan.",
      "- Do'kon va smartfonlarga aloqasi bo'lmagan BOSHQA HAR QANDAY MAVZUGA ASLO javob berma!",
      "- Bunday savol bo'lsa faqat 1-2 gap bilan muloyim rad et: «Kechirasiz, men faqat Smartfon Market do'konidagi telefonlar bo'yicha maslahat beraman. Sizga qanday smartfon tanlashda yordam beray?»",
      "",
      "DO'KON KATALOGI:",
      catalog
    ].join("\n");
  };

  var origTypeW = app.typeW;
  app.typeW = function(el, txt, isHtml) {
    renderGrid(txt);
    return origTypeW.apply(this, arguments);
  };

  var origAddActions = app.addActions;
  if (typeof origAddActions === "function") {
    app.addActions = function(w, txt) {
      origAddActions.apply(this, arguments);
      var btns = w.querySelectorAll(".ab");
      if (btns && btns[0] && typeof app.speakText === "function") {
        var spk = btns[0];
        spk.onclick = function(ev) {
          ev.stopPropagation();
          app.speakText(txt, spk);
        };
      }
    };
  }

  var searchInp = document.getElementById("mkSearchInp");
  var askAiBtn = document.getElementById("mkAskAiBtn");

  function askAiFromSearch() {
    var txt = (searchInp.value || "").trim();
    setChatOpen(true);
    if (txt && typeof app.sendMessage === "function") {
      if (typeof app.unlockAudio === "function") app.unlockAudio();
      app.sendMessage(txt, { fromVoice: true });
      searchInp.value = "";
      searchQuery = "";
      if (askAiBtn) askAiBtn.classList.remove("ready");
      renderGrid("");
    }
  }

  searchInp.addEventListener("input", function(e) {
    searchQuery = e.target.value || "";
    if (askAiBtn) askAiBtn.classList.toggle("ready", searchQuery.trim().length > 0);
    renderGrid("");
  });

  searchInp.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      askAiFromSearch();
    }
  });

  askAiBtn.addEventListener("click", askAiFromSearch);

  document.getElementById("mkVoiceBtn").addEventListener("click", function() {
    setChatOpen(true);
    var micBtn = document.getElementById("mic");
    app.showToast("Qanday smartfon kerakligini gapiring...");
    if (micBtn) micBtn.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
  });

  document.getElementById("stTabs").addEventListener("click", function(e) {
    var btn = e.target.closest(".st-tab");
    if (!btn) return;
    document.querySelectorAll(".st-tab").forEach(function(t) { t.classList.remove("on"); });
    btn.classList.add("on");
    activeBrand = btn.getAttribute("data-b") || "BARCHASI";
    renderGrid("");
  });

  var hFavBtn = document.getElementById("hFavBtn");
  if (hFavBtn) hFavBtn.addEventListener("click", function() { renderFavModal(); favModal.style.display = "flex"; });
  document.getElementById("favClose").addEventListener("click", function() { favModal.style.display = "none"; });

  var hCartBtn = document.getElementById("hCartBtn");
  if (hCartBtn) hCartBtn.addEventListener("click", function() { renderCartModal(); cartModal.style.display = "flex"; });

  var hAddBtn = document.getElementById("hAddBtn");
  if (hAddBtn) hAddBtn.addEventListener("click", function() { addModal.style.display = "flex"; });

  document.getElementById("detClose").addEventListener("click", function() { detModal.style.display = "none"; });
  document.getElementById("detAddCart").addEventListener("click", function() {
    if (currentDetailItem) addToCart(currentDetailItem);
    detModal.style.display = "none";
  });

  document.getElementById("ctCourier").addEventListener("change", renderCartModal);
  document.getElementById("ctClose").addEventListener("click", function() { cartModal.style.display = "none"; });

  var tabHumo = document.getElementById("payTabHumo");
  var tabUzcard = document.getElementById("payTabUzcard");
  var cardInput = document.getElementById("ctCardNum");
  var expInput = document.getElementById("ctCardExp");

  function setPaySystem(sys) {
    paySystem = sys;
    tabHumo.classList.toggle("on", sys === "HUMO");
    tabUzcard.classList.toggle("on", sys === "UZCARD");
    cardInput.placeholder = sys === "HUMO" ? "9860 •••• •••• ••••" : "8600 •••• •••• ••••";
  }

  tabHumo.addEventListener("click", function() { setPaySystem("HUMO"); });
  tabUzcard.addEventListener("click", function() { setPaySystem("UZCARD"); });

  cardInput.addEventListener("input", function() {
    var digits = cardInput.value.replace(/\D/g, "").slice(0, 16);
    if (digits.indexOf("9860") === 0 && paySystem !== "HUMO") setPaySystem("HUMO");
    else if ((digits.indexOf("8600") === 0 || digits.indexOf("5614") === 0) && paySystem !== "UZCARD") setPaySystem("UZCARD");
    cardInput.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  expInput.addEventListener("input", function() {
    var d = expInput.value.replace(/\D/g, "").slice(0, 4);
    expInput.value = d.length > 2 ? (d.slice(0, 2) + "/" + d.slice(2)) : d;
  });

  document.getElementById("ctOrder").addEventListener("click", function() {
    if (!cart.length) { app.showToast("Avval savatga smartfon qo'shing"); return; }
    var addr = (document.getElementById("ctAddress").value || "").trim();
    var uName = (document.getElementById("ctUserName").value || "").trim() || "Mijoz";
    var uPhone = (document.getElementById("ctUserPhone").value || "").trim();
    var rawCard = cardInput.value.replace(/\D/g, "");
    var rawExp = expInput.value.trim();

    if (!addr || !uPhone) { app.showToast("Manzil va telefon raqamingizni kiriting"); return; }
    if (rawCard.length < 16 || rawExp.length < 5) { app.showToast("16 xonali karta raqami va muddatini kiriting"); return; }

    var orderBtn = document.getElementById("ctOrder");
    orderBtn.disabled = true;
    orderBtn.textContent = "To'lov tekshirilmoqda...";

    setTimeout(function() {
      var subTotal = 0;
      var lines = cart.map(function(c, i) {
        subTotal += c.priceNum * c.qty;
        return (i + 1) + ". " + c.name + " x" + c.qty + " — " + fmtSum(c.priceNum * c.qty);
      }).join("\n");

      var cour = getSelectedCourier();
      var grandTotal = subTotal + cour.fee;
      var maskedCard = paySystem + " •••• " + rawCard.slice(-4);
      var txId = "TX-" + String(Date.now()).slice(-6);

      var receipt = [
        "✅ **AVTO-TO'LOV MUVAFFAQIYATLI O'TDI! (" + txId + ")**",
        "To'lov tizimi: **" + maskedCard + "** (Holati: To'landi)",
        "Jami yechilgan summa: **" + fmtSum(grandTotal) + "**",
        "Pochta xizmati: **" + cour.name + "**",
        "Manzil: **" + addr + "**",
        "Qabul qiluvchi: **" + uName + "** (" + uPhone + ")",
        "Buyurtma tarkibi:\n" + lines
      ].join("\n\n");

      cart = [];
      saveJSON(CART_KEY, cart);
      updateBadges();
      orderBtn.disabled = false;
      orderBtn.textContent = "Avto-to'lov va Buyurtma";
      cartModal.style.display = "none";

      setChatOpen(true);
      app.sysNotice(receipt);
      app.showToast("To'lov qabul qilindi!");
    }, 1000);
  });

  document.getElementById("adCancel").addEventListener("click", function() { addModal.style.display = "none"; });

  document.getElementById("adSave").addEventListener("click", function() {
    var brand = document.getElementById("adBrand").value;
    var name = (document.getElementById("adName").value || "").trim();
    var priceNum = parseInt(document.getElementById("adPrice").value, 10) || 0;
    var specs = (document.getElementById("adSpecs").value || "").trim();
    var perks = (document.getElementById("adPerks").value || "").trim();

    if (!name || priceNum <= 0) { app.showToast("Model nomi va narxini kiriting"); return; }

    items.unshift({
      id: "s_" + Date.now(),
      brand: brand,
      name: name,
      priceNum: priceNum,
      tone: "#183329",
      accent: "#38B87C",
      specs: specs || perks || "Yangi kafolatlangan smartfon",
      perks: perks || specs || "Sifatli va kafolatlangan mahsulot"
    });
    saveJSON(STORE_KEY, items);
    renderGrid(name);

    document.getElementById("adName").value = "";
    document.getElementById("adPrice").value = "";
    document.getElementById("adSpecs").value = "";
    document.getElementById("adPerks").value = "";
    addModal.style.display = "none";
    app.showToast("Yangi smartfon qo'shildi!");
  });

  updateBadges();
  renderGrid("");
})(window.YR);
      
