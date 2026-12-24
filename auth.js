/* Account window: the shirt prints your name, turns away for your password, and gets boxed when you are in.
   Everything here is drawing only. Nothing typed is stored or sent from this file. */
(() => {
  const wrap = document.getElementById('authModal'); if (!wrap) return;
  const AR = document.documentElement.lang === 'ar', calm = matchMedia('(prefers-reduced-motion: reduce)').matches, card = wrap.querySelector('.auth-card'), id = i => document.getElementById(i);
  const T = AR ? { ghost: 'YOUR NAME', by: 'من تصميم', back: 'مرحبًا بعودتك', code: 'رمزك', low: 'طباعة عند الطلب', tip: 'اكتب اسمك وشاهده يُطبع مباشرة', dice: 'شكل آخر', shy: 'لا أنظر إلى كلمة مرورك', lv: ['', 'ضعيفة', 'مقبولة', 'جيدة', 'قوية جدًا'], short: 'أكمل حتى 8 أحرف', tag: 'بريد صحيح', hi: 'أهلًا %، حسابك جاهز', hi0: 'حسابك جاهز' }
    : { ghost: 'YOUR NAME', by: 'Designed by', back: 'Welcome back', code: 'Your code', low: 'Print on demand', tip: 'Type your name and watch it print', dice: 'Another style', shy: 'I’m not looking at your password', lv: ['', 'Weak', 'Okay', 'Good', 'Very strong'], short: 'Keep going to 8 characters', tag: 'Email looks good', hi: 'Welcome, %. You’re in.', hi0: 'You’re in.' };
  const LOOK = [['retro', 'black'], ['groovy', 'brown'], ['bold', 'navy'], ['west', 'asphalt']]; let look = 0;

  const form = document.createElement('div'); form.className = 'au-form'; const x = card.querySelector('.modal-x');
  [...card.childNodes].forEach(n => n !== x && form.append(n));
  const st = document.createElement('div'); st.className = 'au-stage'; st.setAttribute('aria-hidden', 'true');
  st.innerHTML = `<div class="au-swing"><div class="au-shirt">
      <div class="au-face a"><img alt="" width="720" height="720"><div class="au-print"><small class="au-top"></small><div class="au-name"></div><small class="au-low">${T.low}</small></div><div class="au-tag"><em>✓</em>${T.tag}</div></div>
      <div class="au-face b"><img alt="" width="720" height="720"><svg viewBox="0 0 720 720"><path class="neck" d="M286 34Q352 52 434 32L446 74Q436 122 352 126Q276 122 262 74Z"/><path d="M266 40Q352 74 456 38" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="2.500"/></svg><div class="au-print au-back"><span class="au-eyes">🙈</span><b>${T.shy}</b><div class="au-ink"><i></i><i></i><i></i><i></i></div><span class="au-lv"></span></div></div>
    </div></div><div class="au-scan"></div><div class="bx-wrap"><div class="bx"><i class="bx-floor"></i><img class="bx-shirt" alt="">
      ${['f', 'r', 'b', 'l'].map(k => `<div class="bx-s ${k}"><div class="bx-w">${k === 'f' ? `<div class="bx-label"><img src="${BASE}assets/brand/lopod-wordmark-light.png" alt=""><b></b><span></span><em>✓</em></div>` : ''}</div><div class="bx-flap"></div></div>`).join('')}<i class="bx-tape"></i></div></div><p class="bx-hi"></p>
    <div class="au-foot"><span>${T.tip}</span><button type="button" class="au-dice" tabindex="-1">🎲<span> ${T.dice}</span></button></div>`;
  card.classList.add('au'); card.append(st, form); card.append(x);
  const shirt = st.querySelector('.au-shirt'), name = st.querySelector('.au-name'), top = st.querySelector('.au-top'), tag = st.querySelector('.au-tag'), print = st.querySelector('.au-print'), pass = id('aPass');

  /* ---------- Print ---------- */
  let shown = '';
  const fit = () => { const w = print.clientWidth, h = print.clientHeight; if (!w) return; name.style.fontSize = '60px'; const r = name.scrollWidth > name.clientWidth ? name.scrollWidth : Math.max(...[...name.children].map(d => [...d.children].reduce((a, s) => a + s.offsetWidth, 0)), 1); name.style.fontSize = Math.max(13, Math.min(60 * (w - 6) / r, 60 * (h * .74) / name.offsetHeight, 92)) + 'px'; };
  const put = text => {
    const t = text || T.ghost, ghost = !text; if (t === shown && name.classList.contains('ghost') === ghost) return;
    let same = 0; if (!ghost && !name.classList.contains('ghost')) while (same < t.length && t[same] === shown[same]) same++;
    const latin = /^[\x20-\x7E]*$/.test(t), lines = latin ? t.split(/[\s._-]+/).filter(Boolean).slice(0, 3) : [t]; let k = 0; name.textContent = '';
    lines.forEach(l => { k = t.indexOf(l, k); const d = document.createElement('div'); (latin ? [...l] : [l]).forEach((c, i) => { const s = document.createElement('span'); s.textContent = c; if (!ghost && k + i >= same) s.className = 'new'; d.append(s); }); name.append(d); k += l.length; });
    name.classList.toggle('ghost', ghost); shown = t; fit();
  };
  const dress = () => { const [t, c] = LOOK[look]; print.className = 'au-print t-' + t; st.querySelectorAll('.au-face > img').forEach(i => { i.src = `${BASE}assets/shirts/${c}.webp`; }); st.querySelector('.neck').style.fill = { black: '#131414', brown: '#3a2820', navy: '#171d30', asphalt: '#3b3e44' }[c]; fit(); };
  const zap = () => { st.classList.remove('zap'); void st.offsetWidth; st.classList.add('zap'); };
  st.querySelector('.au-dice').addEventListener('click', () => { look = (look + 1) % LOOK.length; dress(); zap(); });

  /* ---------- What the fields do to the shirt ---------- */
  const mail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const level = v => { if (!v) return 0; if (v.length < 8) return 1; let n = 1; if (v.length >= 12) n++; if (/[a-z]/.test(v) && /[A-Z]/.test(v)) n++; if (/\d/.test(v) && /[^\w\s]/.test(v)) n++; else if (/\d/.test(v) || /[^\w\s]/.test(v)) n += .5; return Math.min(4, Math.max(2, Math.floor(n))); };
  const mark = (el, ok) => { const f = el.closest('.f'); f && f.classList.toggle('good', ok); };
  const turn = () => shirt.classList.toggle('back', document.activeElement === pass && pass.type === 'password' && !st.classList.contains('done'));
  const sync = () => {
    const m = wrap.dataset.mode, user = id('aUser').value.trim(), em = id('aEmail').value, login = id('aLogin').value.trim(), v = pass.value, code = (m === 'verify' ? id('aVCode') : id('aCode')).value.trim();
    top.textContent = m === 'signin' ? T.back : m === 'verify' || m === 'reset' ? T.code : T.by;
    put(m === 'verify' || m === 'reset' ? code || '000000' : m === 'signin' ? login.split('@')[0].slice(0, 24) : m === 'forgot' ? em.split('@')[0].slice(0, 24) : user);
    if ((m === 'verify' || m === 'reset') && !code) name.classList.add('ghost');
    st.querySelector('.au-foot > span').textContent = m === 'signup' ? T.tip : '';
    tag.classList.toggle('on', (m === 'signup' || m === 'forgot') && mail(em)); mark(id('aEmail'), mail(em)); mark(id('aUser'), /^[\w.-]{3,24}$/.test(user));
    const n = level(v), bars = st.querySelectorAll('.au-ink i'); bars.forEach((b, i) => { b.classList.toggle('on', i < n); b.style.setProperty('--ink', ['#ff5a4e', '#ff5a4e', '#ffb02e', '#4ade80', '#22d38a'][n]); });
    st.querySelector('.au-lv').textContent = m === 'signin' ? '' : v && v.length < 8 ? T.short : T.lv[n]; st.querySelector('.au-ink').style.visibility = m === 'signin' ? 'hidden' : ''; st.querySelector('.au-eyes').textContent = n >= 4 && m !== 'signin' ? '🔒' : '🙈';
  };
  form.querySelectorAll('.f').forEach(f => { if (f.querySelector('#aUser, #aEmail')) { const s = document.createElement('span'); s.className = 'au-ok'; s.setAttribute('aria-hidden', 'true'); s.textContent = '✓'; f.append(s); } });
  form.addEventListener('input', sync); form.addEventListener('focusin', turn); form.addEventListener('focusout', () => setTimeout(turn, 30));
  const eye = id('aEye'); eye.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.600-6.500 10-6.500S22 12 22 12s-3.600 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="shut" d="M4 4l16 16"/></svg>'; eye.classList.add('hide'); eye.setAttribute('aria-label', AR ? 'إظهار كلمة المرور' : 'Show password');
  eye.addEventListener('pointerdown', e => e.preventDefault()); eye.addEventListener('click', () => { eye.classList.toggle('hide', pass.type === 'password'); turn(); });

  let ready = false;
  wrap.addEventListener('lopod-mode', () => {
    if (!ready) { ready = true; const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Anton&family=Rye&family=Shrikhand&display=swap'; document.head.append(f); dress(); document.fonts && document.fonts.addEventListener && document.fonts.addEventListener('loadingdone', fit); }
    st.classList.remove('busy', 'done', 'bad'); setTimeout(() => { sync(); fit(); zap(); }, 40);
  });
  wrap.addEventListener('lopod-auth', e => {
    const s = e.detail.state; st.classList.remove('busy', 'bad'); if (s === 'idle') return;
    if (s === 'bad') void st.offsetWidth; if (s === 'done') {
      const n = e.detail.name; shirt.classList.remove('back'); if (n) { top.textContent = T.by; put(n); }
      st.querySelector('.bx-label b').textContent = n || 'LOPOD'; st.querySelector('.bx-shirt').src = st.querySelector('.au-face.a > img').src; st.querySelector('.bx-hi').textContent = n ? T.hi.replace('%', n) : T.hi0;
    }
    st.classList.add(s); if (s === 'done' && !calm) e.detail.wait = 4300;
  });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !calm) card.addEventListener('pointermove', e => { const r = st.getBoundingClientRect(), a = (e.clientX - r.left) / r.width - .5, b = (e.clientY - r.top) / r.height - .5; st.style.setProperty('--ry', Math.max(-1, Math.min(1, a)) * 22 + 'deg'); st.style.setProperty('--rx', Math.max(-1, Math.min(1, -b)) * 14 + 'deg'); st.style.setProperty('--mx', e.clientX - r.left + 'px'); st.style.setProperty('--my', e.clientY - r.top + 'px'); }, { passive: true });
  addEventListener('resize', () => wrap.classList.contains('open') && fit());
})();
