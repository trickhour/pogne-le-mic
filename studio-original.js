/* Pogne le mic! — direction artistique studio télé originale, sans emojis. */
(()=>{
  const style=document.createElement('style');
  style.textContent=`
    :root{--pm-ink:#10091f;--pm-violet:#27104d;--pm-pink:#ff2aa8;--pm-cyan:#47f4ff;--pm-gold:#ffe27a}
    html{background:var(--pm-ink)}
    body{background:radial-gradient(ellipse at 50% -12%,#74246d 0,#32104e 34%,#10091f 72%)!important;min-height:100vh;overflow-x:hidden;position:relative}
    body:before,body:after{content:"";position:fixed;pointer-events:none;z-index:-1;inset:0}
    body:before{background:linear-gradient(115deg,transparent 0 35%,#47f4ff12 42%,transparent 49%),linear-gradient(245deg,transparent 0 35%,#ff2aa812 42%,transparent 49%);mix-blend-mode:screen}
    body:after{background:repeating-linear-gradient(0deg,transparent 0 5px,#fff 6px,transparent 7px);opacity:.018}
    .brand{filter:drop-shadow(0 0 18px #ff2aa877);position:relative}
    .brand:after{content:"STUDIO • DIRECT • ORIGINAL";display:block;color:#7efaff;font:800 11px/1.2 system-ui;letter-spacing:.34em;margin-top:7px;opacity:.8}
    main>section,#home18,#panel18,#scoreboard,.utility,.tools{border-color:#8a4fff!important;box-shadow:0 18px 55px #0008,0 0 28px #ff2aa81c!important;background:linear-gradient(145deg,#2b1249eF,#120a25f2)!important}
    button{border:1px solid #ffca68!important;background:linear-gradient(135deg,#40175f,#1b173d)!important;box-shadow:inset 0 1px #ffffff22,0 7px 0 #0c0718,0 0 18px #ff2aa833!important;transition:transform .16s ease,filter .16s ease!important}
    button:hover{filter:brightness(1.3) saturate(1.2);transform:translateY(-2px)}
    button.primary{background:linear-gradient(110deg,#ff2aa8,#ff8a4c 48%,#ffe27a)!important;color:#1a0b27!important}
    #play{position:relative;isolation:isolate;overflow:hidden}
    #play:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 0,#ff2aa829,transparent 55%),linear-gradient(90deg,transparent 15%,#47f4ff12 50%,transparent 85%)}
    #word{white-space:nowrap!important;word-break:keep-all!important;overflow-wrap:normal!important;hyphens:none!important;letter-spacing:-.045em!important;font-size:clamp(26px,8.5vw,110px)!important;text-shadow:0 0 4px #fff,0 0 18px #ff2aa8,0 0 42px #47f4ff!important}
    #kind{letter-spacing:.22em!important;color:#7efaff!important}
    #clock{font-variant-numeric:tabular-nums;color:#ffe27a!important;text-shadow:0 0 15px #ffe27a}
    .stagebar16{border-color:#47f4ff!important;background:#130d2bcc!important}
    .team{background:linear-gradient(145deg,#321452,#18102f)!important;border-color:#ff2aa8!important}
    input,select{background:#0f0920!important;border-color:#7b4be8!important;color:#fff!important}
    .wheelMain13,#panel18{display:none!important}
    @media(max-width:650px){#word{font-size:clamp(23px,10vw,64px)!important;letter-spacing:-.065em!important}}
  `;
  document.head.append(style);
  const emoji=/\p{Extended_Pictographic}\uFE0F?/gu;
  const clean=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const nodes=[];while(w.nextNode())nodes.push(w.currentNode);for(const n of nodes){const v=n.nodeValue;if(v&&emoji.test(v)){emoji.lastIndex=0;n.nodeValue=v.replace(emoji,'').replace(/  +/g,' ')}}};
  clean();
  new MutationObserver(clean).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
