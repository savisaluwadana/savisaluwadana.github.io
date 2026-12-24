// Homepage network: requests cross a mesh of servers and route around any that are down.
// A request is never discarded: if its next server dies it goes back and retries, and with no route left it waits.
const root = document.querySelector('[data-mesh]');

if (root) {
  const canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
  const out = name => root.querySelector(`[data-mesh-${name}]`);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DOWN_MS = 7000;
  let nodes = [], packets = [], cols = 0, rows = 0, w = 0, h = 0, hover = null;
  let ink = '#fff', paper = '#000';
  let sent = 0, delivered = 0, rerouted = 0, last = 0, spawnIn = 0, visible = true, shown = '';

  const at = (c, r) => nodes[c * rows + r];
  const next = n => n.c === cols - 1 ? [] : [n.r - 1, n.r, n.r + 1].filter(r => r >= 0 && r < rows).map(r => at(n.c + 1, r));
  const plan = () => { // which servers can still reach the right-hand side
    for (let c = cols - 1; c >= 0; c--) for (let r = 0; r < rows; r++) {
      const n = at(c, r);
      n.open = !n.down && (c === cols - 1 || next(n).some(m => m.open));
    }
  };
  const pick = list => list[Math.floor(Math.random() * list.length)];

  const layout = () => {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    w = box.width; h = box.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const c2 = w < 640 ? 5 : w < 1100 ? 8 : 11, r2 = h < 260 ? 4 : 5;
    if (c2 !== cols || r2 !== rows) {
      cols = c2; rows = r2; packets = []; sent = delivered; nodes = [];
      for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) nodes.push({ c, r, down: 0, open: true });
      plan();
    }
    const gx = w / cols, gy = (h - 24) / rows;
    for (const n of nodes) { n.x = gx * (n.c + 0.5); n.y = 12 + gy * (n.r + 0.5) + (n.c % 2 ? gy * 0.16 : -gy * 0.16); }
    draw();
  };

  const breakNode = n => {
    if (!n || n.down) return;
    n.down = performance.now() + DOWN_MS;
    plan();
    if (still) { setTimeout(() => { n.down = 0; plan(); draw(); report(); }, DOWN_MS); draw(); }
    report();
  };

  const spawn = () => {
    const starts = nodes.filter(n => n.c === 0 && n.open);
    if (!starts.length || packets.length > cols * 7) return;
    const to = pick(starts);
    packets.push({ from: { x: -10, y: to.y }, to, t: 0, back: false });
    sent++;
  };

  const step = dt => {
    for (const n of nodes) if (n.down && performance.now() > n.down) { n.down = 0; plan(); }
    spawnIn -= dt;
    if (spawnIn <= 0) { spawn(); spawnIn = w < 640 ? 210 : 95; }
    for (const p of packets) {
      if (!p.to) { // waiting at p.from for a route
        const free = p.from.c === undefined ? nodes.filter(n => n.c === 0 && n.open) : next(p.from).filter(m => m.open);
        if (free.length) { p.to = pick(free); p.t = 0; }
        continue;
      }
      if (p.to.down && !p.back) { [p.from, p.to] = [p.to, p.from]; p.t = 1 - p.t; p.back = true; rerouted++; }
      p.t += dt / 620;
      if (p.t < 1) continue;
      p.t = 0;
      if (p.to.exit) { p.done = true; delivered++; continue; }
      p.from = p.to; p.back = false;
      if (p.from.c === cols - 1) p.to = { x: w + 10, y: p.from.y, exit: true };
      else p.to = pick(next(p.from).filter(m => m.open)) || null;
    }
    packets = packets.filter(p => !p.done);
  };

  const readTheme = () => { const css = getComputedStyle(root); ink = css.getPropertyValue('--ink').trim(); paper = css.getPropertyValue('--bg').trim(); draw(); };
  const line = (a, b, alpha, width) => { ctx.globalAlpha = alpha; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = ctx.fillStyle = ink;
    for (const n of nodes) for (const m of next(n)) if (!n.down && !m.down) line(n, m, n.open && m.open ? 0.2 : 0.07, 1);
    for (const p of packets) {
      if (!p.to) continue;
      const spot = t => ({ x: p.from.x + (p.to.x - p.from.x) * t, y: p.from.y + (p.to.y - p.from.y) * t });
      const head = spot(p.t);
      line(spot(Math.max(0, p.t - 0.28)), head, 0.95, 2);
      ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(head.x, head.y, 2.6, 0, 7); ctx.fill();
    }
    for (const n of nodes) {
      const s = n === hover ? 9 : 6;
      ctx.globalAlpha = 1; ctx.lineWidth = 1.5;
      if (n.down) {
        line({ x: n.x - 9, y: n.y - 9 }, { x: n.x + 9, y: n.y + 9 }, 1, 2.5);
        line({ x: n.x + 9, y: n.y - 9 }, { x: n.x - 9, y: n.y + 9 }, 1, 2.5);
      } else {
        ctx.fillStyle = n === hover ? ink : paper;
        ctx.fillRect(n.x - s, n.y - s, s * 2, s * 2);
        ctx.strokeRect(n.x - s, n.y - s, s * 2, s * 2);
        ctx.fillStyle = ink;
      }
    }
    ctx.globalAlpha = 1;
  };

  const report = () => {
    const down = nodes.filter(n => n.down).length, blocked = !nodes.some(n => n.c === 0 && n.open);
    const lost = sent - delivered - packets.length;
    const text = still
      ? (down ? `${down} down. ${blocked ? 'No route left, so requests wait.' : 'There is still a route through.'}` : 'All servers up.')
      : blocked ? 'No route left. Requests are waiting for a server to come back.' : `${delivered.toLocaleString('en')} delivered, ${rerouted} rerouted, ${lost} lost`;
    if (text !== shown) out('status').textContent = shown = text;
  };

  const nearest = event => {
    const box = canvas.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
    const best = nodes.reduce((a, n) => { const d = Math.hypot(n.x - x, n.y - y); return d < a.d ? { d, n } : a; }, { d: 44, n: null });
    return best.n;
  };
  canvas.addEventListener('pointermove', event => { hover = event.pointerType === 'mouse' ? nearest(event) : null; canvas.style.cursor = hover ? 'pointer' : ''; if (still) draw(); });
  canvas.addEventListener('pointerleave', () => { hover = null; if (still) draw(); });
  canvas.addEventListener('click', event => breakNode(nearest(event)));
  out('break').addEventListener('click', () => {
    const up = nodes.filter(n => !n.down && n.c > 0);
    const busy = up.filter(n => packets.some(p => p.to === n));
    breakNode(pick(busy.length ? busy : up));
  });

  new ResizeObserver(layout).observe(canvas);
  layout();
  readTheme();
  new MutationObserver(readTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (still) report();
  else {
    for (let i = 0; i < 260; i++) step(33); // start mid-flow rather than empty
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);
    const frame = now => {
      if (now - last < 22) return void requestAnimationFrame(frame); // about 40 frames a second is plenty
      const dt = Math.min(now - last, 50); last = now;
      if (visible) { step(dt); draw(); report(); }
      requestAnimationFrame(frame);
    };
    const start = () => setTimeout(() => requestAnimationFrame(frame), 300); // let the page finish loading first
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  }
}
