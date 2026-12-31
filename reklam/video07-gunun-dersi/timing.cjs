const fs=require('node:fs');
const lines=fs.readFileSync('skript.txt','utf8').trim().split(/\s+/);
// Seconds in the supplied 24 kHz narration, before the 0.4s intro.
// Each row includes the last word's end. Short intra-phrase boundaries are estimated.
const phrases=[
[0,.12,.33,.82,1.03,1.32,1.88,2.22,2.63],
[3.39,3.57],[3.98,4.38,4.51,4.82,5.08,5.54,6.15,6.53],
[7.16,7.51,8.01],
[8.57,8.96],[8.96,9.39,9.83,10.03,10.25,10.89,11.32],
[11.84,12.02,12.13,12.73,13.18,13.48,13.79],
[14.91,15.37,15.81],
[16.51,16.68,16.85,17.36,17.6,17.82,17.96,18.52,18.71],
[19.22,20.40,20.77],
[21.12,21.33,21.57,21.79,22.02,22.26,22.69,23.11,23.29,23.58,24.60],
[25.15,25.32,25.51,25.76,25.9,26.33],
[26.69,26.92,27.07,27.60,27.83],
[27.93,28.14,28.27,28.77,29.37],
[29.96,30.56,31.09,31.28],
[31.57,32.07,32.57],
[32.85,33.20,33.52,33.98,34.27],
[34.41,35.04,35.43,35.94],[36.06,36.25,36.46],
[36.97,37.27,37.53,37.79,38.24],
[38.82,39.09,39.62,39.94],
[40.50,41.91,42.30],
[42.81,43.37,43.67,43.82,43.97,44.17,44.63,44.84],[45.10,45.22,45.40,45.80]
];
const words=[];
for(const row of phrases)for(let i=0;i<row.length-1;i++){
 const start=row[i],end=row[i+1],text=lines[words.length];
 if(!text||start>=end||words.at(-1)?.end>start)throw Error('bad interval '+text);
 words.push({text,start,end});
}
if(words.length!==lines.length)throw Error('word count '+words.length);
console.log(words.map((w,i)=>i+' '+w.text+' '+w.start).join(' '));
fs.writeFileSync('soz-vaxtlari.json',JSON.stringify(words,null,2));
