window.LexiApp = window.LexiApp || {};

/* Bản mở rộng v24:
 * - +40 câu Quiz thực chiến (q61..q100 -> tổng 100 câu Quiz)
 * - +6 Sổ tay Lý thuyết Trọng tâm định hướng (hb-09..hb-14 -> tổng 14 Sổ tay)
 * - +10 Bài tập Lập trình Đa dạng chuyên sâu (lab-25..lab-34 -> tổng 34 Bài Code tay)
 */
(function () {
  const data = window.LexiApp.EMBEDDED_DATA;
  const labs = window.LexiApp.EMBEDDED_CODING_LABS;
  const ivKit = window.LexiApp.EMBEDDED_INTERVIEW_KIT;
  if (!data || !labs || !ivKit) return;

  // =========================================================================
  // 1. +40 CÂU QUIZ THỰC CHIẾN (q61 -> q100, TỔNG 100 CÂU)
  // =========================================================================
  const V24_QUIZZES = [
    // --- E1 (+7 -> tổng 18 câu E1) ---
    {
      id: 'q61', stage: 'E1',
      q: 'Một điện trở 100Ω chịu dòng DC 0.1A chạy qua liên tục. Công suất tỏa nhiệt trên điện trở là bao nhiêu, và nên chọn loại công suất tối thiểu nào?',
      opts: ['0.1W → chọn 1/8W (0.125W)', '1.0W → chọn tối thiểu 2W để dư an toàn nhiệt', '10W → chọn 10W', '0.01W → chọn SMD 0402'],
      ans: 1,
      exp: 'Công suất P = I² × R = 0.1² × 100 = 1.0W. Trong thiết kế phần cứng luôn chọn mức công suất định mức ≥ 2× công suất thật (derating 50%) → tối thiểu 2W!'
    },
    {
      id: 'q62', stage: 'E1',
      q: 'Mạch chống dội nút nhấn RC dùng R = 10kΩ và C = 1µF. Hằng số thời gian τ = R × C bằng bao nhiêu?',
      opts: ['1 ms', '10 ms', '100 ms', '1 giây'],
      ans: 1,
      exp: 'τ = 10,000 Ω × 1×10⁻⁶ F = 0.01 s = 10 ms — vừa khéo lọc sạch nhiễu dội tiếp điểm cơ khí (thường kéo dài 5–15 ms).'
    },
    {
      id: 'q63', stage: 'E1',
      q: 'Khi chọn N-MOSFET kích trực tiếp từ chân GPIO 3.3V của STM32/ESP32, thông số nào trên Datasheet quyết định MOSFET có mở bão hòa hoàn toàn (không nóng cháy) ở 3.3V không?',
      opts: [
        'Chỉ cần `V_GS(th) < 3.3V` là đủ',
        'Giá trị `R_DS(on)` phải được nhà sản xuất cam kết cụ thể tại `V_GS = 2.5V` hoặc `3.0V` (Logic-Level MOSFET)',
        'Điện áp ngược `V_DS` càng cao càng dễ mở ở 3.3V',
        'Kích thước vỏ TO-220 luôn mở tốt ở 3.3V'
      ],
      ans: 1,
      exp: '`V_GS(th)` chỉ là ngưỡng MOSFET mới bắt đầu hé dẫn vài trăm µA! Muốn dẫn mạnh không nóng ở 3.3V bắt buộc tra bảng `R_DS(on)` tại `V_GS ≤ 3.3V` (ví dụ AO3400, IRLZ44N).'
    },
    {
      id: 'q64', stage: 'E1',
      q: 'Trong C, đoạn code `uint8_t a = 5; int8_t b = -10; if (a > b)` trên ARM 32-bit kết quả đúng hay sai, và lỗi ẩn nằm ở đâu?',
      opts: [
        'Sai vì `a` không thể so sánh với `b`',
        'Đúng (`5 > -10`) vì cả hai được nâng lên `int` có dấu; nhưng nếu là `uint32_t a = 5; int32_t b = -10;` thì `b` bị ép sang `uint32_t` thành số khổng lồ (~4 tỷ) khiến `a > b` thành SAI!',
        'Luôn luôn sai trong mọi trường hợp',
        'Trình biên dịch báo lỗi không dịch được'
      ],
      ans: 1,
      exp: 'Integer Promotion & Usual Arithmetic Conversions trong C là bẫy kinh điển: so sánh `uint32_t` với `int32_t` âm sẽ ép số âm sang unsigned (`0xFFFFFFF6`), gây bug logic cực khó tìm! Luôn bật `-Wsign-compare`.'
    },
    {
      id: 'q65', stage: 'E1',
      q: 'Cho hàm `void process(uint8_t buf[64])`. Bên trong hàm `process()`, giá trị của `sizeof(buf)` trên ARM Cortex-M 32-bit bằng bao nhiêu?',
      opts: ['64 byte', '1 byte', '4 byte (kích thước của 1 con trỏ!)', '8 byte'],
      ans: 2,
      exp: 'Trong C, tham số mảng truyền vào hàm bị suy biến (Array Decay) thành con trỏ `uint8_t *buf`. Do đó `sizeof(buf)` luôn là 4 byte trên MCU 32-bit — luôn phải truyền kèm `size_t len`!'
    },
    {
      id: 'q66', stage: 'E1',
      q: 'Một nút nhấn nối giữa chân GPIO và GND, chân GPIO bật Pull-Up nội (hoặc kéo trở 10kΩ lên 3.3V). Khi người dùng NHẤN nút, mức logic đọc từ thanh ghi `IDR` là gì?',
      opts: ['Mức cao (1 / 3.3V)', 'Mức thấp (0 / 0V — Active-Low)', 'Trôi lơ lửng (Floating)', 'Dao động ngẫu nhiên'],
      ans: 1,
      exp: 'Nhả nút → trở kéo lên giữ chân ở mức 1 (3.3V). Nhấn nút → công tắc nối tắt chân xuống GND → mức 0 (Active-Low). Không bao giờ để chân input nút nhấn thả nổi (Floating)!'
    },
    {
      id: 'q67', stage: 'E1',
      q: 'Tại sao khi viết macro trong C nhúng ta phải bọc ngoặc cẩn thận `#define BIT_MASK(n) (1U << (n))` thay vì `#define BIT_MASK(n) 1 << n`?',
      opts: [
        'Để code đẹp mắt hơn',
        'Vì phép thay thế văn bản tiền xử lý có thể sai thứ tự ưu tiên toán tử (vd `BIT_MASK(2 + 1)` thành `1 << 2 + 1` hoặc bị tràn bit dấu)',
        'Vì trình biên dịch ARM không cho dùng macro thiếu ngoặc',
        'Để tiết kiệm Flash'
      ],
      ans: 1,
      exp: 'Macro chỉ thay chuỗi thô trước khi biên dịch. Thiếu ngoặc khiến biểu thức `a + b` hay `~BIT_MASK(n)` tính sai thứ tự toán tử; thiếu `U` gây Undefined Behavior khi `n = 31`.'
    },

    // --- E2 (+8 -> tổng 22 câu E2) ---
    {
      id: 'q68', stage: 'E2',
      q: 'So sánh chế độ chân GPIO Output `Push-Pull` và `Open-Drain`: tại sao bus I2C BẮT BUỘC phải dùng `Open-Drain`?',
      opts: [
        'Open-Drain chạy nhanh hơn Push-Pull 10 lần',
        'Vì nhiều thiết bị cùng nối chung 1 dây SDA/SCL — nếu dùng Push-Pull, 1 IC kéo lên 3.3V trong khi IC khác kéo xuống GND sẽ gây ngắn mạch cháy chân chip!',
        'Vì Push-Pull không xuất được mức 0V',
        'Vì Open-Drain không cần dây GND'
      ],
      ans: 1,
      exp: 'Open-Drain chỉ chủ động kéo dây xuống GND (mức 0) và nhả nổi (trở Pull-up kéo lên 1), nhờ đó hỗ trợ Wired-AND, Clock Stretching và chống chập nguồn giữa các IC.'
    },
    {
      id: 'q69', stage: 'E2',
      q: 'Khi đo tín hiệu cảm biến có trở kháng nguồn cao (ví dụ cầu phân áp 100kΩ/100kΩ) bằng ADC STM32, kết quả đo bị tụt áp hoặc nhiễu nặng. Nguyên nhân & cách sửa đúng là gì?',
      opts: [
        'Giảm thời gian lấy mẫu (Sampling Time) xuống mức nhỏ nhất',
        'Tụ lấy mẫu nội `C_ADC` chưa kịp nạp đầy qua điện trở nguồn lớn → tăng Sampling Time tối đa, thêm tụ 100nF tại chân ADC hoặc dùng Op-Amp đệm (Voltage Follower)',
        'Đổi chân ADC sang Open-Drain',
        'Tăng tần số clock ADC lên 100MHz'
      ],
      ans: 1,
      exp: 'Mạch Sample-and-Hold trong ADC cần nạp tụ nội `C_ADC` qua tổng trở nguồn `R_AIN`. Trở nguồn lớn đòi hỏi tăng `SMPx` (Sampling Time) và/hoặc tụ đệm `100nF` sát chân MCU.'
    },
    {
      id: 'q70', stage: 'E2',
      q: 'Kỹ thuật DMA Double-Buffer (Ping-Pong) bằng ngắt `Half-Transfer (HT)` và `Transfer-Complete (TC)` dùng để giải quyết vấn đề gì?',
      opts: [
        'Giảm một nửa điện áp nuôi chip',
        'Cho phép CPU xử lý an toàn nửa mảng đã đầy trong khi DMA đồng thời ghi dữ liệu mới vào nửa mảng còn lại — không mất mẫu, không bị ghi đè!',
        'Ép tốc độ UART lên gấp đôi',
        'Tự động sửa lỗi CRC'
      ],
      ans: 1,
      exp: 'Khi ngắt `HT` nổ, CPU xử lý `buf[0 .. N/2-1]` trong lúc DMA đang đổ tiếp vào `buf[N/2 .. N-1]`; khi `TC` nổ thì đảo ngược. Chuẩn mực cho Audio, ADC tốc độ cao và UART stream!'
    },
    {
      id: 'q71', stage: 'E2',
      q: 'Trong giao tiếp SPI, chế độ `Mode 0 (CPOL=0, CPHA=0)` có nghĩa là gì?',
      opts: [
        'Clock rảnh ở mức CAO, lấy mẫu dữ liệu ở cạnh xuống',
        'Clock rảnh ở mức THẤP (0), lấy mẫu (đọc) dữ liệu ở cạnh đầu tiên (cạnh lên) và đổi dữ liệu ở cạnh xuống',
        'Không dùng dây Clock SCK',
        'Truyền 2 dây như I2C'
      ],
      ans: 1,
      exp: '`CPOL=0` → SCK ở mức 0 khi nghỉ; `CPHA=0` → chốt/đọc dữ liệu tại cạnh xung đầu tiên (cạnh lên 0→1). Luôn đối chiếu hình Timing Diagram trên Datasheet IC Slave!'
    },
    {
      id: 'q72', stage: 'E2',
      q: 'Khi tăng xung nhịp hệ thống `SYSCLK` của STM32F4 từ 16MHz (HSI) lên 168MHz (PLL), thanh ghi nào BẮT BUỘC phải cấu hình TRƯỚC khi chuyển sang PLL nếu không chip sẽ treo/HardFault ngay?',
      opts: [
        'GPIOA->MODER',
        'FLASH->ACR (tăng số chu kỳ chờ Flash Wait States / Latency, ví dụ 5 WS ở 168MHz @ 3.3V)',
        'TIM2->ARR',
        'USART1->BRR'
      ],
      ans: 1,
      exp: 'Bộ nhớ Flash có tốc độ truy xuất vật lý chậm hơn lõi CPU 168MHz. Phải tăng `FLASH_ACR_LATENCY` (Wait States) TRƯỚC khi nâng xung PLL để CPU không đọc sai mã lệnh!'
    },
    {
      id: 'q73', stage: 'E2',
      q: 'Tính năng `Clock Stretching` trong giao thức I2C hoạt động như thế nào?',
      opts: [
        'Master tự ý tăng tốc độ SCL lên 10MHz',
        'Slave tạm thời giữ chặt đường SCL ở mức THẤP (0) để bảo Master chờ cho tới khi Slave xử lý xong dữ liệu rồi mới nhả SCL',
        'Ngắt nguồn IC Slave giữa chừng',
        'Đổi địa chỉ 7-bit thành 10-bit'
      ],
      ans: 1,
      exp: 'Vì SCL là đường Open-Drain, Slave có thể kéo SCL = 0 để "phanh" Master lại. Nếu tự viết I2C Bit-banging mà không đọc kiểm tra chân SCL đã thực sự lên 1 chưa sẽ lỗi với cảm biến có Clock Stretching!'
    },
    {
      id: 'q74', stage: 'E2',
      q: 'Trên STM32, Timer có chế độ phần cứng `Encoder Interface Mode`. Ưu điểm lớn nhất của nó so với việc dùng ngắt ngoài EXTI đếm xung Encoder là gì?',
      opts: [
        'Không cần nối dây Encoder',
        'Phần cứng Timer tự động đếm tăng/giảm theo chiều quay và lọc nhiễu ở tốc độ cực cao mà hoàn toàn KHÔNG tốn chu kỳ CPU ngắt từng xung!',
        'Biến Encoder thành cảm biến nhiệt độ',
        'Chỉ đọc được tốc độ chậm dưới 10Hz'
      ],
      ans: 1,
      exp: 'Động cơ quay 6000 vòng/phút với Encoder 1000 xung tạo 100.000 ngắt/giây làm nghẽn CPU nếu dùng EXTI. Hardware Encoder Mode tự cập nhật `TIMx->CNT` không tốn 1% CPU nào!'
    },
    {
      id: 'q75', stage: 'E2',
      q: 'Trong NVIC của ARM Cortex-M, khi Ngắt A (`Preempt = 2, Sub = 0`) đang chạy và Ngắt B (`Preempt = 2, Sub = 1`) xảy ra cùng lúc, điều gì diễn ra?',
      opts: [
        'Ngắt B lập tức cắt ngang Ngắt A',
        'Ngắt B KHÔNG cắt ngang được Ngắt A vì có cùng mức Preemption Priority; nó chờ A chạy xong mới vào (Sub-priority chỉ phân thắng bại khi cả hai cùng đang chờ Pending một lúc)',
        'Ngắt B bị hủy vĩnh viễn',
        'Chip tự Reset'
      ],
      ans: 1,
      exp: 'Chỉ ngắt có `Preemption Priority` NHỎ HƠN HẲN mới được phép lồng ngắt (preempt). Trên FreeRTOS, thường cấu hình `NVIC_PRIORITYGROUP_4` (4 bit Preempt, 0 bit Sub) cho đơn giản và rõ ràng.'
    },

    // --- E3 (+7 -> tổng 17 câu E3) ---
    {
      id: 'q76', stage: 'E3',
      q: 'Tại sao tụ Decoupling `100nF` phải đặt CÀNG SÁT chân `VDD/VSS` của MCU càng tốt và dùng đường mạch ngắn, to?',
      opts: [
        'Để tiết kiệm diện tích bo mạch cho đẹp',
        'Để giảm tối đa độ tự cảm ký sinh (ESL / Loop Inductance) của vòng dòng điện cao tần khi lõi số chuyển mạch ở hàng chục MHz',
        'Vì tụ 100nF không chịu được dây dài quá 1cm do điện trở DC',
        'Để tăng điện áp VDD lên 5V'
      ],
      ans: 1,
      exp: 'Ở tần số chuyển mạch nhanh (rise time vài ns), cảm kháng `X_L = 2πfL` của dây đồng dài sẽ chặn dòng xung tức thời từ tụ → gây sụt áp cục bộ (Ground Bounce / VDD droop) làm MCU reset ngẫu nhiên.'
    },
    {
      id: 'q77', stage: 'E3',
      q: 'Dòng điện quay về (Return Current) của một đường tín hiệu tốc độ cao (SPI 20MHz, USB, Clock) chạy trên lớp `L1` của PCB 4 lớp sẽ đi theo đường nào?',
      opts: [
        'Đi theo đường ngắn nhất theo hình học thẳng tới cực âm nguồn',
        'Chạy tập trung ngay bên dưới đường tín hiệu trên mặt phẳng `L2 Solid GND` để có trở kháng vòng (Loop Inductance) nhỏ nhất!',
        'Đi qua lớp lụa Silkscreen',
        'Không có dòng quay về'
      ],
      ans: 1,
      exp: 'Dòng cao tần luôn đi theo đường có trở kháng (chủ yếu là cảm kháng) NHỎ NHẤT — tức ngay sát dưới trace trên mặt GND liền mạch. Vì vậy TUYỆT ĐỐI không cắt rãnh trên mặt GND dưới đường tín hiệu nhanh!'
    },
    {
      id: 'q78', stage: 'E3',
      q: 'Thạch anh 8MHz có thông số Datasheet `C_L = 12pF` và điện dung ký sinh bo mạch `C_stray ≈ 4pF`. Giá trị 2 tụ tải đối xứng `C1 = C2` gắn hai bên thạch anh nên chọn khoảng bao nhiêu?',
      opts: ['100nF', '16pF (hoặc 15pF / 18pF chuẩn thương mại)', '1µF', '2pF'],
      ans: 1,
      exp: 'Công thức chuẩn: `C_L = (C1 × C2)/(C1 + C2) + C_stray = C/2 + C_stray` → `C = 2 × (C_L - C_stray) = 2 × (12 - 4) = 16pF` (chọn tụ gốm C0G/NP0 15pF hoặc 18pF).'
    },
    {
      id: 'q79', stage: 'E3',
      q: 'Khi vẽ cặp dây vi sai `USB D+ / D-` trên PCB 4 lớp, yêu cầu kỹ thuật quan trọng nhất là gì?',
      opts: [
        'Tách hai dây xa nhau ít nhất 10mm để khỏi nhiễu nhau',
        'Đi song song sát nhau với trở kháng vi sai chuẩn `90Ω`, cân bằng độ dài (Length Matching) và nằm trên mặt GND liền mạch',
        'Cho chạy dây càng mảnh càng tốt (0.05mm) vòng quanh mép board',
        'Nối tắt D+ với D- qua tụ 10µF'
      ],
      ans: 1,
      exp: 'USB yêu cầu cặp vi sai trở kháng `90Ω ±10%` (tính từ bảng Stackup của nhà máy PCB như JLCPCB JLC04161H), ít chuyển Via và có mặt tham chiếu GND liên tục bên dưới.'
    },
    {
      id: 'q80', stage: 'E3',
      q: 'Vị trí đặt Diode chống tĩnh điện ESD (TVS Array như USBLC6-2SC6) trên đường USB/RS485 sao cho bảo vệ hiệu quả nhất?',
      opts: [
        'Đặt ngay sát chân IC vi điều khiển, xa cổng cắm USB',
        'Đặt NGAY SÁT cổng kết nối ngoài (Connector), đường tín hiệu đi qua chân TVS trước rồi mới chạy vào MCU',
        'Đặt ở mặt sau ở góc bất kỳ trên board',
        'Mắc nối tiếp giữa VCC và dây tín hiệu'
      ],
      ans: 1,
      exp: 'Xung ESD lên tới 8kV–15kV có sườn lên < 1ns. Đặt TVS ngay cửa ngõ Connector giúp xả sạch xung ESD xuống GND trước khi nó kịp bức xạ nhiễu sang các dây khác trên PCB!'
    },
    {
      id: 'q81', stage: 'E3',
      q: 'Chức năng của `Thermal Relief` (chân hoa thị 4 nan) khi nối pad linh kiện xuyên lỗ/SMD vào vùng đồng lớn (`GND Copper Pour`) là gì?',
      opts: [
        'Giúp pad truyền được dòng điện 100A',
        'Giảm tốc độ tản nhiệt sang cả mảng đồng lớn lúc hàn, giúp mối hàn chảy thiếc đẹp không bị hàn lạnh (Cold Solder Joint)',
        'Trang trí PCB cho đẹp mắt',
        'Tăng điện trở cách điện'
      ],
      ans: 1,
      exp: 'Nếu nối đặc 100% pad linh kiện vào mặt đồng GND rộng, nhiệt mũi hàn bị hút đi hết gây khó hàn/hỏng linh kiện (riêng Via chuyển lớp dòng lớn hoặc pad tản nhiệt IC công suất thì nối đặc Direct Connect).'
    },
    {
      id: 'q82', stage: 'E3',
      q: 'Trên PCB, cùng một độ rộng dây đồng `1.0mm` và mức tăng nhiệt `ΔT = 10°C`, khi tăng độ dày lớp đồng từ `1oz (35µm)` lên `2oz (70µm)` thì khả năng chịu dòng thay đổi thế nào?',
      opts: [
        'Giảm một nửa',
        'Không đổi',
        'Tăng đáng kể (khoảng ~1.6× đến 1.8× lần dòng chịu tải) và giảm một nửa điện trở đường dây',
        'Cháy ngay lập tức'
      ],
      ans: 2,
      exp: 'Tiết diện đồng tăng gấp đôi giúp giảm một nửa điện trở `R` và tỏa nhiệt `I²R`, cho phép dẫn dòng công suất lớn hơn nhiều mà không phải vẽ dây quá to.'
    },

    // --- E4 (+6 -> tổng 15 câu E4) ---
    {
      id: 'q83', stage: 'E4',
      q: 'Trong FreeRTOS, nếu một Task viết vòng lặp `while(1) { poll_sensor(); }` mà KHÔNG gọi hàm nào gây trạng thái `Blocked` (như `vTaskDelay`, `xQueueReceive`), điều gì xảy ra với các Task có mức ưu tiên THẤP HƠN?',
      opts: [
        'Vẫn chạy bình thường nhờ Round-Robin',
        'Bị "chết đói" (Starvation) — KHÔNG BAO GIỜ được cấp CPU chạy, kể cả Idle Task (không giải phóng được bộ nhớ Task đã xóa)!',
        'Tự động được nâng mức ưu tiên lên cao nhất',
        'FreeRTOS tự xóa Task vòng lặp đó'
      ],
      ans: 1,
      exp: 'Bộ lập lịch ưu tiên (Preemptive Priority Scheduler) của FreeRTOS luôn chạy Task ở trạng thái `Ready` có ưu tiên CAO NHẤT. Mọi Task ưu tiên cao bắt buộc phải Block khi chờ sự kiện/thời gian!'
    },
    {
      id: 'q84', stage: 'E4',
      q: 'Khác biệt cốt lõi giữa `vTaskDelay(100)` và `vTaskDelayUntil(&lastWake, 100)` trong FreeRTOS là gì?',
      opts: [
        'Hai hàm hoàn toàn giống hệt nhau',
        '`vTaskDelay` trễ tương đối (từ lúc gọi xong thân hàm → bị trôi chu kỳ tích lũy); `vTaskDelayUntil` trễ theo mốc tuyệt đối giúp giữ tần số lấy mẫu/PID chính xác tuyệt đối!',
        '`vTaskDelayUntil` chỉ dùng được trong ngắt ISR',
        '`vTaskDelay` không nhường CPU cho Task khác'
      ],
      ans: 1,
      exp: 'Nếu thân Task chạy mất 12ms rồi gọi `vTaskDelay(100)`, chu kỳ thực tế thành 112ms! Với `vTaskDelayUntil`, chu kỳ luôn bám khít đúng 100ms (miễn thời gian xử lý < 100ms).'
    },
    {
      id: 'q85', stage: 'E4',
      q: 'Trong hàm Callback của `FreeRTOS Software Timer`, nguyên tắc sống còn nào TUYỆT ĐỐI không được vi phạm?',
      opts: [
        'Không được đọc biến toàn cục',
        'KHÔNG được gọi các hàm gây Block lâu (như `vTaskDelay()` hoặc `xQueueReceive()` với timeout > 0) vì tất cả Software Timer đều chạy chung trên 1 Daemon Task (`Tmr Svc`)!',
        'Không được dùng phép cộng trừ',
        'Phải gọi `vTaskStartScheduler()` bên trong Callback'
      ],
      ans: 1,
      exp: 'Nếu 1 Timer Callback bị Block, toàn bộ các Software Timer khác trong hệ thống bị đình trệ theo! Timer Callback phải cực ngắn và chỉ gửi Notify/Queue với `xTicksToWait = 0`.'
    },
    {
      id: 'q86', stage: 'E4',
      q: 'Khi truyền dữ liệu bằng `xQueueSend()` trong FreeRTOS, cơ chế mặc định của Queue là truyền theo giá trị (Copy by Value) hay truyền tham chiếu?',
      opts: [
        'Copy theo giá trị (memcpy số byte kích thước phần tử vào RAM nội của Queue) — muốn truyền buffer lớn (ví dụ 2KB ảnh/UART), nên gửi con trỏ tới vùng nhớ tĩnh/pool chứ không copy cả 2KB!',
        'Luôn luôn truyền con trỏ',
        'Lưu thẳng vào Flash',
        'Chỉ truyền được 1 byte duy nhất'
      ],
      ans: 0,
      exp: 'Queue copy từng item theo `uxItemSize`. Struct nhỏ (8–32 byte) copy trực tiếp vừa nhanh vừa an toàn; dữ liệu lớn thì truyền con trỏ tới Memory Pool cố định (tuyệt đối không truyền con trỏ tới biến cục bộ Stack!).'
    },
    {
      id: 'q87', stage: 'E4',
      q: 'Cơ chế phát hiện tràn Stack phương pháp 2 (`configCHECK_FOR_STACK_OVERFLOW = 2`) trong FreeRTOS hoạt động dựa trên kỹ thuật gì?',
      opts: [
        'Đo nhiệt độ chip',
        'Tô đầy vùng Stack mới cấp bằng mẫu byte cố định `0xA5A5A5A5`, rồi mỗi lần chuyển ngữ cảnh kiểm tra 16 byte cuối cùng của Stack xem có bị ghi đè mất `0xA5` hay không',
        'Tự động mở rộng thêm RAM ngoài',
        'Dừng chương trình mỗi 1ms'
      ],
      ans: 1,
      exp: 'Phương pháp 2 bắt được cả trường hợp Stack từng bị tràn rồi tụt về trước khi Context Switch (điều mà phương pháp 1 chỉ soi con trỏ SP lúc switch có thể bỏ lọt) — luôn bật trong giai đoạn phát triển!'
    },
    {
      id: 'q88', stage: 'E4',
      q: 'Khi chỉ cần truyền 1 luồng byte liên tục từ 1 ngắt UART ISR sang đúng 1 Task xử lý (Single-Producer, Single-Consumer), công cụ nào của FreeRTOS nhẹ và nhanh hơn `Queue`?',
      opts: ['Mutex', '`StreamBuffer` (hoặc `MessageBuffer`)', 'Software Timer', 'Tạo thêm 10 Task mới'],
      ans: 1,
      exp: '`StreamBuffer` được thiết kế tối ưu cho luồng byte 1-người-ghi / 1-người-đọc (không cần khóa đa luồng phức tạp như Queue), hỗ trợ ngưỡng đánh thức `Trigger Level` cực tiện cho UART/BLE!'
    },

    // --- E5 (+6 -> tổng 14 câu E5) ---
    {
      id: 'q89', stage: 'E5',
      q: 'Vì sao hệ thống cập nhật Firmware OTA chuyên nghiệp dùng kiến trúc 2 phân vùng `Slot A / Slot B` kèm cơ chế `Rollback`?',
      opts: [
        'Để chạy song song 2 ứng dụng cùng lúc',
        'Nếu mất điện giữa chừng khi tải OTA hoặc bản Firmware mới bị treo/crash không xác nhận được `self-test OK`, Bootloader tự động quay về bản cũ ổn định — thiết bị KHÔNG BAO GIỜ bị "chết gạch" (Brick)!',
        'Để giảm một nửa dung lượng Flash cần dùng',
        'Để bỏ qua kiểm tra CRC'
      ],
      ans: 1,
      exp: 'Cơ chế A/B + Watchdog Rollback (có sẵn trong ESP-IDF `esp_ota_mark_app_valid_cancel_rollback()` và MCUboot) là tiêu chuẩn sống còn cho sản phẩm IoT triển khai ngoài hiện trường.'
    },
    {
      id: 'q90', stage: 'E5',
      q: 'Trong bảo mật Firmware (Secure Boot), vì sao chỉ kiểm tra `CRC32` là KHÔNG ĐỦ để chống hacker nạp mã độc, mà cần chữ ký số `SHA-256 + ECDSA`?',
      opts: [
        'Vì CRC32 chạy quá chậm trên MCU',
        'Vì CRC32 chỉ phát hiện lỗi bit ngẫu nhiên — kẻ tấn công sửa code xong có thể dễ dàng tính lại CRC32 mới cho khớp; còn ECDSA đòi hỏi khóa bí mật (Private Key) của hãng mới ký giả mạo được!',
        'Vì CRC32 không kiểm tra được file lớn hơn 1KB',
        'Vì ECDSA tự nén file nhỏ lại'
      ],
      ans: 1,
      exp: 'CRC32 đảm bảo tính toàn vẹn (Integrity trước nhiễu), còn Chữ ký số bất đối xứng (ECDSA P-256 / Ed25519) đảm bảo tính xác thực nguồn gốc (Authenticity) chỉ chạy firmware chính hãng.'
    },
    {
      id: 'q91', stage: 'E5',
      q: 'So sánh chế độ tiết kiệm pin `Stop Mode` và `Standby Mode` trên STM32: khác biệt quan trọng nhất khi thức dậy là gì?',
      opts: [
        'Không có gì khác nhau',
        '`Stop Mode` (~10–20µA) giữ nguyên toàn bộ nội dung SRAM & thanh ghi, thức dậy chạy tiếp ngay lệnh sau `WFI`; `Standby Mode` (~1–2µA) mất sạch SRAM và thức dậy giống như Reset chip từ đầu!',
        '`Standby Mode` ăn dòng cao hơn `Run Mode`',
        '`Stop Mode` không thể thức dậy bằng RTC'
      ],
      ans: 1,
      exp: 'Chọn `Stop Mode` khi cần thức dậy nhanh (vài µs) và giữ trạng thái biến/mạng; chọn `Standby` khi ngủ rất lâu (nhiều giờ) và chỉ cần lưu ít byte trong Backup Register.'
    },
    {
      id: 'q92', stage: 'E5',
      q: 'Sự khác biệt giữa Independent Watchdog (`IWDG`) và Window Watchdog (`WWDG`) trên STM32 là gì?',
      opts: [
        'IWDG chạy bằng nguồn xung độc lập LSI (an toàn cả khi HSE chết), chỉ cần nạp trước khi hết giờ; WWDG yêu cầu nạp TRONG ĐÚNG CỬA SỔ THỜI GIAN (nạp quá sớm HOẶC quá muộn đều reset!)',
        'WWDG không bao giờ reset chip',
        'IWDG có thể tắt tự do bằng phần mềm bất kỳ lúc nào sau khi bật',
        'WWDG chỉ dùng trên ESP32'
      ],
      ans: 0,
      exp: 'WWDG phát hiện được cả lỗi phần mềm chạy "quá nhanh" do nhảy bỏ qua đoạn code quan trọng, còn IWDG là tuyến phòng thủ cuối cùng chạy bằng mạch dao động LSI riêng biệt.'
    },
    {
      id: 'q93', stage: 'E5',
      q: 'Trên ESP32 (ESP-IDF), vì sao ta nên lưu SSID Wi-Fi, mật khẩu, hệ số hiệu chuẩn cảm biến vào phân vùng `NVS` (Non-Volatile Storage) thay vì tự ghi thô vào một sector Flash cố định?',
      opts: [
        'Vì NVS tự động san đều độ mòn Flash (Wear-Leveling), chống mất dữ liệu khi mất điện đột ngột (Power-Loss Safe) và hỗ trợ mã hóa Flash Encryption!',
        'Vì NVS nằm trong RAM nên ghi nhanh hơn',
        'Vì ESP32 không có Flash',
        'Vì NVS lưu được file video 4GB'
      ],
      ans: 0,
      exp: 'Bộ nhớ NOR Flash chỉ chịu được ~10.000–100.000 chu kỳ xóa mỗi Sector. NVS quản lý theo trang key-value xoay vòng có CRC giúp tăng tuổi thọ Flash lên hàng trăm lần.'
    },
    {
      id: 'q94', stage: 'E5',
      q: 'Khi giải phẫu lỗi `HardFault` trên ARM Cortex-M4, thanh ghi `CFSR (0xE000ED28)` gộp 3 nhóm cờ lỗi nào giúp xác định chính xác nguyên nhân crash?',
      opts: [
        'GPIO, UART, SPI',
        '`MMFSR` (lỗi truy cập bộ nhớ/MPU), `BFSR` (BusFault — kèm `BFAR` chỉ địa chỉ truy cập lỗi), và `UFSR` (UsageFault — chia 0, lệnh sai, truy cập không căn lề)',
        'RCC, PLL, LSI',
        'ADC, DAC, DMA'
      ],
      ans: 1,
      exp: 'Đọc `SCB->CFSR` + kiểm tra bit `BFARVALID` (bit 15) sẽ chỉ thẳng ra địa chỉ con trỏ rác (`SCB->BFAR`) hoặc lỗi `DIVBYZERO` / `INVSTATE` ngay lập tức!'
    },

    // --- B2 (+6 -> tổng 14 câu B2) ---
    {
      id: 'q95', stage: 'B2',
      q: 'Trong Linux Kernel Driver, khi nào bắt buộc dùng `spinlock` thay vì `mutex`?',
      opts: [
        'Khi cần ngủ chờ dữ liệu I2C trong 50ms',
        'Trong ngữ cảnh nguyên tử (Atomic Context — như Top-Half Interrupt Handler) nơi TUYỆT ĐỐI KHÔNG ĐƯỢC ngủ (`sleep`/schedule), và đoạn găng phải cực ngắn (vài µs)!',
        'Luôn dùng spinlock cho mọi thứ trong Linux',
        'Spinlock chỉ dùng ở User Space'
      ],
      ans: 1,
      exp: '`mutex_lock()` có thể đưa tiến trình vào trạng thái ngủ (gọi scheduler) → dùng trong ISR sẽ gây **Kernel Panic (scheduling while atomic)**! Ngược lại, giữ `spinlock` quá lâu hoặc ngủ khi đang cầm spinlock gây treo cứng CPU/Deadlock.'
    },
    {
      id: 'q96', stage: 'B2',
      q: 'Trong Linux Driver, so sánh lời gọi hệ thống `ioctl()` và `mmap()` khi ứng dụng User Space giao tiếp với thiết bị phần cứng:',
      opts: [
        '`ioctl()` dùng để gửi các lệnh cấu hình/điều khiển (set baudrate, đổi mode); `mmap()` ánh xạ trực tiếp vùng nhớ đệm/thanh ghi vào không gian địa chỉ ảo User Space giúp truyền dữ liệu lớn (Camera/DMA) với Zero-Copy!',
        '`mmap()` chậm hơn `read()/write()` 100 lần',
        '`ioctl()` chỉ dùng để xóa file',
        'Hai cơ chế giống hệt nhau'
      ],
      ans: 0,
      exp: 'Các hệ thống nhúng Linux tốc độ cao (V4L2 Camera, Framebuffer, DMA ring buffer) đều kết hợp `ioctl()` để điều khiển trạng thái và `mmap()` để tránh copy dữ liệu dư thừa giữa Kernel và User Space.'
    },
    {
      id: 'q97', stage: 'B2',
      q: 'Trong file cấu hình dịch vụ `systemd` (`/etc/systemd/system/gateway.service`) trên board Embedded Linux, hai dòng cấu hình nào đảm bảo app tự sống lại sau 3 giây nếu bị crash?',
      opts: [
        '`Restart=no` và `KillMode=none`',
        '`Restart=always` (hoặc `on-failure`) và `RestartSec=3`',
        '`AutoDelete=true`',
        '`ExecStop=reboot`'
      ],
      ans: 1,
      exp: 'Kết hợp thêm `WatchdogSec=30` (app gọi `sd_notify(0, "WATCHDOG=1")` định kỳ) giúp `systemd` tự khởi động lại cả trường hợp app bị treo cứng (deadlock) chứ không chỉ khi crash!'
    },
    {
      id: 'q98', stage: 'B2',
      q: 'Khi tùy biến gói phần mềm có sẵn trong Yocto Project (ví dụ vá thêm patch cho Kernel hoặc thêm file cấu hình vào `busybox`) bằng file `.bbappend`, biến nào bắt buộc phải khai báo để BitBake tìm thấy file trong thư mục `files/` của layer riêng?',
      opts: [
        '`RM_WORK = "1"`',
        '`FILESEXTRAPATHS:prepend := "${THISDIR}/files:"`',
        '`DISTRO_NAME = "custom"`',
        '`CLEAN_ALL = "true"`'
      ],
      ans: 1,
      exp: '`:prepend` cùng dấu `:` ở cuối báo BitBake ưu tiên tìm file patch/config trong thư mục `files/` của meta-layer bạn tạo TRƯỚC khi tìm ở layer gốc.'
    },
    {
      id: 'q99', stage: 'B2',
      q: 'Trên mạng CAN Bus ô tô/công nghiệp, điều gì xảy ra khi một Node bị lỗi dây nặng khiến bộ đếm lỗi phát `TEC (Transmit Error Counter)` vượt quá `255`?',
      opts: [
        'Node đó tự tăng tốc độ baudrate gấp đôi',
        'Node đó rơi vào trạng thái `Bus-Off` — tự cô lập khỏi mạng CAN để không làm sập toàn bộ các ECU còn lại trên xe!',
        'Xóa sạch Flash của tất cả ECU khác',
        'Chuyển sang chế độ I2C'
      ],
      ans: 1,
      exp: 'Cơ chế Fault Confinement (Error Active → Error Passive → Bus-Off) là lý do CAN Bus cực kỳ tin cậy trên ô tô: 1 cảm biến hỏng dây không thể phá hỏng bus phanh ABS hay túi khí!'
    },
    {
      id: 'q100', stage: 'B2',
      q: 'Trong ngành Automotive (MISRA-C:2012/2023), mục đích chính của bộ quy tắc MISRA-C là gì?',
      opts: [
        'Ép lập trình viên chuyển sang viết Python',
        'Loại bỏ các vùng hành vi không xác định (Undefined/Unspecified Behavior), ép kiểu ngầm nguy hiểm, đệ quy và `malloc()` để mã C đạt độ an toàn chức năng cao (ISO 26262)!',
        'Tăng tốc độ gõ phím',
        'Làm ngắn tên biến xuống còn 1 ký tự'
      ],
      ans: 1,
      exp: 'MISRA-C biến ngôn ngữ C vốn dễ mắc lỗi con trỏ/tràn số thành một tập con an toàn, có thể kiểm chứng tự động bằng công cụ phân tích tĩnh (Static Analysis như `cppcheck`, PC-lint, Coverity).'
    }
  ];

  const existingQuizIds = new Set(data.quizBank.map((q) => q.id));
  V24_QUIZZES.forEach((q) => {
    if (!existingQuizIds.has(q.id)) {
      data.quizBank.push(q);
    }
  });

  // =========================================================================
  // 2. +6 SỔ TAY LÝ THUYẾT TRỌNG TÂM ĐỊNH HƯỚNG (hb-09 -> hb-14, TỔNG 14 SỔ TAY)
  // =========================================================================
  const V24_HANDBOOKS = [
    {
      id: 'hb-09', stage: 'E1', badge: 'La bàn Đi Đúng Hướng',
      title: 'Sổ tay 9: Bản Đồ Trọng Tâm — Học Gì Trước & Cạm Bẫy Lan Man Cần Tránh',
      summary: 'La bàn giúp bạn đi thẳng từ con số 0 tới kỹ sư làm được mạch + firmware thực chiến mà KHÔNG mất 1–2 năm sa đà vào tài liệu rời rạc hay thư viện "hộp đen".',
      lessonIds: ['e1-l1', 'e1-l5', 'e2-l1', 'e3-l1', 'e4-l1'],
      tableHeaders: ['Giai đoạn', '20% Cốt lõi tạo 80% năng lực (HỌC KỸ)', 'Cạm bẫy học lan man (TRÁNH XA)'],
      tableRows: [
        ['1. Nền tảng (T1–3)', 'Định luật Ohm, phân áp, MOSFET, DMM; C nhúng: Bitwise, con trỏ, `volatile`, `static`, struct, Ring Buffer, FSM', 'Mất 3 tháng giải bài toán C++ hướng đối tượng/thuật toán thi học sinh giỏi mà không biết dịch bit thanh ghi!'],
        ['2. Vi điều khiển (T4–6)', 'Kiến trúc ARM Cortex-M, Clock Tree, GPIO BSRR, NVIC, Timer PWM, UART+DMA+IDLE, I2C, SPI, CAN, soi sóng PulseView', 'Copy-paste code Arduino `delay()` chạy được đèn nháy rồi nghĩ mình đã biết Nhúng — không hiểu thanh ghi & ngắt!'],
        ['3. Thiết kế PCB (T7–8)', 'Hệ tối thiểu STM32, tụ 100nF sát chân, nguồn Buck/LDO, PCB 2–4 lớp (L2 Solid GND), xuất Gerber/BOM/CPL & Bring-up 4 bước', 'Nhảy ngay sang thiết kế bo DDR4 8 lớp hay RF 5GHz khi chưa hàn chạy nổi 1 bo STM32 2 lớp có nguồn ổn định!'],
        ['4. Kiến trúc & SP (T9–12)', 'Phân tầng 4 lớp, FreeRTOS (Task/Queue/Mutex/Notify), Bootloader CRC+VTOR, Low-Power µA, HardFault `addr2line`', 'Học 10 dòng MCU khác nhau (PIC, 8051, AVR, ESP, STM, MSP430) mỗi thứ biết "Blink LED" thay vì đào sâu 1 lõi ARM Cortex-M!'],
        ['5. Hướng B (T13–18)', '4 trụ cột Embedded Linux (Cross-GCC, U-Boot, Kernel+DTB, RootFS), Char Driver, Yocto/Buildroot, SocketCAN, UDS/AUTOSAR', 'Cài Ubuntu lên laptop gõ lệnh desktop rồi tưởng là Embedded Linux — bỏ qua Cross-Compile, Device Tree và `strace`!']
      ]
    },
    {
      id: 'hb-10', stage: 'E1', badge: 'Đọc Datasheet',
      title: 'Sổ tay 10: Quy Trình 15 Phút Đọc Datasheet, Reference Manual & Errata',
      summary: 'Kỹ năng phân biệt kỹ sư thực thụ với người chỉ xem video YouTube: cầm bất kỳ IC/cảm biến lạ nào cũng tự đọc được cách cấp nguồn, vẽ mạch và viết Driver trong 15 phút.',
      lessonIds: ['e1-l7', 'e2-l2', 'e2-l8', 'e2-l9'],
      tableHeaders: ['Thứ tự đọc', 'Mục trên Datasheet / RM', 'Thông số bắt buộc phải ghi ra sổ'],
      tableRows: [
        ['Phút 1–2', '**Absolute Maximum Ratings**', 'Ngưỡng cháy chip (V_DD max, điện áp tối đa chân IO, nhiệt độ). Tuyệt đối vận hành thấp hơn mức này ít nhất 20%!'],
        ['Phút 3–5', '**Recommended Operating & Pinout**', 'Dải điện áp chạy chuẩn (3.3V vs 5V), dòng tiêu thụ hoạt động/ngủ, sơ đồ chân, chân nào chịu được 5V (`FT` trên STM32), bảng Alternate Function.'],
        ['Phút 6–8', '**Typical Application Circuit**', 'Mạch mẫu hãng khuyên dùng: tụ lọc nguồn, giá trị cuộn cảm Buck, điện trở Pull-up I2C, tụ tải thạch anh — bám sát mẫu hãng giảm 90% lỗi phần cứng!'],
        ['Phút 9–12', '**Timing Diagram & Register Map**', 'Chế độ SPI Mode 0..3, địa chỉ 7-bit I2C (`WHO_AM_I`), Setup/Hold Time, địa chỉ Base + Offset từng thanh ghi cấu hình & cờ trạng thái.'],
        ['Phút 13–15', '**Errata Sheet (Bí kíp Senior!)**', 'Danh sách lỗi phần cứng chính hãng thừa nhận trên lô silicon đó (ví dụ lỗi I2C/DMA/ADC) kèm cách vòng tránh (Workaround) để không mất 3 ngày debug oan!']
      ]
    },
    {
      id: 'hb-11', stage: 'E3', badge: 'Nguồn & Bảo vệ',
      title: 'Sổ tay 11: Thiết Kế Nguồn (LDO/Buck), Lọc Nhiễu EMI & Bảo Vệ Cổng',
      summary: '80% mạch nhúng hỏng ngoài thực tế đến từ nguồn điện, xung ngược tải cảm hoặc tĩnh điện ESD — nắm gọn bộ quy tắc thiết kế bền bỉ chuẩn công nghiệp.',
      lessonIds: ['e1-l2', 'e1-l4', 'e3-l3', 'e3-l6', 'e3-l7'],
      tableHeaders: ['Khối mạch', 'Nguyên tắc chọn linh kiện', 'Lỗi chết người thường gặp'],
      tableRows: [
        ['LDO (AMS1117 / MCP1700)', 'Dùng khi chênh áp nhỏ hoặc dòng < 150mA, cần nguồn siêu sạch cho Analog/RF. Tính nhiệt: `P = (Vin - Vout) × I`', 'Hạ 12V → 3.3V ở dòng 500mA bằng LDO tạo nhiệt `4.35W` → phỏng tay & tự ngắt nhiệt liên tục!'],
        ['Buck Converter (MP1584 / TPS5430)', 'Hiệu suất 85–95% khi hạ áp lớn (12V/24V → 3.3V/5V). Vòng dòng chuyển mạch (SW node) phải SIÊU NHỎ, tụ đầu vào/ra đặt sát chân IC', 'Đi dây phản hồi `FB` chạy băng qua dưới cuộn cảm L gây nhiễu vòng hồi tiếp làm nguồn dao động!'],
        ['Chống ngược cực nguồn', 'Dùng **P-MOSFET** (sụt áp ~0.02V, gần như không nóng) hoặc Diode Schottky (sụt ~0.3V) cho mạch dòng nhỏ', 'Nối ngược cực chân D và S của P-MOSFET (nhớ dòng chạy qua Body Diode trước khi V_GS âm mở kênh!)'],
        ['Bảo vệ ESD & Quá dòng', 'Cầu chì tự phục hồi **PTC** + Diode **TVS** đặt sát cổng USB/RS485/nguồn ngoài; tải cuộn dây (Relay/Van) luôn có **Diode Flyback**', 'Quên Diode Flyback làm xung ngược trăm Volt đánh thủng MOSFET/MCU sau vài chục lần đóng cắt!'],
        ['Tách nhiễu Analog (VDDA)', 'Cấp `VDDA` qua Ferrite Bead + tụ `100nF // 1µF`; giữ 1 mặt `Solid GND` chung nhưng chia rõ **khu vực bố trí** Analog riêng & Công suất riêng', 'Cắt đôi mặt GND rồi nối 1 dây mảnh ở xa gây vòng lặp Ground Loop và tăng phát xạ EMI!']
      ]
    },
    {
      id: 'hb-12', stage: 'E4', badge: 'Giao thức & FSM',
      title: 'Sổ tay 12: Chuẩn Đóng Gói Khung Truyền, Máy Trạng Thái FSM & Defensive C',
      summary: 'Bộ mẫu thiết kế phần mềm giúp Firmware chạy liên tục nhiều tháng không treo, truyền nhận UART/RS485/CAN không bao giờ mất đồng bộ.',
      lessonIds: ['e1-l9', 'e2-l6', 'e4-l1', 'e4-l6'],
      tableHeaders: ['Mẫu thiết kế', 'Cấu trúc chuẩn công nghiệp', 'Checklist tự kiểm tra code'],
      tableRows: [
        ['Khung truyền nhị phân', '`[SOF 0xAA 0x55] [LEN] [CMD] [PAYLOAD...] [CRC16_H] [CRC16_L]`', 'Giải mã từng byte bằng FSM (không đọc nguyên cục bằng `HAL_UART_Receive` blocking); kiểm tra `LEN <= MAX_BUF` trước khi ghi!'],
        ['Máy trạng thái FSM', 'Bảng `enum State` + `enum Event` + hàm `fsm_step(ev)` thuần không `delay()`', 'Luôn có nhánh `default:` xử lý trạng thái lạ và timeout thoát kẹt (ví dụ chờ phản hồi modem quá 5s thì chuyển về `ST_ERROR`)'],
        ['Defensive C Nhúng', 'Mọi vòng `while (!(REG & FLAG))` đều có biến đếm `timeout`; dùng `static_assert` kiểm tra kích thước struct lúc biên dịch', 'Không bao giờ tin dữ liệu đến từ bên ngoài (UART/BLE/Flash) — luôn kiểm tra biên mảng & con trỏ `!= NULL`'],
        ['Quản lý lỗi (Error Code)', 'Dùng `typedef enum { ERR_OK = 0, ERR_TIMEOUT = -1, ERR_CRC = -2, ... } err_t;` nhất quán toàn dự án', 'Mọi hàm driver đều trả `err_t` và tầng gọi BẮT BUỘC xử lý mã lỗi thay vì bỏ qua!'],
        ['Tách HAL & Logic', 'Logic tính toán (PID, Filter, Parser, CRC) viết 100% C chuẩn không `#include "stm32..."`', 'Biên dịch & chạy Unit Test (Unity) thẳng trên PC trong 0.5 giây trước khi nạp lên board!']
      ]
    },
    {
      id: 'hb-13', stage: 'E2', badge: 'Đo kiểm & Debug',
      title: 'Sổ tay 13: Làm Chủ 4 Công Cụ Đo Kiểm & Gỡ Lỗi Chuyên Sâu',
      summary: 'Khi mạch không chạy, kỹ sư giỏi không ngồi "đoán code" — họ đo đúng chỗ bằng 4 công cụ này để tìm ra lỗi phần cứng hay phần mềm trong dưới 5 phút.',
      lessonIds: ['e1-l8', 'e2-l11', 'e3-l8', 'e5-l5', 'b2-l9'],
      tableHeaders: ['Công cụ', 'Dùng để bắt lỗi gì?', 'Thao tác vàng tiết kiệm hàng giờ'],
      tableRows: [
        ['Đồng hồ vạn năng (DMM)', 'Chập nguồn VCC–GND (Cold test), đứt mạch, sụt áp LDO, dòng ngủ µA', 'Luôn đo thông mạch khi ĐÃ NGẮT NGUỒN; đo dòng µA nhớ đổi que đo đúng lỗ mA và cẩn thận sụt áp burden voltage'],
        ['Logic Analyzer (PulseView)', 'Sai Baudrate UART, I2C trả NACK/kẹt SDA, sai SPI Mode CPOL/CPHA, xung PWM', 'Đặt tần số lấy mẫu ≥ 4× tốc độ tín hiệu (tốt nhất 8–10×); đặt Trigger cạnh xuống trên `CS` (SPI) hoặc `SDA` (I2C)'],
        ['Oscilloscope (Máy hiện sóng)', 'Nhiễu gợn sóng nguồn (Ripple), tụt áp khi Wi-Fi phát (Brown-out), sườn lên I2C bị cong do trở kéo quá lớn, ringing', 'Dùng lò xo nối mass ngắn sát đầu que 10× khi đo nhiễu nguồn xung; bật AC Coupling 20MHz Bandwidth Limit để soi Ripple'],
        ['SWD / GDB / SEGGER RTT', 'Xem trực tiếp thanh ghi SFR, HardFault `PC`/`CFSR`, in log tốc độ micro-giây không làm nghẽn ngắt như `printf` UART', 'Dùng `Live Expressions` theo dõi biến thời gian thực; lưu file `.elf` có `-g` cho mỗi bản build để tra `addr2line`']
      ]
    },
    {
      id: 'hb-14', stage: 'E5', badge: 'Portfolio & Đi làm',
      title: 'Sổ tay 14: Tiêu Chuẩn Kỹ Sư Nhúng Thực Chiến (Git, CI, MISRA-C & Portfolio)',
      summary: 'Cách biến quá trình tự học thành bộ hồ sơ Portfolio thuyết phục 100% nhà tuyển dụng tại Bosch, Renesas, Viettel, VinFast, FPT Software hay các công ty IoT/Robotics.',
      lessonIds: ['e4-l5', 'e4-l6', 'b2-l11', 'b2-l12'],
      tableHeaders: ['Hạng mục', 'Tiêu chuẩn tuyển dụng Fresher → Junior', 'Điểm cộng khiến CV nổi bật ngay'],
      tableRows: [
        ['Cấu trúc Repo GitHub', '`docs/` (Schematic PDF + ảnh PCB 3D + ảnh soi sóng thật), `firmware/` (CMake/Makefile + driver sạch), `tests/` (Unity Unit Test)', 'README có sơ đồ khối hệ thống, bảng kết quả đo thực tế (dòng tiêu thụ, sai số, tần số) và video demo 30 giây!'],
        ['Git & Review Code', 'Chia nhánh `feature/*`, commit nhỏ có ý nghĩa, không commit thư mục `build/` hay file nhị phân rác (`.gitignore` chuẩn)', 'Thiết lập GitHub Actions tự động biên dịch `arm-none-eabi-gcc` + chạy `cppcheck` + chạy Unit Test mỗi lần push!'],
        ['Chuẩn viết mã sạch', 'Bật `-Wall -Wextra -Werror -Wsign-compare`, định dạng bằng `.clang-format`, tuân thủ nhóm quy tắc cốt lõi MISRA-C', 'Không có cảnh báo (0 warnings) khi biên dịch ở cả `-O0` và `-O2`/`-Os`'],
        ['Thước đo năng lực', '**Fresher**: C nhúng vững + STM32 bare-metal/HAL + UART/I2C/SPI + tự làm 1–2 đồ án thật. **Junior**: Thêm PCB 2–4 lớp + FreeRTOS + Debug HardFault/Oscilloscope', 'Trả lời trôi chảy **48 câu Phỏng vấn** (bao gồm 6 câu Tiếng Anh Kỹ thuật) & đạt > 85% trên **100 câu Quiz** ngay trong ứng dụng này!']
      ]
    }
  ];

  const existingHbIds = new Set((ivKit.handbooks || []).map((h) => h.id));
  V24_HANDBOOKS.forEach((hb) => {
    if (!existingHbIds.has(hb.id)) {
      ivKit.handbooks.push(hb);
    }
  });

  // =========================================================================
  // 3. +10 BÀI TẬP LẬP TRÌNH ĐA DẠNG (lab-25 -> lab-34, TỔNG 34 BÀI LAB)
  // =========================================================================
  const V24_LABS = [
    {
      id: 'lab-25',
      stage: 'E1',
      difficulty: 'Cơ bản',
      title: 'Bài 25: Bộ Lập lịch Đa tác vụ Không chặn (Cooperative Scheduler + Software Timer)',
      objective: 'Biết cách chạy đồng thời 4–8 tác vụ định kỳ trên vi điều khiển ít RAM (Cortex-M0/AVR) bằng mảng struct Task + chống tràn `millis()` 32-bit mà KHÔNG dùng `delay()` và không cần RTOS.',
      problem: 'Xây dựng bộ lập lịch `sched_add(fn, period_ms)` và `sched_run(now_ms)` quản lý tối đa 8 tác vụ chạy định kỳ (nháy LED 250ms, đọc cảm biến 100ms, gửi telemetry 1000ms). Bắt buộc dùng phép trừ số học không dấu `(uint32_t)(now_ms - task.last_ms) >= task.period_ms` để không lỗi sau 49.7 ngày!',
      starterCode: `#include <stdint.h>
#include <stdio.h>
#include <stdbool.h>

#define MAX_TASKS 8

typedef void (*task_fn_t)(void);

typedef struct {
    task_fn_t fn;
    uint32_t  period_ms;
    uint32_t  last_run_ms;
    bool      enabled;
} soft_task_t;

static soft_task_t g_tasks[MAX_TASKS];
static uint8_t g_task_count = 0;

int sched_add(task_fn_t fn, uint32_t period_ms, uint32_t now_ms) {
    /* TODO 1: Kiểm tra fn != NULL, period_ms > 0, g_task_count < MAX_TASKS rồi đăng ký */
    (void)fn; (void)period_ms; (void)now_ms;
    return -1;
}

void sched_run(uint32_t now_ms) {
    /* TODO 2: Duyệt mảng g_tasks, dùng (uint32_t)(now_ms - t->last_run_ms) >= t->period_ms */
    (void)now_ms;
}`,
      hints: [
        'Cập nhật `t->last_run_ms += t->period_ms;` (thay vì `= now_ms`) giúp giữ chu kỳ trung bình không bị trôi nếu lần trước trễ vài ms (miễn không trễ quá 1 chu kỳ).',
        'Trong môi trường thật trên STM32, biến `now_ms` chính là biến `volatile uint32_t g_ms` được tăng trong `SysTick_Handler` mỗi 1ms.'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>
#include <stdbool.h>

#define MAX_TASKS 8

typedef void (*task_fn_t)(void);

typedef struct {
    task_fn_t fn;
    uint32_t  period_ms;
    uint32_t  last_run_ms;
    bool      enabled;
} soft_task_t;

static soft_task_t g_tasks[MAX_TASKS];
static uint8_t g_task_count = 0;

int sched_add(task_fn_t fn, uint32_t period_ms, uint32_t now_ms) {
    if (fn == NULL || period_ms == 0 || g_task_count >= MAX_TASKS) return -1;
    g_tasks[g_task_count].fn          = fn;
    g_tasks[g_task_count].period_ms   = period_ms;
    g_tasks[g_task_count].last_run_ms = now_ms;
    g_tasks[g_task_count].enabled     = true;
    return g_task_count++;
}

void sched_run(uint32_t now_ms) {
    for (uint8_t i = 0; i < g_task_count; i++) {
        soft_task_t *t = &g_tasks[i];
        if (t->enabled && (uint32_t)(now_ms - t->last_run_ms) >= t->period_ms) {
            t->last_run_ms += t->period_ms;
            t->fn();
        }
    }
}

static void task_led(void)    { printf("  [LED] Toggle!\\n"); }
static void task_sensor(void) { printf("  [ADC] Read temp!\\n"); }

int main(void) {
    uint32_t sim_ms = 0xFFFFFF00U; // Thử nghiệm ngay sát mốc tràn 32-bit!
    sched_add(task_led, 100, sim_ms);
    sched_add(task_sensor, 250, sim_ms);
    for (int step = 0; step < 600; step += 50) {
        uint32_t now = sim_ms + (uint32_t)step;
        printf("t=+%dms (raw=0x%08X):\\n", step, now);
        sched_run(now);
    }
    return 0;
}`,
      explain: 'Hơn 50% sản phẩm vi điều khiển nhỏ (ổ cắm thông minh, bảng điều khiển gia dụng, cảm biến công nghiệp) dùng kiến trúc Super-Loop + Cooperative Scheduler này vì nó tốn gần như 0 byte RAM overhead, không cần Mutex và dễ phân tích thời gian thực.',
      practiceChallenge: 'Bổ sung tính năng `one_shot` (chỉ chạy đúng 1 lần rồi tự tắt `enabled = false`) và hàm `sched_measure_wcet()` đo thời gian thực thi lâu nhất của từng Task để phát hiện Task nào chạy quá lâu làm trễ các Task khác.',
      vibePrompt: 'Mở rộng Cooperative Scheduler trên thành thư viện `soft_timer.h/.c` hỗ trợ cả tác vụ lặp (`PERIODIC`) và hẹn giờ 1 lần (`ONE_SHOT`), cho phép truyền tham số `void *ctx`, có API pause/resume/reset và kèm Unit Test chứng minh chạy đúng qua mốc tràn `0xFFFFFFFF -> 0x00000000`.',
      vibeChecklist: [
        'Kiểm tra mọi phép so sánh thời gian đều là `(uint32_t)(now - last) >= period` — tuyệt đối không viết `now >= next_time`.',
        'Xác nhận không dùng `malloc()` — toàn bộ bộ nhớ Task là mảng tĩnh.'
      ]
    },
    {
      id: 'lab-26',
      stage: 'E1',
      difficulty: 'Trung bình',
      title: 'Bài 26: Số học Dấu phẩy tĩnh (Fixed-Point Q16.16) & Bộ Điều khiển PID Chống Bão Hòa',
      objective: 'Tự viết bộ điều khiển PID tốc độ động cơ / lò nhiệt hoàn toàn bằng số nguyên `int32_t` (Q16.16) chạy nhanh gấp 10× `float` trên Cortex-M0/M3 không có FPU, kèm chống bão hòa tích phân (Anti-Windup).',
      problem: 'Cài đặt định dạng Q16.16 (`1.0 = 65536 = 1 << 16`) và hàm `pid_step(pid_q16_t *p, int32_t setpoint, int32_t measured)` với 2 cải tiến thực chiến: (1) Clamping Anti-Windup không cho thành phần tích phân `I` phình vô hạn khi đầu ra bão hòa `0..100%`, (2) Derivative-on-Measurement (lấy vi phân trên giá trị đo `-d(meas)` thay vì `d(err)`) để tránh giật xung (Derivative Kick) khi đổi Setpoint!',
      starterCode: `#include <stdint.h>
#include <stdio.h>

#define Q16_SHIFT 16
#define Q16_ONE   (1 << Q16_SHIFT)
#define FLOAT_TO_Q16(x) ((int32_t)((x) * (float)Q16_ONE))

static inline int32_t q16_mul(int32_t a, int32_t b) {
    /* Dùng int64_t trung gian để tránh tràn 32-bit khi nhân 2 số Q16.16 */
    return (int32_t)(((int64_t)a * (int64_t)b) >> Q16_SHIFT);
}

typedef struct {
    int32_t kp, ki, kd;       // Hệ số đã nhân sẵn dt (ki_dt = Ki*dt, kd_inv_dt = Kd/dt) ở Q16.16
    int32_t out_min, out_max; // Giới hạn đầu ra (Q16.16)
    int32_t integral;
    int32_t prev_meas;
    uint8_t initialized;
} pid_q16_t;

int32_t pid_step(pid_q16_t *p, int32_t setpoint, int32_t meas) {
    /* TODO: Tính P, cập nhật I có Anti-Windup, tính D theo -(meas - prev_meas), kẹp out_min..out_max */
    (void)p; (void)setpoint; (void)meas;
    return 0;
}`,
      hints: [
        'Khâu P: `int32_t P = q16_mul(p->kp, err);`',
        'Khâu D trên giá trị đo: `int32_t D = -q16_mul(p->kd, meas - p->prev_meas);` (nhớ xử lý lần gọi đầu tiên `initialized == 0` cho `D = 0`).',
        'Anti-Windup: chỉ cộng tích lũy `p->integral += q16_mul(p->ki, err)` khi đầu ra chưa bão hòa (hoặc kẹp `integral` trong `[out_min, out_max]`).'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>

#define Q16_SHIFT 16
#define Q16_ONE   (1 << Q16_SHIFT)
#define FLOAT_TO_Q16(x) ((int32_t)((x) * (float)Q16_ONE))

static inline int32_t q16_mul(int32_t a, int32_t b) {
    return (int32_t)(((int64_t)a * (int64_t)b) >> Q16_SHIFT);
}

static inline int32_t clamp_i32(int32_t v, int32_t lo, int32_t hi) {
    if (v < lo) return lo;
    if (v > hi) return hi;
    return v;
}

typedef struct {
    int32_t kp, ki, kd;
    int32_t out_min, out_max;
    int32_t integral;
    int32_t prev_meas;
    uint8_t initialized;
} pid_q16_t;

int32_t pid_step(pid_q16_t *p, int32_t setpoint, int32_t meas) {
    int32_t err = setpoint - meas;
    int32_t P = q16_mul(p->kp, err);

    int32_t D = 0;
    if (p->initialized) {
        D = -q16_mul(p->kd, meas - p->prev_meas);
    } else {
        p->initialized = 1;
    }
    p->prev_meas = meas;

    /* Tích phân kèm kẹp Anti-Windup */
    int32_t cand_i = clamp_i32(p->integral + q16_mul(p->ki, err), p->out_min, p->out_max);
    int32_t raw_out = P + cand_i + D;
    int32_t out = clamp_i32(raw_out, p->out_min, p->out_max);

    /* Conditional Integration: chỉ chốt I nếu không đẩy bão hòa nặng thêm */
    if ((raw_out == out) || ((raw_out > p->out_max) && (err < 0)) || ((raw_out < p->out_min) && (err > 0))) {
        p->integral = cand_i;
    }
    return out;
}

int main(void) {
    pid_q16_t pid = {
        .kp = FLOAT_TO_Q16(2.0f),
        .ki = FLOAT_TO_Q16(0.35f),
        .kd = FLOAT_TO_Q16(0.4f),
        .out_min = FLOAT_TO_Q16(0.0f),
        .out_max = FLOAT_TO_Q16(100.0f)
    };
    int32_t temp = FLOAT_TO_Q16(25.0f);
    int32_t sp   = FLOAT_TO_Q16(60.0f);
    for (int k = 0; k < 15; k++) {
        int32_t pwm = pid_step(&pid, sp, temp);
        /* Mô phỏng lò nhiệt quán tính bậc 1: temp += 0.12*pwm - 0.08*(temp - 25) */
        temp += q16_mul(FLOAT_TO_Q16(0.12f), pwm) - q16_mul(FLOAT_TO_Q16(0.08f), temp - FLOAT_TO_Q16(25.0f));
        printf("Step %2d | Temp=%5.2f C | PWM=%5.2f%%\\n", k, (double)temp / Q16_ONE, (double)pwm / Q16_ONE);
    }
    return 0;
}`,
      explain: 'Trên các chip giá rẻ STM32F0/F1/G0 không có bộ tăng tốc dấu phẩy động FPU, dùng `float`/`double` buộc trình biên dịch kéo vào hàng KB thư viện phần mềm chậm chạp. Fixed-Point Q16.16 cho độ phân giải `1/65536 ≈ 0.000015` mà chỉ tốn vài lệnh CPU!',
      practiceChallenge: 'Thử đổi `sp` đột ngột từ `60°C` xuống `40°C` ở bước 10 và so sánh đồ thị PWM giữa Derivative-on-Measurement và Derivative-on-Error.',
      vibePrompt: 'Viết module `pid_fixed.h/.c` chuẩn MISRA-C dùng Q16.16 có lọc thông thấp bậc 1 cho khâu D (tránh khuếch đại nhiễu ADC), hỗ trợ Bumpless Transfer khi chuyển giữa chế độ Manual/Auto, và in dữ liệu CSV để vẽ biểu đồ đáp ứng bước.',
      vibeChecklist: [
        'Xác nhận mọi phép nhân Q16.16 đều ép sang `int64_t` trước khi dịch phải 16 bit để không bị tràn số (overflow).',
        'Xác nhận Anti-Windup vẫn cho phép tích phân giảm trở lại ngay khi sai số đổi dấu.'
      ]
    },
    {
      id: 'lab-27',
      stage: 'E1',
      difficulty: 'Trung bình',
      title: 'Bài 27: Đọc Cảm biến Nhiệt NTC bằng Bảng Tra (LUT) & Nội suy Tuyến tính',
      objective: 'Biết kỹ thuật thay thế hàm toán học nặng Flash (`logf`, `powf` của phương trình Steinhart-Hart) bằng bảng tra `const` đặt trong Flash kết hợp tìm kiếm nhị phân & nội suy tuyến tính siêu nhanh.',
      problem: 'Cho bảng tra `const` gồm các cặp `(adc_raw, temp_x10)` của cảm biến nhiệt NTC 10kΩ mắc phân áp với R=10kΩ trên ADC 12-bit (`0..4095`). Viết hàm `ntc_adc_to_temp_x10(uint16_t adc)` trả về nhiệt độ đơn vị `0.1°C` (ví dụ `254` = `25.4°C`) bằng tìm kiếm nhị phân và nội suy tuyến tính, có kẹp biên an toàn khi đứt dây (`adc ≈ 0` hoặc `4095`).',
      starterCode: `#include <stdint.h>
#include <stdio.h>

typedef struct {
    uint16_t adc;
    int16_t  temp_x10; // Đơn vị 0.1 độ C (ví dụ 250 = 25.0 C)
} ntc_point_t;

/* Bảng tra sắp xếp tăng dần theo adc (NTC nối lên VCC, R cố định xuống GND) */
static const ntc_point_t NTC_LUT[] = {
    {  720,   0 },   //  0.0 C
    { 1120, 100 },   // 10.0 C
    { 1580, 200 },   // 20.0 C
    { 2048, 250 },   // 25.0 C (NTC = 10k = R -> nửa thang 4096)
    { 2510, 350 },   // 35.0 C
    { 2980, 500 },   // 50.0 C
    { 3420, 700 },   // 70.0 C
    { 3760, 950 }    // 95.0 C
};
#define NTC_LUT_LEN (sizeof(NTC_LUT) / sizeof(NTC_LUT[0]))

int16_t ntc_adc_to_temp_x10(uint16_t adc) {
    /* TODO: Kẹp 2 đầu bảng, tìm khoảng [lo, hi] và nội suy tuyến tính thuần số nguyên */
    (void)adc;
    return 0;
}`,
      hints: [
        'Nếu `adc <= NTC_LUT[0].adc` trả về `NTC_LUT[0].temp_x10`; nếu `adc >= NTC_LUT[NTC_LUT_LEN - 1].adc` trả về điểm cuối.',
        'Công thức nội suy: `t = t0 + (int32_t)(adc - a0) * (t1 - t0) / (a1 - a0)` — dùng `int32_t` cho tử số để không tràn `int16_t`!'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>

typedef struct {
    uint16_t adc;
    int16_t  temp_x10;
} ntc_point_t;

static const ntc_point_t NTC_LUT[] = {
    {  720,   0 },
    { 1120, 100 },
    { 1580, 200 },
    { 2048, 250 },
    { 2510, 350 },
    { 2980, 500 },
    { 3420, 700 },
    { 3760, 950 }
};
#define NTC_LUT_LEN (sizeof(NTC_LUT) / sizeof(NTC_LUT[0]))

int16_t ntc_adc_to_temp_x10(uint16_t adc) {
    if (adc <= NTC_LUT[0].adc) return NTC_LUT[0].temp_x10;
    if (adc >= NTC_LUT[NTC_LUT_LEN - 1].adc) return NTC_LUT[NTC_LUT_LEN - 1].temp_x10;

    size_t lo = 0, hi = NTC_LUT_LEN - 1;
    while (hi - lo > 1) {
        size_t mid = lo + ((hi - lo) >> 1);
        if (NTC_LUT[mid].adc <= adc) lo = mid;
        else hi = mid;
    }

    int32_t a0 = NTC_LUT[lo].adc, a1 = NTC_LUT[hi].adc;
    int32_t t0 = NTC_LUT[lo].temp_x10, t1 = NTC_LUT[hi].temp_x10;
    /* Cộng nửa mẫu số để làm tròn gần nhất */
    int32_t num = (int32_t)(adc - a0) * (t1 - t0);
    int32_t den = a1 - a0;
    return (int16_t)(t0 + (num + (den / 2)) / den);
}

int main(void) {
    uint16_t tests[] = { 500, 1350, 2048, 2745, 3900 };
    for (size_t i = 0; i < 5; i++) {
        int16_t t = ntc_adc_to_temp_x10(tests[i]);
        printf("ADC=%4u -> %d.%d C\\n", tests[i], t / 10, (t < 0 ? -t : t) % 10);
    }
    return 0;
}`,
      explain: 'Thư viện `<math.h>` (hàm `log()`) có thể ngốn 4–8KB Flash và hàng nghìn chu kỳ CPU. Bảng tra `const` (nằm gọn trong `.rodata` Flash) + nội suy tuyến tính chỉ mất ~100 byte Flash và chạy xong trong chưa tới 1 micro-giây!',
      practiceChallenge: 'Bổ sung hàm phát hiện lỗi cảm biến: trả về mã lỗi `NTC_ERR_OPEN` nếu `adc < 50` (đứt dây NTC) và `NTC_ERR_SHORT` nếu `adc > 4045` (chập dây NTC).',
      vibePrompt: 'Viết script Python sinh tự động bảng tra C `const ntc_point_t` gồm 33 điểm cách đều nhau trên thang ADC (bước 128) cho NTC 10k B=3950 để đổi phép tìm kiếm nhị phân thành phép truy cập chỉ mục trực tiếp `O(1)` (`idx = adc >> 7`)!',
      vibeChecklist: [
        'Kiểm tra bảng `NTC_LUT` có khai báo `const` để nằm ở Flash thay vì chiếm RAM.',
        'Kiểm tra phép nhân nội suy dùng `int32_t` và không bao giờ chia cho 0 (`a1 > a0`).'
      ]
    },
    {
      id: 'lab-28',
      stage: 'E2',
      difficulty: 'Trung bình',
      title: 'Bài 28: Giải mã Núm xoay Công nghiệp (Rotary Encoder Quadrature) bằng Bảng 16 Trạng thái',
      objective: 'Đọc núm xoay EC11 / Encoder công nghiệp chính xác tuyệt đối không bao giờ nhảy cóc hay đếm sai do dội tiếp điểm cơ khí, áp dụng được cho cả Polling Timer 1ms lẫn EXTI.',
      problem: 'Hai chân pha `A` và `B` của Encoder tạo trạng thái 2-bit `curr = (A << 1) | B`. Ghép trạng thái cũ và mới thành chỉ số 4-bit `idx = (prev << 2) | curr` (`0..15`) để tra bảng bước hợp lệ `{-1, 0, +1}`. Các chuyển đổi nhiễu dội hoặc nhảy 2 bit cùng lúc (`00 -> 11`) tự động trả về `0`!',
      starterCode: `#include <stdint.h>
#include <stdio.h>

/* Bảng tra 16 chuyển đổi: index = (prev_AB << 2) | curr_AB
 * Chiều thuận CW: 00 -> 01 -> 11 -> 10 -> 00 (+1)
 * Chiều nghịch CCW: 00 -> 10 -> 11 -> 01 -> 00 (-1)
 */
static const int8_t QEM_TABLE[16] = {
    /* TODO: Điền đúng 16 giá trị {-1, 0, +1} */
    0, 0, 0, 0,  0, 0, 0, 0,  0, 0, 0, 0,  0, 0, 0, 0
};

typedef struct {
    uint8_t prev_ab;
    int32_t quarter_steps; // 4 quarter_steps = 1 khấc (detent) của EC11
} encoder_t;

void encoder_init(encoder_t *enc, uint8_t a, uint8_t b) {
    enc->prev_ab = (uint8_t)(((a & 1U) << 1) | (b & 1U));
    enc->quarter_steps = 0;
}

int32_t encoder_update(encoder_t *enc, uint8_t a, uint8_t b) {
    /* TODO: Cập nhật quarter_steps từ QEM_TABLE và trả về số khấc (quarter_steps / 4) */
    (void)enc; (void)a; (void)b;
    return 0;
}`,
      hints: [
        'Liệt kê từng cặp `(prev -> curr)`: `00->01 (idx 1) = +1`, `01->11 (idx 7) = +1`, `11->10 (idx 14) = +1`, `10->00 (idx 8) = +1`.',
        'Chiều ngược lại: `00->10 (idx 2) = -1`, `10->11 (idx 11) = -1`, `11->01 (idx 13) = -1`, `01->00 (idx 4) = -1`. Các ô còn lại (giữ nguyên hoặc nhảy 2 bit) bằng `0`!'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>

static const int8_t QEM_TABLE[16] = {
     0, +1, -1,  0,
    -1,  0,  0, +1,
    +1,  0,  0, -1,
     0, -1, +1,  0
};

typedef struct {
    uint8_t prev_ab;
    int32_t quarter_steps;
} encoder_t;

void encoder_init(encoder_t *enc, uint8_t a, uint8_t b) {
    enc->prev_ab = (uint8_t)(((a & 1U) << 1) | (b & 1U));
    enc->quarter_steps = 0;
}

int32_t encoder_update(encoder_t *enc, uint8_t a, uint8_t b) {
    uint8_t curr = (uint8_t)(((a & 1U) << 1) | (b & 1U));
    uint8_t idx  = (uint8_t)((enc->prev_ab << 2) | curr);
    enc->quarter_steps += QEM_TABLE[idx];
    enc->prev_ab = curr;
    return enc->quarter_steps / 4;
}

int main(void) {
    encoder_t enc;
    encoder_init(&enc, 0, 0);
    /* Mô phỏng 1 khấc xoay thuận kèm dội tiếp điểm ở giữa (01 <-> 00) */
    const uint8_t seq[][2] = {
        {0,1}, {0,0}, {0,1}, /* dội tiếp điểm! */
        {1,1}, {1,0}, {0,0}  /* hoàn thành 1 khấc CW */
    };
    for (size_t i = 0; i < 6; i++) {
        int32_t det = encoder_update(&enc, seq[i][0], seq[i][1]);
        printf("A=%u B=%u -> qsteps=%2d | detents=%d\\n", seq[i][0], seq[i][1], enc.quarter_steps, det);
    }
    return 0;
}`,
      explain: 'Vì mỗi lần dội tiếp điểm (`00 -> 01 -> 00 -> 01`) cộng `+1`, rồi `-1`, rồi `+1` nên tổng sai số triệt tiêu hoàn toàn về đúng vị trí thật — không cần mạch RC hay `delay()` chống dội phức tạp!',
      practiceChallenge: 'Thêm gia tốc xoay (Velocity Acceleration): nếu khoảng thời gian giữa 2 khấc < 40ms thì tăng giá trị điều chỉnh thêm ±5 thay vì ±1 (giống núm chỉnh tần số/áp trên máy nguồn phòng lab!).',
      vibePrompt: 'Tích hợp thuật toán bảng trạng thái 16 ô trên vào ngắt Timer 1kHz trên STM32 để đọc đồng thời 3 núm xoay EC11 kèm nút nhấn trục giữa, đẩy sự kiện xoay vào Ring Buffer cho vòng lặp chính hiển thị lên màn hình OLED.',
      vibeChecklist: [
        'Kiểm tra biến chia sẻ giữa ISR Timer 1kHz và `main()` dùng `volatile` hoặc cơ chế đọc nguyên tử.',
        'Xác nhận chân GPIO nối Encoder được bật Pull-Up (nội hoặc trở 10kΩ ngoài).'
      ]
    },
    {
      id: 'lab-29',
      stage: 'E2',
      difficulty: 'Trung bình',
      title: 'Bài 29: Bộ Phân tích Khung Truyền Nhị phân FSM + CRC16-CCITT (Chuẩn RS485/Telemetry)',
      objective: 'Xây dựng bộ giải mã khung truyền chịu lỗi đường truyền công nghiệp: tự lọc rác đầu khung, chống tràn độ dài, kiểm tra CRC16-CCITT (0x1021) từng byte không cần chờ cả gói.',
      problem: 'Viết hàm `proto_feed_byte(parser_t *p, uint8_t byte)` xử lý khung `[0xAA][0x55][LEN][CMD][PAYLOAD (LEN bytes)][CRC_HI][CRC_LO]`. CRC16-CCITT (init `0xFFFF`, poly `0x1021`) tính phủ từ `LEN`, `CMD` đến hết `PAYLOAD`. Trả về `1` khi nhận trọn gói hợp lệ, `-1` khi sai CRC hoặc `LEN > MAX_PAYLOAD`, và tự quay về `ST_SOF1` chờ gói kế tiếp!',
      starterCode: `#include <stdint.h>
#include <stdio.h>

#define PROTO_MAX_PAYLOAD 32

typedef enum {
    ST_SOF1 = 0, ST_SOF2, ST_LEN, ST_CMD, ST_PAYLOAD, ST_CRC_HI, ST_CRC_LO
} proto_state_t;

typedef struct {
    proto_state_t state;
    uint8_t  len, cmd, idx;
    uint8_t  payload[PROTO_MAX_PAYLOAD];
    uint16_t rx_crc;
    uint16_t calc_crc;
} proto_parser_t;

static uint16_t crc16_ccitt_update(uint16_t crc, uint8_t data) {
    crc ^= (uint16_t)data << 8;
    for (int i = 0; i < 8; i++) {
        crc = (crc & 0x8000U) ? (uint16_t)((crc << 1) ^ 0x1021U) : (uint16_t)(crc << 1);
    }
    return crc;
}

int proto_feed_byte(proto_parser_t *p, uint8_t b) {
    /* TODO: Viết switch(p->state) phân tích từng byte an toàn */
    (void)p; (void)b;
    return 0;
}`,
      hints: [
        'Ở `ST_SOF2`, nếu byte nhận được không phải `0x55`, kiểm tra xem nó có phải `0xAA` không (trường hợp chuỗi `0xAA 0xAA 0x55`!) để không bỏ lỡ đầu gói thật!',
        'Ở `ST_LEN`, nếu `b > PROTO_MAX_PAYLOAD` lập tức đặt `p->state = ST_SOF1` và trả `-1` để không bao giờ tràn bộ đệm `payload[]`!'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>

#define PROTO_MAX_PAYLOAD 32

typedef enum {
    ST_SOF1 = 0, ST_SOF2, ST_LEN, ST_CMD, ST_PAYLOAD, ST_CRC_HI, ST_CRC_LO
} proto_state_t;

typedef struct {
    proto_state_t state;
    uint8_t  len, cmd, idx;
    uint8_t  payload[PROTO_MAX_PAYLOAD];
    uint16_t rx_crc;
    uint16_t calc_crc;
} proto_parser_t;

static uint16_t crc16_ccitt_update(uint16_t crc, uint8_t data) {
    crc ^= (uint16_t)data << 8;
    for (int i = 0; i < 8; i++) {
        crc = (crc & 0x8000U) ? (uint16_t)((crc << 1) ^ 0x1021U) : (uint16_t)(crc << 1);
    }
    return crc;
}

int proto_feed_byte(proto_parser_t *p, uint8_t b) {
    switch (p->state) {
    case ST_SOF1:
        if (b == 0xAA) p->state = ST_SOF2;
        return 0;
    case ST_SOF2:
        if (b == 0x55) p->state = ST_LEN;
        else if (b != 0xAA) p->state = ST_SOF1;
        return 0;
    case ST_LEN:
        if (b > PROTO_MAX_PAYLOAD) { p->state = ST_SOF1; return -1; }
        p->len = b;
        p->idx = 0;
        p->calc_crc = crc16_ccitt_update(0xFFFFU, b);
        p->state = ST_CMD;
        return 0;
    case ST_CMD:
        p->cmd = b;
        p->calc_crc = crc16_ccitt_update(p->calc_crc, b);
        p->state = (p->len == 0) ? ST_CRC_HI : ST_PAYLOAD;
        return 0;
    case ST_PAYLOAD:
        p->payload[p->idx++] = b;
        p->calc_crc = crc16_ccitt_update(p->calc_crc, b);
        if (p->idx >= p->len) p->state = ST_CRC_HI;
        return 0;
    case ST_CRC_HI:
        p->rx_crc = (uint16_t)b << 8;
        p->state = ST_CRC_LO;
        return 0;
    case ST_CRC_LO:
        p->rx_crc |= b;
        p->state = ST_SOF1;
        return (p->rx_crc == p->calc_crc) ? 1 : -1;
    default:
        p->state = ST_SOF1;
        return -1;
    }
}

int main(void) {
    /* Tạo khung hợp lệ: LEN=2, CMD=0x10, PAYLOAD={0x12, 0x34} kèm 3 byte nhiễu phía trước */
    uint8_t body[] = { 0x02, 0x10, 0x12, 0x34 };
    uint16_t crc = 0xFFFFU;
    for (size_t i = 0; i < 4; i++) crc = crc16_ccitt_update(crc, body[i]);

    uint8_t stream[] = { 0x00, 0xFF, 0xAA, 0xAA, 0x55, 0x02, 0x10, 0x12, 0x34, (uint8_t)(crc >> 8), (uint8_t)(crc & 0xFF) };
    proto_parser_t p = {0};
    for (size_t i = 0; i < sizeof(stream); i++) {
        int r = proto_feed_byte(&p, stream[i]);
        if (r == 1) printf("OK! CMD=0x%02X LEN=%u DATA={0x%02X, 0x%02X}\\n", p.cmd, p.len, p.payload[0], p.payload[1]);
    }
    return 0;
}`,
      explain: 'Kết hợp bộ Parser FSM này với UART DMA Circular + Ring Buffer (Bài 8), firmware của bạn có thể nhận hàng chục nghìn gói tin/giây qua RS485/BLE mà không bao giờ bị treo hay lệch khung khi dây bị rút cắm đột ngột!',
      practiceChallenge: 'Thêm cơ chế Inter-Byte Timeout (50ms): nếu đang dở ở trạng thái `ST_PAYLOAD` mà 50ms không có byte mới thì tự reset `p->state = ST_SOF1` để gói sau không bị nuốt mất.',
      vibePrompt: 'Viết thêm hàm `proto_encode()` đóng gói phản hồi và thay `crc16_ccitt_update` dạng vòng lặp bit bằng bảng tra `const uint16_t CRC16_LUT[256]` (nhanh gấp 8 lần) kèm bộ test fuzz 1.000 byte nhiễu ngẫu nhiên.',
      vibeChecklist: [
        'Kiểm tra xử lý đúng trường hợp `LEN == 0` (gói lệnh không có payload) và chuỗi trùng lặp `0xAA 0xAA 0x55`.',
        'Xác nhận kiểm tra `b > PROTO_MAX_PAYLOAD` nằm TRƯỚC khi ghi bất kỳ byte nào vào `payload[]`.'
      ]
    },
    {
      id: 'lab-30',
      stage: 'E2',
      difficulty: 'Nâng cao',
      title: 'Bài 30: Điều khiển Động cơ Bước (Stepper Motor) Tăng/Giảm tốc Hình thang bằng Timer ARR',
      objective: 'Hiểu nguyên lý sinh quỹ đạo tăng tốc / giữ tốc / giảm tốc mượt (Trapezoidal Motion Profile) bằng cách cập nhật thanh ghi `TIMx->ARR` trong ngắt Timer — nền tảng của máy CNC, máy in 3D và cánh tay Robot.',
      problem: 'Nếu xuất xung tốc độ cao đột ngột, động cơ bước sẽ bị trượt bước (stall) do quán tính cơ khí. Áp dụng công thức xấp xỉ David Austin `c_n = c_{n-1} - (2 * c_{n-1}) / (4*n + 1)` để tính khoảng trễ Timer `ARR` cho từng bước tăng tốc → chạy đều ở `arr_min` → giảm tốc về dừng đúng tổng số bước `total_steps`!',
      starterCode: `#include <stdint.h>
#include <stdio.h>

typedef struct {
    uint32_t total_steps;
    uint32_t step_count;
    uint32_t decel_start;
    uint32_t arr_cur;     // Giá trị Timer ARR hiện tại (lớn = chậm, nhỏ = nhanh)
    uint32_t arr_min;     // Giới hạn tốc độ tối đa
    uint32_t accel_n;     // Chỉ số bước trong pha tăng/giảm tốc
    uint8_t  running;
} stepper_t;

void stepper_start(stepper_t *s, uint32_t steps, uint32_t arr_start, uint32_t arr_min) {
    /* TODO: Khởi tạo trạng thái, đặt điểm bắt đầu giảm tốc */
    (void)s; (void)steps; (void)arr_start; (void)arr_min;
}

/* Gọi trong ngắt Timer mỗi khi phát xong 1 xung STEP; trả về ARR cho xung tiếp theo (0 = dừng) */
uint32_t stepper_on_step_isr(stepper_t *s) {
    /* TODO: Tăng tốc bằng c_n = c - (2*c)/(4*n+1), giữ tốc ở arr_min, giảm tốc khi tới decel_start */
    (void)s;
    return 0;
}`,
      hints: [
        'Nếu tổng số bước quá ngắn (chưa kịp đạt `arr_min` đã đi quá nửa quãng đường `total_steps / 2`), đỉnh hình thang trở thành hình tam giác và bắt đầu giảm tốc từ giữa quãng đường!',
        'Pha giảm tốc dùng đúng công thức ngược: `arr_cur = arr_cur + (2 * arr_cur) / (4 * accel_n - 1)` với `accel_n` giảm dần về 1.'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>

typedef struct {
    uint32_t total_steps;
    uint32_t step_count;
    uint32_t ramp_steps;
    uint32_t arr_cur;
    uint32_t arr_min;
    uint32_t accel_n;
    uint8_t  running;
} stepper_t;

void stepper_start(stepper_t *s, uint32_t steps, uint32_t arr_start, uint32_t arr_min) {
    s->total_steps = steps;
    s->step_count  = 0;
    s->ramp_steps  = 0;
    s->arr_cur     = arr_start;
    s->arr_min     = arr_min;
    s->accel_n     = 0;
    s->running     = (steps > 0) ? 1 : 0;
}

uint32_t stepper_on_step_isr(stepper_t *s) {
    if (!s->running) return 0;
    s->step_count++;
    if (s->step_count >= s->total_steps) {
        s->running = 0;
        return 0;
    }

    uint32_t rem = s->total_steps - s->step_count;
    if (rem <= s->ramp_steps) {
        /* Pha giảm tốc đối xứng */
        if (s->accel_n > 1) {
            s->arr_cur = s->arr_cur + (2U * s->arr_cur) / (4U * s->accel_n - 1U);
            s->accel_n--;
        }
    } else if (s->arr_cur > s->arr_min && s->step_count < (s->total_steps / 2U)) {
        /* Pha tăng tốc mượt theo David Austin */
        s->accel_n++;
        uint32_t delta = (2U * s->arr_cur) / (4U * s->accel_n + 1U);
        s->arr_cur = (s->arr_cur > delta + s->arr_min) ? (s->arr_cur - delta) : s->arr_min;
        s->ramp_steps = s->accel_n;
    }
    return s->arr_cur;
}

int main(void) {
    stepper_t m;
    stepper_start(&m, 20, 4000, 1200); // Timer 1MHz: bắt đầu 250Hz -> max ~833Hz
    printf("Step  0 | ARR=%4u\\n", m.arr_cur);
    uint32_t next;
    while ((next = stepper_on_step_isr(&m)) != 0) {
        printf("Step %2u | ARR=%4u (f=%4u Hz)\\n", m.step_count, next, 1000000U / next);
    }
    printf("Stopped cleanly at step %u!\\n", m.step_count);
    return 0;
}`,
      explain: 'Thuật toán David Austin chỉ dùng toàn phép cộng/trừ/nhân/chia số nguyên nên chạy gọn trong ngắt Timer tốc độ 50kHz mà không cần hàm `sqrt()` nặng nề — bí quyết nằm sau các firmware máy in 3D (Marlin/Klipper)!',
      practiceChallenge: 'Thử nghiệm trường hợp quãng đường rất ngắn (`steps = 6`) để kiểm chứng quỹ đạo tự co thành hình tam giác cân và dừng êm ái không vượt quá `total_steps`.',
      vibePrompt: 'Gắn thuật toán `stepper_t` trên vào thanh ghi `TIM2` STM32 (bật `ARPE` preload + Output Compare Toggle phát xung ra chân STEP của driver TMC2209/A4988), có hỗ trợ công tắc hành trình Endstop dừng khẩn cấp.',
      vibeChecklist: [
        'Xác nhận bật `TIM_CR1_ARPE` để giá trị `ARR` mới nạp mượt ở sự kiện Update, không tạo xung bị cắt cụt (glitch).',
        'Xác nhận phép chia không bao giờ chia cho 0 khi `accel_n` giảm về 1.'
      ]
    },
    {
      id: 'lab-31',
      stage: 'E3',
      difficulty: 'Trung bình',
      title: 'Bài 31: Chuỗi Lọc Nhiễu Tín hiệu Số (Median-5 + Moving Average + Hysteresis Schmitt Trigger)',
      objective: 'Làm chủ chuỗi 3 tầng xử lý tín hiệu cảm biến thực tế: loại xung gai đột biến bằng Median-5, làm mượt bằng Moving Average và chống đóng/ngắt Relay liên hồi (chattering) bằng Hysteresis.',
      problem: 'Cảm biến siêu âm/ADC trong môi trường công nghiệp hay xuất hiện xung nhiễu gai (ví dụ chuỗi `250, 252, 9999, 251, 249`). Nếu chỉ dùng trung bình cộng, xung `9999` làm vọt kết quả lên `2200` kích hoạt sai Relay! Hãy cài đặt hàm lọc `median5()` → `movavg_push()` → `hysteresis_update(val, low_th, high_th)`!',
      starterCode: `#include <stdint.h>
#include <stdio.h>
#include <stdbool.h>

/* Tầng 1: Lọc trung vị 5 mẫu (loại sạch xung nhiễu gai 1-2 mẫu) */
int32_t median5(const int32_t in[5]) {
    /* TODO: Copy sang mảng tạm 5 phần tử, sắp xếp insertion sort rồi lấy phần tử [2] */
    (void)in;
    return 0;
}

/* Tầng 2: Trung bình trượt cửa sổ 4 mẫu (O(1) nhờ duy trì running_sum) */
typedef struct {
    int32_t buf[4];
    int32_t sum;
    uint8_t idx, count;
} movavg4_t;

int32_t movavg4_push(movavg4_t *m, int32_t x) {
    /* TODO */
    (void)m; (void)x;
    return x;
}

/* Tầng 3: Hysteresis chống đóng ngắt Relay liên hồi (Bật >= high_th, Tắt <= low_th) */
bool hysteresis_update(bool cur_state, int32_t val, int32_t low_th, int32_t high_th) {
    /* TODO */
    (void)val; (void)low_th; (void)high_th;
    return cur_state;
}`,
      hints: [
        'Insertion sort trên mảng 5 phần tử cực gọn (~6 dòng code) và chạy nhanh hơn `qsort` rất nhiều.',
        'Trong `movavg4_push`: trước khi ghi đè `m->buf[m->idx]`, nếu `m->count == 4` thì trừ giá trị cũ ra khỏi `m->sum` rồi cộng `x` vào!'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>
#include <stdbool.h>

int32_t median5(const int32_t in[5]) {
    int32_t a[5];
    for (int i = 0; i < 5; i++) a[i] = in[i];
    for (int i = 1; i < 5; i++) {
        int32_t key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
        a[j + 1] = key;
    }
    return a[2];
}

typedef struct {
    int32_t buf[4];
    int32_t sum;
    uint8_t idx, count;
} movavg4_t;

int32_t movavg4_push(movavg4_t *m, int32_t x) {
    if (m->count == 4) m->sum -= m->buf[m->idx];
    else m->count++;
    m->buf[m->idx] = x;
    m->sum += x;
    m->idx = (uint8_t)((m->idx + 1U) & 0x3U);
    return m->sum / (int32_t)m->count;
}

bool hysteresis_update(bool cur_state, int32_t val, int32_t low_th, int32_t high_th) {
    if (!cur_state && val >= high_th) return true;
    if (cur_state  && val <= low_th)  return false;
    return cur_state;
}

int main(void) {
    int32_t raw[] = { 248, 250, 9999, 252, 249, 295, 305, 298, 282, 275 };
    int32_t win[5] = { 248, 248, 248, 248, 248 };
    movavg4_t ma = {0};
    bool relay = false;

    for (size_t i = 0; i < 10; i++) {
        for (int k = 0; k < 4; k++) win[k] = win[k + 1];
        win[4] = raw[i];
        int32_t m5  = median5(win);
        int32_t avg = movavg4_push(&ma, m5);
        relay = hysteresis_update(relay, avg, 280, 300);
        printf("Raw=%4d | Med5=%3d | Avg=%3d | Relay=%s\\n", raw[i], m5, avg, relay ? "ON" : "OFF");
    }
    return 0;
}`,
      explain: 'Kết hợp bộ lọc phi tuyến (Median diệt xung gai) + bộ lọc tuyến tính (Moving Average diệt nhiễu trắng) + Hysteresis (chống rung Relay vùng biên) là công thức kinh điển giúp thiết bị công nghiệp chạy êm ru giữa xưởng nhiều biến tần nhiễu điện từ!',
      practiceChallenge: 'Thay `movavg4_t` thành kích thước bất kỳ `N = 8` hoặc `16` (lũy thừa của 2 để phép chia `/ N` tối ưu thành dịch bit `>> 3` / `>> 4`) và đo thời gian trễ đáp ứng bậc thang.',
      vibePrompt: 'Đóng gói chuỗi lọc 3 tầng trên thành module `sensor_filter.h/.c` hỗ trợ đa kênh độc lập (ví dụ 4 cảm biến nhiệt/áp suất cùng lúc), có thêm phát hiện cảm biến đứng hình (Stuck-at Sensor Fault) nếu 50 mẫu liên tiếp không dao động.',
      vibeChecklist: [
        'Xác nhận `median5()` KHÔNG sửa mảng đầu vào gốc (truyền `const int32_t in[5]`).',
        'Xác nhận `low_th < high_th` trong Hysteresis để tạo dải trễ dương hợp lệ.'
      ]
    },
    {
      id: 'lab-32',
      stage: 'E4',
      difficulty: 'Nâng cao',
      title: 'Bài 32: Lưu Cấu hình An toàn trên Flash Nội (Dual-Page Ping-Pong + CRC32 Chống Mất Điện)',
      objective: 'Tự thiết kế cơ chế lưu tham số cấu hình (Calibration, ngưỡng báo động, ID thiết bị) vào Flash nội MCU sao cho rút điện đột ngột ĐÚNG LÚC ĐANG XÓA/GHI vẫn phục hồi nguyên vẹn bản cũ!',
      problem: 'Giả lập 2 trang Flash (`pageA`, `pageB`). Mỗi bản ghi cấu hình có tiêu đề `magic = 0x5A5A1234`, số thứ tự tăng dần `seq`, dữ liệu `cfg` và mã kiểm tra `crc32`. Khi `cfg_save()`: ghi vào trang CÒN LẠI (không phải trang đang hoạt động!) với `seq + 1` và `crc32` mới. Khi `cfg_load()`: kiểm tra CRC cả 2 trang, nếu cả 2 hợp lệ thì chọn trang có `seq` LỚN HƠN!',
      starterCode: `#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <stdbool.h>

#define CFG_MAGIC 0x5A5A1234U

typedef struct {
    uint16_t device_id;
    int16_t  temp_offset_x10;
    uint32_t baudrate;
} app_cfg_t;

typedef struct {
    uint32_t  magic;
    uint32_t  seq;
    app_cfg_t data;
    uint32_t  crc32;
} flash_slot_t;

/* Giả lập 2 Page Flash (mỗi khi xóa về toàn 0xFF) */
static flash_slot_t g_flash_page[2];

static uint32_t calc_crc32(const uint8_t *buf, size_t len) {
    uint32_t crc = 0xFFFFFFFFU;
    for (size_t i = 0; i < len; i++) {
        crc ^= buf[i];
        for (int b = 0; b < 8; b++) crc = (crc & 1U) ? ((crc >> 1) ^ 0xEDB88320U) : (crc >> 1);
    }
    return ~crc;
}

bool slot_is_valid(const flash_slot_t *s) {
    /* TODO 1: Kiểm tra magic và crc32 phủ từ đầu struct đến trước trường crc32 */
    (void)s;
    return false;
}

bool cfg_load(app_cfg_t *out, uint8_t *active_slot, uint32_t *active_seq) {
    /* TODO 2: Kiểm tra cả 2 slot; nếu cả 2 hợp lệ chọn slot có seq lớn hơn */
    (void)out; (void)active_slot; (void)active_seq;
    return false;
}`,
      hints: [
        'Độ dài dữ liệu tính CRC là `offsetof(flash_slot_t, crc32)` (nhớ `memset` bản ghi tạm về `0x00` trước khi gán từng trường để byte padding không chứa rác!).',
        'Khi `cfg_save()`: ghi vào `target = active_slot ^ 1U`, tăng `seq = active_seq + 1U`, chỉ sau khi ghi xong mới đổi `active_slot = target`!'
      ],
      solutionCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <string.h>
#include <stdbool.h>

#define CFG_MAGIC 0x5A5A1234U

typedef struct {
    uint16_t device_id;
    int16_t  temp_offset_x10;
    uint32_t baudrate;
} app_cfg_t;

typedef struct {
    uint32_t  magic;
    uint32_t  seq;
    app_cfg_t data;
    uint32_t  crc32;
} flash_slot_t;

static flash_slot_t g_flash_page[2];

static uint32_t calc_crc32(const uint8_t *buf, size_t len) {
    uint32_t crc = 0xFFFFFFFFU;
    for (size_t i = 0; i < len; i++) {
        crc ^= buf[i];
        for (int b = 0; b < 8; b++) crc = (crc & 1U) ? ((crc >> 1) ^ 0xEDB88320U) : (crc >> 1);
    }
    return ~crc;
}

bool slot_is_valid(const flash_slot_t *s) {
    if (s->magic != CFG_MAGIC) return false;
    uint32_t expect = calc_crc32((const uint8_t *)s, offsetof(flash_slot_t, crc32));
    return (expect == s->crc32);
}

bool cfg_load(app_cfg_t *out, uint8_t *active_slot, uint32_t *active_seq) {
    bool v0 = slot_is_valid(&g_flash_page[0]);
    bool v1 = slot_is_valid(&g_flash_page[1]);
    if (!v0 && !v1) return false;

    uint8_t pick = 0;
    if (v0 && v1) pick = (g_flash_page[1].seq > g_flash_page[0].seq) ? 1 : 0;
    else pick = v1 ? 1 : 0;

    *out = g_flash_page[pick].data;
    *active_slot = pick;
    *active_seq  = g_flash_page[pick].seq;
    return true;
}

void cfg_save(const app_cfg_t *in, uint8_t *active_slot, uint32_t *active_seq, bool simulate_power_loss) {
    uint8_t target = (*active_slot) ^ 1U;
    flash_slot_t tmp;
    memset(&tmp, 0, sizeof(tmp));
    tmp.magic = CFG_MAGIC;
    tmp.seq   = (*active_seq) + 1U;
    tmp.data  = *in;
    tmp.crc32 = calc_crc32((const uint8_t *)&tmp, offsetof(flash_slot_t, crc32));

    /* Giả lập Erase Page đích về 0xFF rồi ghi dữ liệu */
    memset(&g_flash_page[target], 0xFF, sizeof(flash_slot_t));
    if (simulate_power_loss) {
        /* Mất điện ngay giữa lúc ghi mới chép được nửa struct! */
        memcpy(&g_flash_page[target], &tmp, sizeof(flash_slot_t) / 2);
        return;
    }
    g_flash_page[target] = tmp;
    *active_slot = target;
    *active_seq  = tmp.seq;
}

int main(void) {
    memset(g_flash_page, 0xFF, sizeof(g_flash_page));
    uint8_t slot = 1; uint32_t seq = 0;
    app_cfg_t c1 = { .device_id = 42, .temp_offset_x10 = -5, .baudrate = 115200 };
    cfg_save(&c1, &slot, &seq, false);

    app_cfg_t c2 = { .device_id = 99, .temp_offset_x10 = 12, .baudrate = 921600 };
    cfg_save(&c2, &slot, &seq, true); // Cố tình gây mất điện giữa lúc ghi c2!

    app_cfg_t loaded;
    if (cfg_load(&loaded, &slot, &seq)) {
        printf("Phuc hoi an toan sau mat dien! slot=%u seq=%u id=%u baud=%u\\n",
               slot, seq, loaded.device_id, loaded.baudrate);
    }
    return 0;
}`,
      explain: 'Nếu bạn xóa và ghi đè lên đúng 1 trang Flash duy nhất, chỉ cần mất điện trong 20ms lúc đang Erase là thiết bị mất sạch thông số hiệu chuẩn nhà máy! Kiến trúc Ping-Pong 2 trang + CRC32 bảo vệ dữ liệu tuyệt đối 100%.',
      practiceChallenge: 'Nâng cấp thêm kỹ thuật ghi nối tiếp nhiều bản ghi trong cùng 1 trang (Log-Structured Wear-Leveling): chỉ khi trang đầy mới xóa trang kia, tăng độ bền Flash lên thêm 30–60 lần!',
      vibePrompt: 'Chuyển module `flash_cfg.h/.c` sang chạy thật trên 2 Sector cuối của STM32F4 / STM32F1 (gọi `HAL_FLASHEx_Erase` + `HAL_FLASH_Program`), kèm lệnh trong Linker Script `.ld` để giữ riêng 2 Sector đó không cho code tràn vào.',
      vibeChecklist: [
        'Xác nhận Linker Script đã trừ dung lượng 2 Sector cấu hình khỏi vùng `FLASH` chứa firmware.',
        'Xác nhận `memset(&tmp, 0, sizeof(tmp))` trước khi tính CRC32 để byte padding luôn xác định.'
      ]
    },
    {
      id: 'lab-33',
      stage: 'E5',
      difficulty: 'Nâng cao',
      title: 'Bài 33: Quản lý Ngủ Sâu Tiết kiệm Pin (Low-Power Stop Mode + RTC Wake-up & Tính Tuổi thọ Pin)',
      objective: 'Thiết kế vòng đời sản phẩm chạy pin 12 tháng: đo cảm biến nhanh, đẩy gói tin, đưa toàn bộ chân GPIO thừa về `Analog Input`, tắt ngoại vi, ngủ `Stop Mode` (~15µA) chờ RTC đánh thức và tính toán định lượng thời lượng pin.',
      problem: 'Viết khung Firmware Low-Power State Machine cho Node cảm biến pin `CR123A / 18650 (2000mAh)` chạy chu kỳ 60 giây: thức dậy đo & phát LoRa/BLE trong `0.25s` ở dòng `45mA`, ngủ `Stop Mode` trong `59.75s` ở dòng `20µA`. Đồng thời viết hàm tính dòng trung bình `I_avg` và ước tính số ngày hoạt động — so sánh ngay hậu quả nếu quên tắt 1 con LED nguồn `3mA`!',
      starterCode: `#include <stdint.h>
#include <stdio.h>

typedef struct {
    double active_ma;
    double active_sec;
    double sleep_ua;
    double period_sec;
    double battery_mah;
} power_budget_t;

double calc_avg_ma(const power_budget_t *p) {
    /* TODO 1: Tính dòng trung bình (mA) trong 1 chu kỳ period_sec */
    (void)p;
    return 0.0;
}

/* Khung quy trình vào/ra Stop Mode chuẩn trên STM32 (giả lập gọi hàm HAL/LL) */
void enter_stop_mode_sequence(void) {
    /* TODO 2: Liệt kê đúng thứ tự 5 bước:
     * 1) Chờ UART/SPI TX xong (TC=1) -> 2) Tắt cảm biến ngoài -> 3) Đưa GPIO thừa sang Analog
     * 4) Tạm dừng SysTick (tránh SysTick 1ms đánh thức chip ngay lập tức!) -> 5) __WFI() & khôi phục PLL/SysTick
     */
}`,
      hints: [
        'Đổi `sleep_ua` sang mA bằng cách chia `1000.0`: `I_avg = (active_ma * active_sec + (sleep_ua/1000.0) * (period_sec - active_sec)) / period_sec`.',
        'Lỗi kinh điển nhất khi mới làm Stop Mode STM32: QUÊN gọi `HAL_SuspendTick()` (tắt ngắt SysTick 1ms) khiến chip vừa ngủ `WFI` được 0.5ms đã bị SysTick đánh thức dậy!'
      ],
      solutionCode: `#include <stdint.h>
#include <stdio.h>

typedef struct {
    double active_ma;
    double active_sec;
    double sleep_ua;
    double period_sec;
    double battery_mah;
} power_budget_t;

double calc_avg_ma(const power_budget_t *p) {
    double sleep_sec = p->period_sec - p->active_sec;
    double sleep_ma  = p->sleep_ua / 1000.0;
    return (p->active_ma * p->active_sec + sleep_ma * sleep_sec) / p->period_sec;
}

void print_budget(const char *label, const power_budget_t *p) {
    double i_avg = calc_avg_ma(p);
    /* Lấy hệ số sử dụng pin thực tế 80% (tự xả + nội trở) */
    double hours = (p->battery_mah * 0.80) / i_avg;
    printf("%-28s | I_avg = %6.3f mA | Tuoi tho ~ %5.1f ngay (%4.1f thang)\\n",
           label, i_avg, hours / 24.0, hours / (24.0 * 30.0));
}

/* Quy trình chuẩn vào/ra Stop Mode trên STM32 thực tế */
void enter_stop_mode_sequence(void) {
    /* 1. Chờ giao tiếp đang gửi hoàn tất (UART TC=1, SPI BSY=0) */
    /* 2. Cắt nguồn cảm biến ngoài (kéo chân MOSFET nguồn cảm biến về OFF) */
    /* 3. Cấu hình tất cả chân GPIO không dùng -> Analog Input (No Pull) để cắt dòng rò */
    /* 4. Tạm dừng SysTick (HAL_SuspendTick) + đặt lịch RTC WakeUp Timer */
    /* 5. HAL_PWR_EnterSTOPMode(PWR_LOWPOWERREGULATOR_ON, PWR_STOPENTRY_WFI); */
    /* 6. Sau khi thức dậy: STM32 tự chạy lại HSI -> gọi SystemClock_Config() khôi phục PLL + HAL_ResumeTick()! */
}

int main(void) {
    power_budget_t good = { .active_ma = 45.0, .active_sec = 0.25, .sleep_ua = 20.0,   .period_sec = 60.0, .battery_mah = 2000.0 };
    power_budget_t bad  = { .active_ma = 45.0, .active_sec = 0.25, .sleep_ua = 3020.0, .period_sec = 60.0, .battery_mah = 2000.0 };
    print_budget("Chuan Stop Mode (20uA)", &good);
    print_budget("Quen tat LED nguon (+3mA)", &bad);
    return 0;
}`,
      explain: 'Nhìn con số thực tế bạn sẽ thấy ngay sức mạnh của tư duy Low-Power: chuẩn Stop Mode `20µA` giúp pin 2000mAh chạy gần **11 tháng** (`320 ngày`), nhưng chỉ cần quên 1 con LED nguồn `3mA` là tụt thảm xuống còn **21 ngày**!',
      practiceChallenge: 'Thử tính lại tuổi thọ pin nếu tăng chu kỳ gửi từ 60 giây lên 5 phút (300 giây) và tối ưu thời gian thức dậy từ `0.25s` xuống `0.10s`.',
      vibePrompt: 'Viết module `power_mgr.h/.c` cho STM32L4/STM32F4 dùng RTC WakeUp Timer + Stop Mode, có hàm cấu hình tất cả chân GPIO thừa sang Analog và tự động khôi phục xung PLL + ngoại vi sau khi thức dậy.',
      vibeChecklist: [
        'Xác nhận gọi `HAL_SuspendTick()` ngay trước `EnterSTOPMode` và gọi `SystemClock_Config()` + `HAL_ResumeTick()` ngay sau khi tỉnh.',
        'Xác nhận không để chân đang kéo trở Pull-Up ngoài rơi vào trạng thái Output Low khi ngủ (gây rò dòng liên tục!).'
      ]
    },
    {
      id: 'lab-34',
      stage: 'B2',
      difficulty: 'Nâng cao',
      title: 'Bài 34 [Hướng B]: Bộ Ghép Kênh Linux `epoll` + `timerfd` Non-Blocking (UART + CAN + Chu kỳ 100ms)',
      objective: 'Nắm kiến trúc Event Loop chuẩn công nghiệp trên Embedded Linux: 1 tiến trình đơn luồng xử lý đồng thời nhiều nguồn I/O (UART, SocketCAN, TCP, Timer định kỳ) bằng `epoll_wait()` với 0% CPU khi rảnh và không dính Race Condition.',
      problem: 'Viết ứng dụng C trên Linux tạo 1 `epoll` instance, đăng ký `timerfd` chu kỳ 200ms (`TFD_NONBLOCK`) và `STDIN` (giả lập cổng serial/CAN non-blocking). Vòng lặp `epoll_wait()` thức dậy ngay khi có sự kiện mà không tốn CPU polling, đọc sạch `uint64_t expirations` từ `timerfd` và xử lý lệnh đến trong 1 luồng duy nhất!',
      starterCode: `#include <sys/epoll.h>
#include <sys/timerfd.h>
#include <unistd.h>
#include <stdint.h>
#include <stdio.h>
#include <errno.h>

int main(void) {
    /* TODO 1: Tạo epfd = epoll_create1(EPOLL_CLOEXEC) */
    /* TODO 2: Tạo tfd = timerfd_create(CLOCK_MONOTONIC, TFD_NONBLOCK | TFD_CLOEXEC)
     *         và cài itimerspec chu kỳ 200ms */
    /* TODO 3: epoll_ctl(epfd, EPOLL_CTL_ADD, tfd, &ev) */
    /* TODO 4: Vòng lặp epoll_wait() đọc 8 byte uint64_t từ tfd mỗi lần nổ timer */
    return 0;
}`,
      hints: [
        'Bắt buộc phải `read(tfd, &exp, sizeof(exp))` sau mỗi lần `timerfd` báo sẵn sàng — nếu không `epoll_wait` chế độ Level-Triggered sẽ báo liên tục 100% CPU!',
        'Kiểm tra `if (n < 0 && errno == EINTR) continue;` khi gọi `epoll_wait()` để ứng dụng không thoát oan khi nhận tín hiệu hệ thống.'
      ],
      solutionCode: `#include <sys/epoll.h>
#include <sys/timerfd.h>
#include <unistd.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <errno.h>

#define MAX_EVENTS 8

int main(void) {
    int epfd = epoll_create1(EPOLL_CLOEXEC);
    if (epfd < 0) { perror("epoll_create1"); return 1; }

    int tfd = timerfd_create(CLOCK_MONOTONIC, TFD_NONBLOCK | TFD_CLOEXEC);
    if (tfd < 0) { perror("timerfd_create"); close(epfd); return 1; }

    struct itimerspec its;
    memset(&its, 0, sizeof(its));
    its.it_value.tv_nsec    = 200000000L; // 200ms
    its.it_interval.tv_nsec = 200000000L; // Lặp mỗi 200ms
    if (timerfd_settime(tfd, 0, &its, NULL) < 0) {
        perror("timerfd_settime"); close(tfd); close(epfd); return 1;
    }

    struct epoll_event ev = { .events = EPOLLIN, .data.fd = tfd };
    if (epoll_ctl(epfd, EPOLL_CTL_ADD, tfd, &ev) < 0) {
        perror("epoll_ctl"); close(tfd); close(epfd); return 1;
    }

    struct epoll_event events[MAX_EVENTS];
    int ticks = 0;
    printf("[Linux EventLoop] Dang cho su kien epoll (5 nhip timerfd)...\\n");
    while (ticks < 5) {
        int n = epoll_wait(epfd, events, MAX_EVENTS, 1000);
        if (n < 0) {
            if (errno == EINTR) continue;
            perror("epoll_wait");
            break;
        }
        for (int i = 0; i < n; i++) {
            if (events[i].data.fd == tfd) {
                uint64_t exp = 0;
                ssize_t r = read(tfd, &exp, sizeof(exp));
                if (r == (ssize_t)sizeof(exp)) {
                    ticks++;
                    printf("  Tick #%d (expirations=%llu) -> Gui heartbeat / doc cam bien!\\n",
                           ticks, (unsigned long long)exp);
                }
            }
        }
    }

    close(tfd);
    close(epfd);
    return 0;
}`,
      explain: 'Trong lập trình hệ thống Linux nhúng (Gateway IoT, ECU Automotive), mô hình Reactor `epoll` + `timerfd` + `signalfd` + `SocketCAN` giúp quản lý hàng chục giao tiếp đồng thời trong 1 luồng sạch sẽ, dễ debug và cực kỳ tiết kiệm tài nguyên.',
      practiceChallenge: 'Đăng ký thêm `signalfd` bắt tín hiệu `SIGINT`/`SIGTERM` vào cùng `epfd` để khi `systemd` dừng dịch vụ, chương trình dọn dẹp tài nguyên và thoát êm ái (Graceful Shutdown)!',
      vibePrompt: 'Mở rộng chương trình `epoll` trên để lắng nghe đồng thời 1 cổng UART (`/dev/ttyUSB0` cấu hình `termios` raw non-blocking), 1 giao diện SocketCAN (`vcan0`), 1 `timerfd` 500ms gửi heartbeat và 1 `signalfd` thoát an toàn.',
      vibeChecklist: [
        'Xác nhận mọi file descriptor thêm vào `epoll` đều mở ở chế độ `O_NONBLOCK` và xử lý `EAGAIN/EWOULDBLOCK`.',
        'Xác nhận xử lý `EINTR` cho `epoll_wait()` và đóng đủ mọi `fd` trước khi thoát.'
      ]
    }
  ];

  const existingLabIds = new Set(labs.map((l) => l.id));
  V24_LABS.forEach((lab) => {
    if (!existingLabIds.has(lab.id)) {
      labs.push(lab);
    }
  });
})();
