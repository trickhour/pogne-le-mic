(function(){
'use strict';
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search),id=Number(params.get('id')),token=params.get('token')||'';
const row=(window.POGNE33_DATA||[]).find(x=>x.id===id);
let official='',vid='';
function notify(type){if(window.opener&&!window.opener.closed)try{window.opener.postMessage({type,token},location.origin)}catch{}}
function stop(){ $('player').replaceChildren();$('status').textContent='Extrait arrêté. Les joueurs peuvent maintenant répondre.'; }
function play(){
 $('player').replaceChildren();
 if(!vid){$('player').textContent='Ce lien est une recherche YouTube. Utilise le lien officiel ci-dessous.';return}
 const iframe=document.createElement('iframe');iframe.title='Lecteur officiel YouTube (régie privée)';iframe.src='https://www.youtube-nocookie.com/embed/'+vid+'?autoplay=1&rel=0';iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.allowFullscreen=true;$('player').append(iframe);$('status').textContent='Clique sur ▶ si la lecture ne démarre pas. Termine l’extrait avant le chrono.';
}
if(row){$('track').textContent=row.songs[0].join(' — ');try{const u=new URL(row.youtube);if(u.protocol==='https:'&&['youtube.com','www.youtube.com','youtu.be'].includes(u.hostname)){official=u.href;const key=u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v');if(/^[A-Za-z0-9_-]{11}$/.test(key||''))vid=key;}}catch{}if(!official)official='https://www.youtube.com/results?search_query='+encodeURIComponent(row.songs[0].join(' '));$('external').href=official;play()}
else{$('track').textContent='Aucune chanson sélectionnée.';$('player').textContent='Ouvre le lecteur depuis un défi de reconnaissance musicale.';$('status').textContent='';$('reload').disabled=true;$('start').disabled=true}
$('reload').onclick=play;$('stop').onclick=()=>{stop();notify('pogne-private-ready')};$('start').onclick=()=>{stop();notify('pogne-private-start');$('status').textContent='Chrono lancé dans le jeu. Retourne à la fenêtre principale.';try{window.opener?.focus()}catch{}};
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===window.opener&&e.data?.type==='pogne-private-stop'&&e.data.token===token)stop()});
window.addEventListener('pagehide',()=>{stop();notify('pogne-private-ready')});
})();
