window.LexiApp = window.LexiApp || {};

/* Học phần Thực hành & Đồ án PCB Chuyên sâu A -> Z + 24 Quiz PCB + 15 Phỏng vấn Hardware Senior (v31)
 * - Đồ án thực chiến: Bo IoT Công nghiệp 4 Lớp (JLC04161H-3313): STM32F405 + ESP32-C3 + Buck 24V->3.3V + RS485 Cách ly + Kelvin Shunt
 * - 2 Hình kỹ thuật SVG mới (Power Tree & Functional Floorplan 4 Lớp)
 * - +24 Câu Quiz PCB/Stackup/EMI/RF (nâng tổng 140 -> 164 Quiz, riêng PCB 36 -> 60 câu!)
 * - +15 Câu Phỏng vấn Hardware/PCB Senior (nâng tổng 70 -> 85 Phỏng vấn!)
 */
(function () {
  const pcb = window.LexiApp.EMBEDDED_PCB_ACADEMY;
  if (pcb) {
    pcb.capstoneProject = {
      title: 'Đồ án Thực chiến A → Z: Bo Gateway IoT Công nghiệp 4 Lớp (`JLC04161H-3313` · 85 × 60 mm)',
      subtitle: 'Hội tụ toàn bộ 12 Cấp độ PCB + Stackup 4L-B (Rick Hartley): Nguồn Buck 24V→3.3V công nghiệp, STM32F405 LQFP64, Wi-Fi/BLE ESP32-C3 50Ω CPWG, RS485 Cách ly 2.5kVrms và Đo dòng 10A Kelvin 4 dây.',
      specs: [
        ['Kích thước & Lớp', '85 × 60 mm · **4 Lớp Rick Hartley (`Sig+PWR / GND / GND / Sig+PWR`)** · Mã `JLC04161H-3313` (`H = 0.10 mm`)'],
        ['Hoàn thiện & Chuẩn', '**ENIG (`IPC-4552B`)** cho QFN `0.5 mm` · Gia công `IPC-6012 Class 2` · Kiểm soát trở kháng `±10%` (`50Ω RF`, `90Ω USB`)'],
        ['Nguồn vào & Bảo vệ', '`24 VDC` công nghiệp → PTC `1.1A` → TVS `SMBJ28A` → P-MOSFET chống ngược cực → CMC → Buck `TPS54302` (`24V → 3.3V / 2A`) + LDO `TPS7A20` cho `VDDA`'],
        ['Giao tiếp & An toàn', 'USB-C (`90Ω` + Flow-Through TVS `USBLC6-2SC6`), RS485 Cách ly (`ADM2483` + khoét rãnh Creepage `2 mm`), SWD Header + 3 điểm Fiducial + Test Points']
      ],
      powerTreeSvgCaption: 'Hình 1: Kiến trúc Hệ thống & Power Tree hoàn chỉnh của Bo Gateway IoT Công nghiệp 4 Lớp (tính sẵn ngân sách dòng & vùng cách ly).',
      powerTreeSvg: `<svg viewBox="0 0 760 250" class="pcb-svg" role="img" aria-label="Sơ đồ khối và Power Tree Bo Gateway IoT Công nghiệp 4 lớp">
  <rect x="0" y="0" width="760" height="250" rx="12" fill="#0f172a"/>
  <text x="18" y="24" fill="#38bdf8" font-size="12" font-weight="700" font-family="sans-serif">ĐỒ ÁN PCB A→Z: POWER TREE &amp; KIẾN TRÚC PHÂN VÙNG BO GATEWAY IOT CÔNG NGHIỆP (4 LỚP · 24VDC)</text>

  <!-- Input Protection -->
  <rect x="18" y="42" width="150" height="74" rx="7" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6"/>
  <text x="93" y="60" fill="#fbbf24" font-size="10" font-weight="700" text-anchor="middle">1. ĐẦU VÀO 24VDC</text>
  <text x="93" y="76" fill="#f8fafc" font-size="9" text-anchor="middle">PTC 1.1A → TVS 28V</text>
  <text x="93" y="90" fill="#f8fafc" font-size="9" text-anchor="middle">P-MOSFET Ngược cực</text>
  <text x="93" y="105" fill="#94a3b8" font-size="8.4" text-anchor="middle">+ CMC + Bulk 47µF/50V</text>

  <path d="M168 79 L194 79" stroke="#fbbf24" stroke-width="2"/><polygon points="194,75 202,79 194,83" fill="#fbbf24"/>

  <!-- Buck Converter -->
  <rect x="202" y="42" width="156" height="74" rx="7" fill="#1e293b" stroke="#ef4444" stroke-width="1.6"/>
  <text x="280" y="60" fill="#f87171" font-size="10" font-weight="700" text-anchor="middle">2. BUCK TPS54302 (500kHz)</text>
  <text x="280" y="76" fill="#fff" font-size="9" text-anchor="middle">24V → 3.3V / 2A (η≈88%)</text>
  <text x="280" y="90" fill="#fca5a5" font-size="8.6" text-anchor="middle">L=10µH (Isat≥5A) · Hot Loop&lt;5mm²</text>
  <text x="280" y="105" fill="#cbd5e1" font-size="8.4" text-anchor="middle">C_in 10µF/50V 1206 + 100nF</text>

  <!-- Branches from 3.3V -->
  <path d="M358 64 L394 64" stroke="#22c55e" stroke-width="2"/><polygon points="394,60 402,64 394,68" fill="#22c55e"/>
  <path d="M358 92 L378 92 L378 158 L394 158" fill="none" stroke="#38bdf8" stroke-width="2"/><polygon points="394,154 402,158 394,162" fill="#38bdf8"/>

  <!-- Digital & RF Domain -->
  <rect x="402" y="38" width="174" height="86" rx="7" fill="#052e16" stroke="#22c55e" stroke-width="1.5"/>
  <text x="489" y="55" fill="#4ade80" font-size="9.8" font-weight="700" text-anchor="middle">3. KHỐI DIGITAL &amp; RF (3.3V)</text>
  <text x="489" y="71" fill="#fff" font-size="8.8" text-anchor="middle">STM32F405 (168MHz · 120mA)</text>
  <text x="489" y="85" fill="#bbf7d0" font-size="8.6" text-anchor="middle">ESP32-C3 Wi-Fi/BLE (350mA peak)</text>
  <text x="489" y="99" fill="#fde68a" font-size="8.4" text-anchor="middle">50Ω CPWG + π-Match + IFA Ant</text>
  <text x="489" y="114" fill="#86efac" font-size="8.2" text-anchor="middle">USB-C 90Ω Diff + USBLC6 TVS</text>

  <!-- Clean Analog LDO -->
  <rect x="402" y="138" width="174" height="94" rx="7" fill="#172554" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="489" y="155" fill="#7dd3fc" font-size="9.8" font-weight="700" text-anchor="middle">4. KHỐI ANALOG SẠCH (3.0V)</text>
  <text x="489" y="171" fill="#fff" font-size="8.6" text-anchor="middle">LDO TPS7A20 (PSRR cao · 30mA)</text>
  <text x="489" y="185" fill="#bae6fd" font-size="8.6" text-anchor="middle">INA226 + Shunt 10mΩ Kelvin 4-Wire</text>
  <text x="489" y="199" fill="#fde68a" font-size="8.4" text-anchor="middle">Charge Bucket C0G + 1 Solid GND!</text>
  <text x="489" y="214" fill="#93c5fd" font-size="8.2" text-anchor="middle">Phân vùng vật lý theo ADI MT-031</text>

  <!-- Galvanic Isolation RS485 -->
  <line x1="590" y1="38" x2="590" y2="232" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="590" y="244" fill="#fb7185" font-size="8.5" font-weight="700" text-anchor="middle">RÃNH CÁCH LY 2.5kVrms (SLOT 2mm)</text>

  <rect x="606" y="54" width="136" height="162" rx="7" fill="#3b0764" stroke="#c084fc" stroke-width="1.6"/>
  <text x="674" y="74" fill="#e9d5ff" font-size="9.8" font-weight="700" text-anchor="middle">5. RS485 CÁCH LY</text>
  <text x="674" y="94" fill="#fff" font-size="8.8" text-anchor="middle">ADM2483 / ISO1410</text>
  <text x="674" y="110" fill="#ddd6fe" font-size="8.4" text-anchor="middle">+ Isolated DC-DC 1W</text>
  <text x="674" y="128" fill="#fde68a" font-size="8.4" text-anchor="middle">A/B 120Ω Term + Bias</text>
  <text x="674" y="146" fill="#f9a8d4" font-size="8.4" text-anchor="middle">SM712 TVS Chống sét</text>
  <text x="674" y="166" fill="#cbd5e1" font-size="8.2" text-anchor="middle">GND_ISO tách biệt 100%</text>
  <text x="674" y="182" fill="#cbd5e1" font-size="8.2" text-anchor="middle">Không dây đồng vượt rãnh</text>
  <text x="674" y="199" fill="#86efac" font-size="8.4" font-weight="700" text-anchor="middle">PASS IEC 61000-4-2/4/5</text>

  <!-- Summary Bottom Left -->
  <rect x="18" y="138" width="340" height="94" rx="7" fill="#0f172a" stroke="#334155" stroke-width="1.2"/>
  <text x="30" y="158" fill="#38bdf8" font-size="9.5" font-weight="700">NGÂN SÁCH CÔNG SUẤT &amp; LỢI THẾ STACKUP 4L-B (3313):</text>
  <text x="30" y="176" fill="#e2e8f0" font-size="8.6">• Tổng tải đỉnh 3.3V ≈ 550 mA (1.82W) → dòng 24V chỉ ~86 mA (mát rượi!)</text>
  <text x="30" y="193" fill="#e2e8f0" font-size="8.6">• Prepreg H=0.10mm → RF 50Ω rộng 0.16mm khớp pad 0402, Crosstalk giảm 4×</text>
  <text x="30" y="210" fill="#4ade80" font-size="8.6">• Cả L2 và L3 đều là Solid GND → Return Path 100% nguyên vẹn cho mọi tín hiệu!</text>
</svg>`,
      floorplanSvgCaption: 'Hình 2: Bản đồ Floorplanning phân vùng 5 khu vực trên bo 85 × 60 mm — cách ly hoàn toàn Nguồn xung, Digital, Analog sạch, RF Ăng-ten & RS485 Cách ly.',
      floorplanSvg: `<svg viewBox="0 0 760 250" class="pcb-svg" role="img" aria-label="Bản đồ Floorplanning phân vùng PCB 85x60mm">
  <rect x="0" y="0" width="760" height="250" rx="12" fill="#0f172a"/>
  <text x="18" y="24" fill="#38bdf8" font-size="12" font-weight="700" font-family="sans-serif">BẢN ĐỒ FLOORPLANNING CHUẨN (85 × 60 mm · 4 LỚP): PHÂN VÙNG CHỐNG NHIỄU THEO HENRY OTT CH. 17</text>

  <!-- PCB Board Outline -->
  <rect x="28" y="38" width="520" height="196" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
  <!-- Mounting Holes -->
  <circle cx="44" cy="54" r="6" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="532" cy="54" r="6" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="44" cy="218" r="6" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="532" cy="218" r="6" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>

  <!-- Zone 1: Power Buck (Top Left) -->
  <rect x="58" y="48" width="152" height="82" rx="6" fill="#7f1d1d" fill-opacity="0.75" stroke="#f87171" stroke-dasharray="4 2"/>
  <text x="134" y="65" fill="#fecaca" font-size="9.2" font-weight="700" text-anchor="middle">KHU 1: NGUỒN 24V → BUCK</text>
  <text x="134" y="81" fill="#fff" font-size="8.4" text-anchor="middle">24V Jack → PTC → TVS → PMOS</text>
  <text x="134" y="96" fill="#fde68a" font-size="8.4" text-anchor="middle">TPS54302 + C_in sát chân (&lt;2mm)</text>
  <text x="134" y="111" fill="#fca5a5" font-size="8.1" text-anchor="middle">Cuộn cảm 10µH Shielded góc trái</text>

  <!-- Zone 2: Analog Quiet (Bottom Left) -->
  <rect x="58" y="138" width="152" height="84" rx="6" fill="#1e3a8a" fill-opacity="0.8" stroke="#60a5fa" stroke-dasharray="4 2"/>
  <text x="134" y="156" fill="#bae6fd" font-size="9.2" font-weight="700" text-anchor="middle">KHU 2: ANALOG SẠCH</text>
  <text x="134" y="172" fill="#fff" font-size="8.4" text-anchor="middle">LDO TPS7A20 + Shunt 10mΩ</text>
  <text x="134" y="187" fill="#7dd3fc" font-size="8.4" text-anchor="middle">INA226 Kelvin 4-Wire + C0G</text>
  <text x="134" y="203" fill="#bfdbfe" font-size="8.1" text-anchor="middle">Xa cuộn cảm &amp; dây số nhanh!</text>

  <!-- Zone 3: MCU Core (Center) -->
  <rect x="220" y="48" width="160" height="174" rx="6" fill="#1e293b" fill-opacity="0.88" stroke="#38bdf8"/>
  <text x="300" y="66" fill="#7dd3fc" font-size="9.5" font-weight="700" text-anchor="middle">KHU 3: MCU &amp; DIGITAL</text>
  <rect x="258" y="76" width="84" height="54" rx="4" fill="#0f172a" stroke="#60a5fa" stroke-width="1.5"/>
  <text x="300" y="99" fill="#fff" font-size="9" font-weight="700" text-anchor="middle">STM32F405</text>
  <text x="300" y="114" fill="#93c5fd" font-size="8" text-anchor="middle">LQFP64 + 100nF</text>
  <text x="300" y="146" fill="#fde68a" font-size="8.2" text-anchor="middle">XTAL 8MHz + Guard Ring (&lt;5mm)</text>
  <text x="300" y="162" fill="#cbd5e1" font-size="8.2" text-anchor="middle">SPI Flash + Rs=33Ω sát driver</text>
  <rect x="242" y="180" width="116" height="32" rx="4" fill="#0f172a" stroke="#22c55e"/>
  <text x="300" y="195" fill="#4ade80" font-size="8.2" font-weight="700" text-anchor="middle">USB-C (mép dưới)</text>
  <text x="300" y="207" fill="#bbf7d0" font-size="7.8" text-anchor="middle">TVS Flow-Through → 90Ω Diff</text>

  <!-- Zone 4: RF Top Right + Keepout -->
  <rect x="390" y="48" width="136" height="84" rx="6" fill="#312e81" fill-opacity="0.85" stroke="#a78bfa"/>
  <text x="458" y="64" fill="#ddd6fe" font-size="9" font-weight="700" text-anchor="middle">KHU 4: RF 2.4GHz</text>
  <text x="458" y="79" fill="#fff" font-size="8.2" text-anchor="middle">ESP32-C3 + 50Ω CPWG</text>
  <text x="458" y="93" fill="#fde68a" font-size="8" text-anchor="middle">π-Match + Via Fence 1.2mm</text>
  <rect x="466" y="100" width="54" height="26" rx="3" fill="#450a0a" stroke="#ef4444" stroke-dasharray="2 2"/>
  <text x="493" y="116" fill="#fca5a5" font-size="7.6" font-weight="700" text-anchor="middle">KEEPOUT</text>

  <!-- Zone 5: Isolated RS485 Bottom Right -->
  <rect x="390" y="140" width="136" height="82" rx="6" fill="#581c87" fill-opacity="0.85" stroke="#e879f9"/>
  <line x1="432" y1="142" x2="432" y2="220" stroke="#f43f5e" stroke-width="3" stroke-dasharray="4 2"/>
  <text x="478" y="158" fill="#f5d0fe" font-size="8.8" font-weight="700" text-anchor="middle">KHU 5: RS485</text>
  <text x="478" y="174" fill="#fff" font-size="8" text-anchor="middle">ADM2483 (vắt rãnh)</text>
  <text x="478" y="189" fill="#fde68a" font-size="8" text-anchor="middle">SM712 TVS + 120Ω</text>
  <text x="478" y="205" fill="#fca5a5" font-size="7.8" text-anchor="middle">Rãnh Slot 2mm!</text>

  <!-- Legend / Checklist Right -->
  <rect x="562" y="38" width="182" height="196" rx="8" fill="#1e293b" stroke="#334155"/>
  <text x="574" y="58" fill="#4ade80" font-size="9.5" font-weight="700">✓ 5 LUẬT ĐÃ ÁP DỤNG:</text>
  <text x="574" y="78" fill="#e2e8f0" font-size="8.4">1. Mọi tụ MLCC cách mép</text>
  <text x="574" y="91" fill="#e2e8f0" font-size="8.4">   V-Cut ≥ 4 mm (chống nứt)</text>
  <text x="574" y="110" fill="#e2e8f0" font-size="8.4">2. 3 Fiducial đối xứng Ø1mm</text>
  <text x="574" y="123" fill="#e2e8f0" font-size="8.4">   + Via Stitching quanh viền</text>
  <text x="574" y="142" fill="#e2e8f0" font-size="8.4">3. Rãnh cắt 2mm cô lập</text>
  <text x="574" y="155" fill="#e2e8f0" font-size="8.4">   tuyệt đối GND_ISO RS485</text>
  <text x="574" y="174" fill="#e2e8f0" font-size="8.4">4. Antenna góc phải thoáng</text>
  <text x="574" y="187" fill="#e2e8f0" font-size="8.4">   4 lớp Keepout sạch 100%</text>
  <text x="574" y="206" fill="#fde68a" font-size="8.4">5. Jumper 0Ω tách 3.3V để</text>
  <text x="574" y="219" fill="#fde68a" font-size="8.4">   Bring-up an toàn từng khối!</text>
</svg>`,
      bomTable: {
        headers: ['Khối', 'Mã linh kiện chuẩn', 'Vỏ / Spec sống còn', 'Lý do kỹ thuật (Nguồn chuẩn)'],
        rows: [
          ['Bảo vệ 24V', '`SMBJ28A` + PTC `1.1A/60V`', 'SMB / 1812', 'Kẹp xung Surge 24V công nghiệp; PTC đặt TRƯỚC TVS để ngắt khi quá áp kéo dài'],
          ['Chống ngược', '`SI2301` / `AO3401` + Zener `12V`', 'SOT-23 / SO-8', 'Bảo vệ V_GS < 20V của P-MOSFET ở 24V; tổn hao siêu thấp so với Diode'],
          ['IC Buck 3.3V', '`TPS54302` (28V/3A) hoặc `LMR33630`', 'SOT-23-6 / SO-8', 'Tích hợp Synchronous FET, dễ bố trí Hot Loop < 5 mm² (`TI SNVA021`)'],
          ['Cuộn cảm Buck', '`10 µH` Molded Shielded (Wurth/TDK)', '`I_sat ≥ 5 A`, `I_rms ≥ 4 A`', 'Lõi kín chống bức xạ từ trường sang Analog/RF; tránh bão hòa đỉnh dòng'],
          ['Tụ Input Buck', '`10 µF / 50V X7R` + `100 nF / 50V X7R`', '`1206` + `0603`', 'Chọn 50V vỏ 1206 để ở 24V vẫn giữ > 60% dung lượng thật (*Murata DC Bias*)'],
          ['LDO Analog', '`TPS7A2030` (3.0V Low-Noise)', 'SOT-23-5', 'PSRR cao dập ripple 500 kHz của Buck trước khi cấp `VDDA / INA226`'],
          ['Đo dòng Kelvin', '`INA226` + Shunt `10 mΩ 1% 2W`', 'MSOP-10 / `2512` 4-Pad', 'Tách riêng đường Force & Sense ngay tại Pad, tránh sai số +40% từ đồng PCB'],
          ['Tụ Lọc & XTAL', '`15 pF` & `220 pF` **Class I `C0G/NP0`**', '`0402 / 0603 ±5%`', '0% DC Bias, ±30 ppm/°C — bắt buộc cho thạch anh `AN2867` & Charge Bucket `AN-1142`'],
          ['USB ESD', '`USBLC6-2SC6` (Flow-Through)', 'SOT-23-6 (`C_io < 3 pF`)', 'Đi dây thẳng qua chân TVS (`L2 = 0`) giảm gai xung ESD 8 kV xuống < 35 V (`TI SLVA680`)'],
          ['RF Matching', 'Tụ `GJM0402 C0G ±0.05pF` + Cuộn High-Q', '`0402` (`SRF ≥ 5 GHz`)', 'Tối thiểu tổn hao 2.4 GHz; chừa sẵn 3 pad `π-Network` (`0Ω` + 2 `DNP`) tune VNA'],
          ['RS485 Cách ly', '`ADM2483` / `ISO1410` + `SM712` TVS', 'SOIC-16W (`Creepage ≥ 8mm`)', 'Cách ly 2.5 kVrms cắt vòng đất nhà xưởng; `SM712` chuyên bảo vệ áp bất đối xứng −7V/+12V']
        ]
      },
      steps7: [
        '**Bước 1 (Chốt Stackup & Impedance):** Khai báo `JLC04161H-3313` (`L1: Sig+PWR`, `L2: Solid GND`, `L3: Solid GND`, `L4: Sig+PWR`) ngay trong Constraint Manager; khóa bề rộng `50 Ω CPWG = 0.16 mm` (khe `0.15 mm`) và `90 Ω USB = 0.13 / 0.15 mm`.',
        '**Bước 2 (Schematic & ERC 0 lỗi):** Chia 5 Hierarchical Sheets (`Power`, `MCU`, `Analog`, `RF`, `RS485_ISO`), đặt Jumper `0 Ω` tách nhánh `3.3V` để Bring-up cô lập từng khối, chạy ERC đạt 0 lỗi.',
        '**Bước 3 (Kiểm chứng Footprint IPC-7351 + ENIG):** Kiểm tra QFN ESP32-C3 (`pad ≤ 0.28 mm`, Paste Thermal Pad 60% Windowpane, 9 Thermal Via tented/VIPPO) và Shunt 4-Pad Kelvin.',
        '**Bước 4 (Floorplanning 5 Khu vực):** Đặt cố định 4 lỗ vít, cổng 24V/USB/RS485, Ăng-ten góc trên phải (Keepout sạch 4 lớp), đặt Buck góc trên trái, Analog góc dưới trái xa nguồn xung.',
        '**Bước 5 (Đi dây Theo Thứ tự Ưu tiên):** (1) Hot Loop Buck & SW ngắn nhất → (2) Thạch anh 8 MHz + Guard Ring → (3) RF 50 Ω + Via Fence `1.2 mm` → (4) USB 90 Ω + Flow-Through TVS → (5) Kelvin 4-Wire Analog → (6) SPI/I2C/GPIO + Return Via khi nhảy L1↔L4.',
        '**Bước 6 (DFM & Hồ sơ Xưởng):** Cắm Via Stitching quanh viền bo bước `6 mm`, kiểm tra MLCC cách mép V-Cut `≥ 4 mm`, thêm 3 điểm Fiducial, xuất **Gerber X2 + Excellon (PTH/NPTH) + `IPC-D-356A` + BOM/CPL** và soát kỹ 3D Assembly.',
        '**Bước 7 (Bring-up 4 Bước):** Đo nguội từng rail → Mở jumper `0 Ω`, cấp Bench PSU `24V / I_limit = 50 mA` kiểm tra `3.3V` & Ripple bằng Ground Spring → Đóng jumper nuôi STM32/ESP32 → Nạp Self-Test (`SWD` → `I2C INA226` → `RS485 Loopback` → `VNA tune RF` trong vỏ nhựa!).'
      ]
    };
  }

  // +24 Câu Quiz Tình huống PCB / Stackup / EMI / RF mới (140 -> 164 Quiz!)
  const extraPcbQuizzes = [
    { id: 'q141', stage: 'E3', q: 'Theo chuẩn hiện đại IPC-2152 (thay thế IPC-2221), khi một đường dây nguồn chạy trên bo 4 lớp có mặt phẳng GND nằm cách < 0.5 mm, khả năng chịu dòng thay đổi thế nào?', opts: ['Giảm đi 50% vì bị nhiễu cảm ứng', 'Tăng khoảng 40%–100% nhờ mặt phẳng đồng đóng vai trò tản nhiệt cực tốt', 'Không thay đổi chút nào', 'Chỉ áp dụng cho đồng 2 oz'], ans: 1, exp: 'IPC-2152 chứng minh mặt phẳng đồng lân cận (< 0.5 mm) hút và tản nhiệt dọc theo dây rất mạnh, giúp tăng ampacity đáng kể so với mô hình dây cô lập của IPC-2221 cũ.' },
    { id: 'q142', stage: 'E3', q: 'Đường nguồn 3.3V / 3A dài 80 mm rộng 0.9 mm (1 oz) không bị nóng quá ΔT = 10°C theo IPC-2152, nhưng tại sao vẫn KHÔNG đạt yêu cầu cho MCU?', opts: ['Vì điện áp sụt IR Drop lên tới ~144 mV (> 4% đường 3.3V)', 'Vì không đi qua được lỗ Via', 'Vì trở kháng đạt 50 Ω', 'Vì vượt ngưỡng điện áp đánh thủng'], ans: 0, exp: 'Với nguồn áp thấp 1.8V–3.3V, giới hạn sụt áp IR Drop luôn khắt khe hơn tiêu chí tăng nhiệt — cần đổ Polygon rộng ≥ 4 mm hoặc dùng Power Plane.' },
    { id: 'q143', stage: 'E3', q: 'Đối với nguồn điện lưới 230 VAC (325 V đỉnh), tại sao KHÔNG ĐƯỢC dựa vào lớp phủ mực xanh Solder Mask để giảm khoảng cách cách ly giữa Sơ cấp và Thứ cấp?', opts: ['Vì mực xanh dẫn điện ở 50 Hz', 'Vì Solder Mask có thể trầy xước hoặc có lỗ kim, không được chứng nhận là cách điện an toàn theo IEC 62368-1', 'Vì mực xanh làm tăng trở kháng 50 Ω', 'Vì xưởng không phủ mực lên dây to'], ans: 1, exp: 'Tiêu chuẩn an toàn sản phẩm IEC 62368-1 không công nhận Solder Mask là lớp cách điện tăng cường; phải giữ khoảng cách đồng trần (≥ 6.4 mm Reinforced) hoặc khoét rãnh khí Routing Slot.' },
    { id: 'q144', stage: 'E3', q: 'Sự khác biệt quan trọng nhất giữa chuẩn gia công PCB IPC-6012 Class 2 và Class 3 đối với lỗ Via / Annular Ring là gì?', opts: ['Class 3 dùng nhựa giấy FR-2', 'Class 3 cấm tuyệt đối khoan lệch vỡ mép (0° breakout) và yêu cầu mạ đồng thành lỗ trung bình ≥ 25 µm', 'Class 2 không cần khoan lỗ', 'Class 3 chỉ cho phép bo 2 lớp'], ans: 1, exp: 'IPC-6012 Class 2 cho phép lệch lỗ breakout 90° (mạ lỗ ≥ 20 µm), trong khi Class 3 (y tế/ô tô/hàng không) cấm tuyệt đối breakout và đòi mạ lỗ ≥ 25 µm + Annular Ring tối thiểu.' },
    { id: 'q145', stage: 'E3', q: 'Theo TI SLUA271, lý do nên chọn Pad kiểu NSMD (Non-Solder Mask Defined) thay vì SMD cho chân QFN 0.5 mm pitch là gì?', opts: ['Vì NSMD rẻ hơn 10 lần', 'Vì dung sai khắc đồng chính xác hơn mực xanh và thiếc bám ôm trọn cả 3 mặt cạnh đồng chắc hơn', 'Vì NSMD không cần lớp kem hàn', 'Vì NSMD giảm độ dày bo'], ans: 1, exp: 'NSMD tận dụng độ chính xác cao của quá trình ăn mòn đồng và cho phép thiếc hàn bám cả vách đứng của pad đồng, tăng độ bền cơ-nhiệt.' },
    { id: 'q146', stage: 'E3', q: 'Khi thiết kế Stencil hàn cho chân QFN bước 0.5 mm theo chuẩn IPC-7525, tỷ số Area Ratio tối thiểu để kem hàn thoát sạch khỏi lưới thép là bao nhiêu?', opts: ['≥ 0.25', '≥ 0.40', '≥ 0.66 (và Aspect Ratio ≥ 1.5)', '≥ 2.50'], ans: 2, exp: 'IPC-7525 quy định Area Ratio = (L×W) / [2(L+W)×T_stencil] ≥ 0.66 để lực dính vào Pad PCB thắng lực ma sát thành lỗ Stencil.' },
    { id: 'q147', stage: 'E3', q: 'Tại sao bo có chip QFN/BGA bước chân ≤ 0.5 mm được khuyến nghị chọn lớp hoàn thiện ENIG (IPC-4552B) thay vì HASL?', opts: ['Vì ENIG dày hơn 50 µm', 'Vì HASL tạo bề mặt vồng thiếc không phẳng (> 28 µm) dễ làm nghiêng chip gây hở/chập chân, còn ENIG phẳng tuyệt đối', 'Vì HASL không hàn được bằng chì', 'Vì ENIG dẫn điện cao hơn đồng'], ans: 1, exp: 'Hiệu ứng vồng thiếc (crowning) của HASL làm mất độ đồng phẳng trên pad mịn ≤ 0.5 mm; ENIG (Ni 3–6 µm + Au 0.04–0.10 µm) phẳng tuyệt đối.' },
    { id: 'q148', stage: 'E3', q: 'Theo Eric Bogatin, ghép song song bừa bãi 3 trị số MLCC Low-ESR cách xa nhau (ví dụ 10 µF + 100 nF + 1 nF) có thể gây ra hiện tượng tiêu cực nào?', opts: ['Tăng độ dày PCB', 'Tạo đỉnh cộng hưởng song song (Anti-Resonance Peak) có trở kháng PDN vọt cao giữa các tần số SRF', 'Làm tụ mất tính phân cực', 'Làm tăng dòng rò DC lên 1 A'], ans: 1, exp: 'Tại vùng tần số mà tụ lớn mang tính cảm kháng còn tụ nhỏ mang tính dung kháng, chúng tạo mạch cộng hưởng song song LC có đỉnh trở kháng vọt lên.' },
    { id: 'q149', stage: 'E3', q: 'Theo STMicroelectronics AN2867, hai tụ tải C1, C2 cho thạch anh HSE 8 MHz có C_L = 12 pF và C_stray = 4 pF nên chọn trị số và loại gốm nào?', opts: ['100 nF gốm X7R', '15 pF hoặc 18 pF gốm Class I C0G/NP0 ±5%', '47 pF gốm Y5V', '4.7 µF tụ Tantalum'], ans: 1, exp: 'C1 = C2 = 2 × (C_L − C_stray) = 2 × (12 − 4) = 16 pF → chọn 15 pF hoặc 18 pF chuẩn C0G/NP0 để không bị trôi tần số theo nhiệt và điện áp.' },
    { id: 'q150', stage: 'E3', q: 'Trong phương trình điện áp kẹp ESD của TI SLVA680: V_ESD = V_br + I·R_dyn + (L2 + L3)·(dI/dt), với xung 8 kV (dI/dt = 40 A/ns), một nhánh rẽ chữ T (L2 = 2 nH) làm tăng gai áp đánh vào IC thêm bao nhiêu?', opts: ['+2 V', '+8 V', '+40 V', '+80 V'], ans: 3, exp: '2 nH × 40 A/ns = +80 V! Do đó TI SLVA680 bắt buộc đi dây Flow-Through thẳng qua chân TVS để L2 = 0 và dùng nhiều Via GND lớn để hạ L3 xuống tối thiểu.' },
    { id: 'q151', stage: 'E3', q: 'Theo Henry W. Ott, ở tần số 100 MHz, khoảng bao nhiêu dòng Common-Mode chạy thoát ra 1 sợi cáp USB dài 1 mét là đã đủ TRƯỢT chuẩn bức xạ FCC Class B?', opts: ['500 mA', '50 mA', 'Chỉ khoảng 5 µA (nhỏ hơn hàng nghìn lần dòng vi sai trên PCB!)', '2 A'], ans: 2, exp: 'Dây cáp dài 1 m là ăng-ten lưỡng cực cực hiệu quả ở 100 MHz: chỉ ~5 µA dòng Common-Mode đã vượt ngưỡng 100 µV/m @ 3m của FCC Class B.' },
    { id: 'q152', stage: 'E3', q: 'Theo Analog Devices MT-031, trên bo mạch Mixed-Signal có 1 chip ADC 16-bit, cách xử lý mặt đất đúng chuẩn nhất cho 95% trường hợp là gì?', opts: ['Cắt xẻ mặt phẳng GND thành 2 nửa tách rời AGND và DGND rồi cho dây SPI chạy vắt ngang khe cắt', 'Dùng MỘT mặt phẳng Solid GND liền mạch, phân vùng vật lý linh kiện Analog/Digital riêng và nối cả AGND & DGND xuống mặt phẳng tại bụng chip', 'Nối AGND qua điện trở 100 Ω xuống đất', 'Không nối chân DGND để tránh nhiễu'], ans: 1, exp: 'MT-031 chỉ rõ cắt khe GND dưới dây tín hiệu số sẽ tạo ăng-ten khe và lệch áp > 300 mV gây hỏng/latch-up ADC; 1 mặt Solid GND + phân vùng linh kiện là chuẩn vàng.' },
    { id: 'q153', stage: 'E3', q: 'Khi đo dòng 10 A qua điện trở Shunt 10 mΩ, tại sao đấu sai 2 dây dính thêm 4 mΩ đồng PCB lại cực kỳ nguy hiểm?', opts: ['Chỉ sai số 0.1%', 'Gây sai số đo lên tới +40% và trôi mạnh theo nhiệt độ do đồng có TCR +3930 ppm/°C', 'Làm hỏng nguồn 24 V', 'Làm mất tín hiệu I2C'], ans: 1, exp: '4 mΩ / 10 mΩ = +40% sai số! Phải tách đường Force (mép ngoài) và Sense (mép trong) theo chuẩn Kelvin 4 dây.' },
    { id: 'q154', stage: 'E3', q: 'Trong mạch cảm biến trở kháng cực cao (pH, Photodiode > 10 MΩ), vòng chắn Guard Ring bao quanh nút đo phải được nối vào đâu?', opts: ['Luôn nối thẳng xuống GND', 'Nối vào điểm có điện thế ĐẲNG THẾ với nút đo (ví dụ ngõ ra đệm/IN− Op-Amp) để chênh áp bằng 0V triệt tiêu dòng rò bề mặt', 'Để thả nổi không nối đâu cả', 'Nối lên +3.3V'], ans: 1, exp: 'Vì I_leak = ΔV / R_surface, nối Guard Ring về điểm đệm cùng điện thế với nút đo làm ΔV = 0 → dòng rò bằng 0!' },
    { id: 'q155', stage: 'E3', q: 'Bộ lọc RC Charge Bucket đặt ngay sát chân AIN của ADC SAR (ADI AN-1142) nên dùng loại tụ nào để tránh méo phi tuyến THD?', opts: ['Tụ gốm X7R hoặc Y5V', 'Tụ gốm Class I C0G/NP0 (điện dung không đổi theo điện áp tín hiệu)', 'Tụ hóa nhôm 100 µF', 'Tụ Tantalum'], ans: 1, exp: 'Tụ Class II X7R có điện dung thay đổi theo điện áp tín hiệu xoay chiều (hiệu ứng DC Bias động) gây méo hài THD nặng; bắt buộc dùng C0G/NP0.' },
    { id: 'q156', stage: 'E3', q: 'Khi lắp bo PCB có ăng-ten 2.4 GHz vào vỏ hộp nhựa ABS kín, tần số cộng hưởng của ăng-ten thường thay đổi như thế nào (Infineon AN91445)?', opts: ['Không đổi vì nhựa không dẫn điện', 'Tăng vọt lên 3.0 GHz', 'Bị kéo tụt xuống thấp hơn khoảng 100–200 MHz (Detuning) nên bắt buộc phải đo chỉnh VNA trong vỏ thật', 'Biến mất hoàn toàn'], ans: 2, exp: 'Nhựa ABS có ε_r ≈ 3 làm tăng hằng số điện môi hiệu dụng gần ăng-ten, kéo tần số cộng hưởng tụt xuống 100–200 MHz.' },
    { id: 'q157', stage: 'E3', q: 'Với ăng-ten 2.4 GHz (bước sóng trong FR-4 λ_g ≈ 67 mm), khoảng cách bước Via Fence dọc hai bên đường CPWG 50 Ω nên đặt tối đa bao nhiêu?', opts: ['15–20 mm', '≤ λ_g / 20 (≈ 3.3 mm, thực tế chọn 1.0–1.5 mm)', '50 mm', 'Chỉ cần 1 Via ở đầu và 1 Via ở cuối'], ans: 1, exp: 'Bước Via ≤ λ_g/20 (thực tế 1.0–1.5 mm) ngăn cộng hưởng khoang ký sinh giữa lớp Top GND và L2 Solid GND dọc đường RF.' },
    { id: 'q158', stage: 'E3', q: 'Thông số nào của tín hiệu số quyết định đường dây PCB có phải xử lý như đường truyền (Transmission Line) hay không?', opts: ['Tần số xung nhịp f_clk (ví dụ 1 MHz hay 10 MHz)', 'Thời gian tăng/giảm sườn xung t_r (Rise Time → f_knee = 0.5 / t_r)', 'Màu mực phủ PCB', 'Số lượng chân của MCU'], ans: 1, exp: 'Theo Howard Johnson & Eric Bogatin, sườn xung t_r mới quyết định băng thông năng lượng cao tần f_knee = 0.5/t_r và chiều dài tới hạn L_crit = t_r / (6·t_pd).' },
    { id: 'q159', stage: 'E3', q: 'Theo Eric Bogatin, yếu tố hình học thực sự quyết định cường độ Crosstalk giữa 2 đường dây song song trên PCB là gì?', opts: ['Chỉ phụ thuộc chiều rộng dây W', 'Tỷ số khoảng cách giữa 2 dây chia cho chiều cao đến mặt GND (Luật 3H: Crosstalk ∝ 1 / [1 + (D/H)²])', 'Độ dày chữ in lụa', 'Đường kính lỗ bắt vít'], ans: 1, exp: 'Hạ chiều cao điện môi H xuống 0.1 mm trên bo 4 lớp làm giảm Crosstalk mạnh hơn rất nhiều so với kéo dây xa trên bo 2 lớp H = 1.6 mm.' },
    { id: 'q160', stage: 'E3', q: 'Hiệu ứng Sợi Thủy tinh (Fiber Weave Effect — TI SPRAAR7) gây lỗi gì trên cặp vi sai tốc độ cao (> 1 Gbps) và cách khắc phục?', opts: ['Gây đứt dây đồng; khắc phục bằng đồng 2 oz', 'Gây lệch pha ngẫu nhiên giữa D+ và D− do sợi kính (ε_r≈6) và nhựa epoxy (ε_r≈3); khắc phục bằng đi dây xiên ~10° hoặc vải kính Spread Glass (1067/3313)', 'Làm nóng tụ Bulk', 'Chỉ xảy ra ở tần số 50 Hz'], ans: 1, exp: 'Đi dây xiên góc ~10° hoặc dùng Spread Glass đảm bảo cả hai nhánh D+/D− nhìn thấy hằng số điện môi trung bình giống hệt nhau.' },
    { id: 'q161', stage: 'E3', q: 'Vì sao trên bo 4 lớp 1.6 mm tiêu chuẩn (JLC04161H), cấu trúc 4L-B (Sig+PWR / GND / GND / Sig+PWR) của Rick Hartley thường vượt trội về EMC hơn kiểu cổ điển Sig/GND/PWR/Sig?', opts: ['Vì 4L-B chỉ cần 1 mặt đồng', 'Vì lõi Core L2–L3 dày ~1.1 mm tạo điện dung phẳng quá nhỏ (~3.6 pF/cm²), còn 4L-B cho cả L1 và L4 bám sát Solid GND + chuyển lớp dễ bằng 1 Return Via', 'Vì 4L-B không cần tụ Decoupling', 'Vì 4L-B rẻ bằng một nửa bo 2 lớp'], ans: 1, exp: 'Điện dung liên phẳng chỉ đáng kể khi d ≤ 0.1 mm (ở bo 6–8 lớp); trên 4L 1.6 mm, hai mặt GND L2 & L3 khâu chặt nhau cho EMC sạch nhất.' },
    { id: 'q162', stage: 'E3', q: 'Trên bo 8 lớp dày 1.6 mm tốc độ đa Gbps (PCIe/USB 3.x), đi tín hiệu từ L1 xuống lớp L6 thay vì lớp L3 có lợi ích gì đối với Via Stub?', opts: ['Làm giảm số lượng lớp bo', 'Giảm chiều dài đoạn ống Via thừa (Via Stub) từ ~1.3 mm xuống còn ~0.35 mm, đẩy tần số cộng hưởng f_stub lên > 100 GHz ngoài băng tần tín hiệu', 'Tăng gấp đôi trở kháng lên 200 Ω', 'Không cần Return Via'], ans: 1, exp: 'f_stub = c / (4 · L_stub · √ε_r) — đoạn Stub càng ngắn thì tần số cắt cộng hưởng càng cao, tránh làm méo biểu đồ mắt.' },
    { id: 'q163', stage: 'E3', q: 'Để tránh lỗi nứt gốm MLCC (Flex Cracking — Murata) gây chập cứng nguồn khi bẻ tách bo khỏi Panel V-Cut, bạn phải làm gì?', opts: ['Đặt tụ MLCC sát mép V-Cut < 1 mm để dễ kiểm tra', 'Đặt tụ MLCC cách rãnh V-Cut ≥ 3–5 mm và xoay thân tụ VUÔNG GÓC với đường rãnh bẻ (hoặc cắt bằng máy Router)', 'Đổi sang hàn tay bằng nhiệt độ 400°C', 'Bỏ bớt tụ lọc nguồn'], ans: 1, exp: 'Lực uốn dọc theo rãnh V-Cut xé nứt tụ gốm đặt gần và song song mép bẻ; dời vào ≥ 4 mm + xoay vuông góc triệt tiêu gần như hoàn toàn lỗi Flex Cracking.' },
    { id: 'q164', stage: 'E3', q: 'Tại sao hồ sơ xuất xưởng chuyên nghiệp nên đính kèm file Netlist chuẩn `IPC-D-356A` bên cạnh bộ Gerber?', opts: ['Để máy in lụa in đẹp hơn', 'Để máy kiểm tra điện Flying Probe / E-Test của nhà máy đối chiếu độc lập 100% mạch trần với Netlist thiết kế gốc, phát hiện mọi lỗi đứt/chập do CAM', 'Để giảm giá linh kiện BOM', 'Để thay thế file khoan Excellon'], ans: 1, exp: 'IPC-D-356A chứa tọa độ và tên Net gốc của mọi Pad/Via, giúp xưởng phát hiện cả những lỗi do quá trình chuyển đổi file Gerber.' }
  ];

  if (window.LexiApp.EMBEDDED_DATA && Array.isArray(window.LexiApp.EMBEDDED_DATA.quizBank)) {
    const qExist = new Set(window.LexiApp.EMBEDDED_DATA.quizBank.map((q) => q.id));
    extraPcbQuizzes.forEach((q) => {
      if (!qExist.has(q.id)) {
        window.LexiApp.EMBEDDED_DATA.quizBank.push(q);
        qExist.add(q.id);
      }
    });
  }

  // +15 Câu Phỏng vấn Hardware / PCB Senior (70 -> 85 câu!)
  const extraInterviews = [
    { id: 'iv-71', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Giải thích tại sao cùng một tụ gốm 10 µF / 10V vỏ 0402 X5R lại làm mạch Buck 5V bị mất ổn định, trong khi 10 µF / 25V vỏ 1206 X7R chạy cực êm?', answer: 'Do hiệu ứng **DC Bias** của gốm sắt điện Class II (Barium Titanate): cường độ điện trường trong lớp điện môi mỏng của vỏ `0402 / 10V` ở `5V DC` khóa chặt các lưỡng cực khiến dung lượng thật tụt mất `70–80%` (chỉ còn `~2 µF`!), làm dịch tần số cắt LC và mất biên độ pha (Phase Margin) vòng hồi tiếp Buck. Bản `1206 / 25V X7R` có lớp điện môi dày hơn nên giữ được `> 75%` dung lượng thật (kiểm chứng trên *Murata SimSurfing*).', followUp: 'Khi nào BẮT BUỘC phải dùng tụ C0G/NP0 thay vì X7R?' },
    { id: 'iv-72', cat: 'PCB & EMC Senior', level: 'Senior', stage: 'E3', q: 'Phân biệt chính xác Vòng Nóng (Input Hot Loop) và Vòng Đầu ra của Buck Converter theo TI SNVA021. Cách giảm đỉnh Ringing 150 MHz trên nút SW mà không cần làm lại toàn bộ mạch?', answer: 'Vòng đầu vào (`C_in → Q_HS → Q_LS → GND C_in`) mang xung dòng vuông gián đoạn có `dI/dt` cực lớn — đây là **Hot Loop** sinh gai áp `V = L_loop · dI/dt` và cộng hưởng `100–300 MHz` với `C_oss` MOSFET (còn vòng cuộn cảm đầu ra mang dòng tam giác liên tục nên êm hơn nhiều). Khi đã có bo thật bị Ringing mạnh, có 2 cách dập nhanh trên mạch: (1) Gắn điện trở **`R_boot = 2.2–10 Ω`** nối tiếp tụ Bootstrap để làm dịu sườn đóng High-Side FET, và (2) Tính gắn mạch **`RC Snubber`** từ nút `SW` xuống `PGND` hấp thụ năng lượng cộng hưởng.', followUp: 'Tại sao mở rộng vùng đồng nút SW "cho mát" lại là sai lầm EMI?' },
    { id: 'iv-73', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Datasheet chip ADC ghi rõ chân AGND và DGND. Bạn có cắt đôi mặt phẳng GND trên PCB 4 lớp không? Giải thích theo Analog Devices MT-031.', answer: '**KHÔNG cắt đôi mặt phẳng GND** trong 95% trường hợp! Theo **ADI MT-031**, nhãn `AGND/DGND` chỉ mô tả 2 đường bond-wire nội bộ bên trong silicon chip. Nếu cắt khe mặt GND trên PCB rồi đi dây SPI/CLK vắt ngang khe, dòng hồi lưu bị ép chạy vòng xa biến khe cắt thành **ăng-ten khe phát nhiễu** và tạo chênh áp `> 300 mV` giữa 2 chân GND làm latch-up/hỏng ADC. Giải pháp chuẩn: giữ **1 mặt phẳng Solid GND liền mạch**, phân vùng vật lý linh kiện Analog & Digital riêng biệt hai bên, và nối cả `AGND` lẫn `DGND` xuống thẳng mặt phẳng ngay tại bụng chip.', followUp: 'Trường hợp nào duy nhất bạn BẮT BUỘC phải cắt rãnh tách hoàn toàn 2 mặt đất?' },
    { id: 'iv-74', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Phân tích phương trình kẹp xung ESD của TI SLVA680. Tại sao cùng 1 con TVS USB tốt nhưng bo A chết ngay ở 4 kV còn bo B sống khỏe qua ±15 kV Air?', answer: 'Theo **TI SLVA680**, điện áp đánh vào IC là `V_ESD = V_br + I_ESD · R_dyn + (L2 + L3) · (dI/dt)`. Ở xung `8 kV` (`IEC 61000-4-2`), `dI/dt ≈ 40 A/ns`! Nếu bo A vẽ nhánh rẽ chữ T nối sang TVS (`L2 = 2 nH`) và kéo dây đất dài (`L3 = 3 nH`), hạng tử `(L2+L3)·dI/dt` cộng thêm tới **`+200 V`** đánh nổ chân IC! Bo B đi dây **Flow-Through thẳng qua chân TVS (`L2 = 0`)**, đặt TVS sát Connector (`L4 ≫ L1`), và cắm 3–4 Via GND lớn ngay sát Pad GND TVS (`L3 < 0.5 nH`) nên áp kẹp chỉ còn `~35 V`.', followUp: 'Tại sao không được đi dây chưa bảo vệ chạy song song đoạn giữa Connector và TVS?' },
    { id: 'iv-75', cat: 'PCB & EMC Senior', level: 'Senior', stage: 'E3', q: 'So sánh IPC-2221 và IPC-2152 khi tính độ rộng dây nguồn, và khi nào tiêu chí sụt áp IR Drop quan trọng hơn độ tăng nhiệt ΔT?', answer: '`IPC-2221` dựa trên dữ liệu năm 1954 cho dây đứng cô lập, đánh giá sai gấp đôi độ chịu dòng lớp trong. **`IPC-2152`** là chuẩn hiện đại có tính đến hiệu ứng tản nhiệt của **mặt phẳng đồng (Plane) nằm cách dây `< 0.5 mm`** (giúp tăng dòng chịu đựng `+40–100%`). Tuy nhiên ở đường nguồn áp thấp (`1.2V / 1.8V / 3.3V`) dòng lớn và dây dài, dây đạt nhiệt độ theo IPC-2152 vẫn có thể sụt áp `100–200 mV` (`> 5%` áp nguồn!) → bắt buộc kiểm tra **IR Drop** (`R = 0.49 mΩ/sq × L/W`) và mở rộng thành Polygon/Plane.', followUp: 'Tại sao không được tin dùng IPC-2221B cho chứng nhận an toàn điện lưới 230 VAC?' },
    { id: 'iv-76', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Trình bày các nguyên nhân gây lỗi nổi chip (Floating QFN), rỗng khí (Voiding) và bia mộ (Tombstoning) trong lò Reflow & cách thiết kế Footprint khắc phục.', answer: '**(1) Floating QFN & Voiding:** Do mở 100% kem hàn trên Exposed Thermal Pad khiến lượng thiếc quá dày nâng bổng chip và nhốt khí flux → khắc phục theo **TI SLUA271** bằng chia lưới **Windowpane Paste 50–70%**, dùng hoàn thiện phẳng **ENIG (`IPC-4552B`)** thay vì HASL vồng, và dùng Via Tenting/VIPPO chống hút thiếc (*Solder Wicking*). **(2) Tombstoning (`0402/0603`):** Do 2 đầu Pad mất cân bằng nhiệt (1 đầu dây mảnh, 1 đầu đổ thẳng vào Plane đặc không có Thermal Relief) → dùng **Thermal Relief** đối xứng 2 đầu Pad.', followUp: 'Công thức kiểm tra Area Ratio của Stencil theo IPC-7525 là gì?' },
    { id: 'iv-77', cat: 'PCB & EMC Senior', level: 'Senior', stage: 'E3', q: 'Tại sao bo 4 lớp 1.6 mm xếp kiểu `Sig+PWR / GND / GND / Sig+PWR` (Rick Hartley) lại sạch EMI hơn kiểu truyền thống `Sig / GND / PWR / Sig`?', answer: 'Ở bo 4 lớp dày `1.6 mm`, lõi Core giữa `L2` và `L3` dày tới `~1.1 mm`, nên cặp `L2(GND)–L3(PWR)` ở kiểu cũ chỉ tạo điện dung liên phẳng `~3.6 pF/cm²` (quá nhỏ, gần như vô tác dụng lọc cao tần!), trong khi lớp đáy `L4` lại bám mặt `PWR` bị cắt mảnh và thiếu Return Path tốt. Kiểu **Rick Hartley** đặt **2 mặt Solid GND ở L2 và L3**: cả `L1` lẫn `L4` đều bám sát GND cách chỉ `0.1–0.2 mm`, và mọi đường tín hiệu nhảy `L1 ↔ L4` chỉ cần cắm 1 **Return Via GND** sát bên là khép kín vòng hồi lưu sạch tuyệt đối!', followUp: 'Khi nào cặp mặt phẳng PWR–GND mới thực sự phát huy tác dụng tụ lọc PDN trên 100 MHz?' },
    { id: 'iv-78', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Giải thích định luật vật lý "Năng lượng điện từ truyền trong lớp điện môi chứ không phải trong lõi đồng" và ý nghĩa thực tiễn khi thiết kế PCB?', answer: 'Electron trong đồng chỉ trôi chậm vài mm/giây, còn năng lượng tín hiệu lan truyền ở tốc độ ~150–165 mm/ns theo **Poynting Vector `S = E × H`** nằm gọn trong **khe điện môi giữa dây đồng và mặt phẳng tham chiếu GND**. Hệ quả thực tiễn: **(1)** Thu mỏng khoảng cách `H` tới mặt GND (từ `1.6 mm` ở 2L xuống `0.1–0.2 mm` ở 4L) khóa chặt trường điện từ, giảm mạnh EMI và Crosstalk theo **Luật 3H**; **(2)** Tuyệt đối không cắt rãnh trên mặt GND vì sẽ phá vỡ ống dẫn sóng điện môi của tín hiệu!', followUp: 'Giải thích vì sao "Luật 3H" chính xác hơn "Luật 3W" khi chống Crosstalk?' },
    { id: 'iv-79', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Một bo ESP32 tự thiết kế bắt Wi-Fi rất kém trong vỏ nhựa dù trên bàn đo trần S11 = −16 dB. Bạn chẩn đoán và xử lý thế nào?', answer: 'Vỏ nhựa ABS/PC có hằng số điện môi `ε_r ≈ 2.8–3.2` nằm trong vùng trường gần của ăng-ten gây hiệu ứng **Detuning kéo tụt tần số cộng hưởng xuống 100–200 MHz** (ví dụ từ `2.44 GHz` xuống `2.28 GHz`), khiến `S11` tại `2.44 GHz` xấu đi còn `-3 dB` (50% công suất phản xạ!). Quy trình xử lý chuẩn (**Infineon AN91445 / Nordic nWP017**): lắp kín bo vào vỏ nhựa thật + pin, nối cáp VNA/NanoVNA chuẩn hiệu chuẩn, sau đó thay giá trị tụ `C0G High-Q` và cuộn cảm `High-Q` trên **mạng `π-Matching`** đặt sát chân ăng-ten để kéo `S11 ≤ −10 dB` ngay đúng dải `2.40–2.48 GHz` trong vỏ thật.', followUp: 'Mặt phẳng GND đóng vai trò gì đối với ăng-ten PCB Inverted-F?' },
    { id: 'iv-80', cat: 'PCB & EMC Senior', level: 'Senior', stage: 'E3', q: 'Làm thế nào để phát hiện và sửa 90% lỗi phát xạ EMI (FCC Class B / CE) ngay tại bàn lab với chi phí rẻ trước khi thuê phòng đo Anechoic Chamber?', answer: 'Dùng bộ **Pre-Compliance Lab**: máy phân tích phổ (`TinySA Ultra` / Spectrum Analyzer) + **Đầu dò trường gần (Near-Field H-Loop & E-Field Probe)** + **Kẹp dòng RF Current Probe**. Bước 1: Kẹp Current Probe quanh cáp USB/Nguồn để đo dòng **Common-Mode** (thủ phạm số 1 gây trượt FCC theo Henry Ott). Bước 2: Dùng H-Probe rà cách mặt PCB `2–5 mm` quanh Buck Inductor, Thạch anh, SPI CLK, khe GND để chỉ mặt đúng đỉnh tần số gốc. Bước 3: Thử lần lượt: hạ Slew Rate GPIO + gắn `Rs = 33 Ω`, gắn CMC lên cáp, nối đất vỏ/vá mặt GND và đo so sánh giảm bao nhiêu dB ngay tức thì!', followUp: 'Tại sao bức xạ Common-Mode trên dây cáp lại nguy hiểm gấp hàng nghìn lần vòng vi sai trên PCB?' },
    { id: 'iv-81', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Tại sao đường tín hiệu `SPI_SCK` chỉ chạy 8 MHz nhưng dài 12 cm vẫn có thể gây lỗi Double-Clocking trên Flash? Cách tính điện trở `R_s` xử lý?', answer: 'Vì hành vi đường truyền phụ thuộc vào **thời gian sườn xung `t_r`** chứ KHÔNG phải tần số `8 MHz`! Nếu GPIO đặt `VERY_HIGH` có `t_r = 1.2 ns`, tần số góc `f_knee = 0.5 / t_r ≈ 417 MHz` và chiều dài tới hạn `L_crit = 1200 ps / (6 × 6.5) ≈ 31 mm`. Dây `120 mm` dài gấp 4 lần `L_crit`, gặp đầu thu CMOS trở kháng vô cùng gây phản xạ 100% tạo bậc thang ngay ngưỡng `1.65 V`. Xử lý: hạ Slew Rate GPIO xuống `MEDIUM/LOW` và đặt **Source Series Termination `R_s = Z_0 − R_out ≈ 22–33 Ω`** ngay sát chân phát (`< 5 mm`)!', followUp: 'Tại sao phải đặt R_s ở sát đầu phát chứ không phải đầu thu?' },
    { id: 'iv-82', cat: 'PCB & EMC Senior', level: 'Senior', stage: 'E3', q: 'Giải thích bản chất Trở kháng Mục tiêu PDN `Z_target` của Eric Bogatin và vai trò 4 tầng lọc nguồn từ DC đến 1 GHz.', answer: '`Z_target = (V_rail × Ripple%) / I_transient` (ví dụ `1.2 V × 3% / 2 A = 18 mΩ`). Để giữ trở kháng đường nguồn dưới `18 mΩ` trên toàn băng tần cần phối hợp 4 tầng: **(1) VRM/Buck** (`DC – 100 kHz`), **(2) Tụ Bulk** (`100 kHz – 2 MHz`), **(3) Tụ MLCC phân tán đặt sát chân IC tối ưu `L_mount < 1 nH`** (`2 – 100 MHz`), và **(4) Điện dung liên phẳng `PWR–GND` mỏng `≤ 0.1 mm`** (`> 100 MHz – GHz`).', followUp: 'Tại sao nhiều tụ 100 nF 0402 cùng trị số thường sạch PDN hơn ghép 10 µF + 100 nF + 1 nF?' },
    { id: 'iv-83', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Tại sao bẻ tay tách bo từ Panel V-Cut lại hay gây chập ngắn mạch ngẫu nhiên trên tụ gốm MLCC? Nêu 3 quy tắc phòng tránh của Murata.', answer: 'Gốm MLCC giòn dưới ứng suất uốn cơ học: khi bẻ rãnh V-Cut, tấm FR-4 cong lại tạo vết nứt vi mô xuyên qua các bản cực bên trong tụ gây chập ngắn mạch (**Flex Cracking**). 3 quy tắc phòng tránh: **(1)** Đặt mọi tụ MLCC cách rãnh V-Cut tối thiểu `≥ 3–5 mm`; **(2)** Xoay thân tụ **vuông góc** với rãnh bẻ để lực uốn không tác động dọc theo chiều dài thân tụ; **(3)** Dùng máy Depaneling Router / Pizza-Cutter hoặc dùng tụ đầu cực mềm **Soft-Termination** cho vùng sát mép.', followUp: 'Ngoài V-Cut, vị trí cơ khí nào trên PCB cũng dễ gây nứt tụ MLCC?' },
    { id: 'iv-84', cat: 'PCB & EMC Senior', level: 'Mid/Senior', stage: 'E3', q: 'Tại sao đo Ripple nguồn Buck bằng dây kẹp cá sấu dài 15 cm của que đo Oscilloscope lại cho ra kết quả sai gấp 5–10 lần thực tế?', answer: 'Sợi dây kẹp cá sấu dài `15 cm` tạo thành một **vòng ăng-ten thu từ trường** rộng hàng chục cm² với độ tự cảm `~150 nH`! Khi đặt gần cuộn cảm Buck, nó thu thẳng nhiễu chuyển mạch `dI/dt` cộng giả vào dạng sóng (đo ra `250 mVpp` trong khi ripple thật chỉ `20 mVpp`!). Cách đo chuẩn kỹ sư: tháo kẹp cá sấu, gắn **Lò xo nối mass ngắn (Ground Spring)** chạm trực tiếp vào 2 đầu Pad tụ đầu ra `C_out` và bật giới hạn băng thông `20 MHz BW Limit` trên Oscilloscope.', followUp: 'Khi đo đỉnh Ringing nút SW 150 MHz thì có được bật 20 MHz BW Limit không?' },
    { id: 'iv-85', cat: 'PCB & EMC Senior', level: 'Senior', stage: 'E3', q: 'Trình bày quy trình Bring-up 4 bước an toàn cho một bo mạch mới nhận từ xưởng để đảm bảo "0 khói — 0 cháy" và nhanh chóng bàn giao cho đội Firmware.', answer: '**Bước 1 (Cold Check):** Soi ngoại quan cực tính/cầu thiếc dưới kính hiển vi + đo nguội điện trở mọi rail (`24V/5V/3.3V/1.8V`) xuống GND bằng đồng hồ vạn năng. **Bước 2 (Current-Limited Power-Up):** Mở jumper tách tải nếu có, cấp Bench PSU giới hạn dòng thấp `50–100 mA`, quan sát dòng tĩnh + rà camera nhiệt phát hiện điểm nóng bất thường. **Bước 3 (Rails & Clocks):** Đo đúng áp từng rail (`±2%`), đo Ripple bằng Ground Spring, xác nhận `NRST` cao và thạch anh dao động. **Bước 4 (Incremental FW Smoke Test):** Kết nối SWD đọc Chip ID → Blink/UART → kiểm tra cô lập từng ngoại vi (`I2C Scan`, `SPI Flash`, `ADC`, `RS485`, `RF`) và ghi Bring-up Log.', followUp: 'Làm sao phát hiện vị trí 1 con tụ bị chập cứng trên đường 3.3V có tới 20 con tụ mắc song song?' }
  ];

  if (window.LexiApp.EMBEDDED_INTERVIEW_KIT && Array.isArray(window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions)) {
    const ivExist = new Set(window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions.map((q) => q.id));
    extraInterviews.forEach((q) => {
      if (!ivExist.has(q.id)) {
        window.LexiApp.EMBEDDED_INTERVIEW_KIT.questions.push(q);
        ivExist.add(q.id);
      }
    });
  }
})();
