(function() {
  var st = document.createElement("style");
  st.textContent = [
    ".yr-vac-clone{position:fixed;z-index:9999;pointer-events:none;background:transparent!important;box-shadow:none!important;border:none!important;transform-origin:center center;will-change:transform,opacity,filter;display:flex;align-items:center;justify-content:center}",
    ".yr-vac-clone img{width:100%;height:100%;object-fit:contain;background:transparent!important;mix-blend-mode:multiply;filter:drop-shadow(0 12px 20px rgba(0,0,0,.28))}",
    ".yr-vac-clone svg{width:100%;height:100%;filter:drop-shadow(0 12px 20px rgba(0,0,0,.28))}",
    "@keyframes yrCartGulp{0%{transform:scale(1)}30%{transform:scale(1.38) rotate(-12deg)}65%{transform:scale(.84) rotate(7deg)}100%{transform:scale(1) rotate(0deg)}}",
    ".yr-cart-gulp{animation:yrCartGulp .48s cubic-bezier(.22,1,.36,1)}"
  ].join("");
  document.head.appendChild(st);

  function launchVacuumEffect(sourceEl) {
    var cartBtn = document.getElementById("hCartBtn");
    if (!cartBtn || !sourceEl) return;

    var targetEl = sourceEl.querySelector("img") || sourceEl.querySelector("svg") || sourceEl;
    var srcRect = targetEl.getBoundingClientRect();
    var dstRect = cartBtn.getBoundingClientRect();
    if (!srcRect.width || !dstRect.width) return;

    var startX = srcRect.left + srcRect.width / 2;
    var startY = srcRect.top + srcRect.height / 2;
    var endX = dstRect.left + dstRect.width / 2;
    var endY = dstRect.top + dstRect.height / 2;

    var dx = endX - startX;
    var dy = endY - startY;
    var angle = Math.atan2(dy, dx) * (180 / Math.PI);

    var clone = document.createElement("div");
    clone.className = "yr-vac-clone";
    clone.style.left = srcRect.left + "px";
    clone.style.top = srcRect.top + "px";
    clone.style.width = srcRect.width + "px";
    clone.style.height = srcRect.height + "px";

    if (targetEl.tagName === "IMG") {
      var imgCopy = document.createElement("img");
      imgCopy.src = targetEl.src;
      clone.appendChild(imgCopy);
    } else if (targetEl.tagName === "SVG" || targetEl.tagName === "svg") {
      clone.appendChild(targetEl.cloneNode(true));
    } else {
      clone.innerHTML = targetEl.innerHTML;
    }

    document.body.appendChild(clone);

    // 1) Avval telefonning o'zi kattalashadi (0 -> 0.28)
    // 2) Keyin sekinroq plisos tortgandek pachoqlanib, burishib savat ichiga kiradi (0.28 -> 1)
    var keyframes = [
      {
        offset: 0,
        transform: "translate3d(0, 0, 0) rotate(0deg) scale(1, 1) skew(0deg, 0deg)",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.24,
        transform: "translate3d(0, -14px, 0) rotate(-4deg) scale(1.38, 1.38) skew(0deg, 0deg)",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.42,
        transform: "translate3d(" + (dx * 0.14) + "px, " + (dy * 0.14 - 4) + "px, 0) rotate(" + (angle * 0.22) + "deg) scale(1.24, 0.78) skew(-18deg, 13deg)",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.72,
        transform: "translate3d(" + (dx * 0.65) + "px, " + (dy * 0.65) + "px, 0) rotate(" + (angle * 0.7) + "deg) scale(0.68, 0.22) skew(28deg, -18deg)",
        filter: "blur(0.5px)",
        opacity: 0.95
      },
      {
        offset: 0.90,
        transform: "translate3d(" + (dx * 0.93) + "px, " + (dy * 0.93) + "px, 0) rotate(" + (angle + 22) + "deg) scale(0.28, 0.07) skew(38deg, -24deg)",
        filter: "blur(1px)",
        opacity: 0.82
      },
      {
        offset: 1,
        transform: "translate3d(" + dx + "px, " + dy + "px, 0) rotate(" + (angle + 38) + "deg) scale(0.02, 0.01) skew(44deg, -28deg)",
        filter: "blur(1.5px)",
        opacity: 0
      }
    ];

    if (typeof clone.animate === "function") {
      var anim = clone.animate(keyframes, {
        duration: 880,
        easing: "cubic-bezier(0.32, 0.05, 0.75, 0.35)",
        fill: "forwards"
      });
      anim.onfinish = function() {
        if (clone.parentNode) clone.parentNode.removeChild(clone);
        cartBtn.classList.remove("yr-cart-gulp");
        void cartBtn.offsetWidth;
        cartBtn.classList.add("yr-cart-gulp");
      };
    } else {
      clone.style.transition = "all .85s cubic-bezier(.32,.05,.75,.35)";
      requestAnimationFrame(function() {
        clone.style.transform = "translate3d(" + dx + "px," + dy + "px,0) scale(.03,.01) skew(38deg,-22deg)";
        clone.style.opacity = "0";
      });
      setTimeout(function() {
        if (clone.parentNode) clone.parentNode.removeChild(clone);
        cartBtn.classList.add("yr-cart-gulp");
      }, 860);
    }
  }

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
