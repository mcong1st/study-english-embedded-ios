window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   Study Master Academy v2.1 — Batch 2 (P0)
   1. Unified Mastery Graph for ALL 70 Embedded Lessons & ALL 12 PCB Levels
      (Measurable Learning Objectives, Prerequisites, Engineering Checklists,
       Graded L2–L7 Check Exercises with Detailed Solutions & Common Wrong
       Approaches, and Direct Cross-Links to Calculators, Debugging, Projects
       & Engineering English).
   2. In-Memory Textbook Deepening for the 10 Thin Grade C Embedded Lessons
      (e5-l3, e3-l10, e2-l15, e4-l4, e4-l5, e4-l6, e5-l6, b2-l8, b2-l9, b2-l11)
      + Dedicated VL53L0X / MPU6050 Sensor Integration Module (on e2-l8)
      + PCB Circuit/Power/SI/Bring-up Gap Closers (on pcb-l1, l6, l7, l12).
   All technical values verified against ST RM0090, AN2834, AN2867, AN4839,
   VL53L0X Datasheet (DocID029104), MPU-6050 Register Map, TI SLVA477/SLVA680,
   NXP UM10204, IPC-2221B/2152, and FreeRTOS Official Documentation.
   ========================================================================== */
(function () {
  // 1. Specific high-priority mastery overrides for core P0 lessons & all 12 PCB levels
  const SPECIFIC_MASTERY = {
    // --- EMBEDDED E1 ---
    'e1-l1': {
      learningObjectives: [
        'Áp dụng định luật Ohm và KVL/KCL để tính dòng rẽ nhánh, điện áp nút và công suất tỏa nhiệt (I²R) của điện trở phân áp.',
        'Tính tần số cắt f_c = 1/(2πRC) và hằng số thời gian τ = RC của mạch lọc thông thấp RC bậc 1.',
        'Đánh giá sai số tải (loading error) khi nối cầu phân áp vào chân ADC có trở kháng nguồn hữu hạn.'
      ],
      prerequisites: [],
      relatedCalcs: ['ohms-law', 'voltage-divider', 'rc-filter', 'led-resistor'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-l1', 'proj-i-02-voltmeter'],
      relatedEngTech: ['ee-10-adc', 'ee-12-power'],
      engineeringChecklist: [
        'Đã kiểm tra công suất tỏa nhiệt P = V²/R ≤ 50% công suất định mức (derating) của điện trở chưa?',
        'Đã tính trở kháng tương đương Thévenin R_th = R1 || R2 so với giới hạn R_AIN của ADC chưa?',
        'Đã kiểm tra đơn vị (kΩ, µF, mA, mW) nhất quán ở mọi bước tính chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Một cầu phân áp đo áp pin 2S LiPo (tối đa 8.4 V) về chân ADC 3.3 V dùng R1 = 20 kΩ (trên) và R2 = 10 kΩ (dưới). Hỏi V_out tại 8.4 V và trở kháng tương đương Thévenin R_th nhìn từ chân ADC là bao nhiêu?',
        options: [
          'V_out = 2.80 V; R_th = 6.67 kΩ (an toàn cho ADC STM32 với tụ lọc song song C_f ≥ 10 nF)',
          'V_out = 2.80 V; R_th = 30.0 kΩ (luôn cần Buffer Op-Amp)',
          'V_out = 4.20 V; R_th = 10.0 kΩ (vượt 3.3 V gây hỏng chân MCU)',
          'V_out = 2.80 V; R_th = 20.0 kΩ'
        ],
        correctIndex: 0,
        detailedSolution: '1) V_out = V_in × R2 / (R1 + R2) = 8.4 × 10 / (20 + 10) = 2.80 V (< 3.3 V, còn biên dự phòng 0.5 V).\n2) Trở kháng Thévenin khi ngắn mạch nguồn V_in về GND là R1 song song R2: R_th = (20 × 10) / (20 + 10) = 6.67 kΩ.\n3) Theo ST AN2834, với R_th = 6.67 kΩ và tụ lọc song song C_f = 10 nF–100 nF + thời gian lấy mẫu (Sampling Time) đủ dài, ADC 12-bit STM32 nạp đủ tụ S/H dưới ±0.5 LSB.',
        commonWrongApproach: 'Cộng nối tiếp R1 + R2 = 30 kΩ thay vì tính song song R1 || R2 khi tìm trở kháng Thévenin R_th.',
        sourceRef: 'ST AN2834 (How to get the best ADC accuracy in STM32)'
      }
    },
    'e1-l3': {
      learningObjectives: [
        'Phân biệt vùng tuyến tính (ohmic) và vùng bão hòa khi dùng MOSFET làm khóa đóng cắt tải công suất.',
        'Tính tổn hao dẫn P_cond = I² × R_DS(on, hot) và tổn hao chuyển mạch P_sw = 0.5 × V × I × (t_r + t_f) × f_sw.',
        'Chọn MOSFET logic-level có V_GS(th) và R_DS(on) được đặc tả rõ tại V_GS = 3.3 V hoặc 4.5 V thay vì nhìn mỗi V_GS(th).'
      ],
      prerequisites: ['e1-l1', 'e1-l2'],
      relatedCalcs: ['mosfet-loss', 'power-calc'],
      relatedDebug: ['dbg-06-timer-2x'],
      relatedProjects: ['proj-b-03-pwm', 'proj-i-04-motor', 'proj-l4-capstone'],
      relatedEngTech: ['ee-12-power'],
      engineeringChecklist: [
        'Đã kiểm tra datasheet có dòng R_DS(on) đo tại đúng V_GS từ mạch lái (3.3 V hay 5 V / 10 V) chưa?',
        'Đã nhân hệ số tăng nhiệt độ (~1.4×–1.6× ở T_j = 100–125°C) cho R_DS(on) chưa?',
        'Đã gắn trở pull-down 10 kΩ–100 kΩ ở chân Gate để tải không tự bật khi MCU đang reset (Hi-Z) chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Một kỹ sư dùng chân GPIO STM32 (3.3 V) lái trực tiếp Gate của MOSFET IRF540N (V_GS(th) = 2–4 V, R_DS(on) chỉ đặc tả ở V_GS = 10 V) để đóng cắt động cơ 12 V / 3 A. Hiện tượng thực tế nào sẽ xảy ra?',
        options: [
          'MOSFET chỉ mở lửng ở vùng tuyến tính → R_DS(on) rất lớn, sụt áp V_DS cao, MOSFET nóng bỏng tay hoặc cháy ngay lập tức',
          'MOSFET đóng cắt hoàn toàn vì V_GPIO = 3.3 V > V_GS(th)_min = 2 V',
          'Động cơ quay nhanh hơn bình thường do dòng Gate nhỏ',
          'Chân GPIO STM32 bị đảo cực tính thành âm'
        ],
        correctIndex: 0,
        detailedSolution: 'V_GS(th) là ngưỡng MOSFET chỉ vừa bắt đầu dẫn vài trăm µA (ví dụ I_D = 250 µA), KHÔNG phải điện áp bão hòa hoàn toàn. IRF540N cần V_GS = 10 V mới đạt R_DS(on) = 44 mΩ. Lái bằng 3.3 V khiến MOSFET kẹt trong vùng tuyến tính với điện trở hàng ôm → P = I²R lên tới nhiều watt gây quá nhiệt. Giải pháp: chọn Logic-Level MOSFET (đặc tả R_DS(on) tại 2.5 V / 3.3 V như AO3400/IRLML2502 cho tải nhỏ) hoặc dùng IC Gate Driver (10–12 V).',
        commonWrongApproach: 'Nhầm lẫn V_GS(th) với điện áp mở bão hòa hoàn toàn của MOSFET.',
        sourceRef: 'Vishay IRF540N Datasheet; TI SLUA618A (Fundamentals of MOSFET and IGBT Gate Driver Circuits)'
      }
    },
    'e1-l5': {
      learningObjectives: [
        'Sử dụng chính xác các kiểu số nguyên cố định kích thước trong <stdint.h> (uint8_t, int16_t, uint32_t) để tránh lỗi khác biệt kiến trúc.',
        'Viết thành thạo các thao tác bitwise SET, CLEAR, TOGGLE, CHECK và trích xuất bitfield bằng mask + shift.',
        'Nhận diện và ngăn chặn lỗi Integer Promotion và Undefined Behavior khi dịch bit số có dấu hoặc dịch vượt độ rộng kiểu.'
      ],
      prerequisites: ['e1-l4'],
      relatedCalcs: ['ohms-law'],
      relatedDebug: ['dbg-08-buffer-overflow', 'dbg-10-rtos-stack'],
      relatedProjects: ['proj-l1', 'proj-b-02-button'],
      relatedEngTech: ['ee-01-mcu', 'ee-02-registers'],
      engineeringChecklist: [
        'Mọi hằng số mask dịch trái ≥ 16 bit đã có hậu tố `U` hoặc `UL` (vd `1UL << 31`) chưa?',
        'Đã dùng `uint32_t` cho toàn bộ biến thao tác thanh ghi thay vì `int` có dấu chưa?',
        'Khi ghi nhiều bit trong thanh ghi (ví dụ MODER 2-bit/chân), đã xóa mask cũ (`&= ~(0x3UL << pos)`) trước khi OR giá trị mới chưa?'
      ],
      gradedExercise: {
        level: 'L5',
        prompt: 'Trong C99 trên ARM Cortex-M (int 32-bit), biểu thức nào sau đây là AN TOÀN NHẤT (không gây Undefined Behavior) để bật bit 31 của thanh ghi `REG`?',
        options: [
          'REG |= (1UL << 31);',
          'REG |= (1 << 31);',
          'REG |= (1 << 32);',
          'REG = (1 << 31);'
        ],
        correctIndex: 0,
        detailedSolution: 'Trong C99/C11, hằng `1` có kiểu `int` có dấu (32-bit). Dịch trái `1 << 31` tràn vào bit dấu của signed int là Undefined Behavior (UB). Dịch `1 << 32` vượt quá độ rộng kiểu cũng là UB. Phép `REG = ...` ghi đè xóa sạch 31 bit còn lại. Do đó `REG |= (1UL << 31);` dùng hằng unsigned và toán tử OR giữ nguyên các bit khác là chuẩn MISRA-C.',
        commonWrongApproach: 'Viết `1 << 31` không có hậu tố `U`/`UL` khiến trình biên dịch tối ưu sai hoặc báo cảnh báo MISRA.',
        sourceRef: 'ISO/IEC 9899 (C99 §6.5.7 Bitwise shift operators); MISRA C:2012 Rule 10.1'
      }
    },
    'e1-l6': {
      learningObjectives: [
        'Ánh xạ địa chỉ thanh ghi phần cứng sang con trỏ `volatile uint32_t *` và giải thích chính xác trình biên dịch làm gì khi tối ưu `-O2`.',
        'Phân biệt rõ vai trò của `volatile` (chống compiler cache vào thanh ghi CPU) với tính nguyên tử (atomicity) và rào cản bộ nhớ (memory barrier).',
        'Áp dụng con trỏ hàm (function pointer) để xây dựng bảng chuyển trạng thái FSM hoặc callback driver tách lớp.'
      ],
      prerequisites: ['e1-l5'],
      relatedCalcs: [],
      relatedDebug: ['dbg-07-isr-volatile', 'dbg-09-hardfault'],
      relatedProjects: ['proj-b-02-button', 'proj-i-05-datalogger'],
      relatedEngTech: ['ee-02-registers', 'ee-03-interrupts'],
      engineeringChecklist: [
        'Mọi biến chia sẻ giữa ISR và main loop đã khai báo `volatile` chưa?',
        'Với biến kích thước lớn hơn bus hoặc phép đọc-sửa-ghi (`cnt++`), đã bảo vệ bằng critical section (`__disable_irq()` / atomic) chưa?',
        'Mọi con trỏ hàm callback trước khi gọi đã kiểm tra `if (cb != NULL)` chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Một biến toàn cục `volatile uint32_t rx_count = 0;` được tăng `rx_count++` trong ngắt UART và giảm `rx_count--` trong `main()`. Ở mức tối ưu `-O2`, mã này đã tuyệt đối an toàn khỏi Race Condition chưa?',
        options: [
          'Chưa — `volatile` chỉ ngăn compiler tối ưu hóa lần đọc/ghi, còn `rx_count--` gồm 3 lệnh LDR-SUB-STR không nguyên tử nên vẫn có thể bị ngắt xen giữa gây mất giá trị',
          'Đã tuyệt đối an toàn vì `volatile` tự khóa ngắt NVIC trong lúc cập nhật biến',
          'Đã an toàn vì `uint32_t` là kiểu 32-bit bằng đúng độ rộng bus ARM',
          'Chỉ mất an toàn nếu biến là `uint8_t`'
        ],
        correctIndex: 0,
        detailedSolution: 'Trên ARM Cortex-M (kiến trúc Load-Store), `rx_count--` biên dịch thành 3 lệnh riêng: `LDR` (đọc từ RAM) → `SUBS` (trừ 1 trong thanh ghi R0) → `STR` (ghi lại RAM). Nếu ngắt UART xảy ra ngay sau `LDR`, ISR tăng `rx_count` trong RAM, sau đó `main()` thực thi `STR` ghi đè giá trị cũ khiến lần tăng của ISR bị mất (Lost Update). `volatile` KHÔNG tạo tính nguyên tử. Cần bảo vệ bằng Critical Section (tắt ngắt ngắn gọn) hoặc `LDREX`/`STREX` / C11 `_Atomic`.',
        commonWrongApproach: 'Tin rằng chỉ cần thêm `volatile` là đủ để tránh Race Condition cho phép Read-Modify-Write.',
        sourceRef: 'ARM Cortex-M3/M4 Generic User Guide (DUI0553A); Barr Group Embedded C Coding Standard'
      }
    },
    // --- EMBEDDED E2 ---
    'e2-l2': {
      learningObjectives: [
        'Tính chính xác tần số SYSCLK, HCLK, PCLK1, PCLK2 từ HSE và các bộ chia/nhân PLL (PLLM, PLLN, PLLP) trong STM32 RCC.',
        'Xác định đúng số Flash Wait States (FLASH_ACR_LATENCY) bắt buộc theo tần số HCLK và điện áp VDD trước khi chuyển nguồn xung sang PLL.',
        'Cấu hình mức ưu tiên Preempt Priority và Subpriority trong NVIC Priority Group để ngăn ngắt dài làm trễ ngắt thời gian thực.'
      ],
      prerequisites: ['e2-l1'],
      relatedCalcs: ['stm32-timer', 'uart-baud'],
      relatedDebug: ['dbg-06-timer-2x', 'dbg-07-isr-volatile'],
      relatedProjects: ['proj-b-02-button', 'proj-b-03-pwm'],
      relatedEngTech: ['ee-03-interrupts', 'ee-04-timers'],
      engineeringChecklist: [
        'Đã tăng `FLASH_ACR.LATENCY` TRƯỚC khi chuyển SYSCLK lên tần số cao chưa?',
        'Đã bật bit clock ngoại vi (`RCC->APB1ENR` / `APB2ENR` / `AHB1ENR`) trước khi ghi thanh ghi ngoại vi chưa?',
        'Với FreeRTOS, mọi ngắt gọi `...FromISR()` đã có mức số ưu tiên ≥ `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY` chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Trên STM32F407 (VDD = 3.3 V), khi chuyển SYSCLK từ HSI 16 MHz lên PLL 168 MHz mà QUÊN tăng `FLASH->ACR` Latency từ 0 WS lên 5 WS, điều gì xảy ra?',
        options: [
          'CPU đọc sai lệnh từ Flash ở tốc độ cao → treo ngay lập tức hoặc nhảy vào HardFault (BusFault/UsageFault)',
          'CPU tự động chạy chậm lại ở 30 MHz nhưng vẫn hoạt động bình thường',
          'Chỉ các ngoại vi APB1 chạy sai baudrate còn CPU không ảnh hưởng',
          'Flash tự động tăng Wait State bằng phần cứng sau 1 chu kỳ'
        ],
        correctIndex: 0,
        detailedSolution: 'Theo STM32F407 RM0090 §3.5.1 (Table 10), ở VDD = 2.7–3.6 V, bộ nhớ Flash chỉ đọc ổn định với 0 WS khi HCLK ≤ 30 MHz; tại 168 MHz bắt buộc 5 Wait States (`FLASH_ACR_LATENCY_5WS`). Quên cấu hình khiến CPU lấy sai opcode từ Flash, dẫn tới Undefined Instruction / HardFault ngay lập tức.',
        commonWrongApproach: 'Cấu hình PLL bật lên 168 MHz xong mới đặt Flash Latency ở dòng sau (lúc đó CPU đã crash trước khi kịp chạy dòng đặt Latency).',
        sourceRef: 'ST RM0090 §3.5.1 & §7 (RCC & Flash Latency)'
      }
    },
    'e2-l4': {
      learningObjectives: [
        'Tính chính xác bộ đôi PSC (Prescaler) và ARR (Auto-Reload Register) để tạo tần số ngắt/PWM mục tiêu với sai số tối thiểu.',
        'Tính độ phân giải thực tế của PWM theo ARR (`log2(ARR+1)` bit) và giá trị thanh ghi CCR theo Duty Cycle.',
        'Giải thích quy tắc nhân đôi xung Timer (`×2`) trên cây xung STM32 khi APB Prescaler ≠ 1.'
      ],
      prerequisites: ['e2-l2', 'e2-l3'],
      relatedCalcs: ['stm32-timer', 'pwm-calc'],
      relatedDebug: ['dbg-06-timer-2x'],
      relatedProjects: ['proj-b-03-pwm', 'proj-i-04-motor', 'proj-l4-capstone'],
      relatedEngTech: ['ee-04-timers', 'ee-11-pwm'],
      engineeringChecklist: [
        'Đã kiểm tra `f_TIM` trên sơ đồ Clock Tree (nếu APB prescaler > 1 thì `f_TIM = 2 × f_PCLK`) chưa?',
        'Đã trừ 1 khi ghi vào `PSC` và `ARR` (`f_out = f_TIM / ((PSC+1)*(ARR+1))`) chưa?',
        'Đã bật preload (`ARPE`, `OCxPE`) để thay đổi Duty/Period không gây glitch giữa chu kỳ PWM chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'STM32F407 có `PCLK1 = 42 MHz` (với `APB1 Prescaler = 4`, tức ≠ 1). TIM2 gắn trên APB1 cần xuất xung PWM tần số chính xác 20 kHz cho cầu H động cơ (để không kêu rít tai người). Nếu đặt `PSC = 0`, giá trị `ARR` đúng là bao nhiêu?',
        options: [
          'ARR = 4199 (vì f_TIM2 = 2 × PCLK1 = 84 MHz → 84,000,000 / 20,000 − 1 = 4199)',
          'ARR = 2099 (vì f_TIM2 = PCLK1 = 42 MHz)',
          'ARR = 4200 (quên trừ 1 theo quy ước thanh ghi 0-based)',
          'ARR = 8399'
        ],
        correctIndex: 0,
        detailedSolution: 'Theo ST RM0090 §7.2 (Clock tree), khi bộ chia APB1 ≠ 1 (`APB1 Prescaler = 4`), xung cấp vào Timer trên APB1 tự động nhân đôi: `f_TIM2 = 2 × 42 MHz = 84 MHz`. Với `PSC = 0`, số tick mỗi chu kỳ 20 kHz là `84,000,000 / 20,000 = 4200` tick → `ARR = 4200 − 1 = 4199`. Độ phân giải PWM đạt `log2(4200) ≈ 12.0 bit` (~0.024% mỗi bước).',
        commonWrongApproach: 'Dùng `f_TIM = 42 MHz` (bỏ quên hệ số ×2 của STM32 Clock Tree) khiến tần số PWM thực đo bằng Oscilloscope ra 40 kHz gấp đôi dự kiến.',
        sourceRef: 'ST RM0090 §7.2 Clock Tree & §18 General-purpose Timers'
      }
    },
    'e2-l5': {
      learningObjectives: [
        'Tính kích thước bước lượng tử 1 LSB chuẩn SAR (`V_ref / 2^N`) và ngân sách nhiễu tối đa trên đường `VDDA/VREF+`.',
        'Tính thời gian lấy mẫu (Sampling Time) tối thiểu dựa trên trở kháng nguồn `R_AIN` và tụ nội `C_ADC` theo ST AN2834.',
        'Thiết kế pipeline ADC + Circular DMA + bộ lọc trung bình trượt/IIR để đo cảm biến ổn định không chiếm CPU.'
      ],
      prerequisites: ['e1-l1', 'e2-l2'],
      relatedCalcs: ['adc-resolution', 'voltage-divider', 'rc-filter'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-b-05-temp', 'proj-i-02-voltmeter', 'proj-l2'],
      relatedEngTech: ['ee-10-adc', 'ee-05-dma'],
      engineeringChecklist: [
        'Đã cấp nguồn riêng sạch (qua Ferrite Bead + tụ 100nF & 1µF) cho chân `VDDA/VSSA` chưa?',
        'Đã chọn `SMPx` (Sampling Time) đủ lớn cho trở kháng cầu phân áp `R_th` chưa?',
        'Đã cấu hình biến đích DMA trong vùng RAM không bị tối ưu hoặc sai alignment chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'ADC 12-bit của STM32 dùng `V_ref = 3.300 V`. Theo quy ước SAR trong ST AN2834 (`1 LSB = V_ref / 2^12`), biên độ nhiễu đỉnh-đỉnh tối đa cho phép trên đường `VREF+` để giữ sai số quy đổi dưới ±0.5 LSB xấp xỉ bao nhiêu?',
        options: [
          '≈ 0.403 mV (vì 1 LSB = 3300 mV / 4096 = 0.8057 mV → 0.5 LSB ≈ 0.403 mV)',
          '≈ 3.3 mV',
          '≈ 16.5 mV',
          '≈ 0.080 mV'
        ],
        correctIndex: 0,
        detailedSolution: 'Với ADC 12-bit, 1 LSB = 3.300 V / 4096 = 0.8057 mV. Do đó 0.5 LSB ≈ 0.403 mV. Nếu nguồn số 3.3 V từ mạch Buck có gợn 30 mVpp mà nối thẳng vào `VDDA/VREF+`, số đọc ADC sẽ nhảy loạn tới `30 / 0.8057 ≈ 37` mã ADC!',
        commonWrongApproach: 'Nối thẳng `VDDA` chung nhánh với nguồn cấp động cơ/Buck mà không có lọc LC/Ferrite Bead hoặc IC tham chiếu áp `VREF`.',
        sourceRef: 'ST AN2834 (How to get the best ADC accuracy in STM32)'
      }
    },
    'e2-l6': {
      learningObjectives: [
        'Tính chính xác thanh ghi `USART_BRR` cho cả chế độ `OVER16` và `OVER8` (RM0090 §30.3.4) và kiểm chứng sai số Baudrate `< ±2%`.',
        'Thiết kế cơ chế nhận khung chiều dài bất kỳ không rớt byte bằng `UART + Circular DMA + IDLE Line Interrupt + Ring Buffer`.',
        'Phân biệt điều kiện lỗi phần cứng `ORE` (Overrun), `FE` (Framing), `NE` (Noise) và quy trình xóa cờ đúng chuẩn.'
      ],
      prerequisites: ['e2-l2', 'e1-l6'],
      relatedCalcs: ['uart-baud'],
      relatedDebug: ['dbg-01-uart-rx', 'dbg-08-buffer-overflow'],
      relatedProjects: ['proj-b-04-uart', 'proj-i-03-ble', 'proj-l4-capstone'],
      relatedEngTech: ['ee-06-uart', 'ee-05-dma'],
      engineeringChecklist: [
        'Đã kiểm tra sai số Baudrate thực tế `< ±2%` trên cả hai đầu TX và RX chưa?',
        'Đã xử lý cờ Overrun (`ORE`) để UART không bị "tắt lịm" ngừng nhận ngắt sau một gói burst chưa?',
        'Đã đo dạng sóng bằng Logic Analyzer để xác nhận đúng 8N1 và không bị đấu nhầm TX-TX / thiếu GND chung chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Trên STM32F4 (`f_PCLK1 = 42 MHz`), muốn chạy UART ở `115200 bps` với `OVER8 = 1` (oversampling 8×). Theo ST RM0090 §30.3.4 (`USARTDIV = 42e6 / (8 × 115200) = 45.5729`, `DIV_Mantissa = 45 = 0x2D`, `DIV_Fraction = round(0.5729 × 8) = 5`), giá trị thanh ghi `USART_BRR` hợp lệ là bao nhiêu?',
        options: [
          '0x02D5 (bits[15:4] = 0x2D, bit[3] BẮT BUỘC = 0, bits[2:0] = 5)',
          '0x016D (đây là giá trị của OVER16)',
          '0x02DD (đặt bit[3] = 1 gây sai định dạng OVER8)',
          '0x0168'
        ],
        correctIndex: 0,
        detailedSolution: 'Theo ST RM0090 §30.3.4: Khi `OVER8 = 1`, `DIV_Fraction` chỉ nằm trên 3 bit `[2:0]`, bit `[3]` PHẢI giữ bằng `0`, còn `DIV_Mantissa` vẫn nằm ở `[15:4]`. Do đó `BRR = (45 << 4) | (5 & 0x07) = 0x2D0 | 0x05 = 0x2D5`. Tốc độ thực tế = `42,000,000 / (8 × 45.625) = 115,068.5 bps` (sai số chỉ `-0.114%`).',
        commonWrongApproach: 'Dùng công thức gộp `Math.round(USARTDIV * 8)` mà quên dịch Mantissa sang bit 4 (`<< 4`), làm sai hoàn toàn thanh ghi `BRR` khi `OVER8 = 1`.',
        sourceRef: 'ST RM0090 §30.3.4 Fractional baud rate generation'
      }
    },
    'e2-l8': {
      learningObjectives: [
        'Tính chính xác khoảng điện trở kéo lên I2C `[R_p(min), R_p(max)]` theo NXP UM10204 dựa trên `V_DD`, `I_OL` và điện dung bus `C_b`.',
        'Triển khai trình tự khởi tạo cảm biến thực tế (`VL53L0X` ToF & `MPU6050` IMU), kiểm tra `WHO_AM_I` / `Model ID` và đổi địa chỉ đa cảm biến bằng chân `XSHUT`.',
        'Viết quy trình cứu hộ bus bị kẹt (I2C Bus Recovery — phát 9 xung SCL + STOP) khi Slave giữ chân SDA ở mức LOW.'
      ],
      prerequisites: ['e2-l3', 'e2-l6'],
      relatedCalcs: ['rc-filter'],
      relatedDebug: ['dbg-02-i2c-nack'],
      relatedProjects: ['proj-l2', 'proj-i-02-voltmeter', 'proj-l4-capstone'],
      relatedEngTech: ['ee-08-i2c'],
      engineeringChecklist: [
        'Đã xác nhận chân SDA/SCL ở chế độ Open-Drain và có điện trở pull-up ngoài nằm trong `[R_min, R_max]` chưa?',
        'Đã kiểm tra quy ước địa chỉ 7-bit (`0x29`, `0x68`) vs 8-bit (`addr << 1` cho STM32 HAL) chưa?',
        'Đã tích hợp hàm I2C Bus Recovery (9 xung SCL) và timeout để MCU không treo vĩnh viễn khi cảm biến bị rút nóng/nhiễu chưa?'
      ],
      gradedExercise: {
        level: 'L6',
        prompt: 'Hệ thống dùng 2 cảm biến khoảng cách `VL53L0X` (mặc định đều có địa chỉ 7-bit `0x29`) gắn chung 1 bus I2C1 của STM32F4. Thiết kế phần cứng và trình tự firmware nào đúng để đọc độc lập cả 2 cảm biến?',
        options: [
          'Nối riêng từng chân `XSHUT` vào 2 GPIO khác nhau; kéo cả 2 LOW → thả `XSHUT_1` HIGH, ghi địa chỉ mới (vd `0x30`) qua thanh ghi `0x8A` → thả `XSHUT_2` HIGH (giữ `0x29` hoặc đổi `0x31`)',
          'Nối song song cả 2 cảm biến trực tiếp và gửi lệnh đổi địa chỉ — phần cứng tự phân biệt bằng số serial',
          'Đổi điện trở pull-up của cảm biến #2 thành 10 kΩ để tạo độ trễ phân tách địa chỉ',
          'Kéo `XSHUT` lên 5 V để chuyển sang địa chỉ phụ `0x2A`'
        ],
        correctIndex: 0,
        detailedSolution: 'Mọi chip `VL53L0X` khi cấp nguồn đều khởi động ở địa chỉ 7-bit `0x29` và địa chỉ mới lưu trên RAM (mất khi mất nguồn/reset). Do đó bắt buộc điều khiển riêng chân `XSHUT` (mức logic ≤ 2.8 V/3.3 V tùy module, KHÔNG cấp 5 V!): giữ tất cả ở LOW (tắt), bật từng chiếc một rồi ghi địa chỉ 7-bit mới vào thanh ghi `I2C_SLAVE_DEVICE_ADDRESS (0x8A)` trước khi bật chiếc kế tiếp.',
        commonWrongApproach: 'Để chung `XSHUT` nối lên VCC khiến cả 2 chip cùng phản hồi ACK ở `0x29` gây xung đột bus và sai dữ liệu khoảng cách.',
        sourceRef: 'ST VL53L0X Datasheet (DocID029104) & AN4846 (Using multiple VL53L0X in a single design)'
      }
    },
    'e2-l9': {
      learningObjectives: [
        'Phân biệt 4 chế độ SPI (CPOL/CPHA Mode 0–3) trực tiếp trên giản đồ xung và đối chiếu với Datasheet của IC đích.',
        'Thiết kế quản lý chân Chip Select (`CS`/`NSS`) bằng phần mềm an toàn cho nhiều Slave (màn hình TFT, Flash, SD Card) chung bus.',
        'Tính thông lượng thực tế và giới hạn độ dài dây SPI dựa trên thời gian Setup/Hold (`t_SU`, `t_H`) và tần số SCK.'
      ],
      prerequisites: ['e2-l3', 'e2-l6'],
      relatedCalcs: ['stm32-timer'],
      relatedDebug: ['dbg-03-spi-mode'],
      relatedProjects: ['proj-i-05-datalogger', 'proj-l4-capstone'],
      relatedEngTech: ['ee-07-spi'],
      engineeringChecklist: [
        'Đã đối chiếu đúng CPOL/CPHA giữa MCU và Slave (ví dụ ST7735/ILI9341 thường Mode 0 hoặc 3) chưa?',
        'Đã kéo `CS` của TẤT CẢ các Slave khác lên mức HIGH trước khi khởi tạo bus chưa?',
        'Đã chờ cờ `BSY == 0` trước khi nhả `CS` HIGH (đặc biệt khi dùng DMA TX) chưa?'
      ],
      gradedExercise: {
        level: 'L6',
        prompt: 'Khi truyền frame vẽ màn hình TFT bằng `SPI + DMA TX`, hàm callback `HAL_SPI_TxCpltCallback()` hoặc cờ DMA `TCIF` bật lên rồi firmware nhả chân `CS` lên HIGH ngay lập tức. Kết quả thỉnh thoảng mất 1–2 byte cuối của frame. Vì sao?',
        options: [
          'Cờ DMA `TC` báo DMA đã nạp xong byte cuối vào FIFO/DR của SPI, nhưng thanh ghi dịch SPI vẫn đang phát bit ra dây (`SR.BSY == 1`) → nhả `CS` sớm cắt ngang byte cuối',
          'Do dây MISO không có điện trở pull-up 4.7 kΩ',
          'Do SPI Mode 0 chỉ truyền được tối đa 256 byte mỗi lần kéo CS',
          'Do DMA tự động đảo thứ tự MSB thành LSB ở byte cuối'
        ],
        correctIndex: 0,
        detailedSolution: 'DMA chỉ chịu trách nhiệm chuyển dữ liệu từ SRAM sang thanh ghi đệm `SPI->DR`. Khi DMA báo xong (`TC`), ngoại vi SPI vẫn còn 1–2 byte nằm trong TX FIFO và Shift Register đang dịch ra chân MOSI. Nếu nhả `CS` HIGH ngay, Slave kết thúc phiên sớm làm hỏng pixel cuối. Luôn chờ `while (SPIx->SR & SPI_SR_BSY)` (hoặc dùng đúng callback hoàn tất SPI) trước khi kéo `CS` HIGH.',
        commonWrongApproach: 'Nhả chân `CS` ngay trong ngắt `DMA_TC` mà không kiểm tra cờ `SPI_SR_BSY`.',
        sourceRef: 'ST RM0090 §28.3.8 Disabling the SPI & DMA procedure'
      }
    },
    'e2-l10': {
      learningObjectives: [
        'Tính chính xác Prescaler, BS1, BS2 và Sample Point (mục tiêu 75%–87.5%) cho CAN 500 kbit/s trên cả STM32F103 (`PCLK1 = 36 MHz`) và STM32F407 (`PCLK1 = 42 MHz`).',
        'Giải thích cơ chế phân xử không phá hủy (Bitwise Arbitration), khe ACK, TEC/REC và chuyển trạng thái Error Active → Error Passive → Bus-Off.',
        'Thiết kế phần cứng CAN chuẩn gồm Transceiver (TJA1050/SN65HVD230), điện trở đầu cuối 120 Ω ở đúng 2 đầu bus và bộ lọc Hardware CAN Filter.'
      ],
      prerequisites: ['e2-l2', 'e2-l6'],
      relatedCalcs: ['can-bit-timing'],
      relatedDebug: ['dbg-04-can-busoff'],
      relatedProjects: ['proj-l3', 'proj-a-02-can', 'proj-l4-capstone'],
      relatedEngTech: ['ee-09-can'],
      engineeringChecklist: [
        'Đã kiểm tra đúng `R_term = 120 Ω` ở 2 đầu cuối bus (đo giữa CANH–CANL khi tắt nguồn phải ra ~60 Ω) chưa?',
        'Đã kiểm tra Sample Point nằm trong 75%–87.5% và cả 2 node F103/F407 đều khớp đúng 500.00 kbit/s chưa?',
        'Đã cấu hình ít nhất 1 CAN Filter Bank + kích hoạt `ABOM` (Auto Bus-Off Management) hoặc recovery bằng firmware chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Trong hệ thống 2 node CAN 500 kbit/s gồm STM32F103 (`PCLK1 = 36 MHz`) và STM32F407 (`PCLK1 = 42 MHz`), bộ thông số nào sau đây cho CHÍNH XÁC 500.00 kbit/s với Sample Point chuẩn (85%–87.5%) trên STM32F407 (`42 MHz`)?',
        options: [
          'Prescaler = 6, BS1 = 11 TQ, BS2 = 2 TQ (Tổng = 1 + 11 + 2 = 14 TQ; Bitrate = 42M / (6 × 14) = 500 kbps; Sample Point = 12/14 = 85.7%)',
          'Prescaler = 4, BS1 = 13 TQ, BS2 = 2 TQ (16 TQ → Bitrate = 656.25 kbps, lệch hoàn toàn!)',
          'Prescaler = 6, BS1 = 13 TQ, BS2 = 2 TQ (16 TQ → Bitrate = 437.5 kbps)',
          'Prescaler = 12, BS1 = 4 TQ, BS2 = 4 TQ (Sample Point = 55.6%, quá sớm)'
        ],
        correctIndex: 0,
        detailedSolution: 'Với STM32F407 (`PCLK1 = 42 MHz`): `42,000,000 / 500,000 = 84` chu kỳ clock mỗi bit CAN. Phân tích `84 = Prescaler × Total_TQ = 6 × 14 TQ` (1 Sync + 11 BS1 + 2 BS2 = 14 TQ) → Bitrate = `42 MHz / (6 × 14) = 500.000 kbit/s`, Sample Point = `(1 + 11) / 14 = 85.7%` (đạt chuẩn CiA 301). Lưu ý: trên STM32F103 (`36 MHz`), `36M / 500k = 72 = 4 × 18 TQ` hoặc `6 × 12 TQ` (ví dụ `PSC=4, BS1=15, BS2=2` → 18 TQ, SP=88.9% hoặc `PSC=6, BS1=9, BS2=2` → 12 TQ, SP=83.3%)!',
        commonWrongApproach: 'Copy nguyên cấu hình `PSC=4, BS1=13, BS2=2` từ F103 (`36 MHz`) sang F407 (`42 MHz`) làm sai bitrate tới +16.7%, khiến 2 node không thể ACK lẫn nhau và rơi vào Error Passive/Bus-Off.',
        sourceRef: 'ST RM0090 §32 (bxCAN); ISO 11898-1; CiA 301 Bit Timing Recommendations'
      }
    },
    'e2-l15': {
      learningObjectives: [
        'Thiết kế kiến trúc Circular DMA + ngắt Half-Transfer (`HT`) & Transfer-Complete (`TC`) cho luồng dữ liệu liên tục 0% rớt mẫu.',
        'Phân tích và xử lý vấn đề Cache Coherency (D-Cache Clean/Invalidate hoặc cấu hình MPU Non-Cacheable) trên ARM Cortex-M7 (STM32F7/H7).',
        'Tính băng thông bus DMA để phòng tránh FIFO Underrun/Overrun khi nhiều kênh DMA chạy đồng thời.'
      ],
      prerequisites: ['e2-l1', 'e2-l5', 'e2-l6'],
      relatedCalcs: ['uart-baud', 'adc-resolution'],
      relatedDebug: ['dbg-05-dma-silent', 'dbg-08-buffer-overflow'],
      relatedProjects: ['proj-b-04-uart', 'proj-i-05-datalogger'],
      relatedEngTech: ['ee-05-dma'],
      engineeringChecklist: [
        'Đã kiểm tra vùng RAM đặt buffer DMA có nằm trên bus mà DMA controller truy cập được không (vd tránh CCM RAM trên STM32F4 và DTCM trên STM32H7)?',
        'Trên Cortex-M7 bật D-Cache, đã `SCB_InvalidateDCache_by_Addr()` sau DMA RX (buffer căn lề 32 byte) hoặc đặt vùng MPU Non-Cacheable chưa?',
        'Đã xử lý xong nửa buffer trước khi DMA quay vòng ghi đè chưa?'
      ],
      gradedExercise: {
        level: 'L6',
        prompt: 'Trên STM32F407, một lập trình viên đặt `uint8_t dma_rx_buf[256]` vào vùng CCM RAM (`0x1000_0000`) để tiết kiệm SRAM chính, rồi chạy UART DMA RX. Không có lỗi biên dịch nhưng buffer toàn số 0 và cờ DMA Transfer Error (`TEIF`) bật sáng. Nguyên nhân gốc rễ là gì?',
        options: [
          'CCM RAM (`0x1000_0000`) chỉ nối trực tiếp vào D-Bus của lõi Cortex-M4, KHÔNG nối vào AHB Bus Matrix nên bộ điều khiển DMA không thể truy cập vật lý',
          'Do `dma_rx_buf` chưa khai báo `const`',
          'Do STM32F407 không hỗ trợ Circular Mode trên UART',
          'Do kích thước 256 byte không chia hết cho 3'
        ],
        correctIndex: 0,
        detailedSolution: 'Theo ST RM0090 §2.1 (System Architecture / Bus Matrix), vùng 64 KB CCM (Core Coupled Memory) tại `0x1000_0000` kết nối độc quyền với D-Bus của CPU để tối ưu tốc độ truy xuất không qua trọng tài bus; DMA1 và DMA2 hoàn toàn không có đường bus tới CCM RAM nên phát sinh `TEIF` ngay khi truyền. Mọi DMA buffer phải đặt trong SRAM1/SRAM2 (`0x2000_0000`).',
        commonWrongApproach: 'Giả định mọi vùng RAM trên MCU đều dùng được cho DMA mà không tra sơ đồ Bus Matrix trong Reference Manual.',
        sourceRef: 'ST RM0090 §2.1 System Architecture & ST AN4839 (Level 1 cache on STM32F7/H7)'
      }
    },
    'e3-l10': {
      learningObjectives: [
        'Tính chính xác trở kháng mục tiêu mạng phân phối nguồn `Z_target = (V_DD × %ripple) / ΔI_max` theo phương pháp PDN của Eric Bogatin.',
        'Giải thích tại sao ghép nhiều giá trị tụ MLCC khác nhau tùy tiện có thể tạo đỉnh cộng hưởng ngược (Anti-Resonance) làm tăng vọt nhiễu nguồn.',
        'Tối ưu hóa điện cảm lắp đặt `L_mount` bằng vỏ tụ nhỏ (0402/0603), đặt sát chân nguồn và via đôi ngắn trực tiếp xuống mặt phẳng GND.'
      ],
      prerequisites: ['e1-l2', 'e3-l5'],
      relatedCalcs: ['pcb-trace-width', 'voltage-drop', 'buck-converter'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-l3', 'proj-a-04-power', 'proj-l4-capstone'],
      relatedEngTech: ['ee-13-pcb-layout', 'ee-14-si'],
      engineeringChecklist: [
        'Đã tính `Z_target` cho từng rail nguồn chính (3.3 V MCU, lõi số, motor rail) chưa?',
        'Đường nối từ pad tụ decoupling tới via GND có ngắn `≤ 1 mm` và rộng tối đa chưa?',
        'Đã kiểm tra mặt phẳng Power/GND liền mạch sát nhau (`≤ 0.1–0.2 mm`) trong stackup 4 lớp để tạo điện dung phẳng tần số cao chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Một vi điều khiển chạy nguồn `V_DD = 3.3 V`, cho phép sụt áp tức thời tối đa `±3%` khi dòng tải đột ngột nhảy bậc `ΔI = 0.6 A`. Trở kháng mục tiêu `Z_target` tối đa của mạng PDN là bao nhiêu?',
        options: [
          'Z_target = 165 mΩ (0.165 Ω)',
          'Z_target = 5.5 Ω',
          'Z_target = 16.5 mΩ',
          'Z_target = 330 mΩ'
        ],
        correctIndex: 0,
        detailedSolution: 'Biên độ gợn áp cho phép: `ΔV = 3.3 V × 0.03 = 0.099 V = 99 mV`. Áp dụng công thức PDN: `Z_target = ΔV / ΔI = 0.099 V / 0.6 A = 0.165 Ω = 165 mΩ`. Mọi trở kháng từ đường mạch, via và tụ decoupling trong dải tần hoạt động phải giữ thấp hơn `165 mΩ`.',
        commonWrongApproach: 'Dùng dòng trung bình `I_avg` thay vì dòng nhảy bậc tức thời `ΔI_max` (transient step current).',
        sourceRef: 'Eric Bogatin — Signal and Power Integrity Simplified; TI SLVA685'
      }
    },
    'e4-l2': {
      learningObjectives: [
        'Phân biệt thời điểm nên dùng Bare-Metal (Superloop/FSM) vs RTOS (FreeRTOS) dựa trên số luồng bất đồng bộ, độ trễ và tài nguyên RAM/Flash.',
        'Tính dung lượng Stack cho từng Task (lưu ý đơn vị `word = 4 byte` trong `xTaskCreate` của FreeRTOS!) và đo High-Water Mark.',
        'Giải thích cơ chế Context Switch qua ngắt `PendSV` ở mức ưu tiên thấp nhất trên ARM Cortex-M.'
      ],
      prerequisites: ['e4-l1', 'e2-l7'],
      relatedCalcs: ['stm32-timer'],
      relatedDebug: ['dbg-10-rtos-stack', 'dbg-12-watchdog-reset'],
      relatedProjects: ['proj-a-03-rtos', 'proj-l4-capstone'],
      relatedEngTech: ['ee-03-interrupts', 'ee-01-mcu'],
      engineeringChecklist: [
        'Đã bật `configCHECK_FOR_STACK_OVERFLOW = 2` và định nghĩa `vApplicationStackOverflowHook()` trong `FreeRTOSConfig.h` chưa?',
        'Đã đo `uxTaskGetStackHighWaterMark()` dưới tải cực đại (đặc biệt khi dùng `printf`/`snprintf`) và giữ dự phòng ≥ 25% chưa?',
        'Đã chắc chắn không dùng `HAL_Delay()` (busy-wait) bên trong FreeRTOS Task mà dùng `vTaskDelay()` / `vTaskDelayUntil()` chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Khi gọi `xTaskCreate(vSensorTask, "SENS", 256, NULL, 2, NULL)` trên STM32 (ARM Cortex-M 32-bit), tổng số BYTE RAM thực sự cấp phát cho Stack của Task này là bao nhiêu?',
        options: [
          '1024 byte (vì tham số `usStackDepth` tính theo `StackType_t = uint32_t = 4 byte`, không phải byte!)',
          '256 byte',
          '512 byte',
          '2048 byte'
        ],
        correctIndex: 0,
        detailedSolution: 'Trong FreeRTOS trên kiến trúc 32-bit (`portSTACK_TYPE = uint32_t`), tham số `usStackDepth = 256` có nghĩa là 256 words = `256 × 4 = 1024 byte` (cộng thêm bộ nhớ TCB). Nhầm lẫn đơn vị word vs byte rất hay dẫn tới hoặc cấp phát gấp 4 lần làm cạn Heap, hoặc tràn stack khi port sang thư viện khác (như ESP-IDF mới dùng đơn vị byte cho `xTaskCreate`!).',
        commonWrongApproach: 'Nhầm lẫn tham số `usStackDepth` của FreeRTOS chuẩn (tính bằng word) với byte.',
        sourceRef: 'FreeRTOS Official API Reference — xTaskCreate()'
      }
    },
    'e4-l3': {
      learningObjectives: [
        'Chọn đúng cơ chế đồng bộ (Queue vs Binary Semaphore vs Mutex vs Task Notification) cho từng bài toán giao tiếp giữa Task và ISR.',
        'Giải thích cơ chế Priority Inversion và lý do chỉ có Mutex (với Priority Inheritance) mới giải quyết được, còn Binary Semaphore thì không.',
        'Sử dụng đúng biến thể `...FromISR()` cùng `portYIELD_FROM_ISR(xHigherPriorityTaskWoken)` bên trong ngắt.'
      ],
      prerequisites: ['e4-l2'],
      relatedCalcs: [],
      relatedDebug: ['dbg-07-isr-volatile', 'dbg-12-watchdog-reset'],
      relatedProjects: ['proj-a-03-rtos', 'proj-l4-capstone'],
      relatedEngTech: ['ee-03-interrupts'],
      engineeringChecklist: [
        'Không gọi bất kỳ API FreeRTOS nào thiếu hậu tố `FromISR` bên trong hàm ngắt?',
        'Mọi tài nguyên dùng chung giữa nhiều Task (như bus SPI/I2C, UART log) đã bảo vệ bằng Mutex có timeout hữu hạn (tránh `portMAX_DELAY` gây treo deadlock) chưa?',
        'Đã kiểm tra thứ tự lấy 2 Mutex luôn đồng nhất ở mọi Task để phòng tránh Deadlock chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Hai Task (Task_High ưu tiên 4, Task_Low ưu tiên 1) cùng dùng chung bus SPI1 để đọc cảm biến và ghi màn hình TFT, trong khi Task_Med (ưu tiên 2) chạy tính toán nặng. Để tránh lỗi Priority Inversion, phải dùng cơ chế đồng bộ nào?',
        options: [
          'Mutex (`xSemaphoreCreateMutex`) vì có cơ chế Priority Inheritance tự nâng tạm ưu tiên Task_Low lên mức 4 trong lúc giữ bus',
          'Binary Semaphore vì nhẹ hơn và có Priority Inheritance',
          'Gọi `xSemaphoreTakeFromISR` trong cả hai Task',
          'Tắt bộ lập lịch `vTaskSuspendAll()` suốt quá trình truyền SPI 10 ms'
        ],
        correctIndex: 0,
        detailedSolution: 'Binary Semaphore KHÔNG có Priority Inheritance — nếu Task_Low đang giữ SPI rồi bị Task_Med chiếm CPU, Task_High sẽ bị chặn vô thời hạn dù có ưu tiên cao nhất. Mutex hỗ trợ Priority Inheritance: ngay khi Task_High chờ Mutex, nhân RTOS nâng tạm Task_Low lên ưu tiên 4 để nó hoàn thành giao dịch SPI và nhả khóa ngay lập tức.',
        commonWrongApproach: 'Dùng Binary Semaphore để bảo vệ ngoại vi chia sẻ giữa các Task (Binary Semaphore chỉ nên dùng để báo hiệu sự kiện từ ISR sang Task).',
        sourceRef: 'Mastering the FreeRTOS Real Time Kernel — Chapter 7 (Resource Management)'
      }
    },
    'e5-l3': {
      learningObjectives: [
        'Tính chính xác dòng tiêu thụ trung bình và tuổi thọ pin từ chu kỳ hoạt động (Active vs Sleep/Stop/Standby).',
        'Xác định và triệt tiêu các nguồn rò dòng ẩn (µA) khi vào chế độ ngủ sâu (chân GPIO thả nổi, pull-up kéo xuống đất, ngoại vi quên tắt clock).',
        'Thiết kế chiến lược giám sát Watchdog (IWDG/WWDG) kết hợp lưu dấu vết HardFault vào Backup RAM để chẩn đoán lỗi tại hiện trường.'
      ],
      prerequisites: ['e2-l2', 'e4-l2'],
      relatedCalcs: ['power-calc'],
      relatedDebug: ['dbg-09-hardfault', 'dbg-12-watchdog-reset'],
      relatedProjects: ['proj-a-04-power', 'proj-l4-capstone'],
      relatedEngTech: ['ee-12-power', 'ee-01-mcu'],
      engineeringChecklist: [
        'Trước khi vào Stop Mode, đã đặt toàn bộ chân GPIO không dùng sang `Analog Input` (tắt Schmitt trigger) để tránh dòng rò chưa?',
        'Đã tính chu kỳ pin với hệ số thực tế 70%–80% dung lượng danh định và tính cả dòng tự xả (self-discharge) chưa?',
        'Đã kiểm tra `RCC->CSR` ngay sau reset để phân biệt Reset do IWDG, BOR hay NRST và ghi log chẩn đoán chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Một nút cảm biến IoT dùng pin `CR2032` (dung lượng hữu dụng tính toán 180 mAh): mỗi 10 giây thức dậy 20 ms đo và gửi gói tin tốn `15 mA`, thời gian ngủ còn lại tốn `5 µA`. Dòng tiêu thụ trung bình `I_avg` xấp xỉ bao nhiêu?',
        options: [
          '35 µA (Active góp 30 µA + Sleep góp ~5 µA → tuổi thọ lý thuyết ~5140 giờ ≈ 7 tháng)',
          '15.005 mA',
          '5 µA (vì thời gian thức quá ngắn nên bỏ qua)',
          '305 µA'
        ],
        correctIndex: 0,
        detailedSolution: 'Tính dòng trung bình theo trọng số thời gian trên chu kỳ T = 10,000 ms:\n`I_avg = (15 mA × 20 ms + 0.005 mA × 9980 ms) / 10,000 ms = (0.300 + 0.0499) / 10 = 0.03499 mA ≈ 35 µA`.\nTuổi thọ ước tính (bỏ qua đỉnh xung dòng làm sụt áp nội trở CR2032): `180 mAh / 0.035 mA ≈ 5,143 giờ ≈ 214 ngày (~7 tháng)`. Lưu ý thực tế: CR2032 có nội trở lớn (~10–30 Ω), xung 15 mA cần tụ đệm 100 µF leakage thấp song song!',
        commonWrongApproach: 'Chỉ nhìn dòng ngủ `5 µA` mà quên đóng góp lớn của pha Active (`30 µA`, gấp 6 lần dòng ngủ!) hoặc quên nội trở cao của pin cúc áo CR2032.',
        sourceRef: 'ST AN4621 (STM32L4 ultra-low-power features); TI SWRA349 (Coin Cell Battery Considerations)'
      }
    },
    'e5-l6': {
      learningObjectives: [
        'Cấu hình ngưỡng Brown-Out Reset (`BOR`) và Programmable Voltage Detector (`PVD`) để ngăn hỏng dữ liệu Flash khi sụt nguồn.',
        'Tính biên sai số thời gian của `IWDG` khi dùng dao động nội `LSI` có dung sai rộng (`17–47 kHz` trên một số dòng STM32F4).',
        'Thiết kế Hardware Safe State đảm bảo động cơ/relay TẮT tuyệt đối khi MCU đang Reset, nạp code hoặc bị treo HardFault.'
      ],
      prerequisites: ['e1-l3', 'e5-l3'],
      relatedCalcs: ['stm32-timer', 'voltage-divider'],
      relatedDebug: ['dbg-12-watchdog-reset', 'dbg-09-hardfault'],
      relatedProjects: ['proj-a-04-power', 'proj-l4-capstone'],
      relatedEngTech: ['ee-12-power', 'ee-01-mcu'],
      engineeringChecklist: [
        'Đã bật mức BOR cao hơn ngưỡng điện áp tối thiểu mà hệ thống hoạt động ổn định chưa?',
        'Đã đặt điện trở pull-down cứng (10 kΩ) trên chân Enable/PWM động cơ để ở trạng thái Reset (GPIO Hi-Z) động cơ không tự quay chưa?',
        'Đã thiết kế Watchdog chỉ được "feed" khi TẤT CẢ các task quan trọng (Sensor, CAN, Safety) đều báo heartbeat, KHÔNG bao giờ feed trong ngắt Timer chưa?'
      ],
      gradedExercise: {
        level: 'L6',
        prompt: 'Một kỹ sư đặt lệnh `HAL_IWDG_Refresh(&hiwdg)` trực tiếp bên trong ngắt `SysTick_Handler()` (1 ms) để "đảm bảo không bị quên nạp Watchdog". Thiết kế này mắc sai lầm nghiêm trọng gì?',
        options: [
          'Nếu vòng lặp chính `main()` hoặc Task điều khiển động cơ bị kẹt `while(1)` / Deadlock, ngắt SysTick vẫn chạy đều và liên tục xóa Watchdog → Watchdog hoàn toàn vô tác dụng!',
          'Không có sai lầm, đây là chuẩn công nghiệp để chống Reset oan',
          'SysTick không được phép truy cập thanh ghi ngoại vi APB1',
          'Làm giảm độ chính xác của bộ chia LSI xuống 50%'
        ],
        correctIndex: 0,
        detailedSolution: 'Mục đích sống còn của Watchdog là phát hiện phần mềm điều khiển bị treo/deadlock và đưa hệ thống về trạng thái an toàn. Nếu đặt Refresh trong ngắt định kỳ (`SysTick`/Timer), ngay cả khi toàn bộ logic ứng dụng đã chết cứng trong vòng lặp vô hạn, ngắt vẫn cứ tiếp tục "vỗ về" Watchdog mãi mãi. Chuẩn an toàn: mỗi Task/module đặt cờ sống (`alive_mask |= BIT_x`), chỉ duy nhất Supervisor kiểm tra đủ mọi bit mới Refresh IWDG và xóa mask.',
        commonWrongApproach: 'Đặt lệnh nạp lại Watchdog trong ISR timer làm vô hiệu hóa hoàn toàn cơ chế bảo vệ chống treo hệ thống.',
        sourceRef: 'ST RM0090 §21 (IWDG); Jack Ganssle — Great Watchdog Timers for Embedded Systems'
      }
    },

    // --- PCB ACADEMY LEVELS (12 LEVELS) ---
    'pcb-l1': {
      learningObjectives: [
        'Phân rã hệ thống thành Sơ đồ khối (Block Diagram), Power Tree và Schematic phân cấp chuẩn tín hiệu đi từ Trái → Phải.',
        'Tính chính xác mạch tương đương Thévenin/Norton và kiểm tra ảnh hưởng tải trước khi khóa Schematic.',
        'Xử lý sạch 100% lỗi ERC (Pin Electrical Types, Power Flag, Floating Input, Net Label trùng tên) trước khi chuyển sang PCB.'
      ],
      prerequisites: ['e1-l1', 'e1-l2'],
      relatedCalcs: ['ohms-law', 'voltage-divider', 'rc-filter', 'led-resistor'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-l1', 'proj-i-02-voltmeter'],
      relatedEngTech: ['ee-13-pcb-layout', 'ee-01-mcu'],
      engineeringChecklist: [
        'Mọi chân IC không sử dụng đã đánh dấu `No ERC` có chủ đích hoặc nối mức logic an toàn (không thả nổi CMOS input) chưa?',
        'Power Tree đã cộng tổng dòng từng rail + dòng đỉnh (inrush/motor stall) chưa?',
        'Đã đối chiếu số chân (Pinout) của Symbol với Datasheet gốc 100% chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Trên Schematic STM32F103/F407, chân `BOOT0` được để thả nổi (không nối điện trở pull-down về GND) vì nghĩ rằng "bên trong có thể tự ở mức 0". Hậu quả thực tế khi chạy mạch ngoài môi trường là gì?',
        options: [
          'Chân `BOOT0` nhiễu nhảy lên mức HIGH lúc cấp nguồn → MCU nhảy vào System Memory Bootloader thay vì chạy chương trình trong Flash (mạch lúc chạy lúc im lìm!)',
          'MCU tự động chạy ở xung HSI 8 MHz thay vì HSE',
          'Chân SWD bị vô hiệu hóa vĩnh viễn',
          'Không ảnh hưởng vì mọi chân BOOT đều có pull-down nội 10 kΩ'
        ],
        correctIndex: 0,
        detailedSolution: 'Theo ST AN2586 (STM32F1) và AN4488 (STM32F4), `BOOT0` là đầu vào số cực kỳ quan trọng được chốt ở cạnh lên `NRST` và KHÔNG có điện trở pull-down nội đáng tin cậy trên nhiều dòng. Thả nổi `BOOT0` làm mạch lúc boot vào Flash, lúc kẹt trong ROM Bootloader tùy độ ẩm/chạm tay. Luôn nối `BOOT0` xuống `GND` qua điện trở `10 kΩ` (và nối qua nút/jumper lên 3V3 nếu cần chế độ nạp UART/DFU).',
        commonWrongApproach: 'Bỏ trống chân `BOOT0` hoặc nối cứng thẳng `BOOT0` xuống GND mà không qua trở `10 kΩ` (gây khó khi cần ép nạp DFU).',
        sourceRef: 'ST AN2586 (Getting started with STM32F10xxx hardware development); ST AN4488'
      }
    },
    'pcb-l2': {
      learningObjectives: [
        'Tính dung lượng thực tế còn lại của tụ gốm MLCC dưới ảnh hưởng DC Bias (X5R/X7R vỏ nhỏ 0402/0603 mất 50–80% điện dung!).',
        'Phân biệt chính xác `I_sat` (dòng bão hòa lõi từ) với `I_rms` (dòng phát nhiệt dây đồng) khi chọn cuộn cảm nguồn xung.',
        'Áp dụng nguyên tắc Derating công nghiệp cho điện áp tụ (`≥ 2× V_op`), dòng MOSFET và công suất điện trở.'
      ],
      prerequisites: ['pcb-l1', 'e1-l2'],
      relatedCalcs: ['capacitor-calc', 'buck-converter', 'mosfet-loss'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-a-04-power', 'proj-l4-capstone'],
      relatedEngTech: ['ee-12-power', 'ee-13-pcb-layout'],
      engineeringChecklist: [
        'Đã tra biểu đồ DC Bias (không chỉ nhìn dòng định mức danh nghĩa!) cho mọi tụ MLCC lọc nguồn Buck/LDO chưa?',
        'Đã chọn cuộn cảm có `I_sat ≥ 1.3–1.4 × I_peak` chưa?',
        'Đã kiểm tra tụ lọc đầu vào nguồn 2S LiPo/12V có điện áp định mức tối thiểu `25 V` (cho rail 8.4–12 V) chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Mạch Buck `12 V → 5 V / 2 A` cần tụ đầu ra thực tế tối thiểu `15 µF`. Một kỹ sư chọn đúng 1 tụ MLCC `22 µF / 6.3 V / 0603 / X5R`. Tại sao mạch đo thực tế lại có ripple rất lớn và mất ổn định vòng hồi tiếp?',
        options: [
          'Do hiệu ứng DC Bias trên MLCC vỏ nhỏ 0603 điện áp 6.3 V: khi đặt áp 5 V DC (~80% áp định mức), điện dung thực tế tụt tới 65%–80%, chỉ còn ~5–7 µF!',
          'Do tụ MLCC có ESR quá lớn ở 500 kHz',
          'Do tụ X5R không thể chạy với điện áp DC một chiều',
          'Do 22 µF nhỏ hơn 15 µF'
        ],
        correctIndex: 0,
        detailedSolution: 'Tụ gốm Class II (X5R/X7R) sử dụng vật liệu sắt điện BaTiO3 bị suy giảm hằng số điện môi mạnh theo cường độ điện trường `E = V / d`. Một tụ `22 µF / 6.3 V / 0603` đặt ở `5 V DC` thường chỉ còn `4–7 µF` thực tế! Giải pháp: nâng áp định mức (`16 V–25 V`), tăng kích thước vỏ (`0805/1206`) hoặc ghép song song 2–3 tụ `22 µF / 16 V / 0805 X7R` sau khi tra đường cong DC Bias của Murata/TDK.',
        commonWrongApproach: 'Chỉ kiểm tra `V_rated > V_out` (6.3 V > 5 V) mà bỏ qua đường cong suy giảm điện dung theo DC Bias của MLCC.',
        sourceRef: 'Murata SimSurfing DC Bias Application Note; TI SLVA477B'
      }
    },
    'pcb-l3': {
      learningObjectives: [
        'Thiết kế và kiểm chứng Land Pattern / Courtyard theo chuẩn IPC-7351B/C (Mật độ A/B/C) từ bản vẽ cơ khí Datasheet.',
        'Phân biệt NSMD vs SMD pad, giới hạn cầu phủ xanh (Solder Mask Web) và lựa chọn hoàn thiện bề mặt ENIG vs HASL.',
        'Thiết kế cửa sổ kem hàn (Paste Mask Aperture 50–70% dạng lưới) và Thermal Via có kiểm soát cho chân bụng Exposed Pad QFN.'
      ],
      prerequisites: ['pcb-l2'],
      relatedCalcs: ['pcb-trace-width'],
      relatedDebug: [],
      relatedProjects: ['proj-l3', 'proj-l4-capstone'],
      relatedEngTech: ['ee-13-pcb-layout'],
      engineeringChecklist: [
        'Đã xác nhận đánh số chân Pin 1 (vạch trắng Silkscreen vẫn nhìn thấy SAU khi hàn linh kiện!) khớp 100% Datasheet chưa?',
        'Với IC QFN có Thermal Pad, đã chia lưới Solder Paste tỷ lệ ~60% để tránh nổi chip (floating IC) gây hở chân viền chưa?',
        'Đã kiểm tra 3D STEP model không cấn cơ khí giữa các linh kiện cao (tụ hóa, connector, cuộn cảm) chưa?'
      ],
      gradedExercise: {
        level: 'L6',
        prompt: 'Khi hàn reflow một mạch dùng IC Buck vỏ QFN-16 có Exposed Thermal Pad ở bụng, xưởng phủ 100% kem hàn kín toàn bộ pad bụng và khoan 4 lỗ via lớn 0.5 mm không bịt (open via). Hai lỗi lắp ráp nào rất dễ xảy ra?',
        options: [
          '(1) Quá nhiều kem hàn làm nổi IC khiến các chân tín hiệu ở viền bị hở mạch; (2) Thiếc chảy tụt xuống lỗ via 0.5 mm (solder wicking) tạo rỗng nhiệt và cục thiếc ở mặt dưới',
          'IC sẽ bị cháy ngược cực tính ngay lập tức',
          'Lớp phủ ENIG sẽ bốc hơi làm đứt mạch đồng bên trong',
          'Tần số đóng cắt của Buck tăng gấp đôi'
        ],
        correctIndex: 0,
        detailedSolution: 'Theo IPC-7525 và TI SLUA271 (QFN/SON PCB Attachment): (1) Phủ 100% kem hàn dưới Thermal Pad khiến lực căng bề mặt đẩy chip nổi lên, làm hở các chân viền pitch 0.5 mm → phải chia lưới ô vuông tỷ lệ phủ 50–70%. (2) Via nhiệt nên nhỏ (`0.25–0.3 mm` lỗ khoan) và phủ tented/plugged (IPC-4761 Type VI/VII) để ngăn hiện tượng hút thiếc (solder wicking).',
        commonWrongApproach: 'Giữ mặc định 100% Paste Mask trên Thermal Pad lớn và dùng lỗ via quá to không bịt.',
        sourceRef: 'IPC-7351B; IPC-7525; TI SLUA271B (QFN/SON PCB Attachment)'
      }
    },
    'pcb-l4': {
      learningObjectives: [
        'Thực hiện Floorplanning chia vùng chức năng (Nguồn công suất · Số/MCU · Analog · RF · Cổng I/O) trước khi kéo dây.',
        'Đặt tụ Decoupling tối thiểu hóa `L_mount` và bố trí mạch dao động thạch anh Pierce chuẩn ST AN2867 (`C1 = C2 = 2(C_L − C_stray)`).',
        'Xác định chiều dòng hồi tiếp (Return Current Path) để không đặt khối nhiễu cắt ngang khối nhạy cảm.'
      ],
      prerequisites: ['pcb-l1', 'pcb-l3'],
      relatedCalcs: ['capacitor-calc', 'pcb-trace-width'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-l2', 'proj-l3', 'proj-l4-capstone'],
      relatedEngTech: ['ee-13-pcb-layout', 'ee-15-emi-emc'],
      engineeringChecklist: [
        'Thạch anh HSE 8 MHz đã đặt sát chân `OSC_IN/OSC_OUT` (< 10 mm), không chạy dây số cắt qua dưới bụng thạch anh chưa?',
        'Đã tính đúng tụ tải thạch anh `C1 = C2 = 2 × (C_L − C_stray)` bằng tụ C0G/NP0 thay vì X7R chưa?',
        'Mọi tụ 100 nF decoupling đã đặt sát từng cặp chân `VDD/VSS` nhất có thể chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Thạch anh 8 MHz cho STM32 có thông số datasheet `C_L = 12 pF`. Giả sử tổng điện dung ký sinh của chân MCU + pad PCB là `C_stray = 4 pF`. Theo ST AN2867, hai tụ tải `C1 = C2` (loại C0G/NP0) nên chọn giá trị nào?',
        options: [
          '16 pF (hoặc chuẩn E12 gần nhất là 15 pF: C1 = C2 = 2 × (12 − 4) = 16 pF)',
          '12 pF (bằng đúng C_L)',
          '8 pF',
          '24 pF'
        ],
        correctIndex: 0,
        detailedSolution: 'Trong mạch dao động Pierce, hai tụ `C1` và `C2` mắc nối tiếp nhau qua GND nên điện dung tương đương là `(C1 × C2)/(C1 + C2) = C1 / 2` (khi `C1 = C2`). Tổng điện dung tải mà thạch anh nhìn thấy là `C_L = C1/2 + C_stray` → `C1 = C2 = 2 × (C_L − C_stray) = 2 × (12 − 4) = 16 pF` (chọn chuẩn `15 pF` hoặc `16 pF` tụ C0G/NP0 5% ổn định nhiệt).',
        commonWrongApproach: 'Lấy `C1 = C2 = C_L = 12 pF` (quên hệ số nhân 2 do mắc nối tiếp qua GND) làm sai lệch tần số thạch anh và giảm Gain Margin.',
        sourceRef: 'ST AN2867 (Oscillator design guide for STM8AF/AL/S, STM32 MCUs and MPUs)'
      }
    },
    'pcb-l5': {
      learningObjectives: [
        'Tính độ rộng đường mạch theo cả tiêu chuẩn IPC-2221 và IPC-2152 (có mặt phẳng GND tản nhiệt), đồng thời kiểm tra sụt áp `IR Drop`.',
        'Phân biệt Clearance (khe hở không khí) với Creepage (đường rò bề mặt) theo IPC-2221B Table 6-1 và IEC 62368-1.',
        'Tính số lượng Via song song cho đường dòng lớn và cấu hình Annular Ring đạt chuẩn sản xuất IPC-6012 Class 2.'
      ],
      prerequisites: ['pcb-l4'],
      relatedCalcs: ['pcb-trace-width', 'voltage-drop', 'power-calc'],
      relatedDebug: [],
      relatedProjects: ['proj-a-04-power', 'proj-l4-capstone'],
      relatedEngTech: ['ee-13-pcb-layout'],
      engineeringChecklist: [
        'Đường cấp nguồn động cơ/Buck dòng lớn đã kiểm tra ĐỒNG THỜI nhiệt độ ΔT (IPC-2221/2152) VÀ sụt áp `ΔV = I × R` chưa?',
        'Khi chuyển lớp đường nguồn > 1 A, đã đặt đủ cụm nhiều Via song song (vd ≥ 2–4 via 0.3 mm cho 2–3 A) chưa?',
        'Đã kiểm tra Clearance tối thiểu với năng lực thực tế của xưởng (vd JLCPCB ≥ 0.127 mm / 5 mil) và nâng lên cho điện áp cao chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Một đường nguồn 5 V dài `100 mm`, rộng `0.5 mm`, đồng `1 oz` (độ dày `35 µm`, điện trở suất đồng ~`1.72×10⁻⁸ Ω·m` ở 25°C) cấp dòng `2 A` tới mạch tải. Sụt áp `ΔV` trên riêng đường dây dương (chưa tính đường về) xấp xỉ bao nhiêu?',
        options: [
          '≈ 197 mV (R ≈ 98.3 mΩ → ΔV = 2 A × 0.0983 Ω ≈ 197 mV; quá lớn cho rail 5 V/3.3 V, cần mở rộng dây hoặc đổ Polygon!)',
          '≈ 5 mV (không đáng kể)',
          '≈ 1.97 V',
          '≈ 19.7 mV'
        ],
        correctIndex: 0,
        detailedSolution: 'Tiết diện đồng: `A = 0.5 mm × 0.035 mm = 0.0175 mm² = 1.75×10⁻⁸ m²`.\nĐiện trở dây: `R = ρ × L / A = (1.72×10⁻⁸ × 0.100) / 1.75×10⁻⁸ ≈ 0.0983 Ω = 98.3 mΩ` (ở 50°C còn tăng lên ~`108 mΩ`).\nSụt áp 1 chiều: `ΔV = 2 A × 98.3 mΩ ≈ 197 mV` (gần 4% của 5 V — và nếu đường GND hẹp tương tự thì mất gần 0.4 V!). Mở rộng dây lên `2.0 mm` hoặc đổ Copper Pour giảm sụt áp đi 4 lần.',
        commonWrongApproach: 'Chỉ kiểm tra dây không cháy theo IPC-2221 mà quên tính sụt áp `IR Drop` trên dây dài.',
        sourceRef: 'IPC-2221B; IPC-2152 (Standard for Determining Current Carrying Capacity in Printed Board Design)'
      }
    },
    'pcb-l6': {
      learningObjectives: [
        'Nhận diện và thu nhỏ tuyệt đối diện tích Vòng Nóng (Hot Loop) chứa tụ đầu vào `C_in` và cặp khóa đóng cắt của Buck Converter.',
        'Tính dòng nạp xung đầu vào (Inrush Current) và thiết kế mạch bảo vệ ngược cực P-MOSFET (đúng chiều Drain→Source!) + chống quá áp TVS.',
        'Tính tổn hao nhiệt LDO `P_loss = (V_in − V_out) × I_out` và nhiệt độ tiếp giáp `T_j = T_a + P × R_θJA` để quyết định LDO hay Buck.'
      ],
      prerequisites: ['pcb-l2', 'pcb-l5'],
      relatedCalcs: ['buck-converter', 'mosfet-loss', 'power-calc'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-a-04-power', 'proj-l4-capstone'],
      relatedEngTech: ['ee-12-power', 'ee-13-pcb-layout'],
      engineeringChecklist: [
        'Diện tích vòng `C_in → HS-FET → LS-FET/Diode → C_in` đã nhỏ nhất có thể trên cùng 1 lớp đồng chưa?',
        'Đường Feedback (`FB`) có đi tránh xa nút `SW` và cuộn cảm để không bắt nhiễu chuyển mạch chưa?',
        'Mạch chống ngược cực P-MOSFET đã đấu **Drain về phía Nguồn vào**, **Source về phía Tải** (để body diode dẫn thuận khi cắm đúng cực và chặn khi cắm ngược!) chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Một bo mạch chạy pin 2S LiPo (`8.4 V`) dùng LDO AMS1117-3.3 (`R_θJA ≈ 90 °C/W` trên PCB nhỏ) để hạ thẳng xuống `3.3 V` cấp dòng liên tục `400 mA` cho STM32 + màn hình TFT + BLE ở nhiệt độ phòng `T_a = 30 °C`. Đánh giá thiết kế này?',
        options: [
          'Không đạt: P_loss = (8.4 − 3.3) × 0.4 = 2.04 W → T_j ≈ 30 + 2.04 × 90 = 213.6 °C (vượt xa T_j_max = 125 °C, LDO sẽ tự ngắt nhiệt hoặc cháy!) → Bắt buộc dùng Buck Converter',
          'Đạt tốt vì AMS1117 chịu được dòng tối đa 800 mA–1 A',
          'Đạt vì hiệu suất LDO đạt 80%',
          'Chỉ cần gắn thêm tụ 100 nF ở ngõ ra là LDO sẽ mát'
        ],
        correctIndex: 0,
        detailedSolution: 'LDO tiêu tán toàn bộ độ chênh áp thành nhiệt: `P = (8.4 − 3.3) × 0.4 = 2.04 W` (hiệu suất chỉ `3.3 / 8.4 = 39.3%`). Với `R_θJA ≈ 90 °C/W`, độ tăng nhiệt `ΔT ≈ 184 °C` đẩy `T_j > 210 °C`, kích hoạt Thermal Shutdown liên tục khiến MCU bị reset lặp đi lặp lại. Dùng Buck đồng bộ hiệu suất ~90% chỉ tỏa `~0.15 W` mát lạnh.',
        commonWrongApproach: 'Chỉ đọc thông số `I_max = 1 A` ở trang 1 datasheet LDO mà quên tính công suất nhiệt `(V_in − V_out) × I_out` và `R_θJA`.',
        sourceRef: 'TI SLVA118A (LDO Thermal Calculations); TI SLVA477B (Buck Power Stage)'
      }
    },
    'pcb-l7': {
      learningObjectives: [
        'Tính tần số gối (`f_knee = 0.5 / t_r`) và chiều dài dây tới hạn (`L_crit = t_r / (6 · t_pd)`) để biết chính xác khi nào một đường số trở thành đường truyền (Transmission Line).',
        'Tính giá trị điện trở nối tiếp đầu nguồn (Series Source Termination `R_s = Z_0 − R_out`) để triệt tiêu phản xạ và rung chuông (ringing).',
        'Thiết kế chuyển mức logic 3.3 V ↔ 5 V và đặt khoảng cách dây giảm nhiễu xuyên âm (`3H` giữa tâm dây so với khoảng cách tới mặt phẳng tham chiếu).'
      ],
      prerequisites: ['pcb-l4', 'e2-l9'],
      relatedCalcs: ['rc-filter', 'rc-filter'],
      relatedDebug: ['dbg-02-i2c-nack', 'dbg-03-spi-mode'],
      relatedProjects: ['proj-i-05-datalogger', 'proj-l4-capstone'],
      relatedEngTech: ['ee-14-si', 'ee-07-spi'],
      engineeringChecklist: [
        'Đã hạ `GPIO_SPEED` xuống mức vừa đủ (Low/Medium thay vì Very High cho LED/nút bấm) để giảm `dV/dt` và EMI chưa?',
        'Với xung SPI/CLK nhanh (`t_r ≤ 2 ns`) đi xa `> L_crit`, đã đặt điện trở `22–33 Ω` ngay sát chân phát (Source) chưa?',
        'Mọi đường tốc độ cao có mặt phẳng GND liền mạch ngay bên dưới không bị khe hở (split plane) cắt ngang chưa?'
      ],
      gradedExercise: {
        level: 'L3',
        prompt: 'Một chân SPI SCK của STM32 cấu hình `VERY_HIGH_SPEED` có thời gian sườn lên `t_r = 1.5 ns`, đi trên đường microstrip FR-4 có độ trễ lan truyền `t_pd ≈ 6.0 ps/mm`. Chiều dài tới hạn `L_crit = t_r / (6 · t_pd)` (ngưỡng bắt đầu cần quan tâm phản xạ/termination) là bao nhiêu?',
        options: [
          '≈ 41.7 mm (nếu dây SPI dài > 42 mm cần trở series 22–33 Ω ở nguồn hoặc hạ tốc độ sườn GPIO!)',
          '≈ 417 mm',
          '≈ 4.2 mm',
          'Phụ thuộc hoàn toàn vào tần số clock 1 MHz chứ không phụ thuộc `t_r`'
        ],
        correctIndex: 0,
        detailedSolution: '`L_crit = t_r / (6 · t_pd) = 1500 ps / (6 × 6.0 ps/mm) = 1500 / 36 ≈ 41.7 mm`. Điều cốt lõi trong Signal Integrity: dù tần số SPI chỉ là 1 MHz, nếu cạnh xung `t_r = 1.5 ns`, sóng phản xạ vẫn xuất hiện trên đường mạch dài > 42 mm! Vì vậy luôn đặt `GPIO_SPEED` vừa đủ nhu cầu hoặc thêm trở `22–33 Ω` sát chân nguồn phát.',
        commonWrongApproach: 'Nghĩ rằng tần số clock thấp (1–4 MHz) thì không bao giờ bị ringing/reflection, bỏ qua thời gian sườn `t_r` siêu nhanh của CMOS hiện đại.',
        sourceRef: 'Howard Johnson — High-Speed Digital Design; Eric Bogatin — Signal and Power Integrity'
      }
    },
    'pcb-l8': {
      learningObjectives: [
        'Áp dụng đúng phương pháp phân vùng (Partitioning) trên một mặt phẳng GND thống nhất theo Analog Devices MT-031 thay vì cắt đôi GND bừa bãi.',
        'Thiết kế mạch đo 4 dây Kelvin Sensing cho điện trở shunt dòng và tầng đệm Op-Amp + mạch lọc RC Anti-Aliasing trước chân ADC.',
        'Tách ly nhiễu đường nguồn/số khỏi các chân cảm biến tương tự (`VREF+`, `ADC_IN`, `VL53L0X/MPU6050` analog rails).'
      ],
      prerequisites: ['pcb-l7', 'e2-l5'],
      relatedCalcs: ['adc-resolution', 'rc-filter', 'voltage-divider'],
      relatedDebug: ['dbg-05-dma-silent'],
      relatedProjects: ['proj-i-02-voltmeter', 'proj-i-02-voltmeter', 'proj-l2'],
      relatedEngTech: ['ee-10-adc', 'ee-14-si'],
      engineeringChecklist: [
        'Dây đo áp hai đầu điện trở Shunt đã lấy riêng từ mép trong của pad (Kelvin Sensing) thay vì câu chung trên đường dòng lớn chưa?',
        'Đã phân vùng sạch khu vực Analog và Digital trên cùng mặt GND liền mạch (không để dòng hồi tiếp số chạy ngang dưới vùng Analog) chưa?',
        'Tụ lọc RC ngay sát chân `ADC_IN` đã dùng tụ C0G/NP0 để tránh hiệu ứng áp điện (microphonics) và phi tuyến chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Khi đo dòng động cơ `5 A` qua điện trở Shunt `10 mΩ` (`V_shunt = 50 mV`), một kỹ sư kéo đường đo áp vào Op-Amp từ đoạn dây đồng công suất cách pad Shunt `8 mm` (có điện trở đường đồng ký sinh `6 mΩ`). Sai số đo dòng do không dùng Kelvin Sensing lớn tới mức nào?',
        options: [
          'Sai số lên tới +60% (điện trở đường đồng 6 mΩ nối tiếp vào 10 mΩ tạo áp giả 30 mV → tổng 80 mV thay vì 50 mV!)',
          'Sai số chỉ khoảng 0.6%',
          'Không có sai số vì dây đồng là chất dẫn điện lý tưởng',
          'Điện áp đo được bị âm xuống −30 mV'
        ],
        correctIndex: 0,
        detailedSolution: 'Với Shunt giá trị rất nhỏ (`10 mΩ`), chỉ một đoạn dây đồng vài milimét (`6 mΩ`) mang chung dòng `5 A` đã tạo thêm sụt áp `5 A × 6 mΩ = 30 mV` — tương đương sai số `6 / 10 = +60%`, chưa kể điện trở đồng thay đổi mạnh theo nhiệt độ (`+0.39%/°C`)! Kỹ thuật Kelvin 4-Wire tách 2 dây cảm biến mảnh lấy trực tiếp từ phía trong pad Shunt (nơi dòng qua dây cảm biến ≈ 0 A).',
        commonWrongApproach: 'Lấy điểm đo áp cảm biến dòng dọc theo đường đồng mang dòng tải lớn thay vì tách 2 đường Kelvin riêng ngay tại pad Shunt.',
        sourceRef: 'Analog Devices MT-031 & AN-1142; TI SBOA204 (Kelvin Sensing for Current Shunt)'
      }
    },
    'pcb-l9': {
      learningObjectives: [
        'Tính bề rộng đường truyền RF 50 Ω (Microstrip / CPWG) theo độ dày điện môi `H` và hằng số điện môi `ε_r` của xưởng mạch.',
        'Thiết kế vùng cấm đồng (Antenna Keepout) đúng khuyến nghị module BLE/Wi-Fi (ESP32/JDY-23A) và hàng rào Via Fence bước `≤ λ_g / 20`.',
        'Bố trí mạng phối hợp trở kháng π-network (0402 High-Q) sát chân ăng-ten để tinh chỉnh `S11 < −10 dB` trên VNA.'
      ],
      prerequisites: ['pcb-l7', 'pcb-l11'],
      relatedCalcs: ['pcb-trace-width'],
      relatedDebug: [],
      relatedProjects: ['proj-i-03-ble', 'proj-a-05-iot-gw', 'proj-l4-capstone'],
      relatedEngTech: ['ee-14-si', 'ee-15-emi-emc'],
      engineeringChecklist: [
        'Vùng dưới và xung quanh ăng-ten PCB của module BLE (`JDY-23A`/ESP32) đã cắt trống đồng trên TẤT CẢ các lớp chưa?',
        'Đường truyền RF 50 Ω đã ngắn, tránh góc cua 90° gắt và có hàng rào Via Fence nối GND đều 2 bên chưa?',
        'Đã chừa sẵn footprint mạng π-network (C-L-C vỏ 0402) sát cổng RF phòng trường hợp vỏ nhựa làm lệch cộng hưởng ăng-ten chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Khi gắn module BLE `JDY-23A` hoặc ESP32-WROOM có ăng-ten PCB trên bo mạch, một kỹ sư đặt module vào giữa bo và đổ mặt đồng GND kín ngay bên dưới phần ăng-ten để "tăng chống nhiễu". Kết quả đo thực tế sẽ như thế nào?',
        options: [
          'Mặt đồng ngay dưới ăng-ten làm ngắn mạch trường điện từ gần và lệch tần số cộng hưởng (detuning) → tầm phát BLE tụt thảm hại từ 20–30 m xuống còn 1–2 m hoặc mất kết nối',
          'Tăng độ lợi ăng-ten thêm +6 dBi nhờ mặt phản xạ',
          'Giảm tiêu thụ dòng của module BLE đi 50%',
          'Không ảnh hưởng vì sóng 2.4 GHz xuyên qua đồng dày 35 µm'
        ],
        correctIndex: 0,
        detailedSolution: 'Ăng-ten PCB (Meander/IFA) bức xạ năng lượng trường gần trong vùng không gian xung quanh nó; đặt đồng/linh kiện kim loại ngay bên dưới tạo điện dung ký sinh lớn làm dịch tần số cộng hưởng khỏi băng 2.4 GHz và tiêu tán công suất bức xạ. Luôn đặt phần ăng-ten nhô ra mép bo hoặc tạo vùng Keepout cắt sạch đồng trên mọi lớp theo đúng Hardware Design Guidelines của hãng.',
        commonWrongApproach: 'Đổ đồng GND pour tràn qua vùng Antenna Keepout của module BLE/Wi-Fi.',
        sourceRef: 'Espressif ESP32 Hardware Design Guidelines; TI AN043 (Small Size 2.4 GHz PCB Antenna)'
      }
    },
    'pcb-l10': {
      learningObjectives: [
        'Phân biệt bức xạ Differential-Mode với Common-Mode và lý giải vì sao vài µA dòng Common-Mode trên cáp ngoài đủ làm rớt chuẩn FCC/CE.',
        'Thiết kế mạch bảo vệ ESD tại cổng USB/CAN/I/O theo TI SLVA680: đặt TVS sát cổng kết nối, đi dây Flow-Through (`L_stub ≈ 0`) và nối đa via xuống GND.',
        'Áp dụng 7 nguyên tắc chống nhiễu EMI/EMC thực chiến từ tầng Schematic đến Layout và đo kiểm Pre-Compliance.'
      ],
      prerequisites: ['pcb-l6', 'pcb-l7'],
      relatedCalcs: ['buck-converter', 'rc-filter'],
      relatedDebug: ['dbg-04-can-busoff', 'dbg-05-dma-silent'],
      relatedProjects: ['proj-l3', 'proj-l4-capstone'],
      relatedEngTech: ['ee-15-emi-emc', 'ee-14-si'],
      engineeringChecklist: [
        'Diode TVS bảo vệ USB/CAN đã đặt NGAY sát cổng kết nối (trước IC transceiver/MCU) theo kiểu Flow-Through không tạo nhánh rẽ T-stub chưa?',
        'Đường tín hiệu tốc độ cao có hoàn toàn tránh cắt ngang khe hở trên mặt phẳng tham chiếu GND chưa?',
        'Mọi cổng nối cáp dài ra ngoài đã có lọc Common-Mode Choke hoặc điện trở/ferrite hạn chế nhiễu tần số cao chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Theo TI SLVA680, một xung ESD chuẩn IEC 61000-4-2 có tốc độ tăng dòng `dI/dt = 30 A/ns`. Nếu dây nối từ chân TVS xuống mặt phẳng GND quá dài tạo điện cảm ký sinh `L_gnd = 3 nH`, riêng gai quá áp ký sinh `V = L · dI/dt` cộng thêm vào điện áp kẹp đã lên tới bao nhiêu?',
        options: [
          '+90 V (V = 3 nH × 30 A/ns = 90 V — đủ đánh thủng chân IC dù diode TVS có V_clamp rất thấp!)',
          '+0.9 V',
          '+9 V',
          '+30 V'
        ],
        correctIndex: 0,
        detailedSolution: 'Với xung ESD có sườn cực nhanh (`t_r ≈ 0.7–1 ns`), `V_overshoot = L × (dI/dt) = 3×10⁻⁹ H × 30×10⁹ A/s = 90 V`! Điện áp này cộng trực tiếp vào `V_clamp` của TVS rồi đập vào chân MCU. Vì vậy, pad GND của TVS phải nối thẳng bằng 2–3 via ngắn tối thiểu xuống mặt phẳng GND liền kề, và đường tín hiệu phải đi xuyên qua pad TVS (Flow-Through) không tạo nhánh T-stub.',
        commonWrongApproach: 'Đặt diode TVS ở xa cổng USB hoặc kéo 1 dây mảnh dài 10 mm từ TVS ra lỗ via GND.',
        sourceRef: 'TI SLVA680 (ESD Packaging and Layout Guide); Henry Ott — Electromagnetic Compatibility Engineering'
      }
    },
    'pcb-l11': {
      learningObjectives: [
        'Lựa chọn cấu trúc Stackup 4 lớp chuẩn (`Sig-GND-GND-Sig` theo Rick Hartley hoặc `Sig-GND-PWR-Sig`) và giải thích ưu nhược điểm EMI/SI.',
        'Tính bề rộng & khe hở cặp vi sai kiểm soát trở kháng (`90 Ω` USB, `100 Ω` Ethernet, `120 Ω` CAN) theo thông số vật liệu xưởng (vd JLC04161H-3313).',
        'Áp dụng cân bằng độ dài cặp vi sai (Intra-Pair Skew) và đặt Stitching Via khi đường tín hiệu đổi lớp tham chiếu.'
      ],
      prerequisites: ['pcb-l7', 'pcb-l10'],
      relatedCalcs: ['pcb-trace-width', 'can-bit-timing'],
      relatedDebug: ['dbg-04-can-busoff'],
      relatedProjects: ['proj-l3', 'proj-l4-capstone'],
      relatedEngTech: ['ee-14-si', 'ee-13-pcb-layout'],
      engineeringChecklist: [
        'Khi đường tốc độ cao chuyển từ L1 sang L4 trong stackup `Sig-GND-GND-Sig`, đã đặt GND Stitching Via sát bên cạnh via tín hiệu chưa?',
        'Đã nhập đúng mã Stackup xưởng (chiều dày prepreg `H` và `ε_r`) khi tính trở kháng 50 Ω / 90 Ω / 120 Ω chưa?',
        'Độ lệch dài `Intra-Pair` của cặp vi sai USB (`D+/D−`) đã giữ dưới ngưỡng (vd < 0.5–1 mm cho Full-Speed / < 0.15 mm cho High-Speed) chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: 'Trên PCB 4 lớp cấu trúc `L1: Signal / L2: GND / L3: GND / L4: Signal`, khi một đường xung tốc độ cao đi xuyên via từ `L1` sang `L4`, tại sao BẮT BUỘC đặt thêm 1–2 `GND Stitching Via` ngay sát via tín hiệu?',
        options: [
          'Để tạo đường ngắn nhất cho dòng hồi tiếp (Return Current) chuyển từ mặt L2 sang mặt L3 — nếu thiếu, dòng hồi tiếp phải đi vòng lớn tạo ăng-ten vòng phát xạ EMI mạnh và gián đoạn trở kháng',
          'Để giảm điện trở DC của đường tín hiệu xuống một nửa',
          'Để cân bằng lượng đồng khi khắc axit ở xưởng',
          'Không cần thiết vì L2 và L3 đều là GND nên tự dẫn điện qua lớp nhựa FR-4'
        ],
        correctIndex: 0,
        detailedSolution: 'Ở tần số cao, dòng hồi tiếp bám sát ngay bên dưới đường tín hiệu trên mặt phẳng tham chiếu gần nhất (L2 khi dây ở L1; L3 khi dây ở L4). Lớp lõi FR-4 giữa L2 và L3 là chất cách điện. Nếu không có Stitching Via nối L2–L3 ngay cạnh via tín hiệu, dòng hồi tiếp buộc phải chạy vòng tới tụ/via GND gần nhất, mở rộng diện tích vòng dòng (loop area) gây méo sóng và bức xạ EMI nghiêm trọng.',
        commonWrongApproach: 'Nghĩ rằng chỉ cần nối các mặt GND ở vài điểm quanh viền bo là đủ cho mọi via tín hiệu tốc độ cao.',
        sourceRef: 'Rick Hartley — How to Achieve Proper Grounding; Eric Bogatin — Signal and Power Integrity'
      }
    },
    'pcb-l12': {
      learningObjectives: [
        'Xuất đầy đủ bộ hồ sơ sản xuất chuẩn xưởng (Gerber RS-274X/X2, NC Drill Excellon, BOM, CPL/Pick-and-Place) và kiểm tra bằng Gerber Viewer độc lập.',
        'Áp dụng quy tắc DFM/DFA/DFT: chống nứt tụ gốm MLCC gần mép V-Cut, chừa Test Point cho rail nguồn/SWD/CAN/UART.',
        'Thực hiện đúng quy trình Bring-up bo mạch mới 4 bước "0 Khói — 0 Cháy" (Đo thông mạch nguội → Nguồn giới hạn dòng → Xác minh rail/xung → Nạp Blink/SWD).'
      ],
      prerequisites: ['pcb-l5', 'pcb-l6', 'pcb-l11'],
      relatedCalcs: ['ohms-law', 'voltage-drop', 'power-calc'],
      relatedDebug: ['dbg-01-uart-rx', 'dbg-09-hardfault'],
      relatedProjects: ['proj-l3', 'proj-l4-capstone'],
      relatedEngTech: ['ee-13-pcb-layout', 'ee-12-power'],
      engineeringChecklist: [
        'Đã đo thông mạch nguội (đồng hồ thang Ohm) giữa `VBAT–GND`, `5V–GND`, `3V3–GND` xác nhận KHÔNG chập (< 10 Ω) TRƯỚC khi cấp điện chưa?',
        'Lần đóng điện đầu tiên đã dùng nguồn Lab đặt giới hạn dòng `50–100 mA` (thay vì cắm thẳng pin LiPo có khả năng phóng chục Ampe!) chưa?',
        'Đã đặt toàn bộ tụ MLCC kích thước ≥ 0805 cách mép bẻ V-Cut tối thiểu 3–5 mm và xoay thân tụ song song mép bẻ để chống nứt gốm gây chập cháy chưa?'
      ],
      gradedExercise: {
        level: 'L6',
        prompt: 'Bạn vừa nhận bo mạch STM32 mới hàn xong từ xưởng. Bước ĐẦU TIÊN bắt buộc phải làm trước khi cắm pin LiPo 2S hay cấp nguồn 5 V là gì?',
        options: [
          'Dùng đồng hồ vạn năng (thang Ohm/Diode) đo kiểm tra KHÔNG chập giữa mọi rail nguồn (`VBAT`, `5V`, `3V3`) với `GND`, sau đó cấp lần đầu bằng bộ nguồn Lab có giới hạn dòng ~50–100 mA',
          'Cắm ngay pin 2S LiPo đầy 8.4 V và nạp code bằng ST-Link để test nhanh',
          'Đo điện áp chân SWDIO trước rồi mới kiểm tra nguồn',
          'Tháo hết tụ decoupling 100 nF ra rồi mới đóng điện'
        ],
        correctIndex: 0,
        detailedSolution: 'Pin LiPo 2S có thể phóng dòng ngắn mạch 20–50 A trong vài mili-giây — nếu có một cầu thiếc nhỏ chập `VBAT–GND` hoặc `3V3–GND`, đường mạch đồng sẽ bốc khói cháy đen hoặc nổ IC trước khi bạn kịp rút dây! Đo nguội bằng DMM phát hiện chập 0 Ω ngay lập tức, và giới hạn dòng `50–100 mA` trên nguồn Lab giúp bảo vệ 100% linh kiện nếu có lỗi hàn.',
        commonWrongApproach: 'Cấp nguồn trực tiếp từ pin LiPo hoặc adapter dòng lớn không giới hạn dòng trong lần đóng điện đầu tiên của bo prototype.',
        sourceRef: 'IPC-6012; Murata MLCC Mechanical Crack Prevention Note; Industry PCB Bring-Up SOP'
      }
    }
  };

  // 2. Group defaults so ALL 70 Embedded lessons receive tailored, measurable mastery metadata
  function buildDefaultEmbeddedMastery(phaseId, lesson, prevLessonId) {
    const title = lesson.title || '';
    const lc = title.toLowerCase();
    const prereqs = prevLessonId ? [prevLessonId] : [];
    const calcs = [];
    const dbg = [];
    const projs = [];
    const eng = [];

    if (/ohm|kirchhoff|rc|phân áp|op-amp|analog/.test(lc)) { calcs.push('ohms-law', 'voltage-divider', 'rc-filter'); dbg.push('dbg-05-dma-silent'); projs.push('proj-i-02-voltmeter'); eng.push('ee-10-adc'); }
    if (/mosfet|bjt|nguồn|ldo|buck|power|bảo vệ|pin|low-power|bor/.test(lc)) { calcs.push('buck-converter', 'mosfet-loss', 'power-calc'); dbg.push('dbg-12-watchdog-reset'); projs.push('proj-a-04-power', 'proj-l4-capstone'); eng.push('ee-12-power'); }
    if (/pcb|layout|altium|gerber|dfm|stackup|pdn|si|emi|thạch anh|tối thiểu/.test(lc)) { calcs.push('pcb-trace-width', 'voltage-drop'); dbg.push('dbg-05-dma-silent'); projs.push('proj-l3', 'proj-l4-capstone'); eng.push('ee-13-pcb-layout', 'ee-14-si'); }
    if (/timer|pwm|encoder|pid|systick/.test(lc)) { calcs.push('stm32-timer', 'pwm-calc'); dbg.push('dbg-06-timer-2x'); projs.push('proj-b-03-pwm', 'proj-i-04-motor'); eng.push('ee-04-timers', 'ee-11-pwm'); }
    if (/uart|rs485/.test(lc)) { calcs.push('uart-baud'); dbg.push('dbg-01-uart-rx'); projs.push('proj-b-04-uart'); eng.push('ee-06-uart'); }
    if (/i2c/.test(lc)) { calcs.push('rc-filter'); dbg.push('dbg-02-i2c-nack'); projs.push('proj-i-02-voltmeter', 'proj-l4-capstone'); eng.push('ee-08-i2c'); }
    if (/spi/.test(lc)) { calcs.push('stm32-timer'); dbg.push('dbg-03-spi-mode'); projs.push('proj-i-05-datalogger', 'proj-l4-capstone'); eng.push('ee-07-spi'); }
    if (/can|uds|autosar|lin/.test(lc)) { calcs.push('can-bit-timing'); dbg.push('dbg-04-can-busoff'); projs.push('proj-a-02-can', 'proj-l4-capstone'); eng.push('ee-09-can'); }
    if (/dma|ring buffer/.test(lc)) { calcs.push('uart-baud'); dbg.push('dbg-05-dma-silent', 'dbg-08-buffer-overflow'); projs.push('proj-b-04-uart', 'proj-i-05-datalogger'); eng.push('ee-05-dma'); }
    if (/adc/.test(lc)) { calcs.push('adc-resolution'); dbg.push('dbg-05-dma-silent'); projs.push('proj-b-05-temp', 'proj-i-02-voltmeter'); eng.push('ee-10-adc'); }
    if (/ngắt|nvic|exti|hardfault|boot|flash|arm|cortex|gpio/.test(lc)) { dbg.push('dbg-07-isr-volatile', 'dbg-09-hardfault'); projs.push('proj-b-02-button', 'proj-l1'); eng.push('ee-01-mcu', 'ee-02-registers', 'ee-03-interrupts'); }
    if (/freertos|rtos|task|queue|mutex|semaphore|timer|rtt|unit test|cmake|git|bootloader|ota|ble|esp32|linux|u-boot|kernel|yocto|socket/.test(lc)) {
      dbg.push('dbg-10-rtos-stack', 'dbg-12-watchdog-reset');
      projs.push('proj-a-03-rtos', 'proj-a-05-iot-gw');
      eng.push('ee-01-mcu', 'ee-03-interrupts');
    }

    const uniq = (arr) => Array.from(new Set(arr)).slice(0, 3);
    return {
      learningObjectives: [
        `Giải thích cơ chế vận hành cốt lõi và mối liên hệ phần cứng ↔ phần mềm của chuyên đề "${title}".`,
        `Áp dụng đúng công thức/thanh ghi lõi (${(lesson.formula || 'chuẩn Datasheet').slice(0, 72)}) vào tính toán và cấu hình thực tế.`,
        `Phát hiện sớm lỗi kinh điển, đo kiểm xác nhận bằng dụng cụ (DMM/Oscilloscope/Logic Analyzer/Debugger) và tránh bẫy cấu hình sai.`
      ],
      prerequisites: prereqs,
      relatedCalcs: uniq(calcs.length ? calcs : ['ohms-law', 'stm32-timer']),
      relatedDebug: uniq(dbg.length ? dbg : ['dbg-01-uart-rx']),
      relatedProjects: uniq(projs.length ? projs : ['proj-l1', 'proj-l4-capstone']),
      relatedEngTech: uniq(eng.length ? eng : ['ee-01-mcu', 'ee-02-registers']),
      engineeringChecklist: [
        'Đã đối chiếu công thức / thanh ghi với Datasheet hoặc Reference Manual của đúng dòng IC đang dùng chưa?',
        'Đã kiểm tra các điều kiện biên (giá trị max/min, tràn số, trạng thái Reset, sai số nhiệt độ/xung nhịp) chưa?',
        'Đã xác định rõ cách đo kiểm thực tế để chứng minh mạch/firmware chạy đúng thay vì chỉ đoán bằng mắt chưa?'
      ],
      gradedExercise: {
        level: 'L4',
        prompt: `Khi triển khai thực tế chủ đề "${title}", bước kiểm chứng kỹ thuật nào là BẮT BUỘC để đảm bảo thiết kế vận hành ổn định thay vì chỉ "chạy thử thấy lên"?`,
        options: [
          'Đối chiếu thông số/thanh ghi với tài liệu hãng gốc, kiểm tra điều kiện biên (nhiễu, nhiệt, timeout, tràn bộ đệm) và đo kiểm thực tế bằng DMM / Logic Analyzer / Debugger',
          'Chỉ biên dịch không có lỗi cú pháp (0 errors) là đủ để đưa vào sản phẩm',
          'Copy nguyên cấu hình mặc định từ ví dụ khác bất kể tần số xung nhịp và điện áp hệ thống',
          'Tăng tốc độ xung nhịp tối đa và bỏ qua bước kiểm tra mã lỗi trả về để code ngắn gọn hơn'
        ],
        correctIndex: 0,
        detailedSolution: 'Trong kỹ thuật nhúng & phần cứng, "biên dịch sạch" mới chỉ xác nhận cú pháp. Thiết kế đạt chuẩn kỹ sư đòi hỏi: (1) xác minh thông số/thanh ghi đúng phiên bản chip, (2) tính toán biên an toàn (margin, timeout, giới hạn điện áp/nhiệt), và (3) đo kiểm định lượng trên mạch thật.',
        commonWrongApproach: 'Giả định cấu hình mẫu từ bo mạch khác có cùng xung nhịp, điện áp và sơ đồ chân mà không kiểm chứng.',
        sourceRef: 'ARM Cortex-M Documentation; STMicroelectronics Reference Manuals; IPC Standards'
      }
    };
  }

  // 3. Build full mastery map for all 70 Embedded lessons + 12 PCB levels
  const MASTERY_MAP = {};
  const embData = window.LexiApp.EMBEDDED_DATA;
  if (embData && Array.isArray(embData.phases)) {
    let prevId = null;
    embData.phases.forEach((p) => {
      (p.lessons || []).forEach((l) => {
        MASTERY_MAP[l.id] = SPECIFIC_MASTERY[l.id] || buildDefaultEmbeddedMastery(p.id, l, prevId);
        prevId = l.id;
      });
    });
  }
  const pcbData = window.LexiApp.EMBEDDED_PCB_ACADEMY;
  if (pcbData && Array.isArray(pcbData.levels)) {
    pcbData.levels.forEach((lv) => {
      if (SPECIFIC_MASTERY[lv.id]) MASTERY_MAP[lv.id] = SPECIFIC_MASTERY[lv.id];
    });
  }

  // 4. In-Memory Textbook Deepening for the 10 Thin Grade C Embedded Lessons + VL53L0X/MPU6050 Sensor Integration
  const EMB_TB_APPEND = {
    'e2-l8': {
      chapter: {
        title: 'Chương Bổ sung (P0): Tích hợp Cảm biến Thực chiến — `VL53L0X` (ToF Laser) & `MPU6050` (IMU 6 trục) + Cứu hộ Bus I2C',
        paragraphs: [
          '**1. Kiểm chứng kết nối & Địa chỉ 7-bit vs 8-bit:** Khi giao tiếp cảm biến I2C trên STM32 HAL, mọi địa chỉ 7-bit PHẢI dịch trái 1 bit (`addr << 1`). Với **VL53L0X** (Time-of-Flight Laser đo 30–2000 mm, Datasheet DocID029104): địa chỉ mặc định `0x29` (`0x52` write / `0x53` read); thanh ghi nhận diện `IDENTIFICATION_MODEL_ID` tại `0xC0` luôn trả về `0xEE`. Với **MPU6050** (IMU 6-axis): địa chỉ `0x68` khi `AD0 = GND` hoặc `0x69` khi `AD0 = VCC`; thanh ghi `WHO_AM_I` tại `0x75` trả về `0x68` và phải ghi `0x00` vào `PWR_MGMT_1 (0x6B)` để đánh thức chip khỏi chế độ Sleep mặc định!',
          '**2. Xử lý xung đột địa chỉ nhiều cảm biến `VL53L0X` bằng chân `XSHUT` (ST AN4846):** Vì `VL53L0X` không có chân chọn địa chỉ cứng và địa chỉ mới lưu trong RAM (mất khi tắt nguồn), muốn gắn N cảm biến chung 1 bus I2C: (a) nối mỗi chân `XSHUT` vào 1 GPIO riêng (chú ý mức điện áp `2.8 V` — không cấp `5 V` trực tiếp vào chân chưa qua diode/level-shifter); (b) kéo toàn bộ `XSHUT = LOW` ít nhất `2 ms`; (c) kéo `XSHUT_1 = HIGH`, chờ `t_boot ≈ 1.5 ms`, ghi địa chỉ 7-bit mới (ví dụ `0x30`) vào thanh ghi `0x8A`; (d) lặp lại cho cảm biến #2 (`0x31`) rồi khởi tạo lần lượt từng cảm biến.',
          '**3. Quy đổi vật lý & Hiệu chuẩn (Scaling & Calibration):** Với `MPU6050` ở dải mặc định `±2g` (`AFS_SEL = 0`), độ nhạy là `16384 LSB/g` → gia tốc thực `a_g = (int16_t)((hi << 8) | lo) / 16384.0f`. Với Gyro `±250°/s` (`FS_SEL = 0`), độ nhạy `131 LSB/(°/s)`. Luôn lấy trung bình 200–500 mẫu lúc đứng yên để trừ sai số điểm 0 (Zero-Rate Offset / Bias) và kiểm tra mã trạng thái `RangeStatus` của `VL53L0X` (chỉ tin cậy phép đo khi `RangeStatus == 0` hoặc nằm trong ngưỡng tín hiệu hợp lệ, nếu trả về `8190/8191 mm` tức là vật ở ngoài tầm hoặc mất phản xạ!).',
          '**4. Quy trình Cứu hộ Bus I2C bị treo (`SDA` dính LOW):** Nếu MCU bị Watchdog/Debug Reset đúng lúc Slave đang xuất bit `0` trên `SDA`, sau khi khởi động lại MCU thấy cờ `BUSY = 1` vĩnh viễn. Cách xử lý chuẩn: trước khi gọi `I2C_Init()`, cấu hình tạm `SCL/SDA` thành GPIO Open-Drain; nếu đọc thấy `SDA == LOW`, phát **9 xung clock thủ công trên `SCL`** (~100 kHz) cho đến khi Slave dịch hết byte đang dang dở và nhả `SDA` lên HIGH, sau đó phát điều kiện `STOP` (`SCL = HIGH`, kéo `SDA` từ LOW → HIGH) rồi mới chuyển chân về `AF_OD` và bật ngoại vi I2C.'
        ]
      }
    },
    'e2-l15': {
      chapter: {
        title: 'Chương 4 (P0 Chuyên sâu): D-Cache Coherency trên Cortex-M7 (ST AN4839) & Bẫy Bus Matrix (CCM/DTCM RAM)',
        paragraphs: [
          '**1. Bẫy Bus Matrix không có lỗi biên dịch:** Trên STM32F407, vùng `64 KB CCM RAM (0x1000_0000)` nối thẳng vào lõi CPU mà KHÔNG nối qua AHB Bus Matrix; tương tự trên STM32H7, `DTCM RAM (0x2000_0000)` không nối trực tiếp tới DMA1/DMA2. Đặt buffer DMA vào vùng này gây lỗi `TEIF` (Transfer Error) hoặc dữ liệu toàn số 0 mà compiler không hề cảnh báo. Luôn đặt DMA buffer vào section SRAM chuẩn (`__attribute__((section(".dma_buffer")))` ánh xạ vào SRAM1/D2 SRAM trong file `.ld`).',
          '**2. Cache Coherency trên Cortex-M7 (STM32F7/H7 — ST AN4839):** Khi bật Data Cache (D-Cache), CPU đọc/ghi vào bản sao trong Cache line (32 byte), còn DMA lại đọc/ghi trực tiếp vào SRAM vật lý. Hệ quả: (a) Trước khi DMA TX (Memory → Peripheral), phải gọi `SCB_CleanDCache_by_Addr(buf, size)` để đẩy dữ liệu mới từ Cache xuống SRAM; (b) Sau khi DMA RX xong (Peripheral → Memory), phải gọi `SCB_InvalidateDCache_by_Addr(buf, size)` để buộc CPU đọc dữ liệu tươi từ SRAM. **Quy tắc bắt buộc:** Buffer phải căn lề 32 byte (`__attribute__((aligned(32)))`) và kích thước là bội của 32 byte, nếu không thao tác Invalidate sẽ phá hủy biến nằm chung Cache line bên cạnh! Giải pháp sạch nhất cho dự án lớn là cấu hình 1 vùng MPU `Non-Cacheable / Shareable` riêng cho toàn bộ DMA buffers.',
          '**3. Tính băng thông & Độ trễ Ring Buffer thực tế:** Ví dụ nhận UART `921600 bps` (8N1 = 10 bit/byte → `92,160 byte/s`, tức `10.85 µs/byte`). Nếu dùng Circular DMA buffer `512 byte`, thời gian đi hết nửa buffer (`HT` → `TC`) là `256 × 10.85 µs = 2.78 ms`. Mọi tác vụ xử lý parser của bạn phải có worst-case latency `< 2.78 ms` để đảm bảo 0% ghi đè (overrun)!'
        ]
      }
    },
    'e3-l10': {
      chapter: {
        title: 'Chương 3 (P0 Thực chiến): Quy trình Tính Toán PDN `Z_target` Từng Bước & Kiểm chứng Lắp đặt Tụ Decoupling',
        paragraphs: [
          '**1. Ví dụ tính toán `Z_target` đầy đủ có đơn vị:** Giả sử hệ thống gồm STM32F407 + mạch ngoại vi chạy `V_DD = 3.3 V`, yêu cầu gợn áp nguồn tức thời không vượt quá `±3%` (`ΔV_max = 3.3 × 0.03 = 99 mV`) khi các chân I/O và ngoại vi chuyển mạch tạo bước nhảy dòng `ΔI_max = 0.8 A`. Khi đó trở kháng mục tiêu của mạng phân phối nguồn là `Z_target = ΔV_max / ΔI_max = 0.099 V / 0.8 A = 123.75 mΩ` từ DC đến tần số gối `f_knee = 0.5 / t_r`.',
          '**2. Vai trò thống trị của `L_mount` ở tần số cao:** Trở kháng tự cảm của một đường mạch + cặp via nối tụ decoupling có `L_mount = 2.0 nH` tại tần số `f = 50 MHz` đã là `X_L = 2πfL = 2π × 50×10⁶ × 2×10⁻⁹ = 0.628 Ω = 628 mΩ` — cao gấp 5 lần `Z_target`! Điều này chứng minh rằng một tụ `100 nF` đắt tiền nhưng nối qua dây mảnh dài 5 mm sẽ trở nên vô dụng ở dải > 30 MHz. Muốn giảm `L_mount` xuống `< 0.5 nH`: dùng vỏ 0402/0603, đặt pad sát cặp chân nguồn, kéo dây rộng nhất có thể tới cặp via đôi trực tiếp xuống mặt phẳng GND cách bề mặt `≤ 0.1–0.2 mm`.',
          '**3. Tránh bẫy Anti-Resonance:** Khi ghép song song tụ `10 µF` (tự cảm ở > 1 MHz) với tụ `100 nF` (vẫn mang tính dung ở 1–15 MHz), tại tần số mà cảm kháng tụ lớn bằng dung kháng tụ nhỏ, chúng tạo mạch cộng hưởng LC song song đẩy đỉnh trở kháng lên gấp nhiều lần `Z_target`. Giải pháp hiện đại (Eric Bogatin): dùng nhiều tụ **cùng một giá trị lớn nhất trong cùng vỏ nhỏ nhất** (vd 4–6 tụ `1 µF` hoặc `100 nF` 0402 X7R giống hệt nhau) đặt phân tán quanh IC kết hợp cặp mặt phẳng Power/GND sát nhau trên bo 4 lớp.'
        ]
      }
    },
    'e4-l4': {
      chapter: {
        title: 'Chương 4 (P0 Chuyên sâu): Giải phẫu Linker Script (`.ld`), Khởi tạo `.data`/`.bss` & Phân tích Ngân sách RAM/Flash từ `.map`',
        paragraphs: [
          '**1. Từ `Reset_Handler` đến `main()` (Startup Sequence):** Trước khi dòng đầu tiên của `main()` chạy, mã khởi động (`startup_stm32xxxx.s`) thực hiện 3 việc cốt tử dựa trên các ký hiệu do Linker Script định nghĩa: (1) Nạp con trỏ ngăn xếp `MSP` từ địa chỉ `0x0800_0000` (`_estack`); (2) Chép giá trị khởi tạo của các biến toàn cục có giá trị khác 0 (section `.data`) từ địa chỉ lưu trong Flash (`LMA = _sidata`) sang SRAM (`VMA = _sdata.._edata`); (3) Xóa sạch về 0 toàn bộ vùng biến chưa khởi tạo (section `.bss`, từ `_sbss` đến `_ebss`), rồi gọi `SystemInit()` và `main()`.',
          '**2. Đọc file `.map` và lệnh `arm-none-eabi-size` để kiểm soát tràn bộ nhớ:** Chạy `arm-none-eabi-size -A firmware.elf` cho ra 3 cột sống còn: `Flash sử dụng = text + data`, `SRAM tĩnh sử dụng = data + bss`. Ví dụ trên STM32F103C8T6 (`64 KB Flash`, `20 KB SRAM`): nếu `text = 38400`, `data = 512`, `bss = 14848` → SRAM tĩnh chiếm `15.0 KB`, chỉ còn `5.0 KB` cho cả Stack chính + Heap! Mở file `.map` tìm các hàm/mảng lớn nhất (vd `printf` kéo theo ~15 KB Flash nếu quên cờ `--specs=nano.specs` hoặc mảng tĩnh quá lớn) để cắt giảm có cơ sở.',
          '**3. Cờ biên dịch an toàn bắt buộc cho ARM Cortex-M:** Luôn bật `-Wall -Wextra -Werror=implicit-function-declaration -ffunction-sections -fdata-sections` kết hợp cờ linker `-Wl,--gc-sections` (loại bỏ hàm/biến thừa không gọi tới) và `-Wl,-Map=build/app.map,--cref` để tự động xuất bản đồ bộ nhớ sau mỗi lần build.'
        ]
      }
    },
    'e4-l5': {
      chapter: {
        title: 'Chương 3 (P0 Quyết định Kiến trúc): Ma trận Lựa chọn Bare-Metal (Superloop/FSM) vs FreeRTOS & Tính Stack/Heap Thực tế',
        paragraphs: [
          '**1. Khi nào Bare-Metal (FSM + Interrupt/DMA) TỐT HƠN RTOS?** Đừng lạm dụng FreeRTOS cho mọi dự án! Hãy chọn **Bare-Metal + State Machine** khi: (a) MCU tài nguyên rất nhỏ (`SRAM ≤ 8–16 KB`, vd STM32F030/F103 giá rẻ); (b) Số tác vụ đơn giản (đọc 1–2 cảm biến, điều khiển 1 vòng PID cố định thời gian trong ngắt Timer); (c) Yêu cầu độ trễ cực thấp, dễ chứng minh tính tất định (deterministic) và thời gian boot `< 5 ms`.',
          '**2. Khi nào BẮT BUỘC lên FreeRTOS?** Khi hệ thống có **từ 3 luồng bất đồng bộ với chu kỳ thời gian khác nhau rõ rệt** — ví dụ Capstone Dashboard: (1) Task Safety/CAN ưu tiên cao chu kỳ 10 ms, (2) Task đọc cảm biến VL53L0X/MPU6050 chu kỳ 20–50 ms, (3) Task vẽ màn hình SPI TFT nặng 40 ms, (4) Task BLE/CLI nền. Nếu viết Superloop, 40 ms vẽ màn hình sẽ chặn cứng vòng điều khiển an toàn; dùng RTOS giúp Task Safety giành CPU ngay sau vài micro-giây!',
          '**3. Chọn mô hình Heap chuẩn công nghiệp (`heap_4` vs Static Allocation):** Tránh tuyệt đối `heap_1` (không giải phóng được), `heap_2` (phân mảnh) và `malloc` chuẩn của C (không thread-safe). Sản phẩm thương mại dùng **`heap_4.c`** (có gộp khối liền kề chống phân mảnh) chỉ để cấp phát lúc khởi động, hoặc **`configSUPPORT_STATIC_ALLOCATION = 1`** (`xTaskCreateStatic`, `xQueueCreateStatic`) để cấp phát 100% ở thời điểm biên dịch — loại trừ vĩnh viễn lỗi hết Heap lúc chạy!'
        ]
      }
    },
    'e4-l6': {
      chapter: {
        title: 'Chương 3 (P0 Thực chiến): Chi phí Thời gian Log (`printf` UART vs SEGGER RTT) & Chiến lược Mock Hardware cho Unit Test',
        paragraphs: [
          '**1. So sánh định lượng độ trễ Log:** In 1 dòng log 60 ký tự qua `UART 115200 bps` kiểu blocking (`HAL_UART_Transmit`) mất `60 × 10 / 115200 = 5.21 ms` — trong 5.21 ms đó, vòng điều khiển 1 kHz bị lỡ 5 chu kỳ và gói CAN 500 kbps bị tràn sạch FIFO! Ngược lại, ghi 60 ký tự vào **SEGGER RTT** (vùng Ring Buffer trong SRAM đọc qua SWD không làm dừng CPU) chỉ mất `~1–3 µs` — nhanh hơn gấp **~2000 lần**.',
          '**2. Quy tắc thiết kế Firmware dễ Unit Test trên PC (Host-Based Testing):** Để chạy hàng trăm test case trên PC bằng `Unity`/`CMock` trong 0.2 giây mà không cần cắm mạch STM32: mọi module logic (PID, CAN protocol parser, VL53L0X safety state machine, ring buffer) **TUYỆT ĐỐI KHÔNG `#include "stm32f4xx_hal.h"` trực tiếp**. Thay vào đó, tiêm phụ thuộc qua struct interface (chứa con trỏ hàm `i2c_read`, `get_tick_ms`, `set_motor_pwm`) để test trên PC thay bằng hàm giả lập (Fake/Mock) kiểm tra mọi ca biên: timeout, gói tin hỏng CRC, cảm biến mất kết nối!'
        ]
      }
    },
    'e5-l3': {
      chapter: {
        title: 'Chương 3 (P0 Tính toán Năng lượng): Bảng So sánh Chế độ Ngủ STM32 & Tính Toán Tuổi Thọ Pin Thực Tế',
        paragraphs: [
          '**1. Phân biệt 3 mức ngủ kinh điển (tham chiếu STM32L4 / STM32F4):** (a) **Sleep Mode**: tắt xung CPU, ngoại vi vẫn chạy, thức dậy trong vài chu kỳ clock (`< 1 µs`), tiêu thụ cỡ vài mA; (b) **Stop Mode**: tắt PLL/HSE/HSI, giữ nguyên toàn bộ nội dung SRAM & thanh ghi, thức dậy qua EXTI/RTC trong `~5–20 µs`, tiêu thụ chỉ `~1–10 µA` (STM32L4) hoặc `~100–350 µA` (STM32F4); (c) **Standby Mode**: tắt gần như toàn bộ nguồn lõi, mất SRAM (trừ Backup Domain), thức dậy tương đương Reset hệ thống, tiêu thụ `< 1–3 µA`.',
          '**2. Ví dụ tính tuổi thọ pin đầy đủ (Pin Li-ion 18650 `2500 mAh` hoặc CR2032 `220 mAh`):** Một bộ đo môi trường chạy chu kỳ 60 giây: thức dậy `120 ms` đọc cảm biến & gửi gói BLE tiêu thụ trung bình `22 mA`, ngủ `59.88 s` ở chế độ Stop tốn `8 µA` (`0.008 mA`).\n• Dòng trung bình: `I_avg = (22 × 0.12 + 0.008 × 59.88) / 60 = (2.64 + 0.479) / 60 = 0.052 mA = 52 µA`.\n• Với pin hữu dụng `80% × 220 mAh = 176 mAh` (CR2032): thời lượng lý thuyết `176 / 0.052 ≈ 3,385 giờ ≈ 141 ngày`.\n• Nếu quên tắt 1 điện trở pull-up ngoài `10 kΩ` đang kéo xuống GND ở `3.3 V`: riêng chân đó rò thêm `3.3 V / 10 kΩ = 330 µA` — làm dòng trung bình vọt lên `382 µA`, giảm tuổi thọ pin từ **141 ngày tụt xuống còn 19 ngày**!',
          '**3. Danh sách 5 "kẻ trộm micro-Ampe" hay gặp nhất trên PCB:** (1) Chân GPIO để chế độ Input số thả nổi khiến cặp MOSFET đầu vào bán dẫn liên tục; (2) Điện trở phân áp đo pin nối thẳng VBAT xuống GND (`20k + 10k` ở 8.4 V ngốn tới `280 µA` liên tục — phải cắt bằng P-MOSFET/high-side switch khi ngủ!); (3) Dòng tĩnh `I_q` của LDO cũ (`AMS1117` ngốn tới `5 mA` không tải → phải đổi sang LDO low-Iq như `MCP1700` `1.6 µA` hoặc `TPS7A02` `25 nA`); (4) Cổng Debug SWD vẫn cắm cáp ST-Link; (5) Rò dòng qua chân ESD của IC ngoại vi đã tắt nguồn nhưng chân UART/I2C của MCU vẫn giữ mức HIGH (Back-powering).'
        ]
      }
    },
    'e5-l6': {
      chapter: {
        title: 'Chương 4 (P0 An toàn Chức năng): Tính Toán Cửa Sổ Sai Số `LSI` cho `IWDG` & Thiết Kế Chuỗi Hardware Safe State',
        paragraphs: [
          '**1. Tính `IWDG` có tính tới dung sai khắc nghiệt của bộ dao động `LSI`:** Trên STM32F407 (Datasheet DS8626 Table 39), xung nội `LSI` có giá trị danh định `32 kHz`, nhưng thực tế dao động từ **`17 kHz` (min) đến `47 kHz` (max)** theo nhiệt độ và lô sản xuất! Giả sử bạn đặt `Prescaler = 64`, `Reload = 499` (500 tick):\n• Danh định (32 kHz): `T_nom = (64 × 500) / 32,000 = 1.00 s`.\n• Trường hợp nhanh nhất (47 kHz): `T_min = (64 × 500) / 47,000 = 0.68 s` → Supervisor PHẢI nạp lại IWDG với chu kỳ `< 0.50 s` để không bao giờ bị reset oan!\n• Trường hợp chậm nhất (17 kHz): `T_max = (64 × 500) / 17,000 = 1.88 s` → Hệ thống phải đảm bảo an toàn cơ khí ngay cả khi phải chờ tối đa `1.88 s` mới reset!',
          '**2. Nguyên tắc Hardware Safe State (An toàn không phụ thuộc phần mềm):** Trong thời gian MCU đang Reset (`NRST = LOW`), đang nạp firmware, hoặc mất xung clock, mọi chân GPIO đều trở về trạng thái trở kháng cao (`Hi-Z / Analog`). Mạch phần cứng PHẢI tự đưa tải nguy hiểm (động cơ TB6612FNG, MOSFET nguồn, rơ-le) về trạng thái TẮT bằng điện trở kéo cứng: đặt `10 kΩ pull-down` trên chân `STBY` / `PWMA` / `PWMB` của `TB6612FNG` để khi MCU im lặng, driver lập tức vào Standby ngắt dòng động cơ.'
        ]
      }
    },
    'b2-l8': {
      chapter: {
        title: 'Chương 3 (P0 Thực chiến): Xử lý Framing TCP, Non-Blocking `epoll` & Lọc Khung Lỗi `SocketCAN` Trên Embedded Linux',
        paragraphs: [
          '**1. Nguyên tắc vàng TCP Framing:** TCP là luồng byte liên tục (byte stream), KHÔNG phải gói tin rời rạc. Một lần `send(100 bytes)` ở phía gửi có thể tách thành `read() = 37` rồi `read() = 63` ở phía nhận, hoặc gộp 2 gói liền nhau. Giao thức nhúng trên TCP bắt buộc có khung rõ ràng: `[Magic 2B][Length 2B][Payload N B][CRC16 2B]` kết hợp vòng lặp gom đủ byte vào buffer.',
          '**2. Bật khung lỗi (Error Frames) & Bộ lọc phần cứng trên `SocketCAN`:** Dùng `setsockopt(s, SOL_CAN_RAW, CAN_RAW_FILTER, ...)` để nhân Linux lọc sẵn chỉ những CAN ID cần thiết (giảm tải đánh thức user-space), và bật `CAN_RAW_ERR_FILTER` để ứng dụng phát hiện tức thì tình trạng `CAN_ERR_BUSOFF` hay `CAN_ERR_ACK` rồi kích hoạt cảnh báo an toàn trên màn hình hoặc tự khôi phục qua `ip link set can0 type can bitrate 500000 restart-ms 100`.'
        ]
      }
    },
    'b2-l9': {
      chapter: {
        title: 'Chương 3 (P0 Thực chiến): U-Boot `FIT Image` (Xác thực SHA256/RSA) & Cơ chế Tự động Quay lui A/B (`bootcount`)',
        paragraphs: [
          '**1. Tại sao sản phẩm thương mại bỏ `zImage + dtb` rời để dùng `FIT Image (.itb)`?** Flat Image Tree đóng gói Kernel, Device Tree và Initramfs vào một tệp duy nhất kèm chữ ký số (RSA/ECDSA) và băm SHA-256. U-Boot kiểm tra tính toàn vẹn trước khi nhảy vào Kernel, chặn hoàn toàn việc nạp kernel lỗi hoặc bị chỉnh sửa trái phép.',
          '**2. Cơ chế chống "brick" thiết bị khi OTA thất bại (`bootcount` + `bootlimit`):** Khi cập nhật firmware sang phân vùng B, U-Boot tăng biến `bootcount` (lưu trong thanh ghi RTC không mất khi soft reset hoặc môi trường chuyên dụng) mỗi lần khởi động. Nếu Linux khởi động thành công và dịch vụ ứng dụng tự kiểm tra OK, user-space đặt `bootcount = 0`. Nếu Kernel Panic 3 lần liên tiếp (`bootcount > bootlimit = 3`), U-Boot tự động chạy `altbootcmd` chuyển ngược về phân vùng A ổn định!'
        ]
      }
    },
    'b2-l11': {
      chapter: {
        title: 'Chương 3 (P0 Thực chiến): Quy trình 4 Bước Bắt Bệnh Treo Ứng Dụng, Rò Bộ Nhớ & Nghẽn CPU Trên Bo Embedded Linux',
        paragraphs: [
          '**1. Chẩn đoán Crash (`SIGSEGV`/`SIGBUS`) tại hiện trường với `Core Dump` + Cross-GDB:** Bật `ulimit -c unlimited` và trỏ `/proc/sys/kernel/core_pattern` vào phân vùng log; khi ứng dụng crash ngoài hiện trường, mang tệp `core` về PC chạy `arm-linux-gnueabihf-gdb ./app_with_symbols ./core` rồi gõ `bt full` để thấy chính xác dòng code C, biến cục bộ và địa chỉ con trỏ NULL gây lỗi.',
          '**2. Phân biệt CPU-bound vs I/O-bound và săn rò RAM:** Dùng `top -H -p <pid>` để xem luồng (thread) nào ngốn CPU; dùng `strace -f -T -p <pid>` để thấy lời gọi hệ thống (`ioctl`, `read`, `futex`) nào bị kẹt; kiểm tra rò bộ nhớ dài hạn qua `VmRSS` trong `/proc/<pid>/status` hoặc chạy kiểm tra dưới `valgrind --leak-check=full` / biên dịch cùng `-fsanitize=address` (ASan) trên môi trường staging.'
        ]
      }
    }
  };

  if (window.LexiApp.EMBEDDED_TEXTBOOK) {
    Object.keys(EMB_TB_APPEND).forEach((lid) => {
      const tb = window.LexiApp.EMBEDDED_TEXTBOOK[lid];
      if (tb && Array.isArray(tb.chapters) && !tb.__v37Enriched) {
        tb.chapters.push(EMB_TB_APPEND[lid].chapter);
        tb.readMin = (tb.readMin || 12) + 6;
        tb.__v37Enriched = true;
      }
    });
  }

  // 5. PCB Textbook Gap Closers (Circuit Fundamentals Thévenin/Norton, Inrush/Reverse-Polarity, SI Critical Length, Bring-up Continuity Table)
  const PCB_TB_APPEND = {
    'pcb-l1': {
      title: 'Chương 4 (P0 Nền tảng Mạch): Phân tích Mạch Tương đương Thévenin / Norton & Luật Trở kháng Nguồn Trước Khi Vẽ Schematic',
      body: [
        '**1. Tại sao kỹ sư PCB phải thành thạo Thévenin trước khi mở Altium/KiCad?** Mọi khối mạch phức tạp (cầu phân áp đo pin, bộ lọc RC, đầu ra cảm biến) khi nhìn từ ngõ vào tầng kế tiếp đều quy giản thành 1 nguồn áp `V_th` nối tiếp 1 điện trở `R_th`. Nếu tầng sau có trở kháng đầu vào `R_in` không đủ lớn (`R_in ≥ 10–100 × R_th`), điện áp đo được sẽ bị tụt theo hệ số `R_in / (R_th + R_in)` gọi là hiệu ứng tải (Loading Effect).',
        '**2. Bài toán kiểm chứng MCU Minimum System (STM32):** Trước khi đóng băng Schematic, kiểm tra đủ 6 khối sống còn: (1) Nguồn `VDD/VSS` có 1 tụ `100 nF` cho MỖI cặp chân + 1 tụ bulk `4.7–10 µF`; (2) `VDDA/VSSA` lọc riêng qua Ferrite Bead; (3) `NRST` có tụ `100 nF` xuống GND (STM32 có pull-up nội ~40 kΩ, có thể thêm `10 kΩ` ngoài trong môi trường nhiễu); (4) `BOOT0` kéo xuống GND qua `10 kΩ`; (5) Thạch anh HSE + `C1/C2` tính đúng `2(C_L − C_stray)`; (6) Đầu nạp SWD 4–5 chân (`3V3, SWDIO, SWCLK, GND, NRST`).'
      ]
    },
    'pcb-l6': {
      title: 'Chương 4 (P0 Bảo vệ Nguồn): Tính Dòng Xung Khởi Động (Inrush Current) & Thiết Kế Chống Ngược Cực P-MOSFET Chuẩn',
      body: [
        '**1. Tính Inrush Current khi cắm nóng pin 2S LiPo / Adapter:** Nếu đầu vào bo mạch có tổng tụ bulk `C_bulk = 220 µF` và công tắc cơ đóng trong `Δt = 0.5 ms` với `V_in = 8.4 V`, dòng nạp xung lý thuyết `I_inrush ≈ C · (ΔV / Δt) = 220×10⁻⁶ × (8.4 / 0.0005) ≈ 3.7 A` (thực tế bị giới hạn bởi nội trở dây/ESR nhưng vẫn dễ đạt `10–30 A` gây tóe lửa giắc cắm, sập nguồn khác trên cùng bus hoặc quá áp cộng hưởng `L_wire–C_in` làm chết IC Buck!). Cách xử lý: chọn IC Buck có Soft-Start, đặt tụ điện phân có ESR vừa phải song song MLCC để dập cộng hưởng (`TI AN-2162`), hoặc dùng mạch Soft-Start RC ở chân Gate P-MOSFET.',
        '**2. Mắc P-MOSFET chống ngược cực KHÔNG ĐƯỢC NGƯỢC CHIỀU D-S:** Khác với khóa tải thông thường, P-MOSFET chống ngược cực nối **Drain về phía Nguồn vào (`+VBAT`)**, **Source về phía Tải**, Gate kéo xuống GND qua điện trở `100 kΩ` (và thêm Zener `10–12 V` giữa `S–G` nếu `V_in` có thể vượt `|V_GS(max)|` của MOSFET). Khi cắm đúng cực: body diode dẫn trước đưa `V_S ≈ V_in − 0.7 V` → `V_GS = −V_S < V_GS(th)` → MOSFET bật hoàn toàn, tổn hao chỉ `I² · R_DS(on)` (vài chục mV thay vì 0.7 V của diode thường!). Khi cắm ngược cực: body diode khóa ngược và `V_GS > 0` → MOSFET tắt hoàn toàn bảo vệ 100% mạch!'
      ]
    },
    'pcb-l7': {
      title: 'Chương 4 (P0 Phân biệt Tốc độ Cao): Chiều dài Tới hạn `L_crit` & Cách Phân Tách Bài Toán Tốc độ Thấp vs High-Speed',
      body: [
        '**1. Không áp dụng máy móc quy tắc High-Speed cho mọi dây:** Một đường LED `1 Hz` hoặc nút bấm không cần cân bằng độ dài hay kiểm soát trở kháng 50 Ω. Ngược lại, **bất kỳ đường nào dài hơn `L_crit = t_r / (6 · t_pd)`** đều có hành vi đường truyền (Transmission Line). Trên FR-4 (`t_pd ≈ 6.0 ps/mm` cho microstrip, `~6.8 ps/mm` cho stripline): nếu `t_r = 1 ns` → `L_crit ≈ 28 mm`; nếu `t_r = 10 ns` (GPIO tốc độ thấp) → `L_crit ≈ 278 mm`!',
        '**2. Mẹo kỹ sư cực hiệu quả trên STM32:** Giảm thanh ghi `GPIOx->OSPEEDR` xuống `LOW` cho các chân điều khiển relay/LED/CS chậm giúp tăng `t_r` từ `~1.5 ns` lên `~8–15 ns` — cắt giảm bức xạ EMI bậc cao đi hàng chục dB mà KHÔNG tốn thêm một linh kiện nào trên PCB!'
      ]
    },
    'pcb-l12': {
      title: 'Chương 4 (P0 Thực chiến Bring-Up): Bảng Chuẩn Kiểm Tra Thông Mạch Nguội & Định Mức Dòng Giới Hạn Lần Đóng Điện Đầu Tiên',
      body: [
        '**1. Bảng kiểm tra nguội bằng DMM (CHƯA cấp điện):** Đo điện trở giữa từng rail với `GND` (que đen ở `GND`, que đỏ ở rail nguồn; chờ tụ nạp ổn định 2–3 giây):\n• **`VBAT / 12V ↔ GND`**: phải `> 1 kΩ` (nếu `< 50 Ω` → NGHI NGỜ chập diode TVS ngược chiều, tụ phân cực lắp ngược hoặc cầu thiếc).\n• **`5V ↔ GND` & `3.3V ↔ GND`**: thường từ vài trăm Ω đến vài chục kΩ (nếu `< 20 Ω` → NGỪNG cấp điện ngay, kiểm tra chân IC QFN/LQFP bằng kính hiển vi hoặc phương pháp bơm dòng nhỏ `1 V / 0.5 A` + camera nhiệt/cồn IPA để tìm linh kiện nóng!).',
        '**2. Trình tự đóng điện 4 bước có đo kiểm định lượng:** (Bước 1) Đặt nguồn Lab đúng điện áp danh định, **giới hạn dòng `I_limit = 50–100 mA`** (với mạch MCU chưa gắn động cơ) → bật nguồn, kiểm tra nguồn không nhảy sang chế độ CC (Constant Current) và không có linh kiện nào nóng bất thường; (Bước 2) Đo điện áp thực từng rail (`3.30 V ± 2%`, `5.00 V ± 3%`) và đo ripple bằng Oscilloscope đầu dò lò xo đất ngắn; (Bước 3) Kiểm tra chân `NRST` ở mức `3.3 V` và xung thạch anh 8 MHz; (Bước 4) Kết nối ST-Link đọc `SWD IDCODE`, nạp firmware Blink/UART Hello rồi mới mở dòng tải và gắn động cơ/ngoại vi công suất!'
      ]
    }
  };

  if (window.LexiApp.EMBEDDED_PCB_TEXTBOOK) {
    Object.keys(PCB_TB_APPEND).forEach((lvId) => {
      const tb = window.LexiApp.EMBEDDED_PCB_TEXTBOOK[lvId];
      if (tb && Array.isArray(tb.chapters) && !tb.__v37Enriched) {
        tb.chapters.push(PCB_TB_APPEND[lvId]);
        tb.readMins = (tb.readMins || 15) + 5;
        tb.__v37Enriched = true;
      }
    });
  }

  window.LexiApp.CURRICULUM_MASTERY_V37 = {
    version: '2.1.0',
    map: MASTERY_MAP,
    get: function (id) { return MASTERY_MAP[id] || null; },
    enrichedEmbeddedIds: Object.keys(EMB_TB_APPEND),
    enrichedPcbIds: Object.keys(PCB_TB_APPEND)
  };
})();
