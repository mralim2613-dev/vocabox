import {episodeOrder} from './episode-decks.mjs';

export const demoDeck = {id:'episode-demo-en-v1', name:'Bölüm məşqi · demo', language:'en', kind:'custom'};
export const demoRows = [
  ['word','roommate','ev yoldaşı','A person who shares a home with you.','My roommate made coffee for us.','0101'],
  ['phrase','make yourself at home','özünü evindəki kimi hiss et','','Come in and make yourself at home.','0101'],
  ['word','unpack','çantadakı əşyaları çıxarmaq','To take things out of a bag or a box.','I will unpack my suitcase after lunch.','0201'],
  ['phrase','give me a hand','mənə kömək et','','Could you give me a hand with these boxes?','0201'],
  ['word','reunion','yenidən görüş','An event where people meet again after a long time.','We planned a small reunion for Saturday.','0102'],
  ['phrase','catch up','hal-əhval tutmaq, son xəbərləri bölüşmək','','Let’s get coffee and catch up.','0102']
].map(([type,en,az,definition,example,episodeTag],i)=>({
  id:'episode-demo-v1-'+(i+1),type,en,az,definition,example,episodeTag,
  source:'Vocabox demo',exampleSource:'Vocabox üçün yazılmış orijinal cümlə'
}));

const entries = [
  {title:'Friends',category:'series',label:'Serial',description:'Bölüm kartları hələ əlavə edilməyib. Bu demo serialın dialoqlarından götürülməyib.'},
  {title:'Bölüm məşqi',category:'series',label:'Sınaq dəsti',description:'3 sınaq bölümü · 6 kart · Orijinal nümunə cümlələri',demo:true}
];

export function drawDiscovery(grid, category, openDemo) {
  grid.replaceChildren();
  const visible = entries.filter(row => category === 'all' || row.category === category);
  for (const row of visible) {
    const panel = document.createElement('article');
    panel.className = 'panel deck-card';
    const label = document.createElement('span');
    label.className = 'pill';
    label.textContent = row.label;
    const heading = document.createElement('h2');
    heading.className = 'section-space';
    heading.textContent = row.title;
    const description = document.createElement('p');
    description.className = 'muted';
    description.textContent = row.description;
    panel.append(label, heading, description);
    if (row.demo) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'primary small';
      button.textContent = 'Dəsti sına';
      button.onclick = () => openDemo();
      panel.append(button);
    }
    grid.append(panel);
  }
  if (!visible.length) grid.textContent = 'Bu kateqoriyada hələ hazır dəst yoxdur.';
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

export function installEpisodeDemo(state, validate) {
  if (state.decks.some(deck => deck.id === demoDeck.id)) return false;
  if (state.decks.length >= 500 || state.items.length + demoRows.length > 50000) throw new Error('Dəst və ya kart limiti dolub.');
  const rows = demoRows.map(row => validate(row,demoDeck.id,demoDeck.language));
  state.decks.push({...demoDeck});
  state.items.push(...rows);
  return true;
}
