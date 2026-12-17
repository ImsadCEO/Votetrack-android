# VoteTrack For Sufi — Android refinements v11

This package updates the Android app only. The live website source at the repository root (`index.html`) is unchanged. The Android WebView loads `www/index.html`.

## What changed
- Automatic refresh behavior is retained: map data refreshes periodically, notification counts refresh periodically, pending offline reports retry, pull-to-refresh remains available, and network reconnection refreshes the active screen.
- Form drafts now survive screen navigation and automatic/background refresh across Login, Sign up, Reports, and other forms. Passwords and selected files are intentionally not stored in the draft cache.
- LGA, Ward, and Polling Unit selectors rebuild in dependency order and restore valid selections.
- Native report/news sharing now treats cancellation as normal and falls back to copying the share text if Android's share activity fails, avoiding the misleading “Unable to share…” alert.
- Fingerprint errors are mapped using the returned error text/code names rather than assuming Android numeric codes have one meaning. A failed fingerprint/password verification does not automatically delete the saved biometric credentials; account mismatch protection remains in place.
- Reduced unnecessary DOM work by slightly coalescing data-driven renders and applying lazy image loading only where it is not already set.
- The existing VoteTrack launcher icon assets and adaptive icon resources are retained and the Codemagic workflow checks the generated APK's launcher icon metadata.
- Existing `smooth-worker` User ID login and `swift-endpoint` passkey function names are preserved.

## Codemagic
- Branch: `main`
- Workflow name: `votetrack-android`
- Configuration file: `codemagic.yaml`
- Artifact: `android/app/build/outputs/apk/debug/app-debug.apk`

Place the contents of this folder at the root of the Android GitHub repository so `codemagic.yaml`, `package.json`, `native-entry.js`, and `www/` are at the repository root.

## Verification
JavaScript syntax, ZIP integrity, launcher icon resources, and adaptive icon XML are checked in the package. A successful cloud build and installation on the Samsung device are still required to confirm the final launcher appearance, performance, Android share sheet, and fingerprint prompt on that device. Android draws the biometric prompt; VoteTrack displays the appropriate app feedback after the operating system returns a result.
