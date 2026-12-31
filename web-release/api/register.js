const { createHash } = require('node:crypto');
const { authTarget, rpc } = require('./_early-access.js');
const allowedOrigins = new Set([
  'https://vocaboxmd.vercel.app',
  'https://localhost',       // Android Capacitor
  'capacitor://localhost',   // iOS Capacitor
]);
const signupWindows = new Map();
const windowMs = 15 * 60 * 1000;
const usernamePattern = /^[a-z0-9_]{3,24}$/;

module.exports = async function register(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const origin = req.headers.origin;
  res.setHeader('Vary', 'Origin');
  const ownHost = process.env.VERCEL_URL;
  const configuredHost = process.env.VB_WEB_ORIGIN;
  const sameDeployment = (ownHost && origin === 'https://' + ownHost) ||
    (configuredHost && origin === configuredHost);
  if (!allowedOrigins.has(origin) && !sameDeployment) return res.status(403).json({ code: 'forbidden' });
  res.setHeader('Access-Control-Allow-Origin', origin);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ code: 'method_not_allowed' });
  }

  const { username, password, invite } = req.body || {};
  if (typeof username !== 'string' || !usernamePattern.test(username) ||
      typeof password !== 'string' || password.length < 8 ||
      Buffer.byteLength(password, 'utf8') > 72) {
    return res.status(400).json({ code: 'invalid_signup' });
  }

  if (typeof invite !== 'string' || !/^[a-f0-9]{64}$/.test(invite)) {
    return res.status(403).json({ code: 'invite_required' });
  }

  const {secret,base} = authTarget() || {};
  if (!secret) return res.status(503).json({ code: 'signup_unavailable' });

  const now = Date.now();
  for (const [ip, entry] of signupWindows) {
    if (now >= entry.expires) signupWindows.delete(ip);
  }
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  const entry = signupWindows.get(ip) || { count: 0, expires: now + windowMs };
  if (entry.count >= 5 || signupWindows.size >= 5000) {
    return res.status(429).json({ code: 'over_request_rate_limit' });
  }
  entry.count += 1;
  signupWindows.set(ip, entry);

  const target = { secret, base };
  try {
    const claim = await rpc(target, 'vocabox_claim_invite', { p_token: invite, p_username: username });
    if (!claim.ok) return res.status(503).json({ code: 'signup_unavailable' });
    const lease = await claim.json();
    if (!lease) return res.status(403).json({ code: 'invite_unavailable' });
    const finish = async outcome => {
      const result = await rpc(target, 'vocabox_finish_invite', {
        p_token: invite, p_lease: lease, p_outcome: outcome,
      });
      return result.ok && await result.json() === true;
    };
    const response = await fetch(base+'/admin/users', {
      method: 'POST',
      headers: { apikey: secret, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: `${username}@vocabox-account.example`,
        password,
        email_confirm: true,
        app_metadata: { vocabox_invite: createHash('sha256').update(invite).digest('hex') },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) {
      try {
        if (!await finish('created')) console.error('Created account could not be recorded for invitation');
      } catch {
        console.error('Created account could not be recorded for invitation');
      }
      return res.status(201).json({ ok: true });
    }
    const error = await response.json();
    if (error.code === 'email_exists' || error.code === 'user_already_exists') {
      await finish('conflict');
      return res.status(409).json({ code: 'username_taken' });
    }
    if (error.code === 'weak_password') {
      await finish('rejected');
      return res.status(400).json({ code: 'weak_password' });
    }
    if (response.status === 429) return res.status(429).json({ code: 'over_request_rate_limit' });
    console.error('Supabase registration failed', response.status, error.code);
  } catch {
    console.error('Supabase registration request failed');
  }
  return res.status(503).json({ code: 'signup_unavailable' });
};
