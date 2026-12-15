import test from 'node:test';
import assert from 'node:assert/strict';
import {daily,save,inspect,cancel,reminderId} from '../src/mobile/reminders.mjs';

function device(display='prompt',response='granted'){
  const pending=new Map([[42,{id:42}]]);
  const calls=[];
  return {
    calls,pending,
    async checkPermissions(){return {display}},
    async requestPermissions(){calls.push('request');display=response;return {display}},
    async areEnabled(){return {value:display==='granted'}},
    async getAll({state}){assert.equal(state,"SCHEDULED");return {notifications:[...pending.values()]}},
    async cancel({notifications}){for(const n of notifications)pending.delete(n.id)},
    async schedule({notifications}){for(const n of notifications)pending.set(n.id,n)}
  };
}

test('calendar reminders use local time, no exact alarm and no account data',()=>{
  for(const time of ['00:00','09:05','20:00','23:59']){
    const n=daily(time);
    const [hour,minute]=time.split(':').map(Number);
    assert.deepEqual(n.schedule,{on:{hour,minute,second:0},repeats:true});
    assert.equal(n.isExactNotification,false);
    assert.deepEqual(n.extra,{time});
  }
  for(const time of ['24:00','1:00','12:60','',null])assert.throws(()=>daily(time));
});
test('no permission prompt on startup, no schedule after refusal',async()=>{
  const plugin=device('prompt','denied');
  assert.equal((await inspect(plugin)).scheduled,false);
  assert.deepEqual(plugin.calls,[]);
  assert.equal(await save(plugin,'10:00'),false);
  assert.equal((await inspect(plugin)).blocked,true);
  assert.deepEqual(plugin.calls,['request']);
  assert.equal(plugin.pending.size,1);
});
test('one schedule per device, reschedule, relaunch and cancel only our id',async()=>{
  const plugin=device();
  await save(plugin,'20:00');
  await save(plugin,'07:05');
  assert.deepEqual(plugin.calls,['request']);
  assert.equal(plugin.pending.size,2);
  assert.equal((await inspect(plugin)).time,'07:05');
  assert.equal(plugin.pending.get(reminderId).schedule.on.minute,5);
  await cancel(plugin);
  assert.equal((await inspect(plugin)).scheduled,false);
  assert.deepEqual([...plugin.pending.keys()],[42]);
});
test('disabled system settings prevent scheduling even when permission was granted',async()=>{
  const plugin=device('granted');
  plugin.areEnabled=async()=>({value:false});
  assert.equal(await save(plugin,'20:00'),false);
  assert.equal(plugin.pending.size,1);
});
