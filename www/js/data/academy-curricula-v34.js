window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   STUDY EN · EMB · PCB — 3-Academy Master Curricula & 9-Question Deep Modules
   Covers:
   - Academy 01: IELTS & English (6 Competency Stages A0 -> C2 / Band 8.0+ + Realistic Gates)
   - Academy 02: Embedded Systems (Full 30-Topic Curriculum + Deep 9-Question Exemplars)
   - Academy 03: Electronics & PCB Design (Full 28-Topic Curriculum + Deep Circuit Theory)
   Official References: IELTS.org, British Council, Cambridge, ARM TRM, ST RM0008/RM0090,
   TI Application Notes, ADI MT-series, NXP UM10204, FreeRTOS, IPC-2221/2152.
   ========================================================================== */
(function () {
  const IELTS_STAGES = [
    {
      id: 'en-s1',
      code: 'STAGE 01',
      cefr: 'A0 → A1',
      title: 'Foundation — Xây nền từ con số 0',
      bandRef: 'Band tham khảo: 0.0 – 3.5 (chỉ xác nhận qua bài kiểm tra năng lực)',
      grammar: ['Alphabet & Sounds', 'Parts of Speech', 'Subject & Verb', 'Be Verb', 'Present Simple', 'Present Continuous', 'Articles (a/an/the)', 'Singular & Plural', 'Pronouns', 'Basic Prepositions', 'Basic Sentence Structure', 'Questions & Negatives'],
      vocab: ['Personal Information', 'Family', 'Daily Activities', 'Time & Numbers', 'Food', 'Home', 'School & Work', 'Places & Transportation'],
      skills: {
        pronunciation: '44 âm IPA, nguyên âm/phụ âm, trọng âm từ, âm cuối (-s/-ed/-t/-k), ngữ điệu cơ bản.',
        listening: 'Nhận diện âm, nghe từ đơn, câu đơn và thông tin cá nhân (tên, số, giờ).',
        reading: 'Đọc từ, câu đơn, đoạn ngắn 60–100 từ và tìm thông tin trực tiếp.',
        writing: 'Viết từ chính xác chính tả, ghép câu đơn sạch lỗi To Be, viết đoạn 4–5 câu giới thiệu bản thân.',
        speaking: 'Giới thiệu bản thân, trả lời câu hỏi cơ bản, mô tả lịch sinh hoạt hằng ngày.'
      },
      gate: 'Hoàn thành bài kiểm tra nền tảng A1 đạt ≥ 75% (ngữ pháp câu đơn, IPA, nghe số/giờ, viết đoạn 4 câu sạch lỗi To Be).',
      ref: 'CEFR Companion Volume (A1), Cambridge English Starters/Movers, IELTS.org.'
    },
    {
      id: 'en-s2',
      code: 'STAGE 02',
      cefr: 'A1 → A2',
      title: 'Elementary — Giao tiếp & Đoạn văn có cấu trúc',
      bandRef: 'Band tham khảo: 3.5 – 4.5',
      grammar: ['Past Simple', 'Future Forms (will/going to)', 'Present Perfect', 'Comparatives & Superlatives', 'Modal Verbs', 'Countable/Uncountable', 'Quantifiers', 'Adverbs of Frequency', 'Conjunctions (and/but/so/because)', 'Basic Relative Clauses', 'Basic Passive Voice'],
      vocab: ['Health', 'Travel', 'Shopping', 'Hobbies', 'Education', 'Jobs', 'Environment', 'Technology', 'Weather', 'Social Activities'],
      skills: {
        pronunciation: 'Nhịp câu, nối âm cơ bản, phân biệt cặp âm tối thiểu (minimal pairs).',
        listening: 'Hội thoại đời sống, thông báo ngắn, hướng dẫn ngắn, Form/Note Completion cơ bản.',
        reading: 'Bài báo ngắn, quảng cáo, thông báo, email; tìm ý chính (Skimming) & quét từ khóa (Scanning).',
        writing: 'Cấu trúc đoạn văn (Topic Sentence + Supporting Ideas), Email cơ bản, đoạn văn mô tả.',
        speaking: 'Hội thoại hằng ngày, kể trải nghiệm quá khứ, nêu sở thích và giải thích lý do.'
      },
      gate: 'Đạt ≥ 75% bài kiểm tra A2 (sạch lỗi Comma Splice & lặp Because...so, nghe điền form cơ bản ≥ 70%).',
      ref: 'CEFR A2, Raymond Murphy — English Grammar in Use (Unit 1–50), Oxford 3000.'
    },
    {
      id: 'en-s3',
      code: 'STAGE 03',
      cefr: 'A2 → B1',
      title: 'Pre-Intermediate — Ngôn ngữ Độc lập & Lập luận Cơ bản',
      bandRef: 'Band tham khảo: 4.5 – 5.5',
      grammar: ['Tense Review', 'Present Perfect Continuous', 'Past Continuous', 'Past Perfect', 'Future Continuous', 'Conditionals (0/1/2)', 'Passive Voice', 'Relative Clauses', 'Gerunds & Infinitives', 'Reported Speech', 'Complex Sentences'],
      vocab: ['Academic Foundations', 'Work & Career', 'Science & Technology', 'Education', 'Society & Culture', 'Environment', 'Global Issues'],
      skills: {
        pronunciation: 'Trọng âm câu (Sentence Stress), dạng yếu (Weak Forms), ngữ điệu câu hỏi & liệt kê.',
        listening: 'Hội thoại, phỏng vấn, độc thoại; Multiple Choice, Matching, Sentence Completion, nhận diện Distractors.',
        reading: 'Ý chính, đại từ quy chiếu (Reference), suy luận (Inference), đoán từ theo ngữ cảnh, Paraphrasing cơ bản.',
        writing: 'Phát triển đoạn PEEL, đoạn Opinion, Compare & Contrast, Advantages/Disadvantages, mô tả biểu đồ Task 1 cơ bản.',
        speaking: 'Mở rộng câu trả lời theo công thức A-R-E, kể sự kiện Part 2 (1,5–2 phút), so sánh và cho ví dụ.'
      },
      gate: 'Hoàn thành bài kiểm tra 4 kỹ năng B1 đạt ≥ 75% (đoạn PEEL 100 từ mạch lạc, Listening/Reading ≥ 20/40).',
      ref: 'Cambridge Preliminary (B1), IELTS Official Sample Tasks (British Council / IDP).'
    },
    {
      id: 'en-s4',
      code: 'STAGE 04',
      cefr: 'B1 → B2',
      title: 'Intermediate — Tiếng Anh Học thuật & Toàn bộ Dạng đề IELTS',
      bandRef: 'Band tham khảo: 5.5 – 6.5',
      grammar: ['Advanced Tense Control', 'Complex Clauses', 'Non-defining Relative Clauses', 'Mixed Conditionals', 'Inversion', 'Cleft Sentences', 'Participle Clauses', 'Nominalization', 'Advanced Passive', 'Cohesion & Sentence Variety'],
      vocab: ['Academic Word Families (AWL)', 'Collocations', 'Topic-specific Vocabulary', 'Synonyms & Paraphrasing', 'Word Formation', 'Register & Connotation'],
      skills: {
        pronunciation: 'Connected Speech (Linking, Elision, Assimilation), ngắt nhịp tư duy (Chunking).',
        listening: 'Đầy đủ IELTS Section 1–4 (Form, Note, Table, Flow-chart, Summary, MCQ, Matching, Map Labelling, Distractors).',
        reading: 'Đủ 14 dạng IELTS Reading (TFNG, YNNG, Matching Headings/Info/Features/Endings, Completion, Short Answer).',
        writing: 'Task 1 (Line, Bar, Pie, Table, Mixed, Map, Process) + Task 2 (Opinion, Discussion, Adv/Disadv, Problem/Solution, Two-part).',
        speaking: 'Đủ Part 1, 2, 3 chấm theo 4 tiêu chí chính thức (FC, LR, GRA, PR).'
      },
      gate: 'Đạt ≥ 27/40 câu trên đề Full Listening & Reading chuẩn thời gian + Writing/Speaking đạt đủ bố cục & ≥ 6.5 theo rubric.',
      ref: 'Cambridge IELTS Academic Practice Series, Official IELTS Band Descriptors (2023+).'
    },
    {
      id: 'en-s5',
      code: 'STAGE 05',
      cefr: 'B2 → C1',
      title: 'Upper-Intermediate — Tư duy Học thuật Sâu & Hạn chế Lỗi',
      bandRef: 'Band tham khảo: 7.0 – 7.5',
      grammar: ['Error-free Complex Sentences', 'Hedging & Academic Caution', 'Nominalization & Compact Clauses', 'Subtle Cohesion without Mechanical Linkers'],
      vocab: ['Oxford 5000 C1 Lexis', 'Natural Collocations', 'Nuanced Precision', 'Advanced Paraphrasing', 'Tone & Attitude'],
      skills: {
        pronunciation: 'Ngữ điệu sắc thái (Attitudinal Intonation), kiểm soát tốc độ và độ tự nhiên.',
        listening: 'Theo kịp bài giảng học thuật Part 4, nhận diện thái độ người nói và bẫy paraphrase ngầm.',
        reading: 'Tốc độ & độ chính xác cao trên văn bản học thuật dày đặc (Science, Economics, Engineering, Psychology).',
        writing: 'Phân tích đề sắc, phát triển luận cứ sâu + phản biện quan điểm đối lập + tự kiểm lỗi chính tả/mạo từ.',
        speaking: 'Trả lời tự nhiên Part 3: giả định, đánh giá đa chiều, phân tích tác động xã hội.'
      },
      gate: 'Ổn định ≥ 32/40 Listening & Reading trên ít nhất 2 đề khác nhau + Writing/Speaking đạt mức 7.0+ theo 4 tiêu chí chính thức.',
      ref: 'Martin Hewings — Advanced Grammar in Use, British Council / IDP Band 7–8 Rubrics.'
    },
    {
      id: 'en-s6',
      code: 'STAGE 06',
      cefr: 'C1 → C2 / IELTS 8.0+',
      title: 'Advanced — Chính xác, Tinh tế & Hiệu năng Phòng thi',
      bandRef: 'Mục tiêu định hướng: Band 8.0+ (phụ thuộc kết quả luyện đề ổn định thực tế)',
      grammar: ['Majority Error-free Sentences', 'Flexible Rhetorical Structure', 'Effortless Complex Control'],
      vocab: ['Uncommon Idiomatic & Academic Precision', 'Register Mastery', 'Subtle Connotation Control'],
      skills: {
        pronunciation: 'Dễ hiểu hoàn toàn, trọng âm & ngữ điệu linh hoạt để truyền tải sắc thái tinh tế.',
        listening: 'Độ chính xác cao (36–39/40), nắm trọn chi tiết kỹ thuật và suy luận ẩn ý.',
        reading: 'Xử lý toàn bộ 3 passages dưới 55 phút với lập luận bằng chứng chính xác 100%.',
        writing: 'Task 1 tổng hợp số liệu xuất sắc; Task 2 lập luận tinh tế, mạch ngầm tự nhiên, hiếm lỗi ngữ pháp.',
        speaking: 'Phát triển chủ đề mạch lạc không gượng ép, tự sửa lỗi mượt mà như người sử dụng thành thạo.'
      },
      gate: 'Lưu ý thực tế: Nền tảng KHÔNG hứa hẹn chắc chắn đạt 8.0 — chỉ xác nhận sẵn sàng khi bạn duy trì kết quả ổn định ≥ 36/40 L/R và tự chấm/đối chiếu Writing/Speaking đạt chuẩn Band 8.0 trên nhiều đề bấm giờ thật.',
      ref: 'IELTS.org Public Band Descriptors (Writing & Speaking), Cambridge C1/C2 Proficiency Guidelines.'
    }
  ];

  const EMBEDDED_30_TOPICS = [
    { id: 'emb-01', num: 1, group: 'Nền tảng', title: 'Electrical & Digital Foundations', level: 'Beginner', mapPhase: 'E1', ref: 'Horowitz & Hill — The Art of Electronics' },
    { id: 'emb-02', num: 2, group: 'Nền tảng', title: 'C Programming (Pointers, Bitwise, Volatile, Alignment, UB)', level: 'Beginner', mapPhase: 'E1', ref: 'ISO/IEC 9899 (C11/C17), Barr Group Embedded C' },
    { id: 'emb-03', num: 3, group: 'Nền tảng', title: 'Data Structures for Embedded (Ring Buffer, Queue, Parser)', level: 'Basic', mapPhase: 'E1', ref: 'Elecia White — Making Embedded Systems' },
    { id: 'emb-04', num: 4, group: 'Kiến trúc', title: 'Computer Architecture (Harvard vs Von Neumann, Pipeline, Cache)', level: 'Basic', mapPhase: 'E2', ref: 'ARM Architecture Reference Manual' },
    { id: 'emb-05', num: 5, group: 'Kiến trúc', title: 'ARM Cortex-M (Core Registers, NVIC, Exception Frame, SysTick)', level: 'Intermediate', mapPhase: 'E2', ref: 'ARM Cortex-M3/M4 Generic User Guide (DUI 0553)' },
    { id: 'emb-06', num: 6, group: 'Kiến trúc', title: 'STM32 Architecture (Memory Map, RCC Clock Tree, Reset, Bus Matrix)', level: 'Intermediate', mapPhase: 'E2', ref: 'ST RM0008 (F103) / RM0090 (F407)' },
    { id: 'emb-07', num: 7, group: 'Ngoại vi', title: 'GPIO & External Interrupt (EXTI, BSRR Atomic, Debouncing)', level: 'Basic', mapPhase: 'E2', ref: 'ST RM0090 Ch.8 & Ch.12' },
    { id: 'emb-08', num: 8, group: 'Ngoại vi', title: 'Timer, PWM, Input Capture & Quadrature Encoder', level: 'Intermediate', mapPhase: 'E3', ref: 'ST AN4013 — STM32 Cross-Series Timer Overview' },
    { id: 'emb-09', num: 9, group: 'Ngoại vi', title: 'ADC & DAC (SAR Conversion, Sampling Time, VREF, Calibration)', level: 'Intermediate', mapPhase: 'E3', ref: 'ST AN2834 — How to Get the Best ADC Accuracy' },
    { id: 'emb-10', num: 10, group: 'Ngoại vi', title: 'DMA (Circular Mode, Double Buffer, Half/Full Transfer IRQ)', level: 'Intermediate', mapPhase: 'E3', ref: 'ST AN4031 — Using the STM32F4 DMA Controller' },
    { id: 'emb-11', num: 11, group: 'Giao tiếp', title: 'UART / USART (Baud Rate Error, Framing, Idle Line + DMA)', level: 'Basic', mapPhase: 'E3', ref: 'ST RM0090 USART Chapter' },
    { id: 'emb-12', num: 12, group: 'Giao tiếp', title: 'SPI (CPOL/CPHA Modes 0–3, Full-Duplex Timing, CS Framing)', level: 'Intermediate', mapPhase: 'E3', ref: 'Motorola SPI Block Guide / ST RM0090' },
    { id: 'emb-13', num: 13, group: 'Giao tiếp', title: 'I2C (Open-Drain, Pull-Up Sizing, Clock Stretching, Bus Recovery)', level: 'Intermediate', mapPhase: 'E3', ref: 'NXP UM10204 Rev.7 — I2C-Bus Specification' },
    { id: 'emb-14', num: 14, group: 'Giao tiếp', title: 'CAN Bus (ISO 11898, Bit Timing, Arbitration, Filters, Error Frames)', level: 'Upper Intermediate', mapPhase: 'E4', ref: 'ISO 11898-1 / TI SLOA101B Introduction to CAN' },
    { id: 'emb-15', num: 15, group: 'Giao tiếp', title: 'USB (Enumeration, Descriptors, Endpoints, CDC/HID)', level: 'Upper Intermediate', mapPhase: 'E4', ref: 'USB 2.0 Specification / ST UM1734' },
    { id: 'emb-16', num: 16, group: 'Giao tiếp', title: 'BLE (GAP, GATT Services/Characteristics, Advertising, MTU)', level: 'Upper Intermediate', mapPhase: 'E4', ref: 'Bluetooth Core Spec v5.x' },
    { id: 'emb-17', num: 17, group: 'Giao tiếp', title: 'Ethernet & Embedded Networking (RMII, LwIP, TCP/UDP, MQTT)', level: 'Advanced', mapPhase: 'E4', ref: 'IEEE 802.3 / LwIP Documentation' },
    { id: 'emb-18', num: 18, group: 'Ứng dụng', title: 'Sensor Interfacing (VL53L0X ToF, MPU6050 IMU, Complementary/Kalman)', level: 'Intermediate', mapPhase: 'E4', ref: 'ST VL53L0X DS / InvenSense MPU-6050 RM' },
    { id: 'emb-19', num: 19, group: 'Ứng dụng', title: 'Motor Control (H-Bridge, Dead-Time, PID Loop, Current Sensing, FOC)', level: 'Upper Intermediate', mapPhase: 'E4', ref: 'ST UM1052 / TI Motor Drive App Notes' },
    { id: 'emb-20', num: 20, group: 'Kiến trúc FW', title: 'Firmware Architecture (Layered HAL/Driver/Service/App, HAL vs LL vs CMSIS)', level: 'Upper Intermediate', mapPhase: 'E4', ref: 'ST UM1725 / CMSIS-Core Specification' },
    { id: 'emb-21', num: 21, group: 'Kiến trúc FW', title: 'Finite State Machine (Table-Driven FSM, Guard Conditions, Safety States)', level: 'Intermediate', mapPhase: 'E4', ref: 'Miro Samek — Practical UML Statecharts in C/C++' },
    { id: 'emb-22', num: 22, group: 'Hệ thống', title: 'Bootloader & Flash Memory (VTOR Relocation, CRC32, Dual-Bank OTA)', level: 'Advanced', mapPhase: 'E5', ref: 'ST AN2606 — STM32 System Memory Boot Mode' },
    { id: 'emb-23', num: 23, group: 'Hệ thống', title: 'Memory Management (Linker Script .text/.data/.bss, Stack Watermark, Static Pool)', level: 'Advanced', mapPhase: 'E5', ref: 'GNU ld Manual / ARM Linker Guide' },
    { id: 'emb-24', num: 24, group: 'RTOS', title: 'FreeRTOS (Scheduler, Queues, Mutex Priority Inheritance, Task Notify, Heap_4)', level: 'Upper Intermediate', mapPhase: 'E5', ref: 'FreeRTOS Mastering the Real Time Kernel (Official)' },
    { id: 'emb-25', num: 25, group: 'Linux', title: 'Embedded Linux (U-Boot, Kernel, Device Tree, RootFS, Char Driver, Yocto)', level: 'Advanced', mapPhase: 'B2', ref: 'Bootlin Embedded Linux & Kernel Driver Docs' },
    { id: 'emb-26', num: 26, group: 'Chất lượng', title: 'Debugging (SWD/JTAG, HardFault CFSR/HFSR Decoding, Logic Analyzer, Oscilloscope)', level: 'Intermediate', mapPhase: 'E5', ref: 'ARM Cortex-M Fault Handling AN209' },
    { id: 'emb-27', num: 27, group: 'Chất lượng', title: 'Testing (Unit Test Unity/CMock, HIL Testing, Static Analysis Cppcheck)', level: 'Upper Intermediate', mapPhase: 'E5', ref: 'James Grenning — TDD for Embedded C' },
    { id: 'emb-28', num: 28, group: 'Chất lượng', title: 'Optimization (Code Size, ISR Latency, DMA Offload, Low-Power Sleep/Stop/Standby)', level: 'Advanced', mapPhase: 'E5', ref: 'ST AN4365 / ARM Compiler Optimization Guide' },
    { id: 'emb-29', num: 29, group: 'Chất lượng', title: 'Reliability & Functional Safety (IWDG/WWDG, Brown-Out Reset, ECC, Fail-Safe)', level: 'Advanced', mapPhase: 'B3', ref: 'IEC 61508 / ST Class-B Safety Guidelines (AN4435)' },
    { id: 'emb-30', num: 30, group: 'Tích hợp', title: 'Embedded System Integration (Multi-MCU Bus, Power Sequencing, Bring-Up & Production)', level: 'Expert Challenge', mapPhase: 'B3', ref: 'Real-World Bring-Up & Production Validation Standards' }
  ];

  const ELECTRONICS_PCB_28_TOPICS = [
    { id: 'pcb-01', num: 1, group: 'Điện tử Nền', title: 'Electrical Fundamentals (V, I, R, Power, Energy, AC/DC, RMS)', level: 'Beginner', ref: 'Sedra & Smith — Microelectronic Circuits' },
    { id: 'pcb-02', num: 2, group: 'Điện tử Nền', title: 'Circuit Analysis (KVL, KCL, Nodal, Thevenin/Norton, Superposition)', level: 'Beginner', ref: 'Alexander & Sadiku — Fundamentals of Electric Circuits' },
    { id: 'pcb-03', num: 3, group: 'Linh kiện', title: 'Passive Components (R/C/L Parasitics: ESR, ESL, DC Bias of MLCC, Core Saturation)', level: 'Basic', ref: 'Murata / TDK MLCC & Inductor Engineering Guides' },
    { id: 'pcb-04', num: 4, group: 'Bán dẫn', title: 'Semiconductor Physics (PN Junction, Depletion Region, Drift vs Diffusion)', level: 'Basic', ref: 'Neamen — Semiconductor Physics and Devices' },
    { id: 'pcb-05', num: 5, group: 'Bán dẫn', title: 'Diodes (Rectifier, Schottky, Zener, TVS, Flyback / Freewheeling)', level: 'Basic', ref: 'onsemi / Vishay Diode Application Notes' },
    { id: 'pcb-06', num: 6, group: 'Bán dẫn', title: 'BJT (Active/Saturation/Cutoff, β Variation, Base Drive, Thermal Runaway)', level: 'Basic', ref: 'Horowitz & Hill Ch.2' },
    { id: 'pcb-07', num: 7, group: 'Bán dẫn', title: 'MOSFET (V_GS(th), R_DS(on), Miller Plateau Q_g, Switching & Conduction Loss)', level: 'Intermediate', ref: 'Infineon AN — MOSFET Power Losses Calculation' },
    { id: 'pcb-08', num: 8, group: 'Analog', title: 'Op-Amp (Ideal vs Real: Vos, Ib, GBWP, Slew Rate, Rail-to-Rail, Stability)', level: 'Intermediate', ref: 'TI Op Amps for Everyone (SLOD006B)' },
    { id: 'pcb-09', num: 9, group: 'Analog', title: 'Analog Electronics (Instrumentation Amp, Current Sense, Precision Reference)', level: 'Intermediate', ref: 'Analog Devices MT-061 / MT-068 Tutorials' },
    { id: 'pcb-10', num: 10, group: 'Số', title: 'Digital Electronics (CMOS Logic Levels, Fan-out, Setup/Hold, Level Shifting)', level: 'Basic', ref: 'TI Logic Guide (SDYU001)' },
    { id: 'pcb-11', num: 11, group: 'Tín hiệu', title: 'Filters (Passive RC/LC, Active Sallen-Key, Anti-Aliasing before ADC)', level: 'Intermediate', ref: 'TI Active Filter Design Techniques (SLOA088)' },
    { id: 'pcb-12', num: 12, group: 'Tín hiệu', title: 'Oscillators & Clocks (Quartz Crystal Load Cap C_L, Pierce Oscillator Margin)', level: 'Intermediate', ref: 'ST AN2867 — Oscillator Design Guide' },
    { id: 'pcb-13', num: 13, group: 'Nguồn', title: 'Power Electronics (LDO vs Buck vs Boost vs Buck-Boost, Efficiency & Ripple)', level: 'Intermediate', ref: 'TI SLVA477B — Basic Calculation of a Buck Converter' },
    { id: 'pcb-14', num: 14, group: 'Nguồn', title: 'Power Supply Design (Inductor Sizing, Feedback Loop, Hot Loop Minimization)', level: 'Upper Intermediate', ref: 'TI SNVA021 / Analog Devices AN-136' },
    { id: 'pcb-15', num: 15, group: 'Nguồn', title: 'Battery Systems (Li-Ion CC/CV Charging, BMS Protection, Power Path, Fuel Gauge)', level: 'Upper Intermediate', ref: 'TI Battery Management Reference Guides' },
    { id: 'pcb-16', num: 16, group: 'Giao diện', title: 'Sensor Interface (Bridge Sensors, NTC Thermistor Linearization, Photodiode TIA)', level: 'Intermediate', ref: 'Analog Devices Sensor Signal Conditioning' },
    { id: 'pcb-17', num: 17, group: 'Giao diện', title: 'Signal Conditioning (Scaling, Biasing, Filtering, ADC Input Driver RC Kickback)', level: 'Upper Intermediate', ref: 'TI SLYT — Driving SAR ADCs' },
    { id: 'pcb-18', num: 18, group: 'Bảo vệ', title: 'Protection Circuits (TVS ESD IEC 61000-4-2, Reverse Polarity P-MOSFET, eFuse/PTC)', level: 'Intermediate', ref: 'TI SLVA680 — System-Level ESD Protection' },
    { id: 'pcb-19', num: 19, group: 'EDA', title: 'Schematic Design (Hierarchical Sheets, Net Naming, ERC, Derating, BOM Hygiene)', level: 'Basic', ref: 'KiCad / Altium Official Schematic Guidelines' },
    { id: 'pcb-20', num: 20, group: 'PCB', title: 'PCB Layout (Footprints IPC-7351, Placement Floorplan, Routing, Copper Pour)', level: 'Intermediate', ref: 'IPC-7351B / IPC-2221A' },
    { id: 'pcb-21', num: 21, group: 'PCB', title: 'Multilayer PCB (2, 4, 6, 8-Layer Stackups, Reference Planes, Stitching Vias)', level: 'Upper Intermediate', ref: 'Rick Hartley / Eric Bogatin Stackup Principles' },
    { id: 'pcb-22', num: 22, group: 'High-Speed', title: 'Signal Integrity (Return Current Path, Controlled Impedance, Diff Pairs, Crosstalk 3W)', level: 'Advanced', ref: 'Eric Bogatin — Signal and Power Integrity Simplified' },
    { id: 'pcb-23', num: 23, group: 'High-Speed', title: 'Power Integrity (PDN Impedance, Decoupling Cap SRF, Via Inductance, IR Drop)', level: 'Advanced', ref: 'TI PDN Design / Murata Decoupling Guide' },
    { id: 'pcb-24', num: 24, group: 'EMC', title: 'EMI / EMC Design (Differential vs Common-Mode Noise, CM Choke, Shielding, Edge Rate)', level: 'Advanced', ref: 'Henry Ott — Electromagnetic Compatibility Engineering' },
    { id: 'pcb-25', num: 25, group: 'Nhiệt', title: 'Thermal Design (R_θJA/R_θJC, Thermal Vias Array, Copper Plane Heatsinking)', level: 'Upper Intermediate', ref: 'TI SPRA953C — Semiconductor Thermal Metrics' },
    { id: 'pcb-26', num: 26, group: 'Sản xuất', title: 'DFM / DFA / DFT (Solder Mask Bridge, Annular Ring, Fiducials, Test Points, Panelization)', level: 'Upper Intermediate', ref: 'IPC-A-610 / JLCPCB & PCBWay Capabilities' },
    { id: 'pcb-27', num: 27, group: 'Sản xuất', title: 'PCB Manufacturing (Gerber RS-274X, Excellon Drill, Pick-and-Place CPL, Fab Notes)', level: 'Intermediate', ref: 'Ucamco Gerber Layer Format Specification' },
    { id: 'pcb-28', num: 28, group: 'Kiểm thử', title: 'PCB Testing & Validation (Continuity Check, Current-Limited Bring-Up, Ripple & Thermal Probe)', level: 'Upper Intermediate', ref: 'Hardware Bring-Up & Validation Engineering SOP' }
  ];

  // 9-Question Deep Pedagogical Exemplars (1 flagship module per Academy demonstrating full depth)
  const DEEP_MASTERY_MODULES = [
    {
      id: 'mastery-en-01',
      academy: 'english',
      badge: 'ACADEMY 01 · IELTS ACADEMIC EXEMPLAR',
      title: 'Tư duy Paraphrase & Chứng cứ Văn bản — Chìa khóa giải TRUE/FALSE/NOT GIVEN và Nâng Writing/Speaking lên Band 8.0',
      ref: 'IELTS.org Official Assessment Criteria · Cambridge Academic Reading & Writing Papers',
      q1_what: 'Paraphrase là khả năng diễn đạt lại chính xác cùng một mệnh đề bằng cấu trúc ngữ pháp và trường từ vựng khác mà KHÔNG làm thay đổi phạm vi khẳng định (scope) hay cường độ (modality: always / often / may).',
      q2_why: 'Trên 80% câu hỏi IELTS Listening & Reading không lặp lại nguyên văn từ khóa trong bài; và trong Writing/Speaking, tiêu chí Lexical Resource Band 8.0 yêu cầu "uses paraphrase effectively and flexibly".',
      q3_mechanism: 'Cơ chế 4 trục chuyển đổi: (1) Đổi từ loại — Nominalization (chuyển động từ sang danh từ: "costs rose sharply" → "a sharp surge in expenditure"); (2) Đổi chủ động ↔ bị động; (3) Dùng từ đồng nghĩa đúng sắc thái (register-matched synonym); (4) Đổi cấu trúc quan hệ logic (because → owing to / driven by).',
      q4_apply: 'Trong Reading TFNG: (Bước 1) Khoanh chủ thể + từ giới hạn phạm vi (only, most, primary, first); (Bước 2) Định vị câu chứa bằng chứng thật trong đoạn; (Bước 3) Đối chiếu từng vế: Khớp hoàn toàn = TRUE; Mâu thuẫn trực tiếp = FALSE; Thiếu thông tin so sánh/nguyên nhân = NOT GIVEN.',
      q5_conditions: 'Chỉ thay từ đồng nghĩa khi cùng văn phong (Academic vs Spoken) và đúng Collocation tự nhiên (ví dụ: "commit a crime", KHÔNG viết "do a crime" hay "perform a crime").',
      q6_limits: 'Không bao giờ paraphrase tên riêng, thuật ngữ khoa học chuẩn (photovoltaic, microcontroller, carbon dioxide) hoặc thay từ làm sai lệch nghĩa gốc (ví dụ "cheap" ≠ "inferior").',
      q7_mistakes: '3 lỗi kinh điển: (1) Suy diễn bằng kiến thức ngoài bài rồi chọn TRUE/FALSE thay vì NOT GIVEN; (2) Bỏ sót từ định lượng (some ≠ all, mainly ≠ solely); (3) "Thesaurus bombing" — thay từ khó vô nghĩa khiến bài viết gượng gạo (rớt LR xuống Band 6.0).',
      q8_verify: 'Tự kiểm tra bằng Bảng Đối chiếu 2 cột (Câu gốc ↔ Câu viết lại) và kiểm tra 3 câu hỏi: Nghĩa có bảo toàn 100%? Collocation có tự nhiên? Có giữ đúng mức độ chắc chắn (hedging) không?',
      q9_troubleshoot: 'Nếu đọc mãi vẫn phân vân FALSE vs NOT GIVEN: thử viết câu PHỦ ĐỊNH của đề bài. Nếu bài đọc chứng minh được câu phủ định đó là ĐÚNG → đáp án là FALSE. Nếu bài đọc không chứng minh được cả khẳng định lẫn phủ định → đáp án chắc chắn là NOT GIVEN.'
    },
    {
      id: 'mastery-emb-01',
      academy: 'embedded',
      badge: 'ACADEMY 02 · EMBEDDED ENGINEERING EXEMPLAR',
      title: 'STM32 & ARM Cortex-M: Lập trình Thanh ghi vs CMSIS vs LL vs HAL, Đồng bộ ISR–DMA & Chống Race Condition',
      ref: 'ARM DUI 0553 (Cortex-M4 TRM) · ST RM0090 (STM32F407) · ST UM1725 (HAL/LL Drivers)',
      q1_what: 'Hệ sinh thái firmware STM32 có 4 tầng trừu tượng: Register-level (ghi trực tiếp địa chỉ MMIO), CMSIS (struct ánh xạ thanh ghi chuẩn ARM/ST như `GPIOA->BSRR`), LL (Low-Layer inline mỏng, nhanh), và HAL (Hardware Abstraction Layer đa dòng, dễ chuyển chip).',
      q2_why: 'Nếu chỉ bấm CubeMX + HAL mà không hiểu thanh ghi và cơ chế phần cứng, kỹ sư sẽ bất lực khi gặp lỗi treo bus I2C, mất byte UART ở tốc độ cao, jitter PWM hoặc lỗi HardFault không rõ nguyên nhân.',
      q3_mechanism: 'CPU đọc/ghi ngoại vi thông qua Memory-Mapped I/O (vùng `0x4000_0000`–`0x5FFF_FFFF`) với từ khóa `volatile` để cấm compiler tối ưu hóa mất lệnh truy cập thanh ghi. Khi dùng `GPIOA->BSRR = (1U << 5)`, phần cứng đặt chân PA5 thành HIGH chỉ trong 1 chu kỳ ghi nguyên tử (atomic), không cần Read-Modify-Write như `GPIOA->ODR |= (1U << 5)` nên KHÔNG bao giờ bị ngắt xen ngang làm hỏng trạng thái chân khác!',
      q4_apply: 'Trade-off thực chiến: Dùng **HAL** cho khởi tạo ngoại vi phức tạp (USB, Ethernet, CAN init) để rút ngắn thời gian ra sản phẩm; dùng **LL / CMSIS Register** trong các vòng lặp thời gian thực chặt (ISR tần số cao ≥ 20 kHz, điều khiển động cơ FOC, bit-banging, DMA callback) để giảm độ trễ và tiết kiệm Flash/RAM.',
      q5_conditions: 'Mọi biến chia sẻ giữa Main Loop và ISR bắt buộc khai báo `volatile`, có kích thước truy cập nguyên tử (32-bit aligned trên Cortex-M) hoặc bảo vệ bằng vùng găng (`__disable_irq()` ngắn gọn / `BSRR` / Lock-free SPSC Ring Buffer).',
      q6_limits: 'HAL có overhead lớn (nhiều kiểm tra `HAL_LOCK`, cấu trúc Handle cồng kềnh) và có thể ẩn giấu lỗi Timeout blocking nếu gọi sai trong ISR (tuyệt đối KHÔNG gọi `HAL_Delay()` bên trong ISR có ưu tiên cao hơn hoặc bằng SysTick!).',
      q7_mistakes: '(1) Quên bật clock ngoại vi trong `RCC->AHB1ENR`/`APB1ENR` trước khi ghi thanh ghi → ghi vào khoảng không; (2) Dùng `ODR |=` ở cả Main và ISR gây mất bit ngẫu nhiên; (3) Không khai báo `volatile` khiến vòng `while (!flag);` treo vĩnh viễn ở mức tối ưu `-O2`.',
      q8_verify: 'Đo thời gian thực thi ISR bằng cách đảo 1 chân GPIO debug ở đầu/cuối ISR rồi đo độ rộng xung trên Oscilloscope / Logic Analyzer; đọc thanh ghi `SCB->CFSR` & `HFSR` khi debug HardFault.',
      q9_troubleshoot: 'Khi ngoại vi không chạy: Kiểm tra theo đúng 5 bước vàng: (1) Nguồn & Clock (`RCC->xxENR`); (2) Chế độ chân GPIO & Alternate Function (`AFx`); (3) Thứ tự ưu tiên NVIC & cờ Enable IRQ; (4) Cờ trạng thái Status/Error (ví dụ `USART_SR.ORE` Overrun phải đọc SR rồi DR để xóa!); (5) Đo thực tế bằng Logic Analyzer ngay tại chân MCU.'
    },
    {
      id: 'mastery-pcb-01',
      academy: 'pcb',
      badge: 'ACADEMY 03 · ELECTRONICS & PCB DESIGN EXEMPLAR',
      title: 'Thiết kế Mạch Nguồn Buck, Tổn hao MOSFET, Dòng Hồi tiếp (Return Path) & Chống Nhiễu EMI/EMC trên PCB 4 Lớp',
      ref: 'TI SLVA477B (Buck Calculations) · Infineon MOSFET Losses AN · Henry Ott (EMC Engineering) · IPC-2152',
      q1_what: 'Mạch Buck đồng bộ hạ áp bằng chuyển mạch tốc độ cao (300 kHz – 2.2 MHz) kết hợp cuộn cảm `L` và tụ lọc `C_out`, đạt hiệu suất 85–95% (vượt xa LDO khi độ sụt áp `V_in - V_out` lớn), nhưng phát sinh dòng xung `di/dt` và điện áp chuyển mạch `dv/dt` rất mạnh.',
      q2_why: '80% lỗi PCB không chạy ổn định hoặc rớt chứng chỉ EMC bắt nguồn từ thiết kế mạch nguồn: vòng dòng nóng (`Hot Loop`) quá rộng gây vọt áp ringing phá thủng IC, hoặc cắt rãnh mặt phẳng GND khiến dòng hồi tiếp tần số cao vòng xa tạo ăng-ten phát xạ.',
      q3_mechanism: 'Tổng tổn hao MOSFET gồm 2 thành phần chính: Tổn hao dẫn `P_cond = I_RMS² × R_DS(on) × (1 + α·ΔT)` (với `R_DS(on)` tăng ~1.4–1.6 lần ở `T_j = 125°C`!) và Tổn hao chuyển mạch `P_sw = 0.5 × V_in × I_out × (t_r + t_f) × f_sw`. Về mặt điện từ: ở tần số > 100 kHz, dòng hồi tiếp KHÔNG đi theo đường ngắn nhất (điện trở nhỏ nhất) mà đi ngay phía dưới đường tín hiệu/nguồn để tối thiểu hóa diện tích vòng lặp và độ tự cảm `L_loop` (`V_ring = L_loop × di/dt`).',
      q4_apply: 'Quy tắc vàng bố trí Buck trên PCB 4 lớp (`L1: Signal+Power / L2: Solid GND / L3: Power/GND / L4: Signal`): (1) Đặt tụ đầu vào `C_in` (MLCC X7R/X5R) sát nhất có thể vào chân `VIN` và `PGND` của IC (< 2–3 mm); (2) Giữ node chuyển mạch `SW` ngắn, gọn, đủ rộng chịu dòng nhưng KHÔNG mở rộng thừa thành ăng-ten `dv/dt`; (3) Đặt đường hồi tiếp `FB` tránh xa `SW` và cuộn cảm; (4) Nối `PGND` và `AGND` tại 1 điểm sạch hoặc qua mặt phẳng `L2 GND` liền mạch.',
      q5_conditions: 'Luôn kiểm tra suy giảm điện dung theo điện áp DC Bias của tụ MLCC (tụ `10 µF / 16 V` vỏ `0603` ở 12 V có thể chỉ còn `3.5 µF` thực tế!), chọn cuộn cảm có dòng bão hòa `I_sat ≥ 1.3 × I_peak`, và tính nhiệt độ tiếp giáp `T_j = T_a + P_loss × R_θJA < 125°C`.',
      q6_limits: 'Không bao giờ dùng dây kẹp cá sấu dài của que đo Oscilloscope để đo gợn sóng (ripple) nguồn Buck — vòng kẹp dài thu nhiễu từ trường làm sai kết quả gấp 5–10 lần! Bắt buộc dùng lò xo mass ngắn (ground spring) ngay hai đầu tụ `C_out`.',
      q7_mistakes: '(1) Đặt tụ `C_in` qua 1 via nhỏ cách IC 15 mm → tạo vọt áp 30–40 V phá IC Buck; (2) Chọn cuộn cảm chỉ nhìn `I_rms` quên `I_sat` → lõi bão hòa, dòng vọt gây cháy MOSFET; (3) Kéo đường `SPI/CAN/USB` băng qua rãnh cắt trên lớp `L2 GND`.',
      q8_verify: 'Kiểm tra thực nghiệm khi Bring-up: (1) Đo thông mạch `VIN-GND` & `VOUT-GND` trước khi cấp nguồn; (2) Cấp nguồn bằng máy cấp nguồn có giới hạn dòng (`Current Limit`); (3) Đo ripple `V_out` bằng ground spring (< 1–2% `V_out`); (4) Đo overshoot tại node `SW` (< 80% `V_max` của IC); (5) Chụp ảnh nhiệt (thermal camera) ở tải 100% sau 15 phút.',
      q9_troubleshoot: 'Nếu mạch Buck bị rít (audible noise) hoặc dao động bất ổn: kiểm tra tụ `C_out` (ESR quá thấp hoặc quá cao với mạch điều khiển loại cũ), kiểm tra dây `FB` có bị nhiễu từ cuộn cảm không, kiểm tra xem cuộn cảm có bị bão hòa khi tải tăng đột ngột hay mạch đang rơi vào chế độ giới hạn dòng hiccup.'
    }
  ];

  window.LexiApp.ACADEMY_CURRICULA = {
    ieltsStages: IELTS_STAGES,
    embeddedTopics: EMBEDDED_30_TOPICS,
    pcbTopics: ELECTRONICS_PCB_28_TOPICS,
    deepModules: DEEP_MASTERY_MODULES
  };
})();
