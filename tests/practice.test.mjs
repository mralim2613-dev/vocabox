import test from 'node:test';
import assert from 'node:assert/strict';
import {settings,readyOn,definitionIds,movePlan,mergePractice} from '../src/practice.mjs';

test('review dates start at local midnight and clamp to the next calendar month',()=>{
  const last=new Date(2024,0,31,23,59).getTime();
  assert.deepEqual(settings().rules.map(r=>r.days),[1,1,1,3,7,'month']);
  for(const n of [1,3,7,30])assert.equal(readyOn(last,n),new Date(2024,1,n).getTime());
  assert.equal(readyOn(last,'month'),new Date(2024,1,29).getTime());
  assert.equal(readyOn(new Date(2025,0,31).getTime(),'month'),new Date(2025,1,28).getTime());
  assert.equal(readyOn(0,7),0);
  assert.equal(readyOn(last,0),0);
});

test('definition shares use eligible English words independently per level',()=>{
  const word={type:'word',language:'en',definition:'meaning'};
  const cards=[{...word,type:'phrase'},{...word,language:'fr'},{...word,definition:' '}]
    .map((c,i)=>({...c,id:600+i}));
  for(let level=1;level<=6;level++)for(let j=10;j<20;j++)cards.push({...word,id:100*level+j});
  const progress=id=>({level:Math.floor(id/100)});
  const ids=[...definitionIds(cards,progress,settings().rules)];
  assert.deepEqual([1,2,3,4,5,6].map(n=>ids.filter(id=>progress(id).level===n).length),[0,0,0,4,6,8]);
  assert.ok(ids.every(id=>id%100>=10));
});

test('skip duplicates when moving and block language mismatch',()=>{
  const card={type:'word',deckId:'a',language:'en',term:'Apple'};
  const state={decks:[{id:'b',language:'en'},{id:'c',language:'fr'}],
    items:[{...card,id:1},{...card,id:2,term:'pear'},{...card,id:3,deckId:'b',term:'apple'}]};
  const plan=target=>movePlan(state,new Set([1,2]),target,s=>s.toLowerCase());
  assert.deepEqual(plan('b'),{move:[2],duplicates:[1]});
  assert.throws(()=>plan('c'));
});

test('merge most recent preferences independently by deck and preserve local rules',()=>{
  const local={changed:5,rules:[{days:9},{},{}],sessions:{a:{time:2,box:'2'},b:{time:6,box:'3'}}};
  const result=mergePractice(local,{changed:1,sessions:{a:{time:8,box:'1'},b:{time:3,box:'2'}}});
  assert.equal(result.rules.length,3);
  assert.equal(result.rules[0].days,9);
  assert.equal(result.sessions.a.box,'1');
  assert.equal(result.sessions.b.box,'3');
});

test('a saved session retains its filters without the retired frozen-card override',()=>{
  const result=settings({sessions:{deck:{mode:'flip',size:'20',time:7,includeFrozen:true}}});
  assert.deepEqual(result.sessions.deck,{mode:'flip',size:'20',time:7});
});
