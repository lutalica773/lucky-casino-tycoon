![Lucky Casino Tycoon](store/graphics/feature-1024x500.png)

# 🎰 Lucky Casino Tycoon

Turn an empty building into the best casino in the world! An idle tycoon game for Android.

**[⬇️ Download the APK](https://github.com/lutalica773/lucky-casino-tycoon/releases/download/latest/LuckyCasinoTycoon.apk)** (Android 7 or newer) · [Report a problem](https://github.com/lutalica773/lucky-casino-tycoon/issues) · [Privacy policy](store/privacy-policy.md)

> The game is in **beta**. Things can still change or break.

| | | |
|---|---|---|
| ![Casino](store/graphics/screen-1.png) | ![VIP jet](store/graphics/screen-2.png) | ![Room upgrades](store/graphics/screen-3.png) |
| ![Car collection](store/graphics/screen-4.png) | ![Worlds](store/graphics/screen-5.png) | ![Lucky wheel](store/graphics/screen-6.png) |

## Features
- 🎲 **8 rooms** to build and upgrade: slots, poker, roulette, blackjack, jackpot wheel and more
- ✈️ **VIP airstrip** where guests land in golden planes and bring cash
- 🅿️ **Parking lots and garages** that let more guests in
- 🏎️ **21 rare cars** to catch and park in your own guarded garage
- 🚌 **Casino buses:** a bus station with 8 buses, from a shuttle van to a double decker
- 🎁 **Daily gifts, a lucky wheel and missions**
- 🌍 **12 worlds**, each harder than the last
- 💤 **Earnings while you are away**
- 🔄 **Updates that install by themselves**, or right away if you choose so in Settings

No ads and no in-app purchases.

## How to install
1. Download the APK on your phone and open it.
2. Allow installing from your browser if Android asks.
3. For a newer APK, install it over the old one. Your progress stays.

## Developers
Made by **lutalica773**, **jemburek45** and **sebastian23**.

The game is for adults and for fun only. The money in it is not real, and there are no real prizes.

<details>
<summary><b>For developers: project files and releases</b></summary>

### Files
- `game/` is the game: `p1.html` + `p2.js` + `p3.js` + `p4.html` joined together into one HTML5 page.
- `android/` is the Android app. Pushing changes there rebuilds the APK (Actions → Releases → latest).
- `store/` has the texts, pictures and privacy policy for Google Play.

### Releasing an update
Players get only what `game/release.json` points to. Pushing other files changes nothing for them (apps older than 3.0 still follow `main` directly).
1. Update `VERSION` and `CHANGES` in `game/p2.js`, `game/version.json` and the version in `android/AndroidManifest.xml`, then push.
2. Put the full commit hash of that push into `game/release.json` and raise `n` by 1:
   - announced: `"next": {"v": "3.1", "sha": "...", "at": "2027-01-08T17:00:00Z", "m": "...", "t": ["New: ..."]}`. `at` is UTC. The date can be announced before `sha` is known; add `sha` before the date.
   - at once: put it into `"live"` and set `"next": null`.

### Messages to players
Add `"push": {"id": "easter27", "title": "...", "text": "...", "until": "2027-04-05T20:00:00Z"}` next to `live` in `game/release.json` and raise `n` by 1. Phones with app 3.0.9 or newer and reminders turned on show each `id` once, within a few hours and only between 9:00 and 21:00.

### Gift codes
`python3 tools/new_code.py CODE --until 2027-01-31T22:59:59Z --chips 20 --cash 15 --boost 10`, then push `game/codes.json`. Only a hash of the code is stored. No game update is needed.

Changes in `android/` need a new upload to Google Play.

### Google Play bundle
`UPLOAD_KEYSTORE=... UPLOAD_PASS=... BUNDLETOOL=... android/build.sh` also makes the signed `.aab`. The upload key is private and must never be added to this repository.
</details>
