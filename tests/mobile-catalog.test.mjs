import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {digest,parseDeck,validateCatalog,fetchDeck} from '../src/mobile/catalog-data.mjs';

const root=new URL('../web-release/catalog/',import.meta.url);
const catalog=JSON.parse(await readFile(new URL('mobile-v1.json',root)));
const [first]=catalog.entries;
const file=e=>readFile(new URL('films/'+e.file,root));

test('every published deck matches its preview and checksum',async()=>{
  for(const entry of validateCatalog(catalog)){
    const data=parseDeck(entry,await file(entry));
    for(const sample of entry.samples){
      assert.deepEqual(Object.keys(sample).sort(),['az','en','example']);
      assert.ok(data.items.some(i=>i.en===sample.en&&i.az===sample.az&&(i.example||'')===sample.example));
    }
  }
});

test('reject invalid catalog versions, paths, counts and duplicate ids',()=>{
  assert.throws(()=>validateCatalog({...catalog,version:2}));
  assert.throws(()=>validateCatalog({version:1,entries:[first,first]}));
  for(const fields of [{file:'../app.js'},{cover:'https://example.org'},{words:-1},
    {bytes:9*1024*1024},{samples:[]},{deckId:'default'},{sha256:'bad'}]){
    assert.throws(()=>validateCatalog({version:1,entries:[{...first,...fields}]}));
  }
});

test('reject truncation, corruption and duplicate or foreign ids before import',async()=>{
  const bytes=await file(first);
  assert.throws(()=>parseDeck(first,bytes.subarray(1)));
  const data=JSON.parse(bytes);
  bytes[1]^=1;
  assert.throws(()=>parseDeck(first,bytes));
  for(const id of [data.items[1].id,'other-0001']){
    data.items[0].id=id;
    const changed=Buffer.from(JSON.stringify(data));
    assert.throws(()=>parseDeck({...first,bytes:changed.length,sha256:digest(changed)},changed));
  }
});

test('stream size is bounded and failed downloads can be retried',async t=>{
  const bytes=await file(first);
  let attempt=0;
  t.mock.method(globalThis,'fetch',(url,options)=>{
    assert.equal(url,'https://vocaboxmd.vercel.app/catalog/films/'+first.file+'?v='+first.sha256);
    assert.equal(options.credentials,'omit');
    return new Response(attempt++ ? bytes : new Uint8Array(bytes.length+1));
  });
  await assert.rejects(fetchDeck(first));
  assert.equal((await fetchDeck(first)).items.length,first.cards);
});

import {deckIdFromLink} from '../src/mobile/remote-decks.mjs';
test('accept only the Vocabox deck scheme and an opaque catalog slug',()=>{
  for(const {id} of catalog.entries)assert.equal(deckIdFromLink('vocabox://deck/'+id),id);
  for(const input of [null,'vocabox://deck/','vocabox://user@deck/test','vocabox://deck/../test',
    'vocabox://deck/another-love?url=https://example.org','https://deck/another-love','vocabox://deck/%2Ftest',
    'vocabox://deck/'+'a'.repeat(76)])assert.equal(deckIdFromLink(input),null);
});
test('Spanish core is absent from the web distribution',async()=>{
  await assert.rejects(readFile(new URL('es.json',root)),{code:'ENOENT'});
  const meta=JSON.parse(await readFile(new URL('meta.json',root)));
  assert.deepEqual(meta.decks.map(d=>d.language),['en','ru','de']);
  assert.doesNotMatch(await readFile(new URL('../sw.js',root),'utf8'),/catalog\/es\.json/);
});
