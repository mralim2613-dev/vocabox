import {readFileSync} from 'node:fs';
const asset = file => readFileSync(new URL(file, import.meta.url),'utf8');
const template = asset('board.html');
const puzzles = JSON.parse(asset('puzzles.json'));
const calendar = new Intl.DateTimeFormat('sv-SE',{ timeZone:'Asia/Baku', year:'numeric',month:'2-digit',day:'2-digit' });
const dayMs = 86400000;
function ordinal(date) {
  return Date.parse(date+'T00:00:00Z') / dayMs;
}
export function dailyPage(start,now=new Date()){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(start)||!Number.isFinite(ordinal(start))||
      new Date(ordinal(start)*dayMs).toISOString().slice(0,10)!==start) return null;
  const today=calendar.format(now);
  const index=ordinal(today)-ordinal(start);
  if(index<0||index>=puzzles.length) return null;
  const puzzle=puzzles[index];
  let lo=now.getTime(),hi=lo+26*3600000;
  while(hi-lo>1){
    const mid=Math.floor((lo+hi)/2);
    if(calendar.format(mid)===today)lo=mid;
    else hi=mid;
  }
  return template.replace('__DATA__',JSON.stringify([puzzle]).replaceAll('<','\\u003c'))
    .replace('__DAY__',String(puzzle.day))
    .replace('__NOW__',String(now.getTime()))
    .replace('__DEADLINE__',String(hi))
    .replace('__EXPIRY__',String(hi-now.getTime()));
}
export default function handler(req,res){
  res.setHeader('Cache-Control','private, no-store, max-age=0');
  res.setHeader('Content-Type','text/html; charset=utf-8');
  const html=dailyPage(process.env.CROSSWORD_START_BAKU);
  if(!html){res.statusCode=204;res.end();return}
  res.end(html);
}
