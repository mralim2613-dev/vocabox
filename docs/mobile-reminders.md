# Daily practice reminders

On Android or iOS open Profil → Ayarlar və sinxronizasiya → Gündəlik məşq xatırlatması.
The reminder starts off. Choose a local time (suggested 20:00) and press Aktiv et.
Only this explicit action can request notification access. To change the time,
choose a new value and save it. Söndür cancels future reminders.

The system owns a single daily calendar request (761001) per installation. The
schedule applies across sign-ins on that device. It does not sync to other devices.
It runs every day even if practice is complete. The lock screen text contains no
personal data or live card counts. No push server or connection is needed.
Android uses inexact alarms. Delivery can be delayed by device power management.
Tapping opens study without starting a session or replacing an active one.

## Verification

Run npm test, npm run sync and npm run verify:native -- --assets. With Playwright
installed, run CHROMIUM_PATH=/path/to/chromium python qa/mobile-reminders.py.
The mock bridge verifies UI behavior and requests, not native OS delivery.

Before distributing, check both physical platforms with a clean install. Verify
permission denial and recovery through system settings, foreground and locked
delivery, tap from a cold start, restart, time zone changes and offline operation.
Change the time and confirm only one alert arrives. Disable with a delivered alert
still visible, then reopen and verify the schedule stays off. On Android also
check the monochrome small icon and delivery after reboot.
