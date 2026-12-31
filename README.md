# Lucky Casino Tycoon
Idle casino game (single-file HTML5) with an Android WebView wrapper.
- `game/` is the game (`p1.html` + `p2.js` + `p3.js` + `p4.html` joined together).
- `android/` is the app. Pushing changes there rebuilds the APK (Actions -> Releases -> latest).
- `store/` has the texts, pictures and privacy policy for Google Play.

## Releasing an update
Players get only what `game/release.json` points to. Pushing other files changes nothing for them (apps older than 3.0 still follow `main` directly).
1. Update `VERSION` and `CHANGES` in `game/p2.js`, `game/version.json` and the version in `android/AndroidManifest.xml`, then push.
2. Put the full commit hash of that push into `game/release.json` and raise `n` by 1:
   - announced: `"next": {"v": "3.1", "sha": "...", "at": "2027-01-08T17:00:00Z", "m": "...", "t": ["New: ..."]}`. `at` is UTC. The date can be announced before `sha` is known; add `sha` before the date.
   - at once: put it into `"live"` and set `"next": null`.

The game installs it by itself in the background or on the loading screen, never while playing. Changes in `android/` need a new upload to Google Play.

## Google Play bundle
`UPLOAD_KEYSTORE=... UPLOAD_PASS=... BUNDLETOOL=... android/build.sh` also makes the signed `.aab`. The upload key is private and must never be added to this repository.
