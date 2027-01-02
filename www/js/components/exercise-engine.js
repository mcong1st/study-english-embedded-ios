window.LexiApp = window.LexiApp || {};
window.LexiApp.components = window.LexiApp.components || {};

/* ==========================================================================
   Unified Multi-Type Exercise & Adaptive Difficulty Engine (v34)
   Renders & grades: Calculation (formula + numeric tolerance), Code (predict/bug/fill),
   Circuit & PCB Diagnostics, Matching Pairs, IELTS TFNG + Paraphrase, Fill-in-Blank,
   and IELTS 4-Criteria Rubric Assessment.
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderCodeBlocks(text) {
    return esc(text)
      .replace(/`([^`]+)`/g, '<code style="font-family:var(--font-mono);font-size:0.86em;background:var(--bg-surface-muted);padding:0.08rem 0.3rem;border-radius:4px;">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br/>');
  }

  function render(mountEl, initialFilter) {
    const bank = (window.LexiApp.ACADEMY_EXERCISES && window.LexiApp.ACADEMY_EXERCISES.items) || [];
    const levels = (window.LexiApp.ACADEMY_EXERCISES && window.LexiApp.ACADEMY_EXERCISES.difficultyLevels) || [];
    const store = window.LexiApp.store;

    let filterAcademy = (initialFilter && initialFilter.academy) || 'ALL';
    let filterType = (initialFilter && initialFilter.type) || 'ALL';
    let filterDiff = 'ALL';
    let activeIdx = 0;
    let feedbackMap = {}; // { [exId]: { passed, score, msg } }
    let showHint = {};

    function getFiltered() {
      return bank.filter((ex) => {
        if (filterAcademy !== 'ALL' && ex.academy !== filterAcademy) return false;
        const effectiveType = ex.typeOverride || ex.type;
        if (filterType !== 'ALL' && ex.type !== filterType && effectiveType !== filterType) return false;
        if (filterDiff !== 'ALL' && ex.difficulty !== filterDiff) return false;
        return true;
      });
    }

    function getTypeLabel(ex) {
      const t = ex.typeOverride || ex.type;
      const map = {
        calculation: '🧮 Tính toán kỹ thuật',
        code: '💻 Code & Debug',
        circuit: '⚡ Phân tích Mạch',
        pcb: '🔌 Phân tích PCB',
        matching: '🔗 Ghép cặp',
        'ielts-tfng': '📖 IELTS TFNG',
        fill: '✍ Điền từ học thuật',
        rubric: '📊 Chấm 4 tiêu chí IELTS'
      };
      return map[t] || t;
    }

    function paint() {
      const list = getFiltered();
      if (activeIdx >= list.length) activeIdx = 0;
      const cur = list[activeIdx] || null;
      const attempts = (store && store.getLmsState && store.getLmsState().exerciseAttempts) || {};
      const comp = (store && store.getLmsCompetencySummary && store.getLmsCompetencySummary()) || { weakDomains: [], passedExercises: 0, totalExercises: bank.length };

      const curAttempt = cur ? attempts[cur.id] : null;
      const curFb = cur ? feedbackMap[cur.id] : null;
      const effectiveType = cur ? (cur.typeOverride || cur.type) : '';

      let interactiveHtml = '';
      if (cur) {
        if (effectiveType === 'calculation') {
          interactiveHtml = `
            <div class="flex-col gap-3">
              <div class="form-field">
                <label class="form-label">Bước 1 · Chọn công thức vật lý/kỹ thuật đúng:</label>
                <div class="flex-col gap-1">
                  ${(cur.formulaOptions || []).map((f, idx) => `
                    <label class="card card-muted flex items-center gap-2 text-sm" style="padding:0.6rem 0.8rem;cursor:pointer;">
                      <input type="radio" name="ex-formula" value="${idx}" />
                      <span style="font-family:var(--font-mono);font-size:0.84rem;">${esc(f)}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
              <div class="form-field">
                <label class="form-label" for="ex-num-input">Bước 2 · Nhập giá trị bạn tự tính (chấp nhận sai số kỹ thuật ±${cur.tolerancePct || 2}%):</label>
                <div class="flex items-center gap-2 flex-wrap">
                  <input id="ex-num-input" type="number" step="any" class="input" style="max-width:220px;font-family:var(--font-mono);" placeholder="VD: ${cur.expectedValue > 100 ? '1592' : '7.98'}" />
                  <span class="badge badge-blue" style="font-family:var(--font-mono);">${esc(cur.unit || '')}</span>
                  <button type="button" class="btn btn-primary" id="ex-submit-btn">✓ Kiểm tra kết quả</button>
                  <button type="button" class="btn btn-sm btn-ghost" id="ex-hint-btn">💡 ${showHint[cur.id] ? 'Ẩn gợi ý' : 'Xem gợi ý'}</button>
                </div>
              </div>
              ${showHint[cur.id] && cur.hint ? `<div class="feedback-block tip-box text-xs"><strong>💡 Gợi ý:</strong> ${renderCodeBlocks(cur.hint)}</div>` : ''}
            </div>
          `;
        } else if (effectiveType === 'code' && cur.codeKind === 'predict') {
          interactiveHtml = `
            <div class="flex-col gap-3">
              <pre class="code-block" style="overflow-x:auto;padding:0.9rem;border-radius:10px;background:#0f172a;color:#e2e8f0;font-family:var(--font-mono);font-size:0.82rem;line-height:1.55;"><code>${esc(cur.code)}</code></pre>
              <div class="flex items-center gap-2 flex-wrap">
                <input id="ex-num-input" type="number" step="1" class="input" style="max-width:180px;font-family:var(--font-mono);" placeholder="Nhập số nguyên" />
                <span class="badge badge-cyan">${esc(cur.unit || '')}</span>
                <button type="button" class="btn btn-primary" id="ex-submit-btn">✓ Kiểm tra</button>
                <button type="button" class="btn btn-sm btn-ghost" id="ex-hint-btn">💡 Gợi ý</button>
              </div>
              ${showHint[cur.id] && cur.hint ? `<div class="feedback-block tip-box text-xs"><strong>💡 Gợi ý:</strong> ${renderCodeBlocks(cur.hint)}</div>` : ''}
            </div>
          `;
        } else if ((effectiveType === 'code' && cur.codeKind === 'fill') || effectiveType === 'fill') {
          interactiveHtml = `
            <div class="flex-col gap-3">
              ${cur.code ? `<pre class="code-block" style="overflow-x:auto;padding:0.9rem;border-radius:10px;background:#0f172a;color:#e2e8f0;font-family:var(--font-mono);font-size:0.82rem;line-height:1.55;"><code>${esc(cur.code)}</code></pre>` : ''}
              <div class="flex items-center gap-2 flex-wrap">
                <input id="ex-text-input" type="text" class="input" style="max-width:260px;font-family:var(--font-mono);" placeholder="Nhập đáp án vào chỗ trống..." autocomplete="off" />
                <button type="button" class="btn btn-primary" id="ex-submit-btn">✓ Kiểm tra đáp án</button>
              </div>
            </div>
          `;
        } else if (effectiveType === 'matching') {
          const rights = (cur.pairs || []).map((p, idx) => ({ idx, text: p.right })).sort((a, b) => a.text.localeCompare(b.text));
          interactiveHtml = `
            <div class="flex-col gap-3">
              ${(cur.pairs || []).map((p, i) => `
                <div class="card card-muted flex-col gap-2" style="padding:0.75rem;">
                  <div class="text-sm font-semibold">${i + 1}. ${esc(p.left)}</div>
                  <select class="select" data-match-idx="${i}">
                    <option value="">-- Chọn mục tương ứng đúng nhất --</option>
                    ${rights.map((r) => `<option value="${r.idx}">${esc(r.text)}</option>`).join('')}
                  </select>
                </div>
              `).join('')}
              <div><button type="button" class="btn btn-primary" id="ex-submit-btn">✓ Chấm điểm ghép cặp</button></div>
            </div>
          `;
        } else if (effectiveType === 'ielts-tfng') {
          interactiveHtml = `
            <div class="flex-col gap-3">
              <div class="formula-box focus-prose" style="font-family:var(--font-sans);font-size:0.92rem;line-height:1.75;" lang="en">${esc(cur.passage)}</div>
              <div class="card card-muted text-sm" style="border-left:4px solid var(--accent-primary);">
                <strong>Statement:</strong> <span lang="en">${esc(cur.statement)}</span>
              </div>
              <div class="flex gap-2 flex-wrap">
                ${['TRUE', 'FALSE', 'NOT GIVEN'].map((choice) => `
                  <button type="button" class="btn btn-sm" data-tfng-choice="${choice}">${choice}</button>
                `).join('')}
              </div>
            </div>
          `;
        } else if (effectiveType === 'rubric') {
          interactiveHtml = `
            <div class="flex-col gap-3">
              <textarea id="ex-rubric-text" class="textarea" style="min-height:150px;line-height:1.65;" placeholder="Viết đoạn học thuật của bạn tại đây (tối thiểu ${cur.minWords || 70} từ)..."></textarea>
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="badge badge-blue" id="ex-word-count">0 / ${cur.minWords || 70}+ từ</span>
                <span class="text-xs text-muted">Tự chấm trung thực theo 4 tiêu chí chính thức IELTS:</span>
              </div>
              <div class="flex-col gap-2">
                ${(cur.rubricItems || []).map((r, i) => `
                  <label class="card card-muted flex items-start gap-2 text-xs" style="padding:0.65rem;cursor:pointer;">
                    <input type="checkbox" data-rubric-chk="${i}" style="margin-top:2px;" />
                    <span><strong>${esc(r.code)}:</strong> ${esc(r.label)}</span>
                  </label>
                `).join('')}
              </div>
              <div><button type="button" class="btn btn-primary" id="ex-submit-btn">✓ Lưu bài & Đối chiếu bài mẫu Band 8.0+</button></div>
            </div>
          `;
        } else {
          // Structured Diagnostic MCQ (Code Bug / Circuit Fault / PCB Fault)
          interactiveHtml = `
            <div class="flex-col gap-3">
              ${cur.code ? `<pre class="code-block" style="overflow-x:auto;padding:0.9rem;border-radius:10px;background:#0f172a;color:#e2e8f0;font-family:var(--font-mono);font-size:0.82rem;line-height:1.55;"><code>${esc(cur.code)}</code></pre>` : ''}
              <div class="flex-col gap-2">
                ${(cur.options || []).map((opt, idx) => `
                  <button type="button" class="btn" style="justify-content:flex-start;text-align:left;height:auto;padding:0.7rem 0.9rem;white-space:normal;" data-opt-choice="${idx}">
                    <strong>${String.fromCharCode(65 + idx)}.</strong>&nbsp;<span>${renderCodeBlocks(opt)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          `;
        }
      }

      mountEl.innerHTML = `
        <div class="flex-col gap-4">
          <!-- Adaptive Weakness & Mastery Summary -->
          <section class="card flex items-center justify-between flex-wrap gap-3">
            <div class="flex-col gap-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge badge-blue">🧪 Đa dạng 7 loại bài tập</span>
                <span class="badge badge-green">Đạt chuẩn: ${comp.passedExercises} / ${bank.length} bài</span>
                ${comp.weakDomains.length ? `<span class="badge badge-amber">⚠ ${comp.weakDomains.length} chủ đề cần củng cố</span>` : '<span class="badge badge-cyan">✨ Chưa phát hiện lỗ hổng</span>'}
              </div>
              <p class="text-xs text-muted" style="margin:0;">Không chỉ bấm trắc nghiệm — bạn phải tự tính công thức, đọc code tìm bug, chẩn đoán mạch/PCB, giải TFNG theo bằng chứng và đối chiếu Rubric IELTS.</p>
            </div>
            ${comp.weakDomains.length ? `<button type="button" class="btn btn-sm btn-primary" id="ex-jump-weak">🎯 Luyện chủ đề yếu: ${esc(comp.weakDomains[0])}</button>` : ''}
          </section>

          <!-- Filter Bar -->
          <div class="card card-muted flex items-center justify-between flex-wrap gap-2" style="padding:0.75rem;">
            <div class="flex gap-1 flex-wrap">
              ${[
                ['ALL', 'Tất cả 3 Học viện'],
                ['english', '🇬🇧 IELTS'],
                ['embedded', '⚡ Embedded'],
                ['pcb', '🔌 Electronics & PCB']
              ].map(([id, lbl]) => `<button type="button" class="reader-tab-btn ${filterAcademy === id ? 'active' : ''}" data-ex-ac="${id}">${lbl}</button>`).join('')}
            </div>
            <div class="flex gap-2 flex-wrap">
              <select class="select" id="ex-type-sel" aria-label="Lọc theo dạng bài" style="width:auto;min-width:150px;">
                <option value="ALL" ${filterType === 'ALL' ? 'selected' : ''}>Mọi dạng bài</option>
                <option value="calculation" ${filterType === 'calculation' ? 'selected' : ''}>🧮 Tính toán số học</option>
                <option value="code" ${filterType === 'code' ? 'selected' : ''}>💻 Code / Bug / Alignment</option>
                <option value="circuit" ${filterType === 'circuit' ? 'selected' : ''}>⚡ Phân tích Mạch</option>
                <option value="pcb" ${filterType === 'pcb' ? 'selected' : ''}>🔌 Phân tích PCB & DFM</option>
                <option value="ielts-tfng" ${filterType === 'ielts-tfng' ? 'selected' : ''}>📖 IELTS TFNG</option>
                <option value="matching" ${filterType === 'matching' ? 'selected' : ''}>🔗 Ghép cặp</option>
                <option value="fill" ${filterType === 'fill' ? 'selected' : ''}>✍ Điền học thuật</option>
                <option value="rubric" ${filterType === 'rubric' ? 'selected' : ''}>📊 Rubric Writing/Speaking</option>
              </select>
              <select class="select" id="ex-diff-sel" aria-label="Lọc theo độ khó" style="width:auto;min-width:140px;">
                <option value="ALL" ${filterDiff === 'ALL' ? 'selected' : ''}>Mọi độ khó</option>
                ${levels.map((lv) => `<option value="${esc(lv)}" ${filterDiff === lv ? 'selected' : ''}>${esc(lv)}</option>`).join('')}
              </select>
            </div>
          </div>

          ${!cur ? `
            <div class="card text-center text-sm text-muted" style="padding:2rem;">Không có bài tập nào khớp bộ lọc hiện tại. Hãy đổi bộ lọc bên trên.</div>
          ` : `
            <!-- Numbered Pills -->
            <div class="flex gap-1 flex-wrap">
              ${list.map((item, i) => {
                const st = attempts[item.id];
                const mark = st ? (st.passed ? '✓ ' : '✕ ') : '';
                return `<button type="button" class="reader-tab-btn ${i === activeIdx ? 'active' : ''}" data-ex-idx="${i}">${mark}#${i + 1}</button>`;
              }).join('')}
            </div>

            <!-- Active Exercise Card -->
            <article class="card flex-col gap-4">
              <div class="flex items-start justify-between flex-wrap gap-2">
                <div class="flex-col gap-1">
                  <div class="flex items-center gap-1 flex-wrap">
                    <span class="badge badge-blue">${getTypeLabel(cur)}</span>
                    ${cur.cognitiveLevel ? `<span class="badge" style="background:rgba(99,102,241,0.14);color:#6366f1;font-weight:700;">${esc(cur.cognitiveLevel)}</span>` : ''}
                    <span class="badge badge-cyan">${esc(cur.domain)}</span>
                    <span class="badge badge-amber">${esc(cur.difficulty)}</span>
                    ${curAttempt && curAttempt.passed ? '<span class="badge badge-green">✓ Đã đạt</span>' : ''}
                  </div>
                  <h3 class="card-title mt-1">${esc(cur.title)}</h3>
                </div>
                <button type="button" class="btn btn-sm btn-ghost" id="ex-bookmark-btn">
                  ${store && store.isLmsBookmarked && store.isLmsBookmarked(cur.id) ? '★ Đã lưu dấu trang' : '☆ Lưu dấu trang'}
                </button>
              </div>

              <div class="text-sm" style="line-height:1.7;">${renderCodeBlocks(cur.prompt || '')}</div>

              ${interactiveHtml}

              ${curFb ? `
                <div class="feedback-panel ${curFb.passed ? 'correct' : 'wrong'}" role="status">
                  <div class="feedback-title ${curFb.passed ? 'text-success' : 'text-error'}">
                    ${curFb.passed ? '✓ CHÍNH XÁC!' : '✕ CHƯA ĐẠT — XEM PHÂN TÍCH CHI TIẾT'} (${curFb.score}%)
                  </div>
                  <div class="text-sm mt-1">${renderCodeBlocks(curFb.msg)}</div>
                  ${cur.evidenceQuote ? `<div class="feedback-block tip-box text-xs mt-2"><strong>📌 Bằng chứng trong bài:</strong> ${esc(cur.evidenceQuote)}<br/><strong>🔄 Paraphrase Map:</strong> ${esc(cur.paraphraseMap || '')}</div>` : ''}
                  ${cur.modelAnswer ? `<div class="feedback-block correct-box text-xs mt-2" lang="en"><strong>🏆 Bài mẫu tham khảo Band 8.0+:</strong><br/>${esc(cur.modelAnswer)}</div>` : ''}
                  <div class="pcb-why-box text-xs mt-2">
                    <strong>📐 Phân tích & Lời giải từng bước:</strong>
                    <ul style="margin:0.35rem 0 0;padding-left:1.15rem;line-height:1.6;">
                      ${(cur.derivation || []).map((line) => `<li>${renderCodeBlocks(line)}</li>`).join('')}
                    </ul>
                    ${cur.commonWrongApproaches ? `<div class="mt-2" style="color:#b45309;"><strong>⚠ Sai lầm phổ biến cần tránh:</strong> ${renderCodeBlocks(cur.commonWrongApproaches)}</div>` : ''}
                    <div class="text-muted mt-2"><strong>📚 Nguồn chuẩn:</strong> ${esc(cur.ref || '')}</div>
                  </div>
                </div>
              ` : ''}

              <div class="flex items-center justify-between flex-wrap gap-2 pt-2" style="border-top:1px solid var(--border-subtle);">
                <button type="button" class="btn btn-sm" id="ex-prev-btn">← Bài trước</button>
                <span class="text-xs text-muted">Bài ${activeIdx + 1} / ${list.length} · Nguồn: ${esc(cur.ref || '')}</span>
                <button type="button" class="btn btn-sm btn-primary" id="ex-next-btn">Bài tiếp theo →</button>
              </div>
            </article>
          `}
        </div>
      `;

      // Bindings
      mountEl.querySelectorAll('[data-ex-ac]').forEach((b) => b.addEventListener('click', () => {
        filterAcademy = b.getAttribute('data-ex-ac'); activeIdx = 0; paint();
      }));
      const tSel = mountEl.querySelector('#ex-type-sel');
      if (tSel) tSel.addEventListener('change', () => { filterType = tSel.value; activeIdx = 0; paint(); });
      const dSel = mountEl.querySelector('#ex-diff-sel');
      if (dSel) dSel.addEventListener('change', () => { filterDiff = dSel.value; activeIdx = 0; paint(); });
      mountEl.querySelectorAll('[data-ex-idx]').forEach((b) => b.addEventListener('click', () => {
        activeIdx = Number(b.getAttribute('data-ex-idx')); paint();
      }));

      const weakBtn = mountEl.querySelector('#ex-jump-weak');
      if (weakBtn && comp.weakDomains.length) {
        weakBtn.addEventListener('click', () => {
          const targetIdx = bank.findIndex((x) => x.domain === comp.weakDomains[0]);
          if (targetIdx >= 0) {
            filterAcademy = 'ALL'; filterType = 'ALL'; filterDiff = 'ALL';
            activeIdx = targetIdx;
            paint();
          }
        });
      }

      if (!cur) return;

      function finalizeAttempt(passed, score, msg) {
        feedbackMap[cur.id] = { passed, score, msg };
        if (store && store.recordExerciseAttempt) {
          store.recordExerciseAttempt({
            id: cur.id,
            title: cur.title,
            academy: cur.academy,
            domain: cur.domain,
            difficulty: cur.difficulty,
            passed,
            score
          });
        }
        if (!passed && store && store.recordMistake) {
          const catMap = { calculation: 'calculation', code: 'code', circuit: 'pcb', pcb: 'pcb', 'ielts-tfng': 'reading', fill: 'vocab', rubric: 'writing', matching: cur.academy === 'pcb' ? 'pcb' : 'grammar' };
          const tKey = cur.typeOverride || cur.type;
          store.recordMistake({
            id: `ex-${cur.id}`,
            category: catMap[tKey] || (cur.academy === 'embedded' ? 'code' : cur.academy === 'pcb' ? 'pcb' : 'grammar'),
            topic: `${cur.academy.toUpperCase()} · ${cur.domain}`,
            prompt: `[${cur.title}] ${cur.prompt || ''}`,
            options: Array.isArray(cur.options) && cur.options.length ? cur.options : [String(cur.expected != null ? `${cur.expected} ${cur.unit || ''}`.trim() : 'Xem lời giải chi tiết'), 'Câu trả lời chưa đạt yêu cầu'],
            correctIndex: typeof cur.correctIndex === 'number' ? cur.correctIndex : 0,
            optionExplanations: [
              (cur.derivation && cur.derivation.join(' · ')) || msg,
              `Cần ôn lại: ${msg}`
            ],
            ruleSummary: (cur.derivation && cur.derivation[0]) || cur.domain,
            ieltsTip: cur.ref || ''
          }, 1, { sourceLabel: `Practice Center (${cur.difficulty})`, stageId: 3 });
        }
        if (passed && window.LexiApp.fx) window.LexiApp.fx.confetti(38);
        if (passed && window.LexiApp.cloud && window.LexiApp.cloud.logActivity) {
          window.LexiApp.cloud.logActivity(cur.academy, `Đạt bài tập: ${cur.title}`, 25);
        }
        paint();
      }

      const bmBtn = mountEl.querySelector('#ex-bookmark-btn');
      if (bmBtn && store && store.toggleLmsBookmark) {
        bmBtn.addEventListener('click', () => {
          store.toggleLmsBookmark({ id: cur.id, academy: cur.academy, kind: 'Bài tập', title: cur.title, route: 'academy', params: { tab: 'exercises' } });
          paint();
        });
      }

      const hintBtn = mountEl.querySelector('#ex-hint-btn');
      if (hintBtn) hintBtn.addEventListener('click', () => { showHint[cur.id] = !showHint[cur.id]; paint(); });

      const prevBtn = mountEl.querySelector('#ex-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', () => { activeIdx = (activeIdx - 1 + list.length) % list.length; paint(); });
      const nextBtn = mountEl.querySelector('#ex-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', () => { activeIdx = (activeIdx + 1) % list.length; paint(); });

      // Word counter for rubric writing
      const rTxt = mountEl.querySelector('#ex-rubric-text');
      const wcBadge = mountEl.querySelector('#ex-word-count');
      if (rTxt && wcBadge) {
        rTxt.addEventListener('input', () => {
          const wc = rTxt.value.trim() ? rTxt.value.trim().split(/\s+/).length : 0;
          wcBadge.textContent = `${wc} / ${cur.minWords || 70}+ từ`;
          wcBadge.className = `badge ${wc >= (cur.minWords || 70) ? 'badge-green' : 'badge-amber'}`;
        });
      }

      // TFNG clicks
      mountEl.querySelectorAll('[data-tfng-choice]').forEach((b) => {
        b.addEventListener('click', () => {
          const picked = b.getAttribute('data-tfng-choice');
          const ok = picked === cur.correctAnswer;
          finalizeAttempt(ok, ok ? 100 : 0, ok
            ? `Bạn chọn đúng **${picked}** dựa trên bằng chứng trực tiếp trong văn bản.`
            : `Bạn chọn **${picked}**, đáp án đúng là **${cur.correctAnswer}**.`);
        });
      });

      // MCQ Diagnostic clicks
      mountEl.querySelectorAll('[data-opt-choice]').forEach((b) => {
        b.addEventListener('click', () => {
          const idx = Number(b.getAttribute('data-opt-choice'));
          const ok = idx === cur.correctIndex;
          finalizeAttempt(ok, ok ? 100 : 0, ok
            ? 'Phân tích nguyên nhân gốc và giải pháp kỹ thuật chính xác!'
            : `Chưa chính xác. Đáp án đúng là **${String.fromCharCode(65 + cur.correctIndex)}**.`);
        });
      });

      // Submit button for Calculation / Predict / Fill / Matching / Rubric
      const subBtn = mountEl.querySelector('#ex-submit-btn');
      if (subBtn) {
        subBtn.addEventListener('click', () => {
          if (effectiveType === 'calculation') {
            const fRadio = mountEl.querySelector('input[name="ex-formula"]:checked');
            const numEl = mountEl.querySelector('#ex-num-input');
            const rawVal = numEl ? Number(numEl.value) : NaN;
            if (!fRadio) { window.LexiApp.ui && window.LexiApp.ui.toast('Hãy chọn công thức ở Bước 1 trước!', 'error'); return; }
            if (!Number.isFinite(rawVal)) { window.LexiApp.ui && window.LexiApp.ui.toast('Hãy nhập giá trị số bạn tính được ở Bước 2!', 'error'); return; }
            const fOk = Number(fRadio.value) === cur.correctFormulaIdx;
            const tol = Math.abs(cur.expectedValue) * ((cur.tolerancePct || 2) / 100);
            const nOk = Math.abs(rawVal - cur.expectedValue) <= Math.max(tol, 0.01);
            const score = (fOk ? 40 : 0) + (nOk ? 60 : 0);
            finalizeAttempt(fOk && nOk, score, `Công thức: ${fOk ? 'Đúng (+40%)' : 'Chưa đúng'} · Giá trị của bạn: \`${rawVal} ${cur.unit}\` vs Đáp án chuẩn: \`${cur.expectedValue} ${cur.unit}\` (±${cur.tolerancePct}%).`);
          } else if (effectiveType === 'code' && cur.codeKind === 'predict') {
            const numEl = mountEl.querySelector('#ex-num-input');
            const rawVal = numEl ? Number(numEl.value) : NaN;
            if (!Number.isFinite(rawVal)) { window.LexiApp.ui && window.LexiApp.ui.toast('Hãy nhập số byte!', 'error'); return; }
            const ok = rawVal === cur.expectedValue;
            finalizeAttempt(ok, ok ? 100 : 0, `Bạn dự đoán \`${rawVal} ${cur.unit}\` — Kết quả biên dịch thật trên ARM Cortex-M là \`${cur.expectedValue} ${cur.unit}\`.`);
          } else if ((effectiveType === 'code' && cur.codeKind === 'fill') || effectiveType === 'fill') {
            const inp = mountEl.querySelector('#ex-text-input');
            const val = (inp && inp.value || '').trim().toLowerCase();
            if (!val) { window.LexiApp.ui && window.LexiApp.ui.toast('Hãy điền đáp án!', 'error'); return; }
            const ok = (cur.acceptedAnswers || []).some((a) => a.toLowerCase() === val);
            finalizeAttempt(ok, ok ? 100 : 0, ok
              ? `Chính xác! Đáp án \`${val}\` hoàn toàn chuẩn.`
              : `Bạn nhập \`${val}\`. Đáp án được chấp nhận: \`${(cur.acceptedAnswers || []).join(' / ')}\`.`);
          } else if (effectiveType === 'matching') {
            const selects = Array.from(mountEl.querySelectorAll('[data-match-idx]'));
            let correctCount = 0;
            for (const s of selects) {
              const i = Number(s.getAttribute('data-match-idx'));
              if (s.value !== '' && Number(s.value) === i) correctCount++;
            }
            const pct = Math.round((correctCount / Math.max(1, selects.length)) * 100);
            finalizeAttempt(pct === 100, pct, `Bạn ghép đúng **${correctCount} / ${selects.length}** cặp.`);
          } else if (effectiveType === 'rubric') {
            const txt = (rTxt && rTxt.value || '').trim();
            const wc = txt ? txt.split(/\s+/).length : 0;
            if (wc < (cur.minWords || 70)) {
              window.LexiApp.ui && window.LexiApp.ui.toast(`Bài viết mới có ${wc} từ — hãy viết tối thiểu ${cur.minWords || 70} từ trước khi đối chiếu Rubric!`, 'error');
              return;
            }
            const chks = Array.from(mountEl.querySelectorAll('[data-rubric-chk]'));
            const checked = chks.filter((c) => c.checked).length;
            const pct = Math.round((checked / Math.max(1, chks.length)) * 100);
            finalizeAttempt(checked >= 3, pct, `Đã ghi nhận đoạn viết (${wc} từ) · Tự đánh giá đạt ${checked}/${chks.length} tiêu chí IELTS. Hãy đối chiếu trực tiếp với bài mẫu Band 8.0+ bên dưới!`);
          }
        });
      }
    }

    paint();
  }

  window.LexiApp.components.exerciseEngine = { render };
})();
