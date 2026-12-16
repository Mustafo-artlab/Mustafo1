(function() {
  var st = document.createElement("style");
  st.textContent = [
    ".yr-vac-clone{position:fixed;z-index:9999;pointer-events:none;background:transparent!important;box-shadow:none!important;border:none!important;transform-origin:center center;will-change:transform,opacity,filter;display:flex;align-items:center;justify-content:center}",
    ".yr-vac-clone canvas,.yr-vac-clone img,.yr-vac-clone svg{width:100%;height:100%;object-fit:contain;background:transparent!important;filter:drop-shadow(0 14px 22px rgba(0,0,0,.32))}",
    "@keyframes yrCartGulp{0%{transform:scale(1)}30%{transform:scale(1.38) rotate(-12deg)}65%{transform:scale(.84) rotate(7deg)}100%{transform:scale(1) rotate(0deg)}}",
    ".yr-cart-gulp{animation:yrCartGulp .48s cubic-bezier(.22,1,.36,1)}"
  ].join("");
  document.head.appendChild(st);

  // Rasmning oq/och fonini pikselma-piksel shaffof qilib, faqat telefonning o'zini qirqib beradi
  function extractCutoutCanvas(imgEl, w, h) {
    return new Promise(function(resolve) {
      var temp = new Image();
      temp.crossOrigin = "anonymous";
      temp.onload = function() {
        try {
          var cw = Math.max(120, Math.round(w * 2));
          var ch = Math.max(120, Math.round(h * 2));
          var canvas = document.createElement("canvas");
          canvas.width = cw;
          canvas.height = ch;
          var ctx = canvas.getContext("2d");

          var ratio = Math.min(cw / temp.naturalWidth, ch / temp.naturalHeight);
          var dw = temp.naturalWidth * ratio;
          var dh = temp.naturalHeight * ratio;
          var ox = (cw - dw) / 2;
          var oy = (ch - dh) / 2;
          ctx.drawImage(temp, ox, oy, dw, dh);

          var imgData = ctx.getImageData(0, 0, cw, ch);
          var d = imgData.data;

          // Chetdan ichkariga qarab oq fonni shaffof qilish (Flood-fill)
          var visited = new Uint8Array(cw * ch);
          var stack = [];
          function isBg(idx) {
            var p = idx * 4;
            return d[p] > 235 && d[p + 1] > 235 && d[p + 2] > 235;
          }
          for (var x = 0; x < cw; x++) {
            stack.push(x);
            stack.push((ch - 1) * cw + x);
          }
          for (var y = 0; y < ch; y++) {
            stack.push(y * cw);
            stack.push(y * cw + (cw - 1));
          }
          while (stack.length) {
            var cur = stack.pop();
            if (visited[cur]) continue;
            visited[cur] = 1;
            if (!isBg(cur)) continue;
            d[cur * 4 + 3] = 0;
            var cx = cur % cw;
            var cy = (cur - cx) / cw;
            if (cx > 0) stack.push(cur - 1);
            if (cx < cw - 1) stack.push(cur + 1);
            if (cy > 0) stack.push(cur - cw);
            if (cy < ch - 1) stack.push(cur + cw);
          }

          ctx.putImageData(imgData, 0, 0);
          resolve(canvas);
        } catch (err) {
          resolve(null);
        }
      };
      temp.onerror = function() { resolve(null); };
      temp.src = imgEl.src;
    });
  }

  function makeCleanPhoneFallback(w, h) {
    var div = document.createElement("div");
    div.style.width = "100%";
    div.style.height = "100%";
    div.style.display = "flex";
    div.style.alignItems = "center";
    div.style.justifyContent = "center";
    div.innerHTML = '<svg viewBox="0 0 68 82" width="' + Math.round(w * 0.72) + '" height="' + Math.round(h * 0.88) + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="11" y="4" width="46" height="74" rx="10" fill="#1C242E" stroke="#FFF" stroke-width="1.5"/>' +
      '<rect x="14.5" y="7.5" width="39" height="67" rx="7.5" fill="#F4F6F9"/>' +
      '<rect x="18" y="11" width="19" height="21" rx="5.5" fill="#1C242E"/>' +
      '<circle cx="24.5" cy="17.5" r="3.4" fill="#FFF"/><circle cx="24.5" cy="17.5" r="1.6" fill="#4DA3FF"/>' +
      '<circle cx="24.5" cy="26" r="3.4" fill="#FFF"/><circle cx="24.5" cy="26" r="1.6" fill="#4DA3FF"/>' +
      '</svg>';
    return div;
  }

  function runAnimation(clone, cartBtn, dx, dy, angle) {
    document.body.appendChild(clone);

    var keyframes = [
      {
        offset: 0,
        transform: "translate3d(0, 0, 0) rotate(0deg) scale(1, 1) skew(0deg, 0deg)",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.25,
        transform: "translate3d(0, -16px, 0) rotate(-4deg) scale(1.42, 1.42) skew(0deg, 0deg)",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.44,
        transform: "translate3d(" + (dx * 0.14) + "px, " + (dy * 0.14 - 4) + "px, 0) rotate(" + (angle * 0.22) + "deg) scale(1.25, 0.76) skew(-18deg, 13deg)",
        filter: "blur(0px)",
        opacity: 1
      },
      {
        offset: 0.74,
        transform: "translate3d(" + (dx * 0.66) + "px, " + (dy * 0.66) + "px, 0) rotate(" + (angle * 0.72) + "deg) scale(0.66, 0.20) skew(28deg, -18deg)",
        filter: "blur(0.5px)",
        opacity: 0.95
      },
      {
        offset: 0.91,
        transform: "translate3d(" + (dx * 0.93) + "px, " + (dy * 0.93) + "px, 0) rotate(" + (angle + 22) + "deg) scale(0.26, 0.06) skew(38deg, -24deg)",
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
        duration: 900,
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
      clone.style.transition = "all .88s cubic-bezier(.32,.05,.75,.35)";
      requestAnimationFrame(function() {
        clone.style.transform = "translate3d(" + dx + "px," + dy + "px,0) scale(.03,.01) skew(38deg,-22deg)";
        clone.style.opacity = "0";
      });
      setTimeout(function() {
        if (clone.parentNode) clone.parentNode.removeChild(clone);
        cartBtn.classList.add("yr-cart-gulp");
      }, 880);
    }
  }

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
      extractCutoutCanvas(targetEl, srcRect.width, srcRect.height).then(function(cutout) {
        if (cutout) {
          clone.appendChild(cutout);
        } else {
          clone.appendChild(makeCleanPhoneFallback(srcRect.width, srcRect.height));
        }
        runAnimation(clone, cartBtn, dx, dy, angle);
      });
    } else if (targetEl.tagName === "SVG" || targetEl.tagName === "svg") {
      clone.appendChild(targetEl.cloneNode(true));
      runAnimation(clone, cartBtn, dx, dy, angle);
    } else {
      clone.appendChild(makeCleanPhoneFallback(srcRect.width, srcRect.height));
      runAnimation(clone, cartBtn, dx, dy, angle);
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
        
