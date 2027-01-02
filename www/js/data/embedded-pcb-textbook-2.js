window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_PCB_TEXTBOOK = window.LexiApp.EMBEDDED_PCB_TEXTBOOK || {};

/* Giáo trình Chuyên sâu Thiết kế Phần cứng & PCB (Phần 2: Cấp độ 7 → Cấp độ 12)
 * Biên soạn dựa trên chuẩn quốc tế & tài liệu gốc chính hãng:
 * - Eric Bogatin (Signal and Power Integrity — Simplified), Howard Johnson (High-Speed Digital Design)
 * - Analog Devices (MT-031, AN-1142), Texas Instruments (SLVA680, SPRAAR7, SLLA414, SWRA117, SWRA640, SBOA204)
 * - Espressif (ESP32 Hardware Design Guidelines), Nordic (nWP017), Silicon Labs (AN1088), Infineon (AN91445)
 * - Henry W. Ott (Electromagnetic Compatibility Engineering), NXP (UM10204), IPC-2581, IPC-D-356A, Murata
 */
(function () {
  const TB = window.LexiApp.EMBEDDED_PCB_TEXTBOOK;

  TB['pcb-l7'] = {
    readMins: 18,
    chapters: [
      {
        title: 'Chương 1: Thời gian Sườn xung (`t_r`) mới Quyết định High-Speed — Knee Frequency & Chiều dài Tới hạn',
        body: [
          'Hiểu lầm lớn nhất của người học nhúng là nghĩ: *"SPI của mình chỉ chạy 1 MHz nên đi dây sao cũng được!"* Theo **Howard Johnson** (*High-Speed Digital Design*) và **Eric Bogatin** (*Signal and Power Integrity — Simplified*), hành vi đường truyền (Transmission Line) **KHÔNG phụ thuộc tần số xung nhịp `f_clk` mà phụ thuộc vào thời gian tăng/giảm cạnh xung `t_r` (Rise Time)** của cổng GPIO! Một chip STM32 cấu hình chân `GPIO_SPEED_FREQ_VERY_HIGH` có `t_r ≈ 1.5 ns` ngay cả khi bạn chỉ bật tắt LED 1 Hz! Phổ tần năng lượng đáng kể của xung số trải rộng tới **Tần số góc (Knee Frequency)**: **`f_knee = 0.5 / t_r`** (với `t_r = 1.5 ns` → `f_knee = 333 MHz`!).',
          'Trên nhựa FR-4, sóng điện từ lan truyền với độ trễ **`t_pd ≈ 6.0–6.5 ps/mm`** (Microstrip) hoặc `~7.0 ps/mm` (Stripline). Quy tắc **Chiều dài tới hạn (Critical Length)** của Bogatin/Johnson: bất cứ khi nào độ dài dây đồng **`L > t_r / (6 × t_pd)`** (nghiêm ngặt `1/6` cạnh xung, hoặc tối đa `1/4`), đường dây ĐÃ trở thành đường truyền sóng! Với `t_r = 1.5 ns`, `L_crit = 1500 ps / (6 × 6.5 ps/mm) ≈ 38 mm`! Nếu dài hơn mức này mà không phối hợp trở kháng, sóng chạm vào chân thu (trở kháng đầu vào CMOS cực lớn `Z_L → ∞`, hệ số phản xạ `Γ = (Z_L − Z_0)/(Z_L + Z_0) ≈ +1`) sẽ **dội ngược 100% về nguồn**, gây **Overshoot (vọt áp lên 4.5–5.5V kích hoạt Diode kẹp ESD làm nóng/lỗi chip)** và **Undershoot / Bậc thang (Non-monotonic edge) gây Double-Clocking** làm thiết bị nhận đọc nhầm 1 xung Clock thành 2 xung!',
          '**Bài học thực chiến số 1 cho kỹ sư Firmware + Hardware:** Trước khi chỉnh mạch, luôn hạ cấu hình **Slew Rate / Drive Strength** của GPIO trên MCU xuống mức vừa đủ cho tốc độ bus (`LOW / MEDIUM` cho UART, I2C, LED, nút bấm; chỉ bật `HIGH` cho QSPI/SDIO/ETH). Kéo dài `t_r` từ `1 ns` lên `5 ns` tự động hạ `f_knee` đi 5 lần và đẩy chiều dài an toàn lên tới `~130 mm`!'
        ]
      },
      {
        title: 'Chương 2: Kỹ thuật Termination & Sự thật về Crosstalk (`NEXT/FEXT`, Luật `3H` vs `3W`)',
        body: [
          'Để triệt tiêu sóng phản xạ trên các đường điểm-điểm (Point-to-Point như `SPI_SCK`, `MOSI`, `MISO`, `RMII_CLK`, `SDIO_CLK`, `I2S_BCLK`), phương pháp gọn nhẹ, ít tốn điện và hiệu quả nhất là **Source Series Termination (Điện trở nối tiếp tại nguồn phát)**: đặt 1 điện trở **`R_s = Z_0 − R_out`** (thường **`22 Ω – 33 Ω`** vì `Z_0 ≈ 50 Ω` và trở kháng đầu ra cổng CMOS `R_out ≈ 15–25 Ω`) **ngay sát chân Driver phát tín hiệu (`< 5 mm`)**. Nguyên lý cực hay: sóng đi ra ban đầu có biên độ `50% V_DD`, chạm vào đầu thu hở mạch (`Γ = +1`) phản xạ cộng chồng thành đúng `100% V_DD` sắc nét; sóng phản xạ quay về tới nguồn gặp `R_s + R_out = Z_0` (`Γ_source = 0`) bị **hấp thụ sạch sẽ**, hết hoàn toàn rung chuông! (Lưu ý: Series Termination chỉ tối ưu cho 1 phát – 1 thu ở cuối dây; với bus đa điểm `CAN/RS485` phải dùng Parallel Termination `120 Ω` ở 2 đầu cuối bus!).',
          '**Nhiễu xuyên âm (Crosstalk — `NEXT` đầu gần & `FEXT` đầu xa)** xảy ra do **điện dung hỗ cảm `C_m`** và **điện cảm hỗ cảm `L_m`** giữa 2 dây đi song song. Nhiều tài liệu cũ truyền tai nhau *"Luật 3W"* (tâm-tâm cách nhau 3 lần bề rộng dây), nhưng **Eric Bogatin** chứng minh rằng thông số vật lý quyết định xuyên âm thực chất là **tỷ số giữa khoảng cách dây `D` và chiều cao tới mặt phẳng tham chiếu GND `H`**: cường độ Crosstalk giảm theo **`1 / (1 + (D/H)²)`**! Với khoảng cách **`D ≥ 3 × H` (Luật 3H)**, mức nhiễu xuyên âm giảm xuống dưới ~`1–2%`. Đây là lý do chuyển từ bo 2 lớp (`H = 1.6 mm` → cần cách nhau tới `4.8 mm` mới sạch!) sang bo 4 lớp (`H = 0.1–0.2 mm` → chỉ cần cách `0.3–0.6 mm` đã cắt giảm Crosstalk hơn 20 dB!).'
        ]
      },
      {
        title: 'Chương 3: An toàn Logic Thực tế — Chân Thả nổi, Tính Pull-up I2C (`UM10204`) & Chuyển Mức 3.3V ↔ 5V',
        body: [
          'Một cổng vào CMOS có 2 transistor PMOS và NMOS mắc nối tiếp giữa `VDD` và `GND`. Nếu bạn để **chân Input thả nổi (Floating Input)**, điện áp trên chân trôi lơ lửng quanh vùng giữa `~0.5 VDD` khiến **cả PMOS lẫn NMOS cùng dẫn đồng thời (Shoot-through current)** — gây hao pin đột ngột (từ vài µA vọt lên hàng chục mA!), chip nóng bất thường và kích hoạt ngắt rác liên tục! Mọi chân Input chưa dùng trên IC logic (như `74HC`, chân `EN` của Buck/LDO, chân `nCS` của Flash SPI để giữ chip ở trạng thái im lặng khi MCU đang Reset!) PHẢI được kéo cố định lên `VDD` hoặc xuống `GND` qua điện trở `10 kΩ–100 kΩ`.',
          'Với **bus I2C (Open-Drain)**, chọn bừa điện trở pull-up `10 kΩ` cho dây dài hoặc chạy Fast-Mode `400 kHz` sẽ làm sườn lên cong tròn không kịp đạt mức `VIH` gây lỗi NACK/treo bus! Theo chuẩn gốc **NXP `UM10204`**, giá trị điện trở kéo lên phải nằm chặt trong dải: **`R_p_min = (V_DD − V_OL_max) / I_OL`** (chống quá dòng kéo của chân IC, với `V_OL = 0.4 V, I_OL = 3 mA` ở `3.3V` → `R_p_min ≈ 967 Ω`) và **`R_p_max = t_r_max / (0.8473 × C_bus)`** (đảm bảo thời gian lên `t_r ≤ 300 ns` cho `400 kHz` hoặc `≤ 1000 ns` cho `100 kHz`).',
          'Khi **chuyển mức logic `3.3V ↔ 5V`**, coi chừng cái bẫy **Back-Powering (cấp nguồn ngược qua Diode ESD)**: nếu miền `5V` vẫn còn điện trong khi miền `3.3V` đã tắt (`0V`), điện áp `5V` chạy qua diode kẹp bảo vệ bên trong chân IC `3.3V` bơm ngược lên đường nguồn `VDD_3V3` làm MCU sống dở chết dở! Giải pháp chuẩn công nghiệp: dùng IC chuyển mức 2 nguồn có tính năng **`I_off` (Partial Power-Down Isolation)** như **`SN74LVC1T45 / SN74AXC4T774`** (tín hiệu 1 chiều hướng xác định — cực nhanh & ổn định) hoặc dùng mạch **MOSFET `BSS138` / `PCA9306`** cho bus 2 chiều Open-Drain (`I2C`).'
        ]
      }
    ],
    specTable: {
      title: 'Bảng Chuẩn Signal Integrity, Termination & Tính Pull-up I2C (Bogatin · NXP UM10204)',
      headers: ['Thông số / Bus', 'Công thức / Ngưỡng chuẩn', 'Giá trị điển hình thực tế', 'Lưu ý Layout bắt buộc'],
      rows: [
        ['Knee Frequency & `L_crit`', '`f_knee = 0.5 / t_r` · `L_crit = t_r / (6 · t_pd)`', '`t_r = 1 ns` → `f_knee = 500 MHz`, `L_crit ≈ 25 mm`', 'Hạ Slew Rate GPIO cho mọi chân chậm để tăng `L_crit`'],
        ['Series Termination (`SPI/SDIO`)', '`R_s = Z_0 − R_out` đặt sát Driver (`< 5 mm`)', '`22 Ω – 33 Ω` (vỏ `0402/0603`)', 'KHÔNG đặt ở đầu thu! Phải đặt ngay sát chân phát tín hiệu'],
        ['Crosstalk Separation (`3H`)', 'Khoảng cách mép-mép `D ≥ 3 × H` (tới mặt GND)', 'Bo 4L (`H = 0.15 mm`): `D ≥ 0.45 mm`', 'Cực kỳ quan trọng cho dây `CLK` và dây Reset/Interrupt'],
        ['I2C Pull-up (`NXP UM10204`)', '`R_min = (V_DD − 0.4)/3mA` · `R_max = t_r / (0.8473 · C_bus)`', '100 kHz: `4.7 kΩ`; 400 kHz (`C=100pF`): `2.2 kΩ`', 'Tổng `C_bus` không vượt quá `400 pF`; giữ dây SDA/SCL ngắn gọn'],
        ['Level Shifting 3.3V ↔ 5V', 'IC có `I_off` (`SN74LVCxT45`) hoặc `BSS138` (I2C)', 'Hạn chế dùng `TXB0108` cho dây dài / có pull-up', 'Tránh Back-powering qua diode ESD khi 1 miền nguồn tắt']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Series Termination cho `SPI_SCK` 25 MHz & Pull-up I2C 400 kHz (`NXP UM10204`)',
      steps: [
        'Bài toán 1 (`SPI_SCK` 25 MHz): STM32F4 phát `SPI_SCK` dài `L = 90 mm` trên bo 4 lớp (`Z_0 = 50 Ω`, `t_pd = 6.5 ps/mm`), cạnh xung `t_r = 1.5 ns`, trở kháng xuất cổng GPIO `R_out ≈ 20 Ω`.',
        'Kiểm tra `L_crit`: `L_crit = 1500 ps / (6 × 6.5 ps/mm) = 38.5 mm`. Vì `90 mm > 38.5 mm` nên **BẮT BUỘC phối hợp trở kháng**! Tính điện trở nối tiếp đặt sát chân MCU: `R_s = Z_0 − R_out = 50 − 20 = 30 Ω` → Chọn chuẩn **`33 Ω`** đặt cách chân MCU `< 4 mm`!',
        'Bài toán 2 (`I2C Fast-Mode 400 kHz` ở `3.3V`): Bus nối 4 cảm biến có tổng điện dung đường dây + chân IC `C_bus = 120 pF`. Chuẩn `UM10204` yêu cầu `t_r_max = 300 ns`, `I_OL = 3 mA`, `V_OL = 0.4 V`.',
        'Tính biên dưới: `R_p_min = (3.3 − 0.4) / 0.003 = 967 Ω`. Tính biên trên: `R_p_max = 300 ns / (0.8473 × 120 pF) = 2950 Ω` → Dải hợp lệ là **`1.0 kΩ – 2.95 kΩ`** → Chọn **`2.2 kΩ`**! (Nếu lắp `10 kΩ` theo thói quen, thời gian lên vọt tới `1016 ns` → quá 3× giới hạn, I2C lỗi liên tục!).'
      ],
      result: 'Gắn `33 Ω` sát chân driver cho `SPI_SCK` xóa sạch phản xạ rung chuông, và chọn `2.2 kΩ` cho I2C `400 kHz / 120 pF` đúng chuẩn NXP `UM10204` giúp sườn xung đạt `224 ns < 300 ns`!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Flash QSPI 40 MHz đọc sai ID ngẫu nhiên dù mạch đi dây rất đẹp',
      symptom: 'Code đọc `JEDEC ID` lúc ra đúng `0xEF4018`, lúc dịch mất 1 bit thành `0xDF8030`. Đo bằng que đo lò xo ngắn (`Ground Spring`) tại chân `CLK` của Flash thấy bậc thang (*non-monotonic ledge*) kéo dài `2 ns` ngay vùng `1.6 V` và vọt áp lên `4.7 V`!',
      rootCause: 'Chân `QSPI_CLK` dài `75 mm` đi qua một đầu nối header kiểm thử mà không có điện trở nối tiếp `R_s`, đồng thời bật Slew Rate `VERY_HIGH` (`t_r = 0.9 ns`) tạo sóng phản xạ mạnh kích hoạt Double-Clocking ngay ngưỡng logic `1.65 V`.',
      fix: 'Cắt mạch hàn nối tiếp `R_s = 33 Ω` sát chân MCU (và hạ Slew Rate xuống `HIGH` phù hợp 40 MHz) → dạng sóng tại chân Flash hết sạch bậc thang và Overshoot giảm từ `4.7 V` xuống `3.45 V`, đọc 10 triệu sector đạt 0 lỗi.'
    },
    references: [
      'Eric Bogatin — Signal and Power Integrity — Simplified (3rd Ed., Transmission Lines, Crosstalk 3H & Termination)',
      'Howard Johnson & Martin Graham — High-Speed Digital Design: A Handbook of Black Magic',
      'NXP Semiconductors UM10204 — I2C-bus Specification and User Manual (Pull-up Sizing)',
      'Texas Instruments SZZA009 / SCAA082 — High-Speed CMOS Logic Termination & Layout Guidelines'
    ]
  };

  TB['pcb-l8'] = {
    readMins: 18,
    chapters: [
      {
        title: 'Chương 1: Giải mã Huyền thoại `AGND` vs `DGND` Theo Analog Devices `MT-031` & Henry Ott',
        body: [
          'Sai lầm làm hỏng mạch Mixed-Signal (ADC/DAC + MCU) phổ biến nhất lịch sử PCB là thấy Datasheet ghi 2 chân **`AGND`** và **`DGND`** liền **cắt xẻ mặt phẳng GND trên PCB thành 2 mảnh tách rời** rồi nối lại bằng 1 con Ferrite Bead mỏng manh! Theo tài liệu kinh điển **Analog Devices `MT-031`** (*Grounding Data Converters and Solving the Mystery of "AGND" and "DGND"*) và **Henry W. Ott Ch. 17**: **tên gọi `AGND` và `DGND` mô tả chức năng bên trong lõi silicon (nhằm tách 2 sợi dây bond-wire nội bộ chip), KHÔNG PHẢI lệnh bắt bạn cắt đôi mặt phẳng GND trên PCB!**',
          'Điều gì xảy ra nếu bạn cắt đôi mặt GND rồi cho các dây số (`SPI/I2S/CLK` của ADC) đi vắt ngang qua khe cắt? Dòng hồi lưu cao tần không thể nhảy qua không khí mà phải **chạy vòng rất xa tới điểm cầu nối**, biến khe cắt thành một **ăng-ten khe (Slot Antenna)** vừa phát nhiễu EMI dữ dội, vừa tạo chênh áp `ΔV_GND > 300 mV` giữa chân `AGND` và `DGND` — vượt ngưỡng bảo vệ nội bộ làm **hỏng hoặc treo chốt (latch-up) chip ADC**!',
          '**Phương pháp Chuẩn Vàng của `MT-031` & Henry Ott cho 95% bo mạch Mixed-Signal:** Dùng **MỘT MẶT PHẲNG SOLID GND DUY NHẤT LIỀN MẠCH** (không cắt rãnh!), nhưng **Phân vùng Vật lý chặt chẽ (Functional Partitioning)**: toàn bộ linh kiện + đường dây Analog đặt gọn bên trái; toàn bộ linh kiện + đường dây Digital/Buck đặt gọn bên phải; chip ADC/MCU đặt ngay ranh giới và **nối trực tiếp cả chân `AGND` lẫn `DGND` xuống thẳng mặt Solid GND bằng Via ngắn nhất ngay tại bụng chip**! Vì dòng cao tần tự nhiên bám sát ngay bên dưới dây tín hiệu của nó, dòng số chỉ chảy gọn trong vùng phải, không bao giờ lấn sang vùng Analog bên trái! *(Ngoại lệ duy nhất thực sự phải tách đất là khi có **Cách ly điện Galvanic Isolation** qua Optocoupler/Digital Isolator/Isolated DC-DC, và lúc đó CẤM mọi dây đồng đi qua ranh giới cách ly!)*'
        ]
      },
      {
        title: 'Chương 2: Đo lường Cấp Microvolt — Kelvin 4-Wire Sensing, Guard Ring & Nhiệt điện ngẫu (Thermal EMF)',
        body: [
          'Khi đo dòng lớn (ví dụ `10 A`) bằng điện trở Shunt trị số cực nhỏ (`R_shunt = 10 mΩ` → áp rơi chỉ `100 mV`), một đoạn đường đồng nối chân Shunt dài `5 mm` rộng `1 mm` cộng mối hàn thiếc đã có điện trở ký sinh **`~3–5 mΩ`** — tức là gây **sai số đo lên tới +30% đến +50%** và trôi sai số cực mạnh theo nhiệt độ (vì đồng có hệ số nhiệt `+3930 ppm/°C`, gấp 80 lần điện trở Shunt `50 ppm/°C`!). Giải pháp bắt buộc: **Đấu nối Kelvin 4 dây (4-Wire Sensing)** — 2 đường mang dòng lớn (**Force**) nối từ 2 mép ngoài của Pad Shunt, còn 2 đường tín hiệu vi sai (**Sense+ / Sense−**) trích xuất riêng từ **2 mép trong đối xứng của Pad Shunt**, đi song song sát nhau tới thẳng chân đầu vào INA/Op-Amp (vốn có dòng đầu vào ≈ 0 nên không có sụt áp IR!).',
          'Với mạch cảm biến **trở kháng cực cao (`> 10 MΩ`, dòng đầu vào cấp `pA–nA`** như điện cực pH, Photodiode, ECG, bộ khuếch đại Transimpedance TIA), ngay cả bề mặt nhựa FR-4 cũng có dòng rò bề mặt cấp nano-ampe khi ẩm (từ đường nguồn `3.3V` hoặc `5V` chạy gần đó lọt vào nút đo!). Giải pháp kinh điển của **TI `SBOA204`**: vẽ một **Guard Ring (Vòng chắn đồng kín)** bao quanh toàn bộ nút đầu vào High-Z (và lặp lại ở lớp mặt sau nếu có chân xuyên lỗ), **KHÔNG nối Guard Ring xuống GND**, mà nối nó về một điểm trở kháng thấp có **cùng điện thế với nút đo** (ví dụ nối vào chân `IN−` của Op-Amp Follower hoặc điểm đệm điện áp)! Vì hiệu điện thế giữa nút đo và Guard Ring bằng `0 V`, dòng rò bề mặt bị triệt tiêu hoàn toàn!',
          'Một "sát thủ thầm lặng" ở mạch đo cấp µV (cặp nhiệt điện Thermocouple, cầu Wheatstone Load Cell `24-bit ADC`) là **Hiệu ứng Nhiệt điện ngẫu (Thermoelectric / Seebeck EMF)**: bất kỳ mối nối nào giữa 2 kim loại khác nhau (đồng PCB – thiếc hàn – chân hợp kim Kovar/Niken của linh kiện) đều sinh ra pin nhiệt điện **`2–40 µV/°C`**! Nếu 1 dây của cặp vi sai chạy sát IC nguồn nóng hơn dây kia chỉ `2°C`, bạn tự tạo ra sai số offset tới `10–80 µV`! Cách chống: đi cặp vi sai **song song sát nhau**, số lượng mối hàn & Via giống hệt nhau trên cả 2 nhánh, và tách xa mọi nguồn phát nhiệt hoặc luồng gió quạt không đều.'
        ]
      },
      {
        title: 'Chương 3: Thiết kế Chuỗi Tín hiệu Op-Amp → Charge Bucket → ADC SAR (`AN-1142`) & Nguồn `VREF+`',
        body: [
          'Nhiều kỹ sư đấu thẳng đầu ra Op-Amp hoặc cầu chia trở `100 kΩ` vào chân `AIN` của ADC SAR (trên STM32/ADS1115/ADS8860) rồi ngạc nhiên khi kết quả đọc bị sụt áp và nhiễu méo! Lý do vật lý (**Analog Devices `AN-1142`**): mỗi khi ADC đóng công tắc lấy mẫu, nó nối thẳng tụ mẫu nội bộ **`C_SH` (`3–15 pF`)** vào chân `AIN` trong thời gian ngắn vài trăm ns, tạo một xung hút dòng sắc nhọn (**Charge Kickback**). Nếu trở kháng nguồn quá lớn, tụ `C_SH` không kịp nạp đầy tới độ chính xác `0.5 LSB` trước khi hết thời gian lấy mẫu!',
          'Giải pháp chuẩn là đặt **bộ lọc RC Charge Bucket (`R_filt` + `C_filt`) ngay sát chân `AIN` của ADC**: chọn tụ **`C_filt ≥ 20 × C_SH`** (ví dụ `100 pF – 1 nF`, **BẮT BUỘC dùng gốm Class I `C0G/NP0`** — nếu dùng `X7R` sẽ làm điện dung thay đổi theo điện áp tín hiệu gây méo hài THD cực nặng!) đóng vai trò kho điện tích cấp dòng ngay lập tức cho `C_SH`, kết hợp điện trở `R_filt` (`10–100 Ω`) cô lập tải dung kháng giúp Op-Amp không bị tự kích dao động!',
          'Cuối cùng là **chân Điện áp chuẩn `VREF+`**: độ chính xác toàn bộ ADC phụ thuộc trực tiếp vào độ sạch của `VREF+`. Đặt tụ bypass đúng giá trị Datasheet (`1 µF + 100 nF`) **sát khít chân `VREF+` và `VSSA/AGND`**; dùng IC Reference chuyên dụng (`REF3030`, `LM4040`) hoặc lọc sạch `VDDA`, và **TUYỆT ĐỐI không nối tiếp Ferrite Bead vào chân `VREF+`** (vì dòng xung rút từ bộ chuyển đổi SAR gặp độ tự cảm của Ferrite Bead sẽ tạo sóng Ringing trực tiếp trên điện áp chuẩn!).'
        ]
      }
    ],
    specTable: {
      title: 'Ma trận Kỹ thuật Layout Analog Chính xác & Mixed-Signal (ADI MT-031 · AN-1142 · TI SBOA204)',
      headers: ['Kỹ thuật / Khối', 'Quy tắc thiết kế chuẩn', 'Thông số / Vật liệu bắt buộc', 'Lỗi kinh điển cần tránh'],
      rows: [
        ['Grounding `AGND/DGND`', '1 Solid GND Plane duy nhất + Phân vùng vật lý linh kiện (`MT-031`)', 'Nối `AGND` & `DGND` tại bụng chip bằng Via ngắn', 'Cắt rãnh mặt GND rồi đi dây số vắt ngang khe cắt'],
        ['Kelvin 4-Wire Sense', 'Tách dây Force (mép ngoài) và Sense (mép trong Pad Shunt)', 'Đi cặp Sense song song sát nhau tới chân INA', 'Trích dây Sense từ đường đồng mang dòng lớn (`+30–50%` sai số!)'],
        ['Guard Ring (High-Z)', 'Vòng đồng bao quanh nút `> 10 MΩ`, nối về điểm **đẳng thế**', 'Bỏ lớp Solder Mask trên vùng Guard nếu đo cấp `fA/pA`', 'Nối Guard Ring xuống GND khi nút đo đang ở mức áp khác `0V`'],
        ['ADC Charge Bucket', 'Đặt `R_filt + C_filt` sát chân `AIN` (`AN-1142`)', '`C_filt ≥ 20 × C_SH`, bắt buộc tụ **`C0G/NP0`**', 'Dùng tụ `X7R` trên đường tín hiệu Analog gây méo phi tuyến THD'],
        ['Thermoelectric EMF', 'Đối xứng nhiệt 2 nhánh vi sai, tránh luồng gió / IC nóng', 'Điện trở Thin-film `0.1%`, `≤ 25 ppm/°C`', 'Đặt 1 chân Shunt sát MOSFET nóng làm lệch nhiệt độ 2 đầu đo']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Sai số Đấu Sai 2 Dây vs Kelvin 4 Dây trên Shunt 10 mΩ & Lọc Charge Bucket ADC',
      steps: [
        'Bài toán 1 (Kelvin 4-Wire): Đo dòng `I = 10 A` qua điện trở Shunt `R_shunt = 10.0 mΩ` (`V_shunt_đúng = 100.0 mV`). Nếu người mới lấy dây đo từ đoạn đường đồng rộng `1.5 mm`, dài `10 mm` (`1 oz`, `R_sq ≈ 0.49 mΩ/sq`) nằm nối tiếp mỗi bên Shunt:',
        'Điện trở đồng cộng thêm 2 bên: `R_trace = 2 × (10 / 1.5) × 0.49 mΩ ≈ 6.5 mΩ` (chưa tính thiếc hàn!). Điện áp đo được thực tế: `V_meas = 10 A × (10.0 + 6.5) mΩ = 165.0 mV` → **SAI SỐ TỚI `+65%`** và tăng thêm khi mạch nóng lên! Khi tách chân Sense chuẩn Kelvin ngay mép trong Pad Shunt → `V_meas = 100.1 mV` (sai số `< 0.1%`)!',
        'Bài toán 2 (ADC Charge Bucket `AN-1142`): ADC 12-bit trên STM32 có `C_SH = 5 pF`, thời gian lấy mẫu `t_acq = 500 ns`. Để sai số nạp `< 0.5 LSB` của 12-bit cần `t_acq ≥ 9.0 × R_filt × C_filt` (`ln(2¹³) ≈ 9.0`).',
        'Chọn `C_filt = 22 × C_SH ≈ 100 pF` (hoặc `220 pF`, loại **`C0G/NP0`**) → `R_filt_max = 500 ns / (9.0 × 220 pF) ≈ 252 Ω` → Chọn **`R_filt = 100 Ω` + `C_filt = 220 pF C0G`** (`f_c = 7.2 MHz`), nạp đầy 12-bit chỉ trong `198 ns < 500 ns`!'
      ],
      result: 'Tách đấu nối **Kelvin 4 dây** giảm sai số đo dòng từ **`+65%` xuống `< 0.1%`**, và bộ lọc `100 Ω + 220 pF C0G` sát chân `AIN` giúp ADC 12-bit ổn định tuyệt đối!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Mạch cân điện tử ADC 24-bit (`ADS1232`) bị nhảy nhiễu ±40 counts mỗi khi Wi-Fi phát sóng',
      symptom: 'Khi tắt Wi-Fi, kết quả đọc Load Cell đứng im `±2 counts`. Khi ESP32 bật Wi-Fi truyền gói tin, giá trị nhảy loạn `±40 counts` và trôi điểm 0 khi chạm tay gần bo.',
      rootCause: 'Ba lỗi gộp lại: (1) Cắt đôi mặt phẳng GND làm `AGND` và `DGND` nhưng dây `SPI` đọc `ADS1232` chạy vắt ngang khe cắt; (2) Dùng 2 tụ lọc vi sai đầu vào `100 nF X7R` (có hiệu ứng áp điện và DC bias) không đặt đối xứng; (3) Không có bộ lọc **RF EMI Filter** (cắt tần thấp `~10–50 kHz` bằng `C0G` ngay sát đầu vào INA) khiến sóng 2.4 GHz bị chỉnh lưu ở mối nối đầu vào bán dẫn (*EMI Rectification*) tạo điện áp DC giả!',
      fix: 'Hợp nhất thành 1 mặt **Solid GND liền mạch** (phân vùng Load Cell bên trái, ESP32 bên phải theo `MT-031`), thay tụ lọc đầu vào bằng **`C0G/NP0`** (`C_diff = 10× C_cm` để không giảm CMRR!), và đặt cặp điện trở `1 kΩ + C0G` sát ngay chân đầu vào ADC.'
    },
    references: [
      'Analog Devices MT-031 — Grounding Data Converters and Solving the Mystery of "AGND" and "DGND"',
      'Analog Devices AN-1142 — Techniques for High Speed ADC PCB Layout (Charge Bucket & VREF)',
      'Texas Instruments SBOA204 / SLOA089 — Circuit Board Layout Techniques for Precision Op-Amps & ADCs',
      'Henry W. Ott — Electromagnetic Compatibility Engineering (Ch. 17 Mixed-Signal PCB Layout)'
    ]
  };

  TB['pcb-l9'] = {
    readMins: 19,
    chapters: [
      {
        title: 'Chương 1: Đường truyền RF 50 Ω (Microstrip vs CPWG) & Hàng rào Via Fence `≤ λ/20`',
        body: [
          'Ở tần số cao như Wi-Fi/BLE (`2.4 GHz`), LoRa (`433/868/915 MHz`) hay GNSS (`1.575 GHz`), mọi đoạn đồng dài hơn vài mm đều là đường truyền sóng điện từ chuẩn **`50 Ω`** (con số vàng dung hòa giữa tổn hao thấp nhất ở `77 Ω` và chịu công suất cao nhất ở `30 Ω` trên cáp đồng trục). Nếu đường RF bị lệch trở kháng (ví dụ vẽ đại dây mảnh `0.2 mm` trên bo 2 lớp `1.6 mm` → `Z_0 ≈ 115 Ω`), một phần lớn công suất phát bị phản xạ ngược về chân PA (`Return Loss S11` kém) làm tụt tầm thu phát, nóng chip và méo phổ sóng!',
          'Trên bo 4 lớp (khoảng cách điện môi `H` từ Top L1 tới Solid GND L2 rất mỏng `0.10–0.21 mm`), cấu trúc chuẩn vàng của **Espressif, Nordic & TI** là **Grounded Coplanar Waveguide (CPWG)**: đường tín hiệu RF rộng `W` đi trên lớp Top, cách hai bên mặt đồng GND lớp Top một khe hở đều **`G` (`0.15–0.25 mm`)**, và nằm ngay trên mặt **L2 Solid GND nguyên vẹn**. Ưu điểm vượt trội của CPWG 4 lớp là bề rộng `W` rất gọn (`~0.25–0.40 mm`), khớp khít với bề rộng Pad linh kiện RF `0402` (tránh bậc thang thay đổi kích thước gây điện dung ký sinh phản xạ!). Ngược lại, trên bo 2 lớp dày `1.6 mm`, dây Microstrip 50 Ω rộng tới `~2.9 mm` (to gấp 6 lần pad tụ `0402`!), buộc phải dùng CPWG với khe hở `G` hẹp mới kéo bề rộng xuống được `~1.0–1.4 mm`.',
          'Dọc hai bên mặt đồng GND của đường CPWG, bắt buộc cắm **Hàng rào Via khâu đất (Via Fence / Via Stitching)** nối Top GND xuống L2 Solid GND với khoảng cách bước giữa các Via **`≤ λ_g / 20`** (ở `2.45 GHz` trên FR-4, bước sóng dẫn `λ_g ≈ 67 mm` → `λ_g/20 ≈ 3.3 mm`, thực tế các hãng khuyến nghị bước **`1.0–1.5 mm`** đặt thành 2 hàng so le!). Nếu thiếu Via Fence hoặc bước quá thưa, lớp đồng Top hai bên trở thành ăng-ten cộng hưởng ký sinh hút năng lượng RF và gây ghép nhiễu sang mạch số. Mọi góc rẽ đường RF phải **bo cung tròn** (hoặc vát 45° lớn), **cấm dùng Via chuyển lớp trên đường RF chính** trừ khi mô phỏng 3D chuyên dụng.'
        ]
      },
      {
        title: 'Chương 2: Mạng Phối hợp Trở kháng `π-Network`, Lọc Sóng hài & Linh kiện RF High-Q',
        body: [
          'Nhiều thiết kế tự chế chỉ vẽ 1 đường dây nối thẳng chân `RF_OUT` của IC tới Ăng-ten — kết quả là không bao giờ vượt qua chứng nhận FCC/CE và không thể căn chỉnh (tune) khi lắp vào vỏ nhựa! Theo hướng dẫn của **Espressif, ST `AN5165` và Nordic `nWP017`**, một chuỗi RF chuẩn luôn có **2 tầng tách biệt**: **(1) Tầng sát chân RF IC (Balun + Low-Pass Harmonic Filter)** đặt càng sát chân IC càng tốt, vừa biến đổi trở kháng chân PA về `50 Ω`, vừa lọc triệt để sóng hài bậc 2 (`4.8 GHz`) và bậc 3 (`7.2 GHz`) xuống dưới **`-35 dB` (`S21`)** để đạt chuẩn phát xạ giả (Spurious Emissions); và **(2) Tầng `π-Matching Network` sát điểm cấp nguồn Ăng-ten** (cấu trúc Shunt – Series – Shunt, mặc định trên BOM lắp `0 Ω` ở nhánh Series và `DNP` 2 nhánh Shunt để kỹ sư RF đo bằng **VNA** thay giá trị L/C căn chỉnh thực tế!).',
          '**Quy tắc chọn linh kiện RF sống còn (Infineon `AN91445` & Silicon Labs):** Tuyệt đối **KHÔNG dùng tụ `X7R`** hay cuộn cảm dây quấn thường trong mạng Matching 2.4 GHz vì tổn hao điện môi `tan δ` quá lớn và `SRF` quá thấp! Bắt buộc dùng: **(a)** Kích thước vỏ nhỏ **`0402` hoặc `0201`** (giảm ký sinh Pad); **(b)** Tụ gốm **High-Q `C0G/NP0`** sai số chặt **`±0.05 pF`** (ví dụ dòng Murata `GJM` / `GRM0402 C0G`); **(c)** Cuộn cảm RF **High-Q lõi gốm / màng mỏng (Thin-Film / Wirewound Ceramic)** có tần số tự cộng hưởng **`SRF ≥ 2 × f_0`** (`≥ 5 GHz` cho dải 2.4 GHz) và sai số `±0.1 nH`. Nên bố trí thêm 1 đầu nối đo kiểm RF (`IPEX/U.FL` hoặc RF Switch Connector `MM8030`) hoặc hàn cáp đồng trục bán cứng khi đo bằng NanoVNA/VNA.'
        ]
      },
      {
        title: 'Chương 3: Ăng-ten PCB (`IFA`/`Meander`), Vai trò Mặt Đất Counterpoise & Detuning Vỏ nhựa',
        body: [
          'Định luật vật lý quan trọng nhất khi thiết kế Ăng-ten mạch in (như **Inverted-F Antenna — TI `SWRA117`** hay Chip Antenna) mà 90% người mới không biết: **Mặt phẳng GND của PCB chính là NỬA KIA CỦA ĂNG-TEN (Counterpoise)!** Một chiếc ăng-ten PCB nhỏ xíu `15 × 6 mm` không thể tự bức xạ một mình — dòng RF chạy qua ăng-ten và phản xạ lên mép mặt phẳng GND. Theo **Nordic `nWP017`** và **Silicon Labs `AN1088`**, kích thước mặt GND ảnh hưởng trực tiếp tới tần số cộng hưởng và băng thông: mặt GND lý tưởng nên dài tối thiểu **`≥ λ/4`** (`~31 mm` cho 2.4 GHz), đặt ăng-ten ở **góc hoặc mép ngoài cùng của bo** (nơi có khoảng trống thoáng nhất), và giữ **vùng Antenna Keepout sạch bóng 100% XUYÊN TẤT CẢ CÁC LỚP** (không đổ GND, không đi dây, không đặt linh kiện, không có ốc vít kim loại hay dây pin chạy băng qua!).',
          '**Cái bẫy Detuning khi lắp vào vỏ sản phẩm (Infineon `AN91445` & TI `SWRA117`):** Một ăng-ten PCB đo trên bo trần ngoài không khí có thể cộng hưởng hoàn hảo ở `2.44 GHz` (`S11 = -18 dB`), nhưng ngay khi bạn **đóng kín vào vỏ hộp nhựa ABS/PC** (hằng số điện môi `ε_r ≈ 2.8–3.2`), tần số cộng hưởng lập tức bị **kéo tụt xuống thấp hơn `100–200 MHz`** (còn `2.25 GHz` → lệch hoàn toàn khỏi dải Wi-Fi/BLE `2.40–2.48 GHz`!). Vì vậy kỹ sư RF chuyên nghiệp luôn cắt/tinh chỉnh bo trần hơi cao hơn một chút (`~2.55 GHz`) rồi **chỉnh lại mạng `π-Matching` bằng VNA khi bo ĐÃ LẮP HOÀN CHỈNH TRONG VỎ NHỰA THẬT** (kèm pin, màn hình và bàn tay người dùng nếu là thiết bị cầm tay!).',
          'Cuối cùng, nhớ lời cảnh báo từ **TI `SWRA640`**: **nguồn xung SMPS/DC-DC đặt cẩu thả là kẻ hủy diệt độ nhạy thu (RX Sensitivity) số 1** — có thể làm mất ngay **`> 5 dB` độ nhạy** (giảm gần một nửa khoảng cách phủ sóng!). Hãy xoay cuộn cảm Buck **vuông góc** với đường RF, đặt xa ăng-ten tối đa, nhồi kín Via dưới Exposed Pad chip RF (`≥ 9 Via` cho ESP32), và tách riêng đường nguồn `VDD_RF` bằng tụ bypass cao tần đặt sát chân.'
        ]
      }
    ],
    specTable: {
      title: 'Thông số Chuẩn Thiết kế RF 2.4 GHz / Sub-GHz (Espressif · TI SWRA117/640 · Nordic nWP017)',
      headers: ['Hạng mục RF', 'Tiêu chuẩn thiết kế bắt buộc', 'Ngưỡng đo kiểm đạt chuẩn (VNA)', 'Lỗi làm tụt 10–20 dB tầm sóng'],
      rows: [
        ['Đường truyền `50 Ω`', 'CPWG trên bo 4L (`H = 0.10–0.21 mm`) over Solid L2 GND', '`Z_0 = 50 Ω ±10%`; không Via, góc bo cung', 'Đi dây mảnh `0.2 mm` trên bo 2L `1.6 mm` (`Z_0 > 110 Ω`)'],
        ['Via Fence (Khâu GND)', '2 hàng Via dọc 2 bên CPWG cách mép khe hở `0.3–0.5 mm`', 'Bước Via `≤ λ_g / 20` (thực tế `1.0–1.5 mm` @ 2.4 GHz)', 'Để đồng Top trôi nổi không có Via gần đường RF'],
        ['Mạng Matching & Filter', 'Tầng lọc hài sát IC + mạng `π` (3 pad `0402`) sát Ăng-ten', 'Harmonic `S21 < -35 dB` @ 4.8/7.2 GHz; `S11 ≤ -10 dB`', 'Quên chừa pad `π-Network`, dùng tụ `X7R` hoặc cuộn cảm SRF thấp'],
        ['Ăng-ten & Keepout', 'Đặt sát mép/góc bo; Keepout trống **100% mọi lớp**', 'VSWR `< 2:1` (`S11 ≤ -10 dB`) **TRONG VỎ NHỰA THẬT**', 'Quên xóa mặt GND L2/L3 dưới bụng ăng-ten PCB hoặc đặt pin sát bên'],
        ['Counterpoise & SMPS', 'Mặt GND dài `≥ λ/4` (~31 mm @ 2.4 GHz); Buck xa khu RF', 'Mất độ nhạy `< 1 dB` khi bật/tắt DC-DC (`SWRA640`)', 'Đặt cuộn cảm Buck ngay cạnh chân RF/thạch anh 32/40 MHz']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Bước sóng dẫn `λ_g`, Via Fence `2.45 GHz` & Công suất Phản xạ từ `S11`',
      steps: [
        'Bài toán 1 (Bước Via Fence ở `f = 2.45 GHz` trên FR-4 `ε_eff ≈ 3.3`): Bước sóng trong chân không `λ_0 = c / f = (3×10⁸ m/s) / (2.45×10⁹ Hz) = 122.4 mm`.',
        'Bước sóng dẫn trong PCB FR-4: `λ_g = λ_0 / √ε_eff = 122.4 / √3.3 ≈ 67.4 mm`. Giới hạn khoảng cách Via Fence tối đa: `λ_g / 20 = 67.4 / 20 = 3.37 mm` → Chọn an toàn **`1.2–1.5 mm`** dọc 2 bên đường CPWG và viền bo!',
        'Bài toán 2 (Đọc thông số Return Loss `S11` trên VNA): Công suất phản xạ tỷ lệ theo `P_ref / P_in = 10^(S11 / 10)`.',
        'Nếu ăng-ten chưa tune bị lệch vỏ nhựa có **`S11 = -3 dB`**: `10^(-0.3) = 50%` công suất bị dội ngược về chip (mất trắng `3 dB` phát + `3 dB` thu!). Sau khi đo NanoVNA thay tụ/cuộn cảm mạng `π` đạt **`S11 = -12 dB`**: `10^(-1.2) = 6.3%` phản xạ → **`93.7%` công suất phát ra ăng-ten** (VSWR = `1.67:1`, đạt chuẩn thương mại!).'
      ],
      result: 'Cắm Via Fence bước `1.2–1.5 mm` + chỉnh mạng `π` bằng VNA trong vỏ nhựa đạt `S11 ≤ -10 dB` giúp truyền được `> 90%` năng lượng RF ra không gian!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Bo ESP32-S3 tự thiết kế chỉ bắt Wi-Fi cách 3 mét (RSSI -84 dBm) trong khi DevKit bắt 30 mét',
      symptom: 'Firmware chạy hoàn hảo, dòng tiêu thụ bình thường, nhưng điện thoại đặt cách 3 mét chỉ đo được RSSI `-84 dBm` và hay rớt gói ping.',
      rootCause: 'Kiểm tra Gerber + đo NanoVNA lộ ra 3 lỗi cùng lúc: (1) Quên cắt Keepout mặt phẳng GND lớp L2 chạy ngay dưới bụng ăng-ten PCB (làm ngắn mạch trường bức xạ!); (2) Lắp nhầm tụ `X7R` vào mạng Matching `π`; (3) Khi đóng nắp hộp nhựa ABS dày `2.5 mm`, tần số cộng hưởng tụt xuống `2.26 GHz` (`S11 = -2.4 dB` tại `2.44 GHz`!).',
      fix: 'Sửa lại bản PCB khoét sạch đồng cả 4 lớp tại vùng Antenna Keepout theo đúng Espressif Hardware Design Guidelines, thay tụ `C0G High-Q 0402` và chỉnh mạng `π` trong vỏ nhựa kéo `S11` về `-15.5 dB` tại `2.44 GHz` → RSSI tăng vọt lên `-58 dBm` (+26 dB!), bắt mượt trên 35 mét!'
    },
    references: [
      'Espressif Systems — ESP32 / ESP32-S3 Hardware Design Guidelines (RF 50 Ω CPWG & Harmonic Filter)',
      'Texas Instruments SWRA117 (2.4 GHz Inverted-F Antenna) & SWRA640 (RF Layout & SMPS Coexistence)',
      'Nordic Semiconductor nWP017 — Antenna Tuning & Ground Plane Counterpoise White Paper',
      'Silicon Labs AN1088 & Infineon AN91445 — Antenna Design, Enclosure Detuning & RF Layout Guidelines'
    ]
  };

  TB['pcb-l10'] = {
    readMins: 19,
    chapters: [
      {
        title: 'Chương 1: Vật lý Bức xạ EMI — Tại sao Dòng Common-Mode `5 µA` trên Cáp Nguy hiểm Hơn `50 mA` trên PCB?',
        body: [
          'Theo bộ sách kinh điển **Henry W. Ott** (*Electromagnetic Compatibility Engineering*, Ch. 12), mọi bức xạ điện từ gây trượt bài đo **FCC Part 15 Class B / CE CISPR 32** đều bắt nguồn từ 1 trong 2 cơ chế: **(1) Bức xạ Chế độ Vi sai (Differential-Mode — DM)** tạo bởi các vòng dòng khép kín trên PCB (`E_DM ∝ f² · A · I_DM`, với `A` là diện tích vòng dòng đi & về — giảm mạnh bằng cách đặt Solid GND Plane sát dây tín hiệu để thu nhỏ `A` xuống cực tiểu); và **(2) Bức xạ Chế độ Chung (Common-Mode — CM)** tạo ra khi các sợi dây cáp bên ngoài (cáp USB, dây nguồn DC, dây cảm biến dài `1–2 m`) bị biến thành **ăng-ten lưỡng cực (Dipole Antenna)** (`E_CM ∝ f · L · I_CM`)!',
          '**Con số gây chấn động từ Henry Ott:** Ở tần số `100 MHz`, để vượt ngưỡng phát xạ FCC Class B (`100 µV/m` tại khoảng cách 3 m), một vòng dây DM diện tích `1 cm²` trên PCB cần dòng cao tần lên tới **`~15 mA`**, nhưng trên một sợi cáp USB dài `1 mét`, **chỉ cần dòng Common-Mode nhỏ xíu `~5 µA` (nhỏ hơn 3000 lần!) là ĐÃ ĐỦ TRƯỢT CHUẨN FCC!**',
          'Dòng Common-Mode sinh ra từ đâu? Nó sinh ra khi **sụt áp đất (`V_noise = L_GND × dI/dt`)** hoặc **một đường tín hiệu tốc độ cao đi vắt ngang khe cắt mặt phẳng GND** tạo ra hiệu điện thế cao tần giữa các điểm khác nhau trên mặt đất PCB, từ đó đẩy dòng điện chạy thoát ra ngoài qua vỏ bọc hoặc lõi dây cáp I/O! Vì thế **3 trụ cột vượt EMC** là: **(a)** Mặt Solid GND nguyên vẹn không bao giờ cắt rãnh dưới dây tín hiệu; **(b)** Kiểm soát sườn xung (`Slew Rate` + `Series R`) & thu gọn Hot Loop Buck; **(c)** Chặn dòng CM ngay tại cổng ra cáp bằng **Common-Mode Choke (CMC)** và nối đất vỏ bọc đúng cách!'
        ]
      },
      {
        title: 'Chương 2: Thiết kế Chống Sốc Tĩnh điện ESD Chuẩn TI `SLVA680` & `IEC 61000-4-2`',
        body: [
          'Chuẩn thử nghiệm miễn nhiễm tĩnh điện **`IEC 61000-4-2`** bắn xung `±8 kV Contact / ±15 kV Air` vào cổng USB, nút bấm, vỏ máy với thời gian tăng sườn cực khủng **`0.7–1.0 ns`**, dòng đỉnh `I_peak ≈ 30 A`, và tốc độ biến thiên dòng **`dI_ESD/dt ≈ 4 × 10¹⁰ A/s` (`40 A/ns`)**! Nhiều kỹ sư mua diode **TVS** rất xịn đặt lên mạch nhưng bo vẫn chết nổ ngay phát bắn 4 kV đầu tiên. Nguyên nhân nằm trọn trong phương trình kinh điển của **Texas Instruments `SLVA680`** (*ESD Protection Layout Guide*): **`V_ESD_IC = V_br_TVS + I_ESD · R_DYN + (L₂ + L₃) · (dI_ESD / dt)`**!',
          'Hãy nhìn con số chết người ở hạng tử cuối `(L₂ + L₃) × 40 A/ns`: **`L₂`** là điện cảm nhánh rẽ chữ T (stub) nối từ đường tín hiệu vào chân TVS, và **`L₃`** là điện cảm đường nối từ chân GND của TVS xuống mặt phẳng GND! Chỉ cần **`L₂ + L₃ = 2 nH`** (tương đương 1 nhánh rẽ 2 mm + 1 dây nối đất mỏng!), nó cộng ngay **`+80 V`** điện áp gai đánh thẳng vào chân chip USB/MCU dù diode TVS có kẹp ở `6 V`!',
          'Do đó `SLVA680` quy định **5 luật layout ESD bất khả xâm phạm**: **(1) Loại bỏ hoàn toàn nhánh chữ T (`L₂ = 0`)**: dùng linh kiện TVS dạng **Flow-Through** (ví dụ `TPD4E05U06`, `USBLC6-2SC6`), cho đường tín hiệu chạy thẳng **xuyên qua chân TVS rồi mới đi tiếp tới IC** (không rẽ nhánh, không dùng Via giữa Connector và TVS!); **(2) Đặt TVS sát ngay mép Connector (`L₄ ≫ L₁`)** để độ tự cảm đoạn dây dài tới IC (`L₄`) giúp "đẩy" dòng xung rẽ vào TVS; **(3) Hạ `L₃` về gần 0**: nối chân GND của TVS thẳng vào mặt đồng GND cùng lớp và cắm **2–4 Via đường kính lớn ngay sát cạnh Pad GND TVS** xuống các mặt GND bên trong; **(4) Vùng cấm (Keep-Out)** giữa Connector và TVS: tuyệt đối không đi bất kỳ đường dây chưa bảo vệ nào chạy song song gần đoạn này vì `dI/dt` khổng lồ sẽ cảm ứng thẳng xung ESD sang dây đó!; **(5) Dùng góc bo cung hoặc 45°**, cấm góc vuông 90° giữa Connector và TVS.'
        ]
      },
      {
        title: 'Chương 3: Nối đất Vỏ máy (Chassis Ground), Lọc Cổng I/O & Đo Pre-Compliance Tại Lab',
        body: [
          'Cách xử lý **Vỏ kim loại / Shield cáp USB-Ethernet (`CHASSIS_GND`)**: Mục tiêu là dẫn dòng ESD và nhiễu RF từ vỏ cáp xả thẳng xuống vỏ máy mà **không cho nó chạy xuyên qua mặt GND của bo mạch**! Nguyên tắc Henry Ott & TI `SLVA680`: gom các cổng giao tiếp (USB, Ethernet, RS485, DC Input) về **cùng 1 cạnh của PCB** (tạo vùng *I/O Quiet Edge*); nối trực tiếp vỏ bọc kim loại Connector với khung máy (nếu vỏ kim loại) ở điểm vào cáp; giữa `CHASSIS_GND` (Shield USB/CAN) và `PCB_GND`, nối tại 1 điểm gần cổng vào — hoặc trực tiếp (tốt nhất cho EMC cao tần nếu có 1 điểm chung duy nhất) hoặc qua **tụ gốm cao áp `1 nF–10 nF / 2 kV` song song điện trở xả tĩnh điện `1 MΩ`** khi cần cách ly dòng vòng lặp đất tần số thấp (`50/60 Hz Ground Loop`).',
          'Trước khi bỏ `3.000–10.000 USD` thuê phòng đo Anechoic Chamber chuẩn CE/FCC, mọi kỹ sư phần cứng đều có thể làm **Pre-Compliance EMC ngay tại bàn lab** với chi phí dưới `300 USD`: dùng 1 máy phân tích phổ cầm tay (**TinySA Ultra** hoặc Spectrum Analyzer) kết hợp bộ **Đầu dò trường gần (Near-Field H-Loop & E-Field Probes)** và **Kẹp dòng cao tần (RF Current Probe)** kẹp quanh cáp USB/nguồn! Rà đầu dò H-Probe cách bề mặt PCB `2–5 mm` (trên cuộn cảm Buck, thạch anh, chân SPI, khe mặt GND) bạn sẽ thấy ngay đỉnh nhiễu phát ra từ đúng con linh kiện nào, và kẹp Current Probe quanh dây cáp USB sẽ cho thấy ngay dòng Common-Mode giảm bao nhiêu dB mỗi khi bạn thêm CMC hoặc tụ lọc!'
        ]
      }
    ],
    specTable: {
      title: 'Bảng Chuẩn Chống Nhiễu EMI/EMC & Thiết kế ESD (Henry Ott · TI SLVA680 · IEC 61000-4-2)',
      headers: ['Hạng mục', 'Cơ chế vật lý / Công thức', 'Quy tắc thiết kế bắt buộc', 'Mức cải thiện thực tế'],
      rows: [
        ['ESD Flow-Through (`SLVA680`)', '`V_ESD = V_br + I·R_dyn + (L₂ + L₃)·(dI/dt)`', 'Đi dây thẳng qua pad TVS (`L₂ = 0`), TVS sát Connector', 'Giảm gai áp đánh vào IC từ `> 200 V` xuống `< 35 V`'],
        ['TVS Ground Path (`L₃`)', '`dI/dt ≈ 40 A/ns` @ 8 kV Contact (`IEC 61000-4-2`)', 'Cắm 2–4 Via GND lớn ngay sát Pad GND TVS xuống Plane', 'Mỗi `1 nH` giảm được cắt ngay **`40 V`** đỉnh xung!'],
        ['Common-Mode Choke (CMC)', '`E_CM ∝ f · L_cable · I_CM` (`5 µA` đã trượt FCC!)', 'Đặt CMC ngay sát cổng USB/CAN/Ethernet/Nguồn vào', 'Triệt dòng Common-Mode trên cáp từ `15–30 dB`'],
        ['Via Stitching & Edge Fence', 'Khoang cộng hưởng giữa 2 mặt phẳng đồng', 'Cắm hàng Via khâu GND quanh viền bo bước `≤ λ/20` (~5–10 mm)', 'Giảm phát xạ cạnh bo (Edge Radiation) `6–12 dB`'],
        ['Gom cổng I/O 1 cạnh', 'Tránh tạo điện áp Ground Bounce đẩy dòng qua 2 cáp đối diện', 'Đặt USB, Power, UART, Sensor ở cùng 1 vùng mép bo', 'Chặn biến 2 sợi dây cáp thành 2 cánh ăng-ten lưỡng cực!']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Điện áp Đánh vào IC USB trong Xung ESD 8 kV (`TI SLVA680` · `IEC 61000-4-2`)',
      steps: [
        'Thông số xung ESD `8 kV` Contact (`IEC 61000-4-2`): dòng đỉnh `I_ESD = 30 A`, tốc độ tăng dòng `dI/dt = 4 × 10¹⁰ A/s` (`40 A/ns`). Diode TVS USB có `V_br = 6.0 V`, điện trở động `R_DYN = 0.5 Ω` → điện áp kẹp lý tưởng của riêng TVS là `6.0 + 30 × 0.5 = 21.0 V`.',
        'Trường hợp 1 — **Layout SAI** (rẽ nhánh chữ T dài `2.5 mm` ra chân TVS → `L₂ = 2.0 nH`; kéo dây đất dài `4 mm` qua 1 Via nhỏ → `L₃ = 3.0 nH`):',
        'Điện áp thực tế đánh vào chân IC USB: `V_ESD = 21.0 + (2.0 + 3.0) nH × 40 A/ns = 21.0 + 200.0 = 221.0 V` → **NỔ CHẾT NGAY CỔNG USB MCU!**',
        'Trường hợp 2 — **Layout ĐÚNG chuẩn `SLVA680`** (TVS Flow-Through `L₂ = 0 nH`; đặt sát Connector; nối thẳng Pad GND TVS xuống Solid L2 GND bằng 3 Via lớn song song → `L₃ = 0.4 nH`):',
        'Điện áp thực tế đánh vào IC USB: `V_ESD = 21.0 + 0.4 × 40 = 37.0 V` (trong khoảng xung ns mà điện trở bảo vệ nội IC chịu được an toàn → **PASS ±8 kV Contact / ±15 kV Air!**).'
      ],
      result: 'Cùng một con diode TVS y hệt nhau, chỉ khác nhau ở cách đi dây PCB mà gai áp đánh vào IC chênh lệch **`221 V` (cháy ngay) vs `37 V` (sống khỏe)**!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Thiết bị IoT trượt bài đo bức xạ FCC Class B tại đỉnh 96 MHz, 144 MHz và 192 MHz (+11 dB)',
      symptom: 'Các đỉnh phát xạ hẹp nằm đúng bội số của xung `24 MHz / 48 MHz` vượt giới hạn FCC Class B tới `+11 dB`; khi rút sợi cáp USB 1.5 m ra thì các đỉnh nhiễu biến mất gần hết!',
      rootCause: 'Dùng Near-Field H-Probe và kẹp dòng cáp USB phát hiện: (1) Đường `USB_DP/DM` đi vắt ngang 1 khe hở mặt GND L2 rộng `3 mm` gần cổng sạc, tạo điện áp Common-Mode đẩy dòng bội tần xung nhịp `48 MHz` chạy ra cáp USB biến sợi cáp thành ăng-ten phát; (2) Chân `SPI_SCK` 24 MHz đặt Slew Rate `VERY_HIGH` không có điện trở `R_s`.',
      fix: 'Vá kín mặt phẳng Solid GND L2, thêm **Common-Mode Choke 90 Ω** (`DLW21SN900SQ2`) ngay sát cổng USB + TVS Flow-Through, và gắn `R_s = 33 Ω` (kèm hạ Slew Rate) cho `SPI_SCK` → đỉnh nhiễu hạ **`-15 dB`**, đạt chuẩn FCC Class B với biên độ an toàn `> 4 dB`!'
    },
    references: [
      'Henry W. Ott — Electromagnetic Compatibility Engineering (Wiley, 2009 — Ch. 12 Radiation, Ch. 15 ESD, Ch. 18 Precompliance)',
      'Texas Instruments SLVA680 — ESD Protection Layout Guide (Parasitic Inductance & Flow-Through Routing)',
      'IEC 61000-4-2 — Electromagnetic Compatibility: Electrostatic Discharge Immunity Test',
      'CISPR 32 / FCC Part 15 Subpart B — Radiated & Conducted Emissions Standards'
    ]
  };

  TB['pcb-l11'] = {
    readMins: 19,
    chapters: [
      {
        title: 'Chương 1: Trở kháng Đặc tính (`Z_0`, `Z_diff`), Microstrip vs Stripline & Ảnh hưởng Solder Mask',
        body: [
          'Bất kỳ đường dây dẫn nào chạy phía trên mặt phẳng tham chiếu đều có điện cảm phân bố `L\'` (nH/m) và điện dung phân bố `C\'` (pF/m), tạo thành **Trở kháng đặc tính `Z_0 = √(L\' / C\')`** (đơn vị `Ω`). Ba thông số hình học điều khiển `Z_0` trực tiếp là: **(1) Bề rộng dây `W`** (`W` càng to → `C\'` tăng → `Z_0` càng **GIẢM**); **(2) Khoảng cách điện môi tới mặt phẳng tham chiếu `H`** (`H` càng dày → `C\'` giảm → `Z_0` càng **TĂNG**); và **(3) Hằng số điện môi `ε_r`** của vật liệu (`FR-4` tiêu chuẩn `ε_r ≈ 4.1–4.5`, `Rogers 4350B` `ε_r = 3.48`). Lưu ý thực tế ít người để ý: lớp mực xanh **Solder Mask** phủ lên dây Microstrip có `ε_r ≈ 3.3–3.8` sẽ **làm giảm `Z_0` thêm khoảng `2–4 Ω`** so với dây đồng trần — hãy luôn bật tùy chọn *Solder Mask* trong máy tính trở kháng (Saturn PCB Toolkit / KiCad Calculator / JLCPCB Impedance Calculator)!',
          'So sánh **Microstrip (lớp ngoài Top/Bottom)** vs **Stripline (lớp trong kẹp giữa 2 mặt phẳng GND)**: Microstrip có 1 mặt tiếp xúc không khí (`ε_eff ≈ 3.0–3.4`) nên tín hiệu chạy nhanh hơn (`~165 mm/ns`) và không tốn Via khi ra chân IC, nhưng bức xạ EMI nhiều hơn và chịu ảnh hưởng độ dày mực xanh. Stripline nằm kẹp kín giữa 2 mặt phẳng tham chiếu (`ε_eff = ε_r ≈ 4.2`, tốc độ `~145 mm/ns`) nên **chống nhiễu EMI và Crosstalk gần như tuyệt đối**, trở kháng đồng nhất và không bị hiệu ứng phân tán (*dispersion*) ở tốc độ đa Gbps (nhưng cần xử lý cẩn thận **Via transition + Return Via** khi đi xuống lớp trong!).',
          'Với **Cặp Vi sai (Differential Pair)** như **USB 2.0 (`90 Ω ±15%`)**, **Ethernet / HDMI / PCIe / LVDS / MIPI (`100 Ω ±10%`)**, **CAN (`120 Ω`)**: trở kháng vi sai bằng **`Z_diff = 2 × Z_odd`**, trong đó `Z_odd` nhỏ hơn `Z_0` đơn lẻ nhờ điện dung ghép giữa 2 dây đi sát nhau. Theo **TI `SLLA414`**, đừng bao giờ nhầm lẫn rằng cặp vi sai "không cần mặt phẳng GND": trên thực tế **80%–90% trường điện từ của cặp vi sai vẫn bám vào mặt phẳng tham chiếu L2 GND**, nên cấm tuyệt đối đi cặp vi sai cắt ngang khe hở GND!'
        ]
      },
      {
        title: 'Chương 2: Cân bằng Độ dài (`Intra-Pair` vs `Inter-Pair Skew`), Serpentine & Hiệu ứng Sợi Thủy tinh (`SPRAAR7`)',
        body: [
          'Trong truyền dẫn tốc độ cao phải phân biệt rõ 2 loại lệch pha (**TI `SPRAAR7` §2.3**): **(1) Intra-Pair Skew** là độ lệch giữa dây dương (`D+`) và dây âm (`D−`) trong CÙNG 1 cặp vi sai — đây là loại **nguy hiểm nhất** vì khi `D+` và `D−` không còn đối xứng ngược pha chính xác, tín hiệu vi sai bị biến đổi trực tiếp thành **nhiễu Common-Mode phát xạ EMI** và làm khép kín biểu đồ mắt (*Eye Diagram*)! Vì vậy phải bù chiều dài (Phase Tuning / Serpentine) **NGAY TẠI ĐẦU PHÁT SINH LỆCH** (ví dụ ngay sau góc rẽ hoặc ngay sau cụm chân IC bất đối xứng) chứ không đợi chạy hết 10 cm rồi mới bù ở cuối dây! Khi vẽ uốn lượn **Serpentine (Trombone)**, giữ khoảng hở giữa các nếp gấp **`≥ 3 × W`** (tránh tự ghép xuyên âm làm tín hiệu "đi tắt" qua khe hở mất tác dụng bù trễ!). **(2) Inter-Pair Skew** là độ lệch giữa các cặp khác nhau (ví dụ `CLK` với `D0..D3` trên MIPI/DDR — còn giữa `TX` và `RX` của Ethernet/USB3 thường không cần cân bằng với nhau!).',
          'Khi dây chạy hỗn hợp giữa lớp ngoài (Microstrip `~6.0 ps/mm`) và lớp trong (Stripline `~7.0 ps/mm`), `10 mm` ở lớp trong bị chậm hơn `10 mm` ở lớp ngoài tới `10 ps`! Do đó ở chuẩn tốc độ cao (`DDR3/4`, `USB 3.x`, `PCIe`), kỹ sư chuyên nghiệp cân bằng theo **Thời gian trễ (Propagation Delay — ps)** thay vì chỉ nhìn milimet!',
          '**Hiệu ứng Sợi Thủy tinh (Fiber Weave Effect — TI `SPRAAR7` §2.1):** Tấm FR-4 được dệt từ bó sợi thủy tinh (`ε_r ≈ 6.0`) ngâm nhựa epoxy (`ε_r ≈ 3.0`). Nếu cặp vi sai `> 1 Gbps` (USB 3.0, HDMI, PCIe, MIPI) đi thẳng tắp song song trục X/Y, có thể dây `D+` nằm trọn trên bó sợi thủy tinh (chạy chậm) còn dây `D−` nằm trọn trên rãnh nhựa epoxy (chạy nhanh), sinh ra **lệch pha ngẫu nhiên giữa các bo khác nhau cùng 1 lô** cực kỳ khó debug! Cách xử lý chuẩn: đi dây **xiên góc `~10°`** (Zig-Zag Routing) hoặc chỉ định nhà máy dùng loại vải thủy tinh dệt phẳng mật độ đều (**Spread Glass `1067`, `1080`, `3313`** thay vì `106` hay `7628` mắt lưới thưa!).'
        ]
      },
      {
        title: 'Chương 3: Thiết kế Mạng Phân phối Nguồn (PDN) & Trở kháng Mục tiêu `Z_target` (Eric Bogatin)',
        body: [
          'Ở các hệ thống MCU tốc độ cao (`STM32H7`, `i.MX RT`), SoC Linux (`AM335x`, `RK3566`, `STM32MP1`) hay FPGA, thiết kế nguồn không còn là tính dây chịu dòng DC nữa mà là bài toán **Power Integrity (PI)** — giữ cho trở kháng mạng phân phối nguồn `Z_PDN(f)` luôn **thấp hơn Trở kháng Mục tiêu `Z_target`** trên toàn bộ băng tần làm việc (từ DC tới hàng trăm MHz): **`Z_target = (V_rail × Ripple_allowed%) / I_transient_max`**.',
          'Một hệ thống PDN chuẩn công nghiệp là sự phối hợp nhịp nhàng của **4 tầng tần số** (Eric Bogatin): **(1) Tầng VRM / Buck Converter** kiểm soát trở kháng từ `DC → ~50–100 kHz`; **(2) Tầng Tụ Bulk (Polymer / Tantalum / MLCC lớn 22–100 µF)** gánh dải `100 kHz → 2 MHz`; **(3) Tầng Tụ Decoupling MLCC phân tán (`0402/0603` đặt sát chân IC)** gánh dải `2 MHz → 50–100 MHz` (giới hạn bởi `L_mount` của Via!); **(4) Tầng Điện dung Liên phẳng (`Inter-Plane Capacitance` giữa cặp mặt phẳng `PWR – GND` cách nhau siêu mỏng `≤ 0.1 mm` trên bo 6–8 lớp)** gánh dải siêu cao tần **`> 100 MHz → GHz`** (nơi mọi tụ rời đều đã biến thành cuộn cảm!).',
          'Khi đặt Via cho đường tín hiệu tốc độ cao đi qua cặp mặt phẳng Power/GND, cần để ý kích thước **Anti-Pad** (lỗ khoét trống trên mặt phẳng quanh thân Via): Anti-Pad quá nhỏ làm tăng điện dung ký sinh Via kéo tụt `Z_0` tại lỗ Via (tạo phản xạ `S11`), còn nếu cụm Via quá dày làm các Anti-Pad dính liền nhau thành **"Rãnh Phô mai Thụy Sĩ (Swiss Cheese Effect)"** sẽ cắt đứt mặt phẳng tham chiếu GND!'
        ]
      }
    ],
    specTable: {
      title: 'Bảng Chuẩn Trở kháng & Độ lệch Skew các Giao thức Tốc độ cao (TI SPRAAR7 · SLLA414)',
      headers: ['Giao thức', 'Trở kháng mục tiêu', 'Intra-Pair Skew (trong cặp)', 'Inter-Pair / Bus Skew', 'Ghi chú Layout đặc biệt'],
      rows: [
        ['`USB 2.0 HS` (480 Mbps)', '`90 Ω ±15%` diff (`45 Ω` SE)', '`≤ 3.8 mm` (`150 mil`, tốt nhất `< 1 mm`)', 'Không yêu cầu', 'Solid GND L2; tránh Via & cấm nhánh rẽ Stub (Test Point)!'],
        ['`Ethernet 100/1000` (MDI)', '`100 Ω ±10%` diff', '`≤ 1.25 mm` (`50 mil`)', '`≤ 12.5 mm` giữa các cặp', 'Khoét trống GND dưới biến áp cách ly Magnetics (`Bob Smith`)'],
        ['`HDMI / USB 3.x / PCIe`', '`100 Ω` (`85–90 Ω` USB3/PCIe)', '`≤ 0.12–0.15 mm` (`5 mil`!)', 'Nới lỏng (có deskew nội)', 'Bắt buộc bù **Spread Glass / 10°**, tụ AC coupling `0402` đặt đối xứng'],
        ['`MIPI CSI/DSI` (Camera/LCD)', '`100 Ω ±10%` diff', '`≤ 0.15–0.25 mm` (`≤ 1.5 ps`)', '`≤ 1.2–2.5 mm` so với `CLK`', 'Cách nhiễu `≥ 3H` giữa các lane; tránh chuyển lớp quá 2 Via'],
        ['`DDR3 / DDR4` (SoC Linux)', '`50 Ω` SE · `100 Ω` Diff CLK', '`≤ 0.12 mm` (`±1 ps` CLK/DQS)', 'Byte lane `±2–5 mm` (Fly-by)', 'Tối thiểu bo **6–8 lớp**, cân bằng theo `ps`, điện trở `VTT` cuối nhánh']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính PDN `Z_target` cho Lõi SoC `1.2V` & Kiểm tra Skew `USB 2.0 HS`',
      steps: [
        'Bài toán 1 (PDN `Z_target` — Eric Bogatin): Đường nguồn lõi `VDD_CORE = 1.2 V` của SoC/FPGA cho phép tổng gợn sóng tối đa `±3%` (`ΔV = 36 mV`) khi CPU nhảy tải đột ngột `ΔI = 2.0 A`.',
        'Tính Trở kháng Mục tiêu: `Z_target = ΔV / ΔI = 0.036 V / 2.0 A = 18 mΩ`! Con số `18 mΩ` cực nhỏ này giải thích tại sao bạn **KHÔNG THỂ** kéo nguồn lõi `1.2V` bằng 1 sợi dây mảnh — bắt buộc phải dùng **Polygon/Power Plane rộng** + nhiều tụ MLCC `0402` đặt sát bụng BGA để đạt `< 18 mΩ` từ DC lên tới `100 MHz`!',
        'Bài toán 2 (Kiểm tra Skew `USB 2.0 HS` — TI `SPRAAR7`): Cặp `USB_DP / USB_DM` dài `65 mm` trên Microstrip (`t_pd = 6.2 ps/mm`), dây `D+` bị dài hơn dây `D−` một đoạn `ΔL = 5.0 mm`.',
        'Độ lệch thời gian sinh ra: `Δt = 5.0 mm × 6.2 ps/mm = 31 ps`. Dù vẫn nhỏ hơn thời gian 1 bit `UI = 2083 ps` (`480 Mbps`), nó ĐÃ **vượt giới hạn `3.81 mm` (`150 mil`) của `SPRAAR7`** và làm tăng bức xạ Common-Mode → cần thêm 1 khúc uốn Serpentine bù `4.5 mm` ngay gần góc rẽ bị lệch (giữ hở nếp gấp `≥ 3W`) để kéo `ΔL` xuống `< 0.5 mm` (`< 3 ps`)!'
      ],
      result: 'PDN lõi `1.2V / 2A` đòi hỏi `Z_target ≤ 18 mΩ` (bắt buộc Plane + mảng tụ sát chân), và cặp `USB 2.0 HS` nên giữ `ΔL < 1 mm` + `Z_diff = 90 Ω ±10%`!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Cổng USB 2.0 High-Speed (480 Mbps) trên bo Linux chỉ chạy được ở Full-Speed (12 Mbps)',
      symptom: 'Cắm USB vào máy tính lúc nhận lúc báo *"USB Device Descriptor Request Failed"*; ép xuống tốc độ `12 Mbps` thì chạy bình thường, bật `480 Mbps` là rớt kết nối ngay.',
      rootCause: 'Hai lỗi chí mạng trong layout: (1) Thiết kế trên bo 2 lớp dày `1.6 mm` nhưng đi cặp `D+/D−` rộng `0.15 mm` cách nhau `0.15 mm` → trở kháng vi sai thực tế vọt lên **`~148 Ω`** thay vì `90 Ω` gây phản xạ cực mạnh; (2) Kéo thêm 2 nhánh rẽ chữ T dài `9 mm` đi ra 2 điểm Test Point để đo bằng Oscilloscope, tạo **Stub phản xạ** ở tần số sóng hài USB làm đóng kín Eye Diagram!',
      fix: 'Chuyển sang bo 4 lớp (`JLC04161H-3313` hoặc `7628`), tính đúng bề rộng/khe hở đạt `90 Ω ±5%` trên L1 over Solid L2 GND, đặt Test Point dạng **Inline Pad nhỏ ngay trên thân dây** (hoặc bỏ hẳn Stub), cân bằng `ΔL < 0.5 mm` → USB 480 Mbps chạy ổn định trên cáp 3 mét!'
    },
    references: [
      'Texas Instruments SPRAAR7 — High-Speed Interface Layout Guidelines (Fiber Weave, Skew & Diff Pairs)',
      'Texas Instruments SLLA414 — High-Speed Layout Guidelines for Signal Conditioners and USB Hubs',
      'Eric Bogatin — Signal and Power Integrity — Simplified (Target Impedance Z_target & PDN Design)',
      'Stephen Hall & Howard Heck — Advanced Signal Integrity for High-Speed Digital Designs (Wiley)'
    ]
  };

  TB['pcb-l12'] = {
    readMins: 17,
    chapters: [
      {
        title: 'Chương 1: Bộ Hồ sơ Sản xuất Chuẩn Xưởng (`Gerber X2` / `ODB++` / `IPC-2581`) & `IPC-D-356A`',
        body: [
          'Rất nhiều thiết kế tốt bị hỏng ngay khâu xuất file gửi xưởng! Một **Manufacturing Release Package** chuyên nghiệp luôn gồm 2 thư mục tách biệt rõ ràng: **(1) Fabrication Package (chế tạo mạch trần)** gồm: toàn bộ các lớp đồng (`GTL/GBL/G1..Gn`), mực xanh (`GTS/GBS`), kem hàn (`GTP/GBP`), lụa (`GTO/GBO`), viền cắt bo (`GKO/Edge.Cuts`), file khoan **Excellon Drill** tách riêng lỗ mạ đồng (**PTH**) và lỗ không mạ (**NPTH**), **Netlist kiểm tra điện `IPC-D-356A`** (giúp máy *Flying Probe / E-Test* của xưởng đối chiếu độc lập 100% mạch thật với Netlist thiết kế gốc, phát hiện mọi lỗi đứt/chập do phần mềm CAM sinh ra!), và **Fab Drawing** ghi rõ tiêu chuẩn (`IPC-6012 Class 2/3`, độ dày bo, mã stackup, `FR-4 Tg150/Tg170`, hoàn thiện `ENIG/HASL`, màu mực, yêu cầu Impedance Control `±10%`).',
          'Ngày nay, bên cạnh **Gerber RS-274X / Gerber X2** truyền thống, các xưởng lớn (JLCPCB, PCBWay, Sierra Circuits, Eurocircuits) hỗ trợ rất tốt **`ODB++`** và chuẩn mở **`IPC-2581`** — đóng gói duy nhất 1 file chứa trọn vẹn cả đồ họa lớp đồng, Stackup, Drill, BOM, tọa độ linh kiện và Netlist kiểm thử, triệt tiêu hoàn toàn lỗi gửi thiếu lớp hay lệch hệ tọa độ Inch/mm!',
          '**(2) Assembly Package (hàn linh kiện PCBA)** gồm: file **BOM** chuẩn (đầy đủ `Designator`, `Quantity`, `MPN`, `Manufacturer`, `LCSC/Supplier Part`, cột `DNP`), file tọa độ **CPL / Centroid (Pick-and-Place)** đã **kiểm tra trực quan góc xoay 0° và cực tính Pin 1** trên công cụ xem trước 3D của xưởng SMT (vì thư viện KiCad/Altium thường lệch `90°/180°` so với cuộn băng reel của JLCPCB!), và bản vẽ **Assembly Drawing** ghi rõ vị trí Pin 1, chiều diode/tụ hóa và linh kiện hàn tay THT.'
        ]
      },
      {
        title: 'Chương 2: Thiết kế cho Gia công & Kiểm thử (DFM / DFA / DFT) & Chống Nứt Gốm MLCC khi Bẻ Panel',
        body: [
          'Trước khi xuất file, luôn rà soát **6 lỗi DFM/DFA chết người**: **(1) Acid Traps** (góc nhọn `< 90°` giữa 2 đường dây giữ lại axit ăn mòn làm đứt mạch về sau); **(2) Copper / Solder Mask Slivers** (những mảnh đồng thừa hoặc dải mực xanh siêu mỏng `< 0.08 mm` dễ bong tróc trong bể hóa chất trôi sang làm chập chân IC); **(3) Copper-to-Edge Clearance** (kéo đồng lùi khỏi mép cắt bo tối thiểu `≥ 0.3 mm` với cắt phay Router và `≥ 0.4–0.5 mm` với rãnh bẻ **V-Cut**, tránh lưỡi cưa chạm đồng gây chập giữa các lớp!); **(4) Silkscreen đè lên Pad** (chữ in lụa che lên mặt đồng làm mối hàn không ăn thiếc!); **(5) Thiếu Fiducial Marks** (bắt buộc đặt **3 điểm Fiducial đối xứng không thẳng hàng** — chấm đồng tròn `Ø1.0 mm` mở mực xanh `Ø2.0 mm` — trên mép Panel hoặc góc bo để camera máy gắp SMT tự hiệu chỉnh độ co giãn cơ khí cho IC QFN/BGA!); **(6) Thiết kế DFT (Design for Testability)**: đặt **Test Point (`Ø0.8–1.0 mm`)** cho toàn bộ đường nguồn, GND, `NRST`, `SWD`, `UART`, `I2C` để dễ kẹp que đo và làm đế kiểm thử hàng loạt (Pogo-Pin Bed-of-Nails Jig).',
          '**Cảnh báo cực quan trọng từ Murata về Panelization V-Cut (Bẻ bo làm CHẬP TỤ GỐM MLCC!):** Gốm MLCC rất giòn dưới lực uốn cong cơ học (*Flex Cracking*). Nếu bạn đặt tụ MLCC `0805/1206` sát rãnh bẻ **V-Cut (`< 3 mm`)** và đặt **thân tụ nằm song song với rãnh V-Cut**, khi công nhân bẻ tách bo khỏi Panel, bo bị uốn cong làm nứt vi mô lớp gốm bên trong — tạo vết chập ngắn mạch âm ỉ bên trong tụ gây **chập cháy nguồn ngay khi cắm điện** (hoặc chết sau vài tuần!). Quy tắc vàng của Murata: **(a)** Giữ mọi tụ MLCC cách mép V-Cut tối thiểu **`≥ 3–5 mm`**; **(b)** Xoay thân tụ **vuông góc** (hoặc đặt ở vùng ít uốn) so với đường bẻ; **(c)** Dùng **Tab-Routing (Mouse-Bites)** cắt bằng kìm chuyên dụng hoặc máy Depaneling Router cho bo có nhiều linh kiện lớn/BGA!'
        ]
      },
      {
        title: 'Chương 3: Quy trình Đóng điện Bring-up Bo Mới 4 Bước "0 Khói — 0 Cháy"',
        body: [
          'Cầm bo PCB mới nhận từ xưởng về, **TUYỆT ĐỐI KHÔNG cắm thẳng cục sạc 12V/5A hay cổng USB máy tính vào ngay** (một cầu thiếc nhỏ xíu dưới chân IC có thể nướng cháy cả bo mạch lẫn cổng USB laptop trong 0.5 giây!). Hãy tuân thủ kỷ luật **Bring-up 4 Bước** của mọi kỹ sư phần cứng chuyên nghiệp:',
          '**Bước 1 — Soi Ngoại quan & Đo Nguội (Cold Inspection & Continuity):** Dùng kính hiển vi/kính lúp kiểm tra chiều Pin 1 mọi IC, cực tính Diode/Tụ hóa/TVS và cầu thiếc ở các chân pitch `0.5 mm`. Chuyển đồng hồ vạn năng sang thang đo **Ohm / Diode** (chưa cấp điện!) đo giữa từng đường nguồn (`VIN`, `5V`, `3.3V`, `1.8V`) với `GND`: giá trị phải tăng dần (do tụ đang nạp) lên hàng kΩ; nếu kêu bíp `< 5–20 Ω` là **ĐANG CHẬP NGUỒN** — dừng ngay để tìm chỗ chạm!',
          '**Bước 2 — Cấp nguồn Giới hạn Dòng (Current-Limited Bench PSU) + Kiểm tra Nhiệt:** Đặt nguồn phòng lab ở đúng điện áp danh định nhưng **khóa dòng cực thấp `I_limit = 50–100 mA`** (cao hơn dòng dự tính không tải 1 chút). Nhấn Output và mắt dán chặt vào màn hình dòng: nếu nguồn nhảy ngay sang chế độ `CC (Constant Current)` và điện áp tụt sâu → có chập ẩn! Giữ dòng giới hạn và dùng **Camera nhiệt (FLIR)** hoặc **nhỏ 1 giọt cồn Isopropyl 99%** lên khu vực nghi ngờ (chỗ nào bốc hơi khô trắng trong 1 giây chính là điểm chập!).',
          '**Bước 3 — Đo kiểm Đầy đủ các Rail Nguồn, Ripple, Reset & Clock:** Khi dòng không tải bình thường, dùng đồng hồ kiểm tra chính xác điện áp mọi đường nguồn (`5.00V ±2%`, `3.30V ±2%`), sau đó dùng **Oscilloscope (gắn lò xo GND ngắn — Ground Spring!)** đo độ gợn sóng **Ripple** (`< 30–50 mVpp` cho nguồn số, `< 5–10 mVpp` cho nguồn Analog/LDO), kiểm tra chân `Power Good`, mức cao trên `NRST`, và kiểm tra dạng sóng dao động của Thạch anh.',
          '**Bước 4 — Nạp Firmware Cô lập Từng Khối (Incremental Bring-up):** Kết nối ST-Link/J-Link xác nhận đọc được `Chip ID` → nạp chương trình `Blink LED + UART Hello` → bật lần lượt từng ngoại vi (`I2C Scan` → `SPI Flash JEDEC ID` → `ADC` → `RS485/CAN` → `RF/Wi-Fi` → `Tải công suất`) và ghi chép đầy đủ vào **Bring-up Log** (kèm lỗi cần sửa cho bản `Rev B`!).'
        ]
      }
    ],
    specTable: {
      title: 'Bảng Chuẩn DFM/DFA/DFT & Quy trình Bring-up 4 Bước (IPC-2581 · Murata · IPC-6012)',
      headers: ['Giai đoạn', 'Tiêu chuẩn / Thông số bắt buộc', 'Công cụ kiểm chứng', 'Rủi ro nếu bỏ qua'],
      rows: [
        ['Xuất Gerber & Netlist', 'Gerber X2/RS-274X + Excellon (tách PTH/NPTH) + **`IPC-D-356A`**', 'GerbView / HQDFM / Preview xưởng', 'Thiếu lớp khoan, lộ lỗi đứt/chập mạch trần không được E-Test phát hiện'],
        ['Assembly (BOM + CPL)', 'Kiểm tra cực tính xoay góc 0° mọi IC/Diode/LED + cột `DNP`', '3D Assembly Viewer của JLCPCB/SMT', 'Hàn ngược 100% chip QFN hoặc Diode hàng loạt tốn phí sửa chữa'],
        ['Panelization & MLCC', 'MLCC cách V-Cut `≥ 3–5 mm`, xoay vuông góc rãnh bẻ; 3 **Fiducial**', 'DFM Check & hướng dẫn Murata', 'Nứt vi mô tụ gốm (**Flex Crack**) gây chập cháy nguồn khi bẻ bo!'],
        ['Bring-up Bước 1–2', 'Đo nguội `R_rail_to_GND` → Bench PSU giới hạn **`50–100 mA`**', 'Multimeter + Bench PSU + Thermal Cam', 'Cháy nổ IC/đứt mạch in và hỏng cổng USB máy tính ngay lần cắm đầu'],
        ['Bring-up Bước 3–4', 'Đo Ripple bằng **Ground Spring** → Nạp Smoke Test từng ngoại vi', 'Oscilloscope + Logic Analyzer + SWD', 'Dây kẹp cá sấu dài bắt nhiễu làm đọc sai Ripple gấp 5–10 lần thật!']
      ]
    },
    workedExample: {
      title: 'Ví dụ Thiết lập Thông số Bring-up An toàn cho Bo STM32 + Buck 12V → 3.3V mới nhận từ xưởng',
      steps: [
        'Bước 1 (Đo nguội): Chạm que đo đồng hồ vào `12V–GND` đo được `> 20 kΩ` (tăng dần); `3.3V–GND` đo được `14 kΩ` → Không có chạm chập trực tiếp! Nếu có jumper `0 Ω` tách đầu ra Buck với khối MCU (thiết kế DFT tốt!), hãy mở jumper ra để test riêng tầng nguồn trước!',
        'Bước 2 (Tính ngưỡng `I_limit` cho Bench PSU): Khi MCU chưa chạy firmware, tầng Buck `12V → 3.3V` không tải ăn dòng tĩnh `I_q ≈ 1–2 mA`, MCU ở trạng thái mặc định ăn `~15 mA @ 3.3V` → công suất `≈ 0.05 W` → dòng đầu vào 12V chỉ khoảng **`~6–8 mA`**.',
        'Đặt Bench PSU: **`V_out = 12.0 V`, `I_limit = 50 mA`** (đủ để nạp tụ đầu vào và nuôi MCU nhưng quá nhỏ để đốt cháy bất kỳ đường dây hay IC nào nếu có lỗi ngược cực!).',
        'Bước 3 (Xác thực): Bật nguồn thấy dòng ổn định ở `7 mA`, đo đường `3.3V` ra đúng `3.31 V`, đo Ripple bằng Ground Spring đạt `14 mVpp` (`< 30 mVpp` → RẤT SẠCH!), đo `NRST = 3.30 V`. Sau đó mới nâng `I_limit` lên `300 mA` rồi cắm ST-Link nạp code!'
      ],
      result: 'Quy trình **Đo nguội → `I_limit = 50 mA` → Đo Ripple Ground Spring → Nạp từng ngoại vi** đảm bảo tỷ lệ Bring-up an toàn 100%, phát hiện mọi lỗi lắp ráp trước khi có khói bốc lên!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: 30% bo mới bẻ rời từ Panel V-Cut bị chập cứng đường 3.3V (0.8 Ω xuống GND)',
      symptom: 'Kiểm tra tại xưởng trước khi bẻ Panel cả 10 bo đều chạy bình thường. Sau khi nhân viên dùng tay bẻ tách từng bo dọc theo rãnh V-Cut và cấp nguồn, 3/10 bo lập tức báo quá dòng `CC`, rà camera nhiệt thấy 1 con tụ gốm `10 µF 0805` gần mép bo nóng rực `110°C`!',
      rootCause: 'Kỹ sư đặt tụ lọc nguồn `10 µF 0805` cách rãnh V-Cut chỉ **`1.1 mm`** và xoay thân tụ **song song** với mép rãnh V-Cut. Khi dùng tay bẻ bo, lực uốn bẻ cong lớp nền FR-4 xé nứt vi mô thân gốm MLCC làm các bản cực bên trong chập vào nhau (**Flex Cracking** — lỗi kinh điển cảnh báo trong tài liệu Murata!).',
      fix: 'Thay con tụ nứt bo chạy lại ngay lập tức; ở bản `Rev B` dời toàn bộ tụ gốm MLCC vào sâu cách rãnh V-Cut **`≥ 4.0 mm`**, xoay **vuông góc** với rãnh bẻ, hoặc dùng tụ **Soft-Termination** (`FlexiCap`) và yêu cầu xưởng dùng máy cắt Pizza-Cutter Depaneling thay vì bẻ tay.'
    },
    references: [
      'IPC-2581 & IPC-D-356A — Generic Requirements for PCB Manufacturing Data & Bare Board Electrical Test Netlist',
      'IPC-6012 & IPC-A-610 — Qualification of Rigid PCBs & Acceptability of Electronic Assemblies',
      'Murata Manufacturing — Prevention of MLCC Flex Cracking During PCB Depaneling / V-Cut Guide',
      'Sierra Circuits / JLCPCB — Comprehensive DFM, DFA, Panelization & Fiducial Design Handbook'
    ]
  };
})();
