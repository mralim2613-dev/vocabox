// Local-only test adapter for the Supabase gateway and Vercel request/response API.
import {createServer} from 'node:http';
import {createHmac} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import register from '../../web-release/api/register.js';
import remove from '../../web-release/api/delete-account.js';
const ref='abcdefghijklmnopqrst';
assert.equal(process.env.VB_STAGE_REF,ref);
assert.equal(process.env.VERCEL_ENV,'preview');
const jwt=value=>Buffer.from(JSON.stringify(value)).toString('base64url');
const data=jwt({alg:'HS256',typ:'JWT'})+'.'+jwt({role:'service_role',exp:Math.floor(Date.now()/1000)+900});
const secret=data+'.'+createHmac('sha256',process.env.GOTRUE_JWT_SECRET).update(data).digest('base64url');
process.env.VB_STAGE_SECRET=secret;
const local='http://127.0.0.1:';
const nativeFetch=globalThis.fetch;
globalThis.fetch=async(url,options)=>{
  const target=new URL(url);
  assert.equal(target.origin,'https://'+ref+'.supabase.co');
  assert.ok(target.pathname.startsWith('/auth/v1/'));
  assert.equal(options.headers.apikey,secret);
  return nativeFetch(local+55433+target.pathname.slice(8),{...options,headers:{
    ...options.headers,authorization:options.headers.authorization||'Bearer '+secret
  }});
};
createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,local+55435);
  const chunks=[];
  for await(const part of req)chunks.push(part);
  const body=chunks.length?Buffer.concat(chunks):undefined;
  if(['/api/register','/api/delete-account'].includes(url.pathname)){
    req.body=body?JSON.parse(body):{};
    res.status=n=>{res.statusCode=n;return res};
    res.json=value=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(value))};
    return await (url.pathname==='/api/register'?register:remove)(req,res);
  }
  if(/^\/catalog\/(mobile-v1|films\/[a-z0-9-]+)\.json$/.test(url.pathname)){
    res.setHeader('Content-Type','application/json');
    return res.end(await readFile('web-release'+url.pathname));
  }
  const auth=url.pathname.startsWith('/auth/v1/');
  if(!auth&&!url.pathname.startsWith('/rest/v1/'))return res.writeHead(404).end();
  const headers={};
  for(const key of ['authorization','content-type','accept','prefer','accept-profile','content-profile','range'])
    if(req.headers[key])headers[key]=req.headers[key];
  const result=await nativeFetch(local+(auth?55433:55434)+url.pathname.slice(8)+url.search,
    {headers,body,method:req.method,redirect:'error'});
  res.statusCode=result.status;
  for(const key of ['content-type','content-range'])if(result.headers.has(key))res.setHeader(key,result.headers.get(key));
  res.end(Buffer.from(await result.arrayBuffer()));
 }catch(e){console.error('Local adapter error',e.name);res.writeHead(500).end()}
}).listen(55435,'127.0.0.1');
