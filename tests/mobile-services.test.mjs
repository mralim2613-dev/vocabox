import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {serviceConfig,adaptServices} from '../scripts/mobile-services.mjs';
import authTarget from '../web-release/api/_auth-target.js';

const stage={VOCABOX_TARGET:'staging',VB_STAGE_REF:'abcdefghijklmnopqrst',
  VB_STAGE_KEY:'sb_publishable_test_only_1234567890',VB_STAGE_ORIGIN:'https://vocabox-stage.vercel.app'};
const live='mhegdrwpqtemmsxemyql';

test('preview and simulator require a distinct staging configuration',async()=>{
  const {build}=JSON.parse(await readFile('eas.json'));
  for(const profile of ['preview','simulator']){
    assert.equal(build[profile].env.VOCABOX_TARGET,'staging');
    assert.throws(()=>serviceConfig({EAS_BUILD_PROFILE:profile}));
    for(const override of [{VB_STAGE_REF:live},{VB_STAGE_KEY:'sb_secret_dummy'},
      {VB_STAGE_ORIGIN:'https://vocaboxmd.vercel.app'},{VB_STAGE_ORIGIN:'https://vocabox-stage.invalid'}])
      assert.throws(()=>serviceConfig({...stage,EAS_BUILD_PROFILE:profile,...override}));
    assert.equal(serviceConfig({...stage,EAS_BUILD_PROFILE:profile}).ref,stage.VB_STAGE_REF);
  }
  assert.throws(()=>serviceConfig({...stage,EAS_BUILD_PROFILE:'production'}));
  assert.equal(serviceConfig(build.production.env),null);
});
test('staging rewrites registration, Auth key, session namespace and deletion',async()=>{
  const files=['web-release/assets/vocabox-account.js','src/mobile/account-settings.mjs','src/mobile/catalog-data.mjs'];
  for(const file of files){
    const original=await readFile(file,'utf8');
    assert.equal(adaptServices(original,null),original);
    const result=adaptServices(original,serviceConfig(stage));
    assert.ok(!result.includes(live)&&!result.includes('vocaboxmd.vercel.app'));
    if(file.endsWith('vocabox-account.js'))assert.ok(result.includes(stage.VB_STAGE_KEY));
    if(file.endsWith('.mjs'))assert.ok(result.includes(stage.VB_STAGE_ORIGIN));
  }
});
test('Vercel previews never inherit the production service secret',()=>{
  const preview={VERCEL_ENV:'preview',SUPABASE_SECRET_KEY:'production-only'};
  assert.equal(authTarget(preview),null);
  assert.equal(authTarget({...preview,VB_STAGE_REF:live,VB_STAGE_SECRET:'test'}),null);
  const isolated=authTarget({...preview,...stage,VB_STAGE_SECRET:'test'});
  assert.equal(isolated.secret,'test');
  assert.equal(isolated.base,'https://'+stage.VB_STAGE_REF+'.supabase.co/auth/v1');
  assert.equal(authTarget({...preview,VERCEL_ENV:'production'}).secret,'production-only');
});
