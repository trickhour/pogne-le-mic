/* Pogne le mic! — mots toujours sur une seule ligne. */
(()=>{
  const style=document.createElement('style');
  style.textContent=`#word,.p33word,#p33nextteam,#p46wheelResult{white-space:nowrap!important;word-break:normal!important;overflow-wrap:normal!important;hyphens:none!important;max-width:100%;font-size:clamp(30px,7vw,96px)}@media(max-width:650px){#word,.p33word{font-size:clamp(25px,9vw,58px);letter-spacing:-.045em}}`;
  document.head.append(style);
})();
