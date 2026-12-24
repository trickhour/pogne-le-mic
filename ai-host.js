/* Private AI client. API credentials stay on the Worker; the host access code is in this tab's memory only. */
(function(root){'use strict';
const actions={none:'Aucune action',cheer:'Célébration visuelle',vote:'Lancer un vote du public',mission:'Lancer une mission secrète',collective:'Lancer un défi collectif',encourage:'Encouragement visuel'};
function endpoint(raw){const u=new URL(String(raw||'').trim());if(u.protocol!=='https:'||!u.hostname.endsWith('.workers.dev')||u.username||u.password||u.search||u.hash||!['','/'].includes(u.pathname))throw Error('Entre l’adresse HTTPS de ton Worker (…workers.dev).');return u.origin}
function create(fetcher=fetch){
 let connection=null,history=[],party='',last=null,busy=false,modelVerified=false;
 function reset(id){id=String(id||'');if(id!==party){party=id;history=[];last=null}}
 async function request(route,options={}){if(!connection)throw Error('Connecte d’abord ton serveur IA.');const c=connection,r=await fetcher(c.url+route,{...options,headers:{Authorization:'Bearer '+c.code,...(options.body?{'Content-Type':'application/json'}:{})},cache:'no-store',signal:AbortSignal.timeout(45000)});let d;try{d=await r.json()}catch{throw Error('Réponse du serveur IA invalide.')}if(!r.ok)throw Error(String(d.error||'Connexion IA impossible.'));return d}
 async function connect(url,code){if(busy)throw Error('Une demande est déjà en cours.');const validated=endpoint(url),secret=String(code||'').trim();if(secret.length<24)throw Error('Le code régie doit avoir au moins 24 caractères.');connection={url:validated,code:secret,model:''};modelVerified=false;busy=true;try{const data=await request('/health');if(!data.ok)throw Error('Serveur non configuré.');connection.model=String(data.model||'');return connection.model}catch(e){connection=null;throw e}finally{busy=false}}
 async function send(message,context,auto=false){if(busy)throw Error('L’IA prépare déjà une réponse.');if(!connection)throw Error('Connecte d’abord ton serveur IA.');const text=String(message||'').trim().slice(0,600);if(!text)throw Error('Écris un message.');const session=party;busy=true;try{const d=await request('/chat',{method:'POST',body:JSON.stringify({message:text,context,history:history.slice(-10),auto})});if(session!==party)throw Error('Nouvelle partie : réponse précédente ignorée.');if(typeof d.reply!=='string'||!Object.prototype.hasOwnProperty.call(actions,d.action))throw Error('Réponse IA invalide.');modelVerified=true;last={reply:d.reply.slice(0,300),action:d.action,stamp:Date.now(),phase:context.phase,rounds:context.rounds};history.push({role:'user',content:text},{role:'assistant',content:last.reply});history=history.slice(-20);return last}finally{busy=false}}
 function clear(){history=[];last=null}
 function disconnect(){if(busy)return false;connection=null;modelVerified=false;clear();return true}
 return {connect,send,reset,clear,disconnect,status:()=>({connected:!!connection,model:connection?.model||'',verified:modelVerified,busy,history:history.slice(),last,party}),actions};
}
root.PogneAI={create,endpoint,actions};
if(typeof module!=='undefined'&&module.exports)module.exports={create,endpoint,actions};
})(typeof window!=='undefined'?window:globalThis);
