const fs = require('node:fs');
const {createHash} = require('node:crypto');
const dir = 'web-release/assets/';
for (const file of ['driver.js.mjs','driver.css','license']) {
  fs.copyFileSync('node_modules/driver.js/'+(file==='license'?'':'dist/')+file,dir+(file==='license'?'driver-LICENSE.txt':file));
}
const files=['driver.js.mjs','driver.css','guide.js','guide.css'];
const html='web-release/practice.html',sw='web-release/sw.js';
let page=fs.readFileSync(html,'utf8');
if(!page.includes('/assets/guide.css'))page=page.replace('</head>','<link rel="stylesheet" href="/assets/driver.css"><link rel="stylesheet" href="/assets/guide.css">\n</head>');
fs.writeFileSync(html,page);
const hash=createHash('sha256');
let worker=fs.readFileSync(sw,'utf8').replace(/const CACHE="[^"]+"/,'const CACHE=""');
for(const f of files)if(!worker.includes('"/assets/'+f+'"'))worker=worker.replace('ASSETS=[','ASSETS=["/assets/'+f+'",');
for(const f of [...files,'vocabox-account.js'])hash.update(fs.readFileSync(dir+f));
const id=hash.update(page).update(worker).digest('hex').slice(0,12);
fs.writeFileSync(sw,worker.replace('CACHE=""','CACHE="vocabox-guide-'+id+'"'));
