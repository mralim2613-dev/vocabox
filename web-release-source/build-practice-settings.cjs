// Apply the shared practice module to the account-enabled Vite release.
const fs=require('node:fs');
const {createHash}=require('node:crypto');
const root='web-release/';
const read=file=>fs.readFileSync(file,'utf8');
const write=(file,data)=>fs.writeFileSync(root+file,data);
let html=read(root+'index.html'), worker=read(root+'sw.js');
const entry=html.match(/assets\/index-episode-[\da-f]+\.js/)[0];
let code=read(root+entry);
function patch(before,after){
  if(code.split(before).length!==2)throw Error('Unexpected practice hook: '+before);
  code=code.replace(before,()=>after);
}
if(!code.includes('installPractice(')){
  code='import {installPractice,settings as practiceSettings} from "./practice.mjs";\n'+code;
  patch('const E={};for(const[L,I]of Object.entries(c.progress||{}))','const prefs=practiceSettings(c.practice),E={};for(const[L,I]of Object.entries(c.progress||{}))');
  patch('I.level>6','I.level>12');
  patch('E[L]={level:I.level','E[L]={level:Math.min(I.level,prefs.rules.length)');
  patch('return{schema:c.schema,version:1,decks:_','return{practice:prefs,schema:c.schema,version:1,decks:_');
  patch('!_&&D?(S=h,!1):(_||B("Yaddaşa yazılmadı. Ehtiyat nüsxə endir."),ur(),!0)',
    '!_?(S=h,B("Yaddaşa yazılmadı. Ehtiyat nüsxə endir."),!1):(ur(),!0)');
  const start=code.indexOf('function chooseCardFront(');
  const end=code.indexOf('function cefrAvailable()',start);
  if(start<0||end<0)throw Error('Practice functions missing');
  code=code.slice(0,start)+'function allowsPractice(card,box){return practice.available(card,box)}\n'+code.slice(end);
  patch('M=1,u("episodeStart").value=""','M=1,practice.resetScope(),u("episodeStart").value=""');
  patch('h==="active"&&_.level<6','h==="active"&&_.level<practice.count()');
  patch('function $e(){const c=i;', 'function $e(){practice.selectors();const c=i;');
  patch('const h=G(),_=S.decks.filter','const h=G(),_=practice.visible().filter');
  patch('u("episodeField"),Ee());const c=Ee()','u("episodeField"),Ee());practice.restore();const c=Ee()');
  patch('he(y.id).level===6','he(y.id).level===practice.count()&&he(y.id).reviews');
  patch('he(_.id).level===6','he(_.id).level===practice.count()&&he(_.id).reviews');
  patch('[1,2,3,4,5,6].map(y=>','Array.from({length:practice.count()},(_,i)=>i+1).map(y=>');
  patch("'+v[y]+'<span class=\"meter\">","'+practice.label(y)+'<span class=\"meter\">");
  patch('control.after(counts);\n    }),ar()', 'control.after(counts);\n    }),practice.stats(c),ar()');
  patch('u("next").disabled=M>=_}', 'u("next").disabled=M>=_;practice.list(h)}');
  patch('it(),Ln(),Le(),renderSavedCards()', 'it(),Ln(),practice.decks(),Le(),renderSavedCards()');
  patch('c.length&&(O={queue:c.map(h=>h.id)', 'const definitions=practice.start(c);if(!definitions)return;c.length&&(O={definitions,queue:c.map(h=>h.id)');
  patch('chooseCardFront(c,he(c.id).level)','h.definitions.has(c.id)?"definition":Math.random()<.5?"term":"translation"');
  patch('if(reviewedOnLocalDay(h.last))','if(!practice.available(O.item))');
  patch('Math.min(6,h.level','Math.min(practice.count(),h.level');
  patch('ye(h)&&(fe(),M=1,ie(),at()', 'ye(h)&&(fe(),M=1,practice.reset(),ie(),at()');
  patch('document.addEventListener("click",async c=>{const h=c.target.closest("button");if(h){if(h.dataset.tab',
    `const practice=installPractice({
      state:()=>S,commit:ye,render:ie,notify:B,session:()=>O,progress:he,
      refresh:nt,clearImport:fe,normalize:m,matchBand:jn,matchCefr:qr,
      matchBox:xn,account:()=>a
    });
    document.addEventListener("click",async c=>{const h=c.target.closest("button");if(h){if(h.dataset.tab`);
}
html=html.replace('Yaddaş qutuları 1–6 arasındadır.','Qutuların sayını və təkrar müddətlərini məşq tənzimləmələrində dəyişə bilərsən.')
  .replace(/Kart qiymətləndiriləndən sonra həmin gün.*?qutunu ayrıca seç\./,'Kartın yeni qutusu növbəti təkrar tarixini müəyyən edir. Mənimsənilmiş kartlar üçün son qutunu ayrıca seç.');
const hash=createHash('sha256').update(code);
for(const path of ['src/practice.mjs','src/styles/practice.css','src/episode-decks.mjs','src/episode-discovery.mjs']){
  const name='assets/'+path.split('/').pop();
  const data=read(path);
  write(name,data);hash.update(data);
  if(!worker.includes('"/'+name+'"'))worker=worker.replace('ASSETS=[','ASSETS=["/'+name+'",');
}
const id=hash.digest('hex').slice(0,10), asset='assets/index-episode-'+id+'.js';
if(!html.includes('/assets/practice.css'))html=html.replace('</head>','<link rel="stylesheet" href="/assets/practice.css"></head>');
write(asset,code);
write('index.html',html.replaceAll(entry,asset));
write('sw.js',worker.replaceAll(entry,asset).replace(/const CACHE="[^"]+"/,'const CACHE="vocabox-episodes-practice-'+id+'"'));
if(asset!==entry)fs.unlinkSync(root+entry);
