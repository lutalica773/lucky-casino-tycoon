# Lucky Casino Tycoon
Idle casino game (single-file HTML5) with an Android WebView wrapper.
- `game/` is the game (`p1.html` + `p2.js` + `p3.js` + `p4.html` joined together). The app downloads the latest version from `main` on every start.
- On every release update `VERSION` and `CHANGES` in `game/p2.js` and the version in `android/AndroidManifest.xml`.
- `android/` is the app. Pushing changes there rebuilds the APK (Actions -> Releases -> latest).
