import {mergePractice,settings} from '../practice.mjs';

const keys=(...maps)=>new Set(maps.flatMap(m=>Object.keys(m||{})));
const union=(a=[],b=[])=>[...new Set([...a,...b])];
const stamps=(a,b)=>Object.fromEntries([...keys(a,b)].map(k=>[k,Math.max(a?.[k]||0,b?.[k]||0)]));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const choose=(a,b,base,preferA)=>same(a,base)?b:same(b,base)?a:preferA?a:b;
const byId=rows=>new Map((rows||[]).map(v=>[v.id,v]));
const clamp=(level,max)=>Math.min(max,Math.max(1,level));

function combineProgress(a,b,base,max,known){
  const latest=(a?.last||0)>(b?.last||0)?a:b||a;
  const p={...latest};
  if(a && b && known){
    const reviews=base?.reviews||0, correct=base?.correct||0;
    const deltas=[a,b].map(row=>({count:row.reviews-reviews,hits:row.correct-correct}));
    if(deltas.every(d=>d.count>=0 && d.hits>=0 && d.count>=d.hits)){
      p.reviews=a.reviews+b.reviews-reviews;
      p.correct=a.correct+b.correct-correct;
      // The most recent device knows its own ordering and boundary clamping.
      // Replay only the net contribution of the other device.
      if(deltas.every(d=>d.count>0)){
        const other=deltas[latest===a?1:0];
        p.level=latest.level+2*other.hits-other.count;
      }
    }
  }
  p.level=clamp(p.level,max);
  const seenAt=Math.max(a?.seenAt||0,b?.seenAt||0);
  if(seenAt)p.seenAt=seenAt;
  return p;
}

// Inputs are fully expanded, validated app states, never sparse catalog patches.
// undefined base = pre-upgrade dirty device whose common revision is unavailable.
// null base = two devices independently started with a new account.
export function mergeStudy(local,remote,base){
  const out={...remote,...local};
  out.practice=mergePractice(local.practice,remote.practice);
  if(base?.practice){
    const before=settings(base.practice);
    const left=settings(local.practice),right=settings(remote.practice);
    const preferLocal=left.changed>right.changed;
    const count=choose(left.rules.length,right.rules.length,before.rules.length,preferLocal);
    out.practice.rules=Array.from({length:count},(_,i)=>{
      const a=left.rules[i],b=right.rules[i],prior=before.rules[i];
      if(!a||!b)return a||b;
      return Object.fromEntries(['days','percent'].map(k=>[k,choose(a[k],b[k],prior?.[k],preferLocal)]));
    });
    const hidden=new Set(before.hidden);
    out.practice.hidden=union(left.hidden,right.hidden).filter(id=>
      choose(left.hidden.includes(id),right.hidden.includes(id),hidden.has(id),preferLocal));
  }
  out.modified=stamps(local.modified,remote.modified);
  out.deleted=stamps(local.deleted,remote.deleted);
  for(const field of ['decks','items']){
    const left=byId(local[field]),right=byId(remote[field]),before=byId(base?.[field]);
    const rows=[];
    for(const id of new Set([...left.keys(),...right.keys()])){
      const key=field+':'+id;
      if(out.deleted[key] && out.deleted[key]>=(out.modified[key]||0))continue;
      const a=left.get(id),b=right.get(id),prior=before.get(id);
      if(!a||!b){rows.push(a||b);continue}
      const preferA=(local.modified?.[key]||0)>(remote.modified?.[key]||0);
      const row={...choose(a,b,prior,preferA)};
      // Preserve independent edits, e.g. move on one device and rename on another.
      if(prior)for(const k of keys(a,b,prior)){
        const value=choose(a[k],b[k],prior[k],preferA);
        if(value===undefined)delete row[k];else row[k]=value;
      }
      rows.push(row);
    }
    out[field]=rows;
  }
  const decks=new Set(out.decks.map(d=>d.id));
  out.items=out.items.filter(item=>decks.has(item.deckId));
  const progress=[],saved=[];
  for(const {id} of out.items){
    const a=local.progress?.[id],b=remote.progress?.[id];
    if(a||b)progress.push([id,combineProgress(a,b,base?.progress?.[id],out.practice.rules.length,base!==undefined)]);
    const x=local.savedCards?.[id]||0,y=remote.savedCards?.[id]||0;
    if(x||y)saved.push([id,Math.abs(x)>Math.abs(y)?x:y]);
  }
  out.progress=Object.fromEntries(progress);
  out.savedCards=Object.fromEntries(saved);
  out.licenses=[...new Map([...local.licenses||[],...remote.licenses||[]].map(l=>[l.resource+'|'+l.text,l])).values()];
  out.appliedBundles=union(local.appliedBundles,remote.appliedBundles);
  out.loadedLanguages=union(local.loadedLanguages,remote.loadedLanguages);
  for(const id of Object.keys(out.practice.sessions))if(!decks.has(id))delete out.practice.sessions[id];
  return out;
}
