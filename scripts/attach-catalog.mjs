import {rm} from 'node:fs/promises';
import {build} from 'esbuild';
import {join} from 'node:path';

export async function attachCatalog({root,target,read,write,code,replaceOnce}){
  // The external catalog owns artwork, samples and browsing. Keep only the installer.
  await rm(join(target,'catalog/mobile-v1.json'));
  await rm(join(target,'catalog/films'),{recursive:true,force:true});
  const path='assets/episode-discovery.mjs';
  const ui=await read(path);
  const start=ui.indexOf('// Adds one catalog deck');
  if(start<0)throw Error('Review catalog installer');
  await write(path,ui.split('\n')[0]+'\n'+ui.slice(start));
  await build({entryPoints:[join(root,'src/mobile/remote-decks.mjs')],bundle:true,format:'esm',target:'es2020',
    outfile:join(target,'assets/remote-decks.mjs')});
  code=replaceOnce(code,'import {drawDiscovery,installCatalogDeck,loadDiscoverDeck,updateEpisodeSelector}',
    'import {bindDeckLinks,loadDiscoverDeck} from "./remote-decks.mjs";\nimport {installCatalogDeck,updateEpisodeSelector}');
  const render=code.match(/function renderDiscover\(\)\{drawDiscovery[^\n]+/);
  if(!render)throw Error('Review discovery controller');
  code=replaceOnce(code,render[0],'function renderDiscover(){}');
  code=replaceOnce(code,'const data=await loadDiscoverDeck(entry,"/"),next=w(S);',`
    const data=await loadDiscoverDeck(entry);
    if(O||d||!se())throw Error('Məşqi bitir və dəsti yenidən yüklə.');
    const next=w(S);`);
  code=replaceOnce(code,'B("“"+entry.deckName+"” dəstlərinə əlavə olundu.");','await flushClient();');
  code=replaceOnce(code,'await or(entry.language,entry.deckId);',`
    await or(entry.language,entry.deckId);
    await flushClient();
    document.querySelector('#appNav [data-tab="decks"]').click();
    B("“"+entry.deckName+"” dəstlərinə əlavə olundu.");`);
  return replaceOnce(code,'}Nl().catch',`;
    void bindDeckLinks(mt,{
      busy:()=>Boolean(O||d||!se()),installed:id=>S.decks.some(deck=>deck.id===id),
      add:addDiscoverDeck,notify:B,show:()=>{
        document.querySelector('#appNav [data-tab="decks"]').click();
        B("Bu dəst artıq əlavə olunub.");
      }
    }).catch(()=>B('Dəst keçidi açıla bilmədi.'));
  }Nl().catch`);
}
