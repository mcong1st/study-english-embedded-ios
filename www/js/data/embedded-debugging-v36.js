window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   Study Master Academy v2.0 — Embedded Debugging Academy (12 Real Scenarios)
   Progressive disclosure: Learner analyzes problem, hardware context, logs,
   and chooses a root-cause hypothesis BEFORE unlocking full fix & explanation.
   ========================================================================== */
(function () {
  const CASES = [
    {
      id: 'dbg-01-uart-rx',
      num: 1,
      domain: 'Communication',
      difficulty: 'Basic',
      title: 'UART không nhận được dữ liệu (RX im lặng / Framing Error)',
      problem: 'STM32F103 gửi chuỗi "HELLO" lên máy tính qua USB-TTL đọc rõ, nhưng khi máy tính gửi lệnh xuống MCU thì hàm HAL_UART_Receive_IT không bao giờ nhận đúng byte hoặc không nhảy ngắt.',
      hardwareContext: 'STM32F103C8T6 (HSE 8 MHz → SYSCLK 72 MHz), USART1 (PA9=TX, PA10=RX), module USB-TTL CP2102 cấp nguồn 3.3V.',
      expectedBehavior: 'Mỗi khi gửi ký tự từ terminal 115200-8N1, cờ RXNE bật và callback HAL_UART_RxCpltCallback() được gọi.',
      actualBehavior: 'Terminal nhận được dữ liệu từ STM32 bình thường, nhưng chiều ngược lại RX không vào ngắt hoặc vào cờ ORE/FE.',
      logs: '[PC -> MCU] TX: "LED_ON\\r\\n"\n[STM32 Debug] USART1->SR = 0x000000C8 (TXE=1, TC=1, ORE=1, RXNE=0)\n[STM32 Debug] NVIC_ISER1 bit USART1_IRQn = 0',
      hypotheses: [
        'Cáp TX-TX nối chéo sai nên cả hai chiều đều mất tín hiệu.',
        'Chưa bật ngắt USART1_IRQn trong NVIC (hoặc quên xử lý Overrun ORE / gọi lại Receive_IT) khiến byte đến bị tràn trước khi CPU đọc.',
        'Nguồn 3.3V bị sụt áp vì điện trở pull-up 10k trên chân RX.',
        'Tần số thạch anh HSE 8 MHz không hỗ trợ tốc độ 115200 bps.'
      ],
      correctIndex: 1,
      debuggingSteps: [
        'Bước 1: Đọc thanh ghi USART1->SR — thấy ORE=1 (Overrun Error) chứng tỏ chân PA10 CÓ tín hiệu vật lý đi vào, loại trừ đứt dây.',
        'Bước 2: Kiểm tra NVIC_ISER1 — thấy bit USART1_IRQn = 0 nghĩa là chưa bật NVIC interrupt cho USART1 trong CubeMX / HAL_NVIC_EnableIRQ.',
        'Bước 3: Dùng Logic Analyzer đo chân PA10 xác nhận baud thực tế khớp 115200 bps và đảm bảo đọc DR để xóa cờ ORE.'
      ],
      solution: 'Bật HAL_NVIC_EnableIRQ(USART1_IRQn) với mức ưu tiên phù hợp, xử lý cờ Overrun (ORE) trong HAL_UART_ErrorCallback() để khởi động lại HAL_UART_Receive_IT() hoặc chuyển sang DMA Circular + IDLE Line Interrupt.',
      explanation: 'Khi TX hoạt động nhưng RX có ORE=1 và NVIC_ISER=0, dữ liệu đã vào Shift Register nhưng không có ISR lấy ra khỏi thanh ghi DR dẫn tới tràn bộ đệm. Dùng DMA Circular + IDLE Line là chuẩn công nghiệp giúp không bao giờ mất byte khi CPU bận.',
      reference: 'STMicroelectronics RM0008 (USART Status Register USART_SR & Overrun error).'
    },
    {
      id: 'dbg-02-i2c-nack',
      num: 2,
      domain: 'Communication',
      difficulty: 'Basic',
      title: 'I2C không nhận được ACK (HAL_I2C_ERROR_AF)',
      problem: 'Gọi HAL_I2C_IsDeviceReady(&hi2c1, 0x68, 3, 100) với cảm biến MPU6050 luôn trả về HAL_ERROR kèm mã lỗi AF (Acknowledge Failure).',
      hardwareContext: 'STM32F407, I2C1 (PB6=SCL, PB7=SDA) cấu hình Open-Drain, pull-up 4.7 kΩ lên 3.3V, chân AD0 của MPU6050 nối GND.',
      expectedBehavior: 'MPU6050 kéo SDA xuống LOW ở xung clock thứ 9 (ACK) để xác nhận địa chỉ 7-bit 0x68.',
      actualBehavior: 'Logic Analyzer cho thấy địa chỉ phát ra trên bus là 0x34 (Write), Slave không kéo ACK.',
      logs: '[Logic Analyzer] START | 0x34 + W | NACK | STOP\n[STM32 HAL] hi2c1.ErrorCode = 0x00000004 (HAL_I2C_ERROR_AF)',
      hypotheses: [
        'HAL I2C trên STM32 yêu cầu truyền địa chỉ 7-bit ĐÃ DỊCH TRÁI 1 BIT (0x68 << 1 = 0xD0); truyền thô 0x68 khiến phần cứng phát ra địa chỉ 0x34.',
        'Điện trở pull-up 4.7 kΩ quá nhỏ gây ngắn mạch chân SDA.',
        'I2C phải cấu hình chân GPIO dạng Push-Pull mới tạo được xung ACK.',
        'MPU6050 chỉ chạy ở điện áp 5V, không nhận lệnh ở 3.3V.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Nhìn log Logic Analyzer — địa chỉ 7-bit hiển thị là 0x34 (= 0x68 >> 1)!',
        'Bước 2: Kiểm tra tài liệu STM32 HAL: tham số DevAddress đòi hỏi dạng 8-bit đã dịch trái (7-bit address << 1).',
        'Bước 3: Xác nhận chân AD0=GND tương ứng 7-bit 0x68 → truyền (0x68 << 1) = 0xD0.'
      ],
      solution: 'Đổi tham số địa chỉ thành (0x68 << 1) (tức 0xD0). Đồng thời kiểm tra chế độ chân GPIO là Alternate Function Open-Drain và có điện trở pull-up ngoài 2.2–4.7 kΩ.',
      explanation: 'Đây là lỗi kinh điển nhất khi mới lập trình STM32 HAL I2C. Bit 0 của byte địa chỉ là bit R/W do phần cứng tự gán, nên 7 bit địa chỉ nằm ở bit [7:1].',
      reference: 'STMicroelectronics UM1725 (HAL I2C Generic Driver) & TDK InvenSense MPU-6050 Datasheet.'
    },
    {
      id: 'dbg-03-spi-mode',
      num: 3,
      domain: 'Communication',
      difficulty: 'Basic',
      title: 'SPI đọc sai giá trị thanh ghi ID (lệch bit 1 vị trí)',
      problem: 'Đọc thanh ghi WHO_AM_I của cảm biến/Flash qua SPI: datasheet ghi giá trị cố định 0xEF nhưng MCU luôn đọc ra 0xDF hoặc 0x77 (lệch đúng 1 bit).',
      hardwareContext: 'STM32 SPI1 4 dây (SCK, MOSI, MISO, CS), tốc độ 4 MHz, dây dài 8 cm.',
      expectedBehavior: 'Đọc đúng 0xEF (1110_1111b) mỗi lần gửi lệnh Read ID.',
      actualBehavior: 'Giá trị đọc ra dịch trái/phải 1 bit và chập chờn khi đổi tốc độ.',
      logs: '[Expected] 0xEF = 1110 1111\n[Actual]   0xDF = 1101 1111 (hoặc 0x77 = 0111 0111)\n[Config]   CPOL=0, CPHA=1 (Mode 1) | Datasheet: Mode 0 hoặc Mode 3',
      hypotheses: [
        'Sai cấu hình SPI Mode (CPOL/CPHA) khiến Master lấy mẫu MISO ngay cạnh đang chuyển trạng thái thay vì giữa chu kỳ ổn định.',
        'Thiếu điện trở pull-up 4.7 kΩ trên hai đường MOSI và MISO.',
        'SPI không thể đọc dữ liệu ở tần số 4 MHz.',
        'Chân CS phải giữ mức HIGH trong suốt quá trình truyền.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: So sánh dạng nhị phân 0xEF vs 0x77 — thấy các bit giống hệt nhau nhưng bị dịch 1 vị trí!',
        'Bước 2: Mở trang Timing Diagram của datasheet thiết bị Slave xem nó hỗ trợ Mode 0 (CPOL=0, CPHA=0) hay Mode 3 (CPOL=1, CPHA=1).',
        'Bước 3: Chỉnh lại CPOL/CPHA khớp datasheet và đo lại trên Logic Analyzer.'
      ],
      solution: 'Đổi cấu hình SPI về đúng Mode 0 (CPOL=Low, CPHA=1Edge) hoặc Mode 3 (CPOL=High, CPHA=2Edge) theo đúng Timing Diagram trong datasheet Slave.',
      explanation: 'Khi CPHA sai, Master chốt bit MISO tại đúng cạnh Slave vừa đổi dữ liệu, dẫn đến dịch bit 1 vị trí hoặc vi phạm setup/hold time.',
      reference: 'STMicroelectronics RM0090 (SPI Clock Phase and Polarity) & Winbond W25Qxx Datasheet.'
    },
    {
      id: 'dbg-04-can-busoff',
      num: 4,
      domain: 'Communication',
      difficulty: 'Intermediate',
      title: 'CAN Bus không truyền được khung & rơi vào Bus-Off',
      problem: 'Hai board STM32 nối qua transceiver TJA1050/SN65HVD230. Khi gọi HAL_CAN_AddTxMessage(), thanh ghi lỗi TEC tăng nhanh lên 255 rồi node rơi vào trạng thái Bus-Off.',
      hardwareContext: 'Node A (STM32F103, APB1=36 MHz) và Node B (STM32F407, APB1=42 MHz), dây xoắn CANH/CANL dài 1.5m.',
      expectedBehavior: 'Node A gửi khung ID 0x120 ở 500 kbps, Node B nhận được và phát bit ACK.',
      actualBehavior: 'CAN_ESR báo TEC=255, BOFF=1, LEC=3 (Acknowledge Error) hoặc LEC=1 (Stuff Error).',
      logs: '[Node A] CAN_ESR: TEC=255, BOFF=1, LEC=3 (ACK Error)\n[Node B] Bitrate configured = 500 kbps (BRP=6, BS1=11, BS2=2 -> 14 TQ -> 500.0 kbps)\n[Hardware Check] Đo điện trở giữa CANH và CANL khi tắt nguồn = 18 kΩ (hở mạch!)',
      hypotheses: [
        'Thiếu 2 điện trở đầu cuối 120 Ω ở hai đầu bus CAN (đo được 18 kΩ thay vì 60 Ω), làm tín hiệu phản xạ méo dạng và mất ACK.',
        'CAN không cho phép nối STM32F103 chung bus với STM32F407.',
        'Phải nối chéo CANH vào CANL giống TX-RX của UART.',
        'Tốc độ 500 kbps chỉ chạy được khi có 4 node trở lên.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Tắt nguồn cả hệ thống, dùng đồng hồ vạn năng đo điện trở giữa CANH và CANL — chuẩn phải ≈ 60 Ω (hai điện trở 120 Ω mắc song song).',
        'Bước 2: Kiểm tra dây CANH nối CANH, CANL nối CANL và có dây GND tham chiếu chung.',
        'Bước 3: Đối chiếu Sample Point và Bitrate thực tế trên cả 2 MCU bằng máy tính CAN Bit Timing.'
      ],
      solution: 'Gắn đúng 2 điện trở đầu cuối 120 Ω tại hai đầu bus (đo tổng trở giữa CANH–CANL đạt ~60 Ω), đảm bảo CANH–CANH / CANL–CANL đúng cực và bật chế độ Auto Bus-Off Management (ABOM) nếu phù hợp.',
      explanation: 'Mạch lái CAN là vi sai cực thu hở (dominant đẩy áp, recessive thả nổi để điện trở 120 Ω kéo về 0 V vi sai). Không có điện trở đầu cuối, cạnh xuống từ dominant về recessive rất chậm và phản xạ mạnh khiến mọi khung bị lỗi bit/ACK và đẩy TEC lên Bus-Off.',
      reference: 'Bosch CAN 2.0B Specification & TI SLLA270 (Controller Area Network Physical Layer).'
    },
    {
      id: 'dbg-05-dma-silent',
      num: 5,
      domain: 'Peripherals',
      difficulty: 'Intermediate',
      title: 'ADC + DMA chạy nhưng mảng kết quả chỉ cập nhật phần tử [0]',
      problem: 'Cấu hình ADC1 quét 4 kênh (Scan Mode + Continuous + DMA Circular) ghi vào mảng uint16_t adc_buf[4]. Khi debug, chỉ có adc_buf[0] thay đổi, còn adc_buf[1..3] luôn bằng 0.',
      hardwareContext: 'STM32F407, ADC1 4 kênh (Rank 1..4), DMA2 Stream0 Channel0.',
      expectedBehavior: '4 phần tử adc_buf[0..3] liên tục được cập nhật giá trị 12-bit của 4 kênh cảm biến.',
      actualBehavior: 'adc_buf[0] nhảy loạn giữa giá trị 4 kênh, adc_buf[1..3] giữ nguyên 0 mãi mãi.',
      logs: '[Watch] adc_buf = { 2145, 0, 0, 0 }\n[DMA2_S0CR] PINC=0, MINC=0, CIRC=1, PSIZE=16bit, MSIZE=16bit',
      hypotheses: [
        'Bit MINC (Memory Increment) trong DMA Stream CR đang bằng 0 nên DMA ghi đè cả 4 kênh vào đúng địa chỉ adc_buf[0].',
        'ADC 12-bit không thể chạy DMA với mảng uint16_t.',
        'Phải bật PINC=1 để tăng địa chỉ thanh ghi ADC1->DR sau mỗi lần đọc.',
        'DMA Circular Mode chỉ hỗ trợ tối đa 1 kênh ADC.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Quan sát hiện tượng adc_buf[0] nhảy giữa giá trị các kênh còn [1..3]=0 — dấu hiệu kinh điển của địa chỉ đích không tăng.',
        'Bước 2: Kiểm tra thanh ghi DMA2_S0CR: thấy MINC=0!',
        'Bước 3: Lưu ý PINC phải giữ = 0 (vì luôn đọc từ đúng 1 thanh ghi ADC1->DR), còn MINC phải = 1.'
      ],
      solution: 'Bật hdma_adc1.Init.MemInc = DMA_MINC_ENABLE (MINC=1), giữ PeriphInc = DMA_PINC_DISABLE (PINC=0) và đảm bảo kích thước truyền Length = 4 phần tử half-word (16-bit).',
      explanation: 'Mọi kênh ADC đều xuất kết quả vào duy nhất 1 thanh ghi ADC_DR (PINC=0), nhưng vùng RAM đích là mảng 4 phần tử nên DMA phải tự tăng con trỏ bộ nhớ (MINC=1) sau mỗi lần chuyển.',
      reference: 'STMicroelectronics RM0090 (DMA Stream Configuration Register DMA_SxCR).'
    },
    {
      id: 'dbg-06-timer-2x',
      num: 6,
      domain: 'Peripherals',
      difficulty: 'Intermediate',
      title: 'Timer nháy LED nhanh gấp đôi so với tính toán (2 Hz thay vì 1 Hz)',
      problem: 'Hệ thống STM32F407 chạy SYSCLK = 168 MHz, APB1 = 42 MHz (Prescaler = /4). Lập trình viên dùng f_TIM = 42 MHz để tính PSC=41999, ARR=999 cho TIM2 mong muốn 1 Hz, nhưng đo thực tế LED lật ở 2 Hz (mỗi 500 ms)!',
      hardwareContext: 'STM32F407VET6, SYSCLK=168 MHz, HCLK=168 MHz, APB1 Prescaler=/4 (PCLK1=42 MHz), TIM2 nằm trên bus APB1.',
      expectedBehavior: 'Ngắt TIM2 xảy ra mỗi 1000 ms (1 Hz).',
      actualBehavior: 'Máy hiện sóng đo chu kỳ ngắt đúng 500.0 ms (2 Hz).',
      logs: '[Clock Tree] PCLK1 = 42 MHz (APB1 prescaler = 4 != 1)\n[TIM2 Init] PSC = 41999, ARR = 999\n[Scope] Toggle period = 500.0 ms (chính xác gấp 2 lần)',
      hypotheses: [
        'Theo cây xung nhịp STM32, khi APB Prescaler ≠ 1, clock cấp vào Timer trên bus đó tự động NHÂN ĐÔI (f_TIM = 2 × PCLK1 = 84 MHz).',
        'Thạch anh ngoài 8 MHz bị dao động hài bậc 2 thành 16 MHz.',
        'Hàm HAL_GPIO_TogglePin() tự động lật 2 lần mỗi khi gọi.',
        'PSC=41999 bị tràn giới hạn 16-bit nên quay vòng về 21000.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Thấy tần số thực tế gấp CHÍNH XÁC 2.000 lần tần số tính toán — lập tức kiểm tra cây xung nhịp (Clock Tree).',
        'Bước 2: Mở Reference Manual RM0090 mục RCC Clocks: "If the APB prescaler is 1, timer clock = PCLK; otherwise timer clock = 2 × PCLK".',
        'Bước 3: Vì APB1 = /4 (≠ 1), f_TIM2 = 2 × 42 MHz = 84 MHz → cần PSC = 8399 (hoặc 41999 & ARR = 1999).'
      ],
      solution: 'Tính lại PSC/ARR theo đúng f_TIM = 84 MHz (ví dụ PSC = 8399, ARR = 9999 → 84 MHz / (8400 × 10000) = 1.000 Hz) hoặc đọc động qua HAL_RCC_GetPCLK1Freq() × 2.',
      explanation: 'Quy tắc nhân đôi clock Timer khi APB prescaler ≠ 1 là thiết kế chuẩn của họ STM32 (F1/F4/G4/H7) để Timer giữ độ phân giải cao dù bus APB chạy chậm hơn AHB.',
      reference: 'STMicroelectronics RM0090 Section 7.2 (Clock Tree — TIMxCLK multiplier).'
    },
    {
      id: 'dbg-07-isr-volatile',
      num: 7,
      domain: 'C & Interrupts',
      difficulty: 'Intermediate',
      title: 'Ngắt nút nhấn đã chạy nhưng vòng while(!btn_flag) ở main() bị treo mãi khi bật -O2',
      problem: 'Ở chế độ Debug (-O0), bấm nút nhấn thì main() thoát vòng chờ và bật relay bình thường. Khi chuyển sang Release (-O2), breakpoint trong EXTI ISR vẫn dính nhưng main() treo vĩnh viễn tại while (!btn_flag);.',
      hardwareContext: 'ARM GCC (arm-none-eabi-gcc) biên dịch với cờ -O2, biến toàn cục uint8_t btn_flag = 0; được gán = 1 bên trong EXTI0_IRQHandler.',
      expectedBehavior: 'Ngay khi EXTI0_IRQHandler đặt btn_flag = 1, vòng while ở main() thoát ra ngay lập tức.',
      actualBehavior: 'CPU kẹt vô hạn trong nhánh lặp rỗng ở main() dù bộ nhớ RAM của btn_flag đã mang giá trị 1.',
      logs: '[Disassembly -O2]\n  ldr r3, [r2]   ; đọc btn_flag 1 lần duy nhất vào thanh ghi r3\n.Lloop:\n  cmp r3, #0\n  beq .Lloop     ; vòng lặp vô tận không đọc lại RAM!',
      hypotheses: [
        'Biến btn_flag thiếu từ khóa volatile nên trình biên dịch -O2 tối ưu hóa bằng cách cache vào thanh ghi CPU và không đọc lại từ RAM.',
        'Cờ -O2 tự động tắt toàn bộ ngắt EXTI của vi điều khiển.',
        'Nút nhấn bị dội phím khiến btn_flag bị gán ngược lại về 0.',
        'RAM bị đầy khi bật tối ưu -O2.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: So sánh mã hợp ngữ Disassembly giữa -O0 và -O2 — thấy -O2 chỉ sinh 1 lệnh LDR trước vòng lặp.',
        'Bước 2: Giải thích: vì main() không ghi vào btn_flag trong thân vòng lặp, compiler giả định giá trị đó bất biến trừ khi được đánh dấu volatile.',
        'Bước 3: Khai báo static volatile uint8_t btn_flag = 0; (hoặc dùng RTOS semaphore/event group).'
      ],
      solution: 'Thêm từ khóa volatile (volatile uint8_t btn_flag = 0;) cho mọi biến chia sẻ giữa ISR và main thread (hoặc thanh ghi phần cứng MMIO). Trong RTOS nên thay bằng xSemaphoreGiveFromISR / xTaskNotifyFromISR.',
      explanation: 'Từ khóa volatile buộc trình biên dịch phải phát sinh lệnh đọc/ghi trực tiếp tới địa chỉ bộ nhớ RAM mỗi lần truy cập, ngăn tối ưu hóa lưu đệm sai lệch khi ngữ cảnh bất đồng bộ (ISR/DMA/Hardware) thay đổi dữ liệu.',
      reference: 'ISO C11 Standard §6.7.3 (Type Qualifiers: volatile) & ARM Compiler User Guide.'
    },
    {
      id: 'dbg-08-buffer-overflow',
      num: 8,
      domain: 'C & Memory',
      difficulty: 'Advanced',
      title: 'Buffer Overflow làm biến cấu hình liền kề bị thay đổi bí ẩn',
      problem: 'Hệ thống nhận chuỗi lệnh qua UART bằng strcpy(cmd_buf, rx_line) với char cmd_buf[16]; ngay phía sau là uint32_t motor_max_rpm = 1500;. Mỗi khi nhận chuỗi dài hơn 15 ký tự, tốc độ giới hạn motor đột ngột nhảy thành 0x39383736!',
      hardwareContext: 'STM32F4, biến toàn cục cấp phát nối tiếp trong vùng .bss/.data SRAM.',
      expectedBehavior: 'Chuỗi quá dài phải bị cắt an toàn hoặc báo lỗi, không ảnh hưởng tới biến motor_max_rpm.',
      actualBehavior: 'motor_max_rpm bị ghi đè thành mã ASCII của các ký tự tràn cuối chuỗi ("6789" = 0x39383736).',
      logs: '[Input] "SET_SPEED_123456789" (19 chars + NUL = 20 bytes > 16 bytes)\n[Memory 0x20000100] cmd_buf[0..15] = "SET_SPEED_123456"\n[Memory 0x20000110] motor_max_rpm = 0x00393837 (bị tràn 4 byte!)',
      hypotheses: [
        'Hàm strcpy() không kiểm tra biên mảng 16 byte nên ghi tràn 4 byte sang địa chỉ liền kề 0x20000110 của motor_max_rpm.',
        'Độ phân giải số nguyên uint32_t không tương thích với kiểu char.',
        'SRAM của STM32 bị lỗi phần cứng ở ô nhớ 0x20000110.',
        'Endianness Little-Endian tự động cộng thêm giá trị vào biến lân cận.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Nhìn giá trị mới của motor_max_rpm ở dạng Hex (0x00393837) → đổi sang ASCII là ký tự "7", "8", "9", "\\0"!',
        'Bước 2: Kiểm tra file .map thấy motor_max_rpm nằm ngay sau cmd_buf[16].',
        'Bước 3: Thay thế toàn bộ hàm C không giới hạn độ dài (strcpy/sprintf/gets) bằng phiên bản kiểm tra biên (snprintf / strncpy + ép NUL cuối).'
      ],
      solution: 'Kiểm tra độ dài gói tin ngay từ lớp parser, dùng snprintf(cmd_buf, sizeof(cmd_buf), "%s", rx_line) và từ chối gói vượt quá MAX_CMD_LEN - 1. Áp dụng nguyên tắc Defensive Programming / MISRA C.',
      explanation: 'Trong hệ thống nhúng không có MMU bảo vệ giữa các biến toàn cục, 1 lỗi tràn bộ đệm nhỏ trên chuỗi UART có thể ghi đè trực tiếp thông số an toàn của động cơ hoặc địa chỉ trả về trên Stack (lỗ hổng an ninh & an toàn nghiêm trọng).',
      reference: 'MISRA C:2012 Rule 21.18 & SEI CERT C Coding Standard (STR31-C).'
    },
    {
      id: 'dbg-09-hardfault',
      num: 9,
      domain: 'ARM Cortex-M',
      difficulty: 'Advanced',
      title: 'Cortex-M HardFault ngẫu nhiên khi giải mã gói tin mạng',
      problem: 'Firmware nhảy vào HardFault_Handler khi ép kiểu con trỏ buffer nhận từ UART: uint32_t val = *(uint32_t *)(&pkt[1]); trên Cortex-M0 (hoặc lệnh LDM/STRD trên Cortex-M4).',
      hardwareContext: 'ARM Cortex-M0 (hoặc Cortex-M4 bật CCR.UNALIGN_TRP=1), mảng uint8_t pkt[32] căn lề 4 byte nên &pkt[1] có địa chỉ lẻ (0x20000401).',
      expectedBehavior: 'Đọc đúng giá trị 32-bit trường payload tại offset 1 của gói tin.',
      actualBehavior: 'CPU lập tức nhảy vào HardFault_Handler; thanh ghi CFSR (trên M4) bật cờ UNALIGNED.',
      logs: '[Fault Registers]\n  SCB->CFSR = 0x01000000 (UFSR.UNALIGNED = 1)\n  Stacked PC = 0x08002A4C -> ldrd r0, r1, [r3]\n  r3 = 0x20000401 (địa chỉ lẻ, không chia hết cho 4!)',
      hypotheses: [
        'Truy cập bộ nhớ không căn lề (Unaligned Memory Access) khi ép kiểu con trỏ byte lẻ sang uint32_t/uint64_t gây UsageFault/HardFault.',
        'Cortex-M không hỗ trợ mảng uint8_t có kích thước 32 byte.',
        'Hàm ngắt HardFault tự kích hoạt định kỳ để giải phóng bộ nhớ.',
        'Tốc độ xung nhịp Flash quá cao nên đọc sai địa chỉ 0x20000401.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Đọc SCB->CFSR thấy bit UFSR.UNALIGNED = 1 và địa chỉ thanh ghi r3 = 0x20000401 (lẻ).',
        'Bước 2: Nhớ rằng Cortex-M0 KHÔNG hỗ trợ truy cập unaligned; Cortex-M3/M4 hỗ trợ LDR/STR đơn nhưng VẪN fault với LDRD/STRD/LDM/STM hoặc khi bật UNALIGN_TRP.',
        'Bước 3: Dùng memcpy(&val, &pkt[1], sizeof(val)) hoặc ghép byte tường minh theo Endianness.'
      ],
      solution: 'Tuyệt đối không ép kiểu trực tiếp con trỏ byte không căn lề sang uint32_t*. Sử dụng memcpy(&val, &pkt[1], 4) hoặc dịch bit tường minh (uint32_t)pkt[1] | ((uint32_t)pkt[2] << 8) ... — an toàn cả về căn lề lẫn Endianness.',
      explanation: 'memcpy() với kích thước hằng 4 byte được compiler GCC tối ưu thành chuỗi lệnh an toàn theo kiến trúc đích mà không vi phạm Strict Aliasing hay gây Unaligned Fault.',
      reference: 'ARM Cortex-M4 Generic User Guide (Section 3.3.5 Unaligned Data Accesses & SCB->CFSR).'
    },
    {
      id: 'dbg-10-rtos-stack',
      num: 10,
      domain: 'FreeRTOS',
      difficulty: 'Advanced',
      title: 'FreeRTOS treo vào vApplicationStackOverflowHook khi gọi snprintf',
      problem: 'Task Telemetry tạo với kích thước stack 128 words (512 bytes) chạy ổn định, nhưng ngay khi thêm 1 lệnh snprintf(buf, 256, "%.2f", temp) thì hệ thống nhảy vào vApplicationStackOverflowHook() hoặc HardFault.',
      hardwareContext: 'STM32F4 + FreeRTOS v10.x, configCHECK_FOR_STACK_OVERFLOW = 2, thư viện chuẩn newlib.',
      expectedBehavior: 'Task format chuỗi JSON và đẩy vào Queue gửi lên BLE.',
      actualBehavior: 'Hệ thống lập tức dừng tại vApplicationStackOverflowHook("TelemetryTask").',
      logs: '[FreeRTOS] Stack Overflow detected in task: TelemetryTask\n[Task Config] usStackDepth = 128 words (512 bytes)\n[Local Vars] char buf[256] (256 bytes) + newlib snprintf float frame (~600–900 bytes)',
      hypotheses: [
        'Mảng cục bộ buf[256] cộng với stack frame rất lớn của hàm snprintf hỗ trợ float (~700+ bytes) vượt xa giới hạn stack 512 bytes của Task.',
        'FreeRTOS cấm hoàn toàn việc sử dụng số thực float trong Task.',
        'Queue gửi dữ liệu BLE không chấp nhận chuỗi ký tự ASCII.',
        'configCHECK_FOR_STACK_OVERFLOW = 2 làm giảm kích thước RAM còn một nửa.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Cộng kích thước biến cục bộ trên stack (256 bytes) + stack frame của snprintf/printf float (thường 600–1200 bytes trong newlib) + context switch (64+ bytes).',
        'Bước 2: So với stack cấp phát 128 words = 512 bytes → tràn stack chắc chắn!',
        'Bước 3: Gọi uxTaskGetStackHighWaterMark(NULL) trong giai đoạn test để đo mức dư stack thực tế của từng Task.'
      ],
      solution: 'Tăng usStackDepth của Task lên ≥ 512 words (2048 bytes) nếu dùng snprintf float, hoặc loại bỏ biến mảng lớn khỏi stack (dùng static/pool), chuyển sang định dạng số nguyên cố định (fixed-point, ví dụ temp_x100 / 100) và luôn đo High Water Mark.',
      explanation: 'Trong FreeRTOS, tham số kích thước stack tính bằng WORDS (4 bytes trên ARM 32-bit), và hàm printf/snprintf với định dạng %f tiêu tốn stack rất lớn. Luôn bật configCHECK_FOR_STACK_OVERFLOW = 2 khi phát triển.',
      reference: 'FreeRTOS Official Docs — Stack Usage and Stack Overflow Checking.'
    },
    {
      id: 'dbg-11-race-condition',
      num: 11,
      domain: 'RTOS & Concurrency',
      difficulty: 'Expert Challenge',
      title: 'Memory Corruption / Torn Read trên bộ đếm 64-bit giữa ISR và Task',
      problem: 'Timer ISR tăng biến uint64_t sys_ticks_us mỗi 10 µs. Task đọc biến này để tính chu kỳ đo cảm biến, nhưng thỉnh thoảng khoảng thời gian tính ra bị nhảy vọt hoặc âm ~4.29 tỷ µs (đúng bằng 2³²)!',
      hardwareContext: 'ARM Cortex-M4 (CPU 32-bit), biến volatile uint64_t sys_ticks_us được ghi trong TIM_IRQHandler và đọc trực tiếp trong Task.',
      expectedBehavior: 'Giá trị sys_ticks_us luôn tăng đơn điệu; hiệu t2 - t1 luôn dương và nhỏ.',
      actualBehavior: 'Khoảng 1 lần mỗi vài giờ (khi 32-bit thấp quay vòng từ 0xFFFFFFFF → 0x00000000), t đọc ra bị sai lệch đúng ±2³².',
      logs: '[Before ISR] High=0x00000000, Low=0xFFFFFFFF\n[Task Reads Low]  Low = 0xFFFFFFFF\n[ISR Fires!]      High=0x00000001, Low=0x00000000\n[Task Reads High] High = 0x00000001 -> Task ghép thành 0x00000001_FFFFFFFF (SAI +2^32!)',
      hypotheses: [
        'Trên MCU 32-bit, đọc biến 64-bit cần 2 lệnh LDR tách rời — ngắt ISR chen vào đúng giữa 2 lệnh gây ra Torn Read (đọc rách nửa cũ nửa mới).',
        'Từ khóa volatile đã đảm bảo thao tác đọc 64-bit luôn nguyên tử (atomic).',
        'Kiểu uint64_t bị tràn sau 71 phút nên tự đảo dấu âm.',
        'Bộ đếm Timer bị sai prescaler sau vài giờ chạy.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Nhìn độ lệch sai số đúng bằng ±2³² (4.294.967.296) — dấu hiệu kinh điển của Torn Read giữa 32-bit cao và 32-bit thấp!',
        'Bước 2: Nhớ rằng volatile KHÔNG tạo tính nguyên tử (atomicity)!',
        'Bước 3: Bảo vệ thao tác đọc bằng vùng găng (taskENTER_CRITICAL / __disable_irq ngắn) hoặc kỹ thuật đọc vòng lặp kiểm tra High1 == High2.'
      ],
      solution: 'Bảo vệ đoạn đọc 64-bit bằng Critical Section ngắn (tắt ngắt trong 3–4 chu kỳ lệnh) hoặc dùng vòng lặp lock-free: đọc High1 → Low → High2, lặp lại nếu High1 != High2.',
      explanation: 'volatile chỉ ngăn tối ưu hóa compiler, không đảm bảo tính nguyên tử trên bus 32-bit. Mọi cấu trúc dữ liệu > 32-bit (hoặc struct nhiều trường) chia sẻ với ISR bắt buộc phải có cơ chế đồng bộ chống đọc rách.',
      reference: 'ARM Cortex-M Programming Guide & FreeRTOS Interrupt Management.'
    },
    {
      id: 'dbg-12-watchdog-reset',
      num: 12,
      domain: 'Reliability',
      difficulty: 'Intermediate',
      title: 'Watchdog (IWDG) Reset liên tục ngoài hiện trường khi cảm biến I2C bị nhiễu',
      problem: 'Thiết bị chạy tốt trên bàn lab, nhưng mang ra gần biến tần động cơ thì cứ vài phút lại tự khởi động lại; thanh ghi RCC->CSR cho thấy cờ IWDGRSTF = 1.',
      hardwareContext: 'STM32F4, bật Independent Watchdog (IWDG timeout = 500 ms), vòng lặp chính gọi HAL_I2C_Mem_Read(..., HAL_MAX_DELAY) rồi mới gọi HAL_IWDG_Refresh().',
      expectedBehavior: 'Nếu bus I2C bị nhiễu EMI treo SDA mức LOW, firmware phát hiện timeout sau 20 ms, thực hiện chuỗi 9 xung SCL hồi phục bus và vẫn refresh IWDG bình thường.',
      actualBehavior: 'HAL_I2C_Mem_Read chờ vô thời hạn (HAL_MAX_DELAY = 0xFFFFFFFF), làm IWDG hết 500 ms và reset toàn mạch.',
      logs: '[Boot Diagnostic] RCC->CSR = 0x20000000 (IWDGRSTF = 1 - Independent Watchdog Reset)\n[Code Audit] HAL_I2C_Mem_Read(&hi2c1, addr, reg, 1, buf, 6, HAL_MAX_DELAY);',
      hypotheses: [
        'Truyền HAL_MAX_DELAY vào hàm đọc I2C khiến vòng lặp chính bị treo vĩnh viễn khi cảm biến/bus bị nhiễu giữ SDA LOW, dẫn tới quá hạn IWDG 500 ms.',
        'IWDG bị lỗi phần cứng nên tự reset dù code không bị treo.',
        'Nên tắt hẳn IWDG để thiết bị không bao giờ bị reset nữa.',
        'Nên đặt HAL_IWDG_Refresh() vào trong SysTick_Handler để tránh bị reset.'
      ],
      correctIndex: 0,
      debuggingSteps: [
        'Bước 1: Đọc RCC->CSR ngay khi khởi động — xác nhận nguyên nhân reset là IWDGRSTF (Watchdog) chứ không phải Brown-Out (BOR) hay Power-On (POR).',
        'Bước 2: Rà soát toàn bộ lệnh blocking trong main loop — phát hiện HAL_MAX_DELAY trong lời gọi I2C!',
        'Bước 3: Cảnh báo phản mẫu: TUYỆT ĐỐI không cho IWDG_Refresh vào trong Timer/SysTick ISR (vì khi main treo, ISR vẫn chạy và "cho chó ăn giả" làm vô hiệu hóa Watchdog!).'
      ],
      solution: 'Loại bỏ hoàn toàn HAL_MAX_DELAY (dùng timeout hữu hạn 20–50 ms), bổ sung quy trình I2C Bus Recovery (chuyển SCL thành GPIO phát 9 xung clock + STOP để giải phóng Slave giữ SDA), ghi log lỗi và chỉ refresh IWDG ở cuối vòng lặp chính khi các tác vụ đều khỏe.',
      explanation: 'IWDG đã làm ĐÚNG nhiệm vụ cứu hệ thống khỏi treo cứng. Nguyên nhân gốc nằm ở hàm blocking vô thời hạn kết hợp thiếu cơ chế phục hồi bus I2C khi gặp nhiễu công nghiệp.',
      reference: 'STMicroelectronics RM0090 (RCC_CSR & IWDG) & NXP UM10204 (I2C Bus Clear 9-clock recovery).'
    }
  ];

  const DEBUG_MASTERY = {
    'dbg-01-uart-rx': {
      possibleCauses: ['Chưa bật NVIC IRQ cho USARTx (bit ISER = 0) hoặc chưa gọi HAL_UART_Receive_IT()', 'Cờ Overrun Error (ORE) kẹt không được xóa khiến HAL ngắt nhận vĩnh viễn', 'Sai tốc độ Baud hoặc sai dây TX-RX / thiếu mass chung GND'],
      prevention: ['Luôn dùng DMA Circular + UART IDLE Line Interrupt cho luồng nhận thực tế thay vì ngắt từng 1 byte.', 'Bắt buộc cài đặt HAL_UART_ErrorCallback() để xóa ORE/FE/NE và khởi động lại nhận.', 'Kiểm tra USART_BRR bằng máy tính UART Baud & đo Logic Analyzer khi bring-up.'],
      relatedCalc: 'uart-baud', relatedLessons: ['e2-l6', 'e2-l7']
    },
    'dbg-02-i2c-nack': {
      possibleCauses: ['Truyền địa chỉ 7-bit chưa dịch trái 1 bit (0x68 thay vì 0x68 << 1) trong STM32 HAL', 'Thiếu điện trở pull-up 2.2–4.7 kΩ hoặc chân GPIO cấu hình nhầm sang Push-Pull', 'Chân AD0 của cảm biến kéo ngược mức làm đổi địa chỉ (0x68 ↔ 0x69) hoặc cảm biến chưa có nguồn 3.3V'],
      prevention: ['Định nghĩa hằng số rõ ràng: #define MPU6050_ADDR_7BIT 0x68U và luôn truyền (MPU6050_ADDR_7BIT << 1).', 'Chạy hàm I2C Bus Scanner (0x08..0x77) lúc bring-up để kiểm chứng mọi địa chỉ trên bus.', 'Luôn đặt điện trở pull-up ngoài 2.2–4.7 kΩ thay vì phụ thuộc pull-up nội ~40 kΩ yếu của MCU.'],
      relatedCalc: 'rc-filter', relatedLessons: ['e2-l8', 'pcb-l7']
    },
    'dbg-03-spi-mode': {
      possibleCauses: ['Lệch CPOL/CPHA giữa Master và Slave Timing Diagram (Mode 0 vs Mode 1/3)', 'Tần số SCK vượt quá giới hạn tối đa của cảm biến hoặc suy hao trên dây jumper dài', 'Kéo chân CS lên HIGH quá sớm trước khi thanh ghi dịch TX hoàn tất (cờ BSY = 1)'],
      prevention: ['Đối chiếu cạnh lấy mẫu MISO trực tiếp trên biểu đồ thời gian (Timing Diagram) datasheet trước khi code.', 'Chờ cờ BSY = 0 sau khi gửi byte cuối trước khi nhả CS lên HIGH.', 'Đặt điện trở nối tiếp 22–33 Ω ở chân SCK/MOSI để giảm overshoot ringing trên PCB.'],
      relatedCalc: 'rc-filter', relatedLessons: ['e2-l9', 'pcb-l7']
    },
    'dbg-04-can-busoff': {
      possibleCauses: ['Thiếu điện trở đầu cuối 120 Ω ở hai đầu bus (đo tắt nguồn không ra ~60 Ω)', 'Lệch Bitrate hoặc Sample Point giữa hai MCU có APB1 clock khác nhau (ví dụ F103 36 MHz vs F407 42 MHz)', 'Nối ngược CANH–CANL, thiếu GND tham chiếu hoặc bật sai chế độ Normal vs Loopback'],
      prevention: ['Luôn đo điện trở CANH–CANL khi tắt nguồn đạt ~60 Ω trước khi cấp điện test CAN.', 'Dùng máy tính CAN Bit Timing để đảm bảo Sample Point tất cả node nằm trong 75%–87.5%.', 'Bật ABOM (Automatic Bus-Off Management) và theo dõi thanh ghi TEC/REC trong telemetry.'],
      relatedCalc: 'can-bit-timing', relatedLessons: ['e2-l10', 'pcb-l10']
    },
    'dbg-05-dma-silent': {
      possibleCauses: ['Quên bật DMA Memory Increment (MINC = 0) khiến mọi mẫu ghi đè vào phần tử [0]', 'Bật nhầm Peripheral Increment (PINC = 1) làm DMA đọc lệch khỏi thanh ghi ADC_DR', 'Sai kích thước truyền PSIZE/MSIZE (8-bit vs 16-bit) hoặc chưa bật chế độ Scan/DMA Continuous Request trên ADC'],
      prevention: ['Tạo bảng checklist cấu hình DMA: PINC=0, MINC=1, PSIZE=MSIZE=HalfWord cho ADC 12-bit.', 'Trên Cortex-M7 bật D-Cache, luôn đặt buffer DMA vào vùng non-cacheable MPU hoặc gọi SCB_InvalidateDCache_by_Addr().'],
      relatedCalc: 'adc-resolution', relatedLessons: ['e2-l5', 'e2-l15']
    },
    'dbg-06-timer-2x': {
      possibleCauses: ['Quên quy tắc nhân đôi clock Timer STM32 (f_TIM = 2 × PCLK khi APB prescaler ≠ 1)', 'Quên trừ 1 khi nạp PSC và ARR (ghi 1000 thay vì 999 gây sai số nhỏ)', 'Cấu hình nhầm Center-Aligned Mode làm tần số PWM giảm đi một nửa'],
      prevention: ['Luôn kiểm tra ô "APB1/APB2 Timer Clocks" trong Clock Tree RM0090 trước khi tính PSC/ARR.', 'Viết hàm helper tính PSC/ARR từ tần số đo thực HAL_RCC_GetPCLKxFreq() kèm kiểm tra bit PPREx.', 'Đo kiểm thực tế bằng máy hiện sóng hoặc Logic Analyzer ở bước bring-up đầu tiên.'],
      relatedCalc: 'stm32-timer', relatedLessons: ['e2-l2', 'e2-l4']
    },
    'dbg-07-isr-volatile': {
      possibleCauses: ['Biến cờ chia sẻ giữa ISR và main() thiếu từ khóa volatile nên compiler -O2 cache vào thanh ghi', 'Quên xóa cờ Pending Interrupt trong ISR làm CPU kẹt vĩnh viễn trong ngắt', 'Mức ưu tiên ngắt sai khiến ngắt bị che bởi một ISR khác đang chạy lâu'],
      prevention: ['Mọi biến chia sẻ giữa ISR và thread bắt buộc dùng volatile (hoặc tốt hơn: dùng RTOS Queue/TaskNotify/SemaphoreFromISR).', 'Luôn chạy kiểm thử toàn bộ firmware ở cả hai profile Debug (-O0) và Release (-O2/-Os).'],
      relatedCalc: 'stm32-timer', relatedLessons: ['e1-l10', 'e2-l7', 'e2-l13']
    },
    'dbg-08-buffer-overflow': {
      possibleCauses: ['Dùng hàm C không kiểm tra độ dài (strcpy, sprintf, strcat, gets)', 'Sai phép tính chỉ số mảng hoặc quên chừa 1 byte cho ký tự kết thúc chuỗi NUL (\\0)', 'Thiếu kiểm tra trường Length của gói tin nhận từ UART/BLE/CAN trước khi memcpy'],
      prevention: ['Cấm tuyệt đối strcpy/sprintf/gets trong tiêu chuẩn code (bật cảnh báo compiler & static analyzer).', 'Luôn truyền kích thước buffer tối đa vào mọi hàm parser (snprintf, memcpy có kiểm tra len < sizeof(buf)).', 'Bổ sung unit test biên (gửi chuỗi rỗng, đúng ngưỡng, và vượt 2× kích thước buffer).'],
      relatedCalc: 'uart-baud', relatedLessons: ['e1-l6', 'e2-l6', 'e4-l6']
    },
    'dbg-09-hardfault': {
      possibleCauses: ['Ép kiểu con trỏ địa chỉ lẻ sang uint32_t*/uint64_t* gây Unaligned Access Fault', 'Giải tham chiếu con trỏ NULL / con trỏ hàm rác hoặc chia cho 0 khi bật DIV_0_TRP', 'Tràn ngăn xếp Stack (MSP/PSP) ghi đè vùng ngoài SRAM gây BusFault leo thang lên HardFault'],
      prevention: ['Dùng memcpy(&val, &buf[offset], sizeof(val)) hoặc ghép byte tường minh thay vì ép kiểu con trỏ raw buffer.', 'Bật sẵn HardFault Handler in ra SCB->CFSR, HFSR, BFAR, MMFAR và Stacked PC/LR để truy vết đúng dòng lệnh trong 10 giây.', 'Kiểm tra NULL trước mọi lần giải tham chiếu con trỏ đầu vào.'],
      relatedCalc: 'ohms-law', relatedLessons: ['e1-l9', 'e2-l1', 'e5-l5']
    },
    'dbg-10-rtos-stack': {
      possibleCauses: ['Cấp phát mảng cục bộ lớn (char buf[256]) trên stack Task nhỏ (128 words = 512 bytes)', 'Gọi printf/snprintf hỗ trợ float (newlib chuẩn tiêu tốn 600–1200 bytes stack)', 'Đệ quy sâu hoặc chuỗi gọi hàm lồng nhau nhiều tầng trong Task'],
      prevention: ['Luôn bật configCHECK_FOR_STACK_OVERFLOW = 2 trong FreeRTOSConfig.h suốt quá trình phát triển.', 'Tránh cấp phát mảng lớn trên stack Task; dùng số nguyên cố định (fixed-point) hoặc nano-printf.', 'Định kỳ đọc uxTaskGetStackHighWaterMark() giữ dư tối thiểu ≥ 25% stack trên mọi Task.'],
      relatedCalc: 'stm32-timer', relatedLessons: ['e4-l2', 'e4-l5', 'e4-l7']
    },
    'dbg-11-race-condition': {
      possibleCauses: ['Đọc-ghi biến 64-bit hoặc struct nhiều trường giữa ISR và Task không có bảo vệ nguyên tử (Torn Read)', 'Lầm tưởng từ khóa volatile tạo được tính nguyên tử trên CPU 32-bit', 'Thao tác read-modify-write (x |= mask) trên biến dùng chung bị ngắt cắt ngang'],
      prevention: ['Dùng vùng găng siêu ngắn (critical section 3–4 lệnh) hoặc vòng lặp kiểm tra High1 == High2 khi đọc 64-bit trên MCU 32-bit.', 'Dùng thanh ghi BSRR (atomic) cho GPIO và dùng FreeRTOS Queue/Mutex cho tài nguyên chia sẻ.', 'Kiểm tra mọi biến toàn cục có dấu hiệu đọc/ghi từ nhiều ngữ cảnh khi code review.'],
      relatedCalc: 'stm32-timer', relatedLessons: ['e2-l13', 'e4-l3', 'e4-l8']
    },
    'dbg-12-watchdog-reset': {
      possibleCauses: ['Hàm gọi ngoại vi truyền HAL_MAX_DELAY gây treo vĩnh viễn khi cảm biến I2C/SPI bị nhiễu bus', 'Một Task ưu tiên cao chiếm 100% CPU khiến Task thấp hơn bị bỏ đói không kịp điểm danh watchdog', 'Nguồn sụt áp tức thời (motor stall) gây Brown-Out Reset nhầm với Watchdog nếu không đọc RCC->CSR'],
      prevention: ['Cấm tuyệt đối HAL_MAX_DELAY trong firmware sản phẩm; mọi giao tiếp ngoại vi phải có timeout hữu hạn (10–50 ms).', 'Cài đặt quy trình I2C Bus Clear (9 xung SCL + STOP) và đếm lỗi truyền thông để đưa hệ thống về Safe State.', 'Ghi log cờ RCC->CSR lúc khởi động để phân biệt rõ POR, BOR, IWDGRST và SFTRST.'],
      relatedCalc: 'voltage-drop', relatedLessons: ['e2-l8', 'e5-l3', 'e5-l6']
    }
  };

  CASES.forEach((c) => {
    const m = DEBUG_MASTERY[c.id];
    if (m) Object.assign(c, m);
  });

  window.LexiApp.EMBEDDED_DEBUGGING_CASES = {
    cases: CASES
  };
})();
