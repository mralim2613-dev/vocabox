import {dailyPage} from './daily.mjs';
import assert from 'node:assert/strict';
const start='2027-01-27';
const first=Date.parse(start+'T00:00:00+04:00');
for (let n=-1;n<=14;n++){
  for (const offset of [0,86399999]){
    const html=dailyPage(start,new Date(first+n*86400000+offset));
    if(n<0||n>13){assert.equal(html,null);continue}
    const content=JSON.parse(html.match(/const puzzles=(.+);/)[1]);
    assert.equal(content.length,1);
    assert.equal(content[0].day,n+1);
    assert.equal(content[0].words.length,8);
    assert(!html.includes('id="day"'));
    assert(!/__[A-Z]+__/.test(html));
  }
}
assert.equal(dailyPage(undefined),null);
assert.equal(dailyPage('2027-02-30'),null);
console.log('Schedule checks passed');
