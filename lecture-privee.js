'use strict';
(function(){
 const rows=window.POGNE33_DATA||[],q=new URLSearchParams(location.search),token=q.get('token'),id=q.get('id');
 const $=s=>document.getElementById(s);
 const norm=s=>String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const search=(host,query)=>host==='open.spotify.com'?'https://open.spotify.com/search/'+encodeURIComponent(query):'https://music.youtube.com/search?q='+encodeURIComponent(query);
 function safe(url,host){try{const u=new URL(url);return u.protocol==='https:'&&u.hostname===host?u.href:''}catch{return ''}}
 function tell(type){if(token&&window.opener&&!window.opener.closed){try{window.opener.postMessage({type,token},location.origin)}catch{}}}
 function show(r){
  const [title,artist]=r.songs[0],query=artist+' '+title;
  $('songTitle').textContent=title;$('artist').textContent=artist+' · '+(r.year??'Année à confirmer')+(r.date?' · '+r.date:'');
  $('spotify').href=safe(r.spotify,'open.spotify.com')||search('open.spotify.com',query);
  $('spotify').textContent=r.spotifyType?.startsWith('Recherche')?'Rechercher sur Spotify':'Ouvrir sur Spotify';
  $('open').href=safe(r.youtubeMusic,'music.youtube.com')||search('music.youtube.com',query);
  $('open').textContent=r.youtubeMusicType?.startsWith('Recherche')?'Rechercher sur YouTube Music':'Ouvrir sur YouTube Music';
  $('source').textContent=(r.wordStatus||'Refrain à confirmer')+' • '+(r.yearStatus||'Année à confirmer')+' • Vérifie le résultat avant de faire jouer la chanson.';
  $('current').hidden=false;
 }
 const current=rows.find(x=>String(x.id)===id);
 if(current){show(current);$('catalogue').hidden=true;$('start').hidden=!token;}
 else if(id){$('source').textContent='Chanson non trouvée.';$('current').hidden=false;}
 function render(){
  const value=norm($('query').value),limit=80;
  const found=rows.filter(r=>norm(r.songs[0].join(' ')+' '+r.year+' '+r.categoryLabel+' '+r.word).includes(value));
  $('count').textContent=found.length+' résultats'+(found.length>limit?' · '+limit+' affichés, précise la recherche':'');
  $('results').replaceChildren(...found.slice(0,limit).map(r=>{const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.textContent=r.songs[0].join(' — ')+' ('+(r.year??'année à confirmer')+')';button.onclick=()=>{show(r);$('current').scrollIntoView({block:'nearest'});};li.append(button);return li}));
 }
 $('query').addEventListener('input',render);$('start').addEventListener('click',()=>{tell('pogne-private-start');$('start').textContent='Chrono demandé';$('start').disabled=true;});
 $('close').addEventListener('click',()=>window.close());
 window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===window.opener&&e.data?.token===token&&e.data?.type==='pogne-private-stop'){$('current').hidden=true;$('start').disabled=true;$('catalogue').hidden=true;$('source').textContent='Ce défi est terminé.';window.close()}});
 if(!current)render();
})();
