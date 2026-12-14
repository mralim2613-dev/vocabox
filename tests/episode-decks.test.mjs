import test from 'node:test';
import assert from 'node:assert/strict';
import {episodeOrder,selectEpisodeCards} from '../src/episode-decks.mjs';
const cards=[{id:1,episodeTag:'0102'},{id:2,episodeTag:'0201'},{id:3,episodeTag:'0101'},{id:4,episodeTag:'0101'}];
test('season precedes episode in chronology',()=>assert.ok(episodeOrder('0201')<episodeOrder('0102')));
test('auto stays in earliest unseen episode',()=>assert.deepEqual(selectEpisodeCards(cards,{random:()=>0}).map(c=>c.id),[4,3]));
test('auto advances after first exposure',()=>assert.equal(selectEpisodeCards(cards,{hasSeen:c=>c.id>=3})[0].id,2));
test('manual starts at selected episode',()=>assert.equal(selectEpisodeCards(cards,{mode:'manual',startTag:'0201'})[0].id,2));
test('level mode includes seen cards and prioritizes earliest episode',()=>assert.equal(selectEpisodeCards(cards,{mode:'level',hasSeen:()=>true}).length,2));
test('invalid tags rejected',()=>assert.throws(()=>episodeOrder('0001')));

import {practiceEpisodePool,episodeCardKey,firstEpisode} from '../src/episode-decks.mjs';
import {discoverEntries,installCatalogDeck,sampleCards} from '../src/episode-discovery.mjs';
import {buildDiscoverDeck} from '../scripts/build-discover-decks.mjs';
import {readFileSync} from 'node:fs';
const demoRows=[{type:'word',en:'roommate',az:'ev yoldaşı',definition:'A person who shares a home with you.',example:'My roommate made coffee.',exampleSource:'Vocabox test',source:'Vocabox test',episodeTag:'0101'}];

test('display-only progress advances without grading; legacy reviews also count',()=>{
  const progress=id=>({3:{seenAt:1,reviews:0},4:{reviews:1}}[id]||{});
  assert.deepEqual(practiceEpisodePool(cards,{box:'all',progress,tagged:true}).map(c=>c.id),[2]);
});
test('manual fallback never brings back earlier episodes and level mode stays chronological',()=>{
  const opts={startTag:'0201',progress:()=>({seenAt:1}),tagged:true};
  assert.deepEqual(practiceEpisodePool(cards,{...opts,box:'all'}).map(c=>c.id),[1,2]);
  assert.deepEqual(practiceEpisodePool(cards,{...opts,box:'new'}),[]);
  assert.deepEqual(practiceEpisodePool(cards,{...opts,box:'2'}).map(c=>c.id).sort(),[3,4]);
});
test('same sense is deduplicated by occurrence; distinct translations are separate',()=>{
  const card={term:'ring',type:'word',translation:'üzük',episodeTag:'0102'};
  const earlier={...card,episodeTag:'2401'};
  const other={...earlier,translation:'zəng etmək'};
  const normalize=value=>value.toLowerCase();
  assert.equal(episodeCardKey(card,normalize),episodeCardKey(earlier,normalize));
  assert.notEqual(episodeCardKey(card,normalize),episodeCardKey(other,normalize));
  assert.equal(firstEpisode(card,earlier),earlier);
});
test('catalog deck is added only on request, once, with a unique name and licenses',()=>{
  const entry=discoverEntries.find(e=>e.id==='friends-s01');
  const state={decks:[{id:'mine',name:'Friends · 1-ci sezon',language:'en',kind:'custom'}],items:[],licenses:[]};
  const validate=(row,deckId,language)=>({...row,term:row.en,translation:row.az,deckId,language});
  const data={items:[demoRows[0],{...demoRows[0],id:'dup'}],licenses:[{resource:'WordNet',text:'x',url:''}]};
  assert.equal(installCatalogDeck(state,entry,data,validate,v=>v.toLowerCase()),true);
  assert.equal(installCatalogDeck(state,entry,data,validate,v=>v.toLowerCase()),false);
  assert.equal(state.decks[1].name,'Friends · 1-ci sezon (2)');
  assert.equal(state.items.length,1);
  assert.equal(state.licenses.length,1);
});
test('published catalog files match the discover entries and have stable unique ids',()=>{
  for(const entry of discoverEntries){
    const {items}=JSON.parse(readFileSync('public/catalog/films/'+entry.file,'utf8'));
    assert.equal(items.length,entry.cards,entry.id);
    assert.equal(items.filter(i=>i.type==='word').length,entry.words,entry.id);
    assert.equal(items.length-entry.words,entry.phrases,entry.id);
    assert.equal(new Set(items.map(i=>i.id)).size,items.length);
    assert.ok(items.every(i=>i.id.startsWith(entry.deckId+'-')));
    assert.equal(readFileSync('web-release/catalog/films/'+entry.file,'utf8'),readFileSync('public/catalog/films/'+entry.file,'utf8'));
  }
});
test('deck builder drops repeats and requires definitions for words',()=>{
  const entry=discoverEntries[0];
  const {items,skipped}=buildDiscoverDeck(entry,[demoRows[0],{...demoRows[0],en:'Roommate '}]);
  assert.equal(items.length,1);assert.equal(skipped,1);assert.equal(items[0].id,entry.deckId+'-0001');
  assert.throws(()=>buildDiscoverDeck(entry,[{...demoRows[0],definition:''}]),/izah/);
  assert.equal(sampleCards([1,2,3,4,5,6,7,8,9,10,11,12],3).length,3);
});

import {compileEpisodeCards} from '../scripts/compile-episode-cards.mjs';
test('content compiler preserves source and first episode across batches',()=>{
  const source=demoRows[0];
  const later={...source,episodeTag:'0102',example:'Not the first sentence.'};
  const distinct={...source,az:'başqa məna',episodeTag:'0201'};
  const [a,b]=compileEpisodeCards([['later',[later,distinct]],['earlier',[source]]]);
  assert.equal(a.episodeTag,'0101');
  assert.equal(a.example,source.example);
  assert.equal(a.exampleSource,source.exampleSource);
  assert.equal(b.episodeTag,'0201');
  assert.throws(()=>compileEpisodeCards([['invalid',[{...source,episodeTag:101}]]]),/BBSS/);
});

import {unsafeCategory} from '../scripts/build-discover-decks.mjs';
test('safety filter blocks listed categories, keeps neutral words, and no catalog card is unsafe',()=>{
  assert.equal(unsafeCategory({en:'doobie',az:'x',example:'x'}),'drugs');
  assert.equal(unsafeCategory({en:'what the hell',az:'x',example:'x'}),'profanity');
  assert.equal(unsafeCategory({en:'nice',az:'x',example:'She said the hell of a party was fun.'}),'profanity');
  assert.equal(unsafeCategory({en:'child',az:'uşaq',definition:'a young person of either sex',example:'x'}),null);
  assert.equal(unsafeCategory({en:'weed',az:'alaq otu',definition:'A wild plant.',example:'We pulled weeds.'}),null);
  assert.equal(unsafeCategory({en:'assistant',az:'köməkçi',example:'The class assistant helped me.'}),null);
  for(const entry of discoverEntries)
    for(const card of JSON.parse(readFileSync('public/catalog/films/'+entry.file,'utf8')).items)
      assert.equal(unsafeCategory(card),null,entry.id+': '+card.en);
});
