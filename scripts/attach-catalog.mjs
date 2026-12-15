import {rm} from 'node:fs/promises';
import {build} from 'esbuild';
import {join} from 'node:path';
import {validateCatalog} from '../src/mobile/catalog-data.mjs';

export async function attachCatalog({root,target,read,write,code,replaceOnce}){
  // Retain the small launch index and local artwork, never the full ready-made decks.
  const seed=validateCatalog(JSON.parse(await read('catalog/mobile-v1.json')));
  await rm(join(target,'catalog/mobile-v1.json'));
  const path='assets/episode-discovery.mjs';
  let ui=await read(path);
  const list=ui.match(/export const discoverEntries = \[[\s\S]*?\n\];/)?.[0];
  if(!list)throw Error('Review discovery module');
  ui=replaceOnce(ui,list,'export const discoverEntries = '+JSON.stringify(seed)+';');
  ui=replaceOnce(ui,'cover(entry, base)','cover(entry, opts)');
  ui=replaceOnce(ui,'cover(entry, opts.base)','cover(entry, opts)');
  ui=replaceOnce(ui,"src:base+'catalog/films/'+entry.cover","src:opts.coverUrl(entry), onerror:event=>event.target.replaceWith(entry.emoji)");
  ui=replaceOnce(ui,"disabled:installed,","disabled:installed || opts.pending(entry),");
  ui=replaceOnce(ui,"'✓ Dəstlərimdədir' : 'Əlavə et'","'✓ Yüklənib' : opts.pending(entry) ? 'Yüklənir…' : 'Yüklə'");
  ui=replaceOnce(ui,"'Dəstlərimə əlavə et'","'Yüklə'");
  ui=replaceOnce(ui,"if (!installed) dialog.append","if (!installed && !opts.pending(entry)) dialog.append");
  ui=replaceOnce(ui,"entry.phrases+' ifadə'","entry.phrases+' ifadə · '+Math.ceil(entry.bytes/1024)+' KB'");
  const start=ui.indexOf('const loaded = new Map()'),end=ui.indexOf('// Adds one catalog deck');
  if(start<0||end<start)throw Error('Review legacy catalog loader');
  await write(path,ui.slice(0,start)+ui.slice(end));
  await build({entryPoints:[join(root,'src/mobile/remote-decks.mjs')],bundle:true,format:'esm',target:'es2020',
    external:['./sqlite-store.mjs','./episode-discovery.mjs'],outfile:join(target,'assets/remote-decks.mjs')});
  code=replaceOnce(code,'import {drawDiscovery,installCatalogDeck,loadDiscoverDeck,updateEpisodeSelector}',
    'import {drawDiscovery,loadDiscoverDeck} from "./remote-decks.mjs";\nimport {installCatalogDeck,updateEpisodeSelector}');
  code=replaceOnce(code,'const data=await loadDiscoverDeck(entry,"/"),next=w(S);',`
    const data=await loadDiscoverDeck(entry);
    if(O||d||!se()||G()!==entry.language)throw Error('Məşqi bitir və dəsti yenidən yüklə.');
    const next=w(S);`);
  code=replaceOnce(code,'B("“"+entry.deckName+"” dəstlərinə əlavə olundu.");',
    'await flushClient();B("“"+entry.deckName+"” yükləndi.");if(u("tab-discover").hidden||O)return;');
  return code;
}
