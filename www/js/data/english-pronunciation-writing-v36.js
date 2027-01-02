window.LexiApp = window.LexiApp || {};

/* ==========================================================================
   Study Master Academy v2.0 — Pronunciation Studio & Writing Heuristic Pack
   18 Minimal Pairs, Word/Sentence Stress, Connected Speech / Weak Forms,
   IELTS Writing Task 1 & Task 2 Outline Builders + Deterministic Local Analyzer.
   ========================================================================== */
(function () {
  const MINIMAL_PAIRS = [
    { id: 'mp-01', contrast: '/iː/ vs /ɪ/', a: 'sheep', ipaA: '/ʃiːp/', viA: 'con cừu', b: 'ship', ipaB: '/ʃɪp/', viB: 'con tàu', tip: '/iː/ kéo dài và căng khóe miệng; /ɪ/ ngắn, thả lỏng môi.' },
    { id: 'mp-02', contrast: '/iː/ vs /ɪ/', a: 'leave', ipaA: '/liːv/', viA: 'rời đi', b: 'live', ipaB: '/lɪv/', viB: 'sống', tip: 'Rất dễ nhầm trong IELTS Speaking Part 1 ("I live in...").' },
    { id: 'mp-03', contrast: '/æ/ vs /e/', a: 'bad', ipaA: '/bæd/', viA: 'xấu, tệ', b: 'bed', ipaB: '/bed/', viB: 'cái giường', tip: '/æ/ hạ cằm mở miệng rộng; /e/ miệng mở vừa.' },
    { id: 'mp-04', contrast: '/æ/ vs /e/', a: 'flash', ipaA: '/flæʃ/', viA: 'bộ nhớ Flash', b: 'flesh', ipaB: '/fleʃ/', viB: 'thịt', tip: 'Thuật ngữ nhúng "Flash memory" dùng nguyên âm rộng /æ/.' },
    { id: 'mp-05', contrast: '/θ/ vs /s/', a: 'think', ipaA: '/θɪŋk/', viA: 'suy nghĩ', b: 'sink', ipaB: '/sɪŋk/', viB: 'bồn rửa / chìm', tip: 'Đặt đầu lưỡi nhẹ giữa 2 hàm răng rồi thổi hơi nhẹ cho /θ/.' },
    { id: 'mp-06', contrast: '/θ/ vs /t/', a: 'three', ipaA: '/θriː/', viA: 'số ba', b: 'tree', ipaB: '/triː/', viB: 'cái cây', tip: 'Không đọc "three" thành "tri" (người bản xứ sẽ nghe thành tree).' },
    { id: 'mp-07', contrast: '/ð/ vs /d/', a: 'they', ipaA: '/ðeɪ/', viA: 'họ', b: 'day', ipaB: '/deɪ/', viB: 'ngày', tip: '/ð/ rung dây thanh với đầu lưỡi giữa hai răng.' },
    { id: 'mp-08', contrast: '/ʃ/ vs /s/', a: 'short', ipaA: '/ʃɔːt/', viA: 'ngắn / ngắn mạch', b: 'sort', ipaB: '/sɔːt/', viB: 'sắp xếp', tip: 'Chu tròn môi khi phát âm /ʃ/ (short circuit ≠ sort circuit).' },
    { id: 'mp-09', contrast: '/tʃ/ vs /dʒ/', a: 'cheap', ipaA: '/tʃiːp/', viA: 'rẻ', b: 'jeep', ipaB: '/dʒiːp/', viB: 'xe jeep', tip: '/tʃ/ vô thanh bật hơi mạnh; /dʒ/ hữu thanh rung cổ họng.' },
    { id: 'mp-10', contrast: '/p/ vs /b/', a: 'pin', ipaA: '/pɪn/', viA: 'chân linh kiện', b: 'bin', ipaB: '/bɪn/', viB: 'thùng rác / nhị phân', tip: 'Âm /p/ đầu từ phải bật luồng hơi rõ (aspirated [pʰ]).' },
    { id: 'mp-11', contrast: '/t/ vs /d/', a: 'bit', ipaA: '/bɪt/', viA: 'bit dữ liệu', b: 'bid', ipaB: '/bɪd/', viB: 'đấu giá', tip: 'Nguyên âm trước phụ âm hữu thanh /d/ hơi dài hơn trước /t/.' },
    { id: 'mp-12', contrast: '/k/ vs /ɡ/', a: 'clock', ipaA: '/klɒk/', viA: 'xung nhịp', b: 'clog', ipaB: '/klɒɡ/', viB: 'tắc nghẽn', tip: 'Bật rõ âm cuối /k/ để phân biệt với /ɡ/.' },
    { id: 'mp-13', contrast: '/l/ vs /r/', a: 'load', ipaA: '/ləʊd/', viA: 'tải điện', b: 'road', ipaB: '/rəʊd/', viB: 'con đường', tip: '/l/ đầu lưỡi chạm lợi trên; /r/ cong nhẹ đầu lưỡi không chạm vòm.' },
    { id: 'mp-14', contrast: '/v/ vs /w/', a: 'volt', ipaA: '/vəʊlt/', viA: 'đơn vị Volt', b: 'wall', ipaB: '/wɔːl/', viB: 'bức tường', tip: '/v/ răng trên chạm nhẹ môi dưới; /w/ chu tròn 2 môi.' },
    { id: 'mp-15', contrast: '/uː/ vs /ʊ/', a: 'pool', ipaA: '/puːl/', viA: 'vùng nhớ pool', b: 'pull', ipaB: '/pʊl/', viB: 'kéo (pull-up)', tip: 'Memory pool (/puːl/) ≠ pull-up resistor (/pʊl/)!' },
    { id: 'mp-16', contrast: 'Final -s (/s/ vs /z/)', a: 'bus', ipaA: '/bʌs/', viA: 'bus truyền dữ liệu', b: 'buzz', ipaB: '/bʌz/', viB: 'tiếng rè / buzzer', tip: 'Rung cổ họng ở âm cuối /z/ của buzz.' },
    { id: 'mp-17', contrast: 'Final -ed (/t/ vs /ɪd/)', a: 'worked', ipaA: '/wɜːkt/', viA: 'đã làm việc', b: 'waited', ipaB: '/ˈweɪ.tɪd/', viB: 'đã chờ đợi', tip: 'Chỉ đọc thêm âm tiết /ɪd/ khi động từ kết thúc bằng âm /t/ hoặc /d/!' },
    { id: 'mp-18', contrast: '/ɑː/ vs /ʌ/', a: 'heart', ipaA: '/hɑːt/', viA: 'trái tim', b: 'hut', ipaB: '/hʌt/', viB: 'túp lều', tip: '/ɑː/ dài và sâu; /ʌ/ ngắn, gọn và mở vừa.' }
  ];

  const STRESS_CONNECTED = [
    { id: 'sc-01', type: 'Word Stress (N vs V)', text: 'We will reCORD a clean voltage REcord on the oscilloscope.', highlight: 'REcord (n) /ˈrek.ɔːd/ ↔ reCORD (v) /rɪˈkɔːd/', note: 'Danh từ 2 âm tiết thường nhấn âm 1; động từ nhấn âm 2 (tương tự: PROject/proJECT, PREsent/preSENT).' },
    { id: 'sc-02', type: 'Sentence Stress', text: 'The STM32 reads the SENSOR every TEN milliseconds.', highlight: 'Nhấn mạnh từ mang nghĩa chính (STM32 · SENSOR · TEN), lướt nhanh từ chức năng (the · every).', note: 'Tiếng Anh là ngôn ngữ stress-timed: nhấn nhịp đều vào content words giúp nói tự nhiên chuẩn Band 7.5+.' },
    { id: 'sc-03', type: 'C-to-V Linking', text: 'Turn_it_off and check_all_input_pins.', highlight: 'Turn it off → /tɜː.nɪ.tɒf/ | check all → /tʃe.kɔːl/', note: 'Phụ âm cuối của từ trước nối mượt sang nguyên âm đầu của từ sau.' },
    { id: 'sc-04', type: 'Weak Forms', text: 'I can (/kən/) send it to (/tə/) you for (/fə/) review.', highlight: 'can → /kən/, to → /tə/, for → /fə/ (âm schwa /ə/)', note: 'Trong IELTS Listening Part 1–4, giám khảo đọc lướt âm yếu /ə/; hiểu weak forms giúp nghe chuẩn hơn hẳn.' },
    { id: 'sc-05', type: 'Assimilation', text: 'Would_you (/ˈwʊdʒuː/) mind checking the ground plane?', highlight: '/d/ + /j/ → /dʒ/ (would you → /ˈwʊdʒuː/)', note: 'Hiện tượng đồng hóa âm rất phổ biến trong hội thoại tự nhiên và IELTS Speaking.' },
    { id: 'sc-06', type: 'Intonation (Lists & Questions)', text: 'We verified power (↗), clock (↗), reset (↗), and SWD (↘).', highlight: 'Lên giọng ở các mục liệt kê trước, hạ giọng dứt khoát ở mục cuối cùng.', note: 'Ngữ điệu lên-xuống tự nhiên quyết định lớn điểm tiêu chí Pronunciation Band 7.0–8.5.' }
  ];

  const WRITING_OUTLINES = [
    {
      id: 'wo-t2-opinion',
      taskType: 'Task 2',
      title: 'Opinion Essay (Agree / Disagree)',
      minWords: 250,
      samplePrompt: 'Some people believe governments should fund renewable energy research rather than subsidizing fuel prices. To what extent do you agree or disagree?',
      sections: [
        { name: 'Introduction (40–50 words)', guide: 'Paraphrase đề bài + Thesis Statement nêu lập trường rõ ràng (Agree/Disagree/Partly agree).' },
        { name: 'Body 1 — Main Argument 1 (90–100 words)', guide: 'Topic Sentence → Giải thích cơ chế nhân-quả → Ví dụ thực tế cụ thể → Câu chốt liên kết luận điểm.' },
        { name: 'Body 2 — Main Argument 2 / Concession (90–100 words)', guide: 'Nhượng bộ ngắn quan điểm đối lập ("Admittedly, ...") → Phản biện sắc bén ("However, ...") + dẫn chứng.' },
        { name: 'Conclusion (30–40 words)', guide: 'Tóm tắt 2 luận điểm chính bằng từ đồng nghĩa + khẳng định lại lập trường (KHÔNG đưa ý mới).' }
      ]
    },
    {
      id: 'wo-t2-problem',
      taskType: 'Task 2',
      title: 'Problem & Solution Essay',
      minWords: 250,
      samplePrompt: 'Electronic waste is increasing rapidly in urban centers. What are the main causes of this problem, and what measures can be taken to tackle it?',
      sections: [
        { name: 'Introduction', guide: 'Dẫn nhập xu hướng rác thải điện tử + tuyên bố bài viết phân tích nguyên nhân gốc và giải pháp khả thi.' },
        { name: 'Body 1 — Causes / Problems', guide: '2 nguyên nhân cốt lõi (vòng đời thiết bị ngắn / thiết kế khó sửa chữa + thiếu điểm thu gom) có phân tích hệ quả.' },
        { name: 'Body 2 — Solutions', guide: '2 giải pháp tương ứng trực tiếp với 2 nguyên nhân ở Body 1 (luật Right-to-Repair + cơ chế hoàn cọc tái chế).' },
        { name: 'Conclusion', guide: 'Tổng hợp lại nguyên nhân–giải pháp và nhấn mạnh vai trò phối hợp chính phủ & nhà sản xuất.' }
      ]
    },
    {
      id: 'wo-t1-trend',
      taskType: 'Task 1',
      title: 'Task 1 — Line Graph / Bar Chart Over Time',
      minWords: 150,
      samplePrompt: 'The chart illustrates electricity generation from solar, wind, and coal between 2010 and 2025.',
      sections: [
        { name: 'Introduction (1–2 câu)', guide: 'Paraphrase đề: The line graph compares / depicts ... over a 15-year period from 2010 to 2025.' },
        { name: 'Overview (QUAN TRỌNG NHẤT · 2 câu)', guide: 'Nêu 2 xu hướng nổi bật nhất (ai tăng mạnh nhất, ai giảm, ai dẫn đầu) — KHÔNG đưa số liệu chi tiết vào Overview.' },
        { name: 'Body 1 — Nhóm tăng trưởng', guide: 'Gom các đường tăng chung đoạn, báo cáo điểm đầu, điểm cuối, mốc giao cắt và tỷ lệ gấp lần.' },
        { name: 'Body 2 — Nhóm giảm / ổn định', guide: 'So sánh đối chiếu bằng liên từ (whereas, in contrast, by comparison).' }
      ]
    }
  ];

  const COHESIVE_DEVICES = [
    'however', 'nevertheless', 'furthermore', 'moreover', 'consequently', 'therefore',
    'in contrast', 'on the other hand', 'whereas', 'although', 'despite', 'additionally',
    'as a result', 'for instance', 'specifically', 'overall', 'admittedly', 'nonetheless',
    'in addition', 'similarly', 'ultimately', 'conversely'
  ];

  const OVERUSED_UPGRADES = {
    'very': 'considerably / markedly / profoundly',
    'good': 'beneficial / advantageous / robust',
    'bad': 'detrimental / adverse / counterproductive',
    'big': 'substantial / significant / considerable',
    'thing': 'factor / element / aspect / issue',
    'things': 'factors / elements / aspects',
    'a lot of': 'a substantial proportion of / numerous / myriad'
  };

  const GRAMMAR_PITFALLS = [
    { re: /\bexplain\s+me\b/i, msg: 'Lỗi "explain me" → sửa thành "explain to me".' },
    { re: /\bdiscuss\s+about\b/i, msg: 'Lỗi "discuss about" → "discuss" là ngoại động từ, không dùng "about".' },
    { re: /\bdespite\s+of\b/i, msg: 'Lỗi "despite of" → dùng "despite + N/V-ing" hoặc "in spite of".' },
    { re: /\bmore\s+better\b/i, msg: 'Lỗi so sánh kép "more better" → dùng "much better / far better".' },
    { re: /\bdepend\s+of\b/i, msg: 'Lỗi giới từ "depend of" → sửa thành "depend on".' },
    { re: /\bprefer\b[^.]{1,35}\bthan\b/i, msg: 'Chú ý cấu trúc "prefer A to B" hoặc "rather than" (tránh "prefer A than B").' },
    { re: /\binformations\b|\badvices\b|\bequipments\b|\binfrastructures\b/i, msg: 'Danh từ không đếm được (information / advice / equipment / infrastructure) không thêm "s".' }
  ];

  function analyzeWriting(rawText, taskType) {
    const text = String(rawText || '').trim();
    const minTarget = taskType === 'Task 1' ? 150 : 250;
    const words = text ? text.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    const paragraphs = text ? text.split(/\n\s*\n/).filter((p) => p.trim().length > 0) : [];
    const sentences = text ? text.split(/[.!?]+/).filter((s) => s.trim().length > 3) : [];
    const avgSentLen = sentences.length ? Math.round(wordCount / sentences.length) : 0;

    const lower = text.toLowerCase();
    const foundCohesive = COHESIVE_DEVICES.filter((d) => new RegExp(`\\b${d.replace(/\s+/g, '\\s+')}\\b`, 'i').test(lower));
    const uniqueWords = new Set(words.map((w) => w.toLowerCase().replace(/[^a-z']/g, '')).filter(Boolean));
    const lexicalDiversity = wordCount > 0 ? Math.round((uniqueWords.size / wordCount) * 100) : 0;

    const upgrades = [];
    Object.keys(OVERUSED_UPGRADES).forEach((basic) => {
      const m = lower.match(new RegExp(`\\b${basic.replace(/\s+/g, '\\s+')}\\b`, 'g'));
      if (m && m.length > 0) upgrades.push({ word: basic, count: m.length, suggestion: OVERUSED_UPGRADES[basic] });
    });

    const pitfalls = GRAMMAR_PITFALLS.filter((p) => p.re.test(text)).map((p) => p.msg);

    // Local heuristic readiness score (0-100) — explicitly NOT an official IELTS score
    let score = 0;
    if (wordCount >= minTarget) score += 30;
    else score += Math.round((wordCount / minTarget) * 30);
    if (paragraphs.length >= 4) score += 20;
    else score += paragraphs.length * 5;
    score += Math.min(20, foundCohesive.length * 5);
    score += lexicalDiversity >= 52 ? 15 : Math.round((lexicalDiversity / 52) * 15);
    score += Math.max(0, 15 - pitfalls.length * 5);
    score = Math.max(0, Math.min(100, score));

    return {
      wordCount,
      minTarget,
      paragraphs: paragraphs.length,
      sentences: sentences.length,
      avgSentLen,
      foundCohesive,
      lexicalDiversity,
      upgrades,
      pitfalls,
      heuristicScore: score
    };
  }

  window.LexiApp.ENGLISH_PRON_WRITING_V36 = {
    minimalPairs: MINIMAL_PAIRS,
    stressConnected: STRESS_CONNECTED,
    writingOutlines: WRITING_OUTLINES,
    analyzeWriting
  };
})();
