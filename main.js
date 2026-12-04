(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Canvas palette comes from the CSS tokens (styles.css), so it follows the light/dark theme.
// C.x is a color, C.xR is "r,g,b" for rgba(). Loops redraw every frame, so a refresh is enough.
const C = {};
function readPalette() {
  const cs = getComputedStyle(document.documentElement), v = n => cs.getPropertyValue('--' + n).trim();
  for (const k of ['acc', 'hot', 'cool', 'amb', 'dim', 'line', 'ink', 'ink2', 'bg', 'bg2']) C[k] = v(k);
  for (const k of ['acc', 'hot', 'cool', 'amb', 'dim', 'ink', 'bg']) C[k + 'R'] = v(k + '-rgb');
}
readPalette();
window.addEventListener('ca-theme', readPalette);
const TAU = Math.PI * 2;
const MONO = '"JetBrains Mono", ui-monospace, monospace';

// seeded PRNG so every visit shows the same picture
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// canvas helper: crisp on retina, resizes with the element
function setup(canvas) {
  const ctx = canvas.getContext('2d');
  const o = { canvas, ctx, w: 0, h: 0 };
  const fit = () => {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    o.w = r.width; o.h = r.height;
    canvas.width = Math.max(1, r.width * d); canvas.height = Math.max(1, r.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  fit();
  new ResizeObserver(fit).observe(canvas);
  return o;
}

// run draw(t) only while the element is visible
function loop(el, draw) {
  let on = false, raf = 0;
  const tick = t => { draw(t / 1000); raf = requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => {
    if (reduce) { draw(2); return; }
    if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(tick); }
    else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
  }).observe(el);
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h);
}

// ---------- logo (inline SVG so currentColor works) ----------
fetch('assets/logo.svg').then(r => r.text()).then(svg => {
  ['navLogo', 'heroLogo', 'footLogo'].forEach(id => { const e = document.getElementById(id); if (e) e.innerHTML = svg; });
  if (!reduce && window.gsap) {
    $$('#heroLogo path').forEach(p => {
      const L = p.getTotalLength ? p.getTotalLength() : 0;
      if (!L) return;
      p.style.fill = 'transparent'; p.style.stroke = C.acc; p.style.strokeWidth = '2.5';
      p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
      gsap.to(p, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' });
      gsap.to(p, { fill: C.acc, strokeWidth: 0, duration: .8, delay: 1.8, onComplete: () => { p.style.fill = ''; p.style.stroke = ''; } });
    });
  }
}).catch(() => {});

// ---------- version: one source, package.json ----------
// Vercel does not serve package.json, so its build copies it to version.json (vercel.json).
// Locally (python -m http.server) only package.json exists.
const getJson = u => fetch(u).then(r => { if (!r.ok) throw r.status; return r.json(); });
getJson('version.json').catch(() => getJson('package.json'))
  .then(j => { $('#ver').textContent = 'v' + j.version; }).catch(() => {});

// ---------- where it runs: Mac / Windows PC / server ----------
(() => {
  const rots = $$('.rot');
  if (!rots.length) return;
  const words = [T('os.0', 'Mac'), T('os.1', 'Windows PC'), T('os.2', 'server')];
  const all = T('os.all', 'Mac, Windows PC or server');
  const still = reduce || !window.gsap;
  rots.forEach(el => {
    const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = all;
    el.before(sr); el.setAttribute('aria-hidden', 'true'); el.textContent = '';
    (still ? [all] : words).forEach(w => { const s = document.createElement('span'); s.textContent = w; el.appendChild(s); });
    if (!still) gsap.set([...el.children].slice(1), { yPercent: 100, autoAlpha: 0 });
  });
  if (still) return;
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    const n = (i + 1) % words.length;
    rots.forEach(el => {
      gsap.to(el.children[i], { yPercent: -100, autoAlpha: 0, duration: .45, ease: 'power3.in' });
      gsap.fromTo(el.children[n], { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .6, ease: 'power3.out', delay: .25 });
    });
    i = n;
  }, 2600);
})();

// ---------- hero chain: a task travels Claude Code -> ChatGPT -> your computer ----------
(() => {
  const flow = $('#chainFlow');
  if (!flow) return;
  const nodes = $$('.cf-node', flow), links = $$('.cf-link', flow);
  if (reduce || !window.gsap) return; // stays lit and still (CSS default)
  flow.classList.add('live');
  const on = (el, v) => () => el.classList.toggle('on', v);
  const tl = gsap.timeline({ repeat: -1, repeatDelay: .6, delay: 1.6 });
  nodes.forEach((n, i) => {
    tl.call(on(n, true));
    if (i === 1) tl.fromTo(n, { scale: 1 }, { scale: 1.05, duration: .35, yoyo: true, repeat: 3, ease: 'sine.inOut' });
    else tl.to({}, { duration: .5 });
    const l = links[i];
    if (!l) return;
    tl.call(on(l, true))
      .set(l, { '--dot': 1 })
      .fromTo(l, { '--p': 0 }, { '--p': 1, duration: .9, ease: 'power2.inOut' })
      .set(l, { '--dot': 0 });
  });
  tl.to({}, { duration: 1.6 })
    .call(() => { nodes.concat(links).forEach(e => e.classList.remove('on')); })
    .to(links, { '--p': 0, duration: .45, ease: 'power2.in' });
  gsap.fromTo(flow, { opacity: 0 }, { opacity: 1, duration: .8, delay: 1.0, ease: 'power2.out', clearProps: 'opacity' });
  gsap.from(nodes.concat(links), { y: 14, duration: .7, stagger: .08, ease: 'power3.out', delay: 1.0 });
  // run only while the hero is on screen and the tab is visible
  let seen = true;
  const sync = () => (seen && !document.hidden ? tl.play() : tl.pause());
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(flow);
  document.addEventListener('visibilitychange', sync);
})();

// ---------- scroll progress ----------
const prog = $('#progress');
addEventListener('scroll', () => {
  const m = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = 'scaleX(' + (m > 0 ? scrollY / m : 0) + ')';
}, { passive: true });

// chat titles used on the canvases: invented, generic workstreams
const CHATS = ['lit-review-3', 'backtest-ideas', 'api-audit-2', 'data-sources', 'risk-notes', 'paper-digest', 'schema-review', 'pricing-study', 'edge-cases'];

// ---------- hero: many chats think, one tab visits them in turn ----------
(() => {
  const cv = setup($('#heroCanvas')), { ctx } = cv;
  const R = rng(11), N = CHATS.length;
  const words = () => { const a = []; let x = 0; while (x < 1400) { const w = 6 + R() * 26; a.push([x, w]); x += w + 5; } return a; };
  const lanes = CHATS.map((name, i) => {
    const st = ['write', 'think', 'write', 'done', 'write', 'think', 'write', 'think', 'done'][i];
    return { name, st, p: st === 'done' ? .5 + R() * .4 : R() * .4, len: .45 + R() * .5, sp: .035 + R() * .05, tm: 1 + R() * 4, pl: .07 + R() * .08, q: 1, doneAt: -i, w: words() };
  });
  lanes.forEach(l => { if (l.st === 'done') l.len = l.p; });
  const cur = { i: 3, y: null, mode: 'idle', t0: 0 };
  const cards = [];
  let last = null, lastSend = -9;
  const geo = () => {
    const { w, h } = cv, wide = w > 900;
    const x0 = wide ? w * .52 : 24, x1 = w - (wide ? 48 : 20);
    const y0 = h * .16, y1 = h - 90, gap = (y1 - y0) / (N - 1);
    const label = wide ? 128 : 112;
    return { x0, x1, y0, gap, ts: x0 + label, tw: x1 - x0 - label };
  };
  loop($('.hero'), t => {
    const dt = last == null ? .016 : Math.min(.05, t - last); last = t;
    const g = geo(), { w, h } = cv;
    ctx.clearRect(0, 0, w, h);
    // lane dynamics
    lanes.forEach(l => {
      if (l.st === 'think') { l.tm -= dt; if (l.tm <= 0) l.st = 'write'; }
      else if (l.st === 'write') { l.p += l.sp * dt; if (l.p >= l.len) { l.p = l.len; l.st = 'done'; l.doneAt = t; } }
    });
    // the tab: goes to the oldest finished chat, takes the answer, types the next prompt
    if (cur.y == null) cur.y = g.y0 + g.gap * cur.i;
    const ty = g.y0 + g.gap * cur.i;
    if (cur.mode === 'idle' && t - lastSend > 1.4) {
      let best = -1;
      lanes.forEach((l, i) => { if (l.st === 'done' && (best < 0 || l.doneAt < lanes[best].doneAt)) best = i; });
      if (best >= 0) { cur.i = best; cur.mode = 'move'; cur.t0 = t; }
    } else if (cur.mode === 'move') {
      if (Math.abs(ty - cur.y) < .6 && t - cur.t0 > .5) {
        cur.mode = 'collect'; cur.t0 = t;
        const l = lanes[cur.i], ax = g.ts + l.pl * g.tw + 8;
        cards.push({ x: ax + l.p * (g.tw * (1 - l.pl) - 8), y: ty, t });
      }
    } else if (cur.mode === 'collect' && t - cur.t0 > .5) {
      const l = lanes[cur.i]; l.st = 'type'; l.q = 0; l.pl = .06 + Math.random() * .09; l.p = 0; cur.mode = 'type';
    } else if (cur.mode === 'type') {
      const l = lanes[cur.i]; l.q += dt / (1 + l.pl * 8);
      if (l.q >= 1) { l.q = 1; l.st = 'think'; l.tm = 1.5 + Math.random() * 3.5; l.len = .35 + Math.random() * .6; l.sp = .035 + Math.random() * .06; cur.mode = 'idle'; lastSend = t; }
    }
    cur.y += (ty - cur.y) * Math.min(1, dt * 7);
    // lanes
    ctx.font = '11px ' + MONO; ctx.textBaseline = 'middle';
    lanes.forEach((l, i) => {
      const y = g.y0 + g.gap * i, aw = g.tw * (1 - l.pl) - 8, ax = g.ts + l.pl * g.tw + 8;
      ctx.fillStyle = l.st === 'done' ? C.acc : 'rgba(' + C.dimR + ',.85)';
      ctx.fillText(l.name, g.x0, y);
      ctx.fillStyle = 'rgba(' + C.dimR + ',.16)'; ctx.fillRect(g.ts, y, g.tw, 1);
      // the prompt (typed by the tab)
      ctx.fillStyle = C.cool; ctx.globalAlpha = .85;
      ctx.fillRect(g.ts, y - 3, l.pl * g.tw * (l.st === 'type' ? l.q : 1), 6);
      ctx.globalAlpha = 1;
      if (l.st === 'think') {
        for (let k = 0; k < 3; k++) {
          const a = .25 + .6 * Math.max(0, Math.sin(t * 4 - k * .7));
          ctx.fillStyle = 'rgba(' + C.inkR + ',' + a + ')'; ctx.beginPath(); ctx.arc(ax + 4 + k * 9, y, 2, 0, TAU); ctx.fill();
        }
      } else if (l.st === 'write' || l.st === 'done') {
        const L = l.p * aw;
        ctx.fillStyle = l.st === 'done' ? 'rgba(' + C.accR + ',.55)' : 'rgba(' + C.inkR + ',.3)';
        for (const [wx, ww] of l.w) { if (wx > L) break; ctx.fillRect(ax + wx, y - 2, Math.min(ww, L - wx), 4); }
        if (l.st === 'write' && Math.sin(t * 9) > -.3) { ctx.fillStyle = C.ink; ctx.fillRect(ax + L + 2, y - 6, 2, 12); }
        if (l.st === 'done') { ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(ax + L + 9, y, 3.5, 0, TAU); ctx.fill(); }
      }
    });
    // the one tab
    ctx.strokeStyle = 'rgba(' + C.accR + ',.9)'; ctx.lineWidth = 1.5; ctx.fillStyle = 'rgba(' + C.accR + ',.06)';
    rr(ctx, g.x0 - 12, cur.y - 13, g.x1 - g.x0 + 24, 26, 8); ctx.fill(); ctx.stroke(); ctx.lineWidth = 1;
    // finished answers travel to the agent as cards
    for (let i = cards.length - 1; i >= 0; i--) {
      const c = cards[i], u = (t - c.t) / 1.3;
      if (u >= 1) { cards.splice(i, 1); continue; }
      const e = 1 - Math.pow(1 - u, 3), x = c.x + (g.x0 - 60 - c.x) * e;
      ctx.fillStyle = 'rgba(' + C.accR + ',' + (1 - u) + ')'; rr(ctx, x - 9, c.y - 6, 18, 12, 3); ctx.fill();
    }
  });
})();

// ---------- ticker: what the worker reports ----------
(() => {
  const items = [
    ['lit-review-3', T('tk.0', 'answer saved, 18 412 chars, 2 pictures'), ''],
    ['backtest-ideas', T('tk.1', 'thinking, 7 min'), 'cool'],
    ['api-audit-2', T('tk.2', 'handoff: continuation brief ready'), ''],
    ['data-sources', T('tk.3', 'still answering, next try in 60 s'), 'bad'],
    ['risk-notes', T('tk.4', 'card rejected: belongs to the previous request'), 'bad'],
    ['paper-digest', T('tk.5', 'typing the prompt'), 'cool'],
    ['schema-review', T('tk.6', 'send not confirmed: nothing resent, check the chat'), 'bad'],
    ['pricing-study', T('tk.7', 'failed to load twice, back in 3 min'), 'bad'],
    ['edge-cases', T('tk.8', 'waiting for your agent'), '']
  ];
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const tr = $('#tickerTrack');
  tr.innerHTML = items.concat(items).concat(items).map(([a, b, k]) => '<span class="' + k + '"><b>' + a + '</b>' + esc(b) + '</span>').join('');
  if (!reduce && window.gsap) gsap.to(tr, { xPercent: -33.333, duration: 60, ease: 'none', repeat: -1 });
})();

// ---------- task path: pinned, scrubbed by scroll ----------
(() => {
  const cv = setup($('#pathCanvas')), { ctx } = cv;
  const label = {
    A: [T('path.nA', 'your agent'), 'Claude Code / Codex'], Q: ['inbox/', T('path.nQ', 'file queue')], B: ['bot.py', T('path.nB', 'one tab')],
    C: ['ChatGPT', T('path.nC', 'your subscription')], Rp: ['replies/', T('path.nR', 'Markdown + card')]
  };
  // two layouts in unit coordinates of the canvas; the path runs through node centres, nodes hide the inner parts
  const WIDE = {
    N: { A: [.03, .1, .21, .8], Q: [.31, .1, .16, .32], B: [.53, .1, .16, .32], C: [.76, .1, .21, .8], Rp: [.4, .58, .22, .32] },
    P: [[.24, .26], [.39, .26], [.61, .26], [.865, .26], [.865, .74], [.51, .74], [.24, .74]],
    S: [[0, 0], [0, 1], [1, 3], [3, 4], [4, 5], [5, 6]] // path span of each phase
  };
  const TALL = {
    N: { A: [.03, .02, .82, .2], Q: [.03, .28, .385, .17], B: [.465, .28, .385, .17], C: [.03, .51, .82, .25], Rp: [.03, .81, .82, .17] },
    P: [[.22, .2], [.22, .36], [.66, .36], [.66, .6], [.66, .9], [.95, .9], [.95, .12], [.85, .12]],
    S: [[0, 0], [0, 1], [1, 3], [3, 3], [3, 4], [4, 7]]
  };
  const ACTIVE = ['A', 'Q', 'B', 'C', 'Rp', 'A'];
  const others = [0, 2, 3, 4].map(i => ({ name: CHATS[i + 2], sp: .05 + i * .013, off: i * .23 }));
  let p = 0, pS = 0;
  // node content: compact boxes put the subtitle next to the title and use tighter lines
  const lines = (r, arr) => {
    const fit = Math.max(1, Math.floor((r.h - r.top - 6) / r.lh));
    ctx.font = '11px ' + MONO;
    arr.slice(-fit).forEach(([s, col], i) => { ctx.fillStyle = col; ctx.fillText(s, r.x + 12, r.y + r.top + 10 + i * r.lh); });
  };
  const drawNode = {
    A(r, t, ph, lp) {
      const cmd = 'send("lit-review-3", …)', L = [];
      if (ph === 0) L.push(['› ' + cmd.slice(0, Math.ceil(cmd.length * Math.min(1, lp * 1.6))), C.cool]);
      else {
        L.push(['› ' + cmd, C.dim], ['  ' + T('path.queued', 'queued'), C.dim]);
        if (ph < 5) L.push(['› wait()' + '.'.repeat(1 + Math.floor(t * 2) % 3), C.ink2]);
        else {
          L.push(['› wait()', C.dim]);
          if (lp > .25) L.push(['  ' + T('path.ready', '1 answer ready'), C.acc]);
          if (lp > .5) L.push(['› read("lit-review-3")', C.ink2]);
          if (lp > .75) L.push(['  ' + T('path.decide', 'next: send / handoff / dismiss'), C.ink]);
        }
      }
      lines(r, L);
    },
    Q(r, t, ph, lp) {
      const y = r.y + r.top - 4, fh = r.compact ? 15 : 20;
      for (let i = 0; i < 3; i++) { ctx.strokeStyle = C.line; rr(ctx, r.x + 12 + i * 22, y, 16, fh, 3); ctx.stroke(); }
      if (ph === 1 ? lp > .55 : ph === 2 && lp < .3) { ctx.fillStyle = C.cool; rr(ctx, r.x + 12 + 3 * 22, y, 16, fh, 3); ctx.fill(); }
      ctx.font = '11px ' + MONO; ctx.fillStyle = ph >= 2 ? C.dim : C.ink2;
      ctx.fillText(ph >= 2 ? '→ results/' : 'cmd.json', r.x + 12, y + fh + (r.compact ? 15 : 24));
    },
    B(r, t, ph, lp) {
      const y = r.y + r.top - 4, typing = ph === 2;
      ctx.strokeStyle = C.line; rr(ctx, r.x + 12, y, r.w - 24, 22, 6); ctx.stroke();
      ctx.font = '11px ' + MONO; ctx.fillStyle = typing ? C.cool : C.dim;
      ctx.fillText(typing ? 'lit-review-3' : CHATS[Math.floor(t * .7) % CHATS.length], r.x + 20, y + 15);
      if (typing) { ctx.fillStyle = C.cool; ctx.fillRect(r.x + 12, y + 28, (r.w - 24) * lp, 4); }
      if (y + 50 < r.y + r.h) { ctx.fillStyle = typing ? C.cool : C.dim; ctx.fillText(typing ? T('path.typing', 'typing, ~400/min') : T('path.visiting', 'in other chats'), r.x + 12, y + 48); }
    },
    C(r, t, ph, lp) {
      const all = [{ name: 'lit-review-3', me: true }, ...others];
      const rows = r.compact ? all.slice(0, 3) : all, gap = Math.min(34, (r.h - r.top - 8) / rows.length);
      rows.forEach((o, i) => {
        const y = r.y + r.top + 6 + i * gap, x = r.x + 12, W = r.w - 24;
        ctx.font = '10.5px ' + MONO; ctx.fillStyle = o.me ? C.ink : C.dim; ctx.fillText(o.name, x, y);
        ctx.fillStyle = 'rgba(' + C.dimR + ',.18)'; ctx.fillRect(x, y + 6, W, 4);
        const u = o.me ? (ph < 3 ? 0 : ph === 3 ? Math.min(1, lp * 1.25) : 1) : ((t * o.sp + o.off) % 1.3) / 1.3;
        if (o.me && ph === 2) { ctx.fillStyle = C.cool; ctx.fillRect(x, y + 6, W * .2 * lp, 4); }
        ctx.fillStyle = o.me ? (u >= 1 ? C.acc : C.ink) : 'rgba(' + C.inkR + ',.35)'; ctx.fillRect(x, y + 6, W * u, 4);
      });
      if (ph === 3 && lp > .82) {
        ctx.fillStyle = C.acc; ctx.font = '11px ' + MONO; const s = T('path.stable', 'stopped, stable ×2');
        if (r.compact) { ctx.textAlign = 'right'; ctx.fillText(s, r.x + r.w - 12, r.y + 20); ctx.textAlign = 'left'; } else ctx.fillText(s, r.x + 12, r.y + r.h - 14);
      }
    },
    Rp(r, t, ph, lp) {
      const L = [['0003.md', C.dim]];
      if (ph >= 4) { L.push(['0004.md', C.acc]); if (ph > 4 || lp > .45) L.push(['latest.json  verified ✓', C.ink2]); }
      lines(r, L);
    }
  };
  const render = t => {
    pS += (p - pS) * (reduce ? 1 : .12);
    const { w, h } = cv; ctx.clearRect(0, 0, w, h);
    const G = h > w * 1.05 ? TALL : WIDE, pad = 14;
    const M = (x, y) => [pad + x * (w - 2 * pad), pad + y * (h - 2 * pad)];
    const ph = Math.min(5, Math.floor(pS * 6)), lp = Math.min(1, pS * 6 - ph);
    const P = G.P.map(([x, y]) => M(x, y));
    const len = [0]; for (let i = 1; i < P.length; i++) len.push(len[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const at = s => {
      for (let i = 1; i < P.length; i++) if (s <= len[i]) { const u = (s - len[i - 1]) / (len[i] - len[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]; }
      return P[P.length - 1];
    };
    const [a, b] = G.S[ph], ease = lp * lp * (3 - 2 * lp), sNow = len[a] + (len[b] - len[a]) * ease;
    // full path, then the travelled part
    ctx.setLineDash([3, 6]); ctx.strokeStyle = 'rgba(' + C.dimR + ',.45)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = ph >= 4 ? C.acc : C.cool; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length && len[i - 1] < sNow; i++) { const q = len[i] <= sNow ? P[i] : at(sNow); ctx.lineTo(q[0], q[1]); }
    ctx.stroke(); ctx.lineWidth = 1;
    // nodes: opaque, so the path shows only between them
    ctx.textBaseline = 'alphabetic';
    for (const k in G.N) {
      const [nx, ny, nw, nh] = G.N[k], [x, y] = M(nx, ny), [x2, y2] = M(nx + nw, ny + nh);
      const r = { x, y, w: x2 - x, h: y2 - y }, on = ACTIVE[ph] === k;
      r.compact = r.h < 140; r.top = r.compact ? 34 : 56; r.lh = r.compact ? 16 : 18;
      rr(ctx, r.x, r.y, r.w, r.h, 12); ctx.fillStyle = C.bg; ctx.fill();
      if (on) { ctx.fillStyle = 'rgba(' + C.accR + ',.07)'; ctx.fill(); }
      ctx.strokeStyle = on ? C.acc : C.line; ctx.lineWidth = on ? 1.5 : 1; ctx.stroke(); ctx.lineWidth = 1;
      const [tt, st] = label[k];
      ctx.fillStyle = on ? C.acc : C.ink; ctx.font = '600 12px ' + MONO; ctx.fillText(tt, r.x + 12, r.y + 20);
      ctx.fillStyle = C.dim; ctx.font = '11px ' + MONO;
      if (r.compact) { if (r.w > 230) ctx.fillText(st, r.x + 20 + ctx.measureText(tt).width * 1.05, r.y + 20); }
      else ctx.fillText(st, r.x + 12, r.y + 36);
      ctx.save(); rr(ctx, r.x + 1, r.y + 1, r.w - 2, r.h - 2, 11); ctx.clip();
      drawNode[k](r, t, ph, lp); ctx.restore();
    }
    // the packet: a prompt going in, a card coming back
    if (ph !== 3) {
      const [x, y] = at(sNow), card = ph >= 4;
      ctx.shadowColor = card ? C.acc : C.cool; ctx.shadowBlur = 16;
      ctx.fillStyle = card ? C.acc : C.cool; rr(ctx, x - 13, y - 8, 26, 16, 4); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(' + C.bgR + ',.65)'; ctx.fillRect(x - 8, y - 3, 16, 2); ctx.fillRect(x - 8, y + 1, 10, 2);
    }
  };
  loop($('#path'), render);
  const txt = $('#pathText'), lis = $$('#pathLegend li');
  const msgs = [
    T('path.m0', 'Your agent writes the task and calls send(). That is the only way anything reaches a chat.'),
    T('path.m1', 'The MCP server drops the command into a file queue. It never touches the browser itself.'),
    T('path.m2', 'The one browser worker picks it up, opens the chat in its single tab and types the prompt.'),
    T('path.m3', 'The chat thinks for minutes. The worker leaves and looks after other chats.'),
    T('path.m4', 'Once the answer stops changing, it is saved as Markdown with a short card.'),
    T('path.m5', 'wait() returns the card. Your agent reads the answer and decides the next step. In manual mode, the default, nothing else is sent.')
  ];
  let shown = -1;
  const setP = v => {
    p = v;
    const idx = Math.min(5, Math.floor(v * 6));
    if (idx !== shown) { shown = idx; txt.textContent = msgs[idx]; }
    lis.forEach((l, i) => { l.classList.toggle('on', i <= idx); l.classList.toggle('now', i === idx); });
  };
  setP(0);
  if (window.ScrollTrigger && !reduce) ScrollTrigger.create({ trigger: '#path', start: 'top top', end: 'bottom bottom', onUpdate: s => setP(Math.min(.999, s.progress * 1.12)) });
  else setP(.999);
})();

// ---------- verify: three cases, checked one by one ----------
(() => {
  const rows = $$('#checks li'), vd = $('#verdict'), btns = $$('.scen button');
  const ok = T('ver.ok', 'ok'), found = T('ver.found', 'found'), missing = T('ver.missing', 'not found');
  const CASES = {
    fresh: { s: ['ok', 'ok', 'ok', 'ok', 'ok'], v: [ok, '18 412 = 18 412', 'u-0041 ' + found, '9c1e04… =', 'r-7f3a = r-7f3a'],
      r: ['ok', T('ver.r0', 'Counted'), T('ver.r0d', 'Saved to replies/ and handed to your agent by wait().')] },
    stale: { s: ['ok', 'ok', 'ok', 'ok', 'bad'], v: [ok, '9 870 = 9 870', 'u-0041 ' + found, '9c1e04… =', 'r-52c0 ≠ r-7f3a'],
      r: ['bad', T('ver.r1', 'Rejected'), T('ver.r1d', 'This answer belongs to the previous request. The worker keeps waiting for yours.')] },
    unsent: { s: ['ok', 'ok', 'hold', 'skip', 'skip'], v: [ok, '9 870 = 9 870', 'u-0041 ' + missing, '–', '–'],
      r: ['hold', T('ver.r2', 'Held'), T('ver.r2d', 'Nothing is resent. Your agent is told to look at the chat before anything else happens.')] }
  };
  const MARK = { ok: '✓', bad: '✕', hold: '?', skip: '', run: '', idle: '' };
  let timer = 0, run = 0;
  const set = (li, s, v) => { li.dataset.s = s; li.querySelector('.st').textContent = MARK[s]; li.querySelector('.val').textContent = v || ''; };
  function play(name) {
    const c = CASES[name], id = ++run; clearTimeout(timer);
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.case === name)));
    rows.forEach(li => set(li, 'idle'));
    vd.dataset.v = 'wait'; vd.querySelector('b').textContent = T('ver.wait', 'Checking…'); vd.querySelector('span').textContent = '';
    const finish = () => { vd.dataset.v = c.r[0]; vd.querySelector('b').textContent = c.r[1]; vd.querySelector('span').textContent = c.r[2]; };
    if (reduce) { rows.forEach((li, i) => set(li, c.s[i], c.v[i])); finish(); return; }
    let i = 0;
    const step = () => {
      if (id !== run) return;
      if (i >= rows.length) { finish(); return; }
      if (c.s[i] === 'skip') { set(rows[i], 'skip', c.v[i]); i++; timer = setTimeout(step, 120); return; }
      set(rows[i], 'run');
      timer = setTimeout(() => { if (id !== run) return; set(rows[i], c.s[i], c.v[i]); i++; timer = setTimeout(step, 160); }, 420);
    };
    step();
  }
  btns.forEach(b => b.addEventListener('click', () => play(b.dataset.case)));
  let started = false;
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; play('fresh'); } }, { threshold: .35 }).observe($('#verify'));
})();

// ---------- pacing: ten minutes of one tab and six chats ----------
(() => {
  const cv = setup($('#tlCanvas')), { ctx } = cv;
  const R = rng(5), K = 6, SPAN = 600, GAP = 25;
  const names = CHATS.slice(0, K);
  const chats = names.map(() => ({ think: [], type: [], done: [], want: 8 + R() * 220 }));
  chats.forEach(c => { c.think.push([-60, c.want - 12]); c.done.push(c.want - 12); });
  const tab = [], sends = [];
  let free = 0, lastSend = -GAP;
  for (let guard = 0; guard < 60; guard++) {
    let k = -1; chats.forEach((c, i) => { if (k < 0 || c.want < chats[k].want) k = i; });
    const c = chats[k], dur = (120 + R() * 300) / 400 * 60;
    let start = Math.max(free, c.want);
    if (start + dur < lastSend + GAP) start = lastSend + GAP - dur;
    if (start > SPAN) break;
    const end = start + dur;
    c.type.push([start, end]); tab.push([start, end, k]); sends.push(end);
    lastSend = end; free = end + 3;
    const fin = end + 70 + R() * 200;
    c.think.push([end, fin]); c.done.push(fin); c.want = fin + 6 + R() * 24;
  }
  let t0 = null;
  loop($('#pacing'), t => {
    if (t0 == null) t0 = t;
    const { w, h } = cv; ctx.clearRect(0, 0, w, h);
    const left = w < 560 ? 96 : 124, right = 12, top = 10, bottom = 30, rows = K + 1;
    const rh = (h - top - bottom) / rows, X = s => left + (s / SPAN) * (w - left - right);
    const head = reduce ? SPAN : Math.min(SPAN, ((t - t0) * 32) % (SPAN + 90));
    const clip = (a, b) => [Math.max(0, a), Math.min(head, b)];
    ctx.font = '11px ' + MONO; ctx.textBaseline = 'middle';
    // rows
    for (let r = 0; r < rows; r++) {
      const y = top + rh * r + rh / 2;
      ctx.fillStyle = r === 0 ? C.ink : C.dim; ctx.fillText(r === 0 ? T('pace.tab', 'the tab') : names[r - 1], 0, y);
      ctx.fillStyle = 'rgba(' + C.dimR + ',.14)'; ctx.fillRect(left, y, w - left - right, 1);
    }
    // chats: thinking, typing, finished answers
    chats.forEach((c, i) => {
      const y = top + rh * (i + 1) + rh / 2;
      ctx.fillStyle = 'rgba(' + C.dimR + ',.38)';
      c.think.forEach(([a, b]) => { const [u, v] = clip(a, b); if (v > u) ctx.fillRect(X(u), y - 4, X(v) - X(u), 8); });
      ctx.fillStyle = C.cool;
      c.type.forEach(([a, b]) => { const [u, v] = clip(a, b); if (v > u) ctx.fillRect(X(u), y - 5, Math.max(2, X(v) - X(u)), 10); });
      ctx.fillStyle = C.acc;
      c.done.forEach(d => { if (d >= 0 && d <= head) { ctx.beginPath(); ctx.arc(X(d), y, 4, 0, TAU); ctx.fill(); } });
    });
    // the tab: one chat at a time
    const yT = top + rh / 2;
    tab.forEach(([a, b, k]) => {
      const [u, v] = clip(a, b); if (v <= u) return;
      ctx.fillStyle = 'rgba(' + C.inkR + ',.85)'; ctx.fillRect(X(u), yT - 5, Math.max(2, X(v) - X(u)), 10);
      if (head > a) { const yc = top + rh * (k + 1) + rh / 2; ctx.strokeStyle = 'rgba(' + C.inkR + ',.18)'; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X(u), yT + 6); ctx.lineTo(X(u), yc - 6); ctx.stroke(); ctx.setLineDash([]); }
    });
    // sends on the time axis; the closest pairs are labeled with their gap
    const yA = h - bottom + 8;
    ctx.fillStyle = 'rgba(' + C.dimR + ',.4)'; ctx.fillRect(left, yA, w - left - right, 1);
    ctx.textBaseline = 'top'; ctx.fillStyle = C.dim;
    for (let m = 0; m <= 10; m += 2) { const x = X(m * 60); ctx.fillRect(x, yA, 1, 4); ctx.fillText(m + (m ? 'm' : ''), x - (m ? 8 : 0), yA + 7); }
    sends.forEach((s, i) => {
      if (s > head) return;
      ctx.fillStyle = C.cool; ctx.fillRect(X(s) - 1, yA - 7, 2, 7);
      const g = i ? s - sends[i - 1] : 99;
      if (g < 32 && w > 700) { ctx.fillStyle = C.ink2; ctx.textBaseline = 'bottom'; ctx.fillText(Math.round(g) + ' s', X(sends[i - 1]) + 2, yA - 9); ctx.textBaseline = 'top'; }
    });
    // playhead
    if (head < SPAN) { ctx.fillStyle = 'rgba(' + C.accR + ',.7)'; ctx.fillRect(X(head), top, 1.5, h - top - bottom + 8); }
  });
})();

// ---------- scroll choreography ----------
if (window.gsap && window.ScrollTrigger && !reduce) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('#heroTitle span', { yPercent: 110, opacity: 0, duration: 1.1, stagger: .12, ease: 'expo.out', delay: .3 });
  gsap.from('#heroLead', { y: 30, opacity: 0, duration: 1, delay: .8, ease: 'power3.out' });
  gsap.from('.hero-cta, .kicker[data-split-fade]', { y: 20, opacity: 0, duration: .9, delay: 1.1, stagger: .1 });
  gsap.to('.hero-inner', { yPercent: -12, opacity: .2, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // problem statement: word-by-word scrub
  const th = $('.reveal-words');
  th.innerHTML = th.textContent.trim().split(/\s+/).map(w => '<span class="w">' + w + '</span>').join(' ');
  gsap.to('.reveal-words .w', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '#thesis', start: 'top 70%', end: 'bottom 55%', scrub: true } });

  // limits: each worker claim locks onto what the agent does instead
  $('#limits').classList.add('ab-armed');
  $$('.ab-pair').forEach((p, i) => ScrollTrigger.create({ trigger: p, start: 'top 80%', onEnter: () => setTimeout(() => p.classList.add('in'), i * 90) }));

  // backoff ladder fills step by step
  const lis = $$('#ladder li');
  gsap.fromTo('#ladderFill', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#ladder', start: 'top 85%', end: 'top 40%', scrub: .4 },
    onUpdate() { const q = this.progress(); lis.forEach((li, i) => li.classList.toggle('lit', q >= i / (lis.length - 1) - .01)); } });

  $$('.h-big').forEach(h => { if (!h.closest('.pin-stage')) gsap.from(h, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }); });
  gsap.from('.refs li', { x: -30, opacity: 0, duration: .7, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: '.refs', start: 'top 85%' } });
} else {
  $$('.ab-pair').forEach(p => p.classList.add('in'));
  $('#ladderFill').style.transform = 'scaleX(1)';
  $$('#ladder li').forEach(li => li.classList.add('lit'));
}
})();
