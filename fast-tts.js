(function(app) {
  if (!app) return;

  var TTS_MODEL = "gemini-3.8-flash-lite-tts"; // o'zbekchani qo'llaydi, streaming uchun tez
  var TTS_URL = "https://generativelanguage.googleapis.com/v1beta/models/" + TTS_MODEL + ":streamGenerateContent?alt=sse";
  var audioCtx = null;
  var sources = [];
  var playAt = 0;
  var activeSpkBtn = null;
  var ttsAbort = null;
  var speakToken = 0;
  var speakState = "idle"; // idle | loading | playing
  var speakTextKey = "";

  function getCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }

  // Tugma yoki mikrofon bosilganda chaqirilishi kerak
  app.unlockAudio = function() {
    var ctx = getCtx();
    if (ctx.state !== "running") ctx.resume().catch(function() {});
  };

  app.stopSpeak = function() {
    speakToken++;
    speakState = "idle";
    speakTextKey = "";
    if (ttsAbort) {
      try { ttsAbort.abort(); } catch (e) {}
      ttsAbort = null;
    }
    sources.forEach(function(src) { try { src.stop(); } catch (e) {} });
    sources = [];
    playAt = 0;
    if (activeSpkBtn) {
      activeSpkBtn.classList.remove("on", "loading");
      activeSpkBtn.innerHTML = app.IC.SPK;
      activeSpkBtn = null;
    }
  };

  app.bindSpeakBtn = function(btn, txt) {
    if (!btn || !txt) return;
    if (speakState === "idle" || speakTextKey !== txt) return;
    activeSpkBtn = btn;
    if (speakState === "loading") {
      btn.classList.add("loading");
      btn.innerHTML = app.IC.DOTS_SM;
    } else if (speakState === "playing") {
      btn.classList.remove("loading");
      btn.classList.add("on");
      btn.innerHTML = app.IC.SPK_STOP;
    }
  };

  function base64ToBytes(b64) {
    var bin = atob(b64);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  // Matnni tezkor o'qish uchun qisqa bo'laklarga ajratish
  // 1-bo'lak eng qisqa (~90 belgi) -> 2-3 soniyada darhol gapira boshlaydi
  function splitIntoChunks(text) {
    var clean = String(text || "")
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`#•>]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!clean) return [];

    var rawParts = clean.split(/(?<=[.!?])\s+|\n+/);
    var chunks = [];
    var buf = "";

    for (var i = 0; i < rawParts.length; i++) {
      var part = rawParts[i].trim();
      if (!part) continue;

      if (chunks.length === 0 && !buf && part.length > 110) {
        var commaIdx = part.search(/[,;:]\s/);
        if (commaIdx > 25 && commaIdx < 105) {
          chunks.push(part.slice(0, commaIdx + 1).trim());
          part = part.slice(commaIdx + 1).trim();
        }
      }

      var limit = chunks.length === 0 ? 115 : 260;
      if (buf && (buf.length + part.length + 1) > limit) {
        chunks.push(buf.trim());
        buf = part;
      } else {
        buf = buf ? (buf + " " + part) : part;
      }
    }
    if (buf.trim()) chunks.push(buf.trim());
    return chunks;
  }

  function setPlaying() {
    if (speakState === "playing") return;
    speakState = "playing";
    if (activeSpkBtn) {
      activeSpkBtn.classList.remove("loading");
      activeSpkBtn.classList.add("on");
      activeSpkBtn.innerHTML = app.IC.SPK_STOP;
    }
  }

  // PCM 16-bit, 24 kHz bo'lakni navbatga qo'yib, uzilishsiz ijro etadi
  function schedulePcm(bytes) {
    var ctx = getCtx();
    var view = new DataView(bytes.buffer);
    var n = bytes.length >> 1;
    if (!n) return;
    var buffer = ctx.createBuffer(1, n, 24000);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < n; i++) data[i] = view.getInt16(i * 2, true) / 32768;
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);
    var start = Math.max(playAt, ctx.currentTime + 0.05);
    src.start(start);
    playAt = start + buffer.duration;
    sources.push(src);
    src.onended = function() {
      var k = sources.indexOf(src);
      if (k !== -1) sources.splice(k, 1);
    };
    setPlaying();
  }

  // Bitta matn bo'lagini streaming orqali oladi
  async function streamChunk(text, sig, myToken) {
    var keys = app.KEYS.GEM_LIST;
    var lastError = "kalit topilmadi";
    for (var k = 0; k < keys.length; k++) {
      var kIdx = ((app.gemIdx || 0) + k) % keys.length;
      var t0 = performance.now();
      var res = await fetch(TTS_URL, {
        method: "POST",
        signal: sig,
        headers: { "Content-Type": "application/json", "x-goog-api-key": keys[kIdx] },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: text }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { voice: "Aoede" } }
          }
        })
      });
      if (!res.ok) {
        lastError = res.status + " " + (await res.text()).slice(0, 300);
        console.warn("TTS xatosi:", lastError);
        if (res.status === 429 || res.status >= 500) continue;
        break;
      }
      app.gemIdx = kIdx;
      var reader = res.body.getReader();
      var decoder = new TextDecoder();
      var pending = "";
      var carry = null;
      var got = false;
      while (true) {
        var r = await reader.read();
        if (myToken !== speakToken) return;
        pending += r.done ? decoder.decode() + "\n" : decoder.decode(r.value, { stream: true });
        var lines = pending.split("\n");
        pending = lines.pop();
        for (var i = 0; i < lines.length; i++) {
          if (lines[i].indexOf("data:") !== 0) continue;
          var d = JSON.parse(lines[i].slice(5));
          var parts = (d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || [];
          for (var j = 0; j < parts.length; j++) {
            if (!parts[j].inlineData || !parts[j].inlineData.data) continue;
            var bytes = base64ToBytes(parts[j].inlineData.data);
            if (carry !== null) {
              var joined = new Uint8Array(bytes.length + 1);
              joined[0] = carry;
              joined.set(bytes, 1);
              bytes = joined;
              carry = null;
            }
            if (bytes.length % 2) {
              carry = bytes[bytes.length - 1];
              bytes = bytes.slice(0, bytes.length - 1);
            }
            if (!got) console.log("Birinchi ovoz: " + Math.round(performance.now() - t0) + " ms");
            got = true;
            schedulePcm(bytes);
          }
        }
        if (r.done) break;
      }
      if (got) return;
      lastError = "ovoz qaytmadi";
    }
    throw new Error(lastError);
  }

  app.speakText = async function(txt, btn) {
    if (btn && activeSpkBtn === btn) {
      app.stopSpeak();
      return;
    }
    app.stopSpeak();
    if (navigator.onLine === false) {
      app.showToast("Ovozda o'qish uchun internet kerak");
      return;
    }
    var chunks = splitIntoChunks(txt);
    if (!chunks.length) return;
    app.unlockAudio();

    var myToken = ++speakToken;
    speakState = "loading";
    speakTextKey = txt;
    activeSpkBtn = btn || null;
    if (activeSpkBtn) {
      activeSpkBtn.classList.add("loading");
      activeSpkBtn.innerHTML = app.IC.DOTS_SM;
    }
    ttsAbort = app.makeAbort();
    var sig = ttsAbort.signal;

    try {
      for (var i = 0; i < chunks.length; i++) {
        await streamChunk(chunks[i], sig, myToken);
        if (myToken !== speakToken) return;
      }
      var left = Math.max(0, playAt - getCtx().currentTime);
      setTimeout(function() {
        if (myToken === speakToken) app.stopSpeak();
      }, left * 1000 + 200);
    } catch (e) {
      if (myToken !== speakToken) return;
      console.warn(e);
      app.stopSpeak();
      app.showToast("Ovoz xatosi: " + String(e.message).slice(0, 80));
    }
  };
})(window.YR);
