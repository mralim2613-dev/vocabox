const { timingSafeEqual } = require('node:crypto');
const authTarget = require('./_auth-target.js');

function rpc(target, name, body) {
  return fetch(new URL('/rest/v1/rpc/' + name, target.base), {
    method: 'POST',
    headers: {
      apikey: target.secret,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
}

function ownerAuthorized(req) {
  const key = process.env.VB_ANALYTICS_KEY;
  if (!key) return false;
  const expected = Buffer.from('Bearer ' + key);
  const actual = Buffer.from(req.headers.authorization || '');
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

module.exports = { authTarget, rpc, ownerAuthorized };
