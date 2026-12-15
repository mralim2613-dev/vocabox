# Mobile SQLite storage

Run npm run sync to build the shared client and register CapacitorSQLite for Android
and iOS. The web release and browser preview use browser storage. Mobile builds
use the native SQLite plugin and fail closed if the database cannot open.
The old numbered-account app is outside this migration.

## Data flow

- A guest profile or the authenticated Supabase UUID selects the active key.
  Only that profile is imported from the same WebView. Other profiles wait for
  their owner to sign in. Guest data never becomes a new account's snapshot.
- The existing JSON patch format is retained. SQLite stores ordered segments
  of up to 49,152 JS code units per row, updating changed segments in one
  transaction. This lifts the Web Storage quota for the snapshot. JSON parsing,
  device capacity, app validation limits and Supabase limits still apply.
- Before removing matching old keys the adapter reads the transaction back
  and compares it byte for byte at the string level. The original snapshot
  remains under its .migration key in SQLite until a device data reset.
  Sign-out preserves local profiles. The existing confirmed local reset clears
  all device profiles and migration copies, without deleting cloud accounts.
- Revisions and pending markers accompany the snapshot. Account changes and
  cloud uploads wait for queued local writes. A failed save blocks further
  edits and makes the current data available for export. Allow the saving
  indicator to finish before force-quitting.
- This database uses the app's private directory without a separate encryption
  passphrase. Supabase session credentials and guide flags still use WebView
  storage. No credentials are intentionally copied to the SQLite store.
- A separately installed app cannot access Safari or Chrome storage. Sync web
  work first or export a backup to import on the new device.

## Verification

Run npm test with Node 24, npm run sync, npm run verify:native -- --assets, then
run qa/mobile-web-parity.py with Python Playwright and CHROMIUM_PATH set.
Node tests use SQLite. The browser test uses a Python SQLite bridge and
mock Supabase responses for both platform copies. It tests login, restoration,
offline reopen and migration of an old WebView snapshot.

Before store release, install over a previous test build on physical Android
and iOS devices. Keep a backup. Verify upgrade, airplane-mode restart, profile
switching, storage exhaustion, export and native file sharing. Confirm the iOS
pods and Android native libraries build with the distribution toolchains.
