(function() {
  var CART_KEY = "yr_pro_market_cart_v10";
  var FAV_KEY = "yr_pro_market_favs_v10";
  var STORE_KEY = "yr_pro_market_items_v10";

  var st = document.createElement("style");
  st.textContent = [
    "#detAddCart{background:#12B76A!important;color:#FFFFFF!important;border:none!important}",
    "#detAddCart:active{background:#0E9F5B!important}",
    "#detPrice{color:#0E9F5B!important}",

    "#uzCartClose,#uzPayBack{width:38px!important;height:38px!important;border-radius:12px!important;background:#F2F4F7!important;color:#1F2026!important;border:1px solid #E4E7EC!important;font-size:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;transition:transform .12s,background .12s!important}",
    "#uzCartClose::after,#uzPayBack::after{content:'';width:10px;height:10px;border-left:2.4px solid #1F2026;border-bottom:2.4px solid #1F2026;transform:rotate(45deg);margin-left:4px}",
    "#uzCartClose:active,#uzPayBack:active{transform:scale(.9);background:#E4E7EC!important}",

    /* Yurakchaning qalqib chiqib, vibratsiya bilan zarb urilib tushishi */
    "@keyframes yrHeartSlam{",
    "  0%{transform:translateY(0) scale(1) rotate(0deg)}",
    "  24%{transform:translateY(-10px) scale(1.62) rotate(-10deg)}",
    "  44%{transform:translateY(-8px) scale(1.48) rotate(8deg)}",
    "  60%{transform:translateY(2px) scale(.82) rotate(0deg)}",
    "  74%{transform:translateY(-3px) scale(1.12) rotate(-3deg)}",
    "  86%{transform:translateY(1px) scale(.95) rotate(2deg)}",
    "  100%{transform:translateY(0) scale(1) rotate(0deg)}",
    "}",
    ".yr-heart-slam{animation:yrHeartSlam .46s cubic-bezier(.2,.85,.3,1)!important;transform-origin:center center!important}"
  ].join("");
  document.head.appendChild(st);

  function hideOldTools() {
    var btns = document.querySelectorAll(".yr-modal button, #detImgBox button");
    btns.forEach(function(b) {
      var t = (b.textContent || "").toLowerCase();
      if (t.indexOf("rasmiy qidiruv") !== -1 || t.indexOf("rasm havolasi") !== -1) {
        var row = b.parentElement;
        if (row && row.id !== "detImgBox" && !row.classList.contains("mc")) {
          row.style.display = "none";
        } else {
          b.style.display = "none";
        }
      }
    });
  }

  function fixBadges(popFav) {
    var cart = [];
    var favs = [];
    try { cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]") || []; } catch (e) {}
    try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]") || []; } catch (e) {}

    var cartQty = 0;
    for (var i = 0; i < cart.length; i++) {
      cartQty += (Number(cart[i].qty) || 0);
    }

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

    if (popFav) {
      var hFavBtn = document.getElementById("hFavBtn");
      if (hFavBtn) {
        hFavBtn.classList.remove("yr-heart-slam");
        void hFavBtn.offsetWidth;
        hFavBtn.classList.add("yr-heart-slam");
      }
    }
  }

  function getItemId(card) {
    var nmEl = card ? card.querySelector(".ph-nm") : null;
    var name = nmEl ? (nmEl.textContent || "").trim().toLowerCase() : "";
    if (!name) return null;
    var items = [];
    try { items = JSON.parse(localStorage.getItem(STORE_KEY) || "[]") || []; } catch (e) {}
    for (var i = 0; i < items.length; i++) {
      if ((items[i].name || "").trim().toLowerCase() === name) return items[i].id;
    }
    return name;
  }

  function pushBackState(name) {
    try {
      if (!history.state || history.state.yrOverlay !== name) {
        history.pushState({ yrOverlay: name }, "");
      }
    } catch (e) {}
  }

  window.addEventListener("popstate", function() {
    var payPage = document.getElementById("uzPayPage");
    var cartPage = document.getElementById("uzCartPage");
    if (payPage && payPage.classList.contains("open")) {
      payPage.classList.remove("open");
      return;
    }
    if (cartPage && cartPage.classList.contains("open")) {
      cartPage.classList.remove("open");
      fixBadges(false);
    }
  });

  document.addEventListener("click", function(e) {
    var favBtn = e.target.closest(".ph-fav");
    if (favBtn) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      // Telefon vibratsiyasi (qalqish + zarb bilan tushish)
      if (typeof navigator.vibrate === "function") {
        navigator.vibrate([18, 35, 32]);
      }

      var card = favBtn.closest(".ph-card");
      var id = getItemId(card);
      var favs = [];
      try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]") || []; } catch (err) {}

      var isOn = favBtn.classList.contains("on");
      if (isOn) {
        favBtn.classList.remove("on");
        favBtn.innerHTML = "&#9825;";
        if (id) favs = favs.filter(function(x) { return x !== id; });
      } else {
        favBtn.classList.add("on");
        favBtn.innerHTML = "&#9829;";
        if (id && favs.indexOf(id) === -1) favs.push(id);
      }

      try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (err) {}

      // Qalqib chiqib zarb bilan qaytib tushish animatsiyasi
      favBtn.classList.remove("yr-heart-slam");
      void favBtn.offsetWidth;
      favBtn.classList.add("yr-heart-slam");

      fixBadges(!isOn);
      return;
    }

    if (e.target.closest("#hCartBtn")) pushBackState("cart");
    if (e.target.closest("#uzGoPay")) pushBackState("pay");

    setTimeout(hideOldTools, 30);
    setTimeout(function() { fixBadges(false); }, 25);
  }, true);

  setTimeout(hideOldTools, 200);
  setTimeout(function() { fixBadges(false); }, 200);
  setInterval(function() { fixBadges(false); }, 900);
})();
