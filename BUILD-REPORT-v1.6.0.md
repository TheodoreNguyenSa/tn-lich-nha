# TN Lịch Nhà v1.6.0 — Build Report

**Ngày:** 02/12/2026. **Trạng thái:** xong, CHƯA deploy live (theo lệnh — chỉ chuẩn bị gói).
**Gói deploy:** `~/workspace/tnlichnha-deploy-v1.6.zip` — 11 file, 62.531 byte, VERSION 1.6.0.
**Source:** `~/workspace/tn-lich-nha-v1.6/web/` (index.html, lunar.js, supabase-config.js, cloud.js, settings.js, import.js, favicon.svg, favicon-192.png, favicon-48.png, apple-touch-icon.png, privacy.html).
**SQL mới:** `~/workspace/tn-lich-nha-v1.6/sql/holidays-schema.sql` — **PHẢI chạy trong Supabase trước khi đồng bộ ngày lễ import lên tài khoản** (xem §5).

## 1. Tính năng mới

### 1.1 Mục Cài đặt (tab thứ 8)
- **Giao diện:** cỡ chữ Vừa / Lớn / Rất lớn + Sáng / Tối (mặc định nền giấy ấm đỏ son – vàng đồng), áp dụng ngay, lưu localStorage.
- **Ngôn ngữ:** Tiếng Việt (mặc định) / English — dịch toàn bộ nhãn chính (nav, tiêu đề, form Sổ Giỗ/Sự Kiện/Văn Khấn, thông báo, Cài đặt, Public Holiday). Bài Văn Khấn giữ tiếng Việt.
- **Ngày lễ Âm mặc định:** 7 loại (Mùng 1, Rằm, Tết Nguyên Đán, Rằm tháng Giêng, Rằm tháng Bảy/Vu Lan, Rằm tháng Chạp/Tất Niên, Tết Trung Thu), mỗi loại có công tắc + nhắc trước 0/1/3 ngày. Hiện trong Lịch Tháng (🌕) + banner Hôm Nay, đánh dấu là lễ mặc định, không lẫn với sự kiện user tự thêm, không xóa nhầm được.
- **Public holiday Úc (SA) / Việt Nam:** công tắc riêng từng nước + nhắc trước 0/1/3 ngày.

### 1.2 Module Public Holiday (tab thứ 9 — "Ngày Lễ" / "Public Holidays")
- Liệt kê ngày lễ theo năm (chọn 2026 / 2027 / 2028), mỗi dòng: ngày dương, thứ trong tuần, tên, cờ/màu theo nước (🇦🇺 / 🇻🇳 / 🌐 nước khác), ghi chú (VD: nghỉ bù, part-day, chỉ SA).
- Mục "Sắp tới" ở đầu: ngày lễ gần nhất của Úc (SA), Việt Nam, lễ Âm + đếm ngược còn bao nhiêu ngày.
- Bộ lọc theo nước (Tất cả / từng nước) + tìm kiếm theo tên.
- Nút "Nhập từ file" + "Tải file mẫu CSV" ngay trong module (vẫn giữ trong Cài đặt). Sau khi import, danh sách + Lịch Tháng + banner cập nhật ngay, không cần tải lại trang.
- Cài đặt thông báo (từng nước + từng loại lễ Âm) chỉnh được ở đây VÀ ở Cài đặt, đồng bộ 2 chiều qua cùng setter.

### 1.3 Danh sách nước MỞ (không hardcode AU/VN)
- Mặc định: Úc (Nam Úc) + Việt Nam. Thêm nước mới trong module Public Holiday hoặc Cài đặt: chọn từ danh sách (US, GB, CA, NZ, SG, KR, JP, DE, FR, IN, PH, TH, MY, ID, CN, TW, HK) hoặc nhập tay tên + mã 2 chữ.
- Nước mới hiện trong bộ lọc, Lịch Tháng, banner Hôm Nay như 2 nước mặc định.
- Mỗi nước có bật/tắt hiển thị riêng + bật/tắt thông báo riêng (+ nhắc trước mấy ngày).
- Xóa nước: chỉ xóa được nước do user thêm hoặc tự tạo khi import (không xóa 2 nước mặc định); hỏi xác nhận, xóa luôn ngày lễ của nước đó.
- Tên nước hiển thị theo ngôn ngữ đang chọn khi có bản dịch, không có thì giữ tên gốc.
- File import: cột nước chấp nhận BẤT KỲ mã 2 chữ nào (alias quen thuộc tự đổi: USA→US, UK→GB...). Nước chưa có trong danh sách thì tự tạo từ cột tên nước (cột 5, tùy chọn), không thì dùng mã làm tên tạm.

### 1.4 Import ngày lễ từ file Excel (.xlsx) / CSV — GHI THẲNG VÀO DATABASE
- Định dạng: `date,name,country,note,country_name` (cột 5 tùy chọn). Ngày YYYY-MM-DD hoặc DD/MM/YYYY. Có/không có dòng tiêu đề đều được. File mẫu CSV tải được cho từng nước.
- CSV đọc bằng code tay (offline hoàn toàn). XLSX cần SheetJS qua CDN (có mạng mới tải được); không tải được thì báo rõ "file Excel cần mạng để đọc, hoặc lưu lại thành CSV rồi nhập" — không lặng lẽ thất bại.
- Xem trước: bảng các ngày đọc được + báo dòng lỗi (sai ngày, thiếu tên, mã nước sai). Chọn chế độ: thay thế toàn bộ ngày lễ đã nhập của năm đó + nước đó, hoặc gộp thêm (trùng ngày + nước thì ghi đè).
- Bấm Xác nhận nhập → ghi ngay vào database: Supabase khi đã đăng nhập, localStorage khi chưa đăng nhập. Bảng riêng `holidays` (KHÔNG nhét vào bảng events). Sau khi ghi: báo đã nhập bao nhiêu ngày + bao nhiêu dòng lỗi bị bỏ qua; Lịch Tháng + banner cập nhật ngay.
- Lần đăng nhập đầu sau khi import local: nếu tài khoản chưa có dữ liệu holidays mà máy đang có thì hỏi 1 lần có đưa lên tài khoản không (đúng cơ chế migration của Sổ Giỗ/Sự Kiện).
- Gỡ hết link/nhắc tới `toannguyenitoz.au` khỏi app (nút web trong Giới Thiệu + email trong privacy.html VI/EN). Giữ Buy Me a Coffee và domain tnlichnha.toannguyenitoz.online. Kiểm chứng bằng grep trong test.

## 2. Bảng holidays (mới) — `sql/holidays-schema.sql`
Cột: `id, user_id, date, name, country (mã 2 chữ, check ^[A-Z]{2}$), year, source (tên file import), note, created_at, updated_at`.
Index: `(user_id)`, `(user_id, year, country)`, unique `(user_id, date, country)` — gộp thêm không nhân đôi.
RLS: 4 policy (select/insert/update/delete) chỉ chủ tài khoản (`auth.uid() = user_id`), giống bảng memorials/events.

## 3. Ngày lễ đã kiểm chứng (2026–2027)

### Úc — Nam Úc (SA)
Nguồn: SafeWork SA "Public holidays" (Public Holidays Act 2023 (SA)) + Fair Work Ombudsman, đối chiếu 4 nguồn, kiểm chứng 02/12/2026.
- **2026 (15 mục):** 1/1 Thu New Year's Day · 26/1 Mon Australia Day · 9/3 Mon Adelaide Cup Day · 3/4 Fri Good Friday · 4/4 Sat Easter Saturday · 5/4 Sun Easter Sunday · 6/4 Mon Easter Monday · 25/4 Sat ANZAC Day (không nghỉ bù) · 8/6 Mon King's Birthday · 5/10 Mon Labour Day · 24/12 Thu Christmas Eve (part-day 19h–24h) · 25/12 Fri Christmas Day · 26/12 Sat Proclamation Day + 28/12 Mon (additional) · 31/12 Thu New Year's Eve (part-day 15h–24h).
- **2027 (16 mục):** 1/1 Fri New Year's Day · 26/1 Tue Australia Day · 8/3 Mon Adelaide Cup Day · 26/3 Fri Good Friday · 27/3 Sat Easter Saturday · 28/3 Sun Easter Sunday · 29/3 Mon Easter Monday · 25/4 Sun ANZAC Day (không nghỉ bù thứ Hai) · 14/6 Mon King's Birthday · 4/10 Mon Labour Day · 24/12 Fri Christmas Eve (part-day) · 25/12 Sat Christmas Day + 27/12 Mon (additional) · 26/12 Sun Proclamation Day + 28/12 Tue (additional) · 31/12 Fri New Year's Eve (part-day).
- Ngoài 2027, code tự tính theo quy luật (Computus Easter, thứ Hai tuần 2 tháng 3/6, thứ Hai tuần 1 tháng 10, quy tắc additional-day của SA) — kiểm tra lại trước khi tin năm sau.

### Việt Nam
Nguồn: lịch nghỉ lễ Bộ Nội vụ (phê duyệt 10/2026, qua Việt Nam News / VnExpress), kiểm chứng 02/12/2026.
- **2026:** 1/1 Thu Tết Dương lịch · 17/2 Tue Tết Nguyên Đán · 26/4 Sun Giỗ Tổ Hùng Vương (+ bù 27/4) · 30/4 Thu · 1/5 Fri · 2/9 Wed Quốc khánh (+ 1/9) · 24/11 Tue Ngày Văn hóa Việt Nam (ngày lễ có lương mới từ 2026).
- **2027:** 1/1 Fri Tết Dương lịch · 6/2 Sat Tết Nguyên Đán · 16/4 Fri Giỗ Tổ Hùng Vương · 30/4 Fri · 1/5 Sat (+ bù Mon 3/5 theo luật lao động, chưa xác nhận) · 2/9 Thu Quốc khánh (+ 3/9 Fri) · 24/11 Wed Ngày Văn hóa Việt Nam.

### Lễ Âm mặc định (tính từ lịch âm đã kiểm chứng: 2/12/2026 = 24/10 Bính Ngọ; Tết 2027 = 6/2/2027)
Mùng 1 hằng tháng · Rằm (15 âm) hằng tháng · Tết Nguyên Đán (17/2/2026, 6/2/2027) · Rằm tháng Giêng (3/3/2026) · Rằm tháng Bảy/Vu Lan (26/8/2026) · Rằm tháng Chạp/Tất Niên (16/2/2026, 5/2/2027) · Tết Trung Thu (25/9/2026, 15/9/2027). Giỗ Tổ Hùng Vương 10/3 âm = 26/4/2026 và 16/4/2027 (khớp lịch âm của app).

## 4. Kiểm chứng (test, đều PASS 02/12/2026)
- `test/holidays-test.js` — ALL HOLIDAY TESTS PASS (lễ SA/VN 2026–2027, lễ Âm, merge settings, i18n).
- `test/smoke-v16.js` — ALL SMOKE TESTS PASS (boot v1.6.0, lịch âm đúng, cỡ chữ/giao diện, VI↔EN không mất dữ liệu, bật/tắt từng nhóm, nhắc lễ, Lịch Tháng, đăng nhập v1.5 không phá, không còn `toannguyenitoz.au`, tab Ngày Lễ: lọc/tìm kiếm/Sắp tới, thêm nước Mỹ bằng tay, import CSV Mỹ 2 dòng → hiện trong bộ lọc + danh sách + Lịch Tháng (🌐), xóa nước Mỹ xóa luôn lễ Mỹ, không xóa được nước mặc định, import GB tự tạo nước từ cột tên nước).
- `test/import-test.js` — ALL IMPORT TESTS PASS (parse CSV tay + XLSX thật bằng SheetJS 0.18.5 với file mẫu `test/fixtures/sample-holidays.xlsx` do openpyxl tạo; gộp/thay thế; insert/upsert/fetch/delete bảng holidays qua mock Supabase; **user B không thấy holidays của user A**; import lần 2 thay thế không nhân đôi; insert thường dòng trùng bị unique index chặn; migration hỏi 1 lần).
- Syntax: `node --check` cho index.html (inline), settings.js, cloud.js, import.js — đều OK.
- `supabase-config.js` và `cloud.js` (logic v1.5) không bị phá — cloud.js chỉ THÊM hàm holidays, không sửa hàm cũ.

## 5. Cần làm trước / sau khi deploy
1. **Chạy `sql/holidays-schema.sql` trong Supabase** (Dashboard → SQL Editor → Run) — nếu chưa chạy, app vẫn chạy: import/đăng nhập không lỗi, ngày lễ import chỉ lưu trên máy + báo rõ lý do; đồng bộ lên tài khoản chỉ hoạt động sau khi chạy SQL.
2. Deploy gói zip lên Cloudflare Pages project `tn-lich-nha` (như v1.5) — CHƯA deploy trong lượt này.
3. APK v1.6: chưa đóng gói (lượt sau, khi web v1.6 được duyệt). Link APK trực tiếp trên site hiện vẫn là v1.5.0.
4. Kiểm chứng live sau deploy: đăng nhập thật, Google login, import file thật trên điện thoại, RLS trên project thật (test hiện tại dùng mock Supabase).

## 6. Giới hạn chưa kiểm chứng
- RLS bảng `holidays` trên Supabase thật (chỉ test bằng mock; SQL viết theo đúng mẫu 2 bảng v1.5 đã chạy thật).
- Đọc file Excel trên điện thoại thật (WebView) — chỉ test SheetJS trên Node.
- Ngày lễ SA/VN sau 2027 (tính theo quy luật, chưa đối chiếu nguồn).
- Google login trong app (giới hạn v1.5, không đổi ở v1.6).
