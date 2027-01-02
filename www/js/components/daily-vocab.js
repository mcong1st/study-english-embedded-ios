window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  let flashKeyHandler = null;
  function cleanupKeys() {
    if (flashKeyHandler) {
      document.removeEventListener('keydown', flashKeyHandler);
      flashKeyHandler = null;
    }
  }

  const TOPICS = [
    'Cụm từ IELTS',
    'Daily Life', 'Education', 'Environment', 'Technology',
    'Society', 'Work & Economy', 'Health', 'Academic Verbs', 'TOEIC Business'
  ];

  function buildDailyQuizQuestions(words) {
    const all = window.LexiApp.store.getAllVocab();
    return words.slice(0, Math.min(8, words.length)).map((target, idx) => {
      const distractorsPool = all.filter((w) => w.id !== target.id && w.meaning !== target.meaning);
      // Deterministic-ish shuffle preferring same stage first
      const sameStage = distractorsPool.filter((w) => w.stageId === target.stageId);
      const otherStage = distractorsPool.filter((w) => w.stageId !== target.stageId);
      const pool = [...sameStage, ...otherStage];
      const picks = [];
      let seed = (target.id.length * 37 + idx * 17) % Math.max(1, pool.length);
      for (let i = 0; picks.length < 3 && i < pool.length; i++) {
        const candidate = pool[(seed + i * 7) % pool.length];
        if (candidate && !picks.some((p) => p.id === candidate.id)) {
          picks.push(candidate);
        }
      }

      const mode = idx % 2 === 0 ? 'meaning-to-word' : 'blank-in-context';
      const combined = [target, ...picks];
      // Shuffle combined order
      const correctPos = (idx * 3 + 1) % combined.length;
      const ordered = [];
      let pIdx = 0;
      for (let i = 0; i < combined.length; i++) {
        if (i === correctPos) ordered.push(target);
        else ordered.push(picks[pIdx++]);
      }

      const maskedExample = target.example
        ? target.example.replace(new RegExp(`\\b${target.word}\\b`, 'ig'), '_____')
        : '';

      const prompt = mode === 'blank-in-context' && maskedExample.includes('_____')
        ? `Chọn từ thích hợp nhất để hoàn thành câu: "${maskedExample}" (Gợi ý: ${target.meaning})`
        : `Từ tiếng Anh nào có nghĩa là: "${target.meaning}" (${target.pos})?`;

      const options = ordered.map((w) => w.word);
      const optionExplanations = ordered.map((w) => {
        if (w.id === target.id) {
          return `Đúng: "${w.word}" (${w.ipa}, ${w.pos}) nghĩa là "${w.meaning}". Ví dụ: ${w.example || ''}`;
        }
        return `Sai: "${w.word}" (${w.pos}) nghĩa là "${w.meaning}", không khớp với nghĩa/ngữ cảnh "${target.meaning}".`;
      });

      return {
        id: `dv-q-${target.id}`,
        category: 'vocab',
        topic: `Từ vựng · ${target.topic}`,
        prompt,
        options,
        correctIndex: correctPos,
        optionExplanations,
        ruleSummary: target.collocations && target.collocations.length
          ? `Collocations thường gặp: ${target.collocations.join(' · ')}.`
          : (target.enDef || ''),
        ieltsTip: target.band8Upgrade
          ? `Gợi ý nâng cấp Band 8.0+: ${target.band8Upgrade}. ${target.confusableNote || ''}`
          : (target.confusableNote || 'Ghi nhớ từ theo cụm collocation thay vì học từ đơn lẻ.'),
        stageLevel: target.stageId || 1
      };
    });
  }

  function openAddCustomModal(onAdded) {
    const html = `
      <form id="custom-vocab-form" class="flex-col gap-3">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="cv-word">Từ tiếng Anh *</label>
            <input id="cv-word" class="input" required placeholder="ví dụ: articulate" />
          </div>
          <div class="form-field">
            <label class="form-label" for="cv-ipa">Phiên âm IPA</label>
            <input id="cv-ipa" class="input mono" placeholder="/ɑːˈtɪk.jʊ.lət/" />
          </div>
        </div>
        <div class="grid-3">
          <div class="form-field">
            <label class="form-label" for="cv-pos">Từ loại</label>
            <select id="cv-pos" class="select">
              <option value="n">Danh từ (n)</option>
              <option value="v">Động từ (v)</option>
              <option value="adj">Tính từ (adj)</option>
              <option value="adv">Trạng từ (adv)</option>
              <option value="phrase">Cụm từ</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="cv-stage">Giai đoạn</label>
            <select id="cv-stage" class="select">
              <option value="1">GĐ 1 (0–3.5)</option>
              <option value="2">GĐ 2 (3.5–5.0)</option>
              <option value="3">GĐ 3 (5.0–6.5)</option>
              <option value="4">GĐ 4 (6.5–7.5)</option>
              <option value="5">GĐ 5 (7.5–8.5)</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="cv-topic">Chủ đề</label>
            <select id="cv-topic" class="select">
              ${TOPICS.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="cv-meaning">Nghĩa tiếng Việt *</label>
          <input id="cv-meaning" class="input" required placeholder="ví dụ: diễn đạt lưu loát, rõ ràng" />
        </div>
        <div class="form-field">
          <label class="form-label" for="cv-example">Câu ví dụ tiếng Anh</label>
          <input id="cv-example" class="input" placeholder="She can articulate complex ideas clearly." />
        </div>
        <div class="form-field">
          <label class="form-label" for="cv-example-vi">Dịch câu ví dụ</label>
          <input id="cv-example-vi" class="input" placeholder="Cô ấy có thể diễn đạt ý tưởng phức tạp rõ ràng." />
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="cv-upgrade">Gợi ý nâng cấp Band 8.0+</label>
            <input id="cv-upgrade" class="input" placeholder="eloquent / lucid" />
          </div>
          <div class="form-field">
            <label class="form-label" for="cv-colloc">Collocations (ngăn cách dấu phẩy)</label>
            <input id="cv-colloc" class="input" placeholder="articulate clearly, articulate view" />
          </div>
        </div>
        <div class="flex justify-end gap-2 mt-2">
          <button type="button" class="btn" id="cv-cancel-btn">Hủy</button>
          <button type="submit" class="btn btn-primary">Lưu từ mới</button>
        </div>
      </form>
    `;

    window.LexiApp.ui.openModal('Thêm từ vựng cá nhân', html);
    document.getElementById('cv-cancel-btn').addEventListener('click', () => window.LexiApp.ui.closeModal());
    document.getElementById('custom-vocab-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const word = document.getElementById('cv-word').value.trim();
      const meaning = document.getElementById('cv-meaning').value.trim();
      if (!word || !meaning) return;
      window.LexiApp.store.addCustomVocab({
        word,
        ipa: document.getElementById('cv-ipa').value,
        pos: document.getElementById('cv-pos').value,
        stageId: document.getElementById('cv-stage').value,
        topic: document.getElementById('cv-topic').value,
        meaning,
        example: document.getElementById('cv-example').value,
        exampleVi: document.getElementById('cv-example-vi').value,
        band8Upgrade: document.getElementById('cv-upgrade').value,
        collocations: document.getElementById('cv-colloc').value
      });
      window.LexiApp.ui.closeModal();
      window.LexiApp.ui.toast(`Đã thêm từ "${word}" vào kho từ cá nhân!`, 'success');
      if (onAdded) onAdded();
    });
  }

  function render(container, params) {
    cleanupKeys();
    window.LexiApp.components.quizEngine.cleanup();

    const store = window.LexiApp.store;
    const practiceState={index:params?.reading?1:0,score:0,step:0,answers:[]};
    let activeTab = (params && params.tab) || (params && (params.series || params.path || params.search) ? 'bank' : 'band-studio');
    let cardIdx = 0;
    let flipped = false;
    const units=window.LexiApp.bandSeries;
    const selectedUnit=units.find(u=>u.band===params?.series);
    let bankBand=selectedUnit?.band || 'all';
    let bankStageFilter = params?.path || 'all';
    let bankTopicFilter = selectedUnit?.terms[0].topic || (params?.path ? 'Cụm từ IELTS' : 'all');
    let bankSearch = (params && params.search) || '';
    let bankNew=false;
    let bankOnlyCustom = false;
    let bankOnlyDifficult = false;
    let bankLimit = 60;
    let customDeck = [];
    let customDeckLabel = '';
    let quizMode = 'mcq'; // 'mcq' | 'fill' | 'match' | 'audio'

    function paintDeck(mountEl, words, isDueQueue) {
      cleanupKeys();
      if (!words.length) {
        mountEl.innerHTML = `
          <div class="empty-state">
            <h3>${isDueQueue ? 'Tuyệt vời — Không còn từ đến hạn ôn!' : 'Chưa có từ nào trong bộ hôm nay'}</h3>
            <p class="text-muted text-sm">${isDueQueue ? 'Hệ thống lặp lại ngắt quãng (SM-2) sẽ tự đưa từ quay lại đúng thời điểm bạn sắp quên.' : 'Hãy tải thêm bộ từ mới hoặc tự thêm từ vựng cá nhân.'}</p>
          </div>
        `;
        return;
      }

      if (cardIdx >= words.length) cardIdx = 0;
      const w = words[cardIdx];
      const state = store.getState();
      const srsInfo = state.srs[w.id];
      const learnedSet = new Set(state.daily.learnedTodayIds || []);
      const learnedInPack = words.filter((item) => learnedSet.has(item.id)).length;

      const cardContent = !flipped
        ? `
          <span class="badge badge-amber">Band ${esc(w.band)} · ${esc(w.topic)}</span>
          <div class="flashcard-word">${esc(w.word)}</div>
          <div class="vocab-ipa" style="font-size:1rem;">${esc(w.ipa)} · (${esc(w.pos)})</div>
          <button type="button" class="btn btn-sm mt-2" id="fc-speak-btn">🔊 Nghe phát âm (${esc(store.getProfile().accent)})</button>
          <p class="text-xs text-tertiary mt-4">Nhấn vào thẻ hoặc phím Space để lật xem nghĩa &amp; nâng cấp Band 8.0</p>
        `
        : `
          <div class="flex items-start justify-between gap-2 w-full">
            <div>
              <div class="flex items-baseline gap-2 flex-wrap">
                <span class="vocab-word" style="font-size:1.5rem;">${esc(w.word)}</span>
                <span class="badge">${esc(w.pos)}</span>
                <span class="badge badge-amber">Band ${esc(w.band)}</span>
              </div>
              <div class="vocab-ipa">${esc(w.ipa)}</div>
            </div>
            <button type="button" class="btn btn-sm" id="fc-speak-btn">🔊 Nghe</button>
          </div>

          <div class="mt-3" style="font-size:1.15rem; font-weight:700; color:var(--accent-primary);">${esc(w.meaning)}</div>
          ${w.enDef ? `<div class="text-sm text-muted">${esc(w.enDef)}</div>` : ''}

          ${w.example ? `
            <div class="example-row mt-2">
              <div class="example-en">${esc(w.example)}</div>
              <div class="example-vi">${esc(w.exampleVi)}</div>
            </div>
          ` : ''}

          ${w.collocations && w.collocations.length ? `<div class="text-sm mt-1"><strong>Collocations:</strong> ${esc(w.collocations.join(' · '))}</div>` : ''}
          ${w.band8Upgrade ? `<div class="vocab-upgrade mt-1"><strong>Nâng cấp Band 8.0+:</strong> ${esc(w.band8Upgrade)}</div>` : ''}
          ${w.confusableNote ? `<div class="text-xs text-error mt-1"><strong>Lưu ý dễ nhầm:</strong> ${esc(w.confusableNote)}</div>` : ''}
        `;

      const diffMap = (store.getState().difficultVocab) || {};
      const isDiff = Boolean(diffMap[w.id]);
      mountEl.innerHTML = `
        <div class="flashcard-stage flex-col gap-4">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <span class="text-sm text-muted">Thẻ <strong>${cardIdx + 1} / ${words.length}</strong> ${isDueQueue ? '· Hàng chờ SRS' : `· Đã ôn hôm nay: ${learnedInPack}/${words.length}`}</span>
            <div class="flex gap-2">
              <button type="button" class="btn btn-sm ${isDiff ? 'btn-amber' : 'btn-ghost'}" id="fc-diff-btn" title="Đánh dấu từ khó">${isDiff ? '★ Từ khó' : '☆ Đánh dấu khó'}</button>
              ${srsInfo ? `<span class="badge badge-blue">Hộp ${Math.min(5, Math.max(1, srsInfo.level))} · Ôn ${srsInfo.reviews}x</span>` : '<span class="badge">Từ mới</span>'}
              <button type="button" class="btn btn-sm" id="fc-prev-btn">←</button>
              <button type="button" class="btn btn-sm" id="fc-next-btn">→</button>
            </div>
          </div>

          <div class="flashcard ${flipped ? 'flashcard-back' : ''}" id="flashcard-box" role="button" tabindex="0" aria-label="Thẻ ghi nhớ từ vựng ${esc(w.word)}. Nhấn để lật.">
            ${cardContent}
          </div>

          ${flipped ? `
            <div>
              <div class="text-xs text-tertiary text-center mb-2">Bạn nhớ từ này tốt mức nào? (Phím tắt: 1 = Quên, 2 = Khó, 3 = Tốt, 4 = Rất dễ)</div>
              <div class="srs-actions">
                <button type="button" class="srs-btn again" data-rate="again">Quên<span class="sub">${esc(store.previewIntervalLabel(w.id, 'again'))}</span></button>
                <button type="button" class="srs-btn hard" data-rate="hard">Khó<span class="sub">${esc(store.previewIntervalLabel(w.id, 'hard'))}</span></button>
                <button type="button" class="srs-btn good" data-rate="good">Tốt<span class="sub">${esc(store.previewIntervalLabel(w.id, 'good'))}</span></button>
                <button type="button" class="srs-btn easy" data-rate="easy">Rất dễ<span class="sub">${esc(store.previewIntervalLabel(w.id, 'easy'))}</span></button>
              </div>
            </div>
          ` : `
            <div class="flex justify-center">
              <button type="button" class="btn btn-primary btn-lg" id="fc-flip-btn">Lật xem đáp án &amp; ví dụ</button>
            </div>
          `}
        </div>
      `;

      const diffBtn = mountEl.querySelector('#fc-diff-btn');
      if (diffBtn) {
        diffBtn.addEventListener('click', () => {
          const added = store.toggleDifficultVocab(w.id);
          window.LexiApp.ui.toast(added ? `Đã đánh dấu "${w.word}" là từ khó.` : 'Đã bỏ đánh dấu từ khó.');
          paintDeck(mountEl, words, isDueQueue);
        });
      }
      const speakBtn = mountEl.querySelector('#fc-speak-btn');
      if (speakBtn) {
        speakBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          window.LexiApp.speech.speak(w.word);
        });
      }

      const flipAction = () => {
        flipped = !flipped;
        paintDeck(mountEl, words, isDueQueue);
      };

      const cardBox = mountEl.querySelector('#flashcard-box');
      cardBox.addEventListener('click', (e) => {
        if (e.target.closest('#fc-speak-btn')) return;
        flipAction();
      });
      cardBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flipAction();
        }
      });

      const flipBtn = mountEl.querySelector('#fc-flip-btn');
      if (flipBtn) flipBtn.addEventListener('click', flipAction);

      mountEl.querySelector('#fc-prev-btn').addEventListener('click', () => {
        flipped = false;
        cardIdx = (cardIdx - 1 + words.length) % words.length;
        paintDeck(mountEl, words, isDueQueue);
      });
      mountEl.querySelector('#fc-next-btn').addEventListener('click', () => {
        flipped = false;
        cardIdx = (cardIdx + 1) % words.length;
        paintDeck(mountEl, words, isDueQueue);
      });

      function applyRating(rate) {
        store.reviewWord(w.id, rate);
        flipped = false;
        if (isDueQueue) {
          const updatedDue = store.getDueSrsWords();
          cardIdx = 0;
          paintDeck(mountEl, updatedDue, true);
        } else {
          cardIdx = (cardIdx + 1) % words.length;
          paintDeck(mountEl, words, false);
        }
      }

      mountEl.querySelectorAll('[data-rate]').forEach((btn) => {
        btn.addEventListener('click', () => applyRating(btn.getAttribute('data-rate')));
      });

      flashKeyHandler = (e) => {
        const tag = (e.target && e.target.tagName) || '';
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
        if (e.key === ' ') {
          e.preventDefault();
          flipAction();
        } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault();
          const map = ['again', 'hard', 'good', 'easy'];
          applyRating(map[Number(e.key) - 1]);
        }
      };
      document.addEventListener('keydown', flashKeyHandler);
    }

    function paintBank(mountEl) {
      const all = store.getAllVocab().sort((a,b)=>Number(b.id.startsWith("lab-"))-Number(a.id.startsWith("lab-")));
      const diffMap = store.getState().difficultVocab || {};
      const bandOf=w=>String(w.band || '').replace(/\+$/,'');
      const bands=[...new Set(all.filter(w=>!w.isCustom).map(bandOf).filter(Boolean))].sort((a,b)=>Number(a.includes('–'))-Number(b.includes('–'))||parseFloat(a)-parseFloat(b));
      const listeningFilter=!window.LexiApp.wordDecks||bankOnlyCustom||bankOnlyDifficult||bankNew||bankSearch||bankTopicFilter!=='all' ? null :
        bankBand!=='all'&&!bankBand.includes('–') ? 'band:'+bankBand : bankStageFilter!=='all'?bankStageFilter:null;
      const filtered = all.filter((w) => {
        if(bankNew&&!w.id.startsWith('lab-'))return false;
        if(bankBand!=='all' && bandOf(w)!==bankBand) return false;
        if (bankOnlyCustom && !w.isCustom) return false;
        if (bankOnlyDifficult && !diffMap[w.id]) return false;
        if (bankStageFilter !== 'all' && String(w.stageId) !== bankStageFilter) return false;
        if (bankTopicFilter !== 'all' && w.topic !== bankTopicFilter) return false;
        if (bankSearch) {
          const q = bankSearch.toLowerCase();
          return (
            w.word.toLowerCase().includes(q) ||
            w.meaning.toLowerCase().includes(q) ||
            (w.topic || '').toLowerCase().includes(q)
          );
        }
        return true;
      });

      mountEl.innerHTML = `
        <div class="flex-col gap-4">
          <div class="filter-bar">
            <section class="study-banner" style="grid-column:1/-1;flex-basis:100%">
              <small>STUDY ENGLISH · TỪ VỰNG</small>
              <h3>Học từ theo band</h3>
              <p>Chọn chặng để xem cả từ đơn và cụm từ, hoặc chọn từng band trong bộ lọc. Band là gợi ý học tập.</p>
              ${window.LexiApp.wordDecks?'':'<p>Đang dùng kho cơ bản. Tải lại trang để nhận thêm từ mới.</p>'}
              <div class="study-links word-paths">
                ${['Mất gốc','Đời sống','Học tập','Lập luận','Học thuật'].map((t,i)=>`<button type="button" data-path="${i+1}" aria-pressed="${bankStageFilter===String(i+1)}"><strong>${window.LexiApp.paths[i].range}</strong><span>${t} · ${all.filter(w=>w.stageId===i+1).length} mục</span></button>`).join('')}
                <button type="button" data-path="all" aria-pressed="${bankStageFilter==='all'&&bankTopicFilter==='all'&&bankBand==='all'&&!bankSearch&&!bankOnlyDifficult&&!bankOnlyCustom&&!bankNew}"><strong>Tất cả</strong><span>${all.length} mục</span></button>
              </div>
            </section>
            <select id="vb-band" class="select" aria-label="Lọc theo band mục tiêu">
              <option value="all">Tất cả band</option>
              ${bands.map(b=>`<option value="${esc(b)}" ${b===bankBand?'selected':''}>Mục tiêu ${esc(b)} · ${all.filter(w=>bandOf(w)===b).length} từ</option>`).join('')}
            </select>
            <input type="search" id="vb-search" class="input" placeholder="Tìm từ tiếng Anh, nghĩa tiếng Việt..." value="${esc(bankSearch)}" />
            <select id="vb-stage" class="select" aria-label="Lọc theo giai đoạn">
              <option value="all" ${bankStageFilter === 'all' ? 'selected' : ''}>Tất cả giai đoạn</option>
              <option value="1" ${bankStageFilter === '1' ? 'selected' : ''}>GĐ 1 (0–3.5)</option>
              <option value="2" ${bankStageFilter === '2' ? 'selected' : ''}>GĐ 2 (3.5–5.0)</option>
              <option value="3" ${bankStageFilter === '3' ? 'selected' : ''}>GĐ 3 (5.0–6.5)</option>
              <option value="4" ${bankStageFilter === '4' ? 'selected' : ''}>GĐ 4 (6.5–7.5)</option>
              <option value="5" ${bankStageFilter === '5' ? 'selected' : ''}>GĐ 5 (7.5–8.5)</option>
            </select>
            <select id="vb-topic" class="select" aria-label="Lọc theo chủ đề">
              <option value="all" ${bankTopicFilter === 'all' ? 'selected' : ''}>Tất cả chủ đề</option>
              ${[...new Set([...TOPICS,...all.map(w=>w.topic).filter(Boolean)])].map((t) => `<option value="${esc(t)}" ${bankTopicFilter === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
            <button type="button" class="btn btn-sm ${bankNew?"btn-primary":""}" aria-pressed="${bankNew}" id="vb-new">Từ mới bổ sung (${all.filter(w=>w.id.startsWith("lab-")).length})</button>
            <button type="button" class="btn btn-sm ${bankOnlyDifficult ? 'btn-amber' : ''}" id="vb-only-diff">★ Từ khó (${Object.keys(diffMap).length})</button>
            <button type="button" class="btn btn-sm ${bankOnlyCustom ? 'btn-primary' : ''}" id="vb-only-custom">Chỉ từ cá nhân</button>
          </div>

          <div class="flex items-center justify-between flex-wrap gap-2 text-sm text-muted">
            <span>Tìm thấy <strong>${filtered.length}</strong> / ${all.length} mục</span>
            <div class="flex gap-2 flex-wrap">
              ${listeningFilter ? `<button type="button" class="btn btn-sm" id="vb-listen">Luyện nghe · ${bankBand!=='all'?'Band '+esc(bankBand):'GĐ '+esc(bankStageFilter)}</button>`:''}
              ${filtered.length > 0 ? `<button type="button" class="btn btn-sm btn-primary" id="vb-drill-filtered">Luyện flashcard (${filtered.length})</button>` : ''}
              <button type="button" class="btn btn-sm" id="vb-add-btn">Thêm từ mới</button>
            </div>
          </div>

          ${filtered.length === 0 ? `
            <div class="empty-state">
              <p class="text-muted">Không tìm thấy từ vựng khớp bộ lọc.</p>
            </div>
          ` : `
            <div class="vocab-grid">
              ${filtered.slice(0, bankLimit).map((w) => `
                <article class="vocab-card">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="flex items-baseline gap-2 flex-wrap">
                        <span class="vocab-word">${esc(w.word)}</span>
                        <span class="badge">${esc(w.pos)}</span>
                        <span class="badge ${w.isCustom ? 'badge-blue' : 'badge-amber'}">${w.isCustom ? 'Cá nhân' : `Band ${esc(w.band)}`}</span>
                      </div>
                      <div class="vocab-ipa">${w.ipa?esc(w.ipa)+" · ":""}${esc(w.topic)}</div>
                    </div>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-toggle-diff="${esc(w.id)}" title="Đánh dấu từ khó">${diffMap[w.id] ? '★' : '☆'}</button>
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak="${esc(w.word)}" aria-label="Nghe từ ${esc(w.word)}">🔊</button>
                      ${w.isCustom ? `<button type="button" class="btn btn-sm btn-ghost btn-icon text-error" data-del-word="${esc(w.id)}" aria-label="Xóa từ ${esc(w.word)}">🗑</button>` : ''}
                    </div>
                  </div>
                  <div class="font-semibold text-sm">${esc(w.meaning)}</div>
                  ${w.example ? `<div class="text-xs text-muted">"${esc(w.example)}"${w.id.startsWith("lab-")?"<br>"+esc(w.exampleVi):""}</div>` : ''}
                  ${w.band8Upgrade ? `<div class="vocab-upgrade"><strong>Band 8.0+:</strong> ${esc(w.band8Upgrade)}</div>` : ''}
                </article>
              `).join('')}
            </div>
            ${filtered.length > bankLimit ? `
              <div class="flex justify-center mt-2">
                <button type="button" class="btn btn-sm" id="vb-load-more">Xem thêm (+60 từ · còn ${filtered.length - bankLimit} từ)</button>
              </div>
            ` : ''}
          `}
        </div>
      `;

      mountEl.querySelector('#vb-new').onclick=()=>{bankNew=!bankNew;bankOnlyCustom=false;bankLimit=60;paintBank(mountEl);};
      const toListening=mountEl.querySelector('#vb-listen');
      if(toListening)toListening.onclick=()=>window.LexiApp.navigate('skills',{listeningFilter});
      const loadMore = mountEl.querySelector('#vb-load-more');
      if (loadMore) {
        loadMore.addEventListener('click', () => {
          bankLimit += 60;
          paintBank(mountEl);
        });
      }
      mountEl.querySelectorAll('[data-path]').forEach(btn=>btn.onclick=()=>{
        bankBand='all'; bankStageFilter=btn.dataset.path;
        bankTopicFilter='all'; bankNew=false;
        bankSearch=''; bankOnlyCustom=bankOnlyDifficult=false; bankLimit=60;
        paintBank(mountEl);
      });
      mountEl.querySelector('#vb-search').addEventListener('input', (e) => {
        bankSearch = e.target.value;
        bankLimit = 60;
        paintBank(mountEl);
        const inp = mountEl.querySelector('#vb-search');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      });
      mountEl.querySelector('#vb-band').addEventListener('change',e=>{
        bankBand=e.target.value; bankTopicFilter='all'; bankStageFilter='all';
        bankOnlyCustom=false; bankLimit=60; paintBank(mountEl);
      });
      mountEl.querySelector('#vb-stage').addEventListener('change', (e) => {
        bankBand='all'; bankStageFilter = e.target.value; if(bankTopicFilter.startsWith('Theo band · ')) bankTopicFilter='all';
        paintBank(mountEl);
      });
      mountEl.querySelector('#vb-topic').addEventListener('change', (e) => {
        bankTopicFilter = e.target.value; if(bankTopicFilter.startsWith('Theo band · ')){bankStageFilter='all';bankBand='all';}
        paintBank(mountEl);
      });
      mountEl.querySelector('#vb-only-diff').addEventListener('click', () => {
        bankOnlyDifficult = !bankOnlyDifficult;
        paintBank(mountEl);
      });
      mountEl.querySelectorAll('[data-toggle-diff]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.toggleDifficultVocab(btn.getAttribute('data-toggle-diff'));
          paintBank(mountEl);
        });
      });
      mountEl.querySelector('#vb-only-custom').addEventListener('click', () => {
        bankNew=false; bankOnlyCustom = !bankOnlyCustom;
        paintBank(mountEl);
      });
      mountEl.querySelector('#vb-add-btn').addEventListener('click', () => openAddCustomModal(() => paintBank(mountEl)));
      const drillFilteredBtn = mountEl.querySelector('#vb-drill-filtered');
      if (drillFilteredBtn) {
        drillFilteredBtn.addEventListener('click', () => {
          customDeck = filtered.slice();
          customDeckLabel = `Bộ lọc ${bankBand==="all"?"":"Band "+bankBand} (${bankStageFilter === 'all' ? 'Mọi GĐ' : `GĐ ${bankStageFilter}`}${bankTopicFilter === 'all' ? '' : ` · ${bankTopicFilter}`})`;
          cardIdx = 0;
          flipped = false;
          activeTab = 'custom-deck';
          paint();
        });
      }
      mountEl.querySelectorAll('[data-speak]').forEach((btn) => {
        btn.addEventListener('click', () => window.LexiApp.speech.speak(btn.getAttribute('data-speak')));
      });
      mountEl.querySelectorAll('[data-del-word]').forEach((btn) => {
        btn.addEventListener('click', () => {
          store.deleteCustomVocab(btn.getAttribute('data-del-word'));
          window.LexiApp.ui.toast('Đã xóa từ vựng cá nhân.');
          paintBank(mountEl);
        });
      });
    }

    function paint() {
      cleanupKeys();
      window.LexiApp.components.quizEngine.cleanup();

      const dailyWords = store.ensureDailyPack();
      const dueWords = store.getDueSrsWords();
      const todayFormatted = store.getTodayStr().split('-').reverse().join('/');
      const totalBank = store.getAllVocab().length;
      const curGoal = Number(store.getProfile().dailyGoal) || 30;

      const boxes = store.getLeitnerBoxes ? store.getLeitnerBoxes() : { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      const vStats = store.getState().vocabStats || { totalReviewed: 0, totalCorrect: 0 };
      const recallPct = vStats.totalReviewed > 0 ? Math.round((vStats.totalCorrect / vStats.totalReviewed) * 100) : 0;

      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 class="section-heading">Vocabulary Master — ${todayFormatted}</h2>
              <p class="section-subtitle">Kho <strong>${totalBank}</strong> từ và cụm từ theo chủ đề, band mục tiêu · Leitner 5 hộp + SRS · Tỷ lệ nhớ: <strong>${recallPct}%</strong> (${vStats.totalCorrect}/${vStats.totalReviewed} lượt test).</p>
            </div>
            <div class="flex items-center gap-2 flex-wrap">
              <div class="pack-size-bar" role="group" aria-label="Số từ mỗi ngày">
                <span class="text-xs text-muted" style="padding:0 4px;">Mục tiêu/ngày:</span>
                ${[10, 20, 30, 50].map((n) => `
                  <button type="button" class="pack-size-btn ${curGoal === n ? 'active' : ''}" data-goal-size="${n}">${n} từ</button>
                `).join('')}
              </div>
              <button type="button" class="btn btn-sm" id="dv-extra-btn">+ Tải thêm</button>
              <button type="button" class="btn btn-sm btn-primary" id="dv-add-custom-btn">+ Thêm từ</button>
            </div>
          </div>

          <div class="leitner-strip" aria-label="Hệ thống hộp nhớ Leitner">
            ${[1, 2, 3, 4, 5].map((b) => `<div class="leitner-box"><span>Hộp ${b}</span><strong>${boxes[b] || 0}</strong></div>`).join('')}
          </div>

          <div class="tabs" role="tablist" aria-label="Chế độ học từ vựng">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'band-studio' ? 'active' : ''}" data-dv-tab="band-studio">🎯 Lộ trình Band A0→8.5</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'today' ? 'active' : ''}" data-dv-tab="today">Học hôm nay (${dailyWords.length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'srs' ? 'active' : ''}" data-dv-tab="srs">Ôn tập SRS (${dueWords.length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'quiz' ? 'active' : ''}" data-dv-tab="quiz">Kiểm tra (4 chế độ)</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'bank' ? 'active' : ''}" data-dv-tab="bank">Kho từ &amp; Từ khó (${totalBank})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'real' ? 'active' : ''}" data-dv-tab="real">Giao tiếp &amp; Đọc tài liệu</button>
            ${customDeck.length ? `<button type="button" role="tab" class="tab-btn ${activeTab === 'custom-deck' ? 'active' : ''}" data-dv-tab="custom-deck">Đang luyện (${customDeck.length})</button>` : ''}
          </div>

          <div id="dv-panel"></div>
        </div>
      `;

      container.querySelectorAll('[data-goal-size]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const n = Number(btn.getAttribute('data-goal-size'));
          store.updateProfile({ dailyGoal: n });
          window.LexiApp.ui.toast(`Đã đặt mục tiêu ${n} từ/ngày và cập nhật bộ hôm nay!`, 'success');
          activeTab = 'today';
          cardIdx = 0;
          flipped = false;
          paint();
        });
      });

      container.querySelector('#dv-extra-btn').addEventListener('click', () => {
        const added = store.loadExtraDailyBatch();
        window.LexiApp.ui.toast(`Đã bổ sung thêm ${added} từ mới vào bộ học hôm nay!`, 'success');
        activeTab = 'today';
        paint();
      });
      container.querySelector('#dv-add-custom-btn').addEventListener('click', () => openAddCustomModal(paint));

      container.querySelectorAll('[data-dv-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.LexiApp.speech.stop();
          activeTab = btn.getAttribute('data-dv-tab');
          cardIdx = 0;
          flipped = false;
          paint();
        });
      });

      const panel = container.querySelector('#dv-panel');
      if (activeTab === 'band-studio' && window.LexiApp.components.ieltsBandVocabStudio) {
        window.LexiApp.components.ieltsBandVocabStudio.render(panel, params || {});
      } else if (activeTab === 'real') {
        window.LexiApp.components.realEnglish(panel,practiceState);
      } else if (activeTab === 'today') {
        paintDeck(panel, dailyWords, false);
      } else if (activeTab === 'srs') {
        paintDeck(panel, dueWords, true);
      } else if (activeTab === 'quiz') {
        const modeBar = `
          <div class="flex gap-2 flex-wrap mb-4">
            <button type="button" class="btn btn-sm ${quizMode === 'mcq' ? 'btn-primary' : ''}" data-vqm="mcq">1. Trắc nghiệm</button>
            <button type="button" class="btn btn-sm ${quizMode === 'fill' ? 'btn-primary' : ''}" data-vqm="fill">2. Điền từ</button>
            <button type="button" class="btn btn-sm ${quizMode === 'match' ? 'btn-primary' : ''}" data-vqm="match">3. Nối từ – nghĩa</button>
            <button type="button" class="btn btn-sm ${quizMode === 'audio' ? 'btn-primary' : ''}" data-vqm="audio">4. Nghe &amp; Chọn từ</button>
          </div>
          <div id="dv-quiz-inner"></div>
        `;
        panel.innerHTML = modeBar;
        panel.querySelectorAll('[data-vqm]').forEach((b) => b.addEventListener('click', () => { quizMode = b.getAttribute('data-vqm'); paint(); }));
        const qInner = panel.querySelector('#dv-quiz-inner');

        if (quizMode === 'mcq') {
          const questions = buildDailyQuizQuestions(dailyWords);
          window.LexiApp.components.quizEngine.mount(qInner, {
            title: `Trắc nghiệm Từ vựng — ${todayFormatted}`,
            subtitle: 'Mỗi lựa chọn sai đều hiển thị nghĩa thật và lý do sai.',
            questions,
            sourceLabel: `Từ vựng ngày ${todayFormatted}`,
            stageId: store.getProfile().currentStageId || 1,
            passScore: 70,
            onComplete: (s) => { store.markDailyQuizDone(); store.recordVocabQuizResult(s.score, s.total); },
            onExit: () => { activeTab = 'today'; paint(); }
          });
        } else if (quizMode === 'audio') {
          const questions = buildDailyQuizQuestions(dailyWords).map((q, idx) => {
            const target = dailyWords[idx];
            return { ...q, id: `dv-aud-${target.id}`, category: 'listening', audioPrompt: target.word, prompt: `Nghe phát âm từ và chọn chính tả đúng (Gợi ý: ${target.meaning}):` };
          });
          window.LexiApp.components.quizEngine.mount(qInner, {
            title: `Nghe & Chọn từ — ${todayFormatted}`,
            subtitle: 'Nhấn "▶ Nghe đoạn âm thanh" để luyện phản xạ nhận diện từ vựng qua âm thanh.',
            questions, sourceLabel: `Nghe từ vựng ${todayFormatted}`, passScore: 70,
            onComplete: (s) => { store.markDailyQuizDone(); store.recordVocabQuizResult(s.score, s.total); },
            onExit: () => { activeTab = 'today'; paint(); }
          });
        } else if (quizMode === 'fill') {
          const slice = dailyWords.slice(0, 6);
          qInner.innerHTML = `
            <div class="card flex-col gap-3">
              <h3 class="card-title">Điền từ tiếng Anh khớp nghĩa</h3>
              ${slice.map((w, i) => `
                <div class="checklist-item flex-wrap gap-2" data-fill-row="${i}">
                  <div style="flex:1; min-width:200px;">
                    <div class="text-sm font-semibold">${i + 1}. ${esc(w.meaning)} <span class="badge">${esc(w.pos)}</span></div>
                    <div class="text-xs text-muted mt-1">Gợi ý: bắt đầu bằng <strong>"${esc(w.word[0])}..."</strong> (${w.word.length} chữ cái)</div>
                  </div>
                  <input type="text" class="input" style="max-width:200px;" data-fill-inp="${i}" data-answer="${esc(w.word)}" placeholder="Gõ từ tiếng Anh..." />
                  <span class="text-xs" data-fill-fb="${i}"></span>
                </div>
              `).join('')}
              <div class="flex gap-2">
                <button type="button" class="btn btn-primary btn-sm" id="dv-fill-check">Chấm điểm điền từ</button>
                <span id="dv-fill-score" class="badge badge-blue" style="display:none;"></span>
              </div>
            </div>
          `;
          qInner.querySelector('#dv-fill-check').addEventListener('click', () => {
            let ok = 0;
            qInner.querySelectorAll('[data-fill-inp]').forEach((inp) => {
              const idx = inp.getAttribute('data-fill-inp');
              const ans = inp.getAttribute('data-answer').trim().toLowerCase();
              const val = inp.value.trim().toLowerCase();
              const fb = qInner.querySelector(`[data-fill-fb="${idx}"]`);
              if (val === ans) {
                ok += 1;
                inp.classList.add('gap-ok'); inp.classList.remove('gap-bad');
                fb.innerHTML = '<span class="text-success font-semibold">✓ Đúng</span>';
              } else {
                inp.classList.add('gap-bad'); inp.classList.remove('gap-ok');
                fb.innerHTML = `<span class="text-error">✕ ${esc(inp.getAttribute('data-answer'))}</span>`;
              }
            });
            const sc = qInner.querySelector('#dv-fill-score');
            sc.style.display = 'inline-flex';
            sc.textContent = `Đúng ${ok}/${slice.length}`;
            store.recordVocabQuizResult(ok, slice.length);
            store.markDailyQuizDone();
          });
        } else {
          // Matching Pairs (6 words <-> 6 meanings)
          const slice = dailyWords.slice(0, 6);
          const shuffledMeanings = slice.map((w) => ({ id: w.id, text: w.meaning })).sort((a, b) => a.text.localeCompare(b.text));
          let pickedWord = null;
          const matched = new Set();
          let errors = 0;
          const renderMatch = () => {
            qInner.innerHTML = `
              <div class="card flex-col gap-3">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <h3 class="card-title">Nối từ với nghĩa tiếng Việt (${matched.size}/${slice.length})</h3>
                  <span class="badge ${errors ? 'badge-amber' : 'badge-green'}">Lỗi: ${errors}</span>
                </div>
                <div class="match-grid">
                  <div class="flex-col gap-2">
                    ${slice.map((w) => `<button type="button" class="match-tile ${matched.has(w.id) ? 'matched' : pickedWord === w.id ? 'picked' : ''}" data-mw="${esc(w.id)}" ${matched.has(w.id) ? 'disabled' : ''}>${esc(w.word)} <span class="text-xs text-muted">(${esc(w.pos)})</span></button>`).join('')}
                  </div>
                  <div class="flex-col gap-2">
                    ${shuffledMeanings.map((m) => `<button type="button" class="match-tile ${matched.has(m.id) ? 'matched' : ''}" data-mm="${esc(m.id)}" ${matched.has(m.id) ? 'disabled' : ''}>${esc(m.text)}</button>`).join('')}
                  </div>
                </div>
                ${matched.size === slice.length ? `<div class="feedback-block correct-box">✓ Hoàn thành xuất sắc cả ${slice.length} cặp từ! (Lỗi thử sai: ${errors})</div>` : ''}
              </div>
            `;
            qInner.querySelectorAll('[data-mw]').forEach((b) => b.addEventListener('click', () => { pickedWord = b.getAttribute('data-mw'); renderMatch(); }));
            qInner.querySelectorAll('[data-mm]').forEach((b) => b.addEventListener('click', () => {
              if (!pickedWord) { window.LexiApp.ui.toast('Chọn 1 từ tiếng Anh bên trái trước!'); return; }
              const mid = b.getAttribute('data-mm');
              if (mid === pickedWord) {
                matched.add(mid);
                pickedWord = null;
                if (matched.size === slice.length) {
                  store.recordVocabQuizResult(Math.max(1, slice.length - errors), slice.length);
                  store.markDailyQuizDone();
                }
              } else {
                errors += 1;
                window.LexiApp.ui.toast('Chưa khớp, thử lại nhé!', 'error');
              }
              renderMatch();
            }));
          };
          renderMatch();
        }
      } else if (activeTab === 'custom-deck') {
        panel.innerHTML = `<div class="mb-3 flex items-center justify-between flex-wrap gap-2"><span class="badge badge-blue">${esc(customDeckLabel)}</span><button type="button" class="btn btn-sm btn-ghost" id="dv-back-bank">← Quay lại Kho từ</button></div><div id="dv-custom-inner"></div>`;
        panel.querySelector('#dv-back-bank').addEventListener('click', () => { activeTab = 'bank'; paint(); });
        paintDeck(panel.querySelector('#dv-custom-inner'), customDeck, false);
      } else {
        paintBank(panel);
      }
    }

    paint();
  }

  window.LexiApp.views['daily-vocab'] = { render, cleanup:cleanupKeys };
})();
