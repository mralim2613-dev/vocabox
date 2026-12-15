import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mergeStudy} from '../src/mobile/merge-study.mjs';
import {reconcile,prepareSnapshot,transport} from '../src/mobile/mobile-cloud.mjs';

const key='vocabox.sales.v1.auth.u',rev='vocabox.cloud-revision.u';
const sample=()=>({
  decks:[{id:'d',name:'Music'},{id:'e',name:'Film'}],
  items:[{id:'i',term:'one',deckId:'d'},{id:'j',term:'two',deckId:'d'}],
  progress:{i:{reviews:2,correct:1,level:3,last:10}},savedCards:{i:20},
  modified:{},deleted:{},practice:{sessions:{}},licenses:[]
});
function grade(s,correct,last,id='i'){
  const p=s.progress[id]??={reviews:0,correct:0,level:3};
  p.reviews++;p.correct+=Number(correct);p.level+=correct?1:-1;p.last=last;
  return s;
}
function server(){
  return {snapshot:sample(),revision:1,async read(){return structuredClone({snapshot:this.snapshot,revision:this.revision})},
    async write(snapshot,expected){
      if(this.revision!==expected)return false;
      this.snapshot=structuredClone(snapshot);
      this.revision++;
      return true;
    }};
}
function device(api){
  const data=new Map();
  const store={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const device={api,id:'u',store,alive:()=>true,flush:async()=>{},
    app:{idle:()=>true,prepare:(...args)=>prepareSnapshot({expand:structuredClone,encode:JSON.stringify,apply:()=>{}},...args)},
    run:()=>reconcile(device),get:()=>JSON.parse(store.getItem(key)),
    edit:s=>{store.setItem(key,JSON.stringify(s));store.setItem(rev+'.pending','1')}};
  return device;
}
test('two disconnected clients reconcile independent and same-card reviews once',async()=>{
  const api=server(),a=device(api),b=device(api);
  await Promise.all([a.run(),b.run()]);
  const x=grade(a.get(),true,22),y=grade(b.get(),false,25);
  x.items[0].deckId='e';x.modified['items:i']=21;
  y.items[0].term='new';y.modified['items:i']=23;
  y.savedCards.i=-24;x.savedCards.j=21;
  x.practice.sessions.d={time:22,kind:'word'};
  y.practice.sessions.e={time:23,kind:'phrase'};
  a.edit(x);b.edit(grade(y,true,26,'j'));
  await Promise.all([a.run(),b.run()]);
  await Promise.all([a.run(),b.run()]);
  for(const d of [a,b]){
    const s=d.get();
    assert.deepEqual(s.progress.i,{level:3,reviews:4,correct:2,last:25});
    assert.equal(s.progress.j.reviews,1);
    assert.deepEqual(s.items[0],{id:'i',deckId:'e',term:'new'});
    assert.deepEqual(s.savedCards,{i:-24,j:21});
    assert.equal(s.practice.sessions.e.kind,'phrase');
    assert.equal(s.practice.sessions.d.kind,'word');
    assert.equal(d.store.getItem(rev+'.pending'),null);
  }
  assert.equal(api.revision,3);
});
test('a lost acknowledgement followed by another remote review does not double count',async()=>{
  const api=server(),a=device(api);
  await a.run();a.edit(grade(a.get(),true,20));
  const write=api.write;
  api.write=async(...args)=>{await write.apply(api,args);throw Error('timeout')};
  await assert.rejects(a.run(),/timeout/);
  assert.ok(a.store.getItem(rev+'.flight'));
  api.write=write;
  grade(api.snapshot,false,21);api.revision++;
  a.edit(grade(a.get(),true,22));
  await a.run();await a.run();
  assert.equal(api.snapshot.progress.i.reviews,5);
  assert.equal(api.snapshot.progress.i.correct,3);
});
test('local edits during network write remain queued and retry safely',async()=>{
  const api=server(),d=device(api);
  await d.run();d.edit(grade(d.get(),true,30));
  const write=api.write;
  api.write=async(...args)=>{d.edit(grade(d.get(),true,31));return write.apply(api,args)};
  assert.equal(await d.run(),'pending');
  api.write=write;
  assert.equal(await d.run(),'synced');
  assert.equal(api.snapshot.progress.i.reviews,4);
});
test('offline, active session, validation errors and rejected upload retain the local copy',async()=>{
  const api=server(),d=device(api);
  await d.run();d.edit(grade(d.get(),true,30));
  const read=api.read;
  api.read=async()=>{throw Error('offline')};
  await assert.rejects(d.run());
  api.read=read;
  api.write=async()=>{throw Object.assign(Error('limit'),{code:'23514'})};
  await assert.rejects(d.run());
  api.revision++;d.app.idle=()=>false;
  assert.equal(await d.run(),'busy');
  d.app.idle=()=>true;d.app.prepare=()=>{throw Error('invalid')};
  assert.equal(await d.run(),'conflict');
  assert.equal(d.get().progress.i.reviews,3);
  assert.equal(d.store.getItem(rev+'.pending'),'1');
});
test('deletions win over stale cards and remove dangling progress',()=>{
  const a=sample(),b=sample();
  a.items.shift();a.deleted['items:i']=34;b.modified['items:i']=10;
  const result=mergeStudy(a,b,sample());
  assert.equal(result.items.length,1);
  assert.equal(result.progress.i,undefined);
  assert.equal(result.savedCards.i,undefined);
});
test('account change while reading cancels the old account operation',async()=>{
  const api=server(),d=device(api);
  let active=true;d.alive=()=>active;
  api.read=async()=>{active=false;return {revision:1,snapshot:sample()}};
  assert.equal(await d.run(),'cancelled');assert.equal(d.get(),null);
});
test('PostgREST writes check the account and revision, insert conflicts retry',async()=>{
  const conditions=[];
  const query={eq(k,v){conditions.push([k,v]);return this},select(){return this},abortSignal(){return this},
    update(){return this},insert(){return this},maybeSingle(){return {error:{code:'23505'}}}};
  const api=transport({from:()=>query},'u');
  assert.equal(await api.write({},2),false);
  assert.deepEqual(conditions,[['user_id','u'],['revision',2]]);
  assert.equal(await api.write({},0),false);
});

test('independent schedule edits survive and a conflict keeps both pre-merge copies',async()=>{
  const api=server(),d=device(api);
  const rules=[1,1,1,3,7,'month'].map(days=>({days,percent:0}));
  api.snapshot.practice={rules,sessions:{},hidden:[],changed:0};
  await d.run();
  const s=d.get();
  s.practice.rules[3].days=9;s.practice.changed=21;
  api.snapshot.practice.rules[3].percent=75;api.snapshot.practice.changed=22;
  api.revision++;d.edit(s);
  assert.equal(await d.run(),'synced');
  assert.deepEqual(d.get().practice.rules[3],{days:9,percent:75});
  const copies=JSON.parse(d.store.getItem(rev+'.recovery'));
  assert.equal(copies.local.practice.rules[3].percent,0);
  assert.equal(copies.remote.practice.rules[3].days,3);
});
