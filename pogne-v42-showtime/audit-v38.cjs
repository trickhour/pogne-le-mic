const fs=require('fs');
const bank=JSON.parse(fs.readFileSync('banque_1956.json','utf8'));
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const csv=s=>'"'+String(s??'').replace(/"/g,'""')+'"';
const words=new Map(),songs=new Map();
for(const x of bank){
 const w=norm(x.word);words.set(w,(words.get(w)||0)+1);
 const first=Array.isArray(x.songs)&&x.songs[0]||[];
 const key=norm(first[0])+'|'+norm(first[1]);songs.set(key,(songs.get(key)||0)+1);
}
const validHttp=u=>{try{const x=new URL(u);return ['http:','https:'].includes(x.protocol)}catch{return false}};
const rows=bank.map(x=>{
 const first=Array.isArray(x.songs)&&x.songs[0]||[];
 const checks=[];
 if(!x.word)checks.push('mot manquant');
 if(words.get(norm(x.word))>1)checks.push('mot dupliqué');
 if(!first[0]||!first[1])checks.push('titre/artiste manquant');
 if(!Number.isInteger(x.year)||x.year<1900||x.year>2026)checks.push('année à vérifier');
 if(!['fr','en','es','es/pt','de','ro'].includes(x.lang))checks.push('langue à vérifier');
 if(!validHttp(x.youtube))checks.push('YouTube manquant/invalide');
 if(x.lyricsSource&&!validHttp(x.lyricsSource))checks.push('source paroles invalide');
 return [x.id,x.categoryLabel,x.lang,x.year,x.word,first[0],first[1],x.youtube||'',x.spotify||'',x.lyricsSource||'',checks.length?checks.join('; '):'OK structurel',x.lyricsSource?'Source de paroles recensée — mot non recertifié':'À confirmer dans les paroles'];
});
const header=['ID','Catégorie','Langue','Année','Mot','Titre','Artiste','YouTube','Spotify','Source paroles','Audit structurel','Statut paroles'];
fs.writeFileSync('BILAN-V38-banque.csv','\ufeff'+[header,...rows].map(r=>r.map(csv).join(';')).join('\r\n'));
const count=p=>bank.filter(p).length;
const duplicates=[...songs.values()].filter(n=>n>1).reduce((a,n)=>a+n-1,0);
const issues=rows.filter(r=>r[10]!=='OK structurel').length;
const report=`AUDIT AUTOMATIQUE V38 — BANQUE POGNE LE MIC\nDate : 22 décembre 2026\n\nEntrées : ${bank.length}\nCatégories : ${new Set(bank.map(x=>x.category)).size}\nMots normalisés uniques : ${words.size}\nEntrées YouTube valides : ${count(x=>validHttp(x.youtube))}\nEntrées Spotify valides : ${count(x=>validHttp(x.spotify))}\nSources de paroles valides recensées : ${count(x=>validHttp(x.lyricsSource))}\nRépétitions titre/artiste après normalisation : ${duplicates}\nEntrées avec anomalie structurelle : ${issues}\nFrançais : ${count(x=>x.lang==='fr')}\nAnglais : ${count(x=>x.lang==='en')}\nEspagnol ou espagnol/portugais : ${count(x=>x.lang==='es'||x.lang==='es/pt')}\nAllemand : ${count(x=>x.lang==='de')}\nRoumain : ${count(x=>x.lang==='ro')}\n\nPORTÉE DU CONTRÔLE\nCet audit vérifie automatiquement la structure, l'unicité des mots, les années, les langues et le format des liens. La présence d'une source de paroles est recensée, mais le mot n'est pas déclaré confirmé sans comparaison humaine avec les paroles. Les liens ne sont pas certifiés comme lisibles dans tous les pays ou appareils.\n`;
fs.writeFileSync('AUDIT-V38.txt',report);
console.log(report);
