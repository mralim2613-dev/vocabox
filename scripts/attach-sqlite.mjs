// Adapt the packaged client only. Leave the hosted PWA and Supabase auth storage intact.
export async function attachSQLite({read,write,source,replaceOnce,auth,code}){
  const storageImport='import {clientStore,flushClient,openClient,reloadClient,resetClient} from "./sqlite-store.mjs";\n';
  await write('assets/sqlite-store.mjs',await source('src/mobile/sqlite-store.mjs'));

  await write('assets/merge-study.mjs',(await source('src/mobile/merge-study.mjs')).replace('../practice.mjs','./practice.mjs'));
  await write('assets/mobile-cloud.mjs',await source('src/mobile/mobile-cloud.mjs'));
  auth='import {connectAccountStorage} from "./mobile-cloud.mjs";\n'+
    replaceOnce(auth,'window.vocaboxAccountStorage=cn(pn,Wt)','window.vocaboxAccountStorage=connectAccountStorage(pn,Wt)');
  const guide=await read('assets/guide.js');
  await write('assets/guide.js',storageImport+replaceOnce(guide,
    "localStorage.getItem('vocabox.sales.v1.auth.'","clientStore().getItem('vocabox.sales.v1.auth.'"));

  const hook='accountId=await accountStorage?.ready;';
  code=replaceOnce(code,'if(accountId){R=await accountStorage.load(accountId,R);if(R)try{const raw=JSON.stringify(R);localStorage.setItem(a,raw);accountStorage.markLoaded(raw)}catch{}}','');
  code=replaceOnce(code,'accountId?(R&&accountStorage.save(accountId,JSON.stringify(R))):await ss()',`
    accountId ? !D && accountStorage.mount({
      idle:()=>!O&&!D&&!document.querySelector('dialog[open],.practice-menu[open]')&&
        !document.activeElement?.matches('input,textarea,[contenteditable=true]'),
      download:(side,snapshot)=>Ct('vocabox-'+side+'.json',JSON.stringify(nr(snapshot))),
      async prepare(local,remote,base,dirty){
        const langs=new Set([...(remote.loadedLanguages||wr),...(base?.loadedLanguages||[])]);
        for(const lang of langs){
          if(!Object.hasOwn(r,lang))throw Error('Unknown catalog');
          if(!P.has(lang))await At(lang);
        }
        return prepareSnapshot({expand:nr,encode:Ur,apply:(next,raw)=>{
          S=next;$=raw;M=1;practice.reset();ie();
          if(!u("tab-discover").hidden)renderDiscover();
        }},local,remote,base,dirty);
      }
    }) : await ss()`);
  code='import {prepareSnapshot} from "./mobile-cloud.mjs";\n'+storageImport+replaceOnce(code,hook,hook+`
    let storageReady=false;
    const localStorage=await openClient(mt,accountId,()=>{
      if(!storageReady)return;
      D=true;q=false;Le();
      const warning=u("storageWarning");
      warning.prepend("SQLite yazısı alınmadı. Yeniləmədən əvvəl yaddaşı endir. ");
      u("storageStatus").textContent="Saxlanılmadı";
    });`);
  // Initial cloud restore happens before the UI variables are initialized.
  // Abort boot on failure. Once mounted, keep the user's unsaved export available.
  code=replaceOnce(code,'const P=new Set(R?', 'await flushClient();const P=new Set(R?');
  code=replaceOnce(code,'Nr=!1;function rt(', 'Nr=!1;storageReady=true;function rt(');
  code=replaceOnce(code,'q?"Bu cihazda saxlanır"', 'q?(localStorage.saving?"Saxlanılır…":"Bu cihazda saxlanır")');
  code=replaceOnce(code,'for(const z of Object.keys(localStorage))(z.startsWith(t)||z===s||z.startsWith("vocabox.session."))&&localStorage.removeItem(z);',
    'try{accountStorage?.stop?.();await resetClient()}catch{B("Yaddaş sıfırlanmadı.");return}');
  return {auth,code};
}
