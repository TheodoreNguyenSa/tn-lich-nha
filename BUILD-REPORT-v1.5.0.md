# TN Lịch Nhà v1.5.0 — Build Report (02/12/2026)

- APK: `release/TNLichNha-v1.5.0.apk`, 62.750 byte
- SHA-256: `d375a7f407afa6c76fc7d387b9e0bcd6722b20725695f1d2d724f10bf7408e0c`
  (kiểm chứng bằng sha256sum local + tải lại từ GitHub release, khớp nhau)
- Package: `com.toannguyeninoz.lichnha`, versionCode 2, versionName 1.5.0,
  targetSdk 28, portrait, quyền INTERNET / ACCESS_NETWORK_STATE /
  REQUEST_INSTALL_PACKAGES
- Ký bằng keystore nhà (chứng chỉ SHA-256
  `d0596b9b4728e68307a323c091e1b7b44293d1ed4863497db5f778e083f68afd`,
  trùng v1.4.0 và YT Music); `apksigner verify`: pass
- Build script: `build-v1.5.sh` (build.sh của v1.4.0 giữ nguyên)
- Web bundle đóng gói (9 file assets): index.html, lunar.js,
  supabase-config.js (đã điền key thật, 0 placeholder), cloud.js,
  favicon.svg, favicon-192.png, favicon-48.png, apple-touch-icon.png,
  privacy.html
- GitHub release: https://github.com/TheodoreNguyenSa/tn-lich-nha/releases/tag/v1.5.0
- Link APK trực tiếp: https://github.com/TheodoreNguyenSa/tn-lich-nha/releases/download/v1.5.0/TNLichNha-v1.5.0.apk

## Kiểm chứng đã chạy

- Lịch âm: `node test/lunar-test.js` — ALL PASS (18 mốc + vòng tròn
  1.461 ngày 2024–2027); 2/12/2026 = 24/10 Bính Ngọ, ngày Canh Tuất;
  Tết 2027 = 6/2/2027
- Smoke test trên file đã đóng gói trong APK (14 kiểm tra): PASS —
  VERSION 1.5.0, `isConfigured()` = true, màn Tài khoản hiện form đăng
  nhập (không còn dòng "Đăng nhập chưa được bật"), nút Google có mặt,
  giỗ local 15/1 Nội → 20/2/2027, Cáo Giỗ 19/2/2027

## Lưu ý quan trọng — đăng nhập Google trong app

- Đăng nhập Email + mật khẩu trong app chạy bình thường (API call
  thuần, session lưu trong localStorage của WebView).
- Đăng nhập Google trong app KHÔNG về được tới app: Google mở trong
  trình duyệt ngoài (shouldOverrideUrlLoading chuyển mọi URL http/https
  ra ngoài, nên không bị lỗi 403 disallowed_useragent), nhưng sau khi
  đăng nhập xong session rơi vào trình duyệt, không quay lại WebView
  của app (redirect Supabase dùng Site URL web). Dùng Google thì đăng
  nhập trên bản web https://tnlichnha.toannguyenitoz.online.
- Muốn Google login về được tới app cần bản sau: Chrome Custom Tabs +
  deep link custom scheme (hoặc Google native sign-in +
  signInWithIdToken).

## Chưa kiểm chứng

- Chưa cài thử trên điện thoại thật; chưa đăng nhập thật trong app;
  banner "có bản mới" trên app v1.4.0 sẽ hiện khi v1.5.0 lên release
  (v1.4.0 tự check GitHub releases/latest).
