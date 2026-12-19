// Layer on top of the pinned, already-patched web release. Rebuilding the
// native app alone would drop the live account and saved-card integrations.
const {readFileSync,writeFileSync,rmSync,readdirSync} = require('node:fs');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');

const base = '2d5b7c4cc19fb1a72ea71570d086081f810a029a';
const readBase = path => execFileSync('git',['show',base+':'+path],{encoding:'utf8'});
const oldAsset = '/assets/index-BLhpsdAO.js';
let js = readBase('web-release'+oldAsset);
const practicePath = 'web-release/practice.html';
const previousHtml = readFileSync(practicePath, 'utf8');
const previousAsset = previousHtml.match(/\/assets\/index-episode-[a-f0-9]+\.js/)?.[0] || oldAsset;
let html = readBase('web-release/index.html').replace(
  '  <script type="module" src="/assets/vocabox-account.js"></script>',
  '  <script src="/api/app-config"></script>\n  <script type="module" src="/assets/vocabox-account.js"></script>',
);
let sw = readFileSync('web-release/sw.js', 'utf8');
function replace(value,before,after) {
  const i=value.indexOf(before);
  if(i<0 || value.indexOf(before,i+before.length)>=0) throw Error('Expected one release hook: '+before);
  return value.slice(0,i)+after+value.slice(i+before.length);
}
const j = (before,after) => { js=replace(js,before,after); };
const h = (before,after) => { html=replace(html,before,after); };
function replaceRegion(start,end,fn) {
  const i=js.indexOf(start), k=js.indexOf(end,i+start.length);
  if(i<0||k<0)throw Error('Missing release region: '+start);
  js=js.slice(0,i)+fn(js.slice(i,k))+js.slice(k);
}

j('ds=r=>`\${r.deckId}|\${r.type}|\${gi(r.term)}`','ds=r=>r.deckId+"|"+episodeCardKey(r,gi)');
j('l&&(t.progress[i]=gt(l))','if(l){const seenAt=Math.max(safeSeenAt(a?.seenAt),safeSeenAt(o?.seenAt));t.progress[i]={...gt(l),...(seenAt?{seenAt}:{})}}');
j('return{id:typeof c.id=="string"','if(c.episodeTag!=null&&c.episodeTag!=="")episodeOrder(c.episodeTag);return{...(c.episodeTag?{episodeTag:c.episodeTag}:{}),...(typeof c.exampleSource==="string"&&c.exampleSource?{exampleSource:c.exampleSource.slice(0,1000)}:{}),id:typeof c.id=="string"');
j('definition:(c.definition||"").trim(),','definition:c.episodeTag&&c.type==="phrase"?"":(c.definition||"").trim(),');
j('J=z.deckId+"|"+z.type+"|"+m(z.term)','J=z.deckId+"|"+episodeCardKey(z,m)');
j('E[L]={level:I.level,reviews:I.reviews,correct:I.correct,last:I.last}','E[L]={level:I.level,reviews:I.reviews,correct:I.correct,last:I.last,...(safeSeenAt(I.seenAt)?{seenAt:I.seenAt}:{})}');
j('function zr(){','function unsequencedPool(){');
j('function ar(){const c=zr().length;',`function zr(){return practiceEpisodePool(unsequencedPool(),{box:u("box").value,startTag:u("episodeStart").value,progress:he,tagged:Ee().some(item=>item.episodeTag)});}
function renderDiscover(){drawDiscovery(u("discoverChips"),u("discoverGrid"),{language:G(),base:"/",isInstalled:id=>S.decks.some(deck=>deck.id===id),load:entry=>loadDiscoverDeck(entry,"/"),add:addDiscoverDeck});}
async function addDiscoverDeck(entry){
  if(O){B("Əvvəl məşqi bitir.");return renderDiscover()}
  if(d||!se())return renderDiscover();
  if(i&&i!==entry.language){B("Bu dəst "+({en:"ingilis dili",ru:"rus dili",de:"alman dili",es:"ispan dili"}[entry.language]||entry.language)+" üçündür.");return renderDiscover()}
  try{
    const data=await loadDiscoverDeck(entry,"/"),next=w(S);
    if(installCatalogDeck(next,entry,data,rt,m)&&!ye(next))return renderDiscover();
    B("“"+entry.deckName+"” dəstlərinə əlavə olundu.");
    await or(entry.language,entry.deckId);
  }catch(error){B(error.message);}
  renderDiscover();
}
function rememberEpisodeCard(item){
  if(!item.episodeTag)return;
  const progress=he(item.id);
  if(progress.seenAt||progress.reviews)return;
  const next=w(S);
  next.progress[item.id]={...progress,seenAt:Date.now()};
  ye(next);
}
function ar(){const c=zr().length;`);
j('function nt(){const c=Ee(),','function nt(){updateEpisodeSelector(u("episodeStart"),u("episodeField"),Ee());const c=Ee(),');
j('document.querySelectorAll("main>section").forEach(h=>h.hidden=h.id!=="tab-"+c)','c==="discover"&&renderDiscover(),document.querySelectorAll("main>section").forEach(h=>h.hidden=h.id!=="tab-"+c)');
j('M=1,u("cefr").value="all",u("wordBand")','M=1,u("episodeStart").value="",u("cefr").value="all",u("wordBand")');
j('renderSavedCards(),h.mode==="type"','rememberEpisodeCard(c),renderSavedCards(),h.mode==="type"');
j('he(c.id).level+neutralBadge(he(c.id))','he(c.id).level+(c.episodeTag?" · "+p(c.episodeTag):"")+neutralBadge(he(c.id))');
j('v.progress[O.item.id]={level:_','v.progress[O.item.id]={...h,level:_');
j('+(item.example?\'<p class="example" lang="\'+item.language+\'">\'+p(item.example)+\'</p>\':"");','+(item.example?\'<p class="example" lang="\'+item.language+\'">\'+p(item.example)+\'</p>\':"")+(item.exampleSource?\'<p class="small muted">\'+p(item.exampleSource)+\'</p>\':"");');
j('"studyOrder","source","language"].includes(z)','"studyOrder","source","language","episodeTag","exampleSource"].includes(z)');
replaceRegion('function Yr(){','async function Ct(',part=>part
  .replaceAll('U.type+"|"+m(U.term)','episodeCardKey(U,m)')
  .replaceAll('y.type+"|"+m(y.term)','episodeCardKey(y,m)')
  .replace('if(y.has(L)){k++;continue}','if(y.has(L)){k++;y.set(L,firstEpisode(y.get(L),U));continue}')
  .replace('k?u("updateExisting").checked&&','k?((y.episodeTag&&k.episodeTag&&firstEpisode(k,y)===y)||(u("updateExisting").checked&&(!y.episodeTag||!k.episodeTag||episodeOrder(y.episodeTag)<=episodeOrder(k.episodeTag))))&&')
  .replace('cefrSource:y.cefrSource}', 'cefrSource:y.cefrSource,episodeTag:y.episodeTag||k.episodeTag,exampleSource:y.exampleSource||k.exampleSource}'));
j('id:ee||void 0,type:u("editType")','id:ee||void 0,episodeTag:h?.episodeTag,exampleSource:h?.exampleSource,type:u("editType")');
j('y.type===_.type&&m(y.term)===m(_.term)','episodeCardKey(y,m)===episodeCardKey(_,m)');
j('["cefr","wordBand","box","kind","size"])u(c).onchange=nt;', '["cefr","wordBand","box","kind","size","episodeStart"])u(c).onchange=nt;');
const modules = ['episode-decks','episode-discovery'];
const moduleSources=modules.map(name=>readFileSync('src/'+name+'.mjs','utf8'));
const digest=createHash('sha256').update(js).update(moduleSources.join('\n')).digest('hex').slice(0,10);
const newAsset='/assets/index-episode-'+digest+'.js';
js='import {episodeOrder,practiceEpisodePool,safeSeenAt,episodeCardKey,firstEpisode} from "./episode-decks.mjs";\n'+
   'import {drawDiscovery,installCatalogDeck,loadDiscoverDeck,updateEpisodeSelector} from "./episode-discovery.mjs";\n'+js;
const root=readFileSync('index.html','utf8');
const field=root.match(/<div class="field" id="episodeField".*?<\/select><\/div>/)?.[0];
const section=root.match(/<section id="tab-discover".*?<\/section>/)?.[0];
if(!field||!section)throw Error('Missing discovery HTML');
h(oldAsset,newAsset);
h('<button data-tab="decks">Dəstlərim</button>','<button data-tab="decks">Dəstlərim</button><button data-tab="discover">Dəstləri kəşf et</button>');
h('<div class="field"><label for="size">',field+'<div class="field"><label for="size">');
h('<section id="tab-import"',section+'\n<section id="tab-import"');
sw=replace(sw,JSON.stringify(previousAsset),JSON.stringify(newAsset));
for (const name of modules) {
  const asset = JSON.stringify('/assets/' + name + '.mjs');
  if (!sw.includes(asset)) sw=sw.replace('ASSETS=[', 'ASSETS=[' + asset + ',');
}
writeFileSync('web-release'+newAsset,js);
modules.forEach((name,i)=>writeFileSync('web-release/assets/'+name+'.mjs',moduleSources[i]));
writeFileSync(practicePath,html);
writeFileSync('web-release/sw.js',sw);
rmSync('web-release'+oldAsset,{force:true});
for(const name of readdirSync('web-release/assets'))if(/^index-episode-[a-f0-9]{10}\.js$/.test(name)&&'/assets/'+name!==newAsset)rmSync('web-release/assets/'+name);
require('./build-guide.cjs');
