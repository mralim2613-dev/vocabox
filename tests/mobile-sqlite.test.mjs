import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {createStore} from '../src/mobile/sqlite-store.mjs';

const key='vocabox.sales.v1', alice=key+'.auth.alice', bob=key+'.auth.bob';
const sample=JSON.stringify({items:[{id:'test',term:"it's 🦊"}],practice:{rules:[1,3,7]},progress:{test:{level:4}}});
function fixture(t, initial={}) {
  const db=new DatabaseSync(':memory:');
  t.after(()=>db.close());
  const data=new Map(Object.entries(initial));
  const storage={getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k)};
  const plugin={
    checkConnectionsConsistency(){},createConnection(){},open(){},
    execute({statements}){db.exec(statements)},
    query({statement,values}){return {values:db.prepare(statement).all(...values)}},
    run({statement,values}){return {changes:db.prepare(statement).run(...values)}},
    async executeSet({set,transaction}){
      assert.ok(transaction);
      db.exec('BEGIN');
      try {
        for(const [i,row] of set.entries()){
          this.run(row);
          if(this.failAt===i)throw Error('disk full');
        }
        db.exec('COMMIT');
        return {changes:{changes:set.length}};
      } catch(e){db.exec('ROLLBACK');throw e}
    }
  };
  return {db,data,plugin,open:(user,fail)=>createStore(plugin,storage,user,fail)};
}

test('migration is transactional, verified and isolated by profile',async t=>{
  const {open,data,db,plugin}=fixture(t,{[key]:sample,[alice]:sample,[bob]:sample,'vocabox.cloud-revision.alice':'9'});
  plugin.failAt=0;
  await assert.rejects(open('alice'),/disk full/);
  assert.equal(data.get(alice),sample);
  assert.equal(db.prepare('SELECT count(*) AS n FROM app_chunks').get().n,0);
  delete plugin.failAt;
  const profile=await open('alice');
  assert.equal(profile.getItem('vocabox.cloud-revision.alice'),'9');
  assert.equal(profile.getItem(alice),sample);
  assert.equal(profile.getItem(key),null);
  assert.equal(data.has(alice),false);
  assert.equal(data.get(bob),sample);
  assert.equal(data.get(key),sample);
  assert.equal((await open('alice')).getItem(alice),sample);
  assert.equal((await open('charlie')).getItem(key+'.auth.charlie'),null);
});

test('large multilingual snapshots survive reopen, shortening and reset',async t=>{
  const {open,db}=fixture(t);
  const store=await open();
  const large=JSON.stringify({items:Array.from({length:52000},(_,id)=>({id,term:'şəki ☀️ 🦊'.repeat(12)}))});
  assert.ok(Buffer.byteLength(large)>5*1024*1024);
  store.setItem(key,large);
  await store.flush();
  assert.equal((await open()).getItem(key)===large,true);
  assert.ok(db.prepare('SELECT count(*) AS n FROM app_chunks').get().n>100);
  store.setItem(key,sample);
  await store.flush();
  assert.equal((await open()).getItem(key),sample);
  await store.reset();
  assert.equal((await open()).getItem(key),null);
});

test('invalid legacy data is retained and never replaced by an empty database',async t=>{
  const {open,data}=fixture(t,{[key]:'{'});
  await assert.rejects(open());
  assert.equal(data.get(key),'{');
});

test('post-commit verification failure leaves original intact',async t=>{
  const {open,data,plugin}=fixture(t,{[key]:sample});
  const query=plugin.query;
  plugin.query=args=>{
    const result=query(args);
    if(result.values.length)result.values[0].payload='corrupt';
    return result;
  };
  await assert.rejects(open());
  assert.equal(data.get(key),sample);
  plugin.query=query;
  assert.equal((await open()).getItem(key),sample);
  assert.equal(data.has(key),false);
});

test('failed save leaves previous transaction readable and retains export in memory',async t=>{
  const {open,plugin}=fixture(t,{[key]:sample});
  let warned=false;
  const store=await open(null,()=>{warned=true});
  plugin.failAt=0;
  const next=JSON.stringify({items:[]});
  store.setItem(key,next);
  await assert.rejects(store.flush());
  assert.ok(warned);
  assert.equal(store.getItem(key),next);
  assert.throws(()=>store.setItem(key,sample));
  assert.equal((await open()).getItem(key),sample);
});

test('legacy guest import, rapid updates and delayed commit preserve newest value',async t=>{
  const {open,plugin}=fixture(t,{'soz-qutusu.sales.v1':sample});
  const store=await open();
  assert.equal(store.getItem(key),sample);
  const write=plugin.executeSet.bind(plugin);
  plugin.executeSet=async opts=>{await new Promise(resolve=>setTimeout(resolve,10));return write(opts)};
  store.setItem(key,'{"items":[1]}');
  await new Promise(resolve=>setTimeout(resolve,1));
  store.setItem(key,'{"items":[2]}');
  store.setItem(key,'{"items":[3]}');
  await store.flush();
  assert.equal((await open()).getItem(key),'{"items":[3]}');
});

test('erase only the confirmed owner including migration backup and sync metadata',async t=>{
  const catalog='vocabox.catalog.v1';
  const rev='vocabox.cloud-revision.alice';
  const {open,db,data,plugin}=fixture(t,{[key]:sample,[bob]:sample,[alice]:sample,[catalog]:'catalog'});
  await open(null);
  await open('bob');
  const profile=await open('alice');
  await assert.rejects(profile.eraseAccount('bob'));
  profile.setItem(rev+'.flight','pending');
  profile.setItem(rev+'.recovery','backup');
  await profile.flush();
  data.set(alice,'old legacy copy');
  plugin.failAt=1;
  await assert.rejects(profile.eraseAccount('alice'),/disk full/);
  assert.equal(profile.getItem(alice),sample);
  delete plugin.failAt;
  await profile.eraseAccount('alice');
  assert.throws(()=>profile.setItem(alice,sample));
  assert.equal(db.prepare("SELECT count(*) AS n FROM app_chunks WHERE name LIKE '%alice%'").get().n,0);
  assert.equal((await open('alice')).getItem(alice),null);
  assert.equal((await open('bob')).getItem(bob),sample);
  assert.equal((await open(null)).getItem(key),sample);
  assert.equal((await open(null)).getItem(catalog),'catalog');
});
