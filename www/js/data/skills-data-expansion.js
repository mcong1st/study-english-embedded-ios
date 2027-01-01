window.LexiApp = window.LexiApp || {};

// Expansion for 3-Tier Listening (Word -> Sentence -> Full Passage),
// 3-Tier Speaking (Word/IPA -> Sentence Shadowing -> Full Part 1-3),
// Reading Theory + 3 more passages (total 8), Writing Theory + 3 more prompts (total 8).
(function () {
  const S = window.LexiApp.SKILLS_DATA;
  if (!S) return;

  // ==================== 1. LISTENING WORD DRILLS (30 items: 6 per stage) ====================
  S.listening.wordDrills = [
    // Stage 1 (Minimal pairs & silent letters)
    { id: 'lw-101', stageId: 1, band: '2.5', word: 'sheep', ipa: '/ʃiːp/', meaning: 'con cừu', pairNote: 'Âm /iː/ kéo dài hơn hẳn so với "ship" (/ʃɪp/ ngắn).', distractors: ['ship', 'cheap', 'sheet'], distractorMeanings: { ship: 'con tàu (/ʃɪp/)', cheap: 'rẻ tiền (/tʃiːp/)', sheet: 'tờ giấy/ga giường (/ʃiːt/)' } },
    { id: 'lw-102', stageId: 1, band: '2.5', word: 'leave', ipa: '/liːv/', meaning: 'rời đi', pairNote: 'Âm /iː/ dài khác với "live" (/lɪv/ ngắn, sống).', distractors: ['live', 'leaf', 'life'], distractorMeanings: { live: 'sống (/lɪv/)', leaf: 'chiếc lá (/liːf/)', life: 'cuộc sống (/laɪf/)' } },
    { id: 'lw-103', stageId: 1, band: '2.5', word: 'hour', ipa: '/ˈaʊər/', meaning: 'giờ đồng hồ', pairNote: 'Chữ "h" bị câm — đồng âm hoàn toàn với "our".', distractors: ['house', 'how', 'horse'], distractorMeanings: { house: 'ngôi nhà (/haʊs/)', how: 'như thế nào (/haʊ/)', horse: 'con ngựa (/hɔːs/)' } },
    { id: 'lw-104', stageId: 1, band: '3.0', word: 'quiet', ipa: '/ˈkwaɪ.ət/', meaning: 'yên tĩnh', pairNote: '2 âm tiết /ˈkwaɪ.ət/ — khác "quite" (/kwaɪt/, 1 âm tiết: khá).', distractors: ['quite', 'quit', 'quick'], distractorMeanings: { quite: 'khá (/kwaɪt/)', quit: 'từ bỏ (/kwɪt/)', quick: 'nhanh (/kwɪk/)' } },
    { id: 'lw-105', stageId: 1, band: '3.0', word: 'thirteen', ipa: '/ˌθɜːˈtiːn/', meaning: 'số 13', pairNote: 'Bẫy Listening số 1: "thirteen" nhấn mạnh âm CUỐI /-ˈtiːn/ kéo dài; "thirty" nhấn âm đầu /ˈθɜː.ti/.', distractors: ['thirty', 'three', 'thirsty'], distractorMeanings: { thirty: 'số 30 (/ˈθɜː.ti/)', three: 'số 3 (/θriː/)', thirsty: 'khát nước (/ˈθɜː.sti/)' } },
    { id: 'lw-106', stageId: 1, band: '3.0', word: 'receipt', ipa: '/rɪˈsiːt/', meaning: 'hóa đơn biên lai', pairNote: 'Chữ "p" bị câm hoàn toàn! Đọc là /rɪˈsiːt/.', distractors: ['recipe', 'repeat', 'receive'], distractorMeanings: { recipe: 'công thức nấu ăn (/ˈres.ə.pi/)', repeat: 'lặp lại (/rɪˈpiːt/)', receive: 'nhận (/rɪˈsiːv/)' } },

    // Stage 2 (Confusable words & vowel shifts)
    { id: 'lw-201', stageId: 2, band: '4.0', word: 'advice', ipa: '/ədˈvaɪs/', meaning: 'lời khuyên (danh từ)', pairNote: 'Đuôi /s/ vô thanh khác với động từ "advise" (/ədˈvaɪz/ đuôi /z/).', distractors: ['advise', 'device', 'devise'], distractorMeanings: { advise: 'khuyên bảo (v, /ədˈvaɪz/)', device: 'thiết bị (n)', devise: 'thiết kế/nghĩ ra (v)' } },
    { id: 'lw-202', stageId: 2, band: '4.0', word: 'lose', ipa: '/luːz/', meaning: 'mất, thua (động từ)', pairNote: 'Âm /z/ cuối; khác với "loose" (/luːs/ âm /s/, rộng/lỏng).', distractors: ['loose', 'loss', 'lost'], distractorMeanings: { loose: 'lỏng lẻo (/luːs/)', loss: 'sự mất mát (n)', lost: 'bị lạc/đã mất (V2/V3)' } },
    { id: 'lw-203', stageId: 2, band: '4.5', word: 'dessert', ipa: '/dɪˈzɜːt/', meaning: 'món tráng miệng', pairNote: 'Nhấn âm 2 (/dɪˈzɜːt/); "desert" (sa mạc) nhấn âm 1 (/ˈdez.ət/).', distractors: ['desert', 'deserve', 'descent'], distractorMeanings: { desert: 'sa mạc (/ˈdez.ət/)', deserve: 'xứng đáng (/dɪˈzɜːv/)', descent: 'sự đi xuống (/dɪˈsent/)' } },
    { id: 'lw-204', stageId: 2, band: '4.5', word: 'borrow', ipa: '/ˈbɒr.əʊ/', meaning: 'mượn (vào)', pairNote: 'Tránh nhầm với "tomorrow" hoặc nghĩa ngược "lend".', distractors: ['follow', 'hollow', 'sorrow'], distractorMeanings: { follow: 'theo dõi/đi theo', hollow: 'rỗng', sorrow: 'nỗi buồn' } },
    { id: 'lw-205', stageId: 2, band: '4.5', word: 'weather', ipa: '/ˈweð.ər/', meaning: 'thời tiết', pairNote: 'Đồng âm với "whether" (liệu rằng) — phải dựa vào ngữ cảnh câu.', distractors: ['feather', 'leather', 'better'], distractorMeanings: { feather: 'lông vũ', leather: 'da thuộc', better: 'tốt hơn' } },
    { id: 'lw-206', stageId: 2, band: '5.0', word: 'career', ipa: '/kəˈrɪər/', meaning: 'sự nghiệp lâu dài', pairNote: 'Nhấn âm 2 /kəˈrɪər/; "carrier" là hãng/người vận chuyển.', distractors: ['carrier', 'barrier', 'cleaner'], distractorMeanings: { carrier: 'nhà vận chuyển', barrier: 'rào cản', cleaner: 'người dọn dẹp' } },

    // Stage 3 (Academic distinctions)
    { id: 'lw-301', stageId: 3, band: '5.5', word: 'conservation', ipa: '/ˌkɒn.səˈveɪ.ʃən/', meaning: 'sự bảo tồn thiên nhiên', pairNote: 'Cực dễ nghe nhầm với "conversation" (/ˌkɒn.vəˈseɪ.ʃən/ — cuộc trò chuyện)!', distractors: ['conversation', 'reservation', 'observation'], distractorMeanings: { conversation: 'cuộc trò chuyện', reservation: 'sự đặt chỗ', observation: 'sự quan sát' } },
    { id: 'lw-302', stageId: 3, band: '6.0', word: 'comprehensive', ipa: '/ˌkɒm.prɪˈhen.sɪv/', meaning: 'toàn diện, bao quát', pairNote: 'Khác "comprehensible" (dễ hiểu) ở đuôi "-hen-sɪv".', distractors: ['comprehensible', 'competitive', 'compensate'], distractorMeanings: { comprehensible: 'dễ hiểu', competitive: 'cạnh tranh', compensate: 'bồi thường' } },
    { id: 'lw-303', stageId: 3, band: '6.0', word: 'adapt', ipa: '/əˈdæpt/', meaning: 'thích nghi (to)', pairNote: 'Nguyên âm mở /æ/ (adApt); khác với "adopt" (/ɒ/, áp dụng/nhận nuôi).', distractors: ['adopt', 'adept', 'abrupt'], distractorMeanings: { adopt: 'áp dụng/nhận nuôi (/əˈdɒpt/)', adept: 'thành thạo (/əˈdept/)', abrupt: 'đột ngột' } },
    { id: 'lw-304', stageId: 3, band: '6.0', word: 'affect', ipa: '/əˈfekt/', meaning: 'tác động đến (động từ)', pairNote: 'Đầu đọc âm yếu /ə-/ (không đọc mạnh /æ-/). Khác "effect" (n).', distractors: ['effect', 'effort', 'afford'], distractorMeanings: { effect: 'sự ảnh hưởng (n, /ɪˈfekt/)', effort: 'nỗ lực (/ˈef.ət/)', afford: 'đủ chi trả (/əˈfɔːd/)' } },
    { id: 'lw-305', stageId: 3, band: '6.5', word: 'thorough', ipa: '/ˈθʌr.ə/', meaning: 'kỹ lưỡng, tỉ mỉ', pairNote: '2 âm tiết /ˈθʌr.ə/ — khác "through" (/θruː/, xuyên qua) và "though" (/ðəʊ/).', distractors: ['through', 'though', 'thought'], distractorMeanings: { through: 'xuyên qua (/θruː/)', though: 'mặc dù (/ðəʊ/)', thought: 'suy nghĩ (/θɔːt/)' } },
    { id: 'lw-306', stageId: 3, band: '6.5', word: 'stationary', ipa: '/ˈsteɪ.ʃən.ər.i/', meaning: 'đứng yên, cố định', pairNote: 'Đồng âm với "stationery" (văn phòng phẩm — chữ "e").', distractors: ['missionary', 'dictionary', 'secondary'], distractorMeanings: { missionary: 'nhà truyền giáo', dictionary: 'từ điển', secondary: 'thứ cấp/trung học' } },

    // Stage 4 (C1 Academic vocabulary)
    { id: 'lw-401', stageId: 4, band: '7.0', word: 'principle', ipa: '/ˈprɪn.sə.pəl/', meaning: 'nguyên lý, nguyên tắc', pairNote: 'Đồng âm với "principal" (hiệu trưởng / chính yếu).', distractors: ['municipal', 'partial', 'potential'], distractorMeanings: { municipal: 'thuộc thành phố', partial: 'một phần/thiên vị', potential: 'tiềm năng' } },
    { id: 'lw-402', stageId: 4, band: '7.0', word: 'complement', ipa: '/ˈkɒm.plɪ.ment/', meaning: 'bổ trợ hoàn chỉnh', pairNote: 'Đồng âm với "compliment" (lời khen) — phân biệt nhờ ngữ cảnh.', distractors: ['component', 'compromise', 'complicate'], distractorMeanings: { component: 'thành phần', compromise: 'thỏa hiệp', complicate: 'làm phức tạp' } },
    { id: 'lw-403', stageId: 4, band: '7.0', word: 'economical', ipa: '/ˌiː.kəˈnɒm.ɪ.kəl/', meaning: 'tiết kiệm chi phí', pairNote: 'Nghe kỹ đuôi "-ɪ.kəl"! Khác với "economic" (thuộc kinh tế).', distractors: ['economic', 'ecological', 'historical'], distractorMeanings: { economic: 'thuộc kinh tế', ecological: 'thuộc sinh thái', historical: 'thuộc lịch sử' } },
    { id: 'lw-404', stageId: 4, band: '7.5', word: 'surveillance', ipa: '/sɜːˈveɪ.ləns/', meaning: 'sự giám sát', pairNote: 'Chính tả khó: s-u-r-v-e-i-l-l-a-n-c-e; đọc trọng âm âm 2 /ˈveɪ/.', distractors: ['survival', 'service', 'allowance'], distractorMeanings: { survival: 'sự sinh tồn', service: 'dịch vụ', allowance: 'tiền trợ cấp' } },
    { id: 'lw-405', stageId: 4, band: '7.5', word: 'consensus', ipa: '/kənˈsen.səs/', meaning: 'sự đồng thuận', pairNote: 'Chính tả bẫy: "-sen-səs" (toàn chữ S, không có chữ C!).', distractors: ['consequence', 'conscious', 'census'], distractorMeanings: { consequence: 'hậu quả', conscious: 'có ý thức', census: 'điều tra dân số' } },
    { id: 'lw-406', stageId: 4, band: '7.5', word: 'alleviate', ipa: '/əˈliː.vi.eɪt/', meaning: 'xoa dịu, giảm nhẹ', pairNote: 'Trọng âm âm 2 /ˈliː/; tránh nhầm với "elevate" (nâng lên).', distractors: ['elevate', 'alienate', 'activate'], distractorMeanings: { elevate: 'nâng cao (/ˈel.ɪ.veɪt/)', alienate: 'xa lánh', activate: 'kích hoạt' } },

    // Stage 5 (C2 Precision & Silent letters)
    { id: 'lw-501', stageId: 5, band: '8.0', word: 'paradigm', ipa: '/ˈpær.ə.daɪm/', meaning: 'hệ hình, mô hình tư duy', pairNote: 'Chữ "g" bị câm! Đọc là /ˈpær.ə.daɪm/.', distractors: ['parallel', 'paradox', 'paradise'], distractorMeanings: { parallel: 'song song', paradox: 'nghịch lý', paradise: 'thiên đường' } },
    { id: 'lw-502', stageId: 5, band: '8.0', word: 'subtle', ipa: '/ˈsʌt.əl/', meaning: 'tinh tế, khó nhận ra', pairNote: 'Chữ "b" bị câm hoàn toàn! Đọc là /ˈsʌt.əl/.', distractors: ['shuttle', 'settle', 'stable'], distractorMeanings: { shuttle: 'xe đưa đón', settle: 'giải quyết/định cư', stable: 'ổn định' } },
    { id: 'lw-503', stageId: 5, band: '8.0', word: 'hierarchy', ipa: '/ˈhaɪə.rɑː.ki/', meaning: 'hệ thống phân cấp', pairNote: 'Đuôi "-chy" đọc là /ki/ (không phải /tʃi/).', distractors: ['harmony', 'hereditary', 'horizon'], distractorMeanings: { harmony: 'sự hài hòa', hereditary: 'di truyền', horizon: 'đường chân trời' } },
    { id: 'lw-504', stageId: 5, band: '8.0', word: 'ephemeral', ipa: '/ɪˈfem.ər.əl/', meaning: 'phù du, nhất thời', pairNote: 'Chữ "ph" đọc là /f/, nhấn âm 2 /ˈfem/.', distractors: ['emerald', 'empirical', 'external'], distractorMeanings: { emerald: 'ngọc lục bảo', empirical: 'thực nghiệm', external: 'bên ngoài' } },
    { id: 'lw-505', stageId: 5, band: '8.5', word: 'ubiquitous', ipa: '/juːˈbɪk.wɪ.təs/', meaning: 'có mặt khắp mọi nơi', pairNote: 'Bắt đầu bằng âm /juː/, trọng âm âm 2 /ˈbɪk/.', distractors: ['ambiguous', 'unanimous', 'indigenous'], distractorMeanings: { ambiguous: 'mơ hồ', unanimous: 'nhất trí hoàn toàn', indigenous: 'bản địa' } },
    { id: 'lw-506', stageId: 5, band: '8.5', word: 'albeit', ipa: '/ɔːlˈbiː.ɪt/', meaning: 'dù rằng (không đi S+V)', pairNote: 'Đọc rõ 3 âm tiết: /ɔːl-ˈbiː-ɪt/.', distractors: ['orbit', 'alright', 'habit'], distractorMeanings: { orbit: 'quỹ đạo', alright: 'ổn thôi', habit: 'thói quen' } }
  ];

  // ==================== 2. APPEND +10 DICTATION SENTENCES (total 25) ====================
  const extraDictation = [
    { id: 'd1-4', stageId: 1, band: '2.5', en: 'Where does your sister live right now?', vi: 'Chị bạn hiện đang sống ở đâu?', ipaFocus: '/weə dʌz/', listeningTip: '"does" nối nhanh sau "where" nên cần nghe tinh âm /z/.' },
    { id: 'd1-5', stageId: 1, band: '3.0', en: 'She is always punctual for morning lessons.', vi: 'Cô ấy luôn đúng giờ cho các buổi học sáng.', ipaFocus: '/ˈpʌŋk.tʃu.əl/', listeningTip: 'Để ý trạng từ "always" nằm sau "is" và trọng âm đầu của "punctual".' },
    { id: 'd2-4', stageId: 2, band: '4.5', en: 'I am getting used to waking up early.', vi: 'Tôi đang dần quen với việc dậy sớm.', ipaFocus: '/ˈweɪ.kɪŋ/', listeningTip: 'Nghe rõ đuôi "-ing" ở "waking" sau "used to".' },
    { id: 'd2-5', stageId: 2, band: '5.0', en: 'She asked me where I had studied before.', vi: 'Cô ấy hỏi tôi trước đó đã học ở đâu.', ipaFocus: '/həd ˈstʌd.ɪd/', listeningTip: '"had" đọc cực nhẹ thành /əd/ trước "studied".' },
    { id: 'd3-4', stageId: 3, band: '6.0', en: 'The sudden drop occurred in oil prices last year.', vi: 'Sự sụt giảm đột ngột đã xảy ra ở giá dầu năm ngoái.', ipaFocus: '/əˈkɜːd/', listeningTip: 'Không có từ "was" trước "occurred" vì nội động từ cấm bị động!' },
    { id: 'd3-5', stageId: 3, band: '6.5', en: 'She had her final essay proofread carefully.', vi: 'Cô ấy đã nhờ soát lỗi bài luận cuối thật kỹ.', ipaFocus: '/ˈpruːf.red/', listeningTip: 'Quá khứ phân từ "proofread" viết giống hiện tại nhưng đọc /red/!' },
    { id: 'd4-4', stageId: 4, band: '7.0', en: 'Should demand continue rising, firms will expand capacity.', vi: 'Nếu nhu cầu tiếp tục tăng, các công ty sẽ mở rộng công suất.', ipaFocus: '/ʃʊd dɪˈmɑːnd/', listeningTip: 'Đảo ngữ loại 1 bỏ "if" — nghe rõ "Should" ở đầu câu.' },
    { id: 'd4-5', stageId: 4, band: '7.5', en: 'No sooner had the class ended than questions began.', vi: 'Vừa mới hết giờ học thì các câu hỏi đã bắt đầu.', ipaFocus: '/ðən/', listeningTip: '"than" đọc nhẹ /ðən/, đi cặp cố định với "No sooner".' },
    { id: 'd5-4', stageId: 5, band: '8.0', en: 'Online completion rates exceeded those of evening classes.', vi: 'Tỷ lệ hoàn thành online vượt tỷ lệ của các lớp buổi tối.', ipaFocus: '/ðəʊz əv/', listeningTip: 'Nghe rõ "those of" thay thế gọn cho "completion rates".' },
    { id: 'd5-5', stageId: 5, band: '8.5', en: 'Difficult though it appears, consistency guarantees progress.', vi: 'Dù trông có vẻ khó khăn, sự đều đặn đảm bảo tiến bộ.', ipaFocus: '/ðəʊ/', listeningTip: 'Cấu trúc nhượng bộ đảo tính từ "Difficult though it appears".' }
  ];
  extraDictation.forEach((d) => {
    if (!S.listening.dictation.some((x) => x.id === d.id)) S.listening.dictation.push(d);
  });

  // ==================== 3. APPEND +3 LISTENING PASSAGES (total 8) ====================
  const extraListening = [
    {
      id: 'l-6', stageId: 2, band: '5.0',
      section: 'Section 1 · Form & Spelling Traps',
      title: 'Đặt phòng hội thảo học thuật & Kiểm tra đánh vần',
      description: 'Luyện bắt số điện thoại, số phòng, email/chữ cái dễ nhầm và bẫy thirteen/thirty.',
      scriptLines: [
        { speaker: 'Clerk', en: 'Good afternoon, Harbour Conference Centre. Can I take your booking details?', vi: 'Chào buổi chiều, Trung tâm Hội nghị Harbour. Tôi ghi thông tin đặt phòng nhé?' },
        { speaker: 'Caller', en: 'Yes, please. I need a quiet seminar room for thirty students—sorry, let me correct that, thirteen students this Friday.', vi: 'Vâng. Tôi cần phòng hội thảo yên tĩnh cho 30 học viên — xin lỗi, để tôi sửa lại, 13 học viên thứ Sáu này.', isTrapNote: 'Bẫy thirty (30) → tự sửa thành thirteen (13)!' },
        { speaker: 'Clerk', en: 'Got it, thirteen. We have Room 4B available, right opposite the main lift. The hourly fee is forty-five pounds, including a projector.', vi: 'Rõ rồi, 13 người. Phòng 4B đang trống, đối diện thang máy chính. Phí mỗi giờ 45 bảng, gồm máy chiếu.' },
        { speaker: 'Caller', en: 'Perfect. My surname is spelled C-A-R-T-E-R, and the booking reference should go to the office desk before noon.', vi: 'Tuyệt. Họ tôi đánh vần C-A-R-T-E-R, và mã đặt phòng gửi tới quầy văn phòng trước buổi trưa.' }
      ],
      questions: [
        {
          id: 'l6-q1', category: 'listening', topic: 'Bẫy thirteen vs thirty',
          prompt: 'How many students will attend the seminar?',
          options: ['30 students', '13 students', '14 students', '45 students'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "thirty" là con số nói nhầm ban đầu trước khi người gọi sửa lại.',
            'Đúng: "sorry, let me correct that, thirteen students".',
            'Sai: Không nhắc số 14.',
            'Sai: 45 là giá tiền mỗi giờ (pounds), không phải số học viên.'
          ],
          ruleSummary: 'Nghe cụm "sorry, let me correct that" → luôn bỏ số cũ, ghi số mới.',
          ieltsTip: 'Luyện nghe Cấp 1 (word drills) sẽ giúp tai bạn phân biệt ngay thirteen vs thirty.'
        },
        {
          id: 'l6-q2', category: 'listening', topic: 'Vị trí phòng',
          prompt: 'Where is Room 4B located?',
          options: ['On the ground floor next to the exit', 'Opposite the main lift', 'Behind the cafeteria', 'Beside the car park'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Không nhắc lối thoát.',
            'Đúng: "Room 4B available, right opposite the main lift."',
            'Sai: Không nhắc nhà ăn.',
            'Sai: Không nhắc bãi đỗ xe.'
          ],
          ruleSummary: 'opposite = across from / directly facing.',
          ieltsTip: 'Trong Section 1 & 2, từ "right" trước giới từ chỉ vị trí ("right opposite") nhấn mạnh sự chính xác.'
        },
        {
          id: 'l6-q3', category: 'listening', topic: 'Thiết bị đi kèm',
          prompt: 'What is INCLUDED in the forty-five-pound hourly fee?',
          options: ['Lunch boxes', 'Printed workbooks', 'A projector', 'Private parking'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Không nhắc bữa trưa.',
            'Sai: Không nhắc sách in.',
            'Đúng: "forty-five pounds, including a projector."',
            'Sai: Không nhắc bãi đỗ xe.'
          ],
          ruleSummary: 'including / included = đã nằm trong chi phí.',
          ieltsTip: 'Chú ý phân biệt "including X" (miễn phí kèm theo) vs "X costs extra" (tính thêm tiền).'
        },
        {
          id: 'l6-q4', category: 'listening', topic: 'Đánh vần họ tên',
          prompt: 'Which surname spelling is correct?',
          options: ['C-A-R-T-O-R', 'K-A-R-T-E-R', 'C-A-R-T-E-R', 'C-A-T-E-R'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Chữ cái thứ 5 là E, không phải O.',
            'Sai: Bắt đầu bằng chữ C, không phải K.',
            'Đúng: "spelled C-A-R-T-E-R".',
            'Sai: Thiếu chữ R sau chữ A.'
          ],
          ruleSummary: 'Cẩn thận các cặp chữ cái dễ nhầm khi đánh vần: A/E/I, C/G, M/N, B/P.',
          ieltsTip: 'Trong IELTS Listening, sai 1 chữ cái tên riêng = 0 điểm cho câu đó.'
        }
      ]
    },
    {
      id: 'l-7', stageId: 3, band: '6.5',
      section: 'Section 2 · Định hướng Khuôn viên',
      title: 'Tham quan Công viên Khoa học & Quy định An toàn',
      description: 'Luyện nghe hướng dẫn không gian, tuyến đường thay thế và thời hạn bảo trì.',
      scriptLines: [
        { speaker: 'Coordinator', en: 'Welcome to the Science Innovation Park. Straight ahead of the entrance lies the Glass Atrium, while the Solar Lab sits to its immediate east.', vi: 'Chào mừng đến Công viên Khoa học. Thẳng phía trước cổng là Sảnh Kính, còn Phòng Lab Mặt trời nằm ngay phía đông sảnh.' },
        { speaker: 'Coordinator', en: 'Normally, visitors take the northern bridge to reach the Robotics Wing. However, because maintenance is underway until Wednesday, please follow the southern footpath instead.', vi: 'Thông thường khách đi cầu bắc để tới Khu Robot. Tuy nhiên do bảo trì tới thứ Tư, vui lòng đi lối đi bộ phía nam.', isTrapNote: 'Bẫy tuyến đường: cầu bắc (đóng bảo trì) → đi lối phía nam.' },
        { speaker: 'Coordinator', en: 'Photography is permitted inside the exhibition hall, provided you turn off the flash. Recording inside the bio-research area remains strictly prohibited.', vi: 'Được chụp ảnh trong phòng triển lãm miễn là tắt đèn flash. Ghi hình trong khu sinh học vẫn bị nghiêm cấm.' }
      ],
      questions: [
        {
          id: 'l7-q1', category: 'listening', topic: 'Phương hướng bản đồ',
          prompt: 'Where is the Solar Lab relative to the Glass Atrium?',
          options: ['To its west', 'To its immediate east', 'Behind the entrance', 'On the roof'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Phía tây không được nhắc.',
            'Đúng: "the Solar Lab sits to its immediate east."',
            'Sai: Sảnh kính nằm thẳng trước cổng, không phải lab nằm sau cổng.',
            'Sai: Không nói nằm trên mái.'
          ],
          ruleSummary: 'Ghi nhớ 4 hướng: North (Bắc), South (Nam), East (Đông - phải), West (Tây - trái).',
          ieltsTip: 'Luyện Map Labelling bằng cách tưởng tượng la bàn ngay trên sơ đồ.'
        },
        {
          id: 'l7-q2', category: 'listening', topic: 'Tuyến đường thay thế',
          prompt: 'How should visitors reach the Robotics Wing right now?',
          options: ['Via the northern bridge', 'Via the southern footpath', 'By shuttle bus only', 'It is permanently closed'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Cầu phía bắc đang bảo trì tới thứ Tư.',
            'Đúng: "please follow the southern footpath instead."',
            'Sai: Không nhắc xe buýt.',
            'Sai: Không đóng cửa vĩnh viễn.'
          ],
          ruleSummary: 'maintenance underway = đang bảo trì → nghe vế sau "please ... instead".',
          ieltsTip: 'Thấy "Normally... However..." → bỏ ý Normally, chọn ý sau However.'
        },
        {
          id: 'l7-q3', category: 'listening', topic: 'Điều kiện chụp ảnh',
          prompt: 'What condition applies to taking photos in the exhibition hall?',
          options: ['Paying a permit fee', 'Turning off the flash', 'Using a tripod', 'Deleting photos afterwards'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Không nhắc phí giấy phép.',
            'Đúng: "provided you turn off the flash" (provided = miễn là).',
            'Sai: Không nhắc chân máy.',
            'Sai: Không có yêu cầu xóa ảnh.'
          ],
          ruleSummary: 'provided (that) = as long as (miễn là, điều kiện đi kèm).',
          ieltsTip: 'Nắm nghĩa "provided (that)" giúp bắt điều kiện cực chuẩn ở Section 2 & Reading.'
        },
        {
          id: 'l7-q4', category: 'listening', topic: 'Hành vi bị cấm',
          prompt: 'Where is recording STRICTLY prohibited?',
          options: ['The Glass Atrium', 'The southern footpath', 'The bio-research area', 'The main entrance'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Không cấm ở Sảnh Kính.',
            'Sai: Không cấm trên lối đi bộ.',
            'Đúng: "Recording inside the bio-research area remains strictly prohibited."',
            'Sai: Không cấm ở cổng chính.'
          ],
          ruleSummary: 'strictly prohibited = completely banned / forbidden.',
          ieltsTip: 'Nghe để nhận diện từ đồng nghĩa cấm đoán (prohibited, forbidden, not permitted).'
        }
      ]
    },
    {
      id: 'l-8', stageId: 5, band: '8.0+',
      section: 'Section 3/4 · Tranh luận Band 8.0+',
      title: 'Thử nghiệm Tuần làm việc 4 ngày: Năng suất hay Rủi ro?',
      description: 'Luyện nghe suy luận đa chiều cấp C1–C2 với ngôn ngữ nhượng bộ và điều kiện hỗn hợp.',
      scriptLines: [
        { speaker: 'Dr. Patel', en: 'Initial trials of the four-day workweek reported encouraging, albeit uneven, gains in employee retention and mental well-being.', vi: 'Các thử nghiệm đầu về tuần làm việc 4 ngày ghi nhận cải thiện tích cực, dù chưa đồng đều, ở mức giữ chân nhân viên và sức khỏe tinh thần.' },
        { speaker: 'Dr. Kim', en: 'True—software teams adapted seamlessly by eliminating redundant meetings. Nevertheless, hospitals and logistics hubs struggled to compress shifts without risking service quality.', vi: 'Đúng — nhóm phần mềm thích nghi mượt bằng cách bỏ họp thừa. Dẫu vậy, bệnh viện và trung tâm kho vận khó dồn ca mà không ảnh hưởng chất lượng dịch vụ.', isTrapNote: 'Phân biệt ngành thành công (software) vs ngành gặp khó (hospitals, logistics).' },
        { speaker: 'Dr. Patel', en: 'That underscores why a one-size-fits-all mandate would likely backfire. Had policymakers evaluated sector demands beforehand, adoption guidelines would be far more pragmatic today.', vi: 'Điều đó nhấn mạnh vì sao áp đặt đồng loạt dễ phản tác dụng. Nếu nhà hoạch định đánh giá nhu cầu từng ngành trước, hướng dẫn hôm nay đã thực tế hơn nhiều.' }
      ],
      questions: [
        {
          id: 'l8-q1', category: 'listening', topic: 'Sắc thái "albeit uneven"',
          prompt: 'How does Dr. Patel characterise early trial outcomes?',
          options: ['Universally identical across firms', 'Encouraging but not evenly distributed', 'A complete failure everywhere', 'Unmeasured by researchers'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Trái ngược với "uneven" (không đồng đều).',
            'Đúng: "encouraging, albeit uneven, gains" = tích cực nhưng không đồng đều.',
            'Sai: Không phải thất bại hoàn toàn.',
            'Sai: Kết quả đã được thử nghiệm báo cáo.'
          ],
          ruleSummary: 'albeit uneven = though inconsistent across groups.',
          ieltsTip: 'Lắng nghe các tính từ giới hạn sau "albeit" để bắt chính xác sắc thái học giả.'
        },
        {
          id: 'l8-q2', category: 'listening', topic: 'Nguyên nhân thích nghi thành công',
          prompt: 'How did software teams adapt smoothly to the four-day schedule?',
          options: ['By cutting salaries 20%', 'By removing unnecessary meetings', 'By hiring twice as many interns', 'By working weekends'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Không nhắc cắt lương.',
            'Đúng: "by eliminating redundant meetings" (redundant = unnecessary).',
            'Sai: Không nhắc tuyển thực tập sinh.',
            'Sai: Không nhắc làm cuối tuần.'
          ],
          ruleSummary: 'eliminate redundant meetings = remove unnecessary meetings.',
          ieltsTip: 'Tính từ C1/C2 "redundant" thường xuyên được paraphrase thành "unnecessary".'
        },
        {
          id: 'l8-q3', category: 'listening', topic: 'Ngành gặp thách thức',
          prompt: 'Which sectors faced difficulty compressing shifts safely?',
          options: ['Software and media', 'Hospitals and logistics hubs', 'Bookstores and cafés', 'Tourism and airlines'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Software là ngành thích nghi thành công.',
            'Đúng: "hospitals and logistics hubs struggled to compress shifts without risking service quality."',
            'Sai: Không đề cập hiệu sách hay quán cà phê.',
            'Sai: Không nhắc du lịch hay hàng không.'
          ],
          ruleSummary: 'Chú ý từ nối "Nevertheless" báo hiệu nhóm ngoại lệ gặp khó khăn.',
          ieltsTip: 'Trong Section 4, so sánh 2 nhóm ngành luôn là câu hỏi phân hóa Band 7.5–8.5.'
        },
        {
          id: 'l8-q4', category: 'listening', topic: 'Kết luận chính sách',
          prompt: 'What would likely backfire according to Dr. Patel?',
          options: ['Flexible pilot trials', 'A uniform, one-size-fits-all mandate', 'Eliminating long meetings', 'Consulting industry leaders'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Họ ủng hộ hướng dẫn linh hoạt phù hợp từng ngành.',
            'Đúng: "a one-size-fits-all mandate would likely backfire".',
            'Sai: Bỏ họp thừa mang lại hiệu quả tốt.',
            'Sai: Ngược lại, họ tiếc là đã thiếu đánh giá trước khi áp dụng.'
          ],
          ruleSummary: 'one-size-fits-all = áp đặt cùng một khuôn mẫu cho mọi trường hợp.',
          ieltsTip: 'Idiom học thuật "one-size-fits-all" cực kỳ ăn điểm trong IELTS Writing Task 2!'
        }
      ]
    }
  ];
  extraListening.forEach((l) => {
    if (!S.listening.comprehension.some((x) => x.id === l.id)) S.listening.comprehension.push(l);
  });

  // ==================== 4. SPEAKING TIER 1: WORD / IPA DRILLS (25 words) ====================
  S.speakingWordDrills = [
    { id: 'sw-101', stageId: 1, band: '2.5', word: 'hour', ipa: '/ˈaʊər/', stressGuide: '1 âm tiết — h CÂM', commonVnError: 'Đọc thừa chữ "h" thành /haʊər/.', meaning: 'giờ đồng hồ', sampleSentence: 'I study for an hour every evening.' },
    { id: 'sw-102', stageId: 1, band: '3.0', word: 'comfortable', ipa: '/ˈkʌmf.tə.bəl/', stressGuide: 'Nhấn âm 1 (3 âm tiết, KHÔNG phải 4!)', commonVnError: 'Đọc chậm thành /kɒm-fɔː-tə-bồ/.', meaning: 'thoải mái', sampleSentence: 'This quiet desk feels comfortable.' },
    { id: 'sw-103', stageId: 1, band: '3.0', word: 'clothes', ipa: '/kləʊðz/', stressGuide: '1 âm tiết — âm đuôi /ðz/', commonVnError: 'Đọc thành 2 âm tiết "cờ-lô-thịt".', meaning: 'quần áo', sampleSentence: 'I prefer simple, comfortable clothes.' },
    { id: 'sw-104', stageId: 1, band: '3.5', word: 'interesting', ipa: '/ˈɪn.trə.stɪŋ/', stressGuide: 'Nhấn âm 1 (3 âm tiết khi nói nhanh)', commonVnError: 'Nhấn sai âm 3 thành "in-te-RÉS-ting".', meaning: 'thú vị', sampleSentence: 'That lecture was surprisingly interesting.' },
    { id: 'sw-105', stageId: 1, band: '3.5', word: 'vegetable', ipa: '/ˈvedʒ.tə.bəl/', stressGuide: 'Nhấn âm 1 (3 âm tiết)', commonVnError: 'Đọc dư 4 âm tiết "ve-ge-ta-bồ".', meaning: 'rau củ', sampleSentence: 'Fresh vegetables support good health.' },

    { id: 'sw-201', stageId: 2, band: '4.0', word: 'schedule', ipa: '/ˈʃedʒ.uːl/', stressGuide: 'UK /ˈʃedʒ.uːl/ · US /ˈskedʒ.uːl/', commonVnError: 'Bỏ mất âm /dʒ/ giữa từ.', meaning: 'lịch trình', sampleSentence: 'I follow a realistic study schedule.' },
    { id: 'sw-202', stageId: 2, band: '4.5', word: 'environment', ipa: '/ɪnˈvaɪ.rən.mənt/', stressGuide: 'Nhấn âm 2 /ˈvaɪ/ — giữ âm /n/ cuối', commonVnError: 'Quên âm /n/ trước "m" hoặc âm /t/ cuối.', meaning: 'môi trường', sampleSentence: 'A quiet environment boosts concentration.' },
    { id: 'sw-203', stageId: 2, band: '4.5', word: 'colleague', ipa: '/ˈkɒl.iːɡ/', stressGuide: 'Nhấn âm 1, đuôi /iːɡ/ dài', commonVnError: 'Đọc lẫn với "college" (/ˈkɒl.ɪdʒ/).', meaning: 'đồng nghiệp', sampleSentence: 'My colleague recommended this book.' },
    { id: 'sw-204', stageId: 2, band: '5.0', word: 'develop', ipa: '/dɪˈvel.əp/', stressGuide: 'Nhấn âm 2 /ˈvel/', commonVnError: 'Nhấn nhầm âm 1 thành "DÉ-ve-lớp".', meaning: 'phát triển', sampleSentence: 'Consistent reading develops intuition.' },
    { id: 'sw-205', stageId: 2, band: '5.0', word: 'receipt', ipa: '/rɪˈsiːt/', stressGuide: 'Nhấn âm 2 — chữ "p" CÂM', commonVnError: 'Phát âm cả chữ "p" cuối.', meaning: 'biên lai', sampleSentence: 'Always keep your payment receipt.' },

    { id: 'sw-301', stageId: 3, band: '5.5', word: 'determine', ipa: '/dɪˈtɜː.mɪn/', stressGuide: 'Nhấn âm 2 /ˈtɜː/, đuôi /mɪn/', commonVnError: 'Đọc đuôi "-mine" thành /maɪn/.', meaning: 'xác định, quyết định', sampleSentence: 'Habits determine long-term fluency.' },
    { id: 'sw-302', stageId: 3, band: '6.0', word: 'archive', ipa: '/ˈɑː.kaɪv/', stressGuide: 'Nhấn âm 1 — "ch" đọc là /k/', commonVnError: 'Đọc "ch" thành /tʃ/.', meaning: 'kho lưu trữ', sampleSentence: 'Your mistake archive saves every error.' },
    { id: 'sw-303', stageId: 3, band: '6.0', word: 'chaos', ipa: '/ˈkeɪ.ɒs/', stressGuide: 'Nhấn âm 1 — "ch" đọc /k/, /eɪ/', commonVnError: 'Đọc thành /tʃaʊs/.', meaning: 'sự hỗn loạn', sampleSentence: 'Clear planning prevents exam chaos.' },
    { id: 'sw-304', stageId: 3, band: '6.5', word: 'debt', ipa: '/det/', stressGuide: '1 âm tiết — chữ "b" CÂM', commonVnError: 'Bật âm /b/ trước /t/.', meaning: 'khoản nợ', sampleSentence: 'Sleep debt weakens memory retention.' },
    { id: 'sw-305', stageId: 3, band: '6.5', word: 'thorough', ipa: '/ˈθʌr.ə/', stressGuide: 'Nhấn âm 1, /θ/ đẩy gió nhẹ', commonVnError: 'Đọc thành "through" (/θruː/).', meaning: 'kỹ lưỡng', sampleSentence: 'Do a thorough review every Sunday.' },

    { id: 'sw-401', stageId: 4, band: '7.0', word: 'genre', ipa: '/ˈʒɒn.rə/', stressGuide: 'Bắt đầu âm /ʒ/ mềm (như "gi" tiếng Pháp)', commonVnError: 'Đọc cứng thành /dʒen-rờ/.', meaning: 'thể loại', sampleSentence: 'What genre of books do you enjoy?' },
    { id: 'sw-402', stageId: 4, band: '7.0', word: 'gauge', ipa: '/ɡeɪdʒ/', stressGuide: '1 âm tiết /ɡeɪdʒ/', commonVnError: 'Đọc sai nguyên âm thành /ɡaʊdʒ/.', meaning: 'đo lường, đánh giá', sampleSentence: 'Checkpoint tests gauge your readiness.' },
    { id: 'sw-403', stageId: 4, band: '7.0', word: 'entrepreneur', ipa: '/ˌɒn.trə.prəˈnɜːr/', stressGuide: 'Nhấn mạnh âm CUỐI /-ˈnɜːr/', commonVnError: 'Nhấn nhầm âm đầu.', meaning: 'doanh nhân khởi nghiệp', sampleSentence: 'Many entrepreneurs value autonomy.' },
    { id: 'sw-404', stageId: 4, band: '7.5', word: 'subtle', ipa: '/ˈsʌt.əl/', stressGuide: 'Chữ "b" CÂM — /ˈsʌt.əl/', commonVnError: 'Đọc thành /ˈsʌb-təl/.', meaning: 'tinh tế, sắc thái nhẹ', sampleSentence: 'Listen for subtle tone shifts.' },
    { id: 'sw-405', stageId: 4, band: '7.5', word: 'hierarchy', ipa: '/ˈhaɪə.rɑː.ki/', stressGuide: 'Nhấn âm 1 — "-chy" là /ki/', commonVnError: 'Đọc sai đuôi /tʃi/.', meaning: 'hệ thống phân cấp', sampleSentence: 'Respect the hierarchy of ideas.' },

    { id: 'sw-501', stageId: 5, band: '8.0', word: 'paradigm', ipa: '/ˈpær.ə.daɪm/', stressGuide: 'Chữ "g" CÂM — nhấn âm 1', commonVnError: 'Đọc thêm âm /ɡ/ cuối.', meaning: 'hệ hình tư duy', sampleSentence: 'Local-first apps shift the privacy paradigm.' },
    { id: 'sw-502', stageId: 5, band: '8.0', word: 'ubiquitous', ipa: '/juːˈbɪk.wɪ.təs/', stressGuide: 'Âm đầu /juː/, nhấn âm 2 /ˈbɪk/', commonVnError: 'Nhấn sai âm 1 hoặc thiếu /w/.', meaning: 'hiện diện khắp nơi', sampleSentence: 'Smartphones have become ubiquitous.' },
    { id: 'sw-503', stageId: 5, band: '8.0', word: 'ephemeral', ipa: '/ɪˈfem.ər.əl/', stressGuide: 'Nhấn âm 2 /ˈfem/, "ph" = /f/', commonVnError: 'Đọc ngang không có trọng âm.', meaning: 'phù du, nhất thời', sampleSentence: 'Online trends are often ephemeral.' },
    { id: 'sw-504', stageId: 5, band: '8.5', word: 'albeit', ipa: '/ɔːlˈbiː.ɪt/', stressGuide: '3 âm tiết, nhấn âm 2 /ˈbiː/', commonVnError: 'Đọc lướt thành 2 âm.', meaning: 'dù rằng', sampleSentence: 'It is a slow, albeit reliable, journey.' },
    { id: 'sw-505', stageId: 5, band: '8.5', word: 'nuanced', ipa: '/ˈnjuː.ɑːnst/', stressGuide: 'Nhấn âm 1, giữ âm /t/ cuối', commonVnError: 'Mất âm đuôi /st/.', meaning: 'tinh tế, đa chiều', sampleSentence: 'Give a nuanced response in Part 3.' }
  ];

  // ==================== 5. SPEAKING TIER 2: SENTENCE SHADOWING (20 sentences) ====================
  S.speakingSentenceDrills = [
    { id: 'ss-101', stageId: 1, band: '2.5', en: 'I usually read English for twenty minutes every morning.', vi: 'Tôi thường đọc tiếng Anh 20 phút mỗi sáng.', chunking: 'I usually read English / for twenty minutes / every morning.', intonationTip: 'Hạ giọng nhẹ ở cuối câu trần thuật ("morning ↘").' },
    { id: 'ss-102', stageId: 1, band: '3.0', en: 'There is a quiet park opposite my house.', vi: 'Có một công viên yên tĩnh đối diện nhà tôi.', chunking: 'There is a quiet park / opposite my house.', intonationTip: 'Nối âm nhẹ "There is a" → /ðeərɪzə/.' },
    { id: 'ss-103', stageId: 1, band: '3.0', en: 'Where does your brother work right now?', vi: 'Anh trai bạn hiện làm việc ở đâu?', chunking: 'Where does your brother / work right now?', intonationTip: 'Câu hỏi Wh- hạ giọng ở cuối ("now ↘").' },
    { id: 'ss-104', stageId: 1, band: '3.5', en: 'Every mistake helps me remember the rule better.', vi: 'Mỗi lỗi sai giúp tôi nhớ quy tắc tốt hơn.', chunking: 'Every mistake / helps me remember / the rule better.', intonationTip: 'Nhấn từ khóa mang nghĩa: mistake, remember, better.' },

    { id: 'ss-201', stageId: 2, band: '4.0', en: 'I have been practicing speaking since last September.', vi: 'Tôi đã luyện nói liên tục từ tháng Chín năm ngoái.', chunking: 'I have been practicing speaking / since last September.', intonationTip: '"have been" đọc nhanh, nhẹ hơn "practicing speaking".' },
    { id: 'ss-202', stageId: 2, band: '4.5', en: 'I used to translate every word, but now I think faster.', vi: 'Trước đây tôi hay dịch từng từ, nhưng giờ tôi nghĩ nhanh hơn.', chunking: 'I used to translate every word, / but now / I think faster.', intonationTip: 'Ngắt nhịp ngắn sau dấu phẩy, nâng nhẹ ở "word ↗" để báo còn ý sau.' },
    { id: 'ss-203', stageId: 2, band: '5.0', en: 'You do not have to rush when answering simple questions.', vi: 'Bạn không cần vội khi trả lời câu hỏi đơn giản.', chunking: 'You do not have to rush / when answering / simple questions.', intonationTip: 'Nhấn rõ "do not have to" (không cần thiết).' },
    { id: 'ss-204', stageId: 2, band: '5.0', en: 'As soon as I finish work, I review ten flashcards.', vi: 'Ngay khi làm xong, tôi ôn mười thẻ từ vựng.', chunking: 'As soon as I finish work, / I review / ten flashcards.', intonationTip: 'Nối "finish" với ý sau mạch lạc, không ngắt giữa "ten" và "flashcards".' },

    { id: 'ss-301', stageId: 3, band: '5.5', en: 'Although the passage looked dense, I found every key idea.', vi: 'Dù đoạn văn trông dày đặc, tôi vẫn tìm ra mọi ý chính.', chunking: 'Although the passage looked dense, / I found / every key idea.', intonationTip: 'Lên nhẹ giọng cuối vế 1 ("dense ↗"), hạ chắc giọng cuối vế 2.' },
    { id: 'ss-302', stageId: 3, band: '6.0', en: 'If I had checked my notes earlier, I would have avoided that error.', vi: 'Nếu kiểm tra ghi chú sớm hơn, tôi đã tránh được lỗi đó.', chunking: 'If I had checked my notes earlier, / I would have avoided / that error.', intonationTip: 'Rút gọn tự nhiên "would have" nghe gần giống /ˈwʊd.əv/.' },
    { id: 'ss-303', stageId: 3, band: '6.0', en: 'The number of remote learners has risen steadily over five years.', vi: 'Số người học từ xa tăng đều suốt 5 năm qua.', chunking: 'The number of remote learners / has risen steadily / over five years.', intonationTip: 'Nhấn rõ trọng âm ở "steadily" và giữ âm cuối /z/ của "learners / years".' },
    { id: 'ss-304', stageId: 3, band: '6.5', en: 'Consistent review contributes directly to building lasting fluency.', vi: 'Ôn tập đều đặn góp phần trực tiếp xây sự trôi chảy bền vững.', chunking: 'Consistent review / contributes directly / to building lasting fluency.', intonationTip: 'Đọc đều cụm "to building lasting fluency" không ngắt vụn.' },

    { id: 'ss-401', stageId: 4, band: '7.0', en: 'Not only does reading expand vocabulary, it sharpens critical thinking.', vi: 'Đọc không chỉ mở rộng vốn từ, nó còn mài giũa tư duy phản biện.', chunking: 'Not only does reading / expand vocabulary, / it sharpens / critical thinking.', intonationTip: 'Nhấn rõ cụm đảo ngữ "Not only does" để tạo điểm nhấn học thuật.' },
    { id: 'ss-402', stageId: 4, band: '7.0', en: 'Excessive screen time may contribute to reduced sleep among adolescents.', vi: 'Dùng màn hình quá mức có thể góp phần làm giảm giấc ngủ ở thanh thiếu niên.', chunking: 'Excessive screen time / may contribute to / reduced sleep / among adolescents.', intonationTip: 'Giữ giọng điềm tĩnh khách quan ở từ hedging "may".' },
    { id: 'ss-403', stageId: 4, band: '7.5', en: 'Only by analysing wrong answers can you eliminate repeat mistakes.', vi: 'Chỉ bằng cách phân tích đáp án sai bạn mới xóa bỏ lỗi lặp lại.', chunking: 'Only by analysing wrong answers / can you eliminate / repeat mistakes.', intonationTip: 'Ngắt dứt khoát trước "can you" để nghe mạch lạc.' },
    { id: 'ss-404', stageId: 4, band: '7.5', en: 'Remote work offers flexibility; however, it requires strong self-discipline.', vi: 'Làm từ xa mang lại linh hoạt; tuy nhiên, nó đòi hỏi tính tự kỷ luật cao.', chunking: 'Remote work offers flexibility; / however, / it requires / strong self-discipline.', intonationTip: 'Dừng nhẹ nửa giây trước và sau "however" cho đúng nhịp điệu diễn thuyết.' },

    { id: 'ss-501', stageId: 5, band: '8.0', en: 'It is imperative that public policy reconcile growth with sustainability.', vi: 'Điều cấp thiết là chính sách công phải dung hòa tăng trưởng với bền vững.', chunking: 'It is imperative / that public policy / reconcile growth / with sustainability.', intonationTip: 'Nhấn rõ "imperative" và "reconcile" để thể hiện độ sắc sảo Band 8.' },
    { id: 'ss-502', stageId: 5, band: '8.0', en: 'Tempting though quick fixes may be, genuine fluency demands patience.', vi: 'Dù mẹo nhanh hấp dẫn đến đâu, thành thạo thật sự đòi hỏi kiên nhẫn.', chunking: 'Tempting though quick fixes may be, / genuine fluency / demands patience.', intonationTip: 'Đẩy nhẹ năng lượng ở từ đầu "Tempting" cho câu nhượng bộ.' },
    { id: 'ss-503', stageId: 5, band: '8.5', en: 'Technology is far more likely to complement, rather than replace, educators.', vi: 'Công nghệ có nhiều khả năng bổ trợ hơn là thay thế người dạy.', chunking: 'Technology is far more likely / to complement, / rather than replace, / educators.', intonationTip: 'Ngắt nhẹ quanh "rather than replace" để tạo đối lập rõ rệt.' },
    { id: 'ss-504', stageId: 5, band: '8.5', en: 'The pilot yielded encouraging, albeit modest, long-term outcomes.', vi: 'Dự án thử nghiệm mang lại kết quả dài hạn tích cực, dù còn khiêm tốn.', chunking: 'The pilot yielded / encouraging, / albeit modest, / long-term outcomes.', intonationTip: 'Hạ giọng thấp nhẹ khi nói cụm xen giữa "albeit modest" (parenthetical tone!).' }
  ];

  // ==================== 6. APPEND +3 FULL SPEAKING MODULES (total 8) ====================
  const extraSpeaking = [
    {
      id: 's-6', stageId: 1, band: '3.5 → 5.0', part: 'Part 1 · Khởi động',
      title: 'Hometown & Favourite Weather',
      prompt: 'Do you like the weather in your hometown? Why or why not?',
      cueBullets: ['Nêu rõ thích hay không thích (chọn 1 hướng rõ)', 'Dùng 1–2 tính từ miêu tả khí hậu/thời tiết', 'Kể 1 hoạt động bạn thích làm vào mùa đó'],
      structureGuide: [
        'Bước 1: Overall, I am quite fond of ... in my hometown.',
        'Bước 2: There are usually ... / It tends to be ...',
        'Bước 3: I especially enjoy ... because ...'
      ],
      targetKeywords: ['mild', 'climate', 'comfortable', 'seasons', 'tropical', 'refreshing'],
      sampleBand6: 'Yes, I like the weather in my hometown. It is sunny and warm most of the year. Sometimes it rains a lot in summer, which makes traffic bad, but winter is very nice.',
      sampleBand8: 'Overall, I am fairly fond of the climate in my hometown. Being tropical, it can get quite humid during peak summer, yet the cool autumn breezes feel wonderfully refreshing. That is usually when I spend more time cycling outdoors or reading by an open window.',
      whyBand8Wins: [
        'Phân biệt đúng "climate" (khí hậu chung) và tránh lặp "very nice".',
        'Dùng mệnh đề phân từ gọn: "Being tropical, it can get quite humid..."',
        'Nâng cấp miêu tả cảm giác: "cool autumn breezes feel wonderfully refreshing".'
      ],
      shadowSentences: [
        'Overall, I am fairly fond of the climate in my hometown.',
        'Being tropical, it can get quite humid during peak summer.',
        'The cool autumn breezes feel wonderfully refreshing.'
      ]
    },
    {
      id: 's-7', stageId: 3, band: '6.0 → 7.5', part: 'Part 2 · Cue Card',
      title: 'Describe a Study Tool or App That Changed How You Learn',
      prompt: 'Describe an app or website that has significantly helped you improve a skill.',
      cueBullets: ['What the app is and when you discovered it', 'Which features you use most often', 'How it differs from old methods', 'Why you would keep using it'],
      structureGuide: [
        'Bước 1: One digital tool that transformed my learning is ...',
        'Bước 2: Unlike traditional methods, it combines ... with ...',
        'Bước 3: What I value most is that ... (Câu chẻ!)'
      ],
      targetKeywords: ['transform', 'spaced repetition', 'private', 'consistent', 'feedback', 'indispensable'],
      sampleBand6: 'I want to talk about an English app I use on my laptop. It has vocabulary, grammar, and listening exercises. Whenever I get an answer wrong, it tells me why. It is much better than just reading a paper book.',
      sampleBand8: 'One study tool that genuinely transformed my English is a private, offline study desk I keep on my laptop. Unlike conventional textbooks, it integrates grammar explanations, four-skill drills, and a dedicated mistake archive. What I value most is the instant breakdown of why each wrong option fails—something that has kept my progress remarkably consistent without distracting ads.',
      whyBand8Wins: [
        'Dùng câu chẻ chuẩn Band 8: "What I value most is the instant breakdown...".',
        'Tương phản sắc nét với "Unlike conventional textbooks, ...".',
        'Collocation tự nhiên: "dedicated mistake archive", "remarkably consistent".'
      ],
      shadowSentences: [
        'One study tool that genuinely transformed my English is my private study desk.',
        'Unlike conventional textbooks, it integrates four-skill drills with a mistake archive.',
        'What I value most is the instant breakdown of why each wrong option fails.'
      ]
    },
    {
      id: 's-8', stageId: 4, band: '7.5 → 8.5', part: 'Part 3 · Thảo luận sâu',
      title: 'Modern Urban Lifestyle & Sleep Health',
      prompt: 'Why do so many young professionals struggle to get enough sleep in large cities?',
      cueBullets: ['Nêu 2 nguyên nhân chính (áp lực công việc + thiết bị số)', 'Giải thích vòng lặp nhân quả (consequently / in turn)', 'Đề xuất 1 giải pháp cá nhân hoặc doanh nghiệp thực tế'],
      structureGuide: [
        'Bước 1: It appears to stem from a combination of ... and ...',
        'Bước 2: This trend, in turn, undermines ...',
        'Bước 3: Pragmatically speaking, employers should ...'
      ],
      targetKeywords: ['chronic', 'blur', 'sedentary', 'exacerbate', 'pragmatic', 'well-being'],
      sampleBand6: 'Young people in big cities work very late and look at their phones in bed. They also commute far every day. This makes them tired and stressed.',
      sampleBand8: 'Chronic sleep deprivation among urban professionals appears to stem from both cultural and digital pressures. Long commutes and after-hours messaging blur the boundary between work and rest, while late-night scrolling stimulates the brain and delays deep sleep. This cycle, in turn, exacerbates daytime fatigue and careless decision-making. Pragmatically, setting firm offline windows could substantially restore both productivity and well-being.',
      whyBand8Wins: [
        'Mở đầu hedging chuẩn học thuật: "appears to stem from...".',
        'Liên kết ẩn tinh tế: "This cycle, in turn, exacerbates...".',
        'Kết bằng giải pháp cân bằng và collocation đắt: "firm offline windows", "daytime fatigue".'
      ],
      shadowSentences: [
        'Chronic sleep deprivation appears to stem from both cultural and digital pressures.',
        'After-hours messaging blurs the boundary between work and rest.',
        'This cycle, in turn, exacerbates daytime fatigue and careless decision-making.'
      ]
    }
  ];
  extraSpeaking.forEach((m) => {
    if (!S.speaking.some((x) => x.id === m.id)) S.speaking.push(m);
  });

  // ==================== 7. READING THEORY (5 cards) + 3 MORE PASSAGES (total 8) ====================
  S.readingTheory = [
    {
      title: '1. Quy trình 3 bước đọc IELTS Reading (Skimming → Scanning → Close Reading)',
      summary: 'Không đọc dịch từng chữ từ đầu đến cuối! (1) Skim 60–90 giây đọc tiêu đề + câu đầu mỗi đoạn để nắm bản đồ bài. (2) Đọc câu hỏi, gạch chân từ khóa khó thay thế (tên riêng, năm, số liệu, thuật ngữ). (3) Scan tìm đúng đoạn chứa paraphrase của từ khóa, sau đó đọc kỹ 2 câu trước–sau để chốt đáp án.'
    },
    {
      title: '2. Phân biệt chuẩn xác TRUE / FALSE / NOT GIVEN (và YES / NO / NG)',
      summary: 'TRUE/YES = khớp 100% ý nghĩa với bài (thường paraphrase). FALSE/NO = MÂU THUẪN trực tiếp (ngược chủ thể, ngược thì, ngược tính từ, sai phạm vi "all" vs "some"). NOT GIVEN = bài không đủ dữ kiện để kết luận đúng hay sai — TUYỆT ĐỐI không tự suy diễn ngoài văn bản!'
    },
    {
      title: '3. Chiến thuật Matching Headings không dính bẫy chi tiết phụ',
      summary: 'Heading đúng phải bao trùm Ý CHÍNH cả đoạn (thường nằm ở câu 1–2 hoặc câu kết đoạn), không phải 1 ví dụ nhỏ lặp lại đúng 1 từ hiếm. Mẹo: tự tóm tắt đoạn văn thành 5–7 chữ tiếng Việt TRƯỚC khi nhìn danh sách Headings.'
    },
    {
      title: '4. Cách làm Summary Completion & Bắt Paraphrase',
      summary: 'Xác định TRƯỚC từ loại cần điền (N/V/Adj/Adv), số ít hay số nhiều, và đọc giới hạn từ ("NO MORE THAN TWO WORDS"). Nhớ luôn kiểm tra hòa hợp ngữ pháp khi ghép từ vào chỗ trống!'
    },
    {
      title: '5. Chiến thuật Passage 3 Band 8.0+ (Sắc thái & Giọng điệu tác giả)',
      summary: 'Chú ý các từ giới hạn và phản biện: albeit, nonetheless, scarcely, merely, ostensibly, supposedly, while conceding that... Đáp án Passage 3 thường đánh vào việc phân biệt quan điểm tác giả với quan điểm người khác được trích dẫn!'
    }
  ];

  const extraReading = [
    {
      id: 'r-6', stageId: 2, band: '5.5',
      title: 'How Public Libraries Are Reinventing Themselves',
      subtitle: 'Luyện kỹ năng chọn Tiêu đề đoạn (Matching Headings) và đọc hiểu vai trò xã hội.',
      paragraphs: [
        { label: 'A', text: 'When e-books first became popular, many commentators predicted that physical libraries would quickly disappear. Yet attendance figures in numerous cities tell a far more resilient story.' },
        { label: 'B', text: 'Rather than functioning merely as silent book warehouses, modern libraries now host free coding workshops, language clubs, and quiet coworking desks with high-speed internet.' },
        { label: 'C', text: 'For low-income students and remote workers alike, these civic spaces offer something commercial cafés cannot easily match: equal access to knowledge and quiet focus without any obligation to spend money.' }
      ],
      paraphraseMap: [
        { questionTerm: 'disappear', passageTerm: 'become obsolete / vanish', meaning: 'Biến mất' },
        { questionTerm: 'merely', passageTerm: 'only / just', meaning: 'Chỉ đơn thuần là' },
        { questionTerm: 'no obligation to spend', passageTerm: 'free access without buying', meaning: 'Không bắt buộc chi tiền' }
      ],
      questions: [
        {
          id: 'r6-q1', category: 'reading', topic: 'Matching Heading [A]',
          prompt: 'Which heading best fits paragraph [A]?',
          options: ['A wrong prediction about the end of libraries', 'How to buy cheap e-books', 'Why libraries stopped buying novels', 'The oldest library in Europe'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: Đoạn [A] nêu dự đoán thư viện sẽ biến mất khi có e-book, rồi phản bác bằng thực tế lượng người đến vẫn bền bỉ.',
            'Sai: Không hướng dẫn mua e-book.',
            'Sai: Không nói ngừng mua tiểu thuyết.',
            'Sai: Không nhắc lịch sử thư viện châu Âu.'
          ],
          ruleSummary: 'Tìm cặp đối lập: "predicted... disappear" ↔ "Yet... resilient story".',
          ieltsTip: 'Tự tóm tắt ý cả đoạn trong 5 từ trước khi nhìn phương án.'
        },
        {
          id: 'r6-q2', category: 'reading', topic: 'Matching Heading [B]',
          prompt: 'Which heading best fits paragraph [B]?',
          options: ['Closing quiet reading rooms', 'Expanding beyond books into community services', 'Charging high fees for Wi-Fi', 'Replacing librarians with robots'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Ngược nghĩa — thư viện vẫn giữ bàn làm việc yên tĩnh.',
            'Đúng: Đoạn [B] liệt kê lớp lập trình miễn phí, CLB ngoại ngữ và bàn coworking.',
            'Sai: Workshops đều miễn phí.',
            'Sai: Không nhắc robot.'
          ],
          ruleSummary: 'Cấu trúc "Rather than merely X, Y now..." nhấn mạnh sự mở rộng chức năng.',
          ieltsTip: 'Từ "merely" (= chỉ) luôn báo hiệu tác giả sắp đưa ra bức tranh rộng hơn.'
        },
        {
          id: 'r6-q3', category: 'reading', topic: 'So sánh với quán cà phê',
          prompt: 'According to paragraph [C], what advantage do libraries hold over commercial cafés?',
          options: ['Free hot coffee', 'Quiet access without requiring payment', 'Longer music playlists', 'Later midnight hours'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Không nhắc cà phê miễn phí.',
            'Đúng: "equal access to knowledge and quiet focus without any obligation to spend money."',
            'Sai: Không nhắc nhạc.',
            'Sai: Không nhắc giờ mở cửa nửa đêm.'
          ],
          ruleSummary: 'without any obligation to = don\'t have to (không bắt buộc phải).',
          ieltsTip: 'Đọc kỹ phần sau dấu hai chấm (:) — đó thường là giải thích trực tiếp.'
        },
        {
          id: 'r6-q4', category: 'reading', topic: 'Từ vựng trong ngữ cảnh',
          prompt: 'In paragraph [A], "resilient" most nearly means:',
          options: ['Fragile and weak', 'Strong and able to recover/endure', 'Expensive', 'Unpopular'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Trái nghĩa hoàn toàn.',
            'Đúng: Trái với dự đoán biến mất, thư viện trụ vững bền bỉ.',
            'Sai: Không nói về giá.',
            'Sai: Trái nghĩa với số lượng người đến.'
          ],
          ruleSummary: 'resilient = durable, adaptable, bouncing back.',
          ieltsTip: 'Dựa vào từ "Yet" để suy ra tính từ mang nghĩa tích cực trái ngược "disappear".'
        }
      ]
    },
    {
      id: 'r-7', stageId: 3, band: '6.5',
      title: 'The Science of Micro-Breaks and Workplace Focus',
      subtitle: 'Luyện đọc hiểu quan hệ nguyên nhân–kết quả và phân biệt điều kiện áp dụng.',
      paragraphs: [
        { label: 'A', text: 'For decades, productivity culture glorified uninterrupted marathon sessions at a desk. Recent occupational psychology studies, however, challenge that assumption, suggesting that brief five-minute "micro-breaks" every hour actually sustain mental alertness longer.' },
        { label: 'B', text: 'Not all breaks deliver equal restoration. Stepping away from screens to stretch, look at distant trees, or sip water replenishes attention reserves, whereas scrolling social media feeds keeps visual processing circuits fatigued.' },
        { label: 'C', text: 'Crucially, researchers note that micro-breaks prevent fatigue from accumulating but cannot compensate for chronic sleep debt or chaotic scheduling.' }
      ],
      paraphraseMap: [
        { questionTerm: 'glorified', passageTerm: 'praised / admired strongly', meaning: 'Ca ngợi, đề cao' },
        { questionTerm: 'replenishes', passageTerm: 'refills / restores', meaning: 'Nạp lại, hồi phục' },
        { questionTerm: 'cannot compensate for', passageTerm: 'cannot make up for', meaning: 'Không thể bù đắp cho' }
      ],
      questions: [
        {
          id: 'r7-q1', category: 'reading', topic: 'True / False / Not Given',
          prompt: 'Recent psychology studies support working nonstop for four hours without a break.',
          options: ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE only in summer'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Trái ngược hoàn toàn với kết quả nghiên cứu đoạn [A].',
            'Đúng: FALSE — nghiên cứu bác bỏ ("challenge that assumption") làm việc liên tục không nghỉ.',
            'Sai: Bài nói rất rõ.',
            'Sai: Không giới hạn mùa.'
          ],
          ruleSummary: 'challenge an assumption = phản bác / nghi ngờ một quan niệm cũ.',
          ieltsTip: 'Ghi nhớ động từ "challenge" (phản biện), "question" (đặt nghi vấn) trong Reading.'
        },
        {
          id: 'r7-q2', category: 'reading', topic: 'Nghỉ ngơi hiệu quả vs kém hiệu quả',
          prompt: 'Which break activity is described as LEAST restorative?',
          options: ['Stretching away from the desk', 'Looking at distant trees', 'Scrolling social media feeds', 'Sipping water'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Kéo giãn cơ giúp nạp lại sự tập trung.',
            'Sai: Nhìn xa ra cây xanh giúp thư giãn mắt và não.',
            'Đúng: "whereas scrolling social media feeds keeps visual processing circuits fatigued."',
            'Sai: Uống nước là hoạt động phục hồi tích cực.'
          ],
          ruleSummary: 'Từ nối "whereas" tách biệt giải pháp tốt vs phản tác dụng.',
          ieltsTip: 'Rút ra mẹo học thật: nghỉ 5 phút hãy rời màn hình, đừng lướt TikTok!'
        },
        {
          id: 'r7-q3', category: 'reading', topic: 'Giới hạn nghiên cứu',
          prompt: 'According to paragraph [C], what can micro-breaks NOT fix?',
          options: ['Eye dryness', 'Short five-minute distractions', 'Chronic sleep debt and chaotic schedules', 'Water shortage'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Không nói riêng khô mắt.',
            'Sai: Không phải vấn đề chính.',
            'Đúng: "cannot compensate for chronic sleep debt or chaotic scheduling."',
            'Sai: Không đề cập thiếu nước sinh hoạt.'
          ],
          ruleSummary: 'compensate for = make up for (bù đắp cho).',
          ieltsTip: 'Đọc kỹ câu cuối đoạn — tác giả thường nêu giới hạn (caveat) ở đó.'
        },
        {
          id: 'r7-q4', category: 'reading', topic: 'Từ vựng trong ngữ cảnh',
          prompt: 'In paragraph [B], "replenishes" is closest in meaning to:',
          options: ['Destroys', 'Restores / refills', 'Ignores', 'Measures'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Ngược nghĩa.',
            'Đúng: Nghỉ đúng cách giúp "nạp lại / phục hồi" nguồn năng lượng chú ý.',
            'Sai: Sai nghĩa.',
            'Sai: Sai nghĩa.'
          ],
          ruleSummary: 'replenish attention / energy / reserves = refill, restore.',
          ieltsTip: 'Có thể tái sử dụng cụm "replenish attention reserves" trong Writing Task 2!'
        }
      ]
    },
    {
      id: 'r-8', stageId: 5, band: '8.0+',
      title: 'The Illusion of Objectivity in Algorithmic Hiring',
      subtitle: 'Passage 3 Band 8.0–8.5: Phân biệt quan điểm, hàm ý phê phán và bẫy tính từ C2.',
      paragraphs: [
        { label: 'A', text: 'Faced with thousands of online applications, corporations increasingly deploy screening algorithms marketed as impartial, efficient alternatives to human reviewers. Ostensibly, removing human intuition should eliminate bias.' },
        { label: 'B', text: 'In practice, however, machine-learning models derive their criteria from historical hiring records. Where past recruitment favoured a narrow demographic, algorithms risk encoding—and scaling—those exact disparities under a veneer of mathematical neutrality.' },
        { label: 'C', text: 'This reality does not demand rejecting automation wholesale. Rather, ethicists contend that algorithmic screening warrants independent auditing and human oversight so efficiency gains do not come at the expense of equitable opportunity.' }
      ],
      paraphraseMap: [
        { questionTerm: 'unbiased', passageTerm: 'impartial', meaning: 'Khách quan, không thiên vị' },
        { questionTerm: 'seemingly / on the surface', passageTerm: 'ostensibly', meaning: 'Bề ngoài có vẻ như' },
        { questionTerm: 'disguise', passageTerm: 'veneer of neutrality', meaning: 'Lớp vỏ bọc trung lập' }
      ],
      questions: [
        {
          id: 'r8-q1', category: 'reading', topic: 'Sắc thái của "ostensibly"',
          prompt: 'Why does the author use the word "Ostensibly" in paragraph [A]?',
          options: ['To express absolute certainty', 'To signal that the claim may be misleading in reality', 'To praise software marketers', 'To introduce historical dates'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Trái ngược — "ostensibly" mang tính nghi ngờ/mỉa mai nhẹ.',
            'Đúng: "Ostensibly" (= bề ngoài có vẻ là vậy) báo trước ngay rằng thực tế đoạn [B] sẽ phản bác giả định này.',
            'Sai: Tác giả đang phê phán lời quảng bá.',
            'Sai: Không giới thiệu ngày tháng lịch sử.'
          ],
          ruleSummary: 'ostensibly / seemingly / supposedly = bề ngoài có vẻ đúng (nhưng thực tế thường khác).',
          ieltsTip: 'Bắt được giọng điệu hoài nghi trong 1 trạng từ là kỹ năng đặc trưng của Reading Band 8.5.'
        },
        {
          id: 'r8-q2', category: 'reading', topic: 'Nguồn gốc thiên lệch thuật toán',
          prompt: 'Why can screening algorithms reproduce historical bias?',
          options: ['They randomly delete half of resumes', 'They learn criteria from past hiring data that may already be skewed', 'They ignore all education degrees', 'Computers dislike typing'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Không nói xóa ngẫu nhiên.',
            'Đúng: "machine-learning models derive their criteria from historical hiring records... encoding—and scaling—those exact disparities".',
            'Sai: Không nói bỏ qua bằng cấp.',
            'Sai: Vô lý.'
          ],
          ruleSummary: 'derive A from B = rút ra tiêu chí A từ nguồn B.',
          ieltsTip: 'Hiểu mối liên hệ "historical data → encoding disparities" giải quyết cả câu hỏi suy luận khó.'
        },
        {
          id: 'r8-q3', category: 'reading', topic: 'Yes / No / Not Given',
          prompt: 'The author believes companies should completely ban algorithmic hiring tools.',
          options: ['YES', 'NO', 'NOT GIVEN', 'YES in paragraph C'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Trái với câu mở đầu đoạn [C].',
            'Đúng: NO — "This reality does not demand rejecting automation wholesale." (thay vào đó cần kiểm toán độc lập & giám sát con người).',
            'Sai: Có nêu rõ quan điểm.',
            'Sai: Đoạn [C] kêu gọi giám sát, không kêu gọi cấm hoàn toàn.'
          ],
          ruleSummary: 'rejecting wholesale = từ chối toàn bộ.',
          ieltsTip: 'Từ cực đoan "completely ban" gần như luôn là NO nếu tác giả đề xuất kiểm soát/cân bằng.'
        },
        {
          id: 'r8-q4', category: 'reading', topic: 'Thành ngữ "at the expense of"',
          prompt: 'What does "at the expense of equitable opportunity" mean in paragraph [C]?',
          options: ['At a very cheap price', 'While causing harm or loss to fair opportunity', 'By paying candidates a bonus', 'Without using math'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Không mang nghĩa tiền bạc giá rẻ.',
            'Đúng: "at the expense of X" = đánh đổi bằng cái giá là gây tổn hại cho X (cơ hội công bằng).',
            'Sai: Sai nghĩa hoàn toàn.',
            'Sai: Sai nghĩa.'
          ],
          ruleSummary: 'at the expense of = bằng cái giá làm tổn hại đến.',
          ieltsTip: 'Rất đắt giá khi dùng trong Writing Task 2: "economic growth must not come at the expense of health".'
        }
      ]
    }
  ];
  extraReading.forEach((r) => {
    if (!S.reading.some((x) => x.id === r.id)) S.reading.push(r);
  });

  // ==================== 8. WRITING THEORY (5 cards) + 3 MORE PROMPTS (total 8) ====================
  S.writingTheory = [
    {
      title: '1. Kiến trúc chuẩn Task 1 — Biểu đồ & Bảng số liệu (4 đoạn)',
      summary: 'Đoạn 1 Intro (1 câu paraphrase đề). Đoạn 2 Overview (2 câu nêu xu hướng chính + cao nhất/thấp nhất — TUYỆT ĐỐI KHÔNG chèn số cụ thể!). Đoạn 3 Body 1 (nhóm tăng / đối tượng chính). Đoạn 4 Body 2 (nhóm giảm / đối chiếu so sánh dùng whereas, by contrast, that of / those of).'
    },
    {
      title: '2. Kiến trúc chuẩn Task 1 — Process (Quy trình) & Map',
      summary: 'Process luôn dùng CHỦ YẾU câu bị động (HTĐ: is collected, is crushed, is melted) kết hợp từ nối trình tự (Initially, Subsequently, Following this, Once V3, Finally). Tránh viết "we / people put bottles". Map dùng thì quá khứ/hiện tại hoàn thành (was demolished, has been converted into).'
    },
    {
      title: '3. 4 Dạng đề Task 2 & Cách giữ mạch lạc Band 8.0',
      summary: '(1) Opinion (Agree/Disagree): lập trường xuyên suốt từ Intro → Body → Conclusion. (2) Discussion + Opinion: mỗi Body 1 quan điểm, nêu rõ mình nghiêng về bên nào. (3) Problem & Solution: nối chặt nguyên nhân với giải pháp tương ứng. (4) Two-part Question: trả lời cân bằng cả 2 câu hỏi, mỗi câu 1 Body.'
    },
    {
      title: '4. Công thức nâng câu viết từ Band 6.5 → 8.0+',
      summary: 'Thay vì lặp "Firstly / Moreover / In conclusion" cơ học ở đầu mọi câu, hãy dùng (a) Nominalisation (people consume more → rising consumption), (b) Hedging (may, tends to, appears to), (c) Concession (albeit, much as, admittedly), và (d) Referencing (This shift, Such measures, The former/latter).'
    },
    {
      title: '5. Checklist tự chấm 4 tiêu chí Writing (TA/TR · CC · LR · GRA)',
      summary: 'TR: đã trả lời đủ yêu cầu, có lập luận sâu & ví dụ? CC: mỗi đoạn có đúng 1 ý chính, không Comma Splice? LR: có collocation chuẩn, không nhầm affect/effect, không lặp từ? GRA: đa dạng Simple/Compound/Complex, không lỗi S–V, mạo từ, nội động từ bị động?'
    }
  ];

  const extraWriting = [
    {
      id: 'w-6', stageId: 3, band: '6.5 → 7.5',
      taskType: 'IELTS Writing Task 1 (Process Diagram)',
      title: 'Quy trình 5 bước tái chế chai nhựa (Plastic Bottle Recycling)',
      minWords: 150,
      prompt: 'The diagram summarises how discarded plastic bottles are transformed into reusable consumer products. Write a report describing each stage clearly using passive voice and sequencing language.',
      processSteps: [
        '1. Collection: Used bottles are collected from recycling bins.',
        '2. Sorting: Workers and optical scanners sort bottles by plastic type and colour.',
        '3. Crushing & Washing: Sorted bottles are crushed into small flakes and thoroughly washed.',
        '4. Melting & Pelletising: Clean flakes are melted and reshaped into raw plastic pellets.',
        '5. Manufacturing: Pellets are heated and moulded into new bottles, bags, or clothing fibres.'
      ],
      structureOutline: [
        'Intro: Paraphrase đề bài (The diagram illustrates the linear process whereby...).',
        'Overview: Nêu tổng số bước (5 stages), điểm bắt đầu (collected) và điểm kết thúc (reusable products).',
        'Body 1 (Bước 1–3): Thu gom → phân loại → nghiền & rửa.',
        'Body 2 (Bước 4–5): Nung chảy tạo hạt → sản xuất sản phẩm mới.'
      ],
      band8Phrases: ['the process comprises', 'initially', 'subsequently', 'once sorted', 'are transformed into', 'ultimately'],
      modelBand6: 'The diagram shows how people recycle plastic bottles. First people put bottles in bins. Then workers sort them. After that machines crush and wash them into small pieces. Finally they melt them to make new bottles and bags.',
      modelBand8: 'The diagram illustrates the five-stage linear process through which discarded plastic bottles are recycled into new consumer goods. Overall, the procedure begins with household collection and culminates in the manufacture of reusable items such as bottles, bags, and synthetic fabrics.\n\nInitially, used plastic bottles are gathered from designated recycling bins and transported to a sorting facility, where optical scanners and staff separate them by colour and resin type. Once sorted, the bottles are fed into heavy machinery to be crushed into tiny flakes, which are subsequently washed thoroughly to remove impurities.\n\nIn the final stages, the cleansed flakes are melted down and formed into uniform raw plastic pellets. Ultimately, these pellets are reheated and moulded into finished products, thereby completing the recycling loop and curbing demand for virgin plastic.',
      upgradeNotes: [
        'Chuyển hoàn toàn sang câu bị động chuẩn Task 1 Process ("are gathered", "are fed", "are reheated and moulded").',
        'Dùng mệnh đề rút gọn "Once sorted" và cụm từ nối C1 ("culminates in", "subsequently", "thereby completing").'
      ]
    },
    {
      id: 'w-7', stageId: 4, band: '7.5',
      taskType: 'IELTS Writing Task 2 (Problem & Solution)',
      title: 'Thiếu ngủ & Căng thẳng kéo dài ở người trẻ đô thị',
      minWords: 220,
      prompt: 'Sleep deprivation and chronic stress have become increasingly prevalent among young adults in major cities. What are the main causes of this problem, and what practical measures can address it?',
      structureOutline: [
        'Intro: Paraphrase thực trạng + giới thiệu sẽ bàn 2 nguyên nhân và 2 giải pháp khả thi.',
        'Body 1 (Causes): Văn hóa làm việc ngoài giờ + xao nhãng kỹ thuật số ban đêm.',
        'Body 2 (Solutions): Chính sách quyền ngắt kết nối của doanh nghiệp + giáo dục vệ sinh giấc ngủ.',
        'Conclusion: Khẳng định giải pháp phối hợp cá nhân – tổ chức.'
      ],
      band8Phrases: ['stem from', 'blur boundaries', 'exacerbate', 'viable measure', 'alleviate strain', 'sustainable well-being'],
      modelBand6: 'Young people in big cities sleep very little and feel stressed. The reasons are working long hours and using phones late at night. To solve this, companies should let workers rest and young people should turn off phones early.',
      modelBand8: 'Chronic sleep deprivation and elevated stress have become pervasive concerns among young urbanites. This phenomenon stems chiefly from hyper-connected work cultures and evening screen habits, yet targeted institutional and personal measures can substantially alleviate its toll.\n\nTwo primary drivers underlie the problem. First, digital communication routinely blurs boundaries between professional obligations and personal recovery, pressuring employees to answer messages late into the night. Second, prolonged exposure to stimulating mobile feeds suppresses natural sleep cues, turning brief evening scrolling into persistent sleep debt that exacerbates anxiety.\n\nAddressing this trend requires coordinated remedies. At the organisational level, employers should adopt "right-to-disconnect" guidelines that curb non-urgent after-hours emails without penalising staff. Individually, cultivating consistent offline routines before bedtime enables the brain to unwind properly. Combined, these pragmatic steps can restore both sustainable well-being and sharper daytime productivity.',
      upgradeNotes: [
        'Liên kết nguyên nhân–giải pháp đối xứng hoàn chỉnh (doanh nghiệp ↔ cá nhân).',
        'Từ vựng chuẩn y tế & xã hội C1: "pervasive concerns", "suppresses sleep cues", "right-to-disconnect guidelines".'
      ]
    },
    {
      id: 'w-8', stageId: 5, band: '8.0+',
      taskType: 'IELTS Writing Task 2 (Two-Part Question · Band 8.0+)',
      title: 'Sự bùng nổ Tự học trực tuyến: Nguyên nhân & Tác động',
      minWords: 250,
      prompt: 'An increasing number of adults are choosing self-directed online study rather than enrolling in traditional evening classes. Why is this happening, and is this a positive or negative development?',
      structureOutline: [
        'Intro: Paraphrase xu hướng + nêu rõ trả lời cho cả 2 câu hỏi (nguyên nhân + đánh giá tích cực có điều kiện).',
        'Body 1 (Why): Tính linh hoạt, cá nhân hóa (SRS/mistake logs), chi phí thấp.',
        'Body 2 (Positive with nuance): Tăng tính tự chủ & khả năng tiếp cận — tuy nhiên thừa nhận rủi ro trì hoãn (albeit) và đề xuất kỷ luật.',
        'Conclusion: Khẳng định đây là xu hướng rất tích cực khi kết hợp cấu trúc rõ ràng.'
      ],
      band8Phrases: ['self-directed', 'compelling', 'albeit', 'autonomous', 'it is imperative that', 'broadly positive'],
      modelBand6: 'More adults learn online by themselves instead of going to evening class. This is because online study is cheaper and flexible. I think this is good because people save time, although some lazy learners might give up early.',
      modelBand8: 'Across many economies, self-directed online study is steadily eclipsing traditional evening classes among adult learners. This shift reflects both practical scheduling pressures and rapid improvements in adaptive learning tools, and—provided learners maintain accountability—it represents a broadly positive development.\n\nSeveral compelling factors explain the surge. Most obviously, demanding work commitments leave adults with fragmented free time, making fixed commutes to classroom venues impractical. Digital platforms, by contrast, allow learners to tailor pacing precisely to weak areas—revisiting grammar rules, drilling listening dictation, and logging mistakes at their own convenience, often at a fraction of tuition fees.\n\nOverall, this transition widens equitable access to lifelong education and cultivates learner autonomy. Admittedly, the absence of a live instructor can encourage procrastination, leaving less disciplined individuals prone to stalling, albeit rarely when structured milestones are built in. It is imperative, therefore, that self-guided programs incorporate periodic checkpoint assessments and clear feedback loops. With such safeguards in place, independent digital learning promises far more sustainable progress than rigid one-size-fits-all schedules.',
      upgradeNotes: [
        'Trả lời sắc nét CẢ 2 phần đề bài trong Thesis Statement ngay từ đoạn 1.',
        'Kết hợp đỉnh cao các cấu trúc Band 8.5: "eclipsing", "fragmented free time", "albeit rarely when...", "It is imperative that... incorporate".'
      ]
    }
  ];
  extraWriting.forEach((w) => {
    if (!S.writing.some((x) => x.id === w.id)) S.writing.push(w);
  });
})();
