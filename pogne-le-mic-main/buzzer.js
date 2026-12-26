(()=>{'use strict';const $=id=>document.getElementById(id),q=new URLSearchParams(location.search);let code=q.get('code')||'',room=null,member=null,busy=false,polling=false,nextJoin=0,lastBuzz='',activityKey='';
const P=window.PogneLive;
const getSaved=()=>{try{return JSON.parse(sessionStorage.getItem('pogne-buzzer-'+code)||'null')}catch{return null}};
function save(x){try{sessionStorage.setItem('pogne-buzzer-'+code,JSON.stringify(x))}catch{}}
function forget(){try{sessionStorage.removeItem('pogne-buzzer-'+code)}catch{}}
async function call(url,options){if(window.PogneCloud?.online)return window.PogneCloud.call(url,options);const r=await fetch(url,options);const data=await r.json();if(!r.ok)throw Error(data.error||'Connexion indisponible');return data}
const post=(url,data)=>call(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
function render(){if(!room)return;if(!member||member.session!==room.session){member=null;$('login').hidden=false;$('game').hidden=true;return}
 const t=room.teams[member.team],me=(room.players||[]).find(p=>p.id===member.playerId);
 $('game').style.setProperty('--team',P.colors[member.team%P.colors.length]);$('player-name').textContent=me?.nick?'🎤 '+me.nick:'Bienvenue dans le party!';
 if(me?.nick&&document.activeElement!==$('nickname'))$('nickname').placeholder=me.nick;
 activity(me);
 const buzzKey=room.buzz?room.round+'-'+room.buzz.at:'';
 if(buzzKey&&buzzKey!==lastBuzz){lastBuzz=buzzKey;$('game').classList.remove('p59flash');void $('game').offsetWidth;$('game').classList.add('p59flash');navigator.vibrate?.(room.buzz.team===member.team?[80,45,120]:45)}
 $('game').dataset.buzz=room.buzz?(room.buzz.team===member.team?'won':'other'):'ready';$('login').hidden=true;$('game').hidden=false;$('team-name').textContent=t?'TON ÉQUIPE : '+t.name:'Équipe indisponible';$('buzz').disabled=busy||!room.open||!!room.buzz||!t||t.eliminated;$('result').textContent=room.phase==='podium'?(room.display?.award||room.display?.prompt||'Bravo à toute la gang!'):room.buzz?'🎤 '+(room.buzz.playerName||room.buzz.name)+' a buzzé en premier!':room.open?'À vous de jouer!':'En attente de l’animateur…';$('scores').hidden=room.phase==='podium'&&!room.display?.revealed&&room.display?.modeId!=='together';$('scores').replaceChildren(...(room.display?.collective!=null?[{name:'⭐ Réussites ensemble',score:room.display.collective}]:room.teams).map(t=>{const e=document.createElement('div');e.textContent=t.name+' — '+t.score+(room.display?.collective!=null?' étoiles':' pts');return e}));if(!busy)$('status').textContent='Connecté à ton équipe'}
function activity(me){
 const a=P.activity(room.display?.activity),box=$('live-activity');box.hidden=!a;if(!a)return;
 const c=P.tally(room),answered=me?.interaction?.id===a.id?me.interaction.choice:null;
 const key=[a.id,a.open,answered,busy].join('|');
 $('activity-title').textContent=a.kind==='vote'?'📣 Vote du public':a.kind==='mission'?'🕵 Ta mission secrète':'🙌 Défi collectif';
 $('activity-text').textContent=a.kind==='vote'?'Choisis le prochain défi du party!':a.kind==='mission'?P.mission(a.id,member.token):'Avec ton équipe, invente un cri de ralliement et fais-le tous ensemble!';
 $('activity-result').textContent=a.kind==='vote'?(a.open?(answered!==null?'Vote enregistré!':''):'Résultat : '+P.votes.map((v,i)=>v+' '+c[i]).join(' · ')):(answered!==null?'Bravo! Mission comptabilisée.':a.open?'': 'Activité terminée.')+' · '+c[0]+' participation(s)';
 if(key===activityKey)return;activityKey=key;const buttons=$('activity-buttons');buttons.replaceChildren();
 if(!a.open)return;(a.kind==='vote'?P.votes:['Mission accomplie!']).forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.disabled=busy||(a.kind!=='vote'&&answered!==null)||answered===i;b.className=answered===i?'p59selected':'';b.onclick=()=>participate(a,i);buttons.append(b)});
}
async function participate(a,choice){if(busy||!member||!a.open)return;busy=true;try{room=await post('/api/interact',{code,session:member.session,token:member.token,id:a.id,choice});navigator.vibrate?.(80)}catch(e){busy=false;render();$('activity-result').textContent=e.message;return}finally{busy=false}render()}
$('nickname-form').onsubmit=async e=>{e.preventDefault();if(busy||!member)return;const nick=P.name($('nickname').value);if(!nick)return;busy=true;try{room=await post('/api/profile',{code,session:member.session,token:member.token,nick});$('nickname').value='';$('nickname').blur()}catch(e){busy=false;render();$('status').textContent=e.message;return}finally{busy=false}render()};
async function autoJoin(){if(busy||!room?.session||!room.teams.some(t=>!t.eliminated)||Date.now()<nextJoin)return;busy=true;$('join').disabled=true;$('status').textContent='Attribution de ton équipe…';const existing=getSaved();try{const a=await post('/api/join',{code,team:'auto',session:room.session,token:existing?.session===room.session?existing.token:''});member={token:a.token,playerId:a.playerId||a.token,session:a.session,team:a.team};save(member);room=a.room;nextJoin=0,lastBuzz='',activityKey='';render();navigator.vibrate?.(70)}catch(e){$('status').textContent=e.message;member=null;nextJoin=Date.now()+2500;$('game').hidden=true;$('login').hidden=false}finally{busy=false;$('join').disabled=false;if(member)render()}}
async function poll(){if(!code||polling||busy)return;polling=true;const current=code;try{const incoming=await call('/api/room?code='+encodeURIComponent(current));if(code!==current||busy)return;room=incoming;render();if(!member){if(room.session&&room.teams.some(t=>!t.eliminated))await autoJoin();else $('status').textContent='En attente des équipes…'}}catch(e){$('status').textContent=e.message;$('buzz').disabled=true}finally{polling=false}}
async function enter(){if(busy||polling)return;const requested=$('code').value.trim();if(!/^\d{6}$/.test(requested)){$('status').textContent='Entre un code de 6 chiffres.';return}if(requested!==code){room=null;member=null}code=requested;nextJoin=0,lastBuzz='',activityKey='';await poll()}
$('code').value=code;$('join').onclick=enter;
$('buzz').onclick=async()=>{if(busy||!room||!member)return;busy=true;render();try{room=await post('/api/buzz',{code,token:member.token,session:member.session,round:room.round});navigator.vibrate?.(100)}catch(e){$('status').textContent=e.message}finally{busy=false;render()}};
$('leave').onclick=async()=>{if(busy)return;busy=true;try{if(member)await post('/api/leave',{code,token:member.token,session:member.session});forget();member=null;code='';room=null;$('game').hidden=true;$('login').hidden=false;$('code').value='';$('status').textContent='Scanne un QR ou entre le code de salle.';history.replaceState(null,'',location.pathname)}catch(e){$('status').textContent=e.message}finally{busy=false}};
if(code)enter();setInterval(poll,650);
})();
