import {driver} from './driver.js.mjs';

const $ = selector => document.querySelector(selector);
const visible = selector => !!$(selector)?.getClientRects().length;
const menus = [
  ['library','Sözlər','Kart əlavə et, söz axtar və ya tərcüməni düzəlt.'],
  ['decks','Dəstlərim','Mövzulara görə öz söz dəstlərini yarat.'],
  ['discover','Dəstləri kəşf et','Film və seriallardan hazır dəst seçib öz siyahına əlavə et.'],
  ['saved','Yadda saxlananlar','Məşqdə işarələdiyin kartları burada tap.'],
  ['import','Mətn → lüğət','Oxuduğun mətndən yeni kartlar hazırla.'],
  ['settings','Ayarlar','Ehtiyat nüsxə endir və istədiyin vaxt təlimi yenidən aç.']
];
const tours = {
  home: () => [
    ['#languagePicker','Dilini seç','Bayrağa toxunaraq öyrəndiyin dili dəyişə bilərsən.'],
    ['#deck','Söz dəstini seç','Burada seçdiyin dəstlə məşq edəcəksən. Menyudakı “Dəstləri kəşf et” bölməsində film və seriallar da var.'],
    ['#mode','Necə məşq edək?','Fləşkartı çevir, cavabı yaz və ya variant seç. Aşağıdakı filtrlərlə dil və yaddaş səviyyəsini, sözləri və ya ifadələri seçə bilərsən.'],
    ['#start','İlk məşqə hazırsan?', 'Kart sayını seç və “Məşqə başla” düyməsinə toxun. İstədiyin vaxt “Bitir” ilə nəticəni görə bilərsən.']
  ],
  practice: () => [
    ['#card .term','Qarşılığını xatırla','Kartın ön tərəfi avtomatik seçilir. Söz, tərcümə və ya yuxarı səviyyələrdə izah görə bilərsən.'],
    ['#typed','Cavabını yaz','Qarşılığı yaz, sonra düzgün cavabla müqayisə et.'],
    ['.choices','Bir variant seç','Cavaba toxunduqda sistem onu qiymətləndirəcək. Düz cavab kartı bir qutu irəli, səhv cavab bir qutu geri aparır.'],
    ['#reveal','Cavabı yoxla','“Cavabı göstər” düyməsinə toxun. Sonra öz cavabını qiymətləndir.']
  ],
  grade: () => [['#cardActions','Necə alındı?','Xatırladınsa “Düz bildim” seç. Kart bir qutu irəliləyəcək. “Səhv bildim” seçsən, bir qutu geri qayıdacaq.']],
  result: () => [
    ['#result','Məşqin nəticəsi','Burada neçə kartı düzgün xatırladığını görürsən. Qiymətləndirdiyin kartlar bu gün təkrar göstərilmir.'],
    ['#boxes','Yaddaş qutuları','Yeni kart 3-cü qutudan başlayır. Qutuların sayını və təkrar müddətlərini dəyişə bilərsən. Mənimsədiyin kartları ayrıca məşq edə bilərsən.']
  ],
  menu: () => menus.map(([id,title,body])=>['header [data-tab="'+id+'"]',title,body]),
  import: () => [
    ['#copyPrompt','Təlimatı kopyala','Təlimatı və seçdiyin mətni istifadə etdiyin süni intellekt xidmətinə göndər.'],
    ['#importTarget','Dəsti seç','Kartları mövcud dəstə əlavə et və ya yeni dəst yarat.'],
    ['#importText','Cavabı yerləşdir','Aldığın JSON mətnini bura yapışdır və ya faylı seç.'],
    ['#preview','Kartları yoxla','Önbaxışda sözləri nəzərdən keçir. Hər şey qaydasındadırsa, “Dəstə əlavə et” düyməsinə toxun.']
  ],
  discover: () => [['#discoverChips','Hazır dəstlər','Kateqoriyanı seç, sonra istədiyin dəstin üzərində “Əlavə et” düyməsinə toxun.']]
};

export async function startGuides(client,id) {
  const table = () => client.from('vocabox_guides');
  const key = name => 'vocabox.guide.'+id+'.v1.'+name;
  const seen = new Set();
  let busy=false, active, current, manual, menuTip;
  const pending=new Set();
  const help=document.createElement('details');
  help.id='vb-help';
  help.className='panel';
  help.innerHTML='<summary>İstifadə təlimatı</summary><p>Məşqə qayıtmaq və ya bir bölməni yenidən tanımaq üçün seç.</p>';
  $('#tab-settings .topline').after(help);
  const tasks=document.createElement('p');
  tasks.setAttribute('aria-live','polite');
  help.append(tasks);
  help.addEventListener('toggle',()=>{
    if(!help.open)return;
    // Read only on demand. The saved snapshot already follows the account.
    let saved;
    try {saved=JSON.parse(localStorage.getItem('vocabox.sales.v1.auth.'+id))}catch{return}
    const done=[
      Object.values(saved?.progress||{}).some(p=>p.reviews>0),
      Object.values(saved?.savedCards||{}).some(t=>t>0),
      saved?.decks?.some(d=>d.kind==='custom')
    ];
    tasks.replaceChildren();
    ['Bir kartı qiymətləndir','Kartı yadda saxla','Dəst yarat və ya əlavə et'].forEach((label,i)=>{
      const line=document.createElement('span');
      line.textContent=(done[i]?'✓ ':'○ ')+label;
      tasks.append(line,document.createElement('br'));
    });
  });
  const nav = tab => $('header [data-tab="'+tab+'"]').click();
  for (const [name,title,tab] of [['home','Əsas təlim','study'],['menu','Menyu'],['discover','Hazır dəstlər','discover'],['import','Mətn → lüğət','import']]) {
    const button=document.createElement('button');
    button.className='small';
    button.textContent=title;
    button.onclick=()=>{
      if(busy)return;
      manual=name;
      if(tab)nav(tab);
      if(name==='home' && visible('#again'))$('#again').click();
      if(name==='menu' && visible('#mobileNavButton'))$('#mobileNavButton').click();
      schedule();
    };
    help.append(button);
  }
  const mobile=$('#mobileNavigation');
  const hint=()=> {
    $('#mobileNavButton').classList.toggle('vb-hint',!seen.has('menu'));
    document.querySelectorAll('[data-tab="discover"]').forEach(b=>b.classList.toggle('vb-hint',!seen.has('discover')));
  };
  function finish(){
    if(current){pending.delete(current);localStorage.removeItem(key(current));}
    current=null;
    active=null;
    menuTip?.remove();
    menuTip=null;
    mobile.querySelector('.vb-mark')?.classList.remove('vb-mark');
    hint();
  }
  // A modal dialog is above the document overlay, so render its tips inside it.
  function showMenu(index){
    menuTip=document.createElement('div');
    menuTip.className='vb-tip';
    menuTip.setAttribute('aria-live','polite');
    mobile.append(menuTip);
    function draw(i){
      const [tab,title,body]=menus[i];
      localStorage.setItem(key('menu'),String(i));
      mobile.querySelector('.vb-mark')?.classList.remove('vb-mark');
      const target=mobile.querySelector('[data-tab="'+tab+'"]');
      target.classList.add('vb-mark');
      menuTip.innerHTML='<strong>'+(i+1)+' / '+menus.length+' · '+title+'</strong><p>'+body+'</p><div><button>Keç</button><button>Geri</button><button>'+(i===menus.length-1?'Bitir':'Növbəti')+'</button></div>';
      const [skip,prev,next]=menuTip.querySelectorAll('button');
      skip.onclick=finish;
      prev.disabled=!i;
      prev.onclick=()=>draw(i-1);
      next.onclick=()=>i===menus.length-1?finish():draw(i+1);
      target.after(menuTip);
      menuTip.scrollIntoView({block:'nearest'});
    }
    draw(index);
  }
  function show(name){
    current=name;
    const resume=Number(localStorage.getItem(key(name)))||0;
    if(name==='menu' && mobile.open)return showMenu(Math.min(resume,menus.length-1));
    const steps=tours[name]().filter(([selector])=>visible(selector)).map(([element,title,description])=>({element,popover:{title,description}}));
    if(!steps.length)return finish();
    active=driver({
      steps, popoverClass:'vb-guide', showProgress:true, progressText:'{{current}} / {{total}}',
      nextBtnText:'Növbəti',prevBtnText:'Geri',doneBtnText:'Bitir',
      overlayColor:'#092b22',overlayOpacity:.72,stageRadius:13,stagePadding:5,
      animate:false,disableActiveInteraction:false,
      onPopoverRender(pop,{state}){
        pop.closeButton.textContent='Keç';
        pop.closeButton.setAttribute('aria-label','Təlimi keç');
        localStorage.setItem(key(name),String(state.activeIndex));
      },
      onDestroyed:finish
    });
    active.drive(Math.max(0,Math.min(resume,steps.length-1)));
  }
  function context(){
    if(!$('#bootStatus').hidden || document.hidden)return;
    if(mobile.open)return 'menu';
    if($('dialog[open]'))return;
    if(visible('#tab-import'))return 'import';
    if(visible('#tab-discover'))return 'discover';
    if(visible('#session'))return visible('#right')?'grade':visible('#nextCard')?null:'practice';
    if(visible('#result'))return 'result';
    if(visible('#setup'))return 'home';
  }
  async function check(){
    if(busy)return;
    const name=manual||context();
    if(current){
      if(document.hidden||current===name||current==='menu'&&!mobile.open&&active)return;
      active?active.destroy():finish();
    }
    if(!name)return;
    const replay=manual===name;
    manual=null;
    if(seen.has(name)&&!replay&&!pending.has(name))return;
    busy=true;
    try{
      if(!seen.has(name)){
        // Only the first device to insert this row starts the automatic tour.
        const {data,error}=await table().upsert({user_id:id,guide:'v1.'+name},{onConflict:'user_id,guide',ignoreDuplicates:true}).select('guide');
        if(error)return;
        seen.add(name);
        hint();
        if(!replay&&!data.length)return;
        if(!replay&&context()!==name){pending.add(name);return}
      }
      show(name);
    }finally{busy=false;if(context()!==name&&!current)schedule()}
  }
  let timer;
  function schedule(){clearTimeout(timer);timer=setTimeout(check,80)}
  const changes=new MutationObserver(schedule);
  for(const el of [$('#bootStatus'),mobile,...document.querySelectorAll('main>section'),$('#session'),$('#setup'),$('#result')])
    changes.observe(el,{attributes:true,attributeFilter:['hidden','open']});
  changes.observe($('#cardActions'),{childList:true});
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('online',schedule);
  window.matchMedia('(max-width: 680px)').addEventListener('change',()=>{
    if(current==='menu')active?active.destroy():finish();
  });
  document.addEventListener('keydown',e=>{
    if(active && [' ','1','2','3','4'].includes(e.key)&&!e.target.matches('input,textarea,button'))e.stopImmediatePropagation();
  },true);
  document.addEventListener('click',e=>{
    if(menuTip && e.target.closest('[data-tab]'))finish();
    if(active && e.target.closest('[data-tab],#start,#reveal,[data-choice],#right,#wrong,#again,#endSession,#languagePicker'))active.destroy();
    if(e.isTrusted && !visible('#mobileNavButton') && e.target.closest('header nav') && !seen.has('menu') && !current && !visible('#session') && !['import','discover'].includes(context()))manual='menu';
    schedule();
  });
  const {data}=await table().select('guide').eq('user_id',id);
  for(const row of data||[])if(row.guide.startsWith('v1.'))seen.add(row.guide.slice(3));
  hint();
  schedule();
}
