# Disposable mobile integration test

Run from a clean Git checkout on x86-64 Linux as a non-root user with npm ci,
Node 22.22.2 or 24, Python Playwright, Chromium, curl, OpenSSL, tar and xz.
The test reads the Git index, so stage local edits before testing them.

```sh
CHROMIUM_PATH=/path/to/chromium bash qa/services/run.sh
```

The script prepares a temporary copy of both mobile clients and checks that no
production host remains in their packaged assets. It runs PostgreSQL 17.11,
GoTrue 2.199.0 and PostgREST 16.8 on loopback. Ports 55432 through 55435 must
be free. The optional VB_ARCHIVES directory may contain auth.txz and rest.txz
matching the pinned hashes. All credentials are generated for the temporary
database. No production secret is required.

The Chromium clients use separate SQLite databases. The test adapter maps
staging hosts to loopback and calls the actual registration and deletion
handlers. It exercises the two SQL definitions in supabase, both mobile origins,
catalog preview and download, an offline review, a simultaneous settings change,
sync after reconnect, account isolation and deletion. The final query requires
zero remaining users, study records and guide records.

This test emulates the gateway and native bridge. It does not validate Vercel
routing, external TLS, native WebView restrictions or a hosted Supabase project.
Verify those separately before release.
