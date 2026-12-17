/* Offline per il workspace.
   - Rete per prima (contenuti sempre aggiornati), ma con un tempo limite: se la rete
     non risponde entro NET_TIMEOUT (metro, aula con segnale debole) usa la copia salvata.
   - Alla prima installazione scarica tutte le pagine elencate in _sidebar.md, così
     funzionano offline anche quelle mai aperte. */
const CACHE = 'studio-v3';
const NET_TIMEOUT = 3000;
const CORE = ['./', 'index.html', 'assets/plugins.js', 'assets/rimandi.js', 'assets/animazioni.js', 'assets/animazioni-scene.js', 'assets/studio.css', 'manifest.webmanifest',
  'README.md', '_sidebar.md', 'piano-esami.md', 'registro-errori.md', 'come-usare.md',
  'assets/icon-180.png', 'assets/icon-512.png'];

// "/analisi-2/" → "analisi-2/README.md", "/analisi-2/formulario.md" → "analisi-2/formulario.md"
function pagesFromSidebar(md) {
  const out = [];
  const re = /\]\(([^)\s]+)\)/g;
  let m;
  while ((m = re.exec(md))) {
    let p = m[1].split('#')[0];
    if (!p || /^[a-z]+:/i.test(p)) continue;
    p = p.replace(/^\/+/, '');
    if (p === '') p = 'README.md';
    else if (p.endsWith('/')) p += 'README.md';
    else if (!p.endsWith('.md')) p += '.md';
    out.push(p);
  }
  return out;
}

async function precache() {
  const cache = await caches.open(CACHE);
  let pages = [];
  try {
    const res = await fetch('_sidebar.md', { cache: 'no-cache' });
    if (res.ok) pages = pagesFromSidebar(await res.text());
  } catch (e) {}
  const urls = Array.from(new Set(CORE.concat(pages)));
  // Una per una: se una pagina manca, le altre vengono salvate lo stesso.
  await Promise.all(urls.map(u =>
    fetch(u, { cache: 'no-cache' })
      .then(res => { if (res.ok) return cache.put(u, res); })
      .catch(() => {})
  ));
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(precache());
});

self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('studio-') && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const network = fetch(e.request).then(res => {
    if (res && (res.ok || res.type === 'opaque')) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  });
  e.respondWith((async () => {
    const cached = await caches.match(e.request, { ignoreSearch: true });
    if (!cached) return network; // niente copia: si aspetta la rete
    const timeout = new Promise(resolve => setTimeout(() => resolve(cached), NET_TIMEOUT));
    return Promise.race([network.catch(() => cached), timeout]);
  })());
  e.waitUntil(network.then(() => {}, () => {})); // aggiorna la copia anche se ha vinto il timeout
});
