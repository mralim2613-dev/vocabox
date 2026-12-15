import {readFile} from 'node:fs/promises';
const catalog=async path=>JSON.parse(await readFile(new URL('../web-release/catalog/'+path+'.json',import.meta.url)));
const topics={
  'Kobud ifadə':['damn','hell','shit','fuck','bitch','asshole','bastard','lənət','mist','scheiße','mierda','чёрт'],
  'Zorakılıq':['kill','murder','blood','violence','öldürmək','qan','qətl','zorakılıq','töten','matar','убить'],
  'Alkoqol və digər maddələr':['beer','wine','drunk','cigarette','alcohol','drugs','pivə','şərab','spirtli','narkotik','siqaret','bier','vino','пиво'],
  'Yetkin mövzu':['sex','sexual','sexy','nude','seks','cinsi','çılpaq','sexo','секс']
};
export async function review(){
  const rows=[], hits=[];
  async function inspect(file,title,expected){
    const data=await catalog(file),cards=data.items??data;
    if(expected!==undefined&&cards.length!==expected)throw Error('Catalog mismatch '+file);
    const first=hits.length;
    for(const card of cards){
      const words=new Set([card.en,card.az,card.term,card.translation,card.definition,card.example].join(' ').toLowerCase().match(/\p{L}+/gu));
      for(const [topic,terms] of Object.entries(topics)){
        const found=terms.filter(t=>words.has(t));
        if(found.length)hits.push('| '+file+' | '+card.id+' | '+topic+' | '+found.join(', ')+' |');
      }
    }
    const dialogues=cards.filter(c=>/screenplay dialogue/i.test(c.exampleSource)).length;
    rows.push('| '+title+' | '+cards.length+' | '+dialogues+' | '+(hits.length-first)+' |');
  }
  for(const entry of (await catalog('mobile-v1')).entries)await inspect('films/'+entry.file.replace(/\.json$/,''),entry.title,entry.cards);
  for(const language of ['en','ru','de','es'])await inspect(language,language);
  return ['# Kataloqun ilkin məzmun yoxlaması','',
    'Hər sətir bir kart və mövzu uyğunluğudur. Eyni kart bir neçə mövzuya düşə bilər. Dialoq sütunu yalnız mənbə etiketini sayır. Nəticələr yaş reytinqi və ya hüquqi qərar vermir. Sözlərin kontekstini, digər dilləri, şəkilləri və yeni uzaq dəstləri ayrıca yoxlayın.','',
    '| Dəst | Kart | Dialoq | Uyğunluq |','|---|---:|---:|---:|',...rows,'',
    '| Fayl | Kart ID | Mövzu | Söz |','|---|---|---|---|',...hits,''].join('\n');
}
