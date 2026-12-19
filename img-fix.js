(function() {
  var IMG_CACHE_KEY = "yr_phone_imgs_cache_v2";
  var CLEAN_MARK = "yr_no_unsplash_v2";

  var st = document.createElement("style");
  st.textContent = [
    /* 1) Suyuq oynani (blur / shaffoflik) barcha kartalardan olib tashlash */
    ".ph-card,.fv-card,.uz-card,.yr-modal,.mc{",
    "  background:#FFFFFF!important;",
    "  backdrop-filter:none!important;",
    "  -webkit-backdrop-filter:none!important;",
    "  border:1px solid #EAECF0!important;",
    "  box-shadow:0 2px 8px rgba(16,24,40,.05)!important;",
    "}",

    /* 2) Rasm qutisi: toza yashil fon, bir xil o'lcham */
    ".ph-img-wrap,.ph-img,.ph-media,.fv-img-box,.uz-img-wrap,#detImgBox{",
    "  background:linear-gradient(180deg,#E8F8F0 0%,#D1FADF 100%)!important;",
    "  backdrop-filter:none!important;",
    "  -webkit-backdrop-filter:none!important;",
    "  border:none!important;",
    "  border-radius:14px!important;",
    "  overflow:hidden!important;",
    "  position:relative!important;",
    "  display:flex!important;",
    "  align-items:center!important;",
    "  justify-content:center!important;",
    "  padding:12px!important;",
    "  box-sizing:border-box!important;",
    "}",

    ".ph-img-wrap,.ph-img,.ph-media{height:168px!important;width:100%!important}",
    ".fv-img-box{height:156px!important;width:100%!important}",
    "#detImgBox{min-height:240px!important;max-height:290px!important;width:100%!important}",

    /* 3) Smartfon va gadjet rasmi BIR O'ZI, oq orqa foni yo'qotilgan */
    ".ph-img-wrap img,.ph-img img,.ph-media img,.fv-img-box img,.uz-img-wrap img,#detImgBox img{",
    "  max-width:100%!important;",
    "  max-height:100%!important;",
    "  width:auto!important;",
    "  height:auto!important;",
    "  object-fit:contain!important;",
    "  object-position:center!important;",
    "  mix-blend-mode:multiply!important;",
    "  filter:contrast(1.06) brightness(1.04)!important;",
    "  background:transparent!important;",
    "  display:block!important;",
    "  margin:0 auto!important;",
    "}",

    /* 4) Ortiqcha 1/3 belgisi va ikkinchi rasmlarni yashirish — faqat 1 ta rasm qoladi */
    ".ph-img-wrap .ph-img-cnt,.ph-img .ph-img-cnt,.ph-cnt,.ph-dots,.gal-cnt{display:none!important}",
    ".ph-img-wrap img:not(:first-of-type),.ph-img img:not(:first-of-type),.fv-img-box img:not(:first-of-type){display:none!important}",

    /* 5) Yashil Xaridga tugmalari */
    ".ph-buy{background:#12B76A!important;color:#FFFFFF!important;border:none!important;border-radius:12px!important;font-weight:700!important}",
    ".ph-buy:active{background:#0E9F5B!important}"
  ].join("");
  document.head.appendChild(st);

  /* Begona / Unsplash rasmlarini keshdan tozalash */
  function removeUnsplashFromCache() {
    try {
      var raw = localStorage.getItem(IMG_CACHE_KEY);
      if (!raw) return;
      var cache = JSON.parse(raw) || {};
      var changed = false;
      Object.keys(cache).forEach(function(k) {
        if (Array.isArray(cache[k])) {
          var filtered = cache[k].filter(function(url) {
            return String(url || "").indexOf("unsplash.com") === -1;
          });
          if (filtered.length !== cache[k].length) {
            if (filtered.length) cache[k] = filtered;
            else delete cache[k];
            changed = true;
          }
        }
      });
      if (changed) localStorage.setItem(IMG_CACHE_KEY, JSON.stringify(cache));
    } catch (e) {}
  }

  /* Har bir kartochkada faqat 1 ta toza rasm qoldirish va yomon rasmlarni yashirish */
  function enforceCleanCards() {
    var boxes = document.querySelectorAll(".ph-img-wrap, .ph-img, .ph-media, .fv-img-box");
    boxes.forEach(function(box) {
      var imgs = box.querySelectorAll("img");
      for (var i = 0; i < imgs.length; i++) {
        var im = imgs[i];
        if (i > 0 || (im.src && im.src.indexOf("unsplash.com") !== -1)) {
          im.style.display = "none";
          if (im.src && im.src.indexOf("unsplash.com") !== -1) im.removeAttribute("src");
        } else {
          im.style.objectFit = "contain";
          im.style.mixBlendMode = "multiply";
        }
      }
    });
  }

  if (localStorage.getItem(CLEAN_MARK) !== "1") {
    removeUnsplashFromCache();
    localStorage.setItem(CLEAN_MARK, "1");
  } else {
    removeUnsplashFromCache();
  }

  setTimeout(enforceCleanCards, 120);
  setInterval(enforceCleanCards, 900);
})();
