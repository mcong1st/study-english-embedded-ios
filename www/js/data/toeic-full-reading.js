window.LexiApp = window.LexiApp || {};
window.LexiApp.TOEIC_FULL = window.LexiApp.TOEIC_FULL || { listening: [], reading: [] };

// TOEIC Full Reading — Chunk 1: Part 5 (Q101-Q130, 30q) + Part 6 (Q131-Q146, 16q)
(function () {
  const R = window.LexiApp.TOEIC_FULL.reading;
  function push(q) { R.push(q); }

  function p5(num, category, topic, prompt, opts, correctIndex, exps, rule, tip) {
    push({
      id: `toeic-r-${num}`,
      part: 5,
      category,
      topic: `Part 5 · ${topic}`,
      prompt: `[Câu ${num} · Part 5] ${prompt}`,
      options: opts,
      correctIndex,
      optionExplanations: exps,
      ruleSummary: rule,
      ieltsTip: tip,
      stageLevel: num <= 115 ? 3 : 4
    });
  }

  // PART 5: Q101-Q130 (30 sentences — core ETS grammar & business vocab)
  p5(101, 'grammar', 'Từ loại (Word Form)',
    'All expense reports must be submitted _____ by the fifth business day of each month.',
    ['prompt', 'promptly', 'promptness', 'prompted'], 1,
    ['Sai: tính từ "prompt" không bổ nghĩa cho động từ "be submitted".', 'Đúng: trạng từ "promptly" bổ nghĩa cho "be submitted" (nộp kịp thời).', 'Sai: danh từ không đứng lẻ sau quá khứ phân từ.', 'Sai: động từ/phân từ không hợp chức năng bổ nghĩa cách thức.'],
    'Cấu trúc bị động hoàn chỉnh (be + V3) + Adverb (trạng từ đuôi -ly) bổ nghĩa cho động từ.',
    'Thấy 4 từ cùng gốc → nhìn trước và sau chỗ trống trong 3 giây để chốt từ loại!'
  );
  p5(102, 'grammar', 'Liên từ vs Giới từ',
    '_____ the heavy rainfall overnight, the outdoor charity concert started on schedule.',
    ['Although', 'Despite', 'Because', 'Whereas'], 1,
    ['Sai: "Although" phải đi với mệnh đề (S + V), không đi với cụm danh từ.', 'Đúng: "Despite + cụm danh từ" (bất chấp cơn mưa lớn).', 'Sai: "Because" cần mệnh đề S+V và sai nghĩa tương phản.', 'Sai: "Whereas" (trong khi) cần 2 mệnh đề đối lập.'],
    'Despite / In spite of + Noun/V-ing; Although / Even though + S + V.',
    'Kiểm tra xem phía sau dấu phẩy có động từ chia thì không: không có → chọn Giới từ!'
  );
  p5(103, 'grammar', 'Hòa hợp Chủ-Vị',
    'The manager, along with two senior engineers, _____ scheduled to inspect the factory tomorrow.',
    ['are', 'is', 'were', 'have'], 1,
    ['Sai: cụm "along with..." KHÔNG biến chủ ngữ số ít thành số nhiều.', 'Đúng: chủ ngữ chính là "The manager" (số ít) + lịch tương lai → "is".', 'Sai: "were" vừa sai số ít vừa sai thì (tomorrow).', 'Sai: "have scheduled" cần tân ngữ chủ động, không hợp bị động.'],
    'S1 + along with / together with / as well as + S2 → Động từ chia theo S1.',
    'Che cụm kẹp giữa 2 dấu phẩy đi là thấy ngay chủ ngữ thật!'
  );
  p5(104, 'vocab', 'Từ vựng kinh doanh',
    'Customers who return unopened merchandise within 30 days are eligible for a full _____.',
    ['refund', 'permit', 'agenda', 'sample'], 0,
    ['Đúng: "full refund" = hoàn tiền toàn bộ.', 'Sai: "permit" là giấy phép, không hợp nghĩa trả hàng.', 'Sai: "agenda" là chương trình nghị sự cuộc họp.', 'Sai: "sample" là hàng mẫu dùng thử.'],
    'Collocation TOEIC kinh điển: eligible for a full refund (đủ điều kiện hoàn tiền 100%).',
    'Gặp "return merchandise / receipt" → ưu tiên reflex tới "refund / exchange".'
  );
  p5(105, 'grammar', 'Đại từ quan hệ',
    'The architect _____ design won the national award will speak at our keynote dinner.',
    ['who', 'whom', 'whose', 'which'], 2,
    ['Sai: "who" thay chủ ngữ, không đi liền trước danh từ "design" biểu thị sở hữu.', 'Sai: "whom" chỉ làm tân ngữ chỉ người.', 'Đúng: "whose + N (design)" chỉ thiết kế CỦA kiến trúc sư đó.', 'Sai: "which" không chỉ sở hữu của người.'],
    'N(người) + whose + N(vật thuộc sở hữu) + V.',
    'Thấy chỗ trống kẹp giữa 2 danh từ (architect ___ design) → 99% chọn "whose"!'
  );
  p5(106, 'grammar', 'Thì động từ',
    'By the time the CEO arrives in Berlin, the finance team _____ the revised forecast.',
    ['prepares', 'will have prepared', 'has prepared', 'prepared'], 1,
    ['Sai: thì hiện tại đơn không diễn tả hành động xong trước mốc tương lai.', 'Đúng: "By the time + S + V(hiện tại), S + will have + V3" (tương lai hoàn thành).', 'Sai: hiện tại hoàn thành không phối chuẩn với "By the time + arrives" nhấn mốc trước.', 'Sai: quá khứ đơn mâu thuẫn với "arrives" (hiện tại chỉ tương lai).'],
    'Mốc hoàn tất trước 1 thời điểm tương lai → Tương lai hoàn thành (will have + V3).',
    'Dấu hiệu "By the time + present simple" là câu tủ ăn điểm của Part 5.'
  );
  p5(107, 'grammar', 'Đại từ phản thân',
    'Ms. Alvarez insisted on reviewing the translated press release _____ before publication.',
    ['her', 'hers', 'herself', 'she'], 2,
    ['Sai: "her" cần danh từ theo sau.', 'Sai: "hers" là đại từ sở hữu (của cô ấy), sai nghĩa nhấn mạnh.', 'Đúng: "herself" nhấn mạnh chính cô ấy tự tay kiểm tra.', 'Sai: "she" là đại từ chủ ngữ, không đứng cuối cụm động từ.'],
    'Đại từ phản thân (myself/himself/herself) dùng cuối câu hoặc ngay sau chủ ngữ để nhấn mạnh "tự mình".',
    'Gặp động từ "review/handle/assemble + N + ___" → kiểm tra nghĩa "tự làm".'
  );
  p5(108, 'vocab', 'Từ vựng nhân sự',
    'To remain competitive, the firm offers a _____ benefits package including dental coverage and stock options.',
    ['comprehensive', 'hesitant', 'temporary', 'fragile'], 0,
    ['Đúng: "comprehensive benefits package" = gói phúc lợi toàn diện.', 'Sai: "hesitant" là do dự, chỉ cảm xúc con người.', 'Sai: "temporary" (tạm thời) mâu thuẫn với mục tiêu thu hút nhân tài.', 'Sai: "fragile" (dễ vỡ) chỉ đồ vật vật lý.'],
    'Collocation chuẩn ETS: comprehensive benefits package / comprehensive review.',
    'Comprehensive ≠ comprehensible (dễ hiểu) — đừng nhầm hai tính từ này!'
  );
  p5(109, 'grammar', 'Giới từ thời gian',
    'The quarterly board meeting has been postponed _____ next Wednesday due to flight cancellations.',
    ['since', 'until', 'during', 'throughout'], 1,
    ['Sai: "since" dùng với thì hoàn thành chỉ "từ lúc nào".', 'Đúng: "postponed until + mốc thời gian" = hoãn cho tới thứ Tư tới.', 'Sai: "during" chỉ diễn ra trong suốt một khoảng.', 'Sai: "throughout" chỉ xuyên suốt một giai đoạn.'],
    'Động từ "postpone / delay / suspend + until + time" (hoãn tới thời điểm nào).',
    'Nhớ cặp đối: cancel (hủy hẳn) vs postpone until (dời sang mốc khác).'
  );
  p5(110, 'grammar', 'Dạng động từ (V-ing/to V)',
    'The IT department recommends _____ passwords every ninety days to strengthen security.',
    ['to change', 'change', 'changing', 'changed'], 2,
    ['Sai: "recommend" không dùng trực tiếp "recommend to V" khi không có tân ngữ người.', 'Sai: không dùng động từ nguyên mẫu trần sau recommend.', 'Đúng: "recommend + V-ing" (khuyến nghị làm gì).', 'Sai: V-ed sai nghĩa chủ động.'],
    'Nhóm động từ theo sau bởi V-ing: recommend, suggest, avoid, consider, postpone, enjoy.',
    'Recommend + V-ing HOẶC recommend that + S + (should) + V nguyên mẫu.'
  );
  p5(111, 'grammar', 'Mạo từ / Lượng từ',
    '_____ employee who attends the workshop will receive a certificate of completion.',
    ['All', 'Every', 'Many', 'Several'], 1,
    ['Sai: "All" phải đi với danh từ số nhiều (employees).', 'Đúng: "Every + danh từ đếm được số ít (employee)".', 'Sai: "Many" đi với danh từ số nhiều.', 'Sai: "Several" đi với danh từ số nhiều.'],
    'Every / Each + N(số ít) + V(số ít).',
    'Nhìn số ít/số nhiều của danh từ ngay sau chỗ trống (employee ≠ employees) là giải xong ngay!'
  );
  p5(112, 'vocab', 'Từ vựng tài chính',
    'Rising fuel prices have significantly _____ the company’s annual shipping expenses.',
    ['inflated', 'vacated', 'resigned', 'postponed'], 0,
    ['Đúng: "inflated expenses" = làm đội chi phí lên cao.', 'Sai: "vacated" nghĩa là bỏ trống (văn phòng/phòng khách sạn).', 'Sai: "resigned" là từ chức.', 'Sai: "postponed" là trì hoãn (thời gian/sự kiện), không đi với expenses.'],
    'Inflate (v) trong kinh doanh: làm tăng vọt giá cả/chi phí (inflate costs/prices).',
    'Loại trừ dựa trên tân ngữ (expenses → chỉ hợp với động từ tăng/giảm/chi trả).'
  );
  p5(113, 'grammar', 'Phân từ V-ing vs V-ed',
    'The _____ marketing campaign generated over 40,000 new leads within two weeks.',
    ['revised', 'revising', 'revise', 'revision'], 0,
    ['Đúng: quá khứ phân từ "revised" (được chỉnh sửa) mang nghĩa bị động bổ nghĩa cho campaign.', 'Sai: "revising" nghĩa chủ động (chiến dịch tự chỉnh sửa?), vô lý.', 'Sai: động từ nguyên mẫu không làm tính từ trước danh từ.', 'Sai: danh từ ghép "revision marketing campaign" không tự nhiên.'],
    'V-ed (được tác động/bị động) vs V-ing (gây ra/chủ động) khi đứng trước danh từ.',
    'Hỏi nhanh: chiến dịch TỰ sửa hay ĐƯỢC sửa? → ĐƯỢC sửa → chọn revised!'
  );
  p5(114, 'grammar', 'Cấu trúc So sánh',
    'This year’s tablet model is noticeably _____ than the version released last autumn.',
    ['light', 'lighter', 'lightest', 'lightly'], 1,
    ['Sai: có "than" thì phải dùng dạng so sánh hơn.', 'Đúng: tính từ ngắn "lighter" + than.', 'Sai: "lightest" là so sánh nhất (dùng với "the", không đi với "than").', 'Sai: trạng từ "lightly" không dùng sau động từ nối "is".'],
    'Be + tính từ so sánh hơn (-er / more + adj) + than.',
    'Trạng từ nhấn mạnh (noticeably, significantly, considerably, much) hay đứng trước so sánh hơn.'
  );
  p5(115, 'grammar', 'Đảo ngữ điều kiện',
    '_____ you require further assistance with your booking, please contact our concierge desk.',
    ['Despite', 'Should', 'Unless', 'Because of'], 1,
    [
      'Sai: "Despite" là giới từ, không đi với mệnh đề "you require...".',
      'Đúng: đảo ngữ điều kiện loại 1 "Should you require..." = "If you should require...".',
      'Sai: "Unless" (trừ khi) làm đảo ngược nghĩa lịch sự của câu.',
      'Sai: "Because of" là giới từ, cần cụm danh từ.'
    ],
    'Đảo ngữ điều kiện loại 1 trang trọng: Should + S + V(nguyên mẫu), S + will/can/please + V.',
    'Đây là cấu trúc ăn điểm chắc chắn trong cả email TOEIC Part 6/7 lẫn thư trang trọng.'
  );

  p5(116, 'vocab', 'Từ vựng hợp đồng',
    'Both parties must sign the _____ agreement before the joint venture can officially begin.',
    ['binding', 'scattered', 'reluctant', 'audible'], 0,
    ['Đúng: "binding agreement" = thỏa thuận có tính ràng buộc pháp lý.', 'Sai: "scattered" là rải rác.', 'Sai: "reluctant" là miễn cưỡng (dùng cho người).', 'Sai: "audible" là có thể nghe thấy.'],
    'Collocation pháp lý: legally binding agreement / binding contract.',
    'Học theo cặp từ pháp lý: binding contract, mutual consent, breach of contract.'
  );
  p5(117, 'grammar', 'Liên từ tương quan',
    'The new warehouse is _____ spacious but also conveniently located near the interstate highway.',
    ['either', 'not only', 'neither', 'both'], 1,
    ['Sai: "either" đi với "or", không đi với "but also".', 'Đúng: "not only ... but also ..." (không những ... mà còn ...).', 'Sai: "neither" đi với "nor".', 'Sai: "both" đi với "and".'],
    '4 cặp liên từ tương quan bắt buộc nhớ: both...and / either...or / neither...nor / not only...but also.',
    'Nhìn nửa sau ("but also") là chọn nửa đầu ("not only") trong 1 giây!'
  );
  p5(118, 'vocab', 'Từ vựng logistics',
    'All fragile glassware is wrapped in protective foam to prevent damage during _____.',
    ['transit', 'tuition', 'tenure', 'tribute'], 0,
    ['Đúng: "during transit" = trong quá trình vận chuyển.', 'Sai: "tuition" là học phí.', 'Sai: "tenure" là nhiệm kỳ.', 'Sai: "tribute" là lời tri ân.'],
    'Cụm cố định trong giao nhận: damaged in transit / during transit.',
    'Bẫy 4 từ cùng chữ cái đầu (t-): luôn dịch nghĩa gắn với ngữ cảnh glassware/foam.'
  );
  p5(119, 'grammar', 'Từ loại (Word Form)',
    'The hotel received numerous compliments regarding the _____ of its front-desk staff.',
    ['courteous', 'courteously', 'courtesy', 'courteousnessless'], 2,
    ['Sai: tính từ "courteous" không đứng sau "the" trước "of".', 'Sai: trạng từ không làm danh từ sau "the".', 'Đúng: danh từ "courtesy" (sự lịch thiệp) đứng giữa "the ___ of".', 'Sai: dạng từ sai chính tả không tồn tại.'],
    'Cấu trúc "the + NOUN + of + N" luôn yêu cầu danh từ ở vị trí trống.',
    'Mẹo 2 giây: "the ___ of" → quét ngay hậu tố danh từ (-ty, -tion, -ment, -ness, -cy).'
  );
  p5(120, 'grammar', 'Trạng từ kết nối',
    'Sales grew modestly in Europe; _____, revenue in the Asian market doubled over the same period.',
    ['however', 'because', 'although', 'despite'], 0,
    ['Đúng: "however" đứng sau dấu chấm phẩy và trước dấu phẩy để diễn đạt sự tương phản.', 'Sai: "because" là liên từ phụ thuộc, không đi kèm dấu "; ___, ".', 'Sai: "although" không đứng kẹp giữa dấu chấm phẩy và dấu phẩy.', 'Sai: "despite" là giới từ.'],
    'Dấu hiệu "; ___," (chấm phẩy + khoảng trống + phẩy) → chọn trạng từ liên kết (however, therefore, moreover, consequently).',
    'Nhận diện dấu câu giúp giải đúng 100% dạng câu nối liên từ Part 5.'
  );
  p5(121, 'vocab', 'Từ vựng điều hành',
    'The steering committee will _____ the proposed zoning changes at Friday’s public hearing.',
    ['evaluate', 'hesitate', 'reside', 'comply'], 0,
    ['Đúng: "evaluate the proposed changes" = đánh giá các đề xuất thay đổi.', 'Sai: "hesitate" là nội động từ (do dự), không có tân ngữ trực tiếp.', 'Sai: "reside" (cư trú) là nội động từ.', 'Sai: "comply" phải đi với giới từ "with" (comply with).'],
    'Ngoại động từ "evaluate + N" đi thẳng với tân ngữ; "comply with + N" bắt buộc có "with".',
    'Kiểm tra xem sau chỗ trống có giới từ không để loại ngay nội động từ.'
  );
  p5(122, 'grammar', 'Giới từ cố định',
    'All laboratory technicians must strictly comply _____ the updated chemical safety regulations.',
    ['to', 'for', 'with', 'about'], 2,
    ['Sai: "comply to" là lỗi cực phổ biến.', 'Sai: không dùng "comply for".', 'Đúng: cụm cố định "comply with" = tuân thủ.', 'Sai: không dùng "comply about".'],
    '4 cụm "tuân thủ" phải thuộc lòng: comply with / adhere to / abide by / conform to.',
    'ETS rất hay hỏi giới từ đi kèm nhóm từ "tuân thủ quy định".'
  );
  p5(123, 'grammar', 'Từ hạn định Another / Other',
    'Because the morning seminar is fully booked, HR has scheduled _____ session for Thursday afternoon.',
    ['other', 'another', 'others', 'the others'], 1,
    ['Sai: "other" thường đi với danh từ số nhiều (other sessions).', 'Đúng: "another + danh từ đếm được số ít (session)" = một buổi nữa.', 'Sai: "others" là đại từ độc lập, không đứng trước "session".', 'Sai: "the others" là đại từ độc lập, không đi trước danh từ.'],
    'another + N(số ít); other + N(số nhiều / không đếm được); others = đại từ.',
    'Nhìn "session" (số ít) ngay sau → loại hết các đáp án số nhiều!'
  );
  p5(124, 'vocab', 'Từ vựng sản xuất',
    'Regular calibration ensures that the measuring instruments remain _____ to within 0.01 millimeters.',
    ['accurate', 'vacant', 'mutual', 'annual'], 0,
    ['Đúng: "accurate" = chính xác (phù hợp với thiết bị đo lường).', 'Sai: "vacant" là còn trống (phòng/vị trí tuyển dụng).', 'Sai: "mutual" là lẫn nhau (mutual benefit).', 'Sai: "annual" là hằng năm.'],
    'Ngữ cảnh kỹ thuật/đo lường (calibration, millimeters) → "accurate / precise".',
    'Đọc từ khóa ngữ cảnh (instruments, 0.01 millimeters) để chọn đúng tính từ.'
  );
  p5(125, 'grammar', 'Cấu trúc Bị động kép / Nguyên mẫu',
    'The legal advisor reminded staff _____ confidential client records with unauthorized individuals.',
    ['not sharing', 'to not sharing', 'not to share', 'don’t share'], 2,
    ['Sai: "remind someone" không đi với V-ing.', 'Sai: sai trật tự "to not V-ing".', 'Đúng: "remind + O + not to + V(nguyên mẫu)".', 'Sai: mệnh lệnh "don’t share" chỉ dùng trong ngoặc kép.'],
    'Động từ remind / advise / instruct / ask + O + (not) to + V.',
    'Vị trí của "not" luôn đứng TRƯỚC "to V" (not to share).'
  );
  p5(126, 'vocab', 'Từ vựng dịch vụ',
    'Guests wishing to extend their hotel stay should notify the front desk at least 24 hours in _____.',
    ['advance', 'return', 'summary', 'motion'], 0,
    ['Đúng: cụm cố định "in advance" = báo trước.', 'Sai: "in return" = để đáp lại.', 'Sai: "in summary" = tóm lại.', 'Sai: "in motion" = đang chuyển động.'],
    'Giới từ "in" tạo thành các cụm cố định xuất hiện dày đặc: in advance, in charge of, in accordance with.',
    'Học cả cụm "notify someone in advance" thay vì từng chữ rời.'
  );
  p5(127, 'grammar', 'Mệnh đề quan hệ rút gọn',
    'Proposals _____ after the Friday deadline will not be considered for this year’s funding cycle.',
    ['submit', 'submitting', 'submitted', 'submission'], 2,
    ['Sai: câu đã có động từ chính "will not be considered", không thêm V nguyên mẫu.', 'Sai: đề xuất (Proposals) không tự nộp → không dùng chủ động.', 'Đúng: rút gọn mệnh đề quan hệ bị động "(which are) submitted".', 'Sai: danh từ ghép "Proposals submission" sai ngữ pháp.'],
    'Mỗi mệnh đề đơn chỉ có 1 động từ chính; mệnh đề quan hệ bị động rút gọn thành V3.',
    'Xác định động từ chính trước ("will not be considered") rồi mới chọn dạng phân từ.'
  );
  p5(128, 'vocab', 'Từ vựng marketing',
    'Our survey indicates a strong consumer _____ for eco-friendly packaging even at a slightly higher price.',
    ['preference', 'shortage', 'complaint', 'obstacle'], 0,
    ['Đúng: "preference for + N" = sự ưa chuộng đối với...', 'Sai: "shortage" (thiếu hụt) đi với "of".', 'Sai: "complaint" (phàn nàn) đi với "about".', 'Sai: "obstacle" (trở ngại) đi với "to".'],
    'Cụm cố định: a strong preference for something.',
    'Giới từ "for" ngay sau chỗ trống là manh mối vàng loại được 3 đáp án sai.'
  );
  p5(129, 'grammar', 'Phó từ nhấn mạnh',
    'Sales representatives are _____ encouraged to attend the networking luncheon on Thursday.',
    ['strength', 'strong', 'strongly', 'strengthen'], 2,
    ['Sai: danh từ "strength" không kẹp giữa "are ___ encouraged".', 'Sai: tính từ "strong" không bổ nghĩa cho quá khứ phân từ.', 'Đúng: trạng từ "strongly" bổ nghĩa cho "encouraged" (đặc biệt khuyến khích).', 'Sai: động từ "strengthen" sai vị trí.'],
    'Collocation chuẩn: strongly encourage / strongly recommend / highly appreciate.',
    'Giữa "be" và "V3" luôn ưu tiên Adverb (-ly).'
  );
  p5(130, 'vocab', 'Từ vựng tài chính / đầu tư',
    'Despite a slow first quarter, Northstar Logistics managed to _____ its profit margins through route optimization.',
    ['sustain', 'vacate', 'withdraw', 'interrupt'], 0,
    ['Đúng: "sustain profit margins" = duy trì vững chắc biên lợi nhuận.', 'Sai: "vacate" là trả/rời khỏi phòng.', 'Sai: "withdraw" là rút (tiền/đề xuất).', 'Sai: "interrupt" là làm gián đoạn.'],
    'Sustain (v): duy trì lâu dài (sustain growth / sustain profit margins).',
    'Từ vựng mục tiêu TOEIC 800–900+: phân biệt sắc thái giữa sustain, maintain, retain.'
  );

  // PART 6: 4 Complete Business Texts × 4 blanks = 16 questions (Q131-Q146)
  function addP6(startNum, title, passage, qs) {
    qs.forEach((q, i) => {
      push({
        id: `toeic-r-${startNum + i}`,
        part: 6,
        category: q.category || 'grammar',
        topic: `Part 6 · ${title}`,
        passage,
        prompt: `[Câu ${startNum + i} · Part 6 — Điền chỗ trống (${startNum + i})] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel: 4
      });
    });
  }

  addP6(131, 'Thông báo nâng cấp tòa nhà',
    `MEMORANDUM\nTo: All Tenants, Meridian Office Tower\nFrom: Building Management\nDate: April 14\nSubject: Elevator Modernization Project\n\nStarting Monday, April 21, Meridian Office Tower will begin a six-week project to modernize the south-bank elevators. During this period, two of the four elevators will remain [131] _____ at all times to minimize waiting times during peak hours.\n\nWe recognize that minor delays may still occur during the morning and evening commutes. [132] _____.\n\nTechnicians will perform the noisier mechanical work exclusively between 7:00 P.M. and 11:00 P.M. on weekdays. We sincerely appreciate your [133] _____ as we work to improve building reliability and energy efficiency.\n\nIf you have accessibility concerns or require freight elevator access, please contact the management office at ext. 400 [134] _____ April 18.`,
    [
      {
        category: 'vocab',
        prompt: 'Chọn từ điền vào [131]:',
        options: ['operational', 'retired', 'crowded', 'confidential'],
        correctIndex: 0,
        exps: ['Đúng: "remain operational" = tiếp tục hoạt động bình thường.', 'Sai: "retired" (nghỉ hưu) không hợp ngữ cảnh.', 'Sai: "crowded" (đông đúc) mâu thuẫn với mục đích giảm thời gian chờ.', 'Sai: "confidential" (bảo mật) lạc nghĩa.'],
        rule: 'Collocation công sở: remain operational (duy trì vận hành).',
        tip: 'Đọc câu mục đích phía sau ("to minimize waiting times") để chốt nghĩa tích cực.'
      },
      {
        category: 'reading',
        prompt: 'Chọn câu chèn phù hợp nhất vào [132]:',
        options: [
          'The cafeteria on the ground floor will double its seating capacity.',
          'Therefore, tenants are encouraged to allow a few extra minutes when traveling between floors.',
          'All employees should submit their vacation requests before Friday.',
          'The previous elevator contract expired two years ago.'
        ],
        correctIndex: 1,
        exps: ['Sai: nhắc nhà ăn — lệch mạch.', 'Đúng: nối logic nguyên nhân–kết quả với câu trước ("minor delays may occur → allow a few extra minutes").', 'Sai: nhắc đơn nghỉ phép — lạc đề.', 'Sai: thông tin hợp đồng cũ không liên kết.'],
        rule: 'Câu chèn Part 6 luôn có liên từ chuyển ý ("Therefore / However / In addition") kết nối câu liền trước.',
        tip: 'Xác định chủ đề chính của đoạn (delays during commutes) rồi chọn câu khớp từ vựng.'
      },
      {
        category: 'grammar',
        prompt: 'Chọn từ loại đúng điền vào [133]:',
        options: ['patient', 'patiently', 'patience', 'patients'],
        correctIndex: 2,
        exps: ['Sai: tính từ "patient" không đứng sau tính từ sở hữu "your".', 'Sai: trạng từ sai chức năng tân ngữ.', 'Đúng: danh từ không đếm được "patience" (sự kiên nhẫn).', 'Sai: "patients" là "các bệnh nhân" — sai nghĩa hoàn toàn!'],
        rule: 'Your + NOUN (appreciate your patience / cooperation / understanding).',
        tip: 'Cảnh giác bẫy danh từ số nhiều đổi nghĩa: patience (kiên nhẫn) vs patients (bệnh nhân).'
      },
      {
        category: 'grammar',
        prompt: 'Chọn giới từ thời gian điền vào [134]:',
        options: ['until', 'by', 'since', 'for'],
        correctIndex: 1,
        exps: ['Sai: "until" chỉ hành động kéo dài liên tục.', 'Đúng: "contact ... by April 18" = liên hệ trước hoặc chậm nhất là ngày 18/4.', 'Sai: "since" chỉ đi với thì hoàn thành.', 'Sai: "for" đi với khoảng thời gian (for 3 days).'],
        rule: 'Hạn chót một hành động đơn lẻ (contact / submit / register) → dùng "by + ngày".',
        tip: 'Mốc deadine: "by" = chậm nhất là; "until" = duy trì liên tục đến khi.'
      }
    ]
  );

  addP6(135, 'Email xác nhận đơn hàng',
    `From: orders@solsticehome.com\nTo: r.nguyen@brightstudio.vn\nSubject: Confirmation of Order #SH-9082\n\nDear Ms. Nguyen,\n\nThank you for purchasing six ergonomic desk chairs from Solstice Home. Your order is currently being inspected and [135] _____ at our distribution center in Da Nang.\n\nDelivery is estimated for Tuesday, May 6. [136] _____, you will receive a tracking link via SMS once the carrier picks up your shipment.\n\nPlease inspect the cartons upon arrival. Should any item appear damaged, keep the original packaging and notify our support team within 48 hours so we can arrange a [137] _____.\n\n[138] _____ We look forward to furnishing your workspace again soon.\n\nSincerely,\nMinh Tran — Customer Experience`,
    [
      {
        category: 'grammar',
        prompt: 'Chọn dạng động từ điền vào [135]:',
        options: ['packaged', 'packaging', 'packages', 'package'],
        correctIndex: 0,
        exps: ['Đúng: song song cấu trúc bị động "is being inspected and packaged".', 'Sai: không dùng chủ động "packaging" khi chủ ngữ là đơn hàng.', 'Sai: thì hiện tại đơn phá vỡ cấu trúc song song.', 'Sai: danh từ/động từ nguyên mẫu sai ngữ pháp.'],
        rule: 'Cấu trúc song song sau "and": be being + V3 and V3.',
        tip: 'Thấy chữ "and" nối hai hành động cùng chủ ngữ → giữ đồng dạng ngữ pháp!'
      },
      {
        category: 'grammar',
        prompt: 'Chọn từ nối điền vào [136]:',
        options: ['In addition', 'Otherwise', 'Nevertheless', 'By contrast'],
        correctIndex: 0,
        exps: ['Đúng: bổ sung thông tin tích cực tiếp theo về link theo dõi đơn.', 'Sai: "Otherwise" (nếu không thì) không hợp nghĩa.', 'Sai: "Nevertheless" (tuy nhiên) sai logic.', 'Sai: "By contrast" (ngược lại) sai logic.'],
        rule: 'Khi hai câu đều bổ sung thông tin cùng chiều (ngày giao + link tracking) → In addition / Additionally.',
        tip: 'Đừng chọn từ nối đối lập khi hai câu không hề mâu thuẫn.'
      },
      {
        category: 'vocab',
        prompt: 'Chọn danh từ điền vào [137]:',
        options: ['promotion', 'replacement', 'resignation', 'subscription'],
        correctIndex: 1,
        exps: ['Sai: "promotion" là thăng chức hoặc khuyến mãi.', 'Đúng: "arrange a replacement" = sắp xếp đổi sản phẩm thay thế khi hàng hỏng.', 'Sai: "resignation" là đơn từ chức.', 'Sai: "subscription" là gói đăng ký định kỳ.'],
        rule: 'Damaged item → arrange a replacement / issue a refund.',
        tip: 'Nhóm từ dịch vụ khách hàng cực hay ra trong email Part 6.'
      },
      {
        category: 'reading',
        prompt: 'Chọn câu chèn phù hợp nhất vào [138]:',
        options: [
          'For future bulk orders exceeding ten chairs, ask us about our corporate discount.',
          'Our factory was closed last December for annual maintenance.',
          'Please cancel your original payment method immediately.',
          'This invoice is already three months overdue.'
        ],
        correctIndex: 0,
        exps: ['Đúng: kết nối mượt mà với câu sau "We look forward to furnishing your workspace again soon."', 'Sai: nhắc chuyện đóng cửa năm ngoái, lạc mạch.', 'Sai: tự dưng yêu cầu hủy thanh toán ở email xác nhận là vô lý.', 'Sai: đơn vừa mua, không thể quá hạn 3 tháng.'],
        rule: 'Câu kết đoạn cuối thường hướng về tương lai (future orders / next steps) và khớp giọng điệu thân thiện.',
        tip: 'Đọc cả câu TRƯỚC và câu SAU chỗ trống trước khi chọn.'
      }
    ]
  );

  addP6(139, 'Thông cáo báo chí ra mắt ứng dụng',
    `PRESS RELEASE — FOR IMMEDIATE RELEASE\n\nKestrel Transit has officially unveiled its redesigned mobile ticketing app for commuters across the metro region. Featuring real-time bus arrival alerts and one-tap fare capping, the platform aims to make public transportation more [139] _____ for daily riders.\n\nOver 15,000 volunteers participated in a three-month beta test prior to launch. Based on their feedback, engineers simplified the checkout flow and [140] _____ the app’s battery consumption by nearly 30 percent.\n\n[141] _____ The existing paper-ticket kiosks will remain active through the end of the year to ensure a smooth transition.\n\nCommuters can download the free update starting tomorrow from both major app stores. Kestrel Transit expects digital pass [142] _____ to surpass 60 percent within six months.`,
    [
      {
        category: 'grammar',
        prompt: 'Chọn tính từ điền vào [139]:',
        options: ['convenient', 'conveniently', 'convenience', 'conveniences'],
        correctIndex: 0,
        exps: ['Đúng: cấu trúc "make + O + adj" → "make public transportation more convenient".', 'Sai: trạng từ không đi sau "make + O".', 'Sai: danh từ không đi sau "more" trong cấu trúc make + O + adj.', 'Sai: danh từ số nhiều sai cấu trúc.'],
        rule: 'Make + Object + Adjective (make work easier / make travel more convenient).',
        tip: 'Thấy "make + cụm danh từ + more ___" → chọn tính từ!'
      },
      {
        category: 'vocab',
        prompt: 'Chọn động từ điền vào [140]:',
        options: ['reduced', 'expanded', 'ignored', 'repeated'],
        correctIndex: 0,
        exps: ['Đúng: "reduced battery consumption by 30%" = giảm mức tiêu thụ pin 30%.', 'Sai: "expanded" (mở rộng/tăng) là điều tiêu cực cho pin.', 'Sai: "ignored" (bỏ qua) sai logic cải tiến.', 'Sai: "repeated" (lặp lại) vô nghĩa.'],
        rule: 'Tân ngữ "consumption / cost / delay" + cải tiến tích cực → reduce / lower / curb.',
        tip: 'Đọc số liệu "by nearly 30 percent" gắn với danh từ "battery consumption" để chọn nghĩa giảm.'
      },
      {
        category: 'reading',
        prompt: 'Chọn câu chèn vào [141]:',
        options: [
          'However, passengers who prefer printed passes need not worry.',
          'The bus drivers’ union met last winter to discuss uniforms.',
          'Airport shuttle fares doubled on January 1.',
          'Many engineers moved to a different city last month.'
        ],
        correctIndex: 0,
        exps: ['Đúng: tạo cầu nối hoàn hảo sang câu sau ("existing paper-ticket kiosks will remain active").', 'Sai: nhắc đồng phục tài xế, lệch hoàn toàn.', 'Sai: nhắc giá xe sân bay, không liên quan.', 'Sai: nhắc kỹ sư chuyển chỗ ở, lạc đề.'],
        rule: 'Chú ý từ khóa lặp nghĩa (printed passes ↔ paper-ticket kiosks).',
        tip: 'Kỹ thuật nối mạch (Cohesion): đối chiếu danh từ câu sau để bắt đúng câu trước!'
      },
      {
        category: 'vocab',
        prompt: 'Chọn danh từ điền vào [142]:',
        options: ['adoption', 'furniture', 'admission', 'luggage'],
        correctIndex: 0,
        exps: ['Đúng: "digital pass adoption" = tỷ lệ người dùng đón nhận/sử dụng vé số.', 'Sai: nội thất — vô nghĩa.', 'Sai: vé vào cửa / sự thú nhận — sai collocation với "digital pass".', 'Sai: hành lý — vô nghĩa.'],
        rule: 'Collocation công nghệ: adoption rate / digital adoption (tỷ lệ chấp nhận sử dụng).',
        tip: 'Đừng dịch "adoption" cứng nhắc là "nhận con nuôi" — trong kinh doanh nó là "áp dụng rộng rãi"!'
      }
    ]
  );

  addP6(143, 'Thư mời hội thảo doanh nghiệp',
    `Dear Ms. Keller,\n\nOn behalf of the Pacific Rim Chamber of Commerce, I am pleased to invite you to serve as a panelist at our Annual Supply Chain Summit, which [143] _____ place in Singapore from July 9 to July 11.\n\nThis year’s theme centers on building resilient logistics networks amid global disruption. Given your extensive experience overseeing port automation projects, our audience would greatly benefit from your [144] _____.\n\nTravel and hotel accommodations will be covered in full by the Chamber. [145] _____ Please confirm your availability no later than May 20 so we may finalize the printed program.\n\nWarm regards,\nDavid Goh — Director of Events`,
    [
      {
        category: 'grammar',
        prompt: 'Chọn động từ điền vào [143]:',
        options: ['takes', 'took', 'taking', 'has taken'],
        correctIndex: 0,
        exps: ['Đúng: cụm "take place" (diễn ra), dùng hiện tại đơn cho lịch trình tương lai cố định.', 'Sai: thì quá khứ "took" mâu thuẫn với sự kiện sắp mời.', 'Sai: thiếu trợ động từ nên "taking" không chia thì được.', 'Sai: hiện tại hoàn thành sai nghĩa vì sự kiện chưa diễn ra.'],
        rule: 'Present simple dùng cho lịch sự kiện tương lai cố định (which takes place in July).',
        tip: 'Take place (nội động từ) không BAO GIỜ chia bị động ("is taken place" là SAI!).'
      },
      {
        category: 'vocab',
        prompt: 'Chọn danh từ điền vào [144]:',
        options: ['insights', 'receipts', 'luggage', 'discounts'],
        correctIndex: 0,
        exps: ['Đúng: "benefit from your insights" = hưởng lợi từ góc nhìn chuyên sâu của bà.', 'Sai: hóa đơn — sai nghĩa.', 'Sai: hành lý — sai nghĩa.', 'Sai: giảm giá — không hợp với diễn giả khách mời.'],
        rule: 'Collocation học thuật & công sở: valuable insights / benefit from someone’s insights.',
        tip: 'Ngữ cảnh mời diễn giả (panelist) luôn gắn với expertise, insights, perspective.'
      },
      {
        category: 'reading',
        prompt: 'Chọn câu chèn phù hợp vào [145]:',
        options: [
          'In addition, you will receive a modest honorarium upon conclusion of the summit.',
          'The summit was canceled due to low attendance.',
          'Guests are expected to bring their own office chairs.',
          'Please return all library books by noon.'
        ],
        correctIndex: 0,
        exps: ['Đúng: bổ sung thêm quyền lợi thù lao diễn giả sau câu lo chi phí đi lại/khách sạn.', 'Sai: mâu thuẫn với thư mời tham dự.', 'Sai: vô lý về ngữ cảnh.', 'Sai: nhắc sách thư viện, lạc đề.'],
        rule: 'Đoạn quyền lợi (Travel + hotel covered) được mở rộng tự nhiên bằng "In addition, ...".',
        tip: 'Honorarium = thù lao tượng trưng trả cho diễn giả khách mời.'
      },
      {
        category: 'grammar',
        prompt: 'Kiểm tra từ vựng/ngữ pháp — từ nào đồng nghĩa gần nhất với "no later than" trong câu cuối?',
        options: ['after', 'on or before', 'until', 'during'],
        correctIndex: 1,
        exps: ['Sai: "after" là sau hạn.', 'Đúng: "no later than May 20" = "on or before May 20" (chậm nhất là 20/5).', 'Sai: "until" chỉ kéo dài liên tục.', 'Sai: "during" chỉ trong suốt.'],
        rule: 'No later than = by = on or before (cặp paraphrase kinh điển giữa Part 6 và Part 7).',
        tip: 'Ghi nhớ nhóm từ hạn chót này để trả lời nhanh mọi câu hỏi deadline.'
      }
    ]
  );
})();

// TOEIC Full Reading — Chunk 2: Part 7 Single Passages 1-9 (Q147-Q175, 29 questions)
(function () {
  const R = window.LexiApp.TOEIC_FULL.reading;
  function addP7(startNum, title, passage, qs) {
    qs.forEach((q, i) => {
      R.push({
        id: `toeic-r-${startNum + i}`,
        part: 7,
        category: 'reading',
        topic: `Part 7 · ${title}`,
        passage,
        prompt: `[Câu ${startNum + i} · Part 7 — ${title}] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel: 4
      });
    });
  }

  // Single 1: Q147-Q148 (2q) — Notice
  addP7(147, 'Thông báo bảo trì thư viện',
    `CEDARVILLE PUBLIC LIBRARY — NOTICE\nTemporary Closure for HVAC Upgrade\n\nThe Cedarville Public Library will be closed from Monday, June 2, through Sunday, June 8, while contractors replace the main air-conditioning unit. The outdoor book-return drop box near the east entrance will remain open 24 hours a day. All due dates falling during the closure week will be automatically extended to Monday, June 16, with no late fees applied. Digital e-books and audiobooks remain accessible through the library app.`,
    [
      {
        prompt: 'Why is the library closing temporarily?',
        options: ['For staff training', 'To replace its air-conditioning system', 'To host a book fair', 'To install new bookshelves'],
        correctIndex: 1,
        exps: ['Sai: không nhắc đào tạo.', 'Đúng: "replace the main air-conditioning unit" (HVAC upgrade).', 'Sai: không có hội chợ.', 'Sai: không thay kệ sách.'],
        rule: 'Quét tiêu đề và câu đầu để xác định mục đích thông báo.',
        tip: 'HVAC = Heating, Ventilation, and Air Conditioning (hệ thống điều hòa không khí).'
      },
      {
        prompt: 'What is true about books due on June 5?',
        options: ['They incur a $5 late fee', 'They must be mailed to City Hall', 'Their due date shifts to June 16 automatically', 'They cannot be returned until July'],
        correctIndex: 2,
        exps: ['Sai: nêu rõ "no late fees applied".', 'Sai: không gửi đến Tòa thị chính.', 'Đúng: gia hạn tự động đến Thứ Hai 16/6.', 'Sai: vẫn có thùng trả sách 24/24 bên ngoài.'],
        rule: 'Đối chiếu ngày 5/6 nằm trong khoảng "June 2 through June 8".',
        tip: 'Các câu hỏi Part 7 thường kiểm tra xem bạn có hiểu ngày nằm trong khoảng hay không.'
      }
    ]
  );

  // Single 2: Q149-Q150 (2q) — Text message chain
  addP7(149, 'Tin nhắn điều phối sự kiện',
    `[09:12] Maya: Hi Ken, I just arrived at the hotel ballroom. The catering team set up 12 round tables, but our final guest list has 115 attendees.\n[09:14] Ken: Each table seats 8 people, right? So we’re short 19 seats!\n[09:15] Maya: Exactly. Can you bring three extra folding tables from our office? Wait—let me ask the hotel manager first if they have spare banquet tables downstairs.\n[09:17] Maya: Good news! They found three matching tables with white tablecloths. No need to load the van.`,
    [
      {
        prompt: 'What problem did Maya notice?',
        options: ['The microphones were missing', 'There were not enough seats for all guests', 'The wrong food was delivered', 'The ballroom air conditioning failed'],
        correctIndex: 1,
        exps: ['Sai: không nhắc micro.', 'Đúng: 12 bàn × 8 ghế = 96 ghế, trong khi có 115 khách (thiếu 19 chỗ).', 'Sai: không nhắc sai món.', 'Sai: không nhắc điều hòa.'],
        rule: 'Part 7 rất hay yêu cầu kiểm chứng phép tính đơn giản (12 × 8 = 96 < 115).',
        tip: 'Đọc chuỗi tin nhắn từ đầu đến cuối trước khi trả lời.'
      },
      {
        prompt: 'What will Ken probably NOT have to do?',
        options: ['Attend the event', 'Bring extra tables from the office', 'Review the guest list', 'Read Maya’s message'],
        correctIndex: 1,
        exps: ['Sai: không nói Ken không dự.', 'Đúng: tin nhắn cuối "No need to load the van" — khách sạn đã có sẵn 3 bàn.', 'Sai: ông đã biết số khách.', 'Sai: ông đã nhắn lại rồi.'],
        rule: 'Thông tin cập nhật mới nhất ở cuối chuỗi chat luôn phủ định phương án ban đầu.',
        tip: 'Trong text-chain, luôn ưu tiên câu chốt cuối cùng!'
      }
    ]
  );

  // Single 3: Q151-Q153 (3q) — Advertisement
  addP7(151, 'Quảng cáo khóa học kỹ năng',
    `APEX DATA ACADEMY — Evening Certificate in Business Analytics\nAdvance your career in just 10 weeks without quitting your job!\n• Live online classes every Tuesday & Thursday, 6:30–8:30 P.M.\n• Hands-on modules: SQL, Excel Dashboards, and Python Basics.\n• Tuition: $850 (early-bird rate of $720 available through August 15).\n• Small cohorts capped at 20 learners for personalized feedback.\n• Career coaching and mock interviews included at no extra cost.\nRegister at apexdata.example/enroll or call (555) 234-8910.`,
    [
      {
        prompt: 'Who is this course best suited for?',
        options: ['Full-time working professionals', 'High school freshmen', 'Retired travel agents', 'Professional chefs'],
        correctIndex: 0,
        exps: ['Đúng: lớp tối "Evening Certificate... without quitting your job!".', 'Sai: không nhắm tới học sinh cấp 3.', 'Sai: không liên quan du lịch.', 'Sai: không liên quan đầu bếp.'],
        rule: 'Từ khóa "Evening / without quitting your job" = working professionals.',
        tip: 'Quét các cụm lợi ích chính trong quảng cáo.'
      },
      {
        prompt: 'How much will someone pay if they enroll on August 10?',
        options: ['$720', '$850', '$600', '$980'],
        correctIndex: 0,
        exps: ['Đúng: 10/8 trước hạn 15/8 nên được hưởng giá early-bird $720.', 'Sai: $850 là học phí thường sau 15/8.', 'Sai: không có mức $600.', 'Sai: không có mức $980.'],
        rule: 'So sánh ngày đăng ký với hạn "through August 15".',
        tip: '"Through + date" bao gồm cả ngày đó.'
      },
      {
        prompt: 'What is NOT mentioned as included in the tuition?',
        options: ['Career coaching', 'Mock interviews', 'Personalized feedback', 'A free laptop'],
        correctIndex: 3,
        exps: ['Sai: có trong dòng 5.', 'Sai: có trong dòng 5.', 'Sai: có trong dòng 4.', 'Đúng: không hề nhắc tặng laptop miễn phí.'],
        rule: 'Câu hỏi "NOT mentioned" dùng kỹ thuật quét loại trừ từng đáp án.',
        tip: 'Gạch nhẩm 3 ý CÓ xuất hiện để chốt nhanh ý còn thiếu.'
      }
    ]
  );

  // Single 4: Q154-Q156 (3q) — Internal Email
  addP7(154, 'Email chính sách làm việc linh hoạt',
    `From: hr-director@northbridge.example\nTo: all-staff@northbridge.example\nSubject: Updated Hybrid Work Policy (Effective July 1)\n\nDear Team,\n\nFollowing last quarter’s employee survey—in which 84% of respondents reported higher focus on remote days—Northbridge is updating its hybrid work policy starting July 1. Employees may work remotely up to three days per week, provided that Tuesdays and Thursdays remain shared in-office collaboration days.\n\nTeam leads must submit weekly hybrid schedules by Friday at 4:00 P.M. via the HR portal. Note that customer-facing reception staff are excluded from remote shifts due to on-site service requirements, though they will receive an extra $150 monthly commuting stipend.\n\nThank you for helping us maintain a strong, flexible workplace.`,
    [
      {
        prompt: 'What prompted the policy update?',
        options: ['Office rent increases', 'Positive feedback from an employee survey', 'A government mandate', 'A decline in sales'],
        correctIndex: 1,
        exps: ['Sai: không nhắc tiền thuê văn phòng.', 'Đúng: "Following last quarter’s employee survey—84% reported higher focus".', 'Sai: không nhắc lệnh chính phủ.', 'Sai: không nhắc giảm doanh thu.'],
        rule: 'Cụm "Following X" đầu email chỉ nguyên nhân/tiền đề của quyết định.',
        tip: 'Ghi nhớ: respondent = người trả lời khảo sát.'
      },
      {
        prompt: 'Which days must employees work in the office?',
        options: ['Mondays and Fridays', 'Tuesdays and Thursdays', 'Wednesdays only', 'All five weekdays'],
        correctIndex: 1,
        exps: ['Sai: không bắt buộc thứ Hai và Sáu.', 'Đúng: "Tuesdays and Thursdays remain shared in-office collaboration days".', 'Sai: không phải thứ Tư.', 'Sai: cho phép remote tối đa 3 ngày/tuần.'],
        rule: 'Chú ý điều kiện ràng buộc sau "provided that...".',
        tip: '"Provided that" = miễn là / với điều kiện là.'
      },
      {
        prompt: 'What benefit will reception staff receive?',
        options: ['Three remote days weekly', 'A $150 monthly commuting stipend', 'Four weeks of extra vacation', 'Free downtown lunches'],
        correctIndex: 1,
        exps: ['Sai: lễ tân không được làm remote.', 'Đúng: phụ cấp đi lại $150/tháng.', 'Sai: không nhắc nghỉ phép.', 'Sai: không nhắc ăn trưa.'],
        rule: 'Stipend = khoản phụ cấp cố định hàng tháng.',
        tip: 'Đọc kỹ nhóm ngoại lệ ("excluded from..., though they will receive...").'
      }
    ]
  );

  // Single 5: Q157-Q159 (3q) — Article
  addP7(157, 'Bài báo mở rộng tuyến metro',
    `METRO LINE 3 EXTENSION OPENS AHEAD OF SCHEDULE\n\nBy Daniel Okafor — City Desk\nResidents in the western suburbs welcomed the opening of four new Metro Line 3 stations on Tuesday, three weeks ahead of the original contractor deadline. The $420 million extension adds 7.2 kilometers of elevated track and reduces average rush-hour travel times to the financial district from 52 minutes to 26 minutes.\n\nCity transit authority officials attribute the rapid completion to prefabricated bridge segments assembled off-site at night, avoiding daytime traffic lane closures. During the first month, fares on the four new stations will be reduced by 50 percent to encourage commuters to switch from private cars.`,
    [
      {
        prompt: 'What is notable about the opening date?',
        options: ['It happened three weeks early', 'It was postponed twice', 'It cost double the budget', 'It opened only for freight trains'],
        correctIndex: 0,
        exps: ['Đúng: "three weeks ahead of the original contractor deadline".', 'Sai: không bị hoãn.', 'Sai: không nhắc đội vốn gấp đôi.', 'Sai: dành cho cư dân/hành khách đi làm.'],
        rule: 'Ahead of schedule = early (sớm hơn tiến độ dự kiến).',
        tip: 'Học cặp trái nghĩa: ahead of schedule ↔ behind schedule.'
      },
      {
        prompt: 'How did contractors avoid daytime road closures?',
        options: ['By working exclusively on Sundays', 'By assembling bridge segments off-site at night', 'By reducing the track length', 'By closing schools nearby'],
        correctIndex: 1,
        exps: ['Sai: không nhắc chỉ làm Chủ nhật.', 'Đúng: "prefabricated bridge segments assembled off-site at night".', 'Sai: không rút ngắn tuyến.', 'Sai: không đóng cửa trường học.'],
        rule: 'Cụm "attribute X to Y" → Y là nguyên nhân của X.',
        tip: 'Prefabricated = đúc sẵn trước khi lắp đặt.'
      },
      {
        prompt: 'How long is the new rush-hour trip to the financial district?',
        options: ['15 minutes', '26 minutes', '42 minutes', '52 minutes'],
        correctIndex: 1,
        exps: ['Sai: không nhắc 15 phút.', 'Đúng: giảm từ 52 phút xuống còn 26 phút.', 'Sai: 42 là nhầm với $420 triệu.', 'Sai: 52 là thời gian cũ trước khi mở tuyến.'],
        rule: 'Cấu trúc "from A to B" → B là con số hiện tại mới.',
        tip: 'Luôn kiểm tra "giá/thời gian trước vs sau".'
      }
    ]
  );

  // Single 6: Q160-Q163 (4q) — Web FAQ / Return Policy
  addP7(160, 'Chính sách bảo hành thiết bị âm thanh',
    `HARMONIA AUDIO — Warranty & Repair Guidelines\n\nAll Harmonia wireless headphones carry a two-year limited warranty covering manufacturing defects in speakers, batteries, and charging cases. Proof of purchase from an authorized retailer is required.\n\n[1] Damage caused by liquid exposure, accidental drops, or unauthorized disassembly is excluded. [2] However, customers may still purchase our flat-rate out-of-warranty repair service for $49. [3] Turnaround time for diagnostics and repair is typically 5 to 7 business days after we receive the unit at our service center. [4] Return shipping is complimentary within the continental United States.`,
    [
      {
        prompt: 'How long is the standard warranty?',
        options: ['Six months', 'One year', 'Two years', 'Five years'],
        correctIndex: 2,
        exps: ['Sai: không phải 6 tháng.', 'Sai: không phải 1 năm.', 'Đúng: "two-year limited warranty".', 'Sai: 5 là số ngày sửa chữa.'],
        rule: 'Tìm đúng cụm chỉ thời hạn bên cạnh từ "warranty".',
        tip: 'Đừng nhầm số ngày sửa chữa (5–7 business days) với hạn bảo hành.'
      },
      {
        prompt: 'Which situation is NOT covered under the limited warranty?',
        options: ['A faulty battery from the factory', 'A defective speaker', 'Water damage from dropping them in a pool', 'A malfunctioning charging case'],
        correctIndex: 2,
        exps: ['Sai: lỗi pin được bảo hành.', 'Sai: lỗi loa được bảo hành.', 'Đúng: "liquid exposure" (ngấm nước) bị loại trừ khỏi bảo hành.', 'Sai: hộp sạc được bảo hành.'],
        rule: 'Paraphrase: water damage ↔ liquid exposure.',
        tip: 'Đọc kỹ câu liệt kê sau "excluded".'
      },
      {
        prompt: 'What is the meaning of "turnaround time" in the passage?',
        options: ['Battery life on a single charge', 'Time needed to inspect and complete a repair', 'Duration of the sales promotion', 'Distance to the nearest store'],
        correctIndex: 1,
        exps: ['Sai: không phải thời lượng pin.', 'Đúng: thời gian hoàn tất chẩn đoán và sửa chữa (5–7 ngày làm việc).', 'Sai: không phải khuyến mãi.', 'Sai: không phải khoảng cách.'],
        rule: 'Turnaround time = tổng thời gian xử lý từ lúc nhận yêu cầu đến khi trả kết quả.',
        tip: 'Từ vựng cực phổ biến trong sản xuất, sửa chữa và tuyển dụng.'
      },
      {
        prompt: 'Where would the following sentence best fit? "Please retain your original digital receipt for this purpose."',
        options: ['Position [1]', 'Position [2]', 'Position [3]', 'Position [4]'],
        correctIndex: 0,
        exps: ['Đúng: câu ngay trước [1] nhắc "Proof of purchase ... is required" → nối trực tiếp "retain your original digital receipt for this purpose".', 'Sai: câu trước [2] nói về hư hỏng bị loại trừ.', 'Sai: câu trước [3] nói dịch vụ $49.', 'Sai: câu trước [4] nói thời gian sửa 5–7 ngày.'],
        rule: 'Đại từ chỉ định "for this purpose" bắt buộc chỉ về yêu cầu ở câu LIỀN TRƯỚC.',
        tip: 'Dạng chèn câu Part 7 luôn bám chặt danh từ/đại từ nối (this purpose → proof of purchase).'
      }
    ]
  );

  // Single 7: Q164-Q167 (4q) — Memo to Sales Team
  addP7(164, 'Bản ghi nhớ chiến lược bán hàng quý 3',
    `MEMORANDUM\nTo: Regional Sales Representatives\nFrom: Hannah Cho, VP of Global Sales\nDate: June 28\nSubject: Q3 CRM Migration & Incentive Bonus\n\nEffective July 15, our company will retire the legacy sales tracker and migrate all client records to CloudPulse CRM. Mandatory 90-minute training sessions will be held remotely next week; please sign up for either Tuesday at 10:00 A.M. or Thursday at 2:00 P.M.\n\nTo ensure clean data migration, reps must archive closed accounts older than three years by July 11. As an extra incentive, any team member who completes training and logs ten new client follow-ups inside CloudPulse by July 31 will receive a $200 performance bonus.`,
    [
      {
        prompt: 'What is happening on July 15?',
        options: ['Bonuses will be distributed', 'The company will switch to a new CRM system', 'All sales reps will fly to headquarters', 'Old client contracts will expire'],
        correctIndex: 1,
        exps: ['Sai: hạn đạt thưởng là 31/7.', 'Đúng: "migrate all client records to CloudPulse CRM".', 'Sai: đào tạo online (remotely).', 'Sai: không nói hợp đồng hết hạn.'],
        rule: 'Retire [legacy system] = ngừng sử dụng hệ thống cũ.',
        tip: 'Ghi nhớ lịch 3 mốc: 11/7 (archive) → 15/7 (migrate) → 31/7 (bonus deadline).'
      },
      {
        prompt: 'What must sales reps do by July 11?',
        options: ['Attend a Thursday dinner', 'Archive closed accounts older than three years', 'Interview new interns', 'Log ten follow-ups'],
        correctIndex: 1,
        exps: ['Sai: không có tiệc tối.', 'Đúng: "archive closed accounts older than three years by July 11".', 'Sai: không phỏng vấn.', 'Sai: 10 follow-ups có hạn 31/7.'],
        rule: 'Đối chiếu chính xác hành động với mốc ngày July 11.',
        tip: 'Part 7 rất hay tráo hành động giữa các ngày gần nhau.'
      },
      {
        prompt: 'How are the training sessions delivered?',
        options: ['In person in Seoul', 'Remotely online', 'Via printed handbooks only', 'On Saturday mornings'],
        correctIndex: 1,
        exps: ['Sai: không học trực tiếp ở Seoul.', 'Đúng: "will be held remotely next week".', 'Sai: không chỉ phát sách.', 'Sai: diễn ra thứ Ba và thứ Năm.'],
        rule: 'Remotely = online / virtually.',
        tip: 'Chú ý trạng từ chỉ hình thức tổ chức.'
      },
      {
        prompt: 'What is required to earn the $200 bonus?',
        options: ['Working on weekends', 'Completing training and logging 10 follow-ups by July 31', 'Closing 20 international deals', 'Migrating the servers personally'],
        correctIndex: 1,
        exps: ['Sai: không nhắc làm cuối tuần.', 'Đúng: đủ cả 2 điều kiện: xong đào tạo + ghi 10 lịch follow-up trước 31/7.', 'Sai: không phải chốt 20 hợp đồng.', 'Sai: không tự chuyển máy chủ.'],
        rule: 'Đọc đầy đủ cả 2 vế nối bởi "and" trong câu điều kiện.',
        tip: 'Từ "bonus/incentive" luôn gắn với điều kiện cụ thể.'
      }
    ]
  );

  // Single 8: Q168-Q171 (4q) — Customer Review & Reply
  addP7(168, 'Đánh giá dịch vụ & phản hồi của quản lý',
    `Online Review — 4/5 Stars (Posted by Owen Grant, March 12)\n"We booked Greenleaf Catering for our annual architectural conference of 180 guests. The seasonal vegetarian dishes and espresso bar drew rave reviews from attendees. My only minor criticism is that lunch setup finished ten minutes later than promised, briefly delaying our afternoon panel. Still, I would gladly hire them again."\n\nManager’s Response (Posted March 13)\n"Thank you for your candid feedback, Mr. Grant! Our delivery truck encountered unexpected bridge construction that morning. Going forward, we’ve added a 30-minute buffer to all downtown corporate bookings. Please mention code CONFER10 for 10% off your next event!"`,
    [
      {
        prompt: 'What did conference attendees especially enjoy?',
        options: ['The keynote speech', 'The vegetarian food and espresso bar', 'The hotel swimming pool', 'The conference bags'],
        correctIndex: 1,
        exps: ['Sai: không nhắc bài phát biểu.', 'Đúng: "seasonal vegetarian dishes and espresso bar drew rave reviews".', 'Sai: không nhắc hồ bơi.', 'Sai: không nhắc túi sự kiện.'],
        rule: 'Draw rave reviews = nhận được nhiều lời khen ngợi nồng nhiệt.',
        tip: 'Học cụm idioms công sở tự nhiên như "rave reviews" và "candid feedback".'
      },
      {
        prompt: 'Why was lunch setup slightly delayed?',
        options: ['The kitchen ran out of bread', 'The truck hit unexpected bridge construction', 'The guest count doubled', 'Staff entered the wrong building'],
        correctIndex: 1,
        exps: ['Sai: không hết bánh.', 'Đúng: "encountered unexpected bridge construction".', 'Sai: không nhắc tăng gấp đôi khách.', 'Sai: không vào nhầm tòa nhà.'],
        rule: 'Lý do giải thích luôn nằm trong phần phản hồi của quản lý.',
        tip: 'Đọc chéo giữa review và response để bắt cặp vấn đề–nguyên nhân.'
      },
      {
        prompt: 'What change has Greenleaf Catering made to prevent future delays?',
        options: ['Hired ten more chefs', 'Added a 30-minute scheduling buffer', 'Stopped serving downtown events', 'Switched to cold sandwiches only'],
        correctIndex: 1,
        exps: ['Sai: không thuê thêm 10 đầu bếp.', 'Đúng: "added a 30-minute buffer to all downtown corporate bookings".', 'Sai: vẫn phục vụ khu trung tâm.', 'Sai: không đổi sang bánh nguội.'],
        rule: 'Buffer = khoảng thời gian dự phòng chống trễ tiến độ.',
        tip: 'Cụm "Going forward" báo hiệu giải pháp áp dụng cho tương lai.'
      },
      {
        prompt: 'What does the manager offer Mr. Grant?',
        options: ['A full refund', 'A 10% discount code for his next booking', 'Free coffee for a year', 'Complimentary conference tickets'],
        correctIndex: 1,
        exps: ['Sai: không hoàn tiền.', 'Đúng: mã CONFER10 giảm 10% cho sự kiện tới.', 'Sai: không tặng cà phê cả năm.', 'Sai: không tặng vé hội nghị.'],
        rule: 'Kiểm tra chính xác tỷ lệ phần trăm và điều kiện áp mã.',
        tip: 'Số 10 trong CONFER10 khớp ngay với 10% off.'
      }
    ]
  );

  // Single 9: Q172-Q175 (4q) — Job Posting
  addP7(172, 'Tin tuyển dụng chuyên viên chuỗi cung ứng',
    `CAREER OPPORTUNITY — Senior Supply Chain Coordinator\nLocation: Ho Chi Minh City (Hybrid: 3 days on-site)\n\nLumina Electronics seeks an organized Senior Supply Chain Coordinator to manage vendor shipments across Southeast Asia. Responsibilities include negotiating freight contracts, monitoring customs clearance timelines, and preparing monthly inventory forecasts.\n\nQualifications:\n• Bachelor’s degree in Logistics, Business, or related field.\n• Minimum 4 years of experience in electronics or manufacturing logistics.\n• Fluency in English and Vietnamese; working knowledge of SAP ERP preferred.\n\nInterested applicants should upload a résumé and brief cover letter via careers.lumina.example no later than September 22. Only shortlisted candidates will be contacted for interviews.`,
    [
      {
        prompt: 'What is a key responsibility of this role?',
        options: ['Designing circuit boards', 'Negotiating freight contracts and forecasting inventory', 'Managing social media campaigns', 'Repairing retail store displays'],
        correctIndex: 1,
        exps: ['Sai: không phải thiết kế mạch.', 'Đúng: nêu trực tiếp ở đoạn 1.', 'Sai: không phải marketing mạng xã hội.', 'Sai: không phải sửa quầy bán lẻ.'],
        rule: 'Trách nhiệm công việc luôn đứng ngay sau "Responsibilities include...".',
        tip: 'Customs clearance = thông quan hải quan.'
      },
      {
        prompt: 'Which qualification is preferred rather than strictly required?',
        options: ['A bachelor’s degree', 'Four years of logistics experience', 'Fluency in English', 'Experience with SAP ERP'],
        correctIndex: 3,
        exps: ['Sai: nằm trong yêu cầu bắt buộc.', 'Sai: tối thiểu 4 năm là bắt buộc.', 'Sai: thông thạo Anh–Việt là bắt buộc.', 'Đúng: có chữ "preferred" (ưu tiên nếu có).'],
        rule: 'Phân biệt cực kỹ: required (bắt buộc) vs preferred (ưu tiên/lợi thế).',
        tip: 'Part 7 luôn hỏi sự khác biệt giữa "required" và "preferred"!'
      },
      {
        prompt: 'How should candidates apply?',
        options: ['Deliver a paper résumé in person', 'Upload documents on the company website', 'Send a message on social media', 'Call the HR manager directly'],
        correctIndex: 1,
        exps: ['Sai: không nộp bản giấy.', 'Đúng: "upload a résumé and brief cover letter via careers.lumina.example".', 'Sai: không nhắn mạng xã hội.', 'Sai: không gọi trực tiếp.'],
        rule: 'Đoạn cuối tin tuyển dụng luôn hướng dẫn cách nộp + hạn chót.',
        tip: 'Shortlisted candidates = các ứng viên lọt vào vòng phỏng vấn.'
      },
      {
        prompt: 'What does "shortlisted" most nearly mean?',
        options: ['Rejected early', 'Selected for the next stage', 'Promoted internally', 'Hired temporarily'],
        correctIndex: 1,
        exps: ['Sai: trái nghĩa với shortlisted.', 'Đúng: được chọn vào danh sách rút gọn cho vòng phỏng vấn.', 'Sai: không phải thăng chức.', 'Sai: không phải thuê tạm.'],
        rule: 'Shortlist (v/n) = đưa vào danh sách ứng viên rút gọn đi tiếp.',
        tip: 'Gặp từ vựng trong câu cuối job posting → đoán ngay theo động từ "be contacted for interviews".'
      }
    ]
  );
})();

// TOEIC Full Reading — Chunk 3: Part 7 Double Passages (Q176-Q185, 10q) + Triple Passages (Q186-Q200, 15q) -> TOTAL 100 READING QUESTIONS
(function () {
  const R = window.LexiApp.TOEIC_FULL.reading;
  function addP7(startNum, title, passage, qs) {
    qs.forEach((q, i) => {
      R.push({
        id: `toeic-r-${startNum + i}`,
        part: 7,
        category: 'reading',
        topic: `Part 7 · ${title}`,
        passage,
        prompt: `[Câu ${startNum + i} · Part 7 — ${title}] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel: 5
      });
    });
  }

  // DOUBLE 1 (Q176-Q180, 5q): Email + Invoice
  addP7(176, 'Đọc kép · Email đặt thiết bị & Hóa đơn',
    `[DOCUMENT 1 — EMAIL]\nFrom: l.tran@crescenthotel.example\nTo: orders@cleanpro-equip.example\nDate: May 3\nSubject: Discrepancy on Invoice #CP-7741\n\nHello CleanPro Billing Team,\nLast month we ordered four commercial vacuum cleaners (Model VX-900) and two carpet steamers. The equipment arrived on May 1 in good condition; however, Invoice #CP-7741 bills us for five vacuums instead of four. Also, as a returning partner, we were quoted a 10% loyalty discount on the subtotal, which is missing from the document. Could you please reissue a corrected invoice before our payment cycle closes on May 10?\n\n[DOCUMENT 2 — INVOICE #CP-7741]\nCustomer: Crescent Hotel Group\n• 5 × VX-900 Commercial Vacuum (@ $320 each) = $1,600\n• 2 × SteamForce Carpet Steamer (@ $450 each) = $900\n• Subtotal: $2,500\n• Loyalty Discount: $0\n• Express Freight: $80\n• Total Due: $2,580`,
    [
      {
        prompt: 'Why did Ms. Tran contact CleanPro?',
        options: ['The steamers were defective', 'There were billing errors on the invoice', 'Delivery arrived three weeks late', 'She wants to cancel her order'],
        correctIndex: 1,
        exps: ['Sai: nêu rõ "in good condition".', 'Đúng: sai cả số lượng máy hút bụi lẫn thiếu giảm giá 10%.', 'Sai: không phàn nàn trễ.', 'Sai: không hủy đơn.'],
        rule: 'Discrepancy = sự sai lệch / chênh lệch số liệu.',
        tip: 'Câu hỏi tổng hợp ở bài đọc kép luôn đối chiếu chéo email và bảng hóa đơn.'
      },
      {
        prompt: 'How many VX-900 vacuums did Crescent Hotel actually order?',
        options: ['Two', 'Three', 'Four', 'Five'],
        correctIndex: 2,
        exps: ['Sai: 2 là số máy giặt thảm.', 'Sai: không nhắc 3.', 'Đúng: email xác nhận đặt 4 máy ("four commercial vacuum cleaners").', 'Sai: 5 là con số bị tính nhầm trên hóa đơn.'],
        rule: 'Luôn phân biệt số liệu đúng (email) vs số liệu sai (invoice).',
        tip: 'Đây là kiểu câu hỏi đối chiếu điển hình của TOEIC 800+.'
      },
      {
        prompt: 'What should the corrected subtotal BEFORE discount be?',
        options: ['$1,980', '$2,180', '$2,250', '$2,500'],
        correctIndex: 1,
        exps: ['Sai: tính sai phép nhân.', 'Đúng: 4 × $320 ($1,280) + 2 × $450 ($900) = $2,180.', 'Sai: tính sai số lượng.', 'Sai: $2,500 là subtotal bị tính dư 1 máy $320.'],
        rule: 'Tính nhanh: $2,500 − $320 = $2,180.',
        tip: 'Lấy tổng sai trừ phần chênh lệch sẽ nhanh hơn nhân lại từ đầu!'
      },
      {
        prompt: 'What is the loyalty discount missing from Invoice #CP-7741?',
        options: ['5%', '10%', '15%', '20%'],
        correctIndex: 1,
        exps: ['Sai: không phải 5%.', 'Đúng: email nêu rõ "10% loyalty discount on the subtotal".', 'Sai: không phải 15%.', 'Sai: không phải 20%.'],
        rule: '10% của $2,180 = $218 giảm giá.',
        tip: 'Kiểm tra kỹ xem giảm giá áp trên subtotal hay cả phí vận chuyển.'
      },
      {
        prompt: 'By what date does Ms. Tran need the revised invoice?',
        options: ['May 1', 'May 3', 'May 10', 'May 30'],
        correctIndex: 2,
        exps: ['Sai: 1/5 là ngày nhận hàng.', 'Sai: 3/5 là ngày gửi email.', 'Đúng: "before our payment cycle closes on May 10".', 'Sai: không nhắc 30/5.'],
        rule: 'Bắt đúng mốc hạn chót cuối email.',
        tip: 'Hóa đơn đúng sau giảm giá = $2,180 − $218 + $80 = $2,042.'
      }
    ]
  );

  // DOUBLE 2 (Q181-Q185, 5q): Web Schedule + Announcement Email
  addP7(181, 'Đọc kép · Lịch hội nghị & Email thay đổi',
    `[DOCUMENT 1 — CONFERENCE SCHEDULE (OCT 14)]\n09:00–10:15 | Opening Keynote: AI in Logistics — Dr. Alan Park (Hall A)\n10:30–11:45 | Track 1: Green Packaging Trends — Nora Lin (Room 201)\n10:30–11:45 | Track 2: Managing Hybrid Teams — Samira Patel (Room 205)\n12:00–13:15 | Networking Lunch (Main Atrium)\n13:30–14:45 | Closing Panel: Global Trade Outlook (Hall A)\n\n[DOCUMENT 2 — EMAIL TO ATTENDEES (OCT 13)]\nSubject: Last-Minute Room & Speaker Update\nDear Delegates,\nPlease note two updates for tomorrow’s conference. Due to a flight cancellation in Chicago, Dr. Alan Park will deliver the Opening Keynote remotely via live video in Hall A at the originally scheduled time. Additionally, because interest in "Managing Hybrid Teams" exceeded Room 205’s 60-seat limit, that session has been relocated to Hall B on the first floor (150 seats). All lunch and closing times remain unchanged.`,
    [
      {
        prompt: 'How will Dr. Alan Park deliver his keynote speech?',
        options: ['In person from Room 201', 'Via live video remotely', 'By a pre-recorded audio podcast', 'He canceled completely'],
        correctIndex: 1,
        exps: ['Sai: không trực tiếp ở Room 201.', 'Đúng: "deliver the Opening Keynote remotely via live video".', 'Sai: là live video, không phải podcast ghi âm trước.', 'Sai: bài nói vẫn diễn ra đúng giờ.'],
        rule: 'Đọc chéo lịch cũ (Doc 1) với thông báo cập nhật (Doc 2).',
        tip: 'Lưu ý: "originally scheduled time" → 09:00–10:15.'
      },
      {
        prompt: 'What time will the Opening Keynote begin?',
        options: ['09:00', '10:30', '12:00', '13:30'],
        correctIndex: 0,
        exps: ['Đúng: Doc 1 ghi 09:00–10:15 và Doc 2 xác nhận giữ nguyên giờ cũ.', 'Sai: 10:30 là Track 1 & Track 2.', 'Sai: 12:00 là ăn trưa.', 'Sai: 13:30 là phiên kết.'],
        rule: 'Kết hợp 2 văn bản: tên phiên + "originally scheduled time".',
        tip: 'Đọc kỹ cả hai nguồn để không bỏ lỡ giờ chính xác.'
      },
      {
        prompt: 'Why was Samira Patel’s session moved to Hall B?',
        options: ['The projector in Room 205 broke', 'More people registered than Room 205 could seat', 'Room 205 is reserved for lunch', 'Dr. Park requested Room 205'],
        correctIndex: 1,
        exps: ['Sai: không nhắc hỏng máy chiếu.', 'Đúng: vượt quá sức chứa 60 ghế của Room 205 nên chuyển sang Hall B (150 ghế).', 'Sai: ăn trưa ở Main Atrium.', 'Sai: Dr. Park nói qua video ở Hall A.'],
        rule: 'Exceeded X’s seat limit = quá sức chứa phòng.',
        tip: 'So sánh 60 seats vs 150 seats để hiểu quy mô tăng lên.'
      },
      {
        prompt: 'Which session still takes place in Room 201?',
        options: ['Opening Keynote', 'Green Packaging Trends', 'Managing Hybrid Teams', 'Global Trade Outlook'],
        correctIndex: 1,
        exps: ['Sai: ở Hall A.', 'Đúng: Track 1 của Nora Lin không đổi phòng.', 'Sai: chuyển sang Hall B.', 'Sai: ở Hall A.'],
        rule: 'Kiểm chứng thông tin KHÔNG thay đổi trong email cập nhật.',
        tip: 'Cái gì không được nhắc trong email đổi lịch nghĩa là giữ nguyên.'
      },
      {
        prompt: 'When is the Closing Panel scheduled?',
        options: ['09:00–10:15', '10:30–11:45', '12:00–13:15', '13:30–14:45'],
        correctIndex: 3,
        exps: ['Sai: giờ Keynote.', 'Sai: giờ Track 1 & 2.', 'Sai: giờ ăn trưa.', 'Đúng: Doc 1 ghi 13:30–14:45 và Doc 2 xác nhận "remain unchanged".'],
        rule: 'Remain unchanged = giữ nguyên theo lịch ban đầu.',
        tip: 'Chiến thuật Part 7: đọc nhanh dòng cuối Doc 2 để tiết kiệm thời gian.'
      }
    ]
  );

  // TRIPLE 1 (Q186-Q190, 5q): Ad + Order Confirmation + Support Email
  addP7(186, 'Đọc 3 văn bản · Khuyến mãi, Đơn hàng & Đổi trả',
    `[DOC 1 — STORE PROMOTION]\nVERDE HOME — Autumn Furniture Event (Sept 1–30)\n• Buy any oak dining table and get 20% off matching dining chairs.\n• Free white-glove assembly on orders over $1,000.\n• Standard delivery: 7–10 business days.\n\n[DOC 2 — ORDER SUMMARY #VH-3109 (Sept 12)]\nCustomer: Ethan Brooks\n• 1 × Nordic Oak Dining Table: $820\n• 4 × Nordic Dining Chairs (@ $100 each, 20% off applied = $80 each): $320\n• Subtotal: $1,140 | Assembly: FREE\n• Estimated Delivery: Sept 23\n\n[DOC 3 — CUSTOMER EMAIL (Sept 24)]\nHi Verde Home Support,\nMy furniture arrived yesterday, and the assembly team did a wonderful job putting the table together. However, one of the four dining chairs has a noticeable scratch along the left armrest. I’ve attached two photos. Since we’re hosting family dinner this Sunday, could you send a replacement chair by Friday?`,
    [
      {
        prompt: 'Why did Ethan Brooks qualify for free assembly?',
        options: ['He signed up for a VIP club', 'His order total exceeded $1,000', 'He picked up the table himself', 'He bought six chairs'],
        correctIndex: 1,
        exps: ['Sai: không nhắc VIP.', 'Đúng: Doc 1 nêu ngưỡng > $1,000; Doc 2 tổng đơn $1,140.', 'Sai: có đội giao lắp.', 'Sai: chỉ mua 4 ghế.'],
        rule: 'Đối chiếu chéo điều kiện Doc 1 với số tiền thực tế ở Doc 2.',
        tip: 'Câu hỏi liên văn bản thường nối ngưỡng giá với tổng tiền đơn hàng.'
      },
      {
        prompt: 'How much money did Ethan save on the four chairs thanks to the promotion?',
        options: ['$40', '$60', '$80', '$100'],
        correctIndex: 2,
        exps: ['Sai: $40 chỉ là giảm của 2 ghế.', 'Sai: sai phép tính.', 'Đúng: mỗi ghế giảm $20 ($100 − $80) × 4 ghế = $80.', 'Sai: $100 là giá gốc 1 ghế.'],
        rule: 'Tính tổng tiết kiệm: 4 × ($100 × 20%) = $80.',
        tip: 'Nhân đúng số lượng ghế (4)!'
      },
      {
        prompt: 'On what date was Ethan’s furniture delivered?',
        options: ['September 12', 'September 22', 'September 23', 'September 24'],
        correctIndex: 2,
        exps: ['Sai: 12/9 là ngày đặt đơn.', 'Sai: không phải 22/9.', 'Đúng: Doc 3 gửi ngày 24/9 nói "arrived yesterday" → 23/9 (khớp dự kiến Doc 2).', 'Sai: 24/9 là ngày gửi email báo lỗi.'],
        rule: 'Xác định ngày "yesterday" dựa vào mốc thời gian đầu thư Doc 3 (Sept 24).',
        tip: 'Bẫy Part 7 hay dùng từ "yesterday / tomorrow" để ép bạn đọc ngày gửi thư!'
      },
      {
        prompt: 'What defect did Ethan report?',
        options: ['Missing table screws', 'A scratch on one chair’s armrest', 'Wrong oak color', 'Two broken table legs'],
        correctIndex: 1,
        exps: ['Sai: không thiếu ốc.', 'Đúng: "noticeable scratch along the left armrest" của 1 ghế.', 'Sai: không sai màu.', 'Sai: không gãy chân bàn.'],
        rule: 'Defect = khuyết điểm/lỗi ngoại quan sản phẩm.',
        tip: 'Ghi nhớ: scratch = vết xước.'
      },
      {
        prompt: 'Why is Ethan hoping for a replacement by Friday?',
        options: ['He is moving to a new apartment', 'He is hosting a family dinner on Sunday', 'The promotion ends Friday', 'He is leaving for a trip'],
        correctIndex: 1,
        exps: ['Sai: không nhắc chuyển nhà.', 'Đúng: "Since we’re hosting family dinner this Sunday".', 'Sai: khuyến mãi hết 30/9.', 'Sai: không nhắc đi công tác.'],
        rule: 'Lý do gấp gáp nằm sau liên từ "Since...".',
        tip: 'Hỏi "Why" trong email khách hàng → quét "because / since / as".'
      }
    ]
  );

  // TRIPLE 2 (Q191-Q195, 5q): Article + Job Email + Interview Schedule
  addP7(191, 'Đọc 3 văn bản · Tin mở rộng, Hồ sơ & Lịch phỏng vấn',
    `[DOC 1 — BUSINESS NEWS]\nSolaris Foods Expands Cold-Chain Hub\nSolaris Foods announced plans to open a 12,000-square-meter refrigerated distribution hub in Busan this November. The expansion is expected to create 85 full-time roles across warehouse operations, quality assurance, and export logistics.\n\n[DOC 2 — EMAIL FROM APPLICANT]\nTo: recruiting@solarisfoods.example\nFrom: j.kim@mail.example\nSubject: Application — Export Logistics Supervisor (Busan)\nDear Hiring Team,\nI read with excitement about your new Busan hub. For the past six years, I have supervised chilled-food exports at HarborLine Logistics, reducing customs delays by 28%. I am fluent in Korean and English and available to start in October.\n\n[DOC 3 — INTERVIEW SCHEDULE (SEPT 18)]\n09:30 | Ji-hoon Kim — Export Logistics Supervisor (Zoom)\n11:00 | Min-ji Park — Quality Assurance Lead (On-site, Seoul)\n14:00 | Daniel Choi — Warehouse Manager (Zoom)`,
    [
      {
        prompt: 'When is the new Busan hub scheduled to open?',
        options: ['September', 'October', 'November', 'December'],
        correctIndex: 2,
        exps: ['Sai: tháng 9 là ngày phỏng vấn.', 'Sai: tháng 10 là lúc ứng viên có thể bắt đầu đi làm.', 'Đúng: Doc 1 nêu "open ... this November".', 'Sai: không nhắc tháng 12.'],
        rule: 'Phân biệt ngày mở cửa (November) với ngày sẵn sàng đi làm của ứng viên (October).',
        tip: 'Đừng trộn thông tin giữa Doc 1 và Doc 2.'
      },
      {
        prompt: 'What measurable result did Ji-hoon Kim achieve at HarborLine?',
        options: ['Opening 85 warehouses', 'Cutting customs delays by 28%', 'Doubling sales in Seoul', 'Hired 12 supervisors'],
        correctIndex: 1,
        exps: ['Sai: 85 là số nhân sự Solaris sắp tuyển.', 'Đúng: "reducing customs delays by 28%".', 'Sai: không nhắc Seoul.', 'Sai: 12 là diện tích 12,000 m² ở Doc 1.'],
        rule: 'Con số 28% chỉ xuất hiện ở Doc 2 — kiểm tra chủ sở hữu từng con số.',
        tip: 'Chilled-food = thực phẩm đông mát.'
      },
      {
        prompt: 'How will Ji-hoon Kim’s interview be conducted?',
        options: ['In person in Busan', 'In person in Seoul', 'Online via Zoom', 'By written exam only'],
        correctIndex: 2,
        exps: ['Sai: không trực tiếp tại Busan.', 'Sai: người phỏng vấn ở Seoul là Min-ji Park.', 'Đúng: Doc 3 ghi "(Zoom)".', 'Sai: không phải thi viết.'],
        rule: 'Đọc đúng hàng tên Ji-hoon Kim trong bảng lịch Doc 3.',
        tip: 'Trong bảng nhiều dòng, luôn gióng thẳng từ tên sang cột hình thức.'
      },
      {
        prompt: 'Who is applying for the Quality Assurance Lead position?',
        options: ['Ji-hoon Kim', 'Min-ji Park', 'Daniel Choi', 'HarborLine’s director'],
        correctIndex: 1,
        exps: ['Sai: ứng tuyển Export Logistics Supervisor.', 'Đúng: dòng 2 Doc 3 ghi Min-ji Park.', 'Sai: ứng tuyển Warehouse Manager.', 'Sai: không nhắc giám đốc HarborLine.'],
        rule: 'Đọc bảng đối chiếu tên – vị trí.',
        tip: 'Câu hỏi kiểm tra độ chính xác nhanh ở Part 7.'
      },
      {
        prompt: 'What is suggested about Ji-hoon Kim’s availability?',
        options: ['He can begin working before the hub opens', 'He cannot relocate to Busan', 'He requires a six-month notice period', 'He only wants part-time work'],
        correctIndex: 0,
        exps: ['Đúng: sẵn sàng bắt đầu từ tháng 10, tức là trước khi trung tâm khai trương tháng 11 (giúp chuẩn bị vận hành).', 'Sai: chủ động ứng tuyển hub Busan.', 'Sai: 6 năm là kinh nghiệm, không phải thời gian báo nghỉ.', 'Sai: vị trí là full-time.'],
        rule: 'Suy luận chéo: October (Doc 2) < November (Doc 1) → có thể đi làm trước khai trương.',
        tip: 'Đây là kiểu câu suy luận (inference) chuẩn TOEIC 850–990!'
      }
    ]
  );

  // TRIPLE 3 (Q196-Q200, 5q): Web Pricing + Memo + Receipt
  addP7(196, 'Đọc 3 văn bản · Gói phần mềm, Biên bản & Hóa đơn',
    `[DOC 1 — CLOUDSYNC PRICING PLANS]\n• Starter: $12/user/month (100 GB storage, email support)\n• Growth: $25/user/month (2 TB storage, priority chat, audit logs)\n• Enterprise: Custom pricing (unlimited storage, dedicated manager, SSO)\n*Annual billing saves 20% across Starter and Growth plans.\n\n[DOC 2 — INTERNAL IT MEMO (JAN 5)]\nTo: Finance Department\nFrom: Rachel Ho, IT Lead\nWe are upgrading our 10-person design team from Starter to Growth so they gain 2 TB storage and audit logs required for client security reviews. To capture the annual discount, please approve a single yearly payment rather than monthly billing.\n\n[DOC 3 — ANNUAL INVOICE #CS-504 (JAN 10)]\nAccount: Meridian Creative\nPlan: Growth Annual (10 seats)\nBase Rate: $3,000/year | Annual Discount (20%): −$600\nNet Total Charged: $2,400`,
    [
      {
        prompt: 'Why did the design team upgrade from Starter to Growth?',
        options: ['For unlimited storage and SSO', 'For 2 TB storage and audit logs', 'Because Starter was discontinued', 'To reduce seats from 10 to 5'],
        correctIndex: 1,
        exps: ['Sai: unlimited storage và SSO thuộc gói Enterprise.', 'Đúng: "gain 2 TB storage and audit logs required for client security reviews".', 'Sai: Starter vẫn còn.', 'Sai: giữ nguyên 10 thành viên.'],
        rule: 'Chú ý khớp tính năng đúng gói (Growth vs Enterprise).',
        tip: 'Audit logs = nhật ký kiểm tra bảo mật hệ thống.'
      },
      {
        prompt: 'Which plan offers Single Sign-On (SSO)?',
        options: ['Starter', 'Growth', 'Enterprise', 'None of the plans'],
        correctIndex: 2,
        exps: ['Sai: Starter không có.', 'Sai: Growth không có.', 'Đúng: Doc 1 ghi SSO nằm trong Enterprise.', 'Sai: vẫn có gói cung cấp.'],
        rule: 'Đọc lướt bảng tính năng Doc 1 để tránh nhầm cột.',
        tip: 'Dedicated manager = quản lý hỗ trợ riêng.'
      },
      {
        prompt: 'How was the $3,000 base rate on Invoice #CS-504 calculated?',
        options: ['$25 × 10 users × 12 months', '$12 × 10 users × 12 months', '$25 × 12 users × 10 months', '$20 × 10 users × 12 months'],
        correctIndex: 0,
        exps: ['Đúng: $25/người/tháng × 10 người × 12 tháng = $3,000/năm.', 'Sai: $12 là giá gói Starter ($1,440/năm).', 'Sai: số người là 10, số tháng là 12.', 'Sai: $20 là giá sau khi giảm 20%.'],
        rule: 'Kiểm chứng phép tính chéo giữa bảng giá Doc 1 và hóa đơn Doc 3.',
        tip: 'Luôn kiểm tra đơn vị: per user per month vs per year.'
      },
      {
        prompt: 'How much did Meridian Creative save by choosing annual billing?',
        options: ['$240', '$480', '$600', '$1,200'],
        correctIndex: 2,
        exps: ['Sai: sai phép tính.', 'Sai: sai phép tính.', 'Đúng: Doc 3 ghi rõ "Annual Discount (20%): −$600".', 'Sai: sai phép tính.'],
        rule: 'Đối chiếu 20% × $3,000 = $600.',
        tip: 'Đọc dòng chiết khấu trực tiếp trong hóa đơn để xác nhận kết quả.'
      },
      {
        prompt: 'Who most likely approved the upgrade request?',
        options: ['The Finance Department', 'The design interns', 'CloudSync’s marketing team', 'External security auditors'],
        correctIndex: 0,
        exps: ['Đúng: Memo Doc 2 gửi "To: Finance Department... please approve a single yearly payment".', 'Sai: không có quyền duyệt ngân sách.', 'Sai: CloudSync là nhà cung cấp, không phải người duyệt nội bộ.', 'Sai: kiểm toán chỉ yêu cầu có audit logs.'],
        rule: 'Trường "To:" + lời kêu gọi "please approve" chỉ rõ người có thẩm quyền duyệt.',
        tip: 'Chúc mừng bạn đã hoàn thành trọn vẹn Câu 200 của đề TOEIC Full 120 phút!'
      }
    ]
  );
})();
