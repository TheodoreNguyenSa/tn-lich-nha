# TN Lịch Nhà

Ứng dụng lịch Âm – Dương và Sổ Giỗ cho gia đình Việt. Chữ to, nút to,
miễn phí 100%, không quảng cáo. Chạy offline trên điện thoại Android.

- **Hôm Nay:** ngày Âm – Dương, Can Chi, sao Hoàng Đạo/Hắc Đạo, trực,
  giờ Hoàng Đạo, Mùng 1 / Rằm / Tết sắp tới.
- **Âm Dương:** lịch tháng Âm – Dương, bấm ngày xem chi tiết, đổi ngày
  Âm ↔ Dương đúng cả năm nhuận.
- **Ngày Đẹp:** Hoàng Đạo/Hắc Đạo hôm nay, chấm điểm, lọc ngày đẹp
  45 ngày tới theo việc (cưới hỏi, khai trương, động thổ, xuất hành,
  nhập trạch).
- **Sổ Giỗ:** tách Bên Nội – Bên Ngoại, ghi 1 lần theo ngày Âm, tự đổi
  sang ngày Dương mỗi năm, Cáo Giỗ trước 1 ngày, đếm ngược, nhắc
  trước 7 / 3 / 1 ngày.
- **Sự Kiện:** thêm sự kiện theo ngày Dương hoặc Âm, lặp hằng năm,
  nhắc trước 1 ngày (chọn được 2 / 3 / 7 ngày).
- **Văn Khấn:** Giỗ Chính / Cáo Giỗ tự điền tên gia chủ, hương linh,
  địa chỉ, chép được và in khổ A4.
- **Giới Thiệu:** giới thiệu app, hướng dẫn 3 bước, Buy Me a Coffee,
  phiên bản & cập nhật tự động.

## Tải về

Bản mới nhất: xem mục **Releases** — file `TNLichNha-v1.4.0.apk`.
Cài trực tiếp trên điện thoại Android (cho phép "Cài đặt ứng dụng
không xác định" cho trình duyệt/trình quản lý file khi máy hỏi lần đầu).
App tự kiểm tra bản mới khi mở app; có bản mới sẽ hiện băng vàng để
cập nhật, dữ liệu Sổ Giỗ / Sự Kiện không mất.

KHÔNG phát hành trên Play Store — phát hành trực tiếp bằng APK tại đây.

## Kỹ thuật

- WebView chứa app web tĩnh tự đủ (`web/index.html` + `web/lunar.js`),
  dữ liệu Sổ Giỗ / Sự Kiện lưu bằng localStorage trên máy, chạy offline.
- Thuật toán lịch âm: thuật toán Hồ Ngọc Đức (múi giờ +7), kiểm chứng
  bằng `node test/lunar-test.js` (18 mốc + vòng tròn 1.461 ngày
  2024–2027): 2/12/2026 = 24/10 Bính Ngọ, Tết 2027 = 6/2/2027,
  tháng nhuận 6/2025 bắt đầu 25/7/2025.
- Build thủ công bằng SDK local (build-tools 28.0.3, JDK17), ký bằng
  keystore nhà (cùng chứng chỉ với app Nhạc YouTube): xem `build.sh`
  và `BUILD-REPORT-v1.4.0.md`.
- Package: `com.toannguyeninoz.lichnha`, version 1.4.0 (versionCode 1).

## Build

```sh
./build.sh   # chạy test lịch âm trước, rồi build + ký APK vào release/
```

## Liên hệ

- Website: https://toannguyenitoz.au
- Buy Me a Coffee: https://www.buymeacoffee.com/toannguyeninoz
