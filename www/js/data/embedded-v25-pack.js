window.LexiApp = window.LexiApp || {};

/* Bản mở rộng kiến thức song song v25:
 * - Tiếng Anh: +25 từ vựng Datasheet/Kỹ thuật Nhúng (60 -> 85 từ) & +10 chủ đề Giao tiếp Công việc/Kỹ sư (15 -> 25 chủ đề)
 * - Lập trình Nhúng: +4 Sổ tay Lý thuyết Chuyên sâu (14 -> 18 Sổ tay) & +4 Bài Code tay đa dạng (34 -> 38 bài)
 */
(function () {
  const data = window.LexiApp.EMBEDDED_DATA;
  const labs = window.LexiApp.EMBEDDED_CODING_LABS;
  const ivKit = window.LexiApp.EMBEDDED_INTERVIEW_KIT;
  if (!data || !labs || !ivKit) return;

  // =========================================================================
  // 1. +25 TỪ VỰNG KỸ THUẬT NHÚNG & DATASHEET (60 -> 85 TỪ)
  // =========================================================================
  const EXTRA_VOCAB = [
    { word: 'hysteresis', ipa: '/ˌhɪs.təˈriː.sɪs/', pos: 'n', meaning: 'độ trễ hai ngưỡng (chống rung chuyển mạch)', example: 'Add hysteresis to the comparator so the relay does not chatter near the threshold.', exampleVi: 'Thêm độ trễ hysteresis vào bộ so sánh để rơ-le không đóng ngắt liên hồi gần ngưỡng.' },
    { word: 'slew rate', ipa: '/sluː reɪt/', pos: 'n', meaning: 'tốc độ biến thiên điện áp (V/µs)', example: 'Lowering the GPIO slew rate helps reduce high-frequency EMI noise on the PCB.', exampleVi: 'Giảm tốc độ sườn xung GPIO giúp giảm nhiễu điện từ EMI tần số cao trên mạch PCB.' },
    { word: 'brown-out', ipa: '/ˈbraʊn.aʊt/', pos: 'n', meaning: 'sụt áp nguồn tạm thời (kích hoạt BOR reset)', example: 'Enable the Brown-Out Reset detector to prevent Flash corruption when the battery drops.', exampleVi: 'Hãy bật mạch phát hiện sụt áp BOR để tránh hỏng dữ liệu Flash khi pin tụt áp.' },
    { word: 'footprint', ipa: '/ˈfʊt.prɪnt/', pos: 'n', meaning: 'chân đồng linh kiện trên mặt PCB', example: 'Always verify the IC footprint against the mechanical drawing in the datasheet.', exampleVi: 'Luôn đối chiếu chân hàn PCB với bản vẽ cơ khí trong datasheet.' },
    { word: 'decoupling', ipa: '/diːˈkʌp.lɪŋ/', pos: 'n', meaning: 'lọc tách nhiễu nguồn cao tần', example: 'Place a 100nF decoupling capacitor as close as possible to each VDD pin.', exampleVi: 'Đặt tụ lọc tách nhiễu 100nF càng sát mỗi chân VDD càng tốt.' },
    { word: 'jitter', ipa: '/ˈdʒɪt.ər/', pos: 'n', meaning: 'độ lệch pha / sai lệch thời gian ngẫu nhiên của xung nhịp', example: 'High interrupt jitter can degrade motor control loop stability.', exampleVi: 'Độ dao động thời gian ngắt cao có thể làm giảm độ ổn định vòng điều khiển động cơ.' },
    { word: 'latency', ipa: '/ˈleɪ.tən.si/', pos: 'n', meaning: 'độ trễ phản hồi', example: 'Cortex-M achieves deterministic 12-cycle interrupt latency.', exampleVi: 'Lõi Cortex-M đạt độ trễ đáp ứng ngắt xác định là 12 chu kỳ xung nhịp.' },
    { word: 'throughput', ipa: '/ˈθruː.pʊt/', pos: 'n', meaning: 'thông lượng truyền dữ liệu thực tế', example: 'Using DMA instead of polling significantly improves SPI throughput.', exampleVi: 'Dùng DMA thay cho polling giúp tăng thông lượng truyền SPI đáng kể.' },
    { word: 'race condition', ipa: '/reɪs kənˈdɪʃ.ən/', pos: 'n', meaning: 'lỗi tranh chấp truy cập tài nguyên dùng chung', example: 'Protect the shared ring buffer or use atomic operations to avoid a race condition.', exampleVi: 'Bảo vệ bộ đệm vòng dùng chung hoặc dùng thao tác nguyên tử để tránh lỗi tranh chấp.' },
    { word: 'deadlock', ipa: '/ˈded.lɒk/', pos: 'n', meaning: 'khóa chết (hai tác vụ chờ tài nguyên của nhau vĩnh viễn)', example: 'Acquiring mutexes in a fixed global order prevents deadlock in FreeRTOS.', exampleVi: 'Lấy khóa Mutex theo một thứ tự cố định giúp ngăn chặn khóa chết trong FreeRTOS.' },
    { word: 'memory leak', ipa: '/ˈmem.ər.i liːk/', pos: 'n', meaning: 'rò rỉ bộ nhớ (cấp phát mà không giải phóng)', example: 'Static memory pools eliminate dynamic memory leaks in long-running firmware.', exampleVi: 'Bộ nhớ khối tĩnh loại bỏ hoàn toàn rò rỉ bộ nhớ trong firmware chạy dài ngày.' },
    { word: 'endianness', ipa: '/ˈen.di.ən.nəs/', pos: 'n', meaning: 'thứ tự lưu byte (Little-Endian vs Big-Endian)', example: 'Always document the byte endianness when defining a binary UART protocol.', exampleVi: 'Luôn ghi rõ thứ tự byte khi định nghĩa giao thức truyền nhị phân UART.' },
    { word: 'alignment', ipa: '/əˈlaɪn.mənt/', pos: 'n', meaning: 'căn lề địa chỉ bộ nhớ', example: 'Unaligned 32-bit word access causes a UsageFault on Cortex-M0 processors.', exampleVi: 'Truy cập dữ liệu 32-bit không căn lề gây lỗi UsageFault trên vi xử lý Cortex-M0.' },
    { word: 'preemption', ipa: '/priˈemp.ʃən/', pos: 'n', meaning: 'quyền ngắt ngang / chiếm quyền CPU', example: 'Higher-priority interrupts can preempt currently executing lower-priority ISRs.', exampleVi: 'Ngắt ưu tiên cao hơn có thể cắt ngang hàm ngắt ưu tiên thấp đang chạy.' },
    { word: 'loopback', ipa: '/ˈluːp.bæk/', pos: 'n', meaning: 'chế độ tự phát – tự thu kiểm tra nội bộ', example: 'Test your CAN driver in internal loopback mode before wiring a second board.', exampleVi: 'Kiểm thử driver CAN ở chế độ tự lặp nội bộ trước khi đấu nối bo thứ hai.' },
    { word: 'impedance', ipa: '/ɪmˈpiː.dəns/', pos: 'n', meaning: 'trở kháng (tổng hợp điện trở + dung kháng + cảm kháng)', example: 'USB data lines require 90-ohm controlled differential impedance.', exampleVi: 'Đường dữ liệu USB yêu cầu trở kháng vi sai kiểm soát chuẩn 90 ôm.' },
    { word: 'attenuation', ipa: '/əˌten.juˈeɪ.ʃən/', pos: 'n', meaning: 'sự suy hao tín hiệu', example: 'Use a 10x oscilloscope probe to minimize circuit loading and signal attenuation.', exampleVi: 'Dùng que đo máy hiện sóng 10x để giảm tải lên mạch và giảm suy hao tín hiệu.' },
    { word: 'ground bounce', ipa: '/ɡraʊnd baʊns/', pos: 'n', meaning: 'nhiễu nảy đất do dòng chuyển mạch nhanh', example: 'A solid ground plane on layer 2 dramatically reduces ground bounce.', exampleVi: 'Mặt phẳng GND liền mạch trên lớp 2 làm giảm mạnh hiện tượng nhiễu nảy đất.' },
    { word: 'propagation delay', ipa: '/ˌprɒp.əˈɡeɪ.ʃən dɪˈleɪ/', pos: 'n', meaning: 'độ trễ lan truyền tín hiệu qua cổng/dây', example: 'Check the optocoupler propagation delay when designing high-speed isolated SPI.', exampleVi: 'Kiểm tra độ trễ lan truyền của opto cách ly khi thiết kế đường SPI cách ly tốc độ cao.' },
    { word: 'errata', ipa: '/ɪˈrɑː.tə/', pos: 'n', meaning: 'tài liệu đính chính lỗi phần cứng của hãng chip', example: 'Always read the silicon errata sheet when a peripheral behaves unexpectedly.', exampleVi: 'Luôn đọc tài liệu errata của hãng chip khi ngoại vi hoạt động bất thường.' },
    { word: 'wear leveling', ipa: '/weər ˈlev.əl.ɪŋ/', pos: 'n', meaning: 'kỹ thuật san đều độ mòn chu kỳ xóa Flash', example: 'ESP-IDF NVS applies wear leveling so Flash sectors last much longer.', exampleVi: 'NVS của ESP-IDF áp dụng san đều độ mòn để các vùng nhớ Flash bền hơn nhiều.' },
    { word: 'rollback', ipa: '/ˈrəʊl.bæk/', pos: 'n', meaning: 'tự động khôi phục về phiên bản cũ khi bản mới lỗi', example: 'A dual-slot OTA bootloader triggers automatic rollback if the new firmware fails self-test.', exampleVi: 'Bootloader OTA 2 phân vùng tự động quay về bản cũ nếu firmware mới trượt bước tự kiểm tra.' },
    { word: 'bring-up', ipa: '/ˈbrɪŋ.ʌp/', pos: 'n', meaning: 'quy trình kiểm tra và kích hoạt mạch mới hàn lần đầu', example: 'Follow a current-limited power-on checklist during initial PCB bring-up.', exampleVi: 'Tuân thủ bảng kiểm tra cấp nguồn giới hạn dòng khi đóng điện mạch mới lần đầu.' },
    { word: 'deterministic', ipa: '/dɪˌtɜː.mɪˈnɪs.tɪk/', pos: 'adj', meaning: 'có thời gian phản hồi xác định, đoán trước được', example: 'Real-time systems require deterministic response times rather than maximum average speed.', exampleVi: 'Hệ thống thời gian thực đòi hỏi thời gian đáp ứng xác định hơn là tốc độ trung bình tối đa.' },
    { word: 'hardware-in-the-loop', ipa: '/ˈhɑːd.weər ɪn ðə luːp/', pos: 'n', meaning: 'kiểm thử tự động trên phần cứng thật (HIL)', example: 'Our CI pipeline runs automated hardware-in-the-loop tests on an STM32 board every night.', exampleVi: 'Hệ thống CI của chúng tôi chạy kiểm thử tự động trên bo STM32 thật mỗi đêm.' }
  ];

  const existingVocabWords = new Set((data.embeddedVocab || []).map((v) => v.word.toLowerCase()));
  EXTRA_VOCAB.forEach((v) => {
    if (!existingVocabWords.has(v.word.toLowerCase())) {
      data.embeddedVocab.push(v);
    }
  });

  // =========================================================================
  // 2. +10 CHỦ ĐỀ GIAO TIẾP CÔNG VIỆC & KỸ SƯ NHÚNG (15 -> 25 CHỦ ĐỀ)
  // =========================================================================
  const EXTRA_COMM = [
    {
      id: 'c16', num: 16, level: 'Tháng 7 · Đi làm',
      title: 'Họp Stand-up hàng ngày (Daily Stand-up Meeting)',
      tip: 'Cấu trúc 3 ý vàng chuẩn công ty công nghệ: Yesterday (đã làm gì) → Today (hôm nay làm gì) → Blockers (đang vướng gì).',
      lines: [
        { en: 'Yesterday, I finished the UART DMA ring buffer driver and verified it on a logic analyzer.', vi: 'Hôm qua mình đã hoàn thành driver UART DMA ring buffer và kiểm chứng trên Logic Analyzer.' },
        { en: 'Today, I will integrate the CRC16 frame parser and write unit tests.', vi: 'Hôm nay mình sẽ tích hợp bộ giải mã khung CRC16 và viết unit test.' },
        { en: 'I have one blocker: I need the updated pinout schematic from the hardware team.', vi: 'Mình có một vướng mắc: mình cần sơ đồ chân cập nhật từ nhóm phần cứng.' }
      ]
    },
    {
      id: 'c17', num: 17, level: 'Tháng 7 · Đi làm',
      title: 'Hỏi cách sửa lỗi mạch / Firmware với kỹ sư Senior',
      tip: 'Luôn nêu rõ: triệu chứng thật + bạn đã đo kiểm những gì rồi mới hỏi gợi ý — tránh hỏi chung chung "nó không chạy".',
      lines: [
        { en: 'Excuse me, could you take a quick look at this I2C issue when you have five minutes?', vi: 'Xin lỗi anh, khi nào rảnh 5 phút anh xem giúp em lỗi I2C này được không ạ?' },
        { en: 'I already checked the 3.3V rail and 4.7k pull-ups, but the sensor still returns a NACK on address 0x76.', vi: 'Em đã đo nguồn 3.3V và trở kéo 4.7k rồi nhưng cảm biến vẫn trả NACK ở địa chỉ 0x76.' },
        { en: 'Let us check if the SDO pin is tied high—that shifts the address to 0x77.', vi: 'Cùng kiểm tra xem chân SDO có đang kéo lên cao không — nếu có thì địa chỉ đổi sang 0x77 đấy.' }
      ]
    },
    {
      id: 'c18', num: 18, level: 'Tháng 8 · Phần cứng',
      title: 'Trao đổi Review Sơ đồ Nguyên lý & PCB (Design Review)',
      tip: 'Nhấn mạnh các từ khóa chuyên ngành: decoupling cap, ground plane, impedance, clearance, thermal relief.',
      lines: [
        { en: 'For this 4-layer stackup, I kept layer 2 as an unbroken solid ground plane.', vi: 'Với cấu trúc 4 lớp này, tôi giữ lớp 2 là mặt phẳng GND đặc liền mạch.' },
        { en: 'Good call. Please also move the TVS diode right next to the USB-C connector.', vi: 'Làm tốt lắm. Bạn nhớ dời thêm diode TVS sát ngay cổng USB-C nữa nhé.' },
        { en: 'Got it—I will update the layout, re-run DRC, and regenerate the Gerber files today.', vi: 'Đã rõ — mình sẽ cập nhật layout, chạy lại DRC và xuất lại file Gerber ngay hôm nay.' }
      ]
    },
    {
      id: 'c19', num: 19, level: 'Tháng 8 · Giao tiếp xưởng',
      title: 'Gửi Email xác nhận đặt mạch PCBA với nhà máy (JLCPCB / PCBWay)',
      tip: 'Ngắn gọn, lịch sự, dùng gạch đầu dòng rõ ràng cho thông số lớp đồng, linh kiện thay thế và hướng hàn chân 1.',
      lines: [
        { en: 'Hello engineering team, please confirm the pin-1 orientation of U2 before SMT assembly.', vi: 'Chào đội ngũ kỹ thuật, vui lòng xác nhận hướng chân 1 của IC U2 trước khi hàn dán SMT.' },
        { en: 'If resistor R12 is out of stock, you may substitute any 0603 10k 1% resistor.', vi: 'Nếu điện trở R12 hết hàng, các bạn có thể thay bằng bất kỳ trở 0603 10k sai số 1% nào.' },
        { en: 'Thank you for your prompt support. Please send us the final placement preview.', vi: 'Cảm ơn sự hỗ trợ nhanh chóng của các bạn. Vui lòng gửi giúp ảnh xem trước vị trí linh kiện cuối cùng.' }
      ]
    },
    {
      id: 'c20', num: 20, level: 'Tháng 9 · Code Review',
      title: 'Nhận & Phản hồi Góp ý Code Review (Git Pull Request)',
      tip: 'Giữ thái độ cầu thị, chuyên nghiệp — cảm ơn người review và xác nhận rõ điểm đã sửa.',
      lines: [
        { en: 'Thanks for catching that missing volatile qualifier on the ISR flag!', vi: 'Cảm ơn bạn đã bắt giúp lỗi thiếu từ khóa volatile trên cờ ngắt ISR nhé!' },
        { en: 'I also replaced the ODR read-modify-write with an atomic BSRR write as you suggested.', vi: 'Mình cũng đã thay phép đọc-sửa-ghi ODR bằng ghi nguyên tử BSRR như bạn gợi ý.' },
        { en: 'All unit tests pass with zero compiler warnings now. Could you please re-review?', vi: 'Tất cả unit test đã đạt với 0 cảnh báo biên dịch rồi. Bạn review lại giúp mình nhé?' }
      ]
    },
    {
      id: 'c21', num: 21, level: 'Tháng 10 · Thuyết trình',
      title: 'Thuyết trình Demo Đồ án / Sản phẩm Nhúng trong 2 phút',
      tip: 'Đi theo mạch: Mục tiêu → Kiến trúc phần cứng/firmware → Kết quả đo thực tế bằng con số!',
      lines: [
        { en: 'Today I would like to demonstrate our battery-powered industrial sensor node.', vi: 'Hôm nay mình xin demo nút cảm biến công nghiệp chạy pin của nhóm.' },
        { en: 'It runs FreeRTOS on a custom 4-layer STM32F4 board and enters Stop Mode between readings.', vi: 'Thiết bị chạy FreeRTOS trên bo STM32F4 4 lớp tự thiết kế và vào chế độ ngủ Stop giữa các lần đo.' },
        { en: 'As you can see on the multimeter, sleep current drops to 18 microamps, giving over 10 months of battery life.', vi: 'Như mọi người thấy trên đồng hồ đo, dòng ngủ tụt xuống còn 18 microampe, cho thời lượng pin hơn 10 tháng.' }
      ]
    },
    {
      id: 'c22', num: 22, level: 'Tháng 11 · TOEIC / Văn phòng',
      title: 'Báo cáo Tiến độ & Thương lượng Deadline Thực tế',
      tip: 'Không hứa liều! Nếu cần thêm thời gian đo kiểm phần cứng, hãy đề xuất phương án cụ thể.',
      lines: [
        { en: 'We completed 90% of the firmware features, but we still need two extra days for thermal stress testing.', vi: 'Chúng tôi đã hoàn thành 90% tính năng firmware nhưng cần thêm 2 ngày để chạy kiểm tra chịu nhiệt.' },
        { en: 'If we ship on Friday instead of Wednesday, we can guarantee zero field resets.', vi: 'Nếu giao vào thứ Sáu thay vì thứ Tư, chúng tôi có thể đảm bảo không bị lỗi tự reset ngoài hiện trường.' },
        { en: 'That makes sense—quality comes first. Please update the release schedule.', vi: 'Hợp lý đấy — chất lượng là trên hết. Hãy cập nhật lại lịch phát hành nhé.' }
      ]
    },
    {
      id: 'c23', num: 23, level: 'Tháng 12 · Phỏng vấn HR',
      title: 'Phỏng vấn Vòng HR: Điểm mạnh, Mục tiêu & Kỳ vọng Lương',
      tip: 'Gắn câu trả lời với năng lực thật đã làm (mạch PCB + code tay + tiếng Anh đọc tài liệu tốt).',
      lines: [
        { en: 'My biggest strength is bridging hardware and software—I can read schematics, probe signals, and debug C firmware.', vi: 'Điểm mạnh nhất của tôi là kết nối phần cứng và phần mềm — tôi đọc được mạch, đo sóng và gỡ lỗi firmware C.' },
        { en: 'In the next two years, I aim to grow into a solid Embedded Linux and Automotive software engineer.', vi: 'Trong 2 năm tới, tôi đặt mục tiêu trở thành kỹ sư phần mềm Embedded Linux và Ô tô vững chắc.' },
        { en: 'I am open to a competitive package that reflects my hands-on PCB and RTOS project portfolio.', vi: 'Tôi sẵn sàng với mức đãi ngộ cạnh tranh tương xứng với hồ sơ đồ án PCB và RTOS thực chiến của mình.' }
      ]
    },
    {
      id: 'c24', num: 24, level: 'Tháng 14 · Hướng B',
      title: 'Trao đổi Debug Hệ thống Embedded Linux qua SSH / Serial',
      tip: 'Luyện phát âm chuẩn các từ lệnh Linux: kernel, device tree, root filesystem, strace, daemon.',
      lines: [
        { en: 'After flashing the new Yocto image, the CAN gateway service failed to start on boot.', vi: 'Sau khi nạp bản Yocto mới, dịch vụ cổng CAN không tự khởi động khi bật máy.' },
        { en: 'I checked journalctl and ran strace—it turned out the vcan0 interface was not brought up yet.', vi: 'Mình đã xem journalctl và chạy strace — hóa ra giao diện mạng vcan0 chưa được bật trước.' },
        { en: 'Adding After=network-online.target to the systemd unit file fixed the race condition.', vi: 'Thêm dòng After=network-online.target vào file dịch vụ systemd đã xử lý dứt điểm lỗi này.' }
      ]
    },
    {
      id: 'c25', num: 25, level: 'Tháng 16 · IELTS Speaking',
      title: 'Thảo luận Xu hướng Công nghệ & AI (IELTS Speaking Part 3)',
      tip: 'Dùng cấu trúc quan điểm cân bằng: While AI accelerates coding... engineers still need deep fundamentals...',
      lines: [
        { en: 'While AI coding tools dramatically speed up boilerplate generation, engineers still need deep fundamentals.', vi: 'Mặc dù công cụ AI giúp tăng tốc tạo mã khung rất mạnh, kỹ sư vẫn cần nền tảng kiến thức sâu.' },
        { en: 'In safety-critical fields like automotive electronics, a single overlooked register or race condition can be dangerous.', vi: 'Trong các lĩnh vực an toàn cao như điện tử ô tô, chỉ một thanh ghi hay lỗi tranh chấp bị bỏ sót cũng rất nguy hiểm.' },
        { en: 'Therefore, combining AI productivity with rigorous hardware verification is the smartest path forward.', vi: 'Do đó, kết hợp năng suất của AI với quy trình kiểm chứng phần cứng chặt chẽ là hướng đi thông minh nhất.' }
      ]
    }
  ];

  const existingCommIds = new Set((data.basicCommTopics || []).map((c) => c.id));
  EXTRA_COMM.forEach((c) => {
    if (!existingCommIds.has(c.id)) {
      data.basicCommTopics.push(c);
    }
  });

  // =========================================================================
  // 3. +4 SỔ TAY LÝ THUYẾT CHUYÊN SÂU (hb-15 -> hb-18, TỔNG 18 SỔ TAY)
  // =========================================================================
  const EXTRA_HANDBOOKS = [
    {
      id: 'hb-15', stage: 'E2', badge: 'Build & Linker',
      title: 'Sổ tay 15: Quá Trình Biên Dịch ARM-GCC, File Startup `.s` & Linker Script `.ld`',
      summary: 'Hiểu tận gốc hành trình từ file `.c` biến thành mã máy `.bin`/`.hex` nằm trong Flash và cách phân bổ RAM/Flash không bao giờ bị tràn bí ẩn.',
      lessonIds: ['e1-l10', 'e2-l1', 'e4-l5', 'e5-l2'],
      tableHeaders: ['Bước / Thành phần', 'Vai trò kỹ thuật cốt lõi', 'Lệnh / Ký hiệu bắt buộc nhớ'],
      tableRows: [
        ['4 Giai đoạn Build', 'Tiền xử lý (`.i`) → Biên dịch C sang ASM (`.s`) → Hợp ngữ thành Object (`.o`) → Liên kết (`.elf` → `.bin`/`.hex`)', '`-E` (preprocess), `-S` (asm), `-c` (compile), `arm-none-eabi-objcopy -O binary`'],
        ['Linker Script (`.ld`)', 'Khai báo kích thước `FLASH` (`0x08000000`) & `RAM` (`0x20000000`), định vị `.isr_vector`, `.text`, `.data`, `.bss`', '`VMA` (địa chỉ chạy trong RAM) vs `LMA` (địa chỉ lưu gốc trong Flash dùng `>RAM AT>FLASH`)'],
        ['File `startup.s`', 'Chạy đầu tiên ở `Reset_Handler`: chép `.data` từ Flash (`_sidata`) sang RAM (`_sdata.._edata`), xóa `.bss` về 0, gọi `SystemInit()` rồi `main()`', 'Khởi tạo con trỏ đỉnh Stack `_estack` ở đúng địa chỉ `0x08000000`'],
        ['Đọc File `.map` & Size', 'Soi chính xác hàm/mảng nào đang ngốn Flash hoặc RAM nhiều nhất để tối ưu', '`arm-none-eabi-size -A app.elf` · `arm-none-eabi-nm --size-sort -r app.elf | head -20`'],
        ['Cờ tối ưu GCC', '`-O0` (dễ debug bước lệnh), `-Og` (tối ưu nhẹ cho debug), `-Os` (nhỏ gọn Flash), `-O2` (nhanh)', 'Luôn thêm `-ffunction-sections -fdata-sections -Wl,--gc-sections` để vứt bỏ code thừa!']
      ]
    },
    {
      id: 'hb-16', stage: 'E1', badge: 'Cheat Sheet 12 Công thức',
      title: 'Sổ tay 16: 12 Công Thức Tính Toán Nhanh Kỹ Sư Nhúng Dùng Hàng Ngày',
      summary: 'Tra nhanh chỉ trong 5 giây khi tính linh kiện mạch, cài thanh ghi Timer/ADC/UART hay tính thời lượng pin mà không cần lục lại sách giáo khoa.',
      lessonIds: ['e1-l1', 'e1-l2', 'e2-l4', 'e2-l5', 'e3-l4'],
      tableHeaders: ['Bài toán thực tế', 'Công thức chuẩn', 'Ví dụ áp dụng nhanh'],
      tableRows: [
        ['1. Trở hạn dòng LED', '`R = (V_s - V_f) / I_f`', 'Nguồn 3.3V, LED đỏ `V_f = 2.0V`, dòng `5mA` → `R = 1.3 / 0.005 = 260Ω` (chọn `330Ω`)'],
        ['2. Cầu phân áp ADC', '`V_out = V_in × R2 / (R1 + R2)`', 'Đo ắc quy 12V vào ADC 3.3V: `R1 = 33kΩ, R2 = 10kΩ` → `V_out = 2.79V` an toàn!'],
        ['3. Lọc thông thấp RC', '`f_c = 1 / (2π × R × C)` · `τ = R × C`', '`R = 10kΩ, C = 100nF` → `τ = 1ms`, tần số cắt `f_c ≈ 159 Hz`'],
        ['4. Nhiệt tản LDO', '`P = (V_in - V_out) × I` · `T_j = T_a + P × R_θJA`', '5V→3.3V @ 200mA → `P = 0.34W` (mát); 12V→3.3V @ 500mA → `P = 4.35W` (cháy — dùng Buck!)'],
        ['5. Đọc áp từ ADC 12-bit', '`V_in = (ADC_raw × V_ref) / 4095`', '`ADC = 2048`, `V_ref = 3.3V` → `V_in = 1.65V` (dùng số nguyên mV: `raw * 3300 / 4095`)'],
        ['6. Tần số Timer PWM', '`f_PWM = f_TIM / ((PSC + 1) × (ARR + 1))`', '`f_TIM = 72MHz, PSC = 71, ARR = 999` → `f_PWM = 1 kHz`, `Duty = CCR / 1000`'],
        ['7. Tụ tải thạch anh', '`C1 = C2 = 2 × (C_L - C_stray)`', 'Thạch anh `C_L = 12pF`, `C_stray ≈ 4pF` → chọn `C1 = C2 = 16pF` (15pF / 18pF)'],
        ['8. Tuổi thọ pin', '`Hours ≈ (Capacity_mAh × 0.8) / I_avg_mA`', 'Pin 2000mAh, dòng TB `0.2mA` → `8.000 giờ ≈ 333 ngày` (~11 tháng)!']
      ]
    },
    {
      id: 'hb-17', stage: 'E5', badge: 'IoT & Công nghiệp',
      title: 'Sổ tay 17: Chọn Đúng Chuẩn Truyền Thông (BLE · Wi-Fi/MQTT · LoRa · Modbus RTU)',
      summary: 'So sánh định lượng để chọn đúng công nghệ truyền tin cho từng bài toán nhà thông minh, nhà máy hay nông nghiệp — tránh chọn sai kiến trúc ngay từ đầu.',
      lessonIds: ['e2-l6', 'e5-l1', 'e5-l3', 'b2-l10'],
      tableHeaders: ['Chuẩn / Giao thức', 'Tầm xa · Băng thông · Dòng tiêu thụ', 'Khi nào nên chọn & Điểm cốt lõi'],
      tableRows: [
        ['**BLE 5.0 (GATT)**', '10–50m · ~100KB/s · Rất thấp (µA–vài mA)', 'Thiết bị đeo, kết nối điện thoại cấu hình Wi-Fi; tổ chức theo `Service → Characteristic (Read/Write/Notify)`'],
        ['**Wi-Fi + MQTTS**', '30–80m · Vài chục Mbps · Cao (80–240mA TX)', 'Nhà thông minh có sẵn điện lưới; MQTT dùng mô hình Publish/Subscribe nhẹ, chọn QoS 1 cho lệnh quan trọng & bật TLS'],
        ['**LoRa / LoRaWAN**', '2–10 km · Rất thấp (0.3–5 kbps) · Cực tiết kiệm pin', 'Nông nghiệp, đồng hồ nước/điện xa trạm gốc; gửi gói cực ngắn (< 50 byte) theo chu kỳ vài phút'],
        ['**RS485 + Modbus RTU**', 'Lên tới 1.2 km · 9600–115200 bps · Chống nhiễu đỉnh', 'Chuẩn vàng nhà máy/tủ điện PLC; khung `[SlaveID][Func][Addr][Qty][CRC16-Modbus]`, nhớ đảo chân `DE/RE` sau khi cờ `TC=1`!']
      ]
    },
    {
      id: 'hb-18', stage: 'E4', badge: 'Bảo mật & Testing',
      title: 'Sổ tay 18: Bảo Mật Firmware IoT, Unit Test (Unity) & Kiểm Thử Tự Động HIL',
      summary: 'Bộ kỹ năng giúp bạn bước vào nhóm kỹ sư Firmware chuyên nghiệp: code có kiểm thử tự động, sản phẩm thương mại chống đọc trộm mã máy.',
      lessonIds: ['e4-l1', 'e4-l6', 'e5-l2', 'b2-l8'],
      tableHeaders: ['Lớp chất lượng', 'Cơ chế kỹ thuật thực chiến', 'Cách áp dụng ngay vào đồ án của bạn'],
      tableRows: [
        ['Chống đọc trộm Flash', 'Bật **RDP Level 1** trên STM32 (chặn ST-Link dump Flash; gỡ sẽ tự xóa trắng chip) hoặc Flash Encryption trên ESP32', 'CẨN THẬN: **RDP Level 2** khóa vĩnh viễn không nạp lại được nữa — chỉ bật ở dây chuyền nhà máy!'],
        ['Secure Boot & OTA', 'Ký file `.bin` bằng khóa bí mật ECDSA P-256 trên máy build; Bootloader kiểm tra chữ ký bằng Public Key lưu cố định trong Flash', 'Không bao giờ lưu mật khẩu/API key dạng chuỗi rõ không mã hóa trong firmware công khai'],
        ['Unit Test trên PC', 'Tách logic (PID, CRC, Parser, FSM) ra file `.c` độc lập, dùng **Mock HAL** giả lập I2C/UART chạy hàng trăm test case trên PC trong 0.5 giây', 'Xem & làm ngay **Bài 37 (Mock I2C + Unit Test)** để nắm kỹ thuật này trong 20 phút!'],
        ['Kiểm thử HIL tự động', 'Viết script Python (`pyserial` + `pytest`) tự động bơm lệnh xuống board STM32 thật, đọc phản hồi & chấm PASS/FAIL qua đêm', 'Cực kỳ ghi điểm khi trình bày trong phỏng vấn Junior/Middle Embedded Engineer!']
      ]
    }
  ];

  const existingHbIds = new Set((ivKit.handbooks || []).map((h) => h.id));
  EXTRA_HANDBOOKS.forEach((hb) => {
    if (!existingHbIds.has(hb.id)) {
      ivKit.handbooks.push(hb);
    }
  });

  // =========================================================================
  // 4. +4 BÀI LẬP TRÌNH ĐA DẠNG MỚI (lab-35 -> lab-38, TỔNG 38 BÀI)
  // =========================================================================
  const EXTRA_LABS = [
    {
      id: 'lab-35',
      stage: 'E1',
      difficulty: 'Trung bình',
      title: 'Bài 35: Bộ Cấp Phát Bộ Nhớ Khối Tĩnh (Fixed-Size Memory Pool — Thay `malloc()` An Toàn 100%)',
      objective: 'Tự viết bộ cấp phát bộ nhớ O(1) không bao giờ phân mảnh RAM (Zero Fragmentation), thời gian thực thi xác định — giải pháp chuẩn thay `malloc()/free()` trong Firmware công nghiệp & Ô tô.',
      problem: 'Tạo một mảng tĩnh chứa `POOL_BLOCKS = 8` khối, mỗi khối `BLOCK_SIZE = 32` byte. Dùng danh sách liên kết miễn phí nhúng ngay bên trong các khối rảnh (Intrusive Free List) để cài đặt `pool_init()`, `pool_alloc()` và `pool_free(void *ptr)` kiểm tra biên con trỏ an toàn (chống double-free / con trỏ lạ)!',
      starterCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <stdbool.h>

#define POOL_BLOCKS 8U
#define BLOCK_SIZE  32U

typedef struct free_node {
    struct free_node *next;
} free_node_t;

typedef struct {
    uint8_t      storage[POOL_BLOCKS][BLOCK_SIZE];
    uint8_t      in_use[POOL_BLOCKS];
    free_node_t *head;
    size_t       free_count;
} mem_pool_t;

void pool_init(mem_pool_t *p) {
    /* TODO 1: Xếp tất cả 8 khối vào danh sách head -> block[0] -> block[1] ... */
    (void)p;
}

void *pool_alloc(mem_pool_t *p) {
    /* TODO 2: Lấy 1 khối ở đỉnh head trong O(1), đánh dấu in_use[idx] = 1 */
    (void)p;
    return NULL;
}

bool pool_free(mem_pool_t *p, void *ptr) {
    /* TODO 3: Xác minh ptr thuộc storage[], đúng căn lề BLOCK_SIZE, đang in_use -> trả về head */
    (void)p; (void)ptr;
    return false;
}`,
      hints: [
        'Kiểm tra con trỏ hợp lệ bằng `uintptr_t`: `offset = (uintptr_t)ptr - (uintptr_t)&p->storage[0][0]`; hợp lệ khi `offset < POOL_BLOCKS * BLOCK_SIZE` và `(offset % BLOCK_SIZE) == 0`!',
        'Nhờ cờ `in_use[idx]`, nếu code vô tình gọi `pool_free()` 2 lần cùng 1 con trỏ (Double-Free), hàm lập tức phát hiện và trả `false` thay vì làm hỏng danh sách liên kết!'
      ],
      solutionCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <stdbool.h>

#define POOL_BLOCKS 8U
#define BLOCK_SIZE  32U

typedef struct free_node {
    struct free_node *next;
} free_node_t;

typedef struct {
    uint8_t      storage[POOL_BLOCKS][BLOCK_SIZE];
    uint8_t      in_use[POOL_BLOCKS];
    free_node_t *head;
    size_t       free_count;
} mem_pool_t;

void pool_init(mem_pool_t *p) {
    p->head = NULL;
    p->free_count = POOL_BLOCKS;
    for (size_t i = POOL_BLOCKS; i > 0; i--) {
        size_t idx = i - 1U;
        p->in_use[idx] = 0;
        free_node_t *node = (free_node_t *)(void *)&p->storage[idx][0];
        node->next = p->head;
        p->head = node;
    }
}

void *pool_alloc(mem_pool_t *p) {
    if (p->head == NULL) return NULL;
    free_node_t *node = p->head;
    p->head = node->next;
    size_t idx = (size_t)((uintptr_t)node - (uintptr_t)&p->storage[0][0]) / BLOCK_SIZE;
    p->in_use[idx] = 1;
    p->free_count--;
    return (void *)node;
}

bool pool_free(mem_pool_t *p, void *ptr) {
    if (ptr == NULL) return false;
    uintptr_t base = (uintptr_t)&p->storage[0][0];
    uintptr_t addr = (uintptr_t)ptr;
    if (addr < base) return false;
    uintptr_t diff = addr - base;
    if (diff >= (POOL_BLOCKS * BLOCK_SIZE) || (diff % BLOCK_SIZE) != 0) return false;

    size_t idx = (size_t)(diff / BLOCK_SIZE);
    if (!p->in_use[idx]) return false; // Chặn Double-Free!

    p->in_use[idx] = 0;
    free_node_t *node = (free_node_t *)ptr;
    node->next = p->head;
    p->head = node;
    p->free_count++;
    return true;
}

int main(void) {
    mem_pool_t pool;
    pool_init(&pool);
    void *a = pool_alloc(&pool);
    void *b = pool_alloc(&pool);
    printf("Sau cap 2 khoi: free=%zu\\n", pool.free_count);
    printf("Free lan 1: %s | Double-free: %s\\n",
           pool_free(&pool, a) ? "OK" : "ERR",
           pool_free(&pool, a) ? "OK" : "BLOCKED");
    pool_free(&pool, b);
    printf("Sau thu hoi het: free=%zu\\n", pool.free_count);
    return 0;
}`,
      explain: 'Đây là nguyên lý đằng sau `osMemoryPool` (CMSIS-RTOS2) và `k_mem_slab` (Zephyr RTOS): cấp và trả gói tin UART/CAN/MQTT liên tục suốt 5 năm mà 0% nguy cơ phân mảnh Heap!',
      practiceChallenge: 'Thêm trường `min_free_ever` (High-Water Mark) để theo dõi lúc tải đỉnh hệ thống đã từng dùng tối đa bao nhiêu khối, giúp tinh chỉnh `POOL_BLOCKS` chính xác.',
      vibePrompt: 'Biến `mem_pool_t` thành thư viện `mem_pool.h/.c` thread-safe dùng vùng găng `CRITICAL_ENTER/EXIT` cho STM32/FreeRTOS, đảm bảo căn lề `_Alignas(max_align_t)` cho mỗi khối bộ nhớ.',
      vibeChecklist: [
        'Xác nhận `BLOCK_SIZE >= sizeof(free_node_t)` được kiểm tra lúc biên dịch bằng `_Static_assert`.',
        'Xác nhận chặn được cả con trỏ NULL, con trỏ lệch biên và lỗi gọi `pool_free` hai lần.'
      ]
    },
    {
      id: 'lab-36',
      stage: 'E2',
      difficulty: 'Trung bình',
      title: 'Bài 36: Tạo & Giải Mã Khung Modbus RTU (Function 0x03 + CRC16-Modbus)',
      objective: 'Làm chủ giao thức truyền thông công nghiệp phổ biến nhất thế giới trên RS485 — đọc thanh ghi từ PLC, biến tần, đồng hồ điện năng, cảm biến nhiệt độ công nghiệp.',
      problem: 'Viết hàm tính `modbus_crc16()` (init `0xFFFF`, đa thức đảo `0xA001`, gửi **Low-Byte trước, High-Byte sau**!), hàm tạo khung yêu cầu Function `0x03` (`Read Holding Registers`: `[SlaveID][0x03][AddrHi][AddrLo][QtyHi][QtyLo][CRCLo][CRCHi]`) và hàm giải mã khung phản hồi lấy ra mảng giá trị thanh ghi 16-bit Big-Endian!',
      starterCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>

uint16_t modbus_crc16(const uint8_t *buf, size_t len) {
    /* TODO 1: Init 0xFFFF, dịch phải LSB với đa thức 0xA001 */
    (void)buf; (void)len;
    return 0;
}

size_t modbus_build_read03(uint8_t out[8], uint8_t slave, uint16_t start_reg, uint16_t qty) {
    /* TODO 2: Đóng gói 6 byte đầu (Big-Endian) + 2 byte CRC16 (Little-Endian!) */
    (void)out; (void)slave; (void)start_reg; (void)qty;
    return 0;
}`,
      hints: [
        'Điểm hay sai nhất trong Modbus RTU: các trường `Start Register`, `Quantity`, `Register Data` là **Big-Endian** (High byte trước), RIÊNG `CRC16` cuối khung lại là **Little-Endian** (`crc & 0xFF` trước, `crc >> 8` sau)!',
        'Khung chuẩn test nổi tiếng: `01 03 00 00 00 02` luôn có CRC16-Modbus là `C4 0B` (tức `0x0BC4`, byte thấp `0xC4` đi trước!).'
      ],
      solutionCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>

uint16_t modbus_crc16(const uint8_t *buf, size_t len) {
    uint16_t crc = 0xFFFFU;
    for (size_t i = 0; i < len; i++) {
        crc ^= buf[i];
        for (int b = 0; b < 8; b++) {
            crc = (crc & 1U) ? (uint16_t)((crc >> 1) ^ 0xA001U) : (uint16_t)(crc >> 1);
        }
    }
    return crc;
}

size_t modbus_build_read03(uint8_t out[8], uint8_t slave, uint16_t start_reg, uint16_t qty) {
    out[0] = slave;
    out[1] = 0x03U;
    out[2] = (uint8_t)(start_reg >> 8);
    out[3] = (uint8_t)(start_reg & 0xFFU);
    out[4] = (uint8_t)(qty >> 8);
    out[5] = (uint8_t)(qty & 0xFFU);
    uint16_t crc = modbus_crc16(out, 6);
    out[6] = (uint8_t)(crc & 0xFFU);       // CRC Low byte trước!
    out[7] = (uint8_t)((crc >> 8) & 0xFFU); // CRC High byte sau!
    return 8;
}

int modbus_parse_resp03(const uint8_t *rx, size_t rx_len, uint8_t expect_slave, uint16_t *regs, size_t max_regs) {
    if (rx_len < 5) return -1;
    if (rx[0] != expect_slave || rx[1] != 0x03U) return -2;
    uint8_t byte_cnt = rx[2];
    if ((size_t)(3 + byte_cnt + 2) != rx_len || (byte_cnt % 2U) != 0) return -3;
    uint16_t rx_crc   = (uint16_t)rx[rx_len - 2] | ((uint16_t)rx[rx_len - 1] << 8);
    uint16_t calc_crc = modbus_crc16(rx, rx_len - 2);
    if (rx_crc != calc_crc) return -4;

    size_t n = byte_cnt / 2U;
    if (n > max_regs) return -5;
    for (size_t i = 0; i < n; i++) {
        regs[i] = ((uint16_t)rx[3 + 2 * i] << 8) | (uint16_t)rx[4 + 2 * i];
    }
    return (int)n;
}

int main(void) {
    uint8_t req[8];
    modbus_build_read03(req, 0x01, 0x0000, 0x0002);
    printf("Modbus Req03: ");
    for (int i = 0; i < 8; i++) printf("%02X ", req[i]);
    printf("(chuan: 01 03 00 00 00 02 C4 0B)\\n");

    /* Giả lập phản hồi 2 thanh ghi: 0x0104 (26.0 C) và 0x0258 (60.0 %RH) */
    uint8_t resp[9] = { 0x01, 0x03, 0x04, 0x01, 0x04, 0x02, 0x58, 0, 0 };
    uint16_t c = modbus_crc16(resp, 7);
    resp[7] = (uint8_t)(c & 0xFFU);
    resp[8] = (uint8_t)(c >> 8);

    uint16_t vals[4];
    int cnt = modbus_parse_resp03(resp, 9, 0x01, vals, 4);
    if (cnt == 2) printf("Parsed OK -> Temp=%u.%u C, RH=%u.%u %%\\n", vals[0]/10, vals[0]%10, vals[1]/10, vals[1]%10);
    return 0;
}`,
      explain: 'Nắm chắc khung Modbus RTU + quy tắc đảo chiều chân `DE/RE` của chip RS485 MAX485 (phải chờ cờ `USART_SR_TC == 1` hoàn tất truyền bit cuối cùng rồi mới kéo `DE = 0` sang thu!), bạn có thể giao tiếp với hầu hết thiết bị tự động hóa nhà máy!',
      practiceChallenge: 'Bổ sung xử lý Exception Response của Modbus (khi `rx[1] == (0x03 | 0x80) == 0x83`, byte `rx[2]` là mã lỗi `0x01` Illegal Function / `0x02` Illegal Data Address).',
      vibePrompt: 'Xây dựng thư viện `modbus_master.h/.c` không chặn (non-blocking FSM) hỗ trợ Function 0x03, 0x06 (Write Single Register) và 0x10 (Write Multiple Registers) kèm quản lý khoảng lặng chuẩn 3.5 ký tự (T3.5) trên STM32 RS485.',
      vibeChecklist: [
        'Xác nhận CRC16-Modbus đặt Low-Byte ở `frame[len-2]` và High-Byte ở `frame[len-1]`.',
        'Xác nhận kiểm tra đủ độ dài khung `3 + byte_cnt + 2 == rx_len` trước khi đọc mảng.'
      ]
    },
    {
      id: 'lab-37',
      stage: 'E4',
      difficulty: 'Trung bình',
      title: 'Bài 37: Bộ Khung Unit Test Thuần C + Mock I2C Sensor Driver (Tách HAL khỏi Logic)',
      objective: 'Học kỹ thuật Dependency Injection (truyền con trỏ hàm I2C vào Driver) để tự viết và chạy Unit Test kiểm chứng 100% nhánh lỗi (cảm biến đứt dây, trả NACK, sai ID, nhiệt độ âm) ngay trên PC không cần bo mạch!',
      problem: 'Thiết kế Driver cảm biến nhiệt độ I2C nhận struct giao diện `i2c_ops_t` gồm con trỏ hàm `read_reg(addr, reg, buf, len)`. Viết hàm `sensor_read_temp_c()` đọc 2 byte Big-Endian có dấu (độ phân giải `0.0625°C/LSB` kiểu TMP102/LM75) và viết 3 bài Unit Test Mock trên PC kiểm tra: (1) Nhiệt độ dương `+25.0°C`, (2) Nhiệt độ âm `-10.5°C` (bù 2), (3) Lỗi NACK trên bus I2C!',
      starterCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>

typedef int (*i2c_read_fn_t)(uint8_t dev_addr, uint8_t reg, uint8_t *out, size_t len);

typedef struct {
    i2c_read_fn_t read_reg;
    uint8_t       addr;
} temp_sensor_t;

/* Đọc thanh ghi 0x00 (12-bit trái căn lề kiểu LM75/TMP102: 1 LSB = 0.0625 C), trả về đơn vị 0.1 C */
int sensor_read_temp_x10(const temp_sensor_t *dev, int16_t *out_temp_x10) {
    /* TODO: Gọi dev->read_reg(dev->addr, 0x00, raw, 2), ghép 12-bit có dấu và đổi sang 0.1 C */
    (void)dev; (void)out_temp_x10;
    return -1;
}`,
      hints: [
        'Định dạng 12-bit trái căn lề (TMP102): `int16_t raw16 = (int16_t)(((uint16_t)b[0] << 8) | b[1]); int16_t counts = raw16 >> 4;` (dịch phải số học giữ bit dấu!).',
        'Đổi `counts` (đơn vị 1/16 °C) sang đơn vị 0.1 °C bằng số nguyên: `(counts * 10) / 16`!'
      ],
      solutionCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>

typedef int (*i2c_read_fn_t)(uint8_t dev_addr, uint8_t reg, uint8_t *out, size_t len);

typedef struct {
    i2c_read_fn_t read_reg;
    uint8_t       addr;
} temp_sensor_t;

int sensor_read_temp_x10(const temp_sensor_t *dev, int16_t *out_temp_x10) {
    if (dev == NULL || dev->read_reg == NULL || out_temp_x10 == NULL) return -1;
    uint8_t raw[2] = {0, 0};
    int rc = dev->read_reg(dev->addr, 0x00U, raw, 2);
    if (rc != 0) return -2;

    int16_t s16 = (int16_t)(((uint16_t)raw[0] << 8) | (uint16_t)raw[1]);
    int16_t counts = (int16_t)(s16 / 16); // Tránh implementation-defined right-shift trên số âm
    *out_temp_x10 = (int16_t)(((int32_t)counts * 10) / 16);
    return 0;
}

/* === MOCK I2C CHO UNIT TEST TRÊN PC === */
static uint8_t g_mock_bytes[2];
static int     g_mock_rc = 0;

static int mock_i2c_read(uint8_t addr, uint8_t reg, uint8_t *out, size_t len) {
    (void)addr; (void)reg;
    if (g_mock_rc != 0) return g_mock_rc;
    for (size_t i = 0; i < len && i < 2; i++) out[i] = g_mock_bytes[i];
    return 0;
}

#define TEST_ASSERT(cond, name) do { \\
    if (cond) printf("  [PASS] %s\\n", name); \\
    else { printf("  [FAIL] %s\\n", name); return 1; } \\
} while (0)

int main(void) {
    temp_sensor_t s = { .read_reg = mock_i2c_read, .addr = 0x48 };
    int16_t t = 0;

    /* Test 1: +25.0 C -> counts = 400 (0x190) -> left-aligned 0x1900 */
    g_mock_rc = 0; g_mock_bytes[0] = 0x19; g_mock_bytes[1] = 0x00;
    TEST_ASSERT(sensor_read_temp_x10(&s, &t) == 0 && t == 250, "Read +25.0 C");

    /* Test 2: -10.5 C -> counts = -168 -> left-aligned -2688 (0xF580) */
    g_mock_rc = 0; g_mock_bytes[0] = 0xF5; g_mock_bytes[1] = 0x80;
    TEST_ASSERT(sensor_read_temp_x10(&s, &t) == 0 && t == -105, "Read -10.5 C (Two's Complement)");

    /* Test 3: I2C NACK error */
    g_mock_rc = -1;
    TEST_ASSERT(sensor_read_temp_x10(&s, &t) == -2, "Handle I2C NACK safely");
    return 0;
}`,
      explain: 'Bằng cách tách Driver khỏi `HAL_I2C_Mem_Read()` thông qua con trỏ hàm, cùng 1 file driver của bạn chạy được trên STM32, ESP32, nRF52 VÀ kiểm thử được cả nhiệt độ âm `-40°C` mà không cần bỏ bo mạch vào tủ đông!',
      practiceChallenge: 'Thêm kiểm tra `WHO_AM_I` trong hàm `sensor_init()` và viết thêm 2 test case kiểm tra trường hợp cảm biến trả sai ID hoặc con trỏ `dev == NULL`.',
      vibePrompt: 'Chuyển bộ test trên sang thư viện Unity (ThrowTheSwitch) + CMake để chạy lệnh `ctest` tự động trên PC và xuất báo cáo độ phủ nhánh code (gcov coverage).',
      vibeChecklist: [
        'Xác nhận file driver KHÔNG `#include "stm32..."` để biên dịch sạch 100% bằng GCC trên PC.',
        'Xác nhận xử lý số âm bằng chia `/ 16` thay vì phụ thuộc hành vi dịch phải số âm.'
      ]
    },
    {
      id: 'lab-38',
      stage: 'E5',
      difficulty: 'Nâng cao',
      title: 'Bài 38: Hộp Đen Ghi Lỗi Vòng Tròn (Flight Recorder trong RAM `.noinit` + CRC32)',
      objective: 'Tự xây dựng "hộp đen máy bay" cho thiết bị Nhúng: ghi lại 16 sự kiện quan trọng gần nhất (mã trạng thái, điện áp, HardFault PC) vào vùng RAM `.noinit` không bị `startup.s` xóa khi Reset để truy ngược nguyên nhân thiết bị tự khởi động lại ngoài hiện trường!',
      problem: 'Cài đặt cấu trúc `blackbox_t` nằm trong vùng nhớ không khởi tạo (`__attribute__((section(".noinit")))` trên MCU) gồm `magic = 0xB1ACB088`, bộ đếm `boot_count`, mảng vòng 16 sự kiện `(timestamp_ms, event_code, param)` và `crc32`. Khi bật máy (`bb_boot_init()`): nếu `magic` và `crc32` khớp → giữ nguyên nhật ký cũ & tăng `boot_count++` (Warm Reset / Watchdog Reset!); nếu không khớp → xóa sạch khởi tạo mới (Cold Power-On)!',
      starterCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <string.h>

#define BB_MAGIC   0xB1ACB088U
#define BB_CAP     16U

typedef struct {
    uint32_t ts_ms;
    uint16_t code;
    uint16_t param;
} bb_event_t;

typedef struct {
    uint32_t   magic;
    uint32_t   boot_count;
    uint32_t   write_idx;
    uint32_t   count;
    bb_event_t ring[BB_CAP];
    uint32_t   crc32;
} blackbox_t;

static blackbox_t g_bb; // Trên STM32 thêm __attribute__((section(".noinit")))

/* TODO: Viết bb_boot_init(), bb_log(ts, code, param) cập nhật crc32, và bb_dump() */`,
      hints: [
        'Trên STM32 Linker Script `.ld`, khai báo 1 vùng nhỏ (ví dụ 256 byte) `.noinit (NOLOAD)` để `startup.s` KHÔNG xóa về 0 khi chip mềm-reset (IWDG/HardFault/NVIC_SystemReset).',
        'Mỗi khi `bb_log()` ghi thêm sự kiện mới, nhớ tính lại `g_bb.crc32` ngay lập tức để hộp đen luôn ở trạng thái hợp lệ nếu Watchdog nổ ở micro-giây tiếp theo!'
      ],
      solutionCode: `#include <stdint.h>
#include <stddef.h>
#include <stdio.h>
#include <string.h>

#define BB_MAGIC   0xB1ACB088U
#define BB_CAP     16U

typedef struct {
    uint32_t ts_ms;
    uint16_t code;
    uint16_t param;
} bb_event_t;

typedef struct {
    uint32_t   magic;
    uint32_t   boot_count;
    uint32_t   write_idx;
    uint32_t   count;
    bb_event_t ring[BB_CAP];
    uint32_t   crc32;
} blackbox_t;

static blackbox_t g_bb;

static uint32_t bb_crc32(const blackbox_t *bb) {
    const uint8_t *p = (const uint8_t *)bb;
    size_t len = offsetof(blackbox_t, crc32);
    uint32_t crc = 0xFFFFFFFFU;
    for (size_t i = 0; i < len; i++) {
        crc ^= p[i];
        for (int b = 0; b < 8; b++) crc = (crc & 1U) ? ((crc >> 1) ^ 0xEDB88320U) : (crc >> 1);
    }
    return ~crc;
}

void bb_boot_init(void) {
    if (g_bb.magic == BB_MAGIC && g_bb.crc32 == bb_crc32(&g_bb)) {
        g_bb.boot_count++;
        g_bb.crc32 = bb_crc32(&g_bb);
        printf("[BlackBox] Warm Reset detected! boot_count=%u, preserved %u events.\\n",
               g_bb.boot_count, g_bb.count);
    } else {
        memset(&g_bb, 0, sizeof(g_bb));
        g_bb.magic = BB_MAGIC;
        g_bb.boot_count = 1;
        g_bb.crc32 = bb_crc32(&g_bb);
        printf("[BlackBox] Cold Power-On! Initialized fresh black-box.\\n");
    }
}

void bb_log(uint32_t ts_ms, uint16_t code, uint16_t param) {
    g_bb.ring[g_bb.write_idx].ts_ms = ts_ms;
    g_bb.ring[g_bb.write_idx].code  = code;
    g_bb.ring[g_bb.write_idx].param = param;
    g_bb.write_idx = (g_bb.write_idx + 1U) % BB_CAP;
    if (g_bb.count < BB_CAP) g_bb.count++;
    g_bb.crc32 = bb_crc32(&g_bb);
}

void bb_dump(void) {
    uint32_t start = (g_bb.count == BB_CAP) ? g_bb.write_idx : 0U;
    for (uint32_t i = 0; i < g_bb.count; i++) {
        const bb_event_t *e = &g_bb.ring[(start + i) % BB_CAP];
        printf("  #%02u | t=%5u ms | code=0x%04X | param=%u\\n", i + 1U, e->ts_ms, e->code, e->param);
    }
}

int main(void) {
    /* Lần bật nguồn 1 (Cold boot) */
    bb_boot_init();
    bb_log(120,  0x0001, 3300); // Nguồn 3300mV OK
    bb_log(5400, 0x00E1, 42);   // Lỗi I2C timeout lần 42
    bb_log(9800, 0xDEAD, 2);    // Task 2 treo -> sắp bị Watchdog reset!

    /* Giả lập Watchdog Reset: RAM .noinit vẫn giữ nguyên nội dung! */
    bb_boot_init();
    bb_dump();
    return 0;
}`,
      explain: 'Sản phẩm ngoài thực địa không có dây ST-Link cắm sẵn! Nhờ hộp đen `.noinit` + đọc cờ nguyên nhân reset (`RCC->CSR`), thiết bị vừa hồi sinh sau Watchdog Reset đã có thể gửi thẳng nhật ký nguyên nhân crash lên server MQTT/UART!',
      practiceChallenge: 'Lưu thêm trường `last_fault_pc` và `last_cfsr` vào `blackbox_t` để kết hợp trực tiếp với `HardFault_Handler` (Bài 22).',
      vibePrompt: 'Viết đoạn khai báo vùng nhớ `.noinit (NOLOAD)` trong Linker Script STM32F4 `.ld` (256 byte cuối SRAM) kết hợp module `blackbox.h/.c` và hàm giải mã thanh ghi `RCC->CSR` (IWDGRSTF / BORRSTF / SFTRSTF).',
      vibeChecklist: [
        'Xác nhận Linker Script dùng `(NOLOAD)` cho `.noinit` để `startup.s` không xóa mất log khi Reset.',
        'Xác nhận dùng `offsetof(blackbox_t, crc32)` và `memset` lúc Cold Boot để padding luôn bằng 0.'
      ]
    }
  ];

  const existingLabIds = new Set(labs.map((l) => l.id));
  EXTRA_LABS.forEach((lab) => {
    if (!existingLabIds.has(lab.id)) {
      labs.push(lab);
    }
  });
})();
