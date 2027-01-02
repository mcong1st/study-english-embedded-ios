window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_PCB_TEXTBOOK = window.LexiApp.EMBEDDED_PCB_TEXTBOOK || {};

/* Giáo trình Chuyên sâu Thiết kế Phần cứng & PCB (Phần 1: Cấp độ 1 → Cấp độ 6)
 * Biên soạn dựa trên chuẩn quốc tế & tài liệu gốc chính hãng:
 * - IPC-2612, IPC-7351B/C, IPC-7525, IPC-4552B, IPC-2221B, IPC-2152, IPC-6012, IEC 62368-1
 * - Texas Instruments (SLUA271, SNVA021, SLPA005, SLVA477, SLUP419)
 * - STMicroelectronics (AN4488, AN2867), Analog Devices (MT-101), Murata SimSurfing, Henry W. Ott, Eric Bogatin
 */
(function () {
  const TB = window.LexiApp.EMBEDDED_PCB_TEXTBOOK;

  TB['pcb-l1'] = {
    readMins: 16,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Schematic Phân cấp, Power Tree & Quy hoạch Tín hiệu (IPC-2612)',
        body: [
          'Một sơ đồ nguyên lý (Schematic) đạt chuẩn công nghiệp phải đồng thời phục vụ **3 mục đích**: (1) Sinh Netlist chính xác tuyệt đối 100% cho layout PCB, (2) Là bản thiết kế giao tiếp giữa kỹ sư phần cứng, kỹ sư firmware (đọc chân GPIO, địa chỉ I2C, mức kích hoạt Active-Low) và kỹ sư kiểm thử sản xuất, và (3) Cho phép rà soát lỗi điện học (**Design Review**) trước khi bỏ tiền đặt bo. Theo chuẩn **IPC-2612** và quy trình của các hãng lớn (ST `AN4488`, Espressif), bất kỳ dự án nào từ 2 khối chức năng trở lên đều phải bắt đầu bằng trang đầu tiên là **System Block Diagram + Power Tree**.',
          '**Power Tree (Cây phân phối nguồn)** là bản đồ sinh tử vẽ rõ: nguồn đầu vào (`USB-C 5V`, `DC 24V`, `Pin Li-Ion 3.7V`), từng tầng chuyển đổi (`Buck`, `LDO`, `Load Switch`), dòng cực đại từng nhánh, hiệu suất ước tính và **thứ tự bật nguồn (Power Sequencing)** nếu dùng SoC/FPGA (ví dụ lõi `1.2V` phải lên trước I/O `3.3V` để tránh dòng chốt *latch-up*). Nhìn vào Power Tree, bạn biết ngay đường nào chịu dòng `3A` cần dây bản rộng, đường nào nhạy nhiễu (`VDDA/VREF+`) cần tách lọc riêng, và tổng công suất tỏa nhiệt có vượt giới hạn vỏ máy hay không.',
          'Về tổ chức bản vẽ, hãy áp dụng kiến trúc **Hierarchical Sheets (Sơ đồ phân cấp)** thay vì nhồi toàn bộ 200 linh kiện vào 1 trang khổ A1 chật cứng: Trang 1 là `Top_Overview` nối các khối `Power`, `MCU_Core`, `Analog_Sensor`, `Comms_RS485_CAN`, `RF_Module`. Trong từng trang, tín hiệu luôn chảy **Trái → Phải**, nguồn dương (`+24V`, `+5V`, `+3V3`) hướng **LÊN**, đất (`GND`, `PGND`, `CHASSIS`) hướng **XUỐNG**, và tuyệt đối không vẽ ngã tư 4 dây giao nhau (luôn tách thành 2 ngã ba chữ T để tránh nhầm lẫn giữa điểm nối có chấm tròn *junction* và dây cắt ngang).'
        ]
      },
      {
        title: 'Chương 2: Bản chất ERC, Pin Electrical Types & Các Cái Bẫy Khởi động MCU (Boot / Reset / Debug)',
        body: [
          'Công cụ **ERC (Electrical Rules Check)** trong KiCad, Altium, EasyEDA và OrCAD hoạt động dựa trên ma trận kiểm tra **kiểu điện học của từng chân linh kiện (Pin Electrical Type)**: `Input`, `Output`, `Bidirectional`, `Tri-State`, `Open Collector/Drain`, `Passive`, `Power Input`, `Power Output`. Nếu bạn đấu nhầm 2 chân `Output` vào nhau (ví dụ nối `TX` của MCU thẳng vào `TX` của module UART), ERC lập tức báo lỗi xung đột ngắn mạch logic. Ngược lại, nếu một chân `Power Input` lấy nguồn đi qua cuộn cảm hoặc cầu chì (chân kiểu `Passive`), ERC của KiCad sẽ báo lỗi *"Input Power pin not driven"* — lúc này cần gắn **`PWR_FLAG`** đúng vị trí sau linh kiện lọc thay vì tắt cảnh báo ERC!',
          'Ba nhóm lỗi Schematic khiến bo mới hàn **không thể nạp code** dù nguồn 3.3V vẫn đủ áp: **(1) Chân Boot-strapping bị thả nổi hoặc đấu sai mức** (ví dụ STM32 cần điện trở pull-down `10 kΩ` trên `BOOT0` để chạy Flash; ESP32-S3 cần `GPIO0` kéo lên và mạch `RC 10 kΩ + 1 µF` trên chân `EN` để tạo độ trễ khởi động sau khi nguồn 3.3V ổn định); **(2) Thiếu đường Reset hoặc thiếu tụ lọc nhiễu trên `NRST`** (ST `AN4488` khuyến nghị tụ `100 nF` sát chân `NRST`, không cần kéo trở ngoài vì STM32 có sẵn pull-up nội `~40 kΩ`, nhưng tuyệt đối không gắn diode sai chiều chặn xung Reset từ ST-Link); **(3) Quên chân nguồn phụ** (`VBAT`, `VDDA`, `VSSA`, `VREF+`, `VCAP1/VCAP2` với tụ `2.2 µF` Low-ESR cho ổn áp lõi nội bộ STM32F4/H7!).',
          'Mọi chân giao tiếp nối ra ngoài (`SWD`, `UART`, `I2C`, `Button`) phải được quy ước đặt tên **chống nhầm lẫn tuyệt đối**: ghi rõ tên nguồn gốc và hướng tín hiệu (ví dụ `UART1_MCU_TX_TO_GPS_RX` thay vì chỉ ghi `TX`), dùng tiền tố `n` hoặc hậu tố `_N` cho tín hiệu mức tích cực thấp (`nCS`, `SPI1_CS_N`, `nRST`), và đánh dấu `No Connect (X)` rõ ràng cho mọi chân không dùng để chứng minh đó là chủ đích thiết kế chứ không phải quên nối dây.'
        ]
      },
      {
        title: 'Chương 3: Truyền Ý đồ Thiết kế (Design Intent) từ Schematic sang PCB & Peer Review 12 Điểm',
        body: [
          'Kỹ sư chuyên nghiệp coi Schematic là **bản hợp đồng kỹ thuật gửi sang giai đoạn Layout**. Đừng giữ các yêu cầu layout trong đầu — hãy viết thẳng lên Schematic bằng khung chú thích (Text Box) hoặc `Directives/Net Classes`: *"Buck Hot Loop — C_in < 3 mm to VIN/GND"*, *"USB_DP / USB_DM — 90 Ω Diff Pair, ΔL < 2 mm"*, *"Kelvin 4-wire Sense from R_shunt pads"*, *"Antenna Keepout ALL layers"*. Trên Altium/Cadence, bạn gán trực tiếp `Differential Pair`, `Net Class (PWR_HIGH_CURR)` ngay trên sơ đồ nguyên lý để sang PCB luật tự động có hiệu lực.',
          'Với những linh kiện dự phòng dùng khi debug hoặc tinh chỉnh (như mạng Matching π của RF, điện trở chọn địa chỉ I2C, cầu `0 Ω` tách nhánh nguồn để đo dòng tiêu thụ), bắt buộc ghi rõ thuộc tính **`DNP` (Do Not Populate) / `DNI` (Do Not Install)** trên bản vẽ và cột riêng trong BOM để xưởng SMT không hàn nhầm gây chập hoặc sai mạch.',
          'Trước khi nhấn nút *Update PCB from Schematic*, hãy thực hiện **Checklist Peer Review 12 điểm**: (1) So từng số chân Symbol với bảng Pinout Datasheet (đặc biệt gói LQFP vs QFN cùng họ IC thường khác thứ tự chân!), (2) Kiểm tra cực tính toàn bộ Diode, LED, Tụ hóa, MOSFET (chân G-D-S!), (3) Kiểm tra giao tiếp chéo `TX↔RX`, `MOSI↔MOSI`, `SDA↔SDA`, (4) Kiểm tra đủ tụ bypass `100 nF` cho từng cặp `VDD–VSS`, (5) Kiểm tra điện trở pull-up cho mọi chân Open-Drain (`I2C`, `PG`, `nINT`), (6) Chạy ERC đạt **0 Errors, 0 Warnings chưa giải thích**.'
        ]
      }
    ],
    specTable: {
      title: 'Ma trận Chuẩn hóa Schematic & Kiểm tra ERC (Chuẩn IPC-2612 · ST AN4488)',
      headers: ['Hạng mục', 'Quy tắc chuẩn công nghiệp', 'Lỗi phổ biến gây hỏng mạch', 'Cách kiểm chứng trước khi Layout'],
      rows: [
        ['Quy ước tên Net', '`BUS_SIGNAL_DIR` hoặc `nSIGNAL` (`SPI1_nCS`, `PWR_3V3_ANA`)', 'Đặt `TX/RX` chung chung hoặc gõ lệch 1 ký tự (`VCC_3V3` vs `3V3`)', 'Xuất Netlist kiểm tra Net chỉ có 1 chân (Single-pin Net)'],
        ['Cấp nguồn MCU', 'Đủ `VDD`, `VDDA`, `VBAT`, `VREF+`, tụ `VCAP` theo Datasheet', 'Bỏ trống `VDDA/VSSA` hoặc quên tụ `2.2 µF` chân `VCAP` (MCU chết lõi)', 'Đối chiếu từng chân với mục Power Supply Scheme của Datasheet'],
        ['Boot & Reset', 'Pull-down `BOOT0` (`10 kΩ`), `100 nF` trên `NRST`, `RC` trên `ESP32 EN`', 'Chân Boot thả nổi → lúc nạp được lúc treo khi chạm tay', 'Kiểm tra trạng thái mức logic tại `t = 0 ms` khi cấp nguồn'],
        ['Linh kiện dự phòng', 'Đánh dấu `DNP` rõ ràng + tách nhánh bằng jumper `0 Ω` khi cần đo dòng', 'Xưởng hàn luôn cả 2 điện trở chọn chế độ gây chập nguồn', 'Lọc cột `DNP` khi xuất BOM gửi xưởng SMT']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Power Tree & Chọn Cầu chì PTC cho Hệ thống STM32H7 + Wi-Fi + RS485',
      steps: [
        'Liệt kê dòng cực đại từng nhánh ở đường `3.3V`: `STM32H7` (480 MHz) ≈ `150 mA`; Module `ESP32/Wi-Fi` phát đỉnh TX ≈ `380 mA`; 2 chip `RS485` + cảm biến ≈ `120 mA` → Tổng dòng đỉnh nhánh 3.3V: `I_3V3_max = 650 mA` (`P_3V3 = 2.15 W`).',
        'Tính dòng đầu vào tầng Buck `12V → 3.3V` (hiệu suất `η ≈ 85%`): `I_12V_buck = 2.15 W / (12 V × 0.85) ≈ 0.21 A`. Cộng thêm tải `12V` Relay/Quạt = `0.40 A` → Tổng dòng làm việc liên tục `I_op = 0.61 A`.',
        'Chọn cầu chì tự phục hồi PTC ở đầu vào `12V`: cần `I_hold` sau khi suy giảm nhiệt độ ở `60°C` (hệ số derating PTC ≈ `0.75`) vẫn lớn hơn `1.25 × I_op = 0.76 A` → `I_hold(25°C) ≥ 0.76 / 0.75 ≈ 1.02 A` → Chọn **PTC `1.1 A` (`I_trip ≈ 2.2 A`), `V_max ≥ 24 V`**.',
        'Chọn IC Buck: định mức dòng tối thiểu `≥ 1.5 × 0.65 A ≈ 1.0 A` (nên chọn họ `2 A` như `TPS54202` / `MP2315` để mát và dư tải khi Wi-Fi phát xung đột ngột).'
      ],
      result: 'Power Tree rõ ràng ngay trang 1 Schematic: đầu vào `12V` bảo vệ bằng PTC `1.1A/24V` + TVS `SMBJ15A`, Buck `12V→3.3V` dòng `2A` gánh thoải mái xung đỉnh `650 mA` của Wi-Fi mà không sụt áp Reset MCU!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Bo STM32F4 mới hàn đủ nguồn 3.3V nhưng ST-Link báo "No target connected"',
      symptom: 'Đo chân `VDD` có đúng `3.30 V`, dòng tiêu thụ chỉ `4 mA` (quá thấp). ST-Link V2 không nhận ra lõi chip, đo chân `VCAP1` thấy `0 V` hoặc `3.3 V` bất thường.',
      rootCause: 'Kỹ sư copy Symbol STM32F4 từ thư viện mạng không đối chiếu Datasheet: (1) Quên nối chân `VDDA` (ở nhiều dòng STM32, mạch POR/Reset nội nằm trong miền `VDDA`, mất `VDDA` thì chip bị giữ Reset vĩnh viễn!), và (2) Gắn nhầm chân `VCAP1` lên thẳng `+3V3` thay vì nối tụ `2.2 µF` xuống `GND` làm hỏng ổn áp lõi `1.2V` nội bộ.',
      fix: 'Luôn kiểm tra 100% chân nguồn (`VDD`, `VDDA`, `VSS`, `VSSA`, `VCAP`, `VBAT`, `BOOT0`, `NRST`) đối chiếu trực tiếp với **ST AN4488** và mục Pinout trong Datasheet gốc của đúng mã gói chip (`LQFP48` khác `LQFP64/QFN48`!).'
    },
    references: [
      'IPC-2612 — Sectional Requirements for Electronic Diagramming Documentation (Schematic Standards)',
      'STMicroelectronics AN4488 — Getting Started with STM32F4xxxx MCU Hardware Development',
      'Espressif Systems — ESP32 / ESP32-S3 Hardware Design Guidelines (Schematic & Strapping Pins)',
      'KiCad / Altium Designer — Electrical Rules Check (ERC) Pin Connection Matrix Reference'
    ]
  };

  TB['pcb-l2'] = {
    readMins: 18,
    chapters: [
      {
        title: 'Chương 1: Vật lý Tụ điện Thực tế — Bẫy DC Bias MLCC, SRF & Tuổi thọ Tụ hóa',
        body: [
          'Tụ điện thực tế không bao giờ là một tụ lý tưởng `C`, mà là một mạch cộng hưởng nối tiếp gồm **điện dung `C` + điện trở nối tiếp tương đương (`ESR`) + điện cảm nối tiếp tương đương (`ESL`)**. Từ tần số DC lên tới **tần số tự cộng hưởng** `f_SRF = 1 / (2π · √(ESL · C))`, tụ thể hiện tính dung kháng (`X_C = 1 / (2π·f·C)`). Nhưng **vượt quá `f_SRF`**, tụ biến thành một **cuộn cảm** có trở kháng tăng vọt theo tần số! Đây là lý do tụ lớn `10 µF` vỏ `1206` có `f_SRF` chỉ vài MHz nên vô dụng với nhiễu `100 MHz`, buộc phải ghép song song tụ nhỏ `100 nF` vỏ `0402/0603` (`ESL ≈ 0.5 nH`) có `f_SRF ≈ 20–30 MHz`.',
          'Cái bẫy lớn nhất với tụ gốm **MLCC** là sự khác biệt giữa **Class I (`C0G/NP0`)** và **Class II (`X7R`, `X5R`, `X6S`, `Y5V`)** (theo tài liệu *Murata SimSurfing* & Analog Devices). Tụ **Class I (`C0G/NP0`)** dùng gốm Calcium Zirconate: độ trôi nhiệt chỉ `±30 ppm/°C` từ `-55°C` đến `+125°C`, **0% suy giảm DC Bias**, không lão hóa và không có hiệu ứng áp điện — bắt buộc dùng cho **tụ thạch anh, mạch lọc RC/Analog chính xác, và mạch phối hợp RF**. Ngược lại, tụ **Class II (`X7R` đến `+125°C`, `X5R` đến `+85°C`, `±15%`)** dùng gốm sắt điện **Barium Titanate** có hằng số điện môi cực cao nhưng khi đặt điện áp DC một chiều lên hai bản cực, các lưỡng cực bị khóa chặt làm điện dung hiệu dụng **tụt thảm hại 40%–80%** (hiệu ứng **DC Bias**)!',
          'Quy luật sống còn của DC Bias: **suy giảm phụ thuộc mạnh nhất vào kích thước vỏ (Case Size) và độ dày lớp điện môi**, chứ không chỉ nhìn mã `X7R`! Một tụ `10 µF / 10V X7R` vỏ bé `0402` đặt ở đường `5V` thường tụt mất ~75% (chỉ còn `2.5 µF`), trong khi cùng `10 µF / 25V X7R` vỏ `0805` hoặc `1206` còn giữ được `~6.5–8 µF`. Ngoài ra, tụ Class II còn bị **lão hóa (Aging ~2.5%/decade)** và **hiệu ứng áp điện ngược** (rung cơ học khi có ripple AC gây tiếng rít *singing capacitors*, hoặc biến rung động board thành nhiễu điện áp trên mạch Audio/ADC!). Với tụ **Tantalum**, bắt buộc **Derating điện áp ≥ 50%** (dùng tụ `16V` cho đường `5V`, tụ `25V` cho đường `12V`) để tránh nổ bốc khói; với tụ **Nhôm điện phân (Electrolytic)**, tuân theo định luật **Arrhenius**: mỗi khi nhiệt độ hoạt động tăng `10°C`, tuổi thọ tụ giảm đi một nửa!'
        ]
      },
      {
        title: 'Chương 2: Cuộn cảm Công suất (`I_sat` vs `I_rms`), Bẫy Ferrite Bead & Điện trở Thực tế',
        body: [
          'Khi chọn cuộn cảm cho mạch nguồn Buck/Boost, Datasheet luôn ghi 2 thông số dòng khác hẳn nhau: **(1) `I_rms` (Heat Rating Current)** là dòng liên tục làm cuộn cảm nóng lên `ΔT = 40°C` do tổn hao điện trở dây đồng `P = I² · R_DCR`; **(2) `I_sat` (Saturation Current)** là dòng đỉnh khiến mật độ từ thông chạm ngưỡng bão hòa lõi ferit làm **độ tự cảm `L` tụt mất 20%–30%**. Nếu dòng đỉnh `I_peak = I_load + ΔI_L/2` vượt quá `I_sat`, độ tự cảm `L` sụp đổ về gần 0 trong tích tắc, dòng tăng dựng đứng `dI/dt = V/L` làm cháy MOSFET/IC nguồn! Luôn chọn **`I_sat ≥ 1.3 × I_peak`** (hoặc lớn hơn ngưỡng Current Limit của IC Buck) và ưu tiên cuộn cảm **bọc từ kín (Shielded / Molded Powder Core)** để không phát xạ từ trường sang mạch xung quanh.',
          '**Cái bẫy kinh điển của Ferrite Bead (Hạt ferit lọc nhiễu):** Rất nhiều người gắn Ferrite Bead ghi `600 Ω @ 100 MHz` vào đường nguồn `3.3V / 500 mA` mà không mở đồ thị *Impedance vs DC Bias Current* trong Datasheet. Hạt ferit kích thước nhỏ (`0402/0603`) sẽ bị **bão hòa lõi từ ngay ở dòng DC 200–300 mA**, khiến trở kháng lọc ở `100 MHz` tụt từ `600 Ω` xuống còn `< 50 Ω`! Nguy hiểm hơn: ở tần số thấp vài MHz, Ferrite Bead vẫn có tính cảm kháng `L`, khi ghép với tụ gốm Low-ESR phía sau nó tạo thành bộ lọc LC hệ số Q cao gây **đỉnh cộng hưởng vọt áp (Ringing) 2×–3×** mỗi khi MCU thay đổi dòng đột ngột! Muốn dùng Ferrite Bead an toàn, chọn dòng định mức `≥ 3 × I_DC` và luôn có tụ giảm chấn (Bulk/ESR damping) phía sau.',
          'Với **điện trở dán (SMD Resistors)**, ngoài trị số và sai số (`1%` cho cầu chia nguồn/ADC, `0.1%` cho mạch đo chính xác), cần để ý 3 thông số hay bị bỏ quên: **(1) Điện áp làm việc tối đa (Working Voltage)** phụ thuộc size vỏ (`0402 = 50V`, `0603 = 75V`, `0805 = 150V`, `1206 = 200V` — không bao giờ dùng 1 con `0603` kẹp thẳng vào đường `230VAC / 325V peak` mà phải mắc nối tiếp 2–3 con `1206`!); **(2) Hệ số nhiệt độ `TCR`** (Thick-film rẻ tiền có `±100 đến ±200 ppm/°C`, mạch đo chuẩn phải dùng **Thin-film** `±25 ppm/°C` hoặc `±10 ppm/°C`); **(3) Công suất xung (Pulse Rating)** cho điện trở nạp dòng khởi động hoặc bảo vệ ESD/Surge.'
        ]
      },
      {
        title: 'Chương 3: Chọn MOSFET, Diode, Derating Công nghiệp & Quản trị Rủi ro BOM (AVL)',
        body: [
          'Lỗi hay gặp nhất khi chọn **MOSFET** là đọc thông số `R_DS(on)` ở `V_GS = 10 V` trong khi mạch điều khiển từ MCU 3.3V chỉ cấp được `V_GS = 3.3 V`! Khi `V_GS` sát ngưỡng `V_GS(th)`, MOSFET chạy ở vùng tuyến tính với `R_DS(on)` cao gấp hàng chục lần và bốc khói ngay lập tức. Hãy luôn tìm dòng **Logic-Level MOSFET** có thông số `R_DS(on)` được **đảm bảo rõ ở `V_GS = 2.5 V` hoặc `4.5 V`**, và nhớ nhân hệ số nhiệt độ (ở `T_J = 125°C`, `R_DS(on)` tăng gấp **1.5×–1.8×** so với `25°C`!). Với mạch đóng cắt PWM nhanh (`> 50 kHz`), còn phải cân bằng giữa `R_DS(on)` (tổn hao dẫn) và tổng điện tích cổng **`Q_g`** (tổn hao đóng cắt `P_sw ≈ 0.5 · V_DS · I_D · (t_r + t_f) · f_sw`).',
          'Với **Diode Schottky** (chỉnh lưu/chống ngược/freewheeling), ưu điểm là điện áp rơi thuận `V_F` thấp (`0.3–0.45 V`) và không có thời gian phục hồi ngược `t_rr`, nhưng **bẫy chết người là dòng rò ngược `I_R` tăng theo hàm mũ theo nhiệt độ** (ở `100°C` có thể rò hàng chục mA gây hiệu ứng *Thermal Runaway* cháy nổ nếu áp ngược sát `V_R`). Luôn chọn `V_R ≥ 1.5–2 × V_in_max`.',
          'Cuối cùng, một **BOM chuẩn sản xuất (Production BOM)** không chỉ đúng điện học mà phải sống sót qua chuỗi cung ứng: luôn kiểm tra **Lifecycle** trên DigiKey/Mouser/LCSC (chỉ chọn `Active / In Production`, tránh `NRND — Not Recommended for New Designs` hoặc `EOL/Obsolete`), ưu tiên **JLCPCB Basic Parts** cho điện trở/tụ phổ thông để tiết kiệm phí thay cuộn (Extended Fee), và chuẩn bị sẵn **Mã thay thế tương đương (2nd Source / AVL)** cho các linh kiện chủ chốt.'
        ]
      }
    ],
    specTable: {
      title: 'Bảng Chuẩn Chọn Linh kiện & Quy tắc Derating Công nghiệp (Murata · Wurth · IPC-9592B)',
      headers: ['Loại linh kiện', 'Thông số sống còn', 'Quy tắc Derating an toàn', 'Ứng dụng bắt buộc / Cần tránh'],
      rows: [
        ['MLCC `C0G / NP0` (Class I)', '`±30 ppm/°C` · **0% DC Bias** · Q rất cao', 'Áp định mức `≥ 1.5× V_op`', 'Bắt buộc cho Thạch anh, lọc Analog chính xác, RF Matching'],
        ['MLCC `X7R / X5R` (Class II)', '`±15%` nhiệt · **Tụt mạnh vì DC Bias**', 'Áp `≥ 2×–3× V_op` · Vỏ `≥ 0603/0805` cho `≥ 10 µF`', 'Decoupling nguồn, tụ Bulk Buck; **CẤM dùng `Y5V/Z5U`**'],
        ['Tụ Tantalum / Nhôm', '`ESR`, `Ripple Current`, định mức `105°C`', 'Tantalum: **`V_rated ≥ 2× V_op`**; Nhôm: `≥ 1.5×`', 'Tantalum dễ cháy nếu không derating 50%; Nhôm tránh đặt sát nguồn nóng'],
        ['Cuộn cảm Buck', '`I_sat` (bão hòa lõi) vs `I_rms` (nhiệt)', '`I_sat ≥ 1.3 × I_peak` · Lõi Shielded', 'Lõi hở (Unshielded) phát từ trường nhiễu mạnh sang dây Analog/RF'],
        ['Điện trở SMD', 'Working Voltage, `TCR`, công suất xung', '`P_op ≤ 0.5 × P_rated`; kiểm tra `V_max` theo vỏ', 'Cầu chia ADC/FB: Thin-film `1% / 0.1%`, `≤ 50 ppm/°C`'],
        ['MOSFET', '`R_DS(on)` tại đúng `V_GS` thực tế, `Q_g`, `SOA`', '`V_DS ≥ 1.5–2× V_max`; tính `R_DS(on)` ở `125°C`', 'MCU 3.3V chỉ dùng Logic-Level MOSFET đặc tả ở `V_GS = 2.5V / 3.3V`']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Suy giảm DC Bias MLCC & Nhiệt độ Mối nối `T_J` của MOSFET 5A',
      steps: [
        'Bài toán 1 (DC Bias): Mạch Buck `5V` cần tối thiểu `15 µF` tụ đầu ra để giữ ripple và ổn định vòng hồi tiếp. Nếu chọn 2 tụ `10 µF / 6.3V X5R` vỏ `0402` → tra *Murata SimSurfing* tại `5V DC`, mỗi tụ tụt `-75%` chỉ còn `2.5 µF` → tổng 2 tụ chỉ đạt **`5 µF`** (THIẾU 3 LẦN → mạch dao động!). Thay bằng 2 tụ `10 µF / 25V X7R` vỏ `1206` (ở 5V chỉ tụt ~15%, còn `8.5 µF`/tụ) → tổng **`17 µF`** đạt chuẩn!',
        'Bài toán 2 (MOSFET): Chọn MOSFET đóng tải DC `5 A` ở môi trường `T_A = 50°C`, Datasheet ghi `R_DS(on) = 20 mΩ` tại `25°C` (`V_GS = 4.5 V`), gói SO-8 có `θ_JA = 62 °C/W`.',
        'Tính hệ số tăng điện trở theo nhiệt độ (ở `100°C`, hệ số `≈ 1.45`): `R_DS(on)_hot = 20 mΩ × 1.45 = 29 mΩ`.',
        'Công suất tiêu tán: `P_D = I² × R_DS(on)_hot = 5² × 0.029 = 0.725 W`. Nhiệt độ mối nối: `T_J = T_A + P_D × θ_JA = 50 + 0.725 × 62 = 95.0 °C` (an toàn dưới mức Derating công nghiệp `125°C` trên giới hạn `150°C`!).'
      ],
      result: 'Luôn kiểm tra đường cong **DC Bias tại đúng áp làm việc** (Murata SimSurfing) và tính **`R_DS(on)` ở trạng thái nóng** để đảm bảo `T_J ≤ 115–125°C`!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Mạch Buck 12V → 5V/2A nóng bỏng cuộn cảm và tự ngắt mỗi khi tải > 1.2A',
      symptom: 'Khi tải `0.5 A` mạch chạy êm `5.01 V`. Khi tăng tải lên `1.3 A`, điện áp sụt xuống `4.2 V`, cuộn cảm kêu rè rè nóng `95°C` và IC Buck liên tục vào chế độ Hiccup bảo vệ quá dòng.',
      rootCause: 'Kỹ sư chọn cuộn cảm `4.7 µH` theo đúng chỉ số `I_rms = 2.5 A` trên tiêu đề bán hàng nhưng không đọc cột `I_sat = 1.4 A` trong Datasheet! Ở tải `1.3 A` cộng nửa biên độ ripple dòng (`ΔI_L/2 ≈ 0.35 A`), dòng đỉnh đạt `1.65 A > I_sat`, lõi ferit bão hòa hoàn toàn biến cuộn cảm thành dây ngắn mạch làm dòng tăng vọt chạm giới hạn bảo vệ IC.',
      fix: 'Thay bằng cuộn cảm lõi bột ép bọc từ (Molded Shielded) `4.7 µH` có `I_sat ≥ 3.5 A` và `I_rms ≥ 2.8 A`, đồng thời nâng tụ đầu ra lên vỏ `0805/1206` điện áp `≥ 16 V`.'
    },
    references: [
      'Murata Manufacturing — SimSurfing MLCC DC Bias, Temperature & SRF Characteristics Technical Guide',
      'Analog Devices — Temperature and Voltage Variation of Ceramic Capacitors (Why X7R/Y5V Need DC Bias Check)',
      'Wurth Elektronik — Trilogy of Magnetics & ABC of Capacitors Application Handbooks',
      'IPC-9592B — Requirements for Power Conversion Devices (Component Derating Guidelines)'
    ]
  };

  TB['pcb-l3'] = {
    readMins: 17,
    chapters: [
      {
        title: 'Chương 1: Toán học Land Pattern Chuẩn IPC-7351B/C — 3 Mật độ A/B/C & Courtyard',
        body: [
          'Rất nhiều kỹ sư mới vẽ Footprint bằng cách lấy đúng kích thước chân linh kiện cộng đại `0.2 mm`. Kết quả khi gửi nhà máy SMT là mối hàn không có gờ thiếc đẹp (*solder fillet*), dễ bong chân khi rung sốc hoặc chập cầu thiếc! Chuẩn quốc tế **IPC-7351B/C** (*Generic Requirements for Surface Mount Design and Land Pattern*) quy định công thức tính kích thước Pad từ **4 yếu tố vật lý**: kích thước cực tiểu/cực đại của linh kiện (`L_min`, `L_max`), dung sai khắc đồng của xưởng PCB (`F`), dung sai đặt máy Pick-and-Place (`P`), và **độ nhô mối hàn mục tiêu** gồm **Toe (`J_T` — phía ngoài)**, **Heel (`J_H` — phía trong)**, và **Side (`J_S` — hai bên)**.',
          'IPC-7351 chia tất cả các Footprint thành **3 cấp mật độ (Density Levels)** để phù hợp từng loại sản phẩm: **Level A (Most — Low Density)** có pad lớn nhất, gờ thiếc dày nhất, lý tưởng cho hàn tay, dễ sửa chữa và thiết bị chịu rung sốc mạnh (công nghiệp/ô tô); **Level B (Nominal — Moderate Density)** là chuẩn cân bằng phổ biến nhất cho sản xuất SMT hàng loạt; **Level C (Least — High Density)** thu gọn pad tối đa cho bo điện thoại/wearable/HDI cực chật. Quy tắc đặt tên chuẩn IPC-7351 cũng mã hóa luôn hình học và cấp mật độ (ví dụ `RESC1608X55N` = Resistor Chip `1.6×0.8 mm` [0603], cao `0.55 mm`, Nominal Level B).',
          'Mọi Footprint đạt chuẩn bắt buộc phải có đầy đủ **5 lớp phụ trợ**: (1) **Courtyard (`F.CrtYd`)** là khung ranh giới cơ khí-điện học bao ngoài cùng (cách pad/thân `0.25 mm` ở Level B, `0.50 mm` ở Level A) — hai Courtyard **không được chồng lấn** để đầu gắp SMT không va đập và máy AOI soi được mối hàn; (2) **Fab Layer (Assembly Outline)** vẽ đúng kích thước thân thật của linh kiện; (3) **Silkscreen** đặt bên ngoài Pad (cách mép đồng tối thiểu `0.15 mm` để không dính mực lên thiếc) kèm **dấu Pin 1 / Cực tính** vẫn nhìn rõ **sau khi đã hàn linh kiện**; (4) **3D STEP Model** khớp chính xác trục tọa độ; (5) **Origin (tâm Footprint)** đặt đúng trọng tâm linh kiện (chuẩn IPC-7351) để file tọa độ Pick-and-Place CPL chính xác!'
        ]
      },
      {
        title: 'Chương 2: NSMD vs SMD, Solder Mask Web & Bề mặt Hoàn thiện ENIG (IPC-4552B) vs HASL',
        body: [
          'Có 2 kiểu định nghĩa Pad đồng so với lớp phủ mực xanh (Solder Mask): **NSMD (Non-Solder Mask Defined)** có lỗ mở mực xanh **lớn hơn** Pad đồng (mỗi bên mở rộng ~`0.05–0.07 mm`), còn **SMD (Solder Mask Defined)** có lỗ mở mực xanh **nhỏ hơn** Pad đồng (mực xanh trùm lên viền đồng). Theo tài liệu **TI `SLUA271`** (*QFN and SON PCB Attachment*), **NSMD được ưu tiên tuyệt đối** cho QFN, QFP và linh kiện chip vì 2 lý do: (1) Dung sai khắc đồng (`±0.025 mm`) chính xác gấp 2–3 lần dung sai căn chỉnh mực xanh (`±0.05–0.075 mm`), và (2) Thiếc nóng chảy ôm trọn cả 3 mặt cạnh đồng giúp tăng độ bền cơ học mối hàn khi giãn nở nhiệt! (SMD chỉ dùng cho một số Pad BGA siêu mịn hoặc chân nguồn đặc biệt cần neo chặt đồng chống bong).',
          'Với IC chân dày bước **0.5 mm pitch** (QFN/LQFP), khoảng cách mép-mép giữa 2 chân cực hẹp. Nếu bạn vẽ Pad rộng `0.32 mm`, khe đồng còn lại chỉ `0.18 mm`; trừ đi 2 bên mở mực xanh `0.05 mm × 2 = 0.10 mm` thì vách ngăn mực xanh (**Solder Mask Web / Bridge**) chỉ còn `0.08 mm` — xưởng thường bị bong mất vách mực xanh gây **chập cầu thiếc (Solder Bridging)** hàng loạt! Chính vì vậy TI `SLUA271` quy định cho pitch `0.5 mm`: **bề rộng Pad tối đa `≤ 0.28 mm`** (thường chọn `0.25–0.28 mm`) để giữ vách mực xanh tối thiểu `≥ 0.08–0.10 mm`.',
          'Một yếu tố bị bỏ qua rất nhiều ở xưởng đặt mạch là **lớp hoàn thiện bề mặt (Surface Finish)**: **HASL (mạ thiếc nóng)** có nhược điểm cố hữu là bề mặt không phẳng — khi nguội tạo hiệu ứng **vồng thiếc (Crowning / Meniscus)** chênh lệch độ cao trên `28 µm` (`TI SSZA002`). Khi đặt chip QFN hoặc BGA `≤ 0.5 mm` lên pad vồng, chip bị nghiêng bập bênh dẫn đến hở chân hoặc chập chân! Do đó, mọi bo có **QFN, BGA ≤ 0.65 mm, 0402/0201 dày đặc hoặc mạch RF** nên chọn **ENIG (`IPC-4552B`: Niken `3–6 µm` + Vàng nhúng `0.04–0.10 µm`)** — bề mặt phẳng tuyệt đối, không bị sốc nhiệt bể thiếc và bảo quản lưu kho lâu dài.'
        ]
      },
      {
        title: 'Chương 3: Kỹ thuật Exposed Thermal Pad QFN/SON, Chia Lưới Paste (IPC-7525) & Chống Bia mộ',
        body: [
          'Lỗi kinh điển nhất khi sản xuất chip **QFN / DFN / PowerPAK** là để lớp **Solder Paste mở 100%** trên bụng tản nhiệt (**Exposed Thermal Pad**). Khi vào lò Reflow `250°C`, lớp kem hàn cực dày dưới bụng chảy ra nâng bổng cả con chip lên như chiếc thuyền (**Floating / Tilting QFN**), kéo đứt hàng loạt chân tín hiệu xung quanh; đồng thời khí bay hơi từ chất trợ hàn (flux) bị kẹt lại tạo bọt rỗng khí lớn (**Voiding > 50%**) làm giảm mạnh khả năng tản nhiệt! Giải pháp chuẩn **TI `SLUA271` & `IPC-7525`**: chia ô mở kem hàn thành **lưới cửa sổ (Windowpane / Grid 2×2 hoặc 3×3)** chỉ phủ **50%–70% diện tích** Thermal Pad, chừa các rãnh thoát khí flux giữa các ô, và giữ khe hở tối thiểu **`≥ 0.20 mm`** giữa Thermal Pad với dãy chân tín hiệu xung quanh.',
          'Để tản nhiệt từ Thermal Pad xuống lớp đồng GND bên dưới (mô phỏng chuẩn **JEDEC JESD51-7 High-K**), cần khoan mảng **Thermal Via** đường kính lỗ `0.30 mm`, bước `1.0–1.2 mm`. Tuy nhiên, nếu để lỗ Via hở bình thường ngay trên Thermal Pad, thiếc nóng chảy sẽ bị lực mao dẫn **hút tụt hết xuống lỗ Via (Solder Wicking)** sang mặt đáy bo, làm thiếu thiếc chân chip! Cách xử lý chuẩn công nghiệp: (1) Phủ mực xanh bít kín lỗ Via từ mặt trên hoặc mặt đáy (**Via Tenting** đường kính mực lớn hơn lỗ `0.1 mm`), hoặc cao cấp nhất là **(2) Via-in-Pad Plated Over (`IPC-4761 Type VII VIPPO`)** — nhồi nhựa epoxy không dẫn điện và mạ phẳng mặt đồng trên đầu Via!',
          'Để chống lỗi **Bia mộ (Tombstoning — điện trở/tụ `0402/0603` dựng đứng lên 1 đầu trong lò Reflow)**, hãy nhớ nguyên lý cân bằng lực căng bề mặt: hai đầu Pad phải **đối xứng nhiệt tuyệt đối**! Nếu đầu 1 nối dây mảnh `0.15 mm` còn đầu 2 đổ thẳng vào mặt phẳng GND khổng lồ (không có *Thermal Relief*), đầu 1 sẽ chảy thiếc trước 2 giây, lực căng bề mặt kéo dựng đứng con linh kiện trước khi đầu 2 kịp nóng chảy! Đồng thời, khi thiết kế Stencil (`IPC-7525`), lỗ cắt laser phải thỏa mãn **Area Ratio** `AR = (L × W) / (2 × (L + W) × T_stencil) ≥ 0.66` và **Aspect Ratio** `W / T_stencil ≥ 1.5` để kem hàn thoát sạch khỏi lưới thép không bị dính bết.'
        ]
      }
    ],
    specTable: {
      title: 'Thông số Chuẩn Footprint IPC-7351, QFN (TI SLUA271) & Stencil (IPC-7525)',
      headers: ['Thông số', 'Giá trị tiêu chuẩn công nghiệp', 'Chuẩn tham chiếu', 'Hậu quả nếu vi phạm'],
      rows: [
        ['Pad QFN 0.5mm pitch', 'Rộng `≤ 0.28 mm` (tối ưu `0.25–0.28 mm`), nhô ngoài Toe `0.35–0.40 mm`', 'TI `SLUA271` §3.3', 'Mất vách mực xanh (Solder Mask Web) → chập cầu thiếc'],
        ['Thermal Pad Paste', 'Chia lưới Windowpane phủ **50%–70%** diện tích; cách chân ngoài `≥ 0.20 mm`', 'TI `SLUA271` §3.4 · `SZZA059`', 'Nổi chip (Floating QFN), hở chân viền, rỗng khí X-ray > 50%'],
        ['Thermal Via Array', 'Lỗ `0.30 mm`, bước `1.0–1.2 mm`; Tenting / `IPC-4761 Type VII VIPPO`', 'TI `SLUA271` · JEDEC `JESD51-7`', 'Hút thiếc qua lỗ (Solder Wicking) làm rỗng mối hàn bụng chip'],
        ['Stencil Area Ratio', '`Area Ratio ≥ 0.66` & `Aspect Ratio ≥ 1.5` (Stencil dày `0.10–0.12 mm`)', 'IPC-7525', 'Kem hàn kẹt lại trên lưới thép, thiếu thiếc gây hở chân 0402/QFN'],
        ['Surface Finish', '**ENIG (`IPC-4552B`)**: Ni `3–6 µm`, Au `0.04–0.10 µm` cho QFN/BGA `≤ 0.5mm`', 'IPC-4552B · TI `SSZA002`', 'HASL bị vồng `> 28 µm` làm nghiêng chip BGA/QFN, giảm năng suất SMT']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Stencil Area Ratio (IPC-7525) & Lưới Paste Windowpane cho QFN-32',
      steps: [
        'Bài toán 1 (Kiểm tra Stencil cho chân QFN pitch 0.5 mm): Pad chân QFN rộng `W = 0.25 mm`, dài `L = 0.70 mm`. Dùng Stencil chuẩn dày `T = 0.12 mm` (`4.7 mil`).',
        'Tính **Area Ratio**: `AR = (0.25 × 0.70) / (2 × (0.25 + 0.70) × 0.12) = 0.175 / 0.228 = 0.768 ≥ 0.66` → **ĐẠT!** (Nếu dùng Stencil quá dày `0.15 mm` thì `AR = 0.614 < 0.66` → kem hàn sẽ tắc dính trong lỗ!). Tính **Aspect Ratio**: `W / T = 0.25 / 0.12 = 2.08 ≥ 1.5` → **ĐẠT!**',
        'Bài toán 2 (Chia Paste Thermal Pad): Exposed Pad kích thước `4.0 × 4.0 mm` (diện tích `16.0 mm²`). Mục tiêu phủ **60% kem hàn** → tổng diện tích kem cần đạt `16.0 × 0.60 = 9.6 mm²`.',
        'Chia thành **4 ô lưới 2×2** đều nhau (chừa rãnh giữa thoát khí rộng `0.5 mm` và lùi mép ngoài `0.2 mm`): mỗi ô vuông có cạnh `√(9.6 / 4) = √2.4 ≈ 1.55 mm` → vẽ 4 ô Paste `1.55 × 1.55 mm` (tổng `9.61 mm² = 60.1%`)!'
      ],
      result: 'Stencil dày `0.12 mm` đạt Area Ratio `0.768` (thoát kem mượt) và lưới Windowpane 2×2 ô `1.55 × 1.55 mm` giữ độ phủ đúng `60.1%` giúp chip QFN tự căn phẳng tuyệt đối khi qua lò Reflow!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Lô 50 bo QFN-48 bị hở 1–2 chân ngẫu nhiên dù mắt thường nhìn rất đẹp',
      symptom: '30% bo thành phẩm bị lỗi mất SPI hoặc mất 1 chân GPIO; dùng nhíp ấn nhẹ lên lưng chip QFN thì mạch lại chạy bình thường, buông tay ra lại mất kết nối.',
      rootCause: 'Soi X-ray và kiểm tra file Gerber lớp `F.Paste` phát hiện 2 lỗi chí mạng: (1) Ô mở kem hàn Thermal Pad để nguyên `100%` (`4.8 × 4.8 mm`) làm chip nổi bổng lên lớp thiếc dày ở giữa, và (2) Đặt mạch chọn bề mặt **Lead-Free HASL** giá rẻ tạo đỉnh vồng thiếc giữa Thermal Pad khiến góc chip bị bập bênh.',
      fix: 'Sửa Footprint theo TI `SLUA271`: giảm Paste Thermal Pad xuống lưới 2×2 phủ `58%` diện tích, đổi bề mặt hoàn thiện sang **ENIG (`IPC-4552B`)**, và kiểm tra 100% Courtyard + 3D model trước khi xuất lại Gerber.'
    },
    references: [
      'IPC-7351B/C — Generic Requirements for Surface Mount Design and Land Pattern Standard',
      'Texas Instruments SLUA271 — QFN and SON PCB Attachment Application Report',
      'IPC-7525 — Stencil Design Guidelines (Area Ratio ≥ 0.66 & Aspect Ratio ≥ 1.5)',
      'IPC-4552B (ENIG) & IPC-A-610 (Acceptability of Electronic Assemblies)'
    ]
  };

  TB['pcb-l4'] = {
    readMins: 16,
    chapters: [
      {
        title: 'Chương 1: Tư duy Floorplanning — 70% Thành công của PCB Quyết định Trước Khi Kéo 1 Đường Dây',
        body: [
          'Kinh nghiệm đúc kết từ các bậc thầy phần cứng (Henry Ott, Rick Hartley, Robert Feranec): **nếu bạn đặt linh kiện tốt, mạch tự nó sẽ dễ đi dây, ngắn gọn và sạch nhiễu; còn nếu đặt linh kiện cẩu thả, dù bạn có bỏ thêm 1 tuần kéo dây lắt léo cũng không bao giờ cứu được EMC!** Quy trình Floorplanning chuyên nghiệp luôn đi theo **4 vòng khóa thứ tự nghiêm ngặt**:',
          '**Vòng 1 — Khóa Cơ khí & Giao diện Ngoại vi:** Đặt kích thước bo, lỗ bắt vít (Mounting Holes), Connector (USB, DC Jack, Terminal Block, Ăng-ten), LED hiển thị, nút bấm đúng tọa độ cơ khí của vỏ hộp trước tiên và **Lock** chúng lại. Giữ khoảng cách an toàn linh kiện với mép bo (`≥ 2.5–3.0 mm` nếu có V-Cut panelize) và giữ vùng trống đầu ốc vít (`≥ 1.5 mm` quanh đầu vít/long-đen).',
          '**Vòng 2 — Phân vùng Chức năng & Tách Nhiễu (Functional Partitioning — Henry Ott Ch. 17):** Vẽ sơ đồ phân khu trên mặt bo thành các "lãnh thổ" riêng biệt: **(a) Khu Nguồn xung (Buck/Boost/Relay)** đặt sát cổng nguồn vào; **(b) Khu Digital & MCU** đặt trung tâm; **(c) Khu Analog/Cảm biến nhạy** đẩy về góc yên tĩnh nhất, xa tối đa cuộn cảm Buck & đường xung tốc độ cao; **(d) Khu RF/Ăng-ten** đặt sát mép/góc bo có vùng Keepout thoáng; **(e) Linh kiện bảo vệ ESD (TVS/CMC)** đứng ngay "cổng biên giới" sát chân Connector. Nhờ phân vùng này, dòng hồi lưu của từng khối khép kín ngay trong lãnh thổ của nó mà không bao giờ chảy cắt ngang qua khối nhạy cảm!',
          '**Vòng 3 — Phân vùng Nhiệt (Thermal Zoning) & Vòng 4 — Tối ưu Ratsnest:** Đặt các nguồn sinh nhiệt (LDO, MOSFET, IC Buck, điện trở công suất) ở phía trên (theo chiều đối lưu khí nóng bốc lên) hoặc gần mép thông gió, **tách xa cảm biến nhiệt độ, thạch anh (tránh trôi ppm!), điện áp chuẩn `VREF` và tụ nhôm điện phân** (giảm tuổi thọ 50% mỗi `+10°C`!). Cuối cùng xoay từng IC và khối linh kiện theo hướng ngắn nhất của các sợi chỉ dẫn (*Ratsnest*) để giảm tối đa số điểm chéo dây và số lượng Via chuyển lớp.'
        ]
      },
      {
        title: 'Chương 2: Khoa học Đặt Tụ Decoupling — Điện cảm Vòng gắn (`L_mount`) & Bẫy Anti-Resonance',
        body: [
          'Khi hàng trăm cổng logic bên trong MCU/FPGA chuyển mạch đồng thời trong thời gian sườn xung `t_r = 1 ns`, chúng hút một xung dòng cực gắt (`dI/dt` hàng trăm A/µs). Vì đường dây từ bộ nguồn chính đến IC có điện cảm hàng chục nH, nguồn chính không thể phản ứng kịp trong `1 ns` — lúc đó **chính các tụ Decoupling đặt sát chân IC đóng vai trò kho điện tích cục bộ** cấp dòng tức thời! Theo **Analog Devices `MT-101`** và **Eric Bogatin**, yếu tố quyết định hiệu quả của tụ decoupling cao tần **KHÔNG phải là trị số `100 nF` hay `10 nF`, mà là tổng điện cảm vòng gắn (Mounting Loop Inductance `L_mount`)** gồm: `ESL thân tụ + dây dẫn đến Pad + Via đi xuống mặt phẳng GND/PWR + đoạn mặt phẳng hồi về chân VSS IC`.',
          'So sánh định lượng thực tế (Eric Bogatin): Một tụ `0402` gắn qua **2 Via đôi đặt sát 2 bên hông Pad** xuống cặp plane `L2/L3` có `L_mount ≈ 0.7–1.0 nH`. Nếu bạn kéo 1 sợi dây mảnh dài `4 mm` rồi mới cắm 1 Via xa xa, `L_mount` vọt lên **`~3.5–5.0 nH`** — tức là **điện cảm tăng gấp 5 lần, làm tụ mất sạch tác dụng ở dải > 50 MHz!** Ngoài ra, hãy tuân thủ quy tắc **"Nguồn vào Tụ trước, rồi mới vào chân IC"** (không rẽ nhánh chữ T trước tụ!) và đặt tụ trên **cùng mặt PCB với IC** (hoặc ngay dưới bụng IC ở mặt Bottom nếu có mặt phẳng GND ở L2/L3 sát bên để vòng dòng nhỏ nhất).',
          '**Cảnh báo bẫy Anti-Resonance (Cộng hưởng song song):** Quan niệm cũ hay khuyên ghép 3 trị số `10 µF + 100 nF + 1 nF` song song ở mỗi chân nguồn. Thực tế mô phỏng PDN (Eric Bogatin) chứng minh: khi ghép song song 2 tụ MLCC Low-ESR khác trị số cách xa nhau (ví dụ `100 nF` đang mang tính cảm kháng ở `50 MHz` gặp `1 nF` đang mang tính dung kháng ở `50 MHz`), chúng tạo thành một **mạch cộng hưởng song song LC có đỉnh trở kháng vọt lên rất cao** đúng giữa 2 tần số SRF! Giải pháp hiện đại sạch nhất: dùng **nhiều tụ cùng giá trị (ví dụ cùng `100 nF 0402`)** đặt ở mọi cặp chân `VDD–VSS` để chia nhỏ `L_mount` đi `N` lần, kết hợp 1–2 tụ Bulk `4.7–10 µF` có ESR cao hơn nhẹ để dập cộng hưởng.'
        ]
      },
      {
        title: 'Chương 3: Bố trí Mạch Dao động Thạch anh Chuẩn ST `AN2867` (Pierce Oscillator)',
        body: [
          'Mạch dao động thạch anh (HSE `8–25 MHz` và đặc biệt là thạch anh đồng hồ thời gian thực LSE `32.768 kHz` dòng chỉ vài µA!) là khu vực dễ bị nhiễu và dễ "chết dao động" nhất trên bo MCU. Theo tài liệu kinh điển **STMicroelectronics `AN2867`**, tổng điện dung tải mà thạch anh nhìn thấy là: **`C_L = (C₁ × C₂) / (C₁ + C₂) + C_stray`**, trong đó `C_stray` là điện dung ký sinh của chân MCU + đường dây PCB (`~2–5 pF`). Nếu kéo dây thạch anh dài loằng ngoằng, `C_stray` tăng vọt làm sai lệch tần số (trôi hàng chục ppm làm rớt UART/USB/BLE!) và làm tăng điện trở tương đương khiến hệ số dự trữ khuếch đại **Gain Margin = `g_m / g_m_crit`** tụt xuống dưới ngưỡng an toàn **`5`** (thạch anh sẽ không tự khởi động được khi trời lạnh hoặc già hóa linh kiện!).',
          'Do đó, `AN2867` đặt ra **5 luật layout bất di bất dịch** cho thạch anh: **(1)** Đặt thạch anh và 2 tụ tải `C0G/NP0` **ngay sát 2 chân `OSC_IN / OSC_OUT` (`< 5–8 mm`)**, hai đường dây ngắn nhất, đối xứng nhất và **KHÔNG dùng Via** chuyển lớp; **(2)** Cấm tuyệt đối mọi dây số tốc độ cao (SPI, PWM, nguồn Buck) đi gần hoặc chạy ngầm ngay bên dưới bụng thạch anh; **(3)** Vẽ **vòng chắn đất (Guard Ring)** bao quanh thạch anh + 2 tụ tải ở cùng lớp, nối chân GND của 2 tụ + vỏ kim loại thạch anh về **1 đảo GND cục bộ**, rồi nối đảo GND này bằng đường ngắn nhất về đúng chân **`VSS` gần cặp chân OSC nhất** của MCU (không để dòng xung động cơ/Buck chạy qua mặt đất dưới thạch anh!); **(4)** Tránh đặt tụ tải `C1, C2` dùng gốm `X7R/Y5V` (phải dùng **`C0G/NP0 ±5%`**); **(5)** Đánh dấu rõ trên PCB nếu cần lắp điện trở nối tiếp hạn biên độ `R_ext` trên `OSC_OUT` để không quá công suất ổ đĩa (*Drive Level*) làm vỡ tinh thể thạch anh.'
        ]
      }
    ],
    specTable: {
      title: 'So sánh Điện cảm Vòng gắn Tụ Decoupling & Luật Bố trí Thạch anh (Bogatin · ADI MT-101 · ST AN2867)',
      headers: ['Kỹ thuật bố trí', 'Thông số ký sinh điển hình', 'Mức độ khuyên dùng', 'Lý do vật lý'],
      rows: [
        ['Tụ 0402 + Via đôi đặt sát hông Pad (Side-by-Side)', '`L_mount ≈ 0.7–1.0 nH`', '★★★ Tốt nhất (Chuẩn High-Speed)', 'Diện tích vòng dòng nhỏ nhất + 2 Via song song giảm 1/2 độ tự cảm'],
        ['Tụ 0603 + 1 Via sát đầu Pad (`< 0.5 mm`)', '`L_mount ≈ 1.2–1.8 nH`', '★★ Tốt (Chuẩn MCU/IoT)', 'Gọn gàng, dễ sản xuất không cần VIPPO, đủ tốt đến ~100 MHz'],
        ['Tụ đặt cách Pad `5 mm`, dây mảnh nối 1 Via xa', '`L_mount ≈ 4.5–7.0 nH`', '✗ CẤM dùng cho MCU/FPGA', 'Độ tự cảm tăng 5–7× → mất sạch khả năng lọc xung cạnh `1 ns`'],
        ['Thạch anh HSE/LSE (`ST AN2867`)', 'Dây `< 8 mm`, 0 Via, tụ `C0G`, Guard Ring + VSS gần nhất', '★★★ Bắt buộc 100%', 'Giữ `C_stray ≤ 5 pF`, `Gain Margin ≥ 5`, chống nhiễu ghép vào `OSC_IN`']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Tụ tải Thạch anh `ST AN2867` & Sụt áp do Đặt Tụ Bypass Sai vị trí',
      steps: [
        'Bài toán 1 (Thạch anh `ST AN2867`): Chọn thạch anh HSE `8 MHz` có điện dung tải định mức `C_L = 12 pF`. Ước lượng điện dung ký sinh chân STM32 + đường dây ngắn gọn trên PCB: `C_stray = 4 pF`.',
        'Áp dụng công thức `C₁ = C₂ = 2 × (C_L − C_stray) = 2 × (12 − 4) = 16 pF` → Chọn 2 tụ **`15 pF` hoặc `18 pF` chuẩn `C0G/NP0 ±5%`** đặt sát chân thạch anh!',
        'Bài toán 2 (Tác hại đặt tụ Bypass sai): Một cổng I/O tốc độ cao của MCU chuyển mạch hút dòng `ΔI = 0.2 A` trong thời gian sườn xung `t_r = 1 ns` (`dI/dt = 2×10⁸ A/s`).',
        'Nếu đặt tụ chuẩn (`L_mount = 1.0 nH`): sụt áp cục bộ `ΔV = L × (dI/dt) = 1 nH × 0.2 A/ns = 0.20 V` (an toàn). Nếu kéo dây tụ dài `10 mm` (`L_mount = 6.5 nH`): `ΔV = 6.5 × 0.2 = 1.30 V` → Đường `3.3V` tụt xuống `2.0V`, kích hoạt **Brown-Out Reset (BOR)** sập MCU ngay lập tức!'
      ],
      result: 'Chỉ chênh lệch `5.5 nH` do kéo dây tụ Bypass dài `10 mm` đã làm tăng sụt áp tức thời từ `0.2 V` lên `1.3 V` gây reset ngẫu nhiên — đó là lý do Floorplanning & đặt tụ sát chân là luật sắt!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Đồng hồ RTC 32.768 kHz chạy nhanh 4 phút/ngày và đôi khi dừng hẳn khi bật PWM',
      symptom: 'Thạch anh LSE `32.768 kHz` lúc khởi động được lúc treo ở vòng lặp chờ `LSERDY`; khi động cơ PWM gần đó chạy thì thời gian bị nhảy vọt bất thường.',
      rootCause: 'Kiểm tra layout thấy dây PWM `24V` đi ngay lớp Bottom bên dưới cặp chân `OSC32_IN / OSC32_OUT` (vốn có trở kháng cực cao hàng MΩ, dòng dao động chỉ `~1 µA`!) nên điện trường ký sinh ghép thẳng xung PWM vào chân thạch anh; đồng thời dùng tụ tải `22 pF` quá lớn cho thạch anh `C_L = 6 pF` làm tụt Gain Margin xuống `< 2`.',
      fix: 'Chuyển thạch anh LSE sát chân MCU (`< 4 mm`), vẽ Guard Ring nối đất cục bộ tách biệt, đẩy toàn bộ dây PWM ra xa `> 15 mm` và tính lại đúng tụ tải `C₁ = C₂ = 2 × (6 − 3) = 6.8 pF C0G/NP0` theo **ST AN2867**.'
    },
    references: [
      'STMicroelectronics AN2867 — Guidelines for Oscillator Design on STM8 and STM32 MCUs/MPUs',
      'Analog Devices MT-101 — Decoupling Techniques (Loop Inductance & Placement)',
      'Henry W. Ott — Electromagnetic Compatibility Engineering (Wiley, Ch. 11 PDN & Ch. 17 Partitioning)',
      'Eric Bogatin — Signal and Power Integrity — Simplified (Decoupling Mounting Inductance & Anti-Resonance)'
    ]
  };

  TB['pcb-l5'] = {
    readMins: 19,
    chapters: [
      {
        title: 'Chương 1: Sự thật về Độ rộng Dây Đồng — IPC-2221 (Cũ) vs IPC-2152 (Hiện đại) & Sụt áp IR Drop',
        body: [
          'Hầu hết công cụ tính độ rộng dây trên mạng vẫn dùng công thức thực nghiệm từ **IPC-2221** (thực chất sao chép từ biểu đồ MIL-STD-275 năm **1954**!): `I = k · (ΔT)^0.44 · A^0.725` với `k = 0.048` cho lớp ngoài và `k = 0.024` cho lớp trong. Điểm yếu cực lớn của `IPC-2221` là nó **bỏ qua hoàn toàn sự tồn tại của mặt phẳng đồng (GND/PWR Plane), độ dày bo mạch và vật liệu nền**, dẫn đến đánh giá sai gấp đôi khả năng chịu dòng ở lớp trong!',
          'Chuẩn hiện đại thay thế là **`IPC-2152`** (*Standard for Determining Current-Carrying Capacity in Printed Board Design*, 2009) được xây dựng từ hàng nghìn phép đo thực nghiệm trên bo FR-4 hiện đại. Phát hiện đột phá của `IPC-2152`: **(1) Một mặt phẳng đồng nằm cách dây tín hiệu/nguồn `< 0.5 mm`** đóng vai trò tấm tản nhiệt cực hiệu quả, giúp **tăng khả năng chịu dòng thêm ~40%–100%** so với dây đứng cô lập trong không khí; **(2) Dây lớp trong (Internal) trên bo có Plane thực tế chỉ chịu dòng kém lớp ngoài khoảng 20%–35%** chứ không phải mất 50% như IPC-2221 cũ! Tuy vậy, dùng `IPC-2221` khi thiết kế vẫn cho biên độ an toàn nhiệt rất rộng (bảo thủ), còn khi bo chật hẹp cần tối ưu bề rộng thực tế thì áp dụng `IPC-2152`.',
          'Đừng chỉ nhìn nhiệt độ `ΔT` — ở mạch nhúng áp thấp (`1.8V`, `3.3V`, `5V`), giới hạn thực sự thường là **Sụt áp trên đường dây (IR Drop)**! Điện trở dây đồng tính theo công thức: `R = ρ_Cu · (L / (W · t)) · [1 + 0.00393 × (T − 25°C)]` với `ρ_Cu(25°C) ≈ 1.72 × 10⁻⁸ Ω·m` và đồng `1 oz` dày `t ≈ 35 µm` (tương đương **điện trở vuông `R_sq ≈ 0.49 mΩ/sq`**). Một dây `3.3V` rộng `0.5 mm` dài `100 mm` có `200` ô vuông → `R ≈ 100 mΩ`; nếu gánh dòng `2 A` sẽ sụt mất **`200 mV` (6% điện áp!)** trước khi tới chân chip!'
        ]
      },
      {
        title: 'Chương 2: Clearance vs Creepage — IPC-2221B Table 6-1 & Chuẩn An toàn Điện lưới IEC 62368-1',
        body: [
          'Khi thiết kế mạch có điện áp cao (`> 48V DC`, PoE, biến tần, nguồn AC 220V), phải phân biệt rạch ròi 2 khái niệm an toàn sinh tử: **(1) Clearance (Khoảng hở không khí)** là đường chim bay ngắn nhất xuyên qua không khí giữa 2 vật dẫn nhằm ngăn phóng điện đánh thủng không khí (hồ quang khi có xung sét/quá áp thoáng qua); **(2) Creepage (Đường rò bề mặt)** là quãng đường ngắn nhất **bò dọc theo bề mặt vật liệu cách điện FR-4** giữa 2 vật dẫn nhằm ngăn hiện tượng **carbon hóa bề mặt (Tracking)** theo thời gian dưới tác động của độ ẩm và bụi bẩn.',
          'Bảng **IPC-2221B Table 6-1** chia khoảng cách tối thiểu theo dải điện áp đỉnh (DC hoặc AC Peak — nhớ rằng **230 VAC có đỉnh là `230 × √2 ≈ 325 V_peak`!**) và theo vị trí: **Cột B1** (lớp trong được bọc kín trong nhựa FR-4 — nhỏ nhất), **Cột B2** (lớp ngoài trần, độ cao `≤ 3050 m`), và **Cột B4** (lớp ngoài có lớp phủ polymer bảo vệ chuẩn hóa). Trên `500 V`, cộng thêm mức tăng theo từng Volt (`+0.005 mm/V` cho B2).',
          '**Cảnh báo sống còn từ TI `SLUP419` & Chứng nhận an toàn:** **`IPC-2221B` chỉ là hướng dẫn thiết kế điện học, KHÔNG phải chứng nhận an toàn người dùng!** Với sản phẩm cắm điện lưới 220VAC, phòng thí nghiệm kiểm định sẽ áp dụng **`IEC 62368-1` / `IEC 60664-1`** phụ thuộc vào **Mức độ ô nhiễm môi trường (Pollution Degree 2: trong nhà; PD3: nhà xưởng bụi ẩm)**, **Chỉ số chống rò CTI của vật liệu** (FR-4 phổ thông thuộc Group IIIa/IIIb `CTI 175–400V`) và cấp cách ly (**Basic** vs **Reinforced/Double Insulation — thường yêu cầu Creepage ≥ 6.4 mm** giữa Sơ cấp 220VAC và Thứ cấp 5V người chạm vào!). **TUYỆT ĐỐI không tin vào lớp phủ Solder Mask làm lớp cách điện an toàn** vì nó có thể trầy xước hoặc bị lỗ kim; khi không gian hẹp dưới Optocoupler/Relay, hãy **khoét rãnh cắt khí (Routing Slot rộng ≥ 1.5–2.0 mm)** xuyên thủng bo mạch để ép đường Creepage phải đi vòng qua rãnh, kéo dài khoảng cách an toàn lên gấp đôi!'
        ]
      },
      {
        title: 'Chương 3: Kỹ thuật Via, Annular Ring (IPC-6012 Class 2 vs Class 3) & Thermal Relief',
        body: [
          'Mỗi lỗ **Via** chuyển lớp là một chi tiết cơ-điện phức tạp chịu giới hạn khắc nghiệt của xưởng gia công PCB. Theo chuẩn **`IPC-6012`** (*Qualification and Performance Specification for Rigid Printed Boards*): **(1) Độ dày mạ đồng thành lỗ (PTH Wall Plating)** tối thiểu trung bình là **`20 µm`** cho **Class 2** (sản phẩm thương mại/công nghiệp tiêu chuẩn) và **`25 µm`** (`1 mil`) cho **Class 3** (y tế, hàng không, ô tô khắc nghiệt); **(2) Vành đồng Annular Ring** `= (Pad_OD − Hole_Drill) / 2` — Class 2 cho phép mũi khoan lệch nhẹ chạm mép tối đa `90° breakout` (nếu có *teardrop*), trong khi **Class 3 CẤM tuyệt đối breakout** và đòi hỏi Annular Ring thành phẩm tối thiểu `25 µm` ở lớp trong / `50 µm` ở lớp ngoài! Do mũi khoan có sai số vị trí `±0.05–0.075 mm`, thiết kế an toàn cho xưởng phổ thông là **Via lỗ `0.30 mm` / đường kính ngoài `0.60 mm`** (Annular Ring thiết kế `0.15 mm` = `6 mil`) hoặc tối thiểu `0.20 / 0.45 mm` cho bo mật độ cao.',
          'Hai quy tắc bổ trợ cực kỳ thực chiến: **(1) Tỷ lệ Aspect Ratio** `= Độ dày PCB / Đường kính khoan Via`. Với bo dày `1.6 mm`, lỗ khoan `0.20 mm` có Aspect Ratio `8:1` (giới hạn dễ mạ đồng đều trong dung dịch hóa chất); nếu khoan `0.15 mm` (`10.7:1`), đồng mạ giữa lòng lỗ sẽ mỏng dần dễ đứt gãy khi giãn nở nhiệt! **(2) Khi nào dùng Thermal Relief (4 nan hoa) vs Solid Direct Connect:** Với **chân hàn linh kiện cắm (THT) hoặc Pad SMD nối vào mặt GND/PWR lớn**, BẮT BUỘC dùng **Thermal Relief** để mỏ hàn/lò Reflow không bị mặt đồng hút sạch nhiệt gây mối hàn nguội (*Cold Solder Joint*) hoặc bia mộ; ngược lại, với **Via nối nguồn, Via khâu GND (Stitching Via) và Thermal Via tản nhiệt**, PHẢI chọn **Direct Connect (Solid)** để giảm tối đa điện trở, điện cảm và trở nhiệt!'
        ]
      }
    ],
    specTable: {
      title: 'Bảng Tra cứu Khoảng cách IPC-2221B Table 6-1, An toàn IEC 62368-1 & IPC-6012',
      headers: ['Điện áp đỉnh (DC / AC Peak)', 'B1 Lớp trong (mm)', 'B2 Lớp ngoài trần (mm)', 'B4 Phủ Polymer chuẩn (mm)', 'Lưu ý An toàn IEC 62368-1 (PD2)'],
      rows: [
        ['0 – 15 V', '0.05 mm', '0.10 mm', '0.05 mm', 'Dùng DRC xưởng `0.15–0.20 mm` (6–8 mil) cho năng suất cao'],
        ['16 – 30 V', '0.05 mm', '0.10 mm', '0.05 mm', 'Đường `24V` công nghiệp nên giữ `≥ 0.25–0.30 mm`'],
        ['31 – 50 V', '0.10 mm', '0.60 mm', '0.13 mm', 'Hệ thống `48V` (PoE/Xe điện): giữ `≥ 0.60 mm` bề mặt ngoài'],
        ['51 – 100 V', '0.10 mm', '0.60 mm', '0.13 mm', 'Cách ly cơ bản khuyến nghị `≥ 1.0–1.5 mm`'],
        ['101 – 300 V', '0.20 mm', '1.25 mm', '0.40 mm', 'Chú ý: `120VAC peak = 170V`; cần đánh giá Creepage theo CTI'],
        ['301 – 500 V (`230VAC = 325Vp`)', '0.25 mm', '2.50 mm', '0.80 mm', '`230VAC`: Basic `≥ 3.2 mm`, **Reinforced `≥ 6.4 mm`** (+ khoét rãnh Slot!)'],
        ['> 500 V', '+0.00025 mm/V', '+0.005 mm/V', '+0.00305 mm/V', 'Cộng thêm vào mức `500V`; ví dụ `1000V` B2 = `2.5 + 500×0.005 = 5.0 mm`']
      ]
    },
    workedExample: {
      title: 'Ví dụ Tính Dây Nguồn 3.3V / 3A dài 80 mm: Nhiệt độ (IPC-2221 vs IPC-2152) & Sụt áp IR Drop',
      steps: [
        'Yêu cầu: Kéo dây nguồn `3.3V`, dòng `I = 3.0 A`, chiều dài `L = 80 mm` trên lớp Top đồng `1 oz` (`35 µm`), mức tăng nhiệt cho phép `ΔT = 10°C`, và sụt áp cho phép `ΔV ≤ 35 mV` (~1% đường 3.3V).',
        'Kiểm tra theo **IPC-2221 (bảo thủ)**: `W_IPC2221 ≈ 1.43 mm` (`56 mil`). Kiểm tra theo **IPC-2152 (có mặt phẳng GND ở L2 cách `0.2 mm`)**: nhờ plane tản nhiệt, chỉ cần `W_IPC2152 ≈ 0.75–0.95 mm` đã giữ được `ΔT ≤ 10°C`.',
        'NHƯNG kiểm tra **Sụt áp IR Drop ở `50°C`** (`R_sq ≈ 0.54 mΩ/sq`): Nếu chọn theo IPC-2152 (`W = 0.90 mm`), số ô vuông `= 80 / 0.90 = 88.9 sq` → `R = 48 mΩ` → `ΔV = 3 A × 48 mΩ = 144 mV` (VƯỢT 4 LẦN giới hạn `35 mV`!).',
        'Tính lại bề rộng theo tiêu chí sụt áp `≤ 35 mV`: `R_max = 35 mV / 3 A = 11.7 mΩ` → `W_min = (0.54 mΩ × 80 mm) / 11.7 mΩ = 3.7 mm` (hoặc đổ Polygon Pour rộng `4–5 mm` / chuyển sang dùng Power Plane!). Nếu chuyển lớp qua Via `0.3 mm`, cần tối thiểu `3.0 A / 0.5 A = 6 Via` song song.'
      ],
      result: 'Kết luận kinh điển: Dây `0.9 mm` không bị cháy theo IPC-2152 nhưng làm sụt mất `144 mV`! Ở đường nguồn áp thấp `1.8V–3.3V`, **Sụt áp IR Drop luôn khắt khe hơn tiêu chí nhiệt độ** — hãy đổ Polygon rộng `≥ 4 mm` kèm `6 Via` chuyển lớp!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Bo điều khiển 220VAC chạy tốt trong phòng máy lạnh nhưng nổ cháy sau 2 tuần lắp nhà xưởng',
      symptom: 'Vết cháy đen carbon hình tia sét cắt ngang mặt PCB giữa đường dây pha nóng `AC_L` và vùng mạch điều khiển `GND` ngay dưới chân Optocoupler `PC817`.',
      rootCause: 'Kỹ sư chỉ chừa khoảng cách đồng `2.2 mm` giữa Sơ cấp 220VAC và Thứ cấp 5V và tin rằng "đã phủ lớp mực xanh Solder Mask rồi nên an toàn". Trong môi trường nhà xưởng ẩm bụi (Pollution Degree 3), hơi ẩm đọng trên bề mặt FR-4 tạo dòng rò điện hóa làm carbon hóa đường mặt (*Tracking*) dẫn đến phóng điện hồ quang đánh thủng!',
      fix: 'Áp dụng chuẩn **IEC 62368-1**: dùng Optocoupler thân rộng (`Creepage ≥ 7.6 mm`), giữ khoảng trống không đồng tối thiểu `6.4 mm` giữa Sơ cấp – Thứ cấp trên TẤT CẢ các lớp, và **khoét rãnh khí Routing Slot rộng `2.0 mm`** nằm chính giữa dưới bụng Optocoupler.'
    },
    references: [
      'IPC-2152 — Standard for Determining Current-Carrying Capacity in Printed Board Design',
      'IPC-2221B — Generic Standard on Printed Board Design (Table 6-1 Electrical Conductor Spacing)',
      'Texas Instruments SLUP419 — Demystifying Clearance and Creepage Distance for High-Voltage Designs',
      'IEC 62368-1 / IEC 60664-1 (Insulation Coordination) & IPC-6012 (Class 2 vs Class 3 Rigid PCBs)'
    ]
  };

  TB['pcb-l6'] = {
    readMins: 19,
    chapters: [
      {
        title: 'Chương 1: Bản chất Vòng Nóng (Hot Loop) & Cơ chế Ringing trong Buck Converter (TI SNVA021 · SLPA005)',
        body: [
          'Lỗi thiết kế nguồn xung (SMPS) chiếm tới hơn **50% nguyên nhân trượt bài kiểm tra EMI** của sản phẩm điện tử! Để thiết kế mạch Buck chuẩn công nghiệp, bạn phải phân biệt tuyệt đối 2 vòng dòng điện vật lý (theo **TI `SNVA021` / `AN-1149`**): **(1) Vòng đầu ra (Output Loop: `L → C_out → GND → Q_LS`)** mang dòng tam giác **liên tục** qua cuộn cảm (có `dI/dt` vừa phải, ít bức xạ), và **(2) Vòng đầu vào (Input Hot Loop: `C_in → Q_HS → Q_LS → GND C_in`)** mang dòng xung **vuông gián đoạn** nhảy từ `0 A` lên `I_load` chỉ trong **5–15 ns**!',
          'Chính vòng **Hot Loop** này có tốc độ biến thiên dòng `dI/dt` cực lớn. Theo phương trình điện cảm ký sinh `V_overshoot = L_loop × (dI/dt)`, chỉ cần điện cảm vòng Hot Loop dài ra thêm **`10 nH`** (tương đương ~10 mm dây dẫn!) với xung dòng `3 A` chuyển mạch trong `6 ns` (`dI/dt = 0.5 A/ns`), chân `SW` sẽ bị giật một đỉnh áp vọt lên **`+5 V` đến `+15 V`**, đồng thời năng lượng từ trường `0.5 · L_loop · I²` cộng hưởng với tụ ký sinh `C_oss` của MOSFET tạo thành sóng **Ringing tắt dần ở dải `100–300 MHz`** (TI `SLPA005`) — vừa dễ đánh thủng điện áp chịu đựng `V_max` của IC, vừa phát sóng phá nát bài đo bức xạ EMI!',
          'Luật sắt thu gọn Hot Loop xuống mức tối thiểu (`< 5 mm²`): **(a)** Đặt 1 tụ gốm cao tần `100 nF 0402` + tụ `10 µF X7R` **sát khít trực tiếp vào cặp chân `VIN` và `PGND` ngay trên CÙNG MỘT LỚP** (không đi vòng qua Via cho đường nóng chính!); **(b)** Giữ mặt phẳng **L2 Solid GND nguyên vẹn liền mạch ngay sát bên dưới lớp Top** (`H = 0.1–0.2 mm`): dòng điện ảnh (Eddy Image Current) sinh ra trên mặt L2 chạy ngược chiều với dòng Hot Loop sẽ **triệt tiêu hơn 60–70% từ thông rò và giảm mạnh `L_loop`**!'
        ]
      },
      {
        title: 'Chương 2: Quy tắc Switch Node (`SW`), Bootstrap, Feedback Kelvin & Tách Điểm PGND/AGND',
        body: [
          'Nếu Hot Loop là nguồn phát **từ trường (`dI/dt`)** thì nút chuyển mạch **`SW` (nối giữa IC và 1 đầu cuộn cảm)** là nguồn phát **điện trường (`dV/dt`)** mạnh nhất toàn bo mạch! Mỗi chu kỳ `500 kHz–2 MHz`, điện áp trên mảng đồng `SW` nhảy từ `0V` lên `24V` trong `5 ns` (`dV/dt ≈ 5 V/ns`). Nếu người mới vẽ mảng đồng `SW` to rộng để "cho mát", họ vô tình tạo thành bản cực tụ điện khổng lồ ghép dòng nhiễu `I = C_stray × (dV/dt)` sang mọi đường tín hiệu xung quanh và xuống lớp GND! Vì vậy luật vàng của **TI `SNVA021`**: **vùng đồng `SW` phải NGẮN NHẤT và GỌN NHẤT có thể đủ tải dòng** (đặt cuộn cảm sát ngay chân `SW` của IC!), không đi bất kỳ đường dây tín hiệu nào bên cạnh hay ngay dưới nút `SW`, và ưu tiên dùng cuộn cảm bọc từ kín (Shielded).',
          'Đường **Feedback (`FB`)** đi vào bộ khuếch đại sai số bên trong IC có trở kháng đầu vào rất cao (vài chục đến hàng trăm kΩ) nên cực kỳ nhạy với nhiễu điện trường từ nút `SW` và từ trường của cuộn cảm. Nguyên tắc bắt buộc: **(1)** Đặt 2 điện trở cầu chia áp `R_top`, `R_bot` **sát ngay chân `FB` của IC (`< 3 mm`)** để đoạn dây High-Z ngắn nhất có thể; **(2)** Kéo đường lấy mẫu áp đầu ra (**Kelvin Voltage Sense**) từ **phía sau tụ `C_out` cuối cùng** (nơi điện áp đã phẳng nhất), đi vòng ra xa cuộn cảm và xa nút `SW` (có thể chui qua lớp L3/L4 có lớp L2 GND che chắn ở giữa) về nối vào đầu trên của `R_top`.',
          'Về **nối đất nguồn (`PGND` vs `AGND`)**: Dòng xung công suất lớn chạy giữa `C_in`, `Q_LS` và `C_out` tạo ra sụt áp vài chục mV trên vùng đồng `PGND`. Nếu bạn nối chân đất của cầu chia `FB`, tụ bù `COMP`, tụ `SS` (Soft-Start) trực tiếp vào đường dòng xung `PGND`, điện áp đầu ra sẽ bị nhiễu và dao động! Hãy gom tất cả chân đất tín hiệu nhỏ (`AGND`, `R_bot`, `C_SS`, `C_COMP`) thành một đảo `AGND` sạch rồi **nối về `PGND` / mặt Solid GND tại ĐÚNG 1 ĐIỂM DUY NHẤT (Star/Single-Point Tie) ngay sát chân GND / Thermal Pad của IC Buck**.'
        ]
      },
      {
        title: 'Chương 3: Thiết kế LDO Chuẩn Nhiệt/PSRR & Chuỗi Bảo vệ Đầu vào Công nghiệp',
        body: [
          'Mạch ổn áp tuyến tính **LDO** (Linear Low-Dropout Regulator) không có xung chuyển mạch nên cho đầu ra cực sạch (lý tưởng cấp nguồn cho `VDDA/VREF`, Op-Amp, cảm biến chính xác và RF PLL), nhưng có 2 bẫy cần nắm chắc: **(1) Bẫy nhiệt độ** — toàn bộ chênh lệch áp nhân dòng tải biến thành nhiệt `P_D = (V_in − V_out) × I_load`. Ví dụ hạ từ `12V` xuống `3.3V` dòng `300 mA` sinh `P_D = 2.61 W` — gói `SOT-223` (`θ_JA ≈ 60 °C/W`) sẽ nóng lên **`+156°C`** trên nhiệt độ phòng (cháy ngay hoặc tự ngắt liên tục)! Do đó LDO chỉ nên dùng khi áp rơi nhỏ (ví dụ sau tầng Buck `5V → 3.3V` hoặc `3.8V → 3.3V`) hoặc dòng nhỏ `< 100 mA`; **(2) Độ ổn định ESR tụ đầu ra** — các họ LDO cổ điển (`AMS1117`, `LM1117`) yêu cầu tụ đầu ra có `ESR = 0.2–1.0 Ω` (dùng MLCC `ESR = 5 mΩ` có thể tự dao động!), nên ưu tiên LDO hiện đại thiết kế *MLCC-stable* (như `TLV755P`, `TPS7A20`, `AP2112K`).',
          'Mọi bo nhúng công nghiệp/ô tô đều phải xây dựng **Chuỗi Bảo vệ Đầu vào theo đúng thứ tự dòng năng lượng**: **(1) Cầu chì / PTC** đứng đầu tiên để ngắt nguồn khi sự cố chạm chập; **(2) Diode TVS** kẹp xung sét/ESD/Load-Dump (đặt SAU cầu chì để khi TVS chập bảo vệ quá áp kéo dài sẽ làm đứt cầu chì thay vì cháy nổ dây cáp!); **(3) Chống đấu ngược cực không tổn hao** dùng **P-Channel MOSFET** (cắm ngược cực `V_GS = 0` → ngắt tuyệt đối, cắm đúng cực `R_DS(on)` chỉ vài chục mΩ mát hơn nhiều so với Diode thường rơi `0.7V`!) hoặc IC *Ideal Diode Controller*; **(4) Bộ lọc EMI đầu vào** gồm Common-Mode Choke + tụ X/Pi-Filter rồi mới đi vào tầng tụ Bulk và IC Buck.'
        ]
      }
    ],
    specTable: {
      title: 'Ma trận Layout Mạch Nguồn Công nghiệp (TI SNVA021 · SLPA005 · SLVA477)',
      headers: ['Khu vực / Khối', 'Nguyên tắc Layout bắt buộc', 'Thông số định lượng chuẩn', 'Hệ quả khi làm sai'],
      rows: [
        ['Input Hot Loop (`C_in → VIN → PGND`)', 'Cùng lớp Top, sát chân IC nhất có thể + L2 Solid GND ngay bên dưới', 'Diện tích vòng `< 5–10 mm²`, `L_loop < 3 nH`', 'Gai áp `V_SW` vượt định mức IC + rớt EMI dải `100–300 MHz`'],
        ['Switch Node (`SW`)', 'Ngắn nhất, gọn nhất đủ chịu dòng; không luồn dây dưới cuộn cảm', 'Tránh đổ mảng đồng lớn (> cần thiết)', 'Bức xạ điện trường `dV/dt` ghép nhiễu vào `FB` và dây tín hiệu'],
        ['Feedback (`FB`) & Kelvin Sense', 'Cầu trở `R1/R2` sát chân `FB`; lấy mẫu sau tụ `C_out`, đi xa `SW`', 'Dây `FB` nối vào chân IC `< 3 mm`', 'Đầu ra rung sóng, sai áp tĩnh theo tải (Load Regulation kém)'],
        ['Hạ Ringing (`BOOT` / Snubber)', 'Dự phòng chân `R_boot` (`0–10 Ω` nối tiếp `C_boot`) + pad `RC Snubber` (`DNP`)', '`R_boot = 2.2–10 Ω` làm dịu sườn đóng HS-FET', 'Giảm đỉnh Ringing `5–10V` và hạ nhiễu EMI `6–12 dB` khi tinh chỉnh'],
        ['Tản nhiệt & PGND/AGND', 'Thermal Via mảng `0.3 mm` dưới EPAD; nối `AGND–PGND` tại 1 điểm', 'Tản xuống Plane L2/L4; `ΔT_IC < 40°C`', 'Nhiễu dòng xung đẩy vào đất tham chiếu gây dao động vòng hồi tiếp']
      ]
    },
    workedExample: {
      title: 'Ví dụ Thiết kế Buck 24V → 5V / 3A (500 kHz) theo TI `SLVA477` & Tính Gai Ringing Hot Loop',
      steps: [
        'Thông số: `V_in = 24 V`, `V_out = 5 V`, `I_out = 3 A`, `f_sw = 500 kHz`, Duty Cycle `D = 5 / 24 = 0.208`. Chọn độ gợn dòng cuộn cảm chuẩn `ΔI_L = 30% × I_out = 0.90 A`.',
        'Tính điện cảm `L` (TI `SLVA477`): `L = V_out × (V_in − V_out) / (ΔI_L × f_sw × V_in) = (5 × 19) / (0.90 × 500,000 × 24) = 8.8 µH` → Chọn cuộn cảm chuẩn **`10 µH` Shielded**.',
        'Tính dòng đỉnh: `I_peak = I_out + ΔI_L/2 = 3.0 + 0.45 = 3.45 A` → Chọn cuộn cảm có **`I_sat ≥ 1.35 × 3.45 ≈ 4.7 A`** (chọn loại `5 A–6 A`) và `I_rms ≥ 4 A`.',
        'So sánh gai điện áp Ringing ở sườn chuyển mạch `t_r = 5 ns` (`dI/dt = 3.45 A / 5 ns = 0.69 A/ns`): Nếu Hot Loop đặt tụ `C_in` xa `20 mm` (`L_loop ≈ 18 nH`), gai áp `V_spike = 18 × 0.69 = +12.4 V` (`V_SW_peak = 36.4 V` → sát ngưỡng đánh thủng IC `36V/40V`!). Nếu đặt `C_in` sát khít chân IC trên L2 GND (`L_loop ≈ 2.5 nH`): `V_spike = +1.7 V` (`V_SW_peak = 25.7 V` → cực kỳ sạch và an toàn!).'
      ],
      result: 'Dùng cuộn cảm `10 µH / I_sat ≥ 5A` + thu gọn Hot Loop xuống `2.5 nH` cắt giảm đỉnh gai áp trên chân `SW` từ **`36.4 V` xuống còn `25.7 V`** — bảo vệ IC an toàn và vượt EMI dễ dàng!'
    },
    debugCase: {
      title: 'Tình huống Thực tế: Buck 24V → 5V đo Oscilloscope thấy gai nhọn 42V tại chân SW và nhiễu mạnh dải 160 MHz',
      symptom: 'IC Buck định mức `40 V` bị chết nổ sau vài giờ chạy tải nặng `2.5 A`; đo bằng que đo có lò xo ngắn tại chân `SW` thấy sóng rung chuông tần số `165 MHz` có đỉnh nhọn vọt tới `42 V`.',
      rootCause: 'Hai lỗi kinh điển trên bo 2 lớp: (1) Tụ gốm `C_in` đặt cách IC `16 mm` và chân GND tụ nối vòng dài sang bên kia cuộn cảm thay vì nối thẳng về `PGND` của IC → `L_loop ≈ 22 nH`; (2) Không dự phòng điện trở `R_boot` hay `RC Snubber` để dập cộng hưởng.',
      fix: 'Đặt tụ gốm `100 nF 0603` + `10 µF 1206 X7R 50V` ngay sát 2 chân `VIN–PGND` (`< 2 mm`) trên mặt phẳng L2 Solid GND liên tục, thu gọn vùng đồng `SW`, và thêm điện trở `R_boot = 4.7 Ω` (chấp nhận tăng tổn hao đóng cắt ~0.1W để giảm mạnh `dV/dt` và hạ đỉnh Ringing xuống dưới `28 V`).'
    },
    references: [
      'Texas Instruments SNVA021 (AN-1149) — Layout Guidelines for Switching Power Supplies',
      'Texas Instruments SLPA005 — Reducing Ringing Through PCB Layout Techniques',
      'Texas Instruments SLVA477 — Basic Calculation of a Buck Converter\'s Power Stage',
      'Analog Devices — Silent Switcher & Power Management PCB Layout Application Notes'
    ]
  };
})();
