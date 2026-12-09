# Vocabox web release

`web-release/` contains the static assets and Vercel registration endpoint used by the live web release at https://vocaboxmd.vercel.app. Deploy that directory as the Vercel project root. Set `SUPABASE_SECRET_KEY` as a server-side Production secret and apply `supabase/vocabox-account-storage.sql` in the Supabase project used by the app.

`web-release-source/` preserves the web account module and the patch scripts used to prepare the release. The patch scripts operated on the matching Vite build in the original workspace. The checked-in web release is the deployable artifact. Root Vite and Capacitor commands continue to use the repository's existing application source.

## Dəstləri kəşf et

The root application and the Git-backed web app use the same episode-selection and discovery modules.
The Vercel project serves the checked-in `web-release/` build, not root `dist/`. From the repository root run
`node web-release-source/build-episode-decks.cjs` after changing these modules. This pins the baseline that contains
the existing web account, mobile menu and saved-card patches; it updates the service worker and hashes the changed
entry asset. If the base web release changes, deliberately rebase the build hooks instead of replacing the web assets
with the native build. Test a branch preview before updating the production branch.

The Friends entry does not claim any verified episode cards. The separate runnable demo uses original sentences with
test tags and is not Friends dialogue. For real content, prepare one JSON batch per episode from supplied, publishable
source material. Include `type`, `en`, `az`, `definition` (words only), `example`, `exampleSource`, `source`, and
`episodeTag` (four-character string, BBSS). Exclude scene directions. Use one consistent Azerbaijani translation for the
same sense across batches; a distinct sense can use a different translation. Compile batches with
`node scripts/compile-episode-cards.mjs output.json ep1.json ep2.json`. The compiler keeps the first occurrence
and its matching sentence/source, ordered by season then episode. Import the checked JSON into a separate English
deck via “Mətn → lüğət”; if the import exceeds the app's per-file limit, split the compiled array into batches.
Do not check full scripts/subtitles into GitHub.
