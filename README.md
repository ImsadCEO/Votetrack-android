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
- Native biometric credential vault. Credentials are stored with biometric access control and are not placed in localStorage.
- Existing WebAuthn/passkey code remains in the app.

## Important
The APK must be built and installed on a real Android device to verify the biometric prompt and share sheet. This package has not been device-tested here. The first successful password login can offer to enable Fingerprint Login. The profile screen includes a disable control.
