# Mobile offline sync

The Android and iOS clients use the existing vocabox_account_state table and Supabase Auth.
No production migration or change to browser storage is part of this branch.

## Behavior

- A signed-in profile opens from SQLite. An offline edit and its pending flag are stored
  together. Guests have local storage only. The app checks for changes on launch, after
  an edit, on reconnect, on returning to the app, or with “İndi sinxronlaşdır” in Ayarlar.
  The app must be running for transfers. A stopped app resumes on next launch.
- Pending work survives restart. Offline state is checked every 30 seconds, transient
  errors retry with a delay capped at one minute, and idle checks filter on revision.
  The adapter defers replacing the interface while a session or editor is active.
- Updates match both the authenticated UUID and the expected revision. A failed match
  triggers a fresh read. SQLite keeps the last common snapshot, an in-flight receipt
  and the last pre-merge pair. The latest 32 mobile receipts are carried in the server
  snapshot. Older clients can drop them, so test mixed-version use before distribution.
- A shared base lets the client add new review and correct-answer counts from both
  devices. Level reconstruction uses the latest grading device plus the other device's
  net change, clamped to the configured box range. Individual answer order is unavailable.
  With a missing older baseline the latest progress is used to avoid counting it twice.
- Different card fields and practice rules can merge independently. Timestamps break
  ties for concurrent changes to the same field. Deleted rows beat older edits.
  A conflict that fails client validation stops the upload. The existing device and
  server copies remain available separately. After a successful merge both previous
  versions can be exported under “Son birləşmədən əvvəlki nüsxələr” until the next merge.
- The SQL schema in supabase/vocabox-account-storage.sql limits a JSONB snapshot to
  8 MiB. A rejected upload remains pending locally. Export a backup before reducing
  a large profile. This stage does not lift that server limit.

## Checks

Use Node 24 and run npm test, npm run sync and npm run verify:native -- --assets.
Run qa/mobile-web-parity.py with Python Playwright and CHROMIUM_PATH set. Its SQLite
bridge and mock backend exercise offline edit, restart, concurrent remote edit and
reconnection. Run a staging check with two real devices before production rollout.
