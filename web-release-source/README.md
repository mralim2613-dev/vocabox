# Vocabox web release

`web-release/` contains the static assets and Vercel registration endpoint used by the live web release at https://vocaboxmd.vercel.app. Deploy that directory as the Vercel project root. Set `SUPABASE_SECRET_KEY` as a server-side Production secret and apply `supabase/vocabox-account-storage.sql` in the Supabase project used by the app.

`web-release-source/` preserves the web account module and the patch scripts used to prepare the release. The patch scripts operated on the matching Vite build in the original workspace. The checked-in web release is the deployable artifact. Capacitor packages this same release for both native platforms. See [mobile build and verification](../docs/mobile-parity.md).

## Dəstləri kəşf et

The root application and the Git-backed web app use the same episode-selection and discovery modules.
The Vercel project serves the checked-in `web-release/` build, not root `dist/`. From the repository root run
`node web-release-source/build-episode-decks.cjs` after changing these modules. This pins the baseline that contains
the existing web account, mobile menu and saved-card patches; it updates the service worker and hashes the changed
entry asset. If the base web release changes, deliberately rebase the build hooks instead of replacing the web assets
with the native build. Test a branch preview before updating the production branch.

Content rules for AI agents (selection, card fields, safety categories, copyright): `docs/AI_DEST_TELIMATI.md`.

Ready-made decks are listed in `discoverEntries` (`src/episode-discovery.mjs`). Their cards are served from
`catalog/films/<file>` and are added to a user's decks only when they tap "Əlavə et" (deck id `film-<id>`, stable card
ids, so progress and cloud sync survive republishing). To publish or update a deck, add/adjust its entry, then run
`node scripts/build-discover-decks.mjs <entry-id> source.json`. It drops repeated cards, assigns ids, writes both
`public/catalog/films/` and `web-release/catalog/films/`, and warns if the counts in the entry need updating.
Then run `node web-release-source/build-episode-decks.cjs` and `npm test`. Source card files use the fields
`type`, `en`, `az`, `definition` (required for words), `example`, `exampleSource`, `source`, and optional `episodeTag`
(BBSS) for series. Do not check full scripts/subtitles into GitHub.
