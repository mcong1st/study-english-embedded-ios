window.LexiApp = window.LexiApp || {};

/* Học phần Tiếng Anh Chuyên sâu Mục tiêu IELTS 8.0+ (v31)
 * Tham chiếu nguồn chính thống quốc tế:
 * - IELTS Official Band Descriptors (British Council / IDP — Writing TA/TR, CC, LR, GRA & Speaking FC, LR, GRA, P)
 * - CEFR Companion Volume (Council of Europe, 2020 — A1 to C2 Descriptors)
 * - Raymond Murphy (English Grammar in Use) & Martin Hewings (Advanced Grammar in Use — Cambridge)
 * - Mark Hancock / Martin Hewings (English Pronunciation in Use — Connected Speech)
 * - Oxford 3000 & Oxford 5000 (C1) · Cambridge English Collocations in Use
 */
(function () {
  // 1. Mở rộng chiều sâu IELTS 8.0+ + Bẫy Việt-hóa + Kỹ thuật cho 14/14 chuyên đề GRAMMAR_LIBRARY
  const grammarDeepEnrich = {
    'gm-pos': {
      source: 'Raymond Murphy — English Grammar in Use; Martin Hewings — Advanced Grammar in Use (Nominalization)',
      mindset: 'Ở Band 6.0, thí sinh hay dùng chuỗi động từ đơn lẻ ("The government should invest more because pollution increases"). Lên **IELTS 8.0+**, chìa khóa về từ loại là **Nominalization (Danh từ hóa)** và **Collocational Precision** (chọn đúng trạng từ đi với tính từ/động từ, ví dụ *markedly deteriorate*, *stringently regulate*).',
      vnTraps: [
        'Dịch thẳng tiếng Việt bỏ mất đuôi từ loại: viết *"This circuit is very stable operate"* thay vì *"This circuit operates with high stability"* hoặc *"operates stably"*.',
        'Lạm dụng tính từ chung chung (*good, bad, big, very*) thay vì tính từ học thuật chính xác (*viable, detrimental, substantial, negligible*).',
        'Nhầm tính từ đuôi `-ed` (cảm giác của người) và `-ing` (bản chất sự vật): *"The datasheet is confused"* → phải là *"The datasheet is confusing"*. '
      ],
      ielts8Examples: [
        'The **rapid proliferation** of autonomous sensors has **fundamentally reshaped** modern industrial diagnostics.',
        'A **disproportionately high** allocation of urban budgets toward road expansion often yields **diminishing returns**.'
      ],
      techExamples: [
        'Excessive parasitic inductance **severely degrades** switch-node integrity during high-speed transitions.',
        'Proper thermal **dissipation** ensures long-term **reliability** under continuous industrial loads.'
      ]
    },
    'gm-struct': {
      source: 'Cambridge Grammar of English (Carter & McCarthy); IELTS Official GRA Band 8 Descriptor',
      mindset: 'Tiêu chí **Grammatical Range & Accuracy (GRA) Band 8.0** yêu cầu *đa dạng cấu trúc câu tự nhiên và phần lớn câu hoàn toàn không có lỗi*. Đừng chỉ viết câu đơn `S + V + O`: hãy đan xen nhịp nhàng giữa câu ngắn chốt ý (punchy topic sentence) với câu phức có cụm danh từ dài, mệnh đề quan hệ rút gọn và trạng ngữ mở đầu.',
      vnTraps: [
        'Lỗi **Comma Splice** (nối 2 mệnh đề độc lập chỉ bằng dấu phẩy theo thói quen tiếng Việt): *"The board failed EMI, we added a choke"* → phải dùng dấu chấm phẩy `;`, liên từ `so`, hoặc biến thành câu phức `Because...`.',
        'Thiếu chủ ngữ giả `It / There` trong câu tiếng Anh: viết *"Is important to check ERC"* → phải là *"It is imperative to verify ERC"*.',
        'Lỗi mất hòa hợp Chủ–Vị khi chủ ngữ là cụm danh từ dài: *"The number of failed boards have risen"* → phải là **`has risen`** (chủ ngữ lõi là `number`).'
      ],
      ielts8Examples: [
        '**Not only does** early bilingual education enhance cognitive flexibility, **but it also** broadens career mobility.',
        '**There remains** compelling evidence that sustained daily practice outperforms sporadic cramming.'
      ],
      techExamples: [
        '**What distinguishes** a robust 4-layer stackup from a noisy 2-layer board **is** the proximity of its reference plane.',
        '**Only by minimizing** the buck input hot loop **can engineers** suppress 150 MHz ringing reliably.'
      ]
    },
    'gm-tenses': {
      source: 'Raymond Murphy — English Grammar in Use (Units 1–25); IELTS Writing Task 1 & 2 Official Guide',
      mindset: 'Người đạt Band 8.0 không cố nhồi cả 12 thì mà **chọn thì cực kỳ nhất quán theo trục thời gian**: dùng **Present Perfect** cho xu hướng kéo dài từ quá khứ tới nay (*has witnessed a steady rise*), **Past Simple** cho số liệu quá khứ có mốc năm cụ thể (Task 1), và **Future Perfect / Be projected to** cho dự báo tương lai.',
      vnTraps: [
        'Dùng Present Simple thay cho Present Perfect khi có *since / over the past decade*: viết *"Over the last decade, IoT grows rapidly"* → phải là **`has grown rapidly`**.',
        'Trộn lẫn thì quá khứ và hiện tại khi mô tả cùng một biểu đồ năm 2010–2020 trong IELTS Task 1.',
        'Dùng thì tiếp diễn với động từ trạng thái (*know, believe, consist of, belong*): viết *"The PCB is consisting of 4 layers"* → phải là **`consists of`**.'
      ],
      ielts8Examples: [
        'Over the past two decades, renewable energy adoption **has surged**, whereas coal consumption **peaked** in 2013 and **has since declined**.',
        'By 2035, automated transit networks **are projected to have replaced** a substantial share of diesel fleets.'
      ],
      techExamples: [
        'Since we **migrated** the design to ENIG, QFN assembly yield **has remained** consistently above 99.4%.',
        'Before the CPU **switches** to 168 MHz, the startup routine **must have configured** five Flash wait states.'
      ]
    },
    'gm-articles': {
      source: 'Martin Hewings — Advanced Grammar in Use (Units 45–50); Oxford Learner\'s Dictionary',
      mindset: 'Mạo từ (`a/an/the/Ø`) là **lỗi phổ biến số 1** kéo thí sinh Việt Nam từ Band 8.0 tụt xuống 7.0 ở tiêu chí GRA! Quy tắc cốt lõi: danh từ đếm được số ít **KHÔNG BAO GIỜ đứng trần** (phải có `a/an`, `the`, hoặc từ hạn định `this/my/each`); danh từ số nhiều/không đếm được nói chung thì **KHÔNG dùng `the`** (*Technology shapes society*, không phải *The technology*).',
      vnTraps: [
        'Bỏ quên mạo từ trước danh từ đếm được số ít: *"Engineer checked oscilloscope"* → phải là **`The engineer checked the oscilloscope`**.',
        'Thêm `the` thừa trước danh từ trừu tượng nói chung: *"The education is vital for the society"* → **`Education is vital for society`**.',
        'Nhầm `a` và `an` theo chữ cái thay vì **âm phát âm**: viết *"an university"* (sai, vì `/juː/` là phụ âm → **`a university`**) và *"a MCU"* (sai, vì `M` đọc `/em/` → **`an MCU`**!).'
      ],
      ielts8Examples: [
        '**Ø Access** to **Ø affordable** healthcare remains **a** cornerstone of **Ø** socioeconomic stability.',
        '**The** disparity between rural and metropolitan schools has widened over **the** past decade.'
      ],
      techExamples: [
        'Always route **a** 50-ohm trace over **an** unbroken ground plane to preserve **Ø** signal integrity.',
        '**The** decoupling capacitor adjacent to **the** VDD pin supplies **Ø** transient switching current.'
      ]
    },
    'gm-prep': {
      source: 'Oxford Collocations Dictionary; Cambridge English Grammar in Use (Units 121–136)',
      mindset: 'Giới từ không thể đoán bằng cách dịch tiếng Việt — phải học theo **cụm cố định (Dependent Prepositions)** như *attribute A to B, stem from, be susceptible to, comply with, compensate for, account for*. Dùng chuẩn giới từ giúp câu văn tự nhiên như người bản xứ ở Band 8.0.',
      vnTraps: [
        'Dịch word-by-word từ tiếng Việt: *"discuss about the issue"* (sai → **`discuss the issue`**), *"emphasize on"* (sai → **`emphasize`**), *"depend in"* (sai → **`depend on`**).',
        'Nhầm `in` vs `by` khi tả số liệu Task 1: tăng *thêm* 20% là **`rose by 20%`**, tăng *tới mốc* 20% là **`rose to 20%`**, còn mức tăng 20% là **`a rise of 20%`**!',
        'Dùng sai `between` (2 đối tượng/mối quan hệ trực tiếp) vs `among` (trong tập hợp nhiều đối tượng).'
      ],
      ielts8Examples: [
        'Urban congestion can largely be **attributed to** underinvestment **in** reliable public rail networks.',
        'Expenditure on healthcare **accounted for** 18% of GDP, rising **by** four percentage points **within** five years.'
      ],
      techExamples: [
        'High-impedance sensor nodes are highly **susceptible to** surface leakage unless protected **by** a guard ring.',
        'Our power supply layout fully **complies with** IEC 62368-1 requirements **for** reinforced isolation.'
      ]
    },
    'gm-modals': {
      source: 'Martin Hewings — Advanced Grammar in Use (Units 15–20); Academic Hedging (IELTS Band 8)',
      mindset: 'Bí quyết lớn của **IELTS Writing Task 2 Band 8.0** là **Academic Hedging (Nói có chừng mực, khoa học)** dùng động từ khuyết thiếu (`may, might, could, would tend to, is likely to`) thay vì khẳng định tuyệt đối cực đoan (*will always cause, proves 100%*). Ngoài ra `must have V3 / could have V3 / should have V3` cực mạnh khi suy luận nguyên nhân trong Speaking Part 3 và phân tích lỗi kỹ thuật.',
      vnTraps: [
        'Viết quá cực đoan thiếu sắc thái học thuật: *"Remote work will destroy teamwork"* → nâng lên Band 8: *"Unstructured remote work **may inadvertently erode** spontaneous collaboration."*',
        'Chia động từ có `to` hoặc `-s` sau modal verb: *"can to reduce"*, *"must checks"*.',
        'Nhầm `must not` (CẤM tuyệt đối — hay dùng trong chuẩn IPC/Datasheet!) với `don\'t have to` (không bắt buộc).'
      ],
      ielts8Examples: [
        'Without targeted retraining subsidies, rapid automation **could disproportionately displace** entry-level workers.',
        'Policymakers **ought to have anticipated** the demographic shift well before pension deficits escalated.'
      ],
      techExamples: [
        'The reset **must have been triggered** by a brown-out spike when the Wi-Fi PA transmitted.',
        'Unprotected I/O lines **must not** be routed parallel to the trace between the connector and the TVS.'
      ]
    },
    'gm-passive': {
      source: 'Raymond Murphy (Units 42–46); IELTS Task 1 Process & Technical Documentation Standards',
      mindset: 'Câu bị động là xương sống của **IELTS Writing Task 1 Process/Map** và **báo cáo kỹ thuật/Datasheet** vì nó đặt trọng tâm vào **quy trình, hệ thống và kết quả khách quan** thay vì người thực hiện. Ở Band 8.0, kết hợp thêm **Impersonal Reporting Passive** (*It is widely contended that... / X is estimated to have...*) để mở bài và nêu lập luận cực sắc.',
      vnTraps: [
        'Dùng bị động cho **nội động từ (Intransitive Verbs)** như *happen, occur, rise, fall, exist*: viết *"The error was occurred"* → phải là **`The error occurred`**!',
        'Lạm dụng bị động khiến câu rườm rà trong Speaking — trong Speaking nên giữ 80% chủ động tự nhiên, chỉ dùng bị động khi không cần nêu chủ thể.',
        'Quên biến đổi thì của `be`: *"The PCB is fabricated yesterday"* → phải là **`was fabricated`**.'
      ],
      ielts8Examples: [
        'Once the raw glass **has been sorted and crushed**, the mixture **is melted** in a furnace at 1,500 °C.',
        'Early childhood nutrition **is widely acknowledged to exert** a lasting influence on cognitive development.'
      ],
      techExamples: [
        'The firmware image **is verified** via hardware CRC32 before the vector table **is relocated**.',
        'Thermal vias **are plugged and plated over** so that molten solder **is not wicked** away during reflow.'
      ]
    },
    'gm-cond': {
      source: 'Martin Hewings — Advanced Grammar in Use (Units 83–86); IELTS Speaking Part 3 & Writing Task 2',
      mindset: 'Để chạm **GRA Band 8.0**, hãy vượt qua câu điều kiện loại 1–2 đơn giản để dùng tự nhiên **Mixed Conditionals (Loại hỗn hợp)**, **Inverted Conditionals (`Were governments to...`, `Had engineers verified...`, `Should the voltage exceed...`)**, và các liên từ điều kiện học thuật (`provided that, unless, on condition that, were it not for`).',
      vnTraps: [
        'Dùng `will` trong mệnh đề `if`: *"If the current will exceed 3 A, it burns"* → phải là **`If the current exceeds 3 A...`**.',
        'Dùng sai phủ định kép với `unless` (= `if ... not`): viết *"Unless you don\'t add a pull-up"* → **`Unless you add a pull-up`**.',
        'Quên đổi `was → were` trong văn phong trang trọng/đảo ngữ: **`Were this policy to be enacted...`**.'
      ],
      ielts8Examples: [
        '**Were municipalities to prioritize** protected cycling corridors, commuter emissions **would fall** substantially.',
        '**Had urban planners invested** in metro transit thirty years ago, residents **would not be facing** severe gridlock today.'
      ],
      techExamples: [
        '**Should the bus voltage exceed** 36 V, the TVS diode clamps the transient within nanoseconds.',
        '**Had we checked** the DC-bias curve earlier, Rev A **would not have suffered** from buck instability.'
      ]
    },
    'gm-rel': {
      source: 'Raymond Murphy (Units 92–97); IELTS GRA Band 8 Complex Sentences',
      mindset: 'Mệnh đề quan hệ và **Mệnh đề quan hệ rút gọn (`V-ing` chủ động / `V3` bị động)** + **Sentential Relative Clause (`, which + V` bổ nghĩa cho cả mệnh đề trước)** là công cụ nén thông tin cực kỳ sang trọng giúp bài viết IELTS Task 2 đạt mật độ học thuật cao mà không bị dài dòng.',
      vnTraps: [
        'Dùng `that` sau dấu phẩy trong mệnh đề không xác định: *"ENIG, that is very flat,..."* → BẮT BUỘC dùng **`which`**!',
        'Lặp đại từ thừa ở cuối mệnh đề: *"The sensor which we calibrated it yesterday"* → bỏ `it` (`The sensor which we calibrated yesterday`).',
        'Quên dấu phẩy trước `which` khi thay thế cho cả câu trước: *"...failed EMI, **which** delayed mass production."*'
      ],
      ielts8Examples: [
        'Governments often subsidize fossil fuels, **which inadvertently undermines** incentives for clean innovation.',
        'Policies **designed** without local consultation rarely achieve the compliance **required** for long-term success.'
      ],
      techExamples: [
        'A trace **routed** over a split ground plane creates a large loop, **which** directly amplifies radiated EMI.',
        'Engineers **working** on 2.4 GHz modules must allocate a keepout zone **extending** through every copper layer.'
      ]
    },
    'gm-rep': {
      source: 'Martin Hewings (Units 32–39); Academic Citation & Paraphrasing in IELTS',
      mindset: 'Trong IELTS Writing và báo cáo kỹ sư, ít khi ta chép nguyên câu nói trực tiếp — thay vào đó ta dùng **Reporting Verbs giàu sắc thái** (*contend, assert, caution, underscore, recommend that + bare infinitive*) để trích dẫn nghiên cứu hoặc khuyến nghị của chuẩn quốc tế.',
      vnTraps: [
        'Giữ trật tự câu hỏi trong câu tường thuật gián tiếp: *"He asked where is the test point"* → phải là **`where the test point was`**.',
        'Nhầm `say` (không đi thẳng tân ngữ người: *said to me*) với `tell` (bắt buộc có tân ngữ người: *told me*).',
        'Lùi thì máy móc cho **chân lý khoa học/định luật vật lý**: *"Henry Ott proved that return current **follows** (giữ hiện tại đơn!) the path of least impedance."*'
      ],
      ielts8Examples: [
        'Critics **contend that** standardized testing narrows curricula, whereas proponents **maintain that** it ensures accountability.',
        'Economists **have repeatedly cautioned that** short-term stimulus alone cannot resolve structural productivity gaps.'
      ],
      techExamples: [
        'Analog Devices MT-031 **explicitly recommends that** designers **tie** AGND and DGND to a single solid ground plane.',
        'The compliance lab **reported that** the 144 MHz peak **exceeded** the FCC Class B limit by 6 dB.'
      ]
    },
    'gm-ger': {
      source: 'Raymond Murphy (Units 53–68); Verb Patterns in Academic English',
      mindset: 'Phân biệt chính xác nhóm động từ đi với **`V-ing`** (*avoid, risk, warrant, justify, entail, result in*), nhóm đi với **`to-V`** (*tend, fail, strive, enable O to V, compel O to V*), và những động từ đổi hẳn nghĩa (*stop doing vs stop to do; remember doing vs remember to do; try doing vs try to do*). Đặc biệt nhớ `to` là **giới từ** trong *be committed to V-ing, look forward to V-ing, be accustomed to V-ing, contribute to V-ing*!',
      vnTraps: [
        'Viết `to + V nguyên mẫu` sau các cụm có giới từ `to`: *"contribute to reduce"* (sai → **`contribute to reducing`**!), *"object to use"* (sai → **`object to using`**).',
        'Dùng `to-V` sau `avoid / suggest / prevent`: *"avoid to split ground"* → **`avoid splitting ground`**.',
        'Quên biến động từ làm chủ ngữ sang `V-ing`: *"Design a clean stackup takes time"* → **`Designing a clean stackup takes time`**.'
      ],
      ielts8Examples: [
        'Expanding public green spaces **contributes to mitigating** urban heat islands while **fostering** social cohesion.',
        'Relying solely on punitive fines often **fails to address** the underlying causes of non-compliance.'
      ],
      techExamples: [
        'Placing stitching vias beside signal transitions **prevents** return currents **from taking** long inductive detours.',
        'Engineers should **avoid routing** sensitive analog feedback traces beneath switching inductors.'
      ]
    },
    'gm-comp': {
      source: 'IELTS Writing Task 1 Official Band 8 Comparisons; Martin Hewings (Units 72–73)',
      mindset: 'Trong IELTS Writing Task 1, ăn điểm Band 8.0 nằm ở khả năng **so sánh định lượng sắc bén** dùng trạng từ cường độ (*marginally higher, substantially lower, nearly threefold, by a wide margin*) và cấu trúc **Double Comparative (`The + comp..., the + comp...`)** hoặc **So sánh bội số (`twice as wide as`)**.',
      vnTraps: [
        'So sánh khập khiễng 2 đối tượng không cùng loại: *"The impedance of 4-layer is lower than 2-layer"* → phải có **`that of`**: **`lower than that of a 2-layer board`**!',
        'Dùng thừa `more` với tính từ ngắn hoặc đã có đuôi `-er`: *"more faster"*, *"more cheaper"*.',
        'Nhầm `as...as` với `than`: *"twice higher than"* kém tự nhiên hơn **`twice as high as`** hoặc **`double the figure of`**.'
      ],
      ielts8Examples: [
        'Solar generation capacity in 2024 was **nearly four times as high as that of** wind power in the same region.',
        '**The more transparently** institutions publish performance metrics, **the greater** public trust tends to become.'
      ],
      techExamples: [
        '**The thinner** the prepreg between L1 and L2, **the lower** the crosstalk between adjacent signal traces.',
        'The mounting inductance of a side-by-side dual-via 0402 cap is **roughly five times lower than that of** a long-trace placement.'
      ]
    },
    'gm-complex': {
      source: 'IELTS Official Coherence & Cohesion (CC) + GRA Band 8 Descriptors',
      mindset: 'Band 7.0 hay lạm dụng từ nối cơ học đầu câu (*Firstly, Moreover, Furthermore, In conclusion*). Lên **IELTS 8.0+**, tính mạch lạc (**Coherence & Cohesion**) đến từ **từ nối phụ thuộc tự nhiên bên trong câu** (`Albeit, Whereas, Notwithstanding, While acknowledging that..., Given that..., Insofar as...`) và phép nối bằng từ vựng tham chiếu (*This disparity..., Such an approach...*).',
      vnTraps: [
        'Dùng đồng thời cả `Although` và `but` (hoặc `Because` và `so`) theo thói quen tiếng Việt: *"Although it is expensive, but 4-layer is better"* → BỎ `but`!',
        'Nhầm `Despite / In spite of` (+ Cụm danh từ / V-ing) với `Although / Even though` (+ Mệnh đề S + V).',
        'Lạm dụng *Besides* hoặc *On the other hand* sai ngữ cảnh (chỉ dùng *On the other hand* khi có 2 mặt tương phản rõ rệt của cùng 1 vấn đề).'
      ],
      ielts8Examples: [
        '**While acknowledging that** congestion charges impose short-term costs on commuters, **such measures** reliably fund cleaner transit.',
        'The pilot scheme achieved measurable gains, **albeit** at a **substantially higher** administrative cost than projected.'
      ],
      techExamples: [
        '**Notwithstanding** its higher unit cost, ENIG finish is indispensable **insofar as** 0.5 mm QFN planarity is concerned.',
        '**Given that** FR-4 solder mask is not certified insulation, mains creepage must be enforced in bare copper.'
      ]
    },
    'gm-adv': {
      source: 'Martin Hewings — Advanced Grammar in Use (Units 99–100: Inversion, Clefts & Participle Clauses)',
      mindset: 'Các cấu trúc nâng cao như **Đảo ngữ phủ định (`Not only...`, `Rarely...`, `Under no circumstances...`)**, **Câu chẻ nhấn mạnh (`It is ... that...`, `What matters most is...`)**, và **Mệnh đề phân từ mở đầu (`Having analyzed...`, `Driven by...`)** là dấu ấn phân biệt bài viết Band 8.0+ — nhưng nguyên tắc vàng là **dùng 1–2 lần đúng chỗ tự nhiên**, KHÔNG nhồi nhét gượng ép!',
      vnTraps: [
        'Quên đảo trợ động từ sau trạng từ phủ định đầu câu: *"Not only it reduces EMI..."* → phải là **`Not only does it reduce EMI...`**!',
        'Lỗi **Dangling Participle** (hai vế lệch chủ ngữ): *"Routing over the slot, the EMI increased"* (sai vì EMI không tự đi dây!) → phải là **`Routed over a slot, the trace radiates severe EMI`**.',
        'Dùng sai vị trí trong `Only when / Only after`: đảo ngữ nằm ở **mệnh đề chính phía sau**, KHÔNG đảo ở mệnh đề `Only when`!'
      ],
      ielts8Examples: [
        '**Under no circumstances should** short-term fiscal expediency compromise long-term environmental safeguards.',
        '**Having weighed** both economic viability and social equity, municipal leaders adopted a phased transition.'
      ],
      techExamples: [
        '**Rarely does** a single bypass capacitor cure a PDN resonance problem without low-inductance via placement.',
        '**Driven by** a 40 A/ns ESD surge, even 2 nH of stub inductance generates an 80 V destructive spike.'
      ]
    }
  };

  // 2. Học phần Phát âm & Nối âm Chuẩn Band 8.0 (Cambridge English Pronunciation in Use)
  const connectedSpeechUnits = [
    {
      id: 'cs-1',
      title: '1. Consonant → Vowel Linking (Nối Phụ âm cuối sang Nguyên âm đầu)',
      cefr: 'B1–C1',
      rule: 'Khi một từ kết thúc bằng **âm phụ âm** và từ tiếp theo bắt đầu bằng **âm nguyên âm**, người bản xứ nối liền chúng thành một dòng mượt mà (không ngắt khựng từng từ như tiếng Việt).',
      pairs: [
        { slow: 'check it out', natural: 'che-ki-tout  /tʃe.kɪˈtaʊt/', vi: 'kiểm tra thử xem' },
        { slow: 'turn on a light', natural: 'tur-no-na light  /tɜː.nɒ.nə laɪt/', vi: 'bật đèn lên' },
        { slow: 'an active input', natural: 'a-nac-ti-vin-put  /əˈnæk.tɪv ˈɪn.pʊt/', vi: 'một ngõ vào tích cực' }
      ],
      tip: 'Luyện bằng cách đọc chậm nối dính trước (`check_it_out`), sau đó tăng lên tốc độ tự nhiên 1.0× để cải thiện Fluency & Pronunciation IELTS 8.0.'
    },
    {
      id: 'cs-2',
      title: '2. Vowel → Vowel Intrusion (Chèn âm nối /j/, /w/, /r/)',
      cefr: 'B2–C1',
      rule: 'Khi 2 nguyên âm đứng sát nhau giữa 2 từ, miệng tự động trượt thêm 1 bán nguyên âm nhẹ: sau `/iː, ɪ, aɪ, eɪ/` chèn **`/j/`**; sau `/uː, əʊ, aʊ/` chèn **`/w/`**; trong giọng Anh-Anh sau `/ə, ɑː, ɔː/` chèn **Linking `/r/`**.',
      pairs: [
        { slow: 'see it clearly', natural: 'see-/j/-it clearly', vi: 'nhìn thấy rõ ràng' },
        { slow: 'go out and do it', natural: 'go-/w/-out and do-/w/-it', vi: 'ra ngoài và làm đi' },
        { slow: 'the idea of law and order', natural: 'the idea-/r/-of law-/r/-and order', vi: 'ý tưởng về pháp luật & trật tự' }
      ],
      tip: 'Đừng cố gồng phát âm chữ `/j/` hay `/w/` quá mạnh — chỉ cần giữ luồng hơi liên tục khi môi chuyển từ tròn sang mở là âm nối tự xuất hiện!'
    },
    {
      id: 'cs-3',
      title: '3. Elision (Lược bỏ âm /t/ và /d/ giữa cụm phụ âm)',
      cefr: 'B2–C1',
      rule: 'Trong tốc độ nói tự nhiên, khi `/t/` hoặc `/d/` kẹp giữa 2 phụ âm khác ở cuối từ, người bản xứ thường **lược nhẹ** nó để không bị vấp lưỡi — đây là lý do bạn nghe IELTS Listening bị hụt từ nếu chỉ quen đọc từng chữ!',
      pairs: [
        { slow: 'next week / last night', natural: 'nex_week / las_night', vi: 'tuần tới / đêm qua' },
        { slow: 'hand me that board', natural: 'han_me that board', vi: 'đưa tôi cái bo mạch đó' },
        { slow: 'must be grounded', natural: 'mus_be grounded', vi: 'phải được nối đất' }
      ],
      tip: 'Lưu ý: Chỉ lược khi nói tự nhiên; ở âm cuối `-ed/-s` mang nghĩa ngữ pháp trước nguyên âm (`worked_out`), vẫn giữ rõ để không mất điểm GRA!'
    },
    {
      id: 'cs-4',
      title: '4. Assimilation (Đồng hóa âm kề nhau — /d+j/ → /dʒ/, /t+j/ → /tʃ/)',
      cefr: 'B2–C1',
      rule: 'Hai phụ âm chạm nhau tại ranh giới từ biến đổi để khớp vị trí lưỡi: `/t/ + /j/ → /tʃ/` (*won\'t you*), `/d/ + /j/ → /dʒ/` (*did you, would you*), và `/n/` trước `/p, b, m/` trượt thành `/m/` (*in public → im public*).',
      pairs: [
        { slow: 'Did you check the trace?', natural: 'Di-dʒu check the trace?', vi: 'Bạn đã kiểm tra đường mạch chưa?' },
        { slow: 'Would you mind explaining?', natural: 'Wou-dʒu mind explaining?', vi: 'Bạn có phiền giải thích không?' },
        { slow: 'ten percent / green board', natural: 'tem percent / greem board', vi: 'mười phần trăm / bo màu xanh' }
      ],
      tip: 'Hiểu quy tắc Assimilation giúp tai bạn bắt dính 100% câu hỏi tốc độ nhanh của giám khảo IELTS Speaking Part 3 và đồng nghiệp bản xứ!'
    },
    {
      id: 'cs-5',
      title: '5. Weak Forms & Schwa `/ə/` (Bí mật Nhịp điệu Tự nhiên Band 8.0)',
      cefr: 'A2–C1',
      rule: 'Tiếng Anh là ngôn ngữ **Stress-Timed (nhịp theo trọng âm)**, KHÔNG phải Syllable-Timed như tiếng Việt! Các từ chức năng (*to, for, of, and, can, was, at, from*) khi không nhấn mạnh đều bị rút gọn thành âm nhẹ **`/ə/` (Schwa)** để làm nổi bật các từ mang nghĩa chính (Content Words).',
      pairs: [
        { slow: 'I WANT TO GO FOR A WALK', natural: 'I WANT tə GO fə-rə WALK', vi: 'Tôi muốn đi dạo' },
        { slow: 'A cup of coffee and a piece of cake', natural: 'ə CUP əv COF-fee ən ə PIECE əv CAKE', vi: 'Một tách cà phê và một miếng bánh' },
        { slow: 'We can verify it at the lab', natural: 'We kən VER-i-fy it ət ðə LAB', vi: 'Ta có thể kiểm chứng nó tại phòng lab' }
      ],
      tip: 'Lỗi "đọc đều đều như robot" của người Việt là do đọc mạnh tất cả các từ (*I - WANT - TO - GO - FOR - A*). Hãy hạ nhỏ và nhanh các từ chức năng về `/ə/`!'
    },
    {
      id: 'cs-6',
      title: '6. Sentence Stress, Contrastive Focus & Intonation (Ngữ điệu Band 8.0)',
      cefr: 'B2–C2',
      rule: 'Giám khảo chấm **Pronunciation Band 8.0** tìm kiếm khả năng dùng **Intonation (lên/xuống giọng)** và **Contrastive Stress (nhấn tương phản)** để truyền tải thái độ, sắc thái và sự tự tin: xuống giọng cuối câu trần thuật/câu hỏi Wh-, lên giọng nhẹ ở ý liệt kê chưa hết, và nhấn mạnh vào từ đối lập.',
      pairs: [
        { slow: 'It is not frequency, it is rise time that matters.', natural: 'It is NOT FRE-quency, it is RISE time that MAT-ters.', vi: 'Không phải tần số, chính thời gian sườn xung mới quan trọng.' },
        { slow: 'While cost matters, reliability is paramount.', natural: 'While COST matters (↗), reli-A-bility is PAR-amount (↘).', vi: 'Dù chi phí quan trọng, độ tin cậy mới là tối thượng.' },
        { slow: 'Really? That is fascinating!', natural: 'REAL-ly? (↗) That is FAS-cinating! (↘)', vi: 'Thật sao? Điều đó thật thú vị!' }
      ],
      tip: 'Trong IELTS Speaking Part 2 & 3, nhấn rõ 2–3 từ khóa mỗi câu kèm ngắt nghỉ tự nhiên theo cụm ý (Chunking) tốt hơn nhiều so với nói nhanh liên thanh!'
    }
  ];

  // 3. Phòng Luyện Nâng Band IELTS 6.0 → 8.0+ (4 Tiêu chí chính thức + 12 Cặp Rewrite thật)
  const ieltsRubricGuide = {
    source: 'IELTS Official Band Descriptors (British Council / IDP / Cambridge Assessment English)',
    criteria: [
      { code: 'TA / TR (25%)', name: 'Task Achievement / Task Response', b6: 'Trả lời đủ ý nhưng lập luận còn chung chung, đôi chỗ thiếu dẫn chứng cụ thể hoặc chưa đào sâu 2 mặt.', b7: 'Trả lời rõ ràng mọi phần đề bài, có lập trường xuyên suốt và ý chính phát triển tốt.', b8: 'Giải quyết trọn vẹn, sắc sảo mọi khía cạnh đề bài; lập luận mạch lạc, có chiều sâu, phản biện sắc bén và dẫn chứng thuyết phục.' },
      { code: 'CC (25%)', name: 'Coherence & Cohesion', b6: 'Sắp xếp có logic nhưng dùng từ nối máy móc (*Firstly, Moreover*) hoặc lặp từ nối đầu câu.', b7: 'Chia đoạn rõ ý trung tâm, dùng đa dạng phép nối dù đôi chỗ còn hơi lạm dụng từ nối.', b8: 'Dòng chảy ý tưởng hoàn toàn tự nhiên; mỗi đoạn 1 trọng tâm chặt chẽ; nối ý tinh tế bằng từ tham chiếu & cấu trúc câu, gần như không gây chú ý.' },
      { code: 'LR (25%)', name: 'Lexical Resource', b6: 'Đủ từ vựng diễn đạt nhưng lặp từ phổ thông; dùng từ học thuật đôi khi sai ngữ cảnh/collocation.', b7: 'Dùng từ vựng linh hoạt, có *less common lexical items* và ý thức rõ về phong cách/collocation.', b8: 'Kho từ rộng và chính xác; dùng **collocations C1/C2 tự nhiên** đúng sắc thái, paraphrase mượt mà, rất hiếm lỗi chọn từ.' },
      { code: 'GRA (25%)', name: 'Grammatical Range & Accuracy', b6: 'Kết hợp câu đơn & câu phức nhưng còn lỗi mạo từ, thì, dấu câu khi viết câu dài.', b7: 'Dùng nhiều cấu trúc phức đa dạng; phần lớn câu không lỗi dù đôi khi sai ở cấu trúc rất phức tạp.', b8: 'Sử dụng **linh hoạt, chính xác nhiều cấu trúc phức** (đảo ngữ, câu chẻ, phân từ, hedging); **đa số tuyệt đối các câu hoàn toàn sạch lỗi**.' }
    ],
    rewrites: [
      {
        id: 'rw-01', task: 'Writing Task 2 · Technology & Work',
        band6: 'Nowadays, AI is very popular and many people think it will take away jobs from workers, so governments should help them.',
        band8: 'As artificial intelligence permeates modern industries, concerns are mounting that automation could disproportionately displace routine labour; consequently, governments must invest proactively in workforce reskilling.',
        why: 'Thay từ chung (*very popular, take away jobs*) bằng collocations C1 (*permeates, disproportionately displace, workforce reskilling*), dùng Hedging (*could*) và chấm phẩy + trạng từ liên kết (*; consequently,*).'
      },
      {
        id: 'rw-02', task: 'Writing Task 2 · Environment',
        band6: 'Using cars too much makes air pollution worse in big cities, so people should use buses and trains instead.',
        band8: 'Over-reliance on private vehicles has severely exacerbated metropolitan air pollution, underscoring the urgent need to incentivize affordable, high-frequency public transit.',
        why: 'Danh từ hóa (*Over-reliance*), động từ học thuật chuẩn (*exacerbated*), mệnh đề phân từ rút gọn (*, underscoring the urgent need to...*).'
      },
      {
        id: 'rw-03', task: 'Writing Task 2 · Education',
        band6: 'Students who learn practical skills at school can find jobs more easily than students who only learn theory.',
        band8: 'Graduates equipped with hands-on technical competencies tend to transition into employment far more seamlessly than those whose training remains purely theoretical.',
        why: 'Mệnh đề quan hệ rút gọn (*equipped with*), cụm chuẩn (*transition into employment seamlessly*), so sánh chuẩn (*than those whose...*) tránh lặp từ *students*.'
      },
      {
        id: 'rw-04', task: 'Writing Task 2 · Counter-argument (Phản biện)',
        band6: 'Some people say remote work is bad because workers do not talk to each other. However, I think it saves time.',
        band8: 'While critics legitimately contend that remote arrangements may erode spontaneous team cohesion, the substantial gains in commuting time and focused output often outweigh this drawback when supported by clear communication norms.',
        why: 'Dùng cấu trúc nhượng bộ sắc bén (*While critics legitimately contend that...*), cân bằng 2 vế có điều kiện (*when supported by...*) — cực ăn điểm Task Response Band 8!'
      },
      {
        id: 'rw-05', task: 'Writing Task 1 · Trend & Comparison',
        band6: 'In 2010, solar energy was 5% and it increased a lot to 28% in 2024, which was much higher than coal.',
        band8: 'Accounting for a mere 5% of total output in 2010, solar generation surged more than fivefold to 28% by 2024, overtaking coal by a decisive margin.',
        why: 'Mở đầu bằng phân từ (*Accounting for a mere 5%*), định lượng chính xác (*more than fivefold*), kết thúc bằng kết quả so sánh (*overtaking ... by a decisive margin*).'
      },
      {
        id: 'rw-06', task: 'Writing Task 1 · Process Diagram',
        band6: 'First, workers collect plastic bottles. Then they wash them and cut them into small pieces to make new things.',
        band8: 'Initially, discarded plastic bottles are collected and thoroughly sanitized before being shredded into fine flakes, which are subsequently melted to manufacture recycled goods.',
        why: 'Dùng bị động chuẩn Process (*are collected and sanitized*), nén 3 câu rời thành 1 câu phức trôi chảy bằng `before being V3` + mệnh đề quan hệ `, which are subsequently...`.'
      },
      {
        id: 'rw-07', task: 'Writing Task 2 · Health & Lifestyle',
        band6: 'Fast food is cheap and convenient, so busy people eat it a lot and get fat easily.',
        band8: 'The ubiquity and affordability of ultra-processed food have fuelled sedentary dietary habits, contributing markedly to rising obesity rates among time-pressed urbanites.',
        why: 'Nâng cấp từ vựng C1 (*ubiquity, affordability, ultra-processed, time-pressed urbanites*) và cấu trúc hệ quả mượt (*, contributing markedly to...*).'
      },
      {
        id: 'rw-08', task: 'Writing Task 2 · Conclusion (Kết bài)',
        band6: 'In conclusion, both the government and citizens need to work together to solve this big problem.',
        band8: 'In sum, mitigating this multifaceted challenge hinges on coordinated action: regulatory frameworks from policymakers paired with sustained behavioural shifts among citizens.',
        why: 'Tránh kết bài sáo rỗng; dùng động từ sắc (*hinges on*), dấu hai chấm tóm gọn 2 trụ cột cực chặt chẽ.'
      },
      {
        id: 'rw-09', task: 'Speaking Part 2 · Describe a Skill You Learned',
        band6: 'I learned PCB design last year. It was very difficult at first because there are many rules, but now I can make good boards.',
        band8: 'I picked up multi-layer PCB design about a year ago. Honestly, the learning curve was pretty steep at first—especially wrapping my head around return paths and EMI rules—but once it clicked, seeing my first 4-layer board pass testing on the very first bring-up was genuinely rewarding.',
        why: 'Văn nói tự nhiên Band 8 (*picked up, steep learning curve, wrapping my head around, once it clicked, genuinely rewarding*) — idiomatic chuẩn bản xứ chứ không học thuộc văn viết!'
      },
      {
        id: 'rw-10', task: 'Speaking Part 3 · Opinion & Nuance',
        band6: 'I think learning English is very important for engineers because all books and documents are in English.',
        band8: 'I\'d say English is practically indispensable for engineers—not merely for reading datasheets or international standards, but because it lets you collaborate directly with global teams and stay ahead of cutting-edge research without waiting for translations.',
        why: 'Mở đầu tự nhiên (*I\'d say...*), cấu trúc tương phản nâng tầm (*not merely for..., but because...*), collocations C1 (*practically indispensable, stay ahead of cutting-edge research*).'
      },
      {
        id: 'rw-11', task: 'Speaking Part 3 · Speculating About the Future',
        band6: 'In the future, maybe smart devices will be everywhere and people will worry about their privacy.',
        band8: 'Looking ahead, I envisage connected devices becoming virtually ubiquitous in everyday infrastructure, though that convenience will inevitably spark fiercer debates over data privacy and hardware security.',
        why: 'Dùng động từ dự đoán C1 (*envisage + V-ing*), chuyển ý tự nhiên (*though*), collocation đắt giá (*virtually ubiquitous, spark fiercer debates*).'
      },
      {
        id: 'rw-12', task: 'Speaking Part 1 · Daily Routine (Natural Fluency)',
        band6: 'Every day I study English for one hour and then I study embedded programming for two hours after work.',
        band8: 'I\'ve actually carved out a pretty consistent two-shift routine: I kick off with an hour of IELTS and speaking practice while my mind is fresh, and then switch gears to embedded C and PCB layout in the evening.',
        why: 'Dùng phrasal verbs sống động (*carved out, kick off with, switch gears to*) giúp tiêu chí Fluency & Lexical Resource lên thẳng Band 8.0!'
      }
    ]
  };

  // 4. Kho 120 Phrasal Verbs & Collocations C1/C2 (Oxford 5000 & Cambridge Collocations in Use)
  const chunksBank = [
    // IELTS Academic & Writing (32)
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'exacerbate a problem', meaning: 'làm trầm trọng thêm một vấn đề', ex: 'Unregulated sprawl can exacerbate traffic congestion.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'mitigate the adverse effects', meaning: 'giảm thiểu các tác động bất lợi', ex: 'Coastal wetlands help mitigate the adverse effects of storm surges.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'hinge on / depend crucially on', meaning: 'phụ thuộc sống còn vào', ex: 'Long-term success hinges on consistent daily execution.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'strike a delicate balance between', meaning: 'cân bằng tinh tế giữa hai yếu tố', ex: 'Regulators must strike a delicate balance between innovation and safety.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'yield diminishing returns', meaning: 'mang lại hiệu quả giảm dần', ex: 'Beyond a point, cramming yields diminishing returns.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'stem from / be rooted in', meaning: 'bắt nguồn sâu xa từ', ex: 'Many design failures stem from overlooked datasheet constraints.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'pave the way for', meaning: 'mở đường cho', ex: 'Open-source toolchains paved the way for rapid hardware prototyping.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'pose a formidable challenge', meaning: 'đặt ra một thách thức lớn', ex: 'Thermal management poses a formidable challenge in compact enclosures.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'widen the socioeconomic disparity', meaning: 'nới rộng khoảng cách kinh tế–xã hội', ex: 'Unequal broadband access widens the socioeconomic disparity.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'foster social cohesion', meaning: 'nuôi dưỡng sự gắn kết xã hội', ex: 'Accessible public parks foster social cohesion in dense cities.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'erode public trust', meaning: 'làm xói mòn niềm tin công chúng', ex: 'Opaque algorithms gradually erode public trust in digital services.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'allocate scarce resources', meaning: 'phân bổ nguồn lực khan hiếm', ex: 'Hospitals must allocate scarce resources efficiently.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'curb carbon emissions', meaning: 'kiềm chế phát thải carbon', ex: 'Electrifying freight is essential to curb carbon emissions.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'undermine long-term viability', meaning: 'làm suy yếu tính khả thi dài hạn', ex: 'Cutting corners on testing undermines long-term product viability.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'exert a profound influence on', meaning: 'tạo ảnh hưởng sâu sắc lên', ex: 'Early mentors exert a profound influence on career trajectories.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'outweigh the short-term drawbacks', meaning: 'vượt trội hơn các nhược điểm ngắn hạn', ex: 'Reliability gains far outweigh the short-term cost drawbacks.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C2', chunk: 'be tantamount to', meaning: 'tương đương với (hàm ý nghiêm trọng)', ex: 'Skipping isolation rules on 230 VAC is tantamount to creating a safety hazard.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'bridge the skills gap', meaning: 'thu hẹp khoảng cách kỹ năng', ex: 'Vocational labs help bridge the skills gap between academia and industry.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'spark heated debate', meaning: 'làm bùng lên tranh luận gay gắt', ex: 'Autonomous weapons have sparked heated debate worldwide.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'implement stringent regulations', meaning: 'thực thi các quy định nghiêm ngặt', ex: 'Authorities implemented stringent regulations on industrial emissions.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'reap the benefits of', meaning: 'gặt hái thành quả từ', ex: 'Disciplined learners reap the benefits of spaced repetition within months.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'a viable alternative to', meaning: 'một giải pháp thay thế khả thi cho', ex: 'KiCad has matured into a viable alternative to costly proprietary suites.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'account for a substantial share', meaning: 'chiếm tỷ trọng đáng kể', ex: 'Switching regulators account for a substantial share of EMC failures.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'surge more than threefold', meaning: 'tăng vọt hơn gấp 3 lần', ex: 'EV battery demand surged more than threefold between 2020 and 2025.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'remain virtually stagnant', meaning: 'gần như dậm chân tại chỗ', ex: 'Coal output remained virtually stagnant throughout the period.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'bear the brunt of', meaning: 'gánh chịu hậu quả nặng nề nhất của', ex: 'Small manufacturers often bear the brunt of component shortages.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'warrant closer scrutiny', meaning: 'đáng được xem xét kỹ lưỡng hơn', ex: 'Unverified vendor footprints warrant closer scrutiny before tape-out.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C2', chunk: 'render something obsolete', meaning: 'khiến thứ gì trở nên lỗi thời', ex: 'Newer USB-C controllers have rendered legacy micro-USB interfaces obsolete.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'a catalyst for innovation', meaning: 'chất xúc tác cho đổi mới sáng tạo', ex: 'Open hardware standards serve as a catalyst for innovation.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'come at the expense of', meaning: 'đánh đổi bằng / gây hại cho', ex: 'Board miniaturization must not come at the expense of thermal safety.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C1', chunk: 'corroborate the findings', meaning: 'củng cố/xác thực kết quả nghiên cứu', ex: 'Near-field probe scans corroborated the simulation findings.' },
    { cat: 'IELTS Writing (C1–C2)', level: 'C2', chunk: 'inextricably linked to', meaning: 'gắn bó không thể tách rời với', ex: 'Signal integrity is inextricably linked to return path geometry.' },

    // IELTS Speaking Natural & Idiomatic (30)
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'pick up a skill', meaning: 'học được / nắm bắt nhanh một kỹ năng', ex: 'I picked up bare-metal STM32 programming through weekend projects.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'a steep learning curve', meaning: 'đường cong học tập dốc (khó lúc đầu)', ex: 'Embedded Linux has a steep learning curve, especially Yocto builds.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'wrap my head around', meaning: 'hiểu thấu đáo một khái niệm khó', ex: 'It took a few weeks to wrap my head around transmission-line reflections.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'carve out time for', meaning: 'thu xếp dành riêng thời gian cho', ex: 'I carve out two hours every evening for focused study.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'switch gears', meaning: 'chuyển trạng thái sang mảng việc khác', ex: 'After an hour of IELTS reading, I switch gears to C coding.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'kick off with', meaning: 'bắt đầu bằng', ex: 'I usually kick off my morning with 15 minutes of pronunciation drills.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'keep up with', meaning: 'bắt kịp với xu hướng/nhịp độ', ex: 'Reading English app notes helps me keep up with modern SoCs.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'pay off in the long run', meaning: 'đem lại quả ngọt về lâu dài', ex: 'Building strong fundamentals always pays off in the long run.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'hit a plateau', meaning: 'bị chững lại không tiến bộ thêm', ex: 'Many learners hit a plateau at Band 6.5 until they fix pronunciation.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'break down into bite-sized chunks', meaning: 'chia nhỏ thành từng phần dễ tiêu hóa', ex: 'Breaking dense theory into chapters makes revision far less overwhelming.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'get the hang of', meaning: 'bắt đầu làm quen và thành thạo', ex: 'Once you get the hang of pointer arithmetic, C becomes crystal clear.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'fall behind schedule', meaning: 'bị chậm tiến độ so với kế hoạch', ex: 'Missing two days is fine as long as you do not fall behind schedule.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'second nature to me', meaning: 'trở thành bản năng tự nhiên', ex: 'Checking clearance and creepage has become second nature to me.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'off the top of my head', meaning: 'nói nhanh theo trí nhớ ngay lúc này', ex: 'Off the top of my head, USB 2.0 requires 90 ohms differential.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'a double-edged sword', meaning: 'con dao hai lưỡi', ex: 'AI code generators are a double-edged sword if you skip fundamentals.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'burn out', meaning: 'kiệt sức vì làm quá tải', ex: 'Short Pomodoro breaks stop me from burning out after work.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'go the extra mile', meaning: 'nỗ lực vượt mức yêu cầu', ex: 'Going the extra mile on DFM checks saves expensive board respins.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'figure out', meaning: 'tìm ra lời giải / hiểu ra nguyên nhân', ex: 'We spent two hours on the scope before figuring out the ringing source.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'brush up on', meaning: 'ôn lại kiến thức đã hơi quên', ex: 'I am brushing up on my C1 collocations ahead of the exam.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'see the bigger picture', meaning: 'nhìn ra bức tranh toàn cảnh', ex: 'Drawing a power tree first helps you see the bigger picture.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'stick to a routine', meaning: 'kiên trì bám sát thói quen', ex: 'Sticking to a daily routine beats sporadic 10-hour marathons.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'a game changer', meaning: 'bước ngoặt thay đổi hoàn toàn cuộc chơi', ex: 'Switching from 2-layer to 4-layer PCBs was a game changer for EMC.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'cut down on', meaning: 'cắt giảm bớt', ex: 'Visual chapter tabs cut down on screen clutter significantly.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'look forward to V-ing', meaning: 'mong đợi làm việc gì', ex: 'I look forward to assembling and testing my first 4-layer IoT board.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'pros and cons', meaning: 'ưu và nhược điểm', ex: 'Let\'s weigh the pros and cons of HASL versus ENIG.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'come across', meaning: 'tình cờ bắt gặp', ex: 'I came across a brilliant TI application note on ESD layout.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'at the end of the day', meaning: 'suy cho cùng thì', ex: 'At the end of the day, measured hardware performance settles every debate.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'stay on top of', meaning: 'kiểm soát tốt, nắm chắc tiến độ', ex: 'The dual-track dashboard helps me stay on top of all three goals.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'C1', chunk: 'worth every penny', meaning: 'đáng đồng tiền bát gạo', ex: 'A decent logic analyzer is worth every penny for debugging SPI and I2C.' },
    { cat: 'IELTS Speaking (Band 8)', level: 'B2', chunk: 'take something for granted', meaning: 'coi nhẹ, xem là hiển nhiên', ex: 'Never take a solid ground return path for granted.' },

    // Workplace & TOEIC Business (28)
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'meet a tight deadline', meaning: 'kịp hạn chót gấp', ex: 'Clear schematic reviews helped the team meet a tight deadline.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'follow up on', meaning: 'theo sát, hỏi lại tiến độ một việc', ex: 'I will follow up on the impedance query with the PCB fab tomorrow.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'carry out an inspection', meaning: 'tiến hành kiểm tra/thanh tra', ex: 'Technicians carry out X-ray inspections on QFN solder joints.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'sign off on', meaning: 'ký duyệt chính thức', ex: 'The lead engineer must sign off on the BOM before procurement.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'iron out the kinks', meaning: 'xử lý nốt các lỗi vặt tồn đọng', ex: 'Rev B ironed out the remaining EMC and silkscreen kinks.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'run out of stock', meaning: 'hết hàng trong kho', ex: 'Always list an alternate MCU in case the primary part runs out of stock.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'put off / postpone', meaning: 'trì hoãn sang lúc khác', ex: 'Do not put off EMC pre-compliance until final enclosure tooling.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'bring up a concern', meaning: 'nêu ra một mối lo ngại trong họp', ex: 'She brought up a valid concern about V-cut stress near ceramic caps.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'draw up a specification', meaning: 'soạn thảo bản đặc tả yêu cầu', ex: 'Draw up a clear hardware specification before picking an MCU.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'phase out', meaning: 'loại bỏ dần (sản phẩm cũ / NRND)', ex: 'The vendor plans to phase out that legacy regulator next year.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'roll out an update', meaning: 'triển khai phát hành bản cập nhật', ex: 'We rolled out the OTA firmware patch to 5,000 field gateways.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'streamline the workflow', meaning: 'tinh gọn quy trình làm việc', ex: 'Automated CI builds streamline our release workflow.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'allocate a budget', meaning: 'phân bổ ngân sách', ex: 'Management allocated a budget for an EMC near-field probe kit.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'comply with standards', meaning: 'tuân thủ các tiêu chuẩn bắt buộc', ex: 'Exported devices must comply with CE and FCC standards.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'reach a consensus', meaning: 'đạt được sự đồng thuận', ex: 'The hardware and firmware teams reached a consensus on pin assignments.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'account for discrepancies', meaning: 'giải thích sự chênh lệch số liệu', ex: 'Trace copper resistance accounted for the 40% current-sense discrepancy.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'hand over to', meaning: 'bàn giao công việc cho ai', ex: 'Once bring-up succeeds, we hand the board over to the firmware team.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'cut corners', meaning: 'làm ẩu, cắt xén quy trình để tiết kiệm', ex: 'Cutting corners on ESD diodes always backfires during field deployment.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'back up claims with data', meaning: 'chứng minh lập luận bằng số liệu đo', ex: 'Back up your layout review claims with VNA and oscilloscope captures.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'keep someone in the loop', meaning: 'cập nhật thông tin thường xuyên cho ai', ex: 'Please keep procurement in the loop regarding any BOM changes.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'flag an issue', meaning: 'gắn cờ cảnh báo một vấn đề', ex: 'DRC immediately flagged a clearance violation on the 24 V rail.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'on short notice', meaning: 'báo gấp trong thời gian ngắn', ex: 'The supplier delivered ENIG prototypes on short notice.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'in accordance with', meaning: 'phù hợp/đúng theo tiêu chuẩn', ex: 'Fabricate rigid boards in accordance with IPC-6012 Class 2.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'prior to deployment', meaning: 'trước khi đưa ra triển khai thực tế', ex: 'Run 48-hour thermal soak tests prior to field deployment.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'turnaround time', meaning: 'thời gian hoàn thành đơn hàng/dịch vụ', ex: 'Standard 4-layer boards have a 3-day fab turnaround time.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'cost-effective solution', meaning: 'giải pháp tối ưu hiệu quả trên chi phí', ex: 'A 4-layer JLC04161H board is the most cost-effective EMC solution.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'take ownership of', meaning: 'chủ động chịu trách nhiệm trọn vẹn', ex: 'I took ownership of the power tree and bring-up verification.' },
    { cat: 'Workplace & TOEIC', level: 'B2', chunk: 'deliver on time', meaning: 'bàn giao đúng hẹn', ex: 'Early DFM validation ensures we deliver prototypes on time.' },

    // Engineering & Debugging Phrasal Verbs (30)
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'narrow down the root cause', meaning: 'khoanh vùng thu hẹp nguyên nhân gốc', ex: 'Removing the 0 Ω jumper narrowed down the short to the 3.3 V rail.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'rule out a possibility', meaning: 'loại trừ một khả năng gây lỗi', ex: 'Swapping the crystal ruled out oscillator failure.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'track down a bug', meaning: 'truy lùng dấu vết một lỗi phần mềm/mạch', ex: 'GDB backtraces helped track down the null pointer HardFault.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'hook up an oscilloscope', meaning: 'kết nối máy hiện sóng để đo', ex: 'Hook up the oscilloscope with a short ground spring on VOUT.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'power up / power down', meaning: 'cấp nguồn bật / ngắt nguồn tắt mạch', ex: 'Power up the board at 50 mA current limit first.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'pull up / pull down', meaning: 'kéo mức logic lên cao / xuống thấp qua điện trở', ex: 'Pull BOOT0 down with a 10 kΩ resistor for normal Flash boot.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'clamp down on transients', meaning: 'kẹp chặt giữ điện áp xung quá độ', ex: 'A flow-through TVS clamps down on 8 kV ESD transients.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'tie together at a single point', meaning: 'nối chung tại đúng một điểm duy nhất', ex: 'Tie AGND and PGND together at a single point under the buck thermal pad.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'fan out a BGA', meaning: 'kéo dây rẽ chân từ ma trận BGA ra ngoài', ex: 'Use 0.2 mm vias to fan out the 0.8 mm pitch BGA cleanly.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'step down / step up voltage', meaning: 'hạ áp (Buck) / nâng áp (Boost)', ex: 'The TPS54302 steps down 24 V to 3.3 V at 90% efficiency.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'filter out high-frequency noise', meaning: 'lọc loại bỏ nhiễu tần số cao', ex: 'The pi-filter filters out switching harmonics before the ADC rail.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'couple into adjacent traces', meaning: 'ghép nhiễu cảm ứng sang dây kế cận', ex: 'Fast dV/dt on the SW node can couple into adjacent feedback traces.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'drop out of regulation', meaning: 'mất khả năng ổn áp (sụt áp đầu ra)', ex: 'The LDO drops out of regulation when VIN falls below 3.5 V.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'latch onto the bus', meaning: 'giữ cứng đường bus (gây treo I2C)', ex: 'A reset mid-transaction caused the sensor to latch onto SDA low.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'kick in (protection)', meaning: 'kích hoạt hoạt động (cơ chế bảo vệ)', ex: 'Thermal shutdown kicks in when junction temperature reaches 150 °C.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'burn through / blow a fuse', meaning: 'làm đứt cầu chì / cháy linh kiện', ex: 'A reverse battery connection blew the input PTC fuse immediately.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'solder down / reflow', meaning: 'hàn cố định / chạy qua lò hàn reflow', ex: 'Reflow the QFN using a 60% windowpane paste aperture.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'probe around', meaning: 'dò đo tín hiệu các điểm trên mạch', ex: 'Probe around the clock tree with a 10× passive probe.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'spin a new revision', meaning: 'đặt gia công phiên bản bo mạch mới (Rev B)', ex: 'Collect all bring-up notes before spinning Rev B.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'scale up to mass production', meaning: 'mở rộng sang sản xuất hàng loạt', ex: 'Verify yield rate on 50 pilot boards before scaling up to mass production.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'offload work to DMA', meaning: 'đẩy gánh nặng truyền dữ liệu sang DMA', ex: 'Offload SPI display refreshes to DMA so the CPU stays free.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'set up a breakpoint', meaning: 'đặt điểm dừng gỡ lỗi trong GDB/IDE', ex: 'Set up a hardware watchpoint to catch buffer corruption.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'flush / invalidate cache', meaning: 'đẩy sạch / hủy hiệu lực bộ nhớ đệm cache', ex: 'Clean D-Cache before DMA TX and invalidate it after DMA RX.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'boot up from Flash', meaning: 'khởi động hệ thống từ bộ nhớ Flash', ex: 'The MCU boots up from internal Flash when BOOT0 is low.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'lock up / hang', meaning: 'treo cứng hệ thống không phản hồi', ex: 'Missing timeout checks caused the I2C polling loop to lock up.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'fall back to safe mode', meaning: 'chuyển dự phòng về chế độ an toàn', ex: 'If the main sensor fails, the firmware falls back to safe mode.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'zero in on', meaning: 'nhắm chuẩn trực tiếp vào điểm lỗi', ex: 'The H-field probe let us zero in on the noisy buck inductor.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'trade off A for B', meaning: 'đánh đổi yếu tố A để lấy yếu tố B', ex: 'Adding a 4.7 Ω boot resistor trades off 0.5% efficiency for 10 dB quieter EMI.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'cross-check against the datasheet', meaning: 'đối chiếu chéo lại với datasheet gốc', ex: 'Always cross-check community footprints against the official datasheet.' },
    { cat: 'Engineering & Debugging', level: 'B2', chunk: 'dissipate heat into the plane', meaning: 'tản nhiệt xuống mặt phẳng đồng', ex: 'Nine 0.3 mm thermal vias dissipate heat efficiently into L2 and L4.' }
  ];

  // 5. 10 Hội thoại Phản xạ & Shadowing CEFR A2 → C1 (Có chế độ ẩn lời vai B để tự nói!)
  const shadowingDialogues = [
    {
      id: 'sh-01', level: 'A2–B1', title: '1. Tự giới thiệu & Mục tiêu nghề nghiệp (Speaking Part 1)',
      turns: [
        { role: 'A', en: 'What do you currently do, and what skills are you focusing on right now?', vi: 'Hiện bạn đang làm gì và tập trung trau dồi kỹ năng nào?' },
        { role: 'B', en: 'I am training in embedded systems and PCB design while preparing for IELTS 8.0 so I can work with international engineering teams.', vi: 'Tôi đang rèn luyện kỹ thuật nhúng và thiết kế PCB song song với luyện thi IELTS 8.0 để làm việc với các đội kỹ sư quốc tế.' },
        { role: 'A', en: 'That sounds ambitious! How do you balance both without burning out?', vi: 'Nghe thật quyết tâm! Bạn cân bằng cả hai thế nào để không bị quá tải?' },
        { role: 'B', en: 'I stick to a two-shift schedule: an hour of English in the morning, and ninety minutes of firmware and hardware practice in the evening.', vi: 'Tôi bám sát lịch hai ca: một giờ tiếng Anh buổi sáng và chín mươi phút thực hành firmware cùng phần cứng buổi tối.' }
      ]
    },
    {
      id: 'sh-02', level: 'B1', title: '2. Trao đổi về Thói quen Học tập Hiệu quả (IELTS Speaking Part 3)',
      turns: [
        { role: 'A', en: 'Do you think self-study online can replace traditional university classrooms?', vi: 'Bạn có nghĩ tự học online thay thế được lớp học đại học truyền thống không?' },
        { role: 'B', en: 'Not entirely, though structured self-study is a huge advantage because you can learn at your own pace and apply theory directly to real projects.', vi: 'Không hoàn toàn, nhưng tự học có lộ trình là lợi thế cực lớn vì bạn học theo tốc độ riêng và áp dụng lý thuyết ngay vào dự án thật.' },
        { role: 'A', en: 'What is the biggest challenge when studying independently?', vi: 'Thử thách lớn nhất khi tự học là gì?' },
        { role: 'B', en: 'Staying consistent and verifying that your sources are authoritative rather than picking up bad habits from random blogs.', vi: 'Giữ sự đều đặn và kiểm chứng rằng nguồn học là chính thống thay vì học nhầm thói quen sai từ các blog trôi nổi.' }
      ]
    },
    {
      id: 'sh-03', level: 'B1–B2', title: '3. Hỏi đường & Giao tiếp Đời sống Tự nhiên (Connected Speech)',
      turns: [
        { role: 'A', en: 'Excuse me, could you tell me how to get to the central science library?', vi: 'Xin lỗi, bạn có thể chỉ tôi đường đến thư viện khoa học trung tâm không?' },
        { role: 'B', en: 'Sure! Head straight down this street for two blocks, then take a left right past the coffee shop.', vi: 'Chắc chắn rồi! Đi thẳng con phố này hai dãy nhà, rồi rẽ trái ngay qua quán cà phê.' },
        { role: 'A', en: 'Is it within walking distance, or should I grab a bus?', vi: 'Có đi bộ được không hay tôi nên bắt xe buýt?' },
        { role: 'B', en: 'It is only about a five-minute walk—definitely faster on foot during rush hour.', vi: 'Chỉ khoảng năm phút đi bộ thôi — chắc chắn đi bộ nhanh hơn vào giờ cao điểm.' }
      ]
    },
    {
      id: 'sh-04', level: 'B2', title: '4. Thảo luận về Trí tuệ Nhân tạo & Việc làm (IELTS Part 3)',
      turns: [
        { role: 'A', en: 'How might AI change the role of software and hardware engineers over the next decade?', vi: 'AI có thể thay đổi vai trò của kỹ sư phần mềm và phần cứng thế nào trong thập kỷ tới?' },
        { role: 'B', en: 'AI will automate boilerplate coding and routine checks, which means engineers who truly understand physics, architecture, and debugging will become even more valuable.', vi: 'AI sẽ tự động hóa code mẫu và kiểm tra lặp lại, nghĩa là những kỹ sư hiểu sâu vật lý, kiến trúc và gỡ lỗi sẽ còn giá trị hơn nữa.' },
        { role: 'A', en: 'So you view AI as a tool rather than a threat?', vi: 'Vậy bạn xem AI là công cụ chứ không phải mối đe dọa?' },
        { role: 'B', en: 'Precisely—provided we build solid fundamentals first so we can critically verify whatever AI generates.', vi: 'Chính xác — miễn là ta xây nền tảng vững chắc trước để phản biện và kiểm chứng mọi thứ AI sinh ra.' }
      ]
    },
    {
      id: 'sh-05', level: 'B2', title: '5. Trao đổi Thiết kế PCB 4 Lớp trong Buổi Review Kỹ thuật',
      turns: [
        { role: 'A', en: 'Why did you upgrade this IoT sensor board from two layers to four layers?', vi: 'Tại sao bạn nâng cấp bo cảm biến IoT này từ 2 lớp lên 4 lớp?' },
        { role: 'B', en: 'Two reasons: first, we need a controlled 50-ohm coplanar waveguide for the 2.4 GHz radio; second, an unbroken L2 ground plane cuts EMI by up to 20 dB.', vi: 'Hai lý do: thứ nhất ta cần đường dẫn sóng 50 ohm kiểm soát trở kháng cho sóng 2.4 GHz; thứ hai mặt đất L2 liền mạch giảm EMI tới 20 dB.' },
        { role: 'A', en: 'Does that significantly raise our prototype cost?', vi: 'Việc đó có làm tăng đáng kể chi phí bản mẫu không?' },
        { role: 'B', en: 'Hardly at all—it is only a few dollars extra at JLCPCB, and it saves us from costly EMC redesigns later.', vi: 'Hầu như không đáng kể — chỉ thêm vài USD tại JLCPCB và giúp ta tránh tốn kém sửa mạch EMI về sau.' }
      ]
    },
    {
      id: 'sh-06', level: 'B2–C1', title: '6. Trình bày Kế hoạch Bảo trì & Nâng cấp Firmware OTA',
      turns: [
        { role: 'A', en: 'What happens if power drops right in the middle of an over-the-air firmware update?', vi: 'Điều gì xảy ra nếu mất điện đúng giữa lúc cập nhật firmware OTA?' },
        { role: 'B', en: 'Our bootloader uses an A/B dual-bank layout with CRC32 verification, so a corrupted slot simply rolls back to the last known-good firmware automatically.', vi: 'Bootloader của chúng tôi dùng bố cục 2 phân vùng A/B kèm xác thực CRC32, nên phân vùng lỗi sẽ tự động hoàn nguyên về bản chạy ổn định trước đó.' },
        { role: 'A', en: 'How do you verify that rollback actually works in the field?', vi: 'Bạn kiểm chứng thế nào để chắc cơ chế hoàn nguyên hoạt động thật ngoài hiện trường?' },
        { role: 'B', en: 'We cut power intentionally during automated hardware-in-the-loop tests and confirm the device recovers within three seconds.', vi: 'Chúng tôi cố tình ngắt điện trong bài test HIL tự động và xác nhận thiết bị tự phục hồi trong vòng 3 giây.' }
      ]
    },
    {
      id: 'sh-07', level: 'B2–C1', title: '7. Bàn luận về Môi trường & Giao thông Xanh (IELTS Band 8)',
      turns: [
        { role: 'A', en: 'Should cities ban petrol vehicles in downtown areas to tackle air pollution?', vi: 'Các thành phố có nên cấm xe xăng ở trung tâm để giải quyết ô nhiễm không khí không?' },
        { role: 'B', en: 'An outright ban overnight would be overly disruptive, whereas phasing in low-emission zones while expanding reliable metro lines strikes a far more practical balance.', vi: 'Cấm tuyệt đối qua đêm sẽ gây xáo trộn quá lớn, trong khi triển khai dần vùng phát thải thấp song song mở rộng tàu điện đáng tin cậy sẽ cân bằng thực tế hơn nhiều.' },
        { role: 'A', en: 'What role can individuals play alongside government policy?', vi: 'Cá nhân có thể đóng vai trò gì bên cạnh chính sách nhà nước?' },
        { role: 'B', en: 'Even modest everyday shifts—like opting for public transit or supporting energy-efficient appliances—compound dramatically at a citywide scale.', vi: 'Ngay cả những thay đổi nhỏ hằng ngày như chọn phương tiện công cộng hay dùng thiết bị tiết kiệm điện cũng cộng hưởng cực lớn ở quy mô thành phố.' }
      ]
    },
    {
      id: 'sh-08', level: 'C1', title: '8. Giải trình Lỗi Lab với Khách hàng / Quản lý Dự án',
      turns: [
        { role: 'A', en: 'We noticed three pilot units failed after depaneling. Have you isolated the root cause?', vi: 'Chúng tôi thấy 3 bo thử nghiệm bị hỏng sau khi tách panel. Bạn đã cô lập được nguyên nhân gốc chưa?' },
        { role: 'B', en: 'Yes—thermal imaging pointed straight to cracked 0805 MLCCs placed too close and parallel to the V-cut edge, which suffered flex cracking during hand breaking.', vi: 'Rồi — camera nhiệt chỉ thẳng vào tụ MLCC 0805 đặt quá sát và song song rãnh V-Cut nên bị nứt gốm khi bẻ tay.' },
        { role: 'A', en: 'What preventive actions are going into Rev B?', vi: 'Những biện pháp phòng ngừa nào sẽ đưa vào bản Rev B?' },
        { role: 'B', en: 'We moved all ceramic caps at least 4 mm back, rotated them perpendicular to the score line, and mandated router depaneling in our assembly notes.', vi: 'Chúng tôi dời toàn bộ tụ gốm lùi vào ít nhất 4 mm, xoay vuông góc với đường rãnh và quy định cắt tách bằng máy phay trong ghi chú lắp ráp.' }
      ]
    },
    {
      id: 'sh-09', level: 'C1', title: '9. So sánh Học thuật: Công nghệ Giáo dục & Sự Tập trung (IELTS Part 3)',
      turns: [
        { role: 'A', en: 'Do digital screens make it harder for students to read deeply?', vi: 'Màn hình số có khiến học sinh khó đọc sâu hơn không?' },
        { role: 'B', en: 'They certainly can when interfaces are cluttered with pop-ups and endless walls of text; however, well-structured digital tools with focused reading modes actually boost retention.', vi: 'Chắc chắn có khi giao diện bị rối bởi cửa sổ bật lên và cả bức tường chữ dài; nhưng công cụ số tổ chức gọn gàng có chế độ đọc tập trung lại thực sự tăng khả năng ghi nhớ.' },
        { role: 'A', en: 'How do you personally keep your focus during long study sessions?', vi: 'Cá nhân bạn giữ tập trung thế nào trong những buổi học dài?' },
        { role: 'B', en: 'I study one chapter at a time using 25-minute Pomodoro sprints and actively test myself with quizzes immediately afterward.', vi: 'Tôi học từng chương một bằng các phiên Pomodoro 25 phút và tự kiểm tra chủ động bằng quiz ngay sau đó.' }
      ]
    },
    {
      id: 'sh-10', level: 'C1–C2', title: '10. Phỏng vấn Cuối Vòng: Đặt Câu hỏi Ngược Đẳng cấp cho Nhà Tuyển dụng',
      turns: [
        { role: 'A', en: 'We have five minutes left—do you have any questions for our engineering team?', vi: 'Chúng ta còn 5 phút — bạn có câu hỏi nào cho đội kỹ sư của chúng tôi không?' },
        { role: 'B', en: 'Yes, I would love to know how hardware and firmware engineers collaborate during board bring-up, and whether you run pre-compliance EMC checks in-house.', vi: 'Có ạ, tôi rất muốn biết kỹ sư phần cứng và firmware phối hợp thế nào trong giai đoạn bring-up bo mới, và nhóm có tự đo tiền chứng nhận EMC nội bộ không.' },
        { role: 'A', en: 'Great question! We actually co-review schematics and share a dedicated EMC bench.', vi: 'Câu hỏi rất hay! Thực tế chúng tôi review chéo schematic và dùng chung bàn đo EMC nội bộ.' },
        { role: 'B', en: 'That aligns closely with how I like to work—catching signal integrity and power issues early before they reach production.', vi: 'Điều đó rất khớp với cách làm việc tôi yêu thích — bắt sớm các lỗi toàn vẹn tín hiệu và nguồn trước khi ra sản xuất.' }
      ]
    }
  ];

  window.LexiApp.ENGLISH_MASTERY_PACK = {
    grammarDeepEnrich,
    connectedSpeechUnits,
    ieltsRubricGuide,
    chunksBank,
    shadowingDialogues
  };
})();
