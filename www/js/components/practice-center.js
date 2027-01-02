window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

/* ==========================================================================
   Study Master Academy v2.0 — Engineering Practice Center
   Unifies:
     1) 16 Engineering Calculators (Formula, Units, Assumptions, Limitations)
     2) 12 Progressive Debugging Academy Scenarios (No upfront answer spoilers)
     3) Multi-Type Exercise Engine (7 Types, 6 Adaptive Levels)
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(container, params) {
    const store = window.LexiApp.store;
    const calcs = (window.LexiApp.ENGINEERING_CALCULATORS && window.LexiApp.ENGINEERING_CALCULATORS.calculators) || [];
    const debugCases = (window.LexiApp.EMBEDDED_DEBUGGING_CASES && window.LexiApp.EMBEDDED_DEBUGGING_CASES.cases) || [];

    let activeTab = (params && params.tab) || 'calculators'; // 'calculators' | 'debugging' | 'exercises'
    let calcGroup = 'ALL';
    let activeCalcId = (params && params.calcId) || (calcs[0] ? calcs[0].id : '');
    const calcValues = {};
    calcs.forEach((c) => {
      calcValues[c.id] = {};
      (c.inputs || []).forEach((inp) => { calcValues[c.id][inp.key] = inp.default; });
    });

    let activeDebugId = (params && params.debugId) || (debugCases[0] ? debugCases[0].id : '');
    const debugHintsUnlocked = {}; // { [caseId]: number }
    const debugChosen = {}; // { [caseId]: index }
    const debugResult = {}; // { [caseId]: { passed, attempts } }

    function paintCalculators(panel) {
      const groups = ['ALL', 'Electrical', 'Power', 'PCB', 'MCU / Comm'];
      const filtered = calcGroup === 'ALL' ? calcs : calcs.filter((c) => c.group === calcGroup);
      if (!filtered.some((c) => c.id === activeCalcId) && filtered[0]) activeCalcId = filtered[0].id;
      const cur = calcs.find((c) => c.id === activeCalcId) || calcs[0];
      if (!cur) {
        panel.innerHTML = '<div class="empty-state"><h3>Chưa có dữ liệu máy tính kỹ thuật.</h3></div>';
        return;
      }
      const vals = calcValues[cur.id] || {};
      const res = cur.compute(vals);

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="flex gap-2 flex-wrap items-center">
            ${groups.map((g) => `<button type="button" class="btn btn-sm ${calcGroup === g ? 'btn-primary' : ''}" data-pc-group="${esc(g)}">${g === 'ALL' ? `Tất cả (${calcs.length})` : esc(g)}</button>`).join('')}
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;">
            ${filtered.map((c) => `
              <button type="button" class="card ${c.id === cur.id ? 'card-accent' : ''}" data-pc-calc="${esc(c.id)}"
                style="text-align:left;padding:10px 12px;cursor:pointer;border:1.5px solid ${c.id === cur.id ? 'var(--accent-primary)' : 'var(--border-subtle)'};background:${c.id === cur.id ? 'var(--accent-primary-soft)' : 'var(--bg-surface)'};transition:all 0.16s ease;">
                <div class="flex items-center justify-between gap-2">
                  <span style="font-size:1rem;">${c.icon}</span>
                  <span class="badge" style="font-size:0.68rem;">${esc(c.group)}</span>
                </div>
                <div style="font-weight:700;font-size:0.84rem;color:var(--ink-primary);margin-top:4px;">${esc(c.title)}</div>
              </button>
            `).join('')}
          </div>

          <article class="card flex-col gap-4" style="border-top:3px solid var(--accent-primary);">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 style="margin:0;font-size:1.1rem;font-weight:800;">${cur.icon} ${esc(cur.title)}</h3>
                <div class="mono text-xs text-muted mt-1">Công thức: ${esc(cur.formula)}</div>
              </div>
              <span class="badge badge-cyan">${esc(cur.group)}</span>
            </div>

            <form id="pc-calc-form" class="flex-col gap-3">
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
                ${(cur.inputs || []).map((inp) => `
                  <div class="form-field">
                    <label class="form-label" for="pc-in-${esc(inp.key)}">${esc(inp.label)} ${inp.unit ? `<span class="text-muted">(${esc(inp.unit)})</span>` : ''}</label>
                    ${inp.type === 'select'
                      ? `<select id="pc-in-${esc(inp.key)}" data-pc-key="${esc(inp.key)}" class="select">
                           ${(inp.options || []).map((o) => `<option value="${esc(o.value)}" ${String(vals[inp.key]) === String(o.value) ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}
                         </select>`
                      : `<input id="pc-in-${esc(inp.key)}" data-pc-key="${esc(inp.key)}" type="number" step="${esc(inp.step || 'any')}" class="input mono" value="${esc(vals[inp.key])}" />`
                    }
                  </div>
                `).join('')}
              </div>
              <div class="flex gap-2">
                <button type="submit" class="btn btn-sm btn-primary">🧮 Tính kết quả</button>
                <button type="button" class="btn btn-sm" id="pc-calc-reset">↺ Mặc định</button>
              </div>
            </form>

            ${!res.ok ? `
              <div class="feedback-block wrong-box"><strong>⚠ Kiểm tra đầu vào:</strong> ${esc(res.error)}</div>
            ` : `
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">
                ${(res.metrics || []).map((m) => `
                  <div style="padding:12px;border-radius:10px;border:1.5px solid ${m.status === 'warn' ? '#f59e0b' : 'var(--border-subtle)'};background:${m.status === 'warn' ? 'rgba(245,158,11,0.1)' : 'var(--bg-subtle, rgba(148,163,184,0.08))'};">
                    <div class="text-xs text-muted">${esc(m.label)}</div>
                    <div style="font-size:1.22rem;font-weight:800;color:${m.status === 'warn' ? '#b45309' : 'var(--ink-primary)'};margin-top:3px;">
                      ${esc(m.value)} <span class="text-xs font-semibold">${esc(m.unit || '')}</span>
                    </div>
                    ${m.extra ? `<div class="text-xs text-muted mt-1">${esc(m.extra)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
              <div class="feedback-block correct-box text-sm">
                <strong>💡 Phân tích kỹ thuật:</strong> ${esc(res.explanation)}
              </div>
            `}

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
              <div style="padding:10px 12px;border-radius:10px;background:rgba(37,99,235,0.07);border:1px solid rgba(37,99,235,0.22);font-size:0.82rem;line-height:1.55;">
                <strong>📐 Giả định tính toán (Assumptions):</strong><br/>${esc(cur.assumptions)}
              </div>
              <div style="padding:10px 12px;border-radius:10px;background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.25);font-size:0.82rem;line-height:1.55;">
                <strong>⚠ Giới hạn kỹ thuật (Limitations):</strong><br/>${esc(cur.limitations)}
              </div>
            </div>

            ${cur.principle ? `
              <div class="card card-muted flex-col gap-3" style="padding:12px 14px;">
                <div class="text-xs font-semibold text-muted">📚 BẢN CHẤT KỸ THUẬT · BIẾN SỐ · VÍ DỤ GIẢI MẪU &amp; ỨNG DỤNG THIẾT KẾ</div>
                <div class="text-sm" style="line-height:1.6;"><strong>Nguyên lý:</strong> ${esc(cur.principle)}</div>
                ${Array.isArray(cur.variables) && cur.variables.length ? `
                  <div class="text-xs" style="line-height:1.6;">
                    <strong>Định nghĩa biến &amp; đơn vị:</strong>
                    <ul style="margin:4px 0 0;padding-left:1.15rem;">
                      ${cur.variables.map((vr) => `<li>${esc(vr)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
                ${cur.workedExample ? `
                  <div style="padding:10px 12px;border-radius:8px;background:var(--bg-surface);border:1px solid var(--border-subtle);font-size:0.82rem;line-height:1.6;white-space:pre-line;">
                    <strong>🧮 Ví dụ giải mẫu từng bước:</strong>\n${esc(cur.workedExample)}
                  </div>
                ` : ''}
                ${cur.designUsage ? `<div class="text-xs text-muted"><strong>🛠 Cách dùng trong thiết kế thực tế:</strong> ${esc(cur.designUsage)}</div>` : ''}
              </div>
            ` : ''}
          </article>
        </div>
      `;

      panel.querySelectorAll('[data-pc-group]').forEach((b) => b.addEventListener('click', () => {
        calcGroup = b.getAttribute('data-pc-group');
        paintCalculators(panel);
      }));
      panel.querySelectorAll('[data-pc-calc]').forEach((b) => b.addEventListener('click', () => {
        activeCalcId = b.getAttribute('data-pc-calc');
        paintCalculators(panel);
      }));
      const readInputs = () => {
        panel.querySelectorAll('[data-pc-key]').forEach((el) => {
          calcValues[cur.id][el.getAttribute('data-pc-key')] = el.value;
        });
      };
      panel.querySelectorAll('select[data-pc-key]').forEach((el) => el.addEventListener('change', () => {
        readInputs();
        paintCalculators(panel);
      }));
      const form = panel.querySelector('#pc-calc-form');
      if (form) form.addEventListener('submit', (e) => { e.preventDefault(); readInputs(); paintCalculators(panel); });
      const resetBtn = panel.querySelector('#pc-calc-reset');
      if (resetBtn) resetBtn.addEventListener('click', () => {
        (cur.inputs || []).forEach((inp) => { calcValues[cur.id][inp.key] = inp.default; });
        paintCalculators(panel);
      });
    }

    function paintDebugging(panel) {
      const lms = store.getLmsState ? store.getLmsState() : {};
      const solvedMap = lms.debugSolved || {};
      const solvedCount = debugCases.filter((c) => solvedMap[c.id] && solvedMap[c.id].solved).length;
      const cur = debugCases.find((c) => c.id === activeDebugId) || debugCases[0];
      if (!cur) {
        panel.innerHTML = '<div class="empty-state"><h3>Chưa có tình huống Debugging.</h3></div>';
        return;
      }

      const unlocked = debugHintsUnlocked[cur.id] || 0;
      const chosen = debugChosen[cur.id];
      const result = debugResult[cur.id] || null;
      const alreadySolved = Boolean(solvedMap[cur.id] && solvedMap[cur.id].solved);
      const canSeeSolution = Boolean(result && result.passed) || alreadySolved;

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="card flex-col gap-2" style="padding:14px 16px;">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 style="margin:0;font-size:1.05rem;font-weight:800;">🐞 Embedded Debugging Academy — 12 Tình huống Lỗi Thực tế</h3>
                <p class="text-xs text-muted" style="margin:3px 0 0;">Đọc log phần cứng, đối chiếu danh sách nguyên nhân khả dĩ, tự phân tích và mở gợi ý từng bước — hệ thống KHÔNG mở đáp án trước khi bạn tự chẩn đoán!</p>
              </div>
              <span class="badge badge-green">Đã giải: ${solvedCount}/${debugCases.length}</span>
            </div>
            <div class="flex gap-1 flex-wrap mt-1">
              ${debugCases.map((c) => {
                const ok = solvedMap[c.id] && solvedMap[c.id].solved;
                const isAct = c.id === cur.id;
                return `<button type="button" data-dbg-id="${esc(c.id)}" class="btn btn-sm ${isAct ? 'btn-primary' : ''}" style="${ok && !isAct ? 'border-color:#10b981;color:#059669;' : ''}">#${c.num} ${ok ? '✓' : ''}</button>`;
              }).join('')}
            </div>
          </div>

          <article class="card flex-col gap-4" style="border-top:3px solid #dc2626;">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge badge-amber">Case #${cur.num}</span>
                <span class="badge badge-cyan">${esc(cur.domain)}</span>
                <span class="badge">${esc(cur.difficulty)}</span>
                ${alreadySolved ? '<span class="badge badge-green">✓ Đã chẩn đoán chuẩn</span>' : ''}
              </div>
              ${cur.relatedCalc ? `<button type="button" class="btn btn-sm btn-ghost" data-dbg-jump-calc="${esc(cur.relatedCalc)}">🧮 Mở Máy tính liên quan →</button>` : ''}
            </div>

            <h3 style="margin:0;font-size:1.12rem;font-weight:800;">${esc(cur.title)}</h3>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
              <div class="card card-muted" style="padding:12px;">
                <div class="text-xs font-semibold text-muted mb-1">1. Mô tả sự cố (Problem)</div>
                <div class="text-sm">${esc(cur.problem)}</div>
              </div>
              <div class="card card-muted" style="padding:12px;">
                <div class="text-xs font-semibold text-muted mb-1">2. Bối cảnh phần cứng (Hardware Context)</div>
                <div class="text-sm">${esc(cur.hardwareContext)}</div>
              </div>
              <div class="card card-muted" style="padding:12px;">
                <div class="text-xs font-semibold text-muted mb-1">3. Hành vi kỳ vọng (Expected)</div>
                <div class="text-sm">${esc(cur.expectedBehavior)}</div>
              </div>
              <div class="card card-muted" style="padding:12px;">
                <div class="text-xs font-semibold text-muted mb-1">4. Hành vi thực tế (Actual)</div>
                <div class="text-sm" style="color:#dc2626;">${esc(cur.actualBehavior)}</div>
              </div>
            </div>

            <div>
              <div class="text-xs font-semibold text-muted mb-1">5. Debug Logs / Register / Logic Analyzer Capture</div>
              <pre style="margin:0;padding:12px;border-radius:10px;background:#0f172a;color:#e2e8f0;font-size:0.82rem;overflow-x:auto;line-height:1.55;"><code>${esc(cur.logs)}</code></pre>
            </div>

            ${Array.isArray(cur.possibleCauses) && cur.possibleCauses.length ? `
              <div class="card card-muted" style="padding:11px 13px;">
                <div class="text-xs font-semibold text-muted mb-1">🧭 Các nguyên nhân khả dĩ cần khoanh vùng (Differential Diagnosis — chưa kết luận vội)</div>
                <ul class="text-xs" style="margin:0;padding-left:1.15rem;line-height:1.6;">
                  ${cur.possibleCauses.map((pc) => `<li>${esc(pc)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            <!-- Progressive Debugging Steps (Clues) -->
            <div class="flex-col gap-2">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="text-xs font-semibold text-muted">6. Gợi ý quy trình Debug từng bước (${unlocked}/${cur.debuggingSteps.length})</span>
                ${unlocked < cur.debuggingSteps.length ? `<button type="button" class="btn btn-sm" id="dbg-unlock-step">🔍 Mở gợi ý bước ${unlocked + 1}</button>` : ''}
              </div>
              ${unlocked > 0 ? `
                <div class="flex-col gap-2">
                  ${cur.debuggingSteps.slice(0, unlocked).map((st) => `
                    <div style="padding:9px 12px;border-radius:8px;background:rgba(37,99,235,0.08);border-left:3px solid #2563eb;font-size:0.85rem;">${esc(st)}</div>
                  `).join('')}
                </div>
              ` : '<div class="text-xs text-muted">Hãy tự đọc log trước; chỉ bấm mở gợi ý từng bước khi bạn cần hướng dẫn kiểm tra đo đạc.</div>'}
            </div>

            <!-- Hypothesis Selection -->
            <div class="flex-col gap-2">
              <div class="text-sm font-semibold">7. Chọn chẩn đoán nguyên nhân gốc (Root-Cause Hypothesis):</div>
              <div class="flex-col gap-2">
                ${cur.hypotheses.map((hyp, i) => `
                  <label style="display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:10px;border:1.5px solid ${chosen === i ? 'var(--accent-primary)' : 'var(--border-subtle)'};background:${chosen === i ? 'var(--accent-primary-soft)' : 'var(--bg-surface)'};cursor:pointer;">
                    <input type="radio" name="dbg-hyp" value="${i}" ${chosen === i ? 'checked' : ''} style="margin-top:3px;" />
                    <span class="text-sm">${esc(hyp)}</span>
                  </label>
                `).join('')}
              </div>
              <div class="flex gap-2 mt-1">
                <button type="button" class="btn btn-primary" id="dbg-check-btn">✓ Xác nhận chẩn đoán</button>
              </div>
            </div>

            ${result && !result.passed ? `
              <div class="feedback-block wrong-box" id="dbg-feedback">
                <strong>✕ Chẩn đoán chưa khớp bằng chứng log!</strong> Hãy đối chiếu kỹ các thanh ghi / tín hiệu đo trong mục Logs (đã ghi nhận lỗi vào Sổ tay lỗi sai để bạn ôn lại). Bạn có thể mở thêm gợi ý từng bước rồi thử lại.
              </div>
            ` : ''}

            ${canSeeSolution ? `
              <div class="feedback-block correct-box flex-col gap-2" id="dbg-solution-box">
                <div style="font-weight:800;font-size:0.96rem;">✓ Chẩn đoán chính xác! Đã mở khóa Phương án Xử lý, Phòng ngừa &amp; Giải thích chuyên sâu:</div>
                <div class="text-sm"><strong>8. Giải pháp chuẩn (Correct Solution):</strong> ${esc(cur.solution)}</div>
                <div class="text-sm"><strong>9. Phân tích nguyên lý (Explanation):</strong> ${esc(cur.explanation)}</div>
                ${Array.isArray(cur.prevention) && cur.prevention.length ? `
                  <div class="text-xs" style="padding:8px 10px;border-radius:8px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);">
                    <strong>🛡 Quy tắc phòng ngừa tái diễn (Design &amp; Review Prevention):</strong>
                    <ul style="margin:4px 0 0;padding-left:1.15rem;line-height:1.55;">
                      ${cur.prevention.map((pr) => `<li>${esc(pr)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
                <div class="text-xs text-muted"><strong>📚 Nguồn chính hãng:</strong> ${esc(cur.reference)}</div>
              </div>
            ` : ''}
          </article>
        </div>
      `;

      panel.querySelectorAll('[data-dbg-jump-calc]').forEach((b) => b.addEventListener('click', () => {
        activeCalcId = b.getAttribute('data-dbg-jump-calc');
        activeTab = 'calculators';
        paint();
      }));

      panel.querySelectorAll('[data-dbg-id]').forEach((b) => b.addEventListener('click', () => {
        activeDebugId = b.getAttribute('data-dbg-id');
        paintDebugging(panel);
      }));
      const unlockBtn = panel.querySelector('#dbg-unlock-step');
      if (unlockBtn) unlockBtn.addEventListener('click', () => {
        debugHintsUnlocked[cur.id] = Math.min(cur.debuggingSteps.length, (debugHintsUnlocked[cur.id] || 0) + 1);
        paintDebugging(panel);
      });
      panel.querySelectorAll('input[name="dbg-hyp"]').forEach((r) => r.addEventListener('change', () => {
        debugChosen[cur.id] = Number(r.value);
      }));
      const checkBtn = panel.querySelector('#dbg-check-btn');
      if (checkBtn) checkBtn.addEventListener('click', () => {
        const picked = debugChosen[cur.id];
        if (picked == null) {
          if (window.LexiApp.ui) window.LexiApp.ui.toast('Hãy chọn 1 giả thuyết nguyên nhân trước khi xác nhận.');
          return;
        }
        const ok = picked === cur.correctIndex;
        const prevAtt = (debugResult[cur.id] && debugResult[cur.id].attempts) || 0;
        debugResult[cur.id] = { passed: ok, attempts: prevAtt + 1 };
        if (ok) {
          const score = Math.max(60, 100 - (debugHintsUnlocked[cur.id] || 0) * 10 - prevAtt * 10);
          if (store.markDebugSolved) store.markDebugSolved(cur.id, score, cur.title);
          if (window.LexiApp.ui) window.LexiApp.ui.toast(`Chính xác! Đã mở khóa giải pháp Case #${cur.num} (+${score} điểm).`, 'success');
        } else {
          if (store.recordMistake) {
            store.recordMistake({
              id: `dbg-${cur.id}`,
              category: 'debugging',
              topic: `Debugging · ${cur.domain}`,
              prompt: `[Debug #${cur.num}] ${cur.title}: ${cur.problem}`,
              options: cur.hypotheses,
              correctIndex: cur.correctIndex,
              optionExplanations: cur.hypotheses.map((h, idx) => idx === cur.correctIndex ? `Đúng: ${cur.solution}` : `Sai: không khớp với bằng chứng log (${cur.logs.split('\n')[0]}).`),
              ruleSummary: cur.explanation,
              ieltsTip: cur.reference
            }, picked, { sourceLabel: 'Embedded Debugging Academy', stageId: 3 });
          }
        }
        paintDebugging(panel);
      });
    }

    function paint() {
      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 class="section-heading">Trung tâm Thực hành Kỹ thuật (Practice Center)</h2>
              <p class="section-subtitle">16 Máy tính Kỹ thuật chuẩn công thức · 12 Tình huống Debugging Academy thực chiến · Ngân hàng Bài tập Đa dạng 7 loại.</p>
            </div>
          </div>

          <div class="tabs" role="tablist" aria-label="Công cụ Practice Center">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'calculators' ? 'active' : ''}" data-pc-tab="calculators">🧮 16 Máy tính Kỹ thuật</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'debugging' ? 'active' : ''}" data-pc-tab="debugging">🐞 Debugging Academy (12 Cases)</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'exercises' ? 'active' : ''}" data-pc-tab="exercises">⚡ Bài tập Đa dạng (7 loại)</button>
          </div>

          <div id="pc-panel"></div>
        </div>
      `;

      container.querySelectorAll('[data-pc-tab]').forEach((b) => b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-pc-tab');
        paint();
      }));

      const panel = container.querySelector('#pc-panel');
      if (activeTab === 'calculators') {
        paintCalculators(panel);
      } else if (activeTab === 'debugging') {
        paintDebugging(panel);
      } else if (window.LexiApp.components.exerciseEngine) {
        window.LexiApp.components.exerciseEngine.render(panel);
      }
    }

    paint();
  }

  window.LexiApp.views.practice = { render };
})();
