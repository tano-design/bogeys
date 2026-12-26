/* TANODSGN BOGEYS v0.2 (2026-12-25)
   Up to three pink cursors that live in an airbase and fly out to point at things. Desktop only.

   const B = Bogeys.start({ base: element, routes: () => [{ el, text, go }] })
   B.guide()            all three fly out, one per route
   B.guide(1)           just that one
   B.flock(true)        they form up on the visitor's cursor
   B.send(i, fn, text)  fly to whatever point fn() returns, resolves on arrival (chess uses this). text null = no label
   B.home()             everyone lands
   B.fit({ height, font })  resize the airbase */
(function () {
  'use strict';
  var CALLS = ['Merlin','Nomad','Spectre','Echo','Nova','Alpha','Bravo','Delta','Sierra','Tango','Zulu','Rogue','Darkstar','Wraith','Comanche','Blackbird','Spirit','Raptor','Nexus','Daemon','Wintermute','Balalaika','Vanta','Lilith'];
  /* flight feel: edit these */
  var FLY = { speed: 980, accel: 3000, brake: 190, turn: 11, takeoff: 430, stagger: 130, bored: 25 };

  var CSS = `
  :host{--pink:#e78cf9;--on:#191919;--hi:#fff;--mute:#ffffff7a;--line:#ffffff3d;font:450 var(--fs,12px)/1.1 "Monument Grotesk Variable","Hanken Grotesk",Helvetica,Arial,sans-serif}
  :host([data-t=light]){--pink:#9b36b3;--on:#fff;--hi:#191919;--mute:#1919199e;--line:#19191947}
  *{box-sizing:border-box}button{all:unset;cursor:pointer;box-sizing:border-box}:focus-visible{outline:1px solid var(--hi);outline-offset:3px}
  .base{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:stretch}
  .base canvas{display:block}.side{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
  .stands{display:flex;gap:4px;margin-left:-6px}.stand{width:calc(var(--h,60px)*.43);height:calc(var(--h,60px)*.43);display:grid;place-items:center}.stand svg{width:calc(var(--h,60px)*.3);height:calc(var(--h,60px)*.34);overflow:visible}
  .stand polygon{fill:var(--pink);stroke:var(--pink);stroke-width:1;transition:fill .15s}.stand.out polygon{fill:transparent;stroke:var(--mute);stroke-dasharray:2 2}
  .go{color:var(--mute);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;white-space:nowrap}.go:hover{color:var(--hi)}`;
  var SKY = CSS + `
  :host{position:fixed;inset:0;z-index:8000;pointer-events:none;overflow:hidden}
  canvas{position:absolute;inset:0;width:100%;height:100%}
  .b{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}.b svg{position:absolute;left:-11px;top:-13px;width:22px;height:26px;overflow:visible}
  .b polygon{fill:var(--pink);stroke:var(--on);stroke-width:1;stroke-opacity:.35}
  .hit{position:absolute;left:-16px;top:-16px;width:32px;height:32px;pointer-events:auto}
  .tag{position:absolute;left:0;top:0;background:var(--pink);color:var(--on);padding:5px 7px 4px;white-space:nowrap;font-size:var(--tag,12px);line-height:1.1;opacity:0;transition:opacity .16s;pointer-events:none}
  .tag.on{opacity:1}.tag.live{pointer-events:auto}.tag b{font-weight:700;text-transform:uppercase}.tag b+span:not(:empty){margin-left:.6em}`;
  var TRI = '<polygon points="0,-12 8,9 -8,9"/>', svg = '<svg viewBox="-11 -13 22 26" aria-hidden="true">' + TRI + '</svg>';
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)) };
  var angTo = function (a, b) { return ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI };

  function start(opt) {
    if (!matchMedia('(hover:hover) and (pointer:fine) and (min-width:769px)').matches) return null;
    var routes = opt.routes || function () { return [] }, stop = new AbortController(), on = { signal: stop.signal, passive: true };
    var baseHost = document.createElement('tano-airbase'), bs = baseHost.attachShadow({ mode: 'open' });
    bs.innerHTML = '<style>' + CSS + '</style><div class="base" role="group" aria-label="Site guides"><canvas></canvas><div class="side"><div class="stands"></div><button class="go"></button></div></div>';
    opt.base.append(baseHost);
    var sky = document.createElement('tano-sky'), ss = sky.attachShadow({ mode: 'open' }); ss.innerHTML = '<style>' + SKY + '</style><canvas></canvas>'; document.body.append(sky);
    var scope = bs.querySelector('canvas'), sx = scope.getContext('2d'), air = ss.querySelector('canvas'), ax = air.getContext('2d'), go = bs.querySelector('.go'), stands = bs.querySelector('.stands');
    var mode = 'base', mouse = null, moved = 0, tip = { a: 0, vx: 0, vy: 0 }, W = 0, H = 0, sw = 0, sh = 0, t0 = performance.now(), sweep = 0, col = {};

    var picks = CALLS.slice().sort(function () { return Math.random() - .5 });
    var B = [0, 1, 2].map(function (i) {
      var call = picks[i] + '-' + String(1 + Math.floor(Math.random() * 98)).padStart(2, '0');
      var st = document.createElement('button'); st.className = 'stand'; st.innerHTML = svg; stands.append(st);
      var el = document.createElement('div'); el.className = 'b'; el.innerHTML = svg + '<button class="hit" tabindex="-1"></button>'; el.hidden = true;
      var tag = document.createElement('div'); tag.className = 'tag'; tag.innerHTML = '<b></b><span></span>'; ss.append(tag, el);
      return { i: i, call: call, st: st, el: el, tag: tag, svg: el.querySelector('svg'), x: 0, y: 0, vx: 0, vy: 0, h: 0, hs: 0, s: 0, out: false, landing: false, goal: null, done: null, trail: [], known: false, blip: 0, act: null, text: '', side: 1, sat: 0 };
    });

    function size() { var d = Math.min(devicePixelRatio, 2); W = innerWidth; H = innerHeight; air.width = W * d; air.height = H * d; ax.setTransform(d, 0, 0, d, 0, 0);
      sh = opt.height || 60; sw = Math.round(clamp(sh * W / H, sh * 1.15, sh * 1.95)); baseHost.style.setProperty('--h', sh + 'px'); if (opt.font) { baseHost.style.setProperty('--fs', opt.font + 'px'); sky.style.setProperty('--tag', Math.max(11, opt.font * .8).toFixed(1) + 'px') } scope.width = sw * d; scope.height = sh * d; scope.style.width = sw + 'px'; scope.style.height = sh + 'px'; sx.setTransform(d, 0, 0, d, 0, 0) }
    function theme() { var l = document.documentElement.dataset.theme === 'light'; baseHost.dataset.t = sky.dataset.t = l ? 'light' : 'dark'; var c = getComputedStyle(baseHost); col = { pink: c.getPropertyValue('--pink').trim(), hi: c.getPropertyValue('--hi').trim(), mute: c.getPropertyValue('--mute').trim(), line: c.getPropertyValue('--line').trim() } }
    function pad(b) { var r = b.st.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 } }

    /* names: an unknown contact is a BOGEY until it reaches you, then it identifies itself */
    var POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    function say(b, name, text) { b.text = text || ''; var B0 = b.tag.querySelector('b'), S0 = b.tag.querySelector('span'); clearInterval(b.scr); S0.textContent = b.text; if (calm || B0.textContent === name) { B0.textContent = name; return }
      var n = 0; b.scr = setInterval(function () { n++; B0.textContent = name.split('').map(function (c, k) { return k < n - 3 || c === '-' ? c : POOL[Math.floor(Math.random() * POOL.length)] }).join(''); if (n > name.length + 3) { B0.textContent = name; clearInterval(b.scr) } }, 32) }

    function launch(b) { if (b.out) { b.landing = false; return } var p = pad(b); b.out = true; b.landing = false; b.x = p.x; b.y = p.y; b.h = 0; b.s = .8; b.vx = 60 + Math.random() * 120; b.vy = -FLY.takeoff; b.trail = []; b.known = false; b.el.hidden = false; b.st.classList.add('out'); say(b, 'BOGEY', '') }
    function settle(b) { var d = b.done; b.done = null; if (d) d() }
    function send(i, fn, text, act) { var b = B[i]; settle(b); launch(b); b.goal = fn; b.act = act || null; b.sat = 0; b.want = text; if (b.known) say(b, b.call.toUpperCase(), text); refresh(); return new Promise(function (r) { b.done = r; if (calm) { var g = fn(); b.x = g.x; b.y = g.y; b.vx = b.vy = 0 } }) }
    function land(b) { if (!b.out || b.landing) return; b.landing = true; b.act = null; b.tag.classList.remove('on'); b.goal = function () { var p = pad(b); return { x: p.x, y: p.y, look: { x: p.x, y: p.y - 50 } } }; if (calm) park(b); }
    function park(b) { b.out = b.landing = false; b.goal = null; b.el.hidden = true; b.st.classList.remove('out'); b.trail = []; b.tag.classList.remove('on'); settle(b); if (!B.some(function (q) { return q.out })) { mode = 'base'; refresh() } }
    function home(only) { if (only == null) { mode = 'base'; B.forEach(land) } else land(B[only]); refresh() }

    /* where to hover next to a thing: beside it, nose pointing at it, never on top of it */
    function beside(r) { return function () { var el = typeof r.el === 'function' ? r.el() : r.el, q = el && el.getBoundingClientRect(); if (!q || !q.width) return { x: W / 2, y: H / 2, look: { x: W / 2, y: 0 } };
      var range = r.tight && document.createRange(), w = q; if (range) { range.selectNodeContents(el); w = range.getBoundingClientRect() }
      if (r.under) { var ux = w.left + Math.min(26, w.width / 2), uy = w.bottom + 14; if (uy < H - 30 && uy > 30) return { x: ux, y: uy, look: { x: ux, y: w.top } } }
      var y = w.top + w.height / 2, x = w.right + 24, oy = clamp(y, 30, H - 30); if (oy !== y) return { x: clamp(x, 40, W - 40), y: oy, look: { x: x, y: y }, off: y < 0 ? 'up' : 'down' };
      return { x: Math.min(x, W - 30), y: y, look: { x: w.right, y: y } } } }
    function guide(i) { var R = routes(); mode = 'guide'; R.slice(0, 3).forEach(function (r, k) { if (i != null && k !== i) return; setTimeout(function () { if (mode === 'guide') send(k, beside(r), r.text, function () { home(); r.go ? r.go() : (typeof r.el === 'function' ? r.el() : r.el).click() }) }, i != null ? 0 : k * FLY.stagger) }); refresh() }

    /* flock: a loose V behind your cursor, then a slow holding pattern when you stop */
    function flock(yes) { if (yes === false) return home(); mode = 'flock'; B.forEach(function (b, k) { setTimeout(function () { if (mode !== 'flock') return; send(k, function () {
        var m = mouse || { x: W / 2, y: H / 2 }, idle = performance.now() - moved > 900; b.mix = clamp((b.mix || 0) + (idle ? .02 : -.06), 0, 1);
        var L = tip.a, bx = [0, -30, 30][k], by = [44, 76, 76][k], fx = m.x + Math.cos(L) * bx - Math.sin(L) * by, fy = m.y + Math.sin(L) * bx + Math.cos(L) * by;
        var a = performance.now() / 1000 * 1.5 + k * 2.0944, ox = m.x + Math.cos(a) * 58, oy = m.y + Math.sin(a) * 58;
        return { x: fx + (ox - fx) * b.mix, y: fy + (oy - fy) * b.mix, move: 1, look: { x: b.x + Math.sin(L) * 50, y: b.y - Math.cos(L) * 50 } } }, '') }, k * FLY.stagger) }); refresh() }

    function refresh() { var out = B.some(function (b) { return b.out && !b.landing }) || mode !== 'base'; go.textContent = out ? 'Send them home' : 'Show me around'; var R = routes(); B.forEach(function (b, k) { b.st.setAttribute('aria-label', b.out ? 'Send ' + b.call + ' home' : 'Send ' + b.call + ' to: ' + (R[k] ? R[k].text : 'nothing here')); b.st.title = b.call }) }
    go.onclick = function () { mode === 'base' ? guide() : home() };
    B.forEach(function (b, k) { b.st.onclick = function () { b.out ? home(k) : routes()[k] && guide(k) }; b.el.querySelector('.hit').onclick = b.tag.onclick = function () { if (b.act) b.act() } });
    addEventListener('pointermove', function (e) { if (mouse) { tip.vx = tip.vx * .8 + (e.clientX - mouse.x) * .2; tip.vy = tip.vy * .8 + (e.clientY - mouse.y) * .2; if (Math.hypot(tip.vx, tip.vy) > .8) { var a = Math.atan2(tip.vy, tip.vx) + Math.PI / 2; tip.a += angTo(tip.a, a) * .18 } } mouse = { x: e.clientX, y: e.clientY }; moved = performance.now() }, on);
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && mode !== 'base') home() }, on); addEventListener('resize', size, on);
    var mo = new MutationObserver(theme); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    function fly(b, dt) {
      var g = b.goal(); if (!g) return; var dx = g.x - b.x, dy = g.y - b.y, d = Math.hypot(dx, dy) || 1, sp = Math.hypot(b.vx, b.vy);
      var want = FLY.speed * Math.min(1, Math.pow(d / FLY.brake, .85)), ix = dx / d * want - b.vx, iy = dy / d * want - b.vy, il = Math.hypot(ix, iy) || 1, k = Math.min(1, FLY.accel * dt / il * (d < 60 ? 1.6 : 1));
      b.vx += ix * k; b.vy += iy * k; b.x += b.vx * dt; b.y += b.vy * dt; sp = Math.hypot(b.vx, b.vy);
      var near = d < 7 && sp < 130, a = sp > 70 && !(d < 26 && !g.move) ? Math.atan2(b.vy, b.vx) + Math.PI / 2 : Math.atan2(g.look.y - b.y, g.look.x - b.x) + Math.PI / 2;
      var turn = angTo(b.h, a), step = turn * (1 - Math.exp(-FLY.turn * dt)); b.h += step; b.hs += ((dt ? step / dt : 0) - b.hs) * Math.min(1, dt * 9);
      var full = b.landing && d < 70 ? .7 : 1; b.s += (full - b.s) * Math.min(1, dt * 5);
      if (b.landing && near) return park(b);
      if (near && !b.landing) { b.sat += dt; if (!b.known) { b.known = true; say(b, b.call.toUpperCase(), b.want) } settle(b); if (mode === 'guide' && b.sat > FLY.bored) land(b) } else if (!near) b.sat = 0;
      if (sp > 90) b.trail.push([b.x - Math.sin(b.h) * 9 * -1, b.y + Math.cos(b.h) * 9, t]); while (b.trail.length && t - b.trail[0][2] > 420) b.trail.shift();
      /* tag sits on the far side of whatever it's pointing at, and flips at the window edge */
      var show = !b.landing && mode !== 'flock' && b.want !== null; b.tag.classList.toggle('on', show); b.tag.classList.toggle('live', !!b.act && near);
      if (show) { var tw = b.tag.offsetWidth, th = b.tag.offsetHeight, left = b.x + 18 + tw > W - 8, tx = left ? b.x - 18 - tw : b.x + 18, ty = clamp(b.y - th / 2, 6, H - th - 6); b.tag.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px)' }
    }
    var t = performance.now();
    function draw(b) { if (!b.out) return; var bank = 1 - Math.min(.5, Math.abs(b.hs) * .07), bob = b.sat > .2 && !calm ? Math.sin(t / 420 + b.i * 2) * 1.6 : 0;
      b.el.style.transform = 'translate(' + b.x.toFixed(1) + 'px,' + (b.y + bob).toFixed(1) + 'px)'; b.svg.style.transform = 'rotate(' + b.h.toFixed(3) + 'rad) scale(' + (b.s * bank).toFixed(3) + ',' + b.s.toFixed(3) + ')'; b.el.querySelector('.hit').style.pointerEvents = b.act ? 'auto' : 'none';
      for (var i = 1; i < b.trail.length; i++) { ax.globalAlpha = .55 * (1 - (t - b.trail[i][2]) / 420); ax.beginPath(); ax.moveTo(b.trail[i - 1][0], b.trail[i - 1][1]); ax.lineTo(b.trail[i][0], b.trail[i][1]); ax.stroke() } }

    /* the scope is a live map of this window: your cursor is the cross, they are the triangles */
    function radar(dt) { sx.clearRect(0, 0, sw, sh); var cx = sw / 2, cy = sh / 2, R = Math.hypot(cx, cy); sx.save(); sx.beginPath(); sx.rect(0, 0, sw, sh); sx.clip(); sx.strokeStyle = col.line; sx.lineWidth = 1;
      [.36, .7].forEach(function (k) { sx.beginPath(); sx.arc(cx, cy, R * k, 0, 7); sx.stroke() }); var was = sweep; sweep = (sweep + dt * (mode === 'base' ? .9 : 2.2)) % (Math.PI * 2);
      if (!calm) for (var i = 0; i < 16; i++) { sx.globalAlpha = .13 * (1 - i / 16); sx.fillStyle = col.hi; sx.beginPath(); sx.moveTo(cx, cy); sx.arc(cx, cy, R, sweep - (i + 1) * .05, sweep - i * .05); sx.fill() }
      sx.globalAlpha = 1; if (mouse) { var mx = mouse.x / W * sw, my = mouse.y / H * sh; sx.strokeStyle = col.hi; sx.beginPath(); sx.moveTo(mx - 3, my); sx.lineTo(mx + 3, my); sx.moveTo(mx, my - 3); sx.lineTo(mx, my + 3); sx.stroke() }
      B.forEach(function (b) { if (!b.out) return; var x = clamp(b.x / W, 0, 1) * sw, y = clamp(b.y / H, 0, 1) * sh, a = (Math.atan2(y - cy, x - cx) + Math.PI * 2) % (Math.PI * 2), hit = was <= sweep ? a > was && a <= sweep : a > was || a <= sweep; b.blip = hit ? 1 : Math.max(0, b.blip - dt * 1.4); sx.save(); sx.translate(x, y);
        if (b.blip) { sx.globalAlpha = b.blip * .8; sx.strokeStyle = col.pink; sx.beginPath(); sx.arc(0, 0, 4 + (1 - b.blip) * 7, 0, 7); sx.stroke() } sx.globalAlpha = 1; sx.rotate(b.h); sx.fillStyle = col.pink; sx.beginPath(); sx.moveTo(0, -4.5); sx.lineTo(3, 3); sx.lineTo(-3, 3); sx.fill(); sx.restore() });
      sx.restore(); sx.strokeStyle = col.hi; sx.globalAlpha = .55; sx.strokeRect(.5, .5, sw - 1, sh - 1); sx.globalAlpha = 1 }

    var hover = false, odd = false, dirty = false; baseHost.addEventListener('pointerenter', function () { hover = true }); baseHost.addEventListener('pointerleave', function () { hover = false; B.forEach(function (b) { b.st.firstElementChild.style.transform = '' }) });
    function tick(n) { if (stop.signal.aborted) return; requestAnimationFrame(tick); var dt = Math.min(.04, (n - t0) / 1000); t0 = n; t = n; var up = B.some(function (b) { return b.out }); odd = !odd; if (!up && !hover && odd) { t0 -= dt * 1000; return } if (up || dirty) ax.clearRect(0, 0, W, H); dirty = up; ax.strokeStyle = col.pink; ax.lineWidth = 1.25;
      B.forEach(function (b) { if (b.out) { fly(b, dt); draw(b) } else if (hover && mouse && !calm) { var p = pad(b), a = Math.atan2(mouse.y - p.y, mouse.x - p.x) + Math.PI / 2; b.st.firstElementChild.style.transform = 'rotate(' + angTo(0, a).toFixed(2) + 'rad)' } }); ax.globalAlpha = 1; radar(dt) }
    size(); theme(); refresh(); requestAnimationFrame(tick);
    return { fit: function (o) { if (o.height === opt.height && o.font === opt.font) return; opt.height = o.height; opt.font = o.font; size() }, guide: guide, flock: flock, send: send, home: home, refresh: refresh, list: B, get mode() { return mode }, set mode(m) { mode = m; refresh() }, end: function () { stop.abort(); mo.disconnect(); sky.remove(); baseHost.remove() } };
  }
  window.Bogeys = { start: start };
})();
