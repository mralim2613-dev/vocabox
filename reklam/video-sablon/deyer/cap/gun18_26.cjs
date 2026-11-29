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
 21:async b=>{const p=await page(b,21),o=R+'/gun21/img/';
  await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.click('#start');await p.waitForTimeout(500);
  for(let i=0;i<6;i++){await p.click('#reveal');await p.waitForTimeout(150);await p.click('#wrong');await p.waitForTimeout(150);await p.click('#nextCard').catch(()=>{});await p.waitForTimeout(250)}
  await p.reload();await p.waitForTimeout(2500);
  await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.selectOption('#box','weak');await p.waitForTimeout(400);
  console.log('pool',await p.$eval('#poolInfo',e=>e.innerText),await p.$eval('#size',e=>[...e.options].map(o=>o.value).join(',')));
  await p.selectOption('#size','5').catch(()=>{});await p.waitForTimeout(300);
  const s=await p.$('#setup');await s.screenshot({path:o+'setup.png'});
  await p.click('#start');await p.waitForTimeout(500);let r=await (await p.$('#session')).boundingBox();
  await p.screenshot({path:o+'front.png',clip:{x:r.x,y:r.y,width:r.width,height:r.height}});
  await p.click('#reveal');await p.waitForTimeout(300);r=await (await p.$('#session')).boundingBox();
  await p.screenshot({path:o+'back.png',clip:{x:r.x,y:r.y,width:r.width,height:r.height}});
  console.log('card',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')))},
 22:async b=>{const p=await page(b,22),o=R+'/gun22/img/';
  await p.selectOption('#mode','type');await p.selectOption('#direction','translation');await p.selectOption('#box','new');await p.waitForTimeout(400);
  console.log('pool',await p.$eval('#poolInfo',e=>e.innerText));
  await (await p.$('#setup')).screenshot({path:o+'setup.png'});
  await p.click('#start');await p.waitForTimeout(500);const panel=await p.$('#session');
  await p.fill('#typed','sabah');await p.waitForTimeout(200);await panel.screenshot({path:o+'typed.png'});
  await p.click('#reveal');await p.waitForTimeout(300);await p.click('#wrong');await p.waitForTimeout(300);await panel.screenshot({path:o+'graded.png'});
  console.log('fb',await p.$eval('#feedback',e=>e.textContent),await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')))},
 23:async b=>{const p=await page(b,23),o=R+'/gun23/img/';
  await newDeck(p,'Mənim sözlərim');
  await imp(p,J([W('borrow','borc almaq','to take something and give it back later','Can I borrow your pen?','A2'),W('although','baxmayaraq','despite the fact that','Although it was late, we went out.'),W('enough','kifayət qədər','as much as needed','We have enough time.','A2'),
   W('require','tələb etmək','to need something','The job requires patience.'),W('appear','görünmək','to start to be seen','A message appeared on the screen.'),W('improve','yaxşılaşdırmaq','to make better','Practice improves your writing.'),
   W('avoid','qaçmaq (bir şeydən)','to stay away from','Avoid long breaks.'),W('remind','xatırlatmaq','to make someone remember','Remind me tomorrow.'),W('suggest','təklif etmək','to give an idea','I suggest a short walk.'),W('likely','ehtimal ki','probably','It is likely to rain.')]));
  await p.click('[data-tab="study"]');await p.waitForTimeout(400);
  const opts=await p.$eval('#deck',e=>[...e.options].map(o=>o.value+':'+o.text));console.log(opts);
  const v=opts.find(x=>x.includes('Mənim')).split(':')[0];await p.selectOption('#deck',v);await p.waitForTimeout(400);
  await p.selectOption('#mode','flip');await p.selectOption('#box','all');await p.click('#start');await p.waitForTimeout(500);
  const pat=[1,1,0,1,1,0,1,1,1,0];for(const ok of pat){await p.click('#reveal');await p.waitForTimeout(120);await p.click(ok?'#right':'#wrong');await p.waitForTimeout(120);await p.click('#nextCard').catch(()=>{});await p.waitForTimeout(220)}
  await p.click('#endSession').catch(()=>{});await p.waitForTimeout(600);
  const bx=await p.$('#boxes');const pr=await bx.evaluateHandle(e=>e.closest('.panel')||e);await pr.asElement().screenshot({path:o+'boxes.png'});
  console.log('boxes',await p.$eval('#boxes',e=>e.innerText.replace(/\n+/g,' | ')))},
 24:async b=>{const p=await page(b,24),o=R+'/gun24/img/';
  await p.selectOption('#mode','flip');await p.selectOption('#direction','translation');await p.selectOption('#cefr','A1');await p.selectOption('#box','all');await p.waitForTimeout(400);
  console.log('pool',await p.$eval('#poolInfo',e=>e.innerText));await (await p.$('#setup')).screenshot({path:o+'setup.png'});
  await p.click('#start');await p.waitForTimeout(500);let r=await (await p.$('#session')).boundingBox();
  await p.screenshot({path:o+'front.png',clip:{x:r.x,y:r.y,width:r.width,height:r.height}});
  await p.click('#reveal');await p.waitForTimeout(300);r=await (await p.$('#session')).boundingBox();
  await p.screenshot({path:o+'back.png',clip:{x:r.x,y:r.y,width:r.width,height:r.height}});
  console.log('card',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')))},
 25:async b=>{const p=await page(b,25),o=R+'/gun25/img/',fs=require('fs'),f=R+'/gun25/work/unit3.csv';
  fs.writeFileSync(f,['type,term,translation,definition,example',
   'word,environment,ətraf mühit,the natural world around us,We must protect the environment.',
   'word,recycle,təkrar emal etmək,to use something again,We recycle paper at school.',
   'word,waste,tullantı,things that people throw away,There is too much plastic waste.',
   'word,reduce,azaltmaq,to make something smaller or less,Reduce the use of plastic bags.',
   'word,resource,ehtiyat; resurs,something useful that a country has,Water is a natural resource.'].join('\n'));
  await newDeck(p,'8-ci sinif: Unit 3');await p.click('[data-tab="import"]');await p.waitForTimeout(400);
  await p.setInputFiles('#importFile',f);await p.waitForTimeout(800);
  console.log('preview',await p.$eval('#previewInfo',e=>e.innerText));
  const pan=(await p.$$('#tab-import .panel'))[1];await pan.screenshot({path:o+'file_preview.png'})},
 26:async b=>{const p=await page(b,26),o=R+'/gun26/img/';
  await p.selectOption('#mode','type');await p.selectOption('#direction','translation');await p.selectOption('#cefr','A2');await p.waitForTimeout(400);
  await (await p.$('#setup')).screenshot({path:o+'setup.png'});
  await p.click('#start');await p.waitForTimeout(500);const panel=await p.$('#session');
  await p.fill('#typed','fit');await p.click('#reveal');await p.waitForTimeout(300);console.log('ans',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));
  await p.click('#right');await p.waitForTimeout(300);await panel.screenshot({path:o+'right.png'});console.log('fb1',await p.$eval('#feedback',e=>e.textContent));
  await p.click('#nextCard').catch(()=>{});await p.waitForTimeout(300);await p.fill('#typed','bilmirəm');await p.click('#reveal');await p.waitForTimeout(300);
  await p.click('#wrong');await p.waitForTimeout(300);await panel.screenshot({path:o+'wrong.png'});console.log('fb2',await p.$eval('#feedback',e=>e.textContent))},
};
(async()=>{const b=await chromium.launch();await D[G](b);await b.close()})();
