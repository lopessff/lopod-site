/* WhatsApp button: one liquid shape that leans to the mouse and turns into a shirt being printed */
(() => {
  const a = document.querySelector('.wa-float'); if (!a || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const AR = document.documentElement.lang === 'ar', fine = matchMedia('(hover: hover) and (pointer: fine)').matches, TAU = Math.PI * 2, N = 96, R = 29;
  const SAY = AR ? ['عندك سؤال؟ راسلنا 👋', 'أي خطة تناسبك؟ اسألنا', 'تيشيرتك القادم يبدأ من هنا 👕'] : ['Got a question? Message us 👋', 'Not sure which plan fits? Ask us', 'Your next shirt starts here 👕'];
  const INK = ['not-in-the-mood', 'cruise-squad', 'tennis-grandpa', 'wife-mom-tennis'];
  a.classList.add('wa-live'); a.removeAttribute('title');
  a.insertAdjacentHTML('afterbegin', '<svg class="wa-ink" viewBox="-71 -71 142 142" aria-hidden="true"><path class="wa-drop"/></svg>');
  a.insertAdjacentHTML('beforeend', '<span class="wa-print" aria-hidden="true"><img alt=""></span><span class="wa-laser" aria-hidden="true"></span><span class="wa-say" aria-hidden="true"></span>');
  const path = a.querySelector('.wa-drop'), img = a.querySelector('.wa-print img'), say = a.querySelector('.wa-say');

  // Shirt outline as a distance from the centre for each angle, so it can melt into the circle
  const S = [[-13, -33], [-7, -27], [0, -25], [7, -27], [13, -33], [24, -29], [42, -11], [31, 1], [24, -5], [24, 35], [-24, 35], [-24, -5], [-31, 1], [-42, -11], [-24, -29]];
  const shirt = Array.from({ length: N }, (_, i) => { const t = i / N * TAU, dx = Math.cos(t), dy = Math.sin(t); let best = 0; S.forEach((p, k) => { const q = S[(k + 1) % S.length], ex = q[0] - p[0], ey = q[1] - p[1], det = dx * ey - dy * ex; if (Math.abs(det) < 1e-6) return; const r = (p[0] * ey - p[1] * ex) / det, u = (p[0] * dy - p[1] * dx) / det; if (r > 0 && u >= 0 && u <= 1) best = Math.max(best, r); }); return best || R; });

  let m = 0, mv = 0, goal = 0, pull = 0, pv = 0, pullGoal = 0, ang = 0, bump = 0, raf = 0, last = 0;
  const draw = now => {
    const dt = Math.min(2, (now - last) / 16.7 || 1); last = now;
    mv += (goal - m) * .055 * dt; mv *= Math.pow(.80, dt); m += mv * dt; // springs, so it wobbles like liquid
    pv += (pullGoal - pull) * .09 * dt; pv *= Math.pow(.78, dt); pull += pv * dt; bump *= Math.pow(.94, dt);
    let d = ''; for (let i = 0; i < N; i++) {
      const t = i / N * TAU; let c = Math.cos(t - ang), r = R + (shirt[i] - R) * m;
      r += pull * Math.pow(Math.max(0, c), 7) - pull * .10 * (1 - Math.max(0, c));
      r += (Math.sin(t * 3 + now / 420) * .8 + Math.sin(t * 5 - now / 310) * .45) * (1 - Math.min(1, m)) + Math.sin(t * 6 + now / 45) * bump;
      d += (i ? 'L' : 'M') + (Math.cos(t) * r).toFixed(2) + ' ' + (Math.sin(t) * r).toFixed(2);
    }
    path.setAttribute('d', d + 'Z'); raf = document.hidden ? 0 : requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw); document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) raf = requestAnimationFrame(draw); });

  if (fine) addEventListener('pointermove', e => { const r = a.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y); if (d < 260 && d > 30) { ang = Math.atan2(y, x); pullGoal = Math.min(30, (1 - d / 260) * 40) * (goal ? .3 : 1); } else pullGoal = 0; }, { passive: true });
  document.addEventListener('pointerleave', () => { pullGoal = 0; });

  /* The show: melt into a shirt, print a design, speak, melt back */
  let turn = 0, busy = false, timer = 0; const wait = ms => new Promise(r => setTimeout(r, ms));
  const show = async () => {
    if (busy) return; busy = true; clearTimeout(timer);
    img.src = src(INK[turn % INK.length]); await (img.decode ? img.decode().catch(() => {}) : 0);
    bump = 2.2; goal = 1; a.classList.add('shirt'); await wait(650); a.classList.add('print');
    if (turn < 4) { say.innerHTML = '<u><i></i><i></i><i></i></u>'; say.classList.add('on'); await wait(1100); say.textContent = SAY[turn % SAY.length]; } else await wait(1100);
    await wait(2600); a.classList.remove('print'); await wait(180); bump = 2.6; goal = 0; a.classList.remove('shirt'); await wait(900); say.classList.remove('on');
    turn++; busy = false; timer = setTimeout(next, turn < 4 ? 9000 : 25000);
  };
  const next = () => document.hidden ? (timer = setTimeout(next, 4000)) : show();
  timer = setTimeout(next, 3500);
  a.addEventListener('pointerenter', () => { if (fine) { bump = Math.max(bump, 1.6); show(); } });
  a.addEventListener('click', () => { bump = 4; for (let i = 0; i < 9; i++) { const s = document.createElement('span'), t = i / 9 * TAU; s.className = 'wa-splash'; s.style.setProperty('--x', Math.cos(t) * 74 + 'px'); s.style.setProperty('--y', Math.sin(t) * 74 + 'px'); a.append(s); setTimeout(() => s.remove(), 850); } });
})();
