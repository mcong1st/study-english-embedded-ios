window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_TEXTBOOK = window.LexiApp.EMBEDDED_TEXTBOOK || {};

/* Giáo trình Chuyên sâu Toàn tập — Chặng E1 (14/14 bài: Điện tử Cốt lõi & Lập trình C Nhúng) */
Object.assign(window.LexiApp.EMBEDDED_TEXTBOOK, {
  'e1-l1': {
    readMin: 12,
    chapters: [
      {
        title: 'Chương 1: Bản chất Vật lý của Định luật Ohm, KVL/KCL & Công suất Tiêu tán',
        paragraphs: [
          'Mọi phân tích mạch điện tử — từ mạch nháy LED đơn giản đến bo mạch nguồn 8 lớp — đều quy về 3 trụ cột bất biến: **Định luật Ohm (`U = I × R`)**, **Định luật Kirchhoff về dòng điện (`KCL`: tổng dòng đi vào 1 nút = tổng dòng đi ra)** và **Định luật Kirchhoff về điện áp (`KVL`: tổng đại số sụt áp quanh 1 vòng kín = 0)**.',
          'Trong thực tế thiết kế nhúng, đừng bao giờ dừng ở tính dòng `I`: bạn BẮT BUỘC phải tính thêm **công suất tỏa nhiệt `P = U × I = I² × R = U² / R`**. Một điện trở dán vỏ `0603` chỉ chịu tối đa `0.1W (100mW)` ở nhiệt độ phòng; theo quy tắc **Derating** công nghiệp, công suất làm việc liên tục chỉ được phép tối đa `≤ 50%` định mức (`≤ 50mW`). Nếu bạn đặt điện trở `100Ω` trực tiếp lên nguồn `12V`, nó đốt `12² / 100 = 1.44W` — lớn gấp 14 lần giới hạn và bốc khói đen chỉ sau 2 giây!'
        ]
      },
      {
        title: 'Chương 2: Định lý Thévenin & Cái bẫy Trở kháng Đầu vào của Cầu Phân Áp với ADC',
        paragraphs: [
          'Khi đo điện áp cao (như pin 12V–24V) đưa vào chân ADC tối đa `3.3V` của STM32/ESP32, ta dùng cầu phân áp `R1` (trên) và `R2` (dưới) với `Vout = Vin × R2 / (R1 + R2)`. Tuy nhiên, công thức này CHỈ ĐÚNG khi không có dòng chảy ra khỏi điểm giữa! Theo **Định lý Thévenin**, nhìn từ chân ADC ngược về cầu phân áp, toàn bộ cầu phân áp tương đương với 1 nguồn áp `V_th = Vout` mắc nối tiếp với điện trở nội **`R_th = R1 || R2 = (R1 × R2) / (R1 + R2)`**.',
          'Bên trong chân ADC của vi điều khiển có một tụ lấy mẫu nội `C_ADC ≈ 5–8 pF` và điện trở khóa `R_ADC ≈ 1–5 kΩ`. Mỗi lần lấy mẫu, tụ `C_ADC` phải nạp điện qua `R_th` trong khoảng thời gian lấy mẫu `t_sample`. Để đạt độ chính xác 12-bit (sai số `< 0.5 LSB`), thời gian nạp phải lớn hơn `9 × (R_th + R_ADC) × C_ADC`. Nếu bạn chọn cầu phân áp quá lớn (ví dụ `1MΩ + 1MΩ` → `R_th = 500kΩ`) mà quên gắn tụ lọc ngoài, tụ nội ADC không kịp nạp đầy và kết quả đo tụt sai 10–30%! Giải pháp chuẩn: giữ `R_th ≤ 10kΩ`, hoặc đặt thêm **tụ gốm `100nF`** ngay sát chân ADC để cấp điện tích tức thời khi khóa ADC đóng!'
        ]
      },
      {
        title: 'Chương 3: Mạch Lọc Thông Thấp RC — Miền Thời gian (`τ`) vs Miền Tần số (`f_c`)',
        paragraphs: [
          'Một mạch RC nối tiếp (R nối tiếp tín hiệu, C xuống GND) có hai góc nhìn tương đương nhau hoàn toàn: ở **miền thời gian**, hằng số thời gian **`τ = R × C`** cho biết điện áp tụ nạp lên đạt `63.2%` sau `1τ`, `95%` sau `3τ` và `99.3%` sau `5τ` (rất hữu ích khi tính độ trễ chống dội nút nhấn!). Ở **miền tần số**, dung kháng của tụ giảm theo tần số `X_C = 1 / (2πfC)`, tạo thành bộ lọc thông thấp có **tần số cắt `-3dB` tại `f_c = 1 / (2πRC)`**.',
          'Tại đúng tần số `f_c`, biên độ tín hiệu giảm còn `70.7%` và pha trễ `45°`. Với tần số lớn hơn `f_c`, cứ tăng tần số 10 lần (1 decade) thì biên độ nhiễu giảm 10 lần (`-20 dB/decade`). Nhờ vậy, khi đọc cảm biến nhiệt độ thay đổi chậm (vài Hz) nhưng bị nhiễu lưới 50Hz hay nhiễu Buck 500kHz, chỉ cần đặt 1 mạch lọc RC `1kΩ + 100nF` (`f_c ≈ 1.6 kHz`) ngay sát chân ADC là nhiễu 500kHz đã bị suy giảm hơn `50 dB` (giảm 300 lần)!'
        ]
      }
    ],
    workedExample: 'Thiết kế cầu phân áp đo ắc quy 12V (khi sạc đầy đạt `14.8V`) vào chân ADC STM32 (`Vref = 3.3V`, ngưỡng an toàn `≤ 3.0V`): Chọn `R2 = 10kΩ (1%)` → `R1_min = 10k × (14.8 / 3.0 − 1) = 39.3kΩ` → chọn chuẩn E24 **`R1 = 47kΩ (1%)`**. Kiểm tra: (1) Áp tối đa lúc 14.8V: `Vout = 14.8 × 10 / 57 = 2.60V` (an toàn tuyệt đối!); (2) Trở kháng Thévenin `R_th = 47k || 10k = 8.25kΩ < 10kΩ` (chuẩn ADC!); (3) Công suất trên R1: `P = (12.2V)² / 47k = 3.17 mW` (chỉ 3% định mức vỏ 0603); (4) Mắc thêm tụ `100nF` song song `R2` tạo bộ lọc nhiễu `f_c = 1 / (2π × 8.25k × 100nF) = 193 Hz`!',
    realWorldDebug: 'Nếu đo điện áp tại điểm giữa cầu phân áp bằng đồng hồ vạn năng thấy đúng `2.50V`, nhưng cắm vào chân ADC STM32 lại đọc ra bị tụt xuống `2.10V` hoặc nhảy loạn: kiểm tra 3 lỗi: (1) Bạn quên tắt điện trở Pull-up/Pull-down nội của chân GPIO (phải set `GPIO_MODE_ANALOG`, `GPIO_NOPULL`); (2) Điện trở `R_th` quá lớn (> 50kΩ) trong khi `ADC_SAMPLETIME` đang để `3 CYCLES`; (3) Dây tín hiệu chạy song song gần cuộn cảm nguồn Buck mà không có tụ `100nF` sát chân ADC!',
    refs: ['Horowitz & Hill — The Art of Electronics (3rd Ed.), Chapter 1: Foundations', 'ST AN2834 — How to Get the Best ADC Accuracy in STM32 Microcontrollers']
  },

  'e1-l2': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Mô hình Thật của Tụ Điện (`ESR + ESL + C`) & Bẫy DC Bias trên Tụ Gốm MLCC',
        paragraphs: [
          'Tụ điện lý tưởng trong sách giáo khoa chỉ có dung lượng `C`, nhưng tụ thật ngoài đời luôn là mạch nối tiếp **`R_ESR` (điện trở nội) + `L_ESL` (độ tự cảm chân/vỏ) + `C`**. Chính `ESL` tạo ra **tần số tự cộng hưởng `SRF = 1 / (2π√(L_ESL · C))`**: dưới `SRF` linh kiện hoạt động như tụ điện, còn trên `SRF` nó biến thành **cuộn cảm** và mất tác dụng lọc nhiễu! Đó là lý do tụ hóa nhôm `100µF` (cuộn lá nhôm dài nên `ESL` và `ESR` rất lớn) chỉ lọc tốt dải `< 100 kHz`, còn tụ gốm dán `100nF` (MLCC vỏ `0402/0603`) có `ESL` cực nhỏ mới lọc được xung chuyển mạch hàng chục MHz của MCU.',
          'Bẫy chết người thứ hai là **hiệu ứng DC Bias** của chất điện môi gốm Class II (`X7R`, `X5R`, `Y5V`): khi điện áp DC đặt lên tụ tiến gần điện áp định mức `V_rated`, các lưỡng cực sắt điện bị bão hòa làm dung lượng thật **sụt giảm từ 40% đến 85%**! Do đó: (1) Tụ nguồn luôn chọn **`X7R` / `X5R`**, vỏ `≥ 0603/0805`, áp định mức **`V_rated ≥ 2× V_run`**; (2) Tụ thạch anh (`12–22pF`), mạch lọc chính xác và RF bắt buộc chọn gốm Class I **`C0G (NP0)`** (0% tụt dung lượng theo áp và nhiệt!).'
        ]
      },
      {
        title: 'Chương 2: Cuộn Cảm — Dòng Bão hòa `I_sat`, Dòng Nhiệt `I_rms` & Xung Áp Ngược Cảm Ứng',
        paragraphs: [
          'Cuộn cảm tích trữ năng lượng trong từ trường theo công thức `E = ½ · L · I²` và chống lại mọi sự biến thiên đột ngột của dòng điện theo định luật cảm ứng **`V = L × (di / dt)`**. Khi chọn cuộn cảm cho nguồn xung Buck hay bộ lọc, có HAI thông số dòng tuyệt đối không được nhầm lẫn: **`I_rms`** (dòng làm nóng dây đồng tăng nhiệt ~40°C) và **`I_sat`** (dòng bão hòa lõi từ — tại đó độ tự cảm `L` tụt mất 20–30%). Nếu dòng đỉnh vượt `I_sat`, cuộn cảm biến thành đoạn dây ngắn mạch làm nổ ngay IC nguồn Buck!',
          'Cũng từ công thức `V = L · di/dt`, khi bạn ngắt dòng điện `50mA` qua cuộn hút Relay (`L = 100mH`) trong thời gian `10µs`, cuộn dây lập tức sinh xung điện áp ngược `V = 0.1 × 0.05 / 10µs = 500V` đánh thủng Transistor/MOSFET! Mắc 1 con **Diode Flyback** (`1N4007`, `1N4148` hoặc `SS14`) song song ngược với cuộn dây (Cathode nối lên `+VCC`, Anode nối xuống chân Drain) tạo vòng xả dòng an toàn, kẹp đỉnh áp xuống chỉ còn `VCC + 0.7V`.'
        ]
      },
      {
        title: 'Chương 3: Phân biệt 5 Họ Diode Trong Mạch Nhúng Thực Tế',
        paragraphs: [
          'Không phải mọi con Diode đều giống nhau: (1) **Diode thường (Silicon PN — `1N4007`, `1N4148`)**: sụt áp thuận `V_f ≈ 0.7V`, `1N4007` chậm (dùng chỉnh lưu 50Hz / Flyback Relay chậm), `1N4148` đóng cắt siêu nhanh `4ns` (dùng cho logic/tín hiệu); (2) **Diode Schottky (`SS14`, `SS34`, `BAT54`)**: sụt áp thuận cực thấp `0.2–0.4V`, chuyển mạch nhanh không có thời gian phục hồi ngược (`t_rr ≈ 0`) — dùng cho mạch Buck, OR-ing nguồn, nhưng lưu ý dòng rò ngược tăng mạnh khi nóng!; (3) **Diode Zener (`BZX84C3V3`)**: chạy ở vùng đánh thủng ngược để tạo điện áp chuẩn hoặc kẹp áp chậm; (4) **Diode TVS (`SMBJ5.0A`, `USBLC6-2SC6`)**: thiết kế chuyên hấp thụ xung phóng tĩnh điện ESD `8–15kV` trong thời gian pico-giây (`ps`) bảo vệ mọi cổng cắm ngoài; (5) **LED**: điện áp thuận phụ thuộc màu (Đỏ ~1.9V, Xanh lá ~2.2V, Xanh dương/Trắng ~3.1V) — luôn cần điện trở hạn dòng `R = (V_cc − V_f) / I_f`!'
        ]
      }
    ],
    workedExample: 'Thiết kế cụm nguồn lọc & bảo vệ cho 1 Relay 12V (cuộn dây `400Ω`, dòng hút `30mA`) và 1 LED báo trạng thái xanh lá (`V_f = 2.2V`, chọn dòng sáng dịu `I_f = 4mA`) cấp từ chân STM32 `3.3V`: (1) Trở LED: `R_led = (3.3 − 2.2) / 0.004 = 275Ω` → chọn chuẩn `330Ω (0603)`; (2) Diode Flyback song song cuộn Relay: chọn `SS14` (40V/1A) với vạch trắng Cathode nối lên `+12V`; (3) Lọc nguồn đầu vào mạch: tụ hóa `47µF / 25V` (≥ 2× 12V) song song tụ gốm `100nF / 25V X7R`.',
    realWorldDebug: 'Mỗi lần Relay đóng/ngắt thì màn hình LCD bị loạn chữ hoặc STM32 tự Reset? Nguyên nhân 99% là thiếu Diode Flyback ngay sát chân cuộn dây Relay, hoặc dòng xả cuộn Relay chạy chung nhánh GND mảnh với chân GND của MCU → đặt Diode Flyback sát ngay 2 chân cuộn Relay và tách nhánh nguồn/GND tải công suất về gần tụ nguồn tổng!',
    refs: ['Horowitz & Hill — The Art of Electronics, Ch. 1 (Capacitors, Inductors & Diodes)', 'Murata Technical Guide — MLCC DC Bias & Self-Resonant Frequency']
  },

  'e1-l3': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: BJT vs MOSFET — Nguyên lý Điều khiển Dòng vs Điện áp & Cách Chọn Đúng',
        paragraphs: [
          'Chân GPIO của vi điều khiển chỉ chịu dòng liên tục khoảng `8–20 mA` (tổng cả chip thường `< 100 mA`) và điện áp `3.3V`. Muốn đóng cắt động cơ `12V / 5A`, van điện từ hay dải LED công suất, ta dùng Transistor làm công tắc điện tử. **BJT (`2N2222`, `BC847`, `S8050`)** điều khiển bằng **DÒNG điện** vào cực Base (`I_B`): để BJT đóng bão hòa sâu (`V_CE(sat) ≈ 0.1–0.2V`, ít nóng), đừng chia theo `h_FE = 200` trong Datasheet mà phải dùng **hệ số ép bão hòa `β_forced = 10..20`** (`I_B = I_C / 10`). Do đó BJT rất hợp tải nhỏ `< 300 mA` và giá siêu rẻ.',
          'Với tải dòng lớn (`0.5A – 50A`), **MOSFET (`AO3400`, `SI2302`, `IRLZ44N`, `IRLR7843`)** thắng tuyệt đối vì điều khiển bằng **ĐIỆN ÁP `V_GS`** (dòng DC vào cực Gate gần như bằng 0!) và điện trở kênh thông `R_DS(on)` chỉ vài đến vài chục mili-ôm! **Cạm bẫy kinh điển nhất:** nhìn thấy `V_GS(th) = 2.0V` tưởng là 3.3V kích tốt — SAI! `V_GS(th)` là ngưỡng MOSFET mới BẮT ĐẦU hé mở dẫn có `250 µA`! Muốn chạy mát từ chân STM32/ESP32 `3.3V`, bạn BẮT BUỘC mở bảng thông số tìm dòng **`R_DS(on)` được đặc tả rõ tại `V_GS = 2.5V` hoặc `3.3V`** (Logic-Level MOSFET)!'
        ]
      },
      {
        title: 'Chương 2: Điện trở Gate (`R_gate`), Pull-down (`R_pd`) & Tổn hao Chuyển mạch PWM',
        paragraphs: [
          'Cực Gate của MOSFET về bản chất là một tụ điện (`C_iss` / tổng điện tích nạp `Q_g`). Khi chân MCU bật mức `3.3V`, tụ Gate ban đầu rỗng nên hút xung dòng ngắn mạch rất lớn có thể làm sụt nguồn MCU hoặc hỏng tầng đệm GPIO — vì vậy luôn mắc nối tiếp **điện trở hạn dòng `R_gate = 22Ω – 220Ω`** sát chân Gate (đồng thời dập dao động tự kích Ringing trên cực Gate!). Bên cạnh đó, bắt buộc mắc **điện trở Pull-down `10kΩ – 100kΩ`** từ Gate xuống GND (với N-MOS) hoặc Pull-up lên Source (với P-MOS) để khóa chặt MOSFET ở trạng thái TẮT trong vài mili-giây khi MCU đang Reset (chân thả nổi)!',
          'Khi điều khiển tốc độ động cơ bằng PWM tần số cao (`20–100 kHz`), tổng nhiệt tỏa trên MOSFET gồm hai phần: **tổn hao dẫn `P_cond = I² × R_DS(on) × Duty`** và **tổn hao chuyển mạch `P_sw ≈ ½ × V_bus × I × (t_rise + t_fall) × f_sw`**. Nếu dùng chân MCU `10mA` lái MOSFET công suất lớn có `Q_g = 50 nC`, thời gian chuyển mạch kéo dài tới `5 µs` làm MOSFET nóng rực ở vùng tuyến tính → bắt buộc thêm IC **Gate Driver** (`TC4427`, `UCC27517`, `IR2104`) bơm dòng đỉnh `1–4A` để đóng cắt gọn trong `< 50 ns`!'
        ]
      },
      {
        title: 'Chương 3: High-Side Switching (P-MOSFET) & Cách ly Quang (Optocoupler PC817 / 6N137)',
        paragraphs: [
          'N-MOSFET dễ nhất khi đóng cắt phía thấp (**Low-Side**: đặt giữa tải và GND), nhưng nhiều mạch công nghiệp yêu cầu tải phải nối chung GND khung vỏ nên phải đóng cắt phía nguồn dương (**High-Side**). Nếu nguồn tải là `12V` hoặc `24V`, chân MCU `3.3V` KHÔNG THỂ kích trực tiếp P-MOSFET (vì dù xuất `3.3V`, `V_GS = 3.3 − 12 = -8.7V` khiến P-MOSFET luôn mở!). Mạch chuẩn công nghiệp dùng 1 con N-MOS/NPN nhỏ (`2N7002` / `MMBT3904`) kéo cực Gate của P-MOSFET xuống GND thông qua cầu phân áp bảo vệ `V_GS` không vượt quá `±20V` (đặc biệt với nguồn 24V, thêm Zener `12V` bảo vệ cực Gate!).',
          'Khi cần cắt đứt hoàn toàn đường GND giữa vùng điều khiển `3.3V` và vùng công suất `24V/220V` nhiều nhiễu, ta dùng **Optocoupler**: loại giá rẻ **`PC817 / TLP281`** truyền qua tia hồng ngoại chậm (tối đa vài kHz — dùng cho nút nhấn 24V, Relay, cảnh báo công nghiệp); còn khi cần cách ly UART/SPI/PWM tốc độ cao (`1–50 Mbps`), dùng Opto tốc độ cao **`6N137`** hoặc IC **Digital Isolator (`ISO7741`, `ADuM1201`)**!'
        ]
      }
    ],
    workedExample: 'Đóng cắt tải 12V / 3A bằng N-MOSFET `AO3400` (`R_DS(on) = 32 mΩ @ V_GS = 2.5V`, vỏ SOT-23 có `R_θJA = 125 °C/W`): (1) Chọn `R_gate = 100Ω`, `R_pd = 10kΩ`; (2) Công suất dẫn `P = 3² × 0.032 = 0.288W`; (3) Nhiệt độ mối nối dự kiến ở môi trường 25°C: `T_j = 25 + 0.288 × 125 = 61°C` (rất an toàn dưới giới hạn 150°C!). Lưu ý đặt thêm Diode Flyback `SS34` nếu tải là motor/van điện từ!',
    realWorldDebug: 'Chạm tay vào vỏ MOSFET thấy bỏng rát dù tải mới có 1A? Đo ngay điện áp thật giữa 2 chân `Gate–Source (V_GS)` và `Drain–Source (V_DS)` lúc đang bật: nếu `V_DS > 0.5V` chứng tỏ MOSFET đang mở lơ lửng trong vùng tuyến tính (sai loại không phải Logic-Level, hoặc mắc nhầm N-MOS lên phía High-Side mà không có mạch Bootstrap nâng áp Gate!).',
    refs: ['Horowitz & Hill — The Art of Electronics, Ch. 2 & 3 (BJT & MOSFET)', 'TI Application Report SLPA009A — Power MOSFET Switching Loss Calculation']
  },

  'e1-l4': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: LDO (Tuyến tính) vs Buck Converter (Nguồn xung) — Hiệu suất & Bài toán Nhiệt',
        paragraphs: [
          'Bộ ổn áp tuyến tính **LDO (Low-Dropout Regulator)** hoạt động như một biến trở thông minh tự điều chỉnh để giữ áp ra `V_out` phẳng lì không nhiễu gợn (`Ripple < 1mV`). Tuy nhiên toàn bộ phần điện áp chênh lệch đều đốt thành nhiệt theo đúng công thức **`P_loss = (V_in − V_out) × I_load`**! Ví dụ hạ từ `12V → 3.3V` cho ESP32 ăn đỉnh `0.5A`: con `AMS1117` đốt `(12 − 3.3) × 0.5 = 4.35W` — nóng tới `> 200°C` và sập nguồn ngay sau 3 giây! LDO chỉ phát huy ưu thế khi độ chênh `V_in − V_out` nhỏ (`5V → 3.3V`), dòng nhỏ (`< 200mA`), hoặc làm tầng lọc sạch phía sau Buck để cấp riêng cho mạch Analog/RF/Audio!',
          'Ngược lại, **Buck Converter (`MP1584`, `TPS54331`, `LM2596`, `TPS62130`)** đóng cắt MOSFET tốc độ `300 kHz – 2 MHz` tích/xả năng lượng qua cuộn cảm `L` và tụ `C_out`, đạt hiệu suất **`85% – 95%`**! Với cùng tải `12V → 3.3V / 0.5A` (`P_out = 1.65W`), mạch Buck hiệu suất `90%` chỉ tỏa nhiệt `~0.18W` — mát lạnh và giảm dòng hút từ nguồn `12V` xuống chỉ còn `~153 mA` (thay vì `500 mA` như LDO!).'
        ]
      },
      {
        title: 'Chương 2: 3 Thông số Sống còn của LDO mà Người mới Hay Bỏ qua',
        paragraphs: [
          'Khi chọn LDO cho dự án thật, luôn kiểm tra 3 cột trong Datasheet: (1) **Dropout Voltage (`V_do`)**: mức sụt áp tối thiểu để LDO còn giữ được áp ra (`AMS1117` cần tới `V_do ≈ 1.1–1.3V`, nên nguồn vào pin Li-Ion tụt xuống `3.7V` là ra không đủ `3.3V`! Hãy đổi sang `AP2112K` hay `ME6211` có `V_do ≈ 0.25V`); (2) **Quiescent Current (`I_q`)**: dòng LDO tự ăn lúc không tải (`AMS1117` ăn `5mA` giết chết mạch pin, còn `MCP1700`/`TPS7A02` chỉ ăn `< 2µA`!); (3) **Độ ổn định tụ ra (`ESR Stability`)**: một số LDO cũ (như `LM1117`) yêu cầu tụ ra có ESR `0.3–1Ω` (nếu lắp tụ gốm ESR quá thấp có thể tự dao động!), trong khi LDO hiện đại ghi rõ *"Stable with ceramic capacitors"*.'
        ]
      },
      {
        title: 'Chương 3: Điện tử Số — Tại sao Cấm Để Hở Chân Input & Chọn Đúng Trở Pull-Up / Pull-Down',
        paragraphs: [
          'Một chân Input số (GPIO Input, nút nhấn, chân `RESET`, `BOOT0`, `CS` của Flash) có trở kháng đầu vào hàng chục MΩ. Nếu bạn nối nút nhấn tới chân MCU mà không gắn điện trở kéo, khi nhả nút, chân MCU ở trạng thái **thả nổi (Floating)** — nó biến thành chiếc ăng-ten bắt nhiễu điện lưới 50Hz xung quanh, đọc lúc ra `0` lúc ra `1` loạn xạ!',
          'Ta phải định nghĩa trạng thái mặc định bằng điện trở **Pull-Up** (kéo lên `3.3V`, nút nhấn nối xuống GND → nhấn đọc `0`, gọi là *Active-Low*) hoặc **Pull-Down** (kéo xuống GND, nút nhấn nối lên `3.3V` → nhấn đọc `1`). Giá trị tiêu chuẩn cho nút nhấn & chân điều khiển là **`10 kΩ`** (đủ khỏe chống nhiễu môi trường, nhưng khi giữ nút chỉ tốn `3.3V / 10k = 0.33 mA`). Riêng với bus I2C tốc độ cao cần sườn lên dốc nhanh, trở Pull-Up phải nhỏ hơn (**`2.2kΩ – 4.7kΩ`**). Điện trở kéo nội bên trong STM32/ESP32 thường khá yếu (`30kΩ – 50kΩ`) nên với môi trường công nghiệp có dây nút nhấn dài, luôn lắp thêm trở kéo ngoài `4.7kΩ – 10kΩ` kèm tụ `100nF`!'
        ]
      }
    ],
    workedExample: 'Thiết kế tầng nguồn chuẩn cho bo STM32 + Cảm biến Analog chính xác cấp từ Adapter `24V`: Dùng **kiến trúc 2 tầng (Buck + LDO)**: Tầng 1 dùng Buck `TPS54331` hạ `24V → 5.0V` (hiệu suất 90%, gợn ~25mVpp); Tầng 2 dùng LDO `AP2112K-3.3` hạ `5.0V → 3.3V` (tỏa nhiệt chỉ `(5 − 3.3) × 0.15A = 0.25W`, lọc sạch gợn nguồn Buck xuống `< 1mVpp` cho ADC & VDDA!).',
    realWorldDebug: 'Bo ESP32 cắm cáp USB dài chạy được lúc boot, vừa bật Wi-Fi liền tự động khởi động lại với thông báo `Brownout detector was triggered`? Thủ phạm kinh điển: Wi-Fi TX hút xung đỉnh `400–600 mA` trong vài ms làm sụt áp qua dây USB/LDO yếu! Giải pháp: thay LDO chịu dòng `≥ 600mA` (`AP2112K` hoặc Buck), đặt tụ `22µF X7R + 100nF` sát chân `3V3` của ESP32!',
    refs: ['Texas Instruments — Understanding Buck Power Stages in Switchmode Power Supplies (SLVA057)', 'TI LDO Basics: Dropout, Quiescent Current & PSRR (SLVA072)']
  },

  'e1-l5': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Chuẩn `<stdint.h>` & Bẫy Kích thước Kiểu Dữ liệu Đa Nền tảng',
        paragraphs: [
          'Trong C chuẩn, kiểu `int` KHÔNG hề được quy định cố định là 32-bit! Trên AVR/Arduino Uno (ATmega328P) hay MSP430, `int` chỉ có **16-bit** (`-32768..+32767`), còn trên ARM Cortex-M là **32-bit**; tương tự `long` là 32-bit trên Windows x64 nhưng lại là 64-bit trên Linux x64! Nếu bạn viết driver thanh ghi hoặc khung truyền UART dùng `int` và `long`, code chuyển giữa MCU 8/16/32-bit và máy tính PC sẽ lập tức lệch độ dài byte và tràn số âm thầm.',
          'Vì vậy luật bất di bất dịch trong Nhúng (và quy tắc MISRA-C) là dùng kiểu dữ liệu có độ rộng tường minh từ `<stdint.h>`: `uint8_t`, `int16_t`, `uint32_t`, `int64_t` và `bool` từ `<stdbool.h>`. Đặc biệt với thao tác bit và thanh ghi phần cứng, **LUÔN dùng kiểu KHÔNG DẤU (`uint32_t`) và hậu tố `U` (`1U << 31`)**, vì dịch bit `1 << 31` trên số có dấu `int` là **Undefined Behavior** trong chuẩn C!'
        ]
      },
      {
        title: 'Chương 2: 5 Phép Toán Bitwise Xương sống Của Mọi Driver Thanh Ghi',
        paragraphs: [
          'Mỗi thanh ghi ngoại vi 32-bit trong vi điều khiển là tập hợp của hàng chục "công tắc" 1-bit hoặc trường cấu hình 2–4 bit nằm chung một địa chỉ bộ nhớ. Bạn phải viết trôi chảy như phản xạ 5 mẫu lệnh sau: (1) **Bật bit `n` (Set):** `reg |= (1U << n);`; (2) **Tắt bit `n` (Clear):** `reg &= ~(1U << n);`; (3) **Đảo bit `n` (Toggle):** `reg ^= (1U << n);`; (4) **Kiểm tra bit `n` (Test):** `if ((reg & (1U << n)) != 0U)`; (5) **Ghi trường nhiều bit (Read-Modify-Write Field):** `reg = (reg & ~(MASK << pos)) | ((val & MASK) << pos);`.',
          'Lưu ý cực kỳ quan trọng ở mẫu (5): nếu trường 2-bit đang có giá trị cũ là `0b10` mà bạn chỉ dùng phép OR (`reg |= (0b01 << pos)`) không xóa sạch trước, kết quả sẽ bị trộn thành `0b11` sai hoàn toàn! Luôn **AND với mặt nạ đảo `~(MASK << pos)` để xóa về 0 trước**, rồi mới OR giá trị mới vào.'
        ]
      },
      {
        title: 'Chương 3: Biến đổi Byte, Mặt nạ Bit (Bitmask) & Tối ưu Hóa Không Dùng Phép Chia',
        paragraphs: [
          'Trong giao tiếp truyền thông (Modbus, CAN, cảm biến I2C 16-bit), dữ liệu thường truyền từng byte rời rạc `msb` và `lsb`. Ghép 2 byte thành 16-bit chuẩn không phụ thuộc Endianness máy chạy: `uint16_t raw = ((uint16_t)msb << 8) | (uint16_t)lsb;`. Tách 16-bit ra 2 byte: `msb = (uint8_t)(raw >> 8); lsb = (uint8_t)(raw & 0xFFU);`.',
          'Ngoài ra các thủ thuật Bitwise kinh điển hay hỏi trong phỏng vấn: kiểm tra lũy thừa của 2 (`n != 0 && (n & (n - 1)) == 0`); xóa bit 1 thấp nhất (`n &= (n - 1)`); đếm số bit 1 (Brian Kernighan); và dùng `idx = (idx + 1U) & (SIZE - 1U)` thay phép chia `% SIZE` tốn hàng chục chu kỳ trên MCU không có bộ chia phần cứng!'
        ]
      }
    ],
    workedExample: 'Cấu hình chân `PB10` của STM32F4 sang chế độ **Alternate Function (`0b10`)**, tốc độ **Medium (`0b01`)**, Pull-up (`0b01`) và chọn `AF7` (USART3): (1) `MODER[21:20] = 0b10`: `GPIOB->MODER = (GPIOB->MODER & ~(3U << 20)) | (2U << 20);`; (2) `OSPEEDR[21:20] = 0b01`: `GPIOB->OSPEEDR = (GPIOB->OSPEEDR & ~(3U << 20)) | (1U << 20);`; (3) `AFR[1]` quản lý pin `8..15` nên pin 10 nằm ở vị trí `(10 - 8) × 4 = bit 8..11`: `GPIOB->AFR[1] = (GPIOB->AFR[1] & ~(0xFU << 8)) | (7U << 8);`!',
    realWorldDebug: 'Viết `if (USART1->SR & (1 << 5) == 1)` rồi thấy điều kiện luôn SAI dù có byte UART tới? Có tới HAI lỗi C kinh điển trong 1 dòng này: (1) Độ ưu tiên toán tử `==` CAO HƠN `&` nên máy hiểu thành `SR & ((1 << 5) == 1)` = `SR & 0` = `0`!; (2) Kết quả của `SR & (1 << 5)` là `32 (0x20)`, không bao giờ bằng `1`! Luôn viết chuẩn: `if ((USART1->SR & (1U << 5)) != 0U)`!',
    refs: ['Barr Group — Embedded C Coding Standard (Chapter 4 & 5)', 'MISRA-C:2012 — Essential Type Model & Shift Operators']
  },

  'e1-l6': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Con trỏ là Xương sống của Thanh ghi Ánh xạ Bộ nhớ (Memory-Mapped I/O)',
        paragraphs: [
          'Trên máy tính PC, con trỏ chủ yếu dùng để duyệt mảng hoặc cấp phát bộ nhớ; nhưng trong vi điều khiển, **con trỏ chính là cánh cửa duy nhất để phần mềm chạm vào phần cứng**! Mọi ngoại vi (GPIO, Timer, UART, ADC) đều được hãng chip gán vào các địa chỉ cố định trong không gian 4GB (ví dụ `GPIOA` trên STM32F4 bắt đầu tại `0x4002_0000`). Khi bạn ép địa chỉ đó thành con trỏ cấu trúc `((GPIO_TypeDef *)0x40020000UL)->ODR = 0x20;`, trình biên dịch chỉ sinh ra đúng 1 lệnh máy `STR` đẩy giá trị `0x20` ra bus AHB làm bóng LED bật sáng ngay lập tức!',
          'Hãy nắm chắc **Pointer Arithmetic (Số học con trỏ)**: nếu `uint32_t *p = (uint32_t *)0x20000000;`, thì `p + 1` KHÔNG PHẢI `0x20000001` mà là **`0x20000004`** (tự động cộng thêm `sizeof(*p) = 4` byte)! Nhầm lẫn số học con trỏ khi tính offset thanh ghi theo byte (`uint8_t *`) vs word (`uint32_t *`) là nguồn gốc hàng loạt lỗi ghi nhầm sang thanh ghi kế bên.'
        ]
      },
      {
        title: 'Chương 2: Giải mã Tuyệt đối Từ khóa `volatile` & So sánh `const volatile`',
        paragraphs: [
          'Trình biên dịch hiện đại (`GCC -O2`) rất thông minh: nếu nó thấy vòng lặp `while (flag == 0) {}` mà bên trong thân vòng lặp không có câu lệnh nào sửa `flag`, nó cho rằng `flag` không bao giờ thay đổi nên tối ưu hóa thành đọc `flag` ĐÚNG 1 LẦN rồi nhảy vào vòng lặp vô hạn `while(1)`! Từ khóa **`volatile`** là lời cảnh báo gửi thẳng cho trình biên dịch: *"Biến/địa chỉ này có thể bị thay đổi bất ngờ bởi thế lực bên ngoài luồng lệnh hiện tại (phần cứng ngoại vi hoặc hàm ngắt ISR) — CẤM giữ bản sao cũ trong thanh ghi CPU, bắt buộc phát lệnh `LDR/STR` thật mỗi lần truy cập!"*',
          'Một tổ hợp cực hay bị hỏi khi phỏng vấn là **`const volatile uint32_t * const reg`**: (1) `volatile`: giá trị có thể tự đổi bởi phần cứng (vd thanh ghi trạng thái `IDR` đọc chân nút nhấn); (2) `const` (bên trái `*`): chương trình C của bạn KHÔNG được phép ghi vào nó (Read-Only Hardware Register); (3) `const` (bên phải `*`): bản thân địa chỉ con trỏ không bao giờ đổi trỏ sang chỗ khác!'
        ]
      },
      {
        title: 'Chương 3: Con trỏ Hàm (Callback) & Tách Lớp Kiến trúc Driver',
        paragraphs: [
          'Trong firmware chuyên nghiệp, bạn không nên gọi thẳng hàm của tầng ứng dụng từ bên trong driver phần cứng (ví dụ không gọi `motor_stop()` trực tiếp bên trong `exti_driver.c`), vì làm thế driver bị dính cứng vào 1 dự án không tái sử dụng được! Thay vào đó, ta dùng **Con trỏ hàm (Function Pointer Callback)**: `typedef void (*btn_cb_t)(uint8_t pin);`. Tầng ứng dụng chỉ cần đăng ký hàm của mình vào driver bằng `btn_register_callback(on_emergency_press);`. Khi có ngắt, driver chỉ kiểm tra `if (s_cb != NULL) s_cb(pin);`!',
          'Cao hơn một bậc, ta gom nhiều con trỏ hàm vào 1 `struct` tạo thành **Interface (giống lập trình hướng đối tượng bằng C thuần)** — ví dụ `i2c_bus_t` chứa `read`/`write`, cho phép driver cảm biến `BME280` chạy nguyên vẹn trên STM32, ESP32, nRF52 và cả môi trường Unit Test trên PC mà không sửa 1 dòng code nào!'
        ]
      }
    ],
    workedExample: 'Khai báo `struct` ánh xạ trực tiếp 6 thanh ghi đầu của `GPIOA` STM32F4 (`0x40020000`, mỗi thanh ghi cách 4 byte): `typedef struct { volatile uint32_t MODER, OTYPER, OSPEEDR, PUPDR, IDR, ODR, BSRR; } gpio_reg_t;` và `#define GPIOA_HW ((gpio_reg_t *)0x40020000UL)`. Kiểm tra: `offsetof(gpio_reg_t, ODR) == 0x14` khớp 100% Reference Manual RM0090!',
    realWorldDebug: 'Code chạy ngon lành ở chế độ Debug (`-O0`), nhưng vừa bật tối ưu Release (`-O2` / `-Os`) thì chương trình treo đứng ở vòng chờ cờ ngắt UART/Timer? 99% do thiếu từ khóa `volatile` cho biến cờ chia sẻ với ISR (hoặc con trỏ thanh ghi)!',
    refs: ['Michael Barr — Introduction to the volatile Keyword', 'C Programming Language (K&R, 2nd Ed.) — Chapter 5: Pointers & Arrays']
  },

  'e1-l7': {
    readMin: 11,
    chapters: [
      {
        title: 'Chương 1: Quy trình 5 Phút "Mổ Xẻ" Datasheet Linh Kiện Mới Không Bao Giờ Bị Ngợp',
        paragraphs: [
          'Một tài liệu Reference Manual STM32 dày 1.700 trang, Datasheet IC nguồn dày 60 trang — đừng bao giờ đọc tuần tự từ trang 1! Kỹ sư chuyên nghiệp luôn soi đúng **6 mục sống còn** theo thứ tự: (1) **Features & Block Diagram** (trang 1–2): xác nhận nguồn cấp, giao tiếp, độ chính xác; (2) **Absolute Maximum Ratings**: ranh giới "chạm là nổ" (ví dụ chân chịu tối đa `VDD + 0.3V`, nhiệt độ mối nối `150°C`); (3) **Recommended Operating Conditions & Electrical Characteristics**: điện áp làm việc, dòng tiêu thụ, `V_IH/V_IL`, `R_DS(on)` tại `3.3V`; (4) **Pinout & Pin Description**: chân nào `FT` (5V-tolerant), chân nào `Bootstrap`, `EN`, `Thermal Pad` nối GND hay nổi?; (5) **Typical Application Circuit & Layout Guidelines**: hãng vẽ sẵn sơ đồ mẫu chuẩn 95% — BẮT BUỘC đọc mục Layout Guidelines!; (6) **Package & Mechanical Drawing**: kiểm tra kích thước chân (mm) để đối chiếu Footprint PCB!'
        ]
      },
      {
        title: 'Chương 2: Phân biệt 4 Loại Tài Liệu Hãng Chip (Datasheet · Reference Manual · Errata · App Note)',
        paragraphs: [
          'Người mới hay nhầm lẫn 4 file này: **Datasheet (~100–200 trang)** chứa thông số điện, sơ đồ chân (Pinout), bảng ánh xạ Alternate Function (`AF0..AF15`) và kích thước vỏ chip; **Reference Manual (~1.000–2.000 trang)** mới là nơi mô tả từng thanh ghi (Register Map), từng bit điều khiển của Clock/Timer/DMA/UART; **Errata Sheet (~20–40 trang)** liệt kê các lỗi phần cứng silicon có thật của hãng chip (ví dụ lỗi treo I2C trên STM32F103!) và cách né bằng phần mềm; **Application Notes (ANxxxx)** là "bí kíp thực chiến" của kỹ sư hãng hướng dẫn thiết kế PCB (`AN4488`), đo ADC chính xác (`AN2834`), hay làm Bootloader (`AN2606`).'
        ]
      },
      {
        title: 'Chương 3: Kỹ năng Đọc Nhanh Sơ Đồ Nguyên Lý (Schematic) Của Người Khác',
        paragraphs: [
          'Khi nhận một bản Schematic 10 trang từ đồng nghiệp, hãy đọc theo **dòng chảy năng lượng và dữ liệu**: (1) Bắt đầu từ **Cổng nguồn vào → Cầu chì/TVS → Buck/LDO** để vẽ nhanh cây điện áp (`24V → 5V → 3.3V_DIG / 3.3V_ANA`); (2) Tìm **Lõi chính (MCU/SoC)**, kiểm tra ngay mạch Reset (`NRST`), `BOOT0`, Thạch anh (`HSE/LSE`) và cổng nạp `SWD`; (3) Lần theo **Net Label** (tên dây) ra các khối ngoại vi (Cảm biến, Truyền thông RS485/CAN, Công suất); (4) Soi ngay các điểm hay sai: hướng Diode, chéo dây `TX–RX`, trở Pull-up I2C, phân cực tụ hóa và giá trị linh kiện DNP (Do Not Populate).'
        ]
      }
    ],
    workedExample: 'Đọc bảng `Pin Definitions` của STM32F407: thấy cột `I/O structure` ghi `FT` (Five-volt Tolerant — nhận an toàn tín hiệu số 5V khi đang cấp nguồn 3.3V) vs `TTa` (3.3V-tolerant only, có nhánh nối trực tiếp vào ADC — cắm 5V là cháy ngay!). Cột `Additional functions` ghi `ADC12_IN5`, cột `Alternate functions` ghi `SPI1_SCK` (AF5).',
    realWorldDebug: 'Viết code UART đúng 100% mà không thấy tín hiệu ra chân `PA9`? Mở Datasheet kiểm tra mục **Alternate Function Mapping**: `USART1_TX` trên STM32F4 là `AF7`, còn trên STM32F0 là `AF1` — gán nhầm số AF là lỗi số 1 khi chuyển giữa các dòng chip!',
    refs: ['STMicroelectronics — STM32F407 Datasheet, RM0090 & Errata Sheet ES0182', 'ST AN4488 — Getting Started with STM32F4xxxx MCU Hardware Development']
  },

  'e1-l8': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Đồng hồ Vạn năng (DMM) — 4 Phép Đo Cứu Mạng Trong Thực Chiến',
        paragraphs: [
          'Đừng bao giờ cắm điện vào một bo mạch mới hàn trước khi đo nguội bằng DMM! **Phép đo 1 — Thông mạch (Continuity / Tiếng bíp):** chập 2 que đo vào `VCC` và `GND` của từng đường nguồn (`5V`, `3.3V`, `1.8V`). Nếu kêu bíp liên tục (`R < 10Ω`) nghĩa là đang ngắn mạch (chập chân IC, hàn ngược tụ Tantalum/Diode) — CẤM cấp điện! **Phép đo 2 — Thang đo Diode:** đo ngược cực (que Đỏ vào GND, que Đen vào chân tín hiệu/nguồn) để kiểm tra tình trạng Diode bảo vệ ESD bên trong IC (`~0.4–0.6V` là chip còn sống; `0.00V` là chết chập; `OL` là hở mạch/đứt chân hàn!).',
          '**Phép đo 3 — Đo Áp DC (Song song):** kẹp chắc que Đen vào điểm GND chuẩn, dò lần lượt `Vin → V_buck → 3.3V → NRST (~3.3V)`. **Phép đo 4 — Đo Dòng DC (Nối tiếp):** phải cắt hở mạch cho dòng chảy xuyên qua đồng hồ (cẩn thận cháy cầu chì 200mA của DMM nếu đo nhầm thang hoặc đo song song nguồn!).'
        ]
      },
      {
        title: 'Chương 2: Máy Hiện Sóng (Oscilloscope) — Trigger, Băng thông, Que đo 10× & Lò xo GND',
        paragraphs: [
          'Đồng hồ vạn năng chỉ cho bạn biết giá trị trung bình chậm (~3 lần/giây), còn **Oscilloscope** là "đôi mắt X-quang" nhìn thấy từng gai nhiễu nanô-giây! Quy tắc vàng chọn máy: muốn nhìn rõ sườn xung vuông tần số `f`, băng thông Oscilloscope nên đạt **`≥ 5× f`** (ví dụ đo xung SPI `20 MHz` nên dùng máy `≥ 100 MHz`). Luôn gạt que đo sang chế độ **`10×`** (và chỉnh trên máy khớp `10×`!): ở chế độ `1×`, tụ ký sinh của cáp đo lên tới `~100 pF` và băng thông tụt xuống chỉ còn `~6 MHz` — chạm vào chân thạch anh là làm ngừng dao động ngay! Còn ở `10×`, tụ tải chỉ `~10–15 pF` và băng thông đạt đủ `100–200 MHz`.',
          'Ba thao tác làm chủ máy hiện sóng: (1) **Trigger (Đồng bộ kích):** chọn `Edge Trigger` (sườn lên/xuống) đặt ngưỡng giữa mức 0 và 1 để đứng yên sóng tuần hoàn, hoặc **`Single Shot`** để "chụp đứng hình" 1 sự kiện xảy ra duy nhất 1 lần (như sụt áp khi bật Motor hoặc gói UART đầu tiên sau Reset!); (2) **AC Coupling:** chặn thành phần DC `3.3V` để phóng to nhìn rõ gợn nhiễu `Ripple 20mVpp` của nguồn Buck!; (3) **Lò xo GND ngắn (Ground Spring):** khi đo gợn nguồn xung hay sườn SPI nhanh, tháo dây kẹp cá sấu dài 15cm (vốn là vòng ăng-ten bắt nhiễu cực mạnh!) và gắn lò xo GND ngắn chạm trực tiếp vào Pad GND tụ kế bên!'
        ]
      },
      {
        title: 'Chương 3: Kỹ thuật Đọc Đúng Sóng Thực Tế & Bẫy Que Đo Nối Đất (Ground Clip Short!)',
        paragraphs: [
          'Cảnh báo an toàn SỐ 1 khi dùng Oscilloscope để bàn cắm điện lưới 220V: **kẹp cá sấu GND của tất cả các kênh CH1/CH2/CH3/CH4 đều được nối chung với nhau và nối thẳng xuống dây tiếp địa (Earth Ground) của ổ cắm điện!** Nếu bạn kẹp dây cá sấu vào cực `+12V` hoặc mạch điện lưới 220V không cách ly để đo hiệu điện thế hai đầu điện trở, dòng ngắn mạch khổng lồ sẽ đánh lửa làm nổ tung que đo và cháy mạch ngay lập tức! Muốn đo áp giữa 2 điểm không nối GND, hãy dùng **phép toán `CH1 − CH2` (Math)** với cả 2 kẹp GND đều móc về GND chuẩn, hoặc dùng **Differential Probe** chuyên dụng!'
        ]
      }
    ],
    workedExample: 'Đo gợn nguồn (Ripple) đường `3.3V` ra của mạch Buck `500 kHz`: (1) Gạt que đo sang `10×`, tháo kẹp cá sấu gắn **lò xo GND ngắn** chạm thẳng 2 đầu tụ `C_out`; (2) Bật kênh CH1 chế độ **AC Coupling** + **Bandwidth Limit 20 MHz**; (3) Chỉnh trục dọc `20 mV/div`, trục ngang `2 µs/div` → thấy ngay sóng răng cưa đều `~18 mVpp` sạch đẹp!',
    realWorldDebug: 'Đo chân thạch anh `8MHz` bằng Oscilloscope thì mạch đang chạy bỗng treo cứng hoặc biên độ sóng yếu xìu? Kiểm tra ngay gạt công tắc trên thân que đo xem có đang để nhầm ở **`1×`** không (tụ 100pF kéo sập dao động thạch anh!), và chuyển sang `10×` đo ở chân `OSC_OUT` (không đo chân `OSC_IN` nhạy tải!).',
    refs: ['Keysight / Tektronix — XYZs of Oscilloscopes (Industry Primer)', 'EEVblog — How Not to Blow Up Your Oscilloscope']
  },

  'e1-l9': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Struct Padding & Memory Alignment — Tại sao `sizeof(struct)` Lớn Hơn Tổng Các Trường?',
        paragraphs: [
          'CPU 32-bit đọc dữ liệu từ SRAM theo từng khối **4 byte (Word-aligned)** nhanh nhất (chỉ 1 chu kỳ Bus). Nếu một biến `uint32_t` nằm ở địa chỉ lẻ (ví dụ `0x20000001`), CPU Cortex-M3/M4 phải tách thành 2 lần đọc bus chậm gấp đôi, còn trên **ARM Cortex-M0** thì lập tức nổ **HardFault**! Do đó trình biên dịch C tự động chèn các byte đệm ẩn (**Padding**) sao cho mọi biến kiểu `N` byte luôn nằm ở địa chỉ chia hết cho `N`, và tổng kích thước `struct` chia hết cho trường lớn nhất!',
          'Ví dụ: `struct { uint8_t a; uint32_t b; uint8_t c; }` có kích thước thật tới **`12 byte`** (1 + 3 padding + 4 + 1 + 3 padding cuối!), lãng phí 50% RAM! Chỉ cần sắp xếp các trường **từ kiểu lớn đến kiểu nhỏ** (`uint32_t b; uint8_t a; uint8_t c;`), kích thước lập tức thu gọn xuống còn **`8 byte`** mà vẫn căn lề hoàn hảo 100%!'
        ]
      },
      {
        title: 'Chương 2: Endianness (Little-Endian vs Big-Endian) & Bẫy Cast Thẳng `struct` Lên Buffer Mạng',
        paragraphs: [
          'Giá trị 32-bit `0x12345678` lưu trong RAM theo 2 thứ tự ngược nhau tùy kiến trúc: **Little-Endian** (ARM Cortex-M, x86 PC — byte thấp nhất `0x78` nằm ở địa chỉ nhỏ nhất: `78 56 34 12`) và **Big-Endian / Network Byte Order** (giao thức TCP/IP, Modbus RTU 16-bit — byte cao nhất `0x12` đi trước: `12 34 56 78`).',
          'Sai lầm kinh điển của lập trình viên mới là dùng `__attribute__((packed))` rồi ép kiểu thẳng buffer nhận từ UART: `pkt_t *p = (pkt_t *)rx_buf;`. Cách làm này chứa 3 rủi ro nghiêm trọng: (1) Mất căn lề Alignment làm nổ HardFault trên Cortex-M0 hoặc sinh mã máy chậm; (2) Sai hoàn toàn nếu bên kia dùng Endianness ngược lại; (3) Khó kiểm soát lỗi thiếu byte (Buffer Over-read). Chuẩn công nghiệp: viết 2 hàm **Serialization / Deserialization** tường minh dịch từng byte (`buf[0] << 8 | buf[1]`) — an toàn, chạy mọi CPU, miễn nhiễm Padding & Endianness!'
        ]
      },
      {
        title: 'Chương 3: Union & Bit-Field — Khi Nào Nên Dùng, Khi Nào Cần Tránh?',
        paragraphs: [
          '`union` cho phép nhiều kiểu dữ liệu dùng chung một vùng nhớ vật lý (ví dụ lưu payload của nhiều loại gói tin khác nhau trong cùng một sự kiện FSM để tiết kiệm RAM!). Còn **Bit-field** (`uint32_t mode : 2;`) trông gọn gàng nhưng **thứ tự bit (LSB-first hay MSB-first) phụ thuộc Compiler**, vì vậy tuyệt đối không dùng Bit-field để định nghĩa khung giao thức truyền thông giữa các thiết bị khác nhau — hãy dùng phép toán Bitwise chuẩn (`<<`, `>>`, `&`, `|`)!'
        ]
      }
    ],
    workedExample: 'Đóng gói khung cảm biến chuẩn Big-Endian 7 byte (`[SOF=0xAA][Temp_x100: int16][Press: uint32]`) KHÔNG bị lỗi Padding/Endian: `buf[0] = 0xAA; buf[1] = (uint8_t)(t >> 8); buf[2] = (uint8_t)(t & 0xFF); buf[3] = (uint8_t)(p >> 24); ... buf[6] = (uint8_t)(p & 0xFF);` — chạy giống hệt nhau trên STM32, ESP32, Linux ARM và Windows x86!',
    realWorldDebug: 'Gửi `struct` 9 byte từ STM32 sang Python trên PC bằng `struct.unpack("<BHBf", data)` nhưng các giá trị sau trường đầu bị lệch sai hoàn toàn? Dùng `sizeof()` kiểm tra trên STM32 sẽ thấy Compiler đã tự độn thêm 1–3 byte Padding thành 12 byte! Hãy dùng hàm serialize từng byte tường minh thay vì gửi raw `struct`!',
    refs: ['Eric S. Raymond — The Lost Art of Structure Packing', 'ISO C11 & ARM Cortex-M0/M4 Unaligned Data Access Rules']
  },

  'e1-l10': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: 3 Ý nghĩa Khác Nhau của Từ khóa `static` & Quản trị Scope Với `extern`',
        paragraphs: [
          'Trong C Nhúng, `static` là công cụ đóng gói (Encapsulation) mạnh nhất giúp mã nguồn sạch và không bị đụng tên biến giữa hàng chục file `.c`: (1) **`static` trên biến cục bộ trong hàm:** biến KHÔNG nằm trên Stack (không bị hủy khi thoát hàm!) mà nằm cố định trong vùng `.data`/`.bss` của SRAM, chỉ khởi tạo đúng 1 lần duy nhất và giữ nguyên giá trị giữa các lần gọi hàm; (2) **`static` trên biến toàn cục hoặc hàm (ở ngoài hàm):** giới hạn phạm vi nhìn thấy CHỈ trong đúng file `.c` hiện tại (Internal Linkage — biến/hàm riêng tư của module); (3) Ngược lại, **`extern`** chỉ là lời *khai báo* (không cấp phát thêm bộ nhớ!) báo cho Compiler biết biến này đã được *định nghĩa* ở một file `.c` khác và Linker sẽ nối chúng lại!',
          'Quy tắc vàng tổ chức header `.h`: **KHÔNG BAO GIỜ định nghĩa biến trong file `.h`** (sẽ gây lỗi Linker `multiple definition` khi nhiều file `.c` cùng `#include`). Chỉ đặt `extern` trong `.h` và định nghĩa duy nhất 1 lần trong `.c`!'
        ]
      },
      {
        title: 'Chương 2: Giải phẫu 5 Vùng Bộ Nhớ Flash & SRAM Khi Chương Trình Chạy Thật',
        paragraphs: [
          'Trên vi điều khiển có 2 loại bộ nhớ vật lý hoàn toàn khác nhau: **Flash (ROM — lớn, ví dụ 64KB–1MB, không mất khi tắt nguồn, chỉ đọc nhanh, ghi chậm theo trang)** và **SRAM (nhỏ, ví dụ 20KB–128KB, mất sạch khi tắt nguồn, đọc/ghi cực nhanh)**. Bảng phân bổ: (1) **`.text`** (mã máy) và **`.rodata`** (hằng số `const`, chuỗi ký tự `"Hello"`, bảng Font/LUT) nằm 100% trên **Flash**; (2) **`.data`** (biến global/`static` khởi tạo khác 0) chiếm chỗ ở **CẢ Flash lẫn SRAM**; (3) **`.bss`** (biến global/`static` bằng 0 hoặc chưa khởi tạo) chỉ chiếm **SRAM**; (4) **Heap** (vùng `malloc/free`) mọc từ dưới lên; (5) **Stack** (biến cục bộ, tham số hàm, địa chỉ trả về `LR`, khung ngắt ISR) mọc từ **đỉnh SRAM xuống dưới**!'
        ]
      },
      {
        title: 'Chương 3: Tại sao Ngành Nhúng Rất Hạn Chế `malloc()` (Heap) & Cách Phòng Chống Stack Overflow',
        paragraphs: [
          'Nếu gọi `malloc()` và `free()` liên tục với các kích thước khác nhau trên thiết bị chạy 24/7 suốt 5 năm không tắt, bộ nhớ Heap sẽ bị **phân mảnh (Heap Fragmentation)**: tổng dung lượng trống còn 8KB nhưng bị cắt vụn thành hàng trăm mảnh 100 byte nên khi xin 1 khối 512 byte vẫn trả về `NULL` làm treo sản phẩm! Vì vậy chuẩn công nghiệp (MISRA-C / hàng không / ô tô) ưu tiên **cấp phát tĩnh (Static Allocation)** hoặc **Fixed-Size Memory Pool** lúc khởi động.',
          'Với **Stack**, kẻ thù lớn nhất là: (1) Đệ quy sâu hoặc đệ quy vô hạn; (2) Khai báo mảng cục bộ lớn trong hàm (`uint8_t img[4096];` — hãy chuyển sang `static` hoặc cấp phát từ Pool!); (3) Gọi `printf()`/`snprintf()` (riêng `printf` số thực có thể nuốt 1–2KB Stack!). Khi Stack tràn xuống đè lên vùng `.bss`/Heap, lỗi xảy ra cực kỳ khó đoán!'
        ]
      }
    ],
    workedExample: 'So sánh RAM tốn khi khai báo bảng Font LCD `4096 byte`: Nếu viết `uint8_t font_8x16[4096] = { ... };` → mất ngay **4KB Flash + 4KB SRAM** (trên STM32F103 chỉ có 20KB RAM là mất 20% RAM oan uổng!). Chỉ cần thêm 1 từ khóa **`static const uint8_t font_8x16[4096] = { ... };`** → Linker đưa hẳn vào `.rodata` trên Flash, tốn **0 byte SRAM**!',
    realWorldDebug: 'Chương trình tự nhiên bị đổi giá trị các biến toàn cục ở cuối vùng `.bss` dù không có dòng code nào đụng vào chúng? 90% là **Stack Overflow** (Stack mọc từ đỉnh SRAM xuống đã đâm thủng vào vùng `.bss` hoặc mảng toàn cục bị ghi vượt chỉ số)! Kiểm tra ngay bằng cách tô mẫu `0xA5A5A5A5` toàn bộ vùng Stack lúc khởi động và xem điểm sâu nhất bị ghi đè.',
    refs: ['Elecia White — Making Embedded Systems (O\'Reilly), Chapter 6: Memory', 'GNU ARM Embedded Toolchain — Linker Map File Analysis']
  },

  'e1-l11': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Hai Quy tắc Vàng Phân Tích Mọi Mạch Op-Amp Hồi Tiếp Âm',
        paragraphs: [
          'Đừng học vẹt công thức hàng chục mạch Op-Amp — chỉ cần nhớ đúng **2 quy tắc vàng** khi Op-Amp có nhánh hồi tiếp âm (từ `Vout` quay về chân đảo `V−`): (1) **Dòng vào 2 chân input bằng 0 (`I+ = I− ≈ 0A`)** vì trở kháng vào cực lớn (`MΩ–TΩ`); (2) **Ngắn mạch ảo (`V+ ≈ V−`)**: vì độ lợi vòng hở của Op-Amp cực lớn (`100.000×`), chỉ cần chênh lệch vài micro-volt là ngõ ra tự kéo ngay để ghì `V−` bám sát `V+`!',
          'Từ 2 quy tắc này bạn tự chứng minh được mọi mạch trong 10 giây: **Voltage Follower / Buffer** (`Vout = Vin`, biến nguồn trở kháng cao thành trở kháng siêu thấp nuôi ADC!); **Non-Inverting Amp** (`Vout = Vin × (1 + R2/R1)`); **Inverting Amp** (`Vout = −Vin × R2/R1`, cần nguồn đôi hoặc điểm tựa ảo `Vcc/2`); và **Differential Amp** (khuếch đại hiệu điện áp 2 đầu trở Shunt đo dòng!).'
        ]
      },
      {
        title: 'Chương 2: 4 Bẫy Thực Tế Khi Dùng Op-Amp Nguồn Đơn `3.3V / 5V`',
        paragraphs: [
          'Op-Amp trên giấy là lý tưởng, nhưng trên mạch thật 3.3V có 4 giới hạn sống còn phải tra Datasheet: (1) **Rail-to-Rail Output (RRO) & Input (RRI):** `LM358` cổ điển chỉ lên tối đa `Vcc − 1.5V` (`= 1.8V` khi chạy `3.3V`!), nên bắt buộc chọn họ Rail-to-Rail (`MCP6002`, `LMV358`, `OPA333`) cho mạch `3.3V`; (2) **Input Offset Voltage (`V_os`):** điện áp lệch nội `2mV` nhân với Gain `100×` tạo ngay sai số `200mV` → đo Shunt/Loadcell bắt buộc chọn **Zero-Drift Op-Amp** (`V_os < 10µV`) hoặc IC đo dòng chuyên dụng (`INA180`, `INA219`); (3) **GBWP (Gain-Bandwidth Product):** băng thông thực tế bị chia cho Gain (`f_3dB = GBWP / Gain`), cần chọn `GBWP ≥ 10 × Gain × f_sig`; (4) **Khóa kênh Op-Amp thừa:** kênh không dùng trong chip kép CẤM để hở — phải nối thành Buffer (`Vout → V−`) và nối `V+` vào `Vcc/2`!'
        ]
      },
      {
        title: 'Chương 3: Bộ So sánh (Comparator) & Thiết kế Độ Trễ 2 Ngưỡng (Hysteresis — Schmitt Trigger)',
        paragraphs: [
          'Khi cần phát hiện vượt ngưỡng (như cắt quá dòng, phát hiện quá nhiệt, chuyển sóng sin thành xung vuông vào Timer), **KHÔNG dùng Op-Amp** mà dùng IC **Comparator chuyên dụng** (`LM393`, `TLV3201`) vì chuyển mạch nhanh vài chục ns và không bị dính bão hòa tầng ra. Lưu ý `LM393` có ngõ ra **Open-Collector** nên bắt buộc gắn trở Pull-up (`4.7kΩ – 10kΩ`) lên `3.3V`!',
          'Nếu tín hiệu cảm biến có nhiễu `±10mV` đi chậm qua ngưỡng `2.0V`, Comparator thường sẽ nhấp nháy `0-1-0-1` hàng chục lần làm hỏng Relay/đếm sai ngắt! Giải pháp là gắn 1 điện trở **hồi tiếp DƯƠNG (`R_fb`) từ `Vout` quay về chân `(+)`** tạo thành **Schmitt Trigger**: khi `Vout = HIGH`, ngưỡng chuyển dịch lên cao (`V_TH = 2.1V`); khi `Vout = LOW`, ngưỡng tụt xuống thấp (`V_TL = 1.9V`). Khoảng trễ `V_hys = 0.2V` lớn hơn biên độ nhiễu nên ngõ ra chuyển mạch dứt khoát 1 lần duy nhất!'
        ]
      }
    ],
    workedExample: 'Khuếch đại tín hiệu Shunt `0.05Ω` đo dòng `0..2A` (`V_shunt = 0..100mV`) vào ADC STM32 (`0..3.0V`): cần `Gain = 30`. Chọn Op-Amp Zero-Drift Rail-to-Rail `OPA333` (`V_os = 10µV`), mạch Non-Inverting với `R1 = 1kΩ (1%)`, `R2 = 28.7kΩ (1%)` → `Gain = 29.7`, `Vout_max = 2.97V`. Sai số tối đa do `V_os` chỉ là `10µV × 29.7 = 0.3 mV` (nhỏ hơn 0.4 LSB của ADC 12-bit!).',
    realWorldDebug: 'Mạch khuếch đại Op-Amp chạy nguồn đơn 3.3V đo đầu vào `0mV` nhưng ngõ ra vẫn treo ở `~30mV` không chịu về 0V? Ngay cả Op-Amp "Rail-to-Rail" cũng không kéo sát tuyệt đối xuống `0.000V` (thường dừng ở `10–30mV`)! Khi đo dòng sát 0A, hãy cấp thêm áp dịch nền nhỏ (ví dụ `100mV` offset) hoặc hiệu chuẩn điểm 0 (Zero Calibration) trong Firmware!',
    refs: ['Horowitz & Hill — The Art of Electronics (3rd Ed.), Ch. 4: Operational Amplifiers', 'Texas Instruments — Op Amps for Everyone (SLOD006B)']
  },

  'e1-l12': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Cấu tạo Cổng CMOS & Công thức Công suất Động `P = α · C · V² · f`',
        paragraphs: [
          'Mọi con chip số hiện đại đều xây từ cặp transistor **P-MOS (mạng kéo lên VDD)** và **N-MOS (mạng kéo xuống GND)**. Ở trạng thái ổn định 0 hoặc 1, một bên mở và một bên đóng ngắt hoàn toàn nên dòng DC chảy thẳng từ VDD xuống GND gần như bằng 0! Toàn bộ năng lượng của vi điều khiển chủ yếu tiêu tốn vào thời điểm **chuyển mức 0 ↔ 1**: vừa để nạp/xả điện dung ký sinh `C_load` của các cổng kế tiếp (`P_dyn = α · C_load · V_DD² · f`), vừa tạo xung dòng xuyên ngắn (Crowbar Current) lúc cả 2 transistor cùng hé mở quanh điện áp `V_DD/2`.',
          'Nhìn vào công thức `V_DD²`, bạn hiểu ngay hai nguyên lý thiết kế hệ thống: (1) Giảm điện áp lõi từ `3.3V` xuống `1.8V` giảm công suất động tới `(3.3/1.8)² = 3.36` lần!; (2) Nếu để hở (Floating) chân Input CMOS, điện áp trôi về đúng vùng `V_DD/2` khiến cả P-MOS và N-MOS mở thông liên tục — đốt dòng hàng chục mA và phá hỏng hoàn toàn chế độ tiết kiệm pin!'
        ]
      },
      {
        title: 'Chương 2: Ngưỡng Mức Logic (`V_OH / V_OL / V_IH / V_IL`) & Biên Chống Nhiễu (Noise Margin)',
        paragraphs: [
          'Để 2 con chip hiểu đúng bit `0` và `1` của nhau trong môi trường nhiều nhiễu, bắt buộc thỏa mãn 2 bất đẳng thức: **Biên nhiễu mức cao `NM_H = V_OH(min) − V_IH(min) > 0`** và **Biên nhiễu mức thấp `NM_L = V_IL(max) − V_OL(max) > 0`** (thực tế nên `≥ 0.4V`).',
          'Đây là lý do tại sao nối chân STM32 `3.3V` (`V_OH ≈ 3.1V`) vào họ IC `74HC` chạy `5V` (`V_IH = 0.7 × 5V = 3.5V`) sẽ có `NM_H = -0.4V` (chập chờn không ổn định!). Chỉ cần đổi sang họ **`74HCT` / `74AHCT`** (chữ **T** = TTL compatible, có `V_IH = 2.0V` cố định!), ta lập tức có `NM_H = 3.1 − 2.0 = +1.1V` siêu vững chắc!'
        ]
      },
      {
        title: 'Chương 3: Setup Time, Hold Time & Đồng bộ 2 Flip-Flop Chống Metastability',
        paragraphs: [
          'Mọi thanh ghi và bộ nhớ trong CPU/FPGA hoạt động theo cạnh xung Clock (D-Flip-Flop). Dữ liệu tại chân `D` phải đứng yên ít nhất **`t_setup`** trước cạnh lên Clock và giữ nguyên ít nhất **`t_hold`** sau cạnh lên Clock. Nếu vi phạm Setup Time (mạch tổ hợp quá dài), ta có thể hạ tần số Clock để cứu; nhưng nếu vi phạm **Hold Time**, mạch hỏng ở MỌI tần số!',
          'Khi đưa một tín hiệu bất đồng bộ từ bên ngoài (nút nhấn, cảm biến, chân ngắt `EXTI`) vào miền xung nhịp nội của MCU/FPGA, có xác suất nó đổi trạng thái đúng khe cấm `[t_setup, t_hold]` làm Flip-Flop rơi vào trạng thái **Metastability** (lơ lửng giữa 0 và 1 rồi ngã ngẫu nhiên sau đó!). Vi điều khiển hiện đại tự trang bị (và trong FPGA bạn bắt buộc tự viết) **bộ đồng bộ 2 tầng Flip-Flop nối tiếp (2-FF Synchronizer)** để FF1 có trọn 1 chu kỳ xung nhịp ổn định hoàn toàn trước khi FF2 chốt vào mạch logic nội!'
        ]
      }
    ],
    workedExample: 'Kiểm tra ghép nối STM32 `3.3V` (`V_OH_min = 2.9V`, `V_OL_max = 0.4V`) kích dải LED WS2812B `5V` (`V_IH_min = 3.5V`) qua 1 cổng đệm `74AHCT1G125` cấp nguồn `5V` (`V_IH = 2.0V`, `V_IL = 0.8V`, `V_OH = 4.9V`): (1) Tầng 1 STM32 → 74AHCT: `NM_H = 2.9 − 2.0 = +0.9V`, `NM_L = 0.8 − 0.4 = +0.4V` (Đạt!); (2) Tầng 2 74AHCT → WS2812B: `NM_H = 4.9 − 3.5 = +1.4V` (Hoàn hảo!).',
    realWorldDebug: 'Mạch LED WS2812B cấp 5V nối thẳng chân `PA7` STM32 3.3V lúc chạy bình thường trên bàn nhưng khi dây dài 30cm hoặc nguồn hơi sụt xuống 4.8V lại nháy loạn màu cầu vồng? Đó chính là vi phạm `V_IH = 0.7 × V_DD`! Chèn 1 IC đệm `74AHCT1G125` (giá ~2.000đ) trị dứt điểm 100%!',
    refs: ['David & Sarah Harris — Digital Design and Computer Architecture (ARM Edition)', 'ST AN4899 — STM32 GPIO Hardware Settings']
  },

  'e1-l13': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Biểu diễn Bù 2 (Two\'s Complement) & Bí mật Phép Trừ Trên Silicon',
        paragraphs: [
          'CPU không chế tạo 2 mạch cộng và trừ tách biệt — nó dùng đúng 1 bộ cộng nhị phân duy nhất cho cả số âm và dương nhờ biểu diễn **Bù 2**: bit cao nhất (MSB) mang trọng số âm (`-2^(N-1)`). Do đó trên `int8_t`, `0x7F = +127`, `0x00 = 0`, `0xFF = -1`, và `0x80 = -128` (không đối xứng: có `-128` nhưng không có `+128`!). Quy tắc đổi dấu: **`-x = (~x) + 1`**.',
          'Hiểu Bù 2 giúp bạn né ngay lỗi kinh điển khi lấy trị tuyệt đối: `abs(-128)` trên `int8_t` (hoặc `abs(INT32_MIN)`) vẫn cho ra số âm do tràn dương! Luôn ép kiểu lên độ rộng lớn hơn hoặc kẹp ngưỡng trước khi tính toán.'
        ]
      },
      {
        title: 'Chương 2: Unsigned Wrap-around (Hợp chuẩn) vs Signed Overflow (Undefined Behavior) & Integer Promotion',
        paragraphs: [
          'Chuẩn ISO C phân biệt cực gắt hai loại tràn số: (1) **Unsigned Overflow** (`uint32_t`) được định nghĩa toán học rõ ràng là **quay vòng modulo `2^N`**. Nhờ tính chất vàng này, biểu thức kiểm tra hết giờ **`(uint32_t)(now - start) >= timeout`** luôn cho kết quả CHÍNH XÁC TUYỆT ĐỐI ngay cả đúng thời điểm `HAL_GetTick()` quay vòng từ `0xFFFFFFFF` về `0x00000000` sau 49.7 ngày chạy liên tục!; (2) Ngược lại, **Signed Overflow** (`int32_t`) là **Undefined Behavior (UB)** — ở mức tối ưu `-O2`, GCC có quyền giả định số có dấu không bao giờ tràn và xóa bỏ luôn nhánh kiểm tra tràn của bạn!',
          'Cạm bẫy thứ hai là **Integer Promotion & Usual Arithmetic Conversion**: mọi phép tính trên `uint8_t`/`int16_t` đều tự nâng ngầm lên `int`, và khi trộn `int` với `unsigned int` cùng cỡ (như `int a = -1; uint32_t b = 1; if (a < b)`), `a` bị ép sang `unsigned` thành `4.29 tỷ` khiến `a < b` thành **FALSE**! Luôn bật cờ `-Wsign-compare -Wconversion` để GCC cảnh báo ngay!'
        ]
      },
      {
        title: 'Chương 3: Số Dấu Phẩy Tĩnh (Fixed-Point Q15/Q31) & Phép Toán Bão Hòa (Saturation)',
        paragraphs: [
          'Trên MCU không có FPU phần cứng (`Cortex-M0/M0+/M3`), mỗi phép nhân/chia `float` phải gọi hàm thư viện mềm tốn 50–200 chu kỳ và kéo theo ~8–12KB Flash! Kỹ thuật **Fixed-Point (`Qm.n`)** đặt dấu phẩy thập phân cố định bằng cách nhân toàn bộ giá trị thực với `2^n` (ví dụ `Q15` dùng `int16_t` nhân `32768` để biểu diễn `[-1.0, +0.99997]`). Phép cộng 2 số `Q15` chỉ là phép cộng nguyên 1 chu kỳ; phép nhân 2 số `Q15` tạo ra `Q30` (32-bit), cộng thêm `1 << 14` để làm tròn rồi dịch phải `>> 15` về lại `Q15`!',
          'Trong điều khiển động cơ, âm thanh và lọc số, BẮT BUỘC đi kèm **Saturation (Kẹp đỉnh)**: nếu kết quả vượt `+32767` thì giữ ở `+32767` (tuyệt đối không để quay vòng thành `-32768` làm động cơ giật đảo chiều đột ngột!). ARM Cortex-M4 có sẵn lệnh phần cứng 1 chu kỳ `__SSAT(val, 16)`!'
        ]
      }
    ],
    workedExample: 'Viết bộ lọc mượt số nguyên EMA (`alpha = 1/8 = 0.125`) cho cảm biến ADC 12-bit KHÔNG dùng `float`: Giữ biến tích lũy dịch trái 3 bit (`acc` lưu `8 × y`). Mỗi mẫu mới `x`: `acc = acc - (acc >> 3) + x; uint16_t y = (uint16_t)((acc + 4U) >> 3);` — chỉ tốn 4 lệnh máy đơn chu kỳ, 0 byte thư viện `float`, không bị sai số mất phần lẻ như `(7*y + x) >> 3`!',
    realWorldDebug: 'Thiết bị IoT chạy hoàn hảo trong phòng test suốt 1 tháng, tới ngày thứ 50 đồng loạt bị treo đứng toàn bộ mạng lưới? Kiểm tra ngay xem code có viết `if (HAL_GetTick() >= next_time)` (lỗi tràn 32-bit sau `2^32 ms = 49.7 ngày`!) thay vì `(uint32_t)(HAL_GetTick() - start_time) >= interval` hay không!',
    refs: ['ISO/IEC 9899 (C11) — Integer Conversions & Undefined Behavior', 'ARM CMSIS-DSP Fixed-Point Q15/Q31 Guide']
  },

  'e1-l14': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Hành trình 4 Trạm Từ Code C Tới Tệp Nạp `.bin / .hex`',
        paragraphs: [
          'Khi bạn bấm nút Build trên IDE hay chạy `make`, chuỗi công cụ `arm-none-eabi-gcc` thực hiện 4 bước rõ ràng: (1) **Preprocessor (`-E`)**: thay thế toàn bộ `#include`, `#define`, `#ifdef` thành 1 file C thuần túy; (2) **Compiler (`-S`)**: kiểm tra cú pháp, tối ưu hóa (`-O0/-Os/-O2`) và dịch thành mã hợp ngữ ARM Thumb-2 (`.s`); (3) **Assembler (`-c`)**: dịch `.s` thành mã máy đối tượng relocatable (`.o`) — lúc này các hàm/biến chưa có địa chỉ cố định; (4) **Linker (`arm-none-eabi-ld`)**: gom toàn bộ file `.o` + thư viện (`libc`, `libm`), đọc **Linker Script (`.ld`)** để phân chia từng vùng vào đúng địa chỉ Flash/RAM, xuất ra file **`.elf`** (chứa đầy đủ mã máy + thông tin gỡ lỗi DWARF) và **`.map`** (bản đồ từng hàm/biến). Cuối cùng `objcopy` rút mã máy thuần từ `.elf` sang `.bin`/`.hex` để nạp xuống chip!'
        ]
      },
      {
        title: 'Chương 2: Giải phẫu File Linker Script (`.ld`) — `MEMORY`, `SECTIONS`, `VMA` vs `LMA`',
        paragraphs: [
          'Mọi file `.ld` đều có 2 khối cốt lõi: khối **`MEMORY`** khai báo kích thước vật lý của Flash (`ORIGIN = 0x08000000, LENGTH = 512K`) và SRAM (`ORIGIN = 0x20000000, LENGTH = 128K`); khối **`SECTIONS`** ra lệnh cho Linker đặt `.isr_vector` ngay đầu Flash, tiếp theo là `.text` và `.rodata`.',
          'Điểm quan trọng nhất cần hiểu sâu là khái niệm **`LMA` (Load Memory Address — nơi lưu trên Flash khi nạp)** vs **`VMA` (Virtual/Runtime Memory Address — nơi CPU truy cập lúc chạy thật)**. Vùng `.data` (biến toàn cục khởi tạo khác 0, như `int baud = 115200;`) có chỉ thị `.data : { ... } >RAM AT> FLASH` — nghĩa là giá trị `115200` được cất trong Flash (`_sidata`) để không mất khi rút điện, nhưng toàn bộ lệnh máy đều tham chiếu tới địa chỉ của nó trong RAM (`_sdata.._edata`)! Linker tự xuất các biểu tượng mốc địa chỉ (`_estack`, `_sidata`, `_sdata`, `_edata`, `_sbss`, `_ebss`) cho Startup Code sử dụng.'
        ]
      },
      {
        title: 'Chương 3: Điều Gì Thực Sự Chạy Trước `main()`? Giải phẫu `Reset_Handler`',
        paragraphs: [
          'Ngay khi nguồn `3.3V` ổn định, lõi ARM Cortex-M **KHÔNG nhảy vào `main()`**! Phần cứng đọc 4 byte đầu tại `0x0800_0000` nạp vào con trỏ ngăn xếp `MSP` (`_estack`), rồi đọc 4 byte tại `0x0800_0004` nhảy tới **`Reset_Handler`** (thường viết trong `startup_stm32xxxx.s`). Chính `Reset_Handler` làm 4 việc sống còn: (1) Vòng lặp copy từng Word `.data` từ Flash (`_sidata`) sang SRAM (`_sdata → _edata`); (2) Vòng lặp ghi `0` toàn bộ vùng `.bss` (`_sbss → _ebss`) để biến toàn cục chưa khởi tạo đảm bảo bằng `0` theo chuẩn C; (3) Gọi `SystemInit()` bật FPU & cấu hình Vector Table; (4) Gọi `__libc_init_array()` rồi mới nhảy vào **`main()`**!'
        ]
      }
    ],
    workedExample: 'Phân tích file `.ld` khi tạo vùng đệm DMA không dùng Cache trên STM32H7 (`SRAM_D2` tại `0x30000000`): (1) Thêm `RAM_D2 (xrw) : ORIGIN = 0x30000000, LENGTH = 32K` vào khối `MEMORY`; (2) Thêm section `.dma_sec (NOLOAD) : { *(.dma_sec*) } >RAM_D2` (từ khóa `NOLOAD` báo Linker không nhồi 32KB số 0 vào file `.bin`!); (3) Trong C gắn `__attribute__((section(".dma_sec"))) uint8_t rx_buf[512];`!',
    realWorldDebug: 'Build firmware thành công nhưng file `.bin` bỗng phình to khủng khiếp lên 500MB dù code chỉ có 20KB? Thủ phạm kinh điển: bạn khai báo thêm 1 section ở địa chỉ RAM/Flash ngoài (`0x90000000`) mà quên từ khóa **`(NOLOAD)`**, khiến `objcopy -O binary` điền hàng trăm MB số `0x00` lấp khoảng trống giữa `0x08000000` và `0x90000000`!',
    refs: ['GNU Binutils — LD Linker Script Documentation', 'Memfault Interrupt — From Zero to main(): Bare Metal C & Linker Scripts']
  }
});
