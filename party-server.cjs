/* Optional LAN server. Start on the host computer: node party-server.cjs */
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'), os=require('node:os'), crypto=require('node:crypto');
const {qrSvg}=require('./qr.cjs'),P=require('./party-live.js');
const port=Number(process.env.PORT)||8787, secret=crypto.randomBytes(24).toString('hex'), code=crypto.randomInt(100000,1000000).toString();
let room={session:'',round:'',phase:'ready',teams:[],open:false,buzz:null},lastHostUpdate=0, members=new Map();
function roster(){return room.teams.map((_,i)=>[...members.values()].filter(m=>m.team===i).length)}
function publicRoom(){return {...room,players:[...members.values()].map(m=>({id:m.id,team:m.team,nick:m.nick||'',interaction:m.interaction||null})),joined:roster(),open:room.open&&Date.now()-lastHostUpdate<6000}}
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',png:'image/png',jpg:'image/jpeg',mp3:'audio/mpeg'};
let urls=[];try{urls=Object.values(os.networkInterfaces()).flat().filter(x=>x.family==='IPv4'&&!x.internal).map(x=>'http://'+x.address+':'+port)}catch{}
if(process.env.POGNE_LAN_IP)urls=['http://'+process.env.POGNE_LAN_IP+':'+port];
const local=req=>['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
function send(res,status,data){res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
async function body(req){let s='';for await(const c of req){s+=c;if(s.length>16000)throw Error('too large')}return JSON.parse(s||'{}')}
const server=http.createServer(async(req,res)=>{
 try{
  const u=new URL(req.url,'http://localhost'), route=u.pathname;
  if(route==='/api/host'&&req.method==='GET'){if(!local(req))return send(res,403,{error:'Animateur sur ordinateur local seulement'});return send(res,200,{secret,code,urls})}
  if(route==='/api/qr'&&req.method==='GET'){
   if(!local(req))return send(res,403,{error:'Régie locale seulement'});
   const base=urls[Number(u.searchParams.get('ip')||0)],team=u.searchParams.get('team');
   if(!base)return send(res,404,{error:'Adresse Wi-Fi indisponible'});
   let url=base+'/buzzer.html?code='+code;
   if(team!==null){const i=Number(team);if(!room.session||!Number.isInteger(i)||!room.teams[i])return send(res,400,{error:'Équipe invalide'});url+='&team='+i+'&s='+encodeURIComponent(room.session)}
   res.writeHead(200,{'Content-Type':'image/svg+xml','Cache-Control':'no-store'});return res.end(qrSvg(url));
  }
  if(route==='/api/leave'&&req.method==='POST'){const x=await body(req);if(x.code!==code||String(x.session)!==room.session)return send(res,403,{error:'Salle ou partie incorrecte'});members.delete(String(x.token||''));return send(res,200,{ok:true})}
  if(route==='/api/join'&&req.method==='POST'){
   const x=await body(req);if(x.code!==code)return send(res,403,{error:'Code incorrect'});
   if(!room.session||String(x.session)!==room.session)return send(res,409,{error:'La partie a changé. Scanne le nouveau code.'});
   const auto=x.team==null||x.team==='auto';let token=String(x.token||'');const member=members.get(token);
   if(member&&auto)return send(res,200,{token,playerId:member.id,team:member.team,session:room.session,room:publicRoom()});
   let i=Number(x.team);
   if(auto){const counts=roster(),available=room.teams.map((t,i)=>({i,count:counts[i],eliminated:t.eliminated})).filter(t=>!t.eliminated);if(!available.length)return send(res,409,{error:'Aucune équipe disponible'});const min=Math.min(...available.map(t=>t.count)),ties=available.filter(t=>t.count===min);i=ties[crypto.randomInt(ties.length)].i}
   if(!Number.isInteger(i)||!room.teams[i]||room.teams[i].eliminated)return send(res,409,{error:'Équipe indisponible'});
   if(member&&member.team!==i)return send(res,409,{error:'Ce téléphone est déjà associé à une autre équipe.'});
   if(!member){if(members.size>=200)return send(res,409,{error:'Salle complète'});token=crypto.randomBytes(18).toString('hex');members.set(token,{team:i,id:crypto.randomBytes(8).toString('hex')})}
   return send(res,200,{token,playerId:members.get(token).id,team:i,session:room.session,room:publicRoom()});
  }
  if((route==='/api/profile'||route==='/api/interact')&&req.method==='POST'){
   const x=await body(req),m=members.get(String(x.token||''));
   if(x.code!==code||String(x.session)!==room.session||!m)return send(res,403,{error:'Rejoins la partie.'});
   if(route==='/api/profile'){const nick=P.name(x.nick);if(!nick)return send(res,400,{error:'Entre un prénom ou surnom.'});m.nick=nick;}
   else{const a=room.display?.activity;if(!a?.open||a.id!==x.id||!P.choice(a,x.choice))return send(res,409,{error:'Cette activité est terminée.'});m.interaction={id:a.id,choice:x.choice}}
   return send(res,200,publicRoom());
  }
  if(route==='/api/state'&&req.method==='POST'){
   if(!local(req)||req.headers.authorization!=='Bearer '+secret)return send(res,403,{error:'Non autorisé'});
   const x=await body(req);if(!Array.isArray(x.teams)||x.teams.length>10)return send(res,400,{error:'Équipes invalides'});
   const round=String(x.round||''),session=String(x.session||'');const reset=round!==room.round||session!==room.session||x.reset===true;
   if(session!==room.session)members.clear();const d=x.display||{};room={session,round,phase:String(x.phase),teams:x.teams.map(t=>({name:String(t.name).slice(0,50),score:Number(t.score)||0,eliminated:!!t.eliminated})),open:!!x.open,buzz:reset?null:room.buzz,display:{mode:String(d.mode||''),modeId:String(d.modeId||'').slice(0,30),visual:d.visual==='calm'?'calm':'show',hostSpeech:String(d.hostSpeech||'').slice(0,260),fx:d.fx&&['intro','gold','jackpot','victory','calm','wheel','category'].includes(d.fx.kind)?{id:String(d.fx.id||'').slice(0,100),kind:d.fx.kind,icon:String(d.fx.icon||'').slice(0,16),title:String(d.fx.title||'').slice(0,160),subtitle:String(d.fx.subtitle||'').slice(0,180),at:Number(d.fx.at)||0,duration:Math.min(8000,Math.max(200,Number(d.fx.duration)||2600))}:null,prompt:String(d.prompt||''),mission:String(d.mission||''),seconds:Number(d.seconds)||0,active:Number(d.active)||0,revealed:!!d.revealed,collective:d.collective==null?null:Number(d.collective)||0,target:d.target==null?null:Number(d.target)||0,activity:P.activity(d.activity),award:String(d.award||'').slice(0,180)}};
   lastHostUpdate=Date.now();return send(res,200,publicRoom());
  }
  if(route==='/api/room'&&req.method==='GET'){if(u.searchParams.get('code')!==code)return send(res,403,{error:'Code incorrect'});return send(res,200,publicRoom())}
  if(route==='/api/buzz'&&req.method==='POST'){
   const x=await body(req);if(x.code!==code)return send(res,403,{error:'Code incorrect'});
   const member=members.get(String(x.token||''));if(!member||String(x.session)!==room.session)return send(res,403,{error:'Rejoins ton équipe avant de buzzer.'});const i=member.team;if(!room.open||Date.now()-lastHostUpdate>=6000||x.round!==room.round||!Number.isInteger(i)||!room.teams[i]||room.teams[i].eliminated)return send(res,409,{error:'Buzzer fermé ou équipe indisponible'});
   if(!room.buzz)room.buzz={team:i,name:room.teams[i].name,at:Date.now(),playerId:member.id,playerName:member.nick||''};return send(res,200,publicRoom());
  }
  if(route.startsWith('/api/'))return send(res,404,{error:'Route inconnue'});
  if(req.method!=='GET')return send(res,405,{error:'Méthode invalide'});
  const file=route==='/'?'index.html':decodeURIComponent(route.slice(1)),ext=path.extname(file).slice(1);
  if(!/^[a-zA-Z0-9_.-]+$/.test(file)||!types[ext]||file.startsWith('.'))return send(res,404,{error:'Introuvable'});
  const full=path.join(__dirname,file);if(!fs.existsSync(full)||!fs.statSync(full).isFile())return send(res,404,{error:'Introuvable'});
  res.writeHead(200,{'Content-Type':types[ext],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});fs.createReadStream(full).pipe(res);
 }catch{if(!res.headersSent)send(res,400,{error:'Requête invalide'});else res.end()}
});
if(require.main===module)server.listen(port,'0.0.0.0',()=>console.log('POGNE LE MIC — animateur : http://localhost:'+port+'\nTéléphones : '+(urls.map(u=>u+'/buzzer.html').join(' ou ')||'Adresse IPv4 de cet ordinateur :'+port+'/buzzer.html')+'\nCode de salle : '+code+'\nCtrl+C pour fermer. Wi-Fi privé seulement.'));
module.exports=server;
