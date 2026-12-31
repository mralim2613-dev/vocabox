import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { buildSync } from 'esbuild';

const source = readFileSync(new URL('../web-release-source/account.js', import.meta.url), 'utf8');
const token = 'a'.repeat(64);

function account(hash) {
  const elements = new Map();
  const el = selector => {
    if (!elements.has(selector)) elements.set(selector, {
      value: '', textContent: '', attrs: {}, events: {},
      focus() { this.focused = true; },
      setAttribute(k, v) { this.attrs[k] = v; },
      removeAttribute(k) { delete this.attrs[k]; },
      addEventListener(k, fn) { this.events[k] = fn; },
      reset() {},
    });
    return elements.get(selector);
  };
  const dialog = { ...el('dialog'), querySelector: el, showModal() { this.open = true; } };
  const requests = [], logins = [], stored = new Map();
  const client = {
    auth: { onAuthStateChange() {}, async signInWithPassword(credentials) {
      logins.push(credentials);
      return { error: null };
    }},
  };
  runInNewContext(source.replace(/^import .*;\n/gm, ''), {
    createClient: () => client,
    connectAccountStorage: () => ({ ready: Promise.resolve(null) }),
    window: { vocaboxAccountConfig: { project: 'https://example.supabase.co', publishableKey: 'public' } },
    document: { querySelector: el, createElement: () => dialog, body: { append() {} } },
    location: { href: 'https://example.com/practice.html' + hash, origin: 'https://example.com' },
    history: { replaceState() {} },
    sessionStorage: {
      getItem: key => stored.get(key) ?? null,
      setItem: (key, value) => stored.set(key, value),
      removeItem: key => stored.delete(key),
    },
    fetch: async (url, options) => { requests.push([url, options]); return { ok: true }; },
    URL, URLSearchParams, TextEncoder, console,
  });
  const submit = async () => {
    el('[data-email-form]').events.submit({ preventDefault() {} });
    await new Promise(resolve => setImmediate(resolve));
  };
  return { el, requests, logins, submit };
}

test('without an invite, existing users can sign in and the signup form is hidden', async () => {
  const { el, requests, logins, submit } = account('');
  assert.equal(el('[data-register]').hidden, true);
  assert.equal(el('[data-early-access]').hidden, false);
  el('#accountIdentity').value = 'existing_user';
  el('#accountPassword').value = 'test-pass-123!';
  await submit();
  assert.equal(requests.length, 0);
  assert.equal(logins[0].email, 'existing_user@vocabox-account.example');
});

test('the invitation opens username guidance and invalid names never reach registration', async () => {
  const { el, requests, logins, submit } = account('#invite=' + token);
  const identity = el('#accountIdentity'), hint = el('#accountUsernameHint');
  assert.equal(hint.hidden, false);
  assert.equal(identity.placeholder, 'ad_soyad');
  assert.equal(identity.attrs['aria-describedby'], 'accountUsernameHint');
  assert.equal(el('[data-submit]').textContent, 'Qeydiyyatdan keç');
  identity.value = 'Nümunə Soyad';
  el('#accountPassword').value = 'test-pass-123!';
  await submit();
  assert.match(el('[data-status]').textContent, /ad_soyad/);
  assert.equal(identity.focused, true);
  assert.equal(requests.length, 0);
  assert.equal(logins.length, 0);
  identity.value = 'ad_soyad';
  await submit();
  assert.equal(requests[0][0], '/api/register');
  assert.deepEqual(JSON.parse(requests[0][1].body), {
    username: 'ad_soyad', password: 'test-pass-123!', invite: token,
  });
  assert.equal(logins.length, 1);
  assert.equal(hint.hidden, true);
  assert.equal(el('[data-register]').hidden, true);
});

test('checked-in account assets match the source build', () => {
  const result = buildSync({
    entryPoints: ['web-release-source/account.js'], bundle: true, format: 'esm',
    minify: true, external: ['/assets/guide.js'], outfile: 'web-release/assets/vocabox-account.js', write: false,
  });
  for (const file of result.outputFiles) assert.deepEqual(Buffer.from(file.contents), readFileSync(file.path), file.path);
});
