# Study Master Academy v2.0 — Multi-Platform Distribution (Web · Windows EXE · iOS IPA)

**Study Master Academy** là nền tảng học tập cá nhân chuyên sâu kết hợp **3 Học viện**:
- **English Academy:** A0 Foundation → IELTS 8.0+ (24 chương, 3.959+ từ vựng, Lộ trình 6 Band `A0→8.5` Điền câu & Nghe chép chính tả, Pronunciation & Writing Studio, Phòng thi IELTS/TOEIC).
- **Embedded Systems Academy:** 70 bài lý thuyết, 50 bài Code tay, 12 thử thách **Debugging Academy** từng bước, 164 Quiz, 85 câu Phỏng vấn, STM32/RTOS/CAN.
- **PCB Design Academy:** 12 cấp độ (36 chương), Stackup 2·4·6·8 lớp, 4 EDA tools, 26 điểm Gerber, cùng **16 Máy tính Kỹ thuật** chuẩn công thức & giới hạn, **16 Dự án kỹ thuật** (kèm Capstone) và **English × Engineering Studio (15 chủ đề)**.

## Truy cập trực tiếp bản Web Live (Đồng bộ Cloud + Offline PWA)
- **Web App:** https://study-en-emb-761038236584.asia-southeast1.run.app/
- Hỗ trợ đăng nhập Google 1-click / Email & Mật khẩu để đồng bộ tiến độ đa thiết bị, BXH XP Tuần, và tự động chạy **100% Offline** qua Service Worker (`study-english-offline-v36`).

## Tải bản cài đặt Offline (GitHub Releases)
1. **iPhone / iPad (`StudyEnglishEmbedded.ipa`):** Gói Capacitor WKWebView ARM64 Mach-O (unsigned) cài qua **TrollStore**, **SideStore / AltStore**, **ESign**, hoặc **Sideloadly**.
   - *Mẹo không hết hạn 7 ngày:* Mở link Web App bằng **Safari → Chia sẻ → Thêm vào Màn hình chính** để học toàn màn hình Offline vĩnh viễn.
2. **Windows 10/11 (`StudyEnglishEmbedded-Win.exe`):** 1 tệp portable Go `embed.FS` chạy ngay không cần cài đặt, tự lưu tiến độ cục bộ trên máy.
3. **Web Tĩnh (`study-english-vn-updated.zip`):** Giải nén mở trực tiếp hoặc triển khai lên bất kỳ static host nào.

## Tài liệu Kiến trúc & Kiểm toán
Xem đầy đủ trong thư mục `docs/`:
- `docs/SYSTEM_AUDIT.md` — Kiểm toán kiến trúc hệ thống
- `docs/FEATURE_MATRIX.md` — Ma trận tính năng hiện có & nâng cấp
- `docs/CONTENT_AUDIT.md` — Chuẩn nội dung và nguồn tham khảo kỹ thuật
- `docs/UPGRADE_ROADMAP.md` — Lộ trình triển khai M0 → M9
