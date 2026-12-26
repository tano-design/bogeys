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
  var css = document.createElement('style');
  css.textContent = [
    ':root{--tn-hot:#ff5a1f;--tn-ink:255,255,255;--tn-h:23px;--tn-body:14px;--tn-label:11px}',
    'html[data-theme=light]{--tn-hot:#b83c00;--tn-ink:25,25,25}',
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
    /* spec block under each home image */
    '.tn-spec{width:calc((100% + 1rem) * 12 / 11 - 1rem);display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:10px;border:1px solid rgba(var(--tn-ink),.22)}',
    '.tn-spec div{padding:8px 10px;border-right:1px solid rgba(var(--tn-ink),.22);font-size:var(--tn-body);line-height:1.25}.tn-spec div:last-child{border:0}',
    '.tn-spec small{display:block;margin-bottom:2px;font-size:var(--tn-label);letter-spacing:.08em;text-transform:uppercase;color:rgba(var(--tn-ink),.55)}',
    '@media(max-width:768px){.tn-spec{width:100%;grid-template-columns:1fr 1fr}.tn-spec div{border-bottom:1px solid rgba(var(--tn-ink),.22)}}',
    /* top nav */
    '@media(min-width:769px){.tn-nav{align-items:center!important}.tn-right{gap:8px!important;align-items:center!important}.tn-right>.tn-chess,.tn-right>a[href="about-1"]{display:none!important}',
    '#theme-toggle{height:32px;box-sizing:border-box;padding:0 12px;border:1px solid rgba(var(--tn-ink),.32)!important;align-items:center!important}}',
    '.tn-dot{width:6px;height:6px;border-radius:50%;background:var(--tn-hot)}',
    'tano-scope{display:block;margin:0 0 20px}'
  ].join('\n');
  document.head.append(css);

  var $ = function (s, r) { return (r || document).querySelector(s) }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) };
  var slug = function () { return location.pathname.replace(/^\/+|\/+$/g, '') };
  function unit(label) { return $$('.page.pinned column-unit').filter(function (u) { var b = u.querySelector(':scope > b'); return b && b.textContent.trim() === label })[0] }

  function sidebar() {
    var res = unit('EXPERIENCE'), con = unit('CONTACT'), head = unit('SELECTED PROJECTS');
    if (head) head.classList.add('tn-label');
    if (con) { con.classList.add('tn-side'); var h = con.querySelector(':scope > b'); h.classList.add('tn-label') }
    $$('.page.pinned a[href="archive"],.page.pinned a[href="motion"]').forEach(function (a) { a.classList.add('tn-b') });
    if (res && wide.matches) { var set = res.closest('column-set'); if (!set.hasAttribute('data-tn')) { set.setAttribute('data-tn', ''); set.style.display = 'none'; set.before(scope()) } }
  }
  function captions() {
    $$('.stacked-page column-unit').forEach(function (u) {
      var a = u.querySelector(':scope > b > a[href]'), s = u.querySelector(':scope > span.semi-body5'); if (!a || !s || u.querySelector('.tn-spec')) return;
      var p = P.filter(function (p) { return p[0] === a.getAttribute('href') })[0]; if (!p) return;
      var d = document.createElement('div'); d.className = 'tn-spec';
      [['Role', p[2]], ['Year', p[3]], ['Status', p[4]], ['Type', p[5]]].forEach(function (c) { var x = document.createElement('div'), k = document.createElement('small'); k.textContent = c[0]; x.append(k, String(c[1])); d.append(x) });
      s.style.display = 'none'; u.append(d);
    });
    $$('column-unit').forEach(function (u) { if (!u.classList.contains('tn-specblk') && /TIMELINE/.test(u.textContent) && u.querySelector(':scope > .bodycopy-4')) u.classList.add('tn-specblk') });
  }
  function footer() {
    $$('.page.pinned-bottom .caption-2').forEach(function (e) { e.classList.add('tn-foot'); e.childNodes.forEach(function (n) { if (n.nodeType === 3 && /All Right Reserved/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace('All Right Reserved', 'All Rights Reserved') }) });
  }
  function llm() { var h = document.getElementById('ask-tano'); return h && h.shadowRoot }
  function nav() {
    if (!wide.matches) return;
    var right = $('.tn-nav .tn-right'), r = llm(); if (!right) return;
    if (!right.querySelector('.tn-b')) {
      [['Ask TanoLLM', null, function () { var s = llm(), l = s && s.querySelector('.launcher'); if (l) l.click() }],
       ['Chess', 'chess', function () { $('.tn-chess', right).click() }],
       ['About', 'about-1', function () { $('a[href="about-1"]', right).click() }]].forEach(function (n) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'tn-b'; if (n[1]) b.dataset.to = n[1]; else b.innerHTML = '<span class="tn-dot"></span>'; b.append(n[0]);
        b.addEventListener('click', function (e) { e.stopPropagation(); n[2]() }); right.append(b);
      });
    }
    $$('.tn-b[data-to]', right).forEach(function (b) { b.dataset.to === slug() ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current') });
    if (r && !r.getElementById('tn-hide')) { var st = document.createElement('style'); st.id = 'tn-hide'; st.textContent = '@media(min-width:769px){.launcher{visibility:hidden!important}}'; r.append(st) }
  }

  /* airspace: projects are contacts (closer to centre = newer), three Bogeys patrol and track the selected one */
  var host;
  function scope() {
    if (host) return host;
    host = document.createElement('tano-scope'); var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>:host{color:rgb(var(--tn-ink));font:500 11px/1.3 "Monument Grotesk Variable",sans-serif;letter-spacing:.08em;text-transform:uppercase}.f{border:1px solid rgba(var(--tn-ink),.22)}.h,.r{display:flex;justify-content:space-between;gap:8px;padding:7px 9px;color:rgba(var(--tn-ink),.62)}.h{border-bottom:1px solid rgba(var(--tn-ink),.22)}.r{border-top:1px solid rgba(var(--tn-ink),.22);white-space:nowrap;overflow:hidden}svg{display:block;width:100%;height:clamp(140px,calc(100vh - 620px),300px)}text{font:500 10px "Monument Grotesk Variable",sans-serif;letter-spacing:.08em}g{cursor:pointer}button{all:unset;box-sizing:border-box;display:flex;justify-content:space-between;width:100%;height:32px;align-items:center;padding:0 9px;border-top:1px solid rgba(var(--tn-ink),.22);cursor:pointer}button:hover,button:focus-visible{color:var(--tn-hot)}</style><div class="f"><div class="h"><span>Airspace</span><span>06 contacts</span></div><svg aria-label="Project radar"></svg><div class="r"><span></span><span></span></div><button type="button"><span>Guide me</span><span>\u25B6</span></button></div>';
    var svg = $('svg', root), out = $$('.r span', root), btn = $('button', root), sel = 0, W = 0, H = 0, c, tris = [], marks = [], ray, tour = null;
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
        g.addEventListener('pointerenter', function () { stop(); pick(i) });
        g.addEventListener('click', function () { var a = $('.page.pinned a[href="' + p[0] + '"]'); if (a) a.click(); else location.href = '/' + p[0] });
        return { dot: dot, box: box, name: name };
      });
      tris = [0, 1, 2].map(function () { return el('path', { d: 'M8 0L-5 -5.5L-5 5.5Z', style: 'fill:var(--tn-hot);pointer-events:none' }) });
      pick(sel);
    }
    function pick(i) {
      sel = i; if (!marks.length) return; var q = pos(i); ray.setAttribute('x2', q[0]); ray.setAttribute('y2', q[1]);
      marks.forEach(function (m, k) { var on = k === i; m.dot.style.fill = on ? 'var(--tn-hot)' : 'rgb(var(--tn-ink))'; m.box.style.display = on ? '' : 'none'; m.name.style.fill = on ? 'var(--tn-hot)' : 'rgba(var(--tn-ink),.62)' });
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
        var o = t / 2600 + i * 2.094, r = c.r * (.2 + .2 * i), gx = i ? c.x + Math.cos(o) * r : q[0] + Math.cos(t / 700) * 18, gy = i ? c.y + Math.sin(o) * r : q[1] + Math.sin(t / 700) * 18;
        if (b.x === null) { b.x = c.x; b.y = c.y }
        var px = b.x, py = b.y, k = 1 - Math.exp(-dt * 3); b.x += (gx - b.x) * k; b.y += (gy - b.y) * k; if (Math.hypot(b.x - px, b.y - py) > .05) b.a = Math.atan2(b.y - py, b.x - px);
        tris[i].setAttribute('transform', 'translate(' + b.x + ' ' + b.y + ') rotate(' + b.a * 57.3 + ')');
      });
    }
    new ResizeObserver(draw).observe(svg); requestAnimationFrame(tick);
    return host;
  }
  function run() { sidebar(); captions(); footer(); nav() }
  run(); setInterval(run, 500);
})();
