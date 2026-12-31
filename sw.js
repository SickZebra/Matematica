/* Offline per il workspace.
   - Rete per prima (contenuti sempre aggiornati), ma con un tempo limite: se la rete
     non risponde entro NET_TIMEOUT (metro, aula con segnale debole) usa la copia salvata.
   - Alla prima installazione scarica tutte le pagine elencate in _sidebar.md, così
     funzionano offline anche quelle mai aperte. */
const CACHE = 'studio-v18';
const NET_TIMEOUT = 3000;
const CORE = ['./', 'index.html', 'assets/plugins.js', 'assets/rimandi.js', 'assets/animazioni.js', 'assets/animazioni-scene.js', 'assets/studio.css', 'manifest.webmanifest',
  'README.md', '_sidebar.md', 'piano-esami.md', 'registro-errori.md', 'come-usare.md',
  'assets/icon-180.png', 'assets/icon-512.png'];

const APP = ['assets/studio-app.js', 'assets/studio-app.css', 'assets/tema.js', 'assets/tema.css', 'assets/motivi.js', 'assets/palestra.js', 'assets/palestra.css', 'assets/aspetto.js', 'assets/percorso.js', 'assets/interfaccia.css', 'assets/video.js', 'assets/video.css', 'ripasso.md'];
// Librerie: la cartella contiene la versione, quindi il contenuto non cambia mai.
const VENDOR = [
  'assets/vendor/caratteri-1/grotesk.woff2',
  'assets/vendor/caratteri-1/serif.woff2',
  'assets/vendor/caratteri-1/serif-corsivo.woff2',
  'assets/vendor/docsify-4.13.1/docsify.min.js',
  'assets/vendor/docsify-4.13.1/zoom-image.min.js',
  'assets/vendor/docsify-plugins/docsify-copy-code.min.js',
  'assets/vendor/docsify-plugins/docsify-pagination.min.js',
  'assets/vendor/docsify-plugins/docsify-plugin-flexible-alerts.min.js',
  'assets/vendor/docsify-plugins/docsify-sidebar-collapse.min.js',
  'assets/vendor/docsify-plugins/docsify-themeable.min.js',
  'assets/vendor/docsify-plugins/sidebar.min.css',
  'assets/vendor/docsify-plugins/theme-simple-dark.css',
  'assets/vendor/docsify-plugins/theme-simple.css',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_AMS-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Caligraphic-Bold.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Caligraphic-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Fraktur-Bold.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Fraktur-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Main-Bold.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Main-BoldItalic.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Main-Italic.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Main-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Math-BoldItalic.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Math-Italic.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_SansSerif-Bold.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_SansSerif-Italic.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_SansSerif-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Script-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Size1-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Size2-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Size3-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Size4-Regular.woff2',
  'assets/vendor/katex-0.16.11/fonts/KaTeX_Typewriter-Regular.woff2',
  'assets/vendor/katex-0.16.11/katex.min.css',
  'assets/vendor/katex-0.16.11/katex.min.js',
];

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
  const urls = Array.from(new Set(CORE.concat(APP, VENDOR, pages)));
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
  // I video restano fuori dalla copia offline: pesano troppo, e Safari li chiede a pezzi (Range).
  if (/\.mp4(\?|$)/.test(e.request.url)) return;
  if (e.request.url.includes('/assets/vendor/')) { // dalla copia salvata, senza aspettare la rete
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    })));
    return;
  }
  // GitHub Pages lascia i file validi per 10 minuti nella cache del browser: senza "no-cache" dopo un
  // aggiornamento si mescolerebbero file nuovi e vecchi. Così il browser chiede ogni volta se sono cambiati.
  const same = new URL(e.request.url).origin === self.location.origin;
  const network = fetch(e.request, same ? { cache: 'no-cache' } : undefined).then(res => {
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
