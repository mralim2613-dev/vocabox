const {chromium}=require('playwright');const out=process.argv[2];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},32);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);
 await p.selectOption('#mode','flip');await p.selectOption('#direction','term');
 await (await p.$('#setup button.primary')).click();await p.waitForTimeout(500);
 const panel=await p.$('#session');await panel.screenshot({path:out+'/f_front.png'});
 await p.click('#reveal');await p.waitForTimeout(300);await panel.screenshot({path:out+'/f_back.png'});
 console.log(await p.$eval('#answerBack',e=>e.innerText.replace(/\n+/g,' | ')));await b.close()})();
