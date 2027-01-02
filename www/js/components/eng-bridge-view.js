window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

/* ==========================================================================
   Study Master Academy v2.0 — English × Engineering Integration Studio
   15 Core Topics: Tech Vocab (UK/US TTS) -> Bilingual Technical Reading ->
   English Engineering Quiz -> Technical Writing & Presentation Drill.
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(container, params) {
    const store = window.LexiApp.store;
    const data = window.LexiApp.ENGLISH_ENGINEERING_BRIDGE_V36 || { topics: [] };
    const topics = data.topics || [];
    if (!topics.length) {
      container.innerHTML = '<div class="empty-state"><h3>Đang tải học phần English × Engineering...</h3></div>';
      return;
    }

    let activeId = (params && params.topicId) || topics[0].id;
    let subTab = 'read'; // 'read' | 'quiz' | 'write'
    const quizPicked = {}; // { [topicId-qIdx]: idx }
    const quizChecked = {}; // { [topicId]: boolean }
    const drafts = {}; // { [topicId]: string }
    const showSample = {};

    function paint() {
      const lms = store.getLmsState ? store.getLmsState() : {};
      const doneMap = lms.engBridgeDone || {};
      const completedTopics = topics.filter((t) => doneMap[t.id] && (doneMap[t.id].read || doneMap[t.id].quiz || doneMap[t.id].write)).length;
      const cur = topics.find((t) => t.id === activeId) || topics[0];
      const curDone = doneMap[cur.id] || {};

      let bodyHtml = '';
      if (subTab === 'read') {
        bodyHtml = `
          <div class="flex-col gap-4">
            <div>
              <div class="text-xs font-semibold text-muted mb-2">1. TỪ VỰNG KỸ THUẬT CỐT LÕI (WORD FAMILY · COLLOCATIONS · VÍ DỤ · LỖI DÙNG SAI)</div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px;">
                ${cur.techVocab.map((v) => `
                  <div class="card card-muted flex-col gap-1" style="padding:11px 13px;">
                    <div class="flex items-center justify-between gap-2">
                      <strong>${esc(v.word)}</strong>
                      <button type="button" class="btn btn-sm btn-ghost" data-ee-speak="${esc(v.word)}" title="Nghe phát âm">🔊</button>
                    </div>
                    <div class="mono text-xs text-muted">${esc(v.ipa)}${v.wordFamily ? ` · ${esc(v.wordFamily)}` : ''}</div>
                    <div class="text-xs mt-1"><strong>EN:</strong> ${esc(v.en)}</div>
                    <div class="text-xs text-muted"><strong>VN:</strong> ${esc(v.vi)}</div>
                    ${v.collocations && v.collocations.length ? `<div class="text-xs"><strong>Collocations:</strong> ${v.collocations.map((c) => `<span class="badge" style="font-size:0.68rem;margin:1px 2px;">${esc(c)}</span>`).join('')}</div>` : ''}
                    ${v.exampleSentence ? `<div class="text-xs" style="line-height:1.5;color:var(--ink-primary);" lang="en"><em>"${esc(v.exampleSentence)}"</em></div>` : ''}
                    ${v.commonMisuse ? `<div class="text-xs" style="color:#b45309;line-height:1.45;">⚠ ${esc(v.commonMisuse)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="card card-muted flex-col gap-2" style="border-left:4px solid var(--accent-primary);">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="text-xs font-semibold text-muted">2. ĐỌC HIỂU TÀI LIỆU KỸ THUẬT SONG NGỮ (TECHNICAL EXCERPT)</span>
                <button type="button" class="btn btn-sm" data-ee-speak="${esc(cur.excerptEn)}">🔊 Nghe đoạn tiếng Anh</button>
              </div>
              <p style="margin:0;font-size:0.96rem;line-height:1.68;color:var(--ink-primary);" lang="en">${esc(cur.excerptEn)}</p>
              <p class="text-sm text-muted" style="margin:4px 0 0;line-height:1.6;">🇻🇳 ${esc(cur.excerptVi)}</p>
              ${cur.datasheetReadingNote ? `
                <div class="pcb-why-box text-xs mt-1" style="line-height:1.6;">
                  <strong>📐 Kỹ năng Đọc Datasheet / Thanh ghi / Timing Diagram:</strong> ${esc(cur.datasheetReadingNote)}
                </div>
              ` : ''}
              <div class="flex items-center justify-between flex-wrap gap-2 mt-1">
                <div class="text-xs text-muted">
                  📚 <strong>Tài liệu gốc nhà sản xuất:</strong>
                  <a href="${esc(cur.docUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-primary);text-decoration:underline;">${esc(cur.docRef)} ↗</a>
                </div>
                <div class="flex gap-2 flex-wrap">
                  ${cur.relatedLesson ? `<button type="button" class="btn btn-sm btn-ghost" data-ee-jump-lesson="${esc(cur.relatedLesson)}">📖 Bài Nhúng ${esc(cur.relatedLesson)}</button>` : ''}
                  ${cur.relatedCalc ? `<button type="button" class="btn btn-sm btn-ghost" data-ee-jump-calc="${esc(cur.relatedCalc)}">🧮 Mở Máy tính</button>` : ''}
                  ${cur.relatedDebug ? `<button type="button" class="btn btn-sm btn-ghost" data-ee-jump-debug="${esc(cur.relatedDebug)}">🛠 Mở Case Debug</button>` : ''}
                </div>
              </div>
            </div>

            <div class="flex justify-between flex-wrap gap-2">
              <button type="button" class="btn btn-primary btn-sm" id="ee-mark-read">${curDone.read ? '✓ Đã hoàn thành đọc hiểu' : '✓ Xác nhận đã hiểu bài đọc'}</button>
              <button type="button" class="btn btn-sm" id="ee-go-quiz">Sang Kiểm tra bằng Tiếng Anh →</button>
            </div>
          </div>
        `;
      } else if (subTab === 'quiz') {
        const isChecked = Boolean(quizChecked[cur.id]);
        bodyHtml = `
          <div class="flex-col gap-4">
            <div class="text-xs text-muted">Trả lời câu hỏi kỹ thuật bằng tiếng Anh dựa trên đoạn tài liệu gốc vừa đọc.</div>
            ${cur.quiz.map((q, qi) => {
              const key = `${cur.id}-${qi}`;
              const picked = quizPicked[key];
              return `
                <div class="card card-muted flex-col gap-2">
                  <div class="text-sm font-semibold" lang="en">Q${qi + 1}. ${esc(q.q)}</div>
                  <div class="flex-col gap-1">
                    ${q.opts.map((opt, oi) => `
                      <label style="display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;border:1px solid ${picked === oi ? 'var(--accent-primary)' : 'var(--border-subtle)'};background:${picked === oi ? 'var(--accent-primary-soft)' : 'var(--bg-surface)'};cursor:pointer;">
                        <input type="radio" name="ee-q-${qi}" value="${oi}" ${picked === oi ? 'checked' : ''} />
                        <span class="text-sm" lang="en">${esc(opt)}</span>
                      </label>
                    `).join('')}
                  </div>
                  ${isChecked ? `
                    <div class="feedback-block ${picked === q.ans ? 'correct-box' : 'wrong-box'} text-xs mt-1">
                      ${picked === q.ans ? '✓ Correct!' : `✕ Đáp án đúng: "${esc(q.opts[q.ans])}".`} ${esc(q.exp)}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
            <div class="flex justify-between flex-wrap gap-2">
              <button type="button" class="btn btn-primary btn-sm" id="ee-check-quiz">✓ Chấm điểm Quiz Kỹ thuật</button>
              <button type="button" class="btn btn-sm" id="ee-go-write">Sang Viết &amp; Trình bày Tiếng Anh →</button>
            </div>
          </div>
        `;
      } else {
        const draftVal = drafts[cur.id] || '';
        const wc = draftVal.trim() ? draftVal.trim().split(/\s+/).length : 0;
        bodyHtml = `
          <div class="flex-col gap-4">
            <div class="card card-muted flex-col gap-2">
              <div class="text-xs font-semibold text-muted">✍ TECHNICAL WRITING CHALLENGE</div>
              <div class="text-sm font-semibold" lang="en">${esc(cur.writingPrompt)}</div>
              <textarea id="ee-write-area" class="input" rows="4" placeholder="Viết câu trả lời kỹ thuật bằng tiếng Anh tại đây (khuyến nghị 35+ từ)..." style="width:100%;line-height:1.55;">${esc(draftVal)}</textarea>
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="badge ${wc >= 30 ? 'badge-green' : 'badge-amber'}" id="ee-wc">${wc} từ</span>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-sm" id="ee-toggle-sample">${showSample[cur.id] ? '🙈 Ẩn bài mẫu' : '👁 Xem bài mẫu Band 7.5+'}</button>
                  <button type="button" class="btn btn-sm btn-primary" id="ee-save-write">✓ Lưu &amp; Hoàn thành</button>
                </div>
              </div>
              ${showSample[cur.id] ? `
                <div class="feedback-block correct-box text-sm mt-2" lang="en">
                  <strong>🏆 Sample Technical Explanation:</strong><br/>${esc(cur.sampleWriting)}
                  <div class="mt-2"><button type="button" class="btn btn-sm" data-ee-speak="${esc(cur.sampleWriting)}">🔊 Nghe đọc mẫu</button></div>
                </div>
              ` : ''}
            </div>

            <div class="card card-muted flex-col gap-2" style="border-left:4px solid #0891b2;">
              <div class="text-xs font-semibold text-muted">🎤 ENGINEERING PRESENTATION / TECHNICAL INTERVIEW DRILL</div>
              <div class="text-sm font-semibold" lang="en">${esc(cur.interviewPrompt)}</div>
              <div class="text-xs text-muted">Mẹo trình bày chuẩn kỹ sư: 1) Định nghĩa 1 câu → 2) Cơ chế hoạt động / Thanh ghi hoặc Sơ đồ → 3) Lỗi hay gặp &amp; cách phòng tránh thực tế.</div>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 class="section-heading">English × Engineering Studio (15 Chủ đề Cốt lõi)</h2>
              <p class="section-subtitle">Học kiến thức Nhúng &amp; PCB trực tiếp bằng Tiếng Anh chuyên ngành: Từ vựng IPA → Đọc tài liệu hãng → Quiz tiếng Anh → Viết &amp; Phỏng vấn kỹ thuật.</p>
            </div>
            <span class="badge badge-blue">Hoàn thành: ${completedTopics}/${topics.length} chủ đề</span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:8px;">
            ${topics.map((t) => {
              const d = doneMap[t.id] || {};
              const countDone = (d.read ? 1 : 0) + (d.quiz ? 1 : 0) + (d.write ? 1 : 0);
              const isAct = t.id === cur.id;
              return `
                <button type="button" data-ee-topic="${esc(t.id)}" class="card"
                  style="text-align:left;padding:9px 11px;cursor:pointer;border:1.5px solid ${isAct ? 'var(--accent-primary)' : (countDone > 0 ? '#10b981' : 'var(--border-subtle)')};background:${isAct ? 'var(--accent-primary-soft)' : 'var(--bg-surface)'};">
                  <div class="flex items-center justify-between gap-1">
                    <span class="badge" style="font-size:0.66rem;">#${String(t.num).padStart(2, '0')}</span>
                    <span class="text-xs" style="color:${countDone === 3 ? '#059669' : 'var(--ink-tertiary)'};">${countDone}/3</span>
                  </div>
                  <div style="font-weight:700;font-size:0.82rem;margin-top:4px;color:var(--ink-primary);">${esc(t.title)}</div>
                </button>
              `;
            }).join('')}
          </div>

          <article class="card flex-col gap-4" style="border-top:3px solid var(--accent-primary);">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span class="badge badge-cyan">#${String(cur.num).padStart(2, '0')} · ${esc(cur.badge)}</span>
                <h3 style="margin:6px 0 0;font-size:1.15rem;font-weight:800;">${esc(cur.title)}</h3>
              </div>
              <div class="flex gap-1 flex-wrap">
                <button type="button" class="btn btn-sm ${subTab === 'read' ? 'btn-primary' : ''}" data-ee-sub="read">1. Từ vựng &amp; Đọc ${curDone.read ? '✓' : ''}</button>
                <button type="button" class="btn btn-sm ${subTab === 'quiz' ? 'btn-primary' : ''}" data-ee-sub="quiz">2. Quiz EN ${curDone.quiz ? '✓' : ''}</button>
                <button type="button" class="btn btn-sm ${subTab === 'write' ? 'btn-primary' : ''}" data-ee-sub="write">3. Viết &amp; Trình bày ${curDone.write ? '✓' : ''}</button>
              </div>
            </div>

            ${bodyHtml}
          </article>
        </div>
      `;

      container.querySelectorAll('[data-ee-topic]').forEach((b) => b.addEventListener('click', () => {
        activeId = b.getAttribute('data-ee-topic');
        paint();
      }));
      container.querySelectorAll('[data-ee-sub]').forEach((b) => b.addEventListener('click', () => {
        subTab = b.getAttribute('data-ee-sub');
        paint();
      }));
      container.querySelectorAll('[data-ee-speak]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.speech) window.LexiApp.speech.speak(b.getAttribute('data-ee-speak'));
      }));
      container.querySelectorAll('[data-ee-jump-lesson]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.navigate) window.LexiApp.navigate('embedded', { tab: 'roadmap', lessonId: b.getAttribute('data-ee-jump-lesson') });
      }));
      container.querySelectorAll('[data-ee-jump-calc]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.navigate) window.LexiApp.navigate('practice', { tab: 'calculators', calcId: b.getAttribute('data-ee-jump-calc') });
      }));
      container.querySelectorAll('[data-ee-jump-debug]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.navigate) window.LexiApp.navigate('practice', { tab: 'debugging', debugId: b.getAttribute('data-ee-jump-debug') });
      }));

      const markRead = container.querySelector('#ee-mark-read');
      if (markRead) markRead.addEventListener('click', () => {
        if (store.markEngBridgeDone) store.markEngBridgeDone(cur.id, 'read', cur.title);
        if (window.LexiApp.ui) window.LexiApp.ui.toast(`Đã ghi nhận hoàn thành đọc hiểu "${cur.title}"!`, 'success');
        paint();
      });
      const goQuiz = container.querySelector('#ee-go-quiz');
      if (goQuiz) goQuiz.addEventListener('click', () => { subTab = 'quiz'; paint(); });
      const goWrite = container.querySelector('#ee-go-write');
      if (goWrite) goWrite.addEventListener('click', () => { subTab = 'write'; paint(); });

      cur.quiz.forEach((q, qi) => {
        container.querySelectorAll(`input[name="ee-q-${qi}"]`).forEach((r) => r.addEventListener('change', () => {
          quizPicked[`${cur.id}-${qi}`] = Number(r.value);
        }));
      });
      const checkQuiz = container.querySelector('#ee-check-quiz');
      if (checkQuiz) checkQuiz.addEventListener('click', () => {
        quizChecked[cur.id] = true;
        let ok = 0;
        cur.quiz.forEach((q, qi) => {
          const picked = quizPicked[`${cur.id}-${qi}`];
          if (picked === q.ans) ok += 1;
          else if (store.recordMistake) {
            store.recordMistake({
              id: `ee-${cur.id}-q${qi}`,
              category: 'reading',
              topic: `English × Engineering · ${cur.title}`,
              prompt: q.q,
              options: q.opts,
              correctIndex: q.ans,
              optionExplanations: q.opts.map((_, idx) => idx === q.ans ? `Correct: ${q.exp}` : `Incorrect. ${q.exp}`),
              ruleSummary: cur.docRef,
              ieltsTip: cur.excerptEn
            }, picked != null ? picked : 0, { sourceLabel: 'English × Engineering Studio', stageId: 4 });
          }
        });
        if (ok === cur.quiz.length && store.markEngBridgeDone) {
          store.markEngBridgeDone(cur.id, 'quiz', cur.title);
          if (window.LexiApp.ui) window.LexiApp.ui.toast(`Xuất sắc ${ok}/${cur.quiz.length} câu Quiz kỹ thuật tiếng Anh!`, 'success');
        }
        paint();
      });

      const writeArea = container.querySelector('#ee-write-area');
      if (writeArea) writeArea.addEventListener('input', () => {
        drafts[cur.id] = writeArea.value;
        const wcEl = container.querySelector('#ee-wc');
        const n = writeArea.value.trim() ? writeArea.value.trim().split(/\s+/).length : 0;
        if (wcEl) {
          wcEl.textContent = `${n} từ`;
          wcEl.className = `badge ${n >= 30 ? 'badge-green' : 'badge-amber'}`;
        }
      });
      const toggleSample = container.querySelector('#ee-toggle-sample');
      if (toggleSample) toggleSample.addEventListener('click', () => { showSample[cur.id] = !showSample[cur.id]; paint(); });
      const saveWrite = container.querySelector('#ee-save-write');
      if (saveWrite) saveWrite.addEventListener('click', () => {
        const txt = (drafts[cur.id] || '').trim();
        if (txt.split(/\s+/).filter(Boolean).length < 15) {
          if (window.LexiApp.ui) window.LexiApp.ui.toast('Hãy viết tối thiểu 15 từ tiếng Anh để lưu hoàn thành nhé!', 'error');
          return;
        }
        if (store.markEngBridgeDone) store.markEngBridgeDone(cur.id, 'write', cur.title);
        if (window.LexiApp.ui) window.LexiApp.ui.toast(`Đã lưu bài viết kỹ thuật "${cur.title}"!`, 'success');
        paint();
      });
    }

    paint();
  }

  window.LexiApp.views['tech-english'] = { render };
})();
