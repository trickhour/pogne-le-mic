/* V71 : régie aveugle. Aucun titre, artiste, année, mot ou catalogue affiché. */
'use strict';
(function(){
 const rows=window.POGNE33_DATA||[],q=new URLSearchParams(location.search),token=q.get('token'),id=q.get('id');
 const $=s=>document.getElementById(s);
 const current=id?rows.find(x=>String(x.id)===id):null;
 let ended=false, audio=null;
 function platformURL(song,platform){
  if(!song)return '';
  const host=platform==='spotify'?'open.spotify.com':'music.youtube.com';
  const raw=platform==='spotify'?song.spotify:song.youtubeMusic;
  try{const u=new URL(raw);if(u.protocol==='https:'&&u.hostname===host&&!u.username&&!u.password)return u.href}catch{}
  const query=encodeURIComponent(song.songs[0].slice().reverse().join(' '));
  return platform==='spotify'?'https://open.spotify.com/search/'+query:'https://music.youtube.com/search?q='+query;
 }
 function openPlatform(platform){
  if(!current||ended)return;
  const url=platformURL(current,platform);if(!url)return;
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();
  $('source').textContent='Onglet musical ouvert. Reviens ici après avoir arrêté la lecture.';
 }
 function tell(type){if(token&&window.opener&&!window.opener.closed){try{window.opener.postMessage({type,token},location.origin)}catch{}}}
 function stopPreview(){if(audio){audio.pause();audio.currentTime=0} $('stopPreview').disabled=true;}
 async function playPreview(){
  if(!current?.previewUrl||ended)return;
  stopPreview(); let url=current.previewUrl;
  if(current.previewSource==='Deezer'){try{const q=encodeURIComponent((current.previewArtist||current.songs[0][1])+' '+(current.previewTitle||current.songs[0][0]));const res=await fetch('https://api.deezer.com/search?q='+q+'&limit=5');const data=await res.json();url=data.data?.find(x=>x.preview)?.preview||url}catch{}}
  audio=new Audio(url);
  audio.onended=()=>{$('source').textContent='Extrait terminé. Tu peux démarrer le chrono.';$('stopPreview').disabled=true};
  audio.onerror=()=>{$('source').textContent='Préécoute indisponible. Utilise un bouton de secours.';$('stopPreview').disabled=true};
  audio.play().then(()=>{$('source').textContent='Extrait en cours. Le titre reste masqué.';$('stopPreview').disabled=false}).catch(()=>{$('source').textContent='Lecture bloquée par le navigateur. Clique encore une fois.'});
 }
 $('spotify').disabled=!current;$('open').disabled=!current;
 $('preview').disabled=!current?.previewUrl;$('stopPreview').disabled=true;
 $('start').hidden=!(current&&token);
 $('source').textContent=current?'Extrait prêt. Choisis une plateforme. Aucune réponse affichée.':'Ouvre un défi de reconnaissance musicale dans le jeu.';
 $('spotify').addEventListener('click',()=>openPlatform('spotify'));
 $('open').addEventListener('click',()=>openPlatform('ytmusic'));
 $('preview').addEventListener('click',playPreview); $('stopPreview').addEventListener('click',stopPreview);
 $('start').addEventListener('click',()=>{if(!current||ended)return;tell('pogne-private-start');$('start').textContent='Chrono demandé';$('start').disabled=true;});
 $('close').addEventListener('click',()=>window.close());
 window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===window.opener&&e.data?.token===token&&e.data?.type==='pogne-private-stop'){
  ended=true;stopPreview();$('preview').disabled=true;$('spotify').disabled=true;$('open').disabled=true;$('start').disabled=true;$('source').textContent='Ce défi est terminé.';window.close();
 }});
})();
