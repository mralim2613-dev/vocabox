import {test} from 'node:test';
import assert from 'node:assert/strict';
import register from '../web-release/api/register.js';

async function request(origin,method){
  const response={
    headers:{},setHeader(k,v){this.headers[k]=v},
    status(n){this.code=n;return this},end(){},json(obj){this.payload=obj}
  };
  await register({headers:{origin},method,body:{}},response);
  return response;
}
for(const origin of ['capacitor://localhost','https://localhost','https://vocaboxmd.vercel.app']){
  test('Registration preflight and input validation for '+origin,async()=>{
    const preflight=await request(origin,'OPTIONS');
    assert.equal(preflight.code,204);
    assert.equal(preflight.headers['Access-Control-Allow-Origin'],origin);
    assert.equal(preflight.headers['Access-Control-Allow-Methods'],'POST');
    const result=await request(origin,'POST');
    assert.equal(result.headers['Access-Control-Allow-Origin'],origin);
    assert.equal(result.code,400);
    assert.equal(result.payload.code,'invalid_signup');
    assert.equal((await request(origin,'GET')).code,405);
  });
}
test('Registration refuses unknown or opaque origins',async()=>{
  for(const origin of [undefined,'null','http://localhost','https://localhost.example.org']){
    for(const method of ['OPTIONS','POST']){
      const result=await request(origin,method);
      assert.equal(result.code,403);
      assert.equal(result.headers['Access-Control-Allow-Origin'],undefined);
    }
  }
});
