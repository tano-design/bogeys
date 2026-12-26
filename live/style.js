/* tanodsgn LIVE (2026-12-25): consistent text sizes, wireframe buttons, redesigned L/D toggle.
   Styling only. To revert, delete this file's script line from the Cargo HTML box and publish. */
(function () {
  'use strict';
  if (window.__tnStyle) return; window.__tnStyle = true;
  var css = document.createElement('style');
  css.textContent = [
    ':root{--tn-hot:#e78cf9;--tn-ink:255,255,255;--tn-label:11px;--tn-body:14px;--tn-on:#191919}',
    'html[data-theme=light]{--tn-hot:#9b36b3;--tn-ink:25,25,25;--tn-on:#fff}',
    /* two text sizes under the headings: 11 labels, 14 body */
    '.tn-label,.tn-specblk .bodycopy-4,.tn-specblk .bodycopy-4 b,.tn-foot{font-size:var(--tn-label)!important;font-weight:700!important;letter-spacing:.08em;text-transform:uppercase;color:rgba(var(--tn-ink),.62)!important}',
    '.tn-side .bodycopy-4,.tn-side .bodycopy-4 a{font-size:var(--tn-body)!important;color:rgba(var(--tn-ink),.8)!important}',
    '.tn-side .bodycopy-4 a:hover{color:var(--tn-hot)!important}',
    /* one button: a wireframe, with the site's hover flicker */
    'html body .tn-b.tn-b{position:relative;isolation:isolate;display:inline-flex!important;align-items:center;justify-content:center;height:32px;padding:0 12px!important;box-sizing:border-box;border:1px solid rgba(var(--tn-ink),.32)!important;border-radius:0!important;background:transparent!important;color:rgb(var(--tn-ink))!important;font:500 var(--tn-label)/1 "Monument Grotesk Variable",sans-serif!important;letter-spacing:.08em;text-transform:uppercase;text-decoration:none!important;margin:0}',
    'html body .tn-b.tn-b *{font:inherit!important;color:inherit!important}',
    'html body .tn-b.tn-b:hover{color:var(--tn-hot)!important;border-color:var(--tn-hot)!important}',
    '.tn-b::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}',
    '.tn-b:hover::after,.tn-b:focus-visible::after{animation:button14-glitch-dark .45s steps(1) forwards}',
    'html[data-theme=light] .tn-b:hover::after{animation-name:button14-glitch-light}',
    '@media(min-width:769px){',
    '.tn-nav{align-items:center!important}.tn-nav .tn-right{gap:8px!important;align-items:center!important}',
    /* chess stays an icon, in the same frame */
    'html body .tn-nav .tn-chess.tn-chess{display:inline-flex!important;align-items:center;justify-content:center;width:32px!important;height:32px!important;top:0!important;margin:0;padding:0!important;box-sizing:border-box;background:transparent!important;-webkit-mask:none!important;mask:none!important;border:1px solid rgba(var(--tn-ink),.32)!important;position:relative}',
    'html body .tn-nav .tn-chess.tn-chess::before{content:"";display:block;width:18px;height:18px;background:rgb(var(--tn-ink));-webkit-mask:var(--tn-pc) center/contain no-repeat;mask:var(--tn-pc) center/contain no-repeat;position:static;transform:none}',
    'html body .tn-nav .tn-chess.tn-chess::after{content:none}',
    'html body .tn-nav .tn-chess.tn-chess:hover{border-color:var(--tn-hot)!important}html body .tn-nav .tn-chess.tn-chess:hover::before{background:var(--tn-hot)}',
    /* L / D: still the same toggle, drawn as a two-cell switch */
    'html body #theme-toggle#theme-toggle{display:inline-flex!important;align-items:stretch!important;height:32px!important;width:auto!important;padding:2px!important;gap:2px!important;box-sizing:border-box;border:1px solid rgba(var(--tn-ink),.32)!important;cursor:pointer}',
    'html body #theme-toggle .tn-sw{display:none!important}',
    'html body #theme-toggle .tn-l,html body #theme-toggle .tn-d{display:flex!important;align-items:center;justify-content:center;width:28px;margin:0!important;font:700 var(--tn-label)/1 "Monument Grotesk Variable",sans-serif!important;color:rgba(var(--tn-ink),.55)!important;background:transparent}',
    'html:not([data-theme=light]) body #theme-toggle .tn-d,html[data-theme=light] body #theme-toggle .tn-l{background:rgb(var(--tn-ink));color:var(--tn-on)!important}',
    'html body #theme-toggle#theme-toggle:hover{border-color:var(--tn-hot)!important}',
    '}'
  ].join('\n');
  document.head.append(css);
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)) };
  function run() {
    $$('.page.pinned column-unit').forEach(function (u) {
      var heads = u.querySelectorAll(':scope > b'), text = heads.length ? heads[0].textContent.trim() : '';
      if (!/^(SELECTED PROJECTS|EXPERIENCE|CONTACT)$/.test(text)) return;
      heads.forEach(function (b) { b.classList.add('tn-label') }); if (text !== 'SELECTED PROJECTS') u.classList.add('tn-side');
    });
    $$('.page.pinned a[href="archive"], .page.pinned a[href="motion"], .tn-nav a[href="about-1"]').forEach(function (a) { a.classList.add('tn-b') });
    $$('column-unit').forEach(function (u) { if (!u.classList.contains('tn-specblk') && /TIMELINE/.test(u.textContent) && u.querySelector(':scope > .bodycopy-4')) u.classList.add('tn-specblk') });
    $$('.page.pinned-bottom .caption-2').forEach(function (e) { e.classList.add('tn-foot') });
  }
  run(); setInterval(run, 500);
})();
