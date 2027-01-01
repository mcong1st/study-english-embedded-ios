window.LexiApp = window.LexiApp || {};
window.LexiApp.IELTS_FULL = window.LexiApp.IELTS_FULL || { listening: [], reading: [] };

// IELTS Academic Full Reading — 40 questions (3 long [A]-[F] passages: 13 + 13 + 14 = 40q · 60 minutes)
(function () {
  const R = window.LexiApp.IELTS_FULL.reading;
  function addPassage(num, startNum, title, passage, qs, stageLevel) {
    qs.forEach((q, i) => {
      R.push({
        id: `ielts-r-${startNum + i}`,
        passageNum: num,
        category: 'reading',
        topic: `Passage ${num} · ${title}`,
        passage,
        prompt: `[Câu ${startNum + i} · Passage ${num} — ${title}] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel
      });
    });
  }

  // PASSAGE 1 (Q1-Q13, 13q): The History and Revival of Urban Tramways
  const P1 = `[A] In the late nineteenth century, electric streetcars—widely known as trams—transformed the geography of rapidly expanding cities across Europe, North America, and Australia. Before their arrival, urban workers typically lived within walking distance of factories and docks. Electric traction enabled reliable, smoke-free travel along fixed steel rails, allowing suburbs to stretch outward and relieving severe overcrowding in industrial cores.\n\n[B] Yet by the 1950s, most tram networks outside Central Europe were dismantled. Automotive manufacturers and highway planners portrayed fixed-rail streetcars as inflexible obstacles to private motoring, while rising wages made track maintenance expensive. In cities such as Los Angeles and London, tracks were paved over with asphalt and replaced by diesel buses marketed as cheaper and more adaptable.\n\n[C] Decades later, however, municipal planners confronted an unanticipated paradox: wider roads and bus-heavy fleets failed to cure gridlock. Buses sitting in mixed traffic moved no faster than private cars, and diesel exhaust degraded urban air quality. In 1985, the French city of Nantes defied orthodoxy by inaugurating a modern light-rail tram system. Within three years, ridership far surpassed projections, downtown foot traffic climbed, and motorists left cars at suburban park-and-ride hubs.\n\n[D] Modern tramways differ markedly from their noisy predecessors. Low-floor articulated carriages allow wheelchair users, cyclists, and parents with strollers to board at curb level without climbing steps. Dedicated transit lanes with automated traffic-signal priority ensure consistent journey times, while welded rails and elastomeric pads dramatically dampen vibration along historic streets.\n\n[E] Skeptics still point to steep upfront capital costs. Constructing a kilometer of surface light rail often costs several times more than painting a painted bus lane, and excavating underground utility pipes can delay projects for years. Critics also warn that poorly planned routes serving sparse suburbs struggle to recoup operating expenses without generous public subsidies.\n\n[F] Nevertheless, economists increasingly evaluate tramways beyond farebox revenue alone. Permanent steel tracks signal long-term civic commitment, encouraging private developers to build dense, mixed-use housing near stations rather than sprawling car-dependent strip malls. When measured across property-tax appreciation, reduced carbon emissions, and revitalized retail corridors, well-sited tram systems often repay society well within two decades.`;

  addPassage(1, 1, 'Lịch sử & Hồi sinh Tàu điện đô thị', P1, [
    {
      prompt: 'Which paragraph mentions the shift from walking commutes to outward suburban growth?',
      options: ['Paragraph [A]', 'Paragraph [B]', 'Paragraph [C]', 'Paragraph [D]'],
      correctIndex: 0,
      exps: ['Đúng: [A] nêu "workers typically lived within walking distance... allowing suburbs to stretch outward".', 'Sai: [B] nói việc dỡ bỏ tàu điện thập niên 1950.', 'Sai: [C] nói sự trở lại ở Nantes năm 1985.', 'Sai: [D] nói cải tiến kỹ thuật tàu mới.'],
      rule: 'Matching Information: định vị cụm paraphrase "walking distance → suburban stretch".',
      tip: 'Đọc câu mở đầu mỗi đoạn [A]–[F] để nắm ngay bản đồ bài đọc.'
    },
    {
      prompt: 'TRUE / FALSE / NOT GIVEN: Electric trams produced heavy smoke inside nineteenth-century cities.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Cannot be determined'],
      correctIndex: 1,
      exps: ['Sai: mâu thuẫn hoàn toàn với bài.', 'Đúng: [A] ghi rõ "reliable, smoke-free travel" (không khói).', 'Sai: bài nêu trực tiếp tính chất không khói.', 'Sai: IELTS chỉ dùng TRUE / FALSE / NOT GIVEN.'],
      rule: 'Cặp phủ định tuyệt đối: smoke-free ↔ produced heavy smoke → FALSE.',
      tip: 'Đọc kỹ tính từ ghép có hậu tố "-free" (không có).'
    },
    {
      prompt: 'According to Paragraph [B], why were tracks removed in the 1950s?',
      options: ['Frequent earthquakes broke steel rails', 'Auto interests framed trams as obstacles and track upkeep grew costly', 'Citizens voted to ban all electricity', 'Subways replaced every tram route in Europe'],
      correctIndex: 1,
      exps: ['Sai: không nhắc động đất.', 'Đúng: [B] nêu cả hai lý do: giới ô tô coi là vật cản + lương tăng khiến bảo trì đường ray đắt.', 'Sai: không cấm điện.', 'Sai: bài nói "outside Central Europe", không phải mọi nơi.'],
      rule: 'Chọn đáp án bao quát đủ các ý chính của đoạn [B].',
      tip: 'Kiểm tra từ tuyệt đối "every" để tránh đáp án bẫy.'
    },
    {
      prompt: 'TRUE / FALSE / NOT GIVEN: London kept all of its original streetcar tracks intact during the 1950s.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Partially true'],
      correctIndex: 1,
      exps: ['Sai: trái ngược thông tin bài.', 'Đúng: [B] nêu rõ "In cities such as Los Angeles and London, tracks were paved over with asphalt".', 'Sai: thông tin được nêu rõ.', 'Sai: không phải tùy chọn IELTS.'],
      rule: 'Paved over with asphalt = bị trải nhựa lấp mất đường ray.',
      tip: 'Chú ý tên riêng thành phố (Los Angeles, London, Nantes) khi scan.'
    },
    {
      prompt: 'What problem did diesel buses face according to Paragraph [C]?',
      options: ['They ran out of fuel every hour', 'They got stuck in mixed traffic and polluted the air', 'They could only run on hills', 'They were too narrow for bicycles'],
      correctIndex: 1,
      exps: ['Sai: không nhắc hết nhiên liệu.', 'Đúng: [C] nêu "sitting in mixed traffic... diesel exhaust degraded urban air quality".', 'Sai: không nhắc đồi dốc.', 'Sai: chi tiết xe đạp ở đoạn [D].'],
      rule: 'Paraphrase: stuck in mixed traffic + degraded air quality ↔ polluted the air.',
      tip: 'Ghi nhớ: degrade = làm suy giảm chất lượng.'
    },
    {
      prompt: 'Why is Nantes mentioned in Paragraph [C]?',
      options: ['It was the first city to ban buses globally', 'It pioneered a successful revival of modern light-rail trams in 1985', 'It suffered the worst traffic gridlock in France', 'It rejected public transit funding'],
      correctIndex: 1,
      exps: ['Sai: không cấm toàn bộ xe buýt.', 'Đúng: [C] nêu "In 1985, the French city of Nantes defied orthodoxy by inaugurating a modern light-rail tram system".', 'Sai: không nói tệ nhất Pháp.', 'Sai: nó đầu tư mạnh vào tram mới.'],
      rule: '"Defied orthodoxy" = đi ngược lại quan điểm truyền thống thời bấy giờ.',
      tip: 'Từ vựng Band 8.0: orthodoxy (quan điểm chính thống/truyền thống).'
    },
    {
      prompt: 'TRUE / FALSE / NOT GIVEN: Nantes’ modern tram network doubled city tourism revenue within one year.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE for 1986 only'],
      correctIndex: 2,
      exps: ['Sai: bài không nêu con số nhân đôi du lịch trong 1 năm.', 'Sai: bài cũng không phủ nhận chuyện đó.', 'Đúng: [C] chỉ nói ridership vượt dự kiến và foot traffic tăng sau 3 năm — KHÔNG nhắc doanh thu du lịch nhân đôi.', 'Sai: không có số liệu 1986.'],
      rule: 'Thông tin không có số liệu xác nhận hay phủ nhận → NOT GIVEN!',
      tip: 'Đừng suy diễn từ "downtown foot traffic climbed" thành "doubled tourism revenue".'
    },
    {
      prompt: 'Which feature of modern trams directly improves accessibility for wheelchair users?',
      options: ['Diesel engines', 'Low-floor articulated carriages boarding at curb level', 'Elevated highway overpasses', 'Higher ticket prices'],
      correctIndex: 1,
      exps: ['Sai: tram chạy điện.', 'Đúng: [D] "Low-floor articulated carriages allow wheelchair users... to board at curb level without climbing steps".', 'Sai: không nhắc cầu vượt.', 'Sai: giá vé không giúp lên xe.'],
      rule: 'Chi tiết kỹ thuật khớp thẳng với nhóm đối tượng (wheelchair users).',
      tip: 'Articulated = toa xe nối khớp linh hoạt.'
    },
    {
      prompt: 'What is the purpose of elastomeric pads mentioned in Paragraph [D]?',
      options: ['To recharge tram batteries', 'To dampen vibration along historic streets', 'To melt winter snow', 'To speed up ticket checks'],
      correctIndex: 1,
      exps: ['Sai: không nhắc sạc pin.', 'Đúng: [D] "welded rails and elastomeric pads dramatically dampen vibration".', 'Sai: không nhắc tuyết.', 'Sai: không liên quan soát vé.'],
      rule: 'Dampen = làm giảm chấn/giảm độ rung tiếng ồn.',
      tip: 'Khi gặp thuật ngữ chuyên ngành (elastomeric), đọc động từ ngay phía sau!'
    },
    {
      prompt: 'What challenge with underground utilities is cited in Paragraph [E]?',
      options: ['They supply free electricity to trams', 'Excavating them can delay construction for years', 'They prevent passengers from boarding', 'They eliminate the need for subsidies'],
      correctIndex: 1,
      exps: ['Sai: không cấp điện miễn phí.', 'Đúng: [E] "excavating underground utility pipes can delay projects for years".', 'Sai: không cản lên tàu.', 'Sai: không liên quan miễn trợ giá.'],
      rule: 'Đọc rõ danh sách nhược điểm tại [E]: chi phí vốn cao + đào ống ngầm chậm tiến độ + trợ giá.',
      tip: 'Excavate = đào bới, khai quật hạ tầng.'
    },
    {
      prompt: 'According to Paragraph [E], which tram routes risk financial losses?',
      options: ['Short downtown loops', 'Poorly planned routes serving low-density suburbs', 'Routes near train stations', 'Night-shift tourist lines'],
      correctIndex: 1,
      exps: ['Sai: không nhắc vòng lặp nội đô.', 'Đúng: [E] "poorly planned routes serving sparse suburbs struggle to recoup operating expenses".', 'Sai: không nhắc gần ga tàu.', 'Sai: không nhắc tuyến đêm.'],
      rule: 'Paraphrase: sparse suburbs = low-density suburbs; struggle to recoup expenses = risk financial losses.',
      tip: 'Recoup = thu hồi lại (chi phí bỏ ra).'
    },
    {
      prompt: 'Why do economists look beyond farebox revenue in Paragraph [F]?',
      options: ['Tickets are illegal to sell', 'Permanent tracks spur housing development, tax gains, and lower emissions', 'Buses generate zero taxes', 'Suburban malls fund all tracks'],
      correctIndex: 1,
      exps: ['Sai: không nói vé bất hợp pháp.', 'Đúng: [F] nêu phát triển nhà ở dày đặc, tăng thuế tài sản, giảm phát thải carbon và hồi sinh khu bán lẻ.', 'Sai: không nhắc thuế xe buýt.', 'Sai: bài đối lập với strip malls phụ thuộc ô tô.'],
      rule: 'Beyond farebox revenue alone = xét lợi ích kinh tế – xã hội gián tiếp.',
      tip: 'Mixed-use housing = khu nhà ở kết hợp thương mại dịch vụ.'
    },
    {
      prompt: 'Which title best summarizes the entire passage?',
      options: ['Why Diesel Buses Replaced Every European Train', 'From Dismantling to Revival: The Case for Modern Urban Tramways', 'How to Build Underground Subway Tunnels Cheaply', 'The Environmental Damage of Steel Rail Production'],
      correctIndex: 1,
      exps: ['Sai: trái với ý bài.', 'Đúng: bao quát trọn vẹn lịch sử [A], dỡ bỏ [B], hồi sinh [C–D], phản biện [E] và giá trị dài hạn [F].', 'Sai: bài không bàn hầm tàu điện ngầm.', 'Sai: bài không bàn tác hại sản xuất thép.'],
      rule: 'Câu hỏi tiêu đề tổng quát phải phủ từ đoạn đầu đến đoạn cuối.',
      tip: 'Luôn làm câu Main Idea / Best Title SAU CÙNG khi đã nắm hết bài.'
    }
  ], 3);

  // PASSAGE 2 (Q14-Q26, 13q): Cognitive Offloading
  const P2 = `[A] For millennia, human memory depended almost entirely on internal recall, supplemented only sparingly by notched bones, knotted cords, or handwritten scrolls. Today, smartphones, cloud calendars, and search engines shoulder an extraordinary share of that cognitive load. Psychologists term this delegation of mental effort "cognitive offloading"—using external physical or digital tools to reduce the demands placed on working memory.\n\n[B] Early anxiety framed digital offloading as a catalyst for intellectual decline. A widely cited 2011 laboratory study demonstrated the so-called "Google Effect": when participants believed trivia facts would remain saved on a computer, they remembered the facts far worse—yet recalled which folder held the file surprisingly well. Popular headlines quickly declared that search engines were eroding human memory.\n\n[C] Subsequent research, however, paints a more nuanced picture. Remembering *where* to retrieve information is not a cognitive failure; rather, it mirrors "transactive memory," a mechanism humans have always used in social groups. Just as one partner remembers tax deadlines while another tracks family birthdays, digital devices now act as an always-available memory partner. Freeing up limited working memory allows the brain to focus on synthesis, pattern recognition, and creative problem solving.\n\n[D] Yet offloading carries measurable trade-offs when applied indiscriminately. Studies of turn-by-turn GPS navigation reveal that drivers following automated voice prompts build markedly weaker mental maps of street layouts than those navigating with paper maps or landmarks. Similarly, students who copy lecture slides verbatim onto laptops often perform worse on conceptual exams than peers who take selective longhand notes requiring active paraphrasing.\n\n[E] Crucially, the effectiveness of offloading hinges on *strategic* choice and metacognition—the capacity to evaluate what one truly knows versus what one merely assumes is searchable. If learners never test themselves without aids, they risk developing an "illusion of competence," mistaking rapid access to answers for genuine mastery. Surgeons, pilots, and interpreters still undergo rigorous closed-book drills precisely because crisis decisions cannot wait for a search query.\n\n[F] Rather than debating whether digital tools make society smarter or lazier, educators argue the priority is teaching intentional offloading: automating trivial scheduling and lookup tasks while deliberately practicing deep internal retention for foundational concepts. Under that division of labor, external memory amplifies human intellect instead of quietly displacing it.`;

  addPassage(2, 14, 'Giảm tải nhận thức & Trí nhớ số', P2, [
    {
      prompt: 'How is "cognitive offloading" defined in Paragraph [A]?',
      options: ['Forgetting childhood events naturally', 'Using external tools to reduce demands on working memory', 'Sleeping longer after exams', 'Reading novels without taking notes'],
      correctIndex: 1,
      exps: ['Sai: không liên quan quên tuổi thơ.', 'Đúng: định nghĩa trực tiếp cuối [A].', 'Sai: không nhắc giấc ngủ.', 'Sai: không nhắc đọc tiểu thuyết.'],
      rule: 'Dấu gạch ngang (—) theo sau thuật ngữ thường chứa định nghĩa trực tiếp.',
      tip: 'Delegation of mental effort = ủy thác bớt gánh nặng trí óc.'
    },
    {
      prompt: 'What did the 2011 "Google Effect" experiment reveal?',
      options: ['People forgot facts saved online more often, but remembered where to find them', 'Search engines doubled IQ scores', 'Paper notebooks harmed computer recall', 'Participants ignored trivia questions entirely'],
      correctIndex: 0,
      exps: ['Đúng: [B] "remembered the facts far worse—yet recalled which folder held the file surprisingly well".', 'Sai: không nhắc tăng IQ.', 'Sai: không bàn sổ giấy hại máy tính.', 'Sai: người tham gia vẫn tham gia thử nghiệm đầy đủ.'],
      rule: 'Chú ý hai vế tương phản trong kết quả thực nghiệm (worse facts ↔ better folder location).',
      tip: 'Paraphrase: which folder held the file = where to find them.'
    },
    {
      prompt: 'TRUE / FALSE / NOT GIVEN: Popular media accurately represented the subtle conclusions of the 2011 study.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Only in academic journals'],
      correctIndex: 1,
      exps: ['Sai: trái ý bài.', 'Đúng: [B]–[C] đối lập: headlines tuyên bố cực đoan ("eroding human memory") trong khi nghiên cứu sau cho thấy "a more nuanced picture".', 'Sai: có sự đối lập rõ ràng.', 'Sai: không có tùy chọn này.'],
      rule: 'Từ "nuanced" (tinh tế, nhiều sắc thái) đối lập với tiêu đề giật gân đơn giản.',
      tip: 'Để ý giọng điệu tác giả khi thuật lại "Popular headlines quickly declared...".'
    },
    {
      prompt: 'Why does Paragraph [C] mention "transactive memory"?',
      options: ['To show humans have historically divided memory tasks across partners', 'To prove computers possess emotions', 'To explain why taxes are hard to calculate', 'To criticize family calendars'],
      correctIndex: 0,
      exps: ['Đúng: [C] so sánh việc chia sẻ trí nhớ giữa vợ chồng/đồng đội với việc dùng thiết bị số làm đối tác trí nhớ.', 'Sai: máy tính không có cảm xúc.', 'Sai: thuế chỉ là ví dụ minh họa.', 'Sai: không chỉ trích lịch gia đình.'],
      rule: 'Câu hỏi tu từ/ví dụ (Just as one partner...) dùng để bình thường hóa hiện tượng mới.',
      tip: 'Xác định mục đích tác giả đưa ví dụ vào (to illustrate / to compare).'
    },
    {
      prompt: 'What cognitive benefit can freeing working memory provide?',
      options: ['Faster typing speed', 'Greater focus on synthesis and creative problem solving', 'Permanent photographic recall', 'Complete immunity to stress'],
      correctIndex: 1,
      exps: ['Sai: không nhắc tốc độ gõ.', 'Đúng: [C] "focus on synthesis, pattern recognition, and creative problem solving".', 'Sai: không nói trí nhớ ảnh vĩnh viễn.', 'Sai: không miễn nhiễm căng thẳng.'],
      rule: 'Synthesis = tổng hợp kiến thức đa nguồn (từ vựng Band 8.0).',
      tip: 'Ghi chú chuỗi 3 lợi ích bậc cao của não bộ.'
    },
    {
      prompt: 'According to Paragraph [D], how does GPS navigation affect drivers?',
      options: ['It causes more flat tires', 'It leads to weaker mental maps of street layouts', 'It makes drivers read paper maps faster', 'It eliminates traffic jams'],
      correctIndex: 1,
      exps: ['Sai: không nhắc lốp xe.', 'Đúng: [D] "build markedly weaker mental maps of street layouts".', 'Sai: ngược lại.', 'Sai: không xóa kẹt xe.'],
      rule: 'Trade-off = sự đánh đổi/mặt trái đi kèm lợi ích.',
      tip: 'Indiscriminately = bừa bãi, không phân biệt tình huống.'
    },
    {
      prompt: 'Why did students taking longhand notes outperform laptop copiers on conceptual exams?',
      options: ['Laptops ran out of battery during class', 'Selective longhand writing requires active paraphrasing', 'Handwriting is always faster than typing', 'Professors graded handwritten tests higher'],
      correctIndex: 1,
      exps: ['Sai: không nhắc hết pin.', 'Đúng: [D] "selective longhand notes requiring active paraphrasing".', 'Sai: chép tay chậm hơn nên buộc chọn lọc/diễn đạt lại.', 'Sai: không nhắc thiên vị chấm bài.'],
      rule: 'Verbatim = chép nguyên văn từng chữ (đối lập với active paraphrasing).',
      tip: 'Động từ học thuật Band 8.0: outperform (đạt kết quả vượt trội hơn).'
    },
    {
      prompt: 'What does "illusion of competence" mean in Paragraph [E]?',
      options: ['Failing an exam deliberately', 'Mistaking easy access to answers for true mastery', 'Teaching without a textbook', 'Being unable to open digital files'],
      correctIndex: 1,
      exps: ['Sai: không phải cố tình trượt.', 'Đúng: [E] định nghĩa thẳng "mistaking rapid access to answers for genuine mastery".', 'Sai: không nhắc dạy không sách.', 'Sai: không nhắc lỗi mở file.'],
      rule: 'Metacognition = siêu nhận thức (tự biết mình thực sự hiểu đến đâu).',
      tip: 'Một lỗi học ngoại ngữ cực phổ biến: đọc lời giải thấy dễ → tưởng mình đã biết!'
    },
    {
      prompt: 'Why do surgeons and pilots still perform closed-book drills?',
      options: ['Computers are banned in hospitals', 'Crisis decisions cannot wait for a search query', 'They dislike using tablets', 'Closed-book exams are cheaper to print'],
      correctIndex: 1,
      exps: ['Sai: không cấm máy tính.', 'Đúng: [E] "crisis decisions cannot wait for a search query".', 'Sai: không phải ghét máy tính bảng.', 'Sai: không bàn chi phí in.'],
      rule: 'Trường hợp cần phản xạ tức thời → bắt buộc lưu trữ nội tại.',
      tip: 'Closed-book drills = luyện tập/kiểm tra không dùng tài liệu tra cứu.'
    },
    {
      prompt: 'TRUE / FALSE / NOT GIVEN: The author recommends banning smartphones in university classrooms.',
      options: ['TRUE', 'FALSE', 'NOT GIVEN', 'Only for freshmen'],
      correctIndex: 1,
      exps: ['Sai: tác giả không ủng hộ cấm đoán.', 'Đúng: [F] đề xuất "intentional offloading" — kết hợp hài hòa giữa công cụ và luyện trí nhớ cốt lõi.', 'Sai: có lập trường rõ ràng.', 'Sai: không nhắc tân sinh viên.'],
      rule: 'Xác định thái độ tác giả (balanced / pragmatic) để loại phương án cực đoan.',
      tip: 'Từ khóa thái độ: "Rather than debating..., educators argue the priority is...".'
    },
    {
      prompt: 'What tasks should be automated according to Paragraph [F]?',
      options: ['Foundational conceptual thinking', 'Trivial scheduling and lookup tasks', 'Surgical decisions', 'Creative problem solving'],
      correctIndex: 1,
      exps: ['Sai: cần luyện ghi nhớ sâu (deep internal retention).', 'Đúng: [F] "automating trivial scheduling and lookup tasks".', 'Sai: phải luyện phản xạ trực tiếp.', 'Sai: đây là việc não bộ đảm nhiệm tốt hơn khi được giải phóng.'],
      rule: 'Cặp đối lập: trivial lookup tasks (offload) ↔ foundational concepts (internalize).',
      tip: 'Intentional offloading = giảm tải nhận thức có chủ đích.'
    },
    {
      prompt: 'Which word in Paragraph [F] is closest in meaning to "replaces or pushes aside"?',
      options: ['Amplifies', 'Displacing', 'Practicing', 'Automating'],
      correctIndex: 1,
      exps: ['Sai: amplify = khuếch đại/tăng cường.', 'Đúng: "displacing" = chiếm chỗ, đẩy ra ngoài.', 'Sai: practicing = luyện tập.', 'Sai: automating = tự động hóa.'],
      rule: 'Đối chiếu cấu trúc "amplifies X instead of quietly displacing it" để suy nghĩa trái ngược.',
      tip: 'Kỹ thuật đoán từ vựng qua tương phản "instead of" luôn cực chuẩn.'
    },
    {
      prompt: 'What is the writer’s overall attitude toward digital offloading?',
      options: ['Completely hostile', 'Cautiously optimistic if used intentionally', 'Unconditionally enthusiastic', 'Indifferent'],
      correctIndex: 1,
      exps: ['Sai: không thù địch.', 'Đúng: công nhận lợi ích [C] nhưng nêu rõ mặt trái [D–E] và kêu gọi dùng có chiến lược [F].', 'Sai: không cổ vũ mù quáng.', 'Sai: có lập luận rõ ràng.'],
      rule: 'Văn phong IELTS Academic Band 8–9 hầu như luôn cân bằng, tránh thái cực 100%.',
      tip: 'Cẩn trọng với các đáp án có từ cực đoan: "completely", "unconditionally".'
    }
  ], 4);

  // PASSAGE 3 (Q27-Q40, 14q, Band 8.0-9.0): The Paradox of Metric-Driven Governance & Goodhart's Law
  const P3 = `[A] Over the past four decades, both private corporations and public institutions have embraced quantitative performance metrics in the name of accountability. Hospitals publish surgical survival rates, universities track publication counts, and customer-service centers monitor average call-handling times. In theory, tying rewards to objective numbers curbs favoritism and guides resources toward genuine excellence. Yet economists have long documented a troubling counter-effect encapsulated by Goodhart’s Law: "When a measure becomes a target, it ceases to be a good measure."\n\n[B] The mechanism behind this distortion is neither mysterious nor rare; it arises whenever complex human goals are compressed into narrow numerical proxies. Consider a police department evaluated solely on arrest totals. Officers under quota pressure may pursue minor technical infractions to inflate statistics while neglecting slower, relationship-based detective work that resolves violent crime. Similarly, when hospital rankings penalize mortality rates without adequate risk adjustment, surgeons may hesitate to accept frail, high-risk patients—paradoxically harming those who need specialized care most.\n\n[C] Academics distinguish two variants of metric gaming. The first, "teaching to the test," improves the measured indicator legitimately enough on paper while sacrificing unmeasured breadth; students memorize exam templates rather than cultivating critical inquiry. The second, outright manipulation, crosses into statistical distortion—such as delaying emergency-room check-ins inside ambulances so the hospital’s official "waiting-room clock" stays beneath a mandated threshold. Although outright fraud grabs headlines, the quieter narrowing of purpose is arguably more corrosive over time.\n\n[D] Notably, the rise of algorithmic management has amplified Goodhart dynamics rather than resolving them. Automated warehouses track picking pace down to the second, compelling workers to prioritize speed over equipment maintenance or safety checks. Social media algorithms optimized strictly for "engagement minutes" discovered that outrage and sensationalism outperform nuanced reporting, eroding civic discourse despite soaring dashboard numbers. In each case, the optimization engine obeyed the literal metric flawlessly while subverting the organization’s stated mission.\n\n[E] Does this imply institutions should abandon measurement entirely? Most organizational theorists strongly reject that retreat. Without empirical feedback, decisions regress to intuition, seniority, and opaque politics. Instead, scholars propose three safeguards. First, deploy *balanced metric bundles* combining speed with quality, safety, and long-term outcomes so no single dial can be gamed effortlessly. Second, rotate or audit proxies periodically to interrupt entrenched gaming routines. Third, retain structured qualitative judgment—such as peer review and frontline narrative reports—alongside quantitative dashboards.\n\n[F] Ultimately, numbers illuminate systems best when treated as diagnostic lamps rather than coercive whips. When leaders punish every dip in a proxy while rewarding effortless spikes, they inevitably harvest compliant figures instead of durable value. Sustainable governance therefore demands institutional humility: acknowledging that what matters most—trust, resilience, genuine learning, and human dignity—can only ever be glimpsed, never fully exhausted, by a spreadsheet.`;

  addPassage(3, 27, 'Nghịch lý quản trị KPI & Định luật Goodhart', P3, [
    {
      prompt: 'What is the main theoretical promise of quantitative metrics noted in Paragraph [A]?',
      options: ['Eliminating all workplace salaries', 'Curbing favoritism and directing resources toward excellence', 'Replacing hospital surgeons with algorithms', 'Shortening university degrees'],
      correctIndex: 1,
      exps: ['Sai: không nhắc xóa lương.', 'Đúng: [A] "curbs favoritism and guides resources toward genuine excellence".', 'Sai: không thay bác sĩ.', 'Sai: không rút ngắn bằng đại học.'],
      rule: 'In theory = nêu lý thuyết ban đầu trước khi tác giả phản biện bằng "Yet...".',
      tip: 'Cụm "encapsulated by" = được gói gọn hoàn hảo trong.'
    },
    {
      prompt: 'What does Goodhart’s Law state?',
      options: ['Every statistic improves automatically each year', 'When a measure becomes a target, it ceases to be a good measure', 'Quantitative targets eliminate human error', 'Private firms outperform public agencies'],
      correctIndex: 1,
      exps: ['Sai: trái nghĩa.', 'Đúng: trích dẫn nguyên văn cuối đoạn [A].', 'Sai: không xóa lỗi người.', 'Sai: không so sánh tư–công.'],
      rule: 'Cease to be = ngừng trở thành (văn phong Band 8.5+).',
      tip: 'Hiểu sâu Goodhart’s Law giúp làm trọn 14 câu Passage 3!'
    },
    {
      prompt: 'Why might police officers neglect complex detective work under arrest-quota pressure?',
      options: ['Minor infractions inflate statistics faster', 'Complex crimes are illegal to investigate', 'Citizens forbid detectives from patrolling', 'Computers cannot store murder reports'],
      correctIndex: 0,
      exps: ['Đúng: [B] "pursue minor technical infractions to inflate statistics while neglecting slower ... detective work".', 'Sai: vô lý.', 'Sai: không nhắc dân cấm.', 'Sai: không nhắc máy tính.'],
      rule: 'Proxy = chỉ số đại diện (không bao giờ đồng nhất 100% với mục tiêu gốc).',
      tip: 'Inflate statistics = thổi phồng số liệu thống kê.'
    },
    {
      prompt: 'What unintended risk occurs when hospitals are ranked solely on unadjusted mortality rates?',
      options: ['Surgeons may reject high-risk patients needing urgent care', 'Patients receive free hotel stays', 'Nurses work shorter hours', 'Hospitals stop buying medicine'],
      correctIndex: 0,
      exps: ['Đúng: [B] "surgeons may hesitate to accept frail, high-risk patients".', 'Sai: không nhắc khách sạn.', 'Sai: không nhắc y tá.', 'Sai: không ngừng mua thuốc.'],
      rule: 'Risk adjustment = hiệu chỉnh theo độ nặng rủi ro ban đầu của ca bệnh.',
      tip: 'Từ vựng Band 8.5: frail (yếu ớt, nguy cơ cao).'
    },
    {
      prompt: 'How does the author contrast the two variants of metric gaming in Paragraph [C]?',
      options: ['Both are equally illegal crimes', 'Narrowing purpose is subtler than fraud, yet arguably more corrosive long-term', 'Outright fraud never hurts institutions', 'Teaching to the test always promotes deep creativity'],
      correctIndex: 1,
      exps: ['Sai: chỉ biến thể 2 là gian lận.', 'Đúng: [C] "the quieter narrowing of purpose is arguably more corrosive over time".', 'Sai: gian lận vẫn gây hại.', 'Sai: bài nói nó đánh đổi chiều sâu tư duy.'],
      rule: 'Corrosive = có tính ăn mòn ngấm ngầm theo thời gian.',
      tip: 'Passage 3 luôn kiểm tra nhận định có rào đón ("arguably").'
    },
    {
      prompt: 'Why might ambulances be delayed before hospital check-in according to Paragraph [C]?',
      options: ['Ambulance tires break in alleys', 'To keep the official waiting-room clock below a mandated limit', 'To charge patients extra parking fees', 'Because doctors only arrive at noon'],
      correctIndex: 1,
      exps: ['Sai: không nhắc lốp xe.', 'Đúng: [C] "delaying emergency-room check-ins inside ambulances so the official ‘waiting-room clock’ stays beneath a mandated threshold".', 'Sai: không nhắc phí đỗ xe.', 'Sai: không nhắc giờ trưa.'],
      rule: 'Đây là ví dụ minh họa cho "outright manipulation" (thao túng chỉ số).',
      tip: 'Threshold = ngưỡng giới hạn bắt buộc.'
    },
    {
      prompt: 'YES / NO / NOT GIVEN: Algorithmic management completely eliminated Goodhart distortions.',
      options: ['YES', 'NO', 'NOT GIVEN', 'Partially YES'],
      correctIndex: 1,
      exps: ['Sai: trái ý bài.', 'Đúng: [D] "amplified Goodhart dynamics rather than resolving them".', 'Sai: bài khẳng định rõ ràng.', 'Sai: không phải lựa chọn IELTS.'],
      rule: 'Amplified (khuếch đại) ↔ completely eliminated (triệt tiêu hoàn toàn).',
      tip: 'Trong Passage 3, dạng câu hỏi quan điểm thường gọi là YES / NO / NOT GIVEN.'
    },
    {
      prompt: 'What consequence did optimizing social media solely for "engagement minutes" have?',
      options: ['Higher civic trust worldwide', 'Outrage and sensationalism replaced nuanced reporting', 'Fewer advertisers bought ads', 'Users read longer textbooks'],
      correctIndex: 1,
      exps: ['Sai: trái ngược ("eroding civic discourse").', 'Đúng: [D] "outrage and sensationalism outperform nuanced reporting".', 'Sai: không nhắc quảng cáo.', 'Sai: không nhắc sách giáo khoa.'],
      rule: 'Soaring dashboard numbers ≠ healthy stated mission.',
      tip: 'Subvert = phá ngầm / làm lệch mục tiêu ban đầu.'
    },
    {
      prompt: 'YES / NO / NOT GIVEN: Organizational theorists believe abandoning all quantitative feedback is wise.',
      options: ['YES', 'NO', 'NOT GIVEN', 'YES for startups'],
      correctIndex: 1,
      exps: ['Sai: trái ý.', 'Đúng: [E] "Most organizational theorists strongly reject that retreat".', 'Sai: có lập trường rõ.', 'Sai: không nhắc startup.'],
      rule: 'Retreat = bước lùi (bỏ hẳn đo lường).',
      tip: 'Nếu không có số liệu, quyết định lại quay về "intuition, seniority, and opaque politics".'
    },
    {
      prompt: 'What is the FIRST safeguard recommended in Paragraph [E]?',
      options: ['Eliminating all peer reviews', 'Using balanced metric bundles across speed, quality, safety, and outcomes', 'Paying bonuses only for raw speed', 'Hiring fewer auditors'],
      correctIndex: 1,
      exps: ['Sai: trái với safeguard thứ 3.', 'Đúng: [E] "deploy balanced metric bundles combining speed with quality, safety, and long-term outcomes".', 'Sai: gây méo mó đúng kiểu Goodhart.', 'Sai: safeguard 2 khuyên tăng kiểm toán/luân chuyển.'],
      rule: 'Balanced metric bundles = rổ chỉ số cân bằng đa chiều.',
      tip: 'Đếm đúng trình tự First / Second / Third trong đoạn giải pháp.'
    },
    {
      prompt: 'Why should organizations rotate or audit proxies periodically?',
      options: ['To confuse shareholders', 'To interrupt entrenched gaming routines', 'To remove qualitative reports', 'To reduce computer storage costs'],
      correctIndex: 1,
      exps: ['Sai: không phải gây rối cổ đông.', 'Đúng: [E] "interrupt entrenched gaming routines".', 'Sai: báo cáo định tính cần được giữ lại.', 'Sai: không bàn lưu trữ.'],
      rule: 'Entrenched = bám rễ sâu khó gỡ.',
      tip: 'Nhóm từ Band 8.5+: entrenched, proxy, coercive, opaque.'
    },
    {
      prompt: 'What does the metaphor "diagnostic lamps rather than coercive whips" imply in Paragraph [F]?',
      options: ['Lights save electricity compared with whips', 'Data should illuminate system flaws for learning rather than punish staff mechanically', 'Managers should avoid reading spreadsheets', 'Every dip must trigger instant dismissal'],
      correctIndex: 1,
      exps: ['Sai: hiểu nghĩa đen sai ẩn dụ.', 'Đúng: đèn soi giúp hiểu vấn đề để cải tiến; roi trừng phạt tạo ra số liệu đối phó ("compliant figures").', 'Sai: vẫn nên xem số liệu đúng cách.', 'Sai: trái hẳn ý tác giả.'],
      rule: 'Passage 3 Band 9 rất hay hỏi hàm ý của hình ảnh ẩn dụ (metaphor).',
      tip: 'Coercive = mang tính cưỡng ép, trừng phạt.'
    },
    {
      prompt: 'Which outcome happens when leaders punish every dip in a metric according to [F]?',
      options: ['Durable long-term value flourishes', 'Compliant figures replace genuine value', 'Institutional humility increases', 'Employee trust doubles'],
      correctIndex: 1,
      exps: ['Sai: trái ý.', 'Đúng: [F] "inevitably harvest compliant figures instead of durable value".', 'Sai: ngược lại.', 'Sai: không tăng niềm tin.'],
      rule: 'Compliant figures = số liệu "đẹp theo đúng luật" nhưng rỗng thực chất.',
      tip: 'Harvest = gặt hái (dùng theo nghĩa bóng mỉa mai rất hay trong IELTS Writing Task 2).'
    },
    {
      prompt: 'What core idea closes the essay in Paragraph [F]?',
      options: ['Spreadsheets can exhaustively capture human dignity', 'What matters most—trust, resilience, learning—can only be partially reflected by numbers', 'Qualitative judgment is obsolete', 'Goodhart’s Law applies only to hospitals'],
      correctIndex: 1,
      exps: ['Sai: trái ngược chữ "never fully exhausted".', 'Đúng: câu kết nhấn mạnh "institutional humility" — số liệu chỉ hé lộ một phần ("glimpsed") các giá trị cốt lõi.', 'Sai: [E] khuyến khích giữ đánh giá định tính.', 'Sai: áp dụng cả kho vận, giáo dục, mạng xã hội, cảnh sát.'],
      rule: 'Chúc mừng bạn đã hoàn thành trọn vẹn 40 câu IELTS Academic Reading Full!',
      tip: 'Từ vựng Band 9.0: institutional humility (sự khiêm tốn về mặt quản trị tổ chức).'
    }
  ], 5);
})();
