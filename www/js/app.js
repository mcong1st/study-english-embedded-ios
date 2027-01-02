window.LexiApp = window.LexiApp || {};

(function () {
  const ROUTE_TITLES = {
    dashboard: 'Study Master Academy — Tổng quan 3 Học viện',
    academy: 'Học viện 3 Trụ cột · 12 Lab · 16 Dự án & Capstone',
    practice: 'Practice Center · 16 Máy tính Kỹ thuật · 12 Debugging Academy',
    'tech-english': 'English × Engineering Studio (15 Chủ đề)',
    analytics: 'Phân tích Năng lực 21 Kỹ năng (Adaptive LMS)',
    leaderboard: 'Bảng xếp hạng XP tuần & Thành tựu',
    roadmap: 'Lộ trình 6 Phase (A0 → IELTS 8.0+)',
    embedded: 'Kỹ thuật Nhúng (Cơ bản → Nâng cao · A → B)',
    grammar: 'Ngữ pháp',
    'daily-vocab': 'Kho từ vựng & Nghe điền Band A0 → 8.5',
    skills: 'Luyện 4 Kỹ năng · Phát âm · Writing Analyzer',
    tests: 'Phòng thi IELTS và TOEIC',
    club: 'Flashcard & Radio',
    media: 'Nhạc · Radio · Podcast',
    mistakes: 'Sổ tay lỗi sai (9 Nhóm Liên học viện)',
    settings: 'Hồ sơ và sao lưu'
  };

  let currentRoute = 'dashboard';
  let currentWorkspace = 'english';
  let currentEmbeddedTab = 'roadmap';
  let currentPcbSub = 'levels';
  let currentRmSub = 'lessons';
  const ENGLISH_ROUTES = new Set(['roadmap', 'grammar', 'daily-vocab', 'skills', 'tests', 'club', 'media', 'mistakes']);

  function setFocusMode(enabled) {
    const on = Boolean(enabled);
    document.documentElement.classList.toggle('focus-reading-mode', on);
    try { localStorage.setItem('lexipath_focus_mode_v1', on ? '1' : '0'); } catch (e) { /* ignore */ }
    const btn = document.getElementById('focus-mode-btn');
    if (btn) {
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      const lbl = btn.querySelector('.focus-btn-label');
      if (lbl) lbl.textContent = on ? 'Thoát tập trung' : 'Tập trung';
    }
  }

  function setWorkspace(ws, opts) {
    const mode = ws === 'pcb' ? 'pcb' : (ws === 'embedded' ? 'embedded' : 'english');
    currentWorkspace = mode;
    document.documentElement.setAttribute('data-ws-mode', mode);
    try { localStorage.setItem('lexipath_workspace_v1', mode); } catch (e) { /* ignore */ }
    document.querySelectorAll('[data-ws]').forEach((btn) => {
      const isAct = btn.getAttribute('data-ws') === mode;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    if (opts && opts.navigateIfNeeded) {
      if (mode === 'pcb') {
        navigate('embedded', { tab: 'pcb', sub: currentPcbSub || 'levels' });
      } else if (mode === 'embedded') {
        const nextTab = currentEmbeddedTab === 'pcb' ? 'roadmap' : (currentEmbeddedTab || 'roadmap');
        navigate('embedded', { tab: nextTab });
      } else if (mode === 'english' && currentRoute === 'embedded') {
        navigate('roadmap');
      }
    }
  }

  function setEmbeddedActiveTab(tab, sub) {
    currentEmbeddedTab = tab || 'roadmap';
    if (currentEmbeddedTab === 'pcb' && sub) currentPcbSub = sub;
    if (currentEmbeddedTab === 'roadmap' && sub) currentRmSub = sub;
    if (currentRoute !== 'embedded') return;
    if (currentEmbeddedTab === 'pcb' && currentWorkspace !== 'pcb') {
      setWorkspace('pcb', { navigateIfNeeded: false });
    } else if (currentEmbeddedTab !== 'pcb' && currentWorkspace === 'pcb' && ['roadmap', 'labs', 'software', 'projects', 'schedule', 'english'].includes(currentEmbeddedTab)) {
      setWorkspace('embedded', { navigateIfNeeded: false });
    }
    const titleEl = document.getElementById('topbar-title');
    if (titleEl) {
      titleEl.textContent = currentEmbeddedTab === 'pcb'
        ? 'Học viện Thiết kế Mạch PCB (2 · 4 · 6 · 8 Lớp)'
        : ROUTE_TITLES.embedded;
    }
    document.querySelectorAll('#sidebar-nav .nav-item, #mobile-bottom-nav .mbn-item').forEach((btn) => {
      const r = btn.getAttribute('data-route');
      const embSub = btn.getAttribute('data-emb-sub');
      const pcbSub = btn.getAttribute('data-pcb-sub');
      const rmSub = btn.getAttribute('data-rm-sub');
      if (pcbSub) {
        btn.classList.toggle('active', r === 'embedded' && currentEmbeddedTab === 'pcb' && pcbSub === currentPcbSub);
      } else if (rmSub) {
        btn.classList.toggle('active', r === 'embedded' && currentEmbeddedTab === 'roadmap' && rmSub === currentRmSub);
      } else {
        btn.classList.toggle('active', r === 'embedded' && embSub === currentEmbeddedTab && !(currentEmbeddedTab === 'roadmap' && currentRmSub === 'resources'));
      }
    });
  }

  function toast(message, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type || ''}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function openModal(title, bodyHtml) {
    const overlay = document.getElementById('modal-overlay');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    if (!overlay || !titleEl || !bodyEl) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', t);
    void root.offsetHeight;
    requestAnimationFrame(() => root.classList.remove('theme-switching'));
    const icon = document.getElementById('theme-toggle-icon');
    const label = document.getElementById('theme-toggle-label');
    if (icon) icon.textContent = t === 'dark' ? '☀️' : '🌙';
    if (label) label.textContent = t === 'dark' ? 'Sáng' : 'Tối';
  }

  function syncChrome() {
    const store = window.LexiApp.store;
    const state = store.getState();
    const profile = store.getProfile();
    const phase=window.LexiApp.roadmapPhase(state);
    const phaseNumber = phase.id+1;
    const targetBand = Number(profile.targetBand) || 8.0;
    const unresolved = store.getUnresolvedMistakesCount();
    const dueCount = store.getDueSrsWords().length;
    const draftsCount = store.listExamProgress ? store.listExamProgress().length : 0;

    const bandVal = document.getElementById('sidebar-band-value');
    const targetLbl = document.getElementById('sidebar-target-label');
    const stagePill = document.getElementById('sidebar-stage-pill');
    const bandBar = document.getElementById('sidebar-band-bar');
    const bandWrap = document.getElementById('sidebar-band-bar-wrap');
    const streakCount = document.getElementById('streak-count');
    const mistakeBadge = document.getElementById('sidebar-mistake-badge');
    const embBadge = document.getElementById('sidebar-embedded-badge');
    const notifBadge = document.getElementById('notif-badge');

    if (bandVal) bandVal.textContent = phaseNumber + " / 6";
    if (targetLbl) targetLbl.textContent = `Mục tiêu ${targetBand.toFixed(1)}`;

    if (stagePill) stagePill.textContent = `${phase.code} · ${phase.cefr}`;
    const pct = Math.min(100, Math.round((phaseNumber / 6) * 100));
    if (bandBar) bandBar.style.width = `${pct}%`;
    if (bandWrap) bandWrap.setAttribute('aria-valuenow', String(phaseNumber));
    if (streakCount) streakCount.textContent = String(state.streak.count || 0);
    if (mistakeBadge) {
      mistakeBadge.textContent = String(unresolved);
      mistakeBadge.classList.toggle('zero', unresolved === 0);
    }
    if (store.getEmbeddedSummary) {
      const es = store.getEmbeddedSummary();
      if (embBadge) embBadge.textContent = es.lessonsDone > 0 ? `${es.lessonsPct}%` : 'A→B';
      const embVal = document.getElementById('sidebar-emb-value');
      const embPill = document.getElementById('sidebar-emb-pill');
      const embSub = document.getElementById('sidebar-emb-sub');
      const embBar = document.getElementById('sidebar-emb-bar');
      const embWrap = document.getElementById('sidebar-emb-bar-wrap');
      if (embVal) embVal.textContent = `${es.lessonsPct}%`;
      if (embPill) embPill.textContent = `${es.lessonsDone}/${es.lessonsTotal} Lý thuyết`;
      if (embSub) embSub.textContent = `${es.labsDone}/${es.labsTotal} Code · ${es.quizSolved}/${es.quizTotal} Quiz`;
      if (embBar) embBar.style.width = `${es.lessonsPct}%`;
      if (embWrap) embWrap.setAttribute('aria-valuenow', String(es.lessonsPct));

      const pcbPct = Math.round(((es.pcbChecksDone || 0) / Math.max(1, es.pcbChecksTotal || 26)) * 100);
      const pcbVal = document.getElementById('sidebar-pcb-value');
      const pcbPill = document.getElementById('sidebar-pcb-pill');
      const pcbBar = document.getElementById('sidebar-pcb-bar');
      const pcbWrap = document.getElementById('sidebar-pcb-bar-wrap');
      if (pcbVal) pcbVal.textContent = `${pcbPct}%`;
      if (pcbPill) pcbPill.textContent = `${es.pcbChecksDone || 0}/${es.pcbChecksTotal || 26} Checklist`;
      if (pcbBar) pcbBar.style.width = `${pcbPct}%`;
      if (pcbWrap) pcbWrap.setAttribute('aria-valuenow', String(pcbPct));
    }
    if (notifBadge) {
      const hasAlerts = unresolved > 0 || dueCount > 0 || draftsCount > 0;
      notifBadge.style.display = hasAlerts ? 'block' : 'none';
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function buildSearchResults(query) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const results = [];

    const embData = window.LexiApp.EMBEDDED_DATA;
    if (embData) {
      embData.phases.forEach((p) => {
        if (p.title.toLowerCase().includes(q) || p.code.toLowerCase().includes(q) || p.goal.toLowerCase().includes(q)) {
          results.push({ type: 'Nhúng', title: `${p.code}: ${p.title}`, route: 'embedded', params: { tab: 'roadmap', phaseId: p.id } });
        }
        p.lessons.forEach((l) => {
          if (l.title.toLowerCase().includes(q) || l.desc.toLowerCase().includes(q) || l.tag.toLowerCase().includes(q)) {
            results.push({ type: `Nhúng ${p.id}`, title: l.title, route: 'embedded', params: { tab: 'roadmap', phaseId: p.id, lessonId: l.id } });
          }
        });
      });
      embData.softwareList.forEach((sw) => {
        if (sw.name.toLowerCase().includes(q) || sw.use.toLowerCase().includes(q)) {
          results.push({ type: 'Phần mềm Nhúng', title: `${sw.name} — ${sw.group}`, route: 'embedded', params: { tab: 'software' } });
        }
      });
      embData.projects.forEach((pr) => {
        if (pr.title.toLowerCase().includes(q) || pr.tools.toLowerCase().includes(q)) {
          results.push({ type: 'Đồ án Nhúng', title: pr.title, route: 'embedded', params: { tab: 'projects' } });
        }
      });
    }
    (window.LexiApp.EMBEDDED_CODING_LABS || []).forEach((lb) => {
      if (lb.title.toLowerCase().includes(q) || lb.problem.toLowerCase().includes(q) || lb.stage.toLowerCase().includes(q)) {
        results.push({ type: `Lab ${lb.stage}`, title: lb.title, route: 'embedded', params: { tab: 'labs', labId: lb.id } });
      }
    });
    (window.LexiApp.EMBEDDED_OFFICIAL_DOCS || []).forEach((doc) => {
      if (`${doc.code} ${doc.title} ${doc.vendor} ${doc.mapTo || ''} ${doc.focus || ''}`.toLowerCase().includes(q)) {
        results.push({ type: `Tài liệu ${doc.vendor}`, title: `${doc.code}: ${doc.title}`, route: 'embedded', params: { tab: 'roadmap', sub: 'resources' } });
      }
    });
    const ivKit = window.LexiApp.EMBEDDED_INTERVIEW_KIT;
    if (ivKit) {
      (ivKit.handbooks || []).forEach((hb) => {
        if (hb.title.toLowerCase().includes(q) || hb.summary.toLowerCase().includes(q) || hb.badge.toLowerCase().includes(q)) {
          results.push({ type: 'Sổ tay Lý thuyết', title: hb.title, route: 'embedded', params: { tab: 'roadmap', sub: 'handbooks' } });
        }
      });
      (ivKit.questions || []).forEach((iq) => {
        if (iq.q.toLowerCase().includes(q) || iq.answer.toLowerCase().includes(q) || iq.cat.toLowerCase().includes(q)) {
          results.push({ type: `Phỏng vấn (${iq.level})`, title: iq.q, route: 'embedded', params: { tab: 'interview', search: q } });
        }
      });
    }
    const pcbAcad = window.LexiApp.EMBEDDED_PCB_ACADEMY;
    if (pcbAcad && Array.isArray(pcbAcad.levels)) {
      if ('stackup 2 layer 4 layer 6 layer 8 layer 2 lớp 4 lớp 6 lớp 8 lớp stripline return via rick hartley'.includes(q)) {
        results.push({ type: 'PCB Stackup', title: 'Toàn tập PCB 2 · 4 · 6 · 8 Lớp & Phân bố Liên tầng', route: 'embedded', params: { tab: 'pcb', sub: 'stackup' } });
      }
      if ('capstone đồ án gateway jlc04161h bom esp32 stm32 4 lớp'.includes(q)) {
        results.push({ type: 'Đồ án PCB A→Z', title: 'Đồ án Mạch 4 Lớp STM32 + ESP32-C3 + Buck + RS-485', route: 'embedded', params: { tab: 'pcb', sub: 'capstone' } });
      }
      pcbAcad.levels.forEach((lv) => {
        const hay = `${lv.title} ${lv.badge} ${lv.whyText} ${(lv.rules || []).join(' ')} ${(lv.edaNotes || []).join(' ')}`.toLowerCase();
        if (hay.includes(q) || 'pcb easyeda altium kicad cadence allegro orcad stackup gerber drc emi emc footprint kelvin rf antenna'.includes(q)) {
          results.push({ type: 'Thiết kế PCB', title: `Cấp ${lv.num}: ${lv.title}`, route: 'embedded', params: { tab: 'pcb', sub: 'levels' } });
        }
      });
    }

    const dualBridge = window.LexiApp.DUAL_TRACK_BRIDGE;
    if (dualBridge && Array.isArray(dualBridge.datasheetReadingLabs)) {
      dualBridge.datasheetReadingLabs.forEach((ds) => {
        if (`${ds.title} ${ds.source} ${ds.excerpt}`.toLowerCase().includes(q)) {
          results.push({ type: 'Đọc Datasheet', title: ds.title, route: 'skills', params: { tab: 'engineering' } });
        }
      });
    }

    if ('ielts 8.0 rubric band descriptor shadowing connected speech nối âm chunks collocation'.includes(q)) {
      results.push({ type: 'IELTS 8.0 Lab', title: 'Rubric Band 8.0+ · 12 Bài nâng Band · 10 Shadowing', route: 'skills', params: { tab: 'ielts8' } });
    }

    (window.LexiApp.GRAMMAR_LIBRARY || []).forEach((g) => {
      if (g.title.toLowerCase().includes(q) || g.viTitle.toLowerCase().includes(q) || g.explanation.toLowerCase().includes(q)) {
        results.push({ type: 'Ngữ pháp', title: `${g.num}. ${g.title} — ${g.viTitle}`, route: 'grammar', params: { topicId: g.id } });
      }
    });

    const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
    stages.forEach((s) => {
      s.chapters.forEach((ch) => {
        if (ch.title.toLowerCase().includes(q) || ch.code.toLowerCase().includes(q)) {
          results.push({ type: s.code, title: `${ch.code}: ${ch.title}`, route: 'roadmap', params: { chapterId: ch.id, tab: 'grammar' } });
        }
      });
    });

    const vocab = window.LexiApp.store.getAllVocab();
    let vHits = 0;
    for (const w of vocab) {
      if (vHits >= 6) break;
      if ((w.word || '').toLowerCase().includes(q) || (w.meaning || '').toLowerCase().includes(q)) {
        results.push({ type: 'Từ vựng', title: `${w.word} (${w.pos}) — ${w.meaning}`, route: 'daily-vocab', params: { tab: 'bank', search: w.word } });
        vHits += 1;
      }
    }

    if ('ielts listening reading writing speaking mock exam toeic thi thử'.includes(q)) {
      results.push({ type: 'Đề thi', title: 'Trung tâm Thi thử IELTS Academic & TOEIC', route: 'tests', params: {} });
    }
    if ('flashcard thẻ từ nghe chép chính tả radio nhạc'.includes(q)) {
      results.push({type:'Luyện mỗi ngày',title:'Flashcard, radio và chép chính tả',route:'club',params:{}});
    }
    return results.slice(0, 12);
  }

  function openNotifications() {
    const store = window.LexiApp.store;
    const unresolved = store.getUnresolvedMistakesCount();
    const dueCount = store.getDueSrsWords().length;
    const drafts = store.listExamProgress ? store.listExamProgress() : [];
    const streak = store.getState().streak.count || 0;
    const items = [];
    if (unresolved > 0) items.push({ icon: '⚠', text: `Bạn có <strong>${unresolved}</strong> câu sai chưa khắc phục trong Sổ tay lỗi sai.`, route: 'mistakes', btn: 'Ôn ngay' });
    if (dueCount > 0) items.push({ icon: '🗂', text: `Có <strong>${dueCount}</strong> từ vựng SRS đến hạn ôn hôm nay.`, route: 'daily-vocab', params: { tab: 'srs' }, btn: 'Ôn SRS' });
    if (drafts.length > 0) items.push({ icon: '⏱', text: `Bạn có <strong>${drafts.length}</strong> bài thi đang làm dở chưa nộp.`, route: 'tests', btn: 'Tiếp tục' });
    items.push({ icon: '🔥', text: `Chuỗi học tập hiện tại: <strong>${streak} ngày liên tiếp</strong>. Học tối thiểu 10 phút mỗi ngày để giữ phong độ!`, route: 'dashboard', btn: 'Xem' });

    const html = `
      <div class="flex-col gap-3">
        ${items.map((it, idx) => `
          <div class="checklist-item">
            <div class="flex items-center gap-3">
              <span style="font-size:1.2rem;">${it.icon}</span>
              <span class="text-sm">${it.text}</span>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-notif-idx="${idx}">${it.btn}</button>
          </div>
        `).join('')}
      </div>
    `;
    openModal('Thông báo học tập hôm nay', html);
    document.querySelectorAll('[data-notif-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        const it = items[Number(b.getAttribute('data-notif-idx'))];
        closeModal();
        navigate(it.route, it.params || {});
      });
    });
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('menu-toggle-btn');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }

  function openMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('menu-toggle-btn');
    if (sidebar) sidebar.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function navigate(route, params) {
    const safeRoute = ROUTE_TITLES[route] ? route : 'dashboard';
    const navParams = params || {};
    currentRoute = safeRoute;

    if (safeRoute === 'embedded') {
      currentEmbeddedTab = navParams.tab || 'roadmap';
      if (currentEmbeddedTab === 'pcb') {
        currentPcbSub = navParams.sub || 'levels';
        setWorkspace('pcb', { navigateIfNeeded: false });
      } else {
        if (currentEmbeddedTab === 'roadmap') currentRmSub = navParams.sub || 'lessons';
        if (!(currentWorkspace === 'pcb' && (currentEmbeddedTab === 'quiz' || currentEmbeddedTab === 'interview'))) {
          setWorkspace('embedded', { navigateIfNeeded: false });
        }
      }
    } else if (ENGLISH_ROUTES.has(safeRoute)) {
      setWorkspace('english', { navigateIfNeeded: false });
    }

    if (window.LexiApp.components && window.LexiApp.components.quizEngine) {
      window.LexiApp.components.quizEngine.cleanup();
    }
    ['dashboard', 'skills', 'media', 'club', 'daily-vocab', 'roadmap', 'tests', 'embedded'].forEach((v) => {
      if (window.LexiApp.views && window.LexiApp.views[v] && window.LexiApp.views[v].cleanup) {
        window.LexiApp.views[v].cleanup();
      }
    });
    if (window.LexiApp.speech && window.LexiApp.speech.stop) window.LexiApp.speech.stop();

    document.querySelectorAll('#sidebar-nav .nav-item, #mobile-bottom-nav .mbn-item').forEach((btn) => {
      const r = btn.getAttribute('data-route');
      const embSub = btn.getAttribute('data-emb-sub');
      const pcbSub = btn.getAttribute('data-pcb-sub');
      const rmSub = btn.getAttribute('data-rm-sub');
      if (safeRoute === 'embedded') {
        if (pcbSub) {
          btn.classList.toggle('active', r === 'embedded' && currentEmbeddedTab === 'pcb' && pcbSub === currentPcbSub);
        } else if (rmSub) {
          btn.classList.toggle('active', r === 'embedded' && currentEmbeddedTab === 'roadmap' && rmSub === currentRmSub);
        } else {
          btn.classList.toggle('active', r === 'embedded' && embSub === currentEmbeddedTab && !(currentEmbeddedTab === 'roadmap' && currentRmSub === 'resources'));
        }
      } else {
        btn.classList.toggle('active', r === safeRoute);
      }
    });

    const titleEl = document.getElementById('topbar-title');
    if (titleEl) {
      titleEl.textContent = (safeRoute === 'embedded' && currentEmbeddedTab === 'pcb')
        ? 'Học viện Thiết kế Mạch PCB (2 · 4 · 6 · 8 Lớp)'
        : ROUTE_TITLES[safeRoute];
    }

    const mainEl = document.getElementById('main-content');
    const view = window.LexiApp.views && window.LexiApp.views[safeRoute];
    if (mainEl && view && typeof view.render === 'function') {
      mainEl.classList.remove('sma-view-enter');
      void mainEl.offsetWidth;
      mainEl.classList.add('sma-view-enter');
      view.render(mainEl, navParams);
    }

    const sr = document.getElementById('global-search-results');
    if (sr) sr.classList.remove('open');

    closeMobileSidebar();
    syncChrome();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncAuthChrome(cloudSnap) {
    const btn = document.getElementById('auth-topbar-btn');
    const footerDot = document.getElementById('sidebar-sync-dot');
    const footerText = document.getElementById('sidebar-sync-text');
    const user = cloudSnap && cloudSnap.user;
    const status = (cloudSnap && cloudSnap.syncStatus) || 'offline';

    if (btn) {
      if (user) {
        const initial = (user.displayName || 'H').trim().charAt(0).toUpperCase();
        const lv = cloudSnap.stats && cloudSnap.stats.level ? ` · Lv.${cloudSnap.stats.level}` : '';
        btn.classList.remove('guest');
        btn.innerHTML = `
          <span class="auth-avatar-circle" style="background:${esc(user.avatarColor || '#4f46e5')};">
            ${user.photoURL ? `<img src="${esc(user.photoURL)}" alt="" />` : esc(initial)}
          </span>
          <span class="auth-topbar-name">${esc(user.displayName)}${esc(lv)}</span>
          <span class="sync-dot ${esc(status)}" title="${status === 'synced' ? 'Đã đồng bộ' : status === 'syncing' ? 'Đang đồng bộ' : 'Cục bộ'}"></span>
        `;
      } else {
        btn.classList.add('guest');
        btn.innerHTML = `<span>🔐 Đăng nhập</span>`;
      }
    }

    if (footerDot) {
      footerDot.className = `sync-dot ${user ? status : 'offline'}`;
    }
    if (footerText) {
      if (!user) footerText.textContent = 'Đăng nhập để đồng bộ & BXH';
      else if (status === 'syncing') footerText.textContent = 'Đang đồng bộ tiến độ...';
      else if (status === 'synced') footerText.textContent = 'Đã đồng bộ tài khoản';
      else footerText.textContent = 'Đang lưu cục bộ (Offline)';
    }
  }

  window.LexiApp.ui = {
    toast, openModal, closeModal, applyTheme, syncChrome, setWorkspace, setEmbeddedActiveTab, setFocusMode,
    openAuth: (m) => window.LexiApp.authUI && window.LexiApp.authUI.open(m)
  };
  window.LexiApp.navigate = navigate;

  function init() {
    const store = window.LexiApp.store;
    applyTheme(store.getProfile().theme);
    if (window.LexiApp.fx && store.getProfile().themePreset) {
      window.LexiApp.fx.applyThemePreset(store.getProfile().themePreset, false);
    }
    try {
      const savedWs = localStorage.getItem('lexipath_workspace_v1');
      setWorkspace(savedWs === 'pcb' ? 'pcb' : (savedWs === 'embedded' ? 'embedded' : 'english'), { navigateIfNeeded: false });
      const savedFocus = localStorage.getItem('lexipath_focus_mode_v1');
      if (savedFocus === '1') setFocusMode(true);
    } catch (e) {
      setWorkspace('english', { navigateIfNeeded: false });
    }
    store.ensureDailyPack();
    store.subscribe(syncChrome);

    if (window.LexiApp.cloud && window.LexiApp.cloud.subscribe) {
      let prevUid = null;
      window.LexiApp.cloud.subscribe((snap) => {
        syncAuthChrome(snap);
        const uid = snap && snap.user ? snap.user.uid : null;
        if (uid !== prevUid) {
          prevUid = uid;
          if (currentRoute === 'leaderboard' || currentRoute === 'dashboard') {
            navigate(currentRoute);
          }
        }
      });
    }

    document.querySelectorAll('[data-ws]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setWorkspace(btn.getAttribute('data-ws'), { navigateIfNeeded: true });
      });
    });

    const focusBtn = document.getElementById('focus-mode-btn');
    if (focusBtn) {
      focusBtn.addEventListener('click', () => {
        const next = !document.documentElement.classList.contains('focus-reading-mode');
        setFocusMode(next);
        toast(next ? 'Đã bật Chế độ Đọc tập trung (74ch)' : 'Đã tắt Chế độ Đọc tập trung');
      });
    }

    const themeStudioBtn = document.getElementById('theme-studio-btn');
    if (themeStudioBtn) {
      themeStudioBtn.addEventListener('click', () => {
        if (window.LexiApp.fx) window.LexiApp.fx.openThemePicker();
      });
    }

    const authTopbarBtn = document.getElementById('auth-topbar-btn');
    if (authTopbarBtn) {
      authTopbarBtn.addEventListener('click', () => {
        if (window.LexiApp.authUI) window.LexiApp.authUI.open('login');
      });
    }

    document.querySelectorAll('#sidebar-nav .nav-item, #mobile-bottom-nav .mbn-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const route = btn.getAttribute('data-route');
        const embSub = btn.getAttribute('data-emb-sub');
        const pcbSub = btn.getAttribute('data-pcb-sub');
        const rmSub = btn.getAttribute('data-rm-sub');
        const params = {};
        if (embSub) params.tab = embSub;
        if (pcbSub) params.sub = pcbSub;
        else if (rmSub) params.sub = rmSub;
        navigate(route, params);
      });
    });

    document.getElementById('menu-toggle-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('sidebar-close-btn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);
    document.getElementById('notif-btn').addEventListener('click', openNotifications);

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      const next = store.getProfile().theme === 'dark' ? 'light' : 'dark';
      store.updateProfile({ theme: next });
      applyTheme(next);
    });

    // Global Search
    const searchInput = document.getElementById('global-search-input');
    const searchRes = document.getElementById('global-search-results');
    if (searchInput && searchRes) {
      let lastHits = [];
      const renderSearch = () => {
        lastHits = buildSearchResults(searchInput.value);
        if (!searchInput.value.trim()) { searchRes.classList.remove('open'); return; }
        searchRes.innerHTML = lastHits.length
          ? lastHits.map((h, i) => `
              <button type="button" class="gs-item" data-gs-idx="${i}">
                <span class="badge badge-blue">${esc(h.type)}</span>
                <span class="gs-title">${esc(h.title)}</span>
              </button>
            `).join('')
          : `<div class="gs-empty">Không tìm thấy kết quả cho "${esc(searchInput.value)}"</div>`;
        searchRes.classList.add('open');
        searchRes.querySelectorAll('[data-gs-idx]').forEach((b) => {
          b.addEventListener('click', () => {
            const hit = lastHits[Number(b.getAttribute('data-gs-idx'))];
            searchInput.value = '';
            searchRes.classList.remove('open');
            navigate(hit.route, hit.params);
          });
        });
      };
      searchInput.addEventListener('input', renderSearch);
      searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) renderSearch(); });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.global-search-wrap')) searchRes.classList.remove('open');
      });
    }

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (searchInput) searchInput.focus();
      }
      if (e.key === 'Escape') {
        closeModal();
        closeMobileSidebar();
        if (searchRes) searchRes.classList.remove('open');
      }
    });
    let lastWasWide = window.innerWidth > 900;
    window.addEventListener('resize', () => {
      const isWide = window.innerWidth > 900;
      if (isWide !== lastWasWide) {
        closeMobileSidebar();
        lastWasWide = isWide;
      }
    });

    // Track real study minutes while tab is active
    setInterval(() => {
      if (document.visibilityState === 'visible') {
        store.logStudyMinute();
      }
    }, 60000);

    navigate('dashboard');

    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
