const {chromium}=require('playwright');const out=process.argv[2];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);
 await p.selectOption('#mode','flip');
 for(const [v,n] of [['weak','box_weak'],['6','box_6'],['all','box_all']]){await p.selectOption('#box',v);await p.waitForTimeout(250);await (await p.$('#setup')).screenshot({path:`${out}/${n}.png`})}
 await b.close()})();
