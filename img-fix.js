(function() {
  var IMG_CACHE_KEY = "yr_phone_imgs_cache_v2";
  var CLEAN_MARK = "yr_img_clean_v1";

  var st = document.createElement("style");
  st.textContent = [
    /* 1) Barcha rasm qutilari: bir xil o'lcham, yumshoq yashil fon, qat'iy chegara */
    ".ph-img-wrap,.ph-img,.ph-media,.fv-img-box,.uz-img-wrap,#detImgBox{",
    "  background:linear-gradient(180deg,#E8F8F0 0%,#D1FADF 100%)!important;",
    "  border:1px solid #C3EED6!important;",
    "  border-radius:16px!important;",
    "  overflow:hidden!important;",
    "  position:relative!important;",
    "  display:flex!important;",
    "  align-items:center!important;",
    "  justify-content:center!important;",
    "  padding:12px!important;",
    "  box-sizing:border-box!important;",
    "}",

    /* Vitrina va Istaklarim qutilari bir xil balandlikda */
    ".ph-img-wrap,.ph-img,.ph-media{height:168px!important;width:100%!important}",
    ".fv-img-box{height:156px!important;width:100%!important}",
    "#detImgBox{min-height:240px!important;max-height:290px!important;width:100%!important}",

    /* 2) Rasmning o'zi: tik/gorizontal farqsiz to'liq sig'sin, qirqilmasin */
    ".ph-img-wrap img,.ph-img img,.ph-media img,.fv-img-box img,.uz-img-wrap img,#detImgBox img{",
    "  max-width:100%!important;",
    "  max-height:100%!important;",
    "  width:auto!important;",
    "  height:auto!important;",
    "  object-fit:contain!important;",
    "  object-position:center!important;",
    "  border-radius:10px!important;",
    "  mix-blend-mode:multiply!important;",
    "  display:block!important;",
    "  margin:0 auto!important;",
    "  transition:transform .2s ease!important;",
    "}",

    /* 3) Ortiqcha slayd va '1/2' ko'rsatkichlarni yashirish */
    ".ph-img-wrap .ph-img-cnt,.ph-img .ph-img-cnt,.ph-cnt,.ph-dots,.gal-cnt{display:none!important}",
    ".ph-img-wrap img:not(:first-of-type),.ph-img img:not(:first-of-type){display:none!important}",

    /* 4) Kartochka tugmalari ham yashil uslubda (eski binafsha/kulrang o'rniga) */
    ".ph-buy{background:#12B76A!important;color:#FFFFFF!important;border:none!important;border-radius:12px!important;font-weight:700!important}",
    ".ph-buy:active{background:#0E9F5B!important}"
  ].join("");
  document.head.appendChild(st);

  /* Eski aralashgan / begona rasmlar keshini bir marta tozalash */
  function cleanOldMixedCache() {
    try {
      if (localStorage.getItem(CLEAN_MARK) === "1") return;
      var raw = localStorage.getItem(IMG_CACHE_KEY);
      if (raw) {
        var cache = JSON.parse(raw) || {};
        Object.keys(cache).forEach(function(k) {
          if (Array.isArray(cache[k]) && cache[k].length > 1) {
            cache[k] = [cache[k][0]];
          }
        });
        localStorage.setItem(IMG_CACHE_KEY, JSON.stringify(cache));
      }
      localStorage.setItem(CLEAN_MARK, "1");
    } catch (e) {}
  }

  /* Har bir kartochkada faqat bitta rasm qolishini va yashil fonni ta'minlash */
  function enforceSingleCleanImage() {
    var boxes = document.querySelectorAll(".ph-img-wrap, .ph-img, .ph-media, .fv-img-box");
    boxes.forEach(function(box) {
      var imgs = box.querySelectorAll("img");
      if (imgs.length > 1) {
        for (var i = 1; i < imgs.length; i++) {
          imgs[i].style.display = "none";
        }
      }
      if (imgs[0]) {
        imgs[0].style.objectFit = "contain";
        imgs[0].style.mixBlendMode = "multiply";
      }
    });
  }

  cleanOldMixedCache();
  setTimeout(enforceSingleCleanImage, 150);
  setTimeout(enforceSingleCleanImage, 700);
  setInterval(enforceSingleCleanImage, 1200);
})();
