/* What's new: working Lasso Color demo + Retry demo */
(() => {
  const box = document.getElementById('lasso');
  if (box) {
    const c = box.querySelector('canvas'), g = c.getContext('2d'), W = c.width, H = c.height, OX = 30, OY = -50;
    const msg = box.querySelector('.lasso-msg'), tol = box.querySelector('input'), undoB = box.querySelector('[data-l=undo]'), say = k => { msg.textContent = box.dataset[k]; };
    const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const b = buf.getContext('2d', { willReadFrequently: true });
    const START = [[6, 108], [60, 90], [300, 90], [440, 104], [476, 94], [634, 94], [660, 200], [650, 334], [560, 330], [470, 322], [410, 330], [285, 362], [150, 368], [50, 364], [-14, 300], [-16, 190]].map(p => [p[0] + OX, p[1] + OY]);
    const im = new Image(); let px = null, orig = null, loop = START, mask = null, hist = [], draw = null, hover = null, dash = 0, vis = false, busy = false;
    const path = p => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); };
    const setMask = () => { const m = document.createElement('canvas'); m.width = W; m.height = H; const x = m.getContext('2d'); x.beginPath(); loop.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.fill(); const d = x.getImageData(0, 0, W, H).data; mask = new Uint8Array(W * H); for (let i = 0; i < mask.length; i++) mask[i] = d[i * 4 + 3] > 127 ? 1 : 0; };
    const match = at => { const r = px.data[at * 4], v = px.data[at * 4 + 1], l = px.data[at * 4 + 2], T = +tol.value, out = []; for (let i = 0; i < mask.length; i++) if (mask[i] && px.data[i * 4 + 3] > 8) { const k = i * 4, d = Math.hypot(px.data[k] - r, px.data[k + 1] - v, px.data[k + 2] - l); if (d <= T * 1.35) out.push(i, d <= T ? 0 : (d - T) / (T * .35)); } return out; }; // soft edge past the tolerance
    const paint = () => {
      g.clearRect(0, 0, W, H); if (!px) return; g.drawImage(buf, 0, 0);
      if (hover) g.drawImage(hover, 0, 0);
      const p = draw || loop; if (!p || p.length < 2) return;
      g.save(); g.beginPath(); if (!draw) { g.rect(0, 0, W, H); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = 'rgba(6,7,14,.38)'; g.fill('evenodd'); }
      path(p); if (!draw) g.closePath(); g.lineWidth = 3; g.strokeStyle = '#2425FF'; g.stroke(); g.setLineDash([9, 8]); g.lineDashOffset = -dash; g.strokeStyle = '#fff'; g.stroke(); g.restore();
    };
    const march = () => { if (!vis) { busy = false; return; } dash += .5; paint(); requestAnimationFrame(march); };
    const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }, idx = p => Math.min(H - 1, Math.max(0, p[1] | 0)) * W + Math.min(W - 1, Math.max(0, p[0] | 0));
    const put = () => { b.putImageData(px, 0, 0); hover = null; undoB.disabled = !hist.length; paint(); };
    const erase = p => {
      const at = idx(p); if (!mask[at]) { say('out'); return; } if (px.data[at * 4 + 3] < 30) { say('none'); return; }
      const m = match(at); hist.push(px.data.slice()); if (hist.length > 12) hist.shift(); for (let i = 0; i < m.length; i += 2) px.data[m[i] * 4 + 3] *= m[i + 1]; put(); say('gone');
    };
    let last = 0;
    const preview = p => { const n = performance.now(); if (n - last < 45) return; last = n; const at = idx(p); hover = null; if (mask[at] && px.data[at * 4 + 3] > 30) { const m = match(at), d = b.createImageData(W, H); for (let i = 0; i < m.length; i += 2) { const k = m[i] * 4; d.data[k] = 60; d.data[k + 1] = 220; d.data[k + 2] = 255; d.data[k + 3] = 210 * (1 - m[i + 1]); } hover = document.createElement('canvas'); hover.width = W; hover.height = H; hover.getContext('2d').putImageData(d, 0, 0); } paint(); };
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches; let down = null;
    c.addEventListener('pointerdown', e => { if (!px) return; down = pos(e); if (fine) { draw = [down]; c.setPointerCapture(e.pointerId); } });
    c.addEventListener('pointermove', e => { if (!px) return; const p = pos(e); if (draw) { const q = draw[draw.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 4) { draw.push(p); hover = null; paint(); } } else if (fine) preview(p); });
    c.addEventListener('pointerup', e => { if (!px || !down) return; const d = draw, p = pos(e); draw = null; down = null; if (d && d.length > 8) { loop = d; setMask(); say('loop'); paint(); } else erase(p); });
    c.addEventListener('pointercancel', () => { draw = down = null; }); c.addEventListener('pointerleave', () => { if (!draw) { hover = null; paint(); } });
    undoB.addEventListener('click', () => { if (!hist.length) return; px.data.set(hist.pop()); put(); say('hint'); });
    box.querySelector('[data-l=reset]').addEventListener('click', () => { if (!px) return; px.data.set(orig); hist = []; loop = START; setMask(); put(); say('hint'); });
    im.onload = () => { b.drawImage(im, OX, OY, 640, 640); try { px = b.getImageData(0, 0, W, H); } catch (e) { return; } orig = px.data.slice(); setMask(); paint(); };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    new IntersectionObserver(en => en.forEach(e => { vis = e.isIntersecting && !calm; if (e.isIntersecting && !im.src) im.src = box.dataset.src; if (vis && !busy) { busy = true; march(); } }), { rootMargin: '200px' }).observe(c);
  }

  const r = document.querySelector('.nv-retry');
  if (r) {
    const all = r.querySelector('.rt-all'), cards = [...r.querySelectorAll('.rt')], first = cards.filter(x => x.classList.contains('bad'));
    const label = () => { const n = r.querySelectorAll('.bad').length, w = r.querySelector('.wait'); all.textContent = n ? `${r.dataset.all} (${n})` : w ? '…' : r.dataset.done; };
    const run = x => { x.classList.remove('bad'); x.classList.add('wait'); label(); setTimeout(() => { x.classList.remove('wait'); label(); }, 1100); };
    r.addEventListener('click', e => { const one = e.target.closest('[data-rt]'); if (one) return run(one.parentElement); if (e.target.closest('.rt-all')) { const bad = r.querySelectorAll('.bad'); if (bad.length) bad.forEach((x, i) => setTimeout(() => run(x), i * 180)); else if (!r.querySelector('.wait')) { first.forEach(x => x.classList.add('bad')); label(); } } });
  }
})();
