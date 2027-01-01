window.LexiApp = window.LexiApp || {};

window.LexiApp.EMBEDDED_DATA = {
  pdfUrl: 'docs/Lo_Trinh_Tieng_Anh_va_Ky_Thuat_Nhung_A_den_B.pdf',

  phases: [
    {
      id: 'E1',
      track: 'A',
      code: 'E1 · Tháng 1–2',
      hours: '~105 giờ',
      title: 'Nền tảng Điện tử Phần cứng & Lập trình C chuẩn cho Nhúng',
      goal: 'Hiểu bản chất dòng điện/linh kiện để vẽ mạch không cháy board và nắm chắc con trỏ, bitwise, bộ nhớ C trước khi đụng vi điều khiển.',
      lessons: [
        {
          id: 'e1-l1',
          tag: 'Điện tử',
          title: 'Định luật Ohm, Kirchhoff (KVL/KCL), Cầu phân áp & Mạch lọc RC',
          desc: 'Tính điện áp, dòng điện, công suất linh kiện (tránh chọn trở 1/4W khi công suất rơi vượt mức), thiết kế cầu phân áp đọc điện áp vào ADC và bộ lọc thông thấp RC khử nhiễu nút nhấn/cảm biến.',
          formula: 'U = I × R  |  P = U × I = I²R  |  Vout = Vin × R2/(R1+R2)  |  fc = 1 / (2πRC)',
          lab: 'Mô phỏng cầu phân áp & mạch lọc RC trên Falstad/LTspice, sau đó ráp mạch thật trên Breadboard và đo bằng đồng hồ vạn năng.'
        },
        {
          id: 'e1-l2',
          tag: 'Điện tử',
          title: 'Linh kiện thụ động & tích cực: Trở, Tụ Decoupling 100nF, Cuộn cảm, Diode',
          desc: 'Phân biệt tụ hóa lọc nguồn tần số thấp và tụ gốm 100nF lọc nhiễu cao tần (Decoupling đặt sát chân IC). Nắm rõ Diode chỉnh lưu, chống ngược cực, Schottky (sụt áp thấp), Zener (ổn áp), TVS (chống phóng tĩnh điện ESD) và Diode dập xung ngược (Flyback) khi điều khiển Relay/Động cơ.',
          formula: 'R_LED = (Vcc − Vf) / If  |  Ví dụ: (3.3V − 2.0V) / 0.01A = 130Ω → chọn 150Ω–220Ω',
          lab: 'Dùng đồng hồ vạn năng đo kiểm phân cực Diode, đo điện trở thực tế và thử nghiệm mạch dập xung ngược trên LTspice.'
        },
        {
          id: 'e1-l3',
          tag: 'Điện tử',
          title: 'Đóng cắt tải lớn bằng Transistor BJT, MOSFET (N/P) & Optocoupler',
          desc: 'Chân vi điều khiển chỉ xuất được 10–25mA ở 3.3V. Học cách dùng BJT (2N2222) và đặc biệt là Logic-level MOSFET kênh N/P (AO3400, IRLZ44N) để đóng cắt Relay, động cơ, LED công suất an toàn, kết hợp Optocoupler cách ly chống nhiễu.',
          formula: 'N-MOSFET mở hoàn toàn khi Vgs > Vgs(th) (chọn loại Logic-level mở tốt ở 3.3V)',
          lab: 'Mô phỏng mạch MOSFET kênh N đóng cắt tải 12V từ xung điều khiển 3.3V trên LTspice và kiểm tra công suất tản nhiệt trên MOSFET.'
        },
        {
          id: 'e1-l4',
          tag: 'Điện tử',
          title: 'Mạch nguồn nhúng (LDO vs Buck) & Điện tử số (Pull-up / Pull-down)',
          desc: 'So sánh IC ổn áp tuyến tính LDO (AMS1117, AP2112 — sạch nhiễu nhưng nóng khi áp rơi lớn: P_nhiệt = (Vin − Vout) × I) với nguồn xung Buck/Boost (hiệu suất 85–95%). Nắm chắc hệ nhị phân/Hex, bù 2, mức logic 3.3V vs 5V, trạng thái thả nổi (Floating) và điện trở kéo lên/kéo xuống (Pull-up/Pull-down).',
          formula: '0xFF = 255 = 0b1111_1111  |  P_LDO = (Vin − Vout) × I_load',
          lab: 'Ráp nút nhấn Pull-up ngoài 10kΩ trên Breadboard, đo mức điện áp chân tín hiệu khi thả nổi vs khi có điện trở kéo lên.'
        },
        {
          id: 'e1-l5',
          tag: 'C Nhúng',
          title: 'Kiểu dữ liệu chuẩn stdint.h & Phép toán Bitwise (Xương sống thanh ghi)',
          desc: 'Luôn dùng uint8_t, int16_t, uint32_t từ <stdint.h> để kiểm soát chính xác số byte. Thành thạo 6 phép Bitwise (&, |, ^, ~, <<, >>) để bật bit, xóa bit, đảo bit, kiểm tra bit và tạo Bitmask cấu hình thanh ghi phần cứng.',
          formula: 'Set: reg |= (1U << n)  |  Clear: reg &= ~(1U << n)  |  Toggle: reg ^= (1U << n)  |  Check: (reg >> n) & 1U',
          lab: 'Hoàn thành 20 bài tập Bitwise bằng C (biên dịch GCC trên VS Code): tách/ghép 2 byte, đảo thứ tự bit, đóng gói thanh ghi giả lập 32-bit.'
        },
        {
          id: 'e1-l6',
          tag: 'C Nhúng',
          title: 'Con trỏ, Địa chỉ Thanh ghi, Con trỏ hàm, Struct/Union & Từ khóa volatile',
          desc: 'Hiểu bản chất con trỏ trỏ thẳng tới địa chỉ phần cứng, dùng con trỏ hàm làm Callback/Bảng trạng thái, hiểu Struct padding/alignment, dùng Union tách byte gói tin. Nắm sống còn từ khóa volatile (cấm compiler tối ưu sai thanh ghi & biến thay đổi trong ngắt), static, const, extern và bản đồ nhớ Flash (.text/.rodata) vs RAM (.data/.bss/Stack/Heap).',
          formula: '#define GPIOA_ODR  (*(volatile uint32_t *)0x4001080C)',
          lab: 'Làm Đồ án 1: Viết bộ giải mã khung truyền cảm biến (Header + Len + Payload + CRC8) dùng struct/union, con trỏ hàm và tách module .h/.c.'
        }
      ]
    },
    {
      id: 'E2',
      track: 'A',
      code: 'E2 · Tháng 3–5',
      hours: '~160 giờ',
      title: 'Hiểu Sâu Nguyên Lý Hoạt Động Vi Điều Khiển (ARM Cortex-M / STM32 Bare-Metal)',
      goal: 'Nắm tận gốc những gì xảy ra bên trong vi điều khiển từ lúc cấp nguồn 3.3V đến main(), tự viết driver ngoại vi từ thanh ghi và soi sóng bằng Logic Analyzer.',
      lessons: [
        {
          id: 'e2-l1',
          tag: 'Kiến trúc MCU',
          title: 'Lõi ARM Cortex-M, Bus Matrix, Memory Map 4GB & Quá trình Boot → main()',
          desc: 'Hiểu tập thanh ghi lõi CPU (R0–R12, SP, LR, PC, xPSR), hệ thống bus AHB/APB1/APB2 và không gian địa chỉ 4GB (Flash 0x0800_0000, SRAM 0x2000_0000, Peripheral 0x4000_0000). Truy vết từng bước Boot: đọc Vector Table → Reset_Handler trong file startup.s → copy .data từ Flash sang RAM → xóa 0 vùng .bss → cấu hình Clock → nhảy vào main(). Đọc hiểu Linker Script (.ld).',
          formula: 'Vector Table[0] = Initial MSP (đỉnh Stack)  |  Vector Table[1] = Reset_Handler()',
          lab: 'Mở STM32CubeIDE debug bước lệnh từ Reset_Handler, soi trực tiếp thanh ghi R0–PC và vùng nhớ 0x20000000 trong Memory Browser.'
        },
        {
          id: 'e2-l2',
          tag: 'Clock & Ngắt',
          title: 'Cây Xung Nhịp (Clock Tree – RCC) & Hệ thống Ngắt (NVIC / EXTI)',
          desc: 'Phân biệt nguồn xung HSI (nội), HSE (thạch anh ngoại), bộ nhân tần PLL (72MHz/100MHz) và Prescaler chia bus AHB/APB1/APB2. Hiểu nguyên tắc bắt buộc bật xung nhịp RCC trước khi ghi thanh ghi ngoại vi. Nắm cơ chế lưu 8 thanh ghi lên Stack khi có ngắt (Stacking), phân cấp Preemption vs Sub-priority và quy tắc viết hàm ngắt ISR chuẩn (ngắn gọn, dùng cờ volatile, không gọi delay).',
          formula: 'RCC->APB2ENR |= (1U << 4);  // Bật clock GPIOC trước khi cấu hình thanh ghi',
          lab: 'Tự cấu hình xung hệ thống dùng HSE + PLL và viết ngắt ngoài EXTI cho nút nhấn cập nhật cờ volatile.'
        },
        {
          id: 'e2-l3',
          tag: 'Ngoại vi',
          title: 'GPIO Thuần Thanh Ghi: Push-Pull vs Open-Drain & Chống dội phím',
          desc: 'Hiểu mạch tầng ra bên trong chân chip: Push-Pull (kéo cả mức 1 và 0) vs Open-Drain (chỉ kéo xuống 0, cần điện trở kéo lên — nền tảng của bus I2C). Nắm thanh ghi MODER, ODR, IDR và đặc biệt là BSRR (ghi nguyên tử không bị ngắt chen ngang phá dữ liệu).',
          formula: 'GPIOC->BSRR = (1U << 13); // Set PC13  |  GPIOC->BSRR = (1U << (13 + 16)); // Reset PC13',
          lab: 'Tự viết thư viện GPIO thuần thanh ghi điều khiển LED và viết bộ chống dội nút nhấn không chặn (Non-blocking Debounce dùng SysTick).'
        },
        {
          id: 'e2-l4',
          tag: 'Ngoại vi',
          title: 'Timer, SysTick, Xuất xung PWM, Input Capture & Đọc Encoder',
          desc: 'Hiểu cơ chế đếm Counter của Timer với 3 thanh ghi vàng: PSC (Prescaler), ARR (Auto-Reload), CCR (Capture/Compare). Tính chính xác tần số và Duty Cycle PWM để điều khiển độ sáng LED, tốc độ động cơ DC, góc Servo; dùng Input Capture đo độ rộng xung và chế độ Encoder Mode đọc vị trí trục quay.',
          formula: 'f_PWM = f_TIM / ((PSC + 1) × (ARR + 1))  |  Duty(%) = CCR / (ARR + 1) × 100%',
          lab: 'Viết hàm millis() bằng SysTick, xuất PWM điều khiển tốc độ quạt theo nhiệt độ và đo lại đúng tần số/Duty bằng Logic Analyzer.'
        },
        {
          id: 'e2-l5',
          tag: 'Ngoại vi',
          title: 'ADC 12-bit, Lọc nhiễu cảm biến & DMA (Direct Memory Access)',
          desc: 'Hiểu nguyên lý SAR ADC 12-bit (0–4095), thời gian lấy mẫu (Sampling Time), độ ổn định điện áp tham chiếu VREF. Kết hợp DMA Circular Mode để ngoại vi tự đổ dữ liệu cảm biến vào mảng RAM không tốn chu kỳ CPU, áp dụng lọc nhiễu Moving Average / Exponential Moving Average (EMA).',
          formula: 'V_in = (ADC_raw / 4095.0) × V_ref  |  y[n] = α·x[n] + (1−α)·y[n−1]',
          lab: 'Đọc đồng thời 3 kênh ADC bằng DMA Circular Mode, vẽ đồ thị tín hiệu trước và sau khi lọc trên SerialPlot.'
        },
        {
          id: 'e2-l6',
          tag: 'Giao tiếp',
          title: 'UART/RS485 (DMA + Idle Line + Ring Buffer), I2C, SPI & CAN 2.0 cơ bản',
          desc: 'Làm chủ 4 chuẩn giao tiếp cốt lõi: UART (bất đồng bộ, RS232/RS485, nhận chuỗi độ dài bất kỳ bằng DMA + Idle Line Interrupt + Ring Buffer); I2C (2 dây Open-Drain + Pull-up 4.7kΩ, Start/Stop/ACK/NACK, khắc phục lỗi treo bus); SPI (4 dây MOSI/MISO/SCK/CS, 4 chế độ CPOL/CPHA tốc độ MHz); và nguyên lý khung vi sai CAN 2.0.',
          formula: 'UART Frame: [Start(0)] [8 Data LSB-first] [Stop(1)]  |  I2C Address: 7-bit + R/W bit',
          lab: 'Hoàn thành Đồ án 2 (Quạt PWM + OLED I2C + Cảm biến) và Đồ án 3 (Ghi dữ liệu vào SPI Flash W25Q32 + CLI UART không mất byte), soi sóng thực tế trên PulseView.'
        }
      ]
    },
    {
      id: 'E3',
      track: 'A',
      code: 'E3 · Tháng 6–8',
      hours: '~160 giờ',
      title: 'Tự Thiết Kế Mạch Điện Tử (Schematic & PCB 2–4 Lớp — KiCad & Altium)',
      goal: 'Tự thiết kế trọn vẹn mạch vi điều khiển STM32 từ sơ đồ nguyên lý đến Layout PCB 2 & 4 lớp, xuất Gerber đặt gia công nhà máy, tự hàn SMD và nạp code chạy thật.',
      lessons: [
        {
          id: 'e3-l1',
          tag: 'Quy trình ECAD',
          title: 'Sơ đồ khối, Power Budget, Chọn linh kiện LCSC & Tạo Symbol/Footprint chuẩn',
          desc: 'Bắt đầu mọi thiết kế phần cứng bằng Block Diagram và bảng tính dòng tiêu thụ từng khối (Power Budget). Biết tra Datasheet chọn linh kiện SMD dễ hàn (0603/0805, SOIC, LQFP), kiểm tra tồn kho trên LCSC/DigiKey và tự tạo Symbol + Footprint + 3D Model khớp từng milimet.',
          formula: 'I_nguồn ≥ 1.5 × ΣI_tải_max  |  Luôn kiểm tra Pin 1 & kích thước pad trên Datasheet',
          lab: 'Lập bảng BOM sơ bộ cho board STM32 cá nhân và tự tạo hoàn chỉnh Symbol + Footprint cho 1 IC mới trên KiCad 8/9.'
        },
        {
          id: 'e3-l2',
          tag: 'Schematic STM32',
          title: 'Thiết kế Hệ tối thiểu Vi điều khiển STM32 (Nguồn USB-C, Lọc VDD, Thạch anh, SWD)',
          desc: 'Thiết kế chuẩn từng khối theo ST AN4488/AN2586: USB Type-C (bắt buộc có 2 trở 5.1kΩ kéo xuống GND ở CC1/CC2 để lấy 5V!), cầu chì tự phục hồi PTC + bảo vệ ngược cực + TVS ESD + LDO 3.3V; mỗi cặp VDD/VSS có 1 tụ gốm 100nF đặt sát chân IC + Ferrite Bead cho VDDA; thạch anh HSE tính đúng tụ tải; mạch Reset NRST + trở kéo xuống BOOT0 10kΩ; header nạp debug SWD.',
          formula: 'C1 = C2 ≈ 2 × (CL − C_stray)  |  Ví dụ CL = 12pF, C_stray ≈ 3pF → C1 = C2 = 18pF',
          lab: 'Hoàn thiện Schematic board STM32 trên KiCad và chạy kiểm tra lỗi điện ERC đạt 0 lỗi, 0 cảnh báo bỏ quên chân nguồn.'
        },
        {
          id: 'e3-l3',
          tag: 'PCB 2 lớp KiCad',
          title: 'Layout PCB 2 lớp, Tính độ rộng đường mạch IPC-2221, GND Pour & Đặt mạch thật',
          desc: 'Phân vùng rõ ràng (Nguồn – Analog – Digital – Giao tiếp), tính độ rộng đường mạch theo dòng điện (IPC-2221), giữ đường mạch thạch anh cực ngắn/đối xứng, phủ đồng GND Pour liền mạch khâu Via (Via Stitching), thiết lập Design Rules theo thông số nhà máy JLCPCB và chạy DRC sạch 0 lỗi.',
          formula: 'Tín hiệu thường: 0.2–0.25mm  |  Nguồn 3.3V/5V (~1A): 0.5–0.8mm  |  Via tiêu chuẩn: 0.3mm hole / 0.6mm pad',
          lab: 'Xuất Gerber + Drill + BOM + Pick-and-Place (CPL), đặt gia công 5 tấm mạch thật (Đồ án 4).'
        },
        {
          id: 'e3-l4',
          tag: 'Hàn & Bring-up',
          title: 'Kỹ thuật Hàn linh kiện dán SMD & Quy trình Bring-up Board 4 Bước An Toàn',
          desc: 'Thực hành hàn SMD bằng mỏ hàn chỉnh nhiệt + flux gel (kỹ thuật drag-soldering cho chân LQFP). Áp dụng quy trình Bring-up chuẩn kỹ sư để không bao giờ bốc khói: (1) Đo thông mạch kiểm tra chập 5V–GND và 3.3V–GND trước khi cấp điện → (2) Cấp nguồn giới hạn dòng → (3) Đo điện áp từng thanh nguồn → (4) Kết nối ST-Link đọc Chip ID & nạp firmware Blink LED.',
          formula: 'Tuyệt đối đo thông mạch (Continuity) giữa Vcc và GND trước lần cấp nguồn đầu tiên!',
          lab: 'Tự hàn hoàn chỉnh Board STM32 Đồ án 4, đo 3.3V ổn định và nạp thành công chương trình test LED/UART qua ST-Link.'
        },
        {
          id: 'e3-l5',
          tag: 'Altium & PCB 4 lớp',
          title: 'Làm chủ Altium Designer & Thiết kế PCB 4 Lớp Chuẩn Công Nghiệp (EMI/EMC)',
          desc: 'Chuyển sang Altium Designer: quản lý Multi-sheet Schematic, thư viện SchLib/PcbLib, bộ Design Rules nâng cao. Thiết kế Stackup 4 lớp (L1: Signal / L2: Solid GND Plane đặc liền mạch / L3: Power / L4: Signal), đi cặp vi sai Differential Pair (USB 90Ω, CAN/RS485 120Ω), thu gọn Hot Loop nguồn xung Buck và bố trí bảo vệ công nghiệp.',
          formula: 'Stackup 4 lớp chuẩn: Top (Sig) — Inner 1 (Solid GND) — Inner 2 (Power) — Bottom (Sig)',
          lab: 'Hoàn thành Đồ án 5: Thiết kế mạch công nghiệp 4 lớp (Buck 24V→5V/3.3V, STM32F4, RS485/CAN cách ly, bảo vệ TVS) bằng Altium Designer đạt 0 lỗi DRC.'
        }
      ]
    },
    {
      id: 'E4',
      track: 'A',
      code: 'E4 · Tháng 9–10',
      hours: '~105 giờ',
      title: 'Kiến Trúc Firmware Chuyên Nghiệp, Git/CMake & Hệ Điều Hành FreeRTOS',
      goal: 'Thoát khỏi kiểu code Superloop rối rắm, xây dựng kiến trúc phần mềm 4 tầng sạch, thành thạo Git/CMake và lập trình đa nhiệm ổn định bằng FreeRTOS.',
      lessons: [
        {
          id: 'e4-l1',
          tag: 'Kiến trúc FW',
          title: 'Kiến trúc 4 Tầng (HAL → Driver → Middleware → App) & Máy Trạng Thái FSM',
          desc: 'Tách biệt mã phụ thuộc phần cứng khỏi logic ứng dụng để đổi chip không phải viết lại code. Dùng Finite State Machine (FSM) và Event-driven thay cho chuỗi if/else lồng nhau và các lệnh delay() chặn CPU.',
          formula: 'App (FSM/Logic) → Middleware (RTOS/Buffer) → Device Drivers → Hardware/HAL',
          lab: 'Tái cấu trúc lại 1 dự án STM32 cũ sang kiến trúc 4 tầng và sơ đồ hóa FSM bằng Draw.io.'
        },
        {
          id: 'e4-l2',
          tag: 'FreeRTOS Core',
          title: 'Tasks, Preemptive Scheduler, Context Switch & Chống tràn Stack',
          desc: 'Hiểu rõ khi nào dùng Bare-metal và khi nào dùng RTOS. Nắm vòng đời Task (Running, Ready, Blocked, Suspended), Tick rate, cơ chế chuyển ngữ cảnh Context Switch, cách ước lượng Stack và giám sát lượng Stack dư thực tế.',
          formula: 'UBaseType_t freeStack = uxTaskGetStackHighWaterMark(NULL);  // Kiểm tra Stack dư',
          lab: 'Tạo 3 Task ưu tiên khác nhau trên STM32, dùng vTaskDelayUntil() đảm bảo chu kỳ lấy mẫu chính xác tuyệt đối.'
        },
        {
          id: 'e4-l3',
          tag: 'Đồng bộ RTOS',
          title: 'Queue, Semaphore (...FromISR), Mutex & Phòng tránh Deadlock / Priority Inversion',
          desc: 'Truyền dữ liệu an toàn giữa các Task bằng Queue; đánh thức Task từ hàm ngắt bằng Binary/Counting Semaphore hoặc Task Notification (bắt buộc dùng hậu tố FromISR); bảo vệ tài nguyên dùng chung (I2C/SPI/UART) bằng Mutex có Priority Inheritance chống đảo ngược ưu tiên; hiểu quản lý bộ nhớ heap_4.c.',
          formula: 'xSemaphoreGiveFromISR(xSem, &xHigherPriorityTaskWoken); portYIELD_FROM_ISR(xHigherPriorityTaskWoken);',
          lab: 'Hoàn thành Đồ án 6: Hệ thống 4 Task FreeRTOS chạy ngay trên Board PCB tự thiết kế (Cảm biến + FSM + OLED + UART CLI) liên tục 24h không treo.'
        },
        {
          id: 'e4-l4',
          tag: 'Quy trình Dev',
          title: 'Git/GitHub CLI, ARM-GCC Toolchain, Makefile / CMake & File .map',
          desc: 'Làm việc chuẩn kỹ sư phần mềm: nhánh Git (feature/fix/release), commit sạch, .gitignore chuẩn nhúng. Hiểu 4 bước biên dịch (Preprocess → Compile → Assemble → Link), tự viết CMakeLists.txt / Makefile và đọc file .map kiểm soát dung lượng Flash/RAM từng biến.',
          formula: 'arm-none-eabi-size firmware.elf  →  text (Flash) | data (Flash+RAM) | bss (RAM)',
          lab: 'Biên dịch dự án STM32 bằng dòng lệnh ARM-GCC + CMake trên Ubuntu/WSL2 mà không cần bấm nút Build của IDE.'
        }
      ]
    },
    {
      id: 'E5',
      track: 'A',
      code: 'E5 · Tháng 11–12',
      hours: '~105 giờ',
      title: 'Nhúng Nâng Cao Ứng Dụng: ESP32 / ESP-IDF, Bootloader OTA & Low-Power',
      goal: 'Hoàn thiện năng lực Full-stack MCU & IoT: làm chủ ESP-IDF, tự viết Custom Bootloader cập nhật firmware từ xa, tối ưu tiêu thụ điện mức µA và debug lỗi HardFault.',
      lessons: [
        {
          id: 'e5-l1',
          tag: 'ESP32 / IoT',
          title: 'ESP32 với ESP-IDF (C/FreeRTOS chuẩn), Wi-Fi, BLE GATT & MQTT/HTTPS',
          desc: 'Chuyển từ Arduino sang ESP-IDF chính hãng của Espressif. Xây dựng kết nối Wi-Fi có cơ chế tự nối lại (Reconnect FSM), truyền nhận dữ liệu thời gian thực qua MQTT Broker (EMQX/Mosquitto), lưu cấu hình bền vững trong NVS/LittleFS và thử nghiệm BLE GATT.',
          formula: 'idf.py set-target esp32s3  &&  idf.py build flash monitor',
          lab: 'Gửi dữ liệu cảm biến từ ESP32 qua MQTT lên Dashboard web và nhận lệnh điều khiển hai chiều theo thời gian thực.'
        },
        {
          id: 'e5-l2',
          tag: 'Bootloader & OTA',
          title: 'Custom Bootloader (STM32), Dịch Vector Table (VTOR) & Cập nhật OTA',
          desc: 'Chia phân vùng Flash (Bootloader Region + App Region + Metadata), kiểm tra mã băm CRC32 đảm bảo firmware không lỗi trước khi nhảy từ Bootloader sang App bằng cách cập nhật Stack Pointer và thanh ghi SCB->VTOR. Triển khai OTA trên ESP32.',
          formula: 'SCB->VTOR = APP_START_ADDR;  __set_MSP(*(volatile uint32_t*)APP_START_ADDR);  app_reset();',
          lab: 'Viết Bootloader STM32 nhỏ nhận file .bin mới qua UART, kiểm tra CRC32 và tự khởi động vào vùng Application.'
        },
        {
          id: 'e5-l3',
          tag: 'Độ tin cậy & Pin',
          title: 'Chế độ Low-Power (µA), Watchdog Timer (IWDG), Debug HardFault & Unit Test',
          desc: 'Thiết kế thiết bị chạy pin nhiều tháng với chế độ Sleep/Stop/Standby và đánh thức qua RTC Alarm/EXTI. Kích hoạt Independent Watchdog (IWDG) chống treo chip ngoài hiện trường; biết đọc thanh ghi Stack Frame (PC, LR, CFSR) khi xảy ra HardFault để truy đúng dòng C gây lỗi; viết Unit Test logic bằng Unity trên PC.',
          formula: 'HardFault Stack Frame: [R0, R1, R2, R3, R12, LR, PC (dòng lỗi!), xPSR]',
          lab: 'Hoàn thành Đồ án 7 (Tốt nghiệp Hướng A): Thiết bị IoT hoàn chỉnh có OTA + Low-Power + tài liệu & video thuyết trình 5 phút bằng Tiếng Anh!'
        }
      ]
    },
    {
      id: 'B2.1',
      track: 'B',
      code: 'B2.1 · Tháng 13–14',
      hours: '~105 giờ',
      title: '[Hướng B] Linux System Programming & Kiến trúc Embedded Linux',
      goal: 'Chuyển từ vi điều khiển (MCU) lên vi xử lý chạy Linux (MPU — Raspberry Pi / BeagleBone / QEMU): lập trình hệ thống POSIX và nắm 4 trụ cột Embedded Linux.',
      lessons: [
        {
          id: 'b2-l1',
          tag: 'Linux C/C++',
          title: 'Linux System Calls, Đa luồng POSIX (pthread) & Giao tiếp liên tiến trình (IPC)',
          desc: 'Làm chủ lập trình User Space trên Linux bằng C/C++: thao tác file/thiết bị qua open/read/write/ioctl/mmap, quản lý tiến trình (fork/exec), lập trình đa luồng POSIX Threads (pthread_mutex, pthread_cond), giao tiếp IPC (Pipe, Shared Memory, Message Queue, Unix/TCP Socket) và xử lý Signals.',
          formula: 'int fd = open("/dev/i2c-1", O_RDWR);  ioctl(fd, I2C_SLAVE, addr);',
          lab: 'Viết ứng dụng C++ đa luồng trên Ubuntu/Raspberry Pi đọc dữ liệu cảm biến qua /dev/i2c-1 và truyền qua TCP Socket.'
        },
        {
          id: 'b2-l2',
          tag: 'Embedded Linux',
          title: '4 Trụ cột Embedded Linux: Cross-Toolchain, U-Boot, Linux Kernel & RootFS',
          desc: 'Hiểu trọn chuỗi khởi động máy tính nhúng Linux: biên dịch chéo bằng arm-linux-gnueabihf-gcc / aarch64-linux-gnu-gcc; cấu hình Bootloader U-Boot (boot SD / TFTP + NFS); tải & cấu hình Linux Kernel bằng menuconfig; dựng Root Filesystem tối giản bằng BusyBox (/dev, /proc, /sys, /etc).',
          formula: 'make ARCH=arm64 CROSS_COMPILE=aarch64-linux-gnu- defconfig && make -j$(nproc)',
          lab: 'Tự biên dịch U-Boot + Linux Kernel + BusyBox RootFS và boot thành công trên QEMU hoặc Raspberry Pi/BeagleBone.'
        }
      ]
    },
    {
      id: 'B2.2',
      track: 'B',
      code: 'B2.2 · Tháng 15–16',
      hours: '~105 giờ',
      title: '[Hướng B] Device Tree, Linux Device Driver & Dựng Hệ Điều Hành Yocto/Buildroot',
      goal: 'Viết được driver chạy trong không gian nhân Linux (Kernel Space) và tự đóng gói bản phân phối Linux công nghiệp tối giản bằng Buildroot/Yocto.',
      lessons: [
        {
          id: 'b2-l3',
          tag: 'Device Tree',
          title: 'Device Tree (.dts/.dtsi → .dtb): Khai báo Phần cứng cho Linux Kernel',
          desc: 'Hiểu cách Linux tách biệt mô tả phần cứng (GPIO, chân I2C/SPI, địa chỉ thanh ghi, ngắt IRQ) khỏi mã nguồn Kernel. Biết đọc, chỉnh sửa Device Tree Overlay và biên dịch bằng dtc.',
          formula: 'dtc -I dts -O dtb -o my_overlay.dtbo my_overlay.dts',
          lab: 'Chỉnh sửa Device Tree để khai báo 1 thiết bị I2C/GPIO tùy biến và kiểm tra node hiển thị trong /proc/device-tree.'
        },
        {
          id: 'b2-l4',
          tag: 'Kernel Driver',
          title: 'Loadable Kernel Module (LKM) & Character Device Driver (/dev/...)',
          desc: 'Phân biệt ranh giới Kernel Space và User Space; viết module nạp nóng (insmod/rmmod/dmesg), đăng ký file thiết bị /dev/my_sensor với struct file_operations (open/read/write/ioctl), trao đổi dữ liệu an toàn qua copy_to_user/copy_from_user và tiếp cận Platform Driver.',
          formula: 'sudo insmod my_driver.ko && dmesg | tail -n 20 && cat /dev/my_sensor',
          lab: 'Viết Character Device Driver điều khiển LED/đọc nút nhấn hoặc cảm biến I2C trên Raspberry Pi và viết chương trình User Space gọi thử.'
        },
        {
          id: 'b2-l5',
          tag: 'Buildroot / Yocto',
          title: 'Đóng gói OS Nhúng bằng Buildroot & Yocto Project (BitBake, Recipes, Layers)',
          desc: 'Dùng Buildroot trước để nắm quy trình sinh ảnh hệ thống gọn nhẹ (~20–40MB); sau đó làm chủ tư duy Yocto Project: BitBake, viết Recipe (.bb/.bbappend), tạo Meta-layer riêng để nhúng sẵn Driver và ứng dụng công ty vào ảnh Linux.',
          formula: 'bitbake core-image-minimal  |  bitbake-layers create-layer meta-custom',
          lab: 'Dựng thành công ảnh Linux tùy biến bằng Buildroot hoặc Yocto chứa sẵn ứng dụng C++ của bạn tự chạy khi khởi động.'
        }
      ]
    },
    {
      id: 'B2.3',
      track: 'B',
      code: 'B2.3 · Tháng 17–18',
      hours: '~105 giờ',
      title: '[Hướng B] Chọn Mũi Nhọn Chuyên Sâu: Embedded Linux Gateway hoặc Automotive',
      goal: 'Định vị chuyên sâu chuẩn kỹ sư Middle/Senior quốc tế và hoàn thiện Đồ án Tốt nghiệp Hướng B.',
      lessons: [
        {
          id: 'b2-l6',
          tag: 'Mũi nhọn 1: Linux/Edge',
          title: 'Yocto Custom Layer, systemd Services, OTA A/B (Mender/RAUC) & Bảo mật Nhúng',
          desc: 'Tổ chức dịch vụ chạy nền bằng systemd, thiết lập cơ chế cập nhật hệ điều hành A/B partition an toàn chống mất điện giữa chừng (Mender/RAUC), bảo mật giao tiếp TLS/SSL, Secure Boot và chạy container Docker nhẹ trên ARM.',
          formula: 'systemctl enable --now my-gateway.service  |  journalctl -u my-gateway -f',
          lab: 'Đóng gói dịch vụ Gateway C++ thành systemd service trong Yocto Layer và kiểm thử tự khởi động lại khi gặp lỗi.'
        },
        {
          id: 'b2-l7',
          tag: 'Mũi nhọn 2: Automotive',
          title: 'CAN / CAN-FD, LIN, UDS Diagnostics, Chuẩn MISRA-C & Kiến trúc AUTOSAR Classic',
          desc: 'Đi sâu vào ngành ô tô & tự động hóa: mạng truyền thông CAN/CAN-FD & LIN, chẩn đoán lỗi ECU qua UDS (ISO 14229), viết mã an toàn tuân thủ quy tắc MISRA-C (kiểm tra tĩnh với Cppcheck/Clang-Tidy), hiểu kiến trúc phân lớp AUTOSAR Classic (MCAL, BSW, RTE, SWC) và quy trình V-Model / HIL Testing.',
          formula: 'AUTOSAR Classic: SWC (App) ↔ RTE ↔ BSW (Services/ECU/MCAL) ↔ MCU Hardware',
          lab: 'Hoàn thành Đồ án 8 (Tốt nghiệp Hướng B): Embedded Linux Gateway / Driver giao tiếp cảm biến hoặc thu khung CAN từ Board STM32 ở Hướng A!'
        }
      ]
    }
  ],

  gateCriteria: [
    { id: 'g1', title: 'Tiếng Anh đạt chuẩn Hướng A', desc: 'Đạt TOEIC L&R ≥ 750 (hoặc trình độ tương đương B1+/B2-), tự đọc Datasheet 50 trang mượt và thuyết trình dự án 5–10 phút.' },
    { id: 'g2', title: 'Làm chủ Nguyên lý Vi điều khiển', desc: 'Tự viết driver GPIO/Timer/UART/I2C/SPI từ thanh ghi hoặc LL trên STM32 mà không copy-paste mù quáng.' },
    { id: 'g3', title: 'Tự thiết kế & Chế tạo Board PCB thật', desc: 'Đã tự vẽ ít nhất 1 board PCB STM32 (KiCad/Altium), đặt gia công nhà máy, tự hàn SMD và nạp code chạy ổn định.' },
    { id: 'g4', title: 'Firmware Đa nhiệm FreeRTOS ổn định', desc: 'Xây dựng được hệ thống đa Task dùng Queue, Semaphore, Mutex, Watchdog chạy bền bỉ không treo hay tràn Stack.' },
    { id: 'g5', title: 'Thành thạo Bộ Công cụ Kỹ sư', desc: 'Debug bước lệnh bằng ST-Link/J-Link, soi giải mã sóng bằng Logic Analyzer, dùng thành thạo Git và Ubuntu/WSL cơ bản.' },
    { id: 'g6', title: 'Portfolio GitHub Chuẩn Quốc Tế', desc: 'Có tối thiểu 3–4 dự án hoàn chỉnh trên GitHub kèm sơ đồ khối, ảnh mạch thật, sóng đo và README viết bằng Tiếng Anh.' }
  ],

  softwareList: [
    { id: 'sw-vscode', group: 'IDE, Compiler & Build', name: 'VS Code (+ C/C++, Cortex-Debug, GitLens)', level: 'Bắt buộc', month: 'Tháng 1', use: 'Trình soạn thảo trung tâm cho C/C++, ESP-IDF, Embedded Linux và quản lý Git.', criteria: 'Cấu hình được tasks.json, launch.json, đặt breakpoint và xem thanh ghi/bộ nhớ khi debug.' },
    { id: 'sw-cubeide', group: 'IDE, Compiler & Build', name: 'STM32CubeIDE & STM32CubeMX', level: 'Bắt buộc', month: 'Tháng 3', use: 'Bộ công cụ chính hãng ST cấu hình chân, Clock Tree, biên dịch và Debug STM32.', criteria: 'Tự cấu hình Clock Tree 0 lỗi, đọc hiểu Startup/Linker Script, dùng Live Expressions & SFR view.' },
    { id: 'sw-keil', group: 'IDE, Compiler & Build', name: 'Keil uVision (MDK-ARM)', level: 'Nên biết', month: 'Tháng 5', use: 'IDE phổ biến tại nhiều doanh nghiệp phần cứng Việt Nam và dự án ARM Cortex-M.', criteria: 'Tự tạo project từ đầu không template, cấu hình nạp/debug ST-Link, đọc kích thước Code/RO/RW/ZI.' },
    { id: 'sw-cmake', group: 'IDE, Compiler & Build', name: 'ARM-GCC, Make, CMake & ESP-IDF', level: 'Bắt buộc', month: 'Tháng 9–11', use: 'Biên dịch dòng lệnh chuẩn công nghiệp, quản lý dự án đa nền tảng STM32, ESP32, Linux.', criteria: 'Tự viết CMakeLists.txt / Makefile thêm thư viện, phân tích file .map kiểm tra Flash/RAM.' },
    { id: 'sw-kicad', group: 'Thiết kế mạch (ECAD)', name: 'KiCad 8 / 9', level: 'Bắt buộc', month: 'Tháng 6', use: 'Thiết kế Schematic & PCB mã nguồn mở miễn phí 100%, chuẩn cộng đồng toàn cầu.', criteria: 'Tự tạo Symbol/Footprint, vẽ board STM32 2 lớp, ERC/DRC 0 lỗi, xuất đủ Gerber/Drill/BOM/CPL.' },
    { id: 'sw-altium', group: 'Thiết kế mạch (ECAD)', name: 'Altium Designer', level: 'Bắt buộc', month: 'Tháng 8', use: 'Phần mềm thiết kế mạch tiêu chuẩn tại đa số công ty điện tử & phần cứng chuyên nghiệp.', criteria: 'Vẽ Multi-sheet, thiết lập Rules chuẩn, Layout PCB 4 lớp (Solid GND, Diff Pair USB/CAN), xuất Output Job.' },
    { id: 'sw-easyeda', group: 'Thiết kế mạch (ECAD)', name: 'EasyEDA', level: 'Bổ trợ', month: 'Tháng 6', use: 'Tra nhanh thư viện linh kiện LCSC có sẵn và thử nghiệm mạch siêu tốc trên trình duyệt.', criteria: 'Tra mã Cxxxx trên LCSC và xuất ngược footprint sang KiCad/Altium khi cần.' },
    { id: 'sw-ltspice', group: 'Mô phỏng mạch', name: 'LTspice (Analog Devices)', level: 'Bắt buộc', month: 'Tháng 1', use: 'Mô phỏng chính xác mạch tương tự, nguồn, mạch lọc RC, Op-Amp, MOSFET (Transient/AC).', criteria: 'Dựng mạch lọc/MOSFET/nguồn, đo dạng sóng điện áp/dòng điện & tính tổn hao công suất trước khi hàn.' },
    { id: 'sw-falstad', group: 'Mô phỏng mạch', name: 'Falstad Circuit / Proteus', level: 'Bổ trợ', month: 'Tháng 1–2', use: 'Falstad trực quan dòng điện cho người mới; Proteus mô phỏng nhanh mạch logic số cơ bản.', criteria: 'Hiểu trực giác mạch tụ/cuộn cảm/transistor (không phụ thuộc Proteus khi đã có chip thật).' },
    { id: 'sw-cubeprog', group: 'Nạp, Debug & Đo kiểm', name: 'STM32CubeProgrammer', level: 'Bắt buộc', month: 'Tháng 3', use: 'Nạp file .bin/.hex, đọc/xóa Flash, cấu hình Option Bytes (bảo vệ đọc code, Boot).', criteria: 'Nạp qua SWD/UART/USB DFU, cứu chip bị khóa chân SWD bằng chế độ Connect Under Reset.' },
    { id: 'sw-jlink', group: 'Nạp, Debug & Đo kiểm', name: 'SEGGER J-Link / Ozone / RTT', level: 'Nên biết', month: 'Tháng 9', use: 'Debugger cao cấp tốc độ cực nhanh, in log Real-Time Transfer (RTT) & soi luồng FreeRTOS.', criteria: 'Xem dòng thời gian chuyển Task trên SystemView và truy vết lỗi HardFault chuyên sâu.' },
    { id: 'sw-pulseview', group: 'Nạp, Debug & Đo kiểm', name: 'PulseView (sigrok) / Saleae Logic 2', level: 'Bắt buộc', month: 'Tháng 4', use: 'Giải mã tín hiệu số thực tế trên dây mạch (UART, I2C, SPI, PWM, CAN) cùng Logic Analyzer.', criteria: 'Bắt khung sóng I2C/SPI thật, tìm ra ngay lỗi sai địa chỉ, thiếu ACK, ngược CPOL/CPHA hay sai Baudrate.' },
    { id: 'sw-terminal', group: 'Nạp, Debug & Đo kiểm', name: 'Tera Term / SerialPlot / Modbus Poll', level: 'Bắt buộc', month: 'Tháng 4', use: 'Giao tiếp cổng COM UART (ASCII/HEX), vẽ đồ thị cảm biến thời gian thực và test Modbus RTU.', criteria: 'Ghi log dài hạn ra file, vẽ đồ thị đáp ứng bộ lọc/PID và giả lập Master/Slave Modbus.' },
    { id: 'sw-git', group: 'Quản lý & Linux', name: 'Git & GitHub / GitLab', level: 'Bắt buộc', month: 'Tháng 5', use: 'Quản lý phiên bản firmware & file mạch PCB, xây dựng Portfolio ứng tuyển kỹ sư.', criteria: 'Thuần thục CLI (branch, merge, rebase, diff, tag, .gitignore) và viết README Tiếng Anh chuẩn.' },
    { id: 'sw-linux', group: 'Quản lý & Linux', name: 'Ubuntu Linux / WSL2 & Draw.io', level: 'Bắt buộc', month: 'Tháng 9', use: 'Môi trường dòng lệnh chuẩn bị cho Hướng B (Embedded Linux); Draw.io vẽ sơ đồ khối/FSM.', criteria: 'Thành thạo bash, SSH, phân quyền, cross-compile trên Linux và vẽ sơ đồ kiến trúc rõ ràng.' }
  ],

  hardwareKits: [
    {
      stage: 'Chặng 1 (Tháng 1–2) · ~500.000đ',
      items: [
        { id: 'kit-1', name: 'Đồng hồ vạn năng số (DMM có đo thông mạch còi hú, tụ, diode — Zoyi/UNI-T)' },
        { id: 'kit-2', name: 'Breadboard 830 lỗ + dây cắm đực/cái + mạch nguồn Breadboard 5V/3.3V' },
        { id: 'kit-3', name: 'Hộp linh kiện nền tảng: trở, tụ gốm 100nF/tụ hóa, LED, nút nhấn, biến trở, BJT 2N2222, MOSFET AO3400/IRLZ44N, Diode 1N4007/1N4148' }
      ]
    },
    {
      stage: 'Chặng 2 (Tháng 3–5) · ~600.000đ',
      items: [
        { id: 'kit-4', name: 'Board STM32F103C8T6 (Blue Pill) + STM32F411CEU6 (Black Pill) hoặc Nucleo' },
        { id: 'kit-5', name: 'Mạch nạp ST-Link V2 + mạch chuyển đổi USB-UART (CP2102 / FT232)' },
        { id: 'kit-6', name: 'Logic Analyzer 8 kênh 24MHz (~150k — công cụ gỡ lỗi đáng tiền nhất!)' },
        { id: 'kit-7', name: 'Ngoại vi thực hành: OLED 0.96" I2C, cảm biến BMP280/MPU6050, SPI Flash W25Q32, động cơ DC + driver TB6612/L298' }
      ]
    },
    {
      stage: 'Chặng 3 (Tháng 6–8) · ~900.000đ',
      items: [
        { id: 'kit-8', name: 'Mỏ hàn chỉnh nhiệt (T12/TS100/Hakko cơ bản), thiếc hàn 0.6mm, flux gel, dây hút thiếc, nhíp gắp SMD' },
        { id: 'kit-9', name: 'Ngân sách đặt gia công 5 tấm mạch PCB tự vẽ tại JLCPCB + mua linh kiện SMD thực tế (~350–450k)' }
      ]
    },
    {
      stage: 'Chặng 4 (Tháng 11–18) · ~400k + Hướng B',
      items: [
        { id: 'kit-10', name: 'Board ESP32-S3 DevKit / ESP32 DevKit + cảm biến làm Đồ án IoT OTA (Hướng A)' },
        { id: 'kit-11', name: '[Hướng B] Raspberry Pi 4/5 hoặc BeagleBone Black + 2 module CAN Transceiver (nếu theo Automotive)' }
      ]
    }
  ],

  projects: [
    { id: 'p1', track: 'A', when: 'Cuối Tháng 2 (E1)', title: 'Đồ án 1: Bộ Giải mã Gói tin Cảm biến & Máy Trạng thái bằng C thuần', tools: 'VS Code, GCC, Makefile', desc: 'Viết chương trình C trên PC mô phỏng bộ thu khung truyền nhị phân (Header + Length + Payload + CRC8), dùng struct/union, con trỏ hàm, bitwise và FSM phân tích trạng thái thiết bị.', accept: 'Tách module .h/.c sạch sẽ, không cảnh báo compiler (-Wall -Wextra), test đủ các trường hợp gói tin lỗi CRC.' },
    { id: 'p2', track: 'A', when: 'Cuối Tháng 4 (E2)', title: 'Đồ án 2: Bộ Điều khiển Quạt Thông minh theo Nhiệt độ (STM32 Thuần Thanh ghi)', tools: 'STM32F103/F411, STM32CubeIDE, Logic Analyzer, MOSFET, OLED I2C', desc: 'Tự viết driver RCC, GPIO, Timer PWM, ADC, I2C bằng thanh ghi/LL (không dùng HAL_Delay). Tự động điều chỉnh tốc độ quạt PWM theo nhiệt độ, cho phép chỉnh ngưỡng bằng nút nhấn chống dội.', accept: 'Chụp được dạng sóng PWM thay đổi Duty Cycle và khung truyền I2C giải mã sạch trên PulseView.' },
    { id: 'p3', track: 'A', when: 'Cuối Tháng 5 (E2)', title: 'Đồ án 3: Máy Ghi Dữ liệu Tốc độ cao (DMA + SPI Flash + UART CLI)', tools: 'STM32, SPI Flash W25Q32, UART+DMA+Ring Buffer, Tera Term / SerialPlot', desc: 'Lấy mẫu cảm biến liên tục bằng ADC+DMA, lưu lịch sử vào SPI Flash theo vòng tròn, hỗ trợ gõ lệnh qua PC (READ_LOG, ERASE, SET_RATE) trích xuất dữ liệu vẽ đồ thị.', accept: 'Không mất byte nào khi gửi lệnh liên tục ở 115200 bps, dữ liệu còn nguyên sau khi tắt mở nguồn.' },
    { id: 'p4', track: 'A', when: 'Cuối Tháng 7 (E3)', title: 'Đồ án 4 (CỘT MỐC PHẦN CỨNG): Tự Thiết kế & Chế tạo Board STM32 2 lớp bằng KiCad', tools: 'KiCad 8/9, LTspice, JLCPCB, Bộ hàn SMD, ST-Link', desc: 'Tự vẽ Schematic + PCB 2 lớp cho board phát triển STM32 mang tên bạn (USB-C chuẩn 5.1kΩ, nguồn 3.3V bảo vệ ESD, thạch anh 8MHz, Reset/BOOT0, cổng SWD, LED, chân mở rộng I2C/SPI/UART). Đặt mạch thật, tự hàn và bring-up.', accept: 'Đo không chập nguồn, áp 3.3V chuẩn, ST-Link nhận Chip ID ngay lập tức, nạp code chạy ổn định.' },
    { id: 'p5', track: 'A', when: 'Cuối Tháng 8 (E3)', title: 'Đồ án 5 (CỘT MỐC ALTIUM): Thiết kế Mạch Ứng dụng Công nghiệp 4 lớp bằng Altium Designer', tools: 'Altium Designer (Multi-sheet, 4-layer Stackup)', desc: 'Thiết kế mạch điều khiển tải/thu thập dữ liệu công nghiệp (nguồn vào 12–24V qua Buck xuống 5V/3.3V, STM32F4, giao tiếp cách ly RS485/CAN + TVS chống sét lan truyền, ngõ ra Relay/MOSFET cách ly quang).', accept: 'DRC sạch 0 lỗi, có đầy đủ hồ sơ sản xuất Gerber, Drill, BOM, Pick&Place và ảnh render 3D.' },
    { id: 'p6', track: 'A', when: 'Cuối Tháng 10 (E4)', title: 'Đồ án 6: Hệ thống Firmware Đa nhiệm FreeRTOS trên Chính Board Tự Thiết kế', tools: 'Board tự thiết kế (Đồ án 4/5), FreeRTOS, Git, CMake', desc: 'Tách thành 4 Task độc lập (Đọc cảm biến định kỳ, Điều khiển FSM/PID, Hiển thị OLED, Giao tiếp CLI/Modbus) đồng bộ qua Queue & Mutex, tích hợp Independent Watchdog và theo dõi Stack High Water Mark.', accept: 'Chạy liên tục 24 giờ không treo, không tràn Stack, không rò RAM.' },
    { id: 'p7', track: 'A', when: 'Cuối Tháng 12 (E5 + A4)', title: 'Đồ án 7 (TỐT NGHIỆP HƯỚNG A): Thiết bị IoT Hoàn chỉnh + OTA + Video Thuyết trình Tiếng Anh', tools: 'ESP32-S3 (ESP-IDF) hoặc STM32+ESP32 trên PCB tự vẽ, MQTT, Bootloader/OTA, Deep Sleep', desc: 'Nút giám sát & điều khiển từ xa qua Dashboard web, tự ngủ tiết kiệm pin khi nghỉ, hỗ trợ cập nhật firmware từ xa (OTA).', accept: 'Đẩy trọn bộ Hardware + Firmware lên GitHub với README Tiếng Anh chuẩn và quay video demo thuyết trình 5 phút bằng Tiếng Anh.' },
    { id: 'p8', track: 'B', when: 'Cuối Tháng 18 (B2)', title: 'Đồ án 8 (TỐT NGHIỆP HƯỚNG B): Embedded Linux Gateway / Linux Driver & Yocto Image', tools: 'Raspberry Pi 4 / BeagleBone Black, Yocto/Buildroot, Linux Kernel, Device Tree, C++ POSIX', desc: 'Dựng ảnh Linux tối giản bằng Yocto/Buildroot, viết Character Device Driver giao tiếp cảm biến/nút nhấn (hoặc đọc mạng CAN Bus từ board STM32 ở Hướng A), kết hợp dịch vụ C++ chạy qua systemd đẩy dữ liệu lên server.', accept: 'Boot sạch vào Linux tự dựng trong <15 giây, nạp driver & truyền dữ liệu ổn định.' }
  ],

  dailySchedule: [
    { slot: 'Ca 1 (60 phút)', track: 'Tiếng Anh', regular: '10p Anki từ vựng/cụm câu · 20p bài chính (IPA / Ngữ pháp / Datasheet / Đề TOEIC) · 15p Nghe chép chính tả (Dictation) · 15p Nói thành tiếng (Shadowing + tự ghi âm sửa phát âm).', busy: '45 phút: 10p Anki + 20p bài chính + 15p nói Shadowing.' },
    { slot: 'Nghỉ (10–15p)', track: 'Nghỉ ngắn', regular: 'Đứng dậy đi lại, uống nước, tránh lướt mạng xã hội để giữ trí nhớ ngắn hạn.', busy: 'Nghỉ 5–10 phút.' },
    { slot: 'Ca 2 (90–120p)', track: 'Kỹ thuật Nhúng', regular: '25–30p Lý thuyết / đọc sơ đồ khối, thanh ghi Reference Manual hoặc quy tắc PCB · 60–80p Thực hành (code C/STM32, debug, soi sóng Logic Analyzer, vẽ KiCad/Altium) · 5–10p Commit Git & ghi 3 dòng nhật ký.', busy: '75 phút: 20p lý thuyết + 55p thực hành gọn đúng 1 bài lab nhỏ.' },
    { slot: 'Thứ 7 (3 giờ)', track: 'Song song', regular: '1h Tiếng Anh (hội thoại 30p với AI Voice/bạn học + xem 1 video kỹ thuật phụ đề Anh) + 2h Nhúng làm liền mạch Đồ án chặng (hàn mạch, tích hợp ngoại vi, sửa bug sâu).', busy: 'Giữ tối thiểu 2h làm Đồ án.' },
    { slot: 'Chủ nhật (2 giờ)', track: 'Ôn tập & Test', regular: '1h Mini-test Tiếng Anh / nghe lại file ghi âm tuần + 1h hệ thống kiến thức Nhúng, tích Checklist tiến độ & chuẩn bị bài tuần mới.', busy: 'Tối thiểu 1h tổng kết tuần.' }
  ],

  kickoff7Days: [
    { id: 'd1', day: 'Ngày 1', eng: 'Cài Anki & ELSA; học 6 nguyên âm đơn IPA đầu tiên; thu âm 5 từ mẫu.', emb: 'Cài VS Code + GCC (MinGW/WSL); đặt mua bộ Kit Chặng 1 (đồng hồ vạn năng, breadboard, linh kiện).' },
    { id: 'd2', day: 'Ngày 2', eng: 'Học tiếp 6 nguyên âm IPA; nạp 15 từ vựng đầu tiên vào Anki; tập nói 5 câu tự giới thiệu.', emb: 'Học định luật Ohm, mạch phân áp & tụ điện; mở Falstad Circuit chạy thử mạch LED + trở hạn dòng.' },
    { id: 'd3', day: 'Ngày 3', eng: 'Học 6 phụ âm dễ nhầm (/θ, ð, ʃ, tʃ/); ôn Hiện tại đơn; Shadowing hội thoại 1 phút (0.8x).', emb: 'Cài LTspice mô phỏng mạch lọc RC; ôn C cơ bản (biến, vòng lặp, hàm, stdint.h) & viết 5 bài nhỏ.' },
    { id: 'd4', day: 'Ngày 4', eng: 'Luyện Ending Sounds (-s, -ed, /t/, /d/); tập nói chủ đề "Thói quen hàng ngày" 1 phút có ghi âm.', emb: 'Học hệ nhị phân/Hex & phép toán Bitwise (&, |, ^, ~, <<, >>); làm 10 bài bật/tắt/kiểm tra bit.' },
    { id: 'd5', day: 'Ngày 5', eng: 'Ôn lại 18 âm IPA + 60 từ Anki; tập đặt 10 câu hỏi Wh- & tự trả lời thành tiếng.', emb: 'Học nguyên lý Diode, Transistor BJT & MOSFET đóng cắt tải; mô phỏng mạch MOSFET trên LTspice.' },
    { id: 'd6', day: 'Ngày 6', eng: 'Thực hành hội thoại nhập vai 20 phút về giới thiệu bản thân & sở thích; nghe lại sửa phát âm.', emb: 'Ráp mạch thật đầu tiên trên Breadboard (nguồn 5V/3.3V, LED, nút nhấn Pull-up/Pull-down) & đo áp.' },
    { id: 'd7', day: 'Ngày 7', eng: 'Tổng kết Tuần 1 Tiếng Anh: rà lỗi âm hay vấp, duy trì chuỗi Anki 7 ngày.', emb: 'Tổng kết Tuần 1 Nhúng: ghi chú kiến thức vào sổ, lên lịch học cố định cho Tuần 2!' }
  ],

  checklist18Months: [
    { id: 'm01', track: 'A', label: 'Tháng 1', eng: 'Thuộc 44 âm IPA; nói chuẩn 5 chủ đề đầu tiên; 400 từ Anki.', emb: 'Hiểu Ohm, KVL/KCL, trở/tụ/diode/MOSFET; mô phỏng LTspice; vững C cơ bản.' },
    { id: 'm02', track: 'A', label: 'Tháng 2', eng: 'Vững 6 thì cốt lõi; hội thoại sinh tồn chủ đề 6–10; 800 từ.', emb: 'Thành thạo Con trỏ, Bitwise, Struct, volatile; hoàn thành Đồ án 1 (C thuần).' },
    { id: 'm03', track: 'A', label: 'Tháng 3', eng: 'Nói trôi chảy 15 chủ đề cơ bản (A2); 1.200 từ; tự ghi âm sửa lỗi.', emb: 'Hiểu Boot, Memory Map, Clock Tree, NVIC trên STM32; lập trình GPIO/EXTI thanh ghi.' },
    { id: 'm04', track: 'A', label: 'Tháng 4', eng: 'Duy trì Dictation 15p/ngày; học Câu bị động; đọc 5 trang Datasheet.', emb: 'Thành thạo Timer, PWM, ADC, I2C; soi sóng Logic Analyzer; xong Đồ án 2.' },
    { id: 'm05', track: 'A', label: 'Tháng 5', eng: 'Nói theo cấu trúc P.R.E.P; nắm 200 thuật ngữ Nhúng; viết email ngắn.', emb: 'Vững UART+DMA+Ring Buffer, SPI Flash; dùng Git cơ bản; xong Đồ án 3.' },
    { id: 'm06', track: 'A', label: 'Tháng 6', eng: 'Đạt mức B1; nghe hiểu 75% video kỹ thuật phụ đề Anh; 300 từ KT.', emb: 'Làm chủ KiCad: vẽ Schematic hệ tối thiểu STM32, tự tạo Symbol/Footprint chuẩn.' },
    { id: 'm07', track: 'A', label: 'Tháng 7', eng: 'Nghe tốc độ 1.0x không phụ đề 15p/ngày; tập thuyết trình dự án 3 phút.', emb: 'Layout PCB 2 lớp, đặt mạch JLCPCB, tự hàn & chạy code — xong Đồ án 4!' },
    { id: 'm08', track: 'A', label: 'Tháng 8', eng: 'Đọc mượt Reference Manual & bài kỹ thuật; luyện 10 câu phỏng vấn.', emb: 'Thành thạo Altium Designer & PCB 4 lớp (Solid GND, Diff Pair) — xong Đồ án 5!' },
    { id: 'm09', track: 'A', label: 'Tháng 9', eng: 'Test thử TOEIC L&R đạt ≥ 620; viết báo cáo kỹ thuật 200 từ chuẩn.', emb: 'Kiến trúc Firmware 4 tầng, FSM, CMake/Makefile, làm quen Ubuntu/WSL2.' },
    { id: 'm10', track: 'A', label: 'Tháng 10', eng: 'Hoàn thiện chiến thuật 7 Part TOEIC L&R + khung Speaking/Writing.', emb: 'Làm chủ FreeRTOS (Task, Queue, Semaphore, Mutex, WDT) — xong Đồ án 6!' },
    { id: 'm11', track: 'A', label: 'Tháng 11', eng: 'Giải & chữa sâu 8 đề ETS TOEIC; luyện nói/viết bấm giờ thật.', emb: 'Lập trình ESP32 bằng ESP-IDF (Wi-Fi, MQTT); nắm nguyên lý Bootloader STM32.' },
    { id: 'm12', track: 'A', label: 'Tháng 12', eng: 'TỐT NGHIỆP A: Thi đạt TOEIC L&R 750–850+ & S&W 280+.', emb: 'TỐT NGHIỆP A: Xong Đồ án 7 (IoT + OTA + Thuyết trình Anh); vượt Cổng A→B.' },
    { id: 'm13', track: 'B', label: 'Tháng 13–14', eng: '[Hướng B] Vốn từ Academic AWL; nắm khung IELTS Writing Task 1 & 2.', emb: '[Hướng B] Linux C/C++ (pthread, IPC, socket), Cross-compile, U-Boot, Kernel, BusyBox.' },
    { id: 'm15', track: 'B', label: 'Tháng 15–16', eng: '[Hướng B] Chinh phục Listening Sec 3–4, Reading học thuật & Speaking Part 3.', emb: '[Hướng B] Device Tree (.dts), viết Linux Character Driver, dựng OS Buildroot/Yocto.' },
    { id: 'm17', track: 'B', label: 'Tháng 17–18', eng: 'TỐT NGHIỆP B: Luyện Cambridge 15–19 & thi đạt IELTS 6.0–6.5+.', emb: 'TỐT NGHIỆP B: Chuyên sâu Linux/Automotive + xong Đồ án 8 + Portfolio quốc tế.' }
  ],

  englishTutorPhases: [
    { code: 'A1 · Tháng 1–3', track: 'A', title: 'Khôi phục gốc & Giao tiếp cơ bản (A0 → A2)', detail: 'Làm chủ 44 âm IPA, Ending Sounds (-s/-ed), 6 thì sống còn, 1.200 từ Oxford 3000 (Anki) và phản xạ 15 chủ đề giao tiếp sinh tồn (Shadowing 0.8x → 1.0x + kỹ thuật 3-2-1 + Role-play 15p/ngày).' },
    { code: 'A2 · Tháng 4–6', track: 'A', title: 'Giao tiếp ứng dụng & Tiếng Anh Datasheet Nhúng (A2 → B1)', detail: 'Chép chính tả Dictation 15p/ngày để mở tai bắt nối âm; giao tiếp theo cấu trúc P.R.E.P & họp stand-up; ngữ pháp trung cấp (Câu bị động, Mệnh đề quan hệ, Câu điều kiện); học 300 từ kỹ thuật & đọc Datasheet thật.' },
    { code: 'A3 · Tháng 7–9', track: 'A', title: 'Toàn diện 4 Kỹ năng & Giao tiếp Kỹ sư (B1 → B2-)', detail: 'Nghe tốc độ tự nhiên 1.0x (Phil\'s Lab, DigiKey, TED-Ed); thuyết trình mạch PCB & code STM32 trong 3–5 phút; luyện 20 câu phỏng vấn; đọc Reference Manual & viết email/báo cáo kỹ thuật 200 từ.' },
    { code: 'A4 · Tháng 10–12', track: 'A', title: 'Luyện thi & Chinh phục TOEIC 4 Kỹ năng', detail: 'Giải & chữa sâu 10–12 bộ đề ETS 2022–2024 + Hackers S&W. Đích: TOEIC Listening & Reading 750–850+ và Speaking & Writing 280–320+.' },
    { code: 'B1 · Tháng 13–18', track: 'B', title: '[Nâng cấp Hướng B] Chuyển tiếp sang IELTS 6.0–6.5+', detail: 'Nâng cấp từ vựng Academic (AWL) & Paraphrase; Writing Task 1 (biểu đồ/quy trình) & Task 2 (4 dạng bài luận); Reading học thuật (TFNG, Matching Headings); Speaking Part 1–2–3; luyện bộ Cambridge IELTS 15–19.' }
  ],

  basicCommTopics: [
    { id: 'c01', num: 1, title: 'Chào hỏi & Tự giới thiệu', level: 'Tháng 1', tip: 'Chú ý bật âm cuối /t/, /m/ và ngữ điệu thân thiện.', lines: [{ en: 'Hi, my name is Minh. I am learning English and embedded systems.', vi: 'Chào bạn, mình tên là Minh. Mình đang học tiếng Anh và hệ thống nhúng.' }, { en: 'Nice to meet you! Where are you from?', vi: 'Rất vui được gặp bạn! Bạn đến từ đâu?' }] },
    { id: 'c02', num: 2, title: 'Số đếm, Giờ giấc & Ngày tháng', level: 'Tháng 1', tip: 'Phân biệt rõ 13 (thirteen) và 30 (thirty) bằng trọng âm.', lines: [{ en: 'What time do you usually start studying in the evening?', vi: 'Buổi tối bạn thường bắt đầu học lúc mấy giờ?' }, { en: 'I study from 7:30 to 10:00 PM every weekday.', vi: 'Mình học từ 7:30 đến 10:00 tối các ngày trong tuần.' }] },
    { id: 'c03', num: 3, title: 'Gia đình & Ngoại hình', level: 'Tháng 1', tip: 'Luyện âm /ð/ trong father, mother, brother.', lines: [{ en: 'There are four people in my family: my parents, my sister, and me.', vi: 'Nhà mình có 4 người: bố mẹ, chị gái và mình.' }, { en: 'My father is very supportive of my engineering goals.', vi: 'Bố mình rất ủng hộ mục tiêu theo ngành kỹ thuật của mình.' }] },
    { id: 'c04', num: 4, title: 'Thói quen hàng ngày (Daily Routine)', level: 'Tháng 1', tip: 'Dùng thì Hiện tại đơn, nhớ thêm -s/-es cho ngôi thứ 3 số ít.', lines: [{ en: 'I wake up at 6:30, review flashcards for 15 minutes, and then have breakfast.', vi: 'Mình dậy lúc 6:30, ôn flashcard 15 phút rồi ăn sáng.' }, { en: 'Consistency is the key to building strong habits.', vi: 'Sự đều đặn là chìa khóa để xây dựng thói quen vững chắc.' }] },
    { id: 'c05', num: 5, title: 'Sở thích & Thời gian rảnh', level: 'Tháng 1', tip: 'Dùng động từ đuôi -ing sau enjoy, love, be interested in.', lines: [{ en: 'In my free time, I enjoy building small electronic circuits and listening to podcasts.', vi: 'Lúc rảnh mình thích lắp các mạch điện tử nhỏ và nghe podcast.' }, { en: 'It helps me relax while improving my skills.', vi: 'Điều đó giúp mình thư giãn mà vẫn nâng cao kỹ năng.' }] },
    { id: 'c06', num: 6, title: 'Hỏi đường & Di chuyển', level: 'Tháng 2', tip: 'Luyện giọng lịch sự với "Excuse me, could you tell me..."', lines: [{ en: 'Excuse me, could you tell me how to get to the nearest bus station?', vi: 'Xin lỗi, bạn có thể chỉ mình đường đến bến xe buýt gần nhất không?' }, { en: 'Go straight for two blocks, then turn left at the traffic lights.', vi: 'Đi thẳng 2 dãy nhà, rồi rẽ trái ở đèn giao thông.' }] },
    { id: 'c07', num: 7, title: 'Mua sắm & Hỏi giá', level: 'Tháng 2', tip: 'Dùng How much is/are... và luyện phản xạ trả giá lịch sự.', lines: [{ en: 'How much is this multimeter? Does it come with a warranty?', vi: 'Chiếc đồng hồ vạn năng này bao nhiêu tiền? Nó có bảo hành không?' }, { en: 'It is twenty-five dollars and includes a one-year warranty.', vi: 'Giá 25 đô và có bảo hành một năm.' }] },
    { id: 'c08', num: 8, title: 'Gọi món tại nhà hàng / quán cà phê', level: 'Tháng 2', tip: 'Dùng "I would like..." thay vì "I want..." để tự nhiên hơn.', lines: [{ en: 'I would like a cup of iced coffee with less sugar, please.', vi: 'Cho mình một ly cà phê đá ít đường nhé.' }, { en: 'Could I also have the bill when you have a moment?', vi: 'Lúc nào tiện cho mình xin hóa đơn luôn nhé?' }] },
    { id: 'c09', num: 9, title: 'Thời tiết & Mùa trong năm', level: 'Tháng 2', tip: 'Dùng cấu trúc It is + tính từ (humid, chilly, sunny).', lines: [{ en: 'It looks like it is going to rain this afternoon.', vi: 'Trời có vẻ sắp mưa vào chiều nay.' }, { en: 'Remember to bring a raincoat before leaving home.', vi: 'Nhớ mang áo mưa trước khi ra khỏi nhà nhé.' }] },
    { id: 'c10', num: 10, title: 'Công việc & Học tập hiện tại', level: 'Tháng 2', tip: 'Nêu rõ việc đang làm và định hướng 1 năm tới.', lines: [{ en: 'I am currently training to become an embedded firmware and hardware engineer.', vi: 'Hiện mình đang rèn luyện để trở thành kỹ sư phần cứng và firmware nhúng.' }, { en: 'I spend two to three hours every day practicing both English and STM32.', vi: 'Mình dành 2 đến 3 tiếng mỗi ngày để luyện cả Tiếng Anh và STM32.' }] },
    { id: 'c11', num: 11, title: 'Đặt lịch hẹn & Đổi lịch', level: 'Tháng 3', tip: 'Thành thạo cụm "Are you available on..." và "Can we reschedule..."', lines: [{ en: 'Are you available for a quick meeting at 3 PM tomorrow?', vi: 'Ngày mai lúc 3 giờ chiều bạn có rảnh họp nhanh không?' }, { en: 'Sorry, I have a conflict. Could we move it to 4:30 instead?', vi: 'Xin lỗi mình bị trùng lịch. Mình dời sang 4:30 được không?' }] },
    { id: 'c12', num: 12, title: 'Sức khỏe & Hỏi thăm', level: 'Tháng 3', tip: 'Phân biệt headache, sore throat, catch a cold.', lines: [{ en: 'You look a bit tired today. Are you feeling okay?', vi: 'Hôm nay trông bạn hơi mệt. Bạn thấy ổn không?' }, { en: 'I just stayed up late debugging a circuit, so I need some rest.', vi: 'Mình chỉ thức khuya gỡ lỗi một mạch điện thôi, cần nghỉ ngơi chút.' }] },
    { id: 'c13', num: 13, title: 'Du lịch & Khách sạn', level: 'Tháng 3', tip: 'Luyện cụm check in, reservation, boarding pass.', lines: [{ en: 'Hello, I have a reservation under the name Minh Nguyen for two nights.', vi: 'Chào bạn, mình có đặt phòng tên Minh Nguyễn cho 2 đêm.' }, { en: 'Could I have a quiet room with strong Wi-Fi, please?', vi: 'Cho mình xin phòng yên tĩnh có Wi-Fi mạnh được không?' }] },
    { id: 'c14', num: 14, title: 'Nhờ giúp đỡ, Xin lỗi & Cảm ơn', level: 'Tháng 3', tip: 'Nối âm "Could you..." thành /kʊdʒuː/.', lines: [{ en: 'Could you please repeat that a bit more slowly? I want to make sure I understand.', vi: 'Bạn có thể nhắc lại chậm hơn một chút không? Mình muốn chắc chắn đã hiểu đúng.' }, { en: 'Thank you so much for your help. I really appreciate it.', vi: 'Cảm ơn bạn rất nhiều vì đã giúp đỡ. Mình thực sự trân trọng.' }] },
    { id: 'c15', num: 15, title: 'Kể lại một ngày & Giải thích dự án đơn giản', level: 'Tháng 3', tip: 'Áp dụng kỹ thuật 3-2-1: kể trong 3 phút → nén còn 2 phút → 1 phút.', lines: [{ en: 'Today I designed a 3.3V power circuit and tested the voltage with a multimeter.', vi: 'Hôm nay mình đã thiết kế mạch nguồn 3.3V và đo kiểm điện áp bằng đồng hồ.' }, { en: 'First it did not work, but then I found a loose wire and fixed it.', vi: 'Lúc đầu nó không chạy, nhưng sau đó mình tìm ra dây lỏng và sửa được.' }] }
  ],

  embeddedVocab: [
    { word: 'microcontroller', ipa: '/ˌmaɪ.krəʊ.kənˈtrəʊ.lər/', pos: 'n', meaning: 'vi điều khiển (MCU)', example: 'The STM32 microcontroller integrates a Cortex-M core, Flash, and peripherals.', exampleVi: 'Vi điều khiển STM32 tích hợp lõi Cortex-M, bộ nhớ Flash và các ngoại vi.' },
    { word: 'datasheet', ipa: '/ˈdeɪ.tə.ʃiːt/', pos: 'n', meaning: 'bảng thông số kỹ thuật linh kiện', example: 'Always check the datasheet before wiring power pins.', exampleVi: 'Luôn kiểm tra datasheet trước khi đấu dây các chân nguồn.' },
    { word: 'reference manual', ipa: '/ˈref.ər.əns ˈmæn.ju.əl/', pos: 'n', meaning: 'tài liệu tham khảo thanh ghi & ngoại vi', example: 'The reference manual describes every bit in the GPIO registers.', exampleVi: 'Tài liệu tham khảo mô tả từng bit trong các thanh ghi GPIO.' },
    { word: 'pinout', ipa: '/ˈpɪn.aʊt/', pos: 'n', meaning: 'sơ đồ phân bố chân linh kiện', example: 'Verify the chip pinout carefully when creating a PCB footprint.', exampleVi: 'Kiểm tra kỹ sơ đồ chân chip khi tạo footprint PCB.' },
    { word: 'schematic', ipa: '/skiːˈmæt.ɪk/', pos: 'n', meaning: 'sơ đồ nguyên lý mạch điện', example: 'Run an electrical rules check after finishing the schematic.', exampleVi: 'Chạy kiểm tra quy tắc điện sau khi vẽ xong sơ đồ nguyên lý.' },
    { word: 'footprint', ipa: '/ˈfʊt.prɪnt/', pos: 'n', meaning: 'mẫu chân hàn thực tế trên PCB', example: 'A wrong footprint makes it impossible to solder the IC onto the board.', exampleVi: 'Sai footprint sẽ khiến bạn không thể hàn IC lên bo mạch.' },
    { word: 'decoupling capacitor', ipa: '/diːˈkʌp.lɪŋ kəˈpæs.ɪ.tər/', pos: 'n', meaning: 'tụ lọc nhiễu nguồn (thường 100nF đặt sát chân IC)', example: 'Place a 100nF decoupling capacitor as close to each VDD pin as possible.', exampleVi: 'Đặt một tụ lọc nguồn 100nF càng sát từng chân VDD càng tốt.' },
    { word: 'pull-up resistor', ipa: '/ˈpʊl.ʌp rɪˈzɪs.tər/', pos: 'n', meaning: 'điện trở kéo lên mức cao', example: 'I2C lines require external pull-up resistors to return to logic high.', exampleVi: 'Các đường I2C cần điện trở kéo lên ngoài để trở về mức logic cao.' },
    { word: 'pull-down resistor', ipa: '/ˈpʊl.daʊn rɪˈzɪs.tər/', pos: 'n', meaning: 'điện trở kéo xuống mức thấp (GND)', example: 'Connect BOOT0 to ground through a 10k pull-down resistor.', exampleVi: 'Nối chân BOOT0 xuống mass qua một điện trở kéo xuống 10k.' },
    { word: 'floating pin', ipa: '/ˈfləʊ.tɪŋ pɪn/', pos: 'n', meaning: 'chân thả nổi (không xác định mức logic)', example: 'A floating input pin can pick up noise and trigger false interrupts.', exampleVi: 'Một chân ngõ vào thả nổi có thể bắt nhiễu và kích hoạt ngắt giả.' },
    { word: 'voltage divider', ipa: '/ˈvəʊl.tɪdʒ dɪˈvaɪ.dər/', pos: 'n', meaning: 'mạch cầu phân áp', example: 'Use a resistor voltage divider to scale 12V down to 3.3V for the ADC.', exampleVi: 'Dùng cầu phân áp điện trở để hạ 12V xuống 3.3V cho ADC.' },
    { word: 'linear regulator', ipa: '/ˈlɪn.i.ər ˈreɡ.jə.leɪ.tər/', pos: 'n', meaning: 'IC ổn áp tuyến tính (LDO)', example: 'An LDO linear regulator provides low-noise power for analog sensors.', exampleVi: 'IC ổn áp tuyến tính LDO cấp nguồn ít nhiễu cho cảm biến tương tự.' },
    { word: 'buck converter', ipa: '/bʌk kənˈvɜː.tər/', pos: 'n', meaning: 'mạch nguồn xung hạ áp', example: 'A buck converter steps 24V down to 5V with over 90 percent efficiency.', exampleVi: 'Nguồn xung hạ áp chuyển 24V xuống 5V với hiệu suất trên 90%.' },
    { word: 'active-low', ipa: '/ˌæk.tɪv ˈləʊ/', pos: 'adj', meaning: 'tích cực mức thấp (0V là kích hoạt)', example: 'The NRST pin is active-low, meaning pulling it to ground resets the MCU.', exampleVi: 'Chân NRST tích cực mức thấp, nghĩa là kéo xuống GND sẽ reset vi điều khiển.' },
    { word: 'rising edge', ipa: '/ˈraɪ.zɪŋ edʒ/', pos: 'n', meaning: 'sườn lên (chuyển từ 0 lên 1)', example: 'Configure the timer to capture the signal on the rising edge.', exampleVi: 'Cấu hình timer bắt tín hiệu tại sườn lên.' },
    { word: 'falling edge', ipa: '/ˈfɔː.lɪŋ edʒ/', pos: 'n', meaning: 'sườn xuống (chuyển từ 1 xuống 0)', example: 'The button press triggers an external interrupt on the falling edge.', exampleVi: 'Nhấn nút sẽ kích hoạt ngắt ngoài tại sườn xuống.' },
    { word: 'threshold', ipa: '/ˈθreʃ.həʊld/', pos: 'n', meaning: 'ngưỡng kích hoạt', example: 'Turn on the cooling fan whenever temperature exceeds the threshold.', exampleVi: 'Bật quạt làm mát bất cứ khi nào nhiệt độ vượt ngưỡng.' },
    { word: 'tolerance', ipa: '/ˈtɒl.ər.əns/', pos: 'n', meaning: 'sai số cho phép của linh kiện', example: 'Choose 1% tolerance resistors for accurate voltage measurement.', exampleVi: 'Chọn điện trở sai số 1% để đo điện áp chính xác.' },
    { word: 'register', ipa: '/ˈredʒ.ɪ.stər/', pos: 'n', meaning: 'thanh ghi phần cứng', example: 'Writing to the BSRR register sets or clears GPIO pins atomically.', exampleVi: 'Ghi vào thanh ghi BSRR giúp bật hoặc xóa chân GPIO một cách nguyên tử.' },
    { word: 'peripheral', ipa: '/pəˈrɪf.ər.əl/', pos: 'n', meaning: 'ngoại vi (Timer, UART, SPI, I2C, ADC...)', example: 'Enable the peripheral clock in RCC before accessing its registers.', exampleVi: 'Bật xung nhịp ngoại vi trong RCC trước khi truy cập thanh ghi của nó.' },
    { word: 'interrupt', ipa: '/ˌɪn.təˈrʌpt/', pos: 'n', meaning: 'ngắt phần cứng', example: 'Keep the interrupt service routine as short and fast as possible.', exampleVi: 'Giữ hàm phục vụ ngắt càng ngắn và nhanh càng tốt.' },
    { word: 'clock tree', ipa: '/klɒk triː/', pos: 'n', meaning: 'cây phân phối xung nhịp', example: 'The PLL in the clock tree multiplies the 8MHz crystal up to 72MHz.', exampleVi: 'Bộ PLL trong cây xung nhịp nhân thạch anh 8MHz lên 72MHz.' },
    { word: 'prescaler', ipa: '/ˌpriːˈskeɪ.lər/', pos: 'n', meaning: 'bộ chia tần số xung nhịp', example: 'Adjust the timer prescaler to generate an exact 1ms tick.', exampleVi: 'Chỉnh bộ chia tần timer để tạo nhịp đúng 1 mili-giây.' },
    { word: 'volatile', ipa: '/ˈvɒl.ə.taɪl/', pos: 'adj', meaning: 'khai báo biến thay đổi ngoài luồng compiler (thanh ghi/ngắt)', example: 'Always declare shared ISR flags as volatile in embedded C.', exampleVi: 'Luôn khai báo biến cờ dùng chung với ngắt là volatile trong C nhúng.' },
    { word: 'bitwise', ipa: '/ˈbɪt.waɪz/', pos: 'adj', meaning: 'thao tác trên từng bit', example: 'Use bitwise AND with an inverted mask to clear a specific bit.', exampleVi: 'Dùng phép AND từng bit với mặt nạ đảo để xóa một bit cụ thể.' },
    { word: 'pointer', ipa: '/ˈpɔɪn.tər/', pos: 'n', meaning: 'con trỏ địa chỉ bộ nhớ', example: 'Function pointers make state machine tables clean and modular.', exampleVi: 'Con trỏ hàm giúp bảng máy trạng thái gọn gàng và dễ tách module.' },
    { word: 'linker script', ipa: '/ˈlɪŋ.kər skrɪpt/', pos: 'n', meaning: 'tệp định nghĩa phân vùng Flash & RAM', example: 'Modify the linker script to reserve 16KB of Flash for the bootloader.', exampleVi: 'Chỉnh sửa linker script để dành riêng 16KB Flash cho bootloader.' },
    { word: 'startup code', ipa: '/ˈstɑːt.ʌp kəʊd/', pos: 'n', meaning: 'mã khởi động trước hàm main()', example: 'The startup code initializes .data and zeroes out .bss before calling main.', exampleVi: 'Mã khởi động nạp vùng .data và xóa 0 vùng .bss trước khi gọi main.' },
    { word: 'push-pull', ipa: '/ˌpʊʃˈpʊl/', pos: 'adj', meaning: 'ngõ ra đẩy-kéo (chủ động cả mức 1 và 0)', example: 'Configure LED output pins in push-pull mode for strong drive.', exampleVi: 'Cấu hình chân xuất LED ở chế độ đẩy-kéo để có dòng lái tốt.' },
    { word: 'open-drain', ipa: '/ˌəʊ.pənˈdreɪn/', pos: 'adj', meaning: 'ngõ ra cực máng hở (cần trở kéo lên)', example: 'Open-drain outputs prevent bus contention on shared I2C lines.', exampleVi: 'Ngõ ra cực máng hở ngăn xung đột đường truyền trên bus I2C dùng chung.' },
    { word: 'debounce', ipa: '/diːˈbaʊns/', pos: 'v/n', meaning: 'chống dội tín hiệu phím bấm cơ học', example: 'Debounce mechanical switches with a 20ms software timer.', exampleVi: 'Chống dội công tắc cơ học bằng bộ định thời phần mềm 20ms.' },
    { word: 'duty cycle', ipa: '/ˈdjuː.ti ˌsaɪ.kəl/', pos: 'n', meaning: 'tỷ lệ chu kỳ xung mức cao (PWM)', example: 'Increasing the PWM duty cycle from 20% to 80% speeds up the motor.', exampleVi: 'Tăng chu kỳ xung PWM từ 20% lên 80% sẽ làm động cơ quay nhanh hơn.' },
    { word: 'baud rate', ipa: '/ˈbɔːd reɪt/', pos: 'n', meaning: 'tốc độ truyền ký hiệu UART (bit/giây)', example: 'Both the STM32 and PC terminal must use the same 115200 baud rate.', exampleVi: 'Cả STM32 và terminal trên PC phải dùng chung tốc độ 115200 bps.' },
    { word: 'ring buffer', ipa: '/rɪŋ ˈbʌf.ər/', pos: 'n', meaning: 'bộ đệm vòng (FIFO không mất gói tin)', example: 'Store incoming UART bytes in a ring buffer inside the DMA callback.', exampleVi: 'Lưu các byte UART đến vào bộ đệm vòng bên trong hàm callback DMA.' },
    { word: 'direct memory access', ipa: '/daɪˈrekt ˈmem.ər.i ˈæk.ses/', pos: 'n', meaning: 'truy cập bộ nhớ trực tiếp (DMA)', example: 'DMA transfers ADC samples directly to RAM without waking the CPU.', exampleVi: 'DMA chuyển mẫu ADC thẳng vào RAM mà không cần đánh thức CPU.' },
    { word: 'logic analyzer', ipa: '/ˈlɒdʒ.ɪk ˈæn.əl.aɪ.zər/', pos: 'n', meaning: 'máy phân tích tín hiệu logic số', example: 'Connect a logic analyzer to decode the SPI transaction frame by frame.', exampleVi: 'Nối máy phân tích logic để giải mã từng khung truyền SPI.' },
    { word: 'oscilloscope', ipa: '/əˈsɪl.ə.skəʊp/', pos: 'n', meaning: 'máy hiện sóng (đo dạng sóng tương tự & nhiễu)', example: 'Use an oscilloscope to measure power rail ripple under load.', exampleVi: 'Dùng máy hiện sóng đo độ gợn nhiễu đường nguồn khi có tải.' },
    { word: 'multimeter', ipa: '/ˌmʌl.tiˈmiː.tər/', pos: 'n', meaning: 'đồng hồ vạn năng', example: 'Check continuity with a multimeter before powering a newly soldered PCB.', exampleVi: 'Đo thông mạch bằng đồng hồ vạn năng trước khi cấp điện bo mạch mới hàn.' },
    { word: 'ground plane', ipa: '/ɡraʊnd pleɪn/', pos: 'n', meaning: 'mặt phẳng mass (GND) liền mạch trên PCB', example: 'A solid ground plane on layer 2 dramatically reduces EMI noise.', exampleVi: 'Mặt phẳng GND đặc trên lớp 2 giúp giảm nhiễu điện từ EMI vượt trội.' },
    { word: 'differential pair', ipa: '/ˌdɪf.əˈren.ʃəl peər/', pos: 'n', meaning: 'cặp đường tín hiệu vi sai (USB, CAN, RS485)', example: 'Route USB D+ and D- as a 90-ohm impedance-matched differential pair.', exampleVi: 'Đi dây USB D+ và D- thành cặp vi sai phối hợp trở kháng 90 ôm.' },
    { word: 'via stitching', ipa: '/ˈviː.ə ˈstɪtʃ.ɪŋ/', pos: 'n', meaning: 'khâu lỗ xuyên nối các mảng GND lại với nhau', example: 'Add via stitching along the board perimeter to shield high-speed traces.', exampleVi: 'Thêm các lỗ via khâu dọc viền mạch để chắn nhiễu cho đường tín hiệu tốc độ cao.' },
    { word: 'gerber file', ipa: '/ˈɡɜː.bər faɪl/', pos: 'n', meaning: 'tệp dữ liệu xuất đặt gia công mạch PCB', example: 'Inspect every layer of your Gerber files before submitting to JLCPCB.', exampleVi: 'Kiểm tra từng lớp trong tệp Gerber trước khi gửi đặt mạch tại JLCPCB.' },
    { word: 'bill of materials', ipa: '/bɪl əv məˈtɪə.ri.əlz/', pos: 'n', meaning: 'bảng kê danh mục linh kiện (BOM)', example: 'Export the bill of materials with exact manufacturer part numbers.', exampleVi: 'Xuất bảng kê BOM kèm chính xác mã linh kiện của nhà sản xuất.' },
    { word: 'bring-up', ipa: '/ˈbrɪŋ.ʌp/', pos: 'n', meaning: 'quá trình kiểm tra & khởi chạy bo mạch phần cứng lần đầu', example: 'Board bring-up starts with checking supply rails and crystal oscillation.', exampleVi: 'Quá trình bring-up mạch bắt đầu bằng kiểm tra các đường nguồn và dao động thạch anh.' },
    { word: 'firmware', ipa: '/ˈfɜːm.weər/', pos: 'n', meaning: 'phần mềm nhúng nạp trực tiếp lên vi điều khiển', example: 'Modular firmware architecture makes hardware migration painless.', exampleVi: 'Kiến trúc firmware theo module giúp việc chuyển đổi phần cứng nhẹ nhàng hơn.' },
    { word: 'state machine', ipa: '/steɪt məˈʃiːn/', pos: 'n', meaning: 'máy trạng thái hữu hạn (FSM)', example: 'Model the Wi-Fi reconnection flow as a finite state machine.', exampleVi: 'Mô hình hóa luồng kết nối lại Wi-Fi thành một máy trạng thái hữu hạn.' },
    { word: 'scheduler', ipa: '/ˈʃed.juː.lər/', pos: 'n', meaning: 'bộ lập lịch tác vụ của RTOS', example: 'The FreeRTOS preemptive scheduler always runs the highest-priority ready task.', exampleVi: 'Bộ lập lịch chiếm quyền của FreeRTOS luôn chạy tác vụ sẵn sàng có ưu tiên cao nhất.' },
    { word: 'semaphore', ipa: '/ˈsem.ə.fɔːr/', pos: 'n', meaning: 'cờ tín hiệu đồng bộ hóa trong RTOS', example: 'Give a binary semaphore from the UART ISR to unblock the parser task.', exampleVi: 'Phát một binary semaphore từ ngắt UART để đánh thức tác vụ giải mã.' },
    { word: 'mutex', ipa: '/ˈmjuː.teks/', pos: 'n', meaning: 'khóa loại trừ tương hỗ bảo vệ tài nguyên dùng chung', example: 'Lock the I2C bus with a mutex so two tasks cannot corrupt a transfer.', exampleVi: 'Khóa bus I2C bằng mutex để hai tác vụ không làm hỏng khung truyền.' },
    { word: 'deadlock', ipa: '/ˈded.lɒk/', pos: 'n', meaning: 'tình trạng khóa chết khi hai tác vụ chờ lẫn nhau', example: 'Acquire multiple mutexes in a strict global order to avoid deadlock.', exampleVi: 'Lấy nhiều mutex theo một thứ tự cố định toàn cục để tránh khóa chết.' },
    { word: 'race condition', ipa: '/reɪs kənˈdɪʃ.ən/', pos: 'n', meaning: 'lỗi tranh chấp truy cập dữ liệu đồng thời', example: 'Modifying a shared counter without protection causes a race condition.', exampleVi: 'Thay đổi biến đếm dùng chung không có bảo vệ sẽ gây lỗi tranh chấp dữ liệu.' },
    { word: 'stack overflow', ipa: '/stæk ˈəʊ.və.fləʊ/', pos: 'n', meaning: 'lỗi tràn bộ nhớ ngăn xếp (Stack)', example: 'Monitor each task with uxTaskGetStackHighWaterMark to prevent stack overflow.', exampleVi: 'Theo dõi từng tác vụ bằng uxTaskGetStackHighWaterMark để phòng tràn stack.' },
    { word: 'watchdog timer', ipa: '/ˈwɒtʃ.dɒɡ ˈtaɪ.mər/', pos: 'n', meaning: 'bộ đếm giám sát tự reset khi chip treo', example: 'If firmware freezes, the independent watchdog timer resets the system automatically.', exampleVi: 'Nếu firmware bị treo, bộ watchdog độc lập sẽ tự động khởi động lại hệ thống.' },
    { word: 'bootloader', ipa: '/ˈbuːt.ləʊ.dər/', pos: 'n', meaning: 'chương trình khởi động & nạp cập nhật ứng dụng', example: 'The custom bootloader verifies the CRC32 checksum before jumping to the app.', exampleVi: 'Bootloader tùy biến kiểm tra mã CRC32 trước khi nhảy sang ứng dụng.' },
    { word: 'over-the-air', ipa: '/ˌəʊ.və.ðiˈeər/', pos: 'adj', meaning: 'cập nhật phần mềm không dây từ xa (OTA)', example: 'OTA updates allow us to patch deployed IoT devices remotely.', exampleVi: 'Cập nhật OTA cho phép vá lỗi các thiết bị IoT đã triển khai từ xa.' },
    { word: 'hard fault', ipa: '/hɑːd fɔːlt/', pos: 'n', meaning: 'ngoại lệ lỗi nghiêm trọng trên lõi ARM Cortex-M', example: 'Dereferencing a null pointer immediately triggers a Cortex-M hard fault.', exampleVi: 'Truy cập con trỏ null sẽ lập tức gây ra lỗi HardFault trên Cortex-M.' },
    { word: 'cross-compile', ipa: '/ˌkrɒs.kəmˈpaɪl/', pos: 'v', meaning: 'biên dịch chéo (dịch trên PC x86 chạy trên chip ARM)', example: 'Cross-compile the C++ application on Ubuntu for the ARM64 target.', exampleVi: 'Biên dịch chéo ứng dụng C++ trên Ubuntu cho bo mạch đích ARM64.' },
    { word: 'device tree', ipa: '/dɪˈvaɪs triː/', pos: 'n', meaning: 'cây mô tả phần cứng cho Linux Kernel (.dts/.dtb)', example: 'Enable the SPI controller node inside the board device tree file.', exampleVi: 'Bật nút bộ điều khiển SPI bên trong tệp device tree của bo mạch.' },
    { word: 'kernel module', ipa: '/ˈkɜː.nəl ˈmɒd.juːl/', pos: 'n', meaning: 'mô-đun nạp động vào nhân Linux (LKM)', example: 'Load the custom character driver as a kernel module using insmod.', exampleVi: 'Nạp driver ký tự tự viết như một kernel module bằng lệnh insmod.' },
    { word: 'root filesystem', ipa: '/ruːt ˈfaɪl.sɪs.təm/', pos: 'n', meaning: 'hệ thống tệp gốc Linux (RootFS)', example: 'Buildroot generates a compact 25MB root filesystem for embedded targets.', exampleVi: 'Buildroot tạo ra một hệ thống tệp gốc gọn nhẹ 25MB cho thiết bị nhúng.' }
  ],

  quizBank: [
    { id: 'q1', stage: 'E1', q: 'Tại sao mỗi cặp chân nguồn VDD/VSS của vi điều khiển STM32 đều cần một tụ gốm 100nF đặt càng sát chân IC càng tốt?', opts: ['Để tăng điện áp 3.3V lên 5V', 'Để cấp dòng xung cao tần tức thời và lọc nhiễu chuyển mạch (Decoupling)', 'Để thay thế hoàn toàn thạch anh ngoại', 'Để bảo vệ ngược cực nguồn'], ans: 1, exp: 'Khi lõi số chuyển mạch ở hàng chục MHz, nó hút các xung dòng rất nhanh. Tụ gốm 100nF đặt sát chân IC đóng vai trò kho năng lượng cục bộ có độ tự cảm thấp, giữ điện áp VDD ổn định không bị sụt áp gây reset chip.' },
    { id: 'q2', stage: 'E1', q: 'Trong lập trình C nhúng, từ khóa `volatile` dùng cho biến cờ chia sẻ giữa hàm ngắt (ISR) và `main()` nhằm mục đích gì?', opts: ['Làm biến chạy nhanh hơn 2 lần', 'Lưu biến đó vào bộ nhớ Flash thay vì RAM', 'Ngăn trình biên dịch tối ưu hóa (cache vào thanh ghi CPU) và buộc luôn đọc/ghi trực tiếp bộ nhớ', 'Tự động khóa biến chống truy cập đa luồng như Mutex'], ans: 2, exp: 'Không có `volatile`, compiler thấy biến không đổi trong vòng `while(!flag);` nên tối ưu thành vòng lặp vô hạn. `volatile` buộc CPU luôn đọc giá trị mới nhất từ địa chỉ RAM/thanh ghi.' },
    { id: 'q3', stage: 'E1', q: 'Lệnh C nào sau đây dùng để XÓA (đặt về 0) duy nhất bit số 5 của thanh ghi 32-bit `REG` mà không làm đổi các bit khác?', opts: ['REG |= (1U << 5);', 'REG &= ~(1U << 5);', 'REG ^= (1U << 5);', 'REG = ~(1U << 5);'], ans: 1, exp: '`~(1U << 5)` tạo mặt nạ có bit 5 bằng 0 và tất cả 31 bit còn lại bằng 1. Phép AND (`&=`) sẽ xóa đúng bit 5 và giữ nguyên các bit khác.' },
    { id: 'q4', stage: 'E1', q: 'Khi hạ áp từ 24V xuống 3.3V với dòng tải 500mA, tại sao kỹ sư chọn nguồn xung Buck thay vì IC ổn áp tuyến tính LDO?', opts: ['Vì LDO không hạ được xuống 3.3V', 'Vì LDO tỏa nhiệt cực lớn: (24 − 3.3) × 0.5A = 10.35W làm cháy IC, còn Buck đạt hiệu suất ~90%', 'Vì Buck không cần tụ lọc hay cuộn cảm', 'Vì LDO chỉ dùng cho dòng xoay chiều AC'], ans: 1, exp: 'LDO đốt toàn bộ phần năng lượng dư thành nhiệt: P = (Vin − Vout) × I = 10.35W! Nguồn xung Buck đóng cắt PWM qua cuộn cảm nên hiệu suất đạt 85–95% và rất mát.' },
    { id: 'q5', stage: 'E1', q: 'Tác dụng của Diode Flyback mắc song song ngược chiều với cuộn dây Relay khi đóng cắt bằng MOSFET là gì?', opts: ['Tăng tốc độ hút tiếp điểm Relay', 'Triệt tiêu xung điện áp ngược cảm ứng (back-EMF) khi ngắt dòng qua cuộn cảm, bảo vệ MOSFET khỏi cháy', 'Giảm điện áp nguồn nuôi xuống 3.3V', 'Báo sáng khi Relay hoạt động'], ans: 1, exp: 'Khi MOSFET đột ngột ngắt dòng qua cuộn dây Relay (tải cảm), sinh ra xung điện áp ngược rất lớn (V = L·di/dt). Diode Flyback tạo vòng xả dòng an toàn để bảo vệ MOSFET.' },
    { id: 'q6', stage: 'E2', q: 'Ngay sau khi cấp nguồn 3.3V, lõi ARM Cortex-M đọc hai từ 32-bit đầu tiên trong Vector Table (tại 0x0800_0000) để làm gì?', opts: ['Đọc tốc độ Baudrate UART và địa chỉ I2C', 'Nạp giá trị đỉnh Stack ban đầu (MSP) và địa chỉ hàm Reset_Handler để bắt đầu chạy', 'Nhảy thẳng trực tiếp vào hàm main() bỏ qua khởi tạo RAM', 'Đọc nhiệt độ bên trong chip'], ans: 1, exp: 'ARM Cortex-M nạp từ đầu tiên vào thanh ghi MSP (Main Stack Pointer), rồi nạp từ thứ hai (địa chỉ Reset_Handler) vào PC để chạy startup code (copy .data, xóa .bss) trước khi gọi main().' },
    { id: 'q7', stage: 'E2', q: 'Lý do phổ biến nhất khiến bạn ghi cấu hình thanh ghi GPIO/UART trên STM32 bằng thanh ghi nhưng hoàn toàn KHÔNG có tác dụng gì là gì?', opts: ['Quên bật xung nhịp (Clock) cho ngoại vi đó trong thanh ghi RCC', 'Chip chưa cài đặt FreeRTOS', 'Dây USB bị cắm ngược chiều', 'Chưa khai báo hàm printf()'], ans: 0, exp: 'Để tiết kiệm điện, mọi ngoại vi trên STM32 đều bị ngắt xung nhịp mặc định khi mới khởi động. Phải bật bit clock tương ứng trong thanh ghi `RCC->AHB/APB ENR` trước khi cấu hình!' },
    { id: 'q8', stage: 'E2', q: 'Tại sao bus giao tiếp I2C bắt buộc sử dụng ngõ ra Open-Drain kết hợp điện trở kéo lên (Pull-up)?', opts: ['Để đạt tốc độ truyền 100Mbps', 'Để nhiều thiết bị dùng chung 2 dây SDA/SCL mà không bao giờ xảy ra ngắn mạch Push-Pull (1 thiết bị kéo lên 3.3V, thiết bị kia kéo xuống GND)', 'Để không cần dây GND chung', 'Vì chân STM32 không hỗ trợ Push-Pull'], ans: 1, exp: 'Với Open-Drain, thiết bị chỉ kéo đường dây xuống mức 0 hoặc thả nổi (trở kéo lên đưa về mức 1). Nhờ đó nhiều Master/Slave dùng chung bus không bao giờ chập nguồn.' },
    { id: 'q9', stage: 'E2', q: 'Vì sao khi điều khiển chân GPIO trên STM32 trong hệ thống có ngắt, người ta ưu tiên ghi vào thanh ghi `BSRR` thay vì đọc-sửa-ghi thanh ghi `ODR`?', opts: ['BSRR làm LED sáng hơn', 'Ghi vào BSRR là thao tác nguyên tử (Atomic — 1 lệnh ghi duy nhất), không bị ngắt xen giữa gây mất thay đổi như phép `ODR |=`', 'ODR chỉ đọc được chứ không ghi được', 'BSRR tự động chống dội nút nhấn'], ans: 1, exp: '`ODR |= mask` thực chất là 3 bước Read–Modify–Write; nếu một ISR đổi bit khác của ODR xen vào giữa sẽ bị ghi đè mất. BSRR set/reset trực tiếp từng bit trong 1 chu kỳ ghi nguyên tử.' },
    { id: 'q10', stage: 'E2', q: 'Trên chuẩn giao tiếp SPI, hai tham số `CPOL` và `CPHA` quyết định điều gì?', opts: ['Địa chỉ 7-bit của Slave và tốc độ kéo lên', 'Mức logic mặc định của xung nhịp SCK khi rảnh và sườn xung nhịp dùng để lấy mẫu dữ liệu', 'Độ dài khung dừng Stop bit', 'Điện áp hoạt động 3.3V hay 5V'], ans: 1, exp: 'CPOL (Clock Polarity) chọn mức nghỉ 0 hoặc 1 của SCK; CPHA (Clock Phase) chọn lấy mẫu ở sườn thứ nhất hay sườn thứ hai. Master và Slave phải khớp 1 trong 4 mode (0–3).' },
    { id: 'q11', stage: 'E2', q: 'Cách chuyên nghiệp nhất để nhận chuỗi dữ liệu UART có độ dài thay đổi trên STM32 mà không chiếm CPU hay mất byte là gì?', opts: ['Dùng vòng lặp polling `while()` chờ từng byte trong `main()`', 'Gọi `HAL_Delay(100)` sau mỗi lần gửi', 'Kết hợp UART + DMA Circular Mode + Ngắt Idle Line + Ring Buffer', 'Giảm Baudrate xuống 300 bps'], ans: 2, exp: 'DMA tự gom byte vào bộ đệm không làm phiền CPU; khi đường truyền rảnh sau gói tin, ngắt Idle Line kích hoạt 1 lần duy nhất để đẩy toàn bộ gói sang Ring Buffer xử lý.' },
    { id: 'q12', stage: 'E2', q: 'Một Timer STM32 có xung vào 72 MHz, cấu hình `PSC = 71` và `ARR = 999`. Tần số tràn (Update Frequency) của Timer là bao nhiêu?', opts: ['100 Hz', '1 kHz (chu kỳ 1 ms)', '10 kHz', '72 kHz'], ans: 1, exp: 'f_update = f_TIM / ((PSC + 1) × (ARR + 1)) = 72,000,000 / (72 × 1,000) = 1,000 Hz = 1 kHz (1 ms).' },
    { id: 'q13', stage: 'E3', q: 'Khi thiết kế mạch dùng cổng USB Type-C để cấp nguồn 5V vào board STM32, nếu quên 2 điện trở 5.1kΩ nối từ chân CC1 và CC2 xuống GND thì điều gì xảy ra?', opts: ['Mạch vẫn hoạt động bình thường với mọi loại cáp', 'Dùng cáp C-to-C (từ laptop/củ sạc PD) sẽ KHÔNG cấp ra 5V vì nguồn không nhận diện được thiết bị tiêu thụ (Sink)', 'Cổng USB sẽ xuất ra 20V làm nổ chip', 'Tốc độ nạp code bị giảm một nửa'], ans: 1, exp: 'Chuẩn USB-C quy định thiết bị tiêu thụ (UFP/Sink) phải có 2 điện trở Rd = 5.1kΩ riêng biệt từ CC1 và CC2 xuống GND để nguồn C-to-C bật đường VBUS 5V.' },
    { id: 'q14', stage: 'E3', q: 'Trong thiết kế PCB 4 lớp chuẩn chống nhiễu EMI cho mạch vi điều khiển, lớp Inner 1 (ngay dưới lớp Top đặt linh kiện) nên dùng làm gì?', opts: ['Chạy đường tín hiệu SPI và UART', 'Mặt phẳng Mass (Solid GND Plane) đặc, liền mạch, hạn chế tối đa cắt đứt', 'Để trống hoàn toàn không phủ đồng', 'Chạy nguồn 24V công suất lớn'], ans: 1, exp: 'Mặt phẳng GND liền mạch ngay sát lớp tín hiệu giúp dòng hồi tiếp cao tần đi ngay bên dưới đường mạch, thu nhỏ tối đa diện tích vòng lặp dòng điện và giảm bức xạ nhiễu EMI.' },
    { id: 'q15', stage: 'E3', q: 'Khi bố trí mạch thạch anh ngoại (HSE 8MHz/25MHz) trên PCB, nguyên tắc nào sau đây là ĐÚNG?', opts: ['Đặt thạch anh càng xa MCU càng tốt để tránh nóng', 'Đặt thạch anh & 2 tụ tải sát chân OSC_IN/OSC_OUT, dây ngắn đối xứng, không chạy đường tín hiệu số/nguồn ngang dưới bụng thạch anh', 'Nối trực tiếp 2 chân thạch anh với nguồn 3.3V', 'Đi dây thạch anh thật ngoằn ngoèo cho đẹp'], ans: 1, exp: 'Tín hiệu dao động thạch anh rất nhạy với điện dung ký sinh và nhiễu xuyên âm; phải đặt sát MCU, đường mạch ngắn, gọn và có lớp tham chiếu GND sạch.' },
    { id: 'q16', stage: 'E3', q: 'Bước ĐẦU TIÊN bắt buộc phải làm trước khi cắm nguồn cho một bo mạch PCB bạn vừa tự hàn xong là gì?', opts: ['Nạp ngay firmware chính thức', 'Dùng đồng hồ vạn năng chế độ thông mạch đo kiểm tra không bị chập giữa 5V–GND và 3.3V–GND', 'Đo tốc độ thạch anh bằng máy hiện sóng', 'Gắn toàn bộ cảm biến và động cơ vào cùng lúc'], ans: 1, exp: 'Đo thông mạch (Continuity) các đường nguồn với GND giúp phát hiện ngay mối hàn bị dính chân IC hoặc linh kiện hàn ngược trước khi cấp điện gây cháy nổ.' },
    { id: 'q17', stage: 'E4', q: 'Điểm khác biệt cốt lõi giữa `Mutex` và `Binary Semaphore` trong FreeRTOS là gì?', opts: ['Không có gì khác nhau', 'Mutex có khái niệm quyền sở hữu (chỉ Task khóa mới được mở) và cơ chế Priority Inheritance chống đảo ngược ưu tiên; Semaphore dùng để báo sự kiện (kể cả từ ISR)', 'Mutex chỉ dùng được bên trong hàm ngắt ISR', 'Semaphore nhanh hơn nên dùng thay Mutex cho mọi thứ'], ans: 1, exp: 'Mutex dành cho bảo vệ tài nguyên dùng chung (I2C/SPI) nhờ cơ chế kế thừa ưu tiên (Priority Inheritance) và không được dùng trong ISR. Binary Semaphore lý tưởng để đồng bộ sự kiện từ ISR sang Task.' },
    { id: 'q18', stage: 'E4', q: 'Hàm nào trong FreeRTOS giúp bạn kiểm tra lượng bộ nhớ Stack còn dư tối thiểu của một Task để tránh lỗi Stack Overflow?', opts: ['malloc()', 'uxTaskGetStackHighWaterMark()', 'HAL_GetTick()', 'vTaskStartScheduler()'], ans: 1, exp: '`uxTaskGetStackHighWaterMark()` trả về mức Stack trống thấp nhất từng chạm tới trong quá trình chạy (tính bằng word). Giá trị gần 0 nghĩa là Task sắp tràn Stack!' },
    { id: 'q19', stage: 'E4', q: 'Tại sao bên trong một hàm ngắt (ISR) trên FreeRTOS bắt buộc phải gọi hàm có hậu tố `FromISR` (ví dụ `xQueueSendFromISR`)?', opts: ['Vì tên dài hơn cho dễ đọc', 'Vì hàm thường có thể đưa Task vào trạng thái Blocked/chờ, điều bị cấm tuyệt đối trong ngữ cảnh ngắt ISR', 'Vì hàm FromISR không cần cấp phát RAM', 'Vì hàm thường chỉ chạy trên ESP32'], ans: 1, exp: 'Ngắt phần cứng không phải là một Task nên không thể bị Blocked chờ timeout. Các API hậu tố `FromISR` không chặn và trả về cờ `pxHigherPriorityTaskWoken` để chuyển ngữ cảnh ngay khi thoát ngắt.' },
    { id: 'q20', stage: 'E5', q: 'Khi viết Custom Bootloader trên STM32 để nhảy từ vùng Bootloader sang vùng Application (ví dụ tại 0x0800_4000), ngoài việc đặt lại MSP và nhảy hàm Reset, thanh ghi cốt lõi nào PHẢI được cập nhật để ngắt hoạt động đúng?', opts: ['GPIOA->ODR', 'SCB->VTOR (Vector Table Offset Register)', 'TIM1->ARR', 'ADC1->DR'], ans: 1, exp: 'Nếu không cập nhật `SCB->VTOR = 0x08004000`, mỗi khi xảy ra ngắt (SysTick, UART...), CPU sẽ vẫn tra bảng Vector cũ của Bootloader tại 0x08000000 và gây treo/HardFault!' },
    { id: 'q21', stage: 'E5', q: 'Tác dụng chính của Independent Watchdog Timer (IWDG) trong sản phẩm nhúng công nghiệp là gì?', opts: ['Đo thời gian thực ngày/tháng/năm', 'Tự động reset vi điều khiển nếu firmware bị treo/rơi vào vòng lặp chết và không kịp "cho chó ăn" (refresh) đúng hạn', 'Mã hóa dữ liệu Wi-Fi', 'Giảm tốc độ xung nhịp CPU khi nóng'], ans: 1, exp: 'IWDG chạy bằng bộ dao động LSI độc lập; nếu phần mềm treo không kịp nạp lại bộ đếm trước khi về 0, IWDG sẽ phát xung Reset cứng để thiết bị tự phục hồi.' },
    { id: 'q22', stage: 'B2', q: '[Hướng B] Trong hệ thống Embedded Linux, tệp Device Tree (`.dts` / `.dtb`) đóng vai trò gì?', opts: ['Chứa mã nguồn ứng dụng giao diện web', 'Mô tả cấu trúc phần cứng của bo mạch (GPIO, bus I2C/SPI, địa chỉ thanh ghi, ngắt) tách biệt khỏi mã nguồn Linux Kernel', 'Lưu mật khẩu đăng nhập root', 'Thay thế hoàn toàn Bootloader U-Boot'], ans: 1, exp: 'Nhờ Device Tree, cùng một ảnh Linux Kernel ARM có thể chạy trên nhiều bo mạch khác nhau chỉ bằng cách thay tệp `.dtb` mô tả phần cứng tương ứng.' },
    { id: 'q23', stage: 'B2', q: '[Hướng B] Khi viết Linux Character Device Driver, tại sao KHÔNG được dùng trực tiếp con trỏ từ User Space để đọc/ghi mà phải dùng `copy_to_user()` / `copy_from_user()`?', opts: ['Vì C không hỗ trợ con trỏ trong Kernel', 'Để kiểm tra hợp lệ địa chỉ không gian người dùng và tránh gây sập toàn bộ Kernel (Kernel Panic) hoặc lỗ hổng bảo mật', 'Vì `copy_to_user` tự nén dữ liệu ZIP', 'Chỉ để tương thích với Windows'], ans: 1, exp: 'Địa chỉ User Space có thể không hợp lệ hoặc đang bị swap/chưa map. `copy_to_user()` và `copy_from_user()` kiểm tra ranh giới an toàn và xử lý page fault chuẩn xác trong Kernel.' },
    { id: 'q24', stage: 'B2', q: '[Hướng B] Trong quy trình Embedded Linux công nghiệp, Yocto Project / Buildroot dùng để làm gì?', opts: ['Để vẽ sơ đồ nguyên lý PCB 4 lớp', 'Để tự động biên dịch chéo và đóng gói trọn bộ hệ điều hành Linux tối giản tùy biến (Toolchain, U-Boot, Kernel, RootFS, Driver & App) cho thiết bị nhúng', 'Để thay thế Git quản lý mã nguồn', 'Để chấm điểm thi IELTS'], ans: 1, exp: 'Buildroot và Yocto Project giúp kỹ sư dựng ra bản phân phối Linux tối giản, lặp lại được (reproducible), chỉ chứa đúng gói cần thiết cho thiết bị sản phẩm.' }
  ],

  resources: [
    { area: 'Điện tử & C Nhúng (E1)', books: 'Practical Electronics for Inventors (Paul Scherz); The C Programming Language (K&R)', channels: 'AllAboutCircuits.com, Jacob Sorber, Ben Eater' },
    { area: 'Nguyên lý STM32 & FreeRTOS (E2, E4, E5)', books: 'Mastering STM32 (Carmine Noviello); Mastering the FreeRTOS Real Time Kernel (PDF miễn phí); STM32 Reference Manual (RM0008/RM0383)', channels: 'FastBit Embedded Brain Academy, Quantum Leaps (Miro Samek), DigiKey (Shawn Hymel)' },
    { area: 'Thiết kế PCB KiCad & Altium (E3)', books: 'ST AN4488 / AN2586 (Getting started with STM32 hardware development — bắt buộc đọc!)', channels: 'Phil\'s Lab (số 1 về PCB STM32 KiCad & Altium), Robert Feranec (FEDEVEL), Rick Hartley' },
    { area: 'Embedded Linux & Automotive (B2)', books: 'Mastering Embedded Linux Programming (Chris Simmonds); The Linux Programming Interface', channels: 'Bootlin.com (slides & lab miễn phí đẳng cấp), Johannes 4GNU_Linux' }
  ]
};
