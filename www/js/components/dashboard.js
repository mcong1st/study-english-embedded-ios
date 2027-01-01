window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function renderSvgChart(days, mode) {
    const w = 680;
    const h = 190;
    const padL = 32;
    const padR = 14;
    const padT = 18;
    const padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const values = days.map((d) => (mode === 'exercises' ? d.exercises : d.minutes));
    const maxVal = Math.max(mode === 'exercises' ? 4 : 15, ...values);
    const barW = Math.max(6, Math.floor((plotW / Math.max(1, days.length)) * 0.66));
    const gap = plotW / Math.max(1, days.length);

    const gridLines = [0, 0.5, 1].map((frac) => {
      const y = padT + plotH - frac * plotH;
      const lbl = Math.round(frac * maxVal);
      return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="var(--border-subtle)" stroke-dasharray="3 3" />
              <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--ink-tertiary)">${lbl}</text>`;
    }).join('');

    const bars = days.map((d, i) => {
      const val = values[i];
      const bh = val > 0 ? Math.max(4, (val / maxVal) * plotH) : 2;
      const x = padL + i * gap + (gap - barW) / 2;
      const y = padT + plotH - bh;
      const fill = val > 0 ? (i === days.length - 1 ? 'var(--accent-cyan)' : 'var(--accent-primary)') : 'var(--border-subtle)';
      const showLbl = days.length <= 7 || i % 5 === 0 || i === days.length - 1;
      const lbl = d.date.slice(5).split('-').reverse().join('/');
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="3" fill="${fill}">
                <title>${lbl}: ${d.minutes} phút · ${d.exercises} bài</title>
              </rect>
              ${showLbl ? `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="var(--ink-tertiary)">${lbl}</text>` : ''}`;
    }).join('');

    return `<svg viewBox="0 0 ${w} ${h}" class="progress-svg" role="img" aria-label="Biểu đồ tiến độ học tập">${gridLines}${bars}</svg>`;
  }

  function render(container) {
    const store = window.LexiApp.store;
    let chartRange = '7'; // '7' | '30'
    let chartMetric = 'minutes'; // 'minutes' | 'exercises'

    function paint() {
      const state = store.getState();
      const profile = store.getProfile();
      const today = store.getTodayStr();
      const dailyWords = store.ensureDailyPack();
      const learnedToday = (state.daily.learnedTodayIds || []).filter((id) => state.daily.packWordIds.includes(id)).length;
      const totalDaily = Math.max(1, dailyWords.length);

      const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
      const allChapters = stages.flatMap((s) => s.chapters);
      const completedChaptersCount = allChapters.filter((ch) => state.completedChapters[ch.id] && state.completedChapters[ch.id].completedAt).length;
      const roadmapPct = Math.round((completedChaptersCount / Math.max(1, allChapters.length)) * 100);

      const estBand = store.calculateEstimatedBand();
      const cefr = store.getCefrLevel ? store.getCefrLevel() : 'A0';
      const targetBand = Number(profile.targetBand) || 8.0;
      const skillBands = store.calculateSkillBands();
      const unresolvedCount = store.getUnresolvedMistakesCount();
      const masteredVocab = Object.values(state.srs || {}).filter((e) => e.level >= 2).length;
      const totalLearnedVocab = Object.keys(state.srs || {}).length;
      const studyStats = store.getStudyStats ? store.getStudyStats() : { totalHours: 0, totalMinutes: 0, totalExercises: 0, days7: [], days30: [] };
      const rec = store.getNextLessonRecommendation ? store.getNextLessonRecommendation() : { title: 'Bắt đầu học', reason: '', route: 'roadmap', params: {}, badge: 'Phase 1' };
      const drafts = store.listExamProgress ? store.listExamProgress() : [];

      const skillPairs = [
        ['listening', 'Nghe (Listening)', skillBands.listening, `${(window.LexiApp.SKILLS_DATA.listening.spellingWords || window.LexiApp.SKILLS_DATA.listening.wordDrills).length} từ · 40 câu · 12 bài`],
        ['speaking', 'Nói (Speaking)', skillBands.speaking, '35 từ · 30 câu · 12 đề'],
        ['reading', 'Đọc (Reading)', skillBands.reading, 'Highlight · 12 bài đọc'],
        ['writing', 'Viết (Writing)', skillBands.writing, 'Nhận xét trên máy']
      ];
      const weakestSkill = [...skillPairs].sort((a, b) => a[2] - b[2])[0];
      const days = chartRange === '30' ? studyStats.days30 : studyStats.days7;

      const grammarDoneToday = state.daily.grammarDoneDate === today;
      const vocabDoneToday = learnedToday >= Math.min(totalDaily, Number(profile.dailyGoal) || 10);
      const mistakeDoneToday = state.daily.mistakesReviewedDate === today || unresolvedCount === 0;

      container.innerHTML = `
        <div class="flex-col gap-6">
          ${(() => {
            const es = store.getEmbeddedSummary ? store.getEmbeddedSummary() : { lessonsDone: 0, lessonsTotal: 52, lessonsPct: 0, swMastered: 0, swTotal: 15, projectsDone: 0, projectsTotal: 8, labsDone: 0, labsTotal: 38, quizSolved: 0, quizTotal: 120, interviewDone: 0, interviewTotal: 60 };
            const hbTotal = (window.LexiApp.EMBEDDED_INTERVIEW_KIT && window.LexiApp.EMBEDDED_INTERVIEW_KIT.handbooks && window.LexiApp.EMBEDDED_INTERVIEW_KIT.handbooks.length) || 18;
            const pdfUrl = (window.LexiApp.EMBEDDED_DATA && window.LexiApp.EMBEDDED_DATA.pdfUrl) || 'docs/Lo_Trinh_Tieng_Anh_va_Ky_Thuat_Nhung_A_den_B.pdf';
            const commTotal = (window.LexiApp.EMBEDDED_DATA && window.LexiApp.EMBEDDED_DATA.basicCommTopics && window.LexiApp.EMBEDDED_DATA.basicCommTopics.length) || 25;
            const phase = window.LexiApp.roadmapPhase ? window.LexiApp.roadmapPhase(state) : { id: 0, cefr };
            const dueSrs = store.getDueSrsWords ? store.getDueSrsWords().length : 0;
            return `
              <section class="ws-portal-grid" aria-label="2 Không gian học tập độc lập">
                <!-- KHÔNG GIAN 1: TIẾNG ANH -->
                <div class="ws-portal-card en-portal">
                  <div class="flex-col gap-3">
                    <div class="ws-portal-head">
                      <div>
                        <span class="badge badge-blue">🇬🇧 KHÔNG GIAN 1 · TIẾNG ANH</span>
                        <h3 class="ws-portal-title">Mất gốc → Giao tiếp → TOEIC &amp; IELTS</h3>
                        <p class="text-xs text-muted" style="margin:0;">Ca 1 (60p/ngày): 44 âm IPA, ${commTotal} chủ đề Giao tiếp, 2.100+ từ vựng SRS &amp; Luyện thi 4 kỹ năng.</p>
                      </div>
                    </div>
                    <div class="ws-portal-metrics">
                      <div class="ws-portal-metric">
                        <strong>Phase ${phase.id + 1}/6</strong>
                        <span>${esc(phase.cefr)} · Mục tiêu ${targetBand.toFixed(1)}</span>
                      </div>
                      <div class="ws-portal-metric">
                        <strong>${learnedToday}/${totalDaily}</strong>
                        <span>Từ hôm nay · ${dueSrs} ôn SRS</span>
                      </div>
                      <div class="ws-portal-metric">
                        <strong>${commTotal} chủ đề</strong>
                        <span>Giao tiếp + 14 Ngữ pháp</span>
                      </div>
                    </div>
                  </div>
                  <div class="ws-portal-actions">
                    <button type="button" class="btn btn-sm btn-primary" data-goto="roadmap">📘 Vào Tiếng Anh →</button>
                    <button type="button" class="btn btn-sm" data-goto="grammar">✍ Ngữ pháp</button>
                    <button type="button" class="btn btn-sm" data-goto="skills">🎧 4 Kỹ năng</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-goto="tests">🎓 Phòng thi</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-goto="club">🗂 Flashcard</button>
                  </div>
                </div>

                <!-- KHÔNG GIAN 2: LẬP TRÌNH NHÚNG -->
                <div class="ws-portal-card emb-portal">
                  <div class="flex-col gap-3">
                    <div class="ws-portal-head">
                      <div>
                        <span class="badge badge-cyan">⚡ KHÔNG GIAN 2 · LẬP TRÌNH NHÚNG (A → B)</span>
                        <h3 class="ws-portal-title">Điện tử &amp; C → STM32 → PCB 12 Cấp → RTOS → Linux</h3>
                        <p class="text-xs text-muted" style="margin:0;">Ca 2 (90–120p/ngày): Lý thuyết trọng tâm → Thiết kế PCB (EasyEDA/KiCad/Altium/Cadence) → Code tay → Phỏng vấn.</p>
                      </div>
                    </div>
                    <div class="ws-portal-metrics">
                      <div class="ws-portal-metric">
                        <strong>${es.lessonsDone}/${es.lessonsTotal}</strong>
                        <span>Bài giảng + ${hbTotal} Sổ tay</span>
                      </div>
                      <div class="ws-portal-metric">
                        <strong>${es.labsDone || 0}/${es.labsTotal || 38}</strong>
                        <span>Bài Code tay đa dạng</span>
                      </div>
                      <div class="ws-portal-metric">
                        <strong>${es.quizSolved || 0}/${es.quizTotal || 120}</strong>
                        <span>Quiz · ${es.interviewDone || 0}/${es.interviewTotal || 60} PV</span>
                      </div>
                    </div>
                  </div>
                  <div class="ws-portal-actions">
                    <button type="button" class="btn btn-sm btn-primary" style="background:#0891b2;border-color:#0891b2;" data-jump="embedded" data-section="roadmap">📖 ${es.lessonsTotal} Lý thuyết &amp; ${hbTotal} Sổ tay →</button>
                    <button type="button" class="btn btn-sm" data-jump="embedded" data-section="pcb">🔌 PCB 12 Cấp (EasyEDA·KiCad·Altium·Cadence)</button>
                    <button type="button" class="btn btn-sm" data-jump="embedded" data-section="labs">💻 ${es.labsTotal} Code tay</button>
                    <button type="button" class="btn btn-sm" data-jump="embedded" data-section="interview">🎯 ${es.interviewTotal} Phỏng vấn</button>
                    <button type="button" class="btn btn-sm btn-ghost" data-jump="embedded" data-section="quiz">⚡ ${es.quizTotal} Quiz</button>
                    <a class="btn btn-sm btn-amber" href="${esc(pdfUrl)}" target="_blank" rel="noopener" download>⬇ PDF</a>
                  </div>
                </div>
              </section>
            `;
          })()}
          <section class="welcome-path">
            <div><span class="club-kicker">STUDY ENGLISH / DAILY ENGLISH</span>
              <h2>Chào ${esc(profile.name || 'bạn')}!</h2>
              <p>${learnedToday>=totalDaily?'Bạn đã hoàn thành bộ từ hôm nay. Thử nghe một đoạn hội thoại nhé!':'Hôm nay bạn đã học '+learnedToday+' trong '+totalDaily+' từ. Tiếp tục với một lượt thẻ ngắn nhé!'}</p>
              <div class="flex gap-2 flex-wrap">
                <button class="btn" data-jump="daily-vocab">Học từ hôm nay</button>
                <button class="btn" data-jump="daily-vocab" data-section="real">Giao tiếp &amp; Đọc tài liệu</button>
                <button class="btn" id="dash-placement-btn">Kiểm tra đầu vào</button>
              </div>
            </div>
            <div class="word-slip"><small>TỪ VỰNG TRONG NGÀY</small>
              <strong>${esc(dailyWords[0]?.word||'make progress')}</strong>
              <span>${esc(dailyWords[0]?.meaning||'tiến bộ')}</span>
              <button class="btn btn-sm" id="word-sound">Nghe phát âm</button>
            </div>
          </section>
          <section><h3 class="card-title">Lối tắt luyện nhanh</h3>
            <div class="jump-grid">
            ${[
              ['club','cards','Flashcard','Lật thẻ và ôn từ khó','M5 6h14v15H5z M8 3h14v15 M9 11h6 M9 15h4'],
              ['club','radio','Radio','15 bài nghe theo câu','M3 14v-3a9 9 0 0 1 18 0v3 M3 13h4v7H5a2 2 0 0 1-2-2z M21 13h-4v7h2a2 2 0 0 0 2-2z'],
              ['club','write','Nghe chép','Gõ và kiểm tra câu','M4 20l1-5L17 3l4 4L9 19z M14 6l4 4 M13 21h8'],
              ['media','songs','Học qua nhạc','Nghe và điền từ','M9 17V5l12-3v13 M9 17a3 3 0 1 1-3-3h3 M21 15a3 3 0 1 1-3-3h3'],
              ['tests','path','Đề theo mục tiêu','IELTS · TOEIC đủ phần','M3 20h18 M5 16v-4h3v4 M11 16V8h3v8 M17 16V4h3v12'],
              ['skills','speaking','Luyện nói','Tập phản xạ tiếng Anh','M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M5 10a7 7 0 0 0 14 0 M12 17v5 M9 22h6'],
              ['embedded','roadmap','Kỹ thuật Nhúng','MCU, PCB, RTOS, Linux','M7 7h10v10H7z M9 1v3 M15 1v3 M9 20v3 M15 20v3 M20 9h3 M20 15h3 M1 9h3 M1 15h3']
            ].map(([route,tab,title,desc,path])=>`<button data-jump="${route}" data-section="${tab}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><span><strong>${title}</strong><small>${desc}</small></span></button>`).join('')}
            </div>
          </section>
          <!-- Top KPI Grid -->
          <div class="grid-4">
            <div class="card card-accent">
              <div class="stat-label">Từ đã học hôm nay</div>
              <div class="flex items-baseline justify-between mt-2">
                <span class="stat-value" style="color:var(--accent-primary);">${learnedToday}/${totalDaily}</span>
                <span class="text-xs text-muted">từ</span>
              </div>
              <div class="progress-track mt-3">
                <div class="progress-fill" style="width:${Math.min(100,100*learnedToday/totalDaily)}%"></div>
              </div>
            </div>

            <div class="card">
              <div class="stat-label">Tiến độ lộ trình</div>
              <div class="flex items-baseline justify-between mt-2">
                <span class="stat-value">${roadmapPct}%</span>
                <span class="badge badge-blue">${completedChaptersCount}/${allChapters.length} bài</span>
              </div>
              <div class="progress-track mt-3">
                <div class="progress-fill" style="width:${roadmapPct}%"></div>
              </div>
            </div>

            <div class="card">
              <div class="stat-label">Tổng giờ học &amp; Chuỗi ngày</div>
              <div class="flex items-baseline justify-between mt-2">
                <span class="stat-value">${studyStats.totalHours}h</span>
                <span class="badge badge-cyan">🔥 ${state.streak.count || 0} ngày</span>
              </div>
              <div class="text-xs text-muted mt-3">Đã tích lũy <strong>${studyStats.totalMinutes} phút</strong> · <strong>${studyStats.totalExercises}</strong> bài/đề xong</div>
            </div>

            <div class="card">
              <div class="stat-label">Từ vựng &amp; Sổ tay lỗi sai</div>
              <div class="flex items-baseline justify-between mt-2">
                <span class="stat-value">${totalLearnedVocab}</span>
                <span class="badge ${unresolvedCount > 0 ? 'badge-red' : 'badge-green'}">${unresolvedCount > 0 ? `${unresolvedCount} lỗi` : 'Sạch lỗi'}</span>
              </div>
              <div class="text-xs text-muted mt-3">Đã vững (SRS): <strong>${masteredVocab}</strong> / ${store.getAllVocab().length} từ</div>
            </div>
          </div>

          <!-- Smart Recommendation + Chart -->
          <div class="grid-2">
            <section class="card flex-col gap-3">
              <div class="card-header mb-0">
                <div>
                  <h3 class="card-title">Biểu đồ tiến bộ học tập</h3>
                  <p class="text-xs text-muted">Tự ghi nhận mỗi phút bạn mở &amp; học trực tiếp trên hệ thống</p>
                </div>
                <div class="flex gap-1">
                  <button type="button" class="btn btn-sm ${chartRange === '7' ? 'btn-primary' : 'btn-ghost'}" data-crange="7">7 ngày</button>
                  <button type="button" class="btn btn-sm ${chartRange === '30' ? 'btn-primary' : 'btn-ghost'}" data-crange="30">30 ngày</button>
                </div>
              </div>
              <div class="flex gap-2">
                <button type="button" class="btn btn-sm ${chartMetric === 'minutes' ? 'btn-amber' : 'btn-ghost'}" data-cmetric="minutes">Phút học</button>
                <button type="button" class="btn btn-sm ${chartMetric === 'exercises' ? 'btn-amber' : 'btn-ghost'}" data-cmetric="exercises">Số bài/đề</button>
              </div>
              ${renderSvgChart(days, chartMetric)}
            </section>

            <section class="flex-col gap-3">
              <div class="card card-accent flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="badge badge-cyan">🎯 Đề xuất bài học tiếp theo</span>
                  <span class="badge badge-blue">${esc(rec.badge)}</span>
                </div>
                <h3 class="card-title mt-1">${esc(rec.title)}</h3>
                <p class="text-sm text-muted">${esc(rec.reason)}</p>
                <div class="mt-2">
                  <button type="button" class="btn btn-sm btn-primary" id="dash-rec-btn">Học ngay →</button>
                </div>
              </div>

              <div class="card flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="card-title" style="font-size:0.98rem;">Kỹ năng cần ưu tiên cải thiện</h3>
                  <span class="badge badge-amber">Ưu tiên ôn</span>
                </div>
                <p class="text-sm text-muted"><strong>${weakestSkill[1]}</strong> đang thấp nhất trong 4 kỹ năng của bạn. Luyện đều 15 phút mỗi ngày để cân bằng điểm Overall.</p>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-sm" data-open-skill="${weakestSkill[0]}">Luyện ${weakestSkill[1]} →</button>
                  <button type="button" class="btn btn-sm btn-ghost" data-goto="tests">Mở IELTS Exam Center</button>
                </div>
              </div>

              ${drafts.length > 0 ? `
                <div class="card card-danger flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <div class="font-semibold text-sm">Bạn có ${drafts.length} bài thi đang làm dở</div>
                    <div class="text-xs text-muted">Tiếp tục ngay để giữ nguyên thời gian &amp; đáp án đã chọn.</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-primary" data-goto="tests">Tiếp tục →</button>
                </div>
              ` : ''}
            </section>
          </div>

          <!-- 4 Skills Bands -->
          <section class="card flex-col gap-3">
            <div class="card-header mb-0">
              <div>
                <h3 class="card-title">Chỉ số luyện tập nội bộ · Không phải điểm thi IELTS</h3>
                <p class="text-xs text-muted">Bấm từng ô để chuyển thẳng tới phòng luyện chuyên sâu</p>
              </div>
              <button type="button" class="btn btn-sm btn-primary" data-goto="skills">Mở phòng 4 kỹ năng →</button>
            </div>
            <div class="grid-4">
              ${skillPairs.map(([tab, label, bandVal, meta]) => `
                <button type="button" class="skill-tile" data-open-skill="${tab}">
                  <div class="flex items-center justify-between w-full">
                    <span class="font-semibold text-sm">${label}</span>
                    <span class="badge badge-blue">${bandVal.toFixed(1)}</span>
                  </div>
                  <div class="progress-track mt-2">
                    <div class="progress-fill" style="width:${Math.min(100, Math.round((bandVal / targetBand) * 100))}%"></div>
                  </div>
                  <div class="text-xs text-tertiary mt-2">${meta}</div>
                </button>
              `).join('')}
            </div>
          </section>

          <!-- Daily Schedule & 6-Phase Snapshot -->
          <div class="grid-2">
            <section class="card flex-col gap-3">
              <div class="card-header mb-0">
                <h3 class="card-title">Lịch học hôm nay (${today.split('-').reverse().join('/')})</h3>
                <span class="badge badge-cyan">3 nhiệm vụ</span>
              </div>
              <div class="checklist-item ${vocabDoneToday ? 'done' : ''}">
                <div class="flex items-center gap-3">
                  <span class="checklist-check">${vocabDoneToday ? '✓' : ''}</span>
                  <div>
                    <div class="font-semibold text-sm">Từ vựng Master (SRS)</div>
                    <div class="text-xs text-muted">Đã ôn ${learnedToday}/${totalDaily} từ hôm nay</div>
                  </div>
                </div>
                <button type="button" class="btn btn-sm" data-goto="daily-vocab">Học ngay</button>
              </div>
              <div class="checklist-item ${grammarDoneToday ? 'done' : ''}">
                <div class="flex items-center gap-3">
                  <span class="checklist-check">${grammarDoneToday ? '✓' : ''}</span>
                  <div>
                    <div class="font-semibold text-sm">Ngữ pháp Master &amp; Lộ trình</div>
                    <div class="text-xs text-muted">${grammarDoneToday ? 'Đã hoàn thành hôm nay!' : 'Đọc 1 chuyên đề & làm bài tập'}</div>
                  </div>
                </div>
                <button type="button" class="btn btn-sm" data-goto="grammar">Mở Ngữ pháp</button>
              </div>
              <div class="checklist-item ${mistakeDoneToday ? 'done' : ''}">
                <div class="flex items-center gap-3">
                  <span class="checklist-check">${mistakeDoneToday ? '✓' : ''}</span>
                  <div>
                    <div class="font-semibold text-sm">Ôn Sổ tay lỗi sai</div>
                    <div class="text-xs text-muted">${unresolvedCount > 0 ? `Còn ${unresolvedCount} lỗi cần sửa` : 'Không có lỗi tồn đọng'}</div>
                  </div>
                </div>
                <button type="button" class="btn btn-sm ${unresolvedCount > 0 ? 'btn-danger-outline' : ''}" data-goto="mistakes">Xem lỗi</button>
              </div>
            </section>

            <section class="card flex-col gap-3">
              <div class="card-header mb-0">
                <h3 class="card-title">Lộ trình 6 Phase (A0 → IELTS 8.0+)</h3>
                <button type="button" class="btn btn-sm btn-ghost" data-goto="roadmap">Xem chi tiết →</button>
              </div>
              <div class="flex-col gap-2">
                ${stages.map((s) => {
                  const done = s.chapters.filter((ch) => state.completedChapters[ch.id] && state.completedChapters[ch.id].completedAt).length;
                  const pct = Math.round((done / Math.max(1, s.chapters.length)) * 100);
                  return `
                    <button type="button" class="checklist-item" style="width:100%; text-align:left; cursor:pointer;" data-open-stage="${s.id}">
                      <div style="flex:1;">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                          <span class="font-semibold text-sm">${esc(s.code)} · ${esc(s.cefr)}</span>
                          <span class="text-xs text-muted">${done}/${s.chapters.length} (${pct}%)</span>
                        </div>
                        <div class="progress-track mt-1"><div class="progress-fill" style="width:${pct}%"></div></div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </section>
          </div>
        </div>
      `;

      container.querySelector('#dash-placement-btn').addEventListener('click', () => window.LexiApp.navigate('tests', { launchTestId: 'test-placement' }));
      container.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{
        const {jump,section}=b.dataset;
        window.LexiApp.navigate(jump,jump==='club'?{mode:section}:{tab:section});
      });
      container.querySelector('#word-sound').onclick=()=>window.LexiApp.speech.speak(dailyWords[0]?.word||'make progress');
      container.querySelector('#dash-rec-btn').addEventListener('click', () => window.LexiApp.navigate(rec.route, rec.params));
      container.querySelectorAll('[data-crange]').forEach((b) => b.addEventListener('click', () => { chartRange = b.getAttribute('data-crange'); paint(); }));
      container.querySelectorAll('[data-cmetric]').forEach((b) => b.addEventListener('click', () => { chartMetric = b.getAttribute('data-cmetric'); paint(); }));
      container.querySelectorAll('[data-goto]').forEach((btn) => btn.addEventListener('click', () => window.LexiApp.navigate(btn.getAttribute('data-goto'))));
      container.querySelectorAll('[data-open-stage]').forEach((btn) => btn.addEventListener('click', () => window.LexiApp.navigate('roadmap', { stageId: Number(btn.getAttribute('data-open-stage')) })));
      container.querySelectorAll('[data-open-skill]').forEach((btn) => btn.addEventListener('click', () => window.LexiApp.navigate('skills', { tab: btn.getAttribute('data-open-skill') })));
    }

    paint();
  }

  window.LexiApp.views.dashboard = { render };
})();
