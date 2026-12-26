(function(root){'use strict';
const colors=['#f33fc2','#40cafa','#ffc94e','#6cf0ac','#a990ff','#ff845c','#49f0e3','#e8ef70','#fc84ad','#8cafff'];
const votes=['Un duo improvisé','Une imitation de vedette','Une danse complètement folle'];
const missions=['Fais semblant de jouer un solo de guitare invisible.','Fais applaudir trois personnes sans dire un mot.','Prends ta plus belle pose de vedette rock.','Fais un pas de danse ridicule, mais assume-le!','Mime un batteur beaucoup trop intense.','Fais un salut de vedette à quelqu’un de ton équipe.','Invite ton équipe à faire un mini cri de ralliement.','Fais une révérence digne d’une finale de télé.'];
function mission(id,token){let h=0;for(const c of String(id)+String(token))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return missions[h%missions.length]}
function name(v){return String(v||'').trim().replace(/\s+/g,' ').slice(0,24)}
function activity(a){return a&&/^[a-z0-9-]{1,60}$/.test(a.id)&&['vote','mission','collective'].includes(a.kind)&&typeof a.open==='boolean'?{id:a.id,kind:a.kind,open:a.open}:null}
function choice(a,n){return a?.kind==='vote'?[0,1,2].includes(n):n===0}
function tally(room){const a=activity(room?.display?.activity),counts=[0,0,0];if(a)for(const p of room.players||[])if(p.interaction?.id===a.id&&choice(a,p.interaction.choice))counts[p.interaction.choice]++;return counts}
const api={colors,votes,mission,name,activity,choice,tally};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PogneLive=api;
})(typeof window!=='undefined'?window:this);
