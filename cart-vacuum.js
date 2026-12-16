(function() {
  var st = document.createElement("style");
  st.textContent = [
    ".yr-vac-clone{position:fixed;z-index:9999;pointer-events:none;transform-origin:center center;will-change:transform,opacity,filter;border-radius:14px;overflow:hidden;box-shadow:0 12px 28px rgba(0,0,0,.22)}",
    "@keyframes yrCartGulp{0%{transform:scale(1)}30%{transform:scale(1.34) rotate(-10deg)}65%{transform:scale(.86) rotate(6deg)}100%{transform:scale(1) rotate(0deg)}}",
    ".yr-cart-gulp{animation:yrCartGulp .42s cubic-bezier(.22,1,.36,1)}"
  ].join("");
  document.head.appendChild(st);

  function launchVacuumEffect(sourceEl) {
    var cartBtn = document.getElementById("hCartBtn");
    if (!cartBtn || !sourceEl) return;

    var srcRect = sourceEl.getBoundingClientRect();
    var dstRect = cartBtn.getBoundingClientRect();
    if (!srcRect.width || !dstRect.width) return;

    var startX = srcRect.left + srcRect.width / 2;
    var startY = srcRect.top + srcRect.height / 2;
    var endX = dstRect.left + dstRect.width / 2;
    var endY = dstRect.top + dstRect.height / 2;

    var dx = endX - startX;
    var dy = endY - startY;
    var angle = Math.atan2(dy, dx) * (180 / Math.PI);

    // Uchib boruvchi telefon klonini yaratish
    var clone = document.createElement("div");
    clone.className = "yr-vac-clone";
    clone.style.left = srcRect.left + "px";
    clone.style.top = srcRect.top + "px";
    clone.style.width = srcRect.width + "px";
    clone.style.height = srcRect.height + "px";
    clone.style.background = "rgba(255,255,255,.94)";
    clone.style.display = "flex";
    clone.style.alignItems = "center";
    clone.style.justifyContent = "center";

    var realImg = sourceEl.querySelector("img");
    var svgEl = sourceEl.querySelector("svg");
    if (realImg) {
      var imgCopy = document.createElement("img");
      imgCopy.src = realImg.src;
      imgCopy.style.width = "100%";
      imgCopy.style.height = "100%";
      imgCopy.style.objectFit = "contain";
      clone.appendChild(imgCopy);
    } else if (svgEl) {
      clone.appendChild(svgEl.cloneNode(true));
    } else {
      clone.innerHTML = sourceEl.innerHTML;
    }

    document.body.appendChild(clone);

    // Plisos tortib yutishi: pachoqlanish, burishish va savat ichiga so'rilish
    var keyframes = [
      {
        offset: 0,
        transform: "translate3d(0, 0, 0) rotate(0deg) scale(1, 1) skew(0deg, 0deg)",
        borderRadius: "14px",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.18,
        transform: "translate3d(" + (dx * 0.06) + "px, " + (dy * 0.06 + 8) + "px, 0) rotate(" + (angle * 0.18) + "deg) scale(1.08, 0.72) skew(-18deg, 12deg)",
        borderRadius: "28px 8px 34px 10px",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.58,
        transform: "translate3d(" + (dx * 0.62) + "px, " + (dy * 0.62) + "px, 0) rotate(" + (angle * 0.65) + "deg) scale(0.72, 0.24) skew(28deg, -16deg)",
        borderRadius: "45% 15% 50% 20%",
        filter: "blur(0.6px)",
        opacity: 0.95
      },
      {
        offset: 0.85,
        transform: "translate3d(" + (dx * 0.92) + "px, " + (dy * 0.92) + "px, 0) rotate(" + (angle + 18) + "deg) scale(0.32, 0.08) skew(36deg, -22deg)",
        borderRadius: "50%",
        filter: "blur(1.2px)",
        opacity: 0.8
      },
      {
        offset: 1,
        transform: "translate3d(" + dx + "px, " + dy + "px, 0) rotate(" + (angle + 35) + "deg) scale(0.03, 0.01) skew(42deg, -25deg)",
        borderRadius: "50%",
        filter: "blur(2px)",
        opacity: 0
      }
    ];

    if (typeof clone.animate === "function") {
      var anim = clone.animate(keyframes, {
        duration: 540,
        easing: "cubic-bezier(0.55, 0.04, 0.88, 0.32)",
        fill: "forwards"
      });
      anim.onfinish = function() {
        if (clone.parentNode) clone.parentNode.removeChild(clone);
        cartBtn.classList.remove("yr-cart-gulp");
        void cartBtn.offsetWidth;
        cartBtn.classList.add("yr-cart-gulp");
      };
    } else {
      clone.style.transition = "all .5s cubic-bezier(.55,.04,.88,.32)";
      requestAnimationFrame(function() {
        clone.style.transform = "translate3d(" + dx + "px," + dy + "px,0) scale(.04,.01) skew(35deg,-20deg)";
        clone.style.opacity = "0";
      });
      setTimeout(function() {
        if (clone.parentNode) clone.parentNode.removeChild(clone);
        cartBtn.classList.add("yr-cart-gulp");
      }, 520);
    }
  }

  // "+ Savat" va "Batafsil -> + Savatga solish" bosilishini ushlash
  document.addEventListener("click", function(e) {
    var buyBtn = e.target.closest(".ph-buy");
    if (buyBtn) {
      var card = buyBtn.closest(".ph-card");
      var imgBox = card ? (card.querySelector(".ph-img") || card) : buyBtn;
      launchVacuumEffect(imgBox);
      return;
    }

    var detBuyBtn = e.target.closest("#detAddCart");
    if (detBuyBtn) {
      var detBox = document.getElementById("detImgBox") || detBuyBtn;
      launchVacuumEffect(detBox);
    }
  }, true);
})();
