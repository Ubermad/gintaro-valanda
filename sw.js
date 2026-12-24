// Žaidimas veikia ir be interneto. Kodas: pirmiausia tinklas. Balsas: pirmiausia išsaugota kopija, visi įrašai parsiunčiami fone.
const C = 'gv-2', F = ['./', 'style.css', 'questions.js', 'lines.js', 'marks.js', 'art.js', 'sound.js', 'voice.js', 'stage.js', 'game.js', 'icon-192.png'];
const put = async (q, r) => { if (r.ok) { const k = r.clone(); await caches.open(C).then(c => c.put(q, k)).catch(() => {}); } return r; };
async function voices() { const c = await caches.open(C); for (const k of ['h', 0, 1, 2, 3]) { const u = `voice/pack-${k}.mp3`; try { if (!await c.match(u)) await put(u, await fetch(u)); } catch (e) { return; } } }
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(a => Promise.all(a.filter(k => k.startsWith('gv-') && k !== C).map(k => caches.delete(k))))); e.waitUntil(self.clients.claim()); e.waitUntil(voices()); });
self.addEventListener('fetch', e => { const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return; const old = () => caches.match(q, { ignoreSearch: true });
 e.respondWith(q.url.includes('/voice/') ? old().then(r => r || (q.headers.has('range') ? fetch(q) : fetch(q).then(r => put(q, r)))) : fetch(q).then(r => put(q, r)).catch(old)); });
