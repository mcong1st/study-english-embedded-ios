window.LexiApp = window.LexiApp || {};

/* 18 Bài tập Lập trình Nhúng theo lộ trình 3 tầng:
 * Tầng 1: Code tay chuẩn nguyên lý -> Tầng 2: Thực hành phần cứng/đo kiểm -> Tầng 3: Vibe Coding chủ động & Review
 */
window.LexiApp.EMBEDDED_CODING_LABS = [
  /* ==================== E1: C NHÚNG CỐT LÕI ==================== */
  {
    id: 'lab-01',
    stage: 'E1',
    difficulty: 'Cơ bản',
    title: 'Bài 1: Thao tác Bitwise & Thanh ghi MODER 32-bit giả lập',
    objective: 'Làm chủ mặt nạ bit (Bitmask), xóa trường bit cũ trước khi ghi và không làm ảnh hưởng các chân khác.',
    problem: 'Viết chương trình C thuần (chạy trên GCC/VS Code) giả lập thanh ghi 32-bit `MODER` của vi điều khiển STM32F4 (mỗi chân `pin` từ 0..15 chiếm 2 bit liên tiếp: `00`=Input, `01`=Output, `10`=AltFunc, `11`=Analog). Viết 2 hàm `gpio_set_mode(volatile uint32_t *moder, uint8_t pin, uint8_t mode)` và `gpio_get_mode(uint32_t moder, uint8_t pin)`, sau đó kiểm thử thay đổi chân 5 từ Analog (`3`) sang Output (`1`) mà không làm sai cấu hình chân 13 đang là AltFunc (`2`).',
    starterCode: `#include <stdio.h>
#include <stdint.h>

void gpio_set_mode(volatile uint32_t *moder, uint8_t pin, uint8_t mode) {
    // TODO 1: Kiểm tra pin <= 15
    // TODO 2: Tạo bitmask xóa sạch 2 bit cũ tại vị trí (pin * 2)
    // TODO 3: OR giá trị (mode & 0x3U) đã dịch trái vào đúng vị trí
}

uint8_t gpio_get_mode(uint32_t moder, uint8_t pin) {
    // TODO: Dịch phải (pin * 2) và lọc lấy 2 bit thấp
    return 0;
}

int main(void) {
    volatile uint32_t fake_moder = 0;
    gpio_set_mode(&fake_moder, 5, 3);   // Pin 5 = Analog (11)
    gpio_set_mode(&fake_moder, 13, 2);  // Pin 13 = AltFunc (10)
    gpio_set_mode(&fake_moder, 5, 1);   // Đổi Pin 5 -> Output (01)
    printf("MODER = 0x%08X | Pin5=%u | Pin13=%u\\n",
           (unsigned)fake_moder, gpio_get_mode(fake_moder, 5), gpio_get_mode(fake_moder, 13));
    return 0;
}`,
    hints: [
      'Mỗi chân chiếm 2 bit nên vị trí bắt đầu là `uint32_t shift = (uint32_t)pin * 2U;`.',
      'Mặt nạ 2 bit là `0x3U` (`0b11`). Để xóa 2 bit cũ: `*moder &= ~(0x3U << shift);`.',
      'Sau khi xóa mới ghi giá trị mới: `*moder |= ((uint32_t)(mode & 0x3U) << shift);`.'
    ],
    solutionCode: `#include <stdio.h>
#include <stdint.h>

void gpio_set_mode(volatile uint32_t *moder, uint8_t pin, uint8_t mode) {
    if (!moder || pin > 15U) return;
    uint32_t shift = (uint32_t)pin * 2U;
    uint32_t val = *moder;                // Đọc 1 lần vào biến tạm
    val &= ~(0x3U << shift);              // Xóa sạch 2 bit cũ của chân pin
    val |= ((uint32_t)(mode & 0x3U) << shift); // Ghi 2 bit mới
    *moder = val;                         // Ghi ngược lại thanh ghi
}

uint8_t gpio_get_mode(uint32_t moder, uint8_t pin) {
    if (pin > 15U) return 0U;
    return (uint8_t)((moder >> ((uint32_t)pin * 2U)) & 0x3U);
}

int main(void) {
    volatile uint32_t fake_moder = 0U;
    gpio_set_mode(&fake_moder, 5, 3);     // 0b11 ở bit 10..11
    gpio_set_mode(&fake_moder, 13, 2);    // 0b10 ở bit 26..27
    gpio_set_mode(&fake_moder, 5, 1);     // Đổi bit 10..11 -> 0b01
    // Kết quả đúng: Pin5=1, Pin13=2, MODER=0x08000400
    printf("MODER = 0x%08X | Pin5=%u | Pin13=%u\\n",
           (unsigned)fake_moder, gpio_get_mode(fake_moder, 5), gpio_get_mode(fake_moder, 13));
    return 0;
}`,
    explain: 'Đọc thanh ghi ra biến tạm `val`, sửa đủ 2 bước (Clear rồi Set) rồi ghi lại 1 lần giúp tránh trạng thái trung gian không mong muốn ở chân vật lý (ví dụ tạm thời nhảy về Input giữa 2 lệnh). Luôn dùng hằng `U` (`0x3U`) để an toàn kiểu không dấu.',
    practiceChallenge: 'Mở rộng viết thêm hàm `gpio_set_af(volatile uint32_t *afrl, volatile uint32_t *afrh, uint8_t pin, uint8_t af)` cho trường 4-bit (pin 0..7 nằm ở `AFRL`, pin 8..15 nằm ở `AFRH`).',
    vibePrompt: 'Viết bộ inline helper C99 (dùng stdint.h, không dùng thư viện ngoài) thao tác thanh ghi STM32F4 gồm MODER (2-bit), OTYPER (1-bit), PUPDR (2-bit) và AFR[2] (4-bit), có kiểm tra biên pin <= 15 và kèm 5 ca kiểm thử assert() chạy được ngay với gcc -Wall -Wextra -Werror.',
    vibeChecklist: [
      'Kiểm tra xem AI có dùng hậu tố `U` (`0x3U`, `0xFU`) tránh lỗi dịch bit có dấu không?',
      'Kiểm tra AI có xóa bit cũ (`&= ~mask`) trước khi OR giá trị mới không?',
      'Chạy `gcc -Wall -Wextra -Werror` xác nhận 0 cảnh báo.'
    ]
  },
  {
    id: 'lab-02',
    stage: 'E1',
    difficulty: 'Cơ bản',
    title: 'Bài 2: Bộ đệm vòng Ring Buffer FIFO tĩnh (Không dùng malloc)',
    objective: 'Hiểu sâu cơ chế đầu đọc/đầu ghi (head/tail) và cách truyền dữ liệu UART/ADC an toàn không phân mảnh RAM.',
    problem: 'Xây dựng thư viện Ring Buffer kích thước cố định `64` byte (lũy thừa của 2) dùng mảng tĩnh trên RAM. Hiện thực đủ 4 hàm: `rb_init`, `rb_push`, `rb_pop`, `rb_available` sao cho đẩy 70 byte liên tiếp sẽ chỉ nhận 63 byte (báo đầy không ghi đè mất dữ liệu cũ) và lấy ra đúng thứ tự FIFO.',
    starterCode: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

#define RB_CAP 64U
#define RB_MASK (RB_CAP - 1U)

typedef struct {
    uint8_t data[RB_CAP];
    volatile uint16_t head; // Vị trí ghi kế tiếp (Producer/ISR)
    volatile uint16_t tail; // Vị trí đọc kế tiếp (Consumer/Main)
} ring_buf_t;

void rb_init(ring_buf_t *rb) { /* TODO */ }
bool rb_push(ring_buf_t *rb, uint8_t b) { /* TODO */ return false; }
bool rb_pop(ring_buf_t *rb, uint8_t *out) { /* TODO */ return false; }
uint16_t rb_available(const ring_buf_t *rb) { /* TODO */ return 0; }`,
    hints: [
      'Vị trí kế tiếp khi quay vòng: `uint16_t next = (rb->head + 1U) & RB_MASK;` (nhanh gấp nhiều lần phép chia dư `%`).',
      'Buffer ĐẦY khi `next == rb->tail` (hy sinh 1 ô để phân biệt rõ Đầy với Rỗng `head == tail`).',
      'Số byte đang có trong buffer: `(rb->head - rb->tail) & RB_MASK`.'
    ],
    solutionCode: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

#define RB_CAP  64U
#define RB_MASK (RB_CAP - 1U)

typedef struct {
    uint8_t data[RB_CAP];
    volatile uint16_t head;
    volatile uint16_t tail;
} ring_buf_t;

void rb_init(ring_buf_t *rb) {
    rb->head = 0U;
    rb->tail = 0U;
}

bool rb_push(ring_buf_t *rb, uint8_t b) {
    uint16_t next = (uint16_t)((rb->head + 1U) & RB_MASK);
    if (next == rb->tail) return false; // Đầy: không ghi đè dữ liệu chưa đọc
    rb->data[rb->head] = b;
    rb->head = next;                    // Cập nhật head SAU khi ghi dữ liệu xong
    return true;
}

bool rb_pop(ring_buf_t *rb, uint8_t *out) {
    if (rb->head == rb->tail) return false; // Rỗng
    *out = rb->data[rb->tail];
    rb->tail = (uint16_t)((rb->tail + 1U) & RB_MASK);
    return true;
}

uint16_t rb_available(const ring_buf_t *rb) {
    return (uint16_t)((rb->head - rb->tail) & RB_MASK);
}

int main(void) {
    ring_buf_t rb;
    rb_init(&rb);
    int pushed = 0;
    for (uint8_t i = 0; i < 70; i++) if (rb_push(&rb, i)) pushed++;
    printf("Pushed=%d (max 63), Avail=%u\\n", pushed, rb_available(&rb));
    uint8_t v;
    for (int i = 0; i < 5; i++) if (rb_pop(&rb, &v)) printf("%u ", v);
    printf("\\n");
    return 0;
}`,
    explain: 'Với mô hình 1 Producer (ngắt UART chỉ sửa `head`) và 1 Consumer (vòng lặp `main` chỉ sửa `tail`), Ring Buffer này an toàn không cần tắt ngắt (Lock-free SPSC) miễn là luôn ghi `data[head]` TRƯỚC khi tăng `head`.',
    practiceChallenge: 'Thử đẩy 50 byte, đọc ra 30 byte, rồi đẩy tiếp 40 byte để chứng minh chỉ số `head` quay vòng qua mốc 64 về đầu mảng mà không sai dữ liệu.',
    vibePrompt: 'Tách Ring Buffer SPSC (không dùng malloc) thành 2 file ring_buf.h và ring_buf.c chuẩn C99, hỗ trợ thêm hàm rb_push_block() và rb_pop_block(), kèm bộ test chứng minh tính đúng đắn khi quay vòng qua ranh giới buffer.',
    vibeChecklist: [
      'Đảm bảo `head` và `tail` có từ khóa `volatile`.',
      'Xác nhận kích thước buffer bắt buộc là lũy thừa của 2 nếu dùng phép `& (size - 1)` (hoặc có `_Static_assert`).',
      'Không có lời gọi `malloc`/`free` nào.'
    ]
  },
  {
    id: 'lab-03',
    stage: 'E1',
    difficulty: 'Trung bình',
    title: 'Bài 3: Đóng gói & Giải mã Gói tin Cảm biến (Struct/Union + CRC8)',
    objective: 'Biết cách gửi số `int16_t`/`float` qua đường truyền nối tiếp từng byte, xử lý Endianness và kiểm lỗi CRC8.',
    problem: 'Thiết kế khung truyền nhị phân gửi dữ liệu cảm biến gồm: `[0xAA] [0x55] [LEN] [TEMP_L] [TEMP_H] [HUM_L] [HUM_H] [CRC8]` (nhiệt độ & độ ẩm nhân 100 lưu kiểu `int16_t` Little-Endian, ví dụ `25.34°C → 2534`). Viết hàm `crc8_calc()`, hàm đóng gói `pack_frame()` và hàm giải mã theo từng byte `parse_byte()` phát hiện đúng gói tin hợp lệ và loại bỏ gói bị nhiễu 1 bit.',
    starterCode: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

uint8_t crc8_calc(const uint8_t *data, uint8_t len) {
    uint8_t crc = 0x00;
    // TODO: Polynomial 0x07 (CRC-8/SMBUS)
    return crc;
}

uint8_t pack_frame(uint8_t *out, int16_t temp_x100, uint16_t hum_x100) {
    // TODO: Đóng gói Header 0xAA, 0x55, LEN=4, 4 byte payload Little-Endian, CRC8
    return 8;
}`,
    hints: [
      'Tách `int16_t` thành 2 byte Little-Endian an toàn (không lệ thuộc struct padding): `out[3] = (uint8_t)(temp & 0xFF); out[4] = (uint8_t)((temp >> 8) & 0xFF);`.',
      'Vòng lặp CRC8 chuẩn (poly `0x07`): với mỗi byte `crc ^= data[i]`, lặp 8 bit: nếu bit 7 là 1 thì `crc = (crc << 1) ^ 0x07`, ngược lại `crc <<= 1`.',
      'Giải mã từng byte dùng FSM nhỏ: `WAIT_H1 (0xAA) -> WAIT_H2 (0x55) -> WAIT_LEN -> WAIT_PAYLOAD -> WAIT_CRC`.'
    ],
    solutionCode: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

uint8_t crc8_calc(const uint8_t *data, uint8_t len) {
    uint8_t crc = 0x00U;
    for (uint8_t i = 0; i < len; i++) {
        crc ^= data[i];
        for (uint8_t b = 0; b < 8U; b++) {
            crc = (crc & 0x80U) ? (uint8_t)((crc << 1U) ^ 0x07U) : (uint8_t)(crc << 1U);
        }
    }
    return crc;
}

uint8_t pack_frame(uint8_t *out, int16_t temp_x100, uint16_t hum_x100) {
    out[0] = 0xAAU;
    out[1] = 0x55U;
    out[2] = 4U; // Độ dài payload
    out[3] = (uint8_t)((uint16_t)temp_x100 & 0xFFU);
    out[4] = (uint8_t)(((uint16_t)temp_x100 >> 8U) & 0xFFU);
    out[5] = (uint8_t)(hum_x100 & 0xFFU);
    out[6] = (uint8_t)((hum_x100 >> 8U) & 0xFFU);
    out[7] = crc8_calc(&out[2], 5U); // Tính CRC cho LEN + 4 byte Payload
    return 8U;
}

bool unpack_frame(const uint8_t *buf, int16_t *temp_x100, uint16_t *hum_x100) {
    if (buf[0] != 0xAAU || buf[1] != 0x55U || buf[2] != 4U) return false;
    if (crc8_calc(&buf[2], 5U) != buf[7]) return false;
    *temp_x100 = (int16_t)((uint16_t)buf[3] | ((uint16_t)buf[4] << 8U));
    *hum_x100  = (uint16_t)((uint16_t)buf[5] | ((uint16_t)buf[6] << 8U));
    return true;
}

int main(void) {
    uint8_t frame[8];
    pack_frame(frame, -1245, 6850); // -12.45°C, 68.50%
    int16_t t = 0; uint16_t h = 0;
    printf("Gói chuẩn: %s (T=%.2fC, H=%.2f%%)\\n",
           unpack_frame(frame, &t, &h) ? "OK" : "FAIL", t / 100.0, h / 100.0);
    frame[4] ^= 0x01U; // Giả lập nhiễu lật 1 bit trên đường dây
    printf("Gói nhiễu 1 bit: %s\\n", unpack_frame(frame, &t, &h) ? "OK" : "REJECTED (CRC Catch!)");
    return 0;
}`,
    explain: 'Đóng gói thủ công từng byte (Serialization) thay vì ép kiểu thẳng con trỏ `struct` giúp tránh triệt để hai lỗi chết người: Struct Padding khác nhau giữa các compiler và khác thứ tự Byte (Endianness) giữa MCU với PC/Server.',
    practiceChallenge: 'Viết bộ giải mã stream `feed_byte(uint8_t b)` có thể tự tìm lại đồng bộ ngay cả khi trước khung `0xAA 0x55` có 10 byte rác ngẫu nhiên.',
    vibePrompt: 'Xây dựng module C99 protocol_parser.h/.c giải mã luồng byte [0xAA 0x55 LEN CMD PAYLOAD... CRC16-CCITT] bằng FSM, không dùng bộ nhớ động, giới hạn payload tối đa 64 byte và tự reset trạng thái nếu quá timeout 50ms.',
    vibeChecklist: [
      'Kiểm tra có chặn lỗi tràn mảng khi byte `LEN > MAX_PAYLOAD` không (lỗi bảo mật/crash rất hay bị sót!).',
      'Kiểm tra có xử lý trường hợp xuất hiện `0xAA 0xAA 0x55` liên tiếp không bị lỡ Header không.'
    ]
  },
  {
    id: 'lab-04',
    stage: 'E1',
    difficulty: 'Trung bình',
    title: 'Bài 4: Máy Trạng Thái Nút Nhấn (Nhấn ngắn / Nhấn giữ / Nhấn đúp) bằng Con trỏ hàm',
    objective: 'Loại bỏ hoàn toàn `delay()` chặn CPU, nắm chắc kỹ thuật Con trỏ hàm (Callback) và chống dội bằng thời gian thực.',
    problem: 'Viết module xử lý nút nhấn Non-blocking chạy bằng hàm `btn_poll(btn_t *b, bool raw_pressed, uint32_t now_ms)` gọi mỗi 5ms. Phải phân biệt được 2 sự kiện: **SHORT_PRESS** (nhấn rồi thả trong 30ms–800ms) và **LONG_PRESS** (giữ liên tục ≥ 1000ms), rồi tự gọi đúng hàm callback đăng ký qua con trỏ hàm.',
    starterCode: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

typedef enum { BTN_IDLE, BTN_DEBOUNCE, BTN_PRESSED, BTN_LONG_HOLD } btn_state_t;
typedef void (*btn_cb_t)(void);

typedef struct {
    btn_state_t state;
    uint32_t t_mark;
    btn_cb_t on_short;
    btn_cb_t on_long;
} btn_t;

void btn_poll(btn_t *b, bool pressed, uint32_t now_ms) {
    // TODO: Viết switch(b->state) chống dội 30ms & phân biệt nhấn ngắn / giữ >= 1000ms
}`,
    hints: [
      'Khi ở `BTN_IDLE` thấy `pressed == true`: lưu `b->t_mark = now_ms;` và sang `BTN_DEBOUNCE`.',
      'Ở `BTN_DEBOUNCE`: nếu thả sớm → quay về `BTN_IDLE`; nếu giữ đủ `now_ms - b->t_mark >= 30U` → sang `BTN_PRESSED`.',
      'Ở `BTN_PRESSED`: nếu thả trước 1000ms → gọi `on_short()` và về `BTN_IDLE`; nếu giữ đạt `>= 1000U` → gọi `on_long()` đúng 1 lần rồi sang `BTN_LONG_HOLD` chờ thả nút.'
    ],
    solutionCode: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>

typedef enum { BTN_IDLE, BTN_DEBOUNCE, BTN_PRESSED, BTN_LONG_HOLD } btn_state_t;
typedef void (*btn_cb_t)(void);

typedef struct {
    btn_state_t state;
    uint32_t t_mark;
    btn_cb_t on_short;
    btn_cb_t on_long;
} btn_t;

void btn_poll(btn_t *b, bool pressed, uint32_t now_ms) {
    switch (b->state) {
        case BTN_IDLE:
            if (pressed) { b->t_mark = now_ms; b->state = BTN_DEBOUNCE; }
            break;
        case BTN_DEBOUNCE:
            if (!pressed) { b->state = BTN_IDLE; }
            else if ((uint32_t)(now_ms - b->t_mark) >= 30U) { b->state = BTN_PRESSED; }
            break;
        case BTN_PRESSED:
            if (!pressed) {
                if (b->on_short) b->on_short();
                b->state = BTN_IDLE;
            } else if ((uint32_t)(now_ms - b->t_mark) >= 1000U) {
                if (b->on_long) b->on_long();
                b->state = BTN_LONG_HOLD;
            }
            break;
        case BTN_LONG_HOLD:
            if (!pressed) { b->state = BTN_IDLE; }
            break;
    }
}

static void handle_short(void) { printf("[EVENT] Nhan ngan -> Dao trang thai LED\\n"); }
static void handle_long(void)  { printf("[EVENT] Nhan giu 1s -> Vao che do Cai dat Wi-Fi\\n"); }

int main(void) {
    btn_t b = { BTN_IDLE, 0, handle_short, handle_long };
    // Giả lập nhấn ngắn 200ms rồi giữ dài 1200ms
    btn_poll(&b, true, 100);  btn_poll(&b, true, 140);  btn_poll(&b, false, 300);
    btn_poll(&b, true, 1000); btn_poll(&b, true, 1040); btn_poll(&b, true, 2050); btn_poll(&b, false, 2200);
    return 0;
}`,
    explain: 'Hiệu hai số không dấu `(uint32_t)(now_ms - b->t_mark)` luôn đúng toán học ngay cả khi biến `millis()` 32-bit bị tràn từ `0xFFFFFFFF` về `0` sau 49.7 ngày! Con trỏ hàm `btn_cb_t` giúp tái sử dụng 1 file `button.c` cho 10 nút nhấn khác nhau.',
    practiceChallenge: 'Thêm trạng thái `BTN_WAIT_DOUBLE` để nhận diện thêm sự kiện nhấn đúp (**DOUBLE_CLICK**) trong khoảng 300ms.',
    vibePrompt: 'Mở rộng module button_fsm.h/.c hỗ trợ quản lý mảng nhiều nút nhấn (tối đa 8 nút), nhận diện SHORT, LONG và DOUBLE_CLICK với callback truyền con trỏ `void *user_ctx`, hoàn toàn non-blocking.',
    vibeChecklist: [
      'Kiểm tra mọi phép đo thời gian đều dùng phép trừ unsigned `(uint32_t)(now - start) >= dt`.',
      'Kiểm tra luôn check `if (cb != NULL)` trước khi gọi con trỏ hàm để tránh HardFault!'
    ]
  },

  /* ==================== E2: STM32 BARE-METAL THANH GHI ==================== */
  {
    id: 'lab-05',
    stage: 'E2',
    difficulty: 'Cơ bản',
    title: 'Bài 5: STM32 Blink LED & SysTick millis() Thuần Thanh Ghi (Không HAL)',
    objective: 'Tự viết từ con số 0 chương trình đầu tiên chạy trên STM32 thật mà hiểu từng bit trong RCC, GPIO và SysTick.',
    problem: 'Trên board STM32F103C8T6 (Blue Pill, LED ở PC13 Active-Low, xung mặc định HSI 8MHz), tự cấu hình bộ đếm SysTick tạo ngắt đúng 1ms để viết hàm `millis()`, rồi nháy LED PC13 chu kỳ 500ms bằng thanh ghi `GPIOC->BSRR` (không dùng bất kỳ hàm HAL hay vòng lặp `for` trễ mù nào).',
    starterCode: `#include "stm32f1xx.h"

static volatile uint32_t g_ms = 0;

void SysTick_Handler(void) {
    // TODO: Tăng g_ms mỗi 1ms
}

int main(void) {
    // TODO 1: Cấu hình SysTick->LOAD = 8000 - 1; VAL = 0; CTRL = 7 (Enable + TickInt + CoreClock)
    // TODO 2: Bật clock GPIOC trong RCC->APB2ENR
    // TODO 3: Cấu hình PC13 Output Push-Pull trong GPIOC->CRH
    // TODO 4: Nháy PC13 mỗi 500ms bằng g_ms và GPIOC->BSRR
    while (1) {}
}`,
    hints: [
      'Với xung 8MHz, đếm `8000` nhịp là đúng 1ms → nạp `SysTick->LOAD = 8000U - 1U;`.',
      'Trên STM32F103: `RCC->APB2ENR |= (1U << 4);` bật clock Port C. Bit 20..23 của `GPIOC->CRH` điều khiển PC13 (`0x2U` = Output Push-Pull 2MHz).',
      'Bật LED (kéo xuống 0): `GPIOC->BSRR = (1U << (13 + 16));`, tắt LED: `GPIOC->BSRR = (1U << 13);`.'
    ],
    solutionCode: `#include "stm32f1xx.h"

static volatile uint32_t g_ms = 0U;

void SysTick_Handler(void) {
    g_ms++;
}

static uint32_t millis(void) {
    return g_ms;
}

int main(void) {
    /* 1. Khởi tạo SysTick 1ms (HSI = 8 MHz) */
    SysTick->LOAD = 8000U - 1U;
    SysTick->VAL  = 0U;
    SysTick->CTRL = (1U << 2) | (1U << 1) | (1U << 0); // CLKSOURCE=HCLK, TICKINT=1, ENABLE=1

    /* 2. Bật clock GPIOC và cấu hình PC13 Output Push-Pull 2MHz */
    RCC->APB2ENR |= (1U << 4);
    GPIOC->CRH   &= ~(0xFU << 20);
    GPIOC->CRH   |=  (0x2U << 20);

    uint32_t last_toggle = 0U;
    uint8_t led_on = 0U;

    while (1) {
        if ((uint32_t)(millis() - last_toggle) >= 500U) {
            last_toggle = millis();
            led_on ^= 1U;
            if (led_on) GPIOC->BSRR = (1U << (13U + 16U)); // Active-Low -> Sáng
            else        GPIOC->BSRR = (1U << 13U);         // Tắt
        }
    }
}`,
    explain: 'Chương trình này chỉ tốn vài trăm byte Flash, không phụ thuộc bất kỳ thư viện nào, và giúp bạn nhìn thấy rõ ràng mối liên kết: Thanh ghi SysTick (lõi ARM Cortex-M) → Ngắt `SysTick_Handler` → Biến `volatile g_ms` → Ghi nguyên tử `BSRR` ra chân chip thật.',
    practiceChallenge: 'Gắn thêm 1 nút nhấn vào PA0 (bật Pull-up nội `GPIOA->ODR |= 1`) và tích hợp chính module `btn_poll()` từ Bài 4 để nhấn ngắn đổi tốc độ nháy 200ms/1000ms.',
    vibePrompt: 'Chuyển đổi đoạn code Blink LED + SysTick 1ms thuần thanh ghi này sang dòng STM32F411CEU6 (Black Pill, HSI 16MHz, LED ở PC13), dùng đúng thanh ghi RCC->AHB1ENR và GPIOC->MODER/BSRR.',
    vibeChecklist: [
      'Trên STM32F4, clock GPIOC nằm ở `RCC->AHB1ENR` bit 2 (KHÔNG phải `APB2ENR` như F1!).',
      'Xung HSI mặc định của STM32F4 là 16MHz nên `SysTick->LOAD` phải là `16000U - 1U`.'
    ]
  },
  {
    id: 'lab-06',
    stage: 'E2',
    difficulty: 'Cơ bản',
    title: 'Bài 6: Ngắt ngoài EXTI & NVIC (Chuẩn ISR ngắn gọn + Cờ volatile)',
    objective: 'Hiểu trọn chuỗi AFIO/SYSCFG → EXTI → NVIC và tránh lỗi treo ngắt kinh điển.',
    problem: 'Cấu hình chân PA0 nhận ngắt ngoài `EXTI0` theo sườn xuống (Falling Edge — khi nhấn nút kéo xuống GND). Khi có ngắt, hàm `EXTI0_IRQHandler()` xóa cờ pending và tăng bộ đếm `volatile uint32_t g_press_cnt`, còn vòng lặp `main()` đọc cờ để đảo trạng thái LED PC13.',
    starterCode: `#include "stm32f1xx.h"

volatile uint8_t  g_irq_flag = 0U;
volatile uint32_t g_press_cnt = 0U;

void EXTI0_IRQHandler(void) {
    // TODO: Kiểm tra EXTI->PR bit 0, xóa cờ (ghi 1!), cập nhật g_irq_flag & g_press_cnt
}

int main(void) {
    // TODO: Bật clock GPIOA + AFIO, cấu hình PA0 Input Pull-Up
    // TODO: Cấu hình EXTI->IMR, EXTI->FTSR, NVIC_SetPriority & NVIC_EnableIRQ(EXTI0_IRQn)
    while (1) {
        if (g_irq_flag) {
            g_irq_flag = 0U;
            // Đảo LED ở đây
        }
    }
}`,
    hints: [
      'Trên STM32F1: `RCC->APB2ENR |= (1U << 2) | (1U << 0);` bật GPIOA và AFIO. Mặc định `AFIO->EXTICR[0]` chọn PA0 cho EXTI0.',
      'Bật mặt nạ ngắt dòng 0: `EXTI->IMR |= (1U << 0);` và chọn sườn xuống: `EXTI->FTSR |= (1U << 0);`.',
      'Bật trong lõi Cortex-M NVIC: `NVIC_SetPriority(EXTI0_IRQn, 2); NVIC_EnableIRQ(EXTI0_IRQn);`.'
    ],
    solutionCode: `#include "stm32f1xx.h"

volatile uint8_t  g_irq_flag = 0U;
volatile uint32_t g_press_cnt = 0U;

void EXTI0_IRQHandler(void) {
    if (EXTI->PR & (1U << 0)) {
        EXTI->PR = (1U << 0); // Ghi 1 để xóa cờ Pending!
        g_press_cnt++;
        g_irq_flag = 1U;
    }
}

int main(void) {
    RCC->APB2ENR |= (1U << 4) | (1U << 2) | (1U << 0); // GPIOC, GPIOA, AFIO
    /* PC13 Output */
    GPIOC->CRH &= ~(0xFU << 20);
    GPIOC->CRH |=  (0x2U << 20);
    /* PA0 Input Pull-Up (MODE=00, CNF=10 -> 0x8, ODR0=1) */
    GPIOA->CRL &= ~(0xFU << 0);
    GPIOA->CRL |=  (0x8U << 0);
    GPIOA->ODR |=  (1U << 0);

    /* EXTI0 Falling Edge -> NVIC */
    AFIO->EXTICR[0] &= ~(0xFU << 0); // Chọn PA0
    EXTI->IMR  |= (1U << 0);
    EXTI->FTSR |= (1U << 0);
    NVIC_SetPriority(EXTI0_IRQn, 2U);
    NVIC_EnableIRQ(EXTI0_IRQn);

    while (1) {
        if (g_irq_flag) {
            g_irq_flag = 0U;
            GPIOC->ODR ^= (1U << 13); // Hoặc dùng BSRR
        }
    }
}`,
    explain: 'Trong kiến trúc Cortex-M, EXTI là phần cứng ngoại vi bắt sườn xung, còn NVIC nằm ngay trong lõi CPU để phân xử độ ưu tiên. Xóa cờ `EXTI->PR = (1U << 0)` (write-1-to-clear) là bước bắt buộc để thoát khỏi ISR.',
    practiceChallenge: 'Thêm lọc chống dội 50ms bằng cách so sánh `millis() - last_irq_ms >= 50U` ngay trong ISR hoặc chuyển sang xử lý bằng Timer.',
    vibePrompt: 'Viết cấu hình EXTI cho chân PB5 (ngắt trên line EXTI9_5_IRQHandler) trên STM32F411 bằng thanh ghi thuần, có bình luận giải thích từng thanh ghi SYSCFG->EXTICR[1], EXTI->IMR, FTSR và NVIC.',
    vibeChecklist: [
      'Trên STM32F4, clock cho bộ định tuyến EXTI là `RCC->APB2ENR |= RCC_APB2ENR_SYSCFGEN` (không phải AFIO!).',
      'Trong `EXTI9_5_IRQHandler`, bắt buộc kiểm tra đúng bit 5 (`EXTI->PR & (1U << 5)`) vì 5 kênh 5..9 dùng chung 1 hàm ngắt.'
    ]
  },
  {
    id: 'lab-07',
    stage: 'E2',
    difficulty: 'Trung bình',
    title: 'Bài 7: Tự viết Driver Timer PWM Thuần Thanh Ghi (Điều khiển Quạt/LED 0–100%)',
    objective: 'Làm chủ 3 thanh ghi vàng PSC, ARR, CCR của Timer và kiểm chứng sóng PWM thật trên Logic Analyzer.',
    problem: 'Cấu hình `TIM2` kênh 1 (chân PA0) phát xung PWM tần số chính xác **1 kHz** (giả sử `f_TIM2 = 8 MHz`). Viết hàm `pwm_set_duty(uint8_t percent)` nhận giá trị `0..100` để điều chỉnh mượt độ sáng LED hoặc tốc độ quạt DC qua MOSFET.',
    starterCode: `#include "stm32f1xx.h"

void tim2_pwm_init(void) {
    // TODO 1: Bật clock GPIOA và TIM2 (RCC->APB1ENR bit 0)
    // TODO 2: Cấu hình PA0 sang Alternate Function Push-Pull (0xA hoặc 0xB)
    // TODO 3: Tính PSC và ARR để f_PWM = 1kHz từ 8MHz (vd PSC=7 -> 1MHz, ARR=999 -> 1kHz)
    // TODO 4: Cấu hình CCMR1 (PWM Mode 1 + Preload), CCER (bật CH1), CR1 (ARPE + CEN)
}

void pwm_set_duty(uint8_t percent) {
    // TODO: Giới hạn 0..100 rồi ghi TIM2->CCR1
}`,
    hints: [
      '8 MHz / (7 + 1) = 1 MHz (1 tick = 1 µs). Với `ARR = 999`, mỗi chu kỳ là 1000 µs = 1 ms → đúng 1 kHz!',
      'PWM Mode 1 nằm ở bit `OC1M[6:4] = 0b110` trong `TIM2->CCMR1`, bật Preload ở bit 3 (`OC1PE`).',
      'Khi `ARR = 999`, `TIM2->CCR1 = (uint32_t)percent * 10U;` cho phép chỉnh độ phân giải 1% cực gọn.'
    ],
    solutionCode: `#include "stm32f1xx.h"

void tim2_pwm_init(void) {
    RCC->APB2ENR |= (1U << 2);            // Clock GPIOA
    RCC->APB1ENR |= (1U << 0);            // Clock TIM2

    /* PA0: Alternate Function Push-Pull 50MHz (MODE=11, CNF=10 -> 0xB) */
    GPIOA->CRL &= ~(0xFU << 0);
    GPIOA->CRL |=  (0xBU << 0);

    TIM2->PSC   = 8U - 1U;                // 8MHz / 8 = 1MHz
    TIM2->ARR   = 1000U - 1U;             // 1MHz / 1000 = 1kHz
    TIM2->CCR1  = 0U;                     // Ban đầu 0%
    TIM2->CCMR1 = (6U << 4) | (1U << 3);  // OC1M = 110 (PWM1), OC1PE = 1
    TIM2->CCER |= (1U << 0);              // CC1E = 1 (Xuất ra chân PA0)
    TIM2->CR1  |= (1U << 7) | (1U << 0);  // ARPE = 1, CEN = 1
    TIM2->EGR   = (1U << 0);              // Phát sự kiện UG nạp thanh ghi shadow ngay lập tức
}

void pwm_set_duty(uint8_t percent) {
    if (percent > 100U) percent = 100U;
    TIM2->CCR1 = (uint32_t)percent * 10U; // 0..1000 tương ứng 0..100%
}`,
    explain: 'Bật `OC1PE` (Preload Enable) đảm bảo giá trị `CCR1` mới chỉ có hiệu lực ở đầu chu kỳ kế tiếp, tránh sinh xung nhiễu glitch cắt ngang giữa chu kỳ làm giật động cơ.',
    practiceChallenge: 'Đổi sang điều khiển góc Servo SG90 (tần số 50Hz → chu kỳ 20ms, `ARR = 19999`, độ rộng xung `CCR1` từ `500` đến `2500` µs tương ứng 0°–180°) và đo kiểm bằng PulseView.',
    vibePrompt: 'Viết driver PWM đa kênh TIM3 (4 kênh CH1..CH4) bằng LL/Register trên STM32F411 (100MHz), cho phép đổi tần số linh hoạt 50Hz–25kHz và đặt Duty bằng phần nghìn (0..1000).',
    vibeChecklist: [
      'Kiểm tra với Advanced Timer (TIM1/TIM8), bắt buộc phải bật thêm bit `MOE` (Main Output Enable) trong thanh ghi `BDTR` nếu không chân PWM sẽ im lặng!',
      'Soi trên Logic Analyzer đo đúng cả tần số lẫn Duty Cycle ở 0%, 50%, 100%.'
    ]
  },
  {
    id: 'lab-08',
    stage: 'E2',
    difficulty: 'Trung bình',
    title: 'Bài 8: Tự viết Driver UART Thanh ghi & Nâng cấp nhận bằng DMA + Ring Buffer',
    objective: 'Hiểu sâu công thức chia Baudrate BRR, cờ TXE/RXNE và cách nhận chuỗi không bao giờ mất byte.',
    problem: 'Viết driver `USART1` (PA9=TX, PA10=RX) trên STM32F103 (xung 8MHz, Baudrate 9600 hoặc 115200) bằng thanh ghi: hàm gửi chuỗi `uart1_puts()` chờ cờ `TXE`, và hàm ngắt `USART1_IRQHandler()` đẩy mọi byte nhận được vào **Ring Buffer** từ Bài 2 để vòng lặp `main()` đọc lệnh CLI `LED ON` / `LED OFF`.',
    starterCode: `#include "stm32f1xx.h"
// Kế thừa ring_buf_t từ Bài 2

void uart1_init(uint32_t pclk2_hz, uint32_t baud) {
    // TODO 1: Bật clock GPIOA và USART1 (RCC->APB2ENR bit 14)
    // TODO 2: PA9 = AF Push-Pull (0xB), PA10 = Input Floating/Pull-Up (0x4 hoặc 0x8)
    // TODO 3: USART1->BRR = (pclk2_hz + baud/2) / baud;
    // TODO 4: Bật UE, TE, RE, RXNEIE trong USART1->CR1 và bật NVIC USART1_IRQn
}

void uart1_putc(char c) {
    // TODO: Chờ cờ TXE (SR bit 7), ghi vào USART1->DR
}`,
    hints: [
      'Thanh ghi `USART1->BRR` với chế độ oversampling 16× trên STM32F1/F4 có thể tính gọn cực chuẩn bằng `(pclk_hz + baud / 2U) / baud` (tự làm tròn gần nhất!).',
      'Trong `USART1_IRQHandler()`: kiểm tra `USART1->SR & (1U << 5)` (RXNE); đọc `uint8_t ch = (uint8_t)USART1->DR;` sẽ tự động xóa cờ RXNE!',
      'Chú ý kiểm tra & xóa thêm lỗi `ORE` (Overrun Error) nếu có để UART không bị kẹt ngắt.'
    ],
    solutionCode: `#include "stm32f1xx.h"

/* Giả sử ring_buf_t và rb_push/rb_pop đã có từ Bài 2 */
static ring_buf_t g_rx_rb;

void uart1_init(uint32_t pclk2_hz, uint32_t baud) {
    rb_init(&g_rx_rb);
    RCC->APB2ENR |= (1U << 2) | (1U << 14); // GPIOA + USART1

    /* PA9 (TX): AF Push-Pull 50MHz (0xB), PA10 (RX): Input Pull-up (0x8) */
    GPIOA->CRH &= ~((0xFU << 4) | (0xFU << 8));
    GPIOA->CRH |=  ((0xBU << 4) | (0x8U << 8));
    GPIOA->ODR |=  (1U << 10);

    USART1->BRR = (pclk2_hz + (baud / 2U)) / baud;
    USART1->CR1 = (1U << 13) | (1U << 5) | (1U << 3) | (1U << 2); // UE, RXNEIE, TE, RE
    NVIC_SetPriority(USART1_IRQn, 3U);
    NVIC_EnableIRQ(USART1_IRQn);
}

void uart1_putc(char c) {
    while (!(USART1->SR & (1U << 7))) {} // Chờ TXE = 1 (bộ đệm phát rỗng)
    USART1->DR = (uint8_t)c;
}

void uart1_puts(const char *s) {
    while (*s) uart1_putc(*s++);
}

void USART1_IRQHandler(void) {
    if (USART1->SR & (1U << 5)) {        // RXNE = 1
        uint8_t b = (uint8_t)USART1->DR; // Đọc DR đồng thời xóa cờ RXNE
        rb_push(&g_rx_rb, b);
    }
}`,
    explain: 'Đẩy dữ liệu nhận được vào Ring Buffer bên trong ngắt `RXNE` tách rời hoàn toàn tốc độ truyền vật lý trên dây với tốc độ phân tích lệnh trong `main()`. Nhờ đó dù PC gửi liền 50 ký tự ở 115200 bps cũng không sót một byte nào.',
    practiceChallenge: 'Nâng cấp sang kiến trúc **UART + DMA Circular + Idle Line Interrupt**: giảm tải ngắt từ 11.500 lần/giây xuống chỉ 1 lần ngắt cho mỗi dòng lệnh hoàn chỉnh!',
    vibePrompt: 'Viết bộ nhận lệnh CLI trên STM32F4 dùng USART2 + DMA1 Stream5 Circular Mode + ngắt IDLE Line đẩy sang Ring Buffer, hỗ trợ 3 lệnh `HELP`, `TEMP`, `PWM <0-100>` và trả lời gọn qua UART.',
    vibeChecklist: [
      'Kiểm tra cách xóa cờ IDLE trên STM32F1/F4: phải đọc `SR` rồi đọc `DR` (trên dòng G0/H7 dùng thanh ghi `ICR`).',
      'Kiểm tra tính toán số byte mới nhận từ bộ đếm lùi `DMA_Stream->NDTR` có xử lý đúng trường hợp quay vòng (wrap-around) không.'
    ]
  },
  {
    id: 'lab-09',
    stage: 'E2',
    difficulty: 'Trung bình',
    title: 'Bài 9: ADC Đa kênh + DMA Circular Mode & Bộ lọc nhiễu EMA',
    objective: 'Đọc nhiều cảm biến tương tự liên tục không tốn CPU và làm mượt tín hiệu nhiễu thực tế.',
    problem: 'Viết hàm đọc liên tục 2 kênh ADC (kênh 0: biến trở/điện áp pin; kênh 1: cảm biến nhiệt NTC/LM35) đổ tự động vào mảng `volatile uint16_t adc_raw[2]` nhờ DMA Circular Mode. Chuyển đổi sang mili-volt (dùng số nguyên tránh `float` nếu muốn siêu nhẹ) và lọc nhiễu bằng bộ lọc EMA.',
    starterCode: `#include <stdint.h>

volatile uint16_t g_adc_dma[2] = {0, 0};

uint32_t adc_to_mv(uint16_t raw, uint32_t vref_mv) {
    // TODO: Quy đổi 12-bit (0..4095) sang mV bằng số nguyên chính xác (có làm tròn)
    return 0;
}

uint32_t ema_fixed(uint32_t prev_mv, uint32_t sample_mv) {
    // TODO: Bộ lọc EMA không cần float: alpha = 1/8 = 0.125 -> dịch bit phải 3!
    return 0;
}`,
    hints: [
      'Quy đổi số nguyên chuẩn không bị mất độ chính xác: `(uint32_t)raw * vref_mv / 4095U` (cộng thêm `2047U` trước khi chia để làm tròn).',
      'EMA số nguyên siêu tốc (không dùng FPU): `prev_mv + ((int32_t)sample_mv - (int32_t)prev_mv) / 8` (hoặc nhân 7 cộng 1 rồi chia 8 `>> 3`).',
      'Trên STM32, nhớ bật `ADC_CR1_SCAN` (quét nhiều kênh), `ADC_CR2_CONT` (liên tục), `ADC_CR2_DMA` và chạy hiệu chuẩn `ADC_CR2_CAL` 1 lần lúc khởi động!'
    ],
    solutionCode: `#include <stdint.h>

volatile uint16_t g_adc_dma[2] = {0U, 0U};

/* Quy đổi ADC 12-bit -> mV bằng số nguyên thuần (không tốn thư viện float) */
uint32_t adc_to_mv(uint16_t raw, uint32_t vref_mv) {
    return ((uint32_t)raw * vref_mv + 2047U) / 4095U;
}

/* Bộ lọc EMA dùng toán học cố định (Fixed-point, alpha = 1/8 = 0.125) */
uint32_t ema_fixed(uint32_t prev_mv, uint32_t sample_mv) {
    return (prev_mv * 7U + sample_mv + 4U) >> 3U; // +4 để làm tròn gần nhất
}

/* Luồng xử lý gọi định kỳ mỗi 10ms trong main(): */
void sensor_task_10ms(uint32_t *vbat_filt_mv, uint32_t *temp_filt_mv) {
    uint32_t v0 = adc_to_mv(g_adc_dma[0], 3300U);
    uint32_t v1 = adc_to_mv(g_adc_dma[1], 3300U);
    *vbat_filt_mv = ema_fixed(*vbat_filt_mv, v0);
    *temp_filt_mv = ema_fixed(*temp_filt_mv, v1);
}`,
    explain: 'Sử dụng toán học số nguyên (Fixed-point) cho quy đổi mV và lọc EMA giúp code chạy nhanh gấp 10–20 lần trên các chip Cortex-M0/M3 không có FPU phần cứng và tiết kiệm hàng KB Flash.',
    practiceChallenge: 'Xuất đồng thời cặp giá trị `raw_mv,filtered_mv` qua UART lên phần mềm **SerialPlot** để nhìn trực tiếp đường nhiễu gai biến thành đường cong mượt mà.',
    vibePrompt: 'Viết hàm đọc kênh nội VREFINT (1.20V) của STM32F103 cùng 2 kênh ngoài bằng ADC1 + DMA1 Channel 1 Circular Mode, tự bù điện áp VDDA thực tế để đo điện áp pin sai số < 10mV.',
    vibeChecklist: [
      'Kiểm tra `Sampling Time` cho kênh nội `VREFINT` phải ≥ 17.1 µs (chọn 239.5 cycles cho chắc chắn).',
      'Xác nhận kích thước truyền DMA khớp 16-bit (`HalfWord`) cho cả Peripheral và Memory.'
    ]
  },
  {
    id: 'lab-10',
    stage: 'E2',
    difficulty: 'Trung bình',
    title: 'Bài 10: Tự viết Giao tiếp I2C (Đọc thanh ghi cảm biến & Cứu treo Bus 9 xung SCL)',
    objective: 'Hiểu tận gốc trình tự Start → Address → Register → Repeated Start → Read/NACK → Stop và biết tự giải cứu lỗi treo I2C kinh điển.',
    problem: 'Viết hàm `i2c_bus_recover()` phát 9 xung nhịp thủ công trên chân SCL (khi cấu hình tạm GPIO Open-Drain) để giải phóng Slave nếu bus bị kẹt SDA=0, và viết hàm `i2c_read_reg(uint8_t dev7, uint8_t reg, uint8_t *val)` kèm Timeout chống treo vòng lặp `while()`.',
    starterCode: `#include <stdint.h>
#include <stdbool.h>

/* Yêu cầu: Mọi vòng chờ cờ I2C PHẢI có biến timeout (không viết while(!flag); vô tận!) */
bool i2c_wait_flag(volatile uint32_t *reg, uint32_t mask, uint32_t timeout_loop) {
    // TODO
    return false;
}

void i2c_bus_recover(void) {
    // TODO: Chuyển SCL/SDA sang GPIO Open-Drain -> nếu SDA==0 thì đảo SCL 9 lần -> tạo điều kiện STOP
}`,
    hints: [
      'Vòng chờ an toàn: `while (!(*reg & mask)) { if (--timeout_loop == 0U) return false; } return true;`.',
      'Để cứu treo bus: kéo SCL xuống 0 rồi thả lên 1 lặp 9 lần (delay ~5µs mỗi bán chu kỳ) — tối đa sau 9 xung Slave sẽ nhả chân SDA lên 1, rồi kéo SDA 0→1 trong khi SCL=1 để phát STOP.',
      'Khi đọc 1 byte duy nhất trên STM32 I2C: phải tắt `ACK` (`CR1 &= ~ACK`) và bật `STOP` ngay khi xóa cờ `ADDR` để Slave biết kết thúc giao dịch.'
    ],
    solutionCode: `#include <stdint.h>
#include <stdbool.h>

bool i2c_wait_flag(volatile uint32_t *reg, uint32_t mask, uint32_t timeout) {
    while (((*reg) & mask) == 0U) {
        if (--timeout == 0U) return false;
    }
    return true;
}

/* Giả sử các hàm thấp hw_scl_low/high, hw_sda_low/high, hw_sda_read, delay_us đã khai báo */
void i2c_bus_recover(void) {
    hw_sda_high();
    hw_scl_high();
    delay_us(5U);
    /* Nếu Slave đang giữ kẹt dây SDA ở mức 0, phát tối đa 9 xung clock SCL */
    for (uint8_t i = 0; i < 9U && hw_sda_read() == 0U; i++) {
        hw_scl_low();  delay_us(5U);
        hw_scl_high(); delay_us(5U);
    }
    /* Phát tín hiệu STOP hợp lệ: SDA từ 0 -> 1 khi SCL = 1 */
    hw_sda_low();  delay_us(5U);
    hw_scl_high(); delay_us(5U);
    hw_sda_high(); delay_us(5U);
}

/* Trình tự đọc 1 thanh ghi từ cảm biến (vd WHO_AM_I = 0xD0 của BMP280 tại địa chỉ 0x76):
 * 1. START -> gửi (dev7 << 1) | 0 (Write) -> chờ ADDR
 * 2. Gửi byte reg -> chờ BTF/TXE
 * 3. REPEATED START -> gửi (dev7 << 1) | 1 (Read) -> tắt ACK -> xóa ADDR -> phát STOP
 * 4. Chờ RXNE -> đọc 1 byte từ I2C->DR!
 */`,
    explain: 'Trong sản phẩm thực tế, treo bus I2C do nhiễu hoặc reset đột ngột là lỗi cực kỳ phổ biến. Bổ sung `i2c_bus_recover()` ở lúc khởi động và Timeout cho mọi vòng `while` giúp firmware không bao giờ đơ cứng ngoài hiện trường.',
    practiceChallenge: 'Chạy bài đọc thanh ghi `CHIP_ID` (`0xD0` → trả về `0x58`) của cảm biến BMP280 (hoặc `WHO_AM_I` `0x75` của MPU6050) và chụp khung sóng giải mã I2C trên PulseView.',
    vibePrompt: 'Viết driver BMP280 (C99, tách lớp phần cứng qua con trỏ hàm i2c_read/i2c_write) tự đọc hệ số hiệu chuẩn từ thanh ghi 0x88..0xA1 và tính nhiệt độ/áp suất theo công thức bù số nguyên 32-bit chính hãng Bosch.',
    vibeChecklist: [
      'Kiểm tra lại địa chỉ 7-bit (`0x76` khi SDO=GND, `0x77` khi SDO=VDD) có dịch trái `<< 1` đúng với API của STM32 không.',
      'Kiểm tra có đầy đủ kiểm tra lỗi trả về (NACK/Timeout) không.'
    ]
  },
  {
    id: 'lab-11',
    stage: 'E2',
    difficulty: 'Trung bình',
    title: 'Bài 11: Giao tiếp SPI Flash W25Q32 (Đọc JEDEC ID 0x9F & Ghi/Đọc Sector)',
    objective: 'Nắm vững cơ chế Full-Duplex của SPI, điều khiển chân CS thủ công và đặc thù bộ nhớ Flash (phải Erase trước khi Write!).',
    problem: 'Viết hàm trao đổi 1 byte SPI `spi1_transfer(uint8_t tx)` bằng thanh ghi (`TXE` → ghi `DR` → chờ `RXNE` → đọc `DR`), rồi xây dựng 2 hàm giao tiếp chip nhớ ngoài **W25Q32**: `w25q_read_jedec_id()` (gửi lệnh `0x9F`, đọc về 3 byte `0xEF 0x40 0x16`) và `w25q_write_enable()` (`0x06`) + `w25q_wait_busy()` (kiểm tra bit 0 thanh ghi Status `0x05`).',
    starterCode: `#include "stm32f1xx.h"

uint8_t spi1_transfer(uint8_t tx) {
    // TODO 1: Chờ TXE (SPI1->SR bit 1), ghi tx vào SPI1->DR
    // TODO 2: Chờ RXNE (SPI1->SR bit 0), trả về (uint8_t)SPI1->DR
    return 0;
}

uint32_t w25q_read_jedec_id(void) {
    // TODO: Kéo CS=0 -> gửi 0x9F -> gửi 3 byte dummy 0xFF nhận 3 byte -> nhả CS=1
    return 0;
}`,
    hints: [
      'SPI là giao tiếp song công đồng bộ: muốn ĐỌC 1 byte từ Slave, Master bắt buộc phải GỬI 1 byte giả (thường là `0xFF`) để sinh 8 xung nhịp SCK!',
      'Trước khi nhả chân `CS = 1`, nên kiểm tra thêm cờ `BSY` (`SPI1->SR & (1U << 7)`) về 0 để không cắt cụt bit cuối cùng.',
      'Bộ nhớ NOR Flash chỉ đổi được bit từ `1 → 0` khi ghi (Page Program `0x02`), nên muốn ghi mới vào vùng đã có dữ liệu bắt buộc phải xóa cả Sector 4KB (`0x20`) về `0xFF` trước!'
    ],
    solutionCode: `#include "stm32f1xx.h"

static inline void cs_low(void)  { GPIOA->BSRR = (1U << (4U + 16U)); } // PA4 = 0
static inline void cs_high(void) { GPIOA->BSRR = (1U << 4U);         } // PA4 = 1

uint8_t spi1_transfer(uint8_t tx) {
    while (!(SPI1->SR & (1U << 1))) {}   // Chờ TXE = 1
    *(volatile uint8_t *)&SPI1->DR = tx; // Ghi 8-bit vào thanh ghi dữ liệu
    while (!(SPI1->SR & (1U << 0))) {}   // Chờ RXNE = 1
    return *(volatile uint8_t *)&SPI1->DR;
}

uint32_t w25q_read_jedec_id(void) {
    cs_low();
    spi1_transfer(0x9FU);                // Lệnh Read JEDEC ID
    uint32_t mfg  = spi1_transfer(0xFFU);
    uint32_t type = spi1_transfer(0xFFU);
    uint32_t cap  = spi1_transfer(0xFFU);
    while (SPI1->SR & (1U << 7)) {}      // Chờ hết BSY trước khi nhả CS
    cs_high();
    return (mfg << 16U) | (type << 8U) | cap; // W25Q32 chuẩn = 0xEF4016
}

void w25q_wait_busy(void) {
    cs_low();
    spi1_transfer(0x05U);                // Lệnh Read Status Register-1
    while (spi1_transfer(0xFFU) & 0x01U) {} // Bit 0 (BUSY) == 1 -> tiếp tục chờ
    cs_high();
}`,
    explain: 'Hàm `spi1_transfer()` ngắn chỉ 4 dòng nhưng là trái tim của mọi thiết bị SPI (Flash, thẻ SD, màn hình TFT, LoRa SX1278). Luôn đọc `0x9F` thành công (`0xEF4016`) trước khi viết phần ghi/xóa để chắc chắn phần cứng đấu dây đúng 100%.',
    practiceChallenge: 'Viết tiếp `w25q_sector_erase(uint32_t addr)` (`0x06` → `0x20` + 3 byte địa chỉ → `wait_busy`) và `w25q_page_program()` lưu struct nhật ký cảm biến rồi tắt nguồn bật lại đọc kiểm chứng.',
    vibePrompt: 'Xây dựng driver W25Qxx đầy đủ (Read, Sector Erase 4KB, Page Program 256B tự chia trang khi ghi vượt biên page) tách lớp bằng struct spi_ops_t, hỗ trợ chạy trên cả STM32 và ESP32.',
    vibeChecklist: [
      'Kiểm tra hàm ghi có xử lý vượt ranh giới trang 256 byte không (nếu ghi tràn qua biên 256B mà không cắt, Flash sẽ quay vòng ghi đè đầu trang cũ!).',
      'Kiểm tra luôn gọi `Write Enable (0x06)` ngay trước mỗi lệnh Erase/Program.'
    ]
  },

  /* ==================== E3: BRING-UP PHẦN CỨNG PCB ==================== */
  {
    id: 'lab-12',
    stage: 'E3',
    difficulty: 'Trung bình',
    title: 'Bài 12: Firmware "Board Bring-up Self-Test" cho Mạch PCB STM32 Tự Hàn',
    objective: 'Kết nối phần cứng tự thiết kế (E3) với phần mềm kiểm thử: xác minh thạch anh HSE, nguồn và bus I2C trong 1 lần nạp.',
    problem: 'Khi vừa hàn xong bo mạch STM32 Đồ án 4, viết 1 chương trình Self-Test tự chạy 3 bài kiểm tra và in báo cáo `[PASS]/[FAIL]` qua UART: (1) Bật thử thạch anh ngoại HSE xem cờ `HSERDY` có lên trong 10ms không (phát hiện ngay lỗi hàn thạch anh/tụ tải!), (2) Quét toàn bộ bus I2C từ địa chỉ `0x03` đến `0x77` liệt kê các IC phản hồi ACK, (3) Nháy LED nhịp tim báo board sống.',
    starterCode: `#include "stm32f1xx.h"
#include <stdbool.h>

bool self_test_hse(void) {
    // TODO: Bật RCC_CR_HSEON, chờ RCC_CR_HSERDY tối đa 100.000 vòng -> trả về true/false
    return false;
}

void self_test_i2c_scan(void) {
    // TODO: Duyệt addr = 0x03..0x77, gọi i2c_probe(addr), nếu ACK -> in "Found I2C @ 0xXX"
}`,
    hints: [
      'Bật HSE: `RCC->CR |= RCC_CR_HSEON;` rồi kiểm tra `RCC->CR & RCC_CR_HSERDY`. Nếu hết timeout vẫn 0 → kiểm tra lại mối hàn thạch anh, tụ tải C1/C2 hoặc thạch anh lỗi!',
      'I2C Scanner giúp bạn kiểm tra đồng thời cả điện trở kéo lên 4.7kΩ lẫn toàn bộ cảm biến/OLED/EEPROM hàn trên board mới chỉ trong 50ms.',
      'Nếu không có thiết bị nào ACK mà I2C báo timeout → kiểm tra lại đã hàn trở kéo lên 4.7kΩ chưa hoặc có bị ngược SDA/SCL không.'
    ],
    solutionCode: `#include "stm32f1xx.h"
#include <stdio.h>
#include <stdbool.h>

bool self_test_hse(void) {
    RCC->CR |= RCC_CR_HSEON;
    uint32_t timeout = 100000U;
    while (!(RCC->CR & RCC_CR_HSERDY)) {
        if (--timeout == 0U) {
            RCC->CR &= ~RCC_CR_HSEON; // Tắt HSE để chạy tạm bằng HSI
            return false;
        }
    }
    return true;
}

/* Giả sử i2c_probe_7bit(addr) gửi START + addr<<1 và trả true nếu nhận ACK */
void self_test_i2c_scan(void) {
    int found = 0;
    printf("--- I2C Bus Scan (0x03..0x77) ---\\r\\n");
    for (uint8_t addr = 0x03U; addr <= 0x77U; addr++) {
        if (i2c_probe_7bit(addr)) {
            printf("  [FOUND] Device at 0x%02X\\r\\n", addr);
            found++;
        }
    }
    printf("Total I2C devices: %d\\r\\n", found);
}

void run_board_bringup(void) {
    printf("\\r\\n=== CUSTOM STM32 BOARD BRING-UP ===\\r\\n");
    printf("[1] HSE 8MHz Crystal : %s\\r\\n", self_test_hse() ? "PASS" : "FAIL (Check X1/C1/C2!)");
    self_test_i2c_scan();
    printf("[3] Heartbeat LED    : RUNNING\\r\\n");
}`,
    explain: 'Mọi kỹ sư phần cứng chuyên nghiệp đều có sẵn 1 bản "Bring-up Firmware" trước cả khi board từ JLCPCB ship về. Nạp 1 phát biết ngay thạch anh có dao động không và các IC I2C trên mạch có hàn chuẩn không!',
    practiceChallenge: 'Bổ sung bước `[4] ADC VREFINT Check` để báo chính xác điện áp nguồn 3.3V thực tế của LDO trên board (nếu lệch khỏi 3.20V–3.40V thì báo `WARN`).',
    vibePrompt: 'Viết bộ Firmware Bring-up Self-Test đầy đủ cho board STM32F4 tự thiết kế kiểm tra: HSE 25MHz, nguồn VDDA qua VREFINT, quét I2C1, đọc JEDEC ID trên SPI1 và xuất báo cáo bảng trạng thái qua UART2.',
    vibeChecklist: [
      'Xác nhận mọi bài test đều có timeout an toàn để một ngoại vi hỏng phần cứng không làm treo cả báo cáo các khối khác.',
      'Chạy thử bước test HSE bằng cách tạm giữ tay vào chân thạch anh xem có báo FAIL chuẩn xác không.'
    ]
  },

  /* ==================== E4: FREERTOS & KIẾN TRÚC ==================== */
  {
    id: 'lab-13',
    stage: 'E4',
    difficulty: 'Trung bình',
    title: 'Bài 13: FreeRTOS Producer–Consumer với Queue & Giám sát Stack High Water Mark',
    objective: 'Làm chủ giao tiếp đa Task chuẩn FreeRTOS, nhịp lấy mẫu chính xác tuyệt đối và phát hiện sớm nguy cơ tràn Stack.',
    problem: 'Thiết kế 2 Task FreeRTOS: `vSensorTask` (ưu tiên 2, chạy chính xác mỗi 200ms bằng `vTaskDelayUntil`) đóng gói struct `sensor_msg_t { uint32_t ts; int16_t temp; }` gửi vào Queue 8 phần tử; `vDisplayTask` (ưu tiên 1) chờ vô hạn trên `xQueueReceive` (không tốn 0% CPU khi rảnh!) để in dữ liệu và báo lượng Stack dư của chính nó.',
    starterCode: `#include "FreeRTOS.h"
#include "task.h"
#include "queue.h"

typedef struct { uint32_t timestamp_ms; int16_t temp_x100; } sensor_msg_t;
static QueueHandle_t xSensorQueue = NULL;

void vSensorTask(void *arg) {
    // TODO: Dùng xTaskGetTickCount() + vTaskDelayUntil() gửi dữ liệu mỗi 200ms
}

void vDisplayTask(void *arg) {
    // TODO: xQueueReceive(xSensorQueue, &msg, portMAX_DELAY) + uxTaskGetStackHighWaterMark(NULL)
}`,
    hints: [
      'Tạo Queue trước khi gọi `vTaskStartScheduler()`: `xSensorQueue = xQueueCreate(8, sizeof(sensor_msg_t));`.',
      '`vTaskDelayUntil(&lastWake, pdMS_TO_TICKS(200));` giữ chu kỳ chính xác 200ms bất kể thời gian đọc cảm biến tốn 5ms hay 15ms (tốt hơn hẳn `vTaskDelay`!).',
      'Khi `xQueueReceive(..., portMAX_DELAY)` chờ, `vDisplayTask` tự chuyển sang trạng thái Blocked và nhường 100% CPU cho các Task khác.'
    ],
    solutionCode: `#include "FreeRTOS.h"
#include "task.h"
#include "queue.h"
#include <stdio.h>

typedef struct {
    uint32_t timestamp_ms;
    int16_t  temp_x100;
} sensor_msg_t;

static QueueHandle_t xSensorQueue = NULL;

void vSensorTask(void *arg) {
    (void)arg;
    TickType_t xLastWake = xTaskGetTickCount();
    const TickType_t xPeriod = pdMS_TO_TICKS(200);
    int16_t sim_temp = 2500;

    for (;;) {
        sensor_msg_t msg = {
            .timestamp_ms = xTaskGetTickCount() * portTICK_PERIOD_MS,
            .temp_x100    = sim_temp
        };
        sim_temp = (sim_temp >= 3200) ? 2500 : (int16_t)(sim_temp + 25);
        xQueueSend(xSensorQueue, &msg, pdMS_TO_TICKS(20));
        vTaskDelayUntil(&xLastWake, xPeriod);
    }
}

void vDisplayTask(void *arg) {
    (void)arg;
    sensor_msg_t rx;
    for (;;) {
        if (xQueueReceive(xSensorQueue, &rx, portMAX_DELAY) == pdPASS) {
            UBaseType_t free_words = uxTaskGetStackHighWaterMark(NULL);
            printf("[%lums] T=%d.%02dC | Stack free=%u words\\r\\n",
                   (unsigned long)rx.timestamp_ms, rx.temp_x100 / 100, rx.temp_x100 % 100,
                   (unsigned)free_words);
        }
    }
}

void app_rtos_start(void) {
    xSensorQueue = xQueueCreate(8, sizeof(sensor_msg_t));
    configASSERT(xSensorQueue != NULL);
    xTaskCreate(vSensorTask,  "Sensor",  256, NULL, 2, NULL);
    xTaskCreate(vDisplayTask, "Display", 384, NULL, 1, NULL);
    vTaskStartScheduler();
}`,
    explain: 'Mô hình Producer–Consumer qua Queue giúp 2 Task hoàn toàn tách biệt (không dùng biến toàn cục chung gây Race Condition). Cấp Stack lớn hơn cho `vDisplayTask` (384 words) vì nó gọi `printf()`.',
    practiceChallenge: 'Thêm Task thứ 3 giám sát Watchdog (IWDG): dùng **Event Group** bắt buộc cả `vSensorTask` và `vDisplayTask` đều phải báo nhịp sống thì mới cho phép refresh Watchdog!',
    vibePrompt: 'Mở rộng kiến trúc FreeRTOS 3 Task (Sensor, Display, Watchdog Supervisor) dùng Event Groups để phát hiện nếu bất kỳ Task nào bị treo quá 1 giây thì không refresh IWDG để chip tự reset an toàn.',
    vibeChecklist: [
      'Kiểm tra `xQueueCreate` và `xTaskCreate` có check NULL/pdPASS không.',
      'Kiểm tra `configTOTAL_HEAP_SIZE` trong `FreeRTOSConfig.h` có đủ lớn chứa tổng Stack của các Task + Queue không.'
    ]
  },
  {
    id: 'lab-14',
    stage: 'E4',
    difficulty: 'Nâng cao',
    title: 'Bài 14: Đồng bộ Tài nguyên dùng chung bằng Mutex & Đánh thức từ ISR (FromISR)',
    objective: 'Phân biệt chính xác khi nào dùng Mutex (có Priority Inheritance) và khi nào dùng Binary Semaphore / Task Notification từ ngắt.',
    problem: 'Giả sử OLED và cảm biến BMP280 dùng chung 1 bus `I2C1` ở 2 Task khác nhau, đồng thời có 1 hàm ngắt `USART1_IRQHandler` đánh thức `vCliTask` khi có dòng lệnh mới. Viết lớp bọc bảo vệ bus `i2c1_bus_lock/unlock` bằng **Mutex** và cơ chế đánh thức từ ISR bằng **`vTaskNotifyGiveFromISR`** (nhanh & tốn ít RAM hơn Semaphore!).',
    starterCode: `#include "FreeRTOS.h"
#include "task.h"
#include "semphr.h"

static SemaphoreHandle_t xI2cMutex = NULL;
static TaskHandle_t xCliTaskHandle = NULL;

bool i2c1_safe_transfer(void (*op)(void)) {
    // TODO: xSemaphoreTake(xI2cMutex, timeout) -> gọi op() -> xSemaphoreGive(xI2cMutex)
    return false;
}

void USART1_IRQHandler(void) {
    // TODO: Gọi vTaskNotifyGiveFromISR(xCliTaskHandle, &woken) + portYIELD_FROM_ISR(woken)
}`,
    hints: [
      'Khởi tạo Mutex bằng `xSemaphoreCreateMutex()` (KHÔNG dùng `xSemaphoreCreateBinary` cho khóa tài nguyên vì Binary Semaphore không có Priority Inheritance!).',
      'Đảm bảo `NVIC_SetPriority(USART1_IRQn, ...)` phải có số ưu tiên ≥ `configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY` (trên Cortex-M số càng lớn ưu tiên càng thấp!), nếu không FreeRTOS sẽ `configASSERT` ngay!',
      'Trong `vCliTask`: gọi `ulTaskNotifyTake(pdTRUE, portMAX_DELAY);` để ngủ chờ tín hiệu từ ISR.'
    ],
    solutionCode: `#include "FreeRTOS.h"
#include "task.h"
#include "semphr.h"
#include <stdbool.h>

static SemaphoreHandle_t xI2cMutex = NULL;
static TaskHandle_t      xCliTaskHandle = NULL;

void sync_init(void) {
    xI2cMutex = xSemaphoreCreateMutex();
    configASSERT(xI2cMutex != NULL);
}

bool i2c1_safe_transfer(void (*op)(void)) {
    if (!xI2cMutex || !op) return false;
    if (xSemaphoreTake(xI2cMutex, pdMS_TO_TICKS(100)) == pdTRUE) {
        op();                      // Thực thi giao dịch I2C an toàn độc quyền
        xSemaphoreGive(xI2cMutex); // BẮT BUỘC trả khóa ngay khi xong
        return true;
    }
    return false;                  // Hết timeout -> báo lỗi thay vì treo vô hạn
}

void vCliTask(void *arg) {
    (void)arg;
    for (;;) {
        /* Ngủ chờ thông báo từ ngắt UART (nhanh hơn Binary Semaphore ~45%) */
        ulTaskNotifyTake(pdTRUE, portMAX_DELAY);
        process_uart_ring_buffer();
    }
}

void USART1_IRQHandler(void) {
    BaseType_t xHigherPriorityTaskWoken = pdFALSE;
    /* ... đẩy byte vào Ring Buffer ... */
    if (xCliTaskHandle != NULL) {
        vTaskNotifyGiveFromISR(xCliTaskHandle, &xHigherPriorityTaskWoken);
        portYIELD_FROM_ISR(xHigherPriorityTaskWoken);
    }
}`,
    explain: '`Task Notification` được tích hợp sẵn trong chính TCB của mỗi Task nên không tốn thêm RAM tạo Semaphore và chạy nhanh hơn ~45%. Còn `Mutex` giải quyết triệt để lỗi đảo ngược ưu tiên khi 2 Task khác mức ưu tiên cùng chia sẻ bus I2C.',
    practiceChallenge: 'Cố tình đặt sai `NVIC_SetPriority(USART1_IRQn, 0)` để thấy `configASSERT` bắt lỗi trong STM32CubeIDE, sau đó chỉnh lại đúng `>= 5` để nhớ đời quy tắc ưu tiên ngắt FreeRTOS!',
    vibePrompt: 'Viết lớp bọc thread-safe `bsp_i2c_bus.c` dùng FreeRTOS Mutex bảo vệ I2C1 kết hợp gọi `i2c_bus_recover()` tự động nếu giao dịch trả về lỗi BUSY/TIMEOUT quá 3 lần liên tiếp.',
    vibeChecklist: [
      'Kiểm tra tuyệt đối KHÔNG có lệnh `xSemaphoreTake(xI2cMutex, ...)` nào bị gọi từ trong ISR.',
      'Kiểm tra mọi nhánh `return` sau khi `Take` Mutex đều đã gọi `Give` Mutex trước khi thoát (tránh rò rỉ khóa gây Deadlock!).'
    ]
  },

  /* ==================== E5: BOOTLOADER & ESP-IDF ==================== */
  {
    id: 'lab-15',
    stage: 'E5',
    difficulty: 'Nâng cao',
    title: 'Bài 15: Custom Bootloader STM32 (Kiểm tra CRC32 & Dịch SCB->VTOR nhảy sang App)',
    objective: 'Hiểu sâu phân vùng Flash, cơ chế bảng Vector và cách cập nhật Firmware an toàn cho sản phẩm thực tế.',
    problem: 'Chia Flash STM32F103 (64KB): Bootloader nằm ở `0x0800_0000` (16KB), Application nằm từ `0x0800_4000` (48KB). Viết hàm kiểm tra địa chỉ đỉnh Stack hợp lệ của App (nằm trong vùng SRAM `0x2000_0000..0x2000_5000`), tắt sạch ngắt/SysTick, cập nhật `SCB->VTOR`, đặt lại MSP và nhảy sang chạy Application.',
    starterCode: `#include "stm32f1xx.h"
#include <stdbool.h>

#define APP_START_ADDR  0x08004000UL
#define SRAM_START      0x20000000UL
#define SRAM_END        0x20005000UL

bool is_valid_app(uint32_t app_addr) {
    // TODO: Kiểm tra từ đầu tiên (Initial MSP) có nằm trong [SRAM_START, SRAM_END] không
    return false;
}

void bootloader_jump_to_app(uint32_t app_addr) {
    // TODO: Tắt IRQ, tắt SysTick, đặt SCB->VTOR, __set_MSP, gọi hàm Reset_Handler của App
}`,
    hints: [
      'Kiểm tra MSP: `uint32_t msp = *(volatile uint32_t *)app_addr; return (msp >= SRAM_START && msp <= SRAM_END);` (nhanh gọn để phát hiện vùng App đang trống `0xFFFFFFFF`!).',
      'Địa chỉ `Reset_Handler` của App nằm ngay sau MSP 4 byte: `*(volatile uint32_t *)(app_addr + 4U)`.',
      'Ở dự án Application: bắt buộc sửa `FLASH (rx) : ORIGIN = 0x08004000, LENGTH = 48K` trong Linker Script và đảm bảo hàm `SystemInit()` của App không ghi đè `SCB->VTOR` ngược về `0x08000000`!'
    ],
    solutionCode: `#include "stm32f1xx.h"
#include <stdbool.h>

#define APP_START_ADDR  0x08004000UL
#define SRAM_START      0x20000000UL
#define SRAM_END        0x20005000UL

typedef void (*app_entry_t)(void);

bool is_valid_app(uint32_t app_addr) {
    uint32_t msp   = *(volatile uint32_t *)(app_addr);
    uint32_t reset = *(volatile uint32_t *)(app_addr + 4U);
    bool msp_ok    = (msp >= SRAM_START) && (msp <= SRAM_END);
    bool reset_ok  = (reset >= app_addr) && (reset < 0x08010000UL) && ((reset & 1U) == 1U); // Thumb bit = 1
    return msp_ok && reset_ok;
}

void bootloader_jump_to_app(uint32_t app_addr) {
    if (!is_valid_app(app_addr)) return;

    uint32_t app_msp   = *(volatile uint32_t *)(app_addr);
    uint32_t app_reset = *(volatile uint32_t *)(app_addr + 4U);

    __disable_irq();
    SysTick->CTRL = 0U;
    SysTick->LOAD = 0U;
    SysTick->VAL  = 0U;

    /* Tắt và xóa cờ các ngắt NVIC đã bật trong Bootloader */
    for (uint32_t i = 0; i < 8U; i++) {
        NVIC->ICER[i] = 0xFFFFFFFFUL;
        NVIC->ICPR[i] = 0xFFFFFFFFUL;
    }

    SCB->VTOR = app_addr;           // Dịch bảng Vector ngắt sang vùng App
    __DSB();
    __ISB();
    __set_MSP(app_msp);             // Đặt lại Stack Pointer về đỉnh Stack của App
    __enable_irq();

    ((app_entry_t)app_reset)();     // Nhảy vĩnh viễn sang Application!
}`,
    explain: 'Trên ARM Cortex-M, mọi địa chỉ hàm Thumb đều phải là số lẻ (bit 0 = 1) — kiểm tra thêm `(reset & 1U) == 1U` và xóa sạch `NVIC->ICER/ICPR` giúp bước chuyển giao Bootloader → App mượt mà 100% không bao giờ bị ngắt sót phá hỏng.',
    practiceChallenge: 'Bổ sung lưu 8 byte Metadata ở cuối trang Bootloader chứa `app_size` + `app_crc32`, và chỉ nhảy sang App khi tính CRC32 trên toàn bộ Flash App khớp 100%.',
    vibePrompt: 'Viết script Python host_flasher.py gửi file firmware.bin qua cổng COM UART theo gói 256 byte có ACK/NACK + CRC32 tới STM32 Custom Bootloader, kèm thanh tiến trình hiển thị trên terminal.',
    vibeChecklist: [
      'Kiểm tra xem ở dự án Application, dòng `SCB->VTOR` trong `system_stm32f1xx.c` đã bật `USER_VECT_TAB_ADDRESS` với offset `0x4000` chưa.',
      'Kiểm tra Bootloader có tự nhảy lại chế độ nhận UART khi CRC32 sai (không để biến mạch thành cục gạch!).'
    ]
  },
  {
    id: 'lab-16',
    stage: 'E5',
    difficulty: 'Trung bình',
    title: 'Bài 16: ESP32 ESP-IDF — Wi-Fi Tự Nối Lại (Reconnect) & Gửi Dữ liệu MQTT Chuẩn',
    objective: 'Làm chủ kiến trúc Event Loop của ESP-IDF (C/FreeRTOS chuẩn công nghiệp, vượt khỏi Arduino IDE).',
    problem: 'Viết khung ứng dụng ESP-IDF kết nối Wi-Fi Station từ cấu hình NVS/Kconfig, tự động thử kết nối lại với độ trễ tăng dần nếu mất sóng, và khi có IP (`IP_EVENT_STA_GOT_IP`) thì khởi động `esp_mqtt_client` xuất bản bản tin JSON cảm biến lên topic `lab/stm32/telemetry` mỗi 5 giây.',
    starterCode: `#include "esp_wifi.h"
#include "esp_event.h"
#include "esp_log.h"
#include "mqtt_client.h"

static const char *TAG = "IOT_NODE";
static esp_mqtt_client_handle_t g_mqtt = NULL;

static void net_event_handler(void *arg, esp_event_base_t base, int32_t id, void *data) {
    // TODO: Xử lý WIFI_EVENT_STA_START, WIFI_EVENT_STA_DISCONNECTED, IP_EVENT_STA_GOT_IP
}`,
    hints: [
      'Trước khi dùng Wi-Fi trên ESP-IDF bắt buộc gọi đủ 3 bước: `nvs_flash_init()` → `esp_netif_init()` → `esp_event_loop_create_default()`.',
      'Chỉ gọi `esp_mqtt_client_start(g_mqtt)` SAU khi nhận được sự kiện `IP_EVENT_STA_GOT_IP` (đã có địa chỉ IP thật).',
      'Dùng `esp_mqtt_client_publish(g_mqtt, "lab/stm32/telemetry", json_buf, 0, 1, 0)` với QoS=1 để đảm bảo gói tin tới Broker.'
    ],
    solutionCode: `#include <stdio.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "nvs_flash.h"
#include "esp_wifi.h"
#include "esp_event.h"
#include "esp_log.h"
#include "mqtt_client.h"

static const char *TAG = "IOT_NODE";
static esp_mqtt_client_handle_t g_mqtt = NULL;
static volatile bool g_mqtt_ready = false;

static void mqtt_event_handler(void *arg, esp_event_base_t base, int32_t id, void *data) {
    (void)arg; (void)base; (void)data;
    if (id == MQTT_EVENT_CONNECTED) {
        g_mqtt_ready = true;
        ESP_LOGI(TAG, "MQTT Connected!");
        esp_mqtt_client_subscribe(g_mqtt, "lab/stm32/cmd", 1);
    } else if (id == MQTT_EVENT_DISCONNECTED) {
        g_mqtt_ready = false;
        ESP_LOGW(TAG, "MQTT Disconnected");
    }
}

static void net_event_handler(void *arg, esp_event_base_t base, int32_t id, void *data) {
    (void)arg; (void)data;
    if (base == WIFI_EVENT && id == WIFI_EVENT_STA_START) {
        esp_wifi_connect();
    } else if (base == WIFI_EVENT && id == WIFI_EVENT_STA_DISCONNECTED) {
        g_mqtt_ready = false;
        ESP_LOGW(TAG, "Wi-Fi lost -> reconnecting...");
        esp_wifi_connect();
    } else if (base == IP_EVENT && id == IP_EVENT_STA_GOT_IP) {
        ESP_LOGI(TAG, "Got IP -> Starting MQTT client");
        if (!g_mqtt) {
            esp_mqtt_client_config_t cfg = { .broker.address.uri = "mqtt://broker.emqx.io:1883" };
            g_mqtt = esp_mqtt_client_init(&cfg);
            esp_mqtt_client_register_event(g_mqtt, ESP_EVENT_ANY_ID, mqtt_event_handler, NULL);
            esp_mqtt_client_start(g_mqtt);
        }
    }
}`,
    explain: 'Tách biệt rõ sự kiện mạng (Wi-Fi/IP) với sự kiện ứng dụng (MQTT) là mẫu thiết kế cốt lõi của ESP-IDF. Nhờ đó thiết bị tự phục hồi hoàn toàn khi router nhà bị mất điện rồi bật lại.',
    practiceChallenge: 'Thêm cấu hình **ESP-IDF Native OTA** (`esp_https_ota`) lắng nghe lệnh `"UPDATE"` từ topic `lab/stm32/cmd` và kết hợp chế độ Deep Sleep đánh thức mỗi 60 giây.',
    vibePrompt: 'Tạo dự án ESP-IDF hoàn chỉnh (CMakeLists.txt + main.c + Kconfig.projbuild) đọc cấu hình Wi-Fi/MQTT từ menuconfig, tự reconnect exponential backoff và gửi telemetry JSON kèm RSSI & lượng Free Heap.',
    vibeChecklist: [
      'Không hardcode mật khẩu Wi-Fi thật vào file commit lên Git.',
      'Kiểm tra xem khi mất Wi-Fi có bị gọi `esp_mqtt_client_init` lặp lại nhiều lần gây rò bộ nhớ Heap không.'
    ]
  },

  /* ==================== B2: HƯỚNG B — EMBEDDED LINUX ==================== */
  {
    id: 'lab-17',
    stage: 'B2',
    difficulty: 'Trung bình',
    title: 'Bài 17 [Hướng B]: Lập trình Linux C++ User Space — Đọc Cảm biến I2C Đa luồng POSIX',
    objective: 'Chuyển đổi tư duy từ MCU sang Embedded Linux: thao tác phần cứng qua Device File `/dev/i2c-1` và đa luồng `pthread`/C++17.',
    problem: 'Viết chương trình C++17 chạy trên Raspberry Pi / Ubuntu tạo 2 luồng: luồng 1 đọc 2 byte dữ liệu mỗi 500ms từ `/dev/i2c-1` (qua `open`, `ioctl(I2C_SLAVE)`, `read`) rồi cập nhật biến chia sẻ được bảo vệ bằng `std::mutex`; luồng 2 bắt tín hiệu `SIGINT` (Ctrl+C) để tắt chương trình sạch sẽ (Graceful Shutdown) và đóng file descriptor.',
    starterCode: `#include <iostream>
#include <thread>
#include <mutex>
#include <atomic>
#include <csignal>
#include <fcntl.h>
#include <unistd.h>
#include <sys/ioctl.h>
#include <linux/i2c-dev.h>

static std::atomic<bool> g_running{true};
static void on_sigint(int) { g_running = false; }

int main() {
    std::signal(SIGINT, on_sigint);
    // TODO: Mở /dev/i2c-1, dùng ioctl(fd, I2C_SLAVE, 0x76), tạo thread đọc & thoát sạch khi Ctrl+C
    return 0;
}`,
    hints: [
      'Kiểm tra lỗi ngay sau `open()` và `ioctl()`: nếu `< 0`, in `perror("i2c")` để biết lỗi cụ thể (ví dụ chưa bật I2C trong `raspi-config` hoặc thiếu quyền nhóm `i2c`).',
      'Dùng `std::lock_guard<std::mutex>` để tự động mở khóa mutex ngay cả khi thoát sớm (RAII).',
      'Luôn gọi `t.join()` và `close(fd)` trước khi thoát `main()` để không rò tài nguyên hệ điều hành.'
    ],
    solutionCode: `#include <iostream>
#include <thread>
#include <mutex>
#include <atomic>
#include <chrono>
#include <csignal>
#include <cstdint>
#include <fcntl.h>
#include <unistd.h>
#include <sys/ioctl.h>
#include <linux/i2c-dev.h>

static std::atomic<bool> g_running{true};
static std::mutex g_data_mtx;
static uint8_t g_last_chip_id = 0;

static void on_sigint(int) { g_running = false; }

int main() {
    std::signal(SIGINT, on_sigint);

    int fd = open("/dev/i2c-1", O_RDWR);
    if (fd < 0) {
        perror("Khong mo duoc /dev/i2c-1");
        return 1;
    }
    if (ioctl(fd, I2C_SLAVE, 0x76) < 0) {
        perror("Khong chon duoc dia chi I2C 0x76");
        close(fd);
        return 1;
    }

    std::thread reader([&]() {
        uint8_t reg = 0xD0; // Thanh ghi CHIP_ID của BMP280
        while (g_running) {
            uint8_t id = 0;
            if (write(fd, &reg, 1) == 1 && read(fd, &id, 1) == 1) {
                std::lock_guard<std::mutex> lk(g_data_mtx);
                g_last_chip_id = id;
            }
            std::this_thread::sleep_for(std::chrono::milliseconds(500));
        }
    });

    while (g_running) {
        {
            std::lock_guard<std::mutex> lk(g_data_mtx);
            std::cout << "BMP280 CHIP_ID = 0x" << std::hex << (int)g_last_chip_id << std::dec << std::endl;
        }
        std::this_thread::sleep_for(std::chrono::seconds(1));
    }

    reader.join();
    close(fd);
    std::cout << "Shutdown cleanly!\\n";
    return 0;
}`,
    explain: 'Trên Embedded Linux, ứng dụng không cần tự viết driver I2C cấp thanh ghi vì Kernel đã có sẵn driver chuẩn qua `/dev/i2c-1`. Khả năng bắt `SIGINT`/`SIGTERM` để dừng thread sạch là tiêu chuẩn bắt buộc của dịch vụ `systemd`.',
    practiceChallenge: 'Cross-compile file này trên máy Ubuntu x86 bằng `aarch64-linux-gnu-g++ -O2 -pthread` rồi chép qua `scp` sang Raspberry Pi chạy thử.',
    vibePrompt: 'Xây dựng ứng dụng Embedded Linux C++17 (CMake) đọc dữ liệu khung CAN từ giao diện SocketCAN (`can0`) ở 1 luồng và đẩy bản tin JSON qua TCP/MQTT ở luồng khác, hỗ trợ thoát sạch qua SIGTERM cho systemd.',
    vibeChecklist: [
      'Kiểm tra mọi lời gọi System Call (`open/ioctl/read/write/socket`) đều kiểm tra giá trị âm `< 0`.',
      'Biên dịch với `-Wall -Wextra -fsanitize=thread` trên PC để phát hiện Race Condition sớm.'
    ]
  },
  {
    id: 'lab-18',
    stage: 'B2',
    difficulty: 'Nâng cao',
    title: 'Bài 18 [Hướng B]: Viết Linux Character Device Driver (/dev/my_emb_dev) Hoàn Chỉnh',
    objective: 'Bước chân vào không gian nhân (Kernel Space): tạo thiết bị ký tự thật giao tiếp với User Space bằng echo/cat.',
    problem: 'Viết một Loadable Kernel Module hoàn chỉnh tạo file thiết bị `/dev/my_emb_dev` (tự động tạo node bằng `alloc_chrdev_region`, `cdev_add`, `class_create`, `device_create`). Khi người dùng chạy `echo "ON" > /dev/my_emb_dev` và `cat /dev/my_emb_dev`, Driver lưu/trả chuỗi an toàn qua `copy_from_user()` / `copy_to_user()` và dọn sạch 100% tài nguyên khi `rmmod`.',
    starterCode: `#include <linux/module.h>
#include <linux/fs.h>
#include <linux/cdev.h>
#include <linux/device.h>
#include <linux/uaccess.h>

static dev_t g_dev_num;
static struct cdev g_cdev;
static struct class *g_class;
static char g_kbuf[64] = "OFF\\n";

static ssize_t drv_read(struct file *f, char __user *ubuf, size_t len, loff_t *off) {
    // TODO: Dùng simple_read_from_buffer hoặc copy_to_user + cập nhật *off
    return 0;
}

static ssize_t drv_write(struct file *f, const char __user *ubuf, size_t len, loff_t *off) {
    // TODO: Giới hạn độ dài < sizeof(g_kbuf), gọi copy_from_user()
    return len;
}`,
    hints: [
      'Trong `drv_read`: phải kiểm tra `if (*off > 0) return 0;` (hoặc dùng `simple_read_from_buffer`) nếu không lệnh `cat /dev/my_emb_dev` sẽ đọc lặp vô tận!',
      'Trong `drv_write`: luôn kẹp `size_t n = min(len, sizeof(g_kbuf) - 1);` để chống tràn bộ đệm Kernel (Buffer Overflow gây Kernel Panic!).',
      'Khi `module_exit`: dọn tài nguyên theo đúng THỨ TỰ NGƯỢC LẠI lúc khởi tạo: `device_destroy` → `class_destroy` → `cdev_del` → `unregister_chrdev_region`.'
    ],
    solutionCode: `#include <linux/module.h>
#include <linux/init.h>
#include <linux/fs.h>
#include <linux/cdev.h>
#include <linux/device.h>
#include <linux/uaccess.h>
#include <linux/string.h>

#define DEV_NAME "my_emb_dev"

static dev_t g_dev_num;
static struct cdev g_cdev;
static struct class *g_class;
static char g_kbuf[64] = "OFF\\n";
static size_t g_klen = 4;

static ssize_t drv_read(struct file *f, char __user *ubuf, size_t len, loff_t *off) {
    return simple_read_from_buffer(ubuf, len, off, g_kbuf, g_klen);
}

static ssize_t drv_write(struct file *f, const char __user *ubuf, size_t len, loff_t *off) {
    size_t n = (len < sizeof(g_kbuf) - 1) ? len : (sizeof(g_kbuf) - 1);
    if (copy_from_user(g_kbuf, ubuf, n)) return -EFAULT;
    g_kbuf[n] = '\\0';
    g_klen = n;
    pr_info(DEV_NAME ": received '%s'\\n", g_kbuf);
    return (ssize_t)len;
}

static const struct file_operations g_fops = {
    .owner = THIS_MODULE,
    .read  = drv_read,
    .write = drv_write,
};

static int __init emb_drv_init(void) {
    if (alloc_chrdev_region(&g_dev_num, 0, 1, DEV_NAME) < 0) return -1;
    cdev_init(&g_cdev, &g_fops);
    if (cdev_add(&g_cdev, g_dev_num, 1) < 0) goto err_chr;
    g_class = class_create(DEV_NAME);
    if (IS_ERR(g_class)) goto err_cdev;
    if (IS_ERR(device_create(g_class, NULL, g_dev_num, NULL, DEV_NAME))) goto err_cls;
    pr_info(DEV_NAME ": ready at /dev/%s\\n", DEV_NAME);
    return 0;
err_cls:  class_destroy(g_class);
err_cdev: cdev_del(&g_cdev);
err_chr:  unregister_chrdev_region(g_dev_num, 1);
    return -1;
}

static void __exit emb_drv_exit(void) {
    device_destroy(g_class, g_dev_num);
    class_destroy(g_class);
    cdev_del(&g_cdev);
    unregister_chrdev_region(g_dev_num, 1);
    pr_info(DEV_NAME ": unloaded\\n");
}

module_init(emb_drv_init);
module_exit(emb_drv_exit);
MODULE_LICENSE("GPL");
MODULE_AUTHOR("Embedded Learner");`,
    explain: 'Mẫu `goto err_xxx` (Error Unwinding) là phong cách chuẩn của mã nguồn nhân Linux giúp không bao giờ rò rỉ tài nguyên nếu bất kỳ bước đăng ký nào thất bại. Lưu ý: từ Linux Kernel 6.4+, `class_create(name)` chỉ nhận 1 tham số (Kernel cũ hơn là `class_create(THIS_MODULE, name)`).',
    practiceChallenge: 'Kết nối thêm thư viện `gpiod` trong Kernel (`devm_gpiod_get`) để khi ghi `"1"` vào `/dev/my_emb_dev` thì chân LED thật trên Raspberry Pi sáng lên!',
    vibePrompt: 'Viết Linux Platform Driver (Kernel 6.6+, dùng Device Tree `compatible = "custom,gpio-led"`) kết hợp Character Device và `devm_gpiod_get()`, kèm file Makefile biên dịch out-of-tree và file `.dts` overlay tương ứng.',
    vibeChecklist: [
      'Kiểm tra phiên bản `class_create()` có khớp phiên bản Linux Kernel (`uname -r`) trên máy bạn không.',
      'Kiểm tra mọi con trỏ từ User Space đều đi qua `copy_from_user` / `copy_to_user` và có kiểm tra tràn mảng.'
    ]
  }
];
