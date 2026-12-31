import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = new URL('../web-release/daily/',import.meta.url);
const read = name => readFileSync(new URL(name,root));
const json = name => JSON.parse(read(name+'.json'));
const valid = str => typeof str==='string' && !!str.trim();
const {days,reserve} = json('calendar');
assert.ok(Object.keys(days).length && reserve.length);
for (const day of Object.keys(days)){
  assert.match(day,/^\d{4}-\d{2}-\d{2}$/);
  assert.equal(new Date(day).toISOString().slice(0,10),day);
}
const names = [...Object.values(days),...reserve];
assert.equal(new Set(names).size,names.length,'Dərs təkrarlandı');
for(const name of names) {
  assert.match(name,/^[a-z0-9_-]+$/);
  const {title,photo,alt,ideas,quiz}=json(name);
  assert.ok(valid(title) && valid(alt),name);
  assert.equal(photo,name+'.webp');
  const data=read(photo);
  assert.equal(data.toString('ascii',0,4),'RIFF');
  assert.equal(data.toString('ascii',8,12),'WEBP');
  assert.equal(data.readUInt32LE(4)+8,data.length);
  assert.equal(ideas.length,5);
  for(const pair of ideas) assert.ok(pair.length===2 && pair.every(valid),name);
  assert.equal(quiz.length,5);
  for(const [q,options,key,why] of quiz) {
    assert.ok(valid(q) && valid(why),name);
    assert.ok(options.length===3 && options.every(valid) && new Set(options).size===3,q);
    assert.ok([0,1,2].includes(key),q);
  }
}
console.log(names.length+' dərs, '+names.length*5+' sual yoxlanıldı.');
