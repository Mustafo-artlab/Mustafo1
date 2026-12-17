(function() {
  var STORE_KEY = "yr_pro_market_items_v10";
  var IMG_CACHE_KEY = "yr_phone_imgs_cache_v2";

  var st = document.createElement("style");
  st.textContent = [
    "#yrWizModal{display:none;position:fixed;inset:0;z-index:160;background:rgba(18,22,28,.45);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);align-items:flex-end;justify-content:center}",
    "#yrWizModal.open{display:flex}",
    ".wz-sheet{width:100%;max-width:440px;max-height:92dvh;background:#FFFFFF;border-radius:24px 24px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -12px 40px rgba(0,0,0,.18);animation:wzUp .24s cubic-bezier(.2,.8,.2,1)}",
    "@keyframes wzUp{from{transform:translateY(40px);opacity:0}to{transform:translateY(0);opacity:1}}",

    ".wz-top{padding:14px 16px 10px;border-bottom:1px solid #F0F1F4;display:flex;align-items:center;justify-content:space-between}",
    ".wz-top strong{font-size:16px;color:#1F2026}",
    ".wz-step-txt{font-size:12px;color:#70757F;font-weight:600;margin-top:2px;display:block}",
    ".wz-cls{width:32px;height:32px;border:none;border-radius:50%;background:#F2F4F7;color:#1F2026;font-size:15px;font-weight:700;cursor:pointer}",

    ".wz-bar{height:4px;background:#F0F1F4;width:100%}",
    ".wz-bar-fill{height:100%;background:#7000FF;width:25%;transition:width .25s ease}",

    ".wz-body{flex:1 1 auto;overflow-y:auto;padding:18px 16px;display:flex;flex-direction:column;gap:14px}",
    ".wz-pane{display:none;flex-direction:column;gap:12px}",
    ".wz-pane.on{display:flex}",
    ".wz-h{font-size:18px;font-weight:700;color:#1F2026;margin:0}",
    ".wz-sub{font-size:13px;color:#6E737D;line-height:1.4;margin:0}",

    ".wz-drop{border:2px dashed #D0D5DD;border-radius:16px;background:#F9FAFB;padding:26px 16px;text-align:center;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px}",
    ".wz-drop:active{background:#F0EEFF;border-color:#7000FF}",
    ".wz-drop-ico{font-size:32px}",
    ".wz-drop-t{font-size:14px;font-weight:700;color:#1F2026}",
    ".wz-drop-s{font-size:12px;color:#6E737D}",

    ".wz-previews{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}",
    ".wz-pv{position:relative;height:90px;border-radius:12px;background:#F4F5F8;overflow:hidden;border:1px solid #EAECF0}",
    ".wz-pv img{width:100%;height:100%;object-fit:contain}",
    ".wz-pv-del{position:absolute;top:4px;right:4px;width:22px;height:22px;border:none;border-radius:50%;background:rgba(0,0,0,.65);color:#FFF;font-size:11px;cursor:pointer}",

    ".wz-brands{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}",
    ".wz-br{padding:12px 10px;border:1.5px solid #E4E7EC;border-radius:14px;background:#FFF;font-size:13.5px;font-weight:700;color:#344054;cursor:pointer;text-align:center}",
    ".wz-br.on{border-color:#7000FF;background:#F4EEFF;color:#5B2EE5}",

    ".wz-lbl{font-size:12.5px;font-weight:700;color:#344054;margin-bottom:4px;display:block}",
    ".wz-inp{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #E4E7EC;border-radius:12px;background:#F9FAFB;font-size:15px;color:#1F2026;outline:none}",
    ".wz-inp:focus{border-color:#7000FF;background:#FFF}",
    ".wz-price-big{font-size:22px;font-weight:800;text-align:center;color:#1F2026}",
    ".wz-price-hint{font-size:13px;font-weight:700;color:#7000FF;text-align:center;min-height:18px}",

    ".wz-preview-card{display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;background:#F4F5F8;border:1px solid #EAECF0}",
    ".wz-preview-card img{width:64px;height:64px;object-fit:contain;border-radius:10px;background:#FFF}",
    ".wz-preview-meta strong{font-size:14px;color:#1F2026;display:block}",
    ".wz-preview-meta span{font-size:13px;font-weight:700;color:#5B2EE5}",

    ".wz-foot{padding:12px 16px 20px;border-top:1px solid #F0F1F4;display:flex;gap:10px;background:#FFF}",
    ".wz-btn{flex:1;height:46px;border:none;border-radius:12px;font-size:14.5px;font-weight:700;cursor:pointer}",
    ".wz-back{flex:0 0 100px;background:#F2F4F7;color:#344054}",
    ".wz-next{background:#7000FF;color:#FFF}",
    ".wz-next:active{transform:scale(.98)}"
  ].join("");
  document.head.appendChild(st);

  var modal = document.createElement("div");
  modal.id = "yrWizModal";
  modal.innerHTML = [
    '<div class="wz-sheet">',
    '  <div class="wz-top">',
    '    <div><strong>Yangi telefon joylash</strong><span class="wz-step-txt" id="wzStepTxt">1-qadam / 4 — Rasmlar</span></div>',
    '    <button type="button" class="wz-cls" id="wzCloseBtn">&#10005;</button>',
    '  </div>',
    '  <div class="wz-bar"><div class="wz-bar-fill" id="wzBarFill"></div></div>',
    '  <div class="wz-body">',

    '    <div class="wz-pane on" data-s="1">',
    '      <h4 class="wz-h">Telefon rasmlarini qo\'shing</h4>',
    '      <p class="wz-sub">Galereyadan 1 tadan 5 tagacha tiniq rasm tanlang. Birinchi rasm asosiy bo\'ladi.</p>',
    '      <input type="file" id="wzFileInp" accept="image/*" multiple style="display:none">',
    '      <div class="wz-drop" id="wzDropBox">',
    '        <div class="wz-drop-ico">&#128247;</div>',
    '        <div class="wz-drop-t">Rasmlarni tanlash</div>',
    '        <div class="wz-drop-s">Bosib galereyadan yuklang (5 tagacha)</div>',
    '      </div>',
    '      <div class="wz-previews" id="wzPreviews"></div>',
    '      <div>',
    '        <label class="wz-lbl">Yoki rasm havolasi (ixtiyoriy)</label>',
    '        <input type="url" class="wz-inp" id="wzUrlInp" placeholder="https://...">',
    '      </div>',
    '    </div>',

    '    <div class="wz-pane" data-s="2">',
    '      <h4 class="wz-h">Brend va model nomi</h4>',
    '      <p class="wz-sub">Avval brendni tanlang, keyin telefon nomini yozing.</p>',
    '      <div class="wz-brands" id="wzBrands">',
    '        <button type="button" class="wz-br on" data-b="REDMI">Xiaomi / Redmi</button>',
    '        <button type="button" class="wz-br" data-b="SAMSUNG">Samsung</button>',
    '        <button type="button" class="wz-br" data-b="IPHONE">iPhone</button>',
    '        <button type="button" class="wz-br" data-b="AKSESUAR">Aksessuar</button>',
    '      </div>',
    '      <div>',
    '        <label class="wz-lbl">Model nomi va xotirasi</label>',
    '        <input type="text" class="wz-inp" id="wzNameInp" placeholder="Masalan: Redmi Note 13 Pro 8/256GB">',
    '      </div>',
    '    </div>',

    '    <div class="wz-pane" data-s="3">',
    '      <h4 class="wz-h">Narxini belgilang</h4>',
    '      <p class="wz-sub">Sotish narxini so\'mda kiriting.</p>',
    '      <input type="number" inputmode="numeric" class="wz-inp wz-price-big" id="wzPriceInp" placeholder="3450000">',
    '      <div class="wz-price-hint" id="wzPriceHint"></div>',
    '    </div>',

    '    <div class="wz-pane" data-s="4">',
    '      <h4 class="wz-h">Qisqa xususiyatlari</h4>',
    '      <p class="wz-sub">Xaridor bilishi kerak bo\'lgan asosiy ma\'lumotlar.</p>',
    '      <div>',
    '        <label class="wz-lbl">Ekran / Kamera / Batareya</label>',
    '        <input type="text" class="wz-inp" id="wzSpecsInp" placeholder="Masalan: 120Hz AMOLED, 200MP, 5000 mAh">',
    '      </div>',
    '      <div>',
    '        <label class="wz-lbl">Asosiy afzalligi</label>',
    '        <input type="text" class="wz-inp" id="wzPerksInp" placeholder="Masalan: Holati ideal, qutisi bor">',
    '      </div>',
    '      <div class="wz-preview-card" id="wzFinalPrev"></div>',
    '    </div>',

    '  </div>',
    '  <div class="wz-foot">',
    '    <button type="button" class="wz-btn wz-back" id="wzBackBtn">Orqaga</button>',
    '    <button type="button" class="wz-btn wz-next" id="wzNextBtn">Keyingi</button>',
    '  </div>',
    '</div>'
  ].join("");
  document.body.appendChild(modal);

  var step = 1;
  var selectedBrand = "REDMI";
  var photos = [];
  var titles = {
    1: "1-qadam / 4 — Rasmlar",
    2: "2-qadam / 4 — Brend va nom",
    3: "3-qadam / 4 — Narxi",
    4: "4-qadam / 4 — Tasdiqlash"
  };

  function fmtSum(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  }

  function cleanModelKey(raw) {
    return String(raw || "")
      .replace(/\b\d+\s*\/\s*\d+\s*gb\b/gi, "")
      .replace(/\b(128|256|512)\s*gb\b/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderPreviews() {
    var box = document.getElementById("wzPreviews");
    box.innerHTML = "";
    photos.forEach(function(src, i) {
      var div = document.createElement("div");
      div.className = "wz-pv";
      div.innerHTML = '<img src="' + src + '" alt=""><button type="button" class="wz-pv-del">&#10005;</button>';
      div.querySelector(".wz-pv-del").onclick = function() {
        photos.splice(i, 1);
        renderPreviews();
      };
      box.appendChild(div);
    });
  }

  function updateUI() {
    document.getElementById("wzStepTxt").textContent = titles[step];
    document.getElementById("wzBarFill").style.width = (step * 25) + "%";
    modal.querySelectorAll(".wz-pane").forEach(function(p) {
      p.classList.toggle("on", Number(p.getAttribute("data-s")) === step);
    });
    document.getElementById("wzBackBtn").style.visibility = step === 1 ? "hidden" : "visible";
    document.getElementById("wzNextBtn").textContent = step === 4 ? "E'lonni joylash" : "Keyingi";

    if (step === 4) {
      var nm = document.getElementById("wzNameInp").value.trim() || "Yangi telefon";
      var pr = parseInt(document.getElementById("wzPriceInp").value, 10) || 0;
      var imgSrc = photos[0] || document.getElementById("wzUrlInp").value.trim();
      document.getElementById("wzFinalPrev").innerHTML =
        (imgSrc ? '<img src="' + imgSrc + '" alt="">' : '') +
        '<div class="wz-preview-meta"><strong>' + nm + '</strong><span>' + fmtSum(pr) + '</span></div>';
    }
  }

  function openWizard() {
    step = 1;
    photos = [];
    selectedBrand = "REDMI";
    document.getElementById("wzUrlInp").value = "";
    document.getElementById("wzNameInp").value = "";
    document.getElementById("wzPriceInp").value = "";
    document.getElementById("wzPriceHint").textContent = "";
    document.getElementById("wzSpecsInp").value = "";
    document.getElementById("wzPerksInp").value = "";
    renderPreviews();
    modal.querySelectorAll(".wz-br").forEach(function(b) {
      b.classList.toggle("on", b.getAttribute("data-b") === "REDMI");
    });
    updateUI();
    modal.classList.add("open");
  }

  function publishItem() {
    var name = document.getElementById("wzNameInp").value.trim();
    var priceNum = parseInt(document.getElementById("wzPriceInp").value, 10) || 0;
    var specs = document.getElementById("wzSpecsInp").value.trim();
    var perks = document.getElementById("wzPerksInp").value.trim();
    var urlExtra = document.getElementById("wzUrlInp").value.trim();
    if (urlExtra && /^https?:\/\//i.test(urlExtra) && photos.indexOf(urlExtra) === -1) {
      photos.unshift(urlExtra);
    }

    var list = [];
    try { list = JSON.parse(localStorage.getItem(STORE_KEY) || "[]") || []; } catch (e) {}
    list.unshift({
      id: "s_" + Date.now(),
      brand: selectedBrand,
      name: name,
      priceNum: priceNum,
      tone: "#1F2026",
      accent: "#7000FF",
      specs: specs || perks || "Yangi kafolatlangan smartfon",
      perks: perks || specs || "Sifatli mahsulot"
    });
    localStorage.setItem(STORE_KEY, JSON.stringify(list));

    if (photos.length) {
      var cache = {};
      try { cache = JSON.parse(localStorage.getItem(IMG_CACHE_KEY) || "{}") || {}; } catch (e) {}
      cache[cleanModelKey(name)] = photos.slice(0, 5);
      localStorage.setItem(IMG_CACHE_KEY, JSON.stringify(cache));
    }

    modal.classList.remove("open");
    location.reload();
  }

  document.getElementById("wzDropBox").onclick = function() {
    document.getElementById("wzFileInp").click();
  };

  document.getElementById("wzFileInp").addEventListener("change", function(e) {
    var files = Array.prototype.slice.call(e.target.files || []);
    files.slice(0, 5 - photos.length).forEach(function(file) {
      var reader = new FileReader();
      reader.onload = function(ev) {
        if (photos.length < 5) {
          photos.push(ev.target.result);
          renderPreviews();
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  });

  document.getElementById("wzBrands").addEventListener("click", function(e) {
    var btn = e.target.closest(".wz-br");
    if (!btn) return;
    selectedBrand = btn.getAttribute("data-b");
    modal.querySelectorAll(".wz-br").forEach(function(b) { b.classList.remove("on"); });
    btn.classList.add("on");
  });

  document.getElementById("wzPriceInp").addEventListener("input", function(e) {
    var v = parseInt(e.target.value, 10) || 0;
    document.getElementById("wzPriceHint").textContent = v > 0 ? fmtSum(v) : "";
  });

  document.getElementById("wzCloseBtn").onclick = function() { modal.classList.remove("open"); };
  document.getElementById("wzBackBtn").onclick = function() {
    if (step > 1) { step--; updateUI(); }
  };
  document.getElementById("wzNextBtn").onclick = function() {
    if (step === 2 && !document.getElementById("wzNameInp").value.trim()) {
      alert("Iltimos, telefon nomini kiriting");
      return;
    }
    if (step === 3 && (parseInt(document.getElementById("wzPriceInp").value, 10) || 0) <= 0) {
      alert("Iltimos, narxini kiriting");
      return;
    }
    if (step < 4) {
      step++;
      updateUI();
    } else {
      publishItem();
    }
  };

  // Eski "+" tugmasini ushlab, yangi bosqichma-bosqich oynani ochish
  document.addEventListener("click", function(e) {
    var addBtn = e.target.closest("#hAddBtn");
    if (addBtn) {
      e.preventDefault();
      e.stopPropagation();
      openWizard();
    }
  }, true);
})();
