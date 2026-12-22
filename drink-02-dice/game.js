(() => {
  "use strict";

  const config = window.GAME_CONFIG;
  const { text, colors, assets, min, max, dieSize } = config;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);
  const board = $(".board");
  const row = $(".dice-row");
  const stats = $(".dice-stats");
  const dialog = $("#instructions");
  const peekButton = $("#peek");
  const label = (template, n) => template.replaceAll("{n}", String(n));

  // 本機檔案或隱私模式可能封鎖 localStorage，仍可在本頁繼續玩。
  const prefix = "liangyuanshe.dice.";
  function read(key, fallback) {
    try {
      const value = JSON.parse(window.localStorage.getItem(prefix + key + ".v1"));
      if (typeof value === typeof fallback) return value;
    } catch { /* 使用設定檔預設值 */ }
    return fallback;
  }

  function save(key, value) {
    try { window.localStorage.setItem(prefix + key + ".v1", JSON.stringify(value)); }
    catch { /* 保留本頁狀態 */ }
  }

  let count = read("count", config.defaultCount);
  if (!Number.isInteger(count) || count < min || count > max) count = config.defaultCount;
  let wild = read("wild", config.wildDefault);
  let soundEnabled = read("sound", config.soundDefault);
  let phase = "ready";
  let dice = [];
  let timer;
  let peekId = null;

  // 每列由左而右編為 0～8，格位與原型 PIPS 相同。
  const PIPS = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
  function inlineArt(content, width = 54) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + width + ' 54">' +
      content + '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function fallbackDie(face, fill = colors.die) {
    const dots = PIPS[face].map(index =>
      '<circle cx="' + (13 + index % 3 * 14) + '" cy="' + (13 + Math.floor(index / 3) * 14) +
      '" r="3.5" fill="' + colors.pip + '"/>');
    return inlineArt('<rect width="54" height="54" rx="12" fill="' + fill + '"/>' + dots.join(""));
  }

  const fallback = {
    logo: inlineArt('<text x="50%" y="41" fill="' + colors.primary +
      '" font-family="sans-serif" font-weight="bold" text-anchor="middle" font-size="38">' +
      text.logoAlt.replaceAll("&", "&amp;").replaceAll("<", "&lt;") + '</text>', 126),
    favicon: fallbackDie(5, colors.primary)
  };
  for (let face = 1; face <= 6; face++) fallback["dice" + face] = fallbackDie(face);
  const sources = { ...fallback };

  // 先顯示備援。試載成功後才換圖，失敗時保留 CSS 杯身、蓋子、金框及內嵌點陣。
  function showArt(img, key) {
    img.dataset.art = key;
    const path = sources[key];
    img.hidden = !path;
    if (key === "cupBody" || key === "cupLid" || key === "cup") {
      img.parentElement.classList.toggle("has-art", !!path);
      if (key === "cup") $(".cup-art").classList.toggle("combined", !!path);
    }
    if (key === "wildBadge") img.parentElement.classList.toggle("has-badge", !!path);
    if (path) img.src = path;
    else img.removeAttribute("src");
  }

  function updateArt(key) {
    if (key === "favicon") $("#favicon").href = sources[key];
    $$('[data-art="' + key + '"]').forEach(img => showArt(img, key));
  }

  function loadArt() {
    const combined = !assets.cupBody && !assets.cupLid;
    if (combined) $$(".cup-art img").forEach(img => { img.dataset.art = "cup"; });
    for (const [key, path] of Object.entries(assets)) {
      if (key === "cup" && !combined) continue;
      updateArt(key);
      if (!path) continue;
      const probe = new Image();
      probe.onload = () => {
        sources[key] = path;
        updateArt(key);
      };
      probe.onerror = () => { sources[key] = fallback[key]; };
      probe.src = path;
    }
    // 換圖後若資源被移除，動態新增的骰面也能切回備援。
    document.addEventListener("error", event => {
      const key = event.target.dataset?.art;
      if (!key || sources[key] === fallback[key]) return;
      sources[key] = fallback[key];
      updateArt(key);
    }, true);
  }

  // 依原型 shared/audio 合成噪音與三角波。音訊環境在第一次操作時建立。
  let audio;
  const tones = {
    tap: [520, .06, .05],
    peek: [660, .07, .04],
    open: [392, .16, .07, 587]
  };
  const vibrations = { tap: 10, shake: [24, 36, 24, 36, 40], peek: 12, open: [16, 30, 16] };

  function resumeAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!soundEnabled || !Context) return;
    try {
      if (!audio) audio = new Context();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch { /* 音效不可用時遊戲照常 */ }
  }

  function play(name) {
    if (!soundEnabled) return;
    resumeAudio();
    if (!audio) return;
    try {
      const gain = audio.createGain();
      gain.connect(audio.destination);
      if (name === "shake") {
        const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * .28), audio.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
        }
        const source = audio.createBufferSource();
        const filter = audio.createBiquadFilter();
        source.buffer = buffer;
        filter.type = "bandpass";
        filter.frequency.value = 860;
        gain.gain.value = .08;
        source.connect(filter);
        filter.connect(gain);
        source.start();
        return;
      }
      const [frequency, duration, volume, endFrequency] = tones[name];
      const now = audio.currentTime;
      const oscillator = audio.createOscillator();
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(frequency, now);
      if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + .015);
      gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
      oscillator.connect(gain);
      oscillator.start(now);
      oscillator.stop(now + duration + .03);
    } catch { /* 部分裝置不支援 Web Audio */ }
  }

  function feedback(name) {
    play(name);
    try { navigator.vibrate?.(vibrations[name]); }
    catch { /* 不支援震動時略過 */ }
  }

  function renderSound() {
    $("#sound").textContent = soundEnabled ? text.soundOn : text.soundOff;
    $("#sound").setAttribute("aria-pressed", String(soundEnabled));
  }

  function addImage(parent, key, className) {
    const img = document.createElement("img");
    img.alt = "";
    img.className = className;
    parent.append(img);
    showArt(img, key);
  }

  function renderDie(face) {
    const die = document.createElement("div");
    die.className = "die";
    die.setAttribute("role", "img");
    die.setAttribute("aria-label", label(text.face, face));
    addImage(die, "dice" + face, "face");
    if (wild && face === 1) {
      die.classList.add("is-wild");
      addImage(die, "wildBadge", "badge");
    }
    row.append(die);
  }

  function renderStats() {
    const totals = [0, 0, 0, 0, 0, 0, 0];
    for (const face of dice) totals[face]++;
    for (let face = 1; face <= 6; face++) {
      const cell = document.createElement("div");
      const title = document.createElement("small");
      const isWild = wild && face === 1;
      if (isWild) cell.className = "is-wild";
      title.textContent = isWild ? text.wild : label(text.face, face);
      cell.append(title, label(text.tally, totals[face]));
      stats.append(cell);
    }
  }

  function render() {
    const covered = phase === "covered";
    const open = phase === "open";
    const peeking = covered && peekId !== null;
    const visible = open || peeking;
    board.dataset.phase = phase;
    board.classList.toggle("is-peek", peeking);
    $$(".seg button").forEach(button => {
      button.setAttribute("aria-pressed", String(Number(button.dataset.count) === count));
    });
    $("#shake").disabled = phase === "shaking";
    peekButton.disabled = $("#open").disabled = !covered;
    $("#wild").setAttribute("aria-pressed", String(wild));
    $("#wild").textContent = wild ? text.on : text.off;

    // 蓋回時一併移除骰面和統計，避免殘留點數或朗讀內容。
    $(".plate-empty").hidden = visible;
    $(".plate-empty").textContent = visible ? "" : text[phase];
    $(".peek-tag").hidden = !visible;
    $(".peek-tag").textContent = peeking ? text.peeking : open ? text.public : "";
    row.hidden = !visible;
    row.replaceChildren();
    stats.hidden = !open;
    stats.replaceChildren();
    if (visible) {
      const size = count >= 6 ? dieSize.six : count >= 5 ? dieSize.five : dieSize.other;
      row.style.setProperty("--die-size", size + "px");
      row.dataset.count = count;
      dice.forEach(renderDie);
    }
    if (open) renderStats();
  }

  function setPhase(next) {
    phase = next;
    peekId = null;
    render();
  }

  function reset() {
    clearTimeout(timer);
    if (dialog.open) dialog.close();
    dice = [];
    setPhase("ready");
    feedback("tap");
  }

  function shake() {
    if (phase === "shaking" || dialog.open) return;
    setPhase("shaking");
    feedback("shake");
    dice = Array.from({ length: count }, () => 1 + Math.floor(Math.random() * 6));
    timer = window.setTimeout(() => {
      setPhase("covered");
      play("tap");
    }, config.shakeMs);
  }

  function startPeek(id) {
    if (phase !== "covered" || peekId !== null || dialog.open) return;
    peekId = id;
    render();
    feedback("peek");
  }

  function endPeek() {
    if (peekId === null) return;
    peekId = null;
    render();
  }

  function bindPeek() {
    peekButton.addEventListener("contextmenu", event => event.preventDefault());
    peekButton.addEventListener("pointerdown", event => {
      if (phase !== "covered" || event.button !== 0 || peekId !== null) return;
      event.preventDefault();
      try { peekButton.setPointerCapture(event.pointerId); }
      catch { /* 部分瀏覽器會先釋放指標，仍監聽移出與放開 */ }
      startPeek(event.pointerId);
    });
    // 捕捉指標後，指標即使已經移出按鈕也可能不會觸發 pointerleave。
    peekButton.addEventListener("pointermove", event => {
      if (event.pointerId !== peekId) return;
      const rect = peekButton.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX >= rect.right ||
          event.clientY < rect.top || event.clientY >= rect.bottom) endPeek();
    });
    for (const type of ["pointerup", "pointercancel", "pointerleave", "lostpointercapture"]) {
      peekButton.addEventListener(type, event => {
        if (event.pointerId === peekId) endPeek();
      });
    }
    peekButton.addEventListener("keydown", event => {
      if (event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      if (!event.repeat) startPeek(event.key);
    });
    peekButton.addEventListener("keyup", event => {
      if (event.key === peekId) endPeek();
    });
    peekButton.addEventListener("blur", endPeek);
    window.addEventListener("blur", endPeek);
    window.addEventListener("pagehide", endPeek);
    document.addEventListener("visibilitychange", endPeek);
  }

  function motionStatus(status) {
    const needsPermission = status === "need-permission";
    $("#permission").hidden = !needsPermission;
    board.classList.toggle("needs-permission", needsPermission);
    $(".hint").textContent = text.motion[status] + " " + text.peekHint;
  }

  function listenForShake() {
    let last = { x: 0, y: 0, z: 0 };
    let lastAt = -Infinity;
    let received = false;
    motionStatus("listening");
    // 部分桌機有事件介面卻沒有感應器。若稍後收到有效讀數便恢復晃動提示。
    const noData = window.setTimeout(() => {
      if (!received) motionStatus("unsupported");
    }, 1500);
    window.addEventListener("devicemotion", event => {
      const acc = event.accelerationIncludingGravity;
      if (!acc || ![acc.x, acc.y, acc.z].every(Number.isFinite)) {
        if (!received) motionStatus("unsupported");
        return;
      }
      if (!received) {
        received = true;
        clearTimeout(noData);
        motionStatus("listening");
      }
      const delta = Math.hypot(acc.x - last.x, acc.y - last.y, acc.z - last.z);
      last = { x: acc.x, y: acc.y, z: acc.z };
      const now = Date.now();
      if (phase === "shaking" || dialog.open || document.hidden) return;
      if (delta > config.shakeThreshold && now - lastAt > config.shakeCooldownMs) {
        lastAt = now;
        shake();
      }
    });
  }

  function initMotion() {
    const Motion = window.DeviceMotionEvent;
    // 桌機 Chrome 也可能提供 requestPermission，避免在無觸控的桌機顯示 iPhone 授權鈕。
    const desktop = navigator.maxTouchPoints === 0 && window.matchMedia("(pointer: fine)").matches;
    if (!Motion || desktop) return motionStatus("unsupported");
    if (typeof Motion.requestPermission !== "function") return listenForShake();
    motionStatus("need-permission");
    const button = $("#permission");
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        const status = await Motion.requestPermission();
        if (status === "granted") listenForShake();
        else motionStatus("denied");
      } catch { motionStatus("denied"); }
    });
  }

  function init() {
    document.title = text.pageTitle;
    $("#theme-color").content = colors.background;
    for (const [key, color] of Object.entries(colors)) {
      document.documentElement.style.setProperty("--" + key, color);
    }
    $$("[data-text]").forEach(el => { el.textContent = text[el.dataset.text]; });
    $$("[data-label]").forEach(el => el.setAttribute("aria-label", text[el.dataset.label]));
    $(".logo").alt = text.logoAlt;
    loadArt();
    for (const line of text.rulesLines) {
      const li = document.createElement("li");
      li.textContent = line;
      $("dialog ol").append(li);
    }
    for (let n = min; n <= max; n++) {
      const button = document.createElement("button");
      button.dataset.count = n;
      button.dataset.testid = "dice-count-" + n;
      button.textContent = label(text.count, n);
      button.addEventListener("click", () => {
        count = n;
        save("count", count);
        reset();
      });
      $(".seg").append(button);
    }

    window.addEventListener("pointerdown", resumeAudio, { capture: true });
    $("#rules").addEventListener("click", () => {
      endPeek();
      feedback("tap");
      dialog.showModal();
    });
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    $("#reset").addEventListener("click", reset);
    $("#sound").addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      save("sound", soundEnabled);
      renderSound();
      if (soundEnabled) feedback("tap");
    });
    $("#shake").addEventListener("click", shake);
    bindPeek();
    $("#open").addEventListener("click", () => {
      if (phase !== "covered") return;
      setPhase("open");
      feedback("open");
    });
    $("#wild").addEventListener("click", () => {
      wild = !wild;
      save("wild", wild);
      play("tap");
      render();
    });
    renderSound();
    render();
    initMotion();
  }

  init();
})();
