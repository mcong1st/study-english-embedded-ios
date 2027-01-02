window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtRich(str) {
    return esc(str)
      .replace(/`([^`]+)`/g, '<code class="emb-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function copyToClipboard(text, msg) {
    const done = () => {
      if (window.LexiApp.ui && window.LexiApp.ui.toast) {
        window.LexiApp.ui.toast(msg || 'Đã sao chép vào bộ nhớ tạm!', 'success');
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    ta.remove();
  }

  function scrollTopNow() {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function render(container, params) {
    const store = window.LexiApp.store;
    const data = window.LexiApp.EMBEDDED_DATA;
    const deepData = window.LexiApp.EMBEDDED_DEEP_THEORY || { lessons: {}, vibeFramework: null };
    const labsData = window.LexiApp.EMBEDDED_CODING_LABS || [];
    const lessonPages = window.LexiApp.EMBEDDED_LESSON_PAGES || null;
    const ivKit = window.LexiApp.EMBEDDED_INTERVIEW_KIT || { questions: [], handbooks: [] };
    const pcbData = window.LexiApp.EMBEDDED_PCB_ACADEMY || null;
    const pcbTextbook = window.LexiApp.EMBEDDED_PCB_TEXTBOOK || {};
    if (!data) {
      container.innerHTML = '<div class="card"><p>Không tải được dữ liệu Kỹ thuật Nhúng.</p></div>';
      return;
    }

    const flatLessons = [];
    data.phases.forEach((p) => {
      p.lessons.forEach((l, li) => {
        flatLessons.push({
          phase: p,
          lesson: l,
          phaseIdx: li + 1,
          phaseTotal: p.lessons.length,
          globalIdx: flatLessons.length + 1
        });
      });
    });

    let activeTab = (params && params.tab) || 'roadmap';
    let roadmapSub = (params && params.tab === 'roadmap' && params.sub) || 'lessons'; // 'lessons' | 'handbooks' | 'gate' | 'resources'
    let pcbSub = (params && params.tab === 'pcb' && params.sub) || 'levels'; // 'levels' | 'stackup' | 'eda' | 'calc' | 'checklist'
    let pcbStackupTab = 'all'; // 'all' | 'em' | '2L' | '4L' | '6L' | '8L' | 'rules'
    let pcbLevelFilter = 'pcb-l1';
    let pcbCalcCurr = 1.5;
    let pcbCalcOz = 1;
    let pcbCalcTemp = 10;
    let pcbCalcVolt = 12;
    let pcbCalcLen = 50;
    let trackFilter = (params && params.track) || 'all';
    let swSubTab = 'software'; // 'software' | 'kits'
    let swGroup = 'all';
    let projSubTab = 'all'; // 'all' | 'A' | 'B' | 'tips'
    let schedSubTab = 'daily'; // 'daily' | 'day7' | 'months18'
    let engSub = (params && params.tab === 'english' && params.sub) || 'vocab';
    let vocabSearch = '';
    let quizStage = 'all';
    let quizUnsolvedOnly = false;
    let quizMiniIds = null; // null = full bank; array of 15 IDs = randomized mini-test
    let quizAnswers = {};
    let hbStage = 'all';
    let ivCat = 'all';
    let ivLevel = 'all';
    let ivSearch = (params && params.tab === 'interview' && params.search) || '';
    let ivShowAll = false;
    const ivOpen = {};
    let labStage = 'all';
    let labDiff = 'all';
    let selectedLessonId = (params && params.lessonId) || null;
    let selectedLabId = (params && params.labId) || null;
    let lessonSubTab = 'theory'; // 'theory' | 'code' | 'pitfalls' | 'check' | 'all'
    let labSubTab = 'tier1'; // 'tier1' | 'tier2' | 'tier3' | 'all'
    let labReturnLessonId = null;
    const unsavedLabDrafts = {};
    const selfCheckOpen = {};
    const openPhases = { E1: true, E2: true };
    if (params && params.phaseId) openPhases[params.phaseId] = true;
    if (selectedLessonId) {
      const hit = flatLessons.find((x) => x.lesson.id === selectedLessonId);
      if (hit) openPhases[hit.phase.id] = true;
    }

    function existingVocabSet() {
      const all = store.getAllVocab ? store.getAllVocab() : [];
      return new Set(all.map((w) => String(w.word || '').trim().toLowerCase()));
    }

    function renderHero(summary) {
      const hbLen = (ivKit.handbooks || []).length;
      return `
        <section class="emb-hero">
          <div>
            <span class="emb-hero-kicker">GIA SƯ CÁ NHÂN • CỐT LÕI CHUYÊN SÂU → PCB 2-4-6-8 LỚP → CODE TAY → PHỎNG VẤN</span>
            <h2>Kỹ thuật &amp; Lập trình Nhúng Toàn Diện (A → B)</h2>
            <p>Trọn bộ <strong>${summary.lessonsTotal} trang Giáo trình + ${hbLen} Sổ tay chuẩn quốc tế</strong>, <strong>Học viện PCB 12 Cấp &amp; Stackup 2-4-6-8 Lớp (EasyEDA·KiCad·Altium·Cadence)</strong>, <strong>${summary.labsTotal} Bài Code</strong>, <strong>${summary.quizTotal} Quiz</strong> và <strong>${summary.interviewTotal} Phỏng vấn</strong>.</p>
            <div class="emb-hero-actions">
              <button type="button" class="emb-hero-btn primary" data-open-handbooks="1">📓 ${hbLen} Sổ tay &amp; ${summary.lessonsTotal} Bài Lý thuyết</button>
              <button type="button" class="emb-hero-btn" data-emb-tab="pcb">🔌 PCB 12 Cấp · Stackup 2-4-6-8L</button>
              <button type="button" class="emb-hero-btn" data-emb-tab="labs">💻 ${summary.labsTotal} Bài Code (${summary.labsDone}/${summary.labsTotal})</button>
              <button type="button" class="emb-hero-btn" data-emb-tab="interview">🎯 ${summary.interviewTotal} Phỏng Vấn</button>
              <button type="button" class="emb-hero-btn" data-emb-tab="quiz">⚡ Quiz (${summary.quizSolved}/${summary.quizTotal})</button>
              <a class="emb-hero-btn" href="${esc(data.pdfUrl)}" target="_blank" rel="noopener" download>⬇ PDF</a>
            </div>
          </div>
          <div class="emb-hero-stats">
            <div class="emb-stat-pill">
              <strong>${summary.lessonsDone}/${summary.lessonsTotal}</strong>
              <span>Bài Lý thuyết sâu (${summary.lessonsPct}%)</span>
            </div>
            <div class="emb-stat-pill">
              <strong>${summary.labsDone}/${summary.labsTotal}</strong>
              <span>Bài tập Code tay xong</span>
            </div>
            <div class="emb-stat-pill">
              <strong>${summary.interviewDone}/${summary.interviewTotal}</strong>
              <span>Câu Phỏng vấn đã luyện</span>
            </div>
            <div class="emb-stat-pill">
              <strong>${summary.quizSolved}/${summary.quizTotal}</strong>
              <span>Quiz đúng · Đồ án ${summary.projectsDone}/${summary.projectsTotal}</span>
            </div>
          </div>
        </section>
      `;
    }

    function renderVibeBanner() {
      const vf = deepData.vibeFramework;
      if (!vf) return '';
      return `
        <details class="card" style="border-left:4px solid #6366f1;">
          <summary style="cursor:pointer; font-weight:700; font-size:0.93rem; color:var(--ink-primary);">
            🧭 ${esc(vf.title)} <span class="badge badge-blue" style="margin-left:6px;">Bấm xem nguyên tắc</span>
          </summary>
          <div class="flex-col gap-3 mt-3">
            <div class="emb-vibe-grid">
              ${vf.stages.map((st) => `
                <div class="emb-vibe-step">
                  <div class="flex items-center justify-between gap-2 flex-wrap mb-1">
                    <strong class="text-sm">${esc(st.step)}</strong>
                    <span class="badge badge-cyan">${esc(st.badge)}</span>
                  </div>
                  <p class="text-xs text-muted" style="margin:0; line-height:1.55;">${esc(st.desc)}</p>
                </div>
              `).join('')}
            </div>
            <div class="emb-pitfall-box">
              <strong>⚠ 4 điểm AI (Vibe Coding) hay sai nhất trong Nhúng — Bạn PHẢI tự soát:</strong>
              <ul style="margin:0.35rem 0 0 0; padding-left:1.1rem; line-height:1.5;">
                ${vf.redFlags.map((rf) => `<li>${esc(rf)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </details>
      `;
    }

    function renderRoadmapTab(embState, summary) {
      const flowNodes = [
        ...data.phases.filter((p) => p.track === 'A').map((p) => {
          const done = p.lessons.filter((l) => embState.lessons[l.id]).length;
          return `<button type="button" class="emb-flow-node" data-jump-phase="${esc(p.id)}">
            <div class="emb-flow-code">${esc(p.id)}</div>
            <div class="emb-flow-title">${esc(p.code.split('·')[1] || p.code)}</div>
            <div class="emb-flow-pct">${done}/${p.lessons.length} bài</div>
          </button>`;
        }),
        `<button type="button" class="emb-flow-node gate" data-jump-gate="1">
          <div class="emb-flow-code">CỔNG A→B</div>
          <div class="emb-flow-title">Kiểm định</div>
          <div class="emb-flow-pct">${summary.gateDone}/${summary.gateTotal} tiêu chí</div>
        </button>`,
        ...data.phases.filter((p) => p.track === 'B').map((p) => {
          const done = p.lessons.filter((l) => embState.lessons[l.id]).length;
          return `<button type="button" class="emb-flow-node track-b" data-jump-phase="${esc(p.id)}">
            <div class="emb-flow-code">${esc(p.id)}</div>
            <div class="emb-flow-title">${esc(p.code.split('·')[1] || p.code)}</div>
            <div class="emb-flow-pct">${done}/${p.lessons.length} bài</div>
          </button>`;
        })
      ].join('');

      const visiblePhases = data.phases.filter((p) => {
        if (trackFilter === 'A') return p.track === 'A';
        if (trackFilter === 'B') return p.track === 'B';
        if (trackFilter === 'gate') return false;
        return true;
      });

      const phasesHtml = visiblePhases.map((p) => {
        const done = p.lessons.filter((l) => embState.lessons[l.id]).length;
        const pct = Math.round((done / Math.max(1, p.lessons.length)) * 100);
        const isOpen = Boolean(openPhases[p.id]);
        return `
          <details class="emb-phase-card ${p.track === 'B' ? 'track-b' : 'track-a'}" id="emb-phase-${esc(p.id)}" data-phase-box="${esc(p.id)}" ${isOpen ? 'open' : ''}>
            <summary class="emb-phase-summary">
              <div style="flex:1; min-width:240px;">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge ${p.track === 'B' ? 'badge-blue' : 'badge-cyan'}">${esc(p.code)}</span>
                  <span class="badge">${esc(p.hours)}</span>
                  <span class="badge ${pct === 100 ? 'badge-green' : 'badge-amber'}">${done}/${p.lessons.length} bài (${pct}%)</span>
                </div>
                <h3 class="card-title mt-2" style="margin-bottom:0.2rem;">${esc(p.title)}</h3>
                <p class="text-xs text-muted" style="margin:0;"><strong>Mục tiêu:</strong> ${esc(p.goal)}</p>
              </div>
              <div style="min-width:150px;">
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                <div class="text-xs text-tertiary mt-1">Bấm để mở/thu gọn bài học</div>
              </div>
            </summary>
            <div class="emb-phase-body">
              ${p.lessons.map((l, li) => {
                const checked = Boolean(embState.lessons[l.id]);
                const stageKey = p.id.startsWith('B2') ? 'B2' : p.id;
                const relatedLabsCount = labsData.filter((lb) => lb.stage === stageKey).length;
                return `
                  <article class="emb-lesson-item clickable ${checked ? 'done' : ''}" data-open-lesson="${esc(l.id)}" role="button" tabindex="0">
                    <div class="emb-lesson-top">
                      <div class="emb-check-label">
                        <input type="checkbox" data-toggle-lesson="${esc(l.id)}" ${checked ? 'checked' : ''} aria-label="Đánh dấu đã học ${esc(l.title)}" />
                        <span class="emb-lesson-title">${li + 1}. ${esc(l.title)}</span>
                      </div>
                      <span class="badge ${checked ? 'badge-green' : 'badge-blue'}">${esc(l.tag)}</span>
                    </div>
                    <div class="emb-lesson-desc">${esc(l.desc)}</div>
                    <div class="emb-lesson-footer-row">
                      <span class="emb-code" style="max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${esc(l.formula)}</span>
                      <div class="flex items-center gap-2 flex-wrap">
                        ${relatedLabsCount > 0 ? `<span class="text-xs text-tertiary">💻 ${relatedLabsCount} Lab</span>` : ''}
                        <span class="emb-open-cta">📖 Mở trang bài giảng chi tiết →</span>
                      </div>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          </details>
        `;
      }).join('');

      const gateReady = summary.gateDone >= 5;
      const gateHtml = (trackFilter === 'all' || trackFilter === 'gate') ? `
        <section class="emb-gate-card flex-col gap-3" id="emb-gate-section">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 class="card-title" style="margin:0;">Cổng Kiểm Định Chuyển Tiếp A → B</h3>
              <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Chỉ nên bước sang Hướng B (Embedded Linux &amp; IELTS) khi bạn tích đủ tối thiểu <strong>5 / 6 tiêu chí</strong> dưới đây.</p>
            </div>
            <span class="badge ${gateReady ? 'badge-green' : 'badge-amber'}">${gateReady ? '✓ ĐẠT CHUẨN LÊN HƯỚNG B!' : `Đã đạt ${summary.gateDone}/${summary.gateTotal} tiêu chí`}</span>
          </div>
          <div class="flex-col gap-2">
            ${data.gateCriteria.map((g) => {
              const ok = Boolean(embState.gate[g.id]);
              return `
                <label class="checklist-item ${ok ? 'done' : ''}" style="cursor:pointer;">
                  <div class="flex items-start gap-2">
                    <input type="checkbox" data-toggle-gate="${esc(g.id)}" ${ok ? 'checked' : ''} style="margin-top:3px; width:16px; height:16px; accent-color:var(--status-success);" />
                    <div>
                      <div class="font-semibold text-sm">${esc(g.title)}</div>
                      <div class="text-xs text-muted">${esc(g.desc)}</div>
                    </div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </section>
      ` : '';

      const resourcesHtml = `
        <section class="card flex-col gap-3">
          <h3 class="card-title" style="margin:0;">Kho Tài liệu Chọn lọc &amp; Quy tắc Gỡ lỗi 3 Bước</h3>
          <div class="emb-table-wrap">
            <table class="emb-table">
              <thead><tr><th>Giai đoạn</th><th>Sách &amp; Tài liệu gối đầu giường</th><th>Kênh YouTube &amp; Website uy tín</th></tr></thead>
              <tbody>
                ${data.resources.map((r) => `
                  <tr>
                    <td><strong>${esc(r.area)}</strong></td>
                    <td>${esc(r.books)}</td>
                    <td>${esc(r.channels)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
          <div class="emb-meta-box" style="background:var(--accent-amber-soft); border-color:var(--accent-amber-border);">
            <strong>Quy tắc gỡ lỗi 3 bước của dân Nhúng (khi mạch không chạy — đừng đoán mò sửa code ngay!):</strong>
            <span>(1) Đo nguồn &amp; thông mạch bằng đồng hồ vạn năng → (2) Soi sóng thực tế (UART/I2C/SPI/PWM) bằng Logic Analyzer → (3) Đối chiếu từng bit thanh ghi với Reference Manual.</span>
          </div>
        </section>
      `;

      const handbooks = ivKit.handbooks || [];
      const hbStages = ['all', 'E1', 'E2', 'E3', 'E4', 'E5', 'B2'];
      const filteredHandbooks = handbooks.filter((hb) => hbStage === 'all' || hb.stage === hbStage);
      const handbooksHtml = `
        <div class="flex-col gap-4">
          <section class="card card-accent flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title" style="margin:0;">📓 Kho ${handbooks.length} Sổ tay Tài liệu Lý thuyết Trọng tâm (Đi Đúng Hướng · Không Lan Man)</h3>
                <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Gồm La bàn định hướng tránh học lan man, quy trình đọc Datasheet 15 phút, công thức nguồn/PCB/thanh ghi, giao thức FSM, đo kiểm &amp; tiêu chuẩn đi làm. Bấm các nút bên dưới mỗi sổ tay để mở thẳng <strong>Trang Bài Giảng Chi Tiết</strong>!</p>
              </div>
              <span class="badge badge-cyan">Hiển thị: ${filteredHandbooks.length}/${handbooks.length} sổ tay</span>
            </div>
            <div class="tabs sub-tabs" role="tablist" aria-label="Lọc Sổ tay Lý thuyết theo chặng">
              ${hbStages.map((st) => {
                const cnt = st === 'all' ? handbooks.length : handbooks.filter((h) => h.stage === st).length;
                return `<button type="button" role="tab" class="tab-btn ${hbStage === st ? 'active' : ''}" data-hb-stage="${st}">${st === 'all' ? `Tất cả (${cnt})` : `${st} (${cnt})`}</button>`;
              }).join('')}
            </div>
          </section>
          ${filteredHandbooks.map((hb) => `
            <section class="card flex-col gap-3" style="border-left:4px solid ${hb.stage === 'B2' ? '#6366f1' : 'var(--accent-cyan)'};">
              <div class="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${hb.stage === 'B2' ? 'badge-blue' : 'badge-cyan'}">${esc(hb.stage)} · ${esc(hb.badge)}</span>
                    <span class="badge">${hb.lessonIds.length} bài giảng liên kết</span>
                  </div>
                  <h4 class="card-title mt-2" style="margin-bottom:0.2rem;">${esc(hb.title)}</h4>
                  <p class="text-xs text-muted" style="margin:0;">${fmtRich(hb.summary)}</p>
                </div>
              </div>
              <div class="emb-table-wrap">
                <table class="emb-table">
                  <thead><tr>${hb.tableHeaders.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>
                    ${hb.tableRows.map((row) => `
                      <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-xs font-semibold text-muted">📖 Mở bài giảng đầy đủ:</span>
                ${hb.lessonIds.map((lid) => {
                  const found = flatLessons.find((x) => x.lesson.id === lid);
                  if (!found) return '';
                  const shortTitle = found.lesson.title.length > 36 ? found.lesson.title.slice(0, 36) + '…' : found.lesson.title;
                  return `<button type="button" class="btn btn-sm btn-ghost" data-open-lesson="${esc(lid)}">${esc(found.phase.id)}.${found.phaseIdx}: ${esc(shortTitle)} →</button>`;
                }).join('')}
              </div>
            </section>
          `).join('')}
        </div>
      `;

      return `
        <div class="flex-col gap-4">
          ${renderVibeBanner()}
          <div class="tabs sub-tabs" role="tablist" aria-label="Mục con Lộ trình Nhúng">
            <button type="button" role="tab" class="tab-btn ${roadmapSub === 'lessons' ? 'active' : ''}" data-roadmap-sub="lessons">📖 ${flatLessons.length} Bài giảng chi tiết</button>
            <button type="button" role="tab" class="tab-btn ${roadmapSub === 'handbooks' ? 'active' : ''}" data-roadmap-sub="handbooks">📓 ${handbooks.length} Sổ tay Lý thuyết</button>
            <button type="button" role="tab" class="tab-btn ${roadmapSub === 'gate' ? 'active' : ''}" data-roadmap-sub="gate">🚧 Cổng Kiểm định A→B (${summary.gateDone}/${summary.gateTotal})</button>
            <button type="button" role="tab" class="tab-btn ${roadmapSub === 'resources' ? 'active' : ''}" data-roadmap-sub="resources">📚 Kho Sách &amp; Gỡ lỗi 3 bước</button>
          </div>
          ${roadmapSub === 'lessons' ? `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title" style="margin:0;">Bản đồ Luồng Học Nhúng 18 Tháng (Bấm vào BẤT KỲ bài nào để chuyển sang Trang Bài Giảng Chi Tiết!)</h3>
                <div class="flex gap-2 flex-wrap">
                  ${[
                    ['all', 'Tất cả (A → B)'],
                    ['A', 'Hướng A (T1–12)'],
                    ['B', 'Hướng B (T13–18)']
                  ].map(([val, lbl]) => `<button type="button" class="btn btn-sm ${trackFilter === val ? 'btn-primary' : 'btn-ghost'}" data-track-filter="${val}">${lbl}</button>`).join('')}
                </div>
              </div>
              <div class="emb-flow-strip">${flowNodes}</div>
            </section>
            ${phasesHtml}
          ` : roadmapSub === 'handbooks' ? handbooksHtml : roadmapSub === 'gate' ? gateHtml : resourcesHtml}
        </div>
      `;
    }

    function renderLessonDetailPage(embState) {
      const idx = flatLessons.findIndex((x) => x.lesson.id === selectedLessonId);
      if (idx < 0) {
        selectedLessonId = null;
        return '';
      }
      const entry = flatLessons[idx];
      const prevEntry = idx > 0 ? flatLessons[idx - 1] : null;
      const nextEntry = idx < flatLessons.length - 1 ? flatLessons[idx + 1] : null;
      const { phase, lesson, phaseIdx, phaseTotal, globalIdx } = entry;
      const checked = Boolean(embState.lessons[lesson.id]);
      const model = lessonPages ? lessonPages.getPageModel(phase, lesson) : {
        phase,
        lesson,
        deep: (deepData.lessons && deepData.lessons[lesson.id]) || null,
        extra: null,
        stageKey: phase.id.startsWith('B2') ? 'B2' : phase.id,
        labs: labsData.filter((lb) => lb.stage === (phase.id.startsWith('B2') ? 'B2' : phase.id)),
        quizzes: (data.quizBank || []).filter((q) => q.stage === (phase.id.startsWith('B2') ? 'B2' : phase.id)),
        steps: [],
        labChecklist: [lesson.lab]
      };
      const deep = model.deep;
      const extra = model.extra;
      const scOpen = Boolean(selfCheckOpen[lesson.id]);
      const showTheory = lessonSubTab === 'theory' || lessonSubTab === 'all';
      const showCode = lessonSubTab === 'code' || lessonSubTab === 'all';
      const showPitfalls = lessonSubTab === 'pitfalls' || lessonSubTab === 'all';
      const showCheck = lessonSubTab === 'check' || lessonSubTab === 'all';

      return `
        <div class="emb-page-shell">
          <div class="emb-page-topbar">
            <div class="flex items-center gap-2 flex-wrap">
              <button type="button" class="btn btn-sm btn-ghost" data-back-roadmap="1">← Quay lại Lộ trình (${flatLessons.length} bài)</button>
              <span class="badge ${phase.track === 'B' ? 'badge-blue' : 'badge-cyan'}">${esc(phase.code)}</span>
              <span class="badge">Bài ${phaseIdx}/${phaseTotal} · #${globalIdx}/${flatLessons.length}</span>
            </div>
            <button type="button" class="btn btn-sm ${checked ? 'btn-amber' : 'btn-primary'}" data-toggle-lesson-btn="${esc(lesson.id)}">
              ${checked ? '✓ Đã học xong bài này' : '○ Đánh dấu đã học xong'}
            </button>
          </div>

          <header class="emb-page-hero ${phase.track === 'B' ? 'track-b' : ''}">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="emb-hero-kicker" style="margin-bottom:0;">${esc(phase.id)} · ${esc(lesson.tag)}</span>
              <span class="badge" style="background:rgba(255,255,255,0.14); color:#f8fafc; border-color:rgba(255,255,255,0.25);">${esc(phase.title)}</span>
              ${(() => {
                const tbMeta = window.LexiApp.EMBEDDED_TEXTBOOK && window.LexiApp.EMBEDDED_TEXTBOOK[lesson.id];
                return tbMeta ? `<span class="badge" style="background:rgba(56,189,248,0.22); color:#e0f2fe; border-color:rgba(56,189,248,0.45);">📚 Giáo trình ${tbMeta.chapters.length} chương · ~${tbMeta.readMin || 12} phút đọc</span>` : '';
              })()}
            </div>
            <h2>${esc(lesson.title)}</h2>
            <p>${fmtRich(lesson.desc)}</p>
            <div class="emb-page-formula"><strong>Công thức / Thanh ghi / Lệnh lõi:</strong> ${esc(lesson.formula)}</div>
          </header>

          <div class="tabs sub-tabs" role="tablist" aria-label="Các mục trong trang bài giảng">
            <button type="button" role="tab" class="tab-btn ${lessonSubTab === 'theory' ? 'active' : ''}" data-lesson-sub="theory">📖 1. Giáo trình Lý thuyết &amp; Sơ đồ</button>
            <button type="button" role="tab" class="tab-btn ${lessonSubTab === 'code' ? 'active' : ''}" data-lesson-sub="code">💻 2. Code Tay &amp; Thực hành</button>
            <button type="button" role="tab" class="tab-btn ${lessonSubTab === 'pitfalls' ? 'active' : ''}" data-lesson-sub="pitfalls">⚠ 3. Lỗi &amp; Vibe Coding</button>
            <button type="button" role="tab" class="tab-btn ${lessonSubTab === 'check' ? 'active' : ''}" data-lesson-sub="check">🧠 4. Tự kiểm tra &amp; Lab (${model.labs.length})</button>
            <button type="button" role="tab" class="tab-btn ${lessonSubTab === 'all' ? 'active' : ''}" data-lesson-sub="all">📑 Xem tất cả</button>
          </div>

          ${showTheory && deep ? (() => {
            const tb = (window.LexiApp.EMBEDDED_TEXTBOOK && window.LexiApp.EMBEDDED_TEXTBOOK[lesson.id]) || null;
            const cd = lessonPages && lessonPages.coreDeepDives && lessonPages.coreDeepDives[lesson.id];
            const refs = (tb && tb.refs) || (cd && cd.refs) || (lessonPages && lessonPages.stageReferences && lessonPages.stageReferences[model.stageKey]) || [];
            return `
              ${tb ? `
                <nav class="emb-tb-toc" aria-label="Mục lục bài giảng chi tiết">
                  <span class="emb-tb-toc-label">📑 Mục lục giáo trình:</span>
                  <button type="button" class="emb-tb-toc-btn" data-scroll-sec="emb-sec-overview">Tổng quan &amp; Sơ đồ</button>
                  ${tb.chapters.map((ch, ci) => `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="emb-sec-ch-${ci + 1}">Chương ${ci + 1}</button>`).join('')}
                  ${tb.workedExample ? `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="emb-sec-worked">🧮 Ví dụ Tính toán</button>` : ''}
                  ${tb.realWorldDebug ? `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="emb-sec-debug">🔧 Gỡ lỗi Thực tế</button>` : ''}
                  ${extra && extra.tableRows && extra.tableRows.length ? `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="emb-sec-table">📋 Bảng Tra cứu</button>` : ''}
                </nav>
              ` : ''}

              <section class="emb-page-section" id="emb-sec-overview">
                <h3 class="emb-page-section-title">1. Tóm tắt Bản chất Hoạt động (Under the hood) &amp; Sơ đồ Trực quan</h3>
                <p class="emb-page-prose">${fmtRich(deep.mechanism)}</p>
                ${extra && extra.diagram ? `
                  <div>
                    <div class="text-xs font-semibold text-muted mb-1">Sơ đồ khối / Dạng sóng / Bản đồ bộ nhớ trực quan:</div>
                    <pre class="emb-diagram">${esc(extra.diagram)}</pre>
                  </div>
                ` : ''}
              </section>

              ${tb ? `
                <div class="flex-col gap-4">
                  ${tb.chapters.map((ch, ci) => `
                    <article class="emb-page-section emb-tb-chapter" id="emb-sec-ch-${ci + 1}">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge badge-blue">Phần ${ci + 1}/${tb.chapters.length}</span>
                        <h3 class="emb-page-section-title" style="margin:0;">${fmtRich(ch.title)}</h3>
                      </div>
                      <div class="emb-tb-body">
                        ${(ch.paragraphs || []).map((para) => `<p class="emb-tb-prose">${fmtRich(para).replace(/\n/g, '<br/>')}</p>`).join('')}
                      </div>
                    </article>
                  `).join('')}

                  ${tb.workedExample ? `
                    <section class="emb-page-section emb-tb-worked" id="emb-sec-worked">
                      <h3 class="emb-page-section-title" style="color:var(--status-success);">🧮 Ví dụ Tính toán / Áp dụng Thực tế (Số liệu &amp; Thông số Thật)</h3>
                      <p class="emb-tb-prose" style="margin:0;">${fmtRich(tb.workedExample).replace(/\n/g, '<br/>')}</p>
                    </section>
                  ` : ''}

                  ${tb.realWorldDebug ? `
                    <section class="emb-page-section emb-tb-debug" id="emb-sec-debug">
                      <h3 class="emb-page-section-title" style="color:#d97706;">🔧 Tình huống Lỗi Thực tế Trên Mạch &amp; Cách Bắt Bệnh Từng Bước</h3>
                      <p class="emb-tb-prose" style="margin:0;">${fmtRich(tb.realWorldDebug).replace(/\n/g, '<br/>')}</p>
                    </section>
                  ` : ''}

                  ${refs.length ? `
                    <section class="emb-meta-box" style="background:var(--bg-surface-muted); border-color:var(--border-strong); font-size:0.82rem; line-height:1.6;">
                      <strong>📚 Nguồn Giáo trình &amp; Application Note Chuẩn Quốc tế Tham khảo thêm:</strong>
                      <ul style="margin:0.3rem 0 0 0; padding-left:1.15rem;">
                        ${refs.map((r) => `<li>${esc(r)}</li>`).join('')}
                      </ul>
                    </section>
                  ` : ''}
                </div>
              ` : ''}
            `;
          })() : ''}

          ${showTheory && extra && extra.tableRows && extra.tableRows.length ? `
            <section class="emb-page-section" id="emb-sec-table">
              <h3 class="emb-page-section-title">2. ${esc(extra.tableTitle || 'Bảng Tra Cứu Trọng Tâm')}</h3>
              <div class="emb-table-wrap">
                <table class="emb-table">
                  <thead>
                    <tr>${extra.tableHeaders.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${extra.tableRows.map((row) => `
                      <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : ''}

          ${showTheory && model.steps && model.steps.length ? `
            <section class="emb-page-section">
              <h3 class="emb-page-section-title">3. Quy Trình Triển Khai &amp; Tư Duy Thực Chiến Từng Bước</h3>
              <ol class="emb-step-list">
                ${model.steps.map((st, si) => `
                  <li>
                    <span class="emb-step-num">${si + 1}</span>
                    <span>${fmtRich(st)}</span>
                  </li>
                `).join('')}
              </ol>
            </section>
          ` : ''}

          ${showCode && deep && deep.handCode ? `
            <section class="emb-page-section">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="emb-page-section-title">4. Code Tay Chuẩn Nguyên Lý (Đọc &amp; Gõ Lại Để Hiểu Từng Dòng)</h3>
                <button type="button" class="btn btn-sm btn-ghost" data-copy-deep="${esc(lesson.id)}">📋 Copy đoạn code</button>
              </div>
              <div class="emb-pre-wrap">
                <pre class="emb-pre">${esc(deep.handCode)}</pre>
              </div>
            </section>
          ` : ''}

          ${showCode ? `
            <section class="emb-page-section">
              <h3 class="emb-page-section-title">5. Bài Thực Hành Bắt Buộc &amp; Đo Kiểm (Lab Verification)</h3>
              <div class="emb-meta-box" style="background:var(--accent-cyan-soft); border-color:var(--accent-cyan-border); font-size:0.86rem;">
                <strong>Mục tiêu thực hành chính:</strong>
                <span>${fmtRich(lesson.lab)}</span>
              </div>
              <ol class="emb-step-list">
                ${model.labChecklist.map((item, ci) => `
                  <li>
                    <span class="emb-step-num" style="background:var(--status-success);">${ci + 1}</span>
                    <span>${fmtRich(item)}</span>
                  </li>
                `).join('')}
              </ol>
            </section>
          ` : ''}

          ${showPitfalls && deep ? `
            <section class="emb-page-section">
              <h3 class="emb-page-section-title">6. Lỗi Kinh Điển Hay Mắc &amp; Ranh Giới "Vibe Coding" An Toàn</h3>
              <div class="emb-pitfall-box" style="font-size:0.86rem; padding:0.75rem 0.95rem;">
                <strong>⚠ Lỗi kinh điển cần tránh tuyệt đối:</strong>
                <ul style="margin:0.35rem 0 0 0; padding-left:1.2rem; line-height:1.6;">
                  ${deep.pitfalls.map((pf) => `<li>${fmtRich(pf)}</li>`).join('')}
                </ul>
              </div>
              <div class="emb-vibe-box" style="font-size:0.86rem; padding:0.75rem 0.95rem;">
                <strong>🤖 Khi nào được dùng AI / "Vibe Coding" an toàn cho bài này:</strong>
                <p style="margin:0.3rem 0 0 0; line-height:1.6;">${fmtRich(deep.vibeRule)}</p>
              </div>
            </section>
          ` : ''}

          ${showCheck ? `
            <section class="emb-page-section">
              <h3 class="emb-page-section-title">7. Tự Kiểm Tra Nhanh &amp; Chuyển Sang Thực Hành Code Tay</h3>
              ${extra && extra.selfCheck ? `
                <div class="emb-selfcheck-box">
                  <div class="font-bold text-sm" style="color:var(--ink-primary);">🧠 Câu hỏi kiểm tra bản chất: ${fmtRich(extra.selfCheck.q)}</div>
                  <div>
                    <button type="button" class="btn btn-sm btn-amber" data-toggle-selfcheck="${esc(lesson.id)}">
                      ${scOpen ? '▲ Ẩn đáp án' : '▼ Tự trả lời xong rồi bấm xem đáp án'}
                    </button>
                  </div>
                  ${scOpen ? `<div class="emb-selfcheck-answer"><strong>✓ Giải thích chuẩn:</strong> ${fmtRich(extra.selfCheck.a)}</div>` : ''}
                </div>
              ` : ''}

              ${model.labs && model.labs.length ? `
                <div>
                  <div class="font-semibold text-sm mb-2">💻 Bài tập Lập trình Code Tay thuộc chặng ${esc(model.stageKey)} (Bấm mở trang thực hành ngay):</div>
                  <div class="emb-related-labs-grid">
                    ${model.labs.map((lb) => {
                      const lDone = Boolean(embState.labsDone[lb.id]);
                      return `
                        <button type="button" class="emb-related-lab-btn" data-open-lab-from-lesson="${esc(lb.id)}">
                          <div class="flex items-center justify-between gap-2">
                            <span class="badge ${lb.stage === 'B2' ? 'badge-blue' : 'badge-cyan'}">${esc(lb.stage)} · ${esc(lb.difficulty)}</span>
                            ${lDone ? '<span class="badge badge-green">✓ Xong</span>' : '<span class="text-xs font-semibold" style="color:var(--accent-primary);">Mở Lab →</span>'}
                          </div>
                          <strong class="text-sm" style="color:var(--ink-primary);">${esc(lb.title)}</strong>
                          <span class="text-xs text-muted">${esc(lb.objective)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="flex items-center justify-between flex-wrap gap-2 pt-2" style="border-top:1px solid var(--border-subtle);">
                <label class="flex items-center gap-2" style="cursor:pointer;">
                  <input type="checkbox" data-toggle-lesson="${esc(lesson.id)}" ${checked ? 'checked' : ''} style="width:18px; height:18px; accent-color:var(--status-success);" />
                  <span class="font-semibold text-sm">Tôi đã đọc hiểu bản chất và thực hành xong bài học này</span>
                </label>
                <button type="button" class="btn btn-sm btn-ghost" data-jump-stage-quiz="${esc(model.stageKey)}">⚡ Làm Quiz chặng ${esc(model.stageKey)} (${model.quizzes.length} câu) →</button>
              </div>
            </section>
          ` : ''}

          <nav class="emb-page-nav" aria-label="Chuyển bài học">
            <button type="button" class="emb-page-nav-btn" ${prevEntry ? `data-open-lesson="${esc(prevEntry.lesson.id)}"` : 'disabled'}>
              <span class="emb-page-nav-kicker">← Bài trước</span>
              <span class="emb-page-nav-title">${prevEntry ? `${esc(prevEntry.phase.id)} · ${esc(prevEntry.lesson.title)}` : 'Đây là bài đầu tiên'}</span>
            </button>
            <button type="button" class="btn btn-ghost" data-back-roadmap="1" style="align-self:center;">📋 Danh sách ${flatLessons.length} bài</button>
            <button type="button" class="emb-page-nav-btn next" ${nextEntry ? `data-open-lesson="${esc(nextEntry.lesson.id)}"` : 'disabled'}>
              <span class="emb-page-nav-kicker">Bài tiếp theo →</span>
              <span class="emb-page-nav-title">${nextEntry ? `${esc(nextEntry.phase.id)} · ${esc(nextEntry.lesson.title)}` : 'Bạn đã tới bài cuối cùng!'}</span>
            </button>
          </nav>
        </div>
      `;
    }

    function renderLabsTab(embState, summary) {
      const stages = ['all', 'E1', 'E2', 'E3', 'E4', 'E5', 'B2'];
      const diffs = ['all', 'Cơ bản', 'Trung bình', 'Nâng cao'];
      const filtered = labsData.filter((lb) =>
        (labStage === 'all' || lb.stage === labStage) &&
        (labDiff === 'all' || lb.difficulty === labDiff)
      );

      return `
        <div class="flex-col gap-4">
          ${renderVibeBanner()}

          <section class="card flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title" style="margin:0;">Phòng Thực Hành Lập Trình Nhúng (${labsData.length} Bài Code Tay → Thực Hành → Vibe Chuẩn)</h3>
                <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Bấm vào <strong>BẤT KỲ bài tập nào</strong> để chuyển sang Trang Thực Hành Code Tay riêng biệt với thanh tab 3 tầng (Code tay → Phần cứng → Vibe Coding).</p>
              </div>
              <span class="badge badge-green">Đã tự code xong: ${summary.labsDone}/${summary.labsTotal} bài</span>
            </div>
            <div class="tabs sub-tabs" role="tablist" aria-label="Lọc bài tập theo chặng">
              ${stages.map((st) => `<button type="button" role="tab" class="tab-btn ${labStage === st ? 'active' : ''}" data-lab-stage="${st}">${st === 'all' ? `Tất cả (${labsData.length})` : `Chặng ${st}`}</button>`).join('')}
            </div>
            <div class="flex gap-2 flex-wrap items-center">
              <span class="text-xs text-muted">Độ khó:</span>
              ${diffs.map((df) => `<button type="button" class="btn btn-sm ${labDiff === df ? 'btn-amber' : 'btn-ghost'}" data-lab-diff="${df}">${df === 'all' ? 'Tất cả' : df}</button>`).join('')}
            </div>
          </section>

          <div class="flex-col gap-3">
            ${filtered.map((lb) => {
              const isDone = Boolean(embState.labsDone[lb.id]);
              const hasDraft = Boolean(embState.labDrafts[lb.id] && embState.labDrafts[lb.id] !== lb.starterCode);
              const diffBadge = lb.difficulty === 'Cơ bản' ? 'badge-green' : lb.difficulty === 'Trung bình' ? 'badge-amber' : 'badge-red';
              return `
                <article class="emb-lab-overview-card ${isDone ? 'done' : ''}" data-open-lab="${esc(lb.id)}" role="button" tabindex="0">
                  <div class="flex items-start justify-between gap-2 flex-wrap">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="badge ${lb.stage === 'B2' ? 'badge-blue' : 'badge-cyan'}">${esc(lb.stage)}</span>
                      <span class="badge ${diffBadge}">${esc(lb.difficulty)}</span>
                      ${isDone ? '<span class="badge badge-green">✓ Đã hoàn thành</span>' : ''}
                      ${hasDraft ? '<span class="badge badge-amber">💾 Đã lưu nháp</span>' : ''}
                    </div>
                    <span class="emb-open-cta">💻 Mở trang thực hành code →</span>
                  </div>
                  <div class="font-bold" style="font-size:0.97rem; color:var(--ink-primary);">${esc(lb.title)}</div>
                  <div class="text-xs text-muted" style="line-height:1.5;">${esc(lb.objective)}</div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function renderLabDetailPage(embState) {
      const idx = labsData.findIndex((x) => x.id === selectedLabId);
      if (idx < 0) {
        selectedLabId = null;
        return '';
      }
      const lb = labsData[idx];
      const prevLab = idx > 0 ? labsData[idx - 1] : null;
      const nextLab = idx < labsData.length - 1 ? labsData[idx + 1] : null;
      const isDone = Boolean(embState.labsDone[lb.id]);
      const draft = unsavedLabDrafts[lb.id] !== undefined
        ? unsavedLabDrafts[lb.id]
        : (embState.labDrafts[lb.id] !== undefined ? embState.labDrafts[lb.id] : lb.starterCode);
      const diffBadge = lb.difficulty === 'Cơ bản' ? 'badge-green' : lb.difficulty === 'Trung bình' ? 'badge-amber' : 'badge-red';
      const showT1 = labSubTab === 'tier1' || labSubTab === 'all';
      const showT2 = labSubTab === 'tier2' || labSubTab === 'all';
      const showT3 = labSubTab === 'tier3' || labSubTab === 'all';

      return `
        <div class="emb-page-shell">
          <div class="emb-page-topbar">
            <div class="flex items-center gap-2 flex-wrap">
              ${labReturnLessonId
                ? `<button type="button" class="btn btn-sm btn-primary" data-back-to-lesson="${esc(labReturnLessonId)}">← Quay lại bài giảng</button>`
                : ''}
              <button type="button" class="btn btn-sm btn-ghost" data-back-labs="1">← Danh sách ${labsData.length} bài lập trình</button>
              <span class="badge ${lb.stage === 'B2' ? 'badge-blue' : 'badge-cyan'}">Chặng ${esc(lb.stage)}</span>
              <span class="badge ${diffBadge}">${esc(lb.difficulty)}</span>
              <span class="badge">Lab ${idx + 1}/${labsData.length}</span>
            </div>
            <button type="button" class="btn btn-sm ${isDone ? 'btn-amber' : 'btn-primary'}" data-toggle-lab-btn="${esc(lb.id)}">
              ${isDone ? '✓ Đã code xong bài này' : '○ Đánh dấu hoàn thành'}
            </button>
          </div>

          <header class="emb-page-hero ${lb.stage === 'B2' ? 'track-b' : ''}">
            <span class="emb-hero-kicker" style="margin-bottom:0;">PHÒNG THỰC HÀNH CODE TAY · CHẶNG ${esc(lb.stage)}</span>
            <h2>${esc(lb.title)}</h2>
            <p><strong>Mục tiêu năng lực:</strong> ${esc(lb.objective).replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.16);padding:0.05rem 0.32rem;border-radius:4px;font-family:var(--font-mono);font-size:0.88em;">$1</code>')}</p>
          </header>

          <div class="tabs sub-tabs" role="tablist" aria-label="3 Tầng thực hành bài lập trình">
            <button type="button" role="tab" class="tab-btn ${labSubTab === 'tier1' ? 'active' : ''}" data-lab-sub="tier1">✍ Tầng 1: Đề bài &amp; Code Tay</button>
            <button type="button" role="tab" class="tab-btn ${labSubTab === 'tier2' ? 'active' : ''}" data-lab-sub="tier2">🔧 Tầng 2: Phần cứng &amp; Đo kiểm</button>
            <button type="button" role="tab" class="tab-btn ${labSubTab === 'tier3' ? 'active' : ''}" data-lab-sub="tier3">🤖 Tầng 3: Vibe Coding &amp; Review</button>
            <button type="button" role="tab" class="tab-btn ${labSubTab === 'all' ? 'active' : ''}" data-lab-sub="all">📑 Xem tất cả</button>
          </div>

          ${showT1 ? `
            <section class="emb-page-section">
              <h3 class="emb-page-section-title">1. Đề Bài &amp; Yêu Cầu Kỹ Thuật</h3>
              <p class="emb-page-prose">${fmtRich(lb.problem)}</p>
            </section>

            <section class="emb-page-section">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="emb-page-section-title">2. Tầng 1 — Khung Tự Gõ Code Tay (Lưu nháp thẳng vào trình duyệt)</h3>
                <div class="flex gap-1 flex-wrap">
                  <button type="button" class="btn btn-sm btn-primary" data-save-draft="${esc(lb.id)}">💾 Lưu nháp code</button>
                  <button type="button" class="btn btn-sm btn-ghost" data-copy-draft="${esc(lb.id)}">📋 Copy code</button>
                  <button type="button" class="btn btn-sm btn-ghost" data-reset-draft="${esc(lb.id)}">↺ Khung gốc</button>
                </div>
              </div>
              <textarea class="emb-code-editor full-page" data-lab-editor="${esc(lb.id)}" spellcheck="false">${esc(draft)}</textarea>

              <details class="emb-sub-details">
                <summary>💡 Gợi ý từng bước (Mở khi tự suy nghĩ trên 15 phút)</summary>
                <div>
                  <ol style="margin:0; padding-left:1.25rem; font-size:0.86rem; line-height:1.65;">
                    ${lb.hints.map((h) => `<li>${fmtRich(h)}</li>`).join('')}
                  </ol>
                </div>
              </details>

              <details class="emb-sub-details">
                <summary>✅ Đáp án Code Tay Chuẩn Nguyên Lý &amp; Giải thích chi tiết</summary>
                <div class="flex-col gap-3">
                  <div class="emb-pre-wrap">
                    <button type="button" class="emb-copy-btn" data-copy-sol="${esc(lb.id)}">Copy đáp án</button>
                    <pre class="emb-pre">${esc(lb.solutionCode)}</pre>
                  </div>
                  <div class="emb-meta-box" style="background:var(--status-success-bg); border-color:var(--status-success-border); font-size:0.86rem;">
                    <strong>Giải thích bản chất tại sao viết như vậy:</strong>
                    <span>${fmtRich(lb.explain)}</span>
                  </div>
                </div>
              </details>
            </section>
          ` : ''}

          ${showT2 ? `
            <section class="emb-page-section">
              <h3 class="emb-page-section-title">3. Tầng 2 — Thử Thách Thực Hành Phần Cứng &amp; Đo Kiểm</h3>
              <div class="emb-meta-box" style="background:var(--accent-amber-soft); border-color:var(--accent-amber-border); font-size:0.88rem; line-height:1.62;">
                <strong>🔧 Yêu cầu thực hành thực tế:</strong>
                <span>${fmtRich(lb.practiceChallenge)}</span>
              </div>
            </section>
          ` : ''}

          ${showT3 ? `
            <section class="emb-page-section">
              <h3 class="emb-page-section-title">4. Tầng 3 — Prompt "Vibe Coding" Chuẩn Kỹ Sư &amp; Checklist Review AI</h3>
              <p class="text-xs text-muted" style="margin:0;">Chỉ dùng Prompt này sau khi bạn đã tự hiểu Tầng 1 và Tầng 2 — rồi đối chiếu từng dòng AI viết bằng Checklist bên dưới!</p>
              <div class="emb-pre-wrap">
                <button type="button" class="emb-copy-btn" data-copy-vibe="${esc(lb.id)}">Copy Prompt</button>
                <pre class="emb-pre" style="white-space:pre-wrap;">${esc(lb.vibePrompt)}</pre>
              </div>
              <div class="emb-vibe-box" style="font-size:0.86rem; padding:0.75rem 0.95rem;">
                <strong>Checklist bắt buộc tự review trước khi nạp code AI xuống mạch:</strong>
                <ul style="margin:0.35rem 0 0 0; padding-left:1.2rem; line-height:1.6;">
                  ${lb.vibeChecklist.map((ck) => `<li>${fmtRich(ck)}</li>`).join('')}
                </ul>
              </div>

              <label class="checklist-item ${isDone ? 'done' : ''}" style="cursor:pointer;">
                <div class="flex items-center gap-2">
                  <input type="checkbox" data-toggle-lab="${esc(lb.id)}" ${isDone ? 'checked' : ''} style="width:18px; height:18px; accent-color:var(--status-success);" />
                  <span class="font-semibold text-sm">Tôi đã hiểu nguyên lý, tự code tay chạy được bài tập này!</span>
                </div>
                <span class="badge ${isDone ? 'badge-green' : ''}">${isDone ? '✓ Hoàn thành' : 'Chưa xong'}</span>
              </label>
            </section>
          ` : ''}

          <nav class="emb-page-nav" aria-label="Chuyển bài tập lập trình">
            <button type="button" class="emb-page-nav-btn" ${prevLab ? `data-open-lab="${esc(prevLab.id)}"` : 'disabled'}>
              <span class="emb-page-nav-kicker">← Bài tập trước</span>
              <span class="emb-page-nav-title">${prevLab ? `${esc(prevLab.stage)} · ${esc(prevLab.title)}` : 'Đây là bài tập đầu tiên'}</span>
            </button>
            <button type="button" class="btn btn-ghost" data-back-labs="1" style="align-self:center;">💻 Danh sách ${labsData.length} Lab</button>
            <button type="button" class="emb-page-nav-btn next" ${nextLab ? `data-open-lab="${esc(nextLab.id)}"` : 'disabled'}>
              <span class="emb-page-nav-kicker">Bài tập tiếp theo →</span>
              <span class="emb-page-nav-title">${nextLab ? `${esc(nextLab.stage)} · ${esc(nextLab.title)}` : 'Bạn đã tới bài cuối cùng!'}</span>
            </button>
          </nav>
        </div>
      `;
    }

    function renderSoftwareTab(embState, summary) {
      const groups = ['all', ...Array.from(new Set(data.softwareList.map((s) => s.group)))];
      const filtered = data.softwareList.filter((s) => swGroup === 'all' || s.group === swGroup);
      const kitsTotal = data.hardwareKits.reduce((sum, k) => sum + k.items.length, 0);
      const kitsOwned = data.hardwareKits.reduce((sum, k) => sum + k.items.filter((it) => embState.kits[it.id]).length, 0);

      return `
        <div class="flex-col gap-4">
          <div class="tabs sub-tabs" role="tablist" aria-label="Mục con Phần mềm và Bộ Kit">
            <button type="button" role="tab" class="tab-btn ${swSubTab === 'software' ? 'active' : ''}" data-sw-sub="software">🛠 15 Phần mềm Cốt lõi (${summary.swMastered}/${summary.swTotal})</button>
            <button type="button" role="tab" class="tab-btn ${swSubTab === 'kits' ? 'active' : ''}" data-sw-sub="kits">🔌 Bộ Thiết bị Kit (${kitsOwned}/${kitsTotal} món)</button>
          </div>

          ${swSubTab === 'software' ? `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="card-title" style="margin:0;">Bản đồ Làm chủ 15 Phần mềm Cốt lõi Ngành Nhúng</h3>
                  <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Bấm vào nút trạng thái bên phải mỗi phần mềm để chuyển: <strong>Chưa học → Đang học → Thành thạo</strong>.</p>
                </div>
                <span class="badge badge-green">Thành thạo: ${summary.swMastered}/${summary.swTotal}</span>
              </div>
              <div class="flex gap-2 flex-wrap">
                ${groups.map((g) => `<button type="button" class="btn btn-sm ${swGroup === g ? 'btn-primary' : 'btn-ghost'}" data-sw-group="${esc(g)}">${g === 'all' ? 'Tất cả nhóm (15)' : esc(g)}</button>`).join('')}
              </div>
              <div class="emb-table-wrap">
                <table class="emb-table">
                  <thead>
                    <tr>
                      <th>Phần mềm</th>
                      <th>Nhóm &amp; Thời điểm</th>
                      <th>Công dụng trong nghề</th>
                      <th>Tiêu chí "Thành thạo"</th>
                      <th>Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${filtered.map((s) => {
                      const st = embState.software[s.id] || 'todo';
                      const stLabel = st === 'mastered' ? '✓ Thành thạo' : st === 'learning' ? '◐ Đang học' : '○ Chưa học';
                      const lvlBadge = s.level === 'Bắt buộc' ? 'badge-red' : s.level === 'Nên biết' ? 'badge-blue' : '';
                      return `
                        <tr>
                          <td><strong>${esc(s.name)}</strong><div class="mt-1"><span class="badge ${lvlBadge}">${esc(s.level)}</span></div></td>
                          <td><div class="text-xs font-semibold">${esc(s.group)}</div><div class="text-xs text-tertiary">${esc(s.month)}</div></td>
                          <td>${esc(s.use)}</td>
                          <td>${esc(s.criteria)}</td>
                          <td><button type="button" class="emb-status-btn ${st}" data-cycle-sw="${esc(s.id)}">${stLabel}</button></td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="card-title" style="margin:0;">Bộ Thiết bị Bàn học Thực hành (Mua cuốn chiếu ~2–3 triệu VNĐ)</h3>
                  <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Đánh dấu những thiết bị bạn đã có sẵn để chuẩn bị ngân sách từng chặng.</p>
                </div>
                <span class="badge badge-cyan">Đã có: ${kitsOwned}/${kitsTotal} món</span>
              </div>
              <div class="grid-2">
                ${data.hardwareKits.map((k) => `
                  <div class="emb-meta-box" style="padding:0.85rem;">
                    <strong style="margin-bottom:0.5rem; font-size:0.88rem;">${esc(k.stage)}</strong>
                    <div class="flex-col gap-2">
                      ${k.items.map((it) => {
                        const ok = Boolean(embState.kits[it.id]);
                        return `
                          <label class="flex items-start gap-2" style="cursor:pointer;">
                            <input type="checkbox" data-toggle-kit="${esc(it.id)}" ${ok ? 'checked' : ''} style="margin-top:2px; width:15px; height:15px; accent-color:var(--status-success);" />
                            <span style="${ok ? 'text-decoration:line-through; opacity:0.75;' : ''}">${esc(it.name)}</span>
                          </label>
                        `;
                      }).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>
          `}
        </div>
      `;
    }

    function renderProjectsTab(embState, summary) {
      const visibleProjects = data.projects.filter((p) => projSubTab === 'all' || p.track === projSubTab);
      return `
        <div class="flex-col gap-4">
          <div class="tabs sub-tabs" role="tablist" aria-label="Mục con Đồ án Portfolio">
            <button type="button" role="tab" class="tab-btn ${projSubTab === 'all' ? 'active' : ''}" data-proj-sub="all">🎯 Tất cả 8 Đồ án (${summary.projectsDone}/${summary.projectsTotal})</button>
            <button type="button" role="tab" class="tab-btn ${projSubTab === 'A' ? 'active' : ''}" data-proj-sub="A">🚀 Hướng A (Đồ án 1–6)</button>
            <button type="button" role="tab" class="tab-btn ${projSubTab === 'B' ? 'active' : ''}" data-proj-sub="B">🔥 Hướng B (Đồ án 7–8)</button>
            <button type="button" role="tab" class="tab-btn ${projSubTab === 'tips' ? 'active' : ''}" data-proj-sub="tips">📄 Mẹo viết CV &amp; Portfolio</button>
          </div>

          ${projSubTab !== 'tips' ? `
            <section class="card flex-col gap-2">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="card-title" style="margin:0;">Chuỗi 8 Đồ án Thực chiến (Xây Portfolio từ số 0 đến Chuẩn Quốc tế)</h3>
                  <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Đánh dấu hoàn thành và lưu lại đường dẫn GitHub từng đồ án ngay trên web.</p>
                </div>
                <span class="badge badge-green">Hoàn thành: ${summary.projectsDone}/${summary.projectsTotal} đồ án</span>
              </div>
            </section>

            <div class="flex-col gap-3">
              ${visibleProjects.map((p) => {
                const done = Boolean(embState.projects[p.id]);
                const url = embState.projectUrls[p.id] || '';
                return `
                  <article class="emb-project-card ${p.track === 'B' ? 'track-b' : ''} ${done ? 'done' : ''}">
                    <div class="flex items-start justify-between gap-2 flex-wrap">
                      <label class="emb-check-label">
                        <input type="checkbox" data-toggle-project="${esc(p.id)}" ${done ? 'checked' : ''} />
                        <span class="emb-lesson-title">${esc(p.title)}</span>
                      </label>
                      <div class="flex gap-1">
                        <span class="badge ${p.track === 'B' ? 'badge-blue' : 'badge-cyan'}">${esc(p.when)}</span>
                        ${done ? '<span class="badge badge-green">✓ Xong</span>' : ''}
                      </div>
                    </div>
                    <div class="text-xs text-muted"><strong>Công cụ:</strong> ${esc(p.tools)}</div>
                    <div class="text-sm">${esc(p.desc)}</div>
                    <div class="emb-meta-box">
                      <strong>Tiêu chí nghiệm thu:</strong>
                      <span>${esc(p.accept)}</span>
                    </div>
                    <div class="emb-project-url-row">
                      <input type="url" class="input" data-proj-url-input="${esc(p.id)}" placeholder="Dán link GitHub repo hoặc video demo của đồ án này..." value="${esc(url)}" />
                      <button type="button" class="btn btn-sm btn-primary" data-save-proj-url="${esc(p.id)}">Lưu link</button>
                      ${url ? `<a class="btn btn-sm btn-ghost" href="${esc(url)}" target="_blank" rel="noopener">Mở link ↗</a>` : ''}
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          ` : `
            <section class="card flex-col gap-2">
              <h3 class="card-title" style="margin:0;">Mẹo biến 8 Đồ án thành CV &amp; Portfolio ghi điểm tuyển dụng</h3>
              <ul class="text-sm" style="margin:0; padding-left:1.2rem; line-height:1.65;">
                <li>Mỗi Repo GitHub nên chia thư mục gọn: <span class="emb-code">/hardware</span> (Schematic PDF, Gerber, BOM), <span class="emb-code">/firmware</span> (tách lớp sạch), <span class="emb-code">/docs</span> (ảnh mạch thật, sóng Logic Analyzer) và viết <strong>README.md bằng Tiếng Anh</strong>.</li>
                <li>Viết CV định lượng thay vì chung chung: <em>"Designed 4-layer STM32F4 PCB in Altium; built FreeRTOS firmware with DMA UART Ring Buffer handling 115200 bps with 0% packet loss"</em>.</li>
                <li>Biến chính <strong>Đồ án 4, 6, 7 và 8</strong> thành chủ đề luyện thuyết trình 5 phút bằng Tiếng Anh!</li>
              </ul>
            </section>
          `}
        </div>
      `;
    }

    function renderScheduleTab(embState) {
      const mEngDone = data.checklist18Months.filter((m) => embState.monthsEng[m.id]).length;
      const mEmbDone = data.checklist18Months.filter((m) => embState.monthsEmb[m.id]).length;
      const d7Done = data.kickoff7Days.filter((d) => embState.day7[d.id]).length;

      return `
        <div class="flex-col gap-4">
          <div class="tabs sub-tabs" role="tablist" aria-label="Mục con Lịch học và Checklist">
            <button type="button" role="tab" class="tab-btn ${schedSubTab === 'daily' ? 'active' : ''}" data-sched-sub="daily">⏰ Thời khóa biểu 2–3h/ngày</button>
            <button type="button" role="tab" class="tab-btn ${schedSubTab === 'day7' ? 'active' : ''}" data-sched-sub="day7">🚀 7 Ngày Khởi động (${d7Done}/7)</button>
            <button type="button" role="tab" class="tab-btn ${schedSubTab === 'months18' ? 'active' : ''}" data-sched-sub="months18">✅ Checklist 18 Tháng</button>
          </div>

          ${schedSubTab === 'daily' ? `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title" style="margin:0;">Thời khóa biểu Song song 2.5 – 3 giờ/ngày (Hướng A &amp; B)</h3>
                <a class="btn btn-sm btn-amber" href="${esc(data.pdfUrl)}" target="_blank" rel="noopener" download>⬇ Tải bản PDF in ra</a>
              </div>
              <div class="emb-table-wrap">
                <table class="emb-table">
                  <thead><tr><th>Khung giờ</th><th>Mảng</th><th>Lịch chuẩn (2.5–3 giờ)</th><th>Phương án ngày bận (2 giờ)</th></tr></thead>
                  <tbody>
                    ${data.dailySchedule.map((row) => `
                      <tr>
                        <td><strong>${esc(row.slot)}</strong></td>
                        <td><span class="badge ${row.track === 'Tiếng Anh' ? 'badge-amber' : row.track === 'Kỹ thuật Nhúng' ? 'badge-cyan' : 'badge-blue'}">${esc(row.track)}</span></td>
                        <td>${esc(row.regular)}</td>
                        <td>${esc(row.busy)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : schedSubTab === 'day7' ? `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title" style="margin:0;">Kế hoạch Hành động 7 Ngày Đầu Tiên (Bắt đầu ngay!)</h3>
                <span class="badge badge-cyan">Hoàn thành: ${d7Done}/7 ngày</span>
              </div>
              <div class="emb-table-wrap">
                <table class="emb-table">
                  <thead><tr><th>Ngày</th><th>Tiếng Anh (60 phút)</th><th>Kỹ thuật Nhúng (90–120 phút)</th></tr></thead>
                  <tbody>
                    ${data.kickoff7Days.map((d) => {
                      const ok = Boolean(embState.day7[d.id]);
                      return `
                        <tr style="${ok ? 'background:var(--status-success-bg);' : ''}">
                          <td>
                            <label class="flex items-center gap-2" style="cursor:pointer; white-space:nowrap;">
                              <input type="checkbox" data-toggle-day7="${esc(d.id)}" ${ok ? 'checked' : ''} style="width:16px; height:16px; accent-color:var(--status-success);" />
                              <strong>${esc(d.day)}</strong>
                            </label>
                          </td>
                          <td>${esc(d.eng)}</td>
                          <td>${esc(d.emb)}</td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="card-title" style="margin:0;">Checklist Theo Dõi Tiến Độ 18 Tháng (Tích trực tiếp &amp; In dán tường)</h3>
                  <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Tiếng Anh: <strong>${mEngDone}/${data.checklist18Months.length}</strong> chặng · Kỹ thuật Nhúng: <strong>${mEmbDone}/${data.checklist18Months.length}</strong> chặng</p>
                </div>
                <button type="button" class="btn btn-sm btn-primary no-print" id="emb-print-btn">🖨 In Checklist</button>
              </div>
              <div class="emb-table-wrap">
                <table class="emb-table">
                  <thead><tr><th>Chặng</th><th>Cột mốc Tiếng Anh (A → B)</th><th>Cột mốc Kỹ thuật Nhúng (A → B)</th></tr></thead>
                  <tbody>
                    ${data.checklist18Months.map((m) => {
                      const okEng = Boolean(embState.monthsEng[m.id]);
                      const okEmb = Boolean(embState.monthsEmb[m.id]);
                      return `
                        <tr>
                          <td style="white-space:nowrap;">
                            <strong>${esc(m.label)}</strong>
                            <div><span class="badge ${m.track === 'B' ? 'badge-blue' : 'badge-cyan'}">Hướng ${m.track}</span></div>
                          </td>
                          <td style="${okEng ? 'background:var(--status-success-bg);' : ''}">
                            <label class="flex items-start gap-2" style="cursor:pointer;">
                              <input type="checkbox" data-toggle-meng="${esc(m.id)}" ${okEng ? 'checked' : ''} style="margin-top:2px; width:15px; height:15px; accent-color:var(--status-success);" />
                              <span>${esc(m.eng)}</span>
                            </label>
                          </td>
                          <td style="${okEmb ? 'background:var(--status-success-bg);' : ''}">
                            <label class="flex items-start gap-2" style="cursor:pointer;">
                              <input type="checkbox" data-toggle-memb="${esc(m.id)}" ${okEmb ? 'checked' : ''} style="margin-top:2px; width:15px; height:15px; accent-color:var(--status-success);" />
                              <span>${esc(m.emb)}</span>
                            </label>
                          </td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          `}
        </div>
      `;
    }

    function renderEnglishTab() {
      const savedSet = existingVocabSet();
      const q = vocabSearch.trim().toLowerCase();
      const filteredVocab = data.embeddedVocab.filter((v) =>
        !q ||
        v.word.toLowerCase().includes(q) ||
        v.meaning.toLowerCase().includes(q) ||
        v.example.toLowerCase().includes(q)
      );

      return `
        <div class="flex-col gap-4">
          <div class="tabs sub-tabs" role="tablist" aria-label="Mục con Tiếng Anh Nhúng và Giao tiếp">
            <button type="button" role="tab" class="tab-btn ${engSub === 'vocab' ? 'active' : ''}" data-eng-sub="vocab">📘 60 Thuật ngữ Datasheet &amp; Nhúng</button>
            <button type="button" role="tab" class="tab-btn ${engSub === 'comm' ? 'active' : ''}" data-eng-sub="comm">🗣 15 Chủ đề Giao tiếp Cơ bản (A0→A2)</button>
          </div>

          ${engSub === 'vocab' ? `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="card-title" style="margin:0;">Từ vựng Tiếng Anh Kỹ thuật Nhúng &amp; Đọc Datasheet (${data.embeddedVocab.length} từ lõi)</h3>
                  <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Nghe phát âm chuẩn TTS và bấm <strong>+ Lưu vào SRS</strong> để học trực tiếp trong Kho từ vựng &amp; Flashcard của web!</p>
                </div>
                <input type="search" id="emb-vocab-search" class="input" style="max-width:280px;" placeholder="Tìm thuật ngữ (vd: pull-up, dma, pcb)..." value="${esc(vocabSearch)}" />
              </div>
              <div class="emb-vocab-grid">
                ${filteredVocab.map((v, idx) => {
                  const already = savedSet.has(v.word.toLowerCase());
                  return `
                    <div class="emb-vocab-card">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <div class="emb-vocab-word">${esc(v.word)} <span class="text-xs text-tertiary">(${esc(v.pos)})</span></div>
                          <div class="emb-vocab-ipa">${esc(v.ipa)}</div>
                        </div>
                        <button type="button" class="btn btn-sm btn-ghost" data-speak-text="${esc(v.word)}" title="Nghe phát âm">🔊</button>
                      </div>
                      <div class="text-sm font-semibold" style="color:var(--accent-primary);">${esc(v.meaning)}</div>
                      <div class="text-xs" style="line-height:1.45;"><strong>EN:</strong> ${esc(v.example)}</div>
                      <div class="text-xs text-muted" style="line-height:1.45;"><strong>VI:</strong> ${esc(v.exampleVi)}</div>
                      <div class="flex gap-2 mt-1">
                        <button type="button" class="btn btn-sm btn-ghost" data-speak-text="${esc(v.example)}">▶ Nghe câu ví dụ</button>
                        <button type="button" class="btn btn-sm ${already ? 'btn-ghost' : 'btn-primary'}" data-add-emb-vocab="${idx}" ${already ? 'disabled' : ''}>${already ? '✓ Đã có trong SRS' : '+ Lưu vào SRS'}</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          ` : `
            <section class="card flex-col gap-3">
              <div>
                <h3 class="card-title" style="margin:0;">15 Chủ đề Giao tiếp Cơ bản từ Mất gốc (Tháng 1–3 · A0 → A2)</h3>
                <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Phương pháp Gia sư: Bấm <strong>Nghe chậm (0.75x)</strong> để nhại từng câu (Shadowing) → chuyển sang <strong>1.0x</strong> → tự nói mở rộng theo kỹ thuật <strong>3-2-1</strong> (3 phút → 2 phút → 1 phút).</p>
              </div>
              <div class="emb-comm-grid">
                ${data.basicCommTopics.map((t) => `
                  <div class="emb-comm-card">
                    <div class="flex items-center justify-between gap-2">
                      <strong class="text-sm">${t.num}. ${esc(t.title)}</strong>
                      <span class="badge badge-amber">${esc(t.level)}</span>
                    </div>
                    <div class="text-xs text-muted">💡 ${esc(t.tip)}</div>
                    ${t.lines.map((ln) => `
                      <div class="emb-dialogue-line">
                        <div><strong>EN:</strong> ${esc(ln.en)}</div>
                        <div class="text-xs text-muted"><strong>VI:</strong> ${esc(ln.vi)}</div>
                      </div>
                    `).join('')}
                    <div class="flex gap-2 flex-wrap mt-1">
                      <button type="button" class="btn btn-sm btn-primary" data-play-comm="${esc(t.id)}" data-rate="0.95">▶ Nghe chuẩn</button>
                      <button type="button" class="btn btn-sm btn-ghost" data-play-comm="${esc(t.id)}" data-rate="0.75">🐢 Shadowing 0.75x</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>
          `}
        </div>
      `;
    }

    function renderInterviewTab(embState, summary) {
      const allQ = ivKit.questions || [];
      const cats = ['all'];
      allQ.forEach((item) => {
        if (item.cat && !cats.includes(item.cat)) cats.push(item.cat);
      });
      const levels = ['all', 'Fresher', 'Junior', 'Middle–Senior'];
      const qLow = ivSearch.trim().toLowerCase();
      const filtered = allQ.filter((iq) => {
        if (ivCat !== 'all' && iq.cat !== ivCat) return false;
        if (ivLevel !== 'all' && iq.level !== ivLevel) return false;
        if (qLow) {
          const hay = `${iq.q} ${iq.answer} ${iq.followUp || ''} ${iq.enAnswer || ''} ${iq.cat} ${iq.stage} ${iq.level}`.toLowerCase();
          if (!hay.includes(qLow)) return false;
        }
        return true;
      });

      const levelBadgeCls = (lv) => {
        if (lv === 'Fresher') return 'badge-green';
        if (lv === 'Junior') return 'badge-cyan';
        return 'badge-blue';
      };

      return `
        <div class="flex-col gap-4">
          <section class="card flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title" style="margin:0;">🎯 Kho ${allQ.length} Câu Hỏi Phỏng Vấn Kỹ Sư Nhúng Thực Chiến</h3>
                <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Đã luyện trôi chảy: <strong>${summary.interviewDone}/${summary.interviewTotal} câu</strong> · Bao gồm bẫy hỏi vặn (Follow-up) từ nhà tuyển dụng và 6 câu Phỏng vấn Tiếng Anh Kỹ thuật có đọc mẫu TTS.</p>
              </div>
              <div class="flex gap-2 items-center flex-wrap">
                <span class="badge badge-cyan">Hiển thị: ${filtered.length}/${allQ.length} câu</span>
                <button type="button" class="btn btn-sm btn-ghost" id="emb-iv-toggle-all">${ivShowAll ? 'Thu gọn tất cả đáp án' : 'Mở tất cả đáp án'}</button>
              </div>
            </div>

            <div class="tabs sub-tabs" role="tablist" aria-label="Lọc câu hỏi phỏng vấn theo chuyên mục">
              ${cats.map((c) => {
                const cnt = c === 'all' ? allQ.length : allQ.filter((x) => x.cat === c).length;
                return `<button type="button" role="tab" class="tab-btn ${ivCat === c ? 'active' : ''}" data-iv-cat="${esc(c)}">${c === 'all' ? `Tất cả (${cnt})` : `${esc(c)} (${cnt})`}</button>`;
              }).join('')}
            </div>

            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex gap-2 flex-wrap" role="group" aria-label="Lọc theo cấp độ phỏng vấn">
                ${levels.map((lv) => `<button type="button" class="btn btn-sm ${ivLevel === lv ? 'btn-primary' : 'btn-ghost'}" data-iv-level="${esc(lv)}">${lv === 'all' ? 'Mọi cấp độ' : esc(lv)}</button>`).join('')}
              </div>
              <input type="search" id="emb-iv-search" class="input" style="max-width:300px; width:100%;" placeholder="Tìm volatile, DMA, I2C, PCB, RTOS, UDS..." value="${esc(ivSearch)}" aria-label="Tìm câu hỏi phỏng vấn" />
            </div>
          </section>

          ${filtered.length === 0 ? `
            <div class="card"><p class="text-sm text-muted" style="margin:0;">Không tìm thấy câu hỏi phỏng vấn nào khớp bộ lọc hiện tại. Thử xóa từ khóa hoặc chuyển về <strong>Tất cả</strong>.</p></div>
          ` : `
            <div class="flex-col gap-3">
              ${filtered.map((iq, idx) => {
                const isOpen = ivShowAll || Boolean(ivOpen[iq.id]);
                const isDone = Boolean(embState.interviewDone && embState.interviewDone[iq.id]);
                return `
                  <article class="card flex-col gap-3" style="${isDone ? 'border-left:4px solid var(--status-success-border);' : ''}">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="badge ${levelBadgeCls(iq.level)}">${esc(iq.level)}</span>
                        <span class="badge badge-neutral">Câu ${idx + 1} · ${esc(iq.stage)}</span>
                        <span class="badge badge-neutral">${esc(iq.cat)}</span>
                        ${iq.enAnswer ? '<span class="badge badge-blue">🔊 Tiếng Anh TTS</span>' : ''}
                      </div>
                      ${isDone ? '<span class="badge badge-green">✓ Đã luyện trôi chảy</span>' : ''}
                    </div>

                    <div class="font-semibold text-sm" style="line-height:1.55; color:var(--ink-primary);">${fmtRich(iq.q)}</div>

                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <button type="button" class="btn btn-sm ${isOpen ? 'btn-ghost' : 'btn-primary'}" data-toggle-iv-ans="${esc(iq.id)}">${isOpen ? 'Ẩn gợi ý trả lời' : 'Xem đáp án chuẩn &amp; Câu hỏi vặn'}</button>
                      <label class="flex items-center gap-2 text-xs text-muted" style="cursor:pointer;">
                        <input type="checkbox" data-toggle-iv-done="${esc(iq.id)}" ${isDone ? 'checked' : ''} />
                        <span>Tôi đã luyện trả lời trôi chảy câu này</span>
                      </label>
                    </div>

                    ${isOpen ? `
                      <div class="flex-col gap-2">
                        ${iq.enAnswer ? `
                          <div class="emb-vibe-box flex-col gap-2">
                            <div class="flex items-center justify-between flex-wrap gap-2">
                              <strong>🇬🇧 Sample English Answer (Đọc mẫu &amp; Shadowing):</strong>
                              <div class="flex gap-2 flex-wrap">
                                <button type="button" class="btn btn-sm btn-primary" data-speak-text="${esc(iq.enAnswer)}">🔊 Nghe chuẩn 0.92x</button>
                                <button type="button" class="btn btn-sm btn-ghost" data-speak-slow="${esc(iq.enAnswer)}">🐢 Shadowing 0.75x</button>
                              </div>
                            </div>
                            <div class="text-sm" style="line-height:1.6;">"${esc(iq.enAnswer)}"</div>
                          </div>
                        ` : ''}
                        <div class="emb-selfcheck-answer">
                          <strong>✓ Trả lời chuẩn ghi điểm nhà tuyển dụng:</strong>
                          <div class="text-sm mt-1" style="line-height:1.6;">${fmtRich(iq.answer)}</div>
                        </div>
                        ${iq.followUp ? `
                          <div class="emb-pitfall-box">
                            <strong>⚠ ${iq.enAnswer ? 'Bản dịch &amp; Mẹo ghi điểm' : 'Câu hỏi vặn (Follow-up) rất hay bị hỏi thêm'}:</strong>
                            <div class="text-xs mt-1" style="line-height:1.55;">${fmtRich(iq.followUp)}</div>
                          </div>
                        ` : ''}
                      </div>
                    ` : ''}
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    function renderQuizTab(embState, summary) {
      const stages = ['all', 'E1', 'E2', 'E3', 'E4', 'E5', 'B2'];
      const stageList = data.quizBank.filter((q) => quizStage === 'all' || q.stage === quizStage);
      let list;
      if (Array.isArray(quizMiniIds)) {
        const byId = new Map(data.quizBank.map((q) => [q.id, q]));
        list = quizMiniIds.map((id) => byId.get(id)).filter(Boolean);
      } else {
        list = quizUnsolvedOnly ? stageList.filter((q) => !embState.quizSolved[q.id]) : stageList;
      }
      const answeredCount = list.filter((q) => quizAnswers[q.id] !== undefined).length;
      const correctCount = list.filter((q) => quizAnswers[q.id] === q.ans).length;
      const solvedPct = Math.round((summary.quizSolved / Math.max(1, summary.quizTotal)) * 100);

      return `
        <div class="flex-col gap-4">
          <section class="card flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title" style="margin:0;">⚡ Quiz Kiểm Tra Bản Chất Kỹ Thuật Nhúng (${data.quizBank.length} câu thực chiến)</h3>
                <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Đã từng trả lời đúng tích lũy: <strong>${summary.quizSolved}/${summary.quizTotal} câu (${solvedPct}%)</strong> · Bao phủ đủ 6 chặng từ Điện tử/C Nhúng (E1), STM32 (E2), PCB (E3), FreeRTOS (E4), Bootloader/OTA (E5) đến Linux &amp; Automotive (B2).</p>
              </div>
              <div class="flex gap-2 items-center flex-wrap">
                <span class="badge badge-cyan">Lượt này: ${correctCount}/${answeredCount || list.length}</span>
                <button type="button" class="btn btn-sm ${quizMiniIds ? 'btn-primary' : 'btn-amber'}" id="emb-quiz-mini">${quizMiniIds ? '✕ Thoát Đề 15 câu' : '🎯 Thi nhanh 15 câu ngẫu nhiên'}</button>
                ${!quizMiniIds ? `<button type="button" class="btn btn-sm ${quizUnsolvedOnly ? 'btn-primary' : 'btn-ghost'}" id="emb-quiz-unsolved">${quizUnsolvedOnly ? '✓ Đang lọc câu chưa đúng' : 'Chỉ câu chưa giải đúng'}</button>` : ''}
                <button type="button" class="btn btn-sm btn-ghost" id="emb-quiz-reset">Làm lại lượt</button>
              </div>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${solvedPct}%;"></div></div>
            ${quizMiniIds ? `
              <div class="emb-meta-box" style="background:var(--accent-amber-soft); border-color:var(--accent-amber-border);">
                <strong>🎯 Đang ở chế độ Đề Thi Nhanh 15 câu ngẫu nhiên (trộn đều từ kho ${data.quizBank.length} câu):</strong>
                <span>Hoàn thành ${answeredCount}/${list.length} câu · Đúng ${correctCount}/${answeredCount || list.length} · Bấm <b>Làm lại lượt</b> để bốc bộ 15 câu mới!</span>
              </div>
            ` : `
              <div class="tabs sub-tabs" role="tablist" aria-label="Lọc câu hỏi Quiz theo chặng">
                ${stages.map((st) => {
                  const stCount = st === 'all' ? data.quizBank.length : data.quizBank.filter((q) => q.stage === st).length;
                  return `<button type="button" role="tab" class="tab-btn ${quizStage === st ? 'active' : ''}" data-quiz-stage="${st}">${st === 'all' ? `Tất cả (${stCount})` : `${st} (${stCount})`}</button>`;
                }).join('')}
              </div>
            `}
          </section>

          ${list.length === 0 ? `
            <div class="card"><p class="text-sm text-muted" style="margin:0;">🎉 Xuất sắc! Bạn đã giải đúng tất cả các câu trong chặng này. Tắt nút <strong>Chỉ câu chưa giải đúng</strong> để ôn lại toàn bộ.</p></div>
          ` : `
            <div class="flex-col gap-3">
              ${list.map((item, idx) => {
                const picked = quizAnswers[item.id];
                const isAnswered = picked !== undefined;
                const everSolved = Boolean(embState.quizSolved[item.id]);
                return `
                  <article class="card flex-col gap-2">
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <span class="badge ${item.stage === 'B2' ? 'badge-blue' : 'badge-cyan'}">Câu ${idx + 1} · ${esc(item.stage)}</span>
                      ${everSolved ? '<span class="badge badge-green">✓ Đã từng giải đúng</span>' : ''}
                    </div>
                    <div class="font-semibold text-sm" style="line-height:1.55;">${fmtRich(item.q)}</div>
                    <div class="flex-col gap-2">
                      ${item.opts.map((opt, oi) => {
                        let cls = '';
                        if (isAnswered) {
                          if (oi === item.ans) cls = 'correct';
                          else if (oi === picked) cls = 'wrong';
                        }
                        return `<button type="button" class="emb-quiz-opt ${cls}" data-quiz-pick="${esc(item.id)}" data-opt-idx="${oi}" ${isAnswered ? 'disabled' : ''}><strong>${String.fromCharCode(65 + oi)}.</strong> ${fmtRich(opt)}</button>`;
                      }).join('')}
                    </div>
                    ${isAnswered ? `
                      <div class="emb-meta-box" style="background:${picked === item.ans ? 'var(--status-success-bg)' : 'var(--status-error-bg)'}; border-color:${picked === item.ans ? 'var(--status-success-border)' : 'var(--status-error-border)'};">
                        <strong>${picked === item.ans ? '✓ Chính xác!' : '✗ Chưa đúng — Đáp án đúng là ' + String.fromCharCode(65 + item.ans)}</strong>
                        <span>${fmtRich(item.exp)}</span>
                      </div>
                    ` : ''}
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    function renderPcbTab(embState, summary) {
      if (!pcbData) {
        return '<div class="card"><p>Không tải được dữ liệu Học viện Thiết kế PCB.</p></div>';
      }
      const levels = pcbData.levels || [];
      const selectedLv = pcbLevelFilter === 'all' ? null : (levels.find((lv) => lv.id === pcbLevelFilter) || levels[0]);
      const checks = pcbData.checklist || [];
      const checksDone = checks.filter((c) => embState.pcbChecks && embState.pcbChecks[c.id]).length;
      const totalPcbChapters = levels.reduce((acc, lv) => acc + ((pcbTextbook[lv.id] && pcbTextbook[lv.id].chapters) ? pcbTextbook[lv.id].chapters.length : 0), 0);

      // IPC-2221 (conservative) vs IPC-2152 (modern with nearby copper plane heat-sinking) + IR Drop + IPC-2221B Table 6-1
      const I = Math.max(0.05, Number(pcbCalcCurr) || 1.0);
      const oz = Math.max(0.5, Number(pcbCalcOz) || 1);
      const dT = Math.max(5, Number(pcbCalcTemp) || 10);
      const V = Math.max(1, Number(pcbCalcVolt) || 12);
      const Lmm = Math.max(1, Number(pcbCalcLen) || 50);
      const thicknessMil = oz * 1.378;
      const areaExt2221 = Math.pow(I / (0.048 * Math.pow(dT, 0.44)), 1 / 0.725);
      const areaInt2221 = Math.pow(I / (0.024 * Math.pow(dT, 0.44)), 1 / 0.725);
      const wExtMm = Math.max(0.15, (areaExt2221 / thicknessMil) * 0.0254);
      const wIntMm = Math.max(0.15, (areaInt2221 / thicknessMil) * 0.0254);
      // IPC-2152 approximation (FR-4 with nearby copper plane within ~0.5mm heat-sinking)
      const wExt2152Mm = Math.max(0.15, wExtMm * 0.62);
      const wInt2152Mm = Math.max(0.15, wExt2152Mm * 1.28);
      // Copper resistance & IR drop at T = 25 + dT (°C) using IPC-2221 width
      const tCopperM = oz * 35e-6;
      const rhoHot = 1.724e-8 * (1 + 0.00393 * dT);
      const traceResOhm = rhoHot * (Lmm / 1000) / ((wExtMm / 1000) * tCopperM);
      const vDropMv = traceResOhm * I * 1000;
      const recVias = Math.max(1, Math.ceil(I / 0.5));
      // IPC-2221B Table 6-1 exact columns (B1 internal, B2 bare external ≤3050m, B4 permanent polymer coated)
      let clrB1 = 0.05, clrB2 = 0.10, clrB4 = 0.05;
      if (V <= 15) { clrB1 = 0.05; clrB2 = 0.10; clrB4 = 0.05; }
      else if (V <= 30) { clrB1 = 0.05; clrB2 = 0.10; clrB4 = 0.05; }
      else if (V <= 50) { clrB1 = 0.10; clrB2 = 0.60; clrB4 = 0.13; }
      else if (V <= 100) { clrB1 = 0.10; clrB2 = 0.60; clrB4 = 0.13; }
      else if (V <= 150) { clrB1 = 0.20; clrB2 = 0.60; clrB4 = 0.40; }
      else if (V <= 300) { clrB1 = 0.20; clrB2 = 1.25; clrB4 = 0.40; }
      else if (V <= 500) { clrB1 = 0.25; clrB2 = 2.50; clrB4 = 0.80; }
      else {
        const extra = V - 500;
        clrB1 = 0.25 + extra * 0.00025;
        clrB2 = 2.50 + extra * 0.005;
        clrB4 = 0.80 + extra * 0.00305;
      }

      return `
        <div class="flex-col gap-4">
          <section class="card card-accent flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title" style="margin:0;">🔌 ${esc(pcbData.title)}</h3>
                <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">${esc(pcbData.subtitle)}</p>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge badge-blue">📚 ${totalPcbChapters} Chương chuẩn IPC · TI · ADI · Ott</span>
                <span class="badge badge-cyan">Checklist đặt xưởng: ${checksDone}/${checks.length}</span>
              </div>
            </div>
            <div class="tabs sub-tabs" role="tablist" aria-label="Mục con Học viện Thiết kế Mạch PCB">
              <button type="button" role="tab" class="tab-btn ${pcbSub === 'levels' ? 'active' : ''}" data-pcb-sub="levels">📐 ${levels.length} Cấp độ (${totalPcbChapters} Chương)</button>
              <button type="button" role="tab" class="tab-btn ${pcbSub === 'stackup' ? 'active' : ''}" data-pcb-sub="stackup">🧱 Stackup 2 · 4 · 6 · 8 Lớp</button>
              <button type="button" role="tab" class="tab-btn ${pcbSub === 'eda' ? 'active' : ''}" data-pcb-sub="eda">🛠 EasyEDA · KiCad · Altium · Cadence</button>
              <button type="button" role="tab" class="tab-btn ${pcbSub === 'calc' ? 'active' : ''}" data-pcb-sub="calc">📏 Máy tính IPC-2221 / IPC-2152</button>
              <button type="button" role="tab" class="tab-btn ${pcbSub === 'checklist' ? 'active' : ''}" data-pcb-sub="checklist">✅ Checklist ${checks.length} điểm (${checksDone}/${checks.length})</button>
            </div>
          </section>

          ${pcbSub === 'stackup' && pcbData.stackupStudio ? (() => {
            const st = pcbData.stackupStudio;
            const guides = st.layerGuides || [];
            const showEm = pcbStackupTab === 'all' || pcbStackupTab === 'em';
            const showGuides = pcbStackupTab === 'all' ? guides : (pcbStackupTab === 'em' || pcbStackupTab === 'rules' ? [] : guides.filter((g) => g.id === pcbStackupTab));
            const showRules = pcbStackupTab === 'all' || pcbStackupTab === 'rules';
            return `
              <section class="card flex-col gap-3" style="border-left:4px solid #6366f1;">
                <div>
                  <h4 class="card-title" style="margin:0;">🧱 ${esc(st.title)}</h4>
                  <p class="text-xs text-muted mt-1" style="margin-bottom:0; line-height:1.55;">${fmtRich(st.subtitle)}</p>
                </div>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-sm ${pcbStackupTab === 'all' ? 'btn-primary' : 'btn-ghost'}" data-pcb-stackup="all">Tất cả 2 · 4 · 6 · 8 Lớp</button>
                  <button type="button" class="btn btn-sm ${pcbStackupTab === 'em' ? 'btn-primary' : 'btn-ghost'}" data-pcb-stackup="em">⚛️ Điện từ học &amp; Bảng JLCPCB</button>
                  ${guides.map((g) => `<button type="button" class="btn btn-sm ${pcbStackupTab === g.id ? 'btn-primary' : 'btn-ghost'}" data-pcb-stackup="${esc(g.id)}">${esc(g.tabLabel)}</button>`).join('')}
                  <button type="button" class="btn btn-sm ${pcbStackupTab === 'rules' ? 'btn-amber' : 'btn-ghost'}" data-pcb-stackup="rules">⚡ 6 Luật Liên tầng &amp; So sánh</button>
                </div>
              </section>

              <div class="flex-col gap-4">
                ${showEm && st.emFoundation ? `
                  <article class="card flex-col gap-3" style="border-left:4px solid #0ea5e9;">
                    <div>
                      <span class="badge badge-blue">⚛️ Lý thuyết Cốt lõi · Rick Hartley · Henry Ott · Eric Bogatin</span>
                      <h4 class="card-title mt-2" style="margin-bottom:0.2rem; font-size:1.05rem;">${esc(st.emFoundation.title)}</h4>
                      <p class="text-xs text-muted" style="margin:0; line-height:1.55;">${fmtRich(st.emFoundation.subtitle)}</p>
                    </div>
                    <div class="flex-col gap-3">
                      ${(st.emFoundation.chapters || []).map((ch, idx) => `
                        <section class="emb-tb-chapter">
                          <div class="emb-tb-chapter-hd">
                            <span class="badge badge-cyan">Định luật ${idx + 1}</span>
                            <h5 style="margin:0; font-size:0.95rem;">${fmtRich(ch.title)}</h5>
                          </div>
                          <div class="emb-tb-body">
                            ${(ch.body || []).map((p) => `<p class="emb-tb-prose">${fmtRich(p)}</p>`).join('')}
                          </div>
                        </section>
                      `).join('')}
                    </div>
                    ${st.emFoundation.fabTable ? `
                      <div class="flex-col gap-2">
                        <strong class="text-sm">🏭 ${fmtRich(st.emFoundation.fabTable.title)}</strong>
                        <div class="emb-table-wrap">
                          <table class="emb-table">
                            <thead><tr>${st.emFoundation.fabTable.headers.map((h) => `<th>${fmtRich(h)}</th>`).join('')}</tr></thead>
                            <tbody>
                              ${st.emFoundation.fabTable.rows.map((row) => `
                                <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                              `).join('')}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ` : ''}
                    ${st.emFoundation.references && st.emFoundation.references.length ? `
                      <div class="emb-meta-box" style="background:var(--bg-surface-muted);">
                        <strong class="text-xs">📚 Nguồn tài liệu chuẩn quốc tế:</strong>
                        <ul style="margin:0.3rem 0 0 0; padding-left:1.15rem; font-size:0.8rem; line-height:1.55;">
                          ${st.emFoundation.references.map((r) => `<li>${esc(r)}</li>`).join('')}
                        </ul>
                      </div>
                    ` : ''}
                  </article>
                ` : ''}

                ${showGuides.map((g) => `
                  <article class="card flex-col gap-3" style="border-left:4px solid ${g.id === '8L' ? '#dc2626' : g.id === '6L' ? '#9333ea' : g.id === '4L' ? '#2563eb' : 'var(--accent-cyan)'};">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="badge ${g.id === '8L' ? 'badge-red' : g.id === '6L' ? 'badge-blue' : 'badge-cyan'}">${esc(g.badge)}</span>
                      <span class="badge badge-neutral">Xưởng: ${esc(g.jlcpcbCode)}</span>
                    </div>
                    <h4 class="card-title" style="margin:0; font-size:1.03rem;">${esc(g.title)}</h4>
                    <div class="text-xs text-muted"><strong>Ứng dụng phù hợp nhất:</strong> ${esc(g.targetUse)}</div>

                    <div class="pcb-why-box">
                      <strong>💡 Bản chất Điện từ &amp; Lý do Phân bố Lớp:</strong>
                      <div class="mt-1">${fmtRich(g.whySummary)}</div>
                    </div>

                    <figure class="pcb-svg-box" style="margin:0;">
                      ${g.svg}
                      <figcaption class="pcb-svg-caption"><strong>Mặt cắt Stackup trực quan:</strong> ${esc(g.svgCaption)}</figcaption>
                    </figure>

                    ${g.deepNote ? `
                      <div class="emb-tb-chapter" style="padding:0.85rem 1rem;">
                        <strong class="text-sm" style="color:var(--accent-cyan);">🔬 Phân tích Kỹ thuật Chuyên sâu (${esc(g.id)}):</strong>
                        <p class="emb-tb-prose mt-1" style="margin-bottom:0;">${fmtRich(g.deepNote)}</p>
                      </div>
                    ` : ''}

                    ${g.workedCalc ? `
                      <div class="emb-tb-worked">
                        <strong class="text-sm">🧮 Kiểm chứng Số liệu Thực tế (${esc(g.id)}):</strong>
                        <p class="emb-tb-prose mt-1" style="margin-bottom:0;">${fmtRich(g.workedCalc)}</p>
                      </div>
                    ` : ''}

                    <div class="flex-col gap-2">
                      <strong class="text-sm">📋 So sánh các Cấu trúc Xếp lớp Thực tế:</strong>
                      <div class="grid-2">
                        ${(g.variants || []).map((v) => `
                          <div class="emb-meta-box" style="padding:0.75rem; background:var(--bg-surface-muted); border-color:var(--border-strong);">
                            <strong style="font-size:0.86rem; color:var(--ink-primary);">${esc(v.name)}</strong>
                            <div class="text-xs mt-1" style="font-family:var(--font-mono); color:var(--accent-cyan);">${esc(v.order)}</div>
                            <div class="text-xs mt-2" style="line-height:1.55;"><b style="color:var(--status-success);">✓ Ưu điểm:</b> ${fmtRich(v.pros)}</div>
                            <div class="text-xs mt-1" style="line-height:1.55;"><b style="color:var(--accent-amber);">⚠ Lưu ý:</b> ${fmtRich(v.cons)}</div>
                          </div>
                        `).join('')}
                      </div>
                    </div>

                    <div class="flex-col gap-2">
                      <strong class="text-sm">🗂 Bảng Phân nhiệm Chi tiết Từng Lớp (Layer Assignment):</strong>
                      <div class="emb-table-wrap">
                        <table class="emb-table">
                          <thead>
                            <tr><th>Lớp</th><th>Vai trò chính</th><th>Đồng</th><th>Mặt tham chiếu / Dây đi</th><th>Lưu ý bắt buộc</th></tr>
                          </thead>
                          <tbody>
                            ${(g.layerTable || []).map((row) => `
                              <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                            `).join('')}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </article>
                `).join('')}

                ${showRules ? `
                  <article class="card flex-col gap-3" style="border-left:4px solid #f59e0b;">
                    <h4 class="card-title" style="margin:0;">⚡ 6 Luật Vàng Phân Bố Liên Tầng (Inter-Layer Distribution Rules)</h4>
                    <figure class="pcb-svg-box" style="margin:0;">
                      ${st.interLayerSvg}
                      <figcaption class="pcb-svg-caption"><strong>Minh họa Liên tầng:</strong> ${esc(st.interLayerSvgCaption)}</figcaption>
                    </figure>
                    <div class="grid-2">
                      ${(st.interLayerRules || []).map((r) => `
                        <div class="emb-meta-box" style="padding:0.75rem; background:var(--bg-surface-muted); border-color:var(--border-strong);">
                          <strong style="font-size:0.86rem;">${fmtRich(r.title)}</strong>
                          <div class="text-xs mt-1" style="line-height:1.58;">${fmtRich(r.desc)}</div>
                        </div>
                      `).join('')}
                    </div>
                  </article>

                  <article class="card flex-col gap-3">
                    <h4 class="card-title" style="margin:0;">🧭 Bảng Quyết định Chọn Nhanh: 2 Lớp vs 4 Lớp vs 6 Lớp vs 8 Lớp</h4>
                    <div class="emb-table-wrap">
                      <table class="emb-table">
                        <thead><tr>${st.decisionMatrix.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                        <tbody>
                          ${st.decisionMatrix.rows.map((row) => `
                            <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </article>
                ` : ''}
              </div>
            `;
          })() : pcbSub === 'levels' ? (() => {
            const navBar = `
              <div class="flex gap-2 flex-wrap" id="pcb-level-top">
                <button type="button" class="btn btn-sm ${pcbLevelFilter === 'all' ? 'btn-primary' : 'btn-ghost'}" data-pcb-lv="all">📋 Danh mục ${levels.length} Cấp</button>
                ${levels.map((lv) => `<button type="button" class="btn btn-sm ${pcbLevelFilter === lv.id ? 'btn-primary' : 'btn-ghost'}" data-pcb-lv="${esc(lv.id)}">Cấp ${lv.num}</button>`).join('')}
              </div>
            `;
            if (!selectedLv) {
              return `
                ${navBar}
                <div class="grid-2">
                  ${levels.map((lv) => {
                    const tb = pcbTextbook[lv.id] || null;
                    const chs = (tb && tb.chapters) || [];
                    return `
                      <article class="card flex-col gap-2" style="border-left:4px solid ${lv.num >= 9 ? '#dc2626' : lv.num >= 6 ? '#6366f1' : 'var(--accent-cyan)'}; justify-content:space-between;">
                        <div class="flex-col gap-2">
                          <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="badge ${lv.num >= 9 ? 'badge-red' : lv.num >= 6 ? 'badge-blue' : 'badge-cyan'}">${esc(lv.badge)}</span>
                            <span class="badge badge-neutral">📚 ${chs.length} chương · ~${tb ? tb.readMins : 15}p</span>
                          </div>
                          <h4 class="card-title" style="margin:0; font-size:0.96rem; line-height:1.4;">Cấp ${lv.num}: ${esc(lv.title)}</h4>
                          ${chs.length ? `
                            <ul style="margin:0; padding-left:1.05rem; font-size:0.8rem; color:var(--ink-secondary); display:flex; flex-direction:column; gap:0.2rem; line-height:1.45;">
                              ${chs.map((c) => `<li>${fmtRich(c.title)}</li>`).join('')}
                            </ul>
                          ` : ''}
                        </div>
                        <div class="mt-2">
                          <button type="button" class="btn btn-sm btn-primary" data-pcb-lv="${esc(lv.id)}" style="width:100%;">📖 Đọc giáo trình chuyên sâu + Hình SVG →</button>
                        </div>
                      </article>
                    `;
                  }).join('')}
                </div>
              `;
            }

            const lv = selectedLv;
            const lvIdx = levels.findIndex((x) => x.id === lv.id);
            const prevLv = lvIdx > 0 ? levels[lvIdx - 1] : null;
            const nextLv = lvIdx >= 0 && lvIdx < levels.length - 1 ? levels[lvIdx + 1] : null;
            const tb = pcbTextbook[lv.id] || null;
            const chs = (tb && tb.chapters) || [];

            return `
              ${navBar}
              <article class="card flex-col gap-4" style="border-left:4px solid ${lv.num >= 9 ? '#dc2626' : lv.num >= 6 ? '#6366f1' : 'var(--accent-cyan)'};">
                <div class="flex-col gap-2">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${lv.num >= 9 ? 'badge-red' : lv.num >= 6 ? 'badge-blue' : 'badge-cyan'}">${esc(lv.badge)}</span>
                    <span class="badge badge-neutral">${esc(lv.tier)}</span>
                    ${tb ? `<span class="badge badge-green">📚 ${chs.length} chương · ~${tb.readMins} phút đọc · Chuẩn quốc tế</span>` : ''}
                  </div>
                  <h4 class="card-title" style="margin:0; font-size:1.12rem; line-height:1.4;">Cấp độ ${lv.num}: ${esc(lv.title)}</h4>
                </div>

                ${tb ? `
                  <nav class="emb-tb-toc" aria-label="Mục lục nhảy nhanh giáo trình PCB">
                    <span class="emb-tb-toc-label">📑 Mục lục nhanh:</span>
                    <button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-why">💡 Bản chất</button>
                    <button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-svg">🖼 Hình SVG</button>
                    ${chs.map((_, ci) => `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-ch-${ci + 1}">📖 Chương ${ci + 1}</button>`).join('')}
                    ${tb.specTable ? `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-spec">📊 Bảng chuẩn</button>` : ''}
                    ${tb.workedExample ? `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-worked">🧮 Tính toán</button>` : ''}
                    ${tb.debugCase ? `<button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-debug">🔧 Debug thực tế</button>` : ''}
                    <button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-eda">🛠 4 Phần mềm EDA</button>
                    <button type="button" class="emb-tb-toc-btn" data-scroll-sec="pcb-sec-refs">📚 Nguồn chuẩn</button>
                  </nav>
                ` : ''}

                <div class="pcb-why-box" id="pcb-sec-why">
                  <strong>💡 ${fmtRich(lv.whyTitle)}</strong>
                  <div class="mt-1">${fmtRich(lv.whyText)}</div>
                </div>

                <figure class="pcb-svg-box" style="margin:0;" id="pcb-sec-svg">
                  ${lv.svg}
                  <figcaption class="pcb-svg-caption"><strong>Minh họa trực quan:</strong> ${esc(lv.svgCaption)}</figcaption>
                </figure>

                ${chs.length ? `
                  <div class="flex-col gap-3">
                    ${chs.map((ch, ci) => `
                      <section class="emb-tb-chapter" id="pcb-sec-ch-${ci + 1}">
                        <div class="emb-tb-chapter-hd">
                          <span class="badge badge-cyan">Chương ${ci + 1}/${chs.length}</span>
                          <h5 style="margin:0; font-size:0.98rem; line-height:1.4;">${fmtRich(ch.title)}</h5>
                        </div>
                        <div class="emb-tb-body">
                          ${(ch.body || []).map((p) => `<p class="emb-tb-prose">${fmtRich(p)}</p>`).join('')}
                        </div>
                      </section>
                    `).join('')}
                  </div>
                ` : ''}

                ${tb && tb.specTable ? `
                  <section class="flex-col gap-2" id="pcb-sec-spec">
                    <strong class="text-sm">📊 ${fmtRich(tb.specTable.title)}</strong>
                    <div class="emb-table-wrap">
                      <table class="emb-table">
                        <thead><tr>${tb.specTable.headers.map((h) => `<th>${fmtRich(h)}</th>`).join('')}</tr></thead>
                        <tbody>
                          ${tb.specTable.rows.map((row) => `
                            <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                          `).join('')}
                        </tbody>
                      </table>
                    </div>
                  </section>
                ` : ''}

                ${tb && tb.workedExample ? `
                  <section class="emb-tb-worked" id="pcb-sec-worked">
                    <strong class="text-sm">🧮 ${fmtRich(tb.workedExample.title)}</strong>
                    <ol style="margin:0.5rem 0 0.5rem 0; padding-left:1.25rem; display:flex; flex-direction:column; gap:0.4rem; font-size:0.86rem; line-height:1.6;">
                      ${(tb.workedExample.steps || []).map((s) => `<li>${fmtRich(s)}</li>`).join('')}
                    </ol>
                    <div class="text-sm" style="padding-top:0.45rem; border-top:1px dashed var(--border-strong);"><strong>✅ Kết luận thiết kế:</strong> ${fmtRich(tb.workedExample.result)}</div>
                  </section>
                ` : ''}

                ${tb && tb.debugCase ? `
                  <section class="emb-tb-debug" id="pcb-sec-debug">
                    <strong class="text-sm">🔧 ${fmtRich(tb.debugCase.title)}</strong>
                    <div class="flex-col gap-2 mt-2" style="font-size:0.86rem; line-height:1.6;">
                      <div><strong>⚡ Triệu chứng đo tại Lab:</strong> ${fmtRich(tb.debugCase.symptom)}</div>
                      <div><strong>🔍 Nguyên nhân gốc rễ:</strong> ${fmtRich(tb.debugCase.rootCause)}</div>
                      <div><strong>🛠 Cách xử lý triệt để:</strong> ${fmtRich(tb.debugCase.fix)}</div>
                    </div>
                  </section>
                ` : ''}

                <div class="flex-col gap-2">
                  <strong class="text-sm">📋 Tóm tắt Bộ Luật Bắt Buộc Ghi Nhớ:</strong>
                  <ul style="margin:0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.35rem; font-size:0.86rem; line-height:1.58;">
                    ${(lv.rules || []).map((r) => `<li>${fmtRich(r)}</li>`).join('')}
                  </ul>
                </div>

                <div class="emb-meta-box" id="pcb-sec-eda" style="background:var(--bg-surface-muted); border-color:var(--border-strong);">
                  <strong>🛠 Cách thao tác trực tiếp trên EasyEDA · KiCad · Altium Designer · Cadence EDA:</strong>
                  <ul style="margin:0.35rem 0 0 0; padding-left:1.15rem; display:flex; flex-direction:column; gap:0.3rem; font-size:0.84rem; line-height:1.58;">
                    ${(lv.edaNotes || []).map((n) => `<li>${fmtRich(n)}</li>`).join('')}
                  </ul>
                </div>

                ${tb && tb.references && tb.references.length ? `
                  <div class="emb-meta-box" id="pcb-sec-refs" style="background:var(--bg-surface-muted);">
                    <strong class="text-xs">📚 Nguồn tài liệu chuẩn quốc tế đã đối chiếu:</strong>
                    <ul style="margin:0.3rem 0 0 0; padding-left:1.15rem; font-size:0.81rem; line-height:1.58;">
                      ${tb.references.map((r) => `<li>${esc(r)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}

                <div class="flex items-center justify-between flex-wrap gap-2" style="padding-top:0.75rem; border-top:1px solid var(--border-subtle);">
                  ${prevLv ? `<button type="button" class="btn btn-sm btn-ghost" data-pcb-lv="${esc(prevLv.id)}" data-pcb-scrolltop="1">← Cấp ${prevLv.num}: ${esc(prevLv.badge.replace(/^Cấp \d+ · /, ''))}</button>` : '<span></span>'}
                  <button type="button" class="btn btn-sm btn-ghost" data-pcb-lv="all" data-pcb-scrolltop="1">📋 Danh mục 12 Cấp</button>
                  ${nextLv ? `<button type="button" class="btn btn-sm btn-primary" data-pcb-lv="${esc(nextLv.id)}" data-pcb-scrolltop="1">Cấp ${nextLv.num}: ${esc(nextLv.badge.replace(/^Cấp \d+ · /, ''))} →</button>` : '<span></span>'}
                </div>
              </article>
            `;
          })() : pcbSub === 'eda' ? `
            <section class="card flex-col gap-3">
              <div class="pcb-why-box">
                <strong>🧭 Định hướng chọn phần mềm thông minh (không học lan man):</strong>
                <div class="mt-1">${fmtRich(pcbData.edaComparison.roadmapTip)}</div>
              </div>
              <div class="emb-table-wrap">
                <table class="emb-table">
                  <thead>
                    <tr>${pcbData.edaComparison.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${pcbData.edaComparison.rows.map((row) => `
                      <tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${fmtRich(cell)}</strong>` : fmtRich(cell)}</td>`).join('')}</tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : pcbSub === 'calc' ? `
            <section class="card flex-col gap-4">
              <div>
                <h4 class="card-title" style="margin:0;">📏 Máy tính Luật PCB Chuẩn IPC-2221B · IPC-2152 &amp; Sụt áp IR Drop</h4>
                <p class="text-xs text-muted mt-1">So sánh trực tiếp chuẩn bảo thủ <strong>IPC-2221</strong>, chuẩn hiện đại có Plane tản nhiệt <strong>IPC-2152</strong>, kiểm tra <strong>Sụt áp IR Drop</strong> và tra bảng khe hở <strong>IPC-2221B Table 6-1</strong> (B1 / B2 / B4).</p>
              </div>
              <div class="pcb-calc-grid">
                <div class="form-field">
                  <label class="form-label" for="pcb-calc-curr">Dòng điện tối đa (A)</label>
                  <input id="pcb-calc-curr" type="number" step="0.1" min="0.05" max="30" class="input" value="${pcbCalcCurr}" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="pcb-calc-oz">Độ dày lớp đồng (oz)</label>
                  <select id="pcb-calc-oz" class="select">
                    <option value="1" ${pcbCalcOz == 1 ? 'selected' : ''}>1 oz (35 µm — Phổ thông)</option>
                    <option value="2" ${pcbCalcOz == 2 ? 'selected' : ''}>2 oz (70 µm — Công suất)</option>
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label" for="pcb-calc-temp">Mức tăng nhiệt ΔT (°C)</label>
                  <select id="pcb-calc-temp" class="select">
                    <option value="10" ${pcbCalcTemp == 10 ? 'selected' : ''}>10°C (Chuẩn an toàn mát)</option>
                    <option value="20" ${pcbCalcTemp == 20 ? 'selected' : ''}>20°C (Gọn hơn, ấm nhẹ)</option>
                    <option value="30" ${pcbCalcTemp == 30 ? 'selected' : ''}>30°C (Dòng cao giới hạn)</option>
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label" for="pcb-calc-len">Chiều dài dây L (mm)</label>
                  <input id="pcb-calc-len" type="number" step="5" min="1" max="1000" class="input" value="${pcbCalcLen}" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="pcb-calc-volt">Điện áp đỉnh DC/AC Peak (V)</label>
                  <input id="pcb-calc-volt" type="number" step="1" min="1" max="1000" class="input" value="${pcbCalcVolt}" />
                </div>
              </div>

              <div class="pcb-calc-results">
                <div class="pcb-calc-metric">
                  <span class="text-xs text-muted">Bề rộng dây chuẩn IPC-2221 (Bảo thủ)</span>
                  <strong>${wExtMm.toFixed(2)} mm (${(wExtMm / 0.0254).toFixed(1)} mil)</strong>
                  <span class="text-xs text-muted">Lớp trong IPC-2221: <b>${wIntMm.toFixed(2)} mm</b></span>
                </div>
                <div class="pcb-calc-metric">
                  <span class="text-xs text-muted">Bề rộng dây chuẩn IPC-2152 (Có GND Plane gần)</span>
                  <strong style="color:var(--status-success);">${wExt2152Mm.toFixed(2)} mm (${(wExt2152Mm / 0.0254).toFixed(1)} mil)</strong>
                  <span class="text-xs text-muted">Lớp trong IPC-2152: <b>${wInt2152Mm.toFixed(2)} mm</b> (plane tản nhiệt +40–60%)</span>
                </div>
                <div class="pcb-calc-metric">
                  <span class="text-xs text-muted">Điện trở dây &amp; Sụt áp IR Drop (L = ${Lmm} mm)</span>
                  <strong style="color:${vDropMv > 50 ? 'var(--accent-amber)' : 'var(--accent-cyan)'};">${vDropMv.toFixed(1)} mV (${(traceResOhm * 1000).toFixed(1)} mΩ)</strong>
                  <span class="text-xs text-muted">Số Via 0.3mm song song tối thiểu: <b>${recVias} Via</b> (~0.5A/via)</span>
                </div>
                <div class="pcb-calc-metric">
                  <span class="text-xs text-muted">Khoảng hở IPC-2221B Table 6-1 (${V} V peak)</span>
                  <strong style="font-size:1.0rem;">B2 trần: ${clrB2.toFixed(2)} mm · B1 trong: ${clrB1.toFixed(2)} mm</strong>
                  <span class="text-xs text-muted">B4 phủ polymer: <b>${clrB4.toFixed(2)} mm</b>${V >= 50 ? ' · ⚠ Điện lưới 230VAC (325Vp) bắt buộc áp dụng IEC 62368-1 (Reinforced ≥ 6.4 mm + khoét rãnh)!' : ' · Nên giữ tối thiểu 0.15–0.20 mm theo DRC xưởng'}</span>
                </div>
              </div>
            </section>
          ` : `
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h4 class="card-title" style="margin:0;">✅ Checklist ${checks.length} Điểm Soát Mạch Trước Khi Xuất Gerber Đặt Xưởng</h4>
                  <p class="text-xs text-muted mt-1">Hoàn thành: <strong>${checksDone}/${checks.length} điểm</strong> · Tự động lưu trên máy của bạn.</p>
                </div>
                <span class="badge ${checksDone === checks.length ? 'badge-green' : 'badge-amber'}">${Math.round((checksDone / Math.max(1, checks.length)) * 100)}% sẵn sàng</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${Math.round((checksDone / Math.max(1, checks.length)) * 100)}%;"></div></div>
              <div class="flex-col gap-2">
                ${checks.map((ck, idx) => {
                  const done = Boolean(embState.pcbChecks && embState.pcbChecks[ck.id]);
                  return `
                    <label class="checklist-item ${done ? 'done' : ''}" style="cursor:pointer; justify-content:flex-start; gap:0.75rem;">
                      <input type="checkbox" data-toggle-pcb-check="${esc(ck.id)}" ${done ? 'checked' : ''} style="width:17px;height:17px;flex-shrink:0;accent-color:var(--status-success);" />
                      <div class="flex items-center gap-2 flex-wrap" style="flex:1;">
                        <span class="badge badge-neutral">${idx + 1}. ${esc(ck.cat)}</span>
                        <span class="text-sm">${fmtRich(ck.text)}</span>
                      </div>
                    </label>
                  `;
                }).join('')}
              </div>
            </section>
          `}
        </div>
      `;
    }

    function paint() {
      const embState = store.getEmbeddedState();
      const summary = store.getEmbeddedSummary();
      const titleEl = document.getElementById('topbar-title');
      if (window.LexiApp.ui && window.LexiApp.ui.setEmbeddedActiveTab) {
        window.LexiApp.ui.setEmbeddedActiveTab(activeTab);
      }

      if (selectedLessonId) {
        const pageHtml = renderLessonDetailPage(embState);
        if (pageHtml) {
          const hit = flatLessons.find((x) => x.lesson.id === selectedLessonId);
          if (titleEl && hit) titleEl.textContent = `Bài giảng Nhúng · ${hit.phase.id}`;
          container.innerHTML = pageHtml;
        }
      }

      if (!selectedLessonId && selectedLabId) {
        const labHtml = renderLabDetailPage(embState);
        if (labHtml) {
          const hitLab = labsData.find((x) => x.id === selectedLabId);
          if (titleEl && hitLab) titleEl.textContent = `Thực hành Code · ${hitLab.stage}`;
          container.innerHTML = labHtml;
        }
      }

      if (!selectedLessonId && !selectedLabId) {
        if (titleEl) titleEl.textContent = 'Kỹ thuật Nhúng (Cơ bản → Nâng cao · A → B)';
        let tabContent = '';
        if (activeTab === 'roadmap') tabContent = renderRoadmapTab(embState, summary);
        else if (activeTab === 'pcb') tabContent = renderPcbTab(embState, summary);
        else if (activeTab === 'labs') tabContent = renderLabsTab(embState, summary);
        else if (activeTab === 'interview') tabContent = renderInterviewTab(embState, summary);
        else if (activeTab === 'quiz') tabContent = renderQuizTab(embState, summary);
        else if (activeTab === 'software') tabContent = renderSoftwareTab(embState, summary);
        else if (activeTab === 'projects') tabContent = renderProjectsTab(embState, summary);
        else if (activeTab === 'schedule') tabContent = renderScheduleTab(embState);
        else if (activeTab === 'english') tabContent = renderEnglishTab();
        else tabContent = renderQuizTab(embState, summary);

        container.innerHTML = `
          <div class="flex-col gap-5">
            ${renderHero(summary)}
            <div class="tabs" role="tablist">
              <button type="button" class="tab-btn ${activeTab === 'roadmap' ? 'active' : ''}" data-emb-tab="roadmap">📖 Lý thuyết &amp; Sổ tay (${summary.lessonsDone}/${summary.lessonsTotal})</button>
              <button type="button" class="tab-btn ${activeTab === 'pcb' ? 'active' : ''}" data-emb-tab="pcb">🔌 PCB (12 Cấp · 2-4-6-8L)</button>
              <button type="button" class="tab-btn ${activeTab === 'labs' ? 'active' : ''}" data-emb-tab="labs">💻 Bài tập Lập trình (${summary.labsDone}/${summary.labsTotal})</button>
              <button type="button" class="tab-btn ${activeTab === 'interview' ? 'active' : ''}" data-emb-tab="interview">🎯 Phỏng vấn (${summary.interviewDone}/${summary.interviewTotal})</button>
              <button type="button" class="tab-btn ${activeTab === 'quiz' ? 'active' : ''}" data-emb-tab="quiz">⚡ Quiz (${summary.quizSolved}/${summary.quizTotal})</button>
              <button type="button" class="tab-btn ${activeTab === 'software' ? 'active' : ''}" data-emb-tab="software">Phần mềm &amp; Bộ Kit</button>
              <button type="button" class="tab-btn ${activeTab === 'projects' ? 'active' : ''}" data-emb-tab="projects">8 Đồ án (${summary.projectsDone}/8)</button>
              <button type="button" class="tab-btn ${activeTab === 'schedule' ? 'active' : ''}" data-emb-tab="schedule">Lịch 2–3h &amp; Checklist 18T</button>
              <button type="button" class="tab-btn ${activeTab === 'english' ? 'active' : ''}" data-emb-tab="english">Tiếng Anh Nhúng &amp; Giao tiếp</button>
            </div>
            ${tabContent}
          </div>
        `;
      }

      // Bind tab switches
      container.querySelectorAll('[data-emb-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLessonId = null;
          selectedLabId = null;
          labReturnLessonId = null;
          activeTab = btn.getAttribute('data-emb-tab');
          paint();
        });
      });

      container.querySelectorAll('[data-open-handbooks]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLessonId = null;
          selectedLabId = null;
          labReturnLessonId = null;
          activeTab = 'roadmap';
          roadmapSub = 'handbooks';
          paint();
          scrollTopNow();
        });
      });

      // Open Full Lesson Page (click card or prev/next button)
      container.querySelectorAll('[data-open-lesson]').forEach((el) => {
        const openIt = () => {
          const lid = el.getAttribute('data-open-lesson');
          if (!lid) return;
          selectedLessonId = lid;
          selectedLabId = null;
          labReturnLessonId = null;
          lessonSubTab = 'theory';
          activeTab = 'roadmap';
          const hit = flatLessons.find((x) => x.lesson.id === lid);
          if (hit) openPhases[hit.phase.id] = true;
          paint();
          scrollTopNow();
        };
        el.addEventListener('click', (e) => {
          if (e.target && e.target.closest('input[type="checkbox"]')) return;
          openIt();
        });
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            if (e.target && e.target.tagName === 'INPUT') return;
            e.preventDefault();
            openIt();
          }
        });
      });

      // Open Full Coding Lab Page (from Labs tab or prev/next lab nav)
      container.querySelectorAll('[data-open-lab]').forEach((el) => {
        const openIt = () => {
          const id = el.getAttribute('data-open-lab');
          if (!id) return;
          selectedLabId = id;
          selectedLessonId = null;
          labSubTab = 'tier1';
          activeTab = 'labs';
          paint();
          scrollTopNow();
        };
        el.addEventListener('click', openIt);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openIt();
          }
        });
      });

      // Open Full Coding Lab Page directly from inside a Lesson Page
      container.querySelectorAll('[data-open-lab-from-lesson]').forEach((btn) => {
        btn.addEventListener('click', () => {
          labReturnLessonId = selectedLessonId;
          selectedLessonId = null;
          selectedLabId = btn.getAttribute('data-open-lab-from-lesson');
          labSubTab = 'tier1';
          activeTab = 'labs';
          paint();
          scrollTopNow();
        });
      });

      // Level-2 sub-tab switches inside Embedded sections & detail pages
      container.querySelectorAll('[data-roadmap-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          roadmapSub = btn.getAttribute('data-roadmap-sub');
          paint();
        });
      });
      container.querySelectorAll('[data-lesson-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          lessonSubTab = btn.getAttribute('data-lesson-sub');
          paint();
        });
      });
      container.querySelectorAll('[data-lab-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          labSubTab = btn.getAttribute('data-lab-sub');
          paint();
        });
      });
      container.querySelectorAll('[data-sw-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          swSubTab = btn.getAttribute('data-sw-sub');
          paint();
        });
      });
      container.querySelectorAll('[data-proj-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          projSubTab = btn.getAttribute('data-proj-sub');
          paint();
        });
      });
      container.querySelectorAll('[data-sched-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          schedSubTab = btn.getAttribute('data-sched-sub');
          paint();
        });
      });

      // Preserve unsaved lab code across sub-tab switches
      container.querySelectorAll('[data-lab-editor]').forEach((ta) => {
        ta.addEventListener('input', () => {
          unsavedLabDrafts[ta.getAttribute('data-lab-editor')] = ta.value;
        });
      });

      // Back buttons
      container.querySelectorAll('[data-back-roadmap]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLessonId = null;
          selectedLabId = null;
          labReturnLessonId = null;
          activeTab = 'roadmap';
          paint();
          scrollTopNow();
        });
      });
      container.querySelectorAll('[data-back-labs]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLabId = null;
          selectedLessonId = null;
          labReturnLessonId = null;
          activeTab = 'labs';
          paint();
          scrollTopNow();
        });
      });
      container.querySelectorAll('[data-back-to-lesson]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLessonId = btn.getAttribute('data-back-to-lesson');
          selectedLabId = null;
          labReturnLessonId = null;
          activeTab = 'roadmap';
          paint();
          scrollTopNow();
        });
      });

      // Lesson & Lab header completion toggle buttons + Self-check reveal + Quiz jump
      container.querySelectorAll('[data-toggle-lesson-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.toggleEmbeddedMap('lessons', btn.getAttribute('data-toggle-lesson-btn'));
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-lab-btn]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.toggleEmbeddedMap('labsDone', btn.getAttribute('data-toggle-lab-btn'));
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-selfcheck]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lid = btn.getAttribute('data-toggle-selfcheck');
          selfCheckOpen[lid] = !selfCheckOpen[lid];
          paint();
        });
      });
      container.querySelectorAll('[data-jump-stage-quiz]').forEach((btn) => {
        btn.addEventListener('click', () => {
          quizStage = btn.getAttribute('data-jump-stage-quiz');
          selectedLessonId = null;
          selectedLabId = null;
          activeTab = 'quiz';
          paint();
          scrollTopNow();
        });
      });

      // Copy code in deep theory
      container.querySelectorAll('[data-copy-deep]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lid = btn.getAttribute('data-copy-deep');
          const d = deepData.lessons && deepData.lessons[lid];
          if (d && d.handCode) copyToClipboard(d.handCode, 'Đã copy đoạn code nguyên lý!');
        });
      });

      // Track filters
      container.querySelectorAll('[data-track-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          trackFilter = btn.getAttribute('data-track-filter');
          paint();
        });
      });

      // Persist phase accordion open/close state
      container.querySelectorAll('[data-phase-box]').forEach((det) => {
        det.addEventListener('toggle', () => {
          openPhases[det.getAttribute('data-phase-box')] = det.open;
        });
      });

      // Jump to phase / gate from flow strip
      container.querySelectorAll('[data-jump-phase]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-jump-phase');
          roadmapSub = 'lessons';
          trackFilter = 'all';
          openPhases[pid] = true;
          paint();
          const el = container.querySelector('#emb-phase-' + pid);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      container.querySelectorAll('[data-jump-gate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          roadmapSub = 'gate';
          trackFilter = 'all';
          paint();
          scrollTopNow();
        });
      });

      // Coding Lab filters & handlers
      container.querySelectorAll('[data-lab-stage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          labStage = btn.getAttribute('data-lab-stage');
          paint();
        });
      });
      container.querySelectorAll('[data-lab-diff]').forEach((btn) => {
        btn.addEventListener('click', () => {
          labDiff = btn.getAttribute('data-lab-diff');
          paint();
        });
      });
      container.querySelectorAll('[data-save-draft]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-save-draft');
          const ta = container.querySelector(`[data-lab-editor="${id}"]`);
          const val = ta ? ta.value : (unsavedLabDrafts[id] || '');
          store.saveEmbeddedLabDraft(id, val);
          delete unsavedLabDrafts[id];
          if (window.LexiApp.ui && window.LexiApp.ui.toast) {
            window.LexiApp.ui.toast('Đã lưu nháp code tay của bạn!', 'success');
          }
        });
      });
      container.querySelectorAll('[data-copy-draft]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-copy-draft');
          const ta = container.querySelector(`[data-lab-editor="${id}"]`);
          if (ta) copyToClipboard(ta.value, 'Đã copy code trong khung soạn thảo!');
        });
      });
      container.querySelectorAll('[data-reset-draft]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-reset-draft');
          delete unsavedLabDrafts[id];
          store.saveEmbeddedLabDraft(id, '');
          paint();
        });
      });
      container.querySelectorAll('[data-copy-sol]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lb = labsData.find((x) => x.id === btn.getAttribute('data-copy-sol'));
          if (lb) copyToClipboard(lb.solutionCode, 'Đã copy đáp án code tay chuẩn!');
        });
      });
      container.querySelectorAll('[data-copy-vibe]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lb = labsData.find((x) => x.id === btn.getAttribute('data-copy-vibe'));
          if (lb) copyToClipboard(lb.vibePrompt, 'Đã copy Prompt Vibe Coding chuẩn kỹ sư!');
        });
      });
      container.querySelectorAll('[data-toggle-lab]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('labsDone', cb.getAttribute('data-toggle-lab'));
          paint();
        });
      });

      // Checkboxes: lessons, gate, kits, projects, day7, months
      container.querySelectorAll('[data-toggle-lesson]').forEach((cb) => {
        cb.addEventListener('click', (e) => e.stopPropagation());
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('lessons', cb.getAttribute('data-toggle-lesson'));
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-gate]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('gate', cb.getAttribute('data-toggle-gate'));
          paint();
        });
      });
      container.querySelectorAll('[data-sw-group]').forEach((btn) => {
        btn.addEventListener('click', () => {
          swGroup = btn.getAttribute('data-sw-group');
          paint();
        });
      });
      container.querySelectorAll('[data-cycle-sw]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.cycleEmbeddedSoftware(btn.getAttribute('data-cycle-sw'));
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-kit]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('kits', cb.getAttribute('data-toggle-kit'));
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-project]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('projects', cb.getAttribute('data-toggle-project'));
          paint();
        });
      });
      container.querySelectorAll('[data-save-proj-url]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = btn.getAttribute('data-save-proj-url');
          const inp = container.querySelector(`[data-proj-url-input="${pid}"]`);
          store.setEmbeddedProjectUrl(pid, inp ? inp.value : '');
          if (window.LexiApp.ui && window.LexiApp.ui.toast) {
            window.LexiApp.ui.toast('Đã lưu link dự án vào trình duyệt!', 'success');
          }
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-day7]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('day7', cb.getAttribute('data-toggle-day7'));
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-meng]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('monthsEng', cb.getAttribute('data-toggle-meng'));
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-memb]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('monthsEmb', cb.getAttribute('data-toggle-memb'));
          paint();
        });
      });

      const printBtn = container.querySelector('#emb-print-btn');
      if (printBtn) printBtn.addEventListener('click', () => window.print());

      // English sub-tabs, search, TTS, Save to SRS
      container.querySelectorAll('[data-eng-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          engSub = btn.getAttribute('data-eng-sub');
          paint();
        });
      });
      const vSearch = container.querySelector('#emb-vocab-search');
      if (vSearch) {
        vSearch.addEventListener('input', () => {
          vocabSearch = vSearch.value;
          paint();
          const fresh = container.querySelector('#emb-vocab-search');
          if (fresh) {
            fresh.focus();
            fresh.setSelectionRange(fresh.value.length, fresh.value.length);
          }
        });
      }
      container.querySelectorAll('[data-speak-text]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.LexiApp.speech) {
            window.LexiApp.speech.speak(btn.getAttribute('data-speak-text'));
          }
        });
      });
      container.querySelectorAll('[data-speak-slow]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.LexiApp.speech) {
            window.LexiApp.speech.speak(btn.getAttribute('data-speak-slow'), null, 0.75);
          }
        });
      });
      container.querySelectorAll('[data-add-emb-vocab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qLow = vocabSearch.trim().toLowerCase();
          const filtered = data.embeddedVocab.filter((v) =>
            !qLow || v.word.toLowerCase().includes(qLow) || v.meaning.toLowerCase().includes(qLow) || v.example.toLowerCase().includes(qLow)
          );
          const item = filtered[Number(btn.getAttribute('data-add-emb-vocab'))];
          if (!item) return;
          store.addCustomVocab({
            word: item.word,
            ipa: item.ipa,
            pos: item.pos,
            meaning: item.meaning,
            example: item.example,
            exampleVi: item.exampleVi,
            topic: 'Embedded & Datasheet',
            band: 'Kỹ thuật Nhúng'
          });
          if (window.LexiApp.ui && window.LexiApp.ui.toast) {
            window.LexiApp.ui.toast(`Đã thêm "${item.word}" vào Kho từ vựng & Flashcard SRS!`, 'success');
          }
          paint();
        });
      });
      container.querySelectorAll('[data-play-comm]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-play-comm');
          const rate = Number(btn.getAttribute('data-rate')) || 0.92;
          const topic = data.basicCommTopics.find((t) => t.id === cid);
          if (topic && window.LexiApp.speech) {
            window.LexiApp.speech.speakDialogue(
              topic.lines.map((ln, i) => ({ text: ln.en, pitch: i % 2 === 0 ? 1.0 : 1.08 })),
              { rate }
            );
          }
        });
      });

      // Interview Q&A handlers
      container.querySelectorAll('[data-iv-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ivCat = btn.getAttribute('data-iv-cat');
          paint();
        });
      });
      container.querySelectorAll('[data-iv-level]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ivLevel = btn.getAttribute('data-iv-level');
          paint();
        });
      });
      const ivSearchEl = container.querySelector('#emb-iv-search');
      if (ivSearchEl) {
        ivSearchEl.addEventListener('input', () => {
          ivSearch = ivSearchEl.value;
          paint();
          const fresh = container.querySelector('#emb-iv-search');
          if (fresh) {
            fresh.focus();
            fresh.setSelectionRange(fresh.value.length, fresh.value.length);
          }
        });
      }
      const ivToggleAllBtn = container.querySelector('#emb-iv-toggle-all');
      if (ivToggleAllBtn) {
        ivToggleAllBtn.addEventListener('click', () => {
          ivShowAll = !ivShowAll;
          paint();
        });
      }
      container.querySelectorAll('[data-toggle-iv-ans]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-toggle-iv-ans');
          if (ivShowAll) {
            ivShowAll = false;
            (ivKit.questions || []).forEach((q) => { ivOpen[q.id] = q.id !== id; });
          } else {
            ivOpen[id] = !ivOpen[id];
          }
          paint();
        });
      });
      container.querySelectorAll('[data-toggle-iv-done]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('interviewDone', cb.getAttribute('data-toggle-iv-done'));
          paint();
        });
      });

      // Handbook stage filter
      container.querySelectorAll('[data-hb-stage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          hbStage = btn.getAttribute('data-hb-stage');
          paint();
        });
      });

      // PCB Design Academy handlers
      container.querySelectorAll('[data-pcb-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          pcbSub = btn.getAttribute('data-pcb-sub');
          paint();
        });
      });
      container.querySelectorAll('[data-pcb-lv]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const shouldScroll = btn.getAttribute('data-pcb-scrolltop') === '1' || pcbLevelFilter === 'all';
          pcbLevelFilter = btn.getAttribute('data-pcb-lv');
          paint();
          if (shouldScroll) {
            const topEl = document.getElementById('pcb-level-top');
            if (topEl) topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
      container.querySelectorAll('[data-pcb-stackup]').forEach((btn) => {
        btn.addEventListener('click', () => {
          pcbStackupTab = btn.getAttribute('data-pcb-stackup');
          paint();
        });
      });
      container.querySelectorAll('[data-scroll-sec]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-scroll-sec');
          const el = targetId && document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      [
        ['#pcb-calc-curr', (v) => { pcbCalcCurr = Number(v) || 0.1; }],
        ['#pcb-calc-oz', (v) => { pcbCalcOz = Number(v) || 1; }],
        ['#pcb-calc-temp', (v) => { pcbCalcTemp = Number(v) || 10; }],
        ['#pcb-calc-len', (v) => { pcbCalcLen = Number(v) || 50; }],
        ['#pcb-calc-volt', (v) => { pcbCalcVolt = Number(v) || 5; }]
      ].forEach(([sel, setter]) => {
        const el = container.querySelector(sel);
        if (el) {
          el.addEventListener('change', () => {
            setter(el.value);
            paint();
          });
        }
      });
      container.querySelectorAll('[data-toggle-pcb-check]').forEach((cb) => {
        cb.addEventListener('change', () => {
          store.toggleEmbeddedMap('pcbChecks', cb.getAttribute('data-toggle-pcb-check'));
          paint();
        });
      });

      // Quiz handlers
      const pickRandomQuizIds = (n) => {
        const pool = data.quizBank.map((q) => q.id);
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
        }
        return pool.slice(0, Math.min(n, pool.length));
      };
      container.querySelectorAll('[data-quiz-stage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          quizMiniIds = null;
          quizStage = btn.getAttribute('data-quiz-stage');
          paint();
        });
      });
      const quizMiniBtn = container.querySelector('#emb-quiz-mini');
      if (quizMiniBtn) {
        quizMiniBtn.addEventListener('click', () => {
          if (quizMiniIds) {
            quizMiniIds = null;
          } else {
            quizMiniIds = pickRandomQuizIds(15);
            quizAnswers = {};
          }
          paint();
        });
      }
      const quizUnsolvedBtn = container.querySelector('#emb-quiz-unsolved');
      if (quizUnsolvedBtn) {
        quizUnsolvedBtn.addEventListener('click', () => {
          quizUnsolvedOnly = !quizUnsolvedOnly;
          paint();
        });
      }
      const resetQuizBtn = container.querySelector('#emb-quiz-reset');
      if (resetQuizBtn) {
        resetQuizBtn.addEventListener('click', () => {
          quizAnswers = {};
          if (quizMiniIds) quizMiniIds = pickRandomQuizIds(15);
          paint();
        });
      }
      container.querySelectorAll('[data-quiz-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qid = btn.getAttribute('data-quiz-pick');
          const idx = Number(btn.getAttribute('data-opt-idx'));
          quizAnswers[qid] = idx;
          const item = data.quizBank.find((q) => q.id === qid);
          if (item && idx === item.ans) {
            const list = data.quizBank.filter((q) => quizStage === 'all' || q.stage === quizStage);
            const rightNow = list.filter((q) => quizAnswers[q.id] === q.ans).length;
            const pct = Math.round((rightNow / Math.max(1, list.length)) * 100);
            store.recordEmbeddedQuiz([qid], pct);
          }
          paint();
        });
      });
    }

    paint();
  }

  window.LexiApp.views.embedded = {
    render,
    cleanup: () => {
      if (window.LexiApp.speech && window.LexiApp.speech.stop) window.LexiApp.speech.stop();
    }
  };
})();
