(function() {
  var CART_KEY = "yr_pro_market_cart_v10";
  var FAV_KEY = "yr_pro_market_favs_v10";

  var st = document.createElement("style");
  st.textContent = [
    "#detAddCart{background:#12B76A!important;color:#FFFFFF!important;border:none!important}",
    "#detAddCart:active{background:#0E9F5B!important}",
    "#detPrice{color:#0E9F5B!important}",

    /* Savat va To'lov oynasidagi Orqaga (Nazad) tugmasini takomillashtirish */
    "#uzCartClose,#uzPayBack{width:38px!important;height:38px!important;border-radius:12px!important;background:#F2F4F7!important;color:#1F2026!important;border:1px solid #E4E7EC!important;font-size:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;transition:transform .12s,background .12s!important}",
    "#uzCartClose::after,#uzPayBack::after{content:'';width:10px;height:10px;border-left:2.4px solid #1F2026;border-bottom:2.4px solid #1F2026;transform:rotate(45deg);margin-left:4px}",
    "#uzCartClose:active,#uzPayBack:active{transform:scale(.9);background:#E4E7EC!important}"
  ].join("");
  document.head.appendChild(st);

  // 1) Eski rasm havolasi tugmalarini yashirish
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

  // 2) BADGE (Savat va Sevimli sonlari) ni 100% to'g'ri ajratib sinxronlash
  function fixBadges() {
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
      if (cartQty > 0) cartBadge.classList.add("on");
      else cartBadge.classList.remove("on");
    }

    var favBadge = document.getElementById("hFavBadge");
    if (favBadge) {
      favBadge.textContent = favs.length > 0 ? String(favs.length) : "0";
      if (favs.length > 0) favBadge.classList.add("on");
      else favBadge.classList.remove("on");
    }
  }

  // 3) Telefonning o'zidagi "Orqaga" (Back) tugmasini Savat va To'lov oynasiga ulash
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
      fixBadges();
    }
  });

  // Har qanday bosishda tozalash va badge'larni qat'iy tekshirish
  document.addEventListener("click", function(e) {
    if (e.target.closest("#hCartBtn")) {
      pushBackState("cart");
    }
    if (e.target.closest("#uzGoPay")) {
      pushBackState("pay");
    }
    setTimeout(hideOldTools, 30);
    setTimeout(fixBadges, 20);
    setTimeout(fixBadges, 120);
  }, true);

  setTimeout(hideOldTools, 200);
  setTimeout(fixBadges, 200);
  setInterval(fixBadges, 800);
})();
