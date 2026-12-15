#!/usr/bin/env bash
# Linux x86_64. Run as a regular user in a clean checkout with npm ci installed.
set -euo pipefail
umask 077
repo=$PWD
: "${CHROMIUM_PATH:?Set CHROMIUM_PATH to a Chromium executable}"
work=$(mktemp -d)
cleanup(){
  for pid in ${api:-} ${rest:-} ${gateway:-}; do kill "$pid" 2>/dev/null || true; done
  if [[ -f "$work/db/postmaster.pid" ]]; then pg_ctl -D "$work/db" stop -m fast; fi
  rm -rf "$work"
}
trap cleanup EXIT
unset EAS_BUILD_PROFILE SUPABASE_SECRET_KEY VB_STAGE_SECRET
export VOCABOX_TARGET=staging VB_STAGE_REF=abcdefghijklmnopqrst
export VB_STAGE_KEY=sb_publishable_local_only_example_123456789 VB_STAGE_ORIGIN=https://vocabox-stage.invalid
export VERCEL_ENV=preview PYTHONDONTWRITEBYTECODE=1
# Only use a disposable copy for generating mobile resources.
mkdir "$work/project"
git archive "$(git write-tree)" | tar -xf - -C "$work/project"
ln -s "$repo/node_modules" "$work/project/node_modules"
repo="$work/project"
cd "$repo"
npm run sync
npm run verify:native -- --assets
if grep -rlE 'mhegdrwpqtemmsxemyql|vocaboxmd.vercel.app' dist; then exit 1; fi
cd "$work"
npm install --ignore-scripts --no-audit --no-fund @embedded-postgres/linux-x64@17.11.0-beta.19 pg@8.23.1
(cd node_modules/@embedded-postgres/linux-x64 && node scripts/hydrate-symlinks.js)
export PATH=$work/node_modules/@embedded-postgres/linux-x64/native/bin:$PATH
for archive in auth rest; do
  if [[ -n ${VB_ARCHIVES:-} ]]; then
    cp "$VB_ARCHIVES/$archive.txz" .
  elif [[ $archive == auth ]]; then
    curl -fsSL --retry 2 https://github.com/supabase/auth/releases/download/v2.199.0/auth-v2.199.0-amd64.tar.xz -o auth.txz
  else
    curl -fsSL --retry 2 https://github.com/PostgREST/postgrest/releases/download/v16.8/postgrest-v16.8-linux-static-x86-64.tar.xz -o rest.txz
  fi
done
sha256sum --check <<'SUMS'
056ed85d91c2077746fbf639e19ffdd557460c561139dada217f9560606d6852  auth.txz
b71a3d14938c9539d04080d14ecfb21bf2ee010feb8f20261abd38eabcaf2fac  rest.txz
SUMS
tar xf auth.txz
tar xf rest.txz
openssl rand -hex 32 >pw
openssl rand -hex 40 >jwt
export GOTRUE_DB_DRIVER=postgres GOTRUE_DB_NAMESPACE=auth GOTRUE_API_HOST=127.0.0.1 GOTRUE_API_PORT=55433
export API_EXTERNAL_URL=http://127.0.0.1:55433 GOTRUE_SITE_URL=http://127.0.0.1:55435
export GOTRUE_JWT_SECRET="$(cat jwt)" GOTRUE_JWT_AUD=authenticated GOTRUE_JWT_ADMIN_ROLES=service_role
export GOTRUE_JWT_DEFAULT_GROUP_NAME=authenticated GOTRUE_EXTERNAL_EMAIL_ENABLED=true GOTRUE_MAILER_AUTOCONFIRM=true
export PGRST_DB_URI="postgres://postgres:$(cat pw)@127.0.0.1:55432/postgres?sslmode=disable"
export PGRST_SERVER_HOST=127.0.0.1 PGRST_SERVER_PORT=55434 PGRST_DB_ANON_ROLE=anon
export PGRST_JWT_SECRET="$GOTRUE_JWT_SECRET" PGRST_DB_SCHEMAS=public
export GOTRUE_DB_DATABASE_URL="$PGRST_DB_URI&search_path=auth,public"
initdb -U postgres -D db --locale=C -E UTF8 --auth=scram-sha-256 --pwfile=pw >initlog
echo "unix_socket_directories = ''" >>db/postgresql.conf
pg_ctl -D db -l pglog -o '-h 127.0.0.1 -p 55432' start
sql(){
  node -e 'const db=new (require("pg").Client)({connectionString:process.env.PGRST_DB_URI});
    db.connect().then(()=>db.query(require("fs").readFileSync(0,"utf8"))).then(()=>db.end())
      .catch(e=>{console.error(e.message);process.exit(1)})'
}
sql <<'SQL'
create role anon;
create role authenticated;
create role service_role;
create schema auth;
create extension pgcrypto;
SQL
ready(){
  for i in {1..100}; do
    if curl --noproxy '*' -fs "$1" >/dev/null; then return 0; fi
    sleep .1
  done
  return 1
}
./auth >authlog 2>&1 & api=$!
ready http://127.0.0.1:55433/health
kill -0 "$api"
(echo 'grant usage on schema auth to authenticated;'; cat "$repo/supabase/vocabox-account-storage.sql" "$repo/supabase/vocabox-guides.sql")|sql
./postgrest >restlog 2>&1 & rest=$!
ready http://127.0.0.1:55434/
kill -0 "$rest"
cd "$repo"
node qa/services/gateway.mjs >"$work/adapterlog" 2>&1 & gateway=$!
ready http://127.0.0.1:55435/auth/v1/health
kill -0 "$gateway"
python -u qa/services/mobile.py
cd "$work"
sql <<'SQL'
do $$ begin
 if exists(select from auth.users) or exists(select from public.vocabox_account_state)
   or exists(select from public.vocabox_guides) then raise exception 'Residual account data'; end if;
end $$;
SQL
echo 'No remaining Auth accounts, study snapshots or guides.'
