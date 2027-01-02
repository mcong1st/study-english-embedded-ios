window.LexiApp = window.LexiApp || {};
window.LexiApp.EMBEDDED_CODING_LABS = window.LexiApp.EMBEDDED_CODING_LABS || [];

/* Bổ sung +12 Bài Code Tay Thực Chiến (nâng tổng 38 → 50 bài):
 * - +6 bài lấp đầy Chặng E3 (Phần cứng, Bring-up, Bus Recovery, Hiệu chuẩn ADC, RS485, Watchdog)
 * - +6 bài nâng cao cho Chặng E4 (FreeRTOS/HSM), E5 (Bootloader/Low-Power) và Track B2 (Linux libgpiod/SocketCAN)
 */
(function () {
  const LABS = window.LexiApp.EMBEDDED_CODING_LABS;
  const existing = new Set(LABS.map((l) => l.id));

  const newLabs = [
    {
      id: 'lab-39', stage: 'E3', difficulty: 'Trung bình',
      title: 'Bài 39: Giải cứu Bus I2C bị treo SDA bằng 9 Xung Clock Bit-Bang (NXP UM10204)',
      objective: 'Xử lý triệt để lỗi kinh điển khi MCU Reset giữa lúc Slave I2C đang kéo SDA xuống mức 0 làm treo cứng bus.',
      problem: 'Khi MCU khởi động lại đột ngột giữa giao dịch đọc I2C, cảm biến Slave vẫn giữ `SDA = 0`, khiến phần cứng I2C STM32 luôn báo cờ `BUSY = 1`. Hãy viết hàm `i2c_bus_recover()` chuyển tạm `SCL/SDA` sang GPIO Open-Drain, phát tối đa 9 xung `SCL` đến khi `SDA == 1`, rồi tạo điều kiện `STOP` chuẩn NXP `UM10204` trước khi khởi tạo lại ngoại vi I2C.',
      starterCode: `#include <stdint.h>
#include <stdbool.h>

void gpio_set_od_mode(uint8_t pin);
void gpio_write(uint8_t pin, bool high);
bool gpio_read(uint8_t pin);
void delay_us(uint32_t us);

#define PIN_SCL 6
#define PIN_SDA 7

bool i2c_bus_recover(void) {
    // TODO: 1) Cấu hình Open-Drain, thả cả SCL & SDA lên 1
    // TODO: 2) Nếu SDA == 0, phát tối đa 9 xung SCL (~100 kHz -> 5 us/nửa chu kỳ)
    // TODO: 3) Tạo STOP condition: kéo SDA=0 khi SCL=0 -> kéo SCL=1 -> thả SDA=1
    return false;
}`,
      hints: [
        'Chuẩn NXP UM10204 §3.1.16 quy định tối đa 9 xung SCL đủ để Slave hoàn tất 8 bit dữ liệu + 1 bit ACK và nhả SDA.',
        'Luôn dùng chế độ Open-Drain (không dùng Push-Pull!) để tránh chập ngắn mạch nếu Slave đang kéo SDA xuống GND.'
      ],
      solutionCode: `bool i2c_bus_recover(void) {
    gpio_set_od_mode(PIN_SCL);
    gpio_set_od_mode(PIN_SDA);
    gpio_write(PIN_SCL, true);
    gpio_write(PIN_SDA, true);
    delay_us(5);

    for (int i = 0; i < 9 && !gpio_read(PIN_SDA); i++) {
        gpio_write(PIN_SCL, false);
        delay_us(5);
        gpio_write(PIN_SCL, true);
        delay_us(5);
    }

    // Tạo điều kiện STOP hợp lệ (SDA 0 -> 1 khi SCL = 1)
    gpio_write(PIN_SCL, false);
    delay_us(5);
    gpio_write(PIN_SDA, false);
    delay_us(5);
    gpio_write(PIN_SCL, true);
    delay_us(5);
    gpio_write(PIN_SDA, true);
    delay_us(5);

    return gpio_read(PIN_SDA);
}`,
      explain: 'Cơ chế này bắt buộc phải chạy ở đầu hàm khởi tạo I2C và trong nhánh xử lý `HAL_I2C_ERROR_TIMEOUT` trên mọi bo mạch sản xuất thực tế.',
      practiceChallenge: 'Mở rộng thêm kiểm tra xem `SCL` có bị Slave kéo giữ (Clock Stretching timeout > 25 ms chuẩn SMBus) hay không.',
      vibePrompt: 'Write a unit test in C using mock GPIO functions verifying that i2c_bus_recover() recovers a slave releasing SDA after 4 SCL clocks and returns false if SDA stays permanently shorted to GND.',
      vibeChecklist: ['Dùng Open-Drain không đẩy Push-Pull', 'Phát tối đa 9 xung SCL với delay >= 5 µs', 'Tạo đúng thứ tự STOP trước khi bật lại I2C peripheral']
    },
    {
      id: 'lab-40', stage: 'E3', difficulty: 'Trung bình–Khá',
      title: 'Bài 40: Driver Flash SPI W25Qxx dùng DMA Không Chặn + Kiểm tra Toàn vẹn CRC16-CCITT',
      objective: 'Kết hợp giao tiếp SPI tốc độ cao, quản lý chân `nCS` đúng timing và xác thực dữ liệu cấu hình lưu trong Flash ngoài bằng CRC16.',
      problem: 'Cấu hình hiệu chuẩn cảm biến (`struct CalibRecord`) được lưu trên Flash SPI `W25Q64`. Hãy viết hàm tính `crc16_ccitt()`, hàm đóng gói và hàm đọc/xác thực bản ghi từ Flash (kiểm tra Magic Header + CRC16 trước khi chấp nhận dữ liệu).',
      starterCode: `#include <stdint.h>
#include <stddef.h>
#include <stdbool.h>

#define CALIB_MAGIC 0x43414C31UL /* "CAL1" */

typedef struct __attribute__((packed)) {
    uint32_t magic;
    float    gain;
    float    offset;
    uint16_t crc16;
} CalibRecord;

uint16_t crc16_ccitt(const uint8_t *data, size_t len) {
    // TODO: Poly 0x1021, Init 0xFFFF
    return 0;
}

bool calib_validate(const CalibRecord *rec) {
    // TODO: Kiểm tra magic và crc16 trên các byte trước trường crc16
    return false;
}`,
      hints: [
        'CRC16-CCITT dùng đa thức `0x1021`, giá trị khởi tạo `0xFFFF`.',
        'Tính CRC trên `offsetof(CalibRecord, crc16)` byte để không phụ thuộc padding.'
      ],
      solutionCode: `uint16_t crc16_ccitt(const uint8_t *data, size_t len) {
    uint16_t crc = 0xFFFFU;
    for (size_t i = 0; i < len; i++) {
        crc ^= (uint16_t)data[i] << 8;
        for (int b = 0; b < 8; b++) {
            crc = (crc & 0x8000U) ? (uint16_t)((crc << 1) ^ 0x1021U) : (uint16_t)(crc << 1);
        }
    }
    return crc;
}

bool calib_validate(const CalibRecord *rec) {
    if (!rec || rec->magic != CALIB_MAGIC) return false;
    uint16_t calc = crc16_ccitt((const uint8_t *)rec, offsetof(CalibRecord, crc16));
    return calc == rec->crc16;
}`,
      explain: 'Bất kỳ dữ liệu nào lưu trên Flash/EEPROM đều có nguy cơ mất điện giữa chừng khi ghi; kiểm tra `Magic + CRC16` (kèm 2 bản sao A/B) đảm bảo firmware không bao giờ nạp hệ số rác.',
      practiceChallenge: 'Bổ sung hàm ghi 2 trang luân phiên (Double-Buffered Config với bộ đếm `seq_num`) để chống mất dữ liệu khi rút điện giữa lúc Erase/Program.',
      vibePrompt: 'Add a wear-leveled A/B config storage layer on top of CalibRecord using seq_num and CRC16-CCITT.',
      vibeChecklist: ['Dùng offsetof thay vì hardcode size', 'Kiểm tra cờ WIP của W25Qxx trước khi đọc/ghi', 'Giữ nCS ở mức thấp suốt khung lệnh DMA']
    },
    {
      id: 'lab-41', stage: 'E3', difficulty: 'Trung bình',
      title: 'Bài 41: Hiệu chuẩn ADC STM32 bằng `VREFINT_CAL` & Tính Nhiệt độ NTC (Steinhart-Hart Beta)',
      objective: 'Loại bỏ sai số điện áp nguồn 3.3V khi đo cảm biến Analog và chuyển đổi điện trở nhiệt NTC sang độ C chính xác.',
      problem: 'Nguồn 3.3V thực tế có thể trôi từ `3.22 V` đến `3.38 V` làm sai kết quả ADC 12-bit. Hãy viết hàm tính điện áp `VDDA_mV` thực từ kênh nội `VREFINT` (`VREFINT_CAL` đo tại nhà máy ST ở `3.3V`), sau đó tính điện trở `R_ntc` và nhiệt độ `°C` dùng phương trình Beta (`B = 3950 K`, `R0 = 10 kΩ` ở `25°C`).',
      starterCode: `#include <stdint.h>
#include <math.h>

uint32_t adc_calc_vdda_mv(uint16_t vrefint_cal, uint16_t vrefint_raw) {
    // TODO: VDDA_mV = 3300 * vrefint_cal / vrefint_raw
    return 0;
}

float ntc_temp_c(uint16_t adc_raw, float r_pullup, float r0, float beta) {
    // TODO: Cầu chia ratiometric R_pullup (lên VDDA) + NTC (xuống GND)
    return 0.0f;
}`,
      hints: [
        'Cầu chia ratiometric `R_ntc = R_pullup * adc_raw / (4095 - adc_raw)` tự triệt tiêu hoàn toàn sai số `VDDA`!',
        'Công thức Beta: `1/T = 1/298.15 + (1/beta) * ln(R_ntc / r0)`, rồi trừ `273.15`.'
      ],
      solutionCode: `uint32_t adc_calc_vdda_mv(uint16_t vrefint_cal, uint16_t vrefint_raw) {
    if (vrefint_raw == 0U) return 3300U;
    return (3300UL * (uint32_t)vrefint_cal) / (uint32_t)vrefint_raw;
}

float ntc_temp_c(uint16_t adc_raw, float r_pullup, float r0, float beta) {
    if (adc_raw == 0U || adc_raw >= 4095U) return -273.15f; // Báo lỗi hở/chập cảm biến!
    float r_ntc = r_pullup * ((float)adc_raw / (4095.0f - (float)adc_raw));
    float inv_t = (1.0f / 298.15f) + (logf(r_ntc / r0) / beta);
    return (1.0f / inv_t) - 273.15f;
}`,
      explain: 'Kết hợp đo tỷ lệ (Ratiometric) cho cảm biến điện trở và bù `VREFINT_CAL` cho cảm biến xuất áp tuyệt đối là kỹ thuật chuẩn trên mọi bo đo lường công nghiệp.',
      practiceChallenge: 'Thay hàm `logf()` tốn chu kỳ CPU bằng bảng tra cứu nội suy tuyến tính (LUT 33 điểm) dùng số nguyên `int16_t` (đơn vị `0.1 °C`).',
      vibePrompt: 'Generate a 33-point integer lookup table in C for a 10k B=3950 NTC with 10k pull-up returning temperature in tenths of a degree Celsius.',
      vibeChecklist: ['Kiểm tra biên 0 và 4095 để phát hiện đứt/chập dây NTC', 'Dùng công thức ratiometric tránh phụ thuộc VDDA', 'Không chia cho 0 ở vrefint_raw']
    },
    {
      id: 'lab-42', stage: 'E3', difficulty: 'Trung bình–Khá',
      title: 'Bài 42: Giám sát Dòng/Công suất INA226 (Kelvin Shunt) & Ngắt Chốt Quá dòng Phần cứng',
      objective: 'Tính thanh ghi Calibration của IC đo dòng `INA226` qua điện trở Shunt `10 mΩ` Kelvin 4 dây và viết logic chống báo giả (Debounce Fault Latch).',
      problem: 'Bo mạch dùng `INA226` với Shunt `R_shunt = 0.01 Ω`, mục tiêu đo tối đa `I_max = 10 A`. Hãy viết hàm tính `Current_LSB` & thanh ghi `CAL = 0.00512 / (Current_LSB * R_shunt)` theo Datasheet TI `INA226`, và viết hàm lọc quá dòng liên tiếp 3 mẫu trước khi kéo chân `nLOAD_EN = 0` ngắt MOSFET.',
      starterCode: `#include <stdint.h>
#include <stdbool.h>

uint16_t ina226_calc_cal(float r_shunt_ohm, float current_lsb_a) {
    // TODO: CAL = 0.00512 / (current_lsb_a * r_shunt_ohm)
    return 0;
}

typedef struct {
    int32_t limit_ma;
    uint8_t trip_count;
    uint8_t consecutive;
    bool    latched_fault;
} OverCurrentGuard;

bool oc_guard_update(OverCurrentGuard *g, int32_t current_ma) {
    // TODO: Tăng bộ đếm nếu quá dòng, reset về 0 nếu an toàn, chốt latched_fault khi đạt trip_count
    return false;
}`,
      hints: [
        'Với `I_max = 10 A`, `Current_LSB = 10 / 32768 ≈ 0.000305 A`, làm tròn đẹp lên `0.0005 A` (`0.5 mA/bit`) → `CAL = 0.00512 / (0.0005 * 0.01) = 1024` (`0x0400`)!',
        'Fault Latch chỉ được xóa khi có lệnh reset chủ động từ người dùng sau khi hết ngắn mạch.'
      ],
      solutionCode: `uint16_t ina226_calc_cal(float r_shunt_ohm, float current_lsb_a) {
    float cal = 0.00512f / (current_lsb_a * r_shunt_ohm);
    if (cal > 65535.0f) return 65535U;
    return (uint16_t)(cal + 0.5f);
}

bool oc_guard_update(OverCurrentGuard *g, int32_t current_ma) {
    if (g->latched_fault) return true;
    int32_t mag = (current_ma < 0) ? -current_ma : current_ma;
    if (mag >= g->limit_ma) {
        if (++g->consecutive >= g->trip_count) {
            g->latched_fault = true;
        }
    } else {
        g->consecutive = 0U;
    }
    return g->latched_fault;
}`,
      explain: 'Bắt buộc kết hợp ngưỡng cảnh báo phần cứng `ALERT` của INA226 (đáp ứng nhanh < 1 ms) với tầng chốt phần mềm để vừa bỏ qua dòng khởi động tụ (inrush) vừa bảo vệ tải chắc chắn.',
      practiceChallenge: 'Thêm ngưỡng ngắt tức thì (Instant Short-Circuit Trip ở `2.5 × limit_ma`) bỏ qua bộ đếm debounce.',
      vibePrompt: 'Extend OverCurrentGuard with an instant short-circuit threshold and an explicit reset function with cooldown timer.',
      vibeChecklist: ['Kiểm tra trị tuyệt đối dòng (hỗ trợ dòng 2 chiều)', 'Làm tròn chuẩn thanh ghi CAL không tràn uint16_t', 'Chốt fault không tự đóng lại ngẫu nhiên gây cháy tải']
    },
    {
      id: 'lab-43', stage: 'E3', difficulty: 'Cơ bản–Trung bình',
      title: 'Bài 43: Ghi Nhật ký Nguyên nhân Reset (`RCC_CSR`) & Independent Watchdog (IWDG)',
      objective: 'Chẩn đoán lỗi treo mạch ngoài hiện trường bằng cách đọc thanh ghi cờ Reset phần cứng ngay đầu `main()` trước khi xóa cờ.',
      problem: 'Thiết bị cài đặt ở nhà máy thỉnh thoảng tự khởi động lại lúc nửa đêm. Hãy viết hàm đọc các bit cờ trong thanh ghi `RCC->CSR` (`BOR`, `PIN`, `POR`, `SFT`, `IWDG`, `WWDG`), lưu nguyên nhân và tăng bộ đếm vào thanh ghi Backup SRAM không mất khi Reset, rồi xóa cờ `RMVF`.',
      starterCode: `#include <stdint.h>

typedef enum {
    RST_UNKNOWN = 0,
    RST_BROWNOUT,
    RST_PIN,
    RST_SOFTWARE,
    RST_IWDG,
    RST_WWDG
} ResetCause;

#define CSR_BORRSTF  (1UL << 25)
#define CSR_PINRSTF  (1UL << 26)
#define CSR_SFTRSTF  (1UL << 28)
#define CSR_IWDGRSTF (1UL << 29)
#define CSR_WWDGRSTF (1UL << 30)
#define CSR_RMVF     (1UL << 24)

ResetCause parse_and_clear_reset_cause(volatile uint32_t *rcc_csr) {
    // TODO: Đọc nguyên nhân theo đúng thứ tự ưu tiên (IWDG/WWDG/SFT/BOR trước PIN!) rồi ghi RMVF
    return RST_UNKNOWN;
}`,
      hints: [
        'Trên STM32, cờ `PINRSTF` thường bật đồng thời cùng `BORRSTF` hay `PORRSTF`, nên phải kiểm tra `IWDG`, `WWDG`, `SFT`, `BOR` TRƯỚC `PIN`!',
        'Nếu quên set bit `RMVF` sau khi đọc, các cờ cũ sẽ dính mãi sang lần Reset tiếp theo gây chẩn đoán sai!'
      ],
      solutionCode: `ResetCause parse_and_clear_reset_cause(volatile uint32_t *rcc_csr) {
    uint32_t csr = *rcc_csr;
    ResetCause cause = RST_UNKNOWN;

    if (csr & CSR_IWDGRSTF)      cause = RST_IWDG;
    else if (csr & CSR_WWDGRSTF) cause = RST_WWDG;
    else if (csr & CSR_SFTRSTF)  cause = RST_SOFTWARE;
    else if (csr & CSR_BORRSTF)  cause = RST_BROWNOUT;
    else if (csr & CSR_PINRSTF)  cause = RST_PIN;

    *rcc_csr |= CSR_RMVF; // Xóa sạch cờ cho lần khởi động kế tiếp
    return cause;
}`,
      explain: 'Nhờ log `ResetCause`, bạn phân biệt ngay trong 1 giây: lỗi do phần mềm treo (`RST_IWDG`), lỗi do nguồn sập áp khi bật tải (`RST_BROWNOUT`), hay do nhiễu ESD đánh vào chân `NRST` (`RST_PIN`)!',
      practiceChallenge: 'Viết thêm cơ chế "Watchdog Task Voting": chỉ gọi `iwdg_kick()` khi cả 3 tác vụ `Sensor`, `Comms`, `Control` đều đã điểm danh trong chu kỳ 1 giây.',
      vibePrompt: 'Implement a 3-task watchdog health bitmap voting pattern in C so IWDG only refreshes when every task checks in.',
      vibeChecklist: ['Kiểm tra cờ cụ thể trước PINRSTF', 'Ghi bit RMVF sau khi đọc', 'Dùng con trỏ volatile cho thanh ghi RCC_CSR']
    },
    {
      id: 'lab-44', stage: 'E3', difficulty: 'Trung bình–Khá',
      title: 'Bài 44: Giao thức Công nghiệp RS485 Half-Duplex Modbus RTU (CRC16 & Điều khiển Chân `DE/RE`)',
      objective: 'Làm chủ giao tiếp công nghiệp RS485 2 dây: tính CRC16 Modbus (polynomial `0xA001`) và chuyển hướng thu/phát `DE/RE` chính xác bằng cờ `TC` (Transmission Complete) chứ KHÔNG phải `TXE`!',
      problem: 'Lỗi phổ biến nhất khi code RS485 là tắt chân `DE = 0` ngay khi cờ `TXE` (Transmit Data Register Empty) bật — khiến byte cuối cùng bị cắt cụt trên đường dây! Hãy viết hàm tính `modbus_crc16()` và trình tự gửi khung RS485 chuẩn đợi đúng cờ `TC` (Shift Register rỗng hoàn toàn).',
      starterCode: `#include <stdint.h>
#include <stddef.h>
#include <stdbool.h>

uint16_t modbus_crc16(const uint8_t *buf, size_t len) {
    // TODO: Init 0xFFFF, dịch phải, XOR 0xA001 nếu bit 0 == 1
    return 0;
}

void rs485_set_tx(bool enable);
void uart_send_byte(uint8_t b);
bool uart_is_txe(void);
bool uart_is_tc(void);

void rs485_send_frame(const uint8_t *frame, size_t len) {
    // TODO: Bật DE -> gửi từng byte theo TXE -> ĐỢI CỜ TC -> tắt DE về chế độ nhận
}`,
      hints: [
        'Modbus RTU CRC16 truyền **Low Byte trước, High Byte sau** (Little-Endian) — ngược với nhiều giao thức khác!',
        'Cờ `TXE` chỉ báo thanh ghi đệm TDR trống, còn byte cuối vẫn đang được dịch ra chân TX trong Shift Register; chỉ khi `TC == 1` bit Stop cuối mới thực sự rời chân TX!'
      ],
      solutionCode: `uint16_t modbus_crc16(const uint8_t *buf, size_t len) {
    uint16_t crc = 0xFFFFU;
    for (size_t i = 0; i < len; i++) {
        crc ^= buf[i];
        for (int b = 0; b < 8; b++) {
            crc = (crc & 0x0001U) ? (uint16_t)((crc >> 1) ^ 0xA001U) : (uint16_t)(crc >> 1);
        }
    }
    return crc;
}

void rs485_send_frame(const uint8_t *frame, size_t len) {
    if (!frame || len == 0U) return;
    rs485_set_tx(true);
    for (size_t i = 0; i < len; i++) {
        while (!uart_is_txe()) { /* wait TDR empty */ }
        uart_send_byte(frame[i]);
    }
    while (!uart_is_tc()) { /* BẮT BUỘC đợi shift register phát xong bit Stop cuối! */ }
    rs485_set_tx(false);
}`,
      explain: 'Kết hợp chờ cờ `TC` trong firmware với cặp điện trở Fail-Safe Bias (`560 Ω`–`1 kΩ`) + Termination `120 Ω` trên PCB đảm bảo truyền RS485 xa 1.000 mét sạch 0 lỗi.',
      practiceChallenge: 'Chuyển `rs485_send_frame()` sang dùng DMA TX + ngắt `USART_IT_TC` để không phải `while()` chờ chặn CPU.',
      vibePrompt: 'Refactor rs485_send_frame to use STM32 UART DMA TX and disable DE inside the TC interrupt callback.',
      vibeChecklist: ['CRC16 dùng 0xA001 dịch phải', 'Đợi cờ TC chứ không dừng ở TXE', 'Tắt DE về RX ngay sau TC để không bỏ lỡ phản hồi của Slave']
    },
    {
      id: 'lab-45', stage: 'E4', difficulty: 'Khá',
      title: 'Bài 45: FreeRTOS Zero-Copy `StreamBuffer` từ Ngắt UART DMA (`xStreamBufferSendFromISR`)',
      objective: 'Truyền luồng byte tốc độ cao từ ngắt UART DMA sang Task phân tích gói tin mà không tốn chi phí Queue từng byte và đảm bảo đánh thức tức thì.',
      problem: 'Khi nhận UART ở `921600 bps`, đẩy từng byte vào `xQueueSendFromISR()` làm CPU nghẽn vì overhead ngắt quá lớn. Hãy viết callback DMA `uart_dma_rx_isr()` đẩy nguyên khối dữ liệu vào `StreamBufferHandle_t` và gọi `portYIELD_FROM_ISR()`, kèm Task đọc với `xStreamBufferReceive()`.',
      starterCode: `#include <stdint.h>
#include <stddef.h>

/* Giả lập chữ ký API FreeRTOS chuẩn */
typedef void *StreamBufferHandle_t;
typedef long BaseType_t;
#define pdFALSE 0
size_t xStreamBufferSendFromISR(StreamBufferHandle_t sb, const void *data, size_t len, BaseType_t *woken);
size_t xStreamBufferReceive(StreamBufferHandle_t sb, void *buf, size_t max_len, uint32_t timeout);
void portYIELD_FROM_ISR(BaseType_t woken);

static StreamBufferHandle_t g_uart_sb;

void uart_dma_rx_isr(const uint8_t *chunk, size_t len) {
    // TODO: Gửi cả khối chunk từ ISR và yield nếu có Task ưu tiên cao thức dậy
}`,
      hints: [
        'Khởi tạo `BaseType_t xHigherPriorityTaskWoken = pdFALSE;` trên stack của ISR.',
        'StreamBuffer tối ưu cực mạnh cho mô hình Single-Producer (1 ISR) → Single-Consumer (1 Parser Task).'
      ],
      solutionCode: `void uart_dma_rx_isr(const uint8_t *chunk, size_t len) {
    BaseType_t woken = pdFALSE;
    if (g_uart_sb && chunk && len > 0U) {
        (void)xStreamBufferSendFromISR(g_uart_sb, chunk, len, &woken);
        portYIELD_FROM_ISR(woken);
    }
}

void uart_parser_task(void *arg) {
    (void)arg;
    uint8_t rx_buf[128];
    for (;;) {
        size_t n = xStreamBufferReceive(g_uart_sb, rx_buf, sizeof(rx_buf), 100U);
        if (n > 0U) {
            /* Xử lý trọn khối n byte trong ngữ cảnh Task */
        }
    }
}`,
      explain: 'Dùng `StreamBuffer` giảm tới 5–10× chu kỳ CPU so với `Queue` từng byte, giữ ISR cực gọn dưới vài micro-giây đúng chuẩn RTOS.',
      practiceChallenge: 'Thêm bộ đếm `dropped_bytes` khi giá trị trả về của `xStreamBufferSendFromISR` nhỏ hơn `len` để phát hiện tràn bộ đệm.',
      vibePrompt: 'Add overflow drop telemetry and DMA Half-Transfer/IDLE-Line integration for STM32 UART with FreeRTOS StreamBuffer.',
      vibeChecklist: ['Khởi tạo woken = pdFALSE', 'Gọi portYIELD_FROM_ISR(woken)', 'Không gọi API blocking trong ISR']
    },
    {
      id: 'lab-46', stage: 'E4', difficulty: 'Khá',
      title: 'Bài 46: Máy Trạng thái Sạc Pin Li-Ion 3 Pha (Pre-Charge → CC → CV → Done / Fault)',
      objective: 'Xây dựng Finite State Machine (FSM) bằng bảng hàm hoặc `switch-case` sạch sẽ, an toàn tuyệt đối (không để sót trạng thái lỗi nhiệt/quá áp).',
      problem: 'Pin Li-Ion 1S cần chu trình sạc chuẩn an toàn: `< 3.0 V` sạc mồi `Pre-Charge` (`0.1C`); `3.0–4.2 V` sạc dòng hằng `CC`; chạm `4.2 V` giữ áp hằng `CV` tới khi dòng tụt `< 50 mA` → `DONE`; bất cứ lúc nào nhiệt độ ngoài `[0°C, 45°C]` hoặc áp `> 4.25 V` → lập tức nhảy sang `FAULT`!',
      starterCode: `#include <stdint.h>

typedef enum { CHG_IDLE, CHG_PRECHARGE, CHG_CC, CHG_CV, CHG_DONE, CHG_FAULT } ChgState;

typedef struct {
    int16_t vbat_mv;
    int16_t ibat_ma;
    int16_t temp_c;
} ChgMeas;

ChgState charger_fsm_step(ChgState st, const ChgMeas *m) {
    // TODO: 1) Kiểm tra điều kiện an toàn toàn cục (nhiệt độ & quá áp) trước tiên!
    // TODO: 2) Chuyển trạng thái theo vbat_mv và ibat_ma
    return st;
}`,
      hints: [
        'Luật vàng của hệ thống an toàn: kiểm tra điều kiện `FAULT` (quá áp/quá nhiệt) ở ngay ĐẦU hàm trước mọi nhánh trạng thái khác!',
        'Từ `CHG_FAULT` chỉ cho phép thoát về `CHG_IDLE` khi nhiệt độ/áp đã quay về vùng có độ trễ an toàn (Hysteresis).'
      ],
      solutionCode: `ChgState charger_fsm_step(ChgState st, const ChgMeas *m) {
    if (m->temp_c < 0 || m->temp_c > 45 || m->vbat_mv > 4250) {
        return CHG_FAULT;
    }
    switch (st) {
        case CHG_IDLE:
            return (m->vbat_mv < 3000) ? CHG_PRECHARGE : CHG_CC;
        case CHG_PRECHARGE:
            return (m->vbat_mv >= 3000) ? CHG_CC : CHG_PRECHARGE;
        case CHG_CC:
            return (m->vbat_mv >= 4200) ? CHG_CV : CHG_CC;
        case CHG_CV:
            return (m->ibat_ma <= 50) ? CHG_DONE : CHG_CV;
        case CHG_DONE:
            return (m->vbat_mv < 4050) ? CHG_CC : CHG_DONE; // Hysteresis sạc bù
        case CHG_FAULT:
        default:
            return (m->temp_c >= 5 && m->temp_c <= 40 && m->vbat_mv < 4200) ? CHG_IDLE : CHG_FAULT;
    }
}`,
      explain: 'Bố trí khối kiểm tra an toàn (Safety Guard) lên đầu cùng Hysteresis (`4050 mV`, `5–40°C`) giúp máy trạng thái không bao giờ chattering hay gây cháy pin.',
      practiceChallenge: 'Thêm bộ đếm Safety Timeout (quá 30 phút ở `PRECHARGE` mà pin không lên được `3.0 V` thì kết luận pin hỏng và chốt `CHG_FAULT`).',
      vibePrompt: 'Write Unity C unit tests covering every transition and safety fault edge case of charger_fsm_step.',
      vibeChecklist: ['Ưu tiên kiểm tra FAULT toàn cục trước', 'Có Hysteresis chống nhảy liên tục giữa DONE và CC', 'Không bỏ sót nhánh default']
    },
    {
      id: 'lab-47', stage: 'E5', difficulty: 'Nâng cao',
      title: 'Bài 47: Custom Bootloader ARM Cortex-M — Xác thực CRC32, Dời `SCB->VTOR` & Nhảy App An toàn',
      objective: 'Nắm trọn cơ chế khởi động 2 tầng trên ARM Cortex-M: kiểm tra toàn vẹn ảnh Application, dọn sạch ngắt/SysTick, nạp `MSP`, cập nhật `VTOR` và nhảy tới `Reset_Handler`.',
      problem: 'Bootloader nằm tại `0x08000000` (32 KB), Application nằm tại `0x08008000`. Hãy viết hàm `bootloader_jump_to_app(uint32_t app_addr)` kiểm tra tính hợp lệ của Stack Pointer đầu bảng vector (phải nằm trong dải SRAM `0x20000000–0x20020000`), tắt ngắt + SysTick, gán `SCB->VTOR = app_addr`, đặt `MSP` và nhảy vào Reset Handler.',
      starterCode: `#include <stdint.h>
#include <stdbool.h>

#define SRAM_START 0x20000000UL
#define SRAM_END   0x20020000UL

typedef void (*pFunction)(void);

bool is_valid_app_header(uint32_t app_addr) {
    uint32_t msp   = *(volatile uint32_t *)(app_addr);
    uint32_t reset = *(volatile uint32_t *)(app_addr + 4UL);
    // TODO: Kiểm tra msp nằm trong SRAM và reset handler có bit Thumb (bit 0 == 1) & nằm trong Flash
    return false;
}`,
      hints: [
        'Trên ARM Cortex-M (Thumb-2), địa chỉ mọi hàm/Reset_Handler trong Vector Table luôn có bit 0 bằng `1` (`(reset & 1UL) == 1UL`)!',
        'Trước khi nhảy phải gọi `__disable_irq()`, tắt `SysTick->CTRL = 0`, xóa các cờ pending trong NVIC, cập nhật `SCB->VTOR`, thực hiện `__DSB(); __ISB();` rồi mới gọi `entry()`!'
      ],
      solutionCode: `bool is_valid_app_header(uint32_t app_addr) {
    uint32_t msp   = *(volatile uint32_t *)(app_addr);
    uint32_t reset = *(volatile uint32_t *)(app_addr + 4UL);
    bool msp_ok   = (msp >= SRAM_START) && (msp <= SRAM_END) && ((msp & 0x3UL) == 0UL);
    bool reset_ok = ((reset & 1UL) == 1UL) && (reset > app_addr) && (reset < 0x08100000UL);
    return msp_ok && reset_ok;
}

/* Trình tự nhảy trên phần cứng thật ARM Cortex-M:
void bootloader_jump_to_app(uint32_t app_addr) {
    uint32_t app_msp   = *(volatile uint32_t *)(app_addr);
    uint32_t app_reset = *(volatile uint32_t *)(app_addr + 4UL);
    __disable_irq();
    SysTick->CTRL = 0; SysTick->LOAD = 0; SysTick->VAL = 0;
    SCB->VTOR = app_addr;
    __DSB(); __ISB();
    __set_MSP(app_msp);
    ((pFunction)app_reset)();
} */`,
      explain: 'Nếu quên tắt `SysTick` hoặc quên dời `SCB->VTOR`, ngay khi ngắt đầu tiên xảy ra CPU sẽ nhảy ngược về bảng vector của Bootloader gây HardFault tức thì!',
      practiceChallenge: 'Bổ sung kiểm tra `CRC32` trên toàn bộ kích thước ảnh App lưu trong cấu trúc Header trước khi gọi `bootloader_jump_to_app()`.',
      vibePrompt: 'Write an A/B dual-slot bootloader selector in C with CRC32 verification and fallback to the healthy slot.',
      vibeChecklist: ['Kiểm tra MSP nằm trong SRAM và thẳng hàng 4 byte', 'Kiểm tra bit Thumb (bit 0 == 1) của Reset_Handler', 'Dùng __DSB() / __ISB() sau khi cập nhật SCB->VTOR']
    },
    {
      id: 'lab-48', stage: 'E5', difficulty: 'Khá–Nâng cao',
      title: 'Bài 48: Tối ưu Tiêu thụ Pin Cấp `µA` (Chế độ Stop2 + Tắt GPIO Thả nổi + Phục hồi PLL)',
      objective: 'Nắm quy trình đưa vi điều khiển xuống chế độ ngủ sâu vài micro-ampe giúp thiết bị IoT chạy pin AA/Li-SOCl2 nhiều năm.',
      problem: 'Một bo cảm biến ngủ sâu vẫn ăn `450 µA` thay vì `3 µA` theo Datasheet! Nguyên nhân: các chân GPIO không dùng vẫn để ở chế độ Input thả nổi (rò dòng Schmitt trigger) và quên phục hồi PLL sau khi thoát Stop Mode. Hãy viết trình tự chuẩn `enter_stop_mode()` & `exit_stop_mode()`.',
      starterCode: `#include <stdint.h>

void gpio_set_all_unused_to_analog(void);
void disable_systick_irq(void);
void enable_systick_irq(void);
void pwr_enter_stop2_wfi(void);
void clock_restore_hse_pll(void);

void low_power_sleep_cycle(void) {
    // TODO: 1) Chuyển GPIO không dùng sang Analog Mode (ngắt đệm Schmitt Trigger!)
    // TODO: 2) Tắt SysTick để tránh đánh thức sau 1 ms
    // TODO: 3) Vào Stop2 bằng WFI
    // TODO: 4) Sau khi RTC đánh thức: khôi phục HSE + PLL và bật lại SysTick
}`,
      hints: [
        'Trên STM32, đặt chân GPIO chưa dùng sang chế độ **Analog (`MODER = 11`)** sẽ ngắt hoàn toàn cổng đệm đầu vào Schmitt Trigger, triệt tiêu dòng rò shoot-through!',
        'Khi thoát khỏi Stop Mode, STM32 tự động chạy lại bằng xung nội chậm `HSI/MSI` — nếu quên gọi lại cấu hình `HSE + PLL`, UART/SPI sẽ sai sạch baudrate!'
      ],
      solutionCode: `void low_power_sleep_cycle(void) {
    gpio_set_all_unused_to_analog();
    disable_systick_irq();

    /* Vào chế độ ngủ sâu Stop2 — CPU dừng hoàn toàn, giữ nguyên SRAM & thanh ghi */
    pwr_enter_stop2_wfi();

    /* Điểm tiếp tục sau khi ngắt RTC Wakeup hoặc EXTI đánh thức */
    clock_restore_hse_pll();
    enable_systick_irq();
}`,
      explain: 'Kết hợp Analog Mode cho chân trống, cắt nguồn cảm biến ngoài bằng Load Switch P-MOSFET và ngủ Stop2 giúp kéo dòng ngủ từ `450 µA` xuống `< 3 µA` (pin 2000 mAh chạy > 5 năm!).',
      practiceChallenge: 'Tính tổng thời lượng pin (ngày/năm) khi mạch ngủ ở `3 µA` suốt `59.5 giây` và thức dậy đo + gửi LoRa ở `45 mA` trong `0.5 giây`.',
      vibePrompt: 'Write a C battery life estimator calculating average current and runtime in years from sleep/active/TX duty cycles.',
      vibeChecklist: ['Chuyển chân trống sang Analog (không để Input thả nổi)', 'Tắt SysTick trước WFI', 'Khôi phục lại PLL sau khi thoát Stop Mode']
    },
    {
      id: 'lab-49', stage: 'B2', difficulty: 'Trung bình–Khá',
      title: 'Bài 49: Embedded Linux — Điều khiển GPIO & SPI từ User-Space chuẩn mới (`libgpiod` & `spidev`)',
      objective: 'Viết ứng dụng C trên Embedded Linux dùng chuẩn `ioctl` của `spidev` và `libgpiod` (thay thế hoàn toàn `/sys/class/gpio` đã bị Linux Kernel loại bỏ).',
      problem: 'Trên bo Linux ARM (Raspberry Pi / BeagleBone / i.MX6), hãy viết hàm truyền nhận full-duplex SPI bằng `ioctl(fd, SPI_IOC_MESSAGE(1), &tr)` cấu hình `SPI_MODE_0`, `8 bit`, `1 MHz` có kiểm tra đầy đủ lỗi trả về.',
      starterCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <string.h>
#include <sys/ioctl.h>
#include <linux/spi/spidev.h>

int linux_spi_transfer(int fd, const uint8_t *tx, uint8_t *rx, size_t len, uint32_t speed_hz) {
    // TODO: Khởi tạo struct spi_ioc_transfer = {0}, gán tx_buf, rx_buf, len, speed_hz, bits_per_word=8
    // TODO: Gọi ioctl(fd, SPI_IOC_MESSAGE(1), &tr) và kiểm tra < 0
    return -1;
}`,
      hints: [
        'Luôn `memset(&tr, 0, sizeof(tr))` vì các trường rác chưa khởi tạo trong `spi_ioc_transfer` sẽ khiến kernel trả về `-EINVAL`!',
        'Ép kiểu con trỏ sang `(uint64_t)(uintptr_t)tx` để chạy sạch cả trên hệ 32-bit ARM và 64-bit ARM64.'
      ],
      solutionCode: `int linux_spi_transfer(int fd, const uint8_t *tx, uint8_t *rx, size_t len, uint32_t speed_hz) {
    if (fd < 0 || len == 0U) return -1;
    struct spi_ioc_transfer tr;
    memset(&tr, 0, sizeof(tr));
    tr.tx_buf        = (uint64_t)(uintptr_t)tx;
    tr.rx_buf        = (uint64_t)(uintptr_t)rx;
    tr.len           = (uint32_t)len;
    tr.speed_hz      = speed_hz;
    tr.bits_per_word = 8U;

    int ret = ioctl(fd, SPI_IOC_MESSAGE(1), &tr);
    return (ret < 0) ? -1 : ret;
}`,
      explain: 'Trong Embedded Linux hiện đại (Kernel 5.x/6.x), `spidev` + `libgpiod` (character device `/dev/gpiochip0`) là cặp tiêu chuẩn công nghiệp cho các driver user-space an toàn và dễ bảo trì.',
      practiceChallenge: 'Bổ sung hàm mở `/dev/spidev0.0` và cài đặt `SPI_IOC_WR_MODE` + `SPI_IOC_WR_MAX_SPEED_HZ` trước khi truyền.',
      vibePrompt: 'Write a complete C example using libgpiod v2 to toggle a reset line and read a JEDEC ID via /dev/spidev0.0.',
      vibeChecklist: ['Khởi tạo 0 toàn bộ struct spi_ioc_transfer', 'Ép kiểu qua uintptr_t an toàn 32/64-bit', 'Kiểm tra giá trị trả về của ioctl']
    },
    {
      id: 'lab-50', stage: 'B2', difficulty: 'Khá–Nâng cao',
      title: 'Bài 50: Embedded Linux `SocketCAN` (`CAN_RAW`) — Lọc Khung phần cứng & Đọc/Ghi Bus CAN bằng C',
      objective: 'Xây dựng ứng dụng Linux giao tiếp ô tô/công nghiệp chuẩn `SocketCAN` dùng POSIX socket (`PF_CAN`, `SOCK_RAW`, `CAN_RAW_FILTER`).',
      problem: 'Hãy viết hàm khởi tạo socket `can0`, gắn bộ lọc phần cứng chỉ nhận đúng 2 CAN ID (`0x120` và `0x240`) để tránh đánh thức ứng dụng với hàng nghìn gói rác trên bus, và gửi một khung CAN 8 byte.',
      starterCode: `#include <stdint.h>
#include <string.h>
#include <unistd.h>
#include <net/if.h>
#include <sys/ioctl.h>
#include <sys/socket.h>
#include <linux/can.h>
#include <linux/can/raw.h>

int socketcan_open_filtered(const char *ifname, uint32_t id1, uint32_t id2) {
    // TODO: 1) socket(PF_CAN, SOCK_RAW, CAN_RAW)
    // TODO: 2) setsockopt(s, SOL_CAN_RAW, CAN_RAW_FILTER, rfilter, sizeof(rfilter))
    // TODO: 3) ioctl SIOCGIFINDEX & bind() vào can0
    return -1;
}`,
      hints: [
        'Mỗi phần tử `struct can_filter` gồm `{ .can_id = id, .can_mask = CAN_SFF_MASK }` (khớp chính xác 11-bit Standard ID).',
        'Kiểm tra `ifname` với `SIOCGIFINDEX` trước khi gọi `bind()`.'
      ],
      solutionCode: `int socketcan_open_filtered(const char *ifname, uint32_t id1, uint32_t id2) {
    int s = socket(PF_CAN, SOCK_RAW, CAN_RAW);
    if (s < 0) return -1;

    struct can_filter rfilter[2] = {
        { .can_id = id1, .can_mask = CAN_SFF_MASK },
        { .can_id = id2, .can_mask = CAN_SFF_MASK }
    };
    if (setsockopt(s, SOL_CAN_RAW, CAN_RAW_FILTER, rfilter, sizeof(rfilter)) < 0) {
        close(s);
        return -1;
    }

    struct ifreq ifr;
    memset(&ifr, 0, sizeof(ifr));
    strncpy(ifr.ifr_name, ifname, IFNAMSIZ - 1);
    if (ioctl(s, SIOCGIFINDEX, &ifr) < 0) {
        close(s);
        return -1;
    }

    struct sockaddr_can addr;
    memset(&addr, 0, sizeof(addr));
    addr.can_family  = AF_CAN;
    addr.can_ifindex = ifr.ifr_ifindex;
    if (bind(s, (struct sockaddr *)&addr, sizeof(addr)) < 0) {
        close(s);
        return -1;
    }
    return s;
}`,
      explain: 'Nhờ `SocketCAN` tích hợp sẵn trong Linux Networking Stack, bạn có thể kết hợp `epoll()` giám sát đồng thời `can0`, TCP socket và timer trong 1 vòng lặp event-driven cực sạch!',
      practiceChallenge: 'Bật thêm tùy chọn `CAN_RAW_FD_FRAMES` để hỗ trợ nhận/gửi khung CAN-FD tới `64 byte` payload.',
      vibePrompt: 'Extend socketcan_open_filtered with epoll non-blocking read loop and CAN-FD 64-byte frame parsing.',
      vibeChecklist: ['Gắn CAN_RAW_FILTER giảm tải CPU', 'Đóng socket nếu ioctl/bind thất bại (tránh rò rỉ FD)', 'Dùng strncpy an toàn với IFNAMSIZ - 1']
    }
  ];

  newLabs.forEach((lab) => {
    if (!existing.has(lab.id)) {
      LABS.push(lab);
      existing.add(lab.id);
    }
  });
})();
