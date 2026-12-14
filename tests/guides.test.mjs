import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';

test('guide claims are per account, per version and cannot be forged or repeated', async()=>{
  const db=new PGlite();
  const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222';
  try {
    await db.exec(`create role anon; create role authenticated;
      create schema auth; create table auth.users(id uuid primary key);
      insert into auth.users values ('${a}'), ('${b}');
      create function auth.uid() returns uuid language sql as $$ select current_setting('app.uid')::uuid $$;
      grant usage on schema auth to authenticated;`);
    await db.exec(await fs.readFile('supabase/vocabox-guides.sql','utf8'));
    const claim=async (id,guide='v1.home')=>(await db.query(
      'insert into vocabox_guides(user_id,guide) values ($1,$2) on conflict(user_id,guide) do nothing returning guide',[id,guide])).rows.length;
    await db.exec(`set role authenticated; set app.uid='${a}'`);
    assert.equal(await claim(a),1);
    assert.equal(await claim(a),0);
    assert.equal(await claim(a,'v2.home'),1);
    await assert.rejects(claim(b),/row-level security/);
    await db.exec(`set app.uid='${b}'`);
    assert.equal((await db.query('select * from vocabox_guides')).rows.length,0);
    assert.equal(await claim(b),1);
    await db.exec('set role anon');
    await assert.rejects(claim(b),/permission denied/);
  } finally {await db.close()}
});
