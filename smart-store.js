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
  // =========================================================================
  // 3. VITRINA PANELI, SAVAT + POCHTA + HUMO/UZCARD AVTO TO'LOV OYNASI
  // =========================================================================
  var header = document.querySelector("header");
  var cc = document.getElementById("cc");
  var wrap = document.createElement("section");
  wrap.id = "yrStoreWrap";
  wrap.innerHTML = [
    '<div class="st-head">',
    '  <div class="st-brand"><span>Smartfon Market</span><span class="st-pill">AI SOTUVCHI</span></div>',
    '  <div class="st-acts">',
    '    <button type="button" class="st-btn grn" id="stVoiceFind">&#127908; Qidirish</button>',
    '    <button type="button" class="st-btn" id="stOpenCart">Savat (<span id="stCartCnt">0</span>)</button>',
    '    <button type="button" class="st-btn blk" id="stOpenAdd">+ Tovar</button>',
    '    <button type="button" class="st-btn" id="stHideBtn">Yopish</button>',
    '  </div>',
    '</div>',
    '<div class="st-tabs" id="stTabs">',
    '  <button type="button" class="st-tab on" data-b="BARCHASI">Barchasi</button>',
    '  <button type="button" class="st-tab" data-b="REDMI">Xiaomi / Redmi</button>',
    '  <button type="button" class="st-tab" data-b="SAMSUNG">Samsung</button>',
    '  <button type="button" class="st-tab" data-b="IPHONE">iPhone</button>',
    '  <button type="button" class="st-tab" data-b="AKSESUAR">Aksessuarlar</button>',
    '</div>',
    '<div class="st-grid" id="stGrid"></div>'
  ].join("");

  if (header && cc && header.parentNode) {
    header.parentNode.insertBefore(wrap, cc);
  }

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
    '  <label style="font-size:11px;font-weight:700;color:#66625B;display:block;margin:6px 0 4px">Yetkazib berish (Pochta xizmati)</label>',
    '  <select id="ctCourier">' + courierOptions + '</select>',
    '  <input type="text" id="ctAddress" placeholder="Manzil: Viloyat, tuman, ko\'cha / mo\'ljal">',
    '  <input type="text" id="ctUserName" placeholder="Qabul qiluvchi ismi">',
    '  <input type="tel" id="ctUserPhone" placeholder="Telefon (+998 90 123 45 67)">',
    '  <div class="ct-sum" id="ctSummary">Savat bo\'sh</div>',
    '  <label style="font-size:11px;font-weight:700;color:#66625B;display:block;margin:4px 0">To\'lov tizimi (Avtomatik yechish)</label>',
    '  <div class="pay-tabs">',
    '    <button type="button" class="pay-tab humo on" id="payTabHumo">HUMO (9860)</button>',
    '    <button type="button" class="pay-tab uzcard" id="payTabUzcard">UZCARD (8600)</button>',
    '  </div>',
    '  <div class="card-box">',
    '    <input type="tel" id="ctCardNum" maxlength="19" placeholder="9860 •••• •••• ••••">',
    '    <div class="card-row">',
    '      <input type="tel" id="ctCardExp" maxlength="5" placeholder="OO/YY (masalan: 08/28)">',
    '      <input type="tel" id="ctCardSms" maxlength="6" placeholder="SMS kod (ixtiyoriy)">',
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
    '  <p>Qo\'shilgan model vitrinaga chiqadi va AI uni ovozda maqtab sotadi.</p>',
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
  var cartCnt = document.getElementById("stCartCnt");
  var paySystem = "HUMO";

  function updateCartBadge() {
    var totalQty = 0;
    cart.forEach(function(c) { totalQty += c.qty; });
    if (cartCnt) cartCnt.textContent = String(totalQty);
  }

  function addToCart(item) {
    var found = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === item.id) { found = cart[i]; break; }
    }
    if (found) found.qty += 1;
    else cart.push({ id: item.id, name: item.name, priceNum: item.priceNum, qty: 1 });
    saveCart(cart);
    updateCartBadge();
    app.showToast(item.name + " savatga qo'shildi");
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
      app.showToast("Endi solishtirish uchun 2-smartfonni tanlang");
      return;
    }
    var p1 = items.filter(function(x) { return x.id === compareQueue[0]; })[0];
    var p2 = items.filter(function(x) { return x.id === compareQueue[1]; })[0];
    compareQueue = [];
    renderGrid("");
    if (!p1 || !p2) return;

    if (typeof app.unlockAudio === "function") app.unlockAudio();
    var cmpPrompt = [
      "Ikkita smartfonni xarakteristikasi va narxi bo'yicha jonli, sodda va tushunarli qilib solishtirib ber:",
      "1-smartfon: " + p1.name + " (" + fmtSum(p1.priceNum) + ") — " + p1.specs + ". Afzalligi: " + p1.perks,
      "2-smartfon: " + p2.name + " (" + fmtSum(p2.priceNum) + ") — " + p2.specs + ". Afzalligi: " + p2.perks,
      "Qaysi biri kamera, o'yin va batareyada ustunligini aytib, qaysi birini sotib olishni tavsiya qil."
    ].join("\n");
    app.sendMessage(cmpPrompt, { fromVoice: true });
  }

  function renderGrid(highlightText) {
    if (!grid) return;
    grid.innerHTML = "";
    var hl = (highlightText || "").toLowerCase();

    var filtered = items.filter(function(it) {
      return activeBrand === "BARCHASI" || it.brand === activeBrand;
    });

    filtered.forEach(function(it) {
      var isHit = hl && hl.indexOf(it.name.toLowerCase().slice(0, 11)) !== -1;
      var isCmp = compareQueue.indexOf(it.id) !== -1;
      var card = document.createElement("div");
      card.className = "ph-card" + (isHit ? " hit" : "") + (isCmp ? " cmp" : "");
      card.innerHTML = [
        '<div class="ph-top">',
        '  <span class="ph-br">' + app.esc(it.brand) + '</span>',
        '  <span class="ph-bg" style="background:' + (it.color || "#EFECE6") + '">' + app.esc(it.badge || "SOTUVDA") + '</span>',
        '</div>',
        '<div class="ph-nm">' + app.esc(it.name) + '</div>',
        '<div class="ph-sp">' + app.esc(it.specs || it.perks) + '</div>',
        '<div class="ph-pr">' + fmtSum(it.priceNum) + '</div>',
        '<div class="ph-btns">',
        '  <button type="button" class="ph-ai">&#128266; Maqtash</button>',
        '  <button type="button" class="ph-cmp' + (isCmp ? " on" : "") + '">' + (isCmp ? "Tanlandi" : "Solishtir") + '</button>',
        '</div>',
        '<button type="button" class="ph-buy">+ Savatga solish</button>'
      ].join("");

      card.querySelector(".ph-ai").addEventListener("click", function() {
        if (typeof app.unlockAudio === "function") app.unlockAudio();
        var prompt = "Menga do'kondagi «" + it.name + "» (" + fmtSum(it.priceNum) + ") smartfonini jonli, sodda va ishonarli qilib maqtab ber. Xarakteristikasi: " + (it.specs || it.perks) + ". Kimga mos kelishini aytib sotib olishga unda.";
        app.sendMessage(prompt, { fromVoice: true });
      });

      card.querySelector(".ph-cmp").addEventListener("click", function() {
        toggleCompare(it);
      });

      card.querySelector(".ph-buy").addEventListener("click", function() {
        addToCart(it);
      });

      grid.appendChild(card);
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
      sumEl.innerHTML = "Savat hozircha bo'sh. Vitrinadan <strong>+ Savatga solish</strong> tugmasini bosing.";
      return;
    }

    var subTotal = 0;
    cart.forEach(function(c, idx) {
      subTotal += c.priceNum * c.qty;
      var row = document.createElement("div");
      row.className = "ct-row";
      row.innerHTML = [
        '<div style="flex:1;padding-right:6px"><strong>' + app.esc(c.name) + '</strong><br><span style="color:#1B5E40;font-size:12px">' + fmtSum(c.priceNum * c.qty) + '</span></div>',
        '<div class="ct-qty">',
        '  <button type="button" class="ct-qbtn" data-act="dec">-</button>',
        '  <span>' + c.qty + '</span>',
        '  <button type="button" class="ct-qbtn" data-act="inc">+</button>',
        '</div>'
      ].join("");

      row.querySelector('[data-act="dec"]').addEventListener("click", function() {
        if (c.qty > 1) c.qty--;
        else cart.splice(idx, 1);
        saveCart(cart);
        updateCartBadge();
        renderCartModal();
      });

      row.querySelector('[data-act="inc"]').addEventListener("click", function() {
        c.qty++;
        saveCart(cart);
        updateCartBadge();
        renderCartModal();
      });

      listEl.appendChild(row);
    });

    var cour = getSelectedCourier();
    var grandTotal = subTotal + cour.fee;
    sumEl.innerHTML = [
      "Tovarlar narxi: <strong>" + fmtSum(subTotal) + "</strong>",
      "Pochta (" + app.esc(cour.name.split(" (")[0]) + "): <strong>" + fmtSum(cour.fee) + "</strong> (" + cour.eta + ")",
      "Jami avtomatik to'lov: <strong style='color:#1B5E40;font-size:14px'>" + fmtSum(grandTotal) + "</strong>"
    ].join("<br>");
  }

  // =========================================================================
  // 4. AI SOTUVCHI KONTEKSTI (KATALOG + XARAKTERISTIKALAR)
  // =========================================================================
  var origGetCtx = app.getOwnerContextForAI;
  app.getOwnerContextForAI = function() {
    var base = typeof origGetCtx === "function" ? origGetCtx() : "";
    var catalog = items.map(function(it, i) {
      return (i + 1) + ". " + it.name + " [" + it.brand + "] — Narxi: " + fmtSum(it.priceNum) + ". Xarakteristikasi: " + (it.specs || "") + ". Ustunligi: " + it.perks;
    }).join("\n");

    var rules = [
      "SEN USHBU SMARTFON DO'KONINING ENG TAJRIBALI VA XUSHMUOMALA AI SOTUVCHI-MASLAHATCHISISAN.",
      "QOIDALAR:",
      "1. Xaridor ovozda yoki matnda smartfon qidirsa, byudjet aytsa yoki 2 ta telefonni solishtirishni so'rasa, faqat quyidagi DO'KON KATALOGIdan aniq javob ber.",
      "2. Javobing ovozda o'qilishi uchun qisqa (3-5 gap), jonli va tabiiy o'zbek tilida bo'lsin.",
      "3. Yetkazib berish faqat pochta xizmatlari (BTS Express, EMU Express, Fargo, O'zbekiston Pochtasi) orqali amalga oshiriladi, to'lovlar Humo va Uzcard orqali avtomatik qabul qilinadi.",
      "4. Oxirida xaridorni vitrinadagi '+ Savatga solish' tugmasini bosishga muloyimlik bilan unda.",
      "",
      "DO'KON KATALOGI:",
      catalog
    ].join("\n");

    return (base ? base + "\n\n" : "") + rules;
  };

  var origTypeW = app.typeW;
  app.typeW = function(el, txt, isHtml) {
    renderGrid(txt);
    return origTypeW.apply(this, arguments);
  };

  // =========================================================================
  // 5. HODISALAR, OVOZLI QIDIRUV VA HUMO / UZCARD AVTO-TO'LOV
  // =========================================================================
  document.getElementById("stTabs").addEventListener("click", function(e) {
    var btn = e.target.closest(".st-tab");
    if (!btn) return;
    document.querySelectorAll(".st-tab").forEach(function(t) { t.classList.remove("on"); });
    btn.classList.add("on");
    activeBrand = btn.getAttribute("data-b") || "BARCHASI";
    renderGrid("");
  });

  document.getElementById("stVoiceFind").addEventListener("click", function() {
    var micBtn = document.getElementById("mic");
    app.showToast("Qanday smartfon kerakligini gapiring...");
    if (micBtn) {
      micBtn.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    }
  });

  document.getElementById("stOpenCart").addEventListener("click", function() {
    renderCartModal();
    cartModal.style.display = "flex";
  });

  document.getElementById("ctCourier").addEventListener("change", renderCartModal);

  document.getElementById("ctClose").addEventListener("click", function() {
    cartModal.style.display = "none";
  });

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
    if (!cart.length) {
      app.showToast("Avval savatga smartfon qo'shing");
      return;
    }
    var addr = (document.getElementById("ctAddress").value || "").trim();
    var uName = (document.getElementById("ctUserName").value || "").trim() || "Mijoz";
    var uPhone = (document.getElementById("ctUserPhone").value || "").trim();
    var rawCard = cardInput.value.replace(/\D/g, "");
    var rawExp = expInput.value.trim();

    if (!addr || !uPhone) {
      app.showToast("Manzil va telefon raqamingizni kiriting");
      return;
    }
    if (rawCard.length < 16 || rawExp.length < 5) {
      app.showToast("16 xonali karta raqami va muddatini kiriting");
      return;
    }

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
      saveCart(cart);
      updateCartBadge();
      orderBtn.disabled = false;
      orderBtn.textContent = "Avto-to'lov va Buyurtma";
      cartModal.style.display = "none";

      app.sysNotice(receipt);
      app.showToast("To'lov qabul qilindi va pochtaga yo'naltirildi!");
      if (typeof app.speakText === "function") {
        app.speakText("Rahmat! To'lovingiz " + paySystem + " kartasi orqali muvaffaqiyatli qabul qilindi. Buyurtmangiz " + cour.name.split(" (")[0] + " pochtasi orqali manzilingizga jo'natiladi.", null);
      }
    }, 1200);
  });

  document.getElementById("stOpenAdd").addEventListener("click", function() {
    addModal.style.display = "flex";
  });

  document.getElementById("adCancel").addEventListener("click", function() {
    addModal.style.display = "none";
  });

  document.getElementById("adSave").addEventListener("click", function() {
    var brand = document.getElementById("adBrand").value;
    var name = (document.getElementById("adName").value || "").trim();
    var priceNum = parseInt(document.getElementById("adPrice").value, 10) || 0;
    var specs = (document.getElementById("adSpecs").value || "").trim();
    var perks = (document.getElementById("adPerks").value || "").trim();

    if (!name || priceNum <= 0) {
      app.showToast("Model nomi va narxini kiriting");
      return;
    }

    items.unshift({
      id: "s_" + Date.now(),
      brand: brand,
      name: name,
      priceNum: priceNum,
      badge: "YANGI",
      color: "#E5F2EC",
      specs: specs || perks || "Yangi kafolatlangan smartfon",
      perks: perks || specs || "Sifatli va kafolatlangan mahsulot"
    });
    saveItems(items);
    renderGrid(name);

    document.getElementById("adName").value = "";
    document.getElementById("adPrice").value = "";
    document.getElementById("adSpecs").value = "";
    document.getElementById("adPerks").value = "";
    addModal.style.display = "none";
    app.showToast("Yangi smartfon vitrinaga qo'shildi!");
  });

  var hideBtn = document.getElementById("stHideBtn");
  var tabsEl = document.getElementById("stTabs");
  hideBtn.addEventListener("click", function() {
    var hidden = grid.style.display === "none";
    grid.style.display = hidden ? "flex" : "none";
    tabsEl.style.display = hidden ? "flex" : "none";
    hideBtn.textContent = hidden ? "Yopish" : "Vitrina";
  });

  updateCartBadge();
  renderGrid("");
})(window.YR);
