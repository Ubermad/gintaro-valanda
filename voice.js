// Vedėjo balsas: iš anksto įrašyti failai ir burnos judesiai pagal garsą.
// marks.js (sukuria tools/record.mjs): MARKS['h-good-0'] = trukmė; MARKS['q-0-0-0'] = [klausimas nuo, iki, atsakymai nuo, A, B, C, D pradžios, iki, faktas nuo, iki]
const Voice = (() => {
 const cache = new Map(), M = typeof MARKS === 'undefined' ? {} : MARKS; let cur = null, an, buf, open_ = 0, wide = .5, seen = [];
 // Įrašai guli penkiuose failuose. Fone jie parsiunčiami visi, o skubi replika, kol failo dar nėra, paimama atskirai (Range).
 const packs = {}, whole = {}; let err = '';
 const need = r => { if (!r.ok) throw Error('HTTP ' + r.status); return r; }, url = k => `voice/pack-${k}.mp3`;
 // parsiuntimo eiga: gauti baitai pagal failą, visas dydis žinomas iš PACK
 const got = {}, size = {}; let gaveUp = false, tell = () => {}; if (typeof PACK !== 'undefined') for (const [k, , z] of Object.values(PACK)) size[k] = Math.max(size[k] || 0, z);
 const total = Object.values(size).reduce((a, b) => a + b, 0), progress = () => ({ part: total ? Object.keys(size).reduce((a, k) => a + (whole[k] ? size[k] : Math.min(got[k] || 0, size[k])), 0) / total : 0, ready: Object.keys(size).every(k => whole[k]), failed: gaveUp });
 async function read(r, k) { if (!r.body?.getReader) return r.arrayBuffer(); const rd = r.body.getReader(), a = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; a.push(value); got[k] = n += value.length; tell(progress()); } const o = new Uint8Array(n); n = 0; for (const x of a) { o.set(x, n); n += x.length; } if (n < size[k]) throw Error('nepilnas failas'); return o.buffer; }
 const pack = k => packs[k] ??= fetch(url(k)).then(need).then(r => read(r, k)).then(b => whole[k] = b).catch(e => { delete packs[k]; throw e; });
 // Failo pradžioje gali būti pridėta kilmės žyma (C2PA), todėl vietos skaičiuojamos nuo failo galo: pradžia = failo dydis − įrašų dydis. Pirmo įrašo antraštėje yra pati žyma, todėl jis imamas nuo nulio
 const base = {}, range = (k, a, z) => fetch(url(k), { headers: { Range: `bytes=${a}-${z - 1}` } }).then(need);
 const bytes = async id => { const [k, a, z] = PACK[id];
  if (!whole[k]) { const r = await (base[k] ??= range(k, 0, 1).then(async r => r.status === 206 ? +r.headers.get('content-range').split('/')[1] - size[k] : (whole[k] = await r.arrayBuffer(), 0)).catch(e => { delete base[k]; throw e; })); if (!whole[k] && r >= 0) { const x = await range(k, a && r + a, r + z); if (x.status === 206) return x.arrayBuffer(); whole[k] = await x.arrayBuffer(); } if (!whole[k]) await pack(k); }
  const o = whole[k].byteLength - size[k]; return whole[k].slice(a && o + a, o + z); };
 async function preload(f) { if (f) tell = f; gaveUp = false; tell(progress()); for (const k of ['h', 0, 1, 2, 3]) for (let n = 0; n < 4 && !whole[k]; n++) { await pack(k).catch(e => { err = `pack-${k}: ${e.message || e}`; return new Promise(r => setTimeout(r, 2500)); }); tell(progress()); } gaveUp = !progress().ready; tell(progress()); }
 const decode = b => new Promise((ok, no) => { const h = new Uint8Array(b, 0, 3); if (h[0] !== 73 || h[1] !== 68 || h[2] !== 51) return no(Error('ne ta vieta')); Snd.ctx.decodeAudioData(b, ok, e => no(e || Error('decode'))); });
 const load = id => { if (!(id in M)) return Promise.resolve(null); if (!cache.has(id)) { cache.set(id, bytes(id).then(decode).catch(e => { err = `${id}: ${e.message || e}`; cache.delete(id); return null; })); if (cache.size > 60) cache.delete(cache.keys().next().value); } return cache.get(id); };
 function stop() { if (!cur) return; const x = cur; cur = null; clearTimeout(x.t); try { x.src?.stop(); } catch (e) {} x.src?.disconnect(); Snd.duck(false); talking(false); x.done(false); }
 const talking = b => document.querySelectorAll('.host').forEach(h => h.classList.toggle('talk', b));
 // Grąžina pažadą: true, kai pasakė iki galo; false, jei nutraukta
 async function play(id, text, from, to, gap = 0) {
  stop(); const me = {}, p = new Promise(r => me.done = r); cur = me; me.text = text; const b = Snd.ctx && !Snd.muted ? await Promise.race([load(id), new Promise(r => setTimeout(r, /^q|hello/.test(id) ? 7000 : 3000, null))]) : null; if (cur !== me) return p; if (gap) { await new Promise(r => setTimeout(r, gap)); if (cur !== me) return p; }
  let d; me.t0 = performance.now(); talking(true);
  if (b) { const c = Snd.ctx; if (!an) { an = c.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = .35; buf = new Uint8Array(an.frequencyBinCount); const g = c.createGain(); g.gain.value = 1.5; an.connect(g).connect(Snd.out); }
   const s = me.src = c.createBufferSource(); s.buffer = b; s.connect(an); from = from || 0; d = (to || b.duration) - from; s.start(0, from, d); Snd.duck(true); }
  else d = Math.max(.9, text.length * .062); // be įrašo: tik burna ir tekstas
  me.t = setTimeout(() => { if (cur === me) { cur = null; Snd.duck(false); talking(false); me.done(true); } }, d * 1000 + 60); return p;
 }
 // burna
 function frame(ms) {
  requestAnimationFrame(frame); let o = 0, w = .5;
  if (cur?.src) { an.getByteFrequencyData(buf); const hz = Snd.ctx.sampleRate / 1024, e = (a, z) => { let s = 0, n = 0; for (let i = a / hz | 0; i < z / hz; i++, n++) s += buf[i]; return s / n / 255; }, lo = e(150, 900), mid = e(900, 2600), hi = e(3500, 8000); o = Math.max(0, Math.min(1, (lo * .75 + mid * .65 - .24) * 1.4)); w = Math.max(0, Math.min(1, .5 + (mid - lo * .75) * 1.6 + hi * .5)); }
  else if (cur?.t0) { const x = ms / 1000; o = Math.max(0, .45 + .45 * Math.sin(x * 21) * Math.sin(x * 7.3 + 1)); w = .5 + .4 * Math.sin(x * 9); }
  open_ += (o - open_) * (o > open_ ? .55 : .35); wide += (w - wide) * .3;
  const H = 5 + open_ * 34, W = 17 + wide * 13 - open_ * 3, d = `M${150 - W} 177Q150 ${172 - open_ * 2} ${150 + W} 177Q${150 + W * .85} ${177 + H} 150 ${177 + H}T${150 - W} 177Z`;
  for (const s of document.querySelectorAll('.screen.on .host')) { s.querySelectorAll('.lips').forEach(e => e.setAttribute('d', d)); s.querySelector('.tongue').setAttribute('cy', 184 + H * .9); s.style.setProperty('--o', open_.toFixed(2)); }
 }
 requestAnimationFrame(frame);
 return { play, stop, load, preload, progress, status: () => `Garsas: ${Snd.ctx?.state || 'neįjungtas'}${Snd.muted ? ', nutildytas' : ''}. Balsas: ${Object.keys(whole).length} iš 5 dalių.${err ? ' Klaida: ' + err : ''}`, marks: id => M[id], has: id => id in M, get busy() { return !!cur; } };
})();
