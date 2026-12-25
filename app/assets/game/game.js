/* لعبة الترتيب — لعبة تجميع ٣ حاجات شبه بعض */
(function () {
  'use strict';

  /* ---------------- icons ---------------- */
  var ICONS = {
    burger:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<path d="M10 26c0-10 44-10 44 0z" fill="#f0a93b" stroke="#8a5326" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<circle cx="24" cy="20" r="1.7" fill="#fff3d6"/><circle cx="33" cy="18.5" r="1.7" fill="#fff3d6"/><circle cx="41" cy="21" r="1.7" fill="#fff3d6"/>' +
      '<path d="M9 28h46c0 4-4 6-7 4-3 3-7 3-10 0-3 3-7 3-10 0-3 3-7 3-10 0-3 2-9 0-9-4z" fill="#6fc25a" stroke="#3f8b33" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M10 32h44l-3 5H13z" fill="#f9d24a" stroke="#c99a1e" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<rect x="10" y="36" width="44" height="9" rx="4.5" fill="#8a4b2a" stroke="#5c2f18" stroke-width="2.6"/>' +
      '<path d="M11 45h42c0 6-4 8-9 8H20c-5 0-9-2-9-8z" fill="#e79b3c" stroke="#8a5326" stroke-width="2.6" stroke-linejoin="round"/>' +
      '</svg>',

    coffee:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<ellipse cx="30" cy="55" rx="19" ry="3.4" fill="#e7d3bb"/>' +
      '<path d="M16 22h28l-3 24a6 6 0 0 1-6 5H25a6 6 0 0 1-6-5z" fill="#fffaf0" stroke="#8a5326" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M44 28h4a6 6 0 0 1 0 12h-4" stroke="#8a5326" stroke-width="2.6" stroke-linecap="round"/>' +
      '<ellipse cx="30" cy="22" rx="14" ry="4.6" fill="#a9663a" stroke="#8a5326" stroke-width="2.6"/>' +
      '<path d="M26 9c0 3.5 4 3.5 4 7M35 7c0 3.5 4 3.5 4 7" stroke="#cfe6f2" stroke-width="2.6" stroke-linecap="round"/>' +
      '</svg>',

    pizza:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<path d="M32 7 52 49a4 4 0 0 1-4 6H16a4 4 0 0 1-4-6z" fill="#f6c65b" stroke="#a9762a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M12 49h40a4 4 0 0 1-4 6H16a4 4 0 0 1-4-6z" fill="#d99a4e" stroke="#a9762a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<circle cx="32" cy="29" r="3.8" fill="#d34b3f"/><circle cx="24" cy="41" r="3.8" fill="#d34b3f"/><circle cx="40" cy="42" r="3.8" fill="#d34b3f"/>' +
      '</svg>',

    cake:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<path d="M32 12 56 52H8z" fill="#f7c9d8" stroke="#c2708c" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M20 34h24l6 12H14z" fill="#fff6ea" stroke="#c2708c" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle cx="32" cy="17" r="4.6" fill="#e0453f" stroke="#a52a26" stroke-width="2"/>' +
      '<path d="M32 12c1-3 4-4 6-3" stroke="#3f8b33" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="27" cy="44" r="2.2" fill="#e0453f"/><circle cx="37" cy="44" r="2.2" fill="#e0453f"/>' +
      '</svg>',

    juice:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<path d="M18 13h24l-3 36a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5z" fill="#f2fbff" stroke="#7fa9c4" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M20.5 24h19l-2.2 25a3.4 3.4 0 0 1-3.4 3.1h-7.8a3.4 3.4 0 0 1-3.4-3.1z" fill="#ff9f1c"/>' +
      '<path d="M37 8l7 3.4-9 19" stroke="#ef476f" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="46" cy="19" r="7" fill="#ffe066" stroke="#dcae12" stroke-width="2.4"/>' +
      '<path d="M46 13v12M40 19h12" stroke="#dcae12" stroke-width="2"/>' +
      '</svg>',

    icecream:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<path d="M22 33h20L32 58z" fill="#e0a96d" stroke="#a9762a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M26 37l10 12M31 33l7 8" stroke="#c08a4e" stroke-width="2"/>' +
      '<circle cx="33" cy="24" r="11" fill="#f7a1c4" stroke="#c9648e" stroke-width="2.6"/>' +
      '<circle cx="23" cy="29" r="7.5" fill="#ffd166" stroke="#d1a028" stroke-width="2.6"/>' +
      '<circle cx="33" cy="12" r="3.4" fill="#e0453f"/>' +
      '</svg>',

    donut:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<path fill-rule="evenodd" clip-rule="evenodd" d="M32 6a26 26 0 1 0 0 52 26 26 0 0 0 0-52zm0 18a8 8 0 1 1 0 16 8 8 0 0 1 0-16z" fill="#d99a5b" stroke="#a9762a" stroke-width="2.6"/>' +
      '<path fill-rule="evenodd" clip-rule="evenodd" d="M32 10a22 22 0 1 0 0 44 22 22 0 0 0 0-44zm0 15a7 7 0 1 1 0 14 7 7 0 0 1 0-14z" fill="#f06292"/>' +
      '<rect x="18" y="22" width="6" height="2.6" rx="1.3" fill="#fff" transform="rotate(-20 18 22)"/>' +
      '<rect x="38" y="18" width="6" height="2.6" rx="1.3" fill="#ffe066" transform="rotate(25 38 18)"/>' +
      '<rect x="42" y="36" width="6" height="2.6" rx="1.3" fill="#7ac6e8" transform="rotate(-15 42 36)"/>' +
      '<rect x="20" y="40" width="6" height="2.6" rx="1.3" fill="#ffe066" transform="rotate(30 20 40)"/>' +
      '</svg>',

    cola:
      '<svg viewBox="0 0 64 64" fill="none">' +
      '<rect x="21" y="12" width="22" height="42" rx="7" fill="#e03b3b" stroke="#9b1f1f" stroke-width="2.6"/>' +
      '<rect x="23" y="9" width="18" height="5" rx="2.5" fill="#cbd5e1" stroke="#8f9bab" stroke-width="2"/>' +
      '<rect x="23" y="52" width="18" height="4" rx="2" fill="#cbd5e1" stroke="#8f9bab" stroke-width="2"/>' +
      '<path d="M21 30c5 3 12-3 22 0v7c-10-3-17 3-22 0z" fill="#fff" opacity=".92"/>' +
      '<circle cx="30" cy="20" r="2.2" fill="#ffd166"/><circle cx="36" cy="24" r="1.6" fill="#ffd166"/>' +
      '</svg>'
  };

  var TYPES = ['burger', 'coffee', 'pizza', 'cake', 'juice', 'icecream', 'donut', 'cola'];

  var ART = {
    basket:
      '<svg viewBox="0 0 96 96" fill="none">' +
      '<rect x="10" y="52" width="76" height="30" rx="11" fill="#eaf6ff" stroke="#7fb3d5" stroke-width="3"/>' +
      '<rect x="10" y="52" width="76" height="10" rx="5" fill="#cfe8fa"/>' +
      '<circle cx="28" cy="38" r="12" fill="#f6a52a" stroke="#a9762a" stroke-width="3"/>' +
      '<circle cx="48" cy="32" r="12" fill="#e2553f" stroke="#a33a2b" stroke-width="3"/>' +
      '<circle cx="68" cy="38" r="12" fill="#6fc25a" stroke="#3f8b33" stroke-width="3"/>' +
      '</svg>',
    trophy:
      '<svg viewBox="0 0 96 96" fill="none">' +
      '<path d="M30 14h36v20a18 18 0 0 1-36 0z" fill="#ffd166" stroke="#c99a1e" stroke-width="3.4" stroke-linejoin="round"/>' +
      '<path d="M30 20H18a13 13 0 0 0 13 13M66 20h12a13 13 0 0 1-13 13" stroke="#c99a1e" stroke-width="3.4" stroke-linecap="round"/>' +
      '<rect x="42" y="52" width="12" height="12" fill="#e0a96d" stroke="#a9762a" stroke-width="3"/>' +
      '<rect x="28" y="64" width="40" height="14" rx="6" fill="#e0a96d" stroke="#a9762a" stroke-width="3"/>' +
      '<path d="M48 22l3.4 6.6 7.2.9-5.3 5 1.4 7.2-6.7-3.6-6.7 3.6 1.4-7.2-5.3-5 7.2-.9z" fill="#fff8dd"/>' +
      '</svg>',
    sad:
      '<svg viewBox="0 0 96 96" fill="none">' +
      '<circle cx="48" cy="48" r="34" fill="#ffe066" stroke="#d1a028" stroke-width="3.4"/>' +
      '<circle cx="36" cy="42" r="4.2" fill="#6b4b1f"/><circle cx="60" cy="42" r="4.2" fill="#6b4b1f"/>' +
      '<path d="M34 70c4-8 9-11 14-11s10 3 14 11" stroke="#6b4b1f" stroke-width="4.4" stroke-linecap="round"/>' +
      '<path d="M26 58c-3 2-5 5-6 8M70 58c3 2 5 5 6 8" stroke="#e0b84a" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="none">' +
      '<path d="M12 2.4l2.9 6.2 6.8.9-5 4.7 1.2 6.8L12 17.8l-5.9 3.2 1.2-6.8-5-4.7 6.8-.9z" fill="#ffc93c" stroke="#e0a800" stroke-width="1.3" stroke-linejoin="round"/>' +
      '</svg>'
  };

  /* ---------------- dom ---------------- */
  var board = document.getElementById('board');
  var tray = document.getElementById('tray');
  var overlay = document.getElementById('overlay');
  var sheet = document.getElementById('sheet');
  var flyLayer = document.getElementById('flyLayer');
  var levelNum = document.getElementById('levelNum');
  var scoreNum = document.getElementById('scoreNum');
  var btnSound = document.getElementById('btnSound');
  var progressFill = document.getElementById('progressFill');
  var progressLabel = document.getElementById('progressLabel');

  var SLOTS = 7;
  var SHELF_SIZE = 12;

  var state = {
    level: 1,
    score: 0,
    shelves: [],
    tray: [],
    pending: {},
    over: true,
    muted: false
  };

  /* ---------------- helpers ---------------- */
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function vibrate(ms) {
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {}
  }

  function save() {
    try {
      localStorage.setItem('tarteeb.v1', JSON.stringify({ level: state.level, score: state.score, muted: state.muted }));
    } catch (e) {}
  }

  function load() {
    try {
      var raw = localStorage.getItem('tarteeb.v1');
      if (!raw) return { level: 1, score: 0, muted: false };
      var d = JSON.parse(raw);
      return {
        level: Math.max(1, parseInt(d.level, 10) || 1),
        score: Math.max(0, parseInt(d.score, 10) || 0),
        muted: !!d.muted
      };
    } catch (e) {
      return { level: 1, score: 0, muted: false };
    }
  }

  /* ---------------- audio ---------------- */
  var actx = null;

  function ensureAudio() {
    if (!actx) {
      try {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) actx = new Ctx();
      } catch (e) { actx = null; }
    }
    if (actx && actx.state === 'suspended') { try { actx.resume(); } catch (e) {} }
  }

  function tone(freq, dur, delay, type, vol) {
    if (!actx || state.muted) return;
    try {
      var t0 = actx.currentTime + (delay || 0);
      var o = actx.createOscillator();
      var g = actx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.07, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(actx.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.03);
    } catch (e) {}
  }

  function sound(kind) {
    if (state.muted) return;
    ensureAudio();
    if (kind === 'tap') tone(540, 0.07, 0, 'triangle', 0.05);
    if (kind === 'match') {
      tone(680, 0.1, 0, 'sine', 0.07);
      tone(900, 0.12, 0.08, 'sine', 0.07);
      tone(1180, 0.16, 0.16, 'sine', 0.055);
    }
    if (kind === 'win') {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.24, i * 0.11, 'sine', 0.08); });
    }
    if (kind === 'lose') {
      [440, 330, 247].forEach(function (f, i) { tone(f, 0.26, i * 0.13, 'sine', 0.08); });
    }
  }

  /* ---------------- level building ---------------- */
  function buildLevel(level) {
    var total = Math.min(30, 12 + (level - 1) * 3);
    var typeCount = Math.min(8, 3 + level);
    var pool = shuffle(TYPES.slice()).slice(0, typeCount);
    var counts = pool.map(function () { return 3; });
    var extra = Math.round((total - typeCount * 3) / 3);
    while (extra > 0) {
      var candidates = [];
      for (var i = 0; i < counts.length; i++) if (counts[i] === 3) candidates.push(i);
      if (!candidates.length) break;
      counts[candidates[Math.floor(Math.random() * candidates.length)]] += 3;
      extra--;
    }
    var items = [];
    var n = 0;
    pool.forEach(function (type, i) {
      for (var k = 0; k < counts[i]; k++) items.push({ id: 'it' + (n++), type: type, taken: false });
    });
    shuffle(items);
    var shelves = [];
    for (var s = 0; s < items.length; s += SHELF_SIZE) shelves.push(items.slice(s, s + SHELF_SIZE));
    return shelves;
  }

  /* ---------------- rendering ---------------- */
  function render() {
    board.innerHTML = '';
    state.shelves.forEach(function (items) {
      var shelf = document.createElement('div');
      shelf.className = 'shelf';
      items.forEach(function (it) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'item' + (it.taken ? ' gone' : '');
        b.dataset.id = it.id;
        b.dataset.type = it.type;
        b.innerHTML = ICONS[it.type];
        b.setAttribute('aria-label', 'عنصر');
        shelf.appendChild(b);
      });
      board.appendChild(shelf);
    });
    renderTray();
    layout();
    updateProgress();
    levelNum.textContent = String(state.level);
    scoreNum.textContent = String(state.score);
  }

  function updateProgress() {
    var total = 0;
    var remaining = 0;
    state.shelves.forEach(function (arr) {
      total += arr.length;
      arr.forEach(function (it) { if (!it.taken) remaining++; });
    });
    var left = remaining + state.tray.length;
    var done = Math.max(0, total - left);
    if (progressFill) progressFill.style.width = (total ? Math.round((done / total) * 100) : 0) + '%';
    if (progressLabel) progressLabel.textContent = left > 0 ? 'باقي ' + left + ' عنصر' : 'خلصوا!';
  }

  function layout() {
    var gap = 8;
    var S = state.shelves.length;
    if (!S) return;
    var maxPer = 0;
    state.shelves.forEach(function (s) { maxPer = Math.max(maxPer, s.length); });
    var cols = (maxPer <= 12 && window.innerWidth < 700) ? 3 : 4;
    var R = 0;
    state.shelves.forEach(function (s) { R += Math.max(1, Math.ceil(s.length / cols)); });
    var bw = board.clientWidth - 24;
    var bh = board.clientHeight;
    if (bw <= 0 || bh <= 0) return;
    var tileW = (bw - 20 - gap * (cols - 1)) / cols;
    var availH = bh - (S - 1) * 10 - S * 20 - (R - S) * gap;
    var tileH = availH / Math.max(1, R);
    var tile = Math.max(44, Math.min(tileW, tileH, 118));
    document.documentElement.style.setProperty('--tile', tile + 'px');
    document.documentElement.style.setProperty('--gap', gap + 'px');
  }

  function renderTray() {
    tray.innerHTML = '';
    for (var i = 0; i < SLOTS; i++) {
      var slot = document.createElement('div');
      slot.className = 'slot';
      slot.dataset.slot = String(i);
      var entry = state.tray[i];
      if (entry) {
        var el = document.createElement('div');
        el.className = 'tray-item' + (state.pending[entry.id] ? ' pending' : '');
        el.dataset.id = entry.id;
        el.innerHTML = ICONS[entry.type];
        slot.appendChild(el);
      }
      tray.appendChild(slot);
    }
  }

  function findItem(id) {
    for (var s = 0; s < state.shelves.length; s++) {
      var arr = state.shelves[s];
      for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    }
    return null;
  }

  function insertIndex(list, type) {
    var last = -1;
    for (var i = 0; i < list.length; i++) if (list[i].type === type) last = i;
    return last === -1 ? list.length : last + 1;
  }

  function fly(fromRect, toRect, type, done) {
    var el = document.createElement('div');
    el.className = 'fly-item';
    el.innerHTML = ICONS[type];
    el.style.left = fromRect.left + 'px';
    el.style.top = fromRect.top + 'px';
    el.style.width = fromRect.width + 'px';
    el.style.height = fromRect.height + 'px';
    flyLayer.appendChild(el);
    var dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
    var dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
    var scale = toRect.width / Math.max(1, fromRect.width);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')';
      });
    });
    setTimeout(function () {
      el.remove();
      if (done) done();
    }, 390);
  }

  /* ---------------- gameplay ---------------- */
  function takeItem(item, btn) {
    if (state.over || item.taken) return;
    if (state.tray.length >= SLOTS) {
      btn.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }],
        { duration: 220 }
      );
      return;
    }

    item.taken = true;
    btn.classList.add('gone');
    var idx = insertIndex(state.tray, item.type);
    var entry = { id: item.id, type: item.type };
    state.tray.splice(idx, 0, entry);
    state.pending[entry.id] = true;
    renderTray();
    updateProgress();
    sound('tap');
    vibrate(8);

    var from = btn.getBoundingClientRect();
    var slotEl = tray.querySelector('[data-slot="' + idx + '"]');
    var to = slotEl ? slotEl.getBoundingClientRect() : from;

    fly(from, to, item.type, function () {
      delete state.pending[entry.id];
      var el = tray.querySelector('[data-id="' + entry.id + '"]');
      if (el) el.classList.remove('pending');
      resolve();
    });
  }

  function resolve() {
    var counts = {};
    state.tray.forEach(function (t) { counts[t.type] = (counts[t.type] || 0) + 1; });
    var matched = null;
    for (var type in counts) if (counts[type] >= 3) { matched = type; break; }

    if (matched) {
      var ids = [];
      state.tray.forEach(function (t) { if (t.type === matched && ids.length < 3) ids.push(t.id); });
      ids.forEach(function (id) {
        var el = tray.querySelector('[data-id="' + id + '"]');
        if (el) el.classList.add('pop');
      });
      state.score += 10;
      scoreNum.textContent = String(state.score);
      sound('match');
      vibrate(18);
      setTimeout(function () {
        state.tray = state.tray.filter(function (t) { return ids.indexOf(t.id) === -1; });
        renderTray();
        updateProgress();
        save();
        resolve();
      }, 320);
      return;
    }

    checkEnd();
  }

  function checkEnd() {
    var remaining = 0;
    state.shelves.forEach(function (arr) {
      arr.forEach(function (it) { if (!it.taken) remaining++; });
    });
    if (remaining === 0 && state.tray.length === 0) { win(); return; }
    if (state.tray.length >= SLOTS) { lose(); return; }
  }

  /* ---------------- overlays ---------------- */
  function showSheet(html) {
    sheet.innerHTML = html;
    overlay.hidden = false;
  }

  function hideSheet() {
    overlay.hidden = true;
    sheet.innerHTML = '';
  }

  function startLevel(level, score) {
    state.level = level;
    state.score = typeof score === 'number' ? score : state.score;
    state.shelves = buildLevel(level);
    state.tray = [];
    state.pending = {};
    state.over = false;
    hideSheet();
    render();
    save();
  }

  function showStart() {
    var saved = load();
    var cont = saved.level > 1;
    state.muted = saved.muted;
    updateSoundBtn();
    state.over = true;
    showSheet(
      '<div class="big-art">' + ART.basket + '</div>' +
      '<h1>لعبة الترتيب</h1>' +
      '<p>دوس على أي حاجة على الرف، ولما يبقى عندك ٣ زي بعض في الشريط يختفوا. فضّي الرفوف كلها قبل ما الشريط يتملى.</p>' +
      '<div class="hint-row"><span class="hint-chip">٧ خانات</span><span class="hint-chip">٣ = واحد</span></div>' +
      '<button class="btn" id="btnPlay">' + (cont ? 'استمر — المستوى ' + saved.level : 'ابدأ اللعب') + '</button>' +
      (cont ? '<button class="btn secondary" id="btnReset">ابدأ من المستوى ١</button>' : '')
    );
    document.getElementById('btnPlay').addEventListener('click', function () {
      ensureAudio();
      startLevel(saved.level, saved.score);
    });
    var reset = document.getElementById('btnReset');
    if (reset) {
      reset.addEventListener('click', function () {
        ensureAudio();
        startLevel(1, 0);
      });
    }
  }

  function win() {
    if (state.over) return;
    state.over = true;
    state.score += 50;
    scoreNum.textContent = String(state.score);
    sound('win');
    vibrate([20, 40, 20]);
    save();
    var next = state.level + 1;
    showSheet(
      '<div class="big-art">' + ART.trophy + '</div>' +
      '<h2>خلصت المستوى ' + state.level + '!</h2>' +
      '<div class="stars">' + ART.star + ART.star + ART.star + '</div>' +
      '<p>مجموع نقطك: ' + state.score + '</p>' +
      '<button class="btn ad" id="btnAd">شاهد إعلان واستمر</button>' +
      '<p class="ad-disclaimer">مكان إعلان تجريبي — مفيش إعلان حقيقي ولا دخل منه.</p>'
    );
    document.getElementById('btnAd').addEventListener('click', function () {
      playAd(function () { startLevel(next, state.score); });
    });
  }

  function lose() {
    if (state.over) return;
    state.over = true;
    sound('lose');
    vibrate(60);
    showSheet(
      '<div class="big-art">' + ART.sad + '</div>' +
      '<h2>الشريط اتملى!</h2>' +
      '<p>مفيش ٣ زي بعض في الشريط. شاهد إعلان وحاول تاني.</p>' +
      '<button class="btn ad" id="btnAd">شاهد إعلان</button>' +
      '<p class="ad-disclaimer">مكان إعلان تجريبي — مفيش إعلان حقيقي ولا دخل منه.</p>'
    );
    document.getElementById('btnAd').addEventListener('click', function () {
      playAd(function () { startLevel(state.level, state.score); });
    });
  }

  function playAd(then) {
    showSheet(
      '<div class="adbox">' +
      '<div class="ad-label">إعلان</div>' +
      '<div class="ad-timer" id="adTimer">3</div>' +
      '<div class="ad-note">مساحة إعلان تجريبية — مفيش إعلان حقيقي</div>' +
      '</div>' +
      '<button class="btn" id="btnNext" disabled style="opacity:.45">استنى شوية…</button>'
    );
    var left = 3;
    var timer = setInterval(function () {
      left--;
      var el = document.getElementById('adTimer');
      if (el) el.textContent = left > 0 ? String(left) : '✓';
      if (left <= 0) {
        clearInterval(timer);
        var btn = document.getElementById('btnNext');
        if (btn) {
          btn.disabled = false;
          btn.style.opacity = '1';
          btn.textContent = 'كمّل';
          btn.addEventListener('click', then);
        }
      }
    }, 1000);
  }

  function updateSoundBtn() {
    btnSound.classList.toggle('muted', state.muted);
    btnSound.setAttribute('aria-label', state.muted ? 'تشغيل الصوت' : 'كتم الصوت');
  }

  /* ---------------- events ---------------- */
  board.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.item') : null;
    if (!btn || state.over) return;
    var item = findItem(btn.dataset.id);
    if (item) takeItem(item, btn);
  });

  btnSound.addEventListener('click', function () {
    state.muted = !state.muted;
    updateSoundBtn();
    save();
    if (!state.muted) { ensureAudio(); sound('tap'); }
  });

  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layout, 120);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && actx) { try { actx.suspend(); } catch (e) {} }
  });

  /* ---------------- boot ---------------- */
  var jump = /[?&]level=(\d+)/.exec(window.location.search || '');
  if (jump) {
    state.muted = load().muted;
    updateSoundBtn();
    startLevel(parseInt(jump[1], 10) || 1, 0);
  } else {
    showStart();
    renderTray();
  }
})();
