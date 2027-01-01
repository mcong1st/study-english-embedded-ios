window.LexiApp = window.LexiApp || {};

/* Học viện Thiết kế Mạch PCB Từ Cơ Bản đến Nâng Cao (v26):
 * - 7 Cấp độ Lý thuyết Sâu (Cơ bản -> Nâng cao) kèm 7 Hình ảnh Minh họa SVG Kỹ thuật (ĐÚNG vs SAI & TẠI SAO!)
 * - Hướng dẫn & So sánh thực chiến 3 phần mềm hàng đầu: KiCad · Altium Designer · Cadence OrCAD / Allegro EDA
 * - Checklist 20 điểm DFM/DRC trước khi đặt xưởng
 * - Bổ sung +10 Quiz PCB/EDA (tổng 110 câu) & +6 Câu Phỏng vấn PCB/Phần cứng (tổng 54 câu)
 */
(function () {
  const PCB_ACADEMY = {
    title: 'Học viện Thiết kế Mạch PCB Từ Cơ Bản đến Nâng Cao',
    subtitle: 'Làm chủ tư duy phần cứng, nguyên tắc bố trí linh kiện, bộ luật DRC/EMI/High-Speed & quy trình hoàn chỉnh trên KiCad · Altium Designer · Cadence EDA (OrCAD/Allegro).',

    levels: [
      {
        id: 'pcb-l1',
        num: 1,
        tier: 'Cơ bản',
        badge: 'Cấp 1 · Tư duy & Schematic',
        title: 'Quy trình 7 bước thiết kế PCB & Nghệ thuật vẽ Sơ đồ Nguyên lý (Schematic) chuẩn kỹ sư',
        whyTitle: 'Tại sao phải vẽ Schematic chuẩn & phân khối rõ ràng trước khi chạm sang PCB?',
        whyText: '90% lỗi cháy mạch, nối nhầm chân TX–TX hay quên nguồn VDDA đến từ một sơ đồ nguyên lý vẽ chằng chịt kiểu "mạng nhện". Sơ đồ chuẩn luôn chảy từ TRÁI sang PHẢI (Nguồn / Đầu vào → Vi điều khiển trung tâm → Ngoại vi / Đầu ra), nguồn dương hướng LÊN trên, GND hướng XUỐNG dưới, chia khung rõ từng khối và đặt Net Label có quy tắc (`UART1_TX`, `SPI1_SCK`, `PWR_3V3`) để nhìn 3 giây là kiểm tra ra lỗi ngay.',
        svgCaption: 'Hình 1: Quy trình 7 bước tạo mạch hoàn chỉnh & So sánh Schematic ĐÚNG (phân khối Trái→Phải, Net rõ) vs SAI (nối dây rối khó bắt lỗi).',
        svg: `<svg viewBox="0 0 760 275" class="pcb-svg" role="img" aria-label="Quy trình 7 bước và Schematic đúng vs sai">
  <rect x="0" y="0" width="760" height="275" rx="12" fill="#0f172a"/>
  <text x="20" y="26" fill="#38bdf8" font-size="13" font-weight="700" font-family="sans-serif">QUY TRÌNH 7 BƯỚC TẠO MẠCH PCB HOÀN CHỈNH (KICAD · ALTIUM · CADENCE)</text>
  <!-- 7 steps bar -->
  <g font-family="sans-serif" font-size="10.5" font-weight="700" text-anchor="middle">
    <rect x="18" y="38" width="94" height="36" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="65" y="53" fill="#fff">1. Sơ đồ khối</text><text x="65" y="67" fill="#bfdbfe" font-size="9">Chọn IC, nguồn</text>
    <path d="M112 56 L124 56" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr)"/>
    <rect x="124" y="38" width="94" height="36" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="171" y="53" fill="#fff">2. Schematic</text><text x="171" y="67" fill="#bfdbfe" font-size="9">Symbol + ERC</text>
    <path d="M218 56 L230 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="230" y="38" width="94" height="36" rx="6" fill="#0e7490" stroke="#22d3ee"/><text x="277" y="53" fill="#fff">3. Footprint</text><text x="277" y="67" fill="#cffafe" font-size="9">Khớp Datasheet</text>
    <path d="M324 56 L336 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="336" y="38" width="94" height="36" rx="6" fill="#0e7490" stroke="#22d3ee"/><text x="383" y="53" fill="#fff">4. Placement</text><text x="383" y="67" fill="#cffafe" font-size="9">70% chất lượng!</text>
    <path d="M430 56 L442 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="442" y="38" width="94" height="36" rx="6" fill="#065f46" stroke="#34d399"/><text x="489" y="53" fill="#fff">5. Rules &amp; Route</text><text x="489" y="67" fill="#d1fae5" font-size="9">DRC · GND · Diff</text>
    <path d="M536 56 L548 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="548" y="38" width="94" height="36" rx="6" fill="#92400e" stroke="#fbbf24"/><text x="595" y="53" fill="#fff">6. Gerber / 3D</text><text x="595" y="67" fill="#fef3c7" font-size="9">BOM · CPL · DFM</text>
    <path d="M642 56 L654 56" stroke="#38bdf8" stroke-width="2"/>
    <rect x="654" y="38" width="88" height="36" rx="6" fill="#4c1d95" stroke="#a78bfa"/><text x="698" y="53" fill="#fff">7. Bring-up</text><text x="698" y="67" fill="#ede9fe" font-size="9">Đo kiểm 4 bước</text>
  </g>

  <!-- Left Box: GOOD Schematic -->
  <rect x="18" y="92" width="356" height="168" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="32" y="114" fill="#4ade80" font-size="12" font-weight="700" font-family="sans-serif">✓ ĐÚNG: Schematic chảy Trái → Phải, chia khối, +3V3 lên / GND xuống</text>
  <!-- Power block -->
  <rect x="34" y="130" width="88" height="72" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-dasharray="4 2"/>
  <text x="78" y="146" fill="#7dd3fc" font-size="10" text-anchor="middle" font-weight="700">1. NGUỒN</text>
  <text x="78" y="164" fill="#f8fafc" font-size="10" text-anchor="middle">USB-C 5V</text>
  <text x="78" y="180" fill="#fbbf24" font-size="10" text-anchor="middle">→ Buck 3.3V</text>
  <line x1="78" y1="130" x2="78" y2="120" stroke="#ef4444" stroke-width="2"/><text x="86" y="126" fill="#fca5a5" font-size="9">+3V3 ↑</text>
  <line x1="78" y1="202" x2="78" y2="218" stroke="#94a3b8" stroke-width="2"/><line x1="68" y1="218" x2="88" y2="218" stroke="#94a3b8" stroke-width="2"/><text x="78" y="232" fill="#cbd5e1" font-size="9" text-anchor="middle">GND ↓</text>
  <!-- Arrow -->
  <line x1="122" y1="166" x2="152" y2="166" stroke="#4ade80" stroke-width="2"/>
  <polygon points="152,162 160,166 152,170" fill="#4ade80"/>
  <!-- MCU block -->
  <rect x="160" y="128" width="96" height="78" rx="6" fill="#1e293b" stroke="#60a5fa"/>
  <text x="208" y="146" fill="#93c5fd" font-size="10" text-anchor="middle" font-weight="700">2. MCU CORE</text>
  <text x="208" y="164" fill="#fff" font-size="10" text-anchor="middle">STM32F4</text>
  <text x="208" y="180" fill="#a7f3d0" font-size="9" text-anchor="middle">XTAL + 100nF</text>
  <text x="208" y="196" fill="#a7f3d0" font-size="9" text-anchor="middle">SWD + NRST</text>
  <!-- Arrow -->
  <line x1="256" y1="154" x2="282" y2="154" stroke="#4ade80" stroke-width="2"/>
  <line x1="256" y1="180" x2="282" y2="180" stroke="#4ade80" stroke-width="2"/>
  <!-- Periph block -->
  <rect x="282" y="130" width="78" height="72" rx="6" fill="#1e293b" stroke="#a78bfa"/>
  <text x="321" y="146" fill="#ddd6fe" font-size="10" text-anchor="middle" font-weight="700">3. I/O</text>
  <text x="321" y="164" fill="#fff" font-size="9.5" text-anchor="middle">I2C Sensor</text>
  <text x="321" y="180" fill="#fff" font-size="9.5" text-anchor="middle">RS485 / CAN</text>
  <text x="321" y="195" fill="#fde68a" font-size="8.5" text-anchor="middle">+ TVS ESD</text>
  <text x="196" y="250" fill="#bbf7d0" font-size="10" text-anchor="middle" font-family="sans-serif">Đọc 5 giây hiểu toàn mạch · Chạy ERC phát hiện ngay chân hở!</text>

  <!-- Right Box: BAD Schematic -->
  <rect x="386" y="92" width="356" height="168" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="400" y="114" fill="#f87171" font-size="12" font-weight="700" font-family="sans-serif">✗ SAI: Nối dây chéo nhau chằng chịt, không Net Label, GND quay ngược</text>
  <rect x="415" y="136" width="60" height="42" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="445" y="160" fill="#fff" font-size="9.5" text-anchor="middle">IC1</text>
  <rect x="530" y="168" width="66" height="48" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="563" y="195" fill="#fff" font-size="9.5" text-anchor="middle">MCU</text>
  <rect x="646" y="132" width="66" height="42" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="679" y="156" fill="#fff" font-size="9.5" text-anchor="middle">Sensor</text>
  <path d="M475 145 L646 165 M475 168 L596 142 L646 142 M445 178 L445 220 L680 220 L680 174 M530 185 L495 130 L615 215 L646 155" fill="none" stroke="#f87171" stroke-width="1.8" stroke-dasharray="3 2"/>
  <circle cx="558" cy="153" r="4" fill="#ef4444"/>
  <text x="564" y="250" fill="#fecaca" font-size="10" text-anchor="middle" font-family="sans-serif">Rất dễ chập điểm nối 4 ngã, nhầm RX/TX, mất hàng giờ dò lỗi!</text>
</svg>`,
        rules: [
          'Luôn kiểm tra chéo **Pinout trên Datasheet** khi tạo/tải Symbol & Footprint (đặc biệt vị trí chân 1 IC, cực tính Diode/LED, chân D–G–S của MOSFET!).',
          'Quy ước đặt tên Net chuẩn công nghiệp: `PWR_5V`, `PWR_3V3`, `UART1_MCU_TX` (rõ hướng tín hiệu), `I2C1_SDA`, `nRST` (chữ `n` hoặc `_N` cho tín hiệu tích cực mức thấp).',
          'Không bao giờ nối 4 dây giao nhau tại 1 chấm (4-way junction) — luôn tách thành 2 ngã ba chữ T để tránh chập nhầm ngoài ý muốn.',
          'Gắn dấu `No Connect (X)` cho mọi chân chủ động không dùng và chạy **ERC (Electrical Rules Check) phải đạt 0 Errors** trước khi chuyển sang bước vẽ PCB.'
        ],
        edaNotes: [
          '**KiCad:** Tạo Hierarchical Sheets cho từng khối lớn; dùng `PWR_FLAG` ở nguồn vào để ERC không báo lỗi *Input power pin not driven*.',
          '**Altium Designer:** Dùng Multi-Sheet + `Port` / `Sheet Symbol`, quản lý tập trung qua `Parameter Set` và `Compile PCB Project` (Validate).',
          '**Cadence OrCAD Capture:** Thiết kế phân cấp Hierarchical Block + `Off-Page Connector`, kiểm tra DRC chặt bằng `Tools → Design Rules Check` rồi xuất Netlist sang Allegro.'
        ]
      },
      {
        id: 'pcb-l2',
        num: 2,
        tier: 'Cơ bản → Trung cấp',
        badge: 'Cấp 2 · Bố trí linh kiện (Placement)',
        title: 'Nghệ thuật Bố trí & Sắp xếp Linh kiện (Component Placement — 70% thành bại của bo mạch)',
        whyTitle: 'Tại sao kỹ sư giỏi dành 60–70% thời gian cho bước sắp xếp linh kiện thay vì vội đi dây ngay?',
        whyText: 'Nếu đặt linh kiện sai chỗ, bạn có đi dây khéo đến mấy mạch vẫn bị nhiễu, nóng hoặc không đi dây nổi! Nguyên tắc cốt lõi là **Phân vùng mặt bằng (Floorplanning)** tách biệt 4 khu vực: **Nguồn xung/Công suất** — **Tín hiệu số MCU** — **Analog nhạy nhiễu** — **Cổng kết nối ngoài (Connector)**, đồng thời rút ngắn tối đa mọi vòng dòng điện cao tần (tụ Decoupling 100nF sát chân VDD, thạch anh sát chân OSC).',
        svgCaption: 'Hình 2: Bản đồ phân vùng mặt bằng PCB chuẩn (Floorplanning) & Giải thích tại sao tụ Decoupling đặt sát chân MCU (< 2mm) khác hoàn toàn đặt xa.',
        svg: `<svg viewBox="0 0 760 285" class="pcb-svg" role="img" aria-label="Bản đồ phân vùng bố trí linh kiện và đặt tụ Decoupling đúng vs sai">
  <rect x="0" y="0" width="760" height="285" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="13" font-weight="700" font-family="sans-serif">BẢN ĐỒ PHÂN VÙNG BỐ TRÍ LINH KIỆN (FLOORPLANNING) &amp; QUY TẮC TỤ DECOUPLING</text>

  <!-- Left: PCB Floorplan -->
  <rect x="18" y="40" width="380" height="228" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
  <!-- Mounting holes -->
  <circle cx="34" cy="56" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="382" cy="56" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="34" cy="252" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="382" cy="252" r="7" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>

  <!-- Zone 1: Connectors on Edge -->
  <rect x="26" y="76" width="54" height="162" rx="6" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="53" y="102" fill="#fbbf24" font-size="9.5" text-anchor="middle" font-weight="700">CỔNG</text>
  <text x="53" y="116" fill="#fde68a" font-size="8.5" text-anchor="middle">USB-C</text>
  <text x="53" y="138" fill="#fde68a" font-size="8.5" text-anchor="middle">+ TVS</text>
  <text x="53" y="168" fill="#fde68a" font-size="8.5" text-anchor="middle">RS485</text>
  <text x="53" y="198" fill="#fde68a" font-size="8.5" text-anchor="middle">12V IN</text>
  <text x="53" y="226" fill="#94a3b8" font-size="8" text-anchor="middle">Mép bo!</text>

  <!-- Zone 2: Power Zone (Top) -->
  <rect x="92" y="54" width="276" height="62" rx="6" fill="#7c2d12" stroke="#fb923c" stroke-width="1.5"/>
  <text x="230" y="73" fill="#fed7aa" font-size="10.5" text-anchor="middle" font-weight="700">VÙNG NGUỒN (BUCK 12V→3.3V · LDO · MOSFET)</text>
  <text x="230" y="90" fill="#ffedd5" font-size="9" text-anchor="middle">Gần cổng nguồn vào · Tách xa vùng Analog · Thoáng tản nhiệt</text>
  <text x="230" y="105" fill="#fdba74" font-size="8.5" text-anchor="middle">PTC + Chống ngược cực P-MOSFET + Cuộn cảm L sát IC</text>

  <!-- Zone 3: Digital MCU Core (Center) -->
  <rect x="92" y="126" width="168" height="126" rx="6" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="176" y="144" fill="#93c5fd" font-size="10" text-anchor="middle" font-weight="700">VÙNG SỐ (MCU CORE)</text>
  <rect x="136" y="156" width="68" height="58" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="170" y="182" fill="#fff" font-size="10" text-anchor="middle" font-weight="700">STM32</text>
  <text x="170" y="196" fill="#7dd3fc" font-size="8" text-anchor="middle">LQFP64</text>
  <!-- Decoupling caps hugging MCU -->
  <rect x="116" y="164" width="14" height="8" rx="2" fill="#fbbf24"/>
  <rect x="116" y="194" width="14" height="8" rx="2" fill="#fbbf24"/>
  <rect x="210" y="164" width="14" height="8" rx="2" fill="#fbbf24"/>
  <!-- XTAL hugging MCU -->
  <rect x="148" y="222" width="44" height="18" rx="3" fill="#e2e8f0" stroke="#94a3b8"/>
  <text x="170" y="234" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">8MHz XTAL</text>
  <text x="106" y="246" fill="#fde047" font-size="8">Tụ 100nF sát chân!</text>

  <!-- Zone 4: Analog / RF Sensitive (Bottom Right) -->
  <rect x="270" y="126" width="98" height="126" rx="6" fill="#312e81" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="319" y="148" fill="#ddd6fe" font-size="10" text-anchor="middle" font-weight="700">VÙNG ANALOG</text>
  <text x="319" y="166" fill="#ede9fe" font-size="9" text-anchor="middle">ADC · Op-Amp</text>
  <text x="319" y="182" fill="#ede9fe" font-size="9" text-anchor="middle">Cảm biến</text>
  <text x="319" y="200" fill="#c4b5fd" font-size="8.5" text-anchor="middle">VDDA + Ferrite</text>
  <text x="319" y="222" fill="#a5b4fc" font-size="8" text-anchor="middle">Tránh xa cuộn</text>
  <text x="319" y="234" fill="#a5b4fc" font-size="8" text-anchor="middle">cảm Buck!</text>

  <!-- Right: Decoupling Cap WHY diagram -->
  <rect x="414" y="40" width="328" height="108" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="428" y="60" fill="#4ade80" font-size="11.5" font-weight="700" font-family="sans-serif">✓ ĐÚNG: Tụ 100nF đặt NGAY SÁT chân VDD/VSS (&lt; 2mm)</text>
  <rect x="434" y="76" width="76" height="44" rx="4" fill="#1e293b" stroke="#38bdf8"/><text x="472" y="102" fill="#fff" font-size="10" text-anchor="middle">MCU VDD</text>
  <line x1="510" y1="88" x2="540" y2="88" stroke="#fbbf24" stroke-width="3"/>
  <rect x="540" y="78" width="26" height="40" rx="3" fill="#f59e0b"/><text x="553" y="102" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">100n</text>
  <line x1="510" y1="110" x2="540" y2="110" stroke="#94a3b8" stroke-width="3"/>
  <circle cx="578" cy="110" r="5" fill="#34d399"/><text x="590" y="113" fill="#a7f3d0" font-size="9">Via → L2 GND</text>
  <text x="580" y="138" fill="#bbf7d0" font-size="9.5" text-anchor="middle">Vòng dòng siêu nhỏ → tự cảm ESL cực thấp → áp 3.3V phẳng lì!</text>

  <rect x="414" y="160" width="328" height="108" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="428" y="180" fill="#f87171" font-size="11.5" font-weight="700" font-family="sans-serif">✗ SAI: Đặt tụ 100nF cách xa 2–3cm bằng dây mảnh</text>
  <rect x="434" y="196" width="76" height="44" rx="4" fill="#1e293b" stroke="#94a3b8"/><text x="472" y="222" fill="#fff" font-size="10" text-anchor="middle">MCU VDD</text>
  <path d="M510 208 L545 208 Q552 198 559 208 Q566 198 573 208 Q580 198 587 208 L645 208" fill="none" stroke="#ef4444" stroke-width="2.2"/>
  <text x="576" y="195" fill="#fca5a5" font-size="8.5" text-anchor="middle">Tự cảm dây L_trace lớn!</text>
  <rect x="645" y="198" width="26" height="40" rx="3" fill="#f59e0b"/><text x="658" y="222" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">100n</text>
  <line x1="510" y1="230" x2="645" y2="230" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2"/>
  <text x="580" y="258" fill="#fecaca" font-size="9.5" text-anchor="middle">Xung chuyển mạch MHz bị L_trace chặn → sụt áp, MCU reset ngẫu nhiên!</text>
</svg>`,
        rules: [
          '**Bước 1 (Cố định cơ khí):** Đặt đúng tọa độ lỗ bắt vít (Mounting Holes), cổng USB-C, jack nguồn, nút nhấn, đèn LED hiển thị ra mép bo mạch trước tiên.',
          '**Bước 2 (Phân vùng chức năng):** Gom linh kiện cùng khối lại thành từng cụm (**KiCad: Cross-probe** chọn từ Schematic; **Altium: Room / Component Placement → Arrange Within Rectangle**; **Cadence: Place → Quickplace by Room**).',
          '**Bước 3 (Ưu tiên linh kiện nhạy):** Tụ Decoupling `100nF` sát từng cặp chân `VDD/VSS` (dòng điện đi từ nguồn → qua chân tụ → mới vào chân IC!); Thạch anh & 2 tụ tải sát chân `OSC_IN/OUT` (< 5mm), bao vòng GND xung quanh và **cấm đi dây tín hiệu khác dưới bụng thạch anh**.',
          '**Bước 4 (Hướng xoay & Thẩm mỹ sản xuất):** Xoay các IC có chấm Chân 1 cùng về 1 hướng (giảm 90% lỗi hàn ngược tại xưởng SMT), xếp điện trở/tụ SMD thẳng hàng song song, giữ khoảng cách tối thiểu `≥ 0.5mm` giữa các linh kiện SMD để máy gắp & tay hàn dễ thao tác.'
        ],
        edaNotes: [
          '**KiCad:** Bật *Cross-probing* (chia đôi màn hình Schematic + PCB), bấm vào khối bên Schematic để gom linh kiện cực nhanh; dùng `Ctrl+Shift+M` đặt tọa độ chính xác.',
          '**Altium Designer:** Nhấn `T → O → L` (Cross Select Mode), chọn 1 khối ở Schematic rồi sang PCB bấm `Tools → Component Placement → Arrange Within Rectangle`!',
          '**Cadence Allegro:** Gắn thuộc tính `ROOM` trên OrCAD Schematic → sang Allegro dùng `Place → Quickplace` để thả tự động từng nhóm linh kiện gọn gàng vào từng vùng.'
        ]
      },
      {
        id: 'pcb-l3',
        num: 3,
        tier: 'Cơ bản → Trung cấp',
        badge: 'Cấp 3 · Bộ Luật DRC, Dây đồng & Via',
        title: 'Thiết lập Bộ Luật Thiết kế (Design Rules / DRC): Độ rộng dây, Khe hở Clearance, Via & Thermal Relief',
        whyTitle: 'Tại sao BẮT BUỘC cài Design Rules (DRC) TRƯỚC khi kéo đường dây đầu tiên?',
        whyText: 'Bộ luật DRC giống như "lan can an toàn" tự động của phần mềm: khi bạn kéo dây quá mảnh so với khả năng ăn mòn của nhà máy PCB (ví dụ `< 0.127mm / 5 mil`), hoặc đi sát quá mức cho phép gây phóng điện/chập thiếc, phần mềm sẽ chặn hoặc báo lỗi ngay lập tức. Nhờ vậy mạch đặt xưởng về tỷ lệ chạy thành công ngay lần đầu đạt > 98%!',
        svgCaption: 'Hình 3: Giải phẫu chuẩn Via & Khe hở (Clearance), Góc bẻ dây 45° vs 90°, Thermal Relief khi hàn vào vùng đồng GND và thang độ rộng dây đồng 1oz.',
        svg: `<svg viewBox="0 0 760 270" class="pcb-svg" role="img" aria-label="Bộ luật DRC, độ rộng dây, góc bẻ 45 độ, Via và Thermal Relief">
  <rect x="0" y="0" width="760" height="270" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="13" font-weight="700" font-family="sans-serif">BỘ LUẬT DRC CỐT LÕI: ĐỘ RỘNG DÂY (1oz) · GÓC VÁT 45° · VIA · THERMAL RELIEF</text>

  <!-- Panel 1: Trace Width Scale -->
  <rect x="18" y="40" width="236" height="214" rx="8" fill="#1e293b" stroke="#475569"/>
  <text x="30" y="60" fill="#f8fafc" font-size="11" font-weight="700">1. Độ rộng dây đồng (1oz, ΔT=10°C)</text>
  <rect x="30" y="76" width="120" height="6" rx="3" fill="#38bdf8"/><text x="158" y="83" fill="#7dd3fc" font-size="9.5">0.20–0.25mm: Tín hiệu</text>
  <rect x="30" y="106" width="120" height="12" rx="4" fill="#22c55e"/><text x="158" y="116" fill="#86efac" font-size="9.5">0.50mm: ~0.7A (MCU)</text>
  <rect x="30" y="140" width="120" height="18" rx="4" fill="#f59e0b"/><text x="158" y="153" fill="#fde68a" font-size="9.5">1.00mm: ~1.3A (5V)</text>
  <rect x="30" y="180" width="120" height="26" rx="4" fill="#ef4444"/><text x="158" y="197" fill="#fca5a5" font-size="9.5">2.00mm: ~2.4A (Tải)</text>
  <text x="30" y="232" fill="#cbd5e1" font-size="9">Luật xưởng an toàn (JLCPCB):</text>
  <text x="30" y="245" fill="#94a3b8" font-size="9">Min Trace ≥ 0.15mm (6mil) · Clearance ≥ 0.15mm</text>

  <!-- Panel 2: 45 deg vs 90 deg & Clearance -->
  <rect x="266" y="40" width="234" height="214" rx="8" fill="#1e293b" stroke="#475569"/>
  <text x="278" y="60" fill="#f8fafc" font-size="11" font-weight="700">2. Góc bẻ dây &amp; Khe hở (Clearance)</text>
  <!-- Good 45 deg -->
  <polyline points="286,125 322,125 344,103 344,78" fill="none" stroke="#22c55e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="364" y="96" fill="#4ade80" font-size="10" font-weight="700">✓ Góc 45° / Bo cung</text>
  <text x="364" y="110" fill="#bbf7d0" font-size="8.5">Ít phản xạ, ăn mòn đều</text>
  <!-- Bad 90 deg -->
  <polyline points="286,195 344,195 344,155" fill="none" stroke="#ef4444" stroke-width="6" stroke-linejoin="miter"/>
  <circle cx="344" cy="195" r="9" fill="none" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="2 2"/>
  <text x="364" y="172" fill="#f87171" font-size="10" font-weight="700">✗ Tránh góc nhọn 90°</text>
  <text x="364" y="186" fill="#fecaca" font-size="8.5">Acid trap &amp; thay đổi</text>
  <text x="364" y="198" fill="#fecaca" font-size="8.5">trở kháng đột ngột</text>
  <!-- Clearance callout -->
  <line x1="286" y1="226" x2="478" y2="226" stroke="#60a5fa" stroke-width="4"/>
  <line x1="286" y1="242" x2="478" y2="242" stroke="#60a5fa" stroke-width="4"/>
  <text x="382" y="238" fill="#fde047" font-size="8.5" text-anchor="middle" font-weight="700">↕ Clearance ≥ 0.2mm (áp thấp) / ≥ 1.5mm (220V!)</text>

  <!-- Panel 3: Via Anatomy & Thermal Relief -->
  <rect x="512" y="40" width="230" height="214" rx="8" fill="#1e293b" stroke="#475569"/>
  <text x="524" y="60" fill="#f8fafc" font-size="11" font-weight="700">3. Chuẩn Via &amp; Thermal Relief</text>
  <!-- Via -->
  <circle cx="556" cy="108" r="22" fill="#f59e0b"/>
  <circle cx="556" cy="108" r="11" fill="#0f172a"/>
  <text x="590" y="96" fill="#fde68a" font-size="9.5" font-weight="700">Via phổ thông chuẩn:</text>
  <text x="590" y="110" fill="#e2e8f0" font-size="9">Lỗ khoan (Drill): 0.3mm</text>
  <text x="590" y="124" fill="#e2e8f0" font-size="9">Đường kính ngoài: 0.6mm</text>
  <text x="590" y="138" fill="#94a3b8" font-size="8.5">Chịu ~0.5A/via (dòng to dùng 2-4 via!)</text>

  <!-- Thermal Relief pad inside copper pour -->
  <rect x="526" y="158" width="60" height="58" rx="6" fill="#065f46" stroke="#10b981"/>
  <circle cx="556" cy="187" r="18" fill="#0f172a"/>
  <line x1="556" y1="162" x2="556" y2="212" stroke="#10b981" stroke-width="5"/>
  <line x1="531" y1="187" x2="581" y2="187" stroke="#10b981" stroke-width="5"/>
  <circle cx="556" cy="187" r="11" fill="#f59e0b"/>
  <circle cx="556" cy="187" r="5" fill="#0f172a"/>
  <text x="596" y="176" fill="#4ade80" font-size="9.5" font-weight="700">✓ Thermal Relief</text>
  <text x="596" y="190" fill="#cbd5e1" font-size="8.5">4 nan giữ nhiệt khi hàn</text>
  <text x="596" y="203" fill="#cbd5e1" font-size="8.5">linh kiện vào GND rộng!</text>
  <text x="524" y="242" fill="#94a3b8" font-size="8.5">Riêng Via GND &amp; pad tản nhiệt IC → nối đặc 100%!</text>
</svg>`,
        rules: [
          '**Bộ Luật Vàng khởi đầu (an toàn cho 99% nhà máy PCB không mất phụ phí):** `Min Track Width = 0.15mm (6mil)`, `Min Clearance = 0.15mm` (ưu tiên `0.2mm`), `Via = 0.6mm / 0.3mm` (ngoài/lỗ khoan), `Silkscreen Width ≥ 0.15mm` & không đè lên Pad đồng!',
          '**Quy tắc phân lớp độ rộng dây (Net Class):** Tạo ít nhất 3 Net Class — `Signal` (`0.2–0.25mm`), `Power_3V3_5V` (`0.5–0.8mm`), `Power_HighCurrent` (`1.2–2.5mm` hoặc đổ vùng đồng Polygon Pour).',
          '**Quy tắc Via chịu dòng:** 1 Via chuẩn `0.3mm` chỉ nên dẫn tối đa ~`0.5A–0.7A`. Đường nguồn `2A` chuyển lớp bắt buộc đặt **3–4 Via song song** để tránh nóng cháy lỗ mạ!',
          '**An toàn điện áp cao (AC 220V / 48V+):** Nếu mạch có Relay đóng tải 220V AC, khe hở cách điện (Creepage & Clearance) giữa vùng AC và vùng 3.3V tối thiểu `≥ 3.0mm–4.0mm` và **cắt rãnh cách ly (Milled Slot)** trên PCB!'
        ],
        edaNotes: [
          '**KiCad:** `File → Board Setup → Design Rules → Constraints & Net Classes`. Tạo Net Class `PWR` gắn vào net `+3V3/+5V/+12V` để tự động đổi bề rộng dây khi vẽ.',
          '**Altium Designer:** `Design → Rules` — cấu hình lần lượt `Electrical → Clearance`, `Routing → Width` (gán theo `InNetClass(\'Power\')`), `Routing Via Style`, và `Plane → Polygon Connect Style` (Thermal Relief cho Pad, Direct Connect cho Via!).',
          '**Cadence Allegro:** Mở **Constraint Manager (`Setup → Constraints`)** — phân tách cực kỳ khoa học thành 3 bảng: `Physical` (Width/Via), `Spacing` (Clearance), và `Electrical` (Impedance/Length/Diff Pair)!'
        ]
      },
      {
        id: 'pcb-l4',
        num: 4,
        tier: 'Trung cấp',
        badge: 'Cấp 4 · Nguồn Xung & Return Path',
        title: 'Thiết kế Mạch Nguồn Buck Converter & Bản chất Đường Dòng Quay Về (Solid GND Return Path)',
        whyTitle: 'Tại sao cùng 1 sơ đồ Buck Converter 12V→3.3V mà mạch người này chạy mát êm, mạch người kia nhiễu nặng làm treo STM32/Wi-Fi?',
        whyText: 'Mạch nguồn xung Buck đóng cắt ở `300kHz – 2MHz`. Vòng dòng điện chuyển mạch (**Hot Loop**: `C_IN → IC SW → Diode/MOSFET dưới → GND`) có tốc độ biến thiên dòng `di/dt` cực lớn — nếu vòng này rộng như cái ăng-ten, nó sẽ phát xạ nhiễu điện từ (EMI) đánh sập cả ADC lẫn Wi-Fi! Tương tự, mọi tín hiệu cao tần trên lớp L1 đều có **dòng quay về (Return Current) chạy sát ngay bên dưới nó trên L2 Solid GND** — chỉ cần cắt một rãnh trên mặt GND chắn ngang dây tín hiệu là dòng quay về phải đi vòng lớn, tạo thành ăng-ten phát nhiễu!',
        svgCaption: 'Hình 4: Thu nhỏ Vòng Nóng (Hot Loop) trên mạch Buck Converter & Lý do TUYỆT ĐỐI KHÔNG CẮT RÃNH mặt phẳng GND dưới dây tín hiệu nhanh.',
        svg: `<svg viewBox="0 0 760 270" class="pcb-svg" role="img" aria-label="Vòng nóng Buck Converter và đường dòng quay về trên mặt GND liền mạch">
  <rect x="0" y="0" width="760" height="270" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="13" font-weight="700" font-family="sans-serif">NGUỒN XUNG BUCK (HOT LOOP NHỎ NHẤT) &amp; ĐƯỜNG DÒNG QUAY VỀ (RETURN PATH)</text>

  <!-- Left: Buck Hot Loop -->
  <rect x="18" y="40" width="356" height="214" rx="8" fill="#1e293b" stroke="#fb923c" stroke-width="1.5"/>
  <text x="30" y="60" fill="#fed7aa" font-size="11" font-weight="700">1. Mạch Buck Converter: Thu gọn nút SW &amp; Hot Loop</text>
  <!-- Compact hot loop -->
  <rect x="34" y="76" width="52" height="58" rx="4" fill="#f59e0b"/><text x="60" y="108" fill="#0f172a" font-size="9.5" text-anchor="middle" font-weight="700">C_IN</text>
  <rect x="102" y="74" width="74" height="62" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><text x="139" y="100" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">BUCK IC</text><text x="139" y="116" fill="#fbbf24" font-size="8.5" text-anchor="middle">SW Node</text>
  <rect x="192" y="76" width="64" height="58" rx="6" fill="#475569" stroke="#cbd5e1"/><text x="224" y="108" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">L (Cuộn)</text>
  <rect x="272" y="76" width="52" height="58" rx="4" fill="#22c55e"/><text x="298" y="108" fill="#052e16" font-size="9.5" text-anchor="middle" font-weight="700">C_OUT</text>
  <!-- Hot loop highlight -->
  <rect x="28" y="69" width="156" height="74" rx="8" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="106" y="158" fill="#f87171" font-size="9.5" text-anchor="middle" font-weight="700">HOT LOOP: Sát nhau nhất có thể!</text>
  <!-- Feedback path safely routed away -->
  <path d="M298 134 L298 184 L139 184 L139 136" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <text x="218" y="199" fill="#7dd3fc" font-size="9" text-anchor="middle">✓ Dây hồi tiếp FB đi vòng tránh xa cuộn cảm L &amp; nút SW!</text>
  <text x="30" y="224" fill="#cbd5e1" font-size="9">• Đổ đồng rộng ngắn cho nút SW (không kéo dây dài).</text>
  <text x="30" y="240" fill="#cbd5e1" font-size="9">• Cắm 4–6 Via GND ngay sát chân GND của C_IN, IC &amp; C_OUT.</text>

  <!-- Right: Return Current Path GOOD vs BAD -->
  <rect x="386" y="40" width="356" height="102" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="400" y="59" fill="#4ade80" font-size="11" font-weight="700">✓ ĐÚNG: Mặt GND L2 liền mạch → Dòng về bám sát dưới dây</text>
  <rect x="404" y="70" width="320" height="46" rx="4" fill="#065f46" stroke="#34d399"/>
  <line x1="418" y1="88" x2="710" y2="88" stroke="#38bdf8" stroke-width="4"/>
  <line x1="710" y1="100" x2="418" y2="100" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 3"/>
  <text x="564" y="83" fill="#bae6fd" font-size="8.5" text-anchor="middle">Tín hiệu L1 (SPI 20MHz / USB) ──────────►</text>
  <text x="564" y="112" fill="#fef08a" font-size="8.5" text-anchor="middle">◄────────── Return Current trên L2 GND (Vòng diện tích = 0!)</text>
  <text x="564" y="133" fill="#bbf7d0" font-size="9" text-anchor="middle">Từ trường triệt tiêu hoàn toàn → hầu như KHÔNG phát xạ EMI!</text>

  <rect x="386" y="152" width="356" height="102" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="400" y="171" fill="#f87171" font-size="11" font-weight="700">✗ SAI: Cắt rãnh trên mặt GND chắn ngang dây tín hiệu nhanh</text>
  <rect x="404" y="182" width="145" height="48" rx="4" fill="#7f1d1d" stroke="#f87171"/>
  <rect x="579" y="182" width="145" height="48" rx="4" fill="#7f1d1d" stroke="#f87171"/>
  <text x="564" y="210" fill="#fca5a5" font-size="8.5" text-anchor="middle" font-weight="700">RÃNH</text>
  <line x1="418" y1="196" x2="710" y2="196" stroke="#38bdf8" stroke-width="3.5"/>
  <path d="M708 206 L584 206 L584 236 L544 236 L544 206 L418 206" fill="none" stroke="#fde047" stroke-width="2.2" stroke-dasharray="4 2"/>
  <text x="564" y="247" fill="#fecaca" font-size="9" text-anchor="middle">Dòng quay về buộc đi vòng quanh rãnh → biến thành ăng-ten phát nhiễu!</text>
</svg>`,
        rules: [
          '**Vòng Hot Loop của Buck phải nhỏ hết mức:** Đặt tụ đầu vào `C_IN` (`10µF // 100nF`) sát chân `VIN` & `GND` của IC Buck nhất có thể (cùng nằm 1 mặt bo mạch, không nhảy Via trước khi chạm tụ!).',
          '**Nút chuyển mạch SW (`Switching Node`)** nối chân SW của IC tới cuộn cảm phải ngắn và đổ vùng đồng vừa đủ — tuyệt đối không kéo dài và không chạy bất kỳ dây tín hiệu hay dây `FB` nào cắt ngang bên dưới cuộn cảm.',
          '**Tách khu vực, KHÔNG cắt nát GND:** Giữ 1 mặt phẳng `Solid GND` chung liên tục, nhưng bố trí linh kiện Analog ở 1 góc riêng và Công suất ở 1 góc riêng — dòng cao tần tự động bám sát từng khu vực mà không bao giờ trộn vào nhau!',
          '**Via Stitching (Khâu mặt đất):** Rải các Via nối GND dọc mép bo mạch và gần mọi điểm dây tín hiệu đổi lớp (`L1 ↔ L4`) để dòng quay về có đường chuyển mặt tham chiếu ngắn nhất.'
        ],
        edaNotes: [
          '**KiCad:** Đổ vùng đồng bằng `Add Filled Zone (Ctrl+Shift+Z)` gán net `GND`, bấm `B` để tự động tính toán lại vùng đồng sau mỗi lần chỉnh dây.',
          '**Altium Designer:** Dùng `Place → Polygon Pour` (`P → G`), bật tùy chọn *Remove Dead Copper* và *Pour Over All Same Net Objects*; bấm `T → G → A` để Repour toàn bộ.',
          '**Cadence Allegro:** Dùng `Shape → Dynamic Copper` (tự động né dây & Via theo thời gian thực cực kỳ mượt — ưu điểm nổi tiếng của Allegro!).'
        ]
      },
      {
        id: 'pcb-l5',
        num: 5,
        tier: 'Nâng cao',
        badge: 'Cấp 5 · Stackup 4–6 Lớp & Trở kháng',
        title: 'Thiết kế Xếp lớp Stackup (2 · 4 · 6 Lớp) & Kiểm soát Trở kháng 50Ω / 90Ω / 100Ω',
        whyTitle: 'Tại sao bo mạch 4 lớp hiện đại gần như cùng giá bo 2 lớp (JLCPCB) nhưng chống nhiễu tốt hơn gấp 20 lần?',
        whyText: 'Trên PCB 2 lớp, dây tín hiệu ở Top cách mặt GND ở Bottom tới `1.6mm` (dày cả tấm FR4) nên từ trường lan rộng gây nhiễu xuyên âm rất mạnh. Khi lên **4 lớp chuẩn vàng (`L1 Signal | L2 Solid GND | L3 Power | L4 Signal`)**, lớp Prepreg cách điện giữa L1 và L2 chỉ mỏng **`0.1mm – 0.2mm`**! Nhờ khoảng cách `H` siêu nhỏ đó, năng lượng điện từ bị "khóa chặt" giữa dây L1 và mặt L2 GND, giảm phát xạ EMI hơn 20 dB và cho phép tính chính xác trở kháng `50Ω` (RF/Clock), `90Ω` (USB), `100Ω` (Ethernet/LVDS)!',
        svgCaption: 'Hình 5: Mặt cắt Stackup 4 Lớp chuẩn vàng (khoảng cách H mỏng 0.1–0.2mm giữa L1–L2) & Hình học tính Trở kháng Microstrip 50Ω / Vi sai 90Ω.',
        svg: `<svg viewBox="0 0 760 272" class="pcb-svg" role="img" aria-label="Mặt cắt Stackup 4 lớp chuẩn vàng và hình học trở kháng vi sai">
  <rect x="0" y="0" width="760" height="272" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="13" font-weight="700" font-family="sans-serif">MẶT CẮT STACKUP 4 LỚP CHUẨN VÀNG &amp; HÌNH HỌC KIỂM SOÁT TRỞ KHÁNG (IMPEDANCE)</text>

  <!-- Left: 4-Layer Stackup Cross-Section -->
  <rect x="18" y="42" width="368" height="212" rx="8" fill="#1e293b" stroke="#6366f1" stroke-width="1.5"/>
  <text x="32" y="62" fill="#c7d2fe" font-size="11" font-weight="700">Stackup 4 Lớp Chuẩn (Tổng dày 1.6mm · vd JLC04161H)</text>

  <!-- L1 Copper -->
  <rect x="34" y="76" width="210" height="14" rx="2" fill="#f59e0b"/>
  <text x="139" y="87" fill="#0f172a" font-size="9" text-anchor="middle" font-weight="700">L1 TOP: Signal + Linh kiện (1oz)</text>
  <text x="254" y="87" fill="#fde68a" font-size="9">← Dây nhanh / USB</text>

  <!-- Prepreg thin H -->
  <rect x="34" y="90" width="210" height="18" fill="#14532d"/>
  <text x="139" y="102" fill="#86efac" font-size="8.5" text-anchor="middle">Prepreg mỏng H ≈ 0.1–0.2mm (εr ≈ 4.1)</text>
  <text x="254" y="102" fill="#4ade80" font-size="9" font-weight="700">★ RẤT MỎNG!</text>

  <!-- L2 Solid GND -->
  <rect x="34" y="108" width="210" height="15" rx="2" fill="#10b981"/>
  <text x="139" y="119" fill="#022c22" font-size="9" text-anchor="middle" font-weight="700">L2 INNER 1: SOLID GND PLANE (Liền 100%!)</text>
  <text x="254" y="119" fill="#6ee7b7" font-size="9">← Mặt chuẩn EMI</text>

  <!-- Thick FR4 Core -->
  <rect x="34" y="123" width="210" height="58" fill="#334155"/>
  <text x="139" y="150" fill="#cbd5e1" font-size="9.5" text-anchor="middle" font-weight="700">FR-4 CORE (~1.06 – 1.20 mm)</text>
  <text x="139" y="164" fill="#94a3b8" font-size="8.5" text-anchor="middle">Lõi cứng cách điện trung tâm</text>

  <!-- L3 Power -->
  <rect x="34" y="181" width="210" height="15" rx="2" fill="#ef4444"/>
  <text x="139" y="192" fill="#fff" font-size="9" text-anchor="middle" font-weight="700">L3 INNER 2: POWER (3V3 / 5V) hoặc GND</text>
  <text x="254" y="192" fill="#fca5a5" font-size="9">← Phân phối nguồn</text>

  <!-- Prepreg bottom -->
  <rect x="34" y="196" width="210" height="18" fill="#14532d"/>
  <text x="139" y="208" fill="#86efac" font-size="8.5" text-anchor="middle">Prepreg mỏng H ≈ 0.1–0.2mm</text>

  <!-- L4 Bottom -->
  <rect x="34" y="214" width="210" height="14" rx="2" fill="#3b82f6"/>
  <text x="139" y="225" fill="#fff" font-size="9" text-anchor="middle" font-weight="700">L4 BOTTOM: Signal chậm + GND Pour</text>
  <text x="254" y="225" fill="#93c5fd" font-size="9">← I/O, Test points</text>

  <text x="202" y="246" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Mẹo Pro: Nếu mạch ít nhánh nguồn → dùng Sig | GND | GND | Sig (Chống nhiễu ĐỈNH CAO!)</text>

  <!-- Right: Differential Pair Cross-Section -->
  <rect x="400" y="42" width="342" height="212" rx="8" fill="#1e293b" stroke="#22d3ee" stroke-width="1.5"/>
  <text x="414" y="62" fill="#67e8f9" font-size="11" font-weight="700">Hình học Cặp Vi Sai (Edge-Coupled Microstrip)</text>
  <!-- Two traces W separated by S above GND plane at height H -->
  <rect x="488" y="96" width="52" height="14" rx="2" fill="#f59e0b"/>
  <text x="514" y="106" fill="#0f172a" font-size="9" text-anchor="middle" font-weight="700">D+ (W)</text>
  <rect x="572" y="96" width="52" height="14" rx="2" fill="#f59e0b"/>
  <text x="598" y="106" fill="#0f172a" font-size="9" text-anchor="middle" font-weight="700">D- (W)</text>
  <!-- S gap arrow -->
  <line x1="540" y1="88" x2="572" y2="88" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="556" y="83" fill="#7dd3fc" font-size="9.5" text-anchor="middle" font-weight="700">S (Khe hở)</text>
  <!-- Dielectric H -->
  <rect x="424" y="110" width="294" height="36" fill="#14532d" opacity="0.75"/>
  <text x="454" y="132" fill="#86efac" font-size="9.5" font-weight="700">↕ H</text>
  <!-- Field lines -->
  <path d="M514 110 C514 134 504 142 496 146 M514 110 L514 146 M598 110 L598 146 M598 110 C598 134 608 142 616 146 M540 103 C556 103 556 103 572 103" fill="none" stroke="#fde047" stroke-width="1.2" stroke-dasharray="3 2"/>
  <!-- GND Plane -->
  <rect x="424" y="146" width="294" height="14" rx="2" fill="#10b981"/>
  <text x="571" y="156" fill="#022c22" font-size="9" text-anchor="middle" font-weight="700">MẶT PHẲNG THAM CHIẾU L2 SOLID GND</text>

  <!-- Impedance Cheat Box -->
  <g font-family="sans-serif" font-size="9.5">
    <text x="416" y="182" fill="#fff" font-weight="700">3 Chuẩn Trở kháng hay gặp nhất:</text>
    <text x="416" y="199" fill="#bae6fd">• <tspan font-weight="700" fill="#38bdf8">50Ω Single-Ended:</tspan> Ăng-ten Wi-Fi/BLE/LoRa, Clock, SDRAM</text>
    <text x="416" y="216" fill="#fde68a">• <tspan font-weight="700" fill="#fbbf24">90Ω Differential:</tspan> USB 2.0 / USB-C D+ &amp; D-</text>
    <text x="416" y="233" fill="#bbf7d0">• <tspan font-weight="700" fill="#4ade80">100Ω / 120Ω Diff:</tspan> Ethernet RMII/MDI (100Ω) · CAN / RS485 (120Ω)</text>
    <text x="416" y="248" fill="#94a3b8" font-size="8.5">→ Nhập đúng bảng Stackup xưởng vào Layer Stack Manager để tự tính W &amp; S!</text>
  </g>
</svg>`,
        rules: [
          '**Quy tắc 4 lớp:** Với bo có STM32/ESP32 + USB + cảm biến/RS485, ưu tiên lên thẳng **4 lớp** (`Sig | GND | PWR | Sig` hoặc `Sig | GND | GND | Sig`) — dễ đi dây hơn gấp đôi và gần như triệt tiêu lỗi nhiễu.',
          '**Quy tắc 6 lớp (Embedded Linux / DDR3 / Ethernet Gigabit):** Dùng Stackup `L1 Sig | L2 GND | L3 Sig | L4 PWR | L5 GND | L6 Sig` để MỌI lớp tín hiệu (`L1, L3, L6`) đều nằm sát ngay cạnh ít nhất 1 mặt phẳng GND đặc!',
          '**Tính W và S từ chính xưởng sản xuất:** Trở kháng phụ thuộc vào độ dày Prepreg `H` và hằng số điện môi `εr` của nhà máy — tra trực tiếp **JLCPCB Impedance Calculator** hoặc nhập bảng Stackup vào Altium/Cadence trước khi kéo dây USB/RF.'
        ],
        edaNotes: [
          '**KiCad:** `Board Setup → Physical Stackup` nhập thông số `H` & `εr`, sau đó dùng `Calculator Tools → Transmission Line` tính đúng `W` và `S` cho `90Ω` rồi nhập vào `Net Classes → Differential Pair`.',
          '**Altium Designer:** Mở `Design → Layer Stack Manager` → tab **Impedance** → thêm Profile `D90 (90Ω Diff)` & `S50 (50Ω)` — Altium tự động tính toán `W` và `S` chính xác bằng bộ giải trường Simbeor!',
          '**Cadence Allegro:** Dùng `Setup → Cross-section Editor` (khai báo stackup từng lớp) kết hợp `Constraint Manager → Electrical → Routing → Differential Pair & Impedance` (chuẩn công nghiệp cho bo DDR4/PCIe 8–16 lớp!).'
        ]
      },
      {
        id: 'pcb-l6',
        num: 6,
        tier: 'Nâng cao',
        badge: 'Cấp 6 · High-Speed, Crosstalk & ESD',
        title: 'Đi dây Tốc độ cao: Differential Pair, Cân bằng độ dài (Length Matching), Luật 3W & Chống ESD',
        whyTitle: 'Tại sao dây USB/SPI tốc độ cao đi song song quá sát nhau lại tự làm méo dữ liệu, và đặt Diode TVS sai chỗ lại khiến chip vẫn chết vì tĩnh điện?',
        whyText: 'Hai đường dây tín hiệu nhanh chạy song song sát nhau ghép tụ/cảm ký sinh tạo ra **nhiễu xuyên âm (Crosstalk)** — áp dụng **Luật 3W** (tâm-đến-tâm ≥ 3× bề rộng dây `W`, tức khe hở ≥ `2W`) giảm Crosstalk tới > 70%! Với cặp vi sai (`D+/D-`), hai dây phải đi cặp kè nhau và có chiều dài lệch nhau nhỏ hơn ngưỡng cho phép (dùng **uốn rắn Serpentine** bù đoạn ngắn hơn). Còn với xung tĩnh điện **ESD 8kV–15kV**, diode TVS phải đặt **NGAY CỬA NGÕ cổng cắm** để xả dòng sét xuống GND trước khi nó đi sâu vào bo mạch!',
        svgCaption: 'Hình 6: Luật 3W chống nhiễu xuyên âm, Bù độ dài Serpentine cho Cặp vi sai (Length Matching) & Đặt Diode TVS ESD ĐÚNG vs SAI.',
        svg: `<svg viewBox="0 0 760 272" class="pcb-svg" role="img" aria-label="Luật 3W, Cặp vi sai Serpentine Length Matching và vị trí Diode TVS ESD">
  <rect x="0" y="0" width="760" height="272" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="13" font-weight="700" font-family="sans-serif">HIGH-SPEED ROUTING: LUẬT 3W · CÂN BẰNG ĐỘ DÀI (SERPENTINE) · BẢO VỆ TVS ESD</text>

  <!-- Panel 1: 3W Rule -->
  <rect x="18" y="40" width="234" height="214" rx="8" fill="#1e293b" stroke="#38bdf8"/>
  <text x="30" y="60" fill="#7dd3fc" font-size="11" font-weight="700">1. Luật 3W chống Crosstalk</text>
  <!-- 2 parallel traces spaced by >= 2W edge-to-edge (3W center-to-center) -->
  <rect x="34" y="88" width="202" height="14" rx="2" fill="#38bdf8"/>
  <text x="135" y="99" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">Dây 1 (Bề rộng = W)</text>
  <line x1="88" y1="102" x2="88" y2="132" stroke="#fde047" stroke-width="1.5"/>
  <text x="148" y="121" fill="#fde047" font-size="9.5" text-anchor="middle" font-weight="700">Khe trống ≥ 2W (Tâm-Tâm ≥ 3W)</text>
  <rect x="34" y="132" width="202" height="14" rx="2" fill="#a78bfa"/>
  <text x="135" y="143" fill="#0f172a" font-size="8.5" text-anchor="middle" font-weight="700">Dây 2 (Bề rộng = W)</text>
  <text x="30" y="176" fill="#e2e8f0" font-size="9">• Giảm &gt; 70% nhiễu xuyên âm</text>
  <text x="30" y="192" fill="#e2e8f0" font-size="9">  giữa dây Clock / SPI / Analog.</text>
  <text x="30" y="212" fill="#86efac" font-size="9">• Luật 20H: Thụt mặt Power L3 vào</text>
  <text x="30" y="226" fill="#86efac" font-size="9">  sâu hơn mặt GND L2 ở mép bo!</text>

  <!-- Panel 2: Diff Pair + Serpentine -->
  <rect x="264" y="40" width="234" height="214" rx="8" fill="#1e293b" stroke="#22c55e"/>
  <text x="276" y="60" fill="#4ade80" font-size="11" font-weight="700">2. Cặp Vi sai &amp; Bù độ dài</text>
  <!-- D+ straight -->
  <path d="M278 106 L484 106" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
  <text x="292" y="98" fill="#fde68a" font-size="9" font-weight="700">D+</text>
  <!-- D- with smooth trombone serpentine -->
  <path d="M278 122 L338 122 C344 122 344 150 352 150 C360 150 360 122 368 122 C376 122 376 150 384 150 C392 150 392 122 400 122 L484 122" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
  <text x="292" y="138" fill="#7dd3fc" font-size="9" font-weight="700">D-</text>
  <text x="380" y="172" fill="#bbf7d0" font-size="9.5" text-anchor="middle" font-weight="700">Đoạn uốn rắn (Serpentine) bù lệch pha</text>
  <text x="276" y="196" fill="#e2e8f0" font-size="9">• USB 2.0 Full/High: lệch ΔL &lt; 1–2mm</text>
  <text x="276" y="212" fill="#e2e8f0" font-size="9">• Đặt uốn ngay gần điểm phát sinh lệch.</text>
  <text x="276" y="228" fill="#e2e8f0" font-size="9">• Chuyển Via đối xứng cả 2 dây + 2 Via GND.</text>

  <!-- Panel 3: ESD TVS Placement -->
  <rect x="510" y="40" width="232" height="214" rx="8" fill="#1e293b" stroke="#f59e0b"/>
  <text x="522" y="60" fill="#fde68a" font-size="11" font-weight="700">3. Đặt Diode TVS Chống Sét ESD</text>
  <!-- GOOD flow-through -->
  <text x="522" y="80" fill="#4ade80" font-size="9.5" font-weight="700">✓ ĐÚNG: Cổng → qua TVS → mới vào MCU</text>
  <rect x="522" y="90" width="44" height="34" rx="4" fill="#475569"/><text x="544" y="110" fill="#fff" font-size="8.5" text-anchor="middle">USB</text>
  <line x1="566" y1="107" x2="594" y2="107" stroke="#22c55e" stroke-width="3"/>
  <rect x="594" y="92" width="44" height="30" rx="4" fill="#065f46" stroke="#22c55e"/><text x="616" y="110" fill="#fff" font-size="8.5" text-anchor="middle">TVS</text>
  <line x1="616" y1="122" x2="616" y2="138" stroke="#22c55e" stroke-width="2.5"/><text x="646" y="136" fill="#86efac" font-size="8">Xả thẳng GND!</text>
  <line x1="638" y1="107" x2="682" y2="107" stroke="#22c55e" stroke-width="3"/>
  <rect x="682" y="90" width="48" height="34" rx="4" fill="#1e3a8a"/><text x="706" y="110" fill="#fff" font-size="8.5" text-anchor="middle">MCU</text>

  <!-- BAD stub -->
  <text x="522" y="164" fill="#f87171" font-size="9.5" font-weight="700">✗ SAI: TVS mắc nhánh dài / đặt xa cổng</text>
  <rect x="522" y="174" width="44" height="34" rx="4" fill="#475569"/><text x="544" y="194" fill="#fff" font-size="8.5" text-anchor="middle">USB</text>
  <line x1="566" y1="191" x2="682" y2="191" stroke="#ef4444" stroke-width="3"/>
  <rect x="682" y="174" width="48" height="34" rx="4" fill="#7f1d1d" stroke="#ef4444"/><text x="706" y="194" fill="#fff" font-size="8.5" text-anchor="middle">MCU💥</text>
  <line x1="646" y1="191" x2="646" y2="220" stroke="#ef4444" stroke-width="2" stroke-dasharray="3 2"/>
  <rect x="626" y="220" width="40" height="22" rx="3" fill="#450a0a" stroke="#ef4444"/><text x="646" y="234" fill="#fca5a5" font-size="8" text-anchor="middle">TVS xa</text>
  <text x="522" y="246" fill="#fecaca" font-size="8.5">Xung ESD đánh chết MCU trước khi tới TVS!</text>
</svg>`,
        rules: [
          '**Quy tắc tên Net Cặp Vi Sai:** Đặt đúng hậu tố để cả 3 phần mềm tự nhận diện cặp vi sai: `USB_D_P` / `USB_D_N` (hoặc `USB_D+` / `USB_D-`).',
          '**Đi dây Flow-Through qua TVS ESD:** Đường tín hiệu đi thẳng từ cổng USB/RS485 → lướt qua đúng chân TVS → đi tiếp vào MCU (không rẽ nhánh chữ T dài sang TVS để giảm tối đa độ tự cảm xả xung!).',
          '**Không tạo Stub (nhánh cụt) trên đường tốc độ cao:** Nhánh rẽ thừa gây phản xạ sóng làm méo mắt tín hiệu (Eye Diagram).',
          '**Chuyển lớp cặp vi sai:** Nếu bắt buộc đổi lớp `L1 → L4`, đặt **2 Via tín hiệu đối xứng nhau** kèm **2 Via GND ngay kế bên** để giữ liên tục đường dòng quay về!'
        ],
        edaNotes: [
          '**KiCad:** Bấm `6` (Route Differential Pair), rồi dùng `7` (Tune Track Length) / `8` (Tune Differential Pair Skew) để uốn rắn Serpentine mượt mà.',
          '**Altium Designer:** Dùng `Route → Interactive Differential Pair Routing` + `Interactive Diff Pair Length Tuning (T → R)` (nhấn `Tab` chỉnh biên độ & khoảng cách sóng rắn!).',
          '**Cadence Allegro:** Dùng `Route → Delay Tune` (bộ công cụ mạnh bậc nhất thế giới cho DDR4/PCIe/SerDes, hiển thị thanh đo pha xanh/đỏ trực tiếp ngay con trỏ chuột!).'
        ]
      },
      {
        id: 'pcb-l7',
        num: 7,
        tier: 'Sản xuất & Đưa vào chạy thật',
        badge: 'Cấp 7 · DFM, Xuất Gerber & Bring-up',
        title: 'Xuất Hồ sơ Sản xuất PCBA (Gerber · Drill · BOM · CPL), Soi 3D & Đóng điện Bring-up 4 Bước',
        whyTitle: 'Tại sao 10 phút kiểm tra trên Gerber Viewer & 3D Preview cứu bạn khỏi chờ 2 tuần nhận về 5 tấm mạch hỏng?',
        whyText: 'Lúc thiết kế xong ai cũng hào hứng bấm đặt xưởng ngay — nhưng chỉ 1 lỗi nhỏ như quên xuất file khoan lỗ (`Excellon Drill`), lệch chiều chân 1 IC trên file `CPL.csv` (Pick & Place), hoặc in chữ Silkscreen đè lên chân hàn Pad là mất trắng thời gian và tiền bạc. Và khi mạch về tay, **quy trình Bring-up 4 bước có giới hạn dòng** đảm bảo không bao giờ làm bốc khói con chip đắt tiền!',
        svgCaption: 'Hình 7: Bộ 4 tệp hồ sơ đặt mạch PCBA chuẩn xưởng & Quy trình đóng điện Bring-up 4 bước an toàn tuyệt đối.',
        svg: `<svg viewBox="0 0 760 245" class="pcb-svg" role="img" aria-label="Bộ hồ sơ xuất Gerber BOM CPL và quy trình Bring-up 4 bước">
  <rect x="0" y="0" width="760" height="245" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="13" font-weight="700" font-family="sans-serif">BỘ HỒ SƠ SẢN XUẤT PCBA CHUẨN XƯỞNG &amp; QUY TRÌNH ĐÓNG ĐIỆN BRING-UP 4 BƯỚC</text>

  <!-- Top Row: 4 Manufacturing Files -->
  <g font-family="sans-serif">
    <rect x="18" y="42" width="172" height="74" rx="8" fill="#1e3a8a" stroke="#60a5fa"/>
    <text x="104" y="62" fill="#fff" font-size="11" text-anchor="middle" font-weight="700">1. Gerber + Drill (.zip)</text>
    <text x="104" y="79" fill="#bfdbfe" font-size="9" text-anchor="middle">Cu (L1..L4) · Soldermask</text>
    <text x="104" y="93" fill="#bfdbfe" font-size="9" text-anchor="middle">Silkscreen · Edge.Cuts</text>
    <text x="104" y="107" fill="#fde68a" font-size="8.5" text-anchor="middle">+ File khoan PTH/NPTH (.drl)</text>

    <rect x="202" y="42" width="172" height="74" rx="8" fill="#0e7490" stroke="#22d3ee"/>
    <text x="288" y="62" fill="#fff" font-size="11" text-anchor="middle" font-weight="700">2. BOM (.csv)</text>
    <text x="288" y="79" fill="#cffafe" font-size="9" text-anchor="middle">Designator (R1, U1...)</text>
    <text x="288" y="93" fill="#cffafe" font-size="9" text-anchor="middle">Value · Footprint</text>
    <text x="288" y="107" fill="#fde68a" font-size="8.5" text-anchor="middle">+ Mã linh kiện LCSC / MPN</text>

    <rect x="386" y="42" width="172" height="74" rx="8" fill="#065f46" stroke="#34d399"/>
    <text x="472" y="62" fill="#fff" font-size="11" text-anchor="middle" font-weight="700">3. CPL / Pick&amp;Place</text>
    <text x="472" y="79" fill="#d1fae5" font-size="9" text-anchor="middle">Tọa độ X, Y · Layer</text>
    <text x="472" y="93" fill="#d1fae5" font-size="9" text-anchor="middle">Góc xoay Rotation (0–360°)</text>
    <text x="472" y="107" fill="#fde68a" font-size="8.5" text-anchor="middle">Soi kỹ chấm Pin 1 trên 3D!</text>

    <rect x="570" y="42" width="172" height="74" rx="8" fill="#78350f" stroke="#fbbf24"/>
    <text x="656" y="62" fill="#fff" font-size="11" text-anchor="middle" font-weight="700">4. Kiểm chứng DFM</text>
    <text x="656" y="79" fill="#fef3c7" font-size="9" text-anchor="middle">DRC = 0 lỗi · Unrouted = 0</text>
    <text x="656" y="93" fill="#fef3c7" font-size="9" text-anchor="middle">Mở lại bằng Gerber Viewer</text>
    <text x="656" y="107" fill="#fde68a" font-size="8.5" text-anchor="middle">Xoay 3D soi cấn vỏ hộp!</text>
  </g>

  <!-- Bottom Row: 4-Step Safe Bring-Up -->
  <rect x="18" y="132" width="724" height="98" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="32" y="153" fill="#ddd6fe" font-size="11.5" font-weight="700">QUY TRÌNH ĐÓNG ĐIỆN BRING-UP 4 BƯỚC AN TOÀN (KHÔNG BAO GIỜ CHÁY MẠCH MỚI!)</text>
  <g font-family="sans-serif" text-anchor="middle">
    <rect x="32" y="164" width="162" height="54" rx="6" fill="#0f172a" stroke="#38bdf8"/>
    <text x="113" y="182" fill="#38bdf8" font-size="10" font-weight="700">B1. Cold Test (Tắt điện)</text>
    <text x="113" y="197" fill="#cbd5e1" font-size="8.5">Đo R(VCC–GND) bằng DMM</text>
    <text x="113" y="210" fill="#86efac" font-size="8.5">Chập (&lt;10Ω) → CẤM cấp điện!</text>

    <rect x="208" y="164" width="162" height="54" rx="6" fill="#0f172a" stroke="#fbbf24"/>
    <text x="289" y="182" fill="#fbbf24" font-size="10" font-weight="700">B2. Cấp nguồn Giới hạn dòng</text>
    <text x="289" y="197" fill="#cbd5e1" font-size="8.5">Đặt PSU giới hạn ~50–100mA</text>
    <text x="289" y="210" fill="#fde68a" font-size="8.5">Quan sát dòng &amp; sờ nhiệt nhẹ</text>

    <rect x="384" y="164" width="162" height="54" rx="6" fill="#0f172a" stroke="#34d399"/>
    <text x="465" y="182" fill="#34d399" font-size="10" font-weight="700">B3. Đo chuẩn các Rail áp</text>
    <text x="465" y="197" fill="#cbd5e1" font-size="8.5">5.0V · 3.3V ±2% · VDDA</text>
    <text x="465" y="210" fill="#86efac" font-size="8.5">Soi Ripple &lt; 50mVpp bằng Osc</text>

    <rect x="560" y="164" width="166" height="54" rx="6" fill="#0f172a" stroke="#c084fc"/>
    <text x="643" y="182" fill="#c084fc" font-size="10" font-weight="700">B4. Kết nối SWD &amp; Self-Test</text>
    <text x="643" y="197" fill="#cbd5e1" font-size="8.5">Nhận Chip ID → Nháy LED</text>
    <text x="643" y="210" fill="#e9d5ff" font-size="8.5">Test UART · I2C Scan · XTAL</text>
  </g>
</svg>`,
        rules: [
          '**Luôn kiểm tra lại file Gerber đã xuất** bằng trình xem độc lập (KiCad Gerber Viewer hoặc Online Gerber Viewer của JLCPCB) — KHÔNG chỉ tin mắt trên cửa sổ thiết kế!',
          '**Đặt Test Point (điểm đo) cho các chân vàng:** `GND` (lỗ móc que đo Oscilloscope), `3V3`, `5V`, `NRST`, `SWDIO`, `SWCLK`, `UART_TX/RX` để debug cực nhàn.',
          '**In thông tin lên lớp lụa (Silkscreen):** Tên dự án, phiên bản `Rev 1.0`, cực tính `+ / -` ngay cổng nguồn, tên chân header (`3V3 GND TX RX`) để không bao giờ cắm nhầm dây!'
        ],
        edaNotes: [
          '**KiCad:** Cài plugin miễn phí **Fabrication Toolkit** (từ Plugin and Content Manager) → 1 click xuất trọn bộ `Gerber + Drill + BOM + CPL` chuẩn 100% góc xoay cho JLCPCB!',
          '**Altium Designer:** Tạo 1 file **`Output Job (.OutJob)`** dùng lại cho mọi dự án → xuất đồng loạt Gerber X2, NC Drill, BOM, Pick & Place và file 3D STEP/PDF sơ đồ nguyên lý.',
          '**Cadence Allegro:** Dùng `Manufacture → Artwork` (Gerber RS-274X / ODB++), `Manufacture → NC → NC Drill`, và `Export → Placement` để xuất tọa độ dán linh kiện SMT chuẩn nhà máy.'
        ]
      }
    ],

    // === SO SÁNH & HƯỚNG DẪN 3 PHẦN MỀM EDA HÀNG ĐẦU ===
    edaComparison: {
      roadmapTip: 'Lộ trình học phần mềm EDA thông minh nhất: Bắt đầu với **KiCad** (Tháng 6–7, miễn phí 100%, làm ngay bo 2–4 lớp đầu tay) → nâng cấp sang **Altium Designer** (Tháng 8–12, chuẩn tuyển dụng số 1 tại Việt Nam) → mở rộng sang **Cadence OrCAD / Allegro** (Hướng B, chuẩn tập đoàn đa quốc gia & bo High-Speed 6–16 lớp)!',
      headers: ['Hạng mục thực chiến', 'KiCad 8 / 9 (Mã nguồn mở)', 'Altium Designer (Doanh nghiệp VN)', 'Cadence OrCAD / Allegro (Tập đoàn lớn)'],
      rows: [
        ['Chi phí & Độ phổ biến', 'Miễn phí 100% · Cộng đồng toàn cầu cực mạnh · Phù hợp cá nhân, startup & Linux', 'Bản quyền thương mại · Chiếm ~80% tin tuyển dụng kỹ sư phần cứng tại Việt Nam', 'Chuẩn vàng tập đoàn toàn cầu (Intel, Bosch, Renesas, Apple, NVIDIA, server DDR4/5)'],
        ['Quản lý Thư viện', 'Symbol (`.kicad_sym`) & Footprint (`.kicad_mod`) tách riêng; tích hợp SnapEDA/UltraLibrarian dễ', 'Integrated Library / Concord / Altium 365; xem 3D STEP & giá linh kiện trực tiếp', 'OrCAD CIS kết nối CSDL linh kiện doanh nghiệp + Padstack Editor cực kỳ chi tiết'],
        ['Thiết lập Luật (DRC)', '`Board Setup → Constraints & Net Classes` + Custom Rules dạng text rất linh hoạt', '`Design → Rules` phân cấp theo Query (`InNetClass`, `OnLayer`) trực quan', '**Constraint Manager** đỉnh cao nhất ngành: chia rõ Physical / Spacing / Electrical'],
        ['Đi dây & Phím tắt vàng', '`X` (vẽ dây), `V` (đặt Via), `6` (Diff Pair), `B` (đổ đồng), `Alt+3` (xem 3D)', '`P→T` (vẽ dây), `2/3` (chuyển 2D/3D), `Shift+S` (soi 1 lớp), `*` (đổi lớp + đặt Via)', '`F3` (Add Connect), `Double-click` (Via), Dynamic Copper tự né dây real-time'],
        ['Xuất Sản xuất PCBA', 'Plugin **Fabrication Toolkit** 1 click ra đủ Gerber + Drill + BOM + CPL cho JLCPCB', 'File **`.OutJob`** tự động hóa xuất Gerber X2, NC Drill, BOM, Pick&Place, Draftsman', '`Artwork` (Gerber / ODB++ / IPC-2581) + `NC Drill` + Valor DFM chuyên nghiệp'],
        ['Khi nào nên học?', 'Học ĐẦU TIÊN để nắm chắc bản chất PCB trong 2 tuần không vướng bản quyền', 'Học NGAY SAU KiCad để làm Đồ án 4 lớp & đi phỏng vấn công ty phần cứng tại VN', 'Học ở Hướng B khi nhắm tới bo High-Speed (Embedded Linux SoM, DDR, Automotive ECU)']
      ]
    },

    // === CHECKLIST 20 ĐIỂM SOÁT MẠCH TRƯỚC KHI ĐẶT XƯỞNG ===
    checklist: [
      { id: 'pcb-c01', cat: 'Schematic', text: 'Đã kiểm tra Pinout & Footprint của 100% IC, MOSFET, Diode, Connector đối chiếu Datasheet chính hãng.' },
      { id: 'pcb-c02', cat: 'Schematic', text: 'Chạy ERC (Electrical Rules Check) đạt 0 Errors; đã gắn No-Connect cho chân bỏ trống.' },
      { id: 'pcb-c03', cat: 'Schematic', text: 'USB-C có đủ 2 điện trở `5.1kΩ` độc lập trên chân CC1 và CC2 xuống GND.' },
      { id: 'pcb-c04', cat: 'Schematic', text: 'Chân `BOOT0` STM32 kéo trở `10kΩ` xuống GND; chân `NRST` có tụ `100nF`; cổng nạp SWD có đủ `3V3, GND, SWDIO, SWCLK, NRST`.' },
      { id: 'pcb-c05', cat: 'Schematic', text: 'I2C có trở kéo lên ngoài (`4.7kΩ` hoặc `2.2kΩ`); tải cuộn dây Relay/Motor có Diode Flyback.' },
      { id: 'pcb-c06', cat: 'Placement', text: 'Lỗ bắt vít (Mounting Holes) và toàn bộ Connector nằm đúng tọa độ cơ khí mép bo mạch.' },
      { id: 'pcb-c07', cat: 'Placement', text: 'Mỗi cặp chân `VDD/VSS` của MCU đều có 1 tụ Decoupling `100nF` đặt cách chân `< 2mm`.' },
      { id: 'pcb-c08', cat: 'Placement', text: 'Thạch anh (Crystal) & 2 tụ tải đặt sát chân `OSC` (`< 5mm`), KHÔNG có dây tín hiệu chạy dưới bụng.' },
      { id: 'pcb-c09', cat: 'Placement', text: 'Diode chống tĩnh điện TVS đặt NGAY SÁT cửa ngõ cổng USB/RS485/nguồn vào.' },
      { id: 'pcb-c10', cat: 'Placement', text: 'Tách rõ vùng Nguồn xung (Buck) ra xa vùng Analog/ADC nhạy nhiễu.' },
      { id: 'pcb-c11', cat: 'Routing', text: 'Dây nguồn chính đủ bề rộng theo chuẩn IPC-2221 (`0.5–1.5mm+`); Via dòng lớn đặt ≥ 2–4 Via song song.' },
      { id: 'pcb-c12', cat: 'Routing', text: 'Vòng Hot Loop mạch Buck siêu gọn; dây hồi tiếp `FB` KHÔNG chạy dưới cuộn cảm L.' },
      { id: 'pcb-c13', cat: 'Routing', text: 'Mặt phẳng `L2 Solid GND` liền mạch 100%, KHÔNG có rãnh cắt ngang dưới dây USB/SPI/Clock.' },
      { id: 'pcb-c14', cat: 'Routing', text: 'Cặp vi sai USB `D+/D-` đi song song trở kháng `90Ω`, cân bằng độ dài (ΔL < 2mm).' },
      { id: 'pcb-c15', cat: 'Routing', text: 'Tín hiệu tốc độ cao tuân thủ Luật 3W, không bẻ góc nhọn 90°, không để nhánh cụt Stub.' },
      { id: 'pcb-c16', cat: 'Routing', text: 'Đặt đủ Via Stitching nối GND quanh mép bo & gần các vị trí tín hiệu đổi lớp.' },
      { id: 'pcb-c17', cat: 'DFM/3D', text: 'Chạy DRC đạt **0 Errors** & **0 Unrouted Nets**; không có đảo đồng trôi nổi (Dead Copper).' },
      { id: 'pcb-c18', cat: 'DFM/3D', text: 'Chữ Silkscreen rõ ràng (`≥ 0.8mm`), KHÔNG đè lên Pad hàn, ghi rõ cực `+ / -`, tên chân Header & `Rev 1.0`.' },
      { id: 'pcb-c19', cat: 'DFM/3D', text: 'Đã xoay kiểm tra mô hình **3D View** đảm bảo linh kiện cao (tụ hóa, cuộn cảm, cổng cắm) không va chạm nhau.' },
      { id: 'pcb-c20', cat: 'DFM/3D', text: 'Đã mở lại file `Gerber + Drill` bằng Gerber Viewer độc lập và soi dấu chấm Pin 1 trên bảng 3D Preview của xưởng PCBA!' }
    ]
  };

  window.LexiApp.EMBEDDED_PCB_ACADEMY = PCB_ACADEMY;

  // === BỔ SUNG +10 QUIZ CHUYÊN SÂU THIẾT KẾ MẠCH PCB & EDA (q101 -> q110, TỔNG 110 CÂU) ===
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
      q: 'Vì sao trong Altium Designer và KiCad, khi đổ vùng đồng `GND` ta thường chọn **Thermal Relief** cho chân linh kiện hàn, nhưng chọn **Direct Connect** (nối đặc) cho Via GND?',
      opts: [
        'Thermal Relief giúp mối hàn linh kiện không bị hút mất nhiệt lúc hàn (tránh hàn lạnh), còn Via không cần hàn tay nên nối đặc để giảm tối đa điện trở & tự cảm!',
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
    }
  ];

  if (window.LexiApp.EMBEDDED_DATA && Array.isArray(window.LexiApp.EMBEDDED_DATA.quizBank)) {
    const qIds = new Set(window.LexiApp.EMBEDDED_DATA.quizBank.map((q) => q.id));
    PCB_QUIZZES.forEach((q) => { if (!qIds.has(q.id)) window.LexiApp.EMBEDDED_DATA.quizBank.push(q); });
  }

  // === BỔ SUNG +6 CÂU PHỎNG VẤN THIẾT KẾ MẠCH PCB & EDA (iv-49 -> iv-54, TỔNG 54 CÂU) ===
  const PCB_INTERVIEWS = [
    {
      id: 'iv-49', cat: 'Phần cứng & Thiết kế PCB', level: 'Fresher', stage: 'E3',
      q: 'Khi thiết kế một bo mạch PCB mới từ con số 0, bạn sắp xếp linh kiện (Placement) theo thứ tự ưu tiên nào?',
      answer: 'Đi theo đúng 4 bước chuẩn kỹ sư: (1) Khóa vị trí các thành phần cơ khí cố định (lỗ bắt vít, cổng USB/nguồn, nút nhấn, LED ra mép bo); (2) Phân vùng chức năng (Floorplanning): Nguồn xung — MCU số — Analog nhạy nhiễu — I/O tách biệt rõ; (3) Đặt ngay các linh kiện quyết định tính ổn định: tụ Decoupling `100nF` sát chân `VDD/VSS` (`< 2mm`), thạch anh + 2 tụ tải sát chân `OSC` (`< 5mm`), TVS sát cổng ngoài; (4) Xoay chiều chân 1 IC đồng nhất & căn hàng thẩm mỹ để dễ hàn và dễ đo kiểm.',
      followUp: 'Hỏi vặn: "Tại sao không nên dùng tính năng Autorouter (tự động đi dây) cho toàn bộ bo mạch?" → Autorouter không hiểu bản chất vòng Hot Loop nguồn xung, đường dòng quay về Solid GND hay nhạy cảm nhiễu của dây Feedback/Crystal — kỹ sư luôn tự đi dây tay cho Nguồn, Clock, Vi sai, Analog trước!'
    },
    {
      id: 'iv-50', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Giải thích **Hot Loop** trong mạch nguồn Buck Converter và 3 quy tắc vàng để layout mạch Buck không bị nhiễu EMI.',
      answer: 'Hot Loop là vòng dòng điện có dòng chuyển mạch biến thiên đột ngột (`di/dt` cực lớn) gồm: tụ vào `C_IN` → khóa MOSFET trên trong IC → Diode/MOSFET dưới → quay về chân GND của `C_IN`. 3 quy tắc vàng: (1) Đặt `C_IN` sát chân `VIN` & `GND` của IC Buck nhất có thể trên cùng 1 lớp đồng; (2) Giữ vùng đồng nút `SW` (nối IC ra cuộn cảm L) thật nhỏ gọn để không thành ăng-ten bức xạ; (3) Đi dây hồi tiếp `FB` cách xa cuộn cảm và nút `SW`, lấy điểm trích áp ngay sau tụ `C_OUT`.',
      followUp: 'Hỏi vặn: "Có nên đổ đồng mặt GND ngay dưới cuộn cảm có vỏ bọc (Shielded Inductor) không?" → Với cuộn cảm Shielded hiện đại (khép kín từ thông), giữ mặt GND liền ở lớp L2 giúp giảm EMI tốt hơn; nhưng tuyệt đối không chạy dây tín hiệu nhạy (`FB`, `ADC`) đi ngang dưới cuộn cảm!'
    },
    {
      id: 'iv-51', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Giải thích tại sao KHÔNG ĐƯỢC cắt rãnh tách đôi mặt phẳng `L2 Solid GND` thành `AGND` và `DGND` rồi để dây tín hiệu đi vắt ngang qua khe hở đó?',
      answer: 'Dòng quay về (Return Current) của tín hiệu cao tần luôn đi theo đường có cảm kháng nhỏ nhất — tức chạy bám sát ngay bên dưới dây tín hiệu trên mặt phẳng GND. Nếu có khe cắt chắn ngang, dòng quay về buộc phải chạy vòng cực xa qua điểm nối chung giữa AGND và DGND, tạo ra một vòng lặp dòng điện diện tích lớn hoạt động như ăng-ten phát xạ nhiễu EMI và làm méo tín hiệu! Cách chuẩn hiện đại: dùng **1 mặt Solid GND liền mạch duy nhất** và **phân vùng bố trí linh kiện** Analog riêng một khu, Digital riêng một khu!',
      followUp: 'Hỏi vặn: "Khi nào mới thực sự cần cắt rãnh cách ly hoàn toàn mặt GND?" → Khi có mạch cách ly điện áp cao (Galvanic Isolation: nguồn AC 220V, Optocoupler, biến áp cách ly, RS485/CAN cách ly) — và lúc đó KHÔNG có bất kỳ dây đồng nào đi vắt ngang khe cách ly!'
    },
    {
      id: 'iv-52', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Khi vẽ cặp dây vi sai `USB D+ / D-` (90Ω) trên PCB 4 lớp (KiCad / Altium / Cadence), bạn phải cài đặt và kiểm tra những luật nào?',
      answer: '(1) Tra bảng Stackup của xưởng PCB (độ dày Prepreg `H`, hằng số điện môi `εr`) để tính chính xác bề rộng `W` và khe hở `S` đạt trở kháng vi sai `90Ω ±10%`; (2) Đi 2 dây song song sát nhau suốt tuyến trên lớp L1 bên trên mặt phẳng `L2 Solid GND` liền mạch; (3) Cân bằng độ dài (Length Matching, sai lệch `< 1–2mm`) bằng đoạn uốn rắn Serpentine mượt; (4) Hạn chế tối đa Via (nếu đổi lớp thì đặt cặp Via đối xứng + 2 Via GND kế bên) và đặt diode TVS ESD sát ngay cổng USB!',
      followUp: 'Hỏi vặn: "Với USB 2.0 Full-Speed (12 Mbps) trên STM32 có cần cân bằng độ dài chính xác từng 0.1mm không?" → 12 Mbps có thời gian sườn lên ~4–20ns nên chịu được lệch dài vài mm (tốt nhất giữ `< 2mm`), nhưng lên USB High-Speed (480 Mbps) thì trở kháng `90Ω` và cân bằng độ dài `< 1mm` là BẮT BUỘC!'
    },
    {
      id: 'iv-53', cat: 'Phần cứng & Thiết kế PCB', level: 'Middle–Senior', stage: 'E3',
      q: 'So sánh điểm mạnh cốt lõi và bối cảnh sử dụng giữa **KiCad**, **Altium Designer**, và **Cadence OrCAD/Allegro** trong doanh nghiệp.',
      answer: '**KiCad 8/9**: Mã nguồn mở miễn phí 100%, chạy tốt đa nền tảng, cực mạnh cho cá nhân/startup/bo 2–6 lớp (từ v8 đã có Custom DRC Rules và Diff Pair rất ngon). **Altium Designer**: Giao diện trực quan All-in-One, xem 3D & xuất OutJob mượt, chiếm ưu thế tuyệt đối tại các công ty IoT/Robotics/Việt Nam cho bo 2–8 lớp. **Cadence OrCAD + Allegro**: Quy trình chặt chẽ tách biệt Schematic CIS & Layout, có **Constraint Manager** và bộ Delay Tune / SI Analysis hàng đầu thế giới — tiêu chuẩn bắt buộc ở các tập đoàn lớn làm bo High-Speed DDR4/5, PCIe, Automotive ECU 6–16 lớp.',
      followUp: 'Hỏi vặn: "Nếu công ty dùng phần mềm khác với phần mềm bạn hay dùng (ví dụ bạn quen Altium mà công ty dùng Cadence Allegro), bạn mất bao lâu để làm quen?" → Trả lời tự tin: Bản chất vật lý PCB (Floorplanning, Return Path, DRC, Stackup, Impedance, DFM) là DUY NHẤT và giống nhau 100% — thao tác công cụ mới chỉ mất 1–2 tuần là thành thạo!'
    },
    {
      id: 'iv-54', cat: 'Phần cứng & Thiết kế PCB', level: 'Junior', stage: 'E3',
      q: 'Trước khi gửi hồ sơ đi đặt xưởng sản xuất PCBA (JLCPCB / PCBWay), checklist 5 điểm sống còn nhất bạn kiểm tra là gì?',
      answer: '(1) Chạy ERC & DRC đạt **0 Errors**, 0 dây chưa nối (Unrouted), xóa đảo đồng chết (Dead Copper); (2) Kiểm tra đối chiếu Footprint & chiều chân 1 IC, cực tính Diode/Tụ hóa bằng **3D Viewer**; (3) Mở lại bộ `Gerber + Drill` bằng trình xem độc lập kiểm tra lỗ khoan PTH/NPTH và lớp cắt viền `Edge.Cuts`; (4) Kiểm tra chữ Silkscreen không đè lên chân hàn Pad; (5) Đối chiếu kỹ file `BOM.csv` (mã LCSC/MPN) và góc xoay chân 1 trong `CPL.csv` ngay trên trình xem 3D SMT của xưởng!',
      followUp: 'Hỏi vặn: "Nếu mạch có nhiều linh kiện dán nhỏ (0402, QFN), nên đặt kèm gì để tự hàn tay/khò tại phòng lab?" → Đặt thêm tấm **Stencil thép không gỉ (Solder Paste Stencil)** để quét kem thiếc đồng đều rồi khò/reflow — chân QFN đẹp như nhà máy!'
    }
  ];

  if (window.LexiApp.EMBEDDED_INTERVIEW_KIT && Array.isArray(window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions)) {
    const ivIds = new Set(window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions.map((x) => x.id));
    PCB_INTERVIEWS.forEach((iq) => { if (!ivIds.has(iq.id)) window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions.push(iq); });
  }
})();
