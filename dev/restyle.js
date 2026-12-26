/* tanodsgn restyle, DEV SITE ONLY (2026-12-25). One accent, three type sizes, one button, one link,
   spec-block captions, new top nav, and the airspace scope in the sidebar. */
(function () {
  'use strict';
  if (window.__tnRestyle) return; window.__tnRestyle = true;
  var wide = matchMedia('(min-width:769px)'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* link, short name, role, year, status, type, angle on the scope */
  var P = [
    ['espial-industries', 'ESPIAL', 'Sole designer', 2026, 'Concept', 'Brand', -2.5],
    ['us-cargo-systems-1', 'CARGO', 'Design intern', 2025, 'Shipped', 'Print / Web', -1.2],
    ['cutlass-music-group', 'CUTLASS', 'Design lead', 2024, 'Concept', 'Identity', -.55],
    ['world-baseball-classic', 'WBC', 'Lead designer', 2026, 'Concept', 'Editorial', .5],
    ['pit-26', 'PIT-26', 'Sole designer', 2025, 'Concept', '3D', 1.95],
    ['dewaynes', "DEWAYNE'S", 'Sole developer', 2026, 'Shipped', 'Web / UX', 2.7]];
  var NAMES = ['Espial Industries', 'U.S. Cargo Systems', 'Cutlass Music Group', 'World Baseball Classic', 'PIT-26', "DeWayne\u2019s"];
  var css = document.createElement('style');
  css.textContent = [
    ':root{--tn-hot:#e78cf9;--tn-ink:255,255,255;--tn-h:23px;--tn-body:14px;--tn-label:11px}',
    'html[data-theme=light]{--tn-hot:#9b36b3;--tn-ink:25,25,25}',
    /* labels */
    '.tn-label,.tn-label b,.tn-specblk .bodycopy-4,.tn-specblk .bodycopy-4 b,.tn-foot{font-size:var(--tn-label)!important;font-weight:700!important;letter-spacing:.08em;text-transform:uppercase;color:rgba(var(--tn-ink),.62)!important}',
    '.tn-side .bodycopy-4,.tn-side .bodycopy-4 a{font-size:var(--tn-body)!important;color:rgba(var(--tn-ink),.8)!important}',
    /* one link style */
    '.tn-side li a,.tn-specblk a,a.tn-link{text-decoration:underline!important;text-decoration-thickness:1px!important;text-underline-offset:3px!important}',
    '.tn-side li a:hover,.tn-specblk a:hover,a.tn-link:hover,.tn-side a:hover{color:var(--tn-hot)!important}',
    '.tn-side ul{list-style:none!important;padding-left:0!important;margin-left:0!important}',
    '.tt-index{color:var(--tn-hot)!important}',
    /* one button: a wireframe */
    'html body a.tn-b.tn-b,html body button.tn-b{color:rgb(var(--tn-ink))!important}','html body .tn-b.tn-b:hover,html body .tn-b.tn-b[aria-current=page]{color:var(--tn-hot)!important}',
    '.tn-b{display:inline-flex!important;align-items:center;justify-content:center;gap:8px;height:32px;padding:0 12px!important;box-sizing:border-box;border:1px solid rgba(var(--tn-ink),.32)!important;border-radius:0!important;background:transparent!important;color:rgb(var(--tn-ink))!important;font:500 var(--tn-label)/1 "Monument Grotesk Variable",sans-serif!important;letter-spacing:.08em;text-transform:uppercase;text-decoration:none!important;cursor:pointer;margin:0}',
    '.tn-b:hover,.tn-b[aria-current=page]{border-color:var(--tn-hot)!important;color:var(--tn-hot)!important}',
    /* project compartment: number + title, then four facts */
    '.tn-card{margin-top:10px;border:1px solid rgba(var(--tn-ink),.22);color:rgb(var(--tn-ink))}',
    '.tn-card .t{display:grid;grid-template-columns:64px 1fr auto;border-bottom:1px solid rgba(var(--tn-ink),.22);color:inherit!important;text-decoration:none!important}',
    '.tn-card .t span{padding:11px 12px;align-self:stretch;display:flex;align-items:center;line-height:1.1}',
    '.tn-card .n{border-right:1px solid rgba(var(--tn-ink),.22);font:400 var(--tn-body) ocr-a-std,monospace}',
    '.tn-card .nm{font-size:var(--tn-h);font-weight:700;text-transform:uppercase}',
    '.tn-card .go{font-size:var(--tn-label);letter-spacing:.08em;text-transform:uppercase}',
    '.tn-card .t:hover .nm,.tn-card .t:hover .go{animation:link-glitch .45s steps(1);color:var(--tn-hot)}',
    '.tn-card .g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}',
    '.tn-card .g div{padding:8px 12px;border-right:1px solid rgba(var(--tn-ink),.22);font-size:var(--tn-body);line-height:1.25}.tn-card .g div:last-child{border:0}',
    '.tn-card small{display:block;margin-bottom:2px;font-size:var(--tn-label);letter-spacing:.08em;text-transform:uppercase;color:rgba(var(--tn-ink),.55)}',
    '@media(max-width:768px){.tn-card .g{grid-template-columns:1fr 1fr}.tn-card .g div{border-bottom:1px solid rgba(var(--tn-ink),.22)}.tn-card .t{grid-template-columns:48px 1fr}.tn-card .go{display:none!important}}',
    /* same hover flicker as Archive / 3D, on every wireframe button */
    '.tn-b{position:relative;isolation:isolate}.tn-b::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}',
    '.tn-b:hover::after,.tn-b:focus-visible::after{animation:button14-glitch-dark .45s steps(1) forwards}',
    'html[data-theme=light] .tn-b:hover::after{animation-name:button14-glitch-light}',
    /* footer compartments */
    '.tn-bar{position:fixed;left:0;right:0;bottom:0;height:36px;z-index:70;display:flex;background:var(--background-color,#191919);border-top:1px solid rgba(var(--tn-ink),.22);font:500 var(--tn-label)/1 "Monument Grotesk Variable",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:rgb(var(--tn-ink))}',
    'html[data-theme=light] .tn-bar{background:#d9d9d9}',
    '.tn-bar>*{display:flex;align-items:center;padding:0 16px;border-right:1px solid rgba(var(--tn-ink),.22);color:inherit!important;text-decoration:none!important;white-space:nowrap}',
    '.tn-bar>a:hover{color:var(--tn-hot)!important;animation:link-glitch .45s steps(1)}.tn-bar>.sp{flex:1;color:rgba(var(--tn-ink),.55)!important}.tn-bar>:last-child{border:0}',
    '@media(max-width:768px){.tn-bar{display:none}}@media(min-width:769px){.page.pinned-bottom{visibility:hidden}body{padding-bottom:36px}#theme-toggle{display:none!important}}',
    /* top nav */
    '@media(min-width:769px){.tn-nav{align-items:center!important}.tn-right{gap:8px!important;align-items:center!important}.tn-right>.tn-chess,.tn-right>a[href="about-1"]{display:none!important}',
    '}',
    '.tn-dot{width:6px;height:6px;border-radius:50%;background:var(--tn-hot)}',
    'tano-scope{display:block;margin:0 0 12px;pointer-events:auto!important}'
  ].join('\n');
  document.head.append(css);

  var $ = function (s, r) { return (r || document).querySelector(s) }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) };
  var slug = function () { return location.pathname.replace(/^\/+|\/+$/g, '') };
  function unit(label) { return $$('.page.pinned column-unit').filter(function (u) { var b = u.querySelector(':scope > b'); return b && b.textContent.trim() === label })[0] }

  function sidebar() {
    var res = unit('EXPERIENCE'), con = unit('CONTACT'), head = unit('SELECTED PROJECTS');
    if (head) head.classList.add('tn-label');
    if (con && wide.matches) con.closest('column-set').style.display = 'none';
    $$('.page.pinned a[href="archive"],.page.pinned a[href="motion"]').forEach(function (a) { a.classList.add('tn-b') });
    if (res && wide.matches) { var set = res.closest('column-set'); if (!set.hasAttribute('data-tn')) { set.setAttribute('data-tn', ''); set.style.display = 'none'; set.before(scope()) } }
  }
  /* scramble load-in, each time a compartment scrolls into view */
  var POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  function scramble(el) { var to = el.dataset.t, n = 0; if (calm) return; clearInterval(el.scr); el.scr = setInterval(function () { n += 1; el.textContent = to.split('').map(function (c, k) { return k < n - 4 || c === ' ' ? c : POOL[Math.floor(Math.random() * POOL.length)] }).join(''); if (n > to.length + 4) { el.textContent = to; clearInterval(el.scr) } }, 28) }
  var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) $$('[data-t]', e.target).forEach(scramble) }) }, { threshold: .6 });
  function tx(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; e.dataset.t = text; return e }
  function card(p, i) {
    var d = document.createElement('div'); d.className = 'tn-card';
    var a = document.createElement('a'); a.className = 't'; a.href = p[0]; a.setAttribute('rel', 'history');
    var name = tx('span', 'nm', p[6] === undefined ? p[0] : NAMES[i]); a.append(tx('span', 'n', '0' + (i + 1)), name, tx('span', 'go', 'Open \u2192'));
    a.addEventListener('click', function (e) { var l = $('.page.pinned a[href="' + p[0] + '"]'); if (l) { e.preventDefault(); l.click() } });
    var g = document.createElement('div'); g.className = 'g';
    [['Role', p[2]], ['Year', p[3]], ['Status', p[4]], ['Type', p[5]]].forEach(function (c) { var x = document.createElement('div'), k = document.createElement('small'); k.textContent = c[0]; x.append(k, tx('span', '', String(c[1]))); g.append(x) });
    d.append(a, g); return d;
  }
  function captions() {
    P.forEach(function (p, i) {
      $$('.stacked-page b a[href="' + p[0] + '"]').forEach(function (a) {
        var set = a.closest('column-set'); if (!set) return;
        var d = set.nextElementSibling; if (!d || !d.classList.contains('tn-card')) { d = card(p, i); set.after(d); set.style.display = 'none'; seen.observe(d) }
        /* match the image above, whatever its column settings are */
        var page = set.closest('.page'), img = $('media-item, [data-dw-hero]', page); if (!img) return;
        var r = img.getBoundingClientRect(), box = d.parentElement.getBoundingClientRect(); if (r.width > 200) { d.style.width = r.width + 'px'; d.style.marginLeft = (r.left - box.left - parseFloat(getComputedStyle(d.parentElement).paddingLeft || 0)) + 'px' }
      });
    });
    $$('column-unit').forEach(function (u) { if (!u.classList.contains('tn-specblk') && /TIMELINE/.test(u.textContent) && u.querySelector(':scope > .bodycopy-4')) u.classList.add('tn-specblk') });
  }
  function footer() {
    if (!wide.matches || $('.tn-bar')) return;
    var bar = document.createElement('div'); bar.className = 'tn-bar';
    [['Email', 'mailto:cdegaetadesign@gmail.com'], ['LinkedIn', 'https://www.linkedin.com/in/chris-degaetano'], ['Resume', 'https://degaetano-resume.cargo.site'], ['GitHub', 'https://github.com/tano-design'], ['Instagram', 'https://www.instagram.com/tano_dsgn/']].forEach(function (l) { var a = document.createElement('a'); a.href = l[1]; a.textContent = l[0]; if (!/^mailto/.test(l[1])) { a.target = '_blank'; a.rel = 'noopener' } bar.append(a) });
    var sp = document.createElement('span'); sp.className = 'sp'; sp.textContent = 'Raleigh, NC'; var c = document.createElement('span'); c.textContent = '\u00a9 2026 tanodsgn. All Rights Reserved'; var top = document.createElement('a'); top.href = '#'; top.textContent = 'Top \u2191'; top.addEventListener('click', function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }) });
    bar.append(sp, c, top); document.body.append(bar);
  }
  function llm() { var h = document.getElementById('ask-tano'); return h && h.shadowRoot }
  function theme() { var b = $('.tn-nav .tn-theme'), t = document.documentElement.getAttribute('data-theme') === 'light' ? 'Dark' : 'Light'; if (b && b.textContent !== t) b.textContent = t }
  function nav() {
    if (!wide.matches) return;
    var right = $('.tn-nav .tn-right'), r = llm(); if (!right) return;
    if (!right.querySelector('.tn-b')) {
      var th = document.createElement('button'); th.type = 'button'; th.className = 'tn-b tn-theme'; th.addEventListener('click', function (e) { e.stopPropagation(); $('#theme-toggle').click(); theme() }); right.append(th);
      [['Ask TanoLLM', null, function () { var s = llm(), l = s && s.querySelector('.launcher'); if (l) l.click() }],
       ['Chess', 'chess', function () { $('.tn-chess', right).click() }],
       ['About', 'about-1', function () { $('a[href="about-1"]', right).click() }]].forEach(function (n) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'tn-b'; if (n[1]) b.dataset.to = n[1]; else b.innerHTML = '<span class="tn-dot"></span>'; b.append(n[0]);
        b.addEventListener('click', function (e) { e.stopPropagation(); n[2]() }); right.append(b);
      });
    }
    theme();
    $$('.tn-b[data-to]', right).forEach(function (b) { b.dataset.to === slug() ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current') });
    if (r && !r.getElementById('tn-hide')) { var st = document.createElement('style'); st.id = 'tn-hide'; st.textContent = '@media(min-width:769px){.launcher{visibility:hidden!important}}'; r.append(st) }
  }

  /* airspace: projects are contacts (closer to centre = newer), three Bogeys patrol and track the selected one */
  var host;
  function scope() {
    if (host) return host;
    host = document.createElement('tano-scope'); var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>:host{color:rgb(var(--tn-ink));font:500 11px/1.3 "Monument Grotesk Variable",sans-serif;letter-spacing:.08em;text-transform:uppercase}.f{border:1px solid rgba(var(--tn-ink),.22)}.h,.r{display:flex;justify-content:space-between;gap:8px;padding:7px 9px;color:rgba(var(--tn-ink),.62)}.h{border-bottom:1px solid rgba(var(--tn-ink),.22)}.r{border-top:1px solid rgba(var(--tn-ink),.22);white-space:nowrap;overflow:hidden}svg{display:block;width:100%;height:clamp(120px,calc(100vh - 640px),300px)}text{font:500 10px "Monument Grotesk Variable",sans-serif;letter-spacing:.08em}g{cursor:pointer}button{all:unset;box-sizing:border-box;display:flex;justify-content:space-between;width:100%;height:32px;align-items:center;padding:0 9px;border-top:1px solid rgba(var(--tn-ink),.22);cursor:pointer}button:hover,button:focus-visible{color:var(--tn-hot)}.ans{max-height:84px;overflow:auto;padding:8px 9px;border-top:1px solid rgba(var(--tn-ink),.22);font-size:12px;line-height:1.35;letter-spacing:0;text-transform:none}.chips{display:flex;border-top:1px solid rgba(var(--tn-ink),.22)}.chips button{border:0;justify-content:center;padding:0 2px;white-space:nowrap;font-size:10px;letter-spacing:.02em}.chips button+button{border-left:1px solid rgba(var(--tn-ink),.22)}form{display:flex;border-top:1px solid rgba(var(--tn-ink),.22);margin:0}input{all:unset;flex:1;min-width:0;height:34px;padding:0 9px;font-size:13px;letter-spacing:0;text-transform:none}form button{width:36px;justify-content:center;border:0;border-left:1px solid rgba(var(--tn-ink),.22)}</style><div class="f"><div class="h"><span>Airspace</span><span>TanoLLM</span></div><svg aria-label="Project radar"></svg><div class="r"><span></span><span></span></div><div class="ans" aria-live="polite" hidden></div><div class="chips"><button type="button">Brand work</button><button type="button">Web work</button><button type="button">3D work</button></div><form><input maxlength="300" placeholder="Ask TanoLLM\u2026" aria-label="Ask TanoLLM"><button type="submit" aria-label="Send">\u2192</button></form><button type="button" class="guide"><span>Guide me</span><span>\u25B6</span></button></div>';
    var svg = $('svg', root), out = $$('.r span', root), btn = $('.guide', root), sel = 0, W = 0, H = 0, c, tris = [], marks = [], ray, tour = null, hits = [];
    var B = [0, 1, 2].map(function () { return { x: null, y: 0, a: 0 } });
    function el(t, a, to) { var e = document.createElementNS('http://www.w3.org/2000/svg', t); for (var k in a) e.setAttribute(k, a[k]); (to || svg).append(e); return e }
    function pos(i) { var r = ({ 2026: .46, 2025: .7, 2024: .92 })[P[i][3]] * c.r; return [c.x + Math.cos(P[i][6]) * r, c.y + Math.sin(P[i][6]) * r] }
    function draw() {
      W = svg.clientWidth; H = svg.clientHeight; if (!W) return; c = { x: W / 2, y: H / 2, r: Math.min(W, H) / 2 - 12 }; svg.textContent = '';
      var line = 'rgba(var(--tn-ink),.2)';
      [.46, .7, .92, 1].forEach(function (k) { var a = { cx: c.x, cy: c.y, r: c.r * k, fill: 'none', style: 'stroke:' + line }; if (k === .7) a['stroke-dasharray'] = '2 6'; if (k === 1) { a['stroke-width'] = 6; a['stroke-dasharray'] = '1 ' + (2 * Math.PI * c.r / 72 - 1) } el('circle', a) });
      el('line', { x1: 0, y1: c.y, x2: W, y2: c.y, style: 'stroke:' + line }); el('line', { x1: c.x, y1: 0, x2: c.x, y2: H, style: 'stroke:' + line });
      el('circle', { cx: c.x, cy: c.y, r: c.r * .09, style: 'fill:rgb(var(--tn-ink))' }); el('circle', { cx: c.x + c.r * .05, cy: c.y - c.r * .03, r: c.r * .065, style: 'fill:var(--background-color,#191919)' });
      ray = el('line', { x1: c.x, y1: c.y, style: 'stroke:var(--tn-hot)' });
      marks = P.map(function (p, i) {
        var q = pos(i), g = el('g', {}), left = q[0] > c.x + c.r * .55;
        el('rect', { x: q[0] - 14, y: q[1] - 14, width: 28, height: 28, fill: 'transparent' }, g);
        var dot = el('rect', { x: q[0] - 3.5, y: q[1] - 3.5, width: 7, height: 7 }, g), box = el('rect', { x: q[0] - 10, y: q[1] - 10, width: 20, height: 20, fill: 'none', style: 'stroke:var(--tn-hot)' }, g);
        var name = el('text', { x: q[0] + (left ? -12 : i === 5 ? 4 : 12), y: q[1] + (i === 5 ? 20 : -9), 'text-anchor': left || i === 5 ? 'end' : 'start' }, g); name.textContent = p[1];
        g.addEventListener('pointerenter', function () { stop(); hits = []; pick(i) });
        g.addEventListener('click', function () { var a = $('.page.pinned a[href="' + p[0] + '"]'); if (a) a.click(); else location.href = '/' + p[0] });
        return { dot: dot, box: box, name: name };
      });
      tris = [0, 1, 2].map(function () { return el('path', { d: 'M8 0L-5 -5.5L-5 5.5Z', style: 'fill:var(--tn-hot);pointer-events:none' }) });
      pick(sel);
    }
    function pick(i) {
      sel = i; if (!marks.length) return; var q = pos(i); ray.setAttribute('x2', q[0]); ray.setAttribute('y2', q[1]);
      marks.forEach(function (m, k) { var on = k === i || hits.indexOf(k) > -1; m.dot.style.fill = on ? 'var(--tn-hot)' : 'rgb(var(--tn-ink))'; m.box.style.display = on ? '' : 'none'; m.name.style.fill = on ? 'var(--tn-hot)' : 'rgba(var(--tn-ink),.62)' });
      out[0].textContent = '0' + (i + 1) + ' ' + P[i][5]; out[1].textContent = P[i][3] + ' ' + P[i][4];
    }
    function stop() { clearInterval(tour); tour = null; btn.firstChild.textContent = 'Guide me' }
    function step(i) { pick(i); var a = $('.page.pinned a[href="#' + P[i][0].replace(/-1$/, '') + '-home"]'); if (a && (slug() === '' || slug() === 'portfolio')) a.click() }
    btn.addEventListener('click', function () { if (tour) return stop(); btn.firstChild.textContent = 'Stop guide'; step(0); var i = 0; tour = setInterval(function () { if (++i >= P.length) return stop(); step(i) }, 3000) });
    var last = 0;
    function tick(n) {
      requestAnimationFrame(tick); var dt = Math.min(.05, (n - last) / 1000); last = n; if (!c || !tris.length) return;
      var q = pos(sel), t = calm ? 0 : n;
      B.forEach(function (b, i) {
        var o = t / 2600 + i * 2.094, r = c.r * (.2 + .2 * i), at = hits.length ? pos(hits[i % hits.length]) : (i ? null : q), gx = at ? at[0] + Math.cos(t / 700 + i * 2.094) * 18 : c.x + Math.cos(o) * r, gy = at ? at[1] + Math.sin(t / 700 + i * 2.094) * 18 : c.y + Math.sin(o) * r;
        if (b.x === null) { b.x = c.x; b.y = c.y }
        var px = b.x, py = b.y, k = 1 - Math.exp(-dt * 3); b.x += (gx - b.x) * k; b.y += (gy - b.y) * k; if (Math.hypot(b.x - px, b.y - py) > .05) b.a = Math.atan2(b.y - py, b.x - px);
        tris[i].setAttribute('transform', 'translate(' + b.x + ' ' + b.y + ') rotate(' + b.a * 57.3 + ')');
      });
    }
    /* ask TanoLLM from the scope: the answer prints here and the Bogeys fly to the projects it names */
    var IDS = ['espial', 'uscs', 'cutlass', 'wbc', 'pit26', 'dewaynes'], ans = $('.ans', root), input = $('input', root), history = [], busy = false;
    function mark(list) { stop(); hits = list; if (list.length) pick(list[0]); else pick(sel) }
    var LOCAL = { 'Brand work': [[0, 2], 'Brand and identity work: Espial Industries and Cutlass Music Group.'], 'Web work': [[5, 1], 'Web work: DeWayne\u2019s and U.S. Cargo Systems.'], '3D work': [[4, 0], '3D work: PIT-26 and Espial Industries.'] };
    $$('.chips button', root).forEach(function (b) { b.addEventListener('click', function () { var l = LOCAL[b.textContent]; ans.hidden = false; ans.textContent = l[1]; mark(l[0]); draw() }) });
    $('form', root).addEventListener('submit', async function (e) {
      e.preventDefault(); var q = input.value.trim(); if (!q || busy) return; busy = true; input.value = ''; ans.hidden = false; ans.textContent = 'Scanning\u2026'; hits = []; draw();
      history.push({ role: 'user', content: q }); var raw = '', ok = false;
      var clean = function () { return raw.split('%%')[0].replace(/\*\*/g, '').trim() };
      try {
        var res = await fetch('https://ask-tano-chatbot.vercel.app/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-7) }) });
        if (!res.ok) raw = await res.text(); else { ok = true; var rd = res.body.getReader(), dec = new TextDecoder(); for (;;) { var x = await rd.read(); if (x.done) break; raw += dec.decode(x.value, { stream: true }); ans.textContent = clean() } }
      } catch (err) { raw = 'TanoLLM can\u2019t be reached from this address yet.' }
      ans.textContent = clean();
      if (ok) history.push({ role: 'assistant', content: clean() }); else history.pop();
      var found = []; raw.replace(/%%PROJECT:\s*([a-z0-9-]+)\s*%%/gi, function (_, id) { var k = IDS.indexOf(id.toLowerCase()); if (k > -1) found.push(k) }); mark(found); busy = false;
    });
    new ResizeObserver(draw).observe(svg); requestAnimationFrame(tick);
    return host;
  }
  function run() { sidebar(); captions(); footer(); nav() }
  run(); setInterval(run, 500);
})();
