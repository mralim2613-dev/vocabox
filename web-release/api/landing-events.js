const { authTarget, rpc } = require('./_early-access.js');
const sections = new Set(['top', 'upcoming', 'films', 'quiz', 'cards', 'leitner', 'music', 'dictionary', 'join']);
const ctas = new Set(['header', 'upcoming', 'join']);
const uuidPattern = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const validCell = n => Number.isInteger(n) && n >= 0 && n < 10;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin') return res.status(403).end();
  const { visit, device, kind, section, x, y } = req.body || {};
  if (typeof visit !== 'string' || !uuidPattern.test(visit) || !['mobile', 'desktop'].includes(device)) return res.status(400).end();
  const validKind = kind === 'click' ? sections.has(section) && validCell(x) && validCell(y)
    : x === -1 && y === -1 && ((kind === 'visit' && section === '') ||
      (kind === 'section_seen' && sections.has(section)) ||
      ((kind === 'cta_seen' || kind === 'cta_click') && ctas.has(section)));
  if (!validKind) return res.status(400).end();
  const target = authTarget();
  if (!target) return res.status(503).end();
  try {
    const response = await rpc(target, 'vocabox_landing_record', {
      p_visit: visit, p_device: device, p_kind: kind, p_section: section, p_x: x, p_y: y,
    });
    return res.status(response.ok ? 204 : 503).end();
  } catch {
    return res.status(503).end();
  }
};
