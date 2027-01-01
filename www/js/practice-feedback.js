(() => {
  function detectGrammarIssues(text) {
    const raw = (text || '').trim();
    const rules = [
      { re: /\bI\s+am\s+(work|go|study|live|like|love|want|have|eat|sleep|play)\b/i, fix: 'Bỏ "am" (thói quen dùng Present Simple) hoặc đổi V → V-ing (đang làm ngay lúc nói).', ex: '"I work in Hanoi." / "I am working now."' },
      { re: /\bI\s+have\s+\d+\s+years?\s+old\b/i, fix: 'Nói tuổi phải dùng To Be, không dùng "have".', ex: '"I am 22 years old."' },
      { re: /\bdespite\s+of\b/i, fix: '"despite" KHÔNG đi với "of". Dùng "despite" hoặc "in spite of".', ex: '"Despite the rain, we went out."' },
      { re: /\balthough\b[^.!?]*,\s*but\b/i, fix: 'Không lặp cả "although" và "but" trong cùng một câu.', ex: '"Although it rained, we went out."' },
      { re: /\bmore\s+(better|easier|cheaper|faster|harder|bigger|smaller|higher|lower)\b/i, fix: 'Lỗi so sánh kép ("more + adj-er"). Bỏ "more" hoặc thay bằng "far/much".', ex: '"far better than..."' },
      { re: /\b(informations|advices|equipments|furnitures|luggages|homeworks|knowledges)\b/i, fix: 'Danh từ không đếm được — KHÔNG thêm "-s".', ex: '"useful information / a piece of advice"' },
      { re: /\bdidn['’]t\s+(went|saw|ate|made|had|took|wrote|spoke|came|bought)\b/i, fix: 'Sau "didn’t" động từ phải về nguyên mẫu.', ex: '"I didn’t go yesterday."' },
      { re: /\b(was|were|is|are)\s+(happened|occurred|arrived|increased|decreased|existed|risen)\b/i, fix: 'Nội động từ KHÔNG chia thể bị động.', ex: '"The accident happened yesterday."' },
      { re: /\bdepend\s+of\b/i, fix: 'Giới từ đúng là "depend on / upon".', ex: '"It depends on the budget."' },
      { re: /\bsolution\s+for\b/i, fix: 'Cụm học thuật đúng là "solution to".', ex: '"a durable solution to traffic congestion"' },
      { re: /\breason\s+is\s+because\b/i, fix: 'Lỗi lặp nghĩa "the reason is because". Đổi thành "the reason is that".', ex: '"The reason is that..."' },
      { re: /\bsuggest\s+(me|him|her|us|them|people|students)\s+to\b/i, fix: '"suggest" không dùng "O + to V". Dùng "suggest + V-ing" hoặc "suggest that + S + V".', ex: '"I suggest practicing daily."' },
      { re: /\blook\s+forward\s+to\s+(see|meet|hear|work|receive|go)\b/i, fix: '"to" trong "look forward to" là giới từ → bắt buộc V-ing.', ex: '"I look forward to hearing from you."' },
      { re: /\bdiscuss\s+about\b/i, fix: '"discuss" là ngoại động từ — KHÔNG thêm "about".', ex: '"Let’s discuss this issue."' },
      { re: /\bexplain\s+me\b/i, fix: 'Cấu trúc đúng là "explain something TO someone".', ex: '"Please explain this rule to me."' },
      { re: /\bvery\s+good\b/i, fix: 'Từ phổ thông — nên nâng cấp học thuật.', ex: '"compelling / beneficial / commendable"' },
      { re: /\bvery\s+bad\b/i, fix: 'Từ phổ thông — nên nâng cấp học thuật.', ex: '"detrimental / severe / adverse"' },
      { re: /\ba\s+lot\s+of\b|\blots\s+of\b/i, fix: 'Hơi thân mật cho IELTS Writing Task 2.', ex: '"a substantial number of / considerable / numerous"' },
      { re: /\bhe\s+(go|work|like|have|do|study|want)\b/i, fix: 'Chủ ngữ ngôi 3 số ít (he/she/it) cần chia -s/-es hoặc has/does.', ex: '"He works every day."' },
      { re: /\b(an)\s+(university|european|uniform|useful)\b/i, fix: 'Đọc bắt đầu bằng âm phụ âm /j/ nên dùng "a", không dùng "an".', ex: '"a university / a useful tool"' },
      { re: /\b(a)\s+(hour|honest|heir|mba)\b/i, fix: 'Đọc bắt đầu bằng âm nguyên âm nên dùng "an", không dùng "a".', ex: '"an hour / an honest opinion"' },
      { re: /,\s*(however|therefore|moreover|consequently)\s*,/i, fix: 'Lỗi Comma Splice: thay dấu phẩy trước trạng từ liên kết bằng dấu chấm phẩy (;).', ex: '"...; however, ..."' }
    ];
    return rules.filter((r) => r.re.test(raw));
  }

  function countWords(text) {
    const t = (text || '').trim();
    return t ? t.split(/\s+/).filter(Boolean).length : 0;
  }

  function offlineEvaluateWriting(text, promptObj) {
    const raw = (text || '').trim();
    const words = countWords(raw);
    const minW = (promptObj && promptObj.minWords) || 150;
    const issues = detectGrammarIssues(raw);
    const sentences = raw ? raw.split(/[.!?]+/).filter((s) => s.trim().length > 2) : [];
    const avgLen = sentences.length ? words / sentences.length : 0;
    const tokens = raw.toLowerCase().replace(/[^a-z\s'-]/g, ' ').split(/\s+/).filter(Boolean);
    const uniq = new Set(tokens);
    const lexDiv = tokens.length ? uniq.size / tokens.length : 0;

    const connectors = ['however', 'moreover', 'furthermore', 'consequently', 'nevertheless', 'whereas', 'although', 'despite', 'for instance', 'in addition', 'as a result', 'in contrast', 'ultimately', 'therefore', 'while'];
    const foundConn = connectors.filter((c) => raw.toLowerCase().includes(c));
    const c1Lex = ['mitigate', 'exacerbate', 'sustainable', 'ubiquitous', 'pragmatic', 'undermine', 'foster', 'empirical', 'coherent', 'imperative', 'alleviate', 'substantial', 'considerable', 'detrimental', 'arguably', 'tend to', 'likely to', 'nuanced', 'resilient', 'disproportionately'];
    const foundC1 = c1Lex.filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(raw));

    const roundHalf = (n) => Math.min(8.5, Math.max(3.0, Math.round(n * 2) / 2));
    const ta = roundHalf(words < minW * 0.4 ? 4.0 : words < minW * 0.8 ? 5.0 : words < minW ? 5.5 : 6.5 + (sentences.length >= 8 ? 0.5 : 0) + (foundC1.length >= 2 ? 0.5 : 0));
    const cc = roundHalf(4.5 + Math.min(2.5, foundConn.length * 0.55) + (raw.includes('\n\n') || sentences.length >= 6 ? 0.5 : 0));
    const lr = roundHalf(4.5 + (lexDiv > 0.58 ? 1.0 : lexDiv > 0.48 ? 0.5 : 0) + Math.min(2.0, foundC1.length * 0.45));
    const gra = roundHalf(Math.max(4.0, 6.0 + (avgLen >= 13 && avgLen <= 26 ? 0.5 : 0) + (foundConn.length >= 2 ? 0.5 : 0) - issues.length * 0.45));
    const overall = roundHalf((ta + cc + lr + gra) / 4);

    const deductions = [];
    if (words < minW) deductions.push(`Task Response bị trừ vì bài chỉ dài ${words}/${minW} từ tối thiểu.`);
    if (foundConn.length < 3) deductions.push('Coherence & Cohesion thiếu từ nối đa dạng (thử thêm: whereas, consequently, nevertheless, for instance).');
    if (foundC1.length < 2) deductions.push('Lexical Resource còn thiên về từ phổ thông — thay thế "very good/bad/a lot of" bằng từ học thuật (substantial, detrimental, mitigate).');
    if (issues.length > 0) deductions.push(`Grammatical Range & Accuracy bị trừ do phát hiện ${issues.length} lỗi cấu trúc/ngữ pháp bên dưới.`);
    if (!/\b(may|might|tend to|appears? to|likely to|arguably)\b/i.test(raw)) deductions.push('Thiếu Hedging (rào đón học thuật: may, tends to, arguably) khiến lập luận hơi tuyệt đối.');

    return {
      source: 'Phân tích văn bản trên máy',
      overall,
      criteria: {
        'Task Achievement / Response': { band: ta, note: `${words} / ${minW}+ từ (${sentences.length} câu). ${words >= minW ? 'Đạt chuẩn độ dài.' : 'Cần triển khai thêm ví dụ & giải thích.'}` },
        'Coherence & Cohesion': { band: cc, note: `Tìm thấy ${foundConn.length} từ nối học thuật${foundConn.length ? `: ${foundConn.slice(0, 5).join(', ')}` : ''}.` },
        'Lexical Resource': { band: lr, note: `Độ đa dạng từ vựng ${Math.round(lexDiv * 100)}%, từ C1/C2: ${foundC1.length ? foundC1.slice(0, 5).join(', ') : 'chưa nổi bật'}.` },
        'Grammatical Range & Accuracy': { band: gra, note: `Độ dài câu TB ${avgLen.toFixed(1)} từ · Phát hiện ${issues.length} điểm cần sửa.` }
      },
      deductions,
      fixes: issues.map((it) => `• ${it.fix} (Gợi ý: ${it.ex})`),
      disclaimer: 'Lưu ý: Điểm ước tính để luyện tập và tự cải thiện, KHÔNG phải điểm thi IELTS chính thức.'
    };
  }

  function offlineEvaluateSpeaking(transcript, promptObj) {
    const raw = (transcript || '').trim();
    const words = countWords(raw);
    const issues = detectGrammarIssues(raw);
    const fillers = (raw.match(/\b(um+|uh+|er+|like|you know|actually|basically)\b/gi) || []).length;
    const idioms = ['to be honest', 'from my perspective', 'on the other hand', 'when it comes to', 'it depends', 'as far as', 'tend to', 'play a vital role', 'in the long run'];
    const foundIdioms = idioms.filter((ph) => raw.toLowerCase().includes(ph));
    const roundHalf = (n) => Math.min(8.5, Math.max(3.5, Math.round(n * 2) / 2));

    const fc = roundHalf(words < 20 ? 4.5 : words < 50 ? 5.5 : words < 100 ? 6.5 : 7.0 + (foundIdioms.length ? 0.5 : 0) - Math.min(1.0, fillers * 0.2));
    const lr = roundHalf(5.0 + Math.min(2.0, foundIdioms.length * 0.5) + (words >= 80 ? 0.5 : 0));
    const gra = roundHalf(Math.max(4.5, 6.5 - issues.length * 0.4));
    const pr = roundHalf(words >= 40 ? 6.0 : 5.5);
    const overall = roundHalf((fc + lr + gra + pr) / 4);

    return {
      source: 'Phân tích văn bản trên máy',
      overall,
      criteria: {
        'Fluency & Coherence': { band: fc, note: `${words} từ · ${fillers} từ đệm (um/uh/like). ${foundIdioms.length ? 'Có cụm dẫn dắt tự nhiên!' : 'Thêm cụm mở rộng ý: From my perspective, When it comes to...'}` },
        'Lexical Resource': { band: lr, note: `Cụm diễn đạt tự nhiên phát hiện: ${foundIdioms.length ? foundIdioms.join(', ') : 'chưa có cụm nối nâng cao'}.` },
        'Grammatical Range & Accuracy': { band: gra, note: `Phát hiện ${issues.length} lỗi ngữ pháp cần chỉnh.` },
        'Pronunciation (ước tính)': { band: pr, note: 'Tự kiểm tra: bật rõ âm cuối (/s/, /t/, /d/, /k/), trọng âm từ 2+ âm tiết và ngữ điệu lên xuống cuối câu.' }
      },
      deductions: [
        words < 40 ? 'Câu trả lời hơi ngắn — nên mở rộng theo công thức A.R.E.A (Answer → Reason → Example → Alternative).' : 'Độ dài tốt cho luyện tập trôi chảy.',
        fillers > 3 ? `Hơi nhiều từ đệm (${fillers} lần) — thay bằng khoảng dừng 1 giây hoặc cụm "That’s an interesting question...".` : ''
      ].filter(Boolean),
      fixes: issues.map((it) => `• ${it.fix} (Sửa: ${it.ex})`),
      sampleUpgrade: (promptObj && promptObj.sampleAnswer) || 'In my view, this issue plays a crucial role in modern life. For example, many young professionals tend to rely on digital habits to stay productive, although keeping a healthy balance remains essential.',
      nextDrill: words < 40 ? 'Luyện Shadowing thêm 5 câu trong mục Speaking để kéo dài hơi và phản xạ.' : 'Thử trả lời lại cùng câu hỏi nhưng chèn ít nhất 2 cụm: "From my perspective" và "in the long run".',
      disclaimer: 'Lưu ý: Điểm chỉ mang tính ước tính luyện tập (đặc biệt Pronunciation cần người chấm nghe audio thật), KHÔNG phải điểm IELTS chính thức.'
    };
  }

  function formatEvalText(ev) {

    const lines = [
      `📊 Đánh giá 4 Tiêu chí (${ev.source}) — Ước tính Band ${ev.overall.toFixed(1)}`,
      ''
    ];
    Object.keys(ev.criteria).forEach((k) => {
      lines.push(`• ${k}: Band ${ev.criteria[k].band.toFixed(1)} — ${ev.criteria[k].note}`);
    });
    if (ev.deductions && ev.deductions.length) {
      lines.push('', '⚠ Lý do bị trừ điểm:');
      ev.deductions.forEach((d) => lines.push(`  - ${d}`));
    }
    if (ev.fixes && ev.fixes.length) {
      lines.push('', '🛠 Gợi ý sửa lỗi cụ thể:');
      ev.fixes.forEach((f) => lines.push(`  ${f}`));
    }
    if (ev.sampleUpgrade) lines.push('', `✨ Gợi ý diễn đạt Band 8.0: "${ev.sampleUpgrade}"`);
    if (ev.nextDrill) lines.push('', `➡ Bước tiếp theo: ${ev.nextDrill}`);
    lines.push('', `ℹ️ ${ev.disclaimer}`);
    return lines.join('\n');
  }

  window.LexiApp.feedback={evaluateWriting:offlineEvaluateWriting,evaluateSpeaking:offlineEvaluateSpeaking,formatEvalText};
})();