window.LexiApp = window.LexiApp || {};
window.LexiApp.CURRICULUM = window.LexiApp.CURRICULUM || { stages: [] };

(function () {
  const stages1to3 = [
    {
      id: 1,
      code: 'GĐ 1',
      title: 'Khởi động lại từ Mất gốc',
      bandRange: 'Band 0 – 3.5',
      cefr: 'A1',
      description: 'Xây lại toàn bộ gốc rễ: cấu trúc câu S–V–O, động từ To Be, mạo từ a/an/the, 3 thì cốt lõi và nhận diện từ loại để hết sợ ngữ pháp.',
      chapters: [
        {
          id: 'ch-1-1',
          stageId: 1,
          code: 'Chương 1.1',
          title: 'Cấu trúc câu cơ bản, "To Be", Danh từ & Mạo từ',
          estimatedMins: 25,
          grammar: {
            overview: 'Mọi câu tiếng Anh chuẩn đều bắt buộc phải có Chủ ngữ (S) và Động từ (V). Người Việt mất gốc thường thiếu động từ "To Be" khi nói với tính từ (ví dụ: nói "I happy" thay vì "I am happy") hoặc dùng sai mạo từ a/an/the.',
            sections: [
              {
                title: '1. Trật tự câu cơ bản (S + V + O / S + Be + Adj/Noun)',
                formula: 'S + V(thường) + O   |   S + am/is/are + Tính từ / Danh từ / Cụm giới từ',
                explanation: 'I đi với "am"; He/She/It/Danh từ số ít đi với "is"; You/We/They/Danh từ số nhiều đi với "are". Trong tiếng Anh không bao giờ đứng trơ "I tired" mà thiếu "am".',
                examples: [
                  { en: 'She is an engineer at a local firm.', vi: 'Cô ấy là một kỹ sư tại một công ty địa phương.' },
                  { en: 'They are ready for the morning meeting.', vi: 'Họ đã sẵn sàng cho cuộc họp buổi sáng.' },
                  { en: 'I read English articles every evening.', vi: 'Tôi đọc các bài báo tiếng Anh mỗi tối.' }
                ]
              },
              {
                title: '2. Danh từ số ít / số nhiều & Đếm được / Không đếm được',
                formula: 'Danh từ đếm được số ít: BẮT BUỘC có a/an/the/my...  |  Không đếm được: KHÔNG thêm "s", KHÔNG đi với a/an',
                explanation: 'Các từ cực hay bị nhầm là KHÔNG đếm được trong tiếng Anh: advice (lời khuyên), information (thông tin), news (tin tức), furniture (nội thất), homework (bài tập về nhà).',
                examples: [
                  { en: 'She gave me useful advice yesterday.', vi: 'Cô ấy đã cho tôi lời khuyên hữu ích hôm qua. (Không dùng "an advice" hay "advices")' },
                  { en: 'There is some information on the website.', vi: 'Có một vài thông tin trên trang web. (Dùng "is", không dùng "are")' }
                ]
              },
              {
                title: '3. Mạo từ a / an / the',
                formula: 'a + âm phụ âm  |  an + âm nguyên âm (a, e, i, o, u)  |  the + vật đã xác định / duy nhất',
                explanation: 'Chọn "a" hay "an" dựa trên ÂM ĐẦU TIÊN khi phát âm, không phải chữ cái viết ra! Ví dụ: "an hour" (h câm, đọc /ˈaʊər/), "a university" (đọc /juː/). Dùng "the" khi cả người nói lẫn người nghe đều biết đang nói cái nào.',
                examples: [
                  { en: 'He waited for an hour in front of the bank.', vi: 'Anh ấy đã đợi một tiếng trước ngân hàng. (hour có âm đầu nguyên âm)' },
                  { en: 'I bought a book. The book is very practical.', vi: 'Tôi đã mua một quyển sách. Quyển sách đó rất thực tế. (Nhắc lần 2 dùng "the")' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "She is very work hard." → Đúng: "She works very hard." (Không ghép "is" với động từ thường ở câu chủ động hiện tại).',
              'Sai: "He is a honest man." → Đúng: "He is an honest man." (Chữ "h" trong honest bị câm, bắt đầu bằng âm /ɒ/).',
              'Sai: "I have many informations." → Đúng: "I have a lot of information." (information là danh từ không đếm được).'
            ]
          },
          vocab: [
            { word: 'basic', ipa: '/ˈbeɪ.sɪk/', pos: 'adj', meaning: 'cơ bản, nền tảng', example: 'We should master basic grammar first.', exampleVi: 'Chúng ta nên nắm vững ngữ pháp cơ bản trước.', band8Upgrade: 'foundational / rudimentary', collocations: ['basic skills', 'basic knowledge'] },
            { word: 'habit', ipa: '/ˈhæb.ɪt/', pos: 'n', meaning: 'thói quen', example: 'Reading daily is a good habit.', exampleVi: 'Đọc sách mỗi ngày là một thói quen tốt.', band8Upgrade: 'ingrained routine', collocations: ['build a habit', 'daily habit'] },
            { word: 'advice', ipa: '/ədˈvaɪs/', pos: 'n (U)', meaning: 'lời khuyên (không đếm được)', example: 'Thank you for your practical advice.', exampleVi: 'Cảm ơn vì lời khuyên thực tế của bạn.', band8Upgrade: 'counsel / guidance', collocations: ['piece of advice', 'seek advice'] },
            { word: 'information', ipa: '/ˌɪn.fəˈmeɪ.ʃən/', pos: 'n (U)', meaning: 'thông tin (không đếm được)', example: 'Please check the information carefully.', exampleVi: 'Vui lòng kiểm tra thông tin thật cẩn thận.', band8Upgrade: 'data / particulars', collocations: ['accurate information', 'gather information'] },
            { word: 'university', ipa: '/ˌjuː.nɪˈvɜː.sə.ti/', pos: 'n', meaning: 'trường đại học (dùng "a university")', example: 'She studies at a university in Hanoi.', exampleVi: 'Cô ấy học tại một trường đại học ở Hà Nội.', band8Upgrade: 'tertiary institution', collocations: ['university degree', 'attend university'] },
            { word: 'goal', ipa: '/ɡəʊl/', pos: 'n', meaning: 'mục tiêu', example: 'My goal is IELTS Band 8.0.', exampleVi: 'Mục tiêu của tôi là IELTS Band 8.0.', band8Upgrade: 'objective / aspiration', collocations: ['set a goal', 'achieve a goal'] },
            { word: 'clear', ipa: '/klɪər/', pos: 'adj', meaning: 'rõ ràng', example: 'Her explanation is clear and easy to follow.', exampleVi: 'Lời giải thích của cô ấy rõ ràng và dễ hiểu.', band8Upgrade: 'lucid / explicit', collocations: ['clear idea', 'make it clear'] },
            { word: 'mistake', ipa: '/mɪˈsteɪk/', pos: 'n', meaning: 'lỗi sai', example: 'Every mistake helps you learn faster.', exampleVi: 'Mỗi lỗi sai giúp bạn học nhanh hơn.', band8Upgrade: 'oversight / misconception', collocations: ['make a mistake', 'learn from mistakes'] }
          ],
          quiz: [
            {
              id: 'q-1-1-1',
              category: 'grammar',
              topic: 'Mạo từ a / an / the',
              prompt: 'My brother waited for _____ hour outside the library before it opened.',
              options: ['a', 'an', 'the', 'Ø (không dùng mạo từ)'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "a" chỉ dùng trước danh từ bắt đầu bằng ÂM phụ âm. Tuy "hour" viết bằng chữ "h", nhưng chữ "h" bị câm nên âm đầu tiên là nguyên âm /aʊ/.',
                'Đúng: "hour" đọc là /ˈaʊər/ (âm đầu là nguyên âm /aʊ/). Mạo từ "a/an" chọn theo PHÁT ÂM chứ không theo chữ cái, nên phải dùng "an hour".',
                'Sai: "the" dùng cho đối tượng cụ thể/đã xác định. Ở đây chỉ nói chung "trong một tiếng đồng hồ" lần đầu tiên.',
                'Sai: "hour" là danh từ đếm được số ít nên bắt buộc phải có mạo từ đứng trước.'
              ],
              ruleSummary: 'Quy tắc a/an dựa vào âm phát âm đầu tiên: an hour, an honest person, a university, a uniform.',
              ieltsTip: 'Trong IELTS Speaking Part 1, phát âm đúng "an hour" (/ən ˈaʊər/) và "a university" (/ə ˌjuː.nɪˈvɜː.sə.ti/) giúp ghi điểm tiêu chí Grammar & Pronunciation.'
            },
            {
              id: 'q-1-1-2',
              category: 'grammar',
              topic: 'Danh từ không đếm được',
              prompt: 'The teacher gave us _____ about preparing for the test.',
              options: ['many advices', 'an advice', 'some useful advice', 'two useful advices'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "advice" là danh từ KHÔNG đếm được nên không đi với "many" và không bao giờ thêm "s" thành "advices".',
                'Sai: Danh từ không đếm được không được đi trực tiếp với mạo từ "a/an". Nếu muốn nói 1 lời khuyên phải dùng "a piece of advice".',
                'Đúng: "some" dùng được với danh từ không đếm được và "advice" giữ nguyên không thêm "s".',
                'Sai: Không được đếm "advice" bằng số đếm trực tiếp (two) hoặc thêm "s".'
              ],
              ruleSummary: 'advice, information, news, furniture, homework đều là danh từ KHÔNG đếm được.',
              ieltsTip: 'Dùng lỗi "advices / informations" là lỗi rất phổ biến khiến thí sinh mất điểm Grammatical Range & Accuracy ở Band 5–6.'
            },
            {
              id: 'q-1-1-3',
              category: 'grammar',
              topic: 'Động từ To Be',
              prompt: 'This online lesson _____ very easy to understand.',
              options: ['are', 'be', 'am', 'is'],
              correctIndex: 3,
              optionExplanations: [
                'Sai: "are" chỉ dùng cho chủ ngữ số nhiều (we, you, they, lessons). Ở đây "This online lesson" là số ít.',
                'Sai: "be" là dạng nguyên thể, không thể làm động từ chính chia theo thì hiện tại đơn cho chủ ngữ.',
                'Sai: "am" chỉ đi duy nhất với chủ ngữ "I".',
                'Đúng: "This online lesson" là danh từ số ít (tương đương "it"), nên động từ To Be ở hiện tại phải là "is".'
              ],
              ruleSummary: 'Chủ ngữ số ít (He/She/It/This lesson) + is + Tính từ/Danh từ.',
              ieltsTip: 'Luôn kiểm tra hòa hợp Chủ ngữ – Động từ (S–V agreement) trong câu cuối bài viết Writing Task 2.'
            },
            {
              id: 'q-1-1-4',
              category: 'vocab',
              topic: 'Collocation cơ bản',
              prompt: 'Don\'t worry if you _____ a mistake while practicing English.',
              options: ['do', 'make', 'take', 'have'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Tiếng Anh không dùng "do a mistake". "do" đi với "do homework, do exercise, do a job".',
                'Đúng: Cụm cố định (collocation) tự nhiên trong tiếng Anh là "make a mistake" (phạm lỗi).',
                'Sai: "take" thường đi với "take a break, take a test, take notes", không đi với "mistake".',
                'Sai: "have a mistake" không tự nhiên để chỉ hành động gây ra lỗi khi nói/viết.'
              ],
              ruleSummary: 'Cụm từ cố định: make a mistake, make a decision, do homework, take notes.',
              ieltsTip: 'Học từ theo cụm (collocation) ngay từ mất gốc giúp bạn tự nhiên đạt Lexical Resource Band 7.0+ sau này.'
            },
            {
              id: 'q-1-1-5',
              category: 'grammar',
              topic: 'Cấu trúc câu với tính từ & động từ',
              prompt: 'Choose the grammatically CORRECT sentence:',
              options: [
                'She is study English every day.',
                'She very happy with her result.',
                'She studies English every day.',
                'She study English every day.'
              ],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Không được đặt động từ To Be ("is") ngay trước động từ thường nguyên thể ("study") ở thì hiện tại.',
                'Sai: Thiếu động từ To Be ("is") trước tính từ "happy". Câu đúng phải là "She is very happy...".',
                'Đúng: Câu khẳng định thì hiện tại đơn với chủ ngữ số ít "She" + động từ thường thêm "-ies" ("studies").',
                'Sai: Chủ ngữ "She" (ngôi thứ 3 số ít) thì động từ "study" phải chia thành "studies".'
              ],
              ruleSummary: 'Một mệnh đề chỉ dùng To Be trước tính từ/danh từ/V-ing/V3, KHÔNG dùng To Be trước động từ nguyên thể.',
              ieltsTip: 'Đây là lỗi "double verb" và "missing copula" số 1 của người Việt khi bắt đầu viết câu tiếng Anh.'
            }
          ]
        },
        {
          id: 'ch-1-2',
          stageId: 1,
          code: 'Chương 1.2',
          title: '3 Thì cốt lõi (HTĐ, HTTD, QKĐ) & Từ loại',
          estimatedMins: 30,
          grammar: {
            overview: 'Chỉ cần nắm vững 3 thì cốt lõi — Hiện tại đơn, Hiện tại tiếp diễn và Quá khứ đơn — cùng 4 từ loại chính (Danh, Động, Tính, Trạng) là bạn đã hiểu khoảng 75% các câu tiếng Anh hằng ngày.',
            sections: [
              {
                title: '1. Hiện tại đơn (Present Simple) vs Hiện tại tiếp diễn (Present Continuous)',
                formula: 'HTĐ: S + V(s/es)  [thói quen, sự thật]   |   HTTD: S + am/is/are + V-ing  [đang diễn ra lúc nói]',
                explanation: 'Dấu hiệu HTĐ: always, usually, often, every day. Dấu hiệu HTTD: now, right now, at the moment, Look!. Lưu ý các động từ trạng thái (know, like, love, want, believe, understand) KHÔNG chia tiếp diễn.',
                examples: [
                  { en: 'I usually drink coffee, but I am drinking tea now.', vi: 'Tôi thường uống cà phê, nhưng lúc này tôi đang uống trà.' },
                  { en: 'Water boils at 100 degrees Celsius.', vi: 'Nước sôi ở 100 độ C. (Sự thật hiển nhiên dùng HTĐ)' }
                ]
              },
              {
                title: '2. Quá khứ đơn (Past Simple)',
                formula: 'Khẳng định: S + V2/ed   |   Phủ định: S + didn\'t + V(nguyên thể)   |   Hỏi: Did + S + V(nguyên thể)?',
                explanation: 'Dùng cho hành động đã xảy ra và KẾT THÚC hoàn toàn trong quá khứ (yesterday, last week, in 2020, ago). Lỗi kinh điển: sau "didn\'t" hoặc "Did" lại chia quá khứ nữa (sai: didn\'t went).',
                examples: [
                  { en: 'We visited Da Nang last summer.', vi: 'Chúng tôi đã thăm Đà Nẵng mùa hè năm ngoái.' },
                  { en: 'She did not attend the workshop yesterday.', vi: 'Cô ấy đã không tham gia buổi hội thảo hôm qua. (attend giữ nguyên thể)' }
                ]
              },
              {
                title: '3. Phân biệt Tính từ (Adj) và Trạng từ (Adv)',
                formula: 'Adj + Noun  /  Be + Adj   |   Verb(thường) + Adv  /  Adv + Adj',
                explanation: 'Tính từ mô tả danh từ (a careful driver). Trạng từ (thường thêm -ly) mô tả động từ thường (drives carefully). Ngoại lệ: good → well, fast → fast, hard → hard.',
                examples: [
                  { en: 'He is a quick learner. He learns very quickly.', vi: 'Anh ấy là người học nhanh. Anh ấy học rất nhanh.' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "I am knowing the answer." → Đúng: "I know the answer." (know là động từ trạng thái).',
              'Sai: "He didn\'t went to school." → Đúng: "He didn\'t go to school." (Sau didn\'t phải là V nguyên thể).',
              'Sai: "She speaks English very good." → Đúng: "She speaks English very well." (Bổ nghĩa cho động từ "speaks" phải dùng trạng từ "well").'
            ]
          },
          vocab: [
            { word: 'improve', ipa: '/ɪmˈpruːv/', pos: 'v', meaning: 'cải thiện', example: 'Daily practice improves your fluency.', exampleVi: 'Luyện tập mỗi ngày cải thiện sự trôi chảy của bạn.', band8Upgrade: 'enhance / refine', collocations: ['improve skills', 'rapidly improve'] },
            { word: 'schedule', ipa: '/ˈʃedʒ.uːl/', pos: 'n', meaning: 'lịch trình, thời khóa biểu', example: 'I follow a strict study schedule.', exampleVi: 'Tôi tuân theo một lịch học nghiêm túc.', band8Upgrade: 'structured timetable', collocations: ['daily schedule', 'tight schedule'] },
            { word: 'carefully', ipa: '/ˈkeə.fəl.i/', pos: 'adv', meaning: 'một cách cẩn thận', example: 'Read every explanation carefully.', exampleVi: 'Hãy đọc mọi lời giải thích thật cẩn thận.', band8Upgrade: 'meticulously / thoroughly', collocations: ['listen carefully', 'check carefully'] },
            { word: 'attend', ipa: '/əˈtend/', pos: 'v', meaning: 'tham dự', example: 'She attended an English workshop yesterday.', exampleVi: 'Cô ấy đã tham dự một hội thảo tiếng Anh hôm qua.', band8Upgrade: 'participate in', collocations: ['attend a class', 'attend a meeting'] },
            { word: 'confident', ipa: '/ˈkɒn.fɪ.dənt/', pos: 'adj', meaning: 'tự tin', example: 'He feels more confident when speaking.', exampleVi: 'Anh ấy cảm thấy tự tin hơn khi nói.', band8Upgrade: 'self-assured / poised', collocations: ['feel confident', 'confident speaker'] },
            { word: 'result', ipa: '/rɪˈzʌlt/', pos: 'n', meaning: 'kết quả', example: 'Her test result surprised everyone.', exampleVi: 'Kết quả bài kiểm tra của cô ấy làm mọi người bất ngờ.', band8Upgrade: 'outcome / consequence', collocations: ['final result', 'test result'] },
            { word: 'remember', ipa: '/rɪˈmem.bər/', pos: 'v', meaning: 'ghi nhớ', example: 'Reviewing mistakes helps you remember rules.', exampleVi: 'Ôn lại lỗi sai giúp bạn ghi nhớ quy tắc.', band8Upgrade: 'retain / recall', collocations: ['clearly remember', 'remember to do'] },
            { word: 'progress', ipa: '/ˈprəʊ.ɡres/', pos: 'n (U)', meaning: 'sự tiến bộ (không đếm được)', example: 'You are making great progress.', exampleVi: 'Bạn đang tiến bộ rất tốt.', band8Upgrade: 'advancement / headway', collocations: ['make progress', 'steady progress'] }
          ],
          quiz: [
            {
              id: 'q-1-2-1',
              category: 'grammar',
              topic: 'Hiện tại tiếp diễn vs Động từ trạng thái',
              prompt: 'Look at the board! I _____ what this grammar rule means now.',
              options: ['am understanding', 'understand', 'understands', 'understood'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "understand" là động từ trạng thái (stative verb), không chia thì tiếp diễn (V-ing) dù có từ "now".',
                'Đúng: Với các động từ nhận thức/trạng thái (know, understand, believe, like, need), luôn chia ở Hiện tại đơn ngay cả khi nói ở hiện tại.',
                'Sai: Chủ ngữ "I" không thêm "s" vào động từ.',
                'Sai: Có trạng từ "now" chỉ thời điểm hiện tại, không dùng quá khứ "understood".'
              ],
              ruleSummary: 'Động từ trạng thái (know, understand, believe, prefer, own) không dùng với thì tiếp diễn.',
              ieltsTip: 'Ghi nhớ nhóm stative verbs giúp bạn tránh lỗi ngớ ngẩn trong Writing Task 1 khi miêu tả số liệu ("the chart shows", không phải "is showing").'
            },
            {
              id: 'q-1-2-2',
              category: 'grammar',
              topic: 'Quá khứ đơn phủ định',
              prompt: 'Yesterday he was sick, so he didn\'t _____ to the office.',
              options: ['went', 'goes', 'go', 'going'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Đã có trợ động từ "didn\'t" gánh thì quá khứ nên không chia "went" nữa.',
                'Sai: "goes" là động từ chia thì hiện tại đơn, sai hoàn toàn sau "didn\'t".',
                'Đúng: Cấu trúc phủ định quá khứ đơn là S + didn\'t + V(nguyên thể).',
                'Sai: Sau trợ động từ "didn\'t" không bao giờ dùng V-ing.'
              ],
              ruleSummary: 'Phủ định & nghi vấn quá khứ đơn: didn\'t / Did + S + V(nguyên thể).',
              ieltsTip: 'Khi kể chuyện ở Speaking Part 2 (chuyện quá khứ), chú ý giữ thì QKĐ nhất quán và đừng chia đôi quá khứ sau didn\'t.'
            },
            {
              id: 'q-1-2-3',
              category: 'grammar',
              topic: 'Tính từ vs Trạng từ',
              prompt: 'Since she started practicing daily, she speaks English very _____.',
              options: ['good', 'fluently', 'fluent', 'clear'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "good" là tính từ, không đứng sau bổ nghĩa cho động từ thường "speaks" (phải dùng trạng từ "well").',
                'Đúng: "speaks" là động từ thường, nên cần trạng từ "fluently" để mô tả cách thức nói.',
                'Sai: "fluent" là tính từ, chỉ dùng để mô tả danh từ (a fluent speaker) hoặc sau To Be.',
                'Sai: "clear" là tính từ; dạng trạng từ là "clearly".'
              ],
              ruleSummary: 'Verb thường + Trạng từ (Adv). Noun / To Be + Tính từ (Adj).',
              ieltsTip: 'Trạng từ chính xác (fluently, accurately, steadily) là dấu hiệu của câu Band 7.0+ trong cả Speaking và Writing Task 1.'
            },
            {
              id: 'q-1-2-4',
              category: 'vocab',
              topic: 'Collocation học tập',
              prompt: 'After three weeks of daily review, Linh is _____ rapid progress.',
              options: ['doing', 'creating', 'making', 'having'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Không dùng "do progress" trong tiếng Anh.',
                'Sai: "create" dùng cho tạo ra sản phẩm/ý tưởng, không đi với "progress".',
                'Đúng: Collocation chuẩn là "make progress" (tiến bộ), và "progress" là danh từ không đếm được.',
                'Sai: "have progress" là lối dịch từng chữ từ tiếng Việt ("có tiến bộ"), nghe không tự nhiên.'
              ],
              ruleSummary: 'Make progress / make an effort / make a difference (không dùng do/have).',
              ieltsTip: 'Thay vì nói "my English is better", hãy nói "I am making steady progress in English".'
            },
            {
              id: 'q-1-2-5',
              category: 'grammar',
              topic: 'Dấu hiệu nhận biết HTĐ vs HTTD',
              prompt: 'My sister usually _____ to work by bus, but today she _____ a taxi.',
              options: [
                'go / takes',
                'goes / is taking',
                'is going / takes',
                'goes / took'
              ],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "My sister" là số ít nên phải là "goes", và vế sau có "today" (tạm thời hôm nay) cần HTTD "is taking".',
                'Đúng: "usually" diễn tả thói quen → HTĐ "goes"; "today" đối lập tạm thời với thói quen → HTTD "is taking".',
                'Sai: Bị đảo ngược hai thì giữa thói quen lâu dài và hành động tạm thời hôm nay.',
                'Sai: Hôm nay chưa kết thúc và mang nghĩa đối lập hiện tại, không hợp chia quá khứ đơn "took" trong ngữ cảnh này.'
              ],
              ruleSummary: 'Thói quen lặp lại (usually, every day) → HTĐ. Hành động tạm thời/đang diễn ra (now, today) → HTTD.',
              ieltsTip: 'Phân biệt thói quen vs hành động tạm thời giúp bạn trả lời linh hoạt IELTS Speaking Part 1.'
            }
          ]
        }
      ],
      checkpointTest: {
        id: 'test-stage-1',
        stageId: 1,
        title: 'Kiểm tra Giai đoạn 1: Khởi động (Band 0 → 3.5)',
        description: '8 câu tổng hợp cấu trúc câu, To Be, danh từ, mạo từ a/an/the, 3 thì cốt lõi và từ loại cơ bản.',
        passScore: 75,
        timeLimitMins: 10,
        questions: [
          {
            id: 't1-q1',
            category: 'grammar',
            topic: 'Mạo từ a / an',
            prompt: 'She wants to study at _____ university in London next year.',
            options: ['an', 'a', 'the', 'Ø (không dùng)'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Dù bắt đầu bằng chữ "u", nhưng "university" phát âm là /ˌjuː.nɪˈvɜː.sə.ti/ — âm đầu là phụ âm /j/, không phải nguyên âm.',
              'Đúng: Dựa vào phát âm /j/ (phụ âm) nên bắt buộc dùng "a university".',
              'Sai: Ở đây nhắc đến một trường đại học nói chung (chưa xác định tên trường).',
              'Sai: "university" là danh từ đếm được số ít nên cần mạo từ đứng trước.'
            ],
            ruleSummary: 'Chọn a/an theo âm thanh: a university (/j/), a European country (/j/), an hour (/aʊ/).',
            ieltsTip: 'Lỗi "an university" xuất hiện rất thường xuyên trong bài viết IELTS của thí sinh Band 4.0–5.5.'
          },
          {
            id: 't1-q2',
            category: 'grammar',
            topic: 'Danh từ không đếm được',
            prompt: 'Is there _____ useful information in that article?',
            options: ['many', 'a', 'an', 'any'],
            correctIndex: 3,
            optionExplanations: [
              'Sai: "many" chỉ đi với danh từ đếm được số nhiều; "information" không đếm được.',
              'Sai: Không dùng "a" trước danh từ không đếm được.',
              'Sai: Không dùng "an" trước danh từ không đếm được.',
              'Đúng: Trong câu hỏi với danh từ không đếm được ("information"), dùng "any" (hoặc "much").'
            ],
            ruleSummary: 'Câu hỏi/phủ định + danh từ không đếm được: dùng "any" hoặc "much", không dùng "many / a / an".',
            ieltsTip: 'Thay vì "many informations", hãy luôn dùng "much information" hoặc "a wealth of information" (Band 7.5+).'
          },
          {
            id: 't1-q3',
            category: 'grammar',
            topic: 'Hòa hợp Chủ ngữ – Động từ',
            prompt: 'The news about the exam _____ really encouraging.',
            options: ['are', 'is', 'were', 'am'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "news" có chữ "s" cuối nhưng là danh từ KHÔNG đếm được số ít, không đi với "are".',
              'Đúng: "The news" luôn chia động từ số ít ("is").',
              'Sai: "were" là số nhiều quá khứ, sai về số ít.',
              'Sai: "am" chỉ dùng với "I".'
            ],
            ruleSummary: 'Một số danh từ có đuôi -s nhưng luôn là số ít: news, mathematics, physics, economics.',
            ieltsTip: 'Đừng để đuôi "-s" của "news" hay "economics" đánh lừa bạn trong phần thi Reading & Writing.'
          },
          {
            id: 't1-q4',
            category: 'grammar',
            topic: 'Quá khứ đơn',
            prompt: 'Did you _____ the vocabulary notes I sent you last night?',
            options: ['readed', 'reads', 'read', 'reading'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "read" là động từ bất quy tắc, không thêm "-ed" thành "readed".',
              'Sai: Không chia "-s" sau trợ động từ "Did".',
              'Đúng: Sau "Did + S" luôn là động từ nguyên thể "read" (/riːd/).',
              'Sai: "Did" không đi với V-ing.'
            ],
            ruleSummary: 'Câu hỏi quá khứ đơn: Did + S + V(nguyên thể)? (read – read /red/ – read /red/).',
            ieltsTip: 'Lưu ý phát âm quá khứ của "read" đọc là /red/ (giống màu đỏ).'
          },
          {
            id: 't1-q5',
            category: 'grammar',
            topic: 'Hiện tại đơn vs tiếp diễn',
            prompt: 'Right now, Nam _____ his mistakes in the notebook.',
            options: ['reviews', 'is reviewing', 'reviewed', 'review'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "reviews" diễn tả thói quen lặp lại, không hợp với dấu hiệu "Right now" (ngay lúc này).',
              'Đúng: "Right now" → hành động đang diễn ra tại thời điểm nói → chia HTTD "is reviewing".',
              'Sai: "reviewed" là thì quá khứ, trái với "Right now".',
              'Sai: Vừa sai thì vừa sai hòa hợp chủ ngữ số ít "Nam".'
            ],
            ruleSummary: 'Dấu hiệu "Right now / At the moment / Look!" → S + am/is/are + V-ing.',
            ieltsTip: 'Dùng thì linh hoạt đúng ngữ cảnh ngay từ đầu giúp tạo nền phản xạ chuẩn cho Speaking.'
          },
          {
            id: 't1-q6',
            category: 'grammar',
            topic: 'Từ loại Adj vs Adv',
            prompt: 'He solved the problem _____ and explained it to the class.',
            options: ['quick', 'quicker', 'quickly', 'quickness'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "quick" là tính từ, không đứng sau bổ nghĩa trực tiếp cho động từ thường "solved".',
              'Sai: "quicker" là tính từ so sánh hơn, ở đây không có đối tượng so sánh (than).',
              'Đúng: "quickly" là trạng từ bổ nghĩa cho động từ "solved" (giải quyết một cách nhanh chóng).',
              'Sai: "quickness" là danh từ, sai vị trí ngữ pháp.'
            ],
            ruleSummary: 'Động từ thường + Trạng từ (-ly) để trả lời câu hỏi "như thế nào?".',
            ieltsTip: 'Trong IELTS Writing, trạng từ như "significantly, gradually, sharply" rất cần thiết để miêu tả biểu đồ.'
          },
          {
            id: 't1-q7',
            category: 'vocab',
            topic: 'Nghĩa & Collocation cơ bản',
            prompt: 'It is important to _____ a good daily learning habit.',
            options: ['build', 'tell', 'listen', 'wait'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: "build a habit" (hoặc develop/form a habit) là collocation tự nhiên nghĩa là xây dựng thói quen.',
              'Sai: "tell a habit" không có nghĩa trong tiếng Anh.',
              'Sai: "listen" phải đi với "to" và không kết hợp với "habit".',
              'Sai: "wait a habit" sai nghĩa và thiếu giới từ "for".'
            ],
            ruleSummary: 'Collocations với habit: build / form / develop / break a habit.',
            ieltsTip: 'Ở Band 8.0, bạn có thể nâng cấp thành "cultivate a consistent study routine".'
          },
          {
            id: 't1-q8',
            category: 'vocab',
            topic: 'Từ vựng học tập',
            prompt: 'Don\'t ignore your quiz errors; you can learn a lot from your _____.',
            options: ['schedules', 'mistakes', 'universities', 'habits'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "schedules" nghĩa là lịch trình, không khớp với vế "ignore your quiz errors" (bỏ qua lỗi sai).',
              'Đúng: "mistakes" (những lỗi sai) lặp lại ý từ "quiz errors" và tạo collocation chuẩn "learn from your mistakes".',
              'Sai: "universities" nghĩa là các trường đại học, hoàn toàn sai ngữ cảnh.',
              'Sai: "habits" là thói quen, không đồng nghĩa với "errors" trong câu này.'
            ],
            ruleSummary: 'Error / mistake: lỗi sai. Học cách paraphrase (đổi từ đồng nghĩa) giúp đọc hiểu rất nhanh.',
            ieltsTip: 'Paraphrasing là kỹ năng sống còn trong cả 4 kỹ năng IELTS (đặc biệt Reading & Writing).'
          }
        ]
      }
    },
    {
      id: 2,
      code: 'GĐ 2',
      title: 'Nền tảng Giao tiếp & Tiền IELTS',
      bandRange: 'Band 3.5 – 5.0',
      cefr: 'A2 – B1',
      description: 'Làm chủ Hiện tại hoàn thành vs Quá khứ đơn, cách diễn đạt tương lai, động từ khuyết thiếu, so sánh và giới từ học thuật cốt lõi.',
      chapters: [
        {
          id: 'ch-2-1',
          stageId: 2,
          code: 'Chương 2.1',
          title: 'Hiện tại hoàn thành vs Quá khứ đơn & Tương lai',
          estimatedMins: 30,
          grammar: {
            overview: 'Đây là điểm ngữ pháp phân hóa rõ nhất giữa mất gốc và trung cấp: phân biệt hành động "đã xong trong quá khứ có mốc thời gian" (Past Simple) với hành động "vẫn còn liên hệ/kéo dài đến hiện tại" (Present Perfect).',
            sections: [
              {
                title: '1. Present Perfect (Hiện tại hoàn thành) vs Past Simple (Quá khứ đơn)',
                formula: 'HTHT: S + have/has + V3/ed  [since, for, already, yet, ever, recently]   |   QKĐ: S + V2/ed  [yesterday, in 2022, ago]',
                explanation: 'Dùng HTHT khi KHÔNG nêu rõ mốc thời gian cụ thể, hoặc khi hành động bắt đầu trong quá khứ và còn kéo dài tới bây giờ. Dùng QKĐ khi CÓ mốc thời gian đã đóng kín (last year, in 2019, yesterday).',
                examples: [
                  { en: 'I have studied English for three months.', vi: 'Tôi đã học tiếng Anh được 3 tháng (và vẫn đang học).' },
                  { en: 'I started studying English three months ago.', vi: 'Tôi bắt đầu học tiếng Anh cách đây 3 tháng (mốc thời gian đã đóng kín).' }
                ]
              },
              {
                title: '2. For vs Since',
                formula: 'for + KHOẢNG thời gian (for 2 years, for a long time)   |   since + MỐC thời gian (since 2023, since Monday)',
                explanation: 'Mẹo nhớ siêu dễ: "for" trả lời câu hỏi "bao lâu?" (đếm được độ dài), "since" trả lời "từ khi nào?" (điểm bắt đầu trên dòng thời gian).',
                examples: [
                  { en: 'She has worked here since 2021.', vi: 'Cô ấy đã làm việc ở đây từ năm 2021.' },
                  { en: 'She has worked here for five years.', vi: 'Cô ấy đã làm việc ở đây được năm năm.' }
                ]
              },
              {
                title: '3. Will vs Be going to',
                formula: 'will + V: quyết định tức thì / dự đoán chung   |   am/is/are + going to + V: kế hoạch đã có sẵn / dấu hiệu rõ trước mắt',
                explanation: 'Khi ai đó gõ cửa và bạn nói "I\'ll get it!" → quyết định ngay lúc nói (will). Khi bạn đã đặt vé máy bay và chuẩn bị đi → "I am going to fly to Tokyo."',
                examples: [
                  { en: 'Look at those dark clouds! It is going to rain.', vi: 'Nhìn những đám mây đen kia! Trời sắp mưa rồi. (Có bằng chứng rõ ràng)' },
                  { en: 'I think technology will change education greatly.', vi: 'Tôi nghĩ công nghệ sẽ thay đổi giáo dục rất nhiều. (Dự đoán cá nhân)' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "I have visited Paris last year." → Đúng: "I visited Paris last year." (Có mốc "last year" tuyệt đối không dùng HTHT).',
              'Sai: "I live in Hanoi since 2020." → Đúng: "I have lived in Hanoi since 2020." (Hành động từ quá khứ kéo dài đến nay phải dùng HTHT).',
              'Sai: "I have known him since 5 years." → Đúng: "I have known him for 5 years." ("5 years" là khoảng thời gian).'
            ]
          },
          vocab: [
            { word: 'experience', ipa: '/ɪkˈspɪə.ri.əns/', pos: 'n', meaning: 'kinh nghiệm (U) / trải nghiệm (C)', example: 'I have some experience in marketing.', exampleVi: 'Tôi có một ít kinh nghiệm trong lĩnh vực marketing.', band8Upgrade: 'hands-on expertise', collocations: ['practical experience', 'gain experience'] },
            { word: 'recently', ipa: '/ˈriː.sənt.li/', pos: 'adv', meaning: 'gần đây (dấu hiệu HTHT)', example: 'Have you read any good books recently?', exampleVi: 'Gần đây bạn có đọc quyển sách nào hay không?', band8Upgrade: 'in recent years', collocations: ['recently published', 'more recently'] },
            { word: 'plan', ipa: '/plæn/', pos: 'v / n', meaning: 'lên kế hoạch / kế hoạch', example: 'We are planning to take IELTS next spring.', exampleVi: 'Chúng tôi đang lên kế hoạch thi IELTS mùa xuân tới.', band8Upgrade: 'intend / devise a strategy', collocations: ['long-term plan', 'make a plan'] },
            { word: 'decision', ipa: '/dɪˈsɪʒ.ən/', pos: 'n', meaning: 'quyết định', example: 'Moving abroad was a difficult decision.', exampleVi: 'Chuyển ra nước ngoài là một quyết định khó khăn.', band8Upgrade: 'determination / resolve', collocations: ['make a decision', 'crucial decision'] },
            { word: 'achieve', ipa: '/əˈtʃiːv/', pos: 'v', meaning: 'đạt được', example: 'Consistency helps you achieve high scores.', exampleVi: 'Sự kiên trì giúp bạn đạt được điểm cao.', band8Upgrade: 'attain / accomplish', collocations: ['achieve a target', 'achieve success'] },
            { word: 'challenge', ipa: '/ˈtʃæl.ɪndʒ/', pos: 'n', meaning: 'thử thách', example: 'Vocabulary retention is a common challenge.', exampleVi: 'Ghi nhớ từ vựng là một thử thách phổ biến.', band8Upgrade: 'hurdle / obstacle', collocations: ['face a challenge', 'overcome a challenge'] },
            { word: 'environment', ipa: '/ɪnˈvaɪ.rən.mənt/', pos: 'n', meaning: 'môi trường', example: 'We must protect the local environment.', exampleVi: 'Chúng ta phải bảo vệ môi trường địa phương.', band8Upgrade: 'ecosystem / surroundings', collocations: ['natural environment', 'learning environment'] },
            { word: 'increase', ipa: '/ɪnˈkriːs/', pos: 'v / n', meaning: 'tăng lên / sự gia tăng', example: 'Online learning has increased sharply.', exampleVi: 'Việc học trực tuyến đã tăng mạnh.', band8Upgrade: 'surge / escalate', collocations: ['sharp increase', 'increase significantly'] }
          ],
          quiz: [
            {
              id: 'q-2-1-1',
              category: 'grammar',
              topic: 'Hiện tại hoàn thành vs Quá khứ đơn',
              prompt: 'She _____ in Ho Chi Minh City in 2021, and she still lives there now.',
              options: ['has moved', 'moved', 'moves', 'is moving'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Có mốc thời gian cụ thể đã kết thúc trong quá khứ ("in 2021") nên KHÔNG ĐƯỢC dùng thì Hiện tại hoàn thành ("has moved").',
                'Đúng: Hành động "chuyển đến" xảy ra và hoàn tất tại mốc "in 2021" → chia Quá khứ đơn "moved". (Vế sau "lives" mới nói tình trạng hiện tại).',
                'Sai: Không dùng Hiện tại đơn cho sự kiện đã xảy ra năm 2021.',
                'Sai: Không dùng Hiện tại tiếp diễn cho mốc năm 2021.'
              ],
              ruleSummary: 'Có mốc thời gian cụ thể đã qua (yesterday, last week, in 2021, ago) → luôn chia Quá khứ đơn.',
              ieltsTip: 'Đây là bẫy ngữ pháp cực kỳ hay xuất hiện trong IELTS Speaking Part 1 ("When did you start...?").'
            },
            {
              id: 'q-2-1-2',
              category: 'grammar',
              topic: 'For vs Since',
              prompt: 'They have practiced IELTS together _____ last September.',
              options: ['for', 'during', 'since', 'ago'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "for" phải đi với khoảng thời gian (for 6 months, for two years). "last September" là một mốc thời điểm.',
                'Sai: "during" thường đi với cụm danh từ sự kiện (during the summer), không đi kèm thì HTHT chỉ điểm bắt đầu.',
                'Đúng: "last September" là mốc thời gian bắt đầu → dùng "since" với thì Hiện tại hoàn thành.',
                'Sai: "ago" đứng sau khoảng thời gian (two months ago) và chỉ dùng với Quá khứ đơn.'
              ],
              ruleSummary: 'Since + mốc thời gian bắt đầu. For + tổng độ dài khoảng thời gian.',
              ieltsTip: 'Nắm chắc "have + V3 + since/for" giúp mở rộng cấu trúc ngữ pháp trong Speaking Part 1.'
            },
            {
              id: 'q-2-1-3',
              category: 'grammar',
              topic: 'Will vs Be going to',
              prompt: 'Look at how fast the traffic is stopping! Those cars _____ collide.',
              options: ['will', 'are going to', 'go to', 'were'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "will" dùng cho phỏng đoán chủ quan không có bằng chứng ngay trước mắt. Ở đây câu có dấu hiệu trực quan "Look at...".',
                'Đúng: Có bằng chứng rõ ràng đang xảy ra trước mắt (xe đang phanh gấp) → dùng "be going to".',
                'Sai: Thiếu động từ To Be ("are") trong cấu trúc "be going to".',
                'Sai: Ngữ cảnh hiện tại ("Look!"), không dùng quá khứ "were".'
              ],
              ruleSummary: 'Dự đoán có bằng chứng trực quan ngay hiện tại → S + am/is/are + going to + V.',
              ieltsTip: 'Phân biệt sắc thái "will" và "be going to" giúp câu nói trong Speaking tự nhiên như người bản xứ.'
            },
            {
              id: 'q-2-1-4',
              category: 'vocab',
              topic: 'Collocation',
              prompt: 'It took her months to _____ the challenge of listening to fast accents.',
              options: ['make', 'do', 'overcome', 'spend'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Không nói "make a challenge" để mang nghĩa vượt qua thử thách.',
                'Sai: "do a challenge" chỉ mang nghĩa tham gia thử thách vui trên mạng, không mang nghĩa học thuật "vượt qua".',
                'Đúng: "overcome a challenge" (vượt qua thử thách) là collocation chuẩn học thuật Band 7.0+.',
                'Sai: "spend" đi với thời gian/tiền bạc (spend time/money), không đi với "challenge".'
              ],
              ruleSummary: 'Collocations với challenge: face / confront / overcome / rise to a challenge.',
              ieltsTip: 'Thay "solve this problem" bằng "overcome this challenge/hurdle" để tăng điểm Lexical Resource.'
            },
            {
              id: 'q-2-1-5',
              category: 'grammar',
              topic: 'Present Perfect với already / yet',
              prompt: 'I haven\'t finished writing my essay _____.',
              options: ['already', 'yet', 'since', 'ever'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "already" dùng trong câu khẳng định ("I have already finished"), không đứng cuối câu phủ định kiểu này.',
                'Đúng: "yet" đứng cuối câu phủ định hoặc nghi vấn thì Hiện tại hoàn thành (nghĩa là "chưa / vẫn chưa").',
                'Sai: "since" phải đi kèm mốc thời gian ở sau, không đứng cuối câu.',
                'Sai: "ever" dùng trong câu hỏi kinh nghiệm ("Have you ever...?") hoặc so sánh nhất.'
              ],
              ruleSummary: 'Yet → cuối câu phủ định/nghi vấn HTHT. Already → câu khẳng định (giữa have và V3 hoặc cuối câu).',
              ieltsTip: 'Cụm "has yet to + V" là phiên bản học thuật Band 8.0 thay cho "hasn\'t + V3 yet".'
            }
          ]
        },
        {
          id: 'ch-2-2',
          stageId: 2,
          code: 'Chương 2.2',
          title: 'Động từ khuyết thiếu, So sánh & Giới từ học thuật',
          estimatedMins: 30,
          grammar: {
            overview: 'Động từ khuyết thiếu (can, could, should, must, have to, might) là công cụ không thể thiếu để đưa ra lời khuyên, giải pháp trong IELTS Writing Task 2; còn câu so sánh là xương sống của Writing Task 1.',
            sections: [
              {
                title: '1. Modal Verbs: mustn\'t vs don\'t have to',
                formula: 'S + modal (can/could/should/must/might) + V(nguyên thể không "to")',
                explanation: '"mustn\'t" = CẤM tuyệt đối (không được phép). "don\'t have to" = KHÔNG CẦN THIẾT (tùy chọn). Người học Việt rất hay nhầm hai cụm này!',
                examples: [
                  { en: 'You mustn\'t use your phone during the exam.', vi: 'Bạn KHÔNG ĐƯỢC PHÉP dùng điện thoại trong giờ thi. (Cấm)' },
                  { en: 'You don\'t have to buy that book; it is free online.', vi: 'Bạn KHÔNG CẦN phải mua sách đó; trên mạng miễn phí. (Không bắt buộc)' }
                ]
              },
              {
                title: '2. Câu so sánh hơn & So sánh nhất',
                formula: 'Tính từ ngắn (1 âm tiết): adj-er than / the adj-est   |   Tính từ dài (2+ âm tiết): more adj than / the most adj',
                explanation: 'Ngoại lệ bất quy tắc: good → better → the best; bad → worse → the worst; far → farther/further → the farthest/furthest. Tuyệt đối KHÔNG viết "more better" hay "more easier".',
                examples: [
                  { en: 'Electric cars are much quieter than petrol cars.', vi: 'Xe điện êm hơn nhiều so với xe xăng.' },
                  { en: 'This is the most effective method I have tried.', vi: 'Đây là phương pháp hiệu quả nhất tôi từng thử.' }
                ]
              },
              {
                title: '3. Giới từ in / on / at & Giới từ phụ thuộc',
                formula: 'in (tháng/năm/thế kỷ)  |  on (thứ/ngày cụ thể)  |  at (giờ chính xác/địa điểm hẹp)',
                explanation: 'Học kèm giới từ bắt buộc: interested IN, good AT, depend ON, focus ON, responsible FOR, proud OF, lead TO.',
                examples: [
                  { en: 'The success of this plan depends on daily effort.', vi: 'Thành công của kế hoạch này phụ thuộc vào nỗ lực hằng ngày.' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "She should to study harder." → Đúng: "She should study harder." (Sau modal verb không có "to").',
              'Sai: "It is more cheaper online." → Đúng: "It is much cheaper online." (Không lặp "more" với "-er").',
              'Sai: "It depends of the weather." → Đúng: "It depends on the weather." (depend luôn đi với "on").'
            ]
          },
          vocab: [
            { word: 'effective', ipa: '/ɪˈfek.tɪv/', pos: 'adj', meaning: 'hiệu quả (tạo ra kết quả tốt)', example: 'Active recall is an effective method.', exampleVi: 'Gợi nhớ chủ động là một phương pháp hiệu quả.', band8Upgrade: 'efficacious / potent', collocations: ['highly effective', 'effective solution'] },
            { word: 'depend', ipa: '/dɪˈpend/', pos: 'v', meaning: 'phụ thuộc (đi với on)', example: 'Your score depends on consistency.', exampleVi: 'Điểm số của bạn phụ thuộc vào sự đều đặn.', band8Upgrade: 'hinge on / be contingent upon', collocations: ['depend on', 'heavily depend on'] },
            { word: 'solution', ipa: '/səˈluː.ʃən/', pos: 'n', meaning: 'giải pháp (đi với to)', example: 'We need a long-term solution to traffic jams.', exampleVi: 'Chúng ta cần giải pháp lâu dài cho ùn tắc giao thông.', band8Upgrade: 'remedy / viable measure', collocations: ['solution to', 'practical solution'] },
            { word: 'convenient', ipa: '/kənˈviː.ni.ənt/', pos: 'adj', meaning: 'tiện lợi (không chỉ người!)', example: 'Online banking is convenient for busy people.', exampleVi: 'Ngân hàng trực tuyến tiện lợi cho người bận rộn.', band8Upgrade: 'accessible / user-friendly', collocations: ['convenient location', 'extremely convenient'] },
            { word: 'responsible', ipa: '/rɪˈspɒn.sə.bəl/', pos: 'adj', meaning: 'chịu trách nhiệm (for)', example: 'Parents are responsible for guiding children.', exampleVi: 'Cha mẹ có trách nhiệm hướng dẫn con cái.', band8Upgrade: 'accountable for', collocations: ['responsible for', 'socially responsible'] },
            { word: 'afford', ipa: '/əˈfɔːd/', pos: 'v', meaning: 'đủ khả năng chi trả', example: 'Many students cannot afford private tutors.', exampleVi: 'Nhiều sinh viên không đủ khả năng thuê gia sư riêng.', band8Upgrade: 'bear the cost of', collocations: ['can afford to', 'affordable housing'] },
            { word: 'reduce', ipa: '/rɪˈdjuːs/', pos: 'v', meaning: 'làm giảm bớt', example: 'Public transport helps reduce air pollution.', exampleVi: 'Giao thông công cộng giúp giảm ô nhiễm không khí.', band8Upgrade: 'curb / mitigate / alleviate', collocations: ['reduce emissions', 'reduce stress'] },
            { word: 'significant', ipa: '/sɪɡˈnɪf.ɪ.kənt/', pos: 'adj', meaning: 'đáng kể, quan trọng', example: 'There was a significant rise in sales.', exampleVi: 'Đã có một sự gia tăng đáng kể trong doanh số.', band8Upgrade: 'substantial / marked', collocations: ['significant impact', 'significant improvement'] }
          ],
          quiz: [
            {
              id: 'q-2-2-1',
              category: 'grammar',
              topic: 'mustn\'t vs don\'t have to',
              prompt: 'Entry to the museum is free on Sundays, so you _____ pay for a ticket.',
              options: ['mustn\'t', 'don\'t have to', 'can\'t', 'shouldn\'t'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "mustn\'t" nghĩa là bị CẤM làm gì đó (ví dụ: không được hút thuốc). Ở đây bảo tàng miễn phí nên không phải là cấm trả tiền.',
                'Đúng: "don\'t have to" diễn tả việc KHÔNG CẦN THIẾT / không bắt buộc.',
                'Sai: "can\'t" nghĩa là không thể / không được phép.',
                'Sai: "shouldn\'t" nghĩa là không nên (lời khuyên đạo đức/hợp lý), không diễn tả chính xác nghĩa "không bắt buộc".'
              ],
              ruleSummary: 'mustn\'t = cấm. don\'t have to = không cần thiết phải làm.',
              ieltsTip: 'Sử dụng chính xác sắc thái modal verbs giúp câu trả lời IELTS Writing Task 2 rõ lập luận và tránh gay gắt quá mức.'
            },
            {
              id: 'q-2-2-2',
              category: 'grammar',
              topic: 'So sánh hơn',
              prompt: 'Studying alone in a quiet room is _____ than studying in a noisy café.',
              options: ['more easier', 'more effective', 'most effective', 'effective'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Lỗi so sánh kép! "easy" là tính từ ngắn nên dạng đúng là "easier", tuyệt đối không viết "more easier".',
                'Đúng: "effective" là tính từ dài (3 âm tiết) nên so sánh hơn giữa 2 đối tượng phải dùng "more effective than".',
                'Sai: "most effective" là so sánh nhất (dùng cho từ 3 đối tượng trở lên, và thiếu "the").',
                'Sai: Thiếu cấu trúc so sánh hơn khi trong câu có từ "than".'
              ],
              ruleSummary: 'Không bao giờ ghép "more" với đuôi "-er" (sai: more cheaper, more better).',
              ieltsTip: 'Thêm trạng từ nhấn mạnh trước so sánh hơn (far/significantly more effective) giúp câu văn đạt Band 7.5+.'
            },
            {
              id: 'q-2-2-3',
              category: 'grammar',
              topic: 'Giới từ phụ thuộc',
              prompt: 'Whether you reach Band 8.0 largely depends _____ your daily consistency.',
              options: ['of', 'in', 'on', 'with'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Lỗi dịch trực tiếp từ tiếng Việt ("phụ thuộc vào/của"). "depend" không đi với "of".',
                'Sai: "depend in" không tồn tại trong tiếng Anh chuẩn.',
                'Đúng: Động từ "depend" bắt buộc đi kèm giới từ "on" (hoặc "upon" trong văn phong trang trọng).',
                'Sai: "depend with" là sai cấu trúc.'
              ],
              ruleSummary: 'depend ON, focus ON, rely ON, concentrate ON, result IN, lead TO.',
              ieltsTip: 'Ở Band 8.0, thay "depend on" bằng "hinge upon" hoặc "be contingent upon".'
            },
            {
              id: 'q-2-2-4',
              category: 'vocab',
              topic: 'Từ vựng dễ nhầm (solution to)',
              prompt: 'Governments must invest in green energy as a long-term _____ to climate change.',
              options: ['problem', 'reason', 'solution', 'result'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Năng lượng xanh không phải là "vấn đề" (problem) của biến đổi khí hậu.',
                'Sai: "reason" (lý do) đi với "for", không phải giải pháp cho vấn đề.',
                'Đúng: "solution to" (giải pháp cho) khớp hoàn toàn cả về nghĩa lẫn giới từ "to".',
                'Sai: "result" là kết quả, đi với "of".'
              ],
              ruleSummary: 'a solution TO a problem | a reason FOR something | the result OF something.',
              ieltsTip: 'Lưu ý người Việt cực hay sai thành "solution for a problem" — hãy dùng "solution TO a problem".'
            },
            {
              id: 'q-2-2-5',
              category: 'grammar',
              topic: 'Giới từ thời gian',
              prompt: 'The IELTS test starts _____ 9:00 a.m. _____ Saturday morning.',
              options: ['in / on', 'at / on', 'at / in', 'on / at'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "in" không dùng cho giờ cụ thể (9:00 a.m.).',
                'Đúng: Giờ chính xác dùng "at" (at 9:00 a.m.), ngày/buổi của ngày cụ thể dùng "on" (on Saturday morning).',
                'Sai: "in Saturday morning" sai vì đã kèm thứ cụ thể trong tuần nên bắt buộc dùng "on".',
                'Sai: Bị đảo ngược hai giới từ giữa giờ và thứ.'
              ],
              ruleSummary: 'at + giờ cụ thể | on + thứ / ngày / buổi của thứ cụ thể | in + tháng / năm / buổi chung (in the morning).',
              ieltsTip: 'Nghe thật kỹ các giới từ at/on/in trong IELTS Listening Section 1 để không ghi sai lịch hẹn.'
            }
          ]
        }
      ],
      checkpointTest: {
        id: 'test-stage-2',
        stageId: 2,
        title: 'Kiểm tra Giai đoạn 2: Nền tảng Tiền IELTS (Band 3.5 → 5.0)',
        description: '8 câu tổng hợp Hiện tại hoàn thành vs Quá khứ đơn, for/since, modal verbs, so sánh và giới từ.',
        passScore: 75,
        timeLimitMins: 10,
        questions: [
          {
            id: 't2-q1',
            category: 'grammar',
            topic: 'HTHT vs QKĐ',
            prompt: 'I _____ that documentary twice, and I still remember every detail.',
            options: ['saw', 'have seen', 'am seeing', 'see'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không có mốc thời gian cụ thể đã đóng trong quá khứ; câu nhấn mạnh trải nghiệm tích lũy đến hiện tại ("twice" + "still remember").',
              'Đúng: Dùng Hiện tại hoàn thành "have seen" để nói số lần trải nghiệm tính đến hiện tại.',
              'Sai: "see" mang nghĩa xem trải nghiệm không chia HTTD trong câu này.',
              'Sai: "see" (HTĐ) không hợp với ngữ cảnh đã xem 2 lần rồi.'
            ],
            ruleSummary: 'Nói số lần trải nghiệm tính đến bây giờ (once, twice, three times) → dùng HTHT.',
            ieltsTip: 'Cấu trúc "This is the first time I have + V3" là công thức ăn điểm rất dễ dùng trong Speaking.'
          },
          {
            id: 't2-q2',
            category: 'grammar',
            topic: 'For vs Since',
            prompt: 'We have lived in this neighborhood _____ over ten years.',
            options: ['since', 'from', 'for', 'during'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "over ten years" là khoảng thời gian, không phải mốc thời điểm.',
              'Sai: "from" không dùng thay cho "for" trong thì Hiện tại hoàn thành.',
              'Đúng: "for + khoảng thời gian" (hơn mười năm) đi với Hiện tại hoàn thành.',
              'Sai: "during" chỉ đi với danh từ sự kiện, không đi với số lượng năm để chỉ kéo dài tới hiện tại.'
            ],
            ruleSummary: 'for + độ dài thời gian | since + điểm bắt đầu.',
            ieltsTip: 'Chú ý phân biệt nhanh: "for 10 years" vs "since 2016".'
          },
          {
            id: 't2-q3',
            category: 'grammar',
            topic: 'Modal Verbs',
            prompt: 'You _____ bring your own dictionary; the exam center provides everything.',
            options: ['mustn\'t', 'needn\'t', 'should', 'must'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "mustn\'t" mang nghĩa nghiêm cấm, không hợp với ý trung tâm cung cấp sẵn.',
              'Đúng: "needn\'t" (tương đương don\'t have to) nghĩa là không cần thiết phải mang.',
              'Sai: "should" mang nghĩa khuyên nên mang theo — ngược nghĩa câu sau.',
              'Sai: "must" nghĩa là bắt buộc mang theo — trái ngược hoàn toàn.'
            ],
            ruleSummary: 'needn\'t + V = don\'t have to + V (không cần thiết).',
            ieltsTip: 'Thay "don\'t have to" bằng "needn\'t" hoặc "are under no obligation to" ở Band cao hơn.'
          },
          {
            id: 't2-q4',
            category: 'grammar',
            topic: 'So sánh kép (sai)',
            prompt: 'Public transit is becoming _____ than private cars in crowded cities.',
            options: ['more cheaper', 'convenienter', 'more convenient', 'most convenient'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Lỗi so sánh kép "more cheaper".',
              'Sai: "convenient" là tính từ dài 3 âm tiết nên không được thêm đuôi "-er".',
              'Đúng: Tính từ dài "convenient" so sánh hơn dùng "more convenient than".',
              'Sai: Có "than" nên phải dùng so sánh hơn, không dùng so sánh nhất.'
            ],
            ruleSummary: 'Tính từ 3+ âm tiết luôn dùng more / the most.',
            ieltsTip: 'Đừng bao giờ viết "convenienter" hoặc "expensiver".'
          },
          {
            id: 't2-q5',
            category: 'grammar',
            topic: 'Sau Modal Verb',
            prompt: 'Students should _____ vocabulary in context instead of isolated lists.',
            options: ['to learn', 'learning', 'learn', 'learned'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Sau modal verb "should" không có "to" (khác với "ought to").',
              'Sai: Không dùng V-ing trực tiếp sau "should".',
              'Đúng: S + should + V(nguyên thể không "to").',
              'Sai: Không chia quá khứ trực tiếp sau "should".'
            ],
            ruleSummary: 'can / could / should / must / might / may + V(nguyên thể).',
            ieltsTip: 'Nâng cấp "should" thành "ought to" hoặc "would benefit from + V-ing" trong bài Writing.'
          },
          {
            id: 't2-q6',
            category: 'vocab',
            topic: 'Giới từ với danh từ',
            prompt: 'We urgently need an effective solution _____ urban traffic congestion.',
            options: ['for', 'to', 'with', 'about'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Tiếng Việt nói "giải pháp cho" nên hay nhầm "for", nhưng chuẩn học thuật tiếng Anh dùng "solution to".',
              'Đúng: "solution to + vấn đề" là giới từ chuẩn xác.',
              'Sai: Không dùng "solution with".',
              'Sai: Không dùng "solution about".'
            ],
            ruleSummary: 'solution TO / answer TO / approach TO / key TO.',
            ieltsTip: 'Tất cả từ solution, key, answer, barrier đều đi với giới từ TO trong IELTS Writing.'
          },
          {
            id: 't2-q7',
            category: 'grammar',
            topic: 'Be going to vs Will',
            prompt: 'I have already bought the textbook because I _____ start my study plan tonight.',
            options: ['am going to', 'will', 'was going to', 'started'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: Hành động đã có kế hoạch chuẩn bị trước ("already bought the textbook") → dùng "am going to".',
              'Sai: "will" dùng cho quyết định đột xuất ngay lúc nói, không phải dự định đã chuẩn bị sẵn.',
              'Sai: "was going to" mang nghĩa định làm trong quá khứ nhưng hủy/không làm nữa.',
              'Sai: Trạng từ "tonight" chỉ tương lai gần, không chia quá khứ đơn.'
            ],
            ruleSummary: 'Kế hoạch đã chuẩn bị trước → be going to. Quyết định tức thì → will.',
            ieltsTip: 'Ở Writing Task 1 biểu đồ dự đoán tương lai, dùng "is projected to / is forecast to" thay cho "will".'
          },
          {
            id: 't2-q8',
            category: 'vocab',
            topic: 'Từ vựng học thuật cơ bản',
            prompt: 'Using flashcards daily can _____ the time needed to memorize new words.',
            options: ['afford', 'reduce', 'depend', 'attend'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "afford" nghĩa là đủ khả năng chi trả, sai ngữ cảnh.',
              'Đúng: "reduce" nghĩa là giảm bớt (giảm thời gian cần thiết để thuộc từ mới).',
              'Sai: "depend" là nội động từ, cần giới từ "on" và sai nghĩa.',
              'Sai: "attend" là tham dự (lớp học/hội nghị), không đi với "time".'
            ],
            ruleSummary: 'reduce / cut down on / minimize: giảm bớt.',
            ieltsTip: 'Trong Band 8.0 Writing, có thể thay "reduce" bằng "curtail", "mitigate" (giảm nhẹ tác hại), hoặc "alleviate" (xoa dịu).'
          }
        ]
      }
    },
    {
      id: 3,
      code: 'GĐ 3',
      title: 'Bứt phá Trung cấp & Câu phức',
      bandRange: 'Band 5.0 – 6.5',
      cefr: 'B1 – B2',
      description: 'Bước nhảy vọt vào câu phức IELTS: Câu bị động, Câu điều kiện 0/1/2/3, Mệnh đề quan hệ, Từ nối học thuật và Gerunds vs Infinitives.',
      chapters: [
        {
          id: 'ch-3-1',
          stageId: 3,
          code: 'Chương 3.1',
          title: 'Câu bị động, Điều kiện (0/1/2/3) & Mệnh đề quan hệ',
          estimatedMins: 35,
          grammar: {
            overview: 'Để vượt ngưỡng Band 6.0, bạn không thể chỉ viết câu đơn ngắn. Câu bị động giúp văn phong khách quan (rất cần trong Writing Task 1 Process), câu điều kiện xây dựng lập luận giả định, và mệnh đề quan hệ nối câu mượt mà.',
            sections: [
              {
                title: '1. Câu bị động (Passive Voice)',
                formula: 'Chủ động: S + V + O   →   Bị động: S(mới) + be (chia thì) + V3/ed (+ by agent)',
                explanation: 'Lưu ý: Chỉ ngoại động từ (có tân ngữ) mới chuyển sang bị động được. Các động từ như happen, occur, rise, fall, exist, appear KHÔNG BAO GIỜ chia bị động.',
                examples: [
                  { en: 'The data is collected and analyzed every quarter.', vi: 'Dữ liệu được thu thập và phân tích mỗi quý.' },
                  { en: 'A sharp drop occurred in 2020. (KHÔNG viết "was occurred")', vi: 'Một sự sụt giảm mạnh đã xảy ra vào năm 2020.' }
                ]
              },
              {
                title: '2. Câu điều kiện loại 1, 2 và 3',
                formula: 'Loại 1 (có thật): If + HTĐ, will + V   |   Loại 2 (trái hiện tại): If + QKĐ (were), would + V   |   Loại 3 (trái quá khứ): If + had V3, would have V3',
                explanation: 'Trong điều kiện loại 2, dùng "were" cho mọi ngôi trong văn phong trang trọng (If I were / If the government were...).',
                examples: [
                  { en: 'If cities invested in cycling lanes, traffic would decrease.', vi: 'Nếu các thành phố đầu tư làn xe đạp, giao thông sẽ giảm. (Giả định hiện tại)' },
                  { en: 'If he had reviewed his notes, he would have passed.', vi: 'Nếu anh ấy đã ôn ghi chú, anh ấy đã đậu rồi. (Tiếc nuối quá khứ)' }
                ]
              },
              {
                title: '3. Mệnh đề quan hệ (who / which / that / whose / where)',
                formula: 'Xác định (không dấu phẩy): dùng who/which/that   |   Không xác định (có dấu phẩy): KHÔNG dùng "that"',
                explanation: '"whose" chỉ sở hữu (+ Danh từ). Sau dấu phẩy (mệnh đề bổ sung thông tin phụ hoặc thay thế cả mệnh đề trước) tuyệt đối KHÔNG được dùng "that".',
                examples: [
                  { en: 'The book which/that I borrowed is excellent.', vi: 'Quyển sách tôi mượn rất xuất sắc.' },
                  { en: 'She passed with Band 8.0, which delighted her family.', vi: 'Cô ấy đậu Band 8.0, điều này làm gia đình cô ấy rất vui.' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "The accident was happened last night." → Đúng: "The accident happened last night." (happen là nội động từ).',
              'Sai: "If I would have money, I would travel." → Đúng: "If I had money, I would travel." (Không dùng would trong mệnh đề If).',
              'Sai: "Tokyo, that is the capital of Japan, is huge." → Đúng: "Tokyo, which is the capital of Japan, is huge." (Không dùng "that" sau dấu phẩy).'
            ]
          },
          vocab: [
            { word: 'implement', ipa: '/ˈɪm.plɪ.ment/', pos: 'v', meaning: 'triển khai, thực thi', example: 'New policies will be implemented next month.', exampleVi: 'Các chính sách mới sẽ được triển khai tháng tới.', band8Upgrade: 'enforce / enact', collocations: ['implement a policy', 'implement changes'] },
            { word: 'occur', ipa: '/əˈkɜːr/', pos: 'v', meaning: 'xảy ra (không chia bị động!)', example: 'Errors often occur when learners rush.', exampleVi: 'Lỗi sai thường xảy ra khi người học làm vội.', band8Upgrade: 'transpire / arise', collocations: ['naturally occur', 'occur frequently'] },
            { word: 'consequence', ipa: '/ˈkɒn.sɪ.kwəns/', pos: 'n', meaning: 'hậu quả, hệ quả', example: 'Pollution leads to serious consequences.', exampleVi: 'Ô nhiễm dẫn đến những hậu quả nghiêm trọng.', band8Upgrade: 'ramification / repercussion', collocations: ['serious consequence', 'as a consequence'] },
            { word: 'sustainable', ipa: '/səˈsteɪ.nə.bəl/', pos: 'adj', meaning: 'bền vững', example: 'Cities need sustainable transport systems.', exampleVi: 'Các thành phố cần hệ thống giao thông bền vững.', band8Upgrade: 'ecologically viable', collocations: ['sustainable development', 'sustainable energy'] },
            { word: 'invest', ipa: '/ɪnˈvest/', pos: 'v', meaning: 'đầu tư (in)', example: 'The country invested heavily in education.', exampleVi: 'Đất nước đã đầu tư mạnh vào giáo dục.', band8Upgrade: 'allocate funds to', collocations: ['invest heavily in', 'invest time'] },
            { word: 'essential', ipa: '/ɪˈsen.ʃəl/', pos: 'adj', meaning: 'thiết yếu', example: 'Grammar accuracy is essential for Band 7+.', exampleVi: 'Độ chính xác ngữ pháp là thiết yếu cho Band 7+.', band8Upgrade: 'indispensable / imperative', collocations: ['essential skill', 'absolutely essential'] },
            { word: 'reliable', ipa: '/rɪˈlaɪ.ə.bəl/', pos: 'adj', meaning: 'đáng tin cậy', example: 'Always cite reliable academic sources.', exampleVi: 'Luôn trích dẫn nguồn học thuật đáng tin cậy.', band8Upgrade: 'credible / authoritative', collocations: ['reliable source', 'reliable data'] },
            { word: 'transform', ipa: '/trænsˈfɔːm/', pos: 'v', meaning: 'chuyển hóa, thay đổi hoàn toàn', example: 'AI has transformed how students practice.', exampleVi: 'AI đã thay đổi hoàn toàn cách học sinh luyện tập.', band8Upgrade: 'revolutionise / reshape', collocations: ['completely transform', 'transform society'] }
          ],
          quiz: [
            {
              id: 'q-3-1-1',
              category: 'grammar',
              topic: 'Câu bị động với nội động từ',
              prompt: 'According to the report, a sudden decline in sales _____ in 2023.',
              options: ['was occurred', 'occurred', 'was happened', 'is occurring'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "occur" là nội động từ (intransitive verb), KHÔNG BAO GIỜ có dạng bị động "was occurred".',
                'Đúng: Chủ ngữ "a sudden decline" tự xảy ra vào mốc 2023 → dùng chủ động Quá khứ đơn "occurred".',
                'Sai: "happen" cũng là nội động từ, không bao giờ chia bị động "was happened".',
                'Sai: Có mốc quá khứ cụ thể "in 2023" nên không dùng hiện tại tiếp diễn.'
              ],
              ruleSummary: 'Nội động từ không có dạng bị động: happen, occur, rise, fall, exist, appear, disappear.',
              ieltsTip: 'Viết "was increased" hoặc "was occurred" trong IELTS Writing Task 1 là lỗi rất nặng khiến bạn bị chặn ở Band 6.0.'
            },
            {
              id: 'q-3-1-2',
              category: 'grammar',
              topic: 'Câu điều kiện loại 3',
              prompt: 'If the team _____ the data earlier, they would have avoided the error.',
              options: ['checked', 'would check', 'had checked', 'have checked'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "checked" (QKĐ) đi với điều kiện loại 2 (would avoid), không khớp với "would have avoided".',
                'Sai: Tuyệt đối không dùng "would" trong mệnh đề bắt đầu bằng "If".',
                'Đúng: Mệnh đề chính là "would have avoided" → Câu điều kiện loại 3 (giả định trái quá khứ) → mệnh đề If dùng Quá khứ hoàn thành "had checked".',
                'Sai: Không dùng Hiện tại hoàn thành trong mệnh đề If của câu điều kiện loại 3.'
              ],
              ruleSummary: 'Điều kiện loại 3: If + S + had + V3/ed, S + would/could + have + V3/ed.',
              ieltsTip: 'Dùng điều kiện loại 3 khi bàn về lỗi lầm lịch sử hoặc bài học quá khứ trong Speaking Part 3.'
            },
            {
              id: 'q-3-1-3',
              category: 'grammar',
              topic: 'Mệnh đề quan hệ không xác định',
              prompt: 'Hanoi, _____ is the capital of Vietnam, has a rich cultural heritage.',
              options: ['that', 'which', 'where', 'whose'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: KHÔNG BAO GIỜ dùng "that" trong mệnh đề quan hệ không xác định (ngay sau dấu phẩy).',
                'Đúng: "Hanoi" là danh từ riêng chỉ sự vật/nơi chốn đóng vai trò làm CHỦ NGỮ của "is the capital" → dùng "which".',
                'Sai: "where" chỉ thay thế cho trạng ngữ chỉ nơi chốn (theo sau phải là S + V, không đứng ngay trước động từ "is").',
                'Sai: "whose" phải đứng trước một danh từ chỉ sở hữu (whose culture...).'
              ],
              ruleSummary: 'Sau dấu phẩy: KHÔNG dùng "that". Chọn "which" nếu thiếu chủ ngữ/tân ngữ, chọn "where" nếu đủ S + V phía sau.',
              ieltsTip: 'Mệnh đề quan hệ không xác định là công cụ cực dễ giúp bạn nâng độ đa dạng câu phức trong Writing Task 2.'
            },
            {
              id: 'q-3-1-4',
              category: 'grammar',
              topic: 'Bị động hiện tại hoàn thành',
              prompt: 'Several strict environmental regulations _____ by the council so far.',
              options: ['have implemented', 'have been implemented', 'were implemented', 'implemented'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Quy định (regulations) không thể tự thực thi — phải là bị động ("được thực thi").',
                'Đúng: Dấu hiệu "so far" (cho tới nay) → HTHT + nghĩa bị động → "have been implemented".',
                'Sai: Có dấu hiệu "so far" tính đến hiện tại nên không ưu tiên Quá khứ đơn.',
                'Sai: Vừa sai chủ động/bị động vừa sai thì.'
              ],
              ruleSummary: 'Bị động HTHT: S + have/has + been + V3/ed (rất hay gặp với "so far / recently").',
              ieltsTip: 'Sử dụng bị động đúng lúc làm bài viết học thuật khách quan, tránh lạm dụng đại từ "we / people".'
            },
            {
              id: 'q-3-1-5',
              category: 'vocab',
              topic: 'Từ vựng học thuật B2',
              prompt: 'Ignoring sleep before an exam can have serious _____ for memory retention.',
              options: ['policies', 'consequences', 'investments', 'heritage'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "policies" là chính sách, không khớp ngữ cảnh thiếu ngủ.',
                'Đúng: "have serious consequences for" là collocation chuẩn nghĩa là "gây hậu quả nghiêm trọng đối với".',
                'Sai: "investments" là các khoản đầu tư, sai nghĩa hoàn toàn.',
                'Sai: "heritage" là di sản văn hóa, sai ngữ cảnh.'
              ],
              ruleSummary: 'have serious consequences for / lead to adverse repercussions.',
              ieltsTip: 'Thay "bad effects" bằng "serious consequences" (B2) hoặc "detrimental repercussions" (C2/Band 8.5).'
            }
          ]
        },
        {
          id: 'ch-3-2',
          stageId: 3,
          code: 'Chương 3.2',
          title: 'Từ nối học thuật (Cohesive Devices) & Gerunds vs Infinitives',
          estimatedMins: 30,
          grammar: {
            overview: 'Rất nhiều thí sinh bị kẹt ở Band 5.5–6.0 vì dùng lẫn lộn "Although" với "Despite" (thêm cả "but" đằng sau!), hoặc không biết khi nào dùng V-ing hay to-V.',
            sections: [
              {
                title: '1. Nhóm tương phản: Although vs Despite / In spite of',
                formula: 'Although / Even though + MỆNH ĐỀ (S + V)   |   Despite / In spite of + DANH TỪ / V-ing',
                explanation: 'Quy tắc vàng: Không bao giờ dùng "but" trong cùng câu đã có "Although/Though"!',
                examples: [
                  { en: 'Although the test was tough, she stayed calm.', vi: 'Mặc dù bài thi khó, cô ấy vẫn bình tĩnh. (KHÔNG viết "...calm, but...")' },
                  { en: 'Despite the tough test, she stayed calm.', vi: 'Mặc dù bài thi khó (cụm danh từ), cô ấy vẫn bình tĩnh.' }
                ]
              },
              {
                title: '2. Nhóm nguyên nhân: Because vs Because of / Due to',
                formula: 'Because / Since / As + S + V   |   Because of / Due to / Owing to + N / V-ing',
                explanation: 'Trong Writing học thuật, dùng "due to / owing to the fact that + S+V" hoặc rút gọn thành cụm danh từ sẽ mượt hơn hẳn.',
                examples: [
                  { en: 'The flight was delayed due to severe weather.', vi: 'Chuyến bay bị hoãn do thời tiết xấu.' }
                ]
              },
              {
                title: '3. Gerund (V-ing) vs Infinitive (to + V)',
                formula: 'V-ing: enjoy, avoid, mind, suggest, finish, admit, look forward to   |   to-V: decide, afford, promise, fail, manage, refuse',
                explanation: 'Mọi giới từ (in, on, at, of, for, without, after, before) đều đi với V-ing! Lưu ý "to" trong "look forward to / be used to / be committed to" là GIỚI TỪ nên theo sau cũng là V-ing.',
                examples: [
                  { en: 'He avoids translating every word into Vietnamese.', vi: 'Anh ấy tránh dịch từng từ sang tiếng Việt.' },
                  { en: 'I am looking forward to receiving your feedback.', vi: 'Tôi mong chờ nhận được phản hồi của bạn. (to + V-ing!)' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "Although it rained, but we went out." → Đúng: "Although it rained, we went out." (Bỏ "but").',
              'Sai: "Despite of the cost, he bought it." → Đúng: "Despite the cost, he bought it." (Despite KHÔNG có "of").',
              'Sai: "I look forward to hear from you." → Đúng: "I look forward to hearing from you." (to là giới từ → V-ing).'
            ]
          },
          vocab: [
            { word: 'whereas', ipa: '/weərˈæz/', pos: 'conj', meaning: 'trong khi đó (tương phản 2 vế)', example: 'Urban areas are busy, whereas rural zones are calm.', exampleVi: 'Khu đô thị đông đúc, trong khi vùng nông thôn yên bình.', band8Upgrade: 'conversely / by contrast', collocations: ['whereas others argue'] },
            { word: 'avoid', ipa: '/əˈvɔɪd/', pos: 'v', meaning: 'tránh (+ V-ing)', example: 'Try to avoid repeating the same word.', exampleVi: 'Hãy cố gắng tránh lặp lại cùng một từ.', band8Upgrade: 'steer clear of / refrain from', collocations: ['avoid doing', 'avoid errors'] },
            { word: 'manage', ipa: '/ˈmæn.ɪdʒ/', pos: 'v', meaning: 'xoay xở làm được (+ to V)', example: 'She managed to complete all essays on time.', exampleVi: 'Cô ấy đã xoay xở hoàn thành mọi bài luận đúng hạn.', band8Upgrade: 'succeed in + V-ing', collocations: ['manage to V', 'time management'] },
            { word: 'committed', ipa: '/kəˈmɪt.ɪd/', pos: 'adj', meaning: 'tận tâm, cam kết (+ to V-ing)', example: 'He is committed to mastering English.', exampleVi: 'Anh ấy cam kết làm chủ tiếng Anh.', band8Upgrade: 'dedicated / steadfast', collocations: ['committed to V-ing', 'deeply committed'] },
            { word: 'perspective', ipa: '/pəˈspek.tɪv/', pos: 'n', meaning: 'góc nhìn, quan điểm', example: 'From an economic perspective, tourism creates jobs.', exampleVi: 'Từ góc độ kinh tế, du lịch tạo việc làm.', band8Upgrade: 'standpoint / vantage point', collocations: ['broad perspective', 'from this perspective'] },
            { word: 'furthermore', ipa: '/ˌfɜː.ðəˈmɔːr/', pos: 'adv', meaning: 'hơn nữa (thêm ý cùng chiều)', example: 'Furthermore, reading widens your vocabulary.', exampleVi: 'Hơn nữa, việc đọc mở rộng vốn từ của bạn.', band8Upgrade: 'moreover / in addition', collocations: ['Furthermore, ...'] },
            { word: 'approach', ipa: '/əˈprəʊtʃ/', pos: 'n / v', meaning: 'phương pháp tiếp cận (to)', example: 'This structured approach saves time.', exampleVi: 'Phương pháp tiếp cận bài bản này tiết kiệm thời gian.', band8Upgrade: 'methodology / framework', collocations: ['holistic approach', 'practical approach'] },
            { word: 'tend', ipa: '/tend/', pos: 'v', meaning: 'có xu hướng (+ to V)', example: 'Beginners tend to translate word for word.', exampleVi: 'Người mới học có xu hướng dịch từng chữ.', band8Upgrade: 'be inclined to / be prone to', collocations: ['tend to do', 'tend to overlook'] }
          ],
          quiz: [
            {
              id: 'q-3-2-1',
              category: 'grammar',
              topic: 'Although vs Despite',
              prompt: '_____ the heavy rain, hundreds of volunteers joined the clean-up event.',
              options: ['Although', 'Despite of', 'Despite', 'Even though'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "Although" phải đi với một mệnh đề đầy đủ (S + V). "the heavy rain" chỉ là cụm danh từ.',
                'Sai: Không tồn tại cụm "Despite of" trong tiếng Anh! Chỉ có "In spite of" hoặc "Despite" (không có of).',
                'Đúng: "Despite" đi trực tiếp với cụm danh từ "the heavy rain" không cần "of".',
                'Sai: "Even though" cũng đòi hỏi theo sau là mệnh đề (S + V).'
              ],
              ruleSummary: 'Despite / In spite of + Noun/V-ing. Although / Even though + S + V.',
              ieltsTip: 'Đừng bao giờ viết "Despite of" hay "Although ..., but ..." — giám khảo IELTS bắt lỗi này ngay lập tức.'
            },
            {
              id: 'q-3-2-2',
              category: 'grammar',
              topic: 'Gerund sau "to" là giới từ',
              prompt: 'She is deeply committed to _____ at least ten new words every day.',
              options: ['learn', 'learning', 'learned', 'have learned'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Dù có chữ "to", nhưng trong cụm "be committed to", "to" là GIỚI TỪ chứ không phải to-infinitive nên không dùng V nguyên thể.',
                'Đúng: Sau giới từ "to" trong các cụm "committed to / look forward to / object to / get used to" phải dùng V-ing.',
                'Sai: Quá khứ phân từ "learned" không hợp cấu trúc sau giới từ.',
                'Sai: Sai cấu trúc ngữ pháp.'
              ],
              ruleSummary: 'Các cụm "to" + V-ing hay thi nhất: look forward to, be used to, committed to, object to, contribute to.',
              ieltsTip: 'Viết "contribute to improving..." thay vì "contribute to improve..." là dấu hiệu chắc chắn của Band 7.0+.'
            },
            {
              id: 'q-3-2-3',
              category: 'grammar',
              topic: 'Động từ theo sau bởi V-ing',
              prompt: 'To speak naturally, you should avoid _____ every sentence from Vietnamese.',
              options: ['to translate', 'translate', 'translating', 'translated'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "avoid" không bao giờ đi với to-V.',
                'Sai: Không dùng động từ nguyên thể trực tiếp sau "avoid".',
                'Đúng: Nhóm động từ bắt buộc theo sau bởi V-ing gồm: avoid, enjoy, suggest, admit, deny, mind, finish.',
                'Sai: Không dùng V-ed sau "avoid".'
              ],
              ruleSummary: 'avoid / suggest / enjoy / mind / postpone / deny + V-ing.',
              ieltsTip: 'Đặc biệt chú ý "suggest + V-ing" (hoặc "suggest that S + (should) V"), tránh lỗi "suggest someone to do".'
            },
            {
              id: 'q-3-2-4',
              category: 'grammar',
              topic: 'Từ nối tương phản (whereas)',
              prompt: 'Private schools receive tuition fees, _____ public schools rely on state funding.',
              options: ['because', 'whereas', 'therefore', 'despite'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Hai vế diễn tả sự đối lập giữa trường tư và trường công, không phải quan hệ nguyên nhân.',
                'Đúng: "whereas" (trong khi đó) nối hai mệnh đề mang nghĩa tương phản rõ ràng trong 1 câu phức.',
                'Sai: "therefore" chỉ kết quả (hệ quả) và không nối trực tiếp sau dấu phẩy kiểu này (comma splice).',
                'Sai: "despite" phải đi với danh từ/V-ing, không đi với mệnh đề "public schools rely on...".'
              ],
              ruleSummary: 'whereas / while nối hai mệnh đề đối lập nhau trong cùng 1 câu.',
              ieltsTip: 'Rất hiệu quả khi so sánh số liệu đối lập trong IELTS Writing Task 1.'
            },
            {
              id: 'q-3-2-5',
              category: 'vocab',
              topic: 'Collocation học thuật',
              prompt: 'From an environmental _____, switching to solar energy is essential.',
              options: ['mistake', 'perspective', 'schedule', 'habit'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Không có cụm "from an environmental mistake".',
                'Đúng: "from an environmental perspective" (từ góc độ môi trường) là cụm học thuật cực chuẩn để mở đoạn thân bài Task 2.',
                'Sai: "schedule" là lịch trình, sai ngữ nghĩa.',
                'Sai: "habit" là thói quen, không hợp nghĩa.'
              ],
              ruleSummary: 'From an economic / environmental / social perspective = Xét từ góc độ...',
              ieltsTip: 'Dùng "From a [X] standpoint / perspective" giúp đoạn văn IELTS Task 2 có cấu trúc rõ ràng, mạch lạc.'
            }
          ]
        }
      ],
      checkpointTest: {
        id: 'test-stage-3',
        stageId: 3,
        title: 'Kiểm tra Giai đoạn 3: Bứt phá Trung cấp (Band 5.0 → 6.5)',
        description: '8 câu tổng hợp bị động, câu điều kiện, mệnh đề quan hệ, từ nối Although/Despite và V-ing/to-V.',
        passScore: 75,
        timeLimitMins: 12,
        questions: [
          {
            id: 't3-q1',
            category: 'grammar',
            topic: 'Nội động từ không bị động',
            prompt: 'A major economic crisis _____ in 2008 and affected millions of jobs.',
            options: ['was happened', 'was occurred', 'occurred', 'has occurred'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "happen" là nội động từ, tuyệt đối không chia bị động.',
              'Sai: "occur" là nội động từ, tuyệt đối không chia bị động.',
              'Đúng: Mốc quá khứ đóng kín "in 2008" + động từ chủ động "occurred".',
              'Sai: Có mốc năm "in 2008" nên không dùng Hiện tại hoàn thành.'
            ],
            ruleSummary: 'Không bao giờ dùng bị động cho happen, occur, rise, drop, fall, exist.',
            ieltsTip: 'Mẹo: Nếu động từ không có tân ngữ trực tiếp ở câu chủ động, nó không thể chuyển sang bị động.'
          },
          {
            id: 't3-q2',
            category: 'grammar',
            topic: 'Điều kiện loại 2',
            prompt: 'If I _____ more free time, I would read two English novels every month.',
            options: ['have', 'had', 'would have', 'had had'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "have" (HTĐ) thuộc điều kiện loại 1 (sẽ đi với "will read"), không khớp với "would read".',
              'Đúng: Giả định không có thật ở hiện tại (loại 2): If + QKĐ ("had"), would + V ("would read").',
              'Sai: Không đặt "would" trong mệnh đề If.',
              'Sai: "had had" thuộc loại 3 (đi với "would have read").'
            ],
            ruleSummary: 'Điều kiện loại 2: If + S + V2/ed (be → were), S + would/could + V.',
            ieltsTip: 'Dùng điều kiện loại 2 rất tự nhiên trong IELTS Speaking Part 3 khi bàn về tình huống giả định.'
          },
          {
            id: 't3-q3',
            category: 'grammar',
            topic: 'Mệnh đề quan hệ (whose)',
            prompt: 'Students _____ study routines are consistent tend to progress faster.',
            options: ['who', 'which', 'whose', 'whom'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "who" thay cho người làm chủ ngữ (phải theo sau bởi động từ), ở đây theo sau là danh từ "study routines".',
              'Sai: "which" không dùng cho người ("Students") và không chỉ sở hữu.',
              'Đúng: "whose + Danh từ" diễn tả mối quan hệ sở hữu ("lịch học của những sinh viên đó").',
              'Sai: "whom" chỉ tân ngữ người, không mang nghĩa sở hữu.'
            ],
            ruleSummary: 'Danh từ người/vật + whose + Danh từ (của ai/cái gì).',
            ieltsTip: 'Mệnh đề "whose" ít người dùng đúng, nên dùng chính xác giúp tăng điểm đa dạng ngữ pháp (GRA).'
          },
          {
            id: 't3-q4',
            category: 'grammar',
            topic: 'Although vs Despite',
            prompt: '_____ she started from zero, she reached Band 7.5 in fourteen months.',
            options: ['Despite', 'In spite of', 'Although', 'Because of'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Sau chỗ trống là mệnh đề đầy đủ "she started from zero" (S + V), nên không dùng "Despite".',
              'Sai: "In spite of" cũng chỉ đi với danh từ hoặc V-ing.',
              'Đúng: "Although" nối trực tiếp mệnh đề S + V mang nghĩa nhượng bộ ("mặc dù").',
              'Sai: "Because of" vừa sai loại từ (cần N/V-ing) vừa sai nghĩa tương phản.'
            ],
            ruleSummary: 'Although + S + V | Despite / In spite of + Noun / V-ing.',
            ieltsTip: 'Không thêm "but" ở vế sau khi câu đã mở đầu bằng "Although"!'
          },
          {
            id: 't3-q5',
            category: 'grammar',
            topic: 'Giới từ "to" + V-ing',
            prompt: 'High-quality education contributes significantly to _____ social inequality.',
            options: ['reduce', 'reducing', 'reduced', 'be reduced'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Trong cụm "contribute to", chữ "to" là giới từ nên không theo sau bởi động từ nguyên thể.',
              'Đúng: contribute to + V-ing / Danh từ ("góp phần vào việc giảm bất bình đẳng xã hội").',
              'Sai: Không dùng V-ed trực tiếp sau giới từ.',
              'Sai: Ngữ cảnh chủ động ("education reduces inequality"), không dùng bị động ở đây.'
            ],
            ruleSummary: 'contribute to + V-ing | lead to + V-ing | be committed to + V-ing.',
            ieltsTip: 'Đây là cấu trúc "bẫy" kinh điển trong bài thi THPTQG lẫn IELTS Writing.'
          },
          {
            id: 't3-q6',
            category: 'grammar',
            topic: 'Mệnh đề quan hệ thay cả câu',
            prompt: 'The factory dumped waste into the river, _____ killed thousands of fish.',
            options: ['that', 'what', 'which', 'it'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Không dùng "that" sau dấu phẩy.',
              'Sai: "what" không làm đại từ quan hệ bổ nghĩa cho cả mệnh đề phía trước.',
              'Đúng: ", which" thay thế cho toàn bộ mệnh đề đứng trước (việc nhà máy xả rác đã giết chết hàng nghìn con cá).',
              'Sai: Dùng ", it killed..." tạo ra lỗi nối hai câu độc lập bằng dấu phẩy (comma splice).'
            ],
            ruleSummary: 'Mệnh đề trước, which + V → dùng để nêu hệ quả của cả hành động phía trước.',
            ieltsTip: 'Rất mạnh trong IELTS Writing Task 2 để phát triển ý nguyên nhân → kết quả mượt mà.'
          },
          {
            id: 't3-q7',
            category: 'grammar',
            topic: 'Điều kiện loại 3',
            prompt: 'If the city had invested in subways earlier, the severe 2022 congestion _____ avoided.',
            options: ['will be', 'would have been', 'was', 'would be'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "will be" là điều kiện loại 1, sai ngữ cảnh giả định quá khứ.',
              'Đúng: Vế If là Quá khứ hoàn thành ("had invested") và vế chính có mốc "in 2022" ở dạng bị động → "would have been avoided".',
              'Sai: Câu giả định trái sự thật trong quá khứ cần "would have been + V3".',
              'Sai: "would be" là điều kiện loại 2 cho hiện tại, không khớp với vế mốc năm 2022.'
            ],
            ruleSummary: 'Điều kiện loại 3 bị động: would have been + V3/ed.',
            ieltsTip: 'Luôn kiểm tra câu chủ động hay bị động trước khi chia "would have + V3".'
          },
          {
            id: 't3-q8',
            category: 'vocab',
            topic: 'Collocation B2',
            prompt: 'Most learners _____ to neglect reviewing their old mistakes.',
            options: ['avoid', 'tend', 'enjoy', 'finish'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Sau "avoid" phải là V-ing ("avoid neglecting"), không phải "to neglect".',
              'Đúng: "tend to + V" nghĩa là "có xu hướng làm gì", khớp cả cấu trúc lẫn nghĩa thực tế.',
              'Sai: "enjoy" đi với V-ing và sai nghĩa.',
              'Sai: "finish" đi với V-ing và sai nghĩa.'
            ],
            ruleSummary: 'tend to + V (có xu hướng) | be inclined to + V (Band 8.0).',
            ieltsTip: 'Trong Task 2, tránh khái quát quá mức ("All students do X"), hãy hedging bằng "tend to".'
          }
        ]
      }
    }
  ];

  window.LexiApp.CURRICULUM.stages.push(...stages1to3);
})();
