const fs=require('node:fs');
const lines=fs.readFileSync('skript.txt','utf8').trim().split('\n');
const durations=[3.8,3.8,4.9,3.15,1.6,3.55,5,5,6.6,1.9,2.75,4.35];
let at=0;
const words=[];
lines.forEach((line,i)=>{
 const items=line.split(' ');
 const weights=items.map(word=>({40:6,365:15,'2027-ci':18}[word]||Math.max(3.4,word.length**0.8+1)) + (/[?!,]$/.test(word)?.9:0));
 const scale=(durations[i]-.23)/weights.reduce((a,b)=>a+b);
 items.forEach((text,k)=>{
   const start=at;
   at+=weights[k]*scale;
   words.push({text,start,end:at});
 });
 at+=.23;
});
fs.writeFileSync('soz-vaxtlari.json',JSON.stringify(words,null,2));
console.log(at,words.length);
