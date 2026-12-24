'use strict';
(function(){
 const rows=window.POGNE_YOUTUBE_CATALOGUE||[], bank=window.POGNE33_DATA||[];
 const q=new URLSearchParams(location.search),token=q.get('token'),id=q.get('id');
 const $=s=>document.getElementById(s);
 const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const key=(title,artist)=>norm(title)+'|'+norm(artist);
 const search=(title,artist)=>'https://www.youtube.com/results?search_query='+encodeURIComponent(title+' '+artist);
 function safe(url){try{const u=new URL(url),v=u.searchParams.get('v');return u.protocol==='https:'&&['www.youtube.com','youtube.com'].includes(u.hostname)&&u.pathname==='/watch'&&/^[\w-]{11}$/.test(v||'')?'https://www.youtube.com/watch?v='+v:''}catch{return ''}}
 function match(title,artist,year){
  const matches=rows.filter(r=>key(r.title,r.artist)===key(title,artist)&&r.url);
  const exact=matches.filter(r=>String(r.year)===String(year));
  const subset=exact.length?exact:matches;
  return new Set(subset.map(r=>r.url)).size===1?subset[0].url:'';
 }
 function tell(type){if(token&&window.opener&&!window.opener.closed){try{window.opener.postMessage({type,token},location.origin)}catch{}}}
 const current=bank.find(x=>String(x.id)===id);
 function show(r){
  $('songTitle').textContent=r.title;$('artist').textContent=r.artist+(r.year?' · '+r.year:'');
  const direct=safe(r.url);$('open').href=direct||search(r.title,r.artist);$('open').textContent=direct?'Ouvrir la chanson sur YouTube':'Rechercher la chanson sur YouTube';
  $('source').textContent=direct?'Lien direct fourni dans la banque.':'Lien direct manquant ou ambigu : vérifie le résultat.';
  $('current').hidden=false;
 }
 if(current&&current.songs?.[0]){
  const [title,artist]=current.songs[0];
  show({title,artist,year:current.year,url:match(title,artist,current.year)||safe(current.youtube)});
  $('catalogue').hidden=true;$('start').hidden=!token;
 } else if(id){$('source').textContent='Chanson non trouvée dans la banque du jeu. Recherche le titre ci-dessous.';$('source').hidden=false}
 function render(){
  const value=norm($('query').value),limit=80;const found=rows.filter(r=>norm(r.title+' '+r.artist+' '+r.year+' '+r.category).includes(value));
  $('count').textContent=found.length+' résultats'+(found.length>limit?' · '+limit+' affichés, précise la recherche':'');
  $('results').replaceChildren(...found.slice(0,limit).map(r=>{const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.textContent=r.title+' — '+r.artist+' ('+r.year+')';button.onclick=()=>{show(r);$('current').scrollIntoView({block:'nearest'});};li.append(button);return li}));
 }
 $('query').addEventListener('input',render);$('start').addEventListener('click',()=>{tell('pogne-private-start');$('start').textContent='Chrono demandé';$('start').disabled=true;});
 $('close').addEventListener('click',()=>window.close());
 window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===window.opener&&e.data?.token===token&&e.data?.type==='pogne-private-stop'){$('current').hidden=true;$('start').disabled=true;$('catalogue').hidden=true;$('source').textContent='Ce défi est terminé.';window.close()}});
 if(!current)render();
})();
