// Gün 15–17 real ekranları: node gun15_17.cjs <reklam_dir>
// 15: məşq rejimi seçimi + "Variant seç" kartı + "Yazaraq xatırla" kartı
// 16/17: "Mətn → lüğət": prompt paneli, JSON yapışdırma + önbaxış, dəstə əlavə, məşqdə nümunə cümləli kart
const {chromium}=require('playwright');const R=process.argv[2];
const page=async(b,seed=7)=>{const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},seed);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);return p};
const JSONT=JSON.stringify([
 {type:'word',language:'en',term:'flexibility',translation:'çeviklik',definition:'the ability to change easily to suit new situations',example:'Many employees appreciate the flexibility of remote work.',cefrLevels:['B2']},
 {type:'word',language:'en',term:'appreciate',translation:'dəyərləndirmək',definition:'to understand that something is good or useful',example:'Many employees appreciate the flexibility of remote work.',cefrLevels:['B1']},
 {type:'phrase',language:'en',term:'struggle to',translation:'çətinliklə bacarmaq',definition:'to find it very hard to do something',example:'Some people struggle to switch off after work.',cefrLevels:['B1']},
 {type:'word',language:'en',term:'boundary',translation:'sərhəd',definition:'a limit that separates two things',example:'It is important to keep a boundary between work and home.',cefrLevels:['B2']},
 {type:'word',language:'en',term:'commute',translation:'işə gediş-gəliş',definition:'the journey to and from work',example:'Without a daily commute, people save time.',cefrLevels:['B2']}],null,1);
(async()=>{const b=await chromium.launch();
 // 15
 let p=await page(b,15);
 await p.selectOption('#mode','choice');await p.waitForTimeout(300);
 const s=await (await p.$('#setup')).boundingBox();await p.screenshot({path:R+'/gun15/img/mode.png',clip:{x:s.x,y:s.y,width:s.width,height:150}});
 await p.selectOption('#direction','term');await p.click('#start');await p.waitForTimeout(500);
 let r=await (await p.$('#session')).boundingBox();await p.screenshot({path:R+'/gun15/img/choice.png',clip:{x:r.x,y:r.y+60,width:r.width,height:r.height-60}});
 console.log('choice',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')),await p.$eval('#session',e=>e.innerText.replace(/\n+/g,' | ').slice(0,300)));
 await p.close();p=await page(b,15);await p.selectOption('#mode','type');await p.selectOption('#direction','translation');await p.click('#start');await p.waitForTimeout(500);
 const ans=await p.evaluate(()=>{return null});
 await p.click('#reveal');await p.waitForTimeout(200);const back=await p.$eval('#answerBack',e=>e.innerText.split('\n')[0]);await p.close();
 p=await page(b,15);await p.selectOption('#mode','type');await p.selectOption('#direction','translation');await p.click('#start');await p.waitForTimeout(500);
 await p.fill('#typed',back.split(';')[0]);await p.waitForTimeout(200);
 r=await (await p.$('#session')).boundingBox();await p.screenshot({path:R+'/gun15/img/type.png',clip:{x:r.x,y:r.y+60,width:r.width,height:r.height-60}});
 console.log('type',back,await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));await p.close();
 // 16/17
 p=await page(b,16);await p.click('[data-tab="import"]');await p.waitForTimeout(500);
 const pan=(await p.$$('#tab-import .panel'))[0];await pan.screenshot({path:R+'/gun17/img/prompt_panel.png'});
 await p.click('text=Promptu göstər').catch(()=>{});await p.waitForTimeout(300);
 const pt=await p.$('#promptText');if(pt&&await pt.isVisible())await pt.screenshot({path:R+'/gun17/img/prompt_text.png'});
 await p.click('#newImportDeck');await p.waitForTimeout(300);await p.fill('#deckName','Məqalə: remote work');await p.click('#deckForm button[type=submit], #deckForm button.primary');await p.waitForTimeout(600);
 await p.fill('#importText',JSONT);await p.click('#preview');await p.waitForTimeout(600);
 const pan2=(await p.$$('#tab-import .panel'))[1];await pan2.screenshot({path:R+'/gun16/img/preview.png'});
 console.log('preview',await p.$eval('#previewInfo',e=>e.innerText),await p.$eval('#importTarget',e=>e.options[e.selectedIndex].text));
 await p.click('#apply');await p.waitForTimeout(800);
 await p.click('[data-tab="study"]');await p.waitForTimeout(400);
 console.log('deck',await p.$eval('#deck',e=>e.options[e.selectedIndex].text),await p.$eval('#poolInfo',e=>e.innerText));
 await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.click('#start');await p.waitForTimeout(500);
 for(let i=0;i<5;i++){const w=await p.$eval('#card .term',e=>e.textContent);if(w==='flexibility')break;await p.click('#reveal');await p.waitForTimeout(100);await p.click('#right');await p.waitForTimeout(100);await p.click('#nextCard');await p.waitForTimeout(250)}
 await p.click('#reveal');await p.waitForTimeout(300);r=await (await p.$('#session')).boundingBox();await p.screenshot({path:R+'/gun16/img/card_back.png',clip:{x:r.x,y:r.y+60,width:r.width,height:r.height-60}});
 console.log('card',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));
 await b.close()})();
