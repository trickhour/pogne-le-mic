#!/usr/bin/env node
/*
 * Looks up official iTunes Store song previews for the game's existing bank.
 * It streams preview URLs only; it does not download or save any music.
 */
import * as fs from 'node:fs/promises';

const root = process.argv[2] || 'v72';
const dataFile = `${root}/v33-data.js`;
const source = await fs.readFile(dataFile, 'utf8');
const match = source.match(/window\.POGNE33_DATA=(\[.*\]);\s*$/s);
if (!match) throw new Error(`Banque introuvable dans ${dataFile}`);
const rows = JSON.parse(match[1]);

const norm = value => String(value || '').normalize('NFKD').replace(/\p{M}/gu, '')
  .toLowerCase().replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const tokens = value => new Set(norm(value).split(/\s+/).filter(x => x.length > 1));
function score(row, item) {
  const title = norm(row.songs?.[0]?.[0]);
  const artist = norm(row.songs?.[0]?.[1]);
  const ititle = norm(item.trackName);
  const iartist = norm(item.artistName);
  let value = 0;
  if (title === ititle) value += 80;
  else if (ititle.includes(title) || title.includes(ititle)) value += 45;
  if (artist === iartist) value += 80;
  else if (iartist.includes(artist) || artist.includes(iartist)) value += 45;
  const overlap = [...tokens(title)].filter(x => tokens(ititle).has(x)).length;
  value += Math.min(20, overlap * 5);
  if (Number.isInteger(row.year) && item.releaseDate && String(item.releaseDate).startsWith(String(row.year))) value += 10;
  return value;
}
async function lookup(row) {
  if (row.previewUrl) return row;
  const title = row.songs?.[0]?.[0] || '';
  const artist = row.songs?.[0]?.[1] || '';
  const queries = [`${artist} ${title}`, title];
  try {
    const candidates = [];
    for (const query of queries) {
      const term = encodeURIComponent(query);
      const url = `https://itunes.apple.com/search?term=${term}&entity=song&country=US&limit=25`;
      const response = await fetch(url, { headers: { 'User-Agent': 'PogneLeMic-preview-matcher/1.0' } });
      if (!response.ok) continue;
      const payload = await response.json();
      candidates.push(...(payload.results || []).filter(x => x.previewUrl));
      if (candidates.length) break;
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    if (!candidates.length) {
      const deezerURL = `https://api.deezer.com/search?q=${encodeURIComponent(`${artist} ${title}`)}&limit=25`;
      const deezerResponse = await fetch(deezerURL, { headers: { 'User-Agent': 'PogneLeMic-preview-matcher/1.0' } });
      if (deezerResponse.ok) {
        const deezer = await deezerResponse.json();
        const tracks = (deezer.data || []).filter(x => x.preview && x.artist?.name);
        tracks.sort((a, b) => {
          const scoreTrack = x => {
            const t = norm(x.title), a = norm(x.artist.name), rt = norm(title), ra = norm(artist);
            return (t === rt ? 80 : t.includes(rt) || rt.includes(t) ? 45 : 0) +
              (a === ra ? 80 : a.includes(ra) || ra.includes(a) ? 45 : 0);
          };
          return scoreTrack(b) - scoreTrack(a);
        });
        const best = tracks[0];
        if (best) return { previewUrl: best.preview, previewStoreUrl: best.link || null, previewTitle: best.title, previewArtist: best.artist.name, previewSource: 'Deezer', previewStatus: 'Préécoute Deezer à vérifier' };
      }
      return { previewUrl: null, previewStatus: 'Aucun aperçu trouvé' };
    }
    candidates.sort((a, b) => score(row, b) - score(row, a));
    const best = candidates[0];
    const confidence = score(row, best);
    return {
      previewUrl: best.previewUrl,
      previewStoreUrl: best.trackViewUrl || null,
      previewTitle: best.trackName,
      previewArtist: best.artistName,
      previewStatus: confidence >= 100 ? 'Correspondance forte' : 'Correspondance à vérifier'
    };
  } catch (error) {
    return { previewUrl: null, previewStatus: `Erreur réseau: ${error.message}` };
  }
}
const results = new Array(rows.length);
let next = 0;
async function worker() {
  while (true) {
    const index = next++;
    if (index >= rows.length) return;
    results[index] = await lookup(rows[index]);
    if ((index + 1) % 100 === 0) console.log(`${index + 1}/${rows.length}`);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
for (let i = 0; i < rows.length; i++) Object.assign(rows[i], results[i]);
await fs.writeFile(dataFile, `/* Banque Pogne le mic! V72 – préécoutes officielles, URLs seulement. */\nwindow.POGNE33_DATA=${JSON.stringify(rows)};\n`);
const summary = rows.reduce((out, row) => {
  const key = row.previewUrl ? row.previewStatus : 'Sans aperçu';
  out[key] = (out[key] || 0) + 1;
  return out;
}, {});
await fs.writeFile(`${root}/itunes-preview-report.json`, JSON.stringify({ total: rows.length, summary, generatedAt: new Date().toISOString() }, null, 2));
console.log(summary);
