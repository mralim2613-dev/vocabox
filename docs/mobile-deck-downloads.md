# Mobile discovery and downloads

The Android and iOS packages contain core dictionaries, starter artwork and a small
English discovery index. Full discovery decks stay on the server. Opening discovery
uses the last validated index or the bundled fallback. Opening or resuming after two
minutes, reconnecting, or pressing Yenilə checks the remote catalog. Bax only uses
samples. Yüklə requests the selected JSON and checks its size, SHA-256 and card IDs
before import. SHA-256 checks consistency with the index. Trust relies on HTTPS
and control of the Vercel deployment.

Installed decks use the existing SQLite study store and the existing account sync
when signed in. Refreshing or removing a catalog listing never replaces a learner's
cards. Keep IDs stable. For a materially different edition use a fresh ID.
The current client supports up to 500 entries, a 2 MiB index and 8 MiB per download.
Existing study and account snapshot limits still apply.

## Publish a new deck without a store update

1. Register the English deck in src/episode-discovery.mjs using a unique lowercase
   hyphenated ID, deckId film-ID and file ID.json. Use film, cartoon, series or song.
2. Run `node scripts/build-discover-decks.mjs ID reviewed.json`. Check rejected rows,
   counts, licenses and episode tags. Update counts and put optional cover art at
   web-release/catalog/films/covers/ID.webp.
3. Run `npm run catalog:prepare`, `npm run catalog:check` and `npm test`.
4. After release approval, publish web-release/catalog/mobile-v1.json, the referenced
   files and the public catalog headers from web-release/vercel.json atomically at
   https://vocaboxmd.vercel.app. Keep the paths accessible after landing page changes.
   Preserve raw JSON bytes and avoid redirects. Do not deploy the mobile dist folder
   as the catalog server. These files are public and must contain no account data.
5. Verify both platform origins can fetch the index and a new deck on real devices.
   Test retry and offline relaunch. The first release needs these server changes
   before users can rely on downloads. Existing installations keep their saved cards.

## Local checks

Run `npm run sync` and `npm run verify:native -- --assets`. Set CHROMIUM_PATH to a
Chromium executable and run each script with Python and Playwright installed.

- qa/mobile-deck-downloads.py simulates a new listing, a damaged response, retry,
  cached discovery and offline practice using a SQLite bridge.
- qa/mobile-web-parity.py checks one download, practice and cross-platform restore
  with a simulated backend.
- qa/mobile-navigation.py checks five viewport sizes with remote access disabled.
