window.LexiApp = window.LexiApp || {};
window.LexiApp.EXAM_SET_2 = window.LexiApp.EXAM_SET_2 || { toeic: [], ieltsListening: [], ieltsReading: [] };

// TOEIC Exam Set 2 — 70 brand-new ETS-style Reading questions (Part 5: 30q, Part 6: 16q, Part 7: 24q)
(function () {
  const T = window.LexiApp.EXAM_SET_2.toeic;
  function p5(num, category, topic, prompt, opts, correctIndex, exps, rule, tip) {
    T.push({
      id: `toeic2-r-${num}`, part: 5, category, topic: `Set 2 · Part 5 · ${topic}`,
      prompt: `[Đề 2 · Câu ${num}] ${prompt}`, options: opts, correctIndex,
      optionExplanations: exps, ruleSummary: rule, ieltsTip: tip, stageLevel: 4
    });
  }

  // PART 5 — 30 NEW QUESTIONS (Q101-Q130)
  p5(101,'grammar','Word Form','The software update will be deployed _____ across all regional servers tonight.',
    ['simultaneous','simultaneously','simultaneity','simultaneousness'],1,
    ['Sai: tính từ không bổ nghĩa cho động từ bị động "be deployed".','Đúng: trạng từ "simultaneously" (đồng thời) bổ nghĩa cho "be deployed".','Sai: danh từ sai chức năng.','Sai: dạng từ không dùng phổ biến và sai vị trí.'],
    'Cấu trúc bị động hoàn chỉnh (will be + V3) + Adverb (-ly).','Thấy 4 từ cùng gốc quanh động từ bị động → chốt trạng từ -ly!');
  p5(102,'vocab','Business Vocab','Before finalizing the merger, both boards commissioned an independent financial _____.',
    ['audit','luggage','recipe','curtain'],0,
    ['Đúng: "financial audit" = cuộc kiểm toán tài chính độc lập.','Sai: hành lý — sai nghĩa.','Sai: công thức nấu ăn — sai nghĩa.','Sai: rèm cửa — sai nghĩa.'],
    'Collocation M&A: independent financial audit.','Từ khóa "merger / boards / financial" → ưu tiên audit / appraisal / valuation.');
  p5(103,'grammar','Prepositions','The newly renovated auditorium can accommodate _____ 600 guests comfortably.',
    ['up to','along with','apart from','instead of'],0,
    ['Đúng: "up to + số lượng" = tối đa lên đến 600 khách.','Sai: "along with" = cùng với, sai nghĩa sức chứa.','Sai: "apart from" = ngoại trừ.','Sai: "instead of" = thay vì.'],
    'Diễn tả sức chứa / giới hạn tối đa trước con số → "up to + number".','Gặp accommodate/hold/save + ___ + số → kiểm tra ngay "up to".');
  p5(104,'grammar','Verb Tense','Since the firm introduced flexible hours last April, employee turnover _____ by 18 percent.',
    ['drops','dropped','has dropped','will drop'],2,
    ['Sai: hiện tại đơn không đi với mốc "Since + quá khứ".','Sai: quá khứ đơn không nhấn kết quả kéo dài tới hiện tại.','Đúng: "Since + past simple, S + has/have + V3".','Sai: tương lai đơn mâu thuẫn với "Since last April".'],
    'Dấu hiệu vàng "Since + mốc quá khứ" → mệnh đề chính chia Hiện tại hoàn thành.','Phân biệt "last April" đi với Since (HTHT) vs đứng một mình (QKĐ).');
  p5(105,'vocab','HR & Recruiting','Applicants should highlight any _____ experience managing cross-functional project teams.',
    ['relevant','vacant','fragile','manual'],0,
    ['Đúng: "relevant experience" = kinh nghiệm liên quan trực tiếp đến vị trí.','Sai: "vacant" = còn trống (phòng/ghế).','Sai: "fragile" = dễ vỡ.','Sai: "manual" = thủ công, không hợp cụm quản lý dự án đa phòng ban.'],
    'Collocation tuyển dụng kinh điển: relevant experience.','Học cặp từ: cross-functional team = đội ngũ liên phòng ban.');
  p5(106,'grammar','Relative Clauses','The logistics platform _____ we adopted last quarter cut customs delays in half.',
    ['who','whom','that','whose'],2,
    ['Sai: "who" chỉ dùng cho người.','Sai: "whom" chỉ dùng cho tân ngữ chỉ người.','Đúng: "that" (hoặc which) thay cho tân ngữ chỉ vật "platform".','Sai: "whose" cần danh từ sở hữu phía sau.'],
    'Danh từ chỉ vật (platform) + which/that + S + V.','Kiểm tra danh từ trước chỗ trống là người hay vật để loại ngay 2 đáp án.');
  p5(107,'grammar','Conjunctions','Please keep the printed boarding pass _____ the mobile app fails to load at the gate.',
    ['in case','because of','despite','therefore'],0,
    ['Đúng: "in case + S + V" = phòng khi (ứng dụng lỗi).','Sai: "because of" cần cụm danh từ, không đi với mệnh đề.','Sai: "despite" là giới từ.','Sai: "therefore" (vì vậy) sai nghĩa phòng ngừa.'],
    'Phòng trường hợp điều gì xảy ra trong tương lai → "in case + S + V (hiện tại)".','Sau "in case" KHÔNG chia will!');
  p5(108,'vocab','Customer Service','All online orders exceeding $75 automatically qualify _____ free standard shipping.',
    ['to','for','with','at'],1,
    ['Sai: không dùng "qualify to + N".','Đúng: cụm cố định "qualify for + N" = đủ điều kiện nhận.','Sai: không dùng "qualify with".','Sai: không dùng "qualify at".'],
    'Cụm cố định: qualify for / eligible for + N.','Giới từ sau tính từ/động từ "đủ điều kiện" hầu như luôn là "for".');
  p5(109,'grammar','Word Form','Dr. Patel delivered an _____ keynote address on sustainable urban farming.',
    ['insight','insightful','insightfully','insights'],1,
    ['Sai: danh từ không đứng bổ nghĩa kiểu này trước "keynote address".','Đúng: tính từ "insightful" (sâu sắc) bổ nghĩa cho cụm danh từ.','Sai: trạng từ không bổ nghĩa trực tiếp cho danh từ.','Sai: danh từ số nhiều sai cấu trúc.'],
    'Mạo từ (an) + Adjective (-ful) + Noun phrase (keynote address).','Mạo từ "an" đứng trước tính từ bắt đầu bằng nguyên âm (i-nsightful).');
  p5(110,'grammar','Passive Voice','The annual safety inspection _____ by certified external engineers next Monday.',
    ['conducts','will conduct','will be conducted','has conducted'],2,
    ['Sai: cuộc kiểm tra không tự thực hiện được (chủ động sai).','Sai: sai thể chủ động.','Đúng: có "by ..." + "next Monday" → bị động tương lai đơn "will be conducted".','Sai: sai cả thì và thể.'],
    'Dấu hiệu "by + tác nhân" + "next Monday" → bị động tương lai "will be + V3".','Hỏi nhanh: chủ ngữ TỰ làm hay BỊ làm?');
  p5(111,'vocab','Supply Chain','Because the port is congested, we are exploring _____ air-freight routes to prevent stockouts.',
    ['alternative','obsolete','reluctant','crowded'],0,
    ['Đúng: "alternative routes" = các tuyến đường thay thế.','Sai: "obsolete" = lỗi thời.','Sai: "reluctant" = miễn cưỡng (dùng cho người).','Sai: "crowded" (đông đúc) mâu thuẫn với mục đích tránh kẹt.'],
    'Collocation vận tải: alternative route / alternative supplier.','Stockout = tình trạng hết sạch hàng tồn kho.');
  p5(112,'grammar','Gerund / Infinitive','Avoid _____ sensitive client data on public Wi-Fi networks while traveling.',
    ['access','to access','accessing','accessed'],2,
    ['Sai: sau "Avoid" không dùng V nguyên mẫu.','Sai: "Avoid to V" là lỗi ngữ pháp kinh điển.','Đúng: "avoid + V-ing" (tránh làm gì).','Sai: V-ed sai nghĩa chủ động.'],
    'Động từ bắt buộc + V-ing: avoid, consider, postpone, delay, recommend, deny.','Thấy Avoid → chọn V-ing trong 1 giây!');
  p5(113,'grammar','Comparatives','Of the three proposed vendors, Horizon Print offered the _____ turnaround time.',
    ['fast','faster','fastest','fastly'],2,
    ['Sai: so sánh giữa 3 đối tượng phải dùng so sánh nhất.','Sai: "faster" chỉ dùng so sánh 2 đối tượng.','Đúng: "Of the three..." + "the" → so sánh nhất "the fastest".','Sai: "fastly" không tồn tại trong tiếng Anh chuẩn.'],
    'So sánh >= 3 đối tượng ("Of the three...") → the + adj-est / the most + adj.','Lưu ý: "fast" vừa là tính từ vừa là trạng từ, không bao giờ thêm -ly!');
  p5(114,'vocab','Finance','Quarterly operating expenses stayed well within the _____ budget approved in January.',
    ['revised','empty','audible','casual'],0,
    ['Đúng: "revised budget" = ngân sách đã được điều chỉnh/duyệt lại.','Sai: ngân sách trống không hợp ngữ cảnh.','Sai: "audible" = có thể nghe thấy.','Sai: "casual" = không trang trọng (quần áo/lời nói).'],
    'Collocation tài chính: revised budget / revised forecast / revised contract.','Phân từ V-ed đứng trước danh từ chỉ "đã được tác động".');
  p5(115,'grammar','Subject-Verb Agreement','A series of technical workshops _____ scheduled to help staff adopt the new analytics suite.',
    ['is','are','were','have'],0,
    ['Đúng: "A series of + N(số nhiều)" luôn chia động từ số ít ("is").','Sai: bẫy danh từ gần nhất "workshops" số nhiều.','Sai: "were" sai số ít và lệch nghĩa lịch sắp tới.','Sai: "have scheduled" sai nghĩa bị động.'],
    'Chủ ngữ "A series of / A set of / A collection of + N số nhiều" → V SỐ ÍT.','Tương tự: "The number of + N(số nhiều)" → V số ít!');
  p5(116,'grammar','Conditionals','Had the team checked the invoice earlier, they _____ the billing discrepancy before payment.',
    ['will catch','would catch','would have caught','caught'],2,
    ['Sai: tương lai đơn không dùng với đảo ngữ loại 3 "Had + S + V3".','Sai: loại 2 ("would V") không khớp quá khứ "Had checked".','Đúng: đảo ngữ điều kiện loại 3 "Had + S + V3, S + would have + V3".','Sai: thiếu cấu trúc would have.'],
    'Đảo ngữ điều kiện loại 3 (trái quá khứ): Had + S + V3, S + would have + V3.','Nhận diện ngay chữ "Had" đứng đầu câu hỏi giả định → tìm "would have + V3".');
  p5(117,'vocab','Contracts','Failure to settle the balance within 30 days may result in a late-payment _____.',
    ['penalty','scholarship','courtesy','souvenir'],0,
    ['Đúng: "late-payment penalty" = khoản tiền phạt trả chậm.','Sai: học bổng — sai nghĩa.','Sai: sự lịch thiệp — sai nghĩa.','Sai: quà lưu niệm — sai nghĩa.'],
    'Cụm pháp lý hợp đồng: result in a penalty / incur a penalty.','Settle the balance = thanh toán số dư còn lại.');
  p5(118,'grammar','Pronouns','Neither the regional director nor the branch managers submitted _____ quarterly forecasts on time.',
    ['his','her','their','them'],2,
    ['Sai: theo quy tắc gần nhất, "branch managers" số nhiều nên không dùng "his".','Sai: tương tự không dùng "her".','Đúng: "Neither A nor B" → tính từ sở hữu/đại từ chia theo B ("managers" → their).','Sai: "them" là tân ngữ, không đứng trước cụm danh từ.'],
    'Quy tắc hòa hợp gần nhất (Proximity rule): Neither A nor B → theo B.','Thấy 2 chủ ngữ nối bằng neither...nor → che vế đầu, nhìn ngay vế sau!');
  p5(119,'vocab','Marketing','The brand achieved a 40% increase in newsletter _____ after redesigning its sign-up form.',
    ['subscriptions','departures','inspections','excavations'],0,
    ['Đúng: "newsletter subscriptions" = lượt đăng ký nhận bản tin.','Sai: lượt khởi hành — sai nghĩa.','Sai: cuộc kiểm tra — sai nghĩa.','Sai: sự khai quật — sai nghĩa.'],
    'Collocation marketing số: sign-up form → newsletter subscriptions.','Khớp ngữ cảnh "newsletter" + "sign-up form".');
  p5(120,'grammar','Connectors','The proposal offers substantial cost savings; _____, it requires a six-month transition period.',
    ['nevertheless','because','unless','despite'],0,
    ['Đúng: dấu "; ___," + ý tương phản (lợi ích vs thách thức) → trạng từ liên kết "nevertheless" (tuy nhiên).','Sai: "because" là liên từ phụ thuộc, không đứng kiểu "; ___,".','Sai: "unless" sai dấu câu và nghĩa.','Sai: "despite" là giới từ.'],
    'Dấu chấm phẩy + khoảng trống + dấu phẩy ("; ___,") → chỉ chọn Conjunctive Adverb (however, nevertheless, therefore, moreover).','Phân tích logic 2 vế: tích cực ↔ hạn chế → nevertheless / however.');
  p5(121,'grammar','Word Form','All visitors must present valid photo _____ at the security desk before entering.',
    ['identify','identical','identification','identifiably'],2,
    ['Sai: động từ không đứng cuối cụm danh từ "valid photo ___".','Sai: tính từ "identical" (giống hệt) sai từ loại và nghĩa.','Đúng: "photo identification" (ID) = giấy tờ tùy thân có ảnh.','Sai: trạng từ sai chức năng.'],
    'Adj (valid) + Noun modifier (photo) + Head Noun (identification).','Cụm cố định ở sảnh công ty: valid photo identification.');
  p5(122,'vocab','Operations','Regular equipment checks significantly reduce unexpected factory _____.',
    ['downtime','tuition','hospitality','promotion'],0,
    ['Đúng: "factory downtime" = thời gian ngừng máy ngoài ý muốn.','Sai: học phí — sai nghĩa.','Sai: sự hiếu khách — sai nghĩa.','Sai: khuyến mãi/thăng chức — sai nghĩa.'],
    'Collocation sản xuất/IT: reduce unexpected downtime.','Downtime = khoảng thời gian hệ thống/máy móc không vận hành.');
  p5(123,'grammar','Prepositions','Ms. Lin is responsible _____ coordinating travel itineraries for the executive team.',
    ['for','to','with','on'],0,
    ['Đúng: cụm cố định "be responsible for + V-ing".','Sai: không dùng "responsible to V-ing".','Sai: không dùng "responsible with".','Sai: không dùng "responsible on".'],
    'Be responsible for + N/V-ing = in charge of + N/V-ing.','Cặp đồng nghĩa cực hay ra trong Part 5 và Part 7.');
  p5(124,'grammar','Participles','Employees _____ in the pilot program praised the dashboard’s intuitive layout.',
    ['participate','participating','participated','participation'],1,
    ['Sai: câu đã có động từ chính "praised".','Đúng: rút gọn mệnh đề quan hệ chủ động "(who are) participating".','Sai: "participate" là nội động từ, không chia bị động.','Sai: danh từ không nối được với "in the pilot program" kiểu này.'],
    'Nhân viên CHỦ ĐỘNG tham gia → V-ing (participating in).','Xác định động từ chính của câu trước ("praised") rồi chọn dạng rút gọn.');
  p5(125,'vocab','Travel & Hospitality','Guests arriving after midnight should use the night intercom to _____ the front-desk clerk.',
    ['summon','refund','postpone','resign'],0,
    ['Đúng: "summon the clerk" = gọi nhân viên lễ tân ra hỗ trợ.','Sai: hoàn tiền — sai nghĩa.','Sai: trì hoãn nhân viên — sai nghĩa.','Sai: từ chức — sai nghĩa.'],
    'Summon (v) trang trọng = gọi ai đó đến (call someone to appear).','Gặp "intercom" (chuông liên lạc) → liên kết với hành động gọi người trực.');
  p5(126,'grammar','Quantifiers','There is very _____ time left before the client presentation begins at noon.',
    ['few','little','many','several'],1,
    ['Sai: "few" chỉ dùng với danh từ đếm được số nhiều.','Đúng: "time" (thời gian) không đếm được → "very little time".','Sai: "many" dùng với số nhiều đếm được.','Sai: "several" dùng với số nhiều đếm được.'],
    'Uncountable (time, money, luggage, advice) → little / much; Countable plural → few / many.','Nhớ: "little" (rất ít, gần như không đủ) vs "a little" (một ít, vẫn đủ).');
  p5(127,'vocab','Compliance','The pharmaceutical firm was commended for its strict _____ to international labeling rules.',
    ['adherence','vacancy','hesitation','furniture'],0,
    ['Đúng: "strict adherence to" = sự tuân thủ nghiêm ngặt quy định.','Sai: chỗ trống — sai nghĩa.','Sai: sự do dự — sai nghĩa.','Sai: nội thất — sai nghĩa.'],
    '4 cặp danh từ "tuân thủ": adherence to / compliance with / conformity to / obedience to.','Giới từ "to" ngay sau chỗ trống chốt ngay đáp án "adherence"!');
  p5(128,'grammar','Subjunctive','The board recommended that the CEO _____ the expansion plan until supply costs stabilize.',
    ['pauses','paused','pause','pausing'],2,
    ['Sai: giả định cách (subjunctive) KHÔNG thêm -s dù chủ ngữ là CEO (số ít).','Sai: không chia quá khứ sau recommend that.','Đúng: "recommend that + S + V(nguyên mẫu không to)".','Sai: không dùng V-ing trong mệnh đề that.'],
    'Cấu trúc giả định cách: recommend / suggest / insist / require + that + S + (should) + V bare.','Câu bẫy TOEIC 900+ kinh điển: chủ ngữ số ít "the CEO" vẫn dùng "pause"!');
  p5(129,'vocab','Negotiation','After three rounds of discussion, both sides finally reached a _____ compromise.',
    ['mutual','fragile','vacant','accidental'],0,
    ['Đúng: "mutual compromise / agreement" = sự nhượng bộ/thỏa thuận đôi bên cùng chấp thuận.','Sai: dễ vỡ — sai nghĩa.','Sai: bỏ trống — sai nghĩa.','Sai: tình cờ — sai nghĩa.'],
    'Collocation đàm phán: mutual benefit / mutual agreement / mutual respect.','Both sides = dấu hiệu vàng của tính từ "mutual".');
  p5(130,'grammar','Modals / Perfect','Mr. Sato _____ the morning train; his briefcase is already sitting beside his desk.',
    ['must have caught','should catch','could not catch','will have caught'],0,
    ['Đúng: "must have + V3" = suy luận chắc chắn về việc đã xảy ra trong quá khứ (dựa vào bằng chứng cái cặp đã ở bàn).','Sai: khuyên tương lai, sai nghĩa suy luận.','Sai: phủ định mâu thuẫn bằng chứng có cái cặp.','Sai: tương lai hoàn thành không hợp dấu hiệu hiện tại.'],
    'Suy luận chắc chắn quá khứ có bằng chứng hiện tại → must have + V3.','Ghi nhớ: must have V3 (chắc là đã) vs can’t have V3 (chắc chắn không thể đã).');

  // PART 6 — 4 Texts × 4 blanks = 16 NEW QUESTIONS (Q131-Q146)
  function addP6(startNum, title, passage, qs) {
    qs.forEach((q, i) => {
      T.push({
        id: `toeic2-r-${startNum + i}`, part: 6, category: q.category || 'grammar',
        topic: `Set 2 · Part 6 · ${title}`, passage,
        prompt: `[Đề 2 · Câu ${startNum + i} — Điền [${startNum + i}]] ${q.prompt}`,
        options: q.options, correctIndex: q.correctIndex,
        optionExplanations: q.exps, ruleSummary: q.rule, ieltsTip: q.tip, stageLevel: 4
      });
    });
  }

  addP6(131, 'Thông báo chuyển đổi kho bãi',
    `MEMORANDUM — To: Warehouse Staff | Subject: Relocation to District 9 Hub\n\nOn August 1, operations will officially transition from our aging Thu Duc depot to the newly constructed District 9 Fulfillment Hub. The modern site offers automated sorting belts and [131] _____ loading bays to handle holiday order surges.\n\nShuttle buses will depart from our current entrance at 7:15 A.M. daily during the first month. [132] _____.\n\nAll supervisors must complete a mandatory safety walkthrough [133] _____ July 25. Your continued [134] _____ during this move is deeply appreciated.\n\nOperations Management`,
    [
      { category:'vocab', prompt:'Chọn từ điền vào [131]:', options:['expanded','retired','broken','anonymous'], correctIndex:0,
        exps:['Đúng: "expanded loading bays" = khu bốc xếp mở rộng để xử lý đơn cao điểm.','Sai: nghỉ hưu — sai nghĩa.','Sai: bị hỏng — mâu thuẫn với từ "modern".','Sai: ẩn danh — sai nghĩa.'],
        rule:'Khớp sắc thái tích cực của cơ sở mới (modern, automated, expanded).', tip:'Holiday order surges = lượng đơn tăng vọt dịp lễ.' },
      { category:'reading', prompt:'Chọn câu chèn vào [132]:', options:['This service is completely free for all full-time and temporary employees.','The old printer in accounting ran out of magenta ink.','Parking fees downtown doubled last winter.','Several suppliers asked for paper invoices instead.'], correctIndex:0,
        exps:['Đúng: "This service" nối thẳng về "Shuttle buses" ở câu ngay trước.','Sai: lạc đề sang máy in.','Sai: lạc đề sang đỗ xe trung tâm.','Sai: lạc đề sang hóa đơn giấy.'],
        rule:'Đại từ chỉ định "This service" luôn giải thích thêm cho danh từ dịch vụ câu liền trước.', tip:'Bám sát kỹ thuật nối từ (shuttle buses → this service).' },
      { category:'grammar', prompt:'Chọn giới từ điền vào [133]:', options:['by','since','during','until'], correctIndex:0,
        exps:['Đúng: "complete ... by July 25" = hoàn tất chậm nhất ngày 25/7.','Sai: "since" đi với thì hoàn thành.','Sai: "during" đi với danh từ sự kiện/khoảng thời gian.','Sai: "until" chỉ hành động kéo dài liên tục.'],
        rule:'Hạn chót cho 1 hành động hoàn thành (complete/finish/submit) → by + date.', tip:'Đừng nhầm by (trước hạn) với until (suốt tới lúc).' },
      { category:'grammar', prompt:'Chọn từ loại đúng điền vào [134]:', options:['dedicate','dedicated','dedication','dedicating'], correctIndex:2,
        exps:['Sai: động từ không đứng sau "Your continued".','Sai: tính từ cần thêm danh từ phía sau.','Đúng: danh từ "dedication" (sự tận tâm/cống hiến).','Sai: V-ing không tự nhiên trong mẫu thư này.'],
        rule:'Your + adj (continued) + NOUN (dedication / support / cooperation).', tip:'Học mẫu kết thư công sở: Your continued ___ is deeply appreciated.' }
    ]
  );

  addP6(135, 'Thư cảm ơn sau hội nghị',
    `Dear Ms. Pham,\n\nThank you for attending the Asia FinTech Forum last week in Ho Chi Minh City. We hope the panel discussions sparked valuable ideas for your product roadmap.\n\n[135] _____ All recorded keynote sessions and speaker slide decks are now available on our attendee portal using the password sent at registration.\n\nPlease take two minutes to complete our post-event survey so we can [136] _____ next year’s agenda to your priorities. Respondents will automatically receive a 15% [137] _____ toward early-bird passes for 2027.\n\nWe look forward to [138] _____ you again next spring.\n\nBest regards,\nKevin Tran — Program Chair`,
    [
      { category:'reading', prompt:'Chọn câu chèn vào [135]:', options:['As promised, we are sharing the digital event materials with you today.','Unfortunately, the keynote hall was closed due to rain.','Please wire your overdue booth deposit immediately.','The airport shuttle leaves every thirty minutes.'], correctIndex:0,
        exps:['Đúng: mở ra câu sau ("recorded keynote sessions and speaker slide decks are now available").','Sai: mâu thuẫn với hội nghị đã kết thúc tốt đẹp.','Sai: giọng điệu đòi nợ sai hoàn toàn.','Sai: nhắc xe sân bay, lệch thời điểm.'],
        rule:'Câu giới thiệu đầu đoạn 2 dẫn dắt thẳng vào "digital event materials".', tip:'Đọc câu SAU chỗ trống để bắt từ đồng nghĩa (materials ↔ slide decks).' },
      { category:'vocab', prompt:'Chọn động từ điền vào [136]:', options:['tailor','ignore','cancel','postpone'], correctIndex:0,
        exps:['Đúng: "tailor ... to your priorities" = tinh chỉnh/may đo chương trình theo ưu tiên của bạn.','Sai: bỏ qua — sai logic khảo sát.','Sai: hủy — sai nghĩa.','Sai: trì hoãn — sai nghĩa.'],
        rule:'Cụm cố định: tailor something to someone’s needs/priorities.', tip:'Tailor (v) = điều chỉnh cho thật phù hợp.' },
      { category:'vocab', prompt:'Chọn danh từ điền vào [137]:', options:['discount','penalty','delay','vacancy'], correctIndex:0,
        exps:['Đúng: "15% discount toward early-bird passes" = giảm 15% cho vé mua sớm.','Sai: tiền phạt — vô lý khi cảm ơn.','Sai: trì hoãn — sai nghĩa.','Sai: chỗ trống — sai nghĩa.'],
        rule:'Ưu đãi sau khảo sát → discount / voucher / credit.', tip:'Đọc tỷ lệ % + mục đích ưu đãi để chốt nhanh danh từ.' },
      { category:'grammar', prompt:'Chọn dạng động từ điền vào [138]:', options:['welcome','welcoming','welcomed','to welcome'], correctIndex:1,
        exps:['Sai: "to" trong "look forward to" là GIỚI TỪ nên không cộng V nguyên mẫu.','Đúng: "look forward to + V-ing".','Sai: bị động sai nghĩa.','Sai: thừa "to" lặp cấu trúc.'],
        rule:'Cấu trúc tủ TOEIC mọi thời đại: look forward to + V-ing / Noun.', tip:'Thấy "look forward to ___" → chốt V-ing trong nửa giây!' }
    ]
  );

  addP6(139, 'Email thông báo bảo trì hệ thống',
    `Subject: Scheduled Cloud Billing Maintenance — Sunday 2:00–4:00 A.M.\n\nValued Customers,\nOn Sunday morning, our engineering team will perform routine database upgrades to boost checkout [139] _____ and payment security.\n\nDuring this two-hour window, invoice downloads will be temporarily [140] _____. Automated recurring subscriptions will NOT be affected and will process normally once maintenance concludes. [141] _____\n\nShould you encounter any unexpected errors after 4:00 A.M., please reach our 24/7 help desk [142] _____ live chat or email.\n\nCloudLedger Operations`,
    [
      { category:'vocab', prompt:'Chọn danh từ điền vào [139]:', options:['reliability','congestion','hesitation','complaint'], correctIndex:0,
        exps:['Đúng: "boost checkout reliability" = tăng độ tin cậy/ổn định khi thanh toán.','Sai: tắc nghẽn — tiêu cực.','Sai: do dự — sai nghĩa.','Sai: phàn nàn — tiêu cực.'],
        rule:'Boost (tăng cường) luôn đi với danh từ tích cực (reliability, speed, efficiency).', tip:'Checkout reliability = thanh toán ổn định không lỗi.' },
      { category:'vocab', prompt:'Chọn tính từ điền vào [140]:', options:['unavailable','profitable','permanent','spacious'], correctIndex:0,
        exps:['Đúng: "temporarily unavailable" = tạm thời không khả dụng trong lúc bảo trì.','Sai: sinh lời — sai ngữ cảnh.','Sai: vĩnh viễn — mâu thuẫn với "temporarily".','Sai: rộng rãi — sai nghĩa.'],
        rule:'Cụm thông báo kỹ thuật chuẩn: temporarily unavailable.', tip:'Cặp đối lập: temporarily (tạm) ↔ permanent (vĩnh viễn).' },
      { category:'reading', prompt:'Chọn câu chèn vào [141]:', options:['Therefore, you do not need to re-enter your payment details.','We recommend canceling your account permanently today.','All employees will wear winter jackets inside the server room.','Our office cafeteria serves soup on Tuesdays.'], correctIndex:0,
        exps:['Đúng: kết luận logic với câu trước ("recurring subscriptions will NOT be affected").','Sai: mâu thuẫn hoàn toàn.','Sai: chi tiết áo khoác lạc đề.','Sai: nhà ăn lạc đề.'],
        rule:'"Therefore" rút ra hành động yên tâm cho khách hàng.', tip:'Đọc cả 2 câu quanh chỗ trống để kiểm tra mạch logic.' },
      { category:'grammar', prompt:'Chọn giới từ điền vào [142]:', options:['via','between','among','beside'], correctIndex:0,
        exps:['Đúng: "via live chat or email" = thông qua kênh chat trực tiếp hoặc email.','Sai: "between" cần cặp A and B.','Sai: "among" chỉ ở giữa nhóm >=3 vật.','Sai: "beside" chỉ vị trí vật lý bên cạnh.'],
        rule:'Giới từ chỉ phương thức/kênh liên lạc: via / through / by.', tip:'Via = thông qua (cực phổ biến trong email hỗ trợ kỹ thuật).' }
    ]
  );

  addP6(143, 'Bản tin khai trương chuỗi quán cà phê',
    `LOCAL BUSINESS NEWS — BeanCraft Opens Fifth Roastery\n\nSpecialty coffee chain BeanCraft celebrated the grand opening of its fifth store on Saturday, drawing more than 400 residents throughout the morning. Known for ethically sourced beans roasted in small batches, the brand has steadily [143] _____ a loyal following among remote workers seeking quiet seating.\n\nUnlike its smaller kiosks, the new flagship shop features a dedicated tasting bar and two reservable meeting pods. [144] _____\n\nFounder Mai Le noted that sales have risen 35% year over year, [145] _____ plans to enter two neighboring cities early next year. Customers who bring a reusable tumbler receive a $1 [146] _____ on every beverage.`,
    [
      { category:'vocab', prompt:'Chọn động từ điền vào [143]:', options:['built','refused','damaged','postponed'], correctIndex:0,
        exps:['Đúng: "built a loyal following" = xây dựng được tệp khách hàng trung thành.','Sai: từ chối — sai nghĩa.','Sai: làm hại — trái nghĩa.','Sai: trì hoãn — sai nghĩa.'],
        rule:'Collocation marketing: build a loyal following.', tip:'Steadily + built = xây dựng vững chắc theo thời gian.' },
      { category:'reading', prompt:'Chọn câu chèn vào [144]:', options:['These soundproof booths can be booked hourly through the BeanCraft app.','The city library closes at 5 P.M. on Sundays.','Shipping containers arrived late at the harbor.','Tax forms are due by April 15.'], correctIndex:0,
        exps:['Đúng: "These soundproof booths" giải thích trực tiếp cho "two reservable meeting pods".','Sai: thư viện lạc đề.','Sai: container lạc đề.','Sai: thuế lạc đề.'],
        rule:'Cặp paraphrase nối mạch: meeting pods ↔ soundproof booths.', tip:'Reservable = có thể đặt trước qua ứng dụng.' },
      { category:'grammar', prompt:'Chọn phân từ điền vào [145]:', options:['prompt','prompted','prompting','prompts'], correctIndex:2,
        exps:['Sai: câu đã có mệnh đề chính.','Sai: sai thể bị động.','Đúng: mệnh đề phân từ hiện tại chỉ kết quả tất yếu ", prompting plans..." (qua đó thúc đẩy kế hoạch mở rộng).','Sai: không chia động từ đơn lẻ sau dấu phẩy.'],
        rule:'Clause, + V-ing (prompting/leading to/resulting in) diễn tả kết quả kéo theo.', tip:'Dấu phẩy trước chỗ trống + tân ngữ phía sau → ưu tiên V-ing chủ động!' },
      { category:'vocab', prompt:'Chọn danh từ điền vào [146]:', options:['reduction','receipt','signature','permit'], correctIndex:0,
        exps:['Đúng: "$1 reduction on every beverage" = giảm $1 cho mỗi ly đồ uống.','Sai: hóa đơn — sai nghĩa ưu đãi.','Sai: chữ ký — vô nghĩa.','Sai: giấy phép — sai nghĩa.'],
        rule:'Cụm ưu đãi môi trường: $1 reduction / discount on every beverage.', tip:'Reusable tumbler = bình giữ nhiệt tái sử dụng.' }
    ]
  );

  // PART 7 — 24 NEW QUESTIONS (Q147-Q170: 3 Single + 2 Double + 1 Triple)
  function addP7(startNum, title, passage, qs) {
    qs.forEach((q, i) => {
      T.push({
        id: `toeic2-r-${startNum + i}`, part: 7, category: 'reading',
        topic: `Set 2 · Part 7 · ${title}`, passage,
        prompt: `[Đề 2 · Câu ${startNum + i} — ${title}] ${q.prompt}`,
        options: q.options, correctIndex: q.correctIndex,
        optionExplanations: q.exps, ruleSummary: q.rule, ieltsTip: q.tip, stageLevel: 4
      });
    });
  }

  // Single 1 (4q): Q147-Q150
  addP7(147, 'Thông báo hoàn vé sự kiện',
    `HARBOR SYMPHONY — Weather Cancellation Notice\n\nDue to severe lightning forecasts, tonight’s outdoor "Twilight Classics" concert (May 16) at Pier 4 has been canceled for guest safety. Ticket holders may choose one of three options by May 30:\n1) Exchange seamlessly for the indoor encore concert on June 14 (no fee).\n2) Convert ticket value into a 120% voucher valid for any 2026–2027 performance.\n3) Request a full refund to the original payment method (allow 7–10 business days).\nPlease submit your preference at harborsymphony.example/manage.`,
    [
      { prompt:'Why was the May 16 concert canceled?', options:['The conductor fell ill','Severe lightning was forecast','Pier 4 ran out of chairs','Low ticket sales'], correctIndex:1,
        exps:['Sai: không nhắc nhạc trưởng ốm.','Đúng: "Due to severe lightning forecasts".','Sai: không thiếu ghế.','Sai: không nói ế vé.'], rule:'Nguyên nhân nằm ngay sau "Due to".', tip:'Lightning = sét đánh.' },
      { prompt:'What incentive encourages guests to accept a voucher?', options:['A free backstage tour','20% bonus value above the original ticket price','Two complimentary dinners','Front-row seats forever'], correctIndex:1,
        exps:['Sai: không nhắc hậu trường.','Đúng: "120% voucher" = thêm 20% giá trị vé gốc.','Sai: không nhắc bữa tối.','Sai: không nhắc ghế hàng đầu.'], rule:'120% = gốc 100% + thưởng 20%.', tip:'Đọc kỹ con số % đi kèm chữ voucher.' },
      { prompt:'How long might a bank refund take to appear?', options:['24 hours','3 days','7–10 business days','One month'], correctIndex:2,
        exps:['Sai: không phải 24h.','Sai: không phải 3 ngày.','Đúng: "allow 7–10 business days".','Sai: không phải 1 tháng.'], rule:'Allow X business days = thời gian xử lý hoàn tiền.', tip:'Business days = ngày làm việc (trừ cuối tuần).' },
      { prompt:'By when must guests select their preferred option?', options:['May 16','May 30','June 14','December 31'], correctIndex:1,
        exps:['Sai: 16/5 là ngày hủy show.','Đúng: "by May 30".','Sai: 14/6 là ngày diễn bù trong nhà.','Sai: không nhắc 31/12.'], rule:'Khớp hạn lựa chọn (May 30) trước ngày diễn bù (June 14).', tip:'Tách biệt rõ 3 mốc ngày.' }
    ]
  );

  // Single 2 (4q): Q151-Q154
  addP7(151, 'Email báo cáo kiểm tra chất lượng',
    `From: qa-lead@veloxparts.example\nTo: manufacturing@veloxparts.example\nSubject: Batch #VP-220 Inspection Hold\n\nTeam,\nDuring routine stress testing this morning, 12 out of 400 aluminum brackets from Batch #VP-220 showed hairline fractures along the mounting hole—exceeding our 0.5% defect threshold. I have placed the entire batch on shipping hold.\n\nInitial review points to worn cutting blades on CNC Machine #3, which was due for servicing next Friday. Maintenance will swap the blades tonight and run a 50-unit calibration batch tomorrow morning. Do not release #VP-220 until QA signs off after secondary ultrasonic scans.`,
    [
      { prompt:'What defect rate did Batch #VP-220 show?', options:['0.5%','1.2%','3.0%','12%'], correctIndex:2,
        exps:['Sai: 0.5% là ngưỡng cho phép tối đa.','Sai: tính sai.','Đúng: 12 / 400 = 3.0% (cao gấp 6 lần ngưỡng 0.5%).','Sai: 12 là số lượng lỗi, không phải %.'], rule:'Phép tính nhanh Part 7: 12 ÷ 400 = 3%.', tip:'Chú ý phân biệt số lượng lỗi (12) với tỷ lệ lỗi (3%).' },
      { prompt:'What is the suspected cause of the fractures?', options:['Low-quality shipping foam','Worn cutting blades on CNC Machine #3','Overheating warehouse','Operator absences'], correctIndex:1,
        exps:['Sai: không nhắc xốp bọc.','Đúng: "worn cutting blades on CNC Machine #3".','Sai: không nhắc kho nóng.','Sai: không nhắc nghỉ làm.'], rule:'"Points to" = chỉ ra nguyên nhân khả nghi.', tip:'Worn = bị mòn do sử dụng lâu.' },
      { prompt:'What action is planned for tomorrow morning?', options:['Shipping the entire batch immediately','Running a 50-unit calibration test','Closing the factory for a week','Purchasing a brand-new CNC machine'], correctIndex:1,
        exps:['Sai: đang tạm giữ giao hàng.','Đúng: "run a 50-unit calibration batch tomorrow morning".','Sai: không đóng nhà máy.','Sai: chỉ thay lưỡi dao (swap the blades).'], rule:'Tách bạch việc tối nay (swap blades) và sáng mai (50-unit calibration).', tip:'Calibration = chạy hiệu chỉnh kiểm tra độ chuẩn.' },
      { prompt:'When can Batch #VP-220 be shipped?', options:['Never','Immediately after night shift','Only after QA approves ultrasonic scan results','Next Friday automatically'], correctIndex:2,
        exps:['Sai: vẫn chờ kiểm tra lại.','Sai: chưa được duyệt ngay.','Đúng: "until QA signs off after secondary ultrasonic scans".','Sai: thứ Sáu tuần sau là lịch bảo trì cũ.'], rule:'Sign off on = phê duyệt chính thức cho phép đi tiếp.', tip:'Cụm "until X signs off" = điều kiện bắt buộc.' }
    ]
  );

  // Single 3 (4q): Q155-Q158
  addP7(155, 'Quảng cáo không gian làm việc chung',
    `WORKLOFT COWORKING — District 1 Studio\nFlexible Workspaces Designed for Focus\n• Hot Desk Pass: $15/day or $190/month (open lounge + high-speed fiber Wi-Fi)\n• Dedicated Desk: $320/month (lockable drawer + 24/7 keycard + 4 meeting-room hours)\n• Private Office (4 seats): $1,250/month (soundproof glass + branding sign + 12 meeting-room hours)\nAll plans include unlimited specialty coffee, printing credits (100 pages/month), and rooftop networking mixers every Friday at 5:30 P.M. Book a free tour at workloft.example.`,
    [
      { prompt:'Which plan includes 24/7 keycard access and a lockable drawer?', options:['Daily Hot Desk Pass','Monthly Hot Desk Pass','Dedicated Desk','Free Tour'], correctIndex:2,
        exps:['Sai: không bao gồm tủ khóa & 24/7.','Sai: chỉ có open lounge + Wi-Fi.','Đúng: "Dedicated Desk: $320/month (lockable drawer + 24/7 keycard)".','Sai: chỉ là tham quan thử.'], rule:'Đọc đối chiếu danh mục tiện ích của từng gói giá.', tip:'Dedicated desk = bàn làm việc cố định riêng.' },
      { prompt:'How many meeting-room hours come with the Private Office?', options:['None','4 hours','12 hours','Unlimited'], correctIndex:2,
        exps:['Sai: vẫn có.','Sai: 4 giờ là của Dedicated Desk.','Đúng: "12 meeting-room hours".','Sai: không giới hạn là cà phê.'], rule:'Đọc đúng dòng "Private Office (4 seats)".', tip:'Đừng nhầm 4 seats (số người) với 4 hours!' },
      { prompt:'What benefit is shared across ALL membership plans?', options:['Soundproof glass offices','Unlimited specialty coffee','Company branding signs','Free overnight lodging'], correctIndex:1,
        exps:['Sai: chỉ có ở Private Office.','Đúng: "All plans include unlimited specialty coffee".','Sai: chỉ có ở Private Office.','Sai: không cung cấp chỗ ngủ.'], rule:'Câu "All plans include..." áp dụng chung mọi gói.', tip:'Networking mixer = buổi gặp gỡ giao lưu kết nối.' },
      { prompt:'How much would 10 separate daily Hot Desk passes cost?', options:['$150','$190','$320','$1,250'], correctIndex:0,
        exps:['Đúng: 10 × $15/ngày = $150 (rẻ hơn gói tháng $190 nếu chỉ đi 10 ngày).','Sai: $190 là gói tháng.','Sai: $320 là bàn cố định.','Sai: $1,250 là phòng riêng.'], rule:'Nhân trực tiếp đơn giá ngày × số ngày sử dụng.', tip:'Kiểm tra xem mua lẻ hay gói tháng có lợi hơn!' }
    ]
  );

  // Double Passage (5q): Q159-Q163 — Contract Summary + Client Change Request
  addP7(159, 'Đọc kép · Hợp đồng thiết kế & Yêu cầu thay đổi',
    `[DOC 1 — DESIGN CONTRACT SUMMARY]\nAgency: PixelNorth Studio | Client: Crestline Apparel\nProject: E-Commerce Website Redesign\nFixed Fee: $14,000 (covers homepage, catalog, checkout, and 2 revision rounds)\nTarget Launch: October 10\nExtra work billed at $110/hour.\n\n[DOC 2 — EMAIL FROM CLIENT (SEPT 26)]\nHi PixelNorth,\nThe homepage and catalog look fantastic! Before launch, our marketing team decided we also need a custom size-finder quiz page and three extra revision rounds on the checkout screen. Could you estimate the additional hours and let us know whether the October 10 launch date will shift?`,
    [
      { prompt:'What is included in the $14,000 fixed fee?', options:['Unlimited revision rounds','Homepage, catalog, checkout, and 2 revision rounds','A custom size-finder quiz','Monthly server hosting'], correctIndex:1,
        exps:['Sai: chỉ có 2 vòng sửa.','Đúng: Doc 1 liệt kê đầy đủ 4 hạng mục đó.','Sai: quiz chọn size là yêu cầu phát sinh thêm ở Doc 2.','Sai: không nhắc hosting.'], rule:'Đối chiếu hạng mục trong hợp đồng gốc (Doc 1) với phát sinh mới (Doc 2).', tip:'Fixed fee = mức phí trọn gói cố định.' },
      { prompt:'What new feature is Crestline Apparel requesting?', options:['A mobile payment gateway','A custom size-finder quiz page','A physical store blueprint','Paper catalogs'], correctIndex:1,
        exps:['Sai: không nhắc cổng thanh toán.','Đúng: "custom size-finder quiz page".','Sai: không nhắc cửa hàng.','Sai: là web e-commerce.'], rule:'Phân biệt yêu cầu nằm trong phạm vi vs ngoài phạm vi (out of scope).', tip:'Đọc kỹ các yêu cầu thêm bắt đầu bằng "we also need...".' },
      { prompt:'How many total revision rounds would the client end up having if approved?', options:['Two','Three','Five','Six'], correctIndex:2,
        exps:['Sai: 2 là số cũ trong hợp đồng.','Sai: 3 là số vòng phát sinh thêm.','Đúng: 2 vòng gốc + 3 vòng thêm = 5 vòng chỉnh sửa.', 'Sai: sai phép cộng.'], rule:'Cộng gộp số gốc (Doc 1) + số yêu cầu thêm (Doc 2): 2 + 3 = 5.', tip:'Chữ "extra" luôn báo hiệu phải cộng thêm!' },
      { prompt:'How much does PixelNorth charge for out-of-scope labor?', options:['$80/hour','$110/hour','$140/hour','$200/hour'], correctIndex:1,
        exps:['Sai: không phải $80.','Đúng: Doc 1 ghi "Extra work billed at $110/hour".','Sai: không phải $140.','Sai: không phải $200.'], rule:'Tìm đơn giá phụ trội ở dòng cuối Doc 1.', tip:'Out-of-scope = ngoài phạm vi hợp đồng gốc.' },
      { prompt:'What concern does the client raise about the launch timeline?', options:['They want to cancel launch forever','They ask if October 10 will have to be delayed','They want to launch on September 26','They changed the agency'], correctIndex:1,
        exps:['Sai: không hủy ra mắt.','Đúng: "whether the October 10 launch date will shift".','Sai: 26/9 là ngày gửi mail.','Sai: vẫn làm việc với PixelNorth.'], rule:'Shift (date) = bị dời lịch / trễ tiến độ.', tip:'Đọc kỹ câu hỏi kết email.' }
    ]
  );

  // Double Passage 2 (5q): Q164-Q168? Wait we want total 70q: 30+16+24=70 -> we have 4+4+4+5 = 17 so need 7 more (Q164-Q170 = 7q) -> let's do 2 + 5 (1 quick notice 2q + 1 triple 5q = 7q!)
  addP7(164, 'Chuỗi tin nhắn kiểm tra lịch họp',
    `[14:05] Linh: Hey Omar, our Tokyo vendor confirmed they can join the demo tomorrow at 9:00 A.M. ICT.\n[14:06] Omar: Wait—isn’t 9:00 A.M. in Vietnam 11:00 A.M. in Tokyo? Let’s double-check the Zoom invite before sending.\n[14:08] Linh: Yes, ICT is two hours behind JST! I already adjusted the invite to show both time zones clearly.`,
    [
      { prompt:'What did Omar want to verify?', options:['The vendor’s phone number','The time-zone difference between Vietnam and Tokyo','The Zoom password','The presentation slides'], correctIndex:1,
        exps:['Sai: không nhắc SĐT.','Đúng: kiểm tra độ lệch giờ 9 A.M. ICT = 11 A.M. JST.', 'Sai: không nhắc mật khẩu.','Sai: không nhắc slide.'], rule:'Đối chiếu chênh lệch múi giờ (2 hours behind JST).', tip:'Double-check = kiểm tra kỹ lại lần hai.' },
      { prompt:'How did Linh prevent confusion on the calendar invite?', options:['She canceled the call','She displayed both time zones clearly','She asked Omar to call by phone','She changed the date to Monday'], correctIndex:1,
        exps:['Sai: không hủy cuộc gọi.','Đúng: "adjusted the invite to show both time zones clearly".','Sai: vẫn dùng Zoom.','Sai: vẫn họp ngày mai.'], rule:'Câu trả lời cuối chốt giải pháp thực tế.', tip:'ICT (UTC+7) kém JST (UTC+9) đúng 2 tiếng.' }
    ]
  );

  addP7(166, 'Đọc 3 văn bản · Khảo sát, Biểu đồ & Email HR',
    `[DOC 1 — ANNUAL TRAINING SUMMARY]\nBudget per employee: $600/year (unused funds expire Dec 31).\nEligible uses: online courses, certifications, industry books, and exam fees.\n\n[DOC 2 — TRAINING REQUEST FORM (NOV 12)]\nEmployee: Minh Vu (Product Team)\nItem: AWS Solutions Architect Course + Exam Voucher — $540\nPreviously used in 2026: $120 (UX Strategy Book + Workshop)\n\n[DOC 3 — HR REPLY EMAIL (NOV 14)]\nHi Minh,\nWe approved your request in principle, but note your combined 2026 total would reach $660—exceeding the annual cap by $60. Please confirm whether you prefer to pay the $60 difference yourself or defer the $150 exam voucher until January’s 2027 budget opens.`,
    [
      { prompt:'How much remaining 2026 budget did Minh have BEFORE submitting the Nov 12 request?', options:['$120','$480','$540','$600'], correctIndex:1,
        exps:['Sai: $120 là phần đã tiêu.','Đúng: $600 − $120 = $480 còn lại.', 'Sai: $540 là chi phí khóa mới.','Sai: $600 là tổng hạn mức năm.'], rule:'Phép trừ chéo Doc 1 − Doc 2: 600 − 120 = 480.', tip:'Remaining budget = tổng hạn mức trừ đã dùng.' },
      { prompt:'By how much does Minh’s combined total exceed the annual limit?', options:['$40','$60','$120','$150'], correctIndex:1,
        exps:['Sai: sai phép tính.','Đúng: $540 + $120 = $660; vượt hạn mức $600 đúng $60.', 'Sai: $120 là số đã dùng trước đó.','Sai: $150 là lệ phí voucher thi.'], rule:'Doc 3 xác nhận trực tiếp con số vượt $60.', tip:'Đọc chéo số liệu cả 3 tài liệu để kiểm chứng.' },
      { prompt:'What happens to unused training money after December 31?', options:['It doubles next year','It converts to cash bonuses','It expires','It transfers to coworkers'], correctIndex:2,
        exps:['Sai: không nhân đôi.','Sai: không đổi thành tiền thưởng.','Đúng: Doc 1 ghi "unused funds expire Dec 31".','Sai: không chuyển cho đồng nghiệp.'], rule:'Chi tiết chính sách nằm trong ngoặc đơn ở Doc 1.', tip:'Chú ý thông tin phụ trong dấu ngoặc!' },
      { prompt:'Which option would let Minh stay within the 2026 budget WITHOUT paying out of pocket?', options:['Canceling his UX book retroactively','Paying $60 in cash','Deferring the $150 exam voucher to 2027','Asking for a promotion'], correctIndex:2,
        exps:['Sai: đã dùng $120 rồi.','Sai: trả $60 là tự bù tiền túi.','Đúng: dời $150 sang ngân sách 2027 → tổng 2026 chỉ còn $120 + ($540 − $150) = $510 < $600!', 'Sai: không nhắc thăng chức.'], rule:'Defer = dời sang kỳ ngân sách sau.', tip:'Câu suy luận số liệu cực hay của TOEIC 900+!' },
      { prompt:'What is Minh’s department?', options:['Human Resources','Finance','Product Team','Customer Support'], correctIndex:2,
        exps:['Sai: HR là bên duyệt.','Sai: không nhắc kế toán.','Đúng: Doc 2 ghi "Minh Vu (Product Team)".','Sai: không nhắc CSKH.'], rule:'Kiểm tra trường thông tin đơn giản ở đầu biểu mẫu Doc 2.', tip:'Đừng đọc sót dòng định danh trong ngoặc đơn!' }
    ]
  );
})();
