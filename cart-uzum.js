(function() {
  var STORE_KEY = "yr_pro_market_items_v10";
  var CART_KEY = "yr_pro_market_cart_v10";
  var FAV_KEY = "yr_pro_market_favs_v10";
  var IMG_CACHE_KEY = "yr_phone_imgs_cache_v2";

  var COURIERS = [
    { id: "bts", name: "BTS Express (O'zbekiston bo'ylab)", fee: 35000, eta: "1-2 kun" },
    { id: "emu", name: "EMU Express (Tezkor pochta)", fee: 30000, eta: "1-2 kun" },
    { id: "fargo", name: "Fargo Pochta (Eshikgacha)", fee: 40000, eta: "1-3 kun" },
    { id: "uzpost", name: "O'zbekiston Pochtasi (Tuman markazigacha)", fee: 20000, eta: "2-4 kun" }
  ];

  var GREEN = "#12B76A";
  var GREEN_DARK = "#0E9F5B";

  var st = document.createElement("style");
  st.textContent = [
    "#uzCartPage,#uzPayPage{display:none;position:fixed;inset:0;z-index:180;background:#F4F5F8;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}",
    "#uzCartPage.open,#uzPayPage.open{display:flex;animation:uzSlideIn .22s ease both}",
    "@keyframes uzSlideIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}",

    ".uz-hdr{background:#FFFFFF;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #EAECF0;flex-shrink:0}",
    ".uz-hdr-left{display:flex;align-items:center;gap:10px}",
    ".uz-back{width:34px;height:34px;border:none;border-radius:50%;background:#F2F4F7;color:#1F2026;font-size:18px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}",
    ".uz-chk{width:22px;height:22px;border-radius:6px;border:2px solid #D0D5DD;background:#FFF;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:all .15s}",
    ".uz-chk.on{background:" + GREEN + ";border-color:" + GREEN + ";color:#FFF}",
    ".uz-sel-txt{font-size:13.5px;font-weight:600;color:#1F2026}",
    ".uz-del-all{border:none;background:transparent;color:#6E737D;font-size:13px;font-weight:600;cursor:pointer}",

    ".uz-scroll{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 10px 24px;display:flex;flex-direction:column;gap:10px}",
    ".uz-card{background:#FFFFFF;border-radius:16px;padding:14px}",
    ".uz-sec-title{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:700;color:#1F2026;margin:0 0 12px}",
    ".uz-sec-title svg{color:" + GREEN + ";flex-shrink:0}",

    ".uz-item{padding:12px 0;border-top:1px solid #F0F1F4;display:flex;flex-direction:column;gap:10px}",
    ".uz-item:first-of-type{border-top:none;padding-top:0}",
    ".uz-item-top{display:flex;gap:12px;align-items:flex-start}",
    ".uz-img-wrap{position:relative;width:82px;height:94px;border-radius:12px;background:#F4F5F8;flex-shrink:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:6px;box-sizing:border-box}",
    ".uz-img-wrap img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}",
    ".uz-img-wrap .uz-chk{position:absolute;top:6px;left:6px;width:20px;height:20px;border-radius:5px}",

    ".uz-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}",
    ".uz-price{font-size:17px;font-weight:800;color:" + GREEN_DARK + "}",
    ".uz-name{font-size:13.5px;color:#344054;line-height:1.3}",
    ".uz-item-bot{display:flex;align-items:center;justify-content:space-between}",
    ".uz-actions{display:flex;align-items:center;gap:8px}",
    ".uz-ibtn{width:36px;height:34px;border:none;border-radius:10px;background:#F2F4F7;color:#475467;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}",
    ".uz-ibtn.fav.on{color:#E53935;background:#FEECEC}",

    ".uz-qty{display:flex;align-items:center;gap:12px;background:#F2F4F7;border-radius:10px;padding:3px 4px}",
    ".uz-qbtn{width:28px;height:28px;border:none;border-radius:8px;background:#FFFFFF;color:#1F2026;font-size:17px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 1px 2px rgba(0,0,0,.06)}",
    ".uz-qnum{font-size:14px;font-weight:700;color:#1F2026;min-width:14px;text-align:center}",

    ".uz-sum-h{font-size:17px;font-weight:700;color:#1F2026;margin:0 0 10px}",
    ".uz-sum-row{display:flex;align-items:center;justify-content:space-between;font-size:14px;color:#475467;padding:5px 0}",
    ".uz-sum-row.total{font-size:16px;font-weight:800;color:#1F2026;border-top:1px solid #F0F1F4;margin-top:6px;padding-top:10px}",
    ".uz-sum-row.total span:last-child{color:" + GREEN_DARK + "}",

    ".uz-foot{background:#FFFFFF;border-top:1px solid #EAECF0;padding:12px 14px 18px;display:flex;flex-direction:column;gap:10px;flex-shrink:0}",
    ".uz-foot-price{font-size:19px;font-weight:800;color:" + GREEN_DARK + "}",
    ".uz-cta{width:100%;height:48px;border:none;border-radius:12px;background:" + GREEN + ";color:#FFFFFF;font-size:15px;font-weight:700;cursor:pointer;transition:transform .12s,background .12s}",
    ".uz-cta:active{transform:scale(.98);background:" + GREEN_DARK + "}",
    ".uz-cta:disabled{background:#D0D5DD;color:#667085}",

    ".uz-empty{text-align:center;padding:42px 20px;color:#667085;font-size:14px}",
    ".uz-lbl{font-size:12px;font-weight:700;color:#475467;margin:8px 0 4px;display:block}",
    ".uz-inp,.uz-sel{width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid #D0D5DD;border-radius:10px;background:#FFFFFF;font-size:14px;color:#1F2026;outline:none;margin-bottom:6px}",
    ".uz-pay-tabs{display:flex;gap:8px;margin:6px 0 10px}",
    ".uz-pay-tab{flex:1;padding:10px;border:1.5px solid #D0D5DD;border-radius:10px;background:#FFF;font-size:12.5px;font-weight:700;color:#344054;cursor:pointer;text-align:center}",
    ".uz-pay-tab.on{border-color:" + GREEN + ";background:#ECFDF3;color:" + GREEN_DARK + "}",
    ".uz-row2{display:flex;gap:8px}"
  ].join("");
  document.head.appendChild(st);

  var cartPage = document.createElement("div");
  cartPage.id = "uzCartPage";
  cartPage.innerHTML = [
    '<div class="uz-hdr">',
    '  <div class="uz-hdr-left">',
    '    <button type="button" class="uz-back" id="uzCartClose" title="Yopish">&larr;</button>',
    '    <div class="uz-chk on" id="uzSelAll"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>',
    '    <span class="uz-sel-txt" id="uzSelTxt">0 tadan 0 ta tanlandi</span>',
    '  </div>',
    '  <button type="button" class="uz-del-all" id="uzDelAll">O\'chirish</button>',
    '</div>',
    '<div class="uz-scroll">',
    '  <div class="uz-card" id="uzItemsCard">',
    '    <h3 class="uz-sec-title">',
    '      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    '      <span>Savat</span>',
    '    </h3>',
    '    <div id="uzItemsList"></div>',
    '  </div>',
    '  <div class="uz-card" id="uzSummaryCard">',
    '    <h3 class="uz-sum-h">Buyurtmangiz</h3>',
    '    <div class="uz-sum-row"><span id="uzSumCount">0 tovar</span><span id="uzSumSub">0 so\'m</span></div>',
    '    <div class="uz-sum-row total"><span>Jami</span><span id="uzSumTotal">0 so\'m</span></div>',
    '  </div>',
    '</div>',
    '<div class="uz-foot">',
    '  <div class="uz-foot-price" id="uzFootPrice">0 so\'m</div>',
    '  <button type="button" class="uz-cta" id="uzGoPay">Rasmiylashtirish</button>',
    '</div>'
  ].join("");
  document.body.appendChild(cartPage);

  var courierOpts = COURIERS.map(function(c) {
    return '<option value="' + c.id + '">' + c.name + ' (+' + fmtSum(c.fee) + ' | ' + c.eta + ')</option>';
  }).join("");

  var payPage = document.createElement("div");
  payPage.id = "uzPayPage";
  payPage.innerHTML = [
    '<div class="uz-hdr">',
    '  <div class="uz-hdr-left">',
    '    <button type="button" class="uz-back" id="uzPayBack">&larr;</button>',
    '    <span class="uz-sel-txt" style="font-size:16px">Rasmiylashtirish va to\'lov</span>',
    '  </div>',
    '</div>',
    '<div class="uz-scroll">',
    '  <div class="uz-card">',
    '    <label class="uz-lbl">Yetkazib berish (Pochta xizmati)</label>',
    '    <select class="uz-sel" id="uzCourier">' + courierOpts + '</select>',
    '    <label class="uz-lbl">Manzil</label>',
    '    <input type="text" class="uz-inp" id="uzAddr" placeholder="Viloyat, tuman, ko\'cha / mo\'ljal">',
    '    <label class="uz-lbl">Qabul qiluvchi ismi</label>',
    '    <input type="text" class="uz-inp" id="uzName" placeholder="Ismingiz">',
    '    <label class="uz-lbl">Telefon raqam</label>',
    '    <input type="tel" class="uz-inp" id="uzPhone" placeholder="+998 90 123 45 67">',
    '  </div>',
    '  <div class="uz-card">',
    '    <h3 class="uz-sum-h">To\'lov turi</h3>',
    '    <div class="uz-pay-tabs">',
    '      <button type="button" class="uz-pay-tab on" id="uzTabHumo">HUMO (9860)</button>',
    '      <button type="button" class="uz-pay-tab" id="uzTabUzcard">UZCARD (8600)</button>',
    '    </div>',
    '    <input type="tel" class="uz-inp" id="uzCardNum" maxlength="19" placeholder="9860 •••• •••• ••••">',
    '    <div class="uz-row2">',
    '      <input type="tel" class="uz-inp" id="uzCardExp" maxlength="5" placeholder="OO/YY (08/28)">',
    '      <input type="tel" class="uz-inp" id="uzCardSms" maxlength="6" placeholder="SMS kod">',
    '    </div>',
    '  </div>',
    '  <div class="uz-card" id="uzPaySumBox"></div>',
    '</div>',
    '<div class="uz-foot">',
    '  <div class="uz-foot-price" id="uzPayFootTotal">0 so\'m</div>',
    '  <button type="button" class="uz-cta" id="uzPayConfirm">To\'lovni tasdiqlash</button>',
    '</div>'
  ].join("");
  document.body.appendChild(payPage);
  var selectedIds = {};
  var paySystem = "HUMO";

  function fmtSum(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  }

  function loadJSON(k, fb) {
    try {
      var d = JSON.parse(localStorage.getItem(k) || "null");
      if (d !== null) return d;
    } catch (e) {}
    return fb;
  }

  function saveJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function getCart() { return loadJSON(CART_KEY, []); }
  function getFavs() { return loadJSON(FAV_KEY, []); }

  function cleanModelKey(raw) {
    return String(raw || "")
      .replace(/\b\d+\s*\/\s*\d+\s*gb\b/gi, "")
      .replace(/\b(128|256|512)\s*gb\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getPhoneImg(name) {
    var cache = loadJSON(IMG_CACHE_KEY, {});
    var key = cleanModelKey(name);
    if (cache[key] && cache[key][0]) return cache[key][0];
    return "";
  }

  function syncBadges() {
    var cart = getCart();
    var totalQty = 0;
    cart.forEach(function(c) { totalQty += c.qty; });
    var b = document.getElementById("hCartBadge");
    if (b) {
      b.textContent = String(totalQty);
      b.classList.toggle("on", totalQty > 0);
    }
    var favs = getFavs();
    var fb = document.getElementById("hFavBadge");
    if (fb) {
      fb.textContent = String(favs.length);
      fb.classList.toggle("on", favs.length > 0);
    }
  }

  function renderCart() {
    var cart = getCart();
    var favs = getFavs();
    var listEl = document.getElementById("uzItemsList");
    var summaryCard = document.getElementById("uzSummaryCard");
    var goPayBtn = document.getElementById("uzGoPay");

    cart.forEach(function(c) {
      if (selectedIds[c.id] === undefined) selectedIds[c.id] = true;
    });

    var selCount = 0;
    var selQty = 0;
    var selTotal = 0;
    cart.forEach(function(c) {
      if (selectedIds[c.id]) {
        selCount++;
        selQty += c.qty;
        selTotal += c.priceNum * c.qty;
      }
    });

    document.getElementById("uzSelTxt").textContent = cart.length + " tadan " + selCount + " ta tanlandi";
    document.getElementById("uzSelAll").classList.toggle("on", cart.length > 0 && selCount === cart.length);

    if (!cart.length) {
      listEl.innerHTML = '<div class="uz-empty">Savat hozircha bo\'sh.<br>Vitrinadan <b>Xaridga</b> tugmasini bosing.</div>';
      summaryCard.style.display = "none";
      document.getElementById("uzFootPrice").textContent = "0 so'm";
      goPayBtn.disabled = true;
      return;
    }

    summaryCard.style.display = "block";
    listEl.innerHTML = "";

    cart.forEach(function(c, idx) {
      var isSel = !!selectedIds[c.id];
      var isFav = favs.indexOf(c.id) !== -1;
      var imgSrc = getPhoneImg(c.name);

      var row = document.createElement("div");
      row.className = "uz-item";
      row.innerHTML = [
        '<div class="uz-item-top">',
        '  <div class="uz-img-wrap">',
        '    <div class="uz-chk' + (isSel ? " on" : "") + '" data-act="sel"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>',
        (imgSrc ? '    <img src="' + imgSrc + '" alt="">' : '    <span style="font-size:28px">&#128241;</span>'),
        '  </div>',
        '  <div class="uz-info">',
        '    <div class="uz-price">' + fmtSum(c.priceNum * c.qty) + '</div>',
        '    <div class="uz-name">' + c.name + '</div>',
        '  </div>',
        '</div>',
        '<div class="uz-item-bot">',
        '  <div class="uz-actions">',
        '    <button type="button" class="uz-ibtn" data-act="del" title="O\'chirish"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>',
        '    <button type="button" class="uz-ibtn fav' + (isFav ? " on" : "") + '" data-act="fav" title="Sevimlilar">' + (isFav ? "&#9829;" : "&#9825;") + '</button>',
        '  </div>',
        '  <div class="uz-qty">',
        '    <button type="button" class="uz-qbtn" data-act="dec">−</button>',
        '    <span class="uz-qnum">' + c.qty + '</span>',
        '    <button type="button" class="uz-qbtn" data-act="inc">+</button>',
        '  </div>',
        '</div>'
      ].join("");

      row.querySelector('[data-act="sel"]').onclick = function() {
        selectedIds[c.id] = !selectedIds[c.id];
        renderCart();
      };
      row.querySelector('[data-act="del"]').onclick = function() {
        cart.splice(idx, 1);
        delete selectedIds[c.id];
        saveJSON(CART_KEY, cart);
        syncBadges();
        renderCart();
      };
      row.querySelector('[data-act="fav"]').onclick = function() {
        var f = getFavs();
        var fi = f.indexOf(c.id);
        if (fi !== -1) f.splice(fi, 1);
        else f.push(c.id);
        saveJSON(FAV_KEY, f);
        syncBadges();
        renderCart();
      };
      row.querySelector('[data-act="dec"]').onclick = function() {
        if (c.qty > 1) c.qty -= 1;
        else { cart.splice(idx, 1); delete selectedIds[c.id]; }
        saveJSON(CART_KEY, cart);
        syncBadges();
        renderCart();
      };
      row.querySelector('[data-act="inc"]').onclick = function() {
        c.qty += 1;
        saveJSON(CART_KEY, cart);
        syncBadges();
        renderCart();
      };

      listEl.appendChild(row);
    });

    document.getElementById("uzSumCount").textContent = selQty + " tovar";
    document.getElementById("uzSumSub").textContent = fmtSum(selTotal);
    document.getElementById("uzSumTotal").textContent = fmtSum(selTotal);
    document.getElementById("uzFootPrice").textContent = fmtSum(selTotal);
    goPayBtn.disabled = selQty === 0;
  }

  function getSelectedCourier() {
    var id = document.getElementById("uzCourier").value;
    for (var i = 0; i < COURIERS.length; i++) {
      if (COURIERS[i].id === id) return COURIERS[i];
    }
    return COURIERS[0];
  }

  function renderPaySummary() {
    var cart = getCart();
    var sub = 0;
    var qty = 0;
    cart.forEach(function(c) {
      if (selectedIds[c.id]) { sub += c.priceNum * c.qty; qty += c.qty; }
    });
    var cour = getSelectedCourier();
    var total = sub + cour.fee;

    document.getElementById("uzPaySumBox").innerHTML = [
      '<h3 class="uz-sum-h">Buyurtma hisobi</h3>',
      '<div class="uz-sum-row"><span>Tovarlar (' + qty + ' ta)</span><span>' + fmtSum(sub) + '</span></div>',
      '<div class="uz-sum-row"><span>Yetkazib berish (' + cour.name.split(" (")[0] + ')</span><span>' + fmtSum(cour.fee) + '</span></div>',
      '<div class="uz-sum-row total"><span>Jami to\'lov</span><span>' + fmtSum(total) + '</span></div>'
    ].join("");
    document.getElementById("uzPayFootTotal").textContent = fmtSum(total);
  }

  document.getElementById("uzCartClose").onclick = function() {
    cartPage.classList.remove("open");
  };

  document.getElementById("uzSelAll").onclick = function() {
    var cart = getCart();
    var allOn = cart.length > 0 && cart.every(function(c) { return !!selectedIds[c.id]; });
    cart.forEach(function(c) { selectedIds[c.id] = !allOn; });
    renderCart();
  };

  document.getElementById("uzDelAll").onclick = function() {
    var cart = getCart().filter(function(c) { return !selectedIds[c.id]; });
    selectedIds = {};
    saveJSON(CART_KEY, cart);
    syncBadges();
    renderCart();
  };

  document.getElementById("uzGoPay").onclick = function() {
    renderPaySummary();
    payPage.classList.add("open");
  };

  document.getElementById("uzPayBack").onclick = function() {
    payPage.classList.remove("open");
  };

  document.getElementById("uzCourier").onchange = renderPaySummary;

  var tabH = document.getElementById("uzTabHumo");
  var tabU = document.getElementById("uzTabUzcard");
  var cNum = document.getElementById("uzCardNum");
  var cExp = document.getElementById("uzCardExp");

  function setPay(sys) {
    paySystem = sys;
    tabH.classList.toggle("on", sys === "HUMO");
    tabU.classList.toggle("on", sys === "UZCARD");
    cNum.placeholder = sys === "HUMO" ? "9860 •••• •••• ••••" : "8600 •••• •••• ••••";
  }
  tabH.onclick = function() { setPay("HUMO"); };
  tabU.onclick = function() { setPay("UZCARD"); };

  cNum.addEventListener("input", function() {
    var d = cNum.value.replace(/\D/g, "").slice(0, 16);
    if (d.indexOf("9860") === 0) setPay("HUMO");
    else if (d.indexOf("8600") === 0 || d.indexOf("5614") === 0) setPay("UZCARD");
    cNum.value = d.replace(/(\d{4})(?=\d)/g, "$1 ");
  });

  cExp.addEventListener("input", function() {
    var d = cExp.value.replace(/\D/g, "").slice(0, 4);
    cExp.value = d.length > 2 ? (d.slice(0, 2) + "/" + d.slice(2)) : d;
  });

  document.getElementById("uzPayConfirm").onclick = function() {
    var addr = document.getElementById("uzAddr").value.trim();
    var uName = document.getElementById("uzName").value.trim() || "Mijoz";
    var uPhone = document.getElementById("uzPhone").value.trim();
    var rawCard = cNum.value.replace(/\D/g, "");
    var rawExp = cExp.value.trim();

    if (!addr || !uPhone) { alert("Manzil va telefon raqamingizni kiriting"); return; }
    if (rawCard.length < 16 || rawExp.length < 5) { alert("16 xonali karta raqami va muddatini kiriting"); return; }

    var btn = document.getElementById("uzPayConfirm");
    btn.disabled = true;
    btn.textContent = "To'lov tekshirilmoqda...";

    setTimeout(function() {
      var cart = getCart();
      var bought = cart.filter(function(c) { return !!selectedIds[c.id]; });
      var remain = cart.filter(function(c) { return !selectedIds[c.id]; });
      var sub = 0;
      bought.forEach(function(c) { sub += c.priceNum * c.qty; });
      var cour = getSelectedCourier();
      var total = sub + cour.fee;

      saveJSON(CART_KEY, remain);
      selectedIds = {};
      syncBadges();
      btn.disabled = false;
      btn.textContent = "To'lovni tasdiqlash";
      payPage.classList.remove("open");
      cartPage.classList.remove("open");

      if (window.YR && typeof window.YR.showToast === "function") {
        window.YR.showToast("Buyurtma qabul qilindi! (" + uName + ", " + fmtSum(total) + ")");
      } else {
        alert("Buyurtma qabul qilindi! Jami: " + fmtSum(total));
      }
      location.reload();
    }, 900);
  };

  // Eski savat tugmasini ushlab, yangi Uzum uslubidagi Savat oynasini ochish
  document.addEventListener("click", function(e) {
    var cartBtn = e.target.closest("#hCartBtn");
    if (cartBtn) {
      e.preventDefault();
      e.stopPropagation();
      renderCart();
      cartPage.classList.add("open");
    }
  }, true);
})();
