# Vocabox mobile client

The checked-in web-release directory is the shared application for Vercel and Capacitor.
Update the web release first when changing features. Run npm run sync after every update.
This packages the local app into dist and copies it into both native projects.
The native shells do not navigate to the public website. A future landing page must
keep the app artifacts separate and preserve the registration API.

## Checks

1. Run `npm ci`, `npm test`, `npm run sync` and `npm run verify:native -- --assets`.
2. Run `CHROMIUM_PATH=/path/to/chromium python qa/mobile-web-parity.py` with Python Playwright available.
   It opens two isolated browser contexts over the platform copies and intercepts remote requests.
3. Test on Android and iOS hardware before distribution. Verify registration, login, logout,
   relaunch without internet, file export and safe areas. The mock test does not verify signing,
   the native share sheet, backend policies or device networking.

The adapter omits the PWA installer, service worker and server code. It repairs native plugin
imports and routes registration to the existing HTTPS endpoint. Changes to web build hooks
can require an adapter update. The build stops on missing identity or registration hooks.
The older numbered-login app remains available with `npm run legacy:dev` and
`npm run legacy:build`. Its user-specific storage is retained separately. Do not attach
old numbered profiles to a new Supabase account without verifying ownership.

## Before enabling mobile signups

Deploy the registration endpoint change with separate production approval. It accepts
only the existing website and the two configured Capacitor origins. Check preflight
and a test registration on each device. Never ship a Supabase server secret.
Existing accounts sign in through Supabase Auth and use vocabox_account_state.
After building, verify:cloud checks public Auth settings, API preflights and the catalog. Test actual account operations separately on staging.
Practice settings now travel inside the existing snapshot. No schema migration is needed.
Mobile builds now store snapshots and revision markers in SQLite. The shared web
release still uses browser storage. See [SQLite checks](mobile-sqlite.md).

## Practice checks

Run `CHROMIUM_PATH=/path/to/chromium python qa/practice-browser.py` after building to
test guest settings and moving cards in both clients. The mobile parity test additionally
verifies that a second independent client restores the song deck, filters, saved card,
custom schedule and definition mode from the first client's simulated cloud snapshot.
After editing the practice module or styles run
`node web-release-source/build-practice-settings.cjs` before `npm run sync`.
Keep the five music decks and their covers in the shared release.
