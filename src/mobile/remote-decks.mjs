import {origin,fetchCatalog,fetchDeck,validateCatalog} from './catalog-data.mjs';
import {clientStore} from './sqlite-store.mjs';
import {discoverEntries,drawDiscovery as render} from './episode-discovery.mjs';

const cacheKey='vocabox.catalog.v1';
const bundled=new Set(discoverEntries.map(e=>e.sha256));
let view,bar,message,refresh,checking,lastCheck=0;
const waiting=new Set();
const isOpen=()=>!document.getElementById('tab-discover').hidden;
function show(text){message.textContent=text}
function paint(){
  const {chips,grid,opts}=view;
  render(chips,grid,{
    ...opts,
    load:async entry=>({items:entry.samples}),
    coverUrl:entry=>(bundled.has(entry.sha256)?'/':origin)+'catalog/films/'+entry.cover,
    pending:entry=>waiting.has(entry.deckId),
    add:async entry=>{
      if(waiting.has(entry.deckId)||opts.isInstalled(entry.deckId))return;
      waiting.add(entry.deckId);
      paint();
      try{await opts.add(entry)}
      finally{
        waiting.delete(entry.deckId);
        if(isOpen())paint();
      }
    }
  });
}

async function update(){
  if(checking||waiting.size)return;
  checking=true;refresh.disabled=true;
  show('Kataloq yoxlanılır…');
  try{
    if(!navigator.onLine)throw Error('offline');
    const {raw,entries}=await fetchCatalog();
    discoverEntries.splice(0,discoverEntries.length,...entries);
    lastCheck=Date.now();
    try{
      const db=clientStore();
      if(db.getItem(cacheKey)!==raw)db.setItem(cacheKey,raw);
      show('Kataloq yenidir');
    }catch{show('Kataloq bu sessiyada yeniləndi')}
    if(isOpen())paint();
  }catch{
    show(navigator.onLine?'Son kataloq göstərilir':'Oflayn · Son kataloq');
  }finally{checking=false;refresh.disabled=false}
}

export function drawDiscovery(chips,grid,opts){
  view={chips,grid,opts};
  if(!bar){
    bar=document.createElement('div');bar.className='row between catalog-status';
    message=document.createElement('span');message.setAttribute('role','status');
    refresh=document.createElement('button');refresh.type='button';refresh.className='small';
    refresh.textContent='Yenilə';refresh.onclick=update;
    bar.append(message,refresh);chips.before(bar);
    try{
      const cached=clientStore().getItem(cacheKey);
      if(cached)discoverEntries.splice(0,discoverEntries.length,...validateCatalog(JSON.parse(cached)));
    }catch{/* the bundled index is still available */}
    addEventListener('online',()=>{lastCheck=0;if(isOpen())void update()});
    addEventListener('offline',()=>{lastCheck=0;show('Oflayn · Son kataloq')});
    document.addEventListener('visibilitychange',()=>{
      if(!document.hidden&&isOpen()&&Date.now()-lastCheck>120000)void update();
    });
  }
  paint();
  if(Date.now()-lastCheck>120000)void update();
}
export function loadDiscoverDeck(entry){
  return fetchDeck(entry).catch(error=>{
    throw Error(error.message?.startsWith('Dəst məlumatı')?error.message:
      'Yükləmə alınmadı. İnterneti yoxla və yenidən cəhd et.');
  });
}
