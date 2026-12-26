/* Puts the Bogeys on tanodsgn.com. One line in Cargo > Site Settings > HTML loads this file.
   Edit ROUTES to change where they point. Desktop only. */
(function () {
  'use strict';
  if (window.__bogeys) return; window.__bogeys = true;
  if (!matchMedia('(hover:hover) and (pointer:fine) and (min-width:769px)').matches) return;

  /* link = the address after the slash, say = what the Bogey says, under = point from below instead of the right */
  var ROUTES = [
    { link: 'espial-industries', say: 'Start here' },
    { link: 'dewaynes', say: 'Newest work' },
    { link: 'archive', say: 'Everything else', under: true }
  ];

  var here = document.currentScript && document.currentScript.src, B = null, box = null;
  var slug = function (h) { return (h || '').replace(/^https?:\/\/[^/]+/, '').replace(/^[\/#]+|\/+$/g, '') };
  /* sidebar links only, never the same link further down the page */
  function side(link) { var all = document.querySelectorAll('a[href]'); for (var i = 0; i < all.length; i++) { var r = all[i].getBoundingClientRect(); if (slug(all[i].getAttribute('href')) === link && r.width && r.left < innerWidth * .23 && r.right < innerWidth * .27 && all[i].textContent.trim().length > 3) return all[i] } return null }
  function pill() { var h = document.getElementById('ask-tano'), b = h && h.shadowRoot && h.shadowRoot.querySelector('.launcher'), r = b && b.getBoundingClientRect(); return r && r.width ? r : null }
  function floor() { var last = document.querySelector('a[href*="instagram.com/tano_dsgn"]'), r = last && last.getBoundingClientRect(); return r && r.width && r.left < innerWidth * .25 ? r.bottom : null }
  function routes() { var now = slug(location.pathname); return ROUTES.filter(function (r) { return r.link !== now && side(r.link) }).map(function (r) { return { el: function () { return side(r.link) }, text: r.say, under: r.under, tight: !r.under } }) }

  /* sit between the contact list and the Ask TanoLLM button, as tall as that gap allows; no room = no airbase */
  function place() {
    var p = pill(), f = floor(); if (!p || f == null) { if (box) { box.style.visibility = 'hidden'; if (B.mode !== 'base') B.home() } return }
    var gap = p.top - f, h = Math.round(Math.min(gap * .56, p.height * 1.7, 72)), ok = h >= 28, font = parseFloat(getComputedStyle(side('archive') || document.body).fontSize) || 14; font = Math.min(font, h * .36);
    if (!B) { if (!ok) return; box = document.createElement('tano-bogeys'); box.style.cssText = 'position:fixed;z-index:60;display:block'; document.body.append(box); B = window.Bogeys.start({ base: box, height: h, font: font, routes: routes }); if (!B) { box.remove(); clearInterval(clock); return } window.__bogeysAPI = B }
    B.fit({ height: h, font: font }); box.style.visibility = ok ? '' : 'hidden'; box.style.left = p.left + 'px'; box.style.top = Math.round(p.top - h - Math.min(18, gap * .2)) + 'px';
    if (path !== location.pathname) { path = location.pathname; if (B.mode === 'guide') B.home(); B.refresh() }
    if (document.documentElement.classList.contains('om-chat-open') && B.mode === 'guide') B.home();
  }
  var clock, path = location.pathname;
  function start() { place(); clock = setInterval(place, 400); addEventListener('resize', place, { passive: true }) }
  if (window.Bogeys) start(); else { var s = document.createElement('script'); s.src = here.replace(/embed\.js.*$/, 'bogeys.js'); s.onload = start; document.head.append(s) }
})();
