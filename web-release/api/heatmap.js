const { authTarget, rpc, ownerAuthorized } = require('./_early-access.js');

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).end();
  if (!ownerAuthorized(req)) return res.status(401).json({ code: 'unauthorized' });
  const target = authTarget();
  if (!target) return res.status(503).end();
  const device = req.query?.device;
  const days = Number(req.query?.days || 7);
  if (!['mobile', 'desktop'].includes(device) || ![1, 7, 30].includes(days)) return res.status(400).end();
  try {
    const response = await rpc(target, 'vocabox_landing_report', { p_device: device, p_days: days });
    if (response.ok) return res.status(200).json(await response.json());
  } catch {
    // Storage availability is reflected by the HTTP status.
  }
  return res.status(503).end();
};
