// Gün 08: yazaraq xatırla rejimində səhv cavab -> "Səhv cavab · Qutu 3 → 2" (real tətbiq rəyi)
// node sehv_bir_qutu_geri.cjs <out_dir> [seed=5] [yazılan=quiet]
const {chromium}=require('playwright');const out=process.argv[2],seed=+(process.argv[3]||5),typedW=process.argv[4]||'quiet';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},seed);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);
 await p.selectOption('#mode','type');await p.selectOption('#direction','translation');
 await (await p.$('#setup button.primary')).click();await p.waitForTimeout(500);
 const panel=await p.$('#session');
 await p.fill('#typed',typedW);await p.waitForTimeout(200);await panel.screenshot({path:out+'/e_typed.png'});
 await p.click('#reveal');await p.waitForTimeout(300);await panel.screenshot({path:out+'/e_back.png'});
 console.log('back',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));
 await p.click('#wrong');await p.waitForTimeout(300);await panel.screenshot({path:out+'/e_graded.png'});
 console.log('feedback',await p.$eval('#feedback',e=>e.textContent));
 await b.close()})();
