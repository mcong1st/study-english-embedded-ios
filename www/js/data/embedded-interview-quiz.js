window.LexiApp = window.LexiApp || {};

/* Mở rộng Kho Quiz (24 -> 60 câu thực chiến), Kho 48 Câu hỏi Phỏng vấn Kỹ sư Nhúng
 * (Fresher -> Junior -> Middle/Senior + Phỏng vấn Tiếng Anh Kỹ thuật)
 * và 8 Sổ tay Tài liệu Lý thuyết Tổng hợp (Engineering Reference Handbooks).
 */
(function () {
  const EXTRA_QUIZZES = [
    // === E1: Điện tử & C Nhúng (+6 -> tổng 11 câu E1) ===
    {
      id: 'q25', stage: 'E1',
      q: 'Cầu phân áp gồm R1 = 30kΩ (nối 12V) và R2 = 10kΩ (nối GND). Điện áp đầu ra Vout không tải là bao nhiêu?',
      opts: ['2.4V', '3.0V', '4.0V', '9.0V'],
      ans: 1,
      exp: 'Vout = Vin × R2 / (R1 + R2) = 12 × 10 / (30 + 10) = 3.0V — nằm trong ngưỡng an toàn < 3.3V cho chân ADC của STM32/ESP32.'
    },
    {
      id: 'q26', stage: 'E1',
      q: 'Tại sao KHÔNG ĐƯỢC dùng cầu phân áp điện trở để hạ áp từ 12V xuống 3.3V cấp nguồn nuôi chip vi điều khiển?',
      opts: [
        'Vì điện trở bị đảo cực tính khi cấp điện lâu',
        'Vì ngay khi MCU hút dòng, dòng tải làm sụt áp mạnh trên R1 khiến Vout tụt sâu không ổn định',
        'Vì điện trở chỉ dùng được cho dòng xoay chiều AC',
        'Vì cầu phân áp làm tăng tần số xung nhịp chip'
      ],
      ans: 1,
      exp: 'Cầu phân áp có trở kháng ra lớn (R1 // R2). Chỉ cần tải hút vài mA là điện áp đầu ra tụt ngay — nguồn nuôi IC bắt buộc dùng LDO hoặc Buck Converter.'
    },
    {
      id: 'q27', stage: 'E1',
      q: 'Trên hệ thống ARM 32-bit (căn lề 4 byte mặc định), `sizeof(struct { uint8_t a; uint32_t b; uint8_t c; })` bằng bao nhiêu byte?',
      opts: ['6 byte', '8 byte', '12 byte', '16 byte'],
      ans: 2,
      exp: 'CPU chèn 3 byte padding sau `a` để `b` nằm ở offset chia hết cho 4, và 3 byte padding cuối để kích thước struct chia hết cho 4 → tổng 12 byte! Sắp xếp lại thành `{ uint32_t b; uint8_t a; uint8_t c; }` chỉ còn 8 byte.'
    },
    {
      id: 'q28', stage: 'E1',
      q: 'Trong C nhúng, khai báo một bảng font chữ lớn cho màn hình OLED bằng từ khóa nào giúp KHÔNG chiếm dụng SRAM quý giá của vi điều khiển?',
      opts: ['volatile uint8_t font[1024]', 'const uint8_t font[1024]', 'extern uint8_t font[1024]', 'register uint8_t font[1024]'],
      ans: 1,
      exp: 'Biến `const` (hằng số) được Linker đặt vào phân vùng `.rodata` nằm trong bộ nhớ FLASH, không copy sang SRAM khi khởi động.'
    },
    {
      id: 'q29', stage: 'E1',
      q: 'Để xóa sạch 2 bit ở vị trí [11:10] rồi ghi giá trị nhị phân `01` vào thanh ghi 32-bit `reg` mà không làm sai các bit khác, cách viết chuẩn là:',
      opts: [
        'reg |= (1U << 10);',
        'reg = (1U << 10);',
        'reg = (reg & ~(0x3U << 10)) | (0x1U << 10);',
        'reg ^= (0x3U << 10);'
      ],
      ans: 2,
      exp: 'Luôn phải xóa sạch trường bit cũ bằng mặt nạ đảo `&( ~(0x3U << 10) )` trước khi OR giá trị mới `|(0x1U << 10)`.'
    },
    {
      id: 'q30', stage: 'E1',
      q: 'Khi đóng cắt tải cuộn dây Relay 12V bằng N-MOSFET nối từ chân STM32 3.3V, linh kiện nào bắt buộc mắc song song ngược chiều với cuộn dây Relay?',
      opts: ['Tụ hóa 100µF', 'Diode Flyback (1N4007 / SS14)', 'Điện trở 100kΩ', 'Thạch anh 8MHz'],
      ans: 1,
      exp: 'Khi MOSFET đột ngột ngắt dòng qua cuộn cảm Relay, sức điện động tự cảm `V = -L·di/dt` tạo xung áp ngược hàng trăm volt làm thủng MOSFET nếu không có Diode Flyback xả dòng vòng kín.'
    },

    // === E2: ARM Cortex-M, STM32 & Ngoại vi (+7 -> tổng 14 câu E2) ===
    {
      id: 'q31', stage: 'E2',
      q: 'Ngay khi cấp nguồn 3.3V cho ARM Cortex-M (STM32), 2 ô nhớ 32-bit đầu tiên mà lõi CPU đọc từ Flash (`0x08000000` và `0x08000004`) lần lượt là gì?',
      opts: [
        'Địa chỉ hàm `main()` và giá trị Clock HSE',
        'Giá trị đỉnh Stack ban đầu (MSP) và địa chỉ hàm `Reset_Handler`',
        'Mã định danh chip và cấu hình GPIOA',
        'Bảng biến `.bss` và vùng Heap'
      ],
      ans: 1,
      exp: 'Vector Table ARM Cortex-M luôn bắt đầu bằng Initial MSP tại offset `0x00` và Reset Vector (`Reset_Handler`) tại offset `0x04`.'
    },
    {
      id: 'q32', stage: 'E2',
      q: 'Vì sao khi đổi trạng thái 1 chân LED trong hệ thống có ngắt ISR hoặc FreeRTOS, nên ghi `GPIOx->BSRR` thay vì `GPIOx->ODR |= (1U << n)`?',
      opts: [
        'BSRR tiêu thụ ít điện áp hơn ODR',
        'Ghi BSRR là thao tác nguyên tử 1 lệnh ghi (Atomic), không bị Read-Modify-Write tranh chấp với ISR',
        'ODR không điều khiển được chân Output',
        'BSRR tự động bật Clock RCC cho Port'
      ],
      ans: 1,
      exp: '`ODR |= ...` thực chất gồm 3 bước Đọc → Sửa → Ghi; nếu ngắt ISR đổi chân khác trong cùng Port chen vào giữa sẽ bị ghi đè mất trạng thái. BSRR chỉ cần 1 lệnh ghi nguyên tử duy nhất.'
    },
    {
      id: 'q33', stage: 'E2',
      q: 'Timer chạy xung 72MHz. Ta đặt `PSC = 71` (chia 72 → 1MHz) và `ARR = 999`. Tần số xung PWM tạo ra là bao nhiêu?',
      opts: ['100 Hz', '500 Hz', '1.000 Hz (1 kHz)', '72 kHz'],
      ans: 2,
      exp: '`f_PWM = f_TIM / ((PSC + 1) × (ARR + 1)) = 72,000,000 / (72 × 1000) = 1000 Hz`.'
    },
    {
      id: 'q34', stage: 'E2',
      q: 'Khi cấu hình ngắt ngoài EXTI trên STM32, vì sao lệnh xóa cờ ngắt trong `EXTI0_IRQHandler` viết là `EXTI->PR = (1U << 0);` chứ không dùng `&= ~`?',
      opts: [
        'Vì `EXTI->PR` là thanh ghi write-1-to-clear (rc_w1): ghi bit 1 để xóa đúng cờ đó, ghi 0 không ảnh hưởng cờ khác',
        'Vì trình biên dịch C không hỗ trợ phép `&=` trên EXTI',
        'Vì ghi 1 sẽ tăng độ ưu tiên NVIC',
        'Vì EXTI->PR chỉ đọc được, không ghi được'
      ],
      ans: 0,
      exp: 'Nếu dùng `EXTI->PR &= ~(1U << 0)`, CPU sẽ đọc các cờ ngắt khác đang bằng 1 rồi ghi lại số 1 vào chúng → vô tình xóa mất cờ của các kênh EXTI khác!'
    },
    {
      id: 'q35', stage: 'E2',
      q: 'Khi kết nối nhiều kênh ADC (Scan Mode) trên STM32 để đọc đồng thời 4 cảm biến, kỹ thuật nào là BẮT BUỘC để không bị ghi đè dữ liệu?',
      opts: ['Tăng tốc độ UART lên 921600', 'Kết hợp DMA (chế độ Circular hoặc Normal) tự chuyển từng kết quả từ `ADC->DR` sang mảng RAM', 'Tắt thạch anh ngoài HSE', 'Đổi chân sang Open-Drain'],
      ans: 1,
      exp: 'Bộ ADC trên STM32 chỉ có 1 thanh ghi dữ liệu chung `ADC->DR` cho tất cả các kênh thường (Regular) — DMA tự động chép từng giá trị ra mảng RAM ngay khi mỗi kênh chuyển đổi xong.'
    },
    {
      id: 'q36', stage: 'E2',
      q: 'Trước khi kéo chân CS (Chip Select) lên mức 1 để kết thúc giao dịch truyền SPI trên STM32, cờ nào phải chờ về 0 để không cắt cụt bit cuối?',
      opts: ['Chỉ cần cờ TXE = 1', 'Cờ BSY (Busy) = 0', 'Cờ OVR = 1', 'Cờ HSI = 1'],
      ans: 1,
      exp: '`TXE = 1` chỉ báo bộ đệm truyền trống chứ thanh ghi dịch (Shift Register) vẫn đang đẩy nốt các bit cuối ra dây MOSI. Phải chờ `BSY == 0` rồi mới nhả CS!'
    },
    {
      id: 'q37', stage: 'E2',
      q: 'Khi dùng chuẩn mạng CAN 2.0 đo bằng đồng hồ vạn năng giữa 2 dây `CAN_H` và `CAN_L` lúc tắt nguồn, điện trở đo được trên bus đấu chuẩn 2 đầu mút phải là:',
      opts: ['0Ω (ngắn mạch)', '60Ω (hai điện trở 120Ω song song)', '240Ω (hai điện trở 120Ω nối tiếp)', 'Vô cực (hở mạch)'],
      ans: 1,
      exp: 'Bus CAN chuẩn gắn đúng 2 điện trở kết thúc 120Ω ở hai đầu mút xa nhất mắc song song với nhau → `120 // 120 = 60Ω`.'
    },

    // === E3: Phần cứng & Thiết kế PCB (+6 -> tổng 10 câu E3) ===
    {
      id: 'q38', stage: 'E3',
      q: 'Khi thiết kế cổng cấp nguồn USB Type-C nhận 5V từ củ sạc PD / Laptop đời mới (cáp C-to-C), bắt buộc phải làm gì với 2 chân `CC1` và `CC2`?',
      opts: [
        'Bỏ trống không nối đâu cả',
        'Nối tắt CC1 và CC2 lên thẳng 5V VBUS',
        'Nối MỖI chân CC1 và CC2 qua MỘT điện trở 5.1kΩ ĐỘC LẬP xuống GND',
        'Nối CC1 và CC2 vào chân TX/RX của STM32'
      ],
      ans: 2,
      exp: 'Nguồn USB-C PD chỉ xuất 5V khi phát hiện điện trở pull-down Rd = 5.1kΩ độc lập trên chân CC. Nối chung 2 chân vào 1 trở sẽ làm hỏng nhận diện với cáp có chip e-Marker.'
    },
    {
      id: 'q39', stage: 'E3',
      q: 'Trong mạch nguồn xung Buck Converter (vd 12V → 3.3V), vòng dây nào sinh nhiễu điện từ EMI mạnh nhất và cần Layout diện tích nhỏ nhất có thể?',
      opts: [
        'Đường LED báo nguồn qua trở 1kΩ',
        'Vòng dòng chuyển mạch tần số cao (Hot Loop: Tụ đầu vào Cin → IC Buck/MOSFET → Diode/GND)',
        'Đường nút nhấn Reset NRST',
        'Đường dây SWD nạp code'
      ],
      ans: 1,
      exp: 'Dòng xung ngắt quãng với độ dốc `di/dt` cực lớn chạy trong vòng `Cin → SW → GND` — thu gọn tối đa vòng này và đặt `Cin` sát chân IC là quy tắc số 1 của nguồn xung.'
    },
    {
      id: 'q40', stage: 'E3',
      q: 'Cấu trúc xếp lớp (Stackup) chuẩn vàng chống nhiễu cho mạch PCB 4 lớp tốc độ trung/cao là:',
      opts: [
        'L1: Power | L2: Signal | L3: Signal | L4: Power',
        'L1: Signal + Linh kiện | L2: Solid GND Plane | L3: Power Plane (+GND) | L4: Signal + GND',
        'L1: GND | L2: Power | L3: Power | L4: GND (không có lớp tín hiệu)',
        'Cả 4 lớp đều đi dây tín hiệu ngẫu nhiên'
      ],
      ans: 1,
      exp: 'Đặt lớp L2 làm mặt phẳng GND liền mạch ngay sát lớp Top (khoảng cách Prepreg chỉ 0.1–0.2mm) cung cấp đường dòng hồi tiếp cực ngắn, giảm mạnh EMI và giữ chuẩn trở kháng vi sai.'
    },
    {
      id: 'q41', stage: 'E3',
      q: 'Quy trình Bring-up bo mạch tự thiết kế mới hàn xong bước ĐẦU TIÊN (trước khi cắm nguồn) là gì?',
      opts: [
        'Nạp luôn firmware FreeRTOS đầy đủ',
        'Soi kính lúp kiểm tra cầu thiếc và dùng đồng hồ vạn năng đo thông mạch/điện trở giữa các đường nguồn (5V/3.3V) với GND',
        'Cắm thẳng bộ nguồn 12V dòng 10A không giới hạn dòng',
        'Sấy mạch ở 300°C thêm 5 phút'
      ],
      ans: 1,
      exp: 'Kiểm tra nguội (Cold test) giúp phát hiện ngay mối hàn chạm chập VCC–GND trước khi cấp điện, cứu toàn bộ linh kiện trên bo mạch!'
    },
    {
      id: 'q42', stage: 'E3',
      q: 'Trong mạch chống ngược cực đầu vào dùng P-MOSFET (thay vì Diode thường), ưu điểm lớn nhất là gì?',
      opts: [
        'Không cần biết cực tính nguồn',
        'Tổn hao sụt áp cực thấp (`I × Rds(on)` chỉ vài chục mV) nên mát hơn nhiều so với sụt áp 0.7V của Diode',
        'Tự động hạ áp từ 24V xuống 3.3V',
        'Rẻ hơn điện trở 0603'
      ],
      ans: 1,
      exp: 'Với dòng 3A, Diode thường đốt `0.7V × 3A = 2.1W` rất nóng, còn P-MOSFET có `Rds(on) = 30mΩ` chỉ đốt `3² × 0.03 = 0.27W` và gần như không làm sụt áp nguồn.'
    },
    {
      id: 'q43', stage: 'E3',
      q: 'Khi đặt hàn tự động PCBA (như JLCPCB), mục kiểm tra quan trọng nhất trên bản xem trước 3D trước khi thanh toán là:',
      opts: [
        'Màu sắc logo trên hộp giao hàng',
        'Kiểm tra góc xoay (Rotation) và vị trí dấu chấm chân 1 của mọi IC, cực tính Diode, tụ hóa và LED',
        'Kiểm tra xem có thể xóa hết chữ Silkscreen không',
        'Chỉ cần kiểm tra file PDF Schematic'
      ],
      ans: 1,
      exp: 'Hệ quy chiếu góc xoay gốc của KiCad/Altium thường lệch 90°/180°/270° so với băng linh kiện của máy gắp nhà máy — luôn soát kỹ file Pick & Place (CPL) trên 3D Preview!'
    },

    // === E4: Kiến trúc Firmware & FreeRTOS (+6 -> tổng 9 câu E4) ===
    {
      id: 'q44', stage: 'E4',
      q: 'Trong FreeRTOS, tại sao PHẢI dùng `Mutex` thay vì `Binary Semaphore` để bảo vệ bus I2C/SPI dùng chung giữa các Task có mức ưu tiên khác nhau?',
      opts: [
        'Vì Mutex gọi được bên trong hàm ngắt ISR',
        'Vì Mutex có cơ chế Kế thừa ưu tiên (Priority Inheritance) chống lỗi Đảo ngược ưu tiên (Priority Inversion)',
        'Vì Binary Semaphore không chạy được trên ARM Cortex-M',
        'Vì Mutex tự động tăng tốc độ bus I2C'
      ],
      ans: 1,
      exp: 'Mutex tạm thời nâng ưu tiên của Task thấp đang giữ khóa lên bằng Task cao đang chờ, ngăn Task trung bình chen ngang làm treo Task cao. Lưu ý: Mutex CẤM gọi trong ISR!'
    },
    {
      id: 'q45', stage: 'E4',
      q: 'Khi muốn đánh thức ĐÚNG 1 Task từ bên trong hàm ngắt UART/DMA ISR trong FreeRTOS, cơ chế nào nhanh nhất và tốn 0 byte RAM tạo đối tượng riêng?',
      opts: ['Mutex (`xSemaphoreGive`)', 'Direct-to-Task Notification (`vTaskNotifyGiveFromISR`)', 'vTaskDelay(1)', 'malloc()'],
      ans: 1,
      exp: 'Task Notification tích hợp sẵn trong TCB của từng Task, nhanh hơn Binary Semaphore tới ~45% và không tốn RAM cấp phát thêm.'
    },
    {
      id: 'q46', stage: 'E4',
      q: 'Bộ quản lý Heap nào của FreeRTOS được khuyên dùng làm mặc định cho 95% dự án STM32 vì hỗ trợ cả cấp phát/giải phóng VÀ tự gộp các khối trống kề nhau chống phân mảnh?',
      opts: ['heap_1.c', 'heap_2.c', 'heap_4.c', 'malloc chuẩn không khóa luồng'],
      ans: 2,
      exp: '`heap_4.c` vừa an toàn đa luồng vừa có thuật toán gộp vùng nhớ trống kề nhau (coalescing), tránh lỗi hết Heap giả do phân mảnh.'
    },
    {
      id: 'q47', stage: 'E4',
      q: 'Trên STM32 (ARM 32-bit), khi gọi `xTaskCreate(fn, "T1", 256, NULL, 2, NULL)`, dung lượng Stack thực tế cấp cho Task này là bao nhiêu BYTES?',
      opts: ['256 bytes', '512 bytes', '1024 bytes (256 × 4 bytes)', '4096 bytes'],
      ans: 2,
      exp: 'Trong FreeRTOS chuẩn trên ARM 32-bit, tham số `usStackDepth` tính theo đơn vị **Words** (`StackType_t = 4 bytes`) nên `256` tương đương `1024 bytes`! (Riêng ESP-IDF tính trực tiếp bằng bytes).'
    },
    {
      id: 'q48', stage: 'E4',
      q: 'Để một Task đo cảm biến hoặc vòng điều khiển PID chạy đều đặn đúng chu kỳ 10ms không bị trôi thời gian theo thời gian tính toán, hàm nào chuẩn hơn?',
      opts: ['HAL_Delay(10)', 'vTaskDelay(pdMS_TO_TICKS(10))', 'vTaskDelayUntil(&lastWake, pdMS_TO_TICKS(10))', 'for (int i=0; i<10000; i++);'],
      ans: 2,
      exp: '`vTaskDelayUntil()` tính mốc thức dậy tuyệt đối dựa trên `lastWake`, bù trừ thời gian thực thi thân vòng lặp nên không bị trôi chu kỳ.'
    },
    {
      id: 'q49', stage: 'E4',
      q: 'Công cụ dòng lệnh nào trong bộ ARM-GCC giúp tìm ra ngay các hàm/biến toàn cục đang ngốn nhiều Flash/RAM nhất trong file `firmware.elf`?',
      opts: ['arm-none-eabi-nm --size-sort -r firmware.elf', 'ping firmware.elf', 'git clone firmware.elf', 'chmod +x firmware.elf'],
      ans: 0,
      exp: '`nm --size-sort -r` kết hợp `arm-none-eabi-size` và file `.map` giúp kỹ sư kiểm soát từng byte Flash và SRAM.'
    },

    // === E5: ESP-IDF, Bootloader, Low-Power & HardFault (+6 -> tổng 8 câu E5) ===
    {
      id: 'q50', stage: 'E5',
      q: 'Trước khi nhảy từ Custom Bootloader (`0x08000000`) sang vùng Application (`0x08004000`) trên STM32, thanh ghi nào BẮT BUỘC cập nhật để các ngắt trong App hoạt động đúng?',
      opts: ['GPIOA->MODER', 'SCB->VTOR = 0x08004000UL', 'ADC1->CR2', 'USART1->BRR'],
      ans: 1,
      exp: 'Thanh ghi `SCB->VTOR` (Vector Table Offset Register) chỉ cho lõi ARM Cortex-M tra bảng ngắt mới của Application thay vì nhảy nhầm về bảng ngắt của Bootloader.'
    },
    {
      id: 'q51', stage: 'E5',
      q: 'Tại sao tuyệt đối KHÔNG ĐƯỢC đặt lệnh nạp lại Watchdog (`IWDG_Refresh`) bên trong hàm ngắt định kỳ `SysTick_Handler`?',
      opts: [
        'Vì IWDG không cho phép ghi từ ngắt',
        'Vì ngay cả khi vòng `main()` hoặc các Task ứng dụng bị treo Deadlock, ngắt SysTick vẫn bắn và "cho chó ăn" khiến Watchdog vô dụng!',
        'Vì làm tăng điện áp pin',
        'Vì làm mất dữ liệu Flash'
      ],
      ans: 1,
      exp: 'Watchdog phải được nạp lại từ vòng lặp ứng dụng chính (hoặc Task giám sát kiểm tra cờ sống của tất cả các Task khác qua Event Group).'
    },
    {
      id: 'q52', stage: 'E5',
      q: 'Khi thiết bị dùng pin STM32 cần ngủ tiêu thụ vài chục µA nhưng VẪN GIỮ NGUYÊN toàn bộ dữ liệu biến trong RAM để dậy chạy tiếp ngay lập tức, nên chọn chế độ nào?',
      opts: ['Run Mode', 'Sleep Mode', 'Stop Mode', 'Standby Mode'],
      ans: 2,
      exp: 'Stop Mode tắt toàn bộ PLL/HSI/HSE đưa dòng xuống ~10–40µA nhưng vẫn giữ nguyên nội dung SRAM và trạng thái thanh ghi; Standby tắt sâu hơn nhưng làm mất SRAM (thức dậy như Reset mới).'
    },
    {
      id: 'q53', stage: 'E5',
      q: 'Trong ứng dụng Bluetooth Low Energy (BLE GATT), điểm khác biệt chính giữa `Notify` và `Indicate` là gì?',
      opts: [
        'Notify nhanh hơn và KHÔNG yêu cầu gói xác nhận ACK ở tầng ứng dụng; Indicate có xác nhận ACK đảm bảo nhận đủ',
        'Notify chỉ dùng cho Android, Indicate chỉ dùng cho iPhone',
        'Indicate không truyền được số nguyên',
        'Cả hai giống hệt nhau'
      ],
      ans: 0,
      exp: 'Notify tối ưu cho dữ liệu liên tục tiết kiệm pin (nhịp tim, cảm biến); Indicate dùng cho dữ liệu quan trọng không được mất (cảnh báo y tế, kết quả đo đơn lẻ).'
    },
    {
      id: 'q54', stage: 'E5',
      q: 'Khi ARM Cortex-M xảy ra HardFault bên trong một Task FreeRTOS, làm sao biết khung 8 thanh ghi lỗi (`R0..PC, xPSR`) đang nằm trên `MSP` hay `PSP`?',
      opts: [
        'Đo điện áp chân NRST',
        'Kiểm tra bit 2 của thanh ghi `LR` (`EXC_RETURN`: `TST LR, #4`) ngay đầu `HardFault_Handler`',
        'Xem giá trị thanh ghi `GPIOA->IDR`',
        'Luôn luôn nằm trên `MSP`'
      ],
      ans: 1,
      exp: 'Bit 2 của `EXC_RETURN` bằng 0 nghĩa là lỗi xuất phát từ `MSP` (ngắt/main); bằng 1 nghĩa là xuất phát từ `PSP` (Task FreeRTOS) — sau đó lấy `sp[6]` là chính xác địa chỉ `PC` gây crash!'
    },
    {
      id: 'q55', stage: 'E5',
      q: 'Khi đã trích được địa chỉ thanh ghi `PC = 0x08001A34` lúc xảy ra HardFault, lệnh nào tra ra đúng tên hàm và số dòng code `.c` gây lỗi?',
      opts: [
        'arm-none-eabi-addr2line -e firmware.elf -f -C 0x08001A34',
        'rm -rf firmware.elf',
        'ls -la 0x08001A34',
        'gcc --version'
      ],
      ans: 0,
      exp: '`addr2line` kết hợp với file `.elf` có thông tin debug (`-g`) chỉ ra chính xác tên file và dòng code C xảy ra lỗi.'
    },

    // === B2: Embedded Linux & Automotive (+5 -> tổng 8 câu B2) ===
    {
      id: 'q56', stage: 'B2',
      q: 'Trong Linux Kernel Character Device Driver, vì sao KHÔNG được dùng `memcpy()` trực tiếp với con trỏ buffer truyền từ ứng dụng User Space?',
      opts: [
        'Vì `memcpy` quá chậm',
        'Vì con trỏ User Space nằm ở không gian địa chỉ ảo tách biệt, có thể NULL/không hợp lệ hoặc bị swap — dùng `memcpy` gây Kernel Panic; bắt buộc dùng `copy_from_user()` / `copy_to_user()`',
        'Vì Linux Kernel không có hàm `memcpy`',
        'Vì chỉ dùng được trên chip x86'
      ],
      ans: 1,
      exp: '`copy_from_user()` và `copy_to_user()` kiểm tra quyền truy cập vùng nhớ và xử lý Page Fault an toàn giữa User Space và Kernel Space.'
    },
    {
      id: 'q57', stage: 'B2',
      q: 'Trong Linux Device Tree (`.dts`), thuộc tính nào đóng vai trò "chìa khóa ghép đôi" để Linux Kernel tìm đúng Driver và gọi hàm `probe()`?',
      opts: ['label', 'compatible = "vendor,model"', 'comment', 'baudrate'],
      ans: 1,
      exp: 'Kernel so khớp chuỗi `compatible` trong `.dtb` với bảng `of_device_id` của Driver; đồng thời nhớ kiểm tra `status = "okay";`!'
    },
    {
      id: 'q58', stage: 'B2',
      q: 'Khi một chương trình C trên board Embedded Linux báo lỗi chung chung `"Init failed"` mà không có mã nguồn, lệnh nào soi ra ngay System Call (`openat`/`ioctl`) bị lỗi trong 10 giây?',
      opts: ['strace ./my_app', 'mkdir ./my_app', 'chmod 777 /', 'cat /proc/cpuinfo'],
      ans: 0,
      exp: '`strace` in ra mọi System Call cùng mã lỗi chính xác (`ENOENT`, `EACCES`, `EBUSY`...) mà tiến trình gọi xuống nhân Linux.'
    },
    {
      id: 'q59', stage: 'B2',
      q: 'Trong giao thức chẩn đoán Ô tô UDS (ISO 14229), khi máy chẩn đoán gửi yêu cầu Service `0x22` (ReadDataByIdentifier), byte đầu tiên của gói phản hồi THÀNH CÔNG luôn là:',
      opts: ['0x22', '0x40', '0x62 (0x22 + 0x40)', '0x7F'],
      ans: 2,
      exp: 'Chuẩn UDS quy ước: Positive Response = `SID + 0x40` (`0x22 + 0x40 = 0x62`), còn Negative Response luôn bắt đầu bằng `0x7F`.'
    },
    {
      id: 'q60', stage: 'B2',
      q: 'Trong kiến trúc AUTOSAR Classic trên ECU Ô tô, tầng nào là tầng DUY NHẤT truy cập trực tiếp vào thanh ghi phần cứng của vi điều khiển?',
      opts: ['SWC (Application Layer)', 'RTE (Runtime Environment)', 'MCAL (Microcontroller Abstraction Layer)', 'UDS Tester'],
      ans: 2,
      exp: 'MCAL nằm dưới cùng của BSW chịu trách nhiệm trực tiếp với thanh ghi chip (Can, Dio, Adc, Pwm, Spi), giúp tầng SWC phía trên độc lập phần cứng 100%.'
    }
  ];

  // Bổ sung 36 câu Quiz mới vào EMBEDDED_DATA.quizBank (24 -> 60 câu!)
  if (window.LexiApp.EMBEDDED_DATA && Array.isArray(window.LexiApp.EMBEDDED_DATA.quizBank)) {
    const existing = new Set(window.LexiApp.EMBEDDED_DATA.quizBank.map((q) => q.id));
    EXTRA_QUIZZES.forEach((q) => {
      if (!existing.has(q.id)) window.LexiApp.EMBEDDED_DATA.quizBank.push(q);
    });
  }

  // === KHO 48 CÂU HỎI PHỎNG VẤN KỸ SƯ NHÚNG THỰC CHIẾN ===
  const INTERVIEW_QUESTIONS = [
    // --- Nhóm 1: C Nhúng & Bộ nhớ (9 câu) ---
    {
      id: 'iv-01', cat: 'C Nhúng & Bộ nhớ', level: 'Fresher', stage: 'E1',
      q: 'Từ khóa `volatile` trong C Nhúng dùng để làm gì? Kể 3 trường hợp BẮT BUỘC phải dùng `volatile`.',
      answer: '`volatile` báo cho trình biên dịch (GCC ở `-O2`/`-Os`) biết giá trị biến có thể bị thay đổi bất ngờ từ bên ngoài luồng lệnh hiện tại, nên CẤM tối ưu hóa giữ giá trị trong thanh ghi CPU — mỗi lần đọc/ghi phải truy cập thẳng vào địa chỉ nhớ thật. 3 trường hợp bắt buộc: (1) Thanh ghi ngoại vi Memory-Mapped I/O (`GPIOA->IDR`, `USART->SR`), (2) Biến toàn cục chia sẻ giữa `main()` và hàm ngắt ISR, (3) Biến cờ chia sẻ giữa các luồng/Task khi không qua cơ chế khóa.',
      followUp: 'Hỏi vặn: "Biến có thể vừa là `const` vừa là `volatile` không?" → CÓ! Ví dụ thanh ghi trạng thái chỉ đọc `const volatile uint32_t *USART_SR`: code C của ta không được ghi vào (`const`), nhưng phần cứng vẫn tự thay đổi giá trị của nó bất kỳ lúc nào (`volatile`)!'
    },
    {
      id: 'iv-02', cat: 'C Nhúng & Bộ nhớ', level: 'Fresher', stage: 'E1',
      q: 'Phân biệt 3 công dụng của từ khóa `static` trong C.',
      answer: '(1) `static` đặt trước biến cục bộ bên trong hàm: biến nằm cố định trong RAM (`.data`/`.bss`), khởi tạo 1 lần duy nhất và giữ nguyên giá trị giữa các lần gọi hàm. (2) `static` đặt trước biến toàn cục ngoài hàm: giới hạn phạm vi chỉ nhìn thấy trong đúng file `.c` đó (Internal Linkage — đóng gói dữ liệu module). (3) `static` đặt trước hàm: hàm riêng tư nội bộ file `.c`, không bị lộ ra Linker tránh đụng tên giữa các file.',
      followUp: 'Hỏi vặn: "Biến `static int x;` không gán giá trị ban đầu thì có giá trị rác hay bằng 0?" → Luôn bằng 0, vì nằm ở phân vùng `.bss` được `startup.s` xóa sạch về 0 trước khi vào `main()`!'
    },
    {
      id: 'iv-03', cat: 'C Nhúng & Bộ nhớ', level: 'Fresher', stage: 'E1',
      q: 'Trình bày bản đồ bộ nhớ của một chương trình C trên vi điều khiển: `.text`, `.rodata`, `.data`, `.bss`, `Heap`, `Stack` nằm ở Flash hay RAM?',
      answer: 'Trong **FLASH (ROM)**: `.text` (mã máy lệnh), `.rodata` (hằng số `const`, chuỗi literal) và bản sao khởi tạo gốc của `.data`. Trong **SRAM (RAM)**: `.data` (biến toàn cục/static có giá trị khác 0, được `startup.s` chép từ Flash sang khi boot), `.bss` (biến toàn cục/static = 0), `Heap` (cấp phát động `malloc` mọc từ dưới lên) và `Stack` (biến cục bộ, địa chỉ quay về hàm, lưu ngữ cảnh ngắt mọc từ trên xuống).',
      followUp: 'Hỏi vặn: "Tại sao trong Firmware nhúng người ta cực kỳ hạn chế dùng `malloc()` / `free()`?" → Vì SRAM rất nhỏ (20KB–128KB), cấp phát/giải phóng liên tục gây phân mảnh bộ nhớ (Heap Fragmentation), thời gian thực thi không xác định (non-deterministic) và dễ rò rỉ bộ nhớ làm thiết bị chết sau vài ngày chạy liên tục.'
    },
    {
      id: 'iv-04', cat: 'C Nhúng & Bộ nhớ', level: 'Fresher', stage: 'E1',
      q: 'Giải thích Struct Padding / Alignment và Endianness (Little-Endian vs Big-Endian). Chúng gây lỗi gì khi truyền gói tin qua UART/CAN?',
      answer: 'CPU ARM 32-bit thích đọc biến 4-byte ở địa chỉ chia hết cho 4 nên trình biên dịch tự chèn byte đệm (Padding) vào giữa các trường của struct. Ngoài ra ARM dùng Little-Endian (byte thấp ở địa chỉ thấp), trong khi nhiều giao thức mạng/Modbus dùng Big-Endian. Nếu ép kiểu trực tiếp `struct` ra mảng byte gửi sang thiết bị khác sẽ bị lệch vị trí trường và lộn ngược thứ tự byte! Cách chuẩn là đóng gói/giải mã (Serialize) tường minh từng byte bằng phép dịch bit `<<` / `>>`.',
      followUp: 'Hỏi vặn: "Nếu dùng `__attribute__((packed))` để bỏ padding thì có rủi ro gì?" → Trên Cortex-M0/M0+ (không hỗ trợ unaligned access), truy cập con trỏ 32-bit vào địa chỉ lẻ bên trong struct packed sẽ gây **HardFault** ngay lập tức!'
    },
    {
      id: 'iv-05', cat: 'C Nhúng & Bộ nhớ', level: 'Fresher', stage: 'E1',
      q: 'Viết nhanh bằng tay (không dùng thư viện): Set bit n, Clear bit n, Toggle bit n, Check bit n và ghi giá trị `val` vào trường 3-bit ở vị trí `[7:5]` của thanh ghi `reg`.',
      answer: 'Set: `reg |= (1U << n);` | Clear: `reg &= ~(1U << n);` | Toggle: `reg ^= (1U << n);` | Check: `if ((reg >> n) & 1U)` | Ghi trường 3-bit `[7:5]`: `reg = (reg & ~(0x7U << 5)) | (((uint32_t)val & 0x7U) << 5);`. Nhớ hậu tố `U` để tránh Undefined Behavior khi dịch bit trên số có dấu!',
      followUp: 'Hỏi vặn: "Tại sao `1 << 31` trong C chuẩn lại là Undefined Behavior?" → Vì `1` mặc định là `int` có dấu 32-bit; dịch bit 1 vào bit dấu (bit 31) là UB trong chuẩn C — phải luôn viết `1U << 31`!'
    },
    {
      id: 'iv-06', cat: 'C Nhúng & Bộ nhớ', level: 'Junior', stage: 'E1',
      q: 'Phân biệt `const int *p`, `int * const p`, và `const int * const p`.',
      answer: 'Đọc từ phải sang trái quanh dấu `*`: (1) `const int *p`: con trỏ trỏ tới dữ liệu hằng — đổi được địa chỉ `p` trỏ tới, KHÔNG sửa được giá trị `*p`. (2) `int * const p`: con trỏ hằng — KHÔNG đổi được địa chỉ `p`, nhưng sửa được giá trị `*p` (giống địa chỉ thanh ghi cố định!). (3) `const int * const p`: khóa cả hai, không đổi được địa chỉ lẫn giá trị.',
      followUp: 'Hỏi vặn: "Tại sao tham số hàm truyền buffer gửi đi nên viết là `void uart_send(const uint8_t *buf, size_t len)`?" → Đảm bảo an toàn (compiler báo lỗi nếu trong hàm lỡ sửa nội dung `buf`) và cho phép truyền được cả mảng `const` nằm trong Flash!'
    },
    {
      id: 'iv-07', cat: 'C Nhúng & Bộ nhớ', level: 'Junior', stage: 'E1',
      q: 'Con trỏ hàm (Function Pointer) được dùng trong những tình huống nào của Firmware Nhúng?',
      answer: '3 ứng dụng kinh điển: (1) **Callback** cho Driver (nút nhấn, nhận xong UART, hết giờ Timer) giúp tầng Driver không cần `#include` tầng App; (2) **Dependency Injection** (truyền hàm `i2c_read`/`i2c_write` vào driver cảm biến để chạy được trên mọi dòng MCU và Unit Test trên PC); (3) **Bảng nhảy Máy Trạng Thái (FSM Table)** hoặc **Bootloader nhảy sang App** (`((void(*)(void))app_reset)()`). Luôn kiểm tra `if (cb != NULL)` trước khi gọi!',
      followUp: 'Hỏi vặn: "Chuyện gì xảy ra trên ARM Cortex-M nếu gọi nhầm một con trỏ hàm đang bằng `NULL` (0x00000000)?" → CPU nhảy về địa chỉ 0 (chứa giá trị MSP chứ không phải lệnh Thumb có bit 0 = 1) → lập tức kích hoạt **UsageFault (INVSTATE) → HardFault**!'
    },
    {
      id: 'iv-08', cat: 'C Nhúng & Bộ nhớ', level: 'Junior', stage: 'E1',
      q: 'Lỗi tràn biến đếm thời gian `millis()` 32-bit sau ~49.7 ngày xử lý thế nào để không bao giờ bị lỗi so sánh thời gian?',
      answer: 'TUYỆT ĐỐI không viết `if (now >= target_time)`. Luôn viết bằng phép trừ số nguyên không dấu: `if ((uint32_t)(now - start_time) >= interval_ms)`. Nhờ tính chất số học modulo 2³² của `uint32_t`, ngay cả khi `now` vừa quay vòng từ `0xFFFFFFFF` về `0x00000005` thì `0x00000005U - 0xFFFFFFFCU` vẫn cho ra đúng khoảng thời gian là `9`!',
      followUp: 'Hỏi vặn: "Phép trừ này có còn đúng nếu `interval_ms` lớn hơn 25 ngày không?" → Với `uint32_t`, nó đúng với mọi khoảng `interval_ms < 2³²` (~49.7 ngày) miễn là bạn gọi kiểm tra trước khi `now` quay hết 1 vòng đầy đủ!'
    },
    {
      id: 'iv-09', cat: 'C Nhúng & Bộ nhớ', level: 'Junior', stage: 'E1',
      q: 'Phân biệt `#define` Macro và `static inline` function. Khi nào Macro gây lỗi ẩn nguy hiểm?',
      answer: '`#define` chỉ thay thế văn bản ở bước tiền xử lý (không kiểm tra kiểu dữ liệu), dễ gây lỗi ưu tiên toán tử nếu thiếu ngoặc hoặc đánh giá biểu thức 2 lần (vd `SQUARE(x++)` tăng `x` hai lần!). `static inline` vừa có tốc độ không tốn chi phí gọi hàm như macro, vừa có kiểm tra kiểu chặt chẽ của trình biên dịch và chỉ tính tham số đúng 1 lần — ưu tiên dùng `static inline` cho mọi hàm helper ngắn trong C99.',
      followUp: 'Hỏi vặn: "Nếu bắt buộc viết Macro nhiều dòng lệnh thì phải bọc trong khối nào?" → Bọc trong `do { ... } while (0)` để macro hoạt động an toàn như một câu lệnh đơn trong mọi nhánh `if (...) MACRO(); else ...`!'
    },

    // --- Nhóm 2: ARM Cortex-M, STM32 & Ngoại vi (10 câu) ---
    {
      id: 'iv-10', cat: 'ARM Cortex-M & Ngoại vi', level: 'Fresher', stage: 'E2',
      q: 'Mô tả chi tiết những gì xảy ra từ khoảnh khắc cấp điện 3.3V cho STM32 đến khi câu lệnh đầu tiên trong `main()` chạy.',
      answer: '(1) Phần cứng đọc `0x08000000` nạp đỉnh Stack `MSP`, đọc `0x08000004` lấy địa chỉ `Reset_Handler`. (2) `Reset_Handler` trong `startup_*.s` thực thi: chép vùng `.data` từ Flash sang SRAM, điền số `0` vào toàn bộ vùng `.bss`. (3) Gọi `SystemInit()` cấu hình FPU, Clock mặc định và `SCB->VTOR`. (4) Gọi `__libc_init_array` (nếu dùng C++) rồi mới nhảy vào hàm `main()`.',
      followUp: 'Hỏi vặn: "Tại sao file `startup.s` phải viết bằng Assembly hoặc C cực tối giản?" → Vì ở bước đầu tiên đó, các biến toàn cục `.data`/`.bss` trong RAM chưa hề được khởi tạo nên chương trình C thông thường chưa thể giả định biến toàn cục đã có giá trị đúng!'
    },
    {
      id: 'iv-11', cat: 'ARM Cortex-M & Ngoại vi', level: 'Fresher', stage: 'E2',
      q: 'So sánh chân GPIO chế độ Push-Pull và Open-Drain. Khi nào bắt buộc dùng Open-Drain?',
      answer: 'Push-Pull dùng cả 2 transistor P-MOS (kéo lên 3.3V) và N-MOS (kéo xuống 0V) nên xuất 0/1 mạnh, sườn vuông sắc nét (dùng cho LED, SPI, UART TX, lái MOSFET). Open-Drain ngắt hẳn P-MOS, chỉ có N-MOS kéo xuống 0V còn mức 1 phải nhờ điện trở kéo lên (Pull-up) bên ngoài. Bắt buộc dùng Open-Drain cho **Bus I2C** (cho phép nhiều thiết bị nối chung dây mà không bị chập nguồn khi 1 chip xuất 1, chip kia xuất 0) hoặc khi cần giao tiếp dịch mức áp với thiết bị 5V (chân FT).',
      followUp: 'Hỏi vặn: "Nếu lỡ cấu hình chân SDA/SCL của I2C thành Push-Pull thì điều gì xảy ra?" → Khi Master nhả dây mức 1 (P-MOS đóng lên 3.3V) cùng lúc Slave kéo xuống 0V để phát ACK (N-MOS đóng xuống GND) → xảy ra ngắn mạch 3.3V–GND qua 2 chân chip, làm lỗi truyền hoặc hỏng cổng GPIO!'
    },
    {
      id: 'iv-12', cat: 'ARM Cortex-M & Ngoại vi', level: 'Fresher', stage: 'E2',
      q: 'Trình bày 4 quy tắc vàng khi viết hàm phục vụ ngắt (ISR) trên vi điều khiển.',
      answer: '(1) **Ngắn và siêu nhanh**: chỉ bật cờ `volatile`, đẩy dữ liệu vào Ring Buffer hoặc gọi `FromISR`, đẩy xử lý nặng ra `main()`/Task. (2) **Tuyệt đối không blocking**: cấm `HAL_Delay()`, `printf()` UART chậm, chờ I2C/SPI hay lấy Mutex trong ISR. (3) **Xóa cờ ngắt đúng chuẩn** (vd `EXTI->PR = bit`) để tránh lặp ngắt vô tận. (4) **Bảo vệ dữ liệu dùng chung** (biến `volatile` và vùng găng ngắn nếu đọc/ghi struct nhiều byte).',
      followUp: 'Hỏi vặn: "Tại sao gọi `HAL_Delay()` trong một ngắt EXTI có ưu tiên cao hơn SysTick lại làm treo cứng chip mãi mãi?" → Vì `HAL_Delay()` chờ biến `uwTick` tăng lên trong ngắt `SysTick_Handler`, nhưng SysTick có mức ưu tiên THẤP hơn nên không thể chen ngang vào ngắt EXTI đang chạy → Deadlock phần cứng!'
    },
    {
      id: 'iv-13', cat: 'ARM Cortex-M & Ngoại vi', level: 'Junior', stage: 'E2',
      q: 'Làm sao nhận chuỗi gói tin UART có độ dài KHÔNG cố định ở tốc độ cao (115200–921600 bps) mà không mất byte nào và tốn gần như 0% CPU?',
      answer: 'Kết hợp **UART DMA Circular Mode + Ngắt IDLE Line** (cộng thêm ngắt Half-Transfer & Transfer-Complete cho gói rất dài) đổ vào **Ring Buffer**. DMA tự động cất từng byte vào RAM không cần CPU; ngay khi dây RX im lặng đủ 1 khung byte (hết gói tin), phần cứng bắn 1 ngắt **IDLE** duy nhất → ISR tính số byte mới nhận (`BUF_SIZE - DMA->CNDTR`), cập nhật chỉ số `head` của Ring Buffer và đánh thức Task xử lý!',
      followUp: 'Hỏi vặn: "Tại sao khi dữ liệu UART đến liên tục không nghỉ thì ngắt IDLE không bắn?" → Chính vì vậy phải bắt thêm 2 ngắt **DMA Half-Transfer (HT)** và **Transfer-Complete (TC)** để rút dữ liệu định kỳ ngay cả khi đường truyền liên tục 100% tải!'
    },
    {
      id: 'iv-14', cat: 'ARM Cortex-M & Ngoại vi', level: 'Junior', stage: 'E2',
      q: 'Giải thích hiện tượng "I2C Bus Hang" (treo đường SDA ở mức 0) và cách viết hàm cứu bus bằng phần mềm.',
      answer: 'Nếu MCU đột ngột Reset (vd do Watchdog hoặc nhiễu) ngay giữa lúc một Slave I2C đang kéo dây SDA xuống 0 để gửi bit dữ liệu, thì sau khi MCU khởi động lại, Slave vẫn đứng đợi nốt xung SCL nên giữ chặt SDA = 0 mãi mãi khiến khối I2C báo cờ `BUSY` vĩnh viễn! Cách cứu: trước khi khởi tạo I2C, tạm chuyển chân SCL/SDA sang GPIO Open-Drain, phát thủ công **9 xung clock SCL** (đủ cho Slave xả hết 8 bit + NACK và tự nhả SDA lên 1), sau đó phát 1 điều kiện **STOP** rồi mới chuyển chân về Alternate Function I2C!',
      followUp: 'Hỏi vặn: "Chọn điện trở Pull-up I2C 10kΩ cho tốc độ 400kHz có vấn đề gì không?" → 10kΩ kết hợp điện dung ký sinh đường mạch tạo hằng số thời gian RC lớn làm sườn lên cong tròn không kịp đạt ngưỡng `Vih` ở 400kHz — chuẩn thực tế là `4.7kΩ` cho 100kHz và `2.2kΩ` cho 400kHz.'
    },
    {
      id: 'iv-15', cat: 'ARM Cortex-M & Ngoại vi', level: 'Fresher', stage: 'E2',
      q: 'So sánh nhanh 3 chuẩn giao tiếp trên bo mạch: UART vs I2C vs SPI.',
      answer: '**UART**: 2 dây (TX, RX), bất đồng bộ (cần khớp Baudrate), 1-1, tốc độ trung bình (~115k–2Mbps), dễ debug/in log. **I2C**: 2 dây (SDA, SCL Open-Drain + Pull-up), đồng bộ, đa thiết bị dùng địa chỉ 7-bit, có bit ACK xác nhận, tốc độ 100k/400kHz (hợp cảm biến, OLED, EEPROM). **SPI**: 4 dây (SCK, MOSI, MISO, CS riêng cho từng Slave), đồng bộ Full-Duplex, tốc độ rất cao 10–50MHz, không có ACK phần cứng (hợp Flash ngoài, thẻ SD, màn hình TFT).',
      followUp: 'Hỏi vặn: "SPI có 4 chế độ (Mode 0..3) dựa trên 2 bit nào?" → `CPOL` (trạng thái nghỉ của xung SCK là 0 hay 1) và `CPHA` (lấy mẫu dữ liệu ở cạnh xung thứ nhất hay thứ hai).'
    },
    {
      id: 'iv-16', cat: 'ARM Cortex-M & Ngoại vi', level: 'Junior', stage: 'E2',
      q: 'Trình bày nguyên lý phân xử ưu tiên (Arbitration) không mất gói tin trên mạng CAN Bus.',
      answer: 'CAN truyền tín hiệu vi sai với 2 trạng thái: mức **Dominant (0)** thắng mức **Recessive (1)**. Mọi node khi phát ID đều đồng thời lắng nghe lại đường dây. Nếu 2 node phát cùng lúc, ngay tại bit đầu tiên mà Node A phát `0` còn Node B phát `1`, bus bị kéo về `0`; Node B thấy mình phát `1` nhưng đọc lại là `0` nên tự động rút lui sang chế độ nhận, còn Node A (ID nhỏ hơn = ưu tiên cao hơn) phát tiếp trọn vẹn không mất 1 bit nào!',
      followUp: 'Hỏi vặn: "Tại sao 1 mạch STM32 phát CAN lên bus nhưng không có node nào khác nối vào thì lại báo lỗi ACK Error và phát lại liên tục?" → Vì chuẩn CAN yêu cầu ít nhất 1 node khác trên bus kéo bit **ACK Slot** xuống 0 xác nhận khung hợp lệ; muốn test 1 board duy nhất phải bật chế độ **Loopback Mode**!'
    },
    {
      id: 'iv-17', cat: 'ARM Cortex-M & Ngoại vi', level: 'Junior', stage: 'E2',
      q: 'Tại sao khi đo điện áp từ cầu phân áp trở kháng cao (vd 100kΩ) bằng ADC 12-bit STM32, giá trị đo hay bị thấp hơn thực tế? Cách khắc phục?',
      answer: 'Bên trong bộ ADC có 1 tụ lấy mẫu nội (`C_ADC` vài pF) cần được nạp đầy trong thời gian **Sampling Time**. Nếu trở kháng nguồn quá lớn, mạch RC nạp không kịp làm điện áp trên tụ bị hụt gây sai số tụt áp! Khắc phục bằng 3 cách: (1) Giảm giá trị điện trở phân áp xuống `10kΩ–47kΩ`, (2) Tăng `Sampling Time` trong thanh ghi ADC (vd lên 239.5 cycles), (3) Gắn thêm tụ gốm `10nF–100nF` sát chân ADC (hoặc dùng Op-Amp buffer nếu nguồn siêu yếu).',
      followUp: 'Hỏi vặn: "Nếu nguồn 3.3V cấp cho MCU dao động (3.20V–3.35V) thì làm sao đo ADC vẫn chính xác?" → Đọc thêm kênh điện áp tham chiếu nội **`VREFINT`** (~1.20V chuẩn nhà máy lưu sẵn hệ số hiệu chuẩn trong Flash) để tự tính ngược lại đúng `Vdda` thực tế!'
    },
    {
      id: 'iv-18', cat: 'ARM Cortex-M & Ngoại vi', level: 'Fresher', stage: 'E2',
      q: 'Nếu cấu hình Timer PWM trên STM32 mà quên bật Clock ngoại vi trong thanh ghi RCC, hiện tượng gì sẽ xảy ra khi ghi vào thanh ghi `TIM2->PSC`?',
      answer: 'Mọi lệnh ghi vào thanh ghi của ngoại vi chưa được cấp xung nhịp Clock sẽ bị bỏ qua hoàn toàn (đọc lại luôn bằng 0, hoặc thậm chí gây BusFault trên một số dòng chip!). Đó là lý do bước 1 của mọi driver bare-metal LUÔN là bật bit tương ứng trong `RCC->APB1ENR / APB2ENR / AHB1ENR`.',
      followUp: 'Hỏi vặn: "Tại sao đọc cửa sổ SFRs trong STM32CubeIDE lại giúp phát hiện lỗi này trong 10 giây?" → Vì khi pause debug xem thanh ghi `TIM2`, thấy toàn bộ giá trị vẫn bằng `0x00000000` dù code đã chạy qua hàm init là biết ngay chưa bật Clock RCC!'
    },
    {
      id: 'iv-19', cat: 'ARM Cortex-M & Ngoại vi', level: 'Junior', stage: 'E2',
      q: 'Phân biệt bộ lọc chống dội phím (Debounce) bằng `delay(20)` vs bằng Timestamp / Máy trạng thái FSM.',
      answer: 'Dùng `delay(20)` chặn cứng CPU suốt 20ms (bỏ lỡ UART, giật màn hình, chết cảm biến). Chuẩn kỹ sư là dùng ngắt/polling đọc trạng thái định kỳ mỗi 5–10ms bằng `SysTick` (`millis()`), chỉ xác nhận nhấn hợp lệ khi trạng thái ổn định liên tiếp 20–30ms (3–5 mẫu liên tiếp) — không chặn CPU 1 micro-giây nào và dễ dàng mở rộng phân biệt Nhấn ngắn / Nhấn giữ / Nhấn đúp!',
      followUp: 'Hỏi vặn: "Nếu kết hợp thêm phần cứng thì dùng mạch gì chống dội phím?" → Mạch lọc thông thấp RC (`10kΩ + 100nF`) nối sát chân nút nhấn giúp triệt phần lớn nhiễu gai trước khi vào chân MCU.'
    },

    // --- Nhóm 3: Phần cứng & Thiết kế PCB (8 câu) ---
    {
      id: 'iv-20', cat: 'Phần cứng & Thiết kế PCB', level: 'Fresher', stage: 'E3',
      q: 'Khi nào chọn nguồn tuyến tính LDO và khi nào BẮT BUỘC chọn nguồn xung Buck Converter?',
      answer: 'Tính công suất tỏa nhiệt của LDO: `P = (Vin_max − Vout) × I_max`. Dùng **LDO** khi độ chênh áp nhỏ và dòng thấp (vd USB 5V → 3.3V dòng < 300mA, tỏa nhiệt < 0.5W) hoặc mạch Analog/RF cần nguồn siêu sạch ít gợn sóng. Bắt buộc dùng **Buck Converter** (hiệu suất 85–95%) khi chênh áp lớn (12V/24V → 3.3V/5V) hoặc dòng tải lớn (> 500mA) để không đốt hàng Watt nhiệt gây cháy mạch.',
      followUp: 'Hỏi vặn: "Làm sao vừa hạ áp mát từ 24V xuống 3.3V vừa đảm bảo nguồn siêu sạch cho mạch đo ADC độ chính xác cao?" → Dùng cấu trúc 2 tầng: **Buck 24V → 5V** (gánh phần lớn hiệu suất) rồi nối tiếp qua **LDO ít nhiễu 5V → 3.3V** nuôi riêng khối Analog/MCU!'
    },
    {
      id: 'iv-21', cat: 'Phần cứng & Thiết kế PCB', level: 'Fresher', stage: 'E3',
      q: 'Tại sao tụ gốm 100nF lọc nhiễu cao tần tốt hơn tụ hóa 100µF dù điện dung nhỏ hơn 1.000 lần? Đặt tụ 100nF trên PCB như thế nào mới đúng?',
      answer: 'Tụ hóa có cấu trúc lá kim loại cuộn tròn nên điện trở nội (ESR) và độ tự cảm ký sinh (ESL) lớn — ở tần số MHz nó trở thành cuộn cảm mất khả năng lọc! Tụ gốm MLCC 100nF có ESL cực nhỏ nên xả xung cao tần MHz gần như tức thì. Khi Layout PCB: phải đặt **ngay sát chân VDD/VSS (< 2–3mm)**, đường nguồn đi QUA tụ rồi mới vào chân IC, và đâm Via GND ngay sát pad tụ xuống mặt GND Plane.',
      followUp: 'Hỏi vặn: "Nếu dây từ chân GND của tụ 100nF đi vòng 10mm mới gặp Via xuống GND thì hậu quả gì?" → Đoạn dây 10mm tạo thêm ~10nH tự cảm nối tiếp làm tăng mạnh trở kháng cao tần, gần như phá hỏng tác dụng của tụ Decoupling!'
    },
    {
      id: 'iv-22', cat: 'Phần cứng & Thiết kế PCB', level: 'Fresher', stage: 'E3',
      q: 'Một bo mạch STM32 tối thiểu tự thiết kế cần tối thiểu những khối phần cứng nào để nạp được code SWD và chạy ổn định?',
      answer: '5 khối sinh tồn: (1) **Nguồn 3.3V** ổn định + tụ Bulk 10µF; (2) **Lọc nguồn MCU**: mỗi cặp VDD/VSS 1 tụ 100nF sát chân + cấp đủ **VDDA/VSSA** qua Ferrite Bead; (3) **Thạch anh HSE** (vd 8MHz) + 2 tụ tải đúng công thức `2×(CL−C_stray)` đặt sát chân OSC; (4) **Reset & Boot**: nút nhấn + tụ 100nF trên NRST, điện trở 10kΩ kéo `BOOT0` xuống GND; (5) **Header SWD**: `3V3, SWDIO, SWCLK, GND, NRST`.',
      followUp: 'Hỏi vặn: "Tại sao quên cấp 3.3V cho chân VDDA lại khiến ST-Link không thể kết nối nạp code cho STM32?" → Vì bên trong STM32, bộ giám sát nguồn **POR/PDR** và khối dao động nội đều lấy điện từ miền **VDDA** — thiếu VDDA thì chip nằm trong trạng thái Reset vĩnh viễn!'
    },
    {
      id: 'iv-23', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Giải thích vì sao chọn MOSFET `IRF540N` điều khiển trực tiếp từ chân STM32 3.3V để bật quạt 12V/2A lại bị nóng bỏng và quạt yếu?',
      answer: 'Vì `IRF540N` là MOSFET chuẩn công nghiệp cần `Vgs = 10V` mới mở bão hòa (`Rds(on)` thấp). Thông số `Vgs(th) = 2–4V` trong Datasheet chỉ là ngưỡng bắt đầu rỉ vài trăm µA! Ở 3.3V nó nằm trong vùng tuyến tính với điện trở rất lớn, đốt hàng Watt nhiệt. Phải chọn **Logic-Level MOSFET** (có thông số `Rds(on)` đảm bảo rõ ở `Vgs = 2.5V / 3.3V` như `AO3400`, `IRLZ44N`) hoặc thêm mạch Gate Driver.',
      followUp: 'Hỏi vặn: "Hai con điện trở đi kèm chân Gate của N-MOSFET (100Ω nối tiếp + 10kΩ kéo xuống GND) có tác dụng gì?" → Trở 100Ω hạn dòng xung nạp tụ Gate bảo vệ chân MCU và dập dao động ringing; trở 10kΩ Pull-down giữ MOSFET tắt chắc chắn trong khoảnh khắc MCU mới khởi động (chân GPIO còn thả nổi).'
    },
    {
      id: 'iv-24', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Nguyên lý "Đường Dòng Hồi Tiếp (Return Current Path)" trên PCB là gì? Nó ảnh hưởng thế nào khi thiết kế PCB 2 lớp và 4 lớp?',
      answer: 'Dòng điện luôn chảy thành vòng kín. Ở tần số thấp (DC), dòng hồi tiếp đi theo đường điện trở ngắn nhất; nhưng ở tần số cao (sườn xung số MHz của SPI/USB/Clock), dòng hồi tiếp chảy theo đường **điện cảm nhỏ nhất — tức là nằm NGAY BÊN DƯỚI đường dây tín hiệu trên mặt phẳng GND kế cận**! Nếu có khe hở hoặc dây khác cắt ngang mặt GND ngay dưới tín hiệu đó, dòng hồi tiếp buộc phải đi vòng rộng tạo thành vòng ăng-ten phát nhiễu EMI và xuyên âm.',
      followUp: 'Hỏi vặn: "Có nên cắt đôi mặt phẳng GND thành AGND và DGND tách rời hoàn toàn không?" → Theo các chuyên gia EMC hiện đại (Rick Hartley, Eric Bogatin): thường TỐT HƠN là giữ **1 Solid GND Plane liền mạch** và **phân vùng bố trí linh kiện** Analog riêng một góc, Digital riêng một góc để dòng hồi tiếp của 2 khối không bao giờ giao nhau!'
    },
    {
      id: 'iv-25', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Khi đi cặp dây vi sai USB D+/D− (90Ω) hoặc CAN_H/CAN_L (120Ω) trên PCB 4 lớp, cần chú ý những quy tắc Layout nào?',
      answer: '(1) Tính chính xác độ rộng dây và khe hở cặp đôi theo Stackup của xưởng mạch (vd JLCPCB `JLC04161H-7628`) để đạt đúng trở kháng vi sai 90Ω/120Ω. (2) Đi 2 dây song song sát nhau suốt chiều dài, hạn chế Via. (3) Bù chiều dài (Length Tuning) đảm bảo độ lệch ngắn (với USB Full-Speed 12Mbps lệch < 2–3mm là rất ổn). (4) Đảm bảo bên dưới cặp vi sai là mặt phẳng GND L2 liền mạch 100%, không bị khe hở cắt ngang. (5) Đặt Diode TVS bảo vệ ESD (vd `USBLC6`) ngay sát cổng USB.',
      followUp: 'Hỏi vặn: "Nếu dây USB Full-Speed chỉ dài 15mm từ cổng USB-C tới chip STM32 thì có cần lo lắng quá mức về bù chiều dài từng 0.1mm không?" → Với USB Full-Speed (12Mbps, bước sóng ~25m), đoạn ngắn 15mm chỉ cần đi song song gọn gàng trên mặt GND liền mạch là chạy cực ổn định; bù chiều dài chặt chẽ quan trọng hơn ở USB High-Speed 480Mbps / Ethernet / DDR.'
    },
    {
      id: 'iv-26', cat: 'Phần cứng & Thiết kế PCB', level: 'Fresher', stage: 'E3',
      q: 'Bạn vừa hàn xong một bo mạch mới tự thiết kế. Trình bày quy trình Bring-up 4 bước an toàn để không làm cháy chip.',
      answer: '(1) **Kiểm tra nguội (Cold Test)**: soi kính lúp cầu thiếc chân IC, đo thông mạch giữa mọi đường nguồn (`5V`, `3.3V`, `VDDA`) với `GND` xác nhận không chập. (2) **Cấp nguồn có giới hạn dòng**: dùng nguồn đa năng chỉnh `I_limit = 50–100mA` (hoặc hàn test riêng khối nguồn trước khi hàn MCU!). (3) **Đo áp & sờ nhiệt**: đo 5V/3.3V/NRST đúng chuẩn, sờ LDO và MCU mát. (4) **Nạp SWD & Kiểm tra từng ngoại vi**: kết nối STM32CubeProgrammer đọc Device ID → Blink LED → UART → I2C Scanner → các tải công suất.',
      followUp: 'Hỏi vặn: "Nếu cấp nguồn giới hạn 100mA mà nguồn lập tức tụt áp xuống 0.8V và nhảy sang chế độ CC (Constant Current), bạn tìm điểm chập thế nào?" → Đo điện trở/áp rơi dọc đường nguồn, soi cầu thiếc ở chân IC/USB-C, kiểm tra ngược cực Diode/Tụ hóa/LDO, hoặc dùng camera nhiệt / nhỏ cồn IPA tìm linh kiện bay hơi nhanh nhất!'
    },
    {
      id: 'iv-27', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Mạch sử dụng ngoài thực tế hay bị nhiễu treo chip khi bật tắt động cơ hoặc có người chạm tay vào vỏ. Bạn thiết kế phần cứng chống nhiễu thế nào?',
      answer: '(1) Gắn **Diode TVS** sát mọi cổng/nút nhấn/dây cảm biến đi ra ngoài hộp để kẹp xung tĩnh điện ESD 8–15kV thẳng xuống GND. (2) Gắn **Diode Flyback** (DC) hoặc **RC Snubber / Varistor MOV** (AC) cho mọi tải cảm Relay/Motor. (3) Dùng **Optocoupler / Digital Isolator** tách ly đường tín hiệu & nguồn điều khiển công nghiệp 24V với khối MCU 3.3V. (4) Phủ mặt GND đặc + đủ tụ 100nF + bật Watchdog IWDG phần mềm.',
      followUp: 'Hỏi vặn: "Đặt Diode TVS cách cổng USB 4cm ở gần MCU thay vì đặt sát cổng USB có ổn không?" → KHÔNG! Đường dây dài 4cm sẽ đưa xung ESD chạy ngang qua toàn bộ mạch gây cảm ứng nhiễu sang các đường kế bên trước khi được TVS kẹp xuống GND.'
    },

    // --- Nhóm 4: FreeRTOS, Bootloader & Debug (8 câu) ---
    {
      id: 'iv-28', cat: 'FreeRTOS, Bootloader & Debug', level: 'Fresher', stage: 'E4',
      q: 'Khi nào nên dùng Super-loop (Bare-metal FSM) và khi nào nên chuyển sang dùng RTOS (FreeRTOS)?',
      answer: 'Dùng **Super-loop + Ngắt + FSM** khi hệ thống đơn giản, ít tác vụ, RAM/Flash rất nhỏ (vd < 8KB RAM), thời gian đáp ứng cực ngắn đơn giản. Chuyển sang **FreeRTOS** khi hệ thống có nhiều tác vụ song song với thời gian xử lý khác nhau (vd vừa chạy Wi-Fi/BLE/TCP stack, vừa vẽ màn hình LCD, vừa đọc nhiều cảm biến, vừa ghi thẻ SD/OTA) — giúp chia module độc lập sạch sẽ, dễ bảo trì và đảm bảo thời gian thực cho tác vụ ưu tiên cao.',
      followUp: 'Hỏi vặn: "Dùng FreeRTOS có làm CPU STM32 chạy nhanh hơn không?" → KHÔNG! Ngược lại tốn thêm một chút RAM (Stack riêng cho từng Task + TCB) và chi phí chuyển ngữ cảnh (Context Switch) vài µs — nhưng nó giúp quản lý độ phức tạp và tính đáp ứng (responsiveness) tốt hơn rất nhiều.'
    },
    {
      id: 'iv-29', cat: 'FreeRTOS, Bootloader & Debug', level: 'Junior', stage: 'E4',
      q: 'Giải thích lỗi Priority Inversion (Đảo ngược ưu tiên) và Deadlock trong FreeRTOS. Cách phòng tránh triệt để?',
      answer: '**Priority Inversion**: Task Thấp đang giữ khóa tài nguyên chung, Task Cao cần khóa nên phải chờ, đúng lúc đó Task Trung Bình chen ngang chiếm CPU khiến Task Thấp không thể chạy để nhả khóa → Task Cao bị treo gián tiếp! Khắc phục bằng **Mutex** (có Priority Inheritance). **Deadlock**: Task A giữ Mutex 1 chờ Mutex 2, trong khi Task B giữ Mutex 2 chờ Mutex 1 → cả 2 treo vĩnh viễn! Khắc phục bằng **Lock Ordering** (mọi Task luôn khóa theo 1 thứ tự duy nhất) và luôn đặt Timeout hữu hạn thay vì `portMAX_DELAY` mù quáng.',
      followUp: 'Hỏi vặn: "Làm sao phát hiện sớm lỗi tràn Stack (Stack Overflow) của Task trong quá trình test?" → Bật `configCHECK_FOR_STACK_OVERFLOW = 2` kèm `vApplicationStackOverflowHook()`, và định kỳ log hàm `uxTaskGetStackHighWaterMark()` đảm bảo mọi Task còn trống ≥ 25–30% Stack!'
    },
    {
      id: 'iv-30', cat: 'FreeRTOS, Bootloader & Debug', level: 'Junior', stage: 'E4',
      q: 'Nêu sự khác biệt giữa Queue, Binary Semaphore, Mutex và Task Notification trong FreeRTOS.',
      answer: '**Queue**: truyền dữ liệu (copy theo giá trị, an toàn đa luồng) giữa Task–Task hoặc ISR–Task. **Binary Semaphore**: đồng bộ tín hiệu 0/1 (không có khái niệm chủ sở hữu, dùng được từ ISR). **Mutex**: khóa bảo vệ tài nguyên dùng chung (có chủ sở hữu + Priority Inheritance, CẤM dùng trong ISR!). **Task Notification**: gửi cờ/giá trị 32-bit thẳng vào TCB của 1 Task đích — nhanh nhất và tốn 0 byte RAM tạo thêm.',
      followUp: 'Hỏi vặn: "Tại sao trong ISR của FreeRTOS gọi hàm có đuôi `FromISR` phải truyền thêm tham số `&xHigherPriorityTaskWoken`?" → Để sau khi kết thúc ISR, ta gọi `portYIELD_FROM_ISR(xHigherPriorityTaskWoken)` yêu cầu Scheduler lập tức chuyển ngữ cảnh sang Task ưu tiên cao vừa được đánh thức mà không phải chờ tới nhịp SysTick 1ms tiếp theo!'
    },
    {
      id: 'iv-31', cat: 'FreeRTOS, Bootloader & Debug', level: 'Junior', stage: 'E4',
      q: 'Tại sao nếu cấu hình sai mức ưu tiên NVIC của một ngắt UART (vd để Priority = 0) mà bên trong ngắt đó gọi `xQueueSendFromISR()` thì FreeRTOS lại bị Assert Crash?',
      answer: 'FreeRTOS chỉ tạm khóa các ngắt có mức số Priority **≥ `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY`** (thường là 5) khi vào vùng găng (`taskENTER_CRITICAL`), để giữ các ngắt siêu khẩn cấp (Priority 0–4) có độ trễ bằng 0. Nếu một ngắt Priority = 0 gọi API FreeRTOS, nó có thể cắt ngang vào giữa cấu trúc danh sách nội bộ của RTOS đang sửa dở làm hỏng toàn bộ nhân RTOS! Quy tắc: mọi ngắt gọi `...FromISR` BẮT BUỘC đặt số NVIC Priority ≥ 5 (ưu tiên logic thấp hơn hoặc bằng ngưỡng MAX_SYSCALL).',
      followUp: 'Hỏi vặn: "Vậy những ngắt mức Priority 0–4 được dùng làm gì?" → Dùng cho các ngắt phần cứng siêu khẩn cấp (như ngắt bảo vệ quá dòng cầu H động cơ) mà bên trong CHỈ thao tác thanh ghi phần cứng, tuyệt đối không gọi bất kỳ hàm API nào của FreeRTOS!'
    },
    {
      id: 'iv-32', cat: 'FreeRTOS, Bootloader & Debug', level: 'Middle–Senior', stage: 'E5',
      q: 'Trình bày chi tiết thiết kế một Custom Bootloader an toàn (chống hỏng thiết bị khi mất điện giữa chừng) cho STM32.',
      answer: '(1) Chia Flash thành 3–4 vùng: Bootloader (`0x08000000`), App Active, (Staging/Download Slot nếu đủ Flash), và Metadata (Version, Size, CRC32, State Flag). (2) Khi cập nhật: nhận file `.bin`, ghi vào vùng đích, tính lại **CRC32** toàn bộ ảnh trước khi đánh dấu hợp lệ. (3) Nếu mất điện giữa chừng, CRC32 không khớp → Bootloader giữ máy ở chế độ chờ nạp lại (hoặc giữ nguyên bản cũ nếu dùng A/B Slot). (4) Trước khi nhảy sang App: kiểm tra `app_msp` nằm trong SRAM + CRC32 khớp → tắt toàn bộ ngắt/SysTick/ngoại vi → đặt `SCB->VTOR = APP_ADDR` → `__set_MSP(app_msp)` → nhảy vào `Reset_Handler` của App.',
      followUp: 'Hỏi vặn: "Để bảo mật hơn (chống người lạ nạp firmware giả mạo), cần thêm bước gì ngoài CRC32?" → CRC32 chỉ kiểm tra lỗi truyền dẫn, không chống giả mạo! Phải ký số bản firmware bằng khóa bí mật (ECDSA / Ed25519) và xác thực chữ ký bằng khóa công khai lưu trong Bootloader (Secure Boot), cộng thêm bật **RDP (Readout Protection)** khóa đọc Flash qua SWD!'
    },
    {
      id: 'iv-33', cat: 'FreeRTOS, Bootloader & Debug', level: 'Middle–Senior', stage: 'E5',
      q: 'Board STM32 chạy thực tế thỉnh thoảng bị nhảy vào `HardFault_Handler()`. Quy trình bạn truy ra chính xác dòng code C gây lỗi là gì?',
      answer: '(1) Ngay đầu `HardFault_Handler`, kiểm tra bit 2 của `LR` (`TST LR, #4`) để lấy đúng con trỏ khung lỗi (`MSP` hoặc `PSP`). (2) Trích 8 thanh ghi CPU tự đẩy lên Stack, đặc biệt là **`PC = sp[6]`** (lệnh gây lỗi) và **`LR = sp[5]`** (hàm gọi nó), cùng các thanh ghi trạng thái lỗi **`SCB->CFSR`**, **`HFSR`**, **`BFAR`**, **`MMFAR`**. (3) Chạy lệnh `arm-none-eabi-addr2line -e firmware.elf -f -C <PC>` để ánh xạ ngược về chính xác file `.c` và số dòng gây crash! (4) Trong sản phẩm thực địa, lưu log crash này vào vùng RAM không bị xóa (`.noinit`) hoặc 1 trang Flash nhỏ rồi Reset bằng Watchdog để lần khởi động sau đẩy log lên server.',
      followUp: 'Hỏi vặn: "Nếu `CFSR` báo `IMPRECISERR` (Imprecise Bus Fault) thì giá trị `PC` có trỏ đúng dòng lệnh gây lỗi không?" → Do Write Buffer của Cortex-M, `PC` có thể lệch đi vài lệnh sau lệnh ghi sai! Để bắt chính xác dòng lỗi lúc debug, tạm set bit `DISDEFWBUF` trong `SCB->ACTLR` để biến mọi Imprecise Fault thành Precise Fault!'
    },
    {
      id: 'iv-34', cat: 'FreeRTOS, Bootloader & Debug', level: 'Junior', stage: 'E5',
      q: 'Bạn cần thiết kế thiết bị cảm biến IoT chạy pin 18650 (2600mAh) hoạt động liên tục được 6–12 tháng. Bạn tối ưu cả Phần cứng lẫn Phần mềm như thế nào?',
      answer: '**Phần cứng**: chọn LDO dòng tĩnh siêu thấp (`Iq < 5µA`, vd MCP1700/TPS7A02 — tuyệt đối tránh AMS1117 ăn 5mA!), cắt bỏ LED nguồn, dùng MOSFET cắt nguồn cảm biến ngoài khi ngủ, cầu phân áp đo pin dùng trở lớn hoặc có MOSFET đóng cắt. **Phần mềm**: ngủ sâu **Stop / Deep Sleep** 99% thời gian (~10–20µA), chuyển chân GPIO không dùng sang Analog Input chống rò dòng, thức dậy định kỳ bằng RTC Alarm, gom nhiều mẫu gửi 1 lần rồi ngủ tiếp ngay!',
      followUp: 'Hỏi vặn: "Một thiết bị ăn 200mA trong 2 giây khi gửi Wi-Fi mỗi 10 phút, thời gian còn lại ngủ ở 20µA. Dòng trung bình xấp xỉ bao nhiêu?" → `I_avg = (200×2 + 0.02×598) / 600 ≈ 0.69 mA` → Pin 2600mAh chạy khoảng `2600 / 0.69 ≈ 3768 giờ ≈ 157 ngày` (~5 tháng)!'
    },
    {
      id: 'iv-35', cat: 'FreeRTOS, Bootloader & Debug', level: 'Junior', stage: 'E4',
      q: 'Làm sao thiết kế kiến trúc Firmware sạch để có thể viết Unit Test chạy bằng GCC trên máy tính mà không cần cắm mạch STM32?',
      answer: 'Áp dụng **Kiến trúc 4 tầng (HAL → Driver → Middleware → App)** và nguyên tắc **Dependency Inversion**: toàn bộ logic nghiệp vụ (FSM, PID, Ring Buffer, Parser giao thức, CRC, lọc số) nằm ở tầng Middleware & App, viết bằng C99 thuần không `#include "stm32*.h"`. Các tương tác phần cứng được trừu tượng hóa qua interface/con trỏ hàm, khi build trên PC sẽ liên kết với hàm giả lập (Mock/Stub) và chạy hàng trăm ca kiểm thử bằng Unity/CppUTest chỉ trong 0.1 giây!',
      followUp: 'Hỏi vặn: "Lợi ích thêm khi chạy Unit Test C trên PC Linux là gì?" → Có thể bật AddressSanitizer (`-fsanitize=address,undefined`) và Valgrind để bắt ngay lỗi đọc/ghi quá giới hạn mảng và tràn số nguyên mà trên STM32 rất khó phát hiện!'
    },

    // --- Nhóm 5: Embedded Linux & Automotive (Hướng B — 7 câu) ---
    {
      id: 'iv-36', cat: 'Embedded Linux & Automotive', level: 'Junior', stage: 'B2',
      q: 'Trình bày 4 trụ cột khởi động của một hệ thống Embedded Linux từ lúc cấp điện đến khi hiện dấu nhắc đăng nhập.',
      answer: '(1) **ROM Bootloader** (cứng trong SoC) nạp **SPL / U-Boot** từ thẻ SD/eMMC/SPI Flash. (2) **U-Boot** khởi tạo bộ nhớ DDR RAM, thiết bị cơ bản rồi tải ảnh **Linux Kernel (`Image`/`zImage`)** và **Device Tree Blob (`*.dtb`)** vào RAM kèm tham số `bootargs`. (3) **Linux Kernel** khởi tạo MMU, Scheduler, đọc `.dtb` gọi hàm `probe()` nạp các Driver phần cứng, rồi gắn (mount) **Root Filesystem**. (4) Kernel chạy tiến trình đầu tiên **PID 1 (`/sbin/init` hoặc `systemd`)** khởi động các dịch vụ ứng dụng của bạn!',
      followUp: 'Hỏi vặn: "Tệp Device Tree (`.dtb`) ra đời để giải quyết vấn đề lớn nào của Linux ARM trước đây?" → Trước đây thông tin bo mạch bị hard-code thẳng vào mã nguồn Kernel khiến mỗi board mới phải sửa và build lại 1 bản Kernel riêng; Device Tree tách 100% mô tả phần cứng ra file `.dts` nên 1 ảnh Linux Kernel duy nhất chạy được trên hàng trăm bo mạch ARM khác nhau!'
    },
    {
      id: 'iv-37', cat: 'Embedded Linux & Automotive', level: 'Junior', stage: 'B2',
      q: 'Phân biệt User Space và Kernel Space trên Linux. Tại sao trên Linux không ghi trực tiếp vào địa chỉ thanh ghi vật lý như trên STM32?',
      answer: 'CPU Linux chạy bộ quản lý bộ nhớ ảo **MMU** tách biệt hai đặc quyền: **User Space** (ứng dụng chạy trên địa chỉ ảo cô lập — 1 app crash không làm sập cả hệ điều hành) và **Kernel Space** (nhân Linux & Driver toàn quyền truy cập phần cứng). Ứng dụng User Space truy cập địa chỉ vật lý trực tiếp sẽ bị MMU chặn ngay bằng `Segmentation Fault`; nó phải đi qua System Call (`open/read/write/ioctl`) xuống Driver `/dev/*` hoặc dùng `mmap()` trên `/dev/mem` (chỉ dùng lúc debug).',
      followUp: 'Hỏi vặn: "Còn bên trong Kernel Driver muốn đọc/ghi thanh ghi phần cứng vật lý thì phải gọi hàm gì trước?" → Phải ánh xạ địa chỉ vật lý sang địa chỉ ảo của Kernel bằng **`ioremap()`** (hoặc `devm_platform_ioremap_resource()`) rồi đọc/ghi bằng `readl()` / `writel()`!'
    },
    {
      id: 'iv-38', cat: 'Embedded Linux & Automotive', level: 'Middle–Senior', stage: 'B2',
      q: 'Trong Linux Kernel Driver, phân biệt Hard IRQ (Top-Half) và Threaded IRQ / Workqueue (Bottom-Half). Khi nào phải dùng Threaded IRQ?',
      answer: '**Hard IRQ (Top-Half)** chạy ở ngữ cảnh ngắt (Atomic Context): phải cực ngắn, CẤM gọi bất kỳ hàm nào có thể ngủ (như `msleep`, `mutex_lock`, `i2c_transfer`). Khi cần xử lý nặng hoặc đọc cảm biến qua bus I2C/SPI khi có ngắt chân GPIO, phải dùng **Threaded IRQ (`devm_request_threaded_irq`)** — Top-half chỉ xác nhận ngắt, còn Bottom-half chạy trong 1 Kernel Thread riêng được phép ngủ và khóa Mutex an toàn!',
      followUp: 'Hỏi vặn: "Dùng `spin_lock()` khác `mutex_lock()` ở chỗ nào trong Linux Kernel?" → `spin_lock` xoay vòng chờ (busy-wait, không ngủ) nên dùng được trong Hard IRQ cho đoạn găng siêu ngắn vài µs; `mutex_lock` đưa luồng vào trạng thái ngủ nên chỉ dùng được trong Process Context!'
    },
    {
      id: 'iv-39', cat: 'Embedded Linux & Automotive', level: 'Junior', stage: 'B2',
      q: 'So sánh Buildroot và Yocto Project. Khi nào chọn Buildroot, khi nào nên dùng Yocto?',
      answer: '**Buildroot** dựa trên Makefile/Kconfig, cực kỳ đơn giản, dễ học, build nhanh (20–40 phút), tạo ảnh nhỏ gọn (~15MB) — rất hợp cho thiết bị đơn giản, prototype nhanh hoặc học nền tảng. **Yocto Project (BitBake)** phức tạp hơn nhưng là tiêu chuẩn công nghiệp nhờ quản lý gói (`.ipk/.rpm`), tách **Layers** (`meta-*`), tùy biến sạch bằng `.bbappend`, tái sử dụng cache (`sstate-cache`), tạo SDK cho team App và xuất danh sách bản quyền/bảo mật (SBOM) cho sản xuất thương mại lâu dài.',
      followUp: 'Hỏi vặn: "Trong Yocto, sự khác nhau giữa file `.bb` và `.bbappend` là gì?" → `.bb` là công thức (Recipe) định nghĩa cách tải, biên dịch và cài đặt 1 gói phần mềm; `.bbappend` nằm ở Layer riêng của bạn dùng để bổ sung/ghi đè cấu hình hoặc patch vào gói `.bb` sẵn có mà không sửa thẳng mã nguồn Layer gốc.'
    },
    {
      id: 'iv-40', cat: 'Embedded Linux & Automotive', level: 'Middle–Senior', stage: 'B2',
      q: 'Thiết kế cơ chế cập nhật OTA an toàn và chống hỏng hệ điều hành khi mất điện cho thiết bị Embedded Linux ngoài hiện trường.',
      answer: 'Dùng kiến trúc **Dual-Partition A/B (RAUC / Mender / SWUpdate)** kết hợp **Read-only RootFS (`squashfs`)** + phân vùng `/data` riêng biệt: hệ thống đang chạy ở RootFS A sẽ tải và xác thực chữ ký số gói cập nhật rồi ghi vào RootFS B, đặt cờ `upgrade_available` + bộ đếm thử khởi động (`bootlimit=3`) ở U-Boot. Khi reboot sang B, nếu khởi động thành công và dịch vụ tự kiểm tra OK thì xác nhận hoàn tất; nếu lỗi hoặc mất điện làm boot hỏng 3 lần, U-Boot tự động **Rollback về RootFS A**!',
      followUp: 'Hỏi vặn: "Làm sao đảm bảo ứng dụng C++ chính trên Linux tự sống lại nếu lỡ bị crash bất ngờ lúc nửa đêm?" → Viết Unit File **`systemd`** với `Restart=always`, `RestartSec=2`, và bật tích hợp **`WatchdogSec=15`** (`sd_notify(0, "WATCHDOG=1")`) kết hợp Hardware Watchdog `/dev/watchdog`!'
    },
    {
      id: 'iv-41', cat: 'Embedded Linux & Automotive', level: 'Junior', stage: 'B2',
      q: 'Trong ngành Automotive Embedded, giải thích mối quan hệ giữa CAN-FD, UDS (ISO 14229), MISRA-C và AUTOSAR Classic.',
      answer: '**CAN-FD** là tầng mạng vật lý/dữ liệu trên xe (nâng payload từ 8 byte lên 64 byte và pha dữ liệu lên 5Mbps). **UDS (ISO 14229)** là giao thức chẩn đoán chạy trên CAN/ISO-TP cho phép máy chẩn đoán đọc mã lỗi DTC (`0x19`), đọc dữ liệu (`0x22`), lập trình lại ECU (`0x34/0x36`). **MISRA-C** là bộ quy chuẩn viết C an toàn loại bỏ hành vi bất định (cấm `malloc`, đệ quy, ép kiểu ngầm). **AUTOSAR Classic** là kiến trúc phần mềm phân lớp tiêu chuẩn (`SWC → RTE → BSW/MCAL`) giúp các hãng xe và Tier-1 tái sử dụng module độc lập phần cứng.',
      followUp: 'Hỏi vặn: "Gói tin UDS dài 200 byte (ví dụ nạp firmware ECU) truyền qua CAN 2.0 chỉ tối đa 8 byte/khung bằng cách nào?" → Bằng lớp giao vận **ISO-TP (ISO 15765-2)**: tự động chia gói dài thành First Frame (FF) → chờ Flow Control (FC) → gửi liên tiếp các Consecutive Frames (CF) rồi ráp lại ở đầu nhận!'
    },
    {
      id: 'iv-42', cat: 'Embedded Linux & Automotive', level: 'Junior', stage: 'B2',
      q: 'Kể tên 4 công cụ gỡ lỗi không thể thiếu trên Embedded Linux và tình huống sử dụng từng công cụ.',
      answer: '(1) **`dmesg`**: xem log nhân Linux (lỗi nạp Driver, `probe()` thất bại, thiết bị USB/I2C, Kernel Oops). (2) **`strace`**: theo dõi toàn bộ System Call của 1 tiến trình User Space để tìm lỗi thiếu file/quyền/socket trong vài giây. (3) **`gdbserver` + cross-gdb**: debug từng dòng code C/C++ chạy trên Board từ PC qua mạng LAN. (4) **`valgrind` / AddressSanitizer**: phát hiện rò rỉ bộ nhớ (Memory Leak), Use-after-free và tràn mảng Heap.',
      followUp: 'Hỏi vặn: "Trên board Embedded Linux RAM nhỏ (128MB) không chạy nổi Valgrind vì quá nặng, bạn dùng cách nào thay thế để bắt Memory Leak?" → Dùng cờ biên dịch nhẹ hơn như `-fsanitize=address,leak` lúc test, hoặc công cụ siêu nhẹ `mtrace` / theo dõi `VmRSS` trong `/proc/<PID>/status` theo thời gian!'
    },

    // --- Nhóm 6: Phỏng vấn Tiếng Anh Kỹ thuật (6 câu — kèm TTS nghe phát âm!) ---
    {
      id: 'iv-43', cat: 'Phỏng vấn Tiếng Anh Kỹ thuật', level: 'Fresher', stage: 'E1',
      q: '[EN Interview] "Tell me about yourself and why you chose Embedded Systems."',
      enAnswer: 'I am an aspiring Embedded Systems engineer focused on both hardware design and bare-metal/RTOS firmware. I enjoy Embedded Systems because I can see my code interact directly with real physical signals—from configuring STM32 registers and designing custom PCBs in KiCad and Altium to verifying UART, I2C, and PWM waveforms on a logic analyzer.',
      answer: 'Mẹo trả lời: Đi thẳng vào 3 điểm nhà tuyển dụng cần nghe trong 60 giây: (1) Định hướng Phần cứng + Firmware, (2) Công cụ/Chip thực tế đã làm (STM32, ESP-IDF, KiCad/Altium, FreeRTOS), (3) Thói quen đo kiểm thực tế bằng Logic Analyzer/Oscilloscope.',
      followUp: 'Bản dịch mẫu: "Tôi đang theo đuổi mảng Kỹ thuật Nhúng tập trung cả thiết kế phần cứng lẫn firmware bare-metal/RTOS. Tôi thích ngành Nhúng vì được thấy code tương tác trực tiếp với tín hiệu vật lý thật — từ cấu hình thanh ghi STM32, tự vẽ mạch PCB trên KiCad/Altium đến soi sóng UART, I2C, PWM trên Logic Analyzer."'
    },
    {
      id: 'iv-44', cat: 'Phỏng vấn Tiếng Anh Kỹ thuật', level: 'Fresher', stage: 'E2',
      q: '[EN Interview] "Can you explain the difference between Polling, Interrupts, and DMA?"',
      enAnswer: 'With polling, the CPU continuously checks a status flag in a loop, which wastes CPU cycles. With interrupts, the peripheral notifies the CPU only when an event happens, freeing the CPU for other work. With DMA, a dedicated hardware controller transfers data directly between peripherals and RAM without involving the CPU at all, which is ideal for high-speed UART, ADC, or SPI streams.',
      answer: 'Cấu trúc 3 câu ngắn gọn, rành mạch (Polling → Interrupt → DMA) kèm ví dụ thực tế (UART/ADC/SPI). Bấm nút 🔊 Nghe mẫu và nhại lại 5 lần (Shadowing) để nói trôi chảy!',
      followUp: 'Bản dịch mẫu: "Với polling, CPU liên tục kiểm tra cờ trạng thái trong vòng lặp gây lãng phí chu kỳ CPU. Với ngắt, ngoại vi chỉ báo CPU khi có sự kiện, giải phóng CPU làm việc khác. Với DMA, bộ điều khiển phần cứng riêng tự chuyển dữ liệu giữa ngoại vi và RAM mà không cần CPU can thiệp — lý tưởng cho luồng UART, ADC hay SPI tốc độ cao."'
    },
    {
      id: 'iv-45', cat: 'Phỏng vấn Tiếng Anh Kỹ thuật', level: 'Junior', stage: 'E2',
      q: '[EN Interview] "Walk me through how you debug a board when I2C communication with a sensor fails."',
      enAnswer: 'First, I check the hardware layer: verify the 3.3V supply rail and ground continuity with a multimeter, and confirm external 4.7 kilohm pull-up resistors are connected on SDA and SCL. Next, I run an I2C scanner and capture the waveform on a logic analyzer to see whether the slave returns an ACK or NACK, or if SDA is stuck low. Finally, I double-check the 7-bit address shift and GPIO open-drain configuration in the registers.',
      answer: 'Trình bày đúng **Quy tắc gỡ lỗi 3 bước (Hardware → Signal/Logic Analyzer → Firmware Registers)** — đây là câu trả lời ghi điểm tuyệt đối ở các công ty nước ngoài (Bosch, Renesas, LG, Intel)!',
      followUp: 'Bản dịch mẫu: "Trước tiên tôi kiểm tra tầng phần cứng: đo nguồn 3.3V và thông mạch GND bằng đồng hồ vạn năng, xác nhận có trở pull-up ngoài 4.7kΩ trên SDA/SCL. Tiếp theo chạy I2C scanner và bắt sóng bằng Logic Analyzer xem Slave trả ACK hay NACK hoặc có bị kẹt SDA mức thấp không. Cuối cùng đối chiếu lại dịch địa chỉ 7-bit và cấu hình GPIO Open-Drain trong thanh ghi."'
    },
    {
      id: 'iv-46', cat: 'Phỏng vấn Tiếng Anh Kỹ thuật', level: 'Junior', stage: 'E4',
      q: '[EN Interview] "How do you prevent race conditions and priority inversion in a FreeRTOS project?"',
      enAnswer: 'To prevent race conditions on shared hardware buses like I2C or SPI, I wrap the driver calls with a FreeRTOS Mutex rather than a binary semaphore. A Mutex provides priority inheritance, which prevents priority inversion when a high-priority task waits on a low-priority task. For passing data from an ISR to a task, I use lock-free ring buffers or FromISR queue and task notification APIs.',
      answer: 'Nhấn mạnh 3 từ khóa vàng nhà tuyển dụng tìm kiếm: **`Mutex`**, **`priority inheritance`**, và **`FromISR` / `task notification`**.',
      followUp: 'Bản dịch mẫu: "Để tránh race condition trên bus dùng chung như I2C/SPI, tôi bọc lời gọi driver bằng FreeRTOS Mutex thay vì binary semaphore. Mutex có cơ chế kế thừa ưu tiên giúp ngăn priority inversion khi task ưu tiên cao chờ task ưu tiên thấp. Để truyền dữ liệu từ ISR sang task, tôi dùng ring buffer hoặc các API FromISR và task notification."'
    },
    {
      id: 'iv-47', cat: 'Phỏng vấn Tiếng Anh Kỹ thuật', level: 'Junior', stage: 'E3',
      q: '[EN Interview] "Describe a hardware or firmware project you built from scratch and the toughest bug you solved."',
      enAnswer: 'I designed a custom 4-layer STM32F4 board in Altium Designer with a dedicated solid ground plane on layer 2 and built FreeRTOS firmware with DMA UART ring buffering. The toughest bug was a random HardFault under heavy load. By decoding the stacked PC and CFSR registers with addr2line, I traced it to a task stack overflow and fixed it by increasing the stack depth and monitoring high-water marks.',
      answer: 'Trả lời theo công thức **STAR** (Tình huống → Việc làm → Lỗi khó nhất → Cách giải quyết định lượng). Bạn có thể thay bằng chính Đồ án 4, 5, 6 hoặc 7 bạn đã tự làm!',
      followUp: 'Bản dịch mẫu: "Tôi đã tự thiết kế bo STM32F4 4 lớp trên Altium với mặt GND đặc ở lớp 2 và viết firmware FreeRTOS dùng DMA UART ring buffer. Lỗi khó nhất là HardFault ngẫu nhiên khi chạy tải nặng. Nhờ giải mã thanh ghi PC và CFSR bằng addr2line, tôi truy ra lỗi tràn Stack của Task và xử lý dứt điểm bằng cách tăng Stack kèm theo dõi high-water mark."'
    },
    {
      id: 'iv-48', cat: 'Phỏng vấn Tiếng Anh Kỹ thuật', level: 'Middle–Senior', stage: 'B2',
      q: '[EN Interview] "What is the role of the Device Tree in Embedded Linux, and how does the kernel match it to a driver?"',
      enAnswer: 'The Device Tree is a data structure that describes the board hardware—such as memory regions, buses, GPIOs, and interrupts—separately from the Linux kernel source code. During boot, U-Boot passes the compiled DTB to the kernel. The kernel parses each node and matches its compatible string against the of_device_id table in registered platform drivers; once matched, the kernel invokes the driver probe function.',
      answer: 'Nêu rõ 4 từ khóa cốt lõi: **`hardware description separate from kernel`**, **`DTB`**, **`compatible string`**, **`of_device_id → probe()`**.',
      followUp: 'Bản dịch mẫu: "Device Tree là cấu trúc dữ liệu mô tả phần cứng bo mạch — như vùng nhớ, bus, GPIO, ngắt — tách biệt khỏi mã nguồn Linux Kernel. Lúc khởi động, U-Boot truyền file DTB đã biên dịch sang Kernel. Kernel phân tích từng nút và khớp chuỗi compatible với bảng of_device_id trong các platform driver đã đăng ký; khi khớp, Kernel gọi hàm probe của driver."'
    }
  ];

  // === 8 SỔ TAY TÀI LIỆU LÝ THUYẾT TỔNG HỢP (ENGINEERING HANDBOOKS) ===
  const THEORY_HANDBOOKS = [
    {
      id: 'hb-01', stage: 'E1', badge: 'Điện tử Lõi',
      title: 'Sổ tay 1: Điện tử Phần cứng & Tính toán Linh kiện Thực chiến',
      summary: 'Tóm gọn toàn bộ công thức mạch phân áp, lọc RC, chọn tụ Decoupling, nguồn LDO/Buck và đóng cắt MOSFET dùng hàng ngày khi vẽ mạch.',
      lessonIds: ['e1-l1', 'e1-l2', 'e1-l3', 'e1-l4', 'e1-l7', 'e1-l8'],
      tableHeaders: ['Chủ đề / Công thức', 'Quy tắc chọn chuẩn kỹ sư', 'Lỗi chí tử cần tránh'],
      tableRows: [
        ['Cầu phân áp đo ADC', '`Vout = Vin × R2/(R1+R2)`, chọn `R2 = 10kΩ`, tổng trở `20k–60kΩ`', 'Tuyệt đối không dùng cấp nguồn IC; tránh R > 100kΩ làm sai số ADC'],
        ['Trở hạn dòng LED 3.3V', '`R = (3.3 − Vf) / I` → chọn `330Ω – 1kΩ` (2–5mA đã rất sáng)', 'Dùng trở quá nhỏ làm quá dòng chân GPIO STM32 (tối đa ~20mA)'],
        ['Tụ lọc nguồn IC', '1 tụ gốm **100nF X7R** sát từng cặp VDD/VSS + 1 tụ Bulk **10–47µF**', 'Đặt tụ 100nF xa chân chip > 5mm làm mất tác dụng lọc cao tần'],
        ['Đóng cắt tải lớn (Relay/Motor)', 'N-MOSFET **Logic-Level** (`AO3400`/`IRLZ44N`) + trở Gate `100Ω` + Pull-down `10kΩ` + **Diode Flyback**', 'Dùng `IRF540N` ở 3.3V (chưa mở bão hòa → nóng cháy!) hoặc quên Flyback'],
        ['Chọn nguồn LDO vs Buck', 'LDO khi `P = (Vin−Vout)×I < 0.5W` (5V→3.3V); Buck khi `12V/24V→3.3V/5V` hoặc dòng > 500mA', 'Cắm 12V/24V vào AMS1117 dòng 500mA đốt 4–10W bốc khói ngay!']
      ]
    },
    {
      id: 'hb-02', stage: 'E1', badge: 'C Nhúng',
      title: 'Sổ tay 2: C Nhúng Chuẩn Thanh Ghi, Con trỏ & Bản đồ Bộ nhớ',
      summary: 'Mọi quy tắc Bitwise, `volatile`, `static`, `const`, Struct Padding/Endianness và quản lý Flash/RAM để viết C không dính bug ngầm.',
      lessonIds: ['e1-l5', 'e1-l6', 'e1-l9', 'e1-l10'],
      tableHeaders: ['Khái niệm', 'Cú pháp / Quy tắc chuẩn', 'Ghi nhớ cốt lõi'],
      tableRows: [
        ['Kiểu dữ liệu cố định', '`uint8_t`, `int16_t`, `uint32_t` từ `<stdint.h>`', 'Không dùng `int`/`long` mơ hồ khi làm việc với thanh ghi & gói tin'],
        ['5 Phép Bitwise vàng', 'Set `|= (1U<<n)` · Clear `&= ~(1U<<n)` · Toggle `^= (1U<<n)` · Field `(r & ~(m<<p)) | (v<<p)`', 'Luôn dùng hậu tố `U` (`1U`, `0x3U`) tránh dịch bit trên số có dấu'],
        ['Thanh ghi Memory-Mapped', '`#define REG (*(volatile uint32_t *)0x4001080C)`', 'Thiếu `volatile` → bật tối ưu `-O2` compiler xóa mất vòng chờ cờ!'],
        ['Phân vùng Flash vs RAM', 'Flash: `.text`, `.rodata` (`const`) | RAM: `.data`, `.bss`, `Heap ↑`, `Stack ↓`', 'Đẩy bảng hằng/font lên Flash bằng `const`; tránh khai báo mảng to trên Stack'],
        ['Đóng gói nhị phân', 'Serialize thủ công bằng `<<`/`>>` + kiểm tra CRC16/CRC8', 'Tránh ép kiểu trực tiếp `struct` khi truyền qua UART/CAN/BLE (lỗi Padding & Endian)']
      ]
    },
    {
      id: 'hb-03', stage: 'E2', badge: 'STM32 Bare-metal',
      title: 'Sổ tay 3: Kiến trúc ARM Cortex-M, Clock Tree, GPIO, Timer & NVIC',
      summary: 'Tóm tắt thanh ghi lõi của ARM Cortex-M / STM32 từ lúc bật nguồn đến điều khiển ngoại vi thuần thanh ghi.',
      lessonIds: ['e2-l1', 'e2-l2', 'e2-l3', 'e2-l4', 'e2-l5', 'e2-l7'],
      tableHeaders: ['Khối phần cứng', 'Thanh ghi / Công thức trọng tâm', 'Lưu ý hay quên nhất'],
      tableRows: [
        ['Boot & Vector Table', '`0x08000000` = MSP · `0x08000004` = `Reset_Handler`', '`startup.s` copy `.data` & xóa `.bss` rồi mới vào `main()`'],
        ['Clock Tree (RCC)', 'Bật `RCC->AHB/APB ENR` TRƯỚC khi chạm bất kỳ ngoại vi nào', 'Tăng SYSCLK phải tăng `FLASH->ACR` Wait States trước; APB Prescaler ≠ 1 → Timer ×2!'],
        ['GPIO Thuần Thanh Ghi', '`MODER` (2-bit/chân), `IDR` (đọc), **`BSRR`** (Set `[15:0]` / Reset `[31:16]` nguyên tử)', 'Dùng `BSRR` thay vì `ODR |=` để an toàn 100% với ngắt ISR'],
        ['Timer & PWM', '`f_PWM = f_TIM / ((PSC+1)(ARR+1))` · `Duty = CCR / (ARR+1)`', 'TIM1/TIM8 nhớ bật `BDTR->MOE`; bật `ARPE` & `OCxPE` cho PWM mượt'],
        ['Ngắt NVIC & EXTI', 'Số Priority nhỏ = ưu tiên CAO · Xóa cờ EXTI: `EXTI->PR = (1U << pin);`', 'ISR siêu ngắn, cấm `HAL_Delay()` / `printf()`; ưu tiên gọi FreeRTOS ≥ 5']
      ]
    },
    {
      id: 'hb-04', stage: 'E2', badge: 'Giao tiếp & Debug',
      title: 'Sổ tay 4: So sánh & Gỡ lỗi 4 Chuẩn Giao tiếp (UART · I2C · SPI · CAN)',
      summary: 'Bảng đối chiếu nhanh dây nối, khung truyền, lỗi hay gặp và quy tắc soi sóng bằng Logic Analyzer (PulseView).',
      lessonIds: ['e2-l6', 'e2-l8', 'e2-l9', 'e2-l10', 'e2-l11'],
      tableHeaders: ['Chuẩn', 'Dây & Đặc trưng vật lý', 'Cách code chuẩn & Debug trên PulseView'],
      tableRows: [
        ['UART / RS485', 'TX ↔ RX + GND (RS485 dùng vi sai A/B + chân DE/RE xa 1.2km)', 'Nhận bằng **DMA Circular + IDLE Line + Ring Buffer**; sai chữ rác → kiểm tra Baudrate & PCLK'],
        ['I2C', '2 dây **Open-Drain** SDA, SCL + trở kéo lên ngoài `4.7kΩ` (100k) / `2.2kΩ` (400k)', 'HAL STM32 cần `addr << 1`; chạy I2C Scanner trước; treo SDA=0 → phát **9 xung SCL**'],
        ['SPI', '4 dây SCK, MOSI, MISO, CS (Full-Duplex 10–40MHz)', 'Kiểm tra đúng **Mode 0..3** (CPOL/CPHA); chờ cờ **`BSY == 0`** trước khi kéo CS lên 1'],
        ['CAN 2.0 / CAN-FD', 'Cặp vi sai CAN_H/CAN_L + **2 trở 120Ω ở 2 đầu mút** (đo tắt nguồn = 60Ω)', 'ID nhỏ ưu tiên cao; bắt buộc cấu hình **Filter Bank** trên STM32; test 1 board dùng Loopback']
      ]
    },
    {
      id: 'hb-05', stage: 'E3', badge: 'Thiết kế PCB',
      title: 'Sổ tay 5: Checklist Thiết kế PCB 2–4 Lớp (KiCad & Altium) & Bring-up',
      summary: 'Tất cả quy tắc đi dây IPC-2221, Stackup 4 lớp chuẩn EMI, xuất hồ sơ PCBA và quy trình đóng điện an toàn.',
      lessonIds: ['e3-l1', 'e3-l2', 'e3-l3', 'e3-l4', 'e3-l5', 'e3-l6', 'e3-l7', 'e3-l8'],
      tableHeaders: ['Hạng mục PCB', 'Tiêu chuẩn áp dụng', 'Kiểm tra trước khi đặt xưởng'],
      tableRows: [
        ['Hệ tối thiểu STM32', 'USB-C 2 trở 5.1kΩ độc lập · VDDA có lọc · BOOT0 kéo 10kΩ GND · SWD 5 pin', 'Chạy ERC 0 lỗi; đối chiếu AN2586 / AN4488 chính hãng ST'],
        ['Độ rộng dây (Đồng 1oz)', 'Tín hiệu: `0.2–0.25mm` · Nguồn MCU: `0.5–0.8mm` · Công suất 2A: `1.2–1.5mm`', 'Via dòng lớn dùng 2–3 Via song song; tránh bẻ góc 90°'],
        ['Stackup 4 lớp chuẩn', '`L1: Signal` · `L2: Solid GND` · `L3: Power` · `L4: Signal`', 'Không cắt rãnh trên L2 GND dưới dây tín hiệu nhanh / USB 90Ω'],
        ['Xuất PCBA JLCPCB', 'Gerber + Drill `.zip`, `BOM.csv` (mã LCSC), `CPL.csv` (Pick & Place)', 'Soi 100% dấu chấm chân 1 IC & cực Diode trên **3D Preview** trước khi đặt!'],
        ['Bring-up 4 bước', '1. Cold test đo R(VCC-GND) → 2. Cấp nguồn giới hạn dòng → 3. Đo áp → 4. Nạp SWD', 'Hàn & đo kiểm khối nguồn ra chuẩn 3.3V TRƯỚC khi hàn chip MCU!']
      ]
    },
    {
      id: 'hb-06', stage: 'E4', badge: 'FreeRTOS & Kiến trúc',
      title: 'Sổ tay 6: Kiến trúc 4 Tầng, FreeRTOS & Quản trị Firmware',
      summary: 'Tra cứu nhanh API FreeRTOS, chọn đúng công cụ đồng bộ, quản lý Stack/Heap và lệnh ARM-GCC.',
      lessonIds: ['e4-l1', 'e4-l2', 'e4-l3', 'e4-l4', 'e4-l5', 'e4-l6'],
      tableHeaders: ['Tình huống', 'Giải pháp chuẩn', 'Bẫy cần tránh'],
      tableRows: [
        ['Phân tầng mã nguồn', '`HAL → Driver → Middleware → App` + Máy trạng thái FSM', 'Cấm tầng Driver `#include` ngược lên tầng App'],
        ['Đánh thức từ ISR', '`vTaskNotifyGiveFromISR()` + `portYIELD_FROM_ISR()`', 'Cấm gọi API thường (không có `FromISR`) hoặc Mutex trong ngắt'],
        ['Khóa tài nguyên chung', '`xSemaphoreCreateMutex()` + khóa theo 1 thứ tự (Lock Ordering)', 'Không dùng Binary Semaphore bảo vệ Bus (dính Priority Inversion!)'],
        ['Chu kỳ chính xác & Stack', '`vTaskDelayUntil()` · `uxTaskGetStackHighWaterMark()` · `heap_4.c`', 'Nhớ `usStackDepth` trên ARM32 tính bằng **Words (×4 byte)**'],
        ['ARM-GCC & Unit Test', '`arm-none-eabi-size`, `nm --size-sort -r`, `objdump -d -S` + Unity Test trên PC', 'Tắt sạch debug log ở bản Release bằng macro `LOG_LEVEL`']
      ]
    },
    {
      id: 'hb-07', stage: 'E5', badge: 'OTA · Pin · HardFault',
      title: 'Sổ tay 7: ESP-IDF, Custom Bootloader, Low-Power µA & Truy vết HardFault',
      summary: 'Kiến thức làm sản phẩm thật: Wi-Fi/BLE ổn định, cập nhật từ xa OTA an toàn, chạy pin nhiều tháng và giải phẫu crash.',
      lessonIds: ['e5-l1', 'e5-l2', 'e5-l3', 'e5-l4', 'e5-l5'],
      tableHeaders: ['Kỹ thuật sản phẩm', 'Cấu trúc / Lệnh chuẩn', 'Lưu ý sống còn'],
      tableRows: [
        ['ESP32 ESP-IDF', '`esp_event_loop`, NVS Flash, Wi-Fi Exponential Backoff, MQTTS TLS, OTA A/B', 'Không reconnect Wi-Fi liên tục trong `while(1)`; tăng ATT MTU cho BLE > 20B'],
        ['Bootloader STM32', 'Kiểm tra MSP + CRC32 → tắt IRQ/SysTick → `SCB->VTOR = APP` → `__set_MSP` → Jump', 'Kiểm tra `SystemInit()` trong App không ghi đè ngược `VTOR` về 0!'],
        ['Low-Power & Watchdog', 'Stop Mode (~20µA giữ RAM), chân thừa → Analog Input, IWDG nạp ở vòng chính', 'Cấm nạp IWDG trong `SysTick_Handler`; cắt LED nguồn 5mA khi ngủ!'],
        ['Giải phẫu HardFault', 'Kiểm tra `TST LR, #4` (MSP vs PSP) → đọc `PC = sp[6]`, `CFSR`, `BFAR` → `addr2line`', 'Biên dịch giữ file `.elf` có `-g` cho mỗi bản release để tra ngược crash!']
      ]
    },
    {
      id: 'hb-08', stage: 'B2', badge: 'Hướng B · Linux & Auto',
      title: 'Sổ tay 8: Embedded Linux, Kernel Driver, Yocto & Automotive',
      summary: 'Toàn cảnh kỹ sư Nhúng cấp cao Hướng B: từ U-Boot, Device Tree, Linux Driver đến Yocto, OTA A/B và AUTOSAR/UDS.',
      lessonIds: ['b2-l1', 'b2-l2', 'b2-l3', 'b2-l4', 'b2-l5', 'b2-l6', 'b2-l7', 'b2-l8', 'b2-l9', 'b2-l10', 'b2-l11', 'b2-l12'],
      tableHeaders: ['Mảng Hướng B', 'Công cụ / API cốt lõi', 'Câu thần chú thực chiến'],
      tableRows: [
        ['4 Trụ cột Linux', 'Cross-GCC · U-Boot (`bootcmd`/`bootargs`) · Kernel + `.dtb` · RootFS', 'Phát triển nhanh dùng U-Boot TFTP + NFS thay vì rút cắm thẻ SD liên tục'],
        ['Device Tree & Driver', '`compatible` + `status = "okay"` · `devm_gpiod_get` · `devm_request_threaded_irq`', 'User↔Kernel BẮT BUỘC `copy_from_user`/`copy_to_user`; I2C/SPI phải chạy trong Threaded IRQ'],
        ['Buildroot / Yocto / OTA', 'Buildroot (nhanh) · Yocto (`meta-*`, `.bb`, `.bbappend`) · `systemd` · RAUC/Mender A/B', 'RootFS Read-Only + `/data` riêng chống hỏng thẻ khi rút điện đột ngột'],
        ['Gỡ lỗi Linux', '`dmesg -w` · `strace -f` · `gdbserver` · `valgrind` / ASan', 'Lỗi thiếu file/quyền → `strace` tìm ra trong 10 giây không cần mã nguồn!'],
        ['Automotive', 'CAN-FD · SocketCAN (`vcan0`) · UDS (`0x22`→`0x62`, `0x7F`) · MISRA-C · AUTOSAR', 'Luôn dùng `cppcheck --addon=misra`; hiểu rõ tầng `SWC → RTE → BSW/MCAL`']
      ]
    }
  ];

  window.LexiApp.EMBEDDED_INTERVIEW_KIT = {
    questions: INTERVIEW_QUESTIONS,
    handbooks: THEORY_HANDBOOKS
  };
})();
