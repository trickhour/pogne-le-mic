/* Persistent shuffled decks: no repetition until every clip in a context was used.
   The last item of the preceding deck cannot open the next one. */
(function(root){
'use strict';
function pick(pool, memory, random=Math.random){
 const list=[...new Set(pool)].filter(x=>typeof x==='string');
 if(!list.length)return null;
 const key=list.slice().sort().join('|'), old=memory[key]||{};
 let remaining=Array.isArray(old.remaining)?[...new Set(old.remaining)].filter(x=>list.includes(x)):[];
 if(!remaining.length){
  remaining=list.slice();
  for(let i=remaining.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[remaining[i],remaining[j]]=[remaining[j],remaining[i]]}
  if(remaining.length>1&&remaining[remaining.length-1]===old.last)[remaining[0],remaining[remaining.length-1]]=[remaining[remaining.length-1],remaining[0]];
 }
 const clip=remaining.pop();
 memory[key]={remaining,last:clip};
 return clip;
}
root.PogneHostRotation={pick};
if(typeof module!=='undefined'&&module.exports)module.exports={pick};
})(typeof window==='undefined'?globalThis:window);
