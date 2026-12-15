import fs from 'node:fs/promises';
import sharp from 'sharp';

const html=await fs.readFile('web-release/index.html','utf8');
const logo=html.match(/<svg class="logo"[\s\S]*?<\/svg>/)?.[0];
const defs=logo?.match(/<defs>.*?<\/defs>/)?.[0];
const mark=logo?.match(/<rect x="13".*?(?=<\/svg>)/)?.[0];
if(!defs||!mark||!mark.includes('hdrAccent'))throw Error('Review Vocabox logo source');
const svg=(w,h,body)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">${defs}${body}</svg>`);
const symbol=(cx,cy,scale)=>`<g transform="translate(${cx} ${cy}) scale(${scale}) translate(-24 -21.5)">${mark}</g>`;
const res='android/app/src/main/res';
const ios='ios/App/App/Assets.xcassets';
const green='#173f35';
const square=svg(48,48,'<rect width="48" height="48" fill="url(#hdrBg)"/>'+symbol(24,24,1.12));
const render=(source,size)=>sharp(source,{density:Math.ceil(72*size/48)}).resize(size,size);
await fs.mkdir('release/assets',{recursive:true});
await fs.writeFile('release/assets/icon-source.svg',square);
const icon=await render(square,1024).removeAlpha().png().toBuffer();
await fs.writeFile('release/assets/icon-1024.png',icon);
await fs.writeFile(ios+'/AppIcon.appiconset/AppIcon-512@2x.png',icon);
await render(square,512).ensureAlpha().png().toFile('release/assets/google-play-icon-512.png');
const foreground=svg(108,108,symbol(54,54,1.76));
const round=svg(48,48,'<circle cx="24" cy="24" r="24" fill="url(#hdrBg)"/>'+symbol(24,24,1.04));
for(const [density,size] of Object.entries({mdpi:48,hdpi:72,xhdpi:96,xxhdpi:144,xxxhdpi:192})){
  const dir=res+'/mipmap-'+density;
  await render(square,size).removeAlpha().png().toFile(dir+'/ic_launcher.png');
  await render(round,size).png().toFile(dir+'/ic_launcher_round.png');
  await render(foreground,size*108/48).png().toFile(dir+'/ic_launcher_foreground.png');
}

// A solid launch background keeps the mark centered through orientation changes.
const launch=svg(48,48,symbol(24,24,1.5));
const imageset=ios+'/Splash.imageset';
for(const {filename,scale} of JSON.parse(await fs.readFile(imageset+'/Contents.json','utf8')).images){
  await render(launch,112*parseInt(scale,10)).png().toFile(imageset+'/'+filename);
}
for(const dir of await fs.readdir(res)){
  if(!/^drawable(?:-(land|port)-[a-z]+)?$/.test(dir))continue;
  const path=res+'/'+dir+'/splash.png';
  const {width,height}=await sharp(path).metadata();
  const size=Math.round(Math.min(width,height)*.3);
  await sharp({create:{width,height,channels:3,background:green}})
    .composite([{input:await render(launch,size).png().toBuffer(),gravity:'centre'}])
    .removeAlpha().png().toFile(path);
}

const bars=Array.from({length:49},(_,i)=>{
  const h=12+Math.round(94*Math.sin(i*.32)**2*(.34+.66*Math.cos(i*.75)**2));
  return `<path d="M${i*10} ${-h/2}v${h}" stroke="#d8ef99" stroke-width="5" stroke-linecap="round"/>`;
}).join('');
const banner=svg(1024,500,`
  <rect width="1024" height="500" fill="${green}"/>
  <circle cx="794" cy="250" r="380" fill="#1b483c"/>
  <circle cx="794" cy="250" r="295" fill="#205344"/>
  <g transform="translate(794 250)" stroke="#74a87e" opacity=".36">
    <circle r="230"/><circle r="206"/><circle r="182"/>
  </g>
  <g transform="translate(558 250)" opacity=".48">${bars}</g>
  <circle cx="794" cy="250" r="135" fill="#133d33" stroke="#87b683" stroke-width="2"/>
  ${symbol(794,250,6.1)}
  <g font-family="Arial, sans-serif">
    <text x="87" y="236" font-size="98" font-weight="bold" letter-spacing="-4" fill="white">Vocabox</text>
    <text x="92" y="303" font-size="32" fill="#d8ef99">Filmlər və mahnılarla</text>
    <text x="92" y="345" font-size="32" fill="#d8ef99">ingiliscə sözlər öyrən</text>
  </g>`);
await sharp(banner).removeAlpha().png().toFile('release/assets/google-play-feature-1024x500.png');
