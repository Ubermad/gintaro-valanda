const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), wait = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
// taškai sveriami gintaro gramais
const wt = n => (n < 0 ? '−' : '') + (Math.abs(n) < 1000 ? Math.abs(n) + '\u00a0g' : String(Math.abs(n) / 1000).replace('.', ',') + '\u00a0kg');
const store = { get(k) { try { return JSON.parse(localStorage.getItem('gintaro-valanda-' + k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('gintaro-valanda-' + k, JSON.stringify(v)); } catch (e) {} } };
const NAMES = ['Monica', 'Efka', 'Edgaras', 'Dalia'], STEP = 100, COL = ['#f4583f', '#d98300', '#17827a', '#a23fb0'];
let G = null, Q = null, run = 0;

/* ---------- vedėjas ---------- */
const lastLine = {};
// Parenka repliką; jei yra įrašas su žaidėjo vardu, kartais naudoja jį
function pickLine(key, name) {
 const own = name && LINES[key + '-' + name], k = own && (!LINES[key] || Math.random() < .7) ? key + '-' + name : key, L = LINES[k]; if (!L) return null;
 let i = Math.random() * L.length | 0; if (L.length > 1 && lastLine[k] === i) i = (i + 1) % L.length; lastLine[k] = i; return ['h-' + k + '-' + i, L[i]];
}
const bubble = t => $$('.bubble').forEach(b => b.textContent = t);
function line(key, name) { const l = pickLine(key, name); if (!l) return Promise.resolve(true); bubble(l[1]); return Voice.play(l[0], l[1]); }
const feel = m => { document.body.dataset.m = ''; if (m) { void document.body.offsetWidth; document.body.dataset.m = m; } };
function show(id) { $$('.screen').forEach(s => s.classList.toggle('on', s.id === id)); }

/* ---------- pradžia ---------- */
function title() {
 run++; Q = null; Voice.stop(); show('title'); feel(); Stage.clear(); Stage.mood('blue'); Snd.music('theme'); const names = store.get('names') || NAMES;
 $('#cast').innerHTML = [0, 1, 2, 3].map(i => `<div class="who ${i % 2 ? 'neutral' : 'happy'}">${hero(i)}<input id="name${i}" maxlength="12" aria-label="${i + 1} žaidėjo vardas" autocomplete="off" spellcheck="false" value="${esc(names[i])}"></div>`).join('');
 bubble(LINES.hello[0]); $('#resume').hidden = !store.get('game');
}
function newGame() {
 const names = NAMES.map((n, i) => ($('#name' + i)?.value || n).trim() || n); store.set('names', names); const seen = store.get('seen') || {};
 const cells = TOPICS.map((t, ti) => t.levels.map((l, li) => { const k = ti + '-' + li, v = k in seen ? (seen[k] + 1) % l.length : Math.random() * l.length | 0; return { v, by: null, used: false, dbl: false }; }));
 shuffle([...Array(28).keys()]).slice(0, 3).forEach(n => cells[n / 7 | 0][3 + n % 7].dbl = true);
 G = { players: names.map(name => ({ name, score: 0, life: [1, 1, 1] })), cells, turn: 0 }; begin();
}
const save = () => store.set('game', G);
async function begin() {
 const r = ++run; show('board'); Stage.clear(); Stage.mood('play'); Snd.music('board'); drawGrid(); drawPlayers(); $('#grid').classList.add('wait');
 $$('.cell').forEach((c, i) => c.animate([{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: (i % 10) * 60 + (i / 10 | 0) * 90, fill: 'backwards', easing: 'ease-out' }));
 await Promise.all([line('hello'), wait(1800)]); if (r !== run) return; G.turn = Math.random() * 4 | 0;
 for (let i = 0, n = 12 + G.turn; i <= n; i++) { $$('.pl').forEach((p, k) => p.classList.toggle('on', k === i % 4)); Snd.spin(i); await wait(55 + i * i * 1.3); if (r !== run) return; }
 Snd.coin(); save(); drawPlayers(); $('#grid').classList.remove('wait'); line(LINES['first-' + G.players[G.turn].name] ? 'first' : 'pick', G.players[G.turn].name);
}

/* ---------- lenta ---------- */
const mood = i => { const s = G.players.map(p => p.score); return s[i] > 0 && s[i] === Math.max(...s) ? 'happy' : s[i] < 0 ? 'sad' : 'neutral'; };
function drawGrid(last) {
 $('#grid').innerHTML = TOPICS.map((t, ti) => `<div class="topic" style="--c:${t.color}"><h3>${EMBLEM[t.art]}<span>${t.name}</span></h3>${G.cells[ti].map((c, li) => `<button class="cell${c.used ? ' used' : ''}${last === ti + '-' + li ? ' last' : ''}" data-t="${ti}" data-l="${li}" ${c.used ? 'disabled' : ''} aria-label="${t.name}, ${wt((li + 1) * STEP)}">${c.used ? (c.by == null ? '×' : hero(c.by)) : (li + 1) * STEP}</button>`).join('')}</div>`).join('');
}
function drawPlayers() { $('#players').innerHTML = G.players.map((p, i) => `<div class="pl who ${mood(i)}${i === G.turn ? ' on' : ''}"><div class="pic">${hero(i)}</div><div class="tx"><b>${esc(p.name)}</b><span class="money">${wt(p.score)}</span></div></div>`).join(''); }
function board(last) {
 run++; Q = null; feel(); if (G.cells.flat().every(c => c.used)) return finish(); show('board'); $('#grid').classList.remove('wait'); Stage.mood('play'); Snd.music('board'); drawGrid(last); drawPlayers(); line('pick', G.players[G.turn].name);
}

/* ---------- klausimas ---------- */
async function open(t, l) {
 const r = ++run, c = G.cells[t][l], T = TOPICS[t], d = T.levels[l][c.v], id = `q-${t}-${l}-${c.v}`; $('#grid').classList.add('wait'); Snd.music(null); Snd.open(); Stage.mood('hot'); Voice.load(id);
 const seen = store.get('seen') || {}; seen[t + '-' + l] = c.v; store.set('seen', seen);
 Q = { t, l, d, c, id, who: G.turn, owner: G.turn, worth: (l + 1) * STEP * (c.dbl ? 2 : 1), opts: ORDER[`${t}-${l}-${c.v}`], tried: [], bad: [], cut: [], sel: null, phase: 'intro', thief: false };
 const card = $('#card'); card.style.setProperty('--c', T.color); card.innerHTML = `<div>${EMBLEM[T.art]}<b>${T.name}</b><span>${wt((l + 1) * STEP)}</span></div>`; card.hidden = false;
 await Promise.all([line('topic-' + t), wait(1300)]); if (r !== run) return;
 if (c.dbl) { card.firstChild.append(el('<em>Dvigubas gintaras!</em>')); Snd.dbl(); Stage.win(); await line('double'); if (r !== run) return; }
 card.hidden = true; show('quiz'); Stage.mood('play'); Snd.music('tense');
 $('#meta').innerHTML = `${EMBLEM[T.art]}<span>${T.name}</span><span>${wt(Q.worth)}</span>`; const q = $('#qtext'); q.textContent = d.q; q.className = d.q.length > 62 ? 'long' : ''; $('#quiz .bubble').hidden = true; drawSide();
 $('#answers').innerHTML = Q.opts.map((o, i) => `<button class="ans hid" data-i="${i}" style="--c:${COL[i]}"><i>${'ABCD'[i]}</i><span>${esc(d.a[o])}</span></button>`).join('');
 if (l > 6 && Math.random() < .5) { $('#quiz .bubble').hidden = false; await line('hard'); if (r !== run || Q.phase !== 'intro') return; $('#quiz .bubble').hidden = true; }
 const m = Voice.marks(id), voiced = m && !Snd.muted; // m: žr. voice.js
 await Voice.play(id, d.q, m?.[0], m?.[1]); if (r !== run || Q.phase !== 'intro') return;
 const all = d.a.join(' '), at = voiced ? m.slice(3, 7).map(x => x - m[2]) : [0, .55, 1.1, 1.65]; Voice.play(id, all, m?.[2], m?.[7]);
 const t0 = performance.now(); for (let i = 0; i < 4; i++) { await wait(Math.max(0, at[i] * 1000 - (performance.now() - t0))); if (r !== run || Q.phase !== 'intro') return; reveal1(i); }
 ready();
}
function reveal1(i) { const b = A(i); if (b.classList.contains('hid')) { b.classList.remove('hid'); b.classList.add('in'); Snd.ans(i); } }
function ready() { Q.phase = 'answer'; drawSide(); }
// Bakstelėjus ekraną skaitymas praleidžiamas
function skip() { if (Q?.phase !== 'intro' || !$('#quiz').classList.contains('on')) return; Voice.stop(); $('#quiz .bubble').hidden = true; [0, 1, 2, 3].forEach(reveal1); ready(); }
const LIFE = [['50:50', '50:50'], ['Žiūrovų pagalba', '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2 20q0-6 6-6t6 6M16 14q6 0 6 6"/></svg>'], ['Uodo patarimas', '<svg viewBox="0 0 24 24"><path d="M6 13L17 8M17 8l5 3M10 11l-3 8M13 10l1 9M10 11Q4 3 9 3t3 7Q11 2 15 3t-2 6"/></svg>']];
function drawSide(m) {
 const p = G.players[Q.who], s = $('#side'); m = m || (Q.phase === 'answer' ? 'think' : 'neutral');
 if (Q.phase === 'steal') { s.innerHTML = `<div class="thieves">${G.players.map((x, i) => Q.tried.includes(i) ? '' : `<button data-thief="${i}" class="who happy"><div class="pic">${hero(i)}</div><b>${esc(x.name)}</b></button>`).join('')}</div><button class="btn" id="nobody">Niekas</button>`; return; }
 const low = Q.phase === 'done' ? '<button class="btn gold" id="next">Toliau</button>' : Q.phase === 'answer' && Q.sel != null ? '<button class="btn gold" id="final">Galutinis!</button>' : Q.phase === 'answer' && !Q.thief ? `<div class="life">${LIFE.map((x, i) => `<button data-life="${i}" aria-label="${x[0]}" title="${x[0]}" ${p.life[i] ? '' : 'disabled'}>${x[1]}</button>`).join('')}</div>` : Q.phase === 'answer' ? `<div class="risk">Suklydus ${wt(-Q.worth / 2)}</div>` : '<div class="btn" style="visibility:hidden"></div>';
 s.innerHTML = `<div class="solo who ${m}"><div class="pic">${hero(Q.who)}</div><b>${esc(p.name)}</b><span class="money" id="cash">${wt(p.score)}</span></div>${low}`;
}
const A = i => $(`.ans[data-i="${i}"]`), right = () => Q.opts.indexOf(0), talk = (k, n) => { $('#quiz .bubble').hidden = false; return line(k, n); };
function choose(i) {
 if (!Q || Q.phase !== 'answer' || Q.bad.includes(i) || Q.cut.includes(i)) return; if (Q.sel === i) return confirm_();
 const first = Q.sel == null; Q.sel = i; $$('.ans').forEach((b, k) => { b.classList.remove('in'); b.classList.toggle('pick', k === i); }); Snd.lock(); Stage.mood('hot'); drawSide(); if (first) talk('sure'); else Voice.stop();
}
async function confirm_() {
 if (!Q || Q.phase !== 'answer' || Q.sel == null) return; const r = run, i = Q.sel, p = G.players[Q.who]; Q.phase = 'locked'; drawSide('think'); Snd.music('hot'); Snd.roll(2.3); await Promise.all([talk('roll'), wait(2400)]); if (r !== run) return;
 Snd.music(null); A(i).classList.remove('pick'); const from = p.score;
 if (i === right()) {
  p.score += Q.worth; G.turn = Q.who; settle(Q.who); A(i).classList.add('ok'); Snd.win(Q.worth >= 1000); feel('good'); Stage.mood('good'); Stage.flash('#ffc43d', .6); Stage.win(); reveal('happy', 'good'); count(from, p.score);
 } else {
  Q.bad.push(i); Q.tried.push(Q.who); A(i).classList.add('bad'); if (Q.thief) p.score -= Q.worth / 2; save(); Snd.lose(); feel('bad'); Stage.mood('bad'); Stage.flash('#e01e32', .5); $('#app').classList.remove('shake'); void $('#app').offsetWidth; $('#app').classList.add('shake'); Q.sel = null; drawSide('sad'); if (Q.thief) count(from, p.score);
  await wait(500); if (r !== run) return; await Promise.all([talk('bad'), wait(1700)]); if (r !== run) return; feel();
  if (Q.tried.length < 4 && Q.bad.length < 3) stealing(); else nobody();
 }
}
function stealing() { Q.cut.forEach(k => A(k).classList.remove('cut')); Q.cut = []; Q.phase = 'steal'; Snd.steal(); Snd.music('hot'); Stage.mood('steal'); $('.bars')?.remove(); drawSide(); talk('steal'); }
function thief(i) { if (Q?.phase !== 'steal') return; Q.who = i; Q.thief = true; Q.sel = null; Q.phase = 'answer'; Snd.lock(); Snd.music('tense'); Stage.mood('play'); drawSide(); talk('thief', G.players[i].name); }
function nobody() { G.turn = (Q.owner + 1) % 4; settle(null); A(right()).classList.add('ok'); Snd.music(null); Snd.ask(); Stage.mood('blue'); reveal('sad', 'none'); }
function settle(by) { Q.c.used = true; Q.c.by = by; save(); }
async function reveal(m, key) {
 const r = run, q = Q; q.phase = 'done'; $('.bars')?.remove(); drawSide(m); if (key === 'good') { await wait(450); if (r !== run) return; } await talk(key); if (r !== run) return; feel(); bubble(q.d.f); const k = Voice.marks(q.id); Voice.play(q.id, q.d.f, k?.[8], k?.[9]);
}
async function count(a, b) { const n = 18; for (let i = 1; i <= n; i++) { const c = $('#cash'); if (!c) return; c.textContent = wt(Math.round((a + (b - a) * i / n) / 10) * 10); if (i % 3 == 0) Snd.coin(); await wait(55); } const c = $('#cash'); if (c) c.textContent = wt(b); }
function life(k) {
 const p = G.players[Q.who]; if (Q.phase !== 'answer' || Q.thief || !p.life[k]) return; p.life[k] = 0; save(); Snd.dbl(); Stage.flash('#ffc43d', .35); drawSide(); const open_ = [0, 1, 2, 3].filter(i => !Q.cut.includes(i)), ok = right(), wrong = open_.filter(i => i !== ok);
 if (k === 0) { Q.cut = shuffle(wrong).slice(0, 2); Q.cut.forEach(i => { A(i).classList.remove('in'); A(i).classList.add('cut'); }); talk('fifty'); }
 if (k === 1) { const w = [0, 0, 0, 0], base = wrong.length ? Math.round(Math.max(34, 78 - Q.l * 5) + Math.random() * 12) : 100; let rest = 100 - base; w[ok] = base; wrong.forEach((i, n) => { const v = n === wrong.length - 1 ? rest : Math.round(rest * Math.random() * .7); w[i] = v; rest -= v; });
  $('.bars')?.remove(); const b = el(`<div class="bars">${w.map((v, i) => `<div>${v}%<s></s>${'ABCD'[i]}</div>`).join('')}</div>`); $('.glass').append(b); requestAnimationFrame(() => requestAnimationFrame(() => b.querySelectorAll('s').forEach((s, i) => s.style.height = w[i] * .7 + '%'))); setTimeout(() => b.remove(), 6500); line('crowd'); }
 if (k === 2) { const i = Math.random() < .75 || !wrong.length ? ok : wrong[Math.random() * wrong.length | 0]; talk('tip-' + i); }
}

/* ---------- pabaiga ---------- */
async function finish() {
 const r = ++run; Q = null; feel(); show('end'); store.set('game', null); $('#card').hidden = true; const s = G.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.score - a.score), top = s.filter(p => p.score === s[0].score), nm = top.map(p => p.name).join(', ').replace(/, (?=[^,]*$)/, ' ir ');
 $('#winner').textContent = top.length > 1 ? `Laimi ${nm}!` : `${nm} laimi!`; const rank = p => 1 + s.filter(q => q.score > p.score).length;
 $('#podium').innerHTML = [s[1], s[0], s[2], s[3]].map(p => { const k = rank(p); return `<div class="who ${k === 1 ? 'win happy' : k === 2 ? 'happy' : k === 3 ? 'neutral' : 'sad'}"><div class="pic">${hero(p.i)}</div><div class="step" style="height:calc(${[0, 12, 9.5, 8, 7][k]}*var(--u))">${esc(p.name)}<span class="money">${wt(p.score)}</span></div></div>`; }).join('');
 Stage.mood('gold'); Stage.flash('#ffc43d', .8); Stage.win(); Stage.rain(14); Snd.win(true); Snd.music('theme'); await wait(900); if (r !== run) return;
 if (await (top.length > 1 ? line('tie') : line('end', nm)) && r === run) line('bye');
}

/* ---------- meniu ---------- */
const RULES = `<h2>Kaip žaisti</h2><ol><li>Studija parenka, kas pradeda. Tas žaidėjas renkasi temą ir svorį. Kuo sunkesnis gintaras, tuo sunkesnis klausimas.</li><li>Vedėjas perskaito klausimą ir atsakymus. Nenorite laukti? Bakstelėkite ekraną.</li><li>Atsakei teisingai, gauni gintarą ir renkiesi toliau, kol suklysi.</li><li>Suklydai, nieko neprarandi, bet kiti gali <b>vogti</b>. Kas pirmas pakelia ranką, to veikėją ir spauskite.</li><li>Pavogei teisingai, gauni gintarą ir lenta tavo. Suklydai vogdamas, prarandi pusę svorio.</li><li>Niekas neatsakė? Renkasi kitas iš eilės.</li><li>Kiekvienas turi po tris pagalbas: 50:50, žiūrovus ir uodo patarimą. Vagims jos negalioja.</li><li>Po trimis langeliais slepiasi dvigubas gintaras.</li></ol>`;
const OK = '<div class="row"><button class="btn gold" data-m="close">Aišku!</button></div>';
function panel(h) { $('.sheet').innerHTML = h; $('#panel').hidden = false; }
function menu() {
 const on = G && !$('#title').classList.contains('on') && !$('#end').classList.contains('on');
 panel(`<h2>Meniu</h2>${on ? `<p>Suklydo pirštas, ne galva? Pataisykite svorį:</p><div class="adj">${G.players.map((p, i) => `<span>${esc(p.name)}</span><button data-adj="${i},-1" aria-label="Atimti">−</button><span class="money" id="adj${i}">${wt(p.score)}</span><button data-adj="${i},1" aria-label="Pridėti">+</button>`).join('')}</div>` : ''}<div class="row"><button class="btn gold" data-m="close">Grįžti</button><button class="btn" data-m="rules">Kaip žaisti</button><button class="btn" data-m="test">Patikrinti balsą</button><button class="btn" data-m="mute">${Snd.muted ? 'Įjungti garsą' : 'Išjungti garsą'}</button>${on ? '<button class="btn" data-m="end">Baigti žaidimą</button><button class="btn" data-m="title">Į pradžią</button>' : ''}</div>`);
}
function closePanel() { $('#panel').hidden = true; if (Q && $('#cash')) $('#cash').textContent = wt(G.players[Q.who].score); else if ($('#board').classList.contains('on') && !$('#grid').classList.contains('wait')) drawPlayers(); }
function mute() { Snd.mute(!Snd.muted); document.body.classList.toggle('muted', Snd.muted); }
async function full() { const d = document, e = d.documentElement; try { if (d.fullscreenElement || d.webkitFullscreenElement) { await (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; } await (e.requestFullscreen || e.webkitRequestFullscreen).call(e); await screen.orientation?.lock?.('landscape'); } catch (x) {} }
if (!document.documentElement.requestFullscreen && !document.documentElement.webkitRequestFullscreen) $('#full').hidden = true;
let testT, awake; async function keepAwake() { try { if (!awake || awake.released) awake = await navigator.wakeLock.request('screen'); } catch (e) {} }

document.addEventListener('pointerdown', () => Snd.init(), { passive: true });
document.addEventListener('click', e => {
 Snd.init(); const b = e.target.closest('button'); if (!b) { if (e.target.id === 'panel') closePanel(); else if ($('#panel').hidden) { if (e.target.closest('#title .hostbox,#title .bubble')) line('hello'); else skip(); } return; } if (b.disabled) return; const D = b.dataset;
 if (b.id === 'start') { Snd.tap(); keepAwake(); newGame(); } else if (b.id === 'resume') { keepAwake(); G = store.get('game'); board(); } else if (b.id === 'how') panel(RULES + OK);
 else if (b.id === 'dl') { if (b.className === 'ready') line('hello'); else if (b.className === 'failed') Voice.preload(voiceBar); } else if (b.id === 'again') title(); else if (b.id === 'menu') menu(); else if (b.id === 'full') full(); else if (b.id === 'snd') mute();
 else if (b.classList.contains('cell')) { if (!Q) { const q = b.getBoundingClientRect(); Stage.sparks((q.x + q.width / 2) / innerWidth, (q.y + q.height / 2) / innerHeight); open(+D.t, +D.l); } }
 else if (b.classList.contains('ans')) { if (Q?.phase === 'intro') skip(); else choose(+D.i); } else if (b.id === 'final') confirm_(); else if (b.id === 'next') { Stage.clear(); board(Q.t + '-' + Q.l); } else if (D.thief) thief(+D.thief); else if (b.id === 'nobody') { if (Q?.phase === 'steal') nobody(); } else if (D.life) life(+D.life);
 else if (D.adj) { const [i, s] = D.adj.split(',').map(Number); G.players[i].score += s * 50; $('#adj' + i).textContent = wt(G.players[i].score); save(); Snd.coin(); }
 else if (D.m === 'rules') panel(RULES + OK); else if (D.m === 'mute') { mute(); menu(); } else if (D.m === 'test') { if (!$('#vs')) $('.sheet').append(el('<p id="vs"></p>')); Voice.play('h-hello-0', LINES.hello[0]); clearInterval(testT); let n = 0; testT = setInterval(() => { const v = $('#vs'); if (!v || n++ > 40) clearInterval(testT); if (v) v.textContent = Voice.status(); }, 250); } else if (D.m) { closePanel(); if (D.m === 'end') finish(); if (D.m === 'title') { $('#card').hidden = true; title(); } }
});
document.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (e.key === 'Escape' && !$('#panel').hidden) return closePanel(); if (!Q || !$('#panel').hidden) return; const i = 'abcd'.indexOf(e.key.toLowerCase()); if (i >= 0 && e.key.length === 1) choose(i); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { keepAwake(); Snd.init(); } });
$('#title').addEventListener('input', () => store.set('names', NAMES.map((n, i) => $('#name' + i).value.trim() || n)));
$$('.hostbox').forEach(h => h.innerHTML = host());
title();
// Balso parsiuntimo juosta pradžios ekrane
function voiceBar({ part, ready, failed }) { const b = $('#dl'); b.className = ready ? 'ready' : failed ? 'failed' : ''; b.firstChild.textContent = ready ? 'Balsas parsiųstas! Bakstelėkite Gintarą' : failed ? 'Balso parsiųsti nepavyko. Bandyti dar kartą' : `Siunčiamas Gintaro balsas: ${Math.floor(part * 100)} %`; b.querySelector('s').style.width = part * 100 + '%'; }
voiceBar(Voice.progress()); addEventListener('load', () => setTimeout(() => Voice.preload(voiceBar), 300));
