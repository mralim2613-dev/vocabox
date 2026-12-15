// Preview deployments have separate credentials. Never use the production secret there.
module.exports=function authTarget(env=process.env){
  const prod='mhegdrwpqtemmsxemyql';
  const preview=env.VERCEL_ENV==='preview'||env.VERCEL_ENV==='development';
  const ref=preview?env.VB_STAGE_REF:prod;
  const secret=preview?env.VB_STAGE_SECRET:env.SUPABASE_SECRET_KEY;
  if(!secret||!/^[a-z]{20}$/.test(ref||'')||(preview&&ref===prod))return null;
  return {secret,base:'https://'+ref+'.supabase.co/auth/v1'};
};
