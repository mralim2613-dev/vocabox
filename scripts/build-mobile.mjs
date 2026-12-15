import {serviceConfig,adaptServices} from './mobile-services.mjs';
import {accountPages} from './mobile-account-pages.mjs';
import {attachCatalog} from './attach-catalog.mjs';
import {attachSQLite} from './attach-sqlite.mjs';
// The deployed web app is the canonical client. Package it locally for both WebViews.
import {cp, mkdir, readFile, rm, writeFile} from 'node:fs/promises';
import {strict as assert} from 'node:assert';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const services=serviceConfig();
const root=fileURLToPath(new URL('../',import.meta.url));
const source=join(root,'web-release');
const target=join(root,'dist');
const read=name=>readFile(join(target,name),'utf8');
const write=(name,data)=>writeFile(join(target,name),data);
function replaceOnce(text,fragment,replacement){
  assert.equal(text.split(fragment).length,2,'Review changed web integration: '+fragment);
  return text.replace(fragment,()=>replacement);
}
await rm(target,{recursive:true,force:true});
await mkdir(target);
for(const name of ['assets','catalog','icons','favicon.svg','index.html','privacy.html','terms.html','support.html','delete-account.html']){
  await cp(join(source,name),join(target,name),{recursive:true,
    filter:path=>!(path.startsWith(join(source,'catalog','films'))&&path.endsWith('.json'))});
}
await rm(join(target,'assets/install-vocabox.js'));
const updatePrivacy=text=>replaceOnce(text,'Lokal məlumat brauzer/WebView yaddaşında saxlanır.',
  'Kartlar, məşq nəticələri və seçimlər cihazdakı SQLite bazasında saxlanır. Giriş sessiyası və bəzi interfeys seçimləri WebView yaddaşında qalır.');
await write('privacy.html',updatePrivacy(await read('privacy.html')));
let html=updatePrivacy(await read('index.html'));
html=replaceOnce(html,'<script defer src="/assets/install-vocabox.js"></script>','');
html=html.replace(/<link rel="manifest"[^>]+>/g,'');
// Keep the original DOM nodes for the shared JS, but hide the obsolete numbered login.
const panel=/<div class="panel">\s*<h2>İstifadəçi Hesabı və Sinxronizasiya<\/h2>/g;
assert.equal(html.match(panel)?.length,1);
html=html.replace(panel,match=>match.replace('<div class="panel">','<div class="panel" hidden inert>'));
// The cached session may start the tour before a later deferred menu script runs.
const menu='<script defer src="/assets/mobile-navigation.js"></script>';
const login='<script type="module" src="/assets/vocabox-account.js"></script>';
html=replaceOnce(replaceOnce(html,menu,''),login,menu+'\n  <script defer src="/assets/navigation.js"></script>\n  '+login);
const entry=html.match(/src="\/assets\/(index-episode-[\da-f]+\.js)"/)?.[1];
assert.ok(entry,'Missing shared app entry');
await write('index.html',replaceOnce(html,'</head>','<link rel="stylesheet" href="/assets/navigation.css"></head>'));

// A relative registration URL would point at the phone. Only the public HTTPS endpoint
// belongs in the app. iOS may return an opaque origin for capacitor://localhost.
const account='assets/vocabox-account.js';
let auth=await read(account);
auth=replaceOnce(auth,'fetch("/api/register",','fetch("https://vocaboxmd.vercel.app/api/register",');
auth=replaceOnce(auth,'new URL("/",location.origin)','new URL("/",location.href)');
assert.ok(auth.includes('vocabox_account_state') && auth.includes('signInWithPassword'));


// Old numbered sessions must neither restrict the active language nor upload their
// data to a new identity. Keep their storage intact for a separate migration.
const main='assets/'+entry;
let code=await read(main);
const legacy=/ct=\(\)=>Ze\(Qe\+"user_number"\).*?Il=\(\)=>Ze\(Qe\+"user_language"\)\|\|Ze\("soz-qutusu.user_language"\)/g;
const hooks=code.match(legacy);
assert.equal(hooks?.length,1,'Review legacy identity adapter');
code=replaceOnce(code,hooks[0],'ct=()=>null,Il=()=>null');
// Native builds keep core dictionaries locally and fetch optional content on demand.
code=replaceOnce(code,'"serviceWorker"in navigator&&!window.Capacitor?.isNativePlatform?.()','false');
assert.ok(code.includes('window.vocaboxAccountStorage'));
({auth,code}=await attachSQLite({read,write,replaceOnce,auth,code,source:name=>readFile(join(root,name),'utf8')}));
for(const name of ['navigation.js','navigation.css','reminders.mjs','account-settings.mjs']){
  await cp(join(root,'src/mobile',name),join(target,'assets',name));
}
const guidePath='assets/guide.js';
let guide=await read(guidePath);
guide=replaceOnce(guide,guide.match(/  menu: .*?,\n/)[0],`  menu: () => [
    ['#appNav [data-tab="study"]','Ana səhifə','Dəsti və məşq rejimini seç.'],
    ['#appNav [data-tab="discover"]','Kəşf et','Film, serial və mahnı dəstlərini tap.'],
    ['#quickAdd','Əlavə et','Yeni kart, dəst yarat və ya mətndən sözlər əlavə et.'],
    ['#appNav [data-tab="decks"]','Dəstlərim','Dəstlərini, sözlərini və yadda saxlananları aç.'],
    ['#appNav [data-tab="profile"]','Profil','Hesabı, statistikanı və məşq qaydalarını buradan idarə et.']
  ],\n`);
guide=guide.replace('Menyudakı “Dəstləri kəşf et” bölməsində film və seriallar da var.','Aşağıdakı “Kəşf et” bölməsində film, serial və mahnılar da var.')
  .replace('Qiymətləndirdiyin kartlar bu gün təkrar göstərilmir.','Təkrar vaxtını qutu qaydaların müəyyən edir.');
await write(guidePath,guide);
await accountPages({read,write,replaceOnce});
assert.ok(auth.includes('vocabox-mhegdrwpqtemmsxemyql-session'));
await write(account,'import {mountAccountSettings} from "./account-settings.mjs";\n'+auth+
  '\nmountAccountSettings(Wt,window.vocaboxAccountStorage);\n');
code=await attachCatalog({root,target,read,write,code,replaceOnce});
await write(main,'import {mountReminders} from "./reminders.mjs";\n'+code+'\nmountReminders(mt);\n');

// Native Filesystem/Share chunks still reference the filename from before the
// web release was hashed. Resolve those imports to the real, single entry.
for(const chunk of [ ...new Set([...code.matchAll(/import\("\.\/(index-[\w-]+\.js)"\)/g)].map(m=>m[1])) ]){
  const path='assets/'+chunk;
  const plugin=await read(path);
  for(const match of plugin.matchAll(/import\("\.\/(web-[\w-]+\.js)"\)/g)){
    const fallback='assets/'+match[1];
    await write(fallback,(await read(fallback)).replaceAll('index-BLhpsdAO.js',entry));
  }
  await write(path,plugin.replaceAll('index-BLhpsdAO.js',entry));
}
if(services){
  for(const file of [account,main,'assets/account-settings.mjs','assets/remote-decks.mjs']){
    const source=await read(file);
    const output=adaptServices(source,services);
    assert.notEqual(source,output,'Missing staging adapter: '+file);
    await write(file,output);
  }
}
console.log('Capacitor client prepared from web-release:',entry);
