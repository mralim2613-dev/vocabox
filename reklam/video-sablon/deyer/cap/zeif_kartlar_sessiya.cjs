const {chromium}=require('playwright');const out=process.argv[2];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:3});
 await p.addInitScript(s=>{let x=s*7919;Math.random=()=>((x=x*16807%2147483647)/2147483647)},41);
 await p.goto('http://localhost:5173/');await p.waitForTimeout(2500);
 await p.selectOption('#mode','flip');await p.selectOption('#direction','term');await p.selectOption('#size','10');
 await (await p.$('#setup button.primary')).click();await p.waitForTimeout(400);
 const wrong=[];
 for(let k=0;k<10;k++){const w=await p.$eval('#card .term',e=>e.textContent);await p.click('#reveal');await p.waitForTimeout(150);const hard=w.length>=7;
  const a=await p.$eval('#answerBack',e=>e.innerText.split('\n')[0]);if(hard)wrong.push(w+' => '+a);
  await p.click(hard?'#wrong':'#right');await p.waitForTimeout(150);const nx=await p.$('#cardActions button');if(nx)await nx.click();await p.waitForTimeout(250)}
 console.log('wrong:',wrong.join(' | '));
 // finish session
 await p.evaluate(()=>{const r=document.getElementById('result');const btn=r&&!r.hidden?r.querySelector('button'):[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Bitir'&&b.offsetParent);if(btn)btn.click()});await p.waitForTimeout(600);
 console.log('setup visible',await p.$eval('#setup',e=>!e.hidden));
 await p.selectOption('#box','weak');await p.waitForTimeout(300);
 await (await p.$('#setup')).screenshot({path:out+'/weak_setup.png'});
 console.log(await p.$eval('#setup',e=>e.innerText.replace(/\n+/g,' | ')));
 await (await p.$('#setup button.primary')).click();await p.waitForTimeout(500);
 const panel=await p.$('#session');for(let i=0;i<8;i++){const w=await p.$eval('#card .term',e=>e.textContent);if(w==='insight')break;await p.click('#reveal');await p.waitForTimeout(120);await p.click('#wrong');await p.waitForTimeout(120);const nx=await p.$('#cardActions button');if(nx)await nx.click();await p.waitForTimeout(200)}
 await panel.screenshot({path:out+'/weak_front.png'});
 console.log('front',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));
 await p.click('#reveal');await p.waitForTimeout(250);await panel.screenshot({path:out+'/weak_back.png'});
 console.log('back',await p.$eval('#card',e=>e.innerText.replace(/\n+/g,' | ')));
 await b.close()})();
