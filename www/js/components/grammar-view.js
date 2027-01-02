window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

// MODULE 03 — GRAMMAR MASTER (14 Categories + IELTS 8.0 Deep Enrich + Connected Speech + 120 C1/C2 Chunks + Drills)
(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function fmtRich(str) {
    return esc(str)
      .replace(/`([^`]+)`/g, '<code style="font-family:var(--font-mono);font-size:0.86em;background:var(--bg-surface-muted);padding:0.08rem 0.32rem;border-radius:4px;">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }

  function render(container, params) {
    const store = window.LexiApp.store;
    const library = window.LexiApp.GRAMMAR_LIBRARY || [];
    const cheatsheet = window.LexiApp.GRAMMAR_CHEATSHEET || [];
    const drills = window.LexiApp.GRAMMAR_DRILLS || { errorCorrection: [], sentenceTransform: [] };
    const pack = window.LexiApp.ENGLISH_MASTERY_PACK || {};
    const grammarEnrich = pack.grammarDeepEnrich || {};
    const speechUnits = pack.connectedSpeechUnits || [];
    const chunksBank = pack.chunksBank || [];

    const validTabs = ['library', 'speech', 'chunks', 'cheatsheet', 'errors', 'transform'];
    let activeTab = (params && validTabs.includes(params.tab)) ? params.tab : 'library';
    let search = '';
    let onlyFav = false;
    let chunkCat = 'ALL';
    let selectedTopicId = (params && params.topicId) || null;
    let topicSubTab = 'theory'; // 'theory' | 'ielts8' | 'examples' | 'compare' | 'quiz' | 'all'

    function paintTopicDetail(topic) {
      window.LexiApp.components.quizEngine.cleanup();
      const favs = store.getState().grammarFavorites || {};
      const isFav = Boolean(favs[topic.id]);
      const enrich = grammarEnrich[topic.id] || null;
      if (topicSubTab === 'compare' && !topic.comparisonTable) topicSubTab = 'theory';
      if (topicSubTab === 'ielts8' && !enrich) topicSubTab = 'theory';
      const showTheory = topicSubTab === 'theory' || topicSubTab === 'all';
      const showIelts8 = (topicSubTab === 'ielts8' || topicSubTab === 'all') && Boolean(enrich);
      const showExamples = topicSubTab === 'examples' || topicSubTab === 'all';
      const showCompare = (topicSubTab === 'compare' || topicSubTab === 'all') && Boolean(topic.comparisonTable);
      const showQuiz = topicSubTab === 'quiz' || topicSubTab === 'all';

      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="flex items-start justify-between flex-wrap gap-3">
            <div>
              <button type="button" class="btn btn-sm btn-ghost mb-2" id="gm-back-list">← Quay lại 14 Chuyên đề</button>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge badge-blue">Chuyên đề ${topic.num} / 14</span>
                <span class="badge badge-cyan">${esc(topic.cefr)}</span>
                ${enrich ? '<span class="badge badge-amber">🏆 Có mục Nâng Band IELTS 8.0+</span>' : ''}
              </div>
              <h2 class="section-heading mt-2">${esc(topic.title)} — ${esc(topic.viTitle)}</h2>
            </div>
            <div class="flex gap-2">
              <button type="button" class="btn btn-sm ${isFav ? 'btn-amber' : ''}" id="gm-fav-toggle">${isFav ? '★ Đã lưu yêu thích' : '☆ Đánh dấu yêu thích'}</button>
              <button type="button" class="btn btn-sm btn-primary" id="gm-start-quiz">Luyện bài tập (${topic.exercises.length} câu)</button>
            </div>
          </div>

          <div class="tabs sub-tabs" role="tablist" aria-label="Mục con chuyên đề ngữ pháp">
            <button type="button" role="tab" class="tab-btn ${topicSubTab === 'theory' ? 'active' : ''}" data-gm-sub="theory">📖 Lý thuyết &amp; Công thức</button>
            ${enrich ? `<button type="button" role="tab" class="tab-btn ${topicSubTab === 'ielts8' ? 'active' : ''}" data-gm-sub="ielts8">🏆 Nâng Band IELTS 8.0 &amp; Bẫy Việt-hóa</button>` : ''}
            <button type="button" role="tab" class="tab-btn ${topicSubTab === 'examples' ? 'active' : ''}" data-gm-sub="examples">💬 Ví dụ &amp; Lỗi thường gặp</button>
            ${topic.comparisonTable ? `<button type="button" role="tab" class="tab-btn ${topicSubTab === 'compare' ? 'active' : ''}" data-gm-sub="compare">⚖ Bảng so sánh</button>` : ''}
            <button type="button" role="tab" class="tab-btn ${topicSubTab === 'quiz' ? 'active' : ''}" data-gm-sub="quiz">✏ Luyện bài tập (${topic.exercises.length} câu)</button>
            <button type="button" role="tab" class="tab-btn ${topicSubTab === 'all' ? 'active' : ''}" data-gm-sub="all">📑 Xem tất cả</button>
          </div>

          ${showTheory ? `
            <section class="card flex-col gap-3">
              <h3 class="card-title">Giải thích chi tiết</h3>
              <p class="text-sm focus-prose">${esc(topic.explanation)}</p>
              <h4>Cách chọn cấu trúc</h4>
              <p class="focus-prose">${esc(topic.guide.reason)}</p>
              <div class="example-row"><strong>${esc(topic.guide.en)}</strong><p>${esc(topic.guide.vi)}</p></div>
              <details class="self-check"><summary>Tự kiểm tra · ${esc(topic.guide.task)}</summary>
                <strong>${esc(topic.guide.key)}</strong><p>${esc(topic.guide.why)}</p>
              </details>
              <div class="flex-col gap-2 mt-1">
                <div class="font-semibold text-sm">Công thức cấu trúc cốt lõi:</div>
                ${topic.formulas.map((f) => `<div class="formula-box">${esc(f)}</div>`).join('')}
              </div>
              <div class="flex-col gap-1 mt-1">
                <div class="font-semibold text-sm">Cách sử dụng &amp; Ghi chú IELTS:</div>
                <ul style="margin:0; padding-left:1.25rem;" class="text-sm text-muted">
                  ${topic.usages.map((u) => `<li>${esc(u)}</li>`).join('')}
                </ul>
              </div>
            </section>
          ` : ''}

          ${showIelts8 ? `
            <section class="card card-accent flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title">🏆 Chiến lược Nâng Band IELTS 8.0+ &amp; Ứng dụng Kỹ thuật</h3>
                <span class="badge badge-blue">Nguồn: ${esc(enrich.source)}</span>
              </div>
              <div class="pcb-why-box focus-prose">
                <strong>Tư duy Giám khảo Band 8.0:</strong> ${fmtRich(enrich.mindset)}
              </div>
              <div class="card card-danger flex-col gap-2" style="padding:0.9rem;">
                <h4 class="card-title text-error" style="font-size:0.94rem; margin:0;">⚠ 3 Bẫy Việt-hóa phổ biến kéo tụt Band GRA</h4>
                <ul style="margin:0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.45rem;" class="text-sm">
                  ${(enrich.vnTraps || []).map((tr) => `<li>${fmtRich(tr)}</li>`).join('')}
                </ul>
              </div>
              <div class="grid-2">
                <div class="card flex-col gap-2" style="padding:0.9rem;">
                  <div class="badge badge-blue" style="align-self:flex-start;">🇬🇧 Câu mẫu Học thuật IELTS 8.0+</div>
                  ${(enrich.ielts8Examples || []).map((ex) => `
                    <div class="example-row flex items-start justify-between gap-2">
                      <div class="text-sm">${fmtRich(ex)}</div>
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak-text="${esc(ex.replace(/[*`]/g, ''))}" title="Nghe đọc mẫu">🔊</button>
                    </div>
                  `).join('')}
                </div>
                <div class="card flex-col gap-2" style="padding:0.9rem;">
                  <div class="badge badge-cyan" style="align-self:flex-start;">⚡ Ứng dụng Viết Báo cáo Nhúng &amp; PCB</div>
                  ${(enrich.techExamples || []).map((ex) => `
                    <div class="example-row flex items-start justify-between gap-2">
                      <div class="text-sm">${fmtRich(ex)}</div>
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak-text="${esc(ex.replace(/[*`]/g, ''))}" title="Nghe đọc mẫu">🔊</button>
                    </div>
                  `).join('')}
                </div>
              </div>
            </section>
          ` : ''}

          ${showExamples ? `
            <div class="grid-2">
              <section class="card flex-col gap-2">
                <h3 class="card-title">Ví dụ minh họa (Anh – Việt)</h3>
                ${topic.examples.map((ex) => `
                  <div class="example-row">
                    <div class="example-en">${esc(ex.en)}</div>
                    <div class="example-vi">${esc(ex.vi)}</div>
                  </div>
                `).join('')}
              </section>

              <section class="card card-danger flex-col gap-2">
                <h3 class="card-title text-error">Lỗi thường gặp cần tránh</h3>
                ${topic.commonMistakes.map((m) => `
                  <div class="feedback-block wrong-box text-sm">
                    <div><strong class="text-error">✕ Sai:</strong> ${esc(m.wrong)}</div>
                    <div><strong class="text-success">✓ Đúng:</strong> ${esc(m.right)}</div>
                    <div class="text-xs text-muted mt-1">${esc(m.why)}</div>
                  </div>
                `).join('')}
              </section>
            </div>
          ` : ''}

          ${showCompare ? `
            <section class="card flex-col gap-3">
              <h3 class="card-title">Bảng so sánh cấu trúc dễ nhầm</h3>
              <div class="table-wrap">
                <table>
                  <thead><tr>${topic.comparisonTable.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>${topic.comparisonTable.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>
            </section>
          ` : ''}

          ${showQuiz ? `<div id="gm-quiz-mount"></div>` : ''}
        </div>
      `;

      const mountTopicQuiz = () => {
        const mountEl = container.querySelector('#gm-quiz-mount');
        if (!mountEl) return;
        window.LexiApp.components.quizEngine.mount(mountEl, {
          title: `Bài tập: ${topic.title}`,
          subtitle: 'Làm sai sẽ tự động lưu vào Sổ tay lỗi sai kèm giải thích chi tiết.',
          questions: topic.exercises,
          sourceLabel: `Ngữ pháp · ${topic.title}`,
          passScore: 75,
          onExit: () => { topicSubTab = 'theory'; paintTopicDetail(topic); }
        });
      };

      if (topicSubTab === 'quiz') mountTopicQuiz();

      container.querySelectorAll('[data-gm-sub]').forEach((b) => b.addEventListener('click', () => {
        topicSubTab = b.getAttribute('data-gm-sub');
        paintTopicDetail(topic);
      }));
      container.querySelectorAll('[data-speak-text]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.speech) window.LexiApp.speech.speak(b.getAttribute('data-speak-text'));
      }));
      container.querySelector('#gm-back-list').addEventListener('click', () => { selectedTopicId = null; paint(); });
      container.querySelector('#gm-fav-toggle').addEventListener('click', () => {
        const added = store.toggleGrammarFavorite(topic.id);
        window.LexiApp.ui.toast(added ? 'Đã thêm vào Ngữ pháp yêu thích!' : 'Đã bỏ yêu thích.', added ? 'success' : '');
        paintTopicDetail(topic);
      });
      container.querySelector('#gm-start-quiz').addEventListener('click', () => {
        topicSubTab = 'quiz';
        paintTopicDetail(topic);
      });
    }

    function paint() {
      window.LexiApp.components.quizEngine.cleanup();
      if (selectedTopicId) {
        const t = library.find((item) => item.id === selectedTopicId);
        if (t) { paintTopicDetail(t); return; }
        selectedTopicId = null;
      }

      const favs = store.getState().grammarFavorites || {};
      const q = search.trim().toLowerCase();
      let body = '';

      if (activeTab === 'library') {
        const filtered = library.filter((g) => {
          if (onlyFav && !favs[g.id]) return false;
          if (!q) return true;
          return g.title.toLowerCase().includes(q) || g.viTitle.toLowerCase().includes(q) || g.explanation.toLowerCase().includes(q) || g.cefr.toLowerCase().includes(q);
        });
        body = `
          <div class="filter-bar mb-4">
            <input type="search" id="gm-search" class="input" placeholder="Tìm chuyên đề (tenses, passive, conditional, hedging...)" value="${esc(search)}" />
            <button type="button" class="btn btn-sm ${onlyFav ? 'btn-amber' : ''}" id="gm-only-fav">★ Yêu thích (${Object.keys(favs).length})</button>
          </div>
          ${filtered.length === 0 ? `<div class="empty-state"><p class="text-muted">Không có chuyên đề nào khớp bộ lọc.</p></div>` : `
            <div class="grid-2">
              ${filtered.map((g) => `
                <article class="card flex-col justify-between gap-3">
                  <div>
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <div class="flex items-center gap-2">
                        <span class="stage-index">#${g.num}</span>
                        <span class="badge badge-cyan">${esc(g.cefr)}</span>
                        ${grammarEnrich[g.id] ? '<span class="badge badge-amber">IELTS 8.0+</span>' : ''}
                      </div>
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-gm-fav="${esc(g.id)}" aria-label="Đánh dấu yêu thích">${favs[g.id] ? '★' : '☆'}</button>
                    </div>
                    <h3 class="card-title mt-2">${esc(g.title)}</h3>
                    <div class="text-sm font-semibold" style="color:var(--accent-primary);">${esc(g.viTitle)}</div>
                    <p class="text-sm text-muted mt-1">${esc(g.explanation)}</p>
                  </div>
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <span class="text-xs text-tertiary">${g.exercises.length} bài tập · Bẫy Việt-hóa &amp; Tech EN</span>
                    <button type="button" class="btn btn-sm btn-primary" data-gm-open="${esc(g.id)}">Học bài →</button>
                  </div>
                </article>
              `).join('')}
            </div>
          `}
        `;
      } else if (activeTab === 'speech') {
        body = `
          <div class="flex-col gap-4">
            <div class="card card-accent">
              <h3 class="card-title">🔊 Phát âm &amp; Nối âm Chuẩn IELTS Band 8.0 (Connected Speech)</h3>
              <p class="text-sm text-muted" style="margin:0.25rem 0 0;">Tham chiếu <strong>Cambridge English Pronunciation in Use</strong> (Mark Hancock &amp; Martin Hewings). Bấm nghe chậm 0.75× để tách âm rồi nghe 1.0× để nhại theo nhịp nối tự nhiên!</p>
            </div>
            <div class="flex-col gap-3">
              ${speechUnits.map((u) => `
                <article class="card flex-col gap-3">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <h3 class="card-title">${fmtRich(u.title)}</h3>
                    <span class="badge badge-blue">${esc(u.cefr)}</span>
                  </div>
                  <p class="text-sm focus-prose" style="margin:0;">${fmtRich(u.rule)}</p>
                  <div class="flex-col gap-2">
                    ${(u.pairs || []).map((p) => `
                      <div class="example-row flex items-center justify-between flex-wrap gap-2">
                        <div>
                          <div class="font-semibold text-sm">${esc(p.slow)} <span class="text-muted">→</span> <span style="color:var(--accent-primary);font-family:var(--font-mono);">${esc(p.natural)}</span></div>
                          <div class="text-xs text-muted">${esc(p.vi)}</div>
                        </div>
                        <div class="flex gap-1">
                          <button type="button" class="btn btn-sm btn-ghost" data-speak-slow="${esc(p.slow)}">🐢 0.75×</button>
                          <button type="button" class="btn btn-sm btn-primary" data-speak-fast="${esc(p.slow)}">🔊 1.0×</button>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                  <div class="pcb-why-box text-xs">${fmtRich(u.tip)}</div>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      } else if (activeTab === 'chunks') {
        const cats = ['ALL', ...Array.from(new Set(chunksBank.map((c) => c.cat)))];
        const filteredChunks = chunksBank.filter((c) => {
          if (chunkCat !== 'ALL' && c.cat !== chunkCat) return false;
          if (!q) return true;
          return `${c.chunk} ${c.meaning} ${c.ex} ${c.cat}`.toLowerCase().includes(q);
        });
        body = `
          <div class="flex-col gap-4">
            <div class="card card-accent">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="card-title">🧩 Kho ${chunksBank.length} Phrasal Verbs &amp; Collocations C1/C2</h3>
                  <p class="text-xs text-muted" style="margin:0.2rem 0 0;">Nguồn: Oxford 5000 &amp; Cambridge Collocations in Use — chia rõ IELTS Writing, Speaking Band 8, TOEIC &amp; Debugging.</p>
                </div>
                <span class="badge badge-blue">${filteredChunks.length} cụm đang hiện</span>
              </div>
              <div class="flex gap-1 flex-wrap mt-3">
                ${cats.map((ct) => `<button type="button" class="reader-tab-btn ${chunkCat === ct ? 'active' : ''}" data-chunk-cat="${esc(ct)}">${ct === 'ALL' ? `Tất cả (${chunksBank.length})` : esc(ct)}</button>`).join('')}
              </div>
              <div class="mt-3">
                <input type="search" id="gm-search" class="input" placeholder="Tìm collocation, phrasal verb hoặc nghĩa tiếng Việt..." value="${esc(search)}" />
              </div>
            </div>
            <div class="grid-2">
              ${filteredChunks.map((c) => `
                <article class="card flex-col gap-2" style="padding:0.9rem;">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 flex-wrap">
                      <strong style="color:var(--accent-primary);font-size:0.96rem;">${esc(c.chunk)}</strong>
                      <span class="badge badge-cyan">${esc(c.level)}</span>
                    </div>
                    <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak-fast="${esc(c.ex)}" title="Nghe câu ví dụ">🔊</button>
                  </div>
                  <div class="text-sm font-medium">${esc(c.meaning)}</div>
                  <div class="text-xs text-muted" style="font-style:italic;">"${esc(c.ex)}"</div>
                  <div class="text-xs text-tertiary">${esc(c.cat)}</div>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      } else if (activeTab === 'cheatsheet') {
        const filteredCs = cheatsheet.filter((c) => !q || c.title.toLowerCase().includes(q) || c.formula.toLowerCase().includes(q) || c.rule.toLowerCase().includes(q));
        body = `
          <div class="filter-bar mb-4">
            <input type="search" id="gm-search" class="input" placeholder="Tìm nhanh công thức..." value="${esc(search)}" />
          </div>
          <div class="cheatsheet-grid">
            ${filteredCs.map((c) => `
              <article class="card flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="card-title" style="font-size:0.98rem;">${esc(c.title)}</h3>
                  <span class="stage-index">Phase ${c.stageId + 1}</span>
                </div>
                <div class="formula-box">${esc(c.formula)}</div>
                <p class="text-sm text-muted">${esc(c.rule)}</p>
                <div class="example-row text-sm"><div class="example-en">${esc(c.example)}</div></div>
                <div class="text-xs text-error"><strong>⚠ ${esc(c.trap)}</strong></div>
              </article>
            `).join('')}
          </div>
        `;
      } else {
        const isErr = activeTab === 'errors';
        const list = isErr ? (drills.errorCorrection || []) : (drills.sentenceTransform || []);
        body = `<div id="gm-drill-mount"></div>`;
        setTimeout(() => {
          const el = container.querySelector('#gm-drill-mount');
          if (!el) return;
          window.LexiApp.components.quizEngine.mount(el, {
            title: isErr ? 'Luyện Tìm & Sửa lỗi sai Ngữ pháp' : 'Viết lại câu học thuật',
            subtitle: 'Mọi câu làm sai tự động lưu vào Sổ tay lỗi sai kèm giải thích chi tiết.',
            questions: list,
            sourceLabel: isErr ? 'Ngữ pháp · Tìm lỗi sai' : 'Ngữ pháp · Viết lại câu',
            passScore: 70
          });
        }, 0);
      }

      container.innerHTML = `
        <div class="flex-col gap-5">
          <div>
            <h2 class="section-heading">Ngữ pháp · Nối âm Band 8.0 · 120 Chunks C1/C2</h2>
            <p class="section-subtitle">Chuẩn học thuật Cambridge (Murphy &amp; Hewings) &amp; Oxford 5000 — phân tách tab gọn gàng dễ tra cứu.</p>
          </div>
          <div class="tabs" role="tablist">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'library' ? 'active' : ''}" data-gm-tab="library">📘 14 Chuyên đề chính</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'speech' ? 'active' : ''}" data-gm-tab="speech">🔊 Nối âm Band 8.0 (${speechUnits.length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'chunks' ? 'active' : ''}" data-gm-tab="chunks">🧩 ${chunksBank.length} Chunks C1/C2</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'cheatsheet' ? 'active' : ''}" data-gm-tab="cheatsheet">⚡ Tra nhanh (${cheatsheet.length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'errors' ? 'active' : ''}" data-gm-tab="errors">✏ Sửa lỗi (${(drills.errorCorrection || []).length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'transform' ? 'active' : ''}" data-gm-tab="transform">🔄 Viết lại câu (${(drills.sentenceTransform || []).length})</button>
          </div>
          <div>${body}</div>
        </div>
      `;

      container.querySelectorAll('[data-gm-tab]').forEach((b) => b.addEventListener('click', () => { activeTab = b.getAttribute('data-gm-tab'); search = ''; paint(); }));
      container.querySelectorAll('[data-chunk-cat]').forEach((b) => b.addEventListener('click', () => { chunkCat = b.getAttribute('data-chunk-cat'); paint(); }));
      container.querySelectorAll('[data-speak-slow]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.speech) window.LexiApp.speech.speak(b.getAttribute('data-speak-slow'), { rate: 0.75 });
      }));
      container.querySelectorAll('[data-speak-fast]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.speech) window.LexiApp.speech.speak(b.getAttribute('data-speak-fast'), { rate: 1.0 });
      }));
      const sInp = container.querySelector('#gm-search');
      if (sInp) {
        sInp.addEventListener('input', (e) => {
          search = e.target.value;
          paint();
          const ni = container.querySelector('#gm-search');
          if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
        });
      }
      const favBtn = container.querySelector('#gm-only-fav');
      if (favBtn) favBtn.addEventListener('click', () => { onlyFav = !onlyFav; paint(); });

      container.querySelectorAll('[data-gm-open]').forEach((b) => b.addEventListener('click', () => {
        selectedTopicId = b.getAttribute('data-gm-open');
        topicSubTab = 'theory';
        paint();
      }));
      container.querySelectorAll('[data-gm-fav]').forEach((b) => b.addEventListener('click', () => {
        store.toggleGrammarFavorite(b.getAttribute('data-gm-fav'));
        paint();
      }));
    }

    paint();
  }

  window.LexiApp.views.grammar = { render };
})();
