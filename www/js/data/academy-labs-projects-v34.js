window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   STUDY EN · EMB · PCB — 12 Practical Hardware/PCB Labs (11 Sections Each)
   & 4-Level Real Engineering Projects (Level 1 -> Level 4 Capstone:
   DIGITAL DASHBOARD & EMBEDDED SAFETY SYSTEM)
   ========================================================================== */
(function () {
  const PRACTICAL_LABS = [
    // ── EMBEDDED HARDWARE LABS (6) ──────────────────────────────────────────
    {
      id: 'lab-emb-01',
      academy: 'embedded',
      level: 'Beginner',
      title: 'Lab E1: GPIO Atomic BSRR + Ngắt ngoài EXTI & Chống dội phím phần cứng/phần mềm',
      requirements: 'Đọc nút nhấn tại PA0 qua ngắt ngoài EXTI0 (Falling Edge), chống dội phím (debounce) không dùng `HAL_Delay()` trong ISR, và bật/tắt LED tại PC13 bằng thanh ghi nguyên tử `BSRR`.',
      hardware: 'STM32F103C8T6 (Blue Pill) hoặc STM32F407 Discovery, nút nhấn cơ, tụ lọc chống dội 100 nF + điện trở 10 kΩ, mạch nạp ST-Link V2, Logic Analyzer 8 kênh.',
      wiring: 'PA0 ← Nút nhấn xuống GND (bật Pull-up nội hoặc điện trở ngoài 10 kΩ lên 3.3V + tụ 100 nF song song nút nhấn). PC13 → LED tích hợp. SWDIO/SWCLK/GND → ST-Link V2.',
      config: 'RCC: bật GPIOA, GPIOC, AFIO/SYSCFG. EXTI0: Falling trigger, NVIC Priority 2. SysTick: 1 ms tick làm mốc thời gian chống dội 30 ms.',
      code: `static volatile uint32_t last_press_ms = 0;
static volatile uint8_t  btn_event = 0;

void EXTI0_IRQHandler(void) {
    if (EXTI->PR & EXTI_PR_PR0) {
        EXTI->PR = EXTI_PR_PR0; // Write-1-to-Clear (W1C)
        uint32_t now = sys_millis();
        if ((now - last_press_ms) >= 30U) {
            last_press_ms = now;
            btn_event = 1U;
        }
    }
}
// Trong main loop:
if (btn_event) {
    btn_event = 0U;
    if (GPIOC->ODR & (1U << 13)) GPIOC->BSRR = (1U << (13 + 16));
    else                          GPIOC->BSRR = (1U << 13);
}`,
      explanation: 'Cờ `EXTI->PR` thuộc loại Write-1-to-Clear: ghi 1 vào bit tương ứng để xóa cờ ngắt. Kiểm tra `(now - last_press_ms) >= 30U` an toàn ngay cả khi biến `uint32_t` tràn sau 49.7 ngày nhờ phép trừ số không dấu (unsigned wrap-around).',
      steps: [
        'Đấu nối ST-Link và nút nhấn có/không có tụ 100 nF để quan sát khác biệt dội phím trên Logic Analyzer.',
        'Nạp firmware, mở Live Watch quan sát `btn_event` và `last_press_ms`.',
        'Nhấn nút 20 lần liên tiếp ở tốc độ nhanh và chậm, đếm số lần LED đổi trạng thái.'
      ],
      expectedResult: 'Mỗi lần nhấn cơ chỉ kích hoạt ĐÚNG 1 sự kiện; thời gian xử lý trong `EXTI0_IRQHandler` < 2 µs.',
      measurement: 'Kẹp kênh 0 Logic Analyzer vào PA0 (thấy xung dội 3–8 ms) và kênh 1 vào PC13 (chỉ chuyển trạng thái 1 lần sạch sẽ).',
      commonFaults: 'Quên xóa `EXTI->PR` khiến CPU kẹt vĩnh viễn trong ISR; gọi `HAL_Delay()` trong ISR ưu tiên cao hơn SysTick gây treo hệ thống.',
      acceptance: [
        'Nhấn 20/20 lần không bị nhảy đôi (double trigger).',
        'Không sử dụng bất kỳ vòng lặp delay blocking nào trong ISR.',
        'Xác nhận bằng ảnh chụp Logic Analyzer thời gian phản hồi < 1 ms.'
      ],
      ref: 'ST RM0008 Ch.10 (EXTI) · ARM Cortex-M3 TRM'
    },
    {
      id: 'lab-emb-02',
      academy: 'embedded',
      level: 'Intermediate',
      title: 'Lab E2: Timer PWM 20 kHz + Đọc Quadrature Encoder & Điều khiển PID Tốc độ Động cơ DC',
      requirements: 'Tạo xung PWM 20 kHz (kèm dead-time nếu dùng cầu H bổ sung), đọc xung Encoder 2 pha A/B bằng Hardware Encoder Mode của TIM3, và chạy vòng lặp PID cố định mỗi 10 ms (100 Hz).',
      hardware: 'STM32F407VG, động cơ DC có Encoder quang (ví dụ 330 PPR), driver cầu H TB6612FNG/DRV8871, nguồn 12V có giới hạn dòng, Oscilloscope 2 kênh.',
      wiring: 'TIM1_CH1 (PA8) → PWMA; PB12/PB13 → AIN1/AIN2; Encoder Pha A/B → TIM3_CH1/CH2 (PA6/PA7, bật Pull-up); chung GND giữa MCU 3.3V và Driver 12V.',
      config: 'TIM1: PSC=0, ARR=8399 (20 kHz ở 168 MHz). TIM3: Encoder Interface Mode TI12 (đếm cả 2 cạnh ×4). TIM6: 10 ms ngắt chuẩn tạo chu kỳ lấy mẫu Ts = 0.01 s.',
      code: `int16_t delta = (int16_t)(TIM3->CNT - prev_cnt);
prev_cnt = TIM3->CNT;
float rpm = ((float)delta / (PPR * 4.0f)) * (60.0f / 0.01f);
float err = target_rpm - rpm;
integ = clampf(integ + err * 0.01f, -INT_MAX_OUT, INT_MAX_OUT); // Anti-windup
float deriv = (err - prev_err) / 0.01f;
prev_err = err;
float u = clampf(Kp * err + Ki * integ + Kd * deriv, 0.0f, 8399.0f);
TIM1->CCR1 = (uint32_t)u;`,
      explanation: 'Dùng kiểu có dấu `int16_t` cho phép trừ `(TIM3->CNT - prev_cnt)` xử lý tự động cả chiều quay ngược lẫn tràn bộ đếm 16-bit. Chặn bão hòa tích phân (Anti-windup) ngăn động cơ vọt lố khi bị kẹt tải.',
      steps: [
        'Kiểm tra xung PWM 20 kHz không tải bằng Oscilloscope trước khi nối động cơ.',
        'Quay trục bằng tay 1 vòng đủ 360° để xác nhận số xung `delta` khớp `4 × PPR`.',
        'Chạy vòng lặp hở (open-loop) rồi đóng vòng PID với `Ki=0, Kd=0` tăng dần `Kp`, sau đó thêm `Ki`.'
      ],
      expectedResult: 'Tốc độ bám sát điểm đặt (±2% RPM) trong < 0.5 s và tự phục hồi khi giữ tải nhẹ lên trục.',
      measurement: 'Đo tần số & Duty PWM bằng Oscilloscope; vẽ đồ thị đáp ứng bước (Step Response: Target vs Actual RPM) qua UART Telemetry 100 Hz.',
      commonFaults: 'Đảo ngược chiều pha A/B làm hồi tiếp dương (động cơ chạy hết ga mất kiểm soát); không giới hạn tích phân gây vọt lố mạnh.',
      acceptance: [
        'Tần số PWM đo được đúng 20.0 kHz ± 0.1%.',
        'Sai số xác lập (steady-state error) < 3% ở 50% và 80% tốc độ định mức.',
        'Có cơ chế cắt PWM về 0 nếu phát hiện kẹt trục (Stall detection > 500 ms).'
      ],
      ref: 'ST AN4013 (Timers) · ST RM0090 Encoder Interface Mode'
    },
    {
      id: 'lab-emb-03',
      academy: 'embedded',
      level: 'Intermediate',
      title: 'Lab E3: ADC Đa kênh + DMA Circular Double-Buffer & Lọc Nhiễu Số',
      requirements: 'Đọc liên tục 3 kênh cảm biến analog (Điện áp pin, Dòng tải, Nhiệt độ NTC) ở tần số lấy mẫu cố định kích bằng Timer TRGO, đổ thẳng vào SRAM qua DMA không làm CPU phải chờ.',
      hardware: 'STM32F407, cầu chia áp 12V→3V (10 kΩ/3.3 kΩ + tụ 100 nF), cảm biến dòng INA180/ACS712, nhiệt điện trở NTC 10 kΩ.',
      wiring: 'PA1 (ADC1_IN1) → Battery Div; PA2 (ADC1_IN2) → Current Sense; PA3 (ADC1_IN3) → NTC Div. Đặt tụ 100 nF sát từng chân ADC xuống GND.',
      config: 'ADC1: Scan Mode, Trigger bởi TIM2_TRGO (1 kHz), Sampling Time = 84 cycles (đủ nạp tụ cho trở kháng nguồn ≤ 10 kΩ). DMA2 Stream0: Circular, Half-Transfer + Transfer-Complete IRQ.',
      code: `static uint16_t adc_buf[64][3]; // Ping-Pong: 32 mẫu đầu + 32 mẫu sau
void DMA2_Stream0_IRQHandler(void) {
    if (DMA2->LISR & DMA_LISR_HTIF0) {
        DMA2->LIFCR = DMA_LIFCR_CHTIF0;
        process_block(&adc_buf[0][0], 32); // Xử lý nửa đầu trong khi DMA ghi nửa sau
    }
    if (DMA2->LISR & DMA_LISR_TCIF0) {
        DMA2->LIFCR = DMA_LIFCR_CTCIF0;
        process_block(&adc_buf[32][0], 32);
    }
}`,
      explanation: 'Kỹ thuật Ping-Pong (Half/Full Transfer) đảm bảo dữ liệu đang tính trung bình/RMS KHÔNG bao giờ bị DMA ghi đè nửa chừng (zero tearing) và giảm tải CPU xuống < 1%.',
      steps: [
        'Cấp điện áp chuẩn 1.65 V từ nguồn biến đổi chính xác vào PA1, đo giá trị số và tính sai số LSB.',
        'So sánh nhiễu độ lệch chuẩn (STD) giữa đọc 1 mẫu đơn lẻ và trung bình 32 mẫu DMA.',
        'Kiểm tra chân debug trong callback DMA để xác nhận đúng tần số khối 31.25 Hz.'
      ],
      expectedResult: 'Sai số điện áp đo < ±1.5% (sau hiệu chuẩn 2 điểm); CPU idle > 98%.',
      measurement: 'Đối chiếu số đọc qua UART với đồng hồ vạn năng 4.5 chữ số (Fluke/Uni-T) tại 5 mốc điện áp.',
      commonFaults: 'Chọn Sampling Time quá ngắn (3 cycles) với cầu chia áp 100 kΩ gây tụt áp nghiêm trọng; bật Continuous mode không kích Timer làm tần số mẫu trôi.',
      acceptance: [
        'Độ lệch chuẩn nhiễu giảm ít nhất 4× sau lọc trung bình 32 mẫu.',
        'Không có hiện tượng trượt kênh (channel shift) khi chạy liên tục 10 phút.'
      ],
      ref: 'ST AN2834 (ADC Accuracy) · ST AN4031 (STM32F4 DMA)'
    },
    {
      id: 'lab-emb-04',
      academy: 'embedded',
      level: 'Upper Intermediate',
      title: 'Lab E4: Mạng CAN Bus 500 kbps giữa STM32F103 ↔ STM32F407 + Bộ lọc ID & Xử lý Bus-Off',
      requirements: 'Thiết lập giao tiếp CAN 2.0A 500 kbps truyền gói tin cảm biến & lệnh an toàn (8 byte + Counter + CRC-8) giữa 2 nút MCU, có bộ lọc phần cứng và tự phục hồi khi chập dây bus.',
      hardware: '1× STM32F103C8T6, 1× STM32F407VG, 2× Transceiver SN65HVD230 (3.3V), 2× điện trở đầu cuối 120 Ω, cáp xoắn đôi 1–2 m, Logic Analyzer hỗ trợ giải mã CAN.',
      wiring: 'F103 PA11/PA12 ↔ SN65HVD230 #1 ↔ Cáp xoắn (120 Ω hai đầu) ↔ SN65HVD230 #2 ↔ F407 PD0/PD1 (CAN1).',
      config: 'F103 APB1=36 MHz: Prescaler=4, BS1=15, BS2=2, SJW=1 → 36M/(4×18)=500 kbps (Sample point = 88.9%). F407 APB1=42 MHz: Prescaler=6, BS1=11, BS2=2, SJW=1 → 42M/(6×14)=500 kbps (Sample point = 85.7%). Bật ABOM (Auto Bus-Off Management).',
      code: `// Cấu trúc khung dữ liệu an toàn 8 byte (ID 0x101 - Safety Telemetry)
// Byte 0..1: Distance_mm (VL53L0X) | Byte 2..3: Pitch_cdeg (MPU6050)
// Byte 4: Motor_RPM_scaled | Byte 5: SafetyFlags | Byte 6: RollingCounter (0..15) | Byte 7: CRC8_SAE_J1850
uint8_t crc8_j1850(const uint8_t *data, uint8_t len) {
    uint8_t crc = 0xFFU;
    for (uint8_t i = 0; i < len; i++) {
        crc ^= data[i];
        for (uint8_t b = 0; b < 8; b++) {
            crc = (crc & 0x80U) ? (uint8_t)((crc << 1) ^ 0x1DU) : (uint8_t)(crc << 1);
        }
    }
    return crc ^ 0xFFU;
}`,
      explanation: 'Điểm lấy mẫu (Sample Point) ~85–88% theo khuyến nghị CiA 301 giúp bù trễ lan truyền dây dẫn; Rolling Counter + CRC-8 giúp phát hiện gói bị treo lặp lại (frozen node) hoặc hỏng bit trong bộ đệm.',
      steps: [
        'Đo điện trở giữa CANH và CANL khi tắt nguồn — xác nhận đúng ~60 Ω.',
        'Nạp firmware cho 2 bo, bắt sóng bằng Logic Analyzer giải mã ID `0x101` và `0x201`.',
        'Thử nghiệm sự cố: Rút dây CANH trong 3 giây rồi cắm lại — kiểm tra hệ thống kích hoạt Fail-Safe và tự phục hồi.'
      ],
      expectedResult: 'Truyền nhận 100 Hz (10 ms/frame), 0% lỗi khung ở điều kiện thường; kích hoạt cảnh báo mất kết nối sau 100 ms rút dây.',
      measurement: 'Kiểm tra dạng sóng vi sai `CANH - CANL` trên Oscilloscope (Dominant ≈ 2.0 V, Recessive ≈ 0 V) và giải mã CRC trên Logic Analyzer.',
      commonFaults: 'Lệch tần số APB1 khiến sai baudrate; quên cấu hình bộ lọc `CAN_FilterConfig` (mặc định STM32 chặn TẤT CẢ gói đến nếu không kích hoạt ít nhất 1 filter bank!).',
      acceptance: [
        'Đo bus = 60 Ω ± 2 Ω khi tắt nguồn.',
        'Truyền ổn định > 10,000 frame liên tiếp không rớt gói.',
        'Tự phát hiện mất nút (Node Timeout) và tự phục hồi sau khi cắm lại dây.'
      ],
      ref: 'ISO 11898-1/2 · ST RM0008/RM0090 bxCAN · TI SLOA101B'
    },
    {
      id: 'lab-emb-05',
      academy: 'embedded',
      level: 'Advanced',
      title: 'Lab E5: Kiến trúc FreeRTOS 4 Task + Mutex SPI + Independent Watchdog (IWDG)',
      requirements: 'Chạy 4 task đồng thời (`SafetyTask` ưu tiên 4, `SensorTask` ưu tiên 3, `DisplayTask` ưu tiên 2, `BleLogTask` ưu tiên 1), bảo vệ bus SPI bằng Mutex, giám sát Stack High-Water Mark và kích Watchdog chỉ khi TẤT CẢ task sống.',
      hardware: 'STM32F407VG, màn hình TFT SPI ILI9341/ST7789, cảm biến I2C MPU6050, ST-Link SWO Trace.',
      wiring: 'SPI1 → TFT Display; I2C1 → MPU6050; UART2 → Debug/BLE; SWO (PB3) → In thông số Stack & CPU load.',
      config: 'FreeRTOS `heap_4.c`, `configUSE_MUTEXES = 1`, `configCHECK_FOR_STACK_OVERFLOW = 2`, Tick = 1000 Hz. IWDG Timeout = 500 ms.',
      code: `// Heartbeat Bitmask: chỉ feed IWDG khi cả 3 task trọng yếu đều báo sống
EventBits_t bits = xEventGroupWaitBits(
    xHealthGroup, BIT_SAFETY | BIT_SENSOR | BIT_DISPLAY,
    pdTRUE, pdTRUE, pdMS_TO_TICKS(350)
);
if ((bits & (BIT_SAFETY | BIT_SENSOR | BIT_DISPLAY)) == (BIT_SAFETY | BIT_SENSOR | BIT_DISPLAY)) {
    IWDG->KR = 0xAAAAU; // Reload Watchdog
}`,
      explanation: 'Nếu chỉ feed Watchdog trong 1 timer ngắt hoặc 1 task riêng mà không kiểm tra các task khác, khi `SafetyTask` bị deadlock thì Watchdog vẫn bị reset và không bao giờ cứu được hệ thống!',
      steps: [
        'Khởi chạy 4 task, in `uxTaskGetStackHighWaterMark()` của từng task sau 2 phút chạy.',
        'Cố tình tạo vòng lặp treo `while(1);` trong `SensorTask` khi nhấn nút thử nghiệm.',
        'Xác nhận IWDG tự động reset toàn hệ thống trong ≤ 500 ms và ghi lại cờ nguyên nhân `RCC->CSR.IWDGRSTF`.'
      ],
      expectedResult: 'Không task nào tràn stack (dư tối thiểu ≥ 25% stack); phát hiện deadlock và reset an toàn trong < 500 ms.',
      measurement: 'Kiểm tra log SWO/UART hiển thị cờ reset `IWDGRSTF = 1` ngay sau lần khởi động lại.',
      commonFaults: 'Cấp stack quá nhỏ cho `DisplayTask` dùng `snprintf` với số thực `%f` gây tràn stack; dùng `vTaskDelay` thay vì `vTaskDelayUntil` làm chu kỳ điều khiển bị trôi dần.',
      acceptance: [
        'Tất cả 4 task chạy ổn định 30 phút không rò rỉ bộ nhớ (`xPortGetFreeHeapSize()` không đổi).',
        'Thử nghiệm tiêm lỗi treo 1 task → Watchdog reset thành công 100%.'
      ],
      ref: 'FreeRTOS Official Mastering Guide · ST RM0090 IWDG'
    },
    {
      id: 'lab-emb-06',
      academy: 'embedded',
      level: 'Advanced',
      title: 'Lab E6: Custom Bootloader + Kiểm tra CRC32 Ảnh Firmware & Giải mã HardFault',
      requirements: 'Chia Flash STM32 thành 2 vùng: Bootloader (`0x0800_0000`, 32 KB) và Application (`0x0800_8000`). Bootloader kiểm tra CRC32 của Application trước khi dịch `SCB->VTOR` và nhảy sang chạy.',
      hardware: 'STM32F407VG + ST-Link V2 + USB-UART adapter.',
      wiring: 'Kết nối ST-Link SWD và UART1 (PA9/PA10) 115200 bps để xem log Bootloader.',
      config: 'Linker Script Application sửa `FLASH (rx) : ORIGIN = 0x08008000`. Đầu `SystemInit()` đặt `SCB->VTOR = 0x08008000U`.',
      code: `void jump_to_app(uint32_t app_addr) {
    uint32_t app_sp = *(volatile uint32_t *)app_addr;
    uint32_t app_reset = *(volatile uint32_t *)(app_addr + 4U);
    if ((app_sp & 0x2FFE0000U) != 0x20000000U) return; // Kiểm tra SP nằm hợp lệ trong SRAM!
    __disable_irq();
    SysTick->CTRL = 0;
    for (uint8_t i = 0; i < 8; i++) { NVIC->ICER[i] = 0xFFFFFFFFU; NVIC->ICPR[i] = 0xFFFFFFFFU; }
    SCB->VTOR = app_addr;
    __set_MSP(app_sp);
    __DSB(); __ISB();
    ((void (*)(void))app_reset)();
}`,
      explanation: 'Nếu không tắt toàn bộ ngắt và SysTick trước khi nhảy, 1 ngắt SysTick xảy ra giữa quá trình chuyển giao sẽ nhảy vào Vector Table cũ gây HardFault ngay lập tức.',
      steps: [
        'Biên dịch Bootloader và Application với 2 file `.ld` tương ứng.',
        'Cố tình sửa 1 byte trong ảnh Application → xác nhận Bootloader từ chối nhảy và báo lỗi CRC.',
        'Nạp bản Application đúng CRC → xác nhận chuyển mượt sang Application và ngắt SysTick/UART chạy bình thường.'
      ],
      expectedResult: 'Bootloader kiểm chứng CRC32 < 20 ms, ngăn chạy ảnh hỏng 100%, nhảy sang App sạch lỗi.',
      measurement: 'Đọc thanh ghi `SCB->VTOR` trong Debugger khi đang dừng tại `main()` của Application — phải đúng `0x08008000`.',
      commonFaults: 'Quên xóa pending IRQ (`NVIC->ICPR`); quên dịch `SCB->VTOR` khiến ngắt trong App vẫn gọi hàm của Bootloader.',
      acceptance: [
        'Chặn thành công ảnh firmware sai 1 bit CRC.',
        'Application chạy đầy đủ ngắt sau khi nhảy từ Bootloader.'
      ],
      ref: 'ST AN2606 · ARM Cortex-M4 Vector Table Relocation'
    },

    // ── ELECTRONICS & PCB PRACTICAL LABS (6) ────────────────────────────────
    {
      id: 'lab-pcb-01',
      academy: 'pcb',
      level: 'Beginner',
      title: 'Lab P1: Thiết kế Bo Mạch Nguồn Buck 12V → 5V / 3A (2 Lớp vs 4 Lớp) & Đo Ripple Thực tế',
      requirements: 'Thiết kế Schematic & PCB mạch hạ áp Buck 12V→5V/3A (ví dụ TI TPS54302 hoặc MP1584) có bảo vệ ngược cực P-MOSFET ở ngõ vào, tính toán `L`, `C_in`, `C_out` và bố trí Hot Loop tối thiểu.',
      hardware: 'IC Buck TPS54302 (28V/3A, 400 kHz), cuộn cảm 15 µH / I_sat ≥ 5 A, tụ MLCC X7R 22 µF/25V (0805/1206), P-MOSFET ngược cực + Zener 12V bảo vệ Gate, tải giả điện tử (Electronic Load) 0–3 A.',
      wiring: 'J1 (DC 12V) → Cầu chì PTC + P-MOSFET chống ngược cực → C_in sát chân VIN/GND → IC Buck → Cuộn cảm L1 → C_out → J2 (5V Out) + Test Points `TP_SW`, `TP_5V`, `TP_GND`.',
      config: 'Stackup chuẩn 2 lớp (1.6 mm, 1 oz) hoặc 4 lớp (JLC04161H-3313). Quy tắc mạch lực: Polygon đổ đồng dày cho VIN, SW, VOUT, PGND; nhiều via 0.3 mm kết nối mặt GND.',
      code: `// Kiểm tra nhanh thông số thiết kế TPS54302 (V_ref = 0.596 V):
// V_out = V_ref × (1 + R_top / R_bot)
// Chọn R_bot = 13.3 kΩ (1%) -> R_top = 13.3k × (5.0/0.596 - 1) = 98.28 kΩ -> chọn 100 kΩ (1%)
// => V_out thực tế = 0.596 × (1 + 100 / 13.3) = 5.077 V (sai số +1.5%, rất tốt để bù sụt áp dây cáp!).`,
      explanation: 'Dòng trong vòng đầu vào (`C_in → High-side FET → Low-side FET → C_in`) là dòng xung vuông có `di/dt` cực lớn — thu nhỏ diện tích vòng này là yếu tố số 1 quyết định hiệu năng EMC.',
      steps: [
        'Vẽ Schematic, chạy ERC 0 lỗi, kiểm tra footprint từng tụ/cuộn cảm đúng kích thước vật lý.',
        'Đặt `C_in` cách chân VIN/GND < 2 mm, kéo dây FB vòng ra mặt dưới hoặc xa cuộn cảm.',
        'Chạy DRC, xuất Gerber + BOM + CPL, hàn mạch và thử tải từng nấc 0.5A → 1A → 2A → 3A.'
      ],
      expectedResult: 'Hiệu suất ≥ 90% ở tải 2A, Ripple ngõ ra < 40 mVpp (đo bằng ground spring), nhiệt độ IC < 75 °C ở 3A liên tục.',
      measurement: 'Đo ripple AC-coupled băng thông 20 MHz bằng lò xo mass ngắn; đo overshoot node `SW` ở băng thông full (> 100 MHz).',
      commonFaults: 'Kéo đường `FB` đi ngay dưới bụng cuộn cảm làm nguồn dao động; dùng tụ Y5V giá rẻ mất 80% dung lượng ở DC bias.',
      acceptance: [
        'Chống ngược cực hoạt động an toàn (cấp ngược -12V không cháy mạch).',
        'Ripple ngõ ra < 50 mVpp tại tải 3A; SW overshoot < 22 V.',
        'Chạy đầy tải 3A trong 15 phút nhiệt độ bo < 80 °C.'
      ],
      ref: 'TI TPS54302 Datasheet (SLVSDI2) · TI SLVA477B'
    },
    {
      id: 'lab-pcb-02',
      academy: 'pcb',
      level: 'Intermediate',
      title: 'Lab P2: Bo Mạch STM32F407 Core 4 Lớp (Stackup JLC04161H-3313, Thạch anh 8 MHz & Tụ Decoupling)',
      requirements: 'Thiết kế bo lõi STM32F407VET6 4 lớp gồm nguồn 3.3V, lọc `VDDA/VREF+` qua hạt Ferrite, mạch thạch anh 8 MHz theo đúng ST AN2867, nút Reset/BOOT0, cổng SWD và USB FS có ESD USBLC6-2SC6.',
      hardware: 'STM32F407VET6 (LQFP-100), thạch anh 8 MHz (`C_L = 18 pF`, `ESR ≤ 60 Ω`), tụ C0G/NP0 27 pF, 10× tụ 100 nF 0402 + 1× 4.7 µF, Ferrite Bead 600 Ω@100 MHz, USBLC6-2SC6.',
      wiring: 'L1: Linh kiện + Signal + USB 90 Ω Diff Pair | L2: Solid GND Plane | L3: 3.3V Power Plane + Low-speed | L4: Signal + GND Pour.',
      config: 'Tính tụ tải thạch anh (ST AN2867): giả sử `C_stray = 5 pF` → `C_1 = C_2 = 2 × (C_L - C_stray) = 2 × (18 - 5) = 26 pF` → chọn chuẩn `27 pF` loại C0G/NP0 (±5%, trôi nhiệt cực thấp).',
      code: `// Kiểm tra hệ số an toàn dao động (Gain Margin - ST AN2867):
// g_m_crit = 4 × ESR × (2π × f)^2 × (C_0 + C_L)^2
// Với f = 8 MHz, ESR = 60 Ω, C_0 = 5 pF, C_L = 18 pF -> g_m_crit ≈ 0.32 mA/V
// STM32F4 HSE g_m ≈ 25 mA/V => Gain Margin = 25 / 0.32 = 78× (>> 5× yêu cầu chuẩn!).`,
      explanation: 'Mỗi cặp chân `VDD/VSS` đều có 1 tụ 100 nF đặt sát ngay mặt trên với via ngắn xuống `L2 GND` để giảm độ tự cảm vòng decoupling, cung cấp dòng xung chuyển mạch nhanh cho lõi 168 MHz.',
      steps: [
        'Bố trí tất cả tụ 100 nF quanh chu vi LQFP-100 trước khi đi bất kỳ đường tín hiệu nào.',
        'Đặt thạch anh sát chân PH0/PH1 (< 5 mm), bao vòng Guard Ring nối GND, không kéo bất kỳ dây xung nào bên dưới thạch anh.',
        'Kéo cặp `USB_D+/D-` trở kháng vi sai 90 Ω (trace width/gap tính đúng theo stackup 3313), đặt USBLC6-2SC6 ngay sát cổng USB-C.'
      ],
      expectedResult: 'Nhận ST-Link ngay lần cắm đầu tiên; HSE 8 MHz khởi động ổn định lên 168 MHz PLL; USB CDC nhận trên Windows/Linux không lỗi gói.',
      measurement: 'Đo dòng tiêu thụ không tải 3.3V (~45–60 mA ở 168 MHz); kiểm tra xung MCO (PA8) xuất 168/4 = 42 MHz ổn định trên Oscilloscope.',
      commonFaults: 'Quên nối tụ 2.2 µF ở chân `VCAP_1` và `VCAP_2` (cực kỳ hay quên trên STM32F407 — không có tụ VCAP lõi 1.2V bên trong sẽ không bao giờ khởi động!); quên nối `VDDA` lên 3.3V.',
      acceptance: [
        'Đủ 2 tụ `VCAP_1/VCAP_2` (2.2 µF low-ESR) sát chân MCU.',
        'ERC & DRC = 0 lỗi; khoảng cách cặp USB khớp độ dài < 0.25 mm.',
        'Bring-up thành công: HSE + PLL 168 MHz + USB Enumeration PASS.'
      ],
      ref: 'ST AN4488 (Getting Started with STM32F4 Hardware) · ST AN2867'
    },
    {
      id: 'lab-pcb-03',
      academy: 'pcb',
      level: 'Intermediate',
      title: 'Lab P3: Mạch Điều hòa Tín hiệu Analog Op-Amp (Đo Dòng Shunt & Lọc Anti-Aliasing)',
      requirements: 'Thiết kế mạch đo dòng động cơ 0–10 A dùng điện trở shunt `10 mΩ / 2 W` (4-terminal Kelvin Sensing) khuếch đại bằng Op-Amp Rail-to-Rail / Current-Sense Amp (`G = 30 V/V`) đưa vào ADC 3.3V.',
      hardware: 'Điện trở shunt `10 mΩ ±1%` (vỏ 2512, 2W), INA180A2 (Gain 50) hoặc Op-Amp OPA333 (Zero-Drift, Vos < 10 µV), điện trở 0.1% cho cầu khuếch đại vi sai, bộ lọc RC 10 kHz.',
      wiring: 'Dùng kỹ thuật **Kelvin Sense**: 2 đường mảnh kéo riêng từ mặt TRONG của 2 pad điện trở shunt (không lấy chung trên đường mạch lực 10A!) đi song song sát nhau vào chân IN+/IN- của IC khuếch đại.',
      config: 'Tại I = 10 A: `V_shunt = 10 A × 0.01 Ω = 100 mV`. Với Gain = 30 V/V → `V_out = 3.00 V` (nằm đẹp trong dải ADC 3.3V, còn 10% khoảng dự phòng chống bão hòa).',
      code: `// Kiểm tra sai số nhiệt & công suất điện trở Shunt:
// P_shunt = I^2 × R = 10^2 × 0.01 = 1.00 W (chọn loại 2 W hoặc 3 W để derating ≤ 50%!)
// Nếu KHÔNG dùng Kelvin Sensing: chỉ cần 3 mΩ đồng mạch lực xen vào đường đo sẽ gây sai số +30% tức thì!`,
      explanation: 'Mạch lực 10 A tạo ra sụt áp vài mV ngay trên bản thân vết đồng PCB. Kéo đường đo Kelvin trực tiếp từ lõi pad linh kiện loại bỏ hoàn toàn sai số điện trở vết đồng và mối hàn.',
      steps: [
        'Tạo hoặc chọn footprint có điểm trích Kelvin riêng cho điện trở shunt.',
        'Đi cặp dây vi sai IN+/IN- song song, ngắn nhất có thể tới Op-Amp, đặt tụ lọc vi sai 10 nF ngay đầu vào.',
        'Thử bơm dòng 1A, 3A, 5A, 8A, 10A và vẽ đường tuyến tính `V_out` vs `I_thực`.'
      ],
      expectedResult: 'Độ tuyến tính R² > 0.999, sai số đo dòng < ±2% trên dải 1–10 A.',
      measurement: 'So sánh điện áp đầu ra với ampe kế chuẩn mắc nối tiếp.',
      commonFaults: 'Quên dùng Kelvin Sense; dùng Op-Amp thường LM358 (Vos tới 3–7 mV → nhân Gain 30 gây sai lệch tới 210 mV tương đương 0.7 A ngay khi dòng = 0!).',
      acceptance: [
        'Sai số tại dòng 0 A (zero-offset) < 15 mV.',
        'Sai số toàn thang tại 10 A < 2%.'
      ],
      ref: 'Analog Devices MT-068 · TI Current Sensing Reference Design'
    },
    {
      id: 'lab-pcb-04',
      academy: 'pcb',
      level: 'Upper Intermediate',
      title: 'Lab P4: Bo Giao tiếp CAN Bus Công nghiệp (ESD IEC 61000-4-2 + Common-Mode Choke + Split Termination)',
      requirements: 'Thiết kế khối giao tiếp CAN chịu nhiễu mạnh trong môi trường động cơ/xe điện: có tụ tách nhiễu (Split Termination 60 Ω + 60 Ω + 4.7 nF), cuộn chặn chế độ chung (CM Choke) và TVS chuyên dụng `PESD1CAN`.',
      hardware: 'SN65HVD230 / TJA1051T/3, Common-Mode Choke 51 µH (Wurth/TDK ACT45B), Diode TVS `PESD1CAN`, 2× 60.4 Ω 1% + 1× 4.7 nF/50V X7R.',
      wiring: 'Connector → `PESD1CAN` (đầu tiên!) → CM Choke → Split Termination (60.4 Ω — 4.7 nF xuống GND — 60.4 Ω) → Chân CANH/CANL của Transceiver.',
      config: 'Cặp dây `CANH/CANL` đi song song vi sai 120 Ω, giữ khoảng cách đều, tránh xa mạch Buck & dây pha động cơ.',
      code: `// Lợi ích của Split Termination (60.4 Ω + 60.4 Ω + 4.7 nF xuống GND):
// 1) Tổng trở vi sai vẫn đúng 120.8 Ω khớp chuẩn ISO 11898-2.
// 2) Nhiễu đồng pha (Common-Mode Noise) tần số cao được tụ 4.7 nF xả thẳng xuống GND với f_c ≈ 1/(2π × 30.2 × 4.7nF) ≈ 1.1 MHz!`,
      explanation: 'Thứ tự đặt linh kiện từ đầu nối đi vào BẮT BUỘC là `Connector → TVS → CM Choke → IC`. Nếu đặt TVS phía sau CM Choke, xung ESD 15 kV có thể phóng điện qua cuộn choke hoặc làm hỏng cuộn dây trước khi bị kẹp.',
      steps: [
        'Bố trí đường thẳng từ Connector qua TVS, CM Choke vào Transceiver để không có nhánh rẽ (stub) dài.',
        'Đặt jump 2 chân cho phép bật/tắt khối điện trở đầu cuối 120 Ω (vì chỉ 2 nút đầu cuối của bus mới được bật termination!).',
        'Kiểm tra dạng sóng mắt (Eye Diagram / Differential Ringing) khi động cơ chạy song song ở 10 A.'
      ],
      expectedResult: 'Không mất khung CAN ngay cả khi động cơ đóng cắt PWM 20 kHz / 10 A ngay cạnh.',
      measurement: 'Đo độ đối xứng `CANH + CANL` (phải gần như hằng số ~4.6–5.0 V hoặc ~3.3 V tùy IC) — độ gợn đồng pha thấp chứng tỏ EMC rất tốt.',
      commonFaults: 'Bật điện trở 120 Ω ở cả 3–4 nút giữa bus làm tổng trở tụt xuống 30–40 Ω khiến transceiver quá tải không lái nổi mức Dominant.',
      acceptance: [
        'Đúng thứ tự Connector → TVS → CM Choke → Transceiver.',
        'Có jumper bật/tắt Termination rõ ràng trên silkscreen.',
        'Chạy 100% không lỗi khi tải động cơ bật/tắt đột ngột.'
      ],
      ref: 'TI SLLA270 (CAN Bus Protection) · NXP PESD1CAN Datasheet'
    },
    {
      id: 'lab-pcb-05',
      academy: 'pcb',
      level: 'Upper Intermediate',
      title: 'Lab P5: Bo Công suất H-Bridge 24V / 15A — Tính Độ rộng Đường mạch IPC-2152 & Thiết kế Tản nhiệt',
      requirements: 'Thiết kế tầng công suất điều khiển động cơ 24V/15A gồm 4 MOSFET + Gate Driver có Bootstrap, tính bề rộng đường đồng chịu dòng 15 A (ΔT ≤ 20 °C) và mảng Thermal Via tản nhiệt 2 mặt.',
      hardware: 'Gate Driver DRV8701 / IR2104, 4× MOSFET 40V/60A `R_DS(on) ≤ 6 mΩ` (PDFN5x6), tụ Bulk Electrolytic 470 µF/35V Low-ESR + tụ MLCC 10 µF/50V sát cầu H, điện trở Gate 10 Ω.',
      wiring: 'Tách riêng Power Loop (24V → High-Side → Motor → Low-Side → Shunt → PGND) và Gate Drive Loop (Driver HO/LO → R_gate → Gate → Source).',
      config: 'Đồng 2 oz (70 µm): dòng 15 A với ΔT = 20 °C cần độ rộng mạch tối thiểu ~4.5 mm (nên đổ Polygon rộng 6–8 mm trên cả lớp Top & Bottom nối bằng lưới via 0.4 mm).',
      code: `// Kiểm tra tổn hao trên 2 MOSFET dẫn đồng thời (15 A, R_DS(on)_hot = 8 mΩ):
// P_cond_total = 2 × (15^2 × 0.008) = 2 × 1.8 W = 3.6 W (chưa kể tổn hao chuyển mạch ~0.8 W ở 20 kHz)
// -> Tổng P ≈ 4.4 W trên 4 MOSFET (~1.1 W/con) -> Cần vùng đồng tản nhiệt ≥ 4 cm² + mảng thermal via 0.3 mm (lưới 1 mm) xuống Bottom Plane.`,
      explanation: 'Điện trở Gate (`R_g ≈ 4.7–15 Ω`) vừa dập dao động tự kích (ringing) do độ tự cảm chân Gate, vừa điều chỉnh tốc độ chuyển mạch `dv/dt` để cân bằng giữa tổn hao chuyển mạch và phát xạ EMI.',
      steps: [
        'Bố trí 4 MOSFET đối xứng gọn gàng sát tụ Bulk 470 µF + MLCC 10 µF để khép kín vòng dòng chuyển mạch.',
        'Đi cặp dây Gate & Source Return (Kelvin Source) song song sát nhau từ Driver tới từng MOSFET.',
        'Đặt vùng mở Solder Mask (tùy chọn gắn thanh đồng/tản nhiệt nhôm) ở mặt Bottom dưới mảng thermal via.'
      ],
      expectedResult: 'Không xảy ra bắn xuyên (Shoot-through), sườn Gate sạch không ringing quá 20%, nhiệt độ MOSFET < 85 °C ở 15 A liên tục.',
      measurement: 'Đo đồng thời `V_GS_High` và `V_GS_Low` bằng đầu dò vi sai (Differential Probe) để xác nhận có khoảng chết Dead-Time ≥ 300 ns.',
      commonFaults: 'Quên dead-time gây ngắn mạch trực tiếp 24V xuống GND (cháy nổ MOSFET trong vài µs); đặt Driver quá xa MOSFET làm vòng Gate dài gây tự kích.',
      acceptance: [
        'Đo xác nhận Dead-Time ≥ 300 ns giữa nhánh trên và nhánh dưới.',
        'Nhiệt độ ổn định < 85 °C sau 10 phút tải 15 A.'
      ],
      ref: 'IPC-2152 (Current Carrying Capacity) · TI DRV8701 Datasheet'
    },
    {
      id: 'lab-pcb-06',
      academy: 'pcb',
      level: 'Advanced',
      title: 'Lab P6: Quy trình Kiểm tra DFM/DFA/DFT, Xuất Gerber RS-274X & Bring-Up An toàn Bo 4 Lớp',
      requirements: 'Thực hành toàn bộ quy trình kiểm soát chất lượng trước sản xuất (Pre-Fab Sign-off) và quy trình đóng điện lần đầu (Safe Hardware Bring-Up) cho bo 4 lớp hoàn chỉnh.',
      hardware: 'File dự án KiCad 8 / Altium, phần mềm xem Gerber độc lập (GerbView / tracespace), đồng hồ vạn năng, nguồn DC có Current Limit, kính lúp/camera soi chân IC.',
      wiring: 'Tách jumper nguồn 5V/3.3V trước khi cấp điện vào khối MCU để kiểm tra riêng từng đường nguồn trước!',
      config: 'Kiểm tra theo 26 điểm Gerber Checklist + quy tắc nhà máy (Trace/Space ≥ 4/4 mil, Drill ≥ 0.25 mm, Annular Ring ≥ 0.125 mm, Silkscreen không đè pad, đủ 3 Fiducial bất đối xứng).',
      code: `// Trình tự Bring-Up 6 bước an toàn (KHÔNG BAO GIỜ cắm thẳng nguồn 12V/5A ngay lập tức!):
// B1. Soi mắt/kính hiển vi: chiều chân Pin 1 IC, cực tính Diode/Tụ hóa, cầu thiếc chân LQFP.
// B2. Đo thông mạch (tắt nguồn): VIN-GND, 5V-GND, 3.3V-GND (phải > vài trăm Ω, không chập 0 Ω!).
// B3. Đặt máy cấp nguồn Current Limit = 100 mA -> Cấp điện kiểm tra tầng Buck 5V & LDO/Buck 3.3V.
// B4. Kiểm tra áp 3.3V ổn định (±2%), ripple < 40 mVpp rồi mới nối jumper cấp cho STM32.
// B5. Cắm ST-Link đọc Device ID -> Nạp Blinky + Test HSE 8 MHz -> Test UART/I2C/CAN từng khối.
// B6. Chạy tải thực tế + đo nhiệt độ toàn bo bằng camera nhiệt.`,
      explanation: 'Một lỗi ngược cực tụ hoặc 1 hạt thiếc nhỏ ở chân LQFP nếu cắm thẳng nguồn công suất lớn sẽ làm cháy đứt vết đồng và nổ IC không kịp trở tay. Giới hạn dòng 100 mA giúp phát hiện chập an toàn mà không hỏng linh kiện nào.',
      steps: [
        'Mở file Gerber đã xuất bằng trình xem độc lập (KHÔNG chỉ tin vào màn hình CAD!) để kiểm tra từng lớp Cu, Mask, Paste, Silk, Drill.',
        'Đặt bảng kiểm tra Test Points (`TP_VIN`, `TP_5V`, `TP_3V3`, `TP_GND`, `SWD`, `CAN`) rõ ràng trên mặt Top.',
        'Thực hiện trọn vẹn 6 bước Bring-Up và ghi lại bảng đo thực tế (Lý thuyết vs Đo thực tế).'
      ],
      expectedResult: 'Phát hiện 100% lỗi trước khi đặt mạch; đóng điện lần đầu an toàn không cháy linh kiện.',
      measurement: 'Lập bảng biên bản Bring-Up ghi rõ: Điện áp từng rail, dòng không tải, Ripple mVpp, nhiệt độ tối đa.',
      commonFaults: 'Xuất thiếu file khoan lỗ (Excellon Drill) hoặc lệch hệ tọa độ Drill với Gerber; quên kiểm tra chiều xoay linh kiện trong file Pick-and-Place (CPL) trước khi đặt SMT.',
      acceptance: [
        'Đạt 26/26 điểm Checklist Gerber & DFM.',
        'Hoàn thành biên bản Bring-Up đủ số liệu đo thực tế.'
      ],
      ref: 'IPC-A-610 · Ucamco Gerber Spec · Hardware Bring-Up SOP'
    }
  ];

  // ── 4-LEVEL REAL ENGINEERING PROJECTS + INTEGRATED CAPSTONE ──────────────
  const ENGINEERING_PROJECTS = [
    {
      id: 'proj-l1',
      level: 'LEVEL 1 — FOUNDATION',
      badge: 'Cấp 1 · Nền tảng',
      title: 'Bộ Đo & Cảnh báo Môi trường Thông minh (STM32F103 + Cảm biến I2C + Màn OLED + PCB 2 Lớp)',
      problem: 'Cần một thiết bị để bàn tự đo nhiệt độ/độ ẩm/ánh sáng, hiển thị thời gian thực và phát cảnh báo vượt ngưỡng, giúp làm chủ trọn chuỗi C cơ bản → I2C/ADC → Schematic → PCB 2 lớp.',
      specs: 'Nguồn USB-C 5V → LDO 3.3V (AMS1117/MCP1700), MCU STM32F103C8T6, cảm biến SHT30 (I2C 100 kHz), OLED SSD1306 0.96", còi Buzzer điều khiển qua BJT/MOSFET, sai số đo ±0.3 °C.',
      architecture: '1 MCU trung tâm đọc SHT30 mỗi 1 giây theo State Machine đơn giản (INIT → MEASURE → DISPLAY → ALARM), lưu ngưỡng cài đặt vào trang Flash cuối.',
      components: 'STM32F103C8T6, SHT30-DIS, MCP1700-3302E (quiescent 1.6 µA), N-MOSFET 2N7002 kéo Buzzer + Flyback diode 1N4148, 2× điện trở pull-up I2C 4.7 kΩ.',
      calculations: 'Tổng dòng tải < 60 mA → công suất tỏa nhiệt LDO `P = (5 - 3.3) × 0.06 = 0.102 W` (rất mát, không cần Buck). Pull-up I2C 4.7 kΩ cho 100 kHz với C_bus < 100 pF.',
      firmware: 'Driver I2C có timeout chống treo bus + hàm kiểm tra CRC-8 của SHT30 + nút nhấn EXTI đổi đơn vị °C/°F.',
      pcb: 'Bo 2 lớp `60 × 45 mm`: cách ly nhiệt SHT30 ra góc bo có khe cắt nhiệt (thermal relief slot) cách xa LDO và màn hình để không bị sai số nhiệt tự nung!',
      bringup: 'Đo 3.3V → Kiểm tra I2C Scanner thấy đúng địa chỉ `0x44` (SHT30) & `0x3C` (OLED) → Test còi cảnh báo.',
      deliverables: ['Schematic PDF + ERC 0 lỗi', 'PCB 2 lớp có khe cách ly nhiệt cho cảm biến', 'Code C modular đọc SHT30 có CRC-8', 'Biên bản so sánh nhiệt độ với nhiệt kế chuẩn']
    },
    {
      id: 'proj-l2',
      level: 'LEVEL 2 — INTERMEDIATE',
      badge: 'Cấp 2 · Trung cấp',
      title: 'Bộ Điều khiển Động cơ DC Khép vòng PID + Giao tiếp UART Telemetry & Bo Nguồn Buck 24V→5V',
      problem: 'Xây dựng bộ điều khiển tốc độ/vị trí chính xác cho băng tải hoặc cánh tay robot nhỏ, kết hợp nhiều ngoại vi thời gian thực (PWM, Encoder, ADC+DMA, UART DMA) và mạch lực 24V.',
      specs: 'Nguồn 12–24V DC, dòng động cơ liên tục 5A (đỉnh 10A), PWM 20 kHz, chu kỳ PID 1 kHz, đọc dòng shunt thời gian thực cắt bảo vệ quá dòng trong < 2 ms.',
      architecture: 'Tách 2 vùng phần cứng (Logic 3.3V & Power 24V). Firmware dùng Timer Hardware Encoder + ADC DMA Current Sense + UART DMA Stream đồ thị thời gian thực.',
      components: 'STM32F401/F407, Buck TPS54302 (24V→5V), LDO 3.3V, Driver DRV8874 tích hợp cảm biến dòng IPROPI, TVS đầu vào SMBJ26A.',
      calculations: 'Tính ARR PWM 20 kHz, tính cuộn cảm Buck 15 µH / 4A, tính bề rộng đồng 2 oz cho dòng 10A (≥ 3.5 mm) và lọc RC chống nhiễu chân IPROPI.',
      firmware: 'PID có Anti-windup + Derivative-on-Measurement (tránh giật khi đổi Setpoint) + giao thức khung nhị phân `SOF | CMD | LEN | PAYLOAD | CRC16`.',
      pcb: 'Bo 4 lớp (`L2 Solid GND`): phân vùng Power bên trái, MCU bên phải; đi Kelvin Sense cho đường đo dòng; cổng nạp SWD & UART tách biệt.',
      bringup: 'Thử tải giả 5A trên nguồn Buck → kiểm tra dạng sóng PWM 20 kHz → chỉnh hệ số PID theo phương pháp Ziegler-Nichols/Step Response.',
      deliverables: ['Bảng tính Buck + IPC-2152', 'PCB 4 lớp Gerber + BOM', 'Firmware PID 1 kHz + giao thức UART CRC16', 'Biểu đồ đáp ứng tốc độ có tải & không tải']
    },
    {
      id: 'proj-l3',
      level: 'LEVEL 3 — ADVANCED',
      badge: 'Cấp 3 · Nâng cao',
      title: 'Cổng Thu thập Dữ liệu Công nghiệp Đa Giao thức (CAN + RS485 + BLE + FreeRTOS + Bootloader OTA)',
      problem: 'Trong nhà máy và xe điện, cần 1 node trung tâm gom dữ liệu từ mạng CAN/RS485, lưu đệm khi mất kết nối, đẩy không dây qua BLE và hỗ trợ cập nhật firmware an toàn từ xa.',
      specs: 'Nguồn 9–36V công nghiệp, CAN 500 kbps (cách ly hoặc bảo vệ ESD ±15 kV), RS485 Modbus RTU, BLE 5.0 GATT, Flash ngoài SPI 16 MB lưu Blackbox Log, FreeRTOS + Bootloader Dual-Slot.',
      architecture: 'Firmware 4 tầng (BSP/LL → Drivers → Services/FreeRTOS Queues → App FSM) + Bootloader riêng có kiểm tra chữ ký/CRC32 và tự động Rollback nếu App mới treo Watchdog.',
      components: 'STM32F407 + Module BLE nRF52832/ESP32-C3 (qua UART/SPI), Transceiver CAN SN65HVD230 + PESD1CAN, RS485 MAX3485 + TVS, SPI NOR Flash W25Q128.',
      calculations: 'Tính ngân sách băng thông CAN (Bus Load < 50% ở 500 kbps), tính kích thước từng Stack FreeRTOS, tính dòng tối đa khi phát sóng BLE (đỉnh 150–250 mA cần tụ Bulk sát module RF).',
      firmware: 'FreeRTOS 5 task (CAN Rx, Modbus Master, BLE Bridge, Flash Logger, Health/IWDG) giao tiếp 100% qua Queue/StreamBuffer không dùng biến toàn cục tự do.',
      pcb: 'Bo 4 lớp trở kháng kiểm soát: Keep-out đồng 100% dưới ăng-ten PCB của module BLE, hàng rào Via Fence quanh khối RF, Split Termination trên CAN.',
      bringup: 'Kiểm tra từng giao thức độc lập → stress test chạy đồng thời CAN 50% tải + BLE streaming 24 giờ → kiểm thử ngắt nguồn đột ngột khi đang cập nhật OTA.',
      deliverables: ['Kiến trúc FreeRTOS & Sơ đồ luồng Queue', 'Bootloader Dual-Slot có cơ chế Rollback', 'PCB 4 lớp RF + CAN EMC-ready', 'Báo cáo Stress Test 24h & Rollback Test']
    },
    {
      id: 'proj-l4-capstone',
      level: 'LEVEL 4 — PROFESSIONAL CAPSTONE',
      badge: '🏆 DỰ ÁN TỔNG HỢP CAPSTONE',
      title: 'DIGITAL DASHBOARD & EMBEDDED SAFETY SYSTEM (STM32F103C8T6 + STM32F407VET6 · CAN 500k · VL53L0X · JDY-23A BLE · SPI TFT · TB6612FNG · 2S LiPo)',
      isCapstone: true,
      problem: 'Xây dựng hệ thống Điều khiển An toàn & Bảng đồng hồ Số tích hợp Embedded + PCB + Engineering English (cấu hình phần cứng tham chiếu — cần tự kiểm chứng datasheet, đo tải thực tế trước khi gia công/vận hành): Node A (STM32F103C8T6) phụ trách thu thập cảm biến VL53L0X & MPU6050, điều khiển động cơ qua TB6612FNG và khóa an toàn cứng/mềm; Node B (STM32F407VET6) hiển thị SPI TFT thời gian thực và nhận/gửi chẩn đoán qua module JDY-23A BLE, liên kết qua CAN Bus 500 kbit/s trên nguồn pin 2S LiPo (6.0–8.4 V).',
      learningObjectives: [
        'Thiết kế và biện luận kiến trúc 2 nút phân tán (Safety Node STM32F103C8T6 vs HMI Node STM32F407VET6) liên lạc qua CAN 500 kbit/s.',
        'Tính chính xác bộ tham số CAN Bit Timing cho 2 xung nhịp khác nhau (36 MHz vs 42 MHz) để khớp tuyệt đối 500.00 kbit/s.',
        'Tính toán quỹ nguồn 2S LiPo (6.0–8.4 V), sụt áp khởi động động cơ TB6612FNG và ngưỡng bảo vệ UVLO chống hỏng cell pin.',
        'Tích hợp chuỗi VL53L0X (XSHUT), JDY-23A BLE (TLV + CRC-16), SPI+DMA TFT và cơ chế Fail-Safe ngắt động cơ trong < 20 ms.'
      ],
      prerequisiteLessons: ['e2-l6', 'e2-l8', 'e2-l9', 'e2-l10', 'e4-l2', 'e5-l6', 'pcb-l6', 'pcb-l11', 'pcb-l12'],
      relatedCalcs: ['can-bit-timing', 'buck-converter', 'stm32-timer', 'rc-filter', 'pcb-trace-width'],
      relatedDebug: ['dbg-04-can-busoff', 'dbg-02-i2c-nack', 'dbg-03-spi-mode', 'dbg-12-watchdog-reset'],
      specs: [
        'Kiến trúc 2 MCU độc lập: Node A (STM32F103C8T6, 72 MHz, PCLK1 = 36 MHz — Sensor & Motor Safety Controller) ↔ CAN 500 kbit/s (ISO 11898-2) ↔ Node B (STM32F407VET6, 168 MHz, PCLK1 = 42 MHz — Digital Dashboard SPI TFT + JDY-23A BLE).',
        'Cảm biến an toàn: VL53L0X (Time-of-Flight Laser I2C, địa chỉ mặc định 0x29, điều khiển chân XSHUT đổi địa chỉ khi dùng đa cảm biến) + MPU6050 (IMU I2C 0x68 phát hiện nghiêng/va chạm).',
        'Động cơ & An toàn: Driver TB6612FNG (VM tối đa 15 V, I_avg 1.2 A / I_peak 3.2 A mỗi kênh, PWM 20 kHz, kéo cứng chân STBY xuống GND qua trở 10 kΩ để tự ngắt khi MCU Reset/HardFault).',
        'Hiển thị & BLE: Màn hình SPI TFT (ILI9341/ST7789, SPI + DMA chờ cờ BSY trước khi nhả CS) + JDY-23A BLE (UART 3.3 V DMA + khung TLV/CRC-16, vùng Keep-Out đồng hoàn toàn dưới ăng-ten PCB).',
        'Nguồn 2S LiPo (6.0–8.4 V, danh định 7.4 V): Bảo vệ ngược cực P-MOSFET + Cầu chì PTC + Bảo vệ thấp áp UVLO cắt tải ở 6.4 V (3.2 V/cell) → nhánh VM tách riêng có tụ Bulk 470 µF cho TB6612FNG; nhánh Logic đi qua Buck 5 V (hoặc 3.3 V trực tiếp hiệu suất > 90%) + LDO 3.3 V sạch lọc Ferrite cho MCU/VL53L0X.'
      ],
      engineeringDecisions: [
        { q: '1. Tại sao dùng kiến trúc 2 Node (STM32F103 + STM32F407) thay vì 1 MCU?', a: 'Tách biệt miền An toàn thời gian thực (Safety/Motor Control trên Node A chạy Bare-Metal/LL tất định) khỏi miền Giao diện nặng (vẽ SPI TFT + xử lý BLE trên Node B chạy FreeRTOS). Nếu màn hình TFT hoặc kết nối BLE bị treo, Node A vẫn đọc VL53L0X và phanh động cơ độc lập trong < 20 ms.' },
        { q: '2. Tại sao chọn CAN Bus 500 kbit/s thay vì UART/I2C giữa 2 bo?', a: 'Động cơ DC qua TB6612FNG sinh nhiễu chuyển mạch mạnh; CAN dùng tín hiệu vi sai xoắn đôi (CANH/CANL), có phân xử ưu tiên theo ID (khung E-Stop `0x080` luôn thắng đường truyền), CRC-15 phần cứng, ACK từng khung và cơ chế cô lập nút lỗi (Bus-Off) mà UART/I2C không có.' },
        { q: '3. Tính toán CAN Bit Timing 500 kbit/s cho 2 xung nhịp khác nhau (F103 vs F407)?', a: 'STM32F103 (`PCLK1 = 36 MHz`): `36M / 500k = 72` tick/bit → `Prescaler = 4, BS1 = 15, BS2 = 2` (18 TQ, Sample Point = `16/18 = 88.9%`) hoặc `Prescaler = 6, BS1 = 9, BS2 = 2` (12 TQ, SP = `83.3%`). STM32F407 (`PCLK1 = 42 MHz`): `42M / 500k = 84` tick/bit → `Prescaler = 6, BS1 = 11, BS2 = 2` (14 TQ, SP = `12/14 = 85.7%`). Cả 2 nút đạt CHÍNH XÁC `500.00 kbit/s` (sai số 0.00%).' },
        { q: '4. Xử lý khởi tạo & xung đột địa chỉ VL53L0X như thế nào?', a: 'Mọi VL53L0X boot lên đều ở địa chỉ 7-bit `0x29` (lưu RAM). Nếu gắn 2 cảm biến trước/sau: giữ cả hai `XSHUT = LOW`, thả `XSHUT_1 = HIGH`, chờ `1.5 ms`, ghi địa chỉ mới `0x30` vào thanh ghi `0x8A`, rồi mới thả `XSHUT_2`. Firmware luôn kiểm tra `RangeStatus == 0` và bỏ qua giá trị rác `8190/8191 mm`.' },
        { q: '5. Nhận và xác thực lệnh từ JDY-23A BLE an toàn ra sao?', a: 'Không dùng chuỗi text thô không checksum! Đóng khung `[0xAA][0x55][CMD][LEN][PAYLOAD][CRC16_L][CRC16_H]`, nhận qua UART Circular DMA + IDLE Interrupt, kiểm tra chiều dài & CRC-16 trước khi đẩy sang CAN, đồng thời áp dụng Deadman Timeout (mất gói giữ sống quá 1000 ms → tự giảm tốc về 0).' },
        { q: '6. Bảo vệ điều khiển động cơ TB6612FNG trước mọi lỗi phần mềm/phần cứng?', a: 'TB6612FNG chỉ chịu `I_avg = 1.2 A / I_peak = 3.2 A` (chọn động cơ có dòng kẹt trục `I_stall` nằm trong giới hạn hoặc giới hạn Duty/Slew-rate); kéo chân `STBY` xuống GND qua `10 kΩ` để mặc định TẮT khi MCU reset; giới hạn gia tốc (ramp PWM) chống dòng đỉnh và cắt `STBY = LOW` ngay khi VL53L0X `< 200 mm` hoặc mất CAN Heartbeat `> 150 ms`.' },
        { q: '7. Giới hạn nguồn pin 2S LiPo (6.0–8.4 V) ảnh hưởng hệ thống thế nào?', a: 'Khi động cơ tăng tốc đột ngột (inrush/stall 2–3 A), nội trở pin LiPo + dây dẫn làm điện áp VBAT sụt tức thời `0.5–1.5 V`. Nếu cấp thẳng LDO 5 V khi pin yếu còn 6.5 V, nguồn 5 V sẽ sập kéo theo reset STM32! Giải pháp: đặt tụ Bulk `470 µF/16V` sát TB6612FNG, dùng Buck hạ áp dải rộng (`4.5–18 V → 3.3 V`) tách đường nguồn số khỏi mạch lực, và bật ADC giám sát VBAT qua cầu phân áp `20k/10k` cắt tải dưới `6.4 V`.' },
        { q: '8. Quy trình kiểm thử hệ thống hoàn chỉnh (Integration & Fault-Injection Testing)?', a: 'Kiểm thử theo 5 lớp: (1) Bring-up nguội + nguồn Lab giới hạn 100 mA; (2) Test độc lập từng khối (CAN Loopback → VL53L0X → TB6612FNG → SPI TFT → JDY-23A); (3) Tiêm lỗi rút dây CAN → xác nhận Node A cắt động cơ `< 150 ms`; (4) Tiêm lỗi che vật cản `< 200 mm` → xác nhận phanh `< 20 ms` & Dashboard cảnh báo đỏ; (5) Tiêm lỗi hạ áp nguồn Lab xuống `6.3 V` → xác nhận UVLO khóa an toàn.' }
      ],
      architectureSvg: `
        <svg viewBox="0 0 820 270" width="100%" style="max-width:820px;display:block;margin:0 auto;" role="img" aria-label="Kiến trúc hệ thống Capstone Digital Dashboard và Embedded Safety System">
          <defs>
            <linearGradient id="capGrad1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#0891b2"/></linearGradient>
            <linearGradient id="capGrad2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#ec4899"/></linearGradient>
          </defs>
          <rect x="10" y="12" width="250" height="244" rx="14" fill="rgba(8,145,178,0.10)" stroke="#0891b2" stroke-width="2"/>
          <text x="135" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#0891b2">NODE A · SAFETY &amp; ACTUATOR</text>
          <rect x="28" y="48" width="214" height="46" rx="8" fill="url(#capGrad1)"/>
          <text x="135" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">STM32F103C8T6 (72 MHz)</text>
          <text x="135" y="84" text-anchor="middle" font-size="10" fill="#e0f2fe">PCLK1 36MHz · Safety FSM · IWDG</text>
          <rect x="28" y="108" width="102" height="42" rx="6" fill="var(--bg-surface)" stroke="#0891b2"/>
          <text x="79" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">VL53L0X ToF</text>
          <text x="79" y="140" text-anchor="middle" font-size="9" fill="#64748b">I2C 0x29 · XSHUT</text>
          <rect x="140" y="108" width="102" height="42" rx="6" fill="var(--bg-surface)" stroke="#0891b2"/>
          <text x="191" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">MPU6050 IMU</text>
          <text x="191" y="140" text-anchor="middle" font-size="9" fill="#64748b">I2C 0x68 · Tilt</text>
          <rect x="28" y="162" width="214" height="42" rx="6" fill="var(--bg-surface)" stroke="#f59e0b"/>
          <text x="135" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">TB6612FNG + DC Motor + Encoder</text>
          <text x="135" y="194" text-anchor="middle" font-size="9" fill="#64748b">PWM 20 kHz · STBY 10kΩ Pull-down</text>
          <rect x="28" y="214" width="214" height="30" rx="6" fill="rgba(239,68,68,0.14)" stroke="#ef4444"/>
          <text x="135" y="233" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444">E-Stop + UVLO 6.4V + Timeout &lt;150ms</text>

          <rect x="290" y="92" width="240" height="72" rx="12" fill="rgba(79,70,229,0.10)" stroke="#4f46e5" stroke-width="2" stroke-dasharray="5 3"/>
          <text x="410" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#4f46e5">CAN BUS 500 kbit/s (ISO 11898-2)</text>
          <text x="410" y="131" text-anchor="middle" font-size="10" fill="currentColor">SN65HVD230 + PESD1CAN + CM Choke</text>
          <text x="410" y="147" text-anchor="middle" font-size="10" fill="#64748b">Split Term 120 Ω · F103/F407 Matched</text>
          <line x1="260" y1="128" x2="290" y2="128" stroke="#4f46e5" stroke-width="2.5"/>
          <line x1="530" y1="128" x2="560" y2="128" stroke="#4f46e5" stroke-width="2.5"/>

          <rect x="290" y="182" width="240" height="74" rx="10" fill="rgba(16,185,129,0.10)" stroke="#059669" stroke-width="1.5"/>
          <text x="410" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">2S LiPo POWER (6.0–8.4V · 4-LAYER)</text>
          <text x="410" y="219" text-anchor="middle" font-size="10" fill="currentColor">P-MOS Reverse + PTC → VM (TB6612)</text>
          <text x="410" y="236" text-anchor="middle" font-size="10" fill="#64748b">→ Buck 5V/3.3V Logic + VBAT ADC Sense</text>

          <rect x="560" y="12" width="250" height="244" rx="14" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="2"/>
          <text x="685" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">NODE B · DIGITAL DASHBOARD</text>
          <rect x="578" y="48" width="214" height="46" rx="8" fill="url(#capGrad2)"/>
          <text x="685" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">STM32F407VET6 (168 MHz)</text>
          <text x="685" y="84" text-anchor="middle" font-size="10" fill="#fae8ff">PCLK1 42MHz · FreeRTOS · Telemetry</text>
          <rect x="578" y="108" width="214" height="44" rx="6" fill="var(--bg-surface)" stroke="#7c3aed"/>
          <text x="685" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">SPI TFT Display (ILI9341/ST7789)</text>
          <text x="685" y="141" text-anchor="middle" font-size="9" fill="#64748b">SPI1 + DMA · Wait BSY before CS High</text>
          <rect x="578" y="164" width="102" height="42" rx="6" fill="var(--bg-surface)" stroke="#7c3aed"/>
          <text x="629" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">JDY-23A BLE</text>
          <text x="629" y="196" text-anchor="middle" font-size="9" fill="#64748b">UART DMA · CRC16</text>
          <rect x="690" y="164" width="102" height="42" rx="6" fill="var(--bg-surface)" stroke="#7c3aed"/>
          <text x="741" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">SPI Flash Log</text>
          <text x="741" y="196" text-anchor="middle" font-size="9" fill="#64748b">W25Q64 · Fault Log</text>
          <rect x="578" y="216" width="214" height="28" rx="6" fill="rgba(124,58,237,0.12)" stroke="#7c3aed"/>
          <text x="685" y="234" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">HMI Warning + CAN Heartbeat 100ms</text>
        </svg>
      `,
      sixteenSteps: [
        { step: '1–2. Problem & Requirement Spec', detail: 'Phân rã yêu cầu chức năng & an toàn: Thời gian cắt động cơ TB6612FNG khi VL53L0X phát hiện vật cản < 200 mm phải ≤ 20 ms; mất Heartbeat CAN > 150 ms hoặc mất lệnh BLE > 1000 ms tự giảm tốc/khóa an toàn. Lưu ý minh bạch: thông số dưới đây là cấu hình tham chiếu học thuật, chưa thay thế biên bản đo thực tế trên bo mạch của bạn.' },
        { step: '3–4. Block Diagram & Safety Architecture', detail: 'Kiến trúc 2 nút phân tán: Node A (STM32F103C8T6) quyết định an toàn cục bộ độc lập với Node B (STM32F407VET6). Bảng ưu tiên CAN ID: `0x080` (E-Stop/Fault — ưu tiên cao nhất), `0x101` (VL53L0X + MPU6050 Telemetry 50 Hz), `0x120` (Motor PWM/Encoder & 2S LiPo VBAT), `0x200` (Lệnh từ JDY-23A BLE/Dashboard).' },
        { step: '5–6. Component Selection & Datasheet Verification', detail: 'Kiểm chứng từng IC qua tài liệu hãng: STM32F103C8T6 (RM0008, PCLK1 = 36 MHz), STM32F407VET6 (RM0090, PCLK1 = 42 MHz, bắt buộc 2 tụ VCAP 2.2 µF), VL53L0X (DocID029104, I2C 0x29, lưu ý ngưỡng logic 2.8 V/bo module có regulator), MPU6050 (0x68), JDY-23A (3.3 V UART BLE), TB6612FNG (Toshiba datasheet: VM max 15 V, I_avg 1.2 A / I_peak 3.2 A), SN65HVD230 (3.3 V CAN Transceiver).' },
        { step: '7. Circuit Calculations (Số liệu kiểm chứng đầy đủ)', detail: '(a) CAN 500 kbps: F103 `36M/(6×12)=500k` (SP 83.3%) & F407 `42M/(6×14)=500k` (SP 85.7%); (b) Đo 2S LiPo 8.4 V: cầu phân áp `20 kΩ / 10 kΩ` → `V_ADC = 2.80 V`, `R_th = 6.67 kΩ`, UVLO `6.4 V → 2.13 V` (mã ADC ~2644); (c) Buck 7.4 V→3.3 V/1.5 A ở 500 kHz: `L_min ≈ 8.2 µH`, `I_sat ≥ 2.5 A`; (d) PWM TB6612FNG 20 kHz trên F103 72 MHz: `PSC=0, ARR=3599`; (e) I2C 400 kHz với `C_b = 100 pF`: `R_p = 2.2 kΩ`.' },
        { step: '8. Hierarchical Schematic Design', detail: '6 trang Schematic chuẩn: `01_Top_Arch`, `02_2S_LiPo_Power_UVLO`, `03_NodeA_STM32F103_VL53L0X_MPU`, `04_Motor_TB6612FNG_SafeState`, `05_NodeB_STM32F407_TFT_JDY23A`, `06_CAN_ESD_Connectors`. Đạt ERC 0 lỗi.' },
        { step: '9. Dual-MCU Firmware & Safety FSM', detail: 'Node A: Safety FSM 5 trạng thái (`SELF_TEST → IDLE → RUNNING → WARNING → FAULT_LOCKED`) + IWDG + I2C Bus Recovery 9 xung SCL. Node B: FreeRTOS 4 task (CAN RX, BLE TLV Parser, SPI TFT DMA Renderer, Health Monitor) dùng Queue & Mutex.' },
        { step: '10–11. 4-Layer PCB Layout & Manufacturing Prep', detail: 'Stackup 4 lớp `JLC04161H-3313` (L2 Solid GND). Phân 5 vùng: 2S LiPo/Buck | TB6612FNG Power | Node A + I2C Sensors | CAN 120 Ω + TVS | Node B + SPI TFT + JDY-23A (cắt trống đồng 100% dưới ăng-ten BLE!). DRC 0 lỗi + 26/26 Gerber Checklist.' },
        { step: '12–16. Bring-Up, Fault-Injection Testing & Final Docs', detail: 'Đo thông mạch nguội → Đóng điện Lab giới hạn 100 mA → Test từng ngoại vi → Tiêm 5 lỗi thực tế (rút CAN, che VL53L0X < 200 mm, cắt BLE, hạ nguồn 2S xuống 6.3 V, kẹt I2C) → Lập báo cáo Lý thuyết vs Đo thực tế.' }
      ],
      commonFailureModes: [
        'Copy nguyên cấu hình CAN Bit Timing từ F103 (36 MHz) sang F407 (42 MHz) → lệch bitrate +16.7%, Bus-Off ngay khi nối dây.',
        'Đổ đồng GND dưới ăng-ten JDY-23A BLE → mất kết nối quá 2 mét.',
        'Dùng LDO AMS1117 hạ trực tiếp 8.4 V xuống 3.3 V cho cả TFT + MCU → nóng bỏng & Thermal Shutdown.',
        'Quên kéo cứng `STBY` của TB6612FNG xuống GND bằng 10 kΩ → bánh xe giật chạy ngoài ý muốn lúc nạp code/Reset.'
      ],
      possibleImprovements: [
        'Nâng cấp từ TB6612FNG (1.2 A) sang DRV8874/DRV8701 có cảm biến dòng tích hợp nếu dùng động cơ công suất lớn hơn.',
        'Bổ sung Bootloader qua CAN (CAN-OTA) trên Node A và Node B để cập nhật firmware toàn hệ thống chỉ từ 1 cổng.'
      ],
      milestones: [
        'M1: Chốt bảng thông số kỹ thuật, CAN ID matrix & bảng kiểm chứng Datasheet 7 IC chính (F103, F407, VL53L0X, MPU6050, JDY-23A, TB6612FNG, SN65HVD230)',
        'M2: Hoàn thành bảng tính toán số học (CAN 36M/42M, 2S LiPo UVLO, Buck L/C, PWM 20kHz, I2C Pull-up)',
        'M3: Vẽ trọn 6 trang Schematic + đạt ERC 0 lỗi',
        'M4: Layout PCB 4 lớp (5 vùng sàn + L2 Solid GND + Keep-out ăng-ten JDY-23A) + DRC 0 lỗi + 26/26 Gerber',
        'M5: Hoàn thiện Firmware Node A (Safety FSM + VL53L0X XSHUT + TB6612FNG + CAN) & Node B (FreeRTOS + SPI TFT DMA + JDY-23A CRC16)',
        'M6: Hoàn thành biên bản Bring-Up & 5 kịch bản kiểm thử tiêm lỗi Fail-Safe thực tế'
      ]
    }
  ];

  window.LexiApp.ACADEMY_LABS_PROJECTS = {
    labs: PRACTICAL_LABS,
    projects: ENGINEERING_PROJECTS
  };
})();
