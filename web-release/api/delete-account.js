// Only the verified session determines which account can be removed.
const origins = new Set(['https://localhost', 'capacitor://localhost']);
const base = 'https://mhegdrwpqtemmsxemyql.supabase.co/auth/v1';
module.exports = async function removeSelf(req, res) {
  const fail = status => res.status(status).json({ok:false});
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'Origin');
  const origin = req.headers.origin;
  if (!origins.has(origin)) return fail(403);
  res.setHeader('Access-Control-Allow-Origin', origin);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    return res.status(204).end();
  }
  if (req.method !== 'POST') return fail(405);
  const authorization = req.headers.authorization;
  if (!/^Bearer [^\s]+$/.test(authorization)) return fail(401);
  if (req.body?.confirm !== 'DELETE_SELF' || Object.keys(req.body).length !== 1) return fail(400);
  const apikey = process.env.SUPABASE_SECRET_KEY;
  if (!apikey) return fail(503);
  try {
    const signal = AbortSignal.timeout(9000);
    const user = await fetch(base+'/user', {
      headers:{apikey,authorization}, redirect:'error', signal
    });
    if (!user.ok) return fail([401,403].includes(user.status)?401:503);
    const {id} = await user.json();
    if (typeof id !== 'string' || !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id)) return fail(401);
    const result = await fetch(base+'/admin/users/'+id, {
      method:'DELETE',headers:{apikey},redirect:'error',signal
    });
    if (result.ok) return res.status(200).json({ok:true,id});
  } catch { /* Never log credentials or upstream bodies. */ }
  return fail(503);
};
