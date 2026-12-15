// Keep Vocabox's snapshot format identical to web backups and Supabase. No
// replacement of window.localStorage: credentials and unrelated keys stay outside.
const config = {database:'vocabox',readonly:false};
const base = 'vocabox.sales.v1';
const legacy = 'soz-qutusu.sales.v1';
const schema = `CREATE TABLE IF NOT EXISTS app_chunks (
  name TEXT NOT NULL, part INTEGER NOT NULL, total INTEGER NOT NULL,
  payload TEXT NOT NULL, PRIMARY KEY(name,part)
);`;

// Keep rows small for Android's CursorWindow and never split a surrogate pair.
function split(value) {
  if (value == null) return [];
  const chunks=[];
  for (let i=0; i<value.length;) {
    let end=Math.min(i+49152,value.length);
    if (end<value.length && /[\uD800-\uDBFF]/.test(value[end-1])) end--;
    chunks.push(value.slice(i,end));
    i=end;
  }
  return chunks.length ? chunks : [''];
}

async function read(plugin,name) {
  const {values}=await plugin.query({...config,statement:
    'SELECT part,total,payload FROM app_chunks WHERE name=? ORDER BY part',values:[name]});
  // Some iOS bridge versions include column metadata as the first row.
  if (values?.[0]?.ios_columns) values.shift();
  if (!Array.isArray(values)) throw Error('SQLite oxunmadı.');
  if (!values.length) return null;
  if (values.some((r,i)=>r.part!==i || r.total!==values.length || typeof r.payload!=='string'))
    throw Error('SQLite qeydi natamamdır.');
  return values.map(r=>r.payload).join('');
}

async function write(plugin,previous,changes) {
  const set=[];
  for (const [name,value] of changes) {
    const old=split(previous.get(name)), chunks=split(value);
    if (old.length>chunks.length) set.push({
      statement:'DELETE FROM app_chunks WHERE name=? AND part>=?',values:[name,chunks.length]});
    chunks.forEach((chunk,i)=>{
      if (old.length===chunks.length && old[i]===chunk) return;
      set.push({statement:'INSERT OR REPLACE INTO app_chunks(name,part,total,payload) VALUES(?,?,?,?)',
        values:[name,i,chunks.length,chunk]});
    });
  }
  if (!set.length) return;
  const result=await plugin.executeSet({...config,set,transaction:true,returnMode:'no',isSQL92:true});
  if (!(result?.changes?.changes>=0)) throw Error('SQLite yazısı tamamlanmadı.');
}

export async function createStore(plugin,storage,userId,onFailure=()=>{},onBusy=()=>{}) {
  await plugin.checkConnectionsConsistency({dbNames:[],openModes:[]});
  await plugin.createConnection({...config,encrypted:false,mode:'no-encryption',version:1});
  await plugin.open(config);
  await plugin.execute({...config,statements:schema,transaction:true,isSQL92:true});
  const key=userId ? base+'.auth.'+userId : base;
  const rev='vocabox.cloud-revision.'+userId;
  const names=[key,key+'.before-repair','vocabox.catalog.v1',...(userId?[rev,rev+'.pending',rev+'.base',rev+'.flight',rev+'.recovery']:[legacy])];
  const current=new Map(), incoming=new Map();
  for (const name of names) {
    const stored=await read(plugin,name);
    const original=storage.getItem(name);
    current.set(name,stored);
    if (stored===null && original!==null) incoming.set(name,original);
  }
  // Promote old guest data only within the guest profile. Account keys never fall back to it.
  if (!userId && current.get(key)===null && !incoming.has(key)) {
    const old=incoming.get(legacy)??current.get(legacy);
    if (old!==null) incoming.set(key,old);
  }
  if (incoming.size) {
    for (const name of [key,legacy]) if (incoming.has(name)) {
      const item=JSON.parse(incoming.get(name));
      if (!item || !Array.isArray(item.items)) throw Error('Köhnə yaddaş qeydi düzgün deyil.');
    }
    // Keep the first migrated snapshot in SQLite even if cloud restore later replaces it.
    const archive=key+'.migration';
    if (incoming.has(key) && await read(plugin,archive)===null) incoming.set(archive,incoming.get(key));
    await write(plugin,current,incoming);
    for (const [name,value] of incoming) {
      if (await read(plugin,name)!==value) throw Error('Köçürmə yoxlanmadı.');
      current.set(name,value);
    }
  }
  // A restart between COMMIT and cleanup is safe. Never discard a divergent original.
  for (const name of names) {
    const raw=storage.getItem(name);
    if (raw!==null && raw===current.get(name)) storage.removeItem(name);
  }
  const durable=new Map(current);
  let queue=new Map(), task, failure, closed=false;
  async function drain() {
    while (queue.size) {
      const changes=queue;
      queue=new Map();
      await write(plugin,durable,changes);
      for (const [name,value] of changes) durable.set(name,value);
    }
  }
  function change(name,value) {
    if (closed) throw Error("Hesab silinib.");
    if (failure) throw failure;
    if (name===key+'.probe') return;
    if (!current.has(name)) throw Error('Naməlum yaddaş açarı.');
    if (current.get(name)===value) return;
    current.set(name,value);
    queue.set(name,value);
    // Batch synchronous changes, including the pending cloud marker, in one transaction.
    if (!task) {
      onBusy(true);
      task=Promise.resolve().then(async()=>{
        try { do { await drain(); } while (queue.size); }
        catch (error) { failure=error; onFailure(error); }
        finally { task=undefined; if (!failure) onBusy(false); }
      });
    }
  }
  async function flush() {
    while (task) await task;
    if (failure) throw failure;
  }
  return {
    get saving(){return Boolean(task)},
    getItem:name=>current.get(name)??null,
    setItem:(name,value)=>change(name,String(value)),
    removeItem:name=>change(name,null),
    flush,
    async eraseAccount(id){
      if(!id||userId!==id)throw Error('Hesab uyğun deyil.');
      closed=true;
      while(task)await task;
      const keys=[...names.filter(n=>n!=='vocabox.catalog.v1'),key+'.migration'];
      await plugin.executeSet({transaction:true,...config,set:keys.map(name=>({
        statement:'DELETE FROM app_chunks WHERE name=?',values:[name]
      }))});
      for(const name of keys){
        current.delete(name);durable.delete(name);storage.removeItem(name);
      }
    },
    async reset(){
      await flush();
      const result=await plugin.run({...config,statement:'DELETE FROM app_chunks',values:[],transaction:true});
      if (!(result?.changes?.changes>=0)) throw Error('SQLite silinmədi.');
    }
  };
}

let active;
export const clientStore=()=>active??globalThis.localStorage;
export async function flushClient(){await active?.flush()}
export async function reloadClient(){
  try {await flushClient(); location.reload()} catch { /* keep the export available */ }
}
export async function openClient(core,userId,fail) {
  if (core.getPlatform()==='web') return globalThis.localStorage;
  const plugin=core.registerPlugin('CapacitorSQLite');
  active=await createStore(plugin,globalThis.localStorage,userId,fail,busy=>{
    const status=document.getElementById('storageStatus');
    if(status) status.textContent=busy?'Saxlanılır…':'Cihazda saxlanılıb';
  });
  return active;
}
export async function resetClient(){
  await active?.reset();
  const storage=globalThis.localStorage;
  for (const k of Object.keys(storage)) {
    if (k.startsWith(base)||k===legacy||k.startsWith('vocabox.session.')||
        k.startsWith('vocabox.cloud-revision.')) storage.removeItem(k);
  }
}
