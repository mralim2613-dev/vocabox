import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createHash, randomUUID } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';

const require = createRequire(import.meta.url);
const register = require('../web-release/api/register.js');
const heatmap = require('../web-release/api/heatmap.js');
const whatsapp = require('../web-release/api/whatsapp.js');

function response() {
  return {
    headers: {},
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; },
    end() { return this; },
  };
}

test('the hosted account endpoint requires the server to claim an invitation before creating a user', async t => {
  const env = process.env;
  t.mock.method(globalThis, 'fetch', async (url, { body }) => {
    const path = new URL(url).pathname;
    calls.push([path, JSON.parse(body)]);
    if (path.endsWith('/vocabox_claim_invite')) return Response.json(valid ? lease : null);
    if (path.endsWith('/admin/users')) return Response.json({ id: randomUUID() });
    return Response.json(true);
  });
  process.env = { ...env, VERCEL_ENV: 'preview', VB_STAGE_SECRET: 'test', VB_STAGE_REF: 'abcdefghijklmnopqrst' };
  t.after(() => { process.env = env; });
  const request = {
    method: 'POST', headers: { origin: 'https://vocaboxmd.vercel.app' },
    body: { username: 'ad_soyad', password: 'test-pass-123!' },
  };
  const calls = [];
  const lease = randomUUID();
  let valid = false;
  assert.equal((await register(request, response())).body.code, 'invite_required');
  assert.equal(calls.length, 0);
  request.body.invite = 'a'.repeat(64);
  assert.equal((await register(request, response())).body.code, 'invite_unavailable');
  assert.equal(calls.length, 1);
  calls.length = 0;
  valid = true;
  assert.equal((await register(request, response())).code, 201);
  assert.deepEqual(calls.map(([path]) => path.split('/').at(-1)), ['vocabox_claim_invite', 'users', 'vocabox_finish_invite']);
  assert.equal(calls[2][1].p_outcome, 'created');
});

test('only the owner can read the heatmap and WhatsApp opens the configured number with a lead reference', async t => {
  const env = process.env;
  process.env = { ...env, VB_ANALYTICS_KEY: 'test-key', VB_WHATSAPP_NUMBER: '994501234567' };
  t.after(() => { process.env = env; });
  assert.equal((await heatmap({ method: 'GET', headers: {} }, response())).code, 401);
  const redirect = whatsapp({ method: 'GET', query: { ref: 'abcdef123456' } }, response());
  assert.equal(redirect.code, 302);
  const destination = new URL(redirect.headers.Location);
  assert.equal(destination.origin + destination.pathname, 'https://wa.me/994501234567');
  assert.match(destination.searchParams.get('text'), /Vocabox abcdef123456/);
  delete process.env.VB_WHATSAPP_NUMBER;
  const usernameLink = new URL(whatsapp({ method: 'GET', query: { ref: 'abcdef123456' } }, response()).headers.Location);
  assert.equal(usernameLink.origin + usernameLink.pathname, 'https://wa.me/vocabox');
  assert.match(usernameLink.searchParams.get('text'), /Vocabox abcdef123456/);
});

test('SQL persists attributed leads and enforces invitation expiry and one-time use', async () => {
  const db = new PGlite({ extensions: { pgcrypto } });
  try {
    const sql = await readFile(new URL('../supabase/vocabox-early-access.sql', import.meta.url), 'utf8');
    await db.exec(`create role anon; create role authenticated; create role service_role;
      create schema auth; create table auth.users(email text, raw_app_meta_data jsonb);`);
    await db.exec(sql);
    await db.exec(sql);
    const get = async (sql, args) => (await db.query(sql, args)).rows[0]?.value;
    const visit = randomUUID();
    const reference = visit.replaceAll('-', '').slice(0, 12);
    await db.exec('set role anon');
    await assert.rejects(db.query('select public.vocabox_issue_invite(null)'), /permission denied/);
    await db.exec('set role service_role');
    for (const [kind, section, x, y] of [
      ['visit', '', -1, -1], ['cta_seen', 'header', -1, -1], ['cta_click', 'header', -1, -1],
      ['section_seen', 'top', -1, -1], ['click', 'top', 2, 3], ['click', 'top', 2, 3],
    ]) {
      await db.query('select public.vocabox_landing_record($1,$2,$3,$4,$5,$6)', [visit, 'mobile', kind, section, x, y]);
    }
    assert.equal(await get('select public.vocabox_issue_invite($1) value', ['111111111111']), null);
    const token = await get('select public.vocabox_issue_invite($1) value', [reference]);
    const claim = (username, key = token) => get('select public.vocabox_claim_invite($1,$2) value', [key, username]);
    const finish = (key, lease, outcome) => get('select public.vocabox_finish_invite($1,$2,$3) value', [key, lease, outcome]);
    const claims = await Promise.all([claim('ad_soyad'), claim('ad_soyad')]);
    assert.equal(claims.filter(Boolean).length, 1);
    assert.equal(await finish(token, randomUUID(), 'created'), false);
    assert.equal(await finish(token, claims.find(Boolean), 'created'), true);
    assert.equal(await claim('other_name'), null);
    const snapshot = await get("select public.vocabox_landing_report('mobile',7) value");
    assert.deepEqual(snapshot.funnel, { visits: 1, ctaSeen: 1, ctaClicks: 1, messages: 1, invited: 1, registered: 1 });
    assert.deepEqual(snapshot.clicks, [{ section: 'top', x: 2, y: 3, visits: 1 }]);

    const conflict = await get('select public.vocabox_issue_invite(null) value');
    assert.equal(await finish(conflict, await claim('existing', conflict), 'conflict'), true);
    const second = await claim('another', conflict);
    assert.ok(second);
    await db.exec('reset role');
    const hash = createHash('sha256').update(conflict).digest('hex');
    await db.query('insert into auth.users values($1,$2)', ['another@vocabox-account.example', { vocabox_invite: hash }]);
    assert.equal(await finish(conflict, second, 'conflict'), true);
    assert.equal(await claim('third', conflict), null);

    const expired = await get('select public.vocabox_issue_invite(null) value');
    await db.query("update vocabox_early_access.invites set expires_at = now() - interval '1 second' where token_hash = extensions.digest($1,'sha256')", [expired]);
    assert.equal(await claim('expired', expired), null);
  } finally {
    await db.close();
  }
});
