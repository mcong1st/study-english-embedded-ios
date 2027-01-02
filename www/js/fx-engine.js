window.LexiApp = window.LexiApp || {};

(function () {
  const PRESET_KEY = 'lexipath_theme_preset_v2';

  const THEME_PRESETS = [
    {
      id: 'aurora',
      name: 'Aurora Gradient',
      badge: 'Mặc định',
      desc: 'Gradient rực rỡ hiện đại · Kính mờ Glassmorphism',
      swatch: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 52%, #ec4899 100%)',
      defaultDark: false
    },
    {
      id: 'cyber',
      name: 'Cyber Neon',
      badge: 'Kỹ sư',
      desc: 'Tối sâu công nghệ · Lưới mạch PCB & viền Neon',
      swatch: 'linear-gradient(135deg, #060a14 0%, #0891b2 55%, #8b5cf6 100%)',
      defaultDark: true
    },
    {
      id: 'sunset',
      name: 'Sunset Vibrant',
      badge: 'Năng lượng',
      desc: 'Cam san hô · Hồng rực rỡ · Tím hoàng hôn',
      swatch: 'linear-gradient(135deg, #f97316 0%, #ec4899 55%, #8b5cf6 100%)',
      defaultDark: false
    },
    {
      id: 'ocean',
      name: 'Ocean Glass',
      badge: 'Dịu mắt',
      desc: 'Xanh đại dương · Ngọc lam · Thủy tinh trong suốt',
      swatch: 'linear-gradient(135deg, #0284c7 0%, #06b6d4 55%, #10b981 100%)',
      defaultDark: false
    },
    {
      id: 'clean',
      name: 'Academic Clean',
      badge: 'Tối giản',
      desc: 'Phong cách học thuật gốc · Tập trung đọc dài',
      swatch: 'linear-gradient(135deg, #0f294d 0%, #1d4ed8 100%)',
      defaultDark: false
    }
  ];

  function getPreset() {
    try {
      const saved = localStorage.getItem(PRESET_KEY);
      if (saved && THEME_PRESETS.some((p) => p.id === saved)) return saved;
    } catch (e) { /* ignore */ }
    return 'aurora';
  }

  function applyThemePreset(presetId, persist) {
    const found = THEME_PRESETS.find((p) => p.id === presetId) || THEME_PRESETS[0];
    document.documentElement.setAttribute('data-preset', found.id);
    if (found.id === 'cyber') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (persist !== false) {
      try { localStorage.setItem(PRESET_KEY, found.id); } catch (e) { /* ignore */ }
      if (window.LexiApp.store && window.LexiApp.store.updateProfile) {
        const cur = window.LexiApp.store.getProfile();
        if (cur && cur.themePreset !== found.id) {
          window.LexiApp.store.updateProfile({
            themePreset: found.id,
            theme: found.id === 'cyber' ? 'dark' : cur.theme
          });
        }
      }
    }
    return found;
  }

  function openThemePicker() {
    if (!window.LexiApp.ui || !window.LexiApp.ui.openModal) return;
    const current = getPreset();
    const html = `
      <div class="flex-col gap-4">
        <p class="text-sm text-muted">Chọn phong cách màu sắc bạn thích. Mọi chủ đề đều tương thích chế độ Sáng/Tối và tự tắt hiệu ứng khi bật <strong>📖 Tập trung</strong>.</p>
        <div class="theme-grid">
          ${THEME_PRESETS.map((p) => `
            <button type="button" class="theme-option-card ${p.id === current ? 'active' : ''}" data-pick-preset="${p.id}">
              <div class="theme-swatch-bar" style="background:${p.swatch};"></div>
              <div class="flex items-center justify-between gap-1">
                <strong class="text-sm">${p.name}</strong>
                <span class="badge badge-blue" style="font-size:0.68rem;">${p.badge}</span>
              </div>
              <span class="text-xs text-muted" style="line-height:1.4;">${p.desc}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    window.LexiApp.ui.openModal('🎨 Theme Studio — Chọn phong cách giao diện', html);
    const body = document.getElementById('modal-body');
    if (!body) return;
    body.querySelectorAll('[data-pick-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pick-preset');
        const chosen = applyThemePreset(id, true);
        if (window.LexiApp.ui && window.LexiApp.ui.toast) {
          window.LexiApp.ui.toast(`Đã chuyển sang chủ đề ${chosen.name}!`, 'success');
        }
        window.LexiApp.ui.closeModal();
      });
    });
  }

  // Lightweight zero-dependency Canvas Confetti Burst
  let confettiRunning = false;
  function confetti(count) {
    if (confettiRunning) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.documentElement.classList.contains('focus-reading-mode')) return;

    confettiRunning = true;
    const canvas = document.createElement('canvas');
    canvas.id = 'fx-confetti-canvas';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const colors = ['#4f46e5', '#06b6d4', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6'];
    const total = Math.min(110, Math.max(35, count || 65));
    const particles = Array.from({ length: total }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.25,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 10 - 3,
      size: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.vx *= 0.99;
        p.rot += p.vrot;
        p.life -= 0.015;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive > 0) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
        confettiRunning = false;
      }
    }
    requestAnimationFrame(tick);
  }

  function renderRing(pct, colorA, colorB, idSuffix) {
    const safePct = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    const r = 26;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - safePct / 100);
    const gid = `rg-${idSuffix || Math.random().toString(36).slice(2, 7)}`;
    return `
      <div class="ring-widget" aria-label="${safePct}%">
        <svg viewBox="0 0 64 64">
          <defs>
            <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${colorA || '#4f46e5'}" />
              <stop offset="100%" stop-color="${colorB || '#06b6d4'}" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--border-subtle)" stroke-width="6"></circle>
          <circle cx="32" cy="32" r="${r}" fill="none" stroke="url(#${gid})" stroke-width="6"
            stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
        </svg>
        <div class="ring-label">${safePct}%</div>
      </div>
    `;
  }

  // Apply default preset immediately on load
  applyThemePreset(getPreset(), false);

  window.LexiApp.fx = {
    presets: THEME_PRESETS,
    getPreset,
    applyThemePreset,
    openThemePicker,
    confetti,
    renderRing
  };
})();
