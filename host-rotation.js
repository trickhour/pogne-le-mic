/* Persistent shuffled decks: no repetition until every clip in a context was used.
   The last item of the preceding deck cannot open the next one. */
(function(root){
'use strict';
function pick(pool, memory, random=Math.random){
 const list=[...new Set(pool)].filter(x=>typeof x==='string');
 if(!list.length)return null;
 const key=list.slice().sort().join('|');
 let old=memory[key]||{};
 let remaining=Array.isArray(old.remaining)?[...new Set(old.remaining)].filter(x=>list.includes(x)):[];
 // On an expanded bank, finish the previous rotation plus all the new lines
 // before opening a fresh deck. Keep the last played clip excluded.
 if(!memory[key]){
  const ancestor=Object.keys(memory).map(k=>({k,ids:k.split('|')}))
   .filter(o=>o.ids.length<list.length&&o.ids.every(id=>list.includes(id)))
   .sort((a,b)=>b.ids.length-a.ids.length)[0];
  if(ancestor){
   old=memory[ancestor.k]||{};
   remaining=[...new Set([...(Array.isArray(old.remaining)?old.remaining:[]),...list.filter(id=>!ancestor.ids.includes(id))])].filter(id=>list.includes(id)&&id!==old.last);
   for(let i=remaining.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[remaining[i],remaining[j]]=[remaining[j],remaining[i]]}
  }
 }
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
