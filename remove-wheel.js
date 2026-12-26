/* Pogne le mic! — mode sans roue : le bouton PIGE TON MOT reste le tirage aléatoire. */
(()=>{
  const style=document.createElement('style');
  style.textContent='#panel18,.wheelMain13{display:none!important}';
  document.head.append(style);
  const hideWheelChoice=()=>{
    const select=document.getElementById('drawMode236');
    if(select){select.value='cards'; const option=select.querySelector('option[value="wheel"]'); if(option)option.remove();}
    document.querySelectorAll('button,summary').forEach(el=>{if(/roue des thèmes|roue musicale|faire tourner la roue|^roue$/i.test(el.textContent.trim()))el.style.display='none';});
  };
  hideWheelChoice();
  // Une seule vérification après le rendu initial : pas de surveillance permanente qui ralentit le jeu.
  setTimeout(hideWheelChoice,800);
})();
