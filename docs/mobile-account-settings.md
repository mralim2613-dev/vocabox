# Mobile account removal

This branch stages the signed-in mobile flow under Profil → Ayarlar və sinxronizasiya.
It uses Supabase Auth, separate from the old numbered-license RPC. The local reset
and sign-out controls are independent. The mobile copy of the privacy and deletion
pages is generated at build time. The hosted pages have not been published or updated.

## Release dependencies

- Before enabling distribution, check the Vocabox database against
  supabase/vocabox-account-storage.sql and supabase/vocabox-guides.sql. Both
  user_id foreign keys must cascade from auth.users. Review any other profile
  data or storage objects introduced after these migrations.
- Deploy web-release/api/delete-account.js with the existing server-only
  SUPABASE_SECRET_KEY for the same project as registration. Keep /api/delete-account
  reachable at the existing Vercel origin. Review the public support and privacy
  pages before publishing. No production changes are part of this branch.
- Run npm test, npm run sync, npm run verify:native -- --assets and the Playwright
  qa/mobile-web-parity.py fixture. Verify a disposable account on staging before
  release, including both native origins, cancellation, offline mode, revoked
  sessions and a failed request. Confirm deletion of Auth, study and guide rows.
  Do not test with a learner's account.

## Behavior and limits

The client requires explicit typed confirmation. The server checks the bearer
token with Auth and derives the user ID from that response. The device only
removes that profile after a matching success receipt. Other profiles, downloaded
backups, global notification settings and copies on other devices are untouched.
An interrupted response can leave the cloud outcome uncertain. The app preserves
local data in that case. Verify the outcome with support before clearing local
data. If SQLite cleanup fails after a confirmed deletion, retry in the same dialog.
