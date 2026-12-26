(()=>{
 const s=document.createElement('style');
 s.textContent=`#p33App .p33cats,#p33App #p33CatSearch,#p33App #p33CatCount,#p33App button[data-action="allcats"],#p33App .p39playlists{display:none!important}#p33App .p33panel:has(#p33Cats){display:block!important}#p33App .p33panel:has(#p33Cats) h2{margin-bottom:10px}#p33App .p33panel:has(#p33Cats):after{content:"Le jeu choisit complètement au hasard parmi tous les mots, les années et les chansons.";display:block;color:#f8e0ff;padding:16px;border:1px solid #8ff9e8;border-radius:14px;background:#1b0d31;box-shadow:0 0 18px #8ff9e833}`;
 document.head.append(s);
})();
