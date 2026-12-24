/* Order window: the order prints on a ticket while the visitor fills it in.
   Nothing is stored or sent from here: the text only goes into the WhatsApp / Instagram message the visitor sends. */
(() => {
  const modal = document.getElementById('orderModal'); if (!modal) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches, $ = (s, r = modal) => r.querySelector(s);
  const X = AR ? { band: 'طلب خطة', sub: { wa: 'رسالتك مكتوبة مسبقًا', ig: 'تُنسخ الرسالة لتلصقها' }, ready: 'جاهز', print: 'جارٍ الطباعة…', send: 'جارٍ الإرسال…', mail: 'البريد', dev: 'الرخصة', pc: 'جهاز واحد · يُربط تلقائيًا عند التفعيل', note: 'طلب فقط، وليس إيصال دفع', copied: 'تم النسخ', month: 'شهري', year: 'سنوي', pm: 'شهريًا · ترخيص 30 يومًا', py: 'سنويًا · ترخيص 365 يومًا', save: n => `توفّر ${n}$ في السنة`,
    name: 'الاسم واللقب', nm: 'الاسم', line: 'اسمي: ', email: 'بريدك الإلكتروني', see: 'شاهد الرسالة التي ستُرسل', bye: { wa: 'رسالتك جاهزة في واتساب. اضغط إرسال هناك.', ig: 'رسالتك منسوخة. الصقها في إنستغرام.' } }
    : { band: 'PLAN REQUEST', sub: { wa: 'Message already written', ig: 'We copy it, you paste it' }, ready: 'READY', print: 'PRINTING…', send: 'SENDING…', mail: 'EMAIL', dev: 'LICENCE', pc: '1 computer, linked on activation', note: 'Request only, not a payment receipt', copied: 'COPIED', month: 'Monthly', year: 'Annual', pm: 'per month · 30-day licence', py: 'per year · 365-day licence', save: n => `You save $${n} a year`,
      name: 'First and last name', nm: 'NAME', line: 'My name: ', email: 'Your email', see: 'See the message you will send', bye: { wa: 'Your message is waiting in WhatsApp. Press send there.', ig: 'Your message is copied. Paste it in Instagram.' } };
  const PERKS = AR ? { Starter: ['50 تصميمًا بالذكاء الاصطناعي يوميًا', 'حتى 3 حسابات Gemini', 'SEO لـ TeePublic'], Standard: ['120 تصميمًا بالذكاء الاصطناعي يوميًا', 'حتى 6 حسابات Gemini', 'الرفع التلقائي إلى TeePublic'], Premium: ['تصاميم بلا حدود', 'حتى 10 حسابات Gemini', 'أولوية في التحديثات'] }
    : { Starter: ['50 AI designs a day', 'Up to 3 Gemini accounts', 'TeePublic SEO'], Standard: ['120 AI designs a day', 'Up to 6 Gemini accounts', 'TeePublic auto uploader'], Premium: ['Unlimited AI designs', 'Up to 10 Gemini accounts', 'Priority updates'] };
  const price = {}; document.querySelectorAll('#pricing [data-m]').forEach(c => { const b = c.querySelector('[data-plan]'); if (b) price[b.dataset.plan] = { m: c.dataset.m, y: c.dataset.y }; });
  const money = n => AR ? `${n}$` : `$${n}`;
  let plan = 'Standard', annual = false, timers = []; const later = (ms, f) => timers.push(setTimeout(f, calm ? 0 : ms));

  /* ---------- Build ---------- */
  const card = $('.modal-card'), lead = $('.contact-lead'), title = $('#orderTitle'), msg = $('#orderMsg'), acts = $('.modal-actions'), x = $('.modal-x'), wa = $('#sendWhatsapp'), ig = $('#sendInstagram');
  const st = document.createElement('div'); st.className = 'od-stage'; st.setAttribute('aria-hidden', 'true');
  st.innerHTML = `<div class="od-machine"><img src="${BASE}assets/brand/lopod-wordmark-dark.png" alt=""><span class="od-lcd"></span></div>
    <div class="od-feed"><div class="od-roll"><div class="od-tk"><span class="od-band">${X.band}</span><div class="od-name"></div><div class="od-price"><b></b><span></span></div><ul class="od-perks"></ul>
      <div class="od-row"><span>${X.nm}</span><b data-t="name"></b></div><div class="od-row"><span>${X.mail}</span><b data-t="mail"></b></div><div class="od-row"><span>${X.dev}</span><b class="od-pc">${X.pc}</b></div><div class="od-bars"></div><div class="od-note">${X.note}</div><span class="od-stamp">${X.copied}</span></div></div></div>
    <svg class="od-plane" viewBox="0 0 120 120"><path d="M8 62 112 12 66 74Z"/><path d="M8 62 112 12 46 72Z"/><path d="M46 72 112 12 54 104Z"/></svg><p class="od-bye"></p>`;
  const form = document.createElement('div'); form.className = 'od-form';
  const top = document.createElement('div'); top.append(title); form.append(top, lead);
  form.insertAdjacentHTML('beforeend', `<div class="od-plans">${Object.keys(price).map(p => `<button type="button" data-p="${p}">${p}<small></small></button>`).join('')}</div>
    <div class="od-bill"><div class="seg2"><button type="button" data-b="m">${X.month}</button><button type="button" data-b="y">${X.year}</button></div><span class="od-save"></span></div>
    <div class="f"><label for="odName">${X.name}</label><input id="odName" autocomplete="name" dir="auto" maxlength="60"><span class="od-ok" aria-hidden="true">✓</span></div>
    <div class="f"><label for="odMail">${X.email}</label><input id="odMail" type="email" autocomplete="email" dir="ltr" maxlength="80"><span class="od-ok" aria-hidden="true">✓</span></div>
    <details><summary>${X.see}</summary></details>`);
  $('details', form).append(msg); form.append(acts); card.textContent = ''; card.classList.add('od');
  const IC = { wa: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 20.8l1.3-4.6A8.9 8.9 0 1 1 8 19.6z"/><path d="M9 8.2c-.7.5-1 1.300-.8 2.200.6 2.700 2.700 4.800 5.400 5.400.9.2 1.700-.1 2.200-.8l.3-.6-2-1.300-.9.8c-1-.5-1.900-1.400-2.400-2.400l.8-.9-1.300-2.700z" fill="currentColor" stroke="none"/></svg>', ig: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="16.900" cy="7.100" r="1.100" fill="currentColor" stroke="none"/></svg>' };
  [[wa, 'wa'], [ig, 'ig']].forEach(([a, k]) => { if (!a) return; const n = a.textContent.trim(); a.className = 'od-go ' + k; a.innerHTML = `<span class="od-ic">${IC[k]}</span><span class="od-tx"><b>${n}</b><small>${X.sub[k]}</small></span><svg class="od-ar" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`; }); card.append(st, form, x); msg.setAttribute('aria-label', X.see);
  const who = $('#odName'), mail = $('#odMail'), tk = $('.od-tk'), lcd = $('.od-lcd');

  /* ---------- Ticket ---------- */
  const type = (el, text, empty) => { const old = el.dataset.v || ''; if (old === text && el.childNodes.length) return; let same = 0; while (same < text.length && text[same] === old[same]) same++; el.textContent = ''; (/^[\x20-\x7E\u00C0-\u024F]*$/.test(text) ? [...text] : [text]).forEach((c, i) => { const s = document.createElement('i'); s.textContent = c; if (i >= same) s.className = 'new'; el.append(s); }); if (!text) el.textContent = empty; el.style.opacity = text ? 1 : .4; el.dataset.v = text; };
  const bars = seed => { let h = 7; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0; const b = $('.od-bars'); while (b.children.length < 57) b.append(document.createElement('i')); [...b.children].forEach(i => { h = (h * 1103515245 + 12345) >>> 0; i.style.width = 1 + (h >>> 16) % 4 * 1.9 + 'px'; }); b.style.justifyContent = 'space-between'; };
  const sync = () => {
    const p = price[plan], n = annual ? p.y : p.m, em = mail.value.trim(), nm = who.value.trim().replace(/\s+/g, ' ');
    title.textContent = `LOPOD ${plan} — ${money(n)} / ${annual ? T.year : T.month}`;
    // same wording as before, with the visitor's details filled in
    const lines = T.msg(plan, n, annual).split('\n'); lines[2] = lines[2].trimEnd() + ' ' + em; lines.splice(2, 0, X.line + nm);
    msg.value = lines.join('\n'); wa.href = waLink(msg.value);
    type($('[data-t=name]'), nm, '…'); type($('[data-t=mail]'), em, '…'); bars(plan + annual + nm + em);
    who.closest('.f').classList.toggle('good', /\S{2,}\s+\S{2,}/.test(nm)); mail.closest('.f').classList.toggle('good', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em));
  };
  const face = () => {
    const p = price[plan]; st.classList.remove('p-starter', 'p-standard', 'p-premium'); st.classList.add('p-' + plan.toLowerCase());
    $('.od-name').textContent = plan; $('.od-price b').textContent = money(annual ? p.y : p.m); $('.od-price span').textContent = annual ? X.py : X.pm; $('.od-perks').replaceChildren(...PERKS[plan].map(t => { const l = document.createElement('li'); l.textContent = t; return l; }));
  };
  const controls = () => {
    form.querySelectorAll('[data-p]').forEach(b => { const on = b.dataset.p === plan; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('small', b).textContent = money(annual ? price[b.dataset.p].y : price[b.dataset.p].m); });
    form.querySelectorAll('[data-b]').forEach(b => { const on = (b.dataset.b === 'y') === annual; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $('.od-save').textContent = annual ? X.save(Math.round(price[plan].m * 12 - price[plan].y)) : '';
  };
  const print = swap => {
    timers.forEach(clearTimeout); timers = []; st.classList.remove('go', 'back', 'fly', 'sent'); void st.offsetWidth; controls(); sync();
    const out = () => { face(); st.classList.remove('back'); void st.offsetWidth; st.classList.add('go'); lcd.textContent = X.print; later(1550, () => { st.classList.remove('go'); lcd.textContent = X.ready; }); };
    if (swap && !calm) { st.classList.add('back'); lcd.textContent = X.print; later(380, out); } else out();
  };
  form.addEventListener('click', e => { const p = e.target.closest('[data-p]'), b = e.target.closest('[data-b]'); if (p && p.dataset.p !== plan) { plan = p.dataset.p; print(true); } if (b && (b.dataset.b === 'y') !== annual) { annual = b.dataset.b === 'y'; print(true); } });
  form.addEventListener('input', sync);
  modal.addEventListener('lopod-order', e => {
    if (!price[e.detail.plan]) return; plan = e.detail.plan; annual = !!e.detail.annual;
    if (!mail.value) { try { mail.value = (JSON.parse(localStorage.getItem('lopod-user') || 'null') || {}).user?.email || ''; } catch (err) { /* private mode */ } }
    print(false); if (fine) setTimeout(() => (!who.value ? who : !mail.value ? mail : wa).focus({ preventScroll: true }), 90);
  });

  /* ---------- Send: tear, fold, fly ---------- */
  const fly = (kind, colour) => { timers.forEach(clearTimeout); timers = []; st.style.setProperty('--pc', colour); $('.od-bye').textContent = X.bye[kind]; st.classList.remove('go', 'back', 'fly', 'sent'); void st.offsetWidth; st.classList.add('fly'); lcd.textContent = X.send; later(1500, () => { st.classList.add('sent'); lcd.textContent = X.ready; }); later(6500, () => modal.classList.contains('open') && print(false)); };
  [[wa, 'wa', '#22c55e'], [ig, 'ig', '#e1306c']].forEach(([a, kind, colour]) => a && a.addEventListener('click', e => {
    fly(kind, colour); if (!fine || calm || e.ctrlKey || e.metaKey || e.shiftKey) return; // phones open the app straight away
    e.preventDefault(); const url = a.href; setTimeout(() => { const w = window.open(url, '_blank'); if (w) w.opener = null; else location.href = url; }, 900);
  }));
  $('#copyMsg').addEventListener('click', () => { const s = $('.od-stamp'); s.classList.remove('on'); tk.classList.remove('thud'); void s.offsetWidth; s.classList.add('on'); tk.classList.add('thud'); });
  if (fine) [wa, ig].forEach(a => a && a.addEventListener('pointermove', e => { const r = a.getBoundingClientRect(); a.style.setProperty('--gx', e.clientX - r.left + 'px'); a.style.setProperty('--gy', e.clientY - r.top + 'px'); }, { passive: true }));
  if (fine && !calm) card.addEventListener('pointermove', e => { const r = st.getBoundingClientRect(), a = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)), b = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)); st.style.setProperty('--ry', a * 9 + 'deg'); st.style.setProperty('--rx', -b * 5 + 'deg'); st.style.setProperty('--sx', 50 - a * 50 + '%'); }, { passive: true });
})();
