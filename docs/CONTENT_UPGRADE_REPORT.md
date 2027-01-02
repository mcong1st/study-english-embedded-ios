# Study Master Academy — Content Upgrade Report (v2.0.0 → v2.1.0)

> **Ngày hoàn thành & kiểm chứng:** 2027-01-02  
> **Phạm vi:** Thực thi trọn vẹn 5 Batch từ [`docs/CONTENT_UPGRADE_ROADMAP.md`](CONTENT_UPGRADE_ROADMAP.md) theo ưu tiên **P0 Embedded Academy → P0 PCB Academy → P1 Engineering English → P2 English/IELTS (bảo toàn, không mở rộng thừa, không thêm AI Tutor)**.

---

## 1. Tổng quan Kiểm kê & Kết quả Nâng cấp

| Hạng mục Nội dung | Số lượng Đã Kiểm kê | Trước Nâng cấp (`v2.0.0`) | Sau Nâng cấp (`v2.1.0`) |
| --- | :---: | --- | --- |
| **Bài giảng Embedded Systems** | **70** | 15 A · 45 B · **10 C** · 0 D | **26 A · 44 B · 0 C · 0 D** *(100% có Mastery Map, Objectives, Prerequisites, Graded Check, Checklist; 11 bài P0 có chương chuyên sâu mới)* |
| **Cấp độ PCB Design Academy** | **12** | 6 A · 6 B · 0 C · 0 D | **12 A · 0 B · 0 C · 0 D** *(100% có Mastery Map, Graded Check L3–L6, Checklist; 4 cấp độ được bổ sung chương P0 Thévenin/Inrush/L_crit/Bring-up)* |
| **Dự án Kỹ thuật (Project Center)** | **16** | 1 B (Capstone) · **15 C** · 0 D | **16 A/B (0 C · 0 D)** *(0 placeholder `calculations`; 16/16 có số liệu tính toán thực tế, Block Diagram, Failure Modes, Checklist; Capstone khớp chuẩn 2S LiPo/TB6612FNG/JDY-23A/VL53L0X + 8 Quyết định Thiết kế)* |
| **Máy tính Kỹ thuật (Calculators)** | **16** | **1 D (`uart-baud` OVER8)** · 1 C (`adc-resolution`) · 14 B | **16 A · 0 B · 0 C · 0 D** *(Sửa triệt để lỗi OVER8 + quy ước ST AN2834; 16/16 có Nguyên lý, Biến & Đơn vị, Ví dụ giải mẫu, Cách dùng thiết kế)* |
| **Kịch bản Debugging Academy** | **12** | 12 B | **12 A** *(12/12 có Differential Diagnosis `possibleCauses`, nút nhảy nhanh sang Calculator và Quy tắc phòng ngừa tái diễn `prevention`)* |
| **English × Engineering Studio** | **15 chủ đề (60 thuật ngữ)** | 15 B | **15 A** *(60/60 thuật ngữ đủ `wordFamily`, `collocations`, `exampleSentence`, `commonMisuse`; 15/15 có hộp Kỹ năng đọc Datasheet/Thanh ghi/Timing + link trực tiếp bài Nhúng/Calculator/Debug)* |
| **Exercise Engine Bank** | **30 bài** *(22 → 30)* | 22 bài (chưa gắn nhãn L1–L7) | **30 bài gắn nhãn `L1–L7` + `commonWrongApproaches`** *(bổ sung 8 bài P0 Embedded/PCB L3–L7)* |
| **Độ toàn vẹn Đồ thị Liên kết (Cross-Links)** | Toàn hệ thống | Chưa có đồ thị liên kết | **0 broken links** *(xác minh bằng Unit Test #5 cho 70+12 bài, 16 dự án, 16 máy tính, 12 debug, 15 Eng×Tech)* |

---

## 2. Lỗi Kỹ thuật Nghiêm trọng Đã Sửa

1. **Lỗi Critical E1 — Thanh ghi `USART_BRR` chế độ `OVER8 = 1` (`js/data/engineering-calculators-v36.js`):**
   - **Trước sửa:** Dùng công thức gộp `Math.round(divIdeal * 8)`, cho ra mã hex sai hoàn toàn vị trí bit của STM32.
   - **Sau sửa (chuẩn ST `RM0090 §30.3.4`):** Tách `DIV_Mantissa` (`bits[15:4]`) và `DIV_Fraction` (`bits[2:0]`, bắt buộc `bit[3] = 0`): `BRR = (mantissa << 4) | (frac & 0x07)`. Kiểm chứng bằng Unit Test & Playwright E2E tại `42 MHz, 115200 bps, OVER8=8` → `0x2D5` (sai số `-0.114%`), `OVER16` → `0x16D`.
2. **Sai lệch Quy ước E2 — Công thức 1 LSB SAR ADC (`js/data/engineering-calculators-v36.js`):**
   - **Trước sửa:** Chỉ tính âm thầm `V_ref / (2^N - 1)`.
   - **Sau sửa (chuẩn ST `AN2834`):** Hiển thị chính thức `LSB_SAR = V_ref / 2^N` (`0.8057 mV` tại 12-bit / 3.3 V) đồng thời công khai quy ước đầu cuối `V_ref / (2^N - 1)` (`0.8059 mV`) trong chú thích để tránh nhầm lẫn giữa hai tài liệu.
3. **12 Dự án chứa chuỗi Placeholder `calculations` (`js/data/projects-catalog-v36.js`):**
   - Đã thay thế 100% bằng bài toán tính toán mạch & firmware có số liệu, công thức và đơn vị cụ thể (RC τ/dòng xả tiếp điểm, PWM ARR 25 kHz/50 Hz & AO3400, UART BRR 84 MHz, NTC Beta/Ratiometric Self-Heating, cầu phân áp 0.1% + dòng kẹp BAT54S, BLE 20B MTU, Encoder x4 16-bit wrap-around + INA180, W25Q64 `t_SE` 400 ms & Wear Leveling, CAN 500k F103/F407 + Bus Load 13%, FreeRTOS Stack/LSI `17–47 kHz` IWDG, Buck `12V→5V/2A` + P-MOSFET ngược cực, Modbus `T3.5` + RS485 Fail-Safe Bias `+254 mV`).
4. **Lệch Cấu hình Tham chiếu Capstone (`js/data/academy-labs-projects-v34.js`):**
   - Đã đồng bộ hoàn toàn về phần cứng tham chiếu: **STM32F103C8T6 + STM32F407VET6 · CAN 500 kbit/s · VL53L0X · MPU6050 · JDY-23A BLE · SPI TFT · TB6612FNG · 2S LiPo (6.0–8.4 V)** kèm đầy đủ **8 Quyết định Thiết kế Kỹ sư** và tuyên bố minh bạch rằng đây là cấu hình tham chiếu cần tự đo kiểm thực tế.

---

## 3. Các Module & Nội dung Chuyên sâu Đã Bổ sung

- **`js/data/curriculum-mastery-map-v37.js` (Batch 2):**
  - Bổ sung Chương chuyên sâu cho toàn bộ **10 bài Embedded Grade C** (`e5-l3`, `e3-l10`, `e2-l15`, `e4-l4`, `e4-l5`, `e4-l6`, `e5-l6`, `b2-l8`, `b2-l9`, `b2-l11`): D-Cache Coherency Cortex-M7 (ST AN4839) & bẫy CCM RAM, tính `Z_target` PDN & Anti-Resonance, Startup/Linker `.ld`/`.map`, Bare-Metal vs FreeRTOS decision matrix, SEGGER RTT vs UART `printf` latency, tính tuổi thọ pin CR2032 & 5 nguồn rò µA, tính cửa sổ dung sai `LSI` (`17–47 kHz`) cho `IWDG` & Hardware Safe State, TCP Framing/SocketCAN Error Frames, U-Boot FIT/A-B `bootcount`, và Core Dump/`strace`/`ASan`.
  - Bổ sung Chương **Tích hợp Cảm biến Thực chiến (`VL53L0X` ToF & `MPU6050` IMU)** vào bài `e2-l8` (xử lý đa cảm biến `XSHUT`, thanh ghi `0x8A`, `Model ID 0xEE`, `WHO_AM_I 0x68`, quy đổi `16384 LSB/g`, và cứu hộ bus I2C 9 xung `SCL`).
  - Bổ sung 4 Chương P0 cho PCB Academy (`pcb-l1` Thévenin/Norton + STM32 Minimum System 6 khối; `pcb-l6` Inrush Current + P-MOSFET Reverse-Polarity đúng chiều D–S; `pcb-l7` Critical Length `L_crit = t_r/(6·t_pd)`; `pcb-l12` Bảng kiểm tra thông mạch nguội & định mức đóng điện 4 bước).
- **Liên kết 2 chiều Toàn hệ thống (`embedded-view.js`, `academy-hub.js`, `practice-center.js`, `eng-bridge-view.js`):**
  - Từ mọi trang bài học Embedded/PCB đều có nút nhảy thẳng sang Calculator, Debugging Case, Dự án và English × Engineering tương ứng — và ngược lại.

---

## 4. Kiểm thử Đã Chạy Thực tế (Evidence)

1. **Syntax Check (`node --check`):** 100% file JS chỉnh sửa và thêm mới sạch lỗi cú pháp.
2. **Unit Test Suite (`node --test tests/unit-core.test.mjs`):** **6/6 PASS (0 fail)** — bao gồm kiểm chứng Schema v1→v2 Migration & Rollback, Cloud Sync `mergeSnapshots`, `uart-baud` `OVER8 = 0x2D5` / `OVER16 = 0x16D`, `adc-resolution` ST `AN2834` `0.8057 mV`, Mastery Map `70/70` Embedded + `12/12` PCB + **0 broken cross-links**, 16 Projects (0 placeholders, Capstone 8 Decisions), 60/60 Eng-Tech vocab, và 30 L1–L7 exercises.
3. **Playwright E2E Regression (`python3 tests/e2e-regression.py`):** **PASS — 0 console/page errors, `DESKTOP_OVERFLOW_PX: 0`, `MOBILE_OVERFLOW_PX: 0`**, kiểm chứng thực tế trên Chromium Desktop `1440×900` và Mobile `390×844` + tự review 4 ảnh chụp màn hình.
4. **Bảo toàn Dữ liệu Người dùng & Offline:** Schema `lexipath_private_v1` giữ nguyên tương thích 100% với `v2.0.0`, Service Worker nâng cấp lên `study-english-offline-v37`.

---

## 5. Hạn chế Còn tồn đọng (Trung thực & Minh bạch)

Để tránh tuyên bố quá mức, các điểm sau vẫn còn tiềm năng nâng cấp sâu hơn ở các phiên bản tương lai:
1. **Bài tập kiểm định cá nhân hóa cho 56/70 bài Embedded còn lại:** Trong 70 bài Embedded, 14 bài cốt lõi P0 và toàn bộ 12 cấp PCB có câu hỏi tính toán/chẩn đoán viết tay chuyên biệt (`SPECIFIC_MASTERY`), còn 56 bài Embedded khác (nhiều bài ở phần cơ bản/phụ trợ hoặc Embedded Linux nâng cao) hiện dùng mẫu khung chuẩn sinh tự động gắn theo tiêu đề/công thức của bài (đạt ngưỡng Grade B, chưa phải đề bài thiết kế riêng từng bài như 26 bài P0 kia).
2. **Trình biên dịch C / Mô phỏng SPICE trực tiếp trên trình duyệt:** Ứng dụng vẫn giữ nguyên tắc trung thực — KHÔNG giả lập chạy biên dịch C hay mô phỏng SPICE ảo mà không có engine thật; người học phân tích code/công thức và kiểm chứng trên STM32CubeIDE / KiCad / SPICE thực tế.
3. **Đóng gói iOS `.ipa` trên Linux runner:** Do hàng đợi macOS GitHub-hosted bị nghẽn, bản `.ipa` tiếp tục đóng gói lại khung Mach-O ARM64 Capacitor đã biên dịch thật từ Xcode (`v1.0.33`, magic `cffaedfe`) kèm mã web `www/` mới nhất của `v2.1.0` (chưa chạy build Xcode gốc mới trên macOS).
