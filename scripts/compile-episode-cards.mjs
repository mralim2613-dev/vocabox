// Compile vocabulary cards already reviewed against supplied episode material.
// This tool does not download, transcribe or store subtitle/script files.
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {episodeCardKey,episodeOrder,firstEpisode} from '../src/episode-decks.mjs';

const norm = value => value.normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('en');
export function compileEpisodeCards(batches) {
  const cards = new Map();
  for (const [filename,input] of batches) {
    const rows = Array.isArray(input) ? input : input?.items;
    if (!Array.isArray(rows)||!rows.length) throw Error(filename+': boş və ya etibarsız kart faylı.');
    rows.forEach((row,i)=>{
      const at = filename+' · '+(i+1);
      const term = row?.en ?? row?.term, translation = row?.az ?? row?.translation;
      if (!row || !['word','phrase'].includes(row.type) || [term,translation,row.example,row.source,row.exampleSource].some(v=>typeof v!=='string'||!v.trim())) {
        throw Error(at+': növ, söz, tərcümə, cümlə və mənbələri doldur.');
      }
      try {episodeOrder(row.episodeTag);} catch(e) {throw Error(at+': '+e.message);}
      const definition = row.type==='word' ? row.definition : '';
      if (typeof definition!=='string'||(row.type==='word'&&!definition.trim())) throw Error(at+': söz üçün ingiliscə izah lazımdır.');
      const card = {type:row.type,en:term.trim(),az:translation.trim(),definition:definition.trim(),example:row.example.trim(),exampleSource:row.exampleSource.trim(),source:row.source.trim(),episodeTag:row.episodeTag};
      const key = episodeCardKey({...card,term,translation},norm), prior=cards.get(key);
      cards.set(key,prior?firstEpisode(prior,card):card);
    });
  }
  return [...cards.values()].sort((a,b)=>episodeOrder(a.episodeTag)-episodeOrder(b.episodeTag));
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const [output,...inputs]=process.argv.slice(2);
  if (!output || !inputs.length) throw Error('İstifadə: node scripts/compile-episode-cards.mjs nəticə.json bölüm1.json bölüm2.json');
  const batches=await Promise.all(inputs.map(async f=>[f,JSON.parse((await readFile(f,'utf8')).replace(/^\uFEFF/,''))]));
  const items=compileEpisodeCards(batches);
  await writeFile(output,JSON.stringify(items,null,2)+'\n',{flag:'wx'});
  console.log(items.length+' kart hazırlandı.');
}
