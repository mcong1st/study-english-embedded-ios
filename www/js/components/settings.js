window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function render(container) {
    const store = window.LexiApp.store;
    let activeTab = 'profile'; // 'profile' | 'backup' | 'mobile' | 'danger'

    function paint() {
      const p = store.getProfile();
      const state = store.getState();

      container.innerHTML = `
        <div class="flex-col gap-5" style="max-width:820px;">
          <div>
            <h2 class="section-heading">Hồ sơ và sao lưu</h2>
            <p class="section-subtitle">Dữ liệu học được lưu trên trình duyệt này. Xuất bản sao lưu để chuyển sang thiết bị khác.</p>
          </div>

          <div class="tabs" role="tablist" aria-label="Các mục cài đặt">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'profile' ? 'active' : ''}" data-st-tab="profile">👤 Hồ sơ &amp; Mục tiêu</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'backup' ? 'active' : ''}" data-st-tab="backup">💾 Sao lưu &amp; Khôi phục</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'mobile' ? 'active' : ''}" data-st-tab="mobile">📱 Dùng trên Điện thoại</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'danger' ? 'active' : ''}" data-st-tab="danger">⚠ Đặt lại dữ liệu</button>
          </div>

          ${activeTab === 'profile' ? `
            <form id="settings-profile-form" class="card flex-col gap-4">
              <h3 class="card-title">Hồ sơ &amp; Mục tiêu học tập</h3>
              <div class="grid-2">
                <div class="form-field">
                  <label class="form-label" for="st-name">Tên hiển thị</label>
                  <input id="st-name" class="input" value="${esc(p.name || '')}" />
                </div>
                <div class="form-field">
                  <label class="form-label" for="st-target">Mục tiêu IELTS Band</label>
                  <select id="st-target" class="select">
                    ${[6.5, 7.0, 7.5, 8.0, 8.5].map((b) => `<option value="${b}" ${Number(p.targetBand) === b ? 'selected' : ''}>Band ${b.toFixed(1)}</option>`).join('')}
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label" for="st-daily-goal">Số từ vựng mỗi ngày</label>
                  <select id="st-daily-goal" class="select">
                    ${[10, 15, 20, 30, 50].map((g) => `<option value="${g}" ${Number(p.dailyGoal) === g ? 'selected' : ''}>${g} từ / ngày</option>`).join('')}
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label" for="st-stage">Giai đoạn hiện tại (6 Phase)</label>
                  <select id="st-stage" class="select">
                    <option value="0" ${Number(p.currentStageId) === 0 ? 'selected' : ''}>Phase 1 — Foundation (A0 → A1)</option>
                    <option value="1" ${Number(p.currentStageId) === 1 ? 'selected' : ''}>Phase 2 — Elementary (A1 → A2)</option>
                    <option value="2" ${Number(p.currentStageId) === 2 ? 'selected' : ''}>Phase 3 — Pre-Intermediate (A2 → B1)</option>
                    <option value="3" ${Number(p.currentStageId) === 3 ? 'selected' : ''}>Phase 4 — Intermediate (B1 → B2)</option>
                    <option value="4" ${Number(p.currentStageId) === 4 ? 'selected' : ''}>Phase 5 — Upper-Intermediate (B2 → C1)</option>
                    <option value="5" ${Number(p.currentStageId) === 5 ? 'selected' : ''}>Phase 6 — Advanced (C1 → IELTS 8.0+)</option>
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label" for="st-accent">Giọng đọc phát âm</label>
                  <select id="st-accent" class="select">
                    <option value="en-GB" ${p.accent === 'en-GB' ? 'selected' : ''}>Anh - Anh (UK)</option>
                    <option value="en-US" ${p.accent === 'en-US' ? 'selected' : ''}>Anh - Mỹ (US)</option>
                  </select>
                </div>
                <div class="form-field">
                  <label class="form-label" for="st-theme">Giao diện màu</label>
                  <select id="st-theme" class="select">
                    <option value="light" ${p.theme !== 'dark' ? 'selected' : ''}>Sáng (Navy / Off-white)</option>
                    <option value="dark" ${p.theme === 'dark' ? 'selected' : ''}>Tối (Deep Navy)</option>
                  </select>
                </div>
              </div>
              <div class="flex justify-end gap-2">
                <button type="button" class="btn btn-sm" id="st-test-voice">🔊 Nghe thử giọng đọc</button>
                <button type="submit" class="btn btn-primary">Lưu cài đặt</button>
              </div>
            </form>
          ` : activeTab === 'backup' ? `
            <section class="card flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title">Sao lưu &amp; Khôi phục dữ liệu (Schema v${state.version || 2} · 100% Riêng tư)</h3>
                <span class="badge badge-green">✓ Lossless Sync v2.0</span>
              </div>
              <div class="text-sm text-muted">
                Trạng thái hiện tại: <strong>${Object.keys(state.completedChapters || {}).length}</strong> chương Tiếng Anh ·
                <strong>${store.getEmbeddedSummary ? store.getEmbeddedSummary().lessonsDone : 0}</strong> bài Nhúng ·
                <strong>${(state.testHistory || []).length}</strong> bài thi ·
                <strong>${store.getMistakesList().length}</strong> lỗi đã lưu ·
                <strong>${store.getAllVocab().length}</strong> từ vựng ·
                <strong>${(state.studyTime && state.studyTime.totalMinutes) || 0}</strong> phút học.
              </div>
              <div class="flex flex-wrap gap-3">
                <button type="button" class="btn btn-primary" id="st-export-btn">⬇ Xuất bản sao lưu (.json)</button>
                <label class="btn" for="st-import-input" style="cursor:pointer;">
                  ⬆ Khôi phục từ tệp (.json)
                  <input type="file" id="st-import-input" accept="application/json,.json" class="sr-only" />
                </label>
                ${store.hasPreMigrationBackup && store.hasPreMigrationBackup() ? `<button type="button" class="btn btn-ghost" id="st-rollback-btn">↩ Khôi phục bản dự phòng trước nâng cấp v2</button>` : ''}
              </div>
            </section>
          ` : activeTab === 'mobile' ? `
            <section class="card flex-col gap-4">
              <div>
                <h3 class="card-title">📱 Cài Study Master Academy lên iPhone (Toàn màn hình &amp; Học Offline 100%)</h3>
                <p class="text-xs text-muted mt-1">Ứng dụng tích hợp Service Worker Offline tự lưu trọn bộ Tiếng Anh (24 chương, ${store.getAllVocab().length} từ vựng), Nhúng (70 bài, 50 Code tay, 12 Debugging Academy), Thiết kế PCB (12 cấp 2–8L, 16 Máy tính Kỹ thuật, 16 Dự án) vào máy — mở mượt ngay cả khi không có Internet.</p>
              </div>
              <div class="flex-col gap-3 text-sm text-muted">
                <div class="emb-meta-box" style="background:var(--accent-primary-soft); border-color:var(--accent-primary);">
                  <strong style="color:var(--ink-primary);">Cách 1 (Khuyên dùng · 10 giây trên Safari iPhone — Không cần máy tính):</strong>
                  <span>Mở trang này bằng <b>Safari</b> trên iPhone → bấm nút <b>Chia sẻ (biểu tượng vuông mũi tên lên)</b> → chọn <b>Thêm vào Màn hình chính (Add to Home Screen)</b> → mở từ icon <b>Study Master</b> để học toàn màn hình ngay cả khi bật chế độ máy bay!</span>
                </div>
                <div class="emb-meta-box">
                  <strong style="color:var(--ink-primary);">Cách 2 (Cài bằng Hồ sơ Apple <code>.mobileconfig</code> trực tiếp trên iPhone):</strong>
                  <span>Tải hồ sơ bên dưới → vào <b>Cài đặt (Settings) → Đã tải về hồ sơ → Cài đặt</b> để gắn icon App toàn màn hình lên iPhone.</span>
                  <div class="mt-2">
                    <a class="btn btn-sm btn-primary" href="docs/Study-English-Embedded-iPhone.mobileconfig" download>⬇ Tải hồ sơ iPhone (.mobileconfig)</a>
                  </div>
                </div>
                <div class="emb-meta-box">
                  <strong style="color:var(--ink-primary);">Cách 3 (Cài file <code>.ipa</code> gốc qua TrollStore / SideStore / AltStore / ESign / Sideloadly):</strong>
                  <span>Tải file <code>StudyEnglishEmbedded.ipa</code> bản mới nhất từ GitHub Releases — gói Capacitor ARM64 <code>WKWebView</code> chạy 100% offline và tự đồng bộ khi có mạng.</span>
                </div>
                <div><strong style="color:var(--ink-primary);">Đồng bộ tiến độ sang máy khác:</strong> Đăng nhập Cloud trên thanh trên cùng hoặc vào tab <strong>Sao lưu &amp; Khôi phục</strong> xuất/nhập tệp <code>.json</code>.</div>
              </div>
            </section>
          ` : `
            <section class="card card-danger flex-col gap-3">
              <h3 class="card-title text-error">Vùng nguy hiểm</h3>
              <p class="text-sm text-muted">Xóa toàn bộ tiến độ học (Tiếng Anh &amp; Kỹ thuật Nhúng), lịch sử kiểm tra, từ vựng cá nhân và Sổ tay lỗi sai trên trình duyệt này.</p>
              <div><button type="button" class="btn btn-danger-outline" id="st-reset-btn">Đặt lại toàn bộ dữ liệu</button></div>
            </section>
          `}
        </div>
      `;

      container.querySelectorAll('[data-st-tab]').forEach((b) => b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-st-tab');
        paint();
      }));

      const voiceBtn = container.querySelector('#st-test-voice');
      if (voiceBtn) {
        voiceBtn.addEventListener('click', () => {
          window.LexiApp.speech.speak('Welcome to Study English. Consistency brings you to Band eight.', container.querySelector('#st-accent').value);
        });
      }

      const form = container.querySelector('#settings-profile-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const nextTheme = container.querySelector('#st-theme').value;
          store.updateProfile({
            name: container.querySelector('#st-name').value.trim() || 'Người tự học',
            targetBand: Number(container.querySelector('#st-target').value),
            dailyGoal: Number(container.querySelector('#st-daily-goal').value),
            currentStageId: Number(container.querySelector('#st-stage').value),
            accent: container.querySelector('#st-accent').value,
            theme: nextTheme
          });
          window.LexiApp.ui.applyTheme(nextTheme);
          window.LexiApp.ui.toast('Đã lưu cài đặt cá nhân!', 'success');
        });
      }

      const expBtn = container.querySelector('#st-export-btn');
      if (expBtn) {
        expBtn.addEventListener('click', () => {
          const data = store.exportData();
          const blob = new Blob([data], { type: 'application/json;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `english-master-backup-${store.getTodayStr()}.json`;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          window.LexiApp.ui.toast('Đã xuất tệp sao lưu JSON thành công!', 'success');
        });
      }

      const impInp = container.querySelector('#st-import-input');
      if (impInp) {
        impInp.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              store.importData(String(reader.result || ''));
              window.LexiApp.ui.applyTheme(store.getProfile().theme);
              window.LexiApp.ui.toast('Khôi phục dữ liệu thành công!', 'success');
              paint();
            } catch (err) {
              window.LexiApp.ui.toast(err.message || 'Không thể đọc tệp sao lưu.', 'error');
            }
          };
          reader.readAsText(file, 'utf-8');
          e.target.value = '';
        });
      }

      const rbBtn = container.querySelector('#st-rollback-btn');
      if (rbBtn && store.restorePreMigrationBackup) {
        rbBtn.addEventListener('click', () => {
          const ok = store.restorePreMigrationBackup();
          if (ok) {
            window.LexiApp.ui.toast('Đã khôi phục bản dự phòng trước nâng cấp v2 thành công!', 'success');
            paint();
          } else {
            window.LexiApp.ui.toast('Không tìm thấy bản dự phòng hợp lệ.', 'error');
          }
        });
      }

      const resetBtn = container.querySelector('#st-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          window.LexiApp.ui.openModal('Xác nhận đặt lại toàn bộ dữ liệu', `
            <p class="text-sm text-muted">Bạn có chắc chắn muốn xóa toàn bộ tiến độ, lịch sử kiểm tra, từ cá nhân và Sổ tay lỗi sai không?</p>
            <div class="flex justify-end gap-2 mt-4">
              <button type="button" class="btn" id="reset-cancel">Hủy</button>
              <button type="button" class="btn btn-danger" id="reset-confirm">Đồng ý xóa hết</button>
            </div>
          `);
          document.getElementById('reset-cancel').addEventListener('click', () => window.LexiApp.ui.closeModal());
          document.getElementById('reset-confirm').addEventListener('click', () => {
            store.resetAllData();
            window.LexiApp.ui.applyTheme('light');
            window.LexiApp.ui.closeModal();
            window.LexiApp.ui.toast('Đã đặt lại toàn bộ dữ liệu về ban đầu.');
            paint();
          });
        });
      }
    }

    paint();
  }

  window.LexiApp.views.settings = { render };
})();
