(function(app) {
  if (!app) return;

  var player = document.getElementById("yrPlayer") || new Audio();
  var SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
  var audioUnlocked = false;
  var activeSpkBtn = null;
  var currentAudioUrl = null;
  var ttsAbort = null;
  var speakToken = 0;
  var speakState = "idle"; // idle | loading | playing
  var speakTextKey = "";

  app.unlockAudio = function() {
    if (audioUnlocked) return;
    if (speakState === "playing") {
      audioUnlocked = true;
      return;
    }
    try {
      player.muted = true;
      player.src = SILENT_WAV;
      var p = player.play();
      if (p && p.then) {
        p.then(function() {
          player.pause();
          player.currentTime = 0;
          player.muted = false;
          audioUnlocked = true;
        }).catch(function() {
          player.muted = false;
        });
      } else {
        player.muted = false;
        audioUnlocked = true;
      }
    } catch (e) {
      player.muted = false;
    }
  };

  function setupMediaSession(state) {
    if (!("mediaSession" in navigator)) return;
    try {
      if (state === "playing" || state === "paused") {
        if (typeof MediaMetadata !== "undefined") {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: "Yordamchi",
            artist: "Mustafo Art Lab",
            album: "Ovozli javob"
          });
        }
        navigator.mediaSession.playbackState = state;
        navigator.mediaSession.setActionHandler("play", function() {
          player.play().catch(function() {});
          navigator.mediaSession.playbackState = "playing";
        });
        navigator.mediaSession.setActionHandler("pause", function() {
          player.pause();
          navigator.mediaSession.playbackState = "paused";
        });
        navigator.mediaSession.setActionHandler("stop", function() {
          app.stopSpeak();
        });
      } else {
        navigator.mediaSession.playbackState = "none";
      }
    } catch (e) {}
  }

  app.stopSpeak = function() {
    speakToken++;
    speakState = "idle";
    speakTextKey = "";
    if (ttsAbort) {
      try { ttsAbort.abort(); } catch (e) {}
      ttsAbort = null;
    }
    try {
      player.pause();
      player.currentTime = 0;
      player.onended = null;
      player.onerror = null;
    } catch (e) {}
    if (currentAudioUrl) {
      try { URL.revokeObjectURL(currentAudioUrl); } catch (e) {}
      currentAudioUrl = null;
    }
    if (activeSpkBtn) {
      activeSpkBtn.classList.remove("on", "loading");
      activeSpkBtn.innerHTML = app.IC.SPK;
      activeSpkBtn = null;
    }
    setupMediaSession("none");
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

  function pcm16ToWavBlob(pcmBytes, sampleRate) {
    var sr = sampleRate || 24000;
    var buf = new ArrayBuffer(44 + pcmBytes.length);
    var v = new DataView(buf);
    function ws(off, str) {
      for (var i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i));
    }
    ws(0, "RIFF");
    v.setUint32(4, 36 + pcmBytes.length, true);
    ws(8, "WAVE");
    ws(12, "fmt ");
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, sr, true);
    v.setUint32(28, sr * 2, true);
    v.setUint16(32, 2, true);
    v.setUint16(34, 16, true);
    ws(36, "data");
    v.setUint32(40, pcmBytes.length, true);
    new Uint8Array(buf, 44).set(pcmBytes);
    return new Blob([buf], { type: "audio/wav" });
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
    return chunks.slice(0, 14);
  }

  function fetchGeminiChunk(chunkText, sig) {
    var keys = app.KEYS.GEM_LIST;
    var tries = [];
    for (var k = 0; k < keys.length; k++) {
      tries.push((app.gemIdx + k) % keys.length);
    }
    var idx = 0;

    function step() {
      if (sig && sig.aborted) return Promise.reject(new Error("Bekor qilindi"));
      if (idx >= tries.length) return Promise.reject(new Error("Ovoz serverlari band"));
      var kIdx = tries[idx++];

      var opts = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": keys[kIdx]
        },
        body: JSON.stringify({
          contents: [{
            role: "user",
            parts: [{
              text: "Quyidagi matnni qaysi tilda yozilgan bo'lsa (o'zbek, rus yoki ingliz), o'sha tilda tabiiy, jonli ohangda o'qib ber. Hech narsa qo'shma, faqat matnning o'zini o'qi:\n\n" + chunkText
            }]
          }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: "Aoede" }
              }
            }
          }
        })
      };
      if (typeof AbortController !== "undefined" && sig) opts.signal = sig;

      return fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent", opts)
        .then(function(r) {
          return r.json().catch(function() { return {}; }).then(function(d) {
            return { ok: r.ok, d: d };
          });
        })
        .then(function(res) {
          if (!res.ok) return step();
          var parts = (res.d.candidates && res.d.candidates[0] && res.d.candidates[0].content && res.d.candidates[0].content.parts) || [];
          var audioPart = null;
          for (var i = 0; i < parts.length; i++) {
            var idata = parts[i].inlineData || parts[i].inline_data;
            if (idata && idata.data) {
              audioPart = idata;
              break;
            }
          }
          if (!audioPart) return step();
          app.gemIdx = (kIdx + 1) % keys.length;
          var mime = audioPart.mimeType || audioPart.mime_type || "audio/L16;rate=24000";
          var bytes = base64ToBytes(audioPart.data);
          if (mime.toLowerCase().indexOf("pcm") !== -1 || mime.toLowerCase().indexOf("l16") !== -1) {
            var mRate = mime.match(/rate=(\d+)/i);
            return pcm16ToWavBlob(bytes, mRate ? parseInt(mRate[1], 10) : 24000);
          }
          return new Blob([bytes], { type: mime });
        })
        .catch(function(e) {
          if (sig && sig.aborted) throw e;
          return step();
        });
    }
    return step();
  }

  function playBlob(blob, myToken) {
    return new Promise(function(resolve, reject) {
      if (myToken !== speakToken) {
        reject(new Error("Bekor qilindi"));
        return;
      }
      if (currentAudioUrl) {
        try { URL.revokeObjectURL(currentAudioUrl); } catch (e) {}
      }
      currentAudioUrl = URL.createObjectURL(blob);
      player.muted = false;
      player.src = currentAudioUrl;

      if (speakState !== "playing") {
        speakState = "playing";
        if (activeSpkBtn) {
          activeSpkBtn.classList.remove("loading");
          activeSpkBtn.classList.add("on");
          activeSpkBtn.innerHTML = app.IC.SPK_STOP;
        }
        setupMediaSession("playing");
      }

      player.onended = function() {
        resolve();
      };
      player.onerror = function() {
        reject(new Error("Audio ijro etilmadi"));
      };
      player.play().catch(function(err) {
        reject(err);
      });
    });
  }

  app.speakText = function(txt, btn) {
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

    if (btn) app.unlockAudio();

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

    // Parallel oldindan yuklash (prefetch): joriy gap o'qilayotganda keyingilari tayyorlanadi
    var cache = {};
    var nextPrefetch = 0;

    function triggerPrefetch(upToIndex) {
      while (nextPrefetch <= upToIndex && nextPrefetch < chunks.length) {
        (function(i) {
          cache[i] = fetchGeminiChunk(chunks[i], sig);
        })(nextPrefetch);
        nextPrefetch++;
      }
    }

    // Dastlabki 2 bo'lakni darhol parallel ishga tushiramiz
    triggerPrefetch(1);

    function playChain(index) {
      if (myToken !== speakToken) return;
      if (index >= chunks.length) {
        app.stopSpeak();
        return;
      }
      // Keyingi 2 bo'lakni oldindan yuklashni boshlash
      triggerPrefetch(index + 2);

      var p = cache[index] || fetchGeminiChunk(chunks[index], sig);
      p.then(function(blob) {
        if (myToken !== speakToken) return;
        return playBlob(blob, myToken);
      })
      .then(function() {
        if (myToken === speakToken) {
          playChain(index + 1);
        }
      })
      .catch(function(e) {
        if (myToken === speakToken) {
          app.stopSpeak();
          if (e && e.message !== "Bekor qilindi") {
            app.showToast("Ovozni tinglash uchun karnayni bosing");
          }
        }
      });
    }

    playChain(0);
  };
})(window.YR);
