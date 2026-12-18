(function() {
  var STORE_KEY = "yr_pro_market_items_v10";
  var CART_KEY = "yr_pro_market_cart_v10";
  var FAV_KEY = "yr_pro_market_favs_v10";
  var IMG_CACHE_KEY = "yr_phone_imgs_cache_v2";

  var GREEN = "#12B76A";
  var GREEN_DARK = "#0E9F5B";

  var st = document.createElement("style");
  st.textContent = [
    "#favPage{display:none;position:fixed;inset:0;z-index:182;background:#F4F5F8;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}",
    "#favPage.open{display:flex;animation:favIn .22s ease both}",
    "@keyframes favIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}",

    ".fv-hdr{background:#FFFFFF;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #EAECF0;flex-shrink:0}",
    ".fv-back{width:36px;height:36px;border:none;border-radius:12px;background:#F2F4F7;color:#1F2026;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}",
    ".fv-back::after{content:'';width:9px;height:9px;border-left:2.3px solid #1F2026;border-bottom:2.3px solid #1F2026;transform:rotate(45deg);margin-left:3px}",
    ".fv-title{font-size:17px;font-weight:700;color:#1F2026}",
    ".fv-clr{width:36px;height:36px;border:none;background:transparent;color:#98A2B3;font-size:12px;font-weight:600;cursor:pointer}",

    ".fv-body{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 10px 28px}",
    ".fv-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}",
    ".fv-card{background:#FFFFFF;border-radius:16px;padding:8px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 10px rgba(16,24,40,.04)}",

    ".fv-img-box{position:relative;height:148px;border-radius:12px;background:#F4F5F8;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:8px;cursor:pointer}",
    ".fv-img-box img{width:100%;height:100%;object-fit:contain;mix-blend-mode:multiply}",
    ".fv-heart{position:absolute;top:7px;right:7px;width:28px;height:28px;border:none;border-radius:50%;background:rgba(255,255,255,.92);color:#E53935;font-size:16px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.08)}",

    ".fv-price{font-size:15.5px;font-weight:800;color:" + GREEN_DARK + ";line-height:1.15}",
    ".fv-name{font-size:13px;font-weight:600;color:#1F2026;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:32px}",
    ".fv-spec{font-size:11px;color:#667085;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:28px}",

    ".fv-actions{display:flex;align-items:center;gap:6px;margin-top:2px}",
    ".fv-buy{flex:1;height:36px;border:none;border-radius:10px;background:" + GREEN + ";color:#FFFFFF;font-size:13px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .12s,background .12s}",
    ".fv-buy:active{transform:scale(.96);background:" + GREEN_DARK + "}",

    /* Pastida kichkina Gemini belgisi — ohista qalqib turadigan animatsiya */
    "@keyframes fvGemFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3.5px) scale(1.07)}}",
    ".fv-gem{width:36px;height:36px;border:none;border-radius:10px;background:#ECFDF3;color:" + GREEN_DARK + ";display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;animation:fvGemFloat 2.6s ease-in-out infinite;box-shadow:0 2px 8px rgba(18,183,106,.18)}",
    ".fv-gem:active{animation:none;transform:scale(.9)}",

    ".fv-empty{text-align:center;padding:56px 20px;color:#667085;font-size:14px;line-height:1.5}"
  ].join("");
  document.head.appendChild(st);

  var page = document.createElement("div");
  page.id = "favPage";
  page.innerHTML = [
    '<div class="fv-hdr">',
    '  <button type="button" class="fv-back" id="fvBackBtn" title="Orqaga"></button>',
    '  <span class="fv-title">Istaklarim</span>',
    '  <button type="button" class="fv-clr" id="fvSpacer"></button>',
    '</div>',
    '<div class="fv-body" id="fvBody"></div>'
  ].join("");
  document.body.appendChild(page);

  var bodyEl = document.getElementById("fvBody");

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
    var cart = loadJSON(CART_KEY, []);
    var favs = loadJSON(FAV_KEY, []);
    var qty = 0;
    cart.forEach(function(c) { qty += (Number(c.qty) || 0); });
    var cb = document.getElementById("hCartBadge");
    if (cb) { cb.textContent = String(qty); cb.classList.toggle("on", qty > 0); }
    var fb = document.getElementById("hFavBadge");
    if (fb) { fb.textContent = String(favs.length); fb.classList.toggle("on", favs.length > 0); }
  }

  function showToast(msg) {
    if (window.YR && typeof window.YR.showToast === "function") {
      window.YR.showToast(msg);
    }
  }

  function openGeminiForItem(it) {
    page.classList.remove("open");
    var drawer = document.getElementById("yrCornerChatDrawer");
    if (drawer) drawer.classList.add("open");

    var prompt = [
      "Menga ushbu mahsulot haqida qisqa, tushunarli va foydali ma'lumot ber:",
      "Nomi: " + it.name,
      "Narxi: " + fmtSum(it.priceNum),
      (it.specs ? "Xarakteristika: " + it.specs : ""),
      (it.perks ? "Afzalliklari: " + it.perks : ""),
      "Kimlar uchun mosligini ham aytib ber."
    ].filter(Boolean).join("\n");

    if (window.YR && typeof window.YR.unlockAudio === "function") window.YR.unlockAudio();
    if (window.YR && typeof window.YR.sendMessage === "function") {
      window.YR.sendMessage(prompt, { fromVoice: true });
    }
  }

  function renderFavs() {
    var favs = loadJSON(FAV_KEY, []);
    var items = loadJSON(STORE_KEY, []);

    var list = items.filter(function(it) {
      return favs.indexOf(it.id) !== -1 || favs.indexOf((it.name || "").trim().toLowerCase()) !== -1;
    });

    if (!list.length) {
      bodyEl.innerHTML = '<div class="fv-empty">Hozircha istaklar ro\'yxati bo\'sh.<br>Yoqqan smartfondagi yurakcha (&#9825;) belgisini bosing.</div>';
      return;
    }

    var grid = document.createElement("div");
    grid.className = "fv-grid";

    list.forEach(function(it, idx) {
      var imgSrc = getPhoneImg(it.name);
      var card = document.createElement("div");
      card.className = "fv-card";
      var delay = (idx * 0.35).toFixed(2) + "s";

      card.innerHTML = [
        '<div class="fv-img-box">',
        (imgSrc ? '  <img src="' + imgSrc + '" alt="">' : '  <span style="font-size:38px">&#128241;</span>'),
        '  <button type="button" class="fv-heart" title="O\'chirish">&#9829;</button>',
        '</div>',
        '<div class="fv-price">' + fmtSum(it.priceNum) + '</div>',
        '<div class="fv-name">' + (it.name || "") + '</div>',
        '<div class="fv-spec">' + (it.perks || it.specs || "Yangi kafolatlangan smartfon") + '</div>',
        '<div class="fv-actions">',
        '  <button type="button" class="fv-buy">Xaridga</button>',
        '  <button type="button" class="fv-gem" style="animation-delay:' + delay + '" title="Gemini dan so\'rash">',
        '    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z"/></svg>',
        '  </button>',
        '</div>'
      ].join("");

      card.querySelector(".fv-heart").onclick = function(e) {
        e.stopPropagation();
        var cur = loadJSON(FAV_KEY, []);
        var low = (it.name || "").trim().toLowerCase();
        cur = cur.filter(function(x) { return x !== it.id && x !== low; });
        saveJSON(FAV_KEY, cur);
        syncBadges();
        renderFavs();
      };

      card.querySelector(".fv-buy").onclick = function() {
        var cart = loadJSON(CART_KEY, []);
        var found = null;
        for (var i = 0; i < cart.length; i++) {
          if (cart[i].id === it.id) { found = cart[i]; break; }
        }
        if (found) found.qty += 1;
        else cart.push({ id: it.id, name: it.name, priceNum: it.priceNum, qty: 1 });
        saveJSON(CART_KEY, cart);
        syncBadges();
        if (navigator.vibrate) navigator.vibrate([16, 28, 20]);
        showToast("Tovar savatga qo'shildi");
      };

      card.querySelector(".fv-gem").onclick = function() {
        openGeminiForItem(it);
      };

      grid.appendChild(card);
    });

    bodyEl.innerHTML = "";
    bodyEl.appendChild(grid);
  }

  document.getElementById("fvBackBtn").onclick = function() {
    page.classList.remove("open");
  };

  window.addEventListener("popstate", function() {
    if (page.classList.contains("open")) {
      page.classList.remove("open");
    }
  });

  // Tepadagi yurakcha tugmasini ushlab, "Istaklarim" oynasini ochish
  document.addEventListener("click", function(e) {
    var favBtn = e.target.closest("#hFavBtn");
    if (favBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      renderFavs();
      page.classList.add("open");
      try { history.pushState({ yrOverlay: "favs" }, ""); } catch (err) {}
    }
  }, true);
})();
      
