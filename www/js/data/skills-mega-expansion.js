window.LexiApp = window.LexiApp || {};

// Mega 4-Skills Expansion:
// - Dictation: +15 sentences (total 40)
// - Listening passages: +4 (total 12: incl. TOEIC Part 3 & 4 + IELTS Band 8.5)
// - Speaking IPA words: +10 (total 35)
// - Speaking Shadowing sentences: +10 (total 30)
// - Speaking full modules: +4 (total 12)
// - Reading passages: +4 (total 12: incl. TOEIC Part 7 Double Passage + Band 8.5)
// - Writing prompts: +4 (total 12: incl. TOEIC Email + Task 1 Map + Band 8.5)
(function () {
  const S = window.LexiApp.SKILLS_DATA;
  if (!S) return;

  // +15 Dictation (total 40)
  [
    { id: 'd1-6', stageId: 1, band: '2.5', en: 'Please bring your passport to the airport.', vi: 'Vui lòng mang hộ chiếu tới sân bay.', ipaFocus: '/ˈpɑːs.pɔːt/', listeningTip: 'Chú ý phụ âm cuối /t/ ở "passport" và "airport".' },
    { id: 'd1-7', stageId: 1, band: '3.0', en: 'The supermarket closes at ten every night.', vi: 'Siêu thị đóng cửa lúc mười giờ mỗi tối.', ipaFocus: '/ˈkləʊ.zɪz/', listeningTip: 'Đuôi "-es" của "closes" đọc rõ thêm 1 âm tiết /ɪz/.' },
    { id: 'd1-8', stageId: 1, band: '3.0', en: 'Can I book a return ticket for Friday?', vi: 'Tôi đặt vé khứ hồi cho thứ Sáu được không?', ipaFocus: '/rɪˈtɜːn/', listeningTip: '"return ticket" = vé khứ hồi (hay gặp ở TOEIC/IELTS).' },
    { id: 'd2-6', stageId: 2, band: '4.0', en: 'Please confirm your appointment before noon tomorrow.', vi: 'Vui lòng xác nhận cuộc hẹn trước trưa mai.', ipaFocus: '/əˈpɔɪnt.mənt/', listeningTip: 'Trọng âm âm 2 /ˈpɔɪnt/, âm /t/ giữa lướt nhẹ.' },
    { id: 'd2-7', stageId: 2, band: '4.5', en: 'The supplier emailed the monthly invoice yesterday.', vi: 'Nhà cung cấp đã gửi hóa đơn tháng hôm qua.', ipaFocus: '/ˈɪn.vɔɪs/', listeningTip: '"invoice" nhấn âm 1 — từ khóa cốt lõi TOEIC.' },
    { id: 'd2-8', stageId: 2, band: '5.0', en: 'Defective items qualify for a full refund.', vi: 'Sản phẩm lỗi đủ điều kiện được hoàn tiền toàn bộ.', ipaFocus: '/dɪˈfek.tɪv/', listeningTip: 'Nhấn âm 2 "de-FEC-tive" và đuôi /d/ ở "full refund".' },
    { id: 'd3-6', stageId: 3, band: '6.0', en: 'All vendors must comply with updated safety standards.', vi: 'Mọi nhà cung cấp phải tuân thủ tiêu chuẩn an toàn mới.', ipaFocus: '/kəmˈplaɪ wɪð/', listeningTip: 'Cụm "comply with" nối mượt, nhấn vào /ˈplaɪ/.' },
    { id: 'd3-7', stageId: 3, band: '6.0', en: 'International shipments are delayed pending customs clearance.', vi: 'Lô hàng quốc tế bị hoãn đang chờ thông quan.', ipaFocus: '/ˈpen.dɪŋ/', listeningTip: '"pending" nhấn âm 1, đứng trước cụm danh từ.' },
    { id: 'd3-8', stageId: 3, band: '6.5', en: 'Automation helped streamline the entire approval process.', vi: 'Tự động hóa giúp tinh gọn toàn bộ quy trình duyệt.', ipaFocus: '/ˈstriːm.laɪn/', listeningTip: 'Trọng âm kép nhấn vào "stream-" và "ap-PRO-val".' },
    { id: 'd4-6', stageId: 4, band: '7.0', en: 'Subsidies can incentivise firms to adopt clean transit.', vi: 'Trợ cấp giúp khuyến khích doanh nghiệp dùng giao thông sạch.', ipaFocus: '/ɪnˈsen.tɪ.vaɪz/', listeningTip: 'Nghe kỹ đuôi "-ise" /vaɪz/ phân biệt với danh từ "incentive".' },
    { id: 'd4-7', stageId: 4, band: '7.5', en: 'Chronic fatigue diminishes both reading speed and accuracy.', vi: 'Mệt mỏi kéo dài làm giảm cả tốc độ đọc lẫn độ chính xác.', ipaFocus: '/dɪˈmɪn.ɪ.ʃɪz/', listeningTip: '"diminishes" có đuôi /ʃɪz/ rõ ràng cho chủ ngữ số ít.' },
    { id: 'd4-8', stageId: 4, band: '7.5', en: 'Transparent auditing builds genuine public accountability.', vi: 'Kiểm toán minh bạch xây dựng trách nhiệm giải trình thực chất.', ipaFocus: '/əˌkaʊn.təˈbɪl.ə.ti/', listeningTip: 'Trọng âm chính rơi vào /-ˈbɪl-/ (âm 4).' },
    { id: 'd5-6', stageId: 5, band: '8.0', en: 'Clear empirical evidence precludes unfounded speculation.', vi: 'Bằng chứng thực nghiệm rõ ràng ngăn suy đoán vô căn cứ.', ipaFocus: '/prɪˈkluːdz/', listeningTip: 'Âm /z/ cuối "precludes" và trọng âm âm 2 "pre-CLUDES".' },
    { id: 'd5-7', stageId: 5, band: '8.5', en: 'Strong essays juxtapose competing claims with calm precision.', vi: 'Bài luận mạnh đặt cạnh các luận điểm đối lập đầy chuẩn xác.', ipaFocus: '/ˌdʒʌk.stəˈpəʊz/', listeningTip: 'Phát âm /dʒʌk-stə-ˈpəʊz/ — từ vựng C2 cực hay.' },
    { id: 'd5-8', stageId: 5, band: '8.5', en: 'The paucity of data warranted a cautious conclusion.', vi: 'Sự thiếu hụt dữ liệu đòi hỏi một kết luận thận trọng.', ipaFocus: '/ˈpɔː.sə.ti/', listeningTip: 'Đọc là /ˈpɔː.sə.ti/ (đồng nghĩa dearth / scarcity).' }
  ].forEach((d) => { if (!S.listening.dictation.some((x) => x.id === d.id)) S.listening.dictation.push(d); });

  // +4 Full Listening Lessons (total 12)
  [
    {
      id: 'l-9', stageId: 3, band: 'TOEIC 750+', section: 'TOEIC Part 3 · Hội thoại công sở',
      title: 'Họp ngân sách ra mắt sản phẩm & Lùi hạn in ấn',
      description: 'Luyện nghe hội thoại 2 đồng nghiệp TOEIC Part 3 về điều chỉnh ngân sách và nhà cung cấp.',
      scriptLines: [
        { speaker: 'Rachel', en: 'David, the marketing vendor quoted twelve thousand dollars for our autumn brochure print run.', vi: 'David, bên nhà cung cấp báo giá 12.000 đô cho đợt in brochure mùa thu.' },
        { speaker: 'David', en: 'That exceeds our quarterly allocation by two thousand. Can we switch to digital booklets for half the audience?', vi: 'Con số đó vượt ngân sách quý 2.000 đô rồi. Ta chuyển sang bản điện tử cho nửa số khách được không?', isTrapNote: 'Ngân sách được duyệt = $12,000 - $2,000 = $10,000!' },
        { speaker: 'Rachel', en: 'Smart idea. Cutting the print volume trims the bill to eight thousand five hundred, leaving room for online ads.', vi: 'Ý hay. Giảm số lượng in đưa hóa đơn xuống còn 8.500 đô, dư tiền cho quảng cáo online.' },
        { speaker: 'David', en: 'Perfect. Send the revised invoice to Finance prior to Thursday noon.', vi: 'Tuyệt. Gửi hóa đơn sửa đổi sang phòng Tài chính trước trưa thứ Năm nhé.' }
      ],
      questions: [
        { id: 'l9-q1', category: 'listening', topic: 'TOEIC P3 · Tính toán ngân sách', prompt: 'What was the ORIGINAL quarterly allocation for printing?', options: ['$8,500', '$10,000', '$12,000', '$14,000'], correctIndex: 1, optionExplanations: ['Sai: $8,500 là giá sau khi giảm số lượng in.', 'Đúng: $12,000 vượt $2,000 → ngân sách ban đầu là $10,000.', 'Sai: $12,000 là báo giá ban đầu của nhà cung cấp.', 'Sai: Sai phép cộng.'], ruleSummary: 'exceeds X by Y → X = quoted - Y.', ieltsTip: 'TOEIC Part 3 rất thích bài toán trừ đơn giản.' },
        { id: 'l9-q2', category: 'listening', topic: 'TOEIC P3 · Giải pháp tiết kiệm', prompt: 'How do they plan to cut printing costs?', options: ['Cancel the launch completely', 'Use digital booklets for half the audience', 'Fire the marketing team', 'Raise ticket prices'], correctIndex: 1, optionExplanations: ['Sai: Không huỷ lễ ra mắt.', 'Đúng: "switch to digital booklets for half the audience".', 'Sai: Không nhắc sa thải.', 'Sai: Không nhắc tăng giá vé.'], ruleSummary: 'switch to = chuyển sang dùng.', ieltsTip: 'Ghi nhanh phương án chốt.' },
        { id: 'l9-q3', category: 'listening', topic: 'TOEIC P3 · Số tiền mới', prompt: 'What will the new print bill be?', options: ['$2,000', '$8,500', '$10,000', '$12,000'], correctIndex: 1, optionExplanations: ['Sai: $2,000 là mức vượt ngân sách.', 'Đúng: "trims the bill to eight thousand five hundred".', 'Sai: Ngân sách cũ.', 'Sai: Báo giá cũ.'], ruleSummary: 'trim the bill to = giảm hóa đơn xuống mức.', ieltsTip: 'Nghe kỹ động từ "trim / slash / cut".' },
        { id: 'l9-q4', category: 'listening', topic: 'TOEIC P3 · Hạn nộp', prompt: 'Where and when should Rachel send the revised invoice?', options: ['To HR by Monday', 'To Finance before Thursday noon', 'To the warehouse on Friday', 'To clients next month'], correctIndex: 1, optionExplanations: ['Sai: Sai phòng ban.', 'Đúng: "to Finance prior to Thursday noon."', 'Sai: Sai nơi và ngày.', 'Sai: Sai hoàn toàn.'], ruleSummary: 'prior to = before.', ieltsTip: 'Lưu ý paraphrase "prior to" → "before".' }
      ]
    },
    {
      id: 'l-10', stageId: 2, band: 'TOEIC 700+', section: 'TOEIC Part 4 · Thông báo sân bay',
      title: 'Thông báo đổi cổng bay & Hỗ trợ hành lý',
      description: 'Luyện nghe thông báo độc thoại TOEIC Part 4 với số hiệu chuyến bay, đổi cổng và voucher ăn uống.',
      scriptLines: [
        { speaker: 'Announcer', en: 'Attention passengers on Flight VN214 to Singapore. Your departure gate has moved from Gate 12 to Gate 19.', vi: 'Kính báo hành khách chuyến VN214 đi Singapore. Cổng khởi hành đã đổi từ Cổng 12 sang Cổng 19.', isTrapNote: 'Bẫy đổi cổng: 12 → 19.' },
        { speaker: 'Announcer', en: 'Because of incoming fog, boarding will now begin at 14:40 instead of 14:10.', vi: 'Do sương mù, giờ lên máy bay nay bắt đầu lúc 14:40 thay vì 14:10.' },
        { speaker: 'Announcer', en: 'Passengers holding Economy Flex or Business tickets may collect a complimentary meal voucher at Counter 3.', vi: 'Hành khách giữ vé Economy Flex hoặc Business có thể nhận phiếu ăn miễn phí tại Quầy 3.' }
      ],
      questions: [
        { id: 'l10-q1', category: 'listening', topic: 'TOEIC P4 · Đổi cổng', prompt: 'Which gate should passengers go to NOW?', options: ['Gate 3', 'Gate 12', 'Gate 14', 'Gate 19'], correctIndex: 3, optionExplanations: ['Sai: Số 3 là quầy nhận voucher.', 'Sai: Gate 12 là cổng CŨ.', 'Sai: Không có Gate 14.', 'Đúng: "moved from Gate 12 to Gate 19."'], ruleSummary: 'moved from A to B → chọn B.', ieltsTip: 'Mũi tên chuyển chỗ trong thông báo luôn là bẫy số 1.' },
        { id: 'l10-q2', category: 'listening', topic: 'TOEIC P4 · Nguyên nhân trễ', prompt: 'What caused the boarding delay?', options: ['Engine repair', 'Incoming fog', 'Missing crew', 'Power outage'], correctIndex: 1, optionExplanations: ['Sai: Không nhắc sửa động cơ.', 'Đúng: "Because of incoming fog...".', 'Sai: Không nhắc tổ bay.', 'Sai: Không nhắc mất điện.'], ruleSummary: 'Because of + N chỉ nguyên nhân.', ieltsTip: 'Nghe ngay sau "Because of / Due to".' },
        { id: 'l10-q3', category: 'listening', topic: 'TOEIC P4 · Giờ lên máy bay mới', prompt: 'When will boarding begin?', options: ['14:10', '14:20', '14:40', '15:10'], correctIndex: 2, optionExplanations: ['Sai: 14:10 là giờ cũ ("instead of 14:10").', 'Sai: Không nhắc.', 'Đúng: "will now begin at 14:40".', 'Sai: Không nhắc.'], ruleSummary: 'A instead of B → chọn A.', ieltsTip: 'Rất cẩn thận cặp số 14:10 vs 14:40.' },
        { id: 'l10-q4', category: 'listening', topic: 'TOEIC P4 · Voucher miễn phí', prompt: 'What does "complimentary" mean in this announcement?', options: ['Very expensive', 'Free of charge', 'Mandatory', 'Sold out'], correctIndex: 1, optionExplanations: ['Sai: Ngược nghĩa.', 'Đúng: "complimentary" (có chữ I!) = miễn phí tặng kèm.', 'Sai: Bắt buộc.', 'Sai: Hết hàng.'], ruleSummary: 'complimentary = free of charge (rất hay gặp ở TOEIC!).', ieltsTip: 'Phân biệt: complimentary (miễn phí/khen) vs complementary (bổ trợ).' }
      ]
    },
    {
      id: 'l-11', stageId: 4, band: '7.5', section: 'IELTS Section 3 · Phương pháp nghiên cứu',
      title: 'Phân tích Sai số Chọn mẫu (Sample Bias) trong khảo sát',
      description: 'Luyện nghe tranh luận học thuật giữa sinh viên và giảng viên về độ tin cậy dữ liệu.',
      scriptLines: [
        { speaker: 'Tutor', en: 'Your survey claims ninety percent of adults read daily. How did you recruit respondents?', vi: 'Khảo sát của em khẳng định 90% người trưởng thành đọc mỗi ngày. Em tuyển người trả lời bằng cách nào?' },
        { speaker: 'Student', en: 'We handed out questionnaires right outside the central library on Saturday morning.', vi: 'Tụi em phát phiếu ngay trước thư viện trung tâm vào sáng thứ Bảy ạ.', isTrapNote: 'Bẫy sai số chọn mẫu: khách trước thư viện vốn dĩ thích đọc sách!' },
        { speaker: 'Tutor', en: 'Ah, that explains the skew. Polling library visitors introduces selection bias; you should replicate the survey at transit hubs and online panels to ensure a representative sample.', vi: 'À, điều đó lý giải độ lệch. Khảo sát khách thư viện gây thiên lệch chọn mẫu; em nên lặp lại ở bến xe/ga tàu và khảo sát online để mẫu đại diện hơn.' }
      ],
      questions: [
        { id: 'l11-q1', category: 'listening', topic: 'IELTS S3 · Selection Bias', prompt: 'Why did the tutor question the 90% reading figure?', options: ['It was typed upside down', 'Library visitors are already more likely to read', 'The font was too small', 'Only children answered'], correctIndex: 1, optionExplanations: ['Sai: Không nhắc lỗi đánh máy.', 'Đúng: Lấy mẫu ngay ngoài thư viện gây selection bias (lệch kết quả).', 'Sai: Không nhắc cỡ chữ.', 'Sai: Không nói chỉ trẻ em.'], ruleSummary: 'selection bias = chọn mẫu không ngẫu nhiên làm lệch số liệu.', ieltsTip: 'Ý này cực kỳ đắt giá cho Reading/Listening Section 3.' },
        { id: 'l11-q2', category: 'listening', topic: 'IELTS S3 · Khắc phục', prompt: 'Where should the student collect additional responses?', options: ['Inside bookstores only', 'At transit hubs and online panels', 'From the same library desk', 'By guessing figures'], correctIndex: 1, optionExplanations: ['Sai: Hiệu sách cũng bị lệch giống thư viện.', 'Đúng: "at transit hubs and online panels to ensure a representative sample."', 'Sai: Lặp lại sai lầm cũ.', 'Sai: Phản khoa học.'], ruleSummary: 'representative sample = mẫu mang tính đại diện.', ieltsTip: 'Học cụm "representative sample" cho cả Writing Task 2.' },
        { id: 'l11-q3', category: 'listening', topic: 'IELTS S3 · Từ vựng', prompt: 'What does "skew" mean in this context?', options: ['Distortion / unfair slant in results', 'High speed', 'Paper thickness', 'Warm greeting'], correctIndex: 0, optionExplanations: ['Đúng: "skew" = sự bóp méo/nghiêng lệch của kết quả thống kê.', 'Sai: Sai nghĩa.', 'Sai: Sai nghĩa.', 'Sai: Sai nghĩa.'], ruleSummary: 'skew / bias = độ thiên lệch.', ieltsTip: 'Ghi nhớ cho Reading Passage 2–3.' },
        { id: 'l11-q4', category: 'listening', topic: 'IELTS S3 · Nghĩa "replicate"', prompt: 'What does "replicate the survey" mean?', options: ['Delete it', 'Repeat it using the improved method', 'Translate it to Latin', 'Hide the results'], correctIndex: 1, optionExplanations: ['Sai: Không xoá.', 'Đúng: "replicate" = thực hiện lặp lại nghiên cứu.', 'Sai: Không nhắc tiếng Latin.', 'Sai: Không giấu.'], ruleSummary: 'replicate a study = repeat a study.', ieltsTip: 'Động từ học thuật quen thuộc bậc đại học.' }
      ]
    },
    {
      id: 'l-12', stageId: 5, band: '8.5', section: 'IELTS Section 4 · Band 8.5 Lecture',
      title: 'Kinh tế học Hành vi: Lý thuyết "Cú hích" (Nudge Theory)',
      description: 'Bài giảng C2 về cách thiết kế lựa chọn mặc định giúp cải thiện hành vi cộng đồng mà không cần ép buộc.',
      scriptLines: [
        { speaker: 'Professor', en: 'Traditional policy often assumes citizens behave as purely rational calculators. Behavioural economics dismantles that comforting myth.', vi: 'Chính sách truyền thống thường giả định công dân hành xử hoàn toàn lý trí. Kinh tế học hành vi phá bỏ huyền thoại êm ái ấy.' },
        { speaker: 'Professor', en: 'Rather than imposing heavy fines, nudge theory subtly reshapes "choice architecture"—for instance, making green energy the default option while letting households opt out freely.', vi: 'Thay vì phạt nặng, thuyết cú hích tinh tế thiết kế lại "kiến trúc lựa chọn" — ví dụ đặt điện xanh làm mặc định nhưng vẫn cho hộ dân tự chọn rút ra.' },
        { speaker: 'Professor', en: 'Crucially, critics warn that nudges risk becoming manipulative unless policymakers uphold stringent transparency.', vi: 'Quan trọng hơn, giới phê bình cảnh báo cú hích dễ thành thao túng trừ khi nhà hoạch định giữ minh bạch nghiêm ngặt.' }
      ],
      questions: [
        { id: 'l12-q1', category: 'listening', topic: 'IELTS S4 · Phản biện giả định cũ', prompt: 'What assumption does behavioural economics challenge?', options: ['Humans always make purely rational calculations', 'Electricity is free', 'Cities have zero traffic', 'Taxes never exist'], correctIndex: 0, optionExplanations: ['Đúng: "...dismantles that comforting myth" (giả định con người luôn tính toán lý trí tuyệt đối).', 'Sai: Không nhắc.', 'Sai: Không nhắc.', 'Sai: Không nhắc.'], ruleSummary: 'dismantle a myth = bác bỏ một quan niệm sai lầm phổ biến.', ieltsTip: 'Cụm C2 cực hay cho IELTS Writing.' },
        { id: 'l12-q2', category: 'listening', topic: 'IELTS S4 · Ví dụ mặc định', prompt: 'How does the default-option nudge respect freedom?', options: ['It bans moving homes', 'Households can still opt out freely', 'It charges double fines', 'It hides electricity bills'], correctIndex: 1, optionExplanations: ['Sai: Không cấm.', 'Đúng: "...while letting households opt out freely."', 'Sai: Ngược nghĩa.', 'Sai: Ngược yêu cầu minh bạch.'], ruleSummary: 'opt out = chủ động rút khỏi tùy chọn mặc định.', ieltsTip: 'Cặp trái nghĩa: opt in ↔ opt out.' },
        { id: 'l12-q3', category: 'listening', topic: 'IELTS S4 · Rủi ro đạo đức', prompt: 'What safeguard must accompany nudges?', options: ['Complete secrecy', 'Stringent transparency', 'Mandatory imprisonment', 'Eliminating choices'], correctIndex: 1, optionExplanations: ['Sai: Ngược nghĩa hoàn toàn.', 'Đúng: "unless policymakers uphold stringent transparency."', 'Sai: Sai hoàn toàn.', 'Sai: Trái nguyên tắc nudge.'], ruleSummary: 'unless + S + V = if not.', ieltsTip: 'Đọc kỹ từ điều kiện phủ định "unless".' },
        { id: 'l12-q4', category: 'listening', topic: 'IELTS S4 · Từ vựng C2', prompt: 'Here "stringent" means:', options: ['Very loose', 'Strict and rigorous', 'Confusing', 'Expensive'], correctIndex: 1, optionExplanations: ['Sai: Trái nghĩa.', 'Đúng: "stringent transparency/rules" = nghiêm ngặt, chặt chẽ.', 'Sai: Sai nghĩa.', 'Sai: Sai nghĩa.'], ruleSummary: 'stringent = strict, rigorous.', ieltsTip: 'Nâng cấp "strict rules" thành "stringent regulations".' }
      ]
    }
  ].forEach((l) => { if (!S.listening.comprehension.some((x) => x.id === l.id)) S.listening.comprehension.push(l); });

  // +10 Speaking IPA Word Drills (total 35)
  [
    { id: 'sw-106', stageId: 1, band: '2.5', word: 'Wednesday', ipa: '/ˈwenz.deɪ/', stressGuide: '2 âm tiết — chữ "d" đầu CÂM', commonVnError: 'Đọc thành 3 âm "Wéd-nét-đây".', meaning: 'thứ Tư', sampleSentence: 'The club meets on Wednesday evening.' },
    { id: 'sw-107', stageId: 1, band: '3.0', word: 'February', ipa: '/ˈfeb.ru.ər.i/', stressGuide: 'Nhấn âm 1 /ˈfeb/', commonVnError: 'Quên âm /r/ hoặc nhấn nhầm cuối.', meaning: 'tháng Hai', sampleSentence: 'I plan to test next February.' },
    { id: 'sw-206', stageId: 2, band: '4.5', word: 'invoice', ipa: '/ˈɪn.vɔɪs/', stressGuide: 'Nhấn âm 1 — giữ /s/ cuối', commonVnError: 'Mất âm /s/ cuối.', meaning: 'hóa đơn', sampleSentence: 'Please email the revised invoice.' },
    { id: 'sw-207', stageId: 2, band: '5.0', word: 'pronunciation', ipa: '/prəˌnʌn.siˈeɪ.ʃən/', stressGuide: 'Nhấn âm 4 /-ˈeɪ-/', commonVnError: 'Đọc lẫn "pro-NOUN-ciation" (sai chính tả!).', meaning: 'cách phát âm', sampleSentence: 'Clear pronunciation boosts Band 8.' },
    { id: 'sw-306', stageId: 3, band: '6.0', word: 'compliance', ipa: '/kəmˈplaɪ.əns/', stressGuide: 'Nhấn âm 2 /ˈplaɪ/', commonVnError: 'Đọc thành /kɒm-pli-ần/.', meaning: 'sự tuân thủ', sampleSentence: 'Full compliance prevents legal risk.' },
    { id: 'sw-307', stageId: 3, band: '6.5', word: 'queue', ipa: '/kjuː/', stressGuide: '1 âm tiết — đồng âm với chữ "Q"!', commonVnError: 'Đọc thành "que-ue".', meaning: 'hàng chờ', sampleSentence: 'Digital check-ins eliminate long queues.' },
    { id: 'sw-406', stageId: 4, band: '7.0', word: 'anxious', ipa: '/ˈæŋk.ʃəs/', stressGuide: 'Nhấn âm 1 — âm /ʃ/ giữa', commonVnError: 'Đọc thành /an-xí-ớt/.', meaning: 'lo âu', sampleSentence: 'Mock tests reduce feeling anxious.' },
    { id: 'sw-407', stageId: 4, band: '7.5', word: 'phenomenon', ipa: '/fəˈnɒm.ɪ.nən/', stressGuide: 'Nhấn âm 2 /ˈnɒm/', commonVnError: 'Nhấn nhầm âm 1.', meaning: 'hiện tượng', sampleSentence: 'This phenomenon warrants deep study.' },
    { id: 'sw-506', stageId: 5, band: '8.0', word: 'epitome', ipa: '/ɪˈpɪt.ə.mi/', stressGuide: '4 âm tiết — đuôi đọc /mi/!', commonVnError: 'Đọc thành "e-pi-tôm".', meaning: 'hiện thân tiêu biểu', sampleSentence: 'She is the epitome of discipline.' },
    { id: 'sw-507', stageId: 5, band: '8.5', word: 'hyperbole', ipa: '/haɪˈpɜː.bə.li/', stressGuide: '4 âm tiết — đuôi đọc /li/!', commonVnError: 'Đọc thành "hai-pơ-bôn".', meaning: 'lối nói cường điệu', sampleSentence: 'Avoid hyperbole in Task 2 essays.' }
  ].forEach((w) => { if (!S.speakingWordDrills.some((x) => x.id === w.id)) S.speakingWordDrills.push(w); });

  // +10 Speaking Shadowing Sentences (total 30)
  [
    { id: 'ss-105', stageId: 1, band: '2.5', en: 'I enjoy listening to slow English podcasts.', vi: 'Tôi thích nghe podcast tiếng Anh chậm.', chunking: 'I enjoy listening / to slow English podcasts.', intonationTip: 'Nhấn từ "slow" và "podcasts".' },
    { id: 'ss-106', stageId: 1, band: '3.0', en: 'Could you please repeat that phone number?', vi: 'Bạn lặp lại số điện thoại đó được không?', chunking: 'Could you please / repeat that phone number?', intonationTip: 'Câu hỏi Yes/No lên giọng nhẹ cuối câu ("number ↗").' },
    { id: 'ss-205', stageId: 2, band: '4.5', en: 'Please attach original receipts before Friday noon.', vi: 'Vui lòng đính kèm hóa đơn gốc trước trưa thứ Sáu.', chunking: 'Please attach / original receipts / before Friday noon.', intonationTip: 'Phát âm rõ đuôi /s/ của "receipts".' },
    { id: 'ss-206', stageId: 2, band: '5.0', en: 'Our team aims to meet the deadline comfortably.', vi: 'Nhóm chúng tôi hướng tới kịp hạn một cách thoải mái.', chunking: 'Our team aims / to meet the deadline / comfortably.', intonationTip: 'Đọc gọn "comfortably" 3 âm tiết chính.' },
    { id: 'ss-305', stageId: 3, band: '6.0', en: 'Quality of review beats quantity of mock tests.', vi: 'Chất lượng xem lại thắng số lượng đề thi thử.', chunking: 'Quality of review / beats quantity / of mock tests.', intonationTip: 'Nhấn tương phản vào "Quality" và "quantity".' },
    { id: 'ss-306', stageId: 3, band: '6.5', en: 'We apologise for the delay and waived the fee.', vi: 'Chúng tôi xin lỗi vì trễ hẹn và miễn phí vận chuyển.', chunking: 'We apologise for the delay / and waived the fee.', intonationTip: 'Giọng lịch sự ấm áp, nhấn nhẹ "waived the fee".' },
    { id: 'ss-405', stageId: 4, band: '7.0', en: 'Polling library visitors inevitably introduces selection bias.', vi: 'Khảo sát khách thư viện tất yếu gây thiên lệch chọn mẫu.', chunking: 'Polling library visitors / inevitably introduces / selection bias.', intonationTip: 'Nhấn rõ "inevitably" và "selection bias".' },
    { id: 'ss-406', stageId: 4, band: '7.5', en: 'Nudges work best when upheld by strict transparency.', vi: 'Cú hích hiệu quả nhất khi đi kèm minh bạch chặt chẽ.', chunking: 'Nudges work best / when upheld by / strict transparency.', intonationTip: 'Ngắt nhẹ trước "when upheld by".' },
    { id: 'ss-505', stageId: 5, band: '8.0', en: 'Prize precision and clarity over showy complexity.', vi: 'Hãy đề cao sự chính xác rõ ràng hơn phức tạp phô trương.', chunking: 'Prize precision and clarity / over showy complexity.', intonationTip: 'Nhấn rõ âm /p/ và đối lập "precision" vs "showy".' },
    { id: 'ss-506', stageId: 5, band: '8.5', en: 'Economic progress must not come at the expense of equity.', vi: 'Tăng trưởng kinh tế không được đánh đổi bằng sự công bằng.', chunking: 'Economic progress / must not come / at the expense of equity.', intonationTip: 'Nhấn chắc "must not come" và hạ giọng trang trọng cuối câu.' }
  ].forEach((s) => { if (!S.speakingSentenceDrills.some((x) => x.id === s.id)) S.speakingSentenceDrills.push(s); });

  // +4 Speaking Full Modules (total 12)
  [
    {
      id: 's-9', stageId: 2, band: '5.0 → 6.5', part: 'Part 1 · Work & Time',
      title: 'Managing Busy Days & Deadlines',
      prompt: 'How do you usually organise your day when you have many tasks?',
      cueBullets: ['Nêu công cụ/thói quen lập danh sách', 'Nhắc cách ưu tiên việc quan trọng trước', 'Thêm 1 mẹo giảm căng thẳng'],
      structureGuide: ['Bước 1: When my schedule gets hectic, I ...', 'Bước 2: First, I prioritise ... before tackling ...', 'Bước 3: This keeps stress low and prevents ...'],
      targetKeywords: ['hectic', 'prioritise', 'deadline', 'checklist', 'productive', 'overwhelmed'],
      sampleBand6: 'When I am busy, I write a list on paper. I do hard jobs first and easy jobs later. That helps me finish on time and not feel too worried.',
      sampleBand8: 'Whenever my schedule gets hectic, I spend five minutes drafting a concise checklist and ranking tasks by urgency. I usually tackle demanding work in the morning when my focus peaks, leaving routine emails for the afternoon. That simple rhythm prevents me from feeling overwhelmed and helps me hit deadlines comfortably.',
      whyBand8Wins: ['Nâng từ: "busy" → "hectic"; "hard jobs" → "demanding work"; "finish on time" → "hit deadlines comfortably".', 'Dùng cấu trúc phân từ "leaving routine emails...".'],
      shadowSentences: ['Whenever my schedule gets hectic, I rank tasks by urgency.', 'I tackle demanding work when my focus peaks.', 'That rhythm helps me hit deadlines comfortably.']
    },
    {
      id: 's-10', stageId: 3, band: '6.5 → 7.5', part: 'Part 2 · Cue Card',
      title: 'Describe a Memorable Journey You Took',
      prompt: 'Describe a trip or journey that left a strong impression on you.',
      cueBullets: ['Where you went and with whom', 'What unexpected thing happened', 'How you adapted', 'Why you still remember it'],
      structureGuide: ['Bước 1 (Bối cảnh Past Continuous): Last autumn, I was travelling to ...', 'Bước 2 (Biến cố): Unfortunately, ... had delayed ...', 'Bước 3 (Kết & Cảm xúc): Despite the setback, ...'],
      targetKeywords: ['memorable', 'itinerary', 'delayed', 'unexpected', 'adapt', 'hospitality'],
      sampleBand6: 'Last year I went to Da Lat by bus. It rained heavily so the bus arrived late. However, a friendly cafe owner helped us and we drank warm tea. I really liked that trip.',
      sampleBand8: 'Last autumn, I took an overnight journey to Da Lat that turned out far more memorable than planned. Mid-route, a heavy downpour delayed our bus by three hours, forcing us to scrap our original itinerary. Rather than complaining, we took shelter in a tiny wooden café where the host treated us to hot ginger tea and local stories. That unexpected detour taught me how warmth and adaptability often outweigh rigid plans.',
      whyBand8Wins: ['Đa dạng thì và cấu trúc: "forcing us to scrap", "Rather than complaining".', 'Từ vựng gợi hình: "overnight journey", "heavy downpour", "unexpected detour".'],
      shadowSentences: ['A heavy downpour forced us to scrap our original itinerary.', 'Rather than complaining, we sheltered in a tiny wooden café.', 'Warmth and adaptability often outweigh rigid plans.']
    },
    {
      id: 's-11', stageId: 4, band: '7.5 → 8.0', part: 'Part 3 · Consumerism',
      title: 'Online Shopping & Impulse Spending',
      prompt: 'Has online shopping encouraged people to buy things they do not truly need?',
      cueBullets: ['Thừa nhận mặt tiện lợi trước (Concession)', 'Giải thích cơ chế kích thích mua bốc đồng', 'Đề xuất thói quen tiêu dùng có ý thức'],
      structureGuide: ['Bước 1: Admittedly, e-commerce offers ..., yet ...', 'Bước 2: Flash sales and frictionless checkout trigger ...', 'Bước 3: Adopting a 24-hour pause helps curb ...'],
      targetKeywords: ['frictionless', 'impulse', 'curb', 'convenience', 'mindful', 'ephemeral'],
      sampleBand6: 'Yes, online shopping makes people buy too much because it is very easy and there are many discounts. People should think carefully before ordering.',
      sampleBand8: 'Admittedly, e-commerce delivers unmatched convenience, yet one-click checkouts and countdown flash sales undeniably fuel impulse spending. Because payment feels virtually frictionless, buyers rarely pause to evaluate whether a purchase serves a lasting need or merely satisfies an ephemeral urge. Implementing a simple twenty-four-hour cooling-off rule can remarkably curb wasteful consumption.',
      whyBand8Wins: ['Chính xác sắc thái tâm lý: "virtually frictionless", "ephemeral urge", "cooling-off rule".', 'Nhượng bộ mượt bằng "Admittedly..., yet...".'],
      shadowSentences: ['One-click checkouts and flash sales undeniably fuel impulse spending.', 'Buyers rarely distinguish a lasting need from an ephemeral urge.', 'A twenty-four-hour cooling-off rule curbs wasteful consumption.']
    },
    {
      id: 's-12', stageId: 5, band: '8.0–8.5', part: 'Part 3 · Band 8.5',
      title: 'Globalisation & Preserving Local Languages',
      prompt: 'Does the dominance of English threaten smaller native languages worldwide?',
      cueBullets: ['Nêu góc nhìn 2 chiều cân bằng (nuanced)', 'Phân tích lợi ích giao thương vs nguy cơ mai một văn hóa', 'Đưa giải pháp song ngữ bảo tồn'],
      structureGuide: ['Bước 1: While English unquestionably serves as ..., it need not ...', 'Bước 2: The real risk emerges when ...', 'Bước 3: Bilingual education reconciles ... with ...'],
      targetKeywords: ['lingua franca', 'heritage', 'erosion', 'reconcile', 'vital', 'bilingual'],
      sampleBand6: 'English is very useful for work, so many young people stop speaking local languages. That is sad because culture might be lost. Schools should teach both.',
      sampleBand8: 'While English unquestionably functions as the modern lingua franca for science and commerce, its global reach need not trigger linguistic erosion. Danger arises primarily when institutions treat native tongues as inferior rather than complementary. A pragmatic solution is robust bilingual education: equipping youth with fluent English for international mobility, albeit while actively safeguarding local heritage languages at home and in media.',
      whyBand8Wins: ['Thuật ngữ chuẩn học thuật: "lingua franca", "linguistic erosion", "international mobility".', 'Đảo sắc thái tinh tế với "need not" và "albeit while".'],
      shadowSentences: ['English functions as the modern lingua franca for science and commerce.', 'Danger arises when native tongues are treated as inferior.', 'Robust bilingual education reconciles global mobility with local heritage.']
    }
  ].forEach((m) => { if (!S.speaking.some((x) => x.id === m.id)) S.speaking.push(m); });

  // +4 Reading Passages (total 12)
  [
    {
      id: 'r-9', stageId: 3, band: 'TOEIC 750+', title: 'Double Passage: Delayed Shipment & Supplier Reply',
      subtitle: 'Luyện TOEIC Part 7 đối chiếu thông tin giữa 2 email thương mại thực tế.',
      paragraphs: [
        { label: 'A', text: '[From: Metro Retail] We ordered 500 ceramic mugs on April 2 for delivery by April 18. Tracking shows the consignment is still pending clearance at Harbour Port.' },
        { label: 'B', text: '[From: Apex Ceramics] Thank you for alerting us. Severe coastal fog delayed port clearance by 48 hours. We have already arranged express ground haulage at no extra charge.' },
        { label: 'C', text: '[From: Apex Ceramics] Updated arrival is April 20 by 10:00 a.m. Additionally, a 10% goodwill discount will be applied automatically to your May invoice.' }
      ],
      paraphraseMap: [
        { questionTerm: 'consignment', passageTerm: 'shipment / order', meaning: 'Lô hàng' },
        { questionTerm: 'free of charge', passageTerm: 'at no extra charge', meaning: 'Miễn phí phát sinh' },
        { questionTerm: 'discount on next bill', passageTerm: '10% applied to May invoice', meaning: 'Giảm giá vào hóa đơn sau' }
      ],
      questions: [
        { id: 'r9-q1', category: 'reading', topic: 'TOEIC P7 · Trễ bao lâu', prompt: 'How many days later than originally requested will the mugs arrive?', options: ['One day', 'Two days', 'Five days', 'Ten days'], correctIndex: 1, optionExplanations: ['Sai: 18 → 20 là 2 ngày.', 'Đúng: Yêu cầu 18/4, cập nhật 20/4 → trễ 2 ngày (48 giờ).', 'Sai: Không phải 5 ngày.', 'Sai: Không phải 10 ngày.'], ruleSummary: 'Đối chiếu mốc gốc ở [A] với mốc mới ở [C].', ieltsTip: 'Đọc cả 2 email trước khi làm bài tổng hợp.' },
        { id: 'r9-q2', category: 'reading', topic: 'TOEIC P7 · Giải pháp bù đắp', prompt: 'What did Apex Ceramics offer at NO extra cost?', options: ['Free ceramic plates', 'Express ground transport', 'A new warehouse', 'A plane ticket'], correctIndex: 1, optionExplanations: ['Sai: Không tặng đĩa.', 'Đúng: "express ground haulage at no extra charge".', 'Sai: Không nhắc.', 'Sai: Không nhắc.'], ruleSummary: 'haulage = freight / ground transport.', ieltsTip: 'Gặp từ mới ngành vận tải → đoán từ ngữ cảnh port/delivery.' },
        { id: 'r9-q3', category: 'reading', topic: 'TOEIC P7 · Giảm giá', prompt: 'Where will the 10% goodwill discount appear?', options: ['Cash envelope', 'The May invoice', 'Airport voucher', 'Staff salary'], correctIndex: 1, optionExplanations: ['Sai: Không trả tiền mặt.', 'Đúng: "...applied automatically to your May invoice."', 'Sai: Không liên quan.', 'Sai: Không liên quan.'], ruleSummary: 'applied to an invoice = trừ thẳng vào hóa đơn.', ieltsTip: 'Chú ý trạng từ "automatically" (khách không cần xin lại).' },
        { id: 'r9-q4', category: 'reading', topic: 'TOEIC P7 · Nguyên nhân', prompt: 'What caused the delay at Harbour Port?', options: ['Strike', 'Severe coastal fog', 'Wrong address', 'Missing payment'], correctIndex: 1, optionExplanations: ['Sai: Không đình công.', 'Đúng: "Severe coastal fog delayed port clearance".', 'Sai: Không sai địa chỉ.', 'Sai: Không thiếu tiền.'], ruleSummary: 'Đọc đoạn [B] để bắt nguyên nhân.', ieltsTip: 'Cảnh giác không nhầm tên cảng với nguyên nhân.' }
      ]
    },
    {
      id: 'r-10', stageId: 3, band: '6.5–7.0', title: 'Vertical Farming and Urban Food Security',
      subtitle: 'IELTS Passage 2: Phân tích lợi ích sinh thái và giới hạn chi phí điện năng.',
      paragraphs: [
        { label: 'A', text: 'Vertical farming grows leafy greens inside stacked indoor shelves using LED lighting and recycled water. Proponents note it uses up to 90% less water than open fields and eliminates pesticide runoff.' },
        { label: 'B', text: 'However, high electricity bills remain a formidable hurdle. Unlike sunlight, indoor LEDs demand continuous power, making staples such as wheat or rice economically unviable indoors.' },
        { label: 'C', text: 'Consequently, urban farms are best viewed as a resilient complement to regional agriculture rather than a wholesale replacement.' }
      ],
      paraphraseMap: [
        { questionTerm: 'formidable hurdle', passageTerm: 'major obstacle', meaning: 'Rào cản lớn' },
        { questionTerm: 'staples', passageTerm: 'basic foods (wheat, rice)', meaning: 'Lương thực thiết yếu' },
        { questionTerm: 'wholesale replacement', passageTerm: 'complete substitute', meaning: 'Thay thế hoàn toàn' }
      ],
      questions: [
        { id: 'r10-q1', category: 'reading', topic: 'TFNG · Tiết kiệm nước', prompt: 'Vertical farming consumes more water than traditional open-field agriculture.', options: ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE in dry climates'], correctIndex: 1, optionExplanations: ['Sai: Ngược nghĩa hoàn toàn.', 'Đúng: FALSE — dùng ít hơn tới 90% lượng nước.', 'Sai: Số liệu nêu rõ.', 'Sai: Không đề cập.'], ruleSummary: 'up to 90% less = giảm tới 90%.', ieltsTip: 'Soi kỹ từ "less" vs "more" trong TFNG.' },
        { id: 'r10-q2', category: 'reading', topic: 'Chi phí năng lượng', prompt: 'Why are wheat and rice currently unviable in vertical farms?', options: ['People dislike wheat', 'Continuous LED electricity costs are too high', 'They need pesticides', 'Shelves are too short'], correctIndex: 1, optionExplanations: ['Sai: Không nói.', 'Đúng: "indoor LEDs demand continuous power, making staples... unviable".', 'Sai: Không nhắc.', 'Sai: Không nhắc.'], ruleSummary: 'economically unviable = không hiệu quả về kinh tế.', ieltsTip: 'Học cặp trái nghĩa: viable ↔ unviable.' },
        { id: 'r10-q3', category: 'reading', topic: 'Kết luận tác giả', prompt: 'How should vertical farms be regarded?', options: ['A complete replacement for all farms', 'A complement to regional farming', 'An illegal experiment', 'A tourist museum only'], correctIndex: 1, optionExplanations: ['Sai: Bị bác bỏ ("rather than a wholesale replacement").', 'Đúng: "...as a resilient complement to regional agriculture".', 'Sai: Sai.', 'Sai: Sai.'], ruleSummary: 'X as a complement to Y rather than replacement.', ieltsTip: 'Mô hình kết luận cân bằng điển hình của IELTS!' },
        { id: 'r10-q4', category: 'reading', topic: 'Từ vựng ngữ cảnh', prompt: 'In paragraph [B], "staples" means:', options: ['Office metal clips', 'Basic everyday food crops', 'Expensive desserts', 'Water pumps'], correctIndex: 1, optionExplanations: ['Sai: Nghĩa văn phòng phẩm không hợp với "wheat or rice".', 'Đúng: Lúa mì, gạo là lương thực cơ bản.', 'Sai: Sai.', 'Sai: Sai.'], ruleSummary: 'staple food = lương thực thiết yếu.', ieltsTip: 'Kiểm tra ngữ cảnh cho từ đa nghĩa.' }
      ]
    },
    {
      id: 'r-11', stageId: 4, band: '7.5', title: 'The Architecture of Habit Loops',
      subtitle: 'IELTS Passage 3: Phân tích cơ chế thần kinh Cue–Routine–Reward.',
      paragraphs: [
        { label: 'A', text: 'Behavioural psychologists observe that nearly half of everyday choices operate on autopilot through a three-part loop: cue, routine, and reward.' },
        { label: 'B', text: 'When learners attempt to break an unproductive habit simply by relying on sheer willpower, relapse often occurs under stress. Redesigning the cue—such as placing a study notebook on the desk and silencing phone alerts—proves far more durable.' },
        { label: 'C', text: 'Over time, modest immediate rewards like watching a streak counter climb reinforce neural pathways until studying feels effortless rather than forced.' }
      ],
      paraphraseMap: [
        { questionTerm: 'autopilot', passageTerm: 'automatic / unconscious', meaning: 'Tự động vô thức' },
        { questionTerm: 'relapse', passageTerm: 'return to old bad habit', meaning: 'Tái phạm thói quen cũ' },
        { questionTerm: 'durable', passageTerm: 'long-lasting', meaning: 'Bền vững lâu dài' }
      ],
      questions: [
        { id: 'r11-q1', category: 'reading', topic: 'Tỷ lệ thói quen tự động', prompt: 'Roughly what fraction of daily actions run automatically?', options: ['Nearly 10%', 'Nearly half (50%)', 'Exactly 100%', 'Zero'], correctIndex: 1, optionExplanations: ['Sai: Không nhắc 10%.', 'Đúng: "nearly half of everyday choices operate on autopilot".', 'Sai: Quá cực đoan.', 'Sai: Sai.'], ruleSummary: 'nearly half = roughly 50%.', ieltsTip: 'Paraphrase số liệu đơn giản sang phần trăm.' },
        { id: 'r11-q2', category: 'reading', topic: 'Hạn chế của ý chí suông', prompt: 'When does relying ONLY on willpower frequently fail?', options: ['Under stress', 'During deep sleep', 'In libraries', 'On sunny days'], correctIndex: 0, optionExplanations: ['Đúng: "...relapse often occurs under stress."', 'Sai: Không nhắc.', 'Sai: Không nhắc.', 'Sai: Không nhắc.'], ruleSummary: 'relapse = quay lại thói quen cũ.', ieltsTip: 'Áp dụng thật: dọn môi trường học tốt hơn gồng ý chí!' },
        { id: 'r11-q3', category: 'reading', topic: 'Giải pháp bền vững hơn', prompt: 'What proves more durable than sheer willpower?', options: ['Redesigning environmental cues', 'Studying once a month', 'Buying louder phones', 'Skipping rewards'], correctIndex: 0, optionExplanations: ['Đúng: "Redesigning the cue... proves far more durable."', 'Sai: Sai.', 'Sai: Ngược nghĩa.', 'Sai: Đoạn [C] ủng hộ phần thưởng nhỏ.'], ruleSummary: 'redesign the cue = thay đổi tín hiệu môi trường.', ieltsTip: 'Đọc kỹ câu nêu giải pháp so sánh.' },
        { id: 'r11-q4', category: 'reading', topic: 'Tác dụng của Streak Counter', prompt: 'According to paragraph [C], why do small rewards help?', options: ['They replace sleep', 'They reinforce neural pathways until habits feel natural', 'They make exams shorter', 'They remove grammar rules'], correctIndex: 1, optionExplanations: ['Sai: Sai.', 'Đúng: "...reinforce neural pathways until studying feels effortless".', 'Sai: Sai.', 'Sai: Sai.'], ruleSummary: 'reinforce = strengthen.', ieltsTip: 'Hiểu đúng động từ C1 "reinforce".' }
      ]
    },
    {
      id: 'r-12', stageId: 5, band: '8.0–8.5', title: 'The Economics of Attention in the Platform Era',
      subtitle: 'Passage 3 Band 8.5: Phân tích cấu trúc thương mại hóa sự chú ý và tư duy phản biện C2.',
      paragraphs: [
        { label: 'A', text: 'In an era of abundant information, scarcity has migrated from data itself to human attention. Digital platforms monetise dwell time, incentivising outrage and novelty over calm reflection.' },
        { label: 'B', text: 'Consequently, users who passively accept algorithmic feeds frequently endure fragmented concentration—a subtle cognitive tax seldom visible on a monthly bill.' },
        { label: 'C', text: 'Reclaiming focus therefore requires deliberate friction: scheduling offline reading blocks, curating trusted sources, and treating attention as a finite asset worthy of rigorous stewardship.' }
      ],
      paraphraseMap: [
        { questionTerm: 'moved', passageTerm: 'migrated', meaning: 'Dịch chuyển sang' },
        { questionTerm: 'earn money from', passageTerm: 'monetise', meaning: 'Kiếm tiền/thương mại hóa từ' },
        { questionTerm: 'careful management', passageTerm: 'rigorous stewardship', meaning: 'Quản trị nghiêm túc' }
      ],
      questions: [
        { id: 'r12-q1', category: 'reading', topic: 'Nghịch lý khan hiếm', prompt: 'What has become the truly scarce resource in the digital era?', options: ['Data storage', 'Human attention', 'Wi-Fi cables', 'News headlines'], correctIndex: 1, optionExplanations: ['Sai: Thông tin nay rất dồi dào ("abundant").', 'Đúng: "scarcity has migrated from data itself to human attention."', 'Sai: Không nhắc.', 'Sai: Không nhắc.'], ruleSummary: 'abundant (dồi dào) ↔ scarce (khan hiếm).', ieltsTip: 'Đoạn [A] Band 8.5 luôn đặt cặp đối lập sắc nét.' },
        { id: 'r12-q2', category: 'reading', topic: 'Ẩn dụ "cognitive tax"', prompt: 'What does "a subtle cognitive tax" refer to?', options: ['An internet bill fee', 'Fragmented concentration paid mentally', 'Income tax on engineers', 'A laptop warranty'], correctIndex: 1, optionExplanations: ['Sai: Câu nói rõ "seldom visible on a monthly bill".', 'Đúng: Cái giá tinh thần là sự tập trung bị vụn vỡ.', 'Sai: Nghĩa đen sai.', 'Sai: Sai.'], ruleSummary: 'Hiểu nghĩa ẩn dụ trong Passage 3.', ieltsTip: 'Khi gặp phép ẩn dụ, đọc cụm đứng ngay trước dấu gạch ngang.' },
        { id: 'r12-q3', category: 'reading', topic: 'Nghĩa "deliberate friction"', prompt: 'Which action best illustrates "deliberate friction"?', options: ['Enabling every push alert', 'Scheduling offline reading blocks intentionally', 'Auto-playing infinite videos', 'Multitasking during lectures'], correctIndex: 1, optionExplanations: ['Sai: Ngược nghĩa.', 'Đúng: Chủ động tạo khoảng nghỉ/rào cản có ích để bảo vệ sự chú ý.', 'Sai: Gây xao nhãng thêm.', 'Sai: Làm giảm tập trung.'], ruleSummary: 'deliberate = intentional / purposeful.', ieltsTip: 'Suy luận ví dụ khớp khái niệm trừu tượng.' },
        { id: 'r12-q4', category: 'reading', topic: 'Từ vựng C2 "stewardship"', prompt: 'Here "rigorous stewardship" means:', options: ['Careless neglect', 'Responsible, disciplined management', 'Temporary anger', 'Public advertising'], correctIndex: 1, optionExplanations: ['Sai: Trái nghĩa.', 'Đúng: Quản lý, giữ gìn có trách nhiệm như tài sản quý.', 'Sai: Sai.', 'Sai: Sai.'], ruleSummary: 'stewardship = careful and responsible management.', ieltsTip: 'Cụm C2 tuyệt đẹp cho Writing Task 2 về môi trường & công nghệ!' }
      ]
    }
  ].forEach((r) => { if (!S.reading.some((x) => x.id === r.id)) S.reading.push(r); });

  // +4 Writing Prompts (total 12)
  [
    {
      id: 'w-9', stageId: 3, band: 'TOEIC 750+', taskType: 'TOEIC Business Email',
      title: 'Viết email chuyên nghiệp phản hồi lô hàng giao trễ 48 giờ',
      minWords: 120,
      prompt: 'You work in Customer Logistics at Apex Ceramics. Write a polite business email to a retail client explaining that their order of 500 mugs will arrive 2 days late due to port fog, offering free express shipping and a 10% discount on the next invoice.',
      structureOutline: ['Greeting + Reference (#Order)', 'Apology + Clear reason (port fog)', 'Action taken (express haulage at no extra charge) + Compensation (10% discount)', 'Polite closing ("We look forward to serving you...")'],
      band8Phrases: ['apologise for the inconvenience', 'due to unforeseen weather', 'at no extra charge', 'look forward to serving', 'goodwill discount'],
      modelBand6: 'Dear Client, Sorry your mugs are late 2 days because of fog at the port. We will ship fast for free and give 10% off next bill. Thank you for waiting.',
      modelBand8: 'Dear Purchasing Team,\n\nThank you for your recent order (#4421) for 500 ceramic mugs. I am writing to apologise sincerely for an unexpected forty-eight-hour delay caused by severe coastal fog at Harbour Port, which temporarily halted customs clearance.\n\nTo minimise disruption to your store, we have arranged express ground haulage at no extra charge; your full consignment is now scheduled to arrive on April 20 by 10:00 a.m. Additionally, a 10% goodwill discount will automatically appear on your May invoice.\n\nWe appreciate your continued partnership and look forward to serving you promptly. Should you require any updates, please reply directly to this email.\n\nBest regards,\nCustomer Logistics Team',
      upgradeNotes: ['Dùng đúng giọng trang trọng ETS: "minimise disruption", "at no extra charge", đảo ngữ "Should you require...".', 'Đúng cấu trúc "look forward to + V-ing".']
    },
    {
      id: 'w-10', stageId: 3, band: '6.5–7.5', taskType: 'IELTS Task 1 (Map Comparison)',
      title: 'So sánh bản đồ: Trung tâm Thị trấn Riverside (1995 vs 2025)',
      minWords: 150,
      prompt: 'Describe the major changes to Riverside Town Centre between 1995 and 2025. In 1995, the town had a small market square, farmland in the north, a single narrow bridge, and open car parks. By 2025, farmland was converted into a Science Park, the market became a pedestrian plaza, a second cycle-friendly bridge was built, and car parks became a solar bus hub.',
      processSteps: ['North: Farmland (1995) → Science Park (2025)', 'Centre: Market square → Pedestrian plaza', 'River: 1 narrow bridge → 2 bridges (cycle lane)', 'South: Open car parks → Solar bus hub'],
      structureOutline: ['Intro: Paraphrase ("The two maps illustrate the transformation of...")', 'Overview: Xu hướng chung (chuyển đổi nông nghiệp/xe hơi sang công nghệ & giao thông xanh).', 'Body 1: Thay đổi phía Bắc & Trung tâm (was converted into, replaced by).', 'Body 2: Cầu & Khu phía Nam (erected, transformed into).'],
      band8Phrases: ['underwent substantial transformation', 'was converted into', 'gave way to', 'to the north of', 'pedestrianised'],
      modelBand6: 'The maps show Riverside from 1995 to 2025. In the north farmland became a Science Park. The market became a plaza. They built a new bridge and made a bus hub instead of car parks.',
      modelBand8: 'The two maps illustrate the transformation of Riverside Town Centre between 1995 and 2025. Overall, the town underwent a marked shift from an agricultural, car-dominated layout toward a modernised, transit-friendly hub.\n\nTo the north, extensive farmland was entirely converted into a Science Park, reflecting greater focus on research and employment. In the centre, the small open-air market gave way to a spacious pedestrianised plaza, improving walkability.\n\nAcross the river, a second bridge incorporating dedicated cycle lanes was erected parallel to the original narrow crossing. Finally, open surface car parks to the south were redeveloped into a solar-powered bus hub, underscoring the town\'s commitment to sustainable mobility.',
      upgradeNotes: ['Dùng đúng bị động biến đổi không gian ("was converted into", "gave way to", "were redeveloped into").', 'Phân chia phương hướng rành mạch Bắc → Trung tâm → Sông → Nam.']
    },
    {
      id: 'w-11', stageId: 4, band: '7.5', taskType: 'IELTS Task 2 (Advantages & Disadvantages)',
      title: 'Làm việc từ xa quốc tế: Lợi ích vượt trội hơn Bất lợi?',
      minWords: 220,
      prompt: 'More companies now hire professionals to work remotely from different countries. Do the advantages of this trend outweigh the disadvantages?',
      structureOutline: ['Intro: Paraphrase + Thesis (advantages outweigh / depend on safeguards).', 'Body 1 (Advantages): Tiếp cận nhân tài toàn cầu, giảm chi phí, linh hoạt.', 'Body 2 (Disadvantages + balance): Khác múi giờ, giảm gắn kết văn hóa đội nhóm.', 'Conclusion: Tổng kết lợi ích vẫn vượt trội nếu quản trị tốt.'],
      band8Phrases: ['outweigh the drawbacks', 'talent pool', 'cross-border collaboration', 'time-zone friction', 'mitigate isolation'],
      modelBand6: 'Hiring remote workers across countries has good and bad points. Companies can find smart workers cheaply and people save travel time. However, different time zones make meetings hard and teams feel lonely. Overall, good points are stronger.',
      modelBand8: 'Cross-border remote hiring has surged as digital collaboration matures. While coordinating dispersed teams introduces logistical friction, I contend that the long-term advantages decisively outweigh the drawbacks.\n\nThe most compelling benefit is broadened access to both talent and opportunity. Employers are no longer confined to local labour pools, while skilled professionals in developing regions can secure competitive international roles without relocating—reducing urban housing strain and commuting emissions alike.\n\nAdmittedly, time-zone mismatches and reduced informal interaction can weaken team cohesion. Yet thoughtful management—such as overlapping core hours, transparent written protocols, and periodic in-person retreats—largely mitigates these hurdles.\n\nIn conclusion, provided organisations cultivate deliberate communication habits, international remote work represents a markedly net-positive evolution.',
      upgradeNotes: ['Từ vựng chuẩn nhân sự quốc tế: "dispersed teams", "labour pools", "overlapping core hours".', 'Câu điều kiện trang trọng "provided organisations cultivate...".']
    },
    {
      id: 'w-12', stageId: 5, band: '8.0–8.5', taskType: 'IELTS Task 2 (Band 8.5 · Education)',
      title: 'Đào tạo Nghề thực tiễn hay Giáo dục Khai phóng toàn diện?',
      minWords: 250,
      prompt: 'Some argue universities should focus strictly on practical vocational skills required by employers, while others believe broader academic education matters more. Discuss both views and give your opinion.',
      structureOutline: ['Intro: Paraphrase 2 quan điểm + lập trường cân bằng (reconcile).', 'Body 1 (Vocational): Đáp ứng việc làm ngay, giảm thất nghiệp sinh viên mới ra trường.', 'Body 2 (Liberal/Academic): Tư duy phản biện & khả năng thích nghi khi công nghệ khiến kỹ năng cũ lỗi thời.', 'Conclusion: Kết hợp thực tiễn + nền tảng tư duy bền vững (Subjunctive + Albeit).'],
      band8Phrases: ['narrowly vocational', 'render obsolete', 'adaptability', 'reconcile', 'it is imperative that', 'albeit'],
      modelBand6: 'Some people want universities to teach practical job skills so students get jobs fast. Others prefer broad education because it helps thinking. In my opinion, universities should teach both skills together.',
      modelBand8: 'Debate persists over whether higher education ought to prioritise job-ready vocational training or broader intellectual formation. While narrow technical curricula undeniably ease immediate recruitment, I contend that universities serve students best by reconciling practical mastery with enduring analytical depth.\n\nProponents of vocational focus rightly highlight pressing labour demands. Equipping undergraduates with industry tools, applied internships, and measurable competencies curbs graduate underemployment and yields swift economic returns for society.\n\nConversely, advocates of broader academic study stress the transience of purely technical skills. In an economy reshaped by rapid automation, software mastered today may become obsolete within five years. Foundational disciplines—history, ethics, statistics, and persuasive writing—cultivate the adaptability and critical scrutiny required to navigate unforeseen shifts.\n\nIt is imperative, therefore, that institutions avoid a false dichotomy: pairing rigorous conceptual thinking with hands-on capstone projects produces graduates capable of excelling both on day one and decades later, albeit in roles not yet invented.',
      upgradeNotes: ['Dùng "false dichotomy", "transience", "obsolete", "It is imperative that... avoid", "albeit in roles not yet invented".', 'Lập luận 2 chiều thuyết phục tuyệt đối chuẩn Band 8.5.']
    }
  ].forEach((w) => { if (!S.writing.some((x) => x.id === w.id)) S.writing.push(w); });
})();
