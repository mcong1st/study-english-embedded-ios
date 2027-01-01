window.LexiApp = window.LexiApp || {};

// Complete 4-Skills IELTS Bank (Listening, Speaking, Reading, Writing) targeting Band 8.0
(function () {
  window.LexiApp.SKILLS_DATA = {
    listening: {
      comprehension: [
        {
          id: 'l-1',
          stageId: 1,
          band: '3.5',
          section: 'Section 1 · Hội thoại hằng ngày',
          title: 'Đăng ký thư viện & Lịch lớp học tiếng Anh',
          description: 'Luyện bắt thông tin ngày giờ, chi phí và bẫy "đính chính ngay sau đó" (self-correction) thường gặp ở IELTS Listening Section 1.',
          scriptLines: [
            { speaker: 'Staff', en: 'Good morning! Welcome to Central Study Library. How can I help you today?', vi: 'Chào buổi sáng! Chào mừng tới Thư viện Trung tâm. Tôi có thể giúp gì?' },
            { speaker: 'Student', en: 'Hi, I would like to join the evening English club.', vi: 'Chào anh, tôi muốn tham gia câu lạc bộ tiếng Anh buổi tối.' },
            { speaker: 'Staff', en: 'Sure! The club used to meet on Tuesday, but actually, starting this month, we moved it to Wednesday at 6:30 p.m.', vi: 'Được chứ! CLB trước đây họp thứ Ba, nhưng thực ra từ tháng này chúng tôi chuyển sang thứ Tư lúc 6:30 tối.', isTrapNote: 'Bẫy tự đính chính: Nhắc thứ Ba trước rồi mới sửa thành thứ Tư!' },
            { speaker: 'Student', en: 'Oh, Wednesday works well for me. Do I need to pay for the study materials?', vi: 'Ồ, thứ Tư hợp với tôi. Tôi có cần trả tiền tài liệu không?' },
            { speaker: 'Staff', en: 'The room and Wi-Fi are completely free, and basic worksheets are included. However, the printed workbook costs twelve pounds.', vi: 'Phòng và Wi-Fi miễn phí hoàn toàn, phiếu bài tập cơ bản có sẵn. Tuy nhiên, sách bài tập in có giá 12 bảng.', isTrapNote: 'Bẫy miễn phí vs trả phí: Sách bài tập in mới tốn £12.' },
            { speaker: 'Student', en: 'Great, I will register for the workbook too. Can I borrow three books at a time?', vi: 'Tuyệt, tôi cũng đăng ký sách bài tập. Tôi mượn 3 quyển cùng lúc được không?' },
            { speaker: 'Staff', en: 'New members can borrow up to four books for two weeks. Just bring your student card next time.', vi: 'Thành viên mới mượn tối đa 4 quyển trong 2 tuần. Lần tới nhớ mang thẻ sinh viên.' }
          ],
          questions: [
            {
              id: 'l1-q1', category: 'listening', topic: 'Bẫy đổi lịch (Self-correction)',
              prompt: 'When does the evening English club meet STARTING THIS MONTH?',
              options: ['Tuesday at 6:30 p.m.', 'Wednesday at 6:30 p.m.', 'Wednesday at 7:30 p.m.', 'Thursday at 6:30 p.m.'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "Tuesday" là lịch CŨ ("used to meet on Tuesday"), đây là bẫy gây nhiễu kinh điển trong Listening Section 1.',
                'Đúng: Nhân viên tự đính chính rõ ràng: "actually, starting this month, we moved it to Wednesday at 6:30 p.m."',
                'Sai: Giờ họp là 6:30 p.m., không phải 7:30 p.m.',
                'Sai: Không hề nhắc đến thứ Năm trong bài nghe.'
              ],
              ruleSummary: 'Trong Listening Section 1, hãy cảnh giác với các từ bẻ lái: "actually", "used to", "changed to", "sorry, I meant...".',
              ieltsTip: 'Đừng vội ghi đáp án ngay khi nghe ngày đầu tiên — luôn nghe hết cả câu sau đó.'
            },
            {
              id: 'l1-q2', category: 'listening', topic: 'Chi phí & ngoại lệ',
              prompt: 'Which item costs twelve pounds?',
              options: ['Wi-Fi access', 'Basic worksheets', 'The printed workbook', 'Library membership'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Bài nghe khẳng định "The room and Wi-Fi are completely free".',
                'Sai: "basic worksheets are included" (đã bao gồm miễn phí).',
                'Đúng: Nhân viên nói rõ "However, the printed workbook costs twelve pounds."',
                'Sai: Không nhắc phí thẻ thành viên là 12 bảng.'
              ],
              ruleSummary: 'Chú ý từ nối tương phản "However / But" để bắt chính xác ngoại lệ tính phí.',
              ieltsTip: 'Ghi nhanh "free" bên cạnh mục đã bao gồm để loại trừ nhanh đáp án nhiễu.'
            },
            {
              id: 'l1-q3', category: 'listening', topic: 'Số liệu & giới hạn',
              prompt: 'How many books can a new member borrow at one time?',
              options: ['Two books', 'Three books', 'Four books', 'Five books'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "two" là số TUẦN ("for two weeks"), không phải số quyển sách!',
                'Sai: Học viên chỉ hỏi thử "Can I borrow three books?", nhưng nhân viên đính chính giới hạn cao hơn.',
                'Đúng: "New members can borrow up to four books for two weeks."',
                'Sai: Không có con số 5 trong bài nghe.'
              ],
              ruleSummary: 'Phân biệt số lượng đồ vật ("four books") với số lượng thời gian ("two weeks").',
              ieltsTip: 'Trong Section 1, khi một người hỏi con số X, người kia thường sửa lại thành Y.'
            },
            {
              id: 'l1-q4', category: 'listening', topic: 'Yêu cầu bắt buộc',
              prompt: 'What must the student bring next time?',
              options: ['A passport', 'Twelve pounds cash', 'A student card', 'Two notebooks'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Không nhắc hộ chiếu (passport).',
                'Sai: Không yêu cầu mang tiền mặt 12 bảng lần tới.',
                'Đúng: Câu cuối: "Just bring your student card next time."',
                'Sai: Không yêu cầu mang 2 quyển sổ.'
              ],
              ruleSummary: 'Câu cuối mỗi lượt hội thoại thường chứa yêu cầu/thủ tục cần nhớ.',
              ieltsTip: 'Chú ý các động từ mệnh lệnh ngắn: "Just bring...", "Don\'t forget to..."'
            }
          ]
        },
        {
          id: 'l-2',
          stageId: 2,
          band: '5.0',
          section: 'Section 2 · Độc thoại hướng dẫn',
          title: 'Giới thiệu Trung tâm Ngoại ngữ & Lịch kiểm tra đầu vào',
          description: 'Luyện nghe độc thoại (Section 2) phân biệt phòng ốc, khung giờ sáng/chiều và quy định đặt lịch.',
          scriptLines: [
            { speaker: 'Guide', en: 'Welcome to the City Language Hub orientation. Our main reading room is on the second floor, right above the café.', vi: 'Chào mừng tới buổi định hướng. Phòng đọc chính ở tầng hai, ngay trên quán cà phê.' },
            { speaker: 'Guide', en: 'Please note that the quiet audio booths are open from 8 a.m. until 9 p.m. on weekdays, though they close at 5 p.m. on Saturdays.', vi: 'Lưu ý buồng nghe yên tĩnh mở từ 8h sáng đến 9h tối ngày thường, riêng thứ Bảy đóng lúc 5h chiều.', isTrapNote: 'Bẫy ngày thường vs thứ Bảy (9 p.m. vs 5 p.m.).' },
            { speaker: 'Guide', en: 'Everyone used to book placement tests by email, yet this year all bookings must be made at the reception desk at least 24 hours in advance.', vi: 'Trước đây mọi người đặt lịch test qua email, nhưng năm nay tất cả phải đặt tại quầy lễ tân trước ít nhất 24 giờ.', isTrapNote: 'Bẫy cách đặt lịch cũ (email) vs mới (reception desk).' },
            { speaker: 'Guide', en: 'Finally, lockers are free for two hours, so do not leave bags overnight.', vi: 'Cuối cùng, tủ khóa miễn phí trong hai giờ, vì vậy đừng để túi qua đêm.' }
          ],
          questions: [
            {
              id: 'l2-q1', category: 'listening', topic: 'Vị trí địa điểm',
              prompt: 'Where is the main reading room located?',
              options: ['Next to the reception desk', 'On the ground floor café', 'On the second floor above the café', 'On the third floor'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Không nói phòng đọc nằm cạnh quầy lễ tân.',
                'Sai: Quán cà phê nằm dưới tầng trệt/tầng 1, không phải phòng đọc.',
                'Đúng: "Our main reading room is on the second floor, right above the café."',
                'Sai: Không nhắc tầng 3.'
              ],
              ruleSummary: 'Nghe kỹ giới từ chỉ vị trí: on, above, opposite, next to, behind.',
              ieltsTip: 'Định vị điểm mốc (café) trước rồi nghe quan hệ "above" giúp làm dạng Map Labelling cực chuẩn.'
            },
            {
              id: 'l2-q2', category: 'listening', topic: 'Giờ đóng cửa ngoại lệ',
              prompt: 'When do the quiet audio booths close on Saturdays?',
              options: ['At 9 p.m.', 'At 8 a.m.', 'At 5 p.m.', 'They are closed all day'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: 9 p.m. là giờ đóng cửa ngày trong tuần ("on weekdays").',
                'Sai: 8 a.m. là giờ MỞ cửa.',
                'Đúng: "though they close at 5 p.m. on Saturdays."',
                'Sai: Vẫn mở cửa thứ Bảy, chỉ đóng sớm hơn.'
              ],
              ruleSummary: 'Chú ý liên từ "though / whereas" báo hiệu lịch ngoại lệ cuối tuần.',
              ieltsTip: 'Luôn gạch chân từ chỉ thời gian ("on Saturdays") trong câu hỏi trước khi nghe.'
            },
            {
              id: 'l2-q3', category: 'listening', topic: 'Quy trình mới vs cũ',
              prompt: 'How MUST students book placement tests this year?',
              options: ['By sending an email', 'At the reception desk', 'Through a phone call', 'On social media'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "used to book ... by email" là cách làm CŨ trước đây.',
                'Đúng: "this year all bookings must be made at the reception desk".',
                'Sai: Không nhắc gọi điện thoại.',
                'Sai: Không nhắc mạng xã hội.'
              ],
              ruleSummary: 'used to (cũ, không còn) ≠ this year / currently / now (hiện tại).',
              ieltsTip: 'Thì của động từ trong bài nghe là chìa khóa phân biệt đáp án cũ vs đáp án đúng.'
            },
            {
              id: 'l2-q4', category: 'listening', topic: 'Quy định tủ đồ',
              prompt: 'What rule applies to the lockers?',
              options: ['They cost five pounds an hour', 'They are free for two hours', 'They can hold bags overnight', 'Only staff may use them'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Không nhắc mức phí 5 bảng.',
                'Đúng: "lockers are free for two hours".',
                'Sai: Trái ngược hoàn toàn — "do not leave bags overnight".',
                'Sai: Học viên đều dùng được.'
              ],
              ruleSummary: 'Cảnh giác câu phủ định "do not / mustn\'t" thay đổi hoàn toàn ý đáp án.',
              ieltsTip: 'Trong Listening, đừng bỏ lỡ đuôi phủ định "n\'t" vì nói rất nhanh.'
            }
          ]
        },
        {
          id: 'l-3',
          stageId: 3,
          band: '6.5',
          section: 'Section 3 · Thảo luận học thuật',
          title: 'Hai sinh viên bàn về Dự án Năng lượng Xanh',
          description: 'Luyện bắt quan điểm đồng ý / phản đối giữa 2 người nói và các phương án bị bác bỏ.',
          scriptLines: [
            { speaker: 'Anna', en: 'I thought we should survey commuters about electric buses first, since data collection is fast.', vi: 'Mình nghĩ nên khảo sát người đi làm về xe buýt điện trước, vì thu thập dữ liệu nhanh.' },
            { speaker: 'Ben', en: 'That makes sense, although our professor warned that a small street survey might lack reliability. Why don\'t we combine it with municipal traffic records?', vi: 'Cũng hợp lý, dù giáo sư cảnh báo khảo sát đường phố nhỏ dễ thiếu tin cậy. Sao ta không kết hợp với hồ sơ giao thông thành phố?', isTrapNote: 'Phản biện mềm: "That makes sense, although..." → đề xuất phương án kết hợp.' },
            { speaker: 'Anna', en: 'Good point. If we compare both datasets, our conclusions will be far more credible. Also, I will drop the section on nuclear power so our presentation stays focused.', vi: 'Ý hay đấy. Nếu so sánh cả hai bộ dữ liệu, kết luận sẽ đáng tin hơn nhiều. Mình cũng bỏ phần điện hạt nhân để bài trình bày tập trung.' },
            { speaker: 'Ben', en: 'Agreed. Let\'s finalize the slides by Thursday afternoon instead of Friday.', vi: 'Đồng ý. Chốt slide vào chiều thứ Năm thay vì thứ Sáu nhé.' }
          ],
          questions: [
            {
              id: 'l3-q1', category: 'listening', topic: 'Đồng ý một phần & phản biện',
              prompt: 'What is Ben\'s concern about using ONLY a street survey?',
              options: ['It is too expensive', 'It might lack reliability', 'It takes three months', 'Students dislike answering'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Không nhắc vấn đề chi phí.',
                'Đúng: Ben trích cảnh báo giáo sư: "a small street survey might lack reliability".',
                'Sai: Ngược lại, Anna nói thu thập dữ liệu khảo sát rất nhanh.',
                'Sai: Không đề cập thái độ học sinh.'
              ],
              ruleSummary: 'Trong Section 3, nghe các cụm nhượng bộ "That makes sense, although/but..." để tìm ý chính thật sự.',
              ieltsTip: 'Người nói thường khen lịch sự trước khi nêu phản biện — đừng chọn đáp án sớm.'
            },
            {
              id: 'l3-q2', category: 'listening', topic: 'Giải pháp chốt cuối cùng',
              prompt: 'What do Anna and Ben decide to use for their research?',
              options: ['Only street surveys', 'Nuclear power reports', 'Both survey data and municipal traffic records', 'Interviews with bus drivers'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Bị bác bỏ vì thiếu độ tin cậy.',
                'Sai: Anna chủ động bỏ phần điện hạt nhân ("drop the section on nuclear power").',
                'Đúng: "combine it with municipal traffic records" → "compare both datasets".',
                'Sai: Không hề nhắc phỏng vấn tài xế.'
              ],
              ruleSummary: 'Cụm "combine A with B" và "Good point" báo hiệu quyết định đồng thuận.',
              ieltsTip: 'Theo dõi động từ chốt: decide, agree, drop, stick with.'
            },
            {
              id: 'l3-q3', category: 'listening', topic: 'Nội dung bị loại bỏ',
              prompt: 'Which topic will Anna REMOVE from the presentation?',
              options: ['Electric buses', 'Traffic records', 'Nuclear power', 'Survey design'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Xe buýt điện vẫn là trọng tâm khảo sát.',
                'Sai: Hồ sơ giao thông mới được THÊM vào.',
                'Đúng: "I will drop the section on nuclear power so our presentation stays focused."',
                'Sai: Không bỏ phần thiết kế khảo sát.'
              ],
              ruleSummary: 'Paraphrase: "remove" = "drop the section on".',
              ieltsTip: 'Listening Section 3 luôn dùng từ đồng nghĩa (drop ↔ remove/omit) thay vì lặp nguyên văn câu hỏi.'
            },
            {
              id: 'l3-q4', category: 'listening', topic: 'Hạn chót mới',
              prompt: 'When will they finish the slides?',
              options: ['Wednesday morning', 'Thursday afternoon', 'Friday afternoon', 'Next Monday'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Không nhắc thứ Tư.',
                'Đúng: "Let\'s finalize the slides by Thursday afternoon instead of Friday."',
                'Sai: Friday là hạn CŨ bị thay thế ("instead of Friday").',
                'Sai: Không nhắc thứ Hai tuần sau.'
              ],
              ruleSummary: 'Chú ý cụm "instead of X" — đáp án đúng luôn là phần đứng TRƯỚC "instead of".',
              ieltsTip: 'Phân biệt nhanh: "A instead of B" → chọn A, loại B.'
            }
          ]
        },
        {
          id: 'l-4',
          stageId: 4,
          band: '7.5',
          section: 'Section 4 · Bài giảng học thuật',
          title: 'Đường cong quên lãng & Sức mạnh của Spaced Repetition',
          description: 'Luyện nghe bài giảng đại học với cấu trúc signposting (First, Crucially, In contrast) và ngôn ngữ hedging.',
          scriptLines: [
            { speaker: 'Lecturer', en: 'In today\'s cognitive science lecture, we examine why cramming rarely yields lasting memory.', vi: 'Trong bài giảng khoa học nhận thức hôm nay, ta tìm hiểu vì sao học dồn hiếm khi tạo trí nhớ bền lâu.' },
            { speaker: 'Lecturer', en: 'When learners review material only once, retention deteriorates sharply within forty-eight hours—a pattern known as the forgetting curve.', vi: 'Khi người học chỉ ôn một lần, mức ghi nhớ sụt mạnh trong 48 giờ — gọi là đường cong quên lãng.' },
            { speaker: 'Lecturer', en: 'In contrast, spaced repetition interrupts this decay by scheduling reviews at expanding intervals, just before a memory fades.', vi: 'Ngược lại, lặp lại ngắt quãng cắt đứt sự suy giảm bằng cách xếp lịch ôn với khoảng cách mở rộng dần ngay trước lúc sắp quên.', isTrapNote: 'Dấu hiệu chuyển ý C1: "In contrast..." báo hiệu giải pháp trọng tâm.' },
            { speaker: 'Lecturer', en: 'Crucially, pairing spaced intervals with active mistake analysis appears to double recall accuracy compared with passive rereading.', vi: 'Quan trọng nhất là kết hợp khoảng ôn ngắt quãng với phân tích lỗi chủ động dường như nhân đôi độ chính xác nhớ lại so với đọc lại thụ động.' }
          ],
          questions: [
            {
              id: 'l4-q1', category: 'listening', topic: 'Chi tiết khoa học',
              prompt: 'How quickly does retention drop sharply after a single review session?',
              options: ['Within six hours', 'Within forty-eight hours', 'Within two weeks', 'Within one month'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Không nhắc 6 giờ.',
                'Đúng: "retention deteriorates sharply within forty-eight hours".',
                'Sai: Không nhắc 2 tuần.',
                'Sai: Không nhắc 1 tháng.'
              ],
              ruleSummary: 'Paraphrase: "drop sharply" = "deteriorates sharply".',
              ieltsTip: 'Nghe quen các động từ học thuật C1 (deteriorate, surge, interrupt) giúp bạn bám sát Section 4.'
            },
            {
              id: 'l4-q2', category: 'listening', topic: 'Định nghĩa cơ chế',
              prompt: 'How does spaced repetition counteract the forgetting curve?',
              options: ['By reading five hours without breaks', 'By scheduling reviews at expanding intervals', 'By avoiding difficult vocabulary', 'By translating every sentence'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Học dồn bị phản bác ngay câu đầu ("cramming rarely yields lasting memory").',
                'Đúng: "by scheduling reviews at expanding intervals, just before a memory fades."',
                'Sai: Không đề cập né từ khó.',
                'Sai: Không nói về dịch từng câu.'
              ],
              ruleSummary: 'Paraphrase: "counteract" = "interrupts this decay".',
              ieltsTip: 'Trong Section 4, giải thích quy trình thường nằm ngay sau giới từ "by + V-ing".'
            },
            {
              id: 'l4-q3', category: 'listening', topic: 'Kết hợp phương pháp',
              prompt: 'Which combination appears to double recall accuracy?',
              options: ['Cramming and highlighting', 'Passive rereading and music', 'Spaced intervals and active mistake analysis', 'Audio playback and copying notes'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Học dồn không hiệu quả.',
                'Sai: "passive rereading" là phương pháp KÉM hơn được dùng làm đối chứng.',
                'Đúng: "pairing spaced intervals with active mistake analysis appears to double recall accuracy".',
                'Sai: Không nhắc chép ghi chú với nhạc.'
              ],
              ruleSummary: 'Cụm đánh dấu ý đắt giá nhất trong bài giảng: "Crucially, ...".',
              ieltsTip: 'Nghe thấy "Crucially / Most notably / What matters most" → câu trả lời gần như chắc chắn nằm ngay sau.'
            },
            {
              id: 'l4-q4', category: 'listening', topic: 'Nhận diện Hedging khi nghe',
              prompt: 'Why does the lecturer say "APPEARS to double" instead of "ALWAYS doubles"?',
              options: ['To express academic caution', 'Because the lecture is incomplete', 'To show anger', 'Because students disagreed'],
              correctIndex: 0,
              optionExplanations: [
                'Đúng: "appears to" là kỹ thuật Hedging chuẩn học thuật, thể hiện sự thận trọng khi khái quát kết quả nghiên cứu.',
                'Sai: Không liên quan bài giảng dang dở.',
                'Sai: Giọng điệu hoàn toàn khách quan.',
                'Sai: Đây là độc thoại, không có học sinh phản đối.'
              ],
              ruleSummary: 'Hedging (appears to, tends to, may) = thái độ khoa học thận trọng.',
              ieltsTip: 'Hiểu sắc thái hedging giúp bạn trả lời chuẩn các câu hỏi về thái độ diễn giả (speaker\'s tone) ở Band 7.5–8.5.'
            }
          ]
        },
        {
          id: 'l-5',
          stageId: 5,
          band: '8.0+',
          section: 'Section 4 · Band 8.0+ C2',
          title: 'Nghịch lý Giao thông Đô thị & Thuật toán "Nhu cầu phát sinh"',
          description: 'Luyện nghe suy luận nâng cao (C2), nhận diện nghịch lý phản trực giác và từ vựng Band 8.0+.',
          scriptLines: [
            { speaker: 'Professor', en: 'Conventional wisdom holds that widening urban highways inevitably relieves congestion. Yet decades of empirical data tell a strikingly different story.', vi: 'Quan điểm thông thường cho rằng mở rộng đường cao tốc tất yếu giảm kẹt xe. Nhưng hàng thập kỷ dữ liệu thực nghiệm lại kể câu chuyện hoàn toàn khác.', isTrapNote: 'Dấu hiệu phản đề Band 8+: "Conventional wisdom holds... Yet..."' },
            { speaker: 'Professor', en: 'Economists refer to this paradox as induced demand: when extra lanes temporarily ease travel, more residents opt to drive rather than take trains.', vi: 'Các nhà kinh tế gọi nghịch lý này là nhu cầu phát sinh: khi làn đường mới tạm thời giúp đi dễ hơn, thêm nhiều người chọn lái xe thay vì đi tàu.' },
            { speaker: 'Professor', en: 'Consequently, within three to five years, traffic volume tends to return to—or even surpass—its previous peak, undermining the massive capital outlay.', vi: 'Do đó, trong vòng 3 đến 5 năm, lưu lượng xe thường quay về — thậm chí vượt — đỉnh cũ, làm suy yếu khoản đầu tư khổng lồ.' },
            { speaker: 'Professor', en: 'It is imperative, therefore, that city planners pair modest road maintenance with robust public transit and congestion pricing.', vi: 'Vì vậy điều cấp thiết là nhà quy hoạch kết hợp bảo trì đường hợp lý với giao thông công cộng mạnh mẽ và thu phí giờ cao điểm.' }
          ],
          questions: [
            {
              id: 'l5-q1', category: 'listening', topic: 'Suy luận phản trực giác',
              prompt: 'What does empirical data suggest about widening urban highways?',
              options: ['It permanently eliminates jams', 'It often fails to relieve congestion long-term', 'It lowers public spending immediately', 'It encourages more train use'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Trái ngược hoàn toàn — chỉ giảm tạm thời ("temporarily ease travel").',
                'Đúng: Sau 3–5 năm, lượng xe quay lại hoặc vượt đỉnh cũ, không giải quyết bền vững.',
                'Sai: Bài giảng nói tốn "massive capital outlay" (khoản chi vốn khổng lồ).',
                'Sai: Ngược lại — nó khiến người dân bỏ tàu chuyển sang lái xe ("rather than take trains").'
              ],
              ruleSummary: 'Mô hình bài giảng C2: Quan niệm cũ → "Yet empirical data..." → Nghịch lý thực tế.',
              ieltsTip: 'Nghe thấy "Conventional wisdom holds... Yet..." → đáp án chính luôn nằm ở vế "Yet".'
            },
            {
              id: 'l5-q2', category: 'listening', topic: 'Định nghĩa thuật ngữ',
              prompt: 'According to the professor, what causes "induced demand"?',
              options: ['Higher petrol taxes', 'Extra lanes encouraging more people to drive', 'Poor train safety records', 'Population decline in cities'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Không nhắc thuế xăng.',
                'Đúng: Khi làn đường mới giúp đi nhanh tạm thời, nhiều người dân chuyển sang lái xe hơi.',
                'Sai: Không nhắc độ an toàn tàu điện.',
                'Sai: Không nói dân số giảm.'
              ],
              ruleSummary: 'Định nghĩa xuất hiện ngay sau dấu hai chấm trong lời giảng.',
              ieltsTip: 'Induced demand là ví dụ "đắt" bạn có thể tái sử dụng ngay trong IELTS Writing Task 2 chủ đề Traffic!'
            },
            {
              id: 'l5-q3', category: 'listening', topic: 'Khung thời gian hệ quả',
              prompt: 'How soon does traffic volume tend to return to or surpass its previous peak?',
              options: ['Within six months', 'Within one year', 'Within three to five years', 'After twenty years'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Không nhắc 6 tháng.',
                'Sai: Không nhắc 1 năm.',
                'Đúng: "within three to five years, traffic volume tends to return to—or even surpass—its previous peak".',
                'Sai: Không nhắc 20 năm.'
              ],
              ruleSummary: 'Chú ý các cặp động từ tăng cường: "return to — or even surpass —".',
              ieltsTip: 'Luyện nghe bắt chính xác cả cặp số (three to five years).'
            },
            {
              id: 'l5-q4', category: 'listening', topic: 'Khuyến nghị chính sách (Subjunctive)',
              prompt: 'Which combination does the professor describe as imperative?',
              options: ['Building wider highways and removing trains', 'Modest road maintenance, robust public transit, and congestion pricing', 'Banning all cars overnight', 'Free city-centre parking'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Ngược hoàn toàn với thông điệp bài giảng.',
                'Đúng: Câu cuối dùng thức giả định: "It is imperative ... that city planners pair modest road maintenance with robust public transit and congestion pricing."',
                'Sai: Không hề đề xuất cấm toàn bộ xe hơi.',
                'Sai: Miễn phí đỗ xe còn làm kẹt xe nặng hơn.'
              ],
              ruleSummary: 'Nghe để ý cấu trúc "It is imperative/vital that..." để bắt kết luận chính của diễn giả Band 8+.',
              ieltsTip: 'Bạn thấy cả ngữ pháp Ch 5.1 (Subjunctive) xuất hiện ngay trong bài nghe thực tế!'
            }
          ]
        }
      ],
      dictation: [
        { id: 'd1-1', stageId: 1, band: '2.5', en: 'She waited for an hour outside the library.', vi: 'Cô ấy đã đợi một tiếng ngoài thư viện.', ipaFocus: '/ən ˈaʊər/', listeningTip: 'Chữ "h" trong "hour" câm nên nối âm "an hour" nghe gần giống /ənaʊə/.' },
        { id: 'd1-2', stageId: 1, band: '3.0', en: 'There is very little traffic on Sunday morning.', vi: 'Sáng Chủ nhật có rất ít xe cộ.', ipaFocus: '/ðeər ɪz/', listeningTip: '"There is" đọc lướt nhẹ; "traffic" là danh từ không đếm được nên chia "is".' },
        { id: 'd1-3', stageId: 1, band: '3.5', en: 'He did not attend the morning class yesterday.', vi: 'Hôm qua anh ấy đã không tham dự lớp sáng.', ipaFocus: '/dɪd nɒt/', listeningTip: 'Nghe rõ âm /t/ cuối "did not" và âm /d/ mềm của "attend".' },
        { id: 'd2-1', stageId: 2, band: '4.0', en: 'We have studied English together since last September.', vi: 'Chúng tôi đã học tiếng Anh cùng nhau từ tháng Chín năm ngoái.', ipaFocus: '/hæv ˈstʌd.ɪd/', listeningTip: 'Trong giọng tự nhiên, "have" đọc yếu thành /əv/ nên dễ bị bỏ sót khi nghe chép!' },
        { id: 'd2-2', stageId: 2, band: '4.5', en: 'You do not have to pay for the museum ticket.', vi: 'Bạn không cần trả tiền vé bảo tàng.', ipaFocus: '/hæf tə/', listeningTip: '"have to" khi nói nhanh đọc thành /ˈhæf.tə/ (âm /v/ đổi thành /f/).' },
        { id: 'd2-3', stageId: 2, band: '5.0', en: 'By the time we arrived, the lecture had started.', vi: 'Lúc chúng tôi đến nơi, bài giảng đã bắt đầu rồi.', ipaFocus: '/həd ˈstɑː.tɪd/', listeningTip: '"had" đọc yếu thành /həd/ hoặc /əd/, rất dễ nhầm thành Quá khứ đơn nếu không tinh tai.' },
        { id: 'd3-1', stageId: 3, band: '5.5', en: 'Despite the heavy rain, hundreds of volunteers arrived early.', vi: 'Dù trời mưa to, hàng trăm tình nguyện viên vẫn đến sớm.', ipaFocus: '/dɪˈspaɪt ðə/', listeningTip: 'Nghe kỹ không có chữ "of" sau "despite". Đuôi "-s" trong "hundreds" và "volunteers" là âm /z/.' },
        { id: 'd3-2', stageId: 3, band: '6.0', en: 'The number of online learners has doubled since twenty twenty.', vi: 'Số lượng người học trực tuyến đã tăng gấp đôi từ năm 2020.', ipaFocus: '/ðə ˈnʌm.bər əv/', listeningTip: 'Chú ý cụm "of" đọc rất nhẹ thành /əv/ và động từ số ít "has doubled".' },
        { id: 'd3-3', stageId: 3, band: '6.5', en: 'Consistent daily practice contributes to building lasting fluency.', vi: 'Luyện tập hằng ngày đều đặn góp phần xây sự trôi chảy bền vững.', ipaFocus: '/kənˈtrɪb.juːts tə/', listeningTip: 'Nhận diện âm /-s/ sau "contributes" (số ít) và dạng V-ing "building".' },
        { id: 'd4-1', stageId: 4, band: '7.0', en: 'Not only does reading build vocabulary, it sharpens focus.', vi: 'Đọc không chỉ xây vốn từ, nó còn mài giũa sự tập trung.', ipaFocus: '/nɒt ˈəʊn.li dʌz/', listeningTip: 'Đảo ngữ "does" ngay sau "Not only" — chú ý nghe rõ trợ động từ.' },
        { id: 'd4-2', stageId: 4, band: '7.0', en: 'Rising living costs have exacerbated housing inequality across cities.', vi: 'Chi phí sinh hoạt tăng cao đã làm trầm trọng bất bình đẳng nhà ở.', ipaFocus: '/ɪɡˈzæs.ə.beɪ.tɪd/', listeningTip: 'Trọng âm "exacerbated" rơi vào âm 2 (/ˈzæs/), đuôi "-ed" đọc thành /ɪd/.' },
        { id: 'd4-3', stageId: 4, band: '7.5', en: 'Reviewed carefully by experts, the study gained widespread trust.', vi: 'Được chuyên gia đánh giá kỹ, nghiên cứu giành được niềm tin rộng rãi.', ipaFocus: '/rɪˈvjuːd/', listeningTip: 'Chú ý âm đuôi /d/ ở "Reviewed" báo hiệu mệnh đề phân từ bị động.' },
        { id: 'd5-1', stageId: 5, band: '8.0', en: 'It is imperative that strict privacy guidelines be enforced.', vi: 'Điều cấp thiết là các quy tắc riêng tư nghiêm ngặt phải được thực thi.', ipaFocus: '/ɪmˈper.ə.tɪv/', listeningTip: 'Nghe rõ dạng nguyên thể "be" (không phải "are") trong thức giả định.' },
        { id: 'd5-2', stageId: 5, band: '8.0', en: 'Trends driven purely by hype tend to be ephemeral.', vi: 'Các xu hướng thuần do thổi phồng thường chỉ nhất thời.', ipaFocus: '/ɪˈfem.ər.əl/', listeningTip: '"ephemeral" có chữ "ph" đọc là /f/, trọng âm âm tiết 2.' },
        { id: 'd5-3', stageId: 5, band: '8.5', en: 'The reform yielded positive, albeit modest, long-term outcomes.', vi: 'Cuộc cải cách mang lại kết quả dài hạn tích cực, dù còn khiêm tốn.', ipaFocus: '/ɔːlˈbiː.ɪt/', listeningTip: 'Phát âm rõ "albeit" (/ɔːlˈbiː.ɪt/) — từ nối nhượng bộ đặc trưng Band 8.5.' }
      ]
    },

    speaking: [
      {
        id: 's-1', stageId: 1, band: '3.5 → 5.0', part: 'Part 1 · Khởi động giao tiếp',
        title: 'Daily Routine & Study Habits',
        prompt: 'What do you usually do in the evening to relax or study?',
        cueBullets: ['Nói rõ thói quen chính (Present Simple)', 'Thêm 1 chi tiết thời gian/tần suất', 'Nêu lý do tại sao bạn thích thói quen đó'],
        structureGuide: [
          'Bước 1 (Trả lời thẳng): Normally, I spend about ... minutes ...',
          'Bước 2 (Chi tiết/ví dụ): For example, I ... because ...',
          'Bước 3 (Mở rộng cảm nhận): This helps me feel ... and stay consistent.'
        ],
        targetKeywords: ['routine', 'consistent', 'unwind', 'beneficial', 'concentrate', 'habit'],
        sampleBand6: 'In the evening, I usually study English for 30 minutes. I read vocabulary and do some grammar tests. After that I watch YouTube to relax because I am very tired after work.',
        sampleBand8: 'On most evenings, I carve out roughly forty minutes to consolidate what I learned during the day—usually reviewing flashcards and analyzing a couple of grammar mistakes. Once I finish, I like to unwind with a podcast so I can keep my routine both productive and sustainable.',
        whyBand8Wins: [
          'Nâng từ phổ thông: "study English" → "consolidate what I learned"; "relax" → "unwind"; "every evening" → "on most evenings".',
          'Dùng cấu trúc phức tự nhiên với dấu gạch ngang giải thích và mệnh đề kết quả ("so I can keep...").',
          'Phối hợp collocation mượt: "carve out forty minutes", "keep my routine sustainable".'
        ],
        shadowSentences: [
          'On most evenings, I carve out roughly forty minutes to consolidate what I learned.',
          'Reviewing flashcards and analyzing mistakes helps me stay consistent.',
          'After that, I like to unwind with a podcast so my routine feels sustainable.'
        ]
      },
      {
        id: 's-2', stageId: 2, band: '5.0 → 6.5', part: 'Part 1–2 · Mở rộng câu chuyện',
        title: 'A Useful Skill You Want to Master',
        prompt: 'Talk about a skill you are currently trying to improve and why it matters to you.',
        cueBullets: ['Tên kỹ năng & thời điểm bạn bắt đầu (Past Simple vs Present Perfect)', 'Cách bạn luyện tập hằng ngày', 'Lợi ích trong tương lai'],
        structureGuide: [
          'Bước 1: I have been working on ... since ...',
          'Bước 2: To make steady progress, I focus on ... rather than ...',
          'Bước 3: In the long run, mastering this will open up ...'
        ],
        targetKeywords: ['master', 'steady progress', 'fluency', 'approach', 'overcome', 'opportunities'],
        sampleBand6: 'I want to improve my English speaking. I started learning last year. Every day I practice speaking alone at home. I think English is very important for my future job and travel.',
        sampleBand8: 'Over the past year, I have been actively honing my spoken English. Rather than passively memorizing word lists, I have adopted a structured approach that combines shadowing with regular mistake reviews. Ultimately, achieving genuine fluency will broaden both my career prospects and my cultural perspective.',
        whyBand8Wins: [
          'Dùng Hiện tại hoàn thành tiếp diễn ("have been actively honing") thể hiện quá trình liên tục.',
          'Cấu trúc tương phản "Rather than + V-ing, ..." giúp ghi điểm Grammatical Range.',
          'Nâng cấp từ: "very important for my future job" → "broaden my career prospects".'
        ],
        shadowSentences: [
          'Over the past year, I have been actively honing my spoken English.',
          'Rather than passively memorizing lists, I combine shadowing with mistake reviews.',
          'Achieving genuine fluency will broaden my career prospects.'
        ]
      },
      {
        id: 's-3', stageId: 3, band: '6.5 → 7.5', part: 'Part 2 · Cue Card (2 phút)',
        title: 'Describe a Difficult Challenge You Overcame',
        prompt: 'Describe a challenging goal you achieved after facing difficulties.',
        cueBullets: ['What the challenge was', 'When you started and what went wrong at first', 'How you changed your strategy', 'How you felt once you succeeded'],
        structureGuide: [
          'Bước 1 (Bối cảnh — Past Continuous): A year ago, I was struggling to ...',
          'Bước 2 (Bước ngoặt — Past Perfect + Although): Although I had tried ..., I realised ...',
          'Bước 3 (Kết quả & Bài học): Having adjusted my routine, I eventually ...'
        ],
        targetKeywords: ['overcome', 'setback', 'determined', 'consistent', 'turnaround', 'pivotal'],
        sampleBand6: 'One big challenge was learning English from zero. At first I forgot words very fast and I felt sad. Then I changed my method and wrote down my mistakes every day. After six months I got better and felt very happy.',
        sampleBand8: 'One defining challenge I overcame was rebuilding my English from scratch. Initially, I felt discouraged because, despite hours of passive reading, my accuracy barely moved. The turning point came when I began keeping a meticulous mistake log and reviewing weak structures daily. Having stayed consistent for several months, I finally noticed tangible progress, which gave me tremendous self-assurance.',
        whyBand8Wins: [
          'Kết hợp mượt 4 thì/cấu trúc: Past Simple, "despite + N", mệnh đề phân từ "Having stayed consistent", và ", which".',
          'Từ vựng giàu cảm xúc & chính xác: "defining challenge", "from scratch", "meticulous mistake log", "tangible progress", "self-assurance".',
          'Không lặp "very" hay "happy / sad".'
        ],
        shadowSentences: [
          'One defining challenge I overcame was rebuilding my English from scratch.',
          'The turning point came when I began keeping a meticulous mistake log.',
          'Having stayed consistent for several months, I finally noticed tangible progress.'
        ]
      },
      {
        id: 's-4', stageId: 4, band: '7.5 → 8.0', part: 'Part 3 · Thảo luận sâu',
        title: 'Technology & Lifelong Learning',
        prompt: 'Do you think digital apps will eventually replace traditional teachers?',
        cueBullets: ['Đưa ra lập trường rõ nhưng có Hedging (cân bằng)', 'Phân tích ưu điểm của công nghệ', 'Nêu vai trò không thể thay thế của giáo viên con người'],
        structureGuide: [
          'Bước 1 (Nuanced stance): While digital tools undeniably ..., I doubt they will entirely ...',
          'Bước 2 (Lý do 1 + ví dụ): On the one hand, software excels at ...',
          'Bước 3 (Phản đề Band 8): Admittedly, ..., yet human educators remain indispensable for ...'
        ],
        targetKeywords: ['indispensable', 'complement', 'personalised', 'empathy', 'nuanced', 'undeniably'],
        sampleBand6: 'I think apps are very useful because you can learn anytime. They are cheaper than teachers. However, teachers can help you speak better and give feelings, so apps cannot replace teachers completely.',
        sampleBand8: 'While digital platforms undeniably excel at personalised drills and instant feedback, I doubt they will ever fully supplant human teachers. Admittedly, software offers unmatched convenience and scales spaced repetition effortlessly. Yet, it lacks the emotional intelligence and contextual nuance needed to mentor learners through complex setbacks. Consequently, technology is far more likely to complement, rather than replace, classroom instruction.',
        whyBand8Wins: [
          'Kỹ thuật Hedging chuẩn C1: "I doubt they will ever fully...", "is far more likely to...".',
          'Cặp từ vàng "complement, rather than replace" thể hiện tư duy đa chiều Band 8.0.',
          'Liên kết học thuật tự nhiên: "While...", "Admittedly...", "Yet...", "Consequently...".'
        ],
        shadowSentences: [
          'While digital platforms excel at personalised drills, I doubt they will supplant teachers.',
          'Software scales spaced repetition effortlessly, yet it lacks contextual nuance.',
          'Technology is far more likely to complement, rather than replace, educators.'
        ]
      },
      {
        id: 's-5', stageId: 5, band: '8.0+', part: 'Part 3 · Phản biện Band 8.0–8.5',
        title: 'Balancing Economic Growth with Sustainability',
        prompt: 'Should developing nations prioritize economic expansion over environmental protection?',
        cueBullets: ['Phân tích sự đánh đổi ngắn hạn vs dài hạn (trade-off)', 'Dùng cấu trúc nhượng bộ C2 (much as / albeit / tempting though)', 'Đưa ra kết luận dung hòa (reconcile)'],
        structureGuide: [
          'Bước 1 (Nhượng bộ C2): Tempting though rapid growth may seem, framing this as ... is overly simplistic.',
          'Bước 2 (Chứng minh hệ lụy): Neglecting ecological limits tends to exacerbate ...',
          'Bước 3 (Giải pháp dung hòa): Therefore, it is imperative that governments reconcile ... with ...'
        ],
        targetKeywords: ['reconcile', 'deleterious', 'pragmatic', 'short-sighted', 'imperative', 'sustainable'],
        sampleBand6: 'Developing countries need money to help poor people, so economic growth is important. But if they pollute too much, people get sick and nature is destroyed. So they should try to do both carefully.',
        sampleBand8: 'Framing this strictly as an either-or choice strikes me as somewhat short-sighted. Admittedly, emerging economies face pressing social needs that demand job creation and infrastructure. Nonetheless, neglecting ecological limits proves extraordinarily costly in the long run, as pollution exacerbates healthcare burdens and undermines productivity. A more pragmatic path, albeit challenging to execute, is to reconcile targeted growth with clean-energy investment.',
        whyBand8Wins: [
          'Nominalisation + Gerund làm chủ ngữ: "Framing this strictly as...".',
          'Chèn mượt cấu trúc C2: "albeit challenging to execute" và "reconcile A with B".',
          'Lập luận cân bằng, thuyết phục tuyệt đối — chuẩn Band 8.5 Fluency & Coherence.'
        ],
        shadowSentences: [
          'Framing this strictly as an either-or choice strikes me as somewhat short-sighted.',
          'Neglecting ecological limits exacerbates healthcare burdens and undermines productivity.',
          'A pragmatic path, albeit challenging, is to reconcile growth with sustainability.'
        ]
      }
    ],

    reading: [
      {
        id: 'r-1', stageId: 1, band: '3.5',
        title: 'How Short Daily Habits Build Language Fluency',
        subtitle: 'Luyện đọc ý chính, True/False/Not Given cơ bản và bắt từ khóa đồng nghĩa.',
        paragraphs: [
          { label: 'A', text: 'Many beginners believe they need three hours a day to learn English well. However, teachers often find that short, regular sessions work much better. Studying for twenty minutes every morning keeps your brain active and prevents stress.' },
          { label: 'B', text: 'Another common mistake is trying to memorize long lists of words without examples. When you read a word inside a real sentence, you understand both its meaning and how to use it naturally. Reviewing old mistakes also stops you from repeating the same error.' },
          { label: 'C', text: 'Finally, listening to clear English audio for just ten minutes daily trains your ear to recognize natural speed and rhythm. Over a few months, these small steps create real, lasting progress.' }
        ],
        paraphraseMap: [
          { questionTerm: 'three hours a day', passageTerm: 'short, regular sessions (20 mins)', meaning: 'Học ngắn đều tốt hơn học dồn dài' },
          { questionTerm: 'memorize long lists', passageTerm: 'without examples', meaning: 'Học từ rời rạc kém hiệu quả' },
          { questionTerm: 'trains your ear', passageTerm: 'recognize natural speed', meaning: 'Luyện nghe quen tốc độ tự nhiên' }
        ],
        questions: [
          {
            id: 'r1-q1', category: 'reading', topic: 'True / False / Not Given',
            prompt: 'According to paragraph [A], studying for three hours once a week is more effective than short daily sessions.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Cannot be determined from English text'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Đoạn [A] nói ngược lại: "short, regular sessions work much better".',
              'Đúng: FALSE — thông tin trong câu hỏi trái ngược trực tiếp với khẳng định của giáo viên trong đoạn [A].',
              'Sai: Thông tin có được nêu rõ trong bài (không phải Not Given).',
              'Sai: Văn bản nói rất rõ ràng, hoàn toàn xác định được.'
            ],
            ruleSummary: 'FALSE = thông tin MÂU THUẪN trực tiếp với bài đọc. NOT GIVEN = bài đọc không nhắc tới.',
            ieltsTip: 'Luôn đối chiếu câu hỏi với đúng đoạn văn chứa từ khóa.'
          },
          {
            id: 'r1-q2', category: 'reading', topic: 'Chi tiết đoạn [B]',
            prompt: 'Why should learners study new words inside real sentences?',
            options: ['To finish exams in ten minutes', 'To understand both meaning and natural usage', 'To avoid listening practice', 'To memorize longer lists'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: 10 phút là thời gian luyện nghe ở đoạn [C].',
              'Đúng: Đoạn [B] nêu rõ: "you understand both its meaning and how to use it naturally."',
              'Sai: Bài đọc khuyến khích kết hợp luyện nghe ở đoạn [C].',
              'Sai: Bài đọc phê phán việc học thuộc danh sách dài không có ví dụ.'
            ],
            ruleSummary: 'Tìm từ khóa "real sentence" trong đoạn [B] để đọc đúng câu trả lời.',
            ieltsTip: 'Cảnh giác các đáp án mượn con số/từ ở đoạn khác ghép vào.'
          },
          {
            id: 'r1-q3', category: 'reading', topic: 'True / False / Not Given',
            prompt: 'The writer recommends buying expensive grammar textbooks.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE in paragraph C'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Toàn bài không hề nhắc đến sách giáo khoa đắt tiền.',
              'Sai: Không có câu nào nói ĐỪNG mua sách đắt tiền — bài chỉ đơn giản là không nhắc tới.',
              'Đúng: NOT GIVEN — chi tiết "expensive grammar textbooks" hoàn toàn không xuất hiện trong văn bản.',
              'Sai: Đoạn [C] chỉ nói về việc nghe audio 10 phút mỗi ngày.'
            ],
            ruleSummary: 'Không tự suy diễn theo kiến thức cá nhân — nếu bài không nhắc thì là NOT GIVEN.',
            ieltsTip: 'Đây là bẫy cực phổ biến khi thí sinh hay chọn FALSE cho điều không được đề cập.'
          },
          {
            id: 'r1-q4', category: 'reading', topic: 'Ý chính toàn bài',
            prompt: 'What is the main message of the passage?',
            options: ['Only talented students become fluent', 'Small, consistent habits build real English progress', 'Grammar rules are unnecessary', 'Evening study is always better'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không đề cập năng khiếu bẩm sinh.',
              'Đúng: Câu kết đoạn [C] tóm gọn toàn bài: "Over a few months, these small steps create real, lasting progress."',
              'Sai: Đoạn [B] vẫn đề cập ôn lại lỗi sai (bao gồm ngữ pháp).',
              'Sai: Đoạn [A] nhắc buổi sáng ("every morning"), không nói buổi tối luôn tốt hơn.'
            ],
            ruleSummary: 'Câu mở đầu đoạn [A] và câu kết đoạn cuối thường tóm tắt ý chính toàn bài.',
            ieltsTip: 'Khi chọn Main Idea, loại ngay các đáp án chứa từ cực đoan ("Only", "always", "unnecessary").'
          }
        ]
      },
      {
        id: 'r-2', stageId: 2, band: '5.0',
        title: 'The Rise of Urban Cycling Lanes',
        subtitle: 'Luyện đọc hiểu lợi ích/hạn chế và kỹ năng đối chiếu paraphrase.',
        paragraphs: [
          { label: 'A', text: 'Over the past decade, numerous cities across Europe and Asia have expanded dedicated bicycle lanes. City planners argue that cycling lowers air pollution, reduces traffic congestion, and improves residents\' cardiovascular health.' },
          { label: 'B', text: 'However, building new lanes alone does not guarantee widespread adoption. Safety remains the primary concern for commuters, particularly in districts where heavy trucks share narrow streets with cyclists.' },
          { label: 'C', text: 'Cities that paired protected barriers with secure bike parking at train stations saw cycling trips rise sharply within two years. In contrast, painted lines without physical protection produced only modest changes.' }
        ],
        paraphraseMap: [
          { questionTerm: 'widespread adoption', passageTerm: 'many people start using them', meaning: 'Đón nhận/sử dụng rộng rãi' },
          { questionTerm: 'primary concern', passageTerm: 'main worry / safety', meaning: 'Mối lo ngại hàng đầu' },
          { questionTerm: 'physical protection', passageTerm: 'protected barriers', meaning: 'Dải phân cách vật lý' }
        ],
        questions: [
          {
            id: 'r2-q1', category: 'reading', topic: 'Lợi ích trong đoạn [A]',
            prompt: 'Which benefit of cycling is NOT mentioned in paragraph [A]?',
            options: ['Lower air pollution', 'Reduced traffic jams', 'Better heart health', 'Higher restaurant sales'],
            correctIndex: 3,
            optionExplanations: [
              'Sai: Có nhắc trực tiếp "lowers air pollution".',
              'Sai: Có nhắc "reduces traffic congestion".',
              'Sai: "cardiovascular health" đồng nghĩa với sức khỏe tim mạch.',
              'Đúng: Doanh thu nhà hàng hoàn toàn không được nhắc trong đoạn [A].'
            ],
            ruleSummary: 'Đọc kỹ từ in hoa "NOT mentioned" để không chọn nhầm đáp án đúng.',
            ieltsTip: 'Paraphrase nhanh: cardiovascular = heart; congestion = traffic jams.'
          },
          {
            id: 'r2-q2', category: 'reading', topic: 'Rào cản chính',
            prompt: 'According to paragraph [B], what is the main worry for commuters?',
            options: ['Bicycle prices', 'Safety near heavy vehicles', 'Lack of sunshine', 'Long working hours'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nhắc giá xe đạp.',
              'Đúng: "Safety remains the primary concern... where heavy trucks share narrow streets with cyclists."',
              'Sai: Không nhắc thời tiết.',
              'Sai: Không nhắc giờ làm việc.'
            ],
            ruleSummary: 'Paraphrase: "main worry" = "primary concern".',
            ieltsTip: 'Nhận diện tính từ chỉ mức độ quan trọng (primary, chief, principal, main).'
          },
          {
            id: 'r2-q3', category: 'reading', topic: 'So sánh hiệu quả',
            prompt: 'What happened when cities used ONLY painted lines without physical barriers?',
            options: ['Cycling trips doubled immediately', 'Changes were only modest', 'Train stations closed', 'Truck drivers protested'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Tăng mạnh chỉ xảy ra khi CÓ dải phân cách cứng và bãi đỗ an toàn.',
              'Đúng: Đoạn [C] viết rõ: "painted lines without physical protection produced only modest changes."',
              'Sai: Không có thông tin này.',
              'Sai: Không đề cập biểu tình.'
            ],
            ruleSummary: 'Từ "In contrast" báo hiệu đối lập giữa giải pháp thành công và giải pháp kém hiệu quả.',
            ieltsTip: 'Từ "modest" (khiêm tốn/nhỏ) hay bị nhầm với "massive" (khổng lồ) — đọc thật cẩn thận!'
          },
          {
            id: 'r2-q4', category: 'reading', topic: 'Từ vựng theo ngữ cảnh',
            prompt: 'In paragraph [C], the word "modest" is closest in meaning to:',
            options: ['Huge', 'Limited / small', 'Dangerous', 'Expensive'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "Huge" trái nghĩa với "modest".',
              'Đúng: Đối lập với "rise sharply", "modest changes" mang nghĩa những thay đổi nhỏ/khiêm tốn.',
              'Sai: Không nói về sự nguy hiểm.',
              'Sai: Không nói về chi phí.'
            ],
            ruleSummary: 'Dựa vào cặp đối lập ("rise sharply" ↔ "In contrast, modest") để đoán nghĩa từ mới.',
            ieltsTip: 'Kỹ năng đoán nghĩa từ ngữ cảnh giúp bạn làm Reading không cần biết 100% từ vựng.'
          }
        ]
      },
      {
        id: 'r-3', stageId: 3, band: '6.5',
        title: 'Why Sleep Is Essential for Long-Term Memory',
        subtitle: 'Luyện đọc văn bản khoa học B2–C1 và kiểm tra mối quan hệ nguyên nhân – hệ quả.',
        paragraphs: [
          { label: 'A', text: 'Students frequently sacrifice sleep to cram before exams, assuming extra awake hours translate into higher scores. Yet neuroscience consistently indicates that sleep is not passive downtime; rather, it is the period during which the brain consolidates newly acquired information.' },
          { label: 'B', text: 'During deep sleep, neural pathways formed while studying are replayed and transferred from fragile short-term storage into stable long-term memory. Without this consolidation phase, vocabulary memorized at midnight often vanishes by morning.' },
          { label: 'C', text: 'Consequently, sleep-deprived learners are far more susceptible to careless errors, even on grammar rules they normally understand. Seven to eight hours of consistent rest therefore functions as a high-leverage study tool rather than wasted time.' }
        ],
        paraphraseMap: [
          { questionTerm: 'sacrifice sleep to cram', passageTerm: 'extra awake hours before exams', meaning: 'Thức khuya học dồn' },
          { questionTerm: 'passive downtime', passageTerm: 'inactive rest period', meaning: 'Thời gian nghỉ thụ động' },
          { questionTerm: 'vanishes', passageTerm: 'disappears / is forgotten', meaning: 'Biến mất / quên sạch' }
        ],
        questions: [
          {
            id: 'r3-q1', category: 'reading', topic: 'Phản biện khoa học',
            prompt: 'According to paragraph [A], neuroscience views sleep primarily as:',
            options: ['A completely inactive break', 'An active stage for strengthening memory', 'A barrier to exam preparation', 'Less useful than midnight cramming'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Bài bác bỏ rõ ràng: "sleep is NOT passive downtime".',
              'Đúng: "it is the period during which the brain consolidates newly acquired information."',
              'Sai: Trái nghĩa — ngủ hỗ trợ đắc lực cho ôn thi.',
              'Sai: Khoa học phủ định hiệu quả của việc thức khuya học dồn.'
            ],
            ruleSummary: 'Cấu trúc "not X; rather, Y" luôn khẳng định Y và phủ định X.',
            ieltsTip: 'Paraphrase: "consolidates information" = "strengthens memory".'
          },
          {
            id: 'r3-q2', category: 'reading', topic: 'True / False / Not Given',
            prompt: 'Short-term memory storage is more stable than long-term memory storage.',
            options: ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE only for adults'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Trái với mô tả ở đoạn [B].',
              'Đúng: FALSE — đoạn [B] gọi trí nhớ ngắn hạn là "fragile" (mong manh) và dài hạn là "stable" (ổn định).',
              'Sai: Bài có nêu trực tiếp cặp tính từ đối lập này.',
              'Sai: Không giới hạn chỉ cho người lớn.'
            ],
            ruleSummary: 'fragile (mong manh, dễ vỡ) ↔ stable (ổn định, bền vững).',
            ieltsTip: 'Đọc kỹ tính từ đứng trước danh từ trong câu hỏi TFNG — bẫy thường nằm ở đó.'
          },
          {
            id: 'r3-q3', category: 'reading', topic: 'Hệ quả thiếu ngủ',
            prompt: 'What happens to sleep-deprived learners according to paragraph [C]?',
            options: ['They forget how to read completely', 'They make more careless mistakes on familiar rules', 'They learn grammar twice as fast', 'They always fail Listening'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Khái quát quá mức, bài không nói mất khả năng đọc.',
              'Đúng: "sleep-deprived learners are far more susceptible to careless errors, even on grammar rules they normally understand."',
              'Sai: Ngược nghĩa.',
              'Sai: Không nhắc riêng kỹ năng Listening.'
            ],
            ruleSummary: 'susceptible to = dễ bị ảnh hưởng / mắc phải (thường là điều xấu).',
            ieltsTip: 'Cụm "high-leverage study tool" là thành ngữ học thuật tuyệt vời cho Speaking/Writing.'
          },
          {
            id: 'r3-q4', category: 'reading', topic: 'Từ vựng trong ngữ cảnh',
            prompt: 'In paragraph [B], the word "vanishes" means:',
            options: ['Improves rapidly', 'Disappears', 'Doubles', 'Becomes clearer'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Ngược nghĩa với bối cảnh thiếu giấc ngủ.',
              'Đúng: "vanish" nghĩa là biến mất hoàn toàn (từ vựng biến mất/quên sạch vào sáng hôm sau).',
              'Sai: Sai nghĩa.',
              'Sai: Ngược nghĩa.'
            ],
            ruleSummary: 'vanish = disappear completely (nội động từ, không chia bị động!).',
            ieltsTip: 'Lưu ý từ "vanish" cũng giống "occur/happen" — không có dạng bị động.'
          }
        ]
      },
      {
        id: 'r-4', stageId: 4, band: '7.5',
        title: 'The Paradox of Digital Convenience and Deep Reading',
        subtitle: 'Luyện đọc hiểu bài báo học thuật C1 với lập luận cân bằng và cấu trúc phức.',
        paragraphs: [
          { label: 'A', text: 'Digital devices have undeniably broadened access to written material, placing entire libraries inside a pocket. Yet cognitive researchers increasingly warn that screen-based reading habits subtly reshape how attention functions.' },
          { label: 'B', text: 'Because online text is saturated with hyperlinks and notifications, readers tend to skim rapidly in an F-shaped pattern rather than immersing themselves in linear arguments. Over time, this habit may erode the endurance required for dense academic prose.' },
          { label: 'C', text: 'This is not to suggest that technology should be abandoned. Rather, educators advocate a hybrid strategy: harnessing digital tools for rapid lookup and spaced review, while reserving quiet, distraction-free sessions for deep reading.' }
        ],
        paraphraseMap: [
          { questionTerm: 'broadened access', passageTerm: 'entire libraries inside a pocket', meaning: 'Mở rộng khả năng tiếp cận tri thức' },
          { questionTerm: 'saturated with', passageTerm: 'filled heavily with', meaning: 'Tràn ngập, dày đặc' },
          { questionTerm: 'hybrid strategy', passageTerm: 'combining digital and quiet deep reading', meaning: 'Chiến lược kết hợp' }
        ],
        questions: [
          {
            id: 'r4-q1', category: 'reading', topic: 'Nguyên nhân đọc lướt',
            prompt: 'Why do online readers tend to skim in an F-shaped pattern?',
            options: ['Books are no longer printed', 'Online pages contain many hyperlinks and notifications', 'Screens are always too bright', 'Linear arguments are illegal'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Bài không nói sách ngừng in.',
              'Đúng: Đoạn [B]: "Because online text is saturated with hyperlinks and notifications, readers tend to skim rapidly..."',
              'Sai: Không đề cập độ sáng màn hình.',
              'Sai: Vô lý và không có trong bài.'
            ],
            ruleSummary: 'Cấu trúc "Because + S+V" chỉ nguyên nhân trực tiếp.',
            ieltsTip: 'Paraphrase: "saturated with" = "filled heavily with".'
          },
          {
            id: 'r4-q2', category: 'reading', topic: 'Quan điểm tác giả (Yes/No/Not Given)',
            prompt: 'Does the author argue that readers should stop using digital devices entirely?',
            options: ['YES — screens destroy reading', 'NO — the author proposes a hybrid approach', 'NOT GIVEN', 'YES — only paper books work'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Quan điểm cực đoan, trái với câu đầu đoạn [C].',
              'Đúng: "This is not to suggest that technology should be abandoned. Rather, educators advocate a hybrid strategy..."',
              'Sai: Quan điểm được nêu cực kỳ rõ ràng ở đoạn [C].',
              'Sai: Không cấm dùng công nghệ.'
            ],
            ruleSummary: 'Cụm "This is not to suggest that..." dùng để ngăn người đọc hiểu cực đoan quan điểm.',
            ieltsTip: 'Cấu trúc này cũng cực hay để dùng trong câu phản biện IELTS Writing Task 2!'
          },
          {
            id: 'r4-q3', category: 'reading', topic: 'Suy luận C1',
            prompt: 'What skill might gradually weaken from constant skimming?',
            options: ['Rapid lookup speed', 'Stamina for dense academic texts', 'Typing accuracy', 'Hearing sensitivity'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Ngược lại, tra cứu nhanh là điểm mạnh của công cụ số.',
              'Đúng: "may erode the endurance required for dense academic prose" (endurance = stamina).',
              'Sai: Không nhắc kỹ năng gõ phím.',
              'Sai: Không nhắc thính giác.'
            ],
            ruleSummary: 'Paraphrase: "weaken" = "erode"; "stamina" = "endurance".',
            ieltsTip: 'Dịch đúng động từ ẩn dụ "erode" (xói mòn/làm suy yếu dần) là chìa khóa đọc bài Passage 3.'
          },
          {
            id: 'r4-q4', category: 'reading', topic: 'Mục đích bài viết',
            prompt: 'Which title best summarises the passage?',
            options: ['Why Paper Books Will Disappear', 'Balancing Digital Access with Deep Reading Focus', 'How to Build Faster Smartphones', 'The History of Public Libraries'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không dự đoán sách giấy biến mất.',
              'Đúng: Phản ánh đầy đủ cả lợi ích số hóa ([A]), hạn chế xao nhãng ([B]), và giải pháp cân bằng ([C]).',
              'Sai: Không nói chế tạo điện thoại.',
              'Sai: Không phải lịch sử thư viện.'
            ],
            ruleSummary: 'Tiêu đề đúng phải bao quát cả 3 đoạn, không thiên lệch 1 ý nhỏ.',
            ieltsTip: 'Tránh chọn tiêu đề chỉ khớp với đoạn [A] mà bỏ quên [B] và [C].'
          }
        ]
      },
      {
        id: 'r-5', stageId: 5, band: '8.0+',
        title: 'Reconciling Economic Expansion with Ecological Limits',
        subtitle: 'Bài đọc cấp độ IELTS Reading Passage 3 (Band 8.0–8.5): suy luận tinh tế và sắc thái C2.',
        paragraphs: [
          { label: 'A', text: 'For much of the twentieth century, gross domestic product served as the paramount benchmark of national progress. Yet economists increasingly concede that GDP captures output volume while turning a blind eye to resource depletion and ecological degradation.' },
          { label: 'B', text: 'Critics contend that pursuing perpetual growth on a finite planet risks systemic instability. Proponents of "green growth," conversely, maintain that technological innovation can decouple prosperity from carbon emissions—albeit at a pace that remains fiercely debated.' },
          { label: 'C', text: 'A pragmatic consensus is gradually emerging: rather than abandoning development altogether, policymakers must adopt broader metrics incorporating health, equity, and environmental resilience alongside traditional economic output.' }
        ],
        paraphraseMap: [
          { questionTerm: 'primary indicator', passageTerm: 'paramount benchmark', meaning: 'Thước đo hàng đầu' },
          { questionTerm: 'ignoring', passageTerm: 'turning a blind eye to', meaning: 'Làm ngơ trước' },
          { questionTerm: 'separate wealth from pollution', passageTerm: 'decouple prosperity from carbon emissions', meaning: 'Tách rời tăng trưởng khỏi khí thải' }
        ],
        questions: [
          {
            id: 'r5-q1', category: 'reading', topic: 'Hạn chế của GDP',
            prompt: 'What flaw in GDP is highlighted in paragraph [A]?',
            options: ['It cannot measure industrial output', 'It overlooks resource depletion and environmental damage', 'It is calculated only every decade', 'It exaggerates public health outcomes'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: GDP vẫn đo tốt "output volume" (khối lượng sản lượng).',
              'Đúng: "...while turning a blind eye to resource depletion and ecological degradation."',
              'Sai: Không đề cập chu kỳ tính GDP.',
              'Sai: Y tế được nhắc ở đoạn [C] như thước đo cần bổ sung, không phải bị phóng đại.'
            ],
            ruleSummary: 'Thành ngữ học thuật: "turn a blind eye to" = cố tình bỏ qua / làm ngơ.',
            ieltsTip: 'Passage 3 thường ẩn đáp án sau thành ngữ hoặc phép ẩn dụ.'
          },
          {
            id: 'r5-q2', category: 'reading', topic: 'Quan điểm "green growth"',
            prompt: 'What do supporters of "green growth" believe is possible?',
            options: ['Achieving zero energy use', 'Separating economic prosperity from carbon emissions through innovation', 'Halting all technological research', 'Replacing metrics with guesswork'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nói dùng 0 năng lượng.',
              'Đúng: "technological innovation can decouple prosperity from carbon emissions".',
              'Sai: Ngược lại, họ đặt niềm tin vào đổi mới công nghệ.',
              'Sai: Không liên quan.'
            ],
            ruleSummary: 'decouple A from B = tách rời A khỏi B.',
            ieltsTip: 'Động từ C2 "decouple" xuất hiện nhiều trong các bài báo về kinh tế khí hậu.'
          },
          {
            id: 'r5-q3', category: 'reading', topic: 'Sắc thái của "albeit"',
            prompt: 'What does the clause "albeit at a pace that remains fiercely debated" imply?',
            options: ['Experts unanimously agree green growth is finished', 'The speed of decoupling is still strongly disputed', 'Carbon emissions vanished overnight', 'Green growth has zero supporters'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "fiercely debated" = tranh luận gay gắt, KHÔNG phải đồng thuận kết thúc.',
              'Đúng: Nó thêm sắc thái thận trọng — tách rời được hay không có thể khả thi, nhưng TỐC ĐỘ đạt được vẫn gây tranh cãi mạnh.',
              'Sai: Trái thực tế và văn bản.',
              'Sai: Vẫn có những người ủng hộ ("proponents").'
            ],
            ruleSummary: 'Cụm "albeit + ..." thể hiện giới hạn/điều kiện đi kèm của một nhận định.',
            ieltsTip: 'Câu hỏi suy luận Band 8.5 luôn kiểm tra bạn có đọc ra sự giới hạn nằm trong "albeit" hay không.'
          },
          {
            id: 'r5-q4', category: 'reading', topic: 'Giải pháp dung hòa',
            prompt: 'Which recommendation reflects the emerging consensus in paragraph [C]?',
            options: ['Abandoning all economic metrics immediately', 'Combining traditional output with health, equity, and resilience indicators', 'Using GDP exclusively forever', 'Banning environmental measurements'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Đoạn [C] nói "rather than abandoning development altogether".',
              'Đúng: "adopt broader metrics incorporating health, equity, and environmental resilience alongside traditional economic output."',
              'Sai: Phủ nhận mục đích cả bài.',
              'Sai: Ngược nghĩa hoàn toàn.'
            ],
            ruleSummary: 'incorporating X alongside Y = kết hợp X song song với Y.',
            ieltsTip: 'Đây cũng là khung giải pháp cực hay khi viết đoạn Kết bài IELTS Writing Task 2.'
          }
        ]
      }
    ],

    writing: [
      {
        id: 'w-1', stageId: 1, band: '3.5',
        taskType: 'Xây dựng đoạn ngắn cơ bản',
        title: 'Giới thiệu thói quen học tiếng Anh & mục tiêu của bạn',
        minWords: 60,
        prompt: 'Write a short paragraph (60–100 words) introducing your current English level, your daily study routine, and your goal of reaching IELTS Band 8.0.',
        structureOutline: [
          'Câu 1 (Mở đầu): Giới thiệu bản thân & mục tiêu Band 8.0.',
          'Câu 2–3 (Thói quen): Dùng Present Simple + a/an/the mô tả 2 hoạt động học hằng ngày.',
          'Câu 4 (Kết): Nêu 1 khó khăn hiện tại & cách khắc phục (reviewing mistakes).'
        ],
        band8Phrases: ['every evening', 'daily routine', 'make steady progress', 'learn from my mistakes', 'ultimate goal'],
        modelBand6: 'My name is Minh and I am a beginner. I want to get IELTS 8.0. Every day I learn new words and read grammar for 30 minutes. It is difficult sometimes but I try my best.',
        modelBand8: 'Although I am restarting from the basics, my long-term goal is to achieve IELTS Band 8.0. To make steady progress, I follow a clear daily routine: I study ten new words every morning and review one grammar chapter in the evening. Whenever I make a mistake, I note the exact reason so I do not repeat it.',
        upgradeNotes: [
          'Gộp câu đơn rời rạc thành câu phức với "Although..." và "Whenever...".',
          'Thay "get IELTS 8.0" → "achieve IELTS Band 8.0"; "try my best" → nêu hành động cụ thể.'
        ]
      },
      {
        id: 'w-2', stageId: 2, band: '5.0',
        taskType: 'Đoạn văn lập luận có cấu trúc',
        title: 'Vì sao học đều mỗi ngày tốt hơn học dồn cuối tuần?',
        minWords: 100,
        prompt: 'Write a well-structured paragraph (100–140 words) explaining why studying English consistently every day is more effective than cramming once a week.',
        structureOutline: [
          'Topic Sentence: Khẳng định quan điểm + so sánh hơn (more effective than).',
          'Reason 1 + Example: Liên quan đến trí nhớ (Present Simple / modal verb "can").',
          'Reason 2: Giảm căng thẳng & xây thói quen.',
          'Concluding Sentence: Tổng kết lại lợi ích dài hạn.'
        ],
        band8Phrases: ['in the long run', 'for instance', 'concentrate on', 'reduce stress', 'build a sustainable habit'],
        modelBand6: 'Studying every day is better than studying once a week. If you study once a week, you forget many words easily. When you study daily, you can remember better and you do not feel stressed before exams. So you should study every day.',
        modelBand8: 'Studying English consistently each day is far more effective than cramming once a week. First, short daily sessions help the brain transfer vocabulary into long-term memory; for instance, reviewing ten words every evening prevents rapid forgetting. Second, daily practice reduces stress because learners avoid facing a huge workload every Sunday. In the long run, consistency builds a sustainable habit that leads to real fluency.',
        upgradeNotes: [
          'Thêm trạng từ nhấn mạnh trước so sánh hơn: "far more effective than".',
          'Sử dụng dấu chấm phẩy + "; for instance," đúng chuẩn dấu câu.',
          'Mở rộng ý cụ thể thay vì lặp lại "study every day" 4 lần.'
        ]
      },
      {
        id: 'w-3', stageId: 3, band: '6.5',
        taskType: 'IELTS Writing Task 1 (Academic)',
        title: 'Mô tả bảng số liệu: Thời lượng tự học Online vs Tại lớp (2015–2025)',
        minWords: 150,
        prompt: 'The table below shows the average number of hours per week adults spent on online versus in-person English study in a surveyed city between 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
        dataTable: {
          headers: ['Hình thức học (giờ/tuần)', '2015', '2020', '2025'],
          rows: [
            ['Online self-study', '2.5', '6.0', '9.5'],
            ['In-person classes', '5.5', '4.0', '3.0'],
            ['Total study hours', '8.0', '10.0', '12.5']
          ]
        },
        structureOutline: [
          'Introduction (1 câu): Paraphrase đề bài (The table compares...).',
          'Overview (2 câu): Nêu xu hướng tổng thể — KHÔNG chèn số chi tiết! (Online tăng mạnh, In-person giảm dần, Tổng tăng).',
          'Body 1 (Online & Total): Trình bày số liệu 2015 → 2020 → 2025, dùng "witnessed a sharp rise", "nearly quadrupled".',
          'Body 2 (In-person & Comparison): So sánh đối lập bằng "whereas / by contrast", "overtook".'
        ],
        band8Phrases: ['overall', 'by contrast', 'witnessed a sharp rise', 'accounted for', 'whereas', 'nearly quadrupled'],
        modelBand6: 'The table shows hours of online and in-person English study from 2015 to 2025. Online study went up from 2.5 to 9.5 hours. In-person study went down from 5.5 to 3 hours. Total hours also went up from 8 to 12.5.',
        modelBand8: 'The table compares average weekly hours devoted to online self-study and in-person English classes between 2015 and 2025. Overall, total study time rose steadily, driven by a dramatic surge in online learning, whereas traditional classroom hours declined continuously.\n\nIn 2015, in-person classes accounted for the majority of study time at 5.5 hours per week, more than double the figure for online study (2.5 hours). However, by 2020 this balance had reversed: online hours jumped to 6.0, surpassing classroom attendance, which dropped to 4.0 hours.\n\nThis divergence widened further by 2025. Online self-study reached 9.5 hours—nearly four times its 2015 level—representing over three-quarters of total study time (12.5 hours), while in-person instruction fell to a low of 3.0 hours.',
        upgradeNotes: [
          'Có đoạn Overview tách bạch rõ xu hướng chung.',
          'Dùng đa dạng động từ/cụm số liệu: "devoted to", "surpassing", "divergence widened", "accounted for".',
          'Dùng đúng Past Perfect ("by 2020 this balance had reversed") và mệnh đề quan hệ (", which dropped to").'
        ]
      },
      {
        id: 'w-4', stageId: 4, band: '7.5',
        taskType: 'IELTS Writing Task 2 (Opinion)',
        title: 'Nên ưu tiên giao thông công cộng hơn mở rộng đường cao tốc?',
        minWords: 220,
        prompt: 'Some people believe governments should spend more money on public transport rather than building wider roads for private cars. To what extent do you agree or disagree?',
        structureOutline: [
          'Introduction: Paraphrase đề + nêu rõ lập trường (strongly agree / largely agree).',
          'Body 1 (Lý do mở rộng đường không bền vững): Nêu nghịch lý "induced demand" + khí thải.',
          'Body 2 (Lợi ích đầu tư công cộng): Giảm ùn tắc, công bằng xã hội, sức khỏe hô hấp.',
          'Conclusion: Tóm gọn quan điểm + đề xuất hướng đi dài hạn (no new ideas).'
        ],
        band8Phrases: ['to a large extent', 'induced demand', 'exacerbate congestion', 'viable alternative', 'mitigate emissions', 'public investment'],
        modelBand6: 'I agree that governments should spend more on public transport instead of wider roads. Wider roads have many cars and cause pollution. Trains and buses carry more people and are cheaper for poor citizens. So governments must invest in buses and subways.',
        modelBand8: 'I strongly agree that public funding should prioritize mass transit over expanding road networks for private vehicles. While wider highways may appear to offer rapid relief, decades of urban data reveal that they seldom deliver lasting benefits.\n\nThe primary weakness of road expansion lies in induced demand. Whenever extra lanes temporarily accelerate travel, more commuters abandon shared transit in favour of driving. Consequently, within several years, traffic volumes tend to rebound—or even surpass—previous peaks, exacerbating air pollution and squandering substantial public expenditure.\n\nBy contrast, robust public transport constitutes a far more viable long-term solution. A single rail corridor can move far more passengers per hour than multiple motorway lanes while sharply curbing carbon emissions. Furthermore, affordable buses and subways enhance social equity by ensuring low-income residents retain reliable access to jobs and schools.\n\nIn conclusion, redirecting capital from road widening toward modern public transit is essential for sustainable, liveable cities.',
        upgradeNotes: [
          'Đưa ví dụ kinh tế học chính xác ("induced demand") giúp điểm Task Response vọt lên Band 8.0.',
          'Sử dụng câu đảo/câu phức chuẩn xác + từ nối mạch lạc ("While...", "Consequently...", "By contrast...").',
          'Hedging hợp lý ("may appear to", "tend to rebound") thay vì khẳng định tuyệt đối.'
        ]
      },
      {
        id: 'w-5', stageId: 5, band: '8.0+',
        taskType: 'IELTS Writing Task 2 (Discussion + Opinion · Band 8.0+)',
        title: 'AI trong giáo dục đại học: Năng suất hay suy giảm tư duy phản biện?',
        minWords: 250,
        prompt: 'Some argue that artificial intelligence tools dramatically improve university students\' productivity, while others warn they undermine independent critical thinking. Discuss both views and give your own opinion.',
        structureOutline: [
          'Introduction: Paraphrase cả 2 quan điểm + nêu rõ thesis statement tinh tế (nuanced stance).',
          'Body 1 (Quan điểm 1 — Tăng năng suất): Hỗ trợ tra cứu, phản hồi cá nhân hóa, giải phóng khỏi tác vụ lặp.',
          'Body 2 (Quan điểm 2 — Nguy cơ suy giảm tư duy): Phụ thuộc quá mức, làm mòn khả năng tự lập luận.',
          'Body 3 / Concession + Opinion: Giải pháp dung hòa (Subjunctive + Albeit) — AI đóng vai trò bổ trợ, không thay thế.',
          'Conclusion: Khẳng định lại lập trường cân bằng Band 8.5.'
        ],
        band8Phrases: ['albeit', 'ubiquitous', 'corroborate', 'it is imperative that', 'complement rather than supplant', 'nuanced', 'empirical rigor'],
        modelBand6: 'AI helps students do homework faster and learn languages easily. However, some people worry students become lazy and stop thinking. In my opinion, students should use AI carefully and teachers should check their work.',
        modelBand8: 'As generative AI becomes increasingly ubiquitous in higher education, debate has intensified over whether these tools elevate academic productivity or erode independent thought. While both perspectives carry merit, I contend that AI\'s impact hinges primarily on how rigorously institutions govern its use.\n\nProponents rightly point out that intelligent tools automate mundane tasks—such as formatting citations or checking basic syntax—allowing undergraduates to devote greater energy to conceptual synthesis. Moreover, adaptive platforms provide instant, personalised feedback that complements busy lecturers, albeit without replacing genuine mentorship.\n\nNevertheless, critics raise a compelling concern. When learners outsource drafting and analysis directly to algorithms, they bypass the productive struggle through which critical reasoning matures. Much as calculators reshaped arithmetic instruction, unmonitored AI reliance risks producing graduates proficient at prompting software yet ill-equipped to scrutinise empirical claims independently.\n\nIt is imperative, therefore, that universities integrate AI literacy directly into assessments—for instance, requiring oral defences and transparent process logs—so technology reinforces rather than supplants human judgment. Ultimately, guided adoption offers the most pragmatic path forward.',
        upgradeNotes: [
          'Sử dụng hàng loạt cấu trúc Band 8.0–8.5 tự nhiên: "albeit without replacing", "Much as...", "It is imperative that universities integrate...", nominalisation ("guided adoption").',
          'Lập luận 2 chiều sắc sảo với ví dụ tương đồng thuyết phục ("calculators reshaped arithmetic").',
          'Không lặp từ cơ bản: dùng xen kẽ "tools / platforms / algorithms", "undergraduates / learners / graduates".'
        ]
      }
    ]
  };
})();
