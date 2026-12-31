#!/bin/bash
# APK za testiranje; ce je podan UPLOAD_KEYSTORE, naredi se AAB za Google Play (BUNDLETOOL = pot do bundletool.jar)
set -e
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-/home/claude/sdk}; BT=$SDK/build-tools/36.0.0; PL=$SDK/platforms/android-36/android.jar
rm -rf out; mkdir -p out/cls out/dex
$BT/aapt2 compile --dir res -o out/res.zip
link() { $BT/aapt2 link "$@" -I $PL --manifest AndroidManifest.xml out/res.zip --min-sdk-version 24 --target-sdk-version 36 -A assets; }
link -o out/base.apk
javac -g:none -XDstringConcat=inline -source 8 -target 8 -bootclasspath $PL -d out/cls src/com/luckycasino/tycoon/*.java 2>&1 | grep -v "warning\|Picked" || true
[ -f out/cls/com/luckycasino/tycoon/MainActivity.class ] || { echo 'Java compile failed'; exit 1; }
$BT/d8 --lib $PL --min-api 24 --output out/dex $(find out/cls -name '*.class') 2>&1 | grep -v Picked || true
cp out/base.apk out/unsigned.apk && (cd out/dex && zip -q -j ../unsigned.apk classes.dex)
$BT/zipalign -f -p 4 out/unsigned.apk out/aligned.apk
[ -f debug.keystore ] || keytool -genkeypair -keystore debug.keystore -storepass android -keypass android -alias key -keyalg RSA -keysize 2048 -validity 36500 -dname "CN=LuckyCasino"
$BT/apksigner sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android --out LuckyCasinoTycoon.apk out/aligned.apk
$BT/apksigner verify LuckyCasinoTycoon.apk && ls -l LuckyCasinoTycoon.apk
[ -n "$UPLOAD_KEYSTORE" ] || exit 0
link --proto-format -o out/proto.apk
mkdir -p out/base/manifest out/base/dex && (cd out/base && unzip -q ../proto.apk && mv AndroidManifest.xml manifest/ && cp ../dex/classes.dex dex/ && zip -q -r ../base.zip .)
rm -f LuckyCasinoTycoon.aab
java -cp "$BUNDLETOOL" com.android.tools.build.bundletool.BundleToolMain build-bundle --modules=out/base.zip --output=LuckyCasinoTycoon.aab
jarsigner -keystore "$UPLOAD_KEYSTORE" -storepass:env UPLOAD_PASS -sigalg SHA256withRSA -digestalg SHA-256 LuckyCasinoTycoon.aab upload > /dev/null
jarsigner -verify LuckyCasinoTycoon.aab | grep -q "jar verified" && ls -l LuckyCasinoTycoon.aab
