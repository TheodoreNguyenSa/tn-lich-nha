# BUILD-REPORT — TN Lịch Nhà APK v1.6.0

Ngày build: 02/12/2026 (giờ Adelaide). Build theo mẫu v1.5.0
(`build-v1.6.sh`, aapt2 → javac → d8 → zipalign → apksigner,
build-tools 28.0.3, JDK17).

## APK
- File: `release/TNLichNha-v1.6.0.apk`
- Size: 83.404 byte
- SHA-256: `eaa50b37b017272dfeb7c98e4c4bf0f4367d4039e4d2174085feadc26fa42a97`
- Package: `com.toannguyeninoz.lichnha`
- versionCode: 3, versionName: 1.6.0, targetSdk: 28, minSdk: 28
- Ký bằng house keystore chung với app YT Music (không copy keystore).
  Cert SHA-256: `d0596b9b4728e68307a323c091e1b7b44293d1ed4863497db5f778e083f68afd`
  (khớp v1.4.0 / v1.5.0).

## Nội dung
Web v1.6.0 đóng gói trong APK (11 asset, offline):
`index.html` (VERSION 1.6.0), `lunar.js`, `supabase-config.js` (key thật,
0 placeholder), `cloud.js`, `settings.js` (mới), `import.js` (mới),
`favicon.svg`, `favicon-192.png`, `favicon-48.png`,
`apple-touch-icon.png`, `privacy.html`.
Tính năng mới so với v1.5.0: mục Cài đặt (cỡ chữ, sáng/tối, VI/EN,
lễ Âm mặc định), module Public Holiday riêng, import Excel/CSV ngày lễ
ghi vào database (bảng Supabase `holidays`), danh sách nước mở.

## Kiểm chứng (tự chạy lệnh, không tin báo cáo tool)
- Lunar test: ALL PASS (18 landmark + round-trip 1.461 ngày).
- `aapt dump badging`: package đúng, versionCode 3, versionName 1.6.0,
  targetSdk 28.
- `unzip -l`: đủ 11 asset web + classes.dex.
- `supabase-config.js` trong APK: 0 placeholder.
- `apksigner verify`: pass, cert SHA-256 khớp keystore nhà.

## GitHub release
- Release: https://github.com/TheodoreNguyenSa/tn-lich-nha/releases/tag/v1.6.0
- Direct link:
  https://github.com/TheodoreNguyenSa/tn-lich-nha/releases/download/v1.6.0/TNLichNha-v1.6.0.apk
- Tải lại từ link release, SHA-256 khớp file local (đã kiểm chứng).

## Giới hạn còn nguyên (như v1.5.0, KHÔNG sửa trong bản này)
- Email login chạy được trong app. Google login KHÔNG quay lại app được
  (session rơi vào trình duyệt ngoài) — dùng Google login trên bản web.
- Chưa kiểm chứng: cài trên điện thoại thật; đăng nhập thật trong app;
  banner cập nhật tự động trên app v1.5.0.

## Chưa làm
- Deploy APK lên website tnlichnha.toannguyenitoz.online
  (cần trình duyệt của Toản, làm lượt sau).
