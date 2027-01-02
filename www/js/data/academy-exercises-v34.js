window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   STUDY EN · EMB · PCB — Unified Multi-Type Exercise Bank (v34)
   Supports ALL 7 Exercise Types & 6 Adaptive Difficulty Tiers:
   Types: 'calculation' | 'code' | 'circuit' | 'pcb' | 'ielts-tfng' | 'matching' | 'fill' | 'rubric'
   NO forcing every problem into simple Multiple Choice!
   ========================================================================== */
(function () {
  const DIFFICULTY_LEVELS = [
    'Beginner',
    'Basic',
    'Intermediate',
    'Upper Intermediate',
    'Advanced',
    'Expert Challenge'
  ];

  const EXERCISES = [
    // ── TYPE 2: NUMERICAL CALCULATION (Electronics, Embedded & PCB) ─────────
    {
      id: 'calc-01',
      academy: 'pcb',
      domain: 'Electrical Fundamentals',
      type: 'calculation',
      difficulty: 'Beginner',
      title: 'Tính điện trở hạn dòng LED & Công suất tiêu tán',
      prompt: 'Thiết kế mạch báo nguồn dùng LED xanh lá có điện áp rơi thuận `V_f = 2.1 V`, dòng mục tiêu `I_f = 10 mA` cấp từ nguồn `V_cc = 5.0 V`. Tính giá trị điện trở hạn dòng lý thuyết `R` (đơn vị Ω).',
      formulaOptions: [
        'R = V_cc / I_f',
        'R = (V_cc - V_f) / I_f',
        'R = (V_cc + V_f) / I_f',
        'R = V_f × I_f'
      ],
      correctFormulaIdx: 1,
      expectedValue: 290,
      tolerancePct: 5,
      unit: 'Ω',
      hint: 'Áp dụng Định luật Kirchhoff vòng (KVL): V_cc - I_f·R - V_f = 0. Đổi 10 mA = 0.01 A.',
      derivation: [
        'Áp dụng KVL: V_R = V_cc - V_f = 5.0 - 2.1 = 2.9 V.',
        'R = V_R / I_f = 2.9 / 0.01 = 290 Ω → Thực tế chọn giá trị chuẩn E24 gần nhất là 300 Ω (I_f ≈ 9.67 mA).',
        'Kiểm tra công suất: P_R = I² × R = (0.01)² × 290 = 0.029 W = 29 mW (vỏ 0603 công suất 100 mW chịu tải rất an toàn, derating < 30%).'
      ],
      ref: 'Horowitz & Hill — The Art of Electronics Ch.1'
    },
    {
      id: 'calc-02',
      academy: 'pcb',
      domain: 'Filters & Signal Conditioning',
      type: 'calculation',
      difficulty: 'Basic',
      title: 'Tính tần số cắt (-3 dB) bộ lọc thông thấp RC chống răng cưa trước ADC',
      prompt: 'Một bộ lọc thông thấp thụ động RC đặt trước chân ADC STM32 có `R = 1.0 kΩ` và `C = 100 nF`. Tính tần số cắt `-3 dB` (`f_c`, đơn vị Hz, làm tròn số nguyên).',
      formulaOptions: [
        'f_c = 1 / (R × C)',
        'f_c = 1 / (2π × R × C)',
        'f_c = 2π × R × C',
        'f_c = R / (2π × C)'
      ],
      correctFormulaIdx: 1,
      expectedValue: 1591.5,
      tolerancePct: 3,
      unit: 'Hz',
      hint: 'Đổi R = 1000 Ω, C = 100 × 10^-9 F = 10^-7 F, rồi tính 1 / (2 × 3.1416 × 10^-4).',
      derivation: [
        'R × C = 1000 Ω × 100×10^-9 F = 1×10^-4 s (hằng số thời gian τ = 100 µs).',
        'f_c = 1 / (2π × 1×10^-4) ≈ 1591.5 Hz (≈ 1.59 kHz).',
        'Lưu ý thực tế (ST AN2834): R = 1 kΩ cần đảm bảo thời gian lấy mẫu (Sampling Time) của ADC đủ dài để nạp đầy tụ nội `C_ADC` (~5 pF) và không gây sai số sụt áp.'
      ],
      ref: 'TI Active & Passive Filter Guide (SLOA088) · ST AN2834'
    },
    {
      id: 'calc-03',
      academy: 'embedded',
      domain: 'Timer & PWM (STM32)',
      type: 'calculation',
      difficulty: 'Intermediate',
      title: 'Tính thanh ghi ARR tạo xung PWM 20 kHz trên STM32F407',
      prompt: 'Timer TIM1 trên STM32F407 nhận clock `f_TIM = 168 MHz`. Ta cấu hình bộ chia `PSC = 0` (tức chia 1) ở chế độ Edge-Aligned để tạo xung PWM tần số `f_PWM = 20 kHz` điều khiển động cơ không phát tiếng rít. Tính giá trị cần nạp vào thanh ghi `ARR` (nhớ trừ 1 theo công thức STM32!).',
      formulaOptions: [
        'ARR = f_TIM / f_PWM',
        'ARR = (f_TIM / ((PSC + 1) × f_PWM)) - 1',
        'ARR = (f_TIM × f_PWM) / (PSC + 1)',
        'ARR = (f_TIM / (2 × f_PWM)) + 1'
      ],
      correctFormulaIdx: 1,
      expectedValue: 8399,
      tolerancePct: 0.5,
      unit: 'ticks',
      hint: 'f_PWM = f_TIM / ((PSC + 1) × (ARR + 1)). Thay f_TIM = 168,000,000 Hz, PSC = 0, f_PWM = 20,000 Hz.',
      derivation: [
        'ARR + 1 = 168,000,000 / (1 × 20,000) = 8,400.',
        'Vì bộ đếm chạy từ 0 đến ARR (tổng ARR + 1 bước), nên ARR = 8400 - 1 = 8399.',
        'Độ phân giải Duty Cycle đạt log2(8400) ≈ 13 bit — cực kỳ mịn cho điều khiển động cơ PID!'
      ],
      ref: 'ST RM0090 — Advanced-Control Timers (TIM1/TIM8) · ST AN4013'
    },
    {
      id: 'calc-04',
      academy: 'embedded',
      domain: 'ADC & Sensor Interfacing',
      type: 'calculation',
      difficulty: 'Basic',
      title: 'Tính điện áp đo được từ mã 12-bit ADC',
      prompt: 'Bộ ADC 12-bit trên STM32 dùng điện áp tham chiếu chính xác `V_REF+ = 3.30 V`. Khi đọc được giá trị raw `ADC_VAL = 2048`, điện áp tương ứng tại chân đo là bao nhiêu Volt (nhập số thập phân 2 chữ số)?',
      formulaOptions: [
        'V_in = ADC_VAL × V_REF / 4095',
        'V_in = ADC_VAL × V_REF / 1024',
        'V_in = V_REF / ADC_VAL',
        'V_in = (ADC_VAL / 4096) + V_REF'
      ],
      correctFormulaIdx: 0,
      expectedValue: 1.65,
      tolerancePct: 2,
      unit: 'V',
      hint: '12-bit có giá trị lớn nhất 2^12 - 1 = 4095 (một số tài liệu dùng 4096 cho kích thước 1 LSB = V_REF/4096; cả hai đều cho ~1.65 V).',
      derivation: [
        'Độ phân giải 1 LSB = 3.30 V / 4096 ≈ 0.8057 mV.',
        'V_in = 2048 × 3.30 / 4095 ≈ 1.6504 V (hoặc 2048/4096 × 3.30 = 1.6500 V).',
        'Lưu ý sai số thực tế: Trong thiết kế chính xác, phải cộng thêm sai số INL/DNL (±2 LSB), nhiễu V_DDA và dung sai điện trở cầu chia áp.'
      ],
      ref: 'ST AN2834 — How to get the best ADC accuracy in STM32'
    },
    {
      id: 'calc-05',
      academy: 'pcb',
      domain: 'MOSFET & Thermal Design',
      type: 'calculation',
      difficulty: 'Upper Intermediate',
      title: 'Tính nhiệt độ tiếp giáp (Junction Temp) MOSFET khi dẫn dòng liên tục',
      prompt: 'Một MOSFET N-channel dẫn dòng DC liên tục `I_D = 10 A`. Tại nhiệt độ hoạt động nóng, `R_DS(on)_hot = 15 mΩ` (`0.015 Ω`). Nhiệt trở tiếp giáp ra môi trường trên bo PCB là `R_θJA = 40 °C/W`, nhiệt độ môi trường trong hộp kín `T_a = 45 °C`. Tính nhiệt độ tiếp giáp `T_j` (đơn vị °C).',
      formulaOptions: [
        'T_j = T_a + (I_D × R_DS(on)) × R_θJA',
        'T_j = T_a + (I_D² × R_DS(on)) × R_θJA',
        'T_j = T_a + (I_D² / R_DS(on)) × R_θJA',
        'T_j = (T_a × R_θJA) / I_D'
      ],
      correctFormulaIdx: 1,
      expectedValue: 105,
      tolerancePct: 3,
      unit: '°C',
      hint: 'Tính công suất tổn hao dẫn P_cond = I_D² × R_DS(on), sau đó nhân với R_θJA và cộng vào T_a.',
      derivation: [
        'P_cond = 10² × 0.015 Ω = 100 × 0.015 = 1.50 W.',
        'Độ tăng nhiệt ΔT = P_cond × R_θJA = 1.50 W × 40 °C/W = 60 °C.',
        'T_j = T_a + ΔT = 45 + 60 = 105 °C (dưới giới hạn 150 °C nhưng nên thêm thermal via + đồng tản nhiệt để giữ an toàn < 100 °C).'
      ],
      ref: 'Infineon MOSFET Thermal Calculation · TI SPRA953C'
    },
    {
      id: 'calc-06',
      academy: 'pcb',
      domain: 'Power Supply Design (Buck)',
      type: 'calculation',
      difficulty: 'Advanced',
      title: 'Tính giá trị Cuộn cảm L cho mạch Buck 12V → 3.3V / 2A',
      prompt: 'Thiết kế mạch Buck `V_in = 12 V`, `V_out = 3.3 V`, `I_out = 2.0 A`, tần số chuyển mạch `f_sw = 500 kHz`. Chọn hệ số gợn sóng dòng điện `r = 0.30` (tức `ΔI_L = 0.30 × 2.0 = 0.60 A`). Tính độ tự cảm lý thuyết `L` (đơn vị µH).',
      formulaOptions: [
        'L = V_out × (V_in - V_out) / (ΔI_L × f_sw × V_in)',
        'L = (V_in - V_out) × f_sw / ΔI_L',
        'L = V_in / (2π × f_sw × I_out)',
        'L = V_out × ΔI_L / (f_sw × V_in)'
      ],
      correctFormulaIdx: 0,
      expectedValue: 7.975,
      tolerancePct: 5,
      unit: 'µH',
      hint: 'Duty D = V_out/V_in = 3.3/12 = 0.275. L = (V_in - V_out) × D / (f_sw × ΔI_L). Đổi kết quả Henry sang µH (nhân 10^6).',
      derivation: [
        'D = 3.3 / 12 = 0.275.',
        'L = (12 - 3.3) × 0.275 / (500,000 × 0.60) = 2.3925 / 300,000 = 7.975 × 10^-6 H = 7.98 µH.',
        'Thực tế chọn cuộn cảm chuẩn 10 µH có dòng bão hòa I_sat ≥ 1.3 × (I_out + ΔI_L/2) = 1.3 × 2.3 = 3.0 A (khuyên chọn ≥ 3.5 A).'
      ],
      ref: 'Texas Instruments SLVA477B — Basic Calculation of a Buck Converter'
    },
    {
      id: 'calc-07',
      academy: 'embedded',
      domain: 'I2C Bus Engineering',
      type: 'calculation',
      difficulty: 'Intermediate',
      title: 'Tính điện trở kéo lên nhỏ nhất R_p(min) cho bus I2C 3.3V',
      prompt: 'Bus I2C chạy ở `V_DD = 3.3 V` với mức áp thấp tối đa `V_OL(max) = 0.4 V` và dòng chìm tối đa của chân mở cực máng `I_OL = 3 mA` theo chuẩn NXP UM10204 Standard/Fast-mode. Tính giá trị `R_p(min)` (đơn vị Ω, làm tròn số nguyên).',
      formulaOptions: [
        'R_p(min) = V_DD / I_OL',
        'R_p(min) = (V_DD - V_OL(max)) / I_OL',
        'R_p(min) = t_r / (0.8473 × C_b)',
        'R_p(min) = V_OL(max) / I_OL'
      ],
      correctFormulaIdx: 1,
      expectedValue: 967,
      tolerancePct: 3,
      unit: 'Ω',
      hint: 'Nếu R_p nhỏ hơn R_p(min), MOSFET kéo xuống của IC sẽ không kéo nổi đường SDA/SCL xuống dưới 0.4 V!',
      derivation: [
        'R_p(min) = (3.3 - 0.4) / 0.003 = 2.9 / 0.003 ≈ 966.7 Ω (~1 kΩ).',
        'Đồng thời kiểm tra R_p(max) = t_r / (0.8473 × C_b): với Fast-mode 400 kHz (t_r ≤ 300 ns) và C_b = 100 pF → R_p(max) ≈ 3.54 kΩ.',
        'Vậy dải an toàn là 1 kΩ → 3.5 kΩ → chọn chuẩn 2.2 kΩ cho Fast-mode 400 kHz.'
      ],
      ref: 'NXP UM10204 Rev.7 Section 7.1 — Pull-up Resistor Sizing'
    },
    {
      id: 'calc-08',
      academy: 'pcb',
      domain: 'RF & High-Speed PCB',
      type: 'calculation',
      difficulty: 'Advanced',
      title: 'Tính bước sóng dẫn đường và khoảng cách hàng rào Via (Via Fence) cho BLE 2.45 GHz',
      prompt: 'Đường ăng-ten BLE `f = 2.45 GHz` chạy trên FR-4 có hằng số điện môi hiệu dụng `ε_eff ≈ 3.24` (`√ε_eff = 1.8`). Áp dụng quy tắc hàng rào Via chống bức xạ cạnh `d_max ≤ λ_g / 20` (với `c = 3×10^8 m/s`). Tính khoảng cách tối đa giữa 2 via liên tiếp `d_max` (đơn vị mm).',
      formulaOptions: [
        'λ_g = c / (f × √ε_eff); d_max = λ_g / 20',
        'λ_g = c × √ε_eff / f; d_max = λ_g / 4',
        'λ_g = f / c; d_max = λ_g / 10',
        'd_max = 3 × W_trace'
      ],
      correctFormulaIdx: 0,
      expectedValue: 3.4,
      tolerancePct: 5,
      unit: 'mm',
      hint: 'λ_0 = 300 / 2.45 ≈ 122.45 mm. Chia tiếp cho √ε_eff = 1.8 để ra λ_g, rồi chia cho 20.',
      derivation: [
        'Bước sóng trong chân không: λ_0 = c / f = 3×10^8 / 2.45×10^9 ≈ 122.45 mm.',
        'Bước sóng dẫn đường trên FR-4: λ_g = λ_0 / √3.24 = 122.45 / 1.8 ≈ 68.03 mm.',
        'Khoảng cách via tối đa: d_max = λ_g / 20 ≈ 3.40 mm (thực tế thường đặt 2.0–2.5 mm quanh đường RF 50 Ω).'
      ],
      ref: 'Espressif Hardware Design Guidelines · Henry Ott EMC Engineering'
    },

    // ── TYPE 3: EMBEDDED CODE ANALYSIS, PREDICT OUTPUT & BUG HUNTING ────────
    {
      id: 'code-01',
      academy: 'embedded',
      domain: 'C Programming & Memory Alignment',
      type: 'code',
      difficulty: 'Intermediate',
      codeKind: 'predict',
      title: 'Phân tích Struct Alignment & Padding trên ARM Cortex-M 32-bit',
      code: `typedef struct {
    uint8_t  id;      // 1 byte
    uint32_t value;   // 4 bytes
    uint16_t flags;   // 2 bytes
} SensorPacket_t;

// sizeof(SensorPacket_t) trên ARM Cortex-M (GCC mặc định, không packed)?`,
      prompt: 'Tính chính xác kích thước `sizeof(SensorPacket_t)` (đơn vị byte) khi biên dịch mặc định bằng `arm-none-eabi-gcc` (căn biên tự nhiên 4-byte).',
      expectedValue: 12,
      tolerancePct: 0,
      unit: 'bytes',
      hint: 'uint32_t phải nằm ở offset chia hết cho 4, và tổng kích thước struct phải chia hết cho kích thước thành viên lớn nhất (4 bytes).',
      derivation: [
        'offset 0: id (1 byte) → chèn 3 bytes padding (offset 1..3) để căn biên 4-byte cho `value`.',
        'offset 4..7: value (4 bytes).',
        'offset 8..9: flags (2 bytes) → chèn 2 bytes tail padding (offset 10..11) để tổng kích thước chia hết cho 4 (đảm bảo mảng struct căn biên chuẩn).',
        'Tổng = 12 bytes! Mẹo tối ưu: Sắp xếp thành viên từ lớn đến nhỏ (`value`, `flags`, `id`) sẽ giảm ngay xuống còn 8 bytes (tiết kiệm 33% RAM) mà không cần `__attribute__((packed))` gây truy cập unaligned chậm!'
      ],
      ref: 'ARM AAPCS (Procedure Call Standard for ARM Architecture) · ISO C11'
    },
    {
      id: 'code-02',
      academy: 'embedded',
      domain: 'GPIO & Interrupt Safety',
      type: 'code',
      difficulty: 'Intermediate',
      codeKind: 'bug',
      title: 'Truy tìm lỗi Race Condition ẩn trên thanh ghi GPIOA->ODR',
      code: `// Trong Main Loop (điều khiển LED trạng thái ở PA5):
GPIOA->ODR |= (1U << 5);

// Trong Ngắt Timer TIM2_IRQHandler (điều khiển Relay an toàn ở PA6):
void TIM2_IRQHandler(void) {
    TIM2->SR &= ~TIM_SR_UIF;
    GPIOA->ODR &= ~(1U << 6); // Tắt khẩn cấp Relay!
}`,
      prompt: 'Giải thích lỗi phần cứng nghiêm trọng có thể xảy ra khi `TIM2_IRQHandler` cắt ngang lệnh trong Main Loop, và chọn câu lệnh thay thế nguyên tử (atomic) đúng chuẩn STM32:',
      options: [
        'Không có lỗi vì phép |= trong C là 1 lệnh máy duy nhất trên ARM Cortex-M.',
        'Phép |= là chuỗi 3 bước Đọc-Sửa-Ghi (LDR → ORR → STR); nếu ngắt xảy ra giữa LDR và STR, Main sẽ ghi đè giá trị ODR cũ và VÔ TÌNH BẬT LẠI Relay PA6! Sửa bằng thanh ghi nguyên tử GPIOA->BSRR.',
        'Chỉ cần thêm từ khóa static trước GPIOA là hết lỗi.',
        'Cần gọi HAL_Delay(1) bên trong TIM2_IRQHandler để tránh đụng độ.'
      ],
      correctIndex: 1,
      derivation: [
        'Trên kiến trúc Load-Store của ARM Cortex-M, `GPIOA->ODR |= (1U << 5)` biên dịch thành 3 lệnh: LDR (đọc ODR cũ có PA6=1) → ORR (bật bit 5) → STR (ghi lại).',
        'Nếu ngắt TIM2 xảy ra sau bước LDR và tắt PA6=0, ngay khi thoát ngắt lệnh STR của Main sẽ ghi đè lại bit PA6=1 — lỗi cực kỳ nguy hiểm trong hệ thống an toàn!',
        'Cách sửa chuẩn: Dùng thanh ghi BSRR (Bit Set/Reset Register — ghi nguyên tử 1 chu kỳ): Main dùng `GPIOA->BSRR = (1U << 5);`, ISR dùng `GPIOA->BSRR = (1U << (6 + 16));`.'
      ],
      ref: 'ST RM0090 Section 8.4.7 — GPIO Port Bit Set/Reset Register (BSRR)'
    },
    {
      id: 'code-03',
      academy: 'embedded',
      domain: 'C Programming & Compiler Optimization',
      type: 'code',
      difficulty: 'Basic',
      codeKind: 'bug',
      title: 'Sửa lỗi vòng lặp chờ cờ ngắt bị treo cứng khi bật tối ưu hóa -O2',
      code: `uint8_t rx_done = 0;

void USART1_IRQHandler(void) {
    if (USART1->SR & USART_SR_RXNE) {
        rx_byte = (uint8_t)USART1->DR;
        rx_done = 1;
    }
}

void wait_uart_byte(void) {
    while (rx_done == 0) {
        // Treo vĩnh viễn ở -O2 dù ngắt vẫn chạy!
    }
}`,
      prompt: 'Chọn nguyên nhân gốc và cách sửa chính xác theo chuẩn Embedded C:',
      options: [
        'Thiếu từ khóa `const` trước `rx_done`.',
        'Thiếu từ khóa `volatile` (`volatile uint8_t rx_done = 0;`) vì compiler ở mức -O2 thấy `rx_done` không đổi trong hàm `wait_uart_byte()` nên cache vào thanh ghi CPU và biến thành vòng lặp vô hạn.',
        'Cần đổi kiểu `uint8_t` thành `float` để tránh tối ưu hóa.',
        'Do tốc độ UART quá thấp nên phải tăng baudrate.'
      ],
      correctIndex: 1,
      derivation: [
        'Compiler chỉ phân tích luồng điều khiển tuần tự trong `wait_uart_byte()` và không biết `USART1_IRQHandler` được phần cứng gọi bất đồng bộ.',
        'Khai báo `volatile uint8_t rx_done = 0;` ép CPU luôn đọc lại trực tiếp từ SRAM ở mỗi vòng lặp.',
        'Nâng cao: Để tiết kiệm điện hơn nữa, nên dùng `__WFI()` (Wait For Interrupt) bên trong vòng lặp hoặc dùng FreeRTOS Task Notification `ulTaskNotifyTake()`.'
      ],
      ref: 'ISO C11 Section 6.7.3 (Type Qualifiers) · Barr Group Embedded C Standard'
    },
    {
      id: 'code-04',
      academy: 'embedded',
      domain: 'Data Structures & Ring Buffer',
      type: 'code',
      difficulty: 'Upper Intermediate',
      codeKind: 'fill',
      title: 'Hoàn thiện phép xoay vòng không dùng phép chia (%) cho Ring Buffer kích thước lũy thừa của 2',
      code: `#define RB_SIZE 64U // 2^6
#define RB_MASK (RB_SIZE - 1U)

uint8_t rb_push(RingBuf_t *rb, uint8_t byte) {
    uint16_t next = (rb->head + 1U) ___ RB_MASK;
    if (next == rb->tail) return 0; // Buffer Full
    rb->buf[rb->head] = byte;
    rb->head = next;
    return 1;
}`,
      prompt: 'Điền đúng toán tử bitwise vào chỗ trống `___` để phép xoay vòng nhanh hơn hàng chục chu kỳ so với phép chia lấy dư `%`:',
      acceptedAnswers: ['&'],
      derivation: [
        'Khi kích thước bộ đệm `N = 2^k` (ví dụ 64 = 0b1000000), `N - 1 = 0b0111111` (63).',
        'Toán tử `&` (bitwise AND): `(rb->head + 1U) & RB_MASK` tương đương chính xác `(rb->head + 1U) % 64U` nhưng chỉ tốn 1 chu kỳ lệnh `AND` (rất lý tưởng trong ISR UART/CAN tốc độ cao!).',
        'Điều kiện áp dụng: CHỈ đúng khi `RB_SIZE` là lũy thừa của 2 (16, 32, 64, 128, 256...). Nên thêm `_Static_assert((RB_SIZE & (RB_SIZE - 1U)) == 0U, "Power of 2 required");`.'
      ],
      ref: 'Elecia White — Making Embedded Systems · Linux kfifo Pattern'
    },
    {
      id: 'code-05',
      academy: 'embedded',
      domain: 'FreeRTOS Real-Time Systems',
      type: 'code',
      difficulty: 'Advanced',
      codeKind: 'bug',
      title: 'Chẩn đoán lỗi Đảo ngược Ưu tiên (Priority Inversion) trong FreeRTOS',
      code: `// Task H (Priority 3 - Safety Braking): cần dùng bus SPI chia sẻ với Task L
// Task M (Priority 2 - TFT Animation): chạy nặng, KHÔNG dùng SPI
// Task L (Priority 1 - Telemetry Log): đang giữ Binary Semaphore SPI

// Hiện tượng: Task H bị trễ 45 ms vượt giới hạn an toàn (< 5 ms)!`,
      prompt: 'Tại sao dùng Binary Semaphore gây trễ nghiêm trọng cho Task H, và đổi sang cơ chế nào của FreeRTOS để giải quyết triệt để?',
      options: [
        'Đổi từ Binary Semaphore sang FreeRTOS Mutex (`xSemaphoreCreateMutex()`) để kích hoạt cơ chế Kế thừa Ưu tiên (Priority Inheritance): khi Task H chờ SPI, Task L tạm nâng lên Priority 3 vượt qua Task M để nhả bus ngay.',
        'Xóa luôn Semaphore và cho Task H + Task L ghi đè cùng lúc vào thanh ghi SPI.',
        'Tăng kích thước Heap của FreeRTOS lên 100 KB.',
        'Gọi `vTaskDelay(100)` trong Task H.'
      ],
      correctIndex: 0,
      derivation: [
        'Binary Semaphore không có khái niệm "chủ sở hữu" (ownership) nên không hỗ trợ Priority Inheritance — Task M (ưu tiên trung bình) cứ chiếm CPU khiến Task L không bao giờ chạy xong để nhả SPI cho Task H!',
        'Mutex (`xSemaphoreCreateMutex`) tự động nâng ưu tiên của Task L bằng Task H ngay khi Task H bị block trên Mutex đó (Priority Inheritance), rút thời gian chờ xuống tối thiểu.',
        'Lưu ý: Không bao giờ dùng Mutex bên trong ISR; trong ISR chỉ dùng Binary Semaphore / Task Notification (`xTaskNotifyFromISR`).'
      ],
      ref: 'FreeRTOS Official Guide — Mutexes & Priority Inheritance'
    },

    // ── TYPE 4 & 5: CIRCUIT & PCB FAULT ANALYSIS ────────────────────────────
    {
      id: 'ckt-01',
      academy: 'pcb',
      domain: 'Protection Circuits & Inductive Loads',
      type: 'circuit',
      difficulty: 'Basic',
      title: 'Phát hiện lỗi chết MOSFET khi điều khiển cuộn dây Relay 12V',
      prompt: 'Một mạch dùng MOSFET N-channel đóng cắt cuộn dây Relay 12V (tải cảm `L = 80 mH`, `I = 150 mA`). Mạch chạy được 3 lần đóng cắt rồi MOSFET bị chập chết `D-S` hoàn toàn dù dòng cực đại của MOSFET tới 20 A. Nguyên nhân gốc là gì?',
      options: [
        'MOSFET bị quá dòng khi bật Relay.',
        'Thiếu Diode xả xung ngược (Flyback / Freewheeling Diode) mắc song song ngược chiều với cuộn dây Relay → khi MOSFET ngắt đột ngột, `V = L × di/dt` tạo xung áp hàng trăm Volt đánh thủng lớp đánh thủng `V_DS(max)` của MOSFET.',
        'Do điện áp 12V quá thấp để kích Relay.',
        'Do thiếu tụ gốm 100 nF nối tiếp với chân Gate.'
      ],
      correctIndex: 1,
      derivation: [
        'Cuộn dây Relay là phần tử cảm kháng: dòng điện qua cuộn cảm không thể giảm về 0 tức thời khi MOSFET khóa.',
        'Sức điện động tự cảm `V_L = -L · (di/dt)` có thể vọt lên 100–300 V tại cực Drain, phá hủy MOSFET ngay lập tức.',
        'Giải pháp: Mắc 1 diode Schottky/Fast-recovery (như SS14 / 1N4148 tùy dòng) có Cathode nối +12V, Anode nối cực Drain (song song ngược chiều cuộn dây) sát cuộn dây để tạo đường xả dòng an toàn.'
      ],
      ref: 'TI App Note — Inductive Load Switching & Flyback Protection'
    },
    {
      id: 'ckt-02',
      academy: 'pcb',
      domain: 'Signal Integrity & Return Path',
      type: 'pcb',
      difficulty: 'Upper Intermediate',
      title: 'Phân tích lỗi EMC khi kéo đường SPI 24 MHz băng qua rãnh cắt GND',
      prompt: 'Trên bo PCB 4 lớp (`L1: Signal`, `L2: GND`), một kỹ sư cắt đôi mặt phẳng `L2 GND` để "tách đất Analog và Digital", rồi kéo cặp dây `SPI_SCK` (24 MHz, rise time 2 ns) băng ngang qua khe hở rộng 2 mm này. Hậu quả vật lý thực tế là gì?',
      options: [
        'Tín hiệu SPI sạch hơn nhờ cách ly nhiễu Analog.',
        'Dòng hồi tiếp tần số cao không thể đi thẳng dưới dây `SPI_SCK` mà phải đi vòng quanh khe hở → tăng vọt độ tự cảm vòng lặp `L_loop`, gây méo dạng xung (ringing), nhiễu xuyên âm và biến bo mạch thành ăng-ten khe phát xạ EMI mạnh.',
        'Không ảnh hưởng gì vì tần số 24 MHz còn nhỏ hơn 1 GHz.',
        'Chỉ làm tăng điện trở DC thêm 0.01 Ω.'
      ],
      correctIndex: 1,
      derivation: [
        'Băng thông thực tế của xung số phụ thuộc vào thời gian sườn lên (`f_knee ≈ 0.5 / t_r = 0.5 / 2 ns = 250 MHz`), KHÔNG chỉ phụ thuộc vào tần số clock 24 MHz!',
        'Ở 250 MHz, dòng hồi tiếp tập trung chặt ngay dưới đường mạch trên mặt phẳng tham chiếu `L2 GND`. Khe cắt buộc dòng hồi tiếp đi vòng, làm tăng trở kháng đặc tính đột ngột và bức xạ điện từ mạnh (rớt chuẩn CISPR/FCC).',
        'Quy tắc vàng (Henry Ott): Giữ 1 mặt phẳng GND liền mạch duy nhất trên `L2` và phân vùng vị trí linh kiện Analog/Digital riêng rẽ theo không gian thay vì cắt rãnh mặt phẳng GND.'
      ],
      ref: 'Henry Ott — Electromagnetic Compatibility Engineering Ch.16 · Eric Bogatin SI/PI'
    },
    {
      id: 'ckt-03',
      academy: 'pcb',
      domain: 'CAN Bus Hardware & Termination',
      type: 'circuit',
      difficulty: 'Intermediate',
      title: 'Chẩn đoán lỗi CAN Bus mất gói tin liên tục khi nối 2 bo STM32',
      prompt: 'Hai bo mạch STM32F103 và STM32F407 nối nhau qua transceiver `SN65HVD230` (3.3 V) bằng dây xoắn dài 2 m ở tốc độ 500 kbps. Trên Oscilloscope thấy tín hiệu `CANH - CANL` bị rung méo mạnh (ringing) và MCU liên tục báo `Stuff Error / ACK Error`. Kiểm tra thấy chưa gắn điện trở đầu cuối nào trên bus. Bạn cần làm gì?',
      options: [
        'Gắn điện trở kéo lên 10 kΩ từ CANH và CANL lên 3.3 V.',
        'Gắn 2 điện trở đầu cuối 120 Ω giữa CANH và CANL ở ĐÚNG 2 đầu mút của đường dây (tổng trở DC đo khi tắt nguồn giữa CANH–CANL phải là ~60 Ω) để phối hợp trở kháng đặc tính 120 Ω của cáp xoắn.',
        'Nối trực tiếp chân TX của MCU 1 vào chân RX của MCU 2 bỏ qua transceiver.',
        'Hạ điện áp nguồn xuống 1.8 V.'
      ],
      correctIndex: 1,
      derivation: [
        'Chuẩn ISO 11898-2 quy định cáp xoắn CAN có trở kháng đặc tính `Z_0 = 120 Ω`.',
        'Không có điện trở đầu cuối 120 Ω ở 2 đầu bus sẽ gây phản xạ sóng toàn phần và không xả được điện dung đường dây khi chuyển từ trạng thái Dominant sang Recessive.',
        'Mẹo kiểm tra nhanh bằng đồng hồ vạn năng (tắt nguồn): Đo điện trở giữa `CANH` và `CANL`: 60 Ω = Đủ 2 đầu 120 Ω; 120 Ω = Thiếu 1 đầu; OL/∞ = Thiếu cả 2 đầu!'
      ],
      ref: 'ISO 11898-2 · Texas Instruments SLOA101B — Introduction to the CAN Bus'
    },
    {
      id: 'ckt-04',
      academy: 'pcb',
      domain: 'DFM & PCB Manufacturing',
      type: 'pcb',
      difficulty: 'Intermediate',
      title: 'Kiểm tra lỗi DFM trước khi xuất Gerber cho nhà máy',
      prompt: 'Ghép đúng mỗi lỗi DFM/layout (cột trái) với hậu quả sản xuất thực tế tương ứng (cột phải):',
      typeOverride: 'matching',
      pairs: [
        { left: 'Via đặt ngay trên pad linh kiện SMD (Via-in-Pad không lấp nhựa)', right: 'Thiếc hàn bị hút chảy xuống lỗ via (Solder Wicking) gây hở chân IC' },
        { left: 'Không có Thermal Relief trên chân nối mặt phẳng đồng lớn', right: 'Nhiệt bị tản quá nhanh gây mối hàn lạnh (Cold Joint) hoặc lệch linh kiện (Tombstoning)' },
        { left: 'Thiếu Acid Trap / Góc nhọn < 90° hoặc khe đồng < 0.1 mm', right: 'Dung dịch ăn mòn đọng lại gây đứt mạch hoặc ngắn mạch khi gia công' },
        { left: 'Đặt tụ ESD/TVS ở cạnh chân MCU thay vì sát cổng kết nối USB/CAN', right: 'Xung phóng tĩnh điện đi sâu vào PCB và ghép nhiễu sang các mạch lân cận trước khi bị kẹp' }
      ],
      derivation: [
        'Via-in-Pad chỉ dùng cho BGA mật độ cao khi có đặt quy trình Filled & Capped (IPC-4761 Type VII) tốn chi phí cao; với SMD thường phải kéo ngắn (dog-bone) ra ngoài pad.',
        'Thermal Relief (4 chấu nan hoa) cân bằng giữa khả năng dẫn dòng và giữ nhiệt khi hàn reflow/hàn tay.',
        'Theo TI SLVA680, linh kiện bảo vệ ESD phải là phần tử ĐẦU TIÊN dòng xung gặp ngay sát connector, có đường nối thẳng xuống GND plane qua nhiều via ngắn.'
      ],
      ref: 'IPC-A-610 · IPC-2221 · TI SLVA680'
    },

    // ── TYPE 6: IELTS MULTI-TYPE ACADEMIC EXERCISES (NO SIMPLE MCQ ONLY!) ──
    {
      id: 'ielts-01',
      academy: 'english',
      domain: 'IELTS Reading · TFNG & Paraphrase',
      type: 'ielts-tfng',
      difficulty: 'Intermediate',
      title: 'Phân biệt TRUE / FALSE / NOT GIVEN theo bằng chứng & phạm vi khẳng định',
      passage: 'Although lithium-ion batteries have dominated portable electronics since the early 1990s, their reliance on cobalt—largely mined under ethically contested conditions—has accelerated research into sodium-ion alternatives. While early sodium-ion prototypes suffered from markedly lower energy density, recent cathode breakthroughs have narrowed this gap enough to make them commercially viable for stationary grid storage, though not yet for long-range passenger aircraft.',
      statement: 'Recent advances have enabled sodium-ion batteries to replace lithium-ion cells in long-distance commercial airplanes.',
      correctAnswer: 'FALSE',
      evidenceQuote: '...make them commercially viable for stationary grid storage, though not yet for long-range passenger aircraft.',
      paraphraseMap: 'long-distance commercial airplanes ↔ long-range passenger aircraft; replace/enabled ↔ commercially viable (nhưng đoạn văn phủ định trực tiếp bằng "though not yet").',
      derivation: [
        'Đáp án: FALSE (Mâu thuẫn trực tiếp với bài đọc).',
        'Cụm "though not yet for long-range passenger aircraft" trực tiếp bác bỏ mệnh đề "enabled ... in long-distance commercial airplanes".',
        'Bẫy thường gặp: Thấy cụm "recent cathode breakthroughs" rồi vội chọn TRUE mà không đọc hết vế nhượng bộ "though not yet" ở cuối câu!'
      ],
      ref: 'IELTS Academic Reading Official Question Types (IELTS.org)'
    },
    {
      id: 'ielts-02',
      academy: 'english',
      domain: 'IELTS Reading · TFNG vs NOT GIVEN Trap',
      type: 'ielts-tfng',
      difficulty: 'Upper Intermediate',
      title: 'Nhận diện bẫy NOT GIVEN (Thiếu thông tin so sánh chi phí)',
      passage: 'Cities that expanded dedicated bicycle lanes between 2015 and 2023 recorded a measurable decline in commuter car journeys within central districts. Urban planners noted that protected kerbs encouraged far more first-time riders than painted road markings alone.',
      statement: 'Building protected kerbs for cycle lanes costs more than twice as much as painting road markings.',
      correctAnswer: 'NOT GIVEN',
      evidenceQuote: 'Đoạn văn chỉ so sánh hiệu quả thu hút người đạp xe mới ("encouraged far more first-time riders"), KHÔNG hề đề cập đến chi phí xây dựng.',
      paraphraseMap: 'protected kerbs & painted road markings có xuất hiện, nhưng "costs more than twice as much" hoàn toàn vắng mặt.',
      derivation: [
        'Đáp án: NOT GIVEN.',
        'Dù ngoài đời ai cũng đoán xây dải phân cách cứng đắt hơn sơn vạch đường, trong IELTS Reading TUYỆT ĐỐI không dùng kiến thức nền ngoài bài để chọn TRUE.',
        'Quy tắc kiểm chứng: Bài đọc không chứng minh được câu đề bài ĐÚNG, cũng không chứng minh được câu phủ định của nó ĐÚNG → 100% NOT GIVEN.'
      ],
      ref: 'Cambridge IELTS Academic Reading Strategy · British Council'
    },
    {
      id: 'ielts-03',
      academy: 'english',
      domain: 'IELTS Writing · Nominalization & Collocation',
      type: 'fill',
      difficulty: 'Upper Intermediate',
      title: 'Chuyển đổi sang văn phong học thuật Band 7.5–8.0 (Nominalization)',
      prompt: 'Điền MỘT từ học thuật chính xác vào chỗ trống để nâng cấp câu Band 6 ("Because cities are growing rapidly, housing has become very expensive") thành câu Band 8:\n\n"Rapid urban _____ has driven housing costs sharply upward across metropolitan regions."',
      acceptedAnswers: ['expansion', 'growth', 'sprawl', 'development'],
      derivation: [
        'Đáp án chuẩn nhất: `expansion` hoặc `growth` (cũng chấp nhận `sprawl` / `development`).',
        'Kỹ thuật Nominalization (Danh từ hóa): Biến cả mệnh đề nguyên nhân "Because cities are growing rapidly" thành cụm danh từ làm chủ ngữ súc tích "Rapid urban expansion".',
        'Tác dụng lên điểm IELTS: Nâng đồng thời tiêu chí Lexical Resource (collocation `urban expansion`, `driven ... sharply upward`) và Grammatical Range.'
      ],
      ref: 'IELTS Writing Band 8 Descriptors · Cambridge Academic Writing'
    },
    {
      id: 'ielts-04',
      academy: 'english',
      domain: 'IELTS Grammar · Matching Academic Functions',
      type: 'matching',
      difficulty: 'Intermediate',
      title: 'Ghép cấu trúc ngữ pháp học thuật với chức năng lập luận Writing Task 2',
      pairs: [
        { left: 'Admittedly, X may pose short-term risks; nevertheless, ...', right: 'Thừa nhận phản biện một phần rồi bẻ lái bảo vệ luận điểm chính (Concession)' },
        { left: 'Tend to / Appears to / May disproportionately affect', right: 'Diễn đạt thận trọng học thuật, tránh khẳng định cực đoan (Hedging)' },
        { left: 'Not only does this policy curb emissions, but it also ...', right: 'Đảo ngữ nhấn mạnh đồng thời 2 tác động tích cực (Inversion)' },
        { left: 'Accounting for nearly 40% of total output, solar power ...', right: 'Mệnh đề phân từ rút gọn mở đầu câu mô tả số liệu Task 1' }
      ],
      derivation: [
        'Kết hợp linh hoạt 4 chức năng này giúp bài viết đạt độ đa dạng cấu trúc tự nhiên (GRA Band 7.5–8.0+) thay vì lặp lại mãi cấu trúc "Firstly,... Secondly,...".'
      ],
      ref: 'Martin Hewings — Advanced Grammar in Use · IELTS Writing Criteria'
    },
    {
      id: 'ielts-05',
      academy: 'english',
      domain: 'IELTS Writing & Speaking · Examiner Rubric Assessment',
      type: 'rubric',
      difficulty: 'Advanced',
      title: 'Tự viết & Chấm bài đoạn phản biện Writing Task 2 theo 4 Tiêu chí Chính thức',
      prompt: 'Đề bài: "Some people believe governments should fund pure scientific research with no immediate commercial benefit, while others argue funding should prioritize practical engineering solutions. Discuss both views and give your opinion."\n\nHãy viết 1 đoạn thân bài (90–130 từ) phân tích lợi ích của nghiên cứu khoa học cơ bản, sau đó tự đối chiếu trung thực từng tiêu chí của giám khảo bên dưới:',
      minWords: 70,
      rubricItems: [
        { code: 'TR', label: 'Task Response: Có 1 luận điểm trung tâm rõ ràng + giải thích cơ chế + ví dụ cụ thể (không lan man, không sáo rỗng).' },
        { code: 'CC', label: 'Coherence & Cohesion: Các câu liên kết bằng mạch ý (reference words: this, such breakthroughs, consequently) thay vì nhồi từ nối máy móc.' },
        { code: 'LR', label: 'Lexical Resource: Dùng đúng collocations học thuật (e.g., foundational breakthroughs, commercial viability, long-term dividends) và không lặp từ khóa đề bài.' },
        { code: 'GRA', label: 'Grammatical Range & Accuracy: Ít nhất 2 câu phức/phân từ/nhượng bộ và hầu như sạch lỗi mạo từ (a/an/the), số ít/số nhiều, chia thì.' }
      ],
      modelAnswer: 'Proponents of publicly funded basic research rightly point out that transformative technologies rarely emerge from short-term commercial mandates alone. Because private enterprises are accountable to quarterly profit targets, they tend to underinvest in speculative enquiries whose applications may take decades to materialize. Foundational work in quantum mechanics and semiconductor physics, for instance, initially appeared purely theoretical, yet ultimately laid the groundwork for modern microprocessors and medical imaging. Consequently, sustained state backing acts as an irreplaceable catalyst for long-term economic resilience rather than a wasteful diversion of public funds.',
      derivation: [
        'Lưu ý đánh giá thực tế: Nền tảng không tự gán Band 8.0 chỉ vì bạn đã bấm nút lưu. Hãy so sánh trực tiếp cấu trúc câu, độ chính xác từ vựng và các lỗi ngữ pháp nhỏ giữa bài bạn viết với bài mẫu chú thích.'
      ],
      ref: 'IELTS.org Official Writing Task 2 Band Descriptors'
    },

    // ── BATCH 4 (P0): 8 NEW TARGETED EMBEDDED & PCB REASONING EXERCISES (L3–L7) ──
    {
      id: 'calc-09',
      academy: 'embedded',
      domain: 'UART & STM32 Registers',
      type: 'calculation',
      cognitiveLevel: 'L3',
      difficulty: 'Intermediate',
      title: 'Tính giá trị thanh ghi USART_BRR (Decimal) ở chế độ OVER8 (RM0090 §30.3.4)',
      prompt: 'Trên STM32F407 (`f_PCLK1 = 42 MHz`), cần cấu hình USART2 ở `115200 bps` với `OVER8 = 1` (oversampling 8×). Biết `USARTDIV = 42,000,000 / (8 × 115,200) = 45.5729`, `Mantissa = 45`, `Fraction = round(0.5729 × 8) = 5`, và theo RM0090 §30.3.4 thì `BRR = (Mantissa << 4) | (Fraction & 0x07)` (bit 3 = 0). Tính giá trị thập phân nạp vào thanh ghi `USART_BRR` (`0x2D5`).',
      formulaOptions: [
        'BRR = (Mantissa << 4) | (Fraction & 0x07)  [bit 3 = 0]',
        'BRR = round(USARTDIV × 8)',
        'BRR = (Mantissa << 3) | Fraction',
        'BRR = f_PCLK1 / baud'
      ],
      correctFormulaIdx: 0,
      expectedValue: 725,
      tolerancePct: 0.5,
      unit: '(0x2D5)',
      hint: 'Mantissa = 45 → 45 × 16 = 720 (0x2D0). Cộng Fraction = 5 → 720 + 5 = 725 (0x2D5).',
      commonWrongApproaches: 'Dùng công thức gộp `round(45.5729 × 8) = 365 (0x16D)` làm sai hoàn toàn vị trí bit Mantissa ở [15:4] của phần cứng STM32 OVER8!',
      derivation: [
        'USARTDIV = 42,000,000 / (8 × 115,200) = 45.5729.',
        'DIV_Mantissa = 45 = 0x2D (đặt ở bits [15:4] → 45 × 16 = 720 = 0x2D0).',
        'DIV_Fraction = round(0.5729 × 8) = 5 (đặt ở bits [2:0]; bit [3] BẮT BUỘC = 0).',
        'BRR = 720 + 5 = 725 = 0x02D5. Tốc độ thực = 42e6 / (8 × 45.625) = 115,068.5 bps (sai số −0.114%).'
      ],
      ref: 'ST RM0090 §30.3.4 Fractional baud rate generation'
    },
    {
      id: 'calc-10',
      academy: 'pcb',
      domain: 'MCU Hardware & Oscillators',
      type: 'calculation',
      cognitiveLevel: 'L3',
      difficulty: 'Intermediate',
      title: 'Tính tụ tải thạch anh C1 = C2 theo chuẩn ST AN2867 (Pierce Oscillator)',
      prompt: 'Chọn thạch anh HSE `8 MHz` cho STM32F407 có điện dung tải danh định trong datasheet `C_L = 12 pF`. Giả sử tổng điện dung ký sinh của chân MCU + đường PCB là `C_stray = 4 pF`. Tính giá trị tụ tải `C1 = C2` (loại C0G/NP0, đơn vị pF).',
      formulaOptions: [
        'C1 = C2 = C_L − C_stray',
        'C1 = C2 = 2 × (C_L − C_stray)',
        'C1 = C2 = (C_L + C_stray) / 2',
        'C1 = C2 = C_L'
      ],
      correctFormulaIdx: 1,
      expectedValue: 16,
      tolerancePct: 5,
      unit: 'pF',
      hint: 'Hai tụ C1 và C2 mắc nối tiếp nhau qua GND nên điện dung tương đương là C1/2. Do đó C_L = C1/2 + C_stray.',
      commonWrongApproaches: 'Chọn C1 = C2 = C_L = 12 pF (quên nhân 2 do mắc nối tiếp qua GND) làm lệch tần số thạch anh và giảm Gain Margin.',
      derivation: [
        'Công thức chuẩn ST AN2867: C_L = (C1 × C2)/(C1 + C2) + C_stray = C1/2 + C_stray.',
        'Suy ra C1 = C2 = 2 × (12 − 4) = 16 pF (chọn chuẩn E12 gần nhất 15 pF hoặc 16 pF loại C0G/NP0).'
      ],
      ref: 'ST AN2867 — Oscillator design guide for STM32 MCUs'
    },
    {
      id: 'calc-11',
      academy: 'pcb',
      domain: 'Signal Integrity (High-Speed)',
      type: 'calculation',
      cognitiveLevel: 'L3',
      difficulty: 'Upper Intermediate',
      title: 'Tính chiều dài dây tới hạn L_crit phân tách mạch thường vs Đường truyền High-Speed',
      prompt: 'Chân SPI SCK cấu hình `VERY_HIGH_SPEED` có thời gian sườn lên `t_r = 1.5 ns`, đi trên đường microstrip FR-4 có độ trễ lan truyền `t_pd = 6.0 ps/mm`. Tính chiều dài tới hạn `L_crit = t_r / (6 × t_pd)` (đơn vị mm) — ngưỡng vượt quá cần điện trở series termination.',
      formulaOptions: [
        'L_crit = t_r / (6 × t_pd)',
        'L_crit = 6 × t_r × t_pd',
        'L_crit = f_clk / t_pd',
        'L_crit = t_r / t_pd'
      ],
      correctFormulaIdx: 0,
      expectedValue: 41.7,
      tolerancePct: 4,
      unit: 'mm',
      hint: 'Đổi t_r = 1.5 ns = 1500 ps, rồi tính 1500 / (6 × 6.0).',
      commonWrongApproaches: 'Dùng tần số clock (vd 1 MHz) thay vì thời gian sườn `t_r` (1.5 ns) dẫn đến đánh giá sai hoàn toàn mức độ phản xạ sóng.',
      derivation: [
        'Đổi đơn vị: t_r = 1.5 ns = 1500 ps.',
        'L_crit = 1500 ps / (6 × 6.0 ps/mm) = 1500 / 36 ≈ 41.7 mm.',
        'Nếu dây SPI SCK dài > 42 mm, đặt điện trở 22–33 Ω ngay sát chân phát (Source) hoặc giảm GPIO_OSPEEDR!'
      ],
      ref: 'Howard Johnson — High-Speed Digital Design; Eric Bogatin'
    },
    {
      id: 'calc-12',
      academy: 'pcb',
      domain: 'Power Integrity (PDN)',
      type: 'calculation',
      cognitiveLevel: 'L3',
      difficulty: 'Upper Intermediate',
      title: 'Tính trở kháng mục tiêu mạng nguồn PDN Z_target (mΩ)',
      prompt: 'Ray nguồn `V_DD = 3.3 V` cấp cho STM32F407 yêu cầu độ sụt áp tức thời không vượt quá `±3%` khi dòng tải chuyển mạch đột ngột nhảy bậc `ΔI_max = 0.6 A`. Tính trở kháng mục tiêu tối đa `Z_target` (đơn vị mΩ).',
      formulaOptions: [
        'Z_target = (V_DD × %ripple) / ΔI_max',
        'Z_target = V_DD / ΔI_max',
        'Z_target = ΔI_max / (V_DD × %ripple)',
        'Z_target = V_DD × ΔI_max'
      ],
      correctFormulaIdx: 0,
      expectedValue: 165,
      tolerancePct: 3,
      unit: 'mΩ',
      hint: 'ΔV_max = 3.3 × 0.03 = 0.099 V = 99 mV. Chia 99 mV cho 0.6 A.',
      commonWrongApproaches: 'Chia cho dòng trung bình tĩnh thay vì bước nhảy dòng tức thời ΔI_max, hoặc quên đổi từ Ω sang mΩ.',
      derivation: [
        'ΔV_max = 3.3 V × 3% = 0.099 V = 99 mV.',
        'Z_target = 99 mV / 0.6 A = 165 mΩ (0.165 Ω).',
        'Mọi tụ decoupling (L_mount) và cặp mặt phẳng Power/GND phải giữ |Z_PDN(f)| < 165 mΩ trên toàn dải tần hoạt động.'
      ],
      ref: 'Eric Bogatin — Signal and Power Integrity Simplified'
    },
    {
      id: 'code-06',
      academy: 'embedded',
      domain: 'Sensor Interfacing (VL53L0X)',
      type: 'code',
      codeKind: 'bug',
      cognitiveLevel: 'L6',
      difficulty: 'Intermediate',
      title: 'Chẩn đoán xung đột địa chỉ khi gắn 2 cảm biến VL53L0X chung 1 bus I2C',
      prompt: 'Bo mạch gắn 2 cảm biến ToF `VL53L0X` (mặc định đều dùng địa chỉ 7-bit `0x29`) chung 1 bus I2C1, cả hai chân `XSHUT` đều nối cứng lên `3.3 V`. Khi chạy code đổi địa chỉ, cả 2 cảm biến báo lỗi NACK hoặc trả giá trị rác. Nguyên nhân & cách sửa đúng là gì?',
      code: `// Đoạn code lỗi khi cả 2 chân XSHUT đều nối cứng VCC:
vl53_set_addr(I2C1, 0x29, 0x30); // Mong đổi cảm biến #1 sang 0x30
vl53_init(I2C1, 0x30);
vl53_init(I2C1, 0x29);           // Lỗi! Không còn cảm biến nào ở 0x29!`,
      options: [
        'Cả 2 cảm biến đều nghe lệnh tại 0x29 và cùng đổi sang 0x30 → phải nối từng chân XSHUT vào GPIO riêng, giữ cả 2 LOW rồi bật từng chip một để gán địa chỉ riêng',
        'VL53L0X chỉ hỗ trợ giao tiếp SPI khi dùng từ 2 cảm biến trở lên',
        'Chỉ cần đổi điện trở pull-up I2C từ 4.7 kΩ sang 10 kΩ',
        'Địa chỉ 0x30 bị cấm trong chuẩn I2C 7-bit'
      ],
      correctOptionIdx: 0,
      commonWrongApproaches: 'Nối cứng XSHUT lên VCC vì tưởng VL53L0X lưu địa chỉ vào EEPROM vĩnh viễn (thực tế địa chỉ lưu trong RAM và mất mỗi khi mất nguồn!).',
      derivation: [
        'Mọi VL53L0X khi cấp điện đều khởi động ở địa chỉ 7-bit `0x29`.',
        'Nếu cả 2 cùng bật (`XSHUT = HIGH`), gói lệnh đổi địa chỉ gửi tới `0x29` sẽ khiến CẢ HAI đồng thời đổi sang `0x30` → tiếp tục xung đột!',
        'Chuẩn ST AN4846: kéo tất cả `XSHUT = LOW` (≥ 2 ms) → nhả `XSHUT_1 = HIGH`, chờ 1.5 ms, ghi `0x30` vào reg `0x8A` → nhả `XSHUT_2 = HIGH` (giữ `0x29` hoặc đổi `0x31`).'
      ],
      ref: 'ST VL53L0X Datasheet (DocID029104) · ST AN4846'
    },
    {
      id: 'code-07',
      academy: 'embedded',
      domain: 'SPI + DMA Firmware',
      type: 'code',
      codeKind: 'bug',
      cognitiveLevel: 'L6',
      difficulty: 'Upper Intermediate',
      title: 'Tìm lỗi mất 1–2 byte cuối khi truyền màn hình TFT bằng SPI + DMA TX',
      prompt: 'Quan sát hàm callback ngắt DMA TX dưới đây. Màn hình TFT thỉnh thoảng bị lệch màu hoặc mất pixel cuối của dòng truyền. Vì sao?',
      code: `void DMA2_Stream3_IRQHandler(void) {
  if (DMA2->LISR & DMA_LISR_TCIF3) {
    DMA2->LIFCR = DMA_LIFCR_CTCIF3;
    TFT_CS_HIGH(); // <-- Nhả Chip Select ngay khi DMA báo xong!
  }
}`,
      options: [
        'Cờ DMA TC bật khi byte cuối mới vừa nạp vào SPI->DR, còn Shift Register vẫn đang phát bit ra MOSI (`SPI_SR_BSY == 1`) → nhả CS sớm cắt cụt byte cuối; phải chờ `BSY == 0` trước khi `TFT_CS_HIGH()`',
        'Phải xóa cờ bằng `DMA2->LIFCR |= DMA_LIFCR_CTCIF3` thay vì phép gán `=`',
        'SPI không thể truyền quá 64 byte bằng DMA',
        'Chân CS phải giữ mức HIGH suốt quá trình truyền SPI'
      ],
      correctOptionIdx: 0,
      commonWrongApproaches: 'Nhầm lẫn thời điểm DMA nạp xong dữ liệu vào thanh ghi đệm SPI (`DMA_TC`) với thời điểm bit cuối cùng đã thực sự rời khỏi chân MOSI (`SPI_SR_BSY == 0`).',
      derivation: [
        'DMA chỉ đẩy byte cuối từ SRAM vào TX FIFO / `SPI->DR` rồi bật cờ `TCIF` ngay.',
        'Lúc đó SPI vẫn mất thêm 8–16 chu kỳ SCK để dịch byte cuối ra dây. Nhả `CS` HIGH làm Slave hủy byte đang dở.',
        'Sửa chuẩn: đợi `while (SPI1->SR & SPI_SR_BSY);` (hoặc dùng `HAL_SPI_TxCpltCallback` đã tích hợp chờ BSY) rồi mới `TFT_CS_HIGH()`.'
      ],
      ref: 'ST RM0090 §28.3.8 SPI Disabling & DMA Procedure'
    },
    {
      id: 'ckt-05',
      academy: 'pcb',
      domain: 'Power Electronics Design Trade-off',
      type: 'circuit',
      cognitiveLevel: 'L7',
      difficulty: 'Upper Intermediate',
      title: 'Quyết định kiến trúc nguồn 2S LiPo (8.4 V) → 3.3 V / 400 mA cho Capstone Dashboard',
      prompt: 'Bo Capstone chạy pin 2S LiPo đầy `8.4 V`, tải hệ thống (STM32F407 + SPI TFT + JDY-23A BLE) tiêu thụ liên tục `400 mA` ở `3.3 V`, nhiệt độ môi trường `T_a = 35 °C`. Phương án thiết kế nguồn nào đạt chuẩn kỹ thuật?',
      options: [
        'Dùng Buck Converter đồng bộ hạ `8.4 V → 3.3 V` (hiệu suất ~90%, tỏa nhiệt chỉ ~0.15 W) + lọc Ferrite cho nhánh VDDA; KHÔNG dùng LDO AMS1117 đơn lẻ vì LDO sẽ tỏa `(8.4−3.3)×0.4 = 2.04 W` vượt quá giới hạn nhiệt `T_j > 180 °C`',
        'Dùng trực tiếp 1 LDO AMS1117-3.3 vỏ SOT-223 vì datasheet ghi dòng tối đa 1 A',
        'Mắc nối tiếp 7 diode 1N4007 để hạ áp từ 8.4 V xuống 3.3 V cho rẻ và sạch nhiễu',
        'Cấp thẳng 8.4 V vào chân VDD của STM32F407 rồi bật bộ ổn áp nội VCAP'
      ],
      correctOptionIdx: 0,
      commonWrongApproaches: 'Chỉ nhìn thông số `I_max = 1 A` của AMS1117 mà bỏ qua tổn hao tuyến tính `P = (V_in − V_out) × I_out = 2.04 W` và `R_θJA ≈ 70–90 °C/W`.',
      derivation: [
        'Tổn hao nếu dùng LDO: P_LDO = (8.4 − 3.3) × 0.4 = 2.04 W → với R_θJA ≈ 85 °C/W trên PCB nhỏ, T_j ≈ 35 + 173 = 208 °C (> T_j_max = 125 °C → tự ngắt nhiệt liên tục!).',
        'Dùng Buck đồng bộ (η ≈ 90%): P_out = 3.3 × 0.4 = 1.32 W → P_loss ≈ 1.32 × (1/0.9 − 1) ≈ 0.147 W → ΔT chỉ ~8 °C, đồng thời kéo dài thời lượng pin 2S LiPo gấp > 2.2 lần!'
      ],
      ref: 'TI SLVA118A (LDO Thermal Calculations) · TI SLVA477B'
    },
    {
      id: 'ckt-06',
      academy: 'pcb',
      domain: 'Protection Circuits & Bring-Up',
      type: 'circuit',
      cognitiveLevel: 'L6',
      difficulty: 'Intermediate',
      title: 'Phát hiện lỗi đấu ngược chiều P-MOSFET chống ngược cực ở ngõ vào 2S LiPo',
      prompt: 'Một mạch bảo vệ ngược cực dùng P-MOSFET gắn giữa cực dương pin 2S LiPo (`+VBAT`) và ngõ vào mạch nguồn (`+V_SYS`), Gate kéo xuống GND qua `100 kΩ`. Khi vô tình cắm ngược pin (`−8.4 V`), mạch nguồn vẫn bị cấp điện ngược và bốc khói! Nguyên nhân phần cứng phổ biến nhất là gì?',
      options: [
        'Đấu nhầm Source về phía Pin và Drain về phía Tải (giống khóa tải thông thường) → Body Diode bên trong P-MOSFET dẫn thuận khi cắm ngược cực! Chuẩn chống ngược cực phải nối Drain về phía Pin, Source về phía Tải',
        'Do điện trở kéo Gate xuống GND 100 kΩ quá nhỏ',
        'P-MOSFET không bao giờ dùng được cho bảo vệ ngược cực mà bắt buộc dùng N-MOSFET ở dây dương',
        'Do pin 2S LiPo 8.4 V nhỏ hơn ngưỡng dẫn của mọi P-MOSFET'
      ],
      correctOptionIdx: 0,
      commonWrongApproaches: 'Nối Source của P-MOSFET vào `+VBAT` theo thói quen vẽ khóa tải High-Side Switch, quên mất chiều Body Diode (D → S trên P-MOSFET) sẽ dẫn thẳng khi đảo cực nguồn!',
      derivation: [
        'Trên P-MOSFET, Body Diode hướng từ Drain (Anode) sang Source (Cathode).',
        'Đấu đúng chống ngược cực: **Drain nối `+VBAT`**, **Source nối `+V_SYS`**. Khi cắm đúng cực (+8.4 V): Body Diode dẫn trước đưa Source lên ~7.7 V → V_GS = −7.7 V < V_GS(th) → kênh P mở hoàn toàn (tổn hao I²R rất nhỏ).',
        'Khi cắm ngược cực (−8.4 V): Body Diode phân cực ngược (khóa) và V_GS ≥ 0 → MOSFET ngắt tuyệt đối, bảo vệ 100% mạch phía sau!'
      ],
      ref: 'TI SLVA139 (Reverse Current/Battery Protection Circuits)'
    }
  ];

  // Auto-tag all 30 exercises with cognitiveLevel (L1–L7) and ensure commonWrongApproaches exists
  const LEVEL_BY_ID = {
    'calc-01': 'L3', 'calc-02': 'L3', 'calc-03': 'L3', 'calc-04': 'L3',
    'calc-05': 'L3', 'calc-06': 'L3', 'calc-07': 'L3', 'calc-08': 'L3',
    'code-01': 'L4', 'code-02': 'L6', 'code-03': 'L6', 'code-04': 'L5', 'code-05': 'L6',
    'ckt-01': 'L6', 'ckt-02': 'L4', 'ckt-03': 'L6', 'ckt-04': 'L4',
    'ielts-01': 'L4', 'ielts-02': 'L4', 'ielts-03': 'L5', 'ielts-04': 'L2', 'ielts-05': 'L7'
  };
  EXERCISES.forEach((ex) => {
    if (!ex.cognitiveLevel) ex.cognitiveLevel = LEVEL_BY_ID[ex.id] || 'L4';
    if (!ex.commonWrongApproaches) {
      ex.commonWrongApproaches = ex.hint
        ? `Bỏ qua điều kiện biên hoặc quên đổi đơn vị chuẩn trước khi thay vào công thức (${ex.hint.slice(0, 90)}).`
        : 'Chọn đáp án theo cảm tính thay vì đối chiếu trực tiếp bằng chứng kỹ thuật / công thức gốc.';
    }
  });

  window.LexiApp.ACADEMY_EXERCISES = {
    difficultyLevels: DIFFICULTY_LEVELS,
    items: EXERCISES
  };
})();
