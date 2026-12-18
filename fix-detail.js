(function() {
  var CART_KEY = "yr_pro_market_cart_v10";
  var FAV_KEY = "yr_pro_market_favs_v10";
  var STORE_KEY = "yr_pro_market_items_v10";

  var st = document.createElement("style");
  st.textContent = [
    "#detAddCart{background:#12B76A!important;color:#FFFFFF!important;border:none!important}",
    "#detAddCart:active{background:#0E9F5B!important}",
    "#detPrice{color:#0E9F5B!important}",

    /* Savat va To'lov oynasidagi Orqaga (Nazad) tugmasi */
    "#uzCartClose,#uzPayBack{width:38px!important;height:38px!important;border-radius:12px!important;background:#F2F4F7!important;color:#1F2026!important;border:1px solid #E4E7EC!important;font-size:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;transition:transform .12s,background .12s!important}",
    "#uzCartClose::after,#uzPayBack::after{content:'';width:10px;height:10px;border-left:2.4px solid #1F2026;border-bottom:2.4px solid #1F2026;transform:rotate(45deg);margin-left:4px}",
    "#uzCartClose:active,#uzPayBack:active{transform:scale(.9);background:#E4E7EC!important}",

    /* Yurakchaning "pulq" etib oldinga qalqib chiqish animatsiyasi */
    "@keyframes yrHeartPop{0%{transform:scale(1)}32%{transform:scale(1.42)}62%{transform:scale(.9)}100%{transform:scale(1)}}",
    ".yr-heart-pop{animation:yrHeartPop .36s cubic-bezier(.22,1,.36,1)}"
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
        hFavBtn.classList.remove("yr-heart-pop");
        void hFavBtn.offsetWidth;
        hFavBtn.classList.add("yr-heart-pop");
      }
    }
  }

  function getItemIdFromCard(card) {
    if (!card) return null;
    var nmEl = card.querySelector(".ph-nm");
    if (!nmEl) return null;
    var name = (nmEl.textContent || "").trim();
    var items = [];
    try { items = JSON.parse(localStorage.getItem(STORE_KEY) || "[]") || []; } catch (e) {}
    for (var i = 0; i < items.length; i++) {
      if ((items[i].name || "").trim() === name) return items[i].id;
    }
    return null;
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

  // Yurakcha bosilganda butun vitrinani qayta chizmasdan, faqat o'zini "pulq" ettirish
  document.addEventListener("click", function(e) {
    var favBtn = e.target.closest(".ph-fav");
    if (favBtn) {
      var card = favBtn.closest(".ph-card");
      var id = getItemIdFromCard(card);
      if (id) {
        e.preventDefault();
        e.stopPropagation();

        var favs = [];
        try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]") || []; } catch (err) {}
        var idx = favs.indexOf(id);
        var added = false;
        if (idx !== -1) {
          favs.splice(idx, 1);
          favBtn.classList.remove("on");
          favBtn.innerHTML = "&#9825;";
        } else {
          favs.push(id);
          added = true;
          favBtn.classList.add("on");
          favBtn.innerHTML = "&#9829;";
        }
        try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (err) {}

        // "Pulq" etib qalqib chiqish
        favBtn.classList.remove("yr-heart-pop");
        void favBtn.offsetWidth;
        favBtn.classList.add("yr-heart-pop");

        fixBadges(added);
        return;
      }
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
