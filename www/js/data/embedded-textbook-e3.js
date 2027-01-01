window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_TEXTBOOK = window.LexiApp.EMBEDDED_TEXTBOOK || {};

/* Giáo trình Chuyên sâu Toàn tập — Chặng E3 (11/11 bài: Thiết kế Phần cứng, PCB 2-4-6-8 Lớp, SI & PI) */
Object.assign(window.LexiApp.EMBEDDED_TEXTBOOK, {
  'e3-l1': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Hệ thống — Sơ đồ Khối & Bảng Dự toán Công suất (Power Budget)',
        paragraphs: [
          'Kỹ sư phần cứng chuyên nghiệp KHÔNG BAO GIỜ mở KiCad/Altium lên vẽ Schematic ngay lập tức! Bước đầu tiên luôn là vẽ **Sơ đồ Khối (System Block Diagram)** chỉ rõ: nguồn cấp từ đâu (`USB-C 5V / Pin Li-Ion / Adapter 24V`), chia thành những đường áp nào (`5V / 3.3V_DIG / 3.3V_ANA / 1.8V`), MCU nối với ngoại vi nào qua giao thức gì (SPI/I2C/UART/CAN) và kiểm tra ngay xem **có đủ chân ngoại vi không (Pinmux trên STM32CubeMX)**!',
          'Tiếp theo là lập bảng **Power Budget**: cộng tổng dòng đỉnh (Peak Current) của TẤT CẢ các linh kiện trên mỗi nhánh nguồn rồi nhân hệ số dự phòng **`× 1.5 – 2.0`** để chọn IC nguồn Buck/LDO. Ví dụ: STM32 (80mA) + ESP32 Wi-Fi đỉnh (500mA) + Màn hình OLED (40mA) + Cảm biến/LED (50mA) = `670 mA` → nhánh `3.3V` bắt buộc chọn IC nguồn chịu ít nhất `1.2A – 1.5A` (không dùng LDO 300mA hay 500mA sát ngưỡng!).'
        ]
      },
      {
        title: 'Chương 2: Kỹ năng Chọn Đúng Linh Kiện Trên LCSC / DigiKey & 5 Bẫy BOM Thực Tế',
        paragraphs: [
          'Khi tra mã linh kiện trên LCSC/DigiKey, luôn lọc theo 5 tiêu chí sắt: (1) **Trạng thái `Active` & Tồn kho lớn (`> 5.000 pcs`)** tránh chọn mã `NRND / Obsolete` sang tháng sau hết hàng; (2) **Ưu tiên `JLCPCB Basic Parts`** (được nạp sẵn trên khay máy SMT miễn phí, còn Extended Parts tốn thêm `$3/mã` phí đổi khay!); (3) **Derating điện áp & công suất**: tụ nguồn chọn áp `≥ 2× V_run`, điện trở chịu `≥ 2× P_run`, MOSFET tra `R_DS(on)` đúng tại `V_GS = 3.3V`; (4) **Vỏ SMD thống nhất**: ưu tiên `0603` (dễ hàn tay lẫn dán máy, tránh trộn lẫn 0402/0603/0805 lung tung); (5) **Bẫy DC Bias & I_sat**: tụ nguồn dùng `X7R/X5R`, tụ thạch anh dùng `C0G/NP0`, cuộn cảm Buck chọn loại bọc từ (**Shielded**) có `I_sat ≥ 1.3–1.5× I_peak`!'
        ]
      },
      {
        title: 'Chương 3: Tạo Symbol Sạch & Footprint Chuẩn IPC-7351 Không Bao Giờ Sai Chân',
        paragraphs: [
          'Đừng bao giờ tin 100% thư viện tải trôi nổi trên mạng mà không kiểm tra lại bản vẽ cơ khí (**Package Drawing**) cuối Datasheet! Một **Footprint chuẩn IPC-7351** gồm 5 lớp rõ ràng: `Copper Pad` (dư mũi hàn Toe +0.25–0.3mm nếu định hàn tay), `Solder Mask` (+0.05mm quanh Pad), `Solder Paste` (mở lỗ Stencil 100% cho chân thường, riêng bụng **Thermal Pad QFN chỉ mở 50–60% dạng lưới cửa sổ** để không bị dư thiếc đẩy nổi bụng IC!), `Silkscreen` (vẽ viền ngoài & chấm tròn Pin 1 rõ nét, CẤM đè lên Pad đồng!), và `Courtyard` (+0.25mm chống cấn va chạm giữa các linh kiện). Trước khi gửi xưởng, hãy **in file PCB tỷ lệ 1:1 ra giấy A4** rồi đặt linh kiện thật lên ướm thử từng chân!'
        ]
      }
    ],
    workedExample: 'So sánh chi phí đặt hàn PCBA 5 bo tại JLCPCB: Nếu BOM dùng 12 mã trở/tụ rải rác thuộc `Extended Parts`, riêng tiền phí nạp khay đã mất `12 × $3 = $36`! Gom chuẩn hóa lại dùng đúng các trị số thuộc `Basic Parts` (`10kΩ`, `4.7kΩ`, `1kΩ`, `100Ω`, `100nF 50V X7R`, `10µF 25V X5R` vỏ 0603/0805) → tiền phí nạp khay giảm xuống **`$0`**!',
    realWorldDebug: 'Bo mạch mới nhận từ xưởng về hàn chip QFN/SOIC không vừa hoặc chân Pin 1 bị ngược? Nguyên nhân kinh điển là tải nhầm Footprint `SOIC-8 Narrow (3.9mm)` thay vì `SOIC-8 Wide (5.3mm)`, hoặc dùng bản vẽ **Bottom View** trong Datasheet mà quên lật gương lên Top View! Luôn đối chiếu `Pitch (e)`, `Span` và xem trước 3D STEP trên PCB!',
    refs: ['IPC-7351B — Generic Requirements for Surface Mount Design and Land Pattern Standard', 'JLCPCB Parts Library & SMT Assembly Guidelines']
  },

  'e3-l2': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Giải phẫu 6 Khối Bắt Buộc Trong Hệ Tối Thiểu STM32 (ST AN4488)',
        paragraphs: [
          'Để một chip trần STM32F4/F1/L4/H7 chạy ổn định ngay từ lần cấp điện đầu tiên, bản Schematic tối thiểu theo đúng **ST AN4488** bắt buộc phải đủ 6 khối: (1) **Cổng USB-C + 2 điện trở `5.1kΩ` ở chân `CC1` và `CC2` xuống GND** (thiếu 2 con trở này, cục sạc Type-C chuẩn sẽ KHÔNG BAO GIỜ cấp nguồn 5V ra!); (2) **Lọc nguồn `VDD/VSS` đa điểm**: MỖI cặp chân `VDD/VSS` đều có 1 tụ `100nF X7R` đặt sát `< 2mm`, cộng 1 tụ Bulk `4.7–10µF`; (3) **Nguồn Analog `VDDA / VREF+`**: lọc riêng qua **Ferrite Bead** (hoặc trở `10Ω`) + tụ `1µF // 100nF` (trên nhiều dòng STM32, **KHÔNG cấp nguồn `VDDA` thì chip không thể khởi động hoặc hỏng khối Reset/PLL!**); (4) **Tụ ổn áp lõi nội `VCAP_1 / VCAP_2`** (trên F4/F7/H7: bắt buộc lắp đúng `2.2µF` Low-ESR theo Datasheet — quên tụ này chip chết đứng không boot!); (5) **Mạch Reset `NRST`** (tụ `100nF` xuống GND, STM32 có sẵn Pull-up nội `40kΩ`) & **`BOOT0`** (kéo xuống GND qua `10kΩ` để boot từ Flash!); (6) **Cổng nạp `SWD`** đủ 5 chân (`3V3, SWDIO, SWCLK, NRST, GND`)!'
        ]
      },
      {
        title: 'Chương 2: Thiết kế Mạch Dao Động Thạch Anh (`HSE` & `LSE`) Chuẩn ST AN2867',
        paragraphs: [
          'Thạch anh không khởi động được là lỗi cực kỳ phổ biến khi tự vẽ bo STM32! Khi chọn thạch anh `8MHz / 16MHz / 25MHz` (hoặc `32.768kHz`), phải kiểm tra 2 công thức trong **ST AN2867**: (1) **Tính 2 tụ tải `C_L1, C_L2`:** `C_L1 = C_L2 = 2 × (C_L − C_stray)` với `C_stray ≈ 3–5 pF` (tụ ký sinh chân chip + mạch in). Ví dụ thạch anh ghi `C_L = 12 pF` → `C_L1 = C_L2 = 2 × (12 − 4) = 16 pF` → chọn chuẩn **`15 pF` hoặc `18 pF` gốm `C0G/NP0`**!; (2) **Hệ số dự trữ độ lợi (`Gain Margin ≥ 5`)**: đặc biệt với thạch anh `32.768 kHz` (`LSE`) công suất siêu nhỏ, bắt buộc chọn loại có `C_L` nhỏ (`6 pF – 7 pF`) và `ESR` thấp (`≤ 50–70 kΩ`) theo đúng bảng khuyến nghị của ST!'
        ]
      },
      {
        title: 'Chương 3: Layout Hệ Tối Thiểu Không Bị Nhiễu Xung Nhịp Hay Treo Nạp SWD',
        paragraphs: [
          'Trên PCB, hãy đặt thạch anh và 2 tụ tải `C_L1, C_L2` **sát ngay 2 chân `OSC_IN / OSC_OUT` (`< 5mm`)**, nối chân GND của 2 tụ và vỏ kim loại thạch anh thẳng về chân `VSS` gần nhất, **KHÔNG đi bất kỳ đường dây tín hiệu/nguồn nào băng ngang dưới bụng thạch anh** và bao vòng GND Guard Ring xung quanh! Với cổng USB-C `D+ / D−`, đặt chip bảo vệ ESD điện dung siêu thấp (`USBLC6-2SC6`, `< 3pF`) ngay sát chân cổng USB-C trước khi dẫn cặp dây vi sai `90Ω` vào MCU.'
        ]
      }
    ],
    workedExample: 'Kiểm tra hệ tối thiểu `STM32F405RGT6` (LQFP64): Có 4 chân `VDD` → đặt 4 tụ `100nF (0603 X7R)` sát từng chân; 2 chân `VCAP_1, VCAP_2` → đặt 2 tụ `2.2µF / 10V X7R (0603)` nối xuống GND; `VDDA` qua Ferrite `600Ω@100MHz` + tụ `1µF // 100nF`; `BOOT0` kéo `10kΩ` xuống GND (có nút kéo lên `3V3` nếu muốn nạp DFU qua USB!); thạch anh `8MHz` (`C_L = 12pF`) kèm 2 tụ `15pF C0G`!',
    realWorldDebug: 'Cắm cáp Type-C từ cục sạc / laptop Type-C-to-Type-C vào bo STM32 tự thiết kế nhưng đo `VBUS = 0V` (trong khi cắm dây USB-A-to-Type-C lại có 5V)? 100% do quên gắn **2 con trở `5.1kΩ` độc lập từ `CC1` xuống GND và `CC2` xuống GND** (cấm nối chung 2 chân CC vào 1 con trở vì cáp E-marked sẽ lỗi nhận dạng!).',
    refs: ['ST AN4488 — Getting Started with STM32F4xxxx MCU Hardware Development', 'ST AN2867 — Oscillator Design Guide for STM32 Microcontrollers']
  },

  'e3-l3': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Tính Độ Rộng Đường Mạch Theo Tiêu Chuẩn IPC-2221 & Số Via Song Song',
        paragraphs: [
          'Mỗi đường đồng trên PCB đều có điện trở riêng phụ thuộc chiều dài `L`, bề rộng `W` và độ dày đồng (`1 oz = 35 µm`, `2 oz = 70 µm`). Khi dòng điện `I` chạy qua, nhiệt lượng tỏa ra `P = I²·R` làm nóng đường mạch. Theo tiêu chuẩn **IPC-2221** (mức tăng nhiệt an toàn `ΔT = 10°C`, đồng `1 oz` lớp ngoài): `0.20mm` chịu ~`0.4A` (tín hiệu), `0.50mm` chịu ~`0.75A`, `1.0mm` chịu ~`1.3A`, `2.0mm` chịu ~`2.4A`, `4.0mm` chịu ~`4.2A`! Lưu ý: đường đồng đi ở **lớp trong (Inner Layer)** bị bọc kín trong nhựa FR4 tản nhiệt kém hơn một nửa nên phải vẽ **rộng gấp đôi** lớp ngoài cho cùng mức dòng!',
          'Mỗi lỗ Via phổ thông (`lỗ khoan 0.3mm / vòng đồng 0.6mm`) chỉ chịu an toàn khoảng **`0.5A – 0.8A`**. Do đó khi đường nguồn `2A` chuyển lớp từ Top xuống Bottom, bắt buộc đặt **3–4 Via song song** (tuyệt đối không bóp nghẹt cả dòng 2A qua 1 lỗ Via nhỏ xíu biến thành cầu chì!).'
        ]
      },
      {
        title: 'Chương 2: Kỹ thuật Layout PCB 2 Lớp Không Nhiễu — Bảo vệ Mặt Phẳng GND Bottom',
        paragraphs: [
          'Bí quyết sống còn của mạch 2 lớp chuyên nghiệp: **Hãy coi lớp Top (L1) là lớp đi dây & đặt linh kiện, còn lớp Bottom (L2) là Mặt Phẳng GND Nguyên Vẹn!** Khi sắp xếp linh kiện (Placement) thông minh theo đúng dòng chảy tín hiệu, bạn sẽ đi được 90–95% dây ngay trên lớp Top. Nếu bắt buộc phải vượt chéo một dây trên Top, chỉ luồn dây đó xuống lớp Bottom làm một **chiếc cầu siêu ngắn (`< 10 mm`)** rồi ngoi lên lại Top ngay lập tức — tuyệt đối không kéo những sợi dây dài 8–10 cm chạy dọc chẻ đôi mặt phẳng GND Bottom!',
          'Sau khi đổ đồng **Copper Pour (GND)** cho cả 2 mặt, hãy bật chế độ **Remove Dead Copper (xóa các đảo đồng cô lập)** và rải **Via Stitching** (khâu lỗ Via GND dọc mép bo cách `5–10mm` và quanh các khối nguồn/MCU) để 2 mặt GND bám chặt cùng một điện thế.'
        ]
      },
      {
        title: 'Chương 3: Các Luật Cơ Khí & Chế Tạo Thực Tế Trước Khi Đặt Xưởng',
        paragraphs: [
          'Luôn kiểm tra 5 chi tiết thực tế mà DRC mặc định hay bỏ sót: (1) **Đường viền bo (`Edge.Cuts`)** khép kín 100%, bo tròn 4 góc bán kính `2–3mm` cho đẹp và an toàn cầm nắm; (2) **Lỗ bắt vít `M3`** (lỗ `3.2mm`) chừa vùng cấm đặt linh kiện bán kính `≥ 3.5–4mm` quanh tâm lỗ để đầu ốc kim loại không đè chạm tụ SMD!; (3) **Đồng cách mép bo `≥ 0.3–0.5mm`** để lưỡi phay của nhà máy không cắt chạm lộ đồng gây chập vỏ kim loại; (4) **Ký hiệu Silkscreen (`J1: +12V / GND`, hướng công tắc, tên phiên bản `Rev 1.0`)** rõ ràng, cỡ chữ tối thiểu `0.8–1.0mm`, KHÔNG đè lên Pad hàn; (5) **Bật Teardrop (giọt nước)** ở chân Via/Pad để mạch cực bền khi hàn tháo nhiều lần!'
        ]
      }
    ],
    workedExample: 'Tính sụt áp trên dây nguồn `12V / 2A` dài `10 cm`, rộng `1.0 mm` trên đồng `1 oz` (`R_sheet ≈ 0.5 mΩ/square`): Số ô vuông = `100mm / 1.0mm = 100 squares` → Điện trở dây `R = 100 × 0.5 mΩ = 0.05 Ω` → Sụt áp `ΔV = 2A × 0.05Ω = 0.10 V`, công suất nóng dây `P = 0.20 W`! Tăng lên `2.0 mm` giúp giảm ngay một nửa sụt áp và nhiệt độ!',
    realWorldDebug: 'Hàn tay chân tụ/IC nối với mặt phẳng GND đổ đồng lớn bị dính cục thiếc xỉn, mũi hàn dí mãi thiếc không chịu chảy (Cold Solder Joint)? Vì bạn đã tắt chế độ **Thermal Relief (4 nan tản nhiệt)** cho Pad linh kiện, khiến cả mảng đồng GND khổng lồ hút sạch nhiệt của mũi hàn! Hãy bật Thermal Relief cho Pad linh kiện (chỉ dùng Direct Connect cho Via GND và bụng Thermal Pad tản nhiệt IC!).',
    refs: ['IPC-2221A — Generic Standard on Printed Board Design', 'Robert Feranec / Phil\'s Lab — 2-Layer PCB Layout Best Practices']
  },

  'e3-l4': {
    readMin: 12,
    chapters: [
      {
        title: 'Chương 1: Kỹ thuật Hàn Dán SMD Chuẩn Xưởng (Hàn Mỏ Hàn Tay vs Khò Nhiệt + Kem Thiếc)',
        paragraphs: [
          'Hàn linh kiện dán SMD (0603, SOIC, LQFP64) thực tế dễ và nhanh hơn hàn chân cắm rất nhiều nếu làm đúng quy trình: (1) **Hàn R/C 0603 bằng mỏ hàn:** tráng 1 giọt thiếc nhỏ lên ĐÚNG 1 Pad trước → dùng nhíp giữ linh kiện đặt phẳng vào, chấm mỏ hàn cho chảy thiếc cố định 1 đầu → hàn đẹp đầu còn lại → chấm lại đầu đầu tiên với thêm chút **Nhựa thông dạng Gel (Flux tốt như Amtech/Kingbo)**!; (2) **Hàn IC nhiều chân LQFP64 (Drag Soldering):** định vị chuẩn 4 góc chân IC vào Pad rồi chấm cố định 2 chân chéo nhau → bôi ngập **Flux gel** dọc cả hàng chân → kéo nhẹ đầu mỏ hàn dao (mũi K hoặc mũi móng ngựa BCM2) mang ít thiếc lướt đều dọc hàng chân — sức căng bề mặt + Flux sẽ tự tách từng chân bóng loáng không dính cầu! Nếu lỡ dính cầu thiếc 2 chân, bôi thêm Flux rồi dùng **dây hút thiếc (Solder Wick)** hút sạch trong 2 giây!',
          'Với **IC có bụng tản nhiệt (QFN, Buck IC)**, bắt buộc dùng **Kem thiếc (Solder Paste Sn63/Pb37 nhiệt chảy 183°C hoặc Sn42/Bi58 138°C)** + **Bàn gia nhiệt (Hot Plate)** hoặc **Máy khò nhiệt** (`~280–320°C`, lưu lượng gió vừa phải kẻo thổi bay tụ 0603!). Sau khi hàn xong, rửa sạch toàn bộ Flux dư bằng **cồn công nghiệp IPA 99%** và bàn chải mềm để chống rò dòng bề mặt (đặc biệt quan trọng với mạch Analog/thạch anh!).'
        ]
      },
      {
        title: 'Chương 2: Quy trình Bring-up Board 4 Bước An Toàn — 100% Không Bao Giờ Nổ Mạch Mới',
        paragraphs: [
          'Sai lầm lớn nhất khi nhận bo mới về là cắm thẳng vào cổng USB laptop hoặc Adapter 12V/5A! Hãy tuân thủ tuyệt đối **4 bước Bring-up chuẩn phòng Lab công nghiệp**:',
          '**Bước 1 — Soi kính lúp & Đo nguội (KHÔNG CẤP ĐIỆN!):** kiểm tra hướng chân Pin 1 mọi IC, vạch cực Diode/Tụ hóa; dùng đồng hồ đo thông mạch kiểm tra trở kháng giữa `Vin–GND`, `5V–GND`, `3.3V–GND` (chấp nhận `> 100Ω` sau khi tụ nạp ổn định; nếu kêu bíp `< 10Ω` là đang chập!).',
          '**Bước 2 — Cấp nguồn Giới hạn Dòng (Current-Limited Bench PSU):** đặt đúng áp `5V/12V` nhưng vặn giới hạn dòng cực nhỏ **`50–100 mA`**! Bật nguồn quan sát ngay đồng hồ dòng: nếu dòng nhảy kịch trần `100 mA` và áp sụt về `0.5V` → tắt ngay và tìm điểm nóng (bằng cồn IPA nhỏ giọt bay hơi hoặc camera nhiệt) mà **chưa kịp làm cháy 1 con linh kiện nào!**',
          '**Bước 3 — Kiểm tra Tầng Nguồn & Tín hiệu Sống:** đo xác nhận `5.0V`, `3.30V` (soi Oscilloscope thấy gợn `< 30mVpp`), chân `NRST ≈ 3.3V`, chạm tay/camera nhiệt xem có IC nào ấm bất thường không.',
          '**Bước 4 — Kết nối SWD & Chạy Bài Test Từng Khối:** kết nối ST-Link đọc đúng Chip ID → nạp bài **Blinky LED** kiểm tra thạch anh HSE chạy đúng tần số → test lần lượt UART, I2C Scanner, SPI JEDEC ID, rồi mới đóng tải công suất!'
        ]
      }
    ],
    workedExample: 'Phát hiện lỗi chập `3.3V–GND` trên bo mới có 15 tụ gốm song song (tất cả đều đo 0Ω!): Đặt nguồn Bench PSU ở **`1.0 V` (an toàn không phá chip 3.3V!)**, giới hạn dòng **`300–500 mA`**, cấp vào `3.3V–GND`, rồi dùng bông tẩm cồn IPA quét nhẹ mặt bo — đúng con tụ gốm bị nứt chập sẽ làm cồn **bốc hơi khô cong ngay trong 1 giây**!',
    realWorldDebug: 'Bo mới nạp được code Blinky nhưng vừa cắm tải hoặc chạm tay vào thạch anh là treo? Rửa sạch hoàn toàn cặn nhựa thông dính quanh chân thạch anh và mạch hồi tiếp `FB` của nguồn Buck bằng cồn IPA 99% (nhựa thông bẩn hút ẩm tạo điện trở rò vài trăm kΩ làm lệch áp hồi tiếp Buck và tắt dao động thạch anh!).',
    refs: ['IPC-A-610 — Acceptability of Electronic Assemblies (Solder Joint Standards)', 'EEVblog — SMD Soldering & Board Bring-up Tutorial Series']
  },

  'e3-l5': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Tại sao Lên PCB 4 Lớp Là Bước Nhảy Vọt Về EMI/EMC & Cách Làm Chủ Altium Designer',
        paragraphs: [
          'Altium Designer là công cụ thiết kế phần cứng được hơn 80% doanh nghiệp điện tử/IoT/Robotics tại Việt Nam sử dụng. Thế mạnh cốt lõi của Altium nằm ở **hệ thống Luật Phân cấp bằng Query (`Design → Rules`)**, **Layer Stack Manager tích hợp bộ giải trở kháng Simbeor**, **Cross-Select Mode (`T→O→L`)**, **Interactive Length Tuning** và tệp xuất sản xuất tự động hóa **`.OutJob`**.',
          'Khi nâng cấp từ 2 lớp lên **4 lớp** (`1.6mm`), lớp Prepreg giữa mặt tín hiệu ngoài và mặt phẳng GND trong chỉ còn **`0.10–0.21 mm`** (mỏng gấp 8–16 lần bo 2 lớp!). Năng lượng sóng điện từ bị giam chặt trong khe hẹp `0.1mm` đó thay vì lan rộng ra không gian → giúp **giảm bức xạ EMI 15–20 dB**, giảm nhiễu xuyên âm Crosstalk xuống 10 lần và cho phép đi dây chuẩn **`50Ω` / `90Ω USB` / `100Ω Ethernet`** với độ rộng gọn gàng `0.16–0.30 mm`!'
        ]
      },
      {
        title: 'Chương 2: 2 Kiến trúc 4 Lớp Kinh điển (`Sig/GND/PWR/Sig` vs `Sig+PWR/GND/GND/Sig+PWR`)',
        paragraphs: [
          'Xem chi tiết mặt cắt SVG tại tab **🧱 Stackup 2 · 4 · 6 · 8 Lớp**! Tóm gọn quy tắc chọn: (1) Dùng **`L1: Sig+PWR / L2: Solid GND / L3: Solid GND / L4: Sig+PWR`** (kiến trúc Rick Hartley) cho mọi mạch cần đạt chuẩn EMC/RF/USB/STM32 tốc độ cao — vì CẢ L1 và L4 đều bám sát mặt GND đặc, khi chuyển lớp L1↔L4 chỉ cần cắm 1 **Return Via GND** sát `< 1.5mm`!; (2) Dùng **`L1: Fast Sig / L2: Solid GND / L3: PWR Plane / L4: Slow Sig`** khi bo có nhiều IC công suất cần phân phối dòng lớn qua L3 — nhưng nhớ giữ toàn bộ dây nhanh ở L1, thụt biên L3 vào `0.5–1mm` (Luật 20H) và đặt tụ Stitching `100nF` khi nhảy tầng!'
        ]
      },
      {
        title: 'Chương 3: Bộ 7 Luật Bắt Buộc Phải Cài Trong Altium `Design → Rules` Trước Khi Đi Dây',
        paragraphs: [
          '(1) **Electrical → Clearance:** `0.15–0.20mm` mặc định, `≥ 3.5mm` cho Net Class `HV_220V`; (2) **Routing → Width:** `Signal = 0.2mm`, `Power_3V3 = 0.5mm`, `Power_Main = 1.5–2.5mm` bằng Query `InNetClass(\'Power\')`; (3) **Differential Pairs Routing:** gán cặp `_P / _N` với trở kháng `90Ω` (USB) / `100Ω` (Eth) từ Stack Manager; (4) **Routing Via Style:** `0.6mm OD / 0.3mm Drill` mặc định; (5) **Plane → Polygon Connect Style:** `Relief Connect` cho Pad linh kiện, `Direct Connect` cho Via (`IsVia`); (6) **Solder Mask Expansion:** `0.05mm`; (7) **Silk to Solder Mask Clearance:** `≥ 0.15mm` để chữ không bao giờ in đè lên chân hàn!'
        ]
      }
    ],
    workedExample: 'Thiết lập Query phân biệt Via và Pad khi đổ đồng trong Altium `Polygon Connect Style`: Tạo Rule 1 (ưu tiên cao hơn) với Query `IsVia` → chọn **`Direct Connect`** (giúp Via GND nối đặc 100% không bị giảm dòng); Rule 2 (mặc định `All`) → chọn **`Relief Connect`** (`4 conductors`, `0.25mm`) để hàn tay tụ/trở không bị dính cục thiếc!',
    realWorldDebug: 'Trong Altium vừa sửa lại vị trí dây nhưng mặt đồng GND cũ vẫn giữ nguyên hình cũ gây báo lỗi DRC `Clearance Violation` hàng trăm chỗ? Bấm phím tắt **`T → G → A`** (**Repour All Polygons**) để phần mềm tính lại toàn bộ mặt đồng sau mỗi lần chỉnh sửa!',
    refs: ['Rick Hartley — PCB Stackup & Grounding Best Practices (AltiumLive)', 'Altium Academy — Rules-Driven PCB Design & Layer Stack Manager']
  },

  'e3-l6': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Bảo vệ 4 Tầng Cho Cổng Nguồn Vào (Không Bao Giờ Cháy Do Cắm Ngược / Sốc Áp)',
        paragraphs: [
          'Mạch chạy ở nhà máy, xe hơi hay tay người dùng cuối sớm muộn cũng bị cắm ngược cực nguồn, chập tải hoặc ăn xung sét lan truyền! Mọi cổng nguồn công nghiệp (`12V / 24V`) cần chuỗi bảo vệ 4 tầng theo đúng thứ tự từ giắc cắm vào trong: **(1) Cầu chì tự phục hồi PTC (`Polyfuse`)** ngắt khi quá dòng/chập mạch → **(2) Diode TVS công suất (`SMBJ15A` cho 12V, `SMBJ28A` cho 24V)** kẹp xung đột biến/Load Dump xuống GND trong tích tắc → **(3) Chống ngược cực bằng P-MOSFET** (sụt áp chỉ `~20 mV` so với `0.7V` của Diode thường!) → **(4) Mạch lọc nhiễu Common-Mode Choke + Tụ Bulk** trước khi vào Buck Converter!',
          'Bí quyết mắc **P-MOSFET chống ngược cực** chuẩn: nối **nguồn vào `V_in` vào chân Drain (`D`)**, đầu ra sang mạch nối vào chân **Source (`S`)** (trái ngược với cách dùng công tắc bình thường để Diode ký sinh bên trong dẫn mồi ban đầu!), chân **Gate (`G`)** kéo xuống GND qua trở `100kΩ`. Nếu nguồn `V_in > 18V` (như hệ `24V` có thể vọt lên `30V`), BẮT BUỘC mắc thêm **Diode Zener `12V` giữa `G` và `S`** để bảo vệ cực Gate không bị đánh thủng quá giới hạn `V_GS_max = ±20V`!'
        ]
      },
      {
        title: 'Chương 2: Bảo vệ ESD Chuẩn IEC 61000-4-2 (`±8kV Contact / ±15kV Air`) Trên Cổng Dữ Liệu',
        paragraphs: [
          'Mùa hanh khô, cơ thể người đi trên thảm tích tĩnh điện lên tới `10–15 kV` — chỉ một cái chạm tay vào cổng USB hay nút nhấn là đủ đánh xuyên lớp oxit Gate mỏng vài nanô-mét của STM32! Khi chọn **Diode TVS cho đường dữ liệu**, PHẢI soi chỉ số **Điện dung ký sinh (`C_j`)**: đường nút nhấn/UART chậm dùng TVS `50–200pF` thoải mái, nhưng **USB 2.0 (`480 Mbps`) / Ethernet / HDMI** bắt buộc dùng TVS chuyên dụng điện dung siêu thấp **`C_j < 1–3 pF`** (`USBLC6-2SC6`, `TPD4E05U06`, `PESD5V0X1UL`) nếu không tụ TVS sẽ bóp méo nát sóng cao tốc!',
          'Luật layout SỐ 1 cho TVS: **Đặt TVS NGAY SÁT chân giắc cắm ngoài (< 3mm)** sao cho đường dây tín hiệu đi **XUYÊN QUA Pad TVS trước rồi mới đi vào IC** (không rẽ nhánh chữ T dài sang TVS vì tự cảm nhánh rẽ sẽ để gai sét đi thẳng vào MCU trước khi TVS kịp mở!).'
        ]
      },
      {
        title: 'Chương 3: Khi Nào Phải Cách Ly Galvanic (Optocoupler / Digital Isolator + Nguồn Cách Ly)?',
        paragraphs: [
          'Trong nhà máy lớn, hai tủ điện cách nhau 100 mét có thể chênh lệch điện thế đất (**Ground Loop Potential**) lên tới `10–50V`! Nếu nối thẳng dây GND giữa 2 tủ qua RS485/CAN, dòng đất khổng lồ sẽ chạy xuyên qua bo mạch đốt cháy chip thu phát! Giải pháp triệt để là **Cách ly Galvanic hoàn toàn**: cắt đứt mặt đồng GND giữa 2 vùng (tạo khe trống `≥ 2.5–4mm`), dùng **Digital Isolator (`ISO7741`, `ADuM1201`)** hoặc **Isolated Transceiver (`ADM2587E`, `ISO1042`)** kèm biến áp DC-DC cách ly (`B0505S-1W`) để nuôi riêng phía Bus!'
        ]
      }
    ],
    workedExample: 'Chọn Diode TVS cho đường nguồn `24V DC` công nghiệp (bình thường dao động tối đa `26.4V`, IC Buck chịu tối đa `40V`): Tra Datasheet dòng `SMBJ`: chọn **`SMBJ28A`** có **Stand-off Voltage `V_RWM = 28V`** (> 26.4V nên bình thường KHÔNG dẫn rò dòng!), **Breakdown `V_BR ≈ 31.1V`**, và **Clamping Voltage `V_C = 45.4V`** ở xung đỉnh 13A (nên chọn Buck `45–60V` như `LMR36520` là bất tử!).',
    realWorldDebug: 'Bo mạch chạy nguồn 24V bị chập cháy ngay con P-MOSFET chống ngược cực dù cắm ĐÚNG chiều nguồn? Kiểm tra ngay: bạn quên gắn **Diode Zener `12V` bảo vệ chân `G–S`** khiến `V_GS = -24V` vượt quá giới hạn `±20V` làm thủng lớp cách điện oxit cổng Gate ngay tích tắc bật điện!',
    refs: ['TI Application Note SLVA139 — Reverse Current/Battery Protection Circuits', 'STMicroelectronics AN5686 — ESD Protection Design Guidelines (IEC 61000-4-2)']
  },

  'e3-l7': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Nguyên lý Hoạt động Của Nguồn Xung Buck & Bản Chất Của "Vòng Nóng" (Hot Loop)',
        paragraphs: [
          'Trong mạch Buck đồng bộ (`V_out = D × V_in`), dòng điện qua cuộn cảm `L` và tụ ra `C_out` là dòng liên tục (hình tam giác mượt), nhưng **dòng điện qua tụ vào `C_IN` và hai MOSFET đóng/ngắt bên trong IC lại là dòng XUNG VUÔNG bị cắt bật đột ngột hàng trăm nghìn lần/giây (`di/dt` cực đại!)**. Vòng khép kín **`C_IN(+) → MOSFET Trên → MOSFET Dưới (hoặc Diode Schottky) → C_IN(−)`** gọi là **Hot Loop (Vòng Nóng)**!',
          'Diện tích vòng Hot Loop tỷ lệ thuận với độ tự cảm ký sinh `L_loop` và năng lượng bức xạ EMI! Nếu đặt `C_IN` cách IC Buck `2 cm`, mỗi lần MOSFET ngắt dòng `3A` trong `10 ns`, tự cảm dây `20 nH` tạo ra đỉnh gai áp **`V_ring = L · di/dt = 20nH × 3A / 10ns = +6 Volt`** cộng dồn lên `V_in` làm nổ chết IC Buck và bắn nhiễu khắp dải 30–300 MHz!'
        ]
      },
      {
        title: 'Chương 2: 5 Quy tắc Layout Nguồn Xung Buck Chạy Êm Ru Ngay Lần Đầu (TI Power Seminar)',
        paragraphs: [
          '(1) **Đặt tụ gốm `C_IN` (`10µF // 100nF X7R`) NGAY SÁT chân `VIN` và `GND` của IC Buck (`< 2mm`)**, ưu tiên giữ toàn bộ Hot Loop trên CÙNG 1 lớp Top không nhảy Via!; (2) **Nút chuyển mạch `SW` (chân `SW` → cuộn cảm `L`):** đây là nút có điện áp nhảy `0V ↔ 24V` siêu nhanh (`dv/dt` cực đại — phát nhiễu điện trường mạnh!) nên đổ đồng **VỪA ĐỦ RỘNG để tải dòng nhưng NGẮN NHẤT CÓ THỂ**, tuyệt đối không đổ đồng tràn lan biến nút `SW` thành tấm ăng-ten!; (3) **Đường hồi tiếp `FB` (Feedback):** dây cực nhạy trở kháng cao! Phải đặt cặp trở phân áp `FB` sát chân IC, lấy điểm đo từ sau tụ `C_out` rồi đi **vòng tránh xa cuộn cảm `L` và nút `SW`**!; (4) **Cuộn cảm `L` bọc từ (Shielded)** đặt sát nút `SW`, không đi dây nhạy cảm (ADC/I2C/FB) luồn dưới bụng cuộn cảm!; (5) **Mặt phẳng `L2 Solid GND`** đặt ngay dưới mạch Buck (cắm 4–6 Via GND sát chân GND của `C_IN`, IC và `C_out`) giúp triệt tiêu từ trường vòng nóng tới 80%!'
        ]
      },
      {
        title: 'Chương 3: Lựa Chọn Cuộn Cảm `L`, Tụ `C_out` & Tụ Bootstrap `C_boot`',
        paragraphs: [
          'Tính nhanh cuộn cảm Buck chuẩn (chọn độ gợn dòng cuộn cảm `ΔI_L ≈ 30% × I_out_max`): `L = (V_out × (V_in − V_out)) / (V_in × f_sw × ΔI_L)`, chọn dòng bão hòa **`I_sat ≥ 1.3 × (I_out_max + ΔI_L/2)`**. Luôn nhớ đặt tụ `C_boot` (`100nF X7R`) thật sát 2 chân `BOOT` và `SW` để nạp điện mở MOSFET kênh N phía trên!'
        ]
      }
    ],
    workedExample: 'Thiết kế Buck `TPS54302` (`f_sw = 400 kHz`) hạ `12V → 3.3V / 2A`: Chọn `ΔI_L = 0.3 × 2A = 0.6A` → `L = (3.3 × 8.7) / (12 × 400k × 0.6) = 9.97 µH` → chọn cuộn cảm bọc từ **`10 µH`**, dòng đỉnh `I_peak = 2 + 0.3 = 2.3A` → chọn **`I_sat ≥ 3.5A`**, `DCR < 60 mΩ`! Tụ vào `2 × 10µF / 25V X7R (0805)` + `100nF` sát chân VIN; tụ ra `2 × 22µF / 10V X5R (0805)`!',
    realWorldDebug: 'Mạch Buck ra đúng `3.3V` khi không tải nhưng hễ gắn tải `1A` thì áp tụt xuống `2.6V`, cuộn cảm kêu "rè rè" (nghe được bằng tai!) và IC nóng bỏng? 2 thủ phạm hàng đầu: (1) Cuộn cảm có **`I_sat` quá nhỏ** bị bão hòa lõi từ!; (2) Dây hồi tiếp `FB` đi sát nút `SW` hoặc chui dưới bụng cuộn cảm bị dính nhiễu làm vòng điều khiển dao động dưới tần số (Sub-harmonic Oscillation)!',
    refs: ['Texas Instruments SLVA477B — Basic Calculation of a Buck Converter\'s Power Stage', 'TI Application Report AN-1149 — Layout Guidelines for Switching Power Supplies']
  },

  'e3-l8': {
    readMin: 12,
    chapters: [
      {
        title: 'Chương 1: Soi Lỗi DFM / DFA & Kiểm tra Bộ File Xuất Xưởng (Gerber · Drill · BOM · CPL)',
        paragraphs: [
          'Trước khi trả tiền đặt mạch thật (PCB trần) hoặc đặt hàn lắp ráp tự động (PCBA), bạn BẮT BUỘC tự mình thực hiện quy trình **Sign-off DFM (Design for Manufacturing)** và **DFA (Design for Assembly)**! Không bao giờ gửi thẳng file xuất ra mà chưa mở xem lại bằng phần mềm **Gerber Viewer độc lập** (KiCad Gerber Viewer, Gerbv, hoặc JLCPCB Online Viewer) — vì đôi khi cấu hình xuất bị quên lớp `Edge.Cuts`, ngược gương lớp Bottom, hoặc mất file lỗ khoan `Excellon Drill`!',
          'Trọn bộ hồ sơ sản xuất PCBA hoàn chỉnh gồm đúng 3 gói: (1) **`Gerber + Drill (.zip)`** chứa đầy đủ lớp đồng (`GTL/GBL/G1/G2`), mặt nạ hàn (`GTS/GBS`), lưới kem thiếc (`GTP/GBP`), chữ in (`GTO/GBO`), đường cắt bo (`GKO`) và lỗ khoan (`DRL`); (2) **`BOM (.csv)`** liệt kê `Comment, Designator, Footprint, LCSC Part #`; (3) **`CPL / Pick-and-Place (.csv)`** ghi tọa độ tâm `Mid X, Mid Y`, mặt `Layer` và góc xoay `Rotation` cho robot gắp dán SMT!'
        ]
      },
      {
        title: 'Chương 2: 5 Lỗi Đặt Xưởng Đắt Giá Nhất & Cách Tránh 100%',
        paragraphs: [
          '(1) **Lệch góc xoay 90°/180° trong file CPL:** mỗi thư viện định nghĩa gốc 0° của IC/Diode khác nhau — LUÔN kiểm tra kỹ ảnh xem trước **SMT Placement Preview 3D** của nhà máy, đối chiếu từng chấm **Pin 1 của IC, vạch Cathode Diode và cực dương `+` Tụ hóa** trước khi bấm duyệt sản xuất!; (2) **Lỗ không mạ đồng (NPTH) vs có mạ (PTH):** lỗ định vị nhựa trên cổng USB-C/giắc cắm phải là NPTH hoặc có đường kính đủ lớn; (3) **Lắp linh kiện 2 mặt không cần thiết:** chỉ cần 1 con tụ dán lỡ nằm ở mặt Bottom cũng bắt bạn trả thêm phí hàn mặt 2 (`+$20–$30`) → gom 100% linh kiện SMD lên mặt Top nếu có thể!; (4) **V-Cut cắt sát tụ gốm SMD:** khi bẻ tách vỉ PCB, lực uốn cơ học sẽ làm nứt ngầm tụ gốm MLCC (`0603/0805`) đặt gần mép `< 2mm` gây chập nguồn sau vài tháng sử dụng!; (5) **Thêm 3 điểm căn quang học (`Fiducial Marks`, pad đồng tròn `1mm`, mask mở `2mm`)** ở 3 góc bo nếu đặt hàn chip mịn QFN/BGA!'
        ]
      }
    ],
    workedExample: 'Mẹo xuất PCBA siêu nhàn không lo lệch góc xoay: Trên **EasyEDA** dùng 1-click sang JLCPCB; trên **KiCad 8/9** cài plugin **Bouni / Fabrication Toolkit** (tự động xoay góc CPL chuẩn JLCPCB và nén sẵn `Gerber + BOM + Positions` đúng tên cột!); trên **Altium** dùng `.OutJob` chuẩn hóa xuất 1 lần cho mọi phiên bản Rev 1.0 → Rev 2.0!',
    realWorldDebug: 'Nhà máy gửi email Hold đơn hàng báo `Acid trap / Sliver` hoặc `Hole-to-copper clearance < 0.25mm`? Kiểm tra các góc dây chụm nhọn `< 45°`, các mảnh mặt nạ hàn (Solder Mask Sliver) quá mỏng giữa 2 chân IC pitch 0.4mm (`< 0.08mm`), và đặt lại `Hole-to-Copper Clearance ≥ 0.25mm` trong Design Rules!',
    refs: ['JLCPCB Capabilities & SMT Assembly File Preparation Guide', 'IPC-D-325 — Documentation Requirements for Printed Boards']
  },

  'e3-l9': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Tư Duy Hiện Đại Về Tín Hiệu — Năng Lượng Chạy Trong Điện Môi, KHÔNG Chỉ Trong Đồng!',
        paragraphs: [
          'Để thực sự làm chủ Signal Integrity (SI), bạn cần bước qua quan niệm cũ của mạch điện DC: ở tần số cao (MHz – GHz), tín hiệu không chỉ là dòng electron chảy chậm trong dây đồng, mà là **sóng điện từ (trường `E` và `H`) lan truyền trong lớp nhựa điện môi FR4 nằm GIỮA dây tín hiệu và mặt phẳng GND tham chiếu** với vận tốc `v = c / √ε_eff ≈ 15 cm/ns` (`6 inch/ns`)!',
          'Chính vì năng lượng nằm ở khe điện môi giữa dây và mặt GND, nên **hễ mặt GND bên dưới bị cắt đứt 1 khe rãnh**, trường điện từ lập tức bị bung rộng ra tìm đường vòng → vừa làm **thay đổi trở kháng đột ngột** (dội sóng phản xạ), vừa biến khe hở đó thành **ăng-ten khe (Slot Antenna)** bắn nhiễu EMI ra khắp phòng đo EMC!'
        ]
      },
      {
        title: 'Chương 2: Quy tắc Vàng Eric Bogatin — Thời gian Sườn lên `t_r`, `f_knee` & Độ dài Tới hạn `L_crit`',
        paragraphs: [
          'Phân tích chuỗi Fourier cho thấy một xung vuông có biên độ hài đáng kể trải dài tới **tần số gối `f_knee = 0.5 / t_r`** (chỉ phụ thuộc thời gian chuyển sườn `t_r`, KHÔNG phụ thuộc tần số lặp lại Clock!). Do đó, một dây LED hay SPI chỉ chạy `1 MHz` nhưng có sườn lên sắc `t_r = 1 ns` vẫn mang năng lượng hài mạnh tới **`500 MHz`**!',
          'Độ dài đường dây mà từ đó hiệu ứng phản xạ sóng bắt đầu nghiêm trọng gọi là **Độ dài tới hạn (`L_crit ≈ t_r × v / 6`)**: với `v ≈ 15 cm/ns`, ta có công thức nhẩm siêu nhanh **`L_crit [cm] ≈ 2.5 × t_r [ns]`**. Ví dụ `t_r = 1.5 ns` → `L_crit = 3.75 cm`: bất kỳ dây đồng nào dài quá `3.75 cm` bắt buộc phải xem là **Đường truyền sóng (Transmission Line)** và phối hợp trở kháng!'
        ]
      },
      {
        title: 'Chương 3: Cơ chế Phản xạ Sóng (`Γ`), Series Termination `33Ω` & Nhiễu Xuyên Âm (Crosstalk)',
        paragraphs: [
          'Khi sóng chạy tới đầu thu CMOS (trở kháng vào `Z_L ≈ ∞`), hệ số phản xạ `Γ_L = (Z_L − Z_0) / (Z_L + Z_0) = +1` → sóng dội ngược 100% về nguồn. Nếu đầu phát MCU có trở kháng ra thấp `Z_out ≈ 15–20Ω` (không khớp với `Z_0 = 50Ω`), sóng tiếp tục phản xạ âm (`Γ_S ≈ -0.5`) dội qua lại nhiều lần tạo ra hiện tượng **Ringing / Overshoot**! Khi ta đặt điện trở nối tiếp **`R_s = Z_0 − Z_out ≈ 22–33Ω`** NGAY SÁT chân phát (`< 5mm`), ta biến `Z_S = 50Ω` → `Γ_S = 0` → sóng phản xạ quay về nguồn bị **hấp thụ triệt tiêu hoàn toàn sau đúng 1 nhịp**, sóng vuông ở đầu thu phẳng lì như cắt!',
          'Để triệt **Nhiễu Xuyên Âm (Crosstalk NEXT/FEXT)** giữa 2 dây chạy song song: (1) Giảm tối đa chiều cao điện môi `H` tới mặt GND (lên 4–6 lớp có `H = 0.1mm` giảm nhiễu mạnh gấp 10 lần bo 2 lớp!); (2) Áp dụng **Luật 3W** (khoảng cách tâm–tâm `≥ 3× W`, với Clock/Analog nâng lên `5W`); (3) Hạ `GPIO Slew Rate` trong Firmware xuống mức thấp nhất đủ dùng!'
        ]
      }
    ],
    workedExample: 'Mạch STM32F4 kết nối Flash QSPI chạy `48 MHz`, chân `SCK` đặt `GPIO_SPEED_FREQ_HIGH` có `t_r = 2.0 ns`, dây PCB dài `7.5 cm`: (1) `f_knee = 0.5 / 2ns = 250 MHz`; (2) `L_crit = 2.5 × 2.0 = 5.0 cm` → Vì `7.5 cm > 5.0 cm`, BẮT BUỘC đặt điện trở Series Termination `33Ω (0402/0603)` cách chân `SCK` của STM32 `< 5mm` và giữ mặt GND L2 nguyên vẹn bên dưới!',
    realWorldDebug: 'Đọc Flash SPI ở 10MHz thì chuẩn, tăng lên 36MHz thì thỉnh thoảng bị sai 1–2 bit ngẫu nhiên? Chấm Oscilloscope (que `10×` + lò xo GND) vào chân `SCK` ngay tại chip Flash: bạn sẽ thấy gai Overshoot vọt lên `4.4V` và Undershoot tụt xuống `-0.8V` gây kích đúp cạnh Clock! Hàn nối tiếp con trở `22–33Ω` sát chân phát STM32 là hết sạch lỗi bit!',
    refs: ['Eric Bogatin — Signal and Power Integrity: Simplified (3rd Ed.)', 'Howard Johnson — High-Speed Digital Design: A Handbook of Black Magic']
  },

  'e3-l10': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Power Delivery Network (PDN) & Công thức Trở Kháng Mục Tiêu `Z_target`',
        paragraphs: [
          'Mạng cấp nguồn **PDN** gồm toàn bộ hệ thống từ bộ ổn áp Buck/VRM → mặt phẳng nguồn `PWR/GND` → tụ Bulk → tụ Decoupling → chân đóng gói IC. Nhiệm vụ tối thượng của PDN là giữ điện áp tại chân chip nằm trong dải sai số cho phép (thường `±3–5%`) ngay cả khi lõi CPU đột ngột thay đổi dòng tải `ΔI` trong vài nanô-giây! Ngưỡng cần đạt là **Trở kháng mục tiêu `Z_target = (V_DD × %Ripple) / ΔI_transient`**. Mọi thiết kế PDN đều xoay quanh mục tiêu duy nhất: giữ đường cong `|Z_PDN(f)| < Z_target` từ DC lên tới tần số hoạt động tối đa!'
        ]
      },
      {
        title: 'Chương 2: Tự Cảm Lắp Đặt (`L_mount`) & Bẫy Cộng Hưởng Ngược (Anti-Resonance)',
        paragraphs: [
          'Khi đặt tụ `100nF` trên PCB, **độ tự cảm của đường dây + lỗ Via nối tụ xuống mặt GND (`L_mount ≈ 2–6 nH`) lớn hơn độ tự cảm nội của tụ 0402 (`0.5 nH`) tới 4–10 lần!** Vì vậy việc gắn 2 Via song song NGAY SÁT CẠNH 2 Pad của tụ Decoupling (thay vì kéo dây mảnh dài 5mm mới cắm Via) mang lại hiệu quả lọc cao tần lớn gấp nhiều lần việc thay tụ đắt tiền!',
          'Ngoài ra, thói quen sách cũ hay ghép 3 giá trị tụ lệch xa nhau (`10µF + 100nF + 1nF`) thường sinh ra hiện tượng **Anti-Resonance**: ở tần số giữa `SRF(100nF)` và `SRF(1nF)`, con `100nF` đã thành cuộn cảm còn con `1nF` vẫn là tụ → cộng hưởng song song tạo gai trở kháng cao vọt! Giải pháp chuẩn hiện đại (Bogatin / Hartley): dùng **nhiều tụ CÙNG GIÁ TRỊ & cùng vỏ nhỏ (`0402/0603` thấp ESL)** song song nhau (giúp chia đều trở kháng và kéo tụt toàn bộ đường cong `|Z|` phẳng đều không có đỉnh nhọn!), kết hợp **cặp mặt phẳng `PWR – GND` ép sát `≤ 0.1mm`** trên bo 6–8 lớp cho dải tần `> 150 MHz`!'
        ]
      }
    ],
    workedExample: 'Lõi DSP/SoC chạy `1.8V`, cho phép gợn `±5%` (`90 mV`), xung chuyển dòng `ΔI = 0.6A` → `Z_target = 0.09 / 0.6 = 0.15 Ω`. Tại `50 MHz`, 1 tụ `100nF 0402` gắn 2 Via sát Pad có `L_loop ≈ 1.5 nH` → cảm kháng `X_L = 2π × 50MHz × 1.5nH = 0.47 Ω` → cần tối thiểu **`4 tụ song song`** (`0.47 / 4 = 0.118 Ω < 0.15 Ω`) đặt quanh các cặp chân nguồn!',
    realWorldDebug: 'Đặt 8 tụ `100nF` cho MCU nhưng đo nguồn ngay trên chân chip vẫn có gai nhiễu `250 mVpp`? Soi lại Layout PCB: các tụ này đang nối vào đường dây nguồn mảnh rồi đi qua 1 Via chung duy nhất xuống mặt GND! Tách ra mỗi tụ cắm **Via GND riêng sát ngay cạnh Pad (`< 0.5mm`)** xuống thẳng mặt L2 Solid GND sẽ cắt giảm ngay 70% gai nhiễu!',
    refs: ['Eric Bogatin — Signal and Power Integrity: Simplified (Ch. 12: PDN)', 'Istvan Novak / TI SLVA477B — Power Distribution Network Design']
  },

  'e3-l11': {
    readMin: 16,
    chapters: [
      {
        title: 'Chương 1: Nguyên lý Vật Lý Quyết Định Cách Sắp Xếp Lớp Cho 2 · 4 · 6 · 8 Layer',
        paragraphs: [
          'Mở tab **🔌 PCB (12 Cấp · 2-4-6-8L) → 🧱 Stackup 2 · 4 · 6 · 8 Lớp** để xem trọn bộ 5 sơ đồ mặt cắt SVG! Mọi quyết định xếp lớp đều bắt nguồn từ 3 định luật vật lý bất biến: (1) **Luật Khép Kín Trường Điện Từ:** mỗi lớp Signal phải áp sát 1 mặt phẳng tham chiếu (tốt nhất là **Solid GND**) qua lớp Prepreg mỏng `0.10–0.21 mm`; (2) **Luật Cách Ly Trường Giữa Các Lớp Signal:** KHÔNG đặt 2 lớp Signal kề nhau không có mặt phẳng chắn ở giữa (tránh **Broadside Crosstalk** — nếu bắt buộc kề nhau thì đi **vuông góc X–Y 90°**!); (3) **Luật Đối Xứng Cơ Học (Symmetry):** cấu trúc đồng & độ dày Prepreg nửa trên phải đối xứng gương với nửa dưới để bo không bị cong vênh (**Bow & Twist**) khi đi qua lò hàn Reflow `250°C`!'
        ]
      },
      {
        title: 'Chương 2: Chiến Lược Phân Bố Cụ Thể Cho Từng Số Lớp (2L · 4L · 6L · 8L)',
        paragraphs: [
          '• **2 Lớp (`1.6mm`):** `L1: Linh kiện + 95% Signal/Power` · `L2: Solid GND`. Chỉ hợp mạch `< 20MHz`, không kiểm soát trở kháng 50Ω được vì `H = 1.6mm` quá dày.\n• **4 Lớp (`JLC04161H-7628/3313`):** Chọn **4L-B Vua EMC của Rick Hartley (`Sig+PWR / GND / GND / Sig+PWR`)** khi cần EMC/RF/USB sạch tối đa; chọn **4L-A (`Fast Sig / GND / PWR / Slow Sig`)** khi cần 1 lớp nguồn lớn nhưng nhớ giữ toàn bộ dây nhanh ở L1!\n• **6 Lớp (`JLC06161H-3313`):** Chọn **6L-A (`Sig / GND / Fast Sig Stripline / PWR / GND / Sig`)** — không 2 lớp Signal nào kề nhau, nhốt toàn bộ Clock/RGMII/USB vào lớp L3 Stripline kín chống bức xạ EMI, và ép cặp `L4(PWR)–L5(GND)` sát `0.10mm` làm tụ phẳng PDN!\n• **8 Lớp (`JLC08161H-3313` — DDR3/4 · Linux SoM · FPGA):** Chọn **8L-A (`Sig / GND / Sig(H) / GND / PWR / Sig(V) / GND / Sig`)** — 4 Signal / 4 Plane đối xứng hoàn hảo 100%, L3 kẹp giữa 2 mặt GND chuyên cho DDR Data/Clock, L6 chuyên cho PCIe/HDMI/Gigabit!'
        ]
      },
      {
        title: 'Chương 3: Kỹ thuật Chuyển Tầng (Return Via · Stitching Cap) & Xử Lý Via Stub Trên Bo 8 Lớp',
        paragraphs: [
          'Mỗi khi một dây tín hiệu nhanh nhảy qua lỗ Via từ lớp này sang lớp khác (ví dụ `L1 → L4` trên 4L-B, hay `L1 → L6` trên 8L-A), mặt phẳng GND tham chiếu của nó thay đổi (`L2 → L3/L7`)! Bạn BẮT BUỘC cắm **1–2 lỗ Return Via nối GND cách Via tín hiệu `< 1.5 mm`** để dòng quay về có cầu nối thẳng ngắn nhất! Nếu chuyển giữa mặt GND và mặt PWR, không nối Via được mà phải đặt **tụ Stitching `100nF (0402/0603)`** ngay sát Via!',
          'Trên bo 6–8 lớp dùng BGA pitch `0.5–0.65 mm`, tận dụng công nghệ **Via-in-Pad POFV** (khoan Via ngay giữa Pad BGA rồi đổ nhựa mạ phẳng — JLCPCB tặng miễn phí cho bo 6–8 lớp!) để đặt dàn tụ Decoupling ngay mặt L8 thẳng bụng chip. Với đường siêu cao tốc `> 5 Gbps` (PCIe Gen3, USB3), nhớ xử lý đoạn ống đồng Via thừa (**Via Stub**) bằng cách đi dây ra lớp sâu nhất (L6/L8) hoặc đặt gia công **Backdrilling**!'
        ]
      }
    ],
    workedExample: 'Lập bảng gán lớp chuẩn cho bo mạch **STM32MP1 / RK3568 Embedded Linux 8 lớp (`1.6mm`, `JLC08161H-3313`)**: `L1` (Linh kiện + Fanout) · `L2` (Solid GND) · `L3` (DDR3L Data/Addr/Clk — Stripline kẹp L2–L4!) · `L4` (Solid GND) · `L5` (Power Islands: `3V3 / 1V8 / 1V35_DDR / VDD_CORE`, ép sát L4 `0.10mm`!) · `L6` (RGMII Ethernet + USB + MIPI DSI) · `L7` (Solid GND) · `L8` (Tụ 0402 sau bụng BGA + GPIO chậm).',
    realWorldDebug: 'Bo mạch 6 lớp chạy DDR/Ethernet bị lỗi gói tin khi nhiệt độ tăng và trượt chuẩn EMI tại `150–400 MHz`? Kiểm tra xem bạn có đang dùng Stackup 6 lớp kiểu cũ `Sig/GND/Sig/Sig/PWR/Sig` (để L3–L4 kề nhau gây Broadside Crosstalk) hoặc đi dây cặp vi sai nhảy từ L1 xuống L6 mà quên cắm 2 lỗ Return Via GND sát cạnh cặp Via vi sai hay không!',
    refs: ['Rick Hartley — The Extreme Importance of PC Board Stack-up (AltiumLive)', 'JLCPCB Controlled Impedance Multilayer Stackups (JLC04161H / 06161H / 08161H)', 'Sierra Circuits — High-Speed 4, 6 & 8-Layer PCB Stackup Design Guide']
  }
});
