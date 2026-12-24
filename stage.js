// Fonas: 8-ojo dešimtmečio televizijos studija (saulės spinduliai, arkos, užuolaidos, lemputės) ir efektų sluoksnis
const Stage = (() => {
 const cv = document.getElementById('stage'), fx = document.getElementById('fx'), g = cv.getContext('2d'), x = fx.getContext('2d');
 let W, H, S, P = [], arch, curt, cur = [255, 171, 31], tgt = cur, energy = .4, eT = .4, t0 = 0, dirty = false, last = 0, rain = 0, flash = 0, flashC = '';
 const MOOD = { blue: [[255, 190, 80], .35], play: [[255, 171, 31], .3], hot: [[244, 88, 63], .8], good: [[80, 220, 130], 1], bad: [[225, 30, 50], .75], steal: [[214, 70, 190], .9], gold: [[255, 214, 90], 1] };
 const layer = f => { const c = document.createElement('canvas'); c.width = W; c.height = H; f(c.getContext('2d')); return c; };
 function size() {
  const w = innerWidth, h = innerHeight; S = Math.min(1, 1100 / Math.max(w, h)); W = cv.width = Math.round(w * S); H = cv.height = Math.round(h * S);
  const d = Math.min(1.5, 1600 / Math.max(w, h)); fx.width = Math.round(w * d); fx.height = Math.round(h * d);
  const R = Math.max(W * .5, H * .62), cx = W / 2, cy = H * .8;
  arch = layer(b => { ['#f4583f', '#ff8f1f', '#ffc43d', '#fff1d0', '#0e6f69'].forEach((c, i) => { b.fillStyle = c; b.beginPath(); b.arc(cx, cy, R * (1 - i * .07), Math.PI, 0); b.fill(); }); b.globalCompositeOperation = 'destination-out'; b.beginPath(); b.arc(cx, cy, R * .69, Math.PI, 0); b.fill(); });
  curt = layer(b => { // užuolaidos šonuose ir grindys
   let q = b.createLinearGradient(0, cy, 0, H); q.addColorStop(0, '#7a2414'); q.addColorStop(1, '#30100f'); b.fillStyle = q; b.fillRect(0, cy, W, H - cy); b.fillStyle = '#ffc43d'; b.fillRect(0, cy, W, Math.max(2, H * .006));
   const cw = W * .15, n = 7; for (const m of [0, 1]) { b.save(); if (m) { b.translate(W, 0); b.scale(-1, 1); } for (let i = n - 1; i >= 0; i--) { const px = i * cw / n, z = cw / n * 1.25; q = b.createLinearGradient(px, 0, px + z, 0); q.addColorStop(0, '#5e0f1e'); q.addColorStop(.45, '#b3202c'); q.addColorStop(1, '#470a18'); b.fillStyle = q; b.beginPath(); b.moveTo(px, 0); b.lineTo(px + z, 0); b.quadraticCurveTo(px + z * .8 - i * 2, H * .5, px * .82 + z, H * .9); b.lineTo(px * .82, H * .9); b.quadraticCurveTo(px * .9, H * .5, px, 0); b.fill(); } b.restore(); }
   for (let i = 0; i < 9; i++) { const z = W / 9, px = i * z; q = b.createLinearGradient(0, 0, 0, H * .13); q.addColorStop(0, '#6b1120'); q.addColorStop(1, '#c62a33'); b.fillStyle = q; b.beginPath(); b.moveTo(px, 0); b.quadraticCurveTo(px + z / 2, H * .17, px + z, 0); b.fill(); b.strokeStyle = '#ffc43d'; b.lineWidth = Math.max(2, H * .006); b.beginPath(); b.moveTo(px, 0); b.quadraticCurveTo(px + z / 2, H * .17, px + z, 0); b.stroke(); }
   q = b.createRadialGradient(cx, H * .55, H * .3, cx, H * .55, W * .7); q.addColorStop(0, '#04201f00'); q.addColorStop(1, '#041a1acc'); b.fillStyle = q; b.fillRect(0, 0, W, H); });
 }
 function draw(ms) {
  requestAnimationFrame(draw); if (ms - last < 30) return; const dt = Math.min(.06, (ms - last) / 1000); last = ms; t0 += dt * (.5 + energy);
  cur = cur.map((v, i) => v + (tgt[i] - v) * Math.min(1, dt * 4)); energy += (eT - energy) * Math.min(1, dt * 3);
  const rgb = cur.map(v => v | 0).join(), cx = W / 2, cy = H * .8, L = Math.hypot(W, H), R = Math.max(W * .5, H * .62);
  g.fillStyle = '#0b5551'; g.fillRect(0, 0, W, H); g.fillStyle = '#0e6963'; const a0 = t0 * .06; g.beginPath(); for (let i = 0; i < 18; i++) { const a = a0 + i * Math.PI / 9; g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); g.lineTo(cx + Math.cos(a + .1745) * L, cy + Math.sin(a + .1745) * L); } g.fill();
  g.drawImage(arch, 0, 0); g.fillStyle = `rgba(${rgb},${.1 + energy * .28})`; g.fillRect(0, 0, W, H); g.drawImage(curt, 0, 0);
  for (let i = 0; i <= 44; i++) { const a = Math.PI * (1 + i / 44), p = Math.max(0, Math.sin(t0 * 5 - i * .7)), px = cx + Math.cos(a) * R * 1.03, py = cy + Math.sin(a) * R * 1.03; g.fillStyle = `rgba(255,${p > .6 ? 250 : 190},${p > .6 ? 220 : 90},${.35 + p * .65})`; g.beginPath(); g.arc(px, py, W * .0032 + p * W * .0016, 0, 7); g.fill(); }
  g.fillStyle = `rgba(${rgb},${.12 + .2 * energy})`; g.beginPath(); g.ellipse(cx, H * .93, W * .4, H * .06, 0, 0, 7); g.fill();
  parts(dt);
 }
 function parts(dt) {
  if (rain > 0) { rain -= dt; if (P.length < 260) for (let i = 0; i < 4; i++) P.push({ k: Math.random() < .6 ? 'coin' : 'conf', x: Math.random(), y: -.05, vx: (Math.random() - .5) * .1, vy: .2 + Math.random() * .25, r: Math.random() * 6, s: .7 + Math.random() * .7, l: 4, c: pal() }); if (Math.random() < dt * 1.6) firework(); }
  if (!P.length && flash <= 0) { if (dirty) { x.clearRect(0, 0, fx.width, fx.height); dirty = false; } return; }
  dirty = true; const w = fx.width, h = fx.height, m = Math.max(w, h); x.clearRect(0, 0, w, h);
  if (flash > 0) { x.globalAlpha = flash; x.fillStyle = flashC; x.fillRect(0, 0, w, h); flash -= dt * 1.6; }
  P = P.filter(p => (p.l -= dt) > 0 && p.y < 1.1);
  for (const p of P) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6; const a = Math.min(1, p.l * 1.5); x.globalAlpha = a; const px = p.x * w, py = p.y * h;
   if (p.k == 'spark') { p.vx *= .97; p.vy = p.vy * .97 + dt * .25; x.fillStyle = p.c; x.beginPath(); x.arc(px, py, m * .0022 * p.s, 0, 7); x.fill(); x.globalAlpha = a * .35; x.beginPath(); x.arc(px, py, m * .006 * p.s, 0, 7); x.fill(); }
   else if (p.k == 'coin') { p.vy += dt * .35; const q = Math.abs(Math.cos(p.r)), z = m * .011 * p.s; x.fillStyle = '#b86c08'; x.beginPath(); x.ellipse(px + 1.5, py, z * q + 1, z, 0, 0, 7); x.fill(); x.fillStyle = q > .8 ? '#fff0b0' : '#ffc93d'; x.beginPath(); x.ellipse(px, py, z * q, z, 0, 0, 7); x.fill(); }
   else { p.vy += (.35 - p.vy) * dt; x.save(); x.translate(px, py); x.rotate(p.r * .5); x.scale(1, Math.cos(p.r * 1.3)); x.fillStyle = p.c; const z = m * .008 * p.s; x.fillRect(-z, -z * .5, z * 2, z); x.restore(); } }
  x.globalAlpha = 1;
 }
 const pal = () => ['#ffc43d', '#f4583f', '#2ec4b6', '#fff1d0', '#ff8f1f'][Math.random() * 5 | 0];
 function burst(n, px, py, k, v) { const as = innerWidth / innerHeight, c = pal(); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = v * (.3 + Math.random() * .7); P.push({ k, x: px, y: py, vx: Math.cos(a) * s / as, vy: Math.sin(a) * s - (k == 'spark' ? 0 : v * .5), r: Math.random() * 6, s: .6 + Math.random() * .8, l: k == 'spark' ? .7 + Math.random() * .7 : 3, c: k == 'spark' ? (Math.random() < .3 ? '#fff' : c) : pal() }); } }
 const firework = () => burst(60, .12 + Math.random() * .76, .1 + Math.random() * .35, 'spark', .7);
 addEventListener('resize', size); size(); requestAnimationFrame(draw);
 const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
 return { mood(m) { [tgt, eT] = MOOD[m]; }, flash(c = '#fff', v = .8) { if (!calm) { flash = v; flashC = c; } }, win() { burst(80, .5, .55, 'conf', 1.1); burst(40, .5, .55, 'coin', 1); firework(); firework(); }, firework, sparks(px, py) { burst(26, px, py, 'spark', .4); }, rain(s) { rain = s; }, clear() { rain = 0; P = []; } };
})();
