/* Shared visual cues. Public event payload contains only visible stage text, never answers. */
(function(){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const glints=[[3,8],[12,16],[18,30],[26,18],[33,11],[44,6],[53,15],[68,12],[78,25],[88,14],[97,9],[4,68],[14,81],[30,91],[45,96],[58,94],[77,90],[93,78],[97,68]];
const colors=['#ffe3a0','#ff8fd7','#87edff','#fff0bf'];
function ambient(){return '<div class="p52ambient" aria-hidden="true"><div class="p52wash"></div>'+[[-2,-15,'var(--show-a)'],[19,-9,'var(--show-b)'],[62,12,'var(--show-a)'],[82,18,'var(--show-b)']].map(([x,a,c],i)=>'<i class="p52beam" style="--x:'+x+'%;--angle:'+a+'deg;--light:'+c+';--delay:-'+(i*2.2)+'s"></i>').join('')+glints.map(([x,y],i)=>'<i class="p52glint" style="--x:'+x+'%;--y:'+y+'%;--size:'+(5+(i%4)*3)+'px;--delay:-'+(i*.61%5).toFixed(2)+'s"></i>').join('')+'<div class="p52rail"></div></div>'}
function event(root,cue,remaining){
 if(!root||!cue||!cue.kind||!cue.title)return;
 const duration=Math.max(180,Math.min(8000,Number(remaining)||Number(cue.duration)||2600));
 const old=root.querySelector('.p52event');if(old&&old.isConnected)old.remove();
 const el=document.createElement('div');el.className='p52event';el.setAttribute('data-kind',cue.kind);el.setAttribute('aria-hidden','true');el.style.setProperty('--duration',duration/1000+'s');
 const particles=Array.from({length:cue.kind==='calm'?12:34},(_,i)=>{const angle=(i*137.508)*Math.PI/180, r=160+(i*43%330);return '<i style="--dx:'+Math.round(Math.cos(angle)*r)+'px;--dy:'+Math.round(Math.sin(angle)*r)+'px;--size:'+(4+i%6)+'px;--delay:'+(i%5*.045)+'s;--color:'+colors[i%4]+'"></i>'}).join('');
 el.innerHTML='<div class="p52eventGlow"></div><div class="p52frame"></div><div class="p52eventBeams">'+[2,22,58,82].map((x,i)=>'<i style="--x:'+x+'%;--delay:'+i*.085+'s"></i>').join('')+'</div><div class="p52particles">'+particles+'</div><div class="p52eventCard"><div class="p52eventIcon">'+esc(cue.icon||'🎤')+'</div><strong class="p52eventTitle">'+esc(cue.title)+'</strong>'+(cue.subtitle?'<span class="p52eventSubtitle">'+esc(cue.subtitle)+'</span>':'')+'</div>';
 root.append(el);setTimeout(()=>{if(el.isConnected)el.remove()},duration+100);return el;
}
window.PogneFX={ambient,event};
if(document.body&&document.body.classList&&(document.body.classList.contains('studio')||document.body.classList.contains('show-side'))){document.body.insertAdjacentHTML('afterbegin',ambient())}
})();
