# VoteTrack For Sufi — Android APK project

This project builds the Android APK only. The live website is not changed by this ZIP.

## GitHub repository layout
Upload/replace these project files and folders at the repository root:
- `www/index.html`
- `native-entry.js`
- `package.json`
- `capacitor.config.json`
- `.github/workflows/build-apk.yml`
- `android-res/`
- `app-icon-source/`

The root `index.html` is included as the unchanged source copy; the Android build uses `www/index.html`.

## Build
GitHub Actions runs on push to `main` or manually through Actions → Build VoteTrack Android APK → Run workflow.

## Native features included in this project
- Capacitor 8 runtime.
- Android native Share Sheet for news and public reports.
- Native biometric credential vault using Android biometric-protected storage. Credentials are not placed in localStorage.
- Native network monitoring, offline status banner, friendly offline errors, and user-triggered pull-to-refresh on every screen. Automatic full-screen refresh is disabled to avoid interrupting the current page.
- The existing web passkey code is retained for browser use; Android uses the native fingerprint flow inside the existing “Fingerprint / Passkey login” profile entry.
- Official Android launcher icon resources are applied and checked during the build. The app uses a double-back-to-exit behavior from the home screen.

## Important
The APK must be built and installed on a real Android device to verify the biometric prompt and share sheet. This package has not been device-tested here. To enable or disable Android Fingerprint Login, open Profile → Fingerprint / Passkey login. The live website source at the repository root remains unchanged; Android builds from `www/index.html`.
