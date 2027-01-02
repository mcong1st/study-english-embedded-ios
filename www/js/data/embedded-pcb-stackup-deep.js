window.LexiApp = window.LexiApp || {};

/* Giáo trình Chuyên sâu Điện từ học & Phân bố Lớp Stackup 2 · 4 · 6 · 8 Lớp (v30)
 * Tham khảo chuẩn quốc tế:
 * - Henry W. Ott (Electromagnetic Compatibility Engineering, Ch. 16 PCB Layout and Stackup)
 * - Rick Hartley (How to Achieve Proper Grounding & Energy Propagation in PCB Dielectrics)
 * - Eric Bogatin (Signal and Power Integrity — Simplified: Inter-Plane Capacitance, Via Stubs & Return Paths)
 * - IPC-6012 (Symmetric Copper Balancing & Bow/Twist ≤ 0.75%) & JLCPCB Standard Multilayer Stackups
 */
(function () {
  const pcb = window.LexiApp.EMBEDDED_PCB_ACADEMY;
  if (!pcb || !pcb.stackupStudio) return;

  const st = pcb.stackupStudio;

  // 1. Nền tảng Điện từ học cốt lõi áp dụng cho mọi Stackup (2L -> 8L)
  st.emFoundation = {
    title: 'Nền tảng Điện từ học Cốt lõi về Stackup (Rick Hartley · Henry Ott Ch. 16 · Eric Bogatin)',
    subtitle: 'Hiểu 4 định luật vật lý này là bạn tự thiết kế và đánh giá được mọi cấu trúc xếp lớp từ 2 lớp đến 16 lớp mà không cần học vẹt!',
    chapters: [
      {
        title: 'Định luật 1: Năng lượng Tín hiệu & Nguồn Truyền trong Lớp Điện môi (Poynting Vector `S = E × H`), KHÔNG Phải Trong Lõi Đồng!',
        body: [
          'Đây là nhận thức thay đổi hoàn toàn tư duy thiết kế PCB mà chuyên gia **Rick Hartley** và **Eric Bogatin** luôn nhấn mạnh: hạt electron trong dây đồng chỉ trôi chậm vài milimet/giây, còn **năng lượng tín hiệu số và năng lượng nguồn DC-AC thực chất truyền với tốc độ ánh sáng trong nhựa FR-4 (`~150–165 mm/ns`) dưới dạng trường Điện từ (`E` và `H`) nằm bên trong KHE ĐIỆN MÔI giữa đường dây tín hiệu và mặt phẳng tham chiếu GND ngay bên dưới nó**! Hai mảnh đồng (dây dẫn + mặt phẳng GND) chỉ đóng vai trò *ống dẫn sóng (waveguide)* giữ trường điện từ đi đúng đường.',
          'Hệ quả trực tiếp: **Lớp điện môi càng mỏng (`H = 0.08–0.21 mm` trên bo 4–8 lớp)** thì trường điện từ càng bị "khóa chặt" gọn bên dưới đường dây → diện tích vòng bức xạ cực nhỏ, nhiễu xuyên âm giảm theo `1 / (1 + (D/H)²)` và trở kháng `50 Ω` đạt được với dây mảnh gọn `0.18–0.35 mm`! Ngược lại, nếu bạn đẩy đường tín hiệu đi xa mặt GND (`H = 1.1–1.6 mm`) hoặc để khe cắt trên mặt GND, trường điện từ bung tỏa rộng khắp bo mạch gây nhiễu EMI và Crosstalk dữ dội.'
        ]
      },
      {
        title: 'Định luật 2: Điện dung Liên phẳng (`C_plane = ε₀·ε_r·A / d`) & Huyền thoại Tụ Phẳng trên Bo 4 Lớp',
        body: [
          'Nhiều tài liệu cũ khuyên dùng stackup 4 lớp `Sig / GND / PWR / Sig` với lý do *"L2 (GND) và L3 (PWR) tạo thành tụ phẳng lọc nguồn cực tốt"*. Hãy tính toán thực tế theo **Henry Ott Ch. 16** và **Eric Bogatin**: trên bo 4 lớp tiêu chuẩn dày `1.6 mm` (`JLC04161H-7628`), khoảng cách giữa `L2` và `L3` là lõi **Core dày `d ≈ 1.07–1.20 mm`**! Với diện tích bo `10 × 10 cm` (`A = 100 cm²`) và `ε_r = 4.5`: điện dung liên phẳng `C_plane = (8.854×10⁻¹² × 4.5 × 0.01) / 0.0011 ≈ 362 pF` (chỉ có **`~3.6 pF/cm²`** — quá nhỏ bé, gần như **VÔ DỤNG** ở dải dưới 500 MHz!).',
          'Muốn có điện dung liên phẳng thực sự hiệu quả để hạ trở kháng PDN trên `100 MHz`, khoảng cách `d` giữa cặp mặt phẳng `PWR – GND` phải **siêu mỏng (`≤ 0.05–0.10 mm`, tức 2–4 mil)** — điều chỉ làm được khi bạn chuyển lên **bo 6 lớp hoặc 8 lớp** (đặt cặp `PWR/GND` kẹp sát nhau qua lớp Core/Prepreg mỏng `0.1 mm` đạt `~40 pF/cm²`, hiệu quả gấp 11 lần bo 4 lớp!). Chính vì thế trên bo 4 lớp 1.6 mm, kiểu xếp **Rick Hartley (`Sig+PWR / GND / GND / Sig+PWR`)** vượt trội hoàn toàn về EMC!'
        ]
      },
      {
        title: 'Định luật 3: Chuyển Lớp Tín hiệu, Return Via (Stitching Via) & Cộng hưởng Via Stub (`f_stub = c / (4·L_stub·√ε_r)`)',
        body: [
          'Mỗi khi một dây tốc độ cao nhảy qua lỗ Via từ lớp `L1` (tham chiếu mặt `L2 GND`) xuống lớp `L4` (tham chiếu mặt `L3 GND`), dòng điện hồi lưu buộc phải nhảy từ `L2` sang `L3`. Nếu không có **Return Via nối `L2–L3` đặt ngay sát cạnh Signal Via (`< 1–2 mm`)**, dòng hồi lưu phải chạy vòng đi tìm Via GND gần nhất (hoặc chạy qua điện dung ký sinh của cả mặt phẳng), tạo ra một vòng ăng-ten khổng lồ! Nếu dây nhảy từ lớp tham chiếu `GND` sang lớp tham chiếu `PWR` (ở bo 4L-A), bắt buộc đặt **1 Tụ Stitching `100 nF 0402`** nối giữa `PWR` và `GND` ngay sát lỗ Via chuyển lớp!',
          'Ở bo **6–8 lớp tốc độ đa Gbps** (`USB 3.x`, `PCIe`, `Ethernet 10G`), còn xuất hiện hiện tượng **Via Stub (Đuôi Via thừa)**: khi tín hiệu đi từ `L1` xuống `L3` qua một lỗ Through-Hole Via xuyên suốt bo `1.6 mm`, đoạn ống đồng thừa từ `L3` xuống `L8` dài `L_stub ≈ 1.2 mm` hoạt động như một bộ cộng hưởng hở mạch ¼ bước sóng có tần số cộng hưởng **`f_stub = c / (4 × L_stub × √ε_r)`** (`≈ 30 GHz` cho `1.2 mm`, nhưng nếu stub dài `2.4 mm` trên bo backplane sẽ cộng hưởng ngay `~15 GHz` cắt đứt tín hiệu!). Vì vậy trên bo 6–8 lớp, hãy luôn đi tín hiệu nhanh nhất ở cặp lớp **xa nhau nhất (`L1 ↔ L6` hoặc `L1 ↔ L8`)** để đoạn Stub thừa ngắn nhất, hoặc dùng **Backdrilling / Blind-Buried Via** ở hệ thống > 10 Gbps.'
        ]
      },
      {
        title: 'Định luật 4: Cân bằng Đồng Đối xứng (Symmetric Copper Balance — `IPC-6012`) Chống Cong vênh Lò Reflow',
        body: [
          'Nhựa FR-4 và đồng có hệ số giãn nở nhiệt (CTE) khác nhau hoàn toàn. Khi bo PCB đi qua lò hàn Reflow `250°C`, nếu cấu trúc stackup **bất đối xứng** — ví dụ lớp `L2` phủ đồng đặc 95% trong khi lớp đối xứng `L5` (hoặc `L3`) chỉ đi vài sợi dây mật độ đồng 15% — lực co giãn không đều sẽ làm **bo bị uốn cong hình yên ngựa (Bow & Twist vượt ngưỡng `0.75%` của `IPC-6012`)** khiến các chân BGA/QFN bị bong hở hàng loạt!',
          'Nguyên tắc vàng của mọi nhà máy PCB: **(1)** Cấu trúc vật liệu phải **đối xứng gương qua trục giữa** (`L1 ↔ Ln`, `L2 ↔ L(n-1)`, độ dày Prepreg và độ dày đồng `oz` phải đối xứng!); **(2)** Mật độ phủ đồng trên 2 lớp đối xứng không nên chênh nhau quá `15–20%` (dùng **Copper Thieving / Hatched Pour / GND Pour có Via khâu** ở các vùng trống lớp Signal để cân bằng đồng và giúp bể mạ điện phân mạ đều hơn!).'
        ]
      }
    ],
    fabTable: {
      title: 'Bảng Thông số Thực chiến Stackup Chuẩn JLCPCB (`1.6 mm`, `ε_r ≈ 4.1–4.5`)',
      headers: ['Mã Stackup chuẩn xưởng', 'Độ dày Prepreg L1–L2', 'Dây `50 Ω` SE (L1)', 'Cặp `90 Ω` USB (W / S)', 'Cặp `100 Ω` ETH/MIPI (W / S)', 'Khuyến nghị sử dụng'],
      rows: [
        ['`2L Standard` (`1.6 mm Core`)', '`1.53 mm` (quá dày!)', '`~2.90 mm` (quá to!)', 'Khó đạt chuẩn (dây rất to)', 'Không khuyến nghị', 'Chỉ dùng cho MCU chậm, Relay, nguồn nhỏ'],
        ['`JLC04161H-7628` (4L Phổ thông)', '`0.2104 mm` (`8.3 mil`)', '`~0.35 mm` (`13.8 mil`)', '`0.23 / 0.15 mm`', '`0.18 / 0.18 mm`', 'Đa dụng, giá rẻ, dây khỏe dễ gia công (MCU/USB/CAN)'],
        ['`JLC04161H-3313` (4L Mảnh/RF)', '`0.0994 mm` (`3.9 mil`)', '`~0.16 mm` (`6.3 mil`)', '`0.13 / 0.15 mm`', '`0.11 / 0.18 mm`', 'Cực đẹp cho RF CPWG `0402`, BGA, giảm mạnh Crosstalk'],
        ['`JLC06161H-3313` (6L 2-Core)', '`0.0994 mm` (`3.9 mil`)', '`~0.16 mm` (`6.3 mil`)', '`0.13 / 0.15 mm`', '`0.11 / 0.18 mm`', 'SoC Linux, DDR3/4, Ethernet + Wi-Fi, EMC khắt khe'],
        ['`JLC08161H-2116` (8L High-Speed)', '`0.116 mm` (`4.6 mil`)', '`~0.18 mm` (`7.1 mil`)', '`0.14 / 0.15 mm`', '`0.12 / 0.18 mm`', 'FPGA/SoC đa DDR, PCIe, HDMI, tách 3–4 mặt GND đặc']
      ]
    },
    references: [
      'Henry W. Ott — Electromagnetic Compatibility Engineering (Wiley, Ch. 16 PCB Layer Stackup & Return Paths)',
      'Rick Hartley — Proper Grounding & Stackup Design for High-Speed EMC (AltiumLive Keynote & IEEE EMC)',
      'Eric Bogatin — Signal and Power Integrity — Simplified (Inter-Plane Capacitance, Via Stubs & PDN)',
      'IPC-6012 (Rigid PCB Bow/Twist ≤ 0.75% & Symmetric Stackup) · JLCPCB Multilayer Impedance Stackup Specs'
    ]
  };

  // 2. Bổ sung chi tiết chuyên sâu riêng cho từng cấp 2L, 4L, 6L, 8L
  const perLayerDeep = {
    '2L': {
      deepNote: 'Theo **Henry Ott Ch. 16.4.1**, nhược điểm chí tử của bo 2 lớp không chỉ là độ dày `H = 1.6 mm` mà là việc kỹ sư hay đi dây nguồn/tín hiệu cắt xẻ mặt L2 GND. Nếu bắt buộc phải chui 1 đường dây xuống L2 (vượt giao cắt), hãy tuân thủ nguyên tắc **"Cầu chui ngắn (`< 5–10 mm`)"** rồi lập tức quay lại L1, và **TUYỆT ĐỐI không đặt 2 cầu chui song song tạo thành khe cắt dài** chia đôi mặt GND!',
      workedCalc: 'Kiểm chứng giới hạn 2 lớp: Với `H = 1.53 mm` (`ε_r = 4.5`), điện cảm trên mỗi cm dây Microstrip trên L1 lên tới **`~4.5–6.0 nH/cm`** (cao gấp **3 lần** bo 4 lớp `JLC04161H-3313`!) và muốn chống Crosstalk theo luật `3H` phải đặt 2 dây cách nhau **`3 × 1.53 = 4.6 mm`**! Vì vậy bo 2 lớp chỉ dùng tốt khi sườn xung chậm (`t_r ≥ 5–10 ns`) và không cần trở kháng kiểm soát.'
    },
    '4L': {
      deepNote: 'So sánh kỹ 2 chuẩn **JLCPCB 4L (`7628` vs `3313`)**: Cả hai đều cùng giá trên JLCPCB! Bản `3313` có Prepreg mỏng gấp đôi (`0.10 mm` so với `0.21 mm`) giúp giảm **4× nhiễu Crosstalk** và thu gọn đường RF/Diff Pair siêu đẹp cho pad `0402`, nhưng dây `50 Ω` khá mảnh (`~0.16 mm`). Bản `7628` cho dây `50 Ω` to khỏe hơn (`~0.35 mm`) ít suy hao đồng hơn trên đoạn dài. Với **4L-B (`Sig+PWR / GND / GND / Sig+PWR`) của Rick Hartley**, hãy đổ các mảng đồng **Power Pour bản rộng ngay trên L1/L4** bên cạnh dây tín hiệu (cách dây tín hiệu `≥ 3H`) và khâu L2–L3 bằng lưới Via GND dày đặc — hiệu quả chống EMI ngang ngửa bo 6 lớp!',
      workedCalc: 'Tính thực tế chuyển lớp trên 4L-B: Một dây SPI chuyển từ `L1 → L4` đi qua lỗ Via Signal (`Ø0.3 mm`), đặt **1 Return Via GND cách đó `0.8 mm`** nối `L2 ↔ L3`. Diện tích vòng chuyển lớp chỉ còn `0.8 mm × 1.1 mm ≈ 0.88 mm²` → điện cảm chuyển tiếp `< 0.5 nH` (thay vì `> 10 nH` nếu thiếu Return Via!).'
    },
    '6L': {
      deepNote: 'Bẫy phổ biến nhất trên bo 6 lớp là xếp kiểu cũ `Sig / GND / Sig / Sig / PWR / Sig` — kiểu này đặt **2 lớp tín hiệu `L3` và `L4` kề sát nhau trực tiếp** gây nhiễu **Broadside Crosstalk** cực mạnh trừ khi đi dây vuông góc tuyệt đối! Theo **Henry Ott & Rick Hartley**, cấu trúc 6 lớp **SẠCH EMC NHẤT** cho hệ thống có `DDR / Ethernet / RF` là **`L1(Sig) / L2(GND) / L3(Sig+PWR) / L4(PWR+Sig) / L5(GND) / L6(Sig)`** hoặc **`L1(Sig) / L2(GND) / L3(Sig) / L4(GND) / L5(PWR) / L6(Sig)`** (3 mặt GND đặc — mọi lớp tín hiệu đều dính sát 1 mặt GND!).',
      workedCalc: 'Lợi thế PDN trên bo 6 lớp: Khi ghép cặp `L3(PWR) – L4(GND)` cách nhau lớp Core/Prepreg mỏng `0.10 mm` (`3.9 mil`) trên bo `10 × 10 cm`, điện dung liên phẳng đạt **`~4000 pF` (`4 nF`)** có điện cảm gần như bằng 0 (`< 50 pH`), giúp dập phẳng trở kháng PDN ở dải **`150 MHz – 1 GHz`**!'
    },
    '8L': {
      deepNote: 'Bo 8 lớp là sân chơi chuẩn của **SoC Embedded Linux (`i.MX8`, `RK3588`, `STM32MP2`) + DDR4 + PCIe/HDMI/1000M ETH** và **FPGA tốc độ cao**. Với cấu trúc vàng **`L1(Sig) / L2(GND) / L3(Sig) / L4(PWR) / L5(GND) / L6(Sig) / L7(GND) / L8(Sig)`**: (1) Có tới **3 mặt phẳng Solid GND đặc (`L2, L5, L7`)** kẹp kín toàn bộ 2 lớp Stripline cao tốc `L3` và `L6` trong lồng Faraday chống bức xạ tuyệt đối; (2) Cặp `L4(PWR) – L5(GND)` nằm sát tâm bo tạo tụ PDN siêu cao tần cực tốt; (3) Cấu trúc đồng đối xứng gần như hoàn hảo giúp bo dày `1.6 mm` phẳng tuyệt đối qua lò Reflow cho BGA pitch `0.4–0.65 mm`!',
      workedCalc: 'Kiểm soát Via Stub trên bo 8 lớp (`1.6 mm`): Đường `PCIe / USB 3.0` xuất phát từ BGA trên `L1` nếu đi xuống `L6` (độ sâu `~1.25 mm`) chỉ còn đoạn Stub thừa `L_stub ≈ 0.35 mm` → tần số cộng hưởng `f_stub ≈ 103 GHz` (HOÀN TOÀN KHÔNG ẢNH HƯỞNG đến 5–10 Gbps!). Ngược lại nếu đi xuống `L3` (độ sâu `0.3 mm`), Stub thừa dài tới `1.3 mm` (`f_stub ≈ 28 GHz`) có thể bắt đầu làm suy hao mắt ở `10 Gbps`!'
    }
  };

  (st.layerGuides || []).forEach((g) => {
    if (perLayerDeep[g.id]) {
      g.deepNote = perLayerDeep[g.id].deepNote;
      g.workedCalc = perLayerDeep[g.id].workedCalc;
    }
  });
})();
