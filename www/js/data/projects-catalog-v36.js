window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   Study Master Academy v2.1 — Upgraded 16-Section Project Catalog (Batch 3)
   5 Beginner + 5 Intermediate + 5 Advanced + 1 Professional Capstone
   Every project includes:
     - Worked numerical Circuit & Firmware Calculations (zero placeholders!)
     - Measurable Learning Objectives & Prerequisite Lessons
     - Block Diagram, Implementation Stages, Expected Results, Failure Modes,
       Engineering Checklist, Possible Improvements & Practice Center Links.
   ========================================================================== */
(function () {
  const REF_NOTE = 'Cấu hình phần cứng tham chiếu học thuật — cần tự đối chiếu datasheet, tính lại công suất/nhiệt và đo kiểm trên mạch thật trước khi đặt gia công PCB.';

  function makeProject(cfg) {
    const shortName = cfg.title.split(' ').slice(0, 2).join(' ');
    return {
      id: cfg.id,
      sortLevel: cfg.level,
      badge: `L${cfg.level} · ${shortName}`,
      level: cfg.tierLabel,
      title: cfg.title,
      problem: `${cfg.summary} (${REF_NOTE})`,
      learningObjectives: cfg.learningObjectives,
      prerequisiteLessons: cfg.prerequisiteLessons,
      specs: cfg.req,
      blockDiagram: cfg.blockDiagram,
      architecture: cfg.hw,
      components: cfg.hardwareRef,
      calculations: cfg.calculations,
      firmware: cfg.fw,
      pcb: cfg.pcb,
      implementationStages: cfg.stages,
      bringup: cfg.test,
      expectedResults: cfg.expectedResults,
      debuggingScenarios: cfg.debuggingScenarios,
      commonFailureModes: cfg.failureModes,
      engineeringChecklist: cfg.checklist,
      possibleImprovements: cfg.improvements,
      relatedCalcs: cfg.relatedCalcs || [],
      relatedDebug: cfg.relatedDebug || [],
      deliverables: cfg.milestones
    };
  }

  const EXTRA_PROJECTS = [
    // --- BEGINNER (4 extra + proj-l1 = 5 Beginner) ---
    makeProject({
      id: 'proj-b-02-button', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'Button Debounce & Multi-Click Controller',
      hardwareRef: 'STM32F103 / MCU 3.3V · Tactile Switch · 10 kΩ Pull-up + 1 kΩ Series + 100 nF RC · TVS ESD5Z3.3',
      summary: 'Bộ điều khiển nút nhấn chống dội phần cứng RC + máy trạng thái phần mềm nhận diện Click / Double-Click / Long-Press 2 giây không dùng HAL_Delay.',
      learningObjectives: [
        'Tính hằng số thời gian τ = R·C và thời gian xác lập 5τ cho mạch lọc chống dội phần cứng.',
        'Thiết kế Finite State Machine 4 trạng thái (IDLE → DEBOUNCE → PRESSED → HOLD) non-blocking chạy trên SysTick 1 ms.',
        'Đo kiểm thời gian dội cơ khí thực tế của công tắc trên Oscilloscope để chọn ngưỡng debounce có cơ sở.'
      ],
      prerequisiteLessons: ['e1-l1', 'e2-l3', 'e4-l1'],
      blockDiagram: '[Tactile SW] ──(1kΩ)──┬──(10kΩ Pull-up 3V3)──► [STM32 GPIO/EXTI] ──► [SysTick 1ms FSM] ──► [Event Queue: Click/Dbl/Hold]\n                      └──(100nF + TVS)──► GND',
      req: 'Độ trễ phản hồi < 30 ms, loại bỏ 100% dội cơ khí (thường 5–15 ms), tiêu thụ CPU < 1%.',
      hw: 'Nút nhấn kéo xuống GND qua R_series = 1 kΩ hạn dòng phóng tụ + R_pullup = 10 kΩ + C = 100 nF vào chân Schmitt Trigger input của STM32.',
      calculations: '1) Khi thả nút (sạc tụ qua R_pu = 10 kΩ): τ_rise = 10 kΩ × 100 nF = 1.0 ms; điện áp đạt ngưỡng V_IH (0.7×3.3V = 2.31V) sau t ≈ 1.2×τ = 1.2 ms.\n2) Khi nhấn nút (xả tụ qua R_s = 1 kΩ): τ_fall = 1 kΩ × 100 nF = 0.1 ms, dòng đỉnh qua tiếp điểm I_peak = 3.3V / 1 kΩ = 3.3 mA (không gây cháy rỗ tiếp điểm như nối tụ trực tiếp!).\n3) Thời gian xác nhận phần mềm: T_debounce = 20 ms > 15 ms dội tối đa.',
      pcb: 'Đặt tụ lọc 100 nF và TVS ESD sát công tắc ngoài; đường mass ngắn về mặt GND; tránh đi dây nút nhấn song song dây PWM.',
      fw: 'Finite State Machine 4 trạng thái (IDLE → DEBOUNCE → PRESSED → HOLD) cập nhật bằng SysTick 1 ms + bộ đếm cửa sổ 300 ms cho Double-Click.',
      stages: ['Tính RC và xác nhận ngưỡng Schmitt Trigger V_IL/V_IH', 'Viết FSM 1 ms non-blocking trên STM32', 'Đo dạng sóng thật và stress-test 200 lần bấm'],
      test: 'Đo dạng sóng chân nút nhấn trên máy hiện sóng (chế độ Single Trigger) khi bấm nhanh; test 200 lần bấm liên tiếp.',
      expectedResults: '0 lần kích hoạt kép (false trigger) trong 200 lần bấm; phản hồi Click < 25 ms; Hold kích đúng 2000 ± 20 ms.',
      debuggingScenarios: ['dbg-07-isr-volatile'],
      failureModes: ['Không có điện trở 1 kΩ nối tiếp → tụ 100 nF xả dòng đỉnh lớn gây hàn dính tiếp điểm công tắc.', 'Gọi `HAL_Delay(20)` bên trong `EXTI_IRQHandler` làm treo toàn bộ hệ thống ngắt cùng mức ưu tiên!'],
      checklist: ['Đã có điện trở hạn dòng xả tụ 1 kΩ chưa?', 'FSM đã hoàn toàn không dùng `HAL_Delay()` chưa?', 'Đã xử lý trường hợp giữ nút lúc bật nguồn chưa?'],
      improvements: ['Mở rộng sang ma trận phím 4×4 dùng quét Timer + diode chống ghosting.'],
      relatedCalcs: ['rc-filter', 'ohms-law'],
      relatedDebug: ['dbg-07-isr-volatile'],
      milestones: ['Hoàn thành tính toán RC chống dội & dòng xả tiếp điểm', 'Cài đặt FSM non-blocking không dùng HAL_Delay', 'Test đủ 3 sự kiện Click / Double-Click / Long-Press 0% lỗi']
    }),
    makeProject({
      id: 'proj-b-03-pwm', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'Precision PWM Dimmer & Servo Controller',
      hardwareRef: 'STM32 Timer PWM · Logic-level N-MOSFET (AO3400 / IRLZ44N) · R_g 100 Ω + R_pd 100 kΩ · Flyback Diode SS34',
      summary: 'Điều chỉnh độ sáng LED công suất 12 V / 2 A bằng PWM 25 kHz (không kêu rít) hoặc góc quay Servo 50 Hz (xung 1.0–2.0 ms) kèm đường cong Gamma 2.2 mượt.',
      learningObjectives: [
        'Tính chính xác PSC, ARR, CCR và độ phân giải PWM cho hai dải tần số khác nhau (25 kHz LED và 50 Hz Servo).',
        'Tính tổn hao dẫn & nhiệt độ tiếp giáp MOSFET ở dòng tải 2 A có xét hệ số nhiệt độ.',
        'Áp dụng thanh ghi Preload (`OCxPE`) và trở pull-down Gate `100 kΩ` để triệt tiêu xung glitch lúc đổi Duty và lúc Reset.'
      ],
      prerequisiteLessons: ['e1-l3', 'e2-l4'],
      blockDiagram: '[STM32 TIM3_CH1 (3.3V PWM)] ──(100Ω)──┬──► [N-MOSFET Gate] ──► [12V LED/Load + Flyback SS34]\n                                      └──(100kΩ Pull-Down)──► GND',
      req: 'Độ phân giải Duty ≥ 10-bit (> 1000 bước), không nhấp nháy trên camera (25 kHz), MOSFET mát < 50 °C ở 2 A.',
      hw: 'TIM3_CH1 → R_gate = 100 Ω hạn dòng đỉnh chân GPIO → Logic-level N-MOSFET (R_DS(on) đặc tả ở V_GS = 2.5–3.3 V) + R_pd = 100 kΩ.',
      calculations: '1) PWM 25 kHz trên STM32F103 (`f_TIM = 72 MHz`): đặt `PSC = 0` → `ARR = 72,000,000 / 25,000 − 1 = 2879` (2880 bước ≈ 11.5-bit!).\n2) Servo 50 Hz (`T = 20 ms`): đặt `PSC = 71` (`f_tick = 1 MHz`, 1 tick = 1 µs) → `ARR = 19999`; góc 0°/90°/180° tương ứng `CCR = 1000 / 1500 / 2000`.\n3) Tổn hao AO3400 ở 2 A (`R_DS(on) @ 3.3V ≈ 35 mΩ`, nóng ×1.4 = 49 mΩ): `P_cond = 2² × 0.049 = 0.196 W` → `ΔT ≈ 0.196 × 125 °C/W ≈ 24.5 °C` (mát!).\n4) Dòng đỉnh chân GPIO qua `R_g = 100 Ω`: `I_pk = 3.3V / 100 Ω = 33 mA` (đổi sang `180–220 Ω` nếu muốn giữ `≤ 15 mA` an toàn chân STM32!).',
      pcb: 'Vòng dòng công suất 12 V tách gọn khỏi vùng analog/reset MCU; đường 2 A rộng ≥ 1.0 mm (1 oz, ΔT = 10°C).',
      fw: 'Bảng tra Gamma 2.2 nội suy 256 mức → ánh xạ sang CCR `0..2879`, bật `OC1PE` + `ARPE` tránh glitch giữa chu kỳ.',
      stages: ['Tính PSC/ARR cho 25 kHz & 50 Hz + kiểm tra dòng Gate', 'Lắp mạch MOSFET có pull-down 100 kΩ', 'Đo tần số/Duty & nhiệt độ thực tế ở tải 2 A'],
      test: 'Đo tần số 25.00 kHz và độ rộng xung tại 10%, 50%, 90% Duty bằng Oscilloscope; bấm giữ nút Reset xác nhận LED TẮT hoàn toàn.',
      expectedResults: 'Tần số đúng 25.00 kHz ± 0.1%; độ sáng tăng mượt mắt không nhảy bậc ở vùng 1–10%; T_MOSFET < 55 °C.',
      debuggingScenarios: ['dbg-06-timer-2x'],
      failureModes: ['Dùng MOSFET thường (IRF540N cần V_GS = 10 V) lái bằng 3.3 V → MOSFET nóng bỏng/cháy.', 'Quên `100 kΩ` pull-down ở Gate → đèn lóe sáng tối đa mỗi khi nạp firmware!'],
      checklist: ['Đã xác nhận datasheet MOSFET có đặc tả `R_DS(on)` tại `V_GS ≤ 3.3 V` chưa?', 'Đã bật `OCxPE` (Preload) cho kênh PWM chưa?', 'Đã kiểm tra dòng nạp Gate không vượt 20 mA của chân STM32 chưa?'],
      improvements: ['Chuyển sang mạch Constant-Current Buck LED Driver nếu công suất LED > 10 W.'],
      relatedCalcs: ['stm32-timer', 'pwm-calc', 'mosfet-loss'],
      relatedDebug: ['dbg-06-timer-2x'],
      milestones: ['Tính chính xác PSC, ARR, độ phân giải & tổn hao MOSFET', 'Lắp mạch lái MOSFET có pull-down 100 kΩ & R_g chuẩn', 'Đo kiểm dạng sóng PWM mượt 0 glitch trên Oscilloscope']
    }),
    makeProject({
      id: 'proj-b-04-uart', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'UART CLI Command Console (DMA + Ring Buffer)',
      hardwareRef: 'STM32 USART1 · USB-TTL CP2102N (3.3V) · 2× 33 Ω Series · TVS ESD5Z3.3 · 115200-8N1',
      summary: 'Giao diện dòng lệnh nhúng qua UART hỗ trợ lệnh cấu hình thiết bị thời gian thực không bao giờ rớt ký tự nhờ DMA Circular + IDLE Interrupt + Ring Buffer.',
      learningObjectives: [
        'Tính chính xác thanh ghi `USART_BRR` (`OVER16` & `OVER8`) và kiểm tra sai số Baudrate `< ±2%`.',
        'Triển khai kiến trúc Circular DMA + UART IDLE Line IRQ + SPSC Ring Buffer không mất byte khi nhận chuỗi độ dài bất kỳ.',
        'Viết bộ phân tích cú pháp an toàn bộ nhớ (`strnlen`, `snprintf`, kiểm tra độ dài) chống Buffer Overflow và xử lý cờ `ORE`.'
      ],
      prerequisiteLessons: ['e2-l6', 'e2-l15', 'e1-l6'],
      blockDiagram: '[PC Terminal] ◄──(USB-TTL 3.3V)──► [USART1 RX DMA Circular 256B] ──(IDLE/HT/TC IRQ)──► [Ring Buffer 512B] ──► [CLI Parser] ──► [TX DMA]',
      req: 'Nhận lệnh tốc độ 115200 bps liên tục (burst 1000 dòng), 0% mất gói, 0 lỗi Buffer Overflow, phản hồi < 5 ms.',
      hw: 'Nối chéo TX-RX, GND chung; điện trở 33 Ω nối tiếp sát chân TX chống ringing; TVS bảo vệ cổng ngoài.',
      calculations: '1) STM32F4 (`f_PCLK2 = 84 MHz`, `115200 bps`, `OVER16`): `USARTDIV = 84e6 / (16 × 115200) = 45.5729` → `M = 45 (0x2D)`, `F = round(0.5729 × 16) = 9` → `BRR = 0x02D9`; Baud thực = `115,167 bps` (sai số `-0.028%`, tuyệt đối an toàn!).\n2) Thời gian truyền 1 byte 8N1 (10 bit): `10 / 115200 = 86.8 µs`. Nửa DMA buffer `128 byte` đầy sau `128 × 86.8 µs = 11.1 ms` → main loop chỉ cần rút dữ liệu với chu kỳ `< 10 ms` là 0% Overrun.',
      pcb: 'Connector UART đặt sát mép bo, thêm TVS 5V/3.3V bảo vệ chân TX/RX khỏi tĩnh điện khi cắm dây nóng.',
      fw: 'DMA Circular buffer 256 B + UART IDLE/HT/TC IRQ tính `pos = BUF_LEN - NDTR` đẩy vào Ring Buffer lock-free (power-of-2 size) + Parser dùng `snprintf` an toàn.',
      stages: ['Tính BRR & cấu hình UART DMA Circular + IDLE', 'Cài đặt Ring Buffer SPSC (head/tail volatile)', 'Viết CLI Parser & stress-test 1000 lệnh bằng Python script'],
      test: 'Dùng Python `pyserial` bắn liên tục 1.000 dòng lệnh hợp lệ + lệnh dài 500 ký tự vượt chuẩn, xác nhận 0 lỗi ORE & 0 crash.',
      expectedResults: '1000/1000 lệnh hợp lệ nhận đủ 100%; lệnh quá dài bị từ chối sạch kèm mã lỗi, không ghi đè RAM bên cạnh.',
      debuggingScenarios: ['dbg-01-uart-rx', 'dbg-08-buffer-overflow'],
      failureModes: ['Quên xóa cờ `ORE` (Overrun Error) → UART ngắt nhận vĩnh viễn sau một burst nhiễu.', 'Dùng `strcpy`/`sprintf` không giới hạn độ dài khi copy lệnh vào stack buffer 64 byte → HardFault!'],
      checklist: ['Đã kích hoạt cả 3 ngắt `IDLE`, `DMA_HT` và `DMA_TC` để không sót gói lớn hơn nửa buffer chưa?', 'Đã dùng kích thước Ring Buffer là lũy thừa của 2 (`256/512`) chưa?', 'Đã kiểm tra sai số baudrate thực `< ±2%` chưa?'],
      improvements: ['Nâng cấp sang binary framing + CRC-16 cho kênh Telemetry tốc độ 921600 bps.'],
      relatedCalcs: ['uart-baud'],
      relatedDebug: ['dbg-01-uart-rx', 'dbg-08-buffer-overflow'],
      milestones: ['Tính BRR & cấu hình UART DMA Circular + IDLE Line', 'Viết Ring Buffer & Parser chống Buffer Overflow', 'Stress-test 1.000 gói tin 0% mất gói, 0 ORE']
    }),
    makeProject({
      id: 'proj-b-05-temp', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'Smart Temperature Monitor & Alarm',
      hardwareRef: 'STM32 ADC 12-bit · NTC 10k B3950 ±1% · R_fixed 10k ±1% · C_f 100 nF · OLED SSD1306 · Buzzer + 2N7002',
      summary: 'Giám sát nhiệt độ phòng/tản nhiệt chính xác ±0.5 °C bằng cầu phân áp NTC + phương trình Beta, lọc nhiễu ADC và cảnh báo có Hysteresis.',
      learningObjectives: [
        'Tính điện trở NTC, điện áp ADC, độ nhạy (mV/°C) và trở kháng tương đương Thévenin tại điểm nhiệt độ làm việc.',
        'Áp dụng phương trình Beta `1/T = 1/T0 + (1/B)·ln(R_ntc/R0)` (tính bằng Kelvin!) và kiểm chứng độ tự nung (Self-Heating) của NTC.',
        'Thiết kế ngưỡng cảnh báo có trễ Hysteresis (±1.5 °C) tránh đóng/ngắt còi/rơ-le liên tục quanh ngưỡng.'
      ],
      prerequisiteLessons: ['e1-l1', 'e2-l5'],
      blockDiagram: '[3.3V VDDA] ──(10kΩ 1%)──┬──(100nF)──► [STM32 ADC1 + DMA] ──► [Avg 16x + Beta Eq] ──► [OLED + Hysteresis Alarm]\n                         └──(NTC 10k)──► GND',
      req: 'Cập nhật 2 Hz, lọc trung bình 16 mẫu, sai số quy đổi < ±0.5 °C trong dải 15–60 °C, Hysteresis bật 40.0 °C / tắt 38.5 °C.',
      hw: 'Cầu phân áp R_fixed = 10 kΩ (1%) trên + NTC 10 kΩ dưới (tỷ số học ratiometric với VDDA giúp triệt tiêu sai số điện áp nguồn!) + tụ C_f = 100 nF.',
      calculations: '1) Tại 25 °C (`R_ntc = 10 kΩ`): `V_adc = 3.3 × 10/(10+10) = 1.65 V` (mã ADC = `2048`), `R_th = 10k || 10k = 5.0 kΩ`.\n2) Công suất tự nung trên NTC ở 25 °C: `P_ntc = (1.65 V)² / 10,000 Ω = 0.272 mW` → với hệ số tiêu tán NTC ~`2 mW/°C`, tự nung chỉ `0.14 °C` (an toàn!).\n3) Tại 50 °C (`B = 3950 K`): `R_ntc = 10k × exp(3950 × (1/323.15 − 1/298.15)) = 3.588 kΩ` → `V_adc = 3.3 × 3.588 / 13.588 = 0.871 V` (mã ADC ≈ `1081`).\n4) Lưu ý Ratiometric: `R_ntc = R_fixed × ADC / (4096 − ADC)` — KHÔNG phụ thuộc sai số tuyệt đối của `3.3 V` nếu cả cầu và `VREF+` dùng chung 1 nguồn!',
      pcb: 'Cách ly vùng nhiệt nguồn/BJT khỏi NTC bằng khe cắt nhiệt (thermal slot) nếu cảm biến hàn trên bo; tụ 100 nF đặt sát chân ADC.',
      fw: 'ADC + DMA lấy 16 mẫu trung bình + công thức Ratiometric + phương trình Beta + Hysteresis state machine.',
      stages: ['Tính cầu phân áp Ratiometric & kiểm tra Self-Heating', 'Cài đặt ADC DMA + bộ lọc 16 mẫu + công thức Beta', 'Hiệu chuẩn đối chiếu 2 điểm nhiệt độ & kiểm tra Hysteresis'],
      test: 'Đối chiếu với nhiệt kế chuẩn ở 2 điểm (nhiệt độ phòng ~25 °C và nước ấm ~50 °C); tăng giảm nhiệt quanh 40 °C kiểm tra Hysteresis.',
      expectedResults: 'Chênh lệch < ±0.5 °C so với nhiệt kế tham chiếu; còi bật đúng 40.0 °C và chỉ tắt khi tụt xuống ≤ 38.5 °C.',
      debuggingScenarios: ['dbg-05-dma-silent'],
      failureModes: ['Quên cộng `273.15` đổi từ °C sang Kelvin trong phương trình Beta → ra kết quả sai hoàn toàn.', 'Dùng điện trở `R_fixed` quá nhỏ (vd 1 kΩ) khiến dòng qua NTC lớn gây tự nung sai lệch +2–3 °C.'],
      checklist: ['Cầu phân áp NTC có dùng chung nguồn `VDDA/VREF+` để hưởng lợi tính ratiometric chưa?', 'Đã bảo vệ tránh chia cho 0 khi `ADC = 0` (chập NTC) hoặc `ADC = 4095` (đứt dây NTC) chưa?', 'Đã có diode dập xung ngược cho Buzzer chưa?'],
      improvements: ['Thay NTC bằng cảm biến số SHT30/TMP117 (I2C) khi cần độ chính xác ±0.1 °C không cần hiệu chuẩn.'],
      relatedCalcs: ['voltage-divider', 'adc-resolution', 'rc-filter'],
      relatedDebug: ['dbg-05-dma-silent'],
      milestones: ['Tính cầu phân áp Ratiometric, Self-Heating & công thức Beta', 'Cài đặt lọc nhiễu ADC, phát hiện đứt/chập cảm biến & Hysteresis', 'Kiểm chứng sai số 2 điểm nhiệt độ trên OLED']
    }),

    // --- INTERMEDIATE (4 extra + proj-l2 = 5 Intermediate) ---
    makeProject({
      id: 'proj-i-02-voltmeter', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'Protected Digital Voltmeter (0–30V Auto-Calibrated)',
      hardwareRef: 'STM32 ADC 12-bit + VREFINT · R1=100kΩ / R2=10kΩ (0.1%) · BAT54S Clamp · MCP6001 Buffer',
      summary: 'Đồng hồ đo điện áp DC 0–30 V có mạch bảo vệ quá áp/ngược cực, Op-Amp đệm trở kháng thấp cho SAR ADC và hiệu chuẩn tự động theo kênh nội `VREFINT`.',
      learningObjectives: [
        'Tính hệ số chia áp 11:1 (0–33 V → 0–3.0 V), trở kháng Thévenin và lý do cần Op-Amp Unity-Gain Buffer cho ADC SAR.',
        'Tính dòng kẹp bảo vệ qua diode Schottky `BAT54S` khi người dùng cắm nhầm `+45 V` hoặc `-30 V` ngược cực.',
        'Áp dụng công thức hiệu chuẩn `V_DDA` bằng giá trị factory calibration `VREFINT_CAL` theo ST RM0090 để bù trôi LDO.'
      ],
      prerequisiteLessons: ['e1-l1', 'e2-l5', 'pcb-l8'],
      blockDiagram: '[VIN 0..30V] ──(100kΩ 0.1%)──┬──(BAT54S Clamp 3V3/GND)──► [MCP6001 Buffer] ──(100Ω+10nF)──► [STM32 ADC + VREFINT]\n                             └──(10kΩ 0.1%)──► GND',
      req: 'Sai số < ±0.5% toàn dải 0–30 V, chịu cắm ngược cực −30 V hoặc quá áp +45 V mà không hỏng MCU.',
      hw: 'Cầu phân áp 100 kΩ / 10 kΩ (tỷ lệ `11:1`, sai số 0.1%, 25 ppm/°C) → BAT54S kẹp vào 3V3/GND → Op-Amp Rail-to-Rail đệm → RC 100 Ω + 10 nF → ADC.',
      calculations: '1) Tại `V_in = 30.0 V`: `V_div = 30 × 10 / (100 + 10) = 2.727 V` (< 3.3 V, đo được tới `36.3 V` trước bão hòa!).\n2) Trở kháng Thévenin `R_th = 100k || 10k = 9.09 kΩ`; qua Op-Amp buffer trở kháng ngõ ra tụt xuống `< 100 Ω` giúp tụ S/H ADC nạp siêu nhanh.\n3) Khi cắm nhầm `+45 V`: `V_div` bị BAT54S kẹp ở `3.3 + 0.3 = 3.6 V`; dòng qua R1 chỉ `(45 − 3.6) / 100 kΩ = 0.414 mA` (công suất R1 = `17 mW`, cực kỳ an toàn!).\n4) Oversampling 16× (cộng 16 mẫu rồi dịch phải 2 bit) tăng độ phân giải hiệu dụng từ 12-bit (8.86 mV/LSB quy đổi 36.3 V) lên 14-bit (~2.2 mV/step).',
      pcb: 'Tách vùng đo Analog gọn gàng, đặt Guard Ring nối đầu ra buffer quanh node 100k/10k giảm dòng rò bề mặt PCB, tụ VDDA sát chân MCU.',
      fw: 'Đọc `VREFINT_CAL` (tại địa chỉ OTP của STM32) tính `V_DDA_actual = 3.3V × VREFINT_CAL / ADC_VREFINT`, lấy mẫu Oversampling 16×.',
      stages: ['Tính phân áp 0.1%, dòng kẹp BAT54S & công suất R1', 'Thiết kế tầng đệm Op-Amp + lọc Charge Bucket 100 Ω/10 nF', 'Cài đặt hiệu chuẩn VREFINT & lập bảng đo 5 điểm 1V–30V'],
      test: 'Đo đối chiếu với đồng hồ chuẩn 4.5 chữ số tại 1.0 V, 5.0 V, 12.0 V, 24.0 V, 30.0 V và thử cấp ngược −12 V xác nhận 0 hỏng hóc.',
      expectedResults: 'Sai số tuyệt đối `< ±0.5%` trên dải 1–30 V; độ nhiễu hiển thị `< ±0.01 V`; an toàn 100% khi đảo cực que đo.',
      debuggingScenarios: ['dbg-05-dma-silent'],
      failureModes: ['Dùng điện trở 5% thông thường làm sai số nền tới ±10% dù ADC 12-bit rất chính xác.', 'Không kiểm tra công suất kẹp trên rail 3.3 V khi nhiều kênh quá áp cùng lúc (rail 3.3 V phải có tải > dòng kẹp hoặc dùng Zener 3.3 V).'],
      checklist: ['Đã chọn R1 có điện áp làm việc ≥ 50 V (vd vỏ 0805 trở lên) chưa?', 'Đã đọc đúng địa chỉ `VREFINT_CAL` cho đúng dòng STM32 (F1 vs F4 khác địa chỉ!) chưa?', 'Đã nối đất chung GND giữa mạch đo và nguồn cần đo chưa?'],
      improvements: ['Bổ sung tầng khuếch đại PGA chuyển dải tự động (Auto-ranging 0–3 V và 0–30 V) hoặc ADC rời 16-bit ADS1115.'],
      relatedCalcs: ['voltage-divider', 'adc-resolution', 'ohms-law'],
      relatedDebug: ['dbg-05-dma-silent'],
      milestones: ['Tính toán phân áp 0.1%, dòng kẹp quá áp & tầng buffer', 'Cài đặt hiệu chuẩn VREFINT + Oversampling 16×', 'Lập bảng đo kiểm sai số 5 điểm điện áp (1V–30V)']
    }),
    makeProject({
      id: 'proj-i-03-ble', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'BLE Remote Telemetry & Control Node',
      hardwareRef: 'STM32 · JDY-23A BLE Module (3.3V) · TLV Binary Protocol · CRC-16/CCITT · Status LED',
      summary: 'Hệ thống điều khiển và truyền dữ liệu cảm biến qua JDY-23A BLE với giao thức nhị phân đóng khung Header + Length + Payload + CRC-16 và khóa an toàn mất kết nối.',
      learningObjectives: [
        'Thiết kế giao thức khung nhị phân `[SOF 2B][CMD 1B][LEN 1B][PAYLOAD][CRC16 2B]` chống dính/cắt gói BLE MTU 20 byte.',
        'Tính thông lượng thực tế trên kết nối BLE UART (`9600` hoặc `115200 bps`, giới hạn MTU 20 byte / Connection Interval 15–30 ms).',
        'Bố trí vùng cấm đồng (Antenna Keep-Out) cho module `JDY-23A` và cài đặt Deadman Timeout tự ngắt tải khi rớt sóng.'
      ],
      prerequisiteLessons: ['e2-l6', 'e5-l4', 'pcb-l9'],
      blockDiagram: '[Mobile App BLE] ◄──(2.4GHz · 20B MTU)──► [JDY-23A (Keep-Out PCB)] ◄──(UART DMA)──► [STM32 TLV+CRC16 FSM] ──► [Actuator + 3s Timeout]',
      req: 'Độ trễ điều khiển < 80 ms, tự phát hiện mất kết nối sau ≤ 3 giây (fail-safe tắt tải), 0% chấp nhận gói lỗi CRC.',
      hw: 'JDY-23A cấp nguồn 3.3 V sạch có tụ 10 µF + 100 nF sát VCC (dòng đỉnh phát RF ~15–20 mA), nối UART DMA + chân `STAT` đọc trạng thái kết nối.',
      calculations: '1) BLE 4.2/5.0 mặc định ATT MTU = 23 byte → payload tối đa **20 byte/gói**! Nếu khung điều khiển dài 14 byte (`2B SOF + 1B CMD + 1B LEN + 8B PAYLOAD + 2B CRC`), nó nằm gọn trong **1 gói BLE duy nhất**, tránh bị phân mảnh tăng trễ.\n2) Ở Connection Interval `20 ms`, tốc độ cập nhật đạt `50 gói/giây` (`700 byte/s`); ở UART `115200 bps` truyền 14 byte chỉ tốn `1.22 ms`.\n3) Tụ đệm sát VCC: khi phát xung RF `ΔI = 20 mA` trong `Δt = 1 ms`, tụ `10 µF` chỉ sụt `ΔV = I·Δt/C = 2 mV` (nếu quên tụ, dây dài gây reset module!).',
      pcb: 'Đặt phần ăng-ten PCB của JDY-23A nhô ra mép bo hoặc cắt trống đồng 100% trên TẤT CẢ các lớp (Top/Inner/Bottom) dưới vùng ăng-ten.',
      fw: 'UART Circular DMA + IDLE IRQ → Parser FSM kiểm tra SOF, LEN ≤ MAX_PAYLOAD và CRC-16/CCITT (poly `0x1021`) + Watchdog timer 3000 ms ngắt tải khi mất Heartbeat.',
      stages: ['Kiểm tra giữ khung ≤ 20 byte MTU & tính CRC-16', 'Bố trí Keep-Out ăng-ten JDY-23A trên PCB', 'Cài đặt Parser FSM + Fail-Safe timeout & test cắt gói/rớt sóng'],
      test: 'Gửi 500 gói hợp lệ xen lẫn gói sai 1 bit CRC và gói bị cắt đôi; tắt Bluetooth điện thoại giữa chừng đo thời gian tải tự ngắt.',
      expectedResults: '100% gói sai CRC bị loại bỏ; tầm thu phát ổn định ≥ 15 m không vật cản; tải ngắt đúng 3.0 ± 0.1 giây sau khi mất sóng.',
      debuggingScenarios: ['dbg-01-uart-rx', 'dbg-08-buffer-overflow'],
      failureModes: ['Đổ đồng GND kín dưới ăng-ten JDY-23A làm tầm phát tụt còn 1–2 m.', 'Giả định 1 lần gọi `UART IDLE` luôn chứa đúng 1 gói hoàn chỉnh (thực tế BLE có thể gộp 2 gói hoặc cắt nửa gói!).'],
      checklist: ['Khung dữ liệu chính đã giữ `≤ 20 byte` phù hợp BLE MTU mặc định chưa?', 'Vùng Antenna Keep-Out đã trống sạch đồng mọi lớp chưa?', 'Đã có Deadman Timeout ngắt tải khi mất Heartbeat chưa?'],
      improvements: ['Thêm mã hóa/xác thực nonce chống phát lại (replay attack) cho lệnh điều khiển nhạy cảm.'],
      relatedCalcs: ['uart-baud', 'capacitor-calc'],
      relatedDebug: ['dbg-01-uart-rx', 'dbg-08-buffer-overflow'],
      milestones: ['Đặt Keep-Out ăng-ten JDY-23A đúng chuẩn RF', 'Xây parser khung nhị phân TLV ≤ 20B + CRC-16', 'Kiểm thử tiêm gói nhiễu & fail-safe ngắt tải sau 3 giây']
    }),
    makeProject({
      id: 'proj-i-04-motor', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'Closed-Loop PID DC Motor Speed Controller',
      hardwareRef: 'STM32 TIM Encoder + PWM 20kHz · TB6612FNG / DRV8874 · Shunt 50mΩ + INA180 · 470µF Bulk',
      summary: 'Điều khiển ổn định tốc độ động cơ DC bằng bộ điều khiển PID rời rạc 100 Hz có Anti-Windup, Slew-Rate Limiter và cắt bảo vệ quá dòng.',
      learningObjectives: [
        'Tính chính xác tốc độ vòng/phút (RPM) từ xung Quadrature Encoder (chế độ x4) và xử lý tràn bộ đếm 16-bit bằng phép trừ có dấu `(int16_t)(now - prev)`.',
        'Tính hệ số PID rời rạc chu kỳ `T_s = 10 ms` với kẹp bão hòa tích phân (Anti-Windup) và kiểm soát dòng khởi động (Slew-Rate).',
        'Thiết kế mạch phân vùng PGND/GND và tụ Bulk sát cầu H để xung động cơ không gây Reset MCU.'
      ],
      prerequisiteLessons: ['e2-l4', 'e4-l9', 'pcb-l6'],
      blockDiagram: '[Setpoint] ─►(+)─► [PID 100Hz + Anti-Windup] ─► [PWM 20kHz] ─► [TB6612FNG/H-Bridge] ─► [DC Motor]\n              ▲−                                                                            │\n              └───────────── [TIM Encoder x4 (int16 ΔCNT)] ◄─────── [Quadrature Encoder] ◄──┘',
      req: 'Sai số xác lập < 2% khi thay đổi tải, thời gian xác lập < 0.6 s, cắt PWM < 5 ms khi dòng kẹt trục vượt ngưỡng.',
      hw: 'Encoder A/B nối TIM2/TIM4 Encoder Mode (chú ý kéo pull-up 4.7 kΩ nếu encoder ngõ ra Open-Collector); H-Bridge có tụ Bulk 470 µF + 100 nF sát VM.',
      calculations: '1) Encoder 11 PPR gắn sau hộp giảm tốc `30:1` ở chế độ đếm `4×` (cả 2 cạnh A & B): `CPR_out = 11 × 4 × 30 = 1320 xung/vòng trục ra`.\n2) Ở tốc độ `200 RPM` (`3.33 vòng/s`), mỗi chu kỳ lấy mẫu `T_s = 10 ms`: `ΔCNT = 3.33 × 1320 × 0.01 = 44 xung` → độ phân giải đo tốc độ = `1/44 ≈ 2.27%` (nếu cần mịn hơn ở tốc độ chậm, tăng `T_s = 20 ms` hoặc đo chu kỳ xung!).\n3) Chống tràn 16-bit an toàn tuyệt đối: `int16_t delta = (int16_t)(TIM2->CNT - prev_cnt);` (phép trừ modulo-65536 tự đúng ngay cả khi `CNT` quay vòng từ `65530 → 10`!).\n4) Cảm biến dòng Shunt `50 mΩ` + `INA180A1 (Gain = 20 V/V)`: ở `I = 3.0 A` → `V_out = 3.0 × 0.05 × 20 = 3.00 V`, `P_shunt = 3² × 0.05 = 0.45 W` (chọn trở 1 W trở lên!).',
      pcb: 'Đường nguồn động cơ `VM` và `PGND` rộng tối thiểu 1.5–2 mm nối ngắn trực tiếp tới tụ Bulk 470 µF, chỉ nối 1 điểm về mặt GND logic MCU.',
      fw: 'Ngắt Timer 10 ms đọc `int16_t ΔCNT` → lọc nhẹ đạo hàm → PID với Clamping Anti-Windup + Ramp giới hạn tốc độ tăng Duty + cắt cứng khi quá dòng.',
      stages: ['Kiểm tra đọc Encoder x4 chống tràn 16-bit', 'Lắp H-Bridge + tụ Bulk 470 µF & kiểm tra chiều quay/dòng', 'Cài đặt PID 100 Hz, ghi Step Response qua UART và tinh chỉnh Kp/Ki/Kd'],
      test: 'Vẽ đồ thị Step Response (Setpoint vs Actual RPM vs PWM Duty) qua UART khi hãm tải nhẹ bằng tay; thử khóa cứng trục kiểm tra ngắt quá dòng.',
      expectedResults: 'Overshoot < 15%, sai số xác lập < 2%, thời gian xác lập < 0.6 s; tự ngắt an toàn khi kẹt trục quá 200 ms.',
      debuggingScenarios: ['dbg-06-timer-2x', 'dbg-05-dma-silent'],
      failureModes: ['Không xử lý tràn bộ đếm 16-bit (`CNT` quay từ 65535 → 0) làm tốc độ nhảy vọt thành số khổng lồ đánh sập PID.', 'Quên Anti-Windup khiến động cơ bị kẹt 2 giây rồi vọt hết tốc lực khi thả tay!'],
      checklist: ['Đã dùng phép trừ `(int16_t)(cnt - prev)` chống wrap-around 16-bit chưa?', 'Đã giới hạn thành phần tích phân `I_term` nằm trong `[−PWM_MAX, +PWM_MAX]` chưa?', 'Đã đặt trở `10 kΩ` pull-down trên chân `STBY/EN` của H-Bridge chưa?'],
      improvements: ['Nâng cấp sang vòng điều khiển Cascade (Vòng trong: Dòng/Moment 1 kHz; Vòng ngoài: Tốc độ/Vị trí 100 Hz).'],
      relatedCalcs: ['stm32-timer', 'pwm-calc', 'mosfet-loss'],
      relatedDebug: ['dbg-06-timer-2x', 'dbg-05-dma-silent'],
      milestones: ['Tính độ phân giải Encoder x4 & công suất Shunt', 'Cài đặt PID 100 Hz có Anti-Windup & bảo vệ quá dòng', 'Ghi log Step Response chứng minh ổn định tốc độ khi thay tải']
    }),
    makeProject({
      id: 'proj-i-05-datalogger', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'High-Reliability SPI Flash / SD Data Logger',
      hardwareRef: 'STM32 · W25Q64 SPI NOR Flash (64 Mbit) · DS3231 RTC (I2C) · 33 Ω Series SPI · CR2032 Backup',
      summary: 'Bộ ghi nhật ký dữ liệu gắn mốc thời gian thực RTC lên SPI Flash/SD Card với bộ đệm Ping-Pong chống mất mẫu khi đang Erase Sector và bảo toàn dữ liệu khi rút điện đột ngột.',
      learningObjectives: [
        'Tính dung lượng lưu trữ, số chu kỳ ghi/xóa (Wear Leveling trên Flash 100.000 chu kỳ) và ngân sách thời gian Page Program / Sector Erase.',
        'Thiết kế bộ đệm Ping-Pong RAM để tiếp tục thu mẫu 10–100 Hz trong lúc Flash đang bận Erase 4 KB Sector (`t_SE ≈ 45–400 ms`).',
        'Áp dụng cấu trúc bản ghi có Magic + Sequence + CRC-32 để khôi phục sạch dữ liệu sau mất điện đột ngột.'
      ],
      prerequisiteLessons: ['e2-l9', 'e2-l15', 'pcb-l7'],
      blockDiagram: '[Sensors 10–100Hz] ──► [Ping-Pong RAM (2×512B)] ──(SPI DMA 18MHz)──► [W25Q64 NOR Flash (Circular Log + CRC32)]\n[DS3231 RTC (I2C + CR2032)] ──► [Unix Timestamp]',
      req: 'Ghi liên tục ≥ 10 Hz 0% mất mẫu kể cả lúc Sector Erase; rút nguồn đột ngột 10 lần không hỏng bản ghi trước đó.',
      hw: 'W25Q64 chạy 3.3 V (KHÔNG chịu 5 V!), điện trở 33 Ω nối tiếp SCK/MOSI/MISO giảm ringing; tụ 10 µF + 100 nF sát VCC Flash tránh sụt áp lúc Erase (~25 mA).',
      calculations: '1) Dung lượng W25Q64 = `8,388,608 byte` (2048 sector × 4 KB). Với bản ghi `32 byte` (Timestamp 4B + Data 24B + CRC32 4B) ghi ở `10 Hz` (`320 B/s`): thời gian lưu kín chip = `8,388,608 / 320 = 26,214 s ≈ 7.28 giờ` liên tục.\n2) Theo datasheet Winbond W25Q64JV: `t_PP` (ghi 1 trang 256 B) tối đa `3 ms`, nhưng `t_SE` (xóa 1 sector 4 KB) điển hình `45 ms`, tối đa `400 ms`! Ở 10 Hz (`320 B/s`), trong 400 ms phát sinh `128 B` → đệm Ping-Pong `2 × 512 B` dư sức chứa mà không mất 1 mẫu nào.\n3) Độ bền Flash (100,000 chu kỳ xóa/sector): ghi quay vòng đều toàn chip (Circular Wear Leveling) đạt tuổi thọ `7.28 giờ × 100,000 ≈ 83 năm`!',
      pcb: 'Đường SPI ngắn < 50 mm trên mặt GND liền mạch, trở 33 Ω sát chân MCU; tụ 10 µF sát VCC thẻ nhớ/Flash.',
      fw: 'Double-buffer Ping-Pong + kiểm tra bit `WIP` (Write In Progress) không blocking + chờ `SPI_SR_BSY == 0` trước khi nhả CS + CRC-32 từng bản ghi.',
      stages: ['Tính dung lượng, thời gian Erase tối đa & kích thước đệm', 'Viết driver W25Q64 + DS3231 + Ping-Pong buffer', 'Kiểm thử rút nguồn đột ngột 10 lần & xuất CSV kiểm tra CRC'],
      test: 'Rút nguồn đột ngột 10 lần khi đang ghi liên tục — nạp lại nguồn, đọc toàn bộ bản ghi qua UART CSV và xác nhận 100% bản ghi cũ qua kiểm tra CRC-32.',
      expectedResults: '0% mất mẫu trong 1 giờ ghi liên tục; sau 10 lần rút điện đột ngột chỉ mất tối đa bản ghi đang dang dở, toàn bộ lịch sử trước đó nguyên vẹn 100%.',
      debuggingScenarios: ['dbg-03-spi-mode', 'dbg-05-dma-silent'],
      failureModes: ['Nhả chân `CS` ngay trong ngắt `DMA_TC` khi `SPI_SR_BSY == 1` làm cắt byte cuối của trang Flash.', 'Ghi đè sang trang 256-byte kế tiếp mà không tách lệnh `Page Program` (W25Q64 tự quay vòng ghi đè lên đầu trang cũ!).'],
      checklist: ['Đã tách lệnh `Page Program` tại đúng ranh giới 256 byte chưa?', 'Đã chờ `SPI_SR_BSY == 0` trước khi kéo `CS` HIGH chưa?', 'Đã cấp `Write Enable (0x06)` trước mỗi lệnh Program/Erase chưa?'],
      improvements: ['Tích hợp hệ thống tệp chịu mất điện `littlefs` trên SPI NOR Flash để quản lý nhiều file log dễ dàng.'],
      relatedCalcs: ['stm32-timer', 'capacitor-calc'],
      relatedDebug: ['dbg-03-spi-mode', 'dbg-05-dma-silent'],
      milestones: ['Tính dung lượng, t_SE tối đa & thiết kế Ping-Pong Buffer', 'Tích hợp DS3231 RTC + W25Q64 Driver có CRC-32', 'Kiểm thử rút nguồn đột ngột 10 lần bảo toàn 100% dữ liệu cũ']
    }),

    // --- ADVANCED (4 extra + proj-l3 = 5 Advanced) ---
    makeProject({
      id: 'proj-a-02-can', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'Multi-Node CAN Bus Telemetry Network (3 Nodes)',
      hardwareRef: 'STM32F103 + STM32F407 · SN65HVD230 (3.3V) · 2× 120 Ω Split Term · PESD1CAN · CM Choke',
      summary: 'Mạng 3 nút CAN 500 kbit/s (Sensor · Actuator · Monitor) có bộ lọc Hardware Filter Bank, Heartbeat 100 ms và tự phục hồi Bus-Off chuẩn ISO 11898-2.',
      learningObjectives: [
        'Tính chính xác CAN Bit Timing 500 kbit/s (Sample Point 83%–87.5%) trên các MCU có `PCLK1` khác nhau (36 MHz vs 42 MHz).',
        'Tính tải bus (Bus Load %) từ số khung/giây và chiều dài khung để đảm bảo giữ dưới 50% cho độ trễ thời gian thực.',
        'Cấu hình Hardware CAN Filter Bank (32-bit Mask Mode) và theo dõi thanh ghi lỗi `TEC/REC` + khôi phục Bus-Off.'
      ],
      prerequisiteLessons: ['e2-l10', 'pcb-l11'],
      blockDiagram: '[Node 1: F103 (120Ω)] ═══(CANH/CANL Twisted Pair 500k)═══ [Node 2: Actuator (No Term)] ═══ [Node 3: F407 (120Ω)]',
      req: 'Độ trễ khung ưu tiên cao < 2 ms ở tải bus ≤ 40%, Sample Point 83–88%, phát hiện rớt nút < 300 ms, tự khôi phục khi cắm lại dây CAN.',
      hw: 'SN65HVD230 (3.3 V) có tụ 100 nF sát VCC, TVS `PESD1CAN` ngay tại giắc nối, jumper chỉ bật 120 Ω ở ĐÚNG 2 nút đầu cuối.',
      calculations: '1) Bit Timing 500 kbit/s: STM32F103 (`36 MHz`) → `PSC=6, BS1=9, BS2=2` (`12 TQ`, SP = `83.3%`) hoặc `PSC=4, BS1=15, BS2=2` (`18 TQ`, SP = `88.9%`); STM32F407 (`42 MHz`) → `PSC=6, BS1=11, BS2=2` (`14 TQ`, SP = `85.7%`).\n2) Tính Bus Load: 1 khung CAN chuẩn 11-bit mang 8 byte data có độ dài tối đa (tính cả bit-stuffing worst-case) ≈ `130 bit`. Với 500 khung/giây ở `500,000 bps`: `Bus Load = (500 × 130) / 500,000 = 13.0%` (rất thoáng, độ trễ khung ưu tiên cao `0x080` tối đa 1 khung = `0.26 ms`).\n3) Điện trở tương đương đo giữa `CANH–CANL` khi tắt nguồn: `120 Ω || 120 Ω = 60.0 Ω`!',
      pcb: 'Định tuyến cặp vi sai `CANH/CANL` 120 Ω song song, đối xứng chiều dài, đặt trên mặt GND liền mạch (4 lớp), thứ tự `Connector → PESD1CAN → CM Choke → Transceiver`.',
      fw: 'Cấu hình CAN Filter Bank chỉ nhận ID cần thiết (giảm tải CPU), Heartbeat mỗi 100 ms, giám sát `ESR.TEC/REC` và bật `ABOM` khôi phục Bus-Off.',
      stages: ['Tính Bit Timing khớp 500 kbps cho cả F103 & F407 + đo 60 Ω bus', 'Cài đặt Hardware Filter, Heartbeat 100 ms & DBC scaling', 'Tiêm lỗi chập CANH-CANL, rút 1 node và đo thời gian phục hồi'],
      test: 'Đo dạng sóng vi sai `CANH − CANL` trên Oscilloscope; chập ngắn mạch CANH-CANL 1 giây rồi thả ra xác nhận mạng tự phục hồi 100%.',
      expectedResults: 'Đo tắt nguồn `R(CANH-CANL) = 60 ± 2 Ω`; 0% Error Frame khi chạy 10 phút; phát hiện mất node `< 300 ms`; tự hồi phục sau chập dây `< 500 ms`.',
      debuggingScenarios: ['dbg-04-can-busoff'],
      failureModes: ['Bật điện trở 120 Ω ở cả 3 nút làm tổng trở tụt xuống 40 Ω gây méo mức Dominant.', 'Quên cấu hình Filter Bank (mặc định bxCAN chặn 100% khung RX nếu không kích hoạt ít nhất 1 filter!).'],
      checklist: ['Đo nguội giữa `CANH` và `CANL` đã đúng ~`60 Ω` chưa?', 'Đã kích hoạt tối thiểu 1 Filter Bank trên bxCAN chưa?', 'Đã nối dây tham chiếu `CAN_GND` chung (tránh vượt dải Common-Mode của Transceiver) chưa?'],
      improvements: ['Nâng cấp sang CAN-FD (STM32G4/H7) tăng payload lên 64 byte và tốc độ pha dữ liệu 2–5 Mbps.'],
      relatedCalcs: ['can-bit-timing'],
      relatedDebug: ['dbg-04-can-busoff'],
      milestones: ['Tính CAN Bit Timing 500k cho F103/F407 & tính Bus Load', 'Cấu hình Hardware Filter Bank & Heartbeat 100 ms', 'Kiểm thử tiêm lỗi rút node & phục hồi Bus-Off thành công']
    }),
    makeProject({
      id: 'proj-a-03-rtos', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'FreeRTOS Deterministic Multi-Task Health Monitor',
      hardwareRef: 'STM32F407 · FreeRTOS v10 · IWDG · Queue / Mutex / EventGroup · SWO/RTT Trace',
      summary: 'Kiến trúc Firmware đa nhiệm thời gian thực 5 Task phân cấp ưu tiên, dùng Mutex chống Priority Inversion và Supervisor Task giám sát sống còn trước khi refresh `IWDG`.',
      learningObjectives: [
        'Phân bổ mức ưu tiên Task theo Rate-Monotonic và tính tổng ngân sách Stack (words × 4 byte) + Heap (`heap_4` hoặc Static Allocation).',
        'Thiết kế Supervisor Task thu cờ sống (`EventGroup`) từ mọi Task ứng dụng thay vì nạp `IWDG` mù quáng trong ngắt.',
        'Đo Stack High-Water Mark và xác định tính đúng đắn của phân tầng ưu tiên NVIC (`configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY`).'
      ],
      prerequisiteLessons: ['e4-l2', 'e4-l3', 'e4-l5', 'e5-l6'],
      blockDiagram: '[ISR UART/CAN] ─(QueueFromISR)─► [Task_Comm (P3)] ─┐\n[Task_Safety (P4)] ────────────────────────────────┼─(EventGroup Alive Bits)─► [Task_Supervisor (P5)] ─► [IWDG Refresh]\n[Task_Sensor (P2)] + [Task_UI (P1)] ───────────────┘',
      req: '0 Stack Overflow, 0 Priority Inversion, phát hiện & reset hệ thống < 1.2 giây nếu bất kỳ Task quan trọng nào bị treo/deadlock.',
      hw: 'Bo STM32F407 có cổng 10-pin Cortex SWD nối đủ `SWDIO, SWCLK, SWO (PB3), NRST` để xuất log RTT/SWO không ảnh hưởng timing.',
      calculations: '1) Ngân sách RAM tĩnh & FreeRTOS (`heap_4`): 5 Task × trung bình `384 words` = `1920 words × 4 B = 7,680 B` + 5 TCB (~500 B) + 3 Queue (1,024 B) ≈ `9.2 KB` (chiếm < 8% của 128 KB SRAM STM32F407, rất an toàn!).\n2) Tính `IWDG` với dung sai `LSI` (`17–47 kHz`, danh định `32 kHz`): `PSC = 64, RLR = 499` → `T_min (47 kHz) = 0.68 s`, `T_nom = 1.00 s`, `T_max (17 kHz) = 1.88 s` → Supervisor Task chạy chu kỳ `400 ms` (`< 0.68 s`) kiểm tra đủ 4 bit EventGroup mới Refresh IWDG!',
      pcb: 'Header debug 10-pin Cortex SWD chuẩn đặt gọn sát MCU, có trở pull-down/pull-up chuẩn cho tuyến SWD.',
      fw: '5 Task (Safety P4, Comm P3, Sensor P2, UI P1, Supervisor P5) + Mutex cho bus SPI chia sẻ + `configCHECK_FOR_STACK_OVERFLOW = 2` + Static/heap_4.',
      stages: ['Tính ngân sách Stack & cửa sổ LSI cho IWDG', 'Xây 5 Task + Queue + Mutex + Supervisor EventGroup', 'Tiêm lỗi Deadlock giả lập & đo High-Water Mark trên RTT'],
      test: 'Chủ động chèn vòng `while(1)` vào `Task_Sensor` qua lệnh CLI → xác nhận `IWDG` reset toàn hệ thống trong `0.7–1.8 s` và ghi cờ nguyên nhân `RCC_CSR_IWDGRSTF`.',
      expectedResults: 'High-Water Mark mọi Task còn dự phòng ≥ 25%; không có `configASSERT` failure; Deadlock được tự phục hồi 100% bởi IWDG.',
      debuggingScenarios: ['dbg-10-rtos-stack', 'dbg-12-watchdog-reset'],
      failureModes: ['Đặt NVIC Priority của ngắt gọi `xQueueSendFromISR` thành `0` (cao hơn `MAX_SYSCALL_PRIORITY = 5`) làm hỏng danh sách nội bộ của FreeRTOS!', 'Gọi `HAL_IWDG_Refresh()` bên trong `SysTick` khiến Watchdog vô dụng khi Task treo.'],
      checklist: ['Đã bật `configASSERT` và `configCHECK_FOR_STACK_OVERFLOW = 2` chưa?', 'Mọi ISR gọi API FreeRTOS đã có số ưu tiên ≥ `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY` chưa?', 'Đã dùng `vTaskDelayUntil()` cho Task định kỳ chính xác chưa?'],
      improvements: ['Chuyển toàn bộ sang `configSUPPORT_STATIC_ALLOCATION = 1` loại bỏ hoàn toàn cấp phát động lúc chạy.'],
      relatedCalcs: ['stm32-timer'],
      relatedDebug: ['dbg-10-rtos-stack', 'dbg-12-watchdog-reset'],
      milestones: ['Tính Stack budget & cửa sổ LSI (17–47 kHz) cho IWDG', 'Xây 5 Task + Mutex + Supervisor EventGroup', 'Tiêm lỗi Deadlock & đo Stack High-Water Mark thực tế']
    }),
    makeProject({
      id: 'proj-a-04-power', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'Smart Battery & Power Path Management Board (4-Layer PCB)',
      hardwareRef: 'Synchronous Buck (TPS54302) + Low-Noise LDO · INA226 (I2C) · P-MOSFET Reverse Protection · 4-Layer PCB',
      summary: 'Bo mạch quản lý nguồn thông minh 4 lớp: chống ngược cực tổn hao thấp bằng P-MOSFET, hạ áp Buck hiệu suất > 90%, đo dòng/áp INA226 và cắt tải UVLO bảo vệ pin.',
      learningObjectives: [
        'Tính chính xác cuộn cảm Buck (`L_min`, `I_peak`, `I_sat ≥ 1.4×I_peak`), điện dung đầu ra có bù DC Bias và tổn hao P-MOSFET ngược cực.',
        'Tính ngưỡng cắt thấp áp UVLO (Under-Voltage Lockout) có trễ Hysteresis bảo vệ pin 2S/3S LiPo khỏi xả sâu hỏng cell.',
        'Thiết kế Layout 4 lớp (`Sig-GND-PWR-Sig`) thu gọn Hot Loop Buck và đo gợn áp chuẩn Tip-and-Barrel.'
      ],
      prerequisiteLessons: ['e1-l4', 'e3-l7', 'pcb-l2', 'pcb-l6', 'pcb-l11'],
      blockDiagram: '[2S/3S LiPo] ─► [PTC Fuse] ─► [P-MOS Reverse] ─► [Shunt 20mΩ → INA226] ─► [Buck 5V/3A] ─► [LDO 3.3V Clean]\n                                                       ▲(I2C Alert UVLO/OCP)──────────────┘',
      req: 'Hiệu suất Buck ≥ 90% ở 12 V → 5 V / 2 A, gợn áp < 35 mVpp, ngắt tải tức thì khi V_bat < ngưỡng UVLO hoặc I_load > 3 A.',
      hw: 'P-MOSFET chống ngược cực (Drain về Nguồn, Source về Tải, Zener 12 V kẹp S-G) + Buck 400 kHz + Shunt 20 mΩ Kelvin nối INA226 + tầng LDO 3.3 V cho Analog.',
      calculations: '1) Buck `12 V → 5 V / 2 A` tại `f_sw = 400 kHz`, chọn tỷ lệ gợn dòng `K_ind = 0.3`: `D = 5/12 = 0.417`; `ΔI_L = 0.3 × 2 = 0.6 A`; `L_min = (12 − 5) × 0.417 / (400e3 × 0.6) = 12.16 µH` → chọn cuộn `15 µH` có `I_peak = 2 + 0.3 = 2.3 A` → chọn `I_sat ≥ 3.5 A`.\n2) Tụ đầu ra cho `ΔV_out ≤ 20 mV`: `C_out_min = ΔI_L / (8 × f_sw × ΔV_out) = 0.6 / (8 × 400e3 × 0.02) = 9.4 µF` thực → bù DC Bias MLCC 0805/1206 dùng 2× `22 µF / 25 V X7R`.\n3) P-MOSFET ngược cực (`R_DS(on) = 20 mΩ` ở 2 A): `P = 2² × 0.02 = 0.08 W` (chỉ sụt `40 mV`, tốt gấp 17 lần diode thường sụt 0.7 V = 1.4 W!).\n4) Shunt `20 mΩ` ở 3 A: `V_shunt = 60 mV` (nằm trong thang `±81.92 mV` của INA226!), `P_shunt = 0.18 W` (chọn 0.5 W trở lên).',
      pcb: '4 lớp (`L2 Solid GND`): tụ `C_in` đặt cách chân `VIN/PGND` của Buck `< 2 mm` tạo Hot Loop cực tiểu; đường Kelvin Sense 20 mΩ đi song song sát nhau vào INA226; Thermal Via lưới 1 mm.',
      fw: 'Đọc INA226 qua I2C tính V, I, P, năng lượng Wh tích lũy; cấu hình chân `ALERT` kéo ngắt EXTI tắt chân `EN` của Buck khi thấp áp/quá dòng.',
      stages: ['Tính Buck L/C/I_sat, P-MOSFET & Shunt INA226', 'Layout 4 lớp chuẩn Hot-Loop & Kelvin Sense', 'Bring-up thử tải 0.5A→2A, đo ripple tip-and-barrel & ảnh nhiệt'],
      test: 'Cắm ngược cực −12 V xác nhận 0 dòng rò; đo ripple AC-coupled 20 MHz bằng lò xo mass ngắn ở tải 2 A; hạ nguồn xuống ngưỡng UVLO kiểm tra ngắt tải.',
      expectedResults: 'Hiệu suất ≥ 90% tại 2 A; ripple < 35 mVpp; chống ngược cực 100%; cắt tải UVLO chính xác ±50 mV.',
      debuggingScenarios: ['dbg-05-dma-silent'],
      failureModes: ['Mắc ngược chiều Drain–Source của P-MOSFET chống ngược cực khiến body diode dẫn thẳng khi cắm sai cực gây nổ mạch!', 'Chọn cuộn cảm `I_sat = 2.0 A` cho tải 2 A làm lõi bão hòa, dòng đỉnh vọt phá hỏng IC Buck.'],
      checklist: ['Đã xác nhận chiều Drain (về Nguồn) và Source (về Tải) của P-MOSFET chưa?', 'Đã tra biểu đồ DC Bias cho tụ MLCC đầu ra chưa?', 'Đường `FB` của Buck đã tránh xa nút `SW` và bụng cuộn cảm chưa?'],
      improvements: ['Bổ sung mạch Ideal Diode Controller (LM74700) cho ứng dụng công suất > 10 A hoặc chuyển nguồn tự động Adapter/Pin.'],
      relatedCalcs: ['buck-converter', 'mosfet-loss', 'pcb-trace-width', 'power-calc'],
      relatedDebug: ['dbg-05-dma-silent'],
      milestones: ['Tính toán đầy đủ Buck L/C/I_sat, P-MOSFET & Shunt INA226', 'Layout 4 lớp chuẩn Hot-Loop + Kelvin Sense + Thermal Vias', 'Đo ripple tip-and-barrel < 35 mVpp & kiểm thử ngược cực/UVLO']
    }),
    makeProject({
      id: 'proj-a-05-iot-gw', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'Embedded Industrial IoT Edge Gateway (RS485 Modbus → BLE/Wi-Fi)',
      hardwareRef: 'STM32F4 · Isolated RS485 (ADM2483 / MAX3485 + ISO) · TVS SMBJ6.5CA · 120 Ω Term · Watchdog',
      summary: 'Bộ thu thập dữ liệu công nghiệp đọc thiết bị Modbus RTU qua RS485 có bảo vệ cách ly, đóng gói tại biên và đồng bộ không dây với cơ chế tự phục hồi.',
      learningObjectives: [
        'Tính chính xác khe thời gian im lặng khung Modbus RTU `T1.5` và `T3.5` (và quy tắc cố định `1.75 ms` khi Baud > 19200 bps theo Modbus Spec).',
        'Tính mạng điện trở Fail-Safe Bias cho bus RS485 để đường truyền không rơi vào vùng nhiễu bất định khi mọi node đều thả bus (Idle).',
        'Thiết kế khoảng cách cách ly Creepage/Clearance ≥ 2.5 mm trên PCB giữa miền RS485 hiện trường và miền logic MCU.'
      ],
      prerequisiteLessons: ['e2-l6', 'pcb-l5', 'pcb-l10'],
      blockDiagram: '[Industrial Slaves] ◄══(RS485 A/B + TVS + Bias)══► [Isolated RS485] ◄──(UART+DE/RE)──► [STM32 Modbus Master] ──► [BLE/Wi-Fi Gateway]',
      req: 'Tuân thủ chuẩn Modbus RTU `T3.5`, chịu ESD/EFT công nghiệp, tự thử lại (exponential backoff) khi lỗi CRC-16 Modbus.',
      hw: 'RS485 điều khiển DE/RE tự động bằng Hardware Driver Enable (hoặc ngắt `TC` sau byte cuối — KHÔNG tắt DE ở ngắt `TXE`!), TVS 2 chiều + trở Bias 560 Ω/120 Ω.',
      calculations: '1) Thời gian khung Modbus RTU (11 bit/ký tự: 1 Start + 8 Data + 1 Parity + 1 Stop): ở `9600 bps`, 1 ký tự = `11 / 9600 = 1.146 ms` → `T3.5 = 3.5 × 1.146 = 4.01 ms`. Theo Modbus Over Serial Line Spec V1.02, với Baud `> 19200 bps`, dùng cố định `T1.5 = 750 µs` và `T3.5 = 1750 µs`!\n2) Mạng Fail-Safe Bias (5 V rail, 2 đầu bus `R_term = 120 Ω || 120 Ω = 60 Ω`): chọn 2 điện trở kéo `R_bias = 560 Ω` (A lên 5 V, B xuống GND) → áp vi sai khi nghỉ `V_AB = 5 V × 60 / (560 + 60 + 560) = +254 mV > +200 mV` (đảm bảo mức Logic 1 Idle sạch 100%, không tạo byte rác `0x00`!).',
      pcb: 'Giữ khe cách ly Creepage/Clearance ≥ 2.5 mm sạch đồng trên mọi lớp bên dưới IC cách ly; đặt TVS sát terminal block công nghiệp.',
      fw: 'Modbus Master RTU FSM (FC03 Read Holding, FC06/FC16 Write) + CRC-16/Modbus (poly `0xA001` LSB-first) + tắt chân `DE` đúng lúc cờ `USART_SR_TC == 1`.',
      stages: ['Tính T3.5, mạng Fail-Safe Bias > 200 mV & bố trí khe cách ly PCB', 'Viết Modbus Master FSM (FC03/FC06) + CRC-16/Modbus', 'Stress-test 4 giờ kèm tiêm lỗi CRC & đứt dây RS485'],
      test: 'Kết nối Modbus Slave giả lập (ModbusPal/PC USB-RS485), chèn lỗi 5% gói hỏng CRC và rút dây A/B kiểm tra tự phục hồi 100%.',
      expectedResults: 'Tỷ lệ thành công 100% khi không nhiễu; 100% gói hỏng CRC bị phát hiện & thử lại sạch; 0 treo bus sau 4 giờ chạy liên tục.',
      debuggingScenarios: ['dbg-01-uart-rx', 'dbg-12-watchdog-reset'],
      failureModes: ['Tắt chân `DE` ngay khi cờ `TXE` trống (thay vì chờ `TC` hoàn tất phát bit Stop) làm cụt byte CRC cuối cùng của mọi khung Modbus!', 'Thiếu điện trở Fail-Safe Bias khiến khi bus rỗi receiver bắt nhiễu thành Framing Error liên tục.'],
      checklist: ['Đã chờ cờ `USART_SR_TC` trước khi hạ chân `DE` xuống chế độ nhận chưa?', 'Đã tính mạng Bias đảm bảo `V_AB > +200 mV` khi bus Idle chưa?', 'Vùng dưới IC cách ly đã cắt trống đồng trên tất cả 4 lớp chưa?'],
      improvements: ['Thêm bộ đệm lưu Flash ngoài khi mất kết nối mạng thượng nguồn (Store-and-Forward).'],
      relatedCalcs: ['uart-baud', 'voltage-divider'],
      relatedDebug: ['dbg-01-uart-rx', 'dbg-12-watchdog-reset'],
      milestones: ['Thiết kế tầng RS485 cách ly có TVS, Creepage & Bias > 200 mV', 'Cài đặt Modbus RTU Master chuẩn T3.5, TC-DE & CRC-16', 'Kiểm thử chạy bền 4 giờ + tiêm lỗi CRC 0 treo bus']
    })
  ];

  // Enrich the 3 base projects from academy-labs-projects-v34.js (proj-l1, proj-l2, proj-l3) with full 16-section metadata
  const BASE_ENRICHMENTS = {
    'proj-l1': {
      learningObjectives: [
        'Tính công suất tỏa nhiệt LDO, điện trở pull-up I2C (UM10204) và kiểm tra dòng cực đại Buzzer qua MOSFET.',
        'Thiết kế bo 2 lớp có khe cắt cách ly nhiệt (thermal slot) tránh sai số tự nung cho cảm biến SHT30.',
        'Triển khai driver I2C có timeout + kiểm tra CRC-8 của SHT30 và lưu cấu hình ngưỡng vào Flash.'
      ],
      prerequisiteLessons: ['e1-l1', 'e1-l4', 'e2-l8', 'pcb-l1', 'pcb-l4'],
      blockDiagram: '[USB-C 5V] ─► [MCP1700 3.3V] ─► [STM32F103] ◄──(I2C 4.7kΩ)──► [SHT30 (Thermal Slot) + SSD1306 OLED]\n                                      └──► [2N7002 MOSFET + 1N4148] ──► [Buzzer Alarm]',
      implementationStages: ['Tính Power Budget & I2C Pull-up', 'Vẽ Schematic 0 ERC & Layout 2 lớp có Thermal Slot', 'Viết Driver SHT30 + CRC-8 & kiểm chứng 2 điểm nhiệt độ'],
      expectedResults: 'Dòng tải < 60 mA; độ tăng nhiệt LDO < 15 °C; I2C Scanner nhận đúng `0x44` & `0x3C`; sai số < ±0.3 °C.',
      debuggingScenarios: ['dbg-02-i2c-nack'],
      commonFailureModes: ['Đặt SHT30 ngay cạnh LDO AMS1117 nóng làm cảm biến đo cao hơn nhiệt độ phòng +3–5 °C.', 'Quên kiểm tra CRC-8 hoặc không có timeout I2C làm treo vòng lặp khi dây bị lỏng.'],
      engineeringChecklist: ['Đã có khe cách ly nhiệt quanh SHT30 chưa?', 'Đã gắn diode dập xung ngược 1N4148 song song còi Buzzer từ tính chưa?', 'Đã kiểm tra định mức dòng tĩnh & tản nhiệt LDO chưa?'],
      possibleImprovements: ['Chuyển sang chế độ Stop Mode ngủ sâu 60 giây đánh thức bằng RTC để chạy pin CR2032 nhiều tháng.'],
      relatedCalcs: ['power-calc', 'rc-filter', 'led-resistor'],
      relatedDebug: ['dbg-02-i2c-nack']
    },
    'proj-l2': {
      learningObjectives: [
        'Thiết kế mạch nguồn Buck 24 V → 5 V và tầng cảm biến dòng Kelvin chịu dòng động cơ 5 A liên tục / 10 A đỉnh.',
        'Tính chính xác ARR PWM 20 kHz, độ rộng đường đồng 2 oz (IPC-2152) và chu kỳ vòng lặp PID 1 kHz.',
        'Tách ly sạch vùng mạch lực 24 V khỏi vùng logic MCU 3.3 V trên bo 4 lớp.'
      ],
      prerequisiteLessons: ['e2-l4', 'e2-l5', 'e4-l9', 'pcb-l5', 'pcb-l6', 'pcb-l8'],
      blockDiagram: '[24V Input + SMBJ26A] ─┬─► [DRV8874 H-Bridge] ──► [DC Motor + Encoder] ──► [TIM Encoder]\n                       └─► [TPS54302 Buck 5V] ─► [LDO 3.3V] ─► [STM32F4 PID 1kHz + UART DMA]',
      implementationStages: ['Tính Buck 24V→5V, IPC-2152 10A & lọc IPROPI', 'Layout 4 lớp L2 Solid GND + Kelvin Sense', 'Chạy tải giả 5A, chỉnh PID & ghi đồ thị Step Response'],
      expectedResults: 'Ripple Buck < 40 mVpp ở 2 A; cắt quá dòng < 2 ms khi kẹt trục; PID bám tốc độ < 2% sai số.',
      debuggingScenarios: ['dbg-06-timer-2x', 'dbg-05-dma-silent'],
      commonFailureModes: ['Để dòng hồi tiếp động cơ 10 A chạy xuyên qua vùng GND của ADC làm nhảy loạn tín hiệu đo dòng.', 'Quên tụ TVS SMBJ26A ở ngõ vào 24 V khi động cơ phanh hãm trả năng lượng ngược (Back-EMF) đánh thủng IC Buck.'],
      engineeringChecklist: ['Đường nguồn 10 A đã dùng đồng 2 oz rộng ≥ 3.5 mm hoặc đổ Polygon 2 mặt nối đa via chưa?', 'Đã có đường Kelvin Sense riêng cho chân đo dòng chưa?', 'Đã kiểm tra điện áp bơm ngược (Back-EMF) khi hãm động cơ đột ngột chưa?'],
      possibleImprovements: ['Bổ sung mạch điện trở xả phanh tái sinh (Braking Resistor) khi tải quán tính lớn.'],
      relatedCalcs: ['buck-converter', 'pcb-trace-width', 'stm32-timer', 'pwm-calc'],
      relatedDebug: ['dbg-06-timer-2x', 'dbg-05-dma-silent']
    },
    'proj-l3': {
      learningObjectives: [
        'Thiết kế kiến trúc Firmware 4 tầng kết hợp FreeRTOS 5 Task (100% Queue/StreamBuffer) và Bootloader Dual-Slot có Rollback.',
        'Thiết kế bo 4 lớp đa giao thức (CAN 500k + RS485 + BLE 2.4 GHz) đạt yêu cầu tách vùng RF Keep-Out và ESD công nghiệp.',
        'Tính ngân sách băng thông CAN, đỉnh dòng phát sóng BLE và kiểm thử mất điện đột ngột giữa lúc OTA.'
      ],
      prerequisiteLessons: ['e2-l10', 'e4-l2', 'e4-l3', 'e5-l2', 'pcb-l9', 'pcb-l10', 'pcb-l11'],
      blockDiagram: '[CAN 500k] + [RS485 Modbus] ──► [STM32F407 FreeRTOS 5 Tasks + Dual-Slot Bootloader] ──► [BLE 5.0 + W25Q128 Blackbox]',
      implementationStages: ['Phân vùng Flash Bootloader/SlotA/SlotB + CRC32', 'Layout 4 lớp CAN Split-Term + RF Keep-Out', 'Stress-test 24h đồng thời CAN + BLE + ngắt điện giữa OTA'],
      expectedResults: 'Bus Load CAN < 50%, 0 mất gói trong 24h; rút điện giữa lúc ghi Slot B → Bootloader tự quay về Slot A ổn định 100%.',
      debuggingScenarios: ['dbg-04-can-busoff', 'dbg-09-hardfault', 'dbg-12-watchdog-reset'],
      commonFailureModes: ['Quên dịch thanh ghi `SCB->VTOR` sang địa chỉ Slot A/B khi nhảy từ Bootloader sang App → HardFault ngay ngắt đầu tiên!', 'Quên tắt toàn bộ ngắt ngoại vi & SysTick trước khi jump từ Bootloader sang Application.'],
      engineeringChecklist: ['Bootloader đã tắt toàn bộ IRQ, xóa cờ pending và đặt lại MSP + VTOR trước khi nhảy sang App chưa?', 'Đã có kiểm tra CRC-32 toàn bộ firmware mới trước khi đánh dấu hợp lệ chưa?', 'Vùng ăng-ten BLE đã để trống hoàn toàn đồng trên mọi lớp chưa?'],
      possibleImprovements: ['Bổ sung xác thực chữ ký mật mã ECDSA-P256 cho ảnh OTA (Secure Boot) chống nạp firmware giả mạo.'],
      relatedCalcs: ['can-bit-timing', 'uart-baud', 'buck-converter'],
      relatedDebug: ['dbg-04-can-busoff', 'dbg-09-hardfault', 'dbg-12-watchdog-reset']
    }
  };

  // Safely merge onto ACADEMY_LABS_PROJECTS.projects (deduplicated by id, sorted by level 1..4)
  window.LexiApp.ACADEMY_LABS_PROJECTS = window.LexiApp.ACADEMY_LABS_PROJECTS || { labs: [], projects: [] };
  const existing = window.LexiApp.ACADEMY_LABS_PROJECTS.projects || [];
  existing.forEach((p) => {
    if (BASE_ENRICHMENTS[p.id]) {
      Object.assign(p, BASE_ENRICHMENTS[p.id]);
    }
  });
  const seen = new Set(existing.map((p) => p.id));
  EXTRA_PROJECTS.forEach((p) => {
    if (!seen.has(p.id)) {
      existing.push(p);
      seen.add(p.id);
    }
  });
  const getLvl = (p) => {
    if (p.isCapstone) return 4;
    if (typeof p.sortLevel === 'number') return p.sortLevel;
    const m = String(p.level || '').match(/(\d)/);
    return m ? Number(m[1]) : 1;
  };
  existing.sort((a, b) => getLvl(a) - getLvl(b));
  window.LexiApp.ACADEMY_LABS_PROJECTS.projects = existing;
})();
