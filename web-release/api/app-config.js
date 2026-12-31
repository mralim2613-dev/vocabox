module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
  if (req.method !== 'GET') return res.status(405).end();
  const stage = ['preview', 'development'].includes(process.env.VERCEL_ENV);
  const production = 'mhegdrwpqtemmsxemyql';
  const ref = stage ? process.env.VB_STAGE_REF : production;
  const publishableKey = stage ? process.env.VB_STAGE_PUBLISHABLE_KEY : 'sb_publishable_Ox0qNdr4xuGdmMOeU-h4Vg_jIqU0Vji';
  const config = /^[a-z]{20}$/.test(ref || '') && publishableKey && (!stage || ref !== production)
    && /^sb_publishable_[a-zA-Z0-9_-]+$/.test(publishableKey)
    ? { project: 'https://' + ref + '.supabase.co', publishableKey }
    : null;
  return res.status(200).send('window.vocaboxAccountConfig = ' + JSON.stringify(config) + ';');
};
