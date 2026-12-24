/* Prompt Extractor + LOPOD Studio demos */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  const pex = document.querySelector('.pex'), chat = document.querySelector('.chat');
  const once = (el, fn) => { if (calm || !('IntersectionObserver' in window)) return; new IntersectionObserver((en, io) => en.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { threshold: .4 }).observe(el); };
  let plain = '';
  if (pex) {
    const ps = [...pex.querySelectorAll('.pex-text p')], zs = [...pex.querySelectorAll('.z')], html = ps.map(p => p.querySelector('span').innerHTML); let run = 0, busy = false;
    plain = ps.map(p => p.querySelector('span').textContent.trim()).join(' ');
    const light = i => { ps.forEach((p, k) => p.classList.toggle('on', k === i)); zs.forEach((z, k) => z.classList.toggle('on', k === i)); };
    ps.forEach((p, i) => { p.addEventListener('pointerenter', () => busy || light(i)); p.addEventListener('click', () => busy || light(i)); p.addEventListener('pointerleave', () => busy || light(-1)); });
    const play = async () => {
      const me = ++run; busy = true; light(-1); pex.classList.add('run', 'scan'); ps.forEach(p => { p.classList.remove('in', 'typing'); }); const h = pex.querySelector('.pex-text'); h.style.minHeight = h.offsetHeight + 'px'; await wait(1500); if (me !== run) return; pex.classList.remove('scan');
      for (let i = 0; i < ps.length; i++) {
        const sp = ps[i].querySelector('span'), t = sp.textContent; light(i); ps[i].classList.add('in', 'typing');
        for (let c = 0; c <= t.length && !calm; c += 4) { sp.textContent = t.slice(0, c); await wait(16); if (me !== run) { sp.innerHTML = html[i]; return; } }
        sp.innerHTML = html[i]; ps[i].classList.remove('typing'); await wait(260); if (me !== run) return;
      }
      light(-1); pex.classList.remove('run'); h.style.minHeight = ''; busy = false;
    };
    pex.querySelector('[data-pex-replay]').addEventListener('click', () => { ps.forEach((p, i) => { p.querySelector('span').innerHTML = html[i]; }); play(); });
    once(pex, play);
  }
  if (chat) {
    const log = chat.querySelector('.chat-log'), bar = chat.querySelector('.chat-bar > span'), go = chat.querySelector('[data-chat-go]'), ideas = [...chat.querySelectorAll('.chat-ideas button')]; let run = 0, next = null;
    const type = async (t, me) => { bar.classList.add('typed'); const step = Math.max(2, Math.ceil(t.length / 45)); for (let c = 0; c <= t.length + step; c += step) { bar.textContent = t.slice(0, c); bar.scrollTop = 1e4; await wait(18); if (me !== run) return false; } return true; };
    const add = (cls, text) => { const d = document.createElement('div'); d.className = cls; d.dir = 'auto'; if (text) d.textContent = text; log.append(d); return d; };
    const send = async me => {
      const { p, img } = next; next = null; go.disabled = true; log.textContent = ''; add('chat-u', p); bar.classList.remove('typed'); bar.textContent = bar.dataset.say; await wait(550); if (me !== run) return;
      if (!img) { add('chat-a txt', chat.dataset.app); return; }
      const a = add('chat-a'), pic = document.createElement('div'), im = new Image(), w = document.createElement('span'); pic.className = 'chat-pic'; w.textContent = chat.dataset.work; im.alt = p; im.src = img; pic.append(im, w); a.append(pic);
      await Promise.all([wait(1500), im.decode ? im.decode().catch(() => {}) : 0]); if (me !== run) return; pic.classList.add('ok'); await wait(1150); if (me !== run) return;
      const ac = document.createElement('div'); ac.className = 'chat-acts'; chat.dataset.acts.split('|').forEach(t => { const i = document.createElement('i'); i.textContent = t; ac.append(i); }); a.append(ac);
    };
    const pick = async (b, auto) => { const me = ++run; ideas.forEach(x => x.classList.toggle('on', x === b)); next = { p: b.dataset.p, img: b.dataset.img }; if (!await type(next.p, me)) return; go.disabled = false; await wait(350); if (me === run) send(me); };
    ideas.forEach(b => b.addEventListener('click', () => pick(b))); go.addEventListener('click', () => { if (next) send(++run); });
    once(chat, () => run || pick(ideas[0]));
    const s = document.querySelector('[data-pex-send]');
    s && s.addEventListener('click', async () => { const me = ++run; ideas.forEach(x => x.classList.remove('on')); go.disabled = true; document.getElementById('tool-studio').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); log.textContent = ''; await wait(700); if (me !== run) return; next = { p: plain, img: '' }; if (!await type(plain, me)) return; go.disabled = false; });
  }
})();
