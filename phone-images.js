(function() {
  var CACHE_KEY = "yr_phone_imgs_cache_v2";
  var CFG_KEY = "yr_phone_imgs_cfg_v1";

  var st = document.createElement("style");
  st.textContent = [
    ".ph-img{position:relative;overflow:hidden;padding:4px;background:#FFF!important}",
    ".ph-real-img{width:100%;height:100%;object-fit:contain;border-radius:8px;display:block;animation:none!important}",
    ".ph-cnt-tag{position:absolute;right:5px;bottom:5px;background:rgba(15,16,18,.72);color:#FFF;font-size:9px;font-weight:700;padding:2px 6px;border-radius:6px;backdrop-filter:blur(6px)}",
    ".gal-wrap{width:100%;display:flex;flex-direction:column;gap:8px;align-items:center}",
    ".gal-main-box{position:relative;width:100%;height:195px;display:flex;align-items:center;justify-content:center;background:#FFF;border-radius:12px;overflow:hidden;border:1px solid rgba(0,0,0,.06)}",
    ".gal-main-img{max-width:95%;max-height:95%;object-fit:contain;transition:opacity .2s}",
    ".gal-nav{position:absolute;top:50%;transform:translateY(-50%);width:30px;height:30px;border:none;border-radius:8px;background:rgba(15,16,18,.68);color:#FFF;font-weight:700;cursor:pointer}",
    ".gal-prev{left:6px}.gal-next{right:6px}",
    ".gal-thumbs{display:flex;gap:6px;overflow-x:auto;max-width:100%;padding:2px 0;scrollbar-width:none}",
    ".gal-thumbs::-webkit-scrollbar{display:none}",
    ".gal-th{width:46px;height:46px;border-radius:9px;border:2px solid rgba(0,0,0,.08);background:#FFF;padding:2px;cursor:pointer;flex-shrink:0;object-fit:contain}",
    ".gal-th.on{border-color:#0D0D0D}",
    ".gal-tools{display:flex;gap:6px;width:100%;justify-content:space-between}",
    ".gal-tbtn{flex:1;padding:6px 8px;border:1px solid rgba(0,0,0,.1);background:rgba(255,255,255,.88);border-radius:9px;font-size:10.5px;font-weight:700;color:#1B1A18;cursor:pointer}"
  ].join("");
  document.head.appendChild(st);

  // Tayyor real smartfon rasmlari (GSMArena rasmiy katalog CDN)
  var BUILTIN_GALLERY = {
    "redmi note 14 pro": [
      "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-14-pro-5g.jpg",
      "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-14-pro-5g-1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-14-pro-5g-2.jpg"
    ],
    "samsung galaxy a55 5g": [
      "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a55.jpg",
      "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-a55-2.jpg"
    ],
    "iphone 15 pro": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-2.jpg"
    ],
    "xiaomi 14t": [
      "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14t.jpg",
      "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-14t-1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-14t-2.jpg"
    ],
    "samsung galaxy s24 ultra": [
      "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g-sm-s928-stylus.jpg",
      "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-5g-sm-s928-1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-5g-sm-s928-2.jpg"
    ],
    "iphone 13": [
      "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-1.jpg",
      "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-13-2.jpg"
    ],
    "airpods pro 2": [
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MTJV3?wid=600&hei=600&fmt=jpeg&qlt=90",
      "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MTJV3_AV1?wid=600&hei=600&fmt=jpeg&qlt=90"
    ]
  };

  function loadObj(k) {
    try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; }
  }
  function saveObj(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  var imgCache = loadObj(CACHE_KEY);
  var pending = {};

  function cleanModelName(raw) {
    return String(raw || "")
      .replace(/\b\d+\s*\/\s*\d+\s*gb\b/gi, "")
      .replace(/\b(128|256|512)\s*gb\b/gi, "")
      .replace(/\(yangi\)|\(usb-c\)|titanium|leica/gi, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function findBuiltin(cleanName) {
    var low = cleanName.toLowerCase();
    var keys = Object.keys(BUILTIN_GALLERY);
    for (var i = 0; i < keys.length; i++) {
      if (low.indexOf(keys[i]) !== -1 || keys[i].indexOf(low) !== -1) {
        return BUILTIN_GALLERY[keys[i]].slice();
      }
    }
    return [];
  }

  function getOfficialSites(name) {
    var s = name.toLowerCase();
    if (s.indexOf("redmi") !== -1 || s.indexOf("xiaomi") !== -1 || s.indexOf("poco") !== -1) {
      return "site:mi.com OR site:xiaomi.com OR site:gsmarena.com";
    }
    if (s.indexOf("samsung") !== -1 || s.indexOf("galaxy") !== -1) {
      return "site:samsung.com OR site:gsmarena.com";
    }
    if (s.indexOf("iphone") !== -1 || s.indexOf("airpods") !== -1 || s.indexOf("apple") !== -1) {
      return "site:apple.com OR site:gsmarena.com";
    }
    return "site:mi.com OR site:samsung.com OR site:apple.com OR site:gsmarena.com";
  }

  function fetchOfficialGoogle(modelName) {
    var cfg = loadObj(CFG_KEY);
    if (!cfg.key || !cfg.cx) return Promise.resolve([]);
    var q = modelName + " (" + getOfficialSites(modelName) + ")";
    var url = "https://www.googleapis.com/customsearch/v1?key=" + encodeURIComponent(cfg.key) +
      "&cx=" + encodeURIComponent(cfg.cx) +
      "&searchType=image&num=5&imgType=photo&q=" + encodeURIComponent(q);

    return fetch(url)
      .then(function(r) { return r.json(); })
      .then(function(d) {
        if (!d || !Array.isArray(d.items)) return [];
        return d.items.map(function(it) { return it.link; }).filter(Boolean).slice(0, 5);
      })
      .catch(function() { return []; });
  }

  function fetchWikipedia(modelName) {
    var url = "https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=5" +
      "&gsrsearch=" + encodeURIComponent(modelName) +
      "&prop=pageimages&piprop=thumbnail&pithumbsize=600&format=json&origin=*";

    return fetch(url)
      .then(function(r) { return r.json(); })
      .then(function(d) {
        var pages = d && d.query && d.query.pages ? Object.values(d.query.pages) : [];
        var urls = [];
        pages.forEach(function(p) {
          if (p.thumbnail && p.thumbnail.source) urls.push(p.thumbnail.source);
        });
        return urls.slice(0, 5);
      })
      .catch(function() { return []; });
  }

  function fetchWikimedia(modelName) {
    var url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=6" +
      "&gsrsearch=" + encodeURIComponent(modelName + " filetype:bitmap") +
      "&prop=imageinfo&iiprop=url&iiurlwidth=600&format=json&origin=*";

    return fetch(url)
      .then(function(r) { return r.json(); })
      .then(function(d) {
        var pages = d && d.query && d.query.pages ? Object.values(d.query.pages) : [];
        var urls = [];
        pages.forEach(function(p) {
          var info = p.imageinfo && p.imageinfo[0];
          var u = info && (info.thumburl || info.url);
          if (u && !/\.svg($|\?)/i.test(u)) urls.push(u);
        });
        return urls.slice(0, 5);
      })
      .catch(function() { return []; });
  }

  function getPhoneImages(rawName, forceRefresh) {
    var key = cleanModelName(rawName);
    if (!key) return Promise.resolve([]);
    if (!forceRefresh && Array.isArray(imgCache[key]) && imgCache[key].length) {
      return Promise.resolve(imgCache[key]);
    }
    if (pending[key]) return pending[key];

    pending[key] = fetchOfficialGoogle(key)
      .then(function(urls) {
        if (urls && urls.length) return urls;
        var built = findBuiltin(key);
        if (built.length) return built;
        return fetchWikipedia(key).then(function(wUrls) {
          if (wUrls && wUrls.length) return wUrls;
          return fetchWikimedia(key);
        });
      })
      .then(function(urls) {
        delete pending[key];
        if (urls && urls.length) {
          imgCache[key] = urls;
          saveObj(CACHE_KEY, imgCache);
        }
        return urls || [];
      })
      .catch(function() {
        delete pending[key];
        return [];
      });

    return pending[key];
  }

  function tryLoadSequential(imgEl, urls, idx, onSuccess) {
    if (!urls || idx >= urls.length) return;
    imgEl.onload = function() { if (onSuccess) onSuccess(idx); };
    imgEl.onerror = function() { tryLoadSequential(imgEl, urls, idx + 1, onSuccess); };
    imgEl.src = urls[idx];
  }

  function applyCardImage(card) {
    var nmEl = card.querySelector(".ph-nm");
    var imgBox = card.querySelector(".ph-img");
    if (!nmEl || !imgBox) return;
    var name = nmEl.textContent.trim();
    if (!name || imgBox.getAttribute("data-loaded-name") === name) return;
    imgBox.setAttribute("data-loaded-name", name);

    getPhoneImages(name, false).then(function(urls) {
      if (!urls.length) return;
      var img = document.createElement("img");
      img.className = "ph-real-img";
      img.alt = name;
      tryLoadSequential(img, urls, 0, function() {
        imgBox.innerHTML = "";
        imgBox.appendChild(img);
        if (urls.length > 1) {
          var tag = document.createElement("span");
          tag.className = "ph-cnt-tag";
          tag.textContent = "1/" + urls.length;
          imgBox.appendChild(tag);
        }
      });
    });
  }

  function renderDetailGallery(detBox, rawName, urls) {
    var key = cleanModelName(rawName);
    var idx = 0;

    var wrap = document.createElement("div");
    wrap.className = "gal-wrap";

    if (urls.length) {
      var mainBox = document.createElement("div");
      mainBox.className = "gal-main-box";
      var mainImg = document.createElement("img");
      mainImg.className = "gal-main-img";
      mainImg.src = urls[0];
      mainImg.alt = rawName;
      mainBox.appendChild(mainImg);

      var thumbs = document.createElement("div");
      thumbs.className = "gal-thumbs";

      function showAt(i) {
        idx = (i + urls.length) % urls.length;
        mainImg.src = urls[idx];
        thumbs.querySelectorAll(".gal-th").forEach(function(t, k) {
          t.classList.toggle("on", k === idx);
        });
      }

      if (urls.length > 1) {
        var prev = document.createElement("button");
        prev.type = "button";
        prev.className = "gal-nav gal-prev";
        prev.textContent = "‹";
        prev.onclick = function() { showAt(idx - 1); };

        var next = document.createElement("button");
        next.type = "button";
        next.className = "gal-nav gal-next";
        next.textContent = "›";
        next.onclick = function() { showAt(idx + 1); };

        mainBox.appendChild(prev);
        mainBox.appendChild(next);

        urls.forEach(function(u, i) {
          var th = document.createElement("img");
          th.className = "gal-th" + (i === 0 ? " on" : "");
          th.src = u;
          th.onerror = function() { th.style.display = "none"; };
          th.onclick = function() { showAt(i); };
          thumbs.appendChild(th);
        });
      }

      wrap.appendChild(mainBox);
      if (urls.length > 1) wrap.appendChild(thumbs);
    }

    var tools = document.createElement("div");
    tools.className = "gal-tools";

    var btnApi = document.createElement("button");
    btnApi.type = "button";
    btnApi.className = "gal-tbtn";
    btnApi.textContent = "🌐 Rasmiy qidiruv sozlash";
    btnApi.onclick = function() {
      var cfg = loadObj(CFG_KEY);
      var k = prompt("Google Custom Search API Key kiriting:", cfg.key || "");
      if (k === null) return;
      var cx = prompt("Search Engine ID (CX) kiriting:", cfg.cx || "");
      if (cx === null) return;
      saveObj(CFG_KEY, { key: k.trim(), cx: cx.trim() });
      getPhoneImages(rawName, true).then(function(newUrls) {
        if (newUrls.length) renderDetailGallery(detBox, rawName, newUrls);
      });
    };

    var btnManual = document.createElement("button");
    btnManual.type = "button";
    btnManual.className = "gal-tbtn";
    btnManual.textContent = "📷 4-5 ta rasm havolasi";
    btnManual.onclick = function() {
      var cur = (imgCache[key] || []).join(", ");
      var val = prompt(rawName + " uchun 4-5 ta rasm URL manzilini vergul bilan kiriting:", cur);
      if (!val) return;
      var list = val.split(/[\s,]+/).filter(function(x) { return /^https?:\/\//i.test(x); }).slice(0, 5);
      if (!list.length) return;
      imgCache[key] = list;
      saveObj(CACHE_KEY, imgCache);
      renderDetailGallery(detBox, rawName, list);
      scanAllCards(true);
    };

    tools.appendChild(btnApi);
    tools.appendChild(btnManual);
    wrap.appendChild(tools);

    detBox.innerHTML = "";
    detBox.appendChild(wrap);
  }

  function checkDetailModal() {
    var detBox = document.getElementById("detImgBox");
    var detTitle = document.getElementById("detTitle");
    if (!detBox || !detTitle) return;
    var name = detTitle.textContent.trim();
    if (!name || detBox.getAttribute("data-gal-name") === name) return;
    detBox.setAttribute("data-gal-name", name);

    getPhoneImages(name, false).then(function(urls) {
      if (detTitle.textContent.trim() === name) {
        renderDetailGallery(detBox, name, urls);
      }
    });
  }

  function scanAllCards(reset) {
    document.querySelectorAll("#stGrid .ph-card").forEach(function(card) {
      if (reset) {
        var box = card.querySelector(".ph-img");
        if (box) box.removeAttribute("data-loaded-name");
      }
      applyCardImage(card);
    });
  }

  var grid = document.getElementById("stGrid");
  if (grid && typeof MutationObserver !== "undefined") {
    new MutationObserver(function() { scanAllCards(false); })
      .observe(grid, { childList: true, subtree: true });
  }

  var detTitleEl = document.getElementById("detTitle");
  if (detTitleEl && typeof MutationObserver !== "undefined") {
    new MutationObserver(function() {
      var box = document.getElementById("detImgBox");
      if (box) box.removeAttribute("data-gal-name");
      checkDetailModal();
    }).observe(detTitleEl, { childList: true, characterData: true, subtree: true });
  }

  scanAllCards(false);
})();
      
