window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const BADGE_CATALOG = [
    { id: 'en-first-step', icon: '🌱', title: 'Phá băng A0', desc: 'Hoàn thành chương Tiếng Anh đầu tiên' },
    { id: 'en-foundation-clear', icon: '🧱', title: 'Vững gốc A0–A2', desc: 'Hoàn thành 8 chương Phase 1–2' },
    { id: 'en-band7-climber', icon: '🧗', title: 'Leo mốc Band 7', desc: 'Hoàn thành 16 chương Phase 1–4' },
    { id: 'en-ielts8-master', icon: '👑', title: 'Chiến binh IELTS 8.0', desc: 'Hoàn thành trọn 24 chương A0→8.0+' },
    { id: 'emb-baremetal-spark', icon: '⚡', title: 'Khởi động MCU', desc: 'Hoàn thành 5 bài Lý thuyết Nhúng' },
    { id: 'emb-register-hunter', icon: '💻', title: 'Thợ săn Thanh ghi', desc: 'Hoàn thành 10 bài Code tay' },
    { id: 'pcb-layout-pro', icon: '🔌', title: 'Kiến trúc sư Mạch', desc: 'Hoàn thành 10 mục Checklist PCB' },
    { id: 'pcb-gerber-ready', icon: '🏭', title: 'Sẵn sàng xuất Gerber', desc: 'Đạt trọn 26/26 Checklist PCB' },
    { id: 'quiz-sharpshooter', icon: '🎯', title: 'Xạ thủ Trắc nghiệm', desc: 'Giải đúng 30+ câu Quiz kỹ thuật' },
    { id: 'streak-3', icon: '🔥', title: 'Nhịp học 3 ngày', desc: 'Duy trì chuỗi học 3 ngày liên tiếp' },
    { id: 'streak-7', icon: '🚀', title: 'Bền bỉ 7 ngày', desc: 'Duy trì chuỗi học 7 ngày liên tiếp' },
    { id: 'focus-180m', icon: '⏱', title: 'Siêu tập trung 3h', desc: 'Tích lũy 180+ phút Pomodoro' }
  ];

  function formatCountdown(secs) {
    const s = Math.max(0, Number(secs) || 0);
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    return `${d} ngày ${h} giờ ${m} phút`;
  }

  function render(container) {
    const cloud = window.LexiApp.cloud;
    const store = window.LexiApp.store;
    let lbData = null;
    let loading = true;
    let errorText = '';

    async function loadData() {
      loading = true;
      errorText = '';
      paint();
      try {
        lbData = cloud ? await cloud.fetchLeaderboard() : { weekKey: 'Tuần hiện tại', resetInSeconds: 0, entries: [] };
      } catch (e) {
        errorText = (e && e.message) || 'Không tải được bảng xếp hạng tuần.';
      }
      loading = false;
      paint();
    }

    function paint() {
      const user = cloud && cloud.getUser();
      const stats = cloud && cloud.getStats();
      const activities = (cloud && cloud.getActivities()) || [];
      const appState = store ? store.getState() : {};
      const localMetrics = cloud ? cloud.computeMetrics(appState) : { chaptersDone: 0, embeddedDone: 0, pcbChecksDone: 0, streakCount: 0, totalMinutes: 0 };
      const localXp = stats ? stats.xpTotal : (
        localMetrics.chaptersDone * 120 +
        (localMetrics.embeddedLessonsDone || 0) * 45 +
        (localMetrics.embeddedLabsDone || 0) * 75 +
        localMetrics.pcbChecksDone * 35 +
        (localMetrics.quizSolved || 0) * 15 +
        localMetrics.totalMinutes * 2 +
        localMetrics.streakCount * 30
      );
      const localLevel = stats ? stats.level : Math.max(1, Math.floor(Math.sqrt(localXp / 180)) + 1);
      const nextXp = stats ? stats.nextLevelXp : Math.pow(localLevel, 2) * 180;
      const prevXp = stats ? stats.prevLevelXp : Math.pow(localLevel - 1, 2) * 180;
      const levelPct = Math.min(100, Math.max(4, Math.round(((localXp - prevXp) / Math.max(1, nextXp - prevXp)) * 100)));
      const unlockedSet = new Set((stats && stats.badges) || []);

      const entries = (lbData && lbData.entries) || [];
      const top3 = entries.slice(0, 3);
      const maxWeekXp = Math.max(100, ...entries.map((e) => Number(e.xpWeek || 0)));

      container.innerHTML = `
        <div class="flex-col gap-5">
          <section class="lb-hero-banner">
            <div class="flex-col gap-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="auth-hero-pill">🏆 Bảng Xếp Hạng XP Tuần</span>
                ${lbData && lbData.weekKey ? `<span class="auth-hero-pill">📅 ${esc(lbData.weekKey)}</span>` : ''}
                ${lbData && lbData.resetInSeconds ? `<span class="auth-hero-pill">⏳ Reset sau ${formatCountdown(lbData.resetInSeconds)}</span>` : ''}
              </div>
              <h2 style="margin:0.25rem 0 0;font-size:1.45rem;color:#fff;">Đường đua học tập song song 3 trụ cột</h2>
              <p class="text-xs" style="opacity:0.9;margin:0;">Hoàn thành chương Tiếng Anh (+120 XP), bài Nhúng (+45 XP), Code tay (+75 XP), Checklist PCB (+35 XP), Quiz (+15 XP) và Pomodoro (+2 XP/phút) để leo hạng mỗi tuần.</p>
            </div>
            <div class="flex gap-2 flex-wrap">
              ${user
                ? `<button type="button" class="btn btn-sm" id="lb-sync-btn" style="background:#fff;color:#312e81;font-weight:700;">🔄 Cập nhật XP lên BXH</button>`
                : `<button type="button" class="btn btn-sm" id="lb-login-btn" style="background:#fff;color:#312e81;font-weight:700;">🔐 Đăng nhập để ghi danh BXH</button>`
              }
              <button type="button" class="btn btn-sm" id="lb-refresh-btn" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">↻ Làm mới</button>
            </div>
          </section>

          <section class="card flex items-center justify-between flex-wrap gap-4">
            <div class="flex items-center gap-3" style="flex:1;min-width:220px;">
              ${window.LexiApp.fx ? window.LexiApp.fx.renderRing(levelPct, '#4f46e5', '#ec4899', 'lv') : ''}
              <div class="flex-col gap-1" style="flex:1;min-width:0;">
                <div class="flex items-center gap-2 flex-wrap">
                  <strong class="text-sm">${esc(user ? user.displayName : (store && store.getProfile().name) || 'Học viên')}</strong>
                  <span class="badge badge-blue">Level ${localLevel}</span>
                  ${stats ? `<span class="badge badge-green">+${stats.xpWeek || 0} XP tuần này</span>` : '<span class="badge badge-amber">Chưa đồng bộ BXH</span>'}
                </div>
                <div class="text-xs text-muted">Tổng XP: <strong>${localXp.toLocaleString('vi-VN')}</strong> / ${nextXp.toLocaleString('vi-VN')} XP để lên Level ${localLevel + 1}</div>
                <div class="progress-track mt-1"><div class="progress-fill" style="width:${levelPct}%;"></div></div>
              </div>
            </div>
            <div class="flex gap-2 flex-wrap">
              <span class="badge">🔥 ${localMetrics.streakCount} ngày</span>
              <span class="badge badge-blue">🇬🇧 ${localMetrics.chaptersDone}/24</span>
              <span class="badge badge-cyan">⚡ ${localMetrics.embeddedDone}</span>
              <span class="badge">🔌 ${localMetrics.pcbChecksDone}/26</span>
            </div>
          </section>

          ${errorText ? `<div class="feedback-block wrong-box text-sm">${esc(errorText)}</div>` : ''}

          ${loading ? `
            <div class="card text-center text-sm text-muted" style="padding:2rem;">⏳ Đang tải Bảng xếp hạng XP tuần...</div>
          ` : entries.length === 0 ? `
            <div class="card flex-col gap-3 text-center" style="padding:2rem;">
              <div style="font-size:2.4rem;">🏆</div>
              <h3 class="card-title">Chưa có học viên nào ghi danh tuần này</h3>
              <p class="text-sm text-muted">Hãy là người đầu tiên giữ vị trí <strong>Top 1</strong> tuần ${esc((lbData && lbData.weekKey) || '')}!</p>
              <div>
                <button type="button" class="btn btn-primary" id="lb-empty-cta">${user ? '🚀 Ghi danh & Đồng bộ XP ngay' : '🔐 Đăng nhập để lên Top 1'}</button>
              </div>
            </div>
          ` : `
            <section class="lb-podium-grid" aria-label="Top 3 tuần này">
              ${[1, 0, 2].map((idx) => {
                const e = top3[idx];
                if (!e) return '<div></div>';
                const medals = ['🥇', '🥈', '🥉'];
                const cls = `rank-${e.rank}`;
                const initial = (e.displayName || 'H').trim().charAt(0).toUpperCase();
                return `
                  <article class="lb-podium-card ${cls}">
                    <div style="font-size:1.55rem;">${medals[e.rank - 1] || `#${e.rank}`}</div>
                    <div class="lb-podium-avatar" style="background:${esc(e.avatarColor || '#4f46e5')};">${esc(initial)}</div>
                    <div class="font-bold text-sm">${esc(e.displayName)} ${e.isMe ? '<span class="badge badge-blue">Bạn</span>' : ''}</div>
                    <div class="badge" style="background:var(--grad-active);color:#fff;font-weight:700;">${e.xpWeek.toLocaleString('vi-VN')} XP tuần</div>
                    <div class="text-xs text-muted">Lv.${e.level} · 🔥 ${e.streakCount}d · 🏅 ${e.badgesCount} huy hiệu</div>
                  </article>
                `;
              }).join('')}
            </section>

            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title">📊 Bảng xếp hạng Top ${entries.length} tuần ${esc((lbData && lbData.weekKey) || '')}</h3>
                <span class="text-xs text-muted">Xếp hạng theo XP thực kiếm được trong tuần</span>
              </div>
              <div class="flex-col gap-2">
                ${entries.map((e) => {
                  const pct = Math.max(6, Math.round((Number(e.xpWeek || 0) / maxWeekXp) * 100));
                  const initial = (e.displayName || 'H').trim().charAt(0).toUpperCase();
                  return `
                    <div class="lb-row ${e.isMe ? 'is-me' : ''}">
                      <div class="flex items-center gap-3" style="flex:1;min-width:0;">
                        <strong style="width:28px;text-align:center;color:var(--accent-primary);">#${e.rank}</strong>
                        <div class="auth-avatar-circle" style="width:34px;height:34px;font-size:0.85rem;background:${esc(e.avatarColor || '#4f46e5')};">${esc(initial)}</div>
                        <div style="flex:1;min-width:0;">
                          <div class="flex items-center gap-2 flex-wrap">
                            <span class="font-semibold text-sm">${esc(e.displayName)}</span>
                            ${e.isMe ? '<span class="badge badge-blue">Bạn</span>' : ''}
                            <span class="badge">Lv.${e.level}</span>
                            <span class="text-xs text-muted">🔥 ${e.streakCount}d</span>
                          </div>
                          <div class="progress-track mt-1" style="height:6px;"><div class="progress-fill" style="width:${pct}%;"></div></div>
                        </div>
                      </div>
                      <div class="text-right" style="flex-shrink:0;">
                        <div class="font-bold text-sm" style="color:var(--accent-primary);">${e.xpWeek.toLocaleString('vi-VN')} XP</div>
                        <div class="text-xs text-muted">🇬🇧${e.chaptersDone} · ⚡${e.embeddedDone} · 🔌${e.pcbChecksDone}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          `}

          <section class="card flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h3 class="card-title">🏅 Bộ Sưu Tập 12 Huy Hiệu Thành Tựu</h3>
              <span class="badge badge-blue">Đã mở khóa ${unlockedSet.size} / ${BADGE_CATALOG.length}</span>
            </div>
            <div class="badge-shelf-grid">
              ${BADGE_CATALOG.map((b) => {
                const ok = unlockedSet.has(b.id);
                return `
                  <div class="ach-card ${ok ? 'unlocked' : ''}">
                    <div class="flex items-center justify-between">
                      <span style="font-size:1.45rem;">${b.icon}</span>
                      <span class="badge ${ok ? 'badge-green' : ''}" style="font-size:0.66rem;">${ok ? '✓ Đạt được' : 'Chưa mở'}</span>
                    </div>
                    <strong class="text-xs">${esc(b.title)}</strong>
                    <span class="text-xs text-muted" style="line-height:1.4;">${esc(b.desc)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </section>

          ${user && activities.length ? `
            <section class="card flex-col gap-3">
              <h3 class="card-title">🕒 Nhật ký học tập gần đây của bạn</h3>
              <div class="flex-col gap-2">
                ${activities.slice(0, 8).map((a) => `
                  <div class="lb-row">
                    <div class="flex items-center gap-2">
                      <span>${a.pillar === 'embedded' ? '⚡' : a.pillar === 'pcb' ? '🔌' : '🇬🇧'}</span>
                      <span class="text-sm font-semibold">${esc(a.title)}</span>
                    </div>
                    <span class="badge badge-green">+${Number(a.xpEarned || 0)} XP</span>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}
        </div>
      `;

      const syncAction = async () => {
        if (!cloud) return;
        if (!cloud.getUser()) {
          if (window.LexiApp.authUI) window.LexiApp.authUI.open('login');
          return;
        }
        try {
          await cloud.syncNow();
          if (window.LexiApp.fx) window.LexiApp.fx.confetti(55);
          if (window.LexiApp.ui) window.LexiApp.ui.toast('Đã cập nhật điểm XP của bạn lên Bảng xếp hạng tuần!', 'success');
          await loadData();
        } catch (e) {
          if (window.LexiApp.ui) window.LexiApp.ui.toast('Chưa thể cập nhật lúc này.', 'error');
        }
      };

      const syncBtn = container.querySelector('#lb-sync-btn');
      if (syncBtn) syncBtn.onclick = syncAction;
      const loginBtn = container.querySelector('#lb-login-btn');
      if (loginBtn) loginBtn.onclick = () => { if (window.LexiApp.authUI) window.LexiApp.authUI.open('login'); };
      const emptyBtn = container.querySelector('#lb-empty-cta');
      if (emptyBtn) emptyBtn.onclick = syncAction;
      const refBtn = container.querySelector('#lb-refresh-btn');
      if (refBtn) refBtn.onclick = loadData;
    }

    loadData();
  }

  window.LexiApp.views.leaderboard = { render };
})();
