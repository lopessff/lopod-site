/* LOPOD studio demos + mouse interaction */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches && !calm;

  /* ---------- Click to enlarge ---------- */
  const lb = $('#lb');
  if (lb && lb.showModal) {
    const img = $('img', lb), cap = $('figcaption', lb); let set = [], at = 0;
    const show = i => { at = (i + set.length) % set.length; img.src = set[at].currentSrc || set[at].src; img.alt = cap.textContent = set[at].alt || ''; $$('.lb-n', lb).forEach(b => b.hidden = set.length < 2); };
    const groups = ['.vary', '.d2d-grid', '.fuse', '.cap-grid', '.bs2-fan', '.dual', '.thumb-row'];
    groups.forEach(g => $$(g).forEach(box => $$('img', box).forEach(im => {
      im.dataset.zoom = ''; im.tabIndex = 0; im.setAttribute('role', 'button'); im.title = lb.dataset.hint;
      const open = () => { set = $$('img', box).filter(x => x.offsetParent); show(set.indexOf(im)); lb.showModal(); };
      im.addEventListener('click', open);
      im.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    })));
    $('.lb-x', lb).onclick = () => lb.close();
    $('.lb-prev', lb).onclick = () => show(at - 1); $('.lb-next', lb).onclick = () => show(at + 1);
    lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') lb.close(); });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  }

  /* ---------- Small timeline helper: plays when seen, can be replayed ---------- */
  function timeline(box, btn, play) {
    if (!box) return;
    let timers = [], seen = false;
    const run = () => { timers.forEach(clearTimeout); timers = []; play((ms, fn) => timers.push(setTimeout(fn, ms))); };
    btn && btn.addEventListener('click', run);
    if (calm || !('IntersectionObserver' in window)) return; // stays in its finished state
    new IntersectionObserver((en, io) => en.forEach(e => { if (e.isIntersecting && !seen) { seen = true; io.disconnect(); run(); } }), { threshold: .35 }).observe(box);
  }

  /* ---------- Step 1: links in, designs out ---------- */
  const cap = $('.capture');
  timeline(cap, cap && $('[data-replay]', cap), at => {
    const li = $$('li', cap), tiles = $$('.cap-tile', cap), n = $('[data-count]', cap), all = [...li, ...tiles];
    all.forEach(x => x.classList.remove('in', 'ok', 'now')); cap.classList.remove('end'); cap.classList.add('run'); cap.style.setProperty('--p', 0); n.textContent = 0;
    li.forEach((x, i) => at(150 + i * 170, () => x.classList.add('in')));
    li.forEach((x, i) => {
      at(1250 + i * 700, () => { x.classList.add('now'); tiles[i].classList.add('now'); });
      at(1850 + i * 700, () => { [x, tiles[i]].forEach(y => { y.classList.remove('now'); y.classList.add('ok'); }); n.textContent = i + 1; cap.style.setProperty('--p', i + 1); });
    });
    at(1950 + li.length * 700, () => cap.classList.add('end'));
  });

  /* ---------- Best Seller Synthesizer ---------- */
  const sy = $('.synth2');
  timeline(sy, $('[data-replay="bestseller"]'), at => {
    const li = $$('.report li', sy); li.forEach(x => x.classList.remove('in')); sy.classList.remove('s1', 's2', 's3'); sy.classList.add('run');
    at(100, () => sy.classList.add('s1'));
    at(2400, () => { sy.classList.remove('s1'); sy.classList.add('s2'); });
    li.forEach((x, i) => at(2700 + i * 260, () => x.classList.add('in')));
    at(4500, () => { sy.classList.remove('s2'); sy.classList.add('s3'); });
  });
  const stack = $('.bp-stack');
  if (stack) {
    let count = 3, cur = 1; const num = $('[data-bpn]', stack);
    const draw = () => { $$('.bp-back', stack).forEach(x => x.remove()); const extra = Math.min(count - 1, 6); stack.style.setProperty('--extra', extra); num.textContent = `${cur}/${count}`; for (let k = 1; k <= extra; k++) { const d = document.createElement('div'); d.className = 'bp-back'; d.style.setProperty('--k', k); stack.append(d); } };
    $('#bpCount').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#bpCount button').forEach(x => x.classList.toggle('on', x === b)); count = +b.textContent; cur = 1; draw(); });
    draw();
  }

  /* ---------- Etsy Style live look ---------- */
  const ep = $('#etsyPrev');
  if (ep) {
    const f = document.createElement('link'); f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Anton&family=Dancing+Script:wght@700&family=Fredoka:wght@700&family=Josefin+Sans:wght@400&family=Rye&family=Shrikhand&display=swap';
    const need = () => { if (!f.isConnected) document.head.append(f); };
    if ('IntersectionObserver' in window) new IntersectionObserver((en, io) => en.forEach(e => { if (e.isIntersecting) { need(); io.disconnect(); } }), { rootMargin: '1200px' }).observe(ep); else need();
    document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="stampFx"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 4.6"/><feComposite in="SourceGraphic" operator="in"/></filter></svg>');
    const text = $('#etsyText'), q = $('#etsyQuote'), custom = $('.etsy-custom'), mine = ['#2425ff', '#8e8fff', '#16a34a'];
    const paint = c => ['--c1', '--c2', '--c3'].forEach((v, i) => c ? ep.style.setProperty(v, c[i]) : ep.style.removeProperty(v));
    const pop = () => { ep.classList.add('pop'); setTimeout(() => ep.classList.remove('pop'), 180); };
    $$('.ety').forEach(b => b.addEventListener('click', () => { $$('.ety').forEach(x => x.classList.toggle('on', x === b)); ep.className = 'ep s-' + b.dataset.sty; pop(); }));
    q.addEventListener('input', () => { text.textContent = q.value || q.placeholder; });
    $('#etsyColors').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#etsyColors button').forEach(x => x.classList.toggle('on', x === b)); const m = b.dataset.cm; custom.hidden = m !== '2'; paint(m === '0' ? null : m === '1' ? mine : $$('input', custom).map(i => i.value)); pop(); });
    custom.addEventListener('input', () => paint($$('input', custom).map(i => i.value)));
  }

  /* ---------- Print size artboard ---------- */
  const press = $('#press');
  if (press) {
    const art = $('.art', press), pick = (id, fn) => $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$(id + ' button').forEach(x => x.classList.toggle('on', x === b)); fn(b); });
    const bg = $('#pBg'); bg.checked = false; bg.addEventListener('change', () => art.classList.toggle('on-bg', !bg.checked));
    pick('#pUp', b => { const k = parseInt(b.textContent, 10); $('#pSrc').textContent = `${Math.round(4500 / k)}×${Math.round(5400 / k)}`; art.classList.remove('soft', 'mid'); if (calm) return; art.classList.add(k === 8 ? 'soft' : 'mid'); setTimeout(() => art.classList.remove('soft', 'mid'), 450); });
    pick('#pFx', b => { art.classList.toggle('half', b.dataset.fx === 'half'); $('#pressArt').style.filter = b.dataset.fx === 'vint' ? 'url(#stampFx)' : ''; });
    const mar = $('#pMar'), set = () => { art.style.setProperty('--m', (mar.value * 2 / 4500 * 100) + '%'); $('#pMarV').textContent = mar.value + ' px'; }; mar.addEventListener('input', set); set();
    if (!calm && 'IntersectionObserver' in window) new IntersectionObserver((en, io) => en.forEach(e => { if (e.isIntersecting) { io.disconnect(); setTimeout(() => { if (!bg.checked) bg.click(); }, 1100); } }), { threshold: .5 }).observe(press);
  }

  /* ---------- Mouse ---------- */
  if (!mouse) return;
  const place = (el, e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--mx', e.clientX - r.left + 'px'); el.style.setProperty('--my', e.clientY - r.top + 'px'); return r; };
  const hero = $('.hero'), floats = $$('.hf');
  hero.addEventListener('pointermove', e => { const r = place(hero, e); hero.classList.add('lit'); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; floats.forEach(f => { f.style.setProperty('--fx', -x * f.dataset.depth * 1.6 + 'px'); f.style.setProperty('--fy', -y * f.dataset.depth * 1.6 + 'px'); }); });
  hero.addEventListener('pointerleave', () => { hero.classList.remove('lit'); floats.forEach(f => { f.style.removeProperty('--fx'); f.style.removeProperty('--fy'); }); });
  $$('.mode, .spec, .press, .cap-in, .cap-out, .demo').forEach(el => { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; el.classList.add('glow'); el.addEventListener('pointermove', e => place(el, e)); });
  const tilt = (el, k) => { el.classList.add('tilt'); el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.setProperty('--ry', x * k + 'deg'); el.style.setProperty('--rx', -y * k + 'deg'); el.style.setProperty('--tx', x * k + 'px'); el.style.setProperty('--ty', y * k + 'px'); }); el.addEventListener('pointerleave', () => ['--rx', '--ry', '--tx', '--ty'].forEach(v => el.style.removeProperty(v))); };
  $$('.vary-grid img, .vary-base img, .fuse img, .d2d-pair img').forEach(i => { i.style.transition = 'transform .25s var(--ease)'; tilt(i, 14); });
  const shirt = $('#shirtStage'); if (shirt) tilt(shirt, 10); if (ep) tilt(ep, 6);
  $$('.btn-primary, .wa-float').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .14}px ${(e.clientY - r.top - r.height / 2) * .22}px`; }); b.addEventListener('pointerleave', () => { b.style.translate = ''; }); });
})();
