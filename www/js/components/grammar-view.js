window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

// MODULE 03 — GRAMMAR MASTER (14 Complete Categories + Cheatsheet + Error Correction + Sentence Transform)
(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function render(container, params) {
    const store = window.LexiApp.store;
    const library = window.LexiApp.GRAMMAR_LIBRARY || [];
    const cheatsheet = window.LexiApp.GRAMMAR_CHEATSHEET || [];
    const drills = window.LexiApp.GRAMMAR_DRILLS || { errorCorrection: [], sentenceTransform: [] };

    let activeTab = 'library'; // 'library' | 'cheatsheet' | 'errors' | 'transform'
    let search = '';
    let onlyFav = false;
    let selectedTopicId = (params && params.topicId) || null;
    let topicSubTab = 'theory'; // 'theory' | 'examples' | 'compare' | 'quiz' | 'all'

    function paintTopicDetail(topic) {
      window.LexiApp.components.quizEngine.cleanup();
      const favs = store.getState().grammarFavorites || {};
      const isFav = Boolean(favs[topic.id]);
      if (topicSubTab === 'compare' && !topic.comparisonTable) topicSubTab = 'theory';
      const showTheory = topicSubTab === 'theory' || topicSubTab === 'all';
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
            <button type="button" role="tab" class="tab-btn ${topicSubTab === 'examples' ? 'active' : ''}" data-gm-sub="examples">💬 Ví dụ &amp; Lỗi thường gặp</button>
            ${topic.comparisonTable ? `<button type="button" role="tab" class="tab-btn ${topicSubTab === 'compare' ? 'active' : ''}" data-gm-sub="compare">⚖ Bảng so sánh</button>` : ''}
            <button type="button" role="tab" class="tab-btn ${topicSubTab === 'quiz' ? 'active' : ''}" data-gm-sub="quiz">✏ Luyện bài tập (${topic.exercises.length} câu)</button>
            <button type="button" role="tab" class="tab-btn ${topicSubTab === 'all' ? 'active' : ''}" data-gm-sub="all">📑 Xem tất cả</button>
          </div>

          ${showTheory ? `
            <section class="card flex-col gap-3">
              <h3 class="card-title">Giải thích chi tiết</h3>
              <p class="text-sm">${esc(topic.explanation)}</p>
              <h4>Cách chọn cấu trúc</h4>
              <p>${esc(topic.guide.reason)}</p>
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
                      </div>
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-gm-fav="${esc(g.id)}" aria-label="Đánh dấu yêu thích">${favs[g.id] ? '★' : '☆'}</button>
                    </div>
                    <h3 class="card-title mt-2">${esc(g.title)}</h3>
                    <div class="text-sm font-semibold" style="color:var(--accent-primary);">${esc(g.viTitle)}</div>
                    <p class="text-sm text-muted mt-1">${esc(g.explanation)}</p>
                  </div>
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <span class="text-xs text-tertiary">${g.exercises.length} bài tập · Có bảng so sánh &amp; lỗi sai</span>
                    <button type="button" class="btn btn-sm btn-primary" data-gm-open="${esc(g.id)}">Học bài →</button>
                  </div>
                </article>
              `).join('')}
            </div>
          `}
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
            <h2 class="section-heading">Thư viện ngữ pháp</h2>
            <p class="section-subtitle">Chọn chuyên đề để học cách dùng, so sánh các cấu trúc và tự kiểm tra bằng ví dụ Anh–Việt.</p>
          </div>
          <div class="tabs" role="tablist">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'library' ? 'active' : ''}" data-gm-tab="library">14 Chuyên đề chính</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'cheatsheet' ? 'active' : ''}" data-gm-tab="cheatsheet">Tra nhanh (${cheatsheet.length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'errors' ? 'active' : ''}" data-gm-tab="errors">Sửa lỗi ngữ pháp (${(drills.errorCorrection || []).length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'transform' ? 'active' : ''}" data-gm-tab="transform">Viết lại câu nâng cao (${(drills.sentenceTransform || []).length})</button>
          </div>
          <div>${body}</div>
        </div>
      `;

      container.querySelectorAll('[data-gm-tab]').forEach((b) => b.addEventListener('click', () => { activeTab = b.getAttribute('data-gm-tab'); paint(); }));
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
      container.querySelectorAll('[data-gm-fav]').forEach((b) => b.addEventListener('click', () => {
        store.toggleGrammarFavorite(b.getAttribute('data-gm-fav'));
        paint();
      }));
      container.querySelectorAll('[data-gm-open]').forEach((b) => b.addEventListener('click', () => {
        selectedTopicId = b.getAttribute('data-gm-open');
        topicSubTab = 'theory';
        paint();
      }));
    }

    paint();
  }

  window.LexiApp.views.grammar = { render };
})();
