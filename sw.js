/* Exiplus service worker. Change VERSION on every upload.
   - Pages: network first. Offline, the last copy of the page is used, or offline.html.
   - The stylesheet and scripts in /assets/: network first too, so a page and its design are always from the same upload.
   - This site's fonts, accounts library, icons and images: cache first.
   - Anything from another site (Supabase, the tutor, Stripe, analytics) is never touched or cached,
     and nothing under /cdn-cgi/ is cached.
   - Every upload gets a new VERSION, so the caches below get new names and the old ones are deleted. */
const VERSION = "783dc1952ee5";
const STATIC = "exiplus-static-" + VERSION;
const PAGES = "exiplus-pages-" + VERSION;
const PRECACHE_PAGES = ["/", "/offline"];             // the addresses Cloudflare Pages serves (it redirects /x.html to /x)
const PRECACHE_STATIC = [
  "/manifest.webmanifest",
  "/favicon.svg",
  "/favicon-32.png",
  "/apple-touch-icon.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-192.png",
  "/icons/maskable-512.png",
  "/assets/exiplus.css",
  "/assets/marks.js",
  "/assets/try.js",
  "/fonts/instrument-sans-latin.woff2",
  "/fonts/stix-two-text-normal-latin.woff2",
  "/fonts/stix-two-text-italic-latin.woff2",
  "/vendor/supabase-2.118.0.js"
];
const STATIC_PATH = /^\/(?:fonts|vendor|icons)\/|^\/(?:favicon\.svg|favicon-32\.png|apple-touch-icon\.png|og\.png|manifest\.webmanifest)$/;
const PAGE_PATH = /^\/(?:|index(?:\.html)?|offline(?:\.html)?|topics\/.*|what-comes-up(?:\/|\/print\/?)?|formula-sheet\/?|prelim-revision-plan\/?)$/;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const pages = await caches.open(PAGES), files = await caches.open(STATIC);
    for (const u of PRECACHE_PAGES) {
      const res = await fetch(new Request(u, { cache: "reload" }));
      if (!res.ok) throw new Error("precache failed: " + u);
      await pages.put(new URL(u, self.location.origin).href, await clean(res));
    }
    await files.addAll(PRECACHE_STATIC.map((u) => new Request(u, { cache: "reload" })));
    await self.skipWaiting();            // a new upload takes over straight away
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith("exiplus-") && name !== STATIC && name !== PAGES) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;          // other sites: not ours, never cached
  if (url.pathname.startsWith("/cdn-cgi/") || url.pathname === "/sw.js") return;
  if (req.mode === "navigate") { event.respondWith(page(req, url)); return; }
  if (url.pathname.startsWith("/assets/")) { event.respondWith(freshFirst(req)); return; }
  if (STATIC_PATH.test(url.pathname)) event.respondWith(cacheFirst(req));
});

/* Browsers refuse a redirected response for a page load, so a redirected response is rebuilt as a plain one
   before it is stored or handed back (the same approach Workbox uses). */
async function clean(res) {
  if (!res.redirected) return res;
  return new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
}
/* One cache key per page, whichever address it was asked for by: /index.html → /, /x.html → /x */
function pageKey(url) {
  let p = url.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  return url.origin + p;
}

async function page(req, url) {
  const cache = await caches.open(PAGES), key = pageKey(url);
  try {
    const res = await fetch(req);
    if (res.ok && res.type === "basic" && PAGE_PATH.test(url.pathname)) { const c = await clean(res.clone()); await cache.put(key, c.clone()); return res.redirected ? c : res; }
    return res;
  } catch (e) {
    const hit = (await cache.match(key)) || (await cache.match(url.origin + "/offline"));
    return hit ? clean(hit) : Response.error();
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(STATIC), hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.type === "basic") cache.put(req, res.clone());
  return res;
}

async function freshFirst(req) {
  const cache = await caches.open(STATIC);
  try {
    const res = await fetch(req);
    if (res.ok && res.type === "basic") cache.put(req, res.clone());
    return res;
  } catch (e) {
    return (await cache.match(req, { ignoreSearch: true })) || Response.error();
  }
}
