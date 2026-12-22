(() => {
  "use strict";

  const config = window.GAME_CONFIG;
  const { text, colors, assets, glass, playerColors } = config;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);
  const board = $(".pour");
  const stage = $(".glass-stage");
  const levelLabel = $(".glass-pct");
  const turn = $(".pour-turn");
  const chips = $(".pour-chips");
  const holdButton = $(".pour-hold");
  const playHint = $(".play-hint");
  const toast = $(".toast");
  const result = $(".pour-result");
  const retry = $(".pour-result button");
  const dialog = $("#instructions");
  const format = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
  const playerName = index => format(text.player, { n: index + 1 });

  // 儲存格式與原型共用。部分 file:// 或隱私模式可能封鎖 localStorage。
  const modeKey = "liangyuan-pour-mode";
  const playersKey = "liangyuan-pour-players";
  const soundKey = "liangyuan-muted";

  function read(key) {
    try { return localStorage.getItem(key); }
    catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, String(value)); }
    catch { /* 在本頁繼續使用記憶體中的設定 */ }
  }

  let mode = read(modeKey);
  if (mode !== "relay" && mode !== "solo") mode = config.defaultMode;
  let players = Number(read(playersKey));
  if (!Number.isInteger(players) || players < config.minPlayers || players > config.maxPlayers) {
    players = config.defaultPlayers;
  }
  const muted = read(soundKey);
  let soundEnabled = muted === "1" ? false : muted === "0" ? true : config.soundDefault;
  let phase = "setup";
  let playerIndex = 0;
  let level = 0;
  let lastGain = null;
  let best = null;
  let hold = null;
  let toastTimer;
  let bubbleAt = 0;
  let tensionAt = 0;

  function addParticle(parent, key) {
    const el = document.createElement("i");
    const img = new Image();
    img.dataset.art = key;
    img.alt = "";
    img.hidden = true;
    el.append(img);
    parent.append(el);
    return el;
  }

  function buildGlass() {
    stage.style.setProperty("--rim-y", glass.rimY);
    stage.style.setProperty("--bottom-y", glass.bottomY);
    const points = glass.clip.map(([x, y]) => x + "% " + y + "%");
    stage.style.setProperty("--clip", "polygon(" + points.join(", ") + ")");
    board.classList.toggle("has-bottle", !!assets.bottle);
    const bubbles = [[38, 0], [48, .3], [58, .7], [44, 1.1], [54, .5]];
    for (const [left, delay] of bubbles) {
      const bubble = addParticle($(".liquid"), "bubble");
      bubble.className = "bubble";
      bubble.style.left = left + "%";
      bubble.style.animationDelay = delay + "s";
    }
    for (let i = 0; i < 10; i++) {
      const drop = addParticle($(".splash"), "splash");
      drop.style.left = 28 + (i % 5) * 10 + "%";
      drop.style.setProperty("--sx", (i - 5) * 10 + "px");
      drop.style.setProperty("--sy", -30 - (i % 4) * 16 + "px");
    }
  }

  // 先畫內建 SVG 與 CSS。每個檔案只試載一次，氣泡及水滴共用結果。
  function loadArt() {
    const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" rx="7" fill="' + colors.background + '"/>' +
      '<path d="M8 6H24L21 26H11Z" fill="' + colors.primary + '" stroke="' + colors.ink + '"/></svg>';
    const fallbackIcon = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(icon);
    $("#favicon").href = fallbackIcon;

    function updateArt(key, path, probe) {
      if (key === "favicon") {
        $("#favicon").href = path || fallbackIcon;
        return;
      }
      if (key === "glass") {
        const ratio = probe ? probe.naturalWidth / probe.naturalHeight : 200 / 320;
        stage.style.setProperty("--aspect", ratio);
        // 換成自帶高光的完整杯圖時，可把前景路徑留空。
        $('[data-art="glassFront"] + .fallback').toggleAttribute("hidden", !!path && !assets.glassFront);
      }
      $$('img[data-art="' + key + '"]').forEach(img => {
        if (key === "foam" || key === "bubble" || key === "splash") {
          img.parentElement.classList.toggle("has-art", !!path);
        }
        img.hidden = !path;
        if (path) img.src = path;
        else img.removeAttribute("src");
      });
    }

    document.addEventListener("error", event => {
      const img = event.target;
      if (img.dataset?.art && img.hasAttribute("src")) updateArt(img.dataset.art, "");
    }, true);
    for (const [key, path] of Object.entries(assets)) {
      if (!path) continue;
      const probe = new Image();
      probe.onload = () => updateArt(key, path, probe);
      probe.onerror = () => updateArt(key, "");
      probe.src = path;
    }
  }

  // Web Audio 的音色、音量包絡、溢出噪音和持續音沿用原型。
  let audio;
  let pourNodes;

  function resumeAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!soundEnabled || !Context) return;
    try {
      if (!audio) audio = new Context();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch { /* 不支援音效時仍可遊玩 */ }
  }

  function tone([freq, duration, type, volume, endFreq]) {
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + .015);
    gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + .03);
  }

  function burst() {
    const [duration, volume, frequency] = config.burst;
    const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * duration), audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    gain.gain.value = volume;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    source.start();
  }

  function play(name) {
    if (!soundEnabled) return;
    resumeAudio();
    if (!audio) return;
    try {
      if (name === "overflow") burst();
      tone(config.tones[name]);
      if (name === "win") {
        tone(config.tones.winMiddle);
        tone(config.tones.winHigh);
      }
    } catch { /* 單次音效失敗不影響遊戲 */ }
  }

  function buzz(name) {
    try { navigator.vibrate?.(config.vibrations[name]); }
    catch { /* 裝置不支援震動時略過 */ }
  }

  function stopPour() {
    if (!pourNodes) return;
    try {
      const now = audio.currentTime;
      pourNodes.gain.gain.setTargetAtTime(.0001, now, .03);
      pourNodes.osc.stop(now + .08);
    } catch { /* 音訊環境已關閉 */ }
    pourNodes = null;
  }

  function startPour() {
    if (!soundEnabled) return;
    resumeAudio();
    if (!audio) return;
    stopPour();
    try {
      const sound = config.pourSound;
      const osc = audio.createOscillator();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = sound.startHz;
      filter.type = "lowpass";
      filter.frequency.value = sound.startFilterHz;
      gain.gain.value = sound.volume;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      osc.start();
      pourNodes = { osc, filter, gain };
    } catch { /* 保留無聲倒酒 */ }
  }

  function updatePour() {
    if (!pourNodes) return;
    const sound = config.pourSound;
    const heat = Math.max(0, (level - sound.heatAt) / sound.heatRange);
    const now = audio.currentTime;
    const pitch = sound.baseHz + level * sound.perLevelHz + heat * sound.heatHz;
    pourNodes.osc.frequency.setTargetAtTime(pitch, now, .05);
    pourNodes.filter.frequency.setTargetAtTime(sound.filterHz + heat * sound.filterRiseHz, now, .05);
  }

  function tap() {
    play("tap");
    buzz("tap");
  }

  function renderSound() {
    $("#sound").textContent = soundEnabled ? text.soundOn : text.soundOff;
    $("#sound").setAttribute("aria-pressed", String(soundEnabled));
  }

  function renderHold() {
    board.classList.toggle("is-holding", !!hold);
    board.classList.toggle("is-pouring", !!hold?.pouring);
    holdButton.classList.toggle("is-holding", !!hold);
    holdButton.textContent = !hold ? text.hold : hold.pouring ? text.pouring : text.windup;
  }

  function renderLevel() {
    const heat = Math.max(0, Math.min(1,
      (level - config.dangerAt) / (config.overflowAt - config.dangerAt)));
    stage.style.setProperty("--fill", level);
    stage.style.setProperty("--heat", heat);
    levelLabel.textContent = phase === "overflow" ? text.spilled : format(text.level, { level: level.toFixed(1) });
    board.classList.toggle("is-danger", phase === "playing" && level >= config.dangerAt);
    board.classList.toggle("is-critical", phase === "playing" && level >= config.criticalAt);
  }

  function renderTurn() {
    const playing = phase === "playing";
    turn.style.setProperty("--player", playerColors[playerIndex % playerColors.length]);
    turn.textContent = playing ? format(text.turn, { player: playerName(playerIndex) }) : text.finished;
    chips.classList.toggle("two-rows", players > 5);
    chips.replaceChildren();
    for (let i = 0; i < players; i++) {
      const chip = document.createElement("span");
      chip.className = "pour-chip";
      chip.style.setProperty("--player", playerColors[i % playerColors.length]);
      chip.textContent = playerName(i);
      if (playing && i === playerIndex) chip.classList.add("is-current");
      chips.append(chip);
    }
  }

  // 讓窄螢幕只在完整句子之間折行，保留數字與單位。
  function setHint(el, value) {
    el.replaceChildren();
    for (const part of value.match(/[^。]+。?/g) || []) {
      const sentence = document.createElement("span");
      sentence.textContent = part;
      if (el.childElementCount) el.append(document.createElement("wbr"));
      el.append(sentence);
    }
  }

  function render() {
    const setup = phase === "setup";
    const playing = phase === "playing";
    const relay = mode === "relay";
    board.dataset.phase = phase;
    $$("[data-mode]").forEach(button => {
      const active = button.dataset.mode === mode;
      button.classList.toggle("is-on", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $(".pour-stepper").hidden = !setup || !relay;
    $(".pour-stepper b").textContent = format(text.players, { n: players });
    $(".solo-setup").hidden = !setup || relay;
    $("#start").hidden = !setup;
    turn.hidden = chips.hidden = setup || !relay;
    if (!turn.hidden) renderTurn();
    $(".glass-space").hidden = setup;
    $(".splash").hidden = phase !== "overflow";
    holdButton.hidden = playHint.hidden = !playing;
    if (playing) {
      const gain = lastGain == null ? "" : format(text.lastGain, { gain: lastGain.toFixed(1) });
      setHint(playHint, (relay ? text.relayHint : text.soloHint) + gain);
    }
    result.hidden = setup || playing;
    if (!result.hidden) {
      const spilled = phase === "overflow";
      const loss = relay ? format(text.relayLose, { player: playerName(playerIndex) }) : text.soloLose;
      $(".pour-result strong").textContent = spilled ? text.overflow : format(text.score, { level: level.toFixed(1) });
      $(".pour-result .hint").textContent = spilled ? loss : format(text.summary, {
        gap: Math.max(0, config.overflowAt - level).toFixed(1), best: best.toFixed(1)
      });
      retry.textContent = relay ? text.relayRetry : text.soloRetry;
    }
    renderHold();
    renderLevel();
  }

  function clearToast() {
    clearTimeout(toastTimer);
    toast.hidden = true;
  }

  function flash() {
    clearTimeout(toastTimer);
    toast.hidden = false;
    toastTimer = setTimeout(clearToast, config.toastMs);
  }

  // 先解除這一手的身分再放掉捕捉，避免 lostpointercapture 重複換人。
  // 失焦、切到背景或開規則只走這一步，不執行放手結算。
  function cancelHold() {
    const active = hold;
    if (!active) return;
    hold = null;
    clearTimeout(active.windup);
    cancelAnimationFrame(active.frame);
    stopPour();
    renderHold();
    if (active.target?.hasPointerCapture?.(active.id)) active.target.releasePointerCapture(active.id);
  }

  function newRound(nextPhase) {
    cancelHold();
    clearToast();
    if (dialog.open) dialog.close();
    phase = nextPhase;
    playerIndex = 0;
    level = 0;
    lastGain = null;
    render();
    play("tap");
  }

  function changePlayers(delta) {
    players = Math.min(config.maxPlayers, Math.max(config.minPlayers, players + delta));
    save(playersKey, players);
    render();
    play("tap");
  }

  function overflow() {
    cancelHold();
    level = config.overflowAt + config.overflowExtra;
    phase = "overflow";
    clearToast();
    render();
    play("overflow");
    buzz("overflow");
  }

  function pourPercentPerSecond(value) {
    if (value >= config.panicAt) return config.panicRate;
    if (value >= config.fastAt) return config.fastRate;
    return config.baseRate;
  }

  function beginHold(id, target, pointerType) {
    if (hold || phase !== "playing" || dialog.open || document.hidden) return;
    const active = { id, target, pointerType, start: performance.now(), startLevel: level, pouring: false };
    hold = active;
    if (target) {
      try { target.setPointerCapture(id); }
      catch { /* 捕捉失敗時，仍由 window 接收放手與取消 */ }
    }
    renderHold();

    function loop(now) {
      if (hold !== active) return;
      const dt = Math.min(config.maxDt, Math.max(0, now - active.last) / 1000);
      active.last = now;
      level += pourPercentPerSecond(level) * dt;
      updatePour();
      if (now - bubbleAt > config.bubbleMs) {
        bubbleAt = now;
        play("bubble");
      }
      if (level >= config.criticalAt && now - tensionAt > config.criticalMs) {
        tensionAt = now;
        buzz("critical");
        play("tension");
      } else if (level >= config.dangerAt && now - tensionAt > config.tensionMs) {
        tensionAt = now;
        buzz("tension");
      }
      if (level >= config.overflowAt) {
        overflow();
        return;
      }
      renderLevel();
      active.frame = requestAnimationFrame(loop);
    }

    active.windup = setTimeout(() => {
      if (hold !== active || phase !== "playing") return;
      active.pouring = true;
      active.last = performance.now();
      renderHold();
      startPour();
      active.frame = requestAnimationFrame(loop);
    }, config.minHoldMs);
  }

  function endHold(id) {
    if (!hold || hold.id !== id) return;
    const duration = performance.now() - hold.start;
    const startLevel = hold.startLevel;
    cancelHold();
    if (duration < config.minHoldMs) {
      level = startLevel;
      renderLevel();
      flash();
      return;
    }
    lastGain = Math.max(0, level - startLevel);
    if (mode === "solo") {
      phase = "settled";
      best = best == null ? level : Math.max(best, level);
      clearToast();
      play(level >= config.winAt ? "win" : "draw");
      buzz("win");
    } else {
      playerIndex = (playerIndex + 1) % players;
      play("tap");
    }
    render();
  }

  function onPointerDown(event) {
    const button = event.target.closest("button");
    if (button) event.preventDefault();
    resumeAudio();
    if (dialog.open) return;

    if (button && button !== holdButton) {
      // 按下就中止，避免等 click 時已溢出。第二根手指可能不產生原生 click。
      if (hold && button.matches("#reset, #rules, [data-mode]")) {
        cancelHold();
        if (event.pointerType === "touch" && !event.isPrimary) button.click();
      }
      return;
    }
    if (!board.contains(event.target) || event.target.closest(".seg, .pour-stepper")) return;
    if (phase !== "playing") return;
    event.preventDefault();
    beginHold(event.pointerId, button || board, event.pointerType);
  }

  // Touch.identifier 和 pointerId 不一定相同。記住第一根手指對應的觸控編號，
  // 收到其他手指的 touchcancel 時不能結束倒酒。
  function onTouchStart(event) {
    if (hold?.pointerType !== "touch" || hold.touchId != null) return;
    if (!board.contains(event.target) || event.target.closest(".seg, .pour-stepper")) return;
    hold.touchId = event.changedTouches[0]?.identifier;
  }

  function onTouchCancel(event) {
    if (hold?.pointerType !== "touch") return;
    const id = hold.touchId ?? hold.id;
    const cancelled = Array.from(event.changedTouches || [], touch => touch.identifier);
    if (cancelled.includes(id) || !event.touches?.length) endHold(hold.id);
  }

  function bindInput() {
    document.addEventListener("pointerdown", onPointerDown, { passive: false });
    for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
      window.addEventListener(name, event => endHold(event.pointerId), { capture: true });
    }
    window.addEventListener("touchstart", onTouchStart, { capture: true, passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { capture: true });
    for (const name of ["gesturestart", "gesturechange", "gestureend", "contextmenu",
      "selectstart", "dragstart", "dblclick"]) {
      document.addEventListener(name, event => event.preventDefault(), { passive: false });
    }
    document.addEventListener("touchmove", event => {
      if (!dialog.open || event.touches.length > 1) event.preventDefault();
    }, { passive: false });

    window.addEventListener("keydown", event => {
      if (event.code !== "Space" || dialog.open || phase !== "playing") return;
      event.preventDefault();
      if (event.repeat) return;
      resumeAudio();
      beginHold("space");
    });
    window.addEventListener("keyup", event => {
      if (event.code !== "Space" || hold?.id !== "space") return;
      event.preventDefault();
      endHold("space");
    });
    window.addEventListener("blur", cancelHold);
    window.addEventListener("pagehide", cancelHold);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelHold();
    });
  }

  function init() {
    document.title = text.pageTitle;
    $("#theme-color").content = colors.background;
    for (const [key, value] of Object.entries(colors)) {
      document.documentElement.style.setProperty("--" + key, value);
    }
    $$("[data-text]").forEach(el => { el.textContent = text[el.dataset.text]; });
    $(".logo img").alt = text.logoAlt;
    $(".seg").setAttribute("aria-label", text.modeLabel);
    setHint($(".solo-setup"), text.soloSetup);
    for (const line of text.rulesLines) {
      const li = document.createElement("li");
      li.textContent = line;
      $("dialog ol").append(li);
    }
    $("#rules").addEventListener("click", () => {
      cancelHold();
      tap();
      dialog.showModal();
    });
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    $("#reset").addEventListener("click", () => {
      newRound("setup");
      buzz("tap");
    });
    $("#sound").addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      save(soundKey, soundEnabled ? "0" : "1");
      renderSound();
      if (!soundEnabled) stopPour();
      else {
        tap();
        if (hold?.pouring) startPour();
      }
    });
    $$("[data-mode]").forEach(button => {
      button.addEventListener("click", () => {
        mode = button.dataset.mode;
        save(modeKey, mode);
        newRound("setup");
      });
    });
    $("#minus").addEventListener("click", () => changePlayers(-1));
    $("#plus").addEventListener("click", () => changePlayers(1));
    $("#start").addEventListener("click", () => newRound("playing"));
    retry.addEventListener("click", () => newRound("playing"));
    bindInput();
    buildGlass();
    loadArt();
    renderSound();
    render();
  }

  init();
})();
