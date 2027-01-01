window.LexiApp = window.LexiApp || {};
window.LexiApp.TOEIC_FULL = window.LexiApp.TOEIC_FULL || { listening: [], reading: [] };

// TOEIC Full Listening — Chunk 1: Part 1 (Q1-Q6), Part 2 (Q7-Q31), Part 3 Conversations 1-6 (Q32-Q49)
(function () {
  const L = window.LexiApp.TOEIC_FULL.listening;
  function push(q) { L.push(q); }

  function p1(num, scene, opts, correctIndex, exps, rule, tip) {
    push({
      id: `toeic-l-${num}`,
      part: 1,
      category: 'listening',
      topic: 'Part 1 · Mô tả hình ảnh',
      audioPrompt: `Question ${num}. ${opts.map((o, i) => `(${['A','B','C','D'][i]}) ${o}`).join('. ')}.`,
      prompt: `[Câu ${num} · Part 1] Bối cảnh hình ảnh: ${scene}\nHãy nghe 4 câu mô tả (A–D) và chọn câu mô tả chính xác nhất:`,
      options: opts,
      correctIndex,
      optionExplanations: exps,
      ruleSummary: rule,
      ieltsTip: tip,
      stageLevel: 2
    });
  }

  // PART 1 (Q1 - Q6)
  p1(1,
    'Một nhân viên nữ đang cầm máy tính bảng và sắp xếp các hộp hàng trên kệ kho.',
    [
      'She is carrying a box down the staircase.',
      'She is organizing items on a shelf.',
      'She is repairing a broken computer monitor.',
      'She is sweeping the warehouse floor.'
    ],
    1,
    [
      'Sai: không có hành động đi xuống cầu thang (down the staircase).',
      'Đúng: "organizing items on a shelf" khớp chính xác hành động sắp xếp hàng lên kệ.',
      'Sai: hình ảnh không có việc sửa màn hình máy tính hỏng (repairing a monitor).',
      'Sai: nhân viên không quét sàn nhà kho (sweeping the floor).'
    ],
    'Part 1 thì hiện tại tiếp diễn (is/are + V-ing) mô tả hành động đang diễn ra trực tiếp trong ảnh.',
    'Nghe kỹ động từ chính + tân ngữ; loại ngay phương án chứa hành động không xuất hiện (bẫy liên tưởng).'
  );

  p1(2,
    'Hai người đàn ông mặc vest đang ngồi đối diện nhau ở bàn họp, có laptop và tài liệu mở trước mặt.',
    [
      'They are shaking hands near the elevator.',
      'They are reviewing documents across a table.',
      'They are installing a projector on the ceiling.',
      'They are waiting in line at the reception desk.'
    ],
    1,
    [
      'Sai: không phải đang bắt tay gần thang máy (near the elevator).',
      'Đúng: "reviewing documents across a table" mô tả chính xác hai người ngồi đối diện xem tài liệu.',
      'Sai: không có hành động lắp máy chiếu lên trần nhà.',
      'Sai: không có quầy lễ tân hay cảnh xếp hàng (waiting in line).'
    ],
    'Trong ảnh có 2 người trở lên, động từ thường chia ở "They are + V-ing".',
    'Chú ý giới từ chỉ vị trí: across from (đối diện), next to (bên cạnh), near (gần).'
  );

  p1(3,
    'Một quán cà phê ngoài trời: nhiều chiếc bàn tròn có ô che nắng đặt dọc vỉa hè, chưa có khách ngồi.',
    [
      'Customers are ordering coffee at the counter.',
      'Outdoor tables have been arranged along the walkway.',
      'A waiter is wiping down the dining chairs.',
      'Umbrellas are being folded up for storage.'
    ],
    1,
    [
      'Sai: bối cảnh nêu rõ chưa có khách ngồi (bẫy người không tồn tại).',
      'Đúng: cấu trúc bị động hiện tại hoàn thành "have been arranged" mô tả trạng thái đồ vật đã được sắp sẵn.',
      'Sai: không có bồi bàn đang lau ghế trong ảnh.',
      'Sai: bị động tiếp diễn "are being folded" cần có người đang thực hiện hành động gấp ô.'
    ],
    'Phân biệt cực quan trọng: "have been + V3" (trạng thái tĩnh đã xong) vs "are being + V3" (đang có người tác động).',
    'Ảnh KHÔNG có người → hầu như luôn loại các câu có "being + V3"!'
  );

  p1(4,
    'Một kỹ sư đội mũ bảo hộ đang đứng cạnh chiếc xe nâng hàng và chỉ tay vào bản vẽ kỹ thuật.',
    [
      'A worker is pointing at a set of plans.',
      'A truck is being loaded with timber.',
      'Some workers are painting a concrete wall.',
      'Safety helmets are piled on the ground.'
    ],
    0,
    [
      'Đúng: "pointing at a set of plans" (chỉ vào bộ bản vẽ) mô tả đúng hành động chính.',
      'Sai: ảnh chỉ có kỹ sư đứng cạnh xe nâng, không có cảnh chất gỗ lên xe tải.',
      'Sai: chỉ có 1 kỹ sư, không có nhóm thợ đang sơn tường bê tông.',
      'Sai: mũ bảo hộ đang được đội trên đầu, không phải chất đống dưới đất (piled on the ground).'
    ],
    'Part 1 rất hay paraphrase "blueprint / technical drawing" → "a set of plans".',
    'Ghi nhớ cặp từ hay gặp: wearing (trạng thái đang mặc/đội) vs putting on (hành động đang mặc vào).'
  );

  p1(5,
    'Một hành khách đang kéo vali có bánh xe đi ngang qua bảng lịch bay điện tử trong nhà ga sân bay.',
    [
      'A traveler is pulling a wheeled suitcase past a display board.',
      'Passengers are boarding a train from platform three.',
      'A security officer is inspecting a backpack.',
      'A flight attendant is pouring beverages for guests.'
    ],
    0,
    [
      'Đúng: "pulling a wheeled suitcase past a display board" mô tả chính xác cả hành động và đồ vật.',
      'Sai: bối cảnh là sân bay, không phải lên tàu hỏa ở sân ga số 3.',
      'Sai: không có nhân viên an ninh đang kiểm tra ba lô.',
      'Sai: không có tiếp viên hàng không rót đồ uống.'
    ],
    'Giới từ "past" nghĩa là "đi ngang qua" một vật cố định (display board = bảng điện tử).',
    'Nghe hết cả 4 phương án trước khi khoanh để không sập bẫy từ gần đúng.'
  );

  p1(6,
    'Phòng trưng bày nghệ thuật yên tĩnh: nhiều khung tranh treo thẳng hàng trên tường trắng và ánh đèn rọi từ trần nhà.',
    [
      'A painter is hanging a large canvas on the wall.',
      'Artwork is displayed in evenly spaced rows on a wall.',
      'Visitors are taking photos of a sculpture.',
      'Carpenters are polishing a wooden bench.'
    ],
    1,
    [
      'Sai: phòng yên tĩnh không có người; không có họa sĩ đang treo tranh.',
      'Đúng: "Artwork is displayed in evenly spaced rows" mô tả chính xác trạng thái tranh treo thẳng hàng.',
      'Sai: không có khách tham quan hay tượng điêu khắc.',
      'Sai: không có thợ mộc đánh bóng ghế gỗ.'
    ],
    'Bị động đơn giản "is/are + V3" dùng để miêu tả vị trí/trạng thái cố định của đồ vật.',
    'Trong ảnh phong cảnh/nội thất tĩnh, chú ý động từ trạng thái: displayed, mounted, lined up, parked.'
  );

  // PART 2 (Q7 - Q31) — 25 Question-Response
  function p2(num, qText, opts, correctIndex, exps, rule, tip) {
    push({
      id: `toeic-l-${num}`,
      part: 2,
      category: 'listening',
      topic: 'Part 2 · Hỏi – Đáp ngắn',
      audioPrompt: `${qText} ... (A) ${opts[0]}. (B) ${opts[1]}. (C) ${opts[2]}.`,
      prompt: `[Câu ${num} · Part 2] Nghe câu hỏi/câu nói và chọn lời đáp tự nhiên nhất:\n(Nhấn nút "Nghe" để luyện nghe thật — chỉ hiện câu chữ sau khi xem giải thích hoặc luyện tập)`,
      _hiddenText: qText,
      options: opts,
      correctIndex,
      optionExplanations: exps,
      ruleSummary: rule,
      ieltsTip: tip,
      stageLevel: 2
    });
  }

  p2(7, 'Where did you store the quarterly sales invoices?',
    ['Yes, sales rose by twelve percent.', 'In the blue cabinet beside the printer.', 'Last Thursday afternoon.'],
    1,
    ['Sai: câu hỏi Wh- (Where) KHÔNG trả lời bằng Yes/No.', 'Đúng: trả lời trực tiếp vị trí "trong tủ xanh cạnh máy in".', 'Sai: trả lời thời gian (When), không khớp câu hỏi Where.'],
    'Câu hỏi "Where" luôn hỏi địa điểm/vị trí và loại trừ đáp án bắt đầu bằng Yes/No.',
    'Tập trung bắt ngay từ để hỏi đầu tiên (Who/Where/When/Why/How) trong 0.5 giây đầu.'
  );

  p2(8, 'Who is leading the onboarding session for new hires tomorrow?',
    ['Ms. Patel from Human Resources.', 'At nine o’clock in Room 204.', 'Usually once every month.'],
    0,
    ['Đúng: nêu đích danh người phụ trách kèm phòng ban.', 'Sai: trả lời thời gian và địa điểm (When/Where), không phải Who.', 'Sai: trả lời tần suất (How often).'],
    'Câu hỏi "Who" có thể trả lời bằng tên người, chức danh, phòng ban hoặc "I’m not sure yet".',
    'Chú ý tên phòng ban như Human Resources, Accounting, Legal cũng là đáp án đúng cho "Who".'
  );

  p2(9, 'When does the warranty on this laser printer expire?',
    ['At the end of November.', 'It prints thirty pages per minute.', 'About two hundred dollars.'],
    0,
    ['Đúng: nêu mốc thời gian hết hạn bảo hành.', 'Sai: mô tả tốc độ in (bẫy lặp ý printer/prints).', 'Sai: trả lời giá tiền (How much).'],
    'Câu hỏi "When" hỏi mốc thời gian (in/on/at + time, next week, after the meeting).',
    'Cảnh giác bẫy lặp từ đồng gốc (printer → prints) ở đáp án sai.'
  );

  p2(10, 'Why was the morning shuttle bus delayed today?',
    ['By taking the subway instead.', 'Because there was road construction on Elm Street.', 'Platform B near the north exit.'],
    1,
    ['Sai: trả lời cách thức (How), không phải lý do (Why).', 'Đúng: nêu nguyên nhân trực tiếp "do thi công đường".', 'Sai: trả lời vị trí (Where).'],
    'Câu hỏi "Why" giải thích nguyên nhân (because, due to, hoặc mệnh đề nêu lý do trực tiếp).',
    'Trong TOEIC mới, đáp án đúng của Why đôi khi KHÔNG chứa chữ "because" mà nêu thẳng sự việc.'
  );

  p2(11, 'How many brochures should I print for the trade show?',
    ['Let’s order at least five hundred.', 'No, I haven’t read the brochure yet.', 'On glossy recycled paper.'],
    0,
    ['Đúng: đưa ra số lượng cụ thể (ít nhất 500 bản).', 'Sai: câu hỏi How many không dùng Yes/No và lặp từ "brochure".', 'Sai: trả lời chất liệu giấy, không phải số lượng.'],
    '"How many" hỏi số lượng đếm được → tìm con số, "a few dozen", "more than last year".',
    'Luôn tránh đáp án lặp lại danh từ trong câu hỏi (brochures → brochure).'
  );

  p2(12, 'Could you send me the revised budget spreadsheet before noon?',
    ['Sure, I’ll e-mail it to you right away.', 'It was revised by the director.', 'No, I’m not going to the cafeteria.'],
    0,
    ['Đúng: nhận lời yêu cầu lịch sự một cách tự nhiên.', 'Sai: bẫy lặp từ "revised" nhưng không trả lời yêu cầu gửi file.', 'Sai: trả lời lạc đề sang nhà ăn trưa.'],
    'Câu yêu cầu lịch sự (Could/Would you...?) thường được đáp bằng "Sure / Of course / I’d be happy to" hoặc nêu lý do từ chối.',
    'Nghe nhận diện chức năng giao tiếp (Request) thay vì chỉ dịch từng từ.'
  );

  p2(13, 'Has the client approved the updated logo design yet?',
    ['Actually, they requested a few minor changes.', 'Yes, the designer works upstairs.', 'It was launched five years ago.'],
    0,
    ['Đúng: đáp gián tiếp thông minh — chưa duyệt hoàn toàn vì họ yêu cầu sửa vài chi tiết nhỏ.', 'Sai: "Yes" nhưng vế sau lạc sang chỗ ngồi của designer.', 'Sai: thì quá khứ "five years ago" mâu thuẫn với "updated logo design".'],
    'Câu hỏi Yes/No ở TOEIC Part 2 thường được trả lời GIÁN TIẾP mà không có Yes hay No.',
    'Đừng loại đáp án chỉ vì nó không có "Yes/No"!'
  );

  p2(14, 'Should we book the conference room on the third or fourth floor?',
    ['Yes, the conference was inspiring.', 'The fourth-floor room has better lighting.', 'At three-thirty sharp.'],
    1,
    ['Sai: câu hỏi lựa chọn (A or B) KHÔNG bao giờ trả lời Yes/No.', 'Đúng: chọn rõ phương án 2 (phòng tầng 4) kèm lý do.', 'Sai: trả lời giờ giấc (When).'],
    'Alternative question (A or B) luôn chọn A, chọn B, chọn cả hai, hoặc nói chưa quyết định.',
    'Mẹo vàng: thấy câu hỏi có "or" → loại ngay phương án bắt đầu bằng Yes/No.'
  );

  p2(15, 'Isn’t the regional manager visiting our branch this Friday?',
    ['She moved the trip to next Tuesday.', 'Yes, it’s a large region.', 'By express train from Osaka.'],
    0,
    ['Đúng: phản hồi tự nhiên câu hỏi phủ định bằng cách cập nhật lịch mới.', 'Sai: bẫy lặp từ "regional/region" và không hợp nghĩa.', 'Sai: trả lời phương tiện đi lại (How).'],
    'Câu hỏi phủ định (Isn’t/Don’t/Haven’t...?) trả lời theo sự thật giống câu hỏi khẳng định.',
    'Đừng bị rối bởi chữ "n’t" ở đầu câu; nghe nội dung cốt lõi là lịch đến thăm.'
  );

  p2(16, 'How did you manage to finish the audit two days early?',
    ['Three accountants joined my team last week.', 'No, the audit fee is fixed.', 'In the downtown headquarters.'],
    0,
    ['Đúng: giải thích cách hoàn thành sớm nhờ có thêm 3 kế toán hỗ trợ.', 'Sai: lặp từ "audit" và dùng No sai ngữ cảnh.', 'Sai: trả lời địa điểm (Where).'],
    '"How + did/do/can" hỏi phương thức hoặc cách thức đạt kết quả.',
    'Đáp án đúng đôi khi mô tả nguyên nhân thực tế thay vì bắt đầu bằng "by + V-ing".'
  );

  p2(17, 'What time does the keynote speech begin?',
    ['Right after the coffee break at ten-thirty.', 'Mr. Tanaka from Tokyo University.', 'For about forty-five minutes.'],
    0,
    ['Đúng: nêu thời điểm bắt đầu rõ ràng.', 'Sai: trả lời người nói (Who).', 'Sai: trả lời thời lượng (How long), không phải giờ bắt đầu (What time).'],
    'Phân biệt kỹ "What time / When" (mốc giờ) và "How long" (khoảng thời gian kéo dài).',
    'Thấy "For + duration" thường là đáp án của "How long", KHÔNG phải "What time".'
  );

  p2(18, 'You’ve already ordered toner cartridges for the copiers, haven’t you?',
    ['Yes, they’re scheduled to arrive tomorrow morning.', 'Copy these pages twice, please.', 'They’re usually black and white.'],
    0,
    ['Đúng: xác nhận đã đặt hàng và cho biết thời điểm giao.', 'Sai: bẫy lặp từ gần âm (copiers → copy).', 'Sai: nói về màu bản in, không trả lời chuyện đặt mực.'],
    'Câu hỏi đuôi (..., haven’t you?) xác nhận thông tin — trả lời Yes/No hoặc cập nhật tình trạng thực tế.',
    'Cảnh giác các cặp từ lặp âm: copiers/copy, order/border.'
  );

  p2(19, 'Would you like to join us for lunch at the new noodle shop?',
    ['Thanks, but I have a dentist appointment.', 'I’ve been ordering noodles online.', 'The shop sells fresh vegetables.'],
    0,
    ['Đúng: cảm ơn và từ chối lịch sự kèm lý do hợp lý.', 'Sai: không đáp lại lời mời đi ăn trưa.', 'Sai: mô tả cửa hàng bán rau, không trả lời lời mời.'],
    'Với lời mời (Would you like to...?), đáp án đúng là chấp nhận (Sure/I’d love to) hoặc từ chối khéo (Thanks, but...).',
    'Những câu từ chối lịch sự xuất hiện rất dày trong Part 2.'
  );

  p2(20, 'The air conditioning in Studio B isn’t working properly.',
    ['I’ll submit a maintenance ticket right now.', 'It’s a sunny afternoon outside.', 'No, I prefer classical music.'],
    0,
    ['Đúng: đưa ra giải pháp ngay khi nghe đồng nghiệp phàn nàn về thiết bị hỏng.', 'Sai: nhận xét thời tiết lạc đề.', 'Sai: câu trần thuật không phù hợp đáp "No, I prefer...".'],
    'Statement (câu trần thuật báo sự cố) thường được đáp bằng hành động giải quyết hoặc đồng cảm.',
    'Không phải câu nào trong Part 2 cũng là câu hỏi — luyện phản xạ với câu phàn nàn/thông báo!'
  );

  p2(21, 'Which supplier offered the lowest quote for the packaging?',
    ['We decided to renew our contract with Apex Corp.', 'I’ll pack the orders carefully.', 'Last quarter’s profits were solid.'],
    0,
    ['Đúng: chỉ rõ tên nhà cung cấp được chọn vì giá tốt (Apex Corp).', 'Sai: bẫy từ gần giống packaging → pack.', 'Sai: nói về lợi nhuận quý trước, lạc đề.'],
    '"Which + N" yêu cầu chọn ra 1 đối tượng cụ thể trong nhóm.',
    'Tên riêng công ty/sản phẩm thường là đáp án chuẩn xác cho "Which supplier/firm".'
  );

  p2(22, 'Do you know if the train to Brighton has been canceled?',
    ['Check the monitor right above gate four.', 'I trained the new staff yesterday.', 'Two round-trip tickets, please.'],
    0,
    ['Đúng: đáp gián tiếp rất thực tế — chỉ chỗ xem bảng điện tử để tự kiểm tra.', 'Sai: bẫy đồng âm khác nghĩa "train" (tàu hỏa vs đào tạo).', 'Sai: giống lời mua vé ở quầy, không trả lời câu hỏi.'],
    'Từ "train", "check", "book", "park" rất hay được dùng làm bẫy đồng âm khác nghĩa (homonyms).',
    'Đáp án chuyển hướng hợp lý ("Check the monitor / Ask Sarah") rất hay là đáp án đúng!'
  );

  p2(23, 'How long will the software upgrade take?',
    ['Around ninety minutes if nothing goes wrong.', 'Version 4.2 was released last spring.', 'Yes, it’s very user-friendly.'],
    0,
    ['Đúng: nêu thời lượng khoảng 90 phút.', 'Sai: trả lời tên phiên bản phần mềm.', 'Sai: không dùng Yes/No cho câu hỏi How long.'],
    '"How long" hỏi độ dài thời gian (for two hours, about 90 minutes, until Friday).',
    'Phân biệt How long (khoảng thời gian) vs How far (khoảng cách) vs How often (tần suất).'
  );

  p2(24, 'Why don’t we postpone the product launch until May?',
    ['That might actually give us more time for testing.', 'Because the product is too heavy.', 'They launched the campaign in April.'],
    0,
    ['Đúng: "Why don’t we..." là LỜI ĐỀ NGHỊ, nên đồng tình ("Điều đó giúp có thêm thời gian test") là chính xác.', 'Sai: bẫy hiểu nhầm thành câu hỏi lý do (Because...).', 'Sai: nói về chiến dịch quá khứ, không phản hồi lời gợi ý.'],
    '"Why don’t we/you + V?" = "Hay là chúng ta..." (Suggestion), KHÔNG phải câu hỏi "Tại sao?".',
    'Thấy "Why don’t we..." → LOẠI ngay đáp án bắt đầu bằng "Because"!'
  );

  p2(25, 'Whose laptop was left on the front desk?',
    ['I think it belongs to the guest speaker.', 'It was repaired on Tuesday.', 'At the back of the auditorium.'],
    0,
    ['Đúng: nêu chủ sở hữu của chiếc laptop (diễn giả khách mời).', 'Sai: trả lời thời điểm sửa máy.', 'Sai: trả lời địa điểm (Where).'],
    '"Whose" hỏi quyền sở hữu → tìm cụm "belongs to...", "...’s", "mine/hers/his".',
    'Cẩn thận nghe nhầm "Whose" (của ai) với "Who’s" (ai là).'
  );

  p2(26, 'Are there any vegetarian dishes on the catering menu?',
    ['Yes, several salads and a mushroom pasta.', 'Please put the chairs in a circle.', 'The caterer arrived an hour ago.'],
    0,
    ['Đúng: xác nhận có và liệt kê món chay cụ thể.', 'Sai: nói về việc xếp ghế, lạc đề.', 'Sai: nói giờ bên tiệc đến, không trả lời về thực đơn.'],
    'Với "Are there any...?", đáp án đúng thường xác nhận tồn tại + nêu ví dụ cụ thể.',
    'Nghe nhanh từ khóa "menu/dishes" → liên kết đến thực phẩm (salads, pasta).'
  );

  p2(27, 'How often do you inspect the fire extinguishers?',
    ['Once every quarter, usually on Mondays.', 'Near the emergency stairwell.', 'They expire in 2028.'],
    0,
    ['Đúng: nêu tần suất kiểm tra (mỗi quý một lần).', 'Sai: trả lời vị trí (Where).', 'Sai: trả lời năm hết hạn (When).'],
    '"How often" hỏi tần suất → tìm once/twice a..., every..., regularly.',
    'Quarter = 1 quý (3 tháng) — từ vựng kinh doanh cực kỳ phổ biến trong TOEIC.'
  );

  p2(28, 'I’m not sure where to upload the signed NDA form.',
    ['I’ll send you the shared folder link.', 'The meeting was postponed until Friday.', 'No, I didn’t sign up for yoga.'],
    0,
    ['Đúng: đề nghị gửi đường dẫn thư mục dùng chung để giúp đồng nghiệp tải file.', 'Sai: lạc đề sang lịch họp.', 'Sai: bẫy từ gần giống "signed" → "sign up".'],
    'Khi nghe câu "I’m not sure where/how...", đáp án thường là lời đề nghị hướng dẫn cụ thể.',
    'Từ NDA (Non-Disclosure Agreement) = thỏa thuận bảo mật thông tin.'
  );

  p2(29, 'What did you think of the new marketing presentation?',
    ['It was concise and backed by solid data.', 'At three o’clock in Boardroom C.', 'Yes, I’ve met the marketing intern.'],
    0,
    ['Đúng: nêu đánh giá/ý kiến ("ngắn gọn và có số liệu vững chắc").', 'Sai: trả lời giờ và phòng (When/Where).', 'Sai: không dùng Yes/No cho câu hỏi What did you think of.'],
    '"What do/did you think of...?" hỏi quan điểm/đánh giá → tìm tính từ nhận xét (concise, impressive, informative).',
    'Chú ý các tính từ tích cực & trung lập hay gặp khi khen bài thuyết trình.'
  );

  p2(30, 'Where can I get my parking pass validated?',
    ['The security guard at the main lobby can stamp it.', 'About eight dollars per hour.', 'Parking is free on Sundays.'],
    0,
    ['Đúng: chỉ rõ người và nơi đóng dấu xác nhận thẻ gửi xe.', 'Sai: trả lời giá gửi xe (How much).', 'Sai: thông tin miễn phí Chủ nhật không giải quyết việc đóng dấu thẻ hôm nay.'],
    'Trong môi trường công sở, "validate a parking pass" = đóng dấu xác nhận để được miễn/giảm phí gửi xe.',
    'Đáp án đúng đôi khi là người có thể giúp bạn tại một địa điểm (guard at the main lobby).'
  );

  p2(31, 'Can you cover the front desk while I step out for ten minutes?',
    ['No problem, I just finished my calls.', 'The cover of that report is torn.', 'It’s only a ten-minute walk.'],
    0,
    ['Đúng: đồng ý trực giúp quầy lễ tân vì vừa xong cuộc gọi.', 'Sai: bẫy đồng âm khác nghĩa "cover" (trực thay vs bìa báo cáo).', 'Sai: lặp cụm "ten minutes" nhưng lạc đề.'],
    '"Cover for someone / cover the desk" nghĩa là làm thay / trực thay ai đó.',
    'Động từ "cover" trong công sở hầu như không mang nghĩa "che phủ".'
  );

  // PART 3 Helper — 3 questions per conversation
  function addTalkSet(part, startNum, title, script, qs) {
    qs.forEach((q, i) => {
      push({
        id: `toeic-l-${startNum + i}`,
        part,
        category: 'listening',
        topic: `Part ${part} · ${title}`,
        audioScript: script,
        prompt: `[Câu ${startNum + i} · Part ${part} — ${title}] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel: 3
      });
    });
  }

  // PART 3: Conversations 1–6 (Q32–Q49)
  addTalkSet(3, 32, 'Đặt phòng hội nghị',
    'Man: Hi, I booked Conference Room B for Thursday afternoon, but our client just told us twelve extra guests are coming. Is a larger room free?\nWoman: Let me check the schedule. Room B holds twenty people, so you’ll need the Grand Hall on the fifth floor. It’s free after 2:00 P.M.\nMan: That works nicely since our session starts at 2:30. Could you also arrange coffee and microphones there?\nWoman: Sure. Please submit an updated catering request online before 5:00 P.M. today so facilities can prepare everything.',
    [
      {
        prompt: 'Why is the man calling?',
        options: ['To cancel a client visit', 'To request a larger meeting room', 'To reschedule a flight', 'To complain about broken microphones'],
        correctIndex: 1,
        exps: ['Sai: không hủy chuyến thăm khách hàng.', 'Đúng: cần phòng rộng hơn vì thêm 12 khách.', 'Sai: không đổi vé bay.', 'Sai: không phàn nàn micro hỏng, chỉ yêu cầu chuẩn bị thêm.'],
        rule: 'Câu hỏi mục đích thường nằm ở 1–2 lượt thoại đầu tiên.',
        tip: 'Paraphrase: "twelve extra guests... larger room" → "request a larger meeting room".'
      },
      {
        prompt: 'What time does the man’s session begin?',
        options: ['At 2:00 P.M.', 'At 2:30 P.M.', 'At 5:00 P.M.', 'At 12:00 P.M.'],
        correctIndex: 1,
        exps: ['Sai: 2:00 P.M. là giờ phòng trống.', 'Đúng: "our session starts at 2:30".', 'Sai: 5:00 P.M. là hạn gửi biểu mẫu đồ uống.', 'Sai: 12 là số khách tăng thêm, không phải giờ.'],
        rule: 'Phân biệt rõ các mốc thời gian được nhắc cho từng hành động khác nhau.',
        tip: 'Ghi nhanh 3 mốc giờ (2:00 / 2:30 / 5:00) theo chủ thể để tránh bẫy.'
      },
      {
        prompt: 'What does the woman ask the man to do?',
        options: ['Call the client immediately', 'Send an online catering request today', 'Move chairs to Room B', 'Pay a deposit in cash'],
        correctIndex: 1,
        exps: ['Sai: không yêu cầu gọi khách.', 'Đúng: "submit an updated catering request online before 5:00 P.M. today".', 'Sai: họ chuyển sang Grand Hall, không ở lại Room B.', 'Sai: không nhắc tiền đặt cọc.'],
        rule: 'Câu hỏi "What does X ask Y to do?" thường nằm ở lượt thoại cuối.',
        tip: 'Bắt tín hiệu mệnh lệnh/yêu cầu lịch sự: "Please submit..." / "Could you...".'
      }
    ]
  );

  addTalkSet(3, 35, 'Giao hàng trễ',
    'Woman: Hello, this is Nina from Harbor Prints. Our courier was supposed to deliver thirty boxes of glossy paper by noon, but only twenty arrived.\nMan: I’m sorry about that, Ms. Nina. Let me track order number HP-442. Ah, I see ten boxes were loaded onto a second van due to weight limits.\nWoman: When will they reach our shop? We have a magazine deadline tomorrow morning.\nMan: The driver is two miles away, so they’ll arrive by 3:30 P.M. I’ll waive your delivery fee as an apology.',
    [
      {
        prompt: 'What problem does the woman report?',
        options: ['The paper quality is poor', 'Part of her order is missing', 'Her credit card was charged twice', 'The printer ink leaked'],
        correctIndex: 1,
        exps: ['Sai: không chê chất lượng giấy.', 'Đúng: đặt 30 thùng nhưng mới giao 20 (thiếu 10 thùng).', 'Sai: không nhắc thu tiền 2 lần.', 'Sai: không có chuyện rò rỉ mực.'],
        rule: 'Số liệu thiếu hụt (ordered 30, only 20 arrived) = "part of order is missing".',
        tip: 'Nghe kỹ phép trừ ngầm trong Part 3.'
      },
      {
        prompt: 'Why were the remaining boxes placed on a second van?',
        options: ['They were sent to the wrong city', 'Because of weight restrictions', 'The first van had a flat tire', 'The warehouse ran out of stock'],
        correctIndex: 1,
        exps: ['Sai: không gửi nhầm thành phố.', 'Đúng: "due to weight limits" paraphrase thành "weight restrictions".', 'Sai: không bị thủng lốp.', 'Sai: kho vẫn đủ hàng.'],
        rule: 'Cặp đồng nghĩa TOEIC kinh điển: weight limits = weight restrictions.',
        tip: 'Ghi chú nguyên nhân theo sau "due to / because of".'
      },
      {
        prompt: 'What does the man offer to compensate the woman?',
        options: ['A free printer upgrade', 'Free delivery on this order', 'Twenty extra boxes next week', 'A full refund on the paper'],
        correctIndex: 1,
        exps: ['Sai: không tặng máy in.', 'Đúng: "waive your delivery fee" = miễn phí vận chuyển.', 'Sai: không tặng 20 thùng.', 'Sai: không hoàn tiền toàn bộ lô giấy.'],
        rule: '"Waive a fee" nghĩa là miễn một khoản phí (rất hay xuất hiện trong đề ETS).',
        tip: 'Học cụm: waive the fee = cancel the charge.'
      }
    ]
  );

  addTalkSet(3, 38, 'Ứng viên phỏng vấn',
    'Man: Did you finish interviewing candidates for the data analyst role?\nWoman: Yes, I spoke with three strong applicants this morning. David Chen stood out because he automated monthly reporting at his last firm.\nMan: That sounds ideal since our team spends too many hours updating spreadsheets manually.\nWoman: Agreed. Let’s invite him for a final interview with the vice president on Friday morning and check his references beforehand.',
    [
      {
        prompt: 'What position are the speakers hiring for?',
        options: ['Graphic designer', 'Data analyst', 'Sales representative', 'Office administrator'],
        correctIndex: 1,
        exps: ['Sai: không phải thiết kế đồ họa.', 'Đúng: nêu trực tiếp "data analyst role".', 'Sai: không phải nhân viên kinh doanh.', 'Sai: không phải hành chính văn phòng.'],
        rule: 'Vị trí tuyển dụng thường xuất hiện ngay câu mở đầu.',
        tip: 'Đọc câu hỏi trước khi nghe để bắt chính xác tên nghề.'
      },
      {
        prompt: 'Why did the woman like David Chen?',
        options: ['He lives next to the office', 'He speaks four languages', 'He automated monthly reporting', 'He offered to accept a lower salary'],
        correctIndex: 2,
        exps: ['Sai: không nhắc chỗ ở.', 'Sai: không nhắc ngoại ngữ.', 'Đúng: "automated monthly reporting at his last firm".', 'Sai: không nhắc mức lương.'],
        rule: 'Tín hiệu lý do đánh giá cao: "stood out because...".',
        tip: 'Chú ý động từ "stand out" (nổi bật hơn các ứng viên khác).'
      },
      {
        prompt: 'What will the speakers probably do before Friday?',
        options: ['Contact David’s references', 'Post a new job advertisement', 'Cancel the team meeting', 'Order new laptops'],
        correctIndex: 0,
        exps: ['Đúng: "check his references beforehand" (beforehand = trước thứ Sáu).', 'Sai: đã tìm được ứng viên ưng ý.', 'Sai: không hủy họp nhóm.', 'Sai: không nhắc mua laptop.'],
        rule: 'Trạng từ "beforehand" đồng nghĩa "before that event".',
        tip: 'Bắt kỹ trình tự thời gian ở câu kết.'
      }
    ]
  );

  addTalkSet(3, 41, 'Phản ánh bảo trì',
    'Woman: Excuse me, Mr. Ortiz. The card reader at the garage entrance keeps blinking red, so several employees couldn’t get in this morning.\nMan: Thanks for letting me know, Sarah. I’ll leave the barrier gate raised until our technician checks the wiring after lunch.\nWoman: Should I send a brief notice to staff?\nMan: Yes, please advise everyone to bring their physical ID badges just in case the gate needs manual resetting.',
    [
      {
        prompt: 'What is malfunctioning?',
        options: ['The lobby elevator', 'A parking garage card reader', 'The copy machine', 'The building fire alarm'],
        correctIndex: 1,
        exps: ['Sai: không phải thang máy.', 'Đúng: "card reader at the garage entrance keeps blinking red".', 'Sai: không phải máy photocopy.', 'Sai: không phải báo cháy.'],
        rule: 'Đọc câu mở đầu của người phàn nàn để xác định thiết bị hỏng.',
        tip: 'Cụm "keeps + V-ing" báo hiệu sự cố lặp đi lặp lại.'
      },
      {
        prompt: 'What temporary measure will Mr. Ortiz take?',
        options: ['Close the parking garage completely', 'Keep the entrance gate raised', 'Hire a new security agency', 'Refund employees’ parking passes'],
        correctIndex: 1,
        exps: ['Sai: không đóng hầm xe.', 'Đúng: "leave the barrier gate raised" = mở sẵn thanh chắn.', 'Sai: không thuê công ty bảo vệ mới.', 'Sai: không nhắc hoàn tiền thẻ.'],
        rule: '"Temporary measure" khớp với hành động dùng tạm trong lúc chờ thợ sửa.',
        tip: 'Chú ý động từ "leave + object + adjective" (để nguyên trạng thái).'
      },
      {
        prompt: 'What should staff bring with them?',
        options: ['Printed parking receipts', 'Their physical ID badges', 'Umbrellas', 'Spare office keys'],
        correctIndex: 1,
        exps: ['Sai: không nhắc biên lai.', 'Đúng: "bring their physical ID badges".', 'Sai: không nhắc ô.', 'Sai: không nhắc chìa khóa.'],
        rule: 'Lời khuyên gửi nhân viên nằm ở câu trả lời cuối cùng.',
        tip: 'Physical ID badge = thẻ nhân viên vật lý (không phải app trên điện thoại).'
      }
    ]
  );

  addTalkSet(3, 44, 'Triển lãm thiết kế',
    'Man: Are all the booth banners ready for next week’s Green Energy Expo?\nWoman: Almost. The supplier delivered the main backdrop today, and the brochures arrive tomorrow. We’re just short of two portable tablet stands.\nMan: I can borrow two from our training room on Wednesday so we don’t have to rush an order.\nWoman: Great idea. Let’s also pack extra charging cables since the venue outlets are located along the back wall.',
    [
      {
        prompt: 'What event are the speakers preparing for?',
        options: ['A staff retreat', 'A green energy expo', 'A shareholder dinner', 'A campus job fair'],
        correctIndex: 1,
        exps: ['Sai: không phải kỳ nghỉ công ty.', 'Đúng: nêu trực tiếp "Green Energy Expo".', 'Sai: không phải tiệc cổ đông.', 'Sai: không phải ngày hội việc làm.'],
        rule: 'Tên sự kiện thường đi cùng trạng ngữ thời gian tương lai (next week’s...).',
        tip: 'Nghe kỹ tên riêng sự kiện ở câu hỏi đầu.'
      },
      {
        prompt: 'What item is still missing?',
        options: ['The main backdrop', 'Two portable tablet stands', 'Company brochures', 'Staff uniforms'],
        correctIndex: 1,
        exps: ['Sai: phông nền chính đã giao hôm nay.', 'Đúng: "short of two portable tablet stands".', 'Sai: tờ rơi giao ngày mai, đã đặt xong.', 'Sai: không nhắc đồng phục.'],
        rule: '"Be short of + N" nghĩa là đang thiếu hụt thứ gì.',
        tip: 'Đồng nghĩa hay gặp: short of = missing / lacking.'
      },
      {
        prompt: 'How does the man solve the problem?',
        options: ['By paying extra for express shipping', 'By borrowing items from the training room', 'By canceling the tablet demo', 'By buying new stands downtown'],
        correctIndex: 1,
        exps: ['Sai: ông muốn tránh đặt hàng vội (don’t have to rush an order).', 'Đúng: "borrow two from our training room".', 'Sai: không hủy phần demo.', 'Sai: không đi mua mới.'],
        rule: 'Giải pháp của người nói nam được đề xuất trực tiếp sau lời báo thiếu.',
        tip: 'Chú ý động từ "borrow" (mượn nội bộ) thay vì "purchase/order".'
      }
    ]
  );

  addTalkSet(3, 47, 'Lên kế hoạch đào tạo',
    'Woman: Tom, our customer service team scored slightly lower on call-handling speed last quarter. Should we run a refresher workshop?\nMan: Definitely. Let’s pair newer agents with senior specialists for role-play practice.\nWoman: How about scheduling it on Monday afternoons, when call volume is lowest?\nMan: Monday works well. I’ll ask Helen to reserve the training lab and prepare sample customer scripts.',
    [
      {
        prompt: 'Which department needs additional training?',
        options: ['Accounting', 'Customer service', 'Logistics', 'Human Resources'],
        correctIndex: 1,
        exps: ['Sai: không phải kế toán.', 'Đúng: "customer service team scored slightly lower".', 'Sai: không phải vận chuyển.', 'Sai: không phải nhân sự.'],
        rule: 'Nhận diện phòng ban từ tên gọi hoặc nhiệm vụ (call-handling).',
        tip: 'Refresher workshop = buổi hội thảo ôn lại kỹ năng.'
      },
      {
        prompt: 'Why is Monday afternoon chosen for the workshop?',
        options: ['The training room is cheaper then', 'Call volume is at its lowest', 'Senior specialists only work Mondays', 'The VP visits on Tuesdays'],
        correctIndex: 1,
        exps: ['Sai: phòng đào tạo nội bộ không nhắc giá.', 'Đúng: "when call volume is lowest".', 'Sai: không nêu họ chỉ làm thứ Hai.', 'Sai: không nhắc Phó chủ tịch.'],
        rule: 'Mệnh đề quan hệ "when..." giải thích lý do chọn khung thời gian.',
        tip: 'Call volume = lưu lượng cuộc gọi đến tổng đài.'
      },
      {
        prompt: 'What will Helen probably do?',
        options: ['Interview new agents', 'Reserve the training lab and prepare scripts', 'Answer afternoon phone calls', 'Update the payroll sheet'],
        correctIndex: 1,
        exps: ['Sai: không phỏng vấn nhân viên mới.', 'Đúng: "ask Helen to reserve the training lab and prepare sample customer scripts".', 'Sai: không yêu cầu trực tổng đài.', 'Sai: không sửa bảng lương.'],
        rule: 'Tên nhân vật thứ 3 (Helen) được nhắc ở câu cuối thường gắn với câu hỏi dự đoán hành động.',
        tip: 'Bắt mọi cái tên riêng xuất hiện gần cuối hội thoại!'
      }
    ]
  );
})();

// TOEIC Full Listening — Chunk 2: Part 3 Conversations 7-13 (Q50-Q70) + Part 4 Talks 1-5 (Q71-Q85)
(function () {
  const L = window.LexiApp.TOEIC_FULL.listening;
  function addTalkSet(part, startNum, title, script, qs) {
    qs.forEach((q, i) => {
      L.push({
        id: `toeic-l-${startNum + i}`,
        part,
        category: 'listening',
        topic: `Part ${part} · ${title}`,
        audioScript: script,
        prompt: `[Câu ${startNum + i} · Part ${part} — ${title}] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel: part === 3 ? 3 : 4
      });
    });
  }

  addTalkSet(3, 50, 'Đặt vé máy bay công tác',
    'Man: Hi, I need to fly to Singapore next Wednesday for a software demo. The 8:00 A.M. flight is already sold out—is there another morning option?\nWoman: Yes, Pacific Air has a 9:45 A.M. departure arriving at 1:15 P.M. It costs sixty dollars more than the earlier flight.\nMan: That’s fine because our client meeting starts at 3:00 P.M. Please book window seat 14A if available.\nWoman: Seat 14A is open. I’ll email the e-ticket once Accounting approves the travel form.',
    [
      {
        prompt: 'Why couldn’t the man take the 8:00 A.M. flight?',
        options: ['It was canceled due to fog', 'It had no seats left', 'It was too expensive', 'It departed from another city'],
        correctIndex: 1,
        exps: ['Sai: không nhắc sương mù.', 'Đúng: "already sold out" = hết vé/hết chỗ.', 'Sai: chuyến 9:45 đắt hơn chứ không phải 8:00.', 'Sai: cùng điểm xuất phát.'],
        rule: 'Paraphrase phổ biến: sold out = no seats left = fully booked.',
        tip: 'Chú ý thông tin phủ định hoặc giới hạn ngay đầu hội thoại.'
      },
      {
        prompt: 'When does the man’s client meeting start?',
        options: ['At 8:00 A.M.', 'At 9:45 A.M.', 'At 1:15 P.M.', 'At 3:00 P.M.'],
        correctIndex: 3,
        exps: ['Sai: giờ chuyến bay đầu tiên.', 'Sai: giờ khởi hành chuyến mới.', 'Sai: giờ hạ cánh.', 'Đúng: "our client meeting starts at 3:00 P.M."'],
        rule: 'Tách bạch rõ 4 mốc giờ: bay cũ, bay mới, hạ cánh, họp khách.',
        tip: 'Luyện nghe ghi chú nhanh dạng timeline.'
      },
      {
        prompt: 'What must happen before the e-ticket is sent?',
        options: ['Accounting must approve the travel form', 'The client must sign an NDA', 'The man must renew his passport', 'The seat price must drop'],
        correctIndex: 0,
        exps: ['Đúng: "once Accounting approves the travel form".', 'Sai: không nhắc NDA.', 'Sai: không nhắc hộ chiếu.', 'Sai: không chờ giảm giá.'],
        rule: 'Liên từ "once" = ngay sau khi một điều kiện được hoàn thành.',
        tip: 'Câu hỏi điều kiện (before X happens) rất hay nằm ở câu kết.'
      }
    ]
  );

  addTalkSet(3, 53, 'Đổi lịch kiểm toán nội bộ',
    'Woman: Mark, the internal audit team asked whether we can push our review from May 12 to May 15.\nMan: Wait—I’ll be out of the office in Hanoi on May 15 and 16. Could we suggest May 19 instead?\nWoman: Let me check the master calendar. May 19 looks wide open, and everyone from Finance will be back from the conference by then.\nMan: Perfect. Please reply to the auditors and send updated calendar invites to our department.',
    [
      {
        prompt: 'Why can’t the man attend the review on May 15?',
        options: ['He will be traveling for work', 'He has a dental appointment', 'He is on vacation all month', 'The conference room is booked'],
        correctIndex: 0,
        exps: ['Đúng: ông ấy ở ngoài văn phòng tại Hà Nội (công tác).', 'Sai: không nhắc nha sĩ.', 'Sai: không nghỉ phép cả tháng.', 'Sai: không nhắc phòng họp bị kín.'],
        rule: 'Out of the office in [city] = đang đi công tác.',
        tip: 'Lý do từ chối lịch (schedule conflict) luôn đi ngay sau từ "Wait—".'
      },
      {
        prompt: 'Which date do the speakers agree on?',
        options: ['May 12', 'May 15', 'May 16', 'May 19'],
        correctIndex: 3,
        exps: ['Sai: ngày cũ bị xin dời.', 'Sai: ngày audit đề xuất nhưng Mark bận.', 'Sai: Mark vẫn đi vắng.', 'Đúng: cả hai chốt May 19 ("wide open").'],
        rule: 'Cụm "wide open" trong lịch họp nghĩa là hoàn toàn trống lịch.',
        tip: 'Luôn chờ chốt ngày cuối cùng thay vì khoanh ngày nghe đầu tiên!'
      },
      {
        prompt: 'What will the woman do next?',
        options: ['Fly to Hanoi', 'Email the auditors and update invites', 'Print the financial statements', 'Cancel the conference'],
        correctIndex: 1,
        exps: ['Sai: Mark đi Hà Nội, không phải cô ấy.', 'Đúng: "reply to the auditors and send updated calendar invites".', 'Sai: không nhắc in báo cáo.', 'Sai: không hủy hội nghị.'],
        rule: 'Phân biệt đúng ai làm việc gì ("I" vs "you").',
        tip: 'Ghi tắt tên hành động đi sau "Please..." ở lượt cuối.'
      }
    ]
  );

  addTalkSet(3, 56, 'Thử nghiệm sản phẩm bao bì xanh',
    'Man: Have we received customer feedback on the new compostable coffee cups?\nWoman: Yes! Ninety percent of café owners said the cups feel sturdy and keep drinks hot. The only complaint is that the lids pop off slightly too easily.\nMan: Good catch. I’ll ask our design engineer to widen the rim groove by half a millimeter before full production.\nWoman: Once the prototype is updated, let’s send fifty test cups to our three flagship cafés.',
    [
      {
        prompt: 'What product are the speakers discussing?',
        options: ['Reusable glass bottles', 'Compostable coffee cups', 'Ceramic mugs', 'Electric kettles'],
        correctIndex: 1,
        exps: ['Sai: không phải chai thủy tinh.', 'Đúng: "new compostable coffee cups".', 'Sai: không phải cốc sứ.', 'Sai: không phải ấm đun nước.'],
        rule: 'Compostable = có thể phân hủy sinh học.',
        tip: 'Chủ đề sản phẩm mới thường nằm ở câu hỏi mở đầu.'
      },
      {
        prompt: 'What minor flaw did customers notice?',
        options: ['The cups leak through the bottom', 'The lids come off too easily', 'The color fades quickly', 'The cups are too heavy'],
        correctIndex: 1,
        exps: ['Sai: không rò đáy.', 'Đúng: "the lids pop off slightly too easily".', 'Sai: không phai màu.', 'Sai: không nặng.'],
        rule: 'Tín hiệu nhược điểm: "The only complaint is that...".',
        tip: 'Pop off = come off (bật/tuột ra khỏi miệng cốc).'
      },
      {
        prompt: 'What is the planned next step after revising the prototype?',
        options: ['Launch an international TV ad', 'Send fifty sample cups to three flagship cafés', 'Lower the wholesale price', 'Discontinue the product line'],
        correctIndex: 1,
        exps: ['Sai: chưa quảng cáo TV.', 'Đúng: "send fifty test cups to our three flagship cafés".', 'Sai: không giảm giá sỉ.', 'Sai: không ngừng sản xuất.'],
        rule: 'Test cups = sample cups (mẫu thử).',
        tip: 'Flagship = cửa hàng chủ lực/tiêu biểu của thương hiệu.'
      }
    ]
  );

  addTalkSet(3, 59, 'Sửa máy in tầng ba',
    'Woman: Excuse me, I’m trying to print our quarterly deck on the third-floor copier, but it keeps displaying error code E-14.\nMan: Error E-14 usually means a paper jam inside the lower tray. Have you pulled out drawer two yet?\nWoman: I checked drawer one, not two. Oh—here’s a folded sheet stuck near the roller!\nMan: Great. Pull it out gently with both hands so it doesn’t tear, then press the green reset button for three seconds.',
    [
      {
        prompt: 'What does error code E-14 indicate?',
        options: ['Out of ink toner', 'A paper jam in the lower tray', 'Network cable disconnected', 'Overheating power supply'],
        correctIndex: 1,
        exps: ['Sai: không hết mực.', 'Đúng: "a paper jam inside the lower tray".', 'Sai: không mất mạng.', 'Sai: không quá nhiệt.'],
        rule: 'Nghe định nghĩa trực tiếp sau "usually means...".',
        tip: 'Paper jam = kẹt giấy — từ vựng văn phòng xuất hiện rất thường xuyên.'
      },
      {
        prompt: 'Where was the stuck sheet located?',
        options: ['In drawer one', 'Near the roller in drawer two', 'On top of the scanner glass', 'Inside the back cover'],
        correctIndex: 1,
        exps: ['Sai: cô đã kiểm tra khay 1 nhưng không thấy.', 'Đúng: trong khay 2 gần con lăn (roller).', 'Sai: không nhắc mặt kính scan.', 'Sai: không nhắc nắp sau.'],
        rule: 'Lưu ý thông tin phủ định: "checked drawer one, not two".',
        tip: 'Chú ý động từ chỉ vị trí: stuck near / inside.'
      },
      {
        prompt: 'What does the man advise her to do after removing the paper?',
        options: ['Unplug the copier overnight', 'Hold the green reset button for three seconds', 'Call an external vendor', 'Replace the toner cartridge'],
        correctIndex: 1,
        exps: ['Sai: không yêu cầu rút điện.', 'Đúng: "press the green reset button for three seconds".', 'Sai: không cần gọi bên ngoài.', 'Sai: không thay mực.'],
        rule: 'Hướng dẫn thao tác theo thứ tự "then...".',
        tip: 'Bắt màu sắc + thời gian (green reset button, 3 seconds).'
      }
    ]
  );

  addTalkSet(3, 62, 'Đăng ký gian hàng hội chợ sách',
    'Man: Good morning, I’m calling on behalf of Maple Press. Is there still booth space available at the autumn book fair?\nWoman: We have two corner booths left in Hall A and one standard booth near the main stage.\nMan: A corner booth sounds great for foot traffic. How much is the three-day rental?\nWoman: It’s $1,200, including two tables, Wi-Fi, and lighting. If you register before Friday, you get a ten percent early-bird discount.',
    [
      {
        prompt: 'Who does the man represent?',
        options: ['A catering company', 'A publishing house', 'A lighting vendor', 'A travel agency'],
        correctIndex: 1,
        exps: ['Sai: không làm tiệc.', 'Đúng: Maple Press đăng ký hội chợ sách → nhà xuất bản.', 'Sai: không bán đèn.', 'Sai: không làm du lịch.'],
        rule: 'Suy luận nghề nghiệp từ tên công ty ("Press") và bối cảnh ("book fair").',
        tip: 'Part 3 rất hay hỏi "Who most likely is the speaker?" dựa trên ngữ cảnh.'
      },
      {
        prompt: 'Why does the man prefer a corner booth?',
        options: ['It is cheaper than a standard booth', 'It attracts better visitor traffic', 'It includes free hotel rooms', 'It is far from the exits'],
        correctIndex: 1,
        exps: ['Sai: chưa nhắc giá rẻ hơn.', 'Đúng: "great for foot traffic" (lưu lượng khách đi qua).', 'Sai: không nhắc phòng khách sạn.', 'Sai: không nhắc xa cửa.'],
        rule: 'Foot traffic = số lượng khách ghé qua gian hàng.',
        tip: 'Cụm từ thương mại rất hay ra trong bài về hội chợ/cửa hàng.'
      },
      {
        prompt: 'How can the man save ten percent?',
        options: ['By sharing a table with another firm', 'By registering before Friday', 'By bringing his own lights', 'By paying in cash'],
        correctIndex: 1,
        exps: ['Sai: không chia bàn.', 'Đúng: "early-bird discount" khi đăng ký trước thứ Sáu.', 'Sai: đèn đã bao gồm.', 'Sai: không yêu cầu tiền mặt.'],
        rule: 'Early-bird discount = giảm giá khi đăng ký sớm.',
        tip: 'Câu điều kiện "If you register before Friday..." cho biết cách nhận ưu đãi.'
      }
    ]
  );

  addTalkSet(3, 65, 'Phỏng vấn nhân sự nội bộ (3 người)',
    'Woman A: Thanks for joining, Carlos and Priya. We need to choose a location for the annual sales retreat.\nMan: Coastal Harbor Resort offered a good group rate, though it’s a three-hour drive from headquarters.\nWoman B: What about Mountain View Lodge? It’s only ninety minutes away and has three spacious breakout rooms.\nWoman A: Shorter travel means more workshop time. Priya, could you request a formal quote from Mountain View Lodge by tomorrow?',
    [
      {
        prompt: 'What are the three speakers deciding?',
        options: ['A new product name', 'A venue for the sales retreat', 'A software vendor', 'Quarterly sales targets'],
        correctIndex: 1,
        exps: ['Sai: không đặt tên sản phẩm.', 'Đúng: chọn địa điểm cho kỳ nghỉ/hội thao bộ phận kinh doanh.', 'Sai: không chọn phần mềm.', 'Sai: không đặt KPI doanh số.'],
        rule: 'Hội thoại 3 người (Woman A, Man, Woman B) thường có câu hỏi mục tiêu ngay câu đầu.',
        tip: 'Giữ mạch theo dõi ai ủng hộ phương án nào.'
      },
      {
        prompt: 'What advantage does Mountain View Lodge have?',
        options: ['It is closer to headquarters', 'It sits directly on the beach', 'It costs half as much', 'It allows pets'],
        correctIndex: 0,
        exps: ['Đúng: chỉ cách 90 phút so với 3 tiếng lái xe của Coastal Harbor.', 'Sai: khu ven biển là Coastal Harbor.', 'Sai: chưa nhắc rẻ một nửa.', 'Sai: không nhắc thú cưng.'],
        rule: 'So sánh trực tiếp: 3-hour drive vs 90 minutes away.',
        tip: 'Ghi số liệu 180 phút vs 90 phút để không nhầm 2 địa điểm.'
      },
      {
        prompt: 'What does Woman A ask Priya to do?',
        options: ['Drive to the resort today', 'Request a formal quote by tomorrow', 'Book Coastal Harbor immediately', 'Cancel the breakout sessions'],
        correctIndex: 1,
        exps: ['Sai: không yêu cầu lái xe đến tận nơi.', 'Đúng: "request a formal quote from Mountain View Lodge by tomorrow".', 'Sai: họ chọn Mountain View Lodge.', 'Sai: không hủy phiên thảo luận nhóm.'],
        rule: 'Formal quote = bảng báo giá chính thức.',
        tip: 'Chú ý tên riêng người được giao việc ở câu cuối.'
      }
    ]
  );

  addTalkSet(3, 68, 'Xử lý phàn nàn đặt phòng khách sạn',
    'Man: Good evening, I have a reservation under Brian Lee for a king room with a river view, but I was just given a room facing the alley.\nWoman: I sincerely apologize, Mr. Lee. Let me pull up your confirmation. Oh—our river-view wing was oversold today due to an aviation conference.\nMan: I booked three weeks ago specifically for the view.\nWoman: I completely understand. I can move you into a corner junior suite on the tenth floor overlooking the river at no extra charge, plus complimentary breakfast.',
    [
      {
        prompt: 'Why is the man dissatisfied?',
        options: ['The air conditioning is broken', 'His room does not have the requested view', 'His luggage was lost', 'The hotel charged him twice'],
        correctIndex: 1,
        exps: ['Sai: không nhắc máy lạnh.', 'Đúng: đặt phòng hướng sông nhưng bị xếp hướng hẻm (facing the alley).', 'Sai: không mất hành lý.', 'Sai: không thu tiền 2 lần.'],
        rule: 'Đọc rõ đối chiếu "river view" vs "facing the alley".',
        tip: 'Oversold = nhận đặt vượt số phòng thực tế.'
      },
      {
        prompt: 'Why were no standard river-view rooms left?',
        options: ['A major conference booked them out', 'They are being repainted', 'A storm flooded the wing', 'Staff reserved them for repairs'],
        correctIndex: 0,
        exps: ['Đúng: "due to an aviation conference".', 'Sai: không nhắc sơn sửa.', 'Sai: không nhắc bão.', 'Sai: không nhắc bảo trì.'],
        rule: 'Nguyên nhân trực tiếp nằm ngay sau "due to".',
        tip: 'Chú ý các danh từ sự kiện gây quá tải khách sạn (conference, festival, summit).'
      },
      {
        prompt: 'What compensation does the receptionist offer?',
        options: ['A full refund for the stay', 'A free upgrade to a river-view suite plus breakfast', 'Free airport shuttle service only', 'A voucher for next year only'],
        correctIndex: 1,
        exps: ['Sai: không hoàn tiền 100%.', 'Đúng: nâng hạng miễn phí lên corner junior suite hướng sông + ăn sáng miễn phí.', 'Sai: không nhắc xe sân bay.', 'Sai: không hẹn năm sau.'],
        rule: 'At no extra charge = miễn phí nâng hạng; complimentary = miễn phí (rất hay gặp ở khách sạn).',
        tip: 'Thuộc cặp đồng nghĩa: complimentary = free of charge.'
      }
    ]
  );

  // PART 4: Short Talks 1–5 (Q71–Q85)
  addTalkSet(4, 71, 'Thông báo sân bay',
    'Attention, passengers on Oceanic Flight 204 to Melbourne. Boarding has been delayed by approximately forty minutes while our maintenance crew completes a routine safety check on the cabin lighting system. Boarding will now begin at 4:10 P.M. from Gate 17 instead of Gate 12. Please keep your boarding pass and passport ready. Passengers with tight connecting flights are invited to speak with the agent at Counter B.',
    [
      {
        prompt: 'Why is Flight 204 delayed?',
        options: ['Severe thunderstorms in Melbourne', 'A routine check on cabin lighting', 'Missing catering supplies', 'Late arrival of the flight crew'],
        correctIndex: 1,
        exps: ['Sai: không nhắc thời tiết xấu.', 'Đúng: "routine safety check on the cabin lighting system".', 'Sai: không nhắc đồ ăn.', 'Sai: không nhắc phi hành đoàn đến trễ.'],
        rule: 'Thông báo sân bay luôn nêu lý do trễ ở câu thứ 2.',
        tip: 'Bắt đúng danh từ kỹ thuật (cabin lighting system).'
      },
      {
        prompt: 'What has changed about boarding?',
        options: ['It moved to Gate 17', 'It was moved earlier to 3:00 P.M.', 'Only first-class passengers may board', 'It was moved to Terminal 4'],
        correctIndex: 0,
        exps: ['Đúng: đổi từ Gate 12 sang Gate 17.', 'Sai: bị hoãn thêm 40 phút chứ không sớm hơn.', 'Sai: không nhắc hạng nhất.', 'Sai: không đổi nhà ga.'],
        rule: 'Cụm "X instead of Y" → X là thông tin MỚI đúng, Y là bẫy cũ.',
        tip: 'Thấy "instead of" → chọn cái ĐỨNG TRƯỚC nó!'
      },
      {
        prompt: 'Who should visit Counter B?',
        options: ['Passengers traveling with pets', 'Passengers with tight connections', 'Passengers seeking refunds', 'Passengers upgrading seats'],
        correctIndex: 1,
        exps: ['Sai: không nhắc thú cưng.', 'Đúng: "passengers with tight connecting flights".', 'Sai: không nhắc hoàn vé.', 'Sai: không nhắc nâng hạng.'],
        rule: 'Câu kết của announcement luôn chỉ dẫn hành động cho một nhóm đối tượng cụ thể.',
        tip: 'Tight connecting flight = chuyến bay nối chuyến sát giờ.'
      }
    ]
  );

  addTalkSet(4, 74, 'Tin nhắn thoại phòng nha khoa',
    'Hello, this is Claire calling from Greenfield Dental Clinic for Mr. David Park. This is a friendly reminder of your teeth-cleaning appointment this Thursday at 2:15 P.M. Please note that our main parking lot is being resurfaced this week, so kindly park along Oak Avenue or use the free garage behind the pharmacy. If you need to reschedule, call us before Wednesday noon to avoid a $25 cancellation fee.',
    [
      {
        prompt: 'What is the purpose of the message?',
        options: ['To advertise a teeth-whitening sale', 'To remind a patient of an appointment', 'To confirm a job interview', 'To bill for missed treatment'],
        correctIndex: 1,
        exps: ['Sai: không quảng cáo.', 'Đúng: "friendly reminder of your teeth-cleaning appointment".', 'Sai: không phải phỏng vấn.', 'Sai: chưa phạt tiền, chỉ cảnh báo.'],
        rule: 'Voicemail bắt đầu bằng "Hello, this is X calling from Y... This is a reminder...".',
        tip: 'Bắt ngay động từ mục đích ở câu 2.'
      },
      {
        prompt: 'Why is the clinic’s main parking lot unavailable?',
        options: ['It is reserved for staff only', 'It is being resurfaced', 'It flooded last night', 'It was sold to a pharmacy'],
        correctIndex: 1,
        exps: ['Sai: không phải dành riêng nhân viên.', 'Đúng: "being resurfaced this week" (đang trải lại mặt đường).', 'Sai: không ngập.', 'Sai: không bị bán.'],
        rule: 'Resurface = trải lại nhựa / làm mới mặt bãi đỗ xe.',
        tip: 'Bắt phương án thay thế: behind the pharmacy / Oak Avenue.'
      },
      {
        prompt: 'What must Mr. Park do to avoid a $25 fee?',
        options: ['Arrive 30 minutes early', 'Call to reschedule before Wednesday noon', 'Pay online by credit card', 'Park on Oak Avenue'],
        correctIndex: 1,
        exps: ['Sai: không nhắc đến sớm 30 phút.', 'Đúng: gọi đổi lịch trước trưa thứ Tư.', 'Sai: không nhắc trả online.', 'Sai: đỗ xe không liên quan phí hủy lịch.'],
        rule: 'Avoid a fee = tránh bị phạt phí hủy.',
        tip: 'Ghi nhanh mốc phạt phí (Wednesday noon, $25).'
      }
    ]
  );

  addTalkSet(4, 77, 'Giới thiệu diễn giả hội thảo',
    'Welcome back, everyone, to the Digital Commerce Forum. Our next keynote speaker is Dr. Evelyn Shaw, chief economist at Horizon Retail Group. Over the past decade, Dr. Shaw has advised more than forty global brands on supply-chain forecasting and consumer behavior. Today she will share new research on how voice-assisted shopping is reshaping household spending. After her thirty-minute talk, please stay for a brief Q&A and book signing in the foyer.',
    [
      {
        prompt: 'What is Dr. Evelyn Shaw’s current job title?',
        options: ['Software architect', 'Chief economist', 'Publishing editor', 'Logistics manager'],
        correctIndex: 1,
        exps: ['Sai: không phải kiến trúc sư phần mềm.', 'Đúng: "chief economist at Horizon Retail Group".', 'Sai: không phải biên tập viên.', 'Sai: không phải quản lý kho vận.'],
        rule: 'Chức danh diễn giả được giới thiệu ngay sau tên riêng.',
        tip: 'Nghe thật rõ dấu phẩy giới thiệu đồng vị ngữ sau tên.'
      },
      {
        prompt: 'What topic will Dr. Shaw speak about today?',
        options: ['Hiring remote engineers', 'The impact of voice-assisted shopping', 'Designing store logos', 'International tax laws'],
        correctIndex: 1,
        exps: ['Sai: không nói tuyển kỹ sư.', 'Đúng: "how voice-assisted shopping is reshaping household spending".', 'Sai: không nói thiết kế logo.', 'Sai: không nói luật thuế.'],
        rule: 'Câu "Today she will share..." báo hiệu chính xác nội dung bài nói.',
        tip: 'Reshape = định hình lại / tác động mạnh tới.'
      },
      {
        prompt: 'What will take place in the foyer after the talk?',
        options: ['A buffet dinner', 'A Q&A and book signing', 'A product raffle', 'A press conference'],
        correctIndex: 1,
        exps: ['Sai: không nhắc buffet.', 'Đúng: "brief Q&A and book signing in the foyer".', 'Sai: không bốc thăm.', 'Sai: không họp báo.'],
        rule: 'Foyer = sảnh chờ ngoài khán phòng.',
        tip: 'Học nhanh các từ khu vực hội trường: foyer, lobby, auditorium, balcony.'
      }
    ]
  );

  addTalkSet(4, 80, 'Hướng dẫn an toàn nhà máy',
    'Good morning, tour guests, and welcome to Clearview Bottling Plant. Before we step onto the production floor, please make sure your safety goggles and ear protection remain on at all times. Stay strictly inside the marked yellow walkway, as forklifts move rapidly between packing lines. Photography is prohibited near the quality-testing lab, though you are welcome to take photos in the historical exhibit hall at the end of the tour.',
    [
      {
        prompt: 'Who is the speaker addressing?',
        options: ['New factory mechanics', 'Visitors on a plant tour', 'Truck drivers', 'Building inspectors'],
        correctIndex: 1,
        exps: ['Sai: không phải thợ mới.', 'Đúng: "tour guests... welcome to Clearview Bottling Plant".', 'Sai: không phải tài xế xe tải.', 'Sai: không phải thanh tra.'],
        rule: 'Câu chào mở đầu luôn xác định chính xác nhóm người nghe.',
        tip: 'Bắt ngay từ "tour guests".'
      },
      {
        prompt: 'Why must visitors stay inside the yellow walkway?',
        options: ['The floor outside is freshly painted', 'Forklifts operate rapidly nearby', 'Cameras are installed overhead', 'Glass bottles are drying there'],
        correctIndex: 1,
        exps: ['Sai: không nhắc sơn mới.', 'Đúng: "as forklifts move rapidly between packing lines".', 'Sai: không nhắc camera.', 'Sai: không nhắc chai đang phơi.'],
        rule: 'Liên từ "as" ở đây mang nghĩa "bởi vì" (= because).',
        tip: 'Forklift = xe nâng hàng trong nhà xưởng/kho bãi.'
      },
      {
        prompt: 'Where is photography allowed?',
        options: ['Inside the quality-testing lab', 'On the packing lines', 'In the historical exhibit hall', 'Nowhere in the building'],
        correctIndex: 2,
        exps: ['Sai: bị cấm ở phòng kiểm tra chất lượng.', 'Sai: khu sản xuất không cho phép.', 'Đúng: "welcome to take photos in the historical exhibit hall".', 'Sai: vẫn có khu vực cho chụp ảnh.'],
        rule: 'Cấu trúc đối lập "prohibited in X, though welcome in Y".',
        tip: 'Cảnh giác câu hỏi phủ định/cho phép trong hướng dẫn tham quan.'
      }
    ]
  );

  addTalkSet(4, 83, 'Quảng cáo phát thanh trung tâm thể dục',
    'Tired of crowded evening gyms? Join Sunrise Fitness Center this month and pay zero enrollment fee! We’re open twenty-four hours a day and feature heated lap pools, modern cycling studios, and certified personal trainers. Every new member also receives two complimentary fitness assessments during their first thirty days. Visit sunrisefit.example or stop by our Oakwood Plaza branch before April 30 to claim this special spring offer.',
    [
      {
        prompt: 'What promotion is advertised for this month?',
        options: ['Free protein shakes', 'No enrollment fee', 'Half-price personal trainers', 'Free gym apparel'],
        correctIndex: 1,
        exps: ['Sai: không nhắc đồ uống.', 'Đúng: "pay zero enrollment fee" (miễn phí ghi danh).', 'Sai: không giảm nửa giá PT.', 'Sai: không tặng quần áo.'],
        rule: 'Zero enrollment fee = waived registration fee.',
        tip: 'Quảng cáo luôn nêu ưu đãi lớn nhất ngay trong 2 câu đầu.'
      },
      {
        prompt: 'What bonus do new members receive in their first month?',
        options: ['Two free fitness assessments', 'A free bicycle', 'Unlimited massage sessions', 'A VIP parking space'],
        correctIndex: 0,
        exps: ['Đúng: "two complimentary fitness assessments".', 'Sai: không tặng xe đạp.', 'Sai: không nhắc mát-xa.', 'Sai: không nhắc chỗ đỗ xe VIP.'],
        rule: 'Complimentary = free (miễn phí).',
        tip: 'Ghi nhớ số lượng (two) + danh từ chính (fitness assessments).'
      },
      {
        prompt: 'When does the spring offer end?',
        options: ['April 1', 'April 15', 'April 30', 'May 30'],
        correctIndex: 2,
        exps: ['Sai: không phải mùng 1.', 'Sai: không phải ngày 15.', 'Đúng: "before April 30".', 'Sai: không phải tháng 5.'],
        rule: 'Hạn cuối ưu đãi nằm ở câu kêu gọi hành động (call-to-action) cuối bài.',
        tip: 'Luyện bắt đúng ngày tháng trong các đoạn quảng cáo nhanh.'
      }
    ]
  );
})();

// TOEIC Full Listening — Chunk 3: Part 4 Talks 6-10 (Q86-Q100) -> TOTAL 100 LISTENING QUESTIONS
(function () {
  const L = window.LexiApp.TOEIC_FULL.listening;
  function addTalkSet(part, startNum, title, script, qs) {
    qs.forEach((q, i) => {
      L.push({
        id: `toeic-l-${startNum + i}`,
        part,
        category: 'listening',
        topic: `Part ${part} · ${title}`,
        audioScript: script,
        prompt: `[Câu ${startNum + i} · Part ${part} — ${title}] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel: 4
      });
    });
  }

  addTalkSet(4, 86, 'Bản tin giao thông & thời tiết',
    'Good morning, commuters, this is your 7:30 A.M. transit update on Metro FM. Heavy fog along the harbor has slowed ferry crossings by about fifteen minutes, so travelers heading to the financial district may prefer Line 2 subway service, which is running smoothly. Also, repairs on the Westside Overpass have closed the two right-hand lanes until 11:00 A.M. Expect sunshine and a high of 24 degrees Celsius by early afternoon.',
    [
      {
        prompt: 'What is slowing down ferry crossings?',
        options: ['A mechanical failure', 'Heavy fog along the harbor', 'High winds', 'Bridge construction'],
        correctIndex: 1,
        exps: ['Sai: không nhắc hỏng máy.', 'Đúng: "Heavy fog along the harbor".', 'Sai: không nhắc gió mạnh.', 'Sai: sửa cầu vượt ảnh hưởng đường bộ (Westside Overpass), không phải phà.'],
        rule: 'Bản tin radio giao thông thường ghép nhiều tuyến (ferry, subway, overpass) — tách rõ từng nguyên nhân.',
        tip: 'Ghi tắt: ferry → fog (+15m); overpass → repairs (until 11).'
      },
      {
        prompt: 'What alternative does the announcer recommend?',
        options: ['Driving over the Westside Overpass', 'Taking Line 2 subway', 'Waiting until evening', 'Cycling along the pier'],
        correctIndex: 1,
        exps: ['Sai: cầu vượt đang đóng 2 làn.', 'Đúng: "may prefer Line 2 subway, which is running smoothly".', 'Sai: không khuyên đợi tối.', 'Sai: không nhắc xe đạp.'],
        rule: 'Tín hiệu gợi ý giải pháp thay thế: "may prefer...".',
        tip: 'Running smoothly = hoạt động đúng giờ, thông suốt.'
      },
      {
        prompt: 'When will the overpass lanes reopen?',
        options: ['At 7:30 A.M.', 'At 9:00 A.M.', 'At 11:00 A.M.', 'At 2:00 P.M.'],
        correctIndex: 2,
        exps: ['Sai: 7:30 là giờ phát bản tin.', 'Sai: không nhắc 9:00.', 'Đúng: "closed ... until 11:00 A.M."', 'Sai: không nhắc 2:00 P.M.'],
        rule: 'Closed until X = mở lại vào lúc X.',
        tip: 'Chú ý phân biệt giờ phát sóng (7:30) với giờ mở lại làn đường (11:00).'
      }
    ]
  );

  addTalkSet(4, 89, 'Họp đầu ngày bộ phận bán lẻ',
    'Team, before we open the doors at ten, let’s go over two quick reminders. First, our summer linen collection launches today, so please double-check that all sale tags from spring are removed from the front racks. Second, our regional visual merchandiser, Lena Brooks, will stop by around 1:30 P.M. to inspect the window displays. Keep the stockroom walkway clear of cardboard boxes so she can move around easily.',
    [
      {
        prompt: 'Where is this meeting most likely taking place?',
        options: ['A clothing retail store', 'A university library', 'An electronics factory', 'A bank branch'],
        correctIndex: 0,
        exps: ['Đúng: nhắc "summer linen collection", "sale tags", "window displays" → cửa hàng thời trang.', 'Sai: không liên quan thư viện.', 'Sai: không phải nhà máy điện tử.', 'Sai: không phải ngân hàng.'],
        rule: 'Suy luận bối cảnh qua cụm từ vựng chuyên ngành (racks, window displays, collection).',
        tip: 'Part 4 cực hay hỏi "Where does the speaker work?".'
      },
      {
        prompt: 'What should staff remove from the front racks?',
        options: ['Winter coats', 'Spring sale tags', 'Broken hangers', 'Customer receipts'],
        correctIndex: 1,
        exps: ['Sai: không nhắc áo khoác mùa đông.', 'Đúng: "all sale tags from spring are removed".', 'Sai: không nhắc móc hỏng.', 'Sai: không nhắc hóa đơn.'],
        rule: 'Nhắc nhở số 1 ("First...") thường là câu hỏi số 2.',
        tip: 'Nghe kỹ cấu trúc đánh số First / Second trong thông báo nội bộ.'
      },
      {
        prompt: 'Why is Lena Brooks visiting?',
        options: ['To interview cashiers', 'To inspect the window displays', 'To deliver new shelves', 'To fix the register'],
        correctIndex: 1,
        exps: ['Sai: không phỏng vấn.', 'Đúng: "inspect the window displays".', 'Sai: không giao kệ.', 'Sai: không sửa máy tính tiền.'],
        rule: 'Visual merchandiser = chuyên viên trưng bày cửa hàng.',
        tip: 'Bắt ngay mục đích sau động từ nguyên mẫu "to inspect...".'
      }
    ]
  );

  addTalkSet(4, 92, 'Hướng dẫn âm thanh bảo tàng',
    'Welcome to Gallery Four, dedicated to twentieth-century coastal architecture. Notice the wide timber roofs and deep shaded verandas featured in these models—architects borrowed them from traditional fishing villages to cool interiors naturally without heavy air conditioning. Please press button seven on your keypad to hear an interview with restoration specialist Dr. Mateo Ruiz. The next gallery, featuring sustainable floating homes, is located straight ahead past the glass courtyard.',
    [
      {
        prompt: 'What is the main focus of Gallery Four?',
        options: ['Ancient Roman pottery', 'Twentieth-century coastal architecture', 'Classical oil paintings', 'Deep-sea marine biology'],
        correctIndex: 1,
        exps: ['Sai: không phải gốm La Mã.', 'Đúng: "dedicated to twentieth-century coastal architecture".', 'Sai: không phải tranh sơn dầu.', 'Sai: không phải sinh học biển.'],
        rule: 'Dedicated to [topic] = chuyên về chủ đề gì.',
        tip: 'Audio guide luôn giới thiệu chủ đề phòng ngay câu đầu tiên.'
      },
      {
        prompt: 'Why did architects design wide roofs and shaded verandas?',
        options: ['To attract tourists', 'To keep interiors cool naturally', 'To support solar farms', 'To block ocean noise'],
        correctIndex: 1,
        exps: ['Sai: không nhắc thu hút khách.', 'Đúng: "cool interiors naturally without heavy air conditioning".', 'Sai: không nhắc pin mặt trời.', 'Sai: không nhắc tiếng ồn biển.'],
        rule: 'Mục đích thiết kế được nêu ngay sau động từ "to cool...".',
        tip: 'Veranda = hiên nhà có mái che.'
      },
      {
        prompt: 'How can visitors listen to Dr. Mateo Ruiz?',
        options: ['By scanning a wall poster', 'By pressing button seven on the keypad', 'By visiting the gift shop', 'By attending a 4 P.M. movie'],
        correctIndex: 1,
        exps: ['Sai: không nhắc quét poster.', 'Đúng: "press button seven on your keypad".', 'Sai: không nhắc cửa hàng quà lưu niệm.', 'Sai: không nhắc phim 4 giờ.'],
        rule: 'Số nút bấm/mã thiết bị rất hay bị hỏi chính xác.',
        tip: 'Ghi nhanh con số "7" và danh từ "keypad".'
      }
    ]
  );

  addTalkSet(4, 95, 'Cuộc gọi cập nhật giao hàng kho vận',
    'Hi, this is Sam from Riverbend Freight calling for Ms. Gomez at Summit Hardware. I’m calling about pallet shipment #RF-8812 scheduled for arrival this morning. Unfortunately, heavy customs congestion at the port means the truck won’t reach your loading dock until 4:00 P.M. today. We’ve attached an updated electronic manifest to your email so your receiving team can prepare the storage bay ahead of time. Please call me back at 555-0194 if your dock closes before 4:30.',
    [
      {
        prompt: 'What is the reason for the delivery delay?',
        options: ['A driver strike', 'Customs congestion at the port', 'Incorrect billing address', 'Snowstorms on the highway'],
        correctIndex: 1,
        exps: ['Sai: không nhắc đình công.', 'Đúng: "heavy customs congestion at the port".', 'Sai: không sai địa chỉ.', 'Sai: không nhắc bão tuyết.'],
        rule: 'Congestion = tình trạng ùn tắc (cảng biển / giao thông).',
        tip: 'Customs = hải quan — từ vựng cốt lõi mảng xuất nhập khẩu TOEIC.'
      },
      {
        prompt: 'What has Riverbend Freight emailed to Summit Hardware?',
        options: ['A refund check', 'An updated electronic manifest', 'A job application', 'A product catalog'],
        correctIndex: 1,
        exps: ['Sai: không gửi séc hoàn tiền.', 'Đúng: "updated electronic manifest" (bản kê khai hàng hóa điện tử).', 'Sai: không gửi đơn xin việc.', 'Sai: không gửi catalog.'],
        rule: 'Manifest = bản kê danh mục hàng vận chuyển.',
        tip: 'Nghe kỹ động từ "attached ... to your email".'
      },
      {
        prompt: 'When should Ms. Gomez call Sam back?',
        options: ['If the hardware breaks', 'If her loading dock closes before 4:30 P.M.', 'If she wants to add extra items', 'If payment is declined'],
        correctIndex: 1,
        exps: ['Sai: không nhắc hàng hỏng.', 'Đúng: "if your dock closes before 4:30".', 'Sai: không thêm hàng.', 'Sai: không nhắc lỗi thanh toán.'],
        rule: 'Câu điều kiện cuối tin nhắn thoại chỉ rõ khi nào cần gọi lại.',
        tip: 'Đối chiếu 4:00 (giờ dự kiến tới) vs 4:30 (giờ bến đóng cửa).'
      }
    ]
  );

  addTalkSet(4, 98, 'Bài phát biểu trao giải thưởng công ty',
    'Good evening, everyone, and thank you for celebrating our tenth anniversary! Tonight it is my honor to present the Innovation Excellence Award to the Mobile Banking Team. Over the past twelve months, they redesigned our transfer interface, cut customer wait times in half, and lifted our app rating from 3.4 to 4.8 stars. Please join me in welcoming team lead Tariq Hassan to the stage to accept the trophy before dinner is served.',
    [
      {
        prompt: 'What milestone is the company celebrating?',
        options: ['Its fifth anniversary', 'Its tenth anniversary', 'Its stock market debut', 'Opening a European office'],
        correctIndex: 1,
        exps: ['Sai: không phải năm thứ 5.', 'Đúng: "celebrating our tenth anniversary".', 'Sai: không nhắc lên sàn chứng khoán.', 'Sai: không nhắc chi nhánh châu Âu.'],
        rule: 'Câu mở đầu bài phát biểu trao giải luôn nêu tên sự kiện kỷ niệm.',
        tip: 'Phân biệt ten/tenth (10 năm) vs twelve (12 tháng).'
      },
      {
        prompt: 'Which achievement is credited to the Mobile Banking Team?',
        options: ['Doubling branch staff', 'Raising the app rating from 3.4 to 4.8 stars', 'Opening 50 ATMs', 'Cutting marketing costs by 80%'],
        correctIndex: 1,
        exps: ['Sai: không tăng gấp đôi nhân sự.', 'Đúng: "lifted our app rating from 3.4 to 4.8 stars".', 'Sai: không nhắc ATM.', 'Sai: không nhắc cắt 80% marketing.'],
        rule: 'Lift [rating] from A to B = nâng điểm đánh giá từ A lên B.',
        tip: 'Chú ý cả thành tựu phụ: cut customer wait times in half (giảm một nửa).'
      },
      {
        prompt: 'What will happen right after Tariq Hassan accepts the trophy?',
        options: ['Employees will leave the hall', 'Dinner will be served', 'A software demo will begin', 'Annual bonuses will be wired'],
        correctIndex: 1,
        exps: ['Sai: chưa kết thúc buổi tối.', 'Đúng: "accept the trophy before dinner is served".', 'Sai: không demo phần mềm.', 'Sai: không nhắc chuyển thưởng.'],
        rule: 'Cấu trúc "A before B" → B xảy ra ngay sau A.',
        tip: 'Câu hỏi "What will happen next?" thường khai thác từ nối "before / after / then".'
      }
    ]
  );
})();
