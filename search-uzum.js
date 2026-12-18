(function() {
  var STORE_KEY = "yr_pro_market_items_v10";
  var HIST_KEY = "yr_search_history_v1";

  var POPULAR = [
    "iPhone 15 Pro",
    "iPhone 13",
    "Samsung Galaxy A55",
    "Samsung Galaxy S24 Ultra",
    "Redmi Note 14 Pro",
    "Xiaomi 14T",
    "AirPods Pro 2"
  ];

  var st = document.createElement("style");
  st.textContent = [
    "#uzSearchDrop{display:none;position:fixed;left:0;right:0;top:0;bottom:0;z-index:175;background:#FFFFFF;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}",
    "#uzSearchDrop.open{display:flex}",
    ".uzs-top{display:flex;align-items:center;gap:7px;padding:10px 10px;border-bottom:1px solid #F0F1F4;background:#FFFFFF;flex-shrink:0}",
    ".uzs-back{width:34px;height:34px;border:none;border-radius:11px;background:#F2F4F7;color:#1F2026;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}",
    ".uzs-back::after{content:'';width:9px;height:9px;border-left:2.3px solid #1F2026;border-bottom:2.3px solid #1F2026;transform:rotate(45deg);margin-left:3px}",

    ".uzs-box{flex:1;display:flex;align-items:center;gap:6px;background:#F2F4F7;border-radius:20px;padding:0 5px 0 13px;height:40px;min-width:0}",
    ".uzs-inp{flex:1;min-width:0;border:none;background:transparent;font-size:14.5px;color:#1F2026;outline:none}",
    ".uzs-inp::-webkit-search-cancel-button,.uzs-inp::-webkit-search-decoration{display:none;-webkit-appearance:none}",

    /* Yashil kattaroq lupa (qidirish tugmasi) */
    ".uzs-lupa{width:32px;height:32px;border:none;border-radius:50%;background:transparent;color:#12B76A;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .12s}",
    ".uzs-lupa:active{transform:scale(.88)}",

    /* O'zining oddiy mikrofoni (strelkaning chap yonida) */
    ".uzs-mic{width:36px;height:36px;border:none;border-radius:50%;background:rgba(0,0,0,.04);color:#1B1A18;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .12s,background .15s}",
    ".uzs-mic:active{transform:scale(.9)}",
    ".uzs-mic.rec{background:#E53935;color:#FFFFFF;animation:uzMicPulse 1s infinite}",
    "@keyframes uzMicPulse{0%,100%{box-shadow:0 0 0 0 rgba(229,57,53,.45)}50%{box-shadow:0 0 0 7px rgba(229,57,53,0)}}",

    /* AI ga yuboradigan strelka tugmasi (o'zining qora uslubi) */
    ".uzs-ai-go{width:36px;height:36px;border:none;border-radius:50%;background:#D5D7DC;color:#FFFFFF;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:transform .12s,background .15s}",
    ".uzs-ai-go.ready{background:#1F2026}",
    ".uzs-ai-go:active{transform:scale(.9)}",

    ".uzs-body{flex:1 1 auto;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:6px 0 24px}",
    ".uzs-row{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #F7F8FA;cursor:pointer}",
    ".uzs-row:active{background:#F5F6F8}",
    ".uzs-ico{width:22px;height:22px;color:#8C919B;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}",
    ".uzs-txt{flex:1;min-width:0;font-size:15px;color:#1F2026;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".uzs-txt b{font-weight:700;color:#0E9F5B}",
    ".uzs-del{width:28px;height:28px;border:none;background:transparent;color:#98A2B3;font-size:18px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0}",

    ".uzs-sep{height:8px;background:#F4F5F8;margin:4px 0}",
    ".uzs-cat-title{padding:10px 16px 4px;font-size:12px;font-weight:700;color:#6E737D;text-transform:uppercase;letter-spacing:.3px}",
    ".uzs-prod{display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid #F7F8FA;cursor:pointer}",
    ".uzs-prod:active{background:#F5F6F8}",
    ".uzs-pimg{width:46px;height:46px;border-radius:10px;background:#F2F4F7;display:inline-flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}",
    ".uzs-pinfo{flex:1;min-width:0}",
    ".uzs-pnm{font-size:14.5px;font-weight:600;color:#1F2026;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".uzs-ppr{font-size:13px;font-weight:700;color:#0E9F5B;margin-top:2px}",
    ".uzs-arr{color:#98A2B3;font-size:18px;flex-shrink:0}"
  ].join("");
  document.head.appendChild(st);

  var panel = document.createElement("div");
  panel.id = "uzSearchDrop";
  panel.innerHTML = [
    '<div class="uzs-top">',
    '  <button type="button" class="uzs-back" id="uzsBackBtn" title="Yopish"></button>',
    '  <div class="uzs-box">',
    '    <input type="text" class="uzs-inp" id="uzsInp" placeholder="Mahsulotlar qidirish...">',
    '    <button type="button" class="uzs-lupa" id="uzsLupaBtn" title="Qidirish"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg></button>',
    '  </div>',
    '  <button type="button" class="uzs-mic" id="uzsMicBtn" title="Ovoz bilan yozish"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg></button>',
    '  <button type="button" class="uzs-ai-go" id="uzsAiGoBtn" title="AI dan so\'rash"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg></button>',
    '</div>',
    '<div class="uzs-body" id="uzsBody"></div>'
  ].join("");
  document.body.appendChild(panel);

  var uzsInp = document.getElementById("uzsInp");
  var uzsLupa = document.getElementById("uzsLupaBtn");
  var uzsMic = document.getElementById("uzsMicBtn");
  var uzsAiGo = document.getElementById("uzsAiGoBtn");
  var uzsBody = document.getElementById("uzsBody");

  var rec = null;
  var isRecording = false;

  function fmtSum(n) {
    return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  }

  function loadJSON(k, fb) {
    try {
      var d = JSON.parse(localStorage.getItem(k) || "null");
      if (Array.isArray(d)) return d;
    } catch (e) {}
    return fb;
  }

  function saveHistory(q) {
    q = (q || "").trim();
    if (!q) return;
    var h = loadJSON(HIST_KEY, []).filter(function(x) { return x.toLowerCase() !== q.toLowerCase(); });
    h.unshift(q);
    try { localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(0, 8))); } catch (e) {}
  }

  function removeHistory(q) {
    var h = loadJSON(HIST_KEY, []).filter(function(x) { return x !== q; });
    try { localStorage.setItem(HIST_KEY, JSON.stringify(h)); } catch (e) {}
  }

  function highlight(text, q) {
    if (!q) return text;
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i === -1) return text;
    return text.slice(0, i) + "<b>" + text.slice(i, i + q.length) + "</b>" + text.slice(i + q.length);
  }

  function stopVoice() {
    if (rec && isRecording) {
      try { rec.stop(); } catch (e) {}
    }
    isRecording = false;
    uzsMic.classList.remove("rec");
  }

  function applyQueryToStore(q) {
    stopVoice();
    saveHistory(q);
    panel.classList.remove("open");
    var mainInp = document.getElementById("mkSearchInp");
    if (mainInp) {
      mainInp.value = q;
      mainInp.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  function updateAiBtn() {
    uzsAiGo.classList.toggle("ready", (uzsInp.value || "").trim().length > 0);
  }

  function renderSuggestions(q) {
    var query = (q || "").trim();
    var ql = query.toLowerCase();
    updateAiBtn();

    var hist = loadJSON(HIST_KEY, []);
    var items = loadJSON(STORE_KEY, []);
    var html = [];

    var matchedHist = hist.filter(function(x) { return !ql || x.toLowerCase().indexOf(ql) !== -1; });
    matchedHist.slice(0, 3).forEach(function(h) {
      html.push(
        '<div class="uzs-row" data-q="' + h.replace(/"/g, "&quot;") + '">' +
        '  <span class="uzs-ico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg></span>' +
        '  <span class="uzs-txt">' + highlight(h, query) + '</span>' +
        '  <button type="button" class="uzs-del" data-del="' + h.replace(/"/g, "&quot;") + '">&times;</button>' +
        '</div>'
      );
    });

    var pool = POPULAR.slice();
    items.forEach(function(it) {
      if (it && it.name && pool.indexOf(it.name) === -1) pool.push(it.name);
    });
    var matchedPop = pool.filter(function(x) {
      if (matchedHist.indexOf(x) !== -1) return false;
      return !ql || x.toLowerCase().indexOf(ql) !== -1;
    });
    matchedPop.slice(0, 6).forEach(function(p) {
      html.push(
        '<div class="uzs-row" data-q="' + p.replace(/"/g, "&quot;") + '">' +
        '  <span class="uzs-ico"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>' +
        '  <span class="uzs-txt">' + highlight(p, query) + '</span>' +
        '</div>'
      );
    });

    var matchedItems = items.filter(function(it) {
      if (!ql) return true;
      var hay = ((it.name || "") + " " + (it.brand || "") + " " + (it.specs || "")).toLowerCase();
      return hay.indexOf(ql) !== -1;
    });

    if (matchedItems.length) {
      html.push('<div class="uzs-sep"></div>');
      html.push('<div class="uzs-cat-title">' + (ql ? "Mos smartfonlar" : "Ommabop smartfonlar") + '</div>');
      matchedItems.slice(0, 6).forEach(function(it) {
        html.push(
          '<div class="uzs-prod" data-q="' + (it.name || "").replace(/"/g, "&quot;") + '">' +
          '  <span class="uzs-pimg">&#128241;</span>' +
          '  <div class="uzs-pinfo">' +
          '    <div class="uzs-pnm">' + highlight(it.name || "", query) + '</div>' +
          '    <div class="uzs-ppr">' + fmtSum(it.priceNum) + '</div>' +
          '  </div>' +
          '  <span class="uzs-arr">&#8250;</span>' +
          '</div>'
        );
      });
    }

    uzsBody.innerHTML = html.join("");
  }

  function openSearch() {
    var mainInp = document.getElementById("mkSearchInp");
    uzsInp.value = mainInp ? (mainInp.value || "") : "";
    panel.classList.add("open");
    renderSuggestions(uzsInp.value);
    setTimeout(function() { uzsInp.focus(); }, 60);
  }

  document.getElementById("uzsBackBtn").onclick = function() {
    stopVoice();
    panel.classList.remove("open");
  };

  uzsLupa.onclick = function() {
    applyQueryToStore(uzsInp.value);
  };

  uzsMic.onclick = function() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      if (window.YR && typeof window.YR.showToast === "function") {
        window.YR.showToast("Bu brauzerda ovozli yozish qo'llab-quvvatlanmaydi");
      }
      return;
    }
    if (isRecording) {
      stopVoice();
      return;
    }
    try {
      rec = new SR();
      rec.lang = "uz-UZ";
      rec.interimResults = true;
      rec.continuous = false;

      rec.onstart = function() {
        isRecording = true;
        uzsMic.classList.add("rec");
      };
      rec.onresult = function(e) {
        var txt = "";
        for (var i = 0; i < e.results.length; i++) {
          txt += e.results[i][0].transcript;
        }
        uzsInp.value = txt.trim();
        renderSuggestions(uzsInp.value);
      };
      rec.onerror = function() { stopVoice(); };
      rec.onend = function() {
        isRecording = false;
        uzsMic.classList.remove("rec");
      };
      rec.start();
    } catch (e) {
      stopVoice();
    }
  };

  uzsInp.addEventListener("input", function() {
    renderSuggestions(uzsInp.value);
  });

  uzsInp.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      applyQueryToStore(uzsInp.value);
    }
  });

  uzsAiGo.onclick = function() {
    stopVoice();
    var txt = (uzsInp.value || "").trim();
    saveHistory(txt);
    panel.classList.remove("open");
    var drawer = document.getElementById("yrCornerChatDrawer");
    if (drawer) drawer.classList.add("open");
    if (txt && window.YR && typeof window.YR.sendMessage === "function") {
      if (typeof window.YR.unlockAudio === "function") window.YR.unlockAudio();
      window.YR.sendMessage(txt, { fromVoice: true });
    }
  };

  uzsBody.addEventListener("click", function(e) {
    var delBtn = e.target.closest(".uzs-del");
    if (delBtn) {
      e.stopPropagation();
      removeHistory(delBtn.getAttribute("data-del"));
      renderSuggestions(uzsInp.value);
      return;
    }
    var row = e.target.closest("[data-q]");
    if (row) {
      applyQueryToStore(row.getAttribute("data-q"));
    }
  });

  document.addEventListener("focusin", function(e) {
    if (e.target && e.target.id === "mkSearchInp") {
      e.target.blur();
      openSearch();
    }
  }, true);

  document.addEventListener("click", function(e) {
    if (e.target && e.target.id === "mkSearchInp") {
      e.preventDefault();
      e.stopPropagation();
      openSearch();
    }
  }, true);
})();
    
