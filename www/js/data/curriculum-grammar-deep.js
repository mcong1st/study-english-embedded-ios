window.LexiApp = window.LexiApp || {};

// Deep Grammar & Structure Expansion:
// - 5 additional chapters (ch-1-4 .. ch-5-4) -> total 20 chapters
// - 8 additional GRAMMAR_CHEATSHEET cards -> total 18 theory cards
// - GRAMMAR_DRILLS: 15 errorCorrection + 15 sentenceTransform questions
(function () {
  const deepChapters = {
    1: {
      id: 'ch-1-4',
      stageId: 1,
      code: 'Chương 1.4',
      title: 'Trật tự Tính từ (OSASCOMP), Modal cơ bản, Giới từ nơi chốn & Trạng từ tần suất',
      estimatedMins: 30,
      grammar: {
        overview: 'Khi miêu tả đồ vật, nơi chốn và thói quen ở trình độ nền tảng (IELTS Speaking Part 1), người Việt rất hay đảo ngược trật tự tính từ hoặc đặt sai vị trí trạng từ tần suất (always, usually, never). Chương này giúp bạn sắp xếp từng thành phần trong câu đúng 100% chuẩn tự nhiên.',
        sections: [
          {
            title: '1. Trật tự Tính từ trước Danh từ (Quy tắc OSASCOMP)',
            formula: 'Opinion (Ý kiến) → Size (Kích cỡ) → Age (Tuổi) → Shape (Hình) → Color (Màu) → Origin (Xuất xứ) → Material (Chất liệu) → Purpose (Mục đích) + Danh từ',
            explanation: 'Không cần nhồi 5–6 tính từ cùng lúc (thực tế thường dùng 2–3 tính từ là tự nhiên nhất), nhưng thứ tự tương đối luôn tuân theo OSASCOMP. Ví dụ: ý kiến ("useful") luôn đứng trước kích thước ("small") và xuất xứ ("Japanese").',
            examples: [
              { en: 'She bought a practical small wooden desk.', vi: 'Cô ấy mua một chiếc bàn gỗ nhỏ tiện dụng. (Opinion → Size → Material)' },
              { en: 'They live in a lovely old brick house.', vi: 'Họ sống trong một ngôi nhà gạch cũ xinh xắn. (Opinion → Age → Material)' }
            ]
          },
          {
            title: '2. Vị trí Trạng từ tần suất (Frequency Adverbs)',
            formula: 'S + Trạng từ + V(thường)   |   S + am/is/are/modal + Trạng từ   |   every day / once a week → cuối câu',
            explanation: 'Các trạng từ đơn (always, usually, often, sometimes, rarely, never) đứng TRƯỚC động từ thường nhưng đứng SAU động từ "To Be" và trợ động từ/modal.',
            examples: [
              { en: 'I usually wake up at 6:30, and I am rarely late.', vi: 'Tôi thường dậy lúc 6:30 và hiếm khi đi muộn.' },
              { en: 'You should always check your answers carefully.', vi: 'Bạn luôn nên kiểm tra đáp án cẩn thận.' }
            ]
          },
          {
            title: '3. Giới từ nơi chốn & Chỉ hướng cốt lõi',
            formula: 'at (điểm cụ thể) | in (không gian khép kín / thành phố / nước) | on (bề mặt / đường phố) | between A and B | next to / opposite',
            explanation: 'Mẹo nhớ cho Listening Map Labelling: "on the corner" (ở góc), "opposite" (đối diện bên kia đường), "across from" (đối diện), "behind" (phía sau), "in front of" (phía trước).',
            examples: [
              { en: 'The café is on Le Loi Street, opposite the central library.', vi: 'Quán cà phê ở phố Lê Lợi, đối diện thư viện trung tâm.' }
            ]
          },
          {
            title: '4. Modal cơ bản: can / could / must / have to',
            formula: 'can (khả năng/xin phép thân mật) | could (khả năng quá khứ / xin phép lịch sự) | must (nghĩa vụ chủ quan) | have to (quy định khách quan)',
            explanation: 'Tất cả modal verbs đều giữ nguyên với mọi chủ ngữ (không thêm "-s": he cans → SAI!) và theo sau bởi V(nguyên thể không "to").',
            examples: [
              { en: 'Could you repeat that sentence more slowly?', vi: 'Bạn có thể lặp lại câu đó chậm hơn được không?' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "I always am happy." → Đúng: "I am always happy." (Trạng từ tần suất đứng SAU To Be).',
          'Sai: "A wooden beautiful table." → Đúng: "A beautiful wooden table." (Opinion đứng trước Material).',
          'Sai: "He cans speak English." → Đúng: "He can speak English." (Modal verb không thêm -s).',
          'Sai: "She lives on Hanoi." → Đúng: "She lives in Hanoi." (Thành phố/quốc gia dùng "in").'
        ]
      },
      vocab: [
        { word: 'wooden', ipa: '/ˈwʊd.ən/', pos: 'adj', meaning: 'bằng gỗ', example: 'There is a quiet wooden table in the corner.', exampleVi: 'Có một chiếc bàn gỗ yên tĩnh ở góc phòng.', band8Upgrade: 'timber / crafted of wood', collocations: ['wooden desk', 'wooden chair'] },
        { word: 'opposite', ipa: '/ˈɒp.ə.zɪt/', pos: 'prep / adj', meaning: 'đối diện', example: 'The bookstore sits opposite the bus station.', exampleVi: 'Hiệu sách nằm đối diện bến xe buýt.', band8Upgrade: 'across from / facing', collocations: ['directly opposite', 'opposite side'] },
        { word: 'frequency', ipa: '/ˈfriː.kwən.si/', pos: 'n', meaning: 'tần suất', example: 'Track the frequency of your study sessions.', exampleVi: 'Theo dõi tần suất các buổi học của bạn.', band8Upgrade: 'regularity / cadence', collocations: ['high frequency', 'increase in frequency'] },
        { word: 'rarely', ipa: '/ˈreə.li/', pos: 'adv', meaning: 'hiếm khi', example: 'She rarely skips her daily flashcards.', exampleVi: 'Cô ấy hiếm khi bỏ qua bộ thẻ từ hằng ngày.', band8Upgrade: 'seldom / scarcely', collocations: ['rarely seen', 'rarely happens'] },
        { word: 'quiet', ipa: '/ˈkwaɪ.ət/', pos: 'adj', meaning: 'yên tĩnh (≠ quite: khá)', example: 'Choose a quiet room for listening practice.', exampleVi: 'Hãy chọn phòng yên tĩnh để luyện nghe.', band8Upgrade: 'tranquil / serene', collocations: ['quiet corner', 'keep quiet'] },
        { word: 'corner', ipa: '/ˈkɔː.nər/', pos: 'n', meaning: 'góc (phòng / phố)', example: 'Turn left at the corner of the park.', exampleVi: 'Rẽ trái ở góc công viên.', band8Upgrade: 'intersection / junction', collocations: ['on the corner', 'around the corner'] },
        { word: 'tidy', ipa: '/ˈtaɪ.di/', pos: 'adj / v', meaning: 'gọn gàng, ngăn nắp', example: 'A tidy desk helps you think clearly.', exampleVi: 'Bàn học gọn gàng giúp bạn tư duy rõ ràng.', band8Upgrade: 'orderly / uncluttered', collocations: ['tidy room', 'neat and tidy'] },
        { word: 'permission', ipa: '/pəˈmɪʃ.ən/', pos: 'n (U)', meaning: 'sự cho phép', example: 'Ask permission before recording someone.', exampleVi: 'Xin phép trước khi ghi âm người khác.', band8Upgrade: 'consent / authorisation', collocations: ['ask permission', 'grant permission'] }
      ],
      quiz: [
        {
          id: 'q-1-4-1',
          category: 'grammar',
          topic: 'Trật tự Tính từ (OSASCOMP)',
          prompt: 'My sister bought a _____ bag for her morning commute.',
          options: ['leather small stylish', 'stylish small leather', 'small leather stylish', 'leather stylish small'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Material ("leather") không được đứng trước Opinion ("stylish") hay Size ("small").',
            'Đúng: Tuân đúng OSASCOMP: Opinion ("stylish") → Size ("small") → Material ("leather").',
            'Sai: Opinion ("stylish") phải đứng đầu tiên trước Size và Material.',
            'Sai: Đảo lộn thứ tự Material → Opinion → Size.'
          ],
          ruleSummary: 'OSASCOMP: Opinion → Size → Age → Shape → Color → Origin → Material → Purpose.',
          ieltsTip: 'Khi miêu tả đồ vật ở Speaking Part 2, ghép 2–3 tính từ đúng thứ tự giúp bài nói rất tự nhiên.'
        },
        {
          id: 'q-1-4-2',
          category: 'grammar',
          topic: 'Vị trí Trạng từ tần suất',
          prompt: 'Choose the sentence with the CORRECT adverb placement:',
          options: [
            'Nam always is early for class.',
            'Nam is early always for class.',
            'Nam is always early for class.',
            'Always Nam is early for class.'
          ],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Với động từ "To Be", trạng từ tần suất phải đứng SAU "is", không đứng trước.',
            'Sai: Không đặt "always" tách giữa tính từ "early" và "for class".',
            'Đúng: Trạng từ tần suất ("always") đứng ngay SAU động từ "To Be" ("is") và TRƯỚC tính từ ("early").',
            'Sai: "Always" không đứng đầu câu khẳng định bình thường kiểu này.'
          ],
          ruleSummary: 'S + be + Adv(tần suất) + Adj  |  S + Adv(tần suất) + V(thường).',
          ieltsTip: 'Ghi nhớ mẹo ngắn: "Sau To Be, trước động từ thường".'
        },
        {
          id: 'q-1-4-3',
          category: 'grammar',
          topic: 'Giới từ nơi chốn',
          prompt: 'The new language hub is located _____ Tran Phu Street, _____ a famous bakery.',
          options: ['in / opposite', 'on / opposite', 'at / in', 'on / between'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Tên đường phố không kèm số nhà dùng giới từ "on", không dùng "in".',
            'Đúng: "on + tên đường" (on Tran Phu Street) và "opposite + địa điểm" (đối diện tiệm bánh).',
            'Sai: "at" chỉ dùng khi có số nhà cụ thể (at 25 Tran Phu Street), và "in a bakery" sai nghĩa.',
            'Sai: "between" đòi hỏi 2 đối tượng (between A and B).'
          ],
          ruleSummary: 'in + thành phố/nước | on + tên đường | at + số nhà cụ thể.',
          ieltsTip: 'Cực kỳ quan trọng khi nghe điền địa chỉ ở IELTS Listening Section 1 và Map Labelling.'
        },
        {
          id: 'q-1-4-4',
          category: 'grammar',
          topic: 'Modal verb cơ bản',
          prompt: '_____ you lend me your grammar notebook for a moment?',
          options: ['Could', 'Can to', 'Do can', 'Are'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "Could you + V(bare)?" là cách nhờ vả/xin phép lịch sự chuẩn mực.',
            'Sai: Sau "Can" không bao giờ có "to".',
            'Sai: Không mượn trợ động từ "Do" trước modal verb "can".',
            'Sai: Không ghép "Are you" với động từ nguyên thể "lend".'
          ],
          ruleSummary: 'Could / Can + S + V(nguyên thể không "to")?',
          ieltsTip: 'Dùng "Could you..." giúp giọng điệu giao tiếp lịch sự và tự nhiên hơn.'
        },
        {
          id: 'q-1-4-5',
          category: 'vocab',
          topic: 'Cặp từ dễ nhầm quiet vs quite',
          prompt: 'I need a _____ corner where I can focus on listening drills.',
          options: ['quite', 'quiet', 'quit', 'quick'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "quite" (/kwaɪt/) là trạng từ nghĩa là "khá" (quite good), không đứng trước danh từ "corner".',
            'Đúng: "quiet" (/ˈkwaɪ.ət/) là tính từ nghĩa là "yên tĩnh".',
            'Sai: "quit" là động từ nghĩa là từ bỏ/bỏ việc.',
            'Sai: "quick" nghĩa là nhanh, không mô tả không gian phòng học.'
          ],
          ruleSummary: 'quiEt (yên tĩnh, 2 âm tiết) ≠ quiTe (khá, trạng từ) ≠ quit (bỏ).',
          ieltsTip: 'Đây là 1 trong 5 lỗi chính tả phổ biến nhất ở IELTS Listening & Writing.'
        }
      ]
    },
    2: {
      id: 'ch-2-4',
      stageId: 2,
      code: 'Chương 2.4',
      title: 'HTHT Tiếp diễn (have been V-ing), Used to vs Be used to & Mệnh đề thời gian',
      estimatedMins: 35,
      grammar: {
        overview: 'Để kể chuyện và giải thích thói quen thay đổi giữa quá khứ và hiện tại một cách chính xác (cốt lõi trong IELTS Speaking Part 1–2), bạn cần phân biệt rành mạch `used to + V` với `be/get used to + V-ing`, nắm chắc `have been V-ing`, và không chia `will` trong mệnh đề thời gian.',
        sections: [
          {
            title: '1. Present Perfect Continuous (Hiện tại hoàn thành tiếp diễn)',
            formula: 'S + have/has + been + V-ing   [all morning, for two hours, lately, since 2024]',
            explanation: 'Khác với HTHT đơn nhấn mạnh KẾT QUẢ / SỐ LƯỢNG (I have read 3 chapters), HTHT tiếp diễn nhấn mạnh QUÁ TRÌNH ĐANG KÉO DÀI liên tục đến hiện tại (I have been reading for 2 hours).',
            examples: [
              { en: 'I have been practicing pronunciation for forty minutes.', vi: 'Tôi đã luyện phát âm liên tục suốt 40 phút nay.' },
              { en: 'She has written five essays this week. (Kết quả → HTHT đơn)', vi: 'Tuần này cô ấy đã viết được 5 bài luận.' }
            ]
          },
          {
            title: '2. Used to + V vs Be/Get used to + V-ing',
            formula: 'used to + V(bare): thói quen quá khứ nay KHÔNG còn   |   be/get used to + N/V-ing: (dần) quen với việc gì ở hiện tại',
            explanation: 'Đây là bẫy ngữ pháp xuất hiện dày đặc trong mọi đề thi. Sau "used to" (quá khứ) là động từ nguyên thể; còn sau "be used to / get used to", chữ "to" là GIỚI TỪ nên theo sau là Danh từ hoặc V-ing!',
            examples: [
              { en: 'I used to translate every word, but now I think in English.', vi: 'Trước đây tôi từng dịch từng từ, nhưng giờ tôi nghĩ bằng tiếng Anh.' },
              { en: 'He is slowly getting used to listening at natural speed.', vi: 'Anh ấy đang dần quen với việc nghe tốc độ tự nhiên.' }
            ]
          },
          {
            title: '3. Mệnh đề thời gian tương lai (NO "will"!)',
            formula: 'When / As soon as / Before / After / Until + S + V(HTĐ),  S + will + V',
            explanation: 'Tuyệt đối KHÔNG dùng "will" ngay sau liên từ thời gian (when, as soon as, until, before, after) khi nói về tương lai — hãy chia Hiện tại đơn!',
            examples: [
              { en: 'As soon as I finish Stage 2, I will take the checkpoint test.', vi: 'Ngay khi hoàn thành GĐ 2, tôi sẽ làm bài test. (KHÔNG viết "will finish")' }
            ]
          },
          {
            title: '4. Cụm động từ cốt lõi (Core Phrasal Verbs)',
            formula: 'give up (bỏ cuộc) | figure out (tìm ra) | carry on (tiếp tục) | look up (tra cứu) | put off (trì hoãn) | cut down on (cắt giảm)',
            explanation: 'Sử dụng phrasal verbs đúng ngữ cảnh giúp Speaking nghe tự nhiên như người bản xứ (nhưng hạn chế lạm dụng phrasal verb suồng sã trong Writing Task 2 học thuật).',
            examples: [
              { en: 'Never put off reviewing your mistake journal.', vi: 'Đừng bao giờ trì hoãn việc ôn sổ tay lỗi sai.' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "I am used to wake up early." → Đúng: "I am used to waking up early." (Sau "be used to" phải dùng V-ing).',
          'Sai: "When I will arrive, I will call you." → Đúng: "When I arrive, I will call you." (Không dùng "will" trong mệnh đề thời gian).',
          'Sai: "I have been writing three emails today." → Đúng: "I have written three emails today." (Có số lượng kết quả "three emails" → HTHT đơn).'
        ]
      },
      vocab: [
        { word: 'lately', ipa: '/ˈleɪt.li/', pos: 'adv', meaning: 'gần đây (hay đi HTHT/HTHTTD)', example: 'Have you been sleeping well lately?', exampleVi: 'Gần đây bạn có ngủ ngon không?', band8Upgrade: 'of late / in recent weeks', collocations: ['working hard lately'] },
        { word: 'figure out', ipa: '/ˈfɪɡ.ər aʊt/', pos: 'phr v', meaning: 'tìm ra cách/hiểu ra', example: 'She figured out why her listening score dropped.', exampleVi: 'Cô ấy đã hiểu ra vì sao điểm nghe giảm.', band8Upgrade: 'ascertain / determine', collocations: ['figure out a solution'] },
        { word: 'put off', ipa: '/pʊt ɒf/', pos: 'phr v', meaning: 'trì hoãn (+ V-ing)', example: 'Stop putting off speaking practice.', exampleVi: 'Ngừng trì hoãn việc luyện nói đi.', band8Upgrade: 'postpone / procrastinate', collocations: ['put off doing'] },
        { word: 'cut down on', ipa: '/kʌt daʊn ɒn/', pos: 'phr v', meaning: 'cắt giảm (tiêu thụ)', example: 'Try to cut down on mindless scrolling.', exampleVi: 'Hãy cố cắt giảm lướt mạng vô thức.', band8Upgrade: 'curtail / curb', collocations: ['cut down on sugar'] },
        { word: 'familiar', ipa: '/fəˈmɪl.i.ər/', pos: 'adj', meaning: 'quen thuộc (with)', example: 'Become familiar with different English accents.', exampleVi: 'Hãy làm quen với nhiều giọng tiếng Anh khác nhau.', band8Upgrade: 'well-versed in / accustomed to', collocations: ['familiar with'] },
        { word: 'gradually', ipa: '/ˈɡrædʒ.u.ə.li/', pos: 'adv', meaning: 'dần dần, từ từ', example: 'Your ear gradually adapts to faster audio.', exampleVi: 'Tai bạn dần thích nghi với âm thanh nhanh hơn.', band8Upgrade: 'incrementally / progressively', collocations: ['gradually improve'] },
        { word: 'exhausted', ipa: '/ɪɡˈzɔː.stɪd/', pos: 'adj', meaning: 'kiệt sức', example: 'I felt exhausted after studying four hours straight.', exampleVi: 'Tôi thấy kiệt sức sau 4 tiếng học liên tục.', band8Upgrade: 'drained / fatigued', collocations: ['completely exhausted'] },
        { word: 'adapt', ipa: '/əˈdæpt/', pos: 'v', meaning: 'thích nghi (to)', example: 'Good learners adapt quickly to feedback.', exampleVi: 'Người học giỏi thích nghi nhanh với phản hồi.', band8Upgrade: 'acclimatise / adjust', collocations: ['adapt to changes'] }
      ],
      quiz: [
        {
          id: 'q-2-4-1',
          category: 'grammar',
          topic: 'Be used to + V-ing vs Used to + V',
          prompt: 'After living in London for a year, she is finally used to _____ on the left.',
          options: ['drive', 'driving', 'drove', 'driven'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "drive" (nguyên thể) chỉ dùng cho "used to + V" (không có "is"). Ở đây có "is used to".',
            'Đúng: "be/get used to + V-ing" nghĩa là "quen với việc làm gì" ở hiện tại.',
            'Sai: Không dùng quá khứ đơn sau "to".',
            'Sai: Không dùng V3 chủ động sau "be used to".'
          ],
          ruleSummary: 'used to + V (thói quen cũ) ≠ be/get used to + V-ing (quen với).',
          ieltsTip: 'Gặp "is/am/are/get used to" → luôn chọn V-ing hoặc Danh từ!'
        },
        {
          id: 'q-2-4-2',
          category: 'grammar',
          topic: 'Mệnh đề thời gian tương lai',
          prompt: 'As soon as the recording _____, write your final answers on the sheet.',
          options: ['will finish', 'finishes', 'finished', 'is finishing'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Tuyệt đối KHÔNG dùng "will" trong mệnh đề thời gian bắt đầu bằng "as soon as / when / until".',
            'Đúng: Mệnh đề thời gian nói tương lai dùng Hiện tại đơn ("finishes" cho chủ ngữ số ít).',
            'Sai: Đây là chỉ dẫn cho tương lai, không phải quá khứ.',
            'Sai: Với nghĩa hoàn tất ("ngay khi kết thúc"), dùng HTĐ "finishes".'
          ],
          ruleSummary: 'As soon as / When / Until / Before + S + V(HTĐ), mệnh đề chính (will / mệnh lệnh).',
          ieltsTip: 'Tránh bẫy dịch từ tiếng Việt "khi tôi sẽ..." → "when I...".'
        },
        {
          id: 'q-2-4-3',
          category: 'grammar',
          topic: 'HTHT tiếp diễn vs HTHT đơn',
          prompt: 'You look tired! How long _____ for the Stage 2 exam?',
          options: ['are you studying', 'have you been studying', 'did you study', 'do you study'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "are you studying" không trả lời được "How long" (kéo dài từ quá khứ tới nay).',
            'Đúng: Nhấn mạnh hành động học liên tục kéo dài đến tận lúc nói (bằng chứng "You look tired!") → HTHT tiếp diễn.',
            'Sai: Quá khứ đơn chỉ hành động đã kết thúc hẳn, không gắn với vẻ mệt mỏi ngay bây giờ.',
            'Sai: HTĐ không dùng cho độ dài liên tục "How long".'
          ],
          ruleSummary: 'How long + have/has + S + been + V-ing? (nhấn mạnh quá trình kéo dài).',
          ieltsTip: 'Dùng "I have been studying..." cực tự nhiên khi trả lời câu hỏi thời gian học trong Speaking Part 1.'
        },
        {
          id: 'q-2-4-4',
          category: 'vocab',
          topic: 'Phrasal verb + V-ing',
          prompt: 'Never _____ reviewing your weak grammar topics until the last week.',
          options: ['put off', 'carry on', 'figure out', 'look up'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "put off + V-ing" nghĩa là trì hoãn việc gì đó.',
            'Sai: "carry on" nghĩa là tiếp tục làm (ngược nghĩa với lời khuyên "Never... until the last week").',
            'Sai: "figure out" nghĩa là tìm ra/hiểu ra, không đi tự nhiên với "until the last week".',
            'Sai: "look up" nghĩa là tra từ điển/thông tin.'
          ],
          ruleSummary: 'put off + V-ing = postpone + V-ing (trì hoãn).',
          ieltsTip: 'Trong Writing Task 2, hãy nâng "put off" thành "postpone" hoặc "defer".'
        },
        {
          id: 'q-2-4-5',
          category: 'vocab',
          topic: 'Cặp từ adapt vs adopt',
          prompt: 'Learners must quickly _____ to faster native speech in Listening Section 3.',
          options: ['adopt', 'adapt', 'adept', 'afford'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "adopt" nghĩa là chấp nhận/áp dụng (một phương pháp, chính sách) hoặc nhận nuôi, không đi với giới từ "to".',
            'Đúng: "adapt to" nghĩa là thích nghi với.',
            'Sai: "adept" là tính từ nghĩa là thành thạo (đi với "at"), không đứng sau "must".',
            'Sai: "afford" nghĩa là đủ khả năng chi trả.'
          ],
          ruleSummary: 'adApt (chữ A = Adjust: thích nghi TO) ≠ adOpt (chữ O = Option: áp dụng/lựa chọn).',
          ieltsTip: 'Mẹo nhớ cực nhanh: adApt = Adjust (điều chỉnh thích nghi).'
        }
      ]
    },
    3: {
      id: 'ch-3-4',
      stageId: 3,
      code: 'Chương 3.4',
      title: 'Bị động kép (Impersonal Passive), Nhờ vả (Causative) & Modal suy đoán quá khứ',
      estimatedMins: 35,
      grammar: {
        overview: 'Khi bàn về quan điểm chung trong IELTS Writing Task 2 hoặc suy luận nguyên nhân trong Reading Passage 2–3, ba cấu trúc này giúp bạn diễn đạt cực kỳ khách quan và chính xác: `It is widely believed that...`, `have something done`, và `must/might/should have V3`.',
        sections: [
          {
            title: '1. Bị động kép (Reporting Passive — Khách quan học thuật)',
            formula: 'It is believed/said/argued that + S + V   |   S + is/are believed/said + to V (cùng thời)  /  to have V3 (trước đó)',
            explanation: 'Dùng để mở đoạn Task 2 cực sang trọng thay cho "People think that...". Chú ý nếu hành động ở vế sau xảy ra TRƯỚC thời điểm hiện tại, phải dùng `to have + V3`!',
            examples: [
              { en: 'It is widely acknowledged that early literacy boosts lifelong income.', vi: 'Người ta thừa nhận rộng rãi rằng đọc viết sớm nâng thu nhập trọn đời.' },
              { en: 'The policy is thought to have reduced emissions by 12%.', vi: 'Chính sách được cho là đã giảm khí thải 12%. (xảy ra trước hiện tại → to have V3)' }
            ]
          },
          {
            title: '2. Thể nhờ vả (Causative: have / get something done)',
            formula: 'have / get + O(vật) + V3/ed (nhờ/thuê ai làm gì)   |   have + O(người) + V(bare)   |   get + O(người) + to V',
            explanation: 'Rất hay gặp trong Listening & Reading khi nói về sửa chữa, dịch vụ, cải tiến hệ thống.',
            examples: [
              { en: 'She had her final essay proofread by a mentor.', vi: 'Cô ấy nhờ cố vấn soát lỗi bài luận cuối.' }
            ]
          },
          {
            title: '3. Modal Verbs suy đoán & đánh giá quá khứ',
            formula: 'must have V3 (chắc chắn đã) | might/could have V3 (có lẽ đã) | can\'t have V3 (không thể đã) | should have V3 (lẽ ra nên nhưng KHÔNG làm)',
            explanation: 'Đặc biệt chú ý "should have V3" = hối tiếc hoặc phê bình hành động đã bỏ lỡ trong quá khứ.',
            examples: [
              { en: 'You should have checked the verb tense before submitting.', vi: 'Lẽ ra bạn nên kiểm tra thì động từ trước khi nộp.' },
              { en: 'He must have practiced hard to jump two bands.', vi: 'Chắc chắn anh ấy đã luyện rất chăm để nhảy hai band.' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "He should checked his notes." → Đúng: "He should have checked his notes." (Lẽ ra nên làm trong quá khứ cần "have + V3").',
          'Sai: "I had my phone repair." → Đúng: "I had my phone repaired." (Nhờ sửa vật → bị động V3).',
          'Sai: "It is believe that..." → Đúng: "It is believed that..." (Bị động thiếu đuôi "-ed").'
        ]
      },
      vocab: [
        { word: 'acknowledge', ipa: '/əkˈnɒl.ɪdʒ/', pos: 'v', meaning: 'thừa nhận, công nhận', example: 'It is widely acknowledged that sleep aids recall.', exampleVi: 'Người ta công nhận rộng rãi rằng giấc ngủ hỗ trợ trí nhớ.', band8Upgrade: 'concede / recognise', collocations: ['widely acknowledged'] },
        { word: 'proofread', ipa: '/ˈpruːf.riːd/', pos: 'v', meaning: 'đọc soát lỗi chính tả/ngữ pháp', example: 'Reserve three minutes to proofread every essay.', exampleVi: 'Dành ba phút đọc soát lỗi mỗi bài luận.', band8Upgrade: 'copy-edit / scrutinise', collocations: ['proofread carefully'] },
        { word: 'speculate', ipa: '/ˈspek.jʊ.leɪt/', pos: 'v', meaning: 'suy đoán', example: 'Analysts speculate that demand may rebound.', exampleVi: 'Giới phân tích suy đoán nhu cầu có thể phục hồi.', band8Upgrade: 'conjecture / surmise', collocations: ['speculate about'] },
        { word: 'overlook', ipa: '/ˌəʊ.vəˈlʊk/', pos: 'v', meaning: 'bỏ sót, nhìn lướt qua', example: 'Learners often overlook subtle preposition errors.', exampleVi: 'Người học hay bỏ sót lỗi giới từ tinh vi.', band8Upgrade: 'neglect / miss', collocations: ['easily overlook'] },
        { word: 'rebound', ipa: '/rɪˈbaʊnd/', pos: 'v / n', meaning: 'bật tăng trở lại', example: 'Traffic volumes tend to rebound within years.', exampleVi: 'Lưu lượng xe thường tăng trở lại trong vài năm.', band8Upgrade: 'bounce back / recover', collocations: ['sharp rebound'] },
        { word: 'claim', ipa: '/kleɪm/', pos: 'v / n', meaning: 'tuyên bố, khẳng định (chưa chắc đúng)', example: 'The study questions the claim that cramming works.', exampleVi: 'Nghiên cứu đặt nghi vấn về tuyên bố học dồn hiệu quả.', band8Upgrade: 'assertion / contention', collocations: ['unverified claim'] },
        { word: 'allocate', ipa: '/ˈæl.ə.keɪt/', pos: 'v', meaning: 'phân bổ (thời gian/tiền)', example: 'Allocate ten minutes daily for dictation.', exampleVi: 'Hãy phân bổ mười phút mỗi ngày cho chính tả.', band8Upgrade: 'earmark / apportion', collocations: ['allocate funds', 'allocate time'] },
        { word: 'attribute', ipa: '/əˈtrɪb.juːt/', pos: 'v', meaning: 'quy cho (to)', example: 'She attributed her 8.0 score to daily error logs.', exampleVi: 'Cô ấy quy điểm 8.0 của mình là nhờ nhật ký lỗi sai.', band8Upgrade: 'ascribe to', collocations: ['attribute A to B'] }
      ],
      quiz: [
        {
          id: 'q-3-4-1',
          category: 'grammar',
          topic: 'Modal suy đoán quá khứ',
          prompt: 'My score dropped on Listening because I rushed. I _____ the instructions more carefully.',
          options: ['should read', 'should have read', 'must read', 'can\'t have read'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "should read" là lời khuyên hiện tại/tương lai, không diễn tả hối tiếc về việc đã qua ("dropped").',
            'Đúng: "should have + V3" (/red/) diễn tả điều lẽ ra nên làm trong quá khứ nhưng thực tế đã không làm.',
            'Sai: "must read" là bắt buộc ở hiện tại.',
            'Sai: "can\'t have read" mang nghĩa "chắc chắn không thể đã đọc", không hợp sắc thái tự nhắc mình.'
          ],
          ruleSummary: 'should have + V3 = lẽ ra nên làm (tiếc nuối/phê bình quá khứ).',
          ieltsTip: 'Dùng "should have V3" trong Speaking Part 2–3 khi rút kinh nghiệm từ thất bại quá khứ.'
        },
        {
          id: 'q-3-4-2',
          category: 'grammar',
          topic: 'Thể nhờ vả (Causative)',
          prompt: 'Before submitting her application, Lan had her essay _____ by an IELTS tutor.',
          options: ['proofread', 'to proofread', 'proofreading', 'proofreads'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "have + O(vật) + V3/ed" — dạng quá khứ phân từ của "proofread" vẫn viết là "proofread" (/ˈpruːf.red/).',
            'Sai: Không dùng "to V" sau "have + O(vật)".',
            'Sai: "proofreading" là chủ động — bài luận không thể tự soát lỗi.',
            'Sai: Sai dạng động từ.'
          ],
          ruleSummary: 'have / get + something + V3/ed (bị động nhờ vả).',
          ieltsTip: 'Chú ý động từ bất quy tắc: read/proofread/cut/put giữ nguyên mặt chữ ở V1–V2–V3.'
        },
        {
          id: 'q-3-4-3',
          category: 'grammar',
          topic: 'Bị động kép (to have V3)',
          prompt: 'The new subway line is widely believed _____ commuting times significantly last year.',
          options: ['to cut', 'to have cut', 'cutting', 'cut'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "to cut" chỉ hành động cùng thời điểm hiện tại hoặc tương lai; câu có mốc "last year" (quá khứ).',
            'Đúng: "is believed + to have + V3" dùng khi hành động được tin là đã xảy ra TRƯỚC thời điểm nói ("last year").',
            'Sai: Không dùng V-ing trực tiếp sau "is believed".',
            'Sai: Thiếu "to have".'
          ],
          ruleSummary: 'S + is believed/said + to have + V3 (việc đã xảy ra trước hiện tại).',
          ieltsTip: 'Đây là cấu trúc Reading Passage 2–3 và Writing Task 2 chuẩn Band 7.5+.'
        },
        {
          id: 'q-3-4-4',
          category: 'grammar',
          topic: 'Modal suy đoán chắc chắn (must have V3)',
          prompt: 'He scored 95% on the Stage 5 test; he _____ hundreds of hours practicing.',
          options: ['must spend', 'must have spent', 'might spend', 'should spend'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "must spend" nói về nghĩa vụ hiện tại/tương lai, không phải suy luận việc đã qua.',
            'Đúng: "must have + V3" diễn tả suy luận chắc chắn gần 95% về một việc đã diễn ra trong quá khứ.',
            'Sai: "might spend" chỉ khả năng tương lai.',
            'Sai: "should spend" là lời khuyên hiện tại.'
          ],
          ruleSummary: 'must have + V3 (chắc hẳn đã) | can\'t have + V3 (chắc chắn không thể đã).',
          ieltsTip: 'Phân biệt nhanh: "must" = bắt buộc (hiện tại) vs "must have V3" = chắc hẳn đã (quá khứ).'
        },
        {
          id: 'q-3-4-5',
          category: 'vocab',
          topic: 'Giới từ với attribute',
          prompt: 'Experts attribute the sharp rise in scores _____ consistent mistake tracking.',
          options: ['for', 'to', 'with', 'on'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Không dùng "attribute ... for".',
            'Đúng: Cụm chuẩn học thuật là "attribute A to B" (quy kết kết quả A là nhờ nguyên nhân B).',
            'Sai: Không dùng "attribute with".',
            'Sai: Không dùng "attribute on".'
          ],
          ruleSummary: 'attribute A to B = ascribe A to B (nhờ vào / do bởi).',
          ieltsTip: 'Thay "because of" lặp đi lặp lại bằng "be attributed to" để nâng tầm văn phong Writing.'
        }
      ]
    },
    4: {
      id: 'ch-4-4',
      stageId: 4,
      code: 'Chương 4.4',
      title: '4 Loại câu Học thuật, Bẫy Mạo từ trừu tượng & Đảo ngữ Under no circumstances',
      estimatedMins: 35,
      grammar: {
        overview: 'Bài luận IELTS Writing Task 2 Band 7.5–8.0 có nhịp điệu đọc cực mượt vì biết phối hợp cả 4 loại câu (Simple, Compound, Complex, Compound-Complex), kiểm soát chính xác mạo từ `the` vs `Ø` trước danh từ trừu tượng, và dùng đúng mạch nối Theme–Rheme.',
        sections: [
          {
            title: '1. Bốn loại câu chuẩn trong bài viết Band 8.0',
            formula: 'Simple (1 mệnh đề chính — nhấn mạnh!) | Compound (FANBOYS) | Complex (subordinator) | Compound-Complex (kết hợp cả hai)',
            explanation: 'Đừng nghĩ câu càng dài càng điểm cao! Giám khảo Band 8.0 yêu cầu SỰ ĐA DẠNG: xen kẽ câu ngắn súc tích để chốt ý với câu phức/kép rõ mạch logic.',
            examples: [
              { en: 'Practice alone is insufficient. (Simple — chốt ý cực mạnh)', vi: 'Chỉ luyện tập suông là chưa đủ.' },
              { en: 'Although learners read widely, they stall unless they log errors, and progress soon slows. (Compound-Complex)', vi: 'Dù đọc rộng, người học vẫn chững lại trừ khi ghi chép lỗi, và tiến độ sớm chậm lại.' }
            ]
          },
          {
            title: '2. Bẫy Mạo từ với Danh từ trừu tượng / số nhiều (`the` vs `Ø`)',
            formula: 'Nói chung toàn thể → Ø (KHÔNG dùng "the")   |   Xác định cụ thể (+ of / mệnh đề quan hệ) → dùng "the"',
            explanation: 'Lỗi phổ biến nhất của Band 6.5: viết "The education is important" hoặc "The society must change". Khi nói chung chung thì BỎ "the"!',
            examples: [
              { en: 'Education shapes modern society. (Nói chung → Ø)', vi: 'Giáo dục định hình xã hội hiện đại.' },
              { en: 'The education offered in remote towns needs funding. (Xác định cụ thể → the)', vi: 'Nền giáo dục ở các thị trấn vùng xa cần được tài trợ.' }
            ]
          },
          {
            title: '3. Đảo ngữ nâng cao: Little / Under no circumstances / No sooner',
            formula: 'Little + did + S + V (Hầu như không hề biết) | Under no circumstances + aux + S + V | No sooner + had + S + V3 + THAN + S + V2',
            explanation: 'Lưu ý cặp từ bắt buộc đi đôi: `No sooner ... THAN ...` (không dùng "when"!), `Hardly ... WHEN ...` (không dùng "than"!).',
            examples: [
              { en: 'Under no circumstances should learners skip error analysis.', vi: 'Trong mọi hoàn cảnh, người học không nên bỏ qua phân tích lỗi.' },
              { en: 'No sooner had he finished the course than he passed Band 8.0.', vi: 'Vừa mới học xong khóa thì anh ấy đã đạt Band 8.0.' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "The technology has changed our lives." (ý chung) → Đúng: "Technology has changed our lives." (Bỏ "The").',
          'Sai: "No sooner had I arrived when it rained." → Đúng: "No sooner had I arrived than it rained." (No sooner đi với THAN).',
          'Sai: "Under no circumstances you should lie." → Đúng: "Under no circumstances should you lie." (Thiếu đảo trợ động từ).'
        ]
      },
      vocab: [
        { word: 'insufficient', ipa: '/ˌɪn.səˈfɪʃ.ənt/', pos: 'adj', meaning: 'không đủ', example: 'Passive exposure alone is insufficient for Band 8.', exampleVi: 'Chỉ tiếp xúc thụ động là không đủ cho Band 8.', band8Upgrade: 'inadequate / deficient', collocations: ['insufficient evidence'] },
        { word: 'circumstance', ipa: '/ˈsɜː.kəm.stɑːns/', pos: 'n', meaning: 'hoàn cảnh, tình huống', example: 'Under no circumstances should data be fabricated.', exampleVi: 'Không được ngụy tạo dữ liệu trong bất kỳ hoàn cảnh nào.', band8Upgrade: 'contingency / condition', collocations: ['under no circumstances'] },
        { word: 'stall', ipa: '/stɔːl/', pos: 'v', meaning: 'chững lại, đình trệ', example: 'Scores stall when learners ignore weak grammar.', exampleVi: 'Điểm số chững lại khi người học lờ đi ngữ pháp yếu.', band8Upgrade: 'stagnate / halt', collocations: ['momentum stalls'] },
        { word: 'fabricated', ipa: '/ˈfæb.rɪ.keɪ.tɪd/', pos: 'adj / v', meaning: 'bịa đặt, ngụy tạo', example: 'Never rely on fabricated statistics.', exampleVi: 'Đừng bao giờ dựa vào số liệu bịa đặt.', band8Upgrade: 'falsified / invented', collocations: ['fabricated claim'] },
        { word: 'hierarchy', ipa: '/ˈhaɪə.rɑː.ki/', pos: 'n', meaning: 'hệ thống phân cấp', example: 'Headings reflect a logical hierarchy of ideas.', exampleVi: 'Tiêu đề phản ánh hệ thống phân cấp ý tưởng logic.', band8Upgrade: 'stratification / ranking', collocations: ['clear hierarchy'] },
        { word: 'abstract', ipa: '/ˈæb.strækt/', pos: 'adj', meaning: 'trừu tượng', example: 'Abstract nouns usually drop "the" when general.', exampleVi: 'Danh từ trừu tượng thường bỏ "the" khi nói chung.', band8Upgrade: 'conceptual / intangible', collocations: ['abstract concept'] },
        { word: 'momentum', ipa: '/məʊˈmen.təm/', pos: 'n (U)', meaning: 'đà tiến triển', example: 'Daily streaks protect your study momentum.', exampleVi: 'Chuỗi học mỗi ngày giữ vững đà tiến triển.', band8Upgrade: 'impetus / thrust', collocations: ['build momentum', 'lose momentum'] },
        { word: 'rhythm', ipa: '/ˈrɪð.əm/', pos: 'n', meaning: 'nhịp điệu (câu văn/nói)', example: 'Varying sentence length improves prose rhythm.', exampleVi: 'Đa dạng độ dài câu cải thiện nhịp điệu bài viết.', band8Upgrade: 'cadence / flow', collocations: ['natural rhythm'] }
      ],
      quiz: [
        {
          id: 'q-4-4-1',
          category: 'grammar',
          topic: 'Bẫy Mạo từ trừu tượng (the vs Ø)',
          prompt: '_____ plays a decisive role in reducing long-term poverty.',
          options: ['The education', 'An education', 'Education', 'Educations'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Khi nói về giáo dục NÓI CHUNG (chưa giới hạn cụ thể bằng "of/in/that"), không dùng mạo từ "The".',
            'Sai: "An education" chỉ dùng khi đi kèm tính từ/mệnh đề cụ thể ("a good education").',
            'Đúng: Danh từ trừu tượng không đếm được nói chung toàn thể ("Education") dùng Ø (không mạo từ).',
            'Sai: "education" là danh từ không đếm được, không thêm "-s".'
          ],
          ruleSummary: 'Danh từ trừu tượng/số nhiều nói chung → Ø. Có bổ ngữ xác định cụ thể phía sau → the.',
          ieltsTip: 'Kiểm tra xóa bỏ "The" thừa trước society, nature, technology, education trong Writing Task 2!'
        },
        {
          id: 'q-4-4-2',
          category: 'grammar',
          topic: 'Đảo ngữ No sooner ... than',
          prompt: 'No sooner had the lecture ended _____ students began asking sharp questions.',
          options: ['when', 'than', 'that', 'before'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "when" đi với "Hardly / Scarcely ... when", KHÔNG đi với "No sooner".',
            'Đúng: "No sooner" mang nghĩa so sánh hơn nên cặp liên kết cố định bắt buộc là "than".',
            'Sai: Không dùng "that" sau "No sooner".',
            'Sai: Không dùng "before" sau "No sooner".'
          ],
          ruleSummary: 'No sooner + had + S + V3 + THAN + S + V2  |  Hardly + had + S + V3 + WHEN + S + V2.',
          ieltsTip: 'Cặp "No sooner ... than" rất hay xuất hiện trong câu hỏi phân loại C1–C2.'
        },
        {
          id: 'q-4-4-3',
          category: 'grammar',
          topic: 'Đảo ngữ Under no circumstances',
          prompt: 'Under no circumstances _____ personal passwords to public websites.',
          options: ['users should upload', 'should users upload', 'users upload should', 'should upload users'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Chưa đảo trợ động từ/modal ("should") lên trước chủ ngữ "users".',
            'Đúng: "Under no circumstances + should + S + V(bare)".',
            'Sai: Sai vị trí "should".',
            'Sai: Động từ chính "upload" phải đứng sau chủ ngữ "users".'
          ],
          ruleSummary: 'Under no circumstances / On no account / At no time + aux + S + V.',
          ieltsTip: 'Rất hiệu quả để nhấn mạnh quy tắc đạo đức hoặc an toàn trong Task 2.'
        },
        {
          id: 'q-4-4-4',
          category: 'grammar',
          topic: 'Nhận diện Little (phủ định đảo ngữ)',
          prompt: 'Little _____ how powerfully a daily mistake log would boost her score.',
          options: ['she realized', 'did she realize', 'she did realize', 'realized she'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "Little" đứng đầu câu mang nghĩa phủ định ("hầu như không hề") nên BẮT BUỘC đảo trợ động từ.',
            'Đúng: "Little + did + S + V(bare)" = Cô ấy hầu như không ngờ rằng...',
            'Sai: Trợ động từ "did" phải đứng TRƯỚC chủ ngữ "she".',
            'Sai: Động từ thường không tự đảo lên trước chủ ngữ.'
          ],
          ruleSummary: 'Little + did/do/does + S + know/realize/suspect (hầu như không hề biết/ngờ).',
          ieltsTip: 'Cấu trúc "Little did we know..." cực hay khi mở đầu câu chuyện bước ngoặt ở Speaking Part 2.'
        },
        {
          id: 'q-4-4-5',
          category: 'vocab',
          topic: 'Collocation học thuật (momentum)',
          prompt: 'Skipping practice for two weeks can break your hard-earned study _____.',
          options: ['hierarchy', 'momentum', 'circumstance', 'rhythm'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "hierarchy" là hệ thống phân cấp, sai nghĩa.',
            'Đúng: "study momentum" (đà học tập) — collocation "build / maintain / break momentum" cực tự nhiên.',
            'Sai: "circumstance" là hoàn cảnh.',
            'Sai: "rhythm" ít tự nhiên hơn "momentum" khi nói về đà tiến triển dài hạn bị ngắt quãng.'
          ],
          ruleSummary: 'build / sustain / lose / regain momentum.',
          ieltsTip: 'Từ vựng ẩn dụ chính xác như "momentum" là dấu ấn rõ rệt của Lexical Resource Band 7.5–8.0.'
        }
      ]
    },
    5: {
      id: 'ch-5-4',
      stageId: 5,
      code: 'Chương 5.4',
      title: 'Ngữ pháp Tinh hoa Band 8.0–8.5: Substitution (that of / those of / do so) & Pseudo-cleft',
      estimatedMins: 40,
      grammar: {
        overview: 'Chìa khóa bí mật khiến các bài mẫu Band 8.5–9.0 đọc "như sách giáo khoa" nhưng không hề rườm rà chính là **Substitution (thay thế tránh lặp danh/động từ)**: `that of`, `those of`, `do so`, và `Ellipsis` (tỉnh lược tinh tế).',
        sections: [
          {
            title: '1. Tránh lặp danh từ: `that of` (số ít/U) & `those of` (số nhiều)',
            formula: 'Compare A\'s X with THAT OF B (X số ít/không đếm được)   |   Compare A\'s Xs with THOSE OF B (Xs số nhiều)',
            explanation: 'Cực kỳ đắt giá trong Writing Task 1 khi so sánh số liệu giữa hai quốc gia/hai năm mà không lặp lại cụm danh từ dài 5–6 chữ!',
            examples: [
              { en: 'Vietnam\'s literacy rate now rivals that of many wealthier nations.', vi: 'Tỷ lệ biết chữ của Việt Nam nay ngang ngửa (tỷ lệ của) nhiều nước giàu hơn.' },
              { en: 'Online completion rates exceeded those of traditional evening classes.', vi: 'Tỷ lệ hoàn thành online vượt (những tỷ lệ của) các lớp tối truyền thống.' }
            ]
          },
          {
            title: '2. Tránh lặp cụm động từ: `do so` / `doing so`',
            formula: 'Thay vì lặp lại cả cụm động từ dài → dùng "do so" (hành động có chủ đích)',
            explanation: 'So với "do it", `do so` trang trọng và học thuật hơn nhiều trong IELTS Writing.',
            examples: [
              { en: 'Learners are urged to review errors daily, and those who do so progress twice as fast.', vi: 'Người học được khuyên ôn lỗi hằng ngày, và những ai làm vậy tiến bộ nhanh gấp đôi.' }
            ]
          },
          {
            title: '3. Pseudo-cleft nâng cao (`What matters is...` / `All that...`)',
            formula: 'What + S + V + is/was + (to) V / Noun / that-clause   |   The reason why... is that... (KHÔNG dùng "is because"!)',
            explanation: 'Cực kỳ lưu ý lỗi Band 7.0 hay mắc: viết "The reason is because..." → BỊ COI LÀ LẶP NGHĨA! Chuẩn Band 8.0 phải là **"The reason is that..."**.',
            examples: [
              { en: 'The primary reason learners plateau is that they neglect active recall.', vi: 'Lý do chính khiến người học chững lại là (rằng) họ bỏ bê gợi nhớ chủ động.' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "The reason is because traffic is heavy." → Đúng: "The reason is that traffic is heavy." (Không lặp "reason + because").',
          'Sai: "Salaries in London are higher than Hanoi." → Đúng: "Salaries in London are higher than those in Hanoi." (So sánh sai đối tượng: không so sánh "lương" với "thành phố"!).',
          'Sai: "She advised reviewing daily, and I did it." (hơi suồng sã) → Đúng: "...and I did so." (học thuật C2).'
        ]
      },
      vocab: [
        { word: 'rival', ipa: '/ˈraɪ.vəl/', pos: 'v / n', meaning: 'sánh ngang, ngang ngửa', example: 'Self-study quality can rival that of private coaching.', exampleVi: 'Chất lượng tự học có thể ngang ngửa gia sư riêng.', band8Upgrade: 'match / parallel', collocations: ['rival that of'] },
        { word: 'negligible', ipa: '/ˈneɡ.lɪ.dʒə.bəl/', pos: 'adj', meaning: 'không đáng kể (nhỏ tới mức bỏ qua)', example: 'The difference between the two groups was negligible.', exampleVi: 'Sự khác biệt giữa hai nhóm là không đáng kể.', band8Upgrade: 'insignificant / marginal', collocations: ['negligible impact'] },
        { word: 'stark', ipa: '/stɑːk/', pos: 'adj', meaning: 'rõ rệt, tương phản gay gắt', example: 'There is a stark contrast between passive and active study.', exampleVi: 'Có sự tương phản rõ rệt giữa học thụ động và chủ động.', band8Upgrade: 'glaring / pronounced', collocations: ['stark contrast', 'stark disparity'] },
        { word: 'marginal', ipa: '/ˈmɑː.dʒɪ.nəl/', pos: 'adj', meaning: 'biên độ nhỏ, không đáng kể', example: 'Random cramming yields only marginal gains.', exampleVi: 'Học dồn ngẫu nhiên chỉ mang lại tiến bộ rất nhỏ.', band8Upgrade: 'incremental / minimal', collocations: ['marginal gain'] },
        { word: 'exemplify', ipa: '/ɪɡˈzem.plɪ.faɪ/', pos: 'v', meaning: 'minh họa tiêu biểu cho', example: 'This case exemplifies how feedback compounds.', exampleVi: 'Trường hợp này minh họa tiêu biểu cách phản hồi cộng dồn.', band8Upgrade: 'epitomise / illustrate', collocations: ['clearly exemplify'] },
        { word: 'epitomise', ipa: '/ɪˈpɪt.ə.maɪz/', pos: 'v', meaning: 'là hiện thân/biểu tượng tiêu biểu nhất', example: 'She epitomises disciplined self-education.', exampleVi: 'Cô ấy là hiện thân của việc tự học kỷ luật.', band8Upgrade: 'embody / typify', collocations: ['epitomise excellence'] },
        { word: 'succinct', ipa: '/səkˈsɪŋkt/', pos: 'adj', meaning: 'ngắn gọn, súc tích đúng trọng tâm', example: 'Keep every overview paragraph succinct and clear.', exampleVi: 'Hãy giữ mỗi đoạn Overview thật súc tích và rõ ràng.', band8Upgrade: 'concise / pithy', collocations: ['succinct summary'] },
        { word: 'paramount', ipa: '/ˈpær.ə.maʊnt/', pos: 'adj', meaning: 'tối quan trọng, hàng đầu', example: 'Accuracy is of paramount importance in Band 8.5.', exampleVi: 'Độ chính xác có tầm quan trọng tối thượng ở Band 8.5.', band8Upgrade: 'supreme / overarching', collocations: ['of paramount importance'] }
      ],
      quiz: [
        {
          id: 'q-5-4-1',
          category: 'grammar',
          topic: 'Substitution (that of / those of)',
          prompt: 'The carbon footprint of air travel far exceeds _____ of high-speed rail.',
          options: ['those', 'that', 'it', 'them'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "those" dùng thay cho danh từ số nhiều; "carbon footprint" là danh từ số ít.',
            'Đúng: "that of" thay thế gọn cho danh từ số ít "the carbon footprint" để so sánh ngang hạng.',
            'Sai: "it" không kết hợp tự nhiên thành "it of high-speed rail".',
            'Sai: "them" là tân ngữ số nhiều, sai hoàn toàn.'
          ],
          ruleSummary: 'So sánh danh từ số ít/U → that of. Danh từ số nhiều → those of.',
          ieltsTip: 'Dùng "that of / those of" giúp sửa triệt để lỗi "so sánh khập khiễng" trong Writing Task 1 & 2.'
        },
        {
          id: 'q-5-4-2',
          category: 'grammar',
          topic: 'Substitution (those of)',
          prompt: 'The listening scores of learners who practice dictation daily surpass _____ of passive listeners.',
          options: ['that', 'those', 'this', 'one'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "scores" là danh từ số nhiều, không dùng "that".',
            'Đúng: "those of" thay thế chính xác cho danh từ số nhiều "the listening scores".',
            'Sai: "this" là số ít chỉ vật gần, không dùng thay thế so sánh kiểu này.',
            'Sai: "one" chỉ thay thế 1 danh từ đếm được số ít.'
          ],
          ruleSummary: 'scores (số nhiều) → those of passive listeners.',
          ieltsTip: 'Kiểm tra danh từ trung tâm (scores vs score) trước khi chọn that hay those!'
        },
        {
          id: 'q-5-4-3',
          category: 'grammar',
          topic: 'Avoid "The reason is because"',
          prompt: 'The primary reason many learners stall at Band 6.5 is _____ they neglect error analysis.',
          options: ['because', 'that', 'due to', 'why'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Lặp nghĩa thừa ("reason" + "because") — lỗi hay bị trừ điểm chuẩn học thuật.',
            'Đúng: Cấu trúc chuẩn xác là "The reason (why...) is THAT + mệnh đề".',
            'Sai: "due to" đi với danh từ/V-ing, không đi với mệnh đề "they neglect...".',
            'Sai: "why" đứng ngay sau "reason", không đứng sau "is".'
          ],
          ruleSummary: 'The reason (why ...) is THAT + S + V (KHÔNG viết "is because").',
          ieltsTip: 'Đây là mẹo nhỏ giúp loại bỏ lỗi lặp nghĩa cực hay bị chấm trừ ở Band 7.5+.'
        },
        {
          id: 'q-5-4-4',
          category: 'grammar',
          topic: 'Formal substitution (do so)',
          prompt: 'Policy experts urged firms to publish emissions data, and leading companies promptly _____.',
          options: ['did so', 'made so', 'had so', 'were so'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "do so" (quá khứ: "did so") là dạng thay thế trang trọng chuẩn C2 cho cụm động từ hành động "published emissions data".',
            'Sai: Không tồn tại cấu trúc "make so".',
            'Sai: Không dùng "had so" để thay thế động từ thường "publish".',
            'Sai: "were so" chỉ thay thế cho tính từ.'
          ],
          ruleSummary: 'do so / did so / doing so = thay thế trang trọng cho cả cụm động từ phía trước.',
          ieltsTip: 'Thay "do it / do that" bằng "do so" để tăng độ học thuật trong Writing Task 2.'
        },
        {
          id: 'q-5-4-5',
          category: 'vocab',
          topic: 'C2 Collocation (of paramount importance)',
          prompt: 'When targeting Band 8.5, collocational precision is of _____ importance.',
          options: ['negligible', 'paramount', 'marginal', 'ephemeral'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "negligible" nghĩa là không đáng kể (ngược nghĩa).',
            'Đúng: "of paramount importance" = có tầm quan trọng tối thượng.',
            'Sai: "marginal" nghĩa là rất nhỏ/biên độ thấp.',
            'Sai: "ephemeral" nghĩa là ngắn ngủi, chóng tàn.'
          ],
          ruleSummary: 'of paramount / vital / utmost importance.',
          ieltsTip: 'Dùng "of + Adj + Noun" (= very important) là mẫu câu danh từ hóa tuyệt đẹp ở C2.'
        }
      ]
    }
  };

  const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
  stages.forEach((stage) => {
    const ch = deepChapters[stage.id];
    if (ch && !stage.chapters.some((c) => c.id === ch.id)) {
      stage.chapters.push(ch);
    }
  });

  // Expand GRAMMAR_CHEATSHEET from 10 -> 18 cards
  window.LexiApp.GRAMMAR_CHEATSHEET = window.LexiApp.GRAMMAR_CHEATSHEET || [];
  const moreCards = [
    {
      id: 'gc-word-forms',
      stageId: 1,
      title: 'Từ loại & Hậu tố nhận diện nhanh (N/V/Adj/Adv)',
      formula: 'N: -tion, -ment, -ness, -ity, -ance | Adj: -ful, -less, -ive, -al, -ous | V: -ise, -ate, -ify | Adv: Adj + -ly',
      rule: 'Đứng sau a/an/the/tính từ/sở hữu thường là DANH TỪ. Đứng trước danh từ hoặc sau linking verbs (be, seem, become, look) là TÍNH TỪ. Bổ nghĩa cho động từ thường/tính từ là TRẠNG TỪ.',
      example: 'Rapid (adj) technological innovation (n) dramatically (adv) transforms (v) learning.',
      trap: 'Tránh: "She speaks very good." → Đúng: "She speaks very well."'
    },
    {
      id: 'gc-osascomp',
      stageId: 1,
      title: 'Trật tự Tính từ (OSASCOMP) & Trạng từ tần suất',
      formula: 'Opinion → Size → Age → Shape → Color → Origin → Material → Purpose | Be + Adv | Adv + V(thường)',
      rule: 'Trạng từ tần suất (always, usually, often, rarely, never) đứng SAU To Be/modal nhưng đứng TRƯỚC động từ thường. Thành phố/quốc gia dùng "in", tên đường dùng "on", số nhà dùng "at".',
      example: 'She is rarely late and uses a stylish small wooden desk.',
      trap: 'Tránh: "I always am tired." → Đúng: "I am always tired."'
    },
    {
      id: 'gc-used-to',
      stageId: 2,
      title: 'Used to vs Be/Get used to & Causative',
      formula: 'used to + V(bare) | be/get used to + V-ing / N | have/get + O(vật) + V3/ed',
      rule: '"used to + V" chỉ thói quen quá khứ nay KHÔNG còn. "be/get used to + V-ing" nghĩa là quen với hiện tại ("to" là giới từ). Trong mệnh đề thời gian tương lai (when/as soon as/until), KHÔNG dùng "will".',
      example: 'I used to rush, but now I am used to getting my essays proofread carefully.',
      trap: 'Tránh: "I am used to wake up early." → Đúng: "I am used to waking up early."'
    },
    {
      id: 'gc-modals-past',
      stageId: 3,
      title: 'Modal Verbs suy đoán hiện tại & quá khứ',
      formula: 'must have V3 (chắc hẳn đã) | might/could have V3 (có lẽ đã) | can\'t have V3 (không thể đã) | should have V3 (lẽ ra nên)',
      rule: 'Dùng "should have + V3" khi hối tiếc/nhận xét việc lẽ ra phải làm trong quá khứ nhưng không làm. Không bao giờ dùng dạng "should + V2".',
      example: 'He must have practiced daily; I should have logged my mistakes earlier.',
      trap: 'Tránh: "You should read it yesterday." → Đúng: "You should have read it yesterday."'
    },
    {
      id: 'gc-impersonal-passive',
      stageId: 3,
      title: 'Bị động kép (Reporting Passive học thuật)',
      formula: 'It is widely believed/argued that + S + V | S + is believed + to V (hiện tại) / to have V3 (quá khứ)',
      rule: 'Thay cho "People say that..." quá suồng sã trong Task 2. Nếu hành động phía sau xảy ra trước thời điểm hiện tại, bắt buộc dùng "to have + V3".',
      example: 'The reform is thought to have reduced urban emissions by 12%.',
      trap: 'Tránh: "It is believe that..." → Đúng: "It is believed that..."'
    },
    {
      id: 'gc-noun-clause-reported',
      stageId: 3,
      title: 'Mệnh đề danh từ & Câu tường thuật (không đảo ngữ)',
      formula: 'ask/wonder/know + Wh- / whether + S + V (KHÔNG đảo!) | tell + O + that | say (to O) + that',
      rule: 'Khi một câu hỏi nằm lồng trong mệnh đề phụ (embedded question / reported question), giữ nguyên trật tự S + V bình thường. "Whether S+V" đứng làm chủ ngữ luôn chia động từ SỐ ÍT.',
      example: 'He asked me where I studied. Whether this succeeds depends on discipline.',
      trap: 'Tránh: "I wonder what does it mean." → Đúng: "I wonder what it means."'
    },
    {
      id: 'gc-abstract-articles',
      stageId: 4,
      title: '4 Loại câu Học thuật & Bẫy Mạo từ trừu tượng',
      formula: 'Nói chung (abstract/plural) → Ø | Cụ thể xác định (+ of/MĐQH) → the | No sooner had S V3 THAN S V2',
      rule: 'Xen kẽ Simple (nhấn mạnh), Compound (FANBOYS), Complex (subordinator), Compound-Complex để đạt nhịp điệu Band 8.0. Xóa "the" thừa trước society, education, technology khi nói chung.',
      example: 'Education transforms society; however, the education available locally still varies.',
      trap: 'Tránh: "The technology is everywhere." → Đúng: "Technology is everywhere."'
    },
    {
      id: 'gc-substitution',
      stageId: 5,
      title: 'Substitution Band 8.5 (that of / those of / do so)',
      formula: 'that of (+ thay N số ít/U) | those of (+ thay N số nhiều) | do so (thay cụm V) | The reason is THAT...',
      rule: 'Tránh lỗi so sánh khập khiễng (so sánh "giá nhà ở Hà Nội" với "TP.HCM" → phải là "giá nhà ở TP.HCM"). Tránh tuyệt đối cấu trúc lặp nghĩa "The reason is because...".',
      example: 'Online completion rates exceeded those of evening classes; the reason is that scheduling is flexible.',
      trap: 'Tránh: "The reason is because..." → Đúng: "The reason is that..."'
    }
  ];
  moreCards.forEach((c) => {
    if (!window.LexiApp.GRAMMAR_CHEATSHEET.some((x) => x.id === c.id)) {
      window.LexiApp.GRAMMAR_CHEATSHEET.push(c);
    }
  });

  // Dedicated Structural Drills: Error Spotting (15) + Sentence Transformation (15)
  window.LexiApp.GRAMMAR_DRILLS = {
    errorCorrection: [
      {
        id: 'ec-1-1', stageLevel: 1, category: 'grammar', topic: 'Tìm lỗi sai · Mạo từ & To Be',
        prompt: 'Tìm phần CHỨA LỖI SAI: "She [A] is [B] an university student who [C] studies English [D] every morning."',
        options: ['[A] is', '[B] an university', '[C] studies English', '[D] every morning'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: Chủ ngữ "She" đi với "is" hoàn toàn chuẩn.',
          'CHỨA LỖI SAI → Sửa thành "a university". Dù viết chữ "u" nhưng phát âm /ˌjuː.../ bắt đầu bằng âm phụ âm /j/ nên dùng "a".',
          'Đúng ngữ pháp: Đại từ "who" thay cho "student" (số ít) nên chia "studies" đúng.',
          'Đúng ngữ pháp: Trạng từ chỉ tần suất "every morning" đặt cuối câu chuẩn xác.'
        ],
        ruleSummary: 'Chọn a/an theo âm đầu khi phát âm, không theo chữ cái viết.',
        ieltsTip: 'Luyện soi lỗi theo cụm giúp bạn tự soát bài Writing nhanh gấp đôi.'
      },
      {
        id: 'ec-1-2', stageLevel: 1, category: 'grammar', topic: 'Tìm lỗi sai · Trạng từ tần suất',
        prompt: 'Tìm phần CHỨA LỖI SAI: "My brother [A] always is [B] punctual for [C] his English lessons [D] at 7 a.m."',
        options: ['[A] always is', '[B] punctual for', '[C] his English lessons', '[D] at 7 a.m.'],
        correctIndex: 0,
        optionExplanations: [
          'CHỨA LỖI SAI → Sửa thành "is always". Trạng từ tần suất phải đứng SAU động từ To Be.',
          'Đúng ngữ pháp: "punctual for" (đúng giờ cho buổi học) dùng chuẩn.',
          'Đúng ngữ pháp: Cụm danh từ sở hữu chính xác.',
          'Đúng ngữ pháp: Giờ chính xác dùng giới từ "at".'
        ],
        ruleSummary: 'Sau To Be, trước động từ thường: is always / always comes.',
        ieltsTip: 'Soi kỹ vị trí trạng từ khi luyện Speaking Part 1.'
      },
      {
        id: 'ec-1-3', stageLevel: 1, category: 'grammar', topic: 'Tìm lỗi sai · Danh từ không đếm được',
        prompt: 'Tìm phần CHỨA LỖI SAI: "Could you [A] give me [B] some useful [C] informations about [D] the course?"',
        options: ['[A] give me', '[B] some useful', '[C] informations about', '[D] the course'],
        correctIndex: 2,
        optionExplanations: [
          'Đúng ngữ pháp: "give me" (give + O gián tiếp + O trực tiếp) hoàn toàn đúng.',
          'Đúng ngữ pháp: "some useful" đi được với danh từ không đếm được.',
          'CHỨA LỖI SAI → Sửa thành "information about". "information" là danh từ không đếm được nên tuyệt đối không thêm "-s".',
          'Đúng ngữ pháp: "the course" xác định khóa học cụ thể.'
        ],
        ruleSummary: 'Không thêm -s vào: information, advice, equipment, furniture, news, homework, traffic.',
        ieltsTip: 'Lỗi "informations" rất hay làm mất điểm Accuracy trong Writing Task 1 & 2.'
      },
      {
        id: 'ec-2-1', stageLevel: 2, category: 'grammar', topic: 'Tìm lỗi sai · HTHT vs QKĐ',
        prompt: 'Tìm phần CHỨA LỖI SAI: "Our team [A] has finished the [B] first draft of [C] the report [D] last Friday."',
        options: ['[A] has finished', '[B] first draft of', '[C] the report', '[D] last Friday'],
        correctIndex: 0,
        optionExplanations: [
          'CHỨA LỖI SAI → Sửa thành "finished". Có mốc thời gian đã đóng kín "last Friday" nên bắt buộc chia Quá khứ đơn.',
          'Đúng ngữ pháp: "first draft of" chuẩn.',
          'Đúng ngữ pháp: "the report" xác định.',
          'Đúng ngữ pháp: Cụm thời gian quá khứ rõ ràng (chính nó buộc động từ phải ở QKĐ).'
        ],
        ruleSummary: 'yesterday / last week / in 2021 / ago → luôn chia Quá khứ đơn.',
        ieltsTip: 'Thấy "last..." hoặc "in [năm cũ]" mà vẫn thấy "have/has V3" → khoanh sai ngay!'
      },
      {
        id: 'ec-2-2', stageLevel: 2, category: 'grammar', topic: 'Tìm lỗi sai · Be used to',
        prompt: 'Tìm phần CHỨA LỖI SAI: "He [A] is getting used [B] to wake up [C] early for [D] morning listening."',
        options: ['[A] is getting used', '[B] to wake up', '[C] early for', '[D] morning listening'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: "is getting used" diễn tả quá trình đang dần quen.',
          'CHỨA LỖI SAI → Sửa thành "to waking up". Sau "be/get used to", "to" là giới từ nên bắt buộc dùng V-ing.',
          'Đúng ngữ pháp: "early for" chính xác.',
          'Đúng ngữ pháp: Cụm danh từ hợp nghĩa.'
        ],
        ruleSummary: 'be/get used to + V-ing | used to + V(bare).',
        ieltsTip: 'Đề thi tiếng Anh rất thích bẫy chữ "to" trước động từ.'
      },
      {
        id: 'ec-2-3', stageLevel: 2, category: 'grammar', topic: 'Tìm lỗi sai · Câu hỏi gián tiếp',
        prompt: 'Tìm phần CHỨA LỖI SAI: "She [A] asked me [B] where did I buy [C] that useful [D] grammar book."',
        options: ['[A] asked me', '[B] where did I buy', '[C] that useful', '[D] grammar book'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: "asked me" đúng cấu trúc tường thuật câu hỏi.',
          'CHỨA LỖI SAI → Sửa thành "where I had bought" (hoặc "where I bought"). Câu hỏi gián tiếp KHÔNG đảo trợ động từ "did".',
          'Đúng ngữ pháp: "that useful" dùng đúng (phát âm useful bắt đầu /j/).',
          'Đúng ngữ pháp: Cụm danh từ chuẩn.'
        ],
        ruleSummary: 'Asked / wondered / didn\'t know + Wh- + S + V (không đảo ngữ).',
        ieltsTip: 'Không bao giờ để trợ động từ do/does/did đứng trước chủ ngữ trong mệnh đề phụ.'
      },
      {
        id: 'ec-3-1', stageLevel: 3, category: 'grammar', topic: 'Tìm lỗi sai · Although / but',
        prompt: 'Tìm phần CHỨA LỖI SAI: "[A] Although the essay [B] was demanding, [C] but she completed it [D] ahead of time."',
        options: ['[A] Although', '[B] was demanding', '[C] but she completed', '[D] ahead of time'],
        correctIndex: 2,
        optionExplanations: [
          'Đúng ngữ pháp: "Although" đi với mệnh đề "the essay was demanding".',
          'Đúng ngữ pháp: Thì quá khứ đơn phù hợp với "completed".',
          'CHỨA LỖI SAI → Bỏ chữ "but" (chỉ giữ "she completed"). Đã có "Although" tuyệt đối không dùng "but" trong cùng câu.',
          'Đúng ngữ pháp: "ahead of time" (sớm hơn hạn) là idiom chuẩn.'
        ],
        ruleSummary: 'Although S + V, S + V  (KHÔNG có "but"!).',
        ieltsTip: 'Người Việt dịch "Mặc dù... nhưng..." rất dễ dính lỗi thừa "but".'
      },
      {
        id: 'ec-3-2', stageLevel: 3, category: 'grammar', topic: 'Tìm lỗi sai · The number of',
        prompt: 'Tìm phần CHỨA LỖI SAI: "[A] The number of [B] electric vehicles [C] have risen sharply [D] since 2020."',
        options: ['[A] The number of', '[B] electric vehicles', '[C] have risen sharply', '[D] since 2020'],
        correctIndex: 2,
        optionExplanations: [
          'Đúng ngữ pháp: Cụm mở đầu hợp lệ.',
          'Đúng ngữ pháp: Sau "The number of" là danh từ đếm được số nhiều.',
          'CHỨA LỖI SAI → Sửa thành "has risen sharply". Chủ ngữ thật là "The number" (số ít).',
          'Đúng ngữ pháp: "since 2020" đi đúng với Hiện tại hoàn thành.'
        ],
        ruleSummary: 'The number of + N(pl) + V(số ít) | A number of + N(pl) + V(số nhiều).',
        ieltsTip: 'Câu kinh điển ở IELTS Writing Task 1 khi mở đoạn mô tả xu hướng!'
      },
      {
        id: 'ec-3-3', stageLevel: 3, category: 'grammar', topic: 'Tìm lỗi sai · Nội động từ bị động',
        prompt: 'Tìm phần CHỨA LỖI SAI: "According to the chart, [A] a sharp decline [B] was occurred [C] in oil prices [D] during 2022."',
        options: ['[A] a sharp decline', '[B] was occurred', '[C] in oil prices', '[D] during 2022'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: Cụm chủ ngữ hợp lệ.',
          'CHỨA LỖI SAI → Sửa thành "occurred". "occur" là nội động từ nên KHÔNG BAO GIỜ có dạng bị động.',
          'Đúng ngữ pháp: Giới từ "in" đúng (a decline in...).',
          'Đúng ngữ pháp: Cụm thời gian hợp lý.'
        ],
        ruleSummary: 'Không chia bị động cho: happen, occur, rise, fall, exist, appear, vanish.',
        ieltsTip: 'Soát nhanh mọi từ "was/were + occurred/happened/increased" trước khi nộp bài Task 1.'
      },
      {
        id: 'ec-4-1', stageLevel: 4, category: 'grammar', topic: 'Tìm lỗi sai · Comma Splice',
        prompt: 'Tìm phần CHỨA LỖI SAI: "Online courses [A] offer flexibility, [B] however, they [C] demand strong [D] self-discipline."',
        options: ['[A] offer flexibility', '[B] , however,', '[C] demand strong', '[D] self-discipline'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: "offer flexibility" chuẩn collocation.',
          'CHỨA LỖI SAI → Sửa dấu phẩy trước thành dấu chấm phẩy: "; however," (hoặc tách câu ". However,").',
          'Đúng ngữ pháp: Chủ ngữ "they" đi với "demand".',
          'Đúng ngữ pháp: "self-discipline" chuẩn.'
        ],
        ruleSummary: 'Mệnh đề 1; however/therefore/moreover, Mệnh đề 2.',
        ieltsTip: 'Diệt sạch lỗi Comma Splice để mở khóa Punctuation Band 7.5–8.5.'
      },
      {
        id: 'ec-4-2', stageLevel: 4, category: 'grammar', topic: 'Tìm lỗi sai · Song song (Parallelism)',
        prompt: 'Tìm phần CHỨA LỖI SAI: "Active study involves [A] testing yourself, [B] reviewing mistakes, and [C] to speak aloud [D] every day."',
        options: ['[A] testing yourself', '[B] reviewing mistakes', '[C] to speak aloud', '[D] every day'],
        correctIndex: 2,
        optionExplanations: [
          'Đúng ngữ pháp: Danh động từ song song đầu tiên.',
          'Đúng ngữ pháp: Danh động từ song song thứ hai.',
          'CHỨA LỖI SAI → Sửa thành "speaking aloud" để song song với "testing" và "reviewing".',
          'Đúng ngữ pháp: Trạng ngữ thời gian chuẩn.'
        ],
        ruleSummary: 'A, B, and C nối cùng chuỗi phải cùng dạng ngữ pháp.',
        ieltsTip: 'Tính song song làm câu liệt kê trong Writing Task 2 mạch lạc hơn hẳn.'
      },
      {
        id: 'ec-4-3', stageLevel: 4, category: 'grammar', topic: 'Tìm lỗi sai · Đảo ngữ Not only',
        prompt: 'Tìm phần CHỨA LỖI SAI: "Not only [A] public transit reduces [B] emissions, but [C] it also lowers [D] commuting costs."',
        options: ['[A] public transit reduces', '[B] emissions, but', '[C] it also lowers', '[D] commuting costs'],
        correctIndex: 0,
        optionExplanations: [
          'CHỨA LỖI SAI → Sửa thành "does public transit reduce". Sau "Not only" đầu câu bắt buộc phải đảo trợ động từ.',
          'Đúng ngữ pháp: Liên kết "but ... also" chính xác.',
          'Đúng ngữ pháp: Vế thứ hai giữ trật tự khẳng định bình thường.',
          'Đúng ngữ pháp: Collocation chuẩn.'
        ],
        ruleSummary: 'Not only + aux + S + V, but S + also + V.',
        ieltsTip: 'Đừng quên đảo trợ động từ ngay vế ĐẦU khi đưa "Not only" ra đầu câu!'
      },
      {
        id: 'ec-5-1', stageLevel: 5, category: 'grammar', topic: 'Tìm lỗi sai · Albeit + S + V',
        prompt: 'Tìm phần CHỨA LỖI SAI: "The city achieved [A] noticeable progress, [B] albeit the budget [C] remained quite [D] limited."',
        options: ['[A] noticeable progress', '[B] albeit the budget', '[C] remained quite', '[D] limited'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: Collocation chuẩn.',
          'CHỨA LỖI SAI → Đổi "albeit" thành "although" (hoặc rút gọn thành "albeit on a limited budget"). "albeit" KHÔNG đi trực tiếp với mệnh đề đầy đủ S + V.',
          'Đúng ngữ pháp: Linking verb + Adv + Adj chuẩn.',
          'Đúng ngữ pháp: Tính từ đúng.'
        ],
        ruleSummary: 'albeit + Adj / Adv / Cụm giới từ (KHÔNG + S + V).',
        ieltsTip: 'Sai dùng "albeit" với S + V là lỗi C2 rất dễ bị giám khảo Band 8.5 trừ điểm.'
      },
      {
        id: 'ec-5-2', stageLevel: 5, category: 'grammar', topic: 'Tìm lỗi sai · Subjunctive',
        prompt: 'Tìm phần CHỨA LỖI SAI: "It is [A] imperative that [B] the ministry publishes [C] transparent metrics [D] each quarter."',
        options: ['[A] imperative that', '[B] the ministry publishes', '[C] transparent metrics', '[D] each quarter'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: Cụm mở thức giả định chuẩn C2.',
          'CHỨA LỖI SAI → Sửa "publishes" thành "publish" (nguyên thể không chia "-es").',
          'Đúng ngữ pháp: Collocation học thuật chuẩn.',
          'Đúng ngữ pháp: "each quarter" đúng.'
        ],
        ruleSummary: 'It is imperative / vital / essential that + S + V(bare).',
        ieltsTip: 'Kiểm tra bỏ "-s/-es" ở động từ trong mệnh đề giả định "that".'
      },
      {
        id: 'ec-5-3', stageLevel: 5, category: 'grammar', topic: 'Tìm lỗi sai · The reason is because',
        prompt: 'Tìm phần CHỨA LỖI SAI: "The main [A] reason scores plateau [B] is because learners [C] avoid revisiting [D] past errors."',
        options: ['[A] reason scores plateau', '[B] is because learners', '[C] avoid revisiting', '[D] past errors'],
        correctIndex: 1,
        optionExplanations: [
          'Đúng ngữ pháp: "reason (why) scores plateau" hoàn toàn đúng.',
          'CHỨA LỖI SAI → Sửa thành "is that learners". Tránh lặp nghĩa giữa "reason" và "because".',
          'Đúng ngữ pháp: "avoid + V-ing" đúng.',
          'Đúng ngữ pháp: Collocation chuẩn.'
        ],
        ruleSummary: 'The reason ... is THAT + S + V (không viết "is because").',
        ieltsTip: 'Sửa được lỗi tinh vi này giúp bài viết đạt độ gọn gàng chuẩn Band 8.5.'
      }
    ],

    sentenceTransform: [
      {
        id: 'st-1-1', stageLevel: 1, category: 'grammar', topic: 'Chuyển đổi · Câu hỏi Wh-',
        prompt: 'Chuyển câu thành câu hỏi đúng cho phần trong ngoặc kép: "Linh studies English [in the library]."',
        options: [
          'Where Linh studies English?',
          'Where does Linh study English?',
          'Where does Linh studies English?',
          'Where is Linh study English?'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Thiếu trợ động từ "does".',
          'Đúng: Wh- + does + S + V(bare) → "Where does Linh study English?"',
          'Sai: Không chia đôi "-s" ở "studies" khi đã có "does".',
          'Sai: Không dùng "is" với động từ thường nguyên thể "study".'
        ],
        ruleSummary: 'Wh- + do/does/did + S + V(nguyên thể)?',
        ieltsTip: 'Trật tự câu hỏi chính xác là nền tảng cho giao tiếp thực tế.'
      },
      {
        id: 'st-1-2', stageLevel: 1, category: 'grammar', topic: 'Chuyển đổi · There are vs Have',
        prompt: 'Chọn câu diễn đạt tự nhiên & đúng ngữ pháp cho: "Ở khu tôi có ba công viên xanh."',
        options: [
          'In my area have three green parks.',
          'My area is three green parks.',
          'There are three green parks in my area.',
          'There is three green parks in my area.'
        ],
        correctIndex: 2,
        optionExplanations: [
          'Sai: Không dịch "có" ở đầu câu bằng "have".',
          'Sai: "area is parks" sai nghĩa hoàn toàn.',
          'Đúng: Danh từ số nhiều "three green parks" → "There are".',
          'Sai: Phải dùng "There are" cho số nhiều.'
        ],
        ruleSummary: 'There are + danh từ đếm được số nhiều + cụm nơi chốn.',
        ieltsTip: 'Câu mở đầu cực sạch cho IELTS Speaking Part 1 chủ đề Hometown!'
      },
      {
        id: 'st-1-3', stageLevel: 1, category: 'grammar', topic: 'Chuyển đổi · Phủ định Quá khứ đơn',
        prompt: 'Viết lại câu sang thể phủ định: "He attended the morning workshop yesterday."',
        options: [
          'He didn\'t attended the morning workshop yesterday.',
          'He wasn\'t attend the morning workshop yesterday.',
          'He didn\'t attend the morning workshop yesterday.',
          'He doesn\'t attend the morning workshop yesterday.'
        ],
        correctIndex: 2,
        optionExplanations: [
          'Sai: Đã dùng "didn\'t" thì động từ phải về nguyên thể "attend".',
          'Sai: Không dùng "wasn\'t" trước động từ thường nguyên thể.',
          'Đúng: S + didn\'t + V(bare) giữ đúng thì quá khứ.',
          'Sai: "doesn\'t" là hiện tại đơn, trái với "yesterday".'
        ],
        ruleSummary: 'Phủ định QKĐ: S + didn\'t + V(nguyên thể).',
        ieltsTip: 'Luôn trả động từ về dạng gốc sau trợ động từ didn\'t.'
      },
      {
        id: 'st-2-1', stageLevel: 2, category: 'grammar', topic: 'Chuyển đổi · QKĐ ↔ HTHT',
        prompt: 'Chọn câu đồng nghĩa đúng với: "I started keeping a study journal six months ago."',
        options: [
          'I keep a study journal since six months.',
          'I have kept a study journal for six months.',
          'I have kept a study journal since six months.',
          'I kept a study journal for six months now.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Sai cả thì ("keep") lẫn giới từ ("since" không đi với khoảng thời gian).',
          'Đúng: "started ... ago" chuyển thành Hiện tại hoàn thành + "for + khoảng thời gian".',
          'Sai: "six months" là khoảng thời gian nên phải dùng "for", không dùng "since".',
          'Sai: Thiếu "have" trong thì HTHT với "now".'
        ],
        ruleSummary: 'started V-ing X ago = have/has + V3 + for X.',
        ieltsTip: 'Giúp paraphrasing linh hoạt khi nói về hành trình học trong Speaking.'
      },
      {
        id: 'st-2-2', stageLevel: 2, category: 'grammar', topic: 'Chuyển đổi · Used to',
        prompt: 'Chọn câu đúng nghĩa: "In the past, she translated every sentence, but she doesn\'t now."',
        options: [
          'She is used to translate every sentence.',
          'She used to translate every sentence.',
          'She used to translating every sentence.',
          'She gets used to translate every sentence.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Sai cả nghĩa lẫn cấu trúc ("is used to" phải đi với V-ing).',
          'Đúng: "used to + V(bare)" diễn tả thói quen trong quá khứ nay đã chấm dứt.',
          'Sai: Sau "used to" (quá khứ, không có To Be) không dùng V-ing.',
          'Sai: Sai cấu trúc và sai nghĩa quá khứ.'
        ],
        ruleSummary: 'used to + V = từng làm trước đây (giờ thôi rồi).',
        ieltsTip: 'Dùng "I used to..., but now I..." là công thức trả lời cực hay cho Speaking Part 1.'
      },
      {
        id: 'st-2-3', stageLevel: 2, category: 'grammar', topic: 'Chuyển đổi · Reported Speech',
        prompt: 'Chuyển sang câu tường thuật: Tom said to me, "I will finish the test tomorrow."',
        options: [
          'Tom said me that he would finish the test the next day.',
          'Tom told me that he would finish the test the next day.',
          'Tom told that he will finish the test tomorrow.',
          'Tom told me that he finished the test the next day.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: "said" không đi trực tiếp với tân ngữ "me" (phải là "said to me" hoặc "told me").',
          'Đúng: Đổi "said to me" → "told me", lùi "will" → "would", đổi "tomorrow" → "the next day".',
          'Sai: "told" thiếu tân ngữ người và chưa lùi thì/đổi trạng từ.',
          'Sai: Sai lùi thì ("will" phải lùi thành "would", không phải quá khứ đơn).'
        ],
        ruleSummary: 'tell + O + that + S + would + V ... the next day.',
        ieltsTip: 'Chú ý đủ 3 bước tường thuật: đổi đại từ, lùi thì, đổi trạng từ thời gian.'
      },
      {
        id: 'st-3-1', stageLevel: 3, category: 'grammar', topic: 'Chuyển đổi · Although → Despite',
        prompt: 'Viết lại câu dùng "Despite": "Although the chart was complex, she summarised it clearly."',
        options: [
          'Despite of the complex chart, she summarised it clearly.',
          'Despite the chart was complex, she summarised it clearly.',
          'Despite the complexity of the chart, she summarised it clearly.',
          'Despite the complex chart, but she summarised it clearly.'
        ],
        correctIndex: 2,
        optionExplanations: [
          'Sai: Không tồn tại cụm "Despite of".',
          'Sai: "Despite" không đi với mệnh đề (S + V).',
          'Đúng: Danh từ hóa thành "the complexity of the chart" đứng ngay sau "Despite" (chuẩn học thuật C1!).',
          'Sai: Thừa liên từ "but".'
        ],
        ruleSummary: 'Although + S + Adj → Despite + the + Danh từ (hoặc the fact that S + V).',
        ieltsTip: 'Biến đổi tính từ thành danh từ (complex → complexity) giúp tăng mạnh điểm Lexical & GRA.'
      },
      {
        id: 'st-3-2', stageLevel: 3, category: 'grammar', topic: 'Chuyển đổi · Bị động kép',
        prompt: 'Viết lại câu dùng bị động kép: "People widely believe that sleep strengthens memory."',
        options: [
          'Sleep is widely believe to strengthen memory.',
          'Sleep is widely believed to strengthen memory.',
          'It is widely believed sleep strengthens memory.',
          'Sleep widely believes to strengthen memory.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Thiếu đuôi "-ed" ở động từ bị động "believed".',
          'Đúng: "S + is widely believed + to V" là dạng bị động kép chuẩn xác.',
          'Sai: Thiếu "that" sau "It is widely believed".',
          'Sai: Sai chủ động — giấc ngủ không tự "tin".'
        ],
        ruleSummary: 'S + is/are + widely believed/said + to V.',
        ieltsTip: 'Mở đoạn thân bài bằng cấu trúc này làm văn phong khách quan hơn hẳn.'
      },
      {
        id: 'st-3-3', stageLevel: 3, category: 'grammar', topic: 'Chuyển đổi · Điều kiện loại 3',
        prompt: 'Chọn câu diễn đạt đúng tình huống: "He didn\'t review his mistakes, so he failed the test."',
        options: [
          'If he reviewed his mistakes, he would pass the test.',
          'If he had reviewed his mistakes, he would have passed the test.',
          'If he had reviewed his mistakes, he would pass the test.',
          'If he would have reviewed his mistakes, he had passed.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Đây là điều kiện loại 2 (giả định hiện tại), không khớp với sự kiện quá khứ "didn\'t review".',
          'Đúng: Điều kiện loại 3 (giả định trái quá khứ): If + had V3, would have V3.',
          'Sai: "would pass" là kết quả hiện tại (Mixed), không khớp với "failed the test" trong quá khứ.',
          'Sai: Không dùng "would have" trong mệnh đề If.'
        ],
        ruleSummary: 'Thực tế quá khứ → đổi dấu phủ định/khẳng định + lùi thành If had V3, would have V3.',
        ieltsTip: 'Mẹo nhanh: quá khứ không có thật → cả hai vế đều mang "had V3" và "would have V3".'
      },
      {
        id: 'st-4-1', stageLevel: 4, category: 'grammar', topic: 'Chuyển đổi · Đảo ngữ Only by',
        prompt: 'Viết lại câu nhấn mạnh bắt đầu bằng "Only by": "Learners can master Band 8.0 only by practicing consistently."',
        options: [
          'Only by practicing consistently learners can master Band 8.0.',
          'Only by practicing consistently can learners master Band 8.0.',
          'Only by practice consistently can learners mastering Band 8.0.',
          'Only by practicing consistently do learners can master Band 8.0.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Thiếu đảo trợ động từ "can" lên trước chủ ngữ "learners".',
          'Đúng: "Only by + V-ing + can + S + V(bare)".',
          'Sai: Sai cả "by practice" lẫn "can learners mastering".',
          'Sai: Không thêm "do" khi đã có modal verb "can".'
        ],
        ruleSummary: 'Only by + V-ing + modal/aux + S + V(bare).',
        ieltsTip: 'Câu kết bài hoàn hảo cho IELTS Writing Task 2!'
      },
      {
        id: 'st-4-2', stageLevel: 4, category: 'grammar', topic: 'Chuyển đổi · Rút gọn mệnh đề quan hệ',
        prompt: 'Rút gọn câu: "The policies that were enacted in 2022 reduced air pollution."',
        options: [
          'The policies enacting in 2022 reduced air pollution.',
          'The policies enacted in 2022 reduced air pollution.',
          'The policies to enact in 2022 reduced air pollution.',
          'The policies were enacted in 2022 reduced air pollution.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: "enacting" là chủ động — chính sách không tự ban hành mình.',
          'Đúng: Bỏ "that were" ở mệnh đề bị động → giữ lại V3/ed "enacted".',
          'Sai: "to enact" không đúng thì quá khứ 2022 và sai thể bị động.',
          'Sai: Thiếu đại từ quan hệ "that/which" khiến câu có 2 động từ chính ("were enacted" và "reduced").'
        ],
        ruleSummary: 'which/that + be + V3 → rút gọn còn V3.',
        ieltsTip: 'Giúp giảm mật độ từ "which/that" lặp lại trong bài viết dài.'
      },
      {
        id: 'st-4-3', stageLevel: 4, category: 'grammar', topic: 'Chuyển đổi · Đảo ngữ điều kiện Should',
        prompt: 'Viết lại câu bỏ "If": "If the government delays reform, costs will escalate."',
        options: [
          'Should the government delays reform, costs will escalate.',
          'Should the government delay reform, costs will escalate.',
          'Were the government to delay reform, costs will escalate.',
          'Had the government delayed reform, costs will escalate.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Sau "Should + S", động từ phải ở nguyên thể không thêm "-s" ("delay").',
          'Đúng: Đảo ngữ loại 1 chuẩn: "Should + S + V(bare), S + will + V".',
          'Sai: "Were... to" là loại 2, phải đi với "would escalate", không đi với "will escalate".',
          'Sai: "Had... V3" là loại 3, không đi với "will escalate".'
        ],
        ruleSummary: 'If + S + V(HTĐ), ... = Should + S + V(bare), ...',
        ieltsTip: 'Kiểm tra bỏ "-s" sau chủ ngữ số ít khi đảo "Should"!'
      },
      {
        id: 'st-5-1', stageLevel: 5, category: 'grammar', topic: 'Nâng cấp Band 8.5 · Nominalisation',
        prompt: 'Nâng cấp câu sau lên văn phong học thuật Band 8.5: "Because people use smartphones more and more, they focus less deeply."',
        options: [
          'Because smartphones are used more, people don\'t focus deeply.',
          'The growing proliferation of smartphones has eroded sustained focus.',
          'Smartphones are growing, so focus is bad.',
          'People using smartphones more and more makes bad focus.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Vẫn ở mức Band 6.0, chưa danh từ hóa hay nâng cấp từ vựng.',
          'Đúng: Danh từ hóa mượt ("The growing proliferation of smartphones") + động từ C2 ("eroded") + cụm danh từ học thuật ("sustained focus").',
          'Sai: Từ vựng quá sơ cấp ("bad").',
          'Sai: Câu vụng về, thiếu tính học thuật.'
        ],
        ruleSummary: 'Danh từ hóa (Nominalisation) biến mệnh đề động từ dài thành cụm danh từ cô đọng.',
        ieltsTip: 'Đây là bước nhảy trực tiếp từ Band 6.5 lên 8.0–8.5 Task 2.'
      },
      {
        id: 'st-5-2', stageLevel: 5, category: 'grammar', topic: 'Nâng cấp Band 8.5 · Đảo tính từ nhượng bộ',
        prompt: 'Viết lại câu theo cấu trúc nhượng bộ C2: "Although this reform is difficult, it remains necessary."',
        options: [
          'Difficult although this reform is, it remains necessary.',
          'Difficult though this reform is, it remains necessary.',
          'Though difficult is this reform, it remains necessary.',
          'Difficult despite this reform is, it remains necessary.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: KHÔNG được dùng "although" trong mẫu đảo tính từ lên trước.',
          'Đúng: "Adj + though/as + S + V" chuẩn xác ở trình độ C2.',
          'Sai: Không đảo "is" lên trước "this reform".',
          'Sai: "despite" không dùng trong cấu trúc này.'
        ],
        ruleSummary: 'Adj / Adv + though / as + S + V, S + V.',
        ieltsTip: 'Tuyệt vời để mở câu phản biện tinh tế.'
      },
      {
        id: 'st-5-3', stageLevel: 5, category: 'grammar', topic: 'Nâng cấp Band 8.5 · So sánh bằng those of',
        prompt: 'Chọn câu sửa đúng lỗi so sánh khập khiễng: "The study habits of Band 8.0 learners differ from Band 5.0 learners."',
        options: [
          'The study habits of Band 8.0 learners differ from that of Band 5.0 learners.',
          'The study habits of Band 8.0 learners differ from those of Band 5.0 learners.',
          'The study habits of Band 8.0 learners differ from which of Band 5.0 learners.',
          'The study habits of Band 8.0 learners differ with Band 5.0 learners.'
        ],
        correctIndex: 1,
        optionExplanations: [
          'Sai: "study habits" là số nhiều nên không dùng "that of".',
          'Đúng: "those of" thay cho danh từ số nhiều "the study habits" — so sánh đúng hạng!',
          'Sai: "which of" không dùng thay thế danh từ kiểu này.',
          'Sai: Vừa sai giới từ ("differ from", không phải "with") vừa so sánh khập khiễng.'
        ],
        ruleSummary: 'habits (số nhiều) → those of | habit (số ít) → that of.',
        ieltsTip: 'Lỗi so sánh thiếu "that of / those of" là tiêu chí phân biệt Band 7.0 và 8.5.'
      }
    ]
  };
})();
