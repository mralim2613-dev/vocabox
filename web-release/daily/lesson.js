'use strict';
const $ = id => document.getElementById(id);
const pages = [...document.querySelectorAll('[data-page]')];
const today = new Date(Date.now()+4*3600_000).toISOString().slice(0,10);
const months = 'yanvar fevral mart aprel may iyun iyul avqust sentyabr oktyabr noyabr dekabr'.split(' ');
const files = ['voice','prompt','context'];
let lesson, hint = 0, index = 0, hits = 0, page = 'speak';
let busy = false, recorder, tick, take, started, microphone;
function show(name) {
  if (busy) return;
  page = name;
  for (const item of pages) {
    const active = item.dataset.page === name;
    item.setAttribute('aria-current', String(active));
    $(item.dataset.page).hidden = !active;
  }
  $('needVoice').hidden = !!take;
  $('files').hidden = !take;
  window.scrollTo(0,0);
  if (name==='review' && take) once('vb.daily.review.v1',4,6);
}
pages.forEach(item => item.onclick = () => show(item.dataset.page));
$('toQuiz').onclick = () => show('quiz');
$('toReview').onclick = () => show('review');
$('backSpeak').onclick = $('practice').onclick = () => show('speak');
$('zoom').onclick = () => $('picture').showModal();
$('closePic').onclick = () => $('picture').close();
function idea(delta) {
  const count = lesson.ideas.length;
  hint = (hint + delta + count) % count;
  $('counter').textContent = (hint+1)+' / '+count;
  [$('ask').textContent, $('stem').textContent] = lesson.ideas[hint];
}
$('prev').onclick = () => idea(-1);
$('next').onclick = () => idea(1);
function progress(done) {
  document.querySelector('progress').value = done;
  $('score').textContent = hits+' doğru';
}
function question() {
  const [label, options, key, why] = lesson.quiz[index];
  $('count').textContent = 'Sual '+(index+1)+' / 5';
  progress(index);
  $('question').textContent = label;
  $('options').replaceChildren();
  $('advance').hidden = true;
  $('reason').textContent = '';
  options.forEach((text, i) => {
    const button = document.createElement('button');
    button.textContent = text;
    button.onclick = () => {
      const right = i === key;
      if (right) hits++;
      else button.className = 'wrong';
      for (const option of $('options').children) option.disabled = true;
      $('options').children[key].className = 'right';
      progress(index+1);
      $('reason').textContent = (right ? 'Düz tapdın! ' : 'Düzgün cavab — '+options[key]+'. ')+why;
      $('advance').hidden = false;
      $('advance').textContent = index===4 ? 'Nəticəni gör' : 'Növbəti sual';
    };
    $('options').append(button);
  });
}
$('advance').onclick = () => {
  if (++index < 5) {
    question();
    $('question').focus();
    return;
  }
  $('questionBox').hidden = true;
  $('result').hidden = false;
  $('points').textContent = hits+' / 5 doğru cavab';
  $('tip').textContent = hits===5 ? 'Əla! Yeni ifadələri danışığında da işlət.' : 'İzahları xatırla və yeni ifadələrlə bir cümlə qur.';
  $('points').focus();
};
$('again').onclick = () => {
  hits = index = 0;
  $('questionBox').hidden = false;
  $('result').hidden = true;
  question();
};
function lock(value) {
  busy = value;
  for (const control of [...pages,$('toQuiz'),$('help'),$('record')]) control.disabled = value;
}
function release() {
  clearInterval(tick);
  microphone?.getTracks().forEach(track => track.stop());
  microphone = null;
}
function clearFiles() {
  for (const id of files) {
    const a = $(id);
    if (a.href) URL.revokeObjectURL(a.href);
    a.removeAttribute('href');
    a.classList.remove('used');
  }
}
function prepare(blob) {
  clearFiles();
  take = blob;
  const stamp = today+'-'+Date.now().toString().slice(-5);
  const prompt = [
    'Sən ingilis dili müəllimisən. Səs yazımı və şəkil təsvirini birlikdə təhlil et. Azərbaycan dilində qısa mini-dərs ver.',
    'Səsi dinləyə bilmirsənsə, bunu açıq de və danışığımı uydurma. Eşitdiyin bir ifadəmi sitat gətir.',
    'Təsvirə uyğunluğu qiymətləndir. Şəxsi şərhi və ehtimalları fakt səhvi sayma.',
    'Ən vacib bir-iki qrammatika səhvini düzəlt və bir qaydanı sadə nümunə ilə izah et. Tələffüzdən yalnız aydın eşitdiyin məqamı qeyd et.',
    'Fikrimi 3 təbii ingilis cümləsi ilə göstər. Mövzuya uyğun 5 yeni ifadə və Azərbaycan dilində qarşılığını ver.',
    'Sonda mənə 30 saniyəlik yeni danışıq sualı ver.'
  ].join('\n');
  const context = [lesson.title,lesson.alt,'Describe the scene and share your interpretation.',...lesson.ideas.map(pair=>pair[0])].join('\n');
  const parts = [blob,new Blob([prompt],{type:'text/plain;charset=utf-8'}),new Blob([context],{type:'text/plain;charset=utf-8'})];
  const names = ['cavab-'+stamp+'.wav','analiz-'+stamp+'.txt','sekil-tesviri-'+stamp+'.txt'];
  files.forEach((id,i)=>{
    $(id).href = URL.createObjectURL(parts[i]);
    $(id).download = names[i];
    $(id).onclick = () => $(id).classList.add('used');
  });
  $('player').src = $('voice').href;
  $('player').hidden = false;
  $('recordLabel').textContent = 'Yenidən yaz';
  $('copy').textContent = 'Cümləni kopyala';
}
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('blockquote').textContent);
    $('copy').textContent = 'Kopyalandı';
  } catch { $('copy').textContent = 'Cümləni basıb saxla və kopyala'; }
};
async function wav(blob) {
  const decoder = new OfflineAudioContext(1,1,16000);
  const decoded = await decoder.decodeAudioData(await blob.arrayBuffer());
  const samples = decoded.getChannelData(0);
  if (samples.length < 4000) throw new Error('short');
  const data = new DataView(new ArrayBuffer(44+samples.length*2));
  function label(pos,text) {
    for (let i=0;i<text.length;i++) data.setUint8(pos+i,text.charCodeAt(i));
  }
  label(0,'RIFF');
  data.setUint32(4,data.byteLength-8,true);
  label(8,'WAVEfmt ');
  data.setUint32(16,16,true);
  data.setUint16(20,1,true);
  data.setUint16(22,1,true);
  data.setUint32(24,decoded.sampleRate,true);
  data.setUint32(28,decoded.sampleRate*2,true);
  data.setUint16(32,2,true);
  data.setUint16(34,16,true);
  label(36,'data');
  data.setUint32(40,samples.length*2,true);
  samples.forEach((sample,i)=>data.setInt16(44+2*i,Math.min(1,Math.max(-1,sample))*32767,true));
  return new Blob([data],{type:'audio/wav'});
}
function stop() {
  if (recorder?.state==='recording') recorder.stop();
}
$('stop').onclick = stop;
$('record').onclick = async () => {
  $('player').pause();
  $('notice').textContent = '';
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    $('notice').textContent = 'Mikrofon üçün dərsi telefonun brauzerində aç.';
    return;
  }
  lock(true);
  try {
    microphone = await navigator.mediaDevices.getUserMedia({audio:{channelCount:1}});
    recorder = new MediaRecorder(microphone);
    const chunks = [];
    const current = recorder;
    current.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    current.onstop = async () => {
      release();
      $('stop').hidden = true;
      $('record').hidden = false;
      try {
        prepare(await wav(new Blob(chunks,{type:current.mimeType})));
      } catch { $('notice').textContent = 'Bir az daha uzun danışıb yenidən sına.'; }
      finally { lock(false); $('player').hidden = !take; }
    };
    current.start();
    started = performance.now();
    $('record').hidden = $('player').hidden = true;
    $('stop').hidden = false;
    $('timer').textContent = '00:00';
    tick = setInterval(()=>{
      const n = Math.floor((performance.now()-started)/1000);
      $('timer').textContent = '00:'+String(Math.min(n,59)).padStart(2,'0');
      if (n>=60) stop();
    },200);
  } catch {
    release();
    lock(false);
    $('notice').textContent = 'Mikrofona icazə ver və yenidən sına.';
  }
};
window.addEventListener('pagehide',e=>{
  stop();
  release();
  if (!e.persisted) clearFiles();
});
const tour = [
  ['zoom','Şəkli araşdır','Detallara bax. Şəkli böyütmək üçün ona toxun.'],
  ['ideas','Öz hekayəni qur','Oxlarla sualları dəyiş. Cümlənin əvvəlini ipucu kimi işlət və öz fikrini əlavə et.'],
  ['controls','İngiliscə danış','“Səs yaz” düyməsinə toxun, mikrofona icazə ver və 30–40 saniyə danış. “Dayandır” düyməsi ilə bitir və özünü dinlə.'],
  ['toQuiz','Özünü yoxla','Beş sualı cavablandır və hər cavabın izahını oxu. Sonra “Fərdi rəy” bölməsinə keç.'],
  ['links','Üç faylı endir','Səs yazına, dərs təlimatına və şəkil təsvirinə ayrı-ayrılıqda toxun.'],
  ['directions','Faylları söhbətə əlavə et','Süni intellekt tətbiqində yeni söhbət aç. “+” düyməsinə toxun və “Endirilənlər” qovluğundan üç faylı da seç.'],
  ['directions','Rəyini al','Üç fayl da görünəndə “Göndər” düyməsinə toxun. Aldığın düzəlişlərlə yenidən danış.']
];
const guide = $('guide');
let step, first, last;
function positionGuide(){
  const rect = document.querySelector('.spot')?.getBoundingClientRect();
  if (!rect) return;
  const height = guide.offsetHeight;
  guide.style.top = (rect.bottom+height+24 < innerHeight ? rect.bottom+12 : Math.max(6,rect.top-height-12))+'px';
}
function drawGuide(){
  document.querySelector('.spot')?.classList.remove('spot');
  const [id,title,detail] = tour[step];
  const target = $(id);
  target.classList.add('spot');
  $('stepCount').textContent = (step+1)+' / '+tour.length;
  $('guideHead').textContent = title;
  $('detail').textContent = detail;
  $('before').hidden = step===first;
  $('after').textContent = step===last ? (step===3?'Danışığa başla':'Aydındır') : 'Növbəti';
  if (!guide.open) guide.showModal();
  target.scrollIntoView({block:'center'});
  const box = target.getBoundingClientRect();
  if (box.top<guide.offsetHeight+14 && innerHeight-box.bottom<guide.offsetHeight+14) window.scrollBy(0,box.top-12);
  positionGuide();
}
function startTour(from,to){
  first = step = from;
  last = to;
  drawGuide();
}
function once(key,from,to) {
  try { if (localStorage.getItem(key)) return; localStorage.setItem(key,'1'); } catch {}
  startTour(from,to);
}
$('skip').onclick = () => guide.close();
$('after').onclick = () => {
  if (step === last) guide.close();
  else { step++;drawGuide(); }
};
$('before').onclick = () => { step--;drawGuide(); };
guide.onclose = () => {
  document.querySelector('.spot')?.classList.remove('spot');
  window.scrollTo(0,0);
};
window.addEventListener('resize',positionGuide);
window.addEventListener('scroll',positionGuide);
$('help').onclick = () => {
  if (page==='review' && take) startTour(4,6);
  else {show('speak');startTour(0,3);}
};
async function init() {
  const getJSON = async path => {
    const response = await fetch('/daily/'+path+'.json',{cache:'no-store'});
    if (!response.ok) throw Error(path);
    return response.json();
  };
  const {days,reserve} = await getJSON('calendar');
  const latest = Object.keys(days).filter(d=>d<=today).sort().pop();
  const gap = latest ? Math.round((Date.parse(today)-Date.parse(latest))/86400000) : 0;
  const key = gap ? reserve[(gap-1)%reserve.length] : days[latest] || 'train';
  lesson = await getJSON(key).catch(()=>getJSON('train'));
  $('day').textContent = 'Günün dərsi · '+Number(today.slice(-2))+' '+months[Number(today.slice(5,7))-1];
  $('title').textContent = lesson.title;
  for(const img of [$('photo'),document.querySelector('#picture img')]){
    img.src='/daily/'+lesson.photo;
    img.alt=lesson.alt;
  }
  idea(0);
  question();
  $('loading').hidden = true;
  $('lesson').hidden = false;
  $('help').disabled = false;
  show('speak');
  once('vb.daily.story.v1',0,3);
}
init().catch(()=>{ $('loading').textContent='Dərs açılmadı. Səhifəni yenilə.'; });
