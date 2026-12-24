/* ==========================================================
   LOPOD landing — script
   Edit CONFIG below before publishing.
   ========================================================== */
const CONFIG = {
  // Account server (sign-up, sign-in, password reset, download). The download link itself is set on the server (DOWNLOAD_URL).
  apiBase: 'https://lopod-admin.onrender.com',
  // Contact — TODO: fill with your real accounts before publishing
  // Your WhatsApp link, e.g. https://wa.me/213XXXXXXXXX  (TODO)
  whatsappUrl: 'https://wa.me/213781211430',
  // Instagram username (DM link). Change if your handle changes.
  instagramHandle: 'lopes.blk'
};

/* ---------- Language ---------- */
const AR = document.documentElement.lang === 'ar';
const BASE = AR ? '../' : '';
const T = AR ? {
  account: 'الحساب', faster: '× أسرع', min: 'د', sec: 'ث', copied: 'تم النسخ ✓',
  design: 'تصميم تيشيرت', onShirt: 'على تيشيرت', month: 'شهريًا',
  year: 'سنويًا',
  msg: (plan, price, annual) => `مرحبًا LOPOD 👋\nأريد خطة ${plan} (${price}$ ${annual ? 'سنويًا، ترخيص 365 يومًا' : 'شهريًا، ترخيص 30 يومًا'}).\nبريدي الإلكتروني: `
} : {
  account: 'Account', faster: '× faster', min: 'min', sec: 's', copied: 'Copied ✓',
  design: 't-shirt design', onShirt: 'on a t-shirt', month: 'month',
  year: 'year',
  msg: (plan, price, annual) => `Hello LOPOD 👋\nI want the ${plan} plan — ${annual ? `annual ($${price}/year, 365-day licence)` : `monthly ($${price}/month, 30-day licence)`}.\nMy email: `
};

/* ---------- Designs (from LOPOD sellers) ---------- */
const DESIGNS = [
  ['kayak-fishing', 'dark', 'I like kayak fishing and maybe 3 people'],
  ['be-kind', 'full', 'In a world where you can be anything, be kind'],
  ['cats-books', 'dark', 'I pet cats, I read books and I know things'],
  ['wife-mom-tennis', 'dark', 'Wife. Mom. Tennis. Legend.'],
  ['black-cat-no', 'full', 'Black cat saying no'],
  ['not-in-the-mood', 'dark', 'Not in the mood'],
  ['genx-turned-out-fine', 'dark', 'Gen X — we drank from the hose and we turned out fine'],
  ['traps-at-dawn', 'full', 'I set the traps at dawn'],
  ['cruise-squad', 'dark', 'Cruise squad 2026'],
  ['tennis-grandpa', 'dark', 'Tennis grandpa'],
  ['walleye-warrior', 'full', 'Walleye in a warrior helmet'],
  ['wild-about-reading', 'light', 'Wild about reading'],
  ['stroke-weird-things', 'dark', 'Stroke — I do weird things'],
  ['admin-assistant', 'full', 'Admin assistant'],
  ['recycled-teenager', 'dark', 'Recycled teenager'],
  ['its-science-bruh', 'full', 'It\'s science: BrUH'],
  ['i-have-potential', 'dark', 'I have potential'],
  ['court-reporter', 'full', 'Best. Court reporter. Ever.'],
  ['genx-no-evidence', 'dark', 'Gen X — lots of memories, no evidence']
];
const designMeta = Object.fromEntries(DESIGNS.map(d => [d[0], d]));
const src = n => `${BASE}assets/designs/${n}.webp`;

function tileHTML(n, extra = '', lazy = true) {
  const d = designMeta[n] || [n, 'dark', ''];
  return `<div class="tile ${d[1] === 'dark' ? '' : d[1]} ${extra}"><img src="${src(n)}" alt="${d[2]} — ${T.design}" loading="${lazy ? 'lazy' : 'eager'}" width="320" height="320"></div>`;
}

function fillMarquee(id, list) {
  const el = document.getElementById(id);
  if (!el) return;
  const html = list.map(d => tileHTML(d[0], '', false)).join('');
  el.innerHTML = html + html; // duplicated for a seamless loop
  el.querySelectorAll('.tile:nth-child(n+' + (list.length + 1) + ')').forEach(t => t.setAttribute('aria-hidden', 'true'));
}
const STRIP = DESIGNS.filter(d => d[1] !== 'light'); // light-background designs stay out of the moving strip
fillMarquee('designMarquee', STRIP);
fillMarquee('designMarquee2', [...STRIP].reverse());

document.querySelectorAll('[data-thumbs]').forEach(el => {
  el.innerHTML = el.dataset.thumbs.split(',').map(n => tileHTML(n.trim())).join('');
});

/* ---------- Platforms ---------- */
(() => {
  const el = document.getElementById('platformMarquee');
  const logos = [['merch-by-amazon', 'Merch by Amazon', 46], ['teepublic', 'TeePublic', 30], ['redbubble', 'Redbubble', 32], ['etsy', 'Etsy', 40]];
  const html = logos.map(([f, n, h]) => `<span class="platform-logo"><img src="${BASE}assets/platforms/${f}.png" alt="${n}" style="height:${h}px" loading="eager"></span>`).join('');
  el.innerHTML = html + html + html + html;
  el.querySelectorAll('.platform-logo:nth-child(n+5) img').forEach(i => i.alt = '');
})();

/* ---------- Theme ---------- */
const root = document.documentElement;
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  document.querySelector('meta[name="theme-color"]').setAttribute('content', next === 'dark' ? '#0B0C10' : '#F8FAFC');
  try { localStorage.setItem('lopod-theme', next); } catch (e) {}
});

/* ---------- Nav ---------- */
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

/* ---------- Tab helper ---------- */
function tabs(tabsSel, btnAttr, panelSel, panelAttr) {
  const wrap = document.querySelector(tabsSel);
  if (!wrap) return;
  wrap.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const key = b.dataset[btnAttr];
    wrap.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    document.querySelectorAll(panelSel).forEach(p => {
      const on = p.dataset[panelAttr] === key;
      p.classList.toggle('on', on);
      if (on) p.classList.add('in');
    });
  });
}

// Generate Variations: vary the artwork or the text
(() => {
  const box = document.getElementById('vary');
  if (!box) return;
  const chips = [...document.querySelectorAll('[data-vary]')];
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const on = chip.classList.contains('on') ? chips.find((c) => c !== chip) : chip;
    chips.forEach((c) => {
      c.classList.toggle('on', c === on);
      c.setAttribute('aria-pressed', String(c === on));
      c.querySelector('b').textContent = c === on ? 'ON' : 'OFF';
    });
    box.querySelectorAll('.vary-grid').forEach((g) => { g.hidden = g.dataset.set !== on.dataset.vary; });
  }));
})();

// Style × Niche: switch between real examples
(() => {
  const box = document.getElementById('fuse');
  if (!box) return;
  box.querySelectorAll('.fuse-thumbs button').forEach((btn) => btn.addEventListener('click', () => {
    if (btn.classList.contains('on')) return;
    box.querySelectorAll('.fuse-thumbs button').forEach((b) => b.classList.toggle('on', b === btn));
    box.classList.add('swap');
    setTimeout(() => {
      box.querySelectorAll('img[data-slot]').forEach((img) => { img.src = btn.dataset[img.dataset.slot]; });
      box.classList.remove('swap');
    }, 200);
  }));
})();
tabs('#listTabs', 'l', '.lpanel', 'lpanel');

/* ---------- Before / after slider ---------- */
(() => {
  const box = document.getElementById('compare'); const r = document.getElementById('cmpRange');
  if (!box) return;
  r.addEventListener('input', () => box.style.setProperty('--pos', r.value + '%'));
})();

/* ---------- Shirt preview ---------- */
(() => {
  const photo = document.getElementById('shirtPhoto');
  const art = document.getElementById('shirtArt');
  const lib = document.getElementById('libGrid');
  const picks = ['genx-turned-out-fine', 'kayak-fishing', 'cats-books', 'wife-mom-tennis', 'not-in-the-mood', 'cruise-squad', 'tennis-grandpa', 'wild-about-reading'];
  lib.innerHTML = picks.map((n, i) => `<button class="${designMeta[n][1] === 'light' ? 'light' : ''}${i === 0 ? ' on' : ''}" data-n="${n}" aria-label="${designMeta[n][2]}"><img src="${src(n)}" alt="" loading="lazy"></button>`).join('');
  lib.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    lib.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    art.classList.add('fade');
    setTimeout(() => { art.src = src(b.dataset.n); art.alt = designMeta[b.dataset.n][2] + ' ' + T.onShirt; art.classList.remove('fade'); }, 200);
  });
  document.getElementById('swatches').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    document.querySelectorAll('#swatches button').forEach(x => x.classList.toggle('on', x === b));
    photo.src = `${BASE}assets/shirts/${b.dataset.shirt}.webp`;
  });
})();

/* ---------- Gemini pool ---------- */
(() => {
  const SEC = 16; // illustrative seconds per design per account
  let designs = 50, accounts = 10;
  const bars = document.getElementById('poolBars');
  const fmt = s => { const m = Math.floor(s / 60), r = Math.round(s % 60); return m ? `${m} ${T.min} ${String(r).padStart(2, '0')} ${T.sec}` : `${r} ${T.sec}`; };
  function render() {
    const per = Array.from({ length: accounts }, (_, i) => Math.floor(designs / accounts) + (i < designs % accounts ? 1 : 0));
    const max = Math.max(...per);
    bars.innerHTML = per.map((c, i) => `<div class="bar-row"><span class="acc">${T.account} ${i + 1}</span><div class="track"><div class="fill" data-w="${(c / designs) * 100}"></div></div><span class="cnt">${c}</span></div>`).join('');
    requestAnimationFrame(() => bars.querySelectorAll('.fill').forEach(f => { f.style.width = Math.min(100, +f.dataset.w) + '%'; }));
    const single = designs * SEC, pool = max * SEC;
    document.getElementById('tSingle').textContent = fmt(single);
    document.getElementById('tPool').textContent = fmt(pool);
    document.getElementById('tX').textContent = (single / pool).toFixed(1) + T.faster;
  }
  function seg(id, set) {
    document.getElementById(id).addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      set(+b.dataset.v); render();
    });
  }
  seg('segDesigns', v => designs = v);
  seg('segAccounts', v => accounts = v);
  render();
})();

/* ---------- FAQ ---------- */
const FAQ_EN = [
  ['What is LOPOD?', 'A desktop studio for print-on-demand sellers, available on Windows and macOS (Apple Silicon and Intel). Paste winning product links, turn them into original designs with eight AI tools, make them print-ready at 4500×5400, write SEO for TeePublic and Merch by Amazon, and auto-upload to TeePublic.'],
  ['Which platforms is it for?', 'Merch by Amazon, TeePublic, Redbubble and Etsy — and any POD store that accepts transparent PNGs at 4500×5400, 300 DPI.'],
  ['Do I need screenshots of the designs I want to work from?', 'No. Paste product links (or import a spreadsheet of up to 100) and LOPOD handles the rest automatically.'],
  ['Do I need my own Gemini account?', 'Yes. LOPOD runs on your own Google Gemini accounts, so there are no per-image credits. Link more accounts (up to 3 on Starter, 6 on Standard, 10 on Premium) and batches finish faster.'],
  ['Can I sell what I make?', 'Your outputs are yours. Use the built-in trademark check, and avoid copyrighted characters, brands and quotes — marketplaces remove infringing listings.'],
  ['How does the licence work?', 'Each plan is a licence locked to one PC (HWID): 30 days when you pay monthly, 365 days when you pay yearly (save 20%). Changing computers? Message us and we reset it for you.'],
  ['How do I get the TeePublic Auto Uploader?', 'It comes with Standard and Premium. Once your plan is active, download the LOPOD TeePublic Uploader extension directly from inside the app — no separate setup or download page.'],
  ['How do I get a plan?', 'Choose a plan and message us on WhatsApp using the ready-made message. We’ll get you set up from there.'],
  ['Does it work on Mac?', 'Yes. LOPOD runs on Windows 10 & 11 (64-bit) and on macOS (Apple Silicon and Intel). On the first launch, right-click LOPOD in Applications and choose Open.'],
  ['Windows says “protected your PC” — is it safe?', 'That warning appears for new apps that aren’t code-signed yet. Click “More info” → “Run anyway” to install.']
];
const FAQ_AR = [
  ['ما هو LOPOD؟', 'استوديو سطح مكتب مخصّص لبائعي الطباعة عند الطلب، متوفر على Windows وmacOS (Apple Silicon وIntel). الصق روابط المنتجات الرابحة، وحوّلها إلى تصاميم أصلية بثماني أدوات ذكاء اصطناعي، وجهّزها للطباعة بمقاس 4500×5400، واكتب الـ SEO لـ TeePublic وMerch by Amazon، وارفعها تلقائيًا إلى TeePublic.'],
  ['لأي منصات يصلح؟', 'Merch by Amazon وTeePublic وRedbubble وEtsy، وأي متجر طباعة عند الطلب يقبل ملفات PNG شفافة بمقاس 4500×5400 ودقة 300 DPI.'],
  ['هل أحتاج إلى لقطات شاشة للتصاميم التي أريد العمل عليها؟', 'لا. الصق روابط المنتجات (أو استورد جدولًا يضم حتى 100 رابط) وLOPOD يتكفّل بالباقي تلقائيًا.'],
  ['هل أحتاج إلى حساب Gemini خاص بي؟', 'نعم. يعمل LOPOD بحسابات Google Gemini الخاصة بك، فلا توجد رسوم على كل صورة. اربط حسابات أكثر (حتى 3 في Starter و6 في Standard و10 في Premium) لتنتهي الدفعات أسرع.'],
  ['هل يمكنني بيع ما أصمّمه؟', 'التصاميم الناتجة ملكك. استخدم فحص العلامات التجارية المدمج، وتجنّب الشخصيات والعلامات والعبارات المحمية — فالمنصات تحذف القوائم المخالفة.'],
  ['كيف يعمل الترخيص؟', 'كل خطة ترخيص مرتبط بجهاز واحد (HWID): 30 يومًا عند الدفع الشهري، و365 يومًا عند الدفع السنوي (وفّر 20%). غيّرت حاسوبك؟ راسلنا ونعيد ضبطه لك.'],
  ['كيف أحصل على TeePublic Auto Uploader؟', 'يأتي مع خطتَي Standard وPremium. بمجرد تفعيل خطتك، حمّل إضافة LOPOD TeePublic Uploader مباشرة من داخل التطبيق — دون أي إعداد أو صفحة تحميل منفصلة.'],
  ['كيف أحصل على خطة؟', 'اختر خطتك وراسلنا على واتساب بالرسالة الجاهزة، ونتكفّل بالباقي معك.'],
  ['هل يعمل على Mac؟', 'نعم. يعمل LOPOD على Windows 10 و11 (64-bit) وعلى macOS (Apple Silicon وIntel). عند أول تشغيل، اضغط بالزر الأيمن على LOPOD في مجلد التطبيقات واختر Open.'],
  ['ويندوز يعرض "Windows protected your PC" — هل هو آمن؟', 'يظهر هذا التنبيه للتطبيقات الجديدة غير الموقّعة رقميًا بعد. اضغط "More info" ثم "Run anyway" لإكمال التثبيت.']
];
const FAQ = AR ? FAQ_AR : FAQ_EN;
(() => {
  const el = document.getElementById('faqList');
  el.innerHTML = FAQ.map(([q, a], i) => `
    <div class="faq-item reveal">
      <button class="faq-q" aria-expanded="false" aria-controls="fa${i}">${q}<span class="plus" aria-hidden="true"></span></button>
      <div class="faq-a" id="fa${i}" role="region"><div><p>${a}</p></div></div>
    </div>`).join('');
  el.addEventListener('click', e => {
    const q = e.target.closest('.faq-q'); if (!q) return;
    const item = q.parentElement; const open = item.classList.toggle('open');
    q.setAttribute('aria-expanded', open);
  });
})();

/* ---------- Download + contact links ---------- */
const waLink = text => CONFIG.whatsappUrl + (text ? (CONFIG.whatsappUrl.includes('?') ? '&' : '?') + 'text=' + encodeURIComponent(text) : '');
document.querySelectorAll('[data-link="whatsapp"]').forEach(a => a.href = waLink());

/* ---------- Toast ---------- */
const toastEl = document.getElementById('toast');
let toastT;
function toast(msg, ms) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), ms || 1800); }
async function copy(text) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (_) {} t.remove(); }
  toast(T.copied);
}

/* ---------- Order modal ---------- */
(() => {
  const modal = document.getElementById('orderModal');
  const msg = document.getElementById('orderMsg');
  let lastFocus = null;
  function open(plan, price, annual) {
    lastFocus = document.activeElement;
    document.getElementById('orderTitle').textContent = AR ? `LOPOD ${plan} — ${price}$ / ${annual ? T.year : T.month}` : `LOPOD ${plan} — $${price} / ${annual ? 'year' : 'month'}`;
    msg.value = T.msg(plan, price, annual);
    document.getElementById('sendWhatsapp').href = waLink(msg.value);
    const ig = document.getElementById('sendInstagram');
    if (ig) ig.href = 'https://ig.me/m/' + CONFIG.instagramHandle;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('sendWhatsapp').focus(), 50);
    modal.dispatchEvent(new CustomEvent('lopod-order', { detail: { plan, annual } })); // order.js draws the ticket
  }
  function close() {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  const pricing = document.getElementById('pricing');
  const isAnnual = () => pricing && pricing.dataset.billing === 'annual';
  document.querySelectorAll('[data-plan]').forEach(b => b.addEventListener('click', () => {
    const card = b.closest('[data-m]');
    open(b.dataset.plan, card ? (isAnnual() ? card.dataset.y : card.dataset.m) : b.dataset.price, isAnnual());
  }));
  // Monthly / Annually toggle
  document.querySelectorAll('[data-bill]').forEach(t => t.addEventListener('click', () => {
    const annual = t.dataset.bill === 'annual';
    pricing.dataset.billing = annual ? 'annual' : 'monthly';
    document.querySelectorAll('[data-bill]').forEach(x => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    document.querySelectorAll('#pricing [data-m]').forEach(card => { card.querySelector('.amt').textContent = annual ? card.dataset.y : card.dataset.m; });
  }));
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  document.getElementById('copyMsg').addEventListener('click', () => copy(msg.value));
  document.getElementById('sendInstagram')?.addEventListener('click', () => { copy(msg.value); toast(AR ? 'نسخنا رسالتك — الصقها في المحادثة' : 'Your message is copied — paste it in the chat', 3500); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
})();

/* ---------- Reveal on scroll ---------- */
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(e => io.observe(e));
})();

document.getElementById('year').textContent = new Date().getFullYear();


/* ---------- Accounts: sign up / sign in / reset, gated download ---------- */
(() => {
  const A = AR ? {
    signup: 'إنشاء حساب', signin: 'تسجيل الدخول', forgot: 'نسيت كلمة المرور؟', reset: 'استعادة كلمة المرور',
    sub_signup: 'أنشئ حسابك المجاني لتحميل LOPOD.', sub_signin: 'مرحبًا بعودتك. سجّل دخولك لتحميل LOPOD.',
    sub_forgot: 'أدخل بريدك الإلكتروني وسنرسل لك رمزًا من 6 أرقام.', sub_reset: 'أدخل الرمز الذي وصلك على بريدك وكلمة مرور جديدة.',
    username: 'اسم المستخدم', email: 'البريد الإلكتروني (Gmail)', password: 'كلمة المرور', newPassword: 'كلمة المرور الجديدة',
    login: 'اسم المستخدم أو البريد الإلكتروني', code: 'الرمز (6 أرقام)', pwHint: '8 أحرف على الأقل',
    btn_signup: 'إنشاء الحساب والتحميل', btn_signin: 'دخول وتحميل', btn_forgot: 'أرسل الرمز', btn_reset: 'حفظ ودخول',
    have: 'لديك حساب؟', noHave: 'ليس لديك حساب؟', back: 'رجوع لتسجيل الدخول', resend: 'لم يصلك الرمز؟ أعد الإرسال',
    waking: 'جارٍ الاتصال بالخادم… قد يستغرق ذلك حتى دقيقة في المرة الأولى.', net: 'تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مجددًا.',
    starting: 'بدأ التحميل ✓', hi: 'مرحبًا', out: 'تسجيل الخروج', account: 'حسابي', sent: 'إذا كان هناك حساب بهذا البريد، فقد أُرسل الرمز. تحقّق من البريد الوارد والرسائل غير المرغوب فيها.',
    terms: 'بإنشاء الحساب، توافق على تلقي رسائل متعلقة بحسابك.',
    news: 'أرسلوا لي أخبار LOPOD والعروض الجديدة (يمكنك إلغاء الاشتراك في أي وقت).',
    verify: 'أكّد بريدك الإلكتروني', sub_verify: 'أرسلنا رمزًا من 6 أرقام إلى', btn_verify: 'تأكيد والتحميل',
    vResend: 'لم يصلك الرمز؟ أعد الإرسال', vSent: 'أرسلنا رمزًا جديدًا. تحقّق من البريد الوارد والرسائل غير المرغوب فيها.',
    vSpam: 'لم تجده؟ تحقّق من مجلد الرسائل غير المرغوب فيها (Spam).', vOther: 'استعمال بريد آخر', or: 'أو',
    gFail: 'تعذّر التسجيل عبر Google. حاول مرة أخرى.', notVerified: 'البريد غير مؤكَّد', confirmNow: 'أكّد الآن', verifiedOk: 'تم تأكيد بريدك ✓', ready: 'تم تسجيل الدخول ✓ اختر Windows أو Mac للتحميل.', soon: 'نسخة LOPOD الجديدة ستكون متاحة للتحميل هنا قريبًا جدًا.'
  } : {
    signup: 'Create your account', signin: 'Sign in', forgot: 'Forgot password?', reset: 'Reset your password',
    sub_signup: 'Create your free account to download LOPOD.', sub_signin: 'Welcome back. Sign in to download LOPOD.',
    sub_forgot: 'Enter your email and we’ll send you a 6-digit code.', sub_reset: 'Enter the code from your email and a new password.',
    username: 'Username', email: 'Email (Gmail)', password: 'Password', newPassword: 'New password',
    login: 'Username or email', code: '6-digit code', pwHint: 'At least 8 characters',
    btn_signup: 'Create account & download', btn_signin: 'Sign in & download', btn_forgot: 'Send code', btn_reset: 'Save & sign in',
    have: 'Already have an account?', noHave: 'No account yet?', back: 'Back to sign in', resend: 'Didn’t get it? Send again',
    waking: 'Connecting to the server… this can take up to a minute the first time.', net: 'Can’t reach the server. Check your connection and try again.',
    starting: 'Download started ✓', hi: 'Hi', out: 'Sign out', account: 'My account', sent: 'If an account exists for this email, the code is on its way. Check your inbox and spam folder.',
    terms: 'By creating an account you agree to receive account-related emails.',
    news: 'Send me LOPOD news and new offers (you can unsubscribe any time).',
    verify: 'Confirm your email', sub_verify: 'We sent a 6-digit code to', btn_verify: 'Confirm & download',
    vResend: 'Didn’t get it? Send a new code', vSent: 'A new code is on its way. Check your inbox and spam folder.',
    vSpam: 'Can’t find it? Check your Spam folder.', vOther: 'Use a different email', or: 'or',
    gFail: 'Google sign-in failed. Please try again.', notVerified: 'Email not confirmed', confirmNow: 'Confirm now', verifiedOk: 'Email confirmed ✓', ready: 'You\'re signed in ✓ Choose Windows or Mac to download.', soon: 'The new version of LOPOD will be available to download here very soon.'
  };
  const TK = 'lopod-user';
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(TK) || 'null'); } catch (e) { return null; } },
    set(v) { try { v ? localStorage.setItem(TK, JSON.stringify(v)) : localStorage.removeItem(TK); } catch (e) {} }
  };
  let session = store.get();
  let mode = 'signup';
  let pendingDownload = false;
  let dlPlatform = 'win';
  let resetEmail = '';

  // modal markup
  const wrap = document.createElement('div');
  wrap.className = 'modal'; wrap.id = 'authModal'; wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = `
    <div class="modal-backdrop" data-aclose></div>
    <div class="modal-card auth-card" role="dialog" aria-modal="true" aria-labelledby="authTitle">
      <button class="icon-btn modal-x" data-aclose aria-label="${AR ? 'إغلاق' : 'Close'}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <img class="logo logo-on-light auth-logo" src="${BASE}assets/brand/lopod-wordmark-light.png" alt="lopod." />
      <img class="logo logo-on-dark auth-logo" src="${BASE}assets/brand/lopod-wordmark-dark.png" alt="lopod." />
      <h3 id="authTitle"></h3>
      <p class="muted small" id="authSub"></p>
      <div class="g-wrap" data-for="signup signin">
        <div id="gBtn" class="g-btn"></div>
        <div class="or"><span>${A.or}</span></div>
      </div>
      <form id="authForm" novalidate>
        <div class="f" data-for="verify"><input id="aVCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" dir="ltr" class="code-in" placeholder="••••••" aria-label="${A.code}" /></div>
        <div class="f" data-for="signup"><label for="aUser">${A.username}</label><input id="aUser" autocomplete="username" maxlength="24" /></div>
        <div class="f" data-for="signup forgot"><label for="aEmail">${A.email}</label><input id="aEmail" type="email" autocomplete="email" dir="ltr" /></div>
        <div class="f" data-for="signin"><label for="aLogin">${A.login}</label><input id="aLogin" autocomplete="username" dir="ltr" /></div>
        <div class="f" data-for="reset"><label for="aCode">${A.code}</label><input id="aCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" dir="ltr" class="code-in" /></div>
        <div class="f" data-for="signup signin reset">
          <label for="aPass"><span id="aPassLbl">${A.password}</span> <span class="muted hint" data-for="signup reset">· ${A.pwHint}</span></label>
          <div class="pw"><input id="aPass" type="password" autocomplete="current-password" dir="ltr" maxlength="128" /><button type="button" class="pw-eye" id="aEye" aria-label="show password">👁</button></div>
        </div>
        <button type="button" class="link-btn" data-for="signin" data-go="forgot">${A.forgot}</button>
        <p class="auth-msg" id="authMsg" role="alert"></p>
        <button class="btn btn-primary btn-lg btn-block" id="authSubmit" type="submit"></button>
        <p class="auth-switch" data-for="signup">${A.have} <button type="button" class="link-btn" data-go="signin">${A.signin}</button></p>
        <p class="auth-switch" data-for="signin">${A.noHave} <button type="button" class="link-btn" data-go="signup">${A.signup}</button></p>
        <p class="auth-switch" data-for="forgot reset"><button type="button" class="link-btn" data-go="signin">${A.back}</button></p>
        <p class="auth-switch" data-for="reset"><button type="button" class="link-btn" id="aResend">${A.resend}</button></p>
        <p class="auth-switch" data-for="verify"><button type="button" class="link-btn" id="aVResend">${A.vResend}</button></p>
        <p class="muted tiny" data-for="verify" style="text-align:center">${A.vSpam}</p>
        <p class="auth-switch" data-for="verify"><button type="button" class="link-btn" id="aVOther">${A.vOther}</button></p>
        <label class="news-opt" data-for="signup"><input type="checkbox" id="aNews" checked /> <span>${A.news}</span></label>
        <p class="muted tiny" data-for="signup">${A.terms}</p>
      </form>
    </div>`;
  document.body.appendChild(wrap);
  const $ = (id) => document.getElementById(id);
  // auth.js draws the live shirt; it may hold the window open for a moment on success
  const stage = (state) => { const d = { state, wait: 0, name: session?.user?.username || '' }; wrap.dispatchEvent(new CustomEvent('lopod-auth', { detail: d })); return new Promise((r) => setTimeout(r, d.wait)); };
  const msg = $('authMsg');

  function setMode(m) {
    mode = m; wrap.dataset.mode = m; wrap.dispatchEvent(new CustomEvent('lopod-mode'));
    wrap.querySelectorAll('[data-for]').forEach((el) => { el.hidden = !el.dataset.for.split(' ').includes(m); });
    $('authTitle').textContent = A[m];
    $('authSub').textContent = m === 'verify' ? `${A.sub_verify} ${session?.user?.email || ''}` : A['sub_' + m];
    const gw = wrap.querySelector('.g-wrap'); if (gw && !gReady) gw.hidden = true;
    $('authSubmit').textContent = A['btn_' + m];
    $('aPassLbl').textContent = m === 'reset' ? A.newPassword : A.password;
    $('aPass').autocomplete = m === 'signin' ? 'current-password' : 'new-password';
    showMsg('');
  }
  const AR_ERR = {
    'Username must be 3–24 characters: letters, numbers, dot, dash or underscore.': 'اسم المستخدم من 3 إلى 24 حرفًا: حروف إنجليزية أو أرقام أو نقطة أو شرطة.',
    'Please enter a valid email address.': 'أدخل بريدًا إلكترونيًا صحيحًا.',
    'Password must be at least 8 characters.': 'كلمة المرور يجب أن تكون 8 أحرف على الأقل.',
    'Password is too long.': 'كلمة المرور طويلة جدًا.',
    'An account with this email already exists. Sign in instead.': 'يوجد حساب بهذا البريد بالفعل. سجّل الدخول بدلًا من ذلك.',
    'This username is taken. Please choose another.': 'اسم المستخدم محجوز. اختر اسمًا آخر.',
    'Wrong username/email or password.': 'اسم المستخدم/البريد أو كلمة المرور غير صحيحة.',
    'The code is wrong or has expired. Request a new one.': 'الرمز غير صحيح أو انتهت صلاحيته. اطلب رمزًا جديدًا.',
    'Password reset by email is not available yet. Please contact us on WhatsApp.': 'استعادة كلمة المرور عبر البريد غير متاحة حاليًا. تواصل معنا على واتساب.',
    'Too many requests. Please wait a few minutes and try again.': 'طلبات كثيرة. انتظر بضع دقائق ثم حاول مجددًا.',
    'Too many sign-ups from this network. Try again later.': 'تسجيلات كثيرة من هذه الشبكة. حاول لاحقًا.',
    'Too many attempts. Try again later.': 'محاولات كثيرة. حاول لاحقًا.',
    'Please sign in to download.': 'سجّل الدخول للتحميل.',
    'Please confirm your email first.': 'أكّد بريدك الإلكتروني أولًا.',
    'Please wait a minute before asking for a new code.': 'انتظر دقيقة قبل طلب رمز جديد.',
    'We could not send the email right now. Please try again in a few minutes.': 'تعذّر إرسال البريد الآن. حاول بعد بضع دقائق.',
    'This account uses Google sign-in. Click "Continue with Google".': 'هذا الحساب مسجّل عبر Google. اضغط على "المتابعة باستخدام Google".',
    'Google sign-in failed. Please try again.': 'تعذّر التسجيل عبر Google. حاول مرة أخرى.',
    'Google sign-in is not available yet.': 'التسجيل عبر Google غير متاح حاليًا.',
    'This account is disabled. Contact us on WhatsApp.': 'هذا الحساب معطّل. تواصل معنا على واتساب.'
  };
  function showMsg(t, ok) {
    if (AR && t) t = AR_ERR[t] || (/^Too many attempts\. Try again in (\d+) min\.$/.test(t) ? t.replace(/^Too many attempts\. Try again in (\d+) min\.$/, 'محاولات كثيرة. حاول بعد $1 دقيقة.') : t);
    msg.textContent = t; msg.className = 'auth-msg' + (ok ? ' ok' : '');
  }
  let lastFocus = null;
  function open(m) {
    lastFocus = document.activeElement;
    setMode(m); wrap.classList.add('open'); wrap.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    setTimeout(() => wrap.querySelector('.f:not([hidden]) input')?.focus(), 60);
  }
  function close() {
    wrap.classList.remove('open'); wrap.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; pendingDownload = false;
    if (lastFocus) lastFocus.focus();
  }
  wrap.addEventListener('click', (e) => {
    if (e.target.closest('[data-aclose]')) return close();
    const go = e.target.closest('[data-go]'); if (go) setMode(go.dataset.go);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && wrap.classList.contains('open')) close(); });
  $('aEye').addEventListener('click', () => { const i = $('aPass'); i.type = i.type === 'password' ? 'text' : 'password'; });

  async function call(path, body, token) {
    const slow = setTimeout(() => showMsg(A.waking, true), 3500);
    try {
      const r = await fetch(CONFIG.apiBase + path, {
        method: body === undefined ? 'GET' : 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
        body: body === undefined ? undefined : JSON.stringify(body)
      });
      const j = await r.json().catch(() => ({}));
      return { ok: r.ok, status: r.status, ...j };
    } catch (e) {
      return { ok: false, error: A.net };
    } finally { clearTimeout(slow); }
  }

  function goToDownload() {
    pendingDownload = false;
    const sec = $('download'); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const b = $(dlPlatform === 'mac' ? 'dlMac' : 'dlWin');
    [$('dlWin'), $('dlMac')].forEach((x) => x && x.classList.remove('dl-pulse'));
    if (b) { b.classList.add('dl-pulse'); setTimeout(() => b.classList.remove('dl-pulse'), 6000); }
    toast(A.ready, 4500);
  }

  async function startDownload() {
    if (!session) return open('signup');
    const btn = $(dlPlatform === 'mac' ? 'dlMac' : 'dlWin'); btn.classList.add('loading');
    const r = await call('/api/download', { platform: dlPlatform }, session.token);
    btn.classList.remove('loading');
    if (r.status === 401) { store.set(null); session = null; renderNav(); pendingDownload = true; return open('signin'); }
    if (r.needVerify) { pendingDownload = true; return open('verify'); }
    if (r.soon) { toast(A.soon, 5000); return; }
    if (!r.ok || !r.url) { toast(r.error || A.net); return; }
    toast(A.starting, 3000);
    // download in the background: the visitor stays on lopod.online
    let f = document.getElementById('dlFrame');
    if (!f) { f = document.createElement('iframe'); f.id = 'dlFrame'; f.hidden = true; f.setAttribute('aria-hidden', 'true'); document.body.appendChild(f); }
    f.src = r.url;
  }

  $('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('authSubmit'); if (btn.disabled) return;
    btn.disabled = true; showMsg(''); stage('busy');
    const pass = $('aPass').value;
    let r;
    if (mode === 'signup') r = await call('/api/auth/register', { username: $('aUser').value.trim(), email: $('aEmail').value.trim(), password: pass, news: $('aNews')?.checked !== false, lang: AR ? 'ar' : 'en' });
    else if (mode === 'signin') r = await call('/api/auth/login', { login: $('aLogin').value.trim(), password: pass });
    else if (mode === 'forgot') r = await call('/api/auth/forgot', { email: (resetEmail = $('aEmail').value.trim()) });
    else if (mode === 'verify') r = await call('/api/auth/verify', { code: $('aVCode').value.trim() }, session?.token);
    else r = await call('/api/auth/reset', { email: resetEmail, code: $('aCode').value.trim(), password: pass });
    btn.disabled = false;
    if (!r.ok) { stage('bad'); return showMsg(r.error || A.net); }
    stage('idle');
    if (mode === 'forgot') { setMode('reset'); showMsg(r.message ? A.sent : A.sent, true); return; }
    if (mode === 'verify') { session.user = r.user; store.set(session); renderNav(); await stage('done'); $('aVCode').value = ''; close(); goToDownload(); return; }
    session = { token: r.token, user: r.user }; store.set(session); renderNav();
    $('aPass').value = '';
    if (r.user && !r.user.verified) { pendingDownload = true; setMode('verify'); if (r.codeSent === false) showMsg('We could not send the email right now. Please try again in a few minutes.'); return; }
    await stage('done');
    close();
    goToDownload();
  });
  $('aResend').addEventListener('click', async () => {
    if (!resetEmail) return setMode('forgot');
    const r = await call('/api/auth/forgot', { email: resetEmail });
    showMsg(r.ok ? A.sent : (r.error || A.net), r.ok);
  });

  $('aVResend').addEventListener('click', async () => {
    const r = await call('/api/auth/resend', {}, session?.token);
    showMsg(r.ok ? A.vSent : (r.error || A.net), r.ok);
  });
  $('aVOther').addEventListener('click', () => { store.set(null); session = null; renderNav(); setMode('signup'); });

  // Google sign-in (shown only when the server has a Google Client ID)
  let gReady = false;
  async function onGoogle(resp) {
    showMsg('');
    const r = await call('/api/auth/google', { credential: resp.credential, lang: AR ? 'ar' : 'en' });
    if (!r.ok) return showMsg(r.error || A.gFail);
    session = { token: r.token, user: r.user }; store.set(session); renderNav();
    if (r.user && !r.user.verified) { setMode('verify'); return; }
    await stage('done'); close(); goToDownload();
  }
  call('/api/auth/config').then((cfg) => {
    if (!cfg || !cfg.googleClientId) return;
    const sc = document.createElement('script');
    sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true;
    sc.onload = () => {
      try {
        google.accounts.id.initialize({ client_id: cfg.googleClientId, callback: onGoogle, ux_mode: 'popup', auto_select: false });
        google.accounts.id.renderButton($('gBtn'), { type: 'standard', theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', width: 340, locale: AR ? 'ar' : 'en' });
        gReady = true;
        if (wrap.classList.contains('open')) setMode(mode);
      } catch (e) { /* Google unavailable: email sign-up still works */ }
    };
    document.head.appendChild(sc);
  });

  // nav account chip
  const navActions = document.querySelector('.nav-actions');
  const chip = document.createElement('div'); chip.className = 'acct'; navActions.insertBefore(chip, navActions.querySelector('.btn-primary'));
  function renderNav() {
    if (session?.user) {
      chip.innerHTML = `<button class="acct-btn" id="acctBtn" aria-haspopup="true"><span class="acct-av">${session.user.username.slice(0, 1).toUpperCase()}</span><span class="acct-name"></span></button><div class="acct-menu" id="acctMenu" hidden><div class="muted small acct-mail" dir="ltr"></div>${session.user.verified ? '' : `<div class="small" style="color:#EF4444;font-weight:700">${A.notVerified}</div><button class="link-btn" id="acctVerify">${A.confirmNow}</button>`}<button class="link-btn" id="acctOut">${A.out}</button></div>`;
      chip.querySelector('.acct-name').textContent = session.user.username;
      chip.querySelector('.acct-mail').textContent = session.user.email;
      $('acctBtn').addEventListener('click', () => { const m = $('acctMenu'); m.hidden = !m.hidden; });
      $('acctOut').addEventListener('click', () => { store.set(null); session = null; renderNav(); });
      $('acctVerify')?.addEventListener('click', () => { $('acctMenu').hidden = true; open('verify'); });
    } else {
      chip.innerHTML = `<button class="btn btn-ghost btn-sm" id="signInBtn">${A.signin}</button>`;
      $('signInBtn').addEventListener('click', () => open('signin'));
    }
  }
  renderNav();
  document.addEventListener('click', (e) => { const m = $('acctMenu'); if (m && !m.hidden && !e.target.closest('.acct')) m.hidden = true; });

  // gate the download button
  [['dlWin', 'win'], ['dlMac', 'mac']].forEach(([id, pf]) => $(id)?.addEventListener('click', (e) => { e.preventDefault(); dlPlatform = pf; if (!session) { pendingDownload = true; open('signup'); } else startDownload(); }));

  // refresh the session quietly (account may have been removed or password changed)
  if (session?.token) call('/api/auth/me', undefined, session.token).then((r) => {
    if (r.status === 401) { store.set(null); session = null; renderNav(); }
    else if (r.ok && r.user) { session.user = r.user; store.set(session); renderNav(); }
  });
})();
