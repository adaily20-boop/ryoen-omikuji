(() => {
  "use strict";

  const config = window.GAME_CONFIG;
  const { text, colors, assets } = config;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);
  const board = $(".board");
  const pad = $(".bw-pad");
  const dialog = $("#instructions");
  const log = $(".bw-log");
  const format = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

  // 與原型 logic.ts、shared/random.ts 保持相同的抽樣順序與同分處理。
  const MOVES = ["rock", "paper", "scissors"];
  const BEATS = { rock: "scissors", paper: "rock", scissors: "paper" };
  const DIRS = ["up", "down", "left", "right"];
  const otherRole = role => role === "attack" ? "defend" : "attack";
  const pick = items => items[Math.floor(Math.random() * items.length)];

  function judgeRps(player, cpu) {
    if (player === cpu) return "draw";
    return BEATS[player] === cpu ? "win" : "lose";
  }

  function directionFromDelta(dx, dy) {
    if (Math.hypot(dx, dy) < config.swipePx) return null;
    const deg = Math.atan2(dy, dx) * 180 / Math.PI;
    if (deg >= -45 && deg < 45) return "right";
    if (deg >= 45 && deg < 135) return "down";
    if (deg >= -135 && deg < -45) return "up";
    return "left";
  }

  function argmax(scores) {
    const best = Math.max(...Object.values(scores));
    return pick(Object.keys(scores).filter(key => scores[key] === best));
  }

  function predictDir(history) {
    if (!history.length) return pick(DIRS);
    const recent = history.slice(-config.memory);
    const freq = { up: 0, down: 0, left: 0, right: 0 };
    recent.forEach((dir, index) => { freq[dir] += 1 + index * 0.2; });

    // 統計過去每次出現最後一個方向之後，下一手選了什麼。
    const trans = { up: 0.3, down: 0.3, left: 0.3, right: 0.3 };
    const last = history[history.length - 1];
    for (let i = 0; i < history.length - 1; i++) {
      if (history[i] === last) trans[history[i + 1]] += 1;
    }
    const scores = {};
    for (const dir of DIRS) scores[dir] = freq[dir] + trans[dir] * 1.5;
    return argmax(scores);
  }

  function chooseCpuDir(cpuRole, history) {
    if (history.length < config.minHistory || Math.random() > config.readRate) return pick(DIRS);
    const predicted = predictDir(history);
    if (cpuRole === "attack") return predicted;
    return pick(DIRS.filter(dir => dir !== predicted));
  }

  // 保留文字與 CSS 底圖，試載成功才顯示圖片。方向鍵與揭曉欄共用同一組圖。
  const sources = {};
  function showArt(img, key) {
    img.dataset.art = key;
    img.hidden = !sources[key];
    if (sources[key]) img.src = sources[key];
    else img.removeAttribute("src");
  }

  function updateArt(key) {
    document.querySelectorAll('img[data-art="' + key + '"]').forEach(img => showArt(img, key));
  }

  function loadArt() {
    const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" rx="7" fill="' + colors.background + '"/>' +
      '<path d="M5 16h21m-9-9 9 9-9 9" fill="none" stroke="' + colors.primary + '" stroke-width="4"/></svg>';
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
    // 揭曉欄後續使用圖片時若失敗，也立即退回文字。
    document.addEventListener("error", event => {
      const key = event.target.dataset?.art;
      if (!key || !sources[key]) return;
      delete sources[key];
      updateArt(key);
    }, true);
  }

  function arrow(dir) {
    const mark = document.createElement("span");
    mark.className = "arrow";
    mark.setAttribute("aria-hidden", "true");
    const img = new Image();
    img.alt = "";
    showArt(img, dir);
    const fallback = document.createElement("span");
    fallback.textContent = text.arrows[dir];
    mark.append(img, fallback);
    return mark;
  }

  // 同原型以 1 表示靜音，0 表示開啟。file:// 或隱私模式可能拒絕儲存。
  const soundKey = "liangyuan-muted";
  let soundEnabled = config.soundDefault;
  try {
    const muted = window.localStorage.getItem(soundKey);
    if (muted === "1" || muted === "0") soundEnabled = muted === "0";
  } catch { /* 使用設定檔的預設值 */ }

  let audio;
  const tones = {
    tap: [520, .06, "triangle", .05],
    throw: [240, .08, "square", .04, 320],
    win: [523, .16, "triangle", .08, 784],
    lose: [320, .22, "sawtooth", .05, 140],
    draw: [440, .12, "triangle", .05]
  };
  const vibrations = {
    tap: 10, throw: [18, 50, 18, 50, 28], win: [12, 40, 18], lose: [50, 30, 90], draw: 16
  };

  function resumeAudio() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!soundEnabled || !Context) return;
    try {
      if (!audio) audio = new Context();
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch { /* 不支援 Web Audio 時仍可遊玩 */ }
  }

  function tone(freq, duration, type, volume, endFreq) {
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

  function play(name) {
    if (!soundEnabled) return;
    resumeAudio();
    if (!audio) return;
    try {
      tone(...tones[name]);
      if (name === "win") {
        tone(659, .14, "triangle", .06, 880);
        tone(784, .18, "triangle", .05);
      }
    } catch { /* 音效失敗不影響遊戲 */ }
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

  function toggleSound() {
    soundEnabled = !soundEnabled;
    try { window.localStorage.setItem(soundKey, soundEnabled ? "0" : "1"); }
    catch { /* 保留本頁設定 */ }
    renderSound();
    if (soundEnabled) feedback("tap");
  }

  let phase = "rps";
  let role = null;
  let timer;
  let swipe = null;
  const history = { attack: [], defend: [] };
  const drinks = { me: 0, them: 0 };

  function setPhase(next) {
    phase = next;
    swipe = null;
    board.dataset.phase = phase;
    const guessing = phase === "rps" || phase === "rps-throw" || phase === "announce";
    $(".matchup").hidden = $(".guess").hidden = !guessing;
    $(".bw-role").dataset.role = role || "ready";
    $(".bw-role").textContent = text.role[role || "ready"];
    $$("[data-move]").forEach(button => { button.disabled = phase !== "rps"; });

    pad.hidden = $(".pad-hint").hidden = guessing;
    $(".bw-mid span").textContent = role ? text.action[role] : "";
    $$("[data-dir]").forEach(button => { button.disabled = phase !== "duel"; });
    $(".bw-reveal").hidden = phase !== "reveal" && phase !== "branch";
    $(".bw-actions").hidden = phase !== "branch";
    $("#me").textContent = drinks.me;
    $("#them").textContent = drinks.them;
    $(".history").hidden = !log.childElementCount;
    if (phase === "rps" || phase === "duel") board.scrollTop = 0;
  }

  function showGuess(note, move, cpu) {
    $('[data-testid="bw-rps-note"]').textContent = note;
    $("#moves").hidden = !move;
    $("#moves").textContent = move ? format(cpu ? text.moves : text.playerMove, {
      player: text.hands[move], opponent: text.hands[cpu]
    }) : "";
    $$("[data-move]").forEach(button => {
      button.classList.toggle("picked", button.dataset.move === move);
    });
  }

  function playRps(move) {
    if (phase !== "rps" || dialog.open) return;
    showGuess(text.throwing, move);
    setPhase("rps-throw");
    feedback("throw");
    timer = window.setTimeout(() => {
      const cpu = pick(MOVES);
      const outcome = judgeRps(move, cpu);
      showGuess(format(text.rps[outcome], {
        player: text.hands[move], opponent: text.hands[cpu]
      }), move, cpu);
      if (outcome === "draw") {
        setPhase("rps");
        feedback("draw");
        return;
      }
      role = outcome === "win" ? "attack" : "defend";
      setPhase("announce");
      feedback(outcome);
      timer = window.setTimeout(() => setPhase("duel"), config.announceMs);
    }, config.throwMs);
  }

  function reveal(side, sideRole, dir) {
    const column = $("#" + side);
    column.firstElementChild.textContent = format(text[side + "Action"], { action: text.action[sideRole] });
    column.querySelector("b").replaceChildren(dir ? arrow(dir) : text.unknown);
    column.lastElementChild.textContent = dir ? text.directions[dir] : text.waiting;
  }

  function finishRound(dir, cpu) {
    reveal("opponent", otherRole(role), cpu);
    const same = dir === cpu;
    const drinker = role === "attack" ? "them" : "me";
    if (same) drinks[drinker]++;
    history[role] = [...history[role], dir].slice(-config.memory);

    const entry = document.createElement("p");
    entry.textContent = format(text.log.line, {
      role: text.log[role], player: text.directions[dir], opponent: text.directions[cpu],
      result: text.log[same ? drinker : "different"]
    });
    log.prepend(entry);
    if (log.childElementCount > 8) log.lastElementChild.remove();
    log.scrollTop = 0;

    $(".result strong").textContent = text.result[same ? role : "different"];
    $(".result p").textContent = same ? text.sameHint : text.differentHint;
    $("#again").hidden = !same;
    $("#continue").hidden = $("#back").hidden = same;
    setPhase("branch");
    feedback(same ? (role === "attack" ? "win" : "lose") : "draw");
  }

  function chooseDir(dir) {
    if (phase !== "duel" || !role || dialog.open) return;
    // 先用已揭曉的同角色歷史選方向，本輪的方向等揭曉後才寫入。
    const cpu = chooseCpuDir(otherRole(role), history[role]);
    reveal("player", role, dir);
    reveal("opponent", otherRole(role), null);
    setPhase("reveal");
    feedback("throw");
    timer = window.setTimeout(() => finishRound(dir, cpu), config.revealMs);
  }

  function backToRps() {
    // 原型回到猜拳時保留角色列，只有頂欄「重來」才清除角色與歷史。
    showGuess(text.retry);
    setPhase("rps");
    play("tap");
  }

  function reset() {
    window.clearTimeout(timer);
    if (dialog.open) dialog.close();
    role = null;
    history.attack = [];
    history.defend = [];
    drinks.me = drinks.them = 0;
    log.replaceChildren();
    showGuess(text.ready);
    setPhase("rps");
    feedback("tap");
  }

  function bindPad() {
    $$("[data-dir]").forEach(button => {
      const dir = button.dataset.dir;
      button.append(arrow(dir), text.directions[dir]);
      button.addEventListener("click", () => chooseDir(dir));
    });
    pad.addEventListener("pointerdown", event => {
      if (phase !== "duel" || dialog.open || event.button !== 0 || swipe) return;
      swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
      // 由按下的元素捕捉，短按方向鍵仍會觸發原本的 click。
      try { event.target.setPointerCapture(event.pointerId); }
      catch { /* 仍可接收方向區內的放開事件 */ }
    });
    pad.addEventListener("pointerup", event => {
      if (event.pointerId !== swipe?.id) return;
      const dir = directionFromDelta(event.clientX - swipe.x, event.clientY - swipe.y);
      swipe = null;
      if (dir) chooseDir(dir);
    });
    for (const name of ["pointercancel", "lostpointercapture"]) {
      pad.addEventListener(name, event => {
        if (event.pointerId === swipe?.id) swipe = null;
      });
    }
    window.addEventListener("blur", () => { swipe = null; });
    const keys = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
    window.addEventListener("keydown", event => {
      if (phase !== "duel" || dialog.open || !keys[event.key]) return;
      event.preventDefault();
      chooseDir(keys[event.key]);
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
    for (const line of text.rulesLines) {
      const li = document.createElement("li");
      li.textContent = line;
      $("dialog ol").append(li);
    }

    window.addEventListener("pointerdown", resumeAudio, { capture: true });
    $("#rules").addEventListener("click", () => {
      swipe = null;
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
    $("#sound").addEventListener("click", toggleSound);
    $$("[data-move]").forEach(button => {
      const move = button.dataset.move;
      button.querySelector("span").textContent = text.hands[move];
      button.addEventListener("click", () => playRps(move));
    });
    bindPad();
    $("#again").addEventListener("click", backToRps);
    $("#back").addEventListener("click", backToRps);
    $("#continue").addEventListener("click", () => {
      setPhase("duel");
      play("tap");
    });
    loadArt();
    renderSound();
    showGuess(text.ready);
    setPhase("rps");
  }

  init();
})();
