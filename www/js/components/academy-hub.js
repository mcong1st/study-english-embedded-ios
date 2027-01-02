window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

/* ==========================================================================
   STUDY EN · EMB · PCB — Complete 3-Academy Hub & Personal LMS Workspace
   Tabs:
   1. Knowledge Map (IELTS 6 Stages · Embedded 30 Topics · Electronics/PCB 28 Topics + 9-Q Deep Exemplars)
   2. Multi-Type Exercise Engine (Adaptive Difficulty + Weakness Diagnostics)
   3. Practical Labs (12 Full 11-Section Embedded & PCB Labs + Acceptance Checklists)
   4. Engineering Projects (4 Levels + Level 4 Capstone: Digital Dashboard & Embedded Safety System)
   5. Personal LMS (Notes CRUD · Bookmarks Vault · Learning History · Competency & Gates)
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(container, params) {
    const store = window.LexiApp.store;
    const curData = window.LexiApp.ACADEMY_CURRICULA || { ieltsStages: [], embeddedTopics: [], pcbTopics: [], deepModules: [] };
    const lpData = window.LexiApp.ACADEMY_LABS_PROJECTS || { labs: [], projects: [] };

    let activeTab = (params && params.tab) || 'map'; // 'map' | 'exercises' | 'labs' | 'projects' | 'lms'
    let mapAcademy = 'english'; // 'english' | 'embedded' | 'pcb'
    let labFilter = 'ALL'; // 'ALL' | 'embedded' | 'pcb'
    let activeLabIdx = 0;
    let activeProjIdx = lpData.projects.length ? lpData.projects.length - 1 : 0; // Default showcase Capstone or switchable 1-16
    if (params && params.projectId && Array.isArray(lpData.projects)) {
      const pFound = lpData.projects.findIndex((p) => p.id === params.projectId);
      if (pFound >= 0) activeProjIdx = pFound;
    }

    function paintMap(panel) {
      const deepMod = (curData.deepModules || []).find((m) => m.academy === mapAcademy) || null;
      let syllabusHtml = '';

      if (mapAcademy === 'english') {
        syllabusHtml = `
          <div class="flex-col gap-3">
            ${(curData.ieltsStages || []).map((st) => `
              <article class="card card-muted flex-col gap-2" style="border-left:4px solid var(--accent-primary);">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge badge-blue">${esc(st.code)}</span>
                    <span class="badge badge-cyan">${esc(st.cefr)}</span>
                    <strong>${esc(st.title)}</strong>
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost" data-bm-id="${esc(st.id)}" data-bm-ac="english" data-bm-title="${esc(st.code + ': ' + st.title)}">
                    ${store.isLmsBookmarked && store.isLmsBookmarked(st.id) ? '★ Đã lưu' : '☆ Lưu'}
                  </button>
                </div>
                <div class="text-xs text-muted">${esc(st.bandRef)}</div>
                <div class="grid-2" style="gap:0.75rem;">
                  <div class="text-xs"><strong>Grammar (${st.grammar.length}):</strong> ${esc(st.grammar.join(' · '))}</div>
                  <div class="text-xs"><strong>Vocabulary (${st.vocab.length}):</strong> ${esc(st.vocab.join(' · '))}</div>
                </div>
                <div class="text-xs" style="line-height:1.6;">
                  <strong>L/S/R/W &amp; Phát âm:</strong> ${esc(st.skills.pronunciation)} | ${esc(st.skills.listening)} | ${esc(st.skills.reading)} | ${esc(st.skills.writing)} | ${esc(st.skills.speaking)}
                </div>
                <div class="pcb-why-box text-xs"><strong>🎯 Điều kiện qua giai đoạn (Competency Gate):</strong> ${esc(st.gate)} <span class="text-muted">(${esc(st.ref)})</span></div>
              </article>
            `).join('')}
          </div>
        `;
      } else if (mapAcademy === 'embedded') {
        syllabusHtml = `
          <div class="grid-2" style="gap:0.75rem;">
            ${(curData.embeddedTopics || []).map((t) => `
              <article class="card card-muted flex-col gap-2" style="padding:0.85rem;">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1 flex-wrap">
                    <span class="badge badge-cyan">#${String(t.num).padStart(2, '0')}</span>
                    <span class="badge">${esc(t.group)}</span>
                    <span class="badge badge-amber">${esc(t.level)}</span>
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost" data-bm-id="${esc(t.id)}" data-bm-ac="embedded" data-bm-title="${esc(t.title)}">
                    ${store.isLmsBookmarked && store.isLmsBookmarked(t.id) ? '★' : '☆'}
                  </button>
                </div>
                <div class="font-semibold text-sm">${esc(t.title)}</div>
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="text-xs text-muted">📚 ${esc(t.ref)}</span>
                  <button type="button" class="btn btn-sm btn-ghost" data-jump-emb-phase="${esc(t.mapPhase)}">Mở bài ${esc(t.mapPhase)} →</button>
                </div>
              </article>
            `).join('')}
          </div>
        `;
      } else {
        syllabusHtml = `
          <div class="grid-2" style="gap:0.75rem;">
            ${(curData.pcbTopics || []).map((t) => `
              <article class="card card-muted flex-col gap-2" style="padding:0.85rem;">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1 flex-wrap">
                    <span class="badge" style="background:rgba(124,58,237,0.14);color:#7c3aed;">#${String(t.num).padStart(2, '0')}</span>
                    <span class="badge">${esc(t.group)}</span>
                    <span class="badge badge-amber">${esc(t.level)}</span>
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost" data-bm-id="${esc(t.id)}" data-bm-ac="pcb" data-bm-title="${esc(t.title)}">
                    ${store.isLmsBookmarked && store.isLmsBookmarked(t.id) ? '★' : '☆'}
                  </button>
                </div>
                <div class="font-semibold text-sm">${esc(t.title)}</div>
                <div class="text-xs text-muted">📚 ${esc(t.ref)}</div>
              </article>
            `).join('')}
          </div>
        `;
      }

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="reader-stepper-bar">
            <div class="reader-chapter-tabs" role="tablist">
              <button type="button" class="reader-tab-btn ${mapAcademy === 'english' ? 'active' : ''}" data-map-ac="english">🇬🇧 Academy 01 · IELTS (6 Giai đoạn)</button>
              <button type="button" class="reader-tab-btn ${mapAcademy === 'embedded' ? 'active' : ''}" data-map-ac="embedded">⚡ Academy 02 · Embedded (30 Chuyên đề)</button>
              <button type="button" class="reader-tab-btn ${mapAcademy === 'pcb' ? 'active' : ''}" data-map-ac="pcb">🔌 Academy 03 · Electronics &amp; PCB (28 Chuyên đề)</button>
            </div>
            <button type="button" class="btn btn-sm btn-primary" id="map-to-ex">🧪 Làm bài tập Học viện này →</button>
          </div>

          ${deepMod ? `
            <details class="reader-accordion card" open>
              <summary class="font-bold text-sm" style="cursor:pointer;">
                <span class="badge badge-blue">${esc(deepMod.badge)}</span> ${esc(deepMod.title)}
              </summary>
              <div class="flex-col gap-2 mt-3 text-xs focus-prose" style="line-height:1.7;">
                <div><strong>1. Kiến thức là gì?</strong> ${esc(deepMod.q1_what)}</div>
                <div><strong>2. Tại sao cần kiến thức này?</strong> ${esc(deepMod.q2_why)}</div>
                <div><strong>3. Cơ chế hoạt động:</strong> ${esc(deepMod.q3_mechanism)}</div>
                <div><strong>4. Cách áp dụng thực tế:</strong> ${esc(deepMod.q4_apply)}</div>
                <div><strong>5. Điều kiện sử dụng:</strong> ${esc(deepMod.q5_conditions)}</div>
                <div><strong>6. Giới hạn &amp; Trade-off:</strong> ${esc(deepMod.q6_limits)}</div>
                <div><strong>7. Sai lầm phổ biến:</strong> ${esc(deepMod.q7_mistakes)}</div>
                <div><strong>8. Cách kiểm tra / đo kiểm:</strong> ${esc(deepMod.q8_verify)}</div>
                <div><strong>9. Xử lý sự cố thực tế:</strong> ${esc(deepMod.q9_troubleshoot)}</div>
                <div class="text-muted pt-1"><strong>📚 Tài liệu chính hãng:</strong> ${esc(deepMod.ref)}</div>
              </div>
            </details>
          ` : ''}

          ${syllabusHtml}
        </div>
      `;

      panel.querySelectorAll('[data-map-ac]').forEach((b) => b.addEventListener('click', () => {
        mapAcademy = b.getAttribute('data-map-ac'); paintMap(panel);
      }));
      const toEx = panel.querySelector('#map-to-ex');
      if (toEx) toEx.addEventListener('click', () => { activeTab = 'exercises'; paint(); });
      panel.querySelectorAll('[data-bm-id]').forEach((b) => b.addEventListener('click', () => {
        store.toggleLmsBookmark({
          id: b.getAttribute('data-bm-id'),
          academy: b.getAttribute('data-bm-ac'),
          kind: 'Chuyên đề',
          title: b.getAttribute('data-bm-title'),
          route: 'academy',
          params: { tab: 'map' }
        });
        paintMap(panel);
      }));
      panel.querySelectorAll('[data-jump-emb-phase]').forEach((b) => b.addEventListener('click', () => {
        window.LexiApp.navigate('embedded', { tab: 'roadmap', phaseId: b.getAttribute('data-jump-emb-phase') });
      }));
    }

    function paintLabs(panel) {
      const labs = (lpData.labs || []).filter((l) => labFilter === 'ALL' || l.academy === labFilter);
      if (activeLabIdx >= labs.length) activeLabIdx = 0;
      const cur = labs[activeLabIdx] || null;
      const labChecks = (store.getLmsState && store.getLmsState().labChecks) || {};

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="reader-stepper-bar">
            <div class="reader-chapter-tabs" role="tablist">
              <button type="button" class="reader-tab-btn ${labFilter === 'ALL' ? 'active' : ''}" data-lf="ALL">Tất cả (${(lpData.labs || []).length} Lab)</button>
              <button type="button" class="reader-tab-btn ${labFilter === 'embedded' ? 'active' : ''}" data-lf="embedded">⚡ Embedded Hardware (6)</button>
              <button type="button" class="reader-tab-btn ${labFilter === 'pcb' ? 'active' : ''}" data-lf="pcb">🔌 Electronics &amp; PCB (6)</button>
            </div>
          </div>

          <div class="flex gap-1 flex-wrap">
            ${labs.map((l, idx) => {
              const doneCnt = (l.acceptance || []).filter((_, ai) => labChecks[`${l.id}:${ai}`]).length;
              const allDone = doneCnt === (l.acceptance || []).length && doneCnt > 0;
              return `<button type="button" class="reader-tab-btn ${idx === activeLabIdx ? 'active' : ''}" data-lidx="${idx}">${allDone ? '✓ ' : ''}${l.academy === 'embedded' ? 'E' : 'P'}${idx + 1}</button>`;
            }).join('')}
          </div>

          ${cur ? `
            <article class="card flex-col gap-4">
              <div class="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div class="flex gap-1 flex-wrap">
                    <span class="badge ${cur.academy === 'embedded' ? 'badge-cyan' : 'badge-blue'}">${cur.academy === 'embedded' ? '⚡ Embedded Lab' : '🔌 Electronics & PCB Lab'}</span>
                    <span class="badge badge-amber">${esc(cur.level)}</span>
                  </div>
                  <h3 class="card-title mt-1">${esc(cur.title)}</h3>
                </div>
                <button type="button" class="btn btn-sm btn-ghost" id="lab-bm-btn">
                  ${store.isLmsBookmarked && store.isLmsBookmarked(cur.id) ? '★ Đã lưu Lab' : '☆ Lưu dấu trang'}
                </button>
              </div>

              <div class="grid-2" style="gap:0.85rem;">
                <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;">
                  <strong>1. Yêu cầu kỹ thuật:</strong><span>${esc(cur.requirements)}</span>
                  <strong class="mt-2">2. Phần cứng &amp; Dụng cụ:</strong><span>${esc(cur.hardware)}</span>
                </div>
                <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;">
                  <strong>3. Sơ đồ đấu nối / Stackup:</strong><span>${esc(cur.wiring)}</span>
                  <strong class="mt-2">4. Cấu hình &amp; Thông số:</strong><span>${esc(cur.config)}</span>
                </div>
              </div>

              <div>
                <div class="text-xs font-bold text-muted mb-1">5. Code / Tính toán chuẩn kỹ thuật:</div>
                <pre style="overflow-x:auto;padding:0.85rem;border-radius:10px;background:#0f172a;color:#e2e8f0;font-family:var(--font-mono);font-size:0.8rem;line-height:1.55;"><code>${esc(cur.code)}</code></pre>
              </div>

              <div class="pcb-why-box text-xs"><strong>6. Giải thích nguyên lý:</strong> ${esc(cur.explanation)}</div>

              <div class="grid-2" style="gap:0.85rem;">
                <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;">
                  <strong>7. Quy trình thực hiện:</strong>
                  <ol style="margin:0.25rem 0 0;padding-left:1.15rem;line-height:1.6;">
                    ${(cur.steps || []).map((s) => `<li>${esc(s)}</li>`).join('')}
                  </ol>
                </div>
                <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;">
                  <strong>8. Kết quả dự kiến:</strong><span>${esc(cur.expectedResult)}</span>
                  <strong class="mt-2">9. Cách đo kiểm thực tế:</strong><span>${esc(cur.measurement)}</span>
                  <strong class="mt-2 text-error">10. Lỗi thường gặp:</strong><span>${esc(cur.commonFaults)}</span>
                </div>
              </div>

              <div class="card flex-col gap-2" style="background:var(--accent-primary-soft);border-color:var(--accent-primary-border);">
                <strong class="text-sm">11. Tiêu chí nghiệm thu Lab (Đánh dấu khi bạn đã đo kiểm đạt):</strong>
                ${(cur.acceptance || []).map((ac, ai) => {
                  const key = `${cur.id}:${ai}`;
                  const checked = Boolean(labChecks[key]);
                  return `
                    <label class="flex items-start gap-2 text-xs" style="cursor:pointer;">
                      <input type="checkbox" data-lab-chk="${esc(key)}" ${checked ? 'checked' : ''} style="margin-top:2px;" />
                      <span style="${checked ? 'text-decoration:line-through;opacity:0.75;' : ''}">${esc(ac)}</span>
                    </label>
                  `;
                }).join('')}
              </div>

              <div class="text-xs text-muted"><strong>📚 Tài liệu tham chiếu:</strong> ${esc(cur.ref)}</div>
            </article>
          ` : ''}
        </div>
      `;

      panel.querySelectorAll('[data-lf]').forEach((b) => b.addEventListener('click', () => {
        labFilter = b.getAttribute('data-lf'); activeLabIdx = 0; paintLabs(panel);
      }));
      panel.querySelectorAll('[data-lidx]').forEach((b) => b.addEventListener('click', () => {
        activeLabIdx = Number(b.getAttribute('data-lidx')); paintLabs(panel);
      }));
      if (cur) {
        const bmBtn = panel.querySelector('#lab-bm-btn');
        if (bmBtn) bmBtn.addEventListener('click', () => {
          store.toggleLmsBookmark({ id: cur.id, academy: cur.academy, kind: 'Lab Thực hành', title: cur.title, route: 'academy', params: { tab: 'labs' } });
          paintLabs(panel);
        });
        panel.querySelectorAll('[data-lab-chk]').forEach((chk) => {
          chk.addEventListener('change', () => {
            store.toggleLabCheck(chk.getAttribute('data-lab-chk'));
            paintLabs(panel);
          });
        });
      }
    }

    function paintProjects(panel) {
      const projects = lpData.projects || [];
      if (activeProjIdx >= projects.length) activeProjIdx = 0;
      const cur = projects[activeProjIdx] || null;
      const msState = (store.getLmsState && store.getLmsState().projectMilestones) || {};
      const calcs = (window.LexiApp.ENGINEERING_CALCULATORS && window.LexiApp.ENGINEERING_CALCULATORS.calculators) || [];
      const dbgs = (window.LexiApp.EMBEDDED_DEBUGGING_CASES && window.LexiApp.EMBEDDED_DEBUGGING_CASES.cases) || [];

      const renderCrossLinks = (proj) => {
        if (!proj) return '';
        const btns = [
          ...(proj.prerequisiteLessons || []).map((lid) => {
            if (lid.startsWith('pcb-')) {
              return `<button type="button" class="btn btn-sm btn-ghost" data-proj-pcb="${esc(lid)}">🔌 ${esc(lid.toUpperCase())}</button>`;
            }
            return `<button type="button" class="btn btn-sm btn-ghost" data-proj-lesson="${esc(lid)}">📖 Bài ${esc(lid)}</button>`;
          }),
          ...(proj.relatedCalcs || []).map((cid) => {
            const c = calcs.find((x) => x.id === cid);
            return c ? `<button type="button" class="btn btn-sm btn-ghost" data-proj-calc="${esc(cid)}">🧮 ${esc(c.name)}</button>` : '';
          }),
          ...(proj.relatedDebug || []).map((did) => {
            const d = dbgs.find((x) => x.id === did);
            return d ? `<button type="button" class="btn btn-sm btn-ghost" data-proj-debug="${esc(did)}">🛠 ${esc(d.title.slice(0, 30))}</button>` : '';
          })
        ].filter(Boolean).join('');
        return btns ? `
          <div class="card card-muted flex-col gap-2" style="padding:0.75rem 0.9rem;">
            <strong class="text-xs text-muted">🔗 BÀI HỌC TIÊN QUYẾT · MÁY TÍNH KỸ THUẬT · KỊCH BẢN DEBUG LIÊN KẾT</strong>
            <div class="flex gap-2 flex-wrap">${btns}</div>
          </div>
        ` : '';
      };

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="flex gap-1 flex-wrap">
            ${projects.map((p, idx) => `<button type="button" class="reader-tab-btn ${idx === activeProjIdx ? 'active' : ''}" data-pidx="${idx}">${esc(p.badge)}</button>`).join('')}
          </div>

          ${cur ? `
            <article class="card flex-col gap-4">
              <div>
                <span class="badge badge-blue">${esc(cur.level)}</span>
                <h3 class="card-title mt-1">${esc(cur.title)}</h3>
                <p class="text-sm text-muted mt-1" style="line-height:1.65;">${esc(cur.problem)}</p>
              </div>

              ${cur.learningObjectives && cur.learningObjectives.length ? `
                <div class="card card-muted flex-col gap-1" style="padding:0.85rem;border-left:4px solid var(--accent-primary);">
                  <strong class="text-sm">🎯 Mục tiêu Năng lực Đầu ra</strong>
                  <ul class="text-xs" style="margin:0.25rem 0 0;padding-left:1.2rem;line-height:1.6;">
                    ${cur.learningObjectives.map((o) => `<li>${esc(o)}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}

              ${renderCrossLinks(cur)}

              ${cur.architectureSvg ? `<div class="card card-muted" style="padding:1rem;overflow-x:auto;">${cur.architectureSvg}</div>` : ''}
              ${cur.blockDiagram ? `
                <div class="card card-muted flex-col gap-1" style="padding:0.85rem;">
                  <strong class="text-xs text-muted">📐 SƠ ĐỒ KHỐI HỆ THỐNG (BLOCK DIAGRAM)</strong>
                  <pre style="margin:0.25rem 0 0;font-family:var(--font-mono);font-size:0.76rem;line-height:1.5;overflow-x:auto;white-space:pre;">${esc(cur.blockDiagram)}</pre>
                </div>
              ` : ''}

              ${cur.isCapstone ? `
                <div class="card card-muted flex-col gap-2">
                  <strong class="text-sm">📋 Đặc tả Hệ thống &amp; Linh kiện Tham chiếu (Tách biệt Lý thuyết · Giả định · Đo kiểm)</strong>
                  <ul class="text-xs" style="margin:0;padding-left:1.2rem;line-height:1.65;">
                    ${(cur.specs || []).map((s) => `<li>${esc(s)}</li>`).join('')}
                  </ul>
                </div>

                ${cur.engineeringDecisions && cur.engineeringDecisions.length ? `
                  <div class="flex-col gap-2">
                    <strong class="text-sm">🧠 8 Quyết định Thiết kế Kỹ sư Bắt buộc Hiểu Rõ (Why &amp; Trade-offs)</strong>
                    <div class="grid-2" style="gap:0.7rem;">
                      ${cur.engineeringDecisions.map((d) => `
                        <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;border-left:3px solid #6366f1;">
                          <strong style="color:var(--ink-primary);">${esc(d.q)}</strong>
                          <span style="line-height:1.6;">${esc(d.a)}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                <div class="flex-col gap-2">
                  <strong class="text-sm">🛠 16 Hạng mục Triển khai Chuẩn Kỹ sư (từ Spec → Schematic → Firmware → 4-Layer PCB → Bring-up)</strong>
                  ${(cur.sixteenSteps || []).map((st) => `
                    <div class="card card-muted text-xs" style="padding:0.75rem;border-left:3px solid var(--accent-primary);">
                      <strong>${esc(st.step)}:</strong> ${esc(st.detail)}
                    </div>
                  `).join('')}
                </div>

                ${cur.commonFailureModes && cur.commonFailureModes.length ? `
                  <div class="card card-muted text-xs flex-col gap-1" style="padding:0.85rem;border-left:4px solid #d97706;">
                    <strong class="text-sm">⚠ Các Chế độ Hỏng hóc Kinh điển &amp; Hướng Mở rộng</strong>
                    <ul style="margin:0.25rem 0;padding-left:1.2rem;line-height:1.6;">
                      ${cur.commonFailureModes.map((f) => `<li>${esc(f)}</li>`).join('')}
                    </ul>
                    ${cur.possibleImprovements && cur.possibleImprovements.length ? `
                      <div class="mt-1"><strong>🚀 Cải tiến tiếp theo:</strong> ${esc(cur.possibleImprovements.join(' · '))}</div>
                    ` : ''}
                  </div>
                ` : ''}

                <div class="card flex-col gap-2" style="background:var(--accent-primary-soft);border-color:var(--accent-primary-border);">
                  <strong class="text-sm">✅ Nghiệm thu 6 Cột mốc Capstone (Không đánh dấu khi chưa kiểm chứng Datasheet &amp; Tính toán!)</strong>
                  ${(cur.milestones || []).map((m, mi) => {
                    const key = `${cur.id}:${mi}`;
                    const done = Boolean(msState[key]);
                    return `
                      <label class="flex items-start gap-2 text-xs" style="cursor:pointer;">
                        <input type="checkbox" data-proj-ms="${esc(key)}" ${done ? 'checked' : ''} style="margin-top:2px;" />
                        <span style="${done ? 'text-decoration:line-through;opacity:0.75;' : ''}">${esc(m)}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              ` : `
                <div class="grid-2" style="gap:0.85rem;">
                  <div class="card card-muted text-xs flex-col gap-2" style="padding:0.85rem;">
                    <div><strong>Đặc tả yêu cầu:</strong> ${esc(cur.specs)}</div>
                    <div><strong>Kiến trúc phần cứng:</strong> ${esc(cur.architecture)}</div>
                    <div><strong>Linh kiện tham chiếu:</strong> ${esc(cur.components)}</div>
                    <div><strong>Thiết kế Firmware:</strong> ${esc(cur.firmware)}</div>
                  </div>
                  <div class="card card-muted text-xs flex-col gap-2" style="padding:0.85rem;">
                    <div><strong>Thiết kế PCB:</strong> ${esc(cur.pcb)}</div>
                    <div><strong>Quy trình Bring-up &amp; Đo kiểm:</strong> ${esc(cur.bringup)}</div>
                    ${cur.expectedResults ? `<div><strong>Kết quả kỳ vọng định lượng:</strong> ${esc(cur.expectedResults)}</div>` : ''}
                    ${cur.implementationStages && cur.implementationStages.length ? `<div><strong>Giai đoạn triển khai:</strong> ${esc(cur.implementationStages.join(' → '))}</div>` : ''}
                  </div>
                </div>

                <div class="card card-muted text-xs flex-col gap-1" style="padding:0.9rem;border-left:4px solid var(--status-success);">
                  <strong class="text-sm" style="color:var(--status-success);">🧮 Tính toán Mạch &amp; Firmware Bắt buộc (Có số liệu &amp; đơn vị thực tế)</strong>
                  <div style="line-height:1.68;white-space:pre-line;">${esc(cur.calculations)}</div>
                </div>

                ${(cur.commonFailureModes && cur.commonFailureModes.length) || (cur.engineeringChecklist && cur.engineeringChecklist.length) ? `
                  <div class="grid-2" style="gap:0.85rem;">
                    ${cur.commonFailureModes && cur.commonFailureModes.length ? `
                      <div class="card card-muted text-xs flex-col gap-1" style="padding:0.85rem;border-left:4px solid #d97706;">
                        <strong>⚠ Chế độ Hỏng hóc Hay gặp (Failure Modes)</strong>
                        <ul style="margin:0.25rem 0 0;padding-left:1.15rem;line-height:1.58;">
                          ${cur.commonFailureModes.map((f) => `<li>${esc(f)}</li>`).join('')}
                        </ul>
                      </div>
                    ` : ''}
                    ${cur.engineeringChecklist && cur.engineeringChecklist.length ? `
                      <div class="card card-muted text-xs flex-col gap-1" style="padding:0.85rem;border-left:4px solid #6366f1;">
                        <strong>🔍 Engineering Review Checklist</strong>
                        <ul style="margin:0.25rem 0 0;padding-left:1.15rem;line-height:1.58;">
                          ${cur.engineeringChecklist.map((c) => `<li>${esc(c)}</li>`).join('')}
                        </ul>
                        ${cur.possibleImprovements && cur.possibleImprovements.length ? `<div class="mt-1 text-muted"><strong>🚀 Hướng nâng cấp:</strong> ${esc(cur.possibleImprovements.join(' · '))}</div>` : ''}
                      </div>
                    ` : ''}
                  </div>
                ` : ''}

                <div class="card flex-col gap-2" style="background:var(--accent-primary-soft);border-color:var(--accent-primary-border);">
                  <strong class="text-sm">✅ Hồ sơ nghiệm thu dự án:</strong>
                  ${(cur.deliverables || []).map((d, di) => {
                    const key = `${cur.id}:${di}`;
                    const done = Boolean(msState[key]);
                    return `
                      <label class="flex items-start gap-2 text-xs" style="cursor:pointer;">
                        <input type="checkbox" data-proj-ms="${esc(key)}" ${done ? 'checked' : ''} style="margin-top:2px;" />
                        <span style="${done ? 'text-decoration:line-through;opacity:0.75;' : ''}">${esc(d)}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              `}
            </article>
          ` : ''}
        </div>
      `;

      panel.querySelectorAll('[data-pidx]').forEach((b) => b.addEventListener('click', () => {
        activeProjIdx = Number(b.getAttribute('data-pidx')); paintProjects(panel);
      }));
      panel.querySelectorAll('[data-proj-ms]').forEach((chk) => {
        chk.addEventListener('change', () => {
          store.toggleProjectMilestone(chk.getAttribute('data-proj-ms'));
          paintProjects(panel);
        });
      });
      panel.querySelectorAll('[data-proj-calc]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.navigate) window.LexiApp.navigate('practice', { tab: 'calculators', calcId: b.getAttribute('data-proj-calc') });
      }));
      panel.querySelectorAll('[data-proj-debug]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.navigate) window.LexiApp.navigate('practice', { tab: 'debugging', debugId: b.getAttribute('data-proj-debug') });
      }));
      panel.querySelectorAll('[data-proj-lesson]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.navigate) window.LexiApp.navigate('embedded', { tab: 'roadmap', lessonId: b.getAttribute('data-proj-lesson') });
      }));
      panel.querySelectorAll('[data-proj-pcb]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.navigate) window.LexiApp.navigate('embedded', { tab: 'pcb', sub: 'levels' });
      }));
    }

    function paintLms(panel) {
      const lms = (store.getLmsState && store.getLmsState()) || { notes: [], bookmarks: {}, history: [] };
      const comp = (store.getLmsCompetencySummary && store.getLmsCompetencySummary()) || { weakDomains: [], masteredDomains: [], passedExercises: 0, totalExercises: 0, labChecksDone: 0, projMilestonesDone: 0 };
      const bookmarksList = Object.values(lms.bookmarks || {});

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <!-- 6-Question Competency Diagnostic -->
          <section class="card flex-col gap-3">
            <h3 class="card-title">📊 Đánh giá Năng lực Thực chất 3 Học viện (Không tự gán Band/Cấp độ ảo)</h3>
            <div class="grid-3" style="gap:0.75rem;">
              <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;">
                <strong style="color:var(--status-success);">✓ Đã nắm vững (${comp.masteredDomains.length})</strong>
                <span>${comp.masteredDomains.length ? esc(comp.masteredDomains.join(' · ')) : 'Hoàn thành bài kiểm tra ≥ 75% để mở khóa xác nhận nắm vững.'}</span>
              </div>
              <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;">
                <strong style="color:var(--status-error);">⚠ Còn yếu / Cần ôn lại (${comp.weakDomains.length})</strong>
                <span>${comp.weakDomains.length ? esc(comp.weakDomains.join(' · ')) : 'Chưa có chủ đề dưới 70% — hãy làm thêm bài tập đa dạng để hệ thống đo chính xác!'}</span>
              </div>
              <div class="card card-muted text-xs flex-col gap-1" style="padding:0.8rem;">
                <strong style="color:var(--accent-primary);">🔬 Tiến độ Thực hành &amp; Dự án</strong>
                <span>Bài tập đạt: <strong>${comp.passedExercises}/${comp.totalExercises}</strong> · Tiêu chí Lab: <strong>${comp.labChecksDone}</strong> · Cột mốc Dự án: <strong>${comp.projMilestonesDone}</strong></span>
              </div>
            </div>
          </section>

          <!-- Personal Notes CRUD -->
          <section class="card flex-col gap-3">
            <h3 class="card-title">📝 Ghi chú Học tập Cá nhân (${(lms.notes || []).length})</h3>
            <form id="lms-note-form" class="flex-col gap-2">
              <div class="grid-2" style="gap:0.65rem;">
                <select id="lms-note-ac" class="select">
                  <option value="english">🇬🇧 IELTS &amp; English</option>
                  <option value="embedded">⚡ Embedded Systems</option>
                  <option value="pcb">🔌 Electronics &amp; PCB</option>
                </select>
                <input id="lms-note-topic" class="input" required maxlength="80" placeholder="Chủ đề (VD: Công thức CAN Timing / Bẫy TFNG)" />
              </div>
              <textarea id="lms-note-text" class="textarea" required maxlength="1500" style="min-height:80px;" placeholder="Ghi lại công thức, lỗi từng gặp, thông số datasheet hoặc lưu ý của riêng bạn..."></textarea>
              <div><button type="submit" class="btn btn-sm btn-primary">💾 Lưu ghi chú (tự đồng bộ Cloud)</button></div>
            </form>
            ${(lms.notes || []).length ? `
              <div class="flex-col gap-2">
                ${lms.notes.map((n) => `
                  <div class="card card-muted flex items-start justify-between gap-2" style="padding:0.75rem;">
                    <div class="flex-col gap-1" style="flex:1;min-width:0;">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge badge-blue">${n.academy === 'embedded' ? '⚡ Embedded' : n.academy === 'pcb' ? '🔌 PCB' : '🇬🇧 IELTS'}</span>
                        <strong class="text-sm">${esc(n.topic)}</strong>
                        <span class="text-xs text-muted">${new Date(n.updatedAt).toLocaleDateString('vi-VN')}</span>
                      </div>
                      <div class="text-xs" style="white-space:pre-line;line-height:1.6;">${esc(n.text)}</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-ghost text-error" data-del-note="${esc(n.id)}">✕</button>
                  </div>
                `).join('')}
              </div>
            ` : '<p class="text-xs text-muted">Chưa có ghi chú nào. Hãy thêm ghi chú đầu tiên ở trên!</p>'}
          </section>

          <!-- Bookmarks & History -->
          <div class="grid-2" style="gap:1rem;">
            <section class="card flex-col gap-2">
              <h3 class="card-title">★ Dấu trang Đã lưu (${bookmarksList.length})</h3>
              ${bookmarksList.length ? bookmarksList.map((bm) => `
                <div class="lb-row">
                  <div class="flex-col" style="min-width:0;">
                    <span class="text-xs font-semibold">${esc(bm.title)}</span>
                    <span class="text-xs text-muted">${esc(bm.kind)}</span>
                  </div>
                  <div class="flex gap-1">
                    <button type="button" class="btn btn-sm btn-ghost" data-open-bm="${esc(bm.id)}">Mở →</button>
                    <button type="button" class="btn btn-sm btn-ghost text-error" data-rm-bm="${esc(bm.id)}">✕</button>
                  </div>
                </div>
              `).join('') : '<p class="text-xs text-muted">Bấm biểu tượng ☆ ở bất kỳ chuyên đề, bài tập hay Lab nào để lưu vào đây.</p>'}
            </section>

            <section class="card flex-col gap-2">
              <h3 class="card-title">🕒 Lịch sử Học tập &amp; Đánh giá (${(lms.history || []).length})</h3>
              ${(lms.history || []).length ? lms.history.slice(0, 12).map((h) => `
                <div class="lb-row">
                  <div class="flex-col" style="min-width:0;">
                    <span class="text-xs font-semibold">${esc(h.title)}</span>
                    <span class="text-xs text-muted">${esc(h.kind)} · ${new Date(h.date).toLocaleDateString('vi-VN')}</span>
                  </div>
                  <span class="badge ${h.score >= 75 ? 'badge-green' : 'badge-amber'}">${h.score != null ? `${h.score}%` : '✓'}</span>
                </div>
              `).join('') : '<p class="text-xs text-muted">Lịch sử bài tập, lab và cột mốc dự án sẽ tự động ghi lại tại đây.</p>'}
            </section>
          </div>
        </div>
      `;

      const form = panel.querySelector('#lms-note-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const ac = panel.querySelector('#lms-note-ac').value;
          const topic = panel.querySelector('#lms-note-topic').value.trim();
          const text = panel.querySelector('#lms-note-text').value.trim();
          if (!topic || !text) return;
          store.addLmsNote({ academy: ac, topic, text });
          if (window.LexiApp.ui) window.LexiApp.ui.toast('Đã lưu ghi chú cá nhân!', 'success');
          paintLms(panel);
        });
      }
      panel.querySelectorAll('[data-del-note]').forEach((b) => b.addEventListener('click', () => {
        store.deleteLmsNote(b.getAttribute('data-del-note')); paintLms(panel);
      }));
      panel.querySelectorAll('[data-rm-bm]').forEach((b) => b.addEventListener('click', () => {
        store.toggleLmsBookmark({ id: b.getAttribute('data-rm-bm') }); paintLms(panel);
      }));
      panel.querySelectorAll('[data-open-bm]').forEach((b) => b.addEventListener('click', () => {
        const bm = (lms.bookmarks || {})[b.getAttribute('data-open-bm')];
        if (bm && bm.route) window.LexiApp.navigate(bm.route, bm.params || {});
      }));
    }

    function paint() {
      container.innerHTML = `
        <div class="flex-col gap-5">
          <section class="lb-hero-banner">
            <div class="flex-col gap-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="auth-hero-pill">🎓 3-Academy Engineering &amp; IELTS LMS</span>
                <span class="auth-hero-pill">Deep Theory → Exercises → Practical Lab → Real Project → Assessment</span>
              </div>
              <h2 style="margin:0.2rem 0 0;font-size:1.4rem;color:#fff;">Học viện 3 Trụ cột · Bài tập Đa dạng · Phòng Lab &amp; Dự án Capstone</h2>
              <p class="text-xs" style="opacity:0.92;margin:0;">IELTS A0→8.0+ (6 Giai đoạn) · Embedded Systems (30 Chuyên đề) · Electronics &amp; PCB Design (28 Chuyên đề) · 12 Lab Thực hành · Capstone STM32F103+F407 CAN/BLE/TFT/PCB 4 Lớp.</p>
            </div>
          </section>

          <div class="tabs" role="tablist" aria-label="Các phân hệ Học viện & LMS">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'map' ? 'active' : ''}" data-ac-tab="map">🗺 Bản đồ 3 Học viện</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'exercises' ? 'active' : ''}" data-ac-tab="exercises">🧪 Bài tập Đa dạng (7 loại)</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'labs' ? 'active' : ''}" data-ac-tab="labs">🔬 12 Phòng Lab Thực hành</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'projects' ? 'active' : ''}" data-ac-tab="projects">🏗 Dự án 4 Cấp &amp; Capstone</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'lms' ? 'active' : ''}" data-ac-tab="lms">📓 LMS (Ghi chú · Dấu trang · Năng lực)</button>
          </div>

          <div id="academy-hub-panel"></div>
        </div>
      `;

      container.querySelectorAll('[data-ac-tab]').forEach((b) => b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-ac-tab'); paint();
      }));

      const panel = container.querySelector('#academy-hub-panel');
      if (activeTab === 'map') paintMap(panel);
      else if (activeTab === 'exercises') {
        if (window.LexiApp.components && window.LexiApp.components.exerciseEngine) {
          window.LexiApp.components.exerciseEngine.render(panel, { academy: mapAcademy === 'english' || mapAcademy === 'embedded' || mapAcademy === 'pcb' ? 'ALL' : 'ALL' });
        }
      }
      else if (activeTab === 'labs') paintLabs(panel);
      else if (activeTab === 'projects') paintProjects(panel);
      else paintLms(panel);
    }

    paint();
  }

  window.LexiApp.views.academy = { render };
})();
