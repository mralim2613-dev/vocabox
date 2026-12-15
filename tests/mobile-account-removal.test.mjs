import test from 'node:test';
import assert from 'node:assert/strict';
import removeSelf from '../web-release/api/delete-account.js';

const id='00000000-0000-4000-a000-000000000001';
const headers={origin:'https://localhost',authorization:'Bearer test-token'};
async function send(options={}){
  const res={headers:{},setHeader(k,v){this.headers[k]=v},
    status(n){this.statusCode=n;return this},json(data){this.body=data},end(){}};
  await removeSelf({method:'POST',headers,body:{confirm:'DELETE_SELF'},...options},res);
  return res;
}
function mock(t,fetch){
  const original=process.env.SUPABASE_SECRET_KEY;
  process.env.SUPABASE_SECRET_KEY='test-server-key';
  t.after(()=>{if(original===undefined)delete process.env.SUPABASE_SECRET_KEY;
    else process.env.SUPABASE_SECRET_KEY=original});
  return t.mock.method(globalThis,'fetch',fetch);
}
test('only native origins and explicit self-removal requests proceed',async t=>{
  const fn=mock(t,()=>{throw Error()});
  for(const origin of ['https://localhost','capacitor://localhost']){
    const response=await send({method:'OPTIONS',headers:{origin}});
    assert.equal(response.statusCode,204);
    assert.equal(response.headers['Access-Control-Allow-Origin'],origin);
  }
  assert.equal((await send({headers:{...headers,origin:'null'}})).statusCode,403);
  assert.equal((await send({method:'GET'})).statusCode,405);
  assert.equal((await send({headers:{origin:headers.origin}})).statusCode,401);
  assert.equal((await send({body:{confirm:'DELETE_SELF',id}})).statusCode,400);
  assert.equal((await send({body:{}})).statusCode,400);
  assert.equal(fn.mock.callCount(),0);
});
test('no deletion on expired session or missing identity',async t=>{
  const fn=mock(t,()=>Response.json({},{status:401}));
  assert.equal((await send()).statusCode,401);
  fn.mock.mockImplementation(()=>Response.json({id:'bad'}));
  assert.equal((await send()).statusCode,401);
  assert.equal(fn.mock.callCount(),2);
  assert.ok(fn.mock.calls.every(x=>x.arguments[0].endsWith('/auth/v1/user')));
});
test('only the verified user is removed and upstream failures do not acknowledge success',async t=>{
  let ok=false;
  const fn=mock(t,url=>url.endsWith('/user')?Response.json({id}):Response.json({},{status:ok?200:500}));
  assert.equal((await send()).statusCode,503);
  ok=true;
  assert.deepEqual((await send()).body,{ok:true,id});
  const calls=fn.mock.calls;
  assert.equal(calls[2].arguments[1].headers.authorization,headers.authorization);
  const [url,opts]=calls[3].arguments;
  assert.equal(url,'https://mhegdrwpqtemmsxemyql.supabase.co/auth/v1/admin/users/'+id);
  assert.equal(opts.method,'DELETE');
  assert.deepEqual(opts.headers,{apikey:'test-server-key'});
});
