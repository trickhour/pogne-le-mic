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
    .p33modes,.p40modes{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:18px!important}
    .p33mode{position:relative!important;isolation:isolate!important;min-height:178px!important;overflow:hidden!important;text-align:left!important;background-color:#1b0d31!important;background-position:center!important;background-size:cover!important;border:1px solid #ffe27a!important;border-radius:22px!important;box-shadow:0 12px 0 #0a0614,0 0 24px #ff2aa833!important;transition:transform .2s ease,box-shadow .2s ease,filter .2s ease!important}
    .p33mode:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(135deg,#13091edb 8%,#1d0e35b8 48%,#ff2aa82b 100%)}
    .p33mode:after{content:"";position:absolute;inset:-35% -50%;z-index:-1;background:linear-gradient(115deg,transparent 42%,#ffffff2b 49%,transparent 56%);transform:translateX(-70%) rotate(8deg);transition:transform .5s ease}
    .p33mode:hover{transform:translateY(-6px) scale(1.02);filter:saturate(1.3) brightness(1.15);box-shadow:0 16px 0 #0a0614,0 0 38px #47f4ff66!important}
    .p33mode:hover:after{transform:translateX(70%) rotate(8deg)}
    .p33modeicon{display:none!important}
    .p33modeart{position:absolute;inset:0;z-index:0;background-position:center;background-size:cover;background-repeat:no-repeat;opacity:.72;transform:scale(1.03);transition:transform .35s ease,opacity .35s ease;filter:saturate(1.2) contrast(1.08)}
    .p33mode:hover .p33modeart{opacity:.95;transform:scale(1.1)}
    /* Retour à la présentation originale : titres toujours horizontaux. */
    #p33App.p33hub .p40modes button.p33mode{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:1fr!important;align-items:end!important;writing-mode:horizontal-tb!important}
    #p33App.p33hub .p40modes .p33modecopy{display:flex!important;flex-direction:column!important;align-items:flex-start!important;justify-content:flex-end!important;width:100%!important;min-width:0!important;writing-mode:horizontal-tb!important;white-space:normal!important}
    #p33App.p33hub .p40modes .p33modecopy strong,#p33App.p33hub .p40modes .p33modecopy span{display:block!important;width:100%!important;min-width:0!important;writing-mode:horizontal-tb!important;white-space:normal!important;word-break:normal!important;overflow-wrap:normal!important}
    /* Présentation demandée : cartes compactes style ancien écran du jeu. */
    #p33App.p33hub .p40modes{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px 16px!important}
    #p33App.p33hub .p40modes button.p33mode{display:grid!important;grid-template-columns:58px minmax(0,1fr) 16px!important;grid-template-rows:none!important;align-items:center!important;min-height:126px!important;padding:13px!important;border-radius:18px!important;background:linear-gradient(145deg,#2b1248f2,#130b28f5)!important;box-shadow:0 5px 0 #5e2d72,0 0 22px #ff2aa833,inset 0 0 20px #ff2aa814!important}
    #p33App.p33hub .p40modes .p33modeart{display:none!important}
    #p33App.p33hub .p40modes .p33modeicon{display:grid!important;place-items:center!important;width:52px!important;height:52px!important;border-radius:50%!important;font-size:0!important;background:radial-gradient(circle at 35% 25%,#ffffff22,#281342 52%,#120a25 80%)!important;border:2px solid var(--light,#ff68d4)!important;box-shadow:0 0 18px var(--light,#ff68d4),inset 0 0 14px #ffffff24!important}
    #p33App.p33hub .p40modes button[data-id="classic"] .p33modeicon{background:url('wheel-hub.png') center/cover!important;border-color:#ff68d4!important}
    #p33App.p33hub .p40modes .p33modecopy{display:flex!important;gap:5px!important;justify-content:center!important;padding:0!important;background:none!important;min-height:0!important}
    #p33App.p33hub .p40modes .p33modecopy strong{font:900 clamp(13px,1.7vw,20px)/1.12 system-ui,sans-serif!important;color:#fff4cb!important;letter-spacing:.005em!important;text-transform:uppercase!important}
    #p33App.p33hub .p40modes .p33modecopy span{font:550 clamp(11px,1.35vw,13px)/1.25 system-ui,sans-serif!important;color:#f3e3f6!important}
    #p33App.p33hub .p40modes .p33modearrow{display:block!important;font:900 28px/1 system-ui!important;color:var(--light,#ffe19a)!important;text-shadow:0 0 12px var(--light,#ffe19a)!important}
    /* Cartes propres : pas d’images avec du texte intégré dans les cartes. */
    #p33App.p33hub .p40modes button.p33mode,
    #p33App.p33hub .p40modes button.p33mode[data-id]{background-image:linear-gradient(145deg,#321351f5,#170c31f5)!important;background-color:#21103d!important}
    #p33App.p33hub .p40modes button[data-id="classic"]{--light:#ff68d4!important}
    #p33App.p33hub .p40modes button[data-id="time"]{--light:#55dcff!important}
    #p33App.p33hub .p40modes button[data-id="duel"]{--light:#ff7d73!important}
    #p33App.p33hub .p40modes button[data-id="jackpot"]{--light:#ffd166!important}
    #p33App.p33hub .p40modes button[data-id="wild"]{--light:#b99cff!important}
    #p33App.p33hub .p40modes button[data-id="recognition"]{--light:#65efbd!important}
    #p33App.p33hub .p40modes button[data-id="tournament"]{--light:#ff68d4!important}
    #p33App.p33hub .p40modes button[data-id="showtime"]{--light:#ffd166!important}
    #p33App.p33hub .p40modes button[data-id="together"]{--light:#8ff9e8!important}
    /* Visuels abstraits propres à chaque mode, sans cartes de défis ni texte intégré. */
    #p33App.p33hub .p40modes button.p33mode:before{inset:0!important;border:0!important;border-radius:inherit!important;opacity:.9;z-index:0!important;pointer-events:none}
    #p33App.p33hub .p40modes button[data-id="classic"]:before{background:radial-gradient(circle at 78% 22%,#ff68d455 0 7%,transparent 8%),radial-gradient(circle at 80% 22%,transparent 0 17%,#ff68d433 18% 19%,transparent 20%),linear-gradient(135deg,#3a135f,#190c33)}
    #p33App.p33hub .p40modes button[data-id="time"]:before{background:repeating-conic-gradient(from 0deg at 82% 22%,#55dcff25 0 9deg,transparent 10deg 24deg),radial-gradient(circle at 82% 22%,#55dcff44 0 5%,transparent 6%),linear-gradient(135deg,#142c58,#15102f)}
    #p33App.p33hub .p40modes button[data-id="duel"]:before{background:linear-gradient(110deg,#ff7d7330 0 48%,#55dcff30 49% 100%),linear-gradient(135deg,#40143b,#171335)}
    #p33App.p33hub .p40modes button[data-id="jackpot"]:before{background:radial-gradient(circle at 80% 22%,#ffd16666 0 4%,transparent 5% 11%,#ffd16633 12% 13%,transparent 14%),conic-gradient(from 12deg at 80% 22%,#ffd16633,transparent 12%,#ffd16622 25%,transparent 38%,#ffd16633 50%,transparent 65%),linear-gradient(135deg,#3b2415,#1e102f)}
    #p33App.p33hub .p40modes button[data-id="wild"]:before{background:radial-gradient(ellipse at 80% 22%,#b99cff66 0 6%,transparent 7% 12%,#ff68d433 13% 14%,transparent 15%),linear-gradient(145deg,#3b1457,#24102d)}
    #p33App.p33hub .p40modes button[data-id="recognition"]:before{background:repeating-linear-gradient(90deg,transparent 0 10px,#65efbd33 11px 13px,transparent 14px 22px),linear-gradient(135deg,#123c45,#15102f)}
    #p33App.p33hub .p40modes button[data-id="tournament"]:before{background:linear-gradient(90deg,transparent 0 24%,#ff68d444 25% 27%,transparent 28% 48%,#ffd16644 49% 51%,transparent 52% 73%,#ff68d444 74% 76%,transparent 77%),linear-gradient(135deg,#40104f,#170c32)}
    #p33App.p33hub .p40modes button[data-id="showtime"]:before{background:radial-gradient(ellipse at 50% 105%,#ffd16655 0 18%,transparent 19%),linear-gradient(110deg,transparent 36%,#ffd16633 37% 39%,transparent 40% 60%,#ffd16633 61% 63%,transparent 64%),linear-gradient(135deg,#35144f,#130d2d)}
    #p33App.p33hub .p40modes button[data-id="together"]:before{background:linear-gradient(90deg,#8ff9e822 0 33%,#b99cff22 34% 66%,#ff68d422 67%),radial-gradient(circle at 50% 50%,#8ff9e833,transparent 45%),linear-gradient(135deg,#123b42,#170d32)}
    #p33App.p33hub .p40modes .p33modeicon{position:relative;z-index:2}
    #p33App.p33hub .p40modes .p33modecopy,#p33App.p33hub .p40modes .p33modearrow{position:relative;z-index:2}
    @media(max-width:680px){#p33App.p33hub .p40modes{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}#p33App.p33hub .p40modes button.p33mode{grid-template-columns:40px minmax(0,1fr)!important;min-height:104px!important;padding:9px!important;gap:8px!important}#p33App.p33hub .p40modes .p33modeicon{width:38px!important;height:38px!important}#p33App.p33hub .p40modes .p33modearrow{display:none!important}}
    @media(max-width:380px){#p33App.p33hub .p40modes{grid-template-columns:1fr!important}}
    .p33modecopy{position:relative!important;z-index:2;display:flex!important;flex-direction:column!important;justify-content:flex-end!important;min-height:148px!important;padding:18px!important;text-shadow:0 2px 6px #000!important}
    .p33modecopy strong{font-size:clamp(18px,2vw,27px)!important;letter-spacing:.02em!important;color:#fff1ac!important}
    .p33modecopy span{font-size:15px!important;color:#fff!important;max-width:88%!important}
    .p33modearrow{position:absolute!important;right:16px!important;bottom:18px!important;color:#7efaff!important;font-size:30px!important;z-index:3}
    .p33mode[data-id="classic"]{background-image:url('stage-wow.jpg')!important}
    .p33mode[data-id="time"]{background-image:url('stage.jpg')!important}
    .p33mode[data-id="duel"]{background-image:url('card-power.jpg')!important}
    .p33mode[data-id="jackpot"]{background-image:url('card-jackpot.jpg')!important}
    .p33mode[data-id="wild"]{background-image:url('card-surprise.jpg')!important}
    .p33mode[data-id="recognition"]{background-image:url('disco.jpg')!important}
    .p33mode[data-id="tournament"]{background-image:url('stage-wow.jpg')!important}
    .p33mode[data-id="showtime"]{background-image:url('disco.jpg')!important}
    .p33mode[data-id="together"]{background-image:url('stage.jpg')!important}
    @media(max-width:850px){.p33modes,.p40modes{grid-template-columns:repeat(2,minmax(0,1fr))!important}.p33mode{min-height:160px!important}}
    @media(max-width:560px){.p33modes,.p40modes{grid-template-columns:1fr!important;gap:14px!important}.p33mode{min-height:145px!important}.p33modecopy{min-height:120px!important;padding:14px!important}}
    @media(max-width:650px){#word{font-size:clamp(23px,10vw,64px)!important;letter-spacing:-.065em!important}}
    /* Finition V75 : scène de télé haut de gamme, lisible et spectaculaire. */
    body{font-family:system-ui,-apple-system,"Segoe UI",sans-serif!important;color:#fff!important}
    body:after{background-image:radial-gradient(circle at 12% 18%,#fff 0 1px,transparent 2px),radial-gradient(circle at 83% 24%,#fff 0 1px,transparent 2px),radial-gradient(circle at 68% 78%,#fff 0 1px,transparent 2px),radial-gradient(circle at 28% 84%,#fff 0 1px,transparent 2px);background-size:180px 160px,240px 220px,210px 190px,260px 240px;opacity:.28;animation:pmStars 12s linear infinite}
    body:before{background:radial-gradient(ellipse at 50% 8%,#ffb84d24 0 9%,transparent 28%),linear-gradient(115deg,transparent 0 28%,#47f4ff22 39%,transparent 52%),linear-gradient(245deg,transparent 0 28%,#ff2aa822 39%,transparent 52%)}
    #home18{position:relative;overflow:hidden;border:1px solid #ffe27a!important;border-radius:30px!important;background:linear-gradient(145deg,#341052ee,#130b2bea)!important;box-shadow:0 26px 70px #000b,0 0 0 1px #47f4ff44,0 0 60px #ff2aa833!important}
    #home18:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(100deg,transparent 0 20%,#fff10% 49%,transparent 68%),radial-gradient(ellipse at 50% -15%,#ffe27a22,transparent 55%);mix-blend-mode:screen}
    #home18 h2{position:relative;margin-bottom:22px!important;text-transform:uppercase!important;font-weight:950!important;letter-spacing:.08em!important}
    .brand{padding-top:18px!important}
    .brand:before{content:"✦  ✦  ✦";display:block;color:#ffe27a;letter-spacing:1.4em;font-size:14px;opacity:.9;margin-bottom:8px;text-shadow:0 0 14px #ffe27a}
    .p33modes,.p40modes{position:relative;z-index:1;padding:8px!important}
    .p33mode{min-height:202px!important;border-width:2px!important;border-color:#ffe27a!important;border-radius:26px!important;background-blend-mode:screen!important}
    .p33mode:before{background:linear-gradient(180deg,#10061c55 0%,#160928bf 55%,#090512f0 100%),linear-gradient(125deg,#47f4ff22,#ff2aa833)!important}
    .p33modecopy{min-height:172px!important;padding:22px!important;justify-content:flex-end!important}
    .p33modecopy strong{font-size:clamp(20px,2.2vw,29px)!important;line-height:1.02!important;text-transform:uppercase!important;text-shadow:0 3px 0 #35104d,0 0 16px #ff2aa8!important}
    .p33modecopy span{font-size:16px!important;line-height:1.25!important;color:#fff!important}
    .p33modearrow{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;background:#100820cc;border:1px solid #7efaff;color:#ffe27a!important;box-shadow:0 0 18px #47f4ff88}
    .p33mode:nth-child(3n+1){border-color:#ff78d4!important}.p33mode:nth-child(3n+2){border-color:#7efaff!important}.p33mode:nth-child(3n){border-color:#ffe27a!important}
    .p33mode:focus-visible,button:focus-visible{outline:3px solid #fff!important;outline-offset:4px!important}
    main>section,#home18,.utility,.tools{border-radius:24px!important}
    .utility,.tools{background:linear-gradient(145deg,#271040e8,#10091fe8)!important;border:1px solid #7efaff66!important}
    .stagebar16{border-radius:999px!important;padding:12px 18px!important;background:linear-gradient(90deg,#180b2cdd,#32104ddd,#180b2cdd)!important}
    #play{border-radius:30px!important;min-height:380px!important;display:flex!important;flex-direction:column!important;justify-content:center!important}
    #kind{font-size:clamp(12px,2vw,18px)!important;text-transform:uppercase!important}
    @keyframes pmStars{from{transform:translateY(0)}to{transform:translateY(160px)}}
    @media(max-width:700px){#home18{border-radius:20px!important;padding:14px!important}.brand:before{letter-spacing:.7em}.p33mode{min-height:180px!important}.p33modecopy{min-height:150px!important;padding:17px!important}.p33modecopy span{font-size:14px!important}}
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
