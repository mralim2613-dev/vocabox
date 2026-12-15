import {clientStore,flushClient} from './sqlite-store.mjs';

const sessionKey='vocabox-mhegdrwpqtemmsxemyql-session';
const endpoint='https://vocaboxmd.vercel.app/api/delete-account';

export async function mountAccountSettings(auth,cloud){
  // The numbered web login used to install these handlers. Mobile skips it.
  const guest=document.querySelector('#vocaboxAccount [data-guest]');
  for(const [kind,label] of [['Privacy','Məxfilik siyasəti'],['Terms','İstifadə şərtləri']]){
    const dialog=document.getElementById(kind.toLowerCase()+'Dialog');
    const open=()=>{if(!dialog.open)dialog.showModal()};
    for(const key of ['open'+kind+'Btn','footer'+kind]){
      const button=document.getElementById(key);
      if(button)button.onclick=open;
    }
    for(const button of dialog.querySelectorAll('[data-close]'))button.onclick=()=>dialog.close();
    if(guest){
      const link=document.createElement('button');
      link.type='button';
      link.className='quiet small';
      link.textContent=label;
      link.onclick=open;
      guest.append(link);
    }
  }
  const id=await cloud.ready;
  if(!id)return;
  const panel=document.createElement('div');
  panel.className='panel account-removal';
  panel.innerHTML=`<h2>Hesabın silinməsi</h2>
    <p class="small muted">Kartlarını saxlamaq istəyirsənsə, əvvəlcə ehtiyat nüsxə endir.</p>
    <button type="button" class="danger" id="removeMyAccount">Hesabı və məlumatları sil</button>`;
  document.querySelector('#tab-settings').append(panel);
  const dialog=document.createElement('dialog');
  dialog.id='confirmRemoval';
  dialog.setAttribute('aria-labelledby','removalTitle');
  dialog.innerHTML=`<form>
    <h2 id="removalTitle">Hesab silinsin?</h2>
    <p>Hesabın, buluddakı fərdi dəstlərin, kartların, məşq nəticələrin və bu telefondakı hesab məlumatların silinəcək. Bunu geri qaytarmaq mümkün deyil.</p>
    <p class="small muted">Digər cihazlardakı oflayn nüsxələr və endirilmiş fayllar qalacaq.</p>
    <label for="removalInput">Təsdiq üçün <b>SİL</b> yaz</label>
    <input id="removalInput" autocomplete="off" maxlength="3" required>
    <p role="alert"></p><div class="row">
    <button type="button">İmtina et</button>
    <button class="danger" disabled type="submit">Birdəfəlik sil</button>
    </div></form>`;
  document.body.append(dialog);
  const input=dialog.querySelector('input'),message=dialog.querySelector('[role=alert]');
  const [back,submit]=dialog.querySelectorAll('button');
  let busy=false,deleted=false;
  const valid=()=>['SİL','SIL'].includes(input.value.toLocaleUpperCase('az'));
  panel.querySelector('button').onclick=()=>{
    input.value='';submit.disabled=true;message.textContent='';dialog.showModal();
  };
  dialog.oncancel=e=>{if(busy||deleted)e.preventDefault()};
  back.onclick=()=>dialog.close();
  input.oninput=()=>{submit.disabled=!valid()};
  dialog.querySelector('form').onsubmit=async event=>{
    event.preventDefault();
    if(busy||!valid())return;
    busy=back.disabled=submit.disabled=input.disabled=true;
    message.textContent='Silinmə yoxlanılır…';
    try{
      if(!deleted){
        if(!navigator.onLine)throw Error();
        await flushClient();
        const {data:{session}}=await auth.getSession();
        if(session?.user?.id!==id||!session.access_token)throw Error();
        const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
        try{
          const result=await fetch(endpoint,{method:'POST',credentials:'omit',redirect:'error',
            signal:controller.signal,headers:{Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},
            body:JSON.stringify({confirm:'DELETE_SELF'})});
          if(!result.ok)throw Error();
          const receipt=await result.json();
          if(receipt.ok!==true||receipt.id!==id)throw Error();
        }finally{clearTimeout(timer)}
        deleted=true;
        cloud.stop();
      }
      await clientStore().eraseAccount(id);
      for(const key of Object.keys(localStorage)){
        if(key.startsWith('vocabox.guide.'+id+'.'))localStorage.removeItem(key);
      }
      const stored=JSON.parse(localStorage.getItem(sessionKey)||'null');
      if(stored?.user?.id===id){
        for(const suffix of ['','-code-verifier','-user'])localStorage.removeItem(sessionKey+suffix);
      }
      message.textContent='Hesab silindi.';
      location.reload();
    }catch{
      busy=submit.disabled=false;
      if(deleted){
        message.textContent='Bulud hesabı silindi. Telefonda təmizləməni yenidən sına.';
        submit.textContent='Yenidən sına';
      }else{
        back.disabled=input.disabled=false;
        message.textContent=navigator.onLine?'Silinmə təsdiqlənmədi. Bağlantını və hesabını yoxla.':'Hesabı silmək üçün internetə qoşul.';
      }
    }
  };
}
