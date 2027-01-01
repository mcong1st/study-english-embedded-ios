window.LexiApp = window.LexiApp || {};
window.LexiApp.components = window.LexiApp.components || {};

(function () {
  const LETTERS = ['A', 'B', 'C', 'D'];

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let activeKeyHandler = null;
  let activeTimer = null;

  function cleanup() {
    if (activeKeyHandler) {
      document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    if (window.LexiApp.speech && window.LexiApp.speech.stop) {
      window.LexiApp.speech.stop();
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function ieltsRawToBand(raw, total) {
    const scaled40 = total === 40 ? raw : Math.round((raw / Math.max(1, total)) * 40);
    if (scaled40 >= 39) return 9.0;
    if (scaled40 >= 37) return 8.5;
    if (scaled40 >= 35) return 8.0;
    if (scaled40 >= 32) return 7.5;
    if (scaled40 >= 30) return 7.0;
    if (scaled40 >= 27) return 6.5;
    if (scaled40 >= 23) return 6.0;
    if (scaled40 >= 19) return 5.5;
    if (scaled40 >= 15) return 5.0;
    if (scaled40 >= 13) return 4.5;
    if (scaled40 >= 10) return 4.0;
    if (scaled40 >= 8) return 3.5;
    if (scaled40 >= 6) return 3.0;
    if (scaled40 >= 4) return 2.5;
    if (scaled40 >= 2) return 2.0;
    if (scaled40 >= 1) return 1.5;
    return 1.0;
  }

  function toeicSectionToScaled(raw, total) {
    const pct = raw / Math.max(1, total);
    // Realistic ETS-like curve (min 5, max 495 per section)
    const rawEst = Math.round(5 + Math.pow(pct, 1.08) * 490);
    return Math.min(495, Math.max(5, Math.round(rawEst / 5) * 5));
  }

  function computeScoreReport(examType, answers, questions) {
    const correct = answers.filter((a) => a.isCorrect).length;
    const total = questions.length;
    if (examType === 'toeic-full') {
      const lQs = answers.filter((a) => a.category === 'listening');
      const rQs = answers.filter((a) => a.category !== 'listening');
      const lRaw = lQs.filter((a) => a.isCorrect).length;
      const rRaw = rQs.filter((a) => a.isCorrect).length;
      const toeicL = toeicSectionToScaled(lRaw, lQs.length || 100);
      const toeicR = toeicSectionToScaled(rRaw, rQs.length || 100);
      const toeicTotal = toeicL + toeicR;
      return { label: `${toeicTotal} / 990`, sublabel: `Listening ${toeicL}/495 (${lRaw}/${lQs.length}) · Reading ${toeicR}/495 (${rRaw}/${rQs.length})`, toeicTotal, toeicL, toeicR };
    }
    if (examType === 'toeic-listening' || examType === 'toeic-reading') {
      const secScore = toeicSectionToScaled(correct, total);
      const secName = examType === 'toeic-listening' ? 'Listening' : 'Reading';
      return { label: `${secScore} / 495`, sublabel: `TOEIC ${secName}: đúng ${correct}/${total} câu`, toeicL: examType === 'toeic-listening' ? secScore : null, toeicR: examType === 'toeic-reading' ? secScore : null };
    }
    if (examType?.startsWith('ielts') && (total !== (examType==='ielts-full'?80:40) || answers.some(a=>a.chosenIndex==null))) {
      return {label:correct+'/'+total,sublabel:'Bài ngắn hoặc còn câu trống. Không quy đổi band.'};
    }
    if (examType === 'ielts-full') {
      const lQs = answers.filter((a) => a.category === 'listening');
      const rQs = answers.filter((a) => a.category !== 'listening');
      const lRaw = lQs.filter((a) => a.isCorrect).length;
      const rRaw = rQs.filter((a) => a.isCorrect).length;
      const ieltsL = ieltsRawToBand(lRaw, lQs.length || 40);
      const ieltsR = ieltsRawToBand(rRaw, rQs.length || 40);
      const avg = Math.round(((ieltsL + ieltsR) / 2) * 2) / 2;
      return { label: `TB Nghe và Đọc ≈ ${avg.toFixed(1)}`, sublabel: `Listening Band ${ieltsL.toFixed(1)} (${lRaw}/${lQs.length}) · Reading Band ${ieltsR.toFixed(1)} (${rRaw}/${rQs.length})`, ieltsBand: avg, ieltsL, ieltsR };
    }
    if (examType === 'ielts-listening' || examType === 'ielts-reading') {
      const b = ieltsRawToBand(correct, total);
      const secName = examType === 'ielts-listening' ? 'Listening' : 'Reading';
      return { label: `Band tham khảo ≈ ${b.toFixed(1)}`, sublabel: `IELTS ${secName}: đúng ${correct}/${total} câu`, ieltsBand: b };
    }
    return null;
  }

  function playQuestionAudio(q, rate) {
    const sp = window.LexiApp.speech;
    if (!sp) return;
    const raw = q.audioScript || q.audioPrompt || '';
    if (!raw) return;

    const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
    const hasSpeakers = lines.some((l) => /^(Man|Woman|Woman A|Woman B|Advisor|Student|Guide|Tutor|Emma|Liam|Lecturer):/i.test(l));
    if (hasSpeakers && typeof sp.speakDialogue === 'function') {
      const items = lines.map((line) => {
        const m = /^([^:]+):\s*(.*)$/.exec(line);
        const speaker = m ? m[1].toLowerCase() : '';
        const text = m ? m[2] : line;
        const pitch = /woman b|maya|emma|guide/.test(speaker) ? 1.12
          : /woman|advisor/.test(speaker) ? 1.06
          : /tutor|lecturer/.test(speaker) ? 0.92
          : 0.96;
        return { text, pitch };
      });
      sp.speakDialogue(items, { rate: rate || 0.95, pauseMs: 280 });
    } else {
      sp.speak(raw.replace(/\n+/g, '. '), undefined, rate || 0.95);
    }
  }

  function mount(container, config) {
    cleanup();
    const store = window.LexiApp.store;
    const questions = Array.isArray(config.questions) ? config.questions : [];
    const passScore = typeof config.passScore === 'number' ? config.passScore : 70;
    const mode = config.mode === 'exam' ? 'exam' : 'practice';
    const showNav = questions.length >= 12 || mode === 'exam';

    if (!questions.length) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Chưa có câu hỏi nào</h3>
          <p class="text-muted">Không tìm thấy câu hỏi cho bài tập này.</p>
          ${config.onExit ? '<button class="btn" id="quiz-empty-back" type="button">Quay lại</button>' : ''}
        </div>
      `;
      const btn = container.querySelector('#quiz-empty-back');
      if (btn) btn.addEventListener('click', config.onExit);
      return cleanup;
    }

    const res = config.resumeState || null;
    const qState = {
      index: (res && typeof res.index === 'number') ? Math.min(res.index, questions.length - 1) : 0,
      selected: (res && res.selected) ? { ...res.selected } : {},
      answeredPractice: {}, // locked answers in practice mode
      newlySavedMistakes: 0,
      masteredInRetry: 0,
      remainingSecs: (res && typeof res.remainingSecs === 'number') ? res.remainingSecs : (config.timeLimitMins ? config.timeLimitMins * 60 : null),
      flagged: (res && res.flagged) ? { ...res.flagged } : {},
      audioRate: 0.95,
      navOpen: mode === 'exam' ? (questions.length <= 80) : false,
      reviewFilter: 'wrong',
      finished: false,
      lastSaveTick: 0
    };

    function persistProgress() {
      if (mode !== 'exam' || !config.testId || qState.finished) return;
      store.saveExamProgress(config.testId, {
        index: qState.index,
        selected: qState.selected,
        flagged: qState.flagged,
        remainingSecs: qState.remainingSecs
      });
    }

    function countAnswered() {
      return questions.reduce((acc, q, i) => acc + (qState.selected[i] !== undefined && qState.selected[i] !== null ? 1 : 0), 0);
    }

    function selectOption(chosenIndex) {
      if (qState.finished) return;
      const idx = qState.index;
      const q = questions[idx];

      if (mode === 'practice') {
        if (qState.answeredPractice[idx] !== undefined) return;
        qState.answeredPractice[idx] = chosenIndex;
        qState.selected[idx] = chosenIndex;
        const isCorrect = chosenIndex === q.correctIndex;
        if (!isCorrect) {
          store.recordMistake(q, chosenIndex, {
            sourceLabel: config.sourceLabel || config.title || 'Luyện tập',
            stageId: q.stageLevel || config.stageId || 1,
            chapterId: config.chapterId || null
          });
          qState.newlySavedMistakes += 1;
        } else if (config.isRetryMode) {
          store.markMistakeStatus(q.id, 'mastered');
          qState.masteredInRetry += 1;
        }
        renderQuestion();
      } else {
        // Real Exam Mode: allow changing choice anytime before submit
        qState.selected[idx] = chosenIndex;
        persistProgress();
        renderQuestion();
      }
    }

    function jumpTo(targetIdx) {
      if (qState.finished) return;
      const clamped = Math.max(0, Math.min(questions.length - 1, targetIdx));
      if (clamped === qState.index) return;
      if (window.LexiApp.speech && window.LexiApp.speech.stop) window.LexiApp.speech.stop();
      qState.index = clamped;
      persistProgress();
      renderQuestion();
    }

    function finishQuiz() {
      if (qState.finished) return;
      qState.finished = true;
      cleanup();

      const answers = questions.map((q, idx) => {
        const chosenIndex = (qState.selected[idx] !== undefined && qState.selected[idx] !== null) ? qState.selected[idx] : null;
        const isCorrect = chosenIndex === q.correctIndex;
        if (mode === 'exam' && chosenIndex !== null && !isCorrect) {
          store.recordMistake(q, chosenIndex, {
            sourceLabel: config.sourceLabel || config.title || 'Đề thi',
            stageId: q.stageLevel || config.stageId || 1,
            chapterId: config.chapterId || null
          });
          qState.newlySavedMistakes += 1;
        } else if (mode === 'exam' && config.isRetryMode && isCorrect) {
          store.markMistakeStatus(q.id, 'mastered');
          qState.masteredInRetry += 1;
        }
        return {
          questionId: q.id,
          prompt: q.prompt,
          options: q.options,
          chosenIndex,
          correctIndex: q.correctIndex,
          isCorrect,
          optionExplanations: q.optionExplanations,
          ruleSummary: q.ruleSummary || '',
          ieltsTip: q.ieltsTip || '',
          category: q.category || 'grammar',
          topic: q.topic || ''
        };
      });

      const score = answers.filter((a) => a.isCorrect).length;
      const total = questions.length;
      const percentage = Math.round((score / total) * 100);
      const scoreReport = computeScoreReport(config.examType, answers, questions);

      const summary = {
        score, total, percentage,
        passed: percentage >= passScore,
        scoreReport,
        answers,
        newlySavedMistakes: qState.newlySavedMistakes,
        masteredInRetry: qState.masteredInRetry
      };

      if (typeof config.onComplete === 'function') config.onComplete(summary);
      qState.reviewFilter = answers.some((a) => !a.isCorrect) ? 'wrong' : 'all';
      renderSummary(summary);
    }

    function startTimer() {
      if (qState.remainingSecs === null) return;
      activeTimer = setInterval(() => {
        if (qState.finished) { clearInterval(activeTimer); return; }
        qState.remainingSecs -= 1;
        qState.lastSaveTick += 1;
        const timerEl = container.querySelector('#quiz-timer-value');
        if (timerEl) {
          timerEl.textContent = formatTime(qState.remainingSecs);
          if (qState.remainingSecs <= 180) timerEl.classList.add('text-error');
        }
        if (mode === 'exam' && qState.lastSaveTick >= 10) {
          qState.lastSaveTick = 0;
          persistProgress();
        }
        if (qState.remainingSecs <= 0) {
          clearInterval(activeTimer);
          finishQuiz();
        }
      }, 1000);
    }

    function bindKeys() {
      if (activeKeyHandler) document.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = (e) => {
        const tag = (e.target && e.target.tagName) || '';
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
        if (qState.finished) return;

        const q = questions[qState.index];
        if (['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx >= 0 && idx < q.options.length) {
            if (mode === 'practice' && qState.answeredPractice[qState.index] !== undefined) return;
            e.preventDefault();
            selectOption(idx);
          }
        } else if (e.key === 'Enter') {
          if (mode === 'practice' && qState.answeredPractice[qState.index] !== undefined) {
            e.preventDefault();
            if (qState.index < questions.length - 1) jumpTo(qState.index + 1);
            else finishQuiz();
          }
        } else if (e.key === 'ArrowRight' && (mode === 'exam' || qState.answeredPractice[qState.index] !== undefined)) {
          if (qState.index < questions.length - 1) { e.preventDefault(); jumpTo(qState.index + 1); }
        } else if (e.key === 'ArrowLeft' && qState.index > 0) {
          e.preventDefault();
          jumpTo(qState.index - 1);
        }
      };
      document.addEventListener('keydown', activeKeyHandler);
    }

    function renderFeedback(q, chosenIndex) {
      const isCorrect = chosenIndex === q.correctIndex;
      const chosenLetter = LETTERS[chosenIndex];
      const correctLetter = LETTERS[q.correctIndex];
      const wrongExp = (q.optionExplanations && q.optionExplanations[chosenIndex]) || 'Đáp án này chưa chính xác trong ngữ cảnh của câu.';
      const correctExp = (q.optionExplanations && q.optionExplanations[q.correctIndex]) || 'Đây là lựa chọn chính xác nhất.';

      if (!isCorrect) {
        return `
          <section class="feedback-panel wrong" role="alert" aria-live="polite">
            <div class="feedback-title text-error">
              <span>✕ Chưa chính xác</span>
              <span class="badge badge-red">Đã lưu vào Sổ tay lỗi sai</span>
            </div>
            <div class="feedback-block wrong-box">
              <div class="font-bold text-error mb-1">Tại sao đáp án bạn chọn (${chosenLetter}) lại sai:</div>
              <div><strong>${escapeHtml(q.options[chosenIndex])}</strong> — ${escapeHtml(wrongExp)}</div>
            </div>
            <div class="feedback-block correct-box">
              <div class="font-bold text-success mb-1">Đáp án đúng là (${correctLetter}) — Giải thích chi tiết:</div>
              <div><strong>${escapeHtml(q.options[q.correctIndex])}</strong> — ${escapeHtml(correctExp)}</div>
              ${q.ruleSummary ? `<div class="mt-2 text-sm"><strong>Quy tắc cốt lõi:</strong> ${escapeHtml(q.ruleSummary)}</div>` : ''}
            </div>
            ${q.ieltsTip ? `<div class="feedback-block tip-box"><strong>Mẹo làm bài:</strong> ${escapeHtml(q.ieltsTip)}</div>` : ''}
          </section>
        `;
      }

      const otherOptionsHtml = q.options.map((opt, idx) => {
        if (idx === q.correctIndex) return '';
        const exp = (q.optionExplanations && q.optionExplanations[idx]) || 'Không phù hợp.';
        return `<div class="distractor-item"><strong>${LETTERS[idx]}. ${escapeHtml(opt)}:</strong> ${escapeHtml(exp)}</div>`;
      }).join('');

      return `
        <section class="feedback-panel correct" role="status" aria-live="polite">
          <div class="feedback-title text-success">
            <span>✓ Chính xác!</span>
            ${config.isRetryMode ? '<span class="badge badge-green">Đã chuyển sang Đã khắc phục</span>' : ''}
          </div>
          <div class="feedback-block correct-box">
            <div class="font-bold text-success mb-1">Giải thích đáp án đúng (${correctLetter}):</div>
            <div><strong>${escapeHtml(q.options[q.correctIndex])}</strong> — ${escapeHtml(correctExp)}</div>
            ${q.ruleSummary ? `<div class="mt-2 text-sm"><strong>Quy tắc cốt lõi:</strong> ${escapeHtml(q.ruleSummary)}</div>` : ''}
          </div>
          ${q.ieltsTip ? `<div class="feedback-block tip-box"><strong>Mẹo làm bài:</strong> ${escapeHtml(q.ieltsTip)}</div>` : ''}
          <details class="distractor-details">
            <summary>Xem tại sao các đáp án khác sai</summary>
            <div class="distractor-list">${otherOptionsHtml}</div>
          </details>
        </section>
      `;
    }

    function renderAudioBar(q) {
      const text = q.audioScript || q.audioPrompt || '';
      if (!text) return '';
      const hiddenCue = q._hiddenText ? `\n\nCâu gốc: ${q._hiddenText}` : '';
      return `
        <div class="flex-col gap-2">
          <div class="audio-bar">
            <button type="button" class="btn btn-sm btn-primary" id="q-audio-play">▶ Nghe đoạn âm thanh</button>
            <button type="button" class="btn btn-sm" id="q-audio-stop">⏹ Dừng</button>
            <div class="flex gap-1" style="margin-left:auto;">
              ${[0.8, 0.95, 1.1].map((r) => `<button type="button" class="btn btn-sm ${qState.audioRate === r ? 'btn-amber' : 'btn-ghost'}" data-audio-rate="${r}">${r}x</button>`).join('')}
            </div>
          </div>
          <details class="distractor-details">
            <summary>${mode === 'exam' ? 'Hiện Transcript (lưu ý: chỉ mở khi cần luyện nghe đọc)' : 'Xem Transcript / Lời thoại gốc'}</summary>
            <div class="card card-muted text-sm" style="white-space:pre-wrap; margin-top:6px;">${escapeHtml(text + hiddenCue)}</div>
          </details>
        </div>
      `;
    }

    function renderQuestion() {
      const q = questions[qState.index];
      const chosen = qState.selected[qState.index];
      const locked = mode === 'practice' && qState.answeredPractice[qState.index] !== undefined;
      const answeredCount = countAnswered();
      const pct = Math.round((answeredCount / questions.length) * 100);
      const isLast = qState.index === questions.length - 1;
      const hasPassage = Boolean(q.passage);

      const optionsHtml = q.options.map((opt, idx) => {
        const classes = ['quiz-option'];
        if (locked) {
          if (idx === q.correctIndex) classes.push('is-correct');
          else if (idx === chosen) classes.push('is-wrong');
        } else if (chosen === idx) {
          classes.push('is-selected');
        }
        return `
          <button type="button" class="${classes.join(' ')}" data-option-index="${idx}" ${locked ? 'disabled' : ''}>
            <span class="quiz-option-letter">${LETTERS[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `;
      }).join('');

      const flaggedCount = Object.values(qState.flagged).filter(Boolean).length;
      const isCurFlagged = Boolean(qState.flagged[qState.index]);
      const navGridHtml = showNav ? `
        <div class="q-nav-panel">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <button type="button" class="btn btn-sm btn-ghost" id="q-nav-toggle">
              ${qState.navOpen ? '▾ Ẩn' : '▸ Mở'} bảng chuyển câu (${answeredCount}/${questions.length} đã chọn${flaggedCount ? ` · 🚩 ${flaggedCount}` : ''})
            </button>
            ${mode === 'exam' ? `<button type="button" class="btn btn-sm btn-amber" id="quiz-submit-top">Nộp bài &amp; Chấm điểm</button>` : ''}
          </div>
          ${qState.navOpen ? `
            <div class="q-nav-grid" role="navigation" aria-label="Danh sách câu hỏi">
              ${questions.map((item, i) => {
                const cls = ['q-nav-btn'];
                if (i === qState.index) cls.push('current');
                if (qState.flagged[i]) cls.push('flagged');
                if (mode === 'practice' && qState.answeredPractice[i] !== undefined) {
                  cls.push(qState.answeredPractice[i] === item.correctIndex ? 'is-correct' : 'is-wrong');
                } else if (qState.selected[i] !== undefined && qState.selected[i] !== null) {
                  cls.push('answered');
                }
                return `<button type="button" class="${cls.join(' ')}" data-jump-idx="${i}" title="${qState.flagged[i] ? 'Đã đánh dấu xem lại' : ''}">${i + 1}</button>`;
              }).join('')}
            </div>
          ` : ''}
        </div>
      ` : '';

      const questionCardInner = `
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="badge badge-green">Câu ${qState.index + 1} / ${questions.length}</span>
            <span class="badge">${mode === 'exam' ? 'Chế độ Thi thật' : 'Luyện tập'}</span>
            ${q.topic ? `<span class="badge badge-blue">${escapeHtml(q.topic)}</span>` : ''}
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            ${mode === 'exam' ? `<button type="button" class="btn btn-sm ${isCurFlagged ? 'btn-amber' : 'btn-ghost'}" id="q-flag-btn" title="Đánh dấu câu cần xem lại">${isCurFlagged ? '🚩 Đã đánh dấu' : '⚑ Đánh dấu'}</button>` : ''}
            <span class="text-xs text-tertiary">1–4 chọn · ←/→ chuyển câu</span>
          </div>
        </div>

        <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width: ${pct}%"></div>
        </div>

        ${renderAudioBar(q)}

        <div class="quiz-prompt" style="white-space:pre-wrap;">${escapeHtml(q.prompt)}</div>

        <div class="quiz-options">${optionsHtml}</div>

        ${locked ? renderFeedback(q, chosen) : ''}

        <div class="flex items-center justify-between flex-wrap gap-2 mt-2">
          <button type="button" class="btn btn-sm" id="quiz-prev-btn" ${qState.index === 0 ? 'disabled' : ''}>← Câu trước</button>
          <div class="flex gap-2 flex-wrap">
            ${mode === 'exam' ? `
              ${!isLast ? `<button type="button" class="btn btn-sm btn-primary" id="quiz-next-btn">Câu tiếp →</button>` : ''}
              <button type="button" class="btn btn-sm btn-amber" id="quiz-submit-btn">Nộp bài (${answeredCount}/${questions.length})</button>
            ` : `
              ${locked ? `<button type="button" class="btn btn-primary" id="quiz-next-btn">${isLast ? 'Xem kết quả tổng kết →' : 'Câu tiếp theo →'}</button>` : `<button type="button" class="btn btn-sm" id="quiz-skip-btn" ${isLast ? 'disabled' : ''}>Bỏ qua →</button>`}
            `}
          </div>
        </div>
      `;

      container.innerHTML = `
        <div class="quiz-shell ${hasPassage ? 'wide' : ''}">
          <div class="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 class="card-title">${escapeHtml(config.title || 'Bài luyện tập')}</h2>
              ${config.subtitle ? `<p class="text-sm text-muted">${escapeHtml(config.subtitle)}</p>` : ''}
            </div>
            <div class="flex items-center gap-2">
              ${qState.remainingSecs !== null ? `<span class="badge badge-amber mono" title="Thời gian còn lại">⏱ <span id="quiz-timer-value">${formatTime(qState.remainingSecs)}</span></span>` : ''}
              ${config.onExit ? `<button type="button" class="btn btn-sm btn-ghost" id="quiz-exit-btn">← ${mode === 'exam' ? 'Lưu & Thoát' : 'Thoát'}</button>` : ''}
            </div>
          </div>

          ${navGridHtml}

          ${hasPassage ? `
            <div class="reading-split">
              <article class="exam-passage-pane">${escapeHtml(q.passage)}</article>
              <div class="card flex-col gap-4">${questionCardInner}</div>
            </div>
          ` : `
            <div class="card flex-col gap-4">${questionCardInner}</div>
          `}
        </div>
      `;

      const exitBtn = container.querySelector('#quiz-exit-btn');
      if (exitBtn && config.onExit) {
        exitBtn.addEventListener('click', () => {
          persistProgress();
          cleanup();
          config.onExit();
        });
      }

      const navToggle = container.querySelector('#q-nav-toggle');
      if (navToggle) navToggle.addEventListener('click', () => { qState.navOpen = !qState.navOpen; renderQuestion(); });
      const flagBtn = container.querySelector('#q-flag-btn');
      if (flagBtn) flagBtn.addEventListener('click', () => {
        qState.flagged[qState.index] = !qState.flagged[qState.index];
        persistProgress();
        renderQuestion();
      });

      container.querySelectorAll('[data-jump-idx]').forEach((b) => {
        b.addEventListener('click', () => jumpTo(Number(b.getAttribute('data-jump-idx'))));
      });

      const playBtn = container.querySelector('#q-audio-play');
      if (playBtn) playBtn.addEventListener('click', () => playQuestionAudio(q, qState.audioRate));
      const stopBtn = container.querySelector('#q-audio-stop');
      if (stopBtn) stopBtn.addEventListener('click', () => { if (window.LexiApp.speech) window.LexiApp.speech.stop(); });
      container.querySelectorAll('[data-audio-rate]').forEach((b) => {
        b.addEventListener('click', () => { qState.audioRate = Number(b.getAttribute('data-audio-rate')); renderQuestion(); });
      });

      container.querySelectorAll('[data-option-index]').forEach((btn) => {
        btn.addEventListener('click', () => selectOption(Number(btn.getAttribute('data-option-index'))));
      });

      const prevBtn = container.querySelector('#quiz-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', () => jumpTo(qState.index - 1));
      const nextBtn = container.querySelector('#quiz-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', () => {
        if (isLast && mode === 'practice') finishQuiz();
        else jumpTo(qState.index + 1);
      });
      const skipBtn = container.querySelector('#quiz-skip-btn');
      if (skipBtn) skipBtn.addEventListener('click', () => jumpTo(qState.index + 1));

      const confirmSubmit = () => {
        const left = questions.length - countAnswered();
        if (left > 0 && !window.confirm(`Bạn còn ${left} câu chưa trả lời. Vẫn nộp bài và chấm điểm ngay?`)) return;
        finishQuiz();
      };
      const subBtn = container.querySelector('#quiz-submit-btn');
      if (subBtn) subBtn.addEventListener('click', confirmSubmit);
      const subTop = container.querySelector('#quiz-submit-top');
      if (subTop) subTop.addEventListener('click', confirmSubmit);
    }

    function renderSummary(summary) {
      const wrongCount = summary.answers.filter((a) => a.chosenIndex !== null && !a.isCorrect).length;
      const blankCount = summary.answers.filter((a) => a.chosenIndex === null).length;
      const rightCount = summary.score;

      const filtered = summary.answers
        .map((ans, idx) => ({ ans, idx }))
        .filter(({ ans }) => {
          if (qState.reviewFilter === 'wrong') return !ans.isCorrect && ans.chosenIndex !== null;
          if (qState.reviewFilter === 'blank') return ans.chosenIndex === null;
          if (qState.reviewFilter === 'correct') return ans.isCorrect;
          return true;
        });

      const reviewItems = filtered.slice(0, 100).map(({ ans, idx }) => {
        const rightLetter = LETTERS[ans.correctIndex];
        return `
          <details class="card card-muted" ${!ans.isCorrect && filtered.length <= 25 ? 'open' : ''}>
            <summary class="flex items-center justify-between gap-2" style="cursor:pointer; font-weight:600;">
              <span>Câu ${idx + 1}: ${escapeHtml(ans.prompt)}</span>
              <span class="badge ${ans.isCorrect ? 'badge-green' : ans.chosenIndex === null ? 'badge-amber' : 'badge-red'}">
                ${ans.isCorrect ? 'Đúng' : ans.chosenIndex === null ? 'Bỏ trống' : 'Sai'}
              </span>
            </summary>
            <div class="mt-3 flex-col gap-2 text-sm">
              ${!ans.isCorrect && ans.chosenIndex !== null ? `
                <div class="feedback-block wrong-box">
                  <strong class="text-error">Bạn chọn (${LETTERS[ans.chosenIndex]}):</strong> ${escapeHtml(ans.options[ans.chosenIndex])}<br/>
                  <span class="text-muted">${escapeHtml((ans.optionExplanations && ans.optionExplanations[ans.chosenIndex]) || '')}</span>
                </div>
              ` : ''}
              <div class="feedback-block correct-box">
                <strong class="text-success">Đáp án đúng (${rightLetter}):</strong> ${escapeHtml(ans.options[ans.correctIndex])}<br/>
                <span>${escapeHtml((ans.optionExplanations && ans.optionExplanations[ans.correctIndex]) || '')}</span>
              </div>
              ${ans.ruleSummary ? `<div class="text-sm"><strong>Quy tắc:</strong> ${escapeHtml(ans.ruleSummary)}</div>` : ''}
              ${ans.ieltsTip ? `<div class="feedback-block tip-box"><strong>Mẹo làm bài:</strong> ${escapeHtml(ans.ieltsTip)}</div>` : ''}
            </div>
          </details>
        `;
      }).join('');

      let placementHtml = '';
      if (config.isPlacement && summary.placementResult) {
        placementHtml = `
          <div class="card card-accent mt-2">
            <h3 class="card-title">Đề xuất lộ trình cá nhân hóa</h3>
            <p class="mt-2">${summary.placementResult.details}</p>
            <p>${summary.placementResult.scores.map((n,i)=>'Chặng '+(i+1)+': '+n+'/10').join(' · ')}</p>
            <p>${summary.placementResult.stageId?'Gợi ý học chặng '+summary.placementResult.stageId+' · '+escapeHtml(summary.placementResult.stageTitle):'Bạn còn câu trống. Hãy hoàn thành đủ 50 câu để nhận gợi ý.'}</p>
            <p class="text-sm text-muted">Gợi ý dựa trên chặng đầu tiên dưới 8/10. Nếu tất cả đều đạt, bạn có thể luyện chặng 5. Bài này chưa kiểm tra Viết và Nói nên không cho điểm IELTS.</p>
          </div>
        `;
      }

      const sr = summary.scoreReport;
      container.innerHTML = `
        <div class="quiz-shell">
          <div class="card ${summary.passed ? 'card-accent' : 'card-danger'}">
            <div class="flex items-center justify-between flex-wrap gap-4">
              <div>
                <span class="badge ${summary.passed ? 'badge-green' : 'badge-red'}">${config.isPlacement ? 'KẾT QUẢ ĐẦU VÀO' : summary.passed ? 'ĐẠT YÊU CẦU' : 'CẦN CỦNG CỐ THÊM'}</span>
                <h2 class="section-heading mt-2">${escapeHtml(config.title || 'Kết quả bài làm')}</h2>
                <p class="section-subtitle">
                  Đúng <strong>${summary.score} / ${summary.total}</strong> câu (${summary.percentage}%) · Sai ${wrongCount} · Bỏ trống ${blankCount}.
                  ${sr ? `<br/><strong>${escapeHtml(sr.sublabel)}</strong>` : ''}
                  ${summary.newlySavedMistakes > 0 ? `<br/>Đã tự động lưu <strong>${summary.newlySavedMistakes} câu sai</strong> vào Sổ tay lỗi sai.` : ''}
                </p>
              </div>
              <div class="text-right">
                <div class="stat-value ${summary.passed ? 'text-success' : 'text-error'}">${sr ? escapeHtml(sr.label) : `${summary.percentage}%`}</div>
                ${sr ? `<div class="text-xs text-muted mt-1">${summary.percentage}% chính xác</div>` : ''}
              </div>
            </div>

            ${placementHtml}

            <div class="flex flex-wrap gap-2 mt-4">
              ${wrongCount > 0 ? `<button type="button" class="btn btn-amber" id="quiz-drill-wrong-btn">⚡ Ôn lại ngay ${wrongCount} câu sai</button>` : ''}
              ${summary.newlySavedMistakes > 0 ? `<button type="button" class="btn btn-danger-outline" id="quiz-open-mistakes-btn">Mở Sổ tay lỗi sai</button>` : ''}
              <button type="button" class="btn btn-primary" id="quiz-retry-btn">Làm lại bài này</button>
              ${config.onExit ? `<button type="button" class="btn" id="quiz-done-back-btn">Quay lại Kho đề</button>` : ''}
            </div>
          </div>

          <div class="flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h3 class="card-title">Xem lại chi tiết từng câu hỏi</h3>
              <div class="tabs" style="border:none; padding:0;">
                <button type="button" class="tab-btn ${qState.reviewFilter === 'all' ? 'active' : ''}" data-rv="all">Tất cả (${summary.total})</button>
                <button type="button" class="tab-btn ${qState.reviewFilter === 'wrong' ? 'active' : ''}" data-rv="wrong">Chỉ câu sai (${wrongCount})</button>
                ${blankCount ? `<button type="button" class="tab-btn ${qState.reviewFilter === 'blank' ? 'active' : ''}" data-rv="blank">Bỏ trống (${blankCount})</button>` : ''}
                <button type="button" class="tab-btn ${qState.reviewFilter === 'correct' ? 'active' : ''}" data-rv="correct">Chỉ câu đúng (${rightCount})</button>
              </div>
            </div>
            ${filtered.length ? reviewItems : '<div class="empty-state"><p class="text-muted text-sm">Không có câu hỏi nào trong nhóm lọc này.</p></div>'}
            ${filtered.length > 100 ? `<p class="text-xs text-muted">Đang hiển thị 100 câu đầu — hãy lọc "Chỉ câu sai" để xem trọng tâm.</p>` : ''}
          </div>
        </div>
      `;

      container.querySelectorAll('[data-rv]').forEach((b) => {
        b.addEventListener('click', () => { qState.reviewFilter = b.getAttribute('data-rv'); renderSummary(summary); });
      });
      const drillWrongBtn = container.querySelector('#quiz-drill-wrong-btn');
      if (drillWrongBtn) {
        drillWrongBtn.addEventListener('click', () => {
          const wrongQs = questions.filter((item, i) => !summary.answers[i].isCorrect);
          mount(container, {
            ...config,
            title: `Ôn câu sai — ${config.title || 'Bài luyện tập'}`,
            questions: wrongQs,
            mode: 'practice',
            isRetryMode: true,
            resumeState: null,
            timeLimitMins: null
          });
        });
      }
      const mistakesBtn = container.querySelector('#quiz-open-mistakes-btn');
      if (mistakesBtn) mistakesBtn.addEventListener('click', () => window.LexiApp.navigate('mistakes'));
      const retryBtn = container.querySelector('#quiz-retry-btn');
      if (retryBtn) retryBtn.addEventListener('click', () => mount(container, { ...config, resumeState: null }));
      const backBtn = container.querySelector('#quiz-done-back-btn');
      if (backBtn && config.onExit) backBtn.addEventListener('click', config.onExit);
    }

    bindKeys();
    startTimer();
    renderQuestion();
    return cleanup;
  }

  window.LexiApp.components.quizEngine = {
    mount,
    cleanup,
    LETTERS,
    escapeHtml,
    ieltsRawToBand,
    toeicSectionToScaled
  };
})();
