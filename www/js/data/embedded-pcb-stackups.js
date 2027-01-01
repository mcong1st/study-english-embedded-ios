window.LexiApp = window.LexiApp || {};

/* Học phần Chuyên sâu Thiết kế PCB Đa lớp: 2 · 4 · 6 · 8 Layer Stackup & Phân bố Liên tầng
 * Tham khảo chuẩn quốc tế: Rick Hartley (AltiumLive), Eric Bogatin (SI/PI Simplified),
 * Sierra Circuits High-Speed Stackup Guide, và JLCPCB Standard Multilayer Impedances (JLC04161H/06161H/08161H).
 */
(function () {
  const pcb = window.LexiApp.EMBEDDED_PCB_ACADEMY;
  if (!pcb) return;

  pcb.stackupStudio = {
    title: 'Toàn tập Thiết kế PCB 2 · 4 · 6 · 8 Lớp (Stackup) & Nguyên lý Phân bố Liên tầng',
    subtitle: 'Hiểu sâu bản chất điện từ học (Rick Hartley · Eric Bogatin · JLCPCB): xếp thứ tự Signal / GND / PWR thế nào để Return Path sạch tuyệt đối, chống Broadside Crosstalk, chống cong vênh lò Reflow và vượt chuẩn EMC!',

    layerGuides: [
      {
        id: '2L',
        tabLabel: '2 Lớp (Cơ bản)',
        badge: '2-Layer · 1.6mm Core',
        title: 'PCB 2 Lớp (2-Layer): Bố trí Đúng Để Chạy Ổn Định & Giới Hạn Vật Lý Bắt Buộc Phải Biết',
        jlcpcbCode: 'Standard 2-Layer FR4 (1.6mm Core · 1oz Top / 1oz Bottom)',
        targetUse: 'Mạch MCU < 20MHz (STM32F1/Arduino/ESP8266 đơn giản), mạch Relay, cảm biến, mạch nguồn nhỏ, đồ án sinh viên & sản phẩm giá siêu rẻ.',
        whySummary: 'Trên bo 2 lớp tiêu chuẩn dày **1.6mm**, mặt Top và mặt Bottom cách nhau quá xa (`H = 1.6mm`). Theo công thức Microstrip, muốn dây có trở kháng `50Ω` ở chiều cao `1.6mm` thì bề rộng dây phải lên tới **`~2.9 mm`** (to gấp 6 lần chân IC!). Vì vậy bo 2 lớp **KHÔNG phù hợp cho High-Speed kiểm soát trở kháng hay EMC khắt khe**, nhưng vẫn chạy cực kỳ ổn định nếu bạn tuân thủ 1 luật sắt: **Đi ≥ 95% dây tín hiệu & nguồn ở L1 (Top), giữ L2 (Bottom) là mặt phẳng GND liền mạch nhất có thể!**',
        svgCaption: 'Mặt cắt PCB 2 Lớp 1.6mm: So sánh bố trí ĐÚNG (Top đi dây + Bottom GND liền mạch) vs SAI (cắt nát mặt Bottom thành 20 mảnh tạo ăng-ten vòng EMI).',
        svg: `<svg viewBox="0 0 760 256" class="pcb-svg" role="img" aria-label="Mặt cắt PCB 2 lớp chuẩn và quy tắc giữ mặt Bottom GND liền mạch">
  <rect x="0" y="0" width="760" height="256" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">PCB 2 LỚP (1.6mm FR4): MẶT CẮT CẤU TRÚC &amp; NGUYÊN TẮC PHÂN BỐ L1 (SIG+PWR) / L2 (SOLID GND)</text>

  <!-- Left: Cross-Section 2L -->
  <rect x="18" y="42" width="356" height="198" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="30" y="61" fill="#7dd3fc" font-size="10.8" font-weight="700">1. Mặt cắt chuẩn 2 Lớp (Tổng dày 1.6mm)</text>
  <!-- Top Copper -->
  <rect x="34" y="76" width="218" height="24" rx="3" fill="#dc2626"/>
  <text x="143" y="92" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">L1 (TOP): Linh kiện + 95% Signal + Power (1oz)</text>
  <!-- Thick FR4 Core -->
  <rect x="34" y="102" width="218" height="68" rx="2" fill="#334155" stroke="#64748b"/>
  <text x="143" y="132" fill="#e2e8f0" font-size="9.5" text-anchor="middle" font-weight="700">Lõi nhựa FR4 Core rất dày (~1.53 mm)</text>
  <text x="143" y="148" fill="#fbbf24" font-size="8.4" text-anchor="middle">H quá lớn → Dây 50Ω rộng ~2.9mm!</text>
  <!-- Bottom Copper -->
  <rect x="34" y="172" width="218" height="24" rx="3" fill="#16a34a"/>
  <text x="143" y="188" fill="#fff" font-size="9.5" text-anchor="middle" font-weight="700">L2 (BOTTOM): MẶT PHẲNG SOLID GND (1oz)</text>
  <!-- Callouts right inside box -->
  <text x="262" y="92" fill="#fca5a5" font-size="8.4" font-weight="700">35 µm (1oz)</text>
  <text x="262" y="138" fill="#cbd5e1" font-size="8.4">ε_r ≈ 4.5</text>
  <text x="262" y="188" fill="#86efac" font-size="8.4" font-weight="700">35 µm (1oz)</text>
  <text x="34" y="216" fill="#bbf7d0" font-size="8.6">✓ Vòng Return Path chạy sát ngay dưới dây L1 nếu L2 không bị cắt đứt!</text>
  <text x="34" y="231" fill="#fde68a" font-size="8.4">★ Nếu bắt buộc nhảy dây xuống L2: chỉ làm cầu ngắn &lt; 10mm rồi lên lại L1!</text>

  <!-- Right: Rules for 2L -->
  <rect x="388" y="42" width="354" height="198" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="1.5"/>
  <text x="402" y="61" fill="#4ade80" font-size="10.8" font-weight="700">2. 4 Luật Vàng Để Mạch 2 Lớp Không Nhiễu</text>
  <g font-family="sans-serif" font-size="8.8">
    <rect x="400" y="73" width="330" height="34" rx="5" fill="#0f172a" stroke="#334155"/>
    <text x="410" y="87" fill="#4ade80" font-weight="700">1. Cấm đi dây kiểu X-Top / Y-Bottom chằng chịt!</text>
    <text x="410" y="100" fill="#cbd5e1">Kiểu cũ băm nát mặt GND L2 thành hàng chục đảo đồng cô lập!</text>

    <rect x="400" y="113" width="330" height="34" rx="5" fill="#0f172a" stroke="#334155"/>
    <text x="410" y="127" fill="#38bdf8" font-weight="700">2. Dây nguồn (5V/3.3V) đi dày trên L1 như hình xương cá:</text>
    <text x="410" y="140" fill="#cbd5e1">Đi sát tụ Decoupling; nối chân GND tụ thẳng Via xuống mặt L2!</text>

    <rect x="400" y="153" width="330" height="34" rx="5" fill="#0f172a" stroke="#334155"/>
    <text x="410" y="167" fill="#fbbf24" font-weight="700">3. Đổ đồng GND cả phần trống L1 + Via Stitching:</text>
    <text x="410" y="180" fill="#cbd5e1">Xóa mọi đảo đồng chết (Dead Copper), cắm Via nối L1–L2 quanh mép bo!</text>

    <rect x="400" y="193" width="330" height="36" rx="5" fill="#450a0a" stroke="#ef4444"/>
    <text x="410" y="208" fill="#fca5a5" font-weight="700">4. Khi nào PHẢI bỏ 2 lớp lên 4 lớp?</text>
    <text x="410" y="221" fill="#fecaca">Có USB HS, Ethernet, SPI &gt; 20MHz, RF, Buck dòng lớn hoặc cần đạt CE/FCC!</text>
  </g>
</svg>`,
        variants: [
          { name: '2L Chuẩn (Khuyên dùng 95% trường hợp)', order: 'L1: Linh kiện + Signal + Power | L2: Solid GND Plane', pros: 'Giữ mặt Return Path nguyên vẹn cho MCU/Thạch anh/Buck; chống nhiễu tốt gấp nhiều lần kiểu đi dây 2 mặt tự do.', cons: 'Phải sắp xếp linh kiện khéo để không cần kéo dây dài dưới Bottom.' },
          { name: '2L Lỗi thời (Cần tránh cho mạch số/MCU)', order: 'L1: Dây ngang (X) | L2: Dây dọc (Y)', pros: 'Dễ kéo dây tự động (Autoroute).', cons: 'Băm nát mặt GND → vòng dòng khổng lồ, MCU hay reset ngẫu nhiên, nhiễu ADC nặng!' }
        ],
        layerTable: [
          ['L1 (Top)', 'Linh kiện + Tín hiệu + Nguồn', '1 oz (35 µm)', 'Đi ≥ 95% dây tín hiệu & nguồn bản rộng; đổ GND vùng trống có Via khâu', 'Ưu tiên kéo dây nguồn & Clock/Thạch anh ngắn gọn trên Top'],
          ['L2 (Bottom)', 'Solid GND Reference Plane', '1 oz (35 µm)', 'Giữ mặt đồng GND đặc liên tục; chỉ cho phép cầu nhảy ngắn `< 10mm`', 'TUYỆT ĐỐI không cắt rãnh ngang dưới bụng MCU, thạch anh, cuộn cảm Buck!']
        ]
      },

      {
        id: '4L',
        tabLabel: '4 Lớp (Chuẩn IoT/MCU)',
        badge: '4-Layer · Phổ biến nhất',
        title: 'PCB 4 Lớp (4-Layer): So sánh Trực diện 2 Kiểu Stackup Kinh điển (Phổ thông vs Rick Hartley EMC)',
        jlcpcbCode: 'JLC04161H-7628 (PP 0.21mm) hoặc JLC04161H-3313 (PP 0.10mm · 1.6mm tổng)',
        targetUse: 'Mọi sản phẩm STM32/ESP32 thương mại, Wi-Fi/BLE/LoRa, USB 2.0, RS485/CAN công nghiệp, mạch có nguồn xung Buck/Boost, mạch đo ADC chính xác.',
        whySummary: 'Lên 4 lớp là **bước nhảy vọt lớn nhất về hiệu năng trên mỗi đồng tiền** (chỉ đắt hơn 2 lớp vài USD ở JLCPCB nhưng giảm nhiễu EMI tới **15–20 dB**!). Vì lớp Prepreg giữa `L1–L2` và `L3–L4` cực mỏng (`0.10–0.21mm`), trường điện từ bị khóa chặt sát mặt GND. Tuy nhiên có **2 trường phái xếp lớp 4L rất khác nhau** — hiểu rõ điểm mạnh/yếu của từng kiểu giúp bạn chọn đúng cho mọi dự án!',
        svgCaption: 'Mặt cắt PCB 4 Lớp 1.6mm: So sánh Option 4L-A (Phổ thông Sig/GND/PWR/Sig), Option 4L-B (Vua EMC Rick Hartley Sig+PWR/GND/GND/Sig+PWR) và cấu trúc CẤM!',
        svg: `<svg viewBox="0 0 760 278" class="pcb-svg" role="img" aria-label="So sánh 3 kiểu Stackup PCB 4 lớp: Phổ thông, Rick Hartley EMC và kiểu sai cần cấm">
  <rect x="0" y="0" width="760" height="278" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">PCB 4 LỚP (1.6mm): SO SÁNH 2 KIỂU STACKUP CHUẨN (A vs B) &amp; 1 KIỂU SAI CHẾT NGƯỜI</text>

  <!-- Option B: Rick Hartley EMC #1 -->
  <rect x="18" y="42" width="246" height="222" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.8"/>
  <text x="30" y="61" fill="#4ade80" font-size="10.2" font-weight="700">★ 4L-B: VUA EMC (Rick Hartley)</text>
  <rect x="30" y="72" width="222" height="20" rx="3" fill="#dc2626"/><text x="141" y="85" fill="#fff" font-size="8.8" text-anchor="middle" font-weight="700">L1: Signal + Power Pour (1oz)</text>
  <rect x="30" y="94" width="222" height="10" fill="#475569"/><text x="141" y="102" fill="#fde047" font-size="7.2" text-anchor="middle">Prepreg mỏng 0.10–0.21mm</text>
  <rect x="30" y="106" width="222" height="18" rx="2" fill="#16a34a"/><text x="141" y="118" fill="#fff" font-size="8.6" text-anchor="middle" font-weight="700">L2: SOLID GND PLANE (0.5oz)</text>
  <rect x="30" y="126" width="222" height="36" fill="#334155"/><text x="141" y="147" fill="#cbd5e1" font-size="8.2" text-anchor="middle">Core dày ~1.1mm (Tách nhiễu L2↔L3!)</text>
  <rect x="30" y="164" width="222" height="18" rx="2" fill="#16a34a"/><text x="141" y="176" fill="#fff" font-size="8.6" text-anchor="middle" font-weight="700">L3: SOLID GND PLANE (0.5oz)</text>
  <rect x="30" y="184" width="222" height="10" fill="#475569"/><text x="141" y="192" fill="#fde047" font-size="7.2" text-anchor="middle">Prepreg mỏng 0.10–0.21mm</text>
  <rect x="30" y="196" width="222" height="20" rx="3" fill="#2563eb"/><text x="141" y="209" fill="#fff" font-size="8.8" text-anchor="middle" font-weight="700">L4: Signal + Power Pour (1oz)</text>
  <text x="30" y="233" fill="#bbf7d0" font-size="8.1">✓ Cả L1 &amp; L4 đều bám sát mặt GND đặc!</text>
  <text x="30" y="246" fill="#bbf7d0" font-size="8.1">✓ Nhảy L1↔L4: cắm 1 Return Via GND</text>
  <text x="30" y="258" fill="#fde68a" font-size="8.1">  sát cạnh → Vượt CE/FCC cực nhàn!</text>

  <!-- Option A: Classic Sig/GND/PWR/Sig -->
  <rect x="276" y="42" width="246" height="222" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="288" y="61" fill="#7dd3fc" font-size="10.2" font-weight="700">✓ 4L-A: Phổ thông (Nhiều nguồn)</text>
  <rect x="288" y="72" width="222" height="20" rx="3" fill="#dc2626"/><text x="399" y="85" fill="#fff" font-size="8.8" text-anchor="middle" font-weight="700">L1: High-Speed Signal (1oz)</text>
  <rect x="288" y="94" width="222" height="10" fill="#475569"/><text x="399" y="102" fill="#fde047" font-size="7.2" text-anchor="middle">Prepreg mỏng 0.10–0.21mm</text>
  <rect x="288" y="106" width="222" height="18" rx="2" fill="#16a34a"/><text x="399" y="118" fill="#fff" font-size="8.6" text-anchor="middle" font-weight="700">L2: SOLID GND PLANE (0.5oz)</text>
  <rect x="288" y="126" width="222" height="36" fill="#334155"/><text x="399" y="147" fill="#fca5a5" font-size="8.1" text-anchor="middle">Core dày ~1.1mm (Tụ L2–L3 yếu!)</text>
  <rect x="288" y="164" width="222" height="18" rx="2" fill="#d97706"/><text x="399" y="176" fill="#fff" font-size="8.6" text-anchor="middle" font-weight="700">L3: POWER PLANE 3V3 / 5V (0.5oz)</text>
  <rect x="288" y="184" width="222" height="10" fill="#475569"/><text x="399" y="192" fill="#fde047" font-size="7.2" text-anchor="middle">Prepreg mỏng 0.10–0.21mm</text>
  <rect x="288" y="196" width="222" height="20" rx="3" fill="#2563eb"/><text x="399" y="209" fill="#fff" font-size="8.8" text-anchor="middle" font-weight="700">L4: Slow Signal / GPIO (1oz)</text>
  <text x="288" y="233" fill="#bae6fd" font-size="8.1">✓ Đi nguồn cực tiện cho mạch nhiều IC.</text>
  <text x="288" y="246" fill="#fde68a" font-size="8.1">⚠ BẪY: L4 bám mặt L3(PWR) hay bị cắt!</text>
  <text x="288" y="258" fill="#cbd5e1" font-size="8.1">→ Chỉ đi dây chậm ở L4 + tụ Stitching!</text>

  <!-- BAD 4L Stackup -->
  <rect x="534" y="42" width="208" height="222" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="546" y="61" fill="#f87171" font-size="10.2" font-weight="700">✗ CẤM: Sig / Sig / PWR / GND</text>
  <rect x="546" y="72" width="184" height="20" rx="3" fill="#dc2626"/><text x="638" y="85" fill="#fff" font-size="8.6" text-anchor="middle" font-weight="700">L1: Signal (Cách GND 1.4mm!)</text>
  <rect x="546" y="94" width="184" height="10" fill="#475569"/>
  <rect x="546" y="106" width="184" height="18" rx="2" fill="#dc2626"/><text x="638" y="118" fill="#fff" font-size="8.6" text-anchor="middle" font-weight="700">L2: Signal (Nhiễu xuyên L1!)</text>
  <rect x="546" y="126" width="184" height="36" fill="#334155"/><text x="638" y="147" fill="#fecaca" font-size="8" text-anchor="middle">Core dày ~1.1mm</text>
  <rect x="546" y="164" width="184" height="18" rx="2" fill="#d97706"/><text x="638" y="176" fill="#fff" font-size="8.6" text-anchor="middle">L3: Power</text>
  <rect x="546" y="184" width="184" height="10" fill="#475569"/>
  <rect x="546" y="196" width="184" height="20" rx="3" fill="#16a34a"/><text x="638" y="209" fill="#fff" font-size="8.6" text-anchor="middle">L4: GND (Tít dưới đáy!)</text>
  <text x="546" y="233" fill="#fecaca" font-size="8.1">✗ L1 &amp; L2 kề nhau → Crosstalk nặng!</text>
  <text x="546" y="246" fill="#fecaca" font-size="8.1">✗ Không cân bằng đồng → Cong bo!</text>
  <text x="546" y="258" fill="#fecaca" font-size="8.1">✗ Vòng Return khổng lồ → Trượt EMC!</text>
</svg>`,
        variants: [
          { name: '4L-B: Sig+PWR / GND / GND / Sig+PWR (Khuyên dùng số 1 — Rick Hartley)', order: 'L1: Sig+PWR · L2: Solid GND · L3: Solid GND · L4: Sig+PWR', pros: 'Cả 2 lớp tín hiệu L1 & L4 đều sát mặt GND đặc 0.1–0.2mm; dễ kiểm soát trở kháng 50Ω/90Ω trên cả 2 mặt; chuyển lớp chỉ cần cắm 1 Return Via GND sát cạnh; đạt chuẩn EMC xuất sắc!', cons: 'Phải đi dây nguồn bằng đường đồng rộng hoặc Power Pour cục bộ trên L1/L4 (rất dễ với mạch IoT/STM32/ESP32).' },
          { name: '4L-A: Sig / GND / PWR / Sig (Chuẩn phổ thông truyền thống)', order: 'L1: Fast Sig · L2: Solid GND · L3: PWR Plane · L4: Slow Sig', pros: 'Có hẳn 1 lớp L3 rộng rãi cấp dòng lớn cho nhiều nhánh nguồn khác nhau.', cons: 'L2 và L3 cách nhau lõi Core dày ~1.1mm nên tụ phẳng PDN yếu; nếu đi dây nhanh ở L4 nhảy qua vết cắt trên L3 (PWR) sẽ mất Return Path → PHẢI giữ mọi dây nhanh ở L1!' }
        ],
        layerTable: [
          ['L1 (Top)', 'Linh kiện + Tín hiệu nhanh (RF/USB/SPI) + Nguồn (ở 4L-B)', '1 oz (35 µm)', 'Tham chiếu trực tiếp **L2 (Solid GND)** cách `0.1–0.2mm`', 'Đặt toàn bộ mạch RF, USB, Thạch anh, Buck Hot Loop trên L1'],
          ['L2 (Inner 1)', 'Solid GND Plane (ĐẶC 100%)', '0.5 oz (17.5 µm)', 'Mặt phẳng quay về chính cho toàn bộ L1', 'KHÔNG đi dây tín hiệu cắt ngang L2!'],
          ['L3 (Inner 2)', 'Solid GND (4L-B) HOẶC Power Plane (4L-A)', '0.5 oz (17.5 µm)', '4L-B: Mặt GND cho L4 · 4L-A: Chia vùng 3.3V/5V/12V', '4L-A: Thụt mép mặt PWR vào `0.5–1mm` so với L2 GND (Luật 20H)!'],
          ['L4 (Bottom)', 'Tín hiệu (4L-B: nhanh OK; 4L-A: chỉ dây chậm!)', '1 oz (35 µm)', '4L-B tham chiếu L3 GND; 4L-A tham chiếu L3 PWR', 'Khi nhảy tín hiệu L1↔L4: cắm Return Via GND (4L-B) hoặc Tụ 100nF (4L-A) sát cạnh!']
        ]
      },

      {
        id: '6L',
        tabLabel: '6 Lớp (High-Speed)',
        badge: '6-Layer · Stripline & EMC',
        title: 'PCB 6 Lớp (6-Layer): Khóa Chặt Tín Hiệu Tốc Độ Cao Trong Lõi Stripline & Tụ Phẳng PDN',
        jlcpcbCode: 'JLC06161H-3313 (1.6mm tổng · Prepreg 0.10mm · Miễn phí Via-in-Pad POFV tại JLCPCB!)',
        targetUse: 'STM32H7/MP1, chip BGA pitch 0.65–0.8mm, Ethernet RGMII, MIPI CSI/DSI, mạch nhiều điện áp nguồn (5V/3.3V/1.8V/1.2V) và sản phẩm cần đạt chuẩn CE/FCC Class B nghiêm ngặt.',
        whySummary: 'Lợi thế sát thủ của 6 lớp so với 4 lớp là bạn có **lớp tín hiệu bên trong nằm kẹp giữa 2 mặt phẳng (Stripline)** — mọi trường điện từ bị nhốt 100% bên trong bo mạch không thể bức xạ ra không khí! Đồng thời ta ép cặp **`PWR – GND` cách nhau chỉ `0.10mm`** tạo thành tụ điện phẳng tần số GHz siêu sạch cho chip tốc độ cao. **Cảnh báo quan trọng của Rick Hartley:** Hãy từ bỏ kiểu 6 lớp sách cũ (`Sig/GND/Sig/Sig/PWR/Sig`) vì để L3 & L4 kề nhau gây nhiễu xuyên âm rất nặng!',
        svgCaption: 'Mặt cắt PCB 6 Lớp 1.6mm: So sánh 6L-A (Chuẩn vàng High-Speed), 6L-B (3 Mặt GND Siêu chống nhiễu RF/Motor) và kiểu sách cũ lỗi thời cần tránh!',
        svg: `<svg viewBox="0 0 760 286" class="pcb-svg" role="img" aria-label="Mặt cắt so sánh 3 kiểu Stackup PCB 6 lớp: Chuẩn High-Speed, 3-GND EMC và kiểu cũ lỗi thời">
  <rect x="0" y="0" width="760" height="286" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">PCB 6 LỚP (1.6mm): KIẾN TRÚC STRIPLINE CHỐNG EMI &amp; CẶP MẶT PWR–GND ÉP SÁT</text>

  <!-- 6L-A: Industry Gold Standard -->
  <rect x="18" y="42" width="256" height="230" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.8"/>
  <text x="30" y="60" fill="#4ade80" font-size="10" font-weight="700">★ 6L-A: CHUẨN VÀNG HIGH-SPEED</text>
  <rect x="30" y="70" width="232" height="18" rx="2" fill="#dc2626"/><text x="146" y="82" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L1: Signal / BGA Fanout (1oz)</text>
  <rect x="30" y="94" width="232" height="17" rx="2" fill="#16a34a"/><text x="146" y="106" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L2: SOLID GND PLANE (0.5oz)</text>
  <rect x="30" y="122" width="232" height="18" rx="2" fill="#9333ea"/><text x="146" y="134" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L3: FAST SIG (Stripline kín!)</text>
  <rect x="30" y="150" width="232" height="17" rx="2" fill="#d97706"/><text x="146" y="162" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L4: POWER PLANE (Ép sát L5!)</text>
  <rect x="30" y="172" width="232" height="17" rx="2" fill="#16a34a"/><text x="146" y="184" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L5: SOLID GND PLANE (0.5oz)</text>
  <rect x="30" y="196" width="232" height="18" rx="2" fill="#2563eb"/><text x="146" y="208" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L6: Signal / Slow I/O (1oz)</text>
  <text x="30" y="230" fill="#bbf7d0" font-size="8">✓ 0 cặp lớp Signal kề nhau (0 Broadside!)</text>
  <text x="30" y="243" fill="#bbf7d0" font-size="8">✓ L3 Stripline kẹp giữa L2–L4 → 0 EMI!</text>
  <text x="30" y="256" fill="#fde68a" font-size="8">✓ L4(PWR)–L5(GND) sát 0.1mm → Tụ PDN!</text>

  <!-- 6L-B: 3-GND Super EMC -->
  <rect x="286" y="42" width="242" height="230" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="298" y="60" fill="#7dd3fc" font-size="10" font-weight="700">✓ 6L-B: 3 MẶT GND (Siêu EMC/RF)</text>
  <rect x="298" y="70" width="218" height="18" rx="2" fill="#dc2626"/><text x="407" y="82" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L1: Signal + Power Pour (1oz)</text>
  <rect x="298" y="94" width="218" height="17" rx="2" fill="#16a34a"/><text x="407" y="106" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L2: SOLID GND PLANE #1</text>
  <rect x="298" y="122" width="218" height="18" rx="2" fill="#9333ea"/><text x="407" y="134" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L3: FAST SIG + PWR (Kẹp GND!)</text>
  <rect x="298" y="150" width="218" height="17" rx="2" fill="#16a34a"/><text x="407" y="162" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L4: SOLID GND PLANE #2</text>
  <rect x="298" y="172" width="218" height="18" rx="2" fill="#2563eb"/><text x="407" y="184" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L5: FAST SIG + PWR (Kẹp GND!)</text>
  <rect x="298" y="196" width="218" height="18" rx="2" fill="#16a34a"/><text x="407" y="208" fill="#fff" font-size="8.4" text-anchor="middle" font-weight="700">L6: SOLID GND / Shielding</text>
  <text x="298" y="230" fill="#bae6fd" font-size="8">✓ Chuyên trị bo RF, biến tần, Automotive!</text>
  <text x="298" y="243" fill="#bae6fd" font-size="8">✓ MỌI lớp Signal đều kẹp giữa mặt GND!</text>
  <text x="298" y="256" fill="#fde68a" font-size="8">⚠ Ít chỗ đặt linh kiện mặt Bottom (L6).</text>

  <!-- 6L-BAD: Old textbook trap -->
  <rect x="540" y="42" width="202" height="230" rx="8" fill="#450a0a" stroke="#ef4444" stroke-width="1.5"/>
  <text x="552" y="60" fill="#f87171" font-size="10" font-weight="700">✗ TRÁNH: L3 &amp; L4 KỀ NHAU!</text>
  <rect x="552" y="70" width="178" height="18" rx="2" fill="#dc2626"/><text x="641" y="82" fill="#fff" font-size="8.3" text-anchor="middle">L1: Signal</text>
  <rect x="552" y="94" width="178" height="17" rx="2" fill="#16a34a"/><text x="641" y="106" fill="#fff" font-size="8.3" text-anchor="middle">L2: GND</text>
  <rect x="552" y="122" width="178" height="18" rx="2" fill="#ef4444"/><text x="641" y="134" fill="#fff" font-size="8.3" text-anchor="middle" font-weight="700">L3: Signal (Đụng L4!)</text>
  <rect x="552" y="143" width="178" height="18" rx="2" fill="#ef4444"/><text x="641" y="155" fill="#fff" font-size="8.3" text-anchor="middle" font-weight="700">L4: Signal (Crosstalk!)</text>
  <rect x="552" y="172" width="178" height="17" rx="2" fill="#d97706"/><text x="641" y="184" fill="#fff" font-size="8.3" text-anchor="middle">L5: Power (Xa L2 GND!)</text>
  <rect x="552" y="196" width="178" height="18" rx="2" fill="#2563eb"/><text x="641" y="208" fill="#fff" font-size="8.3" text-anchor="middle">L6: Signal</text>
  <text x="552" y="230" fill="#fecaca" font-size="8">✗ L3 &amp; L4 ghép nhiễu Broadside cực mạnh!</text>
  <text x="552" y="243" fill="#fecaca" font-size="8">✗ L2(GND) và L5(PWR) xa nhau → mất tụ!</text>
  <text x="552" y="256" fill="#fde68a" font-size="8">→ Nếu bắt buộc dùng: đi L3 ngang, L4 dọc!</text>
</svg>`,
        variants: [
          { name: '6L-A: Sig / GND / Fast Sig / PWR / GND / Sig (Chuẩn vàng khuyến nghị #1)', order: 'L1: Sig · L2: GND · L3: Fast Sig · L4: PWR · L5: GND · L6: Sig', pros: 'Không có 2 lớp Signal kề nhau; L3 đi Stripline kín chống EMI cực mạnh; L4(PWR) & L5(GND) ép sát 0.1mm tạo tụ phẳng PDN; cả Top/Bottom đặt được linh kiện!', cons: 'Chỉ có 3 lớp Signal (L1, L3, L6) — quá đủ cho đa số bo MCU/IoT/BGA cỡ vừa!' },
          { name: '6L-B: Sig+PWR / GND / Fast Sig / GND / Fast Sig+PWR / GND (Rick Hartley 3-GND)', order: 'L1: Sig+PWR · L2: GND · L3: Sig · L4: GND · L5: Sig+PWR · L6: GND', pros: 'Chống nhiễu EMC/RF ở đẳng cấp cao nhất vì mọi lớp tín hiệu đều bám trực tiếp mặt GND.', cons: 'Cân bằng đồng L1 vs L6 cần cẩn thận (đổ đồng đối xứng) để tránh cong bo.' }
        ],
        layerTable: [
          ['L1 (Top)', 'Linh kiện + Fanout BGA + Tín hiệu ngắn', '1 oz', 'Tham chiếu **L2 (GND)** cách `0.10mm`', 'Giữ thông thoáng cho tụ Decoupling & kết nối ngoài'],
          ['L2 (Inner 1)', 'Solid GND Plane #1', '0.5 oz', 'Mặt phẳng tham chiếu cho cả **L1** và **L3**', 'Cấm cắt rãnh xuyên qua vùng High-Speed!'],
          ['L3 (Inner 2)', 'High-Speed Stripline (Clock, SPI/QSPI, RGMII, USB, MIPI)', '0.5 oz', 'Kẹp giữa **L2 (GND)** và **L4 (PWR)**', 'Nơi an toàn nhất trên toàn bo mạch để đi dây xung nhịp & vi sai!'],
          ['L4 (Inner 3)', 'Power Plane (Chia đảo 3V3 / 1V8 / 1V2 / 5V)', '0.5 oz', 'Ép sát **L5 (GND)** qua Prepreg `0.10mm`', 'Không đi dây L3 băng ngang qua khe hở giữa 2 đảo nguồn trên L4!'],
          ['L5 (Inner 4)', 'Solid GND Plane #2', '0.5 oz', 'Tạo tụ PDN với L4 + Mặt tham chiếu cho **L6**', 'Khâu nhiều Via GND nối L2 ↔ L5 toàn bo mạch!'],
          ['L6 (Bottom)', 'Linh kiện phụ + Tín hiệu tốc độ trung bình/chậm', '1 oz', 'Tham chiếu **L5 (GND)** cách `0.10mm`', 'Đổ đồng GND cân bằng với L1 chống cong bo']
        ]
      },

      {
        id: '8L',
        tabLabel: '8 Lớp (DDR / Linux SoM)',
        badge: '8-Layer · Chuẩn Công Nghiệp Cao Cấp',
        title: 'PCB 8 Lớp (8-Layer): Kiến Trúc "Vua" Cho Embedded Linux SoM, DDR3/DDR4, FPGA & PCIe',
        jlcpcbCode: 'JLC08161H-3313 (1.6mm tổng · 4 Signal / 4 Plane đối xứng 100% · Free POFV Via-in-Pad!)',
        targetUse: 'Bo mạch chạy Embedded Linux (i.MX8, RK3568, Allwinner, STM32MP1), RAM DDR3/DDR4/LPDDR4, Gigabit Ethernet, PCIe, HDMI, FPGA BGA 256–676 chân.',
        whySummary: 'Lên **8 lớp** giải quyết triệt để mâu thuẫn giữa **mật độ đi dây khổng lồ** và **chất lượng tín hiệu GHz**: cấu trúc chuẩn vàng `4 Signal + 4 Plane` (`L1:Sig / L2:GND / L3:Sig(H) / L4:GND / L5:PWR / L6:Sig(V) / L7:GND / L8:Sig`) đạt **5 điểm tuyệt đối**: (1) 4 lớp đi dây riêng biệt (tách hẳn DDR sang L3, PCIe/Eth/USB sang L6); (2) **0 cặp lớp Signal nào kề nhau**; (3) **Mọi lớp Signal đều áp sát 1 mặt GND đặc**; (4) Lõi giữa **`L4(GND) – L5(PWR)` ép sát `0.1mm`** tạo tụ phẳng PDN; (5) **Đối xứng 100% trục trên–dưới** chống cong vênh lò Reflow cho chip BGA!',
        svgCaption: 'Mặt cắt PCB 8 Lớp Chuẩn Vàng (4 Signal / 4 Plane đối xứng tuyệt đối) cho Linux SoM / DDR3-4 / FPGA: Phân nhiệm rạch ròi từng lớp và kiểm soát Return Path.',
        svg: `<svg viewBox="0 0 760 302" class="pcb-svg" role="img" aria-label="Mặt cắt PCB 8 lớp chuẩn vàng cho DDR, Linux SoM và FPGA với đối xứng hoàn toàn">
  <rect x="0" y="0" width="760" height="302" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">PCB 8 LỚP (1.6mm): KIẾN TRÚC CHUẨN VÀNG CHO LINUX SoM · DDR3/4 · GIGABIT ETH · FPGA</text>

  <!-- Left: Full 8-Layer Symmetric Stackup -->
  <rect x="18" y="42" width="424" height="246" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="1.8"/>
  <text x="30" y="60" fill="#4ade80" font-size="9.6" font-weight="700">★ 8L-A: 4 SIGNAL / 4 PLANE ĐỐI XỨNG TUYỆT ĐỐI (0 SIGNAL KỀ NHAU!)</text>

  <g font-family="sans-serif" font-size="8.4" font-weight="700">
    <rect x="30" y="70" width="268" height="19" rx="2" fill="#dc2626"/><text x="164" y="83" fill="#fff" text-anchor="middle">L1 (Top): Linh kiện + BGA Fanout (1oz)</text>
    <text x="306" y="83" fill="#fca5a5" font-weight="400">Microstrip → Ref L2</text>

    <rect x="30" y="95" width="268" height="17" rx="2" fill="#16a34a"/><text x="164" y="107" fill="#fff" text-anchor="middle">L2: SOLID GND PLANE #1 (0.5oz)</text>
    <text x="306" y="107" fill="#86efac" font-weight="400">Khiên GND trên</text>

    <rect x="30" y="119" width="268" height="19" rx="2" fill="#9333ea"/><text x="164" y="132" fill="#fff" text-anchor="middle">L3: FAST SIG — DDR Data/Addr (Horz)</text>
    <text x="306" y="132" fill="#d8b4fe" font-weight="400">Stripline kẹp L2–L4!</text>

    <rect x="30" y="144" width="268" height="17" rx="2" fill="#16a34a"/><text x="164" y="156" fill="#fff" text-anchor="middle">L4: SOLID GND PLANE #2 (0.5oz)</text>
    <text x="306" y="156" fill="#fde047" font-weight="700">◄ Tụ PDN phẳng</text>

    <rect x="30" y="165" width="268" height="17" rx="2" fill="#d97706"/><text x="164" y="177" fill="#fff" text-anchor="middle">L5: POWER PLANE (3V3 / 1V8 / 1V2_DDR)</text>
    <text x="306" y="177" fill="#fde047" font-weight="700">◄ Ép sát L4 (0.1mm)!</text>

    <rect x="30" y="189" width="268" height="19" rx="2" fill="#0284c7"/><text x="164" y="202" fill="#fff" text-anchor="middle">L6: FAST SIG — PCIe / Eth / MIPI (Vert)</text>
    <text x="306" y="202" fill="#7dd3fc" font-weight="400">Stripline kẹp L5–L7!</text>

    <rect x="30" y="214" width="268" height="17" rx="2" fill="#16a34a"/><text x="164" y="226" fill="#fff" text-anchor="middle">L7: SOLID GND PLANE #3 (0.5oz)</text>
    <text x="306" y="226" fill="#86efac" font-weight="400">Khiên GND dưới</text>

    <rect x="30" y="237" width="268" height="19" rx="2" fill="#2563eb"/><text x="164" y="250" fill="#fff" text-anchor="middle">L8 (Bot): Tụ BGA + Slow Signal (1oz)</text>
    <text x="306" y="250" fill="#93c5fd" font-weight="400">Microstrip → Ref L7</text>
  </g>
  <text x="30" y="276" fill="#bbf7d0" font-size="8.4">✓ Đối xứng trục giữa (L1↔L8, L2↔L7, L3↔L6, L4↔L5) → Không cong vênh qua lò Reflow 250°C!</text>

  <!-- Right: 8-Layer Critical Engineering Notes -->
  <rect x="454" y="42" width="288" height="246" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="466" y="60" fill="#93c5fd" font-size="10.2" font-weight="700">4 Bí Quyết Phân Bố Bo 8 Lớp Thực Chiến</text>
  <g font-family="sans-serif" font-size="8.5">
    <rect x="466" y="72" width="264" height="46" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="474" y="86" fill="#c084fc" font-weight="700">1. Nhốt DDR &amp; Clock vào L3 (kẹp giữa 2 mặt GND):</text>
    <text x="474" y="99" fill="#cbd5e1">L3 nằm giữa L2(GND) và L4(GND) → trở kháng</text>
    <text x="474" y="111" fill="#cbd5e1">chuẩn tuyệt đối, không bao giờ lọt nhiễu ra ngoài!</text>

    <rect x="466" y="124" width="264" height="46" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="474" y="138" fill="#38bdf8" font-weight="700">2. Fanout BGA 0.5–0.8mm bằng Via-in-Pad (POFV):</text>
    <text x="474" y="151" fill="#cbd5e1">Khoan Via thẳng giữa chân BGA, đổ nhựa mạ phẳng</text>
    <text x="474" y="163" fill="#cbd5e1">→ đặt tụ 100nF ngay mặt sau L8 thẳng bụng chip!</text>

    <rect x="466" y="176" width="264" height="46" rx="5" fill="#0f172a" stroke="#475569"/>
    <text x="474" y="190" fill="#fbbf24" font-weight="700">3. Chú ý Via Stub &amp; Backdrilling (&gt; 5 Gbps):</text>
    <text x="474" y="203" fill="#cbd5e1">Đường PCIe/USB3 đi L1→L3 chừa phần chân Via</text>
    <text x="474" y="215" fill="#cbd5e1">thừa L3→L8 gây cộng hưởng → đi L1→L6 hoặc Backdrill!</text>

    <rect x="466" y="228" width="264" height="48" rx="5" fill="#052e16" stroke="#22c55e"/>
    <text x="474" y="242" fill="#4ade80" font-weight="700">4. Chia đảo nguồn sạch trên L5 (Power Plane):</text>
    <text x="474" y="255" fill="#bbf7d0">Các dây tốc độ cao ở L6 tham chiếu chủ yếu về</text>
    <text x="474" y="267" fill="#bbf7d0">L7(GND) — vẫn tránh cắt khe L5 ngay dưới dây L6!</text>
  </g>
</svg>`,
        variants: [
          { name: '8L-A: Sig / GND / Sig / GND / PWR / Sig / GND / Sig (Chuẩn vàng DDR/SoM #1)', order: '4 Signal (L1,L3,L6,L8) + 3 GND (L2,L4,L7) + 1 PWR (L5)', pros: 'Không 2 lớp Signal nào kề nhau; L3 kẹp giữa 2 mặt GND siêu sạch cho DDR; L4–L5 tạo tụ phẳng PDN; đối xứng 100% chống cong vênh!', cons: 'Nếu hệ có 8–10 đường nguồn dày đặc, có thể dùng 1 phần L8/L1 làm đảo nguồn phụ.' },
          { name: '8L-B: Sig / GND / Sig / PWR / GND / Sig / PWR / Sig (Khi cần 2 lớp Nguồn riêng)', order: '4 Signal (L1,L3,L6,L8) + 2 GND (L2,L5) + 2 PWR (L4,L7)', pros: 'Có 2 lớp Power Plane riêng (rất hợp bo FPGA nhiều rail `0.85V/1.2V/1.8V/3.3V`).', cons: 'L8 tham chiếu mặt L7(PWR) nên cần nhiều tụ Stitching & chỉ đi tín hiệu chậm trên L8.' }
        ],
        layerTable: [
          ['L1 (Top)', 'Linh kiện chính (SoC/RAM/PMIC) + Fanout BGA', '1 oz', 'Tham chiếu **L2 (GND)**', 'Đặt thạch anh, cổng cao tốc sát chip nhất có thể'],
          ['L2 (Inner 1)', 'Solid GND Plane #1', '0.5 oz', 'Khiên GND cho **L1** và **L3**', 'Tuyệt đối liền mạch dưới vùng SoC & DDR'],
          ['L3 (Inner 2)', 'High-Speed Stripline #1 (DDR3/4, Clock, QSPI)', '0.5 oz', 'Kẹp giữa **L2(GND)** và **L4(GND)**!', 'Tuyến đi ưu tiên theo trục ngang (Horizontal); cân chiều dài nhóm Byte Lane'],
          ['L4 (Inner 3)', 'Solid GND Plane #2', '0.5 oz', 'Khiên dưới L3 + Cặp tụ phẳng với **L5(PWR)**', 'Ép sát L5 bằng Prepreg mỏng `≤ 0.10mm`!'],
          ['L5 (Inner 4)', 'Power Plane (VDD_CORE, 1V2_DDR, 1V8, 3V3)', '0.5–1 oz', 'Cấp dòng chính cho SoC/RAM/Ngoại vi', 'Mỗi đảo nguồn nối bằng dàn tụ Decoupling trực tiếp tới L4(GND)'],
          ['L6 (Inner 5)', 'High-Speed Stripline #2 (PCIe, USB3, RGMII, HDMI, MIPI)', '0.5 oz', 'Tham chiếu **L7(GND)** (và L5 PWR)', 'Đi ưu tiên theo trục dọc (Vertical); tránh vắt qua khe chia đảo của L5'],
          ['L7 (Inner 6)', 'Solid GND Plane #3', '0.5 oz', 'Khiên GND cho **L6** và **L8**', 'Khâu Via GND dày đặc kết nối L2 ↔ L4 ↔ L7 quanh BGA & mép bo'],
          ['L8 (Bottom)', 'Tụ Decoupling BGA (mặt sau) + Tín hiệu chậm/Test Point', '1 oz', 'Tham chiếu **L7 (GND)**', 'Đặt dàn tụ 100nF 0402 ngay dưới bụng BGA nối thẳng Via-in-Pad lên chân nguồn!']
        ]
      }
    ],

    // Cross-Layer Distribution Visual Diagram + 6 Golden Inter-Layer Rules
    interLayerSvgCaption: 'Nguyên lý Phân bố Liên tầng Sống còn: (1) Cắm Return Via GND sát cạnh khi chuyển tầng L1↔L4/L6/L8; (2) Tụ Stitching 100nF khi đổi mặt tham chiếu GND↔PWR; (3) Cân bằng đồng đối xứng chống cong bo!',
    interLayerSvg: `<svg viewBox="0 0 760 258" class="pcb-svg" role="img" aria-label="Nguyên lý Return Via chuyển tầng, Tụ Stitching và Đối xứng đồng trên PCB đa lớp">
  <rect x="0" y="0" width="760" height="258" rx="12" fill="#0f172a"/>
  <text x="20" y="25" fill="#38bdf8" font-size="12.5" font-weight="700" font-family="sans-serif">PHÂN BỐ LIÊN TẦNG CHUẨN KỸ SƯ: RETURN VIA CHUYỂN LỚP · STITCHING CAP · ĐỐI XỨNG CHỐNG CONG BO</text>

  <!-- Panel 1: Return Via on GND-to-GND transition -->
  <rect x="18" y="42" width="244" height="202" rx="8" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="30" y="60" fill="#4ade80" font-size="10" font-weight="700">1. Chuyển tầng GND → GND (4L/6L/8L)</text>
  <!-- L1 signal trace -->
  <line x1="34" y1="84" x2="122" y2="84" stroke="#f59e0b" stroke-width="4"/>
  <text x="72" y="77" fill="#fde68a" font-size="8" text-anchor="middle">Tín hiệu L1 →</text>
  <!-- L2 GND -->
  <line x1="34" y1="106" x2="246" y2="106" stroke="#22c55e" stroke-width="5"/>
  <text x="58" y="120" fill="#86efac" font-size="7.8">L2 GND (← Về)</text>
  <!-- L3/L7 GND -->
  <line x1="34" y1="162" x2="246" y2="162" stroke="#22c55e" stroke-width="5"/>
  <text x="202" y="155" fill="#86efac" font-size="7.8" text-anchor="middle">L3/L7 GND (← Về)</text>
  <!-- L4/L8 signal trace -->
  <line x1="122" y1="184" x2="246" y2="184" stroke="#f59e0b" stroke-width="4"/>
  <text x="192" y="198" fill="#fde68a" font-size="8" text-anchor="middle">Tín hiệu L4/L8 →</text>
  <!-- Signal Via -->
  <line x1="122" y1="82" x2="122" y2="186" stroke="#fbbf24" stroke-width="5"/>
  <text x="108" y="138" fill="#fde68a" font-size="7.5" text-anchor="end">Signal Via</text>
  <!-- Return Via right next to it! -->
  <line x1="146" y1="106" x2="146" y2="162" stroke="#34d399" stroke-width="5"/>
  <circle cx="146" cy="106" r="4" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
  <circle cx="146" cy="162" r="4" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
  <text x="156" y="132" fill="#4ade80" font-size="8" font-weight="700">Return Via GND</text>
  <text x="156" y="143" fill="#bbf7d0" font-size="7.6">(Cách &lt; 1.5mm!)</text>
  <text x="30" y="219" fill="#bbf7d0" font-size="8.1">✓ Dòng về nhảy thẳng L2↔L3/L7 qua Return Via</text>
  <text x="30" y="233" fill="#bbf7d0" font-size="8.1">→ Vòng lặp cực nhỏ, 0 phản xạ, 0 phát xạ EMI!</text>

  <!-- Panel 2: GND-to-PWR transition needs Stitching Cap -->
  <rect x="274" y="42" width="236" height="202" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.5"/>
  <text x="286" y="60" fill="#fde047" font-size="10" font-weight="700">2. Chuyển tầng GND → PWR (4L-A / 6L)</text>
  <line x1="290" y1="84" x2="368" y2="84" stroke="#38bdf8" stroke-width="4"/>
  <line x1="290" y1="106" x2="494" y2="106" stroke="#22c55e" stroke-width="5"/><text x="316" y="120" fill="#86efac" font-size="7.8">L2 GND</text>
  <line x1="290" y1="162" x2="494" y2="162" stroke="#d97706" stroke-width="5"/><text x="458" y="154" fill="#fde68a" font-size="7.8">L3 PWR</text>
  <line x1="368" y1="184" x2="494" y2="184" stroke="#38bdf8" stroke-width="4"/>
  <line x1="368" y1="82" x2="368" y2="186" stroke="#38bdf8" stroke-width="5"/>
  <!-- Stitching Cap bridging GND & PWR -->
  <line x1="398" y1="106" x2="398" y2="124" stroke="#fbbf24" stroke-width="2.5"/>
  <rect x="386" y="124" width="24" height="20" rx="3" fill="#f59e0b"/><text x="398" y="137" fill="#0f172a" font-size="7.5" text-anchor="middle" font-weight="700">100n</text>
  <line x1="398" y1="144" x2="398" y2="162" stroke="#fbbf24" stroke-width="2.5"/>
  <text x="416" y="132" fill="#fde68a" font-size="8" font-weight="700">Tụ Stitching</text>
  <text x="416" y="143" fill="#cbd5e1" font-size="7.5">100nF sát Via!</text>
  <text x="286" y="219" fill="#fde68a" font-size="8.1">⚠ Không thể nối Via thẳng GND–PWR (chập!)</text>
  <text x="286" y="233" fill="#cbd5e1" font-size="8.1">→ Đặt tụ 100nF làm cầu dẫn dòng cao tần AC!</text>

  <!-- Panel 3: Symmetry & Copper Balance -->
  <rect x="522" y="42" width="220" height="202" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5"/>
  <text x="534" y="60" fill="#ddd6fe" font-size="10" font-weight="700">3. Đối xứng &amp; Chống cong vênh</text>
  <!-- Good flat symmetric board -->
  <rect x="538" y="74" width="188" height="46" rx="4" fill="#052e16" stroke="#22c55e"/>
  <line x1="550" y1="87" x2="714" y2="87" stroke="#22c55e" stroke-width="3"/>
  <line x1="550" y1="97" x2="714" y2="97" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="550" y1="107" x2="714" y2="107" stroke="#22c55e" stroke-width="3"/>
  <text x="632" y="134" fill="#4ade80" font-size="8.2" text-anchor="middle" font-weight="700">✓ Đồng trên = dưới → Phẳng 100%!</text>
  <!-- Bad warped asymmetric board -->
  <rect x="538" y="146" width="188" height="52" rx="4" fill="#450a0a" stroke="#ef4444"/>
  <path d="M550 182 Q632 152 714 182" fill="none" stroke="#ef4444" stroke-width="4.5"/>
  <text x="632" y="193" fill="#fecaca" font-size="8" text-anchor="middle">✗ Lệch đồng/Prepreg → Cong (Bow &amp; Twist)!</text>
  <text x="534" y="219" fill="#e2e8f0" font-size="8.1">• Luôn cân đối độ dày oz &amp; phủ đồng L1↔L_bot.</text>
  <text x="534" y="233" fill="#e2e8f0" font-size="8.1">• Đi dây chéo X–Y 90° nếu 2 lớp Signal kề nhau!</text>
</svg>`,

    interLayerRules: [
      { title: '1. Luật Tham chiếu Bắt buộc (Reference Plane Coupling)', desc: 'MỌI lớp tín hiệu phải cách mặt phẳng tham chiếu (ưu tiên số 1 là **GND**) một lớp Prepreg mỏng `≤ 0.10–0.21mm`. Năng lượng sóng điện từ nằm trong khoảng điện môi đó — càng mỏng, từ trường càng khép kín, nhiễu xuyên âm và EMI càng giảm mạnh!' },
      { title: '2. Luật Tránh 2 Lớp Signal Kề Nhau (Chống Broadside Crosstalk)', desc: 'Hai lớp tín hiệu đặt sát nhau (như L3–L4 trong bản 6L cũ) sẽ cảm ứng nhiễu diện rộng sang nhau rất nặng. Trên bo 4/6/8 lớp chuẩn hiện đại, luôn chèn mặt GND/PWR ngăn giữa các lớp Signal; nếu bất khả kháng phải để 2 lớp Signal kề nhau, **bắt buộc định tuyến vuông góc 90° (Lớp trên ngang X, lớp dưới dọc Y)**!' },
      { title: '3. Luật Cầu nối Dòng quay về khi Chuyển tầng (Return Via & Stitching Cap)', desc: 'Tín hiệu tốc độ cao chuyển tầng qua Via từ L1 xuống L4/L6/L8 sẽ đổi mặt phẳng tham chiếu: nếu cả 2 mặt đều là GND → **cắm ngay 1–2 lỗ Return Via GND cách Via tín hiệu `< 1.5mm`** (tốt nhất kẹp đối xứng 2 bên cho cặp vi sai!). Nếu đổi từ mặt GND sang mặt PWR → **đặt tụ Stitching `100nF` (0402/0603)** ngay sát Via!' },
      { title: '4. Luật Đối xứng Cơ học & Cân bằng Đồng (Anti-Warpage)', desc: 'Xếp lớp phải đối xứng gương qua mặt phẳng tâm bo: `L1 ↔ L_cuối`, `L2 ↔ L_(N-1)` có cùng độ dày đồng (`1oz/0.5oz`) và cùng độ dày Prepreg. Đổ đồng cân bằng (Copper Pour / Thieving) trên các vùng trống để bo mạch không bị cong vênh (Bow & Twist) khi đi qua lò hàn Reflow 250°C làm hở chân chip BGA!' },
      { title: '5. Luật Ép sát Cặp `PWR – GND` & Luật 20H', desc: 'Trên bo 6–8 lớp, đặt cặp `PWR – GND` sát nhau qua Prepreg mỏng `≤ 0.10mm` tạo thành tụ điện phẳng siêu tốc lọc nhiễu dải GHz (`Inter-plane Capacitance`). Thụt biên mặt `PWR` vào trong khoảng `0.5–1.0mm` so với mặt `GND` (`Luật 20H`) để giảm phát xạ viền bo!' },
      { title: '6. Luật Chọn Công nghệ Via & Xử lý Via Stub (> 5 Gbps)', desc: 'BGA pitch `≥ 0.8mm`: dùng Through-Hole Via rẻ (`0.2/0.45mm`). BGA pitch `0.5–0.65mm`: dùng **Via-in-Pad POFV** (đổ nhựa mạ đồng phẳng — miễn phí trên bo 6–8 lớp ở JLCPCB!). BGA `0.4mm`: dùng HDI Microvia/Blind Via. Với đường `> 5 Gbps` (PCIe Gen3, USB3), định tuyến từ L1 xuống lớp sâu (L6) hoặc đặt **Backdrilling** cắt bỏ đoạn Via thừa (Via Stub)!' }
    ],

    decisionMatrix: {
      headers: ['Tiêu chí chọn lớp', '2 Lớp (2L)', '4 Lớp (4L)', '6 Lớp (6L)', '8 Lớp (8L)'],
      rows: [
        ['Tốc độ & Giao tiếp', 'MCU < 20MHz, UART, I2C, Relay, LED', 'STM32/ESP32, USB 2.0, SPI 50MHz, RF 2.4GHz, CAN/RS485', 'Ethernet RGMII, MIPI, QSPI, SDIO, Buck dòng lớn, CE/FCC gắt', 'DDR3/DDR4/LPDDR4, Linux SoM, PCIe, HDMI, Gigabit, FPGA'],
        ['Chân IC / BGA', 'DIP, SOIC, QFP, QFN cơ bản', 'LQFP100/144, QFN, BGA nhỏ 1–2 hàng chân', 'BGA 0.65–0.8mm (3–4 hàng chân + POFV)', 'BGA dày 256–676+ chân pitch 0.4–0.65mm'],
        ['Số mặt GND chuẩn', '1 mặt (L2, dễ bị cắt)', '2 mặt GND (4L-B) hoặc 1 GND + 1 PWR (4L-A)', '2 hoặc 3 mặt GND + 1 lớp Stripline kín!', '3 mặt GND + 1 PWR + 2 lớp Stripline kín!'],
        ['Bề rộng dây 50Ω', '~2.9 mm (không thực tế!)', '~0.16–0.32 mm (đẹp chuẩn!)', '~0.13–0.18 mm (cả Microstrip & Stripline!)', '~0.10–0.15 mm (tối ưu mật độ cao!)'],
        ['Chi phí mẫu (JLCPCB)', '~$2 / 5 bo (rẻ nhất)', '~$7 / 5 bo (tối ưu nhất!)', '~$2–$30 (tặng POFV 6L kích thước nhỏ!)', '~$30–$60 (tặng POFV, chuẩn sản phẩm lớn)']
      ]
    }
  };
})();
