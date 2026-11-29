// Gün 11: "Dil səviyyəsi: B1" ilə yalnız B1 olan kartı tapıb çəkmək: node b1_kart.cjs <out_dir>
const {chromium}=require('playwright');const out=process.argv[2];
(async()=>{const b=await chromium.launch();
for(let seed=1;seed<=20;seed++){const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},seed);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);
 await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.selectOption('#cefr','B1');
 await p.click('#start');await p.waitForTimeout(400);
 const pill=await p.$eval('#card .pill',e=>e.textContent),w=await p.$eval('#card .term',e=>e.textContent);console.log(seed,pill,w);
 if(pill.trim()==='Qutu 3 · B1'&&w.length>=6&&w.length<=11){const r=await (await p.$('#session')).boundingBox();
  await p.screenshot({path:out+'/b1_card.png',clip:{x:r.x,y:r.y+60,width:r.width,height:r.height-60}});console.log('SEÇİLDİ',seed,w);break}
 await p.close()}
await b.close()})();
