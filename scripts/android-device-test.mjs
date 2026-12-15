// Run only after cap sync inside an isolated test checkout. Keep cloud accounts off the device test build.
import {readFile,writeFile} from 'node:fs/promises';
const root=new URL('../android/app/src/main/assets/public/',import.meta.url);
const page=new URL('index.html',root);
const html=await readFile(page,'utf8');
if(!html.includes('src="/assets/vocabox-account.js"')||!html.includes('https://vocaboxmd.vercel.app/discover.html'))throw Error('Use the public catalog client');
await writeFile(new URL('assets/vocabox-account.js',root),`
import {mountAccountSettings} from './account-settings.mjs';
const account=document.getElementById('accountButton');
account.textContent='Sınaq · yalnız cihazda';
account.disabled=true;
await mountAccountSettings(null,{ready:Promise.resolve(null)});
`);
await writeFile(page,html.replace('<head>',`<head><meta http-equiv="Content-Security-Policy" content="connect-src 'self' https://vocaboxmd.vercel.app/catalog/ https://localhost">`));
