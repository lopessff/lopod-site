/* LOPOD page effects: living backgrounds, mouse light, floating designs, staged entrances */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches, rtl = document.documentElement.dir === 'rtl';
  const make = (tag, cls, into, first) => { const e = document.createElement(tag); e.className = cls; e.setAttribute('aria-hidden', 'true'); if (into) first ? into.prepend(e) : into.append(e); return e; };
  const go = new IntersectionObserver(en => en.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fx-go'); go.unobserve(e.target); } }), { threshold: .18, rootMargin: '0px 0px -8% 0px' });

  /* ---------- Titles ---------- */
  $$('main .h2, main .display-sm').forEach(h => {
    let n = 0; const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    texts.forEach(t => {
      if (t.parentElement.classList.contains('accent-dot')) { t.parentElement.style.setProperty('--n', n); return; }
      const f = document.createDocumentFragment();
      t.data.split(/(\s+)/).forEach(w => { if (!w.trim()) { f.append(w); return; } const s = document.createElement('span'); s.className = 'fx-w'; s.style.setProperty('--n', n++); s.textContent = w; f.append(s); });
      t.replaceWith(f);
    });
    h.classList.add('fx-h'); go.observe(h);
  });

  /* ---------- Groups that arrive piece by piece ---------- */
  $$('.d2d-grid, .vary-grid, .fuse, .dual, .spec-grid, .ety-list, .thumb-row, .chip-row, .faq, .ngrid').forEach(g => {
    [...g.children].forEach((c, i) => c.style.setProperty('--n', Math.min(i, 10)));
    g.style.setProperty('--dir', rtl ? 1 : -1); g.classList.add('fx-g'); go.observe(g);
  });
  $$('.vary-grid[hidden]').forEach(g => g.classList.add('fx-go')); // dealt again each time it is shown
  $$('.step').forEach(s => { s.classList.add('fx-s'); go.observe(s); });

  /* ---------- Section backgrounds ---------- */
  const secs = $$('main > section:not(.hero)'), live = new Set();
  const seen = new IntersectionObserver(en => en.forEach(e => { e.target.classList.toggle('fx-live', e.isIntersecting); live[e.isIntersecting ? 'add' : 'delete'](e.target); kick(); }));
  secs.forEach(s => { s.classList.add('fx-sec'); const bg = make('div', 'fx-bg', s, true); bg.append(document.createElement('i'), document.createElement('i')); s._light = mouse ? make('div', 'fx-light', bg) : null; seen.observe(s); });

  /* ---------- Floating designs in the free space beside each title ---------- */
  const SETS = {
    new: ['cruise-squad', 'black-cat-no', 'tennis-grandpa'], how: ['kayak-fishing', 'not-in-the-mood', 'be-kind'], studio: ['tennis-grandpa', 'traps-at-dawn', 'stroke-weird-things'], demo: ['wife-mom-tennis', 'black-cat-no', 'cats-books'],
    listings: ['cruise-squad', 'be-kind'], speed: ['not-in-the-mood', 'kayak-fishing', 'court-reporter'], download: ['traps-at-dawn', 'genx-turned-out-fine', 'black-cat-no'], faq: ['stroke-weird-things', 'be-kind', 'cats-books']
  };
  const SPOTS = [[132, 18, 6], [112, 96, -7], [104, 2, 9]], floats = [];
  if (innerWidth >= 1000) Object.entries(SETS).forEach(([id, set]) => {
    const sec = document.getElementById(id), h = sec && sec.querySelector('.h2'); if (!h) return;
    const layer = make('div', 'fx-floats', sec); layer.style.zIndex = 0;
    set.forEach((n, i) => { const [w, y, r] = SPOTS[i], f = make('div', 'fx-f', layer); f.innerHTML = `<span><div style="--r:${r}deg"><img src="${src(n)}" alt="" loading="lazy" width="320" height="320"></div></span>`; f.style.width = w + 'px'; f.style.setProperty('--n', i); floats.push({ f, i, w, y, sec, h, layer, x: 0, dx: 0, dy: 0, depth: [.10, -.06, .16][i] }); });
    go.observe(h); new MutationObserver(() => h.classList.contains('fx-go') && layer.classList.add('fx-go')).observe(h, { attributes: true, attributeFilter: ['class'] });
  });
  const lay = () => floats.forEach(o => { // only as many as fit next to the title, never over text
    const s = o.sec.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(o.h); const t = r.getBoundingClientRect(), slim = o.h.closest('.narrow');
    const edge = Math.max(24, (s.width - 1200) / 2 + 24), wide = slim ? slim.querySelector('.faq').getBoundingClientRect() : t, room = rtl ? wide.left - s.left - edge : s.right - edge - wide.right, need = slim ? 150 : [170, 320, 460][o.i];
    const sub = o.sec.querySelector('.sub'); let ok = room >= need;
    if (sub && ok) { r.selectNodeContents(sub); const q = r.getBoundingClientRect(); ok = (rtl ? q.left - s.left - edge : s.right - edge - q.right) >= need; }
    o.f.style.display = ok ? '' : 'none'; const off = edge + (slim ? [0, 24, 6] : [10, 168, 312])[o.i];
    o.x = rtl ? off : s.width - off - o.w; o.top = t.top - s.top - 62 + (slim ? 40 + o.i * 190 : o.y * .6 - (o.sec.id === 'download' ? 36 : 0));
  });

  /* ---------- Constellation behind the plans ---------- */
  const price = document.getElementById('pricing'); let net = null;
  if (price) {
    const c = make('canvas', 'fx-net', price.querySelector('.fx-bg')), g = c.getContext('2d'); let W, H, pts = [];
    net = { size() { W = c.width = price.clientWidth; H = c.height = price.clientHeight; const n = Math.min(70, Math.round(W / 18)); pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, a: (Math.random() - .5) * .35, b: (Math.random() - .5) * .35 })); },
      draw(mx, my) { g.clearRect(0, 0, W, H); g.fillStyle = '#A9AAFF'; g.strokeStyle = '#8E8FFF';
        pts.forEach((p, i) => { p.x = (p.x + p.a + W) % W; p.y = (p.y + p.b + H) % H; g.globalAlpha = .55; g.fillRect(p.x, p.y, 2, 2);
          for (let j = i + 1; j < pts.length; j++) { const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y); if (d < 120) line(p, pts[j], (1 - d / 120) * .22); }
          const m = Math.hypot(p.x - mx, p.y - my); if (m < 210) line(p, { x: mx, y: my }, (1 - m / 210) * .6); }); g.globalAlpha = 1; } };
    const line = (a, b, o) => { g.globalAlpha = o; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); };
  }

  /* ---------- One loop for everything that follows mouse or scroll; sleeps when idle ---------- */
  const prog = make('div', 'fx-prog', document.body); let px = -9999, py = -9999, lx = null, ly = null, raf = 0, moved = 0;
  function kick() { moved = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }
  function tick(now) {
    raf = 0; const max = document.documentElement.scrollHeight - innerHeight; prog.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (mouse && px > -9000) { if (lx === null) { lx = px; ly = py; } lx += (px - lx) * .16; ly += (py - ly) * .16; }
    const boxes = [...live].map(s => [s, s.getBoundingClientRect()]);
    boxes.forEach(([s, r]) => {
      const L = s._light; if (L && lx !== null) { const on = py > r.top - 200 && py < r.bottom + 200, x = lx - r.left, y = ly - r.top; L.classList.toggle('on', on); if (on) { L.style.transform = `translate3d(${x}px,${y}px,0)`; L.style.setProperty('--gx', -x % 26 + 'px'); L.style.setProperty('--gy', -y % 26 + 'px'); } }
      floats.forEach(o => { if (o.sec !== s || o.f.style.display) return;
        const cy = r.top + o.top + o.w / 2, cx = r.left + o.x + o.w / 2, scroll = (cy - innerHeight / 2) * o.depth; let tx = 0, ty = 0;
        if (lx !== null) { const ax = cx - px, ay = cy + scroll - py, d = Math.hypot(ax, ay) || 1; if (d < 230) { const k = (1 - d / 230) * 60; tx = ax / d * k; ty = ay / d * k; } else { tx = (px / innerWidth - .5) * -90 * o.depth * 2; } } // slides away from the mouse
        o.dx += (tx - o.dx) * .1; o.dy += (ty - o.dy) * .1; o.f.style.transform = `translate3d(${o.x + o.dx}px,${o.top + scroll + o.dy}px,0)`; });
      if (s === price && net) net.draw(px - r.left, py - r.top);
    });
    if (now - moved < 1400 || live.has(price)) raf = requestAnimationFrame(tick);
  }
  const resize = () => { lay(); net && net.size(); kick(); };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', resize); if (mouse) addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; kick(); }, { passive: true });
  resize(); document.fonts && document.fonts.ready.then(resize); addEventListener('load', resize);

  /* ---------- More surfaces react to the mouse ---------- */
  if (mouse) $$('.plan, .ncard, .lasso, .clog, .faq-item, .dl-card, .step .tile').forEach(el => { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; el.classList.add('glow'); el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); }); });
  document.addEventListener('pointerdown', e => { const b = e.target.closest('.btn'); if (!b) return; const r = b.getBoundingClientRect(); if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; b.style.overflow = 'hidden'; const s = make('span', 'fx-rip', b); s.style.left = e.clientX - r.left + 'px'; s.style.top = e.clientY - r.top + 'px'; setTimeout(() => s.remove(), 750); });
})();
