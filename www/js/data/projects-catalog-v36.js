window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   Study Master Academy v2.0 — Expanded Project Center Catalog (16 Projects)
   5 Beginner + 5 Intermediate + 5 Advanced + 1 Professional Capstone
   Merges cleanly onto window.LexiApp.ACADEMY_LABS_PROJECTS.projects without
   overwriting existing v34 projects or Capstone SVG/milestones.
   ========================================================================== */
(function () {
  const REF_NOTE = 'Lưu ý kỹ thuật: Danh sách linh kiện & sơ đồ dưới đây là cấu hình tham chiếu học thuật — cần tự đối chiếu datasheet, tính toán dòng/nhiệt và kiểm chứng mạch trước khi đặt gia công PCB thực tế.';

  function makeProject(cfg) {
    const shortName = cfg.title.split(' ').slice(0, 2).join(' ');
    return {
      id: cfg.id,
      sortLevel: cfg.level,
      badge: `L${cfg.level} · ${shortName}`,
      level: cfg.tierLabel,
      title: cfg.title,
      problem: `${cfg.summary} (${REF_NOTE})`,
      specs: cfg.req,
      architecture: cfg.hw,
      components: cfg.hardwareRef,
      calculations: `Kiểm chứng thông số linh kiện, công suất, dòng tải & định mức an toàn trước khi hàn mạch (${cfg.hw}).`,
      firmware: cfg.fw,
      pcb: cfg.pcb,
      bringup: cfg.test,
      deliverables: cfg.milestones
    };
  }

  const EXTRA_PROJECTS = [
    // --- BEGINNER (4 extra + 1 existing = 5 Beginner) ---
    makeProject({
      id: 'proj-b-02-button', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'Button Debounce & Multi-Click Controller',
      hardwareRef: 'STM32F103 / MCU 3.3V · Tactile Switch · 10 kΩ Pull-up + 100 nF RC',
      summary: 'Bộ điều khiển nút nhấn chống dội phần cứng + máy trạng thái phần mềm nhận diện Nhấn đơn / Nhấn đúp / Giữ 2 giây không dùng HAL_Delay.',
      req: 'Độ trễ phản hồi < 30 ms, loại bỏ 100% dội cơ khí (5–15 ms), tiêu thụ CPU < 1%.',
      hw: 'Nút nhấn kéo xuống GND qua mạch lọc RC (R=10 kΩ, C=100 nF → τ=1 ms) kết hợp chân EXTI Falling/Rising.',
      pcb: 'Đặt tụ lọc 100 nF và TVS ESD sát công tắc ngoài; đường mass ngắn về mặt GND.',
      fw: 'Finite State Machine 4 trạng thái (IDLE → DEBOUNCE → PRESSED → HOLD) cập nhật bằng SysTick 1 ms.',
      test: 'Đo dạng sóng chân nút nhấn trên máy hiện sóng; test 200 lần bấm liên tiếp không sót sự kiện.',
      milestones: ['Hoàn thành sơ đồ RC chống dội & tính 5τ', 'Cài đặt FSM non-blocking không dùng HAL_Delay', 'Test đủ 3 sự kiện Click / Double-Click / Long-Press']
    }),
    makeProject({
      id: 'proj-b-03-pwm', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'Precision PWM Dimmer & Servo Controller',
      hardwareRef: 'STM32 Timer PWM · Logic-level N-MOSFET (AO3400/IRL540) · Flyback Diode',
      summary: 'Điều chỉnh độ sáng LED công suất bằng PWM 25 kHz (êm tai) hoặc góc quay Servo 50 Hz (xung 1.0–2.0 ms) với đường cong gamma mượt.',
      req: 'Độ phân giải Duty ≥ 10-bit (1000 bước), không nhấp nháy trên camera, MOSFET mát < 45 °C.',
      hw: 'TIMx_CH1 → điện trở Gate 100 Ω → N-MOSFET + điện trở pull-down Gate 100 kΩ chống dẫn giả khi reset MCU.',
      pcb: 'Vòng dòng công suất tải LED tách gọn khỏi đường analog/reset của MCU; đường nguồn rộng theo IPC-2221.',
      fw: 'Bảng tra Gamma 2.2 nội suy mượt, cập nhật thanh ghi CCR có bật Preload (OCxPE) tránh glitch xung.',
      test: 'Đo tần số và độ rộng xung tại 10%, 50%, 90% duty bằng Logic Analyzer/Oscilloscope.',
      milestones: ['Tính chính xác PSC & ARR cho 25 kHz và 50 Hz', 'Lắp mạch lái MOSFET có pull-down 100 kΩ', 'Đo kiểm dạng sóng PWM mượt không glitch']
    }),
    makeProject({
      id: 'proj-b-04-uart', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'UART CLI Command Console (DMA + Ring Buffer)',
      hardwareRef: 'STM32 USART1 · USB-TTL CP2102/FT232RL · 115200-8N1',
      summary: 'Giao diện dòng lệnh nhúng qua UART hỗ trợ lệnh cấu hình thiết bị thời gian thực không bao giờ mất ký tự nhờ DMA Circular + IDLE Interrupt.',
      req: 'Nhận lệnh tốc độ 115200 bps liên tục, phân tích cú pháp an toàn chống tràn bộ đệm, phản hồi < 5 ms.',
      hw: 'Nối chéo TX-RX, nối GND chung, đặt điện trở nối tiếp 22–33 Ω giảm overshoot trên dây UART.',
      pcb: 'Connector UART đặt sát mép bo, thêm TVS 5V bảo vệ chân TX/RX khỏi tĩnh điện khi rút cắm.',
      fw: 'DMA Circular buffer 256B + UART IDLE IRQ đẩy vào Ring Buffer + Parser dùng strtok_r/snprintf an toàn.',
      test: 'Gửi liên tục 1.000 dòng lệnh hợp lệ & lệnh quá dài/sai định dạng, xác nhận 0 lỗi ORE & 0 crash.',
      milestones: ['Cấu hình UART DMA Circular + IDLE Line', 'Viết Ring Buffer & Parser chống Buffer Overflow', 'Stress-test 1.000 gói tin 0% mất gói']
    }),
    makeProject({
      id: 'proj-b-05-temp', level: 1, tierLabel: 'Level 1 · Beginner',
      title: 'Smart Temperature Monitor & Alarm',
      hardwareRef: 'STM32 ADC 12-bit · NTC 10k B3950 (hoặc SHT30 I2C) · OLED SSD1306 · Buzzer',
      summary: 'Giám sát nhiệt độ phòng/tản nhiệt chính xác ±0.5 °C kèm cảnh báo ngưỡng có độ trễ trễ (Hysteresis) tránh bật/tắt rơ-le liên tục.',
      req: 'Cập nhật 2 Hz, lọc trung bình trượt (Moving Average 16 mẫu), ngưỡng cảnh báo có Hysteresis ±1.5 °C.',
      hw: 'Cầu phân áp NTC 10k + điện trở 10k 1% + tụ lọc 100 nF sát chân ADC; Buzzer điều khiển qua BJT NPN + diode dập xung.',
      pcb: 'Cách ly vùng nhiệt nguồn/BJT khỏi cảm biến NTC (dùng khe cắt nhiệt thermal slot nếu cảm biến hàn trên bo).',
      fw: 'Phương trình Steinhart-Hart / Beta cho NTC + bộ lọc IIR/Moving Average + Hysteresis comparator.',
      test: 'Đối chiếu với nhiệt kế tham chiếu ở 2 điểm nhiệt độ; kiểm tra cảnh báo bật/tắt ổn định.',
      milestones: ['Tính cầu phân áp NTC & tuyến tính hóa Steinhart-Hart', 'Cài đặt lọc nhiễu ADC & ngưỡng Hysteresis', 'Kiểm chứng độ ổn định hiển thị OLED']
    }),

    // --- INTERMEDIATE (4 extra + 1 existing = 5 Intermediate) ---
    makeProject({
      id: 'proj-i-02-voltmeter', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'Protected Digital Voltmeter (0–30V Auto-Calibrated)',
      hardwareRef: 'STM32 ADC 12-bit + VREFINT · Precision 0.1% Divider · Op-Amp Buffer · Clamp Diodes',
      summary: 'Đồng hồ đo điện áp DC 0–30V có mạch bảo vệ quá áp/ngược cực, Op-Amp đệm trở kháng thấp cho SAR ADC và hiệu chuẩn tự động theo VREFINT.',
      req: 'Sai số < ±0.5% toàn dải 0–30V, chịu được cắm ngược cực -30V hoặc quá áp +40V không hỏng MCU.',
      hw: 'Cầu phân áp 10:1 (0.1%) → diode Schottky kẹp BAT54S → Op-Amp Rail-to-Rail unity-gain buffer → lọc RC → ADC.',
      pcb: 'Tách vùng đo Analog gọn gàng, vòng bảo vệ guard ring quanh node trở kháng cao, tụ VDDA sát chân MCU.',
      fw: 'Đọc kênh nội VREFINT để tính VDDA thực tế theo công thức RM0090, lấy mẫu oversampling 16× tăng độ phân giải.',
      test: 'Đo đối chiếu với nguồn lập trình ở 1V, 5V, 12V, 24V, 30V và lập bảng sai số tuyến tính.',
      milestones: ['Thiết kế mạch phân áp + bảo vệ kẹp áp BAT54S', 'Cài đặt hiệu chuẩn VREFINT + Oversampling', 'Lập bảng đo kiểm sai số 5 điểm điện áp']
    }),
    makeProject({
      id: 'proj-i-03-ble', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'BLE Remote Telemetry & Control Node',
      hardwareRef: 'STM32 · JDY-23A / HM-10 BLE Module · TLV Binary Protocol · CRC-16',
      summary: 'Hệ thống điều khiển và truyền dữ liệu cảm biến qua Bluetooth Low Energy với giao thức nhị phân đóng khung Header + Length + Payload + CRC-16.',
      req: 'Độ trễ điều khiển < 80 ms, tự phát hiện mất kết nối sau 3 giây (fail-safe tắt tải), kiểm tra toàn vẹn CRC-16.',
      hw: 'BLE chạy 3.3V chuẩn, nối UART DMA với MCU + chân trạng thái STATE đọc trạng thái kết nối.',
      pcb: 'Vùng ăng-ten PCB của module BLE bắt buộc để trống hoàn toàn đồng (Keep-Out tất cả các lớp) ở sát mép bo.',
      fw: 'Bộ phân tích khung TLV state machine + hàm tính CRC-16/CCITT + watchdog fail-safe khi mất heartbeat.',
      test: 'Kiểm thử gửi khung nhiễu/cắt nửa gói → parser loại bỏ sạch; tắt BLE giữa chừng → tải tự ngắt an toàn sau 3s.',
      milestones: ['Đặt Keep-Out ăng-ten đúng datasheet BLE', 'Xây parser khung nhị phân TLV + CRC-16', 'Kiểm thử cơ chế fail-safe khi mất kết nối']
    }),
    makeProject({
      id: 'proj-i-04-motor', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'Closed-Loop PID DC Motor Speed Controller',
      hardwareRef: 'STM32 TIM Encoder Mode + PWM · TB6612FNG / H-Bridge · Shunt Current Sense',
      summary: 'Điều khiển ổn định tốc độ động cơ DC bằng bộ điều khiển PID rời rạc 100 Hz có chống bão hòa tích phân (Anti-Windup) và bảo vệ quá dòng.',
      req: 'Sai số xác lập < 2% khi thay đổi tải, thời gian xác lập < 0.6 s, tự ngắt PWM khi quá dòng > ngưỡng.',
      hw: 'Encoder pha A/B nối TIM Encoder Mode; H-Bridge có tụ bulk 470 µF sát chân VM và tụ gốm 100 nF.',
      pcb: 'Mặt nguồn động cơ VM và PGND tách rõ đường dòng cao, nối 1 điểm (star-point) về GND tín hiệu MCU.',
      fw: 'Ngắt Timer 10 ms tính tốc độ từ ΔCNT encoder → PID có clamping anti-windup + slew-rate limiter bảo vệ hộp số.',
      test: 'Vẽ đồ thị đáp ứng bước (Step Response) qua UART telemetry và tinh chỉnh Kp, Ki, Kd.',
      milestones: ['Đọc chính xác tốc độ & chiều quay Encoder', 'Cài đặt PID 100 Hz có Anti-Windup', 'Ghi log Step Response chứng minh ổn định tốc độ']
    }),
    makeProject({
      id: 'proj-i-05-datalogger', level: 2, tierLabel: 'Level 2 · Intermediate',
      title: 'High-Reliability SPI Flash / SD Data Logger',
      hardwareRef: 'STM32 · SPI Flash W25Q64 / MicroSD FatFS · RTC DS3231 (I2C) · Supercap/Backup Battery',
      summary: 'Bộ ghi nhật ký dữ liệu gắn mốc thời gian thực RTC lên bộ nhớ không bay hơi, chống hỏng dữ liệu khi mất điện đột ngột bằng đệm ghi theo trang.',
      req: 'Ghi liên tục 10 Hz không mất mẫu khi Flash đang erase sector; dữ liệu đọc được trên PC dưới dạng CSV.',
      hw: 'SPI tốc độ cao có điện trở nối tiếp 33 Ω; RTC I2C kèm pin CR2032 dự phòng giữ giờ khi tắt nguồn.',
      pcb: 'Đường SPI ngắn, đều chiều dài tương đối, có tụ 10 µF + 100 nF sát khe thẻ nhớ tránh sụt áp khi ghi.',
      fw: 'Double-buffer RAM (Ping-Pong) + ghi theo bội số 256B/512B + kiểm tra checksum mỗi bản ghi.',
      test: 'Rút nguồn đột ngột 10 lần khi đang ghi — xác nhận các bản ghi cũ trước đó nguyên vẹn 100%.',
      milestones: ['Tích hợp RTC + SPI Flash/SD Driver', 'Cài đặt Ping-Pong buffer chống mất mẫu khi ghi', 'Kiểm thử rút nguồn đột ngột bảo toàn dữ liệu']
    }),

    // --- ADVANCED (4 extra + 1 existing = 5 Advanced) ---
    makeProject({
      id: 'proj-a-02-can', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'Multi-Node CAN Bus Telemetry Network (3 Nodes)',
      hardwareRef: 'STM32F103 + STM32F407 · SN65HVD230 / TJA1050 · 120 Ω End Terminators · TVS PESD1CAN',
      summary: 'Mạng 3 nút CAN 500 kbps (Node Cảm biến · Node Chấp hành · Node Giám sát) có lọc phần cứng Hardware Filter Bank, Heartbeat và phục hồi Bus-Off.',
      req: 'Độ trễ khung ưu tiên cao < 2 ms ở tải bus 40%, Sample Point chuẩn 87.5%, tự khôi phục khi rút/cắm lại dây CAN.',
      hw: 'Transceiver có tụ 100 nF sát VCC, TVS bảo vệ CANH/CANL ngay tại giắc nối, jumper chọn điện trở đầu cuối 120 Ω.',
      pcb: 'Định tuyến cặp vi sai CANH/CANL 120 Ω song song, đối xứng chiều dài, đặt trên mặt GND liền mạch (4 lớp).',
      fw: 'Cấu hình CAN Filter Mask phần cứng, đóng gói DBC-style signal scaling, giám sát thanh ghi TEC/REC & ABOM.',
      test: 'Đo mắt tín hiệu vi sai CANH−CANL, thử ngắt 1 node kiểm tra cảnh báo timeout < 300 ms.',
      milestones: ['Tính CAN Bit Timing Sample Point 87.5% cho mọi MCU', 'Cấu hình Hardware Filter & Heartbeat 100 ms', 'Kiểm thử khôi phục Bus-Off & chống nhiễu']
    }),
    makeProject({
      id: 'proj-a-03-rtos', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'FreeRTOS Deterministic Multi-Task Health Monitor',
      hardwareRef: 'STM32F407 · FreeRTOS v10 · IWDG · Queue / Mutex / EventGroup · SWO Trace',
      summary: 'Kiến trúc Firmware đa nhiệm thời gian thực với 5 Task phân cấp ưu tiên, cơ chế Software Watchdog giám sát từng Task trước khi refresh IWDG.',
      req: 'Zero Stack Overflow, không Priority Inversion (dùng Mutex thay Binary Semaphore cho tài nguyên chia sẻ), đo CPU load & High-Water Mark.',
      hw: 'Bo STM32F4 có chân SWO (PB3) để xuất trace tốc độ cao không chiếm UART.',
      pcb: 'Header debug 10-pin Cortex SWD chuẩn có đủ SWDIO, SWCLK, SWO, NRST, VREF.',
      fw: 'EventGroup thu cờ sống (alive bit) từ tất cả Task trước khi Watchdog Task được phép gọi HAL_IWDG_Refresh().',
      test: 'Chủ động tạo deadlock giả lập ở 1 Task phụ → chứng minh Watchdog phát hiện và reset hệ thống trong < 1 giây.',
      milestones: ['Phân tách 5 Task + Queue + Priority Inheritance Mutex', 'Xây Supervisor Task giám sát sống còn trước IWDG', 'Đo Stack High-Water Mark & CPU Load thực tế']
    }),
    makeProject({
      id: 'proj-a-04-power', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'Smart Battery & Power Path Management Board (4-Layer PCB)',
      hardwareRef: 'Synchronous Buck + LDO Cascade · INA219/INA226 Current Monitor · Reverse Polarity P-MOSFET',
      summary: 'Bo mạch quản lý nguồn thông minh 4 lớp cho hệ thống nhúng công nghiệp: chống ngược cực tổn hao thấp, đo dòng/áp I2C và cắt tải khi thấp áp (UVLO).',
      req: 'Hiệu suất Buck > 90% ở tải 12V→5V/2A, gợn áp < 30 mVpp, ngắt tải tức thì khi pin < ngưỡng UVLO hoặc quá dòng.',
      hw: 'P-MOSFET chống ngược cực + Zener bảo vệ Vgs; tầng Buck đồng bộ + tầng LDO sạch cho nhánh 3.3V Analog.',
      pcb: '4 lớp (Sig-GND-PWR-Sig): thu gọn tuyệt đối vòng dòng nóng (Hot Loop), vias khâu GND dày quanh IC nguồn & vùng đồng tản nhiệt.',
      fw: 'Đọc INA226 qua I2C, tính năng lượng Wh tích lũy, điều khiển chân EN cắt tải mềm và lưu log sự cố nguồn vào Flash.',
      test: 'Đo gợn áp bằng phương pháp lò xo mass ngắn (tip-and-barrel) trên máy hiện sóng và chụp ảnh nhiệt ở đầy tải 30 phút.',
      milestones: ['Tính toán Buck (L, C, I_sat) & MOSFET nhiệt', 'Layout 4 lớp chuẩn Hot-Loop & Thermal Vias', 'Đo gợn áp tip-and-barrel < 30 mVpp']
    }),
    makeProject({
      id: 'proj-a-05-iot-gw', level: 3, tierLabel: 'Level 3 · Advanced',
      title: 'Embedded Industrial IoT Edge Gateway (RS485 Modbus → BLE/Wi-Fi)',
      hardwareRef: 'STM32F4 · RS485 Transceiver (MAX3485/SP3485) · Isolated Power/Data · Watchdog',
      summary: 'Bộ thu thập dữ liệu công nghiệp đọc thiết bị Modbus RTU qua RS485 cách ly, lọc/đóng gói dữ liệu tại biên và đồng bộ lên trạm giám sát.',
      req: 'Tuân thủ khe im lặng Modbus 3.5 ký tự (T3.5), chịu nhiễu công nghiệp, tự động thử lại có exponential backoff khi lỗi CRC.',
      hw: 'RS485 điều khiển chân DE/RE tự động bằng Hardware Driver Enable (hoặc Timer), có TVS SMBJ + điện trở fail-safe bias.',
      pcb: 'Giữ khe cách ly Creepage/Clearance ≥ 2.5 mm giữa vùng RS485 cách ly và vùng logic MCU; không phủ đồng dưới opto/isolator.',
      fw: 'State machine Modbus Master RTU (FC03/FC06/FC16), bảng thanh ghi ánh xạ chuẩn, hàng đợi lưu đệm khi rớt mạng.',
      test: 'Kết nối Modbus Slave mô phỏng trên PC, chèn lỗi CRC ngẫu nhiên và kiểm tra khả năng tự phục hồi 100%.',
      milestones: ['Thiết kế tầng RS485 có TVS & Creepage cách ly', 'Cài đặt Modbus RTU Master chuẩn T3.5 & CRC-16', 'Kiểm thử chạy bền 4 giờ liên tục 0 treo bus']
    })
  ];

  // Safely merge onto ACADEMY_LABS_PROJECTS.projects (deduplicated by id, sorted by level 1..4)
  window.LexiApp.ACADEMY_LABS_PROJECTS = window.LexiApp.ACADEMY_LABS_PROJECTS || { labs: [], projects: [] };
  const existing = window.LexiApp.ACADEMY_LABS_PROJECTS.projects || [];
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
