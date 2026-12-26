(()=>{'use strict';const P=window.PogneLive;let session='',known=new Map(),first=true,lastBuzz='',queue=[],playing=false;
function show(icon,title,sub){queue.push([icon,title,sub]);if(queue.length>12)queue.splice(0,queue.length-12);play()}
function play(){if(playing||!queue.length)return;playing=true;const [icon,title,sub]=queue.shift(),box=document.createElement('aside');box.className='p59entrance';box.setAttribute('role','status');const iconEl=document.createElement('span'),h=document.createElement('strong'),p=document.createElement('p');iconEl.textContent=icon;h.textContent=title;p.textContent=sub;box.append(iconEl,h,p);document.body.append(box);setTimeout(()=>{box.remove();playing=false;play()},2600)}
function update(room){if(!room)return;if(room.session!==session){session=room.session;known=new Map();lastBuzz='';queue=[];first=true}
 const players=room.players||[];for(const p of players){const past=known.get(p.id);if(room.phase!=='podium'&&!first&&(!past||(p.nick&&!past.nick)))show('✨',p.nick||'NOUVEAU JOUEUR!',(room.teams[p.team]?.name||'Équipe')+' entre dans le party!');known.set(p.id,p)}first=false;for(const id of known.keys())if(!players.some(p=>p.id===id))known.delete(id);
 if(room.phase!=='podium'&&room.buzz&&room.buzz.playerId){const k=room.round+'-'+room.buzz.at;if(k!==lastBuzz){lastBuzz=k;show('⚡',room.buzz.playerName||room.buzz.name,'PREMIER BUZZER · '+room.buzz.name)}}
 const panel=document.getElementById('p59screenLive');if(panel){const a=P.activity(room.display?.activity),c=P.tally(room),names=room.phase==='ready'?players.map(p=>(p.nick||'Invité')+' — '+(room.teams[p.team]?.name||'')).join(' · '):'';
 const message=room.display?.award&&room.phase==='podium'?room.display.award:a?(a.kind==='vote'?(a.open?'📣 VOTE EN COURS : ':'📣 RÉSULTATS : ')+P.votes.map((v,i)=>v+' '+c[i]).join(' · '): (a.kind==='mission'?'🕵 Missions secrètes':'🙌 Défi collectif')+' — '+c[0]+' participation(s)'):names;panel.hidden=!message;if(panel.textContent!==message)panel.textContent=message}
}
window.PognePartyScreen={update};
})();
