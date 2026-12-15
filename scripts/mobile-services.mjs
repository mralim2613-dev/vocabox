// A test build must never silently inherit a production account or catalog.
const live='mhegdrwpqtemmsxemyql';
const site='https://vocaboxmd.vercel.app';
export function serviceConfig(env=process.env){
  const mode=env.VOCABOX_TARGET||'production';
  const profile=env.EAS_BUILD_PROFILE;
  if(!['production','staging'].includes(mode)||
    (profile==='production'&&mode!=='production')||
    (['preview','simulator'].includes(profile)&&mode!=='staging'))throw Error('Wrong mobile service target');
  if(mode==='production')return null;
  const {VB_STAGE_REF:ref,VB_STAGE_KEY:key,VB_STAGE_ORIGIN:origin}=env;
  if(!/^[a-z]{20}$/.test(ref||'')||ref===live||
    !/^sb_publishable_[A-Za-z0-9_-]{20,}$/.test(key||'')||
    !/^https:\/\/[a-z0-9-]*stag(?:e|ing)[a-z0-9-]*\.(?:vercel\.app|invalid)$/.test(origin||'')||
    (profile&&origin.endsWith('.invalid')))throw Error('Separate VB_STAGE_REF, VB_STAGE_KEY and VB_STAGE_ORIGIN required');
  return {ref,key,origin};
}
export function adaptServices(text,config){
  if(!config)return text;
  return text.replaceAll(live,config.ref).replaceAll(site,config.origin)
    .replace(/sb_publishable_[A-Za-z0-9_-]{20,}/g,config.key);
}
