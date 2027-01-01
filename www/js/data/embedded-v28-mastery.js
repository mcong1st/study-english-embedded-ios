window.LexiApp = window.LexiApp || {};

/* Gói Nâng cấp Kiến thức Cốt lõi Chuyên sâu v28:
 * - +18 Bài giảng Cốt lõi Chuyên sâu mới (52 -> 70 Trang Giáo trình) bám sát giáo trình chuẩn quốc tế:
 *   Horowitz & Hill (The Art of Electronics), Joseph Yiu (ARM Cortex-M3/M4), Eric Bogatin (SI/PI),
 *   Rick Hartley (PCB Stackup), ST Application Notes (AN4488/AN4013/AN4031/AN4839), TI SLVA477B,
 *   Richard Barry (FreeRTOS Kernel), Robert Love (Linux Kernel Development), ISO 14229 UDS.
 * - Bổ sung mục "Kiến thức Cốt lõi Chuyên sâu & Nguồn Chuẩn Quốc tế" (coreDeepDive) vào Trang Bài Giảng.
 * - +4 Sổ tay Lý thuyết Cốt lõi (18 -> 22 Sổ tay).
 * - +20 Quiz Thực chiến (120 -> 140 Quiz) & +10 Câu Phỏng vấn Chuyên sâu (60 -> 70 Câu Phỏng vấn).
 */
(function () {
  const data = window.LexiApp.EMBEDDED_DATA;
  const deep = window.LexiApp.EMBEDDED_DEEP_THEORY;
  const pages = window.LexiApp.EMBEDDED_LESSON_PAGES;
  const ivKit = window.LexiApp.EMBEDDED_INTERVIEW_KIT;
  if (!data || !deep || !pages || !ivKit) return;

  const NEW_LESSONS = [
    // ==================== PHASE E1 (+4 BÀI CỐT LÕI) ====================
    {
      phaseId: 'E1',
      lesson: {
        id: 'e1-l11',
        tag: 'Tương tự · Op-Amp',
        title: 'Mạch Khuếch đại Thuật toán (Op-Amp) & Bộ So sánh (Comparator + Hysteresis)',
        desc: 'Nắm vững 2 nguyên lý vàng (Virtual Short & dòng vào bằng 0), 4 mạch Op-Amp kinh điển (Buffer, Non-Inverting, Inverting, Differential) và thiết kế Schmitt Trigger có Hysteresis chống rung nhiễu.',
        formula: 'Vout = Vin × (1 + R2/R1) | V_hys = (V_OH − V_OL) × R1/(R1+R2)',
        lab: 'Mô phỏng mạch khuếch đại tín hiệu Shunt 50mV lên 2.5V bằng LM358/MCP6002 và bộ so sánh LM393 có Hysteresis 200mV trên LTspice.'
      },
      deep: {
        mechanism: 'Op-Amp (Operational Amplifier) ở chế độ hồi tiếp âm (Negative Feedback) luôn tự điều chỉnh ngõ ra Vout sao cho điện áp 2 ngõ vào bằng nhau (V+ ≈ V−, gọi là ngắn mạch ảo — Virtual Short), đồng thời dòng chảy vào 2 chân input xấp xỉ 0A (trở kháng vào hàng MΩ–TΩ). Nhờ đó bạn dễ dàng khuếch đại tín hiệu cảm biến yếu (mV từ Shunt, Loadcell, NTC) lên dải 0–3.3V cho ADC của MCU. Ngược lại, khi so sánh ngưỡng bật/tắt (không hồi tiếp âm), BẮT BUỘC dùng IC Comparator chuyên dụng (LM393/TLV3201) kết hợp hồi tiếp dương tạo độ trễ 2 ngưỡng (Hysteresis — Schmitt Trigger) để tín hiệu nhiễu mV quanh ngưỡng không làm ngõ ra nhấp nháy liên hồi!',
        handCode: `/* Công thức chuẩn thiết kế Op-Amp & Schmitt Trigger (C tính nhanh):
 * 1. Mạch Buffer (Voltage Follower): Vout = Vin (cách ly trở kháng cho ADC).
 * 2. Khuếch đại không đảo (Non-Inverting): Gain = 1 + R2/R1.
 * 3. Khuếch đại vi sai (Differential Amp - đo dòng Shunt):
 *    Nếu R1=R3 và R2=R4 => Vout = (R2/R1) * (V+ - V-)
 * 4. Comparator có Hysteresis (Hồi tiếp dương R_fb từ Vout về V+):
 *    Ngưỡng lên V_TH > Ngưỡng xuống V_TL => Chống rung tuyệt đối!
 * CHÚ Ý: Không dùng LM358 cho nguồn đơn 3.3V nếu cần Vout lên sát 3.3V!
 * LM358 chỉ lên được Vcc - 1.5V = 1.8V -> PHẢI chọn Op-Amp Rail-to-Rail (MCP6002, OPA333, LMV358)!
 */`,
        pitfalls: [
          'Dùng LM358 chạy nguồn 3.3V rồi thắc mắc sao ngõ ra bị cắt phẳng ở 1.8V — vì LM358 KHÔNG phải Rail-to-Rail Output (bị tụt 1.5V dưới nguồn dương)!',
          'Dùng Op-Amp làm Comparator thay cho LM393: nhiều Op-Amp bị bão hòa tầng đầu ra hồi phục rất chậm (micro-giây) hoặc có Diode kẹp giữa chân V+ và V− gây quá dòng!'
        ],
        vibeRule: 'Luôn tự kiểm tra 4 thông số trong Datasheet Op-Amp trước khi vẽ mạch: Input Common-Mode Range, Rail-to-Rail Output, Input Offset Voltage (V_os) và GBWP (Gain-Bandwidth Product).'
      },
      page: {
        diagram: `  [1. NON-INVERTING AMP]                   [2. COMPARATOR + HYSTERESIS]
       Vin ─────────(+)\\                                Vref ──[R1]──┬──(+)\\
                        \\──┬──► Vout = Vin(1+R2/R1)                  │      \\──► Vout (Open-Drain + Pull-up)
                 ┌──(−)/   │                        Vin ─────────────│──(−)/
                 │        [R2]                                       └──[R_fb]──┘ (Hồi tiếp DƯƠNG!)
                 ├─────────┘
                [R1]                                  V_TH (bật) > V_TL (tắt) → Chống rung 100%!
                 │
                GND`,
        tableTitle: 'So sánh chọn nhanh Op-Amp & Comparator thực chiến (Nguồn đơn 3.3V / 5V)',
        tableHeaders: ['Mã IC tiêu biểu', 'Loại & Đặc tính', 'Ưu điểm / Cảnh báo cốt lõi'],
        tableRows: [
          ['MCP6002 / LMV358', 'Op-Amp Rail-to-Rail I/O (1MHz)', 'Rẻ, chạy 1.8V–5.5V, Vout lên sát 3.3V cho ADC STM32/ESP32'],
          ['OPA333 / INA180', 'Zero-Drift / Current-Sense Amp', 'Offset cực nhỏ (<10µV), chuyên đo dòng Shunt chính xác cao'],
          ['LM358 (Cổ điển)', 'Op-Amp thường (3V–32V)', 'Chỉ đạt Vout_max ≈ Vcc − 1.5V → chỉ nên dùng khi nguồn ≥ 5V–12V'],
          ['LM393 / TLV3201', 'Comparator chuyên dụng', 'Chuyển mạch siêu nhanh (ns), không bão hòa; LM393 ngõ ra Open-Collector cần trở kéo!']
        ],
        steps: [
          'Bước 1 — Xác định dải áp đầu vào (Vin_min..Vin_max) và dải áp đầu ra mong muốn (0..3.0V cho ADC) để tính hệ số khuếch đại Gain.',
          'Bước 2 — Kiểm tra băng thông tín hiệu: chọn Op-Amp có GBWP ≥ 10 × Gain × f_signal (ví dụ Gain=20, f=10kHz → cần GBWP ≥ 2MHz).',
          'Bước 3 — Luôn đặt tụ lọc 100nF sát chân nguồn V+/V− của Op-Amp và nối chân Op-Amp thừa trong chip kép (Dual) thành mạch Buffer nối vào Vcc/2 (cấm để hở!).'
        ],
        labChecklist: [
          'Mô phỏng mạch Non-Inverting Gain = 11 (R1=10k, R2=100k) trên LTspice với nguồn 3.3V so sánh LM358 vs MCP6002.',
          'Thiết kế mạch Comparator bảo vệ quá dòng cắt Relay ở 3.0A và tự nhả lại ở 2.5A (Hysteresis 0.5A).'
        ],
        selfCheck: {
          q: 'Tại sao tuyệt đối không được để hở (Floating) kênh Op-Amp thứ 2 không dùng tới trong IC kép như LM358/MCP6002?',
          a: 'Kênh để hở sẽ bị nhiễu kéo vọt lên bão hòa nguồn dương/âm hoặc tự dao động tần số cao, gây tốn dòng, nóng chip và truyền nhiễu trực tiếp sang kênh Op-Amp còn lại! Cách khóa chuẩn: nối Vout về V− (Buffer) và nối V+ vào điện áp giữa dải (Vcc/2).'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Bản chất Input Offset Voltage (V_os) & Sai số khuếch đại', text: 'Trong thực tế, 2 transistor vi sai bên trong Op-Amp không giống nhau 100%, tạo ra điện áp lệch `V_os` (ví dụ `2mV` trên LM358). Khi bạn khuếch đại `100×`, chỉ riêng `V_os` đã tạo ra sai số đầu ra tới `2mV × 100 = 200mV`! Vì vậy khi đo cảm biến mV (Shunt/Loadcell), bắt buộc chọn **Zero-Drift / Chopper Op-Amp** (`OPA333`, `MAX4238`, `INA219`) có `V_os < 10µV`.' },
          { title: 'Slew Rate & Giới hạn Tần số toàn biên độ', text: 'Op-Amp không thể đổi điện áp đầu ra tức thời; tốc độ tối đa là **Slew Rate (V/µs)**. Với sóng sin biên độ đỉnh `Vp`, tần số tối đa không bị méo thành sóng tam giác là `f_max = SR / (2π · Vp)`. Ví dụ LM358 có `SR = 0.3 V/µs` → với `Vp = 2V` chỉ kéo sạch được tới `23 kHz`!' }
        ],
        workedExample: 'Tính thực tế: Đo dòng tải `0–2A` qua Shunt `0.05Ω` → `V_shunt = 0..100mV`. Muốn đưa vào ADC 3.3V (`Vout_max = 3.0V`) → cần `Gain = 30`. Chọn mạch Non-Inverting: `R1 = 1kΩ (1%)`, `R2 = 29kΩ` (chọn chuẩn `28.7kΩ 1%` → `Gain = 29.7`, `Vout_max = 2.97V`). Dùng `OPA333` (`V_os = 10µV`) thì sai số do Offset chỉ là `10µV × 30 = 0.3mV` (< 1 LSB của ADC 12-bit)!',
        refs: ['Horowitz & Hill — The Art of Electronics (3rd Ed.), Chapter 4: Operational Amplifiers', 'Texas Instruments — Op Amps for Everyone (SLOD006B)']
      }
    },
    {
      phaseId: 'E1',
      lesson: {
        id: 'e1-l12',
        tag: 'Điện tử số · CMOS',
        title: 'Điện tử Số Cốt lõi: Cổng CMOS, Noise Margin, Setup/Hold Time & Chống Metastability',
        desc: 'Hiểu bản chất transistor N-MOS/P-MOS bên trong mọi chip số, công thức công suất động P = C·V²·f, biên độ chống nhiễu logic và kỹ thuật đồng bộ 2 Flip-Flop tránh treo hệ thống.',
        formula: 'P_dyn = α · C_load · V_DD² · f | NM_H = V_OH − V_IH | t_clk ≥ t_cq + t_comb + t_setup',
        lab: 'Tra Datasheet mức V_IH/V_IL của STM32 3.3V ghép với cảm biến 5V (74HCT vs 74HC) và viết mạch mô phỏng 2-FF Synchronizer.'
      },
      deep: {
        mechanism: 'Mọi cổng logic hiện đại (MCU, RAM, FPGA) đều làm từ cặp transistor bổ sung **CMOS (P-MOS kéo lên VDD, N-MOS kéo xuống GND)**. Ở trạng thái tĩnh (0 hoặc 1), 1 con đóng 1 con mở nên dòng tĩnh gần như bằng 0! Năng lượng chỉ tiêu tốn mạnh lúc CHUYỂN MẠCH để nạp/xả tụ ký sinh đường dây (`P = C·V²·f`) — đó là lý do giảm áp lõi từ 3.3V xuống 1.8V giúp giảm công suất gần 3.4 lần! Trong mạch tuần tự có xung nhịp (Flip-Flop), tín hiệu dữ liệu D phải ổn định trước cạnh xung Clock một khoảng `t_setup` và giữ yên sau cạnh Clock một khoảng `t_hold`. Nếu tín hiệu bên ngoài (nút nhấn, tín hiệu từ miền Clock khác) đổi đúng khe hẹp này, Flip-Flop rơi vào trạng thái **Metastability** (lơ lửng giữa 0 và 1) khiến máy trạng thái bên trong bị loạn!',
        handCode: `/* Quy tắc vàng ghép nối Logic 3.3V <-> 5V (Kiểm tra Noise Margin):
 * - Chuẩn 5V CMOS thường (74HC): V_IH = 0.7 * 5V = 3.5V!
 *   => Chân STM32 3.3V (V_OH ~ 3.2V) KHÔNG ĐỦ KÍCH mức HIGH ổn định cho 74HC!
 * - Chuẩn 5V TTL-compatible (74HCT): V_IH = 2.0V!
 *   => Chân STM32 3.3V (3.2V > 2.0V) kích mức HIGH hoàn hảo (Noise Margin = 1.2V)!
 * - Chiều ngược 5V -> STM32 3.3V: CHỈ nối trực tiếp vào chân có ký hiệu "FT" (Five-volt Tolerant)
 *   trong Datasheet STM32; chân Analog (TTa) cắm 5V sẽ cháy Diode bảo vệ ngay lập tức!
 */`,
        pitfalls: [
          'Cắm chân ngõ ra 3.3V điều khiển trực tiếp LED WS2812B 5V (cần V_IH = 0.7×5V = 3.5V) → lúc chạy lúc loạn màu; phải đệm qua 1 cổng 74HCT125/74AHCT1G125!',
          'Để hở (Floating) chân Input cổng CMOS: điện áp lơ lửng ở Vdd/2 làm CẢ P-MOS và N-MOS cùng dẫn (Shoot-Through), chip nóng ran và ăn dòng hàng chục mA!'
        ],
        vibeRule: 'Luôn kiểm tra 4 con số `V_OH, V_OL, V_IH, V_IL` và đánh dấu chân 5V-Tolerant (`FT`) trong Datasheet trước khi vẽ Schematic ghép nối 2 IC khác nguồn.'
      },
      page: {
        diagram: `        [CỔNG ĐẢO CMOS]                      [ĐỒNG BỘ 2-FF CHỐNG METASTABILITY]
             +VDD                                     
              │                              Tín hiệu      ┌─────┐     ┌─────┐
         ┌────┴────┐                         bất đồng ────►│ D Q ├────►│ D Q ├──► Tín hiệu sạch
   IN ──○┤  P-MOS  │                         bộ (ngoài)    │ FF1 │     │ FF2 │    vào Logic nội
         └────┬────┘                                       │  ▲  │     │  ▲  │
              ├──────► OUT                                 └──┼──┘     └──┼──┘
         ┌────┴────┐                                          └─────┬─────┘
   IN ───┤  N-MOS  │                                             CLK nội
         └────┬────┘
             GND                             (FF1 ổn định Metastable trong 1 chu kỳ trước khi FF2 chốt!)`,
        tableTitle: 'So sánh ngưỡng mức Logic phổ biến trong mạch Nhúng',
        tableHeaders: ['Họ Logic / Nguồn', 'V_IL (Max 0)', 'V_IH (Min 1)', 'Lưu ý ghép nối thực tế'],
        tableRows: [
          ['3.3V CMOS (STM32/ESP32)', '≤ 0.99V (0.3·Vdd)', '≥ 2.31V (0.7·Vdd)', 'Nhận 1.8V không đủ HIGH; xuất 3.3V kéo tốt 74HCT'],
          ['5V CMOS (74HC / WS2812)', '≤ 1.50V', '≥ 3.50V', 'KHÔNG đảm bảo nhận mức 1 từ MCU 3.3V → cần Level Shifter'],
          ['5V TTL / 74HCT', '≤ 0.80V', '≥ 2.00V', 'Nhận cực tốt tín hiệu 3.3V từ STM32/ESP32!'],
          ['1.8V CMOS (eMMC/SoC)', '≤ 0.63V', '≥ 1.17V', 'Bắt buộc IC dịch mức chuyên dụng (TXB0104 / SN74AXC4T245)']
        ],
        steps: [
          'Bước 1 — Đối chiếu V_OH_min của bên phát > V_IH_min của bên thu (và V_OL_max < V_IL_max) để bảo đảm Noise Margin ≥ 0.4V.',
          'Bước 2 — Mọi chân Input không sử dụng trên IC logic rời (74HCxx) bắt buộc nối cứng về GND hoặc VDD (cấm để hở!).',
          'Bước 3 — Hiểu giới hạn tốc độ mạch số: chu kỳ xung nhịp tối thiểu bằng tổng `t_cq (Flip-Flop) + t_comb (cổng logic) + t_setup`.'
        ],
        labChecklist: [
          'Tra bảng Pin Definition của STM32F103/STM32F407 để phân biệt chân `FT` (5V Tolerant) và chân `TTa` (chỉ chịu 3.3V).',
          'Tính công suất động thay đổi thế nào khi hạ điện áp lõi MCU từ 3.3V xuống 1.8V và giảm Clock từ 168MHz xuống 48MHz.'
        ],
        selfCheck: {
          q: 'Vì sao khi hạ điện áp cấp nguồn CMOS từ 3.3V xuống 1.8V (giữ nguyên tần số), công suất tiêu thụ động giảm hơn 3 lần chứ không chỉ giảm một nửa?',
          a: 'Vì công suất động tỷ lệ với BÌNH PHƯƠNG điện áp (`P = C · V² · f`). Tỷ lệ `(3.3 / 1.8)² = 10.89 / 3.24 ≈ 3.36` lần! Đó là lý do các chip di động và Cortex-M siêu tiết kiệm đều chạy lõi 1.2V–1.8V.'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Định luật Công suất Động & Tĩnh trong Vi điều khiển', text: 'Tổng công suất 1 con chip số gồm `P_total = P_dynamic + P_static = (α·C·V²·f) + (I_leak · V)`. Ở tiến trình lớn (STM32 90nm–180nm), `P_dynamic` chiếm ưu thế → giảm Clock hoặc đưa vào Sleep Mode (ngắt Clock CPU) giảm dòng ngay lập tức. Ở tiến trình siêu nhỏ (SoC Linux 5nm–14nm), dòng rò tĩnh `I_leak` tăng vọt theo hàm mũ của nhiệt độ!' },
          { title: 'Bản chất Setup Time, Hold Time & Clock Skew', text: 'Nếu tín hiệu dữ liệu đi quá nhanh so với độ lệch xung nhịp (Clock Skew) gây vi phạm **Hold Time**, chip sẽ hỏng ở MỌI tần số (giảm Clock cũng không cứu được!). Ngược lại, vi phạm **Setup Time** có thể khắc phục bằng cách giảm tần số xung nhịp.' }
        ],
        workedExample: 'Tính biên chống nhiễu (Noise Margin) giữa STM32 (`V_OH_min = 2.9V`, `V_OL_max = 0.4V`) lái cổng đệm `74HCT125` (`V_IH_min = 2.0V`, `V_IL_max = 0.8V`): `NM_H = 2.9 − 2.0 = 0.9V`, `NM_L = 0.8 − 0.4 = 0.4V` → Cả 2 đều dương và lớn hơn 0.4V → mạch chạy cực ổn định!',
        refs: ['David & Sarah Harris — Digital Design and Computer Architecture (ARM Edition)', 'ST AN4899 — STM32 Microcontroller GPIO Hardware Settings and Low-Power Consumption']
      }
    },
    {
      phaseId: 'E1',
      lesson: {
        id: 'e1-l13',
        tag: 'C Cốt lõi · Toán học',
        title: 'Biểu diễn Bù 2 (Two\'s Complement), Tràn số (Overflow) & Số Dấu Phẩy Tĩnh (Fixed-Point Q15)',
        desc: 'Hiểu bản chất bit dấu trong máy tính, tránh bẫy Undefined Behavior của Signed Overflow & Integer Promotion trong C, và tính toán thập phân siêu tốc không cần FPU bằng Q15.',
        formula: 'Bù 2: −x = (~x) + 1 | Q15: val_q15 = round(val_float × 32768) | a*b_q15 = (int32_t)a*b >> 15',
        lab: 'Viết hàm nhân/cộng Q15 có bão hòa (Saturation) chống tràn số và bài test bắt bẫy Integer Promotion giữa uint8_t và int8_t.'
      },
      deep: {
        mechanism: 'CPU không có mạch trừ riêng — nó dùng chung 1 bộ cộng duy nhất nhờ biểu diễn **Bù 2 (Two\'s Complement)**: muốn đổi dấu số `x`, chỉ việc đảo toàn bộ bit rồi cộng 1 (`-x = ~x + 1`). Do đó `int8_t` biểu diễn được từ `-128` (`0x80`) đến `+127` (`0x7F`). Trong ngôn ngữ C, **Unsigned Overflow** được định nghĩa rõ là quay vòng modulo `2^N` (nên phép đo thời gian `(uint32_t)(now - start) >= timeout` luôn ĐÚNG kể cả lúc `HAL_GetTick()` tràn sau 49.7 ngày!), nhưng **Signed Overflow là Undefined Behavior (UB)** — trình biên dịch GCC `-O2` được phép tối ưu xóa luôn lệnh kiểm tra tràn của bạn! Trên MCU giá rẻ không có FPU (Cortex-M0/M3), tính `float` chậm gấp 20–50 lần số nguyên → kỹ sư dùng **Fixed-Point Q15** (nhân mọi số thập phân trong `[-1, +1)` với `2^15 = 32768`) để tính lọc số & PID chỉ trong 1 chu kỳ lệnh!',
        handCode: `#include <stdint.h>
#include <stdio.h>

/* Nhân 2 số Fixed-Point Q15 (biểu diễn [-1.0, +0.99997]) với Saturation chống tràn */
static inline int16_t q15_mul(int16_t a, int16_t b) {
    int32_t prod = (int32_t)a * (int32_t)b; // Kết quả tạm là Q30 (32-bit)
    prod += (1 << 14);                      // Làm tròn chuẩn (Rounding +0.5 LSB)
    int32_t res = prod >> 15;               // Dịch phải 15 bit về lại Q15
    if (res > 32767)  return 32767;
    if (res < -32768) return -32768;
    return (int16_t)res;
}

int main(void) {
    /* Ví dụ: 0.5 * 0.75 = 0.375 */
    int16_t a = 16384; /* 0.5  * 32768 */
    int16_t b = 24576; /* 0.75 * 32768 */
    int16_t c = q15_mul(a, b);
    printf("Q15 = %d -> float = %.4f\\n", c, c / 32768.0f);
    return 0;
}`,
        pitfalls: [
          'So sánh `if (now >= start + timeout)` bị sai khi `uint32_t` tràn qua `0xFFFFFFFF`! LUÔN viết phép trừ không dấu: `if ((uint32_t)(now - start) >= timeout)`.',
          'Bẫy Integer Promotion: phép so sánh `int a = -1; unsigned int b = 1; if (a < b)` cho kết quả **FALSE** vì `a` bị ép ngầm sang `unsigned` thành `0xFFFFFFFF` (4.29 tỷ)!'
        ],
        vibeRule: 'Luôn bật cờ `-Wall -Wextra -Wconversion -Wsign-compare` khi biên dịch để GCC bắt ngay mọi bẫy ép kiểu có dấu/không dấu âm thầm.'
      },
      page: {
        diagram: `  [BÙ 2 TRÊN 8-BIT (int8_t)]                [PHÉP ĐO THỜI GIAN KHÔNG LỖI TRÀN]
   0x7F = +127  (Max dương)                  start = 0xFFFFFFF0 (sắp tràn 32-bit!)
   0x01 = +1                                 now   = 0x00000010 (đã quay vòng qua 0)
   0x00 =  0
   0xFF = -1    (~0x01 + 1 = 0xFE + 1)       (uint32_t)(now - start)
   0x80 = -128  (Min âm — Không có +128!)    = 0x00000010 - 0xFFFFFFF0 = 0x00000020 (32 ms) ✓ CHÍNH XÁC!`,
        tableTitle: 'Các dạng Fixed-Point & Quy tắc an toàn Số học C Nhúng',
        tableHeaders: ['Kỹ thuật / Định dạng', 'Dải giá trị & Độ phân giải', 'Ứng dụng thực chiến trong Nhúng'],
        tableRows: [
          ['Q15 (`int16_t`)', '[-1.0, +0.99997], bước 3.05×10⁻⁵', 'Lọc FIR/IIR, FFT, điều khiển động cơ FOC (CMSIS-DSP)'],
          ['Scaled Integer (×100)', 'Ví dụ `2534` = `25.34 °C`', 'Hiển thị cảm biến, áp pin, tính thuế/tiền không cần `float` & `printf("%f")`'],
          ['Saturating Math', 'Kẹp đỉnh tại `INT16_MAX/MIN`', 'Âm thanh DSP, đầu ra PWM/PID (tràn số âm làm động cơ quay ngược gây tai nạn!)'],
          ['Unsigned Wrap-around', '`(uint32_t)(now - prev) >= dt`', 'Timer mềm `HAL_GetTick()`, đo chu kỳ Input Capture 16-bit/32-bit']
        ],
        steps: [
          'Bước 1 — Dùng số nguyên nhân hệ số (ví dụ đơn vị mV, mA, 0.01°C) trước khi nghĩ tới `float` để tiết kiệm ~10KB Flash thư viện `printf` số thực.',
          'Bước 2 — Khi nhân 2 số `int16_t`, luôn ép kiểu lên `int32_t` TRƯỚC phép nhân (`(int32_t)a * b`) để tránh tràn trung gian.',
          'Bước 3 — Dùng phép dịch phải `>>` thay phép chia cho lũy thừa của 2 với số không dấu; cẩn thận dịch phải số âm (Arithmetic Shift).'
        ],
        labChecklist: [
          'Viết bộ lọc thông thấp số EMA `y[n] = (7*y[n-1] + x[n]) >> 3` chạy hoàn toàn bằng số nguyên không dùng `float`.',
          'Kiểm chứng bằng code C hiện tượng `(uint32_t)(0x00000005u - 0xFFFFFFFBu) == 10u`.'
        ],
        selfCheck: {
          q: 'Tại sao nếu tính sai số PID mà bị tràn kiểu `int16_t` (+32767 cộng thêm 1 thành -32768) thì cực kỳ nguy hiểm trên động cơ thật?',
          a: 'Bởi vì lệnh điều khiển đang tiến tối đa (+100%) bỗng nhảy giật cục thành đảo chiều tối đa (-100%), gây gãy cơ khí hoặc nổ cầu H MOSFET! Do đó mọi phép cộng/nhân điều khiển bắt buộc phải có bước **Saturation (kẹp ngưỡng)**.'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Tại sao Signed Overflow lại là Undefined Behavior (UB) trong chuẩn C?', text: 'Chuẩn ISO C cố tình để Signed Overflow là UB để trình biên dịch tối ưu hóa vòng lặp (ví dụ giả định `x + 1 > x` luôn đúng với `int`). Nếu code bạn dựa vào việc `int` tự quay vòng, ở mức tối ưu `-O2` GCC có thể xóa bỏ hẳn nhánh `if` kiểm tra lỗi!' },
          { title: 'Lệnh phần cứng `SSAT` / `USAT` trên ARM Cortex-M4', text: 'Lõi ARM Cortex-M4/M7 có sẵn lệnh hợp ngữ đơn chu kỳ `SSAT` (Signed Saturate) và `SMULBB` (16×16→32-bit MAC) thông qua CMSIS intrinsic `__SSAT(val, 16)`, giúp thực thi thuật toán DSP nhanh hơn hàng chục lần so với `if/else`.' }
        ],
        workedExample: 'Chuyển đổi ADC 12-bit (`0..4095`, `Vref = 3300 mV`) sang mili-volt KHÔNG dùng `float`: `uint32_t mv = ((uint32_t)adc_raw * 3300u + 2047u) / 4095u;` (cộng `2047u` giúp làm tròn chuẩn tới mV gần nhất mà tốn 0 byte thư viện `float`!).',
        refs: ['ISO/IEC 9899 (C11 Standard) — Usual Arithmetic Conversions & Integer Overflow', 'ARM CMSIS-DSP Library Documentation — Q15/Q31 Fixed-Point Math']
      }
    },
    {
      phaseId: 'E1',
      lesson: {
        id: 'e1-l14',
        tag: 'Biên dịch · Linker',
        title: 'Giải phẫu Chuỗi Biên dịch (`.c → .o → .elf → .bin`), Linker Script (`.ld`) & Startup `Reset_Handler`',
        desc: 'Hiểu chính xác những gì diễn ra từ lúc bạn bấm Build đến micro-giây đầu tiên CPU chạy trước khi gọi hàm main() — cốt lõi để tự sửa lỗi tràn Flash/RAM và viết Bootloader.',
        formula: 'VMA (RAM 0x20000000) vs LMA (Flash 0x08000000) | Copy .data + Zero .bss → main()',
        lab: 'Tự đọc file `.ld` và `.map` của STM32, xác định địa chỉ `_estack`, `_sdata`, `_edata`, `_sbss`, `_ebss` và viết lại hàm `Reset_Handler` bằng C.'
      },
      deep: {
        mechanism: 'Code C của bạn đi qua 4 trạm: **Preprocessor** (bung `#include/#define`) → **Compiler** (dịch thành Assembly `.s`) → **Assembler** (tạo mã máy `.o` chưa có địa chỉ cố định) → **Linker** (đọc **Linker Script `.ld`** để ghép mọi file `.o` và đặt từng vùng vào đúng địa chỉ Flash/RAM tạo ra `.elf`). Điểm tinh túy nhất của Nhúng là biến toàn cục đã khởi tạo (`int x = 5;` nằm ở **`.data`**): giá trị `5` phải lưu trong **Flash (LMA — Load Memory Address)** để không mất khi tắt nguồn, nhưng lúc chạy phải nằm ở **SRAM (VMA — Virtual Memory Address)** để ghi sửa được! Khi cấp điện, phần cứng Cortex-M nạp `MSP` từ địa chỉ `0x0800_0000`, nhảy tới `Reset_Handler` ở `0x0800_0004`. Chính `Reset_Handler` thực hiện vòng lặp **copy `.data` từ Flash sang RAM**, **xóa toàn bộ `.bss` về 0**, rồi mới gọi `SystemInit()` và `main()`!',
        handCode: `/* Reset_Handler viết bằng C thuần — Bản chất 100% quá trình khởi động MCU! */
#include <stdint.h>

extern uint32_t _sidata, _sdata, _edata, _sbss, _ebss;
extern int main(void);

void Reset_Handler(void) {
    /* 1. Copy vùng .data từ Flash (LMA: _sidata) sang SRAM (VMA: _sdata.._edata) */
    uint32_t *src = &_sidata;
    uint32_t *dst = &_sdata;
    while (dst < &_edata) {
        *dst++ = *src++;
    }
    /* 2. Xóa sạch vùng .bss (biến global/static chưa khởi tạo) về 0 */
    dst = &_sbss;
    while (dst < &_ebss) {
        *dst++ = 0U;
    }
    /* 3. Nhảy vào chương trình chính */
    main();
    while (1) { /* Không bao giờ được thoát khỏi Reset_Handler */ }
}`,
        pitfalls: [
          'Quên copy `.data` hoặc sai địa chỉ `_sidata` trong Linker Script tự viết → mọi biến toàn cục có giá trị khởi tạo (`int baud = 115200;`) đều chứa toàn giá trị rác khi chạy thật!',
          'Khai báo mảng lớn 8KB cục bộ bên trong hàm (`uint8_t buf[8192];`) làm tràn ngay Stack (thường chỉ 1–4KB), ghi đè vào vùng `.bss` mà trình biên dịch KHÔNG hề báo lỗi lúc Build!'
        ],
        vibeRule: 'Luôn chạy lệnh `arm-none-eabi-size firmware.elf` và soi file `.map` sau mỗi lần Build để nắm chính xác từng byte Flash (`.text + .rodata + .data`) và SRAM (`.data + .bss + Stack`).'
      },
      page: {
        diagram: `  [FLASH: 0x0800_0000 (Không mất khi tắt)]          [SRAM: 0x2000_0000 (Mất khi tắt)]
  ┌──────────────────────────────────────┐          ┌──────────────────────────────────┐
  │ Vector Table (0x08000000: _estack,   │          │ .data (VMA) ◄── Copy từ Flash!   │
  │               0x08000004: Reset_Hdl) │          ├──────────────────────────────────┤
  ├──────────────────────────────────────┤          │ .bss  (Xóa về 0 lúc khởi động)   │
  │ .text (Mã lệnh máy + hằng .rodata)   │          ├──────────────────────────────────┤
  ├──────────────────────────────────────┤          │ Heap  (mọc lên ▲ — hạn chế dùng) │
  │ .data (LMA: Bản gốc giá trị ban đầu) ├─────────►│   ... vùng RAM trống ...         │
  └──────────────────────────────────────┘          │ Stack (mọc xuống ▼ từ _estack!)  │
                                                    └──────────────────────────────────┘`,
        tableTitle: 'Giải phẫu 5 Phân đoạn Bộ nhớ Cốt lõi (Sections trong ELF & Linker Script)',
        tableHeaders: ['Section', 'Nằm ở đâu', 'Chứa dữ liệu gì', 'Tác động thực tế'],
        tableRows: [
          ['`.isr_vector`', 'Đầu Flash (`0x08000000`)', 'Giá trị MSP ban đầu + bảng địa chỉ ngắt', 'Phải căn lề 512-byte nếu dịch `SCB->VTOR` cho Bootloader!'],
          ['`.text`', 'Flash', 'Mã máy của tất cả các hàm C/Assembly', 'Tăng theo độ lớn code; tối ưu bằng `-Os` + `-ffunction-sections`'],
          ['`.rodata`', 'Flash', 'Hằng số `const`, bảng tra LUT, chuỗi ký tự', 'Thêm `const` cho bảng font/LUT để KHÔNG chiếm SRAM quý giá!'],
          ['`.data`', 'Flash (LMA) + RAM (VMA)', 'Biến global/static khởi tạo khác 0 (`int a=5;`)', 'Tốn CẢ Flash lẫn RAM!'],
          ['`.bss`', 'Chỉ tốn RAM', 'Biến global/static = 0 hoặc chưa khởi tạo', 'Không tốn 1 byte Flash nào; chỉ lưu độ dài để xóa về 0']
        ],
        steps: [
          'Bước 1 — Dùng `arm-none-eabi-objdump -h firmware.elf` để xem danh sách Section và địa chỉ VMA/LMA thật.',
          'Bước 2 — Luôn gắn cờ `-ffunction-sections -fdata-sections` (Compiler) đi cặp với `-Wl,--gc-sections` (Linker) để tự cắt bỏ code thừa không gọi tới.',
          'Bước 3 — Để viết Bootloader + App, chỉ cần sửa dòng `FLASH (rx) : ORIGIN = 0x08008000, LENGTH = 224K` trong file `.ld` của App và đặt `SCB->VTOR = 0x08008000`!'
        ],
        labChecklist: [
          'Mở 1 file `.map` bất kỳ, tìm 5 hàm/biến tốn Flash và RAM lớn nhất.',
          'Thử bỏ từ khóa `const` khỏi 1 mảng 4KB bảng tra sin rồi build lại — quan sát `arm-none-eabi-size` thấy vùng `data` tăng vọt 4096 byte!'
        ],
        selfCheck: {
          q: 'Trong công cụ `arm-none-eabi-size`, làm sao tính tổng dung lượng Flash chiếm dụng và tổng dung lượng SRAM tĩnh chiếm dụng từ 3 cột `text`, `data`, `bss`?',
          a: 'Tổng **Flash** = `text + data` (vì `.data` cần lưu bản gốc LMA trên Flash). Tổng **SRAM tĩnh** = `data + bss` (chưa tính Stack và Heap lúc chạy)!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Ký hiệu `AT > FLASH` trong GNU Linker Script', text: 'Dòng `.data : { ... } >RAM AT> FLASH` nghĩa là: Linker gán địa chỉ tham chiếu chạy thật (VMA) trong vùng `RAM`, nhưng đóng gói dữ liệu khởi tạo (LMA) ngay sau `.rodata` trong vùng `FLASH`. Nhờ đó lệnh `arm-none-eabi-objcopy -O binary` tạo ra file `.bin` nạp thẳng vào Flash đầy đủ cả giá trị ban đầu.' },
          { title: 'Phát hiện Stack Overflow bằng Stack Painting', text: 'Trước khi chạy `main()` (hoặc tạo Task RTOS), tô toàn bộ vùng Stack bằng mẫu nhận diện `0xA5A5A5A5`. Sau khi cho sản phẩm chạy tải nặng 24 giờ, quét từ đáy Stack lên tìm byte đầu tiên khác `0xA5` — bạn biết chính xác **Stack High-Water Mark** đến từng byte!' }
        ],
        workedExample: 'Giả sử `arm-none-eabi-size` in: `text=28400, data=1200, bss=6400` trên chip có 64KB Flash / 20KB RAM → Flash đã dùng = `28400 + 1200 = 29,600 B` (45%), RAM tĩnh = `1200 + 6400 = 7,600 B` (37%), còn `12.8 KB` cho Stack + Heap.',
        refs: ['GNU Binutils — LD Linker Script Manual', 'ARM Architecture Procedure Call Standard (AAPCS) & Cortex-M Startup Guide']
      }
    },

    // ==================== PHASE E2 (+4 BÀI KIẾN TRÚC MCU SÂU) ====================
    {
      phaseId: 'E2',
      lesson: {
        id: 'e2-l12',
        tag: 'Cortex-M · Bộ nhớ',
        title: 'Flash Wait States, Bus Matrix (AHB/APB), I-Cache / D-Cache & Lỗi Cache Coherency với DMA',
        desc: 'Hiểu tại sao CPU 168–480MHz vẫn phải chờ bộ nhớ Flash 30MHz, cách Bus Matrix cho phép CPU và DMA chạy song song, và lỗi dữ liệu ma khi bật D-Cache trên Cortex-M7.',
        formula: 'STM32F4 @ 168MHz (3.3V) → FLASH_ACR.LATENCY = 5 WS + ART Prefetch ON',
        lab: 'Cấu hình Flash Wait States đúng chuẩn trước khi nâng PLL và thực hành dùng SCB_Clean/InvalidateDCache cho bộ đệm DMA.'
      },
      deep: {
        mechanism: 'Bộ nhớ Flash NOR bên trong MCU vật lý chỉ đọc ổn định ở tốc độ ~30MHz, trong khi lõi ARM Cortex-M4/M7 chạy tới 168–480MHz! Vì vậy TRƯỚC khi nâng xung PLL lên cao, bạn BẮT BUỘC cài **Flash Wait States (`FLASH->ACR.LATENCY`)** — nếu quên, CPU đọc lệnh bị lỗi rác và treo HardFault ngay tích tắc! Để bù tốc độ chậm của Flash, STM32 tích hợp **ART Accelerator (đọc song song 128-bit/lần + Prefetch)**, còn dòng cao cấp Cortex-M7 (STM32H7/F7) có thêm **I-Cache & D-Cache**. Tuy nhiên D-Cache tạo ra cái bẫy kinh điển: **DMA ghi thẳng dữ liệu mới vào SRAM bỏ qua D-Cache**, nên CPU đọc lại bản cũ trong D-Cache tưởng như DMA không chạy! Giải pháp: đặt vùng đệm DMA vào vùng Non-Cacheable bằng **MPU**, hoặc gọi `SCB_InvalidateDCache_by_Addr()` (sau DMA RX) và `SCB_CleanDCache_by_Addr()` (trước DMA TX)!',
        handCode: `/* Thứ tự BẮT BUỘC khi nâng tốc độ xung hệ thống (tránh treo HardFault):
 * 1. Tăng Flash Wait States TRƯỚC khi tăng PLL (ví dụ 5 WS cho 168MHz @ 3.3V)
 * 2. Bật Prefetch + Instruction Cache + Data Cache của ART Accelerator
 * 3. Mới bật PLL và chuyển SYSCLK sang PLL!
 */
void flash_setup_168mhz(void) {
    FLASH->ACR = FLASH_ACR_LATENCY_5WS
               | FLASH_ACR_PRFTEN
               | FLASH_ACR_ICEN
               | FLASH_ACR_DCEN;
    while ((FLASH->ACR & FLASH_ACR_LATENCY) != FLASH_ACR_LATENCY_5WS) {}
}

/* Trên Cortex-M7 có D-Cache: Buffer DMA phải căn lề 32-byte (kích thước 1 Cache Line!) */
// __attribute__((aligned(32))) uint8_t dma_rx_buf[256];
// Sau khi DMA RX xong: SCB_InvalidateDCache_by_Addr((uint32_t*)dma_rx_buf, 256);`,
        pitfalls: [
          'Đặt sai thứ tự: chuyển sang PLL 168MHz rồi mới set Flash Latency → CPU lập tức nổ HardFault không rõ nguyên nhân!',
          'Trên STM32F7/H7 gọi `SCB_InvalidateDCache_by_Addr()` cho mảng KHÔNG căn lề 32-byte: lệnh xóa sạch cả các biến lân cận nằm chung dòng Cache 32-byte gây hỏng dữ liệu toàn chương trình!'
        ],
        vibeRule: 'Khi chuyển từ STM32F1/F4 lên STM32F7/H7 (Cortex-M7), kiểm tra ngay 2 thứ: vùng RAM nào DMA truy cập được (DTCM không nối trực tiếp với DMA1/2 trên H7!) và cấu hình MPU Non-Cacheable cho DMA buffer.'
      },
      page: {
        diagram: `        ┌──────────┐       ┌───────────┐
        │ Cortex-M │       │   DMA1/2  │   (Cùng chạy song song nhờ Bus Matrix!)
        │ I/D-Bus  │       │  Master   │
        └────┬─────┘       └─────┬─────┘
             │ (D-Cache!)        │ (Đi thẳng vào SRAM, KHÔNG qua D-Cache!)
        ═════╪═══════════════════╪═══════════  AHB Bus Matrix
             │                   │
       ┌─────┴──────┐      ┌─────┴──────┐      ┌────────────┐
       │ Flash +ART │      │   SRAM1    │      │ APB1 / APB2│ (UART, SPI, TIM)
       └────────────┘      └────────────┘      └────────────┘`,
        tableTitle: 'Bảng Tra Cứu Flash Wait States & Bus Kiến Trúc STM32 (Nguồn 2.7–3.6V)',
        tableHeaders: ['Dòng chip / Tần số', 'Wait States (LATENCY)', 'Lưu ý Bus & Bộ nhớ sống còn'],
        tableRows: [
          ['STM32F103 @ 72MHz', '2 WS (`LATENCY_2`)', 'APB1 tối đa 36MHz, APB2 tối đa 72MHz'],
          ['STM32F407 @ 168MHz', '5 WS (`LATENCY_5`)', 'CCM RAM (`0x10000000`) siêu nhanh nhưng DMA KHÔNG truy cập được!'],
          ['STM32H743 @ 480MHz', '4 WS (VOS0) + Cache', 'DTCM RAM chỉ cho CPU; DMA phải đặt ở AXI SRAM / SRAM1-3 + cấu hình MPU!'],
          ['Hạ xung (Low-Power)', 'Hạ PLL trước → giảm WS sau', 'Ngược lại lúc tăng xung: luôn giữ WS đủ lớn trong suốt thời gian chạy nhanh']
        ],
        steps: [
          'Bước 1 — Mở Reference Manual chương **Embedded Flash Memory**, tra đúng bảng Wait States theo điện áp cấp `VDD` (chạy 1.8V cần nhiều Wait States hơn 3.3V!).',
          'Bước 2 — Xem sơ đồ **Bus Matrix** để tránh đặt buffer DMA vào vùng RAM mà DMA không có đường nối (như CCM RAM của F4).',
          'Bước 3 — Trên Cortex-M7, căn lề mọi DMA buffer theo 32-byte và khai báo 1 vùng RAM riêng Non-Cacheable bằng MPU để không bao giờ dính lỗi Cache Coherency.'
        ],
        labChecklist: [
          'Thử tắt `ICEN/DCEN/PRFTEN` trên STM32F4 rồi đo thời gian vòng lặp bằng DWT `CYCCNT` — quan sát tốc độ sụt giảm tới 30–50%!',
          'Mở RM0090 xem sơ đồ Bus Matrix STM32F407 xác định CCM RAM nối tới những Master nào.'
        ],
        selfCheck: {
          q: 'Vì sao khi khai báo `uint8_t dma_buf[64]` trong vùng **CCM RAM** trên STM32F407 thì CPU đọc/ghi bình thường nhưng DMA lại không truyền được byte nào?',
          a: 'Theo Bus Matrix của STM32F407, vùng CCM RAM (`0x1000_0000`) chỉ nối trực tiếp vào D-Bus của lõi Cortex-M4 để tăng tốc tính toán, KHÔNG có tuyến nối từ các bộ điều khiển DMA1/DMA2!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Kiến trúc Harvard (I-Code / D-Code / System Bus)', text: 'Cortex-M3/M4 tách riêng bus đọc lệnh (`I-Code`) và đọc dữ liệu (`D-Code`) vào Flash cùng bus `System` ra SRAM/Ngoại vi. Nhờ đó trong 1 chu kỳ xung nhịp CPU có thể vừa lấy lệnh kế tiếp vừa đọc/ghi dữ liệu SRAM mà không bị nghẽn cổ chai kiểu Von Neumann!' },
          { title: 'Cách hoạt động của Cache Line 32-byte', text: 'D-Cache không lưu từng byte rời rạc mà quản lý theo khối **32 byte (Cache Line)**. Clean = đẩy dữ liệu bẩn từ Cache xuống SRAM (trước DMA TX); Invalidate = đánh dấu bỏ bản trong Cache để CPU đọc lại từ SRAM (sau DMA RX).' }
        ],
        workedExample: 'Trên STM32H7 chạy D-Cache, muốn gửi mảng 64 byte qua SPI DMA TX: (1) Khai báo `__attribute__((aligned(32))) uint8_t tx[64];` → (2) CPU ghi dữ liệu vào `tx` → (3) Gọi `SCB_CleanDCache_by_Addr((uint32_t*)tx, 64);` → (4) Bắt đầu `HAL_SPI_Transmit_DMA()`.',
        refs: ['ST AN4839 — Level 1 Cache on STM32F7 and STM32H7 Series', 'ARM Cortex-M4 / M7 Technical Reference Manual — Bus Interfaces']
      }
    },
    {
      phaseId: 'E2',
      lesson: {
        id: 'e2-l13',
        tag: 'Cortex-M · NVIC',
        title: 'Cơ chế Ngắt Sâu trên ARM Cortex-M: Exception Stacking 8 Thanh ghi, `EXC_RETURN` & Tail-Chaining',
        desc: 'Hiểu chính xác tại sao hàm ngắt trên ARM Cortex-M chỉ cần là hàm C bình thường (không cần từ khóa __interrupt), cơ chế xếp chồng 8 thanh ghi trong 12 chu kỳ và phân biệt Preemption vs Sub-Priority.',
        formula: 'Stack Frame = [R0, R1, R2, R3, R12, LR, PC, xPSR] (32 bytes) | Latency = 12 cycles',
        lab: 'Cấu hình NVIC Priority Grouping 4-bit Preemption, kiểm chứng ngắt ưu tiên cao cắt ngang ngắt thấp và đọc giá trị EXC_RETURN trong thanh ghi LR lúc đang ở trong ISR.'
      },
      deep: {
        mechanism: 'Trên các MCU 8-bit/16-bit cũ, Compiler phải chèn mã Assembly cất thanh ghi vào đầu mỗi hàm ngắt. Nhưng **ARM Cortex-M làm việc này hoàn toàn bằng PHẦN CỨNG**: ngay khi ngắt xảy ra, phần cứng NVIC tự động đẩy 8 thanh ghi (`R0, R1, R2, R3, R12, LR, PC, xPSR` — đúng chuẩn Caller-Saved của AAPCS!) xuống Stack trong đúng **12 chu kỳ xung nhịp**, đồng thời nạp giá trị đặc biệt **`EXC_RETURN`** (ví dụ `0xFFFFFFF9` dùng MSP, `0xFFFFFFFD` dùng PSP) vào thanh ghi `LR`! Khi hàm C kết thúc bằng `BX LR`, thấy giá trị `0xFFFFFFFx`, phần cứng tự động bung ngược 8 thanh ghi từ Stack ra. Đặc biệt, nếu có ngắt thứ 2 đang chờ ngay lúc ngắt 1 vừa xong, **Tail-Chaining** bỏ qua bước bung rồi lại đẩy Stack — chuyển thẳng sang ngắt 2 chỉ tốn **6 chu kỳ**!',
        handCode: `/* Cấu hình NVIC chuẩn công nghiệp (FreeRTOS yêu cầu PriorityGroup 4: 100% Preemption, 0 Sub-Priority) */
void nvic_configure_clean(void) {
    /* Đặt 4 bit Preemption (0..15), 0 bit Sub-priority */
    NVIC_SetPriorityGrouping(3U); /* PRIGROUP = 3 -> 4 bit Preemption trên STM32 */

    /* Số NHỎ hơn = Ưu tiên CAO hơn!
     * Với FreeRTOS: các ngắt gọi API ...FromISR PHẢI có priority >= configLIBRARY_MAX_SYSCALL_INTERRUPT_PRIORITY (vd: >= 5) */
    NVIC_SetPriority(TIM1_UP_TIM10_IRQn, 2U); /* Ngắt điều khiển động cơ siêu khẩn (KHÔNG gọi API RTOS) */
    NVIC_SetPriority(USART1_IRQn, 6U);        /* Ngắt UART có gọi xQueueSendFromISR() */
    NVIC_EnableIRQ(TIM1_UP_TIM10_IRQn);
    NVIC_EnableIRQ(USART1_IRQn);
}`,
        pitfalls: [
          'Nhầm lẫn chiều ưu tiên NVIC: đặt Priority = 15 mà tưởng là cao nhất — trên ARM Cortex-M **số 0 là ưu tiên CAO NHẤT**!',
          'Trong FreeRTOS đặt ngắt UART ở Priority = 0 rồi gọi `xQueueSendFromISR()` → dính ngay `configASSERT()` treo cứng hệ thống vì vượt ngưỡng `MAX_SYSCALL_INTERRUPT_PRIORITY`!'
        ],
        vibeRule: 'Luôn dùng `PriorityGroup 4` (chỉ dùng Preemption Priority, bỏ Sub-Priority) cho mọi dự án STM32/FreeRTOS để tránh nhầm lẫn thứ tự cắt ngang ngắt.'
      },
      page: {
        diagram: `  [STACK FRAME TỰ ĐỘNG KHI VÀO NGẮT]           [TAIL-CHAINING (CORTEX-M)]
  Địa chỉ cao ▲                                  ISR 1 xong ──► (Bình thường: Unstack 12 + Stack 12 = 24 cyc)
              │  xPSR  (SP + 28)                 ISR 1 xong ──► [Tail-Chaining: 6 cycles!] ──► ISR 2 chạy ngay!
              │  PC    (SP + 24) ◄── Lệnh bị ngắt
              │  LR    (SP + 20)                 [GIÁ TRỊ ĐẶC BIỆT CỦA EXC_RETURN]
              │  R12   (SP + 16)                 • 0xFFFFFFF1: Trở về Handler Mode (ngắt lồng nhau)
              │  R3    (SP + 12)                 • 0xFFFFFFF9: Trở về Thread Mode, dùng MSP
              │  R2    (SP + 8)                  • 0xFFFFFFFD: Trở về Thread Mode, dùng PSP (FreeRTOS Task!)
              │  R1    (SP + 4)
  SP mới ───► │  R0    (SP + 0)
  Địa chỉ thấp ▼`,
        tableTitle: 'So sánh Preemption Priority vs Sub-Priority & 3 Cơ chế Tăng tốc NVIC',
        tableHeaders: ['Khái niệm NVIC', 'Cơ chế hoạt động', 'Ý nghĩa thực chiến'],
        tableRows: [
          ['Preemption Priority', 'Ngắt số nhỏ hơn ĐƯỢC PHÉP cắt ngang (Preempt) ngắt số lớn đang chạy', 'Dùng cho ngắt an toàn/động cơ cần đáp ứng ngay lập tức'],
          ['Sub-Priority', 'KHÔNG cắt ngang; chỉ quyết định ai chạy trước nếu 2 ngắt tới CÙNG LÚC', 'Nên đặt = 0 bit (`Group 4`) cho đơn giản & tương thích FreeRTOS'],
          ['Tail-Chaining', 'Chuyển trực tiếp từ ISR1 sang ISR2 không cần unstack/restack', 'Cắt giảm độ trễ từ 24 chu kỳ xuống chỉ còn 6 chu kỳ!'],
          ['Late-Arrival', 'Khi đang xếp Stack cho ngắt thấp mà ngắt cao ập tới → phục vụ ngắt cao trước', 'Đảm bảo ngắt ưu tiên cao không bao giờ phải chờ ngắt thấp chạy xong']
        ],
        steps: [
          'Bước 1 — Vẽ bảng phân cấp ưu tiên toàn hệ thống ra giấy (An toàn/Motor: 0–3, FreeRTOS SysTick/PendSV: 15, Ngoại vi dùng RTOS: 5–14).',
          'Bước 2 — Đọc cờ ngắt & xóa cờ Pending đúng quy định của ngoại vi ngay đầu ISR (nhớ đọc lại 1 lần để tránh bẫy Pipelined Write khiến ngắt bắn lại 2 lần!).',
          'Bước 3 — Giữ ISR siêu ngắn (chỉ chốt dữ liệu + báo cờ/Queue/Semaphore), đẩy xử lý nặng ra Main Loop hoặc RTOS Task.'
        ],
        labChecklist: [
          'Đặt Breakpoint bên trong `EXTI0_IRQHandler`, mở cửa sổ Registers trong STM32CubeIDE kiểm tra giá trị thanh ghi `LR = 0xFFFFFFF9`.',
          'Cấu hình 2 ngắt Timer (Priority 1 và Priority 5), bật chân GPIO trong mỗi ISR và soi Logic Analyzer thấy ISR Priority 1 cắt ngang ngay giữa ISR Priority 5!'
        ],
        selfCheck: {
          q: 'Tại sao nhiều lúc bạn đã xóa cờ ngắt (`TIM2->SR = ~TIM_SR_UIF;`) ở cuối hàm ISR nhưng hàm ngắt vẫn bị gọi lại thêm 1 lần nữa ngay lập tức?',
          a: 'Do độ trễ đường ống bus ghi (Write Buffer) từ lõi Cortex-M ra bus APB chậm hơn tốc độ CPU thoát hàm ISR! Khi CPU thoát ngắt, lệnh xóa cờ vẫn chưa tới thanh ghi ngoại vi nên NVIC tưởng ngắt vẫn đang Pending. Cách sửa chuẩn: xóa cờ ở ĐẦU hàm ISR, hoặc thêm 1 lệnh đọc giả `(void)TIM2->SR; __DSB();`!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Số bit ưu tiên thực tế của hãng Chip (`__NVIC_PRIO_BITS`)', text: 'Kiến trúc ARM định nghĩa thanh ghi ưu tiên 8-bit, nhưng nhà sản xuất chip chỉ triển khai các bit cao nhất để tiết kiệm diện tích silicon! STM32 triển khai **4 bit** (16 mức `0..15`), nRF52 triển khai **3 bit** (8 mức `0..7`). Hàm `NVIC_SetPriority()` tự dịch bit nên luôn dùng API CMSIS thay vì ghi tay!' },
          { title: 'Tại sao `PendSV` và `SysTick` trong FreeRTOS phải có Priority THẤP NHẤT (15)?', text: 'Để Context Switch của RTOS không bao giờ cắt ngang các ngắt phần cứng quan trọng (UART, SPI, ADC, Motor) đang phục vụ thời gian thực!' }
        ],
        workedExample: 'Trên STM32F4 chạy `72MHz`, độ trễ vào ngắt 12 chu kỳ tương đương `12 / 72MHz = 166.7 ns` — cực kỳ xác định (Deterministic), vượt trội hoàn toàn so với hệ điều hành Linux thông thường (độ trễ hàng chục đến hàng trăm micro-giây).',
        refs: ['Joseph Yiu — The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors (Ch. 7 & 8)', 'ARM Cortex-M4 Devices Generic User Guide (DUI 0553A)']
      }
    },
    {
      phaseId: 'E2',
      lesson: {
        id: 'e2-l14',
        tag: 'Timer · Công suất',
        title: 'Advanced Timer Chuyên sâu: Complementary PWM + Dead-Time (Cầu H/BLDC), Break Input & Hardware Encoder',
        desc: 'Làm chủ bộ Timer nâng cao (TIM1/TIM8) để lái mạch cầu H, biến tần, động cơ BLDC không bao giờ nổ MOSFET do Shoot-Through và đọc Encoder 4× bằng phần cứng tốn 0% CPU.',
        formula: 'f_PWM = f_TIM / ((PSC+1)×(ARR+1)) | Dead-Time (t_DT) > t_off_MOSFET + t_delay_driver',
        lab: 'Cấu hình TIM1 xuất cặp xung bù CH1/CH1N có Dead-Time 1µs và kiểm chứng 2 xung không bao giờ cùng ở mức HIGH trên Logic Analyzer.'
      },
      deep: {
        mechanism: 'Khi điều khiển mạch cầu nửa (Half-Bridge: 1 MOSFET trên + 1 MOSFET dưới) trong mạch lái động cơ DC/BLDC hay nguồn nghịch lưu, nếu MOSFET trên chưa kịp tắt hẳn mà MOSFET dưới đã bật, nguồn công suất `24V–400V` bị nối tắt trực tiếp xuống GND (**Shoot-Through**) → nổ tan cả cặp MOSFET trong vài micro-giây! Bộ **Advanced Timer (TIM1/TIM8)** trên STM32 giải quyết bằng phần cứng: tự tạo cặp xung ngược pha (`CH1` và `CH1N`) kèm khoảng trễ chết **Dead-Time (`BDTR.DTG`)** ép CẢ 2 MOSFET cùng tắt trong `0.5–2µs` giữa mỗi lần chuyển trạng thái, cộng thêm chân ngắt khẩn cấp **Break Input (`BKIN`)** cắt toàn bộ PWM về trạng thái an toàn trong vài chục nanô-giây (không cần CPU can thiệp!) khi mạch đo quá dòng báo lỗi!',
        handCode: `/* Cấu hình nhanh Dead-Time + Break Input trên TIM1 (STM32) */
void tim1_enable_complementary_pwm(uint8_t dtg_code) {
    /* 1. Bật ngõ ra chính CH1 và ngõ ra bù CH1N */
    TIM1->CCER |= TIM_CCER_CC1E | TIM_CCER_CC1NE;
    /* 2. Cài Dead-Time (DTG) + Bật chân ngắt khẩn BKIN (BKE) + Main Output Enable (MOE) */
    TIM1->BDTR = (uint32_t)(dtg_code & 0xFFU)
               | TIM_BDTR_BKE    /* Nếu chân BKIN kích -> cắt PWM bằng phần cứng ngay! */
               | TIM_BDTR_AOE    /* Tự khôi phục ở chu kỳ tiếp theo hoặc giữ khóa an toàn */
               | TIM_BDTR_MOE;   /* Bắt buộc bật MOE trên TIM1/TIM8 mới có xung ra chân! */
}`,
        pitfalls: [
          'Cấu hình TIM1/TIM8 giống hệt TIM2/TIM3 rồi thắc mắc sao đo chân ra 0V không có xung PWM — vì quên bật bit **`TIM1->BDTR |= TIM_BDTR_MOE`** (Main Output Enable chỉ có trên Advanced Timer)!',
          'Đọc Encoder động cơ quay nhanh bằng ngắt ngoài `EXTI` → quá tải CPU và mất xung khi rung trục; dùng **Timer Encoder Mode (TI1 & TI2)** phần cứng tự đếm lên/xuống chuẩn 4× kể cả lúc trục rung lắc!'
        ],
        vibeRule: 'Luôn kiểm tra dạng sóng `CH1` và `CH1N` trên Oscilloscope 2 kênh xác nhận có khoảng Dead-Time rõ ràng TRƯỚC khi cấp điện áp công suất 24V/48V vào cầu H!'
      },
      page: {
        diagram: `  CH1  (High-Side): ────────┐           ┌────────────┐
                            └───────────┘            └───────────
                            ◄── t_DT ──► ◄── t_DT ──►
  CH1N (Low-Side):  ────────────┐   ┌────────────────────┐   ┌───
                                └───┘                    └───┘
                    (Cả 2 cùng LOW trong t_DT → TUYỆT ĐỐI không Shoot-Through!)`,
        tableTitle: '4 Chế độ Chuyên sâu của Hardware Timer trên Vi điều khiển',
        tableHeaders: ['Chế độ Timer', 'Cơ chế phần cứng', 'Ứng dụng công nghiệp'],
        tableRows: [
          ['Center-Aligned PWM', 'Đếm lên `0→ARR` rồi đếm xuống `ARR→0`', 'Điều khiển động cơ FOC 3 pha (giảm nhiễu hài & đo dòng đúng giữa xung)'],
          ['Complementary + Dead-Time', 'Xuất cặp `CHx/CHxN` có khoảng trễ chết `BDTR.DTG`', 'Cầu H động cơ DC, BLDC, Biến tần Inverter, mạch Buck đồng bộ'],
          ['Break Input (`BKIN`)', 'Cắt toàn bộ PWM về trạng thái an toàn trong ~30ns', 'Bảo vệ ngắn mạch/quá dòng phần cứng kể cả khi CPU đang bị treo!'],
          ['Encoder Interface Mode', 'Tự đếm pha A/B tăng giảm thanh ghi `CNT`', 'Đo vị trí/tốc độ động cơ Servo, CNC, Robot tự hành (0% tải CPU)']
        ],
        steps: [
          'Bước 1 — Tra thời gian tắt `t_d(off) + t_f` của MOSFET và độ trễ của Gate Driver (ví dụ IR2104/DRV8301) rồi chọn Dead-Time tối thiểu gấp 2–3 lần.',
          'Bước 2 — Nối tín hiệu từ Comparator bảo vệ quá dòng vào chân `TIM1_BKIN` để khóa cứng PWM ngay lập tức khi quá dòng.',
          'Bước 3 — Dùng chế độ `Trigger Output (TRGO)` của Timer kích trực tiếp cho **ADC lấy mẫu đồng bộ** đúng tâm xung PWM tránh nhiễu chuyển mạch!'
        ],
        labChecklist: [
          'Xuất cặp xung `TIM1_CH1` và `TIM1_CH1N` ở 20kHz, Duty 40%, Dead-Time 1µs và đo bằng Logic Analyzer/Oscilloscope.',
          'Cấu hình `TIM2` ở Encoder Mode đọc bộ mã hóa quay (Rotary Encoder) rồi in giá trị `(int16_t)TIM2->CNT` lên UART.'
        ],
        selfCheck: {
          q: 'Vì sao khi đo dòng pha động cơ trong mạch điều khiển FOC, người ta phải dùng `TIM1 TRGO` kích mẫu ADC đúng vào điểm giữa xung PWM thay vì lấy mẫu ngẫu nhiên?',
          a: 'Bởi vì ngay tại sườn đóng/ngắt MOSFET có gai nhiễu chuyển mạch rất lớn (di/dt và dv/dt), đồng thời dòng chỉ chảy qua trở Shunt nhánh dưới (Low-Side Shunt) khi MOSFET dưới đang mở hoàn toàn — lấy mẫu đúng giữa xung (Center-Aligned) cho giá trị dòng trung bình sạch nhiễu nhất!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Shadow Register & Preload (`ARPE` / `OCxPE`)', text: 'Khi đổi Duty Cycle (`CCR1`) giữa chừng lúc động cơ đang quay, nếu KHÔNG bật Preload (`OC1PE`), giá trị mới có tác dụng ngay lập tức có thể tạo ra xung bị cụt hoặc xung 100% bất thường gây giật động cơ! Bật `OC1PE` đảm bảo giá trị mới chỉ nạp sạch sẽ vào đúng đầu chu kỳ tiếp theo (Update Event).' },
          { title: 'Công thức giải mã thanh ghi `DTG[7:0]` trên STM32', text: 'Thanh ghi 8-bit `DTG` chia làm 4 dải phi tuyến (`0xx` bước `1×t_DTS`, `10x` bước `2×t_DTS`, `110` bước `8×t_DTS`, `111` bước `16×t_DTS`) giúp đạt độ mịn nanô-giây ở vùng nhỏ và kéo dài tới hàng chục micro-giây ở vùng lớn!' }
        ],
        workedExample: 'Với `f_TIM = 72 MHz` (`t_DTS = 13.89 ns`), muốn Dead-Time `t_DT = 1.0 µs` → `1000 / 13.89 ≈ 72` ticks → chọn dải `0xxxxxxx` (`DTG = 72 = 0x48`) → `t_DT = 72 × 13.89ns = 1.00 µs` chính xác!',
        refs: ['ST AN4013 — STM32 Cross-Series Timer Overview', 'ST AN4776 — General-Purpose Timer Cookbook for STM32 Microcontrollers']
      }
    },
    {
      phaseId: 'E2',
      lesson: {
        id: 'e2-l15',
        tag: 'DMA · Tốc độ cao',
        title: 'DMA Chuyên sâu: Circular Mode, Double-Buffer (Ping-Pong) & Xử lý Luồng Dữ liệu 0% Rớt Mẫu',
        desc: 'Thiết kế hệ thống thu thập ADC âm thanh/rung động, UART tốc độ cao (1–4 Mbps) hoặc màn hình SPI bằng DMA vòng tròn + ngắt Half-Transfer (HT) & Transfer-Complete (TC).',
        formula: 'Ping-Pong: DMA ghi [Nửa 2] song song CPU xử lý [Nửa 1] → Thời gian xử lý < T_half_buf',
        lab: 'Xây dựng mạch thu ADC 100 kSPS bằng Timer TRGO → Circular DMA (512 mẫu) + xử lý FFT/RMS trên 2 nửa đệm HT/TC.'
      },
      deep: {
        mechanism: 'Nếu dùng DMA chế độ Normal (một lần), khi DMA nhận xong buffer bạn phải dừng lại, xử lý xong dữ liệu rồi mới khởi động lại DMA — trong khoảng thời gian dừng đó, **mọi mẫu ADC hoặc byte UART mới tới đều bị MẤT sạch**! Kỹ thuật công nghiệp gọi là **Ping-Pong (Double Buffering)** dùng **Circular DMA**: cấp 1 mảng `buf[2*N]` chia đôi thành nửa đầu `[0..N-1]` và nửa sau `[N..2N-1]`. Khi DMA ghi hết nửa đầu, phần cứng bắn ngắt **Half-Transfer (`HT`)** và **tự động ghi tiếp sang nửa sau không dừng 1 nano-giây nào**! Trong lúc đó CPU thảnh thơi xử lý nửa đầu. Khi DMA xong nửa sau, nó bắn ngắt **Transfer-Complete (`TC`)** và tự quay vòng về đầu mảng, còn CPU xử lý nửa sau!',
        handCode: `/* Mô hình Ping-Pong chuẩn công nghiệp với Circular DMA (ADC/UART/I2S Audio) */
#define HALF_LEN  256U
static uint16_t adc_buf[HALF_LEN * 2U];
static volatile uint8_t ready_half = 0U; /* 1 = nửa đầu sẵn sàng, 2 = nửa sau sẵn sàng */

void HAL_ADC_ConvHalfCpltCallback(ADC_HandleTypeDef *hadc) {
    (void)hadc;
    ready_half = 1U; /* DMA đang ghi nửa [256..511] -> CPU xử lý [0..255] */
}

void HAL_ADC_ConvCpltCallback(ADC_HandleTypeDef *hadc) {
    (void)hadc;
    ready_half = 2U; /* DMA đã quay về ghi [0..255] -> CPU xử lý [256..511] */
}

void process_loop(void) {
    if (ready_half == 1U) {
        ready_half = 0U;
        compute_rms(&adc_buf[0], HALF_LEN);
    } else if (ready_half == 2U) {
        ready_half = 0U;
        compute_rms(&adc_buf[HALF_LEN], HALF_LEN);
    }
}`,
        pitfalls: [
          'Thời gian CPU xử lý nửa đệm (`compute_rms`) lâu hơn thời gian DMA nạp đầy nửa kia → DMA vòng lại ghi đè lên mảng đang xử lý gây sai dữ liệu âm thầm (Buffer Overrun)! Luôn kiểm tra cờ `ready_half != 0` trước khi gán mới để bắt lỗi Overrun.',
          'Quên kiểm tra tốc độ bộ đệm UART DMA khi nhận gói có độ dài thay đổi: phải kết hợp **Circular DMA + Ngắt `UART IDLE Line`** + tính vị trí mới bằng `BUF_SIZE - __HAL_DMA_GET_COUNTER(hdma)`!'
        ],
        vibeRule: 'Với mọi luồng dữ liệu liên tục (Audio I2S, ADC rung động, UART Modbus/GPS tốc độ cao), mặc định dùng Circular DMA + HT/TC hoặc IDLE Line — không bao giờ nhận từng byte bằng ngắt `RXNE` ở baudrate cao!'
      },
      page: {
        diagram: `  Thời gian ──────────────────────────────────────────────────────────────►
  DMA ghi:   [▓▓▓ Nửa 1 (0..255) ▓▓▓][░░░ Nửa 2 (256..511) ░░░][▓▓▓ Nửa 1 ▓▓▓]
                                     ▲                         ▲
                                  Ngắt HT                   Ngắt TC
  CPU xử lý:                         [✓ Xử lý Nửa 1]           [✓ Xử lý Nửa 2]
                                     (Không mất 1 mẫu nào · Tải CPU giảm 90%!)`,
        tableTitle: 'So sánh 3 Phương pháp Thu/Phát Dữ liệu Ngoại vi',
        tableHeaders: ['Phương pháp', 'Tải CPU @ 115200bps / 100kSPS', 'Nguy cơ mất dữ liệu', 'Khi nào nên dùng'],
        tableRows: [
          ['Polling (`while`)', '~100% (chặn CPU)', 'Rất cao nếu đang bận việc khác', 'Chỉ dùng lúc test đơn giản hoặc Bootloader'],
          ['Interrupt từng byte (`RXNE`)', '10–40% (100.000 ngắt/giây!)', 'Cao ở tốc độ > 50kHz', 'Tốc độ thấp (nút nhấn, lệnh UART chậm)'],
          ['Circular DMA + HT/TC / IDLE', '< 1–3% (chỉ ~400 ngắt/giây)', '0% nếu thời gian xử lý < T_half', 'Chuẩn sản phẩm thương mại (ADC, Audio, SPI LCD, UART)']
        ],
        steps: [
          'Bước 1 — Chọn kích thước nửa đệm `HALF_LEN` phù hợp ngân sách RAM và độ trễ chấp nhận được (ví dụ ở 100 kSPS, `HALF_LEN=256` tạo độ trễ chỉ `2.56ms`).',
          'Bước 2 — Thêm biến đếm `overrun_cnt` ngay trong callback HT/TC (nếu cờ cũ chưa kịp xử lý mà ngắt mới đã tới → tăng `overrun_cnt` để phát hiện quá tải).',
          'Bước 3 — Nếu dùng UART nhận độ dài bất kỳ, kết hợp **Circular DMA + Ngắt HT + Ngắt TC + Ngắt IDLE** đẩy toàn bộ vào 1 hàm xử lý thống nhất `uart_rx_check()`!'
        ],
        labChecklist: [
          'Đo tải CPU bằng chân GPIO bật/tắt trong hàm `compute_rms()` trên Oscilloscope để thấy rõ độ rộng xung xử lý phải nhỏ hơn `T_half`.',
          'Kiểm thử mô hình UART Circular DMA + IDLE Line với các gói tin ngắn 3 byte và gói dài 400 byte liên tiếp.'
        ],
        selfCheck: {
          q: 'Trong kỹ thuật UART Circular DMA + IDLE Line, tại sao ngoài ngắt IDLE người ta vẫn NÊN gọi hàm kiểm tra dữ liệu trong cả ngắt `HT` và `TC`?',
          a: 'Bởi vì nếu bên phát gửi liên tục một chuỗi dài hơn kích thước buffer mà không nghỉ (nên đường dây không bao giờ vào trạng thái IDLE!), nếu chỉ chờ IDLE thì DMA sẽ quay vòng ghi đè mất dữ liệu cũ. Gọi thêm ở HT và TC giúp rút dữ liệu kịp thời ở mọi kích thước gói!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Cơ chế DMA FIFO & Burst Transfer trên STM32F4/H7', text: 'DMA nâng cao có 1 bộ đệm FIFO 16-byte cho phép gom 4 byte 8-bit từ UART thành 1 lần ghi 32-bit (Word) vào SRAM — giảm 4 lần số chu kỳ chiếm Bus Matrix, nhường băng thông cho CPU và các ngoại vi khác.' },
          { title: 'Đếm số byte đã nhận trong Circular DMA', text: 'Thanh ghi `NDTR` của DMA đếm **NGƯỢC** từ `BUF_SIZE` về `0`! Do đó vị trí đầu ghi hiện tại của DMA luôn là `pos = BUF_SIZE - DMA_Stream->NDTR`. Nếu `pos >= old_pos` đọc 1 đoạn; nếu `pos < old_pos` (vừa quay vòng) đọc đoạn cuối mảng rồi đọc từ `0..pos`.' }
        ],
        workedExample: 'Thu ADC 16-bit tốc độ `100 kSPS`, `HALF_LEN = 500` mẫu → mỗi `5.0 ms` mới bắn 1 ngắt HT/TC (chỉ 200 ngắt/giây thay vì 100.000 ngắt/giây!).',
        refs: ['ST AN4031 — Using the STM32F2, STM32F4 and STM32F7 Series DMA Controller', 'MaJerle — STM32 USART DMA RX with IDLE Line Detection Guide']
      }
    },

    // ==================== PHASE E3 (+3 BÀI VẬT LÝ SI/PI & STACKUP) ====================
    {
      phaseId: 'E3',
      lesson: {
        id: 'e3-l9',
        tag: 'Vật lý PCB · SI',
        title: 'Bản chất Signal Integrity (SI): Sườn lên `t_r`, Tần số gối `f_knee = 0.5/t_r`, Đường truyền & Phản xạ `Γ`',
        desc: 'Hiểu quy tắc sống còn của Eric Bogatin: KHÔNG phải tần số xung nhịp, mà chính THỜI GIAN SƯỜN LÊN (Rise Time) mới quyết định dây PCB trở thành đường truyền cao tần!',
        formula: 'f_knee = 0.5 / t_r | v_FR4 ≈ 15 cm/ns | L_crit ≈ t_r × v / 6 | Γ = (Z_L − Z_0)/(Z_L + Z_0)',
        lab: 'Tính tần số gối f_knee và độ dài tới hạn L_crit cho xung SPI 10MHz có t_r = 1.5ns, và mô phỏng phản xạ dây trên LTspice (TLINE).'
      },
      deep: {
        mechanism: 'Sai lầm phổ biến nhất của người mới làm phần cứng là nghĩ *"Mạch mình chạy SPI có 4 MHz thôi, tần số thấp mà, đi dây sao cũng được!"*. **SAI HOÀN TOÀN!** Theo định luật Eric Bogatin (*Signal & Power Integrity - Simplified*), băng thông thật chứa năng lượng nhiễu của sóng vuông phụ thuộc vào **thời gian sườn lên (`t_r`)**, KHÔNG phải tần số lặp lại! Một chân GPIO STM32 cấu hình `VERY_HIGH_SPEED` có `t_r ≈ 1.5 ns` → **Tần số gối `f_knee = 0.5 / 1.5ns = 333 MHz`!** Sóng điện từ truyền trong nhựa FR4 với tốc độ `v ≈ 15 cm/ns` (`6 inch/ns`). Hễ dây dài quá độ dài tới hạn **`L_crit ≈ (t_r × v) / 6`** (~3.7 cm với `t_r = 1.5ns`), dây đồng biến thành **Đường truyền sóng (Transmission Line)**: nếu trở kháng nguồn/tải không khớp với trở kháng đặc tính dây (`Z_0 ≈ 50Ω`), sóng dội qua lại liên tục (`Γ = (Z_L - Z_0)/(Z_L + Z_0)`) gây gai Ringing/Overshoot phá hỏng bit và phát xạ EMI khủng khiếp!',
        handCode: `/* Bộ quy tắc vàng Signal Integrity của Eric Bogatin (nhớ thuộc lòng):
 * 1. Tốc độ sóng điện từ trên PCB FR4 (Er ≈ 4.2):
 *    - Microstrip (Lớp ngoài): ~16–17 cm/ns (~60 ps/cm)
 *    - Stripline  (Lớp trong): ~14–15 cm/ns (~68 ps/cm)
 * 2. Băng thông tín hiệu số:  f_knee [GHz] = 0.5 / t_r [ns]
 *    Ví dụ: t_r = 1 ns -> chứa hài mạnh tới 500 MHz dù Clock chỉ 1 MHz!
 * 3. Độ dài tới hạn phải phối hợp trở kháng: L_crit ≈ t_r * v / 6
 *    Ví dụ: t_r = 1 ns -> L_crit ≈ 2.5 cm! Dài hơn 2.5 cm PHẢI có trở 33Ω nối tiếp!
 * 4. Hạ tốc độ GPIO Slew Rate trong Firmware (LOW/MEDIUM) làm tăng t_r lên 5–10 ns
 *    -> đẩy L_crit lên > 12 cm và giảm nhiễu EMI tới 10–15 dB miễn phí!
 */`,
        pitfalls: [
          'Bật toàn bộ chân GPIO STM32 ở chế độ `GPIO_SPEED_FREQ_VERY_HIGH` cho cả LED/I2C/UART chậm → tạo sườn xung 1ns làm cả bo mạch rung chuông Ringing và trượt kiểm định EMC!',
          'Nghĩ rằng tín hiệu chạy trong lõi đồng còn nhựa FR4 chỉ để đỡ — thực tế **năng lượng sóng điện từ truyền trong lớp điện môi FR4 nằm GIỮA dây tín hiệu và mặt phẳng GND tham chiếu**!'
        ],
        vibeRule: 'Luôn kiểm tra `t_r` (Rise Time) trong Datasheet IC, tính `L_crit = t_r × 2.5 cm/ns`: dây nào dài hơn `L_crit` bắt buộc đặt trở nối tiếp `22–33Ω` sát nguồn phát và giữ mặt GND nguyên vẹn bên dưới!'
      },
      page: {
        diagram: `  Sóng vuông 1MHz nhưng sườn lên t_r = 1ns!       [TRUYỀN SÓNG TRONG ĐIỆN MÔI FR4]
        ▲                                          [Dây tín hiệu L1] ───► Dòng đi (I)
    3.3V│    ┌──────────┐                          ░░░░ Trường Điện Từ E & H ░░░░ (Năng lượng chạy ở ĐÂY!)
        │   /│          │                          [Mặt phẳng GND L2] ◄── Dòng về (Return Path bám sát!)
      0V│──/─┴──────────┴──► t
         ◄t_r►  f_knee = 0.5 / 1ns = 500 MHz!      Nếu cắt rãnh GND L2 → Trường bị vỡ → Phản xạ + Phát EMI!`,
        tableTitle: 'Bảng Tra Nhanh Tần số gối `f_knee` & Độ dài tới hạn `L_crit` trên FR4',
        tableHeaders: ['Thời gian sườn lên `t_r`', 'Tần số gối `f_knee`', 'Độ dài tới hạn `L_crit`', 'Hành động thiết kế bắt buộc'],
        tableRows: [
          ['10 ns (UART/I2C chậm)', '50 MHz', '~25 cm', 'Hầu như không cần phối hợp trở kháng; chỉ cần GND tốt'],
          ['2 ns (SPI 20MHz / RMII)', '250 MHz', '~5.0 cm', 'Đặt trở `22–33Ω` sát chân phát + không cắt mặt GND'],
          ['0.5 ns (USB HS / SDIO)', '1.0 GHz', '~1.25 cm', 'Bắt buộc PCB ≥ 4 lớp + kiểm soát trở kháng `50Ω/90Ω`'],
          ['0.15 ns (DDR3/4, PCIe)', '3.3 GHz', '~0.37 cm', 'Bắt buộc PCB 6–8 lớp, Stripline, căn chiều dài & Via Stub!']
        ],
        steps: [
          'Bước 1 — Hạ cấu hình GPIO Slew Rate xuống mức thấp nhất vẫn đảm bảo tốc độ truyền (ví dụ LED/I2C/UART để `LOW`, SPI 10MHz để `MEDIUM`).',
          'Bước 2 — Tính `L_crit` cho mọi đường Clock và Bus dữ liệu nhanh (`SPI_SCK`, `QSPI`, `RMII`, `USB`).',
          'Bước 3 — Đặt trở Series Termination `22–33Ω` cách chân phát `< 5mm` (không đặt ở giữa hay cuối dây!).'
        ],
        labChecklist: [
          'Đo dạng sóng chân `SPI_SCK` STM32 trên Oscilloscope (dùng lò xo GND ngắn!) khi đổi `GPIO_SPEED_FREQ_LOW` vs `VERY_HIGH` để tận mắt thấy gai Ringing biến mất!',
          'Mô phỏng 1 đường truyền 50Ω dài 10cm (`td = 0.65ns`) có và không có trở 33Ω nối tiếp trên LTspice.'
        ],
        selfCheck: {
          q: 'Một tín hiệu Clock tần số thấp chỉ 1 MHz nhưng có thời gian sườn lên `t_r = 1 ns`. Băng thông đáng kể (`f_knee`) của nó là bao nhiêu và có thể gây nhiễu EMI ở dải trăm MHz không?',
          a: '`f_knee = 0.5 / 1ns = 500 MHz`! Nó phát xạ hài nhiễu cực mạnh suốt từ 30 MHz tới 500 MHz (đúng dải đo kiểm định EMC FCC/CE!) dù tần số cơ bản chỉ 1 MHz!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Công thức Hệ số Phản xạ `Γ` (Reflection Coefficient)', text: 'Tại điểm thay đổi trở kháng từ `Z_0` sang `Z_L`: `Γ = (Z_L − Z_0) / (Z_L + Z_0)`. Ở đầu vào cổng CMOS trở kháng rất lớn (`Z_L ≈ ∞`), `Γ = +1` → sóng bị phản xạ ngược lại 100% cộng dồn lên gấp đôi áp (Overshoot)! Khi ta đặt trở nối tiếp `R_s` sát nguồn phát sao cho `Z_out_MCU + R_s ≈ Z_0 (50Ω)`, sóng phản xạ quay về nguồn bị **hấp thụ sạch (`Γ_source = 0`)** → không còn dội qua lại (Ringing) nữa!' },
          { title: 'Nhiễu Xuyên Âm NEXT & FEXT (Crosstalk)', text: 'Hai dây chạy song song có điện dung hỗ cảm (`C_m`) và điện cảm hỗ cảm (`L_m`). **Luật 3W** (tâm-tâm ≥ 3× bề rộng dây, tức khe hở ≥ 2W) giảm xuyên âm ~70%; nhưng mạnh hơn nữa là **giảm chiều cao điện môi `H`** tới mặt GND (PCB 4–6 lớp có `H = 0.1–0.2mm` giảm xuyên âm mạnh gấp 10 lần PCB 2 lớp `H = 1.6mm`!).' }
        ],
        workedExample: 'Chân phát SPI có trở kháng ra `Z_out ≈ 18Ω`, đi dây `50Ω` dài 8cm (`> L_crit`). Đặt trở nối tiếp `R_s = 50 − 18 = 32Ω` → chọn chuẩn E24 là **`33Ω`** đặt cách chân MCU `< 5mm`!',
        refs: ['Eric Bogatin — Signal and Power Integrity: Simplified (3rd Ed.), Chapters 6–10', 'Rick Hartley — Signal Integrity & Return Paths (AltiumLive / IEEE EMC)']
      }
    },
    {
      phaseId: 'E3',
      lesson: {
        id: 'e3-l10',
        tag: 'Vật lý PCB · PDN',
        title: 'Bản chất Power Integrity (PDN): Trở kháng Mục tiêu `Z_target`, Tần số Cộng hưởng `SRF` & Bẫy Anti-Resonance',
        desc: 'Hiểu tại sao tụ điện không còn là tụ ở tần số cao (trở thành cuộn cảm sau điểm SRF!), cách tính trở kháng mạng nguồn PDN và lý do kỹ sư hiện đại tránh ghép 3 giá trị tụ lệch nhau kiểu cũ.',
        formula: 'Z_target = (V_DD × Ripple%) / I_transient | f_SRF = 1 / (2π√(L_ESL · C))',
        lab: 'Dùng biểu đồ trở kháng tụ Murata SimSurfing so sánh tụ 100nF vỏ 0402 vs 0805 và quan sát đỉnh Anti-Resonance khi ghép 100nF + 1nF.'
      },
      deep: {
        mechanism: 'Một tụ gốm thực tế luôn là mạch nối tiếp **`R_ESR + L_ESL + C`** (trong đó `L_ESL` sinh ra từ bản thân thân tụ, Pad hàn, dây nối và **Via xuống mặt GND**!). Khi tần số tăng, trở kháng tụ giảm dần cho tới điểm **Tần số tự cộng hưởng (`SRF = 1 / (2π√(LC))`)** — vượt qua `SRF`, tụ biến thành **CUỘN CẢM** và trở kháng tăng vọt! Trước đây sách cũ hay dạy ghép song song 3 tụ `10µF + 100nF + 1nF`, nhưng **Eric Bogatin & Rick Hartley** đã chứng minh: ở tần số giữa `SRF(100nF)` và `SRF(1nF)`, con `100nF` đã thành cuộn cảm còn con `1nF` vẫn là tụ → hai con tạo thành **mạch cộng hưởng song song LC (Anti-Resonance)** vọt đỉnh trở kháng lên gấp 5–10 lần, làm nhiễu nguồn TỆ HƠN! Giải pháp hiện đại: dùng **nhiều tụ CÙNG GIÁ TRỊ (ví dụ nhiều tụ `100nF` hoặc `1µF` vỏ nhỏ 0402/0603)** gắn bằng **2 Via ngắn sát Pad** xuống mặt phẳng `PWR–GND` ép sát nhau!',
        handCode: `/* Quy tắc thiết kế PDN (Power Delivery Network) chuẩn hiện đại:
 * 1. Tính Trở kháng mục tiêu Z_target:
 *    Ví dụ: Nguồn 3.3V cho phép sụt 5% (0.165V) khi xung dòng nhảy 0.5A:
 *    => Z_target = 0.165V / 0.5A = 0.33 Ohm (phải giữ |Z_PDN(f)| < 0.33 Ohm mọi tần số!)
 * 2. Giảm độ tự cảm lắp đặt (Mounting Inductance) QUAN TRỌNG HƠN trị số tụ!
 *    - Via đặt NGAY CẠNH Pad (2 Via song song cho mỗi tụ) thay vì kéo dây dài 5mm!
 *    - Vỏ tụ nhỏ (0402/0603) có ESL nhỏ hơn nhiều so với 1206.
 * 3. Dùng nhiều tụ giống nhau (ví dụ 4× 100nF 0402/0603 X7R) thay vì trộn 100nF + 10nF + 1nF
 *    để KHÔNG sinh đỉnh cộng hưởng ngược Anti-Resonance!
 */`,
        pitfalls: [
          'Kéo dây mảnh dài 6mm từ Pad tụ 100nF rồi mới cắm 1 Via xuống GND: độ tự cảm dây + Via (~5–8 nH) làm hỏng sạch hiệu quả lọc của tụ ở dải > 30 MHz!',
          'Nhét 3 tụ `10µF + 100nF + 1nF` mà không kiểm tra ESR gây đỉnh Anti-Resonance đúng ngay tần số hài xung Clock MCU!'
        ],
        vibeRule: 'Luôn kiểm tra trên layout PCB: tụ Decoupling phải kết nối qua **Via cắm ngay sát 2 đầu Pad (Fanout ngắn < 1mm)** xuống thẳng mặt phẳng GND ở Lớp 2.'
      },
      page: {
        diagram: `  |Z| (Ω) ▲     [ĐƯỜNG CONG TRỞ KHÁNG TỤ THỰC TẾ & ANTI-RESONANCE]
          │  \\          /\\  ◄── Đỉnh ANTI-RESONANCE (bẫy ghép 100nF // 1nF!)
          │   \\  100nF /  \\  1nF   /
          │    \\      /    \\      /  (Sau SRF: Tụ biến thành CUỘN CẢM!)
          │     \\____/      \\____/
          │      SRF1        SRF2
          └──────────────────────────────► Tần số f (Hz)
  ★ Cách đúng: Nhiều tụ CÙNG GIÁ TRỊ (vỏ 0402/0603, 2 Via sát Pad) → Kéo tụt toàn bộ |Z| phẳng xuống!`,
        tableTitle: 'Phân tầng Lọc Nguồn PDN theo Dải Tần số (Từ DC đến GHz)',
        tableHeaders: ['Dải tần số', 'Phần tử chịu trách nhiệm chính', 'Mục tiêu thiết kế'],
        tableRows: [
          ['DC – 100 kHz', 'Bộ ổn áp VRM / Buck Converter', 'Hồi tiếp nhanh, tụ hóa/polymer Bulk `47–220µF` giữ áp ổn định'],
          ['100 kHz – 5 MHz', 'Tụ gốm Bulk `4.7µF – 22µF` (0805/1206 X7R)', 'Bù dòng chuyển mạch khung gói (Wi-Fi TX, động cơ bật)'],
          ['5 MHz – 150 MHz', 'Tụ Decoupling `100nF / 1µF` (0402/0603 X7R)', 'Đặt sát từng cặp chân VDD/VSS, Via cắm sát Pad giảm ESL tối đa'],
          ['> 150 MHz – GHz', 'Tụ phẳng giữa cặp mặt `PWR – GND` ép sát (≤ 0.1mm)', 'Chỉ đạt được trên PCB 4–6–8 lớp có cặp Plane ghép chặt!']
        ],
        steps: [
          'Bước 1 — Tính `Z_target = (V_DD × %Ripple) / ΔI_max` cho từng nhánh nguồn (`3.3V`, `1.8V`, `VDD_CORE`).',
          'Bước 2 — Ưu tiên tối ưu **đường gắn Via ngắn nhất (< 1mm)** từ Pad tụ xuống mặt GND thay vì tăng mù quáng dung lượng tụ.',
          'Bước 3 — Dùng cặp mặt `PWR – GND` cách nhau `≤ 0.1mm` trên bo 6–8 lớp để làm tụ siêu tốc tần số GHz tự nhiên cho CPU/FPGA.'
        ],
        labChecklist: [
          'Vào công cụ web miễn phí **Murata SimSurfing**, chọn tụ `100nF 0603 X7R` xem chính xác điểm SRF (~20–30 MHz) và đường cong DC Bias.',
          'So sánh cách cắm Via cho tụ Decoupling: Via sát bên hông Pad (tốt nhất) vs dây dài ra mới cắm Via (kém nhất).'
        ],
        selfCheck: {
          q: 'Vì sao đặt 2 Via song song ngay sát cạnh Pad của tụ 100nF lại lọc nhiễu cao tần tốt hơn nhiều so với kéo 1 đường dây 5mm rồi cắm 1 Via?',
          a: 'Vì ở tần số cao, độ tự cảm ký sinh `L_mount` của đoạn dây + Via mới là yếu tố giới hạn (`X_L = 2πfL`). Cắm 2 Via song song sát Pad giảm gần một nửa độ tự cảm vòng lặp, đẩy hiệu quả lọc lên dải tần cao hơn nhiều!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Công thức Độ tự cảm Vòng lắp đặt (Mounting Inductance)', text: 'Mỗi `1mm` dây đồng tạo thêm ~`0.8–1.0 nH` tự cảm; 1 lỗ Via xuyên bo 1.6mm tạo ~`0.8–1.2 nH`. Nếu bạn kéo dây 5mm mới tới Via, tổng `L_loop ≈ 6 nH` — lớn gấp 10 lần độ tự cảm bên trong bản thân tụ gốm 0402 (`0.5 nH`)! Tức là bạn đã vứt đi 90% hiệu quả của con tụ!' },
          { title: 'Tụ phẳng tự nhiên trên PCB đa lớp (`Inter-plane Capacitance`)', text: 'Hai mặt đồng `PWR` và `GND` diện tích `10cm × 10cm` cách nhau `0.1mm` qua nhựa FR4 (`ε_r ≈ 4.2`) tạo thành 1 tụ điện siêu phẳng không chân nối có dung lượng `C = ε_0·ε_r·A / d ≈ 3.7 nF` với độ tự cảm gần như bằng 0 — lọc cực đỉnh dải > 200 MHz!' }
        ],
        workedExample: 'Mạch MCU 3.3V có xung dòng chuyển mạch `ΔI = 0.4A`, cho phép gợn nguồn `±3%` (`ΔV = 0.1V`) → `Z_target = 0.1 / 0.4 = 0.25 Ω`. Ở `50 MHz`, 1 tụ có `L_loop = 2 nH` có `X_L = 2π×50MHz×2nH = 0.63 Ω` → cần tối thiểu **3 tụ song song** (`0.63 / 3 = 0.21 Ω < 0.25 Ω`)!',
        refs: ['Eric Bogatin — Signal and Power Integrity: Simplified (Ch. 12: Power Delivery Network)', 'Texas Instruments — Power Delivery Network Design (SLVA477B / SLVA689)']
      }
    },
    {
      phaseId: 'E3',
      lesson: {
        id: 'e3-l11',
        tag: 'PCB · 2-4-6-8 Lớp',
        title: 'Thiết kế PCB Đa lớp (2 · 4 · 6 · 8 Layer): Cấu trúc Stackup, Đối xứng Đồng & Phân bố Liên tầng',
        desc: 'Toàn tập kiến trúc xếp lớp từ 2 lớp đến 8 lớp chuẩn Rick Hartley & Eric Bogatin: khi nào chọn 2/4/6/8 lớp, phân bổ Signal/GND/PWR hợp lý, Return Via chuyển tầng và cân bằng đồng chống cong vênh.',
        formula: 'Mọi lớp Signal kề sát Plane (≤ 0.1–0.2mm) · Không 2 lớp Signal kề nhau · Đối xứng trên–dưới!',
        lab: 'Mở tab "🔌 Thiết kế Mạch PCB → 📚 Stackup 2 · 4 · 6 · 8 Lớp" đối chiếu mặt cắt SVG, cấu hình Stackup JLCPCB trong KiCad/Altium.'
      },
      deep: {
        mechanism: 'Chuyển từ mạch 2 lớp lên 4, 6, 8 lớp KHÔNG CHỈ để có thêm chỗ đi dây — mục đích cốt lõi là **kiểm soát Trường Điện Từ (Return Path), trở kháng đặc tính (`50Ω/90Ω/100Ω`), tản nhiệt và vượt chuẩn EMI/EMC**! Nguyên tắc tối thượng của chuyên gia **Rick Hartley**: (1) **MỌI lớp tín hiệu đều phải nằm sát ngay cạnh 1 mặt phẳng tham chiếu đặc (ưu tiên số 1 là GND)** với lớp Prepreg mỏng `0.1–0.2mm`; (2) **KHÔNG để 2 lớp tín hiệu kề nhau** (tránh Broadside Crosstalk), nếu bất đắc dĩ phải kề thì đi **vuông góc X–Y 90°**; (3) **Đối xứng cơ học hoàn toàn từ tâm bo ra 2 mặt ngoài** (độ dày đồng & điện môi nửa trên = nửa dưới) để bo không bị cong như bánh tráng khi qua lò Reflow 250°C; (4) Mỗi khi dây tín hiệu nhảy từ lớp này sang lớp khác (đổi mặt GND tham chiếu), **BẮT BUỘC cắm 1 Via nối GND (`Return Via`) ngay sát `< 1.5mm`** để khép kín vòng dòng quay về!',
        handCode: `/* Tóm tắt Stackup Vàng 2 · 4 · 6 · 8 Lớp (Chuẩn Rick Hartley / Eric Bogatin / JLCPCB):
 * [2 LỚP]  L1: Sig+PWR (95%) | L2: Solid GND (Hạn chế tối đa dây nhảy xuống L2!)
 * [4 LỚP-A Phổ thông] L1: Fast Sig | L2: Solid GND | L3: PWR | L4: Slow Sig
 * [4 LỚP-B Vua EMC]   L1: Sig+PWR  | L2: Solid GND | L3: Solid GND | L4: Sig+PWR
 * [6 LỚP-A Chuẩn vàng] L1: Sig | L2: GND | L3: Fast Sig (Stripline!) | L4: PWR | L5: GND | L6: Sig
 * [8 LỚP-A Vua DDR/SoM] L1: Sig | L2: GND | L3: Sig(H) | L4: GND | L5: PWR | L6: Sig(V) | L7: GND | L8: Sig
 * => Ở bản 8L-A: KHÔNG 2 lớp Signal nào kề nhau · MỌI lớp Signal đều sát GND · L4-L5 tạo tụ phẳng PDN!
 */`,
        pitfalls: [
          'Chọn Stackup 4 lớp sai kinh điển `Sig / Sig / PWR / GND` → L1 cách xa mặt GND tận 1.4mm gây phát xạ EMI mạnh gấp 10 lần và nhiễu xuyên âm khủng khiếp giữa L1–L2!',
          'Dùng Stackup 6 lớp sách cũ lỗi thời `Sig / GND / Sig / Sig / PWR / Sig` mà đi dây song song trên L3 và L4 → tín hiệu nhảy sang nhau qua Broadside Crosstalk!'
        ],
        vibeRule: 'Luôn chọn đúng mã Stackup chuẩn của nhà máy (ví dụ JLCPCB `JLC04161H-7628`, `JLC06161H-3313`, `JLC08161H-3313`) ngay từ lúc tạo Board Setup để tính chuẩn độ rộng dây 50Ω/90Ω/100Ω.'
      },
      page: {
        diagram: `  [4L - RICK HARTLEY EMC]    [6L - CHUẨN CÔNG NGHIỆP]     [8L - VUA DDR / LINUX SoM]
  L1: Sig + PWR (1oz)        L1: Sig / Fanout (1oz)       L1: Sig / BGA Fanout (1oz)
  ══ Prepreg mỏng 0.1-0.2mm  ══ Prepreg mỏng 0.1mm        ══ Prepreg mỏng 0.1mm
  L2: SOLID GND (0.5oz)      L2: SOLID GND (0.5oz)        L2: SOLID GND (0.5oz)
  ▓▓ Core dày ~1.1mm ▓▓      ▓▓ Core ▓▓                   ▓▓ Core ▓▓
  L3: SOLID GND (0.5oz)      L3: FAST SIG (Stripline!)    L3: FAST SIG (DDR - Horz)
  ══ Prepreg mỏng 0.1-0.2mm  ══ Prepreg ══                L4: SOLID GND (0.5oz)
  L4: Sig + PWR (1oz)        L4: PWR (ép sát L5!)         ══ Prepreg mỏng 0.1mm (Tụ PDN!)
                             ══ Prepreg mỏng 0.1mm        L5: PWR (3V3/1V8/1V2_DDR)
  ★ Cả 2 mặt đều bám GND!    L5: SOLID GND (0.5oz)        L6: FAST SIG (PCIe/Eth - Vert)
                             L6: Sig / Slow (1oz)         L7: SOLID GND (0.5oz)
                                                          L8: Sig / Slow (1oz)`,
        tableTitle: 'Bảng Quyết định Chọn Số Lớp PCB (2 vs 4 vs 6 vs 8 Lớp)',
        tableHeaders: ['Số lớp', 'Khi nào nên dùng', 'Stackup khuyến nghị nhất', 'Điểm cần lưu ý nhất'],
        tableRows: [
          ['2 Lớp', 'MCU < 20MHz, Relay, cảm biến, mạch học tập giá rẻ', '`L1: Sig+PWR` / `L2: Solid GND`', 'Dây 50Ω rộng ~2.9mm (quá to) → không hợp High-Speed/USB HS'],
          ['4 Lớp', 'STM32/ESP32/RF/USB/RS485/IoT sản phẩm thương mại', '`Sig+PWR / GND / GND / Sig+PWR` hoặc `Sig / GND / PWR / Sig`', 'Giá JLCPCB rất rẻ; nhảy L1↔L4 nhớ cắm Return Via GND sát cạnh!'],
          ['6 Lớp', 'MCU BGA, Ethernet RMII/RGMII, MIPI, nhiều nguồn, chuẩn CE/FCC', '`Sig / GND / Fast Sig / PWR / GND / Sig`', 'L3 đi Stripline kín chống EMI cực tốt; ép L4(PWR)–L5(GND) sát nhau'],
          ['8 Lớp', 'Embedded Linux SoM, DDR3/DDR4, FPGA, PCIe, BGA > 256 chân', '`Sig / GND / Sig(H) / GND / PWR / Sig(V) / GND / Sig`', '4 lớp Signal sạch độc lập + 3 mặt GND + 1 mặt PWR đối xứng tuyệt đối!']
        ],
        steps: [
          'Bước 1 — Vào tab **🔌 Thiết kế Mạch PCB → 📚 Stackup 2 · 4 · 6 · 8 Lớp** ngay trong app này để xem đầy đủ sơ đồ mặt cắt SVG chi tiết của từng cấu trúc.',
          'Bước 2 — Khai báo đúng bảng Stackup (độ dày đồng `1oz/0.5oz` & Prepreg `7628/2116/3313` của nhà máy) vào Layer Stack Manager trước khi đi dây.',
          'Bước 3 — Phân nhiệm rõ từng lớp (ví dụ L3 chỉ đi DDR/Clock, L6 đi PCIe/USB/Ethernet) và rải Return Via GND ở mọi điểm chuyển tầng tín hiệu nhanh!'
        ],
        labChecklist: [
          'Mở JLCPCB Impedance Calculator, so sánh bề rộng dây `50Ω` trên bo 2 lớp (`1.6mm` → ~2.9mm) vs bo 4 lớp `JLC04161H-3313` (`0.1mm` → chỉ ~0.16mm!).',
          'Thiết lập Stackup 6 lớp trong KiCad Board Setup / Altium Layer Stack Manager đảm bảo đối xứng hoàn toàn trên–dưới.'
        ],
        selfCheck: {
          q: 'Vì sao trong bo mạch 4 lớp chuẩn EMC của Rick Hartley (`Sig+PWR / GND / GND / Sig+PWR`), khi 1 đường dây tốc độ cao đi qua Via từ Lớp 1 xuống Lớp 4 ta BẮT BUỘC phải đặt thêm 1 lỗ Via nối GND ngay sát bên cạnh?',
          a: 'Vì trên L1 dòng quay về bám ngay trên mặt L2 (GND), còn khi sang L4 dòng quay về phải bám trên mặt L3 (GND). Không có lỗ Return Via nối L2–L3 sát bên cạnh, dòng cao tần phải đi vòng thật xa tìm lỗ nối GND khác → tạo vòng ăng-ten khổng lồ gây phản xạ và rớt chuẩn EMI!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Tại sao Độ dày Điện môi (Prepreg) quyết định Bề rộng dây `50Ω`?', text: 'Trở kháng Microstrip tỷ lệ với tỷ số `H / W` (chiều cao tới mặt GND chia bề rộng dây). Trên bo 2 lớp `H = 1.6mm`, để đạt `50Ω` dây phải rộng tới `~2.9mm` (không thể hàn vào chân IC 0.5mm!). Khi lên bo 4–6–8 lớp với Prepreg mỏng `H = 0.1mm`, dây `50Ω` chỉ rộng `~0.16–0.20mm` — khớp hoàn hảo với chân IC!' },
          { title: 'Hiện tượng Via Stub & Kỹ thuật Backdrilling trên bo 8 lớp', text: 'Khi tín hiệu tốc độ cao (`> 5 Gbps` như PCIe Gen3, USB 3.0) chạy từ L1 xuống L3 qua lỗ Via xuyên suốt (Through-Hole), phần ống đồng thừa từ L3 xuống L8 không nối gì cả (gọi là **Via Stub**). Đoạn đồng thừa này hoạt động như mạch cộng hưởng ¼ bước sóng hút sạch tín hiệu! Trên bo 8+ lớp tốc độ cao, nhà máy phải khoan ngược bỏ đoạn đồng thừa (**Backdrilling**) hoặc dùng Blind/Microvia.' }
        ],
        workedExample: 'Phân bổ 1 bo Linux SoM 8 lớp (`1.6mm`, `JLC08161H-3313`): `L1` (Linh kiện + Fanout BGA) · `L2` (Solid GND) · `L3` (DDR3 Data/Addr Stripline kẹp giữa L2 & L4!) · `L4` (Solid GND) · `L5` (Chia đảo PWR: 3.3V / 1.8V / 1.35V_DDR / VDD_CORE) · `L6` (Ethernet RGMII + USB + HDMI Diff Pair) · `L7` (Solid GND) · `L8` (Dây chậm + linh kiện phụ). Kết quả: 0 lớp Signal kề nhau, độ đối xứng 100%, đo EMC đạt chuẩn ngay vòng đầu!',
        refs: ['Rick Hartley — The Extreme Importance of PC Board Stack-up (AltiumLive Keynote)', 'JLCPCB — Multilayer PCB Stackup & Controlled Impedance Specifications (JLC04161H/06161H/08161H)', 'Sierra Circuits — High-Speed 4, 6, and 8-Layer Stackup Design Guide']
      }
    },

    // ==================== PHASE E4 (+3 BÀI RTOS & FIRMWARE SÂU) ====================
    {
      phaseId: 'E4',
      lesson: {
        id: 'e4-l7',
        tag: 'RTOS · Kernel',
        title: 'Bên trong Nhân FreeRTOS: Context Switch bằng `PendSV`, `SysTick`, `MSP` vs `PSP` & Cấu trúc TCB',
        desc: 'Mở hộp đen FreeRTOS trên ARM Cortex-M: cách hệ điều hành lưu/nạp ngữ cảnh từng Task bằng 2 con trỏ Stack riêng biệt và tại sao PendSV lại là trái tim của Scheduler.',
        formula: 'SysTick (1ms) → Set PENDSVSET → PendSV: Lưu R4-R11 vào PSP cũ → Đổi TCB → Nạp R4-R11 từ PSP mới',
        lab: 'Đọc trực tiếp mã nguồn `port.c` (`xPortPendSVHandler`) của FreeRTOS và theo dõi thanh ghi `PSP` đổi giá trị giữa 2 Task bằng Debugger.'
      },
      deep: {
        mechanism: 'ARM Cortex-M được thiết kế riêng cho RTOS với **2 con trỏ ngăn xếp độc lập**: **`MSP` (Main Stack Pointer)** dùng cho `main()` lúc khởi động và mọi hàm ngắt (Handler Mode), còn **`PSP` (Process Stack Pointer)** dùng riêng cho từng Task của RTOS! Mỗi Task có 1 khối quản lý **TCB (Task Control Block)** lưu đầu tiên chính là đỉnh Stack `pxTopOfStack` của nó. Khi đến nhịp chuyển tác vụ (`SysTick` 1ms hoặc `vTaskDelay`), nhân RTOS không chuyển ngữ cảnh ngay trong SysTick (sợ cản trở các ngắt khác) mà chỉ bật cờ kích hoạt ngắt **`PendSV` (có ưu tiên THẤP NHẤT = 15)**. Khi tất cả ngắt phần cứng đã xong, `PendSV` mới chạy: (1) Phần cứng đã tự cất 8 thanh ghi `R0–R3, R12, LR, PC, xPSR` lên `PSP` của Task cũ; (2) Mã Assembly `PendSV` chỉ cần cất nốt 8 thanh ghi `R4–R11` lên `PSP` cũ và lưu `PSP` vào TCB cũ; (3) Gọi `vTaskSwitchContext()` chọn Task mới ưu tiên cao nhất; (4) Lấy `PSP` từ TCB mới, nạp lại `R4–R11`, thoát bằng `BX 0xFFFFFFFD` → phần cứng tự bung 8 thanh ghi còn lại và Task mới chạy tiếp như chưa từng bị ngắt!',
        handCode: `/* Trích yếu cơ chế Context Switch lõi ARM Cortex-M3/M4 (từ FreeRTOS port.c):
 * 1. Đọc PSP hiện tại của Task A:           mrs  r0, psp
 * 2. Cất thanh ghi R4..R11 vào Stack A:     stmdb r0!, {r4-r11}
 * 3. Lưu đỉnh Stack mới vào TCB của Task A: str  r0, [r2]
 * 4. Chọn Task B có ưu tiên cao nhất:       bl   vTaskSwitchContext
 * 5. Lấy đỉnh Stack từ TCB của Task B:      ldr  r0, [r1]
 * 6. Bung thanh ghi R4..R11 của Task B:     ldmia r0!, {r4-r11}
 * 7. Cập nhật thanh ghi PSP = Stack B:      msr  psp, r0
 * 8. Thoát ngắt bằng EXC_RETURN=0xFFFFFFFD: bx   lr  -> Phần cứng tự bung R0-R3,PC,xPSR của Task B!
 */`,
        pitfalls: [
          'Nhầm đơn vị tham số `usStackDepth` trong `xTaskCreate()`: trên ARM 32-bit, truyền `256` nghĩa là **256 Words = 1024 Bytes** (KHÔNG phải 256 bytes)!',
          'Bật FPU trên Cortex-M4F mà quên bật Lazy Stacking hoặc cấp Stack quá nhỏ → mỗi Task dùng `float` tốn thêm **136 byte** lưu thanh ghi `S0–S31` khi Context Switch!'
        ],
        vibeRule: 'Luôn bật `#define configCHECK_FOR_STACK_OVERFLOW 2` và định kỳ gọi `uxTaskGetStackHighWaterMark(NULL)` để kiểm soát độ an toàn Stack của từng Task.'
      },
      page: {
        diagram: `  [TASK A ĐANG CHẠY (PSP_A)]           [NGẮT PendSV (MSP)]            [TASK B CHẠY TIẾP (PSP_B)]
   Stack A: [R0..xPSR] (HW cất)  ──►   Cất R4-R11 vào Stack A    ──►   Bung R4-R11 từ Stack B
            [R4..R11 ] (SW cất)        pxCurrentTCB = TCB_B            HW tự bung [R0..xPSR] của B
   TCB_A.pxTopOfStack = PSP_A          Cập nhật PSP = PSP_B            CPU chạy đúng lệnh tiếp của B!`,
        tableTitle: 'So sánh 3 Ngắt Cốt lõi của Hệ điều hành RTOS trên ARM Cortex-M',
        tableHeaders: ['Ngắt hệ thống', 'Priority chuẩn', 'Vai trò trong FreeRTOS'],
        tableRows: [
          ['`SVC` (Supervisor Call)', 'Mặc định', 'Chỉ chạy ĐÚNG 1 LẦN lúc `vTaskStartScheduler()` để khởi chạy Task đầu tiên'],
          ['`SysTick` (System Tick)', 'Thấp nhất (15)', 'Nhịp tim định kỳ (thường 1ms = 1000Hz) đếm `vTaskDelay` & gọi cờ `PendSV`'],
          ['`PendSV` (Pendable SV)', 'Thấp nhất (15)', 'Thực hiện Context Switch sau khi MỌI ngắt phần cứng quan trọng đã xử lý xong']
        ],
        steps: [
          'Bước 1 — Mở file `FreeRTOS/portable/GCC/ARM_CM4F/port.c` đọc trực tiếp 30 dòng hàm `xPortPendSVHandler` để thấy RTOS không hề huyền bí!',
          'Bước 2 — Kiểm tra `uxTaskGetStackHighWaterMark()` cho toàn bộ Task sau khi chạy tải tối đa; giữ dự phòng ít nhất 25–30%.',
          'Bước 3 — Dùng **Task Notification (`xTaskNotifyGiveFromISR`)** thay cho Binary Semaphore khi chỉ giao tiếp 1-1: nhanh hơn 45% và tốn 0 byte RAM thêm!'
        ],
        labChecklist: [
          'Tạo 2 Task trong FreeRTOS, đặt Breakpoint trong mỗi Task và so sánh giá trị thanh ghi `PSP` vs `MSP` trong cửa sổ Debugger.',
          'Gọi `uxTaskGetStackHighWaterMark()` in ra số Word trống còn lại của từng Task lên UART.'
        ],
        selfCheck: {
          q: 'Tại sao FreeRTOS lại không thực hiện đổi ngữ cảnh (Context Switch) ngay bên trong ngắt `SysTick` mà phải dùng thêm ngắt `PendSV` ở mức ưu tiên thấp nhất?',
          a: 'Bởi vì nếu `SysTick` cắt ngang một ngắt phần cứng khác (hoặc bị ngắt khác lồng nhau), chuyển sang Task ngay trong `SysTick` sẽ làm kẹt ngắt phần cứng kia (UsageFault hoặc treo hệ thống). `PendSV` đặt mức ưu tiên thấp nhất nên đảm bảo chỉ chạy khi toàn bộ các ISR phần cứng đã thoát sạch sẽ!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Cơ chế Priority Inheritance giải quyết Priority Inversion', text: 'Khi Task Thấp (L) đang giữ Mutex mà Task Cao (H) cần, còn Task Trung (M) chiếm CPU chạy mãi làm L không trả Mutex được (**Priority Inversion** — từng khiến tàu tự hành Mars Pathfinder liên tục reset trên Sao Hỏa năm 1997!). **Mutex** của FreeRTOS tự động nâng tạm độ ưu tiên của L lên bằng H (Priority Inheritance) để L chạy xong và trả khóa ngay!' },
          { title: 'FreeRTOS Tickless Idle cho Thiết bị chạy Pin', text: 'Ở chế độ bình thường, `SysTick` đánh thức CPU mỗi 1ms (1000 lần/giây) gây tốn pin. Bật `configUSE_TICKLESS_IDLE` giúp FreeRTOS tự tính khoảng ngủ tới Task kế tiếp (ví dụ 5 giây), tắt `SysTick`, đưa MCU vào Stop Mode rồi dùng LPTIM/RTC đánh thức đúng lúc và bù lại biến đếm Tick!' }
        ],
        workedExample: 'Với 4 Task trên STM32F4, 2 Task dùng `float` + `printf`: cấp `512 Words` (2KB) cho Task gọi `printf`, `128–256 Words` (512B–1KB) cho Task đọc cảm biến nhẹ; tổng Heap `configTOTAL_HEAP_SIZE = 12288` (12KB) bằng `heap_4.c`.',
        refs: ['Richard Barry — Mastering the FreeRTOS Real Time Kernel (Official Free Book)', 'ARM Application Note AN298 — Cortex-M OS Support (MSP/PSP/PendSV)']
      }
    },
    {
      phaseId: 'E4',
      lesson: {
        id: 'e4-l8',
        tag: 'Đồng thời · Atomic',
        title: 'Lập trình Đồng thời An toàn: `LDREX/STREX`, `BASEPRI`, Memory Barriers (`DMB/DSB/ISB`) & Lock-Free Ring Buffer',
        desc: 'Hiểu sâu tại sao một dòng C đơn giản `g_cnt++` vẫn tạo ra Race Condition chết người, cách bảo vệ dữ liệu chuẩn xác không làm trễ ngắt khẩn cấp và viết Ring Buffer SPSC không cần tắt ngắt.',
        formula: 'Read-Modify-Write = LDR + ADD + STR (3 lệnh → bị ngắt cắt giữa!) | DMB / DSB / ISB',
        lab: 'Viết Ring Buffer Single-Producer Single-Consumer (SPSC) lock-free dùng Memory Barrier cho UART ISR → Main Task.'
      },
      deep: {
        mechanism: 'Trong C, 1 dòng `g_cnt++` biên dịch thành **3 lệnh máy rời rạc**: `LDR` (đọc từ RAM vào thanh ghi) → `ADD` (cộng 1) → `STR` (ghi ngược xuống RAM). Nếu ngắt ISR bắn ra đúng giữa lệnh `LDR` và `STR` rồi cũng cộng `g_cnt++`, lệnh `STR` của vòng lặp chính sẽ ghi đè làm **MẤT hoàn toàn lần đếm của ngắt** (Race Condition)! Để khóa đoạn găng (Critical Section), kỹ sư mới hay dùng `__disable_irq()` (tắt toàn bộ ngắt bằng `PRIMASK` → làm trễ cả ngắt động cơ khẩn cấp!). Kỹ sư giỏi dùng thanh ghi **`BASEPRI`** (chỉ chặn ngắt có ưu tiên thấp hơn ngưỡng, giữ nguyên ngắt khẩn cấp!) hoặc lệnh phần cứng nguyên tử **`LDREX/STREX`**. Đặc biệt, với **Ring Buffer 1 người ghi (ISR) – 1 người đọc (Main)** có kích thước lũy thừa của 2, chỉ cần tách riêng con trỏ `head` (chỉ ISR ghi) và `tail` (chỉ Main ghi) kèm hàng rào bộ nhớ `__DMB()` là **chạy 100% an toàn KHÔNG CẦN TẮT NGẮT**!',
        handCode: `/* SPSC Lock-Free Ring Buffer chuẩn công nghiệp (Kích thước PHẢI là lũy thừa của 2: 64, 128, 256...) */
#include <stdint.h>
#include <stdbool.h>

#define RB_SIZE 128U
#define RB_MASK (RB_SIZE - 1U)

typedef struct {
    uint8_t buf[RB_SIZE];
    volatile uint32_t head; /* CHỈ Producer (ISR) được ghi! */
    volatile uint32_t tail; /* CHỈ Consumer (Main/Task) được ghi! */
} spsc_rb_t;

bool rb_push_isr(spsc_rb_t *rb, uint8_t byte) {
    uint32_t h = rb->head;
    if ((uint32_t)(h - rb->tail) >= RB_SIZE) return false; /* Đầy đệm */
    rb->buf[h & RB_MASK] = byte;
    __asm volatile("" ::: "memory"); /* Compiler barrier (trên Cortex-M7 dùng __DMB()) */
    rb->head = h + 1U;               /* Cập nhật head SAU khi đã ghi xong byte! */
    return true;
}

bool rb_pop(spsc_rb_t *rb, uint8_t *out) {
    uint32_t t = rb->tail;
    if (rb->head == t) return false; /* Rỗng */
    *out = rb->buf[t & RB_MASK];
    __asm volatile("" ::: "memory");
    rb->tail = t + 1U;
    return true;
}`,
        pitfalls: [
          'Cập nhật `rb->head = h + 1` TRƯỚC khi ghi `rb->buf[...] = byte` (hoặc để Compiler tự đảo thứ tự do thiếu Memory Barrier) → Consumer đọc phải byte rác chưa kịp ghi!',
          'Dùng `__disable_irq()` bao trùm cả đoạn code dài có vòng `for` hoặc `printf` → làm rớt byte UART và trượt nhịp PWM động cơ!'
        ],
        vibeRule: 'Luôn kiểm tra ai sở hữu quyền ghi từng biến chia sẻ: nếu chỉ 1 bên ghi `head` và 1 bên ghi `tail` → dùng SPSC Lock-Free; nếu nhiều Task cùng ghi → dùng Mutex/Queue hoặc `taskENTER_CRITICAL()`.'
      },
      page: {
        diagram: `  [TẠI SAO g_cnt++ BỊ MẤT DỮ LIỆU?]              [3 HÀNG RÀO BỘ NHỚ ARM CORTEX-M]
  Main: LDR r0, [g_cnt]  (r0 = 10)               • __DMB() (Data Memory Barrier):
        ◄── NGẮT ISR XẢY RA TẠI ĐÂY!                 Đảm bảo mọi lệnh đọc/ghi bộ nhớ TRƯỚC hoàn tất
  ISR:  g_cnt = 10 + 1 = 11                          trước khi lệnh đọc/ghi SAU bắt đầu!
  Main: ADD r0, #1       (r0 = 11!)              • __DSB() (Data Sync Barrier):
        STR r0, [g_cnt]  (Ghi đè 11 → MẤT 1!)        Chờ mọi lệnh ghi hoàn tất thật sự ra bus (dùng sau đổi VTOR/xóa cờ IRQ).
                                                 • __ISB() (Instruction Sync Barrier):
                                                     Xả sạch đường ống lệnh CPU (dùng sau đổi MPU/Control register).`,
        tableTitle: 'So sánh 4 Cơ chế Bảo vệ Dữ liệu Chia sẻ trên ARM Cortex-M',
        tableHeaders: ['Cơ chế', 'Tác động độ trễ ngắt', 'Hỗ trợ Cortex-M0?', 'Khi nào nên dùng'],
        tableRows: [
          ['`PRIMASK` (`__disable_irq`)', 'Chặn TẤT CẢ ngắt (trừ NMI/HardFault)', 'Có', 'Chỉ dùng cho đoạn siêu ngắn 3–5 lệnh không có ngắt khẩn cấp'],
          ['`BASEPRI` (`taskENTER_CRITICAL`)', 'Chỉ chặn ngắt priority ≥ ngưỡng', 'Không (chỉ M3/M4/M7/M33)', 'Chuẩn của FreeRTOS: giữ ngắt Motor/Safety chạy không bị trễ!'],
          ['`LDREX / STREX` (C11 `<stdatomic.h>`)', '0 chu kỳ chặn ngắt (Lock-free)', 'Không (chỉ M3/M4/M7/M33)', 'Tăng/giảm biến đếm, cờ trạng thái nguyên tử hiệu năng cao'],
          ['SPSC Lock-Free Ring Buffer', '0 chu kỳ chặn ngắt', 'Có (cả M0!)', 'Truyền luồng byte từ UART/SPI/ADC ISR sang Main Loop/Task']
        ],
        steps: [
          'Bước 1 — Dùng chỉ số đơn điệu (`uint32_t head, tail`) kết hợp `head & (SIZE - 1)` để dùng trọn 100% ô nhớ mảng thay vì lãng phí 1 ô.',
          'Bước 2 — Luôn đặt `__DSB(); __ISB();` ngay sau khi thay đổi `SCB->VTOR`, bật MPU hoặc đổi cấu hình `CONTROL` (chuyển MSP/PSP).',
          'Bước 3 — Giữ mọi Critical Section dưới vài micro-giây và tuyệt đối không gọi hàm có `delay` bên trong Critical Section.'
        ],
        labChecklist: [
          'Chạy test GCC trên PC với `pthread` tạo 1 luồng Producer đẩy 1.000.000 byte và 1 luồng Consumer đọc kiểm chứng 0 sai lệch bằng `spsc_rb_t`.',
          'Kiểm tra mã Assembly (`arm-none-eabi-objdump -d`) của `atomic_fetch_add` trên Cortex-M4 để tận mắt thấy cặp lệnh `ldrex` / `strex`!'
        ],
        selfCheck: {
          q: 'Vì sao trong hàm `rb_push_isr()`, kích thước `RB_SIZE` bắt buộc phải là lũy thừa của 2 (64, 128, 256...) khi ta dùng `head` và `tail` tăng tự do kiểu `uint32_t`?',
          a: 'Bởi vì `2^32` chia hết cho mọi lũy thừa của 2 (`RB_SIZE`)! Khi `head` tràn từ `0xFFFFFFFF` về `0`, phép chia lấy dư `head & (RB_SIZE - 1)` vẫn liên tục khít khìn khịt không hề bị nhảy cóc chỉ số mảng!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Khác biệt giữa `volatile` và `atomic`', text: '`volatile` CHỈ cấm trình biên dịch tối ưu/cache biến vào thanh ghi CPU — nó **KHÔNG hề đảm bảo tính nguyên tử**! Biến `volatile uint32_t x; x++;` vẫn bị hỏng do Race Condition nếu bị ngắt cắt giữa chừng. Muốn an toàn cả hai, phải dùng Atomic / Critical Section / Lock-Free SPSC.' },
          { title: 'Cơ chế Exclusive Monitor của `LDREX/STREX`', text: '`LDREX` đọc dữ liệu và bật cờ giám sát phần cứng (Local Monitor). Nếu có ngắt chen ngang trước khi thực hiện `STREX`, cờ giám sát bị xóa → `STREX` trả về thất bại và vòng lặp tự thử lại cho tới khi thành công mà không cần tắt ngắt!' }
        ],
        workedExample: 'Với `RB_SIZE = 256`, `head = 0xFFFFFFFF`, `tail = 0xFFFFFFFC`: số byte đang chờ = `(uint32_t)(head - tail) = 3`. Đẩy thêm 1 byte: ghi vào `buf[255]`, `head` thành `0x00000000`, số byte chờ = `(uint32_t)(0 - 0xFFFFFFFC) = 4` — toán học hoàn hảo không 1 vết gợn!',
        refs: ['ARM Application Note AN321 — ARM Cortex-M Programming Guide to Memory Barrier Instructions', 'C11 Standard `<stdatomic.h>` & ARMv7-M Architecture Reference Manual']
      }
    },
    {
      phaseId: 'E4',
      lesson: {
        id: 'e4-l9',
        tag: 'Điều khiển · PID',
        title: 'Thuật toán Điều khiển PID Rời rạc Thực chiến: Anti-Windup, Lọc Khâu D & Chống Sốc (Derivative Kick)',
        desc: 'Biến lý thuyết PID trên giấy thành hàm C chạy mượt trên động cơ, lò nhiệt, nguồn số: xử lý 3 lỗi thực tế khiến mạch tự chế cứ rung lắc vọt lố mãi không dừng.',
        formula: 'u[k] = Kp·e[k] + I[k] + Kd·(y[k-1]−y[k])/Ts (Derivative-on-Measurement + Clamping Anti-Windup)',
        lab: 'Viết module `pid.c` chuẩn công nghiệp có Anti-Windup + lọc thông thấp khâu D và mô phỏng điều khiển nhiệt độ/tốc độ động cơ trên PC.'
      },
      deep: {
        mechanism: 'Công thức PID trong sách giáo khoa (`P + I + D` tính trực tiếp trên sai số `e = setpoint - measurement`) chạy trên phần cứng thật thường bị 3 căn bệnh kinh điển: (1) **Integral Windup**: khi động cơ bị kẹt hoặc lò nhiệt đang nguội, đầu ra đã kịch trần 100% PWM nhưng khâu tích phân `I` vẫn cộng dồn lên hàng triệu → lúc gần tới đích, `I` xả không kịp gây vọt lố cực lớn! Khắc phục bằng **Clamping / Back-Calculation Anti-Windup** (ngừng tích phân khi ngõ ra đã bão hòa); (2) **Derivative Kick**: khi người dùng đột ngột đổi `Setpoint` từ 30°C lên 80°C, đạo hàm `de/dt` nhảy vọt lên vô cực làm giật tung động cơ → khắc phục bằng **Derivative-on-Measurement** (lấy đạo hàm của giá trị đo `-dy/dt` thay vì `de/dt`!); (3) **Nhiễu ADC khuếch đại qua khâu D**: thêm **bộ lọc thông thấp bậc 1** vào ngay khâu D!',
        handCode: `/* Bộ điều khiển PID Rời rạc chuẩn công nghiệp (Anti-Windup + Derivative-on-Measurement) */
typedef struct {
    float kp, ki, kd;
    float ts;             /* Chu kỳ lấy mẫu cố định (giây), vd 0.01f = 10ms */
    float out_min, out_max;
    float tau_d;          /* Hằng số lọc thông thấp khâu D (vd: 5 * ts) */
    float integ;
    float prev_meas;
    float d_filt;
} pid_t;

float pid_update(pid_t *p, float setpoint, float meas) {
    float err = setpoint - meas;
    float P = p->kp * err;

    /* Khâu D tính trên giá trị đo (-dy/dt) + lọc thông thấp -> 0% Derivative Kick! */
    float d_raw = -p->kd * (meas - p->prev_meas) / p->ts;
    float alpha = p->ts / (p->tau_d + p->ts);
    p->d_filt += alpha * (d_raw - p->d_filt);
    p->prev_meas = meas;

    /* Tích phân có Anti-Windup (chỉ cộng thêm khi chưa bão hòa cùng chiều!) */
    float pre_out = P + p->integ + p->d_filt;
    bool sat_hi = (pre_out >= p->out_max) && (err > 0.0f);
    bool sat_lo = (pre_out <= p->out_min) && (err < 0.0f);
    if (!sat_hi && !sat_lo) {
        p->integ += p->ki * err * p->ts;
        if (p->integ > p->out_max) p->integ = p->out_max;
        if (p->integ < p->out_min) p->integ = p->out_min;
    }

    float out = P + p->integ + p->d_filt;
    if (out > p->out_max) out = p->out_max;
    if (out < p->out_min) out = p->out_min;
    return out;
}`,
        pitfalls: [
          'Gọi `pid_update()` bên trong `while(1)` không có chu kỳ lấy mẫu `Ts` cố định (Timer 10ms) → lúc chạy nhanh lúc chạy chậm làm thay đổi ngẫu nhiên hệ số `Ki` và `Kd`!',
          'Dùng khâu D quá lớn trên tín hiệu ADC đang nhiễu chưa lọc → đầu ra PWM rung giật liên hồi làm nóng MOSFET.'
        ],
        vibeRule: 'Luôn chạy vòng PID theo nhịp **Timer phần cứng cố định (`Ts`)** và áp dụng thứ tự tinh chỉnh thủ công: đặt `Ki=Kd=0`, tăng `Kp` tới khi đáp ứng nhanh → thêm `Ki` triệt sai số tĩnh → thêm `Kd` nhỏ để dập vọt lố!'
      },
      page: {
        diagram: `                          ┌──► [ P = Kp · e ] ────────────────────────┐
  Setpoint (+) ──►( Σ )──►├──► [ I += Ki·e·Ts (Có Anti-Windup!) ] ────┼──►( Σ )──► Clamp ──► PWM
                    ▲(−)                                              │
  Cảm biến (y) ─────┴─────► [ D = −Kd·dy/dt + Bộ lọc RC số ] ─────────┘
                            (Tính trên y → Đổi Setpoint êm ru, không giật!)`,
        tableTitle: 'Tác dụng & Cách Tinh chỉnh 3 Hệ số Kp, Ki, Kd Thực tế',
        tableHeaders: ['Hệ số', 'Vai trò vật lý', 'Nếu tăng quá lớn sẽ bị gì?', 'Mẹo chỉnh nhanh'],
        tableRows: [
          ['`Kp` (Tỷ lệ)', 'Phản ứng tức thời theo độ lớn sai số hiện tại', 'Hệ thống dao động vọt lố mạnh không ổn định', 'Chỉnh ĐẦU TIÊN tới khi bám gần đích và hơi dao động nhẹ'],
          ['`Ki` (Tích phân)', 'Xóa sạch sai số tĩnh (Steady-State Error) về 0', 'Chậm ổn định, vọt lố nặng nếu thiếu Anti-Windup', 'Chỉnh THỨ HAI, tăng từ từ cho tới khi hết lệch đích'],
          ['`Kd` (Đạo hàm)', 'Hãm phanh sớm dựa trên tốc độ tiến gần đích', 'Khuếch đại nhiễu cảm biến làm rung giật đầu ra', 'Chỉnh CUỐI CÙNG (nhiều hệ nhiệt/động cơ nhỏ chỉ cần PI!)']
        ],
        steps: [
          'Bước 1 — Khóa chu kỳ lấy mẫu `Ts` bằng Timer (nhanh hơn hằng số thời gian hệ thống ~10–20 lần: nhiệt độ `Ts=100–500ms`, động cơ DC `Ts=1–5ms`, dòng điện FOC `Ts=50µs`).',
          'Bước 2 — Luôn gắn Anti-Windup và đặt giới hạn đầu ra `out_min..out_max` khớp dải PWM thật.',
          'Bước 3 — Bắn log `Setpoint, Measurement, Output` qua UART/RTT vẽ đồ thị real-time (SerialPlot / Teleplot) để nhìn đường đáp ứng trực quan!'
        ],
        labChecklist: [
          'Chạy mô phỏng hàm `pid_update()` trên PC với hệ bậc 1 (lò nhiệt), so sánh đường đáp ứng khi CÓ vs KHÔNG CÓ Anti-Windup.',
          'Thử thay đổi đột ngột Setpoint ở giây thứ 5 để thấy Derivative-on-Measurement loại bỏ hoàn toàn xung giật.'
        ],
        selfCheck: {
          q: 'Vì sao khi điều khiển nhiệt độ lò hàn (đầu ra 0–100% công suất), nếu bỏ qua Anti-Windup thì nhiệt độ gần như chắc chắn bị vọt lố rất cao lúc mới bật máy?',
          a: 'Vì lúc mới bật máy từ 25°C lên 350°C, sai số rất lớn kéo dài hàng chục giây trong khi thanh gia nhiệt đã chạy tối đa 100%. Nếu không khóa Anti-Windup, biến tích phân `integ` cộng dồn lên giá trị khổng lồ — tới khi chạm 350°C, `integ` vẫn dương cực mạnh nên lò tiếp tục đốt nóng vọt lên 400°C!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Cân bằng giữa Băng thông Lọc D và Độ trễ Pha', text: 'Hằng số lọc `tau_d` của khâu D thường chọn khoảng `0.05` đến `0.2` lần hằng số đạo hàm `Kd/Kp` (hoặc `5–10 × Ts`). Lọc quá mạnh làm mất tác dụng hãm phanh của khâu D; không lọc thì nhiễu 1–2 LSB của ADC làm rung toàn bộ cầu H.' },
          { title: 'Bumpless Transfer (Chuyển chế độ Tay ↔ Tự động êm ái)', text: 'Khi chuyển từ chế độ Manual sang Auto PID, gán `p->integ = current_manual_out` và `p->prev_meas = current_meas` ngay lúc bật để ngõ ra không bị giật cục ở chu kỳ đầu tiên!' }
        ],
        workedExample: 'Điều khiển tốc độ động cơ DC 12V bằng Encoder ở `Ts = 0.01s` (100Hz): đặt `Kp=1.2`, `Ki=8.0`, `Kd=0.02`, `tau_d=0.05s`, `out=[0, 100]` (% PWM).',
        refs: ['Karl J. Åström & Richard M. Murray — Feedback Systems: An Introduction for Scientists and Engineers', 'Brett Beauregard — Improving the Beginner\'s PID (Industry Reference)']
      }
    },

    // ==================== PHASE E5 (+2 BÀI AN TOÀN & PIN) ====================
    {
      phaseId: 'E5',
      lesson: {
        id: 'e5-l6',
        tag: 'An toàn · Độ bền',
        title: 'An toàn Hệ thống Thực tế: Brown-Out Reset (BOR), IWDG vs WWDG, Safe State & Bảo vệ Flash',
        desc: 'Làm thế nào để sản phẩm nhúng chạy bền bỉ 5–10 năm không bao giờ bị hỏng Flash, treo chết hay kích nhầm tải nguy hiểm khi mất điện chập chờn.',
        formula: 'IWDG (Chạy LSI riêng, chống treo cứng) + WWDG (Chống chạy sai nhịp) + BOR Level 3 (2.7V)',
        lab: 'Cấu hình thanh ghi Option Bytes bật BOR Level 3, đọc thanh ghi nguyên nhân Reset (`RCC->CSR`) và triển khai luồng quản lý Watchdog đa Task.'
      },
      deep: {
        mechanism: 'Trong thực tế, điện lưới hay pin không bao giờ tắt cái rụp từ 3.3V xuống 0V mà tụt từ từ qua vùng `2.5V → 1.8V`. Ở vùng áp lơ lửng đó, lõi CPU vẫn chạy chập chờn sai lệnh và có thể **ghi bậy làm hỏng toàn bộ dữ liệu cấu hình trên Flash**! Bật **Brown-Out Reset (BOR)** ở mức `2.7V` (Option Bytes) ép phần cứng kéo Reset giữ chặt chip ngay khi áp tụt dưới 2.7V. Song song đó, **IWDG (Independent Watchdog)** chạy bằng mạch dao động nội `LSI` độc lập (kể cả thạch anh ngoài hỏng nó vẫn chạy!) giúp tự khởi động lại chip nếu firmware treo vòng lặp vô hạn; còn **WWDG (Window Watchdog)** đòi hỏi bạn phải "cho chó ăn" ĐÚNG trong khung cửa sổ thời gian (không được quá sớm, không được quá muộn) để phát hiện cả lỗi code chạy lặp loạn bất thường!',
        handCode: `/* Đọc nguyên nhân Reset ngay đầu main() để ghi hộp đen (Black-Box Diagnostic) */
void log_reset_cause(void) {
    uint32_t csr = RCC->CSR;
    if (csr & RCC_CSR_IWDGRSTF) { /* Bị Reset do Independent Watchdog -> Firmware đã treo! */ }
    if (csr & RCC_CSR_WWDGRSTF) { /* Bị Reset do Window Watchdog */ }
    if (csr & RCC_CSR_BORRSTF)  { /* Bị Reset do sụt áp nguồn (Brown-Out) */ }
    if (csr & RCC_CSR_SFTRSTF)  { /* Reset chủ động bằng phần mềm (OTA / Fault) */ }
    /* BẮT BUỘC xóa cờ sau khi đọc, nếu không lần sau vẫn thấy cờ cũ! */
    RCC->CSR |= RCC_CSR_RMVF;
}`,
        pitfalls: [
          'Cho Watchdog ăn (`HAL_IWDG_Refresh()`) ngay bên trong ngắt `SysTick` 1ms! Đây là lỗi kinh điển cực kỳ tai hại: vòng lặp chính `main()` đã treo cứng chết ngắc nhưng ngắt `SysTick` vẫn chạy nên Watchdog KHÔNG BAO GIỜ cứu được máy!',
          'Không cấu hình trạng thái an toàn phần cứng (Pull-down 10kΩ ở Gate MOSFET điều khiển van/động cơ/lò đốt) → trong vài mili-giây MCU đang Reset, tải công suất tự đóng gây hỏa hoạn!'
        ],
        vibeRule: 'Trong hệ thống đa Task FreeRTOS, dùng một **Watchdog Supervisor Task**: chỉ gọi `IWDG_Refresh()` khi TẤT CẢ các Task quan trọng đều đã báo danh (set bit trong Event Group) trong chu kỳ vừa qua!'
      },
      page: {
        diagram: `  [QUẢN LÝ WATCHDOG CHUẨN ĐA TASK]                [BẢO VỆ SỤT ÁP BOR]
  Task Sensor  ──(bit 0)──┐                       VDD ▲
  Task Comms   ──(bit 1)──┼──► Event Group (All?) 3.3V│ ─────────\\
  Task Control ──(bit 2)──┘         │             2.7V├───────────●───► BOR kéo RESET ngay!
                                    ▼ (Đủ cả 3!)      │            \\    (Không cho CPU chạy bậy!)
                            [IWDG_Refresh()]      0.0V└─────────────┴──────► t`,
        tableTitle: 'So sánh Bộ Giám sát An toàn Phần cứng (IWDG · WWDG · BOR · PVD)',
        tableHeaders: ['Cơ chế', 'Nguồn xung / Hoạt động', 'Bảo vệ chống lỗi gì?'],
        tableRows: [
          ['`BOR` (Option Bytes)', 'Mạch so sánh áp phần cứng luôn bật', 'Giữ cứng Reset khi `VDD < 2.7V` → chống hỏng Flash lúc sập nguồn'],
          ['`PVD` (Voltage Detector)', 'Ngắt cảnh báo sớm (vd ở `2.9V`)', 'Kịp lưu nhanh 64 byte trạng thái khẩn cấp xuống Flash/FRAM trước khi tụ hóa hết điện!'],
          ['`IWDG` (Independent)', 'Xung nội `LSI ~32kHz` độc lập', 'Cứu hệ thống khi treo vòng lặp vô hạn, deadlock, hoặc chết thạch anh ngoài'],
          ['`WWDG` (Window)', 'Xung `APB1` (PCLK1) chính xác cao', 'Phát hiện cả lỗi treo lẫn lỗi chạy sớm/vòng lặp sai nhịp (chuẩn an toàn IEC 60730)']
        ],
        steps: [
          'Bước 1 — Bật `BOR Level 3` (~2.7V cho hệ 3.3V) trực tiếp trong Option Bytes khi nạp sản xuất.',
          'Bước 2 — Đọc & lưu cờ `RCC->CSR` lúc khởi động để biết ngoài hiện trường thiết bị có đang bị sụt nguồn hay Watchdog reset âm thầm không.',
          'Bước 3 — Trong chế độ Debug, bật bit `DBGMCU->APB1FZ |= DBGMCU_APB1_FZ_DBG_IWDG_STOP` để Watchdog tự tạm dừng khi bạn dừng ở Breakpoint!'
        ],
        labChecklist: [
          'Cố tình tạo vòng lặp `while(1){}` khi bấm nút nhấn để kiểm chứng IWDG tự cứu reset mạch sau đúng 2 giây và in ra cờ `IWDGRSTF`.',
          'Kiểm tra trạng thái mọi chân điều khiển tải công suất trên PCB khi giữ tay vào nút RESET.'
        ],
        selfCheck: {
          q: 'Tại sao tuyệt đối KHÔNG ĐƯỢC gọi lệnh nạp lại Watchdog (`IWDG_Refresh`) bên trong ngắt `SysTick`?',
          a: 'Vì mục đích của Watchdog là phát hiện chương trình chính hoặc các Task đang bị treo/deadlock. Ngắt `SysTick` vẫn tiếp tục chạy ngay cả khi `main()` hay các Task đã chết đứng, khiến Watchdog bị đánh lừa và mất hoàn toàn tác dụng cứu hộ!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Kỹ thuật Lưu khẩn cấp bằng `PVD` + Tụ Hold-up', text: 'Bằng cách đặt tụ hóa `470µF` sau Diode ngăn ngược và bật ngắt `PVD` ở ngưỡng `2.9V`, khi rút nguồn đột ngột, tụ giữ điện áp từ `2.9V` xuống `2.7V` (ngưỡng BOR) thêm ~`15–30ms` — đủ thời gian cho MCU tắt tải nặng và ghi an toàn dữ liệu đếm sản phẩm vào EEPROM/FRAM!' },
          { title: 'Chống Ghi Nhầm Flash khi chạy (Write Protection)', text: 'Luôn khóa thanh ghi `FLASH->CR.LOCK = 1` ngay sau khi ghi xong và chỉ mở khóa (`KEY1 = 0x45670123`, `KEY2 = 0xCDEF89AB`) đúng tại hàm cập nhật cài đặt đã qua bước kiểm tra CRC.' }
        ],
        workedExample: 'Tính thời gian giữ điện của tụ `470µF` cấp cho MCU ăn `10mA` tụt từ `3.0V` xuống `2.7V`: `Δt = C · ΔV / I = 470µF × 0.3V / 10mA = 14.1 ms` — thừa đủ ghi 1 trang FRAM/EEPROM!',
        refs: ['ST AN4435 — Guidelines for Obtaining UL/CSA/IEC 60730 Class B Certification on STM32', 'STM32 Reference Manual — Power Control (PWR) & Watchdog Chapters']
      }
    },
    {
      phaseId: 'E5',
      lesson: {
        id: 'e5-l7',
        tag: 'Low-Power · Pin IoT',
        title: 'Kỹ thuật Tối ưu Công suất Siêu thấp (µA) & Tính Toán Chính Xác Tuổi Thọ Pin Thiết Bị IoT',
        desc: 'Học cách hạ dòng ngủ thiết bị xuống dưới 5–20µA (chạy 2–5 năm trên 1 viên pin): tìm và diệt mọi nguồn rò dòng ẩn trên phần cứng lẫn Firmware.',
        formula: 'I_avg = (I_active·t_active + I_sleep·t_sleep) / T_total | Life(h) = (C_mAh × 0.8) / I_avg(mA)',
        lab: 'Lập bảng Power Budget cho nút cảm biến LoRa/BLE chạy pin 2400mAh và kiểm chứng dòng ngủ thay đổi khi chuyển chân GPIO chưa dùng sang Analog Mode.'
      },
      deep: {
        mechanism: 'Một thiết bị IoT chạy pin 99.9% thời gian là **NGỦ** (ví dụ cứ 5 phút mới thức dậy 200ms đọc cảm biến & bắn gói LoRa/BLE). Vì thế dòng ngủ (`I_sleep`) mới là thứ quyết định thiết bị chạy được 2 tuần hay 3 năm! Rất nhiều kỹ sư đưa MCU vào Stop Mode (datasheet ghi `2 µA`), nhưng kẹp đồng hồ đo thực tế lại lên tới **`850 µA`**! Thủ phạm nằm ở 4 "kẻ cắp dòng" ẩn: (1) **LDO tuyến tính đời cũ** như `AMS1117` có dòng tĩnh `I_q = 5 mA` (ăn gấp 2.500 lần MCU ngủ!) → phải đổi sang LDO siêu thấp `I_q < 2 µA` như `TPS7A02` / `MCP1700` / `XC6206`; (2) **Chân GPIO thả nổi** (Floating Input) làm cổng Schmitt Trigger bên trong rò dòng → bắt buộc set mọi chân không dùng sang **`GPIO_MODE_ANALOG`** trước khi ngủ!; (3) **Cầu phân áp đo áp pin** `10k + 10k` ăn liên tục `3.3V / 20k = 165 µA` → phải dùng trở MΩ + tụ lọc hoặc **đóng cắt bằng MOSFET** chỉ bật 1ms lúc đo!; (4) **Cảm biến / Flash ngoài vẫn ăn dòng ngủ** → dùng P-MOSFET Load Switch cắt nguồn hẳn khi ngủ!',
        handCode: `/* Công thức kiểm tra tuổi thọ pin thực tế (đã trừ 20% tự xả & nội trở pin):
 * Ví dụ: Nút cảm biến đo mỗi 300s (5 phút):
 *   - Lúc thức (t_act = 0.2s): I_act = 25 mA  -> 25 mA * 0.2s = 5.0 mA·s
 *   - Lúc ngủ  (t_slp = 299.8s): I_slp = 0.015 mA (15 uA) -> 0.015 * 299.8 = 4.5 mA·s
 *   - Dòng trung bình: I_avg = (5.0 + 4.5) / 300 = 0.0317 mA (31.7 uA)
 *   - Pin 2400 mAh (dùng 80% = 1920 mAh): Tuổi thọ = 1920 / 0.0317 = 60,567 giờ ≈ 6.9 NĂM!
 *   (Nếu quên dùng AMS1117 I_q = 5mA -> Tuổi thọ tụt từ 6.9 NĂM xuống còn đúng 16 NGÀY!)
 */
void mcu_prepare_gpio_for_stop_mode(void) {
    /* Đưa toàn bộ chân không dùng sang Analog Mode (tắt bộ đệm Schmitt Input chống rò dòng!) */
    GPIO_InitTypeDef cfg = {0};
    cfg.Mode = GPIO_MODE_ANALOG;
    cfg.Pull = GPIO_NOPULL;
    cfg.Pin  = GPIO_PIN_All;
    HAL_GPIO_Init(GPIOB, &cfg); /* Chừa lại các chân đang cần giữ trạng thái / Wake-up */
}`,
        pitfalls: [
          'Dùng `AMS1117-3.3` cho mạch chạy pin: bản thân con LDO đã đốt mất `5–10 mA` kể cả khi bạn tháo luôn chip STM32 ra khỏi mạch!',
          'Để dây gỡ lỗi ST-Link (SWDIO/SWCLK) cắm vào mạch lúc đo dòng ngủ: mạch nạp kéo dòng ngược qua chân SWD làm số đo sai lệch hàng trăm µA!'
        ],
        vibeRule: 'Luôn kiểm tra từng nhánh trên Schematic bằng phép tính `I = V / R`: mọi điện trở kéo lên/xuống đang bị ép ngược mức lúc ngủ đều là điểm rò dòng cần triệt tiêu.'
      },
      page: {
        diagram: `  [CẮT NGUỒN CẦU PHÂN ÁP & CẢM BIẾN KHI NGỦ]
     V_BAT ──┬──[ R1 100k ]──┬──► ADC_PIN (kèm tụ 100nF sát chân)
             │               │
             │          [ R2 100k ]
             │               │
             │         ┌─────┴─────┐
             │  CTRL ──┤ N-MOSFET  │ (Chỉ bật 1ms lúc đo pin → lúc ngủ rò 0 µA!)
             │         └─────┬─────┘
             │              GND
   ★ Chọn LDO siêu thấp I_q (TPS7A02: 25 nA · MCP1700: 1.6 µA) — CẤM dùng AMS1117 (5000 µA)!`,
        tableTitle: 'So sánh 3 Chế độ Ngủ trên ARM Cortex-M (STM32L4 / U5 tiêu biểu)',
        tableHeaders: ['Chế độ ngủ', 'Dòng tiêu thụ', 'Dữ liệu RAM', 'Thời gian tỉnh dậy & Nguồn đánh thức'],
        tableRows: [
          ['`Sleep` (`__WFI()`)', '~1–5 mA', 'Giữ 100%', 'Vài chu kỳ (~1µs) · Mọi ngắt NVIC đều đánh thức được'],
          ['`Stop` (Stop 1/2)', '1 – 15 µA', 'Giữ 100% RAM & Thanh ghi!', '~5–10 µs · EXTI, RTC Alarm, LPUART (cần bật lại PLL sau khi tỉnh)'],
          ['`Standby / Shutdown`', '0.1 – 1 µA', 'Mất RAM (chỉ giữ Backup Reg)', '~50–300 µs · Khởi động lại từ `Reset_Handler` như bấm nút Reset!']
        ],
        steps: [
          'Bước 1 — Chọn LDO có `I_q < 2µA` (MCP1700, HT7333, TPS7A02) hoặc Buck siêu tiết kiệm chế độ PFM (TPS62840: `I_q = 60 nA`!).',
          'Bước 2 — Đưa toàn bộ GPIO không dùng sang `ANALOG`, tắt ngoại vi ADC/SPI/UART trước khi gọi lệnh vào Stop Mode.',
          'Bước 3 — Rút cáp ST-Link và đo dòng thực tế bằng Nordic **Power Profiler Kit II (PPK2)** hoặc đồng hồ thang µA để bắt chính xác từng xung dòng!'
        ],
        labChecklist: [
          'Đo dòng mạch STM32 ở 3 trạng thái: Active → Sleep (`__WFI()`) → Stop Mode (đã rút ST-Link).',
          'Lập file bảng tính Power Budget tính tuổi thọ pin CR2032 (220mAh) cho thiết bị BLE Beacon phát quảng cáo mỗi 1 giây.'
        ],
        selfCheck: {
          q: 'Vì sao đặt chân GPIO chưa sử dụng sang chế độ **Analog Input** lại tiết kiệm điện hơn nhiều so với để mặc định Digital Input thả nổi?',
          a: 'Ở chế độ Analog, mạch phần cứng ngắt hẳn bộ đệm Schmitt Trigger kỹ thuật số khỏi chân chip nên dòng rò = `0 nA`. Nếu để Digital Input thả nổi, nhiễu môi trường kéo áp chân lơ lửng quanh `Vdd/2` làm cả transistor P-MOS và N-MOS đầu vào cùng mở, rò hàng chục đến hàng trăm µA mỗi chân!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Tỷ lệ Tự xả & Đặc tính Xung dòng của Pin', text: 'Pin nút áo `CR2032` có nội trở cao (`15–30 Ω`) — nếu mạch Wi-Fi/LoRa hút xung `100mA` trực tiếp sẽ sụt áp mất `2V` làm chết MCU ngay dù pin còn đầy! Phải gắn tụ xả xung lớn (Low-leakage Tantalum/MLCC `100–470µF`) hoặc dùng pin Li-SOCl2 + tụ siêu tụ (Hybrid Layer Capacitor).' },
          { title: 'Race-to-Sleep (Chạy nhanh rồi ngủ ngay)', text: 'Đôi khi chạy CPU ở `48MHz` xong việc trong `2ms` rồi vào Stop Mode `2µA` lại tiết kiệm tổng năng lượng (`mJ`) hơn là chạy rùa bò `2MHz` suốt `48ms` (vì ngoại vi và Flash phải bật lâu hơn)!' }
        ],
        workedExample: 'So sánh 2 con LDO cho mạch ngủ 24/7: `AMS1117` (`I_q = 5mA`) đốt `5mA × 24h = 120 mAh/ngày` (hết pin 2400mAh sau 20 ngày). Đổi sang `MCP1700` (`I_q = 1.6µA`) chỉ đốt `0.038 mAh/ngày` — tiết kiệm hơn **3.000 lần**!',
        refs: ['ST AN4621 — STM32L4 Ultra-Low-Power Features Overview', 'Texas Instruments — Designing Ultra-Low-Power IoT Systems (SLYT751)']
      }
    },

    // ==================== PHASE B2 (+2 BÀI LINUX & AUTOMOTIVE SÂU) ====================
    {
      phaseId: 'B2.1',
      lesson: {
        id: 'b2-l13',
        tag: 'Linux · MMU',
        title: '[Hướng B] Bộ nhớ Ảo Linux (MMU, Page Table), `ioremap()`, `mmap()` & DMA Coherent Buffer',
        desc: 'Hiểu ranh giới cốt lõi giữa lập trình Bare-Metal và Embedded Linux: tại sao truy cập thẳng địa chỉ thanh ghi `0x40020000` gây Segmentation Fault và cách Kernel/Driver ánh xạ phần cứng an toàn.',
        formula: 'Virtual Addr (User/Kernel) ──[MMU + TLB]──► Physical Addr (SRAM / Peripheral Reg)',
        lab: 'Viết Character Driver dùng `ioremap()` đọc thanh ghi Chip ID và ánh xạ vùng nhớ Zero-Copy lên User-Space bằng hàm `mmap()`.'
      },
      deep: {
        mechanism: 'Khác hoàn toàn với STM32 Bare-Metal (nơi CPU truy cập thẳng địa chỉ vật lý `0x40020000`), mọi bộ xử lý chạy Linux (ARM Cortex-A53/A7) đều bật bộ quản lý bộ nhớ **MMU (Memory Management Unit)**. Mỗi tiến trình User-Space sống trong không gian địa chỉ Ảo độc lập (`0x0000...` → `0x7FFF...`), còn Kernel sống ở dải cao (`0xFFFF...`). Nếu ứng dụng User-Space tự ý giải tham chiếu địa chỉ vật lý, MMU bắn ngay lỗi **Segmentation Fault (`SIGSEGV`)** để bảo vệ toàn hệ thống! Trong Kernel Driver, muốn chạm vào thanh ghi ngoại vi (MMIO), bạn BẮT BUỘC gọi **`devm_ioremap_resource()`** để tạo bảng ánh xạ không Cache (`Uncached`) từ vật lý sang địa chỉ ảo Kernel, và đọc/ghi qua **`readl()` / `writel()`** (có sẵn Memory Barrier!). Để đẩy dữ liệu lớn (Camera/ADC tốc độ cao) từ Driver lên App mà không tốn CPU copy từng byte, ta dùng **`dma_alloc_coherent()`** + cài đặt callback **`mmap()`** (Zero-Copy)!',
        handCode: `/* Trích mẫu Linux Platform Driver ánh xạ thanh ghi MMIO chuẩn (Kernel Space) */
#include <linux/io.h>
#include <linux/platform_device.h>

static int my_probe(struct platform_device *pdev) {
    void __iomem *base;
    u32 val;

    /* 1. Lấy dải địa chỉ vật lý từ Device Tree & ánh xạ sang địa chỉ ảo Kernel */
    base = devm_platform_ioremap_resource(pdev, 0);
    if (IS_ERR(base))
        return PTR_ERR(base);

    /* 2. Đọc/ghi thanh ghi phần cứng BẮT BUỘC qua readl/writel (không giải tham chiếu *base trực tiếp!) */
    val = readl(base + 0x04);
    writel(val | BIT(0), base + 0x04);
    return 0;
}`,
        pitfalls: [
          'Giải tham chiếu thẳng con trỏ `*(volatile uint32_t *)base = 1;` trong Linux Kernel thay vì dùng `writel()` → vi phạm chuẩn kiến trúc đa nền tảng, thiếu Memory Barrier và bị công cụ `sparse` báo lỗi!',
          'Dùng `kmalloc()` cấp phát bộ đệm cho DMA mà quên đồng bộ Cache (`dma_map_single()` / `dma_sync_single_for_cpu()`) → nhận toàn dữ liệu cũ giống hệt lỗi D-Cache trên Cortex-M7!'
        ],
        vibeRule: 'Luôn dùng nhóm hàm `devm_*` (`devm_ioremap_resource`, `devm_request_irq`, `devm_kzalloc`) trong Linux Driver để Kernel tự động giải phóng tài nguyên khi gỡ module — triệt tiêu hoàn toàn Memory Leak!'
      },
      page: {
        diagram: `  [USER SPACE (App)]            [KERNEL SPACE (Driver)]           [PHẦN CỨNG VẬT LÝ]
  ptr = mmap("/dev/mydev") ──►  struct file_operations.mmap  ──►  DMA Coherent RAM (Zero-Copy!)
                                base = devm_ioremap(...)     ──►  Thanh ghi ngoại vi (MMIO)
        ▲                              ▲
        └── Cấm chạm trực tiếp! ───────┴── Mọi địa chỉ đi qua MMU + Page Table (4KB/Page)`,
        tableTitle: 'So sánh 3 Hàm Cấp phát Bộ nhớ Quan trọng trong Linux Kernel Driver',
        tableHeaders: ['Hàm Kernel', 'Liên tục Vật lý?', 'Tối đa / Đặc tính', 'Khi nào dùng'],
        tableRows: [
          ['`kmalloc()` / `devm_kzalloc()`', 'CÓ (vật lý liền mạch)', 'Nhỏ (vài byte → vài MB), siêu nhanh', 'Cấu trúc dữ liệu driver, buffer nhỏ cho DMA'],
          ['`vmalloc()`', 'KHÔNG (chỉ liền ảo)', 'Lớn (hàng chục MB), chậm hơn chút', 'Buffer phần mềm lớn KHÔNG dùng cho DMA phần cứng'],
          ['`dma_alloc_coherent()`', 'CÓ + Tắt Cache đồng bộ', 'Trả về CẢ địa chỉ ảo & `dma_addr_t`', 'Vòng đệm DMA (Descriptor Ring, Audio, Camera, Ethernet)']
        ],
        steps: [
          'Bước 1 — Khai báo đúng trường `reg = <0x... 0x...>;` trong Device Tree (`.dts`) để Driver không bao giờ hardcode địa chỉ vật lý.',
          'Bước 2 — Dùng `devm_platform_ioremap_resource()` và `readl()/writel()` để giao tiếp thanh ghi sạch sẽ.',
          'Bước 3 — Dùng `dmesg -w` và `cat /proc/iomem` để kiểm tra vùng địa chỉ phần cứng đã được Driver nhận quyền sở hữu chưa!'
        ],
        labChecklist: [
          'Chạy lệnh `cat /proc/iomem` và `cat /proc/interrupts` trên máy Linux/Raspberry Pi để xem bản đồ ánh xạ phần cứng thực tế.',
          'Đọc tài liệu `Documentation/core-api/dma-api-howto.rst` trong mã nguồn Linux Kernel.'
        ],
        selfCheck: {
          q: 'Tại sao bộ đệm cấp phát bằng `vmalloc()` thường KHÔNG dùng trực tiếp được cho bộ điều khiển DMA đơn giản (không có Scatter-Gather / IOMMU)?',
          a: 'Vì `vmalloc()` ghép các trang 4KB nằm rải rác khắp nơi trong RAM vật lý thành một dải địa chỉ ảo liên tục. Trong khi bộ DMA phần cứng chỉ hiểu **địa chỉ vật lý liên tục**, nên nó sẽ ghi đè ra ngoài vùng nhớ của tiến trình khác gây Kernel Panic!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'TLB (Translation Lookaside Buffer) & Chi phí Context Switch trên Linux', text: 'Mỗi lần đổi giữa 2 tiến trình User-Space trên Linux phải đổi bảng Page Table và làm cũ TLB — tốn hàng micro-giây, đắt gấp nhiều lần Context Switch trên FreeRTOS (vì FreeRTOS không có MMU, mọi Task dùng chung 1 không gian địa chỉ).' },
          { title: 'Copy-from-User / Copy-to-User', text: 'Kernel KHÔNG được giải tham chiếu trực tiếp con trỏ từ User-Space (có thể bị lừa đọc bộ nhớ mật hoặc trang đang bị swap ra đĩa!). Mọi trao đổi đều phải đi qua `copy_from_user()` và `copy_to_user()`.' }
        ],
        workedExample: 'Ánh xạ thanh ghi ngoại vi 4KB từ Device Tree (`reg = <0x10000000 0x1000>;`) bằng `devm_platform_ioremap_resource(pdev, 0)` rồi dùng `cat /proc/iomem` sẽ thấy ngay dòng `10000000-10000fff : my_device`.',
        refs: ['Robert Love — Linux Kernel Development (3rd Ed.), Chapter 12: Memory Management', 'Linux Kernel Official Docs — Dynamic DMA Mapping Guide (kernel.org)']
      }
    },
    {
      phaseId: 'B2.3',
      lesson: {
        id: 'b2-l14',
        tag: 'Automotive · UDS',
        title: '[Hướng B] Chuẩn Chẩn đoán Ô tô UDS (ISO 14229), Tầng Vận chuyển ISO-TP (ISO 15765-2) & Bảo mật `0x27`',
        desc: 'Nắm trọn kiến trúc giao tiếp thực chiến giữa máy chẩn đoán và hộp đen ECU ô tô: cách gửi gói 4095 byte qua khung CAN 8 byte bằng ISO-TP và quy trình nạp lại phần mềm ECU (Reprogramming).',
        formula: 'CAN (8B) → ISO-TP (SF/FF/CF/FC lên 4095B) → UDS SID (Request 0xXX → Positive +0x40 / NRC 0x7F)',
        lab: 'Viết bộ giải mã gói UDS (0x10, 0x22, 0x27, 0x3E) trên SocketCAN ảo `vcan0` bằng C/Python.'
      },
      deep: {
        mechanism: 'Trên xe hơi hiện đại (VinFast, Bosch, LG VS, FPT Automotive), mọi hộp điều khiển ECU (động cơ, phanh ABS, pin BMS) đều giao tiếp bảo dưỡng và cập nhật phần mềm qua chuẩn **UDS (Unified Diagnostic Services — ISO 14229)** chạy trên nền bus CAN/CAN-FD. Vì CAN 2.0 cổ điển chỉ chở tối đa **8 byte/khung**, tầng vận chuyển **ISO-TP (ISO 15765-2)** đứng ở giữa để cắt ghép bản tin lên tới **4095 byte** bằng 4 loại khung: **Single Frame (`0x0_`)**, **First Frame (`0x1_`)**, **Consecutive Frame (`0x2_`)** và **Flow Control (`0x30`)**. Ở tầng UDS, mỗi yêu cầu bắt đầu bằng mã dịch vụ `SID`: nếu ECU chấp nhận, nó trả về **`SID + 0x40`** (ví dụ gửi `0x22` đọc dữ liệu → trả `0x62`); nếu từ chối, trả về khung lỗi **`0x7F <SID> <NRC>`** (ví dụ `NRC 0x33 = Security Access Denied`!).',
        handCode: `/* Quy trình chuẩn Nạp lại Firmware cho ECU ô tô bằng UDS (ISO 14229):
 * 1. Chuyển sang phiên lập trình:  [10 02] -> ECU trả [50 02 ...] (Programming Session)
 * 2. Mở khóa bảo mật Seed-Key:
 *    - Xin Seed:                   [27 01] -> ECU trả [67 01 AA BB CC DD]
 *    - Máy test tính Key từ Seed:  [27 02 12 34 56 78] -> ECU trả [67 02] (Mở khóa OK!)
 * 3. Xóa bộ nhớ Flash (Routine):   [31 01 FF 00 ...] -> ECU trả [71 01 FF 00]
 * 4. Xin phép tải xuống:           [34 00 44 <Addr 4B> <Size 4B>] -> ECU trả [74 20 <MaxBlock>]
 * 5. Bơm từng khối dữ liệu (n lần):[36 <BlockSeq> <Data...>]      -> ECU trả [76 <BlockSeq>]
 * 6. Kết thúc truyền & Reset ECU:  [37] -> [77], rồi [11 01] (ECU Hard Reset!) -> [51 01]
 */`,
        pitfalls: [
          'Quên gửi gói **Tester Present (`3E 80`)** định kỳ mỗi 2–4 giây trong phiên Extended/Programming Session → ECU tự timeout quay về Default Session (`0x01`) và khóa lại bảo mật!',
          'Không xử lý mã lỗi **`NRC 0x78` (`ResponsePending`)**: khi ECU đang xóa Flash mất vài giây, nó sẽ bắn liên tục `7F 31 78` để bảo máy test *"đợi chút đang làm, đừng ngắt kết nối!"* — máy test không được coi đó là lỗi!'
        ],
        vibeRule: 'Thuộc lòng quy tắc `Positive Response = Request_SID + 0x40`, khung lỗi `0x7F <SID> <NRC>`, và 6 dịch vụ lõi (`0x10, 0x22, 0x2E, 0x27, 0x31, 0x34/36/37`) — đây là câu hỏi tủ 90% công ty Automotive tại Việt Nam!'
      },
      page: {
        diagram: `  [GỬI GÓI DÀI 20 BYTE QUA CAN 8 BYTE BẰNG ISO-TP (ISO 15765-2)]
  Tester ──[ 10 14 <6 byte đầu> ]──► ECU   (FF: First Frame, dài 0x014 = 20 bytes)
  Tester ◄─[ 30 00 0A 00 ...    ]─── ECU   (FC: Flow Control — OK gửi đi, cách nhau 10ms!)
  Tester ──[ 21 <7 byte tiếp>   ]──► ECU   (CF #1: Consecutive Frame 1)
  Tester ──[ 22 <7 byte cuối>   ]──► ECU   (CF #2: Consecutive Frame 2 → Đủ 20 bytes!)`,
        tableTitle: 'Bảng Tra 8 Dịch vụ UDS (ISO 14229) Sống Còn Trong Ngành Automotive',
        tableHeaders: ['SID Request', 'Positive Resp', 'Tên dịch vụ', 'Công dụng thực chiến'],
        tableRows: [
          ['`0x10`', '`0x50`', 'DiagnosticSessionControl', 'Chuyển phiên: Default (`01`), Programming (`02`), Extended (`03`)'],
          ['`0x11`', '`0x51`', 'ECUReset', 'Khởi động lại ECU (`01` Hard Reset, `03` Soft Reset)'],
          ['`0x19`', '`0x59`', 'ReadDTCInformation', 'Đọc mã lỗi chẩn đoán (DTC) lưu trong bộ nhớ ECU xe'],
          ['`0x22` / `0x2E`', '`0x62` / `0x6E`', 'Read/WriteDataByIdentifier', 'Đọc/ghi thông số theo DID (vd `F190` = số khung VIN xe!)'],
          ['`0x27`', '`0x67`', 'SecurityAccess', 'Xác thực Challenge-Response (Seed-Key) chống truy cập trái phép'],
          ['`0x31`', '`0x71`', 'RoutineControl', 'Chạy tác vụ đặc biệt (xóa Flash, kiểm tra CRC, xả gió phanh ABS)'],
          ['`0x34 / 36 / 37`', '`0x74 / 76 / 77`', 'RequestDownload / Transfer / Exit', 'Bộ 3 dịch vụ nạp lại Firmware mới cho ECU'],
          ['`0x3E`', '`0x7E`', 'TesterPresent', 'Giữ phiên mở không bị hết hạn (gửi `3E 80` để tắt phản hồi cho gọn bus)']
        ],
        steps: [
          'Bước 1 — Dựng bus ảo `vcan0` trên Linux (`ip link add dev vcan0 type vcan && ip link set up vcan0`) để thực hành không cần mua xe thật.',
          'Bước 2 — Cài `can-utils` (`candump`, `cansend`) và thư viện Python `udsoncan` / `can-isotp` mô phỏng 1 ECU giả lập trả lời dịch vụ `0x22` và `0x27`.',
          'Bước 3 — Viết máy trạng thái ISO-TP bằng C xử lý đủ 4 loại khung (`SF/FF/CF/FC`) và bộ đếm thời gian `N_As / N_Bs / N_Cr`.'
        ],
        labChecklist: [
          'Giải mã thủ công khung CAN: `03 7F 27 35 00 00 00 00` (gợi ý: `03`=dài 3B, `7F`=Negative, `27`=SecurityAccess, `35`=Invalid Key!).',
          'Viết kịch bản gửi `0x22 F1 90` lên `vcan0` nhận lại chuỗi số khung VIN 17 ký tự qua chuỗi khung FF → FC → CF1 → CF2!'
        ],
        selfCheck: {
          q: 'Khi bạn gửi yêu cầu xóa Flash (`31 01 FF 00`) tới ECU và nhận được gói phản hồi `7F 31 78`, đó có phải là lỗi thất bại không? Máy chẩn đoán phải làm gì?',
          a: 'KHÔNG phải lỗi! `NRC 0x78` là **`RequestCorrectlyReceived-ResponsePending`** — ECU báo rằng lệnh hợp lệ nhưng cần thêm thời gian xóa Flash nên yêu cầu máy test tiếp tục chờ thêm (gia hạn timeout `P2*`) cho tới khi nhận được phản hồi thật `71 01 FF 00`!'
        }
      },
      coreDeepDive: {
        concepts: [
          { title: 'Ngăn chặn Brute-Force bằng bộ đếm `NRC 0x36 / 0x37`', text: 'Trong dịch vụ `0x27 SecurityAccess`, nếu gửi sai Key quá 3 lần, ECU trả `0x36 (Exceeded Number of Attempts)` và khóa cứng thêm 10 giây (nếu thử lại sớm trả `0x37 Required Time Delay Not Expired`), chống hacker dò mật khẩu qua cổng OBD-II.' },
          { title: 'Suppress Positive Response Bit (`Bit 7 = 0x80`)', text: 'Gửi `3E 80` thay vì `3E 00` sẽ bật bit 7 của sub-function — báo cho ECU giữ phiên sống nhưng **không cần gửi gói trả lời `7E 00`**, giúp giảm tải lưu lượng bus CAN khi chẩn đoán đồng loạt nhiều ECU!' }
        ],
        workedExample: 'Đọc số VIN dài 17 byte (`DID = 0xF190`): Request Single Frame = `03 22 F1 90` (4 byte). Response dài `1 + 2 + 17 = 20 byte` → ECU gửi First Frame `10 14 62 F1 90 <3 byte đầu VIN>`, Tester gửi Flow Control `30 00 00`, ECU bắn tiếp `21 <7B>` và `22 <7B>`!',
        refs: ['ISO 14229-1 — Road Vehicles: Unified Diagnostic Services (UDS)', 'ISO 15765-2 — Diagnostic Communication over Controller Area Network (DoCAN / ISO-TP)']
      }
    }
  ];

  // Append 18 new lessons to their phases + deep theory + lesson pages
  const phaseMap = new Map(data.phases.map((p) => [p.id, p]));
  const coreDeepDiveMap = {};

  NEW_LESSONS.forEach((item) => {
    const ph = phaseMap.get(item.phaseId);
    if (ph && !ph.lessons.some((l) => l.id === item.lesson.id)) {
      ph.lessons.push(item.lesson);
    }
    deep.lessons[item.lesson.id] = item.deep;
    pages.details[item.lesson.id] = item.page;
    if (item.coreDeepDive) {
      coreDeepDiveMap[item.lesson.id] = item.coreDeepDive;
    }
  });

  // =========================================================================
  // 2. BỔ SUNG CORE DEEP DIVE + NGUỒN CHUẨN QUỐC TẾ CHO CÁC BÀI LÕI HIỆN CÓ
  // =========================================================================
  const EXISTING_DEEP_DIVES = {
    'e1-l1': {
      concepts: [
        { title: 'Định lý Thévenin & Trở kháng Nguồn vào ADC (`R_thevenin = R1 // R2`)', text: 'Khi đưa cầu phân áp `R1–R2` vào chân ADC của STM32, tụ lấy mẫu nội `C_ADC ≈ 5–8 pF` phải nạp đầy tới sai số `< 0.5 LSB` (tương đương `9 × τ` với ADC 12-bit!) trong thời gian lấy mẫu `t_sample`. Trở kháng tương đương của cầu phân áp là `R_th = R1 || R2`. Nếu `R_th > 10kΩ` mà bạn để thời gian lấy mẫu quá ngắn (3 chu kỳ ADC), số đo ADC sẽ bị tụt thấp sai lệch hoàn toàn! Khắc phục: tăng **Sampling Time** lên `144–480 cycles` hoặc đặt thêm tụ **`100nF`** ngay sát chân ADC để cấp điện tích tức thời!' },
        { title: 'Độ dốc suy giảm của Bộ lọc RC bậc 1 (`-20 dB/decade`)', text: 'Tại tần số cắt `f_c = 1/(2πRC)`, biên độ tín hiệu giảm `3 dB` (còn `70.7%`) và pha bị trễ `45°`. Mỗi khi tần số tăng gấp 10 lần, biên độ giảm 10 lần (`-20 dB`). Nếu cần cắt nhiễu gắt hơn nữa, hãy dùng bộ lọc bậc 2 (Sallen-Key Op-Amp đạt `-40 dB/decade`).' }
      ],
      workedExample: 'Đo bình 12V (`max 15V`) bằng cầu phân áp `R1 = 39kΩ`, `R2 = 10kΩ`: `R_th = (39×10)/49 = 7.96 kΩ` (< 10kΩ chuẩn!). Công suất rơi trên `R1` lúc 15V: `P = (11.94V)² / 39k = 3.65 mW` (chỉ bằng 3.6% định mức trở `0603` 100mW → siêu mát bền!).',
      refs: ['Horowitz & Hill — The Art of Electronics (3rd Ed.), Chapter 1: Foundations', 'ST AN2834 — How to Get the Best ADC Accuracy in STM32 Microcontrollers']
    },
    'e1-l2': {
      concepts: [
        { title: 'Hiệu ứng DC Bias & Vật liệu Điện môi MLCC (C0G vs X7R vs Y5V)', text: 'Tụ gốm dùng vật liệu sắt điện Class II (`X7R/X5R/Y5V`) bị suy giảm dung lượng thực khi đặt điện áp DC gần định mức: 1 tụ `10µF/6.3V` vỏ `0402` chạy ở `5V` chỉ còn `~2µF`! Riêng tụ Class I **`C0G (NP0)`** ổn định tuyệt đối 0% trôi theo áp và nhiệt — bắt buộc dùng cho tụ tải thạch anh `12–22pF`, bộ lọc chính xác và mạch RF!' },
        { title: 'Năng lượng Cuộn cảm `E = ½·L·I²` & Tại sao Diode Flyback cứu MOSFET', text: 'Dòng điện qua cuộn dây không thể nhảy từ `I` về `0` tức thời; khi MOSFET ngắt trong `50 ns`, cuộn dây sinh điện áp `V = L · di/dt` vọt lên hàng trăm Volt xuyên thủng mối nối Drain–Source! Diode Flyback mắc song song ngược tạo vòng xả dòng khép kín với điện áp kẹp an toàn chỉ `V_bus + 0.7V`.' }
      ],
      workedExample: 'Cuộn dây Relay 12V có `L = 100 mH`, dòng `I = 50 mA`. Nếu cắt trong `10 µs` không có Diode Flyback: `V_spike = 0.1 × 0.05 / 10µs = 500 Volt` → chết ngay MOSFET 60V! Có Diode `SS14` (Schottky 40V/1A) thì đỉnh áp chỉ còn `12.4V`!',
      refs: ['Horowitz & Hill — The Art of Electronics, Ch. 1 (Passive Components)', 'Murata Technical Guide — DC Bias Characteristics of MLCCs']
    },
    'e1-l3': {
      concepts: [
        { title: 'Tổng tổn hao MOSFET: Tổn hao Dẫn (`I²·R_DS(on)`) + Tổn hao Chuyển mạch (`P_sw`)', text: 'Khi chạy công tắc ON/OFF chậm, chỉ cần quan tâm `P_cond = I² · R_DS(on)`. Nhưng khi băm xung PWM `20–100 kHz`, mỗi lần đóng/cắt tụ cổng `Q_g` nạp xả qua vùng tuyến tính tạo tổn hao **`P_sw ≈ ½ · V_bus · I · (t_rise + t_fall) · f_sw`**. Chân MCU dòng yếu (`8–20mA`) nạp tụ `Q_g` quá chậm sẽ làm MOSFET nóng bỏng ở PWM cao → cần IC **Gate Driver** (`TC4427`, `UCC27517`, `DRV8301`) đẩy dòng đỉnh `1–4A`!' },
        { title: 'Tính dòng kích BJT bão hòa (Forced Beta = 10)', text: 'Đừng lấy `h_FE = 200` trong Datasheet để tính trở cực Base cho công tắc BJT! Để BJT bão hòa sâu (`V_CE(sat) < 0.2V`), luôn tính theo hệ số ép bão hòa `β_forced = 10..20`: `I_B = I_C / 10` → `R_B = (3.3V - 0.7V) / I_B`.' }
      ],
      workedExample: 'Đóng cắt tải 12V / 3A bằng `AO3400` (`R_DS(on) = 32 mΩ` tại `V_GS = 3.3V`, `R_θJA = 125 °C/W`): công suất tỏa nhiệt `P = 3² × 0.032 = 0.288 W` → tăng nhiệt `ΔT = 0.288 × 125 = 36°C` (tổng ~61°C, mát rượi!). Nếu dùng nhầm `IRF540N` không phải Logic-level, ở `3.3V` nó mở lơ lửng (`R > 2Ω`) → đốt `18W` cháy bốc khói ngay!',
      refs: ['Infineon / TI Application Note SLPA009A — MOSFET Power Losses Calculation', 'Horowitz & Hill — Chapter 3: Field-Effect Transistors']
    },
    'e1-l5': {
      concepts: [
        { title: 'Chuẩn `<stdint.h>` & Tại sao Cấm dùng `int` / `long` trong Giao thức & Thanh ghi', text: 'Trong chuẩn C, kích thước của `int` phụ thuộc kiến trúc (16-bit trên AVR/MSP430, 32-bit trên ARM Cortex-M), còn `long` là 32-bit trên Windows 64-bit nhưng 64-bit trên Linux 64-bit! Dùng `uint8_t / int16_t / uint32_t` đảm bảo kích thước cố định 100% trên mọi nền tảng và tương thích MISRA-C.' },
        { title: '4 Phép Bitwise Xương sống của Driver Thanh ghi', text: 'Set bit: `reg |= (1U << n)` · Clear bit: `reg &= ~(1U << n)` · Toggle bit: `reg ^= (1U << n)` · Ghi trường nhiều bit sạch sẽ (Modify Field): `reg = (reg & ~(MASK << pos)) | ((val & MASK) << pos)`. Lưu ý luôn dùng hậu tố **`1U`** (unsigned) vì dịch `1 << 31` trên số có dấu `int` là Undefined Behavior!' }
      ],
      workedExample: 'Cấu hình chân `PA5` của STM32F4 làm Output (ghi giá trị `0b01` vào bit `[11:10]` của `GPIOA->MODER`): `GPIOA->MODER = (GPIOA->MODER & ~(3U << 10)) | (1U << 10);` — xóa sạch 2 bit cũ trước rồi mới OR bit mới!',
      refs: ['MISRA-C:2012 Guidelines — Essential Types & Bitwise Operations', 'Barr Group — Embedded C Coding Standard']
    },
    'e1-l6': {
      concepts: [
        { title: '3 Trường hợp BẮT BUỘC dùng `volatile` (và khi nào KHÔNG dùng)', text: 'Chỉ dùng `volatile` cho: (1) Thanh ghi phần cứng ánh xạ bộ nhớ (`MMIO` — giá trị có thể tự đổi bởi ngoại vi); (2) Biến toàn cục thay đổi trong hàm ngắt ISR đọc ở `main()`; (3) Biến dùng chung giữa nhiều luồng khi không có lock. `volatile` buộc Compiler luôn tạo lệnh `LDR/STR` thật xuống RAM/Reg thay vì giữ bản sao cũ trong thanh ghi CPU!' },
        { title: 'Con trỏ Hàm & Bảng Trạng thái (State Table / Driver Interface)', text: 'Trong Firmware chuyên nghiệp, `struct` chứa các con trỏ hàm (như `int (*write)(const uint8_t*, size_t);`) cho phép tách rời lớp ứng dụng khỏi phần cứng (Dependency Injection) — chạy cùng 1 logic trên cả STM32 thật và bài Unit Test trên PC!' }
      ],
      workedExample: 'Ánh xạ thanh ghi `GPIOA_ODR` tại địa chỉ `0x40020014`: `#define GPIOA_ODR (*(volatile uint32_t *)0x40020014UL)`. Không có `volatile`, vòng `while (!(USART1->SR & TXE));` khi biên dịch `-O2` sẽ bị GCC rút gọn thành vòng lặp vô hạn `while(1)` treo cứng chip!',
      refs: ['Michael Barr — Introduction to the volatile Keyword (Embedded.com)', 'ISO C11 Standard — Type Qualifiers']
    },
    'e2-l1': {
      concepts: [
        { title: 'Bản đồ Bộ nhớ 4GB Cố định của ARM Cortex-M', text: 'Mọi vi điều khiển Cortex-M từ ST, NXP, TI, Nordic đều dùng chung 1 kiến trúc không gian địa chỉ 4GB: `0x0000_0000` (Code/Flash), `0x2000_0000` (SRAM), `0x4000_0000` (Ngoại vi AHB/APB), `0xE000_0000` (Hệ thống lõi Private Peripheral Bus: NVIC, SysTick, SCB, DWT!). Nhờ đó học vững 1 dòng STM32 là hiểu 80% mọi chip ARM khác!' },
        { title: 'Trình tự 4 bước Boot Phần cứng trước câu lệnh đầu tiên', text: '(1) Phần cứng kiểm tra chân `BOOT0/BOOT1` để ánh xạ Flash (`0x0800_0000`) hoặc System Bootloader về `0x0000_0000`; (2) Đọc Word đầu tiên tại `0x0000_0000` nạp vào thanh ghi `MSP`; (3) Đọc Word thứ hai tại `0x0000_0004` nạp vào `PC` (nhớ bit 0 = 1 báo chế độ Thumb!); (4) Bắt đầu thực thi `Reset_Handler`.' }
      ],
      workedExample: 'Nếu bạn mở file `.bin` bằng Hex Editor thấy 8 byte đầu là `00 50 00 20 D5 01 00 08` (Little-Endian) → `MSP = 0x20005000` (đỉnh 20KB SRAM), `Reset_Handler = 0x080001D5` (địa chỉ thật `0x080001D4`, bit 0 = 1 cho Thumb mode)!',
      refs: ['Joseph Yiu — The Definitive Guide to ARM Cortex-M3 and Cortex-M4 Processors (Ch. 2 & 5)', 'ARMv7-M Architecture Reference Manual']
    },
    'e2-l3': {
      concepts: [
        { title: 'Tại sao ghi `BSRR` lại an toàn tuyệt đối hơn `ODR |= (1<<5)`?', text: 'Lệnh `GPIOA->ODR |= (1<<5)` là thao tác 3 bước Read–Modify–Write: nếu 1 ngắt ISR cũng đổi chân `PA6` trên cùng port `GPIOA` đúng giữa chừng, lệnh ghi `ODR` của `main()` sẽ xóa mất thay đổi của `PA6`! Ngược lại, thanh ghi **`BSRR`** (16 bit thấp để Set, 16 bit cao để Reset) thực thi bằng 1 lệnh ghi duy nhất (`STR`) — **Atomic 100% ở cấp phần cứng**, không bao giờ đụng độ với ngắt!' },
        { title: 'Push-Pull vs Open-Drain trên thực tế', text: '**Push-Pull** có cả P-MOS và N-MOS đẩy mạnh 0V/3.3V (dùng cho SPI, UART TX, PWM, LED). **Open-Drain** chỉ có N-MOS kéo xuống 0V (muốn lên 1 phải nhờ trở kéo Pull-up bên ngoài) → bắt buộc dùng cho **I2C**, 1-Wire, và nút Reset dùng chung để 2 thiết bị kéo cùng lúc không bao giờ chập nguồn `VDD–GND`!' }
      ],
      workedExample: 'Bật chân `PA5` an toàn nguyên tử: `GPIOA->BSRR = (1U << 5);`. Tắt chân `PA5`: `GPIOA->BSRR = (1U << (5 + 16));` — 1 lệnh duy nhất, 0 Race Condition!',
      refs: ['ST AN4899 — STM32 GPIO Hardware Settings', 'STM32F4 Reference Manual (RM0090) — Chapter 8: GPIO']
    },
    'e2-l8': {
      concepts: [
        { title: 'Tính Điện trở Kéo lên I2C (`R_pullup`) Chính xác theo Bus Capacitance', text: 'Theo chuẩn **NXP UM10204**: giá trị tối thiểu giới hạn bởi dòng kéo tối đa 3mA (`R_min = (V_DD − 0.4V) / 3mA ≈ 1kΩ` ở 3.3V); giá trị tối đa giới hạn bởi thời gian sườn lên `t_r` (`R_max = t_r / (0.8473 × C_bus)`). Với Fast Mode `400 kHz` (`t_r_max = 300ns`), tải bus `C_bus = 100pF` → `R_max = 3.5 kΩ` → chọn **`2.2 kΩ`** (chọn 10kΩ sẽ làm sườn sóng cong tròn rớt dữ liệu ngay!).' },
        { title: 'Quy trình Cứu treo Bus I2C (Bus Hang Recovery — 9 xung SCL)', text: 'Nếu MCU đột ngột Reset đúng lúc Slave đang kéo chân `SDA` xuống 0, sau khi khởi động lại bus I2C bị khóa cứng (`BUSY` mãi mãi)! Giải pháp chuẩn công nghiệp: cấu hình tạm `SCL` làm GPIO Open-Drain, phát **9 xung Clock** để Slave đẩy nốt các bit thừa rồi nhả `SDA`, sau đó phát điều kiện `STOP` trước khi bật lại ngoại vi I2C!' }
      ],
      workedExample: 'Bus I2C 3.3V chạy `100 kHz` dài 15cm (`C_bus ≈ 60pF`) → chọn `4.7 kΩ`. Chạy `400 kHz` có 4 cảm biến (`C_bus ≈ 120pF`) → chọn `2.2 kΩ` (soi Oscilloscope thấy sườn lên vuông đẹp `< 300ns`).',
      refs: ['NXP UM10204 — I2C-bus Specification and User Manual (Official Standard)', 'TI SLVA689 — I2C Bus Pullup Resistor Calculation']
    },
    'e2-l10': {
      concepts: [
        { title: 'Cơ chế Trọng tài Không phá hủy (Non-Destructive Arbitration) của CAN Bus', text: 'Trên dây vi sai `CAN_H / CAN_L`, bit **`0` (Dominant)** áp đảo bit **`1` (Recessive)**. Khi 2 node phát cùng lúc, cả 2 vừa phát vừa nghe lại đường dây: ngay tại bit ID đầu tiên khác nhau, node nào phát `1` mà đọc lại thấy `0` sẽ lập tức lùi lại nghe (không mất 1 bit thời gian nào!), còn node có **ID nhỏ hơn thắng tuyệt đối**!' },
        { title: 'Tính Bit Timing (`Nominal Bit Time = 1 + Prop + Phase1 + Phase2`)', text: 'Một bit CAN thường chia thành `8..25` lượng tử thời gian (`TQ`), điểm lấy mẫu (**Sample Point**) chuẩn CIA/Automotive đặt ở **75% – 87.5%** độ dài bit để chịu được độ trễ truyền dây cáp dài và sai số thạch anh!' }
      ],
      workedExample: 'Cấu hình CAN 500 kbps từ `PCLK1 = 36 MHz`: chọn `Prescaler = 4` → `f_TQ = 9 MHz` (`18 TQ/bit`). Đặt `Sync = 1 TQ`, `BS1 = 14 TQ`, `BS2 = 3 TQ` → `Sample Point = (1+14)/18 = 83.3%` (chuẩn đẹp cho ô tô & công nghiệp!).',
      refs: ['Bosch CAN Specification 2.0 & ISO 11898-1 (CAN / CAN-FD)', 'TI SLLA270 — Controller Area Network Physical Layer Requirements']
    },
    'e5-l2': {
      concepts: [
        { title: 'Quy trình 5 bước Nhảy sạch từ Bootloader sang Application (`jump_to_app`)', text: '(1) Kiểm tra tính hợp lệ của App (đỉnh Stack nằm trong dải SRAM + khớp chữ ký CRC32/ECDSA); (2) Tắt toàn bộ ngắt (`__disable_irq()`), tắt `SysTick` (`SysTick->CTRL = 0`) và DeInit các ngoại vi/DMA đã bật trong Bootloader để tránh ngắt ma bắn vào App!; (3) Dịch bảng vector **`SCB->VTOR = APP_ADDR`** + `__DSB(); __ISB();`; (4) Nạp Stack mới `__set_MSP(app_sp)`; (5) Gọi con trỏ hàm `app_reset_handler()`!' },
        { title: 'Kiến trúc Dual-Bank / A-B Rollback chống Biến mạch thành cục gạch (Anti-Bricking)', text: 'Không bao giờ xóa bản App đang chạy trước khi tải & kiểm tra CRC xong bản mới vào vùng nhớ dự phòng (Slot B / Flash ngoài)! Chỉ khi bản mới khởi động lên và tự đánh dấu "Khỏe mạnh" (`Confirm`), Bootloader mới chốt chính thức; nếu lỗi treo Watchdog 3 lần, tự động quay ngược về bản cũ!' }
      ],
      workedExample: 'Phân vùng Flash 256KB STM32: `0x0800_0000..0x0800_7FFF` (32KB Bootloader) · `0x0800_8000..0x0802_3FFF` (112KB Slot A) · `0x0802_4000..0x0803_FFFF` (112KB Slot B).',
      refs: ['Interrupt by Memfault — Writing a Bootloader from Scratch on ARM Cortex-M', 'MCUboot Open-Source Secure Bootloader Architecture']
    }
  };

  Object.assign(coreDeepDiveMap, EXISTING_DEEP_DIVES);

  // Fallback deep engineering reference generator for any remaining lessons without a custom entry
  const STAGE_REFS = {
    E1: ['Horowitz & Hill — The Art of Electronics (3rd Ed.)', 'Barr Group — Embedded C Coding Standard', 'ISO/IEC 9899 (C11) & MISRA-C:2012'],
    E2: ['Joseph Yiu — The Definitive Guide to ARM Cortex-M3 and Cortex-M4', 'STM32 Reference Manual (RM0090 / RM0008) & ARMv7-M TRM', 'ST Application Notes (AN4013 Timer / AN4031 DMA / AN4899 GPIO)'],
    E3: ['Rick Hartley — PCB Stackup & Grounding Best Practices', 'Eric Bogatin — Signal and Power Integrity: Simplified', 'IPC-2221 / IPC-7351B & ST AN4488 (STM32 Hardware Getting Started)'],
    E4: ['Richard Barry — Mastering the FreeRTOS Real Time Kernel', 'Elecia White — Making Embedded Systems (O\'Reilly)', 'James Grenning — Test-Driven Development for Embedded C'],
    E5: ['Espressif ESP-IDF Official Programming Guide', 'Memfault Interrupt Blog — Cortex-M HardFault, Bootloader & OTA', 'ST AN4621 (Ultra-Low-Power) & IEC 60730 Functional Safety'],
    B2: ['Chris Simmonds — Mastering Embedded Linux Programming (Packt)', 'Robert Love — Linux Kernel Development & Linux Kernel Docs (kernel.org)', 'ISO 11898 (CAN-FD), ISO 14229 (UDS) & AUTOSAR Classic Architecture']
  };

  pages.coreDeepDives = coreDeepDiveMap;
  pages.stageReferences = STAGE_REFS;

  // =========================================================================
  // 3. +4 SỔ TAY LÝ THUYẾT CỐT LÕI (18 -> 22 SỔ TAY)
  // =========================================================================
  const EXTRA_HANDBOOKS = [
    {
      id: 'hb-19', stage: 'E1', badge: 'Nền tảng Cốt lõi',
      title: 'Sổ tay 19: Điện tử Tương tự & Số Cốt lõi (Op-Amp, CMOS, Bù 2, Fixed-Point & Linker Script)',
      summary: 'Tổng hợp 5 mảng gốc rễ mà kỹ sư tự học hay bỏ qua nhưng quyết định toàn bộ năng lực làm chủ phần cứng & firmware về sau.',
      lessonIds: ['e1-l11', 'e1-l12', 'e1-l13', 'e1-l14'],
      tableHeaders: ['Chủ đề cốt lõi', 'Quy tắc / Công thức vàng', 'Lỗi kinh điển cần tránh'],
      tableRows: [
        ['Op-Amp & Comparator', 'Nguồn đơn 3.3V dùng Rail-to-Rail (`MCP6002/OPA333`); so sánh dùng `LM393` + Hysteresis', 'Dùng `LM358` ở 3.3V bị cắt đỉnh 1.8V; để hở kênh Op-Amp thừa gây dao động'],
        ['CMOS & Mức Logic', '`P = α·C·V²·f`; ghép 3.3V → 5V dùng họ `74HCT` (`V_IH = 2.0V`), đồng bộ 2-FF', 'Nối chân 3.3V lái trực tiếp `74HC`/WS2812 (`V_IH = 3.5V`); để hở chân Input'],
        ['Bù 2 & Fixed-Point Q15', '`(uint32_t)(now - start) >= dt`; nhân Q15 `(int32_t)a*b >> 15` + Saturation', 'Tràn số có dấu (`int` UB); so sánh `int` âm với `unsigned int` bị ép lên 4.29 tỷ'],
        ['Linker `.ld` & Startup', '`Reset_Handler` copy `.data` (Flash→RAM), xóa `.bss` → `main()`; Flash = `text+data`', 'Quên `const` cho bảng LUT lớn gây tốn SRAM; khai báo mảng lớn trên Stack gây tràn']
      ]
    },
    {
      id: 'hb-20', stage: 'E2', badge: 'Lõi ARM Cortex-M',
      title: 'Sổ tay 20: Giải phẫu Sâu ARM Cortex-M (Flash Wait States, Cache, NVIC Stacking, PendSV & Atomic)',
      summary: 'Hiểu sâu phần cứng bên trong lõi ARM Cortex-M để viết driver tốc độ cao không rớt byte, không lỗi Cache và không bị Race Condition.',
      lessonIds: ['e2-l12', 'e2-l13', 'e2-l14', 'e2-l15', 'e4-l7', 'e4-l8'],
      tableHeaders: ['Cơ chế silicon', 'Bản chất hoạt động', 'Quy tắc áp dụng thực chiến'],
      tableRows: [
        ['Flash Wait States & Cache', 'Đặt `LATENCY` TRƯỚC khi tăng PLL; DMA đi thẳng SRAM bỏ qua D-Cache trên M7', 'Căn lề 32-byte + đặt DMA buffer vào vùng MPU Non-Cacheable (hoặc Clean/Invalidate)'],
        ['NVIC & Exception Stacking', 'Phần cứng tự cất 8 thanh ghi (`R0-R3,R12,LR,PC,xPSR`) trong 12 chu kỳ; Tail-Chaining 6 chu kỳ', 'Số Priority nhỏ = ưu tiên cao; dùng `Group 4` (100% Preemption); xóa cờ ngắt ở đầu ISR'],
        ['Advanced Timer PWM', 'Xuất xung bù `CH1/CH1N` kèm Dead-Time `BDTR.DTG` + chân cắt cứng `BKIN`', 'BẮT BUỘC bật `TIM1->BDTR |= MOE`; bật Preload `OCxPE` để đổi Duty không giật'],
        ['Circular DMA & SPSC', 'Ngắt `HT` + `TC` (Ping-Pong) hoặc `IDLE`; SPSC tách riêng `head` (ISR) & `tail` (Main)', 'Dùng `BASEPRI` (FreeRTOS) thay `__disable_irq()`; đặt `__DMB/__DSB/__ISB` đúng chỗ']
      ]
    },
    {
      id: 'hb-21', stage: 'E3', badge: 'Stackup 2-4-6-8L',
      title: 'Sổ tay 21: Toàn tập PCB Stackup 2 · 4 · 6 · 8 Lớp & 6 Quy tắc Phân bố Liên tầng (Rick Hartley)',
      summary: 'Bảng tra cấu trúc xếp lớp chuẩn công nghiệp (từ bo 2 lớp giá rẻ đến bo Linux SoM/DDR4 8 lớp) và nguyên lý kiểm soát đường dòng quay về.',
      lessonIds: ['e3-l5', 'e3-l11'],
      tableHeaders: ['Số lớp PCB', 'Cấu trúc xếp lớp khuyên dùng nhất', 'Phân bố dây & Quy tắc liên tầng bắt buộc'],
      tableRows: [
        ['2 Lớp (1.6mm)', '`L1: Sig+PWR` · `L2: Solid GND`', 'Giữ ≥ 95% dây ở Top; Bottom làm mặt GND đặc, dây nhảy dưới < 10mm'],
        ['4 Lớp (EMC #1)', '`L1: Sig+PWR` · `L2: GND` · `L3: GND` · `L4: Sig+PWR`', 'Cả 2 mặt ngoài bám sát GND (`0.1–0.2mm`); nhảy L1↔L4 cắm **Return Via GND** sát `< 1.5mm`'],
        ['6 Lớp (High-Speed)', '`L1: Sig` · `L2: GND` · `L3: Fast Sig` · `L4: PWR` · `L5: GND` · `L6: Sig`', 'L3 đi Stripline kín chống EMI; ép L4(PWR)–L5(GND) sát `0.1mm` tạo tụ phẳng GHz'],
        ['8 Lớp (DDR/SoM)', '`L1: Sig` · `L2: GND` · `L3: Sig(H)` · `L4: GND` · `L5: PWR` · `L6: Sig(V)` · `L7: GND` · `L8: Sig`', '0 cặp lớp Signal kề nhau; mọi lớp Signal sát GND; đối xứng 100% chống cong Reflow!']
      ]
    },
    {
      id: 'hb-22', stage: 'E3', badge: 'Vật lý SI & PI',
      title: 'Sổ tay 22: Bản chất Signal Integrity & Power Integrity (`f_knee`, `L_crit`, `Z_target`, `SRF` & PDN)',
      summary: 'Nền tảng vật lý điện từ học chuẩn Eric Bogatin giúp bạn thiết kế mạch đúng ngay từ bản rev 1.0 thay vì mò sửa lỗi.',
      lessonIds: ['e3-l9', 'e3-l10', 'e5-l6', 'e5-l7'],
      tableHeaders: ['Thông số vật lý', 'Công thức chuẩn quốc tế', 'Ứng dụng quyết định khi vẽ mạch'],
      tableRows: [
        ['Tần số gối `f_knee`', '`f_knee [GHz] = 0.5 / t_r [ns]`', 'Sườn lên 1ns chứa hài tới 500MHz → hạ GPIO Slew Rate khi không cần nhanh!'],
        ['Độ dài tới hạn `L_crit`', '`L_crit ≈ t_r × 2.5 cm/ns` (FR4)', 'Dây dài hơn `L_crit` phải đặt trở `22–33Ω` sát nguồn phát để triệt phản xạ `Γ`'],
        ['Trở kháng mục tiêu PDN', '`Z_target = (V_DD × %Ripple) / ΔI`', 'Dùng nhiều tụ CÙNG giá trị + 2 Via sát Pad (< 1mm) tránh đỉnh Anti-Resonance'],
        ['Công suất & Tuổi thọ Pin', '`I_avg = (I_act·t_act + I_slp·t_slp) / T`', 'Chọn LDO `I_q < 2µA`, đưa GPIO thừa sang `Analog`, bật `BOR 2.7V` + `IWDG`']
      ]
    }
  ];

  EXTRA_HANDBOOKS.forEach((hb) => {
    if (!ivKit.handbooks.some((x) => x.id === hb.id)) {
      ivKit.handbooks.push(hb);
    }
  });

  // =========================================================================
  // 4. +20 QUIZ CHUYÊN SÂU (120 -> 140 QUIZ)
  // =========================================================================
  const EXTRA_QUIZZES = [
    { id: 'q121', stage: 'E1', q: 'Vì sao dùng Op-Amp cổ điển LM358 cấp nguồn đơn 3.3V để khuếch đại tín hiệu đưa vào ADC STM32 0–3.3V thường bị cắt phẳng đỉnh tín hiệu ở khoảng ~1.8V?', opts: ['Do LM358 chỉ chạy được nguồn AC', 'Do LM358 KHÔNG phải Op-Amp Rail-to-Rail Output (ngõ ra tối đa chỉ đạt Vcc − 1.5V)', 'Do ADC STM32 bị quá tải dòng', 'Do LM358 không khuếch đại được tín hiệu DC'], ans: 1, exp: 'LM358 có tầng ngõ ra Darlington bị tụt áp ~1.5V dưới nguồn dương. Với hệ nguồn đơn 3.3V, bắt buộc chọn Op-Amp Rail-to-Rail Output như MCP6002, LMV358 hoặc OPA333!' },
    { id: 'q122', stage: 'E1', q: 'Để loại bỏ hiện tượng ngõ ra bộ so sánh (Comparator) bật/tắt liên hồi khi tín hiệu cảm biến có nhiễu nhẹ quanh ngưỡng 2.0V, ta phải thiết kế mạch như thế nào?', opts: ['Thêm hồi tiếp âm bằng điện trở 1kΩ', 'Thêm hồi tiếp DƯƠNG (Schmitt Trigger) tạo độ trễ 2 ngưỡng Hysteresis (V_TH > V_TL)', 'Tháo bỏ điện trở kéo lên ở ngõ ra', 'Nối tắt chân V+ với V−'], ans: 1, exp: 'Hồi tiếp dương từ ngõ ra về chân (+) tạo 2 ngưỡng chuyển mạch tách biệt (ngưỡng bật cao hơn ngưỡng tắt), giúp tín hiệu nhiễu nhỏ quanh ngưỡng không bao giờ làm rung ngõ ra!' },
    { id: 'q123', stage: 'E1', q: 'Khi nối chân ngõ ra 3.3V của STM32 điều khiển trực tiếp LED dải 5V (hoặc IC 74HC595 5V có V_IH = 0.7×5V = 3.5V), giải pháp đệm mức chuẩn nhất là gì?', opts: ['Nối thẳng không cần gì vì 3.3V gần bằng 3.5V', 'Dùng IC đệm họ 74HCT (như 74HCT125/74AHCT1G125) cấp nguồn 5V vì họ HCT có ngưỡng V_IH = 2.0V', 'Mắc thêm 1 điện trở 10kΩ nối tiếp', 'Giảm tần số xung nhịp xuống 1kHz'], ans: 1, exp: 'IC họ 74HCT có ngưỡng nhận mức 1 chuẩn TTL là V_IH = 2.0V (nhận cực chắc tín hiệu 3.3V) và đẩy ngõ ra lên đủ 5.0V sạch đẹp!' },
    { id: 'q124', stage: 'E1', q: 'Trong lệnh `arm-none-eabi-size firmware.elf` báo `text = 30000`, `data = 2000`, `bss = 8000`. Tổng dung lượng FLASH và tổng dung lượng SRAM tĩnh chiếm dụng lần lượt là:', opts: ['Flash = 30000 B · SRAM = 8000 B', 'Flash = 32000 B · SRAM = 10000 B', 'Flash = 40000 B · SRAM = 10000 B', 'Flash = 30000 B · SRAM = 10000 B'], ans: 1, exp: 'Vùng `.data` (biến toàn cục khởi tạo khác 0) phải lưu giá trị gốc trong Flash (LMA) rồi copy sang SRAM (VMA) khi khởi động → Flash = text + data = 32000 B; SRAM tĩnh = data + bss = 10000 B!' },
    { id: 'q125', stage: 'E1', q: 'Trong C, đoạn code `int a = -1; unsigned int b = 1; if (a < b) { ... }` cho kết quả điều kiện là gì và vì sao?', opts: ['TRUE vì -1 < 1', 'FALSE vì phép Usual Arithmetic Conversion ép ngầm `a` sang `unsigned int` thành 0xFFFFFFFF (4.29 tỷ > 1)', 'Lỗi biên dịch không chạy được', 'Phụ thuộc Little-Endian hay Big-Endian'], ans: 1, exp: 'Khi so sánh `int` với `unsigned int` cùng độ rộng, C ép số có dấu sang không dấu (`-1` biến thành `4294967295u`), khiến `a < b` thành FALSE — bẫy kinh điển của C!' },
    { id: 'q126', stage: 'E2', q: 'Khi nâng xung hệ thống STM32F4 lên 168MHz (nguồn 3.3V), thứ tự thao tác nào là BẮT BUỘC để chip không bị treo HardFault?', opts: ['Chuyển SYSCLK sang PLL 168MHz trước rồi mới tăng Flash Wait States lên 5 WS', 'Tăng Flash Wait States (`FLASH->ACR.LATENCY = 5WS`) TRƯỚC rồi mới chuyển SYSCLK sang PLL 168MHz', 'Không cần chỉnh Wait States vì Flash chạy nhanh hơn CPU', 'Chỉ cần tắt ngắt NVIC là đủ'], ans: 1, exp: 'Flash NOR chỉ đọc ổn định ~30MHz; nếu tăng CPU lên 168MHz trước khi đặt 5 Wait States, CPU đọc mã lệnh bị sai bit và nổ HardFault ngay lập tức!' },
    { id: 'q127', stage: 'E2', q: 'Trên STM32H7/F7 (Cortex-M7 có bật D-Cache), DMA đã ghi đầy dữ liệu mới vào mảng `rx_buf` trong SRAM nhưng CPU đọc ra vẫn thấy toàn số 0 cũ. Nguyên nhân & cách sửa chuẩn nhất là gì?', opts: ['Do DMA bị hỏng phần cứng', 'Do DMA ghi thẳng SRAM bỏ qua D-Cache → phải đặt `rx_buf` căn lề 32-byte vào vùng MPU Non-Cacheable hoặc gọi `SCB_InvalidateDCache_by_Addr()` sau DMA RX', 'Do quên từ khóa `volatile` trên `rx_buf`', 'Do tốc độ Baudrate quá thấp'], ans: 1, exp: '`volatile` không làm mất bản sao trong phần cứng D-Cache! Phải vô hiệu hóa Cache Line (Invalidate) hoặc đánh dấu vùng đệm DMA là Non-Cacheable trong MPU.' },
    { id: 'q128', stage: 'E2', q: 'Cơ chế **Tail-Chaining** trong bộ điều khiển ngắt NVIC của ARM Cortex-M mang lại lợi ích gì?', opts: ['Tự động nối 2 gói UART lại với nhau', 'Khi ngắt 1 vừa xong và có ngắt 2 đang chờ, chuyển thẳng sang ngắt 2 trong 6 chu kỳ mà không phải bung rồi lại cất 8 thanh ghi lên Stack', 'Tăng xung nhịp CPU lên gấp đôi khi vào ngắt', 'Tự động xóa cờ ngắt giúp lập trình viên'], ans: 1, exp: 'Thay vì mất 12 chu kỳ Unstack + 12 chu kỳ Restack (24 chu kỳ), Tail-Chaining giữ nguyên ngữ cảnh trên Stack và nhảy thẳng sang ISR thứ 2 chỉ mất 6 chu kỳ!' },
    { id: 'q129', stage: 'E2', q: 'Tại sao khi xuất xung PWM bổ sung (`CH1` và `CH1N`) từ `TIM1` để lái mạch cầu H động cơ công suất, bạn BẮT BUỘC phải cấu hình khoảng **Dead-Time** và bật bit **`MOE`**?', opts: ['Để tăng tần số PWM lên gấp đôi', 'Dead-Time ép cả 2 MOSFET cùng tắt trong tích tắc chống ngắn mạch nguồn (Shoot-Through), còn `MOE` là khóa an toàn bắt buộc bật trên Advanced Timer mới có xung ra chân', 'Chỉ dùng để tiết kiệm RAM', 'Để đảo chiều quay động cơ'], ans: 1, exp: 'Không có Dead-Time, 2 MOSFET trên/dưới cùng dẫn lúc chuyển mạch làm nối tắt nguồn công suất gây nổ cầu H; thiếu bit `TIM1->BDTR.MOE` thì ngõ ra TIM1/TIM8 luôn bị khóa im lìm!' },
    { id: 'q130', stage: 'E2', q: 'Trong mô hình thu dữ liệu ADC tốc độ cao không rớt mẫu bằng **Circular DMA (Ping-Pong)**, CPU nên xử lý từng nửa bộ đệm tại thời điểm nào?', opts: ['Chỉ xử lý sau khi dừng hẳn DMA', 'Xử lý nửa đầu `[0..N-1]` ngay khi có ngắt Half-Transfer (`HT`) và xử lý nửa sau `[N..2N-1]` ngay khi có ngắt Transfer-Complete (`TC`)', 'Đọc từng mẫu trong vòng `while(1)` bằng Polling', 'Tắt toàn bộ ngắt rồi mới đọc DMA'], ans: 1, exp: 'Nhờ ngắt HT và TC, DMA ghi liên tục không dừng vào nửa mảng này trong khi CPU song song xử lý nửa mảng kia → 0% mất mẫu!' },
    { id: 'q131', stage: 'E3', q: 'Theo định luật Signal Integrity của Eric Bogatin, yếu tố nào quyết định băng thông nhiễu cao tần (`f_knee = 0.5 / t_r`) của một tín hiệu số trên PCB?', opts: ['Tần số lặp lại (Clock frequency)', 'Thời gian chuyển cạnh sườn lên/xuống (`Rise Time t_r`)', 'Điện trở kéo lên I2C', 'Màu sắc lớp sơn phủ Solder Mask'], ans: 1, exp: 'Một xung 1 MHz nhưng có sườn lên sắc `t_r = 1 ns` vẫn chứa năng lượng hài cực mạnh tới `f_knee = 500 MHz`, dễ gây Ringing và trượt kiểm định EMC!' },
    { id: 'q132', stage: 'E3', q: 'Trong thiết kế Power Integrity (PDN), vì sao việc ghép song song lung tung 3 tụ `10µF + 100nF + 1nF` đôi khi làm nhiễu nguồn TỆ HƠN so với dùng nhiều tụ cùng giá trị (ví dụ 3× `100nF` vỏ nhỏ 0402/0603)?', opts: ['Vì 3 tụ khác giá trị không hàn chung được', 'Vì trên điểm cộng hưởng SRF của tụ lớn, nó biến thành cuộn cảm và cộng hưởng song song với tụ nhỏ tạo đỉnh trở kháng cao (Anti-Resonance)!', 'Vì tụ 1nF làm chập nguồn DC', 'Vì phần mềm EDA không cho phép đặt tụ 1nF'], ans: 1, exp: 'Ở tần số giữa `SRF(100nF)` và `SRF(1nF)`, tụ 100nF mang tính cảm kháng còn tụ 1nF mang tính dung kháng → tạo đỉnh Anti-Resonance làm vọt trở kháng PDN!' },
    { id: 'q133', stage: 'E3', q: 'Trong cấu trúc PCB 4 lớp chuẩn EMC của **Rick Hartley** (`L1: Sig+PWR / L2: Solid GND / L3: Solid GND / L4: Sig+PWR`), khi một đường tín hiệu tốc độ cao chuyển từ L1 xuống L4 qua Via, ta BẮT BUỘC làm gì ngay sát lỗ Via đó?', opts: ['Cắt 1 lỗ rãnh quanh Via', 'Đặt thêm 1 lỗ **Return Via nối L2 GND ↔ L3 GND** cách Via tín hiệu `< 1.5mm`', 'Đổi góc dây thành 90°', 'Không cần làm gì vì GND tự truyền qua không khí'], ans: 1, exp: 'Dòng quay về ở L1 bám trên mặt L2, còn ở L4 bám trên mặt L3. Lỗ Return Via GND sát cạnh tạo cầu nối ngắn nhất cho dòng cao tần chuyển từ L2 sang L3, tránh tạo vòng ăng-ten EMI!' },
    { id: 'q134', stage: 'E3', q: 'Giữa 2 cấu trúc PCB **6 lớp** dưới đây, cấu trúc nào được khuyên dùng hơn cho bo High-Speed / chống nhiễu EMI và TẠI SAO?\n(A) `Sig / GND / Fast Sig / PWR / GND / Sig`\n(B) `Sig / GND / Sig / Sig / PWR / Sig`', opts: ['(B) vì có tới 4 lớp Signal nên đi dây sướng hơn', '(A) vì KHÔNG có 2 lớp Signal nào kề nhau (tránh Broadside Crosstalk), L3 đi Stripline kín chống EMI, và cặp L4(PWR)–L5(GND) ép sát tạo tụ phẳng PDN!', 'Cả 2 giống hệt nhau về mặt EMI', '(B) tốt hơn vì chỉ cần 1 mặt GND'], ans: 1, exp: 'Cấu trúc (B) cũ khiến L3 & L4 kề nhau gây nhiễu xuyên âm diện rộng (Broadside Crosstalk) và L4 tham chiếu mặt PWR kém sạch. Cấu trúc (A) có 2 mặt GND che chắn, L3 Stripline hoàn hảo và cặp PWR-GND ép sát!' },
    { id: 'q135', stage: 'E3', q: 'Trong cấu trúc PCB **8 lớp** chuẩn vàng cho bo Linux SoM / DDR3-4 (`L1:Sig / L2:GND / L3:Sig(H) / L4:GND / L5:PWR / L6:Sig(V) / L7:GND / L8:Sig`), vì sao độ dày đồng & Prepreg nửa trên (`L1–L4`) PHẢI đối xứng với nửa dưới (`L5–L8`)?', opts: ['Để nhìn bản vẽ cho đẹp mắt', 'Để tránh lệch ứng suất nhiệt làm **cong vênh bo mạch (Bow & Twist)** khi qua lò hàn Reflow 250°C gây hở chân chip BGA!', 'Để giảm một nửa chi phí mua linh kiện', 'Để tăng trở kháng lên 200Ω'], ans: 1, exp: 'Nếu phân bố đồng và độ dày điện môi trên–dưới mất đối xứng, độ giãn nở nhiệt khác nhau sẽ làm bo PCB cong vênh sau lò Reflow (đặc biệt nguy hiểm với chip BGA pitch 0.5–0.8mm)!' },
    { id: 'q136', stage: 'E4', q: 'Trong nhân FreeRTOS trên ARM Cortex-M, tại sao ngắt **`PendSV`** (thực hiện Context Switch) luôn được cấu hình ở mức ưu tiên **THẤP NHẤT**?', opts: ['Vì PendSV không quan trọng bằng LED nhấp nháy', 'Để việc chuyển đổi ngữ cảnh Task chỉ xảy ra sau khi TẤT CẢ các ngắt phần cứng (UART/SPI/Motor) đã chạy xong, không bao giờ cắt ngang ISR phần cứng!', 'Vì phần cứng không cho phép đặt PendSV ưu tiên cao', 'Để tiết kiệm bộ nhớ Flash'], ans: 1, exp: 'Đặt PendSV ở mức ưu tiên thấp nhất đảm bảo độ trễ đáp ứng các ngắt phần cứng thời gian thực không bị ảnh hưởng và tránh lỗi chuyển ngữ cảnh khi đang ở giữa ISR lồng nhau!' },
    { id: 'q137', stage: 'E4', q: 'Một vòng đệm tròn **SPSC (Single-Producer Single-Consumer)** giữa ngắt UART ISR (chỉ ghi `head`) và Main Loop (chỉ ghi `tail`) dùng kích thước lũy thừa của 2. Thứ tự nào trong hàm Push là BẮT BUỘC?', opts: ['Tăng `head++` trước rồi mới ghi dữ liệu vào `buf[idx]`', 'Ghi dữ liệu vào `buf[idx]` trước → đặt Memory Barrier (`__DMB()`) → sau đó mới cập nhật `head = h + 1`', 'Không quan trọng thứ tự miễn là có `volatile`', 'Phải dùng `malloc()` cấp phát từng byte'], ans: 1, exp: 'Nếu tăng `head` trước khi ghi xong `buf[idx]`, Consumer đọc ngay lúc đó sẽ lấy phải byte rác chưa kịp ghi! Memory Barrier ngăn cả Compiler và CPU đảo thứ tự 2 lệnh ghi này.' },
    { id: 'q138', stage: 'E4', q: 'Trong bộ điều khiển PID thực tế, kỹ thuật **Derivative-on-Measurement** (`-Kd · dy/dt` thay vì `+Kd · de/dt`) giải quyết triệt để lỗi gì?', opts: ['Lỗi tràn bộ nhớ Stack', 'Lỗi **Derivative Kick**: tránh xung đầu ra giật vọt lên đột biến mỗi khi người dùng thay đổi giá trị đặt Setpoint!', 'Lỗi sai số tĩnh bằng 0', 'Lỗi không đọc được cảm biến I2C'], ans: 1, exp: 'Khi Setpoint đổi bậc thang, `de/dt` nhảy lên cực lớn làm giật tung động cơ/van; trong khi giá trị đo `y` đổi liên tục nên lấy đạo hàm trên `-dy/dt` giữ nguyên tác dụng hãm phanh mà triệt tiêu 100% Derivative Kick!' },
    { id: 'q139', stage: 'E5', q: 'Một mạch cảm biến STM32 chạy pin đã vào Stop Mode (`2 µA`), nhưng kẹp đồng hồ đo thực tế cả mạch vẫn ăn tới **`5.2 mA`**. Thủ phạm phổ biến nhất trên phần cứng là gì?', opts: ['Do dây đồng PCB quá to', 'Do dùng LDO cổ điển như **AMS1117** có dòng tĩnh `I_q ≈ 5 mA` (ăn gấp 2.500 lần MCU ngủ!)', 'Do dùng tụ gốm X7R thay vì C0G', 'Do chưa bật CRC32'], ans: 1, exp: 'AMS1117 có Quiescent Current tận 5–10mA! Mạch chạy pin bắt buộc dùng LDO/Buck siêu thấp `I_q < 2µA` (MCP1700, TPS7A02, TPS62840) và đưa GPIO thừa sang chế độ Analog!' },
    { id: 'q140', stage: 'B2', q: 'Trong chuẩn chẩn đoán ô tô **UDS (ISO 14229)**, khi máy test gửi yêu cầu xóa Flash (`31 01 FF 00`) và ECU trả về khung **`7F 31 78`**, ý nghĩa chính xác là gì?', opts: ['ECU đã bị cháy Flash', 'Sai mật khẩu SecurityAccess (`0x27`)', 'Negative Response `0x78` = **ResponsePending** — ECU đã nhận lệnh và đang xóa Flash, máy test hãy tiếp tục chờ phản hồi thật!', 'Đường dây CAN bị đứt trở 120Ω'], ans: 2, exp: 'NRC `0x78` (`RequestCorrectlyReceived-ResponsePending`) không phải lỗi hỏng; nó báo máy chẩn đoán gia hạn thời gian chờ (`P2*`) trong lúc ECU xử lý tác vụ lâu như xóa Flash!' }
  ];

  EXTRA_QUIZZES.forEach((q) => {
    if (!data.quizBank.some((x) => x.id === q.id)) {
      data.quizBank.push(q);
    }
  });

  // =========================================================================
  // 5. +10 CÂU HỎI PHỎNG VẤN CHUYÊN SÂU (60 -> 70 CÂU PHỎNG VẤN)
  // =========================================================================
  const EXTRA_INTERVIEWS = [
    {
      id: 'iv-61', cat: 'PCB', level: 'Mid/Senior',
      q: 'So sánh 2 kiểu Stackup PCB 4 lớp phổ biến nhất: `Sig/GND/PWR/Sig` vs `Sig+PWR/GND/GND/Sig+PWR` (Rick Hartley). Khi nào chọn kiểu nào?',
      answer: '1) **`Sig+PWR / GND / GND / Sig+PWR` (Khuyên dùng cho EMC/RF/High-Speed):** Cả L1 và L4 đều bám sát 2 mặt GND đặc L2–L3 (`0.1–0.2mm`), lõi Core dày ở giữa tách nhiễu 2 mặt cực tốt; chuyển tầng L1↔L4 chỉ cần cắm 1 **Return Via GND** sát cạnh. Nhược: phải đi nguồn bằng đồng bản rộng (Pour) trên L1/L4.\n2) **`Sig / GND / PWR / Sig` (Phổ thông cho mạch nhiều nguồn/dòng cao):** Tiện cấp nguồn qua mặt L3, nhưng L4 bám theo mặt PWR (có thể bị cắt nhiều đảo nguồn) và L2–L3 cách nhau tận ~1.1mm Core nên tụ phẳng PDN rất yếu → chỉ nên đi tín hiệu chậm trên L4 và đặt tụ Stitching `100nF` gần Via chuyển tầng!',
      followUp: 'Nếu chuyển lên 6 lớp và 8 lớp thì bố trí sao? → 6L: `Sig/GND/FastSig/PWR/GND/Sig` (L3 Stripline, L4-L5 ép sát); 8L: `Sig/GND/Sig(H)/GND/PWR/Sig(V)/GND/Sig` (0 cặp Signal kề nhau, mọi Signal sát GND, đối xứng hoàn toàn!).'
    },
    {
      id: 'iv-62', cat: 'PCB', level: 'Senior',
      q: 'Giải thích bản chất vật lý: Tại sao 1 đường tín hiệu tốc độ cao chuyển từ Lớp 1 xuống Lớp 6 trên bo 8 lớp lại cần lỗ **Return Via GND** đặt sát ngay cạnh?',
      answer: 'Theo định luật Maxwell, năng lượng sóng điện từ chạy trong điện môi giữa dây tín hiệu và mặt GND tham chiếu liền kề; dòng điện cao tần quay về chạy tập trung ngay sát bên dưới đường dây (nơi có độ tự cảm vòng nhỏ nhất). Trên L1 dòng về chạy ở mặt L2(GND); khi dây nhảy qua Via xuống L6, dòng về buộc phải chạy ở mặt L7(GND). Nếu KHÔNG có Return Via nối trực tiếp L2↔L7 ngay cạnh (`< 1.5mm`), dòng cao tần phải đi vòng thật xa tìm lỗ GND gần nhất → tạo vòng lặp diện tích lớn (ăng-ten phát xạ EMI) và gây gián đoạn trở kháng phản xạ tín hiệu!',
      followUp: 'Nếu chuyển tầng từ mặt tham chiếu GND sang mặt tham chiếu PWR thì sao? → Không nối Via trực tiếp được (chập nguồn!) mà phải đặt **tụ Stitching `100nF` (0402/0603)** nối PWR–GND ngay sát Via chuyển tầng để làm cầu dẫn dòng cao tần!'
    },
    {
      id: 'iv-63', cat: 'PCB', level: 'Mid/Senior',
      q: 'Định luật `f_knee = 0.5 / t_r` nói lên điều gì? Một mạch SPI chỉ chạy 2 MHz có thể trượt kiểm định EMC ở tần số 300 MHz không?',
      answer: 'HOÀN TOÀN CÓ THỂ! Băng thông hài của sóng vuông phụ thuộc vào **thời gian chuyển sườn (`t_r`)**, không phải tần số xung nhịp cơ bản. Nếu chân GPIO STM32 cấu hình `VERY_HIGH_SPEED` cho `t_r ≈ 1.5 ns`, tín hiệu SPI 2 MHz vẫn mang năng lượng hài rất mạnh lên tới `f_knee = 0.5 / 1.5ns = 333 MHz`! Cách giải quyết kép: (1) Hạ GPIO Slew Rate trong Firmware xuống `LOW/MEDIUM`; (2) Gắn trở nối tiếp `22–33Ω` sát chân phát.',
      followUp: 'Độ dài tới hạn `L_crit` trên nhựa FR4 được ước lượng thế nào? → `L_crit ≈ t_r × v / 6 ≈ t_r [ns] × 2.5 cm` (với `t_r = 1ns` thì dây dài quá `2.5 cm` đã phải coi là Transmission Line!).'
    },
    {
      id: 'iv-64', cat: 'PCB', level: 'Senior',
      q: 'Anti-Resonance trong thiết kế tụ lọc nguồn (PDN) là gì và cách tránh trên bo mạch hiện đại?',
      answer: 'Mỗi tụ gốm thực tế có tần số tự cộng hưởng `SRF = 1/(2π√(LC))` — vượt qua `SRF` nó biến thành cuộn cảm. Khi ghép song song 2 tụ lệch giá trị xa nhau (như `100nF` và `1nF`), ở vùng tần số giữa 2 điểm SRF, con `100nF` đóng vai cuộn cảm còn con `1nF` đóng vai tụ điện → tạo mạch cộng hưởng LC song song (**Anti-Resonance**) đẩy trở kháng nguồn `|Z_PDN|` vọt lên đỉnh nhọn! Cách tránh hiện đại: dùng **nhiều tụ cùng giá trị & vỏ nhỏ** (`0402/0603` giảm `ESL`), cắm **2 Via ngắn sát Pad**, và ép cặp mặt `PWR–GND` cách nhau `≤ 0.1mm` trên bo 6–8 lớp.',
      followUp: 'Độ tự cảm của bản thân con tụ 0402 (`~0.5nH`) so với đường dây + Via nối nó xuống GND cái nào lớn hơn? → Đường dây + Via (`2–6nH`) thường lớn hơn gấp 4–10 lần, nên tối ưu vị trí Via sát Pad quan trọng hơn nhiều!'
    },
    {
      id: 'iv-65', cat: 'C / Hardware', level: 'Junior/Mid',
      q: 'Trình bày chính xác toàn bộ những gì diễn ra trên ARM Cortex-M từ lúc cấp nguồn 3.3V cho đến câu lệnh đầu tiên trong hàm `main()`!',
      answer: '1) Phần cứng kiểm tra chân `BOOT0` để ánh xạ đầu Flash (`0x0800_0000`) vào địa chỉ `0x0000_0000`.\n2) Lõi CPU tự động đọc 4 byte tại `0x0000_0000` nạp vào con trỏ ngăn xếp `MSP` (`_estack`).\n3) CPU đọc 4 byte tại `0x0000_0004` nạp vào thanh ghi `PC` và nhảy vào **`Reset_Handler`** (Startup file).\n4) `Reset_Handler` thực hiện: (a) **Copy vùng `.data`** từ địa chỉ lưu Flash (`LMA: _sidata`) sang SRAM (`VMA: _sdata.._edata`); (b) **Xóa vùng `.bss`** về 0 (`_sbss.._ebss`); (c) Gọi `SystemInit()` cấu hình FPU/Clock cơ bản; (d) Gọi `__libc_init_array()` (khởi tạo constructor C++); (e) Gọi **`main()`**!',
      followUp: 'Nếu `Reset_Handler` quên copy `.data` thì biến toàn cục `int x = 10;` sẽ có giá trị gì trong `main()`? → Chứa toàn dữ liệu rác ngẫu nhiên của SRAM lúc mới bật điện!'
    },
    {
      id: 'iv-66', cat: 'MCU', level: 'Mid/Senior',
      q: 'Giải thích lỗi **Cache Coherency** khi dùng DMA trên ARM Cortex-M7 (STM32F7/H7) và nêu 2 cách xử lý chuẩn công nghiệp.',
      answer: 'Lõi Cortex-M7 có **D-Cache** nằm giữa CPU và SRAM, nhưng bộ điều khiển **DMA đọc/ghi thẳng vào SRAM bỏ qua D-Cache**! Hệ quả: (1) Khi DMA RX ghi dữ liệu mới vào SRAM, CPU vẫn đọc phải dữ liệu cũ trong D-Cache; (2) Khi CPU ghi dữ liệu gửi TX vào D-Cache (Write-Back), DMA đọc SRAM lại lấy dữ liệu cũ! **2 cách sửa chuẩn:**\n- **Cách 1 (Sạch nhất):** Dùng **MPU** cấu hình 1 vùng SRAM riêng làm **Non-Cacheable / Shareable** rồi đặt mọi DMA buffer vào vùng đó bằng `__attribute__((section(".dma_buf")))`.\n- **Cách 2 (Cache Maintenance):** Căn lề mọi DMA buffer theo 32-byte (`aligned(32)`), gọi `SCB_CleanDCache_by_Addr()` trước DMA TX và `SCB_InvalidateDCache_by_Addr()` sau DMA RX.',
      followUp: 'Tại sao bộ đệm phải căn lề 32-byte khi dùng `SCB_InvalidateDCache_by_Addr()`? → Vì kích thước 1 Cache Line trên Cortex-M7 là 32 byte; nếu biến khác nằm chung dòng 32-byte đó, thao tác Invalidate sẽ xóa mất thay đổi chưa lưu của biến kia!'
    },
    {
      id: 'iv-67', cat: 'RTOS', level: 'Mid/Senior',
      q: 'Phân biệt `MSP` và `PSP`, và giải thích cách `PendSV` thực hiện Context Switch trong FreeRTOS trên ARM Cortex-M!',
      answer: '**MSP (Main Stack Pointer)** dành cho `Reset_Handler`, `main()` và mọi hàm ngắt (Handler Mode). **PSP (Process Stack Pointer)** dành riêng cho các Task của RTOS (Thread Mode) — mỗi Task sở hữu một vùng Stack riêng lưu trong `TCB.pxTopOfStack`.\nKhi chuyển Task: `SysTick` (hoặc API RTOS) chỉ bật cờ chờ ngắt **`PendSV`** (ưu tiên thấp nhất = 15). Khi mọi ngắt phần cứng đã xong, `PendSV` chạy: phần cứng đã tự đẩy `R0–R3, R12, LR, PC, xPSR` vào `PSP` cũ → mã Assembly `PendSV` cất nốt `R4–R11`, lưu `PSP` cũ vào TCB cũ → gọi `vTaskSwitchContext()` chọn Task mới → lấy `PSP` từ TCB mới, nạp `R4–R11`, cập nhật thanh ghi `PSP` rồi thoát bằng `EXC_RETURN = 0xFFFFFFFD` để phần cứng bung 8 thanh ghi còn lại cho Task mới chạy tiếp!',
      followUp: 'Nếu Task có dùng phép tính `float` (FPU Cortex-M4F) thì Context Switch khác gì? → Phải cất/nạp thêm 16 thanh ghi `S16–S31` (kiểm tra bit 4 của `EXC_RETURN` để biết Task có dùng FPU không nhờ Lazy Stacking!).'
    },
    {
      id: 'iv-68', cat: 'Hardware / Power', level: 'Mid',
      q: 'Bạn thiết kế 1 thiết bị cảm biến IoT chạy pin 2 năm. Hãy liệt kê 5 nguyên nhân khiến dòng ngủ thực tế đo được cao gấp trăm lần thông số Datasheet của MCU!',
      answer: '1) **LDO tuyến tính `I_q` cao** (vd AMS1117 ăn 5mA thay vì dùng MCP1700/TPS7A02 ăn < 2µA).\n2) **Chân GPIO không dùng để Floating Digital Input** → phải cấu hình toàn bộ sang `GPIO_MODE_ANALOG`.\n3) **Cầu phân áp đo áp pin hoặc trở Pull-up/Pull-down bị kéo ngược mức** khi ngủ → phải cắt nguồn bằng MOSFET khi không đo.\n4) **IC ngoại vi (Flash SPI, cảm biến, LED, IC nạp USB-UART)** không tắt nguồn / chưa vào lệnh Deep Power-Down.\n5) **Quên rút mạch nạp ST-Link/J-Link** lúc đo dòng (rò qua chân SWDIO/SWCLK/NRST).',
      followUp: 'Làm sao bảo vệ Flash khỏi hỏng dữ liệu khi pin cạn dần sau 2 năm? → Bật **BOR (Brown-Out Reset)** ở ngưỡng 2.7V trong Option Bytes để phần cứng khóa Reset ngay khi áp tụt!'
    },
    {
      id: 'iv-69', cat: 'Linux', level: 'Mid/Senior',
      q: 'Trong Embedded Linux, phân biệt `kmalloc()`, `vmalloc()` và `dma_alloc_coherent()`. Tại sao User-Space không thể đọc thẳng địa chỉ thanh ghi vật lý?',
      answer: 'Do bộ **MMU** bảo vệ không gian bộ nhớ ảo của từng tiến trình User-Space (chạm địa chỉ vật lý sẽ bị Kernel bắn `SIGSEGV`). Trong Kernel Driver:\n- **`kmalloc()`**: cấp phát bộ nhớ **liên tục cả ảo lẫn vật lý**, tốc độ rất nhanh, dùng cho cấu trúc dữ liệu nhỏ & DMA.\n- **`vmalloc()`**: chỉ liên tục về địa chỉ ảo (vật lý phân mảnh từng trang 4KB), cấp được vùng lớn nhưng không dùng cho DMA đơn giản.\n- **`dma_alloc_coherent()`**: cấp vùng vật lý liên tục **đã tắt Cache/đồng bộ sẵn**, trả về cả địa chỉ ảo CPU lẫn địa chỉ bus `dma_addr_t` cho phần cứng DMA!',
      followUp: 'Làm sao cho ứng dụng User-Space đọc dữ liệu 60fps từ Camera Driver mà không tốn CPU copy? → Cài đặt `mmap()` (hoặc `DMA-BUF`) ánh xạ thẳng vùng nhớ vật lý lên User-Space (Zero-Copy)!'
    },
    {
      id: 'iv-70', cat: 'Automotive', level: 'Mid/Senior',
      q: 'Mô tả luồng giao tiếp chuẩn **UDS (ISO 14229)** + **ISO-TP (ISO 15765-2)** để cập nhật Firmware (Flash Reprogramming) cho một ECU ô tô qua CAN Bus.',
      answer: '1) **ISO-TP** đứng dưới để cắt ghép gói lớn tới 4095 byte qua khung CAN 8 byte bằng 4 khung: `SF (0x0_)`, `FF (0x1_)`, `FC (0x30)` và `CF (0x2_)`.\n2) **Chuỗi UDS Reprogramming:**\n- `0x10 02` (vào Programming Session) → `0x50 02`\n- `0x27 01 / 0x27 02` (SecurityAccess Seed-Key mở khóa) → `0x67`\n- `0x31 01 FF 00` (RoutineControl xóa Flash — chấp nhận `7F 31 78 ResponsePending` lúc chờ xóa!)\n- `0x34` (RequestDownload gửi địa chỉ & dung lượng) → `0x36` (TransferData bơm từng block có số thứ tự) → `0x37` (RequestTransferExit)\n- `0x31` (kiểm tra chữ ký CRC/ECDSA) → `0x11 01` (ECU Hard Reset sang Firmware mới!).',
      followUp: 'Trong lúc phiên kéo dài, làm sao ECU không bị tự thoát về Default Session? → Gửi định kỳ dịch vụ `0x3E 80` (TesterPresent có bật bit Suppress Positive Response)!'
    }
  ];

  EXTRA_INTERVIEWS.forEach((iq) => {
    if (!ivKit.questions.some((x) => x.id === iq.id)) {
      ivKit.questions.push(iq);
    }
  });
})();
