/* Voyage enchaîné : une vidéo en fond de toute la page.
   Le scroll est découpé en chapitres : chaque section cale le début de son chapitre vidéo.
   Même standard que scrub.js : Blob streamé + anneau, lerp normalisé dt, seeks verrouillés,
   écritures DOM delta, 5 portes live, complet sans vidéo. */
(() => {
  const bgEl = document.querySelector('.bg');
  if (!bgEl) return;
  const CFG = JSON.parse(bgEl.dataset.voyage); // { video, bytes, poster, chapters:[t0,t1,t2,t3,tEnd] }
  const bg = bgEl;
  const video = bg.querySelector('video');
  const ring = bg.querySelector('.ring');
  const posterLayer = bg.querySelector('.poster');
  const stills = [...bg.querySelectorAll('.still')];
  const hero = document.querySelector('.v-hero');
  const chapterEls = [...document.querySelectorAll('[data-chapter]')];
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const smoothstep = (p, e0, e1) => { const t = clamp((p - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

  /* ── Bandes du hero (mêmes règles que scrub.js) ── */
  const bands = [...hero.querySelectorAll('.band[data-a]')].map((el) => ({ el, a: +el.dataset.a, b: +el.dataset.b, op: -1, k: -1, on: null }));
  function rng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  bands.forEach((band, bi) => {
    const r = rng(77 + bi * 31);
    band.el.querySelectorAll('[data-split]').forEach((node) => {
      const text = node.textContent;
      const sr = document.createElement('span'); sr.className = 'vh'; sr.textContent = text;
      const vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
      const words = text.split(/(\s+)/); const n = words.filter((w) => w.trim()).length || 1; let wi = 0;
      words.forEach((w) => {
        if (!w.trim()) { vis.appendChild(document.createTextNode(w)); return; }
        const ws = document.createElement('span'); ws.className = 'w';
        ws.style.setProperty('--th', ((wi++ / n) * 0.5 + r() * 0.04).toFixed(3));
        ws.textContent = w; vis.appendChild(ws);
      });
      node.textContent = ''; node.append(sr, vis);
    });
  });
  let loadK = 0, moving = null;
  const heroP = () => { const range = hero.offsetHeight - innerHeight; return range > 0 ? clamp(scrollY / range, 0, 1) : 0; };
  function updateCaptions(p) {
    const mv = p > 0.03; if (mv !== moving) { hero.classList.toggle('is-moving', mv); moving = mv; }
    bands.forEach((band, i) => {
      const { a, b } = band, f = Math.min(0.03, (b - a) / 3);
      const op = +((i === 0 ? 1 : smoothstep(p, a, a + f)) * (i === bands.length - 1 ? 1 : 1 - smoothstep(p, b - f, b))).toFixed(3);
      let k = clamp((p - a) / Math.min(0.04, (b - a) * 0.35), 0, 1); if (i === 0) k = Math.max(k, loadK); k = +k.toFixed(3);
      if (Math.abs(op - band.op) > 0.004) { band.el.style.opacity = op; band.op = op; }
      if (Math.abs(k - band.k) > 0.008 || (k === 1 && band.k !== 1)) { band.el.style.setProperty('--k', k); band.k = k; }
      const on = op > 0.5; if (on !== band.on) { band.el.classList.toggle('is-on', on); band.on = on; }
    });
  }

  /* ── Carte scroll → temps vidéo, par chapitres ── */
  let anchors = [];
  function buildAnchors() {
    const ch = CFG.chapters, maxY = document.documentElement.scrollHeight - innerHeight;
    const top = (el) => el.getBoundingClientRect().top + scrollY;
    anchors = [[0, ch[0]]];
    chapterEls.forEach((el) => {
      const i = +el.dataset.chapter;
      const y = i === 1 ? top(el) - innerHeight : top(el) - innerHeight * 0.5;
      anchors.push([clamp(y, anchors[anchors.length - 1][0] + 1, maxY), ch[i]]);
    });
    anchors.push([Math.max(maxY, anchors[anchors.length - 1][0] + 1), ch[ch.length - 1]]);
  }
  function timeAt(y) {
    for (let i = 1; i < anchors.length; i++) {
      const [y0, t0] = anchors[i - 1], [y1, t1] = anchors[i];
      if (y <= y1) return t0 + (t1 - t0) * clamp((y - y0) / (y1 - y0), 0, 1);
    }
    return anchors[anchors.length - 1][1];
  }

  /* ── Seeks verrouillés + boucle qui se repose ── */
  let seekBusy = false, pendingTime = null;
  function requestSeek(t) { if (!video.duration) return; t = Math.min(t, video.duration - 0.02); if (seekBusy) { pendingTime = t; return; } seekBusy = true; video.currentTime = t; }
  video.addEventListener('seeked', () => { seekBusy = false; if (pendingTime !== null) { const t = pendingTime; pendingTime = null; requestSeek(t); } });
  video.addEventListener('error', () => { seekBusy = false; pendingTime = null; failVideo(); });
  let target = 0, shown = 0, rafId = null, last = 0;
  function tick(now) {
    const dt = Math.min(100, now - (last || now)); last = now;
    shown += (target - shown) * (1 - Math.pow(1 - 0.14, dt / 16.667));
    if (Math.abs(target - shown) < 0.002) { shown = target; rafId = null; last = 0; } else rafId = requestAnimationFrame(tick);
    requestSeek(shown);
  }
  function onScroll() {
    target = timeAt(scrollY);
    updateCaptions(heroP());
    if (rafId === null) rafId = requestAnimationFrame(tick);
  }

  /* ── Chargement ── */
  let inited = false;
  function initOnce() {
    if (inited) return; inited = true;
    posterLayer.style.backgroundImage = `url('${CFG.poster}')`;
    let started = false;
    const start = () => { if (started) return; started = true; loadBlob().catch(failVideo); };
    const img = new Image(); img.onload = start; img.onerror = start; img.src = CFG.poster; setTimeout(start, 4000);
    const t0 = performance.now();
    const ramp = (now) => { const x = clamp((now - t0) / 1400, 0, 1); loadK = 1 - Math.pow(1 - x, 3); updateCaptions(heroP()); if (x < 1) requestAnimationFrame(ramp); };
    requestAnimationFrame(ramp);
  }
  async function loadBlob() {
    if (location.protocol === 'file:') throw new Error('file://');
    const ctrl = new AbortController(); let wd = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(CFG.video, { priority: 'low', signal: ctrl.signal });
    if (!res.ok) throw new Error(res.status);
    const total = Number(res.headers.get('Content-Length')) || CFG.bytes;
    const reader = res.body.getReader(); const chunks = []; let got = 0, lr = 0;
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      clearTimeout(wd); wd = setTimeout(() => ctrl.abort(), 20000);
      chunks.push(value); got += value.length;
      const fr = Math.min(1, got / total), now = performance.now();
      if (now - lr > 100 || fr === 1) { lr = now; ring.style.setProperty('--ld', Math.round(126 * (1 - fr))); }
    }
    clearTimeout(wd); ring.style.setProperty('--ld', 0);
    video.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' })); video.load();
    video.addEventListener('canplay', () => { buildAnchors(); shown = target = timeAt(scrollY); requestSeek(shown); bg.classList.add('video-ready'); }, { once: true });
  }
  function failVideo() { if (ring.isConnected) ring.remove(); video.style.display = 'none'; setStaticMode(true); }

  /* ── Images fixes par chapitre (mobile, mouvement réduit, vidéo absente) ── */
  let staticMode = false;
  const sio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!staticMode || !e.isIntersecting) return;
    const i = +e.target.dataset.still; stills.forEach((s, j) => s.classList.toggle('on', j === i));
  }), { rootMargin: '-45% 0px -45% 0px' });
  document.querySelectorAll('[data-still]').forEach((el) => sio.observe(el));
  function setStaticMode(on) {
    staticMode = on;
    if (on) { stills.forEach((s) => { if (!s.style.backgroundImage) s.style.backgroundImage = `url('${s.dataset.src}')`; }); stills[0].classList.add('on'); }
    else stills.forEach((s) => s.classList.remove('on'));
  }

  /* ── 5 portes en direct ── */
  const GATES = [
    '(max-width: 720px)',
    '(orientation: portrait) and (max-width: 1024px)',
    '(orientation: portrait) and (pointer: coarse)',
    '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
    '(prefers-reduced-motion: reduce)',
  ];
  let scrubOn = false;
  function enable() {
    if (scrubOn) return; scrubOn = true; setStaticMode(false); initOnce(); buildAnchors();
    addEventListener('scroll', onScroll, { passive: true });
    bands.forEach((b) => { b.op = -1; b.k = -1; b.on = null; }); onScroll();
  }
  function disable() {
    if (!scrubOn && staticMode) return; scrubOn = false;
    removeEventListener('scroll', onScroll); if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    setStaticMode(true);
  }
  const apply = () => (GATES.some((q) => matchMedia(q).matches) ? disable() : enable());
  const MQLS = GATES.map((q) => matchMedia(q)); MQLS.forEach((m) => m.addEventListener('change', apply));
  addEventListener('resize', () => { if (scrubOn) { buildAnchors(); onScroll(); } });

  /* ── Page : apparitions, compteurs, timeline ── */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target); const g = e.target.closest('.grp'); if (g) setTimeout(() => g.classList.add('done'), 1400); }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));
  const counters = [...document.querySelectorAll('[data-count]')];
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, t0 = performance.now(); let lastV = '';
    if (reduced.matches) { el.textContent = end; return; }
    const step = (now) => { const t = Math.min(1, (now - t0) / 1800), v = String(Math.round(end * (1 - Math.pow(1 - t, 3)))); if (v !== lastV) { el.textContent = v; lastV = v; } if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { rootMargin: '0px 0px -15% 0px' });
  counters.forEach((c) => { c.textContent = reduced.matches ? c.dataset.count : '0'; cio.observe(c); });
  const tl = document.querySelector('.timeline'), items = [...document.querySelectorAll('.tl-item')]; let tlLast = -1;
  function updateTimeline() {
    if (!tl) return;
    if (reduced.matches) { tl.style.setProperty('--tl', 1); items.forEach((it) => it.classList.add('is-lit')); return; }
    const r = tl.getBoundingClientRect(), line = innerHeight * 0.65, p = +clamp((line - r.top) / r.height, 0, 1).toFixed(3);
    if (p !== tlLast) { tl.style.setProperty('--tl', p); tlLast = p; }
    items.forEach((it) => { const lit = it.getBoundingClientRect().top < line; if (lit !== it._lit) { it.classList.toggle('is-lit', lit); it._lit = lit; } });
  }
  addEventListener('scroll', () => requestAnimationFrame(updateTimeline), { passive: true });
  reduced.addEventListener('change', () => { tlLast = -1; updateTimeline(); document.querySelectorAll('.rv').forEach((el) => el.classList.add('in')); counters.forEach((c) => (c.textContent = c.dataset.count)); apply(); });
  updateTimeline();

  /* ── Voile blanc : les nuages deviennent la page pendant les projets ── */
  const whiteout = bg.querySelector('.whiteout'), lightSec = document.querySelector('.chapter--light');
  let wLast = -1, wOn = null;
  function updateWhiteout() {
    const r = lightSec.getBoundingClientRect(), h = innerHeight;
    const enter = smoothstep(h - r.top, h * 0.2, h * 0.75), exit = smoothstep(r.bottom, h * 0.72, h * 1.15);
    const w = +(Math.min(enter, exit) * 0.9).toFixed(3);
    if (Math.abs(w - wLast) > 0.004) { whiteout.style.opacity = w; wLast = w; }
    const on = w > 0.45; if (on !== wOn) { document.body.classList.toggle('is-white', on); wOn = on; }
  }
  addEventListener('scroll', () => requestAnimationFrame(updateWhiteout), { passive: true });
  addEventListener('resize', updateWhiteout);
  updateWhiteout();

  const header = document.querySelector('.site-header');
  new IntersectionObserver(([e]) => header.classList.toggle('is-solid', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(document.querySelector('.hero-end'));
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  apply();
})();
