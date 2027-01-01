window.LexiApp = window.LexiApp || {};

/* Lý thuyết chuyên sâu (Under the hood), Code tay mẫu, Lỗi kinh điển & Quy tắc Vibe Coding an toàn
 * cho toàn bộ 31 bài học Kỹ thuật Nhúng (E1 -> E5 -> B2.1 -> B2.3).
 */
window.LexiApp.EMBEDDED_DEEP_THEORY = {
  vibeFramework: {
    title: 'Triết lý Học Nhúng 3 Tầng: Nguyên lý Code Tay → Thực hành → Vibe Coding An Toàn',
    stages: [
      {
        step: 'Tầng 1 · Hiểu Nguyên lý & Code Tay',
        badge: 'Bắt buộc làm trước',
        desc: 'Tự đọc sơ đồ khối, hiểu dòng điện/bit thanh ghi và tự gõ code từng dòng (không dùng wizard hay nhờ AI viết hộ từ con số 0). Mục tiêu: biết chính xác 1 dòng code C biến thành tín hiệu 0V/3.3V ở chân chip bằng cách nào.'
      },
      {
        step: 'Tầng 2 · Thực hành & Đo kiểm Thật',
        badge: 'Chứng minh bằng đo đạc',
        desc: 'Chạy trên GCC/STM32/ESP32/Linux, đo áp bằng đồng hồ vạn năng, bắt sóng UART/I2C/SPI/PWM trên Logic Analyzer và tự debug tối thiểu 3 lỗi thật. Khi đã tự sửa được bug bằng tay, bạn mới thực sự làm chủ công nghệ đó.'
      },
      {
        step: 'Tầng 3 · Vibe Coding Chủ Động (Tăng tốc 5×)',
        badge: 'Chỉ dùng khi đã vững Tầng 1–2',
        desc: 'Khi đã hiểu sâu bản chất, bạn dùng AI (Vibe Coding) để sinh nhanh driver lặp lại, parser, boilerplate, unit test — NHƯNG bạn đóng vai "Kỹ sư trưởng": ra ràng buộc rõ (dòng chip, thanh ghi, non-blocking, giới hạn RAM) và review từng bit trước khi nạp lên mạch!'
      }
    ],
    redFlags: [
      'AI rất hay "ảo giác" tên thanh ghi giữa STM32F1 (dùng CRL/CRH) và STM32F4 (dùng MODER/AFR) → Luôn đối chiếu Reference Manual.',
      'AI hay quên từ khóa volatile cho cờ chia sẻ với ngắt ISR, hoặc gọi hàm HAL_Delay() ngay bên trong ngắt gây treo cứng chip.',
      'AI có thể dùng malloc()/printf() nổi bật làm phình Flash hoặc gây Stack Overflow trên chip RAM nhỏ 20KB.',
      'Với phần cứng PCB, AI không tự kiểm tra được kích thước pad thực tế (Footprint) và hướng chân Pin 1 → Luôn tự soát Datasheet.'
    ]
  },

  lessons: {
    'e1-l1': {
      mechanism: 'Mọi mạch nhúng đều vận hành dựa trên cân bằng dòng điện và điện áp. Trong cầu phân áp (R1 nối nguồn, R2 nối GND), dòng đi qua hai điện trở nối tiếp là như nhau (nếu đầu vào ADC có trở kháng rất lớn) nên Vout = Vin × R2/(R1+R2). Với mạch lọc thông thấp RC, tụ điện cản trở tín hiệu thay đổi nhanh (nhiễu cao tần thoát xuống GND) và cho tín hiệu DC/chậm đi qua, với tần số cắt fc = 1/(2πRC).',
      handCode: `/* Chương trình C tính nhanh cầu phân áp & tần số cắt RC */
#include <stdio.h>
#include <math.h>

int main(void) {
    double vin = 12.0, r1 = 30000.0, r2 = 10000.0; // 30k & 10k -> 3.0V an toàn cho ADC 3.3V
    double vout = vin * r2 / (r1 + r2);
    double r_rc = 10000.0, c_rc = 100e-9;          // 10k & 100nF (chống dội nút nhấn)
    double fc = 1.0 / (2.0 * 3.14159265 * r_rc * c_rc);
    printf("Vout = %.2f V | fc = %.1f Hz (tau = %.2f ms)\\n", vout, fc, r_rc * c_rc * 1000.0);
    return 0;
}`,
      pitfalls: [
        'Chọn R1, R2 quá nhỏ (vài trăm Ω) cho cầu phân áp 12V gây nóng điện trở và hao pin; chọn quá lớn (>100kΩ) làm sai số lấy mẫu ADC do trở kháng nguồn quá cao → mức đẹp thường là 10kΩ–47kΩ.',
        'Dùng cầu phân áp để CẤP NGUỒN cho IC/cảm biến (sai kinh điển!): cầu phân áp chỉ dùng đo tín hiệu, hễ có dòng tải chạy ra là sụt áp ngay — cấp nguồn bắt buộc phải dùng LDO hoặc Buck!'
      ],
      vibeRule: 'Sau khi tự tính tay được dòng/áp/công suất 5 mạch trên giấy và đo khớp trên Breadboard, bạn có thể nhờ AI viết script Python tính chọn giá trị điện trở chuẩn E24 tối ưu cho cầu phân áp.'
    },
    'e1-l2': {
      mechanism: 'Mạch số bên trong MCU đóng cắt hàng triệu transistor ở tốc độ hàng chục MHz, tạo ra các xung hút dòng cực ngắn (vài nanô-giây). Đường đồng trên PCB có độ tự cảm ký sinh ngăn dòng từ nguồn chính chạy tới kịp → điện áp tại chân chip sụt mạnh gây reset ngẫu nhiên. Tụ gốm 100nF (ESR/ESL cực thấp) đặt sát chân VDD đóng vai trò "bể nước mini" cấp dòng tức thời. Còn Diode Flyback song song ngược với cuộn dây Relay giúp xả dòng cảm ứng (V = L·di/dt) khi tắt mạch, cứu transistor khỏi xung áp ngược hàng trăm volt.',
      handCode: `/* Quy tắc thiết kế phần cứng nhớ thuộc lòng:
 * 1. Mỗi cặp chân VDD/VSS của MCU -> 1 tụ gốm 100nF (0603/0805 X7R) cách chân IC < 3mm.
 * 2. Nguồn tổng vào board -> 1 tụ hóa 10uF–47uF (lọc tần thấp) song song tụ 100nF.
 * 3. LED 3.3V (Vf=2.0V, If=5mA): R = (3.3 - 2.0) / 0.005 = 260 Ohm -> chọn 330 Ohm.
 * 4. Tải cảm (Relay/Motor DC): LUÔN mắc Diode 1N4148/1N4007/SS14 (Cathode về Vcc, Anode về chân Drain/Collector).
 */`,
      pitfalls: [
        'Đặt tụ 100nF ở góc bo mạch xa chân VDD của IC → mất hoàn toàn tác dụng lọc nhiễu cao tần do độ tự cảm đường dây.',
        'Quên Diode Flyback khi điều khiển cuộn hút Relay → chạy vài lần là cháy chết MOSFET hoặc treo reset vi điều khiển mỗi khi Relay nhả.'
      ],
      vibeRule: 'Tự tính trở LED và đọc thông số điện áp chịu đựng (Voltage Rating ≥ 2× V_mạch) của tụ/diode trước; khi Vibe thiết kế mạch, luôn kiểm tra AI có quên tụ 100nF và Diode Flyback không.'
    },
    'e1-l3': {
      mechanism: 'MOSFET kênh N (N-MOS) hoạt động như công tắc điều khiển bằng ĐIỆN ÁP ở cực Gate (hầu như không ăn dòng DC từ chân MCU). Khi Vgs > Vgs(th) đủ lớn (cần chọn Logic-level MOSFET như AO3400 có Rds(on) thấp ngay tại Vgs = 3.3V), kênh Drain–Source thông hoàn toàn với điện trở chỉ vài chục mili-ôm, tải 12V/2A chạy mát rượi. Bắt buộc thêm điện trở Pull-down 10kΩ–100kΩ từ Gate xuống GND để khi MCU đang Reset (chân thả nổi), MOSFET không tự bật bậy!',
      handCode: `/* Sơ đồ kết nối N-MOSFET chuẩn từ chân STM32 3.3V:
 *   STM32_PIN --[ R_gate 100Ω ]--+--> Gate (G) của AO3400 / IRLZ44N
 *                                |
 *                          [ R_pd 10kΩ ]  (Giữ MOSFET TẮT khi MCU reset!)
 *                                |
 *                               GND
 *   +12V --> [Tải + Diode Flyback song song] --> Drain (D)
 *   Source (S) --> GND chung với STM32
 */`,
      pitfalls: [
        'Chọn nhầm IRF540N (cần Vgs = 10V mới mở bão hòa) để lái trực tiếp từ chân STM32 3.3V → MOSFET mở nửa vời, nóng bỏng tay và sụt áp tải.',
        'Quên nối chung mass (GND) giữa nguồn 12V tải và nguồn 3.3V của STM32 → không có vòng kín cho Vgs nên mạch hoàn toàn không chạy.'
      ],
      vibeRule: 'Hiểu rõ Vgs(th), Rds(on) và sơ đồ Low-side N-MOS trước; khi nhờ AI gợi ý mã MOSFET, bắt buộc tự mở Datasheet kiểm tra đồ thị Rds(on) tại Vgs = 3.3V.'
    },
    'e1-l4': {
      mechanism: 'IC ổn áp tuyến tính LDO hoạt động như một biến trở tự động hạ áp nên toàn bộ phần chênh áp biến thành nhiệt: P = (Vin - Vout) × I. Ví dụ 5V → 3.3V @ 150mA chỉ tỏa 0.25W (rất ổn), nhưng 12V → 3.3V @ 500mA tỏa tới 4.35W (cháy IC ngay) — trường hợp đó phải dùng Buck converter (đóng cắt PWM qua cuộn cảm). Về logic số: chân Input không nối gì sẽ ở trạng thái thả nổi (Floating), hoạt động như ăng-ten bắt nhiễu điện trường nhảy loạn 0/1 → luôn phải kéo lên (Pull-up) hoặc kéo xuống (Pull-down).',
      handCode: `/* Chuyển đổi cơ số & kiểm tra công suất LDO trong đầu:
 * 0x0F = 0b0000_1111 = 15    |  0xA5 = 0b1010_0101 = 165
 * Active-Low Button (nối xuống GND + trở Pull-up 10k lên 3.3V):
 *   - Chưa nhấn: chân đọc mức 1 (3.3V)
 *   - Đang nhấn: chân đọc mức 0 (0V)
 */`,
      pitfalls: [
        'Đưa tín hiệu 5V vào chân không chịu 5V (Non-5V-tolerant) của chip 3.3V (như ESP32 hay chân ADC STM32) → hỏng diode bảo vệ bên trong và chết chân MCU.',
        'Đọc nút nhấn quên bật Pull-up/Pull-down → chưa chạm tay vào nút mà chương trình đã tự nhận nhấn liên tục.'
      ],
      vibeRule: 'Luôn tự tính công suất nhiệt LDO và kiểm tra mức logic 3.3V/5V bằng tay trước khi nhờ AI chọn mạch nguồn.'
    },
    'e1-l5': {
      mechanism: 'Trong vi điều khiển, một thanh ghi 32-bit chứa nhiều công tắc phần cứng cạnh nhau (mỗi 1–4 bit điều khiển một tính năng). Bạn không được phép ghi đè cả thanh ghi bằng phép `=` vì sẽ phá hỏng cấu hình của các bit khác. Thay vào đó, ta dùng Bitwise: OR (`|=`) để bật bit lên 1, AND với đảo bit (`&= ~`) để xóa bit về 0, XOR (`^=`) để đảo trạng thái, và dịch bit (`>>` kết hợp `& 1U`) để đọc bit. Luôn dùng `1U` (unsigned) để tránh lỗi Undefined Behavior khi dịch tới bit 31!',
      handCode: `#include <stdint.h>

#define BIT(n)              (1U << (n))
#define SET_BIT(reg, n)     ((reg) |=  BIT(n))
#define CLR_BIT(reg, n)     ((reg) &= ~BIT(n))
#define TGL_BIT(reg, n)     ((reg) ^=  BIT(n))
#define READ_BIT(reg, n)    (((reg) >> (n)) & 1U)

/* Ghi trường 2-bit tại vị trí pos (ví dụ thanh ghi MODER của STM32F4):
 * Bắt buộc XÓA 2 bit cũ trước rồi mới OR giá trị mới vào! */
static inline void write_2bit_field(volatile uint32_t *reg, uint8_t pin, uint32_t val) {
    *reg = (*reg & ~(0x3U << (pin * 2U))) | ((val & 0x3U) << (pin * 2U));
}`,
      pitfalls: [
        'Quên xóa trường bit cũ trước khi OR giá trị mới (ví dụ đang là `0b11`, OR thêm `0b01` vẫn ra `0b11` thay vì `0b01`!).',
        'Dùng `1 << 31` (kiểu int có dấu) thay vì `1U << 31` → gây hành vi không xác định (Undefined Behavior) trong chuẩn C.'
      ],
      vibeRule: 'Phải tự tay viết và tính nhẩm được kết quả nhị phân/Hex của Bitwise; sau này Vibe code thanh ghi, bạn nhìn 1 giây là biết AI có quên clear mask cũ hay không.'
    },
    'e1-l6': {
      mechanism: 'Mọi ngoại vi trong MCU đều ánh xạ thành các địa chỉ bộ nhớ cố định (Memory-Mapped I/O). Ép một con số địa chỉ như `0x40020014` thành `(volatile uint32_t *)` cho phép C ghi trực tiếp tín hiệu ra chân vật lý. Từ khóa `volatile` báo trình biên dịch GCC (`-O2`) rằng giá trị ở địa chỉ này có thể tự thay đổi bất cứ lúc nào (do phần cứng hoặc hàm ngắt ISR), tuyệt đối không được cache trong thanh ghi CPU. Bản đồ nhớ C chia rõ: code & hằng số `const` nằm ở Flash (`.text`, `.rodata`); biến toàn cục có giá trị đầu nằm ở `.data` (chép từ Flash sang RAM lúc Boot); biến toàn cục = 0 nằm ở `.bss`; biến cục bộ nằm trên Stack.',
      handCode: `#include <stdint.h>

typedef union {
    uint32_t raw;
    struct { uint8_t b0, b1, b2, b3; } bytes;
} u32_bytes_t;

volatile uint8_t g_button_flag = 0; // BẮT BUỘC có volatile vì thay đổi trong ISR!

void wait_for_button(void) {
    while (g_button_flag == 0) { /* Nếu thiếu volatile, gcc -O2 sẽ biến thành while(1)! */ }
    g_button_flag = 0;
}`,
      pitfalls: [
        'Quên `volatile` → chạy ở chế độ Debug (`-O0`) thì ngon, bật Release (`-O2`) lập tức treo cứng không hiểu vì sao!',
        'Dùng `malloc()`/`free()` liên tục trong vòng lặp vô hạn trên MCU 20KB RAM → phân mảnh bộ nhớ (Heap Fragmentation) và sập sau vài giờ chạy.'
      ],
      vibeRule: 'Khi Vibe code C nhúng, nguyên tắc vàng của bạn khi review code AI là soi ngay 3 điểm: (1) biến ISR/thanh ghi có `volatile` chưa? (2) có dùng `malloc` thừa không? (3) kích thước mảng có gây tràn Stack không?'
    },
    'e2-l1': {
      mechanism: 'Khi nguồn 3.3V vừa ổn định, phần cứng lõi ARM Cortex-M tự động đọc ô nhớ đầu tiên của Flash (`0x0800_0000`, được alias về `0x0000_0000`) nạp vào thanh ghi Stack Pointer (MSP), rồi đọc ô nhớ thứ hai (`0x0800_0004`) nạp vào Program Counter (PC) để nhảy tới `Reset_Handler` trong file `startup_stm32.s`. Đoạn mã assembly này làm 3 việc trước khi gọi `main()`: (1) sao chép các biến toàn cục đã khởi tạo (`.data`) từ Flash ra RAM theo địa chỉ Linker Script `.ld`, (2) điền 0 toàn bộ vùng `.bss`, (3) gọi `SystemInit()` rồi mới nhảy vào `main()`.',
      handCode: `/* Trích đoạn ý nghĩa trong Linker Script (.ld) của STM32F103C8T6: */
MEMORY {
  FLASH (rx)  : ORIGIN = 0x08000000, LENGTH = 64K
  RAM   (xrw) : ORIGIN = 0x20000000, LENGTH = 20K
}
/* Reset_Handler (logic tương đương bằng C):
 * 1. Copy [_sidata ..] (Flash) -> [_sdata .. _edata] (RAM)
 * 2. Zero [_sbss .. _ebss] (RAM)
 * 3. SystemInit(); main();
 */`,
      pitfalls: [
        'Không hiểu Linker Script nên sau này không biết cách chia phân vùng Flash cho Custom Bootloader hoặc lưu cấu hình ở trang Flash cuối.',
        'Khai báo mảng cục bộ `uint8_t buf[8192];` trong hàm gây tràn Stack (mặc định thường chỉ 1KB–2KB) dẫn tới HardFault ngay lập tức.'
      ],
      vibeRule: 'Tự đọc qua file `startup.s` và `.ld` một lần trong STM32CubeIDE để hiểu tận gốc; sau đó bạn hoàn toàn có thể Vibe nhờ AI tạo Linker Script chia vùng Bootloader/App rồi tự kiểm tra lại địa chỉ `ORIGIN` & `LENGTH`.'
    },
    'e2-l2': {
      mechanism: 'Mọi ngoại vi trên STM32 mặc định bị cắt xung nhịp (Clock Gating) để tiết kiệm điện — ghi thanh ghi khi chưa bật clock sẽ bị bỏ qua hoàn toàn. Cây xung nhịp RCC lấy nguồn từ HSI (8/16MHz nội, sai số ~1%) hoặc HSE (thạch anh ngoại chính xác cao), đưa qua bộ nhân tần PLL lên 72MHz/100MHz rồi chia Prescaler xuống Bus AHB, APB1 (chậm hơn, tối đa 36/50MHz), APB2. Khi có ngắt (EXTI/Timer/UART), phần cứng NVIC tự động đẩy 8 thanh ghi (`R0–R3, R12, LR, PC, xPSR`) lên Stack trong 12 chu kỳ xung, nhảy vào ISR, và khôi phục lại khi thoát.',
      handCode: `/* Quy tắc vàng viết Hàm Ngắt (ISR) chuẩn công nghiệp: */
volatile uint8_t g_exti0_event = 0;

void EXTI0_IRQHandler(void) {
    if (EXTI->PR & (1U << 0)) {       // 1. Kiểm tra đúng cờ ngắt kênh 0
        EXTI->PR = (1U << 0);         // 2. XÓA cờ ngắt (ghi 1 để xóa trên STM32!)
        g_exti0_event = 1;            // 3. Chỉ đặt cờ nhanh (< vài µs), KHÔNG gọi printf/delay!
    }
}`,
      pitfalls: [
        'Quên xóa cờ Pending (`EXTI->PR`) bên trong ISR → thoát ngắt xong CPU lập tức nhảy lại vào ngắt vô tận, chương trình chính `main()` đứng hình luôn!',
        'Gọi `HAL_Delay()` bên trong ISR có mức ưu tiên cao hơn hoặc bằng SysTick → SysTick không bao giờ chạy được để tăng biến đếm → DEADLOCK treo vĩnh viễn!'
      ],
      vibeRule: 'Luôn kiểm tra mọi hàm ISR do AI sinh ra: có xóa cờ ngắt đúng cách không? Có gọi hàm chặn/chậm (`HAL_Delay`, `printf`, I2C blocking) bên trong không?'
    },
    'e2-l3': {
      mechanism: 'Mỗi chân GPIO bên trong có 2 transistor: P-MOS nối lên VDD và N-MOS nối xuống GND. Ở chế độ Push-Pull, khi xuất 1 thì P-MOS đóng (kéo mạnh lên 3.3V), xuất 0 thì N-MOS đóng (kéo mạnh xuống 0V). Ở chế độ Open-Drain, P-MOS luôn ngắt — chân chỉ kéo xuống 0V hoặc thả nổi (cần điện trở kéo lên ngoài). Thanh ghi `BSRR` có 16 bit thấp để Set (1) và 16 bit cao để Reset (0) trong duy nhất 1 chu kỳ ghi nguyên tử, giúp an toàn tuyệt đối khi có ngắt.',
      handCode: `/* Bật LED tại PC13 (STM32F103 Blue Pill, Active-Low) THUẦN THANH GHI: */
RCC->APB2ENR |= (1U << 4);                        // 1. Bật clock Port C
GPIOC->CRH   &= ~(0xFU << 20);                    // 2. Xóa 4 bit cấu hình PC13
GPIOC->CRH   |=  (0x2U << 20);                    // 3. Output Push-Pull 2MHz (MODE=10, CNF=00)

GPIOC->BSRR   =  (1U << (13 + 16));               // Kéo PC13 xuống 0V -> SÁNG LED (Atomic!)
GPIOC->BSRR   =  (1U << 13);                      // Kéo PC13 lên 3.3V -> TẮT LED (Atomic!)`,
      pitfalls: [
        'Nhầm thanh ghi giữa STM32F1 (`CRL`/`CRH`) và STM32F4 (`MODER`/`OTYPER`/`OSPEEDR`/`PUPDR`).',
        'Đọc nút nhấn cơ học không chống dội (Debounce) → 1 lần bấm làm tiếp điểm nảy 5–15ms khiến MCU đếm thành 4–5 lần bấm.'
      ],
      vibeRule: 'Tự tay viết được Blink LED & đọc nút nhấn bằng thanh ghi 1 lần để hiểu bản chất; sau đó bạn có thể dùng CubeMX/LL hoặc Vibe để sinh nhanh cấu hình hàng chục chân GPIO.'
    },
    'e2-l4': {
      mechanism: 'Timer bản chất chỉ là một thanh ghi đếm (`CNT`) tăng 1 mỗi khi nhận xung từ bộ chia `PSC` (`f_cnt = f_tim / (PSC + 1)`). Khi `CNT` chạm giá trị trần `ARR`, nó tràn về 0 và phát sự kiện Update. Ở chế độ PWM, mạch so sánh liên tục đối chiếu `CNT < CCR`: khi nhỏ hơn thì xuất mức 1, lớn hơn thì xuất mức 0 → thay đổi `CCR` từ `0` đến `ARR` là đổi mượt Duty Cycle từ 0% đến 100% mà CPU không tốn một chu kỳ nào!',
      handCode: `/* Cấu hình TIM2 CH1 xuất PWM 1kHz (giả sử f_TIM2 = 72MHz): */
TIM2->PSC   = 72 - 1;                 // Chia xuống 1 MHz (1 tick = 1 µs)
TIM2->ARR   = 1000 - 1;               // Đếm 1000 tick = 1 ms -> f_PWM = 1 kHz
TIM2->CCR1  = 350;                    // Duty Cycle = 350 / 1000 = 35%
TIM2->CCMR1 = (6U << 4) | (1U << 3);  // PWM Mode 1 + Preload Enable
TIM2->CCER  |= (1U << 0);             // Bật ngõ ra kênh 1
TIM2->CR1   |= (1U << 7) | (1U << 0); // ARPE + CEN (bắt đầu chạy Timer!)`,
      pitfalls: [
        'Quên trừ 1 khi nạp `PSC` và `ARR` (vì phần cứng đếm từ 0 đến N, tức là N+1 nhịp!).',
        'Quên cấu hình chân GPIO sang chế độ Alternate Function (AF) và chọn đúng số AF trong `AFR` (STM32F4) nên Timer chạy nhưng chân ngoài vẫn im re.'
      ],
      vibeRule: 'Thuộc lòng công thức `f_PWM = f_TIM / ((PSC+1)*(ARR+1))` và biết xác minh ngay bằng Logic Analyzer trước khi nhờ AI sinh cấu hình Timer phức tạp (Complementary PWM, Dead-time).'
    },
    'e2-l5': {
      mechanism: 'SAR ADC 12-bit bên trong có 1 tụ lấy mẫu (Sample & Hold) nạp điện áp đầu vào trong thời gian `Sampling Time`, rồi dùng thuật toán tìm kiếm nhị phân 12 bước so sánh với `VREF` để ra số nguyên `0..4095`. Nếu đọc nhiều kênh liên tục bằng CPU sẽ rất tốn tài nguyên; kết hợp **DMA Circular Mode**, mỗi khi ADC chuyển đổi xong 1 kênh, bộ điều khiển DMA tự động bốc giá trị từ `ADC->DR` cất vào mảng `adc_buf[i]` trên RAM và tự quay vòng về đầu mảng, giúp CPU chỉ việc đọc số mới nhất bất cứ lúc nào!',
      handCode: `/* Lọc nhiễu Exponential Moving Average (EMA) siêu nhẹ cho MCU (không cần lưu mảng lớn): */
static float ema_temp = 25.0f;

float filter_ema(float raw_sample, float alpha) {
    // alpha nhỏ (0.05..0.15) -> mượt hơn nhưng đáp ứng chậm hơn
    ema_temp = alpha * raw_sample + (1.0f - alpha) * ema_temp;
    return ema_temp;
}`,
      pitfalls: [
        'Thời gian lấy mẫu (Sampling Time) đặt quá ngắn khi đọc cảm biến có trở kháng đầu ra cao (như cầu phân áp/NTC 10kΩ) → tụ ADC chưa kịp nạp đầy, giá trị đọc bị tụt và nhiễu chéo giữa các kênh.',
        'Nguồn `VDDA` không lọc qua Ferrite Bead & tụ 100nF/1uF khiến giá trị ADC nhảy ±30–50 đơn vị liên tục.'
      ],
      vibeRule: 'Hiểu rõ cấu hình DMA Circular + độ dài mảng khớp số kênh ADC; khi Vibe sinh code lọc Kalman/EMA, luôn vẽ đồ thị trước/sau lọc trên SerialPlot để kiểm chứng.'
    },
    'e2-l6': {
      mechanism: 'UART không có dây clock chung nên hai đầu phải khớp chính xác Baudrate (sai số < 2%) và khung truyền (Start 0 + 8 bit dữ liệu LSB trước + Stop 1). I2C dùng 2 dây Open-Drain có trở kéo lên 4.7kΩ: Master phát Start (SDA xuống 0 khi SCL=1), gửi 7-bit địa chỉ + 1 bit R/W, chờ Slave kéo SDA xuống 0 để báo ACK! SPI dùng 4 dây tốc độ cao (lên tới chục MHz), Master tạo xung SCK dịch song song 1 byte ra MOSI và nhận 1 byte về MISO cùng lúc (Full-duplex), phân biệt Slave bằng chân CS kéo thấp.',
      handCode: `/* Bộ đệm vòng (Ring Buffer) chuẩn không dùng malloc — nền tảng cho UART DMA/ISR: */
#define RB_SIZE 128U // Luôn chọn lũy thừa của 2 để chia dư cực nhanh bằng (& mask)
typedef struct {
    uint8_t buf[RB_SIZE];
    volatile uint16_t head, tail;
} ring_buf_t;

int rb_push(ring_buf_t *rb, uint8_t byte) {
    uint16_t next = (rb->head + 1U) & (RB_SIZE - 1U);
    if (next == rb->tail) return -1; // Đầy buffer
    rb->buf[rb->head] = byte;
    rb->head = next;
    return 0;
}`,
      pitfalls: [
        'I2C: Nhầm giữa địa chỉ 7-bit (ví dụ `0x3C` của OLED) và địa chỉ đã dịch trái 8-bit (`0x3C << 1 = 0x78` mà STM32 HAL yêu cầu) → gửi mãi chỉ nhận NACK!',
        'I2C bị treo cứng (SDA kẹt ở mức 0) nếu MCU reset đúng lúc Slave đang giữ dây → cần phát thủ công 9 xung SCL trước khi khởi tạo I2C để giải phóng Slave.'
      ],
      vibeRule: 'Phải biết đọc khung truyền UART/I2C/SPI thật trên PulseView (Logic Analyzer). Sau đó bạn có thể Vibe sinh driver cho bất kỳ cảm biến I2C/SPI mới nào từ Datasheet rồi soi sóng kiểm chứng trong 2 phút!'
    },
    'e3-l1': {
      mechanism: 'Thiết kế phần cứng chuyên nghiệp không bao giờ mở phần mềm vẽ bừa ngay. Bạn bắt đầu từ Sơ đồ khối (chia rõ đường nguồn & đường tín hiệu), tính Power Budget (tổng dòng đỉnh của MCU + cảm biến + module RF + LED) để chọn IC nguồn dư ít nhất 50%. Khi chọn linh kiện trên LCSC/DigiKey, ưu tiên gói SMD 0603/0805 cho trở/tụ vì vừa gọn vừa dễ tự hàn tay bằng mỏ hàn thường. Footprint sai chỉ 0.2mm có thể làm bỏ đi cả lô mạch gia công!',
      handCode: `/* Checklist kiểm tra Footprint trước khi chốt thư viện:
 * [1] Pin 1 chấm tròn (Silkscreen) trùng chính xác chiều Datasheet?
 * [2] Khoảng cách giữa 2 chân (Pitch: 0.5mm LQFP, 1.27mm SOIC) khớp bảng kích thước?
 * [3] Pad hàn dài hơn chân IC tối thiểu 0.3–0.5mm để đặt mũi mỏ hàn tay dễ dàng?
 * [4] Đã gắn 3D Model (.step) để xoay kiểm tra va chạm cơ khí chưa?
 */`,
      pitfalls: [
        'Tải footprint trôi nổi trên mạng mà không đối chiếu lại với bản vẽ cơ khí ở cuối Datasheet → in mạch về không hàn vừa IC.',
        'Chọn linh kiện dán quá nhỏ (0201/0402 hoặc QFN không chân chìa) ở board đầu tay khiến việc tự hàn và sửa lỗi cực kỳ khổ sở.'
      ],
      vibeRule: 'Bạn có thể dùng AI kiểm tra bảng Power Budget và gợi ý mã linh kiện LCSC phổ biến, nhưng PHẢI tự mắt đối chiếu Pinout & Footprint trên Datasheet gốc.'
    },
    'e3-l2': {
      mechanism: 'Một vi điều khiển STM32 muốn chạy ổn định trên board tự vẽ bắt buộc đủ 5 mạch sinh tồn: (1) Nguồn 3.3V sạch (cổng USB-C bắt buộc có 2 điện trở 5.1kΩ độc lập nối CC1 & CC2 xuống GND để củ sạc/laptop C-to-C chịu cấp 5V!), (2) Tụ lọc decoupling 100nF cho từng cặp VDD/VSS và Ferrite Bead + tụ cho VDDA, (3) Thạch anh HSE cùng 2 tụ tải tính đúng công thức C1 = C2 ≈ 2(CL − C_stray), (4) Mạch Reset NRST có tụ 100nF xuống GND + trở kéo xuống 10kΩ cho BOOT0 (chế độ Boot từ Flash), (5) Header nạp/debug SWD (3V3, GND, SWDIO, SWCLK, NRST).',
      handCode: `/* Kiểm tra nhanh 5 khối Hệ Tối Thiểu STM32 trước khi chuyển sang PCB:
 * 1. USB-C: CC1 --[5.1kΩ]--> GND  và  CC2 --[5.1kΩ]--> GND (TUYỆT ĐỐI không gộp chung 1 trở!)
 * 2. Nguồn: VBUS -> PTC 500mA -> TVS ESD -> LDO 3.3V (tụ In/Out theo Datasheet)
 * 3. Lọc IC: Mỗi cặp VDD/VSS = 1x 100nF; VDDA = Ferrite Bead + 100nF + 1uF
 * 4. Thạch anh: HSE 8MHz (CL=12pF) -> C1 = C2 = 18pF hoặc 20pF
 * 5. Boot/SWD: BOOT0 --[10kΩ]--> GND; NRST --[100nF]--> GND; SWDIO/SWCLK ra header 5-pin
 */`,
      pitfalls: [
        'Nối chung CC1 và CC2 vào 1 điện trở 5.1kΩ duy nhất → cáp USB-C có chip e-Marker sẽ không cấp nguồn 5V!',
        'Quên cấp nguồn cho chân `VDDA` hoặc `VBAT` → chip không khởi động được hoặc không thể kết nối ST-Link.'
      ],
      vibeRule: 'Đọc trực tiếp tài liệu ST AN4488 / AN2586; bạn có thể dùng AI để soát lại Netlist/Checklist sơ đồ nguyên lý, nhưng mọi chân nguồn/boot/thạch anh phải do chính bạn kiểm duyệt.'
    },
    'e3-l3': {
      mechanism: 'Layout PCB không chỉ là "nối các dây cho thông nhau" mà là quản lý đường đi của dòng điện (cả dòng đi lẫn dòng hồi tiếp về GND). Trên PCB 2 lớp, cố gắng đi tối đa tín hiệu ở lớp Top và giữ lớp Bottom thành mặt phẳng GND liền mạch nhất có thể (chỉ nhảy xuống Bottom đoạn thật ngắn), sau đó khâu các vùng GND lại bằng Via Stitching. Đặt linh kiện theo luồng chức năng: Nguồn 1 góc → MCU giữa → Giao tiếp ra mép board.',
      handCode: `/* Bộ thông số Design Rules (DRC) an toàn cho JLCPCB 2 lớp:
 * - Min Track Width: 0.2mm (8 mil) cho tín hiệu | 0.5–0.8mm cho nguồn 3.3V/5V
 * - Min Clearance:   0.2mm (8 mil)
 * - Min Via:         0.3mm hole / 0.6mm diameter (JLCPCB miễn phí không phụ thu!)
 * - Silkscreen:      Height ≥ 0.8mm, Width ≥ 0.15mm, không đè lên pad hàn!
 */`,
      pitfalls: [
        'Để dây tín hiệu chạy cắt ngang dài qua lớp Bottom làm đứt đôi mặt phẳng GND ngay dưới thạch anh hoặc đường USB → gây nhiễu treo chip.',
        'Xuất file Gerber quên xuất file lỗ khoan (Drill / `.drl`) hoặc đặt sai gốc tọa độ nên nhà máy báo lỗi sản xuất.'
      ],
      vibeRule: 'Layout là kỹ năng tư duy không gian bắt buộc tự làm tay; sau khi xuất Gerber, luôn mở trình xem Gerber Viewer kiểm tra từng lớp đồng, lớp phủ xanh và lỗ khoan trước khi bấm đặt mạch.'
    },
    'e3-l4': {
      mechanism: 'Hàn chân IC dán mật độ cao (LQFP pitch 0.5mm) thực ra rất dễ nhờ sức căng bề mặt của thiếc khi có đủ nhựa thông dạng gel (Flux): bạn cố định 2 chân góc chéo, bôi flux đều, rồi kéo nhẹ đầu mũi hàn có chút thiếc dọc hàng chân (Drag Soldering) — thiếc tự tách gọn vào từng chân mà không dính cầu. Nếu dính cầu, đặt dây hút thiếc (Solder Wick) tẩm flux áp nhẹ là sạch bong! Quy trình Bring-up 4 bước giúp bạn phát hiện mọi lỗi hàn trước khi dòng điện phá hủy linh kiện.',
      handCode: `/* Quy trình Bring-up Board Mới 4 Bước (Không bao giờ bỏ qua Bước 1!):
 * Bước 1: Chưa cấp nguồn! Đo thông mạch (Ω) giữa 5V–GND và 3.3V–GND (phải > vài kΩ, không hú còi).
 * Bước 2: Cấp nguồn qua bộ nguồn giới hạn dòng ~100mA (hoặc cổng USB có cầu chì), sờ kiểm tra IC có nóng không.
 * Bước 3: Đo áp tại tụ đầu ra LDO phải đạt 3.25V–3.35V; đo chân NRST phải ~3.3V, chân BOOT0 phải ~0V.
 * Bước 4: Cắm ST-Link mở STM32CubeProgrammer -> bấm Connect -> thấy đúng Device ID là THÀNH CÔNG!
 */`,
      pitfalls: [
        'Vừa hàn xong cắm thẳng củ sạc 5V/3A vào ngay mà không đo thông mạch trước → 1 hạt thiếc dính chân làm bốc khói đường đồng hoặc cháy LDO ngay lập tức.',
        'Hàn thiếu flux làm thiếc vón cục, tạo mối hàn lạnh (chập chờn lúc chạy lúc không).'
      ],
      vibeRule: 'Bring-up là kỹ năng đôi tay và đồng hồ đo; sau này bạn có thể Vibe nhanh 1 firmware Self-Test (quét I2C, test LED, test HSE) để nạp ngay ở Bước 4 kiểm tra toàn bộ bo mạch mới!'
    },
    'e3-l5': {
      mechanism: 'Khi mạch có nguồn xung Buck, USB tốc độ cao, CAN/RS485 công nghiệp hoặc nhiều chân MCU, PCB 4 lớp (giá JLCPCB hiện rất rẻ!) nâng chất lượng chống nhiễu lên một đẳng cấp khác. Lớp Inner 1 là Solid GND Plane đặc liền mạch cách lớp Top chỉ ~0.1–0.2mm: mọi đường tín hiệu trên Top có đường hồi tiếp ngay bên dưới sát rạt, trở kháng đặc tính ổn định giúp đi cặp vi sai Differential Pair (USB 90Ω, CAN/RS485 120Ω) chuẩn xác. Với nguồn xung Buck, vòng lặp dòng chuyển mạch cao tần (Hot Loop: tụ đầu vào → IC Buck → cuộn cảm/diode) phải được bố trí nhỏ gọn nhất có thể.',
      handCode: `/* Stackup 4 lớp chuẩn vàng (JLC04161H-7628):
 *   L1 (Top):     Linh kiện + Tín hiệu tốc độ cao (USB Diff Pair, SPI, Clock)
 *   L2 (Inner 1): SOLID GND PLANE (tuyệt đối hạn chế cắt đứt!)
 *   L3 (Inner 2): Power Plane (3.3V, 5V, 24V) + vùng GND bổ sung
 *   L4 (Bottom):  Tín hiệu phụ tốc độ thấp + GND Pour
 */`,
      pitfalls: [
        'Đi cặp dây USB D+/D- tách rời nhau hoặc không khớp trở kháng 90Ω → máy tính báo "USB Device Not Recognized" chập chờn.',
        'Để cuộn cảm và tụ đầu vào của nguồn Buck xa nhau tạo thành ăng-ten phát nhiễu làm sai lệch toàn bộ kênh ADC.'
      ],
      vibeRule: 'Nắm vững nguyên lý đường hồi tiếp (Return Path) và Stackup 4 lớp trước; có thể dùng công cụ tính trở kháng (Saturn PCB Toolkit / JLCPCB Impedance Calculator) để điền chính xác vào Altium Rules.'
    },
    'e4-l1': {
      mechanism: 'Code nhúng viết dồn tất cả vào `main.c` sẽ nhanh chóng biến thành "mì Ý" không thể sửa hay tái sử dụng. Kiến trúc 4 tầng quy định chiều phụ thuộc một chiều từ trên xuống: tầng Application (logic sản phẩm, FSM) KHÔNG ĐƯỢC `#include "stm32f4xx_hal.h"` trực tiếp, mà chỉ gọi qua giao diện trung gian của tầng Device Driver/BSP. Khi dùng Máy trạng thái hữu hạn (FSM), mỗi trạng thái là một giá trị `enum` rõ ràng và mọi chuyển đổi chỉ xảy ra khi có sự kiện (Event) — loại bỏ hoàn toàn kiểu `while()` chờ chặn đứng hệ thống.',
      handCode: `/* Khung Máy Trạng Thái Hữu Hạn (FSM) Non-blocking chuẩn: */
typedef enum { ST_IDLE, ST_MEASURE, ST_SEND_DATA, ST_ERROR } sys_state_t;

void app_fsm_step(sys_state_t *st, uint32_t now_ms) {
    static uint32_t t_last = 0;
    switch (*st) {
        case ST_IDLE:
            if (now_ms - t_last >= 1000U) { t_last = now_ms; *st = ST_MEASURE; }
            break;
        case ST_MEASURE:  /* đọc cảm biến -> */ *st = ST_SEND_DATA; break;
        case ST_SEND_DATA:/* gửi UART/MQTT -> */ *st = ST_IDLE;     break;
        case ST_ERROR:    /* phục hồi lỗi  -> */ *st = ST_IDLE;     break;
    }
}`,
      pitfalls: [
        'Dùng phép so sánh `if (now_ms >= target_ms)` thay vì `(uint32_t)(now_ms - t_last) >= interval` → sau 49.7 ngày bộ đếm 32-bit tràn về 0 làm hệ thống đứng hình!',
        'Trộn code cấu hình thanh ghi STM32 thẳng vào thuật toán điều khiển PID/FSM khiến không thể chạy Unit Test trên PC.'
      ],
      vibeRule: 'Vẽ sơ đồ trạng thái (FSM) và định nghĩa file `.h` giao diện các tầng bằng tay trước → lúc này bạn giao cho AI Vibe triển khai từng module `.c` cực kỳ sạch và đúng kiến trúc!'
    },
    'e4-l2': {
      mechanism: 'Hệ điều hành thời gian thực FreeRTOS chia thời gian CPU bằng ngắt SysTick (thường 1ms = 1 tick). Mỗi Task có ngăn xếp Stack riêng (chứa toàn bộ thanh ghi CPU khi bị tạm dừng). Khi Task có ưu tiên cao hơn chuyển sang trạng thái Ready (ví dụ hết giờ `vTaskDelayUntil` hoặc có dữ liệu vào Queue), Scheduler kích hoạt ngắt `PendSV` để thực hiện Context Switch: lưu ngữ cảnh Task cũ, nạp ngữ cảnh Task mới. Nhờ đó nhiều tác vụ chạy song song mạch lạc mà không làm rối code của nhau.',
      handCode: `void vSensorTask(void *arg) {
    TickType_t xLastWake = xTaskGetTickCount();
    const TickType_t xPeriod = pdMS_TO_TICKS(100); // Đúng chu kỳ 100ms chính xác!
    for (;;) {
        read_sensors_and_push_queue();
        // Giám sát Stack dư trong lúc phát triển:
        volatile UBaseType_t wm = uxTaskGetStackHighWaterMark(NULL);
        (void)wm;
        vTaskDelayUntil(&xLastWake, xPeriod);
    }
}`,
      pitfalls: [
        'Viết Task có ưu tiên cao nhưng không bao giờ gọi hàm nhường CPU (`vTaskDelay`, `xQueueReceive`...) → gây đói CPU (Starvation), tất cả Task ưu tiên thấp hơn và Idle Task không bao giờ được chạy!',
        'Cấp Stack quá nhỏ (vd 128 words) cho Task có gọi `snprintf()` → tràn Stack ghi đè sang vùng nhớ Task khác gây crash bí ẩn.'
      ],
      vibeRule: 'Luôn bật `configCHECK_FOR_STACK_OVERFLOW = 2` và kiểm tra mức ưu tiên từng Task do AI đề xuất để không bị Starvation.'
    },
    'e4-l3': {
      mechanism: 'Khi 2 Task cùng chia sẻ dữ liệu hoặc dùng chung bus I2C/SPI mà không đồng bộ, một Task có thể bị ngắt giữa chừng lúc đang gửi dở khung I2C để Task kia chen vào làm hỏng toàn bộ dữ liệu (Race Condition). **Queue** giải quyết truyền dữ liệu an toàn theo kiểu FIFO (sao chép theo giá trị). **Mutex** bảo vệ tài nguyên dùng chung và tự động nâng ưu tiên của Task đang giữ khóa lên ngang Task cao đang chờ (**Priority Inheritance**), ngăn lỗi đảo ngược ưu tiên. Còn **Binary Semaphore / Task Notification** dùng để báo hiệu sự kiện từ ngắt ISR đánh thức Task.',
      handCode: `/* Bảo vệ Bus I2C bằng Mutex & đánh thức Task từ ISR bằng Semaphore: */
void i2c_safe_read(uint8_t dev, uint8_t reg, uint8_t *out, size_t len) {
    if (xSemaphoreTake(xI2cMutex, pdMS_TO_TICKS(50)) == pdTRUE) {
        hw_i2c_read(dev, reg, out, len);
        xSemaphoreGive(xI2cMutex); // Luôn trả khóa ngay khi xong!
    }
}
void USART1_IRQHandler(void) {
    BaseType_t woken = pdFALSE;
    /* ... nhận byte ... */
    xSemaphoreGiveFromISR(xUartRxSem, &woken);
    portYIELD_FROM_ISR(woken);
}`,
      pitfalls: [
        'Gọi `xSemaphoreTake(xMutex, ...)` bên trong hàm ngắt ISR → lỗi nghiêm trọng (Mutex không bao giờ được dùng trong ISR!).',
        'Task A khóa Mutex1 rồi chờ Mutex2, trong khi Task B khóa Mutex2 rồi chờ Mutex1 → **Deadlock** khóa chết vĩnh viễn.'
      ],
      vibeRule: 'Bạn phải tự thiết kế sơ đồ luồng Task–Queue–Mutex–ISR trên giấy trước; sau đó Vibe code các Task cực nhanh và tự soát kỹ mọi lời gọi trong ISR đều có đuôi `FromISR`.'
    },
    'e4-l4': {
      mechanism: 'Nút "Build" trong IDE thực ra chỉ chạy 4 lệnh dòng lệnh của ARM-GCC: (1) Preprocessor bung `#include/#define`, (2) Compiler dịch `.c` thành assembly `.s`, (3) Assembler dịch thành file đối tượng `.o`, (4) Linker ghép tất cả `.o` + thư viện với file `.ld` thành `.elf` (chứa ký hiệu debug) rồi cắt ra `.bin/.hex` để nạp Flash. Biết viết `CMakeLists.txt` và đọc file `.map` giúp bạn tự chủ hoàn toàn, làm việc mượt trên CI/CD và Linux.',
      handCode: `# Biên dịch & xem dung lượng Flash/RAM thật sau khi build:
arm-none-eabi-gcc -mcpu=cortex-m4 -mthumb -O2 -Wall -Wextra -c main.c -o main.o
arm-none-eabi-size build/firmware.elf
#   text    data     bss     dec
#  14280     248    3120   17648  -> Flash = text+data (14.5KB), RAM = data+bss (3.3KB)`,
      pitfalls: [
        'Không tạo `.gitignore` nên commit cả thư mục `build/`, `.o`, `.elf` nặng hàng chục MB lên GitHub.',
        'Dùng cờ `-O0` cho bản phát hành làm code chậm và phình Flash gấp đôi, hoặc bật `-O2` mà thiếu `volatile`.'
      ],
      vibeRule: 'Khi đã hiểu 4 bước biên dịch và đọc được `arm-none-eabi-size` + `.map`, bạn hoàn toàn có thể Vibe sinh `CMakeLists.txt` hoặc GitHub Actions CI cho dự án nhúng.'
    },
    'e5-l1': {
      mechanism: 'ESP-IDF sử dụng kiến trúc sự kiện (Event Loop) chạy trên FreeRTOS lõi kép của ESP32 (Core 0 thường chạy ngăn xếp Wi-Fi/BLE, Core 1 cho ứng dụng). Khi làm thiết bị IoT thực tế, mất mạng Wi-Fi hay rớt Broker MQTT là chuyện xảy ra hàng ngày — firmware chuyên nghiệp phải lắng nghe sự kiện `WIFI_EVENT_STA_DISCONNECTED` / `MQTT_EVENT_DISCONNECTED` để tự kết nối lại theo chu kỳ (Exponential Backoff) mà không làm treo phần điều khiển cục bộ.',
      handCode: `/* Trích mẫu xử lý sự kiện Wi-Fi ESP-IDF (tự nối lại khi mất mạng): */
static void wifi_event_handler(void *arg, esp_event_base_t base, int32_t id, void *data) {
    if (base == WIFI_EVENT && id == WIFI_EVENT_STA_START) {
        esp_wifi_connect();
    } else if (base == WIFI_EVENT && id == WIFI_EVENT_STA_DISCONNECTED) {
        esp_wifi_connect(); // Hoặc bật timer reconnect để tránh spam
    }
}`,
      pitfalls: [
        'Ghi trực tiếp SSID/Mật khẩu Wi-Fi hay API Key cứng trong code rồi đẩy công khai lên GitHub → lộ bí mật! Phải lưu trong NVS hoặc file cấu hình bị ignore.',
        'Chạy vòng lặp nặng trên Core 0 không nhường CPU khiến Task Watchdog (TWDT) của ESP-IDF tự động reset chip.'
      ],
      vibeRule: 'Hiểu cơ chế Event Loop & phân vùng Flash (`partitions.csv`) của ESP-IDF trước; khi Vibe sinh code MQTT/HTTP JSON, luôn kiểm tra xử lý mất mạng và giải phóng bộ nhớ sau mỗi request.'
    },
    'e5-l2': {
      mechanism: 'Một sản phẩm bán ra thị trường cần cập nhật sửa lỗi mà không phải tháo vỏ cắm ST-Link. Ta chia Flash làm 2 vùng: Bootloader (ví dụ 16KB đầu tại `0x0800_0000`) và Application (từ `0x0800_4000`). Khi khởi động, Bootloader chạy trước, kiểm tra cờ cập nhật hoặc nhận ảnh `.bin` mới, tính mã toàn vẹn **CRC32** khớp hoàn toàn rồi mới tắt toàn bộ ngắt, nạp thanh ghi `SCB->VTOR = 0x08004000` (để các ngắt của App tra đúng bảng Vector mới!), nạp Stack Pointer MSP của App và nhảy sang `Reset_Handler` của App.',
      handCode: `/* Hàm nhảy từ Bootloader sang Application tại APP_ADDR (STM32 Cortex-M): */
typedef void (*pFunc)(void);
void jump_to_app(uint32_t app_addr) {
    uint32_t app_msp   = *(volatile uint32_t *)(app_addr);
    uint32_t app_reset = *(volatile uint32_t *)(app_addr + 4U);
    __disable_irq();
    SysTick->CTRL = 0;                 // Tắt SysTick của Bootloader
    SCB->VTOR = app_addr;              // BẮT BUỘC dịch bảng Vector sang vùng App!
    __set_MSP(app_msp);                // Chuyển đỉnh Stack sang Stack của App
    ((pFunc)app_reset)();              // Nhảy vào Reset_Handler của App
}`,
      pitfalls: [
        'Quên cập nhật địa chỉ `FLASH ORIGIN` trong Linker Script của dự án App và quên `SCB->VTOR` → nhảy sang App là HardFault ngay ở ngắt đầu tiên!',
        'Không tắt ngoại vi/ngắt (SysTick, UART, DMA) trước khi nhảy sang App → ngắt cũ bắn vào khi App chưa khởi tạo xong gây treo chip.'
      ],
      vibeRule: 'Phải tự hiểu sơ đồ địa chỉ Flash và 6 dòng lệnh `jump_to_app()` ở trên; sau đó bạn có thể Vibe sinh script Python đóng gói file `.bin` kèm Header + CRC32 gửi qua UART.'
    },
    'e5-l3': {
      mechanism: 'Thiết bị dùng pin chỉ sống lâu khi CPU ngủ 99% thời gian: ở chế độ Stop/Standby, xung nhịp chính tắt hoàn toàn, dòng tiêu thụ tụt từ 20mA xuống còn 2–20µA, chỉ giữ lại bộ RTC hoặc chân EXTI để đánh thức. Khi xảy ra lỗi sập cứng (HardFault — thường do chia cho 0, truy cập con trỏ NULL, tràn Stack), phần cứng Cortex-M đã kịp lưu thanh ghi `PC` (địa chỉ đúng dòng lệnh gây lỗi!) và `LR` lên Stack Frame — bạn chỉ cần đọc ngược Stack trong `HardFault_Handler` là bắt sống được thủ phạm!',
      handCode: `/* Bật Independent Watchdog (IWDG) STM32 & làm mới định kỳ trong vòng lặp khỏe mạnh: */
// 1. Khi khởi động: cấu hình IWDG timeout ~2 giây (nguồn LSI 40kHz).
// 2. Chỉ gọi iwdg_refresh() tại 1 điểm giám sát duy nhất sau khi mọi Task xác nhận còn sống!
//    TUYỆT ĐỐI không đặt iwdg_refresh() bên trong ngắt Timer (vì main() treo mà Timer vẫn chạy!).`,
      pitfalls: [
        'Đặt lệnh "cho chó ăn" Watchdog bên trong ngắt Timer → chương trình chính treo cứng nhưng Timer vẫn đều đặn reset Watchdog, làm Watchdog trở nên vô dụng!',
        'Quên chuyển các chân GPIO không dùng sang chế độ Analog Input trước khi vào chế độ Stop → chân thả nổi rò dòng vài trăm µA làm nhanh hết pin.'
      ],
      vibeRule: 'Dùng AI viết nhanh bộ Unit Test (Unity) trên PC để test thuật toán/parser trước khi nạp xuống mạch, và luôn tự đo dòng tiêu thụ thực tế bằng đồng hồ vạn năng ở thang µA/mA.'
    },
    'b2-l1': {
      mechanism: 'Trên Embedded Linux, chương trình của bạn chạy trong không gian người dùng (User Space) được bảo vệ bộ nhớ ảo (MMU) — bạn không thể ghi thẳng địa chỉ thanh ghi vật lý như STM32 vì sẽ bị Segmentation Fault ngay. Thay vào đó, triết lý Linux là "Mọi thứ đều là File": bạn dùng System Call `open("/dev/i2c-1", O_RDWR)`, `ioctl()`, `read()`, `write()` để nhờ Linux Kernel thao tác phần cứng hộ. Đa nhiệm được thực hiện bằng POSIX Threads (`pthread`) và giao tiếp giữa các tiến trình độc lập bằng IPC (Socket, Shared Memory, Pipe).',
      handCode: `/* Đọc 2 byte từ thiết bị I2C trong Linux User Space bằng C: */
#include <fcntl.h>
#include <unistd.h>
#include <sys/ioctl.h>
#include <linux/i2c-dev.h>

int read_i2c_reg(const char *bus, int addr, uint8_t reg, uint8_t *buf, int len) {
    int fd = open(bus, O_RDWR);
    if (fd < 0) return -1;
    if (ioctl(fd, I2C_SLAVE, addr) < 0) { close(fd); return -1; }
    write(fd, &reg, 1);
    int n = read(fd, buf, len);
    close(fd);
    return n;
}`,
      pitfalls: [
        'Quên kiểm tra giá trị trả về âm (`< 0`) của System Call (`open/read/ioctl`) và không in `perror()` khiến không biết lỗi quyền truy cập (`Permission denied`) hay sai thiết bị.',
        'Chia sẻ biến giữa nhiều `pthread` mà không khóa `pthread_mutex_lock()` gây Race Condition cực khó tái hiện.'
      ],
      vibeRule: 'Tự viết tay vài chương trình Socket/I2C/pthread bằng C/C++ để nắm vững vòng đời file descriptor (`fd`) và mutex; sau đó có thể Vibe mở rộng giao thức/đa luồng và kiểm tra rò bộ nhớ bằng `valgrind`.'
    },
    'b2-l2': {
      mechanism: 'Khởi động một bo mạch Embedded Linux là cuộc chạy tiếp sức 4 chặng: (1) ROM Bootloader trong SoC nạp **U-Boot** từ thẻ SD/eMMC, (2) U-Boot khởi tạo RAM DDR rồi nạp ảnh **Linux Kernel** + tệp **Device Tree (.dtb)** vào RAM và chuyển quyền, (3) Linux Kernel khởi tạo phần cứng theo Device Tree rồi gắn (mount) **Root Filesystem**, (4) Kernel chạy tiến trình đầu tiên `/sbin/init` (hoặc `systemd`) để mở shell và khởi chạy dịch vụ ứng dụng. Mọi thành phần đều được biên dịch trên máy PC x86 mạnh bằng **Cross-Compiler** (`aarch64-linux-gnu-gcc`).',
      handCode: `# Kiểm tra kiến trúc file nhị phân sau khi Cross-Compile trên PC Ubuntu:
aarch64-linux-gnu-gcc -O2 -Wall app.c -o app_arm64
file app_arm64
# Kết quả đúng phải báo: ELF 64-bit LSB executable, ARM aarch64 ...`,
      pitfalls: [
        'Quên truyền `ARCH=arm64 CROSS_COMPILE=...` khi biên dịch Kernel nên build nhầm ra bản x86 không thể chạy trên Raspberry Pi/BeagleBone.',
        'Phiên bản thư viện `glibc` giữa Cross-Toolchain và RootFS trên board không khớp → chạy file báo lỗi "No such file or directory" dù file nằm ngay đó!'
      ],
      vibeRule: 'Hiểu rõ vai trò 4 thành phần (Toolchain, U-Boot, Kernel, RootFS) và tự tay boot qua được 1 lần trên QEMU/Raspberry Pi; sau đó có thể Vibe viết script build tự động.'
    },
    'b2-l3': {
      mechanism: 'Trước đây, mỗi bo mạch ARM mới đều phải sửa trực tiếp mã C trong nhân Linux (rất loạn!). Device Tree (`.dts` dạng văn bản biên dịch thành `.dtb` nhị phân) giải quyết triệt để: nó mô tả dạng cây toàn bộ phần cứng trên bo mạch (địa chỉ thanh ghi, chân GPIO, ngắt IRQ, cảm biến gắn trên bus `i2c1` có thuộc tính `compatible = "vendor,my-sensor"`). Lúc khởi động, Kernel đọc `.dtb` và tự động ghép cặp (match) đúng driver có chuỗi `compatible` trùng khớp!',
      handCode: `/* Trích mẫu 1 node cảm biến I2C trong Device Tree Overlay (.dts): */
&i2c1 {
    status = "okay";
    clock-frequency = <400000>;
    my_temp_sensor: bmp280@76 {
        compatible = "bosch,bmp280";
        reg = <0x76>;
    };
};`,
      pitfalls: [
        'Chuỗi `compatible` trong Device Tree và trong `of_device_id` của Driver sai chỉ 1 ký tự → hàm `probe()` của Driver không bao giờ được Kernel gọi!',
        'Xung đột chân (Pinmux conflict): 2 node cùng bật chung một chân GPIO khiến một trong hai ngoại vi thất bại thầm lặng (kiểm tra bằng `dmesg`).'
      ],
      vibeRule: 'Luôn kiểm tra lại node thật trong `/proc/device-tree` và log `dmesg` sau khi áp dụng bất kỳ tệp `.dts` nào (kể cả tự viết hay Vibe).'
    },
    'b2-l4': {
      mechanism: 'Mã chạy trong Kernel Space có đặc quyền cao nhất: một lỗi con trỏ NULL không chỉ làm tắt 1 app mà làm sập cả hệ điều hành (Kernel Panic)! Một Character Device Driver cơ bản đăng ký cặp số Major/Minor, tạo nút `/dev/my_dev`, và cung cấp bảng hàm `struct file_operations` (`.open`, `.read`, `.write`, `.release`). Mọi dữ liệu qua lại giữa không gian nhân và ứng dụng User Space BẮT BUỘC đi qua `copy_to_user()` và `copy_from_user()` để kiểm tra vùng nhớ an toàn.',
      handCode: `/* Khung chuẩn 1 Loadable Kernel Module (LKM) tối thiểu: */
#include <linux/module.h>
#include <linux/init.h>

static int __init my_drv_init(void) {
    pr_info("my_drv: loaded into Linux Kernel!\\n");
    return 0;
}
static void __exit my_drv_exit(void) {
    pr_info("my_drv: unloaded cleanly.\\n");
}
module_init(my_drv_init);
module_exit(my_drv_exit);
MODULE_LICENSE("GPL");`,
      pitfalls: [
        'Quên giải phóng tài nguyên (GPIO, IRQ, `cdev_del`, `device_destroy`) trong `module_exit` → gỡ module bằng `rmmod` rồi nạp lại sẽ làm crash nhân Linux.',
        'Dùng hàm ngủ (`msleep`, `mutex_lock`) bên trong ngữ cảnh ngắt cứng (Interrupt Context) → Kernel Panic ngay lập tức!'
      ],
      vibeRule: 'Phải tự viết, biên dịch và nạp/gỡ tay được ít nhất 1 Character Driver đơn giản trên Raspberry Pi/QEMU; sau đó mới dùng AI hỗ trợ mở rộng thêm `ioctl` hoặc Platform Driver và kiểm tra kỹ phần cleanup.'
    },
    'b2-l5': {
      mechanism: 'Khi sản xuất 10.000 thiết bị nhúng chạy Linux, bạn không thể cài thủ công Ubuntu lên từng thẻ SD. **Buildroot** (dùng Makefile/Kconfig, nhẹ và nhanh học) và **Yocto Project** (dùng BitBake + Recipes `.bb` + Meta-layers, tiêu chuẩn doanh nghiệp lớn) tự động tải đúng mã nguồn phiên bản khóa cứng, biên dịch chéo từ đầu đến cuối và xuất ra 1 file ảnh `.wic`/`.img` tối giản, sạch sẽ, tái lập 100% ở mọi máy build.',
      handCode: `# Cấu trúc tối giản 1 Yocto Recipe (my-gateway_1.0.bb):
SUMMARY = "Embedded C++ Gateway Service"
LICENSE = "MIT"
SRC_URI = "file://main.cpp"
do_compile() {
    \${CXX} \${CXXFLAGS} \${LDFLAGS} \${WORKDIR}/main.cpp -o my-gateway
}
do_install() {
    install -d \${D}\${bindir}
    install -m 0755 my-gateway \${D}\${bindir}/
}`,
      pitfalls: [
        'Build Yocto trên máy thiếu RAM (<8GB) hoặc ổ cứng còn ít (<80GB trống) → lỗi OOM giữa chừng sau hàng giờ biên dịch.',
        'Sửa trực tiếp vào layer gốc `poky`/`meta-openembedded` thay vì tạo Meta-layer riêng của mình (`meta-custom`) bằng `.bbappend`.'
      ],
      vibeRule: 'Thực hành Buildroot trước để hiểu bản chất ảnh RootFS; khi sang Yocto, bạn có thể Vibe tạo khung `.bb` và `.bbappend` rồi tự kiểm tra bằng `bitbake -e` và `devtool`.'
    },
    'b2-l6': {
      mechanism: 'Trong triển khai thực tế, thiết bị Linux Edge/Gateway cần tự khởi động dịch vụ ứng dụng ngay khi bật nguồn (`systemd` với `Restart=always`), cập nhật toàn bộ hệ điều hành từ xa an toàn bằng **phân vùng A/B** (Mender/RAUC: ghi bản mới vào phân vùng B, khởi động thử vào B — nếu lỗi tự lùi về A không bao giờ biến thiết bị thành "cục gạch"!), và mã hóa kết nối bằng TLS/SSL.',
      handCode: `# Tệp dịch vụ /etc/systemd/system/my-gateway.service:
[Unit]
Description=Embedded IoT Gateway Daemon
After=network-online.target

[Service]
ExecStart=/usr/bin/my-gateway
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target`,
      pitfalls: [
        'Cập nhật đè trực tiếp file lên phân vùng đang chạy → mất điện đúng lúc đang ghi làm hỏng hệ thống ngoài hiện trường không thể khôi phục từ xa.',
        'Chạy dịch vụ ứng dụng dưới quyền `root` không cần thiết kèm mật khẩu SSH mặc định.'
      ],
      vibeRule: 'Hiểu rõ cơ chế phân vùng A/B và quyền tiến trình trước khi nhờ AI tạo file cấu hình `systemd`, Docker ARM hay chứng chỉ TLS.'
    },
    'b2-l7': {
      mechanism: 'Ngành Automotive đòi hỏi độ an toàn sinh mạng (ISO 26262). Bus **CAN / CAN-FD** truyền vi sai chống nhiễu cực mạnh và có cơ chế phân xử ưu tiên phần cứng không phá hủy (Arbitration: ID nhỏ hơn thắng quyền truyền trước mà không mất bit!). Mã nguồn C phải tuân thủ bộ quy tắc **MISRA-C** (cấm đệ quy, cấm `malloc`, ép kiểu tường minh, mọi `switch` có `default`) và phân tách chuẩn **AUTOSAR Classic**: SWC (logic xe) ↔ RTE (trung gian) ↔ BSW/MCAL (driver chip).',
      handCode: `/* So sánh code C thường vs phong cách tuân thủ MISRA-C:
 * - Luôn có kiểu rõ kích thước (uint32_t), hậu tố U cho hằng số không dấu (0U, 100U).
 * - Luôn ngoặc nhọn { } cho mọi if/else/for dù chỉ có 1 dòng.
 * - Mọi switch-case bắt buộc có nhánh default xử lý an toàn.
 * - Kiểm tra tĩnh tự động: cppcheck --enable=all --addon=misra src/
 */`,
      pitfalls: [
        'Quên gắn điện trở kết thúc 120Ω ở hai đầu mạng CAN Bus → sóng phản xạ làm rớt khung truyền liên tục ở tốc độ 500kbps/1Mbps.',
        'Viết mã thiếu kiểm tra biên (Out-of-bounds) hoặc ép kiểu ngầm làm sai dấu giá trị tốc độ/góc lái.'
      ],
      vibeRule: 'Bật Cppcheck / Clang-Tidy kiểm tra tĩnh tự động mọi dòng code (kể cả code tự viết lẫn code Vibe) để đảm bảo chuẩn an toàn công nghiệp.'
    }
  }
};
