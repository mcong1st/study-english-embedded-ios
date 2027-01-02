window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  let pomoTimerId = null;
  let pomoMode = '25'; // '25' | '50'
  let pomoSecondsLeft = 25 * 60;
  let pomoRunning = false;

  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
  }

  function renderSvgChart(days, mode) {
    const w = 680;
    const h = 180;
    const padL = 32;
    const padR = 14;
    const padT = 16;
    const padB = 26;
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

  function cleanup() {
    if (pomoTimerId) {
      clearInterval(pomoTimerId);
      pomoTimerId = null;
    }
    pomoRunning = false;
  }

  function render(container) {
    const store = window.LexiApp.store;
    let chartRange = '7';
    let chartMetric = 'minutes';

    function updateClockDom() {
      const clockEl = container.querySelector('#pomo-clock');
      const toggleBtn = container.querySelector('#pomo-toggle-btn');
      if (clockEl) clockEl.textContent = fmtClock(pomoSecondsLeft);
      if (toggleBtn) toggleBtn.textContent = pomoRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu';
    }

    function stopTimer() {
      if (pomoTimerId) {
        clearInterval(pomoTimerId);
        pomoTimerId = null;
      }
      pomoRunning = false;
      updateClockDom();
    }

    function startTimer() {
      if (pomoRunning) return;
      pomoRunning = true;
      updateClockDom();
      pomoTimerId = setInterval(() => {
        pomoSecondsLeft -= 1;
        if (pomoSecondsLeft <= 0) {
          stopTimer();
          const mins = pomoMode === '50' ? 50 : 25;
          pomoSecondsLeft = mins * 60;
          if (store.logStudyMinute) store.logStudyMinute(mins);
          if (window.LexiApp.ui) {
            window.LexiApp.ui.toast(`Hoàn thành phiên Pomodoro ${mins} phút! Đã ghi nhận vào biểu đồ học tập.`, 'success');
          }
          paint();
          return;
        }
        updateClockDom();
      }, 1000);
    }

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
      const targetBand = Number(profile.targetBand) || 8.0;
      const skillBands = store.calculateSkillBands();
      const unresolvedCount = store.getUnresolvedMistakesCount();
      const dueSrs = store.getDueSrsWords ? store.getDueSrsWords().length : 0;
      const studyStats = store.getStudyStats ? store.getStudyStats() : { totalHours: 0, totalMinutes: 0, totalExercises: 0, days7: [], days30: [] };
      const rec = store.getNextLessonRecommendation ? store.getNextLessonRecommendation() : { title: 'Bắt đầu học', reason: '', route: 'roadmap', params: {}, badge: 'Phase 1' };
      const drafts = store.listExamProgress ? store.listExamProgress() : [];

      const es = store.getEmbeddedSummary ? store.getEmbeddedSummary() : { lessonsDone: 0, lessonsTotal: 70, lessonsPct: 0, labsDone: 0, labsTotal: 50, quizSolved: 0, quizTotal: 164, interviewDone: 0, interviewTotal: 85, pcbChecksDone: 0, pcbChecksTotal: 26 };
      const phase = window.LexiApp.roadmapPhase ? window.LexiApp.roadmapPhase(state) : { id: 0, cefr: 'A0' };
      const dualBridge = window.LexiApp.DUAL_TRACK_BRIDGE || {};
      const dualSlots = Array.isArray(dualBridge.dailyDualPlan) ? dualBridge.dailyDualPlan : [];
      const dualChecks = store.getDualDailyChecks ? store.getDualDailyChecks() : {};
      const dualDoneCount = dualSlots.filter((sl) => dualChecks[sl.id]).length;
      const docsCount = (window.LexiApp.EMBEDDED_OFFICIAL_DOCS || []).length || 32;

      const skillPairs = [
        ['listening', 'Listening', skillBands.listening],
        ['speaking', 'Speaking', skillBands.speaking],
        ['reading', 'Reading', skillBands.reading],
        ['writing', 'Writing', skillBands.writing]
      ];
      const weakestSkill = [...skillPairs].sort((a, b) => a[2] - b[2])[0];
      const days = chartRange === '30' ? studyStats.days30 : studyStats.days7;

      const trackBadge = (t) => {
        if (t === 'english') return '<span class="badge badge-blue">🇬🇧 A0 → 8.0+</span>';
        if (t === 'pcb') return '<span class="badge" style="background:rgba(99,102,241,0.12);color:#6366f1;border:1px solid rgba(99,102,241,0.3);">🔌 PCB</span>';
        return '<span class="badge badge-cyan">⚡ Nhúng</span>';
      };

      const cloudUser = window.LexiApp.cloud && window.LexiApp.cloud.getUser();
      const cloudStats = window.LexiApp.cloud && window.LexiApp.cloud.getStats();
      const greetingName = esc((cloudUser && cloudUser.displayName) || (profile && profile.name) || 'Bạn');
      const bannerLevel = (cloudStats && cloudStats.level) || 1;
      const bannerXpWeek = (cloudStats && cloudStats.xpWeek) || 0;

      container.innerHTML = `
        <div class="flex-col gap-5">
          <!-- HERO BANNER HIỆN ĐẠI: TÀI KHOẢN · XP TUẦN · THEME STUDIO -->
          <section class="lb-hero-banner" aria-label="Bảng điều khiển nhanh">
            <div class="flex-col gap-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="auth-hero-pill">${cloudUser ? `☁️ Đang đồng bộ · Level ${bannerLevel}` : '✨ Chế độ Khách · Bấm Đăng nhập để đồng bộ'}</span>
                ${cloudUser ? `<span class="auth-hero-pill">⚡ +${bannerXpWeek.toLocaleString('vi-VN')} XP tuần này</span>` : ''}
                <span class="auth-hero-pill">🔥 Chuỗi ${state.streak.count || 0} ngày</span>
              </div>
              <h2 style="margin:0.2rem 0 0;font-size:1.38rem;color:#fff;">Study Master Academy · Chào ${greetingName}!</h2>
              <p class="text-xs" style="opacity:0.92;margin:0;">English A0→8.5 (24 chương) · Embedded (70 bài · 12 Debug) · PCB (12 cấp · 16 Máy tính · 16 Dự án)</p>
            </div>
            <div class="flex gap-2 flex-wrap">
              <button type="button" class="btn btn-sm" data-goto="practice" style="background:#fff;color:#312e81;font-weight:700;">🧮 16 Máy tính &amp; 12 Debug</button>
              <button type="button" class="btn btn-sm" data-goto="tech-english" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.34);font-weight:700;">🌐 Eng × Tech (15)</button>
              <button type="button" class="btn btn-sm" data-goto="analytics" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.34);font-weight:700;">📊 21 Kỹ năng</button>
              <button type="button" class="btn btn-sm" data-goto="academy" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);font-weight:700;">🎓 16 Dự án &amp; Capstone</button>
              <button type="button" class="btn btn-sm" data-goto="leaderboard" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">🏆 BXH XP</button>
              <button type="button" class="btn btn-sm" id="dash-theme-btn" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">🎨 5 Chủ đề</button>
              ${!cloudUser ? `<button type="button" class="btn btn-sm" id="dash-auth-btn" style="background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;border:none;font-weight:700;">🔐 Đăng nhập</button>` : ''}
            </div>
          </section>

          <!-- TẦNG 1: 3 KHÔNG GIAN ĐỘC LẬP & GỌN GÀNG -->
          <section class="ws-portal-grid-3" aria-label="3 Không gian học tập độc lập">
            <!-- KHÔNG GIAN 1: TIẾNG ANH A0 → 8.0+ -->
            <div class="ws-portal-card en-portal">
              <div class="flex-col gap-3">
                <div>
                  <span class="badge badge-blue">🇬🇧 KHÔNG GIAN 1 · TIẾNG ANH A0 → 8.0+</span>
                  <h3 class="ws-portal-title">Mất gốc (0.0) → Giao tiếp → IELTS 8.0+</h3>
                  <p class="text-xs text-muted" style="margin:0;">6 Phase (${allChapters.length} chương từ số 0), 44 âm IPA, Thang nâng Band 5 nấc &amp; 8 Datasheet Labs.</p>
                </div>
                <div class="ws-portal-metrics">
                  <div class="ws-portal-metric">
                    <strong>Phase ${phase.id + 1}/6</strong>
                    <span>${esc(phase.cefr)} · Aim ${targetBand.toFixed(1)}</span>
                  </div>
                  <div class="ws-portal-metric">
                    <strong>${learnedToday}/${totalDaily} từ</strong>
                    <span>Hôm nay · ${dueSrs} ôn SRS</span>
                  </div>
                </div>
              </div>
              <div class="ws-portal-actions">
                <button type="button" class="btn btn-sm btn-primary" data-goto="roadmap">📘 Lộ trình A0→8.0 →</button>
                <button type="button" class="btn btn-sm" data-goto="daily-vocab">🎯 Từ vựng &amp; Nghe điền A0→8.5</button>
                <button type="button" class="btn btn-sm" data-open-skill="ielts8">🪜 Thang 5 Nấc</button>
                <button type="button" class="btn btn-sm btn-ghost" data-goto="grammar">✍ Ngữ pháp</button>
              </div>
            </div>

            <!-- KHÔNG GIAN 2: LẬP TRÌNH NHÚNG -->
            <div class="ws-portal-card emb-portal">
              <div class="flex-col gap-3">
                <div>
                  <span class="badge badge-cyan">⚡ KHÔNG GIAN 2 · LẬP TRÌNH NHÚNG</span>
                  <h3 class="ws-portal-title">C Bare-Metal → STM32 → RTOS → Linux</h3>
                  <p class="text-xs text-muted" style="margin:0;">70 bài (200 chương dạng tab chống rối), 50 Code tay, 4 Máy tính &amp; ${docsCount} Tài liệu gốc.</p>
                </div>
                <div class="ws-portal-metrics">
                  <div class="ws-portal-metric">
                    <strong>${es.lessonsDone}/${es.lessonsTotal} bài</strong>
                    <span>${es.labsDone}/${es.labsTotal} Code tay</span>
                  </div>
                  <div class="ws-portal-metric">
                    <strong>${es.quizSolved}/${es.quizTotal}</strong>
                    <span>Quiz · ${es.interviewDone}/${es.interviewTotal} PV</span>
                  </div>
                </div>
              </div>
              <div class="ws-portal-actions">
                <button type="button" class="btn btn-sm btn-primary" style="background:#0891b2;border-color:#0891b2;" data-jump-emb="roadmap">📖 Vào Nhúng →</button>
                <button type="button" class="btn btn-sm" data-jump-emb="labs">💻 50 Code</button>
                <button type="button" class="btn btn-sm btn-ghost" data-jump-emb="roadmap" data-rm-sub="resources">🧮 Máy tính</button>
              </div>
            </div>

            <!-- KHÔNG GIAN 3: THIẾT KẾ MẠCH PCB -->
            <div class="ws-portal-card pcb-portal">
              <div class="flex-col gap-3">
                <div>
                  <span class="badge" style="background:rgba(99,102,241,0.12);color:#6366f1;border:1px solid rgba(99,102,241,0.3);">🔌 KHÔNG GIAN 3 · THIẾT KẾ PCB</span>
                  <h3 class="ws-portal-title">2 · 4 · 6 · 8 Lớp · EMC/SI · Đồ án A→Z</h3>
                  <p class="text-xs text-muted" style="margin:0;">12 Cấp (36 chương dạng tab), 4 phần mềm EDA, 4 Máy tính IPC/RF/Buck &amp; 26 điểm Gerber.</p>
                </div>
                <div class="ws-portal-metrics">
                  <div class="ws-portal-metric">
                    <strong>12 Cấp</strong>
                    <span>Stackup 2·4·6·8L</span>
                  </div>
                  <div class="ws-portal-metric">
                    <strong>${es.pcbChecksDone || 0}/${es.pcbChecksTotal || 26}</strong>
                    <span>Checklist Gerber</span>
                  </div>
                </div>
              </div>
              <div class="ws-portal-actions">
                <button type="button" class="btn btn-sm btn-primary" style="background:#6366f1;border-color:#6366f1;" data-jump-pcb="levels">🔌 Vào PCB →</button>
                <button type="button" class="btn btn-sm" data-jump-pcb="capstone">🏗 Đồ án A→Z</button>
                <button type="button" class="btn btn-sm btn-ghost" data-jump-pcb="calc">📏 4 Máy tính</button>
              </div>
            </div>
          </section>

          <!-- TẦNG 2: KẾ HOẠCH SONG SONG 3 MẢNG HÔM NAY + POMODORO -->
          <section class="card flex-col gap-3" aria-label="Lịch học 3 mảng hôm nay">
            <div class="card-header mb-0">
              <div>
                <h3 class="card-title">Lịch học 3 mảng hôm nay (${today.split('-').reverse().join('/')})</h3>
                <p class="text-xs text-muted" style="margin:0.15rem 0 0;">Học song song 2,5–3 giờ/ngày: giữ nhịp IELTS 8.0+ đồng thời luyện tay Nhúng &amp; PCB.</p>
              </div>
              <span class="badge ${dualDoneCount === dualSlots.length && dualSlots.length > 0 ? 'badge-green' : 'badge-cyan'}">${dualDoneCount}/${dualSlots.length || 5} ca xong</span>
            </div>

            <!-- Pomodoro Bar -->
            <div class="pomodoro-bar">
              <div class="flex items-center gap-3 flex-wrap">
                <span class="text-xs font-semibold text-muted">⏱ POMODORO TẬP TRUNG</span>
                <span id="pomo-clock" class="pomodoro-clock">${fmtClock(pomoSecondsLeft)}</span>
                <div class="flex gap-1">
                  <button type="button" class="btn btn-sm ${pomoMode === '25' ? 'btn-primary' : 'btn-ghost'}" data-pomo-mode="25">25/5</button>
                  <button type="button" class="btn btn-sm ${pomoMode === '50' ? 'btn-primary' : 'btn-ghost'}" data-pomo-mode="50">50/10</button>
                </div>
              </div>
              <div class="flex gap-2">
                <button type="button" class="btn btn-sm btn-primary" id="pomo-toggle-btn">${pomoRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu'}</button>
                <button type="button" class="btn btn-sm btn-ghost" id="pomo-reset-btn">↺ Đặt lại</button>
              </div>
            </div>

            <!-- 5 Daily Dual-Track Slots -->
            <div class="flex-col gap-2">
              ${dualSlots.map((sl) => {
                const checked = Boolean(dualChecks[sl.id]);
                return `
                  <div class="checklist-item ${checked ? 'done' : ''}">
                    <div class="flex items-center gap-3" style="flex:1; min-width:0;">
                      <button type="button" class="checklist-check" data-dual-check="${esc(sl.id)}" aria-label="Đánh dấu xong ${esc(sl.title)}" style="cursor:pointer; flex-shrink:0;">${checked ? '✓' : ''}</button>
                      <div style="min-width:0;">
                        <div class="flex items-center gap-2 flex-wrap">
                          ${trackBadge(sl.pillar)}
                          <span class="font-semibold text-sm">${esc(sl.slot)} · ${esc(sl.title)}</span>
                        </div>
                        <div class="text-xs text-muted mt-1">${esc(sl.desc)}</div>
                      </div>
                    </div>
                    <button type="button" class="btn btn-sm" data-dual-open="${esc(sl.id)}">Mở →</button>
                  </div>
                `;
              }).join('')}
            </div>
          </section>

          <!-- TẦNG 3: 2 THẺ PHÂN TÍCH GỌN NHẸ -->
          <div class="grid-2">
            <section class="card flex-col gap-3">
              <div class="card-header mb-0">
                <div>
                  <h3 class="card-title">Biểu đồ học tập (${studyStats.totalHours}h · 🔥 ${state.streak.count || 0} ngày)</h3>
                  <p class="text-xs text-muted" style="margin:0;">Đã tích lũy ${studyStats.totalMinutes} phút · ${studyStats.totalExercises} bài xong</p>
                </div>
                <div class="flex gap-1">
                  <button type="button" class="btn btn-sm ${chartRange === '7' ? 'btn-primary' : 'btn-ghost'}" data-crange="7">7N</button>
                  <button type="button" class="btn btn-sm ${chartRange === '30' ? 'btn-primary' : 'btn-ghost'}" data-crange="30">30N</button>
                  <button type="button" class="btn btn-sm ${chartMetric === 'minutes' ? 'btn-amber' : 'btn-ghost'}" data-cmetric="minutes">Phút</button>
                  <button type="button" class="btn btn-sm ${chartMetric === 'exercises' ? 'btn-amber' : 'btn-ghost'}" data-cmetric="exercises">Bài</button>
                </div>
              </div>
              ${renderSvgChart(days, chartMetric)}
            </section>

            <section class="flex-col gap-3">
              <div class="card card-accent flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="badge badge-cyan">🎯 Bước tiếp theo đề xuất</span>
                  <span class="badge badge-blue">${esc(rec.badge)}</span>
                </div>
                <h3 class="card-title mt-1">${esc(rec.title)}</h3>
                <p class="text-sm text-muted" style="margin:0;">${esc(rec.reason)}</p>
                <div class="flex gap-2 flex-wrap mt-2">
                  <button type="button" class="btn btn-sm btn-primary" id="dash-rec-btn">Học ngay →</button>
                  <button type="button" class="btn btn-sm" data-open-skill="engineering">⚙ 8 Bài đọc Datasheet</button>
                </div>
              </div>

              <div class="card flex-col gap-2">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="font-semibold text-sm">Từ hôm nay: <strong>${esc(dailyWords[0]?.word || 'make progress')}</strong> — ${esc(dailyWords[0]?.meaning || 'tiến bộ')}</span>
                  <button type="button" class="btn btn-sm" id="word-sound">🔊 Nghe</button>
                </div>
                <div class="flex items-center justify-between gap-2 flex-wrap text-xs text-muted">
                  <span>Kỹ năng cần kéo lên: <strong>${weakestSkill[1]} (${weakestSkill[2].toFixed(1)})</strong> · Lỗi sai: <strong>${unresolvedCount}</strong></span>
                  <button type="button" class="btn btn-sm btn-ghost" data-open-skill="${weakestSkill[0]}">Luyện ${weakestSkill[1]} →</button>
                </div>
              </div>

              ${drafts.length > 0 ? `
                <div class="card card-danger flex items-center justify-between gap-3 flex-wrap">
                  <span class="font-semibold text-sm">Bạn có ${drafts.length} bài thi đang làm dở</span>
                  <button type="button" class="btn btn-sm btn-primary" data-goto="tests">Tiếp tục →</button>
                </div>
              ` : ''}
            </section>
          </div>

          <!-- TẦNG PHỤ (MẶC ĐỊNH THU GỌN ĐỂ TRÁNH RỐI MẮT) -->
          <details class="reader-accordion">
            <summary>
              <span>📂 Lối tắt mở rộng · 4 Kỹ năng &amp; 6 Phase Tiếng Anh (${completedChaptersCount}/${allChapters.length} bài)</span>
              <span class="text-xs text-muted">Bấm để mở rộng</span>
            </summary>
            <div class="reader-accordion-body flex-col gap-4">
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm" data-goto="daily-vocab">🗂 Học từ SRS</button>
                <button type="button" class="btn btn-sm" data-jump-club="cards">🃏 Flashcard</button>
                <button type="button" class="btn btn-sm" data-jump-club="radio">📻 Radio</button>
                <button type="button" class="btn btn-sm" data-goto="tests">🎓 Phòng thi IELTS/TOEIC</button>
                <button type="button" class="btn btn-sm" id="dash-placement-btn">🎯 Kiểm tra đầu vào</button>
                <button type="button" class="btn btn-sm" data-goto="mistakes">⚠ Sổ tay lỗi sai (${unresolvedCount})</button>
              </div>
              <div class="grid-4">
                ${skillPairs.map(([tab, label, bandVal]) => `
                  <button type="button" class="skill-tile" data-open-skill="${tab}">
                    <div class="flex items-center justify-between w-full">
                      <span class="font-semibold text-sm">${label}</span>
                      <span class="badge badge-blue">${bandVal.toFixed(1)}</span>
                    </div>
                    <div class="progress-track mt-2">
                      <div class="progress-fill" style="width:${Math.min(100, Math.round((bandVal / targetBand) * 100))}%"></div>
                    </div>
                  </button>
                `).join('')}
              </div>
              <div class="grid-3">
                ${stages.map((s) => {
                  const done = s.chapters.filter((ch) => state.completedChapters[ch.id] && state.completedChapters[ch.id].completedAt).length;
                  const pct = Math.round((done / Math.max(1, s.chapters.length)) * 100);
                  return `
                    <button type="button" class="checklist-item" style="width:100%; text-align:left; cursor:pointer;" data-open-stage="${s.id}">
                      <div style="flex:1;">
                        <div class="flex items-center justify-between gap-2">
                          <span class="font-semibold text-xs">${esc(s.code)} · ${esc(s.cefr)}</span>
                          <span class="text-xs text-muted">${done}/${s.chapters.length}</span>
                        </div>
                        <div class="progress-track mt-1"><div class="progress-fill" style="width:${pct}%"></div></div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </details>
        </div>
      `;

      // Bindings
      container.querySelectorAll('[data-goto]').forEach((btn) => {
        btn.addEventListener('click', () => window.LexiApp.navigate(btn.getAttribute('data-goto')));
      });
      container.querySelectorAll('[data-open-skill]').forEach((btn) => {
        btn.addEventListener('click', () => window.LexiApp.navigate('skills', { tab: btn.getAttribute('data-open-skill') }));
      });
      container.querySelectorAll('[data-jump-emb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tab = btn.getAttribute('data-jump-emb');
          const rmSub = btn.getAttribute('data-rm-sub');
          window.LexiApp.navigate('embedded', rmSub ? { tab, sub: rmSub } : { tab });
        });
      });
      container.querySelectorAll('[data-jump-pcb]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.LexiApp.navigate('embedded', { tab: 'pcb', sub: btn.getAttribute('data-jump-pcb') });
        });
      });
      container.querySelectorAll('[data-jump-club]').forEach((btn) => {
        btn.addEventListener('click', () => window.LexiApp.navigate('club', { mode: btn.getAttribute('data-jump-club') }));
      });
      container.querySelectorAll('[data-open-stage]').forEach((btn) => {
        btn.addEventListener('click', () => window.LexiApp.navigate('roadmap', { stageId: Number(btn.getAttribute('data-open-stage')) }));
      });
      const dashThemeBtn = container.querySelector('#dash-theme-btn');
      if (dashThemeBtn) dashThemeBtn.addEventListener('click', () => { if (window.LexiApp.fx) window.LexiApp.fx.openThemePicker(); });
      const dashAuthBtn = container.querySelector('#dash-auth-btn');
      if (dashAuthBtn) dashAuthBtn.addEventListener('click', () => { if (window.LexiApp.authUI) window.LexiApp.authUI.open('login'); });
      const placementBtn = container.querySelector('#dash-placement-btn');
      if (placementBtn) placementBtn.addEventListener('click', () => window.LexiApp.navigate('tests', { launchTestId: 'test-placement' }));
      const recBtn = container.querySelector('#dash-rec-btn');
      if (recBtn) recBtn.addEventListener('click', () => window.LexiApp.navigate(rec.route, rec.params));
      const wordSoundBtn = container.querySelector('#word-sound');
      if (wordSoundBtn) wordSoundBtn.addEventListener('click', () => window.LexiApp.speech.speak(dailyWords[0]?.word || 'make progress'));

      container.querySelectorAll('[data-crange]').forEach((b) => b.addEventListener('click', () => { chartRange = b.getAttribute('data-crange'); paint(); }));
      container.querySelectorAll('[data-cmetric]').forEach((b) => b.addEventListener('click', () => { chartMetric = b.getAttribute('data-cmetric'); paint(); }));

      // Daily 3-Pillar Checks & Navigation
      container.querySelectorAll('[data-dual-check]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (store.toggleDualDailyCheck) {
            store.toggleDualDailyCheck(btn.getAttribute('data-dual-check'));
            paint();
          }
        });
      });
      container.querySelectorAll('[data-dual-open]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sl = dualSlots.find((x) => x.id === btn.getAttribute('data-dual-open'));
          if (sl) window.LexiApp.navigate(sl.route, sl.params || {});
        });
      });

      // Pomodoro Controls
      container.querySelectorAll('[data-pomo-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          stopTimer();
          pomoMode = btn.getAttribute('data-pomo-mode');
          pomoSecondsLeft = (pomoMode === '50' ? 50 : 25) * 60;
          paint();
        });
      });
      const toggleBtn = container.querySelector('#pomo-toggle-btn');
      if (toggleBtn) toggleBtn.addEventListener('click', () => { if (pomoRunning) stopTimer(); else startTimer(); });
      const resetBtn = container.querySelector('#pomo-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          stopTimer();
          pomoSecondsLeft = (pomoMode === '50' ? 50 : 25) * 60;
          updateClockDom();
        });
      }
    }

    paint();
  }

  window.LexiApp.views.dashboard = { render, cleanup };
})();
