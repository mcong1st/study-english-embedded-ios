window.LexiApp = window.LexiApp || {};

/* Cầu nối Học Song Song 3 Trụ cột (v31): Tiếng Anh IELTS 8.0 · Lập trình Nhúng · Thiết kế Mạch PCB
 * - Lịch học song song hằng ngày (Ca 1 EN 60p + Ca 2A Nhúng 60p + Ca 2B PCB 45–60p)
 * - Mở rộng kho từ vựng Tiếng Anh Kỹ thuật (+120 thuật ngữ mới -> 200+ từ phân 6 nhóm chuẩn Datasheet/PCB/MCU/Linux)
 * - 8 Bài Đọc hiểu Datasheet & App Note chuẩn gốc bằng Tiếng Anh (ST, TI, Murata, Espressif, IPC, FreeRTOS, Linux)
 * - 12 Kịch bản Giao tiếp & Viết Kỹ sư (Daily Standup, PCB Design Review, Bug Report, Email Xưởng PCBA, Phỏng vấn)
 */
(function () {
  const dailyDualPlan = [
    {
      id: 'shift-en-srs',
      pillar: 'english',
      slot: 'Ca 1 · 15 phút',
      title: 'Ôn Từ vựng SRS (Oxford 5000) & Phát âm Nối âm Band 8.0',
      desc: 'Quét thẻ SRS đến hạn + luyện 2 cụm Connected Speech (Linking / Weak Forms) bằng TTS.',
      route: 'grammar',
      params: { tab: 'speech' }
    },
    {
      id: 'shift-en-ielts',
      pillar: 'english',
      slot: 'Ca 1 · 30 phút',
      title: 'IELTS 8.0 Upgrade Lab (Writing/Speaking) hoặc 1 Chuyên đề Ngữ pháp C1',
      desc: 'Đối chiếu câu Band 6.0 → 8.0+, luyện viết đoạn ngắn hoặc Shadowing 1 hội thoại phản xạ.',
      route: 'skills',
      params: { tab: 'ielts8' }
    },
    {
      id: 'shift-en-tech',
      pillar: 'english',
      slot: 'Ca 1 · 15 phút',
      title: 'Engineering English: Đọc 1 trích đoạn Datasheet / App Note thật',
      desc: 'Học 5 thuật ngữ kỹ thuật chuyên ngành + trả lời 3 câu hỏi đọc hiểu thông số Datasheet.',
      route: 'skills',
      params: { tab: 'engtech' }
    },
    {
      id: 'shift-emb-core',
      pillar: 'embedded',
      slot: 'Ca 2A · 60 phút',
      title: 'Lập trình Nhúng: 1 Chương Giáo trình + 1 Bài Code tay C/Linux',
      desc: 'Đọc sâu 1 chương (không vội) → tự code lại thanh ghi/driver → làm 5 câu Quiz củng cố.',
      route: 'embedded',
      params: { tab: 'roadmap' }
    },
    {
      id: 'shift-pcb-core',
      pillar: 'pcb',
      slot: 'Ca 2B · 45–60 phút',
      title: 'Thiết kế Mạch PCB: 1 Chương Cấp độ / Stackup + Thực hành EDA/Calculator',
      desc: 'Nắm 1 nguyên lý vật lý PCB chuẩn IPC/TI/ADI + tự tính thông số trên Máy tính PCB hoặc vẽ thực hành.',
      route: 'embedded',
      params: { tab: 'pcb' }
    }
  ];

  // +120 thuật ngữ Tiếng Anh Nhúng & Thiết kế Mạch phân nhóm chuẩn (bổ sung vào 81 từ gốc -> 201 từ!)
  const extraTechVocab = [
    // 1. Datasheet & Specs (20)
    { group: 'Datasheet & Specs', word: 'absolute maximum ratings', ipa: '/ˈæb.sə.luːt ˈmæk.sɪ.məm ˈreɪ.tɪŋz/', pos: 'n', meaning: 'giới hạn chịu đựng cực đại (vượt là hỏng vĩnh viễn)', example: 'Stresses beyond the absolute maximum ratings may cause permanent damage to the device.', exampleVi: 'Ứng suất vượt quá giới hạn cực đại có thể gây hỏng vĩnh viễn linh kiện.' },
    { group: 'Datasheet & Specs', word: 'quiescent current', ipa: '/kwiˈes.ənt ˈkʌr.ənt/', pos: 'n', meaning: 'dòng tĩnh tiêu thụ không tải (Iq)', example: 'The LDO draws only 2 µA of quiescent current in standby mode.', exampleVi: 'Mạch LDO chỉ tiêu thụ 2 µA dòng tĩnh ở chế độ chờ.' },
    { group: 'Datasheet & Specs', word: 'dropout voltage', ipa: '/ˈdrɒp.aʊt ˈvəʊl.tɪdʒ/', pos: 'n', meaning: 'điện áp rơi tối thiểu của LDO (V_in − V_out)', example: 'At 500 mA load, the regulator exhibits a 180 mV dropout voltage.', exampleVi: 'Ở tải 500 mA, bộ ổn áp có điện áp rơi tối thiểu 180 mV.' },
    { group: 'Datasheet & Specs', word: 'saturation current', ipa: '/ˌsætʃ.əˈreɪ.ʃən ˈkʌr.ənt/', pos: 'n', meaning: 'dòng bão hòa lõi từ cuộn cảm (I_sat)', example: 'Exceeding the inductor saturation current causes inductance to collapse sharply.', exampleVi: 'Vượt quá dòng bão hòa cuộn cảm khiến độ tự cảm sụp đổ đột ngột.' },
    { group: 'Datasheet & Specs', word: 'thermal resistance', ipa: '/ˈθɜː.məl rɪˈzɪs.təns/', pos: 'n', meaning: 'nhiệt trở mối nối ra môi trường (θ_JA, °C/W)', example: 'Thermal vias under the exposed pad cut junction-to-ambient thermal resistance in half.', exampleVi: 'Mảng via tản nhiệt dưới bụng chip giảm một nửa nhiệt trở mối nối ra môi trường.' },
    { group: 'Datasheet & Specs', word: 'derating curve', ipa: '/ˌdiːˈreɪ.tɪŋ kɜːv/', pos: 'n', meaning: 'đường cong giảm định mức theo nhiệt độ/điện áp', example: 'Always consult the MLCC DC bias derating curve at your actual rail voltage.', exampleVi: 'Luôn tra đường cong suy giảm DC bias của tụ MLCC tại đúng điện áp đường nguồn.' },
    { group: 'Datasheet & Specs', word: 'hysteresis', ipa: '/ˌhɪs.təˈriː.sɪs/', pos: 'n', meaning: 'độ trễ ngưỡng chuyển trạng thái (chống rung nhiễu)', example: 'Schmitt trigger inputs provide hysteresis to reject slow-edge noise.', exampleVi: 'Ngõ vào Schmitt trigger tạo độ trễ ngưỡng để loại bỏ nhiễu cạnh xung chậm.' },
    { group: 'Datasheet & Specs', word: 'slew rate', ipa: '/sluː reɪt/', pos: 'n', meaning: 'tốc độ biến thiên điện áp (V/µs hoặc V/ns)', example: 'Lowering GPIO slew rate significantly curbs high-frequency EMI emissions.', exampleVi: 'Giảm tốc độ sườn xung GPIO giúp cắt giảm mạnh phát xạ nhiễu EMI cao tần.' },
    { group: 'Datasheet & Specs', word: 'propagation delay', ipa: '/ˌprɒp.əˈɡeɪ.ʃən dɪˈleɪ/', pos: 'n', meaning: 'thời gian trễ lan truyền tín hiệu (t_pd)', example: 'Typical microstrip propagation delay on FR-4 is around 6.2 ps/mm.', exampleVi: 'Độ trễ lan truyền điển hình trên đường microstrip FR-4 khoảng 6.2 ps/mm.' },
    { group: 'Datasheet & Specs', word: 'setup and hold time', ipa: '/ˈset.ʌp ænd həʊld taɪm/', pos: 'n', meaning: 'thời gian thiết lập và giữ dữ liệu quanh cạnh clock', example: 'Violating setup and hold time triggers metastability in digital flip-flops.', exampleVi: 'Vi phạm thời gian setup và hold gây trạng thái bán ổn định trong flip-flop số.' },
    { group: 'Datasheet & Specs', word: 'common-mode rejection ratio', ipa: '/ˈkɒm.ən məʊd rɪˈdʒek.ʃən ˈreɪ.ʃi.əʊ/', pos: 'n', meaning: 'tỷ số nén nhiễu đồng pha (CMRR, dB)', example: 'An instrumentation amplifier offers over 100 dB of CMRR to cancel mains hum.', exampleVi: 'Bộ khuếch đại đo lường có CMRR trên 100 dB để triệt nhiễu điện lưới.' },
    { group: 'Datasheet & Specs', word: 'power supply rejection ratio', ipa: '/ˈpaʊ.ər səˈplaɪ rɪˈdʒek.ʃən ˈreɪ.ʃi.əʊ/', pos: 'n', meaning: 'tỷ số nén nhiễu nguồn cung cấp (PSRR)', example: 'High PSRR at 500 kHz helps the LDO suppress upstream buck ripple.', exampleVi: 'PSRR cao ở 500 kHz giúp LDO triệt gợn sóng từ tầng Buck phía trước.' },
    { group: 'Datasheet & Specs', word: 'effective number of bits', ipa: '/ɪˈfek.tɪv ˈnʌm.bər əv bɪts/', pos: 'n', meaning: 'số bit hiệu dụng thực tế của ADC (ENOB)', example: 'Poor VREF decoupling degraded the 12-bit ADC ENOB down to 9.4 bits.', exampleVi: 'Lọc tụ VREF kém làm giảm số bit hiệu dụng của ADC 12-bit xuống còn 9.4 bit.' },
    { group: 'Datasheet & Specs', word: 'self-resonant frequency', ipa: '/self ˈrez.ə.nənt ˈfriː.kwən.si/', pos: 'n', meaning: 'tần số tự cộng hưởng của tụ/cuộn cảm (SRF)', example: 'Above its self-resonant frequency, a capacitor behaves inductively.', exampleVi: 'Vượt quá tần số tự cộng hưởng, tụ điện hành xử như một cuộn cảm.' },
    { group: 'Datasheet & Specs', word: 'equivalent series resistance', ipa: '/ɪˈkwɪv.ə.lənt ˈsɪə.riːz rɪˈzɪs.təns/', pos: 'n', meaning: 'điện trở nối tiếp tương đương (ESR)', example: 'Legacy linear regulators may oscillate if output capacitor ESR is too low.', exampleVi: 'Các ổn áp tuyến tính đời cũ có thể tự dao động nếu ESR tụ đầu ra quá thấp.' },
    { group: 'Datasheet & Specs', word: 'temperature coefficient', ipa: '/ˈtem.prə.tʃər ˌkəʊ.ɪˈfɪʃ.ənt/', pos: 'n', meaning: 'hệ số trôi theo nhiệt độ (TCR / ppm/°C)', example: 'Use thin-film resistors with a 25 ppm/°C temperature coefficient for precision dividers.', exampleVi: 'Dùng điện trở màng mỏng có hệ số nhiệt 25 ppm/°C cho cầu chia chính xác.' },
    { group: 'Datasheet & Specs', word: 'typical vs worst-case', ipa: '/ˈtɪp.ɪ.kəl ˈvɜː.səs wɜːst keɪs/', pos: 'adj', meaning: 'giá trị điển hình so với trường hợp xấu nhất', example: 'Always design timing margins around worst-case min/max specs, never typical values.', exampleVi: 'Luôn thiết kế biên độ timing theo thông số min/max xấu nhất, không dùng giá trị điển hình.' },
    { group: 'Datasheet & Specs', word: 'pinout compatibility', ipa: '/ˈpɪn.aʊt kəmˌpæt.əˈbɪl.ə.ti/', pos: 'n', meaning: 'tương thích sơ đồ chân giữa các mã chip', example: 'Verify pinout compatibility before substituting a QFN package for an LQFP variant.', exampleVi: 'Kiểm tra tương thích sơ đồ chân trước khi thay gói QFN cho phiên bản LQFP.' },
    { group: 'Datasheet & Specs', word: 'leakage current', ipa: '/ˈliː.kɪdʒ ˈkʌr.ənt/', pos: 'n', meaning: 'dòng điện rò (qua diode, tụ hoặc chân GPIO)', example: 'Schottky reverse leakage current rises exponentially at elevated temperatures.', exampleVi: 'Dòng rò ngược của diode Schottky tăng theo hàm mũ ở nhiệt độ cao.' },
    { group: 'Datasheet & Specs', word: 'inrush current', ipa: '/ˈɪn.rʌʃ ˈkʌr.ənt/', pos: 'n', meaning: 'dòng khởi động nạp tụ đột biến khi đóng nguồn', example: 'Soft-start circuitry limits inrush current into the bulk output capacitors.', exampleVi: 'Mạch khởi động mềm hạn chế dòng đột biến nạp vào các tụ lọc lớn đầu ra.' },

    // 2. Schematic & Components (20)
    { group: 'Schematic & Components', word: 'bill of materials', ipa: '/bɪl əv məˈtɪə.ri.əlz/', pos: 'n', meaning: 'bảng kê vật tư linh kiện sản xuất (BOM)', example: 'Lock approved alternate parts in the production bill of materials.', exampleVi: 'Chốt các mã linh kiện thay thế được duyệt trong bảng BOM sản xuất.' },
    { group: 'Schematic & Components', word: 'do not populate', ipa: '/duː nɒt ˈpɒp.jʊ.leɪt/', pos: 'v', meaning: 'không hàn linh kiện dự phòng (DNP / DNI)', example: 'Mark the antenna shunt pads as DNP until VNA tuning is complete.', exampleVi: 'Đánh dấu hai pad nhánh song song ăng-ten là DNP cho đến khi đo chỉnh VNA xong.' },
    { group: 'Schematic & Components', word: 'hierarchical schematic', ipa: '/ˌhaɪəˈrɑː.kɪ.kəl skɪˈmæt.ɪk/', pos: 'n', meaning: 'sơ đồ nguyên lý phân cấp theo khối chức năng', example: 'A hierarchical schematic isolates power, MCU, analog, and RF blocks cleanly.', exampleVi: 'Sơ đồ phân cấp tách bạch rõ các khối nguồn, MCU, analog và RF.' },
    { group: 'Schematic & Components', word: 'electrical rules check', ipa: '/ɪˈlek.trɪ.kəl ruːlz tʃek/', pos: 'n', meaning: 'kiểm tra quy tắc điện học sơ đồ (ERC)', example: 'Resolve every single-pin net and power conflict reported by the ERC.', exampleVi: 'Xử lý triệt để mọi net 1 chân và xung đột nguồn do công cụ ERC báo.' },
    { group: 'Schematic & Components', word: 'open-drain output', ipa: '/ˈəʊ.pən dreɪn ˈaʊt.pʊt/', pos: 'n', meaning: 'ngõ ra cực máng hở (cần điện trở kéo lên)', example: 'I2C SDA and SCL lines rely on open-drain outputs with external pull-up resistors.', exampleVi: 'Đường SDA và SCL của I2C dùng ngõ ra open-drain kèm điện trở kéo lên ngoài.' },
    { group: 'Schematic & Components', word: 'strapping pin', ipa: '/ˈstræp.ɪŋ pɪn/', pos: 'n', meaning: 'chân chọn cấu hình khởi động phần cứng (Boot/Mode)', example: 'Do not overload ESP32 strapping pins with strong external pull-downs.', exampleVi: 'Không kéo tải quá mạnh lên các chân strapping chọn chế độ boot của ESP32.' },
    { group: 'Schematic & Components', word: 'galvanic isolation', ipa: '/ɡælˈvæn.ɪk ˌaɪ.səˈleɪ.ʃən/', pos: 'n', meaning: 'cách ly điện hoàn toàn (không chung đường dẫn DC)', example: 'Industrial RS485 nodes use galvanic isolation to break ground loops.', exampleVi: 'Các nút RS485 công nghiệp dùng cách ly điện để cắt vòng lặp nhiễu đất.' },
    { group: 'Schematic & Components', word: 'flyback diode', ipa: '/ˈflaɪ.bæk ˈdaɪ.əʊd/', pos: 'n', meaning: 'diode dập xung ngược cuộn cảm/rơ-le', example: 'Place a flyback diode across the relay coil to clamp inductive kickback.', exampleVi: 'Đặt diode dập xung song song cuộn hút rơ-le để kẹp gai điện áp ngược.' },
    { group: 'Schematic & Components', word: 'transient voltage suppressor', ipa: '/ˈtræn.zi.ənt ˈvəʊl.tɪdʒ səˈpres.ər/', pos: 'n', meaning: 'diode kẹp xung quá áp/ESD (TVS)', example: 'Mount the TVS diode immediately behind the USB-C receptacle.', exampleVi: 'Đặt diode TVS ngay sát phía sau cổng kết nối USB-C.' },
    { group: 'Schematic & Components', word: 'common-mode choke', ipa: '/ˈkɒm.ən məʊd tʃəʊk/', pos: 'n', meaning: 'cuộn chặn nhiễu đồng pha (CMC)', example: 'A 90-ohm common-mode choke attenuates cable radiation without distorting USB data.', exampleVi: 'Cuộn chặn đồng pha 90 ohm giảm bức xạ cáp mà không làm méo dữ liệu USB.' },
    { group: 'Schematic & Components', word: 'reverse polarity protection', ipa: '/rɪˈvɜːs pəˈlær.ə.ti prəˈtek.ʃən/', pos: 'n', meaning: 'mạch bảo vệ cắm ngược cực nguồn', example: 'A P-channel MOSFET gives low-loss reverse polarity protection on the 24 V rail.', exampleVi: 'P-MOSFET cho bảo vệ ngược cực tổn hao cực thấp trên đường nguồn 24 V.' },
    { group: 'Schematic & Components', word: 'voltage divider', ipa: '/ˈvəʊl.tɪdʒ dɪˈvaɪ.dər/', pos: 'n', meaning: 'cầu phân áp bằng điện trở', example: 'Keep the feedback voltage divider within 3 mm of the buck FB pin.', exampleVi: 'Đặt cầu phân áp hồi tiếp trong phạm vi 3 mm sát chân FB của IC Buck.' },
    { group: 'Schematic & Components', word: 'shunt resistor', ipa: '/ʃʌnt rɪˈzɪs.təns/', pos: 'n', meaning: 'điện trở đo dòng trị số cực nhỏ (mΩ)', example: 'Route Kelvin sense traces from the inner pads of the 10 mΩ shunt resistor.', exampleVi: 'Kéo dây đo Kelvin từ mép trong của pad điện trở shunt 10 mΩ.' },
    { group: 'Schematic & Components', word: 'ferrite bead', ipa: '/ˈfer.aɪt biːd/', pos: 'n', meaning: 'hạt ferit lọc nhiễu cao tần', example: 'Check the ferrite bead impedance versus DC bias current to avoid core saturation.', exampleVi: 'Kiểm tra đồ thị trở kháng theo dòng DC của hạt ferit để tránh bão hòa lõi.' },
    { group: 'Schematic & Components', word: 'pierce oscillator', ipa: '/pɪəs ˈɒs.ɪ.leɪ.tər/', pos: 'n', meaning: 'mạch dao động thạch anh Pierce trong MCU', example: 'Follow ST AN2867 to verify a gain margin above 5 for the Pierce oscillator.', exampleVi: 'Làm theo ST AN2867 để đảm bảo hệ số khuếch đại dự trữ trên 5 cho mạch dao động Pierce.' },
    { group: 'Schematic & Components', word: 'anti-aliasing filter', ipa: '/ˌæn.ti ˈeɪ.li.ə.sɪŋ ˈfɪl.tər/', pos: 'n', meaning: 'bộ lọc chống răng cưa tần số trước ADC', example: 'Use C0G ceramic capacitors in the RC anti-aliasing filter to prevent distortion.', exampleVi: 'Dùng tụ gốm C0G trong bộ lọc chống răng cưa RC để tránh méo tín hiệu.' },
    { group: 'Schematic & Components', word: 'current limiting', ipa: '/ˈkʌr.ənt ˈlɪm.ɪ.tɪŋ/', pos: 'n', meaning: 'giới hạn dòng điện bảo vệ', example: 'Always power up a fresh PCB with bench supply current limiting set to 50 mA.', exampleVi: 'Luôn cấp nguồn bo PCB mới với giới hạn dòng nguồn lab đặt ở 50 mA.' },
    { group: 'Schematic & Components', word: 'power sequencing', ipa: '/ˈpaʊ.ər ˈsiː.kwən.sɪŋ/', pos: 'n', meaning: 'trình tự bật/tắt các mức nguồn', example: 'SoC datasheets mandate strict power sequencing between 1.2 V core and 3.3 V I/O rails.', exampleVi: 'Datasheet của SoC bắt buộc trình tự bật nguồn chặt giữa lõi 1.2 V và I/O 3.3 V.' },
    { group: 'Schematic & Components', word: 'back-powering', ipa: '/bæk ˈpaʊə.rɪŋ/', pos: 'n', meaning: 'hiện tượng cấp nguồn ngược qua diode ESD chân I/O', example: 'Use I_off-rated level shifters to eliminate back-powering across unpowered domains.', exampleVi: 'Dùng IC chuyển mức có tính năng I_off để loại bỏ cấp nguồn ngược sang miền đang tắt.' },
    { group: 'Schematic & Components', word: 'second source', ipa: '/ˈsek.ənd sɔːs/', pos: 'n', meaning: 'mã linh kiện thay thế dự phòng tương đương (AVL)', example: 'Qualify a pin-compatible second source for every critical power IC.', exampleVi: 'Kiểm định sẵn một mã thay thế tương thích chân cho mọi IC nguồn chủ chốt.' },

    // 3. PCB Layout & DFM/EMC (24)
    { group: 'PCB & DFM/EMC', word: 'return current path', ipa: '/rɪˈtɜːn ˈkʌr.ənt pɑːθ/', pos: 'n', meaning: 'đường dòng điện hồi lưu trên mặt tham chiếu', example: 'High-frequency return current hugs the solid ground plane directly underneath the trace.', exampleVi: 'Dòng hồi lưu cao tần bám sát mặt phẳng đất đặc ngay bên dưới đường dây tín hiệu.' },
    { group: 'PCB & DFM/EMC', word: 'impedance matching', ipa: '/ɪmˈpiː.dəns ˈmætʃ.ɪŋ/', pos: 'n', meaning: 'phối hợp trở kháng đường truyền (50Ω / 90Ω / 100Ω)', example: 'Accurate impedance matching prevents reflections and preserves the eye diagram.', exampleVi: 'Phối hợp trở kháng chính xác ngăn phản xạ sóng và giữ mở biểu đồ mắt.' },
    { group: 'PCB & DFM/EMC', word: 'differential pair', ipa: '/ˌdɪf.əˈren.ʃəl peər/', pos: 'n', meaning: 'cặp tín hiệu vi sai (D+/D−, CANH/CANL)', example: 'Route the USB 2.0 differential pair tightly coupled at 90 Ω ±10%.', exampleVi: 'Đi cặp vi sai USB 2.0 song song chặt ở trở kháng 90 Ω ±10%.' },
    { group: 'PCB & DFM/EMC', word: 'crosstalk', ipa: '/ˈkrɒs.tɔːk/', pos: 'n', meaning: 'nhiễu xuyên âm giữa các đường mạch song song', example: 'Applying the 3H spacing rule over a thin prepreg cuts crosstalk dramatically.', exampleVi: 'Áp dụng luật cách dây 3H trên lớp prepreg mỏng giảm nhiễu xuyên âm rõ rệt.' },
    { group: 'PCB & DFM/EMC', word: 'layer stackup', ipa: '/ˈleɪ.ər ˈstæk.ʌp/', pos: 'n', meaning: 'cấu trúc xếp lớp đồng và điện môi PCB', example: 'Lock the 4-layer stackup with your fab house before calculating trace widths.', exampleVi: 'Chốt cấu trúc xếp lớp 4 tầng với xưởng PCB trước khi tính bề rộng dây.' },
    { group: 'PCB & DFM/EMC', word: 'prepreg and core', ipa: '/ˈpriː.preɡ ænd kɔːr/', pos: 'n', meaning: 'lớp keo sợi thủy tinh bán đóng rắn & lõi cứng FR-4', example: 'A 0.1 mm prepreg between L1 and L2 tightly confines electromagnetic fields.', exampleVi: 'Lớp prepreg dày 0.1 mm giữa L1 và L2 khóa chặt trường điện từ.' },
    { group: 'PCB & DFM/EMC', word: 'annular ring', ipa: '/ˈæn.jʊ.lər rɪŋ/', pos: 'n', meaning: 'vành đồng bao quanh lỗ khoan Via/Pad', example: 'IPC-6012 Class 3 forbids drill breakout and mandates a minimum annular ring.', exampleVi: 'Chuẩn IPC-6012 Class 3 cấm khoan lệch vỡ mép và bắt buộc vành đồng tối thiểu.' },
    { group: 'PCB & DFM/EMC', word: 'clearance and creepage', ipa: '/ˈklɪə.rəns ænd ˈkriː.pɪdʒ/', pos: 'n', meaning: 'khoảng hở không khí & đường rò bề mặt cách điện', example: 'Add a milled slot to lengthen surface creepage on the 230 VAC primary side.', exampleVi: 'Khoét rãnh cắt để kéo dài đường rò bề mặt ở phía sơ cấp 230 VAC.' },
    { group: 'PCB & DFM/EMC', word: 'via stitching', ipa: '/ˈvaɪ.ə ˈstɪtʃ.ɪŋ/', pos: 'n', meaning: 'cắm hàng via khâu liên kết các mặt phẳng GND', example: 'Place via stitching along the board perimeter to suppress edge radiation.', exampleVi: 'Cắm hàng via khâu GND dọc chu vi bo để dập bức xạ viền bo.' },
    { group: 'PCB & DFM/EMC', word: 'via stub', ipa: '/ˈvaɪ.ə stʌb/', pos: 'n', meaning: 'đoạn ống via thừa gây cộng hưởng cao tần', example: 'Backdrilling removes the unused via stub on multi-gigabit backplane channels.', exampleVi: 'Khoan ngược cắt bỏ đoạn via thừa trên các kênh tốc độ đa gigabit.' },
    { group: 'PCB & DFM/EMC', word: 'solder mask web', ipa: '/ˈsɒl.dər mɑːsk web/', pos: 'n', meaning: 'vách ngăn mực xanh giữa 2 pad chân dày', example: 'Reduce 0.5 mm QFN pad width to 0.28 mm to retain an intact solder mask web.', exampleVi: 'Giảm bề rộng pad QFN 0.5 mm xuống 0.28 mm để giữ nguyên vách ngăn mực xanh.' },
    { group: 'PCB & DFM/EMC', word: 'tombstoning', ipa: '/ˈtuːm.stəʊ.nɪŋ/', pos: 'n', meaning: 'lỗi bia mộ (linh kiện dán dựng đứng 1 đầu khi hàn)', example: 'Thermal reliefs equalize pad heat and prevent 0402 resistor tombstoning.', exampleVi: 'Chân nhiệt nan hoa cân bằng nhiệt độ hai pad và chống dựng đứng điện trở 0402.' },
    { group: 'PCB & DFM/EMC', word: 'solder wicking', ipa: '/ˈsɒl.dər ˈwɪk.ɪŋ/', pos: 'n', meaning: 'lỗi thiếc bị hút tụt xuống lỗ via rỗng', example: 'Use plugged and capped VIPPO vias under QFN thermal pads to stop solder wicking.', exampleVi: 'Dùng via nhồi nhựa mạ phẳng VIPPO dưới bụng QFN để chặn hút tụt thiếc.' },
    { group: 'PCB & DFM/EMC', word: 'coplanar waveguide', ipa: '/kəʊˈpleɪ.nər ˈweɪv.ɡaɪd/', pos: 'n', meaning: 'đường dẫn sóng đồng phẳng có đất kẹp hai bên (CPWG)', example: 'A 50-ohm grounded coplanar waveguide feeds the 2.4 GHz matching network cleanly.', exampleVi: 'Đường dẫn sóng đồng phẳng 50 ohm cấp tín hiệu sạch tới mạng phối hợp 2.4 GHz.' },
    { group: 'PCB & DFM/EMC', word: 'keepout zone', ipa: '/ˈkiːp.aʊt zəʊn/', pos: 'n', meaning: 'vùng cấm đồng/linh kiện (dưới ăng-ten, quanh ốc vít)', example: 'Clear all copper layers inside the PCB antenna keepout zone.', exampleVi: 'Xóa sạch đồng trên tất cả các lớp trong vùng cấm dưới ăng-ten PCB.' },
    { group: 'PCB & DFM/EMC', word: 'guard ring', ipa: '/ɡɑːd rɪŋ/', pos: 'n', meaning: 'vòng đồng chắn rò dòng / che nhiễu', example: 'Surround high-impedance sensor nodes with a driven equipotential guard ring.', exampleVi: 'Bao quanh nút cảm biến trở kháng cao bằng vòng chắn đồng đẳng thế.' },
    { group: 'PCB & DFM/EMC', word: 'fiducial mark', ipa: '/fɪˈdjuː.ʃəl mɑːk/', pos: 'n', meaning: 'điểm mốc quang học cho máy gắp SMT căn chỉnh', example: 'Add three asymmetric fiducial marks on the panel rails for accurate QFN placement.', exampleVi: 'Đặt ba điểm mốc quang học bất đối xứng trên biên panel để máy SMT đặt QFN chính xác.' },
    { group: 'PCB & DFM/EMC', word: 'flex cracking', ipa: '/fleks ˈkræk.ɪŋ/', pos: 'n', meaning: 'nứt gốm tụ MLCC do lực uốn khi bẻ panel V-Cut', example: 'Keep MLCCs at least 4 mm away from V-score edges to avoid flex cracking.', exampleVi: 'Đặt tụ MLCC cách mép rãnh V-Cut ít nhất 4 mm để tránh nứt gốm khi bẻ bo.' },
    { group: 'PCB & DFM/EMC', word: 'fiber weave effect', ipa: '/ˈfaɪ.bər wiːv ɪˈfekt/', pos: 'n', meaning: 'lệch pha cặp vi sai do sợi thủy tinh & nhựa epoxy', example: 'Specify spread-glass prepreg or 10-degree zig-zag routing to mitigate fiber weave skew.', exampleVi: 'Chỉ định vải kính dệt phẳng hoặc đi dây xiên 10 độ để giảm lệch pha sợi thủy tinh.' },
    { group: 'PCB & DFM/EMC', word: 'copper balancing', ipa: '/ˈkɒp.ər ˈbæl.ən.sɪŋ/', pos: 'n', meaning: 'cân bằng mật độ đồng đối xứng chống cong vênh bo', example: 'Symmetric copper balancing keeps board bow and twist below 0.75% per IPC-6012.', exampleVi: 'Cân bằng đồng đối xứng giữ độ cong vênh bo dưới 0.75% theo chuẩn IPC-6012.' },
    { group: 'PCB & DFM/EMC', word: 'electroless nickel immersion gold', ipa: '/ɪˈlek.trə.ləs ˈnɪk.əl ɪˈmɜː.ʃən ɡəʊld/', pos: 'n', meaning: 'lớp mạ bề mặt phẳng Niken–Vàng nhúng (ENIG)', example: 'Choose ENIG surface finish for fine-pitch 0.5 mm QFN and BGA assemblies.', exampleVi: 'Chọn bề mặt mạ ENIG cho mạch có chip QFN và BGA bước chân mịn 0.5 mm.' },
    { group: 'PCB & DFM/EMC', word: 'design for manufacturability', ipa: '/dɪˈzaɪn fɔː ˌmæn.jʊ.fæk.tʃə.rəˈbɪl.ə.ti/', pos: 'n', meaning: 'thiết kế tối ưu cho gia công sản xuất (DFM)', example: 'Run a full DFM audit to catch acid traps, slivers, and silkscreen-on-pad defects.', exampleVi: 'Chạy kiểm tra DFM đầy đủ để bắt bẫy axit, mảnh đồng thừa và chữ in lụa đè lên pad.' },
    { group: 'PCB & DFM/EMC', word: 'ground bounce', ipa: '/ɡraʊnd baʊns/', pos: 'n', meaning: 'nhảy áp đất do dòng chuyển mạch qua điện cảm GND', example: 'Simultaneous output switching induces ground bounce when return paths are inductive.', exampleVi: 'Các ngõ ra chuyển mạch đồng thời gây nhảy áp đất khi đường hồi lưu có điện cảm lớn.' },
    { group: 'PCB & DFM/EMC', word: 'return loss', ipa: '/rɪˈtɜːn lɒs/', pos: 'n', meaning: 'suy hao phản xạ RF đo trên VNA (S11, dB)', example: 'Retune the pi-network inside the plastic housing until return loss is below −10 dB.', exampleVi: 'Tinh chỉnh mạng pi bên trong vỏ nhựa đến khi suy hao phản xạ S11 tốt hơn −10 dB.' },

    // 4. MCU & Peripherals (20)
    { group: 'MCU & Peripherals', word: 'memory-mapped I/O', ipa: '/ˈmem.ər.i mæpt aɪ əʊ/', pos: 'n', meaning: 'ngoại vi ánh xạ vào không gian địa chỉ bộ nhớ (MMIO)', example: 'Access memory-mapped I/O registers through volatile uint32_t pointers.', exampleVi: 'Truy cập thanh ghi ngoại vi ánh xạ bộ nhớ thông qua con trỏ volatile uint32_t.' },
    { group: 'MCU & Peripherals', word: 'atomic operation', ipa: '/əˈtɒm.ɪk ˌɒp.əˈreɪ.ʃən/', pos: 'n', meaning: 'thao tác nguyên tử không bị ngắt xen ngang', example: 'Writing to STM32 GPIO BSRR sets or resets pins in a single atomic operation.', exampleVi: 'Ghi vào thanh ghi BSRR của STM32 bật/tắt chân trong một thao tác nguyên tử duy nhất.' },
    { group: 'MCU & Peripherals', word: 'interrupt latency', ipa: '/ˌɪn.təˈrʌpt ˈleɪ.tən.si/', pos: 'n', meaning: 'độ trễ từ lúc xảy ra ngắt tới khi vào ISR', example: 'Cortex-M hardware stacking guarantees deterministic 12-cycle interrupt latency.', exampleVi: 'Cơ chế lưu ngữ cảnh phần cứng của Cortex-M đảm bảo độ trễ ngắt xác định 12 chu kỳ.' },
    { group: 'MCU & Peripherals', word: 'direct memory access', ipa: '/daɪˈrekt ˈmem.ər.i ˈæk.ses/', pos: 'n', meaning: 'truyền dữ liệu trực tiếp không qua CPU (DMA)', example: 'Circular DMA with half-transfer interrupts streams ADC samples continuously.', exampleVi: 'DMA vòng tròn kết hợp ngắt nửa bộ đệm truyền mẫu ADC liên tục.' },
    { group: 'MCU & Peripherals', word: 'cache coherency', ipa: '/kæʃ kəʊˈhɪə.rən.si/', pos: 'n', meaning: 'tính nhất quán dữ liệu giữa CPU D-Cache và DMA/RAM', example: 'Invalidate D-Cache lines before reading a buffer filled by DMA on Cortex-M7.', exampleVi: 'Vô hiệu hóa dòng D-Cache trước khi đọc vùng đệm vừa được DMA ghi trên Cortex-M7.' },
    { group: 'MCU & Peripherals', word: 'flash wait states', ipa: '/flæʃ weɪt steɪts/', pos: 'n', meaning: 'chu kỳ chờ khi CPU tốc độ cao đọc bộ nhớ Flash', example: 'Configure five Flash wait states before raising STM32F4 SYSCLK to 168 MHz.', exampleVi: 'Cấu hình 5 chu kỳ chờ Flash trước khi nâng xung SYSCLK STM32F4 lên 168 MHz.' },
    { group: 'MCU & Peripherals', word: 'brown-out reset', ipa: '/braʊn aʊt ˈriː.set/', pos: 'n', meaning: 'tự động reset khi nguồn tụt dưới ngưỡng an toàn (BOR)', example: 'Enable brown-out reset to stop Flash corruption during battery depletion.', exampleVi: 'Bật bảo vệ tụt áp BOR để ngăn hỏng bộ nhớ Flash khi pin cạn.' },
    { group: 'MCU & Peripherals', word: 'watchdog timer', ipa: '/ˈwɒtʃ.dɒɡ ˈtaɪ.mər/', pos: 'n', meaning: 'bộ định thời giám sát tự khởi động lại khi treo code', example: 'Refresh the independent watchdog only after all critical tasks report healthy.', exampleVi: 'Chỉ nạp lại bộ giám sát độc lập khi tất cả các tác vụ trọng yếu báo hoạt động bình thường.' },
    { group: 'MCU & Peripherals', word: 'dead-time insertion', ipa: '/ded taɪm ɪnˈsɜː.ʃən/', pos: 'n', meaning: 'chèn thời gian chết chống trùng dẫn cầu H PWM', example: 'Hardware dead-time insertion prevents high-side and low-side MOSFET shoot-through.', exampleVi: 'Chèn thời gian chết phần cứng ngăn trùng dẫn ngắn mạch giữa MOSFET nhánh trên và dưới.' },
    { group: 'MCU & Peripherals', word: 'ring buffer', ipa: '/rɪŋ ˈbʌf.ər/', pos: 'n', meaning: 'bộ đệm vòng FIFO cho UART/DMA không mất byte', example: 'A lock-free SPSC ring buffer decouples the UART ISR from the protocol parser.', exampleVi: 'Bộ đệm vòng SPSC không khóa tách biệt ngắt UART khỏi bộ phân tích gói tin.' },
    { group: 'MCU & Peripherals', word: 'vector table relocation', ipa: '/ˈvek.tər ˈteɪ.bəl ˌriː.ləʊˈkeɪ.ʃən/', pos: 'n', meaning: 'dịch chuyển bảng vector ngắt khi nhảy Bootloader', example: 'Update SCB->VTOR to the application base address before enabling interrupts.', exampleVi: 'Cập nhật SCB->VTOR về địa chỉ gốc của ứng dụng trước khi bật lại ngắt.' },
    { group: 'MCU & Peripherals', word: 'linker script', ipa: '/ˈlɪŋ.kər skrɪpt/', pos: 'n', meaning: 'tệp kịch bản phân bố vùng nhớ Flash/RAM (.ld)', example: 'The linker script places initialized data in RAM while storing its load image in Flash.', exampleVi: 'Linker script đặt biến khởi tạo trong RAM còn ảnh gốc lưu trong Flash.' },
    { group: 'MCU & Peripherals', word: 'clock tree', ipa: '/klɒk triː/', pos: 'n', meaning: 'cây phân phối xung nhịp PLL/Prescaler trong MCU', example: 'Misconfiguring the APB1 prescaler doubles the timer clock frequency unexpectedly.', exampleVi: 'Cấu hình nhầm bộ chia APB1 làm tần số clock timer tăng gấp đôi ngoài dự tính.' },
    { group: 'MCU & Peripherals', word: 'bit-banging', ipa: '/bɪt ˈbæŋ.ɪŋ/', pos: 'n', meaning: 'giả lập giao thức nối tiếp bằng phần mềm điều khiển GPIO', example: 'Use GPIO bit-banging to clock nine pulses and release a stuck I2C slave.', exampleVi: 'Dùng bit-banging GPIO phát 9 xung clock để giải phóng chip I2C bị treo.' },
    { group: 'MCU & Peripherals', word: 'cyclic redundancy check', ipa: '/ˈsaɪ.klɪk rɪˈdʌn.dən.si tʃek/', pos: 'n', meaning: 'mã kiểm tra toàn vẹn dữ liệu đa thức (CRC16/CRC32)', example: 'Verify firmware image integrity with a hardware CRC32 before flashing.', exampleVi: 'Xác thực toàn vẹn ảnh firmware bằng khối CRC32 phần cứng trước khi nạp.' },
    { group: 'MCU & Peripherals', word: 'hardfault exception', ipa: '/hɑːd fɔːlt ɪkˈsep.ʃən/', pos: 'n', meaning: 'ngoại lệ lỗi nghiêm trọng trên lõi ARM Cortex-M', example: 'Inspect CFSR and BFAR registers to trace the instruction that caused a HardFault.', exampleVi: 'Kiểm tra thanh ghi CFSR và BFAR để truy ra câu lệnh gây lỗi HardFault.' },
    { group: 'MCU & Peripherals', word: 'serial wire debug', ipa: '/ˈsɪə.ri.əl waɪər diːˈbʌɡ/', pos: 'n', meaning: 'giao diện nạp và gỡ lỗi 2 dây chuẩn ARM (SWD)', example: 'Expose SWDIO, SWCLK, NRST, and GND on a dedicated debug header.', exampleVi: 'Đưa sẵn SWDIO, SWCLK, NRST và GND ra một cổng header gỡ lỗi riêng.' },
    { group: 'MCU & Peripherals', word: 'oversampling', ipa: '/ˌəʊ.vəˈsɑːm.plɪŋ/', pos: 'n', meaning: 'lấy mẫu vượt tần để tăng độ phân giải hiệu dụng ADC', example: 'Averaging 16 ADC samples yields two extra bits of effective resolution.', exampleVi: 'Lấy trung bình 16 mẫu ADC giúp tăng thêm 2 bit độ phân giải hiệu dụng.' },
    { group: 'MCU & Peripherals', word: 'arbitration', ipa: '/ˌɑː.bɪˈtreɪ.ʃən/', pos: 'n', meaning: 'phân xử quyền ưu tiên truyền trên bus CAN', example: 'CAN non-destructive arbitration lets lower message IDs win the bus cleanly.', exampleVi: 'Cơ chế phân xử không phá hủy của CAN giúp gói có ID nhỏ hơn giành quyền truyền mượt mà.' },
    { group: 'MCU & Peripherals', word: 'fixed-point arithmetic', ipa: '/fɪkst pɔɪnt əˈrɪθ.mə.tɪk/', pos: 'n', meaning: 'số học dấu phẩy tĩnh (Q15/Q31) cho MCU không có FPU', example: 'Q15 fixed-point arithmetic runs PID loops ten times faster than software floats.', exampleVi: 'Số học dấu phẩy tĩnh Q15 chạy vòng PID nhanh gấp 10 lần số thực phần mềm.' },

    // 5. RTOS & Embedded Linux (18)
    { group: 'RTOS & Linux', word: 'priority inversion', ipa: '/praɪˈɒr.ə.ti ɪnˈvɜː.ʃən/', pos: 'n', meaning: 'đảo ngược độ ưu tiên tác vụ trong RTOS', example: 'Use a FreeRTOS mutex with priority inheritance to eliminate priority inversion.', exampleVi: 'Dùng mutex có kế thừa độ ưu tiên của FreeRTOS để triệt tiêu đảo ngược ưu tiên.' },
    { group: 'RTOS & Linux', word: 'context switch', ipa: '/ˈkɒn.tekst swɪtʃ/', pos: 'n', meaning: 'chuyển đổi ngữ cảnh thanh ghi giữa các tác vụ', example: 'PendSV performs the RTOS context switch at the lowest interrupt priority.', exampleVi: 'Ngắt PendSV thực hiện chuyển ngữ cảnh RTOS ở mức ưu tiên thấp nhất.' },
    { group: 'RTOS & Linux', word: 'stack overflow', ipa: '/stæk ˈəʊ.və.fləʊ/', pos: 'n', meaning: 'tràn bộ nhớ ngăn xếp của Task', example: 'Monitor high-water marks with uxTaskGetStackHighWaterMark to catch stack overflow early.', exampleVi: 'Theo dõi mức sử dụng đỉnh bằng uxTaskGetStackHighWaterMark để phát hiện tràn stack sớm.' },
    { group: 'RTOS & Linux', word: 'deferred interrupt handling', ipa: '/dɪˈfɜːd ˈɪn.tə.rʌpt ˈhæn.dlɪŋ/', pos: 'n', meaning: 'trì hoãn xử lý nặng từ ISR sang Task nền', example: 'Keep the ISR tiny and defer packet parsing via xTaskNotifyFromISR.', exampleVi: 'Giữ ISR thật ngắn và đẩy việc phân tích gói tin sang Task bằng xTaskNotifyFromISR.' },
    { group: 'RTOS & Linux', word: 'deterministic latency', ipa: '/dɪˌtɜː.mɪˈnɪs.tɪk ˈleɪ.tən.si/', pos: 'n', meaning: 'độ trễ xác định được giới hạn trên (thời gian thực)', example: 'Hard real-time motor control requires deterministic latency under 50 µs.', exampleVi: 'Điều khiển động cơ thời gian thực cứng đòi hỏi độ trễ xác định dưới 50 µs.' },
    { group: 'RTOS & Linux', word: 'device tree blob', ipa: '/dɪˈvaɪs triː blɒb/', pos: 'n', meaning: 'tệp nhị phân mô tả phần cứng cho Linux Kernel (.dtb)', example: 'U-Boot passes the compiled device tree blob address to the Linux kernel.', exampleVi: 'U-Boot truyền địa chỉ tệp device tree đã biên dịch cho nhân Linux.' },
    { group: 'RTOS & Linux', word: 'cross-compilation toolchain', ipa: '/krɒs ˌkɒm.pəˈleɪ.ʃən ˈtuːl.tʃeɪn/', pos: 'n', meaning: 'bộ trình biên dịch chéo từ x86 sang ARM/RISC-V', example: 'Build the ARM64 binary on Ubuntu using the aarch64-linux-gnu cross-compilation toolchain.', exampleVi: 'Biên dịch nhị phân ARM64 trên Ubuntu bằng bộ toolchain biên dịch chéo aarch64-linux-gnu.' },
    { group: 'RTOS & Linux', word: 'root filesystem', ipa: '/ruːt ˈfaɪlˌsɪs.təm/', pos: 'n', meaning: 'hệ thống tệp gốc chứa thư viện & ứng dụng Linux (rootfs)', example: 'Yocto generates a reproducible minimal root filesystem with read-only squashfs.', exampleVi: 'Yocto tạo ra hệ thống tệp gốc tối giản tái lập được với phân vùng chỉ đọc squashfs.' },
    { group: 'RTOS & Linux', word: 'character device driver', ipa: '/ˈkær.ək.tər dɪˈvaɪs ˈdraɪ.vər/', pos: 'n', meaning: 'trình điều khiển thiết bị kiểu ký tự (/dev/xxx)', example: 'Implement open, read, write, and ioctl file operations in the character device driver.', exampleVi: 'Cài đặt các hàm open, read, write và ioctl trong driver thiết bị ký tự.' },
    { group: 'RTOS & Linux', word: 'user space vs kernel space', ipa: '/ˈjuː.zər speɪs ˈvɜː.səs ˈkɜː.nəl speɪs/', pos: 'n', meaning: 'không gian ứng dụng người dùng vs không gian nhân', example: 'Always exchange buffers safely between user space and kernel space using copy_to_user.', exampleVi: 'Luôn trao đổi bộ đệm an toàn giữa user space và kernel space bằng copy_to_user.' },
    { group: 'RTOS & Linux', word: 'atomic A/B OTA rollback', ipa: '/əˈtɒm.ɪk ˈrəʊl.bæk/', pos: 'n', meaning: 'cập nhật từ xa 2 phân vùng tự hoàn nguyên khi lỗi', example: 'RAUC triggers an automatic A/B rollback if the new rootfs fails health checks.', exampleVi: 'RAUC tự động quay về phân vùng cũ nếu bản cập nhật mới trượt kiểm tra sức khỏe.' },
    { group: 'RTOS & Linux', word: 'memory barrier', ipa: '/ˈmem.ər.i ˈbær.i.ər/', pos: 'n', meaning: 'rào cản thứ tự truy xuất bộ nhớ (DMB / DSB / ISB)', example: 'Insert a DSB instruction after updating VTOR to guarantee pipeline synchronization.', exampleVi: 'Chèn lệnh DSB sau khi cập nhật VTOR để đảm bảo đồng bộ hóa đường ống lệnh.' },
    { group: 'RTOS & Linux', word: 'deadlock', ipa: '/ˈded.lɒk/', pos: 'n', meaning: 'khóa chết khi 2 tác vụ chờ tài nguyên của nhau', example: 'Enforce a strict global lock acquisition order to prevent mutex deadlocks.', exampleVi: 'Áp đặt thứ tự khóa mutex thống nhất toàn hệ thống để ngăn khóa chết.' },
    { group: 'RTOS & Linux', word: 'race condition', ipa: '/reɪs kənˈdɪʃ.ən/', pos: 'n', meaning: 'tranh chấp dữ liệu do thứ tự chạy không đồng bộ', example: 'Protect shared 64-bit timestamps against race conditions in ISR contexts.', exampleVi: 'Bảo vệ biến mốc thời gian 64-bit dùng chung khỏi tranh chấp dữ liệu trong ngữ cảnh ngắt.' },
    { group: 'RTOS & Linux', word: 'hardware-in-the-loop', ipa: '/ˈhɑːd.weər ɪn ðə luːp/', pos: 'n', meaning: 'kiểm thử tự động trên mạch thật có mô phỏng tải (HIL)', example: 'Our CI pipeline runs nightly hardware-in-the-loop regression tests on real boards.', exampleVi: 'Hệ thống CI của nhóm chạy kiểm thử hồi quy HIL hằng đêm trên bo mạch thật.' },
    { group: 'RTOS & Linux', word: 'preemptive scheduling', ipa: '/priːˈemp.tɪv ˈʃed.juː.lɪŋ/', pos: 'n', meaning: 'lập lịch chiếm quyền theo độ ưu tiên', example: 'Preemptive scheduling immediately hands the CPU to a woken high-priority task.', exampleVi: 'Lập lịch chiếm quyền lập tức trao CPU cho tác vụ ưu tiên cao vừa được đánh thức.' },
    { group: 'RTOS & Linux', word: 'tickless idle', ipa: '/ˈtɪk.ləs ˈaɪ.dəl/', pos: 'n', meaning: 'chế độ ngủ tắt ngắt SysTick tiết kiệm pin trong RTOS', example: 'FreeRTOS tickless idle suppresses periodic 1 ms interrupts during long sleep windows.', exampleVi: 'Chế độ tickless idle của FreeRTOS tắt ngắt 1 ms định kỳ trong thời gian ngủ sâu.' },
    { group: 'RTOS & Linux', word: 'systemd service unit', ipa: '/ˈsɪs.təm.diː ˈsɜː.vɪs ˈjuː.nɪt/', pos: 'n', meaning: 'tệp quản lý dịch vụ chạy nền & tự khởi động lại Linux', example: 'Configure Restart=always and WatchdogSec in the systemd service unit.', exampleVi: 'Cấu hình Restart=always và WatchdogSec trong tệp dịch vụ systemd.' },

    // 6. Hardware / Firmware Workplace & Interview (18)
    { group: 'Tech Interview', word: 'board bring-up', ipa: '/bɔːd brɪŋ ʌp/', pos: 'n', meaning: 'quy trình đóng điện và kiểm chứng bo mạch mới lần đầu', example: 'I led board bring-up on four revisions, verifying rails, clocks, and peripherals.', exampleVi: 'Tôi phụ trách bring-up trên 4 phiên bản bo, kiểm chứng nguồn, xung nhịp và ngoại vi.' },
    { group: 'Tech Interview', word: 'root cause analysis', ipa: '/ruːt kɔːz əˈnæl.ə.sɪs/', pos: 'n', meaning: 'phân tích truy tìm nguyên nhân gốc rễ lỗi', example: 'Root cause analysis traced the random resets to an inductive ground return path.', exampleVi: 'Phân tích nguyên nhân gốc chỉ ra lỗi reset ngẫu nhiên do đường hồi lưu đất có điện cảm lớn.' },
    { group: 'Tech Interview', word: 'schematic review', ipa: '/skɪˈmæt.ɪk rɪˈvjuː/', pos: 'n', meaning: 'buổi rà soát chéo sơ đồ nguyên lý cùng nhóm', example: 'During schematic review, we caught a missing pull-up on the I2C bus.', exampleVi: 'Trong buổi review sơ đồ nguyên lý, nhóm bắt được lỗi thiếu điện trở kéo lên trên bus I2C.' },
    { group: 'Tech Interview', word: 'engineering change order', ipa: '/ˌen.dʒɪˈnɪə.rɪŋ tʃeɪndʒ ˈɔː.dər/', pos: 'n', meaning: 'lệnh thay đổi kỹ thuật chính thức cho bản sản xuất (ECO)', example: 'We issued an ECO to switch the board finish from HASL to ENIG.', exampleVi: 'Chúng tôi phát hành lệnh ECO chuyển lớp hoàn thiện bề mặt từ HASL sang ENIG.' },
    { group: 'Tech Interview', word: 'trade-off', ipa: '/ˈtreɪd.ɒf/', pos: 'n', meaning: 'sự đánh đổi kỹ thuật (chi phí / hiệu năng / diện tích)', example: 'Moving from 2 to 4 layers is a small cost trade-off for a 20 dB EMI drop.', exampleVi: 'Lên từ 2 sang 4 lớp là đánh đổi chi phí rất nhỏ để đổi lấy mức giảm nhiễu EMI 20 dB.' },
    { group: 'Tech Interview', word: 'reproducible bug', ipa: '/ˌriː.prəˈdjuː.sə.bəl bʌɡ/', pos: 'n', meaning: 'lỗi có thể tái hiện ổn định để sửa triệt để', example: 'Attach the logic analyzer trace so the firmware team has a reproducible bug.', exampleVi: 'Đính kèm ảnh bắt sóng logic analyzer để đội firmware có lỗi tái hiện được.' },
    { group: 'Tech Interview', word: 'intermittent failure', ipa: '/ˌɪn.təˈmɪt.ənt ˈfeɪl.jər/', pos: 'n', meaning: 'lỗi chập chờn lúc xuất hiện lúc không', example: 'Intermittent SPI failures at 60 °C pointed to marginal clock setup timing.', exampleVi: 'Lỗi SPI chập chờn ở 60 °C cho thấy biên độ timing xung nhịp quá sát ngưỡng.' },
    { group: 'Tech Interview', word: 'pre-compliance testing', ipa: '/priː kəmˈplaɪ.əns ˈtes.tɪŋ/', pos: 'n', meaning: 'đo kiểm thử tiền chứng nhận EMC tại phòng lab nội bộ', example: 'Near-field pre-compliance testing caught a 144 MHz harmonic before lab booking.', exampleVi: 'Đo tiền chứng nhận bằng đầu dò trường gần bắt được sóng hài 144 MHz trước khi đặt phòng đo.' },
    { group: 'Tech Interview', word: 'regression testing', ipa: '/rɪˈɡreʃ.ən ˈtes.tɪŋ/', pos: 'n', meaning: 'kiểm thử hồi quy đảm bảo bản sửa không phá tính năng cũ', example: 'Automated regression testing runs on every pull request targeting main.', exampleVi: 'Kiểm thử hồi quy tự động chạy trên mọi pull request gộp vào nhánh chính.' },
    { group: 'Tech Interview', word: 'blocker', ipa: '/ˈblɒk.ər/', pos: 'n', meaning: 'điểm nghẽn đang chặn tiến độ công việc (trong Standup)', example: 'My main blocker today is waiting for the updated 4-layer impedance table from the fab.', exampleVi: 'Điểm nghẽn chính hôm nay của tôi là chờ bảng trở kháng 4 lớp cập nhật từ nhà máy.' },
    { group: 'Tech Interview', word: 'mitigation strategy', ipa: '/ˌmɪt.ɪˈɡeɪ.ʃən ˈstræt.ə.dʒi/', pos: 'n', meaning: 'chiến lược giảm thiểu rủi ro/nhiễu', example: 'Our mitigation strategy combines a 90 Ω choke with a solid L2 reference plane.', exampleVi: 'Chiến lược giảm nhiễu kết hợp cuộn chặn 90 Ω với mặt tham chiếu L2 liền mạch.' },
    { group: 'Tech Interview', word: 'specification compliance', ipa: '/ˌspes.ɪ.fɪˈkeɪ.ʃən kəmˈplaɪ.əns/', pos: 'n', meaning: 'tuân thủ đúng đặc tả tiêu chuẩn kỹ thuật', example: 'We verified IEC 62368-1 specification compliance for reinforced mains isolation.', exampleVi: 'Chúng tôi xác thực tuân thủ chuẩn IEC 62368-1 cho cách ly tăng cường điện lưới.' },
    { group: 'Tech Interview', word: 'yield rate', ipa: '/jiːld reɪt/', pos: 'n', meaning: 'tỷ lệ bo mạch đạt chất lượng sau dây chuyền SMT', example: 'Changing the QFN paste stencil to 60% windowpane lifted assembly yield rate to 99.4%.', exampleVi: 'Đổi stencil kem hàn QFN sang lưới 60% nâng tỷ lệ đạt SMT lên 99.4%.' },
    { group: 'Tech Interview', word: 'hardware abstraction layer', ipa: '/ˈhɑːd.weər æbˈstræk.ʃən ˈleɪ.ər/', pos: 'n', meaning: 'lớp trừu tượng hóa phần cứng (HAL)', example: 'A clean hardware abstraction layer lets application code run unit tests on the host PC.', exampleVi: 'Lớp HAL tách bạch cho phép code ứng dụng chạy unit test ngay trên máy tính.' },
    { group: 'Tech Interview', word: 'footprint verification', ipa: '/ˈfʊt.prɪnt ˌver.ɪ.fɪˈkeɪ.ʃən/', pos: 'n', meaning: 'kiểm chứng chéo chân linh kiện bản in 1:1 trước khi đặt', example: 'Never release Gerbers without a 1:1 printout footprint verification of every new connector.', exampleVi: 'Đừng bao giờ xuất Gerber khi chưa in tỷ lệ 1:1 kiểm chứng footprint mọi đầu nối mới.' },
    { group: 'Tech Interview', word: 'bandwidth and noise floor', ipa: '/ˈbænd.wɪdθ ænd nɔɪz flɔːr/', pos: 'n', meaning: 'băng thông và mức nền nhiễu của hệ thống đo', example: 'Narrowing the analog filter bandwidth lowered the noise floor by 12 dB.', exampleVi: 'Thu hẹp băng thông bộ lọc analog giúp hạ mức nền nhiễu xuống 12 dB.' },
    { group: 'Tech Interview', word: 'oscilloscope probe grounding', ipa: '/əˈsɪl.ə.skəʊp prəʊb ˈɡraʊn.dɪŋ/', pos: 'n', meaning: 'kỹ thuật nối mass ngắn bằng lò xo cho que đo hiện sóng', example: 'Swap the long alligator lead for a ground spring to measure true buck ripple.', exampleVi: 'Thay dây kẹp cá sấu dài bằng lò xo nối mass để đo đúng độ gợn sóng nguồn Buck.' },
    { group: 'Tech Interview', word: 'deliverable', ipa: '/dɪˈlɪv.ər.ə.bəl/', pos: 'n', meaning: 'sản phẩm bàn giao cuối giai đoạn (Gerber/BOM/Firmware)', example: 'Friday deliverables include the Gerber X2 package, IPC-D-356A netlist, and Rev B BOM.', exampleVi: 'Sản phẩm bàn giao thứ Sáu gồm gói Gerber X2, netlist IPC-D-356A và bảng BOM bản B.' }
  ];

  // 8 Bài Đọc hiểu Datasheet & App Note Thật (Engineering English Reading Lab)
  const datasheetReadingLabs = [
    {
      id: 'ds-01',
      source: 'STMicroelectronics RM0090 — STM32F405/407 Reference Manual (Flash & Clock)',
      cefr: 'B2–C1',
      title: '1. Flash Wait States & Supply Voltage Dependency (STM32F4)',
      excerpt: 'To correctly read data from Flash memory, the number of wait states (LATENCY) must be correctly programmed in the Flash access control register (FLASH_ACR) according to the frequency of the CPU clock (HCLK) and the supply voltage of the device. At 2.7 V to 3.6 V, operating HCLK at 168 MHz requires 5 wait states (6 CPU cycles). Increasing the CPU frequency before raising wait states will immediately result in corrupted instruction fetches and a HardFault exception.',
      glossary: [
        ['wait states (LATENCY)', 'chu kỳ chờ chèn thêm để bộ nhớ Flash kịp trả dữ liệu cho CPU'],
        ['supply voltage (VDD)', 'điện áp nguồn nuôi — áp thấp làm transistor Flash chuyển mạch chậm hơn'],
        ['corrupted instruction fetches', 'đọc sai mã lệnh máy do chưa kịp ổn định dữ liệu từ Flash']
      ],
      questions: [
        { q: 'At VDD = 3.3 V and HCLK = 168 MHz, how many wait states must be set in FLASH_ACR?', opts: ['0 wait states', '3 wait states', '5 wait states (6 CPU cycles)', '8 wait states'], ans: 2, exp: 'Trích đoạn nêu rõ: "At 2.7 V to 3.6 V, operating HCLK at 168 MHz requires 5 wait states (6 CPU cycles)."' },
        { q: 'What happens if firmware switches the PLL to 168 MHz BEFORE writing FLASH_ACR?', opts: ['CPU runs faster with lower power', 'Corrupted instruction fetches and HardFault', 'Flash automatically adjusts latency', 'Only UART baudrate drifts'], ans: 1, exp: 'Tăng tần số CPU trước khi tăng Wait States sẽ làm đọc hỏng mã lệnh và gây HardFault ngay lập tức.' }
      ]
    },
    {
      id: 'ds-02',
      source: 'Texas Instruments SLVA477 / SNVA021 — Buck Converter Layout & Inductor Sizing',
      cefr: 'B2–C1',
      title: '2. Buck Hot Loop & Inductor Saturation Rating',
      excerpt: 'In a synchronous buck converter, the highest di/dt occurs in the input switching loop comprising the input ceramic capacitor (CIN), high-side MOSFET, and low-side MOSFET. Minimizing the physical area of this discontinuous current loop directly reduces switch-node voltage overshoot and radiated EMI. Furthermore, the selected power inductor must exhibit a saturation current rating (ISAT) higher than the peak switch current limit under worst-case overload conditions, otherwise inductance drops sharply and runaway current can destroy the internal FET.',
      glossary: [
        ['discontinuous current loop', 'vòng dòng điện xung gián đoạn nhảy 0 → I_load trong vài ns (Hot Loop)'],
        ['voltage overshoot', 'đỉnh vọt quá áp thoáng qua do V = L·(dI/dt)'],
        ['runaway current', 'dòng điện tăng mất kiểm soát khi lõi từ bị bão hòa']
      ],
      questions: [
        { q: 'Which loop generates the highest di/dt in a buck converter?', opts: ['The feedback divider loop', 'The input switching loop (CIN → HS-FET → LS-FET)', 'The output capacitor to load wire', 'The enable pull-up resistor'], ans: 1, exp: 'Vòng chuyển mạch đầu vào (Hot Loop) mang dòng xung vuông gián đoạn nên có dI/dt lớn nhất.' },
        { q: 'Why must inductor ISAT exceed the peak switch current limit?', opts: ['To reduce PCB cost', 'To keep inductance from collapsing and causing runaway current', 'To increase output ripple voltage', 'To eliminate the need for CIN'], ans: 1, exp: 'Nếu vượt ISAT, độ tự cảm L tụt đột ngột làm dòng tăng mất kiểm soát phá hỏng MOSFET.' }
      ]
    },
    {
      id: 'ds-03',
      source: 'Texas Instruments SLVA680 — ESD Protection Layout Guide',
      cefr: 'B2–C1',
      title: '3. Eliminating Stub Inductance (L2) and Ground Inductance (L3) for ESD',
      excerpt: 'During an 8 kV IEC 61000-4-2 contact discharge, the transient current rises at approximately 4 × 10^10 A/s (40 A/ns). The clamping voltage seen by the protected IC equals V_BR + I_ESD × R_DYN + (L2 + L3) × (dI/dt). Even 2 nH of parasitic stub or ground trace inductance adds 80 V of overshoot on top of the TVS breakdown voltage. Therefore, route the signal straight through the TVS pad without T-stubs (L2 = 0) and connect the TVS ground pad to internal ground planes using multiple large vias immediately adjacent to the pad.',
      glossary: [
        ['clamping voltage', 'điện áp kẹp thực tế xuất hiện trên chân IC được bảo vệ'],
        ['T-stub (L2)', 'nhánh rẽ chữ T nối sang chân TVS làm tăng điện cảm ký sinh'],
        ['immediately adjacent', 'ngay sát cạnh (không kéo dây dài)']
      ],
      questions: [
        { q: 'At dI/dt = 40 A/ns, how much extra overshoot voltage does 2 nH of (L2 + L3) add?', opts: ['8 V', '20 V', '80 V', '200 V'], ans: 2, exp: '2 nH × 40 A/ns = 80 V cộng trực tiếp vào điện áp kẹp đánh thẳng vào chân IC!' },
        { q: 'How do you make L2 equal to zero in PCB layout?', opts: ['Put a 10 kΩ resistor in series', 'Route the protected line straight through the TVS pad (flow-through)', 'Place the TVS next to the MCU instead of the connector', 'Use a thinner ground trace'], ans: 1, exp: 'Đi dây thẳng xuyên qua pad TVS (Flow-Through) ngay sát đầu connector triệt tiêu hoàn toàn nhánh rẽ L2.' }
      ]
    },
    {
      id: 'ds-04',
      source: 'Analog Devices MT-031 — Grounding Data Converters (AGND vs DGND)',
      cefr: 'C1',
      title: '4. Solving the Mystery of AGND and DGND Pins on ADCs',
      excerpt: 'The AGND and DGND designations on a mixed-signal converter indicate which internal silicon domains those bond wires serve; they are NOT an instruction to split the system PCB ground plane. Splitting the ground plane underneath digital lines forces high-frequency return currents to detour around the slot, forming a radiating slot antenna and inducing ground potential differences exceeding 300 mV that can latch up or destroy the ADC. Instead, partition analog and digital circuitry physically over a single continuous solid ground plane and tie both AGND and DGND pins directly to that plane at the IC.',
      glossary: [
        ['bond wires', 'dây liên kết siêu mảnh bên trong vỏ chip nối đế silicon ra chân'],
        ['detour around the slot', 'chạy vòng đường dài quanh khe cắt trên mặt đất'],
        ['latch up', 'hiện tượng chốt ngắn mạch ký sinh làm treo/cháy IC CMOS']
      ],
      questions: [
        { q: 'What do AGND and DGND pin labels actually refer to according to ADI MT-031?', opts: ['Two completely isolated PCB ground planes', 'Internal analog and digital bond-wire domains inside the IC', 'Positive and negative power rails', 'Chassis earth connections'], ans: 1, exp: 'MT-031 nhấn mạnh AGND/DGND chỉ là phân tách dây nội bộ bên trong chip, KHÔNG phải lệnh cắt đôi mặt phẳng GND PCB.' },
        { q: 'What is the recommended layout practice for most mixed-signal boards?', opts: ['Cut a wide slot under the ADC', 'Partition analog and digital components over one continuous solid ground plane', 'Connect AGND through a 100 Ω resistor', 'Leave DGND floating'], ans: 1, exp: 'Phân vùng linh kiện Analog & Digital riêng biệt trên cùng 1 mặt phẳng Solid GND liền mạch và nối cả AGND/DGND tại bụng chip.' }
      ]
    },
    {
      id: 'ds-05',
      source: 'Murata SimSurfing — MLCC Dielectric & DC Bias Technical Guide',
      cefr: 'B2',
      title: '5. Class I (C0G/NP0) vs Class II (X7R/X5R) DC Bias Loss',
      excerpt: 'High-permittivity Class II ceramic capacitors (X5R, X7R) rely on ferroelectric barium titanate dielectrics. When a steady DC bias voltage is applied, dipole alignment restricts polarization mobility, causing effective capacitance to drop by 40% to 80% depending on package size and voltage rating. By contrast, Class I temperature-compensating C0G/NP0 capacitors exhibit virtually zero DC bias loss, no aging, and ±30 ppm/°C stability—making them mandatory for crystal load networks, precision filters, and RF matching.',
      glossary: [
        ['high-permittivity', 'hằng số điện môi rất cao (cho dung lượng lớn trong vỏ nhỏ)'],
        ['dipole alignment', 'sự định hướng khóa chặt các lưỡng cực điện dưới áp DC'],
        ['temperature-compensating', 'bù nhiệt ổn định cực cao (Class I C0G/NP0)']
      ],
      questions: [
        { q: 'Which MLCC dielectric suffers practically ZERO capacitance loss under DC bias?', opts: ['Y5V', 'X5R', 'X7R', 'C0G / NP0 (Class I)'], ans: 3, exp: 'Tụ Class I C0G/NP0 không bị suy giảm DC Bias và ổn định ±30 ppm/°C.' },
        { q: 'Where are C0G/NP0 capacitors mandatory?', opts: ['Bulk 100 µF power input storage', 'Crystal load caps, precision analog filters, and RF matching', 'Motor bridge snubbers only', 'LED current limiting'], ans: 1, exp: 'Thạch anh, lọc analog chính xác và mạng phối hợp RF bắt buộc dùng C0G/NP0.' }
      ]
    },
    {
      id: 'ds-06',
      source: 'Espressif ESP32-S3 Hardware Design Guidelines & TI SWRA117',
      cefr: 'B2–C1',
      title: '6. RF 50 Ω Feedline, Harmonic Filtering & Enclosure Detuning',
      excerpt: 'The RF feedline between the wireless SoC and the antenna must maintain a controlled 50 Ω characteristic impedance over an unbroken L2 ground plane, flanked by stitching vias spaced at λ/20 or closer. A dedicated pi-matching footprint should be placed adjacent to the antenna feed point for VNA tuning. Because a plastic enclosure lowers antenna resonant frequency by 100 to 200 MHz, final return-loss verification (S11 ≤ −10 dB) must always be performed with the PCB fully assembled inside its production housing.',
      glossary: [
        ['flanked by stitching vias', 'kẹp dọc hai bên bởi hàng via khâu đất (Via Fence)'],
        ['resonant frequency', 'tần số cộng hưởng phát xạ tối ưu của ăng-ten'],
        ['production housing', 'vỏ hộp nhựa/sản phẩm hoàn chỉnh cuối cùng']
      ],
      questions: [
        { q: 'How does a plastic enclosure typically affect a 2.4 GHz PCB antenna?', opts: ['Raises resonance by 500 MHz', 'Lowers resonance by 100–200 MHz (detuning)', 'Has zero effect because plastic is non-conductive', 'Eliminates the need for a ground plane'], ans: 1, exp: 'Hằng số điện môi vỏ nhựa kéo tần số cộng hưởng tụt xuống 100–200 MHz, nên phải tune lại trong vỏ thật.' },
        { q: 'What S11 target confirms at least 90% power transfer into the antenna?', opts: ['S11 ≥ 0 dB', 'S11 ≤ −3 dB', 'S11 ≤ −10 dB', 'S11 = +10 dB'], ans: 2, exp: 'S11 ≤ −10 dB tương ứng ≤ 10% công suất phản xạ (> 90% truyền ra ăng-ten).' }
      ]
    },
    {
      id: 'ds-07',
      source: 'Texas Instruments SLUA271 & IPC-7525 — QFN Stencil & Thermal Pad Design',
      cefr: 'C1',
      title: '7. Preventing QFN Floating, Voids & Stencil Paste Clogging',
      excerpt: 'Applying 100% solder paste coverage over a large QFN exposed thermal pad often traps flux outgassing and causes the package to float during reflow, resulting in open peripheral signal pins. TI SLUA271 recommends segmenting the thermal pad stencil aperture into a windowpane grid yielding 50% to 70% paste coverage, combined with an ENIG surface finish to avoid HASL pad crowning. For fine-pitch lead fingers, verify that stencil aperture Area Ratio remains ≥ 0.66 per IPC-7525 to guarantee consistent paste release.',
      glossary: [
        ['flux outgassing', 'khí bay hơi thoát ra từ chất trợ hàn trong lò reflow 250°C'],
        ['windowpane grid', 'chia lỗ mở kem hàn thành các ô cửa sổ có rãnh thoát khí'],
        ['paste release', 'khả năng nhả sạch kem hàn từ lưới thép stencil xuống pad']
      ],
      questions: [
        { q: 'What defect is caused by 100% solder paste on a QFN exposed pad?', opts: ['Lower thermal conductivity only', 'Flux entrapment, high voiding, and chip floating causing open outer pins', 'Improved solder mask web', 'Higher Area Ratio'], ans: 1, exp: '100% kem hàn ở bụng QFN giữ bọt khí flux và nâng nổi con chip làm hở hàng loạt chân tín hiệu viền ngoài.' },
        { q: 'What minimum Stencil Area Ratio does IPC-7525 specify for reliable paste release?', opts: ['0.30', '0.50', '0.66', '1.50'], ans: 2, exp: 'IPC-7525 quy định Area Ratio ≥ 0.66 (và Aspect Ratio ≥ 1.5).' }
      ]
    },
    {
      id: 'ds-08',
      source: 'FreeRTOS Official Docs & Linux Kernel Device Tree Documentation',
      cefr: 'B2–C1',
      title: '8. FreeRTOS ISR-Safe APIs & Deterministic Deferred Processing',
      excerpt: 'Never invoke blocking FreeRTOS APIs such as xQueueSend() or xSemaphoreTake() from an interrupt service routine, because ISRs cannot enter the Blocked state and doing so will assert or corrupt the scheduler. Always call the interrupt-safe variant ending in FromISR, inspect the pxHigherPriorityTaskWoken flag, and invoke portYIELD_FROM_ISR() so the highest-priority woken task executes immediately upon interrupt exit.',
      glossary: [
        ['blocking API', 'hàm có thể đưa tác vụ vào trạng thái ngủ chờ (cấm gọi trong ngắt)'],
        ['interrupt-safe variant', 'biến thể hàm an toàn cho ngắt kết thúc bằng FromISR'],
        ['upon interrupt exit', 'ngay tại thời điểm thoát trình phục vụ ngắt']
      ],
      questions: [
        { q: 'Why must xQueueSend() NEVER be called inside an ISR?', opts: ['It uses floating-point math', 'An ISR cannot block, so calling blocking APIs corrupts the scheduler', 'It disables DMA permanently', 'It clears Flash memory'], ans: 1, exp: 'Ngắt (ISR) không phải là Task nên không thể vào trạng thái Blocked; bắt buộc dùng bản FromISR.' },
        { q: 'What is the purpose of calling portYIELD_FROM_ISR(xHigherPriorityTaskWoken)?', opts: ['To reboot the MCU', 'To trigger an immediate context switch to the newly woken higher-priority task on ISR exit', 'To pause all interrupts for 10 ms', 'To free heap memory'], ans: 1, exp: 'Kích hoạt PendSV để chuyển ngữ cảnh ngay lập tức sang Task ưu tiên cao vừa được đánh thức khi thoát ngắt.' }
      ]
    }
  ];

  // 12 Kịch bản Giao tiếp & Viết Kỹ sư (Engineering Workplace Comm & Writing)
  const engineeringCommLabs = [
    {
      id: 'ec-01',
      cat: 'Daily Standup',
      title: '1. Báo cáo Tiến độ & Blocker trong Daily Standup (Agile Hardware/FW)',
      situation: 'Cuộc họp 15 phút buổi sáng với Tech Lead quốc tế báo cáo tiến độ Driver SPI DMA & kẹt bảng Stackup.',
      en: 'Yesterday I completed the SPI DMA ring-buffer driver for the W25Q128 Flash and verified zero CRC16 errors across 10,000 cycles. Today I am integrating the INA226 power monitor over I2C. My only blocker is waiting for the fab house to confirm the JLC04161H-3313 90-ohm USB trace width before I freeze Rev B Gerbers.',
      vi: 'Hôm qua tôi đã hoàn thành driver SPI DMA bộ đệm vòng cho Flash W25Q128 và kiểm chứng 0 lỗi CRC16 qua 10.000 chu kỳ. Hôm nay tôi tích hợp cảm biến công suất INA226 qua I2C. Điểm nghẽn duy nhất là đang chờ xưởng xác nhận bề rộng dây USB 90 ohm của stackup JLC04161H-3313 trước khi chốt Gerber bản B.',
      keyChunks: ['verified zero CRC errors across...', 'My only blocker is waiting for...', 'before I freeze Rev B Gerbers']
    },
    {
      id: 'ec-02',
      cat: 'PCB Design Review',
      title: '2. Bảo vệ Quyết định Chọn Stackup 4 Lớp Rick Hartley (Sig/GND/GND/Sig)',
      situation: 'Giải trình trước nhóm phần cứng lý do chọn 4L-B thay vì 4L-A truyền thống.',
      en: 'I opted for a Signal+Power / GND / GND / Signal+Power stackup rather than placing a dedicated power plane on L3. Since the 1.1 mm core offers negligible inter-plane capacitance anyway, giving both outer layers an unbroken adjacent ground reference cuts EMI by roughly 15 dB and simplifies return-via transitions.',
      vi: 'Tôi chọn cấu trúc Signal+Power / GND / GND / Signal+Power thay vì đặt 1 mặt nguồn riêng trên L3. Vì lõi 1.1 mm vốn cho điện dung liên phẳng không đáng kể, việc cấp mặt đất tham chiếu liền mạch ngay sát cả 2 lớp ngoài giúp giảm EMI khoảng 15 dB và đơn giản hóa đường hồi lưu qua via.',
      keyChunks: ['I opted for... rather than...', 'offers negligible inter-plane capacitance', 'cuts EMI by roughly 15 dB']
    },
    {
      id: 'ec-03',
      cat: 'Hardware Bug Report',
      title: '3. Viết Bug Report Chuyên nghiệp (Buck Ringing & Reset Ngẫu nhiên)',
      situation: 'Gửi báo cáo phân tích nguyên nhân gốc kèm ảnh đo Oscilloscope lên Jira/GitHub Issue.',
      en: 'Summary: Intermittent MCU brown-out resets under 2 A step load. Measurement: Using a ground-spring probe on the SW node, we observed 38 V ringing at 165 MHz exceeding the regulator rating. Root Cause: Input decoupling cap C12 sits 16 mm away across a single via. Proposed Fix: Relocate C12 within 2 mm of VIN/PGND on Top copper and add a 4.7 Ω boot resistor.',
      vi: 'Tóm tắt: MCU reset tụt áp ngẫu nhiên khi tải bước 2 A. Đo đạc: Dùng que đo lò xo nối mass tại nút SW thấy rung chuông 38 V ở 165 MHz vượt định mức IC. Nguyên nhân gốc: Tụ lọc đầu vào C12 đặt xa 16 mm qua 1 via đơn. Khắc phục đề xuất: Dời C12 vào trong 2 mm sát chân VIN/PGND trên lớp Top và thêm trở boot 4.7 Ω.',
      keyChunks: ['Intermittent ... under step load', 'Using a ground-spring probe, we observed...', 'Root Cause / Proposed Fix']
    },
    {
      id: 'ec-04',
      cat: 'Email Xưởng PCBA',
      title: '4. Viết Email Trao đổi với Nhà máy PCB về ENIG, Impedance & Stencil QFN',
      situation: 'Gửi yêu cầu kỹ thuật rõ ràng cho kỹ sư EQ (Engineering Query) của xưởng gia công.',
      en: 'Hi Engineering Team, for order #PCB-2048 please fabricate using stackup JLC04161H-3313 with ENIG surface finish (IPC-4552B) due to the 0.5 mm pitch QFN-48. Controlled impedance ±10% applies to 50 Ω RF traces on L1 and 90 Ω USB pairs. Please confirm our 60% windowpane paste stencil on U1 thermal pad is acceptable prior to production.',
      vi: 'Chào đội Kỹ thuật, với đơn hàng #PCB-2048 vui lòng gia công theo stackup JLC04161H-3313 kèm hoàn thiện bề mặt ENIG (IPC-4552B) do có chip QFN-48 bước chân 0.5 mm. Kiểm soát trở kháng ±10% áp dụng cho dây RF 50 Ω trên L1 và cặp USB 90 Ω. Vui lòng xác nhận lưới paste 60% trên bụng tản nhiệt U1 đạt yêu cầu trước khi chạy sản xuất.',
      keyChunks: ['please fabricate using stackup...', 'Controlled impedance ±10% applies to...', 'prior to production']
    },
    {
      id: 'ec-05',
      cat: 'Phỏng vấn Kỹ sư',
      title: '5. Trả lời Câu hỏi Phỏng vấn Tiếng Anh: "Tell me about a tough hardware bug you solved"',
      situation: 'Cấu trúc STAR chuẩn Band 8.0 cho vòng phỏng vấn công ty nước ngoài (Bosch, Renesas, Qualcomm, Marvell).',
      en: 'On a 24-bit load-cell board, readings drifted by ±40 counts whenever Wi-Fi transmitted. Rather than guessing, I measured the ground rail with a near-field probe and discovered our split AGND/DGND slot was forcing SPI return currents to loop around the analog front end. By unifying into a single solid ground plane with strict functional partitioning and swapping X7R input caps for C0G, the noise dropped below ±2 counts.',
      vi: 'Trên một bo cân điện tử 24-bit, giá trị đọc bị nhiễu ±40 counts mỗi khi Wi-Fi phát sóng. Thay vì đoán mò, tôi đo mặt đất bằng đầu dò trường gần và phát hiện rãnh cắt AGND/DGND ép dòng hồi lưu SPI chạy vòng quanh tầng analog. Khi hợp nhất thành một mặt phẳng GND đặc kết hợp phân vùng chặt chẽ và đổi tụ X7R sang C0G, nhiễu giảm xuống dưới ±2 counts.',
      keyChunks: ['Rather than guessing, I measured...', 'was forcing return currents to...', 'By unifying into..., the noise dropped below...']
    },
    {
      id: 'ec-06',
      cat: 'Phỏng vấn Kỹ sư',
      title: '6. Trả lời Phỏng vấn: Giải thích `volatile` và `Priority Inversion` mạch lạc bằng Tiếng Anh',
      situation: 'Chứng minh cả nền tảng Firmware vững chắc lẫn khả năng diễn đạt học thuật C1.',
      en: 'The volatile qualifier instructs the compiler not to cache a variable in a CPU register because hardware peripherals or ISRs can mutate it asynchronously. Meanwhile, priority inversion occurs when a high-priority task waits for a mutex held by a low-priority task that gets preempted by a medium-priority task—which we solve via FreeRTOS priority inheritance.',
      vi: 'Từ khóa volatile báo trình biên dịch không giữ biến trong thanh ghi CPU vì ngoại vi phần cứng hoặc ngắt có thể làm thay đổi nó bất đồng bộ. Trong khi đó, đảo ngược ưu tiên xảy ra khi tác vụ ưu tiên cao chờ mutex do tác vụ ưu tiên thấp giữ nhưng lại bị tác vụ ưu tiên trung bình chiếm quyền — ta giải quyết bằng cơ chế kế thừa ưu tiên của FreeRTOS.',
      keyChunks: ['instructs the compiler not to cache...', 'can mutate it asynchronously', 'gets preempted by...']
    },
    {
      id: 'ec-07',
      cat: 'Code Review / PR',
      title: '7. Viết Pull Request Description & Code Review Comment Chuyên nghiệp',
      situation: 'Gửi PR nâng cấp Firmware Bootloader hoặc nhận xét code của đồng nghiệp mang tính xây dựng.',
      en: 'This PR adds CRC32 image verification before relocating SCB->VTOR to prevent booting a corrupted OTA image. Suggestion on line 84: since g_rx_head is updated inside the UART RX ISR, please declare it volatile or use atomic load/store to avoid stale reads under -O2 optimization.',
      vi: 'PR này bổ sung kiểm tra CRC32 trước khi dời SCB->VTOR nhằm ngăn khởi động ảnh OTA bị hỏng. Góp ý dòng 84: vì g_rx_head được cập nhật trong ngắt nhận UART, vui lòng khai báo volatile hoặc dùng thao tác atomic để tránh đọc giá trị cũ khi bật tối ưu hóa -O2.',
      keyChunks: ['This PR adds... to prevent...', 'Suggestion on line ...: since..., please...', 'to avoid stale reads under -O2']
    },
    {
      id: 'ec-08',
      cat: 'PCB Design Review',
      title: '8. Trao đổi về An toàn Điện lưới IEC 62368-1 & Khoét Rãnh Creepage',
      situation: 'Review bo nguồn 230 VAC có Optocoupler cách ly với kỹ sư An toàn sản phẩm (Compliance Engineer).',
      en: 'Although IPC-2221B Table 6-1 lists 2.5 mm for 325 V peak bare conductors, mains certification falls under IEC 62368-1. Because we cannot rely on solder mask as reinforced insulation, we widened primary-to-secondary clearance to 6.5 mm and added a 2 mm routed air slot directly beneath the optocoupler.',
      vi: 'Dù bảng 6-1 của IPC-2221B nêu 2.5 mm cho dây trần 325 V đỉnh, chứng nhận điện lưới tuân theo IEC 62368-1. Vì không thể dựa vào lớp mực xanh làm cách ly tăng cường, nhóm đã mở rộng khe hở sơ cấp–thứ cấp lên 6.5 mm và khoét rãnh khí rộng 2 mm ngay dưới bụng optocoupler.',
      keyChunks: ['Although ... lists..., certification falls under...', 'cannot rely on solder mask as reinforced insulation', 'added a 2 mm routed air slot']
    },
    {
      id: 'ec-09',
      cat: 'Bring-up & Lab',
      title: '9. Ghi Nhật ký Bring-up (Bring-up Log) & Bàn giao Bản Mẫu cho Đội Firmware',
      situation: 'Viết ghi chú bàn giao mạch Rev A đã qua kiểm chứng nguồn và xung nhịp.',
      en: 'Board #03 passed cold continuity checks and drew 18 mA idle on the 12 V bench supply. Both 5 V and 3.3 V rails sit within ±1% with under 18 mVpp ripple measured via ground spring. SWD enumeration succeeded and the 8 MHz HSE crystal locks cleanly; the board is now cleared for peripheral firmware bring-up.',
      vi: 'Bo #03 đã qua kiểm tra thông mạch nguội và ăn dòng không tải 18 mA trên nguồn lab 12 V. Cả đường 5 V và 3.3 V đạt sai số trong ±1% với gợn sóng dưới 18 mVpp đo bằng lò xo mass. SWD nhận chip thành công và thạch anh 8 MHz dao động ổn định; bo sẵn sàng bàn giao chạy firmware ngoại vi.',
      keyChunks: ['passed cold continuity checks', 'sit within ±1% with under ... mVpp ripple', 'is now cleared for...']
    },
    {
      id: 'ec-10',
      cat: 'RF & EMC Pre-Compliance',
      title: '10. Trình bày Kết quả Đo VNA & Near-Field EMC với Quản lý Dự án',
      situation: 'Giải thích rõ vì sao cần tinh chỉnh mạng Matching RF trong vỏ nhựa trước khi gửi đi chứng nhận FCC/CE.',
      en: 'On the bare PCB, the 2.4 GHz inverted-F antenna peaked at 2.45 GHz, but assembling the ABS enclosure detuned resonance down to 2.28 GHz. After replacing the shunt capacitor in the pi-network with a 1.8 pF high-Q C0G part, in-enclosure S11 improved from −3.2 dB to −15.4 dB, restoring over 97% radiated efficiency.',
      vi: 'Trên bo trần, ăng-ten IFA 2.4 GHz đạt đỉnh ở 2.45 GHz nhưng khi lắp vỏ nhựa ABS tần số cộng hưởng bị tụt xuống 2.28 GHz. Sau khi thay tụ nhánh song song trong mạng pi bằng tụ 1.8 pF C0G High-Q, S11 trong vỏ thật cải thiện từ −3.2 dB lên −15.4 dB, khôi phục trên 97% hiệu suất phát xạ.',
      keyChunks: ['detuned resonance down to...', 'improved from ... dB to ... dB', 'restoring over ...% efficiency']
    },
    {
      id: 'ec-11',
      cat: 'Supply Chain & BOM',
      title: '11. Đàm phán Thay thế Linh kiện Hết hàng (NRND / Alternate Approval)',
      situation: 'Phản hồi bộ phận mua hàng (Procurement) khi nhà cung cấp đề xuất đổi tụ MLCC X7R sang mã khác.',
      en: 'Before approving the alternate 10 µF capacitor from procurement, please send its DC-bias curve at 5 V DC and confirm it is X7R in an 0805 or larger case. Nominal capacitance alone is insufficient because a smaller 0402 package could lose over 70% of its effective capacitance and destabilize the buck control loop.',
      vi: 'Trước khi duyệt mã tụ 10 µF thay thế từ bộ phận mua hàng, vui lòng gửi đường cong DC-bias tại 5 V DC và xác nhận đúng chuẩn X7R vỏ 0805 trở lên. Chỉ nhìn dung lượng danh định là không đủ vì vỏ 0402 nhỏ hơn có thể mất trên 70% dung lượng thật và làm mất ổn định vòng điều khiển Buck.',
      keyChunks: ['Before approving the alternate..., please confirm...', 'Nominal capacitance alone is insufficient because...', 'destabilize the control loop']
    },
    {
      id: 'ec-12',
      cat: 'Phỏng vấn Kỹ sư',
      title: '12. Giới thiệu Bản thân & Định hướng Kỹ sư Phần cứng–Firmware Song ngữ (IELTS 8.0 Style)',
      situation: 'Mở đầu buổi phỏng vấn kỹ thuật một cách tự tin, mạch lạc, đúng trọng tâm giá trị mang lại.',
      en: 'I specialize in end-to-end embedded product development, bridging bare-metal/RTOS firmware on ARM Cortex-M with 4-layer EMC-compliant PCB design. Because I work directly across both schematics and low-level drivers, I can diagnose hardware-software boundary issues rapidly—from oscilloscope ringing and ESD clamping right up to DMA ring buffers and Embedded Linux.',
      vi: 'Tôi chuyên sâu về phát triển sản phẩm nhúng trọn gói, kết nối giữa firmware bare-metal/RTOS trên ARM Cortex-M với thiết kế PCB 4 lớp đạt chuẩn EMC. Nhờ làm trực tiếp cả sơ đồ mạch lẫn driver tầng thấp, tôi có thể chẩn đoán rất nhanh các lỗi giao thoa phần cứng–phần mềm — từ rung chuông oscilloscope và kẹp ESD cho tới bộ đệm vòng DMA và Embedded Linux.',
      keyChunks: ['I specialize in end-to-end...', 'bridging ... with ...', 'diagnose hardware-software boundary issues rapidly']
    }
  ];

  // Đẩy +120 từ mới vào EMBEDDED_DATA.embeddedVocab (tránh trùng từ)
  if (window.LexiApp.EMBEDDED_DATA && Array.isArray(window.LexiApp.EMBEDDED_DATA.embeddedVocab)) {
    const existing = new Set(window.LexiApp.EMBEDDED_DATA.embeddedVocab.map((v) => String(v.word || '').toLowerCase()));
    // Gán nhóm mặc định cho 81 từ cũ nếu chưa có group
    window.LexiApp.EMBEDDED_DATA.embeddedVocab.forEach((v) => {
      if (!v.group) v.group = 'Core Embedded';
    });
    extraTechVocab.forEach((v) => {
      if (!existing.has(v.word.toLowerCase())) {
        window.LexiApp.EMBEDDED_DATA.embeddedVocab.push(v);
        existing.add(v.word.toLowerCase());
      }
    });
  }

  window.LexiApp.DUAL_TRACK_BRIDGE = {
    dailyDualPlan,
    extraTechVocabCount: extraTechVocab.length,
    datasheetReadingLabs,
    engineeringCommLabs
  };
})();
