// Loaded as a deferred script before account bootstrap. Keep the shared controller
// responsible for all navigation, creation, grading and data validation.
(()=>{
  const $=selector=>document.querySelector(selector);
  const paths={
    study:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
    discover:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M16 8l-2 6-6 2 2-6Z',
    plus:'M12 5v14M5 12h14',
    decks:'m3 15 9 5 9-5M3 11l9 5 9-5M3 7l9-5 9 5-9 5Z',
    profile:'M16 7.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0',
    saved:'M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4Z',
    library:'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3ZM12 6v15',
    import:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    settings:'M4 7h7m4 0h5M4 17h3m4 0h9M15 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    card:'M3 4h18v16H3ZM8 12h8m-4-4v8',
    next:'m9 6 6 6-6 6',back:'M20 12H4m7-7-7 7 7 7',
    close:'M6 6l12 12M18 6 6 18',
    mail:'M3 5h18v14H3ZM3 6l9 7 9-7'
  };
  const icon=name=>'<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  const tabs=[['study','Ana səhifə'],['discover','Kəşf et'],['plus','Əlavə et'],['decks','Dəstlərim'],['profile','Profil']];
  const nav=document.createElement('nav');
  nav.id='appNav';nav.setAttribute('aria-label','Əsas menyu');
  nav.innerHTML=tabs.map(([id,title])=>'<button '+(id==='plus'?'id="quickAdd" aria-haspopup="dialog"':'data-tab="'+id+'"')+'><span>'+icon(id)+'</span>'+title+'</button>').join('');
  document.body.append(nav);
  const row=(id,text,action='data-tab')=>'<button class="appRow" '+action+'="'+id+'"><span>'+icon(id)+'</span>'+text+icon('next')+'</button>';
  const actions=document.createElement('dialog');
  actions.id='addSheet';actions.setAttribute('aria-labelledby','addTitle');
  actions.innerHTML='<div class="row between"><h2 id="addTitle">Əlavə et</h2><button aria-label="Bağla">'+icon('close')+'</button></div>'+
    row('card','Yeni kart','data-create')+row('decks','Yeni dəst','data-create')+row('import','Mətndən sözlər əlavə et');
  document.body.append(actions);
  $('#quickAdd').onclick=()=>actions.showModal();
  actions.onclick=event=>{
    const button=event.target.closest('button');
    if(!button && event.target!==actions)return;
    actions.close();
    if(button?.dataset.create){
      const card=button.dataset.create==='card';
      go(card?'library':'decks');
      $(card?'#addCard':'#newDeck').click();
    }
  };
  const profile=document.createElement('section');
  profile.id='tab-profile';profile.hidden=true;
  profile.innerHTML='<div class="topline"><h1>Profil</h1></div>'+
    '<div class="profileHead"><span>'+icon('profile')+'</span><div><strong id="profileName"></strong><small id="profileLang"></small></div></div>'+
    '<div class="profileData"><h2></h2><div></div></div>'+
    '<div class="profileLinks">'+row('library','Sözlərim')+row('saved','Yadda saxlananlar')+row('import','Mətn → lüğət')+row('settings','Ayarlar və sinxronizasiya')+
    '<a class="appRow" href="mailto:musabayramov@zehniapp.com"><span>'+icon('mail')+'</span>Dəstək'+icon('next')+'</a></div>';
  $('main').append(profile);
  $('.profileHead').append($('#accountButton'));
  $('.header-actions').insertAdjacentHTML('beforeend','<button class="appIcon" aria-label="Yadda saxlananlar" data-tab="saved">'+icon('saved')+'</button>');
  $('#tab-decks .topline').insertAdjacentHTML('afterend','<div class="appLinks">'+row('library','Sözlərim')+row('saved','Yadda saxlananlar')+'</div>');
  const go=id=>(nav.querySelector('[data-tab="'+id+'"]')||$('header nav [data-tab="'+id+'"]')).click();
  const back=document.createElement('button');
  back.className='appIcon';back.id='pageBack';back.setAttribute('aria-label','Geri');back.innerHTML=icon('back');
  $('.brand').before(back);
  const art='<svg aria-hidden="true" class="deckArt" viewBox="0 0 128 96"><circle cx="70" cy="54" r="47" fill="#ffffff" opacity=".055"/><g stroke="#194538" stroke-width="2.4"><rect x="24" y="21" rx="8" width="56" height="66" transform="rotate(-19 52 54)" fill="#82ba9c"/><rect x="37" y="14" rx="8" width="56" height="66" transform="rotate(-6 65 47)" fill="#d5ed9a"/><g transform="rotate(13 79 49)"><rect x="51" y="16" width="56" height="66" rx="8" fill="#fbfaf2"/><path d="m66 43 9 9 17-20" stroke-width="5" stroke="#227454" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M67 64h24" stroke-width="3" stroke-linecap="round" opacity=".3"/></g></g><path d="m17 6 3 8 8 3-8 3-3 8-3-8-8-3 8-3zm95 53 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#d6f293"/></svg>';
  $('#stats').insertAdjacentHTML('beforebegin','<div id="overview">'+art+'</div>');
  $('#overview').append($('#stats'));
  // Native pickers retain the full counts. Shorten the closed control on small screens.
  for(const id of ['kind','cefr','wordBand']){
    const select=$('#'+id);
    const short=document.createElement('span');
    short.className='shortValue';short.setAttribute('aria-hidden','true');
    select.after(short);
    function syncLabel(){
      const opt=select.selectedOptions[0];
      const label=opt?.dataset.original||opt?.textContent||'';
      short.textContent=id==='kind'&&select.value==='all'?'Hamısı':label;
    }
    new MutationObserver(syncLabel).observe(select,{childList:true,subtree:true,characterData:true});
    select.addEventListener('change',syncLabel);
    syncLabel();
  }
  $('.discover-intro').textContent='Film, serial və mahnılardan seçdiyin sözləri öz dəstlərinə əlavə et.';
  function summary(){
    const name=$('[data-member-email]')?.textContent.trim();
    $('#profileName').textContent=name||'Qonaq';
    $('#profileLang').textContent=$('#activeLanguage').textContent;
    $('.profileData h2').textContent=$('#deck').selectedOptions[0]?.textContent||'Məşq statistikası';
    const data=$('.profileData > div');
    data.replaceChildren(...[...$('#stats').children].map(stat=>stat.cloneNode(true)));
  }
  const observe=new MutationObserver(summary);
  for(const n of [$('#stats'),$('#deck'),$('#accountButton')])observe.observe(n,{subtree:true,childList:true,characterData:true});
  let current='',previous='study';
  const parent={settings:'profile',saved:'profile',library:'decks',import:'profile'};
  function navigate(){
    const id=$('main>section:not([hidden])')?.id.slice(4);
    if(!id||current===id)return;
    previous=current&&!parent[current]?current:parent[id]||'study';
    current=id;
    document.body.dataset.page=id;
    back.hidden=!parent[id];
    for(const button of nav.querySelectorAll('[data-tab]')){
      const selected=button.dataset.tab===(parent[id]?previous:id);
      if(selected)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    }
    if(id==='profile')summary();
    window.scrollTo(0,0);
  }
  back.onclick=()=>go(previous);
  const routes=new MutationObserver(navigate);
  for(const section of document.querySelectorAll('main>section'))routes.observe(section,{attributes:true,attributeFilter:['hidden']});
  navigate();
  new MutationObserver(()=>{
    if(!$('#session').hidden||!$('#result').hidden||!$('#setup').hidden)window.scrollTo(0,0);
  }).observe($('#session'),{attributes:true,attributeFilter:['hidden']});
  nav.addEventListener('click',e=>{if(e.target.closest('[aria-current]'))window.scrollTo(0,0)});
  const viewport=window.visualViewport;
  function keyboard(){
    const editing=document.activeElement?.matches('input:not([type=checkbox]),textarea');
    const raised=editing && viewport && window.innerHeight-viewport.height>120;
    document.body.classList.toggle('keyboard-open',Boolean(raised));
    if(raised)document.activeElement.scrollIntoView({block:'nearest'});
  }
  viewport?.addEventListener('resize',keyboard);
  document.addEventListener('focusout',()=>requestAnimationFrame(keyboard));
  window.addEventListener('DOMContentLoaded',()=>{
    const cap=window.Capacitor;
    if(cap?.getPlatform?.()!=='android'||!cap.isPluginAvailable('App'))return;
    const app=cap.registerPlugin('App');
    app.addListener('backButton',()=>{
      const dialog=$('dialog[open]');
      if(dialog){dialog.requestClose?dialog.requestClose():dialog.close();return}
      if(!$('#session').hidden){if(confirm('Məşqi bitirək?'))$('#endSession').click();return}
      if(parent[current])back.click();
      else if(current!=='study')go('study');
      else if(!$('#result').hidden)$('#again')?.click();
      else app.minimizeApp();
    });
  });
})();
