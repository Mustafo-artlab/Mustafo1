(function() {
  var CART_KEY = "yr_pro_market_cart_v10";
  var FAV_KEY = "yr_pro_market_favs_v10";
  var STORE_KEY = "yr_pro_market_items_v10";
  var compareQueue = [];

  var st = document.createElement("style");
  st.textContent = [
    "#detAddCart{background:#12B76A!important;color:#FFFFFF!important;border:none!important}",
    "#detAddCart:active{background:#0E9F5B!important}",
    "#detPrice{color:#0E9F5B!important}",

    /* Har bir harf yozganda kartochkalar milt etmasligi uchun qayta animatsiyani o'chirish */
    ".ph-wrap{animation:none!important;opacity:1!important;transform:none!important}",

    "#uzCartClose,#uzPayBack{width:38px!important;height:38px!important;border-radius:12px!important;background:#F2F4F7!important;color:#1F2026!important;border:1px solid #E4E7EC!important;font-size:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;transition:transform .12s,background .12s!important}",
    "#uzCartClose::after,#uzPayBack::after{content:'';width:10px;height:10px;border-left:2.4px solid #1F2026;border-bottom:2.4px solid #1F2026;transform:rotate(45deg);margin-left:4px}",
    "#uzCartClose:active,#uzPayBack:active{transform:scale(.9);background:#E4E7EC!important}",

    "@keyframes yrHeartSlam{",
    "  0%{transform:translateY(0) scale(1) rotate(0deg)}",
    "  24%{transform:translateY(-8px) scale(1.16) rotate(-2deg)}",
    "  44%{transform:translateY(-6px) scale(1.1) rotate(2deg)}",
    "  60%{transform:translateY(2px) scale(.92) rotate(0deg)}",
    "  74%{transform:translateY(-2px) scale(1.04) rotate(-1deg)}",
    "  100%{transform:translateY(0) scale(1) rotate(0deg)}",
    "}",
    ".yr-heart-slam{animation:yrHeartSlam .42s cubic-bezier(.2,.85,.3,1)!important;transform-origin:center center!important}",

    ".yr-uz-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,16px) scale(.94);opacity:0;pointer-events:none;z-index:9998;display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:16px;background:rgba(28,30,34,.95);color:#FFF;font-size:13.5px;font-weight:600;box-shadow:0 12px 30px rgba(0,0,0,.28);transition:all .24s cubic-bezier(.2,.8,.2,1);white-space:nowrap}",
    ".yr-uz-toast.show{opacity:1;transform:translate(-50%,0) scale(1)}",
    ".yr-uz-chk{width:24px;height:24px;border-radius:50%;background:#12B76A;color:#FFF;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}"
  ].join("");
  document.head.appendChild(st);

  var toastTimer = null;
  function showAddedToast(msg) {
    var el = document.getElementById("yrUzToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "yrUzToast";
      el.className = "yr-uz-toast";
      el.innerHTML = '<span class="yr-uz-chk"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span><span id="yrUzToastTxt">Tovar savatga qo\'shildi</span>';
      document.body.appendChild(el);
    }
    var txtEl = document.getElementById("yrUzToastTxt");
    if (txtEl) txtEl.textContent = msg || "Tovar savatga qo'shildi";
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function() { el.classList.remove("show"); }, 1800);
  }

  function fmtSum(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  }

  function slam(el) {
    if (!el) return;
    el.classList.remove("yr-heart-slam");
    void el.offsetWidth;
    el.classList.add("yr-heart-slam");
  }

  function hideOldTools() {
    var btns = document.querySelectorAll(".yr-modal button, #detImgBox button");
    btns.forEach(function(b) {
      var t = (b.textContent || "").toLowerCase();
      if (t.indexOf("rasmiy qidiruv") !== -1 || t.indexOf("rasm havolasi") !== -1) {
        var row = b.parentElement;
        if (row && row.id !== "detImgBox" && !row.classList.contains("mc")) row.style.display = "none";
        else b.style.display = "none";
      }
    });
  }

  function fixBadges(popType) {
    var cart = [];
    var favs = [];
    try { cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]") || []; } catch (e) {}
    try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]") || []; } catch (e) {}

    var cartQty = 0;
    for (var i = 0; i < cart.length; i++) cartQty += (Number(cart[i].qty) || 0);

    var cartBadge = document.getElementById("hCartBadge");
    if (cartBadge) {
      cartBadge.textContent = cartQty > 0 ? String(cartQty) : "0";
      cartBadge.classList.toggle("on", cartQty > 0);
    }
    var favBadge = document.getElementById("hFavBadge");
    if (favBadge) {
      favBadge.textContent = favs.length > 0 ? String(favs.length) : "0";
      favBadge.classList.toggle("on", favs.length > 0);
    }

    if (popType === "fav") slam(document.getElementById("hFavBtn"));
    if (popType === "cart") slam(document.getElementById("hCartBtn"));
  }

  function getItemObj(card) {
    var nmEl = card ? card.querySelector(".ph-nm") : null;
    var name = nmEl ? (nmEl.textContent || "").trim() : "";
    if (!name) return null;
    var items = [];
    try { items = JSON.parse(localStorage.getItem(STORE_KEY) || "[]") || []; } catch (e) {}
    var low = name.toLowerCase();
    for (var i = 0; i < items.length; i++) {
      if ((items[i].name || "").trim().toLowerCase() === low) return items[i];
    }
    var prEl = card.querySelector(".ph-pr");
    var pr = prEl ? (parseInt(prEl.textContent.replace(/\D/g, ""), 10) || 0) : 0;
    return { id: low, name: name, priceNum: pr, specs: "", perks: "" };
  }

  function setCardActionHtml(card, qty) {
    var oldBuy = card.querySelector(".ph-buy");
    var oldBox = card.querySelector(".ph-qty-box");
    var html = qty > 0
      ? '<div class="ph-qty-box"><button type="button" class="ph-qbtn" data-q="dec">−</button><span class="ph-qnum">' + qty + '</span><button type="button" class="ph-qbtn" data-q="inc">+</button></div>'
      : '<button type="button" class="ph-buy">Xaridga</button>';
    var target = oldBuy || oldBox;
    if (target) {
      var temp = document.createElement("div");
      temp.innerHTML = html;
      var node = temp.firstChild;
      target.parentNode.replaceChild(node, target);
      return node;
    }
    return null;
  }

  function openChatAndCompare(p1, p2) {
    var drawer = document.getElementById("yrCornerChatDrawer");
    if (drawer) {
      drawer.classList.add("open");
      var cc = document.getElementById("cc");
      if (cc) setTimeout(function() { cc.scrollTop = cc.scrollHeight; }, 60);
    }

    var cmpPrompt = [
      "Ikkita smartfonni xarakteristikasi va narxi bo'yicha qisqa, aniq va tushunarli solishtirib ber:",
      "1) " + p1.name + " (" + fmtSum(p1.priceNum) + "): " + (p1.specs || "") + (p1.perks ? ". Afzallik: " + p1.perks : ""),
      "2) " + p2.name + " (" + fmtSum(p2.priceNum) + "): " + (p2.specs || "") + (p2.perks ? ". Afzallik: " + p2.perks : ""),
      "Qaysi biri qaysi foydalanuvchiga mosligini aytib yakunla."
    ].join("\n");

    var app = window.YR;
    if (app && typeof app.unlockAudio === "function") app.unlockAudio();
    if (app && typeof app.sendMessage === "function") {
      app.sendMessage(cmpPrompt, { fromVoice: true });
    } else {
      var inp = document.getElementById("inp");
      if (inp) inp.value = cmpPrompt;
    }
  }

  function pushBackState(name) {
    try {
      if (!history.state || history.state.yrOverlay !== name) history.pushState({ yrOverlay: name }, "");
    } catch (e) {}
  }

  window.addEventListener("popstate", function() {
    var payPage = document.getElementById("uzPayPage");
    var cartPage = document.getElementById("uzCartPage");
    if (payPage && payPage.classList.contains("open")) { payPage.classList.remove("open"); return; }
    if (cartPage && cartPage.classList.contains("open")) { cartPage.classList.remove("open"); fixBadges(); }
  });

  document.addEventListener("click", function(e) {
    // 1) Yurakcha — milt etmasdan slam animatsiya
    var favBtn = e.target.closest(".ph-fav");
    if (favBtn) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if (navigator.vibrate) navigator.vibrate([18, 35, 32]);
      var card = favBtn.closest(".ph-card");
      var obj = getItemObj(card);
      var id = obj ? obj.id : null;
      var favs = [];
      try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]") || []; } catch (err) {}
      var isOn = favBtn.classList.contains("on");
      if (isOn) {
        favBtn.classList.remove("on"); favBtn.innerHTML = "&#9825;";
        if (id) favs = favs.filter(function(x) { return x !== id; });
      } else {
        favBtn.classList.add("on"); favBtn.innerHTML = "&#9829;";
        if (id && favs.indexOf(id) === -1) favs.push(id);
      }
      try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (err) {}
      slam(favBtn);
      fixBadges(!isOn ? "fav" : "");
      return;
    }

    // 2) Xaridga — milt etmasdan slam + vibratsiya + "- 1 +" ga aylanish
    var buyBtn = e.target.closest(".ph-buy");
    if (buyBtn) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if (navigator.vibrate) navigator.vibrate([18, 35, 32]);
      var cardB = buyBtn.closest(".ph-card");
      var item = getItemObj(cardB);
      if (item) {
        var cart = [];
        try { cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]") || []; } catch (err) {}
        var found = null;
        for (var i = 0; i < cart.length; i++) if (cart[i].id === item.id) { found = cart[i]; break; }
        if (found) found.qty += 1;
        else cart.push({ id: item.id, name: item.name, priceNum: item.priceNum, qty: 1 });
        try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (err) {}
        var newBox = setCardActionHtml(cardB, found ? found.qty : 1);
        slam(newBox || cardB);
        fixBadges("cart");
        showAddedToast("Tovar savatga qo'shildi");
      }
      return;
    }

    // 3) - va + tugmalari — milt etmasdan faqat o'sha kartochka sonini o'zgartirish
    var qBtn = e.target.closest(".ph-qbtn");
    if (qBtn) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      var act = qBtn.getAttribute("data-q");
      var cardQ = qBtn.closest(".ph-card");
      var itemQ = getItemObj(cardQ);
      if (itemQ) {
        var cartQ = [];
        try { cartQ = JSON.parse(localStorage.getItem(CART_KEY) || "[]") || []; } catch (err) {}
        var newQty = 0;
        for (var j = 0; j < cartQ.length; j++) {
          if (cartQ[j].id === itemQ.id) {
            if (act === "inc") { cartQ[j].qty += 1; newQty = cartQ[j].qty; }
            else {
              if (cartQ[j].qty > 1) { cartQ[j].qty -= 1; newQty = cartQ[j].qty; }
              else { cartQ.splice(j, 1); newQty = 0; }
            }
            break;
          }
        }
        try { localStorage.setItem(CART_KEY, JSON.stringify(cartQ)); } catch (err) {}
        var el = setCardActionHtml(cardQ, newQty);
        if (navigator.vibrate) navigator.vibrate(14);
        slam(el);
        fixBadges(act === "inc" ? "cart" : "");
      }
      return;
    }

    // 4) Solishtir — milt etmasdan 2 ta tanlanganda AI chatni ochib solishtirish
    var cmpBtn = e.target.closest(".ph-cmp");
    if (cmpBtn) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      var cardC = cmpBtn.closest(".ph-card");
      var itemC = getItemObj(cardC);
      if (!itemC) return;

      var existingIdx = -1;
      for (var k = 0; k < compareQueue.length; k++) {
        if (compareQueue[k].item.id === itemC.id) { existingIdx = k; break; }
      }

      if (existingIdx !== -1) {
        compareQueue.splice(existingIdx, 1);
        cmpBtn.classList.remove("on");
        cardC.classList.remove("cmp");
        cmpBtn.textContent = "Solishtir";
        slam(cmpBtn);
        return;
      }

      compareQueue.push({ item: itemC, btn: cmpBtn, card: cardC });
      cmpBtn.classList.add("on");
      cardC.classList.add("cmp");
      cmpBtn.textContent = "Tanlandi";
      if (navigator.vibrate) navigator.vibrate(14);
      slam(cmpBtn);

      if (compareQueue.length < 2) {
        showAddedToast("Solishtirish uchun 2-smartfonni tanlang");
        return;
      }

      var first = compareQueue[0];
      var second = compareQueue[1];
      compareQueue = [];

      // Ikkala tugmani yana asl holiga qaytarish
      [first, second].forEach(function(pair) {
        if (pair.btn) { pair.btn.classList.remove("on"); pair.btn.textContent = "Solishtir"; }
        if (pair.card) pair.card.classList.remove("cmp");
      });

      openChatAndCompare(first.item, second.item);
      return;
    }

    if (e.target.closest("#hCartBtn")) pushBackState("cart");
    if (e.target.closest("#uzGoPay")) pushBackState("pay");
    setTimeout(hideOldTools, 30);
    setTimeout(function() { fixBadges(); }, 25);
  }, true);

  setTimeout(hideOldTools, 200);
  setTimeout(function() { fixBadges(); }, 200);
  setInterval(function() { fixBadges(); }, 900);
})();
