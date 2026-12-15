// Adapt the packaged client only. Leave the hosted PWA and Supabase auth storage intact.
export async function attachSQLite({read,write,source,replaceOnce,auth,code}){
  const storageImport='import {clientStore,flushClient,openClient,reloadClient,resetClient} from "./sqlite-store.mjs";\n';
  await write('assets/sqlite-store.mjs',await source('src/mobile/sqlite-store.mjs'));

  // Use the readable cloud module for mobile. Keep revision and pending flags in
  // the same storage as the snapshot. Wait for disk before sending a cloud update.
  let cloud=await source('web-release-source/account-storage.js');
  cloud=cloud.replaceAll('localStorage.', 'clientStore().').replaceAll('location.reload()', 'void reloadClient()');
  cloud=replaceOnce(cloud,'const snapshot = JSON.parse(change.serialized);',
    'await flushClient(); if (id !== generation) return; const snapshot = JSON.parse(change.serialized);');
  await write('assets/mobile-cloud.mjs',storageImport+cloud);
  auth='import {connectAccountStorage} from "./mobile-cloud.mjs";\n'+
    replaceOnce(auth,'window.vocaboxAccountStorage=cn(pn,Wt)','window.vocaboxAccountStorage=connectAccountStorage(pn,Wt)');
  const guide=await read('assets/guide.js');
  await write('assets/guide.js',storageImport+replaceOnce(guide,
    "localStorage.getItem('vocabox.sales.v1.auth.'","clientStore().getItem('vocabox.sales.v1.auth.'"));

  const hook='accountId=await accountStorage?.ready;';
  code=storageImport+replaceOnce(code,hook,hook+`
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
    'try{await resetClient()}catch{B("Yaddaş sıfırlanmadı.");return}');
  return {auth,code};
}
