import {serviceConfig,adaptServices} from './mobile-services.mjs';
import {join,relative} from 'node:path';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const read=file=>fs.readFile(file,'utf8');
const pkg=JSON.parse(await read('package.json'));
const config=JSON.parse(await read('capacitor.config.json'));
const expo=JSON.parse(await read('app.json'));
assert.equal(config.appId,expo.expo.android.package,'Android package mismatch');
const variables=await read('android/variables.gradle');
assert.match(variables,/targetSdkVersion\s*=\s*36\b/);
assert.match(variables,/compileSdkVersion\s*=\s*36\b/);
assert.match(await read('android/build.gradle'),/gradle:8\.13\./);
assert.match(await read('android/gradle/wrapper/gradle-wrapper.properties'),/gradle-8\.14\.3-/);
const android=await read('android/app/build.gradle');
const project=await read('ios/App/App.xcodeproj/project.pbxproj');
const {version,android:play,ios:apple}=expo.expo;
assert.equal(version,pkg.version);
assert.equal(android.match(/versionName\s*=\s*"([^"]+)"/)?.[1],version);
assert.equal(android.match(/applicationId\s*=\s*"([^"]+)"/)?.[1],play.package);
assert.ok(Number.isSafeInteger(play.versionCode)&&play.versionCode>0);
assert.equal(Number(android.match(/versionCode\s*=\s*(\d+)/)?.[1]),play.versionCode);
assert.match(apple.buildNumber,/^[1-9]\d*$/);
for(const [field,value] of [['CURRENT_PROJECT_VERSION',apple.buildNumber],['MARKETING_VERSION',version]]){
 const values=[...project.matchAll(new RegExp(field+' = ([^;]+);','g'))].map(m=>m[1]);
 assert.ok(values.length>=2&&values.every(n=>n===value),field+' mismatch');
}
const plist=await read('ios/App/App/Info.plist');
assert.ok(plist.includes('$(CURRENT_PROJECT_VERSION)')&&plist.includes('$(MARKETING_VERSION)'));
// Android and iOS identifiers may differ: the original generic iOS ID was
// unavailable to the owner's Apple team. Check every native configuration.
const iosIds=[...project.matchAll(/PRODUCT_BUNDLE_IDENTIFIER = ([^;]+);/g)].map(match=>match[1]);
assert.ok(iosIds.length>0,'iOS bundle identifier missing');
for(const id of iosIds)assert.equal(id,expo.expo.ios.bundleIdentifier,'iOS bundle identifier mismatch');
assert.match(project,/IPHONEOS_DEPLOYMENT_TARGET = 15\.4;/);
assert.match(project,/SceneDelegate.swift in Sources/);
assert.match(project,/PrivacyInfo.xcprivacy in Resources/);
assert.match(await read('ios/App/App/Info.plist'),/UIApplicationSceneManifest/);
assert.match(await read('ios/App/App/PrivacyInfo.xcprivacy'),/C617\.1/);
assert.match(await read('ios/App/App/SceneDelegate.swift'),/SceneDelegateProxy.shared.scene/);
for(const name of ['core','android','ios','cli']) {
 const installed=JSON.parse(await read(`node_modules/@capacitor/${name}/package.json`));
 assert.equal(installed.version,'8.6.0',`${name} version`);
}
assert.equal(await read('ios/example.xcodeproj/xcshareddata/xcschemes/App.xcscheme'),await read('ios/App/App.xcodeproj/xcshareddata/xcschemes/App.xcscheme'),'Shared scheme mirror differs');
if(process.argv.includes('--assets')) {
 const files=(await fs.readdir('dist',{recursive:true,withFileTypes:true})).filter(f=>f.isFile());
 assert.ok(files.some(f=>f.name==='vocabox-account.js'));
 assert.ok(files.some(f=>f.name==='guide.js'));
 for(const name of ['navigation.js','navigation.css','reminders.mjs','account-settings.mjs']){
   assert.equal(await read('dist/assets/'+name),adaptServices(await read('src/mobile/'+name),serviceConfig()));
 }
 assert.match(await read('ios/App/Podfile'),/CapacitorApp'/);
 assert.match(await read('android/app/capacitor.build.gradle'),/capacitor-app'/);
 assert.ok(files.some(f=>f.name==='sqlite-store.mjs'));
 assert.match(await read('ios/App/Podfile'),/CapacitorCommunitySqlite/);
 assert.match(await read('android/app/capacitor.build.gradle'),/capacitor-community-sqlite/);
 assert.equal(await read('dist/assets/mobile-cloud.mjs'),await read('src/mobile/mobile-cloud.mjs'));
 assert.ok(files.some(f=>f.name==='merge-study.mjs'));
 assert.match(await read('ios/App/Podfile'),/CapacitorLocalNotifications/);
 assert.match(await read('android/app/capacitor.build.gradle'),/capacitor-local-notifications/);
 assert.match(await read('android/app/src/main/AndroidManifest.xml'),/SCHEDULE_EXACT_ALARM" tools:node="remove"/);
 assert.ok(files.some(f=>f.name==='remote-decks.mjs'));
 for(const dir of ['dist','android/app/src/main/assets/public','ios/App/App/public']){
   const catalog=await fs.readdir(join(dir,'catalog'));
   assert.ok(!catalog.includes('films')&&!catalog.includes('es.json'),dir+': unexpected bundled catalog');
 }
 const digest=async path=>createHash('sha256').update(await fs.readFile(path)).digest('hex');
 for(const target of ['android/app/src/main/assets/public','ios/App/App/public']) {
  for(const file of files){
   const name=relative('dist',join(file.parentPath,file.name));
   assert.equal(await digest(join(target,name)),await digest(join('dist',name)),target+': stale '+name);
  }
 }
 console.log('Verified '+files.length+' shared client files per native platform.');
}
console.log(`Native configuration OK: Android ${config.appId}, iOS ${expo.expo.ios.bundleIdentifier}, version ${pkg.version} (Android ${play.versionCode}, iOS ${apple.buildNumber}), Android API 36, iOS 15.4+, Capacitor 8.6.0.`);
