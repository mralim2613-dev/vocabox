import {episodeOrder,episodeCardKey} from './episode-decks.mjs';

// Ready-made decks shown in "Dəstləri kəşf et". Cards live in
// catalog/films/<file> and reach a user's decks only when they tap "Əlavə et".
export const discoverEntries = [
  {
    id:'zootopia-2016', deckId:'film-zootopia-2016', deckName:'Zootopia (2016)', file:'zootopia-2016.json',
    language:'en', category:'cartoon', label:'Cizgi filmi', title:'Zootopia (2016)', level:'A2–B2',
    cards:323, words:138, phrases:185, cover:'covers/zootopia-2016.webp', color:['#4f8fd6','#1d3f7a'], emoji:'🦊',
    description:'Polis və dedektiv lüğəti, gündəlik danışıq ifadələri. Personajlar aydın və tempdə danışır.'
  },
  {
    id:'inside-out-2015', deckId:'film-inside-out-2015', deckName:'Inside Out (2015)', file:'inside-out-2015.json',
    language:'en', category:'cartoon', label:'Cizgi filmi', title:'Inside Out (2015)', level:'A2–B1',
    cards:591, words:479, phrases:112, cover:'covers/inside-out-2015.webp', color:['#f2b134','#d0453a'], emoji:'😊',
    description:'Hisslər və emosiyalar lüğəti: bunu başqa yerdə tapmaq çətindir. Uşaq və böyük üçün eyni dərəcədə maraqlı.'
  },
  {
    id:'kung-fu-panda-2008', deckId:'film-kung-fu-panda-2008', deckName:'Kung Fu Panda (2008)', file:'kung-fu-panda-2008.json',
    language:'en', category:'cartoon', label:'Cizgi filmi', title:'Kung Fu Panda (2008)', level:'A2–B1',
    cards:390, words:325, phrases:65, cover:'covers/kung-fu-panda-2008.webp', color:['#e0a040','#7a3d12'], emoji:'🐼',
    description:'Danışıq aydın, cümlələr qısadır. Motivasiya və “özünə inan” ifadələri ilə doludur.'
  },
  {
    id:'shrek-2001', deckId:'film-shrek-2001', deckName:'Shrek (2001)', file:'shrek-2001.json',
    language:'en', category:'cartoon', label:'Cizgi filmi', title:'Shrek (2001)', level:'B1',
    cards:683, words:566, phrases:117, cover:'covers/shrek-2001.webp', color:['#8cbf3f','#2f5a1c'], emoji:'🧅',
    description:'Danışıq aydın və gündəlikdir, çoxlu idiom və zarafat var. Danışıq dilini tutmaq üçün ideal.'
  },
  {
    id:'harry-potter-1-2001', deckId:'film-harry-potter-1-2001', deckName:'Harry Potter və Fəlsəfə Daşı (2001)', file:'harry-potter-1-2001.json',
    language:'en', category:'film', label:'Film', title:'Harry Potter və Fəlsəfə Daşı (2001)', level:'B1–B2',
    cards:575, words:488, phrases:87, cover:'covers/harry-potter-1-2001.webp', color:['#5a2a2a','#1b1d3a'], emoji:'⚡',
    description:'Britaniya ingiliscəsi ilə tanışlıq. Məktəb həyatı, sehr və dostluq sözləri; seriyanın davamına körpü.'
  },
  {
    id:'friends-s01', deckId:'film-friends-s01', deckName:'Friends · 1-ci sezon', file:'friends-s01.json',
    language:'en', category:'series', label:'Serial · 24 bölüm', title:'Friends · 1-ci sezon', level:'B1–B2',
    cards:2946, words:1436, phrases:1510, cover:'covers/friends-s01.webp', color:['#7b4bb3','#3a1f63'], emoji:'☕',
    description:'Gündəlik danışıq ingiliscəsi üçün klassik. Kartlar bölüm-bölüm açılır, izlədiyin bölümlə birgə öyrən.'
  },
  {
    id:'what-a-wonderful-world', deckId:'film-what-a-wonderful-world', deckName:'What a Wonderful World', file:'what-a-wonderful-world.json',
    language:'en', category:'song', label:'Mahnı · Louis Armstrong', title:'What a Wonderful World', level:'A2–B1',
    cards:98, words:68, phrases:30, cover:'covers/what-a-wonderful-world.webp', color:['#47704a','#274657'], emoji:'🌈',
    description:'Təbiəti və gündəlik görüşləri təsvir edən sözlər və ifadələr.'
  },
  {
    id:'another-love', deckId:'film-another-love', deckName:'Another Love', file:'another-love.json',
    language:'en', category:'song', label:'Mahnı · Tom Odell', title:'Another Love', level:'A2–B2',
    cards:121, words:80, phrases:41, cover:'covers/another-love.webp', color:['#536779','#263148'], emoji:'🌼',
    description:'Hissləri ifadə etmək, qayğı göstərmək və münasibətlər barədə danışmaq üçün sözlər.'
  },
  {
    id:'i-will-survive', deckId:'film-i-will-survive', deckName:'I Will Survive', file:'i-will-survive.json',
    language:'en', category:'song', label:'Mahnı · Gloria Gaynor', title:'I Will Survive', level:'B1–B2',
    cards:203, words:131, phrases:72, cover:'covers/i-will-survive.webp', color:['#a92069','#531a55'], emoji:'🪩',
    description:'Ayrılıqdan sonra özünə inamı bərpa etmək haqqında sözlər və frazeoloji ifadələr.'
  },
  {
    id:'we-are-the-champions', deckId:'film-we-are-the-champions', deckName:'We Are the Champions', file:'we-are-the-champions.json',
    language:'en', category:'song', label:'Mahnı · Queen', title:'We Are the Champions', level:'B1–B2',
    cards:126, words:76, phrases:50, cover:'covers/we-are-the-champions.webp', color:['#b85729','#681f25'], emoji:'🏆',
    description:'Qələbə, səhnə və çətinliklərin öhdəsindən gəlmək haqqında sözlər və ifadələr.'
  },
  {
    id:'the-winner-takes-it-all', deckId:'film-the-winner-takes-it-all', deckName:'The Winner Takes It All', file:'the-winner-takes-it-all.json',
    language:'en', category:'song', label:'Mahnı · ABBA', title:'The Winner Takes It All', level:'B1–B2',
    cards:206, words:135, phrases:71, cover:'covers/the-winner-takes-it-all.webp', color:['#487d85','#173944'], emoji:'🃏',
    description:'Münasibətləri oyun və yarış dili ilə təsvir edən sözlər və ifadələr.'
  }
];

const categories = [['all','Hamısı'],['film','Filmlər'],['cartoon','Cizgi filmləri'],['series','Seriallar'],['song','Mahnılar']];
let category = 'all';

const css = `.discover-intro{margin:4px 0 0;color:var(--muted,#6b7872)}
.discover-chips{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 18px}
.discover-chips button{border-radius:99px;padding:7px 14px}
.discover-chips button.on{background:var(--green,#204e40);color:#fff;border-color:var(--green,#204e40)}
.discover-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));gap:12px}
.discover-card{background:var(--paper,#fff);border:1px solid var(--line,#e2e7e1);border-radius:18px;display:flex;gap:14px;padding:12px}
.discover-cover{flex:0 0 84px;height:126px;border-radius:10px;position:relative;display:grid;place-items:center;font-size:38px;overflow:hidden;background:#204e40}
.discover-cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.discover-level{font-size:12px;font-weight:600;color:#476348}
.discover-body{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}
.discover-body .pill{align-self:flex-start;font-size:11px;padding:2px 9px}
.discover-body h2{margin:0;font-size:16px;line-height:1.25}
.discover-stats{font-size:12px;color:var(--muted,#6b7872)}
.discover-rec{margin:0;font-size:13px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.discover-actions{display:flex;gap:6px;margin-top:auto;padding-top:2px}
.discover-actions button{padding:6px 12px;font-size:13px;border-radius:10px}
.discover-actions .done{background:var(--lime,#d8ed9b);border-color:var(--lime,#d8ed9b);color:#172f29;opacity:1}
.discover-empty{color:var(--muted,#6b7872)}
.discover-sample{border:1px solid var(--line,#e2e7e1);border-radius:14px;padding:10px 14px;margin:8px 0}
.discover-sample b{display:block}.discover-sample i{color:var(--muted,#6b7872);font-size:14px}
#discoverPreview{border:none;border-radius:22px;max-width:560px;width:92%;padding:22px}
#discoverPreview::backdrop{background:rgba(0,0,0,.35)}`;

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  node.append(...children.filter(c => c != null));
  return node;
}

function ensureStyle() {
  if (document.getElementById('discoverStyle')) return;
  document.head.append(el('style', {id:'discoverStyle', textContent:css}));
}

function cover(entry, base) {
  const box = el('div', {className:'discover-cover'});
  box.style.background = 'linear-gradient(160deg,'+entry.color[0]+','+entry.color[1]+')';
  if (entry.cover) box.append(el('img', {src:base+'catalog/films/'+entry.cover, alt:entry.title+' afişası', loading:'lazy'}));
  else box.append(entry.emoji);
  return box;
}

// Spread samples across the deck so the preview is not just the first episode.
export function sampleCards(rows, count = 6) {
  if (rows.length <= count) return rows.slice();
  const step = rows.length / count;
  return Array.from({length:count}, (_, i) => rows[Math.floor(i * step + step / 2)]);
}

function preview(entry, opts) {
  let dialog = document.getElementById('discoverPreview');
  if (!dialog) { dialog = el('dialog', {id:'discoverPreview'}); document.body.append(dialog); }
  const list = el('div', {}, el('p', {className:'muted', textContent:'Yüklənir...'}));
  const close = el('button', {type:'button', textContent:'✕', ariaLabel:'Bağla', className:'quiet', onclick:() => dialog.close()});
  dialog.replaceChildren(
    el('div', {className:'row between'}, el('h2', {textContent:entry.title}), close),
    el('p', {className:'muted small', textContent:entry.cards+' kart · nümunələr:'}), list);
  const installed = opts.isInstalled(entry.deckId);
  if (!installed) dialog.append(el('button', {type:'button', className:'primary section-space', textContent:'Dəstlərimə əlavə et',
    onclick:async () => { dialog.close(); await opts.add(entry); }}));
  dialog.showModal();
  opts.load(entry).then(data => {
    list.replaceChildren(...sampleCards(data.items).map(row => el('div', {className:'discover-sample'},
      el('b', {textContent:(row.en ?? row.term)+' — '+(row.az ?? row.translation)}),
      row.example ? el('i', {textContent:'“'+row.example+'”'}) : null)));
  }, error => list.replaceChildren(el('p', {className:'danger', textContent:error.message})));
}

export function drawDiscovery(chips, grid, opts) {
  ensureStyle();
  chips.replaceChildren(...categories.map(([value, name]) => el('button', {
    type:'button', textContent:name, className:value === category ? 'on' : '',
    onclick:() => { category = value; drawDiscovery(chips, grid, opts); }
  })));
  const visible = discoverEntries.filter(row => row.language === opts.language && (category === 'all' || row.category === category));
  grid.replaceChildren();
  for (const entry of visible) {
    const installed = opts.isInstalled(entry.deckId);
    const add = el('button', {type:'button', className:installed ? 'done' : 'primary', disabled:installed,
      textContent:installed ? '✓ Dəstlərimdədir' : 'Əlavə et'});
    if (!installed) add.onclick = async () => { add.disabled = true; add.textContent = 'Əlavə olunur...'; await opts.add(entry); };
    grid.append(el('article', {className:'discover-card'}, cover(entry, opts.base), el('div', {className:'discover-body'},
      el('span', {className:'pill', textContent:entry.label}),
      el('h2', {textContent:entry.title}),
      el('div', {className:'discover-stats', textContent:entry.cards+' kart · '+entry.words+' söz · '+entry.phrases+' ifadə'}),
      el('div', {className:'discover-level', textContent:'Tövsiyə olunan səviyyə: '+entry.level}),
      el('p', {className:'discover-rec', textContent:entry.description}),
      el('div', {className:'discover-actions'}, el('button', {type:'button', textContent:'Bax', onclick:() => preview(entry, opts)}), add))));
  }
  if (!visible.length) grid.append(el('p', {className:'discover-empty', textContent:'Bu kateqoriyada hələ hazır dəst yoxdur.'}));
}

const loaded = new Map();
// Resolves to the deck file: {items, licenses}. A failed download can be retried.
export function loadDiscoverDeck(entry, base) {
  if (!loaded.has(entry.id)) {
    loaded.set(entry.id, fetch(base+'catalog/films/'+entry.file).then(response => {
      if (!response.ok) throw new Error('fail');
      return response.json();
    }).catch(() => {
      loaded.delete(entry.id);
      throw new Error('Dəst yüklənmədi. İnternet bağlantısını yoxlayıb yenidən cəhd et.');
    }));
  }
  return loaded.get(entry.id);
}

// Adds one catalog deck to the user's state. Returns false if it is already there.
export function installCatalogDeck(state, entry, {items:rows, licenses = []}, validate, normalize) {
  if (state.decks.some(deck => deck.id === entry.deckId)) return false;
  if (state.decks.length >= 500 || state.items.length + rows.length > 50000) throw new Error('Dəst və ya kart limiti dolub.');
  const taken = new Set(state.decks.filter(d => d.language === entry.language).map(d => normalize(d.name)));
  let name = entry.deckName;
  for (let n = 2; taken.has(normalize(name)); n++) name = entry.deckName+' ('+n+')';
  const existingIds = new Set(state.items.map(item=>item.id));
  const keys = new Set(), items = [];
  for (const row of rows) {
    const item = validate(row, entry.deckId, entry.language), key = episodeCardKey(item, normalize);
    if (existingIds.has(item.id) || keys.has(key)) continue;
    keys.add(key);
    items.push(item);
  }
  state.decks.push({id:entry.deckId, name, language:entry.language, kind:'custom'});
  state.items.push(...items);
  state.licenses = state.licenses || [];
  for (const l of licenses) if (!state.licenses.some(x => x.resource === l.resource && x.text === l.text) && state.licenses.length < 50) state.licenses.push(l);
  return true;
}

export function updateEpisodeSelector(select, field, cards) {
  const tags = [...new Set(cards.map(card => card.episodeTag).filter(Boolean))]
    .sort((a,b) => episodeOrder(a)-episodeOrder(b));
  field.hidden = !tags.length;
  const key = tags.join(',');
  if (select.dataset.tags === key) return;
  const selected = select.value;
  select.replaceChildren(new Option('Avtomatik', ''),
    ...tags.map(tag => new Option(Number(tag.slice(2))+'-ci sezon · '+Number(tag.slice(0,2))+'-ci bölüm ('+tag+')',tag)));
  select.dataset.tags = key;
  select.value = tags.includes(selected) ? selected : '';
}
