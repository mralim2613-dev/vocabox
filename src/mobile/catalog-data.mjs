import {sha256} from '@noble/hashes/sha2.js';
import {bytesToHex} from '@noble/hashes/utils.js';
import {episodeOrder} from '../episode-decks.mjs';

export const origin='https://vocaboxmd.vercel.app/';
export const indexPath='catalog/mobile-v1.json';
export const maxIndex=2*1024*1024;
const maxFile=8*1024*1024;
const text=(v,n)=>typeof v==='string'&&!!v.trim()&&v.length<=n;
const count=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
const check=ok=>{if(!ok)throw Error('Dəst məlumatı düzgün deyil. Kataloqu yenilə.');};
export const digest=bytes=>bytesToHex(sha256(bytes));

export function validateCatalog(data){
  check(data?.version===1&&Array.isArray(data.entries)&&data.entries.length>0&&data.entries.length<=500);
  const ids=new Set();
  for(const e of data.entries){
    check(text(e?.id,75)&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)&&!ids.has(e.id));
    ids.add(e.id);
    check(e.deckId==='film-'+e.id&&e.file===e.id+'.json'&&(!e.cover||e.cover==='covers/'+e.id+'.webp'));
    check(e.language==='en'&&['film','song','series','cartoon'].includes(e.category));
    check(text(e.title,160)&&text(e.deckName,90)&&text(e.label,150)&&text(e.description,700)&&text(e.level,50));
    check(Array.isArray(e.color)&&e.color.length===2&&e.color.every(v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v))&&text(e.emoji,20));
    check(count(e.cards,50000)&&e.cards>0&&count(e.words,e.cards)&&e.phrases===e.cards-e.words);
    check(count(e.bytes,maxFile)&&e.bytes>0&&typeof e.sha256==='string'&&/^[\da-f]{64}$/.test(e.sha256));
    check(Array.isArray(e.samples)&&e.samples.length===Math.min(6,e.cards));
    for(const s of e.samples)check(text(s?.en,1500)&&text(s.az,1500)&&typeof s.example==='string'&&s.example.length<=3000);
  }
  return data.entries;
}

export function parseDeck(entry,bytes){
  check(bytes.byteLength===entry.bytes&&digest(bytes)===entry.sha256);
  const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
  check(Array.isArray(data?.items)&&data.items.length===entry.cards);
  const ids=new Set();
  let words=0;
  for(const row of data.items){
    check(text(row?.id,100)&&row.id.startsWith(entry.deckId+'-')&&/^\d+$/.test(row.id.slice(entry.deckId.length+1))&&!ids.has(row.id));
    ids.add(row.id);
    check(text(row.en,1500)&&text(row.az,1500)&&row.term==null&&row.translation==null);
    if(row.type==='word'){check(text(row.definition,2000));words++}
    else check(row.type==='phrase');
    if(row.episodeTag)episodeOrder(row.episodeTag);
    for(const key of ['example','definition','source','exampleSource'])if(row[key]!=null)
      check(typeof row[key]==='string'&&row[key].length<=3000);
  }
  check(words===entry.words);
  check(Array.isArray(data.licenses)&&data.licenses.length<=50);
  for(const license of data.licenses)check(text(license?.resource,300)&&text(license.text,20000)&&
    (!license.url||text(license.url,1000)&&license.url.startsWith('https://')));
  return data;
}

async function get(path,limit,ms){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
  try{
    const response=await fetch(origin+path,{signal:controller.signal,credentials:'omit',redirect:'error',cache:'no-store'});
    if(!response.ok)throw Error('Yükləmə alınmadı. İnterneti yoxla və yenidən cəhd et.');
    const reader=response.body?.getReader();
    if(!reader){
      const bytes=new Uint8Array(await response.arrayBuffer());
      check(bytes.length<=limit);
      return bytes;
    }
    const parts=[];
    let size=0;
    while(true){
      const {value,done}=await reader.read();
      if(done)break;
      size+=value.length;
      if(size>limit){controller.abort();check(false)}
      parts.push(value);
    }
    const bytes=new Uint8Array(size);
    let offset=0;
    for(const part of parts){bytes.set(part,offset);offset+=part.length}
    return bytes;
  }finally{clearTimeout(timer)}
}

export async function fetchCatalog(){
  const raw=new TextDecoder().decode(await get(indexPath,maxIndex,10000));
  return {raw,entries:validateCatalog(JSON.parse(raw))};
}
export async function fetchDeck(entry){
  const path='catalog/films/'+entry.file+'?v='+entry.sha256;
  return parseDeck(entry,await get(path,entry.bytes,30000));
}
