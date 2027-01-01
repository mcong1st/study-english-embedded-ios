window.LexiApp = window.LexiApp || {};

/* Giáo trình chi tiết dạng Trang Bài Giảng cho 52 bài Kỹ thuật Nhúng.
 * Mỗi bài cung cấp: Sơ đồ/Bản đồ ASCII trực quan, Bảng thông số/Thanh ghi trọng tâm,
 * Các bước giải thích sâu, Quy trình thực hành 3 bước và Câu hỏi tự kiểm tra cuối bài.
 */
window.LexiApp.EMBEDDED_LESSON_PAGES = {
  // Chi tiết chuyên sâu viết riêng cho từng bài lõi (bổ sung cho EMBEDDED_DEEP_THEORY)
  details: {
    'e1-l1': {
      diagram: `         Vin (12V)                           R (10kΩ)
            │                      Vin ───────[▓▓▓▓]──────┬──────► Vout (Lọc nhiễu)
         [ R1 ] 30kΩ                                      │
            │                                            === C (100nF)
            ├──────► Vout = 3.0V (Vào ADC)                │
         [ R2 ] 10kΩ                                     GND
            │
           GND                     fc = 1 / (2π × 10k × 100nF) ≈ 159 Hz`,
      tableTitle: 'Bảng chọn nhanh giá trị điện trở & công suất thực tế',
      tableHeaders: ['Ứng dụng mạch', 'Giá trị khuyến nghị', 'Lý do kỹ thuật'],
      tableRows: [
        ['Cầu phân áp đo áp Pin vào ADC', 'R tổng 20kΩ – 60kΩ (sai số 1%)', 'Nhỏ quá gây hao pin/nóng; lớn quá (>100kΩ) tụ lấy mẫu ADC nạp không kịp gây sai số'],
        ['Trở hạn dòng LED báo 3.3V', '330Ω – 1kΩ (0603/0805 1/10W)', 'Dòng LED ~2–5mA đã rất sáng rõ, không làm quá tải chân GPIO'],
        ['Mạch lọc RC chống dội nút nhấn', 'R = 10kΩ, C = 100nF (τ = 1ms)', 'Triệt nhiễu nảy tiếp điểm cơ học ~5–10ms mà không làm trễ cảm giác bấm'],
        ['Cầu phân áp cấp nguồn IC', 'TUYỆT ĐỐI KHÔNG DÙNG', 'Hễ IC hút dòng, áp đầu ra sụt mạnh ngay → bắt buộc dùng LDO hoặc Buck']
      ],
      steps: [
        'Bước 1 — Đọc điện áp nguồn vào lớn nhất (Vin_max) và giới hạn chân nhận (ví dụ ADC STM32 tối đa 3.3V, nên chọn ngưỡng an toàn 3.0V).',
        'Bước 2 — Chọn trước R2 = 10kΩ (mức chuẩn giữ trở kháng đầu vào ADC < 10kΩ), sau đó tính R1 = R2 × (Vin_max / Vout − 1).',
        'Bước 3 — Kiểm tra công suất rơi trên điện trở: P = U² / R. Đảm bảo P thực tế nhỏ hơn 50% công suất định mức (trở dán 0603 chịu tối đa 0.1W).'
      ],
      labChecklist: [
        'Dựng mạch cầu phân áp 12V → 3V trên Falstad/LTspice, thử gắn tải 1kΩ vào Vout để tận mắt thấy vì sao không được cấp nguồn bằng cầu phân áp.',
        'Ráp mạch phân áp thật (5V → 2.5V với 2 trở 10kΩ) trên Breadboard và đo kiểm bằng đồng hồ vạn năng.',
        'Ráp mạch lọc RC (10kΩ + 100nF) với nút nhấn và kiểm tra mức áp ổn định khi nhấn/thả.'
      ],
      selfCheck: {
        q: 'Nếu cần đo điện áp bình ắc quy 12V (khi sạc đầy lên 14.4V) đưa vào chân ADC STM32 (tối đa 3.3V), chọn R2 = 10kΩ thì nên chọn R1 bằng bao nhiêu (chuẩn E24) để an toàn?',
        a: 'Tính R1_min = 10k × (14.4 / 3.0 − 1) = 38kΩ → chọn chuẩn E24 là 39kΩ hoặc 47kΩ (khi 14.4V thì Vout = 14.4 × 10 / 57 = 2.53V, cực kỳ an toàn cho chân ADC!).'
      }
    },
    'e1-l2': {
      diagram: `   +3.3V ────┬───────────────────────┬───► Chân VDD của STM32
             │                       │
           [===] 10uF (Tụ hóa)     [===] 100nF (Tụ gốm X7R — ĐẶT SÁT CHÂN IC < 3mm!)
             │  (Lọc tần thấp)       │  (Cấp xung dòng cao tần tức thời)
            GND                     GND

   +12V ────┬───────────┐
            │           │
         [Cuộn dây]   [▲] Diode Flyback (1N4007 / SS14 — Cathode lên +12V!)
         [ Relay  ]   [│] (Xả dòng ngược an toàn khi MOSFET đột ngột tắt!)
            │           │
            └─────┬─────┘──► Chân Drain (D) của N-MOSFET`,
      tableTitle: 'Phân loại 5 linh kiện sống còn trong mọi bo mạch nhúng',
      tableHeaders: ['Linh kiện', 'Chức năng chính', 'Lưu ý chọn thông số'],
      tableRows: [
        ['Tụ gốm 100nF (MLCC X7R)', 'Lọc nhiễu chuyển mạch cao tần (Decoupling)', 'Mỗi cặp chân VDD/VSS bắt buộc 1 tụ đặt sát chân nhất có thể'],
        ['Tụ hóa / Tantalum (10–100µF)', 'Bù sụt áp tần thấp khi tải bật đột ngột (Bulk)', 'Chọn điện áp chịu đựng ≥ 2× điện áp nguồn (nguồn 5V chọn tụ 16V)'],
        ['Diode Schottky (SS14, SS34)', 'Chỉnh lưu nguồn xung, chống ngược cực sụt áp thấp', 'Sụt áp thuận chỉ ~0.2–0.4V (so với 0.7V của Diode thường 1N4007)'],
        ['Diode Flyback (1N4148/SS14)', 'Dập xung điện áp ngược trên tải cảm (Relay/Motor)', 'Mắc song song ngược chiều với cuộn dây tải cảm'],
        ['Diode TVS (SMBJ5.0A, USBLC6)', 'Kẹp xung phóng tĩnh điện ESD 8–15kV', 'Đặt sát cổng kết nối ngoài (USB, RS485, nút nhấn) nối thẳng xuống GND']
      ],
      steps: [
        'Bước 1 — Đếm số cặp chân VDD/VSS trên vi điều khiển trong Datasheet để bố trí đủ tụ gốm 100nF.',
        'Bước 2 — Kiểm tra toàn bộ mạch xem có tải cuộn dây nào không (Relay, Motor, Solenoid, Còi từ) → bắt buộc gắn Diode Flyback.',
        'Bước 3 — Kiểm tra mọi đường dây đi ra ngoài vỏ hộp (cổng USB, cảm biến dây dài, nút nhấn ngoài) → gắn thêm Diode TVS bảo vệ ESD.'
      ],
      labChecklist: [
        'Dùng đồng hồ thang đo Diode kiểm tra chiều thuận (~0.2V Schottky, ~0.6V silicon) và chiều ngược (OL).',
        'Mô phỏng mạch bật/tắt cuộn cảm 10mH trên LTspice khi CÓ và KHÔNG CÓ Diode Flyback để tận mắt thấy đỉnh xung ngược hàng trăm volt!',
        'Tính chính xác trở hạn dòng cho 3 màu LED (Đỏ Vf≈2.0V, Xanh lá Vf≈2.2V, Xanh dương/Trắng Vf≈3.1V).'
      ],
      selfCheck: {
        q: 'Tại sao tụ gốm 100nF lại lọc nhiễu cao tần tốt hơn rất nhiều so với tụ hóa 100µF dù dung lượng nhỏ hơn 1.000 lần?',
        a: 'Vì tụ hóa có cấu trúc cuộn giấy kim loại nên điện trở nội (ESR) và độ tự cảm ký sinh (ESL) lớn — ở tần số MHz nó hành xử như cuộn cảm chứ không còn là tụ! Tụ gốm MLCC có ESL cực nhỏ nên xả xung MHz gần như tức thì.'
      }
    },
    'e1-l3': {
      diagram: `                   +12V (Nguồn tải công suất)
                     │
                 ┌───┴───┐
                 │  Tải  │  (Động cơ / Relay / LED 12V)
                 │+Diode │  (Flyback nếu là tải cảm)
                 └───┬───┘
                     │  Drain (D)
                     │┌──┘
   STM32_PIN ──[100Ω]┼┤  N-MOSFET Logic-Level (AO3400 / IRLZ44N)
   (0V / 3.3V)       │└──┐
                   [10kΩ]│ Source (S)
                     │   │
                    GND─┴─GND (Chung Mass với STM32!)`,
      tableTitle: 'So sánh nhanh BJT vs MOSFET khi đóng cắt từ chân MCU 3.3V',
      tableHeaders: ['Tiêu chí', 'BJT (2N2222 / S8050)', 'Logic-level MOSFET (AO3400 / IRLZ44N)'],
      tableRows: [
        ['Cơ chế điều khiển', 'Điều khiển bằng DÒNG cực Base (Ib)', 'Điều khiển bằng ĐIỆN ÁP cực Gate (Vgs), ăn dòng DC ≈ 0'],
        ['Tổn hao khi dẫn', 'Sụt áp Vce(sat) ≈ 0.2–0.3V → nóng khi dòng > 1A', 'Rds(on) chỉ 20–50mΩ → chạy 2–5A vẫn mát rượi!'],
        ['Điện trở đi kèm', 'Cần trở Base (1kΩ) tính theo dòng tải / hệ số β', 'Trở Gate nhỏ (47–220Ω hạn dòng nạp tụ Gate) + trở Pull-down 10kΩ'],
        ['Lưu ý chí tử', 'Dòng lớn dễ nóng, tốc độ cắt chậm hơn', 'PHẢI chọn loại Logic-Level có Vgs(th) < 1.5V để mở hoàn toàn ở 3.3V!']
      ],
      steps: [
        'Bước 1 — Tra Datasheet MOSFET: ĐỪNG chỉ nhìn `Vgs(th)` (ngưỡng mới bắt đầu hé mở µA!), hãy nhìn thông số `Rds(on) @ Vgs = 2.5V hoặc 3.3V`.',
        'Bước 2 — Tính tổn hao nhiệt thực tế: P = I_tải² × Rds(on). Ví dụ 3A qua AO3400 (Rds=35mΩ) → P = 9 × 0.035 = 0.315W (rất ổn).',
        'Bước 3 — Luôn gắn trở Pull-down 10kΩ giữa Gate và GND để trong khoảnh khắc MCU khởi động/Reset (chân GPIO thả nổi), tải không tự bật đột ngột!'
      ],
      labChecklist: [
        'Mô phỏng mạch N-MOS đóng cắt tải 12V/1A bằng xung 3.3V trên LTspice, đo Vds khi mở (phải < 0.1V).',
        'Thử rút trở Pull-down 10kΩ trên mạch thật Breadboard rồi chạm tay vào chân Gate để thấy MOSFET tự kích dẫn do tĩnh điện!',
        'Thực hành đóng cắt tải 12V bằng chân STM32 3.3V qua AO3400 hoặc IRLZ44N.'
      ],
      selfCheck: {
        q: 'Tại sao dùng IRF540N cắm thẳng vào chân STM32 3.3V để điều khiển quạt 12V/2A thì MOSFET lại nóng bỏng tay và quạt quay yếu?',
        a: 'Vì IRF540N không phải Logic-level MOSFET (nó cần Vgs = 10V mới mở bão hòa). Ở 3.3V nó nằm trong vùng tuyến tính với Rds lên tới vài ôm, tỏa nhiệt hàng Watt và làm sụt áp tải!'
      }
    },
    'e1-l5': {
      diagram: `Thanh ghi 32-bit mẫu (ví dụ GPIOx->MODER):
Bit:  31 30 | 29 28 | ... | 11 10 | 09 08 | ... | 03 02 | 01 00
Pin:  Pin15 | Pin14 | ... | Pin 5 | Pin 4 | ... | Pin 1 | Pin 0

Muốn đổi Pin 5 (bit 11..10) từ 11 (Analog) sang 01 (Output):
  Giá trị cũ : ... 1 1 ...
  Mask đảo   : ... 0 0 ...  = ~(0x3U << 10)   <-- BẮT BUỘC XÓA CŨ TRƯỚC!
  Sau AND    : ... 0 0 ...
  OR mới     : ... 0 1 ...  =  (0x1U << 10)   <-- RỒI MỚI GHI MỚI!`,
      tableTitle: '6 Phép toán Bitwise & Ứng dụng bắt buộc trong C Nhúng',
      tableHeaders: ['Phép toán', 'Cú pháp chuẩn', 'Công dụng trên thanh ghi'],
      tableRows: [
        ['Bật bit n lên 1 (Set)', 'reg |= (1U << n);', 'Bật xung clock ngoại vi, bật ngắt, bật chân ngõ ra'],
        ['Xóa bit n về 0 (Clear)', 'reg &= ~(1U << n);', 'Tắt ngoại vi, xóa bit cấu hình cũ trước khi ghi mới'],
        ['Đảo bit n (Toggle)', 'reg ^= (1U << n);', 'Đảo trạng thái LED hoặc tạo xung kiểm tra nhịp'],
        ['Đọc bit n (Test)', 'if ((reg >> n) & 1U)', 'Kiểm tra nút nhấn (IDR), kiểm tra cờ trạng thái (SR)'],
        ['Ghi nhóm k bit', 'reg = (reg & ~(mask<<p)) | (val<<p);', 'Cấu hình trường nhiều bit (MODER 2-bit, AFR 4-bit, BRR)']
      ],
      steps: [
        'Bước 1 — Luôn dùng kiểu rõ kích thước `uint8_t`, `uint16_t`, `uint32_t` từ `<stdint.h>` và hậu tố `U` (`1U`, `0x3U`) cho mọi phép dịch bit.',
        'Bước 2 — Để sửa một trường nhiều bit, LUÔN thực hiện đủ 2 bước: Clear bằng `&= ~mask` rồi mới Set bằng `|= value`.',
        'Bước 3 — Luyện đổi nhẩm nhanh 16 giá trị Hex `0x0..0xF` sang 4 bit nhị phân `0000..1111` (chỉ mất 10 phút học thuộc nhưng dùng cả đời kỹ sư!).'
      ],
      labChecklist: [
        'Làm hoàn chỉnh Bài tập Code tay số 1 (`lab-01`: thanh ghi MODER 32-bit) bằng GCC.',
        'Tự tính nhẩm trên giấy giá trị Hex của `0x12345678 & ~(0xFU << 12) | (0xAU << 12)` rồi chạy C kiểm chứng.',
        'Viết macro tách 1 số `uint16_t` thành `high_byte` và `low_byte` không dùng phép chia.'
      ],
      selfCheck: {
        q: 'Nếu thanh ghi đang là `0x00000C00` (bit 11..10 là `11`), bạn viết luôn `reg |= (1U << 10);` mà quên bước xóa thì kết quả sẽ ra bao nhiêu?',
        a: 'Vẫn ra `0x00000C00` (`11 | 01 = 11`)! Bit 11 không hề bị xóa về 0 → cấu hình chân bị sai hoàn toàn!'
      }
    },
    'e2-l1': {
      diagram: `Bản đồ Bộ nhớ 4GB của ARM Cortex-M3/M4 (STM32):
┌──────────────────────┬───────────────────────────────────────────┐
│ 0xE000_0000 – FFFF.. │ Core Peripherals (SysTick, NVIC, SCB->VTOR)│
├──────────────────────┼───────────────────────────────────────────┤
│ 0x4000_0000 – 5FFF.. │ Ngoại vi STM32 (GPIO, RCC, TIM, UART, I2C)│
├──────────────────────┼───────────────────────────────────────────┤
│ 0x2000_0000 – 3FFF.. │ SRAM (.data → .bss → Heap ↑ ... ↓ Stack)  │
├──────────────────────┼───────────────────────────────────────────┤
│ 0x0800_0000 – 080F.. │ FLASH ([Vector Table] → .text → .rodata)  │
└──────────────────────┴───────────────────────────────────────────┘

Luồng Boot từ 0ms → main():
Cấp 3.3V ─► Đọc [0x08000000] nạp MSP ─► Đọc [0x08000004] nhảy Reset_Handler
         ─► startup.s copy .data (Flash→RAM) & điền 0 .bss ─► SystemInit() ─► main()`,
      tableTitle: 'Các thanh ghi lõi ARM Cortex-M bắt buộc phải hiểu khi Debug',
      tableHeaders: ['Thanh ghi', 'Tên đầy đủ', 'Vai trò sống còn'],
      tableRows: [
        ['R0 – R12', 'General Purpose Registers', 'Lưu tham số hàm (R0–R3), biến tạm và kết quả trả về (R0)'],
        ['SP (R13)', 'Stack Pointer (MSP / PSP)', 'Trỏ tới đỉnh ngăn xếp Stack (mọc ngược từ địa chỉ RAM cao xuống thấp)'],
        ['LR (R14)', 'Link Register', 'Lưu địa chỉ quay về khi gọi hàm con (BL) hoặc mã EXC_RETURN khi vào ngắt'],
        ['PC (R15)', 'Program Counter', 'Chứa địa chỉ lệnh máy đang thực thi — chìa khóa tìm dòng code gây HardFault!'],
        ['xPSR', 'Program Status Register', 'Lưu cờ kết quả toán học (Zero, Carry, Negative) và số hiệu ngắt đang chạy']
      ],
      steps: [
        'Bước 1 — Mở 1 project STM32 trống trong STM32CubeIDE, mở file `Startup/startup_stm32*.s` và tìm đúng nhãn `Reset_Handler:` và `g_pfnVectors:`.',
        'Bước 2 — Mở file Linker Script `STM32*_FLASH.ld`, xem dòng `MEMORY { FLASH ... RAM ... }` và vị trí `_estack` (đỉnh Stack ban đầu).',
        'Bước 3 — Nhấn Debug, đặt Breakpoint ngay dòng đầu `Reset_Handler` rồi bấm Step Over từng dòng để thấy RAM `.data`/`.bss` được khởi tạo ngay trước mắt trước khi vào `main()`!'
      ],
      labChecklist: [
        'Mở `startup_*.s` và `.ld` trong STM32CubeIDE, ghi ra địa chỉ bắt đầu & kích thước Flash/RAM của chip bạn đang dùng.',
        'Đặt Breakpoint trong `main()`, mở cửa sổ Registers quan sát `SP`, `LR`, `PC` thay đổi khi bước vào một hàm con.',
        'Mở file `.map` trong thư mục `Debug/` để tra chính xác địa chỉ RAM của 1 biến toàn cục bạn khai báo.'
      ],
      selfCheck: {
        q: 'Điều gì xảy ra nếu bạn khai báo biến toàn cục `int x = 5;` nhưng hàm `Reset_Handler` quên bước copy vùng `.data` từ Flash sang RAM?',
        a: 'Khi vào `main()`, biến `x` sẽ chứa giá trị rác ngẫu nhiên trong SRAM chứ KHÔNG bằng 5, vì SRAM mất sạch dữ liệu khi tắt nguồn nên bản gốc số 5 nằm trong Flash cần được chép ra RAM lúc khởi động!'
      }
    },
    'e2-l2': {
      diagram: `Sơ đồ Cây Xung Nhịp (Clock Tree) STM32F103:
  HSI (8MHz nội) ──┐
                   ├─► [PLL ×9] ─► SYSCLK (72MHz) ─► AHB Prescaler (/1 = 72MHz)
  HSE (8MHz ngoài)─┘                                   ├──► APB1 (/2 = 36MHz max!) → TIM2/3/4, I2C, USART2, CAN
                                                       └──► APB2 (/1 = 72MHz)      → GPIOA..G, ADC, TIM1, USART1, SPI1`,
      tableTitle: 'So sánh 3 nguồn xung nhịp chính trên STM32',
      tableHeaders: ['Nguồn xung', 'Độ chính xác', 'Khi nào nên dùng?'],
      tableRows: [
        ['HSI (RC nội 8/16MHz)', 'Sai số ~1% (trôi theo nhiệt độ)', 'Khởi động nhanh, mạch tối giản không dùng USB/CAN hay UART tốc độ cao'],
        ['HSE (Thạch anh ngoài)', 'Siêu chính xác (~20–50 ppm)', 'Bắt buộc khi dùng USB, CAN Bus, UART 115200+ ổn định mọi nhiệt độ'],
        ['LSI / LSE (32.768 kHz)', 'LSI ~5% | LSE siêu chính xác', 'LSI nuôi Watchdog IWDG; LSE nuôi đồng hồ thời gian thực RTC chạy pin']
      ],
      steps: [
        'Bước 1 — Khi tăng xung SYSCLK lên cao (vd 72MHz/100MHz), PHẢI tăng Flash Wait States (`FLASH->ACR` LATENCY) trước khi chuyển xung sang PLL, nếu không CPU đọc Flash không kịp sẽ treo ngay!',
        'Bước 2 — Luôn kiểm tra giới hạn tối đa của từng Bus (vd APB1 của STM32F103 tối đa 36MHz; ADC tối đa 14MHz).',
        'Bước 3 — Trước khi đụng bất kỳ thanh ghi ngoại vi nào, câu lệnh đầu tiên LUÔN là bật bit Clock của nó trong `RCC->AHB/APB ENR`.'
      ],
      labChecklist: [
        'Mở tab Clock Configuration trong STM32CubeMX để nhìn trực quan từng bộ chia Prescaler và giới hạn màu đỏ nếu vượt tốc độ bus.',
        'Thực hành Bài tập Code tay `lab-05` (SysTick 1ms) và `lab-12` (kiểm tra cờ `HSERDY` thạch anh ngoài).'
      ],
      selfCheck: {
        q: 'Tại sao nếu bạn cấu hình Bus APB1 chia 2 (36MHz) thì xung cấp vào Timer TIM2 nằm trên APB1 lại vẫn là 72MHz?',
        a: 'Theo thiết kế Clock Tree của STM32, hễ bộ chia APB Prescaler khác 1 (vd /2, /4) thì phần cứng tự động nhân đôi (×2) xung nhịp cấp riêng cho các Timer trên bus đó! Rất nhiều người tính sai tần số PWM gấp đôi vì quên chi tiết này.'
      }
    },
    'e2-l8': {
      diagram: `Đấu nối Chuẩn Bus I2C (3.3V):
               +3.3V       +3.3V
                 │           │
              [4.7kΩ]     [4.7kΩ]   <-- Điện trở Pull-up NGOÀI bắt buộc!
                 │           │
  STM32 SDA ─────┴─────┬─────┼────► Slave 1 (OLED 0x3C) ──► Slave 2 (BMP280 0x76)
  STM32 SCL ───────────┴─────┴────► Slave 1 SCL         ──► Slave 2 SCL

Trình tự Đọc 1 Thanh ghi (ví dụ Reg 0xD0 từ BMP280 @ 0x76):
[START] → [0x76<<1 | W(0)] → (ACK) → [0xD0] → (ACK) → [Re-START] → [0x76<<1 | R(1)] → (ACK) → [Data=0x58] → (NACK) → [STOP]`,
      tableTitle: 'Bảng chẩn đoán nhanh 4 lỗi I2C hay gặp nhất trên Logic Analyzer',
      tableHeaders: ['Triệu chứng trên PulseView', 'Nguyên nhân gốc', 'Cách xử lý dứt điểm'],
      tableRows: [
        ['Gửi Addr xong nhận NACK', 'Sai địa chỉ (chưa dịch `<< 1`), đảo dây SDA/SCL, hoặc cảm biến mất nguồn', 'Chạy I2C Scanner 0x03..0x77 và đo áp 3.3V ngay trên chân cảm biến'],
        ['Cả 2 dây luôn ở mức 0V', 'Quên điện trở kéo lên, hoặc 1 Slave đang bị kẹt giữ SDA=0', 'Kiểm tra trở 4.7kΩ và chạy hàm `i2c_bus_recover()` phát 9 xung SCL'],
        ['Sườn lên cong tròn, lỗi ở 400kHz', 'Điện trở Pull-up quá lớn (vd chỉ dùng pull-up nội 40kΩ)', 'Hàn điện trở kéo lên ngoài 2.2kΩ (400kHz) hoặc 4.7kΩ (100kHz)'],
        ['Code treo cứng trong hàm đọc', 'Không có Timeout chờ cờ `ADDR`/`RXNE` khi đường dây bị rút nóng', 'Luôn dùng vòng chờ có Timeout và reset mềm khối I2C bằng `SWRST`']
      ],
      steps: [
        'Bước 1 — Cấu hình 2 chân SCL/SDA ở chế độ Alternate Function **Open-Drain** (tuyệt đối không để Push-Pull!).',
        'Bước 2 — Chạy trước chương trình quét địa chỉ I2C (`0x03..0x77`) để khẳng định phần cứng đã nối thông và biết chính xác địa chỉ 7-bit của cảm biến.',
        'Bước 3 — Luôn đọc thử thanh ghi định danh cố định (như `WHO_AM_I` / `CHIP_ID`) thành công trước khi viết các công thức tính toán nhiệt độ/góc nghiêng.'
      ],
      labChecklist: [
        'Làm Bài tập Code tay `lab-10` (hàm Timeout + `i2c_bus_recover()` 9 xung SCL).',
        'Nối cảm biến BMP280 hoặc màn hình OLED SSD1306 với STM32, chạy I2C Scanner tìm đúng địa chỉ.',
        'Kẹp Logic Analyzer vào SDA, SCL, GND và chụp ảnh giải mã khung `START → Addr → ACK → Data → STOP` trên PulseView.'
      ],
      selfCheck: {
        q: 'Datasheet OLED SSD1306 ghi địa chỉ I2C 7-bit là `0x3C`. Khi truyền vào hàm `HAL_I2C_Master_Transmit()` của STM32 bạn phải truyền số bao nhiêu?',
        a: 'Phải truyền `(0x3C << 1)` tức là `0x78`! Vì thư viện HAL STM32 yêu cầu địa chỉ 7-bit đã dịch trái sẵn 1 bit để chừa bit 0 cho phần cứng tự điền R/W.'
      }
    },
    'e3-l2': {
      diagram: `Sơ đồ Khối Hệ Tối Thiểu STM32 (5 Khối Sinh Tồn — Không được thiếu khối nào!):
┌─────────────┐   5V   ┌────────────────┐   3.3V   ┌─────────────────────────┐
│ USB Type-C  ├───────►│ PTC 500mA +TVS ├─────────►│ LDO 3.3V (AMS1117/AP2112│
│ CC1─[5.1k]─GND       │ + Chống ngược  │          │ + Tụ 10uF In/Out)       │
│ CC2─[5.1k]─GND       └────────────────┘          └───────────┬─────────────┘
└─────────────┘                                                │ 3.3V
       ┌───────────────────────────────────────────────────────┴────────────┐
       │  • Mỗi cặp VDD/VSS: 1 tụ 100nF sát chân | VDDA: Ferrite + 100nF+1uF│
       │  • HSE 8MHz + 2 tụ tải C1, C2 = 18pF..20pF (sát chân OSC_IN/OUT)   │
       │  • NRST: Nút nhấn + 100nF xuống GND | BOOT0: Trở 10kΩ kéo xuống GND│
       │  • Header SWD 5-pin: [3V3 | SWDIO | SWCLK | GND | NRST]            │
       └────────────────────────────────────────────────────────────────────┘`,
      tableTitle: 'Checklist 10 điểm kiểm duyệt Schematic STM32 trước khi chuyển sang Layout PCB',
      tableHeaders: ['Khối mạch', 'Yêu cầu bắt buộc', 'Hậu quả nếu làm sai'],
      tableRows: [
        ['USB Type-C', '2 trở 5.1kΩ ĐỘC LẬP từ CC1→GND và CC2→GND', 'Cắm cáp C-to-C từ Laptop/sạc PD sẽ KHÔNG ra 5V!'],
        ['Chân VDDA/VSSA', 'Bắt buộc cấp 3.3V (qua Ferrite Bead + tụ 100nF/1µF)', 'Quên cấp VDDA khiến chip không chạy hoặc không nạp được SWD!'],
        ['Chân BOOT0', 'Kéo xuống GND qua trở 10kΩ (kèm nút/jumper lên 3.3V)', 'Thả nổi BOOT0 khiến chip lúc boot Flash, lúc nhảy vào bootloader hệ thống'],
        ['Cổng SWD', 'Đưa đủ SWDIO, SWCLK, GND, 3V3 và nên có thêm NRST', 'Thiếu NRST khó cứu chip khi code lỡ cấu hình nhầm tắt chân SWD'],
        ['Thạch anh HSE', 'C1 = C2 ≈ 2×(CL − C_stray), đặt sát chân MCU', 'Tụ tải sai lệch lớn khiến thạch anh không dao động hoặc sai Baudrate USB/UART']
      ],
      steps: [
        'Bước 1 — Tải và mở sẵn tài liệu chuẩn chính hãng ST: **AN2586** (cho STM32F1) hoặc **AN4488** (cho STM32F4).',
        'Bước 2 — Chia Schematic thành các khối gọn gàng bằng khung nét đứt: Nguồn, MCU & Decoupling, Thạch anh & Boot, Giao tiếp/Ngoại vi.',
        'Bước 3 — Chạy kiểm tra lỗi điện **ERC** trên KiCad/Altium, xử lý sạch 100% lỗi `Pin not connected` và `Power pin not driven` trước khi mở trình vẽ PCB.'
      ],
      labChecklist: [
        'Vẽ hoàn chỉnh sơ đồ nguyên lý Hệ tối thiểu STM32F103C8T6 hoặc STM32F411CEU6 trên KiCad.',
        'Gắn đủ mã linh kiện LCSC (`Cxxxx`) và Footprint chuẩn (`0603`/`0805`, `LQFP-48`) cho từng linh kiện.',
        'Chạy ERC đạt **0 Error, 0 Warning**.'
      ],
      selfCheck: {
        q: 'Tại sao KHÔNG được nối chung cả hai chân CC1 và CC2 của cổng USB Type-C vào chung một con điện trở 5.1kΩ xuống GND để tiết kiệm 1 linh kiện?',
        a: 'Cáp USB-C chuẩn có chip e-Marker dùng một trong hai chân CC làm đường cấp nguồn VCONN. Nếu nối chập CC1 và CC2 chung 1 trở, củ sạc/laptop đo sai trở kháng và từ chối cấp nguồn 5V!'
      }
    },
    'e4-l3': {
      diagram: `Sơ đồ Đồng bộ Chuẩn trong Hệ thống Đa nhiệm FreeRTOS:

 [Ngắt UART ISR] ──vTaskNotifyGiveFromISR()──► [Task CLI] ──┐
                                                             ├──► [xI2cMutex] ──► Bus I2C1 (OLED + BMP280)
 [Task Cảm biến] ──xQueueSend()──► [Queue] ──► [Task Xử lý] ─┘      (Độc quyền, có Priority Inheritance!)`,
      tableTitle: 'Bảng chọn đúng công cụ đồng bộ FreeRTOS (Tránh dùng nhầm!)',
      tableHeaders: ['Tình huống thực tế', 'Công cụ chuẩn nhất', 'Lưu ý sống còn'],
      tableRows: [
        ['Truyền struct dữ liệu từ Task A → Task B', 'Queue (`xQueueSend/Receive`)', 'Sao chép theo giá trị (an toàn), kích thước struct nên gọn (< 64B)'],
        ['Đánh thức 1 Task từ hàm ngắt ISR', 'Task Notification (`vTaskNotifyGiveFromISR`)', 'Nhanh hơn ~45% và tốn 0 byte RAM so với tạo Binary Semaphore'],
        ['Bảo vệ Bus dùng chung (I2C, SPI, UART)', 'Mutex (`xSemaphoreCreateMutex`)', 'Có Priority Inheritance chống đảo ngược ưu tiên; CẤM dùng trong ISR!'],
        ['Chờ nhiều Task cùng báo xong (Watchdog)', 'Event Groups (`xEventGroupWaitBits`)', 'Quản lý tối đa 24 cờ trạng thái nguyên tử trong 1 biến']
      ],
      steps: [
        'Bước 1 — Trước khi code, vẽ lên giấy danh sách tất cả Task, mức ưu tiên, và tài nguyên phần cứng nào bị dùng chung bởi ≥ 2 Task.',
        'Bước 2 — Mọi tài nguyên dùng chung bắt buộc bọc trong 1 hàm driver riêng có `xSemaphoreTake(xMutex, timeout)` và `xSemaphoreGive(xMutex)` trước mọi đường `return`.',
        'Bước 3 — Kiểm tra mọi hàm ngắt ISR gọi API FreeRTOS: (a) đều có đuôi `FromISR`, (b) mức ưu tiên NVIC của ngắt đó ≥ `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY`.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-13` (Queue + `vTaskDelayUntil` + Stack High Water Mark).',
        'Hoàn thành Bài tập Code tay `lab-14` (Mutex bảo vệ I2C + `vTaskNotifyGiveFromISR`).',
        'Bật `configCHECK_FOR_STACK_OVERFLOW = 2` và kiểm chứng mọi Task đều còn trống ≥ 30% Stack.'
      ],
      selfCheck: {
        q: 'Chuyện gì xảy ra nếu bạn dùng `xSemaphoreCreateBinary()` thay vì `xSemaphoreCreateMutex()` để khóa bus SPI giữa Task Cao và Task Thấp?',
        a: 'Binary Semaphore KHÔNG có cơ chế Priority Inheritance! Khi Task Thấp đang giữ bus SPI và bị một Task Trung Bình chiếm CPU, Task Cao sẽ bị kẹt chờ vô thời hạn (lỗi Priority Inversion kinh điển từng làm treo tàu tự hành Mars Pathfinder!).'
      }
    },
    'e1-l4': {
      diagram: `So sánh Nguồn Tuyến tính (LDO) vs Nguồn Xung (Buck):

  LDO (AMS1117-3.3):                        BUCK (MP1584 / TPS5430):
  12V ──► [Điện trở biến thiên] ──► 3.3V     12V ──► [MOSFET PWM] ──► [Cuộn cảm L] ──► 3.3V
                │                                                        │
          Đốt 8.7V thành NHIỆT!                                    Hiệu suất 85–95%
          (0.5A -> 4.35W NÓNG BỎNG!)                               (0.5A -> chỉ ~0.2W MÁT!)`,
      tableTitle: 'Quy tắc chọn mạch nguồn & mức logic trong dự án thực tế',
      tableHeaders: ['Trường hợp nguồn vào → ra', 'Loại IC khuyên dùng', 'Lý do'],
      tableRows: [
        ['USB 5V → 3.3V (dòng < 300mA)', 'LDO (AP2112K-3.3, AMS1117-3.3)', 'Nhỏ gọn, sạch nhiễu cho ADC/RF, nhiệt lượng chỉ ~0.2–0.5W'],
        ['12V / 24V → 5V hoặc 3.3V', 'Buck Converter (MP1584, TPS5430, XL4015)', 'Bắt buộc dùng nguồn xung để tránh đốt hàng Watt nhiệt'],
        ['Mạch siêu nhạy nhiễu Analog từ 24V', 'Buck 24V→5V rồi qua LDO 5V→3.3V', 'Vừa mát vừa lọc sạch gợn sóng cao tần cho khối Analog/ADC'],
        ['Nối tín hiệu 5V ↔ 3.3V', 'Bộ chuyển mức TXS0108 / BSS138 / Cầu phân áp', 'Bảo vệ chân 3.3V không bị cháy diode kẹp bên trong']
      ],
      steps: [
        'Bước 1 — Cộng tổng dòng tiêu thụ cực đại của toàn mạch (MCU ~50mA, Wi-Fi đỉnh ~300mA, cảm biến/OLED ~50mA).',
        'Bước 2 — Tính ngay công suất nhiệt nếu dùng LDO: P = (Vin_max − Vout) × I_max. Nếu P > 0.6W → chuyển thẳng sang nguồn Buck!',
        'Bước 3 — Kiểm tra tất cả chân kết nối với mạch ngoài xem có chân nào nhận 5V không; với chân thả nổi Input luôn thêm điện trở Pull-up/Pull-down 10kΩ.'
      ],
      labChecklist: [
        'Chạy Bài tập Code tay `lab-19` để tính nhiệt độ LDO vs Buck cho 3 tình huống nguồn thật.',
        'Đo áp trên Breadboard của 1 nút nhấn khi KHÔNG có và CÓ điện trở kéo lên 10kΩ.'
      ],
      selfCheck: {
        q: 'Tại sao nối 5V từ cổng USB qua AMS1117-3.3 nuôi STM32 (dòng 80mA) thì rất tốt, nhưng cắm nguồn 24V vào AMS1117-3.3 lại bốc khói ngay?',
        a: 'Thứ nhất AMS1117 chịu áp tối đa chỉ 15V (24V vượt ngưỡng cháy ngay!); thứ hai ngay cả IC chịu 24V thì công suất nhiệt (24−3.3)×0.08 = 1.66W cũng làm quá nhiệt gói SOT-223!'
      }
    },
    'e1-l6': {
      diagram: `Bản đồ Ánh xạ Thanh ghi vào Bộ nhớ (Memory-Mapped I/O):

  Code C của bạn:                            Phần cứng bên trong Chip STM32:
  #define GPIOA_ODR  (*(volatile uint32_t*)0x4001080C)
  GPIOA_ODR |= (1U << 5);   ══════════════►  Bus AHB/APB2 giải mã địa chỉ 0x4001080C
                                             ──► Bật Flip-Flop bit 5 của Port A
                                             ──► Đóng P-MOS xuất 3.3V ra chân vật lý PA5!`,
      tableTitle: '4 kiểu dùng Con trỏ thiết yếu nhất trong Firmware Nhúng',
      tableHeaders: ['Kiểu Con trỏ', 'Cú pháp mẫu', 'Ứng dụng thực chiến'],
      tableRows: [
        ['Con trỏ Thanh ghi', 'volatile uint32_t *reg = (volatile uint32_t*)0x4001080C;', 'Điều khiển trực tiếp phần cứng không cần thư viện ngoài'],
        ['Con trỏ Struct Thanh ghi', 'typedef struct { __IO uint32_t CRL, CRH, IDR, ODR, BSRR; } GPIO_TypeDef;', 'Cách chính hãng CMSIS định nghĩa `GPIOA->BSRR` siêu gọn!'],
        ['Con trỏ Hàm (Callback)', 'typedef void (*irq_cb_t)(uint8_t ch);', 'Tách tầng Driver khỏi tầng App (Callback nút nhấn, UART RX, Timer)'],
        ['Con trỏ hằng (const ptr)', 'void uart_send(const uint8_t *buf, size_t len);', 'Cam kết hàm chỉ ĐỌC buffer, không vô tình sửa dữ liệu người gọi']
      ],
      steps: [
        'Bước 1 — Luôn tách rõ 2 khái niệm: `p` là ĐỊA CHỈ ô nhớ (ví dụ `0x20000010`), còn `*p` là GIÁ TRỊ chứa tại ô nhớ đó.',
        'Bước 2 — Mọi con trỏ trỏ tới thanh ghi phần cứng BẮT BUỘC có từ khóa `volatile` ở bên trái dấu `*` (`volatile uint32_t *`).',
        'Bước 3 — Luôn kiểm tra `if (cb != NULL) cb();` trước khi gọi con trỏ hàm — gọi con trỏ NULL trên ARM Cortex-M sẽ gây HardFault ngay lập tức!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-04` (Máy trạng thái nút nhấn dùng con trỏ hàm Callback).',
        'Mở file `stm32f103xb.h` trong STM32CubeIDE để tự thấy tận mắt cách ST dùng `#define GPIOA ((GPIO_TypeDef *) GPIOA_BASE)`.'
      ],
      selfCheck: {
        q: 'Giải thích ý nghĩa từng ký tự trong dòng `#define GPIOC_BSRR (*(volatile uint32_t *)0x40011010)`?',
        a: '`0x40011010` là địa chỉ thanh ghi BSRR của Port C; `(volatile uint32_t *)` ép số đó thành con trỏ 32-bit không bị tối ưu hóa; dấu `*` ngoài cùng truy cập thẳng vào giá trị 32-bit để ta có thể viết `GPIOC_BSRR = (1U << 13);`.'
      }
    },
    'e2-l3': {
      diagram: `Cấu trúc Tầng Ra bên trong 1 chân GPIO STM32:

          +3.3V                                     +3.3V
            │                                         │
       ┌────┴────┐                              (Ngắt hẳn P-MOS!)
  ───► │  P-MOS  │ (Đóng khi xuất 1)                 [✕]
       └────┬────┘                                    │    + Điện trở kéo lên ngoài
            ├──────────► CHÂN PIN                     ├──────────► CHÂN PIN (I2C!)
       ┌────┴────┐                               ┌────┴────┐
  ───► │  N-MOS  │ (Đóng khi xuất 0)        ───► │  N-MOS  │ (Chỉ kéo xuống 0V)
       └────┬────┘                               └────┬────┘
           GND                                       GND
      [ PUSH-PULL ]                             [ OPEN-DRAIN ]`,
      tableTitle: 'So sánh 2 thanh ghi điều khiển mức ra GPIO: ODR vs BSRR',
      tableHeaders: ['Thanh ghi', 'Cách hoạt động', 'Ưu / Nhược điểm khi có ngắt ISR'],
      tableRows: [
        ['GPIOx->ODR', 'Ghi `ODR |= (1<<5)` thực chất là 3 lệnh CPU: Đọc → OR → Ghi lại', 'KHÔNG nguyên tử — nếu ngắt ISR đổi chân khác xen vào giữa sẽ bị mất thay đổi!'],
        ['GPIOx->BSRR', '16 bit thấp [15:0] Set lên 1; 16 bit cao [31:16] Reset về 0 trong 1 lệnh ghi', 'NGUYÊN TỬ (Atomic) 100% — an toàn tuyệt đối với ngắt và FreeRTOS!']
      ],
      steps: [
        'Bước 1 — Bật clock Port tương ứng trong thanh ghi RCC (`APB2ENR` trên F1, `AHB1ENR` trên F4).',
        'Bước 2 — Cấu hình hướng chân (Output Push-Pull cho LED/MOSFET; Output Open-Drain cho I2C; Input Pull-Up cho nút nhấn kéo xuống GND).',
        'Bước 3 — Dùng `GPIOx->BSRR` để Set/Reset mức ra và đọc `GPIOx->IDR` để kiểm tra trạng thái ngõ vào.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-05` (Blink LED PC13 thuần thanh ghi + SysTick `millis()`).',
        'Đo áp thực tế tại chân PC13 bằng đồng hồ vạn năng khi Set (`3.3V`) và Reset (`0.0V`).'
      ],
      selfCheck: {
        q: 'Muốn kéo chân PB12 xuống mức 0V bằng thanh ghi nguyên tử `GPIOB->BSRR`, bạn phải ghi giá trị nào?',
        a: '`GPIOB->BSRR = (1U << (12U + 16U));` (tức bit 28) — vì 16 bit cao `[31:16]` của BSRR là vùng Reset!'
      }
    },
    'e2-l4': {
      diagram: `Cơ chế Xuất Xung PWM của Timer STM32 (PWM Mode 1):

  CNT ▲          ╱│          ╱│          ╱│
  ARR ┼─────────╱─┼─────────╱─┼─────────╱─┼──── (Tràn về 0 sau ARR+1 nhịp)
      │       ╱   │       ╱   │       ╱   │
  CCR ┼ ─ ─ ╱ ─ ─ ┼ ─ ─ ╱ ─ ─ ┼ ─ ─ ╱ ─ ─ ┼──── (Ngưỡng so sánh Duty Cycle!)
      │   ╱       │   ╱       │   ╱       │
    0 ┼─╱─────────┼─╱─────────┼─╱─────────┼──► t
      │           │           │           │
  PWM ├───┐       ├───┐       ├───┐       │     CNT < CCR → Xuất Mức 1
      │   └───────┘   └───────┘   └───────┘     CNT ≥ CCR → Xuất Mức 0
      |<─ Duty ─>|
      |<─────── Chu kỳ T = (PSC+1)(ARR+1) / f_TIM ───────>|`,
      tableTitle: '3 Ứng dụng Cốt lõi của Timer trên Vi điều khiển',
      tableHeaders: ['Chế độ Timer', 'Thanh ghi trọng tâm', 'Ứng dụng thực tế'],
      tableRows: [
        ['Time Base / SysTick', 'PSC, ARR, Update IRQ', 'Tạo đồng hồ hệ thống `millis()`, định kỳ đọc cảm biến không dùng `delay()`'],
        ['PWM Output (OC)', 'PSC, ARR, CCRx, CCMR, CCER', 'Chỉnh tốc độ quạt/động cơ DC (1–20kHz), lái góc Servo (50Hz), mờ sáng LED'],
        ['Input Capture / Encoder', 'IC1/IC2, SMCR Encoder Mode', 'Đo tần số/độ rộng xung siêu âm HC-SR04, đếm vòng quay & chiều Encoder động cơ']
      ],
      steps: [
        'Bước 1 — Xác định chính xác tần số xung cấp vào Timer (`f_TIM`, nhớ quy tắc ×2 nếu APB Prescaler ≠ 1!).',
        'Bước 2 — Chọn `PSC` trước để đưa tần số đếm về số đẹp (ví dụ 1 MHz → mỗi tick đúng 1 µs), rồi tính `ARR = (1,000,000 / f_PWM) − 1`.',
        'Bước 3 — Bật `OCxPE` (Preload), `ARPE`, `CCxE` và `CEN` (với TIM1/TIM8 nhớ bật thêm bit `BDTR->MOE`!).'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-07` (TIM2 PWM 1kHz điều chỉnh Duty 0–100%).',
        'Đo sóng thực tế trên chân PA0 bằng PulseView xác nhận đúng tần số 1.000 Hz và Duty 35%.'
      ],
      selfCheck: {
        q: 'Muốn tạo xung điều khiển Servo tần số 50Hz (chu kỳ 20.000 µs) khi đã chia `PSC` về đúng 1 MHz, ta nạp `ARR` bằng bao nhiêu và `CCR` bằng bao nhiêu cho góc giữa 90° (xung 1.5ms)?',
        a: '`ARR = 20000 - 1 = 19999` và `CCR = 1500` (tương ứng đúng 1500 µs = 1.5 ms!).'
      }
    },
    'e2-l6': {
      diagram: `Khung Truyền 1 Byte UART (8N1 — 10 bit trên dây):
  Idle (1)  Start  b0  b1  b2  b3  b4  b5  b6  b7  Stop (1)
  ─────────┐     ┌───┬───┬───┬───┬───┬───┬───┬───┬─────────
           └─────┴───┴───┴───┴───┴───┴───┴───┴───┘
             (0)   LSB ─────────────────────► MSB    (1)

Kiến trúc Nhận UART Chuẩn Công Nghiệp (0% mất byte ở 115200+ bps):
  [Dây RX] ──► [USART1] ──(DMA Circular)──► [Mảng DMA] ──(Ngắt IDLE Line)──► [Ring Buffer] ──► [CLI Parser]`,
      tableTitle: 'So sánh 3 chuẩn vật lý dùng chung bộ UART của Vi điều khiển',
      tableHeaders: ['Chuẩn vật lý', 'Khoảng cách & Kiểu truyền', 'IC chuyển đổi & Ứng dụng'],
      tableRows: [
        ['UART TTL (3.3V)', '< 1 mét, 1-1 trên cùng mạch', 'CP2102 / FT232 nối trực tiếp sang cổng USB máy tính in log debug'],
        ['RS232 (±12V)', '~15 mét, 1-1 chống nhiễu khá', 'MAX3232 — kết nối máy đo cũ, cổng COM công nghiệp'],
        ['RS485 (Vi sai A/B)', 'Lên tới 1.200 mét, đa thiết bị (32+ node)', 'MAX485 / SP3485 (cần chân DE/RE đổi chiều Half-Duplex) — chuẩn Modbus RTU!']
      ],
      steps: [
        'Bước 1 — Đấu chéo dây vật lý: `TX (STM32) ↔ RX (USB-UART)`, `RX (STM32) ↔ TX (USB-UART)`, và LUÔN nối chung `GND ↔ GND`!',
        'Bước 2 — Tính thanh ghi `USART->BRR = (f_PCLK + baud/2) / baud` và cấu hình chân TX = AF Push-Pull, RX = Input Pull-Up.',
        'Bước 3 — Không bao giờ chờ nhận bằng vòng `while()` trong `main()`; hãy đẩy byte nhận vào **Ring Buffer** bằng ngắt `RXNE` hoặc **DMA + IDLE Line**.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-08` (Driver UART thanh ghi + Ring Buffer).',
        'Mở Tera Term / SerialPlot giao tiếp 2 chiều ở 115200 bps và soi khung 8N1 trên PulseView.'
      ],
      selfCheck: {
        q: 'Khi nhận chuỗi ký tự trên Tera Term toàn hiện chữ rác `ÿÿýþ` dù nối đúng TX-RX, nguyên nhân số 1 là gì?',
        a: 'Sai tốc độ **Baudrate** (thường do tần số xung `PCLK` thực tế trên chip khác với con số bạn dùng để tính `BRR`, ví dụ chip đang chạy HSI 8MHz nhưng code lại tính theo 72MHz!).'
      }
    },
    'e3-l5': {
      diagram: `Cấu trúc Stackup PCB 4 Lớp Chuẩn Vàng Chống Nhiễu EMI:
  ═══════════════════════════════════════════════════════════════  L1 (Top)     : Linh kiện + Tín hiệu (USB 90Ω, SPI, Thạch anh)
  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  Prepreg mỏng (~0.1–0.2mm — ghép chặt dòng hồi tiếp!)
  ███████████████████████████████████████████████████████████████  L2 (Inner 1) : SOLID GND PLANE (Đặc liền mạch 100%!)
  ───────────────────────────────────────────────────────────────  Core dày (~1.0mm)
  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  L3 (Inner 2) : Power Plane (3.3V / 5V / 24V) + GND phụ
  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  Prepreg mỏng (~0.1–0.2mm)
  ═══════════════════════════════════════════════════════════════  L4 (Bottom)  : Tín hiệu phụ tốc độ thấp + Phủ đồng GND`,
      tableTitle: 'So sánh PCB 2 Lớp vs PCB 4 Lớp trong Thực tế',
      tableHeaders: ['Tiêu chí', 'PCB 2 Lớp (KiCad — Đồ án 4)', 'PCB 4 Lớp (Altium — Đồ án 5)'],
      tableRows: [
        ['Chi phí đặt 5 mạch (10×10cm)', '~$2 (rất rẻ để luyện tay)', '~$2–$7 trên JLCPCB (cực kỳ đáng tiền!)'],
        ['Chất lượng chống nhiễu EMI', 'Trung bình (dễ bị dây cắt đứt mặt GND)', 'Xuất sắc nhờ L2 Solid GND Plane liên tục'],
        ['Đi cặp vi sai USB 90Ω / CAN', 'Khó phối hợp trở kháng chuẩn', 'Tính chính xác độ rộng & khoảng cách dây theo Stackup nhà máy']
      ],
      steps: [
        'Bước 1 — Thiết lập Layer Stack Manager trong Altium khớp chính xác thông số Stackup `JLC04161H-7628` của JLCPCB.',
        'Bước 2 — Thiết lập bộ Design Rules (Clearance, Width, Differential Pairs Class 90Ω/120Ω, Polygon Connect Style) TRƯỚC khi đi dây.',
        'Bước 3 — Luôn đặt Via GND ngay sát chân tụ lọc 100nF đâm thẳng xuống L2 Solid GND Plane để đường hồi tiếp ngắn nhất có thể.'
      ],
      labChecklist: [
        'Thực hiện Đồ án 5 trên Altium Designer (Multi-sheet Schematic + PCB 4 lớp + Diff Pair USB/CAN).',
        'Chạy DRC đạt 0 lỗi và xuất bản dựng 3D kiểm tra cơ khí.'
      ],
      selfCheck: {
        q: 'Tại sao đặt tụ Decoupling 100nF ở lớp Top, nối chân GND của tụ qua 1 đường dây dài 8mm rồi mới đâm Via xuống lớp L2 GND lại làm giảm mạnh hiệu quả lọc nhiễu?',
        a: 'Đoạn dây dài 8mm tạo thêm độ tự cảm ký sinh ~8nH nối tiếp với tụ — ở tần số cao, trở kháng của đoạn dây đó cản trở xung dòng! Phải đặt Via GND ngay sát pad tụ (< 1mm).'
      }
    },
    'e5-l2': {
      diagram: `Phân vùng Bộ nhớ Flash 64KB cho Hệ thống Custom Bootloader STM32:
  0x0800_0000 ┌────────────────────────────────────┐
              │   BOOTLOADER (16 KB)               │  ← Vector Table gốc (0x0800_0000)
              │   • Kiểm tra nút / cờ cập nhật     │
              │   • Nhận .bin qua UART / OTA       │
              │   • Kiểm tra CRC32 & Metadata      │
  0x0800_4000 ├────────────────────────────────────┤
              │   APPLICATION (44 KB)              │  ← Vector Table App (SCB->VTOR = 0x08004000!)
              │   • Linker Script ORIGIN=0x08004000│
              │   • Firmware ứng dụng chính        │
  0x0800_F000 ├────────────────────────────────────┤
              │   CONFIG / METADATA (4 KB)         │  ← App Size, CRC32, Version, Flag OTA
  0x0801_0000 └────────────────────────────────────┘`,
      tableTitle: '5 bước bắt buộc khi chuyển quyền Bootloader → Application',
      tableHeaders: ['Thứ tự', 'Thao tác', 'Lý do nếu quên sẽ gây Crash'],
      tableRows: [
        ['1', 'Kiểm tra `app_msp` nằm trong SRAM & CRC32 khớp', 'Tránh nhảy vào vùng Flash trống (`0xFFFFFFFF`) hoặc file tải lỗi dở chừng'],
        ['2', '`__disable_irq()`, tắt SysTick & xóa `NVIC->ICER/ICPR`', 'Ngăn ngắt cũ của Bootloader bắn vào khi App chưa khởi tạo'],
        ['3', 'Gán `SCB->VTOR = 0x08004000UL` + `__DSB(); __ISB();`', 'Báo lõi Cortex-M tra bảng ngắt mới của App thay vì Bootloader'],
        ['4', 'Gọi `__set_MSP(app_msp)`', 'Đặt lại con trỏ ngăn xếp sạch sẽ cho ứng dụng mới'],
        ['5', 'Gọi con trỏ hàm tới `*(uint32_t*)(0x08004004)`', 'Chính thức chạy `Reset_Handler` của Application!']
      ],
      steps: [
        'Bước 1 — Tạo 2 project độc lập: `bootloader` (FLASH ORIGIN `0x08000000`, `16K`) và `app` (FLASH ORIGIN `0x08004000`, `44K`).',
        'Bước 2 — Trong `app`, kiểm tra file `system_stm32*.c` đảm bảo `VECT_TAB_OFFSET = 0x4000` (không ghi đè ngược về 0!).',
        'Bước 3 — Nạp cả 2 file bằng STM32CubeProgrammer đúng địa chỉ offset và kiểm chứng Bootloader nhảy mượt sang App nháy LED.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-15` (hàm `is_valid_app()` & `bootloader_jump_to_app()`).',
        'Kiểm chứng bằng cách cố tình xóa vùng App (`0x08004000`) → Bootloader phải phát hiện không hợp lệ và ở lại chế độ chờ nạp!'
      ],
      selfCheck: {
        q: 'Nếu Bootloader đã chạy `SCB->VTOR = 0x08004000` trước khi nhảy sang App, nhưng App vẫn treo ngay khi dùng `HAL_Delay()`, thủ phạm thường ẩn ở đâu?',
        a: 'Nằm ngay trong hàm `SystemInit()` của dự án App! File mẫu mặc định của ST thường có dòng `SCB->VTOR = FLASH_BASE | 0x00;` ghi đè VTOR quay ngược về `0x08000000` mất!'
      }
    },
    'b2-l2': {
      diagram: `Chuỗi Khởi động 4 Tầng của một Bo mạch Embedded Linux (ARM64):

  [1. ROM Boot] ──► [2. U-Boot] ──► [3. Linux Kernel + Device Tree (.dtb)] ──► [4. RootFS + systemd/init]
  (Cứng trong SoC)  (Khởi tạo DDR   (Quản lý CPU, MMU, Driver phần cứng       (/bin, /etc, /dev, app C++
                     tải ảnh OS)     theo sơ đồ mô tả trong tệp .dtb)           của bạn tự chạy nền!)`,
      tableTitle: '4 Trụ cột bạn phải nắm khi xây hệ thống Embedded Linux từ đầu',
      tableHeaders: ['Thành phần', 'Công cụ chuẩn', 'Kết quả đầu ra'],
      tableRows: [
        ['1. Cross-Toolchain', 'arm-linux-gnueabihf-gcc / aarch64-linux-gnu-gcc', 'Trình biên dịch chạy trên PC x86 sinh mã máy ARM'],
        ['2. Bootloader', 'U-Boot (Das U-Boot)', '`u-boot.bin` / `MLO` — cấu hình DDR và nạp Kernel'],
        ['3. Linux Kernel', 'kernel.org (`make menuconfig`)', '`Image` / `zImage` + tệp `*.dtb` (Device Tree Blob)'],
        ['4. Root Filesystem', 'BusyBox / Buildroot / Yocto Project', 'Cây thư mục gốc Linux (`/dev, /proc, /sys, /usr/bin`)']
      ],
      steps: [
        'Bước 1 — Cài đặt Cross-Toolchain trên Ubuntu (`sudo apt install gcc-aarch64-linux-gnu qemu-system-arm`) để thực hành ngay cả khi chưa mua board.',
        'Bước 2 — Biên dịch thử 1 file `hello.c` bằng Cross-Compiler và dùng lệnh `file` xác nhận ra định dạng `ELF 64-bit ARM aarch64`.',
        'Bước 3 — Dùng Buildroot chọn sẵn cấu hình `qemu_aarch64_virt_defconfig` hoặc `raspberrypi4_64_defconfig` để tận mắt thấy cả 4 trụ cột được build thành 1 ảnh khởi động hoàn chỉnh!'
      ],
      labChecklist: [
        'Biên dịch chéo thành công chương trình C++ Bài 17 trên Ubuntu x86.',
        'Khởi động thành công ảnh Linux tự dựng bằng Buildroot trên QEMU hoặc Raspberry Pi.'
      ],
      selfCheck: {
        q: 'Tại sao trên Embedded Linux bạn không thể ghi thẳng `*(volatile uint32_t*)0xFE200000 = 1;` trong chương trình User Space C như trên STM32?',
        a: 'Vì CPU Linux bật bộ quản lý bộ nhớ ảo **MMU** tách biệt User Space và Kernel Space — truy cập địa chỉ vật lý trực tiếp từ User Space sẽ bị nhân Linux chặn ngay bằng lỗi `Segmentation Fault` (phải đi qua Driver `/dev/*` hoặc ánh xạ `/dev/mem` bằng `mmap`).'
      }
    }
  },

  // Hàm trợ giúp sinh nội dung trang bài giảng đầy đủ cho BẤT KỲ bài nào trong 52 bài
  // (kết hợp `details[lessonId]` nếu có + cấu trúc sâu từ `EMBEDDED_DEEP_THEORY` và `EMBEDDED_DATA`)
  getPageModel(phase, lesson) {
    const deep = (window.LexiApp.EMBEDDED_DEEP_THEORY && window.LexiApp.EMBEDDED_DEEP_THEORY.lessons && window.LexiApp.EMBEDDED_DEEP_THEORY.lessons[lesson.id]) || null;
    const extra = this.details[lesson.id] || null;
    const stageKey = phase.id.startsWith('B2') ? 'B2' : phase.id;
    const labs = (window.LexiApp.EMBEDDED_CODING_LABS || []).filter((lb) => lb.stage === stageKey);
    const quizzes = (window.LexiApp.EMBEDDED_DATA && window.LexiApp.EMBEDDED_DATA.quizBank || []).filter((q) => q.stage === stageKey);

    const defaultSteps = [
      `Bước 1 — Nắm rõ bản chất cốt lõi của "${lesson.title}" và đối chiếu công thức/thanh ghi chuẩn: ${lesson.formula}.`,
      `Bước 2 — Đọc kỹ đoạn code tay / quy tắc mẫu bên dưới, tự gõ lại bằng tay (không copy-paste mù) để cảm nhận rõ từng dòng lệnh tác động thế nào tới mạch/CPU.`,
      `Bước 3 — Thực hiện bài Lab thực hành và kiểm chứng bằng số đo thực tế (GCC / đồng hồ vạn năng / Logic Analyzer / dmesg) trước khi chuyển sang bài tiếp theo.`
    ];

    const defaultLabChecklist = [
      lesson.lab,
      'Ghi lại ít nhất 1 kết quả đo kiểm hoặc log chạy thật vào sổ tay Engineering Log cá nhân.',
      'Tự giải thích lại nguyên lý bài này thành lời (bằng tiếng Việt, sau Tháng 6 tập nói thêm 1 phút bằng tiếng Anh).'
    ];

    return {
      phase,
      lesson,
      deep,
      extra,
      stageKey,
      labs,
      quizzes,
      steps: (extra && extra.steps) || defaultSteps,
      labChecklist: (extra && extra.labChecklist) || defaultLabChecklist
    };
  }
};
// Bổ sung đầy đủ 35 bài lõi còn lại để ĐỦ 52/52 bài đều có Sơ đồ, Bảng tra cứu, Các bước & Tự kiểm tra
// Bổ sung đầy đủ 35 bài lõi còn lại để ĐỦ 52/52 bài đều có Sơ đồ, Bảng tra cứu, Các bước & Tự kiểm tra
// Bổ sung đầy đủ 35 bài lõi còn lại để ĐỦ 52/52 bài đều có Sơ đồ, Bảng tra cứu, Các bước & Tự kiểm tra
  Object.assign(window.LexiApp.EMBEDDED_LESSON_PAGES.details, {
    'e1-l7': {
      diagram: `Quy trình Đọc Datasheet IC trong 5 Phút (ĐỪNG đọc từ trang 1 tới trang 1000!):
  [1. Absolute Max] ─► [2. Pinout & Power] ─► [3. Recommended Operating] ─► [4. Typical Circuit] ─► [5. Timing/Registers]
   (Ngưỡng cháy!)       (Chân nào VDD/GND?)    (Áp/Dòng chuẩn, Vih/Vil)      (Mạch mẫu hãng vẽ)     (I2C/SPI/Thanh ghi)`,
      tableTitle: '5 Mục vàng trong Datasheet & Lỗi chết người nếu bỏ qua',
      tableHeaders: ['Mục trong Datasheet', 'Thông số cần ghi lại', 'Hậu quả nếu bỏ qua'],
      tableRows: [
        ['Absolute Maximum Ratings', 'VDD max, ESD, nhiệt độ lưu trữ', 'Vượt ngưỡng là hỏng vĩnh viễn dù chỉ 1 mili giây'],
        ['Pinouts & Pin Description', 'Chân cấp nguồn, chân 5V-tolerant (FT), chân BOOT', 'Cấp 5V vào chân chỉ chịu 3.3V làm chết cổng GPIO ngay'],
        ['Electrical Characteristics', 'I_OH/I_OL, V_IH/V_IL, dòng ngủ, V_dropout', 'Tải quá dòng chân chip hoặc nguồn không đủ dòng đỉnh'],
        ['Typical Application Circuit', 'Giá trị tụ lọc, trở kéo, cuộn cảm đề xuất', 'Tự đoán giá trị linh kiện khiến IC mất ổn định hoặc dao động sai'],
        ['Package & Land Pattern', 'Kích thước chân (pitch 0.5mm vs 0.65mm)', 'Đặt mạch PCB xong không hàn khớp chân IC!']
      ],
      steps: [
        'Bước 1 — Tải đúng 2 tài liệu của STM32: **Datasheet** (phần cứng, sơ đồ chân, thông số điện) và **Reference Manual** (bảng địa chỉ thanh ghi để code).',
        'Bước 2 — Đọc Schematic theo chiều dòng điện: Nguồn vào (trái/trên) → IC ổn áp → Khối MCU trung tâm → Tải/Giao tiếp (phải), nối các Net Label trùng tên bằng đầu óc.',
        'Bước 3 — Luôn lập bảng Pin Assignment (Excel/giấy) ánh xạ từng chân MCU (PA0..PC15) sang chức năng cụ thể trước khi vẽ mạch hoặc viết firmware.'
      ],
      labChecklist: [
        'Mở Datasheet STM32F103C8T6, tra ra chính xác 5 chân ký hiệu `FT` (5V-tolerant) và tổng dòng tối đa qua toàn bộ chân VDD.',
        'Mở Schematic mạch Blue Pill / Nucleo, lần theo từng đường Net từ cổng USB 5V tới chân 3.3V VDD của MCU.'
      ],
      selfCheck: {
        q: 'Muốn tra địa chỉ và từng bit của thanh ghi `GPIOA->ODR` trên STM32F103, bạn phải mở tài liệu nào: Datasheet hay Reference Manual?',
        a: 'Phải mở **Reference Manual (RM0008)**! Datasheet chỉ mô tả sơ đồ chân, thông số điện và bản đồ bộ nhớ tổng quát, không chứa chi tiết từng bit thanh ghi ngoại vi.'
      }
    },
    'e1-l8': {
      diagram: `Cách Đo Đúng vs Đo Cháy Cầu Chì Đồng Hồ Vạn Năng (DMM):
  [ĐO ÁP (V) - SONG SONG]             [ĐO DÒNG (A) - NỐI TIẾP]            [ĐO THÔNG MẠCH / Ω]
   +3.3V ──┬──► Tải                    +3.3V ──[ + DMM(mA) - ]──► Tải       NGẮT NGUỒN 100% TRƯỚC!
          (+) DMM (V)                                                        (Nếu còn điện → sai số / hỏng DMM!)
          (-)
    GND  ──┴──► GND`,
      tableTitle: '4 Phép đo sinh tồn hàng ngày của kỹ sư Nhúng',
      tableHeaders: ['Phép đo', 'Thang đo DMM / Scope', 'Giá trị bình thường & Dấu hiệu hỏng'],
      tableRows: [
        ['Kiểm tra chập nguồn (Cold test)', 'Thông mạch (Continuity / Ω)', 'Đo giữa 3.3V và GND: nếu kêu bíp (< 50Ω) → TUYỆT ĐỐI chưa cấp nguồn!'],
        ['Đo áp nguồn (Hot test)', 'DC Voltage (20V)', 'Đường 5V: 4.85–5.15V; đường 3.3V: 3.25–3.35V; lệch >5% là nguồn lỗi'],
        ['Đo dòng tiêu thụ', 'DC Current (mA / µA)', 'STM32 chạy bình thường ~20–40mA; tăng vọt >200mA + chip nóng là chạm chân'],
        ['Soi xung PWM/UART/I2C', 'Oscilloscope / Logic Analyzer', 'Kiểm tra biên độ 3.3V, sườn lên vuông, không bị sụt áp/nhiễu gai (ringing)']
      ],
      steps: [
        'Bước 1 — Trước khi cắm điện cho BẤT KỲ bo mạch mới hàn nào, luôn để DMM ở thang đo thông mạch kiểm tra 2 đầu nguồn `VCC–GND` không bị ngắn mạch.',
        'Bước 2 — Cắm dây đen vào cổng `COM`, dây đỏ vào cổng `VΩmA` (chỉ chuyển sang cổng `10A` khi đo dòng lớn và nhớ rút lại ngay sau khi đo!).',
        'Bước 3 — Khi dùng Oscilloscope đo xung, luôn kẹp dây Mass (kẹp cá sấu) vào đúng điểm GND gần mạch nhất và để que đo ở nấc `10X` để giảm tải dung ký sinh.'
      ],
      labChecklist: [
        'Dùng DMM đo điện áp 3.3V, 5V trên mạch đang chạy và đo thử điện trở thật so với vòng màu.',
        'Kiểm tra thông mạch đường dây breadboard từ chân nguồn tới chân VCC cảm biến.',
        'Đọc sóng vuông PWM 1kHz trên Logic Analyzer (PulseView) hoặc Oscilloscope.'
      ],
      selfCheck: {
        q: 'Vì sao khi que đỏ đang cắm ở lỗ `10A` của DMM mà bạn lại chọc song song vào hai đầu nguồn 12V thì lập tức nổ tia lửa điện?',
        a: 'Vì cổng `10A` nối thẳng qua điện trở Shunt cực nhỏ (~0.01Ω) xuống `COM` — chọc song song vào nguồn 12V đồng nghĩa tạo ra đoản mạch trực tiếp giữa +12V và GND!'
      }
    },
    'e1-l9': {
      diagram: `Struct Padding (Cấp phát mặc định 4-byte aligned) vs Packed (Đóng gói truyền mạng):
  struct Bad { uint8_t a; uint32_t b; uint8_t c; };   // Tốn 12 BYTES! (Lãng phí 6 byte padding)
  Byte:  [ a ][pad][pad][pad] | [  b0  b1  b2  b3  ] | [ c ][pad][pad][pad]

  struct Good { uint32_t b; uint8_t a; uint8_t c; };  // Chỉ tốn 8 BYTES! (Sắp xếp lớn → nhỏ)
  Byte:  [  b0  b1  b2  b3  ] | [ a ][ c ][pad][pad]

  Endianness với số 0x12345678 tại địa chỉ 0x2000_0000:
  Little-Endian (ARM/x86): [0x78] [0x56] [0x34] [0x12]   (Byte thấp ở địa chỉ thấp)
  Big-Endian (Network/Modbus): [0x12] [0x34] [0x56] [0x78]`,
      tableTitle: 'So sánh 3 cách đóng gói gói tin nhị phân UART/CAN/BLE',
      tableHeaders: ['Kỹ thuật', 'Ưu điểm', 'Rủi ro cần tránh'],
      tableRows: [
        ['Sắp xếp trường giảm dần kích thước', 'Tiết kiệm RAM, CPU ARM đọc nhanh 1 nhịp', 'Vẫn có thể khác layout giữa MCU 8-bit và 32-bit'],
        ['`__attribute__((packed))`', 'Bỏ sạch padding, sizeof khớp đúng từng byte', 'Truy cập unaligned trên Cortex-M0 gây HardFault nếu lấy con trỏ trường con!'],
        ['Serialize thủ công bằng dịch bit (`<<`, `>>`)', 'Chuẩn 100% di động, kiểm soát rõ Endianness', 'Viết dài hơn 4–5 dòng nhưng AN TOÀN TUYỆT ĐỐI trong sản phẩm thật']
      ],
      steps: [
        'Bước 1 — Khi khai báo Struct thông thường trong RAM, luôn sắp xếp các biến từ lớn xuống nhỏ (`uint32_t` → `uint16_t` → `uint8_t`) để tự giảm padding.',
        'Bước 2 — Khi truyền dữ liệu ra ngoài (UART/RS485/CAN/BLE/Ethernet), quy ước rõ tài liệu giao thức dùng Little hay Big-Endian và viết hàm `pack_u16_be()` / `unpack_u16_be()`.',
        'Bước 3 — Luôn thêm 2 byte kiểm tra toàn vẹn (CRC16-Modbus hoặc CRC8) ở cuối mỗi khung nhị phân.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-20` (đóng gói khung nhị phân + kiểm chứng `sizeof` & Endianness).',
        'Chạy `printf("%zu\n", sizeof(...))` với 2 thứ tự khai báo struct khác nhau trên GCC.'
      ],
      selfCheck: {
        q: 'STM32 (Little-Endian) nhận 2 byte từ cảm biến Modbus (Big-Endian) là `buf[0] = 0x01`, `buf[1] = 0x05`. Giá trị số nguyên 16-bit đúng là bao nhiêu?',
        a: 'Giá trị đúng là `(uint16_t)((0x01 << 8) | 0x05) = 0x0105 = 261`! Nếu ép kiểu trực tiếp `*(uint16_t*)buf` trên STM32 sẽ ra sai thành `0x0501 = 1281`.'
      }
    },
    'e1-l10': {
      diagram: `Bản đồ Các Vùng Nhớ Chương Trình C trên Vi Điều Khiển (FLASH vs SRAM):
  ┌────────────── FLASH (ROM — Không mất khi tắt điện) ──────────────┐
  │  .text   : Mã máy lệnh chương trình (các hàm C của bạn)          │
  │  .rodata : Hằng số 'const' (bảng font, chuỗi log, bảng tra cứu)  │
  │  .data*  : Bản sao giá trị khởi tạo ban đầu của biến toàn cục    │
  └──────────────────────────────────────────────────────────────────┘
  ┌────────────── SRAM (RAM — Mất khi tắt điện, rất nhỏ 20KB!) ──────┐
  │  .data   : Biến toàn cục/static CÓ giá trị khởi tạo (int a = 5;) │
  │  .bss    : Biến toàn cục/static = 0 (int buf[128];)              │
  │  Heap ↑  : malloc/free (HẠN CHẾ tối đa vì phân mảnh RAM!)        │
  │  ...     : Vùng trống giữa Heap và Stack                         │
  │  Stack ↓ : Biến cục bộ, địa chỉ quay về hàm, lưu thanh ghi ngắt! │
  └──────────────────────────────────────────────────────────────────┘`,
      tableTitle: 'Ý nghĩa thực chiến của 4 từ khóa quản lý phạm vi & vùng nhớ C',
      tableHeaders: ['Từ khóa', 'Nằm ở đâu?', 'Khi nào BẮT BUỘC dùng?'],
      tableRows: [
        ['`const`', 'FLASH (`.rodata`)', 'Mọi bảng tra cứu (LUT), font OLED, chuỗi thông báo để KHÔNG tốn RAM quý giá'],
        ['`static` (ngoài hàm)', 'RAM (`.data`/`.bss`), ẩn nội bộ file `.c`', 'Đóng gói biến/hàm phụ trợ trong module driver, tránh xung đột tên toàn cục'],
        ['`static` (trong hàm)', 'RAM (`.data`/`.bss`), giữ giá trị giữa các lần gọi', 'Biến đếm trạng thái, timestamp `last_tick` mà không làm lộ ra ngoài hàm'],
        ['`extern`', 'Chỉ khai báo tham chiếu (không cấp phát mới)', 'Chia sẻ biến toàn cục giữa file `.h` và `.c` (nên hạn chế, ưu tiên hàm getter)']
      ],
      steps: [
        'Bước 1 — Chạy lệnh `arm-none-eabi-size firmware.elf` sau mỗi lần biên dịch để theo dõi 3 con số sống còn: `text` (Flash), `data` (Flash+RAM), `bss` (RAM).',
        'Bước 2 — Chuyển mọi mảng hằng lớn (font chữ, bảng sin, menu text) sang `static const` để đẩy 100% lên Flash.',
        'Bước 3 — Tuyệt đối không khai báo mảng cục bộ lớn (như `uint8_t tmp[4096];`) bên trong hàm hoặc ISR vì sẽ làm tràn Stack âm thầm!'
      ],
      labChecklist: [
        'Biên dịch 1 file C và dùng `size a.out` so sánh dung lượng `.rodata`/`.bss`/`.data` trước và sau khi thêm `const`.',
        'Kiểm tra file `.map` của dự án STM32 xem Stack size mặc định là bao nhiêu byte (thường `0x400 = 1024B`).'
      ],
      selfCheck: {
        q: 'Tại sao khai báo `char msg[2048];` bên trong một hàm con trên STM32F103 (Stack mặc định 1KB) lại khiến chương trình chạy loạn hoặc HardFault ngay khi vừa gọi hàm?',
        a: 'Vì biến cục bộ cấp phát trên **Stack** — mảng 2048 byte lập tức vượt quá giới hạn Stack 1024 byte, đè nát dữ liệu ở vùng `.bss`/Heap bên dưới (Stack Overflow)!'
      }
    },
    'e2-l5': {
      diagram: `Kiến trúc Đọc Cảm Biến Chuẩn Công Nghiệp (ADC + DMA + Bộ Lọc Số):
  [Cảm biến 0..3.3V] ──► [Mạch lọc RC ngoài] ──► [ADC 12-bit (0..4095)]
                                                       │ (Không tốn 1% CPU!)
                                                [DMA Circular Mode]
                                                       ▼
                                           [uint16_t adc_buf[16]] ──► [Lọc EMA / Trung bình] ──► Giá trị mượt!`,
      tableTitle: 'Thông số cốt lõi khi cấu hình ADC 12-bit & DMA trên STM32',
      tableHeaders: ['Tham số', 'Giá trị / Công thức', 'Lưu ý thực chiến'],
      tableRows: [
        ['Độ phân giải 12-bit', '0 → 4095 (`2¹² − 1`)', 'Mỗi 1 bước LSB = `Vref / 4095` ≈ 0.806 mV (khi Vref = 3.3V)'],
        ['Sampling Time', 'Chọn dài (vd 55.5 hoặc 239.5 cycles) nếu trở nguồn > 10kΩ', 'Chọn ngắn quá tụ lấy mẫu nội nạp không kịp gây tụt số đo!'],
        ['DMA Circular', 'Tự động quay vòng ghi vào mảng RAM', 'Đọc đa kênh (Scan Mode) BẮT BUỘC dùng DMA vì cả 16 kênh dùng chung 1 thanh ghi `ADC->DR`!'],
        ['Lọc EMA (số nguyên)', '`y = (3*y + x) >> 2` (α = 0.25)', 'Mượt nhiễu cực tốt, chạy trong vài nhịp CPU không cần dùng `float`!']
      ],
      steps: [
        'Bước 1 — Luôn chạy bước hiệu chuẩn nội `ADC Calibration` (`ADCAL`) ngay sau khi cấp nguồn cho bộ ADC lúc khởi động.',
        'Bước 2 — Nếu nguồn 3.3V dao động (cắm USB laptop lúc 3.22V, lúc 3.31V), đọc thêm kênh nội `VREFINT` (~1.20V chuẩn nhà máy) để tự tính lại đúng `Vdda` thực tế!',
        'Bước 3 — Bật DMA chế độ Circular khi đọc từ 2 kênh trở lên và lọc nhiễu bằng trung bình trượt hoặc EMA.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-09` (quy đổi mV số nguyên + bộ lọc EMA chống nhiễu).',
        'Đọc biến trở 10kΩ trên chân PA0 của STM32, in giá trị thô và giá trị đã lọc lên SerialPlot để thấy đường đồ thị phẳng mượt.'
      ],
      selfCheck: {
        q: 'Tại sao khi đọc 3 kênh ADC liên tiếp (Scan Mode) trên STM32 mà KHÔNG dùng DMA thì bạn thường chỉ đọc được mỗi giá trị của kênh cuối cùng?',
        a: 'Vì cả bộ ADC chỉ có DUY NHẤT một thanh ghi dữ liệu `ADC->DR`! Nếu CPU đọc chậm hơn tốc độ chuyển đổi, kênh 2 và kênh 3 sẽ ghi đè lên giá trị kênh 1 (lỗi Overrun).'
      }
    },
    'e2-l7': {
      diagram: `Cơ chế Phân Cấp Ngắt ARM Cortex-M NVIC (Preemption vs Sub-Priority):
  [Chân PA0 sườn xuống] ─► [EXTI0] ─► [NVIC (Priority = 1)] ─► Tạm dừng main() ─► Đẩy R0-R3,R12,LR,PC,xPSR lên Stack
                                                                                    │
                                                                                    ▼
                                                                             Chạy EXTI0_IRQHandler():
                                                                             1. Kiểm tra EXTI->PR & (1<<0)
                                                                             2. GHI 1 ĐỂ XÓA CỜ: EXTI->PR = (1<<0);
                                                                             3. Chỉ bật cờ volatile / đẩy Queue → Thoát ngay!`,
      tableTitle: '4 Quy tắc Vàng bất di bất dịch khi viết hàm Ngắt (ISR)',
      tableHeaders: ['Quy tắc', 'Nên làm (ĐÚNG)', 'Cấm kỵ (SAI)'],
      tableRows: [
        ['1. Siêu nhanh (< vài µs)', 'Chỉ ghi cờ `volatile`, đẩy 1 byte vào Ring Buffer, hoặc gọi `FromISR`', 'Cấm gọi `HAL_Delay()`, `printf()`, đọc I2C/LCD chậm trong ISR!'],
        ['2. Xóa cờ ngắt ngay', 'Ghi 1 vào bit tương ứng của `EXTI->PR` (write-1-to-clear)', 'Quên xóa cờ → thoát ngắt lại nhảy vào ngắt vô tận (treo cứng `main()`!)'],
        ['3. Chia sẻ biến an toàn', 'Khai báo `volatile` + vùng găng tắt ngắt ngắn khi đọc/ghi biến >32-bit', 'Đọc-sửa-ghi biến toàn cục chung không bảo vệ gây Race Condition'],
        ['4. Số Priority nhỏ = Ưu tiên CAO', 'Đặt ngắt khẩn cấp (Bảo vệ quá dòng) = 0, UART/Timer = 5..10', 'Đặt nhầm Priority = 0 cho ngắt gọi FreeRTOS API → Crash Assert ngay!']
      ],
      steps: [
        'Bước 1 — Chọn cấu hình phân nhóm ưu tiên duy nhất ở đầu `main()`: `NVIC_SetPriorityGrouping(NVIC_PRIORITYGROUP_4)` (16 mức Preemption, 0 Sub-priority — cực dễ quản lý và chuẩn cho FreeRTOS).',
        'Bước 2 — Thiết kế kiến trúc "ISR thu nhận sự kiện, Main/Task xử lý logic nặng" (Deferred Interrupt Processing).',
        'Bước 3 — Dùng một chân GPIO phụ đảo mức ở đầu và cuối ISR rồi đo bằng Logic Analyzer để biết chính xác hàm ngắt chạy mất bao nhiêu micro-giây!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-06` (EXTI nút nhấn + `volatile` + chống dội bằng timestamp không dùng `delay`).',
        'Thử nghiệm đặt 2 mức ưu tiên NVIC khác nhau để quan sát ngắt ưu tiên cao cắt ngang (Preempt) ngắt ưu tiên thấp.'
      ],
      selfCheck: {
        q: 'Trên STM32, vì sao lệnh xóa cờ ngắt ngoài lại viết là `EXTI->PR = (1U << 0);` chứ KHÔNG viết là `EXTI->PR &= ~(1U << 0);`?',
        a: 'Vì thanh ghi `EXTI->PR` thuộc loại **rc_w1 (Read / Clear by writing 1)**! Nếu bạn dùng `&= ~`, các bit cờ ngắt khác đang bằng 1 sẽ bị ghi lại số 1 và vô tình bị xóa mất theo!'
      }
    },
    'e2-l9': {
      diagram: `Đấu nối Bus SPI Full-Duplex (1 Master — 2 Slave tốc độ cao 10–40 MHz):
                   ┌──────────────────────────────────────────┐
  STM32 SCK  ──────┼────► Slave 1 (Flash W25Q32) SCK          ├──► Slave 2 (TFT LCD) SCK
  STM32 MOSI ──────┼────► Slave 1 MOSI (DI)                   ├──► Slave 2 MOSI (SDA)
  STM32 MISO ◄─────┼────  Slave 1 MISO (DO)                   ◄──  Slave 2 MISO
  STM32 PA4  ──────┴────► Slave 1 CS1 (Kéo xuống 0 để chọn!)
  STM32 PB0  ────────────────────────────────────────────────────► Slave 2 CS2 (Giữ mức 1 khi không chọn!)`,
      tableTitle: '4 Chế độ Xung Nhịp SPI (CPOL / CPHA) — Tra Datasheet trước khi code!',
      tableHeaders: ['SPI Mode', 'CPOL (Trạng thái nghỉ SCK)', 'CPHA (Cạnh lấy mẫu dữ liệu)', 'Linh kiện hay dùng'],
      tableRows: [
        ['Mode 0', '0 (Nghỉ ở mức THẤP)', '0 (Lấy mẫu ở cạnh LÊN đầu tiên)', 'Phổ biến nhất (~80%): Flash W25Qxx, thẻ SD, nRF24L01, TFT ST7789'],
        ['Mode 1', '0 (Nghỉ ở mức THẤP)', '1 (Lấy mẫu ở cạnh XUỐNG)', 'Một số ADC công nghiệp (ADS1256)'],
        ['Mode 2', '1 (Nghỉ ở mức CAO)', '0 (Lấy mẫu ở cạnh XUỐNG đầu tiên)', 'Ít gặp'],
        ['Mode 3', '1 (Nghỉ ở mức CAO)', '1 (Lấy mẫu ở cạnh LÊN thứ hai)', 'Cảm biến IMU (MPU6000/ICM20948), nhiều dòng Flash hỗ trợ cả Mode 0 & 3']
      ],
      steps: [
        'Bước 1 — Mở Timing Diagram của IC Slave, kiểm tra 3 thông số: **Max SCK Frequency**, **SPI Mode (0..3)** và **Bit Order (MSB first)**. ',
        'Bước 2 — Điều khiển chân **CS (Chip Select)** bằng GPIO phần mềm (Manual Software NSS) để chủ động giữ CS thấp xuyên suốt cả khung lệnh nhiều byte (ví dụ: gửi lệnh `0x9F` + đọc 3 byte JEDEC ID).',
        'Bước 3 — Hiểu bản chất dịch bit đồng thời: muốn ĐỌC 1 byte từ Slave, Master BẮT BUỘC phải GỬI 1 byte giả (`0xFF` dummy) để phát 8 xung SCK!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-21` (Driver SPI Flash W25Q32: đọc JEDEC ID, Write Enable, Poll BUSY).',
        'Kẹp Logic Analyzer soi đủ 4 đường SCK/MOSI/MISO/CS khi đọc JEDEC ID (`0xEF 0x40 0x16`) từ chip Flash.'
      ],
      selfCheck: {
        q: 'Trước khi kéo chân CS lên mức 1 (kết thúc giao dịch SPI), bạn phải kiểm tra cờ nào của bộ SPI STM32 ngoài cờ `TXE`?',
        a: 'Phải đợi thêm cờ **`BSY` (Busy = 0)**! Vì `TXE = 1` chỉ báo bộ đệm truyền trống chứ byte cuối cùng vẫn đang dịch dở trên dây SCK — nhả CS sớm sẽ cắt cụt bit cuối!'
      }
    },
    'e2-l10': {
      diagram: `Mạng CAN Bus 2.0 Công nghiệp & Ô tô (Chuẩn điện trở kết thúc 120Ω ở ĐÚNG 2 ĐẦU MÚT!):

   ┌─[120Ω]─┬────────────── CAN_H (2.5V → 3.5V khi Dominant 0) ──────────────┬─[120Ω]─┐
   │        │                                                                │        │
   └────────┼───┬────────── CAN_L (2.5V → 1.5V khi Dominant 0) ──────────┬───┼────────┘
            │   │                                                        │   │
        [TJA1050 / SN65HVD230]                                       [TJA1050 / SN65HVD230]
            │   │ TX / RX                                                │   │ TX / RX
       [Node 1: STM32 (ECU)]                                        [Node 2: STM32 / USB-CAN]`,
      tableTitle: 'Cấu trúc khung dữ liệu chuẩn CAN 2.0A & Cơ chế Phân xử không mất bit',
      tableHeaders: ['Trường khung CAN', 'Độ dài', 'Vai trò sống còn'],
      tableRows: [
        ['Standard ID (Arbitration)', '11 bit (0x000..0x7FF)', 'ID CÀNG NHỎ ƯU TIÊN CÀNG CAO (bit 0 Dominant thắng bit 1 Recessive!)'],
        ['DLC (Data Length Code)', '4 bit (0..8 byte)', 'Số byte dữ liệu mang theo trong khung chuẩn CAN 2.0 (CAN-FD lên tới 64B)'],
        ['CRC + ACK Slot', '15 bit + 1 bit', 'Mọi node nhận đúng tự kéo bit ACK xuống 0; nếu không ai ACK → phát lỗi ngay!'],
        ['Hardware Filter Bank', '14–28 bộ lọc trên STM32', 'Lọc đúng ID cần nhận ngay tại phần cứng để không làm CPU bị ngắt rác!']
      ],
      steps: [
        'Bước 1 — Dùng DMM đo điện trở giữa 2 dây `CAN_H` và `CAN_L` khi tắt nguồn: phải xấp xỉ **60Ω** (hai trở 120Ω mắc song song ở 2 đầu bus)!',
        'Bước 2 — Tính chính xác Bit Timing (`Prescaler`, `BS1`, `BS2`) sao cho `Baudrate = f_PCLK / (Prescaler × (1 + BS1 + BS2))` (vd 500 kbps) và Sample Point ở khoảng **75%–87.5%**.',
        'Bước 3 — Luôn cấu hình ít nhất 1 **CAN Filter Bank** (có thể mở chấp nhận tất cả khi mới test) — trên STM32 nếu quên cấu hình Filter, FIFO sẽ KHÔNG BAO GIỜ nhận được khung nào!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-11` (đóng gói/giải mã khung CAN 2.0 + quy tắc bit timing).',
        'Test trước chế độ **CAN Loopback Mode** trên 1 con STM32 (không cần Transceiver) trước khi nối 2 mạch thật qua SN65HVD230.'
      ],
      selfCheck: {
        q: 'Hai node CAN đồng thời bắt đầu phát: Node A gửi `ID = 0x100` (cảnh báo phanh), Node B gửi `ID = 0x200` (nhiệt độ cabin). Node nào thắng quyền đi tiếp và có bị hỏng gói tin không?',
        a: '**Node A (`0x100`) thắng** và truyền tiếp trọn vẹn **không hề bị hỏng hay chậm 1 bit nào**, vì bit Dominant (`0`) của `0x100` ghi đè bit Recessive (`1`) của `0x200`; Node B tự phát hiện mất phân xử và lùi lại chờ phát sau!'
      }
    },
    'e2-l11': {
      diagram: `Quy trình Gỡ Lỗi 3 Tầng Của Kỹ Sư Chuyên Nghiệp (Thay cho đoán mò "sửa đại rồi nạp lại"!):

  [Tầng 1: Phần cứng]        [Tầng 2: Đường truyền]         [Tầng 3: Bên trong CPU]
  DMM đo 3.3V, GND,          Logic Analyzer (PulseView)     SWD Breakpoint + SFR Registers
  NRST, Thạch anh    ──────► soi sóng UART/I2C/SPI/PWM ───► Live Expressions + Call Stack`,
      tableTitle: '4 Công cụ gỡ lỗi trực tiếp trong STM32CubeIDE mà 80% người mới bỏ qua',
      tableHeaders: ['Cửa sổ / Công cụ', 'Dùng để soi cái gì?', 'Khi nào mở ngay?'],
      tableRows: [
        ['SFRs (Special Function Regs)', 'Giá trị từng bit thật của thanh ghi `RCC`, `GPIO`, `TIM`, `USART`', 'Khi ngoại vi không chạy — kiểm tra ngay bit Clock EN và MODER có đúng không!'],
        ['Live Expressions', 'Xem giá trị biến toàn cục thay đổi trực tiếp KHÔNG cần dừng CPU', 'Khi theo dõi góc cảm biến, giá trị ADC, bộ đếm nhịp trong lúc motor đang quay'],
        ['SWV ITM Console / SEGGER RTT', 'In `printf` tốc độ MHz qua dây SWD không tốn cổng UART', 'Khi cần log nhanh trong hệ thống Real-time mà UART quá chậm'],
        ['Call Stack + Fault Analyzer', 'Xem chuỗi hàm gọi dẫn tới lỗi & giải mã HardFault tự động', 'Khi chương trình nhảy vào `HardFault_Handler()`']
      ],
      steps: [
        'Bước 1 — Khi mạch không chạy, HÃY DỪNG VIỆC ĐOÁN MÒ: chia đôi hệ thống (Binary Search Debugging) — xác định lỗi nằm ở Phần cứng, Giao tiếp hay Logic phần mềm.',
        'Bước 2 — Luôn mở cửa sổ **SFRs** đối chiếu thanh ghi thực tế với Reference Manual (rất hay phát hiện quên bật bit Clock RCC hoặc chọn nhầm Alternate Function!).',
        'Bước 3 — Dùng **Logic Analyzer 24MHz** + PulseView (chỉ ~150k VNĐ) soi thực tế 100% tín hiệu số — nhìn 1 giây bằng đọc code 2 tiếng!'
      ],
      labChecklist: [
        'Cắm ST-Link vào STM32, đặt Breakpoint, mở cửa sổ SFRs và thử tự tay sửa 1 bit trong `GPIOC->ODR` ngay trong IDE để thấy LED sáng/tắt trực tiếp!',
        'Cài PulseView và giải mã thành công ít nhất 1 giao thức (UART hoặc I2C/SPI).'
      ],
      selfCheck: {
        q: 'Bạn viết code cấu hình `TIM2` nhưng không thấy xung PWM ra chân PA0. Cách kiểm tra nhanh nhất trong 30 giây bằng SWD Debugger là gì?',
        a: 'Pause chương trình bằng SWD, mở cửa sổ **SFRs** kiểm tra theo thứ tự: (1) `RCC->APB1ENR.TIM2EN == 1`? (2) `GPIOA->MODER/CRL` cho PA0 đã là Alternate Function? (3) `TIM2->CNT` có đang nhảy số không? (4) `TIM2->CCER.CC1E == 1`?'
      }
    },
    'e3-l1': {
      diagram: `Quy trình Thiết kế Phần cứng 5 Bước (Tránh nhảy thẳng vào đi dây PCB rồi phải làm lại!):
  [1. Block Diagram] ─► [2. Power Budget] ─► [3. Chọn linh kiện LCSC] ─► [4. Schematic + ERC] ─► [5. PCB + DRC]
  (Khối & giao tiếp)    (Tính dòng/nhiệt)    (Còn hàng, gói dễ hàn!)    (Đúng nguyên lý điện)   (Đi dây & Xuất Gerber)`,
      tableTitle: 'Bảng Lập Ngân Sách Nguồn (Power Budget) Mẫu cho Bo Mạch STM32 + IoT',
      tableHeaders: ['Khối mạch', 'Điện áp', 'Dòng trung bình / Đỉnh', 'Ghi chú cấp nguồn'],
      tableRows: [
        ['STM32F411 (100MHz)', '3.3V', '30 mA / 60 mA', 'Cấp qua LDO hoặc Buck sạch nhiễu + đủ tụ 100nF'],
        ['Module ESP32 / Wi-Fi', '3.3V', '80 mA / 350 mA (TX đỉnh!)', 'Phải có tụ Bulk 47–100µF sát chân, nguồn ≥ 600mA'],
        ['Cảm biến + OLED I2C', '3.3V', '20 mA / 40 mA', 'Dòng nhỏ nhưng cần lọc nguồn tốt'],
        ['Tải ngoài (Relay/Motor)', '5V / 12V', '200 mA / 1.5 A', 'Tách đường nguồn riêng, không đi chung đường mảnh của MCU']
      ],
      steps: [
        'Bước 1 — Luôn vẽ Sơ đồ khối (Block Diagram) trên giấy/Draw.io trước: liệt kê rõ mọi nguồn vào, mức áp và chuẩn giao tiếp (I2C/SPI/UART/ADC) giữa các khối.',
        'Bước 2 — Chọn linh kiện có sẵn trên LCSC/nhà cung cấp địa phương, ưu tiên kích thước **0603 hoặc 0805** (rất dễ hàn tay bằng mỏ hàn thường, không quá bé như 0402/0201!).',
        'Bước 3 — Kiểm tra Footprint 1:1 bằng cách in bản vẽ PCB ra giấy A4 tỷ lệ 100% rồi đặt thử linh kiện thật lên trước khi đặt nhà máy!'
      ],
      labChecklist: [
        'Lập bảng Power Budget & Pinout Excel cho Đồ án 4 (Mạch STM32 tự thiết kế).',
        'Tạo thành công 1 Symbol + 1 Footprint tùy chỉnh (ví dụ cảm biến hoặc connector) trên KiCad và gắn model 3D `.step`.'
      ],
      selfCheck: {
        q: 'Vì sao chọn linh kiện SMD cỡ **0603 hoặc 0805** là lựa chọn thông minh nhất cho 3 bo mạch đầu tay thay vì 0402?',
        a: '0603/0805 vẫn rất gọn gàng cho mạch chuyên nghiệp nhưng đủ lớn để gắp bằng nhíp thường, hàn/tháo sửa dễ dàng bằng mỏ hàn tay, và có công suất chịu nhiệt tốt hơn!'
      }
    },
    'e3-l3': {
      diagram: `Nguyên tắc Layout PCB 2 Lớp Sạch Nhiễu (Bố trí trước — Đi dây sau!):
  ┌───────────────────────────────────────────────────────────┐
  │ [USB-C]─►[TVS]─►[LDO 3.3V]    [Thạch anh 8MHz sát MCU!]   │  Lớp Top (Đỏ):
  │                     │                 │                   │  • Linh kiện + Đường nguồn dày (≥0.5mm)
  │                     ▼          ┌──────┴──────┐            │  • Đường tín hiệu ngắn nhất có thể
  │              [100nF sát chân]──┤  STM32 MCU  ├──► [SWD]   │
  │                                └─────────────┘            │  Lớp Bottom (Xanh):
  │  ★ Ưu tiên giữ 80–90% lớp Bottom làm mặt GND LIỀN MẠCH!   │  • Phủ đồng Solid GND Pour, hạn chế cắt ngang!
  └───────────────────────────────────────────────────────────┘`,
      tableTitle: 'Quy tắc vàng Độ rộng dây & Khoảng cách trên PCB 2 Lớp (Đồng 1 oz)',
      tableHeaders: ['Loại đường mạch', 'Độ rộng khuyến nghị', 'Ghi chú Layout'],
      tableRows: [
        ['Tín hiệu số thường (GPIO/I2C/SPI)', '0.20 mm – 0.25 mm (8–10 mil)', 'Dễ gia công mọi xưởng, hạn chế bẻ góc vuông 90° (dùng 45°)'],
        ['Đường nguồn MCU 3.3V / 5V (< 0.5A)', '0.50 mm – 0.80 mm (20–32 mil)', 'Giảm sụt áp và cảm kháng đường nguồn'],
        ['Đường nguồn công suất (1A – 2A)', '1.0 mm – 1.5 mm (40–60 mil)', 'Tính theo chuẩn IPC-2221 (độ tăng nhiệt ΔT ≤ 10°C)'],
        ['Via chuyển lớp tín hiệu / nguồn', 'Lỗ 0.3mm / Pad 0.6mm', 'Đường dòng >1A dùng song song 2–3 Via để giảm điện trở']
      ],
      steps: [
        'Bước 1 — Đặt linh kiện theo luồng tín hiệu & cơ khí trước (USB/Jack ở mép mạch → Nguồn → Tụ lọc & Thạch anh sát chân MCU → Cảm biến/Header).',
        'Bước 2 — Đi dây các đường nhạy cảm TRƯỚC: Thạch anh (ngắn, đối xứng, bao GND), Tụ Decoupling + Via GND sát chân, Đường nguồn chính; sau cùng mới đi các dây GPIO thường.',
        'Bước 3 — Phủ đồng GND (Copper Pour) trên Bottom (và vùng trống Top), đặt thêm các **Via Stitching** nối 2 mặt GND, chạy **DRC đạt 0 lỗi** rồi soi từng lớp bằng Gerber Viewer!'
      ],
      labChecklist: [
        'Layout hoàn chỉnh bo mạch STM32 2 lớp đầu tay trên KiCad đạt **0 DRC Errors**.',
        'Xuất bộ Gerber + Drill + BOM + Pick&Place và kiểm tra 3D trên trình xem JLCPCB trước khi bấm đặt.'
      ],
      selfCheck: {
        q: 'Tại sao trên PCB 2 lớp người ta khuyên hạn chế tối đa việc đi dây dài cắt ngang qua lớp Bottom GND ngay bên dưới chip STM32?',
        a: 'Mọi dòng tín hiệu tốc độ cao trên lớp Top đều muốn chảy dòng hồi tiếp ngay bên dưới nó trên lớp Bottom GND. Nếu có dây dài cắt đứt mặt GND, dòng hồi tiếp buộc phải đi vòng tạo thành ăng-ten phát nhiễu EMI và làm méo tín hiệu!'
      }
    },
    'e3-l4': {
      diagram: `Quy Trình Bring-up Bo Mạch Mới Hàn 4 Bước An Toàn (Chống Bốc Khói IC!):
  [Bước 1: Cold Test] ──► [Bước 2: Cấp nguồn giới hạn dòng] ──► [Bước 3: Đo áp & Nhiệt] ──► [Bước 4: Nạp SWD & Blink]
  Soi kính lúp cầu thiếc   Nguồn 5V giới hạn dòng I_lim=100mA    Đo 5V, 3.3V, VDDA, NRST     Connect STM32CubeProgrammer
  Đo R(VCC-GND) > 500Ω     Nếu dòng chạm ngưỡng → TẮT NGAY!      Sờ nhẹ LDO/MCU phải mát     Đọc được Device ID → THÀNH CÔNG!`,
      tableTitle: 'Kỹ thuật hàn dán SMD bằng mỏ hàn thường (Không cần máy đắt tiền)',
      tableHeaders: ['Loại linh kiện', 'Kỹ thuật hàn chuẩn', 'Mẹo tránh lỗi'],
      tableRows: [
        ['Trở / Tụ 0603, 0805', 'Tráng thiếc trước 1 pad → giữ bằng nhíp hàn cố định 1 đầu → hàn đầu còn lại', 'Đặt nhíp ép nhẹ sát bo để linh kiện không bị "dựng đứng" (tombstoning)'],
        ['IC chân rết LQFP-48/64', 'Hàn định vị 2 chân góc chéo → bôi nhiều Flux nhựa thông → kéo thiếc (Drag Soldering)', 'Nếu dính cầu thiếc, bôi thêm Flux rồi dùng dây hút thiếc (Solder Wick) kéo sạch'],
        ['Vệ sinh sau hàn', 'Cồn Isopropyl (IPA 99%) + bàn chải mềm', 'Bắt buộc rửa sạch Flux thừa quanh mạch thạch anh & ADC vì Flux ẩm dẫn điện nhẹ!']
      ],
      steps: [
        'Bước 1 — Hàn khối **Nguồn trước tiên** (USB-C + LDO + tụ + LED nguồn) và cấp điện kiểm tra ra chuẩn **3.30V** rồi mới hàn chip MCU đắt tiền!',
        'Bước 2 — Luôn dùng **nhiều Flux tốt** (như Amtech/RMA) — 90% mối hàn xấu hoặc dính chân là do thiếu Flux chứ không phải do mỏ hàn!',
        'Bước 3 — Sau khi hàn xong toàn mạch, thực hiện đúng đủ 4 bước Bring-up: Soi cầu thiếc → Đo thông mạch VCC–GND → Cấp nguồn có giới hạn dòng → Nạp thử chương trình Blink LED.'
      ],
      labChecklist: [
        'Hàn hoàn chỉnh 1 bo mạch SMD (ít nhất gồm IC LQFP/SOIC + linh kiện 0603/0805).',
        'Thực hiện trọn vẹn quy trình Bring-up 4 bước và nạp thành công chương trình đầu tiên qua SWD.'
      ],
      selfCheck: {
        q: 'Tại sao khi lắp ráp một bo mạch tự thiết kế đầu tiên, kỹ sư luôn hàn và đo kiểm khối nguồn LDO/Buck TRƯỚC khi hàn con chip STM32 lên mạch?',
        a: 'Để đảm bảo nếu lỡ hàn ngược linh kiện nguồn hoặc sai điện trở hồi tiếp Buck (ra 8V thay vì 3.3V), bạn phát hiện và sửa được ngay mà KHÔNG làm cháy con chip MCU đắt tiền!'
      }
    },
    'e3-l6': {
      diagram: `Mạch Chống Ngược Cực Dùng P-MOSFET (Sụt áp gần = 0V, mát hơn Diode rất nhiều!):
                     Drain (D) ───► Source (S) (Body Diode ban đầu dẫn thuận!)
   +Vin (12V) ────────┤         P-MOSFET         ├────────► +V_SYS (Ra mạch!)
                      └──────────┬───────────────┘
                           Gate  │  (Khi đúng cực: Vgs = -10V → MOSFET mở bão hòa!)
                      ┌──────────┴───┐
                    [▲] Zener 10V  [100kΩ]
                    [│] (Bảo vệ Vgs) │
                     └───────────────┴──────────► GND
  ★ Khi cắm NGƯỢC cực (-12V): Body Diode khóa + Vgs ≥ 0 → Ngắt hoàn toàn, mạch an toàn 100%!`,
      tableTitle: '4 Tuyến phòng thủ bắt buộc cho bo mạch chạy ngoài thực tế / công nghiệp',
      tableHeaders: ['Nguy cơ thực tế', 'Linh kiện bảo vệ', 'Vị trí đặt trên PCB'],
      tableRows: [
        ['Cắm ngược nguồn (+/−)', 'P-MOSFET (AO3401 / IRF9540) + Zener 10V', 'Ngay sau jack nguồn DC vào'],
        ['Quá dòng / Chập tải', 'Cầu chì tự phục hồi PTC (Resettable Fuse)', 'Mắc nối tiếp ngay ở ngõ vào nguồn (trước TVS)'],
        ['Tĩnh điện ESD tay người (8–15kV)', 'Diode TVS (USBLC6-2SC6 cho USB, SMBJ cho nguồn)', 'Đặt SÁT cổng kết nối ngoài nhất có thể, dây xuống GND cực ngắn!'],
        ['Nhiễu Mass / Điện áp cao công nghiệp', 'Optocoupler (PC817/TLP281) hoặc Digital Isolator', 'Ngăn cách hoàn toàn 2 vùng GND (GND_MCU vs GND_24V) bằng khe hở trên PCB']
      ],
      steps: [
        'Bước 1 — Với nguồn > 12V, luôn gắn thêm Diode Zener (10V hoặc 12V) song song giữa Gate và Source của P-MOSFET để bảo vệ `|Vgs|` không vượt quá giới hạn (±20V) làm thủng cổng Gate.',
        'Bước 2 — Đặt thứ tự bảo vệ nguồn vào chuẩn: `Jack DC → Cầu chì PTC → Diode TVS (kẹp quá áp) → P-MOSFET chống ngược cực → IC Buck/LDO`.',
        'Bước 3 — Trên PCB, đường dây từ cổng ngoài đi qua TVS phải đi thẳng qua chân TVS rồi mới đi tiếp vào IC (tránh rẽ nhánh dài!).'
      ],
      labChecklist: [
        'Mô phỏng mạch chống ngược cực P-MOSFET trên LTspice với cả 2 trường hợp: +12V đúng cực và −12V ngược cực.',
        'Bổ sung đầy đủ khối bảo vệ PTC + TVS + P-MOSFET vào Schematic Đồ án 5 (PCB 4 lớp).'
      ],
      selfCheck: {
        q: 'Vì sao trong mạch chống ngược cực bằng P-MOSFET, cực **Drain** lại nối vào nguồn vào `Vin` còn cực **Source** nối ra tải (ngược chiều thông thường)?',
        a: 'Để con **Body Diode ký sinh** bên trong P-MOSFET quay đúng chiều dẫn thuận khi cắm đúng cực (lúc ban đầu cấp điện, nó mồi áp sang Source tạo Vgs < 0 làm kênh MOSFET mở bão hòa, nối tắt qua diode) và khóa chặt hoàn toàn khi cắm ngược cực!'
      }
    },
    'e3-l7': {
      diagram: `Vòng Dòng Xung Tần Cao (Hot Loop — PHẢI NHỎ NHẤT CÓ THỂ!) trong Mạch Buck Converter:

   Vin ──┬───[Tụ Cin]───┐       ╔══════════════════════╗
         │  (Sát IC!)   │       ║  SW Node (Tạo nhiễu!)║
         ▼              │       ║  Đi diện tích ĐỒNG   ║
    [IC Buck]──(SW)─────┼───────► [Cuộn cảm L] ──┬────► Vout (3.3V / 5V)
         │     (Nhỏ!)   │                        │
        GND ◄───────────┴──────────[Tụ Cout]─────┘
   ★ Tránh đi dây tín hiệu Feedback (FB) sát SW Node hoặc dưới bụng cuộn cảm L!`,
      tableTitle: '5 Quy tắc Vàng Layout Nguồn Xung Buck (Sai 1 điều là mạch nhiễu loạn!)',
      tableHeaders: ['Vùng mạch Buck', 'Quy tắc Layout bắt buộc', 'Hậu quả nếu vi phạm'],
      tableRows: [
        ['Tụ đầu vào `Cin`', 'Đặt SÁT chân `VIN` và `GND` của IC nhất (< 2–3mm)', 'Tạo vòng phát xạ nhiễu EMI cực mạnh, làm sụt/treo MCU kế bên'],
        ['Nút chuyển mạch `SW`', 'Đủ rộng để tải dòng nhưng NGẮN và GỌN nhất có thể', 'Diện tích đồng SW càng to càng biến thành ăng-ten phát sóng nhiễu MHz'],
        ['Cuộn cảm `L`', 'Chọn dòng bão hòa `Isat ≥ 1.4 × I_peak`, ưu tiên loại có vỏ bọc từ (Shielded)', 'Cuộn cảm bão hòa → tụt điện cảm → nóng rực và cháy IC Buck!'],
        ['Đường hồi tiếp `FB`', 'Đi xa nút `SW` & cuộn cảm, lấy điểm trích sau tụ `Cout`, cặp trở chia đặt sát chân `FB`', 'Nhiễu cảm ứng vào chân FB làm áp đầu ra nhảy loạn hoặc mất ổn định'],
        ['Đường hồi tiếp GND', 'Dùng Solid GND Plane (L2 trên 4 lớp) + nhiều Via GND quanh pad nhiệt IC', 'Độ gợn sóng đầu ra (Ripple) tăng vọt làm sai lệch ADC & mất sóng Wi-Fi']
      ],
      steps: [
        'Bước 1 — Luôn mở phần **"PCB Layout Guidelines"** ở cuối Datasheet của chính con IC Buck bạn chọn (vd TPS5430, MP1584, LM2596) — hãng luôn vẽ sẵn mẫu bố trí tối ưu.',
        'Bước 2 — Tô nổi 2 vòng dòng chuyển mạch (vòng `Cin → IC → Diode/MOSFET → GND` và vòng `L → Cout → GND`) và thu gọn diện tích vòng đó nhỏ nhất có thể.',
        'Bước 3 — Không đặt đường mạch tín hiệu nhạy cảm (ADC, thạch anh, USB) đi ngay bên dưới cuộn cảm Buck.'
      ],
      labChecklist: [
        'Thiết kế hoàn chỉnh khối nguồn Buck 12V/24V → 5V (1.5A+) trên Altium tuân thủ đủ 5 quy tắc Layout.',
        'Soi điện áp đầu ra của 1 module Buck thật ở chế độ AC-Coupling trên Oscilloscope để đo độ gợn sóng Ripple (mVpp).'
      ],
      selfCheck: {
        q: 'Tại sao đường dây hồi tiếp điện áp `FB` nên lấy điểm trích ở NGAY ĐẦU TỤ LỌC ĐẦU RA `Cout` thay vì lấy ở ngay sát chân cuộn cảm `L`?',
        a: 'Vì ngay sau cuộn cảm `L` vẫn còn biên độ dòng gợn sóng lớn; trích `FB` sau tụ `Cout` giúp IC Buck nhìn thấy đúng điện áp phẳng cấp cho tải và tránh hút nhiễu chuyển mạch vào bộ so sánh nội!'
      }
    },
    'e3-l8': {
      diagram: `Checklist Hồ Sơ Xuất Xưởng PCBA (Đặt Làm Mạch + Hàn Linh Kiện Tự Động JLCPCB):
  [1. Gerber + Drill .zip] ──► Soi 100% lớp trên Gerber Viewer (Top/Bottom/Mask/Paste/Silk/Edge)
  [2. BOM.csv]             ──► Đủ Designator, Footprint, Giá trị, Mã LCSC (Cxxxx)
  [3. Pick & Place .csv]   ──► Đủ tọa độ X, Y, Layer và Góc xoay (Rotation!) chuẩn nhà máy
  [4. Review 3D Preview]   ──► Kiểm tra tận mắt từng chân 1 của IC & cực Diode trên web JLCPCB!`,
      tableTitle: '6 Lỗi DFM/DFA đắt giá nhất hay gặp khi lần đầu đặt hàn PCBA',
      tableHeaders: ['Lỗi hay gặp', 'Nguyên nhân', 'Cách chặn trước 100%'],
      tableRows: [
        ['IC bị hàn xoay ngược 90°/180°', 'Hệ quy chiếu góc xoay gốc của KiCad/Altium khác xưởng PCBA', 'LUÔN mở mục DFM/3D Component Placement Review trên JLCPCB kiểm tra dấu chấm chân 1!'],
        ['Thiếu lỗ khoan (Drill) hoặc sai viền bo', 'Quên xuất file `.drl` hoặc vẽ khung bo nhầm lớp thay vì `Edge.Cuts`', 'Mở file ZIP Gerber bằng KiCad Gerber Viewer độc lập trước khi tải lên'],
        ['Chữ Silkscreen đè lên Pad hàn', 'Quên chạy kiểm tra Silkscreen clearance', 'Đảm bảo chiều cao chữ ≥ 0.8mm, nét ≥ 0.15mm và không chạm vào Pad đồng'],
        ['Tốn phí linh kiện mở rộng ($3/mã)', 'Chọn nhiều mã Extended Parts dù có Basic Parts tương đương', 'Ưu tiên chọn linh kiện **JLCPCB Basic Parts** cho trở/tụ/LED phổ thông!'],
        ['Via nằm giữa Pad SMD không bọc', 'Đặt Via trực tiếp lên Pad IC (Via-in-pad) ở mạch thường', 'Đẩy Via ra ngoài Pad để tránh thiếc chảy tụt xuống lỗ làm hở chân IC']
      ],
      steps: [
        'Bước 1 — Chạy plugin xuất hồ sơ chuẩn (`Fabrication Toolkit` trên KiCad hoặc OutJob trên Altium) để tạo đồng bộ Gerber, BOM và CPL.',
        'Bước 2 — Mở tất cả file Gerber vừa xuất trên phần mềm độc lập, bật lần lượt từng lớp: đồng, phủ xanh (Solder Mask), mặt nạ kem hàn (Paste) và khoan lỗ.',
        'Bước 3 — Tải thử lên hệ thống báo giá JLCPCB (hoàn toàn miễn phí!) để kiểm tra tồn kho linh kiện, báo lỗi DFM tự động và duyệt góc xoay trên mô hình 3D.'
      ],
      labChecklist: [
        'Xuất đầy đủ bộ 3 hồ sơ (`Gerber.zip`, `BOM.csv`, `CPL.csv`) cho bo mạch Đồ án 4 hoặc 5.',
        'Tải lên công cụ preview của JLCPCB, xác nhận 0 lỗi DFM và kiểm tra đúng 100% hướng chân 1 của MCU, Diode, LDO.'
      ],
      selfCheck: {
        q: 'Nếu trên bản preview 3D đặt hàn PCBA bạn thấy con chip STM32 bị xoay lệch 90 độ so với dấu chấm chân 1 trên mạch, bạn phải sửa file nào?',
        a: 'Sửa cột **Rotation** trong file **Pick & Place (CPL.csv)** (hoặc bấm xoay trực tiếp trên giao diện preview của JLCPCB rồi lưu lại trước khi thanh toán)!'
      }
    },
    'e4-l1': {
      diagram: `Kiến Trúc Firmware 4 Tầng Sạch (Đổi Chip MCU KHÔNG Phải Viết Lại Nghiệp Vụ!):
  ┌─────────────────────────────────────────────────────────────────────┐
  │ 4. Application (App)  : FSM nghiệp vụ (IDLE → RUN → ERROR), UI      │  ← Thuần logic C, test được trên PC!
  ├─────────────────────────────────────────────────────────────────────┤
  │ 3. Middleware         : RingBuffer, CLI Parser, Modbus, PID, JSON   │  ← Độc lập 100% phần cứng!
  ├─────────────────────────────────────────────────────────────────────┤
  │ 2. Drivers (BSP)      : driver_bmp280.c, driver_oled.c, btn_fsm.c   │  ← Gọi qua giao diện HAL chung
  ├─────────────────────────────────────────────────────────────────────┤
  │ 1. HAL / LL / Reg     : STM32 Registers / HAL / ESP-IDF Drivers     │  ← Tầng duy nhất đụng thanh ghi chip!
  └─────────────────────────────────────────────────────────────────────┘`,
      tableTitle: 'So sánh "Spaghetti Code" trong while(1) vs Kiến trúc 4 Tầng + FSM',
      tableHeaders: ['Tiêu chí', 'Code dồn hết vào main.c + delay()', 'Kiến trúc 4 Tầng + FSM (Non-blocking)'],
      tableRows: [
        ['Độ mượt phản hồi', 'Bấm nút bị đơ khi đang đọc cảm biến / nháy LED', 'Phản hồi tức thời dưới 1ms mọi lúc'],
        ['Khả năng bảo trì', 'Sửa 1 chỗ hỏng 3 chỗ khác, không đọc nổi sau 1 tháng', 'Mỗi file `.c/.h` chịu đúng 1 trách nhiệm duy nhất'],
        ['Chuyển đổi chip (STM32 → ESP32)', 'Gần như phải đập đi viết lại từ đầu', 'Chỉ cần viết lại tầng 1 (HAL), giữ nguyên 80% code tầng 2–4!'],
        ['Kiểm thử tự động (Unit Test)', 'Không thể chạy thử nếu không có bo mạch thật', 'Biên dịch & chạy Unit Test tầng App/Middleware ngay trên PC trong 1 giây!']
      ],
      steps: [
        'Bước 1 — Vẽ sơ đồ Máy Trạng Thái (FSM) trước khi gõ dòng code đầu tiên: liệt kê rõ mọi trạng thái (`enum state_t`), sự kiện chuyển trạng thái và hành động tại mỗi mũi tên.',
        'Bước 2 — Quy tắc phụ thuộc một chiều: Tầng trên chỉ được `#include` file `.h` của tầng ngay dưới (CẤM tầng Driver `#include` ngược lại file của tầng App!).',
        'Bước 3 — Dùng Con trỏ hàm (Dependency Injection) truyền hàm `i2c_read/write` vào Driver cảm biến để Driver không bị khóa cứng vào thư viện HAL của riêng 1 hãng chip.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-04` (FSM nút nhấn + Callback) và `lab-22` (FSM bộ điều khiển hệ thống hoàn chỉnh).',
        'Tổ chức lại thư mục dự án STM32 theo đúng 4 thư mục `hal/`, `drivers/`, `middleware/`, `app/`.'
      ],
      selfCheck: {
        q: 'Vì sao tầng `drivers/bmp280.c` KHÔNG nên gọi trực tiếp `HAL_I2C_Mem_Read(&hi2c1, ...)` bên trong nó nếu muốn code chuẩn công nghiệp?',
        a: 'Vì như vậy driver bị khóa chết vào STM32 HAL và cứng vào bus `hi2c1`! Nên truyền 2 con trỏ hàm `bus_read` / `bus_write` vào hàm `bmp280_init()` để dùng lại được trên mọi bus và cả trên ESP32/PC unit test.'
      }
    },
    'e4-l2': {
      diagram: `Vòng Đời 4 Trạng Thái của Một Task trong FreeRTOS:
                    ┌──────────────────┐
         ┌─────────►│      READY       │◄──────────┐ (Hết delay / Nhận Queue/Notify)
         │(Bị chiếm │ (Đang chờ CPU)   │           │
         │ CPU)     └────────┬─────────┘           │
         │                   │ Scheduler chọn      │
         │                   ▼ (Priority cao nhất) │
  ┌──────┴─────────┐         │              ┌──────┴─────────┐
  │    RUNNING     ├─────────┴─────────────►│    BLOCKED     │ (Gọi vTaskDelay / xQueueReceive...)
  │ (Đang chạy CPU)│                        │ (NHƯỜNG CPU!)  │
  └────────────────┘                        └────────────────┘`,
      tableTitle: '4 Thông số cấu hình sống còn trong FreeRTOSConfig.h',
      tableHeaders: ['Macro cấu hình', 'Giá trị khuyên dùng', 'Ý nghĩa'],
      tableRows: [
        ['`configTICK_RATE_HZ`', '1000 Hz (1 tick = 1 ms)', 'Độ phân giải thời gian 1ms đẹp, chi phí ngắt SysTick rất thấp'],
        ['`configUSE_PREEMPTION`', '1 (Đa nhiệm chiếm quyền)', 'Task ưu tiên cao vừa Ready lập tức giành CPU trong vòng vài µs'],
        ['`configCHECK_FOR_STACK_OVERFLOW`', '2 (Bật khi phát triển)', 'Tự động bắt lỗi tràn Stack sớm qua hàm `vApplicationStackOverflowHook`'],
        ['`usStackDepth` trong `xTaskCreate`', 'Đơn vị là **WORDS** (4 byte trên ARM!)', 'Truyền `256` nghĩa là cấp `256 × 4 = 1024 bytes` Stack!']
      ],
      steps: [
        'Bước 1 — Đảm bảo MỌI Task đều có ít nhất 1 lệnh đưa nó vào trạng thái **Blocked** (`vTaskDelay`, `vTaskDelayUntil`, `xQueueReceive`, `ulTaskNotifyTake`); nếu Task ưu tiên cao chạy `while(1)` trống không nhường CPU, mọi Task ưu tiên thấp hơn sẽ chết đói (Starvation)!',
        'Bước 2 — Dùng `vTaskDelayUntil()` thay vì `vTaskDelay()` cho các tác vụ cần chu kỳ chính xác (như vòng lặp điều khiển PID 10ms, lấy mẫu cảm biến 100Hz).',
        'Bước 3 — Luôn gọi `uxTaskGetStackHighWaterMark(NULL)` khi chạy thử thực tế để đo mức Stack dư tối thiểu — giữ an toàn trống ≥ 25–30%!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-13` (Task Producer/Consumer + `vTaskDelayUntil` + kiểm tra High Water Mark).',
        'Chạy thực tế 3 Task trên STM32/ESP32 và in ra mức dư Stack của từng Task qua UART.'
      ],
      selfCheck: {
        q: 'Nếu bạn tạo Task với `xTaskCreate(vSensorTask, "Sens", 128, NULL, 2, NULL)` trên STM32 32-bit, Task đó được cấp chính xác bao nhiêu BYTES Stack?',
        a: '**512 bytes** (`128 × 4 bytes`)! Rất nhiều người nhầm tưởng đó là 128 bytes (hoặc ngược lại trên ESP-IDF `xTaskCreate` lại tính theo BYTES — luôn đọc kỹ chú thích của từng nền tảng!).'
      }
    },
    'e4-l4': {
      diagram: `Chuỗi Biên Dịch Firmware từ File C → File .bin Nạp Xuống Chip (ARM-GCC Toolchain):
  main.c ─(gcc -c)─► main.o ──┐
  uart.c ─(gcc -c)─► uart.o ──┼─(ld + STM32.ld)─► firmware.elf ─┬─(objcopy)─► firmware.bin / .hex (Nạp Flash!)
  startup.s ─(as)──► start.o ─┘                                 ├─(size)────► Báo dung lượng Flash / RAM
                                                                └─(objdump)─► firmware.lst (Mã Assembly đối chiếu!)`,
      tableTitle: '5 Lệnh ARM-GCC & Git thiết yếu nhất dùng hàng ngày ở công ty Nhúng',
      tableHeaders: ['Lệnh CLI', 'Công dụng thực chiến', 'Ghi chú'],
      tableRows: [
        ['`arm-none-eabi-size -A app.elf`', 'Xem chính xác dung lượng `.text`, `.rodata`, `.data`, `.bss`', 'Kiểm tra mỗi khi thêm thư viện để không phình Flash/RAM'],
        ['`arm-none-eabi-objdump -d -S app.elf`', 'Dịch ngược mã máy kèm dòng code C gốc', 'Vũ khí tối thượng kiểm tra compiler có tối ưu mất biến `volatile` không!'],
        ['`arm-none-eabi-nm --size-sort -r app.elf`', 'Liệt kê các hàm/biến ngốn bộ nhớ lớn nhất từ trên xuống', 'Tìm ra thủ phạm ăn RAM/Flash trong 3 giây!'],
        ['`git checkout -b feat/uart-dma`', 'Tách nhánh riêng cho từng tính năng', 'Không bao giờ code trực tiếp lên nhánh `main`!'],
        ['`cmake -B build && cmake --build build`', 'Build dự án không phụ thuộc IDE, chạy mượt trên CI/CD', 'Chuẩn chung cho cả STM32CubeCLT, ESP-IDF và Embedded Linux']
      ],
      steps: [
        'Bước 1 — Tạo file `.gitignore` chuẩn cho dự án Nhúng (bỏ qua `build/`, `Debug/`, `*.o`, `*.elf`, `*.bin`) để repo GitHub luôn sạch sẽ.',
        'Bước 2 — Làm quen với 4 cờ biên dịch quan trọng của ARM-GCC: `-mcpu=cortex-m4 -mthumb -O2 -Wall -Wextra -Werror`.',
        'Bước 3 — Mở file `.map` sinh ra bởi `-Wl,-Map=firmware.map` để tự tìm xem hàm `main()` và các biến toàn cục nằm ở địa chỉ nào.'
      ],
      labChecklist: [
        'Biên dịch 1 dự án STM32 hoặc C nhúng hoàn toàn từ dòng lệnh bằng `make` hoặc `cmake` (không bấm nút chuột trong IDE).',
        'Chạy `nm --size-sort` và `size` để đọc báo cáo bộ nhớ.'
      ],
      selfCheck: {
        q: 'Chuyện gì xảy ra nếu bạn bật mức tối ưu `-Os` hoặc `-O2` trên ARM-GCC mà trong code quên từ khóa `volatile` cho biến cờ chia sẻ với ngắt ISR?',
        a: 'Trình biên dịch thấy vòng `while (!flag);` không đổi `flag` bên trong vòng lặp nên nó tối ưu thành đọc `flag` ĐÚNG 1 LẦN rồi lặp vô tận (`b .`) → ở `-O0` chạy ngon nhưng sang `-O2` bị treo cứng!'
      }
    },
    'e4-l5': {
      diagram: `Phòng Tránh Deadlock Kinh Điển (Lock Ordering — Khóa Theo Đúng 1 Thứ Tự Duy Nhất!):
  ❌ DỄ DEADLOCK:                               ✅ KHÔNG BAO GIỜ DEADLOCK:
  Task A: Lock(Mutex_I2C) → chờ Lock(Mutex_Log)  Task A: Lock(Mutex_I2C) → Lock(Mutex_Log)
  Task B: Lock(Mutex_Log) → chờ Lock(Mutex_I2C)  Task B: Lock(Mutex_I2C) → Lock(Mutex_Log)
  (Cả 2 ôm khóa của nhau → Treo vĩnh viễn!)      (Thứ tự khóa luôn giống nhau + có Timeout!)`,
      tableTitle: 'So sánh 5 bộ quản lý Heap của FreeRTOS (Nên chọn bộ nào?)',
      tableHeaders: ['File Heap', 'Cơ chế hoạt động', 'Khuyến nghị thực tế'],
      tableRows: [
        ['`heap_1.c`', 'Chỉ cấp phát (`pvPortMalloc`), KHÔNG cho `vPortFree`', 'Hệ thống an toàn cao (Automotive/Y tế) tạo Task 1 lần lúc khởi động'],
        ['`heap_2.c`', 'Có `free` nhưng KHÔNG gộp khối trống kề nhau', 'Lỗi thời — dễ phân mảnh Heap, KHÔNG nên dùng!'],
        ['`heap_4.c`', 'Có `free` và tự động **gộp (coalesce)** các vùng nhớ trống kề nhau', 'CHUẨN KHUYÊN DÙNG cho 95% dự án STM32/FreeRTOS!'],
        ['`heap_5.c`', 'Giống `heap_4` nhưng trải dài trên nhiều vùng RAM rời nhau (SRAM + CCMRAM)', 'Dùng khi chip có nhiều bank RAM tách rời (STM32F4/H7)']
      ],
      steps: [
        'Bước 1 — Chọn **`heap_4.c`** và luôn theo dõi `xPortGetFreeHeapSize()` + `xPortGetMinimumEverFreeHeapSize()` qua log định kỳ để phát hiện sớm rò rỉ bộ nhớ (Memory Leak).',
        'Bước 2 — Dùng **Event Groups** để làm "Software Watchdog": mỗi Task đặt 1 bit báo sống (`xEventGroupSetBits`) theo chu kỳ; Task Giám sát chỉ nạp IWDG phần cứng khi đủ tất cả các bit!',
        'Bước 3 — Trong Callback của **Software Timer**, tuyệt đối không gọi hàm có thời gian chờ (`blockTime > 0`) vì mọi Software Timer chạy chung trong 1 Task `Tmr Svc`!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-14` (Mutex bảo vệ I2C + `vTaskNotifyGiveFromISR`).',
        'Cài đặt hàm `vApplicationMallocFailedHook()` và kiểm tra `xPortGetMinimumEverFreeHeapSize()` trên bo mạch thật.'
      ],
      selfCheck: {
        q: 'Tại sao KHÔNG được gọi `vTaskDelay(100)` bên trong hàm callback của một FreeRTOS Software Timer?',
        a: 'Vì tất cả các Software Timer trong hệ thống đều được thực thi tuần tự bởi duy nhất một Task nền là **Timer Service Task (`Tmr Svc`)** — nếu 1 callback ngủ 100ms, toàn bộ các Software Timer khác trong hệ thống đều bị trễ theo!'
      }
    },
    'e4-l6': {
      diagram: `Kiến Trúc Test Logic Nhúng Không Cần Chờ Nạp Mạch (Dual-Target Build):
                     ┌───► [ARM-GCC] ──► firmware.bin ──► Nạp STM32 chạy thật
  [app/ & middleware/]
  (Thuần C, 0 phụ    └───► [PC GCC + Unity Test] ──► Chạy 50 Test Case trong 0.1 giây!
   thuộc thanh ghi!)                                 (Test RingBuffer, CRC, FSM, PID, Parser...)`,
      tableTitle: 'So sánh 3 phương pháp In Log gỡ lỗi trong Firmware Nhúng',
      tableHeaders: ['Phương pháp', 'Tốc độ & Độ trễ', 'Khi nào nên dùng?'],
      tableRows: [
        ['`printf` qua UART Blocking', 'Rất chậm (~1ms cho 12 byte @115200)', 'Chỉ dùng debug cực cơ bản; CẤM đặt trong vòng lặp nhanh hoặc ISR'],
        ['Macro Log cấp độ + UART DMA', 'Gần như không chặn CPU, bật/tắt gọn lúc biên dịch', 'Sản phẩm thực tế cần cổng log bảo trì ngoài hiện trường'],
        ['SEGGER RTT (Real-Time Transfer)', 'Siêu nhanh (< 1 µs/log qua RAM + SWD/J-Link!)', 'Debug hệ thống Real-time, BLE, Motor Control mà không làm lệch timing']
      ],
      steps: [
        'Bước 1 — Tạo file `log.h` với 4 mức `LOG_ERROR`, `LOG_WARN`, `LOG_INFO`, `LOG_DEBUG` kiểm soát bằng macro `#define LOG_LEVEL` để bản Release tự loại bỏ toàn bộ chuỗi debug khỏi Flash!',
        'Bước 2 — Tách sạch các thuật toán lõi (Ring Buffer, CRC16, FSM, Parser giao thức, Bộ lọc EMA) ra file `.c/.h` không `#include "stm32*.h"`.',
        'Bước 3 — Viết file `test_ringbuf.c` dùng `assert()` hoặc framework **Unity** chạy trực tiếp bằng `gcc` trên PC trước khi tích hợp lên mạch thật.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-22` (FSM chuẩn) và viết bộ `assert()` test đủ 5 trường hợp biên bằng `gcc` trên PC.',
        'Cài đặt macro `LOG_I / LOG_E` có thể tắt sạch chỉ bằng đổi 1 dòng `#define LOG_LEVEL`.'
      ],
      selfCheck: {
        q: 'Vì sao việc viết Unit Test chạy bằng GCC trên máy tính (Host Testing) cho tầng Middleware/App lại giúp kỹ sư Nhúng tiết kiệm hàng chục giờ mỗi tháng?',
        a: 'Vì biên dịch & chạy 50 test case góc khuất (tràn buffer, gói tin lỗi CRC, chuỗi lệnh cắt đôi) trên PC chỉ mất **< 0.2 giây** và có thể chạy thêm AddressSanitizer (`-fsanitize=address`) bắt ngay lỗi tràn mảng mà mạch thật khó tái hiện!'
      }
    },
    'e5-l1': {
      diagram: `Kiến Trúc Ứng Dụng IoT Sản Phẩm Thật trên ESP32 (ESP-IDF + FreeRTOS):
  [Cảm biến I2C/SPI] ─► [Task Sensor] ─► [Queue] ─► [Task MQTT/TLS] ◄──► [Wi-Fi Driver (Core 0)]
                                                         │                      ▲
  [NVS Flash (Lưu Wi-Fi/Config)] ◄───────────────────────┴──► [OTA Partition A/B] (Tự Rollback nếu lỗi!)`,
      tableTitle: 'So sánh Arduino-ESP32 vs ESP-IDF (Vì sao đi làm phải học ESP-IDF?)',
      tableHeaders: ['Tiêu chí', 'Arduino-ESP32', 'ESP-IDF (Chính hãng Espressif)'],
      tableRows: [
        ['Kiểm soát hệ thống', 'Giấu nhiều cấu hình mặc định trong lõi', 'Toàn quyền chỉnh `menuconfig`: Flash Partition, PSRAM, Wi-Fi buffer, Watchdog'],
        ['Đa nhiệm & Event Loop', 'Chủ yếu `setup()/loop()` đơn luồng', 'FreeRTOS 2 nhân gốc + `esp_event_loop` bất đồng bộ siêu sạch'],
        ['OTA & Bảo mật sản phẩm', 'Cơ bản, khó tùy biến Secure Boot/Flash Encryption', 'Hỗ trợ sẵn OTA A/B tự Rollback, TLS/mTLS, Secure Boot, Flash Encryption'],
        ['Yêu cầu tuyển dụng', 'Chỉ dùng làm Demo/Prototype nhanh', 'Tiêu chuẩn bắt buộc ở các công ty IoT chuyên nghiệp']
      ],
      steps: [
        'Bước 1 — Cài ESP-IDF Extension trên VS Code và làm chủ 3 lệnh CLI cốt lõi: `idf.py menuconfig`, `idf.py build`, `idf.py -p PORT flash monitor`.',
        'Bước 2 — Thiết kế hệ thống sự kiện chuẩn bằng `esp_event_handler_register` để tự động kết nối lại Wi-Fi (Auto-reconnect có độ trễ lùi dần) khi rớt mạng.',
        'Bước 3 — Lưu SSID/Password và cấu hình thiết bị vào phân vùng **NVS (Non-Volatile Storage)** và truyền dữ liệu lên Broker qua **MQTT over TLS (MQTTS)**.'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-16` (ESP-IDF Wi-Fi Event Handler + NVS + Exponential Backoff).',
        'Xây dựng node ESP32 đọc cảm biến gửi JSON lên MQTT Broker và tự kết nối lại mượt mà khi tắt/bật lại router Wi-Fi.'
      ],
      selfCheck: {
        q: 'Trên ESP32-IDF, khi kết nối lại Wi-Fi sau khi mất mạng, vì sao KHÔNG nên gọi `esp_wifi_connect()` liên tục không ngừng nghỉ trong vòng lặp `while(1)`?',
        a: 'Gọi dồn dập làm nghẽn Task Wi-Fi, đốt nóng chip/hao pin và có thể kích hoạt Task Watchdog Reset! Chuẩn kỹ sư là dùng sự kiện `WIFI_EVENT_STA_DISCONNECTED` kết hợp **Exponential Backoff** (thử lại sau 1s → 2s → 4s → tối đa 30s).'
      }
    },
    'e5-l3': {
      diagram: `Chiến Lược Tiết Kiệm Pin µA (Thiết bị IoT chạy 1 năm bằng 1 viên pin 18650!):
  Dòng (mA)
   250mA ▲             ┌──┐ (Gửi Wi-Fi/BLE: 1.5 giây)
    30mA │          ┌──┘  │ (Đọc cảm biến: 0.2 giây)
   0.01mA┼──────────┘     └──────────────────────────────► t
         |<── Deep Sleep (Ngủ 598 giây = 10 µA!) ──>|
  ★ Dòng trung bình = (250×1.5 + 30×0.2 + 0.01×598) / 600 ≈ 0.65 mA → Pin 2600mAh chạy > 160 ngày!`,
      tableTitle: 'So sánh 3 chế độ ngủ Low-Power trên STM32 & Watchdog tự phục hồi',
      tableHeaders: ['Chế độ / Cơ chế', 'Dòng tiêu thụ điển hình', 'Trạng thái RAM & Cách đánh thức'],
      tableRows: [
        ['Sleep Mode', '~5 – 15 mA', 'Chỉ tắt lõi CPU, giữ nguyên ngoại vi/RAM — thức dậy trong vài ns bởi bất kỳ ngắt nào'],
        ['Stop Mode', '~10 – 40 µA', 'Tắt PLL/HSE/HSI, **GIỮ NGUYÊN RAM & thanh ghi** — thức dậy bằng EXTI / RTC Alarm'],
        ['Standby / Deep Sleep', '~1 – 10 µA', 'Tắt gần hết chip (mất SRAM trừ RTC Backup) — thức dậy như Reset mới qua WKUP / RTC'],
        ['Watchdog (IWDG)', 'Chạy bằng LSI độc lập (~40kHz)', 'Tự động Reset cứng chip nếu Firmware bị treo không gọi `IWDG_Refresh()` đúng hạn!']
      ],
      steps: [
        'Bước 1 — Trước khi vào `Stop/Deep Sleep`, chuyển toàn bộ chân GPIO không dùng sang chế độ **Analog Input** để cắt dòng rò qua bộ đệm Schmitt Trigger!',
        'Bước 2 — Kiểm tra kỹ phần cứng: tắt hoặc cắt nguồn cảm biến ngoài/LED nguồn bằng MOSFET (vì chỉ 1 con LED báo nguồn cũng đã ngốn 5.000 µA — gấp 500 lần dòng ngủ của MCU!).',
        'Bước 3 — Luôn bật **Independent Watchdog (IWDG)** trong bản sản phẩm nhưng chỉ nạp lại Watchdog trong vòng lặp chính (hoặc Task Giám sát) — TUYỆT ĐỐI không nạp IWDG trong hàm ngắt Timer ISR!'
      ],
      labChecklist: [
        'Đo dòng tiêu thụ thực tế của STM32/ESP32 ở chế độ Active vs Stop/Deep Sleep bằng đồng hồ DMM thang mA/µA.',
        'Cấu hình IWDG timeout 2 giây, cố tình tạo vòng lặp `while(1);` giả lập treo code để xác nhận chip tự Reset sau đúng 2 giây!'
      ],
      selfCheck: {
        q: 'Tại sao tuyệt đối KHÔNG ĐƯỢC đặt lệnh nạp lại Watchdog (`HAL_IWDG_Refresh()`) bên trong hàm ngắt Timer định kỳ (ví dụ `SysTick_Handler`)?',
        a: 'Vì ngay cả khi vòng `main()` hoặc các Task ứng dụng đã bị treo cứng (Deadlock), ngắt phần cứng SysTick vẫn tiếp tục bắn đều đặn và tự "cho chó ăn" → Watchdog bị vô hiệu hóa hoàn toàn, sản phẩm treo mãi mãi ngoài thực địa!'
      }
    },
    'e5-l4': {
      diagram: `Mô Hình Kiến Trúc Bluetooth Low Energy (BLE — GAP & GATT):
  [Điện thoại: Central / GATT Client]  ◄═══ Kết nối BLE ═══►  [ESP32/STM32: Peripheral / GATT Server]
   • Scan gói quảng bá (Advertising)                           ┌─ Service: Môi trường (UUID 0x181A)
   • Đọc (Read) / Ghi (Write Wi-Fi SSID)                       │   ├─ Char: Nhiệt độ (Read + Notify)
   • Bật CCCD (0x2902) nhận dữ liệu đẩy (Notify!)              │   └─ Char: Cấu hình (Write)
                                                               └─ Service: Pin (UUID 0x180F)`,
      tableTitle: '4 Phép thao tác GATT cốt lõi & So sánh Notify vs Indicate',
      tableHeaders: ['Thao tác GATT', 'Hướng truyền', 'Đặc điểm & Ứng dụng'],
      tableRows: [
        ['Read', 'Client ← Server', 'Điện thoại chủ động hỏi đọc thông số tĩnh (Firmware Version, mức pin)'],
        ['Write / Write Without Resp', 'Client → Server', 'Điện thoại gửi lệnh bật/tắt thiết bị, truyền SSID/Password Wi-Fi'],
        ['Notify', 'Server → Client (Không ACK tầng App)', 'Siêu nhanh, tiết kiệm pin — đẩy dữ liệu cảm biến liên tục lên App'],
        ['Indicate', 'Server → Client (Có xác nhận ACK)', 'Chậm hơn Notify 1 nhịp nhưng đảm bảo 100% App đã nhận (cảnh báo lỗi, đo y tế)']
      ],
      steps: [
        'Bước 1 — Dùng ứng dụng **nRF Connect for Mobile** (iOS/Android miễn phí) để test trực tiếp gói Advertising, Read, Write, Notify ngay cả khi chưa viết app điện thoại!',
        'Bước 2 — Để truyền chuỗi dài > 20 byte (như JSON cấu hình Wi-Fi), thực hiện thương lượng tăng kích thước **ATT MTU** lên 128–247 byte sau khi kết nối.',
        'Bước 3 — Luôn xử lý sự kiện `DISCONNECT` để lập tức bật lại chế độ **Advertising**, nếu không thiết bị sẽ "tàng hình" sau khi người dùng ngắt kết nối lần đầu!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-23` (Đóng gói BLE GATT Notify & phân tích lệnh cấu hình Wi-Fi).',
        'Dùng app nRF Connect kết nối tới ESP32, bật nút Notify để xem giá trị cảm biến cập nhật trực tiếp theo thời gian thực.'
      ],
      selfCheck: {
        q: 'Bạn lập trình ESP32 phát BLE thành công, kết nối bằng nRF Connect lần 1 rất mượt, nhưng sau khi bấm Disconnect thì không bao giờ tìm thấy thiết bị nữa cho tới khi nhấn nút Reset. Lỗi ở đâu?',
        a: 'Trong BLE, khi đã có Central kết nối thì Peripheral tự động **tắt phát quảng bá (Advertising)** để tiết kiệm pin. Bạn đã quên gọi lại hàm `start_advertising()` bên trong callback sự kiện `GAP_EVENT_DISCONNECT`!'
      }
    },
    'e5-l5': {
      diagram: `8 Thanh Ghi CPU ARM Cortex-M Tự Động Đẩy Lên Stack Ngay Khoảnh Khắc Xảy Ra HardFault:
  SP + 0x1C ┌──────────┐
            │   xPSR   │  ← Cờ trạng thái CPU
  SP + 0x18 │    PC    │  ◄══ ĐỊA CHỈ CHÍNH XÁC CỦA LỆNH GÂY CRASH! (Dùng addr2line tra ra đúng dòng C!)
  SP + 0x14 │    LR    │  ◄══ Địa chỉ hàm đã gọi hàm bị lỗi!
  SP + 0x10 │   R12    │
  SP + 0x0C │   R3     │
  SP + 0x08 │   R2     │
  SP + 0x04 │   R1     │
  SP + 0x00 │   R0     │  ◄══ Con trỏ MSP hoặc PSP (xác định dựa vào bit 2 của EXC_RETURN trong LR!)
            └──────────┘`,
      tableTitle: 'Giải mã nhanh 4 bit lỗi phổ biến nhất trong thanh ghi `SCB->CFSR` (0xE000ED28)',
      tableHeaders: ['Bit trong CFSR', 'Tên lỗi', 'Nguyên nhân gốc thường gặp trong code C'],
      tableRows: [
        ['`PRECISERR` (Bit 9)', 'Precise Bus Fault', 'Đọc/ghi địa chỉ ngoại vi khi CHƯA bật Clock RCC, hoặc con trỏ sai vùng nhớ (xem địa chỉ lỗi tại `SCB->BFAR`!)'],
        ['`INVSTATE` (Bit 17)', 'Invalid State Usage Fault', 'Gọi con trỏ hàm NULL hoặc địa chỉ thiếu bit Thumb (bit 0 = 0)'],
        ['`UNALIGNED` (Bit 24)', 'Unaligned Access', 'Ép kiểu con trỏ `uint32_t*` vào địa chỉ không chia hết cho 4 trên buffer mảng byte'],
        ['`DIVBYZERO` (Bit 25)', 'Divide by Zero', 'Chia cho số 0 (khi đã bật bit `DIV_0_TRP` trong `SCB->CCR`)']
      ],
      steps: [
        'Bước 1 — Viết 1 đoạn Assembly ngắn 4 dòng trong `HardFault_Handler` kiểm tra bit 2 của `LR` (`TST LR, #4`) để biết lỗi xảy ra trên `MSP` hay `PSP` (cực quan trọng khi dùng FreeRTOS!), rồi truyền con trỏ Stack đó vào hàm C `hardfault_dump(uint32_t *sp)`.',
        'Bước 2 — Đọc 4 giá trị vàng: `pc = sp[6]`, `lr = sp[5]`, `cfsr = SCB->CFSR`, `bfar = SCB->BFAR`.',
        'Bước 3 — Chạy lệnh `arm-none-eabi-addr2line -e firmware.elf -f -C 0x08001A34` (thay bằng địa chỉ `pc`) → hiện ra **đúng tên hàm và số dòng file `.c`** gây chết chip!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-24` (Hàm giải phẫu Stack Frame + giải mã bit `CFSR`).',
        'Cố tình tạo 1 lỗi gọi con trỏ hàm NULL trên STM32 và dùng `addr2line` tra ngược ra đúng dòng code gây lỗi!'
      ],
      selfCheck: {
        q: 'Khi chương trình chạy FreeRTOS bị HardFault bên trong một Task ứng dụng, vì sao đọc `MSP` lại ra giá trị sai mà phải kiểm tra bit 2 của thanh ghi `LR` (`EXC_RETURN`)?',
        a: 'Vì trong FreeRTOS, các Task ứng dụng chạy bằng ngăn xếp riêng **PSP (Process Stack Pointer)**, còn ngắt/HardFault chạy bằng **MSP (Main Stack Pointer)**! Bit 2 của `LR` bằng 1 cho biết khung lỗi đang nằm trên `PSP`.'
      }
    },
    'b2-l1': {
      diagram: `Kiến Trúc Ứng Dụng Linux Đa Luồng & Giao Tiếp Liên Tiến Trình (IPC):
  ┌──────────── Process A (Sensor Daemon) ────────────┐       ┌──── Process B (Cloud/UI) ────┐
  │ [Thread 1: Read SPI] ─► pthread_mutex_t ─► [Data] │       │                              │
  │ [Thread 2: Worker  ] ◄─ pthread_cond_t  ──┘       ├─IPC──►│ Nhận qua Unix Socket / Pipe  │
  └────────────────────────┬──────────────────────────┘       └──────────────────────────────┘
                           │ System Calls (open / read / ioctl / epoll)
  ═════════════════════════▼══════════════════════════════════════════════════════════════════
                                     LINUX KERNEL SPACE`,
      tableTitle: 'So sánh nhanh 4 cơ chế IPC (Inter-Process Communication) trên Embedded Linux',
      tableHeaders: ['Cơ chế IPC', 'Tốc độ & Kiểu truyền', 'Ứng dụng thực tế'],
      tableRows: [
        ['Pipe / Named FIFO', 'Nhanh, 1 chiều dạng dòng byte', 'Truyền dữ liệu đơn giản giữa tiến trình cha-con hoặc script'],
        ['Unix Domain Socket (`AF_UNIX`)', 'Rất nhanh, 2 chiều, hỗ trợ nhiều client', 'Chuẩn vàng cho kiến trúc nhiều daemon dịch vụ trên thiết bị Linux nhúng!'],
        ['POSIX Message Queue', 'Có ranh giới gói tin & mức ưu tiên', 'Truyền lệnh điều khiển rời rạc có ưu tiên'],
        ['Shared Memory (`shm_open` + `mmap`)', 'Nhanh nhất (Zero-copy!)', 'Chia sẻ khung hình Camera / dữ liệu cảm biến dung lượng lớn (kèm Semaphore đồng bộ)']
      ],
      steps: [
        'Bước 1 — Luôn biên dịch với `-pthread -Wall -Wextra` và kiểm tra giá trị trả về của MỌI System Call (`if (fd < 0) perror("open");`).',
        'Bước 2 — Khi chờ điều kiện với `pthread_cond_wait(&cond, &mtx)`, LUÔN đặt trong vòng lặp **`while (!ready)`** chứ không dùng `if` để chống thức dậy giả (Spurious Wakeup)!',
        'Bước 3 — Dùng **`epoll`** thay vì tạo hàng chục luồng chặn (blocking) khi cần lắng nghe đồng thời nhiều cổng UART, Socket, Timer (`timerfd`) và tín hiệu (`signalfd`).'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-17` (Producer–Consumer đa luồng chuẩn `pthread_mutex` + `pthread_cond`).',
        'Chạy chương trình với `valgrind --tool=helgrind` hoặc `-fsanitize=thread` để xác nhận **0 Data Race**.'
      ],
      selfCheck: {
        q: 'Tại sao khi dùng `pthread_cond_wait(&cond, &mutex)` trong C/Linux bạn BẮT BUỘC phải viết `while (count == 0) pthread_cond_wait(...);` thay vì `if (count == 0)`?',
        a: 'Vì hệ điều hành POSIX cho phép xảy ra **Spurious Wakeup** (luồng tự thức dậy dù chưa có ai gọi signal, hoặc luồng khác đã lấy mất phần tử trước khi luồng này giành lại được mutex)!'
      }
    },
    'b2-l8': {
      diagram: `Mô Hình SocketCAN Độc Đáo của Linux (CAN Bus trở thành một Card Mạng thực thụ!):
  [App C/C++: socket(PF_CAN, SOCK_RAW, CAN_RAW)] ◄──► [Linux Network Stack (can0 / vcan0)]
                                                                   │
  Test ngay KHÔNG CẦN PHẦN CỨNG bằng vcan0:                        ▼
  $ sudo ip link add dev vcan0 type vcan && sudo ip link set up vcan0
  $ candump vcan0   (Terminal 1)  ◄────  $ cansend vcan0 123#DEADBEEF (Terminal 2)`,
      tableTitle: 'So sánh lập trình Socket TCP vs UDP vs SocketCAN trên Embedded Linux',
      tableHeaders: ['Loại Socket', 'Giao thức & Đặc tính', 'Lựa chọn trong dự án Nhúng'],
      tableRows: [
        ['TCP (`SOCK_STREAM`)', 'Tin cậy, đúng thứ tự, dạng dòng byte (cần tự cắt khung!)', 'Điều khiển thiết bị từ xa, đẩy dữ liệu cấu hình/OTA lên Server'],
        ['UDP (`SOCK_DGRAM`)', 'Siêu nhẹ, có ranh giới gói, không chờ gửi lại', 'Truyền Telemetry tốc độ cao, phát hiện thiết bị trong mạng LAN (Broadcast)'],
        ['SocketCAN (`PF_CAN`)', 'Chuẩn Linux cho CAN / CAN-FD, tích hợp `can-utils`', 'Cổng Gateway Ô tô / Robot / Máy công nghiệp chạy Linux (RPi, i.MX8, Jetson)']
      ],
      steps: [
        'Bước 1 — Luôn cài đặt tùy chọn `SO_REUSEADDR` cho TCP Server để khởi động lại tiến trình không bị lỗi `Address already in use`.',
        'Bước 2 — Với TCP, nhớ rằng `read()` có thể trả về **ít byte hơn** số bạn yêu cầu (gói bị tách hoặc dính liền) — luôn viết vòng đọc đủ độ dài hoặc phân tách theo Header/Length.',
        'Bước 3 — Luyện SocketCAN ngay trên Ubuntu bằng giao diện ảo `vcan0` + bộ công cụ `can-utils` (`candump`, `cansend`, `cangen`).'
      ],
      labChecklist: [
        'Tạo giao diện `vcan0` trên Ubuntu, chạy `candump vcan0` và viết chương trình C dùng `socket(PF_CAN, ...)` gửi/nhận đúng khung CAN.',
        'Viết cặp TCP Client–Server C truyền nhận bản tin cảm biến có xử lý ngắt kết nối an toàn.'
      ],
      selfCheck: {
        q: 'Khi dùng TCP Socket gửi 1 lần 100 byte bằng `send(fd, buf, 100, 0)`, bên nhận gọi 1 lần `recv(fd, rx, 100, 0)` có chắc chắn nhận đủ đúng 100 byte không?',
        a: '**KHÔNG!** TCP là giao thức hướng dòng byte (Byte Stream), không giữ ranh giới gói — `recv()` có thể chỉ trả về 40 byte ở lần đầu và 60 byte ở lần sau, nên bạn luôn phải dùng vòng lặp đọc gom đủ khung.'
      }
    },
    'b2-l9': {
      diagram: `Mô Hình Phát Triển Nhanh U-Boot qua Mạng TFTP + NFS (Không cần rút cắm thẻ SD 100 lần/ngày!):
  [PC Ubuntu Dev Host]                          [Board ARM mục tiêu (RPi / BBB / i.MX)]
  ├─ TFTP Server (/srv/tftp): Image + *.dtb ──► U-Boot tải Kernel + DTB vào RAM trong 2 giây!
  └─ NFS Server  (/srv/nfs) : RootFS Linux  ◄─► Kernel gắn thẳng RootFS qua dây mạng LAN!
  ★ Sửa Driver trên PC → Build → Gõ 'reboot' trên Board → Chạy bản mới sau 10 giây!`,
      tableTitle: '5 Lệnh U-Boot Console cơ bản mọi kỹ sư Bring-up Linux phải thuộc lòng',
      tableHeaders: ['Lệnh tại dấu nhắc `=>`', 'Công dụng', 'Ví dụ'],
      tableRows: [
        ['`printenv` / `setenv` / `saveenv`', 'Xem, sửa và lưu biến môi trường vào Flash/eMMC', '`setenv bootargs console=ttyS0,115200 root=/dev/nfs ...`'],
        ['`tftp <addr> <file>`', 'Tải tệp Kernel/DTB từ máy tính vào RAM qua mạng LAN', '`tftp 0x82000000 zImage`'],
        ['`mmc list` / `fatls mmc 0:1`', 'Kiểm tra thẻ SD/eMMC và liệt kê file phân vùng boot', '`fatload mmc 0:1 0x82000000 zImage`'],
        ['`bootz` / `booti`', 'Khởi động Linux Kernel (ARM32 dùng `bootz`, ARM64 dùng `booti`)', '`booti ${kernel_addr_r} - ${fdt_addr_r}`'],
        ['`md` / `mw`', 'Đọc / Ghi trực tiếp bộ nhớ RAM và thanh ghi phần cứng', '`md.l 0x44e00000 4` (kiểm tra phần cứng trước khi chạy OS!)']
      ],
      steps: [
        'Bước 1 — Nối dây USB-UART vào cổng Debug Serial của board (115200 8N1) và bấm phím bất kỳ trong 3 giây đếm ngược để vào dấu nhắc U-Boot (`=>`).',
        'Bước 2 — Thiết lập biến mạng (`ipaddr`, `serverip`) và thử `ping ${serverip}` để xác nhận đường LAN giữa Board và Ubuntu Host đã thông.',
        'Bước 3 — Viết biến `bootcmd` nạp tự động Kernel + DTB qua TFTP và truyền tham số `bootargs` gắn RootFS qua NFS.'
      ],
      labChecklist: [
        'Biên dịch U-Boot từ mã nguồn cho QEMU (`qemu_arm64_defconfig`) hoặc board thật, dừng lại ở dấu nhắc `=>` và chạy thử `bdinfo`, `printenv`.',
        'Thiết lập thành công luồng boot thử nghiệm không cần ghi lại thẻ SD.'
      ],
      selfCheck: {
        q: 'Hai biến môi trường quan trọng nhất của U-Boot là `bootcmd` và `bootargs` khác nhau ở điểm nào?',
        a: '**`bootcmd`** là chuỗi lệnh U-Boot tự chạy khi hết thời gian đếm ngược (tải Kernel/DTB vào RAM và gọi `booti/bootz`), còn **`bootargs`** là chuỗi tham số dòng lệnh truyền sang cho Linux Kernel (cổng console, phân vùng rootfs, tốc độ baud...).'
      }
    },
    'b2-l3': {
      diagram: `Cơ Chế Ghép Nối Phần Cứng ↔ Driver Bằng Device Tree (.dts → .dtb):
  File nguồn my_board.dts:                       Driver trong Linux Kernel (.c):
  &i2c1 {                                        static const struct of_device_id my_ids[] = {
      status = "okay";                               { .compatible = "bosch,bmp280" },
      bmp280@76 {                                    { }
          compatible = "bosch,bmp280";  ◄══════════► };
          reg = <0x76>;                          ★ Khi chuỗi 'compatible' KHỚP 100%,
      };                                           Kernel tự gọi hàm probe() của Driver!
  };`,
      tableTitle: '5 Thuộc tính cốt lõi bạn sẽ gặp trong MỌI file Device Tree (.dts/.dtsi)',
      tableHeaders: ['Thuộc tính', 'Ví dụ', 'Ý nghĩa đối với Linux Kernel'],
      tableRows: [
        ['`compatible`', '`"vendor,model"`', 'Chìa khóa ghép đôi (matching key) giúp Kernel tìm đúng Driver để nạp!'],
        ['`reg`', '`<0x76>` hoặc `<0x40000000 0x1000>`', 'Địa chỉ I2C/SPI của cảm biến hoặc vùng địa chỉ thanh ghi vật lý + kích thước'],
        ['`status`', '`"okay"` hoặc `"disabled"`', 'Bật hoặc tắt thiết bị phần cứng (rất nhiều bus mặc định là `"disabled"` trong `.dtsi`!)'],
        ['`pinctrl-0`', '`<&i2c1_pins>`', 'Cấu hình ghép chân (Pin Muxing) cho ngoại vi — giống chọn Alternate Function trên STM32!'],
        ['`interrupts`', '`<17 IRQ_TYPE_EDGE_FALLING>`', 'Khai báo đường ngắt phần cứng của linh kiện nối vào chân nào']
      ],
      steps: [
        'Bước 1 — Hiểu tính kế thừa: File `.dtsi` mô tả lõi chip SoC dùng chung (như `bcm2711.dtsi`), còn file `.dts` của từng bo mạch `#include` nó rồi chỉ ghi đè các ngoại vi có gắn thực tế.',
        'Bước 2 — Biên dịch `.dts` thành nhị phân `.dtb` bằng công cụ `dtc` (Device Tree Compiler) — và bạn cũng có thể dịch ngược `.dtb` đang chạy ra `.dts` bằng `dtc -I dtb -O dts`!',
        'Bước 3 — Kiểm tra cây thiết bị đang hoạt động trực tiếp trên Linux tại thư mục `/proc/device-tree/`.'
      ],
      labChecklist: [
        'Dùng `dtc` biên dịch 1 đoạn Device Tree khai báo cảm biến I2C giả định không báo lỗi cú pháp.',
        'Kiểm tra danh sách nút phần cứng thật trong `/sys/firmware/devicetree/base` trên Linux/QEMU.'
      ],
      selfCheck: {
        q: 'Bạn đã gắn thêm node cảm biến `&i2c1 { my_sensor@48 { compatible = "demo,sens"; reg = <0x48>; }; };` vào file `.dts`, biên dịch nạp xong nhưng hàm `probe()` của driver KHÔNG được gọi. Hai nguyên nhân phổ biến nhất là gì?',
        a: '(1) Quên đặt `status = "okay";` cho chính bộ điều khiển `&i2c1` (mặc định thường là `"disabled"`), hoặc (2) Chuỗi `compatible` bị gõ lệch dù chỉ 1 ký tự so với bảng `of_device_id` trong driver!'
      }
    },
    'b2-l4': {
      diagram: `Luồng Gọi Hệ Thống Từ App User Space → Character Device Driver Trong Kernel:
  [App C User Space]               [VFS (Virtual File System)]         [Driver của bạn (.ko)]
  fd = open("/dev/myled", O_RDWR) ────────────► tra Major/Minor ──────► my_open()
  write(fd, "1", 1)               ────────────► copy_from_user() ─────► my_write() ──► Bật LED!
  read(fd, buf, 16)               ◄───────────  copy_to_user()   ◄───── my_read()
  close(fd)                       ────────────────────────────────────► my_release()`,
      tableTitle: '5 Thành phần BẮT BUỘC trong một Character Device Driver Linux sạch',
      tableHeaders: ['API Kernel', 'Chức năng', 'Quy tắc dọn dẹp khi `rmmod`'],
      tableRows: [
        ['`alloc_chrdev_region()`', 'Xin cấp phát tự động số Major/Minor', 'Bắt buộc gọi `unregister_chrdev_region()` trong `__exit`'],
        ['`cdev_init()` + `cdev_add()`', 'Đăng ký bảng hàm `file_operations` vào nhân', 'Gọi `cdev_del()`'],
        ['`class_create()` + `device_create()`', 'Tự động tạo file thiết bị `/dev/mydev` qua udev', 'Gọi `device_destroy()` rồi `class_destroy()` theo thứ tự ngược lại'],
        ['`copy_from_user()` / `copy_to_user()`', 'Trao đổi dữ liệu an toàn giữa User ↔ Kernel Space', 'TUYỆT ĐỐI không dereference thẳng con trỏ User trong Kernel!'],
        ['`printk()` / `pr_info()`', 'Ghi log nhân xem bằng `dmesg`', 'Tránh `pr_info` tràn ngập trong đường đọc/ghi tốc độ cao']
      ],
      steps: [
        'Bước 1 — Luôn dùng thứ tự **cấp phát xuôi → giải phóng ngược** (và dùng nhãn `goto err_...` khi bước sau lỗi) để tuyệt đối không rò rỉ tài nguyên Kernel.',
        'Bước 2 — Biên dịch Out-of-Tree bằng Makefile chuẩn (`make -C /lib/modules/$(uname -r)/build M=$(PWD) modules`) và kiểm tra vòng đời `insmod` → `ls -l /dev/...` → `echo/cat` → `rmmod` → `dmesg`.',
        'Bước 3 — Luôn bảo vệ bộ đệm nội bộ của Driver bằng `mutex_lock()` vì nhiều tiến trình User Space có thể mở và đọc/ghi đồng thời vào `/dev/mydev`!'
      ],
      labChecklist: [
        'Hoàn thành Bài tập Code tay `lab-18` (Character Device Driver hoàn chỉnh + `copy_from_user`/`copy_to_user`).',
        'Kiểm chứng đọc/ghi thành công từ Terminal bằng `echo "hello" > /dev/mydev && cat /dev/mydev`.'
      ],
      selfCheck: {
        q: 'Tại sao trong hàm `my_write()` của Kernel Driver bạn KHÔNG được dùng `memcpy(kbuf, user_buf, len)` mà BẮT BUỘC phải dùng `copy_from_user(kbuf, user_buf, len)`?',
        a: 'Vì con trỏ `user_buf` đến từ không gian địa chỉ ảo User Space — nó có thể trỏ sai (NULL/địa chỉ không hợp lệ) hoặc trang nhớ đang bị swap ra ngoài. Dùng `memcpy` sẽ gây **Kernel Panic (sập toàn hệ thống!)**, còn `copy_from_user` kiểm tra an toàn và xử lý Page Fault!'
      }
    },
    'b2-l5': {
      diagram: `So Sánh Trực Quan Buildroot vs Yocto Project (Chọn Đúng Công Cụ Cho Đúng Bài Toán!):
  BUILDROOT (Makefile — Nhanh, gọn, dễ học):
  [make menuconfig] ─► [make] (30 phút) ─► sdcard.img (Ảnh Linux siêu gọn ~15–30 MB!)

  YOCTO PROJECT (BitBake + Layers + Recipes — Tiêu chuẩn Sản Xuất Công Nghiệp):
  [meta-poky] + [meta-bsp (NXP/TI/RPi)] + [meta-custom (App & Driver của bạn)]
       └───────────────────► [bitbake core-image-minimal] ──► Image + SDK + Package Feed + SBOM!`,
      tableTitle: 'Khi nào chọn Buildroot và khi nào bắt buộc dùng Yocto Project?',
      tableHeaders: ['Tiêu chí', 'Buildroot', 'Yocto Project / OpenEmbedded'],
      tableRows: [
        ['Thời gian học & ra ảnh đầu tiên', '1–2 ngày, build ~20–40 phút', '1–2 tuần, lần build đầu ~1–3 tiếng (nhờ `sstate-cache` lần sau rất nhanh)'],
        ['Quản lý gói & Cập nhật sản phẩm', 'Xây lại toàn ảnh mỗi khi đổi lớn', 'Sinh gói `.ipk/.rpm`, hỗ trợ cập nhật từng phần & OTA chuyên nghiệp'],
        ['Tách lớp tùy biến nhiều dự án', 'Hạn chế', 'Cực mạnh nhờ kiến trúc **Layers** (`meta-*`) & **Recipes** (`.bb`, `.bbappend`)'],
        ['Đòi hỏi tuyển dụng công ty lớn', 'Tốt cho thiết bị nhỏ, học nền tảng', 'Tiêu chuẩn vàng ở Bosch, LG, VinFast, FSOFT, các hãng sản phẩm công nghiệp']
      ],
      steps: [
        'Bước 1 — Bắt đầu bằng **Buildroot** trước (`qemu_aarch64_virt_defconfig`) để hiểu rõ cấu trúc 1 hệ điều hành Linux tối giản trong 1 cuối tuần.',
        'Bước 2 — Chuyển sang **Yocto Project (nhánh LTS Scarthgap / Kirkstone)**: học 4 khái niệm lõi — **Layer** (`meta-*`), **Recipe** (`.bb`), **Append** (`.bbappend`) và **Machine/Image**.',
        'Bước 3 — Luôn cấu hình chung thư mục `DL_DIR` và `SSTATE_DIR` ngoài thư mục build để tái sử dụng cache giữa các lần build!'
      ],
      labChecklist: [
        'Build thành công 1 ảnh Linux tối giản bằng Buildroot chạy mượt trên QEMU.',
        'Tạo được 1 Recipe `.bb` nhỏ trong Yocto để đóng gói chương trình C của chính bạn vào `/usr/bin/` của ảnh OS.'
      ],
      selfCheck: {
        q: 'Trong Yocto Project, khi muốn sửa thêm 1 cờ cấu hình cho gói có sẵn của cộng đồng (như sửa file cấu hình `busybox` hay thêm patch cho Kernel), bạn nên sửa thẳng file `.bb` gốc hay tạo file `.bbappend` trong Layer riêng của mình?',
        a: 'LUÔN tạo file **`.bbappend`** trong Layer riêng (`meta-custom`) của mình! Sửa thẳng vào Layer gốc (`poky`/`meta-openembedded`) sẽ làm mất sạch thay đổi hoặc xung đột khi nâng cấp phiên bản Yocto.'
      }
    },
    'b2-l10': {
      diagram: `Kiến Trúc Linux Platform Driver Chuẩn Hiện Đại (Device Tree + Managed APIs devm_*):
  Device Tree (.dtb)  ──► [Platform Bus] ──(Khớp compatible!)──► probe(struct platform_device *pdev)
                                                                    ├─ devm_gpiod_get(dev, "led", ...)
                                                                    ├─ platform_get_irq(pdev, 0)
                                                                    └─ devm_request_threaded_irq(...)
  ★ Dùng nhóm hàm devm_* (Device-Managed): Kernel TỰ ĐỘNG giải phóng tài nguyên khi gỡ driver/lỗi!`,
      tableTitle: 'So sánh cách cũ (Deprecated) vs Chuẩn Linux Kernel hiện đại (5.x/6.x)',
      tableHeaders: ['Tác vụ trong Driver', 'Cách cũ (Tránh dùng!)', 'Chuẩn Kernel hiện đại (Nên dùng!)'],
      tableRows: [
        ['Điều khiển chân GPIO', '`gpio_request()` theo số nguyên cứng + `/sys/class/gpio`', '**`gpiod_*`** (`devm_gpiod_get`, `gpiod_set_value`) đọc tên chân từ Device Tree!'],
        ['Cấp phát bộ nhớ & IRQ', '`kmalloc()` / `request_irq()` tự dọn tay dễ sót', '**`devm_kzalloc()`**, **`devm_request_threaded_irq()`** tự dọn sạch'],
        ['Xử lý công việc nặng khi có ngắt', 'Tasklet cũ', '**Threaded IRQ** (Top-half cực ngắn + Bottom-half chạy ở ngữ cảnh luồng được phép ngủ!)'],
        ['Khai báo thiết bị', 'Hard-code địa chỉ thanh ghi trong file `.c`', 'Tách 100% mô tả phần cứng sang **Device Tree (`.dts`)**']
      ],
      steps: [
        'Bước 1 — Khai báo nút thiết bị với chân GPIO (`led-gpios = <&gpio0 18 GPIO_ACTIVE_HIGH>;`) và ngắt trong Device Tree.',
        'Bước 2 — Trong Driver, định nghĩa `struct platform_driver` với `.probe`, `.remove` và `.driver.of_match_table`, đăng ký gọn bằng 1 dòng `module_platform_driver(my_drv);`.',
        'Bước 3 — Dùng **`devm_request_threaded_irq()`** nếu hàm xử lý ngắt cần gọi thao tác có thể ngủ (như đọc cảm biến qua Bus I2C/SPI!).'
      ],
      labChecklist: [
        'Viết khung 1 Platform Driver kết hợp Device Tree sử dụng `devm_gpiod_get` và `devm_request_threaded_irq`.',
        'Kiểm tra danh sách thiết bị đang gắn driver tại `/sys/bus/platform/drivers/`.'
      ],
      selfCheck: {
        q: 'Vì sao trong hàm xử lý ngắt Hard IRQ (Top-Half) của Linux Kernel bạn KHÔNG được gọi hàm đọc cảm biến I2C (`i2c_transfer`) mà phải đẩy sang **Threaded IRQ**?',
        a: 'Vì `i2c_transfer()` sử dụng Mutex và có thể đưa tiến trình vào trạng thái ngủ (Sleep) chờ bus hoàn tất — trong ngữ cảnh Hard IRQ (Atomic Context) cấm tuyệt đối việc ngủ nếu không sẽ gây **Kernel Panic (`BUG: scheduling while atomic`)**!'
      }
    },
    'b2-l6': {
      diagram: `Kiến Trúc Cập Nhật OTA A/B Chống "Biến Thiết Bị Thành Cục Gạch" (Mender / RAUC):
  ┌──────────────┐   ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
  │   U-Boot     │   │  RootFS A (v1.0) │   │  RootFS B (v1.1) │   │  /data (Bền vững)│
  │ (Đếm lần lỗi)│   │  ← Đang chạy ổn  │   │  ← Tải bản mới!  │   │  Config, Log, DB │
  └──────┬───────┘   └──────────────────┘   └────────┬─────────┘   └──────────────────┘
         │ Reboot thử sang B: nếu mất điện/lỗi khởi động ──► U-Boot TỰ ROLLBACK về A!`,
      tableTitle: '4 Mảnh ghép biến ảnh Linux thử nghiệm thành Sản Phẩm Thương Mại',
      tableHeaders: ['Thành phần', 'Công cụ chuẩn', 'Vai trò sản phẩm'],
      tableRows: [
        ['Quản lý dịch vụ tự khởi động', '`systemd` (`.service` unit)', 'Tự bật app khi boot, tự khởi động lại (`Restart=always`) nếu app crash + tích hợp Watchdog!'],
        ['Cập nhật OTA an toàn A/B', 'RAUC / Mender / SWUpdate', 'Cập nhật toàn hệ thống nguyên tử, tự động lùi về bản cũ nếu boot lỗi'],
        ['Hệ thống tệp chống hỏng thẻ', 'Read-only RootFS (`squashfs` / `overlayfs`)', 'Rút nguồn đột ngột hàng ngàn lần KHÔNG làm hỏng hệ điều hành!'],
        ['Bảo mật thiết bị', 'SSH Key-only, Firewall, Secure Boot, TLS', 'Tắt login mật khẩu root mặc định, ký số gói OTA trước khi cài']
      ],
      steps: [
        'Bước 1 — Tạo Layer riêng `meta-myproduct` chứa 1 `systemd` service tự chạy ứng dụng C++ của bạn với `Restart=on-failure` và `WatchdogSec=15`.',
        'Bước 2 — Tách phân vùng RootFS (chỉ đọc Read-only) khỏi phân vùng `/data` (lưu cấu hình người dùng) để chịu được mất điện đột ngột.',
        'Bước 3 — Thiết kế quy trình OTA có xác thực chữ ký số (RSA/ECDSA) và cờ `upgrade_available` ở U-Boot để tự động Rollback.'
      ],
      labChecklist: [
        'Viết 1 file `my-sensor.service` cho `systemd`, bật bằng `systemctl enable`, thử `kill -9` tiến trình để thấy `systemd` tự kéo sống lại sau 2 giây!',
        'Kiểm tra log dịch vụ bằng `journalctl -u my-sensor.service -f`.'
      ],
      selfCheck: {
        q: 'Tại sao thiết bị công nghiệp chạy Embedded Linux hay cấu hình phân vùng RootFS ở chế độ **Read-Only** và chỉ cho phép ghi vào một phân vùng `/data` riêng biệt?',
        a: 'Vì ngoài thực tế thiết bị rất hay bị rút điện đột ngột mà không chạy lệnh `shutdown` — nếu RootFS đang mở ghi (`ext4 rw`), bảng siêu dữ liệu dễ bị hỏng khiến lần sau thiết bị không thể khởi động lại được nữa!'
      }
    },
    'b2-l7': {
      diagram: `Hệ Sinh Thái Mạng & Chẩn Đoán Trên Xe Ô Tô Hiện Đại (Automotive Embedded):
  [Cảm biến nhỏ / Cửa sổ] ──(LIN 19.2kbps)──► [Body ECU] ──┐
  [Động cơ / Phanh ABS  ] ──(CAN / CAN-FD)────────────────┼──► [Central Gateway] ◄──► [Cổng OBD-II (UDS)]
  [Camera / Radar ADAS  ] ──(Automotive Ethernet)─────────┘     (ISO 14229: Đọc mã lỗi DTC, Flash ECU!)`,
      tableTitle: '4 Trụ cột kiến thức giúp bạn bước vào mảng Automotive Embedded',
      tableHeaders: ['Chủ đề', 'Tiêu chuẩn quốc tế', 'Điều bắt buộc phải nắm'],
      tableRows: [
        ['Mạng trên xe', 'CAN 2.0, CAN-FD (64B, 5Mbps), LIN', 'Khung truyền, Arbitration, Bus-Off Recovery, DBC file giải mã tín hiệu'],
        ['Chẩn đoán UDS', 'ISO 14229 + ISO-TP (ISO 15765-2)', 'Request/Response ID, Session (`0x10`), Read DID (`0x22`), Read DTC (`0x19`), Negative Response (`0x7F`)'],
        ['Chuẩn code an toàn', 'MISRA-C:2012 / 2023', 'Cấm `malloc`, ép kiểu tường minh, không dùng đệ quy, không nhánh chết, kiểm tra tĩnh (Cppcheck/Polyspace)'],
        ['An toàn chức năng', 'ISO 26262 (ASIL A → D)', 'Quy trình V-Model, truy vết yêu cầu (Traceability), kiểm thử độ phủ MC/DC']
      ],
      steps: [
        'Bước 1 — Nắm chắc chuẩn **CAN 2.0 & CAN-FD**, học đọc file **`.dbc`** (mô tả vị trí bit, hệ số scale và offset của từng tín hiệu như tốc độ xe, vòng tua máy).',
        'Bước 2 — Thực hành giao thức chẩn đoán **UDS**: gửi yêu cầu `[0x22, 0xF1, 0x90]` (đọc số VIN) → nhận phản hồi dương `[0x62, 0xF1, 0x90, ...]` (Service ID + `0x40`) hoặc phản hồi âm `[0x7F, 0x22, NRC]`.',
        'Bước 3 — Chạy công cụ kiểm tra tĩnh **Cppcheck (`--addon=misra`)** trên chính các file C của bạn để làm quen với kỷ luật MISRA-C.'
      ],
      labChecklist: [
        'Cài `cppcheck` trên Linux và quét toàn bộ thư mục bài tập C để sửa sạch các cảnh báo MISRA cơ bản (kiểu số nguyên, so sánh có dấu/không dấu).',
        'Mô phỏng 1 cặp UDS Client–Server đơn giản qua `vcan0` xử lý 2 dịch vụ `0x10` (Session) và `0x22` (ReadDataByIdentifier).'
      ],
      selfCheck: {
        q: 'Trong giao thức chẩn đoán ô tô UDS (ISO 14229), khi máy chẩn đoán gửi yêu cầu Service `0x22` (ReadDataByIdentifier), byte đầu tiên của gói phản hồi **THÀNH CÔNG** (Positive Response) sẽ luôn là mã Hex nào?',
        a: 'Luôn là **`0x62`** (`0x22 + 0x40`)! Quy tắc chung của mọi dịch vụ UDS là Positive Response = `SID + 0x40`, còn Negative Response luôn bắt đầu bằng `0x7F`.'
      }
    },
    'b2-l11': {
      diagram: `Bộ 4 Vũ Khí Chẩn Đoán Bệnh Embedded Linux (Bắt Đúng Lỗi Trong 2 Phút!):
  [1. dmesg -w]      ──► Xem lỗi Kernel, Driver probe thất bại, USB/I2C ngắt kết nối, Kernel Oops
  [2. strace -f app] ──► Soi MỌI System Call (open/ioctl/read/socket) của app khi app báo lỗi bí ẩn!
  [3. gdbserver]     ──► Debug từng dòng code C/C++ chạy trên Board từ màn hình PC/VS Code qua mạng LAN!
  [4. valgrind]      ──► Bắt tận tay lỗi rò rỉ bộ nhớ (Memory Leak), Use-after-free & tràn mảng Heap!`,
      tableTitle: 'Bảng chọn đúng công cụ gỡ lỗi Linux theo từng triệu chứng thực tế',
      tableHeaders: ['Triệu chứng sự cố', 'Lệnh chạy ngay', 'Thứ bạn sẽ thấy'],
      tableRows: [
        ['Driver không nạp / thiết bị `/dev/...` không hiện', '`dmesg | tail -n 50`', 'Thông báo lỗi `probe failed with error -22 (EINVAL)` hoặc xung đột chân GPIO'],
        ['App báo "Permission denied" hoặc "File not found" nhưng không rõ file nào', '`strace -e trace=file ./my_app`', 'Thấy chính xác đường dẫn file/thư viện `.so` mà app cố mở nhưng bị trả về `-1 ENOENT/EACCES`'],
        ['App chạy 3 ngày tự chết vì hết RAM (OOM Killer)', '`valgrind --leak-check=full ./my_app`', 'Chỉ rõ tên hàm và số dòng gọi `malloc()` mà quên `free()`!'],
        ['App bị `Segmentation fault` trên board từ xa', 'Board: `gdbserver :2345 ./app` | PC: `aarch64-linux-gnu-gdb`', 'Dừng ngay tại dòng con trỏ NULL + xem đầy đủ `bt` (Backtrace) & giá trị biến!']
      ],
      steps: [
        'Bước 1 — Luôn biên dịch bản Debug với cờ **`-g`** (giữ thông tin dòng code cho GDB/Valgrind); bản nạp Production có thể dùng `strip` tách riêng ký hiệu debug giữ trên PC!',
        'Bước 2 — Khi 1 tiến trình chạy chậm hoặc treo, dùng `top`/`htop` kiểm tra CPU & RAM, sau đó chạy `strace -p <PID>` gắn trực tiếp vào tiến trình đang chạy để xem nó đang bị chặn ở lệnh nào!',
        'Bước 3 — Bật sinh tệp Core Dump (`ulimit -c unlimited`) để sau khi app crash bất chợt ngoài hiện trường, bạn vẫn mang file `core` về PC mở bằng GDB xem lại chính xác hiện trường lỗi!'
      ],
      labChecklist: [
        'Dùng `strace` soi một chương trình C mở file và đọc thiết bị trên Ubuntu.',
        'Cố tình tạo 1 lỗi quên `free()` và 1 lỗi đọc quá giới hạn mảng rồi bắt cả 2 lỗi bằng `valgrind` hoặc `-fsanitize=address`.'
      ],
      selfCheck: {
        q: 'Một chương trình C biên dịch sẵn (không có mã nguồn) khi chạy trên board Linux báo lỗi chung chung `"Init failed"` rồi thoát ngay. Công cụ nào giúp bạn phát hiện trong 10 giây nó đang mở thiếu file cấu hình hay lỗi quyền `/dev/i2c-1`?',
        a: '**`strace ./ten_chuong_trinh`**! `strace` chặn và in ra mọi System Call (`openat`, `ioctl`, `connect`...) cùng mã lỗi chính xác (`ENOENT`, `EACCES`, `ECONNREFUSED`) mà không cần mã nguồn.'
      }
    },
    'b2-l12': {
      diagram: `Kiến Trúc Phân Lớp AUTOSAR Classic (Tách Biệt 100% Ứng Dụng Khỏi Vi Điều Khiển!):
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Application Layer : [SWC Động cơ]   [SWC Phanh]   [SWC Cảnh báo]    │ ← Chỉ giao tiếp qua cổng Port!
  ├═════════════════════════════════════════════════════════════════════┤
  │ RTE (Runtime Environment) — "Tổng đài" sinh tự động từ file .arxml  │ ← Cầu nối chuẩn hóa SWC ↔ BSW
  ├─────────────────────────────────────────────────────────────────────┤
  │ BSW (Basic Software):                                               │
  │  • Services (OS, Com, Dem/Dcm UDS, NvM)                             │
  │  • ECU Abstraction (CanIf, IoHwAb)                                  │
  │  • MCAL (Can, Dio, Adc, Pwm, Spi — Đụng thẳng thanh ghi chip MCU!)  │
  └─────────────────────────────────────────────────────────────────────┘`,
      tableTitle: 'Bản đồ Quy trình V-Model & Kiểm thử trong Dự án Automotive',
      tableHeaders: ['Nhánh trái (Thiết kế)', 'Nhánh phải (Kiểm thử tương ứng)', 'Môi trường thực hiện'],
      tableRows: [
        ['System Requirements', 'System / HIL Testing (Hardware-in-the-Loop)', 'Nạp ECU thật cắm vào tủ mô phỏng cảm biến thời gian thực (dSPACE / Vector VT)'],
        ['Software Architecture', 'Software Integration Test (SIL)', 'Kiểm tra giao tiếp giữa các SWC, RTE và BSW Stack'],
        ['Detailed Design (C / Simulink)', 'Unit Test (100% Branch / MC/DC coverage)', 'Tessy / VectorCAST / Unity chạy tự động kiểm tra từng nhánh rẽ `if/else`']
      ],
      steps: [
        'Bước 1 — Hiểu rõ sự tương đồng giữa kiến trúc 4 tầng bạn đã học ở Chặng E4 (`App → Middleware → Driver → HAL`) với AUTOSAR (`SWC → RTE → Services/ECU-Abs → MCAL`) — AUTOSAR chính là phiên bản chuẩn hóa công nghiệp cực chặt của nó!',
        'Bước 2 — Nắm cách các khối **SWC (Software Component)** trao đổi dữ liệu qua 2 giao diện: **Sender-Receiver** (truyền giá trị tốc độ/nhiệt độ) và **Client-Server** (gọi hàm dịch vụ).',
        'Bước 3 — Hiểu luồng dữ liệu 1 khung CAN đi qua BSW Stack: `CAN Hardware → MCAL (Can) → ECU-Abs (CanIf) → Services (PduR → Com) → RTE → SWC`!'
      ],
      labChecklist: [
        'Vẽ lại từ trí nhớ sơ đồ 4 lớp AUTOSAR Classic và luồng đi của 1 tín hiệu CAN từ chân chip lên tới hàm `Runnable` trong SWC.',
        'Luyện thuyết trình 2 phút bằng Tiếng Anh giải thích kiến trúc phân tầng Firmware & cách bạn kiểm thử Unit Test / Integration Test.'
      ],
      selfCheck: {
        q: 'Trong kiến trúc AUTOSAR Classic, lớp nào đóng vai trò duy nhất trực tiếp đọc/ghi thanh ghi phần cứng của con chip vi điều khiển (ví dụ Aurix TC3xx hoặc S32K)?',
        a: 'Lớp **MCAL (Microcontroller Abstraction Layer)** nằm dưới cùng của BSW! Nhờ có MCAL và RTE, các thành phần ứng dụng (SWC) phía trên gần như không cần sửa đổi khi hãng xe thay đổi dòng chip MCU khác.'
      }
    }
  });
