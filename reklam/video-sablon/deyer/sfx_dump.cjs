// node sfx_dump.cjs work/reel.html work/sfx.json  -> reel-dəki SFX() siyahısını mix.py formatında yazır
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');const [,,html,out]=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+path.resolve(html));const s=await p.evaluate(()=>SFXL.map(([t,f,v])=>[Math.round(t*1000)/1000,f,v]).sort((a,b)=>a[0]-b[0]));
 fs.writeFileSync(out,JSON.stringify(s));console.log('sfx',s.length,'TT',await p.evaluate(()=>TT));await b.close()})();
