window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function render(container) {
    const store = window.LexiApp.store;
    const LETTERS = window.LexiApp.components.quizEngine.LETTERS;

    let statusFilter = 'unresolved';
    let categoryFilter = 'all';
    let stageFilter = 'all';
    let search = '';

    function startRetryDrill(items, title) {
      const questions = items.map((m) => ({
        id: m.questionId,
        category: m.category,
        topic: m.topic,
        prompt: m.prompt,
        options: m.options,
        correctIndex: m.correctIndex,
        optionExplanations: m.optionExplanations,
        ruleSummary: m.ruleSummary,
        ieltsTip: m.ieltsTip,
        stageLevel: m.stageId
      }));

      window.LexiApp.components.quizEngine.mount(container, {
        title: title || 'Luyện lại các lỗi sai',
        subtitle: 'Trả lời đúng sẽ tự động chuyển câu sang trạng thái "Đã khắc phục".',
        questions,
        sourceLabel: 'Ôn lại Sổ tay lỗi sai',
        isRetryMode: true,
        passScore: 80,
        onExit: () => paint()
      });
    }

    function paint() {
      window.LexiApp.components.quizEngine.cleanup();
      const all = store.getMistakesList();
      const unresolved = all.filter((m) => m.status === 'unresolved');
      const mastered = all.filter((m) => m.status === 'mastered');
      const repeated = all.filter((m) => m.wrongCount >= 2);

      const filtered = all.filter((m) => {
        if (statusFilter === 'repeated') {
          if (m.wrongCount < 2) return false;
        } else if (statusFilter !== 'all' && m.status !== statusFilter) {
          return false;
        }
        if (categoryFilter !== 'all' && m.category !== categoryFilter) return false;
        if (stageFilter !== 'all' && String(m.stageId) !== stageFilter) return false;
        if (search) {
          const q = search.toLowerCase();
          return (
            m.prompt.toLowerCase().includes(q) ||
            (m.topic || '').toLowerCase().includes(q) ||
            (m.personalNote || '').toLowerCase().includes(q) ||
            (m.sourceLabel || '').toLowerCase().includes(q)
          );
        }
        return true;
      });

      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 class="section-heading">Sổ tay lỗi sai (Mistake Vault)</h2>
              <p class="section-subtitle">Mọi câu trả lời sai đều được tự động lưu lại cùng lý do tại sao bạn chọn sai, giải thích đáp án đúng và ghi chú cá nhân.</p>
            </div>
            ${unresolved.length > 0 ? `
              <button type="button" class="btn btn-danger btn-lg" id="mv-retry-all-btn">
                Luyện lại ${unresolved.length} câu chưa khắc phục →
              </button>
            ` : ''}
          </div>

          <div class="grid-4">
            <div class="card">
              <div class="stat-label">Tổng lỗi đã lưu</div>
              <div class="stat-value mt-1">${all.length}</div>
            </div>
            <div class="card ${unresolved.length ? 'card-danger' : ''}">
              <div class="stat-label">Cần ôn lại</div>
              <div class="stat-value mt-1 ${unresolved.length ? 'text-error' : 'text-success'}">${unresolved.length}</div>
            </div>
            <div class="card card-accent">
              <div class="stat-label">Đã khắc phục</div>
              <div class="stat-value mt-1 text-success">${mastered.length}</div>
            </div>
            <div class="card ${repeated.length ? 'card-warn' : ''}">
              <div class="stat-label">Lỗi hay lặp lại (≥ 2 lần)</div>
              <div class="stat-value mt-1 ${repeated.length ? 'text-amber' : ''}">${repeated.length}</div>
            </div>
          </div>

          <div class="tabs" role="tablist" aria-label="Phân loại lỗi sai">
            <button type="button" role="tab" class="tab-btn ${statusFilter === 'unresolved' ? 'active' : ''}" data-mv-tab="unresolved">⚠ Cần ôn lại (${unresolved.length})</button>
            <button type="button" role="tab" class="tab-btn ${statusFilter === 'mastered' ? 'active' : ''}" data-mv-tab="mastered">✓ Đã khắc phục (${mastered.length})</button>
            <button type="button" role="tab" class="tab-btn ${statusFilter === 'repeated' ? 'active' : ''}" data-mv-tab="repeated">🔁 Lỗi lặp lại ≥ 2 lần (${repeated.length})</button>
            <button type="button" role="tab" class="tab-btn ${statusFilter === 'all' ? 'active' : ''}" data-mv-tab="all">📋 Tất cả (${all.length})</button>
          </div>

          <div class="filter-bar">
            <input type="search" id="mv-search" class="input" placeholder="Tìm theo câu hỏi, chủ điểm, ghi chú..." value="${esc(search)}" />
            <select id="mv-category" class="select" aria-label="Lọc theo loại">
              <option value="all" ${categoryFilter === 'all' ? 'selected' : ''}>Mọi nhóm lỗi (9 loại)</option>
              <option value="vocab" ${categoryFilter === 'vocab' ? 'selected' : ''}>Từ vựng (Vocabulary)</option>
              <option value="grammar" ${categoryFilter === 'grammar' ? 'selected' : ''}>Ngữ pháp (Grammar)</option>
              <option value="listening" ${categoryFilter === 'listening' ? 'selected' : ''}>Nghe &amp; Chép chính tả (Listening)</option>
              <option value="reading" ${categoryFilter === 'reading' ? 'selected' : ''}>Đọc hiểu (Reading)</option>
              <option value="writing" ${categoryFilter === 'writing' ? 'selected' : ''}>Viết học thuật (Writing)</option>
              <option value="code" ${categoryFilter === 'code' ? 'selected' : ''}>Lập trình C / Firmware (Code)</option>
              <option value="calculation" ${categoryFilter === 'calculation' ? 'selected' : ''}>Tính toán Mạch / Điện tử (Calc)</option>
              <option value="pcb" ${categoryFilter === 'pcb' ? 'selected' : ''}>Thiết kế PCB / SI / EMC (PCB)</option>
              <option value="debugging" ${categoryFilter === 'debugging' ? 'selected' : ''}>Chẩn đoán Lỗi (Debugging)</option>
            </select>
            <select id="mv-stage" class="select" aria-label="Lọc theo giai đoạn">
              <option value="all" ${stageFilter === 'all' ? 'selected' : ''}>Tất cả giai đoạn</option>
              <option value="1" ${stageFilter === '1' ? 'selected' : ''}>GĐ 1 (0–3.5)</option>
              <option value="2" ${stageFilter === '2' ? 'selected' : ''}>GĐ 2 (3.5–5.0)</option>
              <option value="3" ${stageFilter === '3' ? 'selected' : ''}>GĐ 3 (5.0–6.5)</option>
              <option value="4" ${stageFilter === '4' ? 'selected' : ''}>GĐ 4 (6.5–7.5)</option>
              <option value="5" ${stageFilter === '5' ? 'selected' : ''}>GĐ 5 (7.5–8.5)</option>
            </select>
          </div>

          ${filtered.length === 0 ? `
            <div class="empty-state">
              <h3>${all.length === 0 ? 'Chưa có lỗi sai nào được lưu!' : 'Không có câu sai nào khớp bộ lọc'}</h3>
              <p class="text-muted text-sm">${all.length === 0 ? 'Khi bạn chọn sai trong bất kỳ bài tập, bài test giai đoạn hoặc mini-test từ vựng nào, hệ thống sẽ tự động lưu tại đây kèm giải thích chi tiết.' : 'Hãy đổi bộ lọc trạng thái sang "Tất cả" để xem lại các câu đã khắc phục.'}</p>
              ${all.length === 0 ? `<button type="button" class="btn btn-primary" id="mv-goto-roadmap">Mở Lộ trình luyện tập →</button>` : ''}
            </div>
          ` : `
            <div class="flex-col gap-4">
              ${filtered.map((m) => {
                const wrongLetter = LETTERS[m.lastWrongIndex] || '?';
                const rightLetter = LETTERS[m.correctIndex] || '?';
                const wrongText = m.options[m.lastWrongIndex] || '';
                const rightText = m.options[m.correctIndex] || '';
                const wrongExp = (m.optionExplanations && m.optionExplanations[m.lastWrongIndex]) || '';
                const rightExp = (m.optionExplanations && m.optionExplanations[m.correctIndex]) || '';

                return `
                  <article class="card flex-col gap-3 ${m.status === 'mastered' ? 'card-accent' : 'card-danger'}">
                    <div class="flex items-start justify-between flex-wrap gap-2">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge ${m.status === 'mastered' ? 'badge-green' : 'badge-red'}">${m.status === 'mastered' ? '✓ Đã khắc phục' : 'Cần ôn lại'}</span>
                        <span class="badge badge-amber">Sai ${m.wrongCount} lần</span>
                        <span class="badge">${m.category === 'vocab' ? 'Từ vựng' : m.category === 'listening' ? 'Nghe' : m.category === 'reading' ? 'Đọc' : 'Ngữ pháp'}</span>
                        <span class="badge badge-blue">GĐ ${m.stageId} · ${esc(m.topic)}</span>
                        <span class="text-xs text-tertiary">${esc(m.sourceLabel)}</span>
                      </div>
                      <button type="button" class="btn btn-sm btn-ghost text-error" data-delete-id="${esc(m.questionId)}" title="Xóa khỏi sổ tay">Xóa</button>
                    </div>

                    <div class="quiz-prompt" style="font-size:1.1rem;">${esc(m.prompt)}</div>

                    <div class="mistake-compare">
                      <div class="compare-box wrong">
                        <div class="font-bold text-error text-xs uppercase">Bạn đã chọn (Sai) — ${wrongLetter}</div>
                        <div class="font-semibold">${esc(wrongText)}</div>
                        <div class="text-sm mt-1"><strong>Lý do sai:</strong> ${esc(wrongExp)}</div>
                      </div>
                      <div class="compare-box correct">
                        <div class="font-bold text-success text-xs uppercase">Đáp án đúng — ${rightLetter}</div>
                        <div class="font-semibold">${esc(rightText)}</div>
                        <div class="text-sm mt-1"><strong>Giải thích:</strong> ${esc(rightExp)}</div>
                      </div>
                    </div>

                    ${m.ruleSummary ? `<div class="text-sm"><strong>Quy tắc cốt lõi:</strong> ${esc(m.ruleSummary)}</div>` : ''}
                    ${m.ieltsTip ? `<div class="feedback-block tip-box text-sm"><strong>Mẹo IELTS 8.0:</strong> ${esc(m.ieltsTip)}</div>` : ''}

                    <div class="form-field mt-1">
                      <label class="form-label text-xs text-muted" for="note-${esc(m.questionId)}">Ghi chú cá nhân (tự nhắc mình để không sai lại)</label>
                      <div class="flex gap-2 flex-wrap">
                        <input id="note-${esc(m.questionId)}" class="input" style="flex:1; min-width:200px;" placeholder="Ví dụ: hour có chữ h câm nên phải dùng an!" value="${esc(m.personalNote || '')}" data-note-input="${esc(m.questionId)}" />
                        <button type="button" class="btn btn-sm" data-save-note="${esc(m.questionId)}">Lưu ghi chú</button>
                      </div>
                    </div>

                    <div class="flex items-center justify-between flex-wrap gap-2 pt-1">
                      <span class="text-xs text-tertiary">Cập nhật: ${new Date(m.updatedAt).toLocaleString('vi-VN')}</span>
                      <div class="flex gap-2 flex-wrap">
                        <button type="button" class="btn btn-sm" data-toggle-status="${esc(m.questionId)}" data-next-status="${m.status === 'mastered' ? 'unresolved' : 'mastered'}">
                          ${m.status === 'mastered' ? 'Chuyển về cần ôn' : '✓ Đánh dấu đã khắc phục'}
                        </button>
                        <button type="button" class="btn btn-sm btn-primary" data-retry-one="${esc(m.questionId)}">Làm lại câu này</button>
                      </div>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;

      const retryAll = container.querySelector('#mv-retry-all-btn');
      if (retryAll) {
        retryAll.addEventListener('click', () => startRetryDrill(unresolved, `Luyện lại ${unresolved.length} câu chưa khắc phục`));
      }

      const goRoad = container.querySelector('#mv-goto-roadmap');
      if (goRoad) goRoad.addEventListener('click', () => window.LexiApp.navigate('roadmap'));

      container.querySelector('#mv-search').addEventListener('input', (e) => {
        search = e.target.value;
        paint();
        const inp = container.querySelector('#mv-search');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      container.querySelectorAll('[data-mv-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          statusFilter = btn.getAttribute('data-mv-tab');
          paint();
        });
      });
      container.querySelector('#mv-category').addEventListener('change', (e) => { categoryFilter = e.target.value; paint(); });
      container.querySelector('#mv-stage').addEventListener('change', (e) => { stageFilter = e.target.value; paint(); });

      container.querySelectorAll('[data-save-note]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-save-note');
          const inp = container.querySelector(`[data-note-input="${CSS.escape(id)}"]`);
          if (inp) {
            store.updateMistakeNote(id, inp.value.trim());
            window.LexiApp.ui.toast('Đã lưu ghi chú cá nhân!', 'success');
          }
        });
      });

      container.querySelectorAll('[data-toggle-status]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-toggle-status');
          const next = btn.getAttribute('data-next-status');
          store.markMistakeStatus(id, next);
          window.LexiApp.ui.toast(next === 'mastered' ? 'Đã đánh dấu khắc phục!' : 'Đã chuyển lại sang Cần ôn lại.');
          paint();
        });
      });

      container.querySelectorAll('[data-retry-one]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-retry-one');
          const target = all.find((m) => m.questionId === id);
          if (target) startRetryDrill([target], 'Làm lại câu sai');
        });
      });

      container.querySelectorAll('[data-delete-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.deleteMistake(btn.getAttribute('data-delete-id'));
          window.LexiApp.ui.toast('Đã xóa câu hỏi khỏi sổ tay.');
          paint();
        });
      });
    }

    paint();
  }

  window.LexiApp.views.mistakes = { render };
})();
