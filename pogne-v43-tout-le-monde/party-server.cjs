/* Optional LAN server. Start on the host computer: node party-server.cjs */
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'), os=require('node:os'), crypto=require('node:crypto');
const port=Number(process.env.PORT)||8787, secret=crypto.randomBytes(24).toString('hex'), code=crypto.randomInt(100000,1000000).toString();
let room={session:'',round:'',phase:'ready',teams:[],open:false,buzz:null},lastHostUpdate=0;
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
  if(route==='/api/state'&&req.method==='POST'){
   if(!local(req)||req.headers.authorization!=='Bearer '+secret)return send(res,403,{error:'Non autorisé'});
   const x=await body(req);if(!Array.isArray(x.teams)||x.teams.length>10)return send(res,400,{error:'Équipes invalides'});
   const round=String(x.round||''),session=String(x.session||'');const reset=round!==room.round||session!==room.session||x.reset===true;
   const d=x.display||{};room={session,round,phase:String(x.phase),teams:x.teams.map(t=>({name:String(t.name).slice(0,50),score:Number(t.score)||0,eliminated:!!t.eliminated})),open:!!x.open,buzz:reset?null:room.buzz,display:{mode:String(d.mode||''),prompt:String(d.prompt||''),mission:String(d.mission||''),seconds:Number(d.seconds)||0,active:Number(d.active)||0,revealed:!!d.revealed,collective:d.collective==null?null:Number(d.collective)||0,target:d.target==null?null:Number(d.target)||0}};
   lastHostUpdate=Date.now();return send(res,200,room);
  }
  if(route==='/api/room'&&req.method==='GET'){if(u.searchParams.get('code')!==code)return send(res,403,{error:'Code incorrect'});return send(res,200,{...room,open:room.open&&Date.now()-lastHostUpdate<6000})}
  if(route==='/api/buzz'&&req.method==='POST'){
   const x=await body(req);if(x.code!==code)return send(res,403,{error:'Code incorrect'});
   const i=Number(x.team);if(!room.open||Date.now()-lastHostUpdate>=6000||x.round!==room.round||!Number.isInteger(i)||!room.teams[i]||room.teams[i].eliminated)return send(res,409,{error:'Buzzer fermé ou équipe indisponible'});
   if(!room.buzz)room.buzz={team:i,name:room.teams[i].name,at:Date.now()};return send(res,200,room);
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
