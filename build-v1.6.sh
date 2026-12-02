#!/bin/bash
# Build TN Lich Nha APK v1.6.0 (login: Email + Google via Supabase).
# Same manual house pattern as build.sh (aapt2 -> javac -> d8 -> zipalign ->
# apksigner, build-tools 28.0.3, JDK17, house keystore shared with YT Music).
# Difference vs v1.4.0: web assets come from ../tn-lich-nha-v1.6/web/
# (index.html, lunar.js, supabase-config.js WITH the real key filled in,
# cloud.js, favicon.svg, favicon-192.png, favicon-48.png,
# apple-touch-icon.png, privacy.html). Manifest is versionCode 2 / 1.5.0.
set -e
cd "$(dirname "$0")"
SDK="$HOME/workspace/android-build/sdk"
BT="$SDK/build-tools/28.0.3"
PLAT="$SDK/platforms/android-28/android.jar"
export JAVA_HOME="$HOME/workspace/android-build/jdk17"
export PATH="$JAVA_HOME/bin:$PATH"
WEBDIR="$HOME/workspace/tn-lich-nha-v1.6/web"
APK="release/TNLichNha-v1.6.0.apk"
KEYSTORE="$HOME/workspace/ytmusic-tv/ytmusic.keystore"

if [ ! -f "$KEYSTORE" ]; then
    echo "ERROR: house keystore not found at $KEYSTORE (signing must use it)"
    exit 1
fi

# 1) Lunar-algorithm tests must pass before any APK is built.
# The repo test uses web/lunar.js; v1.6 lunar.js must be byte-identical.
node test/lunar-test.js
cmp web/lunar.js "$WEBDIR/lunar.js" && echo "lunar.js v1.6 == v1.4.0 (byte-identical)"
# Also run the same test suite directly against the v1.5 file.
sed 's#../web/lunar.js#'"$WEBDIR"'/lunar.js#' test/lunar-test.js > /tmp/lunar-test-v16.js
node /tmp/lunar-test-v16.js

# 2) The v1.5 web bundle must have the real Supabase config (no placeholders).
if grep -q 'YOUR-PROJECT\|YOUR-ANON-KEY' "$WEBDIR/supabase-config.js"; then
    echo "ERROR: supabase-config.js still has placeholders — login would be disabled"
    exit 1
fi
grep -q '1.6.0' "$WEBDIR/index.html" || { echo "ERROR: web index.html is not v1.6.0"; exit 1; }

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

echo "[4/6] pack dex + v1.6 web assets (offline app + login + settings + import)"
cp build/app-unsigned.apk build/app.apk
(cd build && zip -uj app.apk dex/classes.dex >/dev/null)
cp "$WEBDIR/index.html" "$WEBDIR/lunar.js" "$WEBDIR/supabase-config.js" \
   "$WEBDIR/cloud.js" "$WEBDIR/settings.js" "$WEBDIR/import.js" \
   "$WEBDIR/favicon.svg" "$WEBDIR/favicon-192.png" \
   "$WEBDIR/favicon-48.png" "$WEBDIR/apple-touch-icon.png" \
   "$WEBDIR/privacy.html" build/assets/assets/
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
