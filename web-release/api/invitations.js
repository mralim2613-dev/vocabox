const { authTarget, rpc, ownerAuthorized } = require('./_early-access.js');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!ownerAuthorized(req)) return res.status(401).json({ code: 'unauthorized' });
  const { action, reference } = req.body || {};
  if (!['message', 'invite'].includes(action) || (reference !== null &&
      (typeof reference !== 'string' || !/^[a-f0-9]{12}$/.test(reference))) ||
      (action === 'message' && reference === null)) return res.status(400).json({ code: 'invalid_reference' });
  const target = authTarget();
  if (!target) return res.status(503).end();
  try {
    const response = await rpc(target, action === 'invite' ? 'vocabox_issue_invite' : 'vocabox_whatsapp_lead', {
      p_ref: reference,
    });
    if (response.ok) {
      const result = await response.json();
      if (!result) return res.status(404).json({ code: 'reference_not_found' });
      return res.status(200).json(action === 'invite' ? { token: result } : { ok: true });
    }
  } catch {
    // Storage availability is reflected by the HTTP status.
  }
  return res.status(503).end();
};
