window.LexiApp = window.LexiApp || {};

/* Học phần Nền tảng Mất gốc → Band 8.0+ Từng Bước (v32)
 * 1. Bổ sung +8 Chương nền tảng chuyên sâu cho Phase 1, 2, 3, 4 (mỗi chặng từ 2 -> 4 chương, tổng 20 chương xuyên suốt A0 -> 8.0+)
 * 2. Thang Nâng Band 5 Nấc (0.0–3.5 -> 4.0–5.0 -> 5.5–6.5 -> 7.0–7.5 -> 8.0+) + Cổng kiểm tra qua chặng
 * 3. 12 Chuỗi Tiến Hóa Câu 5 Bậc (cùng 1 ý Việt nâng cấp trực tiếp qua 5 mốc Band 3.5 -> 5.0 -> 6.0 -> 7.0 -> 8.0+)
 * Nguồn tham chiếu: CEFR Companion Volume (Council of Europe), IELTS Official Band Descriptors, Raymond Murphy (English Grammar in Use), Oxford 3000/5000.
 */
(function () {
  const newChaptersByStage = {
    // PHASE 1 (stageId: 0) — A0 -> A1 (Band 0.0–2.5)
    0: [
      {
        id: 'ch0-3',
        stageId: 0,
        code: 'P1.3',
        title: 'Đại từ, Sở hữu, Số đếm, Giờ giấc & Câu hỏi Wh- / Yes-No sinh tồn',
        estimatedMins: 25,
        grammar: {
          overview: 'Để không bị cứng họng khi giao tiếp cơ bản, người mất gốc cần nắm chắc 3 mảng sống còn: (1) Phân biệt Chủ ngữ (I/he/she), Tân ngữ (me/him/her) và Tính từ sở hữu (my/his/her); (2) Hỏi và trả lời Yes/No hoặc Wh- đúng trật tự đảo trợ động từ; (3) Nói đúng số đếm, ngày tháng và giờ giấc (cực kỳ hay xuất hiện trong IELTS Listening Section 1).',
          sections: [
            {
              title: '1. Đại từ Chủ ngữ – Tân ngữ – Tính từ sở hữu',
              formula: 'Chủ ngữ (trước V): I, you, he, she, it, we, they  |  Tân ngữ (sau V/giới từ): me, him, her, us, them  |  Sở hữu (+ N): my, his, her, our, their',
              explanation: 'Người Việt hay dùng nhầm "Me like English" hoặc "Give it to I". Hãy nhớ: đứng trước động từ làm chủ ngữ dùng cột 1; đứng sau động từ hoặc giới từ (to, for, with) dùng cột 2; đứng trước danh từ chỉ sự sở hữu dùng cột 3.',
              examples: [
                { en: 'She helps me with my homework every evening.', vi: 'Cô ấy giúp tôi làm bài tập về nhà mỗi tối.' },
                { en: 'They invited us to their house for dinner.', vi: 'Họ đã mời chúng tôi đến nhà họ ăn tối.' }
              ]
            },
            {
              title: '2. Câu hỏi Yes/No và Wh- (Đảo To Be hoặc mượn Do / Does)',
              formula: 'To Be: (Wh-) + am/is/are + S + ...?   |   Động từ thường: (Wh-) + do/does + S + V(nguyên thể)?',
              explanation: 'Trong tiếng Anh, khi đặt câu hỏi KHÔNG được giữ nguyên trật tự câu khẳng định rồi lên giọng như tiếng Việt ("You live where?"). Phải đưa trợ động từ do/does/is/are ra trước chủ ngữ.',
              examples: [
                { en: 'Where do you live? — I live in Da Nang.', vi: 'Bạn sống ở đâu? — Tôi sống ở Đà Nẵng.' },
                { en: 'Does your brother work in an electronics company?', vi: 'Anh trai bạn có làm việc ở công ty điện tử không?' }
              ]
            },
            {
              title: '3. Số đếm (-teen vs -ty), Ngày tháng & Giờ giấc (IELTS Listening Part 1)',
              formula: '13 thirTEEN (nhấn âm 2) ≠ 30 THIRty (nhấn âm 1)  |  at + giờ  |  on + thứ/ngày  |  in + tháng/năm',
              explanation: 'Khi nói giờ: 7:15 = seven fifteen / a quarter past seven; 7:30 = seven thirty / half past seven. Ngày tháng viết "15th May" nhưng đọc là "the fifteenth of May".',
              examples: [
                { en: 'The English class starts at 7:30 on Monday morning.', vi: 'Lớp tiếng Anh bắt đầu lúc 7 giờ 30 vào sáng thứ Hai.' },
                { en: 'My phone number is zero-nine-eight, double four, six-two-one.', vi: 'Số điện thoại của tôi là 098 44 621.' }
              ]
            }
          ],
          commonTraps: [
            'Sai: "Where you are going?" → Đúng: "Where are you going?" (Luôn đảo "are" ra trước "you").',
            'Sai: "Does she likes coffee?" → Đúng: "Does she like coffee?" (Đã có "does" thì động từ "like" phải về nguyên thể, bỏ "s").',
            'Sai: "I meet him in Monday at morning." → Đúng: "I meet him on Monday morning." (Thứ dùng "on", giờ dùng "at").'
          ]
        },
        vocab: [
          { word: 'schedule', ipa: '/ˈʃedʒ.uːl/', pos: 'n', meaning: 'lịch trình, thời khóa biểu', example: 'My daily study schedule starts at 6:30 a.m.', exampleVi: 'Lịch học hằng ngày của tôi bắt đầu lúc 6 giờ 30 sáng.' },
          { word: 'appointment', ipa: '/əˈpɔɪnt.mənt/', pos: 'n', meaning: 'cuộc hẹn (bác sĩ, công việc)', example: 'I have a dentist appointment on Friday.', exampleVi: 'Tôi có hẹn khám răng vào thứ Sáu.' },
          { word: 'quarter', ipa: '/ˈkwɔː.tər/', pos: 'n', meaning: 'một phần tư (15 phút)', example: 'It is a quarter past eight now.', exampleVi: 'Bây giờ là 8 giờ 15 phút.' },
          { word: 'address', ipa: '/əˈdres/', pos: 'n', meaning: 'địa chỉ', example: 'Could you spell your street address, please?', exampleVi: 'Bạn có thể đánh vần địa chỉ đường của bạn không?' },
          { word: 'postcode', ipa: '/ˈpəʊst.kəʊd/', pos: 'n', meaning: 'mã bưu chính', example: 'Please write your postcode on the form.', exampleVi: 'Vui lòng ghi mã bưu chính vào biểu mẫu.' },
          { word: 'weekday', ipa: '/ˈwiːk.deɪ/', pos: 'n', meaning: 'ngày trong tuần (Thứ 2–Thứ 6)', example: 'I study English for one hour every weekday.', exampleVi: 'Tôi học tiếng Anh một tiếng mỗi ngày trong tuần.' }
        ],
        quiz: [
          {
            id: 'q-0-3-1',
            category: 'grammar',
            topic: 'Câu hỏi Wh- cơ bản',
            prompt: 'Chọn câu hỏi ĐÚNG ngữ pháp: "Anh ấy làm việc ở đâu?"',
            options: ['Where he works?', 'Where does he works?', 'Where does he work?', 'Where is he work?'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Thiếu trợ động từ "does" trước chủ ngữ "he".',
              'Sai: Đã mượn "does" thì động từ chính "work" không được thêm "s".',
              'Đúng: Công thức Wh- + does + S + V(nguyên thể) → "Where does he work?".',
              'Sai: Không dùng "is" với động từ thường nguyên thể "work".'
            ],
            ruleSummary: 'Wh- + do/does + S + V(nguyên thể)?'
          },
          {
            id: 'q-0-3-2',
            category: 'grammar',
            topic: 'Đại từ Tân ngữ',
            prompt: 'My teacher always explains the grammar rules clearly to _____.',
            options: ['I', 'my', 'me', 'mine'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "I" là đại từ chủ ngữ, không đứng sau giới từ "to".',
              'Sai: "my" là tính từ sở hữu, bắt buộc phải có danh từ theo sau.',
              'Đúng: Sau giới từ "to" phải dùng đại từ tân ngữ "me".',
              'Sai: "mine" nghĩa là "cái của tôi", không hợp nghĩa ở đây.'
            ],
            ruleSummary: 'Sau động từ hoặc giới từ (to, for, with, about) luôn dùng Tân ngữ: me, him, her, us, them.'
          },
          {
            id: 'q-0-3-3',
            category: 'grammar',
            topic: 'Giới từ thời gian at / on / in',
            prompt: 'Our online lesson begins _____ 8:00 p.m. _____ Tuesday.',
            options: ['in / on', 'at / on', 'on / at', 'at / in'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Giờ cụ thể không dùng "in".',
              'Đúng: Giờ cụ thể dùng "at" (at 8:00 p.m.), thứ trong tuần dùng "on" (on Tuesday).',
              'Sai: Bị đảo ngược "on" và "at".',
              'Sai: Thứ trong tuần không dùng "in".'
            ],
            ruleSummary: 'at + giờ cụ thể | on + thứ/ngày | in + tháng/năm/buổi trong ngày.'
          },
          {
            id: 'q-0-3-4',
            category: 'vocabulary',
            topic: 'Phân biệt -teen và -ty',
            prompt: 'Trong IELTS Listening, điểm khác biệt phát âm rõ nhất giữa "15 (fifteen)" và "50 (fifty)" là gì?',
            options: ['Đọc giống hệt nhau', '15 nhấn âm 2 (fif-TEEN), 50 nhấn âm 1 (FIF-ty)', '15 có âm /p/ ở cuối', '50 đọc dài hơn 15'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Trọng âm và độ dài nguyên âm khác nhau rất rõ.',
              'Đúng: Đuôi -teen luôn nhấn mạnh và kéo dài âm /iːn/ ở âm tiết thứ 2; đuôi -ty nhấn âm 1 và âm cuối ngắn gọn.',
              'Sai: Không có âm /p/.',
              'Sai: Đuôi -teen mới kéo dài hơn.'
            ],
            ruleSummary: 'Nhớ cặp trọng âm: fif-TEEN (15) ≠ FIF-ty (50), thir-TEEN (13) ≠ THIR-ty (30).'
          }
        ]
      },
      {
        id: 'ch0-4',
        stageId: 0,
        code: 'P1.4',
        title: 'Phản xạ Nghe–Nói 30 Mẫu câu Sống còn Hằng ngày (Không dịch từng từ)',
        estimatedMins: 25,
        grammar: {
          overview: 'Sai lầm lớn nhất của người mới học là nhớ từng từ rời rạc rồi ghép theo kiểu tiếng Việt. Chương này giúp bạn nạp 3 nhóm khung câu (Sentence Frames) sẵn có để bật miệng nói trôi chảy ngay từ Phase 1: diễn đạt nhu cầu, yêu cầu lịch sự và mô tả thói quen.',
          sections: [
            {
              title: '1. Khung câu Nhu cầu & Kế hoạch (I need to / I want to / I would like to)',
              formula: 'I need to + V  |  I want to + V  |  I\'d like to + V (lịch sự hơn)  |  I\'m going to + V (dự định)',
              explanation: 'Chỉ cần thuộc cụm mở đầu và thay động từ phía sau, bạn lập tức nói được hàng trăm câu đúng ngữ pháp mà không cần suy nghĩ chia động từ phức tạp.',
              examples: [
                { en: 'I\'d like to order a cup of black coffee, please.', vi: 'Tôi muốn gọi một ly cà phê đen, làm ơn.' },
                { en: 'I need to review twenty words before going to bed.', vi: 'Tôi cần ôn hai mươi từ trước khi đi ngủ.' }
              ]
            },
            {
              title: '2. Khung câu Yêu cầu Lịch sự & Hỏi lại khi chưa nghe rõ',
              formula: 'Could you + V, please?  |  Would you mind + V-ing?  |  Sorry, could you say that again?',
              explanation: 'Dùng "Could you...?" thay vì nói cộc lốc "Repeat!" hay "Give me..." giúp giao tiếp tự nhiên và ghi điểm lịch sự ngay cả trong phòng thi IELTS Speaking.',
              examples: [
                { en: 'Excuse me, could you speak a bit more slowly?', vi: 'Xin lỗi, bạn có thể nói chậm hơn một chút được không?' },
                { en: 'Could you tell me how to get to the nearest bus stop?', vi: 'Bạn có thể chỉ tôi đường đến trạm xe buýt gần nhất không?' }
              ]
            },
            {
              title: '3. Khung câu Mô tả sự tồn tại: There is / There are',
              formula: 'There is + a/an + N(số ít) / N(không đếm được)   |   There are + N(số nhiều)',
              explanation: 'Người Việt cực hay dịch "Ở phòng tôi có một cái bàn" thành "In my room have a table" (SAI!). Tiếng Anh bắt buộc dùng "There is / There are" để giới thiệu sự tồn tại.',
              examples: [
                { en: 'There is a quiet desk near the window in my room.', vi: 'Có một chiếc bàn yên tĩnh gần cửa sổ trong phòng tôi.' },
                { en: 'There are three books and a laptop on the shelf.', vi: 'Có ba quyển sách và một chiếc laptop trên kệ.' }
              ]
            }
          ],
          commonTraps: [
            'Sai: "In my city have many coffee shops." → Đúng: "There are many coffee shops in my city."',
            'Sai: "I want buy a new notebook." → Đúng: "I want to buy a new notebook." (Thiếu "to" sau want/need/would like).',
            'Sai: "There is many people here." → Đúng: "There are many people here." ("people" là danh từ số nhiều).'
          ]
        },
        vocab: [
          { word: 'polite', ipa: '/pəˈlaɪt/', pos: 'adj', meaning: 'lịch sự', example: 'Using "could you" sounds much more polite.', exampleVi: 'Dùng "could you" nghe lịch sự hơn nhiều.' },
          { word: 'repeat', ipa: '/rɪˈpiːt/', pos: 'v', meaning: 'lặp lại', example: 'Could you repeat the last question, please?', exampleVi: 'Bạn có thể lặp lại câu hỏi cuối được không?' },
          { word: 'nearby', ipa: '/ˌnɪəˈbaɪ/', pos: 'adj/adv', meaning: 'gần đây, kế bên', example: 'There is a pharmacy nearby.', exampleVi: 'Có một hiệu thuốc ở gần đây.' },
          { word: 'routine', ipa: '/ruːˈtiːn/', pos: 'n', meaning: 'thói quen sinh hoạt hằng ngày', example: 'A simple morning routine keeps me focused.', exampleVi: 'Một nếp sinh hoạt buổi sáng đơn giản giúp tôi tập trung.' },
          { word: 'prefer', ipa: '/prɪˈfɜːr/', pos: 'v', meaning: 'thích hơn', example: 'I prefer studying in the early morning.', exampleVi: 'Tôi thích học vào sáng sớm hơn.' },
          { word: 'available', ipa: '/əˈveɪ.lə.bəl/', pos: 'adj', meaning: 'có sẵn, đang rảnh', example: 'Are you available for a quick call at 3 p.m.?', exampleVi: 'Bạn có rảnh cho một cuộc gọi nhanh lúc 3 giờ chiều không?' }
        ],
        quiz: [
          {
            id: 'q-0-4-1',
            category: 'grammar',
            topic: 'There is / There are',
            prompt: 'Chọn câu ĐÚNG cho nghĩa "Có rất nhiều sinh viên trong thư viện hôm nay":',
            options: ['In the library have many students today.', 'There is many students in the library today.', 'There are many students in the library today.', 'It has many students in the library today.'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Dịch từng từ từ tiếng Việt ("có" -> have), thiếu chủ ngữ.',
              'Sai: "many students" là số nhiều nên không dùng "There is".',
              'Đúng: Giới thiệu sự tồn tại số nhiều luôn dùng "There are + N(số nhiều)".',
              'Sai: Không dùng "It has" để chỉ sự tồn tại ở một địa điểm.'
            ],
            ruleSummary: 'Có cái gì ở đâu → luôn dùng There is (số ít) / There are (số nhiều).'
          },
          {
            id: 'q-0-4-2',
            category: 'grammar',
            topic: 'Khung câu would like to',
            prompt: 'I would like _____ my English speaking skills this year.',
            options: ['improve', 'to improve', 'improving', 'improved'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Thiếu "to" trước động từ.',
              'Đúng: Cấu trúc chuẩn là "would like + to V".',
              'Sai: "like + V-ing" dùng cho sở thích, còn "would like" luôn đi với "to V".',
              'Sai: Không dùng V-ed sau would like.'
            ],
            ruleSummary: 'want / need / would like + to V (nguyên thể).'
          },
          {
            id: 'q-0-4-3',
            category: 'speaking',
            topic: 'Giao tiếp lịch sự',
            prompt: 'Khi chưa nghe rõ câu hỏi của người bản xứ, cách nói nào tự nhiên và lịch sự nhất?',
            options: ['What? Speak again!', 'Sorry, could you say that again, please?', 'You speak too fast, stop.', 'I don\'t hear.'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Nghe rất cộc lốc và bất lịch sự.',
              'Đúng: "Sorry, could you say that again, please?" chuẩn tự nhiên cả trong đời sống lẫn IELTS Speaking.',
              'Sai: Quá nặng lời.',
              'Sai: Chưa tự nhiên (nên dùng "I didn\'t catch that").'
            ],
            ruleSummary: 'Hỏi lại lịch sự: "Sorry, could you say that again?" hoặc "I didn\'t quite catch that."'
          },
          {
            id: 'q-0-4-4',
            category: 'grammar',
            topic: 'There is với danh từ không đếm được',
            prompt: '_____ some cold water in the fridge if you are thirsty.',
            options: ['There are', 'There is', 'They are', 'Have'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "water" là danh từ không đếm được nên chia số ít.',
              'Đúng: Danh từ không đếm được luôn đi với "There is".',
              'Sai: Không dùng "They are" để giới thiệu sự tồn tại.',
              'Sai: Thiếu chủ ngữ.'
            ],
            ruleSummary: 'There is + danh từ không đếm được (water, milk, information, advice).'
          }
        ]
      }
    ],

    // PHASE 2 (stageId: 1) — A1 -> A2 (Band 2.5–4.0)
    1: [
      {
        id: 'ch-1-3',
        stageId: 1,
        code: 'Chương 1.3',
        title: 'Ghép câu có nhịp bằng Liên từ (and, but, so, because) & Trạng từ tần suất',
        estimatedMins: 25,
        grammar: {
          overview: 'Để thoát khỏi mức Band 3.5 (chỉ nói được câu cụt 5–6 từ rời rạc), bước nhảy đầu tiên ở A2 là nối 2 ý đơn giản thành câu ghép có lý do – kết quả – tương phản bằng 4 liên từ vàng (and, but, so, because) và đặt đúng vị trí trạng từ tần suất (always, usually, often, sometimes, never).',
          sections: [
            {
              title: '1. Bốn liên từ nối câu cốt lõi (FANBOYS cơ bản + because)',
              formula: 'Ý 1 + and (bổ sung) / but (tương phản) / so (kết quả) / because (nguyên nhân) + Ý 2',
              explanation: 'Tuyệt đối KHÔNG dùng đồng thời cả "Because ... so ..." hay "Although ... but ..." trong cùng một câu tiếng Anh! Chọn 1 trong 2 vế thôi.',
              examples: [
                { en: 'I was tired, so I went to bed early.', vi: 'Tôi mệt nên tôi đi ngủ sớm. (Không viết: Because I was tired, so...)' },
                { en: 'She studies English every night because she wants to work abroad.', vi: 'Cô ấy học tiếng Anh mỗi tối vì cô ấy muốn làm việc ở nước ngoài.' }
              ]
            },
            {
              title: '2. Vị trí chuẩn của Trạng từ tần suất (always, usually, often, rarely, never)',
              formula: 'S + Trạng từ + V(thường)   |   S + am/is/are + Trạng từ',
              explanation: 'Trạng từ tần suất đứng TRƯỚC động từ thường (I usually wake up...) nhưng đứng SAU động từ To Be (He is always on time).',
              examples: [
                { en: 'I usually listen to a short podcast on my way to work.', vi: 'Tôi thường nghe một đoạn podcast ngắn trên đường đi làm.' },
                { en: 'My mentor is always patient when explaining difficult circuits.', vi: 'Người hướng dẫn của tôi luôn kiên nhẫn khi giải thích các mạch khó.' }
              ]
            },
            {
              title: '3. Mô tả thời gian bằng when / before / after',
              formula: 'Mệnh đề chính + when / before / after + S + V   |   Before/After + V-ing, S + V',
              explanation: 'Dùng when/before/after giúp câu chuyện hàng ngày của bạn liền mạch, đạt tiêu chí liên kết A2 → B1 rất nhanh.',
              examples: [
                { en: 'Before going to class, I review ten flashcards.', vi: 'Trước khi vào lớp, tôi ôn lại mười thẻ từ vựng.' },
                { en: 'When I finish my homework, I practise pronunciation for ten minutes.', vi: 'Khi làm xong bài tập, tôi luyện phát âm mười phút.' }
              ]
            }
          ],
          commonTraps: [
            'Sai: "Because it rained heavily, so we stayed at home." → Đúng: "Because it rained heavily, we stayed at home." (Bỏ "so").',
            'Sai: "I go always to the gym." → Đúng: "I always go to the gym." (Trạng từ đứng trước động từ thường).',
            'Sai: "He always is late." → Đúng: "He is always late." (Trạng từ đứng sau To Be).'
          ]
        },
        vocab: [
          { word: 'frequently', ipa: '/ˈfriː.kwənt.li/', pos: 'adv', meaning: 'thường xuyên (nâng cấp của often)', example: 'I frequently read technical manuals in English.', exampleVi: 'Tôi thường xuyên đọc tài liệu kỹ thuật bằng tiếng Anh.' },
          { word: 'seldom', ipa: '/ˈsel.dəm/', pos: 'adv', meaning: 'hiếm khi (như rarely)', example: 'He seldom misses his evening study session.', exampleVi: 'Anh ấy hiếm khi bỏ lỡ buổi học tối.' },
          { word: 'however', ipa: '/haʊˈev.ər/', pos: 'adv', meaning: 'tuy nhiên (nâng cấp của but)', example: 'The task was tough; however, we finished it on time.', exampleVi: 'Nhiệm vụ rất khó; tuy nhiên, chúng tôi đã hoàn thành đúng hạn.' },
          { word: 'therefore', ipa: '/ˈðeə.fɔːr/', pos: 'adv', meaning: 'do đó, vì vậy (nâng cấp của so)', example: 'The road was flooded; therefore, the bus was delayed.', exampleVi: 'Đường bị ngập; do đó, xe buýt bị trễ.' },
          { word: 'commute', ipa: '/kəˈmjuːt/', pos: 'v/n', meaning: 'đi lại hằng ngày giữa nhà và chỗ làm', example: 'I listen to English radio during my daily commute.', exampleVi: 'Tôi nghe radio tiếng Anh trong lúc đi làm hằng ngày.' },
          { word: 'convenient', ipa: '/kənˈviː.ni.ənt/', pos: 'adj', meaning: 'tiện lợi', example: 'Studying offline on my phone is very convenient.', exampleVi: 'Học offline trên điện thoại rất tiện lợi.' }
        ],
        quiz: [
          {
            id: 'q-1-3-1',
            category: 'grammar',
            topic: 'Lỗi lặp Because ... so',
            prompt: 'Chọn câu ĐÚNG ngữ pháp:',
            options: ['Because the exam is next month, so I study harder.', 'Because the exam is next month, I study harder.', 'Although the exam is hard, but I will pass.', 'I study harder because so I want a high score.'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không bao giờ dùng cả "Because" lẫn "so" trong cùng 1 câu.',
              'Đúng: Chỉ dùng 1 liên từ "Because" để nối 2 mệnh đề nguyên nhân – kết quả.',
              'Sai: Lỗi lặp "Although ... but ...".',
              'Sai: Ghép sai "because so".'
            ],
            ruleSummary: 'Trong tiếng Anh, 2 mệnh đề chỉ cần ĐÚNG 1 liên từ nối (chọn Because HOẶC so, chọn Although HOẶC but).'
          },
          {
            id: 'q-1-3-2',
            category: 'grammar',
            topic: 'Vị trí trạng từ tần suất',
            prompt: 'Chọn câu có vị trí trạng từ tần suất ĐÚNG:',
            options: ['She drinks usually green tea in the morning.', 'She is never late for her English class.', 'She never is late for her English class.', 'Usually she is drinking tea always.'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "usually" phải đứng trước động từ thường "drinks".',
              'Đúng: Trạng từ tần suất "never" đứng sau động từ To Be "is".',
              'Sai: "never" đứng sai vị trí trước "is".',
              'Sai: Lặp 2 trạng từ và sai thì.'
            ],
            ruleSummary: 'Trước động từ thường (usually drinks) · Sau động từ To Be (is never).'
          },
          {
            id: 'q-1-3-3',
            category: 'grammar',
            topic: 'Before / After + V-ing',
            prompt: 'After _____ dinner, I spend forty minutes practising listening.',
            options: ['eat', 'ate', 'eating', 'to eat'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Sau giới từ "after" không dùng động từ nguyên thể.',
              'Sai: Thiếu chủ ngữ nên không chia quá khứ trực tiếp sau "after".',
              'Đúng: Khi cùng chủ ngữ, dùng "After / Before + V-ing".',
              'Sai: Không dùng "to V" sau after.'
            ],
            ruleSummary: 'Before / After + V-ing, S + V (khi 2 vế cùng chủ ngữ).'
          },
          {
            id: 'q-1-3-4',
            category: 'grammar',
            topic: 'Chọn đúng liên từ',
            prompt: 'The lesson was quite long, _____ the examples were very easy to understand.',
            options: ['because', 'so', 'but', 'or'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Hai vế mang nghĩa tương phản (dài ↔ dễ hiểu), không phải nguyên nhân.',
              'Sai: Không phải quan hệ kết quả.',
              'Đúng: Dùng "but" để nối hai ý tương phản.',
              'Sai: Không phải lựa chọn.'
            ],
            ruleSummary: 'and (thêm ý) · but (tương phản) · so (kết quả) · because (lý do).'
          }
        ]
      },
      {
        id: 'ch-1-4',
        stageId: 1,
        code: 'Chương 1.4',
        title: 'Viết đoạn văn ngắn 4–5 câu chuẩn mạch & Đọc hiểu ý chính (Skimming A2)',
        estimatedMins: 25,
        grammar: {
          overview: 'Trước khi mơ tới bài luận IELTS 250 từ, người học ở Band 3.5–4.0 cần viết sạch lỗi một đoạn văn ngắn 4–5 câu (60–80 từ) có đủ Câu chủ đề → Lý do → Ví dụ → Câu chốt, đồng thời biết kỹ thuật đọc lướt bắt ý chính (Skimming) mà không cần tra từ điển từng chữ.',
          sections: [
            {
              title: '1. Công thức Đoạn văn 4 câu cho người mới bắt đầu (Mini-Paragraph)',
              formula: 'Câu 1: Ý chính (Topic) → Câu 2: Lý do (Because...) → Câu 3: Ví dụ (For example...) → Câu 4: Kết quả/Cảm nhận (As a result...)',
              explanation: 'Đừng viết 1 câu dài lê thê 40 từ toàn dấu phẩy. Hãy viết 4 câu ngắn gọn, mỗi câu đúng 1 thì và 1 nhiệm vụ rõ ràng.',
              examples: [
                { en: 'Reading English every day is a very helpful habit. First, it helps me learn new words in real sentences. For example, I read one short article every morning with my coffee. As a result, my vocabulary grows steadily every month.', vi: 'Đọc tiếng Anh mỗi ngày là thói quen rất hữu ích. Thứ nhất, nó giúp tôi học từ mới trong câu thật. Ví dụ, tôi đọc một bài ngắn mỗi sáng cùng ly cà phê. Kết quả là vốn từ của tôi tăng đều mỗi tháng.' }
              ]
            },
            {
              title: '2. Kỹ thuật Đọc hiểu không cần hiểu 100% từ mới (Skimming & Context)',
              formula: 'Bước 1: Đọc tiêu đề & câu đầu mỗi đoạn → Bước 2: Tìm từ khóa (Tên riêng, Số, Năm) → Bước 3: Đoán nghĩa từ lạ qua câu trước/sau',
              explanation: 'Ngay cả thí sinh Band 8.0 cũng gặp từ lạ trong bài đọc IELTS. Bí quyết là đọc câu đầu đoạn để nắm chủ đề, gạch chân danh từ/động từ chính và bỏ qua tính từ phụ nếu không ảnh hưởng câu hỏi.',
              examples: [
                { en: 'The weather was frigid, so everyone wore heavy coats and thick gloves.', vi: 'Chưa biết từ "frigid" nhưng nhờ "heavy coats, thick gloves" ta đoán ngay nghĩa là "rất lạnh / buốt giá"!' }
              ]
            },
            {
              title: '3. Lỗi "Comma Splice" (Nối 2 câu bằng dấu phẩy) — Sửa ngay từ A2',
              formula: 'SAI: S1 + V1, S2 + V2.   |   ĐÚNG: S1 + V1. S2 + V2.  HOẶC  S1 + V1, and/so/but S2 + V2.',
              explanation: 'Tiếng Việt hay dùng dấu phẩy để nối hai vế độc lập, nhưng trong tiếng Anh đó là lỗi dấu câu nghiêm trọng. Khi hết một cặp Chủ–Vị, hãy chấm câu (.) hoặc thêm liên từ.',
              examples: [
                { en: 'Wrong: I like coffee, it keeps me awake. → Right: I like coffee because it keeps me awake.', vi: 'Sửa lỗi nối 2 câu bằng dấu phẩy bằng cách thêm liên từ hoặc tách thành 2 câu.' }
              ]
            }
          ],
          commonTraps: [
            'Sai: "I wake up at 6 a.m., I brush my teeth, I go to work." → Đúng: "I wake up at 6 a.m., brush my teeth, and go to work."',
            'Cố dịch từng từ một khi đọc bài ngắn → vừa chậm vừa dễ bỏ cuộc; hãy đọc theo cụm ý (Chunk reading).',
            'Viết cả đoạn chỉ có 1 ý chung chung mà không có câu ví dụ cụ thể (For example...).'
          ]
        },
        vocab: [
          { word: 'paragraph', ipa: '/ˈpær.ə.ɡrɑːf/', pos: 'n', meaning: 'đoạn văn', example: 'Each paragraph should focus on one clear idea.', exampleVi: 'Mỗi đoạn văn nên tập trung vào một ý rõ ràng.' },
          { word: 'headline', ipa: '/ˈhed.laɪn/', pos: 'n', meaning: 'tiêu đề bài báo', example: 'Read the headline first to guess the topic.', exampleVi: 'Đọc tiêu đề trước để đoán chủ đề.' },
          { word: 'context', ipa: '/ˈkɒn.tekst/', pos: 'n', meaning: 'ngữ cảnh', example: 'You can guess the meaning of new words from context.', exampleVi: 'Bạn có thể đoán nghĩa từ mới dựa vào ngữ cảnh.' },
          { word: 'steadily', ipa: '/ˈsted.əl.i/', pos: 'adv', meaning: 'đều đặn, vững chắc', example: 'Her listening score improved steadily over three months.', exampleVi: 'Điểm nghe của cô ấy tăng đều qua ba tháng.' },
          { word: 'summary', ipa: '/ˈsʌm.ər.i/', pos: 'n', meaning: 'bản tóm tắt', example: 'Write a two-sentence summary after reading the text.', exampleVi: 'Viết một bản tóm tắt hai câu sau khi đọc văn bản.' },
          { word: 'key point', ipa: '/kiː pɔɪnt/', pos: 'n', meaning: 'ý chính, điểm cốt lõi', example: 'Underline the key point in the first sentence.', exampleVi: 'Gạch chân ý chính trong câu đầu tiên.' }
        ],
        quiz: [
          {
            id: 'q-1-4-1',
            category: 'grammar',
            topic: 'Chống lỗi Comma Splice',
            prompt: 'Câu nào KHÔNG mắc lỗi nối 2 mệnh đề độc lập chỉ bằng dấu phẩy (Comma Splice)?',
            options: ['The course is free, many students join it.', 'The course is free, so many students join it.', 'I bought a new book, it has ten chapters.', 'She works hard, she wants to succeed.'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Nối 2 câu độc lập chỉ bằng dấu phẩy.',
              'Đúng: Có dấu phẩy đi kèm liên từ kết quả "so".',
              'Sai: Lỗi Comma Splice giữa "book" và "it".',
              'Sai: Lỗi Comma Splice giữa "hard" và "she".'
            ],
            ruleSummary: 'Không bao giờ nối 2 mệnh đề độc lập chỉ bằng dấu phẩy; phải dùng dấu chấm (.), chấm phẩy (;) hoặc liên từ.'
          },
          {
            id: 'q-1-4-2',
            category: 'reading',
            topic: 'Đoán nghĩa qua ngữ cảnh',
            prompt: 'Trong câu "The instructions were so concise that I understood the whole process in thirty seconds", từ "concise" gần nghĩa nhất với:',
            options: ['rất dài dòng', 'ngắn gọn, súc tích', 'rất khó hiểu', 'bị viết sai'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Dài dòng thì không thể hiểu trong 30 giây.',
              'Đúng: Ngữ cảnh "hiểu toàn bộ quy trình trong 30 giây" cho thấy "concise" nghĩa là ngắn gọn, súc tích.',
              'Sai: Trái ngược ngữ cảnh.',
              'Sai: Không hợp nghĩa.'
            ],
            ruleSummary: 'Luôn nhìn kết quả hoặc ví dụ ngay cạnh từ mới để đoán sắc thái nghĩa trước khi tra từ điển.'
          },
          {
            id: 'q-1-4-3',
            category: 'writing',
            topic: 'Cấu trúc đoạn văn ngắn',
            prompt: 'Thứ tự hợp lý nhất cho một đoạn văn ngắn 4 câu chuẩn mạch là gì?',
            options: ['Ví dụ → Câu chốt → Ý chính → Lý do', 'Ý chính (Topic) → Lý do → Ví dụ cụ thể → Kết quả/Chốt ý', '4 câu ví dụ liên tiếp không có câu chủ đề', 'Chỉ viết 1 câu duy nhất thật dài'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Thiếu câu chủ đề mở đầu khiến người đọc không biết đoạn nói về gì.',
              'Đúng: Topic → Reason → Example → Result là bộ khung nền tảng từ A2 lên tới IELTS 8.0.',
              'Sai: Không có luận điểm chính.',
              'Sai: Dễ sai ngữ pháp và mất điểm mạch lạc.'
            ],
            ruleSummary: '1 đoạn văn = 1 ý chính ở câu đầu + giải thích + ví dụ + câu chốt.'
          },
          {
            id: 'q-1-4-4',
            category: 'reading',
            topic: 'Kỹ thuật Skimming',
            prompt: 'Khi muốn nắm nhanh ý chính của một đoạn văn tiếng Anh trong 10 giây, bạn nên đọc vị trí nào trước tiên?',
            options: ['Đọc ngược từ chữ cuối cùng', 'Đọc câu đầu tiên (và câu cuối) của đoạn văn', 'Đếm số lượng tính từ trong đoạn', 'Tra từ điển tất cả các từ chưa biết trước khi đọc'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không giúp hiểu cấu trúc đoạn.',
              'Đúng: Trong văn phong tiếng Anh, câu đầu tiên (Topic Sentence) thường chứa ngay ý chính của cả đoạn.',
              'Sai: Không liên quan đến ý chính.',
              'Sai: Rất tốn thời gian và cắt đứt mạch hiểu.'
            ],
            ruleSummary: 'Skimming = Tiêu đề + Câu đầu mỗi đoạn + Từ khóa in đậm/số liệu.'
          }
        ]
      }
    ],

    // PHASE 3 (stageId: 2) — A2 -> B1 (Band 4.0–5.5)
    2: [
      {
        id: 'ch-2-3',
        stageId: 2,
        code: 'Chương 2.3',
        title: 'Viết đoạn PEEL chuẩn (Point–Explain–Example–Link) & Tả biểu đồ cơ bản',
        estimatedMins: 30,
        grammar: {
          overview: 'Bước sang B1 (Band 4.5–5.5), bạn bắt đầu làm quen với tư duy viết học thuật thực thụ: triển khai thân bài theo khung PEEL 4 bước và biết mô tả chính xác xu hướng tăng/giảm/ổn định kèm giới từ số liệu cho IELTS Writing Task 1.',
          sections: [
            {
              title: '1. Khung viết thân bài PEEL (Dùng xuyên suốt từ Band 5.0 lên 8.0+)',
              formula: 'P (Point — Luận điểm) → E (Explain — Tại sao/Cơ chế) → E (Example — Dẫn chứng) → L (Link — Nối lại đề bài)',
              explanation: 'Điểm khác biệt giữa Band 4.5 và Band 5.5–6.0 là không chỉ "kể lể ý" mà biết GIẢI THÍCH cơ chế (This is because... / As a result...) và minh họa bằng ví dụ ngắn.',
              examples: [
                { en: '[P] Public transport reduces city traffic. [E] Because one bus can carry fifty passengers, far fewer private cars enter downtown roads. [E] For instance, cities with reliable metro lines see shorter rush-hour delays. [L] Therefore, expanding transit is a practical solution to congestion.', vi: 'Mẫu đoạn PEEL 4 câu hoàn chỉnh, mạch lạc và sạch lỗi.' }
              ]
            },
            {
              title: '2. Bộ từ vựng & cấu trúc mô tả xu hướng Task 1 cơ bản',
              formula: 'S + increased / rose / grew / fell / dropped + sharply / steadily / slightly + from X to Y (in + năm)',
              explanation: 'Có 2 cấu trúc nền tảng cần đổi qua lại để không bị lặp: (1) Động từ + Trạng từ (rose sharply); (2) There was a + Tính từ + Danh từ (There was a sharp rise in...).',
              examples: [
                { en: 'Online sales rose steadily from 15% in 2015 to 42% in 2022.', vi: 'Doanh số trực tuyến tăng đều từ 15% năm 2015 lên 42% năm 2022.' },
                { en: 'There was a sharp drop in coal usage between 2018 and 2023.', vi: 'Có một sự sụt giảm mạnh về lượng tiêu thụ than từ 2018 đến 2023.' }
              ]
            },
            {
              title: '3. Phân biệt 3 giới từ số liệu sống còn: to, by và of',
              formula: 'rose TO 50% (lên tới mốc 50%)  |  rose BY 20% (tăng thêm 20%)  |  a rise OF 20% (mức tăng 20%)',
              explanation: 'Rất nhiều thí sinh mất điểm Task Achievement chỉ vì nhầm "tăng thêm" (by) với "tăng tới mốc" (to). Ví dụ đi từ 30% lên 50%: rose to 50% = rose by 20%.',
              examples: [
                { en: 'The number of learners increased from 200 to 350 — an increase of 150.', vi: 'Số người học tăng từ 200 lên 350 — mức tăng 150 người.' }
              ]
            }
          ],
          commonTraps: [
            'Sai: "The rate was increased sharply." → Đúng: "The rate increased sharply." (increase/rise/fall là nội động từ, không chia bị động!).',
            'Sai: "There was a sharply rise." → Đúng: "There was a sharp rise." (Trước danh từ "rise" phải dùng tính từ "sharp", không dùng trạng từ).',
            'Sai: "Sales rose by 50% (khi số liệu tăng từ 40% lên 50%)." → Đúng: "Sales rose to 50%" hoặc "rose by 10 percentage points".'
          ]
        },
        vocab: [
          { word: 'fluctuate', ipa: '/ˈflʌk.tʃu.eɪt/', pos: 'v', meaning: 'dao động lên xuống', example: 'Oil prices fluctuated slightly throughout the year.', exampleVi: 'Giá dầu dao động nhẹ trong suốt cả năm.' },
          { word: 'remain stable', ipa: '/rɪˈmeɪn ˈsteɪ.bəl/', pos: 'v phr', meaning: 'giữ nguyên ổn định', example: 'Water consumption remained stable at 120 litres per day.', exampleVi: 'Lượng tiêu thụ nước giữ ổn định ở mức 120 lít mỗi ngày.' },
          { word: 'reach a peak', ipa: '/riːtʃ ə piːk/', pos: 'v phr', meaning: 'đạt đỉnh cao nhất', example: 'Tourist arrivals reached a peak of 4 million in 2019.', exampleVi: 'Lượng khách du lịch đạt đỉnh 4 triệu vào năm 2019.' },
          { word: 'gradual', ipa: '/ˈɡrædʒ.u.əl/', pos: 'adj', meaning: 'từ từ, dần dần', example: 'The chart shows a gradual rise in renewable energy.', exampleVi: 'Biểu đồ cho thấy sự tăng dần của năng lượng tái tạo.' },
          { word: 'proportion', ipa: '/prəˈpɔː.ʃən/', pos: 'n', meaning: 'tỷ lệ phần trăm', example: 'The proportion of smartphone users doubled in five years.', exampleVi: 'Tỷ lệ người dùng điện thoại thông minh tăng gấp đôi trong năm năm.' },
          { word: 'congestion', ipa: '/kənˈdʒes.tʃən/', pos: 'n', meaning: 'sự ùn tắc giao thông', example: 'Better bus routes can ease urban congestion.', exampleVi: 'Các tuyến xe buýt tốt hơn có thể giảm ùn tắc đô thị.' }
        ],
        quiz: [
          {
            id: 'q-2-3-1',
            category: 'grammar',
            topic: 'Giới từ số liệu to / by / of',
            prompt: 'Số lượng đăng ký tăng từ 100 lên 140. Câu nào diễn đạt CHÍNH XÁC?',
            options: ['Registrations rose by 140.', 'Registrations rose to 140, representing an increase of 40.', 'Registrations rose of 40.', 'Registrations were risen to 140.'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Tăng thêm 40 chứ không phải tăng thêm 140.',
              'Đúng: Lên tới mốc 140 dùng "to 140", mức tăng 40 sau danh từ "increase" dùng "of 40".',
              'Sai: Sau động từ "rose" dùng "by", không dùng "of".',
              'Sai: Không chia bị động cho nội động từ "rise".'
            ],
            ruleSummary: 'rise TO (mốc mới) · rise BY (lượng chênh lệch) · a rise OF (sau danh từ).'
          },
          {
            id: 'q-2-3-2',
            category: 'grammar',
            topic: 'Tính từ + Danh từ trong Task 1',
            prompt: 'Between 2010 and 2020, there was a _____ in solar power output.',
            options: ['steadily grow', 'steady growth', 'steadily growth', 'steady grew'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Sau "a" cần cụm Tính từ + Danh từ.',
              'Đúng: "a steady growth" (tính từ + danh từ).',
              'Sai: Không dùng trạng từ "steadily" trước danh từ "growth".',
              'Sai: "grew" là động từ quá khứ, không phải danh từ.'
            ],
            ruleSummary: 'Đổi cấu trúc Task 1: V + Adv (grew steadily) ↔ There was a + Adj + N (a steady growth).'
          },
          {
            id: 'q-2-3-3',
            category: 'writing',
            topic: 'Khung PEEL',
            prompt: 'Trong khung viết đoạn thân bài PEEL, chữ "E" đầu tiên (Explain) có vai trò gì?',
            options: ['Chép lại đề bài nguyên văn', 'Giải thích cơ chế tại sao luận điểm ở câu đầu lại đúng', 'Kết thúc toàn bộ bài luận', 'Liệt kê càng nhiều từ khó càng tốt'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Chép lại đề không mang lại điểm lập luận.',
              'Đúng: Explain giải thích nguyên nhân – cơ chế để luận điểm thuyết phục thay vì chỉ nêu ý suông.',
              'Sai: Đó là phần Conclusion.',
              'Sai: Nhồi từ khó không có giải thích làm tụt điểm Coherence.'
            ],
            ruleSummary: 'PEEL = Point (Luận điểm) → Explain (Giải thích) → Example (Ví dụ) → Link (Kết nối).'
          },
          {
            id: 'q-2-3-4',
            category: 'grammar',
            topic: 'Nội động từ tăng/giảm',
            prompt: 'Chọn câu ĐÚNG ngữ pháp khi mô tả số liệu quá khứ:',
            options: ['The unemployment rate was dropped in 2022.', 'The unemployment rate dropped sharply in 2022.', 'The unemployment rate was fell in 2022.', 'The unemployment rate is drop in 2022.'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không chia bị động "was dropped" khi nói số liệu tự giảm.',
              'Đúng: Dùng thì Quá khứ đơn chủ động "dropped sharply".',
              'Sai: "fall" là nội động từ, không bao giờ có "was fell".',
              'Sai: Sai thì và sai cấu trúc.'
            ],
            ruleSummary: 'Các động từ xu hướng (rise, fall, drop, increase, decline) chia CHỦ ĐỘNG.'
          }
        ]
      },
      {
        id: 'ch-2-4',
        stageId: 2,
        code: 'Chương 2.4',
        title: 'Nghe bắt bẫy đổi ý (Distractors) & Mở rộng câu trả lời Speaking Part 1–2',
        estimatedMins: 25,
        grammar: {
          overview: 'Ở Band 4.5–5.5, hai rào cản lớn nhất là: (1) Bị lừa bởi bẫy tự sửa thông tin (Distractors) trong IELTS Listening; và (2) Trả lời Speaking quá cụt ("Yes, I like music.") khiến giám khảo không có dữ liệu chấm điểm. Chương này trang bị công thức mở rộng 3 bước AREA cho Speaking và cách bắt tín hiệu đổi ý khi nghe.',
          sections: [
            {
              title: '1. Nhận diện 4 tín hiệu bẫy đổi ý trong IELTS Listening (Distractors)',
              formula: 'Thông tin 1 (Bẫy) → Từ báo hiệu (actually / sorry / oh wait / we changed it to / used to) → ĐÁP ÁN THẬT',
              explanation: 'Trong bài nghe IELTS, người nói rất hay đọc một con số, ngày giờ hoặc lựa chọn trước rồi tự sửa lại ngay sau đó. Đừng ghi xong câu đầu là ngừng nghe!',
              examples: [
                { en: 'The workshop is on Thursday—oh wait, sorry, they moved it to Friday afternoon.', vi: 'Hội thảo vào thứ Năm — ồ khoan, xin lỗi, họ dời sang chiều thứ Sáu rồi. (Đáp án: Friday!)' },
                { en: 'I used to live in a flat, but recently I moved into a shared house.', vi: 'Trước đây tôi ở căn hộ, nhưng gần đây chuyển sang nhà ở ghép. (Hiện tại: shared house!)' }
              ]
            },
            {
              title: '2. Công thức Mở rộng Speaking Part 1: A-R-E (Answer – Reason – Example)',
              formula: 'Trả lời trực tiếp (1 câu) + Lý do (1 câu) + Ví dụ / Thói quen cụ thể (1 câu) = Câu trả lời chuẩn 3 câu!',
              explanation: 'Đừng bao giờ chỉ trả lời "Yes" hoặc "No". Công thức A-R-E kéo độ dài tự nhiên lên 20–30 giây — đúng chuẩn B1 → B2 mà không bị học thuộc lòng.',
              examples: [
                { en: 'Q: Do you like reading? — [A] Yes, I enjoy it quite a lot. [R] It helps me unwind after a long day of coding. [E] For example, I usually read twenty pages of a science book before sleep.', vi: 'Câu trả lời 3 câu mạch lạc, tự nhiên, đủ ý cho Band 5.5–6.5.' }
              ]
            },
            {
              title: '3. Kể chuyện Speaking Part 2 theo trục Quá khứ – Hiện tại – Cảm nhận',
              formula: 'Mở đầu (Khi nào / Ở đâu) → Diễn biến (Chuyện gì xảy ra — Past Simple) → Cảm nhận & Bài học (Why it mattered)',
              explanation: 'Dùng 1 phút chuẩn bị để ghi 6–8 từ khóa theo 3 mốc trên giúp bạn nói trôi chảy đủ 1,5–2 phút không bị bí ý giữa chừng.',
              examples: [
                { en: 'One skill I\'m really proud of learning is soldering my first circuit board last winter. At first my joints looked messy, but after practising for a week, the LED blinked on the very first try.', vi: 'Kể trải nghiệm thật với thì Quá khứ đơn nhất quán và cảm xúc tự nhiên.' }
              ]
            }
          ],
          commonTraps: [
            'Nghe thấy từ khóa đầu tiên là chốt đáp án ngay, bỏ qua câu "actually / however / instead" ngay sau đó.',
            'Trả lời Speaking Part 1 chỉ 3–5 từ ("Yes, I do. It is good.") rồi im lặng nhìn giám khảo.',
            'Kể chuyện quá khứ trong Speaking Part 2 nhưng quên chia quá khứ (nói "Yesterday I go and meet my friend").'
          ]
        },
        vocab: [
          { word: 'actually', ipa: '/ˈæk.tʃu.ə.li/', pos: 'adv', meaning: 'thực ra là (hay dùng để sửa thông tin)', example: 'Actually, the meeting starts at ten, not nine.', exampleVi: 'Thực ra cuộc họp bắt đầu lúc mười giờ, không phải chín giờ.' },
          { word: 'unwind', ipa: '/ʌnˈwaɪnd/', pos: 'v', meaning: 'thư giãn, xả hơi sau giờ làm', example: 'Listening to acoustic music helps me unwind.', exampleVi: 'Nghe nhạc acoustic giúp tôi thư giãn.' },
          { word: 'memorable', ipa: '/ˈmem.ər.ə.bəl/', pos: 'adj', meaning: 'đáng nhớ', example: 'Completing my first microcontroller project was truly memorable.', exampleVi: 'Hoàn thành dự án vi điều khiển đầu tiên thật sự đáng nhớ.' },
          { word: 'postpone', ipa: '/pəʊstˈpəʊn/', pos: 'v', meaning: 'hoãn lại sang lúc khác', example: 'They decided to postpone the trip until Sunday.', exampleVi: 'Họ quyết định hoãn chuyến đi sang Chủ Nhật.' },
          { word: 'currently', ipa: '/ˈkʌr.ənt.li/', pos: 'adv', meaning: 'hiện tại đang', example: 'I am currently working on my English pronunciation.', exampleVi: 'Hiện tại tôi đang rèn luyện phát âm tiếng Anh.' },
          { word: 'originally', ipa: '/əˈrɪdʒ.ən.əl.i/', pos: 'adv', meaning: 'ban đầu vốn dĩ', example: 'Originally, we planned to meet at the cafe, but it was closed.', exampleVi: 'Ban đầu chúng tôi định gặp ở quán cà phê, nhưng quán đóng cửa.' }
        ],
        quiz: [
          {
            id: 'q-2-4-1',
            category: 'listening',
            topic: 'Bắt bẫy Distractor',
            prompt: 'Người nói đọc: "The ticket normally costs £25, though students pay £18 — oh sorry, that was last year, it is £20 now." Giá vé sinh viên HIỆN TẠI là:',
            options: ['£25', '£18', '£20', 'Miễn phí'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: £25 là giá vé thường.',
              'Sai: £18 là giá năm ngoái (bẫy Distractor!).',
              'Đúng: Sau tín hiệu "oh sorry, that was last year", đáp án hiện tại là £20.',
              'Sai: Không đề cập miễn phí.'
            ],
            ruleSummary: 'Luôn nghe trọn câu sau các từ báo bẫy: oh sorry, actually, used to, originally, instead.'
          },
          {
            id: 'q-2-4-2',
            category: 'speaking',
            topic: 'Công thức A-R-E',
            prompt: 'Khi giám khảo hỏi "Do you prefer mornings or evenings?", câu trả lời nào áp dụng tốt công thức A-R-E (Answer–Reason–Example)?',
            options: [
              'Mornings.',
              'I prefer mornings because my mind is fresh. For instance, I usually finish my hardest study tasks before 8 a.m.',
              'Morning is good and evening is also good.',
              'I don\'t know, maybe both.'
            ],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Quá ngắn (1 từ).',
              'Đúng: Đủ 3 bước Answer (prefer mornings) + Reason (mind is fresh) + Example (finish tasks before 8 a.m.).',
              'Sai: Chung chung, không có lý do hay ví dụ.',
              'Sai: Né tránh câu hỏi, thiếu thông tin chấm điểm.'
            ],
            ruleSummary: 'Speaking Part 1: luôn mở rộng thành 2–3 câu theo trục Trả lời → Lý do → Ví dụ.'
          },
          {
            id: 'q-2-4-3',
            category: 'grammar',
            topic: 'Thì quá khứ khi kể chuyện Part 2',
            prompt: 'Last summer, I _____ a small robot with my friend and we _____ it in a school contest.',
            options: ['build / test', 'built / tested', 'am building / tested', 'have built / test'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Có mốc "Last summer" phải dùng quá khứ đơn.',
              'Đúng: Cả 2 hành động xảy ra trong quá khứ đều chia Quá khứ đơn (built / tested).',
              'Sai: Lệch thì hiện tại tiếp diễn và quá khứ.',
              'Sai: Không dùng Hiện tại hoàn thành với mốc quá khứ cụ thể "Last summer".'
            ],
            ruleSummary: 'Mốc thời gian quá khứ xác định (yesterday, last year, in 2023) → luôn chia Quá khứ đơn (V2/V-ed).'
          },
          {
            id: 'q-2-4-4',
            category: 'vocabulary',
            topic: 'Từ tín hiệu đổi ý',
            prompt: 'Từ nào sau đây thường báo hiệu thông tin sắp sửa bị thay đổi trong IELTS Listening?',
            options: ['and', 'actually / instead', 'firstly', 'for example'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "and" chỉ thêm thông tin.',
              'Đúng: "actually / instead / oh wait" báo hiệu người nói sắp sửa lại thông tin vừa nêu.',
              'Sai: "firstly" dùng liệt kê.',
              'Sai: "for example" đưa ví dụ.'
            ],
            ruleSummary: 'Tập trung tối đa ngay khi nghe thấy: actually, instead, sorry, wait, changed to.'
          }
        ]
      }
    ],

    // PHASE 4 (stageId: 3) — B1 -> B2 (Band 5.5–6.5)
    3: [
      {
        id: 'ch-3-3',
        stageId: 3,
        code: 'Chương 3.3',
        title: 'Paraphrase 4 Kỹ thuật Chuẩn IELTS (Đồng nghĩa, Đổi từ loại, Đổi cấu trúc, Bị động)',
        estimatedMins: 30,
        grammar: {
          overview: 'Paraphrase (diễn đạt lại cùng ý bằng ngôn từ và cấu trúc khác) là kỹ năng SỐ 1 quyết định bạn có vượt qua mốc Band 6.0 để lên 6.5–7.5 hay không — dùng trực tiếp trong cả Reading (tìm đáp án bị biến đổi chữ), Listening, Writing (mở bài không chép đề) và Speaking.',
          sections: [
            {
              title: '1. Kỹ thuật 1 & 2: Dùng Từ đồng nghĩa chính xác & Đổi Từ loại (Word Form)',
              formula: 'Động từ ↔ Danh từ (grow rapidly ↔ rapid growth)  |  Tính từ ↔ Danh từ (important ↔ of great importance)',
              explanation: 'Đừng chỉ thay từng từ bằng từ điển đồng nghĩa (rất dễ lệch sắc thái!). Kết hợp đổi từ loại giúp câu văn tự nhiên và đạt điểm Lexical Resource + Grammar cao hơn hẳn.',
              examples: [
                { en: 'Đề: Many young people use smartphones too much. → Paraphrase: Excessive smartphone usage has become widespread among young adults.', vi: 'Đổi động từ "use too much" thành cụm danh từ "excessive smartphone usage".' }
              ]
            },
            {
              title: '2. Kỹ thuật 3 & 4: Đảo Chủ động ↔ Bị động & Đổi góc nhìn Cấu trúc câu',
              formula: 'A causes B ↔ B stems from A  |  S + V + O ↔ O + be + V3 (by S)  |  People think... ↔ It is widely believed that...',
              explanation: 'Đổi góc nhìn từ chủ động sang bị động hoặc dùng chủ ngữ giả giúp bạn viết lại mở bài Task 2 sạch sẽ 100% chỉ trong 30 giây.',
              examples: [
                { en: 'Đề: Governments should spend more money on public health. → Paraphrase: Greater public funding ought to be allocated to healthcare services.', vi: 'Chuyển chủ động sang bị động kèm cụm học thuật "allocate funding to".' }
              ]
            },
            {
              title: '3. Nhận diện Paraphrase trong IELTS Reading (Bẫy lặp từ mặt chữ)',
              formula: 'Từ trong câu hỏi (vd: "cost-effective") ↔ Cụm đồng nghĩa trong bài đọc (vd: "saves money without losing quality")',
              explanation: 'Trong bài đọc IELTS, đáp án đúng thường được diễn đạt bằng ý tương đương (Paraphrase), còn câu chứa y hệt từ mặt chữ của câu hỏi nhiều khi lại là câu bẫy!',
              examples: [
                { en: 'Câu hỏi: "a lack of qualified staff" ↔ Bài đọc: "shortages of trained personnel"', vi: 'Luyện lập bảng cặp Paraphrase sau mỗi bài đọc sẽ giúp tốc độ đọc tăng gấp đôi.' }
              ]
            }
          ],
          commonTraps: [
            'Dùng từ đồng nghĩa sai sắc thái (ví dụ thay "children" bằng "offspring" trong bài nói chuyện gia đình — nghe như sinh học!).',
            'Cố paraphrase cả thuật ngữ cố định không nên đổi (ví dụ "solar energy", "microcontroller", "climate change" giữ nguyên được).',
            'Chép nguyên văn cả câu đề bài vào mở bài IELTS Writing Task 2 → bị giám khảo gạch khỏi tổng số từ tính điểm.'
          ]
        },
        vocab: [
          { word: 'allocate', ipa: '/ˈæl.ə.keɪt/', pos: 'v', meaning: 'phân bổ (ngân sách, nguồn lực)', example: 'More funds should be allocated to rural schools.', exampleVi: 'Nên phân bổ thêm ngân sách cho trường học nông thôn.' },
          { word: 'excessive', ipa: '/ekˈses.ɪv/', pos: 'adj', meaning: 'quá mức (thay cho too much)', example: 'Excessive screen time can disrupt sleep quality.', exampleVi: 'Thời gian dùng màn hình quá mức có thể làm rối loạn giấc ngủ.' },
          { word: 'widespread', ipa: '/ˌwaɪdˈspred/', pos: 'adj', meaning: 'phổ biến rộng rãi (thay cho very popular)', example: 'Remote work has become widespread since 2020.', exampleVi: 'Làm việc từ xa đã trở nên phổ biến rộng rãi từ năm 2020.' },
          { word: 'shortage', ipa: '/ˈʃɔː.tɪdʒ/', pos: 'n', meaning: 'sự thiếu hụt (thay cho lack of)', example: 'The industry faces a shortage of skilled hardware engineers.', exampleVi: 'Ngành công nghiệp đang đối mặt với sự thiếu hụt kỹ sư phần cứng lành nghề.' },
          { word: 'stem from', ipa: '/stem frɒm/', pos: 'v phr', meaning: 'bắt nguồn từ (đảo chiều của cause)', example: 'Many urban issues stem from rapid population growth.', exampleVi: 'Nhiều vấn đề đô thị bắt nguồn từ sự tăng dân số nhanh.' },
          { word: 'viable', ipa: '/ˈvaɪ.ə.bəl/', pos: 'adj', meaning: 'khả thi (thay cho possible/good)', example: 'Solar power is now a viable alternative to coal.', exampleVi: 'Điện mặt trời hiện là lựa chọn thay thế khả thi cho than đá.' }
        ],
        quiz: [
          {
            id: 'q-3-3-1',
            category: 'writing',
            topic: 'Paraphrase đề bài Task 2',
            prompt: 'Cách paraphrase TỰ NHIÊN và CHUẨN nhất cho câu "Cars cause serious air pollution in big cities":',
            options: [
              'Automobiles make big air dirtiness in giant towns.',
              'Severe urban air pollution largely stems from private vehicle emissions.',
              'Cars cause serious air pollution in big cities very much.',
              'Big cities have cars that cause serious air pollution.'
            ],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Dịch từ điển máy móc ("air dirtiness" không tồn tại trong tiếng Anh tự nhiên!).',
              'Đúng: Kết hợp đổi từ loại + đảo chiều nguyên nhân bằng "stems from" + collocation tự nhiên.',
              'Sai: Chép lại nguyên câu đề bài.',
              'Sai: Gần như lặp lại toàn bộ cụm từ đề bài.'
            ],
            ruleSummary: 'Paraphrase tốt = đổi cấu trúc + đổi từ loại + giữ đúng collocation tự nhiên.'
          },
          {
            id: 'q-3-3-2',
            category: 'reading',
            topic: 'Nhận diện Paraphrase trong Reading',
            prompt: 'Trong bài đọc có câu "The bridge was shut down temporarily for structural repairs". Cụm nào ở câu hỏi đồng nghĩa chính xác?',
            options: ['permanently demolished', 'closed for a short period to be fixed', 'opened ahead of schedule', 'built at a lower cost'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "temporarily" (tạm thời) trái nghĩa với "permanently" (vĩnh viễn).',
              'Đúng: shut down = closed, temporarily = for a short period, repairs = to be fixed.',
              'Sai: Trái nghĩa hoàn toàn.',
              'Sai: Không đề cập chi phí.'
            ],
            ruleSummary: 'Tách cụm nghĩa: shut down (đóng) + temporarily (tạm thời) + repairs (sửa chữa).'
          },
          {
            id: 'q-3-3-3',
            category: 'grammar',
            topic: 'Đổi từ loại sang Danh từ hóa',
            prompt: 'Chuyển câu "Online courses are becoming more popular" sang dạng đổi từ loại chuẩn B2:',
            options: ['Online courses are popularizing more.', 'The growing popularity of online courses is unmistakable.', 'Popular online courses are becoming.', 'Online courses have popular growth.'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "popularize" là ngoại động từ, dùng sai ngữ cảnh.',
              'Đúng: Đổi "becoming more popular" thành cụm danh từ "the growing popularity of...".',
              'Sai: Câu cụt thiếu bổ ngữ.',
              'Sai: Sai collocation "popular growth".'
            ],
            ruleSummary: 'Nominalization: adj/verb (becoming more popular) → noun phrase (the growing popularity).'
          },
          {
            id: 'q-3-3-4',
            category: 'vocabulary',
            topic: 'Chọn sắc thái từ đồng nghĩa',
            prompt: 'Khi viết IELTS Task 2 về chủ đề giáo dục, từ nào thay thế "children" tự nhiên hơn "offspring"?',
            options: ['offspring', 'youngsters / young learners', 'tiny humans', 'kids (trong văn viết trang trọng)'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "offspring" thường dùng trong sinh học/động vật hoặc văn cảnh di truyền.',
              'Đúng: "youngsters / young learners / adolescents" tự nhiên và chuẩn văn phong học thuật.',
              'Sai: Không phải tiếng Anh học thuật.',
              'Sai: "kids" quá suồng sã cho IELTS Writing Task 2.'
            ],
            ruleSummary: 'Luôn kiểm tra Register (văn phong trang trọng hay thân mật) khi chọn từ đồng nghĩa.'
          }
        ]
      },
      {
        id: 'ch-3-4',
        stageId: 3,
        code: 'Chương 3.4',
        title: 'Nhập môn IELTS 4 Kỹ năng: Reading T/F/NG & Writing Task 2 Chuẩn Band 6.5',
        estimatedMins: 30,
        grammar: {
          overview: 'Chương chốt của Phase 4 giúp bạn bước chân vững vàng vào phòng thi IELTS thật: phân biệt rạch ròi FALSE với NOT GIVEN trong Reading (dạng mất điểm nhiều nhất ở Band 5.5–6.5) và nắm trọn bố cục 4 đoạn của bài luận IELTS Writing Task 2 (250+ từ) đạt chuẩn Band 6.5+.',
          sections: [
            {
              title: '1. Giải mã dứt điểm TRUE / FALSE / NOT GIVEN trong IELTS Reading',
              formula: 'TRUE = Đồng ý hoàn toàn | FALSE = Trái ngược trực tiếp (có bằng chứng bác bỏ) | NOT GIVEN = Bài đọc KHÔNG nói tới chi tiết đó',
              explanation: 'Mẹo vàng chống nhầm FALSE và NOT GIVEN: Hãy thử viết câu PHỦ ĐỊNH của đề bài. Nếu bài đọc chứng minh được câu phủ định đó → FALSE. Nếu bài đọc không nhắc đến hoặc không đủ cơ sở so sánh → NOT GIVEN (tuyệt đối không tự suy diễn bằng kiến thức ngoài!).',
              examples: [
                { en: 'Bài đọc: "The museum opened in 1995 and attracts 200,000 visitors annually." — Câu hỏi: "It is the most popular museum in the city." → NOT GIVEN (có số liệu nhưng KHÔNG so sánh với bảo tàng khác!).', vi: 'Bẫy so sánh nhất (most, only, all, never) cực kỳ hay rơi vào NOT GIVEN hoặc FALSE.' }
              ]
            },
            {
              title: '2. Bố cục 4 Đoạn Vàng của IELTS Writing Task 2 (260–290 từ · 40 phút)',
              formula: '1. Intro (2 câu: Paraphrase + Thesis) → 2. Body 1 (PEEL) → 3. Body 2 (PEEL) → 4. Conclusion (2 câu chốt lập trường)',
              explanation: 'Quản lý 40 phút thông minh: 5 phút lập dàn ý (chốt 2 ý chính + ví dụ) → 30 phút viết sạch 4 đoạn → 5 phút cuối tự soát 4 lỗi kinh điển (mạo từ, thì, số ít/nhiều, dấu phẩy).',
              examples: [
                { en: 'Thesis rõ ràng: "While automation inevitably replaces certain routine jobs, I believe its long-term benefits outweigh the drawbacks provided that workers receive adequate retraining."', vi: 'Câu Thesis vừa nêu rõ lập trường vừa mở đường cho 2 đoạn thân bài cân đối.' }
              ]
            },
            {
              title: '3. Phân bổ thời gian & chiến thuật làm đề 4 kỹ năng mức Band 6.5',
              formula: 'Listening: đọc trước câu hỏi 30s | Reading: 15p–20p–25p cho 3 Passage | Writing: 20p Task 1 + 40p Task 2',
              explanation: 'Ở mức Band 6.5, bạn chỉ cần làm đúng khoảng 27–29/40 câu Listening và Reading. Đừng sa lầy 5 phút vào 1 câu cực khó rồi bỏ trống 5 câu dễ ở cuối bài!',
              examples: [
                { en: 'Chiến thuật 2 lượt: Làm chắc câu dễ/trung bình trước, đánh dấu câu khó quay lại sau 3 phút cuối.', vi: 'Giúp ổn định tâm lý và tối ưu điểm thực tế ngay từ lần thi thử đầu tiên.' }
              ]
            }
          ],
          commonTraps: [
            'Chọn FALSE cho câu NOT GIVEN chỉ vì dùng kiến thức ngoài đời để suy đoán thay vì bám sát văn bản.',
            'Viết bài luận Task 2 dưới 250 từ hoặc thiếu hẳn đoạn Kết bài (Conclusion) do không canh giờ.',
            'Trong Task 2 dạng "Discuss both views and give your opinion", chỉ bàn 1 mặt hoặc quên nêu rõ quan điểm cá nhân.'
          ]
        },
        vocab: [
          { word: 'contradict', ipa: '/ˌkɒn.trəˈdɪkt/', pos: 'v', meaning: 'mâu thuẫn, trái ngược trực tiếp (dấu hiệu FALSE)', example: 'The second paragraph directly contradicts the statement.', exampleVi: 'Đoạn thứ hai mâu thuẫn trực tiếp với nhận định đó.' },
          { word: 'outweigh', ipa: '/ˌaʊtˈweɪ/', pos: 'v', meaning: 'lớn hơn, vượt trội hơn (lợi ích vs bất lợi)', example: 'The long-term benefits clearly outweigh the initial costs.', exampleVi: 'Lợi ích dài hạn rõ ràng vượt trội chi phí ban đầu.' },
          { word: 'thesis statement', ipa: '/ˈθiː.sɪs ˈsteɪt.mənt/', pos: 'n', meaning: 'câu luận điểm chính chốt lập trường ở mở bài', example: 'A clear thesis statement guides the entire essay.', exampleVi: 'Một câu luận điểm rõ ràng định hướng cho toàn bộ bài luận.' },
          { word: 'retraining', ipa: '/ˌriːˈtreɪ.nɪŋ/', pos: 'n', meaning: 'đào tạo lại kỹ năng nghề nghiệp', example: 'Governments should subsidize retraining for displaced workers.', exampleVi: 'Chính phủ nên hỗ trợ đào tạo lại cho lao động bị mất việc.' },
          { word: 'assumption', ipa: '/əˈsʌmp.ʃən/', pos: 'n', meaning: 'sự suy đoán không có bằng chứng', example: 'Never rely on outside assumptions in IELTS Reading.', exampleVi: 'Đừng bao giờ dựa vào suy đoán bên ngoài trong IELTS Reading.' },
          { word: 'drawback', ipa: '/ˈdrɔː.bæk/', pos: 'n', meaning: 'nhược điểm, mặt hạn chế', example: 'One major drawback of remote study is reduced face-to-face interaction.', exampleVi: 'Một nhược điểm lớn của học từ xa là giảm tương tác trực tiếp.' }
        ],
        quiz: [
          {
            id: 'q-3-4-1',
            category: 'reading',
            topic: 'Phân biệt FALSE và NOT GIVEN',
            prompt: 'Bài đọc viết: "Dr. Lin published her first book on renewable grids in 2018." — Câu hỏi: "Dr. Lin\'s 2018 book sold more copies than any other energy book that year." Đáp án là:',
            options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Không xác định được vì thiếu tên nhà xuất bản'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Bài đọc không hề nói về doanh số bán sách.',
              'Sai: Bài đọc cũng không bác bỏ doanh số đó.',
              'Đúng: Bài chỉ nêu năm xuất bản, hoàn toàn không đề cập số bản bán ra hay so sánh → NOT GIVEN.',
              'Sai: Dạng bài chỉ có 3 đáp án T/F/NG.'
            ],
            ruleSummary: 'Không có thông tin để xác nhận hay bác bỏ (đặc biệt là so sánh hơn/nhất) → NOT GIVEN.'
          },
          {
            id: 'q-3-4-2',
            category: 'reading',
            topic: 'Phân biệt FALSE và NOT GIVEN',
            prompt: 'Bài đọc viết: "Entry to the exhibition is free for all visitors under 18." — Câu hỏi: "Teenagers aged 16 must purchase a ticket to enter the exhibition." Đáp án là:',
            options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Có thể đúng'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Trái ngược hoàn toàn với bài đọc.',
              'Đúng: Người dưới 18 tuổi được miễn phí, nên nói 16 tuổi phải mua vé là mâu thuẫn trực tiếp → FALSE.',
              'Sai: Bài đọc có đủ thông tin để bác bỏ trực tiếp.',
              'Sai: Không phải lựa chọn hợp lệ.'
            ],
            ruleSummary: 'Bài đọc cung cấp bằng chứng bác bỏ trực tiếp câu hỏi → FALSE.'
          },
          {
            id: 'q-3-4-3',
            category: 'writing',
            topic: 'Phân bổ thời gian IELTS Writing',
            prompt: 'Cách phân bổ 60 phút chuẩn xác nhất cho IELTS Writing (Task 1 chiếm 1/3 điểm, Task 2 chiếm 2/3 điểm) là:',
            options: ['40 phút Task 1 + 20 phút Task 2', '20 phút Task 1 + 40 phút Task 2', '30 phút Task 1 + 30 phút Task 2', 'Viết Task 1 thật dài 300 từ trước'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Task 2 chiếm gấp đôi trọng số điểm.',
              'Đúng: 20 phút cho Task 1 (150+ từ) và 40 phút cho Task 2 (250+ từ).',
              'Sai: Dễ thiếu thời gian lập dàn ý và soát lỗi Task 2.',
              'Sai: Task 1 quá dài không giúp tăng điểm mà làm cạn giờ Task 2.'
            ],
            ruleSummary: 'Task 2 chiếm 2/3 tổng điểm Writing → luôn dành đủ 40 phút (5p dàn ý + 30p viết + 5p soát lỗi).'
          },
          {
            id: 'q-3-4-4',
            category: 'writing',
            topic: 'Task Response Band 6.5+',
            prompt: 'Với đề "Some people think X, others think Y. Discuss both views and give your own opinion", lỗi nào khiến bài bị chặn ở Band 5.5?',
            options: ['Bàn cả X và Y trong 2 đoạn thân bài và chốt quan điểm rõ ở Mở/Kết bài', 'Chỉ phân tích sâu quan điểm X mà quên bàn quan điểm Y', 'Dùng ví dụ thực tế minh họa cho mỗi đoạn', 'Dành 5 phút cuối kiểm tra lỗi mạo từ và thì'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Đây chính là cách làm chuẩn Band 6.5–8.0.',
              'Đúng: Bỏ sót một nửa yêu cầu của đề bài (Discuss BOTH views) sẽ kéo Task Response xuống 5.0–5.5.',
              'Sai: Ví dụ cụ thể giúp tăng điểm.',
              'Sai: Soát lỗi giúp tăng GRA.'
            ],
            ruleSummary: 'Đọc kỹ dạng đề Task 2 để trả lời ĐỦ mọi vế yêu cầu trước khi bắt đầu viết.'
          }
        ]
      }
    ]
  };

  // Gắn +8 chương mới vào CURRICULUM.stages (tránh trùng nếu nạp lại)
  if (window.LexiApp.CURRICULUM && Array.isArray(window.LexiApp.CURRICULUM.stages)) {
    window.LexiApp.CURRICULUM.stages.forEach((stage) => {
      const additions = newChaptersByStage[stage.id];
      if (!additions || !Array.isArray(stage.chapters)) return;
      additions.forEach((ch) => {
        if (!stage.chapters.some((existing) => existing.id === ch.id)) {
          stage.chapters.push(ch);
        }
      });
    });
  }

  // Thang Nâng Band Toàn Diện 5 Nấc (A0 Mất gốc 0.0 -> IELTS 8.0+)
  const bandLadderSteps = [
    {
      id: 'rung-1',
      band: 'Band 0.0 – 3.5',
      cefr: 'A0 → A1',
      phaseIds: [0, 1],
      phaseLabel: 'Phase 1 & 2 (8 chương)',
      title: 'Xây lại gốc rễ từ con số 0 (Phát âm · Câu đơn · Giao tiếp sinh tồn)',
      focus: 'Đọc chuẩn 44 âm IPA, bật âm cuối (-s/-ed/-t/-k), nắm chắc To Be vs Động từ thường, câu hỏi Wh-/Yes-No, mạo từ a/an/the và ghép câu cơ bản (and/but/so/because).',
      skills: 'Nghe: số, ngày giờ, câu chậm · Nói: tự giới thiệu & 15 chủ đề đời sống · Đọc: đoạn ngắn 80–120 từ · Viết: đoạn 4–5 câu sạch lỗi câu đơn.',
      exitGate: 'Cổng lên Band 4.0+: Hoàn thành 8 chương Phase 1–2, đọc đúng 44 âm IPA, không còn thiếu To Be hoặc lỗi Comma Splice.'
    },
    {
      id: 'rung-2',
      band: 'Band 4.0 – 5.0',
      cefr: 'A2 → B1',
      phaseIds: [2],
      phaseLabel: 'Phase 3 (4 chương)',
      title: 'Vững khung Ngữ pháp & Nhập môn Viết PEEL / Nghe bắt bẫy',
      focus: 'Làm chủ 6 thì cốt lõi (đặc biệt Quá khứ đơn & Hiện tại hoàn thành), Bị động, Câu điều kiện loại 1–2, viết đoạn PEEL 4 câu và mở rộng Speaking Part 1 theo công thức A-R-E.',
      skills: 'Nghe: bắt bẫy Distractors Part 1–2 · Nói: trả lời 3 câu/ý & kể chuyện Part 2 (1,5 phút) · Đọc: Skimming & Scanning · Viết: đoạn PEEL & mô tả xu hướng Task 1.',
      exitGate: 'Cổng lên Band 5.5+: Hoàn thành 4 chương Phase 3, viết đoạn PEEL 80 từ dưới 3 lỗi ngữ pháp, đạt ≥ 20/40 câu Listening/Reading.'
    },
    {
      id: 'rung-3',
      band: 'Band 5.5 – 6.5',
      cefr: 'B1 → B2',
      phaseIds: [3],
      phaseLabel: 'Phase 4 (4 chương)',
      title: 'Bứt phá Paraphrase, Câu phức & Chiến thuật 4 kỹ năng IELTS',
      focus: 'Thành thạo 4 kỹ thuật Paraphrase, Mệnh đề quan hệ, giải dứt điểm TRUE/FALSE/NOT GIVEN, và viết đủ bài luận Task 2 bốn đoạn (250+ từ) đúng thời gian 40 phút.',
      skills: 'Nghe: 27+/40 câu (làm chắc Part 1–3) · Nói: duy trì mạch nói tự nhiên cả 3 Part · Đọc: 27+/40 câu · Viết: Task 1 + Task 2 đủ bố cục, rõ lập trường.',
      exitGate: 'Cổng lên Band 7.0+: Hoàn thành 4 chương Phase 4, thi thử Full Mock đạt ≥ 6.5, đọc hiểu trơn tru 8 bài Datasheet kỹ thuật.'
    },
    {
      id: 'rung-4',
      band: 'Band 7.0 – 7.5',
      cefr: 'B2 → C1',
      phaseIds: [4],
      phaseLabel: 'Phase 5 (4 chương + Lab)',
      title: 'Tư duy Học thuật C1, Nối âm Tự nhiên & Collocations chuẩn bản xứ',
      focus: 'Chuyển từ câu đúng sang câu hay: Nominalization (danh từ hóa), Hedging khách quan (may, tend to), Connected Speech (Linking/Weak Forms) và kho 120 Collocations C1/C2.',
      skills: 'Nghe: 32+/40 câu (theo kịp Part 4 bài giảng) · Nói: dùng idioms/phrasal verbs tự nhiên · Đọc: 32+/40 câu · Viết: lập luận 2 chiều sâu, ít lỗi mạo từ/giới từ.',
      exitGate: 'Cổng lên Band 8.0+: Sạch bẫy Việt-hóa trong 14 chuyên đề ngữ pháp, thành thạo 6 bài Nối âm và đạt ≥ 7.5 trên đề Full Mock.'
    },
    {
      id: 'rung-5',
      band: 'Band 8.0+',
      cefr: 'C1 → C2',
      phaseIds: [5],
      phaseLabel: 'Phase 6 (4 chương + 8.0 Lab)',
      title: 'Chinh phục IELTS 8.0+ & Giao tiếp Kỹ sư Toàn cầu',
      focus: 'Đa số tuyệt đối câu văn không có lỗi ngữ pháp, kiểm soát sắc thái từ vựng (Precision), phản biện sắc sảo, ngữ điệu tự nhiên và thuyết trình/phỏng vấn kỹ thuật trôi chảy.',
      skills: 'Nghe & Đọc: 36–39/40 câu · Nói: Fluency + Intonation tự nhiên không học thuộc · Viết: Task 1/2 sắc bén, liên kết mạch ngầm không lạm dụng từ nối máy móc.',
      exitGate: 'Mục tiêu đích: Đạt Overall ≥ 8.0 IELTS & tự tin đọc tài liệu gốc, họp Design Review và phỏng vấn công ty quốc tế!'
    }
  ];

  // 12 Chuỗi Tiến Hóa Câu 5 Bậc (Mất gốc 3.5 -> 5.0 -> 6.0 -> 7.0 -> 8.0+)
  const sentenceEvolutions = [
    {
      id: 'ev-01',
      topic: '1. Thói quen học tiếng Anh hằng ngày (Speaking Part 1)',
      viIdea: 'Tôi học tiếng Anh mỗi ngày để tìm công việc kỹ sư tốt hơn.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'I study English every day. I want a good engineer job.', note: '2 câu đơn tách rời, từ vựng cơ bản, chưa có liên kết.' },
        { band: '5.0 (A2–B1)', text: 'I study English every day because I want to get a better job as an engineer.', note: 'Đã ghép bằng "because" và chia đúng cụm "to get a better job".' },
        { band: '6.0 (B2)', text: 'I spend an hour studying English daily so that I can qualify for international engineering roles.', note: 'Dùng "spend + time + V-ing", mệnh đề mục đích "so that" và từ "qualify for".' },
        { band: '7.0 (C1)', text: 'I dedicate an hour every morning to English practice in order to broaden my career prospects in global engineering.', note: 'Collocation chuẩn C1: "dedicate time to", "broaden career prospects".' },
        { band: '8.0+ (Band 8)', text: 'I\'ve carved out a consistent daily hour for English—not just for exams, but to collaborate seamlessly with international engineering teams.', note: 'Phrasal verb tự nhiên ("carved out"), cấu trúc tương phản mượt ("not just..., but to...").' }
      ]
    },
    {
      id: 'ev-02',
      topic: '2. Giao thông & Ô nhiễm không khí (Writing Task 2)',
      viIdea: 'Quá nhiều xe cá nhân làm không khí thành phố ô nhiễm hơn.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'Many cars are in the city. They make the air very dirty.', note: 'Câu ngắn rời rạc, dùng tính từ sơ cấp "very dirty".' },
        { band: '5.0 (A2–B1)', text: 'Because there are too many private cars in big cities, air pollution is getting worse.', note: 'Có cấu trúc "There are" và câu phức nguyên nhân "Because...".' },
        { band: '6.0 (B2)', text: 'The rising number of private vehicles has caused serious air pollution in major cities.', note: 'Dùng Hiện tại hoàn thành cho xu hướng và cụm danh từ "the rising number of".' },
        { band: '7.0 (C1)', text: 'Heavy reliance on private vehicles has significantly worsened urban air quality over the past decade.', note: 'Danh từ hóa ("Heavy reliance on"), trạng từ chính xác ("significantly worsened").' },
        { band: '8.0+ (Band 8)', text: 'Over-reliance on private vehicles has severely exacerbated metropolitan air pollution, underscoring the urgent need for reliable public transit.', note: 'Collocation Band 8 ("severely exacerbated") + mệnh đề phân từ rút gọn (", underscoring...").' }
      ]
    },
    {
      id: 'ev-03',
      topic: '3. Trí tuệ nhân tạo & Việc làm (Writing Task 2)',
      viIdea: 'AI có thể lấy đi một số việc làm nên chính phủ cần hỗ trợ đào tạo lại.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'AI can take jobs. Governments must help workers learn new things.', note: 'Từ vựng rất phổ thông ("take jobs", "new things"), câu đơn cụt.' },
        { band: '5.0 (A2–B1)', text: 'AI may replace some workers, so governments need to help them learn new skills.', note: 'Đã dùng "may" (phỏng đoán nhẹ) và nối câu bằng "so".' },
        { band: '6.0 (B2)', text: 'Since artificial intelligence is likely to replace routine jobs, governments should invest in retraining workers.', note: 'Có "Since", "is likely to", và từ chuyên ngành "retraining".' },
        { band: '7.0 (C1)', text: 'Because automation could displace a large share of routine labour, policymakers ought to fund workforce reskilling programmes.', note: 'Nâng cấp từ vựng học thuật: "displace routine labour", "policymakers", "reskilling".' },
        { band: '8.0+ (Band 8)', text: 'As artificial intelligence permeates modern industries, automation could disproportionately displace routine labour; consequently, governments must invest proactively in workforce reskilling.', note: 'Mệnh đề mở sắc nét, hedging chuẩn, chấm phẩy + trạng từ liên kết ("; consequently,").' }
      ]
    },
    {
      id: 'ev-04',
      topic: '4. Tả biểu đồ năng lượng mặt trời (Writing Task 1)',
      viIdea: 'Năm 2010 điện mặt trời chiếm 5% và tăng mạnh lên 28% vào năm 2024.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'In 2010 solar energy was 5%. In 2024 it was 28%. It went up a lot.', note: 'Liệt kê số liệu rời, dùng "went up a lot" không chuẩn học thuật.' },
        { band: '5.0 (A2–B1)', text: 'Solar energy increased sharply from 5% in 2010 to 28% in 2024.', note: 'Đúng thì Quá khứ đơn, dùng đúng động từ + trạng từ + giới từ "from... to...".' },
        { band: '6.0 (B2)', text: 'Between 2010 and 2024, there was a dramatic rise in solar power, from 5% to 28%.', note: 'Biết chuyển đổi sang cấu trúc "There was a dramatic rise in...".' },
        { band: '7.0 (C1)', text: 'Solar generation climbed more than fivefold from 5% in 2010 to 28% in 2024, becoming the fastest-growing source.', note: 'Định lượng tỷ lệ gấp mấy lần ("more than fivefold") + phân từ bổ sung.' },
        { band: '8.0+ (Band 8)', text: 'Accounting for a mere 5% of total output in 2010, solar generation surged more than fivefold to 28% by 2024, overtaking coal by a decisive margin.', note: 'Mở đầu bằng phân từ ("Accounting for a mere 5%"), động từ mạnh ("surged"), chốt so sánh sắc.' }
      ]
    },
    {
      id: 'ev-05',
      topic: '5. Học lý thuyết đi đôi với thực hành (Writing Task 2)',
      viIdea: 'Sinh viên có kỹ năng thực hành thường dễ tìm việc hơn người chỉ học lý thuyết.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'Students with practice skills find jobs easily. Theory-only students have a hard time.', note: 'Diễn đạt thô ("practice skills"), 2 câu đơn tách rời.' },
        { band: '5.0 (A2–B1)', text: 'Students who learn practical skills can find a job more easily than students who only study theory.', note: 'Dùng được mệnh đề quan hệ "who" và so sánh hơn, nhưng lặp từ "students".' },
        { band: '6.0 (B2)', text: 'Graduates with hands-on skills usually enter the job market more smoothly than those who only focus on theory.', note: 'Tránh lặp bằng đại từ "those", từ vựng tự nhiên "hands-on skills".' },
        { band: '7.0 (C1)', text: 'Graduates equipped with practical competencies tend to secure employment far more rapidly than purely theoretical learners.', note: 'Rút gọn mệnh đề quan hệ ("equipped with"), hedging ("tend to"), trạng từ nhấn ("far more").' },
        { band: '8.0+ (Band 8)', text: 'Graduates equipped with hands-on technical competencies tend to transition into employment far more seamlessly than those whose training remains purely theoretical.', note: 'Cấu trúc "those whose..." cực đắt điểm GRA + collocation "transition seamlessly".' }
      ]
    },
    {
      id: 'ev-06',
      topic: '6. Phản biện về Làm việc từ xa (Writing Task 2)',
      viIdea: 'Dù làm việc từ xa làm giảm trao đổi trực tiếp, nó giúp tiết kiệm thời gian đi lại.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'Working at home is bad for talking. But it saves travel time.', note: 'Câu ngắn rời, đặt "But" đầu câu chưa trang trọng cho văn viết.' },
        { band: '5.0 (A2–B1)', text: 'Although remote work reduces face-to-face talks, it saves a lot of commuting time.', note: 'Dùng chuẩn "Although" không lặp "but", có từ "commuting time".' },
        { band: '6.0 (B2)', text: 'Even though working from home can weaken team communication, employees benefit from shorter commutes and better focus.', note: 'Mở rộng 2 vế rõ ràng, dùng "weaken" và "benefit from".' },
        { band: '7.0 (C1)', text: 'Admittedly, remote arrangements may reduce spontaneous interaction; nevertheless, the time saved on commuting often boosts productivity.', note: 'Dùng "Admittedly" mở phản biện khách quan + chấm phẩy "nevertheless".' },
        { band: '8.0+ (Band 8)', text: 'While critics legitimately contend that remote arrangements may erode spontaneous team cohesion, the substantial gains in commuting time and focused output often outweigh this drawback.', note: 'Cân bằng lập luận 2 chiều cực sắc bén chuẩn Band 8 Task Response.' }
      ]
    },
    {
      id: 'ev-07',
      topic: '7. Kể về một kỹ năng mới học (Speaking Part 2)',
      viIdea: 'Năm ngoái tôi học thiết kế mạch PCB, lúc đầu rất khó nhưng giờ tôi đã làm được.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'Last year I learned PCB design. First it was very hard. Now I can make boards.', note: 'Đúng thì cơ bản nhưng câu cụt, thiếu cảm xúc và chi tiết.' },
        { band: '5.0 (A2–B1)', text: 'Last year I started learning PCB design. It was quite difficult at first because there were many rules, but now I can design simple boards.', note: 'Kết hợp quá khứ – hiện tại rõ ràng, có lý do giải thích.' },
        { band: '6.0 (B2)', text: 'About a year ago, I decided to learn multi-layer PCB design. Even though the EMI rules were confusing at first, I kept practising and built my own board.', note: 'Tự nhiên hơn, có câu phức nhượng bộ "Even though..." và chi tiết thật.' },
        { band: '7.0 (C1)', text: 'I picked up multi-layer PCB design roughly a year ago. The learning curve was quite steep initially, yet seeing my first board work was hugely rewarding.', note: 'Phrasal verb + collocation nói cực tự nhiên ("picked up", "steep learning curve", "hugely rewarding").' },
        { band: '8.0+ (Band 8)', text: 'I picked up multi-layer PCB design about a year ago. Honestly, wrapping my head around return paths and EMI rules was tough at first—but once it clicked, seeing my first 4-layer board pass bring-up was genuinely rewarding.', note: 'Idiomatic tự nhiên như người bản xứ ("wrapping my head around", "once it clicked") đúng chuẩn Speaking 8.0!' }
      ]
    },
    {
      id: 'ev-08',
      topic: '8. Vai trò của Tiếng Anh với Kỹ sư (Speaking Part 3)',
      viIdea: 'Tiếng Anh rất quan trọng với kỹ sư vì hầu hết tài liệu gốc đều viết bằng tiếng Anh.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'English is very important for engineers because books are in English.', note: 'Đúng ý nhưng lặp từ "English", từ vựng quá đơn giản.' },
        { band: '5.0 (A2–B1)', text: 'I think English is really important for engineers since almost all technical documents and datasheets are written in English.', note: 'Đã dùng bị động "are written in" và từ chuyên ngành "datasheets".' },
        { band: '6.0 (B2)', text: 'In my view, strong English skills are essential for engineers because they need to read official datasheets and work with foreign teams.', note: 'Mở rộng thêm ý thứ 2 (làm việc nhóm quốc tế), dùng "essential".' },
        { band: '7.0 (C1)', text: 'I would argue that English is indispensable for engineers, as it gives them direct access to primary documentation and global collaboration.', note: 'Từ vựng C1 ("indispensable", "primary documentation", "global collaboration").' },
        { band: '8.0+ (Band 8)', text: 'I\'d say English is practically indispensable for engineers—not merely for reading datasheets or international standards, but because it lets you stay ahead of cutting-edge research without waiting for translations.', note: 'Mở đầu tự nhiên + cấu trúc "not merely..., but because..." + sắc thái thuyết phục Band 8.0.' }
      ]
    },
    {
      id: 'ev-09',
      topic: '9. Thói quen ăn nhanh & Sức khỏe (Writing Task 2)',
      viIdea: 'Đồ ăn nhanh rẻ và tiện nên người bận rộn ăn nhiều và dễ bị béo phì.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'Fast food is cheap and fast. Busy people eat it a lot and get fat.', note: 'Văn phong quá nói ("get fat"), thiếu tính học thuật.' },
        { band: '5.0 (A2–B1)', text: 'Because fast food is cheap and convenient, many busy people eat it regularly and gain weight easily.', note: 'Thay "get fat" bằng "gain weight", câu ghép sạch lỗi.' },
        { band: '6.0 (B2)', text: 'Since fast food is affordable and readily available, time-pressed workers tend to consume it frequently, which leads to obesity.', note: 'Có mệnh đề quan hệ nối cả câu (", which leads to..."), từ "affordable".' },
        { band: '7.0 (C1)', text: 'The wide availability and low cost of processed food have encouraged unhealthy diets, contributing to rising obesity rates.', note: 'Danh từ hóa cụm chủ ngữ + phân từ hệ quả (", contributing to...").' },
        { band: '8.0+ (Band 8)', text: 'The ubiquity and affordability of ultra-processed food have fuelled sedentary dietary habits, contributing markedly to rising obesity rates among time-pressed urbanites.', note: 'C1/C2 sắc nét: "ubiquity", "ultra-processed", "fuelled", "time-pressed urbanites".' }
      ]
    },
    {
      id: 'ev-10',
      topic: '10. Quy trình tái chế chai nhựa (Writing Task 1 — Process)',
      viIdea: 'Đầu tiên công nhân gom chai nhựa, sau đó rửa sạch và cắt thành mảnh nhỏ.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'First workers collect bottles. Then they wash them. Then they cut them.', note: 'Lặp "Then", dùng chủ động thay vì bị động cho quy trình.' },
        { band: '5.0 (A2–B1)', text: 'First, plastic bottles are collected. Next, they are washed and cut into small pieces.', note: 'Đã chuyển sang bị động chuẩn cho Process Diagram.' },
        { band: '6.0 (B2)', text: 'Initially, used plastic bottles are collected and washed thoroughly before they are cut into small flakes.', note: 'Nối 3 bước thành 1 câu liền mạch với "before".' },
        { band: '7.0 (C1)', text: 'At the first stage, discarded plastic bottles are gathered and sanitized prior to being shredded into fine flakes.', note: 'Dùng "prior to being V3" cực chuẩn học thuật cho Task 1 Process.' },
        { band: '8.0+ (Band 8)', text: 'Initially, discarded plastic bottles are collected and thoroughly sanitized before being shredded into fine flakes, which are subsequently melted to manufacture recycled goods.', note: 'Nén mượt 4 công đoạn trong 1 câu phức sạch hoàn hảo với ", which are subsequently...".' }
      ]
    },
    {
      id: 'ev-11',
      topic: '11. Báo cáo lỗi phần cứng cho nhóm (Engineering English)',
      viIdea: 'Bo mạch bị nhiễu nguồn vì tụ lọc đặt quá xa chân chip.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'The board has power noise. The capacitor is too far from the chip.', note: 'Đủ hiểu cơ bản nhưng rời rạc, chưa mang văn phong kỹ sư.' },
        { band: '5.0 (A2–B1)', text: 'The board has noise on the power line because the capacitor was placed too far from the IC pin.', note: 'Đã dùng bị động kỹ thuật "was placed" và liên từ nguyên nhân.' },
        { band: '6.0 (B2)', text: 'We observed excessive ringing on the power rail, which was caused by placing the input capacitor 16 mm away from the chip.', note: 'Dùng động từ đo đạc ("observed") và giải thích nguyên nhân có số liệu.' },
        { band: '7.0 (C1)', text: 'High-frequency ringing occurred on the switch node because the input decoupling capacitor sat 16 mm away across a single via.', note: 'Đúng thuật ngữ chuyên ngành ("switch node", "decoupling capacitor", "across a single via").' },
        { band: '8.0+ (Band 8)', text: 'Using a ground-spring probe on the SW node, we observed 38 V ringing at 165 MHz; the root cause was the 16 mm input loop to C12, which we resolved by relocating it within 2 mm of VIN/PGND.', note: 'Chuẩn báo cáo kỹ sư Senior quốc tế: phương pháp đo + số liệu + nguyên nhân gốc + cách xử lý.' }
      ]
    },
    {
      id: 'ev-12',
      topic: '12. Câu kết bài IELTS Writing Task 2 (Conclusion)',
      viIdea: 'Tóm lại cả chính phủ và người dân cần phối hợp để giải quyết vấn đề này.',
      rungs: [
        { band: '3.5 (Mất gốc A1)', text: 'In conclusion, government and people must work together to fix this problem.', note: 'Thiếu mạo từ "the government", từ "fix" hơi suồng sã.' },
        { band: '5.0 (A2–B1)', text: 'In conclusion, both the government and citizens need to work together to solve this big problem.', note: 'Đúng ngữ pháp "both... and...", nhưng "big problem" còn phổ thông.' },
        { band: '6.0 (B2)', text: 'To conclude, addressing this serious issue requires close cooperation between governments and individuals.', note: 'Dùng V-ing làm chủ ngữ ("addressing this serious issue"), tránh sáo rỗng.' },
        { band: '7.0 (C1)', text: 'In summary, tackling this complex challenge depends on joint efforts from policymakers and everyday citizens alike.', note: 'Collocations C1 ("tackling this complex challenge", "policymakers", "alike").' },
        { band: '8.0+ (Band 8)', text: 'In sum, mitigating this multifaceted challenge hinges on coordinated action: regulatory frameworks from policymakers paired with sustained behavioural shifts among citizens.', note: 'Dấu hai chấm tóm gọn 2 trụ cột, động từ "hinges on" và từ vựng Band 8.0+ chuẩn xác.' }
      ]
    }
  ];

  window.LexiApp.ENGLISH_BAND_LADDER = {
    steps: bandLadderSteps,
    evolutions: sentenceEvolutions
  };
})();
