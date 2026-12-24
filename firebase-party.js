/* Online buzzer transport for Pogne le mic. The local Node server remains supported. */
(function(root){
'use strict';
const config={apiKey:"AIzaSyCrhkzD3uOozPE9_C87jiOG9rgl_AR58Qc",authDomain:"pogne-le-mic.firebaseapp.com",databaseURL:"https://pogne-le-mic-default-rtdb.firebaseio.com",projectId:"pogne-le-mic",storageBucket:"pogne-le-mic.firebasestorage.app",messagingSenderId:"995297735089",appId:"1:995297735089:web:5908db686fc89a71990d90"};
const online=location.protocol==='https:'&&!['localhost','127.0.0.1'].includes(location.hostname);
const base=new URL('.',location.href).href.replace(/\/$/,'');
const codePattern=/^\d{6}$/;
let ready=null,currentHost='',lastPayload='',lastSignature='',lastSession='',lastEpoch='',lastWrite=0,sdk=null;
const subscriptions=new Map();
const random=()=>Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(36)).join('-');
const wait=(promise,ms=12000)=>new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Connexion lente ou indisponible. Vérifie Internet et les règles Firebase.')),ms);promise.then(x=>{clearTimeout(t);resolve(x)},e=>{clearTimeout(t);reject(e)})});
async function initialize(){
 if(!ready)ready=(async()=>{
  const cdn='https://www.gstatic.com/firebasejs/11.10.0/';
  const [app,auth,db]=await Promise.all([import(cdn+'firebase-app.js'),import(cdn+'firebase-auth.js'),import(cdn+'firebase-database.js')]);
  const instance=app.initializeApp(config),a=auth.getAuth(instance);
  await a.authStateReady();
  if(!a.currentUser)await auth.signInAnonymously(a);
  if(!a.currentUser)throw Error('Connexion anonyme non disponible.');
  return sdk={db:db.getDatabase(instance),uid:a.currentUser.uid,...db};
 })().catch(e=>{ready=null;throw e});
 return wait(ready);
}
function path(code,leaf=''){if(!codePattern.test(String(code)))throw Error('Code de salle invalide.');return 'rooms/'+code+(leaf?'/'+leaf:'')}
function listTeams(obj){if(!obj)return [];return Array.from({length:10},(_,i)=>obj[i]).filter(Boolean)}
function publicRoom(data){
 if(!data||!data.owner||Number(data.expires)<=Date.now())throw Error('Salle introuvable ou expirée.');
 const s=data.state||{},teams=listTeams(s.teams),session=String(s.session||''),members=Object.values(data.members||{}),joined=teams.map((_,i)=>members.filter(m=>m.session===session&&Number(m.team)===i).length),b=data.buzz;
 const valid=b&&b.epoch===s.epoch&&teams[Number(b.team)];
 const players=Object.entries(data.members||{}).filter(([,m])=>m.session===session&&teams[Number(m.team)]).map(([id,m])=>({id,team:Number(m.team),nick:String(m.nick||'').slice(0,24),interaction:m.interaction||null}));
 const winner=players.find(p=>p.id===b?.uid);
 return {session,round:s.epoch||'',phase:s.phase||'ready',teams,joined,open:!!s.open&&Date.now()-Number(s.updated||0)<12000,buzz:valid?{team:Number(b.team),name:teams[Number(b.team)].name,at:b.at,playerId:b.uid,playerName:winner?.nick||''}:null,players,display:s.display||{}};
}
async function observe(code){
 const d=await initialize(),key=path(code);let sub=subscriptions.get(code);
 if(!sub){
  sub={value:null,error:null,loaded:false};
  sub.first=new Promise((resolve,reject)=>{sub.off=d.onValue(d.ref(d.db,key),snap=>{sub.value=snap.val();sub.loaded=true;sub.error=null;resolve()},e=>{sub.error=e;reject(e)})});
  subscriptions.set(code,sub);
 }
 await wait(sub.first);if(sub.error)throw sub.error;return sub.value;
}
async function fresh(code){const d=await initialize();return (await wait(d.get(d.ref(d.db,path(code))))).val()}
async function host(){
 const d=await initialize();let existing='';
 try{existing=sessionStorage.getItem('pogne-online-room')||''}catch{}
 if(codePattern.test(existing)){try{const data=await fresh(existing);if(data?.owner===d.uid&&data.expires>Date.now()){currentHost=existing;return {code:existing,urls:[base],secret:'firebase',cloud:true}}}catch{}}
 for(let tries=0;tries<8;tries++){
  const n=crypto.getRandomValues(new Uint32Array(1))[0],code=String(100000+n%900000);
  try{await wait(d.set(d.ref(d.db,path(code)),{owner:d.uid,expires:Date.now()+12*3600000}));currentHost=code;try{sessionStorage.setItem('pogne-online-room',code)}catch{}return {code,urls:[base],secret:'firebase',cloud:true}}catch(e){if(!String(e.code||e.message).toLowerCase().includes('permission'))throw e;}
 }
 throw Error('Création refusée. Vérifie les règles et le mode anonyme Firebase.');
}
async function state(x){
 const d=await initialize(),code=currentHost;if(!code)throw Error('Active les buzzers.');
 const session=String(x.session||''),signature=String(x.round||'');
 if(x.reset||session!==lastSession||signature!==lastSignature||!lastEpoch){lastEpoch=random();lastSession=session;lastSignature=signature;}
 const teams=(x.teams||[]).slice(0,10).map(t=>({name:String(t.name||'Équipe').slice(0,50),score:Math.max(0,Number(t.score)||0),eliminated:!!t.eliminated}));
 // Send only public display data. The original round IDs and answers stay local.
 const display=x.display||{},payload={session,epoch:lastEpoch,phase:String(x.phase||'ready'),open:!!x.open,teams,display};
 const serialized=JSON.stringify(payload);
 if(serialized!==lastPayload||Date.now()-lastWrite>2500){
  await wait(d.set(d.ref(d.db,path(code,'state')),{...payload,updated:d.serverTimestamp()}));lastPayload=serialized;lastWrite=Date.now();
 }
 let data=await observe(code);
 // A cached snapshot may lag a successful write by a tick.
 if(data&&!data.state)data={...data,state:payload};
 return publicRoom(data);
}
async function join(x){
 const d=await initialize(),code=String(x.code),auto=x.team==null||x.team==='auto';
 // Stagger simultaneous arrivals, then use the latest room roster.
 if(auto)await new Promise(resolve=>setTimeout(resolve,100+crypto.getRandomValues(new Uint32Array(1))[0]%650));
 const data=await fresh(code),room=publicRoom(data);
 if(String(x.session)!==room.session||!room.session)throw Error('La partie a changé. Réessaie.');
 const old=data.members?.[d.uid];
 if(old?.session===room.session){
  if(!auto&&Number(old.team)!==Number(x.team))throw Error('Ce téléphone est déjà inscrit à une autre équipe.');
  if(room.teams[Number(old.team)])return {token:d.uid,team:Number(old.team),session:room.session,room};
 }
 let i=Number(x.team);
 if(auto){
  const available=room.teams.map((t,i)=>({i,count:room.joined[i]||0,eliminated:t.eliminated})).filter(t=>!t.eliminated);
  if(!available.length)throw Error('Aucune équipe disponible. Attends la prochaine partie.');
  const min=Math.min(...available.map(t=>t.count)),ties=available.filter(t=>t.count===min);
  i=ties[crypto.getRandomValues(new Uint32Array(1))[0]%ties.length].i;
 }
 if(!Number.isInteger(i)||!room.teams[i]||room.teams[i].eliminated)throw Error('Équipe indisponible.');
 try{await wait(d.set(d.ref(d.db,path(code,'members/'+d.uid)),{team:String(i),session:room.session}))}
 catch(e){
  if(!auto)throw e;
  const current=await fresh(code),m=current?.members?.[d.uid],r=publicRoom(current);
  if(m?.session===room.session&&r.session===room.session)return {token:d.uid,team:Number(m.team),session:r.session,room:r};
  throw e;
 }
 return {token:d.uid,team:i,session:room.session,room:publicRoom(await fresh(code))};
}
async function profile(x){
 const d=await initialize(),code=String(x.code),data=await fresh(code),room=publicRoom(data),m=data.members?.[d.uid];
 if(!m||m.session!==room.session||String(x.session)!==room.session)throw Error('Rejoins la partie.');
 const nick=String(x.nick||'').trim().replace(/\s+/g,' ').slice(0,24);if(!nick)throw Error('Entre un prénom ou surnom.');
 await wait(d.set(d.ref(d.db,path(code,'members/'+d.uid)),{...m,nick}));
 return publicRoom(await fresh(code));
}
async function interact(x){
 const d=await initialize(),code=String(x.code),data=await fresh(code),room=publicRoom(data),m=data.members?.[d.uid],a=room.display?.activity;
 if(!m||m.session!==room.session||String(x.session)!==room.session||!a?.open||a.id!==x.id||!Number.isInteger(x.choice)||!(a.kind==='vote'?[0,1,2].includes(x.choice):x.choice===0))throw Error('Cette activité est terminée.');
 await wait(d.set(d.ref(d.db,path(code,'members/'+d.uid)),{...m,interaction:{id:a.id,choice:x.choice}}));
 return publicRoom(await fresh(code));
}
async function buzz(x){
 const d=await initialize(),code=String(x.code),data=await fresh(code),room=publicRoom(data),member=data.members?.[d.uid];
 if(!member||member.session!==room.session||String(x.session)!==room.session||x.round!==room.round||!room.open||!room.teams[Number(member.team)]||room.teams[Number(member.team)].eliminated)throw Error('Buzzer fermé. Attends le prochain défi.');
 if(room.buzz)return room;
 try{await wait(d.runTransaction(d.ref(d.db,path(code,'buzz')),old=>old?.epoch===room.round?undefined:{uid:d.uid,team:member.team,epoch:room.round,at:d.serverTimestamp()},{applyLocally:false}))}
 catch(e){const updated=publicRoom(await fresh(code));if(updated.buzz)return updated;throw Error('Buzzer fermé ou connexion indisponible.')}
 return publicRoom(await fresh(code));
}
async function leave(x){const d=await initialize();await wait(d.remove(d.ref(d.db,path(String(x.code),'members/'+d.uid))));return {ok:true}}
async function call(url,opts){
 if(!online){const r=await fetch(url,opts),v=await r.json();if(!r.ok)throw Error(v.error||'Connexion indisponible');return v;}
 const u=new URL(url,location.href),x=opts?.body?JSON.parse(opts.body):{};
 if(u.pathname==='/api/host')return host();
 if(u.pathname==='/api/state')return state(x);
 if(u.pathname==='/api/room')return publicRoom(await observe(u.searchParams.get('code')));
 if(u.pathname==='/api/join')return join(x);
 if(u.pathname==='/api/buzz')return buzz(x);
 if(u.pathname==='/api/profile')return profile(x);
 if(u.pathname==='/api/interact')return interact(x);
 if(u.pathname==='/api/leave')return leave(x);
 throw Error('Action inconnue.');
}
function qr(code,team,session){const u=new URL('buzzer.html',base+'/');u.searchParams.set('code',code);if(team!=null){u.searchParams.set('team',team);u.searchParams.set('s',session);}return root.PogneQR.url(u.href)}
root.PogneCloud={online,call,qr,base};
})(window);
