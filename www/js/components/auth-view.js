window.LexiApp = window.LexiApp || {};

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function evaluatePassword(pw) {
    const s = String(pw || '');
    let score = 0;
    if (s.length >= 8) score++;
    if (s.length >= 10) score++;
    if (/[A-Z]/.test(s) && /[a-z]/.test(s)) score++;
    if (/[0-9]/.test(s) && /[^A-Za-z0-9]/.test(s)) score++;
    const labels = ['Rất yếu', 'Yếu (nên ≥ 8 ký tự)', 'Khá ổn', 'Mạnh', 'Rất mạnh'];
    const colors = ['#cbd5e1', '#ef4444', '#f59e0b', '#06b6d4', '#10b981'];
    return { score, label: labels[score], color: colors[score] };
  }

  function open(initialMode) {
    const cloud = window.LexiApp.cloud;
    const ui = window.LexiApp.ui;
    if (!ui || !ui.openModal) return;

    let mode = initialMode || 'login'; // 'login' | 'register' | 'reset'
    let busy = false;
    let errorMsg = '';
    let infoMsg = '';
    let showExternalLink = cloud ? cloud.isEmbeddedPreview() : false;

    function renderModal() {
      const user = cloud && cloud.getUser();
      const standaloneUrl = cloud ? cloud.getStandaloneUrl() : window.location.href;

      if (user) {
        const stats = cloud.getStats() || {};
        const initials = (user.displayName || 'H').trim().charAt(0).toUpperCase();
        const html = `
          <div class="flex-col gap-4">
            <div class="card card-muted flex items-center gap-3">
              <div class="lb-podium-avatar" style="width:52px;height:52px;background:${esc(user.avatarColor || '#4f46e5')};">
                ${user.photoURL ? `<img src="${esc(user.photoURL)}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />` : esc(initials)}
              </div>
              <div style="flex:1;min-width:0;">
                <div class="font-bold">${esc(user.displayName)}</div>
                <div class="text-xs text-muted">${esc(user.email)}</div>
                <div class="flex gap-1 flex-wrap mt-1">
                  <span class="badge badge-green">☁️ Đã bật đồng bộ</span>
                  ${stats.level ? `<span class="badge badge-blue">Level ${stats.level} · ${stats.xpTotal || 0} XP</span>` : ''}
                  ${user.emailVerified ? '<span class="badge badge-cyan">✓ Email đã xác thực</span>' : '<span class="badge badge-amber">Chưa xác thực email</span>'}
                </div>
              </div>
            </div>

            ${!user.emailVerified ? `
              <div class="feedback-block tip-box text-xs flex items-center justify-between flex-wrap gap-2">
                <span>Hãy xác thực hộp thư để bảo vệ tài khoản khi cần khôi phục mật khẩu.</span>
                <button type="button" class="btn btn-sm" id="auth-resend-verify">Gửi lại email xác thực</button>
              </div>
            ` : ''}

            <div class="flex flex-wrap gap-2">
              <button type="button" class="btn btn-primary" id="auth-sync-now">🔄 Đồng bộ ngay</button>
              <button type="button" class="btn" id="auth-go-lb">🏆 Xem Bảng xếp hạng tuần</button>
              <button type="button" class="btn" id="auth-go-theme">🎨 Đổi chủ đề màu</button>
              <button type="button" class="btn btn-danger-outline" id="auth-logout-btn">Đăng xuất</button>
            </div>
          </div>
        `;
        ui.openModal('Tài khoản & Đồng bộ học tập', html);
        const body = document.getElementById('modal-body');
        if (!body) return;
        const syncBtn = body.querySelector('#auth-sync-now');
        if (syncBtn) syncBtn.onclick = async () => {
          syncBtn.disabled = true;
          syncBtn.textContent = '⏳ Đang đồng bộ...';
          try {
            await cloud.syncNow();
            ui.toast('Đã đồng bộ toàn bộ tiến độ & XP lên đám mây!', 'success');
          } catch (e) {
            ui.toast('Đồng bộ chưa thành công, dữ liệu vẫn an toàn trên máy.', 'error');
          }
          renderModal();
        };
        const resendBtn = body.querySelector('#auth-resend-verify');
        if (resendBtn) resendBtn.onclick = async () => {
          try {
            await cloud.resendVerification();
            ui.toast('Đã gửi email xác thực tới hộp thư của bạn!', 'success');
          } catch (e) {
            ui.toast((e && e.message) || 'Không thể gửi lúc này.', 'error');
          }
        };
        const lbBtn = body.querySelector('#auth-go-lb');
        if (lbBtn) lbBtn.onclick = () => { ui.closeModal(); window.LexiApp.navigate('leaderboard'); };
        const thBtn = body.querySelector('#auth-go-theme');
        if (thBtn) thBtn.onclick = () => { if (window.LexiApp.fx) window.LexiApp.fx.openThemePicker(); };
        const outBtn = body.querySelector('#auth-logout-btn');
        if (outBtn) outBtn.onclick = async () => {
          await cloud.signOut();
          ui.closeModal();
          ui.toast('Đã đăng xuất an toàn.', 'success');
        };
        return;
      }

      const html = `
        <div class="auth-modal-grid">
          <div class="auth-hero-pane">
            <div class="flex-col gap-3">
              <span class="auth-hero-pill">✨ Study EN·EMB · Bảo mật & Đồng bộ</span>
              <h3 style="margin:0;font-size:1.25rem;line-height:1.35;">Học 3 trụ cột trên mọi thiết bị không lo mất tiến độ</h3>
              <ul class="auth-feature-list">
                <li><span>☁️</span><span>Tự động lưu & đồng bộ giữa máy tính, điện thoại và bản offline.</span></li>
                <li><span>🏆</span><span>Tích lũy XP thực, mở khóa 12 huy hiệu & đua Top Bảng xếp hạng tuần.</span></li>
                <li><span>🔒</span><span>Phân quyền chặt theo tài khoản cá nhân, giữ trọn tiến độ hiện tại khi đăng ký.</span></li>
              </ul>
            </div>
            <div class="text-xs" style="opacity:0.88;">🇬🇧 A0→8.0+ · ⚡ Nhúng A→B · 🔌 PCB 2·4·6·8L</div>
          </div>

          <div class="flex-col gap-3">
            <div class="tabs" role="tablist">
              <button type="button" class="tab-btn ${mode === 'login' ? 'active' : ''}" data-auth-mode="login">Đăng nhập</button>
              <button type="button" class="tab-btn ${mode === 'register' ? 'active' : ''}" data-auth-mode="register">Đăng ký mới</button>
              <button type="button" class="tab-btn ${mode === 'reset' ? 'active' : ''}" data-auth-mode="reset">Quên MK</button>
            </div>

            ${errorMsg ? `<div class="feedback-block wrong-box text-xs" role="alert">${esc(errorMsg)}</div>` : ''}
            ${infoMsg ? `<div class="feedback-block correct-box text-xs" role="status">${esc(infoMsg)}</div>` : ''}

            ${showExternalLink ? `
              <div class="feedback-block tip-box text-xs flex-col gap-2">
                <span>Đang mở trong khung xem trước hoặc cửa sổ popup bị chặn? Mở tab độc lập để đăng nhập Google mượt nhất:</span>
                <a class="btn btn-sm btn-primary" href="${esc(standaloneUrl)}" target="_blank" rel="noopener noreferrer">↗ Open in Browser to Sign In</a>
              </div>
            ` : ''}

            ${mode !== 'reset' ? `
              <button type="button" class="google-oauth-btn" id="auth-google-btn" ${busy ? 'disabled' : ''}>
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
                <span>${busy ? 'Đang kết nối...' : 'Tiếp tục với Google (1-click)'}</span>
              </button>
              <div class="auth-divider"><span>hoặc bằng Email &amp; Mật khẩu</span></div>
            ` : ''}

            <form id="auth-email-form" class="flex-col gap-3">
              ${mode === 'register' ? `
                <div class="form-field">
                  <label class="form-label" for="auth-name">Tên hiển thị trên Bảng xếp hạng</label>
                  <input id="auth-name" type="text" class="input" required maxlength="60" placeholder="VD: Minh Công · Embedded" autocomplete="name" />
                </div>
              ` : ''}

              <div class="form-field">
                <label class="form-label" for="auth-email">Email</label>
                <input id="auth-email" type="email" class="input" required placeholder="ban@example.com" autocomplete="email" />
              </div>

              ${mode !== 'reset' ? `
                <div class="form-field">
                  <label class="form-label" for="auth-password">Mật khẩu</label>
                  <div class="flex gap-1">
                    <input id="auth-password" type="password" class="input" required minlength="8" placeholder="${mode === 'register' ? 'Tối thiểu 8 ký tự (chữ hoa, số, ký tự)' : 'Nhập mật khẩu của bạn'}" autocomplete="${mode === 'register' ? 'new-password' : 'current-password'}" />
                    <button type="button" class="btn btn-sm" id="auth-pw-toggle" aria-label="Hiện hoặc ẩn mật khẩu">👁</button>
                  </div>
                  ${mode === 'register' ? `
                    <div class="pw-strength-track" id="auth-pw-bars">
                      <div class="pw-strength-seg"></div><div class="pw-strength-seg"></div><div class="pw-strength-seg"></div><div class="pw-strength-seg"></div>
                    </div>
                    <div class="text-xs text-muted mt-1" id="auth-pw-label">Độ mạnh mật khẩu: Chưa nhập</div>
                  ` : ''}
                </div>
              ` : ''}

              <button type="submit" class="btn btn-primary" ${busy ? 'disabled' : ''}>
                ${busy ? '⏳ Đang xử lý...' : mode === 'register' ? '✨ Tạo tài khoản & Đồng bộ ngay' : mode === 'reset' ? '📧 Gửi liên kết đặt lại mật khẩu' : '🔐 Đăng nhập'}
              </button>
            </form>
          </div>
        </div>
      `;

      ui.openModal(mode === 'register' ? 'Đăng ký tài khoản Study EN·EMB' : mode === 'reset' ? 'Khôi phục mật khẩu' : 'Đăng nhập Study EN·EMB', html);
      const body = document.getElementById('modal-body');
      if (!body) return;

      body.querySelectorAll('[data-auth-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          mode = b.getAttribute('data-auth-mode');
          errorMsg = '';
          infoMsg = '';
          renderModal();
        });
      });

      const pwToggle = body.querySelector('#auth-pw-toggle');
      const pwInput = body.querySelector('#auth-password');
      if (pwToggle && pwInput) {
        pwToggle.addEventListener('click', () => {
          pwInput.type = pwInput.type === 'password' ? 'text' : 'password';
        });
      }
      if (mode === 'register' && pwInput) {
        pwInput.addEventListener('input', () => {
          const ev = evaluatePassword(pwInput.value);
          const segs = body.querySelectorAll('#auth-pw-bars .pw-strength-seg');
          segs.forEach((el, idx) => {
            el.style.background = idx < ev.score ? ev.color : 'var(--border-subtle)';
          });
          const lbl = body.querySelector('#auth-pw-label');
          if (lbl) lbl.textContent = `Độ mạnh mật khẩu: ${ev.label}`;
        });
      }

      const gBtn = body.querySelector('#auth-google-btn');
      if (gBtn) {
        gBtn.addEventListener('click', async () => {
          if (!cloud) return;
          busy = true;
          errorMsg = '';
          renderModal();
          try {
            await cloud.signInWithGoogle();
            ui.closeModal();
            if (window.LexiApp.fx) window.LexiApp.fx.confetti(70);
            ui.toast('Đăng nhập Google thành công! Đang đồng bộ tiến độ của bạn...', 'success');
          } catch (err) {
            busy = false;
            errorMsg = (err && err.message) || 'Không thể đăng nhập Google lúc này.';
            if (err && err.needsExternalBrowser) showExternalLink = true;
            renderModal();
          }
        });
      }

      const form = body.querySelector('#auth-email-form');
      if (form) {
        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          if (!cloud) return;
          const email = (body.querySelector('#auth-email') && body.querySelector('#auth-email').value || '').trim();
          const password = (body.querySelector('#auth-password') && body.querySelector('#auth-password').value) || '';
          const displayName = (body.querySelector('#auth-name') && body.querySelector('#auth-name').value || '').trim();

          if (mode === 'register' && evaluatePassword(password).score < 2) {
            errorMsg = 'Mật khẩu cần ít nhất 8 ký tự (khuyên dùng chữ hoa, chữ thường và số).';
            renderModal();
            return;
          }

          busy = true;
          errorMsg = '';
          infoMsg = '';
          renderModal();

          try {
            if (mode === 'register') {
              await cloud.registerWithEmail({ email, password, displayName });
              ui.closeModal();
              if (window.LexiApp.fx) window.LexiApp.fx.confetti(80);
              ui.toast('Tạo tài khoản thành công! Tiến độ hiện tại đã được đồng bộ.', 'success');
            } else if (mode === 'login') {
              await cloud.signInWithEmail({ email, password });
              ui.closeModal();
              ui.toast('Chào mừng bạn quay lại! Đang đồng bộ dữ liệu...', 'success');
            } else {
              await cloud.sendResetPassword(email);
              busy = false;
              infoMsg = 'Nếu email đã được đăng ký, liên kết đặt lại mật khẩu đã được gửi vào hộp thư của bạn.';
              renderModal();
            }
          } catch (err) {
            busy = false;
            errorMsg = (err && err.message) || 'Thao tác chưa thành công.';
            if (err && err.needsExternalBrowser) showExternalLink = true;
            renderModal();
          }
        });
      }
    }

    renderModal();
  }

  window.LexiApp.authUI = { open };
})();
