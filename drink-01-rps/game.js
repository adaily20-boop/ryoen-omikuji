(() => {
  "use strict";

  const { text, colors, assets, modes, defaultMode, beatMs, soundDefault } = window.GAME_CONFIG;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);
  const arena = $(".arena");
  const result = $(".result");
  const dialog = $("#instructions");
  const moves = $$("[data-move]");
  const modeButtons = $$("[data-mode]");
  const statsKey = "liangyuanshe.rps.stats.v1";
  const soundKey = "liangyuanshe.rps.sound.v1";
  const hands = ["scissors", "rock", "paper"]; // 下一項剋制前一項，首尾相接
  const memory = Math.max(0, Math.floor(modes.hard.memory));
  const history = [];
  const initialStats = { wins: 0, losses: 0, draws: 0, streak: 0, best: 0 };
  const stats = { ...initialStats };
  let mode = defaultMode;
  let soundEnabled = soundDefault;
  let choice = null;
  let beat = 0;
  let timer;
  let audio;

  // 部分 file:// 或隱私模式連讀取 localStorage 都可能被拒絕。
  function read(key) {
    try { return JSON.parse(window.localStorage.getItem(key)); }
    catch { return null; }
  }

  function save(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); }
    catch { /* 在本頁繼續使用記憶體中的狀態。 */ }
  }

  function restore() {
    const saved = read(statsKey);
    for (const key of Object.keys(stats)) {
      if (Number.isSafeInteger(saved?.[key]) && saved[key] >= 0) stats[key] = saved[key];
    }
    const preference = read(soundKey);
    if (typeof preference === "boolean") soundEnabled = preference;
  }

  function renderStats() {
    for (const [key, value] of Object.entries(stats)) {
      document.getElementById(key).textContent = value;
    }
  }

  function renderSound() {
    $("#sound").textContent = soundEnabled ? text.soundOn : text.soundOff;
    $("#sound").setAttribute("aria-pressed", String(soundEnabled));
  }

  // 先顯示內嵌備援。每種圖片以獨立的 Image 試載，成功後才交給畫面或分頁。
  const sources = {};
  function fallback(key) {
    const symbols = {
      logo: text.logoAlt, rock: "✊", scissors: "✌️", paper: "✋", unknown: "？",
      win: "✓", lose: "🍷", draw: "↻", favicon: "✊", bg: ""
    };
    const label = symbols[key].replaceAll("&", "&amp;").replaceAll("<", "&lt;");
    const width = key === "logo" ? 144 : 64;
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + width + ' 64">' +
      '<text x="50%" y="48" font-size="44" text-anchor="middle" fill="' + colors.primary +
      '" font-family="sans-serif" font-weight="bold">' + label + '</text></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function showArt(img, key) {
    img.dataset.art = key;
    img.src = sources[key];
  }

  function loadArt() {
    for (const [key, path] of Object.entries(assets)) {
      sources[key] = fallback(key);
      const update = () => {
        if (key === "favicon") $("#favicon").href = sources[key];
        $$('[data-art="' + key + '"]').forEach(img => showArt(img, key));
      };
      update();
      if (!path) continue;
      const image = new Image();
      image.onload = () => {
        sources[key] = path;
        update();
      };
      image.onerror = () => { sources[key] = fallback(key); };
      image.src = path;
    }
  }

  // 音效皆由短音組成。第一次使用者操作時才建立音訊環境。
  const tones = {
    click: [660], countdown: [330], win: [523, 659, 784, 1047],
    lose: [392, 311, 196], draw: [494, 494]
  };
  function play(name) {
    if (!soundEnabled) return;
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      if (!audio) audio = new Context();
      if (audio.state === "suspended") audio.resume().catch(() => {});
      const duration = name === "click" ? 0.05 : name === "countdown" ? 0.09 : 0.18;
      tones[name].forEach((frequency, index) => {
        const start = audio.currentTime + index * 0.105;
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.type = name === "lose" || name === "countdown" ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.095, start + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.start(start);
        oscillator.stop(start + duration);
      });
    } catch { /* 瀏覽器不支援音訊時仍可完成回合。 */ }
  }

  function setMode(id) {
    mode = id;
    modeButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    });
    $(".mode-hint").textContent = modes[mode].description;
  }

  function sample(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function counter(hand) {
    return hands[(hands.indexOf(hand) + 1) % hands.length];
  }

  function computerMove(player) {
    if (mode === "easy" && Math.random() < modes.easy.mercyChance) {
      return hands.find(hand => counter(hand) === player);
    }
    if (mode === "hard" && history.length && Math.random() < modes.hard.strength) {
      const counts = { scissors: 0, rock: 0, paper: 0 };
      for (const hand of history) counts[hand]++;
      const highest = Math.max(...Object.values(counts));
      const likely = hands.filter(hand => counts[hand] === highest);
      return counter(sample(likely));
    }
    return sample(hands);
  }

  function showResult(state, title, hint) {
    result.dataset.state = state;
    $(".headline h2").textContent = title;
    $(".result p").textContent = hint;
    const badge = $(".badge");
    badge.hidden = state === "ready" || state === "counting";
    if (!badge.hidden) showArt(badge, state);
  }

  function showHands(left, right, revealed) {
    showArt($("#player"), left);
    showArt($("#opponent"), right);
    $("#player").alt = revealed ? text.hands[left] : "";
    $("#opponent").alt = revealed ? text.hands[right] : text.unknown;
    arena.classList.toggle("counting", choice !== null && !revealed);
    arena.classList.toggle("revealed", revealed);
    result.classList.toggle("revealed", revealed);
  }

  function setChoice(hand) {
    choice = hand;
    moves.forEach(button => {
      button.disabled = hand !== null;
      button.classList.toggle("picked", button.dataset.move === hand);
    });
  }

  function reveal() {
    const player = choice;
    const opponent = computerMove(player);
    // 先決定對方的拳，再記錄本局，避免讀心模式看到當前選擇。
    history.push(player);
    if (history.length > memory) history.shift();
    const outcome = player === opponent ? "draw" : counter(opponent) === player ? "win" : "lose";
    if (outcome === "win") {
      stats.wins++;
      stats.streak++;
      stats.best = Math.max(stats.best, stats.streak);
    } else if (outcome === "lose") {
      stats.losses++;
      stats.streak = 0;
    } else {
      stats.draws++;
    }
    save(statsKey, stats);
    renderStats();
    setChoice(null);
    showHands(player, opponent, true);
    const hint = text[outcome + "Hint"]
      .replaceAll("{player}", text.hands[player])
      .replaceAll("{opponent}", text.hands[opponent]);
    showResult(outcome, text[outcome], hint);
    play(outcome);
  }

  function tick() {
    if (choice === null || dialog.open) return;
    if (beat >= text.countdown.length) {
      reveal();
      return;
    }
    showResult("counting", text.countdown[beat], text.countingHint);
    play("countdown");
    beat++;
    timer = setTimeout(tick, beatMs);
  }

  function start(hand) {
    if (choice !== null) return;
    setChoice(hand);
    beat = 0;
    showHands("rock", "rock", false);
    tick();
  }

  function ready() {
    clearTimeout(timer);
    setChoice(null);
    showHands("rock", "unknown", false);
    showResult("ready", text.ready, text.readyHint);
  }

  function init() {
    document.title = text.pageTitle;
    $("#theme-color").content = colors.background;
    for (const [key, color] of Object.entries(colors)) {
      document.documentElement.style.setProperty("--" + key, color);
    }
    document.documentElement.style.setProperty("--beat", beatMs + "ms");
    $$("[data-text]").forEach(el => { el.textContent = text[el.dataset.text]; });
    $$("[data-label]").forEach(el => el.setAttribute("aria-label", text[el.dataset.label]));
    $(".logo").alt = text.logoAlt;
    loadArt();
    restore();
    renderStats();
    renderSound();
    for (const line of text.rulesLines) {
      const li = document.createElement("li");
      li.textContent = line;
      $("dialog ol").append(li);
    }
    modeButtons.forEach(button => {
      const id = button.dataset.mode;
      button.querySelector("strong").textContent = modes[id].name;
      button.querySelector("span").textContent = modes[id].label;
      button.addEventListener("click", () => {
        play("click");
        setMode(id);
      });
    });
    moves.forEach(button => {
      const hand = button.dataset.move;
      button.querySelector("span").textContent = text.hands[hand];
      button.addEventListener("click", () => start(hand));
    });
    $("#sound").addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      save(soundKey, soundEnabled);
      renderSound();
      if (!soundEnabled && audio) {
        audio.close().catch(() => {});
        audio = null;
      }
      play("click");
    });
    $("#reset").addEventListener("click", () => {
      play("click");
      ready();
      history.length = 0;
      Object.assign(stats, initialStats);
      save(statsKey, stats);
      renderStats();
    });
    $("#rules").addEventListener("click", () => {
      play("click");
      clearTimeout(timer);
      dialog.showModal();
    });
    dialog.addEventListener("close", () => {
      play("click");
      if (choice !== null) timer = setTimeout(tick, beatMs);
    });
    setMode(mode);
    ready();
  }

  init();
})();
