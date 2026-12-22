(() => {
  "use strict";

  const config = window.GAME_CONFIG;
  const { text, colors, assets } = config;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);
  const board = $(".board");
  const pad = $(".tip-pad");
  const empty = $(".tip-empty");
  const count = $(".tip-count");
  const beam = $(".tip-beam");
  const hint = $(".hint");
  const banner = $(".tip-banner");
  const again = $("#again");
  const dialog = $("#instructions");

  // 先保留 CSS 和文字，試載成功才套圖。稍後加入的光環也共用試載結果。
  const sources = {};
  function showArt(img, key) {
    img.dataset.art = key;
    img.hidden = !sources[key];
    if (sources[key]) img.src = sources[key];
    else img.removeAttribute("src");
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

  const simKey = "liangyuan-tip-sim";
  const soundKey = "liangyuan-muted";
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

  let sim = readBool(simKey, config.simDefault);
  let soundEnabled = !readBool(soundKey, !config.soundDefault);
  let pickCount = config.pickDefault;
  let audio;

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

  function renderControls() {
    $("#sound").textContent = soundEnabled ? text.soundOn : text.soundOff;
    $("#sound").setAttribute("aria-pressed", String(soundEnabled));
    $("#sim").textContent = sim ? text.simOn : text.simOff;
    $("#sim").classList.toggle("primary", sim);
    $("#sim").setAttribute("aria-pressed", String(sim));
    $$("[data-pick]").forEach(button => {
      const on = Number(button.dataset.pick) === pickCount;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    // 只在完整句子之間換行，不把「虛擬手指」等詞拆開。
    empty.replaceChildren();
    for (const sentence of (sim ? text.emptySim : text.emptyTouch).match(/[^。]+。?/g) || []) {
      const line = document.createElement("span");
      line.textContent = sentence;
      empty.append(line);
    }
  }

  const fingers = new Map();
  let nextNumber = 1;
  let lastTouchAt = -Infinity;
  let phase = "idle";
  let winners = [];
  let frame, timer;
  let hot = null;

  // 與 shared/random.ts 相同，每抽中一次就從候選池移除該項。
  function sample(items, amount) {
    const pool = [...items];
    const out = [];
    const n = Math.min(amount, pool.length);
    for (let i = 0; i < n; i++) {
      const index = Math.floor(Math.random() * pool.length);
      out.push(pool.splice(index, 1)[0]);
    }
    return out;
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

  // 出現「再抽一次」或轉向時，避免原本靠近邊界的手指落到區域外。
  function fitFingers() {
    const rect = pad.getBoundingClientRect();
    for (const f of fingers.values()) {
      position(f, clamp(f.x, rect.width), clamp(f.y, rect.height));
    }
  }

  function render() {
    const result = phase === "result";
    board.dataset.phase = phase;
    pad.classList.toggle("is-scan", phase === "scan");
    empty.hidden = fingers.size !== 0;
    count.hidden = phase !== "countdown";
    beam.hidden = phase !== "scan";
    const suffix = phase === "countdown" ? text.counting : phase === "scan" ? text.scanning : "";
    hint.textContent = text.count.replaceAll("{n}", String(fingers.size)) + suffix;
    banner.hidden = again.hidden = !result;
    banner.textContent = result ? (winners.length > 1 ? text.winners : text.winner) : "";
    for (const f of fingers.values()) {
      const won = winners.includes(f.id);
      f.el.classList.toggle("is-winner", result && won);
      f.el.classList.toggle("is-out", result && !won);
    }
  }

  function idle() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    phase = "idle";
    count.textContent = config.countdownSec;
    winners = [];
    hot = null;
  }

  function beginScan() {
    const ids = [...fingers.keys()];
    winners = sample(ids, pickCount);
    phase = "scan";
    render();
    const start = performance.now();
    const stepMs = config.scanMs / config.hopSteps;
    let step = 0;

    function hop() {
      step += 1;
      let id = ids[Math.floor(Math.random() * ids.length)];
      if (step / config.hopSteps >= config.lockAt) id = winners[step % winners.length];
      hot?.classList.remove("is-hot");
      hot = fingers.get(id).el;
      hot.classList.add("is-hot");
      if (step % 2 === 0) play("tick");
      if (step < config.hopSteps) {
        // 每一步對齊同一起點，避免 87.5ms 取整誤差累積。
        timer = setTimeout(hop, start + (step + 1) * stepMs - performance.now());
        return;
      }
      hot.classList.remove("is-hot");
      hot = null;
      phase = "result";
      feedback("lock");
      // 鎖定中收到的放手或取消，等最後一步才一起結算。
      removeFingers([...fingers.values()].filter(f => f.released));
      fitFingers();
    }
    timer = setTimeout(hop, stepMs);
  }

  function countdown() {
    phase = "countdown";
    winners = [];
    let last = config.countdownSec;
    count.textContent = last;
    const end = performance.now() + last * 1000;
    function update(now) {
      // 第一幀的時間戳可能早於按下時刻，倒數不能因此往上跳。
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
  }

  function syncCountdown() {
    if (phase === "scan" || phase === "result") return;
    if (fingers.size >= config.minFingers) {
      if (phase !== "countdown") countdown();
    } else if (phase === "countdown") idle();
  }

  function addFinger(id, type, point) {
    if (fingers.has(id)) return;
    const n = nextNumber++;
    const color = config.fingerColors[(n - 1) % config.fingerColors.length];
    const el = document.createElement("div");
    el.className = "finger";
    el.dataset.testid = "tip-finger-" + n;
    el.style.setProperty("--ring", color.ring);
    el.style.setProperty("--number", color.ink);
    el.style.animationDelay = n * 80 + "ms";
    el.textContent = n;
    for (const key of ["fingerRing", "winnerMark"]) {
      const img = new Image();
      img.alt = "";
      showArt(img, key);
      el.append(img);
    }
    const finger = { id, type, el };
    fingers.set(id, finger);
    position(finger, point.x, point.y);
    pad.append(el);
    syncCountdown();
    render();
    feedback("tap");
  }

  function removeFingers(leaving) {
    if (phase === "scan") {
      for (const f of leaving) f.released = true;
      return;
    }
    for (const f of leaving) {
      fingers.delete(f.id);
      f.el.remove();
    }
    if (phase === "result") {
      winners = winners.filter(id => fingers.has(id));
      if (!winners.length || fingers.size < config.minFingers) idle();
    } else syncCountdown();
    render();
  }

  function redraw() {
    if (fingers.size < config.minFingers) idle();
    else {
      countdown();
      play("tap");
    }
    render();
  }

  function clearRound() {
    idle();
    for (const f of fingers.values()) {
      f.el.remove();
      if (f.type !== "mouse" && pad.hasPointerCapture?.(f.id)) pad.releasePointerCapture(f.id);
    }
    fingers.clear();
    render();
  }

  function reset() {
    if (dialog.open) dialog.close();
    clearRound();
    nextNumber = 1;
    feedback("tap");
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
    if (phase === "scan" || dialog.open) return;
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
    if (!f || f.released) return;
    lastTouchAt = performance.now();
    removeFingers([f]);
  }

  // Touch.identifier 與 PointerEvent.pointerId 可能不同。按下時按位置配對，
  // 只收到 touchcancel 時也能移除正確的手指，不影響其他玩家。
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
    for (const name of ["touchmove", "gesturestart", "gesturechange", "gestureend",
      "contextmenu", "selectstart", "dblclick"]) {
      document.addEventListener(name, event => event.preventDefault(), { passive: false });
    }
    window.addEventListener("blur", clearRound);
    window.addEventListener("pagehide", clearRound);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearRound();
    });
    if (window.ResizeObserver) new ResizeObserver(fitFingers).observe(pad);
    else window.addEventListener("resize", fitFingers);
  }

  function init() {
    document.title = text.pageTitle;
    $("#theme-color").content = colors.background;
    for (const [key, value] of Object.entries(colors)) {
      document.documentElement.style.setProperty("--" + key, value);
    }
    $$("[data-text]").forEach(el => { el.textContent = text[el.dataset.text]; });
    $(".logo img").alt = text.logoAlt;
    $(".seg").setAttribute("aria-label", text.pickLabel);
    for (const line of text.rulesLines) {
      const li = document.createElement("li");
      li.textContent = line;
      $("dialog ol").append(li);
    }
    $("#rules").addEventListener("click", () => {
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
      writeBool(soundKey, !soundEnabled);
      renderControls();
      if (soundEnabled) feedback("tap");
    });
    $$("[data-pick]").forEach(button => {
      button.addEventListener("click", () => {
        pickCount = Number(button.dataset.pick);
        renderControls();
      });
    });
    $("#sim").addEventListener("click", toggleSim);
    again.addEventListener("click", redraw);
    bindPad();
    loadArt();
    renderControls();
    idle();
    render();
  }

  init();
})();
