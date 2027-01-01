const CACHE='mini-deck-provence-v3.6.1';
const ASSETS=['./','./index.html','./style.css?v=3.6.1','./app.js?v=3.6.1','./frame.js?v=3.6.1','./layout.js?v=3.6.1','./widgets.js?v=3.6.1','./fit.js?v=3.6.1','./manifest.webmanifest','./icon.png','./provence.jpg','./blue.jpg','./golden.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mini-deck-provence-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));});
