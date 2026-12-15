// Production-only readiness probe. No registration, delete, login or user data.
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {origin,indexPath,validateCatalog} from '../src/mobile/catalog-data.mjs';

const project='https://mhegdrwpqtemmsxemyql.supabase.co';
const check=(ok,name)=>{if(!ok)throw Error('Mobile service check failed: '+name)};
export async function verifyServices(auth,request=fetch){
  const key=auth.match(/dn="https:\/\/mhegdrwpqtemmsxemyql\.supabase\.co",fn="(sb_publishable_[\w-]+)"/)?.[1];
  check(key,'packaged public Auth configuration');
  const probe=async(url,options={})=>{
    const result=await request(url,{...options,signal:AbortSignal.timeout(12000),redirect:'error'});
    check(result.ok,url+' HTTP '+result.status);
    return result;
  };
  const settings=await probe(project+'/auth/v1/settings',{headers:{apikey:key}});
  check((await settings.json()).external?.email===true,'Supabase password provider');
  for(const client of ['https://localhost','capacitor://localhost']){
    for(const action of ['register','delete-account']){
      const headers=action==='register'?['content-type']:['content-type','authorization'];
      const result=await probe(origin+'api/'+action,{method:'OPTIONS',headers:{
        Origin:client,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':headers.join(', ')
      }});
      const allowed=name=>(result.headers.get('access-control-allow-'+name)||'').toLowerCase().split(',').map(x=>x.trim());
      check(allowed('origin').includes(client)&&allowed('methods').includes('post')&&
        headers.every(field=>allowed('headers').includes(field)),action+' CORS '+client);
    }
    const index=await probe(origin+indexPath,{headers:{Origin:client}});
    check(['*',client].includes(index.headers.get('access-control-allow-origin')),'catalog CORS '+client);
    validateCatalog(await index.json());
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  await verifyServices(await readFile('dist/assets/vocabox-account.js','utf8'));
  console.log('Public Auth settings, mobile API preflights and catalog available. Account flows still need staging tests.');
}
