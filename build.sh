#!/bin/bash
# Build TN Lich Nha APK with the local SDK in ~/workspace/android-build.
# Manual build only (no Gradle), house pattern from ytmusic-phone/build.sh,
# with build-tools 28.0.3 and JDK17.
# Signed with the SAME keystore as the YT Music apps (never copied, referenced
# by absolute path; never write its passwords anywhere but this script,
# which is the house pattern from the TV/phone builds).
set -e
cd "$(dirname "$0")"
SDK="$HOME/workspace/android-build/sdk"
BT="$SDK/build-tools/28.0.3"
PLAT="$SDK/platforms/android-28/android.jar"
export JAVA_HOME="$HOME/workspace/android-build/jdk17"
export PATH="$JAVA_HOME/bin:$PATH"
APK="release/TNLichNha-v1.4.0.apk"
KEYSTORE="$HOME/workspace/ytmusic-tv/ytmusic.keystore"

if [ ! -f "$KEYSTORE" ]; then
    echo "ERROR: house keystore not found at $KEYSTORE (signing must use it)"
    exit 1
fi

# Lunar-algorithm tests must pass before any APK is built.
node test/lunar-test.js

rm -rf build/gen build/classes build/dex build/app-unsigned.apk build/app.apk build/aligned.apk build/assets
mkdir -p build/gen build/classes build/dex build/assets/assets release

echo "[1/6] aapt2 compile + link"
"$BT/aapt2" compile --dir res -o build/compiled.zip
"$BT/aapt2" link -o build/app-unsigned.apk -I "$PLAT" \
    --manifest AndroidManifest.xml --java build/gen \
    build/compiled.zip

echo "[2/6] javac"
find src build/gen -name '*.java' > build/sources.txt
javac -encoding UTF-8 -source 8 -target 8 -cp "$PLAT" -d build/classes @build/sources.txt

echo "[3/6] d8"
(cd build/classes && "$JAVA_HOME/bin/jar" cf ../classes.jar .)
"$BT/d8" --lib "$PLAT" --output build/dex build/classes.jar

echo "[4/6] pack dex + web assets (offline app: index.html + lunar.js)"
cp build/app-unsigned.apk build/app.apk
(cd build && zip -uj app.apk dex/classes.dex >/dev/null)
cp web/index.html web/lunar.js build/assets/assets/
(cd build/assets && zip -r ../app.apk assets >/dev/null)

echo "[5/6] zipalign + sign"
"$BT/zipalign" -f 4 build/app.apk build/aligned.apk
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass pass:android \
  --key-pass pass:android --out "$APK" build/aligned.apk

echo "[6/6] verify"
"$BT/apksigner" verify --print-certs "$APK"
ls -la "$APK"
sha256sum "$APK"
echo BUILD_OK
