// Gün 09–14 real ekranları: node gun09_14.cjs <reklam_dir>
const {chromium}=require('playwright');const R=process.argv[2];
const page=async(b,seed=7)=>{const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},seed);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);return p};
const clip=async(p,sel,path,cut={})=>{const r=await (await p.$(sel)).boundingBox();await p.screenshot({path,clip:{x:r.x,y:r.y+(cut.top||0),width:r.width,height:(cut.h||r.height-(cut.top||0))}})};
(async()=>{const b=await chromium.launch();
 // 09: Sözlər siyahısı (hazır kartlar)
 let p=await page(b);await p.click('[data-tab="library"]');await p.waitForTimeout(500);
 let r=await (await p.$('#vocab')).boundingBox();await p.screenshot({path:R+'/gun09/img/list.png',clip:{x:r.x-14,y:r.y,width:r.width+28,height:600}});
 // 10: A1 filtri
 await p.selectOption('#listCefr','A1');await p.waitForTimeout(400);
 const f=await (await p.$('#listCefr')).boundingBox();await p.screenshot({path:R+'/gun10/img/filter.png',clip:{x:f.x-6,y:f.y-6,width:f.width+12,height:f.height+12}});
 r=await (await p.$('#vocab')).boundingBox();await p.screenshot({path:R+'/gun10/img/a1_list.png',clip:{x:r.x-14,y:r.y,width:r.width+28,height:600}});
 console.log('A1 first',await p.$eval('#vocab',e=>e.innerText.split('\n').slice(0,12).join(' | ')));await p.close();
 // 11: Dil səviyyəsi B1 + sessiya kartı
 p=await page(b,11);await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.selectOption('#cefr','B1');await p.waitForTimeout(300);
 const s=await (await p.$('#setup')).boundingBox();const pi=await (await p.$('#poolInfo')).boundingBox();
 await p.screenshot({path:R+'/gun11/img/setup_b1.png',clip:{x:s.x,y:s.y,width:s.width,height:pi.y-s.y-8}});
 await p.click('#start');await p.waitForTimeout(500);await clip(p,'#session',R+'/gun11/img/b1_card.png',{top:60});
 console.log('B1 card',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));await p.close();
 // 13: fləşkart ön/arxa (hədəf dildə söz önda)
 p=await page(b,13);await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.selectOption('#cefr','B1');
 await p.click('#start');await p.waitForTimeout(500);await clip(p,'#session',R+'/gun13/img/front.png',{top:60});
 await p.click('#reveal');await p.waitForTimeout(300);await clip(p,'#session',R+'/gun13/img/back.png',{top:60});
 console.log('13 card',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));
 // 14: 10 kartlıq məşq -> "Bu gün məşq edilən"
 await p.click('#endSession').catch(()=>{});await p.waitForTimeout(400);
 await p.evaluate(()=>{const a=document.getElementById('again');if(a)a.click()});await p.waitForTimeout(300);
 await p.selectOption('#cefr','all');await p.selectOption('#size','10');await p.click('#start');await p.waitForTimeout(400);
 for(let k=0;k<10;k++){await p.click('#reveal');await p.waitForTimeout(120);await p.click(k%3?'#right':'#wrong');await p.waitForTimeout(120);await p.click('#nextCard');await p.waitForTimeout(200)}
 await p.waitForTimeout(500);await clip(p,'#result',R+'/gun14/img/result.png');
 console.log('result',await p.$eval('#result',e=>e.innerText.replace(/\n+/g,' | ')));
 const tiles=await p.$$('#stats > *');console.log('tiles',tiles.length);
 await tiles[3].scrollIntoViewIfNeeded();await tiles[3].screenshot({path:R+'/gun14/img/today.png'});
 console.log('stats',await p.$eval('#stats',e=>e.innerText.replace(/\n+/g,' | ')));await p.close();
 // 12: öz dəstim + nümunə cümlə
 p=await page(b,12);await p.click('[data-tab="decks"]');await p.waitForTimeout(400);await p.click('#newDeck');await p.waitForTimeout(300);
 await p.fill('#deckName','Mənim cümlələrim');await p.click('#deckForm button[type=submit], #deckForm button.primary');await p.waitForTimeout(600);
 await p.click('[data-tab="library"]');await p.waitForTimeout(400);await p.click('#addCard');await p.waitForTimeout(400);
 await p.fill('#editTerm','afford');await p.fill('#editTranslation','maddi imkanı çatmaq');await p.fill('#editDefinition','to have enough money for something');
 await p.fill('#editExample',"I can't afford a new phone right now.");await p.waitForTimeout(200);
 await (await p.$('#editForm')).screenshot({path:R+'/gun12/img/editor.png'});
 await p.click('#editForm button[type=submit], #editForm button.primary');await p.waitForTimeout(600);
 await p.click('[data-tab="study"]');await p.waitForTimeout(400);
 console.log('deck',await p.$eval('#deck',e=>e.options[e.selectedIndex].text),await p.$eval('#poolInfo',e=>e.innerText));
 await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.click('#start');await p.waitForTimeout(500);
 await p.click('#reveal');await p.waitForTimeout(300);await clip(p,'#session',R+'/gun12/img/back.png',{top:60});
 console.log('12 card',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));
 await b.close()})();
