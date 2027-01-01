window.LexiApp = window.LexiApp || {};

// Phase 1: FOUNDATION (A0 -> A1) prepended safely before existing Stages 1-5 (renamed Phases 2-6).
// Existing Stage IDs (1..5), chapter IDs (ch1-1..ch5-4), and test IDs (test-stage-1..5) remain UNCHANGED
// so all prior learner progress in localStorage is 100% preserved.
(function () {
  if (!window.LexiApp.CURRICULUM || !Array.isArray(window.LexiApp.CURRICULUM.stages)) return;
  const stages = window.LexiApp.CURRICULUM.stages;

  // Rename existing Stages 1..5 -> Phase 2..Phase 6 without mutating IDs
  const phaseMeta = {
    1: { code: 'Phase 2', cefr: 'A1 → A2', bandRange: 'Band 2.5–4.0', title: 'Elementary — Nền tảng câu, thì cơ bản & giao tiếp hàng ngày' },
    2: { code: 'Phase 3', cefr: 'A2 → B1', bandRange: 'Band 4.0–5.5', title: 'Pre-Intermediate — 12 thì, Bị động, Điều kiện & Academic cơ bản' },
    3: { code: 'Phase 4', cefr: 'B1 → B2', bandRange: 'Band 5.5–6.5', title: 'Intermediate — Câu phức, Paraphrase & nhập môn IELTS 4 kỹ năng' },
    4: { code: 'Phase 5', cefr: 'B2 → C1', bandRange: 'Band 6.5–7.5', title: 'Upper-Intermediate — Lập luận học thuật & Luyện Band 7.0–7.5' },
    5: { code: 'Phase 6', cefr: 'C1 → IELTS 8.0+', bandRange: 'Band 7.5–8.5+', title: 'Advanced Mastery — Từ vựng sắc thái, Phản biện & Full Mock 8.0+' }
  };
  stages.forEach((s) => {
    if (phaseMeta[s.id]) {
      s.code = phaseMeta[s.id].code;
      s.cefr = phaseMeta[s.id].cefr;
      s.bandRange = phaseMeta[s.id].bandRange;
      s.exitGoal = `Hoàn thành toàn bộ bài học trong ${s.code} và đạt ≥ 75% bài kiểm tra cuối giai đoạn.`;
    }
  });

  if (stages.some((s) => s.id === 0)) return;

  const phase1 = {
    id: 0,
    code: 'Phase 1',
    cefr: 'A0 → A1',
    bandRange: 'Band 0.0–2.5',
    title: 'Foundation — Mất gốc từ con số 0 (Bảng chữ cái, IPA, To Be & Câu cơ bản)',
    description: 'Khởi động nhẹ nhàng cho người mất gốc hoàn toàn: phát âm chuẩn 44 âm IPA, đại từ nhân xưng, động từ To Be, Present Simple/Continuous cơ bản và tự giới thiệu bản thân.',
    exitGoal: 'Đọc đúng phiên âm IPA cơ bản, tự đặt được 10 câu giới thiệu bản thân và đạt ≥ 75% bài kiểm tra cuối Phase 1.',
    chapters: [
      {
        id: 'ch0-1',
        code: 'P1.1',
        title: 'Bảng chữ cái, 44 âm IPA & Trọng âm từ cơ bản',
        estimatedMins: 25,
        grammar: [
          {
            title: '1. Bảng chữ cái & 44 âm IPA (20 nguyên âm + 24 phụ âm)',
            formula: '26 chữ cái (5 nguyên âm: A, E, I, O, U) → 44 âm IPA (12 đơn + 8 đôi + 24 phụ âm)',
            explanation: 'Tiếng Anh KHÔNG đọc giống cách viết như tiếng Việt. Học bảng IPA ngay từ A0 giúp bạn tự tra từ điển và phát âm đúng mọi từ mới mà không phải đoán mò.',
            examples: [
              { en: 'sheep /ʃiːp/ (con cừu) ≠ ship /ʃɪp/ (con tàu)', vi: 'Nguyên âm dài /iː/ (cười rộng, kéo dài) khác hoàn toàn nguyên âm ngắn /ɪ/ (thả lỏng, nhanh).' },
              { en: 'three /θriː/ (số 3) ≠ tree /triː/ (cái cây)', vi: 'Âm /θ/ đặt nhẹ đầu lưỡi giữa hai răng và thổi hơi — KHÔNG đọc thành "tờ".' }
            ]
          },
          {
            title: '2. Quy tắc trọng âm từ 2 âm tiết (Cốt lõi A0→A1)',
            formula: 'Danh từ / Tính từ 2 âm tiết → nhấn âm 1 | Động từ 2 âm tiết → nhấn âm 2',
            explanation: 'Mỗi từ tiếng Anh nhiều hơn 1 âm tiết luôn có một âm nhấn mạnh (ký hiệu dấu ˈ trước âm đó trong IPA). Sai trọng âm khiến người bản xứ rất khó nghe ra từ.',
            examples: [
              { en: 'PREsent (n: món quà) vs preSENT (v: trình bày)', vi: 'Cùng mặt chữ nhưng đổi trọng âm sẽ đổi từ loại và nghĩa!' },
              { en: 'TAble /ˈteɪ.bəl/, HAPpy /ˈhæp.i/, beGIN /bɪˈɡɪn/', vi: 'Ghi nhớ đọc to rõ phần in hoa, hạ thấp âm còn lại.' }
            ]
          },
          {
            title: '3. Âm cuối (Ending Sounds) — Lỗi lớn nhất của người Việt',
            formula: 'Đừng bao giờ nuốt âm /s/, /z/, /t/, /d/, /k/, /f/, /v/ cuối từ!',
            explanation: 'Tiếng Việt không có phụ âm bật hơi ở cuối từ, nên người mới học hay bỏ mất đuôi -s, -ed, -t, -k. Trong IELTS Listening & Speaking, âm cuối quyết định số ít/nhiều, thì quá khứ và nghĩa từ.',
            examples: [
              { en: 'ice /aɪs/ vs eye /aɪ/ vs eyes /aɪz/', vi: 'Chỉ khác âm cuối nhưng là 3 từ hoàn toàn khác nhau!' },
              { en: 'like /laɪk/ · work /wɜːk/ · student /ˈstjuː.dənt/', vi: 'Tập bật nhẹ âm cuối để nghe và nói chuẩn ngay từ ngày đầu.' }
            ]
          }
        ],
        vocab: [
          { word: 'alphabet', ipa: '/ˈæl.fə.bet/', pos: 'n', meaning: 'bảng chữ cái', example: 'There are twenty-six letters in the English alphabet.', exampleVi: 'Có 26 chữ cái trong bảng chữ cái tiếng Anh.' },
          { word: 'vowel', ipa: '/ˈvaʊ.əl/', pos: 'n', meaning: 'nguyên âm', example: 'A, E, I, O, and U are basic vowels.', exampleVi: 'A, E, I, O và U là các nguyên âm cơ bản.' },
          { word: 'consonant', ipa: '/ˈkɒn.sə.nənt/', pos: 'n', meaning: 'phụ âm', example: 'Pay attention to the final consonant sound.', exampleVi: 'Hãy chú ý đến âm phụ âm cuối.' },
          { word: 'stress', ipa: '/stres/', pos: 'n', meaning: 'trọng âm (hoặc căng thẳng)', example: 'Put the stress on the first syllable.', exampleVi: 'Đặt trọng âm vào âm tiết đầu tiên.' },
          { word: 'syllable', ipa: '/ˈsɪl.ə.bəl/', pos: 'n', meaning: 'âm tiết', example: '"Table" has two syllables.', exampleVi: 'Từ "Table" có hai âm tiết.' },
          { word: 'pronounce', ipa: '/prəˈnaʊns/', pos: 'v', meaning: 'phát âm', example: 'How do you pronounce this word?', exampleVi: 'Bạn phát âm từ này thế nào?' },
          { word: 'spelling', ipa: '/ˈspel.ɪŋ/', pos: 'n', meaning: 'chính tả', example: 'Check your spelling carefully in IELTS Listening.', exampleVi: 'Kiểm tra chính tả cẩn thận trong bài nghe IELTS.' },
          { word: 'sound', ipa: '/saʊnd/', pos: 'n', meaning: 'âm thanh', example: 'Practice this sound every morning.', exampleVi: 'Luyện âm này mỗi buổi sáng.' },
          { word: 'dictionary', ipa: '/ˈdɪk.ʃən.ər.i/', pos: 'n', meaning: 'từ điển', example: 'Always check the IPA in a dictionary.', exampleVi: 'Luôn xem phiên âm IPA trong từ điển.' },
          { word: 'repeat', ipa: '/rɪˈpiːt/', pos: 'v', meaning: 'lặp lại', example: 'Listen and repeat after the speaker.', exampleVi: 'Nghe và lặp lại theo người nói.' }
        ],
        quiz: [
          {
            id: 'q0-1-1', category: 'vocab', topic: 'IPA · Nguyên âm',
            prompt: 'Cặp từ nào phân biệt nhau bằng nguyên âm dài /iː/ và nguyên âm ngắn /ɪ/?',
            options: ['cat / cut', 'sheep / ship', 'pen / pan', 'dog / dig'], correctIndex: 1,
            optionExplanations: [
              'Sai: cat /æ/ vs cut /ʌ/.',
              'Đúng: sheep /ʃiːp/ (dài) vs ship /ʃɪp/ (ngắn) là cặp minimal pair kinh điển nhất.',
              'Sai: pen /e/ vs pan /æ/.',
              'Sai: dog /ɒ/ vs dig /ɪ/.'
            ],
            ruleSummary: 'Dấu hai chấm (ː) trong IPA biểu thị nguyên âm kéo dài.',
            ieltsTip: 'Luyện phân biệt cặp âm giúp tránh nghe nhầm trong IELTS Section 1.', stageLevel: 1
          },
          {
            id: 'q0-1-2', category: 'vocab', topic: 'Trọng âm 2 âm tiết',
            prompt: 'Khi dùng làm ĐỘNG TỪ ("trình bày"), từ "present" nhấn trọng âm ở đâu?',
            options: ['Âm 1: /ˈprez.ənt/', 'Âm 2: /prɪˈzent/', 'Không có trọng âm', 'Nhấn cả 2 âm'], correctIndex: 1,
            optionExplanations: [
              'Sai: nhấn âm 1 là danh từ (món quà) hoặc tính từ (hiện tại).',
              'Đúng: động từ 2 âm tiết thường nhấn âm 2 → preSENT.',
              'Sai: mọi từ >= 2 âm tiết đều có trọng âm.',
              'Sai: chỉ có 1 trọng âm chính.'
            ],
            ruleSummary: 'Quy tắc phổ biến: Danh/Tính 2 âm tiết nhấn âm 1; Động 2 âm tiết nhấn âm 2.',
            ieltsTip: 'Áp dụng tương tự cho record, export, permit, increase.', stageLevel: 1
          },
          {
            id: 'q0-1-3', category: 'vocab', topic: 'Phụ âm /θ/',
            prompt: 'Từ nào sau đây bắt đầu bằng âm /θ/ (đặt lưỡi giữa hai răng, thổi hơi)?',
            options: ['tree', 'think', 'drink', 'time'], correctIndex: 1,
            optionExplanations: [
              'Sai: bắt đầu bằng /t/.',
              'Đúng: "think" /θɪŋk/ bắt đầu bằng âm th không rung /θ/.',
              'Sai: bắt đầu bằng /d/.',
              'Sai: bắt đầu bằng /t/.'
            ],
            ruleSummary: 'Chữ "th" trong tiếng Anh đọc là /θ/ (think, three, thank) hoặc /ð/ (this, that, they).',
            ieltsTip: 'Không bao giờ đọc "think" thành "tinh" trong Speaking.', stageLevel: 1
          },
          {
            id: 'q0-1-4', category: 'vocab', topic: 'Bảng chữ cái',
            prompt: 'Trong bảng chữ cái tiếng Anh, 5 chữ cái nguyên âm cơ bản là gì?',
            options: ['A, B, C, D, E', 'A, E, I, O, U', 'B, C, D, F, G', 'E, I, O, U, Y'], correctIndex: 1,
            optionExplanations: [
              'Sai: B, C, D là phụ âm.',
              'Đúng: 5 nguyên âm chữ cái kinh điển là A, E, I, O, U.',
              'Sai: Toàn bộ là phụ âm.',
              'Sai: Thiếu chữ A và Y là bán nguyên âm.'
            ],
            ruleSummary: 'Mẹo nhớ nhanh: "UỂ OẢI" (U-E-O-A-I).',
            ieltsTip: 'Mẹo này giúp dùng đúng mạo từ "an" trước âm nguyên âm.', stageLevel: 1
          },
          {
            id: 'q0-1-5', category: 'vocab', topic: 'Ending Sounds',
            prompt: 'Nếu bạn bỏ mất âm cuối /s/ khi nói từ "price" /praɪs/, người nghe dễ nhầm thành từ gì?',
            options: ['prize', 'rice', 'pry', 'pie'], correctIndex: 2,
            optionExplanations: [
              'Sai: prize có âm cuối /z/.',
              'Sai: rice mất âm đầu /p/, không phải âm cuối.',
              'Đúng: mất /s/ chỉ còn /praɪ/ → "pry" (hoặc nghe không rõ nghĩa).',
              'Sai: pie là /paɪ/.'
            ],
            ruleSummary: 'Luôn phát âm nhẹ và rõ phụ âm cuối của mỗi từ.',
            ieltsTip: 'Trong bài nghe chính tả (Spelling), âm cuối /s/ quyết định đúng số nhiều.', stageLevel: 1
          },
          {
            id: 'q0-1-6', category: 'vocab', topic: 'Khái niệm IPA',
            prompt: 'Ký hiệu nào trong phiên âm IPA cho biết âm tiết ngay sau nó là TRỌNG ÂM CHÍNH?',
            options: ['Dấu phẩy dưới (ˌ)', 'Dấu phẩy trên (ˈ)', 'Dấu hai chấm (ː)', 'Dấu gạch chéo (/)'], correctIndex: 1,
            optionExplanations: [
              'Sai: (ˌ) là trọng âm phụ.',
              'Đúng: dấu (ˈ) đặt NGAY TRƯỚC âm tiết được nhấn mạnh nhất.',
              'Sai: (ː) kéo dài nguyên âm.',
              'Sai: (/) bao quanh toàn bộ chuỗi phiên âm.'
            ],
            ruleSummary: 'Đọc từ điển: nhìn dấu (ˈ) trước khi đọc to từ.',
            ieltsTip: 'Chỉnh trọng âm đúng tăng ngay điểm Pronunciation trong Speaking.', stageLevel: 1
          }
        ]
      },
      {
        id: 'ch0-2',
        code: 'P1.2',
        title: 'Đại từ nhân xưng, Động từ To Be & Câu giới thiệu bản thân',
        estimatedMins: 25,
        grammar: [
          {
            title: '1. Đại từ nhân xưng & Động từ To Be (am / is / are)',
            formula: 'I + am | He / She / It / N(số ít) + is | You / We / They / N(số nhiều) + are',
            explanation: 'To Be là động từ nền tảng đầu tiên khi bắt đầu từ A0, dùng để giới thiệu tên, nghề nghiệp, cảm xúc, nơi chốn và tuổi tác (KHÔNG dùng "have" để nói tuổi!).',
            examples: [
              { en: 'I am a student from Vietnam. I am twenty years old.', vi: 'Tôi là sinh viên đến từ Việt Nam. Tôi 20 tuổi.' },
              { en: 'Is she ready? — No, she isn’t. She is busy right now.', vi: 'Cô ấy sẵn sàng chưa? — Chưa, hiện cô ấy đang bận.' }
            ]
          },
          {
            title: '2. Câu khẳng định – phủ định – câu hỏi cơ bản',
            formula: 'Khẳng định: S + Be + ... | Phủ định: S + Be + not + ... | Câu hỏi: Be + S + ...?',
            explanation: 'Với câu có động từ To Be, muốn phủ định chỉ cần thêm "not" ngay sau am/is/are; muốn hỏi chỉ cần đảo To Be lên đầu câu (KHÔNG mượn do/does!).',
            examples: [
              { en: 'They are not (aren’t) late today.', vi: 'Hôm nay họ không đến muộn.' },
              { en: 'Are you an engineer? — Yes, I am.', vi: 'Bạn là kỹ sư phải không? — Đúng vậy.' }
            ]
          },
          {
            title: '3. Phân biệt nhanh Present Simple vs Present Continuous (A0→A1)',
            formula: 'Thói quen: S + V(s/es) | Đang diễn ra ngay lúc nói: S + am/is/are + V-ing',
            explanation: 'Người mất gốc rất hay ghép nhầm "I am work" (SAI!). Nếu nói thói quen hằng ngày dùng "I work"; nếu nói việc đang làm ngay lúc này dùng "I am working".',
            examples: [
              { en: 'I study English every evening. (thói quen)', vi: 'Tôi học tiếng Anh mỗi buổi tối.' },
              { en: 'I am studying English right now. (ngay lúc này)', vi: 'Ngay lúc này tôi đang học tiếng Anh.' }
            ]
          }
        ],
        vocab: [
          { word: 'introduce', ipa: '/ˌɪn.trəˈdjuːs/', pos: 'v', meaning: 'giới thiệu', example: 'Let me introduce myself.', exampleVi: 'Để tôi tự giới thiệu bản thân.' },
          { word: 'hometown', ipa: '/ˈhəʊm.taʊn/', pos: 'n', meaning: 'quê quán', example: 'My hometown is Da Nang.', exampleVi: 'Quê tôi ở Đà Nẵng.' },
          { word: 'occupation', ipa: '/ˌɒk.jʊˈpeɪ.ʃən/', pos: 'n', meaning: 'nghề nghiệp', example: 'What is your occupation?', exampleVi: 'Nghề nghiệp của bạn là gì?' },
          { word: 'hobby', ipa: '/ˈhɒb.i/', pos: 'n', meaning: 'sở thích', example: 'My main hobby is listening to podcasts.', exampleVi: 'Sở thích chính của tôi là nghe podcast.' },
          { word: 'friendly', ipa: '/ˈfrend.li/', pos: 'adj', meaning: 'thân thiện', example: 'My neighbors are very friendly.', exampleVi: 'Hàng xóm của tôi rất thân thiện.' },
          { word: 'busy', ipa: '/ˈbɪz.i/', pos: 'adj', meaning: 'bận rộn', example: 'She is busy this morning.', exampleVi: 'Sáng nay cô ấy bận.' },
          { word: 'ready', ipa: '/ˈred.i/', pos: 'adj', meaning: 'sẵn sàng', example: 'Are you ready to start?', exampleVi: 'Bạn đã sẵn sàng bắt đầu chưa?' },
          { word: 'everyday', ipa: '/ˈev.ri.deɪ/', pos: 'adj', meaning: 'hằng ngày', example: 'Learn everyday phrases first.', exampleVi: 'Học các cụm từ hằng ngày trước.' },
          { word: 'sentence', ipa: '/ˈsen.təns/', pos: 'n', meaning: 'câu văn', example: 'Write five simple sentences.', exampleVi: 'Viết năm câu đơn giản.' },
          { word: 'goal', ipa: '/ɡəʊl/', pos: 'n', meaning: 'mục tiêu', example: 'My goal is IELTS Band 8.0.', exampleVi: 'Mục tiêu của tôi là IELTS Band 8.0.' }
        ],
        quiz: [
          {
            id: 'q0-2-1', category: 'grammar', topic: 'Động từ To Be',
            prompt: 'Chọn câu ĐÚNG để nói tuổi của một người:',
            options: ['I have 22 years old.', 'I am 22 years old.', 'I is 22 years old.', 'I be 22 years old.'], correctIndex: 1,
            optionExplanations: [
              'Sai: lỗi dịch từng chữ từ tiếng Việt ("tôi có 22 tuổi"). Tiếng Anh phải dùng To Be.',
              'Đúng: I + am + số tuổi + years old.',
              'Sai: chủ ngữ "I" không đi với "is".',
              'Sai: chưa chia động từ To Be.'
            ],
            ruleSummary: 'Nói tuổi luôn dùng: S + am/is/are + number (+ years old).',
            ieltsTip: 'Đừng mắc lỗi cơ bản "I have X years" trong Speaking Part 1!', stageLevel: 1
          },
          {
            id: 'q0-2-2', category: 'grammar', topic: 'To Be + Tính từ',
            prompt: 'My sister and I _____ very excited about this English course.',
            options: ['am', 'is', 'are', 'do'], correctIndex: 2,
            optionExplanations: [
              'Sai: "am" chỉ đi với chủ ngữ "I" đứng một mình.',
              'Sai: "My sister and I" là 2 người (số nhiều = we).',
              'Đúng: chủ ngữ số nhiều đi với "are".',
              'Sai: "excited" là tính từ, không đi với "do".'
            ],
            ruleSummary: 'My sister and I = We → chia "are".',
            ieltsTip: 'Nhìn trọn cả cụm chủ ngữ trước khi chia động từ.', stageLevel: 1
          },
          {
            id: 'q0-2-3', category: 'grammar', topic: 'Bẫy I am work',
            prompt: 'Chọn câu đúng để diễn tả thói quen đi làm hằng ngày:',
            options: ['I am work in an office.', 'I works in an office.', 'I work in an office.', 'I working in an office.'], correctIndex: 2,
            optionExplanations: [
              'Sai: KHÔNG ghép "am" với động từ nguyên mẫu "work".',
              'Sai: chủ ngữ "I" không thêm -s vào động từ.',
              'Đúng: Hiện tại đơn với chủ ngữ "I" dùng động từ nguyên mẫu "work".',
              'Sai: thiếu To Be "am" nếu muốn nói tiếp diễn.'
            ],
            ruleSummary: 'Thói quen: I/You/We/They + V | Đang làm: S + am/is/are + V-ing.',
            ieltsTip: 'Sửa triệt để lỗi "I am + V nguyên mẫu" ngay từ Phase 1.', stageLevel: 1
          },
          {
            id: 'q0-2-4', category: 'grammar', topic: 'Present Continuous',
            prompt: 'Listen! The teacher _____ the new lesson right now.',
            options: ['explains', 'explain', 'is explaining', 'are explaining'], correctIndex: 2,
            optionExplanations: [
              'Sai: "Listen!" + "right now" báo hiệu hành động đang xảy ra.',
              'Sai: sai thì và sai số ít.',
              'Đúng: "The teacher" (số ít) + "is explaining".',
              'Sai: "teacher" là số ít nên không dùng "are".'
            ],
            ruleSummary: 'Dấu hiệu now / right now / Listen! / Look! → Hiện tại tiếp diễn.',
            ieltsTip: 'Rất hữu ích khi mô tả tranh hoặc tình huống thực tế.', stageLevel: 1
          },
          {
            id: 'q0-2-5', category: 'grammar', topic: 'Câu hỏi với To Be',
            prompt: 'Chọn câu hỏi ĐÚNG ngữ pháp:',
            options: ['Do you are from Hanoi?', 'Are you from Hanoi?', 'Is you from Hanoi?', 'You are from Hanoi? (trang trọng)'], correctIndex: 1,
            optionExplanations: [
              'Sai: không bao giờ dùng cả "Do" và "are" cùng lúc.',
              'Đúng: đảo "Are" lên trước "you".',
              'Sai: "you" không đi với "is".',
              'Sai: thiếu đảo ngữ trong văn viết/câu hỏi chuẩn.'
            ],
            ruleSummary: 'Câu hỏi với To Be: Am / Is / Are + S + ...?',
            ieltsTip: 'Phản xạ đúng câu hỏi giúp tự tin hơn khi trò chuyện tiếng Anh.', stageLevel: 1
          },
          {
            id: 'q0-2-6', category: 'vocab', topic: 'Giao tiếp cơ bản',
            prompt: 'Từ nào có nghĩa là "quê quán" (nơi bạn sinh ra và lớn lên)?',
            options: ['occupation', 'hometown', 'syllable', 'spelling'], correctIndex: 1,
            optionExplanations: [
              'Sai: occupation là nghề nghiệp.',
              'Đúng: hometown = quê quán.',
              'Sai: syllable là âm tiết.',
              'Sai: spelling là chính tả.'
            ],
            ruleSummary: 'Cụm tủ Speaking Part 1: "My hometown is... / I come from...".',
            ieltsTip: 'Học cả cụm: hometown, occupation, hobby.', stageLevel: 1
          }
        ]
      }
    ],
    checkpointTest: {
      id: 'test-phase-0',
      title: 'Kiểm tra cuối Phase 1 — Nền tảng A0 → A1',
      description: '8 câu kiểm tra phát âm IPA, đại từ nhân xưng, To Be và câu cơ bản. Đạt ≥ 75% để mở khóa vững chắc Phase 2.',
      passScore: 75,
      timeLimitMins: 8,
      questions: [
        { id: 'tp0-1', category: 'vocab', topic: 'IPA', prompt: 'Cặp nào chứa âm /θ/?', options: ['thanks / three', 'this / tree', 'ten / tie', 'see / she'], correctIndex: 0, optionExplanations: ['Đúng: thanks & three đều bắt đầu bằng /θ/.', 'Sai: tree bắt đầu bằng /t/.', 'Sai: /t/.', 'Sai: /s/ và /ʃ/.'], ruleSummary: 'th không rung đọc là /θ/.', ieltsTip: 'Tập thổi hơi nhẹ qua răng.', stageLevel: 1 },
        { id: 'tp0-2', category: 'grammar', topic: 'To Be', prompt: 'She _____ a doctor and her parents _____ teachers.', options: ['is / are', 'are / is', 'is / is', 'am / are'], correctIndex: 0, optionExplanations: ['Đúng: She số ít → is; her parents số nhiều → are.', 'Sai: đảo ngược số ít/nhiều.', 'Sai: parents là số nhiều.', 'Sai: am chỉ đi với I.'], ruleSummary: 'Chia To Be đúng theo từng chủ ngữ.', ieltsTip: 'Chú ý danh từ có đuôi -s (parents).', stageLevel: 1 },
        { id: 'tp0-3', category: 'grammar', topic: 'Tuổi tác', prompt: 'How old is Minh? — He _____ nineteen.', options: ['have', 'has', 'is', 'are'], correctIndex: 2, optionExplanations: ['Sai: không dùng have nói tuổi.', 'Sai: không dùng has nói tuổi.', 'Đúng: He is nineteen.', 'Sai: He số ít.'], ruleSummary: 'Hỏi tuổi bằng To Be, trả lời bằng To Be.', ieltsTip: 'Lỗi kinh điển của người Việt.', stageLevel: 1 },
        { id: 'tp0-4', category: 'grammar', topic: 'Present Simple', prompt: 'Tom _____ coffee every morning.', options: ['drink', 'drinks', 'is drink', 'drinking'], correctIndex: 1, optionExplanations: ['Sai: thiếu -s cho chủ ngữ số ít.', 'Đúng: He/She/It + V(s/es) cho thói quen.', 'Sai: không ghép is + V nguyên mẫu.', 'Sai: thiếu is.'], ruleSummary: 'Present Simple ngôi 3 số ít thêm -s/-es.', ieltsTip: 'Bật nhẹ âm /s/ cuối động từ!', stageLevel: 1 },
        { id: 'tp0-5', category: 'grammar', topic: 'Present Continuous', prompt: 'Look! The children _____ in the park now.', options: ['play', 'plays', 'are playing', 'is playing'], correctIndex: 2, optionExplanations: ['Sai: sai thì.', 'Sai: sai thì và sai số.', 'Đúng: children là số nhiều → are playing.', 'Sai: children số nhiều nên không dùng is.'], ruleSummary: 'Now/Look! → Hiện tại tiếp diễn.', ieltsTip: 'Children là danh từ số nhiều bất quy tắc.', stageLevel: 1 },
        { id: 'tp0-6', category: 'grammar', topic: 'Câu hỏi', prompt: '_____ your brother live in Ho Chi Minh City?', options: ['Is', 'Are', 'Does', 'Do'], correctIndex: 2, optionExplanations: ['Sai: "live" là động từ thường, không dùng Is.', 'Sai: sai loại động từ.', 'Đúng: động từ thường + your brother (số ít) → mượn Does.', 'Sai: dùng Do cho số nhiều/I/you/we/they.'], ruleSummary: 'Câu hỏi với động từ thường → mượn Do / Does.', ieltsTip: 'Chỉ dùng To Be khi không có V thường nguyên mẫu.', stageLevel: 1 },
        { id: 'tp0-7', category: 'vocab', topic: 'Trọng âm', prompt: 'Trong IPA /bɪˈɡɪn/, trọng âm rơi vào âm tiết nào?', options: ['Âm 1 (/bɪ/)', 'Âm 2 (/ɡɪn/)', 'Không nhấn', 'Cả hai'], correctIndex: 1, optionExplanations: ['Sai: dấu (ˈ) đứng trước /ɡɪn/.', 'Đúng: dấu (ˈ) đứng ngay trước âm tiết nhấn mạnh.', 'Sai.', 'Sai.'], ruleSummary: 'Dấu ˈ đứng trước âm tiết nhấn chính.', ieltsTip: 'Đọc là bi-GIN.', stageLevel: 1 },
        { id: 'tp0-8', category: 'vocab', topic: 'Giới thiệu bản thân', prompt: 'Câu nào tự nhiên nhất khi bắt đầu tự giới thiệu?', options: ['My name is Lan and my hometown is Hue.', 'My name Lan hometown Hue.', 'I have name Lan.', 'Me is Lan from Hue.'], correctIndex: 0, optionExplanations: ['Đúng: câu đủ chủ ngữ và động từ To Be.', 'Sai: thiếu động từ.', 'Sai: không dùng have name.', 'Sai: Me là tân ngữ, không làm chủ ngữ.'], ruleSummary: 'Một câu tiếng Anh hoàn chỉnh luôn cần S + V.', ieltsTip: 'Đặt câu ngắn nhưng chuẩn 100% trước khi nói câu dài.', stageLevel: 1 }
      ]
    }
  };

  stages.unshift(phase1);
})();
