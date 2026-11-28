const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(let seed=1;seed<=14;seed++){const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},seed);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);
 await p.selectOption('#mode','type');await p.selectOption('#direction','translation');
 await (await p.$('#setup button.primary')).click();await p.waitForTimeout(500);
 const front=await p.$eval('#card .term',e=>e.textContent);await p.click('#reveal');await p.waitForTimeout(100);
 const back=await p.$eval('#answerBack',e=>e.innerText.split('\n')[0]);console.log(seed,front,'=>',back);await p.close()}
await b.close()})();
