// Turns a reviewed deck file (Zootopia/Friends format) into the catalog file
// served by "Dəstləri kəşf et". Cards get stable ids so progress and cloud sync
// survive re-publishing. Usage:
//   node scripts/build-discover-decks.mjs <entry-id> <input.json>
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {discoverEntries} from '../src/episode-discovery.mjs';
import {episodeCardKey,episodeOrder} from '../src/episode-decks.mjs';

const norm = value => String(value ?? '').normalize('NFKC').replace(/’/g,"'").trim().replace(/\s+/g,' ').toLocaleLowerCase();

export function buildDiscoverDeck(entry, input) {
  const rows = Array.isArray(input) ? input : input?.items;
  if (!Array.isArray(rows) || !rows.length) throw Error(entry.id+': kart siyahısı boşdur.');
  const keys = new Set(), items = [];
  let skipped = 0;
  rows.forEach((row, i) => {
    const at = entry.id+' · '+(i+1);
    const card = {type:row?.type, en:String(row?.en ?? '').trim(), az:String(row?.az ?? '').trim(),
      definition:String(row?.definition ?? '').trim(), example:String(row?.example ?? '').trim(),
      exampleSource:String(row?.exampleSource ?? '').trim(), source:String(row?.source ?? '').trim()};
    if (!['word','phrase'].includes(card.type) || !card.en || !card.az) throw Error(at+': növ, söz və tərcümə lazımdır.');
    if (card.type === 'word' && !card.definition) throw Error(at+': söz üçün ingiliscə izah lazımdır.');
    if (row.episodeTag) { episodeOrder(row.episodeTag); card.episodeTag = row.episodeTag; }
    const key = episodeCardKey({...card, term:card.en, translation:card.az}, norm);
    if (keys.has(key)) { skipped++; return; }
    keys.add(key);
    items.push({id:entry.deckId+'-'+String(items.length+1).padStart(4,'0'), ...card});
  });
  const licenses = Array.isArray(input?.licenses) ? input.licenses : [];
  return {items, licenses, skipped};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [id, input] = process.argv.slice(2);
  const entry = discoverEntries.find(e => e.id === id);
  if (!entry || !input) throw Error('İstifadə: node scripts/build-discover-decks.mjs <'+discoverEntries.map(e => e.id).join('|')+'> fayl.json');
  const {items, licenses, skipped} = buildDiscoverDeck(entry, JSON.parse((await readFile(input,'utf8')).replace(/^﻿/,'')));
  const body = JSON.stringify({items, licenses});
  for (const dir of ['public/catalog/films','web-release/catalog/films']) {
    await mkdir(dir, {recursive:true});
    await writeFile(dir+'/'+entry.file, body);
  }
  const words = items.filter(i => i.type === 'word').length;
  console.log(entry.id+': '+items.length+' kart ('+words+' söz, '+(items.length-words)+' ifadə), '+skipped+' təkrar çıxarıldı.');
  if (entry.cards !== items.length || entry.words !== words) console.log('DİQQƏT: src/episode-discovery.mjs-dəki say ('+entry.cards+'/'+entry.words+') yenilənməlidir.');
}
