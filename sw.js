const CACHE='pogne-v75-light';
const CORE=['./','./index.html','./v33.css','./v33-data.js','./v33-engine.js','./v33-ui.js','./logo.png','./logo-wow.png','./disco.jpg','./stage.jpg','./stage-wow.jpg','./wheel-hub.png','./audio-only-player.js','./single-line-words.js','./remove-wheel.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pogne-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(resp=>{if(resp.ok&&new URL(e.request.url).origin===location.origin){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return resp}).catch(()=>hit)))})
