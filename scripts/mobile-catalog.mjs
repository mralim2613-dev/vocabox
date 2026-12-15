import {readFile,writeFile,access} from 'node:fs/promises';
import {discoverEntries,sampleCards} from '../src/episode-discovery.mjs';
import {digest,indexPath,maxIndex,parseDeck,validateCatalog} from '../src/mobile/catalog-data.mjs';
const root=new URL('../web-release/',import.meta.url);
const entries=[];
for(const entry of discoverEntries){
  const bytes=await readFile(new URL('catalog/films/'+entry.file,root));
  if(entry.cover)await access(new URL('catalog/films/'+entry.cover,root));
  const row={...entry,bytes:bytes.length,sha256:digest(bytes)};
  const {items}=parseDeck(row,bytes);
  row.samples=sampleCards(items).map(({en,az,example})=>({en,az,example:example||''}));
  entries.push(row);
}
const index={version:1,entries};
validateCatalog(index);
const content=JSON.stringify(index,null,2)+'\n';
if(Buffer.byteLength(content)>maxIndex)throw Error('Catalog too large');
const file=new URL(indexPath,root);
if(process.argv.includes('--check')){
  if(await readFile(file,'utf8')!==content)throw Error('Catalog changed. Run npm run catalog:prepare.');
}else await writeFile(file,content);
console.log(entries.length,'decks,',entries.reduce((n,e)=>n+e.cards,0),'cards,',Buffer.byteLength(content),'bytes of metadata');
