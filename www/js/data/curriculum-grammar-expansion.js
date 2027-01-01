window.LexiApp = window.LexiApp || {};

(function () {
  const expansionByStage = {
    1: {
      id: 'ch-1-3',
      stageId: 1,
      code: 'Chương 1.3',
      title: 'Câu phủ định, Câu hỏi Wh-/Yes-No, Đại từ, There is/are & Lượng từ',
      estimatedMins: 35,
      grammar: {
        overview: 'Rất nhiều người mất gốc hiểu nghĩa khi đọc nhưng không tự đặt được câu hỏi hoặc câu phủ định chính xác. Chương này chuẩn hóa 4 mảnh ghép sống còn: trật tự câu hỏi (Wh + Trợ động từ + S + V), bảng đại từ, cấu trúc There is/are và cách dùng some / any / much / many / a few / a little.',
        sections: [
          {
            title: '1. Trật tự câu phủ định & Câu hỏi (Yes/No & Wh-)',
            formula: 'Phủ định: S + do/does/did + not + V(bare)   |   Yes/No: Do/Does/Did + S + V(bare)?   |   Wh-: Wh + aux (be/do/does/did/can) + S + V?',
            explanation: 'Ngoại lệ duy nhất không dùng trợ động từ là khi câu hỏi dùng "To Be" (Where is he?) hoặc khi "Who/What" chính là CHỦ NGỮ (Who called you?). Trong mọi câu hỏi với động từ thường, BẮT BUỘC phải mượn trợ động từ và trả động từ chính về nguyên thể!',
            examples: [
              { en: 'Where does your sister study English?', vi: 'Chị bạn học tiếng Anh ở đâu? (Trợ động từ "does", động từ "study" nguyên thể)' },
              { en: 'Why did they leave the meeting early?', vi: 'Tại sao họ rời cuộc họp sớm? (Trợ động từ "did", "leave" nguyên thể)' },
              { en: 'Who lives in that apartment?', vi: 'Ai sống trong căn hộ đó? ("Who" là chủ ngữ nên không mượn "does")' }
            ]
          },
          {
            title: '2. Bảng Đại từ chuẩn xác (Chủ ngữ – Tân ngữ – Sở hữu)',
            formula: 'Chủ ngữ (I/he/she/we/they) + V   |   V/Giới từ + Tân ngữ (me/him/her/us/them)   |   Sở hữu tính từ (my/his/her/our/their) + N   |   Đại từ sở hữu (mine/yours/hers/ours/theirs)',
            explanation: 'Không bao giờ đặt đại từ chủ ngữ sau giới từ (sai: "between you and I" → đúng: "between you and me") hoặc đặt danh từ ngay sau đại từ sở hữu (sai: "mine book" → đúng: "my book").',
            examples: [
              { en: 'Please share the notes with him and me.', vi: 'Làm ơn chia sẻ ghi chú cho anh ấy và tôi. (Sau giới từ "with" dùng tân ngữ)' },
              { en: 'This notebook is mine, not yours.', vi: 'Quyển sổ này là của tôi, không phải của bạn.' }
            ]
          },
          {
            title: '3. There is / There are vs Have (Giới thiệu sự tồn tại)',
            formula: 'There is + N(số ít / không đếm được)   |   There are + N(số nhiều)   |   KHÔNG dùng "Have" để dịch "Có..." đầu câu',
            explanation: 'Người Việt cực hay dịch "Ở đây có nhiều sách" thành "Here have many books". Tiếng Anh chuẩn phải dùng "There are many books here." Động từ "have" chỉ dùng khi có chủ ngữ sở hữu rõ ràng (I have many books).',
            examples: [
              { en: 'There is too much traffic during rush hour.', vi: 'Có quá nhiều xe cộ vào giờ cao điểm. (traffic không đếm được → is)' },
              { en: 'There are three parks near my house.', vi: 'Có ba công viên gần nhà tôi.' }
            ]
          },
          {
            title: '4. Lượng từ chuẩn (some/any, much/many, a few/a little)',
            formula: 'Đếm được số nhiều: many, (a) few, several   |   Không đếm được: much, (a) little   |   Cả hai: a lot of, some (khẳng định), any (phủ định/hỏi)',
            explanation: 'Phân biệt sắc thái: "a few / a little" = có một ít (ĐỦ dùng, tích cực); "few / little" (không có "a") = hầu như KHÔNG có (THIẾU, tiêu cực).',
            examples: [
              { en: 'She has a few close friends, so she never feels lonely.', vi: 'Cô ấy có vài người bạn thân nên không bao giờ thấy cô đơn. (Tích cực)' },
              { en: 'We have very little time left before the exam.', vi: 'Chúng ta còn rất ít thời gian trước kỳ thi. (Gần như không còn)' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "Where you live?" → Đúng: "Where do you live?" (Thiếu trợ động từ "do" trong câu hỏi hiện tại đơn).',
          'Sai: "In my city have many coffee shops." → Đúng: "There are many coffee shops in my city." (Không dịch "có" đầu câu bằng "have").',
          'Sai: "I don\'t have many time." → Đúng: "I don\'t have much time." ("time" khi nói thời gian là không đếm được).',
          'Sai: "This is mine pen." → Đúng: "This is my pen." hoặc "This pen is mine."'
        ]
      },
      vocab: [
        { word: 'available', ipa: '/əˈveɪ.lə.bəl/', pos: 'adj', meaning: 'có sẵn, rảnh', example: 'Are you available for a speaking call tonight?', exampleVi: 'Tối nay bạn có rảnh để gọi luyện nói không?', band8Upgrade: 'accessible / at one\'s disposal', collocations: ['widely available', 'available online'] },
        { word: 'borrow', ipa: '/ˈbɒr.əʊ/', pos: 'v', meaning: 'mượn (của ai)', example: 'I borrowed two novels from the library.', exampleVi: 'Tôi đã mượn hai cuốn tiểu thuyết ở thư viện.', band8Upgrade: 'obtain on loan', collocations: ['borrow from', 'borrow money'] },
        { word: 'lend', ipa: '/lend/', pos: 'v', meaning: 'cho mượn', example: 'Could you lend me your grammar notes?', exampleVi: 'Bạn có thể cho tôi mượn ghi chú ngữ pháp không?', band8Upgrade: 'extend / furnish', collocations: ['lend a hand', 'lend to'] },
        { word: 'traffic', ipa: '/ˈtræf.ɪk/', pos: 'n (U)', meaning: 'giao thông (không đếm được)', example: 'There is heavy traffic every Monday morning.', exampleVi: 'Giao thông rất đông đúc mỗi sáng thứ Hai.', band8Upgrade: 'vehicular congestion', collocations: ['heavy traffic', 'traffic jam'] },
        { word: 'equipment', ipa: '/ɪˈkwɪp.mənt/', pos: 'n (U)', meaning: 'trang thiết bị (không đếm được)', example: 'The lab has modern audio equipment.', exampleVi: 'Phòng lab có thiết bị âm thanh hiện đại.', band8Upgrade: 'apparatus / instrumentation', collocations: ['office equipment', 'safety equipment'] },
        { word: 'plenty', ipa: '/ˈplen.ti/', pos: 'pron / n', meaning: 'rất nhiều (+ of)', example: 'We have plenty of time to review carefully.', exampleVi: 'Chúng ta có rất nhiều thời gian để ôn kỹ.', band8Upgrade: 'an abundance of', collocations: ['plenty of time', 'plenty of options'] },
        { word: 'lonely', ipa: '/ˈləʊn.li/', pos: 'adj', meaning: 'cô đơn (cảm xúc)', example: 'He felt lonely after moving to a new city.', exampleVi: 'Anh ấy thấy cô đơn sau khi chuyển đến thành phố mới.', band8Upgrade: 'isolated / alienated', collocations: ['feel lonely', 'lonely life'] },
        { word: 'necessary', ipa: '/ˈnes.ə.sər.i/', pos: 'adj', meaning: 'cần thiết', example: 'Daily listening is necessary for natural speech.', exampleVi: 'Nghe hằng ngày là cần thiết cho cách nói tự nhiên.', band8Upgrade: 'indispensable / requisite', collocations: ['strictly necessary', 'if necessary'] }
      ],
      quiz: [
        {
          id: 'q-1-3-1',
          category: 'grammar',
          topic: 'Trật tự câu hỏi Wh-',
          prompt: 'Which question is grammatically CORRECT?',
          options: [
            'Where your brother works now?',
            'Where does your brother works now?',
            'Where does your brother work now?',
            'Where is your brother work now?'
          ],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Thiếu trợ động từ "does" giữa "Where" và chủ ngữ "your brother".',
            'Sai: Đã mượn trợ động từ "does" gánh chia ngôi thứ 3 rồi thì không được thêm "-s" vào "works" nữa.',
            'Đúng: Công thức câu hỏi Wh- chuẩn với động từ thường là: Wh- + does + S + V(nguyên thể).',
            'Sai: Không dùng động từ To Be ("is") đi kèm động từ thường nguyên thể ("work").'
          ],
          ruleSummary: 'Wh- + do/does/did + S + V(nguyên thể)?',
          ieltsTip: 'Đặt câu hỏi chuẩn trong giao tiếp giúp bạn giữ độ chính xác Grammatical Accuracy ngay cả khi phản xạ nhanh.'
        },
        {
          id: 'q-1-3-2',
          category: 'grammar',
          topic: 'There is / There are vs Have',
          prompt: '_____ very little equipment in the old community library.',
          options: ['There are', 'There is', 'It have', 'Have'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "equipment" là danh từ KHÔNG đếm được (luôn chia số ít), nên không dùng "There are".',
            'Đúng: "There is" dùng để giới thiệu sự tồn tại của danh từ số ít hoặc không đếm được ("little equipment").',
            'Sai: Tiếng Anh không dùng "It have" để mang nghĩa "Có..." và "It" cũng không đi với "have".',
            'Sai: Thiếu chủ ngữ và không dùng "Have" ở đầu câu khẳng định để nói về sự tồn tại.'
          ],
          ruleSummary: 'There is + danh từ số ít/không đếm được (equipment, traffic, information, advice).',
          ieltsTip: 'Lỗi "In my hometown have..." là lỗi số 1 kéo điểm Speaking Part 1 xuống Band 4.0–5.0.'
        },
        {
          id: 'q-1-3-3',
          category: 'grammar',
          topic: 'a few vs a little / few vs little',
          prompt: 'Luckily, we still have _____ minutes left, so we can double-check our answers.',
          options: ['little', 'a little', 'few', 'a few'],
          correctIndex: 3,
          optionExplanations: [
            'Sai: "little" đi với danh từ không đếm được; "minutes" là danh từ đếm được số nhiều.',
            'Sai: "a little" chỉ đi với danh từ không đếm được (a little time, a little money).',
            'Sai: "few" (không có "a") mang nghĩa tiêu cực "hầu như không còn", trái với chữ "Luckily" và vế sau "can double-check".',
            'Đúng: "a few" đi với danh từ đếm được số nhiều ("minutes") và mang nghĩa tích cực "vẫn còn vài phút đủ để kiểm tra".'
          ],
          ruleSummary: 'a few (+ N đếm được số nhiều) = có vài cái (đủ). a little (+ N không đếm được) = có một ít (đủ).',
          ieltsTip: 'Ghi nhớ: "a few minutes" (đếm được) vs "a little time" (không đếm được).'
        },
        {
          id: 'q-1-3-4',
          category: 'grammar',
          topic: 'Đại từ tân ngữ sau giới từ',
          prompt: 'Please keep this private study plan between you and _____.',
          options: ['I', 'me', 'my', 'mine'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "I" là đại từ chủ ngữ, không đứng sau giới từ "between".',
            'Đúng: Sau mọi giới từ (between, with, for, to, from) phải dùng đại từ TÂN NGỮ ("me").',
            'Sai: "my" là tính từ sở hữu, bắt buộc phải có danh từ đứng ngay sau.',
            'Sai: "mine" mang nghĩa "của tôi" (đại từ sở hữu), sai nghĩa trong cụm "between you and me".'
          ],
          ruleSummary: 'Sau giới từ luôn là Object Pronoun: me, you, him, her, us, them.',
          ieltsTip: 'Ngay cả một số người bản xứ khi nói vội cũng hay nhầm "between you and I", nhưng chuẩn học thuật luôn là "between you and me".'
        },
        {
          id: 'q-1-3-5',
          category: 'vocab',
          topic: 'Cặp từ borrow vs lend',
          prompt: 'Could you _____ me your headphones for the listening exercise?',
          options: ['borrow', 'lend', 'take', 'keep'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "borrow" nghĩa là MƯỢN (từ ai), không đi cấu trúc "borrow me something". Đúng phải là "Can I borrow your headphones?".',
            'Đúng: "lend someone something" = CHO ai mượn thứ gì.',
            'Sai: "take me your headphones" sai ngữ pháp và thiếu sắc thái mượn.',
            'Sai: "keep" nghĩa là giữ luôn, không khớp ngữ cảnh mượn làm bài nghe.'
          ],
          ruleSummary: 'borrow (mượn VÀO): borrow X FROM someone. lend (cho mượn RA): lend someone X / lend X TO someone.',
          ieltsTip: 'Tránh nhầm borrow/lend khi kể chuyện về bạn bè hoặc trường học trong Speaking Part 1–2.'
        }
      ]
    },
    2: {
      id: 'ch-2-3',
      stageId: 2,
      code: 'Chương 2.3',
      title: 'Quá khứ tiếp diễn vs Quá khứ hoàn thành, Câu ghép (FANBOYS) & Câu tường thuật',
      estimatedMins: 35,
      grammar: {
        overview: 'Khi kể lại trải nghiệm ở IELTS Speaking Part 2 hoặc tóm tắt sự kiện trong Reading, chỉ dùng mỗi Quá khứ đơn sẽ rất đơn điệu. Nắm vững Past Continuous, Past Perfect, quy tắc dấu phẩy với FANBOYS và Reported Speech giúp câu chuyện của bạn có chiều sâu thời gian rõ ràng.',
        sections: [
          {
            title: '1. Past Continuous (Đang xảy ra) vs Past Perfect (Xảy ra trước)',
            formula: 'QKTD: was/were + V-ing + when + V2   |   QKHT: had + V3/ed + before/when + V2 (hoặc after + had V3)',
            explanation: 'Past Continuous vẽ "nền cảnh đang diễn ra" rồi bị hành động ngắn (V2) cắt ngang. Past Perfect xác định hành động "đã hoàn tất TRƯỚC" một mốc quá khứ khác (V2).',
            examples: [
              { en: 'I was reviewing my notes when the power went out.', vi: 'Tôi đang ôn ghi chú thì mất điện. (Đang làm → bị cắt ngang)' },
              { en: 'By the time we arrived, the lecture had already started.', vi: 'Lúc chúng tôi tới nơi, bài giảng đã bắt đầu rồi. (Bắt đầu TRƯỚC lúc tới)' }
            ]
          },
          {
            title: '2. Câu ghép với FANBOYS & Dấu câu',
            formula: 'Mệnh đề độc lập 1, + (For / And / Nor / But / Or / Yet / So) + Mệnh đề độc lập 2',
            explanation: 'Khi nối 2 câu hoàn chỉnh (mỗi vế đủ S + V) bằng FANBOYS, đặt dấu phẩy NGAY TRƯỚC liên từ. Đặc biệt lưu ý: "so" = vì vậy, "yet" (liên từ) = tuy nhiên/nhưng.',
            examples: [
              { en: 'The test was challenging, yet she achieved 85%.', vi: 'Bài kiểm tra đầy thử thách, nhưng cô ấy vẫn đạt 85%.' },
              { en: 'He practiced daily, so his fluency improved rapidly.', vi: 'Anh ấy luyện mỗi ngày, vì vậy độ trôi chảy tăng nhanh.' }
            ]
          },
          {
            title: '3. Câu tường thuật (Reported Speech) & Lùi thì',
            formula: 'say (that) + S + V(lùi thì)   |   tell + O (người) + (that) + S + V(lùi thì)   |   ask + O + if/whether hoặc Wh- + S + V (không đảo!)',
            explanation: 'Khi động từ dẫn ở quá khứ (said, told, asked): HTĐ → QKĐ; HTTD → QKTD; QKĐ/HTHT → QKHT; will → would; can → could. Chú ý: "say" không đi trực tiếp với tân ngữ người (sai: "said me"), còn "tell" BẮT BUỘC có tân ngữ người (sai: "told that").',
            examples: [
              { en: 'She told me that she had finished the essay.', vi: 'Cô ấy nói với tôi rằng cô ấy đã viết xong bài luận.' },
              { en: 'He asked me where I lived. (KHÔNG viết "where did I live")', vi: 'Anh ấy hỏi tôi sống ở đâu.' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "She said me that she was tired." → Đúng: "She told me that she was tired." (hoặc "She said to me...").',
          'Sai: "When I arrived, the train already left." → Đúng: "When I arrived, the train had already left." (Tàu chạy TRƯỚC khi tôi tới → had V3).',
          'Sai: "He asked me where did I study." → Đúng: "He asked me where I studied." (Câu hỏi gián tiếp không đảo trợ động từ).',
          'Sai: "I was tired, however I kept studying." → Đúng: "I was tired; however, I kept studying." ("however" không phải FANBOYS, không nối bằng dấu phẩy đơn!).'
        ]
      },
      vocab: [
        { word: 'simultaneously', ipa: '/ˌsɪm.əlˈteɪ.ni.əs.li/', pos: 'adv', meaning: 'đồng thời, cùng lúc', example: 'Two events happened simultaneously.', exampleVi: 'Hai sự kiện đã diễn ra đồng thời.', band8Upgrade: 'concurrently / in tandem', collocations: ['occur simultaneously'] },
        { word: 'previously', ipa: '/ˈpriː.vi.əs.li/', pos: 'adv', meaning: 'trước đó', example: 'He had previously studied in Sydney.', exampleVi: 'Trước đó anh ấy từng học ở Sydney.', band8Upgrade: 'prior to this', collocations: ['previously mentioned', 'previously worked'] },
        { word: 'interrupt', ipa: '/ˌɪn.təˈrʌpt/', pos: 'v', meaning: 'làm gián đoạn', example: 'A loud call interrupted my listening drill.', exampleVi: 'Một cuộc gọi lớn đã làm gián đoạn bài nghe.', band8Upgrade: 'disrupt / cut short', collocations: ['rudely interrupt', 'interrupt a flow'] },
        { word: 'mention', ipa: '/ˈmen.ʃən/', pos: 'v', meaning: 'đề cập tới', example: 'The speaker mentioned two key exceptions.', exampleVi: 'Diễn giả đã đề cập hai ngoại lệ chính.', band8Upgrade: 'allude to / cite', collocations: ['briefly mention', 'worth mentioning'] },
        { word: 'confirm', ipa: '/kənˈfɜːm/', pos: 'v', meaning: 'xác nhận', example: 'Please confirm that you received the schedule.', exampleVi: 'Vui lòng xác nhận bạn đã nhận lịch trình.', band8Upgrade: 'verify / corroborate', collocations: ['confirm details', 'officially confirm'] },
        { word: 'narrate', ipa: '/nəˈreɪt/', pos: 'v', meaning: 'kể lại (theo trình tự)', example: 'Part 2 asks you to narrate a past event.', exampleVi: 'Part 2 yêu cầu bạn kể lại một sự kiện quá khứ.', band8Upgrade: 'recount / chronicle', collocations: ['narrate a story'] },
        { word: 'sequence', ipa: '/ˈsiː.kwəns/', pos: 'n', meaning: 'trình tự, chuỗi sự việc', example: 'Past perfect clarifies the sequence of events.', exampleVi: 'Quá khứ hoàn thành làm rõ trình tự sự việc.', band8Upgrade: 'chronology / progression', collocations: ['logical sequence', 'in sequence'] },
        { word: 'eventually', ipa: '/ɪˈven.tʃu.ə.li/', pos: 'adv', meaning: 'cuối cùng thì (sau nỗ lực/chờ đợi)', example: 'She kept practicing and eventually reached 8.0.', exampleVi: 'Cô ấy kiên trì luyện và cuối cùng đạt 8.0.', band8Upgrade: 'ultimately / in the end', collocations: ['eventually succeed'] }
      ],
      quiz: [
        {
          id: 'q-2-3-1',
          category: 'grammar',
          topic: 'Quá khứ hoàn thành (trình tự)',
          prompt: 'By the time we got to the cinema, the film _____ for fifteen minutes.',
          options: ['already started', 'has already started', 'had already started', 'was starting'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: "already started" chưa làm rõ được rằng bộ phim đã bắt đầu TRƯỚC mốc "got to the cinema" một khoảng thời gian.',
            'Sai: "has already started" là Hiện tại hoàn thành, không khớp với mốc quá khứ "got".',
            'Đúng: "By the time + QKĐ, S + had + V3/ed" thể hiện chính xác hành động xảy ra trước một mốc trong quá khứ.',
            'Sai: "was starting" mang nghĩa đang bắt đầu ngay lúc đó, trái với cụm "for fifteen minutes".'
          ],
          ruleSummary: 'By the time + S + V2/ed, S + had + V3/ed.',
          ieltsTip: 'Sử dụng 1 câu Past Perfect chính xác trong Speaking Part 2 giúp nâng điểm Lexical & Grammar rõ rệt.'
        },
        {
          id: 'q-2-3-2',
          category: 'grammar',
          topic: 'Past Continuous bị cắt ngang',
          prompt: 'While I _____ for the bus, I noticed an old friend across the street.',
          options: ['waited', 'was waiting', 'had waited', 'wait'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Dùng "waited" không nhấn mạnh được hành động đang diễn ra liên tục làm nền khi sự việc "noticed" xảy ra.',
            'Đúng: "While + was/were + V-ing" tạo bối cảnh đang diễn ra thì hành động ngắn "noticed" (QKĐ) chen vào.',
            'Sai: "had waited" mang nghĩa đã đợi xong rồi, sai logic câu chuyện.',
            'Sai: Vế sau là quá khứ "noticed", không chia hiện tại "wait".'
          ],
          ruleSummary: 'While + S + was/were + V-ing, S + V2/ed (hành động nền bị xen ngang).',
          ieltsTip: 'Mở đầu câu chuyện Speaking Part 2 bằng Past Continuous ("I was walking home when...") nghe rất tự nhiên.'
        },
        {
          id: 'q-2-3-3',
          category: 'grammar',
          topic: 'Reported Speech (say vs tell)',
          prompt: 'My tutor _____ me that I needed to slow down my speaking speed.',
          options: ['said', 'told', 'spoke', 'explained'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "said" không đi trực tiếp với tân ngữ người "me" (phải là "said TO me" hoặc bỏ "me").',
            'Đúng: Cấu trúc chuẩn là "tell + O(người) + that + mệnh đề".',
            'Sai: "spoke" không dùng với cấu trúc "spoke me that...".',
            'Sai: "explain" không nhận tân ngữ người trực tiếp (phải là "explained TO me that...").'
          ],
          ruleSummary: 'tell + O + that | say (to O) + that | explain (to O) + that.',
          ieltsTip: 'Rất nhiều thí sinh mất điểm GRA vì nói "he explained me" hoặc "she said me".'
        },
        {
          id: 'q-2-3-4',
          category: 'grammar',
          topic: 'Câu hỏi tường thuật (không đảo ngữ)',
          prompt: 'The examiner asked me how long _____ in Hanoi.',
          options: ['had I lived', 'did I live', 'I had lived', 'do I live'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Câu tường thuật (không còn dấu hỏi) tuyệt đối KHÔNG đảo trợ động từ "had" lên trước chủ ngữ.',
            'Sai: Vừa sai trật tự đảo ngữ vừa không lùi thì.',
            'Đúng: Câu hỏi gián tiếp giữ trật tự câu khẳng định (S + V) và lùi thì ("have lived" → "had lived").',
            'Sai: Vừa đảo ngữ vừa không lùi thì quá khứ.'
          ],
          ruleSummary: 'S + asked + (O) + Wh- / if + S + V(lùi thì).',
          ieltsTip: 'Nhớ quy tắc bất di bất dịch: đã nằm trong mệnh đề phụ (asked/wonder/know) thì KHÔNG đảo ngữ.'
        },
        {
          id: 'q-2-3-5',
          category: 'grammar',
          topic: 'Câu ghép với liên từ FANBOYS',
          prompt: 'The study plan looked ambitious, _____ he broke it into small daily targets.',
          options: ['so', 'because', 'however', 'despite'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "so" là liên từ FANBOYS, đứng sau dấu phẩy nối hai mệnh đề độc lập theo quan hệ nguyên nhân → kết quả.',
            'Sai: Đảo ngược nghĩa — "vì vậy anh ấy chia nhỏ" chứ không phải "bởi vì anh ấy chia nhỏ".',
            'Sai: "however" là trạng từ liên kết, không nối trực tiếp 2 mệnh đề chỉ bằng 1 dấu phẩy (gây lỗi comma splice).',
            'Sai: "despite" chỉ đi với danh từ/V-ing, không đi với mệnh đề "he broke it...".'
          ],
          ruleSummary: 'FANBOYS (for, and, nor, but, or, yet, so): nối 2 câu độc lập bằng dấu phẩy. However / Therefore: dùng dấu chấm hoặc chấm phẩy (; however,).',
          ieltsTip: 'Dùng đúng dấu câu cho "however" giúp bạn bứt phá khỏi Band 6.0 Coherence & Cohesion.'
        }
      ]
    },
    3: {
      id: 'ch-3-3',
      stageId: 3,
      code: 'Chương 3.3',
      title: 'Mệnh đề danh từ (Noun Clauses), Câu ước (Wish) & Bẫy Hòa hợp Chủ–Vị',
      estimatedMins: 35,
      grammar: {
        overview: 'Đây là ba chuyên đề thường xuất hiện trong IELTS Reading Passage 2–3 và là "mỏ lỗi" ở Writing Task 1 & 2. Nắm chắc trật tự Noun Clause, Wish cho hiện tại/quá khứ và các bẫy S–V agreement sẽ giúp câu văn chính xác gần như tuyệt đối.',
        sections: [
          {
            title: '1. Mệnh đề danh từ (Noun Clauses) — Không đảo ngữ!',
            formula: 'S + V + [that / what / whether / how / why + S + V]   |   [What / Whether + S + V] + V(số ít)',
            explanation: 'Một mệnh đề danh từ có thể đứng làm CHỦ NGỮ (luôn chia động từ số ít!) hoặc TÂN NGỮ. Lưu ý bẫy kinh điển: sau "I don\'t know / Can you tell me / It depends on", KHÔNG đảo trợ động từ.',
            examples: [
              { en: 'Whether students succeed depends largely on consistency.', vi: 'Việc học sinh có thành công hay không phụ thuộc phần lớn vào sự đều đặn. (Chủ ngữ mệnh đề → "depends" số ít)' },
              { en: 'I cannot recall why he changed his thesis.', vi: 'Tôi không nhớ tại sao anh ấy đổi luận án. (KHÔNG viết "why did he change")' }
            ]
          },
          {
            title: '2. Câu ước với Wish / If only',
            formula: 'Ước trái hiện tại: S + wish + S + V2/ed (be → were)   |   Ước trái quá khứ: S + wish + S + had + V3/ed   |   Phàn nàn tương lai: S + wish + S + would + V',
            explanation: 'Giống hệt cách lùi thì của câu điều kiện loại 2 và loại 3. Tuyệt đối không dùng "wish + will" hoặc "wish + hiện tại đơn".',
            examples: [
              { en: 'I wish I had more time to read English literature.', vi: 'Ước gì tôi có nhiều thời gian đọc văn học Anh hơn. (Trái hiện tại)' },
              { en: 'She wishes she had started keeping a mistake log earlier.', vi: 'Cô ấy ước mình đã bắt đầu giữ sổ tay lỗi sai sớm hơn. (Trái quá khứ)' }
            ]
          },
          {
            title: '3. Bẫy Hòa hợp Chủ–Vị (Tricky Subject–Verb Agreement)',
            formula: 'The number of + N(pl) + V(số ít)   |   A number of + N(pl) + V(số nhiều)   |   Each / Every / Neither of + N(pl) + V(số ít)',
            explanation: 'Đừng bị danh từ số nhiều đứng ngay trước động từ đánh lừa! Với "along with / as well as / together with", động từ chia theo CHỦ NGỮ ĐẦU TIÊN. Với "Neither A nor B / Either A or B", chia theo chủ ngữ GẦN ĐỘNG TỪ NHẤT (B).',
            examples: [
              { en: 'The number of online learners has doubled since 2020.', vi: 'Số lượng người học trực tuyến đã tăng gấp đôi. ("The number" → has)' },
              { en: 'A number of learners prefer short daily lessons.', vi: 'Một số người học thích các bài học ngắn mỗi ngày. ("A number of" = many → prefer)' },
              { en: 'Neither the teacher nor the students were satisfied.', vi: 'Cả giáo viên lẫn học sinh đều không hài lòng. (Chia theo "students" gần nhất)' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "The number of cars have risen." → Đúng: "The number of cars has risen." (Chủ ngữ thực sự là "The number" — số ít).',
          'Sai: "I wish I can speak fluently." → Đúng: "I wish I could speak fluently." (Sau wish phải lùi thì).',
          'Sai: "I wonder what does this word mean." → Đúng: "I wonder what this word means." (Không đảo ngữ trong mệnh đề danh từ).',
          'Sai: "Each of the chapters include a quiz." → Đúng: "Each of the chapters includes a quiz." (Each luôn đi với động từ số ít).'
        ]
      },
      vocab: [
        { word: 'proportion', ipa: '/prəˈpɔː.ʃən/', pos: 'n', meaning: 'tỷ lệ phần trăm / tỷ trọng', example: 'The proportion of remote workers rose to 35%.', exampleVi: 'Tỷ lệ người làm từ xa tăng lên 35%.', band8Upgrade: 'share / percentage', collocations: ['large proportion of', 'rising proportion'] },
        { word: 'witness', ipa: '/ˈwɪt.nəs/', pos: 'v / n', meaning: 'chứng kiến (cực hay dùng Task 1)', example: '2022 witnessed a sharp drop in fuel demand.', exampleVi: 'Năm 2022 chứng kiến sự giảm mạnh nhu cầu nhiên liệu.', band8Upgrade: 'observe / experience', collocations: ['witness a surge', 'witness a decline'] },
        { word: 'fluctuate', ipa: '/ˈflʌk.tʃu.eɪt/', pos: 'v', meaning: 'dao động lên xuống', example: 'Prices fluctuated wildly throughout the year.', exampleVi: 'Giá cả dao động mạnh suốt cả năm.', band8Upgrade: 'oscillate / vary erratically', collocations: ['fluctuate between', 'fluctuate slightly'] },
        { word: 'plateau', ipa: '/ˈplæt.əʊ/', pos: 'v / n', meaning: 'chững lại, đi ngang', example: 'Progress often plateaus without active feedback.', exampleVi: 'Tiến độ thường chững lại nếu thiếu phản hồi chủ động.', band8Upgrade: 'level off / stabilise', collocations: ['hit a plateau', 'plateau at'] },
        { word: 'exceed', ipa: '/ɪkˈsiːd/', pos: 'v', meaning: 'vượt quá', example: 'Total spending should not exceed the budget.', exampleVi: 'Tổng chi tiêu không nên vượt quá ngân sách.', band8Upgrade: 'surpass / outstrip', collocations: ['exceed expectations', 'exceed limits'] },
        { word: 'account for', ipa: '/əˈkaʊnt fɔːr/', pos: 'phr v', meaning: 'chiếm (tỷ lệ %) / giải thích cho', example: 'Solar power accounted for 22% of supply.', exampleVi: 'Điện mặt trời chiếm 22% nguồn cung.', band8Upgrade: 'comprise / constitute', collocations: ['account for half'] },
        { word: 'correspond', ipa: '/ˌkɒr.ɪˈspɒnd/', pos: 'v', meaning: 'tương ứng với (to/with)', example: 'Each band score corresponds to clear criteria.', exampleVi: 'Mỗi điểm band tương ứng với tiêu chí rõ ràng.', band8Upgrade: 'align with / tally with', collocations: ['correspond closely to'] },
        { word: 'steady', ipa: '/ˈsted.i/', pos: 'adj', meaning: 'ổn định, đều đặn', example: 'The chart shows a steady rise from 2018.', exampleVi: 'Biểu đồ cho thấy mức tăng đều từ năm 2018.', band8Upgrade: 'consistent / sustained', collocations: ['steady growth', 'steady decline'] }
      ],
      quiz: [
        {
          id: 'q-3-3-1',
          category: 'grammar',
          topic: 'The number of vs A number of',
          prompt: 'The number of students taking computer-based IELTS _____ dramatically since 2020.',
          options: ['have increased', 'has increased', 'are increasing', 'were increased'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Chủ ngữ là "The number" (số lượng — số ít), không phải "students". Do đó không dùng "have".',
            'Đúng: "The number of + N(số nhiều)" luôn đi với động từ SỐ ÍT + dấu hiệu "since 2020" → "has increased".',
            'Sai: "are" là số nhiều và "since 2020" cần thì Hiện tại hoàn thành.',
            'Sai: "increase" ở đây là nội động từ (tự tăng), không chia bị động "were increased".'
          ],
          ruleSummary: 'The number of + N(pl) + V(số ít). A number of + N(pl) + V(số nhiều).',
          ieltsTip: 'Bẫy "The number of" xuất hiện rất thường xuyên ở cả Task 1 lẫn bài kiểm tra ngữ pháp học thuật.'
        },
        {
          id: 'q-3-3-2',
          category: 'grammar',
          topic: 'Mệnh đề danh từ (không đảo ngữ)',
          prompt: 'Many beginners still wonder _____ they should focus on grammar or vocabulary first.',
          options: ['whether', 'do', 'what', 'which did'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "whether ... or ..." (liệu ... hay ...) nối mệnh đề danh từ tân ngữ chuẩn xác, không đảo ngữ.',
            'Sai: Không chèn trợ động từ "do" vào mệnh đề phụ sau "wonder".',
            'Sai: "what" không đi với cấu trúc lựa chọn "A or B" khi mệnh đề sau đã đủ tân ngữ ("grammar or vocabulary").',
            'Sai: Không đảo trợ động từ "did" trong mệnh đề danh từ.'
          ],
          ruleSummary: 'whether + S + V + or ... (liệu rằng... hay...). Không đảo ngữ sau wonder / know / ask.',
          ieltsTip: 'Dùng "Whether X holds true depends on..." làm câu mở đầu cực học thuật cho Writing Task 2.'
        },
        {
          id: 'q-3-3-3',
          category: 'grammar',
          topic: 'Wish (tiếc nuối quá khứ)',
          prompt: 'I wish I _____ all those careless mistakes in the Stage 3 test yesterday.',
          options: ['didn\'t make', 'hadn\'t made', 'wouldn\'t make', 'don\'t make'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "didn\'t make" (QKĐ) dùng khi ước trái với hiện tại. Câu có từ "yesterday" (quá khứ).',
            'Đúng: Ước trái sự thật trong quá khứ ("yesterday") phải dùng Quá khứ hoàn thành "hadn\'t made".',
            'Sai: "wouldn\'t make" diễn tả mong muốn/phàn nàn về tương lai.',
            'Sai: Không dùng thì hiện tại sau động từ "wish".'
          ],
          ruleSummary: 'wish + had (not) + V3/ed (tiếc nuối quá khứ) | wish + V2/ed (ước trái hiện tại).',
          ieltsTip: 'Cấu trúc "If only / I wish + had V3" rất tự nhiên khi nói về bài học kinh nghiệm ở Speaking.'
        },
        {
          id: 'q-3-3-4',
          category: 'grammar',
          topic: 'Hòa hợp Chủ–Vị với Each of',
          prompt: 'Each of the five stages in this app _____ with a timed checkpoint test.',
          options: ['end', 'ends', 'ending', 'have ended'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Chủ ngữ là "Each" (mỗi một — số ít), không phải "five stages".',
            'Đúng: "Each of + N(số nhiều)" luôn bắt buộc chia động từ SỐ ÍT → "ends".',
            'Sai: "ending" không thể làm động từ chính.',
            'Sai: "have" là số nhiều, sai hòa hợp chủ ngữ.'
          ],
          ruleSummary: 'Each / Every / Either / Neither (of + N pl) + V(số ít).',
          ieltsTip: 'Luôn tìm danh từ trung tâm đứng TRƯỚC giới từ "of" để chia động từ cho chuẩn.'
        },
        {
          id: 'q-3-3-5',
          category: 'vocab',
          topic: 'Ngôn ngữ số liệu Writing Task 1',
          prompt: 'Renewable energy _____ 38% of total electricity generation in 2025.',
          options: ['accounted for', 'fluctuated', 'plateaued', 'exceeded by'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "account for + %" (chiếm tỷ lệ bao nhiêu phần trăm) là cụm chuẩn vàng của Writing Task 1.',
            'Sai: "fluctuate" (dao động) là nội động từ, không nhận tân ngữ trực tiếp "38%".',
            'Sai: "plateau" (đi ngang) phải đi kèm giới từ "at" ("plateaued at 38%").',
            'Sai: "exceeded by" nghĩa là "vượt hơn bao nhiêu", sai nghĩa ở đây.'
          ],
          ruleSummary: 'account for / represent / comprise / make up + % (chiếm tỷ lệ).',
          ieltsTip: 'Xoay vòng 4 động từ này giúp Writing Task 1 Pie Chart/Bar Chart không bị lặp từ.'
        }
      ]
    },
    4: {
      id: 'ch-4-3',
      stageId: 4,
      code: 'Chương 4.3',
      title: 'Rút gọn mệnh đề quan hệ, Song song (Parallelism), Đảo ngữ điều kiện & Dấu câu C1',
      estimatedMins: 40,
      grammar: {
        overview: 'Bốn kỹ thuật "định hình Band 7.5+" của bài viết học thuật: rút gọn mệnh đề quan hệ cho câu súc tích, giữ cấu trúc song song mượt mà, đảo ngữ điều kiện không cần "if", và diệt triệt để lỗi dấu câu Comma Splice.',
        sections: [
          {
            title: '1. Rút gọn mệnh đề quan hệ (Reduced Relative Clauses)',
            formula: 'Chủ động: who/which + V → V-ing   |   Bị động: who/which + be V3 → V3/ed   |   Sau "the first / only / superlative" → to V',
            explanation: 'Cắt bỏ đại từ quan hệ + To Be để câu văn giàu thông tin, tránh lặp "which is / who are".',
            examples: [
              { en: 'Students studying daily retain far more vocabulary.', vi: 'Học sinh (những người) học hằng ngày nhớ nhiều từ hơn hẳn. (= who study)' },
              { en: 'Policies enacted without data often backfire.', vi: 'Các chính sách được ban hành thiếu dữ liệu thường phản tác dụng. (= which are enacted)' },
              { en: 'She was the first learner to reach Band 8.0.', vi: 'Cô ấy là người học đầu tiên đạt Band 8.0. (Sau "the first" dùng to-V)' }
            ]
          },
          {
            title: '2. Cấu trúc Song song (Parallelism)',
            formula: 'A, B, and C phải CÙNG dạng từ loại: V-ing, V-ing, and V-ing  |  not only Adj but also Adj  |  both to V and to V',
            explanation: 'Trong Writing, sự thiếu song song ("I like reading, writing, and to speak") làm câu lủng củng và mất điểm Grammatical Range & Accuracy.',
            examples: [
              { en: 'Effective study demands patience, consistency, and honest self-reflection.', vi: 'Học hiệu quả đòi hỏi kiên nhẫn, đều đặn và tự phản tỉnh trung thực. (3 danh từ song song)' }
            ]
          },
          {
            title: '3. Đảo ngữ câu điều kiện (Bỏ "If")',
            formula: 'Loại 1: Should + S + V, ...   |   Loại 2: Were + S + to V / Adj, ...   |   Loại 3: Had + S + V3, ...',
            explanation: 'Đây là cấu trúc rất sang trọng thay cho "If..." ở văn viết chính luận Band 7.5–8.5. Tuyệt đối KHÔNG dùng đồng thời cả "If" lẫn đảo ngữ!',
            examples: [
              { en: 'Should the government fail to act, emissions will keep climbing.', vi: 'Nếu chính phủ không hành động, khí thải sẽ tiếp tục tăng.' },
              { en: 'Were I to redesign the curriculum, I would add more listening.', vi: 'Nếu tôi thiết kế lại chương trình, tôi sẽ thêm nhiều bài nghe hơn.' }
            ]
          },
          {
            title: '4. Diệt lỗi Comma Splice & Dấu chấm phẩy học thuật',
            formula: 'SAI: S + V, however, S + V   |   ĐÚNG: S + V; however, S + V   HOẶC   S + V. However, S + V',
            explanation: 'Một dấu phẩy đơn KHÔNG đủ sức nối hai câu độc lập. Với các trạng từ liên kết (however, therefore, moreover, consequently, nevertheless), hãy đặt dấu chấm (.) hoặc chấm phẩy (;) phía trước!',
            examples: [
              { en: 'Remote work cuts commuting; however, it can blur boundaries.', vi: 'Làm từ xa giảm đi lại; tuy nhiên, nó có thể làm mờ ranh giới.' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "The book publishing last year won an award." → Đúng: "The book published last year..." (Sách ĐƯỢC xuất bản → rút gọn V3).',
          'Sai: "Technology improves efficiency, saves time, and reducing costs." → Đúng: "...and reduces costs." (Song song động từ chia HTĐ).',
          'Sai: "Costs rose, therefore sales dropped." → Đúng: "Costs rose; therefore, sales dropped." (Lỗi Comma Splice).',
          'Sai: "If had he studied, he would have passed." → Đúng: "Had he studied, he would have passed." (Đã đảo "Had" thì bỏ "If").'
        ]
      },
      vocab: [
        { word: 'backfire', ipa: '/ˌbækˈfaɪər/', pos: 'v', meaning: 'phản tác dụng', example: 'Rushed policies frequently backfire in practice.', exampleVi: 'Chính sách vội vã thường phản tác dụng trong thực tế.', band8Upgrade: 'produce unintended consequences', collocations: ['badly backfire'] },
        { word: 'blur', ipa: '/blɜːr/', pos: 'v', meaning: 'làm mờ (ranh giới)', example: 'Constant messages blur work-life boundaries.', exampleVi: 'Tin nhắn liên tục làm mờ ranh giới công việc–cuộc sống.', band8Upgrade: 'obscure / erode the boundary', collocations: ['blur the line'] },
        { word: 'enact', ipa: '/ɪˈnækt/', pos: 'v', meaning: 'ban hành (luật/chính sách)', example: 'Lawmakers enacted stricter data rules.', exampleVi: 'Nhà lập pháp đã ban hành quy định dữ liệu chặt hơn.', band8Upgrade: 'legislate / promulgate', collocations: ['enact a law', 'enact reforms'] },
        { word: 'scrutinise', ipa: '/ˈskruː.tɪ.naɪz/', pos: 'v', meaning: 'xem xét kỹ lưỡng, soi xét', example: 'Always scrutinise why a distractor sounds tempting.', exampleVi: 'Luôn soi xét kỹ vì sao đáp án nhiễu nghe có vẻ đúng.', band8Upgrade: 'examine rigorously', collocations: ['closely scrutinise'] },
        { word: 'nevertheless', ipa: '/ˌnev.ə.ðəˈles/', pos: 'adv', meaning: 'tuy nhiên, dẫu vậy', example: 'The test was dense; nevertheless, he scored 8.0.', exampleVi: 'Bài thi dày đặc; dẫu vậy, anh ấy vẫn đạt 8.0.', band8Upgrade: 'nonetheless / even so', collocations: ['; nevertheless,'] },
        { word: 'consequently', ipa: '/ˈkɒn.sɪ.kwənt.li/', pos: 'adv', meaning: 'do đó, hệ quả là', example: 'She skipped reviews; consequently, errors returned.', exampleVi: 'Cô ấy bỏ qua ôn tập; do đó lỗi sai quay lại.', band8Upgrade: 'as a result / accordingly', collocations: ['; consequently,'] },
        { word: 'coherent', ipa: '/kəʊˈhɪə.rənt/', pos: 'adj', meaning: 'mạch lạc, chặt chẽ', example: 'Parallel structures make paragraphs coherent.', exampleVi: 'Cấu trúc song song làm đoạn văn mạch lạc.', band8Upgrade: 'lucid / cohesive', collocations: ['coherent argument'] },
        { word: 'concise', ipa: '/kənˈsaɪs/', pos: 'adj', meaning: 'súc tích, ngắn gọn mà đủ ý', example: 'Reduced clauses keep essays crisp and concise.', exampleVi: 'Mệnh đề rút gọn giúp bài luận sắc và súc tích.', band8Upgrade: 'succinct / pithy', collocations: ['clear and concise'] }
      ],
      quiz: [
        {
          id: 'q-4-3-1',
          category: 'grammar',
          topic: 'Rút gọn mệnh đề quan hệ (bị động)',
          prompt: 'Research _____ over the past decade confirms the power of spaced repetition.',
          options: ['conducting', 'conducted', 'which conducted', 'to conducting'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "conducting" mang nghĩa chủ động — nghiên cứu không thể tự tiến hành chính nó.',
            'Đúng: Rút gọn bị động (= Research which was conducted over the past decade) → dùng quá khứ phân từ "conducted".',
            'Sai: "which conducted" cũng mang nghĩa chủ động, thiếu động từ "was".',
            'Sai: Không tồn tại cấu trúc "to conducting" ở đây.'
          ],
          ruleSummary: 'Rút gọn MĐQH: V-ing (chủ động) | V3/ed (bị động) | to V (sau the first / last / only).',
          ieltsTip: 'Mỗi bài Writing Task 2 nên có 1–2 mệnh đề quan hệ rút gọn để đạt độ nén thông tin chuẩn C1.'
        },
        {
          id: 'q-4-3-2',
          category: 'grammar',
          topic: 'Cấu trúc song song (Parallelism)',
          prompt: 'Good IELTS essays require planning carefully, writing concisely, and _____ thoroughly.',
          options: ['to proofread', 'proofread', 'proofreading', 'proofreaded'],
          correctIndex: 2,
          optionExplanations: [
            'Sai: Hai vế trước là V-ing ("planning..., writing..."), chuyển sang "to proofread" phá vỡ tính song song.',
            'Sai: "proofread" dạng nguyên thể không khớp với "planning" và "writing".',
            'Đúng: Ba cụm danh động từ song song hoàn chỉnh: "planning..., writing..., and proofreading...".',
            'Sai: "proofread" là động từ bất quy tắc, không có dạng "proofreaded".'
          ],
          ruleSummary: 'Các phần tử nối bởi and / or / but / not only...but also phải cùng dạng ngữ pháp.',
          ieltsTip: 'Kiểm tra song song trong 30 giây soát bài cuối giúp sửa ngay những câu đọc hơi gượng.'
        },
        {
          id: 'q-4-3-3',
          category: 'grammar',
          topic: 'Đảo ngữ câu điều kiện loại 1',
          prompt: '_____ demand continue to surge, suppliers will expand capacity next quarter.',
          options: ['If', 'Should', 'Were', 'Had'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Nếu dùng "If" thì động từ "continue" cho chủ ngữ số ít "demand" phải thêm "-s" ("continues").',
            'Đúng: Đảo ngữ điều kiện loại 1: "Should + S + V(nguyên thể)" (nên "continue" giữ nguyên thể không thêm s!).',
            'Sai: "Were" thuộc đảo ngữ loại 2 (đi với "would expand", không đi với "will expand").',
            'Sai: "Had" thuộc đảo ngữ loại 3 (đi với "would have expanded").'
          ],
          ruleSummary: 'Should + S + V(bare), S + will + V (= If + S + V(HTĐ), ...).',
          ieltsTip: 'Cấu trúc "Should + S + V" cực kỳ phù hợp khi nêu giải pháp giả định trong Writing Task 2.'
        },
        {
          id: 'q-4-3-4',
          category: 'grammar',
          topic: 'Dấu câu học thuật (diệt Comma Splice)',
          prompt: 'Which sentence is punctuated CORRECTLY?',
          options: [
            'AI saves time, however, human judgment remains essential.',
            'AI saves time; however, human judgment remains essential.',
            'AI saves time however human judgment remains essential.',
            'Although AI saves time, but human judgment remains essential.'
          ],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Lỗi Comma Splice! Không được nối hai câu độc lập với "however" chỉ bằng dấu phẩy.',
            'Đúng: Dùng dấu chấm phẩy (;) trước "however" và dấu phẩy (,) ngay sau "however".',
            'Sai: Thiếu toàn bộ dấu câu tách hai mệnh đề độc lập (run-on sentence).',
            'Sai: Đã có "Although" thì tuyệt đối bỏ "but".'
          ],
          ruleSummary: 'Câu 1; however/therefore/moreover, Câu 2.  |  Câu 1. However, Câu 2.',
          ieltsTip: 'Một lỗi Comma Splice duy nhất lặp nhiều lần có thể giữ bạn ở Band 6.5 Punctuation.'
        },
        {
          id: 'q-4-3-5',
          category: 'grammar',
          topic: 'Rút gọn với "the only"',
          prompt: 'Consistent review is often the only method _____ long-term mastery.',
          options: ['guaranteeing', 'to guarantee', 'guaranteed', 'guarantees'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: Sau các cụm thứ tự/duy nhất ("the first / the last / the only / so sánh nhất"), chuẩn ngữ pháp ưu tiên dùng "to V".',
            'Đúng: "the only method to guarantee" là cấu trúc rút gọn chuẩn mực nhất sau "the only".',
            'Sai: "guaranteed" mang nghĩa bị động — phương pháp này ĐẢM BẢO sự làm chủ (chủ động).',
            'Sai: Thiếu đại từ quan hệ "that/which" nếu chia động từ "guarantees".'
          ],
          ruleSummary: 'the first / second / last / only / superlative + N + to V.',
          ieltsTip: 'Cụm "the first step to address / the only way to curb" cực gọn và chuẩn Band 8.0.'
        }
      ]
    },
    5: {
      id: 'ch-5-3',
      stageId: 5,
      code: 'Chương 5.3',
      title: 'Kiến trúc câu Band 8.0+: Nhượng bộ C2 (Albeit / Much as), Đảo tính từ & Fronting',
      estimatedMins: 40,
      grammar: {
        overview: 'Ở đỉnh Band 8.0–8.5, bạn điều khiển sắc thái nhượng bộ (concession) một cách tinh tế, súc tích mà người Band 6.5 chỉ biết dùng mỗi "Although". Chương này rèn 3 cấu trúc đặc sản C2: `albeit`, `much as`, và `Adj/Adv + as/though + S + V`.',
        sections: [
          {
            title: '1. Nhượng bộ cô đọng: Albeit & Notwithstanding',
            formula: 'albeit + Tính từ / Trạng từ / Cụm giới từ (TUYỆT ĐỐI KHÔNG + S + V!)   |   Notwithstanding + N, S + V',
            explanation: '"albeit" có nghĩa giống "although it is/was" nhưng KHÔNG đi kèm mệnh đề đầy đủ S + V. "Notwithstanding" là từ đồng nghĩa C2 trang trọng của "despite".',
            examples: [
              { en: 'The reform yielded positive, albeit modest, results.', vi: 'Cuộc cải cách mang lại kết quả tích cực, dù còn khiêm tốn.' },
              { en: 'Notwithstanding early setbacks, her fluency soared.', vi: 'Bất chấp những trở ngại ban đầu, độ trôi chảy của cô ấy tăng vọt.' }
            ]
          },
          {
            title: '2. Đảo tính từ / trạng từ nhấn mạnh nhượng bộ',
            formula: 'Adj / Adv + as / though + S + V, [mệnh đề chính]   |   Much as + S + V, [mệnh đề chính]',
            explanation: 'Mang sắc thái lập luận cực kỳ chắc tay cho đoạn phản biện (counter-argument) trong IELTS Writing Task 2.',
            examples: [
              { en: 'Tempting though quick fixes may be, true fluency demands patience.', vi: 'Dù các giải pháp nhanh nghe có vẻ hấp dẫn, sự thành thạo thật sự đòi hỏi kiên nhẫn.' },
              { en: 'Much as I appreciate technology, it cannot replace critical thinking.', vi: 'Dù tôi rất trân trọng công nghệ, nó không thể thay thế tư duy phản biện.' }
            ]
          },
          {
            title: '3. Đảo vị trí nhấn mạnh (Fronting) & Ellipsis tinh gọn',
            formula: 'Equally important is + [cụm danh từ]   |   So + Adj + be + S + that ...   |   Such + be + N + that ...',
            explanation: 'Kỹ thuật Fronting chuyển phần thông tin cũ/liên kết lên đầu câu để nối mạch tự nhiên từ câu trước sang câu sau (given → new information flow) — bí quyết đạt Band 8.5–9.0 Coherence & Cohesion.',
            examples: [
              { en: 'Equally vital is the habit of documenting every error.', vi: 'Quan trọng không kém là thói quen ghi chép lại mọi lỗi sai.' },
              { en: 'So severe was the drought that harvests fell by half.', vi: 'Hạn hán nghiêm trọng đến mức mùa màng giảm một nửa.' }
            ]
          }
        ],
        commonTraps: [
          'Sai: "He passed, albeit he studied little." → Đúng: "He passed, albeit with little study." hoặc "although he studied little." ("albeit" KHÔNG đi với mệnh đề S+V).',
          'Sai: "Much as I like it, but I can\'t afford it." → Đúng: "Much as I like it, I can\'t afford it." (Không dùng thêm "but").',
          'Sai: "So severe the drought was that..." → Đúng: "So severe was the drought that..." (Phải đảo động từ "was" lên trước chủ ngữ).'
        ]
      },
      vocab: [
        { word: 'albeit', ipa: '/ɔːlˈbiː.ɪt/', pos: 'conj', meaning: 'dù rằng (chỉ đi với cụm, KHÔNG + S+V)', example: 'It is a slow, albeit reliable, pathway.', exampleVi: 'Đó là con đường chậm, dù rằng rất chắc chắn.', band8Upgrade: 'though admittedly', collocations: ['slow, albeit steady'] },
        { word: 'notwithstanding', ipa: '/ˌnɒt.wɪðˈstæn.dɪŋ/', pos: 'prep', meaning: 'bất chấp, mặc dù (+ N)', example: 'Notwithstanding budget cuts, quality held steady.', exampleVi: 'Bất chấp cắt giảm ngân sách, chất lượng vẫn giữ vững.', band8Upgrade: 'in spite of', collocations: ['notwithstanding these hurdles'] },
        { word: 'modest', ipa: '/ˈmɒd.ɪst/', pos: 'adj', meaning: 'khiêm tốn, vừa phải', example: 'Early gains often look modest before compounding.', exampleVi: 'Thành quả ban đầu thường khiêm tốn trước khi cộng dồn.', band8Upgrade: 'measured / restrained', collocations: ['modest progress', 'modest rise'] },
        { word: 'counter-argument', ipa: '/ˈkaʊn.tərˌɑːɡ.jʊ.mənt/', pos: 'n', meaning: 'luận điểm phản biện', example: 'Address one counter-argument to sharpen Band 8 essays.', exampleVi: 'Hãy xử lý một luận điểm phản biện để làm sắc bài luận Band 8.', band8Upgrade: 'rebuttal / opposing contention', collocations: ['anticipate a counter-argument'] },
        { word: 'compound', ipa: '/kəmˈpaʊnd/', pos: 'v', meaning: 'cộng dồn, làm phức tạp/nặng thêm', example: 'Small daily habits compound over a full year.', exampleVi: 'Thói quen nhỏ mỗi ngày cộng dồn sau cả năm.', band8Upgrade: 'accumulate / aggravate', collocations: ['compound errors', 'compound the issue'] },
        { word: 'admittedly', ipa: '/ədˈmɪt.ɪd.li/', pos: 'adv', meaning: 'phải thừa nhận rằng (dùng phản biện)', example: 'Admittedly, memorising rules takes initial effort.', exampleVi: 'Phải thừa nhận rằng, nhớ quy tắc cần nỗ lực ban đầu.', band8Upgrade: 'granted / admittedly', collocations: ['Admittedly, ...'] },
        { word: 'sustained', ipa: '/səˈsteɪnd/', pos: 'adj', meaning: 'bền bỉ, kéo dài liên tục', example: 'Band 8.0 demands sustained focus over months.', exampleVi: 'Band 8.0 đòi hỏi sự tập trung bền bỉ suốt nhiều tháng.', band8Upgrade: 'prolonged / unrelenting', collocations: ['sustained growth', 'sustained effort'] },
        { word: 'compelling', ipa: '/kəmˈpel.ɪŋ/', pos: 'adj', meaning: 'đầy sức thuyết phục', example: 'She built a compelling case for public transit.', exampleVi: 'Cô ấy xây dựng lập luận đầy thuyết phục cho giao thông công cộng.', band8Upgrade: 'cogent / persuasive', collocations: ['compelling evidence', 'compelling argument'] }
      ],
      quiz: [
        {
          id: 'q-5-3-1',
          category: 'grammar',
          topic: 'Albeit (không đi với S + V)',
          prompt: 'The pilot program produced encouraging, _____ uneven, outcomes across schools.',
          options: ['although', 'albeit', 'despite', 'whereas'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "although" cần mệnh đề hoặc cấu trúc rõ ràng hơn; chèn trực tiếp giữa hai tính từ song song ("encouraging, ... uneven,") dùng "albeit" là chuẩn xác nhất.',
            'Đúng: "albeit + tính từ/cụm ngắn" mang nghĩa "dù rằng còn chưa đồng đều", cực tự nhiên ở trình độ C2.',
            'Sai: "despite" là giới từ, không đứng ngay trước tính từ đơn "uneven" để bổ nghĩa cho danh từ "outcomes".',
            'Sai: "whereas" nối hai mệnh đề đối lập (cần S + V).'
          ],
          ruleSummary: 'A, albeit B (B là Adj/Adv/Prep phrase — KHÔNG bao giờ là S + V).',
          ieltsTip: 'Dùng "albeit" 1 lần đúng chỗ trong bài viết Band 8.0 cho thấy khả năng kiểm soát sắc thái C2.'
        },
        {
          id: 'q-5-3-2',
          category: 'grammar',
          topic: 'Đảo tính từ nhượng bộ (Adj + though + S + V)',
          prompt: '_____ this grammar rule may appear, mastering it eliminates dozens of errors.',
          options: [
            'Complex although',
            'Complex though',
            'Although complex',
            'However complexly'
          ],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "although" KHÔNG được dùng trong cấu trúc đảo tính từ lên trước ("Adj + although + S + V" là SAI ngữ pháp!).',
            'Đúng: Công thức đảo tính từ nhượng bộ chuẩn chỉ dùng "as" hoặc "though": "Adj + as/though + S + V".',
            'Sai: Thiếu mệnh đề hoặc sai cấu trúc — nếu dùng "Although" phải viết "Although this rule may appear complex".',
            'Sai: Sau động từ nối "appear" phải là tính từ "complex", không dùng trạng từ "complexly".'
          ],
          ruleSummary: 'Adj / Adv + AS / THOUGH + S + V (KHÔNG dùng "although" trong mẫu đảo này!).',
          ieltsTip: 'Cấu trúc "Challenging though it may be, ..." là mở đầu câu phản biện rất được yêu thích ở Band 8.0+.'
        },
        {
          id: 'q-5-3-3',
          category: 'grammar',
          topic: 'Much as (nhượng bộ)',
          prompt: '_____ I admire ambitious schedules, burnout quickly follows unrealistic goals.',
          options: ['Despite', 'Much as', 'In spite', 'However'],
          correctIndex: 1,
          optionExplanations: [
            'Sai: "Despite" đi với cụm danh từ/V-ing, không đi với mệnh đề "I admire ambitious schedules".',
            'Đúng: "Much as + S + V" = mặc dù tôi rất... (nhượng bộ trang trọng cấp C2).',
            'Sai: Thiếu "of" và không đi với mệnh đề.',
            'Sai: "However" không dùng mở đầu kiểu này để nối hai vế trong cùng 1 câu chỉ bằng dấu phẩy.'
          ],
          ruleSummary: 'Much as + S + V, S + V (= Although S + V very much).',
          ieltsTip: 'Rất hiệu quả khi viết câu Concession (công nhận một phần quan điểm đối lập) trong Writing Task 2.'
        },
        {
          id: 'q-5-3-4',
          category: 'grammar',
          topic: 'Đảo ngữ So + Adj + be + S + that',
          prompt: 'So _____ the evidence that even critics revised their initial stance.',
          options: ['compelling was', 'was compelling', 'compelling it was', 'compellingly was'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: Công thức đảo ngữ nhấn mạnh mức độ: "So + Adj + be + S + that..." → "So compelling was the evidence that...".',
            'Sai: Tính từ "compelling" phải đứng ngay sau "So", trước động từ "was".',
            'Sai: Thừa chủ ngữ "it" và sai trật tự đảo ngữ.',
            'Sai: Đi với động từ To Be ("was") phải dùng tính từ "compelling", không dùng trạng từ "compellingly".'
          ],
          ruleSummary: 'So + Adj + be + S + that + S + V.',
          ieltsTip: 'Đây là cấu trúc điểm nhấn kết nối ý nguyên nhân–kết quả đầy kịch tính trong bài luận học thuật.'
        },
        {
          id: 'q-5-3-5',
          category: 'vocab',
          topic: 'Admittedly (phản biện Band 8.0)',
          prompt: '_____, reviewing wrong answers feels slower at first, yet it prevents repeat errors.',
          options: ['Admittedly', 'Consequently', 'Simultaneously', 'Predominantly'],
          correctIndex: 0,
          optionExplanations: [
            'Đúng: "Admittedly" (phải thừa nhận rằng) mở đầu nhượng bộ cực mượt trước khi bẻ lái bằng "yet".',
            'Sai: "Consequently" chỉ hệ quả, không hợp ý nhượng bộ đi kèm "yet".',
            'Sai: "Simultaneously" nghĩa là đồng thời, sai logic.',
            'Sai: "Predominantly" nghĩa là chủ yếu, không hợp nghĩa thừa nhận hạn chế.'
          ],
          ruleSummary: 'Admittedly, [điểm yếu/hạn chế], yet/however [điểm mạnh vượt trội].',
          ieltsTip: 'Cặp "Admittedly, ..., yet ..." giúp tăng ngay điểm Task Response về tính cân bằng lập luận.'
        }
      ]
    }
  };

  const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
  stages.forEach((stage) => {
    const extra = expansionByStage[stage.id];
    if (extra && !stage.chapters.some((c) => c.id === extra.id)) {
      stage.chapters.push(extra);
    }
  });

  // Searchable Grammar & Structure Quick-Reference Matrix
  window.LexiApp.GRAMMAR_CHEATSHEET = [
    {
      id: 'gc-tenses',
      stageId: 1,
      title: '12 Thì cốt lõi & Mốc thời gian',
      formula: 'HTĐ (thói quen) | HTTD (now) | QKĐ (yesterday/in 2020) | HTHT (since/for/yet) | QKTD (while V-ing) | QKHT (had V3 before V2)',
      rule: 'Có mốc quá khứ đã đóng kín (last week, in 2021, ago) → BẮT BUỘC chia QKĐ (không dùng HTHT). Hành động bắt đầu quá khứ còn liên hệ hiện tại → HTHT. Động từ trạng thái (know, understand, believe) KHÔNG chia tiếp diễn.',
      example: 'I moved here in 2021, and I have lived here for five years.',
      trap: 'Tránh: "I have visited Hue last year." → Đúng: "I visited Hue last year."'
    },
    {
      id: 'gc-articles',
      stageId: 1,
      title: 'Trật tự câu, To Be, Mạo từ & There is/are',
      formula: 'S + am/is/are + Adj/N | a (+ âm phụ âm) / an (+ âm nguyên âm) | There is + N(sg/U) / There are + N(pl)',
      rule: 'Chọn a/an theo PHÁT ÂM (an hour, a university). Danh từ không đếm được (advice, information, news, equipment, traffic) KHÔNG thêm -s và KHÔNG đi với a/an/many.',
      example: 'There is useful information about studying at a university for an hour.',
      trap: 'Tránh: "In my city have many parks." → Đúng: "There are many parks in my city."'
    },
    {
      id: 'gc-questions',
      stageId: 1,
      title: 'Câu hỏi Wh-, Đại từ & Lượng từ',
      formula: 'Wh- + do/does/did + S + V(bare)? | Giới từ + me/him/her/us/them | a few (+ N pl) vs a little (+ N U)',
      rule: 'Trong câu hỏi trực tiếp phải mượn trợ động từ (trừ To Be và câu hỏi chủ ngữ Who). Sau giới từ luôn dùng tân ngữ. "a few/a little" = có đủ (tích cực); "few/little" = hầu như không (tiêu cực).',
      example: 'Where does he keep his notes? Keep them between you and me.',
      trap: 'Tránh: "Where you work?" → Đúng: "Where do you work?"'
    },
    {
      id: 'gc-sv-agreement',
      stageId: 3,
      title: 'Hòa hợp Chủ–Vị (S–V Agreement)',
      formula: 'The number of + N(pl) + V(sg) | A number of + N(pl) + V(pl) | Each/Every/Neither of + N(pl) + V(sg)',
      rule: 'News, economics, physics luôn là số ít. Chủ ngữ là V-ing hoặc mệnh đề danh từ (Whether S+V...) luôn chia động từ số ít. Với "Neither A nor B", chia theo chủ ngữ gần động từ nhất.',
      example: 'The number of participants has risen; a number of them prefer morning sessions.',
      trap: 'Tránh: "Each of the lessons include a quiz." → Đúng: "Each of the lessons includes a quiz."'
    },
    {
      id: 'gc-passive',
      stageId: 3,
      title: 'Câu bị động & Nội động từ cấm bị động',
      formula: 'S + be (chia thì) + V3/ed (+ by agent)',
      rule: 'CHỈ ngoại động từ (có tân ngữ) mới chuyển sang bị động. Các nội động từ: happen, occur, rise, fall, exist, appear, deteriorate, proliferate KHÔNG BAO GIỜ chia bị động.',
      example: 'Strict policies have been enacted, yet a sudden drop occurred in 2023.',
      trap: 'Tránh: "The incident was happened." → Đúng: "The incident happened."'
    },
    {
      id: 'gc-conditionals',
      stageId: 3,
      title: 'Câu điều kiện 0/1/2/3, Mixed & Đảo ngữ',
      formula: 'L1: If HTĐ, will V | L2: If QKĐ, would V | L3: If had V3, would have V3 | Mixed: If had V3, would V (now)',
      rule: 'Không đặt "would" trong mệnh đề If. Đảo ngữ bỏ "If": Should + S + V (L1), Were + S + to V (L2), Had + S + V3 (L3).',
      example: 'Had cities planned green belts earlier, urban heat would be milder today.',
      trap: 'Tránh: "If I would know, I would tell you." → Đúng: "If I knew, I would tell you."'
    },
    {
      id: 'gc-relative',
      stageId: 4,
      title: 'Mệnh đề quan hệ & Rút gọn mệnh đề',
      formula: 'Không xác định: ", which" (KHÔNG dùng "that") | Rút gọn: V-ing (chủ động) | V3 (bị động) | to V (the first/only)',
      rule: 'Chỉ rút gọn mệnh đề phân từ đứng đầu câu khi 2 mệnh đề CÙNG chủ ngữ để tránh dangling modifier. Dùng ", which" để bổ nghĩa cho cả mệnh đề phía trước.',
      example: 'Reviewed by experts, the framework is the only guide to guarantee clarity.',
      trap: 'Tránh: "Tokyo, that is crowded, ..." → Đúng: "Tokyo, which is crowded, ..."'
    },
    {
      id: 'gc-connectors',
      stageId: 4,
      title: 'Từ nối, Song song & Dấu câu (; however,)',
      formula: 'Although + S+V | Despite + N/V-ing | Câu 1, FANBOYS Câu 2 | Câu 1; however/therefore, Câu 2',
      rule: 'Tuyệt đối không dùng "Although..., but..." hay "Despite of". Tránh Comma Splice (không nối 2 câu độc lập với "however" chỉ bằng 1 dấu phẩy). Giữ các vế nối bởi and/or cùng dạng từ.',
      example: 'Remote work cuts commuting; however, it requires discipline, planning, and focus.',
      trap: 'Tránh: "Costs rose, therefore profits fell." → Đúng: "Costs rose; therefore, profits fell."'
    },
    {
      id: 'gc-inversion',
      stageId: 4,
      title: 'Đảo ngữ phủ định & Câu chẻ (Cleft)',
      formula: 'Not only / Never / Rarely / Seldom / Only by V-ing + Trợ động từ + S + V | What + S + V + is + [ý chính]',
      rule: 'Với "Only when / Only after", giữ nguyên trật tự ở mệnh đề phụ và CHỈ đảo trợ động từ ở mệnh đề chính phía sau.',
      example: 'Not only does review fix errors, but it also builds lasting confidence.',
      trap: 'Tránh: "Not only she speaks well..." → Đúng: "Not only does she speak well..."'
    },
    {
      id: 'gc-c2',
      stageId: 5,
      title: 'Band 8.0+: Subjunctive, Albeit, Much as & Hedging',
      formula: 'imperative/recommend that + S + V(bare)/be V3 | albeit + cụm ngắn | Adj + though/as + S + V | may / tends to / likely to',
      rule: 'Thức giả định không thêm -s cho ngôi thứ 3. "Albeit" không đi với mệnh đề S+V. Không dùng "although" trong mẫu đảo tính từ. Dùng Hedging tránh khái quát hóa cực đoan.',
      example: 'Challenging though this habit seems, it is vital that learners track errors.',
      trap: 'Tránh: "He passed, albeit he studied little." → Đúng: "He passed, albeit with little study."'
    }
  ];
})();
