window.LexiApp = window.LexiApp || {};

// MODULE 03 — GRAMMAR MASTER: All 14 Complete Categories (Vietnamese explanations, formulas, comparisons, graded exercises)
(function () {
  function ex(id, topic, prompt, options, correctIndex, optionExplanations, ruleSummary, ieltsTip, stageLevel) {
    return { id, category: 'grammar', topic, prompt, options, correctIndex, optionExplanations, ruleSummary, ieltsTip, stageLevel: stageLevel || 3 };
  }

  window.LexiApp.GRAMMAR_LIBRARY = [
    {
      id: 'gm-pos', num: 1, title: 'Parts of Speech', viTitle: 'Từ loại (Danh · Động · Tính · Trạng)', cefr: 'A0–A2',
      explanation: 'Hiểu đúng chức năng và vị trí của 4 từ loại chính (Noun, Verb, Adjective, Adverb) là chìa khóa để đặt câu đúng và giải nhanh bài tập TOEIC Part 5 / IELTS Writing.',
      formulas: ['Noun (N): Chủ ngữ / Tân ngữ / sau mạo từ (a, an, the) và tính từ', 'Verb (V): Đứng sau chủ ngữ, diễn tả hành động/trạng thái', 'Adjective (Adj): Đứng trước N hoặc sau linking verbs (be, seem, become, feel)', 'Adverb (Adv): Bổ nghĩa cho V, Adj, Adv khác hoặc cả câu'],
      usages: ['Nhận diện hậu tố: N (-tion, -ment, -ness, -ity), Adj (-ful, -ive, -al, -ous), Adv (-ly).', 'Cảnh giác ngoại lệ đuôi -ly là tính từ: friendly, costly, timely, likely.'],
      examples: [
        { en: 'The team made a rapid (adj) improvement (n).', vi: 'Nhóm đã tạo ra một sự cải thiện nhanh chóng.' },
        { en: 'The team improved (v) rapidly (adv).', vi: 'Nhóm đã cải thiện một cách nhanh chóng.' }
      ],
      commonMistakes: [
        { wrong: 'She speaks English fluent.', right: 'She speaks English fluently.', why: 'Cần trạng từ bổ nghĩa cho động từ "speaks".' },
        { wrong: 'This is a very beauty city.', right: 'This is a very beautiful city.', why: 'Cần tính từ đứng trước danh từ "city".' }
      ],
      comparisonTable: {
        headers: ['Từ loại', 'Chức năng chính', 'Ví dụ họ từ "succeed"'],
        rows: [['Noun', 'Chủ ngữ / Tân ngữ', 'success (sự thành công)'], ['Verb', 'Hành động chính', 'succeed (thành công)'], ['Adjective', 'Mô tả danh từ', 'successful (thành công)'], ['Adverb', 'Mô tả động từ/tính từ', 'successfully (một cách thành công)']]
      },
      exercises: [
        ex('gm1-1', 'Từ loại', 'The new software runs very _____ even on older laptops.', ['smooth', 'smoothly', 'smoothness', 'smoothing'], 1, ['Sai: tính từ không bổ nghĩa cho động từ thường "runs".', 'Đúng: trạng từ "smoothly" bổ nghĩa cho "runs".', 'Sai: danh từ sai vị trí.', 'Sai: V-ing không hợp nghĩa.'], 'Động từ thường + Adverb.', 'Nhìn sau "runs very ___" để chọn Adv.', 2),
        ex('gm1-2', 'Từ loại', 'Customer _____ reached an all-time high last quarter.', ['satisfy', 'satisfactory', 'satisfaction', 'satisfactorily'], 2, ['Sai: động từ.', 'Sai: tính từ.', 'Đúng: danh từ "satisfaction" làm chủ ngữ ghép (Customer satisfaction).', 'Sai: trạng từ.'], 'N + N tạo danh từ ghép làm chủ ngữ.', 'Hậu tố -tion luôn là danh từ.', 2),
        ex('gm1-3', 'Từ loại', 'The proposal seems _____ to all board members.', ['reason', 'reasonable', 'reasonably', 'reasoning'], 1, ['Sai: danh từ.', 'Đúng: sau linking verb "seems" dùng tính từ.', 'Sai: trạng từ.', 'Sai: danh từ.'], 'Be/Seem/Become/Feel/Appear + Adj.', 'Đừng thêm -ly sau linking verbs!', 3),
        ex('gm1-4', 'Từ loại', 'Launching the campaign in winter proved to be a _____ mistake.', ['cost', 'costly', 'costing', 'costs'], 1, ['Sai: danh từ.', 'Đúng: "costly" là TÍNH TỪ (đắt giá/tốn kém) dù tận cùng là -ly.', 'Sai: V-ing.', 'Sai: động từ.'], 'Một số từ -ly là tính từ: costly, friendly, lovely, timely.', 'Ghi nhớ ngoại lệ để tránh sập bẫy TOEIC/IELTS.', 4)
      ]
    },
    {
      id: 'gm-struct', num: 2, title: 'Sentence Structures', viTitle: '5 Mẫu câu cơ bản & SVO', cefr: 'A0–A2',
      explanation: 'Mọi câu tiếng Anh chuẩn đều xây từ 1 trong 5 khung nòng cốt. Tránh viết câu thiếu chủ ngữ hoặc ghép hai mệnh đề bằng dấu phẩy (Comma Splice).',
      formulas: ['S + V (nội động từ): Birds fly.', 'S + V + O: Learners read books.', 'S + Linking V + C: She is confident.', 'S + V + IO + DO: He gave me a guide.', 'S + V + O + OC: Technology makes work easier.'],
      usages: ['Xác định rõ cặp Chủ–Vị trước khi thêm giới từ/mệnh đề phụ.', 'Phân biệt Make + O + Adj (khiến ai/cái gì thế nào).'],
      examples: [
        { en: 'Regular reading makes your vocabulary stronger.', vi: 'Đọc sách thường xuyên giúp vốn từ của bạn vững hơn.' },
        { en: 'An unexpected problem occurred last night.', vi: 'Một vấn đề bất ngờ đã xảy ra tối qua.' }
      ],
      commonMistakes: [
        { wrong: 'Have many students in this room.', right: 'There are many students in this room.', why: 'Tiếng Anh không dịch "Có..." thành "Have..." ở đầu câu.' },
        { wrong: 'He arrived late, he missed the bus.', right: 'He arrived late, so he missed the bus.', why: 'Lỗi Comma Splice: hai mệnh đề độc lập cần liên từ hoặc dấu chấm phẩy.' }
      ],
      comparisonTable: {
        headers: ['Mẫu câu', 'Ví dụ', 'Lưu ý'],
        rows: [['S + V', 'The price dropped.', 'Nội động từ không có tân ngữ'], ['S + V + O', 'We approved the plan.', 'Ngoại động từ cần tân ngữ'], ['S + V + O + Adj', 'They kept the room quiet.', 'Không dùng Adv sau keep/make + O']]
      },
      exercises: [
        ex('gm2-1', 'Mẫu câu', '_____ several important changes to the schedule this week.', ['Have', 'Has', 'There are', 'There is'], 2, ['Sai: thiếu chủ ngữ.', 'Sai: thiếu chủ ngữ.', 'Đúng: "There are + N số nhiều (changes)".', 'Sai: "changes" là số nhiều.'], 'Diễn tả sự tồn tại: There is / There are.', 'Xóa vĩnh viễn lỗi dịch word-by-word "Have many...".', 1),
        ex('gm2-2', 'Mẫu câu', 'Good lighting makes the study room feel _____.', ['comfort', 'comfortable', 'comfortably', 'comfortingness'], 1, ['Sai: danh từ.', 'Đúng: feel (linking verb) + Adj.', 'Sai: trạng từ.', 'Sai: không tự nhiên.'], 'Make + O + V(bare)/Adj.', 'Giữ vững tính từ sau feel/become/remain.', 2),
        ex('gm2-3', 'Mẫu câu', 'Which sentence is grammatically CORRECT (no comma splice)?', ['It rained heavily, the match continued.', 'It rained heavily; however, the match continued.', 'Although it rained heavily, but the match continued.', 'Despite it rained heavily, the match continued.'], 1, ['Sai: Comma splice.', 'Đúng: dùng dấu chấm phẩy + trạng từ liên kết "; however,".', 'Sai: lặp although...but.', 'Sai: despite không đi với mệnh đề.'], 'Nối 2 mệnh đề độc lập bằng dấu chấm, dấu (;), hoặc (, + FANBOYS).', 'Tránh comma splice để lên 7.0+ Writing GRA!', 4),
        ex('gm2-4', 'Mẫu câu', 'The new policy _____ the process much faster.', ['made', 'happened', 'occurred', 'went'], 0, ['Đúng: make + O + adj.', 'Sai: happen là nội động từ.', 'Sai: occur là nội động từ.', 'Sai: go không nhận tân ngữ kiểu này.'], 'Cấu trúc gây khiến: make + O + adj.', 'Nội động từ happen/occur không có tân ngữ và không chia bị động.', 2)
      ]
    },
    {
      id: 'gm-tenses', num: 3, title: 'Tenses', viTitle: 'Hệ thống 12 thì tiếng Anh', cefr: 'A1–B2',
      explanation: '12 thì là 3 mốc thời gian (Hiện tại · Quá khứ · Tương lai) × 4 trạng thái (Đơn · Tiếp diễn · Hoàn thành · Hoàn thành tiếp diễn). Trong IELTS, 6 thì phổ biến nhất chiếm >90% bài thi.',
      formulas: ['Hiện tại hoàn thành: S + have/has + V3 (kết quả đến hiện tại / kinh nghiệm)', 'Quá khứ đơn: S + V2/ed (mốc thời gian đã kết thúc rõ ràng)', 'Quá khứ hoàn thành: S + had + V3 (xảy ra trước 1 hành động quá khứ khác)', 'Tương lai hoàn thành: S + will have + V3 (xong trước 1 mốc tương lai)'],
      usages: ['IELTS Task 1: Quá khứ đơn cho biểu đồ năm cũ; Tương lai (will/is projected to) cho dự báo.', 'IELTS Speaking: Hiện tại hoàn thành cho trải nghiệm ("I have visited...") + Quá khứ đơn kể chi tiết.'],
      examples: [
        { en: 'By 2030, renewable energy will have doubled its share.', vi: 'Tính đến năm 2030, năng lượng tái tạo sẽ tăng gấp đôi thị phần.' },
        { en: 'She had already left when I arrived at the office.', vi: 'Cô ấy đã rời đi rồi khi tôi đến văn phòng.' }
      ],
      commonMistakes: [
        { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'Có mốc quá khứ xác định "yesterday" bắt buộc dùng Quá khứ đơn.' },
        { wrong: 'I am living here since 2020.', right: 'I have lived / have been living here since 2020.', why: '"since + mốc thời gian" đi với thì Hoàn thành.' }
      ],
      comparisonTable: {
        headers: ['Thì', 'Công thức', 'Dấu hiệu nhận biết'],
        rows: [['Present Simple', 'V(s/es)', 'always, every day, usually'], ['Past Simple', 'V2/ed', 'yesterday, in 2019, ago'], ['Present Perfect', 'have/has + V3', 'since, for, yet, already, so far'], ['Future Perfect', 'will have + V3', 'by 2030, by the time + V(ht)']]
      },
      exercises: [
        ex('gm3-1', 'Thì', 'Our company _____ three new branches in Asia since 2021.', ['opened', 'opens', 'has opened', 'will open'], 2, ['Sai: "since 2021" không đi với QKĐ.', 'Sai: HTĐ không diễn tả quá trình từ 2021 tới nay.', 'Đúng: Hiện tại hoàn thành "has opened".', 'Sai: tương lai.'], 'Since + mốc quá khứ → Present Perfect.', 'Tách bạch rõ "in 2021" (QKĐ) vs "since 2021" (HTHT).', 2),
        ex('gm3-2', 'Thì', 'When I reached the station, the express train _____ ten minutes earlier.', ['left', 'has left', 'had left', 'leaves'], 2, ['Sai: chưa thể hiện hành động nào xảy ra trước.', 'Sai: sai mốc quá khứ.', 'Đúng: Quá khứ hoàn thành "had left" cho việc xảy ra trước.', 'Sai: hiện tại.'], 'Hành động trước quá khứ → had + V3.', 'Dấu hiệu "earlier / before / already" trong ngữ cảnh quá khứ.', 3),
        ex('gm3-3', 'Thì', 'By the time you finish the report, the meeting _____.', ['begins', 'began', 'will have begun', 'has begun'], 2, ['Sai: chưa nhấn mạnh hoàn tất trước mốc.', 'Sai: quá khứ.', 'Đúng: Tương lai hoàn thành "will have begun".', 'Sai: hiện tại hoàn thành không phối chuẩn với "By the time + V(ht)".'], 'By the time + HTĐ, S + will have + V3.', 'Cấu trúc cực hay gặp trong cả IELTS lẫn TOEIC.', 4),
        ex('gm3-4', 'Thì', 'She _____ a bike to work every day last year.', ['rode', 'has ridden', 'rides', 'had ridden'], 0, ['Đúng: mốc quá khứ kết thúc "last year" → QKĐ.', 'Sai: HTHT không đi với "last year".', 'Sai: hiện tại.', 'Sai: thiếu mốc quá khứ thứ hai.'], 'Mốc thời gian đóng (last year, in 2015) → Past Simple.', 'Cẩn thận chữ "every day" đi cùng "last year" vẫn là quá khứ!', 2)
      ]
    },
    {
      id: 'gm-articles', num: 4, title: 'Articles', viTitle: 'Mạo từ (a · an · the · Ø)', cefr: 'A1–B2',
      explanation: 'Mạo từ là lỗi nhỏ nhưng gây mất điểm GRA nhiều nhất của người Việt do tiếng Việt không có khái niệm a/an/the.',
      formulas: ['a + âm phụ âm (a university /j/) | an + âm nguyên âm (an hour /aʊ/)', 'the + danh từ xác định / duy nhất (the sun, the internet) / so sánh nhất', 'Zero article (Ø): danh từ số nhiều & không đếm được nói chung chung'],
      usages: ['Nhắc lần 1 dùng a/an; nhắc lại lần 2 dùng the.', 'Dùng "the" cho nhạc cụ (the piano), sông/biển/dãy núi (the Alps, the Mekong).'],
      examples: [
        { en: 'Students (Ø) need access to reliable information (Ø).', vi: 'Sinh viên nói chung cần tiếp cận thông tin đáng tin cậy.' },
        { en: 'He waited for an hour outside a university gate.', vi: 'Anh ấy đợi một giờ bên ngoài cổng một trường đại học.' }
      ],
      commonMistakes: [
        { wrong: 'An university degree helps.', right: 'A university degree helps.', why: 'Đọc là /ˌjuː.nɪ.../ bắt đầu bằng âm phụ âm /j/ nên dùng "a".' },
        { wrong: 'The happiness is important.', right: 'Happiness is important.', why: 'Danh từ trừu tượng nói chung không dùng "the".' }
      ],
      comparisonTable: {
        headers: ['Mạo từ', 'Khi nào dùng', 'Ví dụ'],
        rows: [['a / an', 'Đếm được số ít, lần đầu', 'an honest man, a uniform'], ['the', 'Đã xác định / duy nhất', 'the government, the best way'], ['Ø (không mạo từ)', 'Nói chung số nhiều / không đếm được', 'Books are useful; water is vital']]
      },
      exercises: [
        ex('gm4-1', 'Mạo từ', 'Please send me _____ honest summary of the meeting.', ['a', 'an', 'the', 'Ø'], 1, ['Sai: "honest" có âm "h" câm.', 'Đúng: đọc /ˈɒn.ɪst/ bắt đầu bằng nguyên âm nên dùng "an".', 'Sai: chưa xác định cụ thể.', 'Sai: summary số ít cần mạo từ.'], 'Dựa vào ÂM ĐỌC, không dựa chữ cái viết!', 'Cặp kinh điển: an hour, an MBA, a university, a European country.', 2),
        ex('gm4-2', 'Mạo từ', '_____ pollution is one of the greatest challenges facing modern cities.', ['A', 'An', 'The', 'Ø (no article)'], 3, ['Sai: không đếm được.', 'Sai: không đếm được.', 'Sai: nói chung chung không thêm the.', 'Đúng: zero article trước danh từ không đếm được nói chung.'], 'Danh từ trừu tượng/không đếm được nói chung → không dùng "the".', 'Lỗi "The society / The pollution" rất hay gặp ở IELTS Writing.', 3),
        ex('gm4-3', 'Mạo từ', 'She is pursuing _____ European fellowship next year.', ['a', 'an', 'the', 'Ø'], 0, ['Đúng: "European" đọc /ˌjʊə.../ bắt đầu bằng âm phụ âm /j/ → "a".', 'Sai: bẫy chữ cái "E".', 'Sai: chưa xác định.', 'Sai: số ít cần mạo từ.'], 'E trong European/Euro phát âm /j/.', 'Đọc to trong đầu để kiểm tra âm đầu.', 3)
      ]
    },
    {
      id: 'gm-prep', num: 5, title: 'Prepositions', viTitle: 'Giới từ (in · on · at · cụm cố định)', cefr: 'A1–C1',
      explanation: 'Giới từ chia theo tam giác thời gian/không gian (AT cụ thể → ON ngày/bề mặt → IN khoảng rộng) và các cụm cố định đi kèm động/tính/danh từ.',
      formulas: ['Thời gian: at 8:00 / noon | on Monday / May 5 | in 2026 / June / the morning', 'Hạn chót: by Friday (chậm nhất) vs until Friday (kéo dài đến)', 'Cụm học thuật: rely on, comply with, adhere to, solution to, impact on'],
      usages: ['In + phương tiện kín nhỏ (in a car), On + phương tiện công cộng (on a bus/train/plane).', 'During + N (suốt sự kiện), For + khoảng thời gian, Since + mốc thời gian.'],
      examples: [
        { en: 'The report must be submitted by Friday at 5:00 P.M.', vi: 'Báo cáo phải được nộp chậm nhất 5 giờ chiều thứ Sáu.' },
        { en: 'Technology exerts a profound impact on modern education.', vi: 'Công nghệ tạo tác động sâu sắc lên giáo dục hiện đại.' }
      ],
      commonMistakes: [
        { wrong: 'I am looking forward to meet you.', right: 'I am looking forward to meeting you.', why: '"to" là giới từ nên đi với V-ing.' },
        { wrong: 'It depends of the weather.', right: 'It depends on the weather.', why: 'Cụm đúng là depend on / upon.' }
      ],
      comparisonTable: {
        headers: ['Giới từ', 'Thời gian', 'Nơi chốn'],
        rows: [['AT', 'at 7 P.M., at night', 'at the door, at the desk'], ['ON', 'on Tuesday, on June 1', 'on the wall, on the bus'], ['IN', 'in July, in 2026', 'in Hanoi, in a room']]
      },
      exercises: [
        ex('gm5-1', 'Giới từ', 'All staff must adhere _____ the updated safety protocol.', ['with', 'to', 'for', 'on'], 1, ['Sai: comply WITH.', 'Đúng: adhere TO = tuân thủ.', 'Sai.', 'Sai.'], 'adhere to / abide by / comply with.', 'Đổi giới từ theo đúng động từ đứng trước!', 4),
        ex('gm5-2', 'Giới từ', 'The workshop starts _____ Monday morning _____ 9:00 A.M.', ['in / at', 'on / at', 'at / on', 'on / in'], 1, ['Sai: có thứ Monday phải dùng "on".', 'Đúng: "on Monday morning" + "at 9:00 A.M.".', 'Sai.', 'Sai.'], 'Ngày/thứ + buổi vẫn dùng ON.', 'Đừng bị chữ "morning" đánh lừa khi có thứ đứng trước.', 2),
        ex('gm5-3', 'Giới từ', 'We need a durable solution _____ urban traffic congestion.', ['for', 'to', 'of', 'with'], 1, ['Sai: lỗi cực phổ biến.', 'Đúng: "solution to + N".', 'Sai.', 'Sai.'], 'solution to / key to / answer to / obstacle to.', 'Ghi nhớ để nâng độ chính xác Writing Task 2.', 3)
      ]
    },
    {
      id: 'gm-modals', num: 6, title: 'Modal Verbs', viTitle: 'Động từ khuyết thiếu & Suy đoán', cefr: 'A2–C1',
      explanation: 'Modal verbs (can, could, may, might, must, should, ought to) không chia -s, luôn theo sau bởi động từ nguyên mẫu không "to" (hoặc have + V3 để suy đoán quá khứ).',
      formulas: ['Hiện tại/Tương lai: S + modal + V(bare)', 'Suy đoán quá khứ: S + must/might/can’t + have + V3', 'Tiếc nuối quá khứ: S + should have + V3 (lẽ ra nên làm nhưng đã không làm)'],
      usages: ['Hedging IELTS Band 8.0: dùng may, might, could thay vì утверж khẳng định tuyệt đối.', 'Phân biệt mustn’t (CẤM) vs don’t have to (KHÔNG CẦN).'],
      examples: [
        { en: 'You don’t have to print the ticket; digital copies are fine.', vi: 'Bạn không cần in vé; bản điện tử là được rồi.' },
        { en: 'He must have missed the train because he is always punctual.', vi: 'Chắc là anh ấy đã lỡ chuyến tàu vì anh ấy luôn đúng giờ.' }
      ],
      commonMistakes: [
        { wrong: 'She must to go now.', right: 'She must go now.', why: 'Không có "to" sau must/can/should/may.' },
        { wrong: 'You mustn’t pay (when it is free).', right: 'You don’t have to pay.', why: 'Free = không bắt buộc (don’t have to), không phải bị cấm.' }
      ],
      comparisonTable: {
        headers: ['Cấu trúc', 'Nghĩa tiếng Việt', 'Ví dụ'],
        rows: [['mustn’t + V', 'Bị cấm làm gì', 'You mustn’t smoke here.'], ['don’t have to + V', 'Không cần thiết', 'You don’t have to come early.'], ['must have + V3', 'Chắc hẳn đã (suy đoán)', 'She must have left.'], ['should have + V3', 'Lẽ ra đã nên làm', 'I should have studied harder.']]
      },
      exercises: [
        ex('gm6-1', 'Modal Verbs', 'Attendance at tomorrow’s optional seminar is free; you _____ register in advance.', ['mustn’t', 'don’t have to', 'can’t have', 'shouldn’t have'], 1, ['Sai: không phải bị cấm.', 'Đúng: "don’t have to" = không bắt buộc.', 'Sai.', 'Sai.'], 'Optional → don’t have to / needn’t.', 'Phân biệt mustn’t (cấm) vs don’t have to (không cần).', 2),
        ex('gm6-2', 'Modal Verbs', 'The streets are completely dry. It _____ last night.', ['must have rained', 'can’t have rained', 'should have rained', 'will rain'], 1, ['Sai: mâu thuẫn bằng chứng đường khô.', 'Đúng: "can’t have + V3" = chắc chắn KHÔNG thể đã mưa.', 'Sai.', 'Sai.'], 'Suy đoán phủ định chắc chắn quá khứ → can’t have + V3.', 'Dựa vào bằng chứng hiện tại trong câu trước.', 4),
        ex('gm6-3', 'Modal Verbs', 'I failed the quiz. I _____ the grammar notes more carefully.', ['must review', 'should have reviewed', 'might review', 'can review'], 1, ['Sai.', 'Đúng: "should have + V3" diễn tả sự tiếc nuối việc đã không làm.', 'Sai.', 'Sai.'], 'Should have + V3 = lẽ ra nên làm (quá khứ).', 'Rất tự nhiên trong IELTS Speaking Part 2–3.', 3)
      ]
    },
    {
      id: 'gm-passive', num: 7, title: 'Passive Voice', viTitle: 'Câu bị động & Bị động khách quan', cefr: 'A2–C1',
      explanation: 'Câu bị động nhấn mạnh ĐỐI TƯỢNG chịu tác động hoặc quy trình (cực kỳ quan trọng trong IELTS Writing Task 1 dạng Process/Map).',
      formulas: ['Bị động chung: S + be (chia thì) + V3/ed (+ by O)', 'Bị động tiếp diễn: am/is/are/was/were + being + V3', 'Bị động khách quan: It is widely believed that... / S + is said to V'],
      usages: ['Không bao giờ chia bị động cho nội động từ (happen, occur, arrive, exist, increase, appear).', 'Ưu tiên bị động trong báo cáo học thuật và mô tả quy trình sản xuất.'],
      examples: [
        { en: 'The beans are harvested, roasted, and ground into powder.', vi: 'Hạt được thu hoạch, rang và xay thành bột.' },
        { en: 'It is widely acknowledged that sleep shapes memory.', vi: 'Người ta thừa nhận rộng rãi rằng giấc ngủ định hình trí nhớ.' }
      ],
      commonMistakes: [
        { wrong: 'The accident was happened yesterday.', right: 'The accident happened yesterday.', why: '"happen" là nội động từ — tuyệt đối không dùng bị động.' },
        { wrong: 'A new bridge is building now.', right: 'A new bridge is being built now.', why: 'Thiếu "being + V3" cho bị động tiếp diễn.' }
      ],
      comparisonTable: {
        headers: ['Thì', 'Chủ động', 'Bị động'],
        rows: [['Present Simple', 'makes', 'is made'], ['Present Continuous', 'is making', 'is being made'], ['Present Perfect', 'has made', 'has been made'], ['Modal', 'must make', 'must be made']]
      },
      exercises: [
        ex('gm7-1', 'Bị động', 'The historic theater _____ since last September.', ['is renovating', 'has been renovated', 'has been renovating', 'was renovated'], 1, ['Sai: nhà hát không tự cải tạo.', 'Đúng: "since last September" → HTHT bị động.', 'Sai: sai thể.', 'Sai: QKĐ không đi với since.'], 'Has/have been + V3 (HTHT bị động).', 'Dùng nhiều trong IELTS Task 1 Map!', 3),
        ex('gm7-2', 'Bị động', 'What _____ in the factory explosion last night?', ['was happened', 'happened', 'is happened', 'been happened'], 1, ['Sai: lỗi kinh điển.', 'Đúng: nội động từ "happen" chỉ dùng chủ động.', 'Sai.', 'Sai.'], 'Nội động từ không có bị động: happen, occur, rise, fall, exist.', 'Cảnh giác bẫy "was happened/was occurred"!', 2),
        ex('gm7-3', 'Bị động', 'The new policy is _____ to boost local employment.', ['expect', 'expecting', 'expected', 'expects'], 2, ['Sai.', 'Sai.', 'Đúng: bị động khách quan "be expected to V".', 'Sai.'], 'Be said/believed/expected/projected + to V.', 'Cấu trúc ăn điểm lớn trong Task 1 dự báo tương lai.', 4)
      ]
    },
    {
      id: 'gm-cond', num: 8, title: 'Conditional Sentences', viTitle: 'Câu điều kiện (0 · 1 · 2 · 3 · Mix & Đảo ngữ)', cefr: 'A2–C2',
      explanation: 'Diễn tả mối quan hệ điều kiện – kết quả từ sự thật hiển nhiên đến giả định trái thực tế. Đảo ngữ câu điều kiện giúp nâng band Writing lên 7.5–8.5.',
      formulas: ['Loại 0: If + HTĐ, HTĐ (sự thật)', 'Loại 1: If + HTĐ, will/can + V (có thể xảy ra)', 'Loại 2: If + QKĐ (were), would + V (trái hiện tại)', 'Loại 3: If + had V3, would have V3 (trái quá khứ)', 'Đảo ngữ: Should S V / Were S to V / Had S V3'],
      usages: ['Unless = If ... not (không lặp thêm phủ định ngay sau Unless).', 'Mix (3→2): If I had studied harder, I would have a better job now.'],
      examples: [
        { en: 'Had the city invested in rail earlier, gridlock would be milder today.', vi: 'Giá như thành phố đầu tư đường sắt sớm hơn, kẹt xe nay đã nhẹ hơn.' },
        { en: 'Should you need assistance, please let us know.', vi: 'Nếu bạn cần hỗ trợ, vui lòng báo cho chúng tôi.' }
      ],
      commonMistakes: [
        { wrong: 'If it will rain, I stay home.', right: 'If it rains, I will stay home.', why: 'Không dùng "will" trong mệnh đề If.' },
        { wrong: 'If I was you, I would apply.', right: 'If I were you, I would apply.', why: 'Văn phong chuẩn luôn dùng "were" cho mọi ngôi ở loại 2.' }
      ],
      comparisonTable: {
        headers: ['Loại', 'Mệnh đề If', 'Mệnh đề chính', 'Đảo ngữ'],
        rows: [['1', 'If S + V(ht)', 'S + will + V', 'Should S + V'], ['2', 'If S + V2/were', 'S + would + V', 'Were S + to V'], ['3', 'If S + had V3', 'S + would have V3', 'Had S + V3']]
      },
      exercises: [
        ex('gm8-1', 'Điều kiện', '_____ the engineer detected the flaw sooner, the recall would have been avoided.', ['If', 'Should', 'Had', 'Were'], 2, ['Sai: thiếu "had" sau chủ ngữ.', 'Sai: loại 1.', 'Đúng: đảo ngữ điều kiện loại 3 "Had + S + V3".', 'Sai: loại 2.'], 'Had + S + V3, S + would have + V3.', 'Vũ khí nâng band GRA cực mạnh trong IELTS Essay.', 5),
        ex('gm8-2', 'Điều kiện', 'If she _____ the deadline tomorrow, the client will cancel the contract.', ['misses', 'will miss', 'missed', 'had missed'], 0, ['Đúng: mệnh đề If loại 1 chia HTĐ.', 'Sai: không đặt will trong If.', 'Sai: không khớp "will cancel".', 'Sai: quá khứ.'], 'Không dùng will trong mệnh đề điều kiện.', 'Từ khóa tomorrow trong mệnh đề If vẫn chia HTĐ!', 2),
        ex('gm8-3', 'Điều kiện', '_____ you need to reschedule, notify us 24 hours ahead.', ['Despite', 'Unless', 'Should', 'Because'], 2, ['Sai: giới từ.', 'Sai: đảo ngược nghĩa.', 'Đúng: đảo ngữ loại 1 "Should you need...".', 'Sai: sai nghĩa.'], 'Should + S + V(bare) = If S should V.', 'Thường dùng trong email chuyên nghiệp.', 4)
      ]
    },
    {
      id: 'gm-rel', num: 9, title: 'Relative Clauses', viTitle: 'Mệnh đề quan hệ & Rút gọn', cefr: 'B1–C1',
      explanation: 'Dùng who, whom, which, that, whose, where, when để ghép 2 câu đơn thành 1 câu phức giàu thông tin. Không dùng "that" sau dấu phẩy!',
      formulas: ['Xác định (không phẩy): dùng who/which/that', 'Không xác định (có dấu phẩy): KHÔNG dùng "that"', 'Rút gọn chủ động: V-ing | Rút gọn bị động: V3/ed'],
      usages: ['Which thay cho cả mệnh đề đứng trước khi đi sau dấu phẩy (, which...).', 'Sở hữu: N + whose + N + V.'],
      examples: [
        { en: 'The number of remote workers rose sharply, which reduced office rent.', vi: 'Số người làm việc từ xa tăng mạnh, điều này giúp giảm tiền thuê văn phòng.' },
        { en: 'Applications submitted after Friday will be rejected.', vi: 'Các hồ sơ nộp sau thứ Sáu sẽ bị từ chối.' }
      ],
      commonMistakes: [
        { wrong: 'Hanoi, that is the capital, is growing fast.', right: 'Hanoi, which is the capital, is growing fast.', why: 'Không dùng "that" sau dấu phẩy!' },
        { wrong: 'The student whom won the prize...', right: 'The student who won the prize...', why: '"who" làm chủ ngữ đứng trước động từ "won".' }
      ],
      comparisonTable: {
        headers: ['Đại từ', 'Thay thế cho', 'Lưu ý'],
        rows: [['who', 'Người (Chủ ngữ)', 'Không đi ngay trước N sở hữu'], ['whose', 'Sở hữu (người/vật)', 'whose + Noun'], ['which', 'Vật / Cả mệnh đề trước', 'Có thể dùng sau dấu phẩy'], ['that', 'Người / Vật', 'CẤM dùng sau dấu phẩy / giới từ']]
      },
      exercises: [
        ex('gm9-1', 'MĐQH', 'Tokyo, _____ hosts millions of visitors yearly, has reliable rail transit.', ['that', 'which', 'who', 'where'], 1, ['Sai: cấm "that" sau dấu phẩy.', 'Đúng: "which" làm chủ ngữ thay cho thành phố Tokyo.', 'Sai: who chỉ người.', 'Sai: sau "where" phải là S + V, không phải V trực tiếp.'], 'Phân biệt which (thay S/O) vs where (= in which, theo sau là S+V).', 'Bẫy kinh điển giữa which và where!', 3),
        ex('gm9-2', 'MĐQH', 'The scientist _____ theory reshaped climate modeling won the prize.', ['who', 'which', 'whose', 'whom'], 2, ['Sai.', 'Sai.', 'Đúng: "whose theory" (lý thuyết CỦA nhà khoa học).', 'Sai.'], 'N1 + whose + N2 = sở hữu.', 'Kẹp giữa 2 danh từ → 99% chọn whose.', 3),
        ex('gm9-3', 'Rút gọn MĐQH', 'Products _____ damaged during transit will be replaced free of charge.', ['find', 'finding', 'found', 'to find'], 2, ['Sai.', 'Sai: sản phẩm không tự tìm.', 'Đúng: rút gọn bị động "(which are) found damaged".', 'Sai.'], 'Bị động rút gọn → V3.', 'Giữ câu văn cô đọng, học thuật hơn.', 4)
      ]
    },
    {
      id: 'gm-rep', num: 10, title: 'Reported Speech', viTitle: 'Câu tường thuật & Lùi thì', cefr: 'A2–B2',
      explanation: 'Khi thuật lại lời nói với động từ chính quá khứ (said, told, asked), ta thường lùi 1 thì và đổi đại từ/trạng từ thời gian (now → then, yesterday → the day before).',
      formulas: ['Câu trần thuật: S + said (that) / told O (that) + S + V(lùi thì)', 'Câu hỏi Yes/No: S + asked + if/whether + S + V (KHÔNG đảo ngữ)', 'Mệnh lệnh/Yêu cầu: S + told/asked/reminded + O + (not) to + V'],
      usages: ['Sự thật hiển nhiên không cần lùi thì.', 'Phân biệt: say (to someone) vs tell someone (không có "to").'],
      examples: [
        { en: 'She asked me whether I had finished the draft.', vi: 'Cô ấy hỏi tôi liệu tôi đã xong bản nháp chưa.' },
        { en: 'The mentor advised us not to memorize essays.', vi: 'Người cố vấn khuyên chúng tôi không nên học thuộc bài mẫu.' }
      ],
      commonMistakes: [
        { wrong: 'He told to me that he was tired.', right: 'He told me that he was tired.', why: 'Không thêm "to" sau "tell".' },
        { wrong: 'She asked where do I live.', right: 'She asked where I lived.', why: 'Câu hỏi gián tiếp giữ trật tự khẳng định (S + V), không đảo ngữ.' }
      ],
      comparisonTable: {
        headers: ['Trực tiếp', 'Gián tiếp (lùi thì)'],
        rows: [['am / is / are', 'was / were'], ['will / can', 'would / could'], ['tomorrow', 'the next day'], ['here / this', 'there / that']]
      },
      exercises: [
        ex('gm10-1', 'Tường thuật', 'The director reminded staff _____ confidential files with outsiders.', ['not sharing', 'not to share', 'to not sharing', 'don’t share'], 1, ['Sai.', 'Đúng: remind + O + not to + V.', 'Sai.', 'Sai.'], 'Đặt "not" ngay trước "to V".', 'Gặp ask/tell/advise/remind + O → (not) to V.', 3),
        ex('gm10-2', 'Tường thuật', 'Could you tell me where _____?', ['is the library', 'the library is', 'does the library', 'library is'], 1, ['Sai: câu hỏi gián tiếp không đảo ngữ.', 'Đúng: trật tự S + V ("the library is").', 'Sai.', 'Sai.'], 'Indirect questions luôn giữ trật tự S + V.', 'Bẫy rất hay gặp trong hội thoại và TOEIC Part 5.', 2)
      ]
    },
    {
      id: 'gm-ger', num: 11, title: 'Gerunds and Infinitives', viTitle: 'Danh động từ (V-ing) & Nguyên mẫu (to V)', cefr: 'A2–B2',
      explanation: 'Một số động từ chỉ nhận V-ing, một số chỉ nhận to V, và một nhóm nhỏ ĐỔI NGHĨA hoàn toàn giữa V-ing và to V (stop, remember, forget, try, regret).',
      formulas: ['V + V-ing: enjoy, avoid, mind, consider, suggest, postpone, admit, deny', 'V + to V: decide, plan, expect, promise, refuse, manage, afford, agree', 'Làm chủ ngữ câu: Learning English takes patience.'],
      usages: ['Sau mọi giới từ (in, on, at, about, for, of, without, by) luôn dùng V-ing.', 'remember doing (nhớ đã làm) vs remember to do (nhớ phải làm).'],
      examples: [
        { en: 'I stopped to buy coffee. vs I stopped buying coffee.', vi: 'Tôi dừng lại ĐỂ mua cà phê vs Tôi bỏ hẳn việc mua cà phê.' },
        { en: 'I regret to tell you... vs I regret skipping class.', vi: 'Tôi lấy làm tiếc phải báo tin... vs Tôi hối hận vì đã cúp học.' }
      ],
      commonMistakes: [
        { wrong: 'I enjoy to listen to music.', right: 'I enjoy listening to music.', why: 'enjoy luôn đi với V-ing.' },
        { wrong: 'Thank you for help me.', right: 'Thank you for helping me.', why: 'Sau giới từ "for" là V-ing.' }
      ],
      comparisonTable: {
        headers: ['Động từ', '+ to V', '+ V-ing'],
        rows: [['stop', 'Dừng lại để làm việc khác', 'Từ bỏ hẳn việc đó'], ['remember', 'Nhớ phải làm (chưa làm)', 'Nhớ đã làm (đã xong)'], ['try', 'Cố gắng nỗ lực', 'Làm thử xem sao']]
      },
      exercises: [
        ex('gm11-1', 'V-ing/to V', 'Please remember _____ the lights before locking the office.', ['turning off', 'to turn off', 'turn off', 'turned off'], 1, ['Sai: là nhớ đã tắt rồi.', 'Đúng: nhớ PHẢI tắt đèn (chưa làm) → to turn off.', 'Sai.', 'Sai.'], 'remember to V = nhắc nhở nhiệm vụ.', 'Đọc ngữ cảnh "before locking".', 2),
        ex('gm11-2', 'V-ing/to V', 'He postponed _____ his decision until next Monday.', ['make', 'to make', 'making', 'made'], 2, ['Sai.', 'Sai.', 'Đúng: postpone + V-ing.', 'Sai.'], 'postpone / delay / avoid / consider + V-ing.', 'Rất hay ra trong TOEIC Part 5.', 3),
        ex('gm11-3', 'V-ing/to V', 'If the app freezes, try _____ your browser.', ['restarted', 'restart', 'restarting', 'to restarting'], 2, ['Sai.', 'Sai.', 'Đúng: "try + V-ing" = thử làm một cách xem có hiệu quả không.', 'Sai.'], 'try + V-ing (thử nghiệm) vs try + to V (nỗ lực).', 'Rất hữu ích cho Speaking và Writing.', 3)
      ]
    },
    {
      id: 'gm-comp', num: 12, title: 'Comparison', viTitle: 'So sánh bằng · hơn · nhất & So sánh kép', cefr: 'A1–C1',
      explanation: 'Nền tảng bắt buộc để viết IELTS Writing Task 1 (mô tả biểu đồ so sánh số liệu) và Task 2 (so sánh kép: The more..., the better...).',
      formulas: ['Bằng: as + adj/adv + as', 'Hơn: adj-er / more + adj + than | Nhấn mạnh: far / much / significantly + hơn', 'Nhất: the + adj-est / the most + adj', 'So sánh kép: The + comparative + S + V, the + comparative + S + V'],
      usages: ['So sánh đúng đối tượng: dùng "that of" (số ít) hoặc "those of" (số nhiều) trong Task 1!', 'Bất quy tắc: good → better → best | bad → worse → worst | far → farther/further.'],
      examples: [
        { en: 'Energy use in France was higher than that of Spain.', vi: 'Mức tiêu thụ năng lượng ở Pháp cao hơn mức của Tây Ban Nha.' },
        { en: 'The earlier you start, the stronger your foundation becomes.', vi: 'Bạn bắt đầu càng sớm, nền tảng càng vững chắc.' }
      ],
      commonMistakes: [
        { wrong: 'This laptop is more better than mine.', right: 'This laptop is far better than mine.', why: 'Không ghép "more" với tính từ đã chia "-er/better".' },
        { wrong: 'The prices in Japan are higher than Vietnam.', right: 'The prices in Japan are higher than those in Vietnam.', why: 'So sánh sai đối tượng (giá cả vs tên nước).' }
      ],
      comparisonTable: {
        headers: ['Dạng', 'Cấu trúc', 'Ứng dụng IELTS'],
        rows: [['Nhấn mạnh hơn', 'considerably / marginally + hơn', 'Task 1 miêu tả biểu đồ'], ['So sánh đối tượng', 'that of / those of', 'Task 1 Band 8.0+'], ['So sánh kép', 'The more..., the more...', 'Task 2 lập luận nhân quả']]
      },
      exercises: [
        ex('gm12-1', 'So sánh', 'The salary of engineers is often higher than _____ of interns.', ['that', 'those', 'this', 'them'], 0, ['Đúng: "that of" thay cho danh từ số ít "The salary".', 'Sai: "those" dùng cho số nhiều.', 'Sai.', 'Sai.'], 'So sánh song song: N(ít) → that of; N(nhiều) → those of.', 'Cấu trúc vàng giúp GRA vọt lên 7.5–8.0!', 4),
        ex('gm12-2', 'So sánh', 'The more you review your mistakes, _____ your accuracy becomes.', ['higher', 'the higher', 'the highest', 'more high'], 1, ['Sai: thiếu "the".', 'Đúng: The + comparative..., the + comparative...', 'Sai.', 'Sai.'], 'So sánh kép luôn có "The" ở cả hai vế.', 'Rất dễ ghi điểm tự nhiên trong Speaking Part 3.', 3)
      ]
    },
    {
      id: 'gm-complex', num: 13, title: 'Complex Sentences', viTitle: 'Câu phức · Liên từ & Trạng từ nối', cefr: 'B1–C1',
      explanation: 'Để đạt Band 7.0+ Writing, hơn nửa số câu cần là câu phức mạch lạc dùng đúng nhóm liên từ (although/whereas/since) vs giới từ (despite/due to) vs trạng từ nối (however/consequently).',
      formulas: ['Liên từ + S + V: although, even though, whereas, while, because, since, unless', 'Giới từ + N/V-ing: despite, in spite of, because of, due to, owing to', 'Trạng từ nối: S + V; however/therefore/moreover, S + V.'],
      usages: ['Dùng "whereas / while" để đối chiếu 2 số liệu Task 1 trong cùng 1 câu.', 'Không lặp "Although ..., but ...".'],
      examples: [
        { en: 'Despite heavy investment, ridership remained flat.', vi: 'Bất chấp đầu tư lớn, lượng hành khách vẫn đi ngang.' },
        { en: 'Solar power expanded rapidly; by contrast, coal declined.', vi: 'Điện mặt trời mở rộng nhanh; ngược lại, than đá sụt giảm.' }
      ],
      commonMistakes: [
        { wrong: 'Despite of the rain, we walked.', right: 'Despite the rain, we walked.', why: 'Despite KHÔNG đi với "of".' },
        { wrong: 'Although it was cold, but we swam.', right: 'Although it was cold, we swam.', why: 'Không dùng cả "although" và "but" trong 1 câu.' }
      ],
      comparisonTable: {
        headers: ['Nhóm', 'Đi với', 'Từ tiêu biểu'],
        rows: [['Liên từ', 'Mệnh đề (S + V)', 'although, whereas, because'], ['Giới từ', 'Cụm N / V-ing', 'despite, in spite of, due to'], ['Trạng từ nối', 'Dấu (; / .) + ___ ,', 'however, moreover, consequently']]
      },
      exercises: [
        ex('gm13-1', 'Câu phức', '_____ the steep tuition fees, applications rose by 12%.', ['Although', 'Despite', 'Because', 'However'], 1, ['Sai: cần S + V.', 'Đúng: "Despite + cụm danh từ".', 'Sai: sai nghĩa và loại từ.', 'Sai: trạng từ nối.'], 'Kiểm tra phía sau chỗ trống có động từ chia thì không.', 'Bẫy phổ biến nhất từ A2 lên C1!', 3),
        ex('gm13-2', 'Câu phức', 'Wind output doubled; _____, fossil-fuel demand fell sharply.', ['although', 'despite', 'consequently', 'because'], 2, ['Sai.', 'Sai.', 'Đúng: dấu "; ___," + quan hệ kết quả → consequently.', 'Sai.'], '; however / consequently / moreover ,', 'Tăng điểm Coherence & Cohesion trong Task 2.', 4)
      ]
    },
    {
      id: 'gm-adv', num: 14, title: 'Advanced Grammar', viTitle: 'Ngữ pháp nâng cao Band 8.0+ (Đảo ngữ · Câu chẻ · Hedging · Giả định)', cefr: 'C1–C2',
      explanation: 'Bộ cấu trúc tạo sự chính xác, sắc thái khách quan và độ linh hoạt ngôn ngữ của bài viết và bài nói Band 8.0–9.0.',
      formulas: ['Đảo ngữ nhấn mạnh: Not only + aux + S + V, but S + also... | Rarely / Seldom / Never + aux + S + V', 'Câu chẻ (Cleft): It is [X] that... / What matters most is [Y]', 'Giả định cách: It is imperative that S + (should) + V(bare)', 'Hedging: appears to, tends to, is likely to, arguably, to some extent'],
      usages: ['Mỗi bài Writing Task 2 chỉ nên dùng 1–2 câu đảo ngữ/chẻ đúng chỗ — tránh gượng ép.', 'Hedging giúp tránh khẳng định phiến diện (absolutist claims) bị trừ điểm Task Response.'],
      examples: [
        { en: 'Not only does cycling cut emissions, but it also improves health.', vi: 'Đạp xe không chỉ giảm khí thải mà còn cải thiện sức khỏe.' },
        { en: 'It is imperative that governments subsidize clean transit.', vi: 'Điều cấp bách là chính phủ trợ giá giao thông sạch.' }
      ],
      commonMistakes: [
        { wrong: 'Not only cycling cuts emissions, but...', right: 'Not only does cycling cut emissions, but...', why: 'Đảo ngữ bắt buộc đưa trợ động từ lên trước chủ ngữ.' },
        { wrong: 'Social media destroys all teenagers’ focus.', right: 'Excessive social media tends to undermine teenagers’ focus.', why: 'Tránh khẳng định tuyệt đối thiếu khách quan (Hedging).' }
      ],
      comparisonTable: {
        headers: ['Cấu trúc Band 8.0+', 'Ví dụ', 'Tác dụng'],
        rows: [['Not only...but also', 'Not only did sales rise, but...', 'Nhấn mạnh 2 ý'], ['Cleft sentence', 'What matters most is consistency.', 'Hướng trọng tâm câu'], ['Subjunctive', 'It is vital that he attend.', 'Văn phong học thuật'], ['Hedging', 'may arguably accelerate...', 'Lập luận cân bằng, khách quan']]
      },
      exercises: [
        ex('gm14-1', 'Band 8.0+', 'Not only _____ traffic jams, but the metro also lowers air pollution.', ['it reduces', 'does it reduce', 'it reduced', 'reduced it'], 1, ['Sai: chưa đảo ngữ.', 'Đúng: Not only + trợ động từ (does) + S + V(bare).', 'Sai.', 'Sai.'], 'Từ phủ định đứng đầu câu → đảo trợ động từ lên trước S.', 'Điểm nhấn GRA cực đẹp cho đoạn mở bài hoặc kết luận.', 5),
        ex('gm14-2', 'Band 8.0+', 'It is essential that every applicant _____ the form before Friday.', ['submits', 'submit', 'submitted', 'submitting'], 1, ['Sai: giả định cách không thêm -s.', 'Đúng: động từ nguyên mẫu không to "submit".', 'Sai.', 'Sai.'], 'It is essential/vital/imperative that + S + V(bare).', 'Dùng cho câu giải pháp trong Problem-Solution Essay.', 5),
        ex('gm14-3', 'Band 8.0+', 'Which sentence uses academic HEDGING best for IELTS Task 2?', ['Video games destroy every child’s brain.', 'Excessive gaming may adversely affect sleep quality among adolescents.', 'Gaming is 100% bad for all students.', 'Every gamer fails school.'], 1, ['Sai: khẳng định cực đoan.', 'Đúng: dùng "Excessive" + "may adversely affect" khách quan, học thuật.', 'Sai: phiến diện.', 'Sai: tuyệt đối hóa.'], 'Hedging = rào đón khoa học (may, tend to, arguably, largely).', 'Giám khảo IELTS rất đánh giá cao giọng văn cân bằng, chín chắn.', 5)
      ]
    }
  ];
})();
