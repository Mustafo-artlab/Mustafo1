(function() {
  var st = document.createElement("style");
  st.textContent = [
    ".yr-vac-img{position:fixed;z-index:9999;pointer-events:none;margin:0;padding:0;border:none;outline:none;background:transparent!important;object-fit:contain;mix-blend-mode:multiply;transform-origin:center center;will-change:transform,opacity,filter}",
    "@keyframes yrCartGulp{0%{transform:scale(1)}30%{transform:scale(1.38) rotate(-12deg)}65%{transform:scale(.84) rotate(7deg)}100%{transform:scale(1) rotate(0deg)}}",
    ".yr-cart-gulp{animation:yrCartGulp .48s cubic-bezier(.22,1,.36,1)}"
  ].join("");
  document.head.appendChild(st);

  function gulpCart(cartBtn) {
    cartBtn.classList.remove("yr-cart-gulp");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("yr-cart-gulp");
  }

  function launchVacuumEffect(sourceEl) {
    var cartBtn = document.getElementById("hCartBtn");
    if (!cartBtn || !sourceEl) return;

    // 100% himoya: faqat haqiqiy yuklangan telefon rasmini oladi (SVG ikonkani hech qachon olmaydi)
    var realImg = sourceEl.querySelector("img.ph-real-img, img.gal-main-img, img");
    if (!realImg || !realImg.complete || !realImg.naturalWidth) {
      gulpCart(cartBtn);
      return;
    }

    var srcRect = realImg.getBoundingClientRect();
    var dstRect = cartBtn.getBoundingClientRect();
    if (!srcRect.width || !dstRect.width) return;

    var startX = srcRect.left + srcRect.width / 2;
    var startY = srcRect.top + srcRect.height / 2;
    var endX = dstRect.left + dstRect.width / 2;
    var endY = dstRect.top + dstRect.height / 2;

    var dx = endX - startX;
    var dy = endY - startY;
    var angle = Math.atan2(dy, dx) * (180 / Math.PI);

    // Tashqi div'siz, to'g'ridan-to'g'ri rasmning o'zini yaratish (oq fon 100% shaffof bo'lishi uchun)
    var flyImg = document.createElement("img");
    flyImg.className = "yr-vac-img";
    flyImg.src = realImg.currentSrc || realImg.src;
    flyImg.style.left = srcRect.left + "px";
    flyImg.style.top = srcRect.top + "px";
    flyImg.style.width = srcRect.width + "px";
    flyImg.style.height = srcRect.height + "px";

    document.body.appendChild(flyImg);

    var keyframes = [
      {
        offset: 0,
        transform: "translate3d(0, 0, 0) rotate(0deg) scale(1, 1) skew(0deg, 0deg)",
        filter: "contrast(1.06) brightness(1.02) blur(0px)",
        opacity: 1
      },
      {
        offset: 0.25,
        transform: "translate3d(0, -16px, 0) rotate(-4deg) scale(1.42, 1.42) skew(0deg, 0deg)",
        filter: "contrast(1.06) brightness(1.02) blur(0px)",
        opacity: 1
      },
      {
        offset: 0.44,
        transform: "translate3d(" + (dx * 0.14) + "px, " + (dy * 0.14 - 4) + "px, 0) rotate(" + (angle * 0.22) + "deg) scale(1.25, 0.74) skew(-18deg, 13deg)",
        filter: "contrast(1.06) brightness(1.02) blur(0px)",
        opacity: 1
      },
      {
        offset: 0.74,
        transform: "translate3d(" + (dx * 0.66) + "px, " + (dy * 0.66) + "px, 0) rotate(" + (angle * 0.72) + "deg) scale(0.65, 0.20) skew(28deg, -18deg)",
        filter: "contrast(1.06) brightness(1.02) blur(0.4px)",
        opacity: 0.95
      },
      {
        offset: 0.91,
        transform: "translate3d(" + (dx * 0.93) + "px, " + (dy * 0.93) + "px, 0) rotate(" + (angle + 22) + "deg) scale(0.25, 0.06) skew(38deg, -24deg)",
        filter: "contrast(1.06) brightness(1.02) blur(1px)",
        opacity: 0.82
      },
      {
        offset: 1,
        transform: "translate3d(" + dx + "px, " + dy + "px, 0) rotate(" + (angle + 38) + "deg) scale(0.02, 0.01) skew(44deg, -28deg)",
        filter: "contrast(1.06) brightness(1.02) blur(1.5px)",
        opacity: 0
      }
    ];

    if (typeof flyImg.animate === "function") {
      var anim = flyImg.animate(keyframes, {
        duration: 900,
        easing: "cubic-bezier(0.32, 0.05, 0.75, 0.35)",
        fill: "forwards"
      });
      anim.onfinish = function() {
        if (flyImg.parentNode) flyImg.parentNode.removeChild(flyImg);
        gulpCart(cartBtn);
      };
    } else {
      flyImg.style.transition = "all .88s cubic-bezier(.32,.05,.75,.35)";
      requestAnimationFrame(function() {
        flyImg.style.transform = "translate3d(" + dx + "px," + dy + "px,0) scale(.03,.01) skew(38deg,-22deg)";
        flyImg.style.opacity = "0";
      });
      setTimeout(function() {
        if (flyImg.parentNode) flyImg.parentNode.removeChild(flyImg);
        gulpCart(cartBtn);
      }, 880);
    }
  }

  document.addEventListener("click", function(e) {
    var buyBtn = e.target.closest(".ph-buy");
    if (buyBtn) {
      var card = buyBtn.closest(".ph-card");
      var imgBox = card ? card.querySelector(".ph-img") : null;
      if (imgBox) launchVacuumEffect(imgBox);
      return;
    }

    var detBuyBtn = e.target.closest("#detAddCart");
    if (detBuyBtn) {
      var detBox = document.getElementById("detImgBox");
      if (detBox) launchVacuumEffect(detBox);
    }
  }, true);
})();
      
