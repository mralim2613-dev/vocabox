import {fetchCatalog,fetchDeck} from './catalog-data.mjs';

export function deckIdFromLink(url){
  if(typeof url!=='string'||url.length>90)return null;
  return /^vocabox:\/\/deck\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(url)?.[1]??null;
}

// The URL is untrusted. Only the configured server may supply files and checksums.
export async function bindDeckLinks(core,{busy,installed,add,show,notify}){
  if(!core.isPluginAvailable('App'))return;
  const app=core.registerPlugin('App');
  let pending=false,received=false;
  async function handle(event){
    const id=deckIdFromLink(event?.url);
    if(!id||pending)return;
    if(busy())return notify('Əvvəl məşqi və ya cari əməliyyatı bitir.');
    if(installed('film-'+id))return show();
    pending=true;
    try{
      notify('Dəst yoxlanılır…');
      const {entries}=await fetchCatalog();
      const entry=entries.find(item=>item.id===id);
      if(!entry)return notify('Bu dəst artıq kataloqda yoxdur.');
      if(busy())return notify('Cari əməliyyatı bitirib yenidən cəhd et.');
      if(installed(entry.deckId))return show();
      // Custom schemes can be opened by any site. Require a local decision.
      if(!confirm('“'+entry.title+'” · '+entry.cards+' kart. Dəstlərimə əlavə edilsin?'))return;
      await add(entry);
    }catch{notify('Kataloq açılmadı. İnterneti yoxla və yenidən cəhd et.')}
    finally{pending=false}
  }
  await app.addListener('appUrlOpen',event=>{received=true;void handle(event)});
  const launch=await app.getLaunchUrl?.();
  if(!received&&launch?.url){
    // A login can reload the WebView during a cold launch.
    if(sessionStorage.getItem('vb.launch')!==launch.url){
      sessionStorage.setItem('vb.launch',launch.url);
      await handle(launch);
    }
  }
}
export function loadDiscoverDeck(entry){
  return fetchDeck(entry).catch(error=>{
    throw Error(error.message?.startsWith('Dəst məlumatı')?error.message:
      'Yükləmə alınmadı. İnterneti yoxla və yenidən cəhd et.');
  });
}
