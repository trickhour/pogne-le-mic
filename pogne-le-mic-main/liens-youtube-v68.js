/* Compatibilité V68 : catalogue provenant de la banque V69. */
window.POGNE_YOUTUBE_CATALOGUE=(window.POGNE33_DATA||[]).map(x=>({id:x.id,category:x.categoryLabel,artist:x.songs[0][1],title:x.songs[0][0],year:x.year,url:x.youtubeMusic,spotify:x.spotify}));
