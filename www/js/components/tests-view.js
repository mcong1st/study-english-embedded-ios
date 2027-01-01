window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function getFullToeic() {
    const T = window.LexiApp.TOEIC_FULL || { listening: [], reading: [] };
    return {
      listening: T.listening || [],
      reading: T.reading || [],
      all: [...(T.listening || []), ...(T.reading || [])]
    };
  }

  function getFullIelts() {
    const I = window.LexiApp.IELTS_FULL || { listening: [], reading: [] };
    return {
      listening: I.listening || [],
      reading: I.reading || [],
      all: [...(I.listening || []), ...(I.reading || [])]
    };
  }

  function findTestConfig(testId) {
    const series = /^series-(35|40|45|50|55|60|65|70|75|80)-(mixed|vocab)$/.exec(testId);
    if (series) {
      const unit=window.LexiApp.bandSeries.find(u=>u.band.replace('.','')===series[1]);
      const mixed=series[2]==='mixed';
      return {group:'ielts',examType:'path',defaultMode:'practice',test:{
        id:testId,title:'Mục tiêu '+unit.band+' · '+unit.topic+(mixed?' · Tổng hợp':' · Từ vựng'),
        description:(mixed?'10 nghe · 10 đọc · 20 điền cụm từ':'20 câu hiểu nghĩa')+' · Đề tự luyện, không quy đổi band.',
        questions:unit[series[2]],stageId:unit.stageId,timeLimitMins:mixed?40:20,passScore:80}};
    }
    const path = /^path-([1-5])-([012])$/.exec(testId);
    if (path) {
      const level=window.LexiApp.paths[path[1]-1];
      return {group:'ielts',examType:'path',defaultMode:'practice',test:{
        id:testId,title:level.name+' · '+(['Hiểu nghĩa','Điền cụm từ','Nghe và Đọc'][path[2]]),
        description:'Mục tiêu '+level.range+' · Bài tự luyện, không quy đổi band.',
        questions:path[2]==='2'?level.practice:level.tests[path[2]],stageId:Number(path[1]),timeLimitMins:20,passScore:75}};
    }
    if (testId === 'test-placement'||testId==='diagnostic-50') {
      return { isPlacement: true, defaultMode:'exam', group: 'stage', examType: 'placement', test: window.LexiApp.PLACEMENT_TEST };
    }

    const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
    for (const s of stages) {
      if (s.checkpointTest && s.checkpointTest.id === testId) {
        return { isPlacement: false, group: 'stage', stage: s, examType: 'stage', test: s.checkpointTest };
      }
    }

    const toeic = getFullToeic();
    if (testId === 'toeic-full-200') {
      return {
        group: 'toeic', examType: 'toeic-full', defaultMode: 'exam',
        test: {
          id: 'toeic-full-200',
          title: 'Đề thi TOEIC L&R Full (200 câu · 120 phút)',
          description: 'Chuẩn cấu trúc ETS: Listening 100 câu (Part 1–4 · 45p) + Reading 100 câu (Part 5–7 · 75p). Chấm quy đổi thang /990.',
          timeLimitMins: 120, passScore: 70, questions: toeic.all, stageId: 4
        }
      };
    }
    if (testId === 'toeic-full-listening') {
      return {
        group: 'toeic', examType: 'toeic-listening', defaultMode: 'exam',
        test: {
          id: 'toeic-full-listening',
          title: 'TOEIC Full Listening (100 câu · 45 phút)',
          description: 'Trọn bộ Part 1 (6) + Part 2 (25) + Part 3 (39) + Part 4 (30). Quy đổi thang /495.',
          timeLimitMins: 45, passScore: 70, questions: toeic.listening, stageId: 3
        }
      };
    }
    if (testId === 'toeic-full-reading') {
      return {
        group: 'toeic', examType: 'toeic-reading', defaultMode: 'exam',
        test: {
          id: 'toeic-full-reading',
          title: 'TOEIC Full Reading (100 câu · 75 phút)',
          description: 'Trọn bộ Part 5 (30) + Part 6 (16) + Part 7 (54 — đơn, kép & 3 văn bản). Quy đổi thang /495.',
          timeLimitMins: 75, passScore: 70, questions: toeic.reading, stageId: 4
        }
      };
    }
    const pm = /^toeic-part-([1-7])$/.exec(testId);
    if (pm) {
      const pNum = Number(pm[1]);
      const qs = toeic.all.filter((q) => q.part === pNum);
      return {
        group: 'toeic', examType: pNum <= 4 ? 'toeic-listening' : 'toeic-reading', defaultMode: 'practice',
        test: {
          id: testId,
          title: `TOEIC Luyện riêng Part ${pNum} (${qs.length} câu)`,
          description: `Tập trung rèn phản xạ & xem giải thích chi tiết từng câu Part ${pNum}.`,
          timeLimitMins: Math.max(8, Math.ceil(qs.length * 0.75)),
          passScore: 70, questions: qs, stageId: pNum <= 2 ? 2 : pNum <= 4 ? 3 : 4
        }
      };
    }

    const ielts = getFullIelts();
    if (testId === 'ielts-full-80') {
      return {
        group: 'ielts', examType: 'ielts-full', defaultMode: 'exam',
        test: {
          id: 'ielts-full-80',
          title: 'Đề thi IELTS Academic Full L+R (80 câu · 90 phút)',
          description: 'Listening 40 câu (4 Sections · 30p) + Reading 40 câu (3 Passages · 60p). Quy đổi Band 0–9.0 tham khảo.',
          timeLimitMins: 90, passScore: 70, questions: ielts.all, stageId: 4
        }
      };
    }
    if (testId === 'ielts-full-listening') {
      return {
        group: 'ielts', examType: 'ielts-listening', defaultMode: 'exam',
        test: {
          id: 'ielts-full-listening',
          title: 'IELTS Listening Full (40 câu · 30 phút)',
          description: '4 Sections đầy đủ (Ký túc xá, Bảo tàng di sản, Nghiên cứu vi nhựa, Bài giảng đảo nhiệt đô thị). Quy đổi Band 0–9.0.',
          timeLimitMins: 30, passScore: 70, questions: ielts.listening, stageId: 4
        }
      };
    }
    if (testId === 'ielts-full-reading') {
      return {
        group: 'ielts', examType: 'ielts-reading', defaultMode: 'exam',
        test: {
          id: 'ielts-full-reading',
          title: 'IELTS Academic Reading Full (40 câu · 60 phút)',
          description: '3 bài đọc học thuật dài 6 đoạn [A]–[F]: Tàu điện đô thị, Giảm tải nhận thức & Định luật Goodhart. Quy đổi Band 0–9.0.',
          timeLimitMins: 60, passScore: 70, questions: ielts.reading, stageId: 5
        }
      };
    }
    const sm = /^ielts-l-sec-([1-4])$/.exec(testId);
    if (sm) {
      const sNum = Number(sm[1]);
      const qs = ielts.listening.filter((q) => q.section === sNum);
      return {
        group: 'ielts', examType: 'ielts-listening', defaultMode: 'practice',
        test: {
          id: testId,
          title: `IELTS Listening — Section ${sNum} (${qs.length} câu)`,
          description: `Luyện nghe sâu kèm transcript & giải thích cả 4 lựa chọn.`,
          timeLimitMins: 10, passScore: 70, questions: qs, stageId: sNum + 1
        }
      };
    }
    const rsm = /^ielts-r-pas-([1-3])$/.exec(testId);
    if (rsm) {
      const pNum = Number(rsm[1]);
      const qs = ielts.reading.filter((q) => q.passageNum === pNum);
      return {
        group: 'ielts', examType: 'ielts-reading', defaultMode: 'practice',
        test: {
          id: testId,
          title: `IELTS Reading — Passage ${pNum} (${qs.length} câu)`,
          description: `Đọc song song đoạn [A]–[F] và câu hỏi có giải thích vị trí dẫn chứng.`,
          timeLimitMins: 20, passScore: 70, questions: qs, stageId: pNum + 2
        }
      };
    }

    const bank = window.LexiApp.EXAM_BANK || { ieltsMocks: [], toeicMocks: [] };
    for (const t of (bank.ieltsMocks || [])) {
      if (t.id === testId) return { group: 'ielts', examType: 'drill', defaultMode: 'practice', test: t };
    }
    for (const t of (bank.toeicMocks || [])) {
      if (t.id === testId) return { group: 'toeic', examType: 'drill', defaultMode: 'practice', test: t };
    }

    const s2 = window.LexiApp.EXAM_SET_2 || { toeic: [], ieltsListening: [], ieltsReading: [] };
    if (testId === 'toeic-set2-reading') {
      return {
        group: 'toeic', examType: 'toeic-reading', defaultMode: 'exam',
        test: {
          id: testId, title: 'Luyện đọc TOEIC rút gọn (70 câu · 55 phút)',
          description: '70 câu MỚI HOÀN TOÀN: Part 5 (30) + Part 6 (16) + Part 7 (24 — đơn, kép & 3 văn bản). Quy đổi thang /495.',
          timeLimitMins: 55, passScore: 70, questions: s2.toeic || [], stageId: 4
        }
      };
    }
    const s2pm = /^toeic-set2-p([567])$/.exec(testId);
    if (s2pm) {
      const pNum = Number(s2pm[1]);
      const qs = (s2.toeic || []).filter((q) => q.part === pNum);
      return {
        group: 'toeic', examType: 'toeic-reading', defaultMode: 'practice',
        test: {
          id: testId, title: `TOEIC Set 2 · Luyện Part ${pNum} (${qs.length} câu mới)`,
          description: 'Câu hỏi mới hoàn toàn, giải thích đầy đủ 4 lựa chọn.',
          timeLimitMins: Math.max(10, Math.ceil(qs.length * 0.8)), passScore: 70, questions: qs, stageId: 4
        }
      };
    }
    const part = /^ielts-set2-(l[1-4]|r[1-3])$/.exec(testId);
    if (part) {
      const listen = part[1][0] === 'l';
      const num = Number(part[1][1]);
      const questions = listen ? s2.ieltsListening.filter(q=>q.section===num) : s2.ieltsReading.filter(q=>q.passageNum===num);
      return {group:'ielts',examType:listen?'ielts-listening':'ielts-reading',defaultMode:'practice',
        test:{id:testId,title:'Đề 2 · '+questions[0].topic,description:'Luyện từng câu với giải thích.',questions,timeLimitMins:listen?8:20,passScore:70,stageId:4}};
    }
    if (testId === 'ielts-set2-80') {
      return {
        group: 'ielts', examType: 'ielts-full', defaultMode: 'exam',
        test: {
          id: testId, title: 'Đề IELTS Academic Set 2 — L+R (80 câu · 90 phút)',
          description: '40 câu nghe và 40 câu đọc.',
          timeLimitMins: 90, passScore: 70, questions: [...(s2.ieltsListening || []), ...(s2.ieltsReading || [])], stageId: 4
        }
      };
    }
    if (testId === 'ielts-set2-l40') {
      return {
        group: 'ielts', examType: 'ielts-listening', defaultMode: 'exam',
        test: {
          id: testId, title: 'IELTS Set 2 — Listening (40 câu · 30 phút)',
          description: '4 phần nghe kèm audio TTS & Transcript đóng/mở.',
          timeLimitMins: 30, passScore: 70, questions: s2.ieltsListening || [], stageId: 4
        }
      };
    }
    if (testId === 'ielts-set2-r40') {
      return {
        group: 'ielts', examType: 'ielts-reading', defaultMode: 'exam',
        test: {
          id: testId, title: 'IELTS Set 2 — Reading (40 câu · 60 phút)',
          description: '3 bài đọc về đô thị, sự tập trung và dữ liệu thực vật.',
          timeLimitMins: 60, passScore: 70, questions: s2.ieltsReading || [], stageId: 5
        }
      };
    }
    const bandExams = window.LexiApp.BAND_EXAMS || [];
    for (const bx of bandExams) {
      if (testId === bx.id) {
        return {
          group: 'ielts', examType: bx.examType || 'ielts-full', defaultMode: 'exam',
          test: { id: bx.id, title: `${bx.bandLabel} — ${bx.title}`, description: bx.description, timeLimitMins: bx.timeLimitMins, passScore: bx.passScore, questions: bx.questions, stageId: 4 }
        };
      }
      const sm = new RegExp(`^${bx.id}-(listening|grammar|reading)$`).exec(testId);
      if (sm) {
        const sk = sm[1];
        const qs = bx.questions.filter((q) => sk === 'listening' ? q.category === 'listening' : sk === 'reading' ? q.category === 'reading' : (q.category === 'grammar' || q.category === 'vocab'));
        const skLabel = sk === 'listening' ? 'Nghe' : sk === 'reading' ? 'Đọc' : 'Ngữ pháp & Từ vựng';
        return {
          group: 'ielts', examType: sk === 'listening' ? 'ielts-listening' : sk === 'reading' ? 'ielts-reading' : 'drill', defaultMode: 'practice',
          test: { id: testId, title: `${bx.bandLabel} · ${skLabel} (${qs.length} câu)`, description: `Luyện riêng kỹ năng ${skLabel} thuộc bộ đề ${bx.bandLabel}.`, timeLimitMins: Math.max(12, Math.ceil(qs.length * 1.2)), passScore: bx.passScore, questions: qs, stageId: 4 }
        };
      }
    }
    return null;
  }

  function computePlacementResult(answers) {
    const complete=answers.length===50 && answers.every(a=>a.chosenIndex!=null);
    const scores=window.LexiApp.paths.map((p,i)=>answers.slice(i*10,i*10+10).filter(a=>a.isCorrect).length);
    const first=scores.findIndex(n=>n<8);
    const stageId=complete?(first<0?5:first+1):null;
    const details=['grammar','reading','listening'].map((key,i)=>{
      const items=answers.filter((a,j)=>window.LexiApp.PLACEMENT_TEST.questions[j].category===key);
      return ['Ngữ pháp','Đọc','Nghe'][i]+' '+items.filter(a=>a.isCorrect).length+'/'+items.length;
    }).join(' · ');
    return {stageId,details,scores,stageTitle:stageId?window.LexiApp.paths[stageId-1].name:''};
  }

  function openHistoryModal(attempt) {
    const LETTERS = window.LexiApp.components.quizEngine.LETTERS;
    const rows = attempt.answers || [];
    const body = `
      <div class="flex-col gap-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <span class="badge ${attempt.percentage >= 70 ? 'badge-green' : 'badge-amber'}">
            ${attempt.scoreLabel ? `${esc(attempt.scoreLabel)} · ` : ''}${attempt.score}/${attempt.total} (${attempt.percentage}%)
          </span>
          <span class="text-xs text-muted">${new Date(attempt.date).toLocaleString('vi-VN')}</span>
        </div>

        ${rows.length ? rows.map((a, i) => `
          <div class="card card-muted flex-col gap-2 text-sm">
            <div class="flex items-center justify-between gap-2">
              <strong>Câu ${i + 1}: ${esc(a.prompt)}</strong>
              <span class="badge ${a.isCorrect ? 'badge-green' : 'badge-red'}">${a.isCorrect ? 'Đúng' : a.chosenIndex === null ? 'Bỏ trống' : 'Sai'}</span>
            </div>
            ${!a.isCorrect && a.chosenIndex !== null ? `
              <div class="feedback-block wrong-box">
                <strong class="text-error">Bạn chọn (${LETTERS[a.chosenIndex]}):</strong> ${esc(a.options[a.chosenIndex])}<br/>
                <span class="text-muted">${esc((a.optionExplanations && a.optionExplanations[a.chosenIndex]) || '')}</span>
              </div>
            ` : ''}
            <div class="feedback-block correct-box">
              <strong class="text-success">Đáp án đúng (${LETTERS[a.correctIndex]}):</strong> ${esc(a.options[a.correctIndex])}<br/>
              <span>${esc((a.optionExplanations && a.optionExplanations[a.correctIndex]) || '')}</span>
            </div>
          </div>
        `).join('') : '<p class="text-muted text-sm">Không có chi tiết từng câu cho lượt thi này.</p>'}
      </div>
    `;
    window.LexiApp.ui.openModal(`Xem lại: ${attempt.testTitle}`, body);
  }

  function render(container, params) {
    const store = window.LexiApp.store;
    let activeTab = (params && params.tab) || 'path'; // 'path' | 'sim' | 'toeic' | 'ielts' | 'stage'
    let pathSubTab = 'tiers'; // 'tiers' | 'series' | 'paths'
    let bandFilter = 'all'; // 'all' | 'low' | 'mid' | 'high' | 'top'

    function matchesBandFilter(kind, value) {
      if (bandFilter === 'all') return true;
      const map = {
        low: { tier: 'band-4-5', series: ['3.5', '4.0', '4.5', '5.0'] },
        mid: { tier: 'band-55-65', series: ['5.5', '6.0', '6.5'] },
        high: { tier: 'band-7-75', series: ['7.0', '7.5'] },
        top: { tier: 'band-8-9', series: ['8.0'] }
      };
      const m = map[bandFilter];
      if (!m) return true;
      return kind === 'tier' ? value === m.tier : m.series.includes(String(value));
    }

    function launchTest(testId, modeOverride) {
      const found = findTestConfig(testId);
      if (!found) { paintList(); return; }
      const { isPlacement, group, stage, examType, defaultMode, test } = found;
      const mode = modeOverride || defaultMode || 'practice';
      const resumeState = mode === 'exam' ? store.getExamProgress(test.id) : null;

      window.LexiApp.components.quizEngine.mount(container, {
        title: test.title,
        subtitle: test.description,
        questions: test.questions,
        sourceLabel: isPlacement ? 'Kiểm tra đầu vào' : group === 'ielts' ? 'Đề thi IELTS' : group === 'toeic' ? 'Đề thi TOEIC' : `Test cuối ${stage.code}`,
        stageId: isPlacement ? 1 : (stage ? stage.id : test.stageId || 3),
        timeLimitMins: test.timeLimitMins || 15,
        passScore: test.passScore || 70,
        isPlacement,
        testId: test.id,
        examType,
        mode,
        resumeState,
        onComplete: (summary) => {
          store.clearExamProgress(test.id);
          if (isPlacement) {
            const pr = computePlacementResult(summary.answers);
            summary.placementResult = pr;
            store.recordTestAttempt({
              testId: test.id, testTitle: test.title, isPlacement: true,
              bandAwarded: null, recommendedStage: pr.stageId,
              score: summary.score, total: summary.total, percentage: summary.percentage,
              scoreLabel: pr.stageId ? pr.details+" · Chặng "+pr.stageId : "Chưa đủ câu trả lời", mode, answers: summary.answers
            });
          } else {
            store.recordTestAttempt({
              testId: test.id, testTitle: test.title, stageId: stage ? stage.id : null,
              bandAwarded: summary.scoreReport && summary.scoreReport.ieltsBand ? summary.scoreReport.ieltsBand : null,
              scoreLabel: summary.scoreReport ? summary.scoreReport.label : null,
              score: summary.score, total: summary.total, percentage: summary.percentage,
              mode, answers: summary.answers
            });
          }
        },
        onExit: () => paintList()
      });
    }

    function renderResumeBanner() {
      const saved = store.listExamProgress();
      if (!saved.length) return '';
      return saved.map((s) => {
        const cfg = findTestConfig(s.testId);
        if (!cfg) return '';
        const answeredCount = Object.values(s.selected || {}).filter((v) => v !== null && v !== undefined).length;
        const minsLeft = Math.max(0, Math.ceil((s.remainingSecs || 0) / 60));
        return `
          <div class="card card-accent flex items-center justify-between flex-wrap gap-3">
            <div>
              <span class="badge badge-amber">Đang làm dở</span>
              <h4 class="card-title mt-1">${esc(cfg.test.title)}</h4>
              <p class="text-xs text-muted">Đã trả lời <strong>${answeredCount}/${cfg.test.questions.length}</strong> câu · Còn ~${minsLeft} phút</p>
            </div>
            <div class="flex gap-2">
              <button type="button" class="btn btn-sm btn-ghost text-error" data-discard-exam="${esc(s.testId)}">Hủy bản nháp</button>
              <button type="button" class="btn btn-sm btn-primary" data-resume-exam="${esc(s.testId)}">Tiếp tục làm bài →</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderMiniCards(mocks, badgeColor) {
      return `
        <div class="grid-2">
          ${mocks.map((t) => {
            const best = store.getBestTestScore(t.id);
            const passed = best && best.percentage >= t.passScore;
            return `
              <article class="card flex-col justify-between gap-3 ${passed ? 'card-accent' : ''}">
                <div>
                  <div class="flex items-center justify-between gap-2 flex-wrap">
                    <span class="badge ${badgeColor}">${esc(t.band)}</span>
                    ${best ? `<span class="badge ${passed ? 'badge-green' : 'badge-amber'}">${passed ? '✓ Đạt' : 'Cần ôn'}: ${best.percentage}%</span>` : '<span class="badge">Chưa làm</span>'}
                  </div>
                  <h4 class="card-title mt-2">${esc(t.title)}</h4>
                  <p class="text-sm text-muted mt-1">${esc(t.description)}</p>
                </div>
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <span class="text-xs text-tertiary">${t.questions.length} câu · ${t.timeLimitMins} phút</span>
                  <button type="button" class="btn btn-sm" data-start-test="${esc(t.id)}" data-start-mode="practice">${best ? 'Luyện lại' : 'Luyện tập'}</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    }

    function paintList() {
      window.LexiApp.components.quizEngine.cleanup();
      const state = store.getState();
      const placement = window.LexiApp.PLACEMENT_TEST;
      const placementBest = store.getBestTestScore(placement.id);
      const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
      const bank = window.LexiApp.EXAM_BANK || { ieltsMocks: [], toeicMocks: [] };
      const toeic = getFullToeic();
      const ielts = getFullIelts();
      const history = state.testHistory || [];

      let tabBody = '';
      if (activeTab === 'toeic') {
        const bestFull = store.getBestTestScore('toeic-full-200');
        const bestL = store.getBestTestScore('toeic-full-listening');
        const bestR = store.getBestTestScore('toeic-full-reading');
        const partCounts = [1, 2, 3, 4, 5, 6, 7].map((p) => ({
          p,
          cnt: toeic.all.filter((q) => q.part === p).length,
          label: ['', 'Mô tả hình ảnh', 'Hỏi – Đáp ngắn', 'Hội thoại', 'Bài nói ngắn', 'Điền câu ngữ pháp', 'Điền đoạn văn', 'Đọc hiểu đơn/kép/3'][p]
        }));

        tabBody = `
          <section class="card card-accent flex-col gap-4">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div style="max-width:680px;">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-blue">Luyện toàn bộ câu hỏi</span>
                  <span class="badge badge-green">Thang điểm /990</span>
                  ${bestFull ? `<span class="badge badge-amber">Cao nhất: ${esc(bestFull.scoreLabel || `${bestFull.percentage}%`)}</span>` : ''}
                </div>
                <h3 class="section-heading mt-2" style="font-size:1.35rem;">Đề thi TOEIC Listening &amp; Reading Full — ${toeic.all.length} câu · 120 phút</h3>
                <p class="text-sm text-muted mt-1">Listening ${toeic.listening.length} câu (Part 1–4 · 45 phút) + Reading ${toeic.reading.length} câu (Part 5–7 · 75 phút). Có bảng chuyển câu 1–200, trình nghe TTS từng câu, xem đoạn văn song song và tự lưu làm tiếp.</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-primary btn-lg" data-room="toeic">⏱ Thi thử 120 phút</button>
                <button type="button" class="btn" data-start-test="toeic-full-200" data-start-mode="practice">Luyện tập (giải thích ngay)</button>
              </div>
            </div>
          </section>

          <div class="grid-2 mt-4">
            <article class="card flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="badge badge-blue">Listening · /495</span>
                  ${bestL ? `<span class="badge badge-green">${esc(bestL.scoreLabel || `${bestL.percentage}%`)}</span>` : ''}
                </div>
                <h4 class="card-title mt-2">TOEIC Full Listening (${toeic.listening.length} câu · 45 phút)</h4>
                <p class="text-sm text-muted mt-1">Part 1 (6) · Part 2 (25) · Part 3 (39) · Part 4 (30). Tích hợp Audio TTS và Transcript ẩn/hiện.</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" data-start-test="toeic-full-listening" data-start-mode="exam">Thi 45 phút</button>
                <button type="button" class="btn btn-sm" data-start-test="toeic-full-listening" data-start-mode="practice">Luyện tập</button>
              </div>
            </article>

            <article class="card flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="badge badge-blue">Reading · /495</span>
                  ${bestR ? `<span class="badge badge-green">${esc(bestR.scoreLabel || `${bestR.percentage}%`)}</span>` : ''}
                </div>
                <h4 class="card-title mt-2">TOEIC Full Reading (${toeic.reading.length} câu · 75 phút)</h4>
                <p class="text-sm text-muted mt-1">Part 5 (30) · Part 6 (16) · Part 7 (54 — đơn, kép &amp; 3 văn bản song song).</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" data-start-test="toeic-full-reading" data-start-mode="exam">Thi 75 phút</button>
                <button type="button" class="btn btn-sm" data-start-test="toeic-full-reading" data-start-mode="practice">Luyện tập</button>
              </div>
            </article>
          </div>

          <section class="card mt-4 flex-col gap-3">
            <h3 class="card-title">Luyện tách từng Part (1 → 7)</h3>
            <div class="part-pill-grid">
              ${partCounts.map(({ p, cnt, label }) => `
                <button type="button" class="skill-tile" data-start-test="toeic-part-${p}" data-start-mode="practice">
                  <div class="flex items-center justify-between w-full">
                    <strong class="text-sm">Part ${p}</strong>
                    <span class="badge ${p <= 4 ? 'badge-blue' : 'badge-green'}">${cnt} câu</span>
                  </div>
                  <span class="text-xs text-muted mt-1">${esc(label)}</span>
                </button>
              `).join('')}
            </div>
          </section>

          <section class="card card-accent mt-4 flex-col gap-3">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-amber">BÀI BỔ TRỢ · SET 2</span>
                  <span class="badge badge-blue">70 câu mới hoàn toàn</span>
                </div>
                <h4 class="card-title mt-2">Đề TOEIC Set 2 — Reading Chuyên sâu (Part 5: 30 · Part 6: 16 · Part 7: 24)</h4>
                <p class="text-sm text-muted mt-1">Chủ đề mới: Chuyển kho, Hội nghị FinTech, Bảo trì Cloud, Kiểm tra QA, Coworking, Hợp đồng Web &amp; Ngân sách đào tạo.</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" data-start-test="toeic-set2-reading" data-start-mode="exam">Thi 55 phút</button>
                <button type="button" class="btn btn-sm" data-start-test="toeic-set2-reading" data-start-mode="practice">Luyện tập</button>
              </div>
            </div>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn btn-sm btn-ghost" data-start-test="toeic-set2-p5" data-start-mode="practice">Set 2 · Part 5 (30 câu)</button>
              <button type="button" class="btn btn-sm btn-ghost" data-start-test="toeic-set2-p6" data-start-mode="practice">Set 2 · Part 6 (16 câu)</button>
              <button type="button" class="btn btn-sm btn-ghost" data-start-test="toeic-set2-p7" data-start-mode="practice">Set 2 · Part 7 (24 câu)</button>
            </div>
          </section>

          <section class="mt-4 flex-col gap-3">
            <h3 class="card-title">Bài luyện nhanh chuyên sâu Part 5–7</h3>
            ${renderMiniCards(bank.toeicMocks || [], 'badge-blue')}
          </section>
        `;
      } else if (activeTab === 'path') {
        const bandExams = window.LexiApp.BAND_EXAMS || [];
        const totalBandQ = bandExams.reduce((sum, bx) => sum + ((bx.questions && bx.questions.length) || 0), 0);
        const allSeries = window.LexiApp.bandSeries || [];
        const allPaths = window.LexiApp.paths || [];
        const filteredExams = bandExams.filter((bx) => matchesBandFilter('tier', bx.id));
        const filteredSeries = allSeries.filter((u) => matchesBandFilter('series', u.band));
        const filterOptions = [
          ['all', 'Tất cả'],
          ['low', '3.5–5.0'],
          ['mid', '5.5–6.5'],
          ['high', '7.0–7.5'],
          ['top', '8.0–9.0']
        ];
        const filterBarHtml = pathSubTab !== 'paths' ? `
          <div class="sub-filter-bar" role="group" aria-label="Lọc theo mức band">
            <span class="text-xs text-muted font-semibold">Lọc mức Band:</span>
            ${filterOptions.map(([key, label]) => `
              <button type="button" class="filter-pill ${bandFilter === key ? 'active' : ''}" data-band-filter="${key}" aria-pressed="${bandFilter === key}">${label}</button>
            `).join('')}
          </div>
        ` : '';

        let subBody = '';
        if (pathSubTab === 'tiers') {
          subBody = `
            <p class="text-sm text-muted">Mỗi bộ đề chuẩn gồm 30–40 câu chia rõ Nghe, Ngữ pháp/Từ vựng và Đọc hiểu kèm giải thích cả 4 phương án.</p>
            ${filteredExams.length ? `
              <div class="band-tier-grid">
                ${filteredExams.map((bx) => {
                  const best = store.getBestTestScore(bx.id);
                  const lCnt = bx.questions.filter((q) => q.category === 'listening').length;
                  const gCnt = bx.questions.filter((q) => q.category === 'grammar' || q.category === 'vocab').length;
                  const rCnt = bx.questions.filter((q) => q.category === 'reading').length;
                  return `
                    <article class="card band-tier-card ${esc(bx.tierClass)} flex-col justify-between gap-3">
                      <div class="flex-col gap-2">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                          <span class="badge badge-blue">${esc(bx.bandLabel)} · ${esc(bx.cefr)}</span>
                          ${best ? `<span class="badge ${best.percentage >= bx.passScore ? 'badge-green' : 'badge-amber'}">Cao nhất: ${best.percentage}%</span>` : '<span class="badge">Chưa làm</span>'}
                        </div>
                        <h4 class="card-title">${esc(bx.title)}</h4>
                        <p class="text-xs text-muted">${esc(bx.description)}</p>
                        <div class="band-breakdown">
                          <div><strong>${lCnt}</strong><div class="text-xs text-muted">Nghe</div></div>
                          <div><strong>${gCnt}</strong><div class="text-xs text-muted">Ngữ pháp/Từ</div></div>
                          <div><strong>${rCnt}</strong><div class="text-xs text-muted">Đọc hiểu</div></div>
                        </div>
                      </div>
                      <div class="flex-col gap-2">
                        <div class="flex gap-2 flex-wrap">
                          <button type="button" class="btn btn-sm btn-primary" data-start-test="${esc(bx.id)}" data-start-mode="exam">Ôn có hẹn giờ (${bx.timeLimitMins}p)</button>
                          <button type="button" class="btn btn-sm" data-start-test="${esc(bx.id)}" data-start-mode="practice">Luyện tập</button>
                        </div>
                        <div class="flex gap-1 flex-wrap">
                          <button type="button" class="btn btn-sm btn-ghost" data-start-test="${esc(bx.id)}-listening" data-start-mode="practice">Nghe (${lCnt})</button>
                          <button type="button" class="btn btn-sm btn-ghost" data-start-test="${esc(bx.id)}-grammar" data-start-mode="practice">Ngữ pháp (${gCnt})</button>
                          <button type="button" class="btn btn-sm btn-ghost" data-start-test="${esc(bx.id)}-reading" data-start-mode="practice">Đọc (${rCnt})</button>
                        </div>
                      </div>
                    </article>
                  `;
                }).join('')}
              </div>
            ` : '<div class="empty-state"><p class="text-sm text-muted">Không có bộ đề chuẩn khớp bộ lọc này.</p></div>'}
          `;
        } else if (pathSubTab === 'series') {
          subBody = `
            <p class="text-sm text-muted">Mỗi chủ đề gồm 40 cụm từ, một bài hiểu nghĩa 20 câu và một bài tổng hợp 40 câu (giọng đọc tổng hợp).</p>
            ${filteredSeries.length ? `
              <div class="series-grid">
                ${filteredSeries.map(u=>{
                  const base='series-'+u.band.replace('.','')+'-';
                  const best=kind=>store.getBestTestScore(base+kind);
                  return `<article class="card">
                    <div class="flex items-center justify-between gap-2 flex-wrap"><span class="badge badge-blue">Mục tiêu ${u.band}</span>
                    <button class="btn btn-sm btn-ghost" data-series-words="${u.band}">Học 40 cụm từ</button></div>
                    <h4 class="card-title">${u.topic}</h4>
                    <p class="text-xs text-muted">${['vocab','mixed'].map((kind,i)=>(i?'Tổng hợp':'Từ vựng')+' · '+(best(kind)?best(kind).percentage+'%':'Chưa làm')).join(' &nbsp; / &nbsp; ')}</p>
                    <div class="flex flex-wrap gap-2">
                      <button class="btn btn-sm" data-start-test="${base}vocab">Từ vựng · 20 câu</button>
                      <button class="btn btn-sm" data-start-test="${base}mixed" data-start-mode="practice">Luyện · 40 câu</button>
                      <button class="btn btn-sm btn-primary" data-start-test="${base}mixed" data-start-mode="exam">Ôn · 40 phút</button>
                    </div>
                  </article>`;
                }).join('')}
              </div>
            ` : '<div class="empty-state"><p class="text-sm text-muted">Không có chủ đề khớp bộ lọc band này.</p></div>'}
          `;
        } else {
          subBody = `
            <section class="study-banner">
              <small>IELTS ACADEMIC</small>
              <h3>Chọn điểm bắt đầu</h3>
              <p>50 câu ngữ pháp, đọc và nghe trong 45 phút. Kết quả giúp chọn bài ôn, không quy đổi điểm IELTS.</p>
              <button class="btn" data-start-test="test-placement" data-start-mode="exam">Kiểm tra đầu vào</button>
            </section>
            <p class="text-sm text-muted">Mỗi bài 20 câu. Các mốc band là mục tiêu học. Khi đạt 16/20 cả ba bài, hãy thử chặng tiếp theo.</p>
            <div class="path-list">${allPaths.map((p,i)=>`
              <article class="card">
                <div><span class="badge badge-blue">Mục tiêu ${p.range}</span>
                ${state.profile.suggestedStage===i+1?'<span class="badge badge-green">Gợi ý cho bạn</span>':''}
                <h3 class="card-title mt-2">${p.name}</h3></div>
                <div class="flex flex-wrap gap-2">
                <button class="btn btn-sm" data-words="${i+1}">Học cụm từ</button>
                ${[...p.tests,p.practice].map((_,n)=>{
                  const id='path-'+(i+1)+'-'+n,best=store.getBestTestScore(id);
                  return '<button class="btn btn-sm btn-primary" data-start-test="'+id+'">'+['Hiểu nghĩa','Điền cụm từ','Nghe và Đọc'][n]+(best?' · '+best.percentage+'%':'')+'</button>';
                }).join('')}
                </div>
              </article>`).join('')}</div>
          `;
        }

        tabBody = `
          <div class="flex-col gap-4">
            <div class="sub-tab-row" role="tablist" aria-label="Phân loại đề theo band">
              <button type="button" role="tab" class="sub-tab-btn ${pathSubTab === 'tiers' ? 'active' : ''}" data-path-sub="tiers" aria-selected="${pathSubTab === 'tiers'}">Bộ đề chuẩn Band 4.0–9.0 (${bandExams.length} đề · ${totalBandQ} câu)</button>
              <button type="button" role="tab" class="sub-tab-btn ${pathSubTab === 'series' ? 'active' : ''}" data-path-sub="series" aria-selected="${pathSubTab === 'series'}">Chủ đề 3.5 → 8.0 (${allSeries.length} bộ)</button>
              <button type="button" role="tab" class="sub-tab-btn ${pathSubTab === 'paths' ? 'active' : ''}" data-path-sub="paths" aria-selected="${pathSubTab === 'paths'}">Chặng Nghe–Đọc cơ bản (${allPaths.length} chặng)</button>
            </div>
            ${filterBarHtml}
            ${subBody}
          </div>
        `;
      } else if (activeTab === 'ielts') {
        const bestFull = store.getBestTestScore('ielts-full-80');
        const bestL = store.getBestTestScore('ielts-full-listening');
        const bestR = store.getBestTestScore('ielts-full-reading');
        tabBody = `
          <div class="card path-callout"><strong>35 bài luyện theo band · Từ mất gốc đến mục tiêu 8.0</strong><button class="btn btn-primary" data-ttab="path">Luyện theo band</button></div>
          <section class="study-banner">
            <small>IELTS ACADEMIC &nbsp; / &nbsp; BRITISH COUNCIL</small>
            <h3>Đề mẫu chính thức</h3>
            <p>Mở trang British Council trong thẻ mới để làm bài trực tuyến. Chọn Sample test trên trang Nghe hoặc Đọc.</p>
            <div class="study-links">
              <a target="_blank" rel="noopener noreferrer" href="https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening">Listening ↗</a><a target="_blank" rel="noopener noreferrer" href="https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/reading">Reading ↗</a><a target="_blank" rel="noopener noreferrer" href="https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/writing">Writing ↗</a><a target="_blank" rel="noopener noreferrer" href="https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/speaking">Speaking ↗</a>
            </div>
          </section>
          <h3 class="card-title mt-4">Luyện trắc nghiệm · 2 bộ câu hỏi tự soạn</h3>
          <p class="text-sm text-muted mt-1" style="margin-bottom:16px">Bài trắc nghiệm dùng giọng đọc tổng hợp. Band quy đổi chỉ mang tính tham khảo.</p>
          <section class="card card-accent flex-col gap-4">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div style="max-width:680px;">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-green">Luyện trắc nghiệm</span>
                  <span class="badge badge-amber">Quy đổi Band 0–9.0</span>
                  ${bestFull ? `<span class="badge badge-blue">Cao nhất: ${esc(bestFull.scoreLabel || `${bestFull.percentage}%`)}</span>` : ''}
                </div>
                <h3 class="section-heading mt-2" style="font-size:1.35rem;">Đề 1 · Listening &amp; Reading — ${ielts.all.length} câu · 90 phút</h3>
                <p class="text-sm text-muted mt-1">Listening ${ielts.listening.length} câu (4 Sections · 30 phút) + Reading ${ielts.reading.length} câu (3 bài đọc dài [A]–[F] · 60 phút). Hiển thị song song văn bản – câu hỏi, tự lưu làm tiếp &amp; giải thích đủ 4 phương án.</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-primary btn-lg" data-room="ielts">Mở đề 4 kỹ năng</button>
                <button type="button" class="btn" data-start-test="ielts-full-80" data-start-mode="practice">Luyện tập (giải thích ngay)</button>
              </div>
            </div>
          </section>

          <div class="grid-2 mt-4">
            <article class="card flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="badge badge-green">Listening · 30 phút</span>
                  ${bestL ? `<span class="badge badge-blue">${esc(bestL.scoreLabel || `${bestL.percentage}%`)}</span>` : ''}
                </div>
                <h4 class="card-title mt-2">IELTS Listening Full (${ielts.listening.length} câu)</h4>
                <p class="text-sm text-muted mt-1">Đầy đủ 4 Sections (10 câu/section) từ hội thoại ký túc xá đến bài giảng đại học Band 8.5.</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" data-start-test="ielts-full-listening" data-start-mode="exam">Thi 30 phút</button>
                <button type="button" class="btn btn-sm" data-start-test="ielts-full-listening" data-start-mode="practice">Luyện tập</button>
              </div>
              <div class="flex gap-2 flex-wrap mt-1">
                ${[1, 2, 3, 4].map((s) => `<button type="button" class="btn btn-sm btn-ghost" data-start-test="ielts-l-sec-${s}" data-start-mode="practice">Section ${s} (10)</button>`).join('')}
              </div>
            </article>

            <article class="card flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="badge badge-green">Reading · 60 phút</span>
                  ${bestR ? `<span class="badge badge-blue">${esc(bestR.scoreLabel || `${bestR.percentage}%`)}</span>` : ''}
                </div>
                <h4 class="card-title mt-2">IELTS Academic Reading Full (${ielts.reading.length} câu)</h4>
                <p class="text-sm text-muted mt-1">3 bài đọc 6 đoạn [A]–[F]: Tàu điện đô thị (13q) · Giảm tải nhận thức (13q) · Định luật Goodhart (14q).</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" data-start-test="ielts-full-reading" data-start-mode="exam">Thi 60 phút</button>
                <button type="button" class="btn btn-sm" data-start-test="ielts-full-reading" data-start-mode="practice">Luyện tập</button>
              </div>
              <div class="flex gap-2 flex-wrap mt-1">
                ${[1, 2, 3].map((p) => `<button type="button" class="btn btn-sm btn-ghost" data-start-test="ielts-r-pas-${p}" data-start-mode="practice">Passage ${p} (${p === 3 ? 14 : 13})</button>`).join('')}
              </div>
            </article>
          </div>

          <section class="card mt-4 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h4 class="card-title">Luyện nốt 2 kỹ năng IELTS Writing &amp; Speaking</h4>
              <p class="text-xs text-muted">12 đề Writing Task 1–2 kèm bài mẫu Band 8.0+ &amp; bộ chấm tiêu chí, 12 đề Speaking Part 1–3 kèm ghi âm.</p>
            </div>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn btn-sm btn-primary" data-ttab="sim">⏱ Thi thử 4 kỹ năng (Sim)</button>
              <button type="button" class="btn btn-sm" id="jump-writing">✍ Mở Writing</button>
              <button type="button" class="btn btn-sm" id="jump-speaking">🎙 Mở Speaking</button>
            </div>
          </section>

          <section class="card card-accent mt-4 flex-col gap-3">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-amber">ĐỀ 2 · IELTS ACADEMIC</span>
                  <span class="badge badge-green">40 nghe + 40 đọc</span>
                </div>
                <h4 class="card-title mt-2">Đề IELTS Academic Set 2 — L+R (80 câu · 90 phút)</h4>
                <p class="text-sm text-muted mt-1">4 phần nghe · 3 bài đọc · Có giải thích bằng tiếng Việt.</p>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" data-room="ielts">Mở đề 4 kỹ năng</button>
                <button type="button" class="btn btn-sm" data-start-test="ielts-set2-80" data-start-mode="practice">Luyện tập</button>
              </div>
            </div>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn btn-sm btn-ghost" data-start-test="ielts-set2-l40" data-start-mode="exam">Listening Set 2 (40 câu · 30p)</button>
              <button type="button" class="btn btn-sm btn-ghost" data-start-test="ielts-set2-r40" data-start-mode="exam">Reading Set 2 (40 câu · 60p)</button>
            </div>
            <div class="study-links">
              <button type="button" class="btn btn-sm" data-start-mode="practice" data-start-test="ielts-set2-l1">Part 1 · 10 câu</button><button type="button" class="btn btn-sm" data-start-mode="practice" data-start-test="ielts-set2-l2">Part 2 · 10 câu</button><button type="button" class="btn btn-sm" data-start-mode="practice" data-start-test="ielts-set2-l3">Part 3 · 10 câu</button><button type="button" class="btn btn-sm" data-start-mode="practice" data-start-test="ielts-set2-l4">Part 4 · 10 câu</button><button type="button" class="btn btn-sm" data-start-mode="practice" data-start-test="ielts-set2-r1">Passage 1 · 13 câu</button><button type="button" class="btn btn-sm" data-start-mode="practice" data-start-test="ielts-set2-r2">Passage 2 · 13 câu</button><button type="button" class="btn btn-sm" data-start-mode="practice" data-start-test="ielts-set2-r3">Passage 3 · 14 câu</button>
            </div>
          </section>

          <section class="mt-4 flex-col gap-3">
            <h3 class="card-title">Bài luyện nhanh chuyên sâu IELTS</h3>
            ${renderMiniCards(bank.ieltsMocks || [], 'badge-green')}
          </section>
        `;
      } else if (activeTab === 'sim') {
        window.LexiApp.components.ieltsSim.mount(container, () => { activeTab = 'ielts'; paintList(); });
        return;
      } else if (activeTab === 'stage') {
        tabBody = `
          <section class="card card-accent flex items-center justify-between flex-wrap gap-4">
            <div style="max-width:640px;">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge badge-amber">Đề xuất bắt đầu</span>
                ${placementBest ? `<span class="badge badge-green">Cao nhất: ${placementBest.percentage}%</span>` : ''}
                ${state.profile.suggestedStage ? `<span class="badge badge-blue">Gợi ý chặng ${state.profile.suggestedStage}</span>` : ""}
              </div>
              <h3 class="section-heading mt-2" style="font-size:1.28rem;">${esc(placement.title)}</h3>
              <p class="text-sm text-muted mt-1">${esc(placement.description)}</p>
              <div class="text-xs text-tertiary mt-2">50 câu · ${placement.timeLimitMins} phút · Không quy đổi band</div>
            </div>
            <button type="button" class="btn btn-primary btn-lg" data-start-test="test-placement" data-start-mode="exam">${placementBest ? 'Làm lại đầu vào' : 'Bắt đầu ngay →'}</button>
          </section>

          <div class="grid-2 mt-4">
            ${stages.map((s) => {
              const t = s.checkpointTest;
              const best = store.getBestTestScore(t.id);
              const passed = best && best.percentage >= t.passScore;
              return `
                <article class="card flex-col justify-between gap-3 ${passed ? 'card-accent' : ''}">
                  <div>
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <span class="stage-index">${esc(s.code)} · ${esc(s.bandRange)}</span>
                      ${best ? `<span class="badge ${passed ? 'badge-green' : 'badge-amber'}">${passed ? '✓ Đạt' : 'Chưa đạt'}: ${best.percentage}%</span>` : '<span class="badge">Chưa làm</span>'}
                    </div>
                    <h4 class="card-title mt-2">${esc(t.title)}</h4>
                    <p class="text-sm text-muted mt-1">${esc(t.description)}</p>
                  </div>
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <span class="text-xs text-tertiary">${t.questions.length} câu · ${t.timeLimitMins} phút · Đạt ≥ ${t.passScore}%</span>
                    <button type="button" class="btn btn-sm ${passed ? '' : 'btn-primary'}" data-start-test="${esc(t.id)}" data-start-mode="practice">${best ? 'Thi lại' : 'Bắt đầu test'}</button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        `;
      } else if (activeTab === 'history') {
        tabBody = `
          <section class="flex-col gap-3">
            <h3 class="card-title">Lịch sử bài thi (${history.length} lượt)</h3>
            ${history.length === 0 ? `<div class="empty-state"><p class="text-muted text-sm">Chưa có lượt thi nào. Hãy bắt đầu đề TOEIC Full 200 câu hoặc IELTS Academic Full 80 câu!</p></div>` : `
              <div class="table-wrap card" style="padding:0;">
                <table>
                  <thead><tr><th>Bài thi</th><th>Đúng</th><th>Quy đổi</th><th>Ngày làm</th><th></th></tr></thead>
                  <tbody>
                    ${history.slice(0, 25).map((h, i) => `
                      <tr>
                        <td class="font-semibold">${esc(h.testTitle)}</td>
                        <td class="mono">${h.score}/${h.total} (${h.percentage}%)</td>
                        <td><span class="badge ${h.percentage >= 70 ? 'badge-green' : 'badge-amber'}">${esc(h.testId==='test-placement'?'Bài cũ · '+h.percentage+'%':h.scoreLabel || (h.bandAwarded ? `Band ${h.bandAwarded.toFixed(1)}` : (h.percentage >= 70 ? 'Đạt' : 'Cần ôn')))}</span></td>
                        <td class="text-xs text-muted">${new Date(h.date).toLocaleString('vi-VN')}</td>
                        <td><button type="button" class="btn btn-sm btn-ghost" data-review-idx="${i}">Xem lại</button></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </section>
        `;
      }

      container.innerHTML = `
        <div class="flex-col gap-5">
          <section class="study-banner">
            <small>LUYỆN TỪNG DẠNG</small>
            <h2>Bài tập bổ trợ</h2>
            <p>Ôn từng kỹ năng hoặc làm bài theo chủ đề. Điểm bài ngắn chỉ dùng để theo dõi tiến độ học.</p>
            <button class="btn" type="button" id="fp-catalogue">Mở phòng thi đủ phần</button>
          </section>

          ${renderResumeBanner()}

          <div class="tabs" role="tablist" aria-label="Nhóm đề thi">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'path' ? 'active' : ''}" data-ttab="path">Luyện theo band</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'toeic' ? 'active' : ''}" data-ttab="toeic">Ôn từng phần TOEIC</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'ielts' ? 'active' : ''}" data-ttab="ielts">Ôn từng phần IELTS</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'stage' ? 'active' : ''}" data-ttab="stage">Đầu vào &amp; chặng học (${1 + stages.length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'history' ? 'active' : ''}" data-ttab="history">📊 Lịch sử bài thi (${history.length})</button>
          </div>

          <div>${tabBody}</div>
        </div>
      `;

      container.querySelectorAll('[data-room]').forEach(btn=>btn.onclick=()=>window.LexiApp.navigate('tests',{tab:btn.dataset.room}));
      container.querySelector('#fp-catalogue').onclick=()=>window.LexiApp.navigate('tests');
      container.querySelectorAll('[data-ttab]').forEach((b) => b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-ttab');
        if (activeTab === 'sim') {
          window.LexiApp.components.ieltsSim.mount(container, () => { activeTab = 'ielts'; paintList(); });
        } else {
          paintList();
        }
      }));
      container.querySelectorAll('[data-path-sub]').forEach((b) => b.addEventListener('click', () => {
        pathSubTab = b.getAttribute('data-path-sub');
        paintList();
      }));
      container.querySelectorAll('[data-band-filter]').forEach((b) => b.addEventListener('click', () => {
        bandFilter = b.getAttribute('data-band-filter');
        paintList();
      }));
      container.querySelectorAll('[data-series-words]').forEach(b=>b.onclick=()=>window.LexiApp.navigate('daily-vocab',{tab:'bank',series:b.dataset.seriesWords}));
      container.querySelectorAll('[data-words]').forEach(b=>b.onclick=()=>window.LexiApp.navigate('daily-vocab',{tab:'bank',path:b.dataset.words}));
      container.querySelectorAll('[data-start-test]').forEach((b) => b.addEventListener('click', () => launchTest(b.getAttribute('data-start-test'), b.getAttribute('data-start-mode'))));
      container.querySelectorAll('[data-resume-exam]').forEach((b) => b.addEventListener('click', () => launchTest(b.getAttribute('data-resume-exam'), 'exam')));
      container.querySelectorAll('[data-discard-exam]').forEach((b) => b.addEventListener('click', () => {
        store.clearExamProgress(b.getAttribute('data-discard-exam'));
        window.LexiApp.ui.toast('Đã xóa bản nháp bài thi.');
        paintList();
      }));
      container.querySelectorAll('[data-review-idx]').forEach((b) => b.addEventListener('click', () => {
        const item = history[Number(b.getAttribute('data-review-idx'))]; if (item) openHistoryModal(item);
      }));
      const jw = container.querySelector('#jump-writing');
      if (jw) jw.addEventListener('click', () => window.LexiApp.navigate('skills', { tab: 'writing' }));
      const js = container.querySelector('#jump-speaking');
      if (js) js.addEventListener('click', () => window.LexiApp.navigate('skills', { tab: 'speaking' }));
    }

    if (params && params.launchTestId) launchTest(params.launchTestId, params.mode);
    else if (window.LexiApp.paperRoom && window.LexiApp.fullPapers && activeTab!=='stage' && activeTab!=='exercises') {
      window.LexiApp.paperRoom.mount(container,activeTab,()=>{activeTab='path';paintList()});
    } else { if(activeTab==='exercises')activeTab='path'; paintList(); }
  }

  window.LexiApp.views.tests = { render, cleanup:()=>window.LexiApp.paperRoom?.cleanup() };
})();
