window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

/* ==========================================================================
   Study Master Academy v2.0 — 21-Skill Competency & Adaptive Analytics View
   Strictly separates:
     - CEFR Curriculum Progression (A0 -> C2)
     - Estimated Practice Exam Band (tests only — NOT official IELTS examiner score)
     - XP & Streak (consistency only — NEVER substitutes for competency)
     - 21 Granular Skills: 7 English · 7 Embedded · 7 PCB + Weak-Area Actions
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderSkillGroup(title, icon, color, skills) {
    const avg = skills.length ? Math.round(skills.reduce((s, x) => s + x.pct, 0) / skills.length) : 0;
    return `
      <article class="card flex-col gap-3" style="border-top:3px solid ${color};">
        <div class="flex items-center justify-between gap-2">
          <h3 style="margin:0;font-size:1rem;font-weight:800;">${icon} ${esc(title)}</h3>
          <span class="badge" style="background:${color}18;color:${color};border:1px solid ${color}44;">TB: ${avg}%</span>
        </div>
        <div class="flex-col gap-2">
          ${skills.map((s) => `
            <div class="flex-col gap-1">
              <div class="flex items-center justify-between text-xs">
                <span style="font-weight:600;color:var(--ink-primary);">${esc(s.label)}</span>
                <div class="flex items-center gap-2">
                  ${s.mistakes > 0 ? `<span class="badge badge-amber" style="font-size:0.66rem;padding:1px 6px;">${s.mistakes} lỗi mở</span>` : ''}
                  <strong style="color:${color};">${s.pct}%</strong>
                </div>
              </div>
              <div style="height:6px;border-radius:99px;background:var(--border-subtle);overflow:hidden;">
                <div style="height:100%;width:${s.pct}%;background:${color};border-radius:99px;transition:width 0.35s ease;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </article>
    `;
  }

  function render(container) {
    const store = window.LexiApp.store;
    const state = store.getState();
    const bd = store.getCompetencyBreakdown ? store.getCompetencyBreakdown() : null;
    if (!bd) {
      container.innerHTML = '<div class="empty-state"><h3>Đang tổng hợp dữ liệu năng lực...</h3></div>';
      return;
    }
    const stats = store.getStudyStats ? store.getStudyStats() : { totalHours: 0, totalMinutes: 0 };

    container.innerHTML = `
      <div class="flex-col gap-5">
        <div class="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h2 class="section-heading">Phân tích Năng lực 21 Kỹ năng (Competency Analytics)</h2>
            <p class="section-subtitle">Đánh giá thực chất tách biệt rõ: Cấp độ CEFR · Điểm luyện đề ước lượng · Năng lực 3 học viện · Sổ lỗi sai (XP không thay thế đánh giá năng lực).</p>
          </div>
          <span class="badge badge-blue">Schema v${bd.schemaVersion} · Adaptive LMS</span>
        </div>

        <!-- 4 Honest Separation Cards -->
        <div class="grid-4">
          <div class="card">
            <div class="stat-label">Lộ trình CEFR (Học phần)</div>
            <div class="stat-value mt-1">${esc(bd.cefrStage)}</div>
            <div class="text-xs text-muted mt-1">Chặng Phase ${bd.phaseNumber}/6 — độc lập với điểm thi IELTS</div>
          </div>
          <div class="card">
            <div class="stat-label">Band Luyện đề (Ước lượng)</div>
            <div class="stat-value mt-1">${bd.estimatedPracticeBand != null ? bd.estimatedPracticeBand.toFixed(1) : 'Chưa thi'}</div>
            <div class="text-xs text-muted mt-1">${bd.practiceTestsTaken} đề đã chấm · Không phải điểm giám khảo chính thức</div>
          </div>
          <div class="card ${bd.unresolvedMistakesTotal > 0 ? 'card-danger' : ''}">
            <div class="stat-label">Lỗi cần khắc phục</div>
            <div class="stat-value mt-1 ${bd.unresolvedMistakesTotal > 0 ? 'text-error' : 'text-success'}">${bd.unresolvedMistakesTotal}</div>
            <div class="text-xs text-muted mt-1"><button type="button" class="btn btn-sm btn-ghost" data-an-go="mistakes" style="padding:2px 6px;">Mở Sổ lỗi sai →</button></div>
          </div>
          <div class="card">
            <div class="stat-label">Kỷ luật học tập (Streak)</div>
            <div class="stat-value mt-1">🔥 ${state.streak.count || 0} ngày</div>
            <div class="text-xs text-muted mt-1">${stats.totalMinutes || 0} phút tích lũy · Đo độ đều, không thay năng lực</div>
          </div>
        </div>

        <!-- Adaptive Focus Banner -->
        <section class="card flex-col gap-3" style="background:linear-gradient(135deg,rgba(79,70,229,0.08),rgba(6,182,212,0.08));border:1.5px solid rgba(79,70,229,0.22);">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 style="margin:0;font-size:1rem;font-weight:800;">🎯 Đề xuất ôn tập thích ứng (Ưu tiên 4 mảng yếu / còn lỗi mở)</h3>
              <p class="text-xs text-muted" style="margin:2px 0 0;">Tự động xếp hạng dựa trên số lỗi sai chưa khắc phục và tỷ lệ hoàn thành thực hành thực tế.</p>
            </div>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn btn-sm btn-primary" data-an-go="practice">🐞 Vào Practice Center</button>
              <button type="button" class="btn btn-sm" data-an-go="tech-english">🌐 English × Engineering</button>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;">
            ${bd.weakest.map((w) => `
              <div class="card" style="padding:10px 12px;">
                <div class="flex items-center justify-between gap-2">
                  <span class="badge">${esc(w.academy)}</span>
                  <strong class="text-xs" style="color:${w.mistakes > 0 ? '#dc2626' : 'var(--accent-primary)'};">${w.pct}%${w.mistakes > 0 ? ` · ${w.mistakes} lỗi` : ''}</strong>
                </div>
                <div style="font-weight:700;font-size:0.86rem;margin-top:4px;">${esc(w.label)}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- 21-Skill Competency Matrix (3 Academies x 7 Skills) -->
        <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px;">
          ${renderSkillGroup('English Academy (7 kỹ năng)', '🇬🇧', '#2563eb', bd.english)}
          ${renderSkillGroup('Embedded Systems Academy (7 kỹ năng)', '⚡', '#0891b2', bd.embedded)}
          ${renderSkillGroup('PCB Design Academy (7 kỹ năng)', '🔌', '#7c3aed', bd.pcb)}
        </section>
      </div>
    `;

    container.querySelectorAll('[data-an-go]').forEach((b) => b.addEventListener('click', () => {
      window.LexiApp.navigate(b.getAttribute('data-an-go'));
    }));
  }

  window.LexiApp.views.analytics = { render };
})();
