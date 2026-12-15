import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import sharp from 'sharp';

const res='android/app/src/main/res';
const ios='ios/App/App/Assets.xcassets';
async function check(path,w,h,alpha){
  const meta=await sharp(path).metadata();
  assert.deepEqual([meta.width,meta.height,meta.hasAlpha],[w,h,alpha],path);
  return meta;
}
test('Play graphic, store icons and iOS catalog use the intended formats',async()=>{
  await check('release/assets/google-play-feature-1024x500.png',1024,500,false);
  const play=await check('release/assets/google-play-icon-512.png',512,512,true);
  assert.equal(play.channels,4);
  assert.ok((await fs.stat('release/assets/google-play-icon-512.png')).size<1024*1024);
  const app=ios+'/AppIcon.appiconset';
  const [{filename}]=JSON.parse(await fs.readFile(app+'/Contents.json')).images;
  assert.deepEqual(await fs.readFile(app+'/'+filename),await fs.readFile('release/assets/icon-1024.png'));
});
test('Android adaptive and round icons use the same transparent foreground at five densities',async()=>{
  for(const name of ['ic_launcher','ic_launcher_round']){
    const xml=await fs.readFile(res+'/mipmap-anydpi-v26/'+name+'.xml','utf8');
    assert.match(xml,/@mipmap\/ic_launcher_foreground/);
  }
  for(const [dir,size] of Object.entries({mdpi:48,hdpi:72,xhdpi:96,xxhdpi:144,xxxhdpi:192})){
    const base=res+'/mipmap-'+dir+'/ic_launcher';
    await check(base+'.png',size,size,false);
    await check(base+'_round.png',size,size,true);
    const n=size*108/48;
    await check(base+'_foreground.png',n,n,true);
    const alpha=await sharp(base+'_foreground.png').extractChannel('alpha').raw().toBuffer();
    assert.ok(alpha.some(v=>v>200));
    for(let i=0;i<alpha.length;i++){
      if(alpha[i]>10)assert.ok(Math.hypot(i%n+.5-n/2,Math.floor(i/n)+.5-n/2)<=n*33/108,dir);
    }
  }
});
test('launch screens are centered and the iOS logo has a consistent point size',async()=>{
  const dir=ios+'/Splash.imageset';
  const images=JSON.parse(await fs.readFile(dir+'/Contents.json')).images;
  assert.deepEqual(images.map(i=>i.scale).sort(),['1x','2x','3x']);
  for(const image of images){
    const size=112*parseInt(image.scale,10);
    await check(dir+'/'+image.filename,size,size,true);
  }
  assert.match(await fs.readFile('ios/App/App/Base.lproj/LaunchScreen.storyboard','utf8'),/contentMode="center".*image="Splash"/);
  assert.match(await fs.readFile(res+'/values/styles.xml','utf8'),/windowSplashScreenAnimatedIcon">@mipmap\/ic_launcher_foreground/);
  for(const dir of (await fs.readdir(res)).filter(d=>/^drawable(-port-|-land-|$)/.test(d))){
    const path=res+'/'+dir+'/splash.png';
    const meta=await sharp(path).metadata();
    assert.ok(meta.width>0&&meta.height>0);
    if(dir.includes('land'))assert.ok(meta.width>meta.height);
    if(dir.includes('port'))assert.ok(meta.height>meta.width);
  }
});
test('store preview sets have four portrait captures each',async()=>{
  for(const [dir,[w,h]] of Object.entries({android:[1080,1920],iphone:[1320,2868],ipad:[2064,2752]})){
    for(const name of ['01-study','02-discover','03-flashcard','04-choice']){
      await check('release/previews/'+dir+'/'+name+'.jpg',w,h,false);
    }
  }
});
