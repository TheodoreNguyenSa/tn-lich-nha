# TN Lịch Nhà — v1.4.0 — Build Report

**Date:** 02/12/2026
**App:** TN Lịch Nhà, package `com.toannguyeninoz.lichnha`
**Version:** 1.4.0 (versionCode 1, release đầu), targetSdk 28, portrait only,
giao diện tiếng Việt, chữ to nút to
**APK:** `release/TNLichNha-v1.4.0.apk`
**Size:** 33,441 bytes
**SHA-256:** `d57430ae9e5b01c7c55312de3d604ea9db9a734d45214114741853ab4b77293f`
**Signing:** same house keystore as the YT Music apps
(`~/workspace/ytmusic-tv/ytmusic.keystore`, never copied);
cert SHA-256 `d0596b9b4728e68307a323c091e1b7b44293d1ed4863497db5f778e083f68afd` —
**identical to the YT Music TV v1.1.4 / Phone v1.0.1 certificate**
(verified with `apksigner verify --print-certs`).

## What the APK is

A WebView wrapper (`src/.../MainActivity.java`) around the self-contained
offline web app in `web/` (`index.html` + `lunar.js`), packed as APK assets.
All 7 tabs are in the APK: Hôm Nay, Âm Dương, Ngày Đẹp, Sổ Giỗ
(Nội/Ngoại), Sự Kiện, Văn Khấn, Giới Thiệu. Memorial/event data is stored
in the WebView's localStorage on the phone; the app works offline.
Internet is used only for the auto-update check (GitHub releases API) and
for opening external links (Buy Me a Coffee, website, release page) in the
browser. Native bridge: `AndroidBridge.notify()` posts a system
notification once a day when a gio/event is due tomorrow;
`AndroidBridge.openUrl()` opens external links outside the WebView.

## Tests (all passing)

- **Lunar algorithm** (`node test/lunar-test.js`, run by `build.sh` before
  every build): 18 anchor checks + round-trip solar→lunar→solar for all
  1,461 days 2024–2027, **ALL LUNAR TESTS PASS**. Anchors:
  2/12/2026 = 24/10 Bính Ngọ (Canh Tuất, tháng Kỷ Hợi); 9/11/2026 = 1/10;
  9/12/2026 = 1/11; 23/12/2026 = Rằm 15/11; Tết 2027 = 6/2/2027
  (1/1 Đinh Mùi); Tết 2026 = 17/2/2026; Trung Thu 2026 = 25/9/2026;
  tháng nhuận 6/2025 bắt đầu 25/7/2025 (cả hai chiều).
- **App smoke test** (Node + DOM stubs, `/tmp/smoke.js`): renders Hôm Nay,
  Lịch Tháng, Ngày Đẹp, Sổ Giỗ, Sự Kiện, Văn Khấn without errors.
  Verified in the smoke run: hôm nay hiện đúng 24/10 âm, Canh Tuất,
  sao Kim Quỹ Hoàng Đạo, trực Bế; giỗ âm 15/1 → giỗ dương 20/2/2027,
  Cáo Giỗ 19/2/2027, còn 80 ngày; văn khấn tự điền đúng tên gia chủ
  Nguyễn Xuân Toản và ngày 15 tháng 1.
  One real bug found and fixed by this smoke test: `renderGoodList()`
  crashed when the purpose select had no value; now defaults to "all".
- **APK verification:** `build.sh` full build: aapt2 compile/link → javac →
  d8 → zipalign → apksigner sign → verify: **BUILD_OK**.
  `aapt dump badging`: package `com.toannguyeninoz.lichnha`, versionCode 1,
  versionName 1.4.0, `launchable-activity` MainActivity, portrait,
  permissions INTERNET, ACCESS_NETWORK_STATE, REQUEST_INSTALL_PACKAGES.
  APK contents: `classes.dex`, `assets/index.html`, `assets/lunar.js`,
  icon, manifest. `node --check` passes on `lunar.js` and the inline app JS.
  Grep clean: all 7 tab ids, Buy Me a Coffee link, website link, version
  1.4.0 present in the packed `index.html`.

## Known limits / honest verification status

- **NOT tested on a real phone yet** — Toản tests the APK on his real
  phone before sharing it widely. Test exactly: install (allow "Install
  unknown apps" once), open → Hôm Nay shows 24/10 Bính Ngọ; add a test
  gio (15/1 Nội) → shows 20/2/2027 + Cáo Giỗ 19/2/2027; add a test event
  for tomorrow → banner + system notification appear; Văn Khấn fills the
  owner/address; Giới Thiệu → "Kiểm tra ngay" says up to date on v1.4.0;
  kill and reopen → saved gio/event are still there.
- The "Update available" banner itself cannot be tested until a release
  newer than 1.4.0 exists — first live test at v1.4.1. (Same limit as the
  web v1.4.0 auto-update: it only takes effect from 1.4.0 onward.)
- Hoàng Đạo/Hắc Đạo, Trực and giờ Hoàng Đạo follow the vạn niên tables
  anchored to the verified 2/12/2026 (Kim Quỹ Hoàng Đạo, trực Bế) and are
  labelled "tham khảo" in the app; they are not a substitute for a
  thầy xem ngày.
- Not on Play Store by Toản's decision (02/12/2026) — direct APK via
  GitHub release only; auto-update stays enabled for this channel.
