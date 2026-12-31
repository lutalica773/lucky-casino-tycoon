#!/bin/bash
set -e
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-/home/claude/sdk}; BT=$SDK/build-tools/34.0.0; PL=$SDK/platforms/android-34/android.jar
mkdir -p out/cls out/dex
$BT/aapt2 compile --dir res -o out/res.zip
$BT/aapt2 link -o out/base.apk -I $PL --manifest AndroidManifest.xml out/res.zip --min-sdk-version 24 --target-sdk-version 34 --version-code ${VCODE:-2} --version-name ${VNAME:-1.1} -A assets
javac -g:none -XDstringConcat=inline -source 8 -target 8 -bootclasspath $PL -d out/cls src/com/luckycasino/tycoon/*.java 2>&1 | grep -v "warning\|Picked" || true
[ -f out/cls/com/luckycasino/tycoon/MainActivity.class ] || { echo 'Java compile failed'; exit 1; }
$BT/d8 --lib $PL --min-api 24 --output out/dex $(find out/cls -name '*.class') 2>&1 | grep -v Picked || true
cp out/base.apk out/unsigned.apk && (cd out/dex && zip -q -j ../unsigned.apk classes.dex)
$BT/zipalign -f -p 4 out/unsigned.apk out/aligned.apk
[ -f debug.keystore ] || keytool -genkeypair -keystore debug.keystore -storepass android -keypass android -alias key -keyalg RSA -keysize 2048 -validity 36500 -dname "CN=LuckyCasino"
$BT/apksigner sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android --out LuckyCasinoTycoon.apk out/aligned.apk
$BT/apksigner verify LuckyCasinoTycoon.apk && ls -l LuckyCasinoTycoon.apk
