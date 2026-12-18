import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

for (const [label, path, bundled] of [
  ['source', 'web-release-source/account.js', false],
  ['web release', 'web-release/assets/vocabox-account.js', true],
]) {
  const script = readFileSync(new URL('../' + path, import.meta.url), 'utf8');
  test(label + ': registration-mode help and invalid username block submission', async () => {
    assert.match(script, /id="accountUsernameHint" class="helper" hidden>/);
    assert.match(script, /Məsələn: ad_soyad/);
    const elements = new Map();
    const el = (selector) => {
      if (!elements.has(selector)) elements.set(selector, {
        hidden: selector === '#accountUsernameHint', value: '', textContent: '', disabled: false,
        attrs: {}, events: {}, focus() { this.focused = true; },
        setAttribute(k,v) { this.attrs[k] = v; }, removeAttribute(k) { delete this.attrs[k]; },
        addEventListener(k,fn) { this.events[k] = fn; }, reset() {},
      });
      return elements.get(selector);
    };
    const trigger = el('#accountButton');
    const dialog = { ...el('dialog'), querySelector: el, showModal() { this.open = true; } };
    const requests = [], logins = [];
    const auth = { onAuthStateChange() {}, async signInWithPassword(credentials) {
      logins.push(credentials); return {error: null};
    }};
    const fetch = async (url, options) => { requests.push([url, options]); return {ok: true}; };
    const before = bundled ? 'var D=r=>Q.querySelector(r)' : 'const find = (selector)';
    const after = bundled ? 'var un=new URL(location.href)' : 'const callback = new URL(location.href)';
    assert.ok(script.includes(before) && script.includes(after));
    runInNewContext(script.slice(script.indexOf(before), script.indexOf(after)), {
      dialog, trigger, auth, Q: dialog, gn: trigger, Wt: auth, fetch, TextEncoder, console,
      project: '', publishableKey: '', dn: '', fn: '', window: {},
    });
    const hint = el('#accountUsernameHint'), identity = el('#accountIdentity'), status = el('[data-status]');
    assert.equal(hint.hidden, true);
    el('[data-register]').events.click();
    assert.equal(hint.hidden, false);
    assert.equal(identity.placeholder, 'ad_soyad');
    assert.equal(identity.attrs['aria-describedby'], 'accountUsernameHint');
    assert.equal(el('[data-submit]').textContent, 'Qeydiyyatdan keç');
    identity.value = 'Nümunə Soyad';
    el('#accountPassword').value = 'test-pass-123!';
    el('[data-email-form]').events.submit({preventDefault() {}});
    await new Promise(resolve => setImmediate(resolve));
    assert.match(status.textContent, /ad_soyad/);
    assert.equal(identity.focused, true);
    assert.equal(requests.length, 0);
    assert.equal(logins.length, 0);
    identity.value = 'ad_soyad';
    el('[data-email-form]').events.submit({preventDefault() {}});
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(requests.length, 1);
    assert.equal(requests[0][0], '/api/register');
    assert.equal(JSON.parse(requests[0][1].body).username, 'ad_soyad');
    assert.equal(logins.length, 1);
    assert.equal(hint.hidden, true);
    assert.equal(identity.attrs['aria-describedby'], undefined);
    assert.equal(el('[data-submit]').textContent, 'Daxil ol');
  });
}
