/* POGNE LE MIC V33 — standalone rules engine, no network dependency. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Pogne33=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const norm=s=>String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const songKey=x=>norm(x.songs[0][0])+'|'+norm(x.songs[0][1]);
const MODES={
 classic:{name:'Classique+',icon:'🎤',desc:'Trouve une chanson contenant le mot.',image:'stage.jpg'},
 time:{name:'Machine à remonter le temps',icon:'📻',desc:'Années, décennies et ordre chronologique.',image:'card-challenge.jpg'},
 duel:{name:'Duel musical',icon:'⚔️',desc:'Deux équipes, un mot, des chansons différentes.',image:'card-power.jpg'},
 jackpot:{name:'Grand jackpot',icon:'🏆',desc:'Réussis cinq défis consécutifs.',image:'card-jackpot.jpg'},
 wild:{name:'Party déchaîné',icon:'🪩',desc:'Défis imprévus, pouvoirs et surprises.',image:'card-surprise.jpg'},
 recognize:{name:'Reconnaissance musicale',icon:'🎧',desc:'Écoute un extrait avec ton animateur et devine.',image:'disco.jpg'},
 tournament:{name:'Tournoi des micros',icon:'🏟️',desc:'Qualifications, demi-finale et grande finale.',image:'stage-wow.jpg'},
 showtime:{name:'Soirée complète',icon:'✨',desc:'Six épreuves en rotation, surprises et grande finale.',image:'stage-wow.jpg'},
 together:{name:'Party sans pression',icon:'🎉',desc:'Tout le monde joue ensemble pour remplir la jauge de plaisir.',image:'stage-wow.jpg'}
};
const SHOW_MODES=['classic','time','wild','recognize','duel','jackpot'];
function showMode(s){return s.mode==='showtime'?SHOW_MODES[Math.floor(s.rounds/s.teams.length)%SHOW_MODES.length]:s.mode}
const SHOW_EVENTS=[{name:'Points mystères',icon:'🎁',bonus:2},{name:'Micro en or',icon:'🌟',bonus:3},{name:'Défi collectif',icon:'🤝',collective:true},{name:'Retour en force',icon:'⚡',bonus:1},{name:'Tapis rouge',icon:'🎉',bonus:2},{name:'Le public décide',icon:'📣',collective:true,mission:'Le public choisit un geste de célébration : tout le monde participe.'},{name:'Freeze disco',icon:'🕺',collective:true,mission:'À la fin du refrain, tout le monde se fige dans une pose disco.'},{name:'Duo surprise',icon:'🎭',collective:true,mission:'Deux volontaires de différentes équipes forment un duo; personne ne chante seul.'}];
const FUN_CHALLENGES={
 tranquille:[{type:'word',label:'Duo complice',mission:'Deux personnes chantent ensemble. Personne ne chante seul.',seconds:40},{type:'hum',label:'Fredonnement solidaire',mission:'Une personne fredonne et toute la salle peut aider.',seconds:40},{type:'word',label:'Indice cadeau',mission:'Une autre équipe offre un indice avant la réponse.',seconds:40}],
 festif:[{type:'word',label:'Tous au refrain',mission:'Toute la salle chante le refrain dès que la chanson est trouvée.',seconds:35},{type:'word',label:'Micro voyageur',mission:'Change de chanteur à chaque ligne ou à chaque nouvelle idée.',seconds:35},{type:'hum',label:'Chef d’orchestre',mission:'Mime ou fredonne; les autres devinent et t’accompagnent.',seconds:35},{type:'word',label:'Duo surprise',mission:'Choisis une personne d’une autre équipe pour chanter avec toi.',seconds:35}],
 dechaine:[{type:'word',label:'Danse du refrain',mission:'Trouve la chanson puis invente un mouvement repris par tout le monde.',seconds:30},{type:'word',label:'Imitation impossible',mission:'Chante avec une voix amusante. Le rire est encouragé.',seconds:30},{type:'hum',label:'Vedette mystère',mission:'Mime, danse ou fredonne pendant que toute la salle cherche.',seconds:30},{type:'word',label:'Chœur géant',mission:'Tout le monde peut chanter ensemble dès que la chanson est trouvée.',seconds:30}]
};
const CARDS={
 steal:{name:'Vol de points',icon:'💰',desc:'Prends jusqu’à 2 points à une autre équipe.'},
 shield:{name:'Bouclier',icon:'🛡️',desc:'Bloque la prochaine attaque.'},
 retry:{name:'Seconde chance',icon:'🔄',desc:'Remplace le défi actuel sans perdre ton tour.'},
 gold:{name:'Micro d’or',icon:'🎤',desc:'Double le prochain gain du défi.'},
 sabotage:{name:'Sabotage',icon:'💣',desc:'Retire 10 secondes au prochain défi adverse (minimum 10 s).'},
 jackpot:{name:'Jackpot',icon:'🏆',desc:'Gagne 5 points supplémentaires au prochain défi réussi.'}
};
const CHALLENGES=[
 {type:'word',label:'Duo improvisé',mission:'Chantez ensemble un passage contenant le mot.',seconds:30},
 {type:'word',label:'Éclair',mission:'Trouve une chanson contenant le mot en 10 secondes!',seconds:10},
 {type:'hum',label:'Sans paroles',mission:'Choisis une chanson de la catégorie en secret; ton équipe doit la reconnaître en t’écoutant fredonner.',seconds:30},
 {type:'word',label:'Autre génération',mission:'Chante une chanson contenant le mot, mais d’une autre décennie que celle affichée.',seconds:30},
 {type:'word',label:'L’imitateur',mission:'Chante une chanson contenant le mot avec une imitation d’artiste.',seconds:30},
 {type:'word',label:'Tour du monde',mission:'Chante une chanson dans une autre langue avec une traduction du mot. L’animateur valide librement.',seconds:30},
 {type:'word',label:'En rafale',mission:'Trouve trois chansons différentes contenant le mot.',seconds:30},
 {type:'duel',label:'Duel des refrains',mission:'À tour de rôle, trouve une nouvelle chanson contenant le mot.',seconds:15}
];
const PARTY_MOMENTS=[
 {name:'Cri de ralliement',icon:'📣',mission:'Chaque équipe invente un cri de ralliement de trois secondes.',moment:true},
 {name:'Pose de vedette',icon:'📸',mission:'Tout le monde prend une pose de vedette pendant le jingle.',moment:true},
 {name:'Applaudimètre',icon:'👏',mission:'Le public applaudit l’équipe qui vient de jouer, sans classement.',moment:true},
 {name:'Chef d’orchestre',icon:'🎼',mission:'Une personne mime l’orchestre; les autres l’accompagnent.',moment:true},
 {name:'Ralenti télé',icon:'🎬',mission:'Faites votre célébration au ralenti comme à la télévision.',moment:true},
 {name:'Tour de compliments',icon:'💖',mission:'Chaque équipe dit un compliment musical à une autre équipe.',moment:true}
];
function pick(a,rng){return a[Math.min(a.length-1,Math.floor(rng()*a.length))]}
function shuffle(a,rng){a=a.slice();for(let i=a.length-1;i;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function create(config={}){
 const names=(config.names||['Équipe 1','Équipe 2']).slice(0,10).map((n,i)=>String(n).trim().slice(0,50)||'Équipe '+(i+1));if(names.length<2)throw Error('Deux équipes minimum');
 const mode=MODES[config.mode]?config.mode:'classic';
 return {version:33,mode,teams:names.map((name,i)=>({name,avatar:String(config.avatars?.[i]||['🎤','⭐','🪩','🎸','🎧','🎹','🥁','🎷','🎺','🎵'][i]||'🎤'),color:String(config.colors?.[i]||['#ff68d4','#55dcff','#ffd166','#65efbd','#b99cff'][i%5]),score:0,success:0,fail:0,streak:0,best:0,cards:[],shield:0,gold:0,jackpot:0,sabotage:0,eliminated:false})),partyTheme:['classic','christmas','birthday','camping','eighties'].includes(config.partyTheme)?config.partyTheme:'classic',partyTitle:String(config.partyTitle||'').trim().slice(0,60),partySurprises:config.partySurprises!==false,lastSurprise:0,categories:config.categories||[],language:config.language||'all',goal:Math.max(0,Math.min(999,Number(config.goal)||0)),maxRounds:Math.max(5,Math.min(100,Number(config.maxRounds)||20)),finaleEnabled:mode==='together'?false:config.finaleEnabled!==false,avoidHistory:config.avoidHistory!==false,ambiance:['tranquille','festif','dechaine'].includes(config.ambiance)?config.ambiance:'festif',collective:mode==='together'?{success:0,target:Math.max(3,Math.ceil(Math.max(5,Math.min(100,Number(config.maxRounds)||20))*.65)),publicAward:null,publicAwards:{}}:null,active:0,round:null,phase:'ready',rounds:0,used:[],history:[],finale:false,finaleLeft:0,jackpotStreak:0,events:[],tournament:mode==='tournament'?{stage:'qualifications',stageRounds:0}:null,settings:{voice:config.voice!==false,sound:config.sound!==false,music:config.music!==false,aiJudge:config.aiJudge!==false,autoMic:config.autoMic!==false,autoValidate:!!config.autoValidate,autoShow:config.autoShow===true,musicVolume:Math.max(0,Math.min(1,Number(config.musicVolume??.42))),effectsVolume:Math.max(0,Math.min(1,Number(config.effectsVolume??.72))),voiceVolume:Math.max(0,Math.min(1,Number(config.voiceVolume??.8))),volume:Math.max(0,Math.min(1,Number(config.volume??.65)))},start:Date.now()};
}
const hasYear=x=>Number.isInteger(x.year)&&x.year>=1800&&x.year<=2100;
function candidateRows(s,bank,archive=[]){
 const mode=showMode(s);
 const usedKeys=new Set(s.used.map(u=>u.key)),usedWords=new Set(s.used.map(u=>u.word)),arch=new Set(s.avoidHistory?archive:[]);
 return bank.filter(x=>(mode==='time'?hasYear(x):mode==='recognize'?true:!x.instrumental)&&(!s.categories.length||s.categories.includes(x.category))&&(s.language==='all'||!s.language||x.lang.split('/').includes(s.language))&&!usedKeys.has(songKey(x))&&!usedWords.has(norm(x.word))&&!arch.has(songKey(x)));
}
function reserve(s,x){s.used.push({id:x.id,key:songKey(x),word:norm(x.word)});}
function draw(s,bank,archive=[],rng=Math.random,now=Date.now(),wheelCategory=null){
 if(!['ready','review'].includes(s.phase))return {ok:false,error:'Termine le défi actuel.'};
 const available=candidateRows(s,bank,archive);
 if(!available.length)return {ok:false,error:'Aucune chanson disponible. Élargis les catégories ou réinitialise l’historique.'};
 const mode=showMode(s);let challenge={type:'word',label:'Pogne le mic',mission:'Chante une chanson contenant le mot affiché.',seconds:30};
 if(s.finale){challenge={type:mode==='time'?'year':'word',label:'Grande finale',mission:mode==='time'?'Trouve l’année exacte.':'Chante une chanson contenant le mot. Ce défi vaut 2 points.',seconds:30}}
 else if(mode==='time'){const t=pick(['year','decade','order'],rng);challenge={type:t,label:t==='order'?'Ordre chronologique':t==='decade'?'Quelle décennie?':'Quelle année?',mission:t==='order'?'Classe les chansons de la plus ancienne à la plus récente.':t==='decade'?'Devine la décennie de sortie.':'Devine l’année exacte de sortie.',seconds:30}}
 else if(mode==='recognize')challenge={type:'recognition',label:'Reconnaissance musicale',mission:'L’animateur fait jouer un extrait, puis l’équipe donne son titre.',seconds:30};
 else if(mode==='duel')challenge={type:'duel',label:'Duel musical',mission:'Les équipes alternent : une nouvelle chanson avec le mot à chaque passage.',seconds:15};
 else if(mode==='wild'||mode==='jackpot')challenge={...pick(CHALLENGES,rng)};
 else if(mode==='together')challenge={...pick(FUN_CHALLENGES[s.ambiance]||FUN_CHALLENGES.festif,rng)}; 
 if(mode==='jackpot'&&challenge.type==='duel')challenge={...CHALLENGES[0]};
 let event=null;const elapsed=s.rounds+1-(s.lastSurprise||0);
 if(s.partySurprises!==false&&!s.finale&&['showtime','together'].includes(s.mode)&&elapsed>=2&&(elapsed>=4||rng()<.42)){
  const pool=s.mode==='showtime'?SHOW_EVENTS:[{name:'Indice offert',icon:'🎁',gift:'hint'},{name:'Temps cadeau',icon:'💛',gift:'time'},{name:'Chœur géant',icon:'🤝',collective:true},{name:'Le refrain des robots',icon:'🤖',collective:true,mission:'Chantez le refrain en voix de robot, si vous le souhaitez!'},{name:'Orchestre de salon',icon:'🎺',collective:true,mission:'Accompagnez le refrain avec des instruments imaginaires!'},{name:'Duo de vedettes',icon:'🎭',collective:true,mission:'Deux volontaires chantent, tout le monde peut les accompagner.'},...PARTY_MOMENTS];
  event={...pick(pool,rng)};s.lastSurprise=s.rounds+1;
 }

 if(event?.collective){challenge={type:'word',label:'Défi collectif',mission:event.mission?event.mission+' Trouvez une chanson contenant le mot.':'Toutes les équipes chantent ensemble une chanson contenant le mot.',seconds:30};event.bonus=1}
 let wheelPool=wheelCategory?available.filter(x=>x.category===wheelCategory):available;
 const yearChallenge=['year','decade','order'].includes(challenge.type)||challenge.label==='Autre génération';
 if(yearChallenge)wheelPool=wheelPool.filter(hasYear);
 else if(challenge.type!=='recognition')wheelPool=wheelPool.filter(x=>!x.instrumental);
 if(!wheelPool.length&&challenge.label==='Autre génération'){
  challenge={type:'word',label:'Pogne le mic',mission:'Chante une chanson contenant le mot affiché.',seconds:30};
  wheelPool=(wheelCategory?available.filter(x=>x.category===wheelCategory):available).filter(x=>!x.instrumental);
 }
 if(!wheelPool.length&&event?.collective&&(mode==='time'||mode==='recognize')){
  challenge=mode==='time'?{type:'year',label:'Quelle année?',mission:'Devine l’année de sortie.',seconds:30}:{type:'recognition',label:'Reconnaissance musicale',mission:'L’animateur fait jouer un extrait, puis l’équipe donne son titre.',seconds:30};
  event=null;wheelPool=(wheelCategory?available.filter(x=>x.category===wheelCategory):available).filter(x=>mode!=='time'||hasYear(x));
 }
 if(!wheelPool.length)return {ok:false,error:'Cette catégorie est épuisée pour ce défi.'};
 let songs=[pick(wheelPool,rng)];
 if(challenge.type==='order'){const other=shuffle(available.filter(x=>hasYear(x)&&songKey(x)!==songKey(songs[0])&&x.year!==songs[0].year),rng);for(const x of other){if(songs.length===3)break;if(!songs.some(y=>songKey(y)===songKey(x)||y.year===x.year||norm(y.word)===norm(x.word)))songs.push(x)}if(songs.length!==3){songs=songs.slice(0,1);challenge={type:'decade',label:'Quelle décennie?',mission:'Devine la décennie de sortie.',seconds:30}}}
 for(const x of songs)reserve(s,x);
 const team=s.teams[s.active];let seconds=Math.max(10,challenge.seconds-team.sabotage)+(event?.gift==='time'?15:0);team.sabotage=0;
 s.round={...challenge,items:songs.map(x=>x.id),order:shuffle(songs.map(x=>x.id),rng),actor:s.active,starter:s.active,opponent:(s.active+1)%s.teams.length,submissions:[],seconds,remaining:seconds,deadline:challenge.type==='recognition'?null:now+seconds*1000,paused:challenge.type==='recognition',reply:false,replyOffered:false,referenceShown:false,result:null};
 if(challenge.label==='Autre génération')s.round.referenceDecade=Math.floor(songs[0].year/10)*10;
 if(challenge.label==='Tour du monde')s.round.referenceLanguage=songs[0].hintLanguage;
 s.round.showMode=mode;s.round.event=event;s.round.wheelCategory=wheelCategory||songs[0].category;s.phase='active';return {ok:true,round:s.round,songs};
}
function addCard(s,index,card){const t=s.teams[index];if(t.cards.length>=5)return null;t.cards.push(card);return card}
function awardCard(s,i,rng){return addCard(s,i,pick(Object.keys(CARDS),rng))}
function nextActive(s,from){for(let n=1;n<=s.teams.length;n++){const i=(from+n)%s.teams.length;if(!s.teams[i].eliminated)return i}return 0}
function tournamentCut(s,keep,stage){const ranked=s.teams.map((t,i)=>({t,i})).filter(x=>!x.t.eliminated).sort((a,b)=>b.t.score-a.t.score||b.t.success-a.t.success||a.t.fail-b.t.fail);ranked.forEach((x,i)=>{if(i>=keep)x.t.eliminated=true});s.tournament.stage=stage;s.tournament.stageRounds=0;s.active=ranked[0]?.i||0;s.events.push({type:'tournament',stage,qualified:ranked.slice(0,keep).map(x=>x.i)});s.phase='review'}
function advance(s){s.rounds++;if(s.mode==='together'){if(s.rounds>=s.maxRounds){s.phase='podium';return}s.active=nextActive(s,s.round.starter);return}if(s.mode==='tournament'){const tr=s.tournament;tr.stageRounds++;const alive=s.teams.filter(t=>!t.eliminated).length;if(tr.stage==='qualifications'&&tr.stageRounds>=s.teams.length*2){tournamentCut(s,Math.min(4,s.teams.length),'demi-finale');return}if(tr.stage==='demi-finale'&&tr.stageRounds>=alive*2){tournamentCut(s,2,'finale');return}if(tr.stage==='finale'&&tr.stageRounds>=alive*2){s.phase='podium';return}s.active=nextActive(s,s.round.starter);return}if(s.finale){s.finaleLeft--;if(s.finaleLeft<=0){s.phase='podium';return}}else if(s.rounds>=s.maxRounds||(s.goal>0&&s.teams.some(t=>t.score>=s.goal))){if(s.finaleEnabled){s.finale=true;s.finaleLeft=s.teams.length;s.active=0;s.jackpotStreak=0;s.phase='review';return}s.phase='podium';return}if(s.mode==='jackpot'&&!s.finale&&s.jackpotStreak>0&&s.jackpotStreak<5)return;s.active=(s.round.starter+1)%s.teams.length;}
function settle(s,win,winner,bank,rng=Math.random,reason=''){
 if(s.phase!=='active')return {ok:false};const r=s.round;const t=s.teams[winner];const before=Math.max(...s.teams.map(x=>x.score));let score=0,card=null,bonus=0;const failIndex=win?null:r.actor;if(win&&r.type==='duel'){const loser=s.teams[winner===r.starter?r.opponent:r.starter];loser.fail++;loser.streak=0;}
 if(win){score=s.finale?2:r.type==='duel'?2:1;if(t.gold){score*=2;t.gold=0}if(t.jackpot){bonus+=5;t.jackpot=0}t.success++;t.streak++;t.best=Math.max(t.best,t.streak);if(s.mode==='jackpot'&&!s.finale){s.jackpotStreak++;if(s.jackpotStreak===5){bonus+=5;s.jackpotStreak=0}}if((s.mode==='wild'||s.mode==='showtime')&&!s.finale&&(t.success%2===0||rng()<.28))card=awardCard(s,winner,rng);if(s.mode==='together'){s.collective.success++;score=1;bonus=0}else{if(r.event)bonus+=r.event.bonus||0;t.score+=score+bonus}}
 else{const loser=s.teams[failIndex];loser.fail++;loser.streak=0;loser.jackpot=0;if(s.mode==='jackpot')s.jackpotStreak=0;}
 r.result={win,winner,score:score+bonus,collective:s.mode==='together',card,reason,lead:win&&t.score>before&&s.teams.filter(x=>x.score===t.score).length===1};r.deadline=null;r.paused=false;s.phase='review';s.history.push({type:r.type,label:r.label,items:r.items.slice(),team:winner,success:win,points:score+bonus,reason});advance(s);return {ok:true,result:r.result,phase:s.phase};
}
function judge(s,success,bank,rng=Math.random){
 if(s.phase!=='active'||s.round.type==='duel')return {ok:false};
 return settle(s,!!success,s.round.actor,bank,rng);
}
function duel(s,title,accepted,bank,rng=Math.random,now=Date.now()){
 if(s.phase!=='active'||s.round.type!=='duel')return {ok:false};const r=s.round;
 if(!accepted){const winner=r.actor===r.starter?r.opponent:r.starter;return settle(s,true,winner,bank,rng,'Duel remporté')}
 const k=norm(title);if(!k)return {ok:false,error:'Inscris le titre proposé.'};if(r.submissions.some(x=>x.key===k))return {ok:false,error:'Cette chanson a déjà été proposée!'};r.submissions.push({team:r.actor,title:String(title).trim().slice(0,150),key:k});r.actor=r.actor===r.starter?r.opponent:r.starter;r.remaining=15;r.deadline=now+15000;r.paused=false;return {ok:true,continue:true};
}
function reply(s,accept,now=Date.now()){
 if(s.phase!=='active'||s.round.type!=='word'||s.round.reply||s.round.replyOffered)return false;
 const r=s.round;r.replyOffered=true;if(!accept)return false;
 s.teams[r.actor].fail++;s.teams[r.actor].streak=0;r.actor=nextActive(s,r.actor);r.reply=true;r.remaining=15;r.deadline=now+15000;r.paused=false;return true;
}
function answer(s,value,bank,rng=Math.random){
 if(s.phase!=='active')return {ok:false};const r=s.round;const items=r.items.map(id=>bank.find(x=>x.id===id));let good=false,reason='';
 if(r.type==='year'){good=Number(value)===items[0].year;reason=''}
 else if(r.type==='decade'){good=Number(value)===Math.floor(items[0].year/10)*10;reason=''}
 else if(r.type==='order'){const expected=items.slice().sort((a,b)=>a.year-b.year).map(x=>x.id);good=JSON.stringify(value)===JSON.stringify(expected);reason=''}
 else if(r.type==='recognition'){good=norm(value)===norm(items[0].songs[0][0]);reason=''}
 else return {ok:false};
 return settle(s,good,r.actor,bank,rng,reason);
}
function power(s,card,index,target,bank,archive=[],rng=Math.random,now=Date.now()){
 if(!['ready','active','review'].includes(s.phase)||!['wild','showtime'].includes(s.mode)||s.finale)return {ok:false,error:'Pouvoir indisponible.'};const current=s.phase==='active'?s.round.actor:s.active;if(index!==current)return {ok:false,error:'Ce n’est pas ton tour.'};
 const t=s.teams[index],slot=t.cards.indexOf(card);if(slot<0)return {ok:false,error:'Carte non disponible.'};const victim=s.teams[target];if(['steal','sabotage'].includes(card)&&(!victim||target===index))return {ok:false,error:'Choisis une équipe adverse.'};
 if(card==='retry'&&(s.phase!=='active'||s.round.reply||s.round.type==='duel'||!candidateRows(s,bank,archive).length))return {ok:false,error:'Seconde chance indisponible pour ce défi.'};
 if(card==='shield'&&t.shield)return {ok:false,error:'Bouclier déjà actif.'};if(card==='gold'&&t.gold||card==='jackpot'&&t.jackpot)return {ok:false,error:'Pouvoir déjà actif.'};
 t.cards.splice(slot,1);let message=CARDS[card].name;
 if(['steal','sabotage'].includes(card)){if(victim.shield){victim.shield=0;message=victim.name+' a bloqué l’attaque!'}else if(card==='steal'){const n=Math.min(2,victim.score);victim.score-=n;t.score+=n;message=n+' point(s) volé(s) à '+victim.name}else{victim.sabotage=10;message=victim.name+' perdra 10 secondes au prochain défi.'}}
 else if(card==='shield')t.shield=1;else if(card==='gold')t.gold=1;else if(card==='jackpot')t.jackpot=1;else if(card==='retry'){s.phase='ready';s.round=null;const next=draw(s,bank,archive,rng,now);if(!next.ok)return next;message='Nouveau défi!'}
 return {ok:true,message};
}
function remaining(s,now=Date.now()){const r=s.round;if(!r)return 0;return r.paused||r.deadline===null?r.remaining:Math.max(0,Math.ceil((r.deadline-now)/1000))}
function pause(s,now=Date.now()){if(s.phase!=='active'||s.round.paused)return false;s.round.remaining=remaining(s,now);s.round.deadline=null;s.round.paused=true;return true}
function resume(s,now=Date.now()){if(s.phase!=='active'||!s.round.paused||s.round.remaining<=0)return false;s.round.deadline=now+s.round.remaining*1000;s.round.paused=false;return true}
function forceFinale(s){if(s.mode==='together'||s.phase==='active'||s.phase==='podium'||s.finale)return false;s.finale=true;s.finaleLeft=s.teams.length;s.active=0;s.jackpotStreak=0;return true}
function finish(s){if(s.phase==='active')return false;s.phase='podium';return true}
return {MODES,CARDS,CHALLENGES,FUN_CHALLENGES,SHOW_MODES,showMode,norm,songKey,create,candidateRows,draw,judge,duel,reply,answer,power,remaining,pause,resume,forceFinale,finish,addCard};
});
