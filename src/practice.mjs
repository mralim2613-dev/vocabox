import {episodeCardKey} from './episode-decks.mjs';

const filters = ['mode','direction','size','cefr','kind','wordBand','box','episodeStart'];
const isId = id => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(id);
const stamp = value => Number.isSafeInteger(value) && value > 0 ? value : 0;
const bounded = (value,min,max,fallback) =>
  Number.isInteger(value) && value>=min && value<=max ? value : fallback;

export function defaultRule(index) {
  return {days:[1,1,1,3,7][index] ?? 'month', percent:[0,0,0,40,60][index] ?? 80};
}

export function settings(raw) {
  const count = bounded(raw?.rules?.length,3,12,6);
  const rules = Array.from({length:count},(_,i)=>{
    const rule=raw?.rules?.[i], base=defaultRule(i);
    return {
      days:rule?.days==='month'?'month':bounded(rule?.days,0,3650,base.days),
      percent:bounded(rule?.percent,0,100,base.percent)
    };
  });
  const sessions={};
  for(const [id,value] of Object.entries(raw?.sessions||{}).slice(0,500)){
    if(!isId(id)||!stamp(value?.time)) continue;
    const values=Object.fromEntries(filters.filter(k=>typeof value[k]==='string' && value[k].length<50).map(k=>[k,value[k]]));
    Object.defineProperty(sessions,id,{value:{...values,time:value.time,includeFrozen:value.includeFrozen===true},enumerable:true,configurable:true,writable:true});
  }
  const hidden=Array.isArray(raw?.hidden)?raw.hidden.filter(isId).slice(0,500):[];
  return {rules,hidden,sessions,changed:stamp(raw?.changed),visibilityTime:stamp(raw?.visibilityTime)};
}

export function mergePractice(local,remote){
  const a=settings(local), b=settings(remote);
  if(b.changed>a.changed){a.rules=b.rules;a.changed=b.changed}
  if(b.visibilityTime>a.visibilityTime){a.hidden=b.hidden;a.visibilityTime=b.visibilityTime}
  for(const [id,value] of Object.entries(b.sessions)){
    if(value.time>(a.sessions[id]?.time||0)) a.sessions[id]=value;
  }
  return a;
}

export function readyOn(last,days){
  if(!last||days===0)return 0;
  const date=new Date(last);
  date.setHours(0,0,0,0);
  if(days==='month'){
    const original=date.getDate();
    date.setMonth(date.getMonth()+2,0);
    date.setDate(Math.min(original,date.getDate()));
  }else date.setDate(date.getDate()+days);
  return date.getTime();
}

export function definitionIds(cards,progress,rules){
  // The queue has already been randomized within the eligible episode.
  const groups=rules.map(()=>[]);
  for(const card of cards){
    if(card.type==='word' && card.definition?.trim() && card.language==='en')
      groups[progress(card.id).level-1].push(card.id);
  }
  return new Set(groups.flatMap((ids,i)=>ids.slice(0,Math.round(ids.length*rules[i].percent/100))));
}

export function movePlan(state,ids,target,normalize){
  const destination=state.decks.find(d=>d.id===target);
  const taken=new Set(state.items.filter(i=>i.deckId===target).map(i=>episodeCardKey(i,normalize)));
  const move=[],duplicates=[];
  for(const item of state.items){
    if(!ids.has(item.id)) continue;
    if(!destination||item.language!==destination.language||item.deckId===target)throw Error('Başqa uyğun dəst seç.');
    const key=episodeCardKey(item,normalize);
    (taken.has(key)?duplicates:move).push(item.id);
    taken.add(key);
  }
  return {move,duplicates};
}

const el=id=>document.getElementById(id);
function button(label,click,classes='small'){
  const node=document.createElement('button');
  node.type='button';node.textContent=label;node.className=classes;node.onclick=click;
  return node;
}
function choose(select,value){
  if([...select.options].some(option=>option.value===value)) select.value=value;
}
function activeDecks(state){
  return state.decks.filter(d=>d.kind!=='core'||!state.practice.hidden.includes(d.id));
}
function lastDeck(state,language){
  const sessions=state.practice.sessions;
  return activeDecks(state).filter(d=>!language||d.language===language)
    .sort((a,b)=>(sessions[b.id]?.time||0)-(sessions[a.id]?.time||0))[0];
}

export function installPractice({state,commit,render,notify,session,progress,refresh,clearImport,normalize,matchBand,matchCefr,matchBox,account}){
  const controls=filters.filter(id=>el(id));
  let lastScope, lastConfig, lastRun, lastOwner;
  let filtered=[],selected=new Set();
  const panel=document.createElement('form');
  panel.className='panel practice-settings';
  panel.innerHTML=`<div class="row between"><h2>Məşq tənzimləmələri</h2>
    <label>Qutu sayı <select id="boxCount"></select></label></div>
    <p class="small muted">Müddət son məşqdən hesablanır. 0 gün dərhal təkrar deməkdir. Faiz yalnız ingiliscə izahı olan sözlərə aiddir.</p>
    <div class="practice-rule"><strong>Qutu</strong><strong>Müddət</strong><strong>İzah %</strong></div>
    <div id="rules"></div><div class="row"><button class="primary">Yadda saxla</button>
    <button type="button" id="defaults">Standart qaydalar</button></div></form>`;
  el('tab-settings').querySelector('.topline').after(panel);
  for(let n=3;n<=12;n++)el('boxCount').add(new Option(n,n));
  const count=()=>state().practice.rules.length;
  const include=document.createElement('label');
  include.className='practice-toggle';
  include.innerHTML='<input type="checkbox" id="includeFrozen"> Dondurulmuş kartları da daxil et';
  el('poolInfo').parentElement.before(include);
  el('includeFrozen').onchange=refresh;

  function drawRules(rules){
    el('boxCount').value=rules.length;
    el('rules').replaceChildren();
    rules.forEach(({days,percent},i)=>{
      const row=document.createElement('div');
      row.className='practice-rule';
      row.innerHTML=`<b>${i+1}</b><div class="practice-period"><input type="number" aria-label="Qutu ${i+1} gün" min="0" max="3650" required value="${days==='month'?30:days}">
        <select aria-label="Qutu ${i+1} müddət"><option value="days">gün</option><option value="month">1 ay</option></select></div>
        <input type="number" min="0" max="100" required aria-label="Qutu ${i+1} izah faizi" value="${percent}">`;
      const unit=row.querySelector('select'), input=row.querySelector('input');
      if(days==='month')unit.value='month';
      unit.onchange=()=>{input.hidden=input.disabled=unit.value==='month'};
      unit.onchange();el('rules').append(row);
    });
  }
  function readRules(){
    return [...el('rules').children].map(row=>{
      const [days,percent]=row.querySelectorAll('input');
      return {days:days.disabled?'month':days.valueAsNumber,percent:percent.valueAsNumber};
    });
  }
  el('boxCount').onchange=()=>{
    const rows=readRules();
    drawRules(Array.from({length:Number(el('boxCount').value)},(_,i)=>rows[i]||defaultRule(i)));
  };
  el('defaults').onclick=()=>drawRules(settings().rules);
  panel.onsubmit=event=>{
    event.preventDefault();
    const rules=readRules();
    if(rules.length<count()&&!window.confirm('Yuxarı qutulardakı kartlar '+rules.length+' nömrəli qutuya keçəcək. Davam edilsin?'))return;
    const next=structuredClone(state());
    next.practice.rules=rules;next.practice.changed=Date.now();
    for(const p of Object.values(next.progress))p.level=Math.min(p.level,rules.length);
    if(commit(next)){render();notify('Məşq qaydaları yeniləndi.')}
  };

  function selectors(){
    const s=state();
    s.practice??=settings();
    const prefs=s.practice;
    const owner=account();
    const latest=lastDeck(s);
    const time=prefs.sessions[latest?.id]?.time||0;
    if(lastOwner!==owner||lastRun===undefined||time>lastRun){
      if(time){s.selectedDeck=latest.id;s.selectedLanguage=latest.language}
      lastScope=null;lastConfig=null;
    }
    lastOwner=owner;lastRun=time;
    const config=JSON.stringify(prefs.rules);
    if(lastConfig!==config){
      drawRules(prefs.rules);lastConfig=config;
      for(const id of ['box','listLevel']){
        const select=el(id);if(!select)continue;
        const value=select.value;
        for(const opt of [...select.options])if(/^\d+$/.test(opt.value))opt.remove();
        select.options[0].textContent=id==='box'?'Bütün aktiv qutular':'Bütün səviyyələr';
        prefs.rules.forEach((_,i)=>select.add(new Option((i+1)+' · '+label(i+1),i+1)));
        choose(select,value);
      }
    }
    const visible=activeDecks(s).filter(d=>d.language===s.selectedLanguage);
    if(!visible.some(d=>d.id===s.selectedDeck))s.selectedDeck=visible[0]?.id||'';
  }
  function restore(){
    const s=state();
    if(lastScope===s.selectedDeck)return;
    lastScope=s.selectedDeck;selected.clear();
    const values=s.practice.sessions[lastScope]||{};
    for(const id of controls){
      const select=el(id);
      select.selectedIndex=Math.max(0,[...select.options].findIndex(o=>o.defaultSelected));
      choose(select,values[id]);
    }
    el('includeFrozen').checked=!!values.includeFrozen;
  }
  function start(queue){
    const s=state(),next=structuredClone(s);
    const values=Object.fromEntries(controls.map(id=>[id,el(id).value]));
    const time=Date.now();
    next.practice.sessions[s.selectedDeck]={...values,includeFrozen:el('includeFrozen').checked,time};
    if(!commit(next))return null;
    lastRun=time;
    return definitionIds(queue,progress,next.practice.rules);
  }
  function label(level){
    if(level===count()&&level>3)return 'Mənimsənilmiş';
    return ['','Yenidən öyrən','Möhkəmləndir','Neytral','Yadda qalır','Yaxşı bilirəm'][level]||'Təkrar';
  }
  function due(item,now){
    const p=progress(item.id);
    return readyOn(p.last,state().practice.rules[p.level-1].days)<=now;
  }
  function active(item,box){
    const p=progress(item.id);
    return box!=='all'||!p.reviews||p.level<count();
  }
  function available(item,box=el('box').value){
    return active(item,box)&&(el('includeFrozen').checked||due(item,Date.now()));
  }
  function stats(cards){
    const now=Date.now();
    const open=new Set(cards.filter(i=>due(i,now)).map(i=>i.id));
    const summary=list=>list.reduce((sum,i)=>sum+Number(open.has(i.id)),0)+' / '+list.length;
    const box=el('box'),cefr=el('cefr'),kind=el('kind'),band=el('wordBand');
    const matches={
      kind:i=>kind.value==='all'||kind.value===i.type,
      box:i=>active(i,box.value)&&matchBox(i,box.value),
      cefr:i=>el('cefrField').hidden||matchCefr(i,cefr.value),
      wordBand:i=>el('wordBandField').hidden||matchBand(i,band.value)
    };
    const tests={box:(i,k)=>active(i,k)&&matchBox(i,k),cefr:matchCefr,wordBand:matchBand,kind:(i,k)=>k==='all'||i.type===k};
    for(const id of Object.keys(tests)){
      const other=Object.keys(matches).filter(k=>k!==id);
      const group=cards.filter(i=>other.every(k=>matches[k](i)));
      for(const opt of el(id).options){
        if(!opt.dataset.original){opt.value=opt.value;opt.dataset.original=opt.textContent}
        opt.textContent=opt.dataset.original+' · '+summary(group.filter(i=>tests[id](i,opt.value)));
      }
    }
    const head=el('stats').firstElementChild;
    head.querySelector('strong').textContent=summary(cards);
    head.querySelector('span').textContent='Açıq / ümumi';
    for(const btn of el('boxes').querySelectorAll('button[data-box]')){
      const level=Number(btn.dataset.box);
      const group=cards.filter(i=>progress(i.id).level===level);
      if(btn.dataset.boxCefr){
        const key=btn.dataset.boxCefr;
        btn.textContent=(key==='unknown'?'Qeyd edilməyib':key)+' · '+summary(group.filter(i=>matchCefr(i,key)));
      }else{
        btn.lastElementChild.textContent=summary(group);
        btn.setAttribute('aria-label','Qutu '+level+', açıq / ümumi '+summary(group));
      }
    }
  }

  const tools=document.createElement('div');
  tools.className='row practice-tools';
  const all=button('Hamısını seç',()=>{
    selected=selected.size===filtered.length?new Set():new Set(filtered.map(i=>i.id));
    mark();
  });
  const transfer=button('Köçür',()=>manage(state().selectedDeck,selected),'small primary');
  tools.append(all,transfer);el('vocab').before(tools);
  function mark(){
    for(const input of el('vocab').querySelectorAll('[data-pick]'))input.checked=selected.has(input.dataset.pick);
    all.textContent=filtered.length&&selected.size===filtered.length?'Seçimi sil':'Hamısını seç';
    all.disabled=!filtered.length;transfer.disabled=!selected.size;
    transfer.textContent='Köçür ('+selected.size+')';
  }
  function list(rows){
    filtered=rows;
    const eligible=new Set(rows.map(i=>i.id));
    selected=new Set([...selected].filter(id=>eligible.has(id)));
    for(const edit of el('vocab').querySelectorAll('[data-edit]')){
      const input=document.createElement('input');
      input.type='checkbox';input.dataset.pick=edit.dataset.edit;
      input.setAttribute('aria-label',edit.closest('article').querySelector('strong').textContent+' seç');
      input.onchange=()=>{if(input.checked)selected.add(input.dataset.pick);else selected.delete(input.dataset.pick);mark()};
      edit.parentElement.prepend(input);
    }
    mark();
  }
  function saveChange(next){
    if(commit(next)){
      clearImport();selected.clear();render();return true;
    }
    return false;
  }
  function decks(){
    const s=state();
    for(const open of el('deckGrid').querySelectorAll('[data-open-deck]')){
      const deck=s.decks.find(d=>d.id===open.dataset.openDeck);
      const row=open.parentElement,article=open.closest('article');
      const hidden=deck.kind==='core'&&s.practice.hidden.includes(deck.id);
      row.querySelector('[data-delete-deck]')?.remove();
      const items=s.items.filter(i=>i.deckId===deck.id);
      const now=Date.now();
      article.querySelector('p').textContent=items.filter(i=>due(i,now)).length+' / '+items.length+' açıq · '+items.filter(i=>progress(i.id).level===count()&&progress(i.id).reviews).length+' mənimsənilmiş';
      const menu=document.createElement('details'),title=document.createElement('summary');
      title.textContent='⋮';title.setAttribute('aria-label',deck.name+' menyusu');menu.append(title);
      menu.className='practice-menu';
      if(hidden)row.replaceChildren();
      else{
        menu.append(row.querySelector('[data-rename]'));
        if(items.length)menu.append(button('Sözləri köçür',()=>manage(deck.id,new Set(items.map(i=>i.id)))));
      }
      if(deck.kind==='core'){
        const toggle=button(hidden?'Bərpa et':'Gizlət',()=>{
          const next=structuredClone(state());
          next.practice.hidden=hidden?next.practice.hidden.filter(id=>id!==deck.id):[...next.practice.hidden,deck.id];
          next.practice.visibilityTime=Date.now();
          saveChange(next);
        });
        if(hidden){article.querySelector('.pill').textContent='Gizli dəst';row.append(toggle);continue}
        menu.append(toggle);
      }else menu.append(button('Dəsti sil',()=>manage(deck.id,new Set(items.map(i=>i.id)),true),'small danger'));
      row.append(menu);
    }
  }
  function manage(source,ids,remove=false){
    if(session())return;
    const base=state(),deck=base.decks.find(d=>d.id===source);
    if(!deck||remove&&deck.kind==='core')return;
    const dialog=document.createElement('dialog');
    dialog.className='move-dialog';
    dialog.innerHTML='<h2></h2><p></p><select aria-label="Hədəf dəst"></select><div class="note" hidden></div><div class="row"></div>';
    const target=dialog.querySelector('select'),actions=dialog.querySelector('.row'),notice=dialog.querySelector('.note');
    dialog.querySelector('h2').textContent=remove?'Dəst silinsin?':'Kartları köçür';
    dialog.querySelector('p').textContent=deck.name+' · '+ids.size+' kart';
    for(const d of activeDecks(base))if(d.language===deck.language&&d.id!==source)target.add(new Option(d.name,d.id));
    const move=button(remove?'Köçür və sil':'Köçür',()=>apply(false),'primary');
    function update(){
      notice.hidden=true;move.disabled=false;
      if(!target.length||!ids.size){
        target.hidden=move.hidden=true;
        if(ids.size){notice.hidden=false;notice.textContent='Əvvəl bu dildə başqa dəst yarat.'}
        return;
      }
      const {duplicates,move:possible}=movePlan(base,ids,target.value,normalize);
      if(duplicates.length){
        notice.hidden=false;
        notice.textContent=duplicates.length+' kart hədəfdə var. Təkrarlar ilkin dəstdə qalacaq.';
        move.textContent='Yalnız fərqli kartları köçür ('+possible.length+')';
        move.disabled=!possible.length;
      }else move.textContent=remove?'Köçür və sil':'Köçür';
    }
    function apply(destroy){
      if(base!==state()||session()){dialog.close();return notify('Məlumat dəyişdi. Yenidən seç.')}
      if(destroy&&!window.confirm('“'+deck.name+'” dəsti, '+ids.size+' kart və onların məşq tarixçəsi silinsin?'))return;
      const next=structuredClone(base);
      const moving=new Set(destroy?[]:movePlan(base,ids,target.value,normalize).move);
      for(const item of next.items)if(moving.has(item.id))item.deckId=target.value;
      if(destroy){
        next.items=next.items.filter(i=>!ids.has(i.id));
        for(const id of ids){
          delete next.progress[id];
          if(next.savedCards)delete next.savedCards[id];
        }
      }
      if(remove&&(destroy||moving.size===ids.size)){
        next.decks=next.decks.filter(d=>d.id!==source);
        delete next.practice.sessions[source];
        if(next.selectedDeck===source)next.selectedDeck=destroy?lastDeck(next,deck.language)?.id||'':target.value;
      }
      if(saveChange(next)){dialog.close();notify(destroy?'Dəst silindi.':moving.size+' kart köçürüldü.')}
    }
    target.onchange=update;
    actions.append(move);
    if(remove)actions.append(button('Kartlarla birlikdə sil',()=>apply(true),'danger'));
    actions.append(button('Ləğv et',()=>dialog.close()));
    dialog.onclose=()=>dialog.remove();
    document.body.append(dialog);update();dialog.showModal();
  }
  function tick(){if(!session()&&!document.hidden){refresh();decksRefresh()}}
  function decksRefresh(){if(!el('tab-decks').hidden&&!document.querySelector('dialog[open],.practice-menu[open]'))render()}
  document.addEventListener('visibilitychange',tick);
  setInterval(tick,60000);
  return {start,selectors,restore,stats,decks,list,count,label,available,visible:()=>activeDecks(state()),resetScope:()=>{lastScope=null},reset:()=>{lastScope=lastRun=undefined}};
}
