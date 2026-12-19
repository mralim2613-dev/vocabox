module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  if (req.method !== 'GET') return res.status(405).end();
  const number = process.env.VB_WHATSAPP_NUMBER;
  if (!/^[1-9][0-9]{7,14}$/.test(number || '')) {
    return res.status(503).send('WhatsApp əlaqəsi hazırda əlçatan deyil.');
  }
  const ref = req.query?.ref;
  const code = typeof ref === 'string' && /^[a-f0-9]{12}$/.test(ref) ? ' (Vocabox ' + ref + ')' : '';
  const url = new URL('https://wa.me/' + number);
  url.searchParams.set('text', 'Salam! Vocabox-a erkən giriş üçün qoşulmaq istəyirəm.' + code);
  res.setHeader('Location', url.href);
  return res.status(302).end();
};
