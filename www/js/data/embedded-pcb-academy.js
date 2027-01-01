window.LexiApp = window.LexiApp || {};

/* Học viện Thiết kế Phần cứng & Mạch PCB Chuyên sâu Toàn diện (v27):
 * - 12 Cấp độ Lý thuyết Trọng tâm từ Cơ bản -> Chuyên gia kèm 12 Hình vẽ SVG Kỹ thuật (ĐÚNG vs SAI & Giải thích TẠI SAO!)
 *   (Schematic -> Chọn linh kiện/BOM -> Tạo Footprint IPC-7351 -> Placement chống lỗi thực tế -> Luật DRC/Creepage
 *    -> Mạch Nguồn LDO/Buck -> Mạch Số/Logic & Termination -> Mạch Analog/Kelvin -> Mạch RF/Ăng-ten 50Ω
 *    -> Chống nhiễu EMI/EMC toàn diện -> Stackup 4-6 lớp & High-Speed -> DFM/Gerber & Bring-up 4 bước)
 * - Hướng dẫn & So sánh 4 phần mềm EDA hàng đầu: EasyEDA · KiCad · Altium Designer · Cadence OrCAD/Allegro
 * - Checklist 26 điểm DFM/EMC trước khi đặt xưởng
 * - Bổ sung +20 Quiz PCB/EMC/RF/Footprint (tổng 120 câu Quiz) & +12 Phỏng vấn Phần cứng (tổng 60 câu Phỏng vấn)
 */
(function () {
  const PCB_ACADEMY = {
    title: 'Học viện Thiết kế Phần cứng & Mạch PCB Chuyên sâu (12 Cấp độ)',
    subtitle: 'Từ số 0 đến làm chủ toàn bộ quy trình thực chiến: Chọn đúng linh kiện · Tạo Footprint chuẩn · Bố trí tránh lỗi thật · Mạch Nguồn · Mạch Số/Logic · Analog · RF 50Ω · Chống nhiễu EMI/EMC trên EasyEDA · KiCad · Altium · Cadence.',

    levels: [
      {
        id: 'pcb-l1',
        num: 1,
        tier: 'Cơ bản',
        badge: 'Cấp 1 · Tư duy & Schematic',
        title: 'Quy trình 7 bước xây dựng mạch hoàn chỉnh & Vẽ Schematic chuẩn kỹ sư (0 lỗi ERC)',
        whyTitle: 'Tại sao vẽ Schematic sạch, phân khối Trái → Phải là "bảo hiểm" tránh 90% lỗi cháy mạch?',
        whyText: 'Sơ đồ nguyên lý không phải để "nối cho đủ dây" mà là tài liệu kỹ thuật sống để bạn và đồng đội kiểm lỗi trước khi đặt xưởng. Luôn bố trí luồng tín hiệu **Trái → Phải** (Nguồn/Đầu vào → Vi điều khiển/Logic → Ngoại vi/Công suất), ký hiệu **Nguồn dương (+3V3/+5V/+12V) hướng LÊN**, **GND hướng XUỐNG**, chia khung nét đứt từng khối chức năng, đặt Net Label có quy tắc (`UART1_MCU_TX`, `nRST`, `SPI1_SCK`) và không bao giờ tạo ngã tư 4 dây giao nhau.',
        svgCaption: 'Hình 1: Quy trình 7 bước tạo mạch hoàn chỉnh & So sánh Schematic ĐÚNG (phân khối Trái→Phải, Net rõ) vs SAI (nối dây rối khó bắt lỗi).',
        svg: `<svg viewBox="0 0 760 275" class="pcb-svg" role="img" aria-label="Quy trình 7 bước và Schematic đúng vs sai">
  <rect x="0" y="0" width="760" height="275" rx="12" fill="#0f172a"/>
  <text x="20" y="26" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">QUY TRÌNH 7 BƯỚC TẠO MẠCH PCB HOÀN CHỈNH (EASYEDA · KICAD · ALTIUM · CADENCE)</text>
  <g font-family="sans-serif" font-size="10.5" font-weight="700" text-anchor="middle">
    <rect x="18" y="38" width="94" height="36" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="65" y="53" fill="#fff">1. Chọn IC/BOM</text><text x="65" y="67" fill="#bfdbfe" font-size="9">Datasheet/LCSC</text>
    <path d="M112 56 L124 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="124" y="38" width="94" height="36" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="171" y="53" fill="#fff">2. Schematic</text><text x="171" y="67" fill="#bfdbfe" font-size="9">Phân khối + ERC</text>
    <path d="M218 56 L230 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="230" y="38" width="94" height="36" rx="6" fill="#0e7490" stroke="#22d3ee"/><text x="277" y="53" fill="#fff">3. Footprint</text><text x="277" y="67" fill="#cffafe" font-size="9">IPC-7351 + 3D</text>
    <path d="M324 56 L336 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="336" y="38" width="94" height="36" rx="6" fill="#0e7490" stroke="#22d3ee"/><text x="383" y="53" fill="#fff">4. Placement</text><text x="383" y="67" fill="#cffafe" font-size="9">70% chất lượng!</text>
    <path d="M430 56 L442 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="442" y="38" width="94" height="36" rx="6" fill="#065f46" stroke="#34d399"/><text x="489" y="53" fill="#fff">5. DRC &amp; Route</text><text x="489" y="67" fill="#d1fae5" font-size="9">EMC · RF · Diff</text>
    <path d="M536 56 L548 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="548" y="38" width="94" height="36" rx="6" fill="#92400e" stroke="#fbbf24"/><text x="595" y="53" fill="#fff">6. DFM / Gerber</text><text x="595" y="67" fill="#fef3c7" font-size="9">BOM · CPL · 3D</text>
    <path d="M642 56 L654 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="654" y="38" width="88" height="36" rx="6" fill="#4c1d95" stroke="#a78bfa"/><text x="698" y="53" fill="#fff">7. Bring-up</text><text x="698" y="67" fill="#ede9fe" font-size="9">Đo kiểm 4 bước</text>
  </g>
  <rect x="18" y="92" width="356" height="168" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="32" y="114" fill="#4ade80" font-size="11.5" font-weight="700" font-family="sans-serif">✓ ĐÚNG: Chảy Trái → Phải, chia khối, +3V3 lên / GND xuống</text>
  <rect x="34" y="130" width="88" height="72" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-dasharray="4 2"/>
  <text x="78" y="146" fill="#7dd3fc" font-size="10" text-anchor="middle" font-weight="700">1. NGUỒN</text>
  <text x="78" y="164" fill="#f8fafc" font-size="10" text-anchor="middle">USB-C 5V</text>
  <text x="78" y="180" fill="#fbbf24" font-size="10" text-anchor="middle">→ Buck 3.3V</text>
  <line x1="78" y1="130" x2="78" y2="120" stroke="#ef4444" stroke-width="2"/><text x="86" y="126" fill="#fca5a5" font-size="9">+3V3 ↑</text>
  <line x1="78" y1="202" x2="78" y2="218" stroke="#94a3b8" stroke-width="2"/><line x1="68" y1="218" x2="88" y2="218" stroke="#94a3b8" stroke-width="2"/><text x="78" y="232" fill="#cbd5e1" font-size="9" text-anchor="middle">GND ↓</text>
  <line x1="122" y1="166" x2="152" y2="166" stroke="#4ade80" stroke-width="2"/><polygon points="152,162 160,166 152,170" fill="#4ade80"/>
  <rect x="160" y="128" width="96" height="78" rx="6" fill="#1e293b" stroke="#60a5fa"/>
  <text x="208" y="146" fill="#93c5fd" font-size="10" text-anchor="middle" font-weight="700">2. MCU CORE</text>
  <text x="208" y="164" fill="#fff" font-size="10" text-anchor="middle">STM32 / ESP32</text>
  <text x="208" y="180" fill="#a7f3d0" font-size="9" text-anchor="middle">XTAL + 100nF</text>
  <text x="208" y="196" fill="#a7f3d0" font-size="9" text-anchor="middle">SWD + NRST</text>
  <line x1="256" y1="154" x2="282" y2="154" stroke="#4ade80" stroke-width="2"/><line x1="256" y1="180" x2="282" y2="180" stroke="#4ade80" stroke-width="2"/>
  <rect x="282" y="130" width="78" height="72" rx="6" fill="#1e293b" stroke="#a78bfa"/>
  <text x="321" y="146" fill="#ddd6fe" font-size="10" text-anchor="middle" font-weight="700">3. I/O &amp; RF</text>
  <text x="321" y="164" fill="#fff" font-size="9.5" text-anchor="middle">Sensor / CAN</text>
  <text x="321" y="180" fill="#fff" font-size="9.5" text-anchor="middle">RF 50Ω Ant</text>
  <text x="321" y="195" fill="#fde68a" font-size="8.5" text-anchor="middle">+ TVS ESD</text>
  <text x="196" y="250" fill="#bbf7d0" font-size="9.5" text-anchor="middle">Đọc 5 giây hiểu toàn mạch · ERC bắt ngay chân hở hoặc đấu ngược!</text>

  <rect x="386" y="92" width="356" height="168" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="400" y="114" fill="#f87171" font-size="11.5" font-weight="700" font-family="sans-serif">✗ SAI: Nối dây chéo mạng nhện, thiếu Net Label, 4 ngã dễ chập</text>
  <rect x="415" y="136" width="60" height="42" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="445" y="160" fill="#fff" font-size="9.5" text-anchor="middle">IC1</text>
  <rect x="530" y="168" width="66" height="48" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="563" y="195" fill="#fff" font-size="9.5" text-anchor="middle">MCU</text>
  <rect x="646" y="132" width="66" height="42" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="679" y="156" fill="#fff" font-size="9.5" text-anchor="middle">Sensor</text>
  <path d="M475 145 L646 165 M475 168 L596 142 L646 142 M445 178 L445 220 L680 220 L680 174 M530 185 L495 130 L615 215 L646 155" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="3 2"/>
  <circle cx="558" cy="153" r="4" fill="#ef4444"/>
  <text x="564" y="250" fill="#fecaca" font-size="9.5" text-anchor="middle">Rất dễ chập nhầm chân nguồn, ngược RX/TX, mất cả ngày dò lỗi!</text>
</svg>`,
        rules: [
          'Luôn kiểm tra chéo **Pinout & Reference Schematic trên Datasheet chính hãng** (ví dụ ST AN4488 cho STM32F4, Espressif Hardware Design Guidelines cho ESP32).',
          'Đặt tên Net theo chuẩn công nghiệp: `PWR_5V_IN`, `PWR_3V3_DIG`, `PWR_3V3_ANA`, `UART1_MCU_TX`, `SPI1_nCS` (tiền tố `n` hoặc hậu tố `_N` cho mức thấp).',
          'Gắn dấu `No Connect (X)` cho mọi chân bỏ trống và chạy **ERC đạt 0 Errors** trước khi chuyển sang PCB; ghi chú thẳng công thức/lưu ý layout (`"Keep < 2mm"`, `"90Ω Diff"`) lên Schematic!'
        ],
        edaNotes: [
          '**EasyEDA Pro/Std:** Kéo linh kiện trực tiếp từ tab **LCSC / JLCPCB Basic Parts** (có sẵn Symbol + Footprint + 3D + giá tồn kho!), chạy `Design → Check DRC/ERC`.',
          '**KiCad 8/9:** Chia khối bằng Hierarchical Sheets; đặt `PWR_FLAG` ở nguồn vào để ERC không báo lỗi *Input power pin not driven*.',
          '**Altium Designer:** Dùng Multi-Sheet + `Port`/`Harness`, đặt ghi chú `Parameter Set` (Diff Pair / Net Class) ngay trên Schematic rồi `Validate PCB Project`.',
          '**Cadence OrCAD Capture:** Thiết kế phân cấp Hierarchical Block + `Off-Page Connector`, kiểm tra DRC chặt rồi đồng bộ Netlist sang Allegro.'
        ]
      },

      {
        id: 'pcb-l2',
        num: 2,
        tier: 'Cơ bản · Sống còn',
        badge: 'Cấp 2 · Tìm & Chọn Đúng Linh Kiện (BOM)',
        title: 'Kỹ năng Tìm Đúng Linh Kiện & Tránh 5 "Cái Bẫy Chết Người" Khi Lập BOM (DC Bias, Derating, I_sat)',
        whyTitle: 'Tại sao mua đúng trị số `10µF` hay MOSFET `30V` nhưng lắp vào mạch nguồn Buck vẫn sập áp, nóng bỏng tay?',
        whyText: 'Người mới thường chỉ nhìn 1 con số duy nhất (`10kΩ`, `10µF`, `30V`) mà bỏ qua các thông số vật lý sống còn trong Datasheet! Ví dụ: một tụ gốm **MLCC `10µF / 6.3V` vỏ nhỏ `0402` chất điện môi `Y5V`** khi chạy ở áp DC `5V` bị hiệu ứng **DC Bias** làm dung lượng thật **tụt mất tới 80% (chỉ còn 2µF!)**, khiến mạch Buck dao động mất ổn định! Tương tự, cuộn cảm chọn theo dòng nhiệt `I_rms` mà quên dòng bão hòa **`I_sat`** sẽ bão hòa lõi từ biến thành đoạn dây ngắn mạch làm nổ IC nguồn!',
        svgCaption: 'Hình 2: Bẫy tụt dung lượng DC Bias của tụ gốm MLCC (C0G vs X7R vs Y5V) & Bảng tiêu chuẩn chọn đúng 5 họ linh kiện cốt lõi không bao giờ chết mạch.',
        svg: `<svg viewBox="0 0 760 278" class="pcb-svg" role="img" aria-label="Bẫy DC Bias tụ gốm MLCC và quy tắc chọn đúng linh kiện">
  <rect x="0" y="0" width="760" height="278" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">CHỌN ĐÚNG LINH KIỆN (BOM): BẪY DC BIAS TỤ GỐM &amp; 5 THÔNG SỐ SỐNG CÒN BẮT BUỘC TRA DATASHEET</text>

  <!-- Left: MLCC DC Bias Curve -->
  <rect x="18" y="40" width="346" height="222" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="30" y="60" fill="#7dd3fc" font-size="11" font-weight="700">1. Bẫy DC Bias trên tụ gốm MLCC (khi áp DC tăng)</text>
  <!-- Axes -->
  <line x1="58" y1="210" x2="340" y2="210" stroke="#94a3b8" stroke-width="1.5"/>
  <line x1="58" y1="78" x2="58" y2="210" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="52" y="88" fill="#cbd5e1" font-size="8.5" text-anchor="end">100%</text>
  <text x="52" y="144" fill="#cbd5e1" font-size="8.5" text-anchor="end">50%</text>
  <text x="52" y="208" fill="#cbd5e1" font-size="8.5" text-anchor="end">0%</text>
  <text x="200" y="226" fill="#94a3b8" font-size="8.5" text-anchor="middle">Điện áp DC đặt lên tụ (% so với áp định mức V_rated)</text>
  <!-- C0G/NP0 flat green -->
  <path d="M58 88 L330 90" fill="none" stroke="#22c55e" stroke-width="3"/>
  <text x="166" y="83" fill="#4ade80" font-size="8.8" font-weight="700">C0G/NP0 (Thạch anh, RF, Lọc)</text>
  <!-- X7R/X5R 0805 amber -->
  <path d="M58 88 Q170 98 250 132 T330 164" fill="none" stroke="#fbbf24" stroke-width="2.8"/>
  <text x="168" y="128" fill="#fde68a" font-size="8.8" font-weight="700">X7R/X5R (0603 · chọn V ≥ 2×)</text>
  <!-- Y5V 0402 red crash -->
  <path d="M58 88 Q110 155 190 184 T330 200" fill="none" stroke="#ef4444" stroke-width="2.8" stroke-dasharray="5 3"/>
  <text x="168" y="176" fill="#f87171" font-size="8.8" font-weight="700">✗ Y5V / 0402 sát áp: Tụt 70–85%!</text>
  <text x="30" y="246" fill="#bbf7d0" font-size="8.8">✓ Quy tắc vàng: Tụ nguồn dùng X7R/X5R cỡ ≥ 0603/0805, V_rated ≥ 2× V_run!</text>

  <!-- Right: 5 Part Selection Pillars -->
  <rect x="378" y="40" width="364" height="222" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="392" y="60" fill="#fde68a" font-size="11" font-weight="700">2. Checklist chọn 5 họ linh kiện (LCSC · DigiKey · Mouser)</text>
  <g font-family="sans-serif" font-size="9.2">
    <rect x="390" y="70" width="340" height="32" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="398" y="84" fill="#38bdf8" font-weight="700">Điện trở (R):</text><text x="466" y="84" fill="#e2e8f0">0603 (0.1W) dễ hàn · chọn 1% cho phân áp/FB/ADC</text>
    <text x="398" y="97" fill="#94a3b8" font-size="8.5">Derating công suất: P_rated ≥ 2× I²R (tránh nóng đổi trị số!)</text>

    <rect x="390" y="107" width="340" height="32" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="398" y="121" fill="#4ade80" font-weight="700">Tụ điện (C):</text><text x="462" y="121" fill="#e2e8f0">Thạch anh/RF → C0G(NP0) · Nguồn/Decoupling → X7R</text>
    <text x="398" y="134" fill="#94a3b8" font-size="8.5">Tụ hóa nhôm: chọn áp ≥ 1.5–2×, nhiệt 105°C, Low-ESR cho Buck</text>

    <rect x="390" y="144" width="340" height="32" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="398" y="158" fill="#fbbf24" font-weight="700">MOSFET:</text><text x="454" y="158" fill="#e2e8f0">Tra R_DS(on) TẠI ĐÚNG V_GS = 3.3V (đừng chỉ nhìn V_GS(th)!)</text>
    <text x="398" y="171" fill="#94a3b8" font-size="8.5">V_DS ≥ 1.5× V_bus · I_D ≥ 2× tải · Chọn Q_g nhỏ nếu băm PWM nhanh</text>

    <rect x="390" y="181" width="340" height="32" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="398" y="195" fill="#c084fc" font-weight="700">Cuộn cảm (L):</text><text x="470" y="195" fill="#e2e8f0">Bắt buộc loại vỏ bọc từ (Shielded) chống nhiễu EMI!</text>
    <text x="398" y="208" fill="#94a3b8" font-size="8.5">Dòng bão hòa I_sat ≥ 1.3–1.5× I_peak · DCR càng thấp càng mát</text>

    <rect x="390" y="218" width="340" height="34" rx="5" fill="#052e16" stroke="#22c55e"/>
    <text x="398" y="232" fill="#86efac" font-weight="700">Sẵn hàng sản xuất:</text><text x="496" y="232" fill="#f8fafc">Trạng thái ACTIVE · Tồn kho &gt; 5.000 pcs</text>
    <text x="398" y="246" fill="#bbf7d0" font-size="8.5">Ưu tiên JLCPCB Basic Parts (miễn phí $3/mã nạp khay SMT!)</text>
  </g>
</svg>`,
        rules: [
          '**Quy tắc cỡ vỏ SMD thực tế:** Nếu tự hàn tay + sửa lỗi lab → dùng chuẩn **`0603`** (hoặc `0805`) cho R/C; chỉ dùng `0402` khi bo siêu nhỏ hoặc đặt hàn máy SMT 100%.',
          '**Quy tắc Derating (Dự phòng an toàn):** Điện áp tụ ≥ `2×` áp chạy (mạch 5V dùng tụ ≥ 10V/16V; mạch 12V dùng tụ ≥ 25V); công suất điện trở ≥ `2×` công suất thật; dòng MOSFET/Diode ≥ `2×` dòng tải đỉnh.',
          '**Kiểm tra vòng đời & nguồn cung trước khi vẽ:** Tra mã trên **LCSC / DigiKey / Mouser** — CẤM chọn linh kiện ghi `NRND` (Not Recommended for New Designs) hoặc `Obsolete` kẻo vẽ xong mạch không mua nổi IC!',
          '**Giảm chủng loại BOM (BOM Consolidation):** Thay vì dùng lẫn lộn `4.7k`, `5.1k`, `10k`, `12k`, gom về vài giá trị tiêu chuẩn (`100nF`, `10µF`, `1k`, `4.7k`, `10k`) để tiết kiệm chi phí nạp khay SMT.'
        ],
        edaNotes: [
          '**EasyEDA:** Tích hợp sẵn nút lọc **`JLCPCB Basic Parts`** + hiển thị tồn kho thời gian thực LCSC ngay lúc chọn linh kiện — nhanh gấp 5 lần cho người làm sản phẩm thật!',
          '**KiCad:** Cài plugin **JLCPCB Tools** hoặc **KiPart** để gắn trường `LCSC` (ví dụ `C1525` cho tụ 100nF 0402, `C14663` cho 100nF 0603) trực tiếp vào Symbol.',
          '**Altium Designer:** Dùng bảng **Manufacturer Part Search** (tích hợp Octopart) kiểm tra giá, tồn kho DigiKey/Mouser/LCSC và kéo thẳng Symbol+Footprint+3D về dự án.',
          '**Cadence OrCAD CIS:** Kết nối CSDL linh kiện nội bộ doanh nghiệp (ERP/PLM) tự động kiểm duyệt linh kiện đạt chuẩn Preferred Parts List.'
        ]
      },

      {
        id: 'pcb-l3',
        num: 3,
        tier: 'Cơ bản → Trung cấp',
        badge: 'Cấp 3 · Tự tạo Footprint chuẩn IPC-7351',
        title: 'Kỹ thuật Tạo & Kiểm chứng Footprint chuẩn IPC-7351 (Chống lệch chân, bia mộ & nổi chip QFN)',
        whyTitle: 'Tại sao 1 Footprint tải bừa trên mạng có thể phá hủy cả lô 20 bo mạch đặt xưởng?',
        whyText: 'Các thư viện cộng đồng tải tự do rất hay sai khoảng cách tâm chân (`Pitch 0.5mm vs 0.65mm`), ngược số chân SOT-23 (nhầm D–G–S của MOSFET!), hoặc làm pad quá ngắn không có phần nhô ra (**Toe Fillet**) để mũi hàn chạm vào. Tự nắm cấu trúc 5 lớp của 1 Footprint chuẩn **IPC-7351** (Copper Pad · Solder Mask · Solder Paste · Courtyard · Silkscreen + Pin 1) giúp bạn tự vẽ hoặc kiểm tra bất kỳ linh kiện lạ nào trong 5 phút với độ chính xác 100%!',
        svgCaption: 'Hình 3: Giải phẫu 5 lớp chuẩn IPC-7351 của Footprint SMD, Lỗi bia mộ (Tombstoning) khi 2 Pad lệch nhiệt & Cách chia lưới Paste 55% cho Thermal Pad QFN.',
        svg: `<svg viewBox="0 0 760 276" class="pcb-svg" role="img" aria-label="Cấu trúc 5 lớp Footprint IPC-7351, lỗi Tombstoning và QFN Thermal Pad Paste">
  <rect x="0" y="0" width="760" height="276" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">TẠO FOOTPRINT CHUẨN IPC-7351: 5 LỚP BẮT BUỘC · CHỐNG BIA MỘ (TOMBSTONING) · LƯỚI PASTE QFN</text>

  <!-- Panel 1: 5 Layers of SMD Footprint -->
  <rect x="18" y="40" width="236" height="220" rx="8" fill="#1e293b" stroke="#22d3ee"/>
  <text x="30" y="60" fill="#67e8f9" font-size="10.8" font-weight="700">1. Giải phẫu 5 lớp 1 Footprint SMD</text>
  <!-- Courtyard outer box -->
  <rect x="44" y="76" width="184" height="92" rx="4" fill="none" stroke="#c084fc" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="136" y="89" fill="#e9d5ff" font-size="8.5" text-anchor="middle">Courtyard (Vùng cấm cấn +0.25mm)</text>
  <!-- Silkscreen outline + Pin 1 dot -->
  <rect x="64" y="98" width="144" height="48" rx="3" fill="none" stroke="#f8fafc" stroke-width="1.4"/>
  <circle cx="54" cy="108" r="5" fill="#fbbf24"/><text x="54" y="128" fill="#fde047" font-size="8" text-anchor="middle">Pin 1</text>
  <!-- Two copper pads + mask + paste -->
  <rect x="74" y="106" width="42" height="32" rx="3" fill="#b45309" stroke="#34d399" stroke-width="1.5"/>
  <rect x="80" y="111" width="30" height="22" rx="2" fill="#94a3b8" opacity="0.75"/>
  <rect x="156" y="106" width="42" height="32" rx="3" fill="#b45309" stroke="#34d399" stroke-width="1.5"/>
  <rect x="162" y="111" width="30" height="22" rx="2" fill="#94a3b8" opacity="0.75"/>
  <!-- Legend -->
  <g font-size="8.5" font-family="sans-serif">
    <text x="28" y="186" fill="#fbbf24">■ Copper Pad:</text><text x="98" y="186" fill="#e2e8f0">Dư mũi hàn (Toe) +0.3mm</text>
    <text x="28" y="201" fill="#4ade80">□ Solder Mask:</text><text x="98" y="201" fill="#e2e8f0">Mở rộng +0.05mm quanh Pad</text>
    <text x="28" y="216" fill="#cbd5e1">■ Solder Paste:</text><text x="98" y="216" fill="#e2e8f0">Lỗ Stencil quét kem thiếc</text>
    <text x="28" y="231" fill="#f8fafc">□ Silkscreen:</text><text x="98" y="231" fill="#e2e8f0">CẤM vẽ đè lên Pad đồng!</text>
    <text x="28" y="246" fill="#e9d5ff">┄ Courtyard:</text><text x="98" y="246" fill="#e2e8f0">Chống va chạm linh kiện</text>
  </g>

  <!-- Panel 2: Tombstoning prevention -->
  <rect x="266" y="40" width="232" height="220" rx="8" fill="#1e293b" stroke="#ef4444"/>
  <text x="278" y="60" fill="#fca5a5" font-size="10.8" font-weight="700">2. Chống lỗi "Bia mộ" (Tombstoning)</text>
  <!-- BAD -->
  <text x="278" y="80" fill="#f87171" font-size="9.5" font-weight="700">✗ SAI: 1 đầu nối dây mảnh, 1 đầu dính đặc GND</text>
  <rect x="284" y="92" width="60" height="44" fill="#065f46" stroke="#10b981"/>
  <rect x="304" y="102" width="28" height="24" fill="#f59e0b"/>
  <rect x="380" y="102" width="28" height="24" fill="#f59e0b"/>
  <line x1="408" y1="114" x2="470" y2="114" stroke="#38bdf8" stroke-width="2.5"/>
  <!-- tilted resistor -->
  <rect x="372" y="82" width="16" height="32" rx="2" fill="#e2e8f0" transform="rotate(-28 380 100)"/>
  <text x="382" y="150" fill="#fecaca" font-size="8.5" text-anchor="middle">Đầu phải chảy thiếc trước → dựng đứng R/C lên!</text>
  <!-- GOOD -->
  <text x="278" y="174" fill="#4ade80" font-size="9.5" font-weight="700">✓ ĐÚNG: Đối xứng 2 đầu bằng Thermal Relief</text>
  <rect x="284" y="186" width="54" height="40" fill="#065f46" stroke="#10b981"/>
  <line x1="338" y1="206" x2="354" y2="206" stroke="#10b981" stroke-width="3"/>
  <rect x="354" y="194" width="24" height="24" fill="#f59e0b"/>
  <rect x="404" y="194" width="24" height="24" fill="#f59e0b"/>
  <rect x="368" y="198" width="46" height="16" rx="2" fill="#e2e8f0"/>
  <line x1="428" y1="206" x2="470" y2="206" stroke="#38bdf8" stroke-width="3"/>
  <text x="382" y="246" fill="#bbf7d0" font-size="8.5" text-anchor="middle">2 bên nóng chảy đều nhau → mối hàn phẳng đẹp 100%!</text>

  <!-- Panel 3: QFN Thermal Pad Paste Grid -->
  <rect x="510" y="40" width="232" height="220" rx="8" fill="#1e293b" stroke="#fbbf24"/>
  <text x="522" y="60" fill="#fde68a" font-size="10.8" font-weight="700">3. Footprint QFN / Power IC chuẩn</text>
  <!-- QFN outer pins -->
  <rect x="556" y="78" width="136" height="104" rx="4" fill="#0f172a" stroke="#94a3b8"/>
  <!-- pins top/bot/left/right -->
  <g fill="#f59e0b">
    <rect x="576" y="72" width="10" height="12"/><rect x="598" y="72" width="10" height="12"/><rect x="620" y="72" width="10" height="12"/><rect x="642" y="72" width="10" height="12"/><rect x="664" y="72" width="10" height="12"/>
    <rect x="576" y="176" width="10" height="12"/><rect x="598" y="176" width="10" height="12"/><rect x="620" y="176" width="10" height="12"/><rect x="642" y="176" width="10" height="12"/><rect x="664" y="176" width="10" height="12"/>
  </g>
  <!-- Exposed Thermal Pad + 2x2 Paste windowpanes + thermal vias -->
  <rect x="582" y="96" width="84" height="68" rx="3" fill="#b45309"/>
  <g fill="#cbd5e1" opacity="0.85">
    <rect x="588" y="102" width="32" height="24" rx="2"/><rect x="628" y="102" width="32" height="24" rx="2"/>
    <rect x="588" y="134" width="32" height="24" rx="2"/><rect x="628" y="134" width="32" height="24" rx="2"/>
  </g>
  <g fill="#0f172a" stroke="#34d399" stroke-width="1.5">
    <circle cx="604" cy="114" r="4"/><circle cx="644" cy="114" r="4"/>
    <circle cx="604" cy="146" r="4"/><circle cx="644" cy="146" r="4"/>
  </g>
  <text x="626" y="204" fill="#fde68a" font-size="9" text-anchor="middle" font-weight="700">Chia ô cửa sổ Paste 50–60%!</text>
  <text x="522" y="222" fill="#e2e8f0" font-size="8.5">• Nếu phủ 100% Paste → dư thiếc đẩy</text>
  <text x="522" y="235" fill="#e2e8f0" font-size="8.5">  nổi bụng QFN làm hở chân tín hiệu!</text>
  <text x="522" y="249" fill="#86efac" font-size="8.5">• Via nhiệt (0.3mm) nối thẳng xuống GND.</text>
</svg>`,
        rules: [
          '**Luôn đọc trang cuối Datasheet ("Package Outline & Recommended Land Pattern"):** Không bao giờ đoán kích thước chân — lấy đúng bảng `Land Pattern` hãng vẽ sẵn để tạo Footprint.',
          '**Kiểm tra dấu chấm Pin 1 & Cực tính:** Luôn đặt chấm tròn / mũi tên Pin 1 NẰM NGOÀI thân linh kiện để sau khi hàn IC lên vẫn nhìn rõ chiều cắm; với Diode/Tụ hóa đánh dấu rõ cực `K` (vạch Cathode) hoặc `+`.',
          '**Mẹo kiểm chứng 100% không sai kích thước (Print 1:1 Test):** Trước khi đặt xưởng bo có Connector/Màn hình/Module lạ, in mặt đồng PCB ra giấy A4 đúng **tỷ lệ 100% (1:1)** rồi đặt linh kiện thật lên giấy ướm thử từng chân!',
          '**QFN / Power Pad:** Chia lớp `Solder Paste` của bụng tản nhiệt thành lưới ô cửa sổ (Windowpane) chiếm `50–60%` diện tích để tránh dư kem thiếc đẩy nổi chip; đặt `4–9 Via` tản nhiệt `0.3mm` (lấp/tented mặt đáy tránh hút thiếc).'
        ],
        edaNotes: [
          '**EasyEDA:** Mở `File → New → Footprint` hoặc dùng ngay **Footprint Wizard** (chọn QFP/QFN/SOIC/SOP nhập kích thước Datasheet → sinh Footprint chuẩn IPC trong 30 giây!).',
          '**KiCad:** Mở **Footprint Editor** → dùng `Footprint Generator` tích hợp sẵn + gắn file 3D `.step` (tải từ GrabCAD / 3DContentCentral / SnapEDA) kiểm tra khớp 100%.',
          '**Altium Designer:** Dùng **`Tools → IPC Compliant Footprint Wizard`** — chuẩn vàng công nghiệp, tự tính đúng Pad/Mask/Paste/Courtyard và tự sinh luôn cả mô hình 3D!',
          '**Cadence Allegro:** Tạo từng chân đồng bằng **Padstack Editor** (`.pad` tách riêng Drill/Regular Pad/Thermal/Anti-Pad) rồi ráp thành Package Symbol (`.dra`/`.psm`).'
        ]
      },

      {
        id: 'pcb-l4',
        num: 4,
        tier: 'Cơ bản → Trung cấp',
        badge: 'Cấp 4 · Bố trí & Sắp xếp Linh kiện (Placement)',
        title: 'Quy tắc Sắp xếp Linh kiện (Floorplanning) để Tránh Lỗi Khi Chạy Thực Tế',
        whyTitle: 'Tại sao 70% lỗi nhiễu, nóng chip, không nạp được code hay không lắp vừa vỏ hộp xuất phát từ bước Placement?',
        whyText: 'Trước khi đi 1 đường dây nào, bạn phải quy hoạch mặt bằng bo mạch như kiến trúc sư quy hoạch đô thị: **Cổng cắm & lỗ bắt vít khóa mép ngoài** → **Vùng Nguồn xung/Công suất tách riêng 1 góc thoáng nhiệt** → **Lõi Số MCU ở trung tâm** → **Vùng Analog/Cảm biến nhạy nhiễu tránh xa cuộn cảm Buck** → **Vùng RF/Ăng-ten vươn ra mép trống không bị linh kiện cao che chắn**. Đặt tụ Decoupling `100nF` cách chân `VDD` `< 2mm` và thạch anh `< 5mm` là luật bất di bất dịch!',
        svgCaption: 'Hình 4: Bản đồ phân vùng mặt bằng PCB chuẩn (Floorplanning) & Giải thích tại sao tụ Decoupling đặt sát chân MCU (< 2mm) khác hoàn toàn đặt xa.',
        svg: `<svg viewBox="0 0 760 285" class="pcb-svg" role="img" aria-label="Bản đồ phân vùng bố trí linh kiện và đặt tụ Decoupling đúng vs sai">
  <rect x="0" y="0" width="760" height="285" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">BẢN ĐỒ PHÂN VÙNG BỐ TRÍ LINH KIỆN (FLOORPLANNING) &amp; QUY TẮC TỤ DECOUPLING</text>
  <rect x="18" y="40" width="380" height="228" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
  <circle cx="34" cy="56" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="382" cy="56" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="34" cy="252" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="382" cy="252" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <rect x="26" y="76" width="54" height="162" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="53" y="102" fill="#fbbf24" font-size="9.5" text-anchor="middle" font-weight="700">CỔNG</text>
  <text x="53" y="116" fill="#fde68a" font-size="8.5" text-anchor="middle">USB-C</text>
  <text x="53" y="138" fill="#fde68a" font-size="8.5" text-anchor="middle">+ TVS</text>
  <text x="53" y="168" fill="#fde68a" font-size="8.5" text-anchor="middle">RS485</text>
  <text x="53" y="198" fill="#fde68a" font-size="8.5" text-anchor="middle">12V IN</text>
  <text x="53" y="226" fill="#94a3b8" font-size="8" text-anchor="middle">Mép bo!</text>
  <rect x="92" y="54" width="276" height="62" rx="6" fill="#7c2d12" stroke="#fb923c" stroke-width="1.5"/>
  <text x="230" y="73" fill="#fed7aa" font-size="10.2" text-anchor="middle" font-weight="700">VÙNG NGUỒN (BUCK 12V→3.3V · LDO · MOSFET)</text>
  <text x="230" y="90" fill="#ffedd5" font-size="8.8" text-anchor="middle">Gần cổng nguồn vào · Tách xa vùng Analog · Thoáng tản nhiệt</text>
  <text x="230" y="105" fill="#fdba74" font-size="8.5" text-anchor="middle">PTC + Chống ngược cực P-MOSFET + Cuộn cảm L sát IC</text>
  <rect x="92" y="126" width="168" height="126" rx="6" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="176" y="144" fill="#93c5fd" font-size="10" text-anchor="middle" font-weight="700">VÙNG SỐ (MCU CORE)</text>
  <rect x="136" y="156" width="68" height="58" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="170" y="182" fill="#fff" font-size="10" text-anchor="middle" font-weight="700">STM32</text>
  <text x="170" y="196" fill="#7dd3fc" font-size="8" text-anchor="middle">LQFP64</text>
  <rect x="116" y="164" width="14" height="8" rx="2" fill="#fbbf24"/>
  <rect x="116" y="194" width="14" height="8" rx="2" fill="#fbbf24"/>
  <rect x="210" y="164" width="14" height="8" rx="2" fill="#fbbf24"/>
  <rect x="148" y="222" width="44" height="18" rx="3" fill="#e2e8f0" stroke="#94a3b8"/>
  <text x="170" y="234" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">8MHz XTAL</text>
  <text x="106" y="246" fill="#fde047" font-size="8">Tụ 100nF sát chân!</text>
  <rect x="270" y="126" width="98" height="126" rx="6" fill="#312e81" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="319" y="148" fill="#ddd6fe" font-size="10" text-anchor="middle" font-weight="700">VÙNG ANALOG</text>
  <text x="319" y="166" fill="#ede9fe" font-size="9" text-anchor="middle">ADC · Op-Amp</text>
  <text x="319" y="182" fill="#ede9fe" font-size="9" text-anchor="middle">Cảm biến</text>
  <text x="319" y="200" fill="#c4b5fd" font-size="8.5" text-anchor="middle">VDDA + Ferrite</text>
  <text x="319" y="222" fill="#a5b4fc" font-size="8" text-anchor="middle">Tránh xa cuộn</text>
  <text x="319" y="234" fill="#a5b4fc" font-size="8" text-anchor="middle">cảm Buck!</text>

  <rect x="414" y="40" width="328" height="108" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="428" y="60" fill="#4ade80" font-size="11" font-weight="700" font-family="sans-serif">✓ ĐÚNG: Tụ 100nF đặt NGAY SÁT chân VDD/VSS (&lt; 2mm)</text>
  <rect x="434" y="76" width="76" height="44" rx="4" fill="#1e293b" stroke="#38bdf8"/><text x="472" y="102" fill="#fff" font-size="10" text-anchor="middle">MCU VDD</text>
  <line x1="510" y1="88" x2="540" y2="88" stroke="#fbbf24" stroke-width="3"/>
  <rect x="540" y="78" width="26" height="40" rx="3" fill="#f59e0b"/><text x="553" y="102" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">100n</text>
  <line x1="510" y1="110" x2="540" y2="110" stroke="#94a3b8" stroke-width="3"/>
  <circle cx="578" cy="110" r="5" fill="#34d399"/><text x="590" y="113" fill="#a7f3d0" font-size="9">Via → L2 GND</text>
  <text x="580" y="138" fill="#bbf7d0" font-size="9.2" text-anchor="middle">Vòng dòng siêu nhỏ → tự cảm ESL cực thấp → áp 3.3V phẳng lì!</text>

  <rect x="414" y="160" width="328" height="108" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="428" y="180" fill="#f87171" font-size="11" font-weight="700" font-family="sans-serif">✗ SAI: Đặt tụ 100nF cách xa 2–3cm bằng dây mảnh</text>
  <rect x="434" y="196" width="76" height="44" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="472" y="222" fill="#fff" font-size="10" text-anchor="middle">MCU VDD</text>
  <path d="M510 208 L545 208 Q552 198 559 208 Q566 198 573 208 Q580 198 587 208 L645 208" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="576" y="195" fill="#fca5a5" font-size="8.5" text-anchor="middle">Tự cảm dây L_trace lớn!</text>
  <rect x="645" y="198" width="26" height="40" rx="3" fill="#f59e0b"/><text x="658" y="222" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">100n</text>
  <line x1="510" y1="230" x2="645" y2="230" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2"/>
  <text x="580" y="258" fill="#fecaca" font-size="9.2" text-anchor="middle">Xung chuyển mạch MHz bị L_trace chặn → sụt áp, MCU reset ngẫu nhiên!</text>
</svg>`,
        rules: [
          '**Quy tắc ưu tiên 5 tầng Placement:** (1) Cố định lỗ ốc/Connector mép bo → (2) Đặt IC chính (MCU, Buck, Transceiver) → (3) Đặt tụ Decoupling `< 2mm` & Thạch anh `< 5mm` (tạo vòng GND bảo vệ, cấm đi dây dưới bụng thạch anh!) → (4) Đặt trở kéo/bảo vệ TVS sát cửa ngõ → (5) Đặt LED/Test Point ở nơi dễ nhìn & dễ kẹp que đo.',
          '**Tránh lỗi cơ khí & sửa chữa thực tế:** Chừa vùng trống bán kính `≥ 3–4mm` quanh lỗ bắt vít (tránh đầu ốc kim loại chạm chập tụ SMD!); không đặt tụ SMD sát ngay mép bo `< 1.5mm` (dễ nứt gãy tụ gốm MLCC khi bẻ tách vỉ V-cut!).',
          '**Tối ưu sản xuất SMT:** Gom ≥ 90% linh kiện lên **một mặt Top** (giảm gần nửa tiền dán SMT 2 mặt!); xoay mọi IC có chấm Pin 1 cùng 1 hướng và giữ linh kiện cao (tụ hóa, cuộn cảm) cách linh kiện nhỏ ít nhất `1.5–2mm` để máy khò/máy kiểm tra AOI không bị khuất bóng.'
        ],
        edaNotes: [
          '**EasyEDA:** Bật `Cross Probe & Place` (`Ctrl+Shift+X`) chọn khối trên Schematic để gom gọn linh kiện ngay trên mặt PCB.',
          '**KiCad:** Chia đôi màn hình Schematic & PCB; dùng `Position Relative (Shift+P)` căn đều hàng loạt LED/nút nhấn chính xác từng 0.1mm.',
          '**Altium Designer:** Bật `Cross Select Mode (T→O→L)` + `Arrange Within Rectangle` + phím `A` (Align Left/Top/Distribute Horizontally) siêu nhanh.',
          '**Cadence Allegro:** Dùng thuộc tính `ROOM` từ OrCAD + `Place → Quickplace` thả tự động từng nhóm chức năng vào đúng khu vực.'
        ]
      },

      {
        id: 'pcb-l5',
        num: 5,
        tier: 'Cơ bản → Trung cấp',
        badge: 'Cấp 5 · Bộ Luật Bắt Buộc (DRC & An toàn)',
        title: 'Bộ Luật Thiết kế Bắt Buộc (DRC): Độ rộng dây IPC-2221, Clearance/Creepage, Via & Thermal Relief',
        whyTitle: 'Tại sao cài bộ luật DRC chuẩn TRƯỚC khi đi dây giúp mạch không bao giờ chập thiếc, cháy đồng hay phóng điện 220V?',
        whyText: 'Mỗi nhà máy PCB có giới hạn ăn mòn vật lý tối thiểu; đồng thời điện áp cao đòi hỏi khoảng cách không khí (**Clearance**) và khoảng cách men theo mặt nhựa FR4 (**Creepage**) đủ rộng để không đánh lửa hồ quang. Cài sẵn bộ luật **Net Class** cho Tín hiệu, Nguồn, Điện áp cao và Cặp vi sai giúp phần mềm tự động kiểm soát 100% khi bạn kéo dây!',
        svgCaption: 'Hình 5: Thang độ rộng dây đồng 1oz, Góc vát 45° vs 90°, Chuẩn Via 0.6/0.3mm, Thermal Relief và Khe cắt cách ly cho mạch điện áp cao AC 220V.',
        svg: `<svg viewBox="0 0 760 270" class="pcb-svg" role="img" aria-label="Bộ luật DRC, độ rộng dây, góc bẻ 45 độ, Via và Thermal Relief">
  <rect x="0" y="0" width="760" height="270" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">BỘ LUẬT DRC BẮT BUỘC: ĐỘ RỘNG DÂY (1oz) · GÓC VÁT 45° · VIA · THERMAL RELIEF · AN TOÀN ÁP CAO</text>
  <rect x="18" y="40" width="236" height="214" rx="8" fill="#1e293b" stroke="#475569"/>
  <text x="30" y="60" fill="#f8fafc" font-size="10.8" font-weight="700">1. Độ rộng dây đồng (1oz, ΔT=10°C)</text>
  <rect x="30" y="76" width="115" height="6" rx="3" fill="#38bdf8"/><text x="152" y="83" fill="#7dd3fc" font-size="9.2">0.20–0.25mm: Tín hiệu</text>
  <rect x="30" y="106" width="115" height="12" rx="4" fill="#22c55e"/><text x="152" y="116" fill="#86efac" font-size="9.2">0.50mm: ~0.7A (MCU)</text>
  <rect x="30" y="140" width="115" height="18" rx="4" fill="#f59e0b"/><text x="152" y="153" fill="#fde68a" font-size="9.2">1.00mm: ~1.3A (5V)</text>
  <rect x="30" y="180" width="115" height="26" rx="4" fill="#ef4444"/><text x="152" y="197" fill="#fca5a5" font-size="9.2">2.00mm: ~2.4A (Tải)</text>
  <text x="30" y="232" fill="#cbd5e1" font-size="8.8">Luật an toàn xưởng (JLCPCB):</text>
  <text x="30" y="245" fill="#94a3b8" font-size="8.8">Min Trace ≥ 0.15mm · Clearance ≥ 0.15mm</text>

  <rect x="266" y="40" width="234" height="214" rx="8" fill="#1e293b" stroke="#475569"/>
  <text x="278" y="60" fill="#f8fafc" font-size="10.8" font-weight="700">2. Góc bẻ dây &amp; An toàn 220V AC</text>
  <polyline points="286,122 320,122 340,102 340,78" fill="none" stroke="#22c55e" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="356" y="95" fill="#4ade80" font-size="9.5" font-weight="700">✓ Góc 45° / Bo cung</text>
  <text x="356" y="109" fill="#bbf7d0" font-size="8.5">Tránh phản xạ &amp; acid trap</text>
  <polyline points="286,184 340,184 340,148" fill="none" stroke="#ef4444" stroke-width="5.5"/>
  <text x="356" y="164" fill="#f87171" font-size="9.5" font-weight="700">✗ Tránh góc nhọn 90°</text>
  <text x="356" y="178" fill="#fecaca" font-size="8.5">Biến đổi trở kháng đột ngột</text>
  <!-- High voltage milled slot -->
  <rect x="280" y="200" width="206" height="44" rx="5" fill="#450a0a" stroke="#f59e0b"/>
  <text x="383" y="216" fill="#fde047" font-size="9" text-anchor="middle" font-weight="700">⚠ Mạch Relay 220V AC ↔ 3.3V Logic:</text>
  <text x="383" y="230" fill="#fecaca" font-size="8.4" text-anchor="middle">Clearance/Creepage ≥ 3.5–4.0mm + Cắt rãnh Slot!</text>
  <text x="383" y="241" fill="#94a3b8" font-size="8" text-anchor="middle">KHÔNG đổ GND chui sang dưới vùng 220V!</text>

  <rect x="512" y="40" width="230" height="214" rx="8" fill="#1e293b" stroke="#475569"/>
  <text x="524" y="60" fill="#f8fafc" font-size="10.8" font-weight="700">3. Chuẩn Via &amp; Thermal Relief</text>
  <circle cx="556" cy="108" r="22" fill="#f59e0b"/>
  <circle cx="556" cy="108" r="11" fill="#0f172a"/>
  <text x="590" y="96" fill="#fde68a" font-size="9.2" font-weight="700">Via phổ thông chuẩn:</text>
  <text x="590" y="110" fill="#e2e8f0" font-size="8.8">Lỗ khoan (Drill): 0.3mm</text>
  <text x="590" y="124" fill="#e2e8f0" font-size="8.8">Đường kính ngoài: 0.6mm</text>
  <text x="590" y="138" fill="#94a3b8" font-size="8.3">Chịu ~0.5A/via (2A → 4 via!)</text>
  <rect x="526" y="158" width="60" height="58" rx="6" fill="#065f46" stroke="#10b981"/>
  <circle cx="556" cy="187" r="18" fill="#0f172a"/>
  <line x1="556" y1="162" x2="556" y2="212" stroke="#10b981" stroke-width="5"/>
  <line x1="531" y1="187" x2="581" y2="187" stroke="#10b981" stroke-width="5"/>
  <circle cx="556" cy="187" r="11" fill="#f59e0b"/>
  <circle cx="556" cy="187" r="5" fill="#0f172a"/>
  <text x="596" y="176" fill="#4ade80" font-size="9.2" font-weight="700">✓ Thermal Relief</text>
  <text x="596" y="190" fill="#cbd5e1" font-size="8.4">4 nan giữ nhiệt khi hàn</text>
  <text x="596" y="203" fill="#cbd5e1" font-size="8.4">chân linh kiện vào GND!</text>
  <text x="524" y="242" fill="#94a3b8" font-size="8.4">Riêng Via GND &amp; pad tản nhiệt → Direct 100%!</text>
</svg>`,
        rules: [
          '**Bộ luật chuẩn khởi đầu (không tốn phụ phí xưởng):** `Min Width = 0.15mm`, `Min Clearance = 0.15–0.20mm`, `Via = 0.6/0.3mm`, `Board Edge Clearance ≥ 0.3–0.5mm` (đồng cách mép bo để máy phay không cắt lộ đồng!).',
          '**Tạo Net Class rõ ràng:** `Signal (0.2mm)`, `Power_3V3 (0.5mm)`, `Power_Main (1.2–2.5mm)`, `HV_220V (Clearance ≥ 3.5mm)`, `Diff_90 (USB)`.',
          '**Luật Via công suất:** Luôn dùng **≥ 2–4 Via song song** khi chuyển lớp đường nguồn > 1A; và dùng **Teardrop (giọt nước)** ở cổ nối giữa dây mảnh với Via/Pad để chống nứt đồng do rung cơ học & sốc nhiệt!'
        ],
        edaNotes: [
          '**EasyEDA:** `Design → Design Rule` cài Width/Clearance/Via theo từng Net Class; bật `Tools → Teardrop` cực tiện.',
          '**KiCad:** `Board Setup → Constraints & Net Classes` + tính năng `Edit → Edit Teardrops` có sẵn từ KiCad 8!',
          '**Altium Designer:** `Design → Rules` phân cấp Query (`InNetClass(\'Power\')`, `InNetClass(\'HV_220V\')`), bật `Tools → Teardrops`.',
          '**Cadence Allegro:** **Constraint Manager** chia rõ `Physical` (Width/Via), `Spacing` (Clearance/HV), và `Electrical` (Impedance/Delay).'
        ]
      },

      {
        id: 'pcb-l6',
        num: 6,
        tier: 'Trung cấp',
        badge: 'Cấp 6 · Thiết kế Mạch Nguồn (LDO & Buck)',
        title: 'Thiết kế Mạch Nguồn Chuẩn Công Nghiệp: LDO, Buck Converter (Hot Loop), Bảo vệ & Lọc đa tầng',
        whyTitle: 'Tại sao nguồn điện chiếm 80% nguyên nhân mạch bị reset ngẫu nhiên, nóng IC và nhiễu ADC?',
        whyText: 'Trong mạch nguồn xung Buck (`300kHz–2MHz`), dòng điện qua tụ vào `C_IN` và khóa chuyển mạch IC bị cắt bật dạng xung vuông sắc cạnh (`di/dt` cực đại) — tạo thành **Hot Loop** phát xạ nhiễu mạnh nhất trên toàn bo mạch. Thu nhỏ tối đa vòng Hot Loop + giữ nút `SW` gọn + tách dây hồi tiếp `FB` xa cuộn cảm L + nối đất một điểm sạch cho khối nguồn là chìa khóa cho ra đường áp `3.3V` phẳng lì (Ripple `< 30mVpp`)!',
        svgCaption: 'Hình 6: Thu gọn vòng Hot Loop & nút SW trên Buck Converter + Quy tắc không cắt rãnh mặt GND dưới dây tín hiệu nhanh.',
        svg: `<svg viewBox="0 0 760 270" class="pcb-svg" role="img" aria-label="Vòng nóng Buck Converter và đường dòng quay về trên mặt GND liền mạch">
  <rect x="0" y="0" width="760" height="270" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">MẠCH NGUỒN BUCK CONVERTER (HOT LOOP SIÊU GỌN) &amp; ĐƯỜNG DÒNG QUAY VỀ (RETURN PATH)</text>
  <rect x="18" y="40" width="356" height="214" rx="8" fill="#1e293b" stroke="#fb923c" stroke-width="1.5"/>
  <text x="30" y="60" fill="#fed7aa" font-size="10.8" font-weight="700">1. Mạch Buck Converter: Thu gọn nút SW &amp; Hot Loop</text>
  <rect x="34" y="76" width="52" height="58" rx="4" fill="#f59e0b"/><text x="60" y="108" fill="#0f172a" font-size="9.5" text-anchor="middle" font-weight="700">C_IN</text>
  <rect x="102" y="74" width="74" height="62" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><text x="139" y="100" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">BUCK IC</text><text x="139" y="116" fill="#fbbf24" font-size="8.5" text-anchor="middle">SW Node</text>
  <rect x="192" y="76" width="64" height="58" rx="6" fill="#475569" stroke="#cbd5e1"/><text x="224" y="108" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">L (Cuộn)</text>
  <rect x="272" y="76" width="52" height="58" rx="4" fill="#22c55e"/><text x="298" y="108" fill="#052e16" font-size="9.5" text-anchor="middle" font-weight="700">C_OUT</text>
  <rect x="28" y="69" width="156" height="74" rx="8" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="106" y="158" fill="#f87171" font-size="9.2" text-anchor="middle" font-weight="700">HOT LOOP: Sát nhau nhất có thể!</text>
  <path d="M298 134 L298 184 L139 184 L139 136" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <text x="218" y="199" fill="#7dd3fc" font-size="8.8" text-anchor="middle">✓ Dây hồi tiếp FB đi vòng tránh xa cuộn cảm L &amp; nút SW!</text>
  <text x="30" y="224" fill="#cbd5e1" font-size="8.8">• Đổ đồng rộng ngắn cho nút SW · Lọc đầu vào PTC + TVS + P-MOSFET.</text>
  <text x="30" y="240" fill="#cbd5e1" font-size="8.8">• Cắm 4–6 Via GND ngay sát chân GND của C_IN, IC &amp; C_OUT.</text>

  <rect x="386" y="40" width="356" height="102" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="400" y="59" fill="#4ade80" font-size="10.8" font-weight="700">✓ ĐÚNG: Mặt GND L2 liền mạch → Dòng về bám sát dưới dây</text>
  <rect x="404" y="70" width="320" height="46" rx="4" fill="#065f46" stroke="#34d399"/>
  <line x1="418" y1="88" x2="710" y2="88" stroke="#38bdf8" stroke-width="4"/>
  <line x1="710" y1="100" x2="418" y2="100" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 3"/>
  <text x="564" y="83" fill="#bae6fd" font-size="8.5" text-anchor="middle">Tín hiệu L1 (SPI / Clock / USB) ──────────►</text>
  <text x="564" y="112" fill="#fef08a" font-size="8.5" text-anchor="middle">◄────────── Return Current trên L2 GND (Vòng diện tích ≈ 0!)</text>
  <text x="564" y="133" fill="#bbf7d0" font-size="8.8" text-anchor="middle">Từ trường triệt tiêu hoàn toàn → hầu như KHÔNG phát xạ EMI!</text>

  <rect x="386" y="152" width="356" height="102" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="400" y="171" fill="#f87171" font-size="10.8" font-weight="700">✗ SAI: Cắt rãnh trên mặt GND chắn ngang dây tín hiệu nhanh</text>
  <rect x="404" y="182" width="145" height="48" rx="4" fill="#7f1d1d" stroke="#f87171"/>
  <rect x="579" y="182" width="145" height="48" rx="4" fill="#7f1d1d" stroke="#f87171"/>
  <text x="564" y="210" fill="#fca5a5" font-size="8.5" text-anchor="middle" font-weight="700">RÃNH</text>
  <line x1="418" y1="196" x2="710" y2="196" stroke="#38bdf8" stroke-width="3.5"/>
  <path d="M708 206 L584 206 L584 236 L544 236 L544 206 L418 206" fill="none" stroke="#fde047" stroke-width="2.2" stroke-dasharray="4 2"/>
  <text x="564" y="247" fill="#fecaca" font-size="8.8" text-anchor="middle">Dòng quay về buộc đi vòng quanh rãnh → biến thành ăng-ten phát nhiễu!</text>
</svg>`,
        rules: [
          '**Khi nào dùng Buck vs LDO:** Dùng **Buck** (MP1584, TPS5430, SY8089) khi hạ áp sâu (`12V/24V → 3.3V`) hoặc dòng > `200mA`; dùng **LDO** (AMS1117, AP2112K, MCP1700) khi cần nguồn siêu sạch cho Analog/RF hoặc dòng nhỏ, luôn tính nhiệt `P = (Vin - Vout) × I`.',
          '**Cổng nguồn đầu vào công nghiệp 4 lớp bảo vệ:** `Cầu chì tự phục hồi PTC` → `Diode TVS (vd SMBJ15A)` → `P-MOSFET chống ngược cực` → `Tụ lọc Bulk 100µF + 10µF + 100nF`.',
          '**Lọc đa tầng cho khối nhạy nhiễu (VDDA / RF):** Tách nhánh từ `3.3V` qua **Ferrite Bead (`600Ω @ 100MHz`)** + tụ `1µF // 100nF` đặt sát chân `VDDA` của MCU/ADC.',
          '**Luôn copy sát Layout khuyến nghị (Recommended Layout)** trong Datasheet của chính IC Buck bạn chọn (hãng đã tối ưu sẵn trên phòng đo EMC!).'
        ],
        edaNotes: [
          '**EasyEDA / KiCad / Altium / Cadence:** Dùng vùng đồng **Polygon Pour / Solid Region** cho các nút công suất `VIN`, `SW`, `VOUT`, `GND` thay vì kéo đường dây mảnh — vừa giảm trở kháng, vừa tản nhiệt mạnh qua nhiều Via!'
        ]
      },

      {
        id: 'pcb-l7',
        num: 7,
        tier: 'Trung cấp',
        badge: 'Cấp 7 · Mạch Số, Logic & Sóng Phản Xạ',
        title: 'Thiết kế Mạch Số & Logic Chuẩn: Series Termination (33Ω), Tránh Chân Thả Nổi & Chuyển Mức Logic',
        whyTitle: 'Tại sao dây SPI 20MHz hoặc xung Clock dài > 5cm lại xuất hiện gai vọt lố (Overshoot/Ringing) gây đọc sai bit và phát xạ EMI mạnh?',
        whyText: 'Chân Output CMOS của MCU hiện đại (STM32/ESP32) có thời gian sườn lên cực nhanh (`1–3 ns`) và trở kháng ra thấp (~`15–20Ω`), trong khi dây mạch PCB có trở kháng đặc trưng ~`50Ω`. Sự lệch trở kháng này khiến xung vuông đập tới đầu thu rồi **phản xạ dội đi dội lại** tạo gai **Overshoot/Ringing** (có thể vọt lên 4.5V làm lỗi logic & phá chuẩn EMC)! Chỉ cần mắc nối tiếp 1 điện trở **`22Ω – 33Ω` (Series Termination)** đặt **NGAY SÁT chân phát (Source)** là dập tắt hoàn toàn sóng phản xạ!',
        svgCaption: 'Hình 7: Sóng số bị Ringing/Overshoot nặng khi thiếu trở nối tiếp 33Ω vs Sóng vuông sạch đẹp khi đặt trở Series Termination 33Ω sát chân phát + Quy tắc Pull-up/Level Shift.',
        svg: `<svg viewBox="0 0 760 272" class="pcb-svg" role="img" aria-label="Series Termination 33 ohm chống Ringing mạch số và quy tắc chuyển mức logic">
  <rect x="0" y="0" width="760" height="272" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">MẠCH SỐ &amp; LOGIC: CHỐNG SÓNG PHẢN XẠ (SERIES TERMINATION 33Ω) · PULL-UP · LEVEL SHIFTER</text>

  <!-- Left Top: BAD Ringing -->
  <rect x="18" y="40" width="360" height="104" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="30" y="59" fill="#f87171" font-size="10.8" font-weight="700">✗ KHÔNG CÓ TRỞ 33Ω: Sóng SPI/Clock bị vọt lố &amp; Ringing!</text>
  <rect x="30" y="74" width="52" height="32" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="56" y="94" fill="#fff" font-size="9" text-anchor="middle">MCU TX</text>
  <line x1="82" y1="90" x2="180" y2="90" stroke="#ef4444" stroke-width="2.5"/>
  <rect x="180" y="74" width="50" height="32" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="205" y="94" fill="#fff" font-size="9" text-anchor="middle">IC RX</text>
  <!-- Ringing waveform -->
  <path d="M244 114 L264 114 L268 62 L274 96 L280 72 L286 86 L292 78 L328 80 L332 126 L338 104 L344 118 L364 114" fill="none" stroke="#f87171" stroke-width="2.2"/>
  <text x="304" y="136" fill="#fecaca" font-size="8.5" text-anchor="middle">Gai Overshoot &gt; 4V → sai bit &amp; phát EMI!</text>

  <!-- Left Bottom: GOOD Series Termination -->
  <rect x="18" y="154" width="360" height="104" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="30" y="173" fill="#4ade80" font-size="10.8" font-weight="700">✓ ĐẶT R = 22–33Ω SÁT CHÂN PHÁT: Sóng vuông phẳng đẹp!</text>
  <rect x="30" y="188" width="52" height="32" rx="4" fill="#1e293b" stroke="#38bdf8"/><text x="56" y="208" fill="#fff" font-size="9" text-anchor="middle">MCU TX</text>
  <line x1="82" y1="204" x2="94" y2="204" stroke="#4ade80" stroke-width="2.5"/>
  <rect x="94" y="195" width="34" height="18" rx="3" fill="#fbbf24"/><text x="111" y="207" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">33Ω</text>
  <line x1="128" y1="204" x2="180" y2="204" stroke="#4ade80" stroke-width="2.5"/>
  <rect x="180" y="188" width="50" height="32" rx="4" fill="#1e293b" stroke="#38bdf8"/><text x="205" y="208" fill="#fff" font-size="9" text-anchor="middle">IC RX</text>
  <!-- Clean square wave -->
  <path d="M244 228 L266 228 L272 192 L328 192 L334 228 L364 228" fill="none" stroke="#4ade80" stroke-width="2.5"/>
  <text x="111" y="232" fill="#fde047" font-size="8" text-anchor="middle">Sát MCU (&lt;5mm)!</text>
  <text x="292" y="246" fill="#bbf7d0" font-size="8.2" text-anchor="middle">Z_out (18Ω) + 33Ω ≈ 50Ω → triệt phản xạ!</text>

  <!-- Right: Digital Logic Golden Rules -->
  <rect x="392" y="40" width="350" height="218" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="406" y="60" fill="#93c5fd" font-size="10.8" font-weight="700">4 Luật Bắt Buộc Khi Thiết Kế Mạch Số &amp; Logic</text>
  <g font-family="sans-serif" font-size="8.6">
    <rect x="404" y="72" width="326" height="40" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="412" y="87" fill="#38bdf8" font-weight="700">1. Cấm để hở chân Input (Floating Pin):</text>
    <text x="412" y="102" fill="#cbd5e1">Chân RESET, CS, BOOT0, EN, cổng Logic thừa → kéo 10kΩ!</text>

    <rect x="404" y="118" width="326" height="40" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="412" y="133" fill="#4ade80" font-weight="700">2. Chuyển mức Logic (3.3V ↔ 5V) đúng cách:</text>
    <text x="412" y="148" fill="#cbd5e1">I2C: BSS138 · SPI/UART nhanh: 74LVC1T45 (cấm cầu phân áp!)</text>

    <rect x="404" y="164" width="326" height="40" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="412" y="179" fill="#fbbf24" font-weight="700">3. Không cấp tín hiệu vào chân IC khi IC đang tắt nguồn:</text>
    <text x="412" y="194" fill="#cbd5e1">Tránh Back-powering qua Diode ESD nội làm chip treo/cháy!</text>

    <rect x="404" y="210" width="326" height="38" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="412" y="225" fill="#c084fc" font-weight="700">4. Bus Công nghiệp (RS485 / CAN):</text>
    <text x="412" y="239" fill="#cbd5e1">Bắt buộc trở đầu cuối 120Ω (Jumper bật/tắt) + cặp dây vi sai!</text>
  </g>
</svg>`,
        rules: [
          '**Điện trở nối tiếp `22–33Ω` (Series Termination):** Đặt ngay sát chân nguồn phát của `SPI_SCK`, `SDIO_CLK`, `RMII_REF_CLK`, `QSPI` — vừa làm sạch sóng vuông, vừa giảm mạnh nhiễu hài cao tần (EMI) trên máy đo EMC!',
          '**Chống xung kích sai lúc bật nguồn (Power-Up Glitch):** Luôn kéo trở `10kΩ` giữ trạng thái an toàn (`OFF`) cho chân `Gate` MOSFET, chân `Enable` động cơ/Relay, và chân `CS` của Flash SPI trong vài mili-giây khi MCU chưa khởi tạo GPIO!',
          '**Cân nhắc tốc độ khi chọn bộ chuyển mức (Level Shifter):** Cầu phân áp điện trở chỉ dùng được cho tín hiệu chậm; với SPI > 5MHz hoặc 2 chiều, dùng IC chuyên dụng (`SN74LVC1T45`, `SN74AXC4T245`, `TXS0108E` cho I2C).'
        ],
        edaNotes: [
          '**KiCad / EasyEDA / Altium / Cadence:** Gắn trở `33Ω` (hoặc `0Ω` dự phòng) ngay trên đường xung nhịp nhanh & đường bus giao tiếp — khi đo Oscilloscope thực tế nếu bị Ringing chỉ cần thay trị số trở mà **không phải đặt lại mạch PCB mới**!'
        ]
      },

      {
        id: 'pcb-l8',
        num: 8,
        tier: 'Trung cấp → Nâng cao',
        badge: 'Cấp 8 · Mạch Analog, ADC & Cảm biến chính xác',
        title: 'Thiết kế Mạch Analog & Đo lường Chính xác: Kelvin Sensing 4 dây, Lọc Anti-Aliasing & Guard Ring',
        whyTitle: 'Tại sao mạch đo dòng bằng điện trở Shunt `0.05Ω` lại báo sai số tới 30% dù bạn đã mua điện trở sai số 1%?',
        whyText: 'Vì đường dây đồng PCB và mối hàn dẫn dòng `5A` bản thân nó đã có điện trở ký sinh **`0.015Ω – 0.025Ω`** — gần bằng nửa giá trị con trở Shunt `0.05Ω`! Nếu bạn trích dây đo áp vào Op-Amp từ đường dây công suất lớn, bạn đang đo cả sụt áp trên dây đồng! Kỹ thuật **Kelvin Sensing (4-Wire Sensing)** kéo 2 dây đo siêu mảnh tách riêng trực tiếp từ **mép trong của 2 Pad trở Shunt** chạy song song sát nhau về Op-Amp, loại bỏ 100% sai số dây đồng!',
        svgCaption: 'Hình 8: Kỹ thuật đo dòng Kelvin Sensing 4 dây trên điện trở Shunt (ĐÚNG vs SAI) & Bố trí mạch lọc RC Anti-Aliasing + Vòng Guard Ring cho đầu vào Analog trở kháng cao.',
        svg: `<svg viewBox="0 0 760 270" class="pcb-svg" role="img" aria-label="Kỹ thuật đo dòng Kelvin Sensing 4 dây và mạch lọc Analog Anti-Aliasing Guard Ring">
  <rect x="0" y="0" width="760" height="270" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">MẠCH ANALOG CHÍNH XÁC: KELVIN SENSING 4 DÂY · LỌC RC SÁT CHÂN ADC · GUARD RING</text>

  <!-- Left: Kelvin Sensing GOOD vs BAD -->
  <rect x="18" y="40" width="360" height="214" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="1.5"/>
  <text x="30" y="60" fill="#4ade80" font-size="10.8" font-weight="700">1. Đo dòng Shunt 0.05Ω: Đấu dây KELVIN 4 dây</text>
  <!-- High current thick copper -->
  <rect x="36" y="84" width="90" height="28" rx="3" fill="#f59e0b"/><text x="80" y="102" fill="#0f172a" font-size="9" text-anchor="middle" font-weight="700">Dòng 5A IN →</text>
  <rect x="126" y="78" width="114" height="40" rx="4" fill="#334155" stroke="#fbbf24" stroke-width="2"/><text x="183" y="102" fill="#fff" font-size="10" text-anchor="middle" font-weight="700">R_SHUNT 0.05Ω</text>
  <rect x="240" y="84" width="94" height="28" rx="3" fill="#f59e0b"/><text x="287" y="102" fill="#0f172a" font-size="9" text-anchor="middle" font-weight="700">→ 5A OUT</text>
  <!-- Kelvin inner sense traces going down tightly coupled to Op-Amp -->
  <polyline points="136,118 136,154 166,154 166,174" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
  <polyline points="230,118 230,154 200,154 200,174" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
  <rect x="134" y="174" width="100" height="36" rx="5" fill="#1e3a8a" stroke="#60a5fa"/><text x="184" y="196" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">INA219 / Op-Amp</text>
  <text x="184" y="146" fill="#7dd3fc" font-size="8.5" text-anchor="middle" font-weight="700">2 dây Sense tách từ MÉP TRONG Pad!</text>
  <text x="30" y="229" fill="#bbf7d0" font-size="8.6">✓ Trích ngay mép trong Pad → loại bỏ 100% sụt áp trên dây đồng 5A!</text>
  <text x="30" y="244" fill="#fca5a5" font-size="8.6">✗ Cấm trích dây đo tít ngoài đường đồng dẫn dòng 5A (sai số 20–40%).</text>

  <!-- Right: ADC RC Filter + Guard Ring -->
  <rect x="392" y="40" width="350" height="214" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="406" y="60" fill="#ddd6fe" font-size="10.8" font-weight="700">2. Lọc RC Sát Chân ADC &amp; Vòng Guard Ring</text>
  <!-- Sensor -> R -> C -> ADC -->
  <rect x="406" y="84" width="58" height="34" rx="4" fill="#312e81" stroke="#a78bfa"/><text x="435" y="105" fill="#fff" font-size="9" text-anchor="middle">Sensor</text>
  <line x1="464" y1="101" x2="492" y2="101" stroke="#c084fc" stroke-width="2.5"/>
  <rect x="492" y="92" width="36" height="18" rx="3" fill="#fbbf24"/><text x="510" y="104" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">1kΩ</text>
  <line x1="528" y1="101" x2="626" y2="101" stroke="#c084fc" stroke-width="2.5"/>
  <line x1="582" y1="101" x2="582" y2="122" stroke="#c084fc" stroke-width="2"/>
  <rect x="564" y="122" width="36" height="18" rx="3" fill="#22c55e"/><text x="582" y="134" fill="#052e16" font-size="8.5" text-anchor="middle" font-weight="700">100n</text>
  <line x1="582" y1="140" x2="582" y2="154" stroke="#94a3b8" stroke-width="2"/><text x="582" y="166" fill="#cbd5e1" font-size="8" text-anchor="middle">AGND</text>
  <rect x="626" y="80" width="98" height="44" rx="5" fill="#0f172a" stroke="#38bdf8"/><text x="675" y="100" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">MCU ADC_IN</text><text x="675" y="114" fill="#7dd3fc" font-size="8" text-anchor="middle">Tụ 100n sát chân!</text>
  <!-- Guard ring around sensitive trace -->
  <rect x="484" y="76" width="132" height="72" rx="8" fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 2"/>
  <text x="550" y="72" fill="#4ade80" font-size="8" text-anchor="middle">Guard Ring (chống dòng rò bề mặt)</text>

  <g font-family="sans-serif" font-size="8.8">
    <text x="406" y="192" fill="#e2e8f0">• Tụ C (10nF–100nF C0G/X7R) đặt sát chân ADC giúp nạp nhanh tụ lấy mẫu nội.</text>
    <text x="406" y="209" fill="#e2e8f0">• Nguồn <tspan fill="#38bdf8" font-weight="700">VDDA / VREF+</tspan> lọc riêng qua Ferrite Bead + tụ 1µF // 100nF.</text>
    <text x="406" y="226" fill="#e2e8f0">• Cảm biến siêu nhạy (pH, Loadcell, ECG): dùng dây vi sai + Guard Ring</text>
    <text x="406" y="241" fill="#fde68a">  và tuyệt đối KHÔNG để dây PWM/Buck chạy song song cạnh dây Analog!</text>
  </g>
</svg>`,
        rules: [
          '**Kelvin Sensing 4 dây:** Bắt buộc dùng cho mọi mạch đo dòng bằng trở Shunt (sạc pin BMS, điều khiển động cơ FOC, đo công suất) — 2 dây Sense tách từ mép trong Pad, đi song song sát nhau để chống nhiễu từ trường.',
          '**Nguồn tham chiếu `VREF+` & `VDDA`:** Đừng dùng trực tiếp nguồn `3.3V` chung với LED/Wi-Fi làm điện áp tham chiếu nếu cần đo chính xác `12–16 bit` — dùng IC áp chuẩn ngoài (`TL431`, `REF3030`) + tụ lọc sạch!',
          '**Vòng Guard Ring:** Với tín hiệu dòng siêu nhỏ (nano-ampe / cảm biến trở kháng MΩ), bao 1 đường đồng nối điện thế đệm xung quanh để chặn dòng rò bề mặt qua lớp nhựa FR4 ẩm!'
        ],
        edaNotes: [
          '**EasyEDA / KiCad / Altium / Cadence:** Dùng **Net Tie** (chấm nối đồng ngắn) để nối 2 dây Kelvin Sense tách biệt khỏi dây dòng lớn ngay trên đúng Pad trở Shunt mà DRC vẫn báo 0 lỗi!'
        ]
      },

      {
        id: 'pcb-l9',
        num: 9,
        tier: 'Nâng cao · Không dây',
        badge: 'Cấp 9 · Thiết kế Mạch RF (Wi-Fi · BLE · LoRa · GPS)',
        title: 'Thiết kế Mạch RF & Ăng-ten 50Ω: Antenna Keepout, Coplanar Waveguide, Via Fence & Pi-Network',
        whyTitle: 'Tại sao bo mạch gắn module ESP32 / nRF52 / LoRa tự vẽ lại bắt sóng yếu gấp 10 lần bo DevKit của hãng?',
        whyText: 'Ở tần số `2.4 GHz` (Wi-Fi/BLE) hay `915 MHz` (LoRa), bất kỳ mảng đồng GND nào nằm ngay bên dưới ăng-ten PCB/Chip Antenna đều hoạt động như **tấm gương ngắn mạch trường điện từ**, hút sạch năng lượng bức xạ! Đường dẫn sóng từ chân RF ra ăng-ten bắt buộc phải là đường truyền chuẩn **`50Ω` (Coplanar Waveguide with Ground — CPWG)** ngắn nhất có thể, có **hàng rào Via GND 2 bên (`Via Fence`)** cách nhau `< 3–4mm` và chừa sẵn 3 linh kiện **mạch phối hợp Pi-Network (`C1 – L/R – C2`)** để cân chỉnh sóng (Matching) bằng máy VNA!',
        svgCaption: 'Hình 9: Thiết kế vùng RF 2.4GHz ĐÚNG (Vùng Keepout trống đồng toàn bộ các lớp + Đường 50Ω CPWG có Via Fence + Pi-Network) vs SAI (đổ đồng che ăng-ten).',
        svg: `<svg viewBox="0 0 760 274" class="pcb-svg" role="img" aria-label="Thiết kế mạch RF 50 ohm, Antenna Keepout, Via Fence và Pi-Network">
  <rect x="0" y="0" width="760" height="274" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">THIẾT KẾ MẠCH RF 2.4GHz / LoRa / GPS: ANTENNA KEEPOUT · 50Ω CPWG · VIA FENCE · PI-NETWORK</text>

  <!-- Left: GOOD RF Layout -->
  <rect x="18" y="40" width="446" height="218" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="30" y="59" fill="#4ade80" font-size="11" font-weight="700">✓ ĐÚNG: Keepout trống đồng mọi lớp + Đường 50Ω có Via Fence + Pi-Network</text>

  <!-- PCB GND body -->
  <rect x="30" y="72" width="290" height="148" rx="4" fill="#065f46" stroke="#10b981"/>
  <!-- Keepout Antenna Zone overhanging right -->
  <rect x="320" y="72" width="132" height="148" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="386" y="92" fill="#fde047" font-size="9.5" text-anchor="middle" font-weight="700">ANTENNA KEEPOUT</text>
  <text x="386" y="106" fill="#fef3c7" font-size="8.2" text-anchor="middle">CẮT TRỐNG ĐỒNG</text>
  <text x="386" y="118" fill="#fef3c7" font-size="8.2" text-anchor="middle">TẤT CẢ CÁC LỚP!</text>

  <!-- RF IC -->
  <rect x="44" y="112" width="74" height="68" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
  <text x="81" y="142" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">ESP32 /</text>
  <text x="81" y="156" fill="#7dd3fc" font-size="9" text-anchor="middle" font-weight="700">nRF52 RF</text>

  <!-- 50 ohm CPWG trace + clearance gap -->
  <rect x="118" y="135" width="208" height="22" fill="#0f172a"/>
  <line x1="118" y1="146" x2="348" y2="146" stroke="#f59e0b" stroke-width="6"/>
  <text x="218" y="108" fill="#fde68a" font-size="8.6" text-anchor="middle" font-weight="700">Đường truyền 50Ω CPWG (ngắn, bo cong)</text>

  <!-- Via Fence along both sides of 50 ohm line -->
  <g fill="#0f172a" stroke="#34d399" stroke-width="1.8">
    <circle cx="136" cy="126" r="3.5"/><circle cx="164" cy="126" r="3.5"/><circle cx="192" cy="126" r="3.5"/><circle cx="294" cy="126" r="3.5"/><circle cx="312" cy="126" r="3.5"/>
    <circle cx="136" cy="166" r="3.5"/><circle cx="164" cy="166" r="3.5"/><circle cx="192" cy="166" r="3.5"/><circle cx="294" cy="166" r="3.5"/><circle cx="312" cy="166" r="3.5"/>
  </g>
  <text x="164" y="186" fill="#86efac" font-size="8" text-anchor="middle">Via Fence (cách ≤ 3–4mm)</text>

  <!-- Pi-Network (C1 - Series - C2) -->
  <rect x="220" y="138" width="24" height="16" rx="2" fill="#38bdf8"/><text x="232" y="149" fill="#0f172a" font-size="7.5" text-anchor="middle" font-weight="700">0Ω/L</text>
  <rect x="206" y="156" width="14" height="22" rx="2" fill="#fbbf24"/><text x="213" y="170" fill="#0f172a" font-size="7" text-anchor="middle">C1</text>
  <rect x="246" y="156" width="14" height="22" rx="2" fill="#fbbf24"/><text x="253" y="170" fill="#0f172a" font-size="7" text-anchor="middle">C2</text>
  <text x="236" y="194" fill="#7dd3fc" font-size="8.2" text-anchor="middle" font-weight="700">Pi-Network (Cân VNA)</text>

  <!-- Meander PCB Antenna inside Keepout -->
  <path d="M348 146 L348 130 L368 130 L368 174 L388 174 L388 130 L408 130 L408 174 L428 174 L428 142" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
  <text x="386" y="196" fill="#fde68a" font-size="8.5" text-anchor="middle">Ăng-ten vươn ra mép bo!</text>
  <text x="240" y="244" fill="#bbf7d0" font-size="9" text-anchor="middle">Sóng bức xạ tự do 360° · Tầm phát đạt 100% thiết kế (50–100m+)!</text>

  <!-- Right: BAD RF Mistakes -->
  <rect x="478" y="40" width="264" height="218" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="490" y="59" fill="#f87171" font-size="11" font-weight="700">✗ 4 LỖI LÀM CHẾT SÓNG RF NGAY LẬP TỨC</text>
  <g font-family="sans-serif" font-size="8.8">
    <rect x="490" y="72" width="240" height="38" rx="5" fill="#1e293b" stroke="#ef4444"/>
    <text x="498" y="87" fill="#fca5a5" font-weight="700">1. Đổ đồng GND bên dưới ăng-ten:</text>
    <text x="498" y="101" fill="#e2e8f0">Mặt đồng chắn sóng → giảm tầm thu 80–95%!</text>

    <rect x="490" y="116" width="240" height="38" rx="5" fill="#1e293b" stroke="#ef4444"/>
    <text x="498" y="131" fill="#fca5a5" font-weight="700">2. Đặt pin / màn hình / vỏ kim loại đè lên:</text>
    <text x="498" y="145" fill="#e2e8f0">Lệch tần số cộng hưởng 2.4GHz sang băng khác!</text>

    <rect x="490" y="160" width="240" height="38" rx="5" fill="#1e293b" stroke="#ef4444"/>
    <text x="498" y="175" fill="#fca5a5" font-weight="700">3. Đi dây RF góc 90° hoặc nhảy Via nhiều:</text>
    <text x="498" y="189" fill="#e2e8f0">Phản xạ công suất ngược về PA làm nóng chip!</text>

    <rect x="490" y="204" width="240" height="42" rx="5" fill="#1e293b" stroke="#fbbf24"/>
    <text x="498" y="219" fill="#fde68a" font-weight="700">★ Mẹo thực chiến cho Module ESP32-WROOM:</text>
    <text x="498" y="233" fill="#e2e8f0">Đặt phần đầu ăng-ten nhô hẳn ra ngoài mép</text>
    <text x="498" y="243" fill="#e2e8f0">bo mạch (hoặc cắt khuyết nhựa FR4 dưới nó)!</text>
  </g>
</svg>`,
        rules: [
          '**Vùng Keepout ăng-ten tuyệt đối:** Với module ESP32/nRF52 có ăng-ten PCB tích hợp, đặt đầu ăng-ten ở **góc mép bo mạch** và tạo vùng cấm đồng (`Keepout`) trên **TẤT CẢ các lớp (L1, L2, L3, L4)** bên dưới & cách hai bên ăng-ten tối thiểu `10–15mm`!',
          '**Đường truyền 50Ω CPWG + Via Fence:** Tính chính xác bề rộng `W` và khe hở `G` hai bên mặt GND bằng máy tính trở kháng của xưởng; rải **hàng rào Via GND (`Via Fence`)** dọc 2 bên đường 50Ω cách nhau `< λ/10` (`~3–4mm` cho 2.4GHz), dùng góc **bo cung tròn (Curved)** thay vì góc nhọn!',
          '**Chừa sẵn mạch phối hợp Pi-Network (`C1 – Series – C2`, vỏ 0402/0603):** Ban đầu lắp con `0Ω` nối tiếp (bỏ trống `C1, C2`) để test — khi cho vào vỏ nhựa bị lệch trở kháng chỉ cần hàn tụ/cuộn cảm hiệu chỉnh bằng NanoVNA (chỉ ~1 triệu VNĐ) là đạt `S11 < -15dB`!'
        ],
        edaNotes: [
          '**EasyEDA / KiCad / Altium / Cadence:** Dùng công cụ **Via Stitching / Via Shielding** (Altium: `Tools → Via Stitching/Shielding → Add Shielding to Net`) tự động rải 2 hàng Via GND dọc theo dây RF 50Ω chỉ bằng 1 cú click!'
        ]
      },

      {
        id: 'pcb-l10',
        num: 10,
        tier: 'Nâng cao · Chuẩn Công Nghiệp',
        badge: 'Cấp 10 · Chống nhiễu EMI / EMC Toàn diện',
        title: 'Bản chất & 7 Quy tắc Vàng Chống Nhiễu EMI / EMC (Vượt Chuẩn CE / FCC & Chạy Bền Trong Nhà Máy)',
        whyTitle: 'Tại sao mạch chạy hoàn hảo trên bàn phòng lab nhưng mang vào nhà máy gần biến tần / động cơ lại liên tục treo hoặc trượt kiểm định EMC?',
        whyText: 'Nhiễu điện từ (EMI) chỉ truyền ra ngoài qua **2 con đường vật lý**: (1) **Bức xạ vòng dòng vi sai (Differential-Mode Loop)** tỷ lệ thuận với diện tích vòng dòng và bình phương tần số; (2) **Bức xạ đồng pha trên dây cáp cắm ngoài (Common-Mode Radiation)** — sợi cáp USB/nguồn dài 1m hoạt động như **ăng-ten lưỡng cực** phát sạch nhiễu cao tần từ bo mạch ra không khí (chỉ cần dòng nhiễu `5 µA` ở 100MHz cũng đủ rớt chuẩn FCC/CE!). Khóa chặt mặt GND đặc + chặn cửa ngõ cáp bằng **Common-Mode Choke + TVS + Lồng Via Stitching** giải quyết tới 95% bài toán EMC!',
        svgCaption: 'Hình 10: Kiến trúc phòng thủ EMI / EMC 4 lớp tại cửa ngõ bo mạch (TVS ESD + Common-Mode Choke + L2 Solid GND + Lồng Via Stitching + Luật 20H).',
        svg: `<svg viewBox="0 0 760 274" class="pcb-svg" role="img" aria-label="Kiến trúc chống nhiễu EMI EMC 4 lớp: TVS, Common-Mode Choke, Solid GND, Via Fence và Luật 20H">
  <rect x="0" y="0" width="760" height="274" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">KIẾN TRÚC PHÒNG THỦ EMI / EMC TOÀN DIỆN (VƯỢT CHUẨN CE / FCC &amp; CHỐNG NHIỄU NHÀ MÁY)</text>

  <!-- Main PCB boundary with Via Stitching Fence -->
  <rect x="130" y="46" width="608" height="172" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
  <!-- Perimeter Stitching Vias -->
  <g fill="#0f172a" stroke="#fbbf24" stroke-width="1.5">
    <circle cx="144" cy="58" r="3"/><circle cx="194" cy="58" r="3"/><circle cx="244" cy="58" r="3"/><circle cx="294" cy="58" r="3"/><circle cx="344" cy="58" r="3"/><circle cx="394" cy="58" r="3"/><circle cx="444" cy="58" r="3"/><circle cx="494" cy="58" r="3"/><circle cx="544" cy="58" r="3"/><circle cx="594" cy="58" r="3"/><circle cx="644" cy="58" r="3"/><circle cx="694" cy="58" r="3"/><circle cx="724" cy="58" r="3"/>
    <circle cx="144" cy="206" r="3"/><circle cx="194" cy="206" r="3"/><circle cx="244" cy="206" r="3"/><circle cx="294" cy="206" r="3"/><circle cx="344" cy="206" r="3"/><circle cx="394" cy="206" r="3"/><circle cx="444" cy="206" r="3"/><circle cx="494" cy="206" r="3"/><circle cx="544" cy="206" r="3"/><circle cx="594" cy="206" r="3"/><circle cx="644" cy="206" r="3"/><circle cx="694" cy="206" r="3"/><circle cx="724" cy="206" r="3"/>
  </g>
  <text x="580" y="74" fill="#fde047" font-size="8.8" text-anchor="middle" font-weight="700">Lồng Faraday: Via Stitching GND chạy kín mép bo (cách 5–10mm)</text>

  <!-- External Cable coming in from left -->
  <rect x="16" y="106" width="118" height="46" rx="6" fill="#7f1d1d" stroke="#ef4444" stroke-width="1.5"/>
  <text x="75" y="126" fill="#fecaca" font-size="9.5" text-anchor="middle" font-weight="700">CÁP NGOÀI</text>
  <text x="75" y="141" fill="#fca5a5" font-size="8.2" text-anchor="middle">USB / 24V / RS485</text>
  <text x="75" y="168" fill="#f87171" font-size="8.2" text-anchor="middle">(Ăng-ten phát/thu EMI!)</text>

  <!-- Stage 1: TVS ESD -->
  <rect x="150" y="88" width="96" height="84" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="198" y="106" fill="#fbbf24" font-size="9.5" text-anchor="middle" font-weight="700">Tầng 1: ESD</text>
  <text x="198" y="124" fill="#fff" font-size="9" text-anchor="middle">Diode TVS</text>
  <text x="198" y="139" fill="#fde68a" font-size="8.2" text-anchor="middle">+ PTC Quá dòng</text>
  <text x="198" y="156" fill="#86efac" font-size="8" text-anchor="middle">Xả sét 15kV ngay cửa!</text>

  <line x1="246" y1="130" x2="268" y2="130" stroke="#38bdf8" stroke-width="2.5"/>

  <!-- Stage 2: Common-Mode Choke + Filter -->
  <rect x="268" y="88" width="126" height="84" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="331" y="106" fill="#7dd3fc" font-size="9.5" text-anchor="middle" font-weight="700">Tầng 2: Lọc EMC</text>
  <text x="331" y="124" fill="#fff" font-size="9" text-anchor="middle">Common-Mode Choke</text>
  <text x="331" y="139" fill="#bae6fd" font-size="8.2" text-anchor="middle">+ Tụ lọc X/Y · Ferrite</text>
  <text x="331" y="156" fill="#86efac" font-size="8" text-anchor="middle">Chặn nhiễu đồng pha!</text>

  <line x1="394" y1="130" x2="416" y2="130" stroke="#38bdf8" stroke-width="2.5"/>

  <!-- Stage 3: Clean Internal Core -->
  <rect x="416" y="88" width="154" height="84" rx="6" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="493" y="106" fill="#93c5fd" font-size="9.5" text-anchor="middle" font-weight="700">Tầng 3: Lõi Sạch (L2 GND)</text>
  <text x="493" y="124" fill="#fff" font-size="9" text-anchor="middle">MCU + Buck Hot Loop nhỏ</text>
  <text x="493" y="139" fill="#bfdbfe" font-size="8.2" text-anchor="middle">Tụ 100nF + Trở 33Ω SPI</text>
  <text x="493" y="156" fill="#fde68a" font-size="8" text-anchor="middle">Luật 20H: Thụt mặt PWR L3!</text>

  <line x1="570" y1="130" x2="590" y2="130" stroke="#a78bfa" stroke-width="2.5"/>

  <!-- Stage 4: Firmware EMC Tricks -->
  <rect x="590" y="88" width="132" height="84" rx="6" fill="#312e81" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="656" y="106" fill="#ddd6fe" font-size="9.5" text-anchor="middle" font-weight="700">Tầng 4: Firmware</text>
  <text x="656" y="124" fill="#fff" font-size="8.8" text-anchor="middle">Hạ GPIO Slew Rate</text>
  <text x="656" y="139" fill="#e9d5ff" font-size="8.2" text-anchor="middle">Bật Spread-Spectrum</text>
  <text x="656" y="156" fill="#86efac" font-size="8" text-anchor="middle">Giảm đỉnh nhiễu 6–10dB!</text>

  <!-- Bottom summary bar -->
  <rect x="18" y="228" width="724" height="34" rx="6" fill="#1e293b" stroke="#475569"/>
  <text x="380" y="249" fill="#fde68a" font-size="9.5" text-anchor="middle" font-weight="700">★ Nhớ bản chất EMC: Giảm diện tích vòng dòng + Chặn nhiễu tại cửa ngõ cáp + Mặt L2 Solid GND liên tục = Vượt chuẩn EMC ngay lần đo đầu!</text>
</svg>`,
        rules: [
          '**Chặn nhiễu ngay cửa ngõ cáp (I/O Filtering):** Mọi dây cáp thò ra khỏi vỏ (USB, Nguồn 12/24V, RS485, Ethernet) đều phải đi qua **TVS ESD + Common-Mode Choke** đặt ngay sát cổng cắm!',
          '**Luật 20H trên PCB 4 lớp:** Kéo thụt biên của mặt phẳng nguồn `L3 Power` vào bên trong sâu hơn mặt phẳng `L2 Solid GND` một khoảng `~1–2mm` để chặn phát xạ mép bo (Edge Radiation).',
          '**Vũ khí bí mật từ Firmware (0 đồng phần cứng!):** Trong STM32CubeMX / thanh ghi `GPIOx->OSPEEDR`, **CHỈ đặt tốc độ `LOW` hoặc `MEDIUM`** cho các chân LED, nút nhấn, UART chậm, I2C — đặt bừa `VERY HIGH SPEED` tạo sườn xung `1ns` bắn nhiễu harmonics lên tận 500MHz!',
          '**Vỏ Shielding / Nối đất khung máy (Chassis GND):** Nối vỏ kim loại cổng USB-C qua mạch lọc `1MΩ // 4.7nF (hoặc Ferrite Bead)` về GND để vừa xả tĩnh điện ESD, vừa không tạo vòng lặp Ground Loop 50Hz.'
        ],
        edaNotes: [
          '**EasyEDA / KiCad / Altium / Cadence:** Dùng quy tắc **Keepout / Pullback** cho mặt Power L3 thụt vào `1mm` so với viền bo; chạy **Via Stitching** quanh chu vi bo (cách `5–10mm`) biến bo mạch thành một lồng chắn nhiễu Faraday!'
        ]
      },

      {
        id: 'pcb-l11',
        num: 11,
        tier: 'Nâng cao · High-Speed',
        badge: 'Cấp 11 · Stackup 4–6 Lớp, Vi Sai & Length Tuning',
        title: 'Stackup 4–6 Lớp, Kiểm soát Trở kháng (50Ω · 90Ω · 100Ω), Luật 3W & Cân bằng Độ dài Serpentine',
        whyTitle: 'Tại sao lên 4 lớp giúp chống nhiễu hơn 20 lần và làm sao đi dây USB / Ethernet / DDR không lệch pha?',
        whyText: 'Trên PCB 4 lớp (`L1 Signal | L2 Solid GND | L3 Power | L4 Signal`), lớp cách điện Prepreg giữa L1 và L2 chỉ mỏng **`0.1–0.2mm`** (mỏng hơn gấp 8–15 lần bo 2 lớp `1.6mm`), khóa chặt từ trường giữa dây và mặt đất! Kết hợp **Luật 3W** (khe hở ≥ `2W` giữa các đường nhanh) + **Cặp vi sai (`90Ω` USB, `100Ω` Ethernet, `120Ω` CAN)** + **uốn rắn Serpentine** giúp tín hiệu hàng trăm Mbps đến đích đồng thời với mắt tín hiệu mở rộng rõ nét.',
        svgCaption: 'Hình 11: Mặt cắt Stackup 4 Lớp chuẩn vàng, Hình học Cặp Vi Sai & Kỹ thuật Luật 3W + Serpentine Length Matching.',
        svg: `<svg viewBox="0 0 760 272" class="pcb-svg" role="img" aria-label="Stackup 4 lớp, trở kháng vi sai, Luật 3W và uốn rắn Serpentine">
  <rect x="0" y="0" width="760" height="272" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">STACKUP 4–6 LỚP · TRỞ KHÁNG VI SAI (90Ω/100Ω) · LUẬT 3W · SERPENTINE LENGTH TUNING</text>
  <rect x="18" y="42" width="352" height="212" rx="8" fill="#1e293b" stroke="#6366f1" stroke-width="1.5"/>
  <text x="32" y="62" fill="#c7d2fe" font-size="10.8" font-weight="700">Stackup 4 Lớp Chuẩn (Tổng 1.6mm · JLC04161H)</text>
  <rect x="34" y="76" width="204" height="14" rx="2" fill="#f59e0b"/><text x="136" y="87" fill="#0f172a" font-size="8.8" text-anchor="middle" font-weight="700">L1 TOP: Signal + Linh kiện</text><text x="246" y="87" fill="#fde68a" font-size="8.8">← USB/RF/Clock</text>
  <rect x="34" y="90" width="204" height="18" fill="#14532d"/><text x="136" y="102" fill="#86efac" font-size="8.2" text-anchor="middle">Prepreg mỏng H ≈ 0.1–0.2mm</text><text x="246" y="102" fill="#4ade80" font-size="8.8" font-weight="700">★ SIÊU MỎNG!</text>
  <rect x="34" y="108" width="204" height="15" rx="2" fill="#10b981"/><text x="136" y="119" fill="#022c22" font-size="8.8" text-anchor="middle" font-weight="700">L2: SOLID GND PLANE (100%)</text><text x="246" y="119" fill="#6ee7b7" font-size="8.8">← Chuẩn EMI</text>
  <rect x="34" y="123" width="204" height="58" fill="#334155"/><text x="136" y="150" fill="#cbd5e1" font-size="9.2" text-anchor="middle" font-weight="700">FR-4 CORE (~1.1 mm)</text><text x="136" y="164" fill="#94a3b8" font-size="8.2" text-anchor="middle">Lõi cứng trung tâm</text>
  <rect x="34" y="181" width="204" height="15" rx="2" fill="#ef4444"/><text x="136" y="192" fill="#fff" font-size="8.8" text-anchor="middle" font-weight="700">L3: POWER (thụt 20H) / GND</text><text x="246" y="192" fill="#fca5a5" font-size="8.8">← Nguồn 3V3/5V</text>
  <rect x="34" y="196" width="204" height="18" fill="#14532d"/><text x="136" y="208" fill="#86efac" font-size="8.2" text-anchor="middle">Prepreg mỏng H ≈ 0.1–0.2mm</text>
  <rect x="34" y="214" width="204" height="14" rx="2" fill="#3b82f6"/><text x="136" y="225" fill="#fff" font-size="8.8" text-anchor="middle" font-weight="700">L4 BOTTOM: Signal + GND</text>
  <text x="194" y="246" fill="#cbd5e1" font-size="8.3" text-anchor="middle">6 lớp (DDR/Linux): Sig | GND | Sig | PWR | GND | Sig</text>

  <rect x="384" y="42" width="358" height="212" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="1.5"/>
  <text x="398" y="62" fill="#4ade80" font-size="10.8" font-weight="700">Luật 3W &amp; Uốn Rắn Bù Độ Dài (Serpentine)</text>
  <!-- 3W -->
  <rect x="400" y="76" width="144" height="10" rx="2" fill="#38bdf8"/>
  <rect x="400" y="106" width="144" height="10" rx="2" fill="#a78bfa"/>
  <text x="472" y="100" fill="#fde047" font-size="8.5" text-anchor="middle" font-weight="700">↕ Khe trống ≥ 2W (Luật 3W)</text>
  <text x="642" y="92" fill="#e2e8f0" font-size="8.5" text-anchor="middle">Giảm &gt; 70% Crosstalk</text>
  <text x="642" y="106" fill="#94a3b8" font-size="8.2" text-anchor="middle">giữa Clock / SPI / Analog</text>
  <!-- Diff Pair Serpentine -->
  <path d="M400 144 L724 144" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
  <text x="412" y="136" fill="#fde68a" font-size="8.8" font-weight="700">D+ (90Ω USB / 100Ω ETH)</text>
  <path d="M400 158 L480 158 C488 158 488 188 498 188 C508 188 508 158 518 158 C528 158 528 188 538 188 C548 188 548 158 558 158 L724 158" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
  <text x="412" y="174" fill="#7dd3fc" font-size="8.8" font-weight="700">D-</text>
  <text x="562" y="206" fill="#bbf7d0" font-size="8.8" text-anchor="middle" font-weight="700">Uốn rắn ngay gần điểm phát sinh lệch · ΔL &lt; 1–2mm (USB)</text>
  <text x="398" y="226" fill="#cbd5e1" font-size="8.5">• 50Ω: RF/Clock/SDRAM · 90Ω Diff: USB · 100Ω Diff: Ethernet/HDMI · 120Ω: CAN/RS485</text>
  <text x="398" y="242" fill="#94a3b8" font-size="8.3">• Đổi lớp cặp vi sai → đặt cặp Via đối xứng + 2 Via GND ngay sát bên!</text>
</svg>`,
        rules: [
          '**Lên thẳng 4 lớp cho mọi mạch STM32/ESP32 nghiêm túc:** Chi phí 4 lớp tại JLCPCB giờ cực rẻ nhưng giảm nhiễu và dễ đi dây vượt trội gấp nhiều lần 2 lớp.',
          '**Kiểm tra Stackup xưởng trước khi kéo dây vi sai:** Nhập bảng độ dày `H` và hằng số điện môi `εr` của nhà máy vào công cụ Impedance để lấy đúng cặp số `(W, S)`.',
          '**Cấm tạo nhánh cụt (Stub)** trên đường tốc độ cao và giữ 2 dây cặp vi sai đi song song cùng lớp, cùng chiều dài!'
        ],
        edaNotes: [
          '**EasyEDA Pro:** `Design → Layer Stack Manager` + `Route → Differential Pair Routing` + `Equal Length Tuning`.',
          '**KiCad:** Phím `6` (Diff Pair), `7` (Length Tune), `8` (Skew Tune).',
          '**Altium Designer:** `Layer Stack Manager → Impedance (Simbeor)` + `Interactive Diff Pair Length Tuning (T→R)`.',
          '**Cadence Allegro:** `Cross-section Editor` + `Constraint Manager → Electrical` + `Route → Delay Tune` (mạnh số 1 ngành!).'
        ]
      },

      {
        id: 'pcb-l12',
        num: 12,
        tier: 'Sản xuất & Đóng điện thật',
        badge: 'Cấp 12 · DFM/PCBA & Bring-up 4 Bước',
        title: 'Xuất Hồ sơ Đặt Xưởng (Gerber · Drill · BOM · CPL), Kiểm chứng 3D/DFM & Đóng điện Bring-up 4 Bước',
        whyTitle: 'Tại sao 10 phút kiểm tra DFM & đóng điện đúng 4 bước giúp bạn KHÔNG BAO GIỜ làm cháy mạch mới?',
        whyText: 'Trước khi gửi file đi sản xuất, luôn tự kiểm lại bộ **Gerber + Drill + BOM + CPL** trên trình xem độc lập và xoay 3D Preview soi từng dấu chấm Pin 1 IC. Khi bo mạch về tay, tuyệt đối không cắm thẳng nguồn dòng cao: luôn làm đúng **4 bước Bring-up (Cold Test đo chập → Nguồn giới hạn dòng 50–100mA → Đo từng Rail áp → Nạp SWD Self-Test)**!',
        svgCaption: 'Hình 12: Bộ 4 hồ sơ sản xuất PCBA chuẩn nhà máy & Quy trình Bring-up 4 bước an toàn tuyệt đối.',
        svg: `<svg viewBox="0 0 760 245" class="pcb-svg" role="img" aria-label="Bộ hồ sơ xuất Gerber BOM CPL và quy trình Bring-up 4 bước">
  <rect x="0" y="0" width="760" height="245" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">BỘ HỒ SƠ SẢN XUẤT PCBA CHUẨN XƯỞNG &amp; QUY TRÌNH ĐÓNG ĐIỆN BRING-UP 4 BƯỚC</text>
  <g font-family="sans-serif">
    <rect x="18" y="42" width="172" height="74" rx="8" fill="#1e3a8a" stroke="#60a5fa"/>
    <text x="104" y="62" fill="#fff" font-size="10.8" text-anchor="middle" font-weight="700">1. Gerber + Drill (.zip)</text>
    <text x="104" y="79" fill="#bfdbfe" font-size="8.8" text-anchor="middle">Cu (L1..L4) · Soldermask</text>
    <text x="104" y="93" fill="#bfdbfe" font-size="8.8" text-anchor="middle">Silkscreen · Edge.Cuts</text>
    <text x="104" y="107" fill="#fde68a" font-size="8.3" text-anchor="middle">+ File khoan PTH/NPTH (.drl)</text>
    <rect x="202" y="42" width="172" height="74" rx="8" fill="#0e7490" stroke="#22d3ee"/>
    <text x="288" y="62" fill="#fff" font-size="10.8" text-anchor="middle" font-weight="700">2. BOM (.csv)</text>
    <text x="288" y="79" fill="#cffafe" font-size="8.8" text-anchor="middle">Designator (R1, U1...)</text>
    <text x="288" y="93" fill="#cffafe" font-size="8.8" text-anchor="middle">Value · Footprint</text>
    <text x="288" y="107" fill="#fde68a" font-size="8.3" text-anchor="middle">+ Mã linh kiện LCSC / MPN</text>
    <rect x="386" y="42" width="172" height="74" rx="8" fill="#065f46" stroke="#34d399"/>
    <text x="472" y="62" fill="#fff" font-size="10.8" text-anchor="middle" font-weight="700">3. CPL / Pick&amp;Place</text>
    <text x="472" y="79" fill="#d1fae5" font-size="8.8" text-anchor="middle">Tọa độ X, Y · Layer</text>
    <text x="472" y="93" fill="#d1fae5" font-size="8.8" text-anchor="middle">Góc xoay Rotation (0–360°)</text>
    <text x="472" y="107" fill="#fde68a" font-size="8.3" text-anchor="middle">Soi kỹ chấm Pin 1 trên 3D!</text>
    <rect x="570" y="42" width="172" height="74" rx="8" fill="#78350f" stroke="#fbbf24"/>
    <text x="656" y="62" fill="#fff" font-size="10.8" text-anchor="middle" font-weight="700">4. Kiểm chứng DFM</text>
    <text x="656" y="79" fill="#fef3c7" font-size="8.8" text-anchor="middle">DRC = 0 lỗi · Unrouted = 0</text>
    <text x="656" y="93" fill="#fef3c7" font-size="8.8" text-anchor="middle">Mở lại bằng Gerber Viewer</text>
    <text x="656" y="107" fill="#fde68a" font-size="8.3" text-anchor="middle">Xoay 3D soi cấn vỏ hộp!</text>
  </g>
  <rect x="18" y="132" width="724" height="98" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="32" y="153" fill="#ddd6fe" font-size="11.2" font-weight="700">QUY TRÌNH ĐÓNG ĐIỆN BRING-UP 4 BƯỚC AN TOÀN (KHÔNG BAO GIỜ CHÁY MẠCH MỚI!)</text>
  <g font-family="sans-serif" text-anchor="middle">
    <rect x="32" y="164" width="162" height="54" rx="6" fill="#0f172a" stroke="#38bdf8"/>
    <text x="113" y="182" fill="#38bdf8" font-size="9.8" font-weight="700">B1. Cold Test (Tắt điện)</text>
    <text x="113" y="197" fill="#cbd5e1" font-size="8.4">Đo R(VCC–GND) bằng DMM</text>
    <text x="113" y="210" fill="#86efac" font-size="8.4">Chập (&lt;10Ω) → CẤM cấp điện!</text>
    <rect x="208" y="164" width="162" height="54" rx="6" fill="#0f172a" stroke="#fbbf24"/>
    <text x="289" y="182" fill="#fbbf24" font-size="9.8" font-weight="700">B2. Nguồn Giới hạn dòng</text>
    <text x="289" y="197" fill="#cbd5e1" font-size="8.4">Đặt PSU giới hạn ~50–100mA</text>
    <text x="289" y="210" fill="#fde68a" font-size="8.4">Quan sát dòng &amp; sờ nhiệt nhẹ</text>
    <rect x="384" y="164" width="162" height="54" rx="6" fill="#0f172a" stroke="#34d399"/>
    <text x="465" y="182" fill="#34d399" font-size="9.8" font-weight="700">B3. Đo chuẩn các Rail áp</text>
    <text x="465" y="197" fill="#cbd5e1" font-size="8.4">5.0V · 3.3V ±2% · VDDA</text>
    <text x="465" y="210" fill="#86efac" font-size="8.4">Soi Ripple &lt; 50mVpp bằng Osc</text>
    <rect x="560" y="164" width="166" height="54" rx="6" fill="#0f172a" stroke="#c084fc"/>
    <text x="643" y="182" fill="#c084fc" font-size="9.8" font-weight="700">B4. Nạp SWD &amp; Self-Test</text>
    <text x="643" y="197" fill="#cbd5e1" font-size="8.4">Nhận Chip ID → Nháy LED</text>
    <text x="643" y="210" fill="#e9d5ff" font-size="8.4">Test UART · I2C Scan · RF</text>
  </g>
</svg>`,
        rules: [
          '**Kiểm tra lại file Gerber đã xuất** bằng trình xem độc lập (JLCPCB Gerber Viewer / KiCad GerbView) và soi 100% hướng chấm Pin 1 IC trên 3D Preview trước khi thanh toán.',
          '**Đặt đủ Test Point & Silkscreen rõ ràng:** Ghi tên mạch, `Rev 1.0`, cực tính `+ / -`, tên chân Header (`3V3 GND TX RX SWDIO SWCLK`) và đặt lỗ móc mass GND cho que đo Oscilloscope.',
          '**Hàn & đo nguồn TRƯỚC khi hàn MCU (nếu tự hàn tay):** Giúp bảo vệ con chip đắt tiền khỏi mọi lỗi nguồn vọt áp!'
        ],
        edaNotes: [
          '**EasyEDA:** 1 click **`Fabrication → One-click Order PCB/SMT`** đẩy thẳng Gerber + BOM + CPL sang JLCPCB tự động khớp 100% góc xoay!',
          '**KiCad:** Dùng plugin miễn phí **Fabrication Toolkit** xuất 1 phát đủ gói chuẩn JLCPCB/PCBWay.',
          '**Altium Designer:** Dùng file **`.OutJob`** xuất đồng loạt Gerber X2, NC Drill, BOM, Pick&Place, Draftsman PDF.',
          '**Cadence Allegro:** `Manufacture → Artwork` (Gerber/ODB++) + `NC Drill` + `Export → Placement`.'
        ]
      }
    ],

    // === SO SÁNH & HƯỚNG DẪN 4 PHẦN MỀM EDA HÀNG ĐẦU ===
    edaComparison: {
      roadmapTip: 'Lộ trình chọn phần mềm EDA thông minh nhất (học bản chất vật lý 1 lần, dùng được mọi công cụ): **Người mới / làm mẫu nhanh** → **EasyEDA Pro** (liên thông LCSC/JLCPCB cực nhanh) hoặc **KiCad 8/9** (mã nguồn mở 100%, chuẩn kỹ sư độc lập) → **Đi làm tại Việt Nam** → **Altium Designer** (80% doanh nghiệp VN tuyển dụng) → **Tập đoàn đa quốc gia / High-Speed 6–16 lớp** → **Cadence OrCAD / Allegro**!',
      headers: ['Tiêu chí thực chiến', 'EasyEDA (Std / Pro)', 'KiCad 8 / 9 (Open-Source)', 'Altium Designer (DN VN)', 'Cadence OrCAD / Allegro'],
      rows: [
        ['Đối tượng & Thế mạnh', 'Cực nhanh cho người mới, sinh viên & làm mạch mẫu IoT; chạy cả Web & Desktop miễn phí', 'Miễn phí 100%, không giới hạn lớp/kích thước, cộng đồng quốc tế mạnh, làm chủ hoàn toàn file local', 'Chuẩn tuyển dụng số 1 tại VN (~80% cty IoT, Robotics, Điện tử), giao diện All-in-One mượt', 'Chuẩn vàng tập đoàn toàn cầu (Intel, Bosch, Renesas, Apple, NVIDIA) cho bo DDR4/5, RF, 8–16 lớp'],
        ['Tìm linh kiện & Thư viện', '**Đỉnh nhất cho làm mẫu:** tích hợp trực tiếp kho **LCSC** (hơn 1 triệu mã, xem tồn kho & giá thật)', 'Thư viện gốc phong phú + SnapEDA / UltraLibrarian / plugin JLCPCB Tools', 'Manufacturer Part Search (Octopart) + **IPC Compliant Footprint Wizard** sinh luôn 3D STEP', 'OrCAD CIS nối CSDL ERP doanh nghiệp + Padstack Editor kiểm soát tới từng lớp đồng/mặt nạ'],
        ['Thiết lập Luật (DRC)', 'Trực quan theo Net Class (`Design → Design Rule`), bản Pro hỗ trợ Diff Pair & Stackup rất tốt', '`Board Setup → Constraints` + Custom DRC Rules dạng text mạnh mẽ', '`Design → Rules` phân cấp Query cực linh hoạt + Simbeor Impedance Solver', '**Constraint Manager** đỉnh cao ngành: tách Physical / Spacing / Electrical siêu chặt'],
        ['Phím tắt & Thao tác vàng', '`W` (vẽ dây), `V` (Via), `Shift+B` (đổ đồng), `Ctrl+Shift+X` (Cross-probe)', '`X` (vẽ dây), `V` (Via), `6` (Diff Pair), `B` (đổ đồng), `Alt+3` (xem 3D)', '`P→T` (vẽ dây), `*` (đổi lớp+Via), `2/3` (2D/3D), `Shift+S` (soi 1 lớp)', '`F3` (Add Connect), Dynamic Copper tự né dây real-time, `Delay Tune` chuẩn DDR'],
        ['Xuất Sản xuất PCBA', '**1-click** đẩy thẳng Gerber + BOM + CPL sang JLCPCB không lo lệch góc xoay!', 'Plugin **Fabrication Toolkit** 1 click xuất trọn bộ chuẩn JLCPCB/PCBWay', 'File **`.OutJob`** tự động hóa Gerber X2, Drill, BOM, Pick&Place, Draftsman', '`Artwork` (Gerber / ODB++ / IPC-2581) + `NC Drill` + kiểm tra Valor DFM'],
        ['Giai đoạn nên học', 'Tháng 5–6 (làm bo đầu tay chạy thật ngay trong 1 tuần!)', 'Tháng 6–7 (rèn chuẩn mực Footprint, Stackup, Git quản lý bản vẽ)', 'Tháng 8–12 (làm Đồ án 4 lớp & chuẩn bị CV xin việc phần cứng VN)', 'Hướng B (Tháng 13–18, bo Embedded Linux SoM / High-Speed / Automotive)']
      ]
    },

    // === CHECKLIST 26 ĐIỂM SOÁT MẠCH TRƯỚC KHI ĐẶT XƯỞNG ===
    checklist: [
      { id: 'pcb-c01', cat: 'BOM/Part', text: 'Tụ nguồn MLCC chọn loại `X7R/X5R` cỡ `≥ 0603/0805` với áp định mức `≥ 2×` áp chạy (tránh bẫy tụt DC Bias!).' },
      { id: 'pcb-c02', cat: 'BOM/Part', text: 'Tụ tải thạch anh & mạch RF chọn đúng chất điện môi **`C0G / NP0`**; cuộn cảm Buck là loại Shielded có **`I_sat ≥ 1.3× I_peak`**.' },
      { id: 'pcb-c03', cat: 'BOM/Part', text: 'MOSFET đã tra đúng `R_DS(on)` tại mức `V_GS = 3.3V`; mọi mã linh kiện đều trạng thái **ACTIVE** và còn hàng LCSC/DigiKey.' },
      { id: 'pcb-c04', cat: 'Footprint', text: 'Đã đối chiếu 100% Pinout & Land Pattern theo Datasheet (đặc biệt SOT-23 MOSFET, Diode, Connector) và kiểm tra dấu chấm **Pin 1**.' },
      { id: 'pcb-c05', cat: 'Footprint', text: 'Với chip QFN/Power Pad: đã chia lưới `Solder Paste` ô cửa sổ `50–60%` + cắm Via nhiệt nối GND.' },
      { id: 'pcb-c06', cat: 'Schematic', text: 'Chạy ERC đạt **0 Errors**; đã gắn No-Connect cho chân bỏ trống; chân Input/BOOT0/EN/CS có trở kéo Pull-up/down tránh thả nổi.' },
      { id: 'pcb-c07', cat: 'Schematic', text: 'USB-C có đủ 2 điện trở `5.1kΩ` độc lập trên chân CC1 và CC2 xuống GND.' },
      { id: 'pcb-c08', cat: 'Schematic', text: 'Cổng nạp SWD có đủ `3V3, GND, SWDIO, SWCLK, NRST`; chân `NRST` có tụ `100nF`; I2C có trở kéo ngoài `4.7kΩ/2.2kΩ`.' },
      { id: 'pcb-c09', cat: 'Schematic', text: 'Đường xung nhịp nhanh (`SPI_SCK`, `SDIO_CLK`, `RMII`) có trở nối tiếp **Series Termination `22–33Ω`** đặt sát chân phát.' },
      { id: 'pcb-c10', cat: 'Placement', text: 'Lỗ bắt vít (chừa trống bán kính `≥ 3mm`) và toàn bộ Connector nằm đúng tọa độ cơ khí mép bo mạch.' },
      { id: 'pcb-c11', cat: 'Placement', text: 'Mỗi cặp chân `VDD/VSS` của MCU có tụ Decoupling `100nF` đặt cách chân **`< 2mm`**; tụ gốm cách mép cắt V-cut `≥ 1.5mm`.' },
      { id: 'pcb-c12', cat: 'Placement', text: 'Thạch anh & 2 tụ tải đặt sát chân `OSC` (`< 5mm`), KHÔNG có dây tín hiệu chạy dưới bụng.' },
      { id: 'pcb-c13', cat: 'Placement', text: 'Tách rõ vùng Nguồn xung (Buck) ra xa vùng Analog/ADC nhạy nhiễu; toàn bộ IC xoay chấm Pin 1 đồng nhất hướng.' },
      { id: 'pcb-c14', cat: 'Power/EMC', text: 'Cổng nguồn & tín hiệu ngoài có đủ **PTC + TVS ESD + Common-Mode Choke** đặt NGAY SÁT cửa ngõ cổng cắm.' },
      { id: 'pcb-c15', cat: 'Power/EMC', text: 'Vòng **Hot Loop** mạch Buck siêu gọn; nút `SW` nhỏ; dây hồi tiếp `FB` KHÔNG chạy dưới cuộn cảm L.' },
      { id: 'pcb-c16', cat: 'Power/EMC', text: 'Mạch đo dòng Shunt đấu đúng **Kelvin Sensing 4 dây** từ mép trong Pad; tụ lọc RC đặt sát chân ADC.' },
      { id: 'pcb-c17', cat: 'RF/Ant', text: '(Nếu có Wi-Fi/BLE/LoRa): Đã cắt trống đồng **Antenna Keepout TẤT CẢ các lớp**, đường `50Ω CPWG` có Via Fence & Pi-Network.' },
      { id: 'pcb-c18', cat: 'Routing', text: 'Dây nguồn chính đủ bề rộng theo IPC-2221; Via dòng lớn đặt `≥ 2–4 Via` song song; không bẻ góc nhọn 90°.' },
      { id: 'pcb-c19', cat: 'Routing', text: 'Mặt phẳng **`L2 Solid GND`** liền mạch 100% (KHÔNG cắt rãnh dưới dây nhanh); mặt Power L3 thụt vào theo **Luật 20H**.' },
      { id: 'pcb-c20', cat: 'Routing', text: 'Cặp vi sai USB `D+/D-` (`90Ω`) cân bằng độ dài (`ΔL < 2mm`); tín hiệu nhanh tuân thủ **Luật 3W**, không nhánh cụt Stub.' },
      { id: 'pcb-c21', cat: 'Routing', text: 'Đặt lồng **Via Stitching** nối GND quanh chu vi bo (5–10mm) và gần các điểm tín hiệu đổi lớp.' },
      { id: 'pcb-c22', cat: 'Safety', text: '(Nếu có AC 220V / Relay tải cao): Clearance/Creepage `≥ 3.5–4.0mm` + cắt rãnh cách ly (**Milled Slot**), không đổ GND sang vùng AC.' },
      { id: 'pcb-c23', cat: 'DFM/3D', text: 'Chạy DRC đạt **0 Errors** & **0 Unrouted Nets**; đã xóa đảo đồng chết (Dead Copper); 2 đầu R/C SMD cân đối nhiệt (tránh Tombstoning).' },
      { id: 'pcb-c24', cat: 'DFM/3D', text: 'Chữ Silkscreen rõ ràng (`≥ 0.8mm`), KHÔNG đè lên Pad hàn, ghi rõ cực `+ / -`, tên chân Header & `Rev 1.0`.' },
      { id: 'pcb-c25', cat: 'DFM/3D', text: 'Đã xoay kiểm tra mô hình **3D View** đảm bảo linh kiện cao không va chạm và không cấn vỏ hộp.' },
      { id: 'pcb-c26', cat: 'DFM/3D', text: 'Đã mở lại file `Gerber + Drill` bằng Gerber Viewer độc lập và soi dấu chấm Pin 1 trên bảng **3D Preview PCBA** của xưởng!' }
    ]
  };

  window.LexiApp.EMBEDDED_PCB_ACADEMY = PCB_ACADEMY;

  // === BỔ SUNG +20 QUIZ CHUYÊN SÂU THIẾT KẾ MẠCH PCB · BOM · FOOTPRINT · RF · EMC (q101 -> q120, TỔNG 120 CÂU) ===
  const PCB_QUIZZES = [
    {
      id: 'q101', stage: 'E3',
      q: 'Trong quy trình vẽ Sơ đồ Nguyên lý (Schematic) chuẩn kỹ sư, dòng chảy tín hiệu và hướng nguồn/GND nên bố trí như thế nào?',
      opts: [
        'Đặt ngẫu nhiên miễn nối đủ dây',
        'Tín hiệu chảy từ Trái → Phải (Nguồn/Vào → MCU → Ra), ký hiệu nguồn dương (+3V3/+5V) hướng LÊN trên, GND hướng XUỐNG dưới',
        'GND hướng lên trên, nguồn dương hướng xuống dưới',
        'Nối 4 dây giao nhau tại 1 điểm cho gọn'
      ],
      ans: 1,
      exp: 'Bố cục Trái→Phải, +VCC lên trên, GND xuống dưới là chuẩn quốc tế giúp bất kỳ kỹ sư nào đọc 5 giây cũng hiểu và phát hiện ngay lỗi nối nhầm!'
    },
    {
      id: 'q102', stage: 'E3',
      q: 'Trong bước bố trí linh kiện (Component Placement), dòng điện cấp từ nguồn vào chân `VDD` của MCU nên đi theo thứ tự vật lý nào?',
      opts: [
        'Nguồn → Chân VDD MCU → chạy vòng ra tụ 100nF cách đó 2cm',
        'Nguồn → qua thẳng chân tụ Decoupling `100nF` đặt sát chân chip (`< 2mm`) → vào ngay chân `VDD` của MCU',
        'Không cần tụ 100nF nếu đã có tụ 10µF ở cổng USB',
        'Nối tụ 100nF nối tiếp trên đường VDD'
      ],
      ans: 1,
      exp: 'Tụ `100nF` đặt ngay sát chân chip đóng vai trò "bể chứa điện tích cao tần" với độ tự cảm vòng (ESL) nhỏ nhất khi lõi số chuyển mạch ở hàng chục MHz.'
    },
    {
      id: 'q103', stage: 'E3',
      q: 'Trong thiết kế mạch nguồn xung Buck Converter, dây hồi tiếp áp (`FB - Feedback`) TUYỆT ĐỐI không nên đi qua vị trí nào trên PCB?',
      opts: [
        'Đi gần tụ đầu ra C_OUT',
        'Đi chạy băng qua ngay dưới bụng cuộn cảm công suất L hoặc sát nút chuyển mạch SW đang dao động mạnh',
        'Đi tới cầu phân áp phản hồi gần chân IC',
        'Đi trên lớp tín hiệu có mặt GND che chắn'
      ],
      ans: 1,
      exp: 'Chân `FB` có trở kháng rất cao nên cực kỳ nhạy nhiễu từ trường từ cuộn cảm L và điện trường từ nút SW — nếu dính nhiễu vòng hồi tiếp sẽ dao động làm vọt áp hoặc sập nguồn!'
    },
    {
      id: 'q104', stage: 'E3',
      q: 'Luật **3W** khi đi dây các đường tín hiệu nhanh song song trên PCB có ý nghĩa gì?',
      opts: [
        'Mỗi dây chỉ chịu tối đa 3 Watt',
        'Khoảng cách tâm-đến-tâm giữa 2 dây song song tối thiểu bằng 3 lần bề rộng dây (`3W`, tức khe hở trống ≥ `2W`) để giảm > 70% nhiễu xuyên âm (Crosstalk)',
        'Phải dùng đúng 3 lớp đồng',
        'Chỉ áp dụng cho mạch 1 lớp'
      ],
      ans: 1,
      exp: 'Giữ khe trống tối thiểu `2W` (tâm-tâm `3W`) giữa dây Clock, SPI tốc độ cao và dây Analog giúp triệt tiêu phần lớn nhiễu ghép điện dung/cảm ứng giữa các đường dây.'
    },
    {
      id: 'q105', stage: 'E3',
      q: 'Vì sao khi đổ vùng đồng `GND`, ta chọn **Thermal Relief** cho chân linh kiện hàn, nhưng chọn **Direct Connect** (nối đặc) cho Via GND?',
      opts: [
        'Thermal Relief giúp mối hàn linh kiện không bị hút mất nhiệt lúc hàn (tránh hàn lạnh & bia mộ), còn Via không cần hàn tay nên nối đặc để giảm tối đa điện trở & tự cảm!',
        'Via không thể nối đặc được',
        'Để mạch nặng hơn',
        'Cả hai đều phải để hở không nối vào GND'
      ],
      ans: 0,
      exp: 'Chân linh kiện cần nhiệt độ mũi hàn chảy thiếc đều (4 nan Thermal Relief hãm tản nhiệt), còn Via stitching chỉ dẫn dòng điện/nhiệt giữa các lớp nên nối đặc 100% là tối ưu nhất!'
    },
    {
      id: 'q106', stage: 'E3',
      q: 'Khi thiết kế PCB 4 lớp tốc độ cao (USB/SPI/Ethernet), tại sao lớp `L1 (Signal)` và lớp `L2 (Solid GND)` được nhà máy ép cách nhau lớp Prepreg rất mỏng (~`0.1–0.2mm`)?',
      opts: [
        'Để tiết kiệm nhựa FR4',
        'Vì khoảng cách `H` nhỏ giúp khóa chặt đường sức điện từ giữa dây L1 và dòng quay về trên L2 GND, giảm mạnh phát xạ EMI và giảm nhiễu xuyên âm (Crosstalk)!',
        'Để dễ bóc lớp đồng ra hơn',
        'Không ảnh hưởng gì tới chất lượng tín hiệu'
      ],
      ans: 1,
      exp: 'Khoảng cách `H` giữa đường tín hiệu và mặt tham chiếu càng nhỏ thì điện cảm vòng càng bé và phạm vi lan tỏa từ trường ngang càng hẹp!'
    },
    {
      id: 'q107', stage: 'E3',
      q: 'Khi sử dụng công cụ **Constraint Manager** trong **Cadence Allegro**, các luật thiết kế được chia rõ thành 3 nhóm lớn nào?',
      opts: [
        'Color, Font, Audio',
        'Physical (độ rộng dây, Via), Spacing (khe hở Clearance), và Electrical (trở kháng, cân bằng độ dài, cặp vi sai)',
        'LED, Button, LCD',
        'C, Python, Bash'
      ],
      ans: 1,
      exp: 'Cấu trúc 3 trụ cột `Physical · Spacing · Electrical` của Cadence Constraint Manager là tiêu chuẩn vàng trong thiết kế bo mạch công nghiệp và High-Speed đa lớp.'
    },
    {
      id: 'q108', stage: 'E3',
      q: 'Khi đặt làm mạch dán linh kiện tự động (PCBA / SMT) tại JLCPCB hoặc nhà máy, ngoài file `Gerber + Drill` và `BOM.csv`, tệp thứ 3 BẮT BUỘC phải xuất là gì?',
      opts: [
        'File mã nguồn `main.c`',
        'File tọa độ & góc xoay `CPL.csv` (Pick and Place / Centroid File)',
        'File ảnh chụp màn hình desktop',
        'File `.mp3`'
      ],
      ans: 1,
      exp: 'Máy gắp dán linh kiện SMT đọc tọa độ `(X, Y)`, lớp `Top/Bottom` và góc xoay `Rotation` từ file `CPL / Pick & Place` — luôn kiểm tra kỹ góc xoay chân 1 IC trên bản 3D Preview!'
    },
    {
      id: 'q109', stage: 'E3',
      q: 'Trong quy trình **Bring-up 4 bước** cho một bo PCB mới hàn lần đầu, thao tác BẮT BUỘC phải làm đầu tiên TRƯỚC KHI cắm điện là gì?',
      opts: [
        'Nạp luôn firmware bằng ST-Link',
        'Cold Test: dùng đồng hồ vạn năng (DMM) đo điện trở / thông mạch giữa mọi đường nguồn (`5V`, `3V3`) với `GND` để chắc chắn không bị chập mạch!',
        'Cắm thẳng bộ nguồn 12V 10A không giới hạn dòng',
        'Chạm tay lên chip xem có nóng không'
      ],
      ans: 1,
      exp: 'Nếu có giọt thiếc chập `3V3` với `GND`, bước Cold Test phát hiện ngay trong 5 giây — cứu sống IC nguồn và toàn bộ bo mạch!'
    },
    {
      id: 'q110', stage: 'E3',
      q: 'Kỹ thuật **uốn rắn (Serpentine / Trombone Length Tuning)** trên đường mạch High-Speed dùng để làm gì?',
      opts: [
        'Tăng điện trở cho dây nóng lên',
        'Bù chiều dài cho đường dây ngắn hơn trong cặp vi sai (`D+/D-`) hoặc nhóm bus song song (DDR) để tín hiệu tới đích cùng lúc không bị lệch pha (Skew)!',
        'Trang trí bo mạch cho đẹp',
        'Giảm độ dày lớp đồng'
      ],
      ans: 1,
      exp: 'Ở tốc độ hàng trăm Mbps đến vài Gbps, sóng điện từ truyền ~15cm mỗi nano-giây — lệch dài quá ngưỡng khiến tín hiệu đến lệch thời điểm gây lỗi bit!'
    },
    {
      id: 'q111', stage: 'E3',
      q: 'Vì sao khi chọn tụ gốm MLCC lọc nguồn `5V` cho mạch Buck Converter, chọn con `10µF / 6.3V` vỏ `0402 Y5V` lại là sai lầm nghiêm trọng?',
      opts: [
        'Vì tụ 0402 không dẫn được điện',
        'Do hiệu ứng **DC Bias** của gốm Class 2/3, khi áp chạy sát áp định mức thì dung lượng thật tụt mất 70–85% (chỉ còn ~1.5–2µF) → nên chọn `X7R/X5R` cỡ `≥ 0603/0805` và áp định mức `≥ 2×` (`16V/25V`)!',
        'Vì tụ gốm không dùng được cho dòng DC',
        'Vì vỏ 0402 quá đắt tiền'
      ],
      ans: 1,
      exp: 'Luôn tra biểu đồ *DC Bias Characteristic* của tụ MLCC: cùng `10µF`, vỏ lớn hơn (`0805/1206`) và chất điện môi `X7R` với điện áp định mức `16V–25V` giữ dung lượng tốt hơn nhiều lần!'
    },
    {
      id: 'q112', stage: 'E3',
      q: 'Khi chọn cuộn cảm (Inductor) cho mạch nguồn Buck 3A, thông số nào BẮT BUỘC phải chọn cao hơn dòng đỉnh `I_peak` (≥ 1.3–1.5×) để lõi từ không biến thành dây ngắn mạch làm cháy IC nguồn?',
      opts: ['Điện trở cách điện', 'Dòng bão hòa `I_sat` (Saturation Current) và nên chọn loại vỏ bọc từ (Shielded)', 'Chiều dài chân cắm', 'Màu sắc lớp sơn'],
      ans: 1,
      exp: 'Khi dòng vượt quá `I_sat`, độ tự cảm `L` tụt đột ngột xuống gần 0 khiến dòng qua MOSFET nội IC Buck tăng vọt dựng đứng gây nổ IC!'
    },
    {
      id: 'q113', stage: 'E3',
      q: 'Khi tạo Footprint cho chip gói **QFN** có bụng tản nhiệt (Exposed Thermal Pad), vì sao lớp **Solder Paste (Stencil)** của bụng tản nhiệt nên chia thành lưới ô cửa sổ chiếm `50–60%` diện tích thay vì phủ 100%?',
      opts: [
        'Để tiết kiệm 0.001g kem thiếc',
        'Vì phủ 100% kem thiếc sẽ dư lượng thiếc nóng chảy ở giữa bụng, tạo sức căng bề mặt đẩy nổi con chip lên làm hở các chân tín hiệu xung quanh!',
        'Vì nhà máy không cắt được hình vuông lớn',
        'Để chip tản nhiệt kém đi'
      ],
      ans: 1,
      exp: 'Chia lưới Windowpane `50–60%` giúp khí flux thoát ra dễ dàng (giảm bọt khí void) và giữ chip nằm phẳng đẹp tiếp xúc 100% chân viền!'
    },
    {
      id: 'q114', stage: 'E3',
      q: 'Nguyên nhân hàng đầu gây lỗi hàn **"Bia mộ" (Tombstoning — điện trở/tụ SMD bị dựng đứng lên 1 đầu)** trong lò hàn Reflow là gì?',
      opts: [
        'Một đầu Pad nối dây tín hiệu mảnh trong khi đầu kia dính đặc trực tiếp vào mảng đồng GND lớn (thiếu Thermal Relief) khiến 2 đầu nóng chảy thiếc lệch thời điểm!',
        'Màu sơn chống hàn xanh lá',
        'Điện trở có sai số 1%',
        'Bo mạch dày 1.6mm'
      ],
      ans: 0,
      exp: 'Đầu nối dây mảnh nóng chảy thiếc trước, sức căng bề mặt giật mạnh kéo dựng đứng linh kiện `0402/0603` lên! Luôn đảm bảo 2 đầu Pad cân đối nhiệt (dùng Thermal Relief).'
    },
    {
      id: 'q115', stage: 'E3',
      q: 'Mắc nối tiếp 1 điện trở **`22Ω – 33Ω` (Series Termination)** ngay sát chân phát của đường xung nhịp nhanh (`SPI_SCK`, `SDIO_CLK`, `RMII`) có tác dụng gì?',
      opts: [
        'Giảm điện áp 3.3V xuống 1.8V',
        'Phối hợp trở kháng nguồn phát (~18Ω + 33Ω ≈ 50Ω) để dập tắt sóng phản xạ (Overshoot/Ringing) và giảm mạnh bức xạ nhiễu hài EMI!',
        'Thay thế tụ Decoupling 100nF',
        'Tăng tốc độ xung nhịp lên gấp đôi'
      ],
      ans: 1,
      exp: 'Điện trở nối tiếp đặt **ngay sát chân phát** hấp thụ sóng phản xạ quay về, biến tín hiệu Ringing xấu xí thành sóng vuông phẳng đẹp chuẩn EMC!'
    },
    {
      id: 'q116', stage: 'E3',
      q: 'Khi đo dòng điện 5A qua điện trở Shunt `0.05Ω`, kỹ thuật **Kelvin Sensing (4-Wire Sensing)** yêu cầu kéo 2 dây đo áp vào Op-Amp từ vị trí nào?',
      opts: [
        'Từ bất kỳ đâu trên đường đồng 5A cách trở Shunt 3cm',
        'Tách riêng 2 dây đo mảnh trực tiếp từ **mép trong của 2 Pad trở Shunt**, chạy song song sát nhau về Op-Amp để loại bỏ 100% sụt áp trên dây đồng dẫn dòng 5A!',
        'Nối cả 2 dây đo xuống GND',
        'Quấn vòng quanh cuộn cảm Buck'
      ],
      ans: 1,
      exp: 'Dòng 5A chạy qua đoạn dây đồng có trở kháng ký sinh `0.02Ω` gây sụt áp `100mV` — làm sai lệch hoàn toàn phép đo nếu không tách riêng dây Kelvin ngay tại mép trong Pad Shunt!'
    },
    {
      id: 'q117', stage: 'E3',
      q: 'Khi thiết kế PCB cho module Wi-Fi/BLE (`ESP32-WROOM`, `nRF52`) có ăng-ten PCB tích hợp, quy tắc SỐNG CÒN nhất với vùng bên dưới ăng-ten là gì?',
      opts: [
        'Phủ kín mặt đồng GND ở cả 4 lớp ngay bên dưới ăng-ten để chống nhiễu',
        'Tạo vùng **Antenna Keepout cắt trống hoàn toàn đồng ở TẤT CẢ các lớp** (hoặc cho đầu ăng-ten nhô ra mép bo) để không làm ngắn mạch trường bức xạ 2.4GHz!',
        'Đặt tụ hóa và cuộn cảm Buck ngay bên dưới ăng-ten',
        'Bọc kín ăng-ten bằng vỏ nhôm nối GND'
      ],
      ans: 1,
      exp: 'Đồng/kim loại nằm dưới ăng-ten PCB làm lệch tần số cộng hưởng và triệt tiêu sóng bức xạ — khiến tầm Wi-Fi/BLE tụt từ 50m xuống chỉ còn 1–2m!'
    },
    {
      id: 'q118', stage: 'E3',
      q: 'Trên đường truyền RF `50Ω` (`Coplanar Waveguide`) từ chân IC ra đầu nối ăng-ten SMA/u.FL, hàng rào **Via Fence** (2 hàng Via GND dọc 2 bên dây RF) giúp ích gì?',
      opts: [
        'Tăng dòng điện cấp nguồn',
        'Tạo lồng chắn đồng trục thu nhỏ ngăn nhiễu xuyên vào đường RF, ổn định trở kháng `50Ω` và triệt chế độ cộng hưởng ký sinh trên mặt đồng!',
        'Dùng để bắt ốc cơ khí',
        'Làm chậm tốc độ ánh sáng'
      ],
      ans: 1,
      exp: 'Khoảng cách giữa các Via trong Via Fence nên nhỏ hơn `λ/10` (~`3–4mm` cho băng 2.4GHz) kết hợp thêm 3 linh kiện Pi-Network sát ăng-ten.'
    },
    {
      id: 'q119', stage: 'E3',
      q: 'Trong kiểm định EMC (CE / FCC), thành phần nhiễu nào thường là thủ phạm số 1 khiến sản phẩm TRƯỢT bài đo bức xạ điện từ (Radiated Emissions)?',
      opts: [
        'Nhiễu ánh sáng từ đèn LED nguồn',
        'Dòng nhiễu **Common-Mode (đồng pha)** thoát ra các sợi cáp nối ngoài (USB, dây nguồn 24V, RS485) biến dây cáp thành ăng-ten phát xạ — khắc phục bằng **Common-Mode Choke + Mặt L2 Solid GND + Hạ GPIO Slew Rate**!',
        'Màu chữ in Silkscreen trắng',
        'Tốc độ truyền UART 9600 bps'
      ],
      ans: 1,
      exp: 'Chỉ vài micro-ampe dòng Common-Mode cao tần chạy ra cáp dài 1 mét đã đủ vượt ngưỡng giới hạn FCC Class B! Chặn ngay tại cửa ngõ cáp bằng Common-Mode Choke + TVS là chuẩn mực.'
    },
    {
      id: 'q120', stage: 'E3',
      q: 'Khi thiết kế bo mạch có phần điều khiển `3.3V` nối chung với khối Relay đóng tải **`220V AC`**, biện pháp an toàn bắt buộc trên PCB là gì?',
      opts: [
        'Đổ mặt đồng GND phủ kín cả dưới khu vực chân 220V AC',
        'Tách biệt vùng AC 220V với khe hở **Clearance/Creepage ≥ 3.5–4.0mm**, **cắt rãnh cách ly không khí (Milled Slot)** trên PCB và tuyệt đối không đổ đồng GND chui sang vùng AC!',
        'Giảm khe hở xuống 0.15mm cho gọn bo',
        'Dùng dây đồng 0.15mm cho tải 10A 220V'
      ],
      ans: 1,
      exp: 'Cắt rãnh Milled Slot làm tăng đột ngột khoảng cách đường rò bề mặt (Creepage) chống phóng điện đánh thủng khi bo mạch bám bụi ẩm ngoài thực tế!'
    }
  ];

  if (window.LexiApp.EMBEDDED_DATA && Array.isArray(window.LexiApp.EMBEDDED_DATA.quizBank)) {
    const qIds = new Set(window.LexiApp.EMBEDDED_DATA.quizBank.map((q) => q.id));
    PCB_QUIZZES.forEach((q) => { if (!qIds.has(q.id)) window.LexiApp.EMBEDDED_DATA.quizBank.push(q); });
  }

  // === BỔ SUNG +12 CÂU PHỎNG VẤN PHẦN CỨNG · PCB · RF · EMI/EMC (iv-49 -> iv-60, TỔNG 60 CÂU) ===
  const PCB_INTERVIEWS = [
    {
      id: 'iv-49', cat: 'Phần cứng & Thiết kế PCB', level: 'Fresher', stage: 'E3',
      q: 'Khi thiết kế một bo mạch PCB mới từ con số 0, bạn sắp xếp linh kiện (Placement) theo thứ tự ưu tiên nào?',
      answer: 'Đi theo đúng 4 bước chuẩn kỹ sư: (1) Khóa vị trí các thành phần cơ khí cố định (lỗ bắt vít chừa trống ≥ 3mm, cổng USB/nguồn, nút nhấn, LED ra mép bo); (2) Phân vùng chức năng (Floorplanning): Nguồn xung — MCU số — Analog nhạy nhiễu — RF/Ăng-ten tách biệt rõ; (3) Đặt ngay các linh kiện quyết định tính ổn định: tụ Decoupling `100nF` sát chân `VDD/VSS` (`< 2mm`), thạch anh + 2 tụ tải sát chân `OSC` (`< 5mm`), TVS sát cổng ngoài; (4) Xoay chiều chân 1 IC đồng nhất & tránh đặt tụ MLCC sát mép V-cut.',
      followUp: 'Hỏi vặn: "Tại sao không nên dùng Autorouter cho toàn bộ bo mạch?" → Autorouter không hiểu bản chất vòng Hot Loop nguồn xung, đường dòng quay về Solid GND, cặp Kelvin Sense hay vùng nhạy nhiễu của dây Feedback/Crystal!'
    },
    {
      id: 'iv-50', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Giải thích **Hot Loop** trong mạch nguồn Buck Converter và 3 quy tắc vàng để layout mạch Buck không bị nhiễu EMI.',
      answer: 'Hot Loop là vòng dòng điện có dòng chuyển mạch biến thiên đột ngột (`di/dt` cực lớn) gồm: tụ vào `C_IN` → khóa MOSFET trên trong IC → Diode/MOSFET dưới → quay về chân GND của `C_IN`. 3 quy tắc vàng: (1) Đặt `C_IN` sát chân `VIN` & `GND` của IC Buck nhất có thể trên cùng 1 lớp đồng; (2) Giữ vùng đồng nút `SW` (nối IC ra cuộn cảm L) thật nhỏ gọn để không thành ăng-ten bức xạ; (3) Đi dây hồi tiếp `FB` cách xa cuộn cảm và nút `SW`, lấy điểm trích áp ngay sau tụ `C_OUT`.',
      followUp: 'Hỏi vặn: "Nên chọn loại cuộn cảm nào cho mạch Buck để giảm phát xạ từ trường?" → Luôn chọn cuộn cảm có **vỏ bọc từ khép kín (Shielded Inductor)** với dòng bão hòa `I_sat ≥ 1.3–1.5× I_peak`!'
    },
    {
      id: 'iv-51', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Giải thích tại sao KHÔNG ĐƯỢC cắt rãnh tách đôi mặt phẳng `L2 Solid GND` thành `AGND` và `DGND` rồi để dây tín hiệu đi vắt ngang qua khe hở đó?',
      answer: 'Dòng quay về (Return Current) của tín hiệu cao tần luôn đi theo đường có cảm kháng nhỏ nhất — tức chạy bám sát ngay bên dưới dây tín hiệu trên mặt phẳng GND. Nếu có khe cắt chắn ngang, dòng quay về buộc phải chạy vòng cực xa qua điểm nối chung giữa AGND và DGND, tạo ra một vòng lặp dòng điện diện tích lớn hoạt động như ăng-ten phát xạ nhiễu EMI và làm méo tín hiệu! Cách chuẩn hiện đại: dùng **1 mặt Solid GND liền mạch duy nhất** và **phân vùng bố trí linh kiện** Analog riêng một khu, Digital riêng một khu!',
      followUp: 'Hỏi vặn: "Khi nào mới thực sự cần cắt rãnh cách ly hoàn toàn mặt GND?" → Khi có mạch cách ly điện áp cao (Galvanic Isolation: nguồn AC 220V, Optocoupler, biến áp cách ly, RS485/CAN cách ly) — và lúc đó KHÔNG có bất kỳ dây đồng nào đi vắt ngang khe cách ly!'
    },
    {
      id: 'iv-52', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Khi vẽ cặp dây vi sai `USB D+ / D-` (90Ω) trên PCB 4 lớp (EasyEDA / KiCad / Altium / Cadence), bạn phải cài đặt và kiểm tra những luật nào?',
      answer: '(1) Tra bảng Stackup của xưởng PCB (độ dày Prepreg `H`, hằng số điện môi `εr`) để tính chính xác bề rộng `W` và khe hở `S` đạt trở kháng vi sai `90Ω ±10%`; (2) Đi 2 dây song song sát nhau suốt tuyến trên lớp L1 bên trên mặt phẳng `L2 Solid GND` liền mạch; (3) Cân bằng độ dài (Length Matching, sai lệch `< 1–2mm`) bằng đoạn uốn rắn Serpentine mượt; (4) Hạn chế tối đa Via (nếu đổi lớp thì đặt cặp Via đối xứng + 2 Via GND kế bên) và đặt diode TVS ESD sát ngay cổng USB!',
      followUp: 'Hỏi vặn: "Với USB 2.0 Full-Speed (12 Mbps) trên STM32 có cần cân bằng độ dài chính xác từng 0.1mm không?" → 12 Mbps chịu được lệch dài ~1–2mm, nhưng lên USB High-Speed (480 Mbps) thì trở kháng `90Ω` và cân bằng độ dài `< 1mm` là BẮT BUỘC!'
    },
    {
      id: 'iv-53', cat: 'Phần cứng & Thiết kế PCB', level: 'Middle–Senior', stage: 'E3',
      q: 'So sánh điểm mạnh cốt lõi và bối cảnh sử dụng giữa **EasyEDA**, **KiCad**, **Altium Designer**, và **Cadence OrCAD/Allegro**.',
      answer: '**EasyEDA**: Cực nhanh cho làm mẫu IoT nhờ tích hợp kho linh kiện LCSC & 1-click đặt PCBA JLCPCB. **KiCad 8/9**: Mã nguồn mở miễn phí 100%, không giới hạn lớp, rất mạnh cho cá nhân/startup/bo 2–6 lớp. **Altium Designer**: Giao diện All-in-One trực quan, IPC Footprint Wizard & OutJob mượt — tiêu chuẩn tuyển dụng tại ~80% công ty điện tử Việt Nam. **Cadence OrCAD + Allegro**: Có **Constraint Manager** và bộ Delay Tune / SI Analysis mạnh nhất ngành — tiêu chuẩn tại tập đoàn lớn làm bo High-Speed DDR4/5, PCIe, Automotive ECU 6–16 lớp.',
      followUp: 'Hỏi vặn: "Nếu công ty dùng công cụ EDA khác với phần mềm bạn quen?" → Bản chất vật lý PCB (BOM, Footprint IPC, Floorplanning, Return Path, EMC/RF, Stackup) là duy nhất và giống nhau 100% — làm quen thao tác phần mềm mới chỉ mất 1–2 tuần!'
    },
    {
      id: 'iv-54', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Trước khi gửi hồ sơ đi đặt xưởng sản xuất PCBA (JLCPCB / PCBWay), checklist 5 điểm sống còn nhất bạn kiểm tra là gì?',
      answer: '(1) Chạy ERC & DRC đạt **0 Errors**, 0 dây chưa nối (Unrouted), xóa đảo đồng chết (Dead Copper); (2) Kiểm tra đối chiếu Footprint & chiều chân 1 IC, cực tính Diode/Tụ hóa bằng **3D Viewer**; (3) Mở lại bộ `Gerber + Drill` bằng trình xem độc lập kiểm tra lỗ khoan PTH/NPTH và lớp cắt viền `Edge.Cuts`; (4) Kiểm tra chữ Silkscreen không đè lên chân hàn Pad; (5) Đối chiếu kỹ file `BOM.csv` (mã LCSC/MPN) và góc xoay chân 1 trong `CPL.csv` ngay trên trình xem 3D SMT của xưởng!',
      followUp: 'Hỏi vặn: "Nếu mạch có chip QFN, cần lưu ý gì đặc biệt khi xuất file Stencil?" → Chia lớp Solder Paste của bụng Thermal Pad QFN thành lưới ô cửa sổ `50–60%` diện tích để tránh nổi chip!'
    },
    {
      id: 'iv-55', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Giải thích **hiệu ứng DC Bias** trên tụ gốm MLCC và cách chọn đúng loại tụ cho mạch nguồn, mạch thạch anh và mạch lọc tín hiệu.',
      answer: 'Tụ gốm Class 2/3 (`X5R`, `X7R`, `Y5V`) dùng vật liệu sắt điện nên khi có điện áp DC đặt lên, điện dung thực tế bị suy giảm mạnh (vỏ càng nhỏ như `0402` và áp chạy càng sát áp định mức thì tụt càng sâu, có thể mất tới 70–85%!). Cách chọn chuẩn: (1) Tụ lọc nguồn & Decoupling dùng **`X7R` hoặc `X5R`**, chọn vỏ `≥ 0603/0805` và điện áp định mức **`≥ 2×` điện áp chạy**; (2) Tụ tải thạch anh (`15–22pF`), mạch lọc chính xác và mạch RF bắt buộc dùng **`C0G / NP0`** (Class 1, gần như 0% suy giảm theo áp và nhiệt!).',
      followUp: 'Hỏi vặn: "Tại sao mạch nguồn hay mắc song song 1 tụ `10µF` với 1 tụ `100nF`?" → Tụ lớn lọc gợn sóng tần thấp (vài trăm kHz) nhưng có độ tự cảm ESL lớn ở tần cao; tụ nhỏ `100nF` có tần số tự cộng hưởng cao hơn nên lọc tốt nhiễu chuyển mạch hàng chục–trăm MHz!'
    },
    {
      id: 'iv-56', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Khi tạo một **Footprint** mới theo chuẩn IPC-7351, những lớp thông tin nào bắt buộc phải có và lỗi **Tombstoning (bia mộ)** xảy ra do đâu?',
      answer: '5 lớp bắt buộc của 1 Footprint chuẩn: (1) **Copper Pad** (đúng Pitch và có phần nhô Toe Fillet cho mối hàn), (2) **Solder Mask** (mở rộng hơn Pad ~0.05mm), (3) **Solder Paste** (lỗ Stencil quét kem thiếc, chia lưới 50–60% cho bụng QFN), (4) **Courtyard** (khung cấm va chạm linh kiện), và (5) **Silkscreen + chấm Pin 1** (không đè lên Pad đồng!). Lỗi **Tombstoning** xảy ra khi 2 đầu điện trở/tụ SMD có khối lượng nhiệt lệch nhau (1 đầu nối dây mảnh, 1 đầu dính đặc GND không có Thermal Relief) làm 1 bên chảy thiếc trước kéo dựng đứng linh kiện lên!',
      followUp: 'Hỏi vặn: "Cách nhanh nhất kiểm tra Footprint của đầu nối lạ không có sẵn thư viện trước khi đặt xưởng?" → In mặt đồng PCB ra giấy A4 đúng tỷ lệ **1:1 (100%)** rồi đặt linh kiện thật lên ướm trực tiếp!'
    },
    {
      id: 'iv-57', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Tại sao đường xung nhịp số nhanh (`SPI_SCK`, `SDIO_CLK`, `RMII`) hay bị **Overshoot/Ringing** và cách khắc phục triệt để cả bằng Phần cứng lẫn Firmware?',
      answer: 'Do thời gian sườn lên của chân CMOS quá nhanh (~`1–2ns`) trong khi trở kháng ra của chân MCU (~`15–20Ω`) không khớp với trở kháng đường dây PCB (~`50Ω`), tạo sóng phản xạ dội qua lại! 2 cách khắc phục vàng: (1) **Phần cứng:** Mắc nối tiếp 1 điện trở **Series Termination `22–33Ω`** đặt **NGAY SÁT chân nguồn phát** (để `Z_out + R_series ≈ 50Ω`); (2) **Firmware:** Giảm thanh ghi tốc độ sườn xung **`GPIOx->OSPEEDR` (Slew Rate)** xuống mức thấp nhất vẫn đáp ứng đủ tần số truyền!',
      followUp: 'Hỏi vặn: "Nếu đặt con trở `33Ω` sát chân THU thay vì sát chân PHÁT thì có tác dụng không?" → Gần như KHÔNG có tác dụng triệt tiêu sóng phản xạ quay về đầu nguồn — bắt buộc đặt sát chân **PHÁT (Source)**!'
    },
    {
      id: 'iv-58', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Giải thích kỹ thuật **Kelvin Sensing (4-Wire Sensing)** trên điện trở Shunt đo dòng và tại sao nó lại quan trọng.',
      answer: 'Khi đo dòng lớn (`3A–20A`) qua điện trở Shunt nhỏ (`0.01Ω–0.05Ω`), bản thân đoạn đường đồng và mối hàn công suất cũng có điện trở ký sinh vài chục `mΩ`. Nếu nối chân đo áp vào Op-Amp chung với dây dòng lớn, sụt áp trên dây đồng sẽ cộng thẳng vào kết quả đo gây sai số 20–50%! Kỹ thuật **Kelvin Sensing** kéo 2 đường dây mảnh riêng biệt trích trực tiếp từ **mép trong của 2 Pad trở Shunt** (nơi hầu như không có dòng tải chạy qua) đi song song sát nhau về ngõ vào vi sai của Op-Amp/INA219.',
      followUp: 'Hỏi vặn: "Có cần đi 2 dây Kelvin Sense song song sát nhau không?" → CÓ! Để diện tích vòng giữa 2 dây Sense nhỏ nhất, tránh cảm ứng nhiễu từ trường từ mạch Buck hay động cơ gần đó!'
    },
    {
      id: 'iv-59', cat: 'Phần cứng & Thiết kế PCB', level: 'Middle–Senior', stage: 'E3',
      q: 'Kể tên 5 nguyên tắc thiết kế phần cứng bắt buộc khi làm mạch **RF 2.4GHz (ESP32 / BLE)** để sóng khỏe và ổn định.',
      answer: '(1) Đặt ăng-ten PCB/Chip Antenna ở góc mép bo và tạo vùng **Keepout cắt trống hoàn toàn đồng trên TẤT CẢ các lớp** bên dưới ăng-ten; (2) Đường truyền từ chân RF ra ăng-ten phải là đường **`50Ω` (CPWG)** ngắn nhất, bo cong mượt, không nhảy Via; (3) Rải 2 hàng **Via Fence** nối GND dọc 2 bên đường 50Ω cách nhau `< 3–4mm`; (4) Chừa sẵn mạch phối hợp trở kháng **Pi-Network (`C1 – Series – C2`)** sát chân ăng-ten để đo cân chỉnh bằng VNA khi lắp vào vỏ thật; (5) Đặt nguồn xung Buck, pin lithium, màn hình LCD và ốc kim loại cách xa ăng-ten tối thiểu `15–20mm`!',
      followUp: 'Hỏi vặn: "Thông số nào trên máy NanoVNA cho biết ăng-ten đã phối hợp trở kháng 50Ω tốt?" → Tham số phản xạ **`S11` (Return Loss) < -10 dB** (tốt nhất `< -15 dB`, tương ứng `VSWR < 1.5`) ngay tại đúng dải tần `2.40–2.48 GHz`!'
    },
    {
      id: 'iv-60', cat: 'Phần cứng & Thiết kế PCB', level: 'Middle–Senior', stage: 'E3',
      q: 'Nếu sản phẩm của bạn bị **trượt kiểm định EMC** (bức xạ vượt chuẩn CE/FCC ở dải 50–300MHz), quy trình 5 bước để tìm ra nguồn nhiễu và sửa dứt điểm là gì?',
      answer: '(1) Dùng đầu dò gần trường (**Near-Field Probe**) kết hợp Spectrum Analyzer rà xem nhiễu phát ra từ vùng Buck, Clock MCU hay sợi cáp ngoài; (2) Thử rút từng dây cáp ngoài hoặc kẹp hạt **Ferrite Clamp** lên cáp — nếu đỉnh nhiễu sụt mạnh ngay thì 100% là nhiễu **Common-Mode** thoát ra cáp → thêm **Common-Mode Choke** & tụ lọc ngay cửa ngõ cổng cắm; (3) Kiểm tra lại mặt **`L2 Solid GND`** xem có rãnh cắt ngang dây tín hiệu nhanh nào không; (4) Thêm/tăng trở **Series Termination `22–47Ω`** trên đường Clock/SPI và hạ **GPIO Slew Rate** trong firmware; (5) Thu gọn Hot Loop Buck, thêm **Via Stitching** viền bo và áp dụng **Luật 20H** cho lớp nguồn L3!',
      followUp: 'Hỏi vặn: "Tại sao chỉ hạ thanh ghi `GPIO Slew Rate` trong firmware lại giảm được đỉnh nhiễu EMI tới 6–10 dB mà không cần sửa phần cứng?" → Vì theo khai triển Fourier, sườn xung càng dốc (`t_r` nhỏ) thì biên độ sóng hài bậc cao `f > 1/(π·t_r)` càng lớn — làm mềm sườn xung lập tức cắt mạnh năng lượng nhiễu tần cao!'
    }
  ];

  if (window.LexiApp.EMBEDDED_INTERVIEW_KIT && Array.isArray(window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions)) {
    const ivIds = new Set(window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions.map((x) => x.id));
    PCB_INTERVIEWS.forEach((iq) => { if (!ivIds.has(iq.id)) window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions.push(iq); });
  }
})();
