window.LexiApp = window.LexiApp || {};
window.LexiApp.components = window.LexiApp.components || {};

/* ==========================================================================
   IELTS Band Daily Vocabulary, Sentence Cloze & Listening Dictation Studio (v35)
   6 Structured Band Tracks: Mất gốc (A0–3.5) -> 4.0–5.0 -> 5.5–6.5 -> 7.0–7.5 -> 8.0 -> 8.5
   Modes:
     1) Learn & Pronounce (Flashcard + IPA + UK/US + Collocations + Upgrade + SRS)
     2) Sentence Cloze (Real contextual blank + Hint + Instant Answer Reveal + Mistake Vault)
     3) Listening Dictation (Listening Cloze & Full Sentence Dictation with LCS Word-by-Word Diff)
   ========================================================================== */
(function () {
  function esc(str) {
    if (window.LexiApp.components.quizEngine && window.LexiApp.components.quizEngine.escapeHtml) {
      return window.LexiApp.components.quizEngine.escapeHtml(str == null ? '' : String(str));
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeRegex(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function normalizeWord(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’'`]/g, "'")
      .replace(/[^a-z0-9'-]/g, '')
      .trim();
  }

  function tokenizeSentence(s) {
    return String(s || '')
      .replace(/[’`]/g, "'")
      .replace(/[—–]/g, ' ')
      .split(/\s+/)
      .map((raw) => ({ raw, norm: normalizeWord(raw) }))
      .filter((t) => t.norm.length > 0);
  }

  // LCS word alignment so skipping/inserting 1 word never corrupts the rest of the sentence diff
  function diffSentences(expectedSentence, userSentence) {
    const exp = tokenizeSentence(expectedSentence);
    const usr = tokenizeSentence(userSentence);
    const m = exp.length;
    const n = usr.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (exp[i].norm === usr[j].norm) dp[i][j] = 1 + dp[i + 1][j + 1];
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const tokens = [];
    let i = 0;
    let j = 0;
    let matched = 0;
    while (i < m && j < n) {
      if (exp[i].norm === usr[j].norm) {
        tokens.push({ status: 'ok', expected: exp[i].raw, got: usr[j].raw });
        matched += 1;
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        tokens.push({ status: 'miss', expected: exp[i].raw, got: '' });
        i += 1;
      } else {
        tokens.push({ status: 'extra', expected: '', got: usr[j].raw });
        j += 1;
      }
    }
    while (i < m) {
      tokens.push({ status: 'miss', expected: exp[i].raw, got: '' });
      i += 1;
    }
    while (j < n) {
      tokens.push({ status: 'extra', expected: '', got: usr[j].raw });
      j += 1;
    }

    const extraPenalty = tokens.filter((t) => t.status === 'extra').length * 0.5;
    const scoreRaw = m > 0 ? Math.max(0, (matched - extraPenalty) / m) : 0;
    const pct = Math.round(scoreRaw * 100);
    return { tokens, matched, total: m, pct };
  }

  // Locate target word (or its inflected form like consequences / proliferated / vindicated) in sentence
  function analyzeCloze(sentence, baseWord) {
    const text = String(sentence || '');
    const word = String(baseWord || '').trim();
    const exactRe = new RegExp(`\\b(${escapeRegex(word)})\\b`, 'i');
    let match = text.match(exactRe);
    if (!match) {
      const stem = word.length > 4 && word.endsWith('e') ? word.slice(0, -1) : word;
      const inflectRe = new RegExp(`\\b(${escapeRegex(stem)}[a-z]*)\\b`, 'i');
      match = text.match(inflectRe);
    }
    if (!match) {
      return {
        expected: word,
        before: text + ' ',
        after: '',
        found: false
      };
    }
    const idx = match.index;
    const matchedStr = match[1];
    return {
      expected: matchedStr,
      before: text.slice(0, idx),
      after: text.slice(idx + matchedStr.length),
      found: true
    };
  }

  function makeHintMask(word) {
    const w = String(word || '');
    if (w.length <= 2) return w[0] + '_';
    const reveal = w.length >= 8 ? 2 : 1;
    return `${w.slice(0, reveal)}${' _'.repeat(Math.max(1, w.length - reveal - 1))} ${w[w.length - 1]} (${w.length} chữ cái)`;
  }

  function recordBandMistake(store, track, item, modeLabel, userAnswer, expectedAnswer) {
    if (!store || !store.recordMistake) return;
    const qId = `band-vocab-${item.id}-${modeLabel}`;
    const opts = [
      expectedAnswer,
      userAnswer && userAnswer.trim() ? userAnswer.trim() : '(Bỏ trống / Xem đáp án)'
    ];
    store.recordMistake(
      {
        id: qId,
        category: modeLabel === 'dictation' ? 'listening' : 'vocab',
        topic: `IELTS ${track.band} · ${item.topic}`,
        prompt: modeLabel === 'dictation'
          ? `[Nghe điền câu · Band ${track.band}] "${item.sentence}" (${item.meaning})`
          : `[Điền từ vào câu · Band ${track.band}] "${item.sentence.replace(expectedAnswer, '_____')}" — Nghĩa: ${item.meaning}`,
        options: opts,
        correctIndex: 0,
        optionExplanations: [
          `Đáp án chuẩn: "${expectedAnswer}" (${item.ipa}, ${item.pos}) — ${item.meaning}. Câu đầy đủ: ${item.sentence}`,
          `Bạn đã nhập: "${opts[1]}". Hãy nghe lại phát âm và gõ lại câu để nhớ chính tả.`
        ],
        ruleSummary: `Collocations: ${(item.collocations || []).join(' · ')}. Nâng cấp: ${item.upgrade || ''}`,
        ieltsTip: item.tip || 'Ghi nhớ từ trong ngữ cảnh câu và cụm collocation.'
      },
      1,
      { sourceLabel: `Từ vựng & Nghe điền Band ${track.band}`, stageId: track.stageId || 1 }
    );
  }

  function render(mountEl, options) {
    const store = window.LexiApp.store;
    const pack = window.LexiApp.IELTS_DAILY_BAND_PACKS;
    const tracks = (pack && pack.tracks) || [];
    if (!tracks.length) {
      mountEl.innerHTML = '<div class="empty-state"><h3>Đang tải bộ từ vựng Band A0 → 8.5...</h3></div>';
      return;
    }

    const opts = options || {};
    let activeTrackId = opts.trackId || tracks[0].id;
    let activeMode = opts.mode || 'learn'; // 'learn' | 'cloze' | 'dictation'
    let dictSubMode = 'gap'; // 'gap' | 'full'
    let itemIdx = 0;
    let showHint = false;
    let showViInDict = false;
    let accent = (store.getProfile && store.getProfile().accent) || 'en-GB';
    let lastFeedback = null; // { mode, itemId, status, userText, expected, diff, revealed }

    function getTrack() {
      return tracks.find((t) => t.id === activeTrackId) || tracks[0];
    }

    function getDoneMap() {
      return (store.getBandVocabDone && store.getBandVocabDone()) || {};
    }

    function getTrackStats(tr) {
      const done = getDoneMap();
      let learned = 0;
      let clozed = 0;
      let dictated = 0;
      let anyDone = 0;
      tr.items.forEach((it) => {
        const rec = done[it.id] || {};
        if (rec.learn) learned += 1;
        if (rec.cloze) clozed += 1;
        if (rec.dictation) dictated += 1;
        if (rec.learn || rec.cloze || rec.dictation) anyDone += 1;
      });
      return {
        total: tr.items.length,
        learned,
        clozed,
        dictated,
        anyDone,
        pct: Math.round((anyDone / Math.max(1, tr.items.length)) * 100)
      };
    }

    function speakText(text, rate) {
      if (window.LexiApp.speech && window.LexiApp.speech.speak) {
        window.LexiApp.speech.speak(text, accent, rate);
      }
    }

    function paint() {
      const track = getTrack();
      const items = track.items || [];
      if (itemIdx >= items.length) itemIdx = 0;
      if (itemIdx < 0) itemIdx = items.length - 1;
      const item = items[itemIdx];
      const doneMap = getDoneMap();
      const itemDone = doneMap[item.id] || {};
      const stats = getTrackStats(track);
      const cloze = analyzeCloze(item.sentence, item.word);
      const isDiff = Boolean(store.getState && store.getState().difficultVocab && store.getState().difficultVocab[item.id]);

      const totalAllItems = tracks.reduce((s, t) => s + t.items.length, 0);
      const totalAllMastered = tracks.reduce((s, t) => s + getTrackStats(t).anyDone, 0);

      // Build 6-band track cards
      const bandCardsHtml = tracks.map((tr) => {
        const st = getTrackStats(tr);
        const isActive = tr.id === track.id;
        return `
          <button type="button" class="bvs-band-card ${isActive ? 'active' : ''}" data-bvs-track="${esc(tr.id)}"
            style="text-align:left;padding:10px 11px;border-radius:12px;border:1.5px solid ${isActive ? tr.color : 'var(--border-subtle)'};background:${isActive ? 'var(--bg-elevated, var(--bg-surface))' : 'var(--bg-surface)'};box-shadow:${isActive ? `0 0 0 2px ${tr.color}33` : 'none'};cursor:pointer;display:flex;flex-direction:column;gap:5px;transition:all 0.15s ease;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
              <span style="font-size:1.05rem;">${tr.icon}</span>
              <span class="badge" style="font-size:0.68rem;padding:2px 6px;background:${tr.color}1a;color:${tr.color};border:1px solid ${tr.color}44;">${esc(tr.cefr)}</span>
            </div>
            <div style="font-weight:700;font-size:0.84rem;color:var(--ink-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(tr.title)}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.72rem;color:var(--ink-tertiary);">
              <span>Band ${esc(tr.band)}</span>
              <strong style="color:${tr.color};">${st.anyDone}/${st.total}</strong>
            </div>
            <div style="height:4px;border-radius:99px;background:var(--border-subtle);overflow:hidden;">
              <div style="height:100%;width:${st.pct}%;background:${tr.color};border-radius:99px;"></div>
            </div>
          </button>
        `;
      }).join('');

      // Item selector pills (#1 .. #14)
      const itemPillsHtml = items.map((it, idx) => {
        const d = doneMap[it.id] || {};
        const modeOk = activeMode === 'learn' ? d.learn : activeMode === 'cloze' ? d.cloze : d.dictation;
        const isCur = idx === itemIdx;
        return `
          <button type="button" data-bvs-idx="${idx}" title="${esc(it.word)} — ${esc(it.meaning)}"
            style="min-width:34px;height:30px;padding:0 7px;border-radius:8px;font-size:0.75rem;font-weight:700;cursor:pointer;border:1.5px solid ${isCur ? track.color : (modeOk ? '#10b981' : 'var(--border-subtle)')};background:${isCur ? track.color : (modeOk ? 'rgba(16,185,129,0.12)' : 'var(--bg-surface)')};color:${isCur ? '#fff' : (modeOk ? '#059669' : 'var(--ink-secondary)')};">
            ${modeOk && !isCur ? '✓' : idx + 1}
          </button>
        `;
      }).join('');

      // Build Mode Body
      let bodyHtml = '';
      if (activeMode === 'learn') {
        const highlightedSentence = cloze.found
          ? `${esc(cloze.before)}<strong style="color:${track.color};background:${track.color}18;padding:1px 6px;border-radius:6px;">${esc(cloze.expected)}</strong>${esc(cloze.after)}`
          : esc(item.sentence);

        bodyHtml = `
          <div class="card flex-col gap-4" style="border-top:3px solid ${track.color};">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge" style="background:${track.color}1a;color:${track.color};border:1px solid ${track.color}44;">${track.icon} Band ${esc(track.band)}</span>
                <span class="badge">${esc(item.topic)}</span>
                <span class="badge">${esc(item.pos)}</span>
                ${itemDone.learn ? '<span class="badge badge-green">✓ Đã thuộc</span>' : ''}
              </div>
              <div class="flex items-center gap-2">
                <button type="button" class="btn btn-sm ${accent === 'en-GB' ? 'btn-primary' : ''}" data-bvs-acc="en-GB">🇬🇧 UK</button>
                <button type="button" class="btn btn-sm ${accent === 'en-US' ? 'btn-primary' : ''}" data-bvs-acc="en-US">🇺🇸 US</button>
              </div>
            </div>

            <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;">
              <div>
                <div style="font-size:1.85rem;font-weight:800;letter-spacing:-0.02em;color:var(--ink-primary);line-height:1.15;">${esc(item.word)}</div>
                <div class="mono text-sm text-muted" style="margin-top:4px;">${esc(item.ipa)} · (${esc(item.pos)})</div>
                <div style="font-size:1.05rem;font-weight:600;color:var(--ink-primary);margin-top:8px;">🇻🇳 ${esc(item.meaning)}</div>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" id="bvs-speak-word">🔊 Nghe từ</button>
                <button type="button" class="btn btn-sm" id="bvs-speak-word-slow">🐢 Chậm 0.72×</button>
              </div>
            </div>

            <div style="padding:12px 14px;border-radius:10px;background:var(--bg-subtle, rgba(148,163,184,0.08));border:1px solid var(--border-subtle);">
              <div class="flex items-center justify-between gap-2 flex-wrap mb-1">
                <span class="text-xs font-semibold text-muted">📖 VÍ DỤ TRONG NGỮ CẢNH THẬT (IELTS)</span>
                <div class="flex gap-1">
                  <button type="button" class="btn btn-sm btn-ghost" id="bvs-speak-sent">🔊 Nghe câu</button>
                  <button type="button" class="btn btn-sm btn-ghost" id="bvs-speak-sent-slow">🐢 Chậm</button>
                </div>
              </div>
              <div style="font-size:1rem;line-height:1.55;color:var(--ink-primary);">${highlightedSentence}</div>
              <div class="text-sm text-muted mt-1">→ ${esc(item.sentenceVi)}</div>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">
              <div style="padding:10px 12px;border-radius:10px;border:1px solid var(--border-subtle);">
                <div class="text-xs font-semibold text-muted mb-1">🔗 Collocations ăn điểm</div>
                <div class="flex gap-1 flex-wrap">
                  ${(item.collocations || []).map((c) => `<span class="badge badge-blue">${esc(c)}</span>`).join('')}
                </div>
              </div>
              <div style="padding:10px 12px;border-radius:10px;border:1px solid var(--border-subtle);">
                <div class="text-xs font-semibold text-muted mb-1">⬆ Nâng cấp lên Band cao hơn</div>
                <div class="text-sm font-semibold" style="color:${track.color};">${esc(item.upgrade || '—')}</div>
              </div>
            </div>

            <div style="padding:10px 12px;border-radius:10px;background:rgba(245,158,11,0.09);border:1px solid rgba(245,158,11,0.28);font-size:0.86rem;">
              <strong>💡 Mẹo tránh lỗi &amp; ghi nhớ:</strong> ${esc(item.tip)}
            </div>

            <div class="flex items-center justify-between flex-wrap gap-2 pt-2" style="border-top:1px solid var(--border-subtle);">
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" id="bvs-mark-learned">${itemDone.learn ? '✓ Đã thuộc (Ôn lại +SRS)' : '✓ Đã thuộc từ này (+SRS)'}</button>
                <button type="button" class="btn btn-sm ${isDiff ? 'badge-amber' : ''}" id="bvs-toggle-diff">${isDiff ? '★ Đã đánh dấu khó' : '☆ Lưu từ khó'}</button>
                <button type="button" class="btn btn-sm" id="bvs-jump-cloze">✍ Luyện điền câu từ này →</button>
              </div>
              <div class="flex gap-2">
                <button type="button" class="btn btn-sm" id="bvs-prev">← Trước</button>
                <button type="button" class="btn btn-sm btn-primary" id="bvs-next">Tiếp →</button>
              </div>
            </div>
          </div>
        `;
      } else if (activeMode === 'cloze') {
        const fb = lastFeedback && lastFeedback.mode === 'cloze' && lastFeedback.itemId === item.id ? lastFeedback : null;
        const blankDisplay = `<span style="display:inline-block;min-width:110px;padding:1px 10px;margin:0 3px;border-bottom:2.5px dashed ${track.color};background:${track.color}14;border-radius:6px;text-align:center;font-weight:700;color:${track.color};">${fb ? esc(cloze.expected) : '________'}</span>`;
        const sentenceMaskedHtml = `${esc(cloze.before)}${blankDisplay}${esc(cloze.after)}`;
        const needsInflect = cloze.expected.toLowerCase() !== item.word.toLowerCase();

        bodyHtml = `
          <div class="card flex-col gap-4" style="border-top:3px solid ${track.color};">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge" style="background:${track.color}1a;color:${track.color};border:1px solid ${track.color}44;">✍ Điền từ vào câu · Band ${esc(track.band)}</span>
                <span class="badge">${esc(item.pos)}</span>
                <span class="badge">${esc(item.topic)}</span>
                ${itemDone.cloze ? '<span class="badge badge-green">✓ Đã vượt qua</span>' : ''}
              </div>
              <span class="text-xs text-muted">Câu ${itemIdx + 1}/${items.length}</span>
            </div>

            <div style="padding:16px;border-radius:12px;background:var(--bg-subtle, rgba(148,163,184,0.08));border:1px solid var(--border-subtle);">
              <div style="font-size:1.12rem;line-height:1.7;font-weight:600;color:var(--ink-primary);">${sentenceMaskedHtml}</div>
              <div class="text-sm text-muted mt-2">🇻🇳 <strong>Nghĩa câu:</strong> ${esc(item.sentenceVi)}</div>
              <div class="text-xs text-muted mt-1">🎯 <strong>Từ cần điền:</strong> ${esc(item.meaning)} (${esc(item.pos)})${needsInflect ? ' · <em>Chú ý chia đúng thì/số nhiều trong câu</em>' : ''}</div>
            </div>

            <div class="flex gap-2 flex-wrap items-center">
              <button type="button" class="btn btn-sm" id="bvs-cloze-hint">${showHint ? '🙈 Ẩn gợi ý' : '💡 Gợi ý chữ đầu'}</button>
              <button type="button" class="btn btn-sm" id="bvs-cloze-audio">🔊 Nghe câu hỗ trợ</button>
              <button type="button" class="btn btn-sm" id="bvs-cloze-audio-slow">🐢 Chậm 0.72×</button>
              ${showHint ? `<span class="badge badge-amber mono">${esc(makeHintMask(cloze.expected))} · ${esc(item.ipa)}</span>` : ''}
            </div>

            <form id="bvs-cloze-form" class="flex gap-2 flex-wrap items-center">
              <input type="text" id="bvs-cloze-input" class="input" autocomplete="off" spellcheck="false"
                placeholder="Gõ từ tiếng Anh điền vào chỗ trống..."
                value="${fb ? esc(fb.userText || '') : ''}"
                style="flex:1;min-width:210px;font-size:1rem;font-weight:600;" />
              <button type="submit" class="btn btn-primary" id="bvs-cloze-submit">✓ Kiểm tra</button>
              <button type="button" class="btn" id="bvs-cloze-reveal">👁 Xem đáp án</button>
            </form>

            ${fb ? renderClozeFeedback(fb, track, item, cloze) : ''}

            <div class="flex items-center justify-between flex-wrap gap-2 pt-2" style="border-top:1px solid var(--border-subtle);">
              <button type="button" class="btn btn-sm" id="bvs-jump-dict">🎧 Chuyển sang Nghe điền câu này →</button>
              <div class="flex gap-2">
                <button type="button" class="btn btn-sm" id="bvs-prev">← Câu trước</button>
                <button type="button" class="btn btn-sm btn-primary" id="bvs-next">Câu tiếp →</button>
              </div>
            </div>
          </div>
        `;
      } else {
        // Mode 3: Listening Dictation (gap or full sentence)
        const fb = lastFeedback && lastFeedback.mode === `dict-${dictSubMode}` && lastFeedback.itemId === item.id ? lastFeedback : null;
        const blankDisplay = `<span style="display:inline-block;min-width:110px;padding:1px 10px;margin:0 3px;border-bottom:2.5px dashed ${track.color};background:${track.color}14;border-radius:6px;text-align:center;font-weight:700;color:${track.color};">${fb ? esc(cloze.expected) : '________'}</span>`;

        bodyHtml = `
          <div class="card flex-col gap-4" style="border-top:3px solid ${track.color};">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="badge" style="background:${track.color}1a;color:${track.color};border:1px solid ${track.color}44;">🎧 Nghe điền câu · Band ${esc(track.band)}</span>
                ${itemDone.dictation ? '<span class="badge badge-green">✓ Đã đạt nghe điền</span>' : ''}
              </div>
              <div class="flex gap-1 flex-wrap">
                <button type="button" class="btn btn-sm ${dictSubMode === 'gap' ? 'btn-primary' : ''}" data-dict-sub="gap">🎯 Nghe điền từ (A0→6.5)</button>
                <button type="button" class="btn btn-sm ${dictSubMode === 'full' ? 'btn-primary' : ''}" data-dict-sub="full">✍ Nghe chép nguyên câu (6.5→8.5)</button>
              </div>
            </div>

            <div style="padding:14px 16px;border-radius:12px;background:linear-gradient(135deg, ${track.color}16, rgba(99,102,241,0.08));border:1px solid ${track.color}38;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
              <div>
                <div style="font-weight:700;font-size:0.95rem;color:var(--ink-primary);">
                  ${dictSubMode === 'gap' ? '🎧 Bấm Nghe cả câu rồi điền từ còn thiếu vào chỗ trống' : '🎧 Bấm Nghe rồi gõ lại nguyên câu tiếng Anh (không nhìn chữ)'}
                </div>
                <div class="text-xs text-muted mt-1">Gợi ý: Nghe tốc độ chuẩn (0.95×) trước 2 lần; nếu nghe không kịp hãy dùng nút 🐢 Chậm 0.72×.</div>
              </div>
              <div class="flex gap-2 flex-wrap">
                <button type="button" class="btn btn-sm btn-primary" id="bvs-dict-play">🔊 Nghe chuẩn (0.95×)</button>
                <button type="button" class="btn btn-sm" id="bvs-dict-slow">🐢 Nghe chậm (0.72×)</button>
                <button type="button" class="btn btn-sm ${accent === 'en-GB' ? 'btn-primary' : ''}" data-bvs-acc="en-GB">UK</button>
                <button type="button" class="btn btn-sm ${accent === 'en-US' ? 'btn-primary' : ''}" data-bvs-acc="en-US">US</button>
              </div>
            </div>

            ${dictSubMode === 'gap' ? `
              <div style="padding:14px;border-radius:10px;background:var(--bg-subtle, rgba(148,163,184,0.08));border:1px solid var(--border-subtle);font-size:1.06rem;line-height:1.7;font-weight:600;">
                ${esc(cloze.before)}${blankDisplay}${esc(cloze.after)}
              </div>
            ` : `
              <div class="text-xs text-muted">
                Số từ trong câu: <strong>${tokenizeSentence(item.sentence).length} từ</strong> · Từ khóa trọng tâm thuộc chủ đề <strong>${esc(item.topic)}</strong>.
              </div>
            `}

            <div class="flex gap-2 flex-wrap items-center">
              <button type="button" class="btn btn-sm" id="bvs-dict-toggle-vi">${showViInDict ? '🙈 Ẩn nghĩa tiếng Việt' : '🇻🇳 Xem gợi ý nghĩa câu'}</button>
              ${showViInDict ? `<span class="text-sm text-muted">→ ${esc(item.sentenceVi)}</span>` : ''}
            </div>

            <form id="bvs-dict-form" class="flex-col gap-2">
              ${dictSubMode === 'gap'
                ? `<div class="flex gap-2 flex-wrap">
                     <input type="text" id="bvs-dict-input" class="input" autocomplete="off" spellcheck="false"
                       placeholder="Nghe và gõ từ còn thiếu..."
                       value="${fb ? esc(fb.userText || '') : ''}"
                       style="flex:1;min-width:210px;font-size:1rem;font-weight:600;" />
                     <button type="submit" class="btn btn-primary" id="bvs-dict-submit">✓ Chấm nghe điền</button>
                     <button type="button" class="btn" id="bvs-dict-reveal">👁 Xem đáp án</button>
                   </div>`
                : `<textarea id="bvs-dict-input" class="input" rows="3" autocomplete="off" spellcheck="false"
                     placeholder="Gõ lại toàn bộ câu bạn nghe được (không cần lo dấu câu)..."
                     style="width:100%;font-size:0.98rem;line-height:1.5;resize:vertical;">${fb ? esc(fb.userText || '') : ''}</textarea>
                   <div class="flex gap-2 flex-wrap">
                     <button type="submit" class="btn btn-primary" id="bvs-dict-submit">✓ Chấm &amp; So từng từ</button>
                     <button type="button" class="btn" id="bvs-dict-reveal">👁 Xem đáp án chuẩn</button>
                   </div>`
              }
            </form>

            ${fb ? renderDictationFeedback(fb, track, item, cloze, dictSubMode) : ''}

            <div class="flex items-center justify-between flex-wrap gap-2 pt-2" style="border-top:1px solid var(--border-subtle);">
              <button type="button" class="btn btn-sm" id="bvs-jump-learn">📚 Quay lại thẻ từ vựng</button>
              <div class="flex gap-2">
                <button type="button" class="btn btn-sm" id="bvs-prev">← Câu trước</button>
                <button type="button" class="btn btn-sm btn-primary" id="bvs-next">Câu tiếp →</button>
              </div>
            </div>
          </div>
        `;
      }

      mountEl.innerHTML = `
        <div class="flex-col gap-4" id="bvs-root">
          <!-- Header & Overall 6-Band Progress -->
          <div class="card flex-col gap-3" style="padding:14px 16px;">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 style="margin:0;font-size:1.05rem;font-weight:800;color:var(--ink-primary);">🎯 Lộ trình Từ vựng · Điền câu · Nghe điền theo Band (A0 → IELTS 8.5)</h3>
                <p class="text-xs text-muted" style="margin:3px 0 0;">Chọn đúng Band hiện tại để học từ mới trong ngữ cảnh thật, điền từ vào câu, nghe chép chính tả và xem ngay đáp án sửa lỗi chi tiết.</p>
              </div>
              <span class="badge badge-blue">Tiến độ 6 Band: ${totalAllMastered}/${totalAllItems} từ</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(138px,1fr));gap:8px;" role="tablist" aria-label="Chọn trình độ Band IELTS">
              ${bandCardsHtml}
            </div>

            <div style="padding:10px 12px;border-radius:10px;background:${track.color}12;border:1px solid ${track.color}33;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
              <div class="text-xs" style="color:var(--ink-primary);line-height:1.5;">
                <strong>${track.icon} ${esc(track.title)} (${esc(track.cefr)}):</strong> ${esc(track.goal)}
              </div>
              <div class="flex gap-2 flex-wrap text-xs">
                <span class="badge">📚 Thuộc: ${stats.learned}/${stats.total}</span>
                <span class="badge">✍ Điền câu: ${stats.clozed}/${stats.total}</span>
                <span class="badge">🎧 Nghe điền: ${stats.dictated}/${stats.total}</span>
              </div>
            </div>
          </div>

          <!-- 3 Daily Modes + Item Navigator -->
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex gap-2 flex-wrap" role="tablist" aria-label="Chế độ luyện theo Band">
              <button type="button" class="btn btn-sm ${activeMode === 'learn' ? 'btn-primary' : ''}" data-bvs-mode="learn">1. 📚 Học từ mới (${stats.learned}/${stats.total})</button>
              <button type="button" class="btn btn-sm ${activeMode === 'cloze' ? 'btn-primary' : ''}" data-bvs-mode="cloze">2. ✍ Điền từ vào câu (${stats.clozed}/${stats.total})</button>
              <button type="button" class="btn btn-sm ${activeMode === 'dictation' ? 'btn-primary' : ''}" data-bvs-mode="dictation">3. 🎧 Nghe điền câu (${stats.dictated}/${stats.total})</button>
            </div>
          </div>

          <div class="flex gap-1 flex-wrap" aria-label="Chọn từ số 1 đến ${items.length}">
            ${itemPillsHtml}
          </div>

          ${bodyHtml}
        </div>
      `;

      bindEvents(track, item, cloze);
    }

    function renderClozeFeedback(fb, track, item, cloze) {
      const highlighted = `${esc(cloze.before)}<strong style="color:#059669;background:rgba(16,185,129,0.16);padding:1px 6px;border-radius:6px;">${esc(cloze.expected)}</strong>${esc(cloze.after)}`;
      if (fb.status === 'exact' || fb.status === 'stem') {
        return `
          <div class="feedback-block correct-box flex-col gap-2" id="bvs-feedback-box">
            <div style="font-weight:800;font-size:0.98rem;">
              ${fb.status === 'exact'
                ? `✓ Chính xác tuyệt đối! "${esc(cloze.expected)}" (${esc(item.ipa)})`
                : `✓ Đúng gốc từ "${esc(item.word)}"! Lưu ý chia dạng trong câu này là "${esc(cloze.expected)}" (${esc(item.ipa)})`}
            </div>
            <div class="text-sm"><strong>Câu hoàn chỉnh:</strong> ${highlighted}</div>
            <div class="text-xs"><strong>Collocations:</strong> ${(item.collocations || []).map(esc).join(' · ')} · <strong>Mẹo:</strong> ${esc(item.tip)}</div>
            <div class="flex gap-2 flex-wrap mt-1">
              <button type="button" class="btn btn-sm" id="bvs-fb-speak">🔊 Nghe câu hoàn chỉnh</button>
              <button type="button" class="btn btn-sm btn-primary" id="bvs-fb-next">Sang câu tiếp theo →</button>
            </div>
          </div>
        `;
      }
      return `
        <div class="feedback-block wrong-box flex-col gap-2" id="bvs-feedback-box">
          <div style="font-weight:800;font-size:0.98rem;">
            ${fb.revealed ? '👁 Đã mở đáp án chuẩn — Xem kỹ để ghi nhớ!' : '✕ Chưa chính xác — Đáp án chuẩn &amp; giải thích chi tiết (đã lưu vào Sổ lỗi sai)'}
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:0.92rem;">
            <span>Bạn nhập: <strong style="color:#dc2626;text-decoration:line-through;">${esc(fb.userText || '(bỏ trống)')}</strong></span>
            <span>→ Đáp án đúng: <strong style="color:#059669;font-size:1.05rem;">${esc(cloze.expected)}</strong> <span class="mono text-xs">${esc(item.ipa)}</span></span>
          </div>
          <div class="text-sm"><strong>Câu chuẩn:</strong> ${highlighted}</div>
          <div class="text-sm"><strong>Nghĩa:</strong> ${esc(item.meaning)} — <em>${esc(item.sentenceVi)}</em></div>
          <div class="text-xs"><strong>Collocations:</strong> ${(item.collocations || []).map(esc).join(' · ')} · <strong>💡 Lưu ý:</strong> ${esc(item.tip)}</div>
          <div class="flex gap-2 flex-wrap mt-1">
            <button type="button" class="btn btn-sm" id="bvs-fb-speak">🔊 Nghe câu chuẩn</button>
            <button type="button" class="btn btn-sm" id="bvs-fb-retry">🔄 Gõ lại cho nhớ</button>
            <button type="button" class="btn btn-sm btn-primary" id="bvs-fb-next">Câu tiếp theo →</button>
          </div>
        </div>
      `;
    }

    function renderDictationFeedback(fb, track, item, cloze, subMode) {
      const highlighted = `${esc(cloze.before)}<strong style="color:#059669;background:rgba(16,185,129,0.16);padding:1px 6px;border-radius:6px;">${esc(cloze.expected)}</strong>${esc(cloze.after)}`;
      if (subMode === 'gap') {
        return renderClozeFeedback(fb, track, item, cloze);
      }
      const d = fb.diff || { tokens: [], pct: 0, matched: 0, total: 0 };
      const passed = fb.status === 'exact';
      const diffChips = d.tokens.map((t) => {
        if (t.status === 'ok') {
          return `<span style="display:inline-block;padding:2px 7px;margin:2px;border-radius:6px;background:rgba(16,185,129,0.16);color:#047857;font-weight:600;">${esc(t.expected)}</span>`;
        }
        if (t.status === 'miss') {
          return `<span style="display:inline-block;padding:2px 7px;margin:2px;border-radius:6px;background:rgba(239,68,68,0.15);color:#b91c1c;font-weight:700;border:1px dashed #ef4444;">+${esc(t.expected)}</span>`;
        }
        return `<span style="display:inline-block;padding:2px 7px;margin:2px;border-radius:6px;background:rgba(245,158,11,0.16);color:#92400e;text-decoration:line-through;">${esc(t.got)}</span>`;
      }).join('');

      return `
        <div class="feedback-block ${passed ? 'correct-box' : 'wrong-box'} flex-col gap-2" id="bvs-feedback-box">
          <div style="font-weight:800;font-size:0.98rem;">
            ${fb.revealed
              ? '👁 Đáp án nguyên câu chuẩn'
              : passed
                ? `✓ Xuất sắc! Độ chính xác ${d.pct}% (${d.matched}/${d.total} từ)`
                : `✕ Độ chính xác ${d.pct}% (${d.matched}/${d.total} từ) — Xem so sánh từng từ bên dưới (đã lưu Sổ lỗi sai)`}
          </div>
          ${!fb.revealed ? `
            <div style="padding:8px 10px;border-radius:8px;background:var(--bg-surface);border:1px solid var(--border-subtle);line-height:1.9;">
              <div class="text-xs text-muted mb-1">So sánh từng từ (Xanh = Đúng · <span style="color:#b91c1c;">Đỏ +từ = Thiếu/Sai</span> · <span style="color:#92400e;">Gạch ngang = Dư</span>):</div>
              <div>${diffChips}</div>
            </div>
          ` : ''}
          <div class="text-sm"><strong>Đáp án chuẩn:</strong> ${highlighted}</div>
          <div class="text-sm"><strong>Từ khóa Band ${esc(track.band)}:</strong> <strong>${esc(item.word)}</strong> <span class="mono text-xs">${esc(item.ipa)}</span> — ${esc(item.meaning)}</div>
          <div class="text-xs"><strong>Dịch tiếng Việt:</strong> ${esc(item.sentenceVi)}</div>
          <div class="flex gap-2 flex-wrap mt-1">
            <button type="button" class="btn btn-sm" id="bvs-fb-speak-slow">🐢 Nghe lại chậm 0.72×</button>
            <button type="button" class="btn btn-sm" id="bvs-fb-retry">🔄 Nghe chép lại</button>
            <button type="button" class="btn btn-sm btn-primary" id="bvs-fb-next">Câu tiếp theo →</button>
          </div>
        </div>
      `;
    }

    function bindEvents(track, item, cloze) {
      // Switch Band Track
      mountEl.querySelectorAll('[data-bvs-track]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.LexiApp.speech) window.LexiApp.speech.stop();
          activeTrackId = btn.getAttribute('data-bvs-track');
          itemIdx = 0;
          showHint = false;
          showViInDict = false;
          lastFeedback = null;
          paint();
        });
      });

      // Switch Mode (learn / cloze / dictation)
      mountEl.querySelectorAll('[data-bvs-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.LexiApp.speech) window.LexiApp.speech.stop();
          activeMode = btn.getAttribute('data-bvs-mode');
          showHint = false;
          lastFeedback = null;
          paint();
        });
      });

      // Jump to specific item #1..#14
      mountEl.querySelectorAll('[data-bvs-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (window.LexiApp.speech) window.LexiApp.speech.stop();
          itemIdx = Number(btn.getAttribute('data-bvs-idx')) || 0;
          showHint = false;
          lastFeedback = null;
          paint();
        });
      });

      // Accent switch UK/US
      mountEl.querySelectorAll('[data-bvs-acc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          accent = btn.getAttribute('data-bvs-acc');
          if (store.updateProfile) store.updateProfile({ accent });
          paint();
        });
      });

      // Prev / Next
      const prevBtn = mountEl.querySelector('#bvs-prev');
      const nextBtn = mountEl.querySelector('#bvs-next');
      if (prevBtn) prevBtn.addEventListener('click', () => { itemIdx -= 1; showHint = false; lastFeedback = null; paint(); });
      if (nextBtn) nextBtn.addEventListener('click', () => { itemIdx += 1; showHint = false; lastFeedback = null; paint(); });

      // Mode 1: Learn buttons
      const spWord = mountEl.querySelector('#bvs-speak-word');
      if (spWord) spWord.addEventListener('click', () => speakText(item.word, 0.95));
      const spWordSlow = mountEl.querySelector('#bvs-speak-word-slow');
      if (spWordSlow) spWordSlow.addEventListener('click', () => speakText(item.word, 0.7));
      const spSent = mountEl.querySelector('#bvs-speak-sent');
      if (spSent) spSent.addEventListener('click', () => speakText(item.sentence, 0.94));
      const spSentSlow = mountEl.querySelector('#bvs-speak-sent-slow');
      if (spSentSlow) spSentSlow.addEventListener('click', () => speakText(item.sentence, 0.72));

      const learnBtn = mountEl.querySelector('#bvs-mark-learned');
      if (learnBtn) {
        learnBtn.addEventListener('click', () => {
          if (store.markBandVocabDone) store.markBandVocabDone(item.id, 'learn', `${track.band}: ${item.word}`);
          if (store.reviewWord) store.reviewWord(item.id, 2);
          if (window.LexiApp.ui) window.LexiApp.ui.toast(`Đã ghi nhớ "${item.word}" (Band ${track.band}) vào SRS!`, 'success');
          paint();
        });
      }
      const diffBtn = mountEl.querySelector('#bvs-toggle-diff');
      if (diffBtn) {
        diffBtn.addEventListener('click', () => {
          if (store.toggleDifficultVocab) store.toggleDifficultVocab(item.id);
          paint();
        });
      }
      const jumpCloze = mountEl.querySelector('#bvs-jump-cloze');
      if (jumpCloze) jumpCloze.addEventListener('click', () => { activeMode = 'cloze'; showHint = false; lastFeedback = null; paint(); });

      // Mode 2: Cloze events
      const clozeHint = mountEl.querySelector('#bvs-cloze-hint');
      if (clozeHint) clozeHint.addEventListener('click', () => { showHint = !showHint; paint(); });
      const clozeAud = mountEl.querySelector('#bvs-cloze-audio');
      if (clozeAud) clozeAud.addEventListener('click', () => speakText(item.sentence, 0.94));
      const clozeAudSlow = mountEl.querySelector('#bvs-cloze-audio-slow');
      if (clozeAudSlow) clozeAudSlow.addEventListener('click', () => speakText(item.sentence, 0.72));

      const clozeForm = mountEl.querySelector('#bvs-cloze-form');
      if (clozeForm) {
        clozeForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const inp = mountEl.querySelector('#bvs-cloze-input');
          const val = (inp ? inp.value : '').trim();
          const normVal = normalizeWord(val);
          const normExp = normalizeWord(cloze.expected);
          const normBase = normalizeWord(item.word);
          if (!normVal) {
            if (window.LexiApp.ui) window.LexiApp.ui.toast('Hãy nhập từ vào chỗ trống hoặc bấm "Xem đáp án".');
            return;
          }
          if (normVal === normExp) {
            lastFeedback = { mode: 'cloze', itemId: item.id, status: 'exact', userText: val, revealed: false };
            if (store.markBandVocabDone) store.markBandVocabDone(item.id, 'cloze', `${track.band}: ${item.word}`);
            if (store.recordVocabQuizResult) store.recordVocabQuizResult(1, 1);
            if (store.reviewWord) store.reviewWord(item.id, 3);
          } else if (normVal === normBase) {
            lastFeedback = { mode: 'cloze', itemId: item.id, status: 'stem', userText: val, revealed: false };
            if (store.markBandVocabDone) store.markBandVocabDone(item.id, 'cloze', `${track.band}: ${item.word}`);
            if (store.recordVocabQuizResult) store.recordVocabQuizResult(1, 1);
          } else {
            lastFeedback = { mode: 'cloze', itemId: item.id, status: 'wrong', userText: val, revealed: false };
            if (store.recordVocabQuizResult) store.recordVocabQuizResult(0, 1);
            recordBandMistake(store, track, item, 'cloze', val, cloze.expected);
          }
          paint();
        });
      }
      const clozeReveal = mountEl.querySelector('#bvs-cloze-reveal');
      if (clozeReveal) {
        clozeReveal.addEventListener('click', () => {
          const inp = mountEl.querySelector('#bvs-cloze-input');
          const val = (inp ? inp.value : '').trim();
          lastFeedback = { mode: 'cloze', itemId: item.id, status: 'wrong', userText: val, revealed: true };
          recordBandMistake(store, track, item, 'cloze', val, cloze.expected);
          paint();
        });
      }
      const jumpDict = mountEl.querySelector('#bvs-jump-dict');
      if (jumpDict) jumpDict.addEventListener('click', () => { activeMode = 'dictation'; lastFeedback = null; paint(); });

      // Mode 3: Dictation events
      mountEl.querySelectorAll('[data-dict-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          dictSubMode = btn.getAttribute('data-dict-sub');
          lastFeedback = null;
          paint();
        });
      });
      const dictPlay = mountEl.querySelector('#bvs-dict-play');
      if (dictPlay) dictPlay.addEventListener('click', () => speakText(item.sentence, 0.94));
      const dictSlow = mountEl.querySelector('#bvs-dict-slow');
      if (dictSlow) dictSlow.addEventListener('click', () => speakText(item.sentence, 0.72));
      const dictToggleVi = mountEl.querySelector('#bvs-dict-toggle-vi');
      if (dictToggleVi) dictToggleVi.addEventListener('click', () => { showViInDict = !showViInDict; paint(); });
      const jumpLearn = mountEl.querySelector('#bvs-jump-learn');
      if (jumpLearn) jumpLearn.addEventListener('click', () => { activeMode = 'learn'; lastFeedback = null; paint(); });

      const dictForm = mountEl.querySelector('#bvs-dict-form');
      if (dictForm) {
        dictForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const inp = mountEl.querySelector('#bvs-dict-input');
          const val = (inp ? inp.value : '').trim();
          if (!val) {
            if (window.LexiApp.ui) window.LexiApp.ui.toast('Hãy bấm Nghe rồi gõ câu trả lời, hoặc bấm "Xem đáp án".');
            return;
          }
          if (dictSubMode === 'gap') {
            const normVal = normalizeWord(val);
            const normExp = normalizeWord(cloze.expected);
            const normBase = normalizeWord(item.word);
            if (normVal === normExp || normVal === normBase) {
              lastFeedback = { mode: 'dict-gap', itemId: item.id, status: normVal === normExp ? 'exact' : 'stem', userText: val, revealed: false };
              if (store.markBandVocabDone) store.markBandVocabDone(item.id, 'dictation', `${track.band}: ${item.word}`);
              if (store.recordVocabQuizResult) store.recordVocabQuizResult(1, 1);
            } else {
              lastFeedback = { mode: 'dict-gap', itemId: item.id, status: 'wrong', userText: val, revealed: false };
              if (store.recordVocabQuizResult) store.recordVocabQuizResult(0, 1);
              recordBandMistake(store, track, item, 'dictation', val, cloze.expected);
            }
          } else {
            const diff = diffSentences(item.sentence, val);
            const passed = diff.pct >= 85;
            lastFeedback = { mode: 'dict-full', itemId: item.id, status: passed ? 'exact' : 'wrong', userText: val, diff, revealed: false };
            if (passed) {
              if (store.markBandVocabDone) store.markBandVocabDone(item.id, 'dictation', `${track.band}: ${item.word}`);
              if (store.recordVocabQuizResult) store.recordVocabQuizResult(1, 1);
            } else {
              if (store.recordVocabQuizResult) store.recordVocabQuizResult(0, 1);
              recordBandMistake(store, track, item, 'dictation', val, item.sentence);
            }
          }
          paint();
        });
      }
      const dictReveal = mountEl.querySelector('#bvs-dict-reveal');
      if (dictReveal) {
        dictReveal.addEventListener('click', () => {
          const inp = mountEl.querySelector('#bvs-dict-input');
          const val = (inp ? inp.value : '').trim();
          lastFeedback = { mode: `dict-${dictSubMode}`, itemId: item.id, status: 'wrong', userText: val, diff: null, revealed: true };
          recordBandMistake(store, track, item, 'dictation', val, dictSubMode === 'gap' ? cloze.expected : item.sentence);
          paint();
        });
      }

      // Feedback action buttons
      const fbSpeak = mountEl.querySelector('#bvs-fb-speak');
      if (fbSpeak) fbSpeak.addEventListener('click', () => speakText(item.sentence, 0.94));
      const fbSpeakSlow = mountEl.querySelector('#bvs-fb-speak-slow');
      if (fbSpeakSlow) fbSpeakSlow.addEventListener('click', () => speakText(item.sentence, 0.72));
      const fbRetry = mountEl.querySelector('#bvs-fb-retry');
      if (fbRetry) {
        fbRetry.addEventListener('click', () => {
          lastFeedback = null;
          paint();
          const inp = mountEl.querySelector('#bvs-cloze-input') || mountEl.querySelector('#bvs-dict-input');
          if (inp) { inp.value = ''; inp.focus(); }
        });
      }
      const fbNext = mountEl.querySelector('#bvs-fb-next');
      if (fbNext) fbNext.addEventListener('click', () => { itemIdx += 1; showHint = false; lastFeedback = null; paint(); });
    }

    paint();
  }

  window.LexiApp.components.ieltsBandVocabStudio = { render };
})();
