const CACHE='pogne-v39-1956-20261222-studio';const FILES=['./','./index.html','./diagnostic.html','./tv.html','./tv.js','./photomaton.html','./photomaton.js','./studio.css','./verification.html','./verification.js','./manifest.json','./icon-192.png','./icon-512.png','./disco.jpg','./stage.jpg','./stage-wow.jpg','./accueil.jpg','./logo.png','./wheel-hub.png','./wheel-rim.png','./card-surprise.jpg','./card-power.jpg','./card-challenge.jpg','./card-jackpot.jpg','./audio-intro.mp3','./audio-success.mp3','./audio-fail.mp3','./audio-reply.mp3','./audio-surprise.mp3','./audio-power.mp3','./audio-challenge.mp3','./audio-jackpot.mp3','./audio-leader.mp3','./audio-victory.mp3','./audio-wheel.mp3','./audio-draw.mp3','./audio-start.mp3','./audio-timeout.mp3','./audio-wheelend.mp3','./v33.css','./v33-data.js','./v33-engine.js','./v33-ui.js','./banque_1956.json'];self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('pogne-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(async()=>{
  const cached=await caches.match(e.request);if(cached)return cached;
  const root=new URL(self.registration.scope),requested=new URL(e.request.url);
  if(e.request.mode==='navigate'&&(requested.pathname===root.pathname||requested.pathname===new URL('index.html',root).pathname))return (await caches.match(new URL('index.html',root).href))||Response.error();
  return Response.error();
 }));
});
