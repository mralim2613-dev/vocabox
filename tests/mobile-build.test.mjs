import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {readAndValidateBuildConfigFromPathAsync} from '@expo/steps';
import {verifyServices} from '../scripts/verify-cloud-release.mjs';
const config=JSON.parse(await readFile('eas.json'));
const functions=['checkout','install_node_modules','inject_android_credentials','run_gradle',
 'configure_ios_credentials','generate_gymfile_from_template','run_fastlane','find_and_upload_build_artifacts'];
const externalFunctionIds=functions.map(f=>'eas/'+f);
for(const [profile,platform,ext] of [['production','android','aab'],['preview','android','apk'],
 ['production','ios','ipa'],['simulator','ios','app']]){
 test('EAS custom build: '+platform+' '+profile,async()=>{
  const target=config.build[profile][platform],prod=profile==='production';
  const {build:{steps}}=await readAndValidateBuildConfigFromPathAsync('.eas/build/'+target.config,{externalFunctionIds});
  const names=steps.map(s=>typeof s==='string'?s:Object.keys(s)[0]);
  const commands=steps.map(s=>s.run?.command).filter(Boolean);
  assert.deepEqual(names.slice(0,2),['eas/checkout','eas/install_node_modules']);
  assert.equal(names.at(-1),'eas/find_and_upload_build_artifacts');
  assert.ok(commands.includes('npm run release:prepare'));
  assert.equal(commands.includes('npm run verify:cloud'),prod);
  assert.equal(target.withoutCredentials===true,!prod);
  assert.ok(target.applicationArchivePath.endsWith('.'+ext));
  if(platform==='android'){
    assert.ok(commands.includes('bash scripts/eas-android-jdk.sh'));
    assert.equal(names.includes('eas/inject_android_credentials'),prod);
    assert.equal(steps.at(-2)['eas/run_gradle'].inputs.command,prod?':app:bundleRelease':':app:assembleDebug');
  }else{
    assert.equal(names.includes('eas/configure_ios_credentials'),prod);
    const gym=steps[names.indexOf('eas/generate_gymfile_from_template')]['eas/generate_gymfile_from_template'].inputs;
    assert.equal(gym.credentials,prod?'${ eas.job.secrets.buildCredentials }':undefined);
    assert.equal(gym.scheme,target.scheme);
    assert.equal(gym.build_configuration,target.buildConfiguration);
    assert.ok(commands.some(s=>s.includes('workspace("App/App.xcworkspace")')));
    assert.equal(names.at(-2),'eas/run_fastlane');
  }
 });
}
const auth=await readFile('web-release/assets/vocabox-account.js','utf8');
const catalog=await readFile('web-release/catalog/mobile-v1.json','utf8');
test('release probe reads public settings, catalog and both native preflights without writes',async()=>{
 const calls=[];
 await verifyServices(auth,async(url,{method='GET',headers})=>{
  calls.push(method);
  if(url.endsWith('/auth/v1/settings'))return Response.json({external:{email:true}});
  if(url.endsWith('/catalog/mobile-v1.json'))return new Response(catalog,{headers:{'access-control-allow-origin':'*'}});
  assert.equal(method,'OPTIONS');
  return new Response(null,{status:204,headers:{'access-control-allow-origin':headers.Origin,
    'access-control-allow-methods':'POST','access-control-allow-headers':'Authorization, Content-Type'}});
 });
 assert.deepEqual(calls,['GET','OPTIONS','OPTIONS','GET','OPTIONS','OPTIONS','GET']);
});
test('release probe rejects missing public configuration and failed native preflight',async()=>{
 await assert.rejects(verifyServices('',()=>assert.fail()),/configuration/);
 await assert.rejects(verifyServices(auth,async()=>Response.json({external:{email:true}})),/CORS/);
});
