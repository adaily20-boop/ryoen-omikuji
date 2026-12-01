/* 良緣社共用排行榜模組
 * 用法：
 *   <script src="../leaderboard/leaderboard.js"></script>
 *   <script>
 *     window.RyoenLB = RyoenLeaderboard.mount({
 *       gameId: 'snake',          // 每款遊戲一個 id，美式/日式請分開
 *       backend: 'mock',          // 'mock' | 'apps-script'
 *       endpoint: '',             // Apps Script 網頁應用程式網址
 *       maxScore: 300,
 *       title: '貪食X 排行榜',
 *       palette: 'ryoen-boy',     // 或自訂 { bg, panel, ink, mid, lit }
 *       mount: document.querySelector('.desk'),
 *       onReplay: function () { startGame(); }
 *     });
 *     // 遊戲結束時：RyoenLB.open({ score: 12 });
 *   </script>
 * 上線前把 backend 改成 'apps-script' 並填 endpoint。endpoint 空白時自動退回 mock。
 */
(function (root) {
  'use strict';

  var PRESETS = {
    'ryoen-boy': { bg: '#9bbc0f', panel: '#8bac0f', ink: '#0f380f', mid: '#306230', lit: '#9bbc0f' },
    'arcade-us': { bg: '#140818', panel: '#2a1030', ink: '#ffe27a', mid: '#ff7ad9', lit: '#7af0ff' },
    'arcade-jp': { bg: '#14040c', panel: '#2a0814', ink: '#ffd0de', mid: '#ff4f86', lit: '#fff1a8' }
  };

  var SEED = {
    snake: [
      { nick: '松茸王', score: 86 },
      { nick: '厭世菇', score: 64 },
      { nick: 'OH_WELL', score: 51 },
      { nick: '咖啡豆', score: 44 },
      { nick: '良緣X', score: 39 },
      { nick: '短腿菇', score: 33 },
      { nick: 'KINOKO', score: 28 },
      { nick: 'PIXEL', score: 21 },
      { nick: 'BOY800', score: 17 },
      { nick: '小惡魔', score: 12 }
    ],
    'xonix-us': [
      { nick: 'SUNSET', score: 4200 },
      { nick: '霓虹', score: 3880 },
      { nick: 'MIAMI', score: 3500 }
    ],
    'xonix-jp': [
      { nick: '小惡魔', score: 4100 },
      { nick: '夜池', score: 3660 },
      { nick: 'AKUMA', score: 3290 }
    ],
    'whack-matsutake': [
      { nick: '挖鼻孔', score: 1800 },
      { nick: '扭一下', score: 1500 },
      { nick: '翻白眼', score: 1280 },
      { nick: '吐舌頭', score: 1100 },
      { nick: '裝死王', score: 980 },
      { nick: '欠揍菇', score: 860 },
      { nick: '斜眼笑', score: 740 },
      { nick: 'PEEKIT', score: 620 },
      { nick: 'KINOKO', score: 480 },
      { nick: '短腿哥', score: 320 }
    ]
  };

  var STYLE = [
    '.ryoen-lb, .ryoen-lb * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }',
    '.ryoen-lb {',
    '  width: min(92vw, 440px);',
    '  margin: 8px auto 0;',
    '  background: var(--lb-bg);',
    '  color: var(--lb-ink);',
    '  border: 3px solid var(--lb-ink);',
    '  box-shadow: 3px 3px 0 var(--lb-ink);',
    '  font-family: "Courier New", "Noto Sans Mono CJK TC", "PingFang TC", "Noto Sans TC", monospace;',
    '  -webkit-font-smoothing: none;',
    '  image-rendering: pixelated;',
    '  text-transform: none;',
    '  user-select: text;',
    '  -webkit-user-select: text;',
    '  touch-action: auto;',
    '  position: relative;',
    '  z-index: 20;',
    '}',
    '.ryoen-lb[hidden] { display: none !important; }',
    '.ryoen-lb-hd {',
    '  display: flex; align-items: center; justify-content: space-between;',
    '  gap: 8px; padding: 7px 8px 6px;',
    '  background: var(--lb-ink); color: var(--lb-bg);',
    '  font-weight: 700; letter-spacing: .08em;',
    '  font-size: 12px;',
    '}',
    '.ryoen-lb-hd b { font-weight: 700; }',
    '.ryoen-lb-x {',
    '  appearance: none; border: 0; background: var(--lb-bg); color: var(--lb-ink);',
    '  font: inherit; font-weight: 700; line-height: 1; padding: 2px 6px; cursor: pointer;',
    '}',
    '.ryoen-lb-body { background: var(--lb-bg); padding: 8px 8px 10px; }',
    '.ryoen-lb-sc {',
    '  display: flex; justify-content: space-between; align-items: baseline;',
    '  font-size: 12px; font-weight: 700; margin: 0 0 6px; letter-spacing: .04em;',
    '}',
    '.ryoen-lb-sc .dim { color: var(--lb-mid); font-weight: 700; }',
    '.ryoen-lb-form { display: flex; gap: 6px; margin: 0 0 8px; }',
    '.ryoen-lb-form input {',
    '  flex: 1; min-width: 0; height: 32px; padding: 0 8px;',
    '  border: 2px solid var(--lb-ink); background: var(--lb-panel); color: var(--lb-ink);',
    '  font: inherit; font-size: 13px; font-weight: 700; border-radius: 0;',
    '  outline: none; user-select: text; -webkit-user-select: text; touch-action: manipulation;',
    '}',
    '.ryoen-lb-form input:focus { background: var(--lb-lit); }',
    '.ryoen-lb-form button, .ryoen-lb-actions button {',
    '  appearance: none; border-radius: 0; cursor: pointer;',
    '  border: 2px solid var(--lb-ink); background: var(--lb-ink); color: var(--lb-bg);',
    '  font: inherit; font-size: 12px; font-weight: 700; letter-spacing: .06em;',
    '  height: 32px; padding: 0 10px; white-space: nowrap;',
    '}',
    '.ryoen-lb-actions button.ghost { background: var(--lb-panel); color: var(--lb-ink); }',
    '.ryoen-lb-form button[disabled], .ryoen-lb-actions button[disabled] { opacity: .45; cursor: default; }',
    '.ryoen-lb-msg { min-height: 16px; font-size: 11px; font-weight: 700; color: var(--lb-mid); margin: -2px 0 6px; }',
    '.ryoen-lb-msg.err { color: var(--lb-ink); }',
    '.ryoen-lb-msg.ok { color: var(--lb-ink); }',
    '.ryoen-lb-table {',
    '  width: 100%; border-collapse: collapse; font-size: 11px; font-weight: 700;',
    '  max-height: 220px; overflow: auto; display: block;',
    '}',
    '.ryoen-lb-table table { width: 100%; border-collapse: collapse; }',
    '.ryoen-lb-table th, .ryoen-lb-table td {',
    '  text-align: left; padding: 3px 4px; border-bottom: 1px solid var(--lb-mid);',
    '  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;',
    '}',
    '.ryoen-lb-table th { color: var(--lb-mid); font-weight: 700; letter-spacing: .08em; font-size: 10px; }',
    '.ryoen-lb-table td.rk { width: 28px; color: var(--lb-mid); }',
    '.ryoen-lb-table td.sc { width: 64px; text-align: right; font-variant-numeric: tabular-nums; }',
    '.ryoen-lb-table tr.me td { background: var(--lb-ink); color: var(--lb-bg); }',
    '.ryoen-lb-table tr.me td.rk { color: var(--lb-bg); }',
    '.ryoen-lb-actions { display: flex; gap: 6px; margin-top: 8px; }',
    '.ryoen-lb-actions button { flex: 1; }',
    '.ryoen-lb-off { font-size: 10px; letter-spacing: .08em; opacity: .7; }',
    '@media (max-height: 920px) {',
    '  .ryoen-lb {',
    '    position: fixed;',
    '    left: 50%;',
    '    bottom: calc(8px + env(safe-area-inset-bottom, 0px));',
    '    transform: translateX(-50%);',
    '    margin: 0;',
    '    max-height: min(42dvh, 360px);',
    '    overflow: auto;',
    '    box-shadow: 3px 3px 0 var(--lb-ink), 0 -16px 28px rgba(0,0,0,.4);',
    '  }',
    '  .ryoen-lb-table { max-height: 132px; }',
    '}'
  ].join('\n');

  var styleOnce = false;
  function ensureStyle() {
    if (styleOnce) return;
    styleOnce = true;
    var el = document.createElement('style');
    el.setAttribute('data-ryoen-lb', '1');
    el.textContent = STYLE;
    document.head.appendChild(el);
  }

  function palOf(p) {
    if (!p) return PRESETS['ryoen-boy'];
    if (typeof p === 'string') return PRESETS[p] || PRESETS['ryoen-boy'];
    var base = PRESETS[p.preset] || PRESETS['ryoen-boy'];
    var out = {};
    for (var k in base) out[k] = base[k];
    for (var j in p) if (j !== 'preset') out[j] = p[j];
    return out;
  }

  function now() { return Date.now(); }

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function storeGet(key, fallback) {
    try { return safeParse(localStorage.getItem(key), fallback); } catch (e) { return fallback; }
  }
  function storeSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
  }

  function chars(s) { return Array.from(String(s || '')); }

  function normalizeNick(s) {
    return String(s || '').trim().replace(/\s+/g, '');
  }

  function validNick(s) {
    var cs = chars(s);
    if (cs.length < 3 || cs.length > 8) return false;
    for (var i = 0; i < cs.length; i++) {
      if (!/^[\p{L}\p{N}_.\-·─☆★]$/u.test(cs[i])) return false;
    }
    return true;
  }

  function validScore(n, max) {
    if (typeof n !== 'number' || !isFinite(n)) return false;
    if (n !== Math.floor(n)) return false;
    if (n < 0 || n > max) return false;
    return true;
  }

  function sortRows(rows) {
    return (rows || []).slice().sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return (a.at || 0) - (b.at || 0);
    });
  }

  function uid() {
    var id = storeGet('ryoen-lb-uid', '');
    if (!id) {
      id = 'u' + Math.random().toString(36).slice(2, 10) + now().toString(36);
      storeSet('ryoen-lb-uid', id);
    }
    return id;
  }

  function getRates(gameId) {
    return storeGet('ryoen-lb-rate-' + gameId, []) || [];
  }
  function pushRate(gameId) {
    var t = now();
    var arr = getRates(gameId).filter(function (x) { return t - x < 60 * 60 * 1000; });
    arr.push(t);
    storeSet('ryoen-lb-rate-' + gameId, arr);
  }
  function rateError(gameId, minGap, maxPerHour) {
    var t = now();
    var arr = getRates(gameId).filter(function (x) { return t - x < 60 * 60 * 1000; });
    if (arr.length && t - arr[arr.length - 1] < minGap) return '請稍候再送';
    if (arr.length >= maxPerHour) return '這局先歇一下，稍後再挑戰';
    return '';
  }

  function mockKey(gameId) { return 'ryoen-lb-mock-' + gameId; }
  function localKey(gameId) { return 'ryoen-lb-local-' + gameId; }

  function seedMock(gameId) {
    var cur = storeGet(mockKey(gameId), null);
    if (cur && cur.length) return cur;
    var rows = (SEED[gameId] || []).map(function (r, i) {
      return { nick: r.nick, score: r.score, at: now() - (i + 1) * 86400000, src: 'seed' };
    });
    storeSet(mockKey(gameId), rows);
    return rows;
  }

  function mergeLocal(remote, local, topN) {
    var all = (remote || []).concat(local || []);
    var seen = {};
    var out = [];
    sortRows(all).forEach(function (r) {
      var k = (r.nick || '') + '#' + r.score + '#' + (r.at || 0);
      if (seen[k]) return;
      seen[k] = 1;
      out.push(r);
    });
    return out.slice(0, topN);
  }

  function requestJson(url, timeoutMs) {
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeoutMs || 8000);
    var opts = { method: 'GET', cache: 'no-store' };
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (res) {
      if (!res.ok) throw new Error('http ' + res.status);
      return res.json();
    }).finally(function () { clearTimeout(timer); });
  }

  function qs(params) {
    var parts = [];
    Object.keys(params).forEach(function (k) {
      if (params[k] === undefined || params[k] === null || params[k] === '') return;
      parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k]));
    });
    return parts.join('&');
  }

  function joinUrl(endpoint, params) {
    var base = String(endpoint || '').replace(/\/+$/, '');
    var sep = base.indexOf('?') >= 0 ? '&' : '?';
    return base + sep + qs(params);
  }

  function mount(opts) {
    opts = opts || {};
    ensureStyle();

    var gameId = String(opts.gameId || 'game').slice(0, 32);
    var maxScore = opts.maxScore == null ? 99999 : (+opts.maxScore || 0);
    var topN = opts.topN || 20;
    var minGap = opts.rateLimitMs || 30000;
    var maxPerHour = opts.maxPerHour || 8;
    var title = opts.title || '排行榜';
    var pal = palOf(opts.palette);
    var host = opts.mount;
    if (typeof host === 'string') host = document.querySelector(host);
    if (!host) host = document.querySelector('.desk') || document.body;

    var backend = opts.backend || 'mock';
    var endpoint = (opts.endpoint || '').trim();
    if (backend === 'apps-script' && !endpoint) backend = 'mock';

    var open = false;
    var pendingScore = 0;
    var lastRows = [];
    var highlight = '';
    var submittedFor = null;

    var rootEl = document.createElement('div');
    rootEl.className = 'ryoen-lb';
    rootEl.hidden = true;
    rootEl.setAttribute('lang', 'zh-Hant');
    rootEl.style.setProperty('--lb-bg', pal.bg);
    rootEl.style.setProperty('--lb-panel', pal.panel);
    rootEl.style.setProperty('--lb-ink', pal.ink);
    rootEl.style.setProperty('--lb-mid', pal.mid);
    rootEl.style.setProperty('--lb-lit', pal.lit);

    rootEl.innerHTML =
      '<div class="ryoen-lb-hd"><b></b><span class="ryoen-lb-off"></span><button type="button" class="ryoen-lb-x" aria-label="關閉">X</button></div>' +
      '<div class="ryoen-lb-body">' +
        '<div class="ryoen-lb-sc"><span class="you"></span><span class="dim"></span></div>' +
        '<form class="ryoen-lb-form" autocomplete="off">' +
          '<input type="text" maxlength="8" inputmode="text" spellcheck="false" placeholder="暱稱 3–8 字" aria-label="暱稱">' +
          '<button type="submit">登錄</button>' +
        '</form>' +
        '<div class="ryoen-lb-msg" aria-live="polite"></div>' +
        '<div class="ryoen-lb-table"><table><thead><tr><th class="rk">#</th><th>NAME</th><th class="sc">SC</th></tr></thead><tbody></tbody></table></div>' +
        '<div class="ryoen-lb-actions">' +
          '<button type="button" class="again">再來一局</button>' +
          '<button type="button" class="ghost refresh">重新整理</button>' +
        '</div>' +
      '</div>';

    var hint = host.querySelector && host.querySelector('.hint');
    if (hint && hint.parentNode === host) host.insertBefore(rootEl, hint);
    else host.appendChild(rootEl);

    var elTitle = rootEl.querySelector('.ryoen-lb-hd b');
    var elMode = rootEl.querySelector('.ryoen-lb-off');
    var elYou = rootEl.querySelector('.ryoen-lb-sc .you');
    var elSub = rootEl.querySelector('.ryoen-lb-sc .dim');
    var elMsg = rootEl.querySelector('.ryoen-lb-msg');
    var elBody = rootEl.querySelector('tbody');
    var elInput = rootEl.querySelector('input');
    var elForm = rootEl.querySelector('form');
    var elSubmit = rootEl.querySelector('form button');
    elTitle.textContent = title;
    elInput.value = (function () {
      try { return localStorage.getItem('ryoen-lb-nick') || ''; } catch (e) { return ''; }
    })();

    function setMsg(text, kind) {
      elMsg.textContent = text || '';
      elMsg.className = 'ryoen-lb-msg' + (kind ? ' ' + kind : '');
    }

    function renderRows(rows, meNick, meScore) {
      lastRows = rows || [];
      elBody.innerHTML = '';
      if (!lastRows.length) {
        var empty = document.createElement('tr');
        empty.innerHTML = '<td colspan="3">還沒有紀錄</td>';
        elBody.appendChild(empty);
        return;
      }
      lastRows.forEach(function (r, i) {
        var tr = document.createElement('tr');
        var isMe = highlight && r.nick === highlight && (meScore == null || r.score === meScore);
        if (!isMe && meNick && r.nick === meNick && r.score === meScore && i === lastRows.findIndex(function (x) { return x.nick === meNick && x.score === meScore; })) {
          isMe = true;
        }
        if (isMe) tr.className = 'me';
        var nick = String(r.nick || '').slice(0, 8);
        var sc = String(r.score == null ? '' : r.score);
        tr.innerHTML = '<td class="rk">' + (i + 1) + '</td><td></td><td class="sc"></td>';
        tr.querySelectorAll('td')[1].textContent = nick;
        tr.querySelector('.sc').textContent = sc;
        elBody.appendChild(tr);
      });
    }

    function localBoard() {
      return storeGet(localKey(gameId), []) || [];
    }
    function saveLocal(row) {
      var rows = localBoard();
      rows.push(row);
      storeSet(localKey(gameId), rows.slice(-50));
    }

    function fetchTop() {
      elMode.textContent = backend === 'mock' ? '本機' : '';
      if (backend === 'mock') {
        var rows = mergeLocal(seedMock(gameId), localBoard(), topN);
        renderRows(rows, highlight, pendingScore);
        return Promise.resolve({ ok: true, rows: rows, source: 'mock' });
      }
      var url = joinUrl(endpoint, { action: 'list', game: gameId, limit: String(topN) });
      return requestJson(url, 8000).then(function (data) {
        var rows = (data && (data.rows || data.scores || data.top)) || [];
        rows = rows.map(function (r) {
          return { nick: r.nick || r.name, score: +r.score, at: r.at || r.ts || 0 };
        }).filter(function (r) { return r.nick && validScore(r.score, maxScore); });
        rows = mergeLocal(rows, [], topN);
        elMode.textContent = '線上';
        renderRows(rows, highlight, pendingScore);
        storeSet(localKey(gameId) + '-cache', rows);
        return { ok: true, rows: rows, source: 'remote' };
      }).catch(function () {
        var cached = storeGet(localKey(gameId) + '-cache', []) || [];
        var rows = mergeLocal(cached, localBoard(), topN);
        elMode.textContent = '離線';
        renderRows(rows, highlight, pendingScore);
        setMsg('網路不穩，先顯示本機紀錄', '');
        return { ok: false, rows: rows, source: 'local' };
      });
    }

    function submit(nick, score) {
      nick = normalizeNick(nick);
      if (!validNick(nick)) return Promise.resolve({ ok: false, error: '請輸入 3–8 字暱稱（中英數）' });
      if (!validScore(score, maxScore)) return Promise.resolve({ ok: false, error: '分數異常，未送出' });
      var wait = rateError(gameId, minGap, maxPerHour);
      if (wait) return Promise.resolve({ ok: false, error: wait });
      if (submittedFor === score + '@' + nick) return Promise.resolve({ ok: false, error: '這局已經登錄過了' });

      try { localStorage.setItem('ryoen-lb-nick', nick); } catch (e) {}
      var row = { nick: nick, score: score, at: now(), src: 'me' };

      function doneLocal(msg) {
        saveLocal(row);
        pushRate(gameId);
        submittedFor = score + '@' + nick;
        highlight = nick;
        return fetchTop().then(function () {
          return { ok: true, stored: 'local', message: msg };
        });
      }

      if (backend === 'mock') {
        var board = seedMock(gameId);
        board.push(row);
        storeSet(mockKey(gameId), board);
        return doneLocal('已寫入本機排行（尚未接上線後端）');
      }

      var url = joinUrl(endpoint, {
        action: 'submit',
        game: gameId,
        nick: nick,
        score: String(score),
        uid: uid()
      });
      return requestJson(url, 8000).then(function (data) {
        if (!data || data.ok === false) {
          var err = (data && data.error) || '伺服器拒絕';
          return doneLocal('線上失敗，先存在手機：' + err);
        }
        pushRate(gameId);
        submittedFor = score + '@' + nick;
        highlight = nick;
        saveLocal(row);
        return fetchTop().then(function () {
          return { ok: true, stored: 'remote', message: '已上榜' };
        });
      }).catch(function () {
        return doneLocal('離線，先存在手機，下次連線再對一次');
      });
    }

    function show(score) {
      pendingScore = score == null ? 0 : score;
      submittedFor = null;
      highlight = elInput.value ? normalizeNick(elInput.value) : '';
      elYou.textContent = '本局 SC ' + pendingScore;
      elSub.textContent = 'TOP ' + topN;
      setMsg('', '');
      elSubmit.disabled = !validScore(pendingScore, maxScore);
      rootEl.hidden = false;
      open = true;
      fetchTop();
    }

    function hide() {
      rootEl.hidden = true;
      open = false;
    }

    elForm.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var nick = normalizeNick(elInput.value);
      if (!validNick(nick)) { setMsg('請輸入 3–8 字暱稱（中英數，不要空白）', 'err'); elInput.focus(); return; }
      elSubmit.disabled = true;
      setMsg('送出中…', '');
      submit(nick, pendingScore).then(function (res) {
        elSubmit.disabled = false;
        if (!res.ok) setMsg(res.error, 'err');
        else setMsg(res.message, 'ok');
      });
    });

    rootEl.querySelector('.ryoen-lb-x').addEventListener('click', function (e) {
      e.preventDefault();
      hide();
      if (typeof opts.onClose === 'function') opts.onClose();
    });
    rootEl.querySelector('.again').addEventListener('click', function (e) {
      e.preventDefault();
      hide();
      if (typeof opts.onReplay === 'function') opts.onReplay();
    });
    rootEl.querySelector('.refresh').addEventListener('click', function (e) {
      e.preventDefault();
      setMsg('', '');
      fetchTop();
    });

    // 避免遊戲熱鍵吃掉輸入
    elInput.addEventListener('keydown', function (e) { e.stopPropagation(); });
    elInput.addEventListener('keyup', function (e) { e.stopPropagation(); });
    rootEl.addEventListener('pointerdown', function (e) { e.stopPropagation(); });

    var api = {
      open: function (info) { show(info && info.score); },
      close: hide,
      isOpen: function () { return open; },
      fetchTop: fetchTop,
      submit: submit,
      getSavedNick: function () { return elInput.value; },
      handleStart: function () {
        if (!open) return false;
        if (document.activeElement === elInput) {
          elForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
          return true;
        }
        hide();
        if (typeof opts.onReplay === 'function') opts.onReplay();
        return true;
      },
      el: rootEl,
      gameId: gameId,
      backend: function () { return backend; }
    };
    return api;
  }

  root.RyoenLeaderboard = {
    mount: mount,
    validNick: validNick,
    normalizeNick: normalizeNick,
    presets: PRESETS
  };
})(typeof window !== 'undefined' ? window : this);
