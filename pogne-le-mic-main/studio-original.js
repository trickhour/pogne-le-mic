/* Pogne le mic! — direction artistique studio télé originale, sans emojis. */
(()=>{
  const style=document.createElement('style');
  style.textContent=`
    :root{--pm-ink:#10091f;--pm-violet:#27104d;--pm-pink:#ff2aa8;--pm-cyan:#47f4ff;--pm-gold:#ffe27a}
    html{background:var(--pm-ink)}
    body{background:radial-gradient(ellipse at 50% -12%,#74246d 0,#32104e 34%,#10091f 72%)!important;min-height:100vh;overflow-x:hidden;position:relative}
    body:before,body:after{content:"";position:fixed;pointer-events:none;z-index:-1;inset:0}
    body:before{background:linear-gradient(115deg,transparent 0 30%,#47f4ff18 39%,#47f4ff05 45%,transparent 51%),linear-gradient(245deg,transparent 0 30%,#ff2aa818 39%,#ff2aa805 45%,transparent 51%);mix-blend-mode:screen;animation:pmSweep 8s ease-in-out infinite alternate}
    body:after{background:repeating-linear-gradient(0deg,transparent 0 5px,#fff 6px,transparent 7px);opacity:.018}
    .pmRig{position:fixed;z-index:-1;top:0;left:50%;width:min(1100px,94vw);height:22px;transform:translateX(-50%);border:2px solid #ffe27a;border-top:0;border-radius:0 0 16px 16px;background:linear-gradient(90deg,#ff2aa8,#ffe27a,#47f4ff,#ffe27a,#ff2aa8);box-shadow:0 0 12px #ffe27a,0 0 32px #ff2aa899}
    .pmRig:before{content:"";position:absolute;inset:4px 18px;background:repeating-linear-gradient(90deg,#fff 0 3px,transparent 3px 32px);opacity:.8;filter:drop-shadow(0 0 5px #fff)}
    .pmFloor{position:fixed;z-index:-1;left:50%;bottom:-34px;width:min(1200px,130vw);height:180px;transform:translateX(-50%) perspective(300px) rotateX(58deg);background:linear-gradient(#47f4ff1c 1px,transparent 1px),linear-gradient(90deg,#ff2aa81c 1px,transparent 1px);background-size:42px 28px;mask-image:linear-gradient(to top,transparent,#000 38%,transparent);animation:pmFloorMove 3s linear infinite}
    .pmGlow{position:fixed;z-index:-1;top:12vh;width:20vw;height:62vh;opacity:.3;filter:blur(18px);pointer-events:none;transform-origin:top center;animation:pmBeam 5s ease-in-out infinite alternate}
    .pmGlow.left{left:5%;background:linear-gradient(180deg,#47f4ff,transparent);transform:rotate(18deg)}
    .pmGlow.right{right:5%;background:linear-gradient(180deg,#ff2aa8,transparent);transform:rotate(-18deg);animation-delay:-2.4s}
    .brand{filter:drop-shadow(0 0 18px #ff2aa877);position:relative}
    .brand:after{content:"STUDIO • DIRECT • ORIGINAL";display:block;color:#7efaff;font:800 11px/1.2 system-ui;letter-spacing:.34em;margin-top:7px;opacity:.8}
    main>section,#home18,#panel18,#scoreboard,.utility,.tools{border-color:#8a4fff!important;box-shadow:0 18px 55px #0008,0 0 28px #ff2aa81c!important;background:linear-gradient(145deg,#2b1249eF,#120a25f2)!important}
    button{border:1px solid #ffca68!important;background:linear-gradient(135deg,#40175f,#1b173d)!important;box-shadow:inset 0 1px #ffffff22,0 7px 0 #0c0718,0 0 18px #ff2aa833!important;transition:transform .16s ease,filter .16s ease!important}
    button:hover{filter:brightness(1.3) saturate(1.2);transform:translateY(-2px)}
    button.primary{background:linear-gradient(110deg,#ff2aa8,#ff8a4c 48%,#ffe27a)!important;color:#1a0b27!important}
    #play{position:relative;isolation:isolate;overflow:hidden;border:1px solid #ffce72!important;box-shadow:0 0 0 2px #ff2aa822,0 0 0 8px #47f4ff0d,0 25px 80px #000b,0 0 65px #ff2aa833!important}
    #play:after{content:"";position:absolute;inset:14px;border:1px solid #47f4ff55;border-radius:18px;pointer-events:none;box-shadow:inset 0 0 35px #47f4ff0d,0 0 24px #ff2aa81c;animation:pmPulse 3s ease-in-out infinite}
    #play:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 0,#ff2aa829,transparent 55%),linear-gradient(90deg,transparent 15%,#47f4ff12 50%,transparent 85%)}
    #word{white-space:nowrap!important;word-break:keep-all!important;overflow-wrap:normal!important;hyphens:none!important;letter-spacing:-.045em!important;font-size:clamp(26px,8.5vw,110px)!important;text-shadow:0 0 4px #fff,0 0 18px #ff2aa8,0 0 42px #47f4ff!important;filter:drop-shadow(0 10px 0 #160923);position:relative;z-index:1}
    #kind{letter-spacing:.22em!important;color:#7efaff!important}
    #clock{font-variant-numeric:tabular-nums;color:#ffe27a!important;text-shadow:0 0 15px #ffe27a}
    .stagebar16{border-color:#47f4ff!important;background:#130d2bcc!important}
    .team{background:linear-gradient(145deg,#321452,#18102f)!important;border-color:#ff2aa8!important}
    .team,.utility,main>section{backdrop-filter:blur(14px)}
    .brand img{max-width:min(92vw,680px);animation:pmLogo 5s ease-in-out infinite;filter:drop-shadow(0 0 8px #fff8) drop-shadow(0 0 24px #ff2aa8)}
    #home18 h2{font-size:clamp(34px,7vw,76px)!important;text-shadow:0 0 4px #fff,0 0 18px #ff2aa8,0 0 42px #47f4ff;letter-spacing:.01em!important}
    .stagebar16{box-shadow:0 0 0 1px #47f4ff55,0 0 22px #47f4ff22!important}
    @keyframes pmSweep{from{transform:translateX(-5%) scale(1)}to{transform:translateX(5%) scale(1.08)}}
    @keyframes pmPulse{0%,100%{opacity:.45;transform:scale(1)}50%{opacity:.9;transform:scale(1.008)}}
    @keyframes pmLogo{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.015)}}
    @keyframes pmFloorMove{from{background-position:0 0,0 0}to{background-position:0 28px,42px 0}}
    @keyframes pmBeam{from{opacity:.18;filter:blur(22px)}to{opacity:.42;filter:blur(12px)}}
    input,select{background:#0f0920!important;border-color:#7b4be8!important;color:#fff!important}
    .wheelMain13,#panel18,.p46wheelStage{display:none!important}
    .p46directStage{display:grid;place-items:center;gap:14px;min-height:240px;padding:30px;border:1px solid #ffce72;border-radius:24px;background:radial-gradient(circle at 50% 15%,#ff2aa833,transparent 55%),linear-gradient(145deg,#28104a,#120a25);box-shadow:inset 0 0 35px #47f4ff12,0 0 28px #ff2aa82b;text-align:center}
    .p46directMark{width:82px;height:82px;border:3px solid #ffe27a;border-radius:50%;background:radial-gradient(circle,#47f4ff 0 7%,transparent 8% 25%,#ff2aa8 26% 29%,transparent 30%);box-shadow:0 0 0 8px #ff2aa822,0 0 32px #47f4ff;animation:pmPulse 2s ease-in-out infinite}
    @media(max-width:650px){#word{font-size:clamp(23px,10vw,64px)!important;letter-spacing:-.065em!important}}
  `;
  document.head.append(style);
  const rig=document.createElement('div');rig.className='pmRig';
  const floor=document.createElement('div');floor.className='pmFloor';
  const left=document.createElement('div');left.className='pmGlow left';
  const right=document.createElement('div');right.className='pmGlow right';
  document.body.prepend(rig,floor,left,right);
  const emoji=/\p{Extended_Pictographic}\uFE0F?/gu;
  const clean=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const nodes=[];while(w.nextNode())nodes.push(w.currentNode);for(const n of nodes){const v=n.nodeValue;if(v&&emoji.test(v)){emoji.lastIndex=0;n.nodeValue=v.replace(emoji,'').replace(/  +/g,' ')}}};
  clean();
  new MutationObserver(clean).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
