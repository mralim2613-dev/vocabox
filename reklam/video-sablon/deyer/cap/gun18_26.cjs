// Gün 18–26 real ekranları: node gun18_26.cjs <reklam_dir> <gün>   (lokal veb: npx vite --port 5173)
// Nümunə JSON-lar bizim tərəfimizdən yazılıb (AI köməkçisi cavabının formatında) — illüstrasiya.
const {chromium}=require('playwright');const R=process.argv[2],G=process.argv[3];
const page=async(b,seed=7)=>{const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},seed);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);return p};
const W=(term,translation,definition,example,lv='B1',type='word')=>({type,language:'en',term,translation,definition,example,cefrLevels:[lv]});
const J=a=>JSON.stringify(a,null,1);
const newDeck=async(p,name,shot)=>{await p.click('[data-tab="import"]');await p.waitForTimeout(400);await p.click('#newImportDeck');await p.waitForTimeout(300);
 await p.fill('#deckName',name);if(shot){const d=await (await p.$('#deckDialog')).boundingBox();await p.screenshot({path:shot,clip:{x:d.x,y:d.y,width:d.width,height:d.height}})}
 await p.click('#deckForm button[type=submit], #deckForm button.primary');await p.waitForTimeout(600)};
const imp=async(p,json,shot,apply=true)=>{await p.click('[data-tab="import"]');await p.waitForTimeout(400);await p.fill('#importText',json);await p.click('#preview');await p.waitForTimeout(600);
 const pan=(await p.$$('#tab-import .panel'))[1];if(shot)await pan.screenshot({path:shot});
 console.log('preview',await p.$eval('#previewInfo',e=>e.innerText));if(apply){await p.click('#apply');await p.waitForTimeout(4000)}};
const D={
 18:async b=>{const p=await page(b,18),o=R+'/gun18/img/';
  await newDeck(p,'Hobbi: mətbəx',o+'deck_dlg.png');
  await imp(p,J([W('simmer','zəif odda qaynatmaq','to cook gently just below boiling','Let the soup simmer for ten minutes.'),
   W('whisk','çalmaq (yumurta və s.)','to beat eggs or cream quickly','Whisk the eggs with a little milk.'),
   W('chop','doğramaq','to cut into small pieces','Chop the onion finely.','A2'),
   W('drain','suyunu süzmək','to pour off the liquid','Drain the pasta and add the sauce.'),
   W('season','ədviyyat vurmaq','to add salt, pepper or spices','Season the meat with salt and pepper.')]),o+'preview.png')},
 19:async b=>{const p=await page(b,19),o=R+'/gun19/img/';
  await newDeck(p,'İş: IT sözləri');
  await imp(p,J([W('deploy','yerləşdirmək (serverə)','to put new software into use','We deploy the new version on Friday.','B2'),
   W('deadline','son tarix','the time by which work must be finished','The deadline for the report is Monday.'),
   W('requirement','tələb','something that is needed or must be done','Check the requirements before you start.','B2')]),o+'preview1.png');
  await imp(p,J([W('deadline','son tarix (təhvil)','the time by which work must be finished','We moved the deadline to next week.'),
   W('requirement','tələb (texniki)','something a system must do','The client added a new requirement.','B2'),
   W('rollback','geri qaytarma','returning a system to an earlier version','We did a rollback after the error.','C1'),
   W('release','buraxılış (versiya)','a new version of a product made available','The next release is planned for May.','B2')]),null,false);
  await p.check('#updateExisting');await p.waitForTimeout(200);
  const pan=(await p.$$('#tab-import .panel'))[1];await pan.screenshot({path:o+'update.png'})},
 20:async b=>{const p=await page(b,20),o=R+'/gun20/img/';
  await newDeck(p,'Dərs 5: Climate');
  await imp(p,J([W('evidence','sübut','facts that show something is true','There is clear evidence of climate change.','B2'),
   W('average','orta','the usual or middle amount','The average temperature is rising.'),
   W('increase','artmaq','to become bigger','Sea levels increase every year.'),
   W('drought','quraqlıq','a long time without rain','The drought destroyed the crops.','B2')]));
  await newDeck(p,'Dərs 6: Cities');
  await imp(p,J([W('crowded','izdihamlı','full of people','The streets are crowded in the evening.'),
   W('suburb','şəhər kənarı','an area outside the centre of a city','They live in a quiet suburb.'),
   W('commute','işə gediş-gəliş','the journey to work','My commute takes forty minutes.','B2'),
   W('pollution','çirklənmə','damage to air or water','Air pollution is a problem in big cities.'),
   W('density','sıxlıq','how many people live in an area','The city has a high population density.','C1')]),o+'preview.png');
  await p.click('[data-tab="decks"]');await p.waitForTimeout(500);
  const cards=await p.$$('#deckGrid article');console.log('decks',cards.length);
  const a=await cards[1].boundingBox(),z=await cards[cards.length-1].boundingBox();
  await p.screenshot({path:o+'decks.png',clip:{x:a.x-6,y:a.y-6,width:a.width+12,height:z.y+z.height-a.y+12},fullPage:true})},
};
(async()=>{const b=await chromium.launch();await D[G](b);await b.close()})();
