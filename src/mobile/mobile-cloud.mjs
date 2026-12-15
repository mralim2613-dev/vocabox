import {clientStore,flushClient,reloadClient} from './sqlite-store.mjs';
import {mergeStudy} from './merge-study.mjs';

const table='vocabox_account_state';
const snapshotKey=id=>'vocabox.sales.v1.auth.'+id;
const revisionKey=id=>'vocabox.cloud-revision.'+id;
const timeout=()=>AbortSignal.timeout(10000);
const parse=s=>s?JSON.parse(s):null;
function receipt(){
  if(crypto.randomUUID)return crypto.randomUUID();
  return Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>b.toString(16).padStart(2,'0')).join('');
}

export function transport(client,id){
  return {
    async read(after=0){
      let query=client.from(table).select('revision,snapshot').eq('user_id',id);
      // A foreground check should not download an unchanged multi-MB profile.
      if(after)query=query.gt('revision',after);
      const {data,error}=await query.abortSignal(timeout()).maybeSingle();
      if(error)throw error;
      if(data&&(!data.snapshot||!Number.isSafeInteger(data.revision)||data.revision<1))
        throw Error('Invalid server revision');
      return data||{revision:after,snapshot:null};
    },
    async write(snapshot,expected){
      const revision=expected+1, rows=client.from(table);
      const request=expected===0?rows.insert({user_id:id,snapshot,revision}):
        rows.update({snapshot,revision}).eq('user_id',id).eq('revision',expected);
      const {data,error}=await request.select('revision').abortSignal(timeout()).maybeSingle();
      if(error?.code==='23505')return false;
      if(error)throw error;
      return data?.revision===revision;
    }
  };
}

// One flight per account. Persist the attempted snapshot before POST/PATCH so
// that a lost response (even across restarts) cannot replay the same reviews.
export async function reconcile({id,store,api,app,alive,flush=flushClient}){
  const key=snapshotKey(id),rev=revisionKey(id);
  const get=s=>store.getItem(rev+s);
  const set=(s,value)=>value==null?store.removeItem(rev+s):store.setItem(rev+s,value);
  const markBase=(n,raw)=>{
    set('',String(n));set('.base',raw);set('.flight',null);
  };
  for(let round=0;round<4;round++){
    await flush();
    if(!alive())return 'cancelled';
    const after=(!get('.pending')&&!get('.flight')&&store.getItem(key))?Number(get(''))||0:0;
    const {revision,snapshot}=await api.read(after);
    if(!alive())return 'cancelled';
    const flight=parse(get('.flight'));
    if(flight && Array.isArray(snapshot?.syncReceipts) && snapshot.syncReceipts.includes(flight.token)){
      markBase(flight.revision,flight.raw);
      if(store.getItem(key)===flight.raw)set('.pending',null);
      await flush();
      if(!alive())return 'cancelled';
    }
    const n=Number(get(''))||0;
    if(revision<n)return 'conflict';
    const raw=store.getItem(key);
    const dirty=get('.pending')==='1'||(!n && !!raw && !get('.base'));
    if(!dirty && revision===n && (raw||!snapshot)){
      if(raw && !get('.base'))set('.base',raw);
      await flush();
      return 'synced';
    }
    if(dirty&&!raw)return 'conflict';
    if(snapshot && revision!==n){
      if(!app.idle())return 'busy';
      const base=get('.base');
      const current=parse(raw);
      let prepared;
      try{
        prepared=await app.prepare(current,snapshot,base?parse(base):(n||!get('.pending'))?undefined:null,dirty);
      }catch{return 'conflict'}
      if(!alive())return 'cancelled';
      if(!app.idle()||store.getItem(key)!==raw)return 'busy';
      // Validate before touching either copy. The merged view, baseline and
      // queue marker are committed by the same SQLite transaction.
      if(dirty)set('.recovery',JSON.stringify({local:current,remote:snapshot}));
      store.setItem(key,prepared.raw);
      markBase(revision,JSON.stringify(snapshot));
      set('.pending',dirty?'1':null);
      prepared.apply();
      await flush();
      if(!alive())return 'cancelled';
      if(!dirty)return 'synced';
    }
    if(!dirty)return 'synced';
    const candidate=store.getItem(key);
    const token=receipt();
    const receipts=Array.isArray(snapshot?.syncReceipts)?snapshot.syncReceipts.filter(v=>typeof v==='string'&&v.length===36):[];
    const outgoing={...JSON.parse(candidate),syncReceipts:[...receipts.slice(-31),token]};
    set('.flight',JSON.stringify({raw:candidate,token,revision:revision+1}));
    await flush();
    if(!alive())return 'cancelled';
    if(!await api.write(outgoing,revision))continue;
    if(!alive())return 'cancelled';
    markBase(revision+1,candidate);
    if(store.getItem(key)===candidate)set('.pending',null);
    await flush();
    return get('.pending')?'pending':'synced';
  }
  return 'pending';
}

export function connectAccountStorage(client,auth){
  let recovery;
  let resolveReady,owner,active,app,timer,running,again=false,retries=0;
  const ready=new Promise(resolve=>{resolveReady=resolve});
  const alive=()=>!!owner&&owner===active;
  const status=text=>{
    const node=document.getElementById('accountStorageStatus');
    if(node)node.textContent=text;
    if(recovery)recovery.hidden=!clientStore().getItem(revisionKey(owner)+'.recovery');
  };
  const schedule=ms=>{
    clearTimeout(timer);
    if(alive()&&app)timer=setTimeout(flush,ms);
  };
  auth.onAuthStateChange((event,session)=>{
    const id=session?.user?.id||null;
    if(event==='INITIAL_SESSION'){
      owner=active=id;
      resolveReady(id);
    }else if(owner!==undefined&&id!==active){
      active=id;clearTimeout(timer);void reloadClient();
    }else if(event==='TOKEN_REFRESHED')schedule(100);
  });
  const offline=()=>status('Oflayn rejim. İnternetə qoşulduqda dəyişikliklər göndəriləcək.');
  function save(id){
    if(!alive()||owner!==id)return;
    clientStore().setItem(revisionKey(id)+'.pending','1');
    if(!navigator.onLine)offline();
    else status('Dəyişikliklər göndərilməyi gözləyir.');
    schedule(600);
  }
  async function sync(){
    if(!navigator.onLine){offline();schedule(30000);return}
    status('Sinxronlaşdırılır…');
    try{
      const result=await reconcile({id:owner,store:clientStore(),api:transport(client,owner),alive,app});
      if(!alive())return;
      if(result==='synced'){
        retries=0;
        status('Dəyişikliklər sinxronlaşdırıldı.');
        schedule(90000);
      }else if(result==='conflict'){
        status('Nüsxələri təhlükəsiz birləşdirmək mümkün olmadı. Yerli nüsxəni endir və yenidən yoxla.');
      }else{
        status(result==='busy'?'Məşq və ya redaktə bitdikdə yenilənəcək.':'Dəyişikliklər gözləyir.');
        schedule(result==='busy'?5000:1800);
      }
    }catch(error){
      if(!alive())return;
      if(error.code==='23514'||error.status===413){
        status('Bulud nüsxəsi ölçü həddini keçə bilər. Məlumat cihazda qalır. Ehtiyat nüsxə endir.');
        return;
      }
      status('Sinxronizasiya alınmadı. Dəyişikliklər yenidən göndəriləcək.');
      schedule(Math.min(60000,1500*2**Math.min(retries++,6)));
    }
  }
  async function flush(){
    if(!alive()||!app)return;
    if(running){again=true;return running}
    clearTimeout(timer);
    running=sync().finally(()=>{
      running=null;
      if(again){again=false;schedule(100)}
    });
    return running;
  }
  function mount(adapter){
    if(!alive())return;
    app=adapter;
    const button=document.createElement('button');
    button.type='button';button.className='small';button.id='syncMobileNow';
    button.textContent='İndi sinxronlaşdır';
    button.onclick=()=>void flush();
    recovery=document.createElement('details');
    const title=document.createElement('summary');
    title.textContent='Son birləşmədən əvvəlki nüsxələr';
    recovery.append(title);
    for(const [side,label] of [['local','Cihaz nüsxəsini endir'],['remote','Bulud nüsxəsini endir']]){
      const download=document.createElement('button');
      download.className='small';download.type='button';download.textContent=label;
      download.onclick=()=>{
        if(!alive())return;
        const versions=parse(clientStore().getItem(revisionKey(owner)+'.recovery'));
        if(versions)app.download(side,versions[side]);
      };
      recovery.append(download);
    }
    document.getElementById('accountStorageStatus')?.after(button,recovery);
    void flush();
  }
  addEventListener('online',()=>schedule(80));
  addEventListener('offline',()=>{if(alive()){offline();schedule(30000)}});
  addEventListener('focus',()=>schedule(250));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(100)});
  function stop(){
    active=null;
    clearTimeout(timer);
  }
  return {ready,mount,save,flush,stop};
}

export function prepareSnapshot({expand,encode,apply},local,remote,base,dirty){
  const other=expand(remote);
  const state=dirty?mergeStudy(expand(local),other,base?expand(base):base):other;
  const raw=encode(state);
  const checked=expand(JSON.parse(raw));
  return {raw,apply:()=>apply(checked,raw)};
}
