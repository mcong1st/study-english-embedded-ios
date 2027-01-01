window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_TEXTBOOK = window.LexiApp.EMBEDDED_TEXTBOOK || {};

/* Giáo trình Chuyên sâu Toàn tập — Chặng E2 (15/15 bài: Kiến trúc ARM Cortex-M & Ngoại vi STM32) */
Object.assign(window.LexiApp.EMBEDDED_TEXTBOOK, {
  'e2-l1': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Harvard, Pipeline 3 Tầng & Bản đồ 4GB Thống nhất của ARM Cortex-M',
        paragraphs: [
          'Khác với kiến trúc Von Neumann cũ (dùng chung 1 bus cho cả lệnh và dữ liệu), lõi ARM Cortex-M3/M4/M7 áp dụng **kiến trúc Harvard sửa đổi** với 3 tuyến bus độc lập: **`I-Code Bus`** (đọc mã lệnh từ Flash), **`D-Code Bus`** (đọc bảng hằng `.rodata` từ Flash) và **`System Bus`** (đọc/ghi SRAM & thanh ghi ngoại vi). Kết hợp **Pipeline 3 tầng (Fetch → Decode → Execute)**, CPU vừa thực thi lệnh #1, vừa giải mã lệnh #2 và tải trước lệnh #3 trong cùng 1 chu kỳ xung nhịp!',
          'Mọi vi điều khiển Cortex-M từ mọi hãng (ST, NXP, TI, Nordic, Microchip) đều tuân theo một **Bản đồ Bộ nhớ 4GB (`0x0000_0000 → 0xFFFF_FFFF`) cố định**: `0x0000_0000` (Code/Flash, ánh xạ alias từ `0x0800_0000` trên STM32), `0x2000_0000` (SRAM), `0x4000_0000` (Peripherals AHB/APB), và `0xE000_0000` (Private Peripheral Bus chứa **NVIC, SysTick, SCB, DWT, MPU** của chính lõi ARM). Hiểu sâu 1 chip STM32 nghĩa là bạn đã làm chủ 80% mọi chip ARM Cortex-M khác trên thị trường!'
        ]
      },
      {
        title: 'Chương 2: Bộ 16 Thanh ghi Lõi (`R0–R15`) & Thanh ghi Trạng thái `xPSR`',
        paragraphs: [
          'Bên trong lõi CPU có 16 thanh ghi 32-bit siêu tốc: **`R0–R3`** truyền 4 tham số đầu tiên của hàm và nhận giá trị trả về; **`R4–R11`** lưu biến cục bộ dài hạn (Callee-Saved); **`R12` (`IP`)** là thanh ghi nháp; **`R13` (`SP`)** là con trỏ ngăn xếp gồm 2 bản độc lập **`MSP`** (cho Main/ISR) và **`PSP`** (cho RTOS Task); **`R14` (`LR` — Link Register)** lưu địa chỉ quay về khi gọi hàm con (`BL`) hoặc mã `EXC_RETURN` khi đang ở trong ngắt; **`R15` (`PC` — Program Counter)** trỏ tới lệnh đang thực thi!',
          'Thanh ghi đặc biệt **`xPSR`** gộp 3 phần: `APSR` (cờ toán học `N, Z, C, V` dùng cho lệnh rẽ nhánh `if/else`), `IPSR` (lưu mã số ngắt hiện đang chạy — bằng `0` nghĩa là đang ở Thread Mode bình thường!), và `EPSR` (bit `T` luôn phải bằng `1` vì Cortex-M CHỈ chạy tập lệnh **Thumb / Thumb-2**, nếu nhảy tới địa chỉ chẵn có bit `0 = 0` sẽ nổ `UsageFault` ngay!).'
        ]
      },
      {
        title: 'Chương 3: Cơ chế Bus Matrix & Hai Chế độ Hoạt động (Thread vs Handler Mode)',
        paragraphs: [
          'Cầu nối giữa CPU, DMA và bộ nhớ gọi là **AHB Bus Matrix** (ma trận chuyển mạch đa tuyến). Nhờ Bus Matrix, lõi CPU có thể đọc mã lệnh từ Flash trên Bus 1 trong lúc DMA đang đổ dữ liệu từ ADC vào SRAM1 trên Bus 2 hoàn toàn **song song không ai phải chờ ai**! Lõi Cortex-M cũng tách bạch **Thread Mode** (chạy code chính/Task, có thể hạn chế quyền Unprivileged để bảo vệ hệ thống bằng MPU) và **Handler Mode** (chạy mọi ngoại lệ/ngắt ISR, luôn có toàn quyền Privileged và dùng `MSP`).'
        ]
      }
    ],
    workedExample: 'Kiểm tra 8 byte đầu tiên của file `firmware.bin` STM32F407: `00 00 02 20 89 01 00 08` (Little-Endian) → Word 0 = `0x20020000` (đỉnh 128KB SRAM nạp vào `MSP`), Word 1 = `0x08000189` (địa chỉ thật của `Reset_Handler` là `0x08000188`, cộng `+1` ở bit 0 để giữ bit Thumb `T=1`!).',
    realWorldDebug: 'Viết Bootloader nhảy sang App bằng `((void (*)(void))app_addr)()` rồi chip nổ ngay HardFault (`INVSTATE` trong `CFSR`)? Kiểm tra xem bạn đã đọc con trỏ `Reset_Handler` tại `*(uint32_t *)(APP_BASE + 4)` (có sẵn bit 0 = 1) chưa, hay lại nhảy nhầm thẳng vào `APP_BASE` (vốn là giá trị đỉnh Stack `0x20020000`!)!',
    refs: ['Joseph Yiu — The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors (Ch. 2–5)', 'ARMv7-M Architecture Reference Manual (DDI 0403E)']
  },

  'e2-l2': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Cây Xung Nhịp (Clock Tree — RCC) & Tại Sao Phải Cấp Clock Từng Ngoại Vi',
        paragraphs: [
          'Mọi vi điều khiển hiện đại đều có nhiều nguồn xung: **`HSI`** (mạch dao động RC nội `8/16 MHz` — khởi động tức thì trong vài µs, không cần linh kiện ngoài, nhưng sai số `±1–2%` theo nhiệt độ nên dễ lệch baudrate UART cao hoặc không chạy được USB/CAN chuẩn!); **`HSE`** (thạch anh thạch anh ngoài `8/12/25 MHz` — sai số siêu nhỏ `±10–50 ppm`, BẮT BUỘC cho USB, CAN, Ethernet, RF!); **`LSI` (`~32 kHz`)** nuôi Watchdog độc lập `IWDG`; và **`LSE` (`32.768 kHz = 2^15 Hz`)** nuôi đồng hồ thời gian thực `RTC` chạy chính xác từng giây suốt nhiều năm!',
          'Mặc định lúc mới Reset, STM32 tắt toàn bộ Clock vào các ngoại vi GPIO/UART/Timer để tiết kiệm điện! **90% lỗi "cấu hình thanh ghi đúng 100% mà LED không sáng"** của người mới là quên bật bit cấp Clock trên thanh ghi `RCC->AHB1ENR` / `RCC->APB1ENR` / `RCC->APB2ENR` TRƯỚC khi ghi thanh ghi của ngoại vi đó!'
        ]
      },
      {
        title: 'Chương 2: Nguyên lý Nhân Tần Số Bằng PLL & Quy tắc Giới Hạn Bus APB1 / APB2',
        paragraphs: [
          'Thạch anh ngoài chỉ có `8 MHz` nhưng CPU chạy tới `168 MHz` nhờ bộ vòng khóa pha **PLL (`VCO_in = HSE / PLLM`, `VCO_out = VCO_in × PLLN`, `SYSCLK = VCO_out / PLLP`)**, kèm nhánh riêng `PLLQ` tạo đúng **`48.000 MHz`** bắt buộc cho khối USB OTG! Lưu ý mỗi nhánh Bus có trần tần số tối đa khác nhau (ví dụ trên STM32F407: `AHB = 168 MHz`, `APB2 = 84 MHz`, `APB1 = 42 MHz` — tuyệt đối không vượt trần!).',
          'Một quy tắc đặc biệt của STM32 khiến rất nhiều người tính sai tần số PWM: **nếu hệ số chia `APB Prescaler > 1`, xung nhịp cấp vào bộ Timer trên nhánh APB đó tự động được NHÂN ĐÔI (`×2`)!** Ví dụ trên F407 `APB1 = 42 MHz` (chia 4 từ AHB) → `TIM2..TIM7` thực tế nhận **`84 MHz`**, còn `APB2 = 84 MHz` (chia 2) → `TIM1/TIM8` nhận trọn **`168 MHz`**!'
        ]
      },
      {
        title: 'Chương 3: Bảo vệ Chết Thạch Anh (CSS) & Chuỗi Chuyển Xung An Toàn',
        paragraphs: [
          'Trên sản phẩm công nghiệp rung lắc mạnh, nếu thạch anh ngoài `HSE` bị nứt hoặc bong mối hàn, toàn bộ hệ thống sẽ đứng hình! Bật tính năng **Clock Security System (`RCC_CR_CSSON`)** cho phép phần cứng tự phát hiện mất xung `HSE`, lập tức chuyển dự phòng sang `HSI` và bắn ngắt `NMI` để Firmware đưa máy về trạng thái an toàn! Và luôn nhớ thứ tự vàng khi tăng tốc: **Bật HSE → Chờ HSERDY → Đặt Flash Wait States → Bật PLL → Chờ PLLRDY → Chuyển `SW` sang PLL → Chờ `SWS` xác nhận!**'
        ]
      }
    ],
    workedExample: 'Tính bộ hệ số PLL đưa STM32F407 từ thạch anh `HSE = 8 MHz` lên chuẩn `168 MHz` + đúng `48 MHz` cho USB: Chọn `PLLM = 8` → `VCO_in = 1 MHz` (trong dải khuyến nghị `1–2 MHz` giảm Jitter!); chọn `PLLN = 336` → `VCO_out = 336 MHz`; chọn `PLLP = 2` → `SYSCLK = 336 / 2 = 168 MHz`; chọn `PLLQ = 7` → `USB_CLK = 336 / 7 = 48.0 MHz` chuẩn tuyệt đối!',
    realWorldDebug: 'Chân `PA0` nhấp nháy LED chậm gấp đôi hoặc UART xuất ra toàn ký tự rác dù bạn đã tính đúng Baudrate? Kiểm tra ngay xem thạch anh thật trên bo mạch là `8 MHz` hay `25 MHz` (bo BlackPill STM32F411 dùng `25 MHz` trong khi template CubeMX mặc định đôi khi để `8 MHz` làm sai lệch toàn bộ Clock Tree 3.125 lần!).',
    refs: ['STM32F4 Reference Manual (RM0090) — Chapter 6 & 7: Reset and Clock Control (RCC)', 'ST AN2867 — Oscillator Design Guide for STM32 Microcontrollers']
  },

  'e2-l3': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Cấu trúc Vật lý Bên Trong 1 Chân GPIO (Diode Bảo vệ, Push-Pull vs Open-Drain)',
        paragraphs: [
          'Mở sơ đồ 1 chân GPIO trong Reference Manual, bạn sẽ thấy đủ 5 khối: (1) Cặp **Diode kẹp ESD** nối lên `VDD` và xuống `VSS` (chính cặp Diode này gây hiện tượng *Back-powering* nếu bạn cấp áp 3.3V vào chân khi MCU đang tắt nguồn!); (2) Khối **Input Schmitt Trigger** có độ trễ Hysteresis lọc nhiễu chuyển mức (được ngắt hoàn toàn khi chọn `Analog Mode` để đo ADC và tiết kiệm pin!); (3) Cặp điện trở kéo nội `Pull-Up / Pull-Down (~40kΩ)`; (4) Tầng ngõ ra gồm 1 **P-MOS (kéo lên 3.3V)** và 1 **N-MOS (kéo xuống 0V)**.',
          'Chế độ **Push-Pull** bật cả P-MOS và N-MOS → xuất `3.3V` và `0V` cực khỏe, tốc độ cao (SPI, UART TX, PWM). Chế độ **Open-Drain** ngắt bỏ P-MOS, chỉ còn N-MOS kéo xuống `0V` (khi xuất `1`, chân thả nổi `Hi-Z` và nhờ điện trở Pull-up ngoài kéo lên nguồn) → bắt buộc dùng cho **I2C** và các đường Bus dùng chung để nhiều IC kéo cùng lúc không bao giờ gây chập ngắn mạch nguồn!'
        ]
      },
      {
        title: 'Chương 2: Thanh ghi `BSRR` (Ghi Nguyên tử 1 Lệnh) vs Bẫy Race Condition trên `ODR`',
        paragraphs: [
          'Rất nhiều tài liệu cũ hướng dẫn bật chân LED bằng `GPIOA->ODR |= (1U << 5);`. Tuy nhiên lệnh này không nguyên tử: CPU phải đọc cả 16 bit của `ODR`, bật bit 5, rồi ghi ngược lại cả 16 bit! Nếu đúng giữa bước Đọc và Ghi có 1 ngắt ISR đổi trạng thái chân `PA6`, lệnh ghi của `main()` sẽ ghi đè mất thay đổi của `PA6`!',
          'STM32 sinh ra thanh ghi **`BSRR` (Bit Set/Reset Register — 32-bit)**: ghi `1` vào bit `[15:0]` sẽ kéo chân tương ứng lên `HIGH`, ghi `1` vào bit `[31:16]` sẽ kéo chân tương ứng xuống `LOW`, còn ghi `0` ở các bit khác thì **phần cứng hoàn toàn bỏ qua không đụng tới**! Chỉ bằng ĐÚNG 1 lệnh ghi duy nhất (`GPIOA->BSRR = (1U << 5);`), mọi thao tác bật/tắt chân đều **Atomic 100%** ở cấp phần cứng!'
        ]
      },
      {
        title: 'Chương 3: Chống Dội Phím (Debouncing) Chuẩn Công Nghiệp Không Dùng `HAL_Delay()`',
        paragraphs: [
          'Tiếp điểm cơ học của nút nhấn không đóng cái rụp mà nảy bật liên hồi trong **`5–20 ms`**. Nếu đọc trực tiếp hoặc gắn vào ngắt ngoài `EXTI` rồi đếm, bấm 1 lần máy sẽ nhận thành 5–10 lần! Tuyệt đối KHÔNG gọi `HAL_Delay(20)` trong ngắt hay vòng lặp chính gây đơ cả hệ thống. Cách làm chuẩn kỹ sư: dùng **Timer lấy mẫu định kỳ mỗi 5–10ms** kết hợp thanh ghi dịch trạng thái 8-bit (`hist = (hist << 1) | raw_pin;`): chỉ xác nhận vừa nhấn khi `hist == 0xFF` (ổn định 8 lần liên tiếp = 40ms) và vừa nhả khi `hist == 0x00` — nhẹ, sạch, xử lý đồng thời 16 nút nhấn cùng lúc tốn 0% thời gian chờ!'
        ]
      }
    ],
    workedExample: 'Bật `PA5` và tắt `PA6` ĐỒNG THỜI trong đúng 1 chu kỳ xung nhịp (không lệch 1 nanô-giây, an toàn tuyệt đối với ngắt): `GPIOA->BSRR = (1U << 5) | (1U << (6 + 16));`!',
    realWorldDebug: 'Cấu hình chân `PA13/PA14` (SWDIO/SWCLK) hoặc `PB3/PB4` làm GPIO Output bình thường xong thì từ lần sau KHÔNG BAO GIỜ nạp được code qua ST-Link nữa? Vì bạn vừa vô hiệu hóa giao diện nạp SWD! Cách cứu: giữ chặt nút RESET trên mạch → bấm Connect/Erase trong STM32CubeProgrammer → nhả tay nút RESET (Connect Under Reset)!',
    refs: ['STM32F4 Reference Manual (RM0090) — Chapter 8: General-Purpose I/Os', 'Jack Ganssle — A Guide to Debouncing (Embedded Systems Classic)']
  },

  'e2-l4': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc Lõi Bộ Đếm Timer (`PSC`, `ARR`, `CNT`, `CCR`) & Shadow Register',
        paragraphs: [
          'Trái tim mọi Hardware Timer gồm 4 thanh ghi cốt lõi: **`PSC` (Prescaler — bộ chia tần số 16-bit)** chia xung `f_TIM` xuống nhịp đếm `f_cnt = f_TIM / (PSC + 1)`; **`CNT` (Counter)** tăng dần từng nhịp từ `0` đến **`ARR` (Auto-Reload Register)** rồi quay về `0` phát ra sự kiện `Update Event (UEV)` với tần số **`f_UEV = f_TIM / ((PSC + 1) × (ARR + 1))`**; và **`CCR` (Capture/Compare Register)** giữ ngưỡng so sánh để xuất xung PWM hoặc chốt thời điểm khi bắt cạnh xung!',
          'Luôn bật **Preload (`ARPE` và `OCxPE`)**: khi bạn ghi giá trị mới vào `ARR` hoặc `CCR`, giá trị mới nằm chờ ở thanh ghi đệm và chỉ nạp sạch sẽ vào thanh ghi chạy thật (**Shadow Register**) vào đúng đầu chu kỳ tiếp theo — triệt tiêu hoàn toàn hiện tượng xung bị méo hoặc mất chu kỳ khi đổi Duty liên tục!'
        ]
      },
      {
        title: 'Chương 2: Ba Ứng dụng Sống Còn: PWM, Input Capture & SysTick',
        paragraphs: [
          '**1. Xuất xung PWM:** Ở chế độ PWM Mode 1, chân ngõ ra giữ mức `HIGH` khi `CNT < CCR` và xuống `LOW` khi `CNT ≥ CCR` → hệ số lấp đầy **`Duty% = CCR / (ARR + 1)`**. Độ phân giải PWM phụ thuộc `ARR` (ví dụ `ARR = 999` cho độ mịn 0.1%, `ARR = 4095` cho độ mịn 12-bit!).',
          '**2. Input Capture (Đo tần số / Độ rộng xung siêu âm HC-SR04 / RC Servo):** Ngay tích tắc có cạnh lên/xuống ở chân ngoài, phần cứng tự động chụp giá trị `CNT` lưu vào `CCR` với độ phân giải hàng chục nanô-giây (chính xác hơn Polling hàng nghìn lần!). Hiệu `(uint16_t)(ccr2 - ccr1)` cho đúng chu kỳ xung kể cả khi `CNT` quay vòng!',
          '**3. SysTick:** Bộ đếm lùi 24-bit tích hợp sẵn trong mọi lõi Cortex-M, chuyên tạo nhịp thời gian hệ thống `1 ms` (`HAL_GetTick()` và nhịp tim `FreeRTOS`).'
        ]
      },
      {
        title: 'Chương 3: Kỹ thuật Đọc Encoder Bằng Phần Cứng & Đồng bộ Nhiều Timer',
        paragraphs: [
          'Cảm biến vòng quay Rotary Encoder xuất 2 sóng vuông lệch pha `90°` (`A` và `B`). Đặt Timer ở **Encoder Interface Mode (TI1 & TI2)**, phần cứng tự phát hiện chiều quay (A đi trước B → đếm lên; B đi trước A → đếm xuống) ở độ phân giải **4×** mà tốn **0% tải CPU**! Chỉ cần đọc `(int16_t)(TIM2->CNT - prev_cnt)` mỗi `10 ms` để tính chính xác vận tốc góc RPM.'
        ]
      }
    ],
    workedExample: 'Tạo xung PWM `20 kHz` (ngoài ngưỡng nghe tai người nên động cơ chạy êm không rít!) độ phân giải 1000 bước trên `TIM3` nhận xung `84 MHz`: Đặt `ARR = 999` (`ARR + 1 = 1000`) → cần `f_cnt = 20 kHz × 1000 = 20 MHz` → `PSC + 1 = 84 / 20 = 4.2` → chọn `PSC = 3` (`f_cnt = 21 MHz`) và chỉnh `ARR = 1049` → `f_PWM = 21 MHz / 1050 = 20.000 kHz` CHÍNH XÁC TUYỆT ĐỐI! Muốn Duty `35%` ghi `TIM3->CCR1 = 367;`.',
    realWorldDebug: 'Thay đổi thanh ghi `PSC` lúc Timer đang chạy nhưng thấy tần số vẫn không đổi ngay? Vì `PSC` luôn có Shadow Register — nó chỉ nhận giá trị mới sau khi có `Update Event`! Muốn áp dụng ngay lập tức lúc khởi tạo, ghi `TIMx->EGR = TIM_EGR_UG;` rồi xóa cờ `UIF`!',
    refs: ['ST AN4013 — STM32 Cross-Series Timer Overview', 'ST AN4776 — General-Purpose Timer Cookbook']
  },

  'e2-l5': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Nguyên lý Hoạt động của Bộ Biến Đổi ADC Kiểu SAR (Successive Approximation)',
        paragraphs: [
          'Hầu hết vi điều khiển dùng **SAR ADC 12-bit (`0..4095`)**: quá trình chuyển đổi gồm 2 pha rõ rệt: (1) **Pha Lấy mẫu (Sample & Hold):** khóa điện tử đóng trong thời gian `t_sample` để điện áp nguồn ngoài nạp đầy tụ lấy mẫu nội `C_SH (~5–8 pF)`; (2) **Pha Chuyển đổi (Conversion):** khóa mở ra, bộ so sánh thực hiện **tìm kiếm nhị phân 12 bước** (mất đúng 12.5 chu kỳ `ADC_CLK`), thử từng bit từ MSB (`Vref/2`) xuống LSB (`Vref/4096`) để chốt kết quả số!',
          'Độ phân giải 1 bước đo ở `Vref = 3.3V` là **`1 LSB = 3300 mV / 4095 = 0.806 mV`**. Điều này có nghĩa chỉ cần đường nguồn `VDDA` bị nhiễu gợn `20 mVpp` từ LED/Wi-Fi, kết quả ADC sẽ nhảy loạn tới **±25 đơn vị** dù cảm biến đứng im!'
        ]
      },
      {
        title: 'Chương 2: 5 Bí quyết Đạt Độ Chính Xác Thực Tế (ENOB) Cao Nhất Cho ADC',
        paragraphs: [
          'Datasheet ghi 12-bit, nhưng nếu làm ẩu bạn chỉ thu được 8–9 bit thật (ENOB)! Để đạt 11–12 bit sạch: (1) **Lọc riêng nguồn `VDDA` & `VREF+`** qua Ferrite Bead + tụ `1µF // 100nF` (dùng IC áp chuẩn ngoài `REF3030` hoặc đọc kênh nội **`VREFINT`** để bù sai số khi điện áp pin sụt dần!); (2) **Đặt thời gian lấy mẫu (`Sampling Time`) đủ dài** phù hợp trở kháng nguồn vào (cảm biến NTC/cầu phân áp `10kΩ` nên chọn `≥ 84–144 cycles`); (3) **Chạy hiệu chuẩn nội (`HAL_ADCEx_Calibration_Start`)** lúc khởi động trên STM32F1/F3/L4/H7; (4) **Kích mẫu đều đặn bằng `Timer TRGO`** (tránh Jitter thời gian); (5) **Kỹ thuật Oversampling + Averaging**: cộng dồn `4^N` mẫu rồi dịch phải `N` bit giúp tăng thêm `N` bit độ phân giải (ví dụ cộng 16 mẫu rồi `>> 2` tăng từ 12-bit lên **14-bit**!).'
        ]
      },
      {
        title: 'Chương 3: Kết hợp ADC Multi-Channel Scan + Circular DMA',
        paragraphs: [
          'Trong 1 mạch thường có 4–8 kênh ADC (điện áp pin, dòng động cơ, nhiệt độ NTC, chiết áp). Bộ ADC chỉ có ĐÚNG 1 thanh ghi dữ liệu `ADC->DR` chung cho mọi kênh! Nếu bật chế độ quét nhiều kênh (**Scan Mode**) mà dùng Polling/Interrupt, kênh sau sẽ ghi đè mất dữ liệu kênh trước cực nhanh (`Overrun`). Giải pháp duy nhất đúng chuẩn là bật **Scan Mode + Continuous/Timer Trigger + Circular DMA**: phần cứng DMA tự động gắp lần lượt `[Ch0, Ch1, Ch2, Ch3]` đổ thẳng vào mảng `uint16_t adc_vals[4]` trong RAM mà CPU chỉ việc đọc bất cứ lúc nào!'
        ]
      }
    ],
    workedExample: 'Bù sai số khi đo bằng pin `VDD` tụt từ `3.3V` xuống `2.8V` nhờ kênh tham chiếu nội **`VREFINT`** (`1.21V` cố định bên trong STM32): Đọc đồng thời `raw_vrefint` và `raw_sensor` → Tính chính xác nguồn thật `V_DDA_mV = (1210UL * 4095UL) / raw_vrefint`, sau đó `V_sensor_mV = (raw_sensor * V_DDA_mV) / 4095UL` — chính xác tuyệt đối dù pin cạn dần!',
    realWorldDebug: 'Quét 2 kênh ADC (Kênh 0 đang nối `3.3V`, Kênh 1 đang nối cầu phân áp trở kháng cao `100kΩ` ở `0.5V`) thấy Kênh 1 bị kéo vọt lên `1.2V` (hiện tượng **Channel Crosstalk**)? Vì tụ `C_SH` vừa nạp đầy `3.3V` ở Kênh 0 chưa kịp xả qua trở `100kΩ` của Kênh 1 trong thời gian lấy mẫu quá ngắn! Tăng `Sampling Time` lên mức tối đa (`480 cycles`) + gắn tụ `100nF` sát chân Kênh 1 là hết sạch!',
    refs: ['ST AN2834 — How to Get the Best ADC Accuracy in STM32 Microcontrollers', 'ST AN118 — Improving ADC Resolution by Oversampling and Averaging']
  },

  'e2-l6': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: UART Vật lý — Khung truyền 8N1, Oversampling 16× & Sai số Baudrate',
        paragraphs: [
          'UART là chuẩn **bất đồng bộ** (không có dây Clock đi kèm): hai bên tự thống nhất trước tốc độ Baud (ví dụ `115200 bps` → mỗi bit dài `8.68 µs`). Khung chuẩn `8N1` gồm `1 Start bit (LOW)` + `8 Data bit (LSB đi trước!)` + `1 Stop bit (HIGH)` = **10 bit cho mỗi byte** (tức `115200 bps` truyền tối đa `11,520 byte/giây`).',
          'Để đọc chính xác giữa tâm bit và lọc nhiễu gai, bộ thu UART lấy mẫu mỗi bit tới **16 lần (Oversampling 16×)** và lấy biểu quyết đa số ở các mẫu thứ `7, 8, 9`! Do chỉ đồng bộ lại tại cạnh xuống của Start bit, tổng sai số xung nhịp giữa bên phát và bên thu PHẢI nhỏ hơn **`±2–3%`** (đó là lý do dùng mạch nội `HSI` sai số 2% dễ bị rác chữ khi trời nóng/lạnh → sản phẩm thật nên dùng thạch anh `HSE`!).'
        ]
      },
      {
        title: 'Chương 2: RS485 Công Nghiệp — Tín hiệu Vi sai `A/B`, Điều khiển Hướng `DE/RE` & Modbus RTU',
        paragraphs: [
          'UART TTL `3.3V` chỉ đi xa được ~0.5–1 mét vì dễ dính nhiễu. Đưa qua chip thu phát **RS485 (`MAX485`, `SP3485`, `THVD1450`)**, tín hiệu biến thành cặp dây vi sai **`A (+) / B (−)`** xoắn đôi — nhiễu công nghiệp tác động đều lên cả 2 dây bị triệt tiêu hoàn toàn, cho phép truyền xa tới **`1.200 mét`** và mắc song song `32–256` thiết bị trên 1 đường trục (Bus Daisy-Chain)!',
          'Do RS485 phổ thông là **Bán song công (Half-Duplex — 1 thời điểm chỉ 1 máy nói)**, MCU điều khiển chân `DE/RE`: kéo lên `1` để phát, kéo về `0` để nghe. **Bẫy chết người:** kéo `DE` xuống `0` ngay khi cờ `TXE` (bộ đệm trống) bật lên sẽ **CẮT CỤT BYTE CUỐI CÙNG** khi nó vẫn đang dịch ra dây! Phải chờ cờ **`TC` (Transmission Complete)** mới được hạ `DE` xuống `0`! Đừng quên mắc **trở đầu cuối `120Ω`** tại đúng 2 đầu mút đường dây và trở phân cực **Fail-Safe Bias (`560Ω–1kΩ` kéo A lên Vcc, B xuống GND)** để bus không bị nhiễu rác khi tất cả cùng im lặng!'
        ]
      },
      {
        title: 'Chương 3: Kiến trúc Thu UART Chuyên Nghiệp (Circular DMA + IDLE Line + Ring Buffer)',
        paragraphs: [
          'Trong sản phẩm thật, gói tin UART (AT Command, GPS NMEA, Modbus RTU) có độ dài thay đổi liên tục nên không thể đặt cố định số byte nhận DMA. Giải pháp chuẩn vàng trên STM32/ESP32 là **Circular DMA kết hợp ngắt `UART IDLE Line`** (phần cứng tự bắn ngắt ngay khi đường RX im lặng đủ thời gian 1 khung ký tự sau byte cuối cùng!) kết hợp với ngắt `HT/TC` đẩy toàn bộ byte mới vào **SPSC Ring Buffer** để bộ phân tích giao thức (Parser) xử lý mượt ở Task chính với tải CPU `< 1%`!'
        ]
      }
    ],
    workedExample: 'Tính thời gian yên lặng kết thúc khung **Modbus RTU (`3.5 ký tự`)** ở `9600 bps` (11 bit/ký tự = `1.146 ms`): `t_3.5 = 3.5 × 1.146 ms ≈ 4.0 ms`. Dùng Hardware Timer reset về 0 mỗi khi có byte mới hoặc dùng `UART Receiver Timeout (RTO)` trên STM32 để tách chính xác ranh giới khung Modbus!',
    realWorldDebug: 'Truyền RS485 bị mất đúng 1–2 byte cuối của mỗi bản tin phản hồi? Kiểm tra ngay xem code đã đợi cờ **`TC` (`USART_SR_TC`)** chưa hay đang kéo chân `DE` về `0` ngay sau `HAL_UART_Transmit_DMA()` (lúc DMA mới vừa bơm byte cuối vào thanh ghi `DR` chứ chưa kịp dịch hết 10 bit ra dây!).',
    refs: ['Texas Instruments — The RS-485 Design Guide (SLLA272D)', 'Modbus Application Protocol & Serial Line Specification (modbus.org)']
  },

  'e2-l7': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc NVIC & Đường đi Tín hiệu Từ Chân Ngoài Tới `EXTI_IRQHandler`',
        paragraphs: [
          'Hệ thống ngắt ngoài trên STM32 đi qua 3 chặng cấu hình rõ ràng: (1) Khối **SYSCFG** chọn cổng nào (`PA0`, `PB0`, hay `PC0` — lưu ý 1 đường `EXTI0` chỉ nhận được 1 chân số 0 tại 1 thời điểm!); (2) Khối **EXTI** cấu hình bắt cạnh lên (`RTSR`), cạnh xuống (`FTSR`), mở mặt nạ (`IMR`) và giữ cờ ngắt (`PR`); (3) Khối **NVIC** bên trong lõi Cortex-M kiểm tra mức ưu tiên rồi điều hướng CPU nhảy vào địa chỉ hàm tương ứng trong **Vector Table**!',
          'Lợi thế cực lớn của **Vectored Interrupt** trên ARM Cortex-M so với MCU cũ là CPU không cần dò từng cờ xem ai vừa gây ngắt — NVIC nhảy thẳng trực tiếp tới đúng hàm `USART1_IRQHandler` hay `EXTI0_IRQHandler` trong đúng **12 chu kỳ xung nhịp**!'
        ]
      },
      {
        title: 'Chương 2: 5 Quy tắc Vàng Viết Hàm Ngắt (ISR) Không Bao Giờ Làm Treo Chip',
        paragraphs: [
          'Một hàm ISR viết sai có thể làm sập cả hệ thống theo cách cực kỳ khó dò. Hãy thuộc lòng 5 luật sắt: (1) **Ngắn và Nhanh tối đa** (thường `< 5–20 µs`): chỉ đọc thanh ghi dữ liệu, đẩy vào Ring Buffer/Queue hoặc bật cờ `volatile`, rồi thoát ngay; (2) **Cấm tuyệt đối gọi hàm chờ (`HAL_Delay()`, `printf()`, `malloc()`, hàm I2C/SPI Blocking)** trong ISR! (Gọi `HAL_Delay()` trong ISR có priority cao hơn hoặc bằng `SysTick` sẽ gây **Deadlock vĩnh viễn** vì `SysTick` không bao giờ chen vào tăng biến đếm tick được!); (3) **Xóa cờ Pending đúng chuẩn** (ghi `1` để xóa `Write-1-to-Clear` với `EXTI->PR` trên STM32F4, khác với `Write-0-to-Clear` của `TIM->SR`!); (4) **Dùng biến `volatile` + đồng bộ Atomic** cho dữ liệu chia sẻ; (5) Trong FreeRTOS, CHỈ gọi API có hậu tố **`...FromISR()`** và kiểm tra `portYIELD_FROM_ISR(xHigherPriorityTaskWoken)`!'
        ]
      },
      {
        title: 'Chương 3: Phân Tầng Ưu Tiên Cho Toàn Hệ Thống Thực Chiến',
        paragraphs: [
          'Luôn dùng `NVIC_PRIORITYGROUP_4` (4 bit Preemption `0..15`, 0 bit Sub-priority) và chia thành 3 tầng rõ rệt: **Tầng 0–3 (Siêu khẩn cấp, KHÔNG gọi API FreeRTOS):** bảo vệ quá dòng, điều khiển vòng dòng động cơ FOC; **Tầng 5–13 (Ngoại vi chuẩn, có gọi `...FromISR`):** DMA, UART, SPI, CAN, EXTI; **Tầng 14–15 (Thấp nhất):** `SysTick` và `PendSV` của RTOS.'
        ]
      }
    ],
    workedExample: 'Lỗi kinh điển khi viết `EXTI->PR |= EXTI_PR_PR0;` (dùng `|=`) thay vì `EXTI->PR = EXTI_PR_PR0;` (gán trực tiếp `=`): Vì `EXTI->PR` là thanh ghi **Write-1-to-Clear (rc_w1)**, nếu `PR1` cũng đang bằng `1` mà bạn dùng `|=`, lệnh đọc-sửa-ghi sẽ vô tình ghi `1` vào cả `PR1` làm **XÓA MẤT NGẮT CỦA CHÂN 1**! LUÔN ghi trực tiếp `EXTI->PR = EXTI_PR_PR0;`!',
    realWorldDebug: 'Chương trình vào ngắt `EXTI0_IRQHandler` 1 lần xong là treo vĩnh viễn ở đó không quay lại `main()` được? Kiểm tra ngay xem bạn đã xóa cờ `EXTI->PR` chưa (nếu quên xóa, ngay khi thoát ngắt phần cứng thấy cờ vẫn = 1 nên lập tức nhảy ngược vào `EXTI0_IRQHandler` vô hạn — gọi là **Interrupt Storm**)!',
    refs: ['ARM Cortex-M4 Devices Generic User Guide — NVIC Programming', 'STM32F4 Reference Manual (RM0090) — Chapter 12: Interrupts & EXTI']
  },

  'e2-l8': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Bản chất Vật lý Open-Drain, Khung Truyền 7-bit & Bit ACK/NACK',
        paragraphs: [
          'I2C chỉ dùng **2 dây (`SDA` dữ liệu, `SCL` xung nhịp)** nối chung cho tối đa `112` cảm biến nhờ kiến trúc **Open-Drain + 2 điện trở Pull-Up**: không ai được đẩy trực tiếp mức `3.3V`, ai muốn gửi `0` thì kéo dây xuống GND, ai muốn gửi `1` thì thả tay để trở Pull-Up kéo lên! Nhờ đó hai thiết bị không bao giờ chập nguồn nhau và hỗ trợ **Multi-Master Arbitration** + **Clock Stretching** (Slave chạy chậm được phép giữ ghì dây `SCL` xuống 0 bảo Master đợi mình xử lý xong!).',
          'Mọi giao dịch bắt đầu bằng điều kiện **START** (`SDA` tụt `1→0` khi `SCL` đang `HIGH`), tiếp theo là **7 bit địa chỉ + 1 bit R/W** (`0 = Ghi`, `1 = Đọc`). Ở xung Clock thứ 9, bên nhận bắt buộc kéo `SDA` xuống `0` để báo **`ACK`** (đã nghe thấy!). Nếu `SDA` vẫn ở `1` (**`NACK`**), nghĩa là sai địa chỉ, cảm biến chưa có nguồn hoặc lỗi dây!'
        ]
      },
      {
        title: 'Chương 2: Tính Toán Điện trở Pull-Up Chuẩn NXP UM10204 & Giới Hạn Chiều Dài Dây',
        paragraphs: [
          'Vì sườn lên `0→1` của I2C phụ thuộc hoàn toàn vào mạch RC giữa trở Pull-Up (`R_p`) và tổng điện dung dây + chân IC (`C_bus`, tối đa `400 pF` theo chuẩn!), chọn sai `R_p` là nguyên nhân số 1 làm I2C chạy chập chờn! Theo chuẩn **NXP UM10204**: `R_p_min = (V_DD − 0.4V) / 3mA ≈ 1 kΩ` (để IC kéo xuống mức 0 sạch `< 0.4V`), còn **`R_p_max = t_r_max / (0.8473 × C_bus)`**. Với `100 kHz` (`t_r ≤ 1000ns`) dùng `4.7 kΩ` rất ổn; nhưng lên `400 kHz` (`t_r ≤ 300ns`, `C_bus = 100pF`) thì `R_p_max = 3.5 kΩ` → BẮT BUỘC hạ xuống **`2.2 kΩ`**!',
          'Cảnh báo thực tế: đừng kéo dây I2C dài hàng mét ra ngoài tủ điện! I2C sinh ra để giao tiếp **trên cùng 1 bo PCB** (`< 30 cm`); nếu buộc phải đi xa, hãy dùng IC đệm vi sai I2C (`PCA9615`) hoặc chuyển sang RS485/CAN!'
        ]
      },
      {
        title: 'Chương 3: Lỗi Treo Bus I2C (`SDA Stuck Low`) & Thuật Toán 9 Xung Cứu Bus',
        paragraphs: [
          'I2C có một điểm yếu chí mạng: **không có Timeout phần cứng ở mức giao thức!** Nếu MCU bị Watchdog Reset đúng lúc cảm biến Slave đang kéo `SDA = 0` để xuất bit `0` của dữ liệu, sau khi MCU khởi động lại sẽ thấy bus luôn bận (`BUSY = 1`) và treo cứng vĩnh viễn! Mọi Firmware công nghiệp BẮT BUỘC chạy hàm **I2C Bus Recovery** trước khi khởi tạo I2C (và khi có lỗi Timeout): (1) Cấu hình `SCL/SDA` thành GPIO Open-Drain; (2) Nếu `SDA == 0`, phát **9 xung Clock trên `SCL`** để Slave đẩy nốt byte dở dang và nhả `SDA`; (3) Phát điều kiện **`STOP`** (`SDA` lên `1` khi `SCL` đang `1`); (4) Khởi tạo lại ngoại vi I2C!'
        ]
      }
    ],
    workedExample: 'Cảm biến `BME280` có địa chỉ 7-bit là **`0x76`** (`0b1110110`). Khi dùng thư viện STM32 HAL, nhớ quy tắc: **HAL yêu cầu truyền địa chỉ đã dịch trái 1 bit (`0x76 << 1 = 0xEC`)**! (Còn Arduino `Wire` và ESP-IDF lại truyền thẳng 7-bit `0x76` — nhầm cái này khiến người mới ngồi gỡ lỗi cả buổi tối!).',
    realWorldDebug: 'Chạy I2C Scanner quét địa chỉ nhưng không thấy bất kỳ cảm biến nào phản hồi? Soi Logic Analyzer/Oscilloscope kiểm tra 4 thứ: (1) Đã gắn trở Pull-up `2.2k–4.7kΩ` lên `3.3V` chưa?; (2) Chân `SDA/SCL` có bị đảo ngược nhau không?; (3) Đã dịch trái `addr << 1` khi dùng STM32 HAL chưa?; (4) Điện áp sườn lên `SCL` có bị cong tròn như vây cá mập không (nếu có → giảm `R_p` xuống `2.2kΩ`)!',
    refs: ['NXP UM10204 — I2C-bus Specification and User Manual (Rev. 7)', 'TI SLVA689 — I2C Bus Pullup Resistor Calculation']
  },

  'e2-l9': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc 4 Dây Toàn Song Công & 4 Chế độ `CPOL / CPHA`',
        paragraphs: [
          'Khác với I2C, **SPI** dùng tầng ngõ ra **Push-Pull** cực khỏe với 4 dây tách biệt: `SCK` (Clock từ Master), `MOSI` (Master → Slave), `MISO` (Slave → Master) và `nCS` (Chip Select mức thấp cho từng Slave). Nhờ có dây phát và thu riêng, SPI chạy **Toàn song công (Full-Duplex)**: mỗi khi Master dịch ra 1 bit trên `MOSI`, nó đồng thời nhận về 1 bit trên `MISO` — đạt tốc độ `10–80 MHz` (nhanh gấp 25–200 lần I2C!), cực kỳ lý tưởng cho màn hình LCD TFT, thẻ SD, Flash NOR `W25Qxx` và ADC tốc độ cao!',
          'Điểm quan trọng nhất khi ghép IC SPI là khớp đúng **SPI Mode (`0..3`)** từ 2 bit: **`CPOL`** (Clock Polarity: mức nghỉ của `SCK` là `0` hay `1`) và **`CPHA`** (Clock Phase: lấy mẫu dữ liệu ở cạnh đầu tiên `0` hay cạnh thứ hai `1`). Phổ biến nhất là **Mode 0 (`CPOL=0, CPHA=0`: lấy mẫu ở cạnh LÊN)** và **Mode 3 (`CPOL=1, CPHA=1`: cũng lấy mẫu ở cạnh LÊN, nghỉ ở mức 1)**!'
        ]
      },
      {
        title: 'Chương 2: Quy tắc Quản lý Chân `nCS` (Hardware vs Software) & Bẫy Đa Slave',
        paragraphs: [
          'Ngoại vi SPI của STM32 có chân `NSS` phần cứng nhưng hoạt động khá cứng nhắc khi cần giữ `nCS` ở mức LOW suốt nhiều byte liên tiếp (như gửi lệnh đọc + địa chỉ 24-bit + 256 byte dữ liệu Flash). Vì vậy 99% kỹ sư dùng **Software NSS (`SSM=1, SSI=1`)** và tự kéo chân `nCS` bằng GPIO thường (`BSRR`), đồng thời gắn **trở Pull-Up `10kΩ`** trên từng chân `nCS` để khi MCU reset, không có 2 con Slave nào cùng bật chân `MISO` gây chập xung đột bus!',
          'Với chế độ **DMA SPI**, khi chỉ muốn ĐỌC dữ liệu từ Slave (ví dụ đọc 4KB từ Flash), Master vẫn PHẢI phát xung `SCK` bằng cách vừa chạy DMA TX (bơm byte giả `0xFF` với `MINC = Disable` để không tốn mảng RAM!) vừa chạy DMA RX nhận dữ liệu thật!'
        ]
      },
      {
        title: 'Chương 3: Làm việc Thực Chiến Với Bộ Nhớ Flash Ngoài `W25Q64 / W25Q128`',
        paragraphs: [
          'Bộ nhớ NOR Flash SPI có 3 quy luật vật lý bất biến: (1) Chỉ có thể ghi bit từ **`1 → 0`**; muốn đổi từ `0 → 1` **BẮT BUỘC phải XÓA cả Sector (`4 KB`)** về `0xFF` trước (`0x20 Sector Erase`, mất `~45–400 ms`!); (2) Trước MỌI lệnh ghi (`0x02 Page Program`, tối đa `256 byte/lần`, cấm ghi vắt ngang ranh giới trang 256B!) hay xóa, đều phải gửi lệnh mở khóa **`0x06 Write Enable`**; (3) Sau mỗi lệnh ghi/xóa, phải liên tục đọc thanh ghi trạng thái **`0x05 Read Status Reg 1`** chờ bit **`BUSY (bit 0) == 0`** rồi mới thao tác tiếp!'
        ]
      }
    ],
    workedExample: 'Đọc mã định danh `JEDEC ID` 3 byte của chip Flash `W25Q64` để kiểm tra phần cứng SPI sống hay chết trong 1 giây: Kéo `nCS = 0` → Truyền `0x9F` → Nhận 3 byte (gửi 3 byte giả `0xFF`) → Kéo `nCS = 1`. Nếu nhận đúng **`0xEF 0x40 0x17`** (`0xEF` = Winbond, `0x4017` = 64Mbit = 8MB) nghĩa là cả dây SPI, Mode 0 và nguồn chip đều chuẩn 100%!',
    realWorldDebug: 'Đọc JEDEC ID của Flash `W25Q64` ra toàn `0xFF` hoặc bị dịch bit (`0x77 0xA0 0x8B`)? (1) Toàn `0xFF`/`0x00`: kiểm tra nguồn 3.3V, chân `WP/HOLD` đã kéo lên `3.3V` chưa, hay `MOSI/MISO` nối ngược; (2) Bị dịch 1 bit: sai **SPI Mode (`CPOL/CPHA`)** hoặc dây `SCK` quá dài thiếu trở nối tiếp **`33Ω`** gây Ringing làm Slave đếm nhầm thành 2 xung Clock!',
    refs: ['Winbond W25Q64JV Datasheet — SPI Flash Command Set & Timing', 'Motorola / TI — Serial Peripheral Interface (SPI) Bus Specification']
  },

  'e2-l10': {
    readMin: 15,
    chapters: [
      {
        title: 'Chương 1: Tầng Vật lý Vi sai (`CAN_H / CAN_L`) & Cơ chế Trọng tài Không Mất Dữ liệu',
        paragraphs: [
          'Chuẩn **CAN Bus (ISO 11898)** được Bosch thiết kế riêng cho môi trường khắc nghiệt trên xe hơi và nhà máy. Tín hiệu truyền trên cặp dây xoắn vi sai `CAN_H` và `CAN_L` qua Transceiver (`TJA1050`, `SN65HVD230`, `TCAN1042`): ở trạng thái nghỉ (bit **`1` — Recessive**), cả 2 dây ở `~2.5V` (`V_diff = 0V`); ở trạng thái chủ động (bit **`0` — Dominant**), `CAN_H ≈ 3.5V`, `CAN_L ≈ 1.5V` (`V_diff ≈ 2.0V`).',
          'Nhờ bit `0` áp đảo bit `1` ở mức điện áp (Wired-AND), khi 2 hộp ECU cùng phát 1 lúc, cả hai vừa phát vừa nghe lại bus: ngay tại bit ID đầu tiên khác nhau, node nào phát `1` mà thấy bus đang là `0` sẽ lập tức dừng phát chuyển sang nghe, còn node có **CAN ID nhỏ hơn thắng tuyệt đối mà KHÔNG mất 1 micro-giây truyền dẫn nào** (Non-Destructive Arbitration)! Do đó thông điệp khẩn cấp (như phanh ABS `ID = 0x010`) luôn thắng tuyệt đối trước thông điệp điều hòa (`ID = 0x450`)!'
        ]
      },
      {
        title: 'Chương 2: Cấu trúc Khung CAN 2.0, Bit Stuffing & Bộ Đếm Lỗi Tự Cô Lập (Bus-Off)',
        paragraphs: [
          'Một khung dữ liệu CAN chuẩn gồm: `SOF (1b)` → `Arbitration ID (11-bit Standard hoặc 29-bit Extended)` → `DLC (4b: 0..8 byte)` → `Data (0..8 byte)` → **`CRC 15-bit`** (kiểm tra lỗi siêu chặt!) → **`ACK Slot`** (bất kỳ node nào trên bus nhận sạch đều kéo `0` vào khe ACK!) → `EOF`. Để giữ đồng bộ xung nhịp không có dây Clock, phần cứng tự động chèn 1 bit đảo sau mỗi 5 bit giống nhau liên tiếp (**Bit Stuffing**).',
          'Điểm ăn tiền giúp mạng CAN không bao giờ chết cả xe khi 1 cảm biến bị chập là **Fault Confinement**: mỗi node có 2 bộ đếm phần cứng **`TEC` (Transmit Error Counter)** và **`REC` (Receive Error Counter)**. Node lỗi nhẹ ở trạng thái `Error Active`; khi `TEC > 127` chuyển sang `Error Passive`; nếu `TEC > 255` nó tự ngắt kết nối khỏi bus (**`Bus-Off`**) để không phá rối toàn bộ các ECU còn lại!'
        ]
      },
      {
        title: 'Chương 3: Bộ Lọc ID Phần Cứng & Tính Bit Timing Chuẩn Sample Point 75–87.5%',
        paragraphs: [
          'Trên bus CAN 500 kbps có hàng nghìn khung mỗi giây — nếu để CPU hứng hết bằng ngắt sẽ quá tải ngay! Ngoại vi `bxCAN`/`FDCAN` trên STM32 có sẵn hàng chục **Filter Bank phần cứng** (chế độ List hoặc Mask `ID & Mask == Filter & Mask`) giúp chỉ đánh thức CPU đúng những ID bạn cần! Và luôn nhớ cấu hình bộ chia Bit Timing sao cho điểm lấy mẫu **`Sample Point = (1 + BS1) / (1 + BS1 + BS2)`** nằm trong khoảng vàng **`75% – 87.5%`** để khớp chuẩn với các thiết bị công nghiệp/ô tô khác!'
        ]
      }
    ],
    workedExample: 'Cấu hình STM32 `bxCAN` tốc độ **`500 kbps`** với `PCLK1 = 36 MHz`: Chọn `Prescaler = 4` → `f_TQ = 9 MHz` → cần `9 MHz / 500 kHz = 18 TQ/bit`. Phân bổ: `Sync = 1 TQ`, `BS1 = 14 TQ`, `BS2 = 3 TQ`, `SJW = 1 TQ` → `Sample Point = (1 + 14) / 18 = 83.3%` (hoàn hảo!). Tạo bộ lọc Mask chỉ nhận dải ID `0x200..0x20F`: `FilterID = 0x200 << 5`, `FilterMask = 0x7F0 << 5` (chú ý thanh ghi Filter 16-bit của bxCAN dịch trái 5 bit cho Standard ID 11-bit!).',
    realWorldDebug: 'Gọi `HAL_CAN_AddTxMessage()` xong thấy máy cứ gửi lặp đi lặp lại mãi không dừng rồi nhảy vào `Bus-Off`? Trên bus CAN BẮT BUỘC phải có ít nhất **2 Node đang hoạt động** (để node kia kéo bit `ACK` về `0`!) và **đủ 2 điện trở đầu cuối `120Ω`** (đo nguội giữa `CAN_H` và `CAN_L` phải ra **`60Ω`**!). Nếu test 1 bo duy nhất trên bàn, hãy bật chế độ **`CAN_MODE_LOOPBACK`**!',
    refs: ['Bosch CAN 2.0 Specification & ISO 11898-1', 'TI SLLA270 — CAN Physical Layer Requirements & Bus Termination']
  },

  'e2-l11': {
    readMin: 12,
    chapters: [
      {
        title: 'Chương 1: Debug Phần Cứng Chuyên Nghiệp Với SWD (Live Watch, SFR View & Watchpoint)',
        paragraphs: [
          'Gỡ lỗi bằng cách rải `printf()` khắp nơi vừa làm chậm hệ thống (phá hỏng timing thời gian thực), vừa bất lực khi chip bị treo HardFault! Giao tiếp **SWD (Serial Wire Debug — chỉ cần 2 dây `SWDIO` + `SWCLK` + `GND`, tùy chọn thêm `SWO` để bắn log tốc độ cao)** biến IDE thành kính hiển vi soi thẳng vào lõi chip đang chạy:',
          '(1) **SFR View (Special Function Registers):** dừng Breakpoint kiểm tra trực tiếp từng bit thật của `RCC`, `GPIO`, `USART`, `TIM`, `DMA` xem phần cứng có thực sự được bật chưa; (2) **Hardware Data Watchpoint (Cực mạnh!):** đặt bẫy ngay trên địa chỉ 1 biến toàn cục — CPU tự động dừng ĐÚNG dòng code đã ghi đè bậy vào biến đó (giải quyết trong 30 giây những lỗi Memory Corruption mà `printf` tìm cả tuần không ra!); (3) **Live Expressions:** theo dõi biến thay đổi real-time mà không cần dừng CPU!'
        ]
      },
      {
        title: 'Chương 2: Đo Thời Gian Thực Thi Chính Xác Tới Chu Kỳ Xung Nhịp Bằng `DWT->CYCCNT`',
        paragraphs: [
          'Muốn biết 1 hàm lọc số, hàm ngắt ISR hay hàm tính PID tốn chính xác bao nhiêu micro-giây mà không cần dùng thêm Timer nào? Mọi lõi Cortex-M3/M4/M7 đều có sẵn bộ đếm chu kỳ 32-bit **`DWT->CYCCNT`** (tăng +1 mỗi chu kỳ CPU — ở `168 MHz` độ phân giải đạt **`5.95 ns`**!). Chỉ cần bật 3 dòng (`CoreDebug->DEMCR |= TRCENA; DWT->CYCCNT = 0; DWT->CTRL |= CYCCNTENA;`), lấy hiệu `uint32_t dt = DWT->CYCCNT - t0;` là biết ngay hàm đó chạy mất chính xác bao nhiêu chu kỳ!'
        ]
      },
      {
        title: 'Chương 3: Logic Analyzer (PulseView / Saleae) — "Vũ Khí 150 Nghìn" Bắt Trọn Mọi Giao Thức',
        paragraphs: [
          'Một chiếc Logic Analyzer USB 8 kênh 24MHz (giá chỉ ~150.000đ) kết hợp phần mềm miễn phí **PulseView (sigrok)** giải mã tức thì UART, I2C, SPI, CAN, 1-Wire, PWM! Quy trình dùng chuẩn: (1) Luôn nối dây `GND` của Logic Analyzer vào mạch trước; (2) Đặt tần số lấy mẫu (Sample Rate) tối thiểu **`≥ 4–8×`** tốc độ tín hiệu (đo SPI `2 MHz` → đặt `≥ 16 MHz`); (3) Chèn 1 chân GPIO Debug bật lên `1` ở đầu ISR và tắt về `0` ở cuối ISR để nhìn trực quan độ dài ngắt, tần suất chạy Task RTOS và thời điểm giao tiếp ngoại vi trên cùng 1 trục thời gian!'
        ]
      }
    ],
    workedExample: 'Bắt lỗi biến `g_motor_speed` tự nhiên bị đổi thành `0xDEADBEEF` lúc chạy: Mở cửa sổ Breakpoints trong STM32CubeIDE / GDB → Thêm **Hardware Watchpoint** (`watch g_motor_speed`, chế độ Write) → Nhấn Resume → CPU lập tức dừng ngay dòng `buf[i] = val;` (lỗi ghi tràn mảng kế bên!) chỉ sau 2 giây!',
    realWorldDebug: 'Không kết nối được ST-Link với thông báo `No target connected`? Kiểm tra 4 điểm theo thứ tự: (1) Đo nguồn `VDD` của MCU đủ `3.3V` chưa (ST-Link chân `VAPP/TVCC` cần đọc áp mục tiêu!); (2) Dây `SWDIO/SWCLK` có nối chéo hay quá dài (> 20cm) không; (3) MCU đang ở chế độ Sleep/Stop hoặc tắt chân SWD → chuyển sang chế độ **Connect Under Reset** (nối thêm chân `NRST` vào ST-Link!); (4) Chân `BOOT0` có đang bị thả nổi không.',
    refs: ['ARM CoreSight Architecture & Cortex-M Debug (DWT / ITM / FPB)', 'Memfault Interrupt — Debugging Firmware with GDB & Hardware Watchpoints']
  },

  'e2-l12': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Tại Sao Flash NOR Chậm Hơn CPU 5–15 Lần & Cơ chế ART Accelerator',
        paragraphs: [
          'Công nghệ lưu trữ không bay hơi Flash NOR bên trong MCU có thời gian truy xuất vật lý khoảng `~30 ns` (tối đa ~30–33 MHz), trong khi lõi Cortex-M4/M7 chạy tới `168–480 MHz` (`2–6 ns/chu kỳ`)! Nếu không chèn các chu kỳ chờ **Flash Wait States (`FLASH->ACR.LATENCY`)**, CPU sẽ chốt dữ liệu trước khi cell Flash kịp ổn định mức điện áp → nạp mã lệnh sai bit và nổ HardFault tức khắc!',
          'Để CPU chạy `168 MHz` không bị khựng lại mỗi lần chờ 5 Wait States, ST thiết kế khối **ART Accelerator**: thay vì đọc từng lệnh 16/32-bit, nó đọc 1 phát trọn **128 bit (4–8 lệnh liên tiếp)** kèm bộ đệm Prefetch + 64 dòng Instruction Cache và 8 dòng Data Cache — giúp CPU đạt gần như **0-Wait-State Performance** thực tế!'
        ]
      },
      {
        title: 'Chương 2: Giải phẫu Bộ Nhớ Phân Tầng Trên STM32F4 / H7 (SRAM · CCM · DTCM · AXI)',
        paragraphs: [
          'Trên MCU cao cấp không chỉ có 1 cục RAM duy nhất! Ví dụ **STM32F407** có `112KB SRAM1` + `16KB SRAM2` (DMA truy cập được) và **`64KB CCM RAM`** (`0x1000_0000`, nối thẳng lõi CPU chạy cực nhanh nhưng **DMA hoàn toàn mù không truy cập được**!). Lên **STM32H7** còn tách hẳn `128KB DTCM` (0-wait-state cho CPU/Stack/Biến nóng, DMA1/2 không chạm được!), `512KB AXI SRAM` (D1 domain), `288KB SRAM1-3` (D2 domain cho Ethernet/USB/DMA) và `64KB SRAM4` (D3 domain cho BDMA)! Đọc sơ đồ **Bus Matrix** trong Reference Manual là kỹ năng bắt buộc trước khi cấp phát buffer DMA!'
        ]
      },
      {
        title: 'Chương 3: Lỗi Cache Coherency (D-Cache vs DMA) Trên Cortex-M7 & 2 Cách Giải Quyết Triệt Để',
        paragraphs: [
          'Khi bật **D-Cache** trên Cortex-M7 (`STM32F7/H7`, `i.MX RT`), D-Cache quản lý bộ nhớ theo từng khối **32 byte (Cache Line)**. Vì DMA đọc/ghi trực tiếp vào SRAM nằm dưới D-Cache, hai hiện tượng "ma" xảy ra: (1) **Sau DMA RX:** SRAM có dữ liệu mới nhưng CPU vẫn đọc bản cũ nằm trong D-Cache → phải gọi **`SCB_InvalidateDCache_by_Addr()`**; (2) **Trước DMA TX:** CPU vừa ghi dữ liệu mới vào D-Cache (chế độ Write-Back chưa đẩy xuống SRAM!), nên DMA gửi đi toàn dữ liệu cũ → phải gọi **`SCB_CleanDCache_by_Addr()`**!',
          'Cạm bẫy chí mạng của hàm Invalidate: nếu mảng `rx_buf` không căn lề 32-byte (`__attribute__((aligned(32)))`), thao tác xóa dòng Cache 32-byte sẽ xóa bay cả biến của module khác nằm chung dòng đó! Vì vậy cách làm sạch & nhàn nhất trong sản phẩm thật là dùng **MPU (Memory Protection Unit)** đánh dấu 1 vùng SRAM riêng (ví dụ 32KB `RAM_D2`) là **Non-Cacheable**, rồi đặt toàn bộ DMA Buffer vào vùng đó!'
        ]
      }
    ],
    workedExample: 'Cấu hình 1 vùng `32KB Non-Cacheable` cho toàn bộ DMA Buffer bằng MPU trên STM32H7 (`0x30000000`): `MPU_InitStruct.BaseAddress = 0x30000000; Size = MPU_REGION_SIZE_32KB; IsCacheable = MPU_ACCESS_NOT_CACHEABLE; IsBufferable = MPU_ACCESS_BUFFERABLE; TEX = MPU_TEX_LEVEL1;` → Mọi buffer đặt vào `.dma_sec` chạy đồng bộ 100% không bao giờ dính lỗi Cache!',
    realWorldDebug: 'Bo STM32H7 bật Ethernet LwIP hoặc UART DMA chạy lúc được lúc nhận toàn byte `0x00`, nhưng cứ tắt dòng `SCB_EnableDCache()` là chạy ngon ngay lập tức? 100% là lỗi Cache Coherency (chưa cấu hình MPU Non-Cacheable cho Ethernet RX/TX Descriptors & DMA Buffers)!',
    refs: ['ST AN4839 — Level 1 Cache on STM32F7 and STM32H7 Series', 'ST AN4838 — Managing Memory Protection Unit (MPU) in STM32 MCUs']
  },

  'e2-l13': {
    readMin: 14,
    chapters: [
      {
        title: 'Chương 1: Cơ chế Exception Stacking Tự Động 8 Thanh Ghi & Lý Do Hàm Ngắt Là Hàm C Thuần',
        paragraphs: [
          'Kiến trúc ARM Cortex-M được thiết kế đồng bộ hoàn hảo với chuẩn gọi hàm **AAPCS (ARM Architecture Procedure Call Standard)**: chuẩn AAPCS quy định mọi hàm C được phép tự do dùng 8 thanh ghi `R0–R3, R12, LR, PC, xPSR` (Caller-Saved) và tự có trách nhiệm cất/khôi phục `R4–R11` (Callee-Saved) nếu dùng tới. Ngay khi có ngắt, **phần cứng NVIC tự động đẩy đúng 8 thanh ghi Caller-Saved (32 byte)** xuống Stack hiện hành (`MSP` hoặc `PSP`) trong **12 chu kỳ xung nhịp**!',
          'Nhờ sự khéo léo đó, mọi hàm ISR trên ARM Cortex-M chỉ cần là một hàm `void foo_IRQHandler(void)` bằng C hoàn toàn bình thường (không cần từ khóa đặc biệt như `__interrupt` của 8051/AVR/PIC!). Đồng thời phần cứng nạp mã đặc biệt **`EXC_RETURN`** (`0xFFFFFFF1 / F9 / FD`) vào thanh ghi `LR` — khi cuối hàm thực thi `BX LR`, phần cứng nhận diện mã này để tự bung ngược 8 thanh ghi khỏi Stack!'
        ]
      },
      {
        title: 'Chương 2: Tail-Chaining (6 Chu Kỳ) & Late-Arrival — Bí Mật Độ Trễ Xác Định của Cortex-M',
        paragraphs: [
          'Trên vi xử lý truyền thống, nếu ngắt #2 đang chờ khi ngắt #1 kết thúc, CPU phải tốn 12 chu kỳ bung Stack của ngắt #1 rồi lại tốn 12 chu kỳ cất đúng 8 thanh ghi đó cho ngắt #2 (= 24 chu kỳ vô ích!). Cơ chế **Tail-Chaining** của NVIC nhận ra ngắt #2 đang Pending nên giữ nguyên Stack Frame đó và nhảy thẳng vào ISR #2 chỉ mất **6 chu kỳ**!',
          'Tương tự, cơ chế **Late-Arrival**: giả sử CPU vừa mới bắt đầu đẩy Stack cho một ngắt ưu tiên thấp (Priority 10) ở chu kỳ thứ 4, bất ngờ một ngắt ưu tiên cao (Priority 1) ập tới — phần cứng tận dụng luôn quá trình đẩy Stack đang làm dở rồi đổi hướng nhảy phục vụ ngắt Priority 1 trước!'
        ]
      },
      {
        title: 'Chương 3: Bẫy Đường Ống Ghi (Pipelined Bus Write) Gây Bắn Ngắt Kép (Spurious Double IRQ)',
        paragraphs: [
          'Một lỗi cực tinh vi chỉ xuất hiện trên chip chạy nhanh (Cortex-M4/M7): bạn xóa cờ ngắt ngoại vi (`TIM2->SR = ~TIM_SR_UIF;`) ở dòng CUỐI CÙNG của hàm ISR rồi thoát ngay. Vì CPU chạy `168–480 MHz` còn bus `APB` chạy `42 MHz`, lệnh ghi xóa cờ vẫn đang nằm chờ trong bộ đệm ghi (Write Buffer) chưa kịp tới thanh ghi `TIM2->SR` khi CPU thoát ISR → NVIC thấy dây ngắt vẫn đang ở mức `1` nên gọi lại hàm ISR thêm **1 lần nữa hoàn toàn vô ích**! Cách tránh tuyệt đối: xóa cờ ở ĐẦU hàm ISR, hoặc đọc ngược lại thanh ghi ngoại vi 1 lần (`(void)TIM2->SR; __DSB();`) để ép lệnh ghi hoàn tất thật sự trên bus!'
        ]
      }
    ],
    workedExample: 'So sánh thời gian phục vụ 2 ngắt liên tiếp trên Cortex-M4 chạy `100 MHz` (`10 ns/chu kỳ`): Vào ISR1 = `12 cyc (120 ns)` → Chuyển thẳng sang ISR2 nhờ Tail-Chaining = `6 cyc (60 ns)` → Thoát ISR2 = `12 cyc (120 ns)`. Tổng chi phí chuyển ngữ cảnh phần cứng chỉ vỏn vẹn **`300 ns`**!',
    realWorldDebug: 'Thấy hàm ngắt Timer bắn 2 lần liên tiếp cho mỗi 1 chu kỳ đếm (đặc biệt trên STM32F4/F7/H7)? Thêm ngay dòng đọc ngược thanh ghi trạng thái `(void)TIMx->SR;` sau lệnh xóa cờ `TIMx->SR = ~TIM_SR_UIF;` — lỗi bắn ngắt kép biến mất tức thì!',
    refs: ['Joseph Yiu — The Definitive Guide to ARM Cortex-M3/M4 (Ch. 7–9)', 'ARM Application Note AN321 — Memory Barrier Instructions & IRQ Clearing']
  },

  'e2-l14': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Tại Sao Cầu H / Biến Tần Nổ Ngay Nếu Thiếu Dead-Time Phần Cứng?',
        paragraphs: [
          'Trong mạch nửa cầu (Half-Bridge: MOSFET Trên Q1 nối `+24V`, MOSFET Dưới Q2 nối `GND`), thực tế MOSFET KHÔNG tắt ngay lập tức khi điện áp Gate về 0V mà cần khoảng thời gian xả tụ cổng `t_d(off) + t_f` (khoảng `50–500 ns` tùy MOSFET và Gate Driver). Nếu bạn xuất 2 xung đảo nhau sát khít không có khe nghỉ, Q2 đã kịp mở trong khi Q1 chưa kịp tắt hẳn → tạo đường ngắn mạch trực tiếp từ `+24V` xuống `GND` (**Shoot-Through**), dòng vọt lên hàng trăm Ampe làm nổ tung cầu H trong chớp mắt!',
          'Bộ **Advanced Timer (`TIM1 / TIM8`)** giải quyết triệt để ở mức phần cứng: từ 1 thanh ghi `CCR1` duy nhất, phần cứng tự sinh cặp xung **`CH1` và `CH1N`** có chèn tự động khoảng thời gian chết **Dead-Time (`t_DT`)** ép CẢ HAI chân cùng ở trạng thái `OFF` trước mỗi lần chuyển mạch!'
        ]
      },
      {
        title: 'Chương 2: Chân Cắt Khẩn Cấp `BKIN` (Break Input) & Chế độ Center-Aligned PWM',
        paragraphs: [
          'Khi động cơ bị kẹt trục hay ngắn mạch pha, phần mềm đọc ADC + chạy ngắt mất vài micro-giây là QUÁ CHẬM để cứu MOSFET/IGBT! Chân phần cứng **`TIM1_BKIN`** nối trực tiếp với ngõ ra IC Comparator so sánh dòng Shunt: ngay tích tắc dòng vượt ngưỡng, phần cứng `TIM1` tự động xóa bit `MOE` và đẩy toàn bộ 6 chân PWM 3 pha về trạng thái an toàn (`OSSI/OSSR`) trong **`< 30 ns`** — kể cả lúc CPU đang bị treo HardFault!',
          'Để điều khiển động cơ BLDC/PMSM (FOC) siêu êm, ta chạy Timer ở **Center-Aligned Mode** (đếm lên `0→ARR` rồi đếm xuống `ARR→0`): 3 xung pha đối xứng quanh tâm chu kỳ giúp giảm mạnh hài sóng dòng điện, đồng thời kích `TIM1 TRGO` cho ADC đo dòng đúng giữa tâm xung (xa hoàn toàn thời điểm đóng cắt MOSFET đầy nhiễu!).'
        ]
      },
      {
        title: 'Chương 3: Đồng bộ Master-Slave Timer & Phép Đo Chính Xác Không Sai Số',
        paragraphs: [
          'Nhờ ma trận kết nối nội (`ITR0..ITR3`), bạn có thể ghép nối 2 Timer hoàn toàn bằng phần cứng: ví dụ `TIM2` (Master) xuất tín hiệu `TRGO` mỗi `1.000s` đóng mở cổng `TIM3` (Slave ở Gated Mode) đếm số xung từ cảm biến lưu lượng/tốc độ → đo chính xác tần số mà không hề bị ảnh hưởng bởi độ trễ ngắt phần mềm!'
        ]
      }
    ],
    workedExample: 'Tính mã `BDTR.DTG` trên `TIM1` (`f_TIM = 168 MHz` → `t_DTS = 5.95 ns`) để có Dead-Time an toàn `1.0 µs` cho cầu H MOSFET (có `t_off = 250 ns`): Cần `1000 / 5.95 = 168 ticks` (vượt 127 của dải 1!). Chọn dải 2 (`DTG[7:6] = 10`, công thức `t_DT = (64 + DTG[5:0]) × 2 × t_DTS`): `168 / 2 = 84` → `DTG[5:0] = 84 − 64 = 20` → **`DTG = 0x80 | 20 = 0x94`** → `t_DT = 84 × 11.9 ns = 1.00 µs` chính xác!',
    realWorldDebug: 'Cấu hình `TIM1` xuất PWM `CH1` và `CH1N` đúng hết nhưng đo trên Oscilloscope cả 2 chân nằm im 0V? Kiểm tra ngay 2 điểm: (1) Đã bật bit **`TIM1->BDTR |= TIM_BDTR_MOE`** chưa (chỉ TIM1/TIM8 mới có khóa MOE!); (2) Nếu có bật chân `BKIN` (`BKE = 1`), kiểm tra cực tính `BKP` xem chân `BKIN` đang ở trạng thái kích lỗi làm khóa cứng PWM không!',
    refs: ['ST AN4013 & AN4776 — Advanced-Control Timer (TIM1/TIM8) Cookbook', 'TI TIDU032 — Dead-Time Optimization in Half-Bridge Power Stages']
  },

  'e2-l15': {
    readMin: 13,
    chapters: [
      {
        title: 'Chương 1: Kiến trúc DMA — Giải Phóng CPU Khỏi Công Việc "Bốc Vác" Từng Byte',
        paragraphs: [
          'Nếu thu âm thanh I2S `48 kHz` stereo 16-bit (192.000 byte/giây) hay vẽ màn hình LCD SPI 320×240 (153.600 byte/khung) bằng vòng lặp hoặc ngắt từng byte, CPU bị chiếm 80–100% thời gian chỉ để làm mỗi việc copy byte từ ngoại vi vào RAM! Bộ **DMA (Direct Memory Access)** là một bộ xử lý phụ chuyên copy dữ liệu trực tiếp giữa Ngoại vi ↔ RAM (hoặc RAM ↔ RAM) qua Bus Matrix. CPU chỉ cần cấu hình 4 thông số: **Địa chỉ nguồn (`PAR`)**, **Địa chỉ đích (`M0AR`)**, **Số lượng phần tử (`NDTR`)**, **Hướng + Tăng địa chỉ (`PINC=0, MINC=1`)**, rồi bấm Start và đi làm việc khác!'
        ]
      },
      {
        title: 'Chương 2: Kỹ thuật Ping-Pong (Circular DMA + Ngắt `HT` & `TC`) Cho Luồng Liên Tục 0% Rớt Mẫu',
        paragraphs: [
          'Với luồng dữ liệu liên tục không bao giờ ngừng (ADC đo rung động, cảm biến dòng điện, âm thanh I2S), tuyệt đối không dùng `Normal Mode` (phải dừng DMA → xử lý → bật lại DMA → mất sạch dữ liệu ở khe hở giữa 2 lần!). Thay vào đó, ta dùng **Circular Mode** với mảng kích thước `2N`: khi DMA điền xong nửa đầu `[0..N-1]`, phần cứng bắn ngắt **Half-Transfer (`HT`)** và lập tức chạy thẳng sang nửa sau `[N..2N-1]` không trễ 1 chu kỳ nào! CPU tranh thủ xử lý nửa đầu; khi xong nửa sau, DMA bắn **Transfer-Complete (`TC`)** và tự quay về `0`, CPU xử lý nửa sau! Điều kiện duy nhất để 0% mất mẫu là **thời gian xử lý của CPU phải nhỏ hơn thời gian DMA nạp đầy 1 nửa đệm (`T_proc < T_half`)**!'
        ]
      },
      {
        title: 'Chương 3: DMA Double-Buffer Mode (STM32F4/H7), FIFO Burst & Chống Overrun',
        paragraphs: [
          'Trên STM32F4/F7/H7, bộ điều khiển DMA2 còn hỗ trợ phần cứng **Double-Buffer Mode (`M0AR` và `M1AR`)**: thay vì 1 mảng lớn chia đôi, bạn cấp 2 con trỏ mảng hoàn toàn tách biệt (có thể tráo đổi động từ Pool đệm!), và bật **FIFO 16-byte + Burst 4-beat** giúp gom 4 lần đọc 8-bit từ UART/SPI thành 1 lần ghi 32-bit vào SRAM, giảm tải Bus Matrix tới 75%!'
        ]
      }
    ],
    workedExample: 'Thu dữ liệu UART tốc độ `2 Mbps` với độ dài gói thay đổi: Dùng Circular DMA `rx_buf[512]` + bật 3 ngắt (`DMA HT`, `DMA TC`, `UART IDLE`). Mỗi khi 1 trong 3 ngắt bắn ra, tính vị trí hiện tại của DMA: `uint16_t pos = 512U - __HAL_DMA_GET_COUNTER(&hdma_rx);`. So sánh `pos` với `old_pos` (xử lý 2 đoạn nếu `pos < old_pos` do quay vòng) để rút sạch từng byte mới đẩy sang Parser!',
    realWorldDebug: 'Bật DMA truyền mảng `uint16_t` ra ADC/SPI nhưng thấy dữ liệu bị nhảy cách hoặc sai mất một nửa? Kiểm tra ngay 2 thông số kích thước dữ liệu **`PSIZE` (Peripheral Data Width)** và **`MSIZE` (Memory Data Width)** phải khớp chính xác (`Half-Word 16-bit` cho mảng `uint16_t`, `Byte 8-bit` cho `uint8_t`) — và nhớ thanh ghi `NDTR` đếm theo **SỐ PHẦN TỬ**, không phải số byte!',
    refs: ['ST AN4031 — Using the STM32F2, STM32F4 and STM32F7 Series DMA Controller', 'STM32F4 Reference Manual (RM0090) — Chapter 10: DMA Controller']
  }
});
