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

Content rules for AI agents (selection, card fields, safety categories, copyright): `docs/AI_DEST_TELIMATI.md`.

Ready-made decks are listed in `discoverEntries` (`src/episode-discovery.mjs`). Their cards are served from
`catalog/films/<file>` and are added to a user's decks only when they tap "Əlavə et" (deck id `film-<id>`, stable card
ids, so progress and cloud sync survive republishing). To publish or update a deck, add/adjust its entry, then run
`node scripts/build-discover-decks.mjs <entry-id> source.json`. It drops repeated cards, assigns ids, writes both
`public/catalog/films/` and `web-release/catalog/films/`, and warns if the counts in the entry need updating.
Then run `node web-release-source/build-episode-decks.cjs` and `npm test`. Source card files use the fields
`type`, `en`, `az`, `definition` (required for words), `example`, `exampleSource`, `source`, and optional `episodeTag`
(BBSS) for series. Do not check full scripts/subtitles into GitHub.

## Early access landing and review

The browser opens the landing page at `/`. The practice panel is at `/practice.html`.
The manifest keeps its existing app ID and changes its start URL. Older installations that still launch
`/` are redirected in standalone mode on the same origin, preserving local storage and account sessions.
The dormant daily crossword remains in Git on `feature/daily-crosswords`.

Rebuild the checked-in account assets with `node web-release-source/build-account.cjs`.
Run `npm test` before reviewing the web branch. Git auto-deploy is disabled for
`feature/early-access-landing`.

### Staging and release configuration

- Apply `supabase/vocabox-early-access.sql` in staging first. For a preview, configure
  `VB_STAGE_REF`, `VB_STAGE_SECRET` and `VB_STAGE_PUBLISHABLE_KEY` for the same non-production Supabase project.
- In the target Supabase project, keep email/password sign-in enabled and turn off Auth's
  **Allow new users to sign up** and anonymous sign-ins, so the public Supabase signup route
  cannot create accounts. Confirm that existing users can sign in and the server Admin API can
  create an account using an issued invitation. Coordinate the production migration and
  configuration with the approved web rollout.
- The default WhatsApp destination is `@vocabox`. Verify that it opens a conversation and the
  prepared message on a phone before release. To use a number link, set `VB_WHATSAPP_NUMBER`
  to the confirmed international number, digits only. Set a long random `VB_ANALYTICS_KEY` as an environment
  secret for the owner dashboard. Set `VB_WEB_ORIGIN` to the primary web origin if it differs
  from the established Vercel origin. Confirm the final one-time price and future access terms
  before publishing the offer.
- Open `/heatmap.html` and enter the owner key. The dashboard only sends it as an authorization
  header and never stores it. Click maps count unique visits per cell and reach by section.
  The period selector counts events during the chosen dates, including conversions from older visits.
- Copy the 12-character Vocabox reference from an incoming WhatsApp message to associate it
  with its landing visit. Record the message when it arrives, then generate and copy the invitation
  after approving the customer. Leave the reference empty to invite an unattributed contact.
  The dashboard returns the link to the operator for manual sharing. Each link lasts seven days.
- `select public.vocabox_prune_early_access();` removes old analytics rows. Schedule it daily
  in the target Supabase project if automated retention is enabled there.
