# Vocabox Capacitor builds

The four custom jobs in .eas/build use the checked-in native projects. Run
`npm ci` followed by `npm run release:prepare` from the repository root.
This checks the deck manifest, generates artwork, runs the tests, refreshes
Capacitor resources and compares native version data and asset hashes. It does
not request signing credentials or start an EAS job.

| Platform | Profile | Output | Signing |
| --- | --- | --- | --- |
| Android | preview | Debug APK | Debug only |
| Android | production | Release AAB | EAS upload key |
| iOS | simulator | Release simulator App.app | Unsigned |
| iOS | production | Release IPA | Apple distribution credentials via EAS |

The Android jobs prepare Java 21 for the Gradle daemon in the temporary worker.
If the worker lacks JDK 21, the helper downloads the pinned Temurin distribution
and validates its SHA-256 before extraction. Keep the toolchain pin current.
Use the shared App scheme. The iOS jobs require CocoaPods, Xcode and the actual
ios/App/App.xcworkspace. Keep the ios/example.xcodeproj scheme mirror in sync
for CLI discovery. Only production passes credentials to the Gymfile generator.

The app uses local versioning. Confirm Android versionCode and iOS buildNumber
against Google Play Console and App Store Connect before signing. Keep app.json,
android/app/build.gradle and both Xcode configurations aligned. Android uses
com.vocabox.app and iOS uses com.zehniapp.vocabox. Keep these IDs distinct.

Production also runs `npm run verify:cloud` after the web bundle is prepared.
It reads the public Auth settings, checks the registration and deletion API
preflights from both mobile origins and validates the public discovery index.
A missing endpoint blocks production. Account lifecycle and data isolation
still need staging tests. Never include a Supabase server secret in mobile builds.

The preview profiles currently inherit the packaged app's service URLs.
Configure and verify staging destinations before exercising account operations
on a test device. The preview environment label alone does not redirect requests.

When ready, use the pinned local EAS CLI with the project account at
https://expo.dev/accounts/zehniboop/projects/vocabox. A simulator output cannot
be installed on a physical iPhone. Device testing needs an appropriate development
or internal distribution profile. There is no automatic store submission.
