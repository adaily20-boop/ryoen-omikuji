(() => {
  "use strict";

  const config = window.GAME_CONFIG;
  const locales = window.GAME_LOCALES;
  const { colors, assets } = config;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);
  const board = $(".board");
  const pad = $(".tip-pad");
  const empty = $(".tip-empty");
  const countBox = $(".tip-count");
  const count = $(".tip-count b");
  const game = $(".game");
  const cover = $(".cover");
  const playScreen = $(".play-screen");
  const track = $("#player-track");
  const beam = $(".tip-beam");
  const hint = $(".hint");
  const banner = $(".tod-banner");
  const choice = $(".tod-choice");
  const card = $(".tod-card");
  const cardKind = $(".card-kind");
  const cardPrompt = $(".card-prompt");
  const cardPenalty = $(".card-penalty");
  const again = $("#again");
  const dialog = $("#instructions");
  const resetDialog = $("#reset-confirm");
  const toast = $("#toast");
  let toastTimer = 0;

  const langKey = "liangyuan-tod-lang";
  const supported = ["zh", "en", "ja", "ko"];

  function detectLang() {
    try {
      const saved = window.localStorage.getItem(langKey);
      if (supported.includes(saved)) return saved;
    } catch { /* 本機或隱私模式可能拒絕儲存 */ }
    const nav = String(navigator.language || navigator.userLanguage || "").toLowerCase();
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("ko")) return "ko";
    if (nav.startsWith("en")) return "en";
    if (nav.startsWith("zh")) return "zh";
    return "zh";
  }

  let lang = detectLang();
  let locale = locales[lang];
  let text = locale.text;

  const sources = {};
  function showArt(img, key) {
    img.dataset.art = key;
    img.hidden = !sources[key];
    if (sources[key]) img.src = sources[key];
    else img.removeAttribute("src");
    if (key === "cover" && neonFx) neonFx.classList.toggle("is-ready", Boolean(sources[key]));
  }

  function updateArt(key) {
    $$('img[data-art="' + key + '"]').forEach(img => showArt(img, key));
  }

  function loadArt() {
    const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" rx="7" fill="' + colors.background + '"/>' +
      '<circle cx="16" cy="16" r="10" fill="none" stroke="' + colors.primary + '" stroke-width="3"/></svg>';
    $("#favicon").href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(icon);
    for (const [key, path] of Object.entries(assets)) {
      if (!path) continue;
      const probe = new Image();
      probe.onload = () => {
        if (key === "favicon") $("#favicon").href = path;
        else {
          sources[key] = path;
          updateArt(key);
        }
      };
      probe.onerror = () => { delete sources[key]; };
      probe.src = path;
    }
    document.addEventListener("error", event => {
      const key = event.target.dataset?.art;
      if (!key || !sources[key]) return;
      delete sources[key];
      updateArt(key);
    }, true);
  }

  const simKey = "liangyuan-tod-sim";
  const soundKey = "liangyuan-muted";
  const levelKey = "liangyuan-tod-level";
  function readBool(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      if (value === "1") return true;
      if (value === "0") return false;
    } catch { /* 本機或隱私模式可能拒絕儲存 */ }
    return fallback;
  }

  function writeBool(key, value) {
    try { window.localStorage.setItem(key, value ? "1" : "0"); }
    catch { /* 保留本頁設定 */ }
  }

  function readLevel() {
    try {
      const value = window.localStorage.getItem(levelKey);
      if (value === "easy" || value === "spicy" || value === "bold") return value;
    } catch { /* 本機或隱私模式可能拒絕儲存 */ }
    return ["easy", "spicy", "bold"].includes(config.defaultLevel) ? config.defaultLevel : "easy";
  }

  function writeLevel(value) {
    try { window.localStorage.setItem(levelKey, value); }
    catch { /* 保留本頁設定 */ }
  }

  let sim = readBool(simKey, config.simDefault);
  let soundEnabled = !readBool(soundKey, !config.soundDefault);
  let level = readLevel();
  let players = config.defaultPlayers;
  let audio;
  let gestured = false;
  const neonFx = $(".neon-fx");
  const neonOff = $$(".neon-off");
  const neonParts = ["ryoen", "truth-t1", "truth-r", "truth-u", "truth-t2", "truth-h", "or", "question", "dare-d", "dare-a", "dare-r", "dare-e", "heart-ryoen", "heart-or", "arrows", "star", "swirl-left", "swirl-right"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let neonTimer = 0;
  let neonStepTimer = 0;
  let neonRunning = false;

  function resumeAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!soundEnabled || !Context) return;
    try {
      if (!audio) audio = new Context();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch { /* 不支援 Web Audio 時仍可遊玩 */ }
  }

  function play(name) {
    if (!soundEnabled) return;
    resumeAudio();
    if (!audio) return;
    try {
      const [freq, duration, type, volume, endFreq] = config.tones[name];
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
    } catch { /* 音效失敗不影響遊戲 */ }
  }

  function feedback(name) {
    play(name);
    try { navigator.vibrate?.(config.vibrations[name]); }
    catch { /* 裝置不支援震動時略過 */ }
  }

  function buzz() {
    if (!gestured || !soundEnabled) return;
    play("buzz");
  }

  function clearNeonOff() {
    neonOff.forEach(img => img.classList.remove("is-off"));
    $$(".neon-lit").forEach(img => img.classList.remove("is-off"));
    if (neonFx) neonFx.dataset.flicker = "";
  }

  function setNeonOff(zone, off) {
    if (!neonFx) return;
    if (zone === "all") {
      $$(".neon-lit").forEach(img => img.classList.toggle("is-off", off));
      neonOff.forEach(img => img.classList.toggle("is-off", false));
      const all = neonFx.querySelector('.neon-off[data-zone="all"]');
      if (all) all.classList.toggle("is-off", off);
    } else {
      const lit = neonFx.querySelector('.neon-lit[data-zone="' + zone + '"]');
      const dark = neonFx.querySelector('.neon-off[data-zone="' + zone + '"]');
      if (lit) lit.classList.toggle("is-off", off);
      if (dark) dark.classList.toggle("is-off", off);
    }
    neonFx.dataset.flicker = off ? zone : "";
  }

  function stopNeon() {
    neonRunning = false;
    window.clearTimeout(neonTimer);
    window.clearTimeout(neonStepTimer);
    neonTimer = 0;
    neonStepTimer = 0;
    clearNeonOff();
    neonFx?.classList.remove("is-live");
  }

  function scheduleNeon() {
    if (!neonRunning) return;
    const wait = 3000 + Math.random() * 4000;
    neonTimer = window.setTimeout(runNeonFlicker, wait);
  }

  function runNeonFlicker() {
    if (!neonRunning || cover.hidden || document.hidden) return;
    const zone = Math.random() < 0.16 ? "all" : neonParts[Math.floor(Math.random() * neonParts.length)];
    const total = 150 + Math.random() * 450;
    const pulses = total < 260 ? 2 : (Math.random() < 0.5 ? 3 : 4);
    const steps = [];
    for (let p = 0; p < pulses; p++) {
      steps.push(true, false);
    }
    const slice = total / steps.length;
    let i = 0;
    const tick = () => {
      if (!neonRunning) return;
      const off = steps[i];
      setNeonOff(zone, off);
      if (off && i === 0) buzz();
      i += 1;
      if (i < steps.length) neonStepTimer = window.setTimeout(tick, slice);
      else scheduleNeon();
    };
    tick();
  }

  function startNeon() {
    stopNeon();
    if (!neonFx || reduceMotion.matches || cover.hidden) return;
    neonRunning = true;
    neonFx.classList.add("is-live");
    scheduleNeon();
  }

  function fillRules() {
    const list = $(".rules-steps");
    list.replaceChildren();
    text.rulesSteps.forEach((step, index) => {
      const card = document.createElement("article");
      card.className = "rules-step" + (step.emphasis ? " is-emphasis" : "");
      const num = document.createElement("b");
      num.textContent = String(index + 1);
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = step.title;
      const body = document.createElement("span");
      body.textContent = step.body;
      copy.append(title, body);
      card.append(num, copy);
      list.append(card);
    });
  }

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 1600);
  }

  function applyLanguage(next) {
    lang = supported.includes(next) ? next : "zh";
    locale = locales[lang];
    text = locale.text;
    try { window.localStorage.setItem(langKey, lang); }
    catch { /* 保留本頁設定 */ }
    document.documentElement.lang = locale.htmlLang;
    document.title = text.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = text.description;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = text.pageTitle;
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = text.description;
    $$("[data-text]").forEach(el => { el.textContent = text[el.dataset.text]; });
    $(".seg").setAttribute("aria-label", text.levelLabel);
    $(".lang-switch").setAttribute("aria-label", text.langLabel);
    $("#players-prev").setAttribute("aria-label", text.playersPrev);
    $("#players-next").setAttribute("aria-label", text.playersNext);
    $("#back").setAttribute("aria-label", text.back);
    $("#rules").setAttribute("aria-label", text.rules);
    $("#reset").setAttribute("aria-label", text.reset);
    $$(".lang-switch [data-lang]").forEach(button => {
      const on = button.dataset.lang === lang;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    fillRules();
    renderControls();
    render();
  }

  function renderControls() {
    $("#sound").setAttribute("aria-pressed", String(soundEnabled));
    $("#sound").setAttribute("aria-label", soundEnabled ? text.soundOn : text.soundOff);
    $("#sim span").textContent = sim ? text.simOn : text.simOff;
    $("#sim").classList.toggle("is-on", sim);
    $("#sim").setAttribute("aria-pressed", String(sim));
    $$(".seg [data-level]").forEach(button => {
      const on = button.dataset.level === level;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
      button.disabled = phase === "scan" || phase === "card";
    });
    $("#players-prev").disabled = players <= config.minFingers;
    $("#players-next").disabled = players >= config.maxFingers;
    empty.textContent = (sim ? text.emptySim : text.emptyTouch).replaceAll("{n}", String(players));
  }

  const fingers = new Map();
  const used = {
    easy: { truth: new Set(), dare: new Set() },
    spicy: { truth: new Set(), dare: new Set() },
    bold: { truth: new Set(), dare: new Set() }
  };
  let nextNumber = 1;
  let lastTouchAt = -Infinity;
  let phase = "idle";
  let winner = null;
  let drawn = null;
  let frame, timer, settleTimer;
  let hot = null;
  let overflow = false;

  function pick(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function clamp(value, size) {
    const inset = Math.min(config.inset, size / 2);
    return Math.min(size - inset, Math.max(inset, value));
  }

  function localPoint(event) {
    const rect = pad.getBoundingClientRect();
    return {
      x: clamp(event.clientX - rect.left, rect.width),
      y: clamp(event.clientY - rect.top, rect.height)
    };
  }

  function position(finger, x, y) {
    finger.x = x;
    finger.y = y;
    finger.el.style.left = x + "px";
    finger.el.style.top = y + "px";
  }

  function fitFingers() {
    const rect = pad.getBoundingClientRect();
    for (const f of fingers.values()) {
      position(f, clamp(f.x, rect.width), clamp(f.y, rect.height));
    }
  }

  function locked() {
    return phase === "scan" || phase === "choose" || phase === "card";
  }

  function render() {
    const revealed = phase === "choose" || phase === "card";
    board.dataset.phase = phase;
    board.dataset.kind = drawn?.kind || "";
    board.dataset.level = level;
    pad.classList.toggle("is-scan", phase === "scan");
    empty.hidden = fingers.size !== 0;
    countBox.hidden = phase !== "countdown";
    if (beam) beam.hidden = phase !== "scan";
    let suffix = "";
    if (phase === "settle") suffix = text.settling;
    else if (phase === "countdown") suffix = text.counting;
    else if (phase === "scan") suffix = text.scanning;
    if (overflow) hint.textContent = text.full.replaceAll("{n}", String(players));
    else if (fingers.size > 0 && fingers.size < players) {
      hint.textContent = text.needMore.replaceAll("{n}", String(players - fingers.size));
    } else {
      hint.textContent = text.count.replaceAll("{n}", String(fingers.size)) + suffix;
    }
    const showWinner = revealed && winner && fingers.has(winner.id);
    banner.hidden = !revealed;
    banner.textContent = revealed && winner ? text.winner.replaceAll("{n}", String(winner.n)) : "";
    choice.hidden = phase !== "choose";
    card.hidden = phase !== "card";
    again.hidden = phase !== "card";
    renderControls();
    if (phase === "card" && drawn) {
      const levelName = level === "bold" ? text.levelBold : level === "spicy" ? text.levelSpicy : text.levelEasy;
      cardKind.textContent = levelName + " · " + (drawn.kind === "truth" ? text.cardTruth : text.cardDare);
      cardPrompt.textContent = drawn.prompt;
      cardPenalty.textContent = text.penalty.replaceAll("{n}", String(drawn.penalty));
    }
    for (const f of fingers.values()) {
      const won = showWinner && f.id === winner.id;
      f.el.classList.toggle("is-winner", won);
      f.el.classList.toggle("is-out", revealed && !won);
    }
  }

  function stopTimers() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    clearTimeout(settleTimer);
  }

  function idle() {
    stopTimers();
    phase = "idle";
    count.textContent = config.countdownSec;
    winner = null;
    drawn = null;
    hot = null;
  }

  function beginScan() {
    const ids = [...fingers.keys()];
    const id = pick(ids);
    winner = { id, n: fingers.get(id).n };
    phase = "scan";
    render();
    const start = performance.now();
    const stepMs = config.scanMs / config.hopSteps;
    let step = 0;

    function hop() {
      step += 1;
      let hopId = ids[Math.floor(Math.random() * ids.length)];
      if (step / config.hopSteps >= config.lockAt) hopId = winner.id;
      hot?.classList.remove("is-hot");
      const finger = fingers.get(hopId);
      if (finger) {
        hot = finger.el;
        hot.classList.add("is-hot");
      }
      if (step % 2 === 0) play("tick");
      if (step < config.hopSteps) {
        timer = setTimeout(hop, start + (step + 1) * stepMs - performance.now());
        return;
      }
      hot?.classList.remove("is-hot");
      hot = null;
      phase = "choose";
      feedback("lock");
      removeFingers([...fingers.values()].filter(f => f.released));
      fitFingers();
      render();
    }
    timer = setTimeout(hop, stepMs);
  }

  function countdown() {
    phase = "countdown";
    winner = null;
    drawn = null;
    let last = config.countdownSec;
    count.textContent = last;
    const end = performance.now() + last * 1000;
    function update(now) {
      const remain = Math.min(last, Math.ceil(Math.max(0, end - now) / 1000));
      if (remain !== last) {
        last = remain;
        count.textContent = Math.max(1, remain);
        feedback("tick");
      }
      if (remain === 0) beginScan();
      else frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    render();
  }

  function readyCount() {
    return fingers.size === players;
  }

  function armRound() {
    stopTimers();
    if (!readyCount()) {
      idle();
      render();
      return;
    }
    phase = "settle";
    winner = null;
    drawn = null;
    render();
    settleTimer = setTimeout(() => {
      if (readyCount() && !locked()) countdown();
    }, config.settleMs);
  }

  function addFinger(id, type, point) {
    if (fingers.has(id) || locked()) return;
    if (fingers.size >= players) {
      overflow = true;
      render();
      return;
    }
    overflow = false;
    const n = nextNumber++;
    const color = config.fingerColors[(n - 1) % config.fingerColors.length];
    const el = document.createElement("div");
    el.className = "finger";
    el.dataset.testid = "tod-finger-" + n;
    el.style.setProperty("--ring", color.ring);
    el.style.setProperty("--number", color.ink);
    el.style.animationDelay = n * 80 + "ms";
    const badge = document.createElement("span");
    badge.textContent = n;
    el.append(badge);
    el.insertAdjacentHTML("beforeend",
      '<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M6 12 L18 22 L30 6 L42 22 L54 12 L49 34 L11 34 Z" fill="#FFD89A" stroke="#6a3a12" stroke-width="2" stroke-linejoin="round"/><circle cx="30" cy="22" r="3.4" fill="#FF828C"/></svg>');
    const finger = { id, type, el, n };
    fingers.set(id, finger);
    position(finger, point.x, point.y);
    pad.append(el);
    armRound();
    feedback("tap");
  }

  function removeFingers(leaving) {
    if (phase === "scan") {
      for (const f of leaving) f.released = true;
      return;
    }
    if (phase === "choose" || phase === "card") return;
    for (const f of leaving) {
      fingers.delete(f.id);
      f.el.remove();
    }
    overflow = fingers.size > players;
    armRound();
  }

  function fill(template, values) {
    return template.replaceAll(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
  }

  function drawCard(kind) {
    const bank = locale.banks[level][kind];
    const seen = used[level][kind];
    const unused = bank.map((_, i) => i).filter(i => !seen.has(i));
    if (!unused.length) seen.clear();
    const pool = unused.length ? unused : bank.map((_, i) => i);
    const index = pick(pool);
    seen.add(index);
    const item = bank[index];
    const drinks = randInt(config.drinkMin, config.drinkMax);
    const side = pick([locale.sides.left, locale.sides.right]);
    const isDrink = item && item.kind === "drink";
    const penalty = isDrink ? drinks : config.penaltyCups[level];
    const prompt = fill(typeof item === "string" ? item : item.text, {
      n: String(isDrink ? drinks : penalty),
      side
    });
    drawn = { kind, prompt, penalty };
    phase = "card";
    feedback("card");
    render();
  }

  function nextRound() {
    idle();
    overflow = false;
    for (const f of fingers.values()) {
      f.el.remove();
      if (f.type !== "mouse" && pad.hasPointerCapture?.(f.id)) pad.releasePointerCapture(f.id);
    }
    fingers.clear();
    nextNumber = 1;
    render();
    feedback("tap");
  }

  function clearRound() {
    idle();
    overflow = false;
    for (const f of fingers.values()) {
      f.el.remove();
      if (f.type !== "mouse" && pad.hasPointerCapture?.(f.id)) pad.releasePointerCapture(f.id);
    }
    fingers.clear();
    render();
  }

  function reset() {
    if (dialog.open) dialog.close();
    if (resetDialog.open) resetDialog.close();
    clearRound();
    nextNumber = 1;
    for (const group of Object.values(used)) {
      group.truth.clear();
      group.dare.clear();
    }
    feedback("tap");
    showToast(text.resetDone);
  }

  function askReset() {
    feedback("tap");
    resetDialog.showModal();
  }

  function toggleSim() {
    sim = !sim;
    writeBool(simKey, sim);
    renderControls();
    if (!sim) removeFingers([...fingers.values()].filter(f => f.type === "mouse"));
    play("tap");
  }

  function onDown(event) {
    event.preventDefault();
    const { pointerType, pointerId } = event;
    if (locked() || dialog.open) return;
    const point = localPoint(event);
    if (pointerType === "mouse") {
      if (!sim || performance.now() - lastTouchAt < config.mouseGuardMs) return;
      const hit = [...fingers.values()].find(f =>
        Math.hypot(f.x - point.x, f.y - point.y) <= config.hitRadius);
      if (hit) {
        removeFingers([hit]);
        play("tap");
      } else addFinger("sim-" + nextNumber, "mouse", point);
      return;
    }
    if (pointerType !== "touch" && pointerType !== "pen") return;
    try { pad.setPointerCapture(pointerId); }
    catch { /* 視窗也會接收放手與取消事件 */ }
    addFinger(pointerId, pointerType, point);
  }

  function onMove(event) {
    if (event.pointerType === "mouse") return;
    const f = fingers.get(event.pointerId);
    if (!f || f.released) return;
    const point = localPoint(event);
    position(f, point.x, point.y);
  }

  function onUp(event) {
    if (event.pointerType === "mouse") return;
    const f = fingers.get(event.pointerId);
    if (!f) {
      // 人數已滿時多放的手指放開後，提示改回目前手指數
      if (overflow && fingers.size <= players) {
        overflow = false;
        render();
      }
      return;
    }
    if (f.released) return;
    lastTouchAt = performance.now();
    removeFingers([f]);
  }

  function onTouchStart(event) {
    if (pad.contains(event.target)) {
      event.preventDefault();
      for (const touch of event.changedTouches) {
        const { x, y } = localPoint(touch);
        let nearest;
        let distance = Infinity;
        for (const f of fingers.values()) {
          if (f.type !== "touch" || f.touchId != null || f.released) continue;
          const d = Math.hypot(f.x - x, f.y - y);
          if (d < distance) {
            nearest = f;
            distance = d;
          }
        }
        if (nearest) nearest.touchId = touch.identifier;
      }
    } else if (event.touches.length > 1 && !event.target.closest("button")) {
      event.preventDefault();
    }
  }

  function onTouchCancel(event) {
    lastTouchAt = performance.now();
    const changed = new Set(Array.from(event.changedTouches, t => t.identifier));
    const active = new Set(Array.from(event.touches, t => t.identifier));
    const leaving = [...fingers.values()].filter(f => {
      if (f.type !== "touch" || f.released) return false;
      const id = f.touchId ?? f.id;
      return changed.has(id) || (!changed.size && !active.has(id));
    });
    if (leaving.length) removeFingers(leaving);
  }

  function bindPad() {
    window.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" || event.pointerType === "pen") lastTouchAt = performance.now();
      resumeAudio();
    }, { capture: true });
    pad.addEventListener("pointerdown", onDown, { passive: false });
    pad.addEventListener("pointermove", onMove);
    for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
      window.addEventListener(name, onUp, { capture: true });
    }
    document.addEventListener("touchstart", onTouchStart, { passive: false });
    document.addEventListener("touchcancel", onTouchCancel);
    document.addEventListener("touchmove", event => {
      if (event.target.closest?.(".player-track, dialog, .tod-card")) return;
      event.preventDefault();
    }, { passive: false });
    for (const name of ["gesturestart", "gesturechange", "gestureend",
      "contextmenu", "selectstart", "dblclick"]) {
      document.addEventListener(name, event => event.preventDefault(), { passive: false });
    }
    window.addEventListener("blur", () => {
      if (!locked()) clearRound();
    });
    window.addEventListener("pagehide", clearRound);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !locked()) clearRound();
    });
    if (window.ResizeObserver) new ResizeObserver(fitFingers).observe(pad);
    else window.addEventListener("resize", fitFingers);
  }

  function lockPageScroll() {
    window.scrollTo(0, 0);
    document.documentElement.scrollLeft = 0;
    document.documentElement.scrollTop = 0;
    document.body.scrollLeft = 0;
    document.body.scrollTop = 0;
    game.scrollLeft = 0;
    game.scrollTop = 0;
    cover.scrollLeft = 0;
    cover.scrollTop = 0;
  }

  function setPlayers(next) {
    players = Math.min(config.maxFingers, Math.max(config.minFingers, next));
    track.querySelectorAll("button").forEach(button => {
      button.classList.toggle("is-on", Number(button.dataset.players) === players);
    });
    lockPageScroll();
    renderControls();
  }

  function showCover() {
    if (dialog.open) dialog.close();
    cover.classList.remove("is-leaving");
    clearRound();
    nextNumber = 1;
    game.dataset.screen = "cover";
    cover.hidden = false;
    playScreen.hidden = true;
    setPlayers(players);
    startNeon();
  }

  function startPlay() {
    if (cover.classList.contains("is-leaving")) return;
    stopNeon();
    cover.classList.add("is-leaving");
    feedback("tap");
    window.setTimeout(() => {
      game.dataset.screen = "play";
      cover.hidden = true;
      playScreen.hidden = false;
      cover.classList.remove("is-leaving");
      clearRound();
      nextNumber = 1;
      renderControls();
    }, 280);
  }

  function bindCover() {
    for (let n = config.minFingers; n <= config.maxFingers; n++) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.players = String(n);
      button.dataset.testid = "tod-players-" + n;
      button.textContent = String(n);
      button.addEventListener("click", event => {
        event.preventDefault();
        setPlayers(n);
        button.focus({ preventScroll: true });
        lockPageScroll();
      });
      track.append(button);
    }
    const stepPlayers = delta => event => {
      event.preventDefault();
      setPlayers(players + delta);
      event.currentTarget.focus({ preventScroll: true });
      lockPageScroll();
    };
    $("#players-prev").addEventListener("click", stepPlayers(-1));
    $("#players-next").addEventListener("click", stepPlayers(1));
    cover.addEventListener("focusin", () => lockPageScroll());
    $("#play").addEventListener("click", startPlay);
    $$(".lang-switch [data-lang]").forEach(button => {
      button.addEventListener("click", () => {
        applyLanguage(button.dataset.lang);
        play("tap");
      });
    });
    setPlayers(config.defaultPlayers);
  }

  function init() {
    $("#theme-color").content = colors.background;
    for (const [key, value] of Object.entries(colors)) {
      document.documentElement.style.setProperty("--" + key, value);
    }
    bindCover();
    $("#rules").addEventListener("click", () => {
      feedback("tap");
      dialog.showModal();
      dialog.scrollTop = 0;
      $(".rules-steps").scrollTop = 0;
    });
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    $("#reset").addEventListener("click", askReset);
    $("#reset-yes").addEventListener("click", reset);
    $("#reset-no").addEventListener("click", () => resetDialog.close());
    resetDialog.addEventListener("click", event => {
      if (event.target !== resetDialog) return;
      const rect = resetDialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) resetDialog.close();
    });
    $("#back").addEventListener("click", showCover);
    $("#sound").addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      writeBool(soundKey, !soundEnabled);
      renderControls();
      if (soundEnabled) feedback("tap");
    });
    $$(".seg [data-level]").forEach(button => {
      button.addEventListener("click", () => {
        if (phase === "scan" || phase === "card") return;
        level = button.dataset.level;
        writeLevel(level);
        renderControls();
        play("tap");
      });
    });
    $("#sim").addEventListener("click", toggleSim);
    $("#truth").addEventListener("click", () => drawCard("truth"));
    $("#dare").addEventListener("click", () => drawCard("dare"));
    again.addEventListener("click", nextRound);
    bindPad();
    loadArt();
    applyLanguage(lang);
    idle();
    render();
    showCover();
    window.addEventListener("pointerdown", () => { gestured = true; }, { capture: true, passive: true });
    reduceMotion.addEventListener?.("change", () => {
      if (cover.hidden) return;
      if (reduceMotion.matches) stopNeon();
      else startNeon();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopNeon();
      else if (!cover.hidden) startNeon();
    });
  }

  init();
})();
