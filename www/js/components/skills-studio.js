window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  let activeTimer = null;
  let activeRecognition = null;

  function stopExtras() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    if (activeRecognition) {
      try { activeRecognition.stop(); } catch (e) { /* ignore */ }
      activeRecognition = null;
    }
    if (window.LexiApp.speech) window.LexiApp.speech.stop();
    if (window.LexiApp.components && window.LexiApp.components.quizEngine) {
      window.LexiApp.components.quizEngine.cleanup();
    }
  }

  function countWords(text) {
    const clean = (text || '').trim();
    if (!clean) return 0;
    return clean.split(/\s+/).filter(Boolean).length;
  }

  function normalizeTokens(text) {
    return (text || '')
      .toLowerCase()
      .replace(/[.,!?;:"'()—–-]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
  }

  function analyzeDictation(target, input) {
    const tTokens = normalizeTokens(target);
    const uTokens = normalizeTokens(input);
    const uUsed = new Array(uTokens.length).fill(false);

    let matches = 0;
    const targetResult = tTokens.map((word) => {
      const foundIdx = uTokens.findIndex((uw, i) => !uUsed[i] && uw === word);
      if (foundIdx !== -1) {
        uUsed[foundIdx] = true;
        matches += 1;
        return { word, ok: true };
      }
      return { word, ok: false };
    });

    const extra = uTokens.filter((_, i) => !uUsed[i]);
    const accuracy = tTokens.length ? Math.round((matches / tTokens.length) * 100) : 0;
    return { accuracy, targetResult, extra, matches, total: tTokens.length };
  }

  function buildWordListenQuestions(items) {
    return items.map((it, idx) => {
      const rawOpts = [it.word, ...it.distractors];
      // Deterministic shuffle
      const correctPos = (idx * 3 + 1) % rawOpts.length;
      const ordered = [];
      let dIdx = 0;
      for (let i = 0; i < rawOpts.length; i++) {
        if (i === correctPos) ordered.push(it.word);
        else ordered.push(it.distractors[dIdx++]);
      }
      const optionExplanations = ordered.map((w) => {
        if (w === it.word) {
          return `Đúng: "${it.word}" (${it.ipa}) nghĩa là "${it.meaning}". ${it.pairNote}`;
        }
        const dm = (it.distractorMeanings && it.distractorMeanings[w]) || 'từ gây nhiễu gần âm';
        return `Sai: "${w}" nghĩa là ${dm}, không phải từ bạn vừa nghe "${it.word}" (${it.ipa}).`;
      });
      return {
        id: `wl-q-${it.id}`,
        category: 'listening',
        topic: `Nghe từ · Band ${it.band}`,
        audioWord: it.word,
        prompt: `Bấm "🔊 Nghe từ" bên trên rồi chọn đúng từ bạn vừa nghe (gợi ý nghĩa: ${it.meaning}):`,
        options: ordered,
        correctIndex: correctPos,
        optionExplanations,
        ruleSummary: `${it.word} ${it.ipa} — ${it.pairNote}`,
        ieltsTip: 'Nghe kỹ nguyên âm dài/ngắn (/iː/ vs /ɪ/), âm câm (hour, receipt, subtle, paradigm) và trọng âm (-teen vs -ty).',
        stageLevel: it.stageId
      };
    });
  }

  function analyzeWriting(text, minWords) {
    const raw = (text || '').trim();
    const words = countWords(raw);
    const sentences = raw ? raw.split(/[.!?]+/).filter((s) => s.trim().length > 2).length : 0;
    const lower = raw.toLowerCase();
    const tokens = normalizeTokens(raw);
    const uniqueTokens = new Set(tokens);
    const lexicalDiversity = tokens.length ? Math.round((uniqueTokens.size / tokens.length) * 100) : 0;

    const issues = [];
    const upgrades = [];
    const strengths = [];

    if (words < minWords) {
      issues.push(`Độ dài hiện tại là <strong>${words} từ</strong> (chưa đạt mức tối thiểu <strong>${minWords} từ</strong> của đề bài).`);
    } else {
      strengths.push(`Đạt yêu cầu độ dài: <strong>${words} / ${minWords}+ từ</strong> (${sentences} câu).`);
    }

    const trapRules = [
      { re: /\bdespite of\b/i, msg: 'Lỗi <strong>"despite of"</strong> → đổi thành <strong>"despite"</strong> (không có "of") hoặc <strong>"in spite of"</strong>.' },
      { re: /\bmore\s+(better|easier|cheaper|faster|harder|bigger|smaller)\b/i, msg: 'Lỗi so sánh kép <strong>"more + adj-er"</strong> → chỉ giữ <strong>adj-er</strong> hoặc thêm "far/much" phía trước.' },
      { re: /\binformations\b/i, msg: '<strong>"informations"</strong> sai (danh từ không đếm được) → đổi thành <strong>"information"</strong>.' },
      { re: /\badvices\b/i, msg: '<strong>"advices"</strong> sai (danh từ không đếm được) → đổi thành <strong>"advice"</strong> hoặc "pieces of advice".' },
      { re: /\bequipments\b/i, msg: '<strong>"equipments"</strong> sai (không đếm được) → đổi thành <strong>"equipment"</strong>.' },
      { re: /\bdidn't\s+(went|saw|ate|made|had|took|wrote|spoke)\b/i, msg: 'Lỗi chia đôi quá khứ sau <strong>"didn\'t"</strong> → động từ phải về nguyên thể (go, see, eat, make...).' },
      { re: /\bwas\s+(happened|occurred|increased|decreased|risen)\b/i, msg: 'Lỗi chia bị động cho nội động từ (<strong>happened/occurred/increased...</strong>) → dùng dạng chủ động!' },
      { re: /\bdepend\s+of\b/i, msg: 'Lỗi giới từ <strong>"depend of"</strong> → đổi thành <strong>"depend on / hinge upon"</strong>.' },
      { re: /\bsolution\s+for\b/i, msg: 'Lỗi giới từ <strong>"solution for"</strong> → chuẩn học thuật là <strong>"solution to"</strong>.' },
      { re: /\balthough\b[^.!?]*,\s*but\b/i, msg: 'Lỗi lặp liên từ <strong>"although ..., but ..."</strong> → bỏ chữ <strong>"but"</strong>.' },
      { re: /\breason\s+is\s+because\b/i, msg: 'Lỗi lặp nghĩa <strong>"the reason is because"</strong> → sửa thành <strong>"the reason is that"</strong>.' },
      { re: /\balbeit\s+(he|she|it|they|we|the\s+\w+\s+(is|are|was|were))\b/i, msg: 'Cảnh báo <strong>"albeit + S + V"</strong> → albeit chỉ đi với cụm tính từ/giới từ ngắn (không đi mệnh đề đầy đủ).' },
      { re: /\bsuggest\s+(me|him|her|us|them|someone|students|people)\s+to\b/i, msg: 'Lỗi <strong>"suggest + O + to V"</strong> → đổi thành <strong>"suggest + V-ing"</strong> hoặc <strong>"suggest that + S + V"</strong>.' },
      { re: /,\s*(however|therefore|moreover|consequently)\s*,/i, msg: 'Cảnh báo <strong>Comma Splice</strong> với trạng từ liên kết → thay dấu phẩy trước bằng <strong>dấu chấm phẩy (;)</strong> hoặc tách câu (.)!' }
    ];
    trapRules.forEach((r) => {
      if (r.re.test(raw)) issues.push(r.msg);
    });

    const upgradeRules = [
      { re: /\ba lot of\b|\blots of\b/i, from: 'a lot of', to: 'substantial / numerous / considerable' },
      { re: /\bvery good\b/i, from: 'very good', to: 'compelling / effective / beneficial / commendable' },
      { re: /\bvery bad\b/i, from: 'very bad', to: 'detrimental / severe / adverse / deleterious' },
      { re: /\bbig problem\b/i, from: 'big problem', to: 'pressing issue / formidable challenge' },
      { re: /\bkids\b/i, from: 'kids', to: 'children / adolescents / young learners' },
      { re: /\bstuff\b|\bthings\b/i, from: 'stuff / things', to: 'factors / aspects / elements / measures' },
      { re: /\bget better\b/i, from: 'get better', to: 'improve markedly / make steady progress' }
    ];
    upgradeRules.forEach((u) => {
      if (u.re.test(raw)) upgrades.push(`Từ phổ thông <strong>"${u.from}"</strong> → cân nhắc nâng cấp: <strong>${u.to}</strong>.`);
    });

    const hedgingMatches = ['may', 'might', 'tend to', 'tends to', 'appears to', 'likely to', 'arguably', 'potentially', 'often'].filter((h) => new RegExp(`\\b${h}\\b`, 'i').test(lower));
    if (hedgingMatches.length) {
      strengths.push(`Có dùng <strong>Hedging học thuật</strong> (${hedgingMatches.slice(0, 4).join(', ')}).`);
    } else if (words >= 40) {
      upgrades.push('Nên thêm <strong>Hedging</strong> (may, tends to, appears to, is likely to) để lập luận khách quan hơn chuẩn Band 8.0.');
    }

    const c1Words = ['moreover', 'furthermore', 'consequently', 'nevertheless', 'nonetheless', 'whereas', 'albeit', 'imperative', 'mitigate', 'exacerbate', 'sustainable', 'ubiquitous', 'pragmatic', 'undermine', 'foster', 'complement', 'reconcile', 'empirical', 'coherent', 'consistent', 'significantly', 'not only', 'admittedly', 'despite', 'subsequently', 'culminates', 'those of', 'that of', 'do so'];
    const foundC1 = c1Words.filter((w) => {
      if (w === 'despite' && /\bdespite of\b/i.test(raw)) return false;
      if (w === 'albeit' && /\balbeit\s+(he|she|it|they|we|the\s+\w+\s+(is|are|was|were))\b/i.test(raw)) return false;
      return new RegExp(`\\b${w}\\b`, 'i').test(lower);
    });
    if (foundC1.length) {
      strengths.push(`Điểm cộng <strong>Từ vựng / Cấu trúc C1–C2</strong> (${foundC1.length}): ${foundC1.slice(0, 10).join(', ')}.`);
    }

    let readiness = 'Khởi động (Band 3.5–5.0)';
    if (words >= minWords && issues.length === 0 && foundC1.length >= 4) readiness = 'Tiệm cận Band 7.5–8.0+';
    else if (words >= minWords && issues.length <= 1 && foundC1.length >= 2) readiness = 'Khá tốt (Band 6.0–7.0)';
    else if (words >= Math.floor(minWords * 0.6)) readiness = 'Đang xây dựng (Band 5.0–6.0)';

    return { words, sentences, lexicalDiversity, readiness, issues, upgrades, strengths };
  }

  function render(container, params) {
    stopExtras();
    const store = window.LexiApp.store;
    const data = window.LexiApp.SKILLS_DATA;

    const rawTab = (params && params.tab) || 'listening';
    let activeTab = rawTab === 'engtech' ? 'engineering' : rawTab;

    // v31/v32 Thang Band A0->8.0+ Lab & Engineering English state
    let ielts8Sub = 'rubric'; // 'rubric' | 'rewrites' | 'shadowing'
    let rewriteMode = 'ladder'; // 'ladder' (3.5->8.0+ 5 bậc) | '6to8' (6.0->8.0+ 12 cặp)
    let evIdx = 0;
    let rewriteFilter = 'ALL'; // 'ALL' | 'Writing' | 'Speaking'
    let shadowIdx = 0;
    let shadowHideB = false;
    let engSub = 'datasheet'; // 'datasheet' | 'comm'
    let dsIdx = 0;
    let dsAnswers = {};
    let commCat = 'ALL';

    // Listening 3 tiers: 'word' | 'sentence' | 'passage'
    let listenTier = 'word';
    let listenWordMode = 'spell'; // 'spell' | 'mcq'
    let lwStage = 'all';
    const wordDrills = data.listening.spellingWords || data.listening.wordDrills;
    let lwFilter = wordDrills.some(w=>'band:'+w.band===params?.listeningFilter || String(w.stageId)===params?.listeningFilter) ? params.listeningFilter : 'all';
    let lwIdx = null;
    let lwDraft = '';
    let lwCheck = null;

    let dictStage = 'all';
    let dictIdx = 0;
    let dictResult = null;
    let dictDraft = '';

    let listenIdx = 0;
    let listenSpeed = 0.92;
    let showTranscript = false;
    let playingLineIdx = -1;

    // Speaking 3 tiers: 'word' | 'sentence' | 'full'
    let speakTier = 'word';
    let swStage = 'all';
    let swIdx = 0;
    let swHeard = '';

    let ssStage = 'all';
    let ssIdx = 0;
    let ssHeard = '';
    let ssMatch = null;

    let speakIdx = 0;
    let speakTranscript = '';
    let speakPrepSecs = 60;
    let speakTalkSecs = 120;
    let speakRubric = { fc: 6.5, lr: 6.5, gra: 6.5, pr: 6.5 };

    let readIdx = 0;
    let readingTheoryOpen = false;
    let writeIdx = 0;
    let writingTheoryOpen = false;
    let writeDraftMap = {};
    let writeAnalysis = null;

    function fmtRich(str) {
      return esc(str)
        .replace(/`([^`]+)`/g, '<code style="font-family:var(--font-mono);font-size:0.86em;background:var(--bg-surface-muted);padding:0.08rem 0.32rem;border-radius:4px;">$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    }

    function formatTimer(s) {
      const m = Math.floor(Math.max(0, s) / 60);
      const r = Math.max(0, s) % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    function paintListening(panel) {
      const dictList = data.listening.dictation || [];
      const lessons = data.listening.comprehension || [];

      const tierBar = `
        <div class="tier-bar" role="tablist" aria-label="3 cấp độ luyện nghe">
          <button type="button" class="btn btn-sm ${listenTier === 'word' ? 'btn-primary' : ''}" data-ltier="word">Cấp 1: Nghe Từ (${wordDrills.length})</button>
          <button type="button" class="btn btn-sm ${listenTier === 'sentence' ? 'btn-primary' : ''}" data-ltier="sentence">Cấp 2: Nghe Câu (${dictList.length})</button>
          <button type="button" class="btn btn-sm ${listenTier === 'passage' ? 'btn-primary' : ''}" data-ltier="passage">Cấp 3: Nghe cả Bài (${lessons.length})</button>
        </div>
      `;

      if (listenTier === 'word') {
        const spelling = listenWordMode === 'spell';
        const selection = spelling ? lwFilter : lwStage;
        const source = spelling ? wordDrills : data.listening.wordDrills;
        const pool = selection === 'all' ? source : source.filter(x =>
          selection.startsWith('band:') ? x.band === selection.slice(5) : String(x.stageId) === selection);
        const cursorKey = 'lexipath-listening:' + selection;
        if (spelling && lwIdx === null) {
          let saved;
          try { saved = localStorage.getItem(cursorKey); } catch {}
          lwIdx = Math.max(0,pool.findIndex(w=>w.id===saved));
        }
        const item = spelling ? pool[lwIdx] : null;
        const last = lwIdx === pool.length-1;
        const doneMap = store.getState().skills?.wordListeningDone || {};
        const bandOptions = Object.entries(wordDrills.reduce((out,w)=>{
          out[w.band]=(out[w.band]||0)+1;
          return out;
        },{})).sort(([a],[b])=>Number(a)-Number(b));
        if (listenWordMode === 'spell') {
          panel.innerHTML = `
            <div class="flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                ${tierBar}
                <div class="flex items-center gap-2 flex-wrap">
                  <button type="button" class="btn btn-sm btn-amber" data-lwmode="spell">Chép chính tả từ</button>
                  <button type="button" class="btn btn-sm" data-lwmode="mcq">Trắc nghiệm cặp dễ nhầm</button>
                  <select class="select" id="lw-stage" aria-label="Lọc từ nghe theo band hoặc giai đoạn" style="width:auto;max-width:100%">
                    <option value="all">Tất cả (${wordDrills.length})</option>
                    <optgroup label="Band mục tiêu">
                      ${bandOptions.map(([band,n])=>`<option value="band:${band}" ${lwFilter==='band:'+band?'selected':''}>Band ${band} · ${n} từ</option>`).join('')}
                    </optgroup>
                    <optgroup label="Giai đoạn">
                      ${window.LexiApp.paths.map((p,i)=>`<option value="${i+1}" ${lwFilter===String(i+1)?'selected':''}>GĐ ${i+1} · ${p.range}</option>`).join('')}
                    </optgroup>
                  </select>
                </div>
              </div>

              <div class="card flex-col gap-4">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge badge-blue" aria-live="polite">Từ ${lwIdx + 1} / ${pool.length}</span>
                    <span class="badge">Đúng ${pool.filter(w=>doneMap[w.id]?.ok).length} / ${pool.length}</span>
                    <span class="badge badge-amber">GĐ ${item.stageId} · Band ${esc(item.band)}</span>
                    ${doneMap[item.id] && doneMap[item.id].ok ? '<span class="badge badge-green">✓ Đã nghe đúng</span>' : ''}
                  </div>
                  <div class="flex gap-1">
                    <button type="button" class="btn btn-sm" id="lw-prev">Từ trước</button>
                    <button type="button" class="btn btn-sm" id="lw-next">${last ? "Về từ đầu" : "Từ tiếp theo"}</button>
                  </div>
                </div>

                <div class="audio-bar">
                  <button type="button" class="btn btn-primary btn-sm" id="lw-play-norm">🔊 Nghe chuẩn (0.95x)</button>
                  <button type="button" class="btn btn-sm" id="lw-play-slow">🐢 Nghe chậm (0.7x)</button>
                  <span class="text-xs text-muted">Gợi ý nghĩa: <strong>${esc(item.meaning)}</strong></span>
                </div>

                <div class="form-field">
                  <label class="form-label" for="lw-input">Gõ đúng chính tả từ tiếng Anh bạn vừa nghe:</label>
                  <input id="lw-input" required autocomplete="off" autocapitalize="none" spellcheck="false" class="input" placeholder="Nhập một từ rồi nhấn Enter" value="${esc(lwDraft)}" />
                </div>

                <div class="flex justify-between flex-wrap gap-2">
                  <button type="button" class="btn btn-sm btn-ghost" id="lw-reveal" ${lwCheck?"disabled":""}>Xem đáp án &amp; IPA</button>
                  <button type="button" class="btn btn-primary" id="lw-check" ${lwCheck?"disabled":""}>Kiểm tra từ</button>
                </div>

                ${lwCheck ? `
                  <div id="lw-result" role="status" class="feedback-panel ${lwCheck.revealed ? "" : lwCheck.ok ? 'correct' : 'wrong'}">
                    <div class="feedback-title ${lwCheck.revealed ? '' : lwCheck.ok ? 'text-success' : 'text-error'}">
                      ${lwCheck.revealed ? 'Đáp án tham khảo' : lwCheck.ok ? '✓ Chính xác!' : `✕ Chưa khớp (Bạn gõ: "${esc(lwDraft || 'trống')}")`}
                    </div>
                    <div class="feedback-block correct-box">
                      <span class="vocab-word" style="font-size:1.3rem;">${esc(item.word)}</span>
                      <span class="vocab-ipa"> ${esc(item.ipa)}</span> — <strong>${esc(item.meaning)}</strong>
                    </div>
                    ${item.pairNote ? `<div class="feedback-block tip-box text-sm"><strong>Phân biệt âm</strong> · ${esc(item.pairNote)}</div>` : ''}
                    ${item.example ? `<div class="feedback-block text-sm"><strong lang="en">${esc(item.example)}</strong><br>${esc(item.exampleVi||'')}</div>` : ''}
                    <div class="flex items-center justify-between flex-wrap gap-2">
                      <span class="text-sm">${last?'Đã đến cuối bộ từ.':'Nhấn Enter để sang từ kế tiếp.'}</span>
                      <div class="flex flex-wrap gap-2">
                        ${!lwCheck.ok?'<button type="button" class="btn" id="lw-retry">Thử lại</button>':''}
                        <button type="button" class="btn btn-primary" id="lw-advance">${last?'Về từ đầu':'Từ tiếp theo'}</button>
                      </div>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          `;

          panel.querySelector('#lw-play-norm').addEventListener('click', () => window.LexiApp.speech.speak(item.word, null, 0.95));
          panel.querySelector('#lw-play-slow').addEventListener('click', () => window.LexiApp.speech.speak(item.word, null, 0.7));
          const input = panel.querySelector('#lw-input');
          const check = panel.querySelector('#lw-check');
          const reveal = panel.querySelector('#lw-reveal');
          const advance = panel.querySelector('#lw-advance');
          function move(delta) {
            window.LexiApp.speech.stop();
            lwIdx = (lwIdx + delta + pool.length) % pool.length;
            lwDraft = ''; lwCheck = null;
            try { localStorage.setItem(cursorKey, pool[lwIdx].id); } catch {}
            paintListening(panel);
            panel.querySelector('#lw-input').focus();
          }
          function showResult(result) {
            lwCheck = result;
            paintListening(panel);
            panel.querySelector('#lw-advance').focus();
          }
          function submit() {
            lwDraft = input.value.trim();
            if (!lwDraft) { input.value=''; input.focus(); input.reportValidity(); return; }
            const ok = lwDraft.toLowerCase() === item.word.toLowerCase();
            store.recordWordListening(item.id, ok);
            showResult({ok});
          }
          input.addEventListener('input', () => {
            lwDraft = input.value;
            if(lwCheck) {
              lwCheck = null;
              panel.querySelector('#lw-result').remove();
              check.disabled = reveal.disabled = false;
            }
          });
          input.addEventListener('keydown', e => {
            if (e.key !== 'Enter' || e.isComposing || e.repeat) return;
            e.preventDefault();
            if (lwCheck) move(1); else submit();
          });
          check.addEventListener('click', submit);
          reveal.addEventListener('click', () => showResult({ok:false, revealed:true}));
          panel.querySelector('#lw-prev').addEventListener('click', () => move(-1));
          panel.querySelector('#lw-next').addEventListener('click', () => move(1));
          if (advance) {
            advance.addEventListener('click', () => move(1));
            const retry=panel.querySelector('#lw-retry');
            if (retry) retry.addEventListener('click', () => move(0));
          }
        } else {
          // MCQ minimal-pairs drill
          const mcqs = buildWordListenQuestions(pool.slice(0, 10));
          panel.innerHTML = `
            <div class="flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                ${tierBar}
                <div class="flex items-center gap-2 flex-wrap">
                  <button type="button" class="btn btn-sm" data-lwmode="spell">Chép chính tả từ</button>
                  <button type="button" class="btn btn-sm btn-amber" data-lwmode="mcq">Trắc nghiệm cặp dễ nhầm</button>
                  <select class="select" id="lw-stage" style="width:auto; min-width:140px;">
                    <option value="all" ${lwStage === 'all' ? 'selected' : ''}>Mọi giai đoạn</option>
                    ${[1, 2, 3, 4, 5].map((s) => `<option value="${s}" ${lwStage === String(s) ? 'selected' : ''}>GĐ ${s}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="audio-bar">
                <span class="text-sm font-semibold">Nghe từ hiện tại trước khi chọn đáp án:</span>
                ${mcqs.map((q, i) => `<button type="button" class="btn btn-sm btn-ghost" data-wlq-play="${esc(q.audioWord)}">🔊 Từ ${i + 1}</button>`).join('')}
              </div>
              <div id="wl-quiz-mount"></div>
            </div>
          `;
          panel.querySelectorAll('[data-wlq-play]').forEach((b) => b.addEventListener('click', () => window.LexiApp.speech.speak(b.getAttribute('data-wlq-play'), null, 0.9)));
          window.LexiApp.components.quizEngine.mount(panel.querySelector('#wl-quiz-mount'), {
            title: 'Trắc nghiệm Nghe Từ & Cặp âm dễ nhầm',
            subtitle: 'Bấm nút 🔊 Từ 1..N ở thanh trên để nghe âm rồi chọn đúng từ (sai tự động lưu vào Sổ tay lỗi sai).',
            questions: mcqs,
            sourceLabel: 'Nghe Từ (Minimal Pairs)',
            stageId: lwStage === 'all' ? 1 : Number(lwStage),
            passScore: 75
          });
        }

        panel.querySelectorAll('[data-lwmode]').forEach((b) => b.addEventListener('click', () => {
          stopExtras(); listenWordMode = b.getAttribute('data-lwmode'); lwDraft=''; lwCheck = null; paintListening(panel);
        }));
        const stageSel = panel.querySelector('#lw-stage');
        if (stageSel) stageSel.addEventListener('change', (e) => {
          stopExtras(); if (spelling) { lwFilter = e.target.value; lwIdx = null; } else lwStage=e.target.value; lwDraft = ''; lwCheck = null; paintListening(panel);
        });
      } else if (listenTier === 'sentence') {
        const pool = dictStage === 'all' ? dictList : dictList.filter((d) => String(d.stageId) === dictStage);
        if (dictIdx >= pool.length) dictIdx = 0;
        const item = pool[dictIdx];
        const doneMap = (store.getState().skills && store.getState().skills.dictationCompleted) || {};

        panel.innerHTML = `
          <div class="flex-col gap-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              ${tierBar}
              <select class="select" id="dict-stage-sel" style="width:auto; min-width:150px;">
                <option value="all" ${dictStage === 'all' ? 'selected' : ''}>Tất cả giai đoạn</option>
                ${[1, 2, 3, 4, 5].map((s) => `<option value="${s}" ${dictStage === String(s) ? 'selected' : ''}>Giai đoạn ${s}</option>`).join('')}
              </select>
            </div>

            <div class="card flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-blue">Câu ${dictIdx + 1} / ${pool.length}</span>
                  <span class="badge badge-amber">GĐ ${item.stageId} · Band ${esc(item.band)}</span>
                  ${doneMap[item.id] ? `<span class="badge badge-green">Cao nhất: ${doneMap[item.id].accuracy}%</span>` : ''}
                </div>
                <div class="flex gap-1">
                  <button type="button" class="btn btn-sm" id="dict-prev">←</button>
                  <button type="button" class="btn btn-sm" id="dict-next">→</button>
                </div>
              </div>

              <div class="audio-bar">
                <button type="button" class="btn btn-primary btn-sm" id="dict-play-norm">▶ Nghe chuẩn (1.0x)</button>
                <button type="button" class="btn btn-sm" id="dict-play-slow">🐢 Nghe chậm (0.72x)</button>
                <span class="text-xs text-muted">Trọng tâm: <code class="mono">${esc(item.ipaFocus)}</code></span>
              </div>

              <div class="form-field">
                <label class="form-label" for="dict-input">Gõ lại chính xác cả câu tiếng Anh bạn vừa nghe:</label>
                <textarea id="dict-input" class="textarea" placeholder="Nghe kỹ âm nối, âm cuối -s/-ed và trợ động từ yếu (have/had/does)...">${esc(dictDraft)}</textarea>
              </div>

              <div class="flex justify-between flex-wrap gap-2">
                <button type="button" class="btn btn-sm btn-ghost" id="dict-reveal">Chỉ xem đáp án</button>
                <button type="button" class="btn btn-primary" id="dict-check">Chấm chính tả →</button>
              </div>

              ${dictResult ? `
                <div class="feedback-panel ${dictResult.accuracy >= 85 ? 'correct' : 'wrong'}">
                  <div class="feedback-title ${dictResult.accuracy >= 85 ? 'text-success' : 'text-error'}">
                    <span>Độ chính xác: ${dictResult.accuracy}% (${dictResult.matches}/${dictResult.total} từ đúng)</span>
                  </div>
                  <div class="feedback-block">
                    <div class="text-xs text-muted mb-1">So sánh từng từ (Xanh = khớp · Đỏ = thiếu/sai):</div>
                    <div class="flex flex-wrap gap-1">
                      ${dictResult.targetResult.map((t) => `<span class="diff-token ${t.ok ? 'diff-ok' : 'diff-miss'}">${esc(t.word)}</span>`).join('')}
                      ${dictResult.extra.map((e) => `<span class="diff-token diff-extra" title="Từ dư/sai">${esc(e)}</span>`).join('')}
                    </div>
                  </div>
                  <div class="feedback-block correct-box">
                    <div class="font-bold">${esc(item.en)}</div>
                    <div class="text-sm text-muted mt-1">${esc(item.vi)}</div>
                  </div>
                  <div class="feedback-block tip-box text-sm">
                    <strong>Mẹo nghe bắt âm:</strong> ${esc(item.listeningTip)}
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        `;

        panel.querySelector('#dict-stage-sel').addEventListener('change', (e) => {
          dictStage = e.target.value; dictIdx = 0; dictDraft = ''; dictResult = null; paintListening(panel);
        });
        panel.querySelector('#dict-prev').addEventListener('click', () => {
          dictIdx = (dictIdx - 1 + pool.length) % pool.length; dictDraft = ''; dictResult = null; paintListening(panel);
        });
        panel.querySelector('#dict-next').addEventListener('click', () => {
          dictIdx = (dictIdx + 1) % pool.length; dictDraft = ''; dictResult = null; paintListening(panel);
        });
        panel.querySelector('#dict-play-norm').addEventListener('click', () => window.LexiApp.speech.speak(item.en, null, 0.96));
        panel.querySelector('#dict-play-slow').addEventListener('click', () => window.LexiApp.speech.speak(item.en, null, 0.72));
        panel.querySelector('#dict-input').addEventListener('input', (e) => { dictDraft = e.target.value; });
        panel.querySelector('#dict-check').addEventListener('click', () => {
          dictDraft = panel.querySelector('#dict-input').value;
          dictResult = analyzeDictation(item.en, dictDraft);
          store.recordDictationResult(item.id, dictResult.accuracy);
          paintListening(panel);
        });
        panel.querySelector('#dict-reveal').addEventListener('click', () => {
          dictResult = analyzeDictation(item.en, item.en);
          dictResult.matches = dictResult.total;
          paintListening(panel);
        });
      } else {
        const lesson = lessons[listenIdx] || lessons[0];
        const doneMap = (store.getState().skills && store.getState().skills.listeningCompleted) || {};

        panel.innerHTML = `
          <div class="flex-col gap-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              ${tierBar}
              <div class="flex items-center gap-1 flex-wrap">
                ${lessons.map((l, i) => {
                  const done = doneMap[l.id];
                  return `<button type="button" class="btn btn-sm ${i === listenIdx ? 'btn-amber' : ''}" data-lidx="${i}">Bài ${i + 1} (${esc(l.band)})${done ? ' ✓' : ''}</button>`;
                }).join('')}
              </div>
            </div>

            <div class="card card-accent flex-col gap-3">
              <div class="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <span class="badge badge-blue">${esc(lesson.section)} · GĐ ${lesson.stageId} · Band ${esc(lesson.band)}</span>
                  <h3 class="card-title mt-2">${esc(lesson.title)}</h3>
                  <p class="text-sm text-muted mt-1">${esc(lesson.description)}</p>
                </div>
                ${doneMap[lesson.id] ? `<span class="badge badge-green">Cao nhất: ${doneMap[lesson.id].bestScore}%</span>` : ''}
              </div>

              <div class="audio-bar">
                <button type="button" class="btn btn-primary btn-sm" id="lst-play-btn">▶ Phát bài nghe</button>
                <button type="button" class="btn btn-sm" id="lst-stop-btn">⏹ Dừng</button>
                <div class="flex items-center gap-1">
                  <span class="text-xs text-muted">Tốc độ:</span>
                  ${[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map((sp) => `
                    <button type="button" class="btn btn-sm ${listenSpeed === sp ? 'btn-amber' : 'btn-ghost'}" data-speed="${sp}">${sp}x</button>
                  `).join('')}
                </div>
                <button type="button" class="btn btn-sm btn-ghost" id="lst-open-sim">🎓 Thi IELTS Listening 40q</button>
                <button type="button" class="btn btn-sm" id="lst-transcript-toggle" style="margin-left:auto;">
                  ${showTranscript ? 'Ẩn lời thoại (Transcript)' : 'Hiện lời thoại &amp; bẫy'}
                </button>
              </div>

              ${showTranscript ? `
                <div class="flex-col gap-2 mt-1">
                  ${lesson.scriptLines.map((line, idx) => `
                    <div class="transcript-line ${idx === playingLineIdx ? 'active' : ''}">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <span class="badge">${esc(line.speaker)}</span>
                          <span class="font-semibold text-sm"> ${esc(line.en)}</span>
                          <div class="text-xs text-muted mt-1">${esc(line.vi)}</div>
                          ${line.isTrapNote ? `<div class="text-xs text-amber mt-1"><strong>⚠ ${esc(line.isTrapNote)}</strong></div>` : ''}
                        </div>
                        <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak-line="${idx}" aria-label="Nghe câu này">🔊</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : `<p class="text-xs text-tertiary">Mẹo: Nghe 1–2 lần và chọn đáp án trước khi mở lời thoại để luyện tai thực chiến.</p>`}
            </div>

            <div id="listening-quiz-mount"></div>
          </div>
        `;

        panel.querySelectorAll('[data-lidx]').forEach((b) => b.addEventListener('click', () => {
          stopExtras(); listenIdx = Number(b.getAttribute('data-lidx')); showTranscript = false; playingLineIdx = -1; paintListening(panel);
        }));
        panel.querySelectorAll('[data-speed]').forEach((b) => b.addEventListener('click', () => {
          listenSpeed = Number(b.getAttribute('data-speed')); paintListening(panel);
        }));
        panel.querySelector('#lst-transcript-toggle').addEventListener('click', () => {
          showTranscript = !showTranscript; paintListening(panel);
        });
        const lstSimBtn = panel.querySelector('#lst-open-sim');
        if (lstSimBtn) lstSimBtn.addEventListener('click', () => window.LexiApp.navigate('tests', { tab: 'ielts' }));
        panel.querySelector('#lst-stop-btn').addEventListener('click', () => {
          window.LexiApp.speech.stop(); playingLineIdx = -1;
          panel.querySelectorAll('.transcript-line').forEach((el) => el.classList.remove('active'));
        });
        panel.querySelector('#lst-play-btn').addEventListener('click', () => {
          window.LexiApp.speech.speakSequence(lesson.scriptLines.map((l) => l.en), {
            rate: listenSpeed,
            onLineStart: (idx) => {
              playingLineIdx = idx;
              panel.querySelectorAll('.transcript-line').forEach((el, i) => el.classList.toggle('active', i === idx));
            },
            onComplete: () => {
              playingLineIdx = -1;
              panel.querySelectorAll('.transcript-line').forEach((el) => el.classList.remove('active'));
            }
          });
        });
        panel.querySelectorAll('[data-speak-line]').forEach((b) => b.addEventListener('click', () => {
          const line = lesson.scriptLines[Number(b.getAttribute('data-speak-line'))];
          if (line) window.LexiApp.speech.speak(line.en, null, listenSpeed);
        }));

        window.LexiApp.components.quizEngine.mount(panel.querySelector('#listening-quiz-mount'), {
          title: `Câu hỏi Nghe hiểu — Bài ${listenIdx + 1} (Band ${lesson.band})`,
          subtitle: 'Câu sai tự động lưu vào Sổ tay lỗi sai (nhóm Nghe).',
          questions: lesson.questions,
          sourceLabel: `Nghe · GĐ ${lesson.stageId}`,
          stageId: lesson.stageId,
          passScore: 75,
          onComplete: (summary) => store.recordListeningResult(lesson.id, summary.percentage)
        });
      }

      panel.querySelectorAll('[data-ltier]').forEach((b) => b.addEventListener('click', () => {
        stopExtras(); listenTier = b.getAttribute('data-ltier'); paintListening(panel);
      }));
    }

    function paintSpeaking(panel) {
      const wordDrills = data.speakingWordDrills || [];
      const sentDrills = data.speakingSentenceDrills || [];
      const modules = data.speaking || [];
      const recSupported = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

      const tierBar = `
        <div class="tier-bar" role="tablist" aria-label="3 cấp độ luyện nói">
          <button type="button" class="btn btn-sm ${speakTier === 'word' ? 'btn-primary' : ''}" data-stier="word">Cấp 1: Nói Từ &amp; IPA (${wordDrills.length})</button>
          <button type="button" class="btn btn-sm ${speakTier === 'sentence' ? 'btn-primary' : ''}" data-stier="sentence">Cấp 2: Shadowing Câu (${sentDrills.length})</button>
          <button type="button" class="btn btn-sm ${speakTier === 'full' ? 'btn-primary' : ''}" data-stier="full">Cấp 3: Nói cả Bài (${modules.length})</button>
        </div>
      `;

      if (speakTier === 'word') {
        const pool = swStage === 'all' ? wordDrills : wordDrills.filter((x) => String(x.stageId) === swStage);
        if (swIdx >= pool.length) swIdx = 0;
        const item = pool[swIdx];
        const doneMap = (store.getState().skills && store.getState().skills.speakingWordDone) || {};
        const matched = swHeard && swHeard.toLowerCase().includes(item.word.toLowerCase());

        panel.innerHTML = `
          <div class="flex-col gap-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              ${tierBar}
              <select class="select" id="sw-stage" style="width:auto; min-width:140px;">
                <option value="all" ${swStage === 'all' ? 'selected' : ''}>Mọi giai đoạn</option>
                ${[1, 2, 3, 4, 5].map((s) => `<option value="${s}" ${swStage === String(s) ? 'selected' : ''}>GĐ ${s}</option>`).join('')}
              </select>
            </div>

            <div class="card card-accent flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-blue">Từ ${swIdx + 1} / ${pool.length}</span>
                  <span class="badge badge-amber">GĐ ${item.stageId} · Band ${esc(item.band)}</span>
                  ${doneMap[item.id] ? '<span class="badge badge-green">✓ Đã luyện phát âm</span>' : ''}
                </div>
                <div class="flex gap-1">
                  <button type="button" class="btn btn-sm" id="sw-prev">←</button>
                  <button type="button" class="btn btn-sm" id="sw-next">→</button>
                </div>
              </div>

              <div>
                <div class="flashcard-word" style="text-align:left;">${esc(item.word)}</div>
                <div class="vocab-ipa" style="font-size:1rem;">${esc(item.ipa)} · ${esc(item.meaning)}</div>
                <div class="text-sm mt-2"><strong>Trọng âm &amp; khẩu hình:</strong> ${esc(item.stressGuide)}</div>
                <div class="text-sm text-error mt-1"><strong>⚠ Lỗi người Việt hay mắc:</strong> ${esc(item.commonVnError)}</div>
              </div>

              <div class="example-row flex items-center justify-between gap-2">
                <span class="text-sm font-semibold">${esc(item.sampleSentence)}</span>
                <button type="button" class="btn btn-sm btn-ghost" id="sw-play-sent">🔊 Nghe câu</button>
              </div>

              <div class="audio-bar">
                <button type="button" class="btn btn-primary btn-sm" id="sw-play-norm">🔊 Nghe mẫu (0.95x)</button>
                <button type="button" class="btn btn-sm" id="sw-play-slow">🐢 Chậm (0.7x)</button>
                <button type="button" class="btn btn-sm ${recSupported ? 'btn-amber' : ''}" id="sw-mic-btn" ${recSupported ? '' : 'disabled'}>🎙 Đọc vào Mic kiểm tra</button>
                <button type="button" class="btn btn-sm" id="sw-mark-done" style="margin-left:auto;">✓ Đánh dấu đã đọc chuẩn</button>
              </div>

              ${swHeard ? `
                <div class="feedback-panel ${matched ? 'correct' : 'wrong'}">
                  <div class="feedback-title ${matched ? 'text-success' : 'text-error'}">
                    ${matched ? '✓ Máy nhận diện khớp chuẩn từ mục tiêu!' : 'Thử đọc rõ trọng âm và âm cuối lại nhé'}
                  </div>
                  <div class="text-sm">Máy nghe được: <strong>"${esc(swHeard)}"</strong></div>
                </div>
              ` : ''}
            </div>
          </div>
        `;

        panel.querySelector('#sw-stage').addEventListener('change', (e) => { swStage = e.target.value; swIdx = 0; swHeard = ''; paintSpeaking(panel); });
        panel.querySelector('#sw-prev').addEventListener('click', () => { swIdx = (swIdx - 1 + pool.length) % pool.length; swHeard = ''; paintSpeaking(panel); });
        panel.querySelector('#sw-next').addEventListener('click', () => { swIdx = (swIdx + 1) % pool.length; swHeard = ''; paintSpeaking(panel); });
        panel.querySelector('#sw-play-norm').addEventListener('click', () => window.LexiApp.speech.speak(item.word, null, 0.95));
        panel.querySelector('#sw-play-slow').addEventListener('click', () => window.LexiApp.speech.speak(item.word, null, 0.7));
        panel.querySelector('#sw-play-sent').addEventListener('click', () => window.LexiApp.speech.speak(item.sampleSentence, null, 0.9));
        panel.querySelector('#sw-mark-done').addEventListener('click', () => {
          store.recordSpeakingWord(item.id);
          window.LexiApp.ui.toast(`Đã lưu hoàn thành phát âm "${item.word}"!`, 'success');
          paintSpeaking(panel);
        });
        const micBtn = panel.querySelector('#sw-mic-btn');
        if (micBtn && recSupported) {
          micBtn.addEventListener('click', () => {
            try {
              const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
              const rec = new SR();
              rec.lang = store.getProfile().accent || 'en-GB';
              rec.interimResults = false;
              rec.onresult = (ev) => {
                swHeard = ev.results[0][0].transcript || '';
                if (swHeard.toLowerCase().includes(item.word.toLowerCase())) store.recordSpeakingWord(item.id);
                paintSpeaking(panel);
              };
              rec.onerror = () => window.LexiApp.ui.toast('Không truy cập được micro.', 'error');
              activeRecognition = rec;
              rec.start();
              micBtn.textContent = 'Đang nghe...';
            } catch (e) { window.LexiApp.ui.toast('Không thể mở micro.', 'error'); }
          });
        }
      } else if (speakTier === 'sentence') {
        const pool = ssStage === 'all' ? sentDrills : sentDrills.filter((x) => String(x.stageId) === ssStage);
        if (ssIdx >= pool.length) ssIdx = 0;
        const item = pool[ssIdx];
        const doneMap = (store.getState().skills && store.getState().skills.speakingSentenceDone) || {};

        panel.innerHTML = `
          <div class="flex-col gap-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              ${tierBar}
              <select class="select" id="ss-stage" style="width:auto; min-width:140px;">
                <option value="all" ${ssStage === 'all' ? 'selected' : ''}>Mọi giai đoạn</option>
                ${[1, 2, 3, 4, 5].map((s) => `<option value="${s}" ${ssStage === String(s) ? 'selected' : ''}>GĐ ${s}</option>`).join('')}
              </select>
            </div>

            <div class="card card-accent flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge badge-blue">Câu ${ssIdx + 1} / ${pool.length}</span>
                  <span class="badge badge-amber">GĐ ${item.stageId} · Band ${esc(item.band)}</span>
                  ${doneMap[item.id] ? `<span class="badge badge-green">Cao nhất: ${doneMap[item.id].accuracy}%</span>` : ''}
                </div>
                <div class="flex gap-1">
                  <button type="button" class="btn btn-sm" id="ss-prev">←</button>
                  <button type="button" class="btn btn-sm" id="ss-next">→</button>
                </div>
              </div>

              <div class="quiz-prompt" style="font-size:1.18rem;">${esc(item.en)}</div>
              <div class="formula-box">Nhịp ngắt hơi (Chunking): ${esc(item.chunking)}</div>
              <div class="text-sm text-muted"><strong>Nghĩa:</strong> ${esc(item.vi)}</div>
              <div class="feedback-block tip-box text-sm"><strong>Mẹo ngữ điệu &amp; nối âm:</strong> ${esc(item.intonationTip)}</div>

              <div class="audio-bar">
                <button type="button" class="btn btn-primary btn-sm" id="ss-play-norm">▶ Nghe chuẩn (0.95x)</button>
                <button type="button" class="btn btn-sm" id="ss-play-slow">🐢 Chậm (0.72x)</button>
                <button type="button" class="btn btn-sm ${recSupported ? 'btn-amber' : ''}" id="ss-mic-btn" ${recSupported ? '' : 'disabled'}>🎙 Đọc cả câu vào Mic</button>
                <button type="button" class="btn btn-sm" id="ss-mark-done" style="margin-left:auto;">✓ Đã Shadowing xong</button>
              </div>

              ${ssMatch ? `
                <div class="feedback-panel ${ssMatch.accuracy >= 80 ? 'correct' : 'wrong'}">
                  <div class="feedback-title ${ssMatch.accuracy >= 80 ? 'text-success' : 'text-error'}">
                    Độ khớp khi nói: ${ssMatch.accuracy}% (${ssMatch.matches}/${ssMatch.total} từ)
                  </div>
                  <div class="text-xs text-muted">Máy nghe được: "${esc(ssHeard)}"</div>
                  <div class="flex flex-wrap gap-1 mt-1">
                    ${ssMatch.targetResult.map((t) => `<span class="diff-token ${t.ok ? 'diff-ok' : 'diff-miss'}">${esc(t.word)}</span>`).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        `;

        panel.querySelector('#ss-stage').addEventListener('change', (e) => { ssStage = e.target.value; ssIdx = 0; ssHeard = ''; ssMatch = null; paintSpeaking(panel); });
        panel.querySelector('#ss-prev').addEventListener('click', () => { ssIdx = (ssIdx - 1 + pool.length) % pool.length; ssHeard = ''; ssMatch = null; paintSpeaking(panel); });
        panel.querySelector('#ss-next').addEventListener('click', () => { ssIdx = (ssIdx + 1) % pool.length; ssHeard = ''; ssMatch = null; paintSpeaking(panel); });
        panel.querySelector('#ss-play-norm').addEventListener('click', () => window.LexiApp.speech.speak(item.en, null, 0.95));
        panel.querySelector('#ss-play-slow').addEventListener('click', () => window.LexiApp.speech.speak(item.en, null, 0.72));
        panel.querySelector('#ss-mark-done').addEventListener('click', () => {
          store.recordSpeakingSentence(item.id, 100);
          window.LexiApp.ui.toast('Đã ghi nhận hoàn thành Shadowing câu này!', 'success');
          paintSpeaking(panel);
        });
        const micBtn = panel.querySelector('#ss-mic-btn');
        if (micBtn && recSupported) {
          micBtn.addEventListener('click', () => {
            try {
              const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
              const rec = new SR();
              rec.lang = store.getProfile().accent || 'en-GB';
              rec.interimResults = false;
              rec.onresult = (ev) => {
                ssHeard = ev.results[0][0].transcript || '';
                ssMatch = analyzeDictation(item.en, ssHeard);
                store.recordSpeakingSentence(item.id, ssMatch.accuracy);
                paintSpeaking(panel);
              };
              rec.onerror = () => window.LexiApp.ui.toast('Không truy cập được micro.', 'error');
              activeRecognition = rec;
              rec.start();
              micBtn.textContent = 'Đang nghe...';
            } catch (e) { window.LexiApp.ui.toast('Không thể mở micro.', 'error'); }
          });
        }
      } else {
        const mod = modules[speakIdx] || modules[0];
        const logs = ((store.getState().skills && store.getState().skills.speakingLogs) || []).filter((l) => l.moduleId === mod.id);
        const lowerTrans = speakTranscript.toLowerCase();
        const matchedKw = mod.targetKeywords.filter((k) => lowerTrans.includes(k.toLowerCase()));
        const avgBand = Math.round(((speakRubric.fc + speakRubric.lr + speakRubric.gra + speakRubric.pr) / 4) * 2) / 2;

        panel.innerHTML = `
          <div class="flex-col gap-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              ${tierBar}
              <div class="flex items-center gap-1 flex-wrap">
                ${modules.map((m, i) => `<button type="button" class="btn btn-sm ${i === speakIdx ? 'btn-amber' : ''}" data-sidx="${i}">Bộ ${i + 1} (${esc(m.band)})</button>`).join('')}
              </div>
            </div>

            <section class="card card-accent flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title">${esc(mod.title)}</h3>
                <span class="badge badge-amber">${esc(mod.part)}</span>
              </div>
              <div class="quiz-prompt" style="font-size:1.15rem;">"${esc(mod.prompt)}"</div>
              <div class="flex flex-wrap gap-2">
                <button type="button" class="btn btn-sm btn-ghost" id="spk-listen-prompt">🔊 Nghe câu hỏi</button>
                <button type="button" class="btn btn-sm" id="spk-timer-prep">⏱ Chuẩn bị (<span id="prep-val">${formatTimer(speakPrepSecs)}</span>)</button>
                <button type="button" class="btn btn-sm btn-amber" id="spk-timer-talk">🎙 Trả lời (<span id="talk-val">${formatTimer(speakTalkSecs)}</span>)</button>
              </div>
              <div class="grid-2 mt-1">
                <div class="card card-muted" style="padding:0.85rem;">
                  <div class="text-xs font-bold text-tertiary uppercase mb-1">Gợi ý triển khai ý</div>
                  <ul style="margin:0; padding-left:1.1rem; font-size:0.86rem;">
                    ${mod.cueBullets.map((b) => `<li>${esc(b)}</li>`).join('')}
                  </ul>
                </div>
                <div class="card card-muted" style="padding:0.85rem;">
                  <div class="text-xs font-bold text-tertiary uppercase mb-1">Khung cấu trúc chuẩn Band 8.0</div>
                  <ul style="margin:0; padding-left:1.1rem; font-size:0.86rem;">
                    ${mod.structureGuide.map((b) => `<li>${esc(b)}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </section>

            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title">Luyện nói &amp; Ghi nhận từ vựng Band 8.0</h3>
                <button type="button" class="btn btn-sm btn-ghost" id="spk-local-eval-btn">Phân tích 4 tiêu chí</button>
                <button type="button" class="btn btn-sm ${recSupported ? 'btn-primary' : ''}" id="spk-mic-btn" ${recSupported ? '' : 'disabled'}>
                  ${activeRecognition ? '⏹ Dừng ghi âm' : '🎙 Nói trực tiếp (Mic)'}
                </button>
              </div>
              ${!recSupported ? `<p class="text-xs text-amber">Trình duyệt hiện tại không hỗ trợ Web Speech Recognition (tốt nhất trên Chrome/Edge). Bạn vẫn gõ bản nháp và tự chấm 4 tiêu chí bình thường!</p>` : ''}
              <textarea id="spk-transcript" class="textarea" style="min-height:96px;" placeholder="Nhấn Mic để nói trực tiếp hoặc gõ câu trả lời tiếng Anh của bạn...">${esc(speakTranscript)}</textarea>
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div class="flex flex-wrap gap-1">
                  <span class="text-xs text-muted mr-1">Từ khóa Band 8.0 (${matchedKw.length}/${mod.targetKeywords.length}):</span>
                  ${mod.targetKeywords.map((kw) => {
                    const hit = lowerTrans.includes(kw.toLowerCase());
                    return `<span class="badge ${hit ? 'badge-green' : ''}">${hit ? '✓ ' : ''}${esc(kw)}</span>`;
                  }).join('')}
                </div>
                <span class="text-xs text-tertiary">Số từ: <strong>${countWords(speakTranscript)}</strong></span>
              </div>
            </section>

            <section class="grid-2">
              <div class="card card-muted flex-col gap-2">
                <span class="badge badge-amber" style="width:fit-content;">Mẫu Band 6.0</span>
                <p class="text-sm" style="line-height:1.65;">${esc(mod.sampleBand6)}</p>
              </div>
              <div class="card card-accent flex-col gap-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="badge badge-green">Mẫu Band 8.0+</span>
                  <button type="button" class="btn btn-sm" id="spk-play-band8">🔊 Nghe mẫu 8.0</button>
                </div>
                <p class="text-sm" style="line-height:1.65;">${esc(mod.sampleBand8)}</p>
                <div class="text-xs text-muted mt-1">
                  <strong>Vì sao mẫu này đạt Band 8.0+:</strong>
                  <ul style="margin:4px 0 0; padding-left:1.1rem;">
                    ${mod.whyBand8Wins.map((w) => `<li>${esc(w)}</li>`).join('')}
                  </ul>
                </div>
              </div>
            </section>

            <section class="card flex-col gap-3">
              <h3 class="card-title">Luyện Shadowing các câu đắt giá</h3>
              ${mod.shadowSentences.map((s) => `
                <div class="example-row flex items-center justify-between gap-3">
                  <span class="text-sm font-semibold">${esc(s)}</span>
                  <div class="flex gap-1 shrink-0">
                    <button type="button" class="btn btn-sm btn-ghost" data-shadow-slow="${esc(s)}">0.75x</button>
                    <button type="button" class="btn btn-sm" data-shadow-norm="${esc(s)}">🔊</button>
                  </div>
                </div>
              `).join('')}
            </section>

            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="card-title">Tự đánh giá 4 tiêu chí IELTS Speaking</h3>
                <span class="badge badge-green">Trung bình: Band ${avgBand.toFixed(1)}</span>
              </div>
              <div class="grid-4">
                ${[
                  ['fc', 'Fluency & Coherence'],
                  ['lr', 'Lexical Resource'],
                  ['gra', 'Grammar Accuracy'],
                  ['pr', 'Pronunciation']
                ].map(([key, label]) => `
                  <div class="form-field">
                    <label class="form-label text-xs" for="rub-${key}">${label}</label>
                    <select id="rub-${key}" class="select" data-rub="${key}">
                      ${[4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5].map((b) => `<option value="${b}" ${speakRubric[key] === b ? 'selected' : ''}>Band ${b.toFixed(1)}</option>`).join('')}
                    </select>
                  </div>
                `).join('')}
              </div>
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="text-xs text-muted">Đã lưu <strong>${logs.length}</strong> lượt luyện cho đề này.</span>
                <button type="button" class="btn btn-primary" id="spk-save-log">Lưu kết quả luyện nói</button>
              </div>
            </section>
          </div>
        `;

        panel.querySelectorAll('[data-sidx]').forEach((b) => b.addEventListener('click', () => {
          stopExtras(); speakIdx = Number(b.getAttribute('data-sidx')); speakTranscript = ''; speakPrepSecs = 60; speakTalkSecs = 120; paintSpeaking(panel);
        }));
        panel.querySelector('#spk-listen-prompt').addEventListener('click', () => window.LexiApp.speech.speak(mod.prompt));
        panel.querySelector('#spk-play-band8').addEventListener('click', () => window.LexiApp.speech.speak(mod.sampleBand8, null, 0.92));
        panel.querySelectorAll('[data-shadow-slow]').forEach((b) => b.addEventListener('click', () => window.LexiApp.speech.speak(b.getAttribute('data-shadow-slow'), null, 0.75)));
        panel.querySelectorAll('[data-shadow-norm]').forEach((b) => b.addEventListener('click', () => window.LexiApp.speech.speak(b.getAttribute('data-shadow-norm'), null, 0.95)));
        panel.querySelector('#spk-timer-prep').addEventListener('click', () => {
          if (activeTimer) clearInterval(activeTimer); speakPrepSecs = 60;
          activeTimer = setInterval(() => {
            speakPrepSecs -= 1; const el = panel.querySelector('#prep-val'); if (el) el.textContent = formatTimer(speakPrepSecs);
            if (speakPrepSecs <= 0) { clearInterval(activeTimer); activeTimer = null; window.LexiApp.ui.toast('Hết 1 phút chuẩn bị!'); }
          }, 1000);
        });
        panel.querySelector('#spk-timer-talk').addEventListener('click', () => {
          if (activeTimer) clearInterval(activeTimer); speakTalkSecs = 120;
          activeTimer = setInterval(() => {
            speakTalkSecs -= 1; const el = panel.querySelector('#talk-val'); if (el) el.textContent = formatTimer(speakTalkSecs);
            if (speakTalkSecs <= 0) { clearInterval(activeTimer); activeTimer = null; window.LexiApp.ui.toast('Hoàn thành 2 phút nói!'); }
          }, 1000);
        });
        panel.querySelector('#spk-transcript').addEventListener('input', (e) => { speakTranscript = e.target.value; });
        const spkAiBtn = panel.querySelector('#spk-local-eval-btn');
        if (spkAiBtn) spkAiBtn.addEventListener('click', async () => {
          if (!speakTranscript.trim()) { window.LexiApp.ui.toast('Hãy ghi âm hoặc gõ câu trả lời tiếng Anh trước khi phân tích.', 'error'); return; }
          window.LexiApp.ui.toast('Đang phân tích Speaking 4 tiêu chí...');
          const ev = await window.LexiApp.feedback.evaluateSpeaking(speakTranscript, { prompt: mod.prompt, sampleAnswer: mod.sampleBand8 });
          window.LexiApp.ui.openModal(`Phân tích Speaking 4 Tiêu chí (${ev.source})`, `<div class="text-sm" style="white-space:pre-wrap; line-height:1.65;">${esc(window.LexiApp.feedback.formatEvalText(ev))}</div>`);
        });
        const micBtn = panel.querySelector('#spk-mic-btn');
        if (micBtn && recSupported) {
          micBtn.addEventListener('click', () => {
            if (activeRecognition) { activeRecognition.stop(); activeRecognition = null; paintSpeaking(panel); return; }
            try {
              const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
              const rec = new SR();
              rec.lang = store.getProfile().accent || 'en-GB';
              rec.continuous = true; rec.interimResults = true;
              const baseText = speakTranscript ? speakTranscript + ' ' : '';
              rec.onresult = (ev) => {
                let full = ''; for (let i = 0; i < ev.results.length; i++) full += ev.results[i][0].transcript;
                speakTranscript = (baseText + full).trim();
                const ta = panel.querySelector('#spk-transcript'); if (ta) ta.value = speakTranscript;
              };
              rec.onerror = () => { activeRecognition = null; window.LexiApp.ui.toast('Không truy cập được micro.', 'error'); paintSpeaking(panel); };
              rec.onend = () => { activeRecognition = null; paintSpeaking(panel); };
              activeRecognition = rec; rec.start(); micBtn.textContent = '⏹ Dừng ghi âm';
            } catch (err) { window.LexiApp.ui.toast('Không thể khởi động micro.', 'error'); }
          });
        }
        panel.querySelectorAll('[data-rub]').forEach((sel) => sel.addEventListener('change', (e) => {
          speakRubric[sel.getAttribute('data-rub')] = Number(e.target.value); paintSpeaking(panel);
        }));
        panel.querySelector('#spk-save-log').addEventListener('click', () => {
          store.recordSpeakingLog({ moduleId: mod.id, title: mod.title, stageId: mod.stageId, transcript: speakTranscript, rubric: { ...speakRubric }, avgBand });
          window.LexiApp.ui.toast(`Đã lưu lượt luyện nói (Band ${avgBand.toFixed(1)})!`, 'success');
          paintSpeaking(panel);
        });
      }

      panel.querySelectorAll('[data-stier]').forEach((b) => b.addEventListener('click', () => {
        stopExtras(); speakTier = b.getAttribute('data-stier'); paintSpeaking(panel);
      }));
    }

    function paintReading(panel) {
      const passages = data.reading;
      const theory = data.readingTheory || [];
      const p = passages[readIdx] || passages[0];
      const doneMap = (store.getState().skills && store.getState().skills.readingCompleted) || {};

      panel.innerHTML = `
        <div class="flex-col gap-4">
          ${theory.length ? `
            <details class="card card-muted" id="read-theory-details" ${readingTheoryOpen ? 'open' : ''}>
              <summary class="font-bold text-sm" style="cursor:pointer;">📚 Lý thuyết &amp; Chiến lược IELTS Reading Band 8.0 (${theory.length} chuyên đề)</summary>
              <div class="grid-2 mt-3">
                ${theory.map((t) => `
                  <div class="example-row text-sm">
                    <div class="font-bold text-success mb-1">${esc(t.title)}</div>
                    <div class="text-muted">${esc(t.summary)}</div>
                  </div>
                `).join('')}
              </div>
            </details>
          ` : ''}

          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-1 flex-wrap">
              ${passages.map((item, i) => {
                const done = doneMap[item.id];
                return `<button type="button" class="btn btn-sm ${i === readIdx ? 'btn-primary' : ''}" data-ridx="${i}">Bài ${i + 1} (${esc(item.band)})${done ? ' ✓' : ''}</button>`;
              }).join('')}
            </div>
            ${doneMap[p.id] ? `<span class="badge badge-green">Cao nhất: ${doneMap[p.id].bestScore}%</span>` : ''}
          </div>

          <div class="reading-split">
            <article class="card flex-col gap-4">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span class="badge badge-blue">Reading · GĐ ${p.stageId} · Band ${esc(p.band)}</span>
                  <h3 class="section-heading mt-2" style="font-size:1.28rem;">${esc(p.title)}</h3>
                  <p class="text-xs text-muted mt-1">${esc(p.subtitle)} · <em>Bôi đen để Highlight hoặc bấm từ đơn để tra nghĩa &amp; lưu từ mới</em></p>
                </div>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-sm" id="rd-hl-btn">🖍 Highlight</button>
                  <button type="button" class="btn btn-sm btn-ghost" id="rd-hl-clear">Xóa HL</button>
                  <button type="button" class="btn btn-sm btn-ghost" id="rd-open-sim">🎓 Thi 60p</button>
                </div>
              </div>
              <div class="flex-col gap-3" id="rd-passage-body">
                ${p.paragraphs.map((para) => `
                  <div class="passage-para">
                    <span class="para-label">${esc(para.label)}</span>
                    <p>${esc(para.text)}</p>
                  </div>
                `).join('')}
              </div>
              <details class="distractor-details">
                <summary>Xem bảng Paraphrase Map (Từ câu hỏi ↔ Từ trong bài)</summary>
                <div class="table-wrap mt-2">
                  <table>
                    <thead><tr><th>Trong câu hỏi</th><th>Trong bài đọc</th><th>Nghĩa</th></tr></thead>
                    <tbody>
                      ${p.paraphraseMap.map((pm) => `<tr><td>${esc(pm.questionTerm)}</td><td class="font-semibold">${esc(pm.passageTerm)}</td><td class="text-muted">${esc(pm.meaning)}</td></tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </details>
            </article>

            <div id="reading-quiz-mount"></div>
          </div>
        </div>
      `;

      const rtd = panel.querySelector('#read-theory-details');
      if (rtd) rtd.addEventListener('toggle', () => { readingTheoryOpen = rtd.open; });

      const rdSim = panel.querySelector('#rd-open-sim');
      if (rdSim) rdSim.addEventListener('click', () => window.LexiApp.navigate('tests', { tab: 'ielts' }));

      const hlBtn = panel.querySelector('#rd-hl-btn');
      if (hlBtn) hlBtn.addEventListener('click', () => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) { window.LexiApp.ui.toast('Hãy bôi đen đoạn chữ trong bài đọc trước.'); return; }
        const range = sel.getRangeAt(0);
        const body = panel.querySelector('#rd-passage-body');
        if (!body || !body.contains(range.commonAncestorContainer)) return;
        try {
          const mark = document.createElement('mark');
          mark.className = 'reading-hl';
          range.surroundContents(mark);
          sel.removeAllRanges();
        } catch (e) { window.LexiApp.ui.toast('Hãy bôi đen trong cùng một đoạn văn nhé.'); }
      });
      const hlClr = panel.querySelector('#rd-hl-clear');
      if (hlClr) hlClr.addEventListener('click', () => {
        panel.querySelectorAll('mark.reading-hl').forEach((m) => {
          m.replaceWith(document.createTextNode(m.textContent || ''));
        });
      });

      const pBody = panel.querySelector('#rd-passage-body');
      if (pBody) pBody.addEventListener('dblclick', () => {
        const raw = (window.getSelection() ? window.getSelection().toString() : '').trim().replace(/[^a-zA-Z-]/g, '');
        if (!raw || raw.length < 2) return;
        const hit = store.getAllVocab().find((w) => (w.word || '').toLowerCase() === raw.toLowerCase());
        window.LexiApp.ui.openModal(`Tra từ nhanh: ${raw}`, hit ? `
          <div class="flex-col gap-2 text-sm">
            <div><strong style="font-size:1.15rem;">${esc(hit.word)}</strong> <span class="badge">${esc(hit.pos)}</span> <span class="vocab-ipa">${esc(hit.ipa || '')}</span></div>
            <div class="font-semibold" style="color:var(--accent-primary);">${esc(hit.meaning)}</div>
            ${hit.example ? `<div class="example-row"><div class="example-en">${esc(hit.example)}</div><div class="example-vi">${esc(hit.exampleVi || '')}</div></div>` : ''}
            <button type="button" class="btn btn-sm btn-primary mt-2" id="pop-diff-save">★ Đánh dấu từ khó để ôn SRS</button>
          </div>
        ` : `
          <div class="flex-col gap-2 text-sm">
            <p class="text-muted">Chưa có "${esc(raw)}" trong kho offline. Bạn có thể lưu nhanh vào từ cá nhân:</p>
            <input id="pop-custom-vi" class="input" placeholder="Nhập nghĩa tiếng Việt..." />
            <button type="button" class="btn btn-sm btn-primary" id="pop-custom-save">+ Lưu vào kho từ cá nhân</button>
          </div>
        `);
        const ds = document.getElementById('pop-diff-save');
        if (ds && hit) ds.addEventListener('click', () => { store.toggleDifficultVocab(hit.id); window.LexiApp.ui.toast(`Đã đánh dấu "${hit.word}" là từ khó!`, 'success'); window.LexiApp.ui.closeModal(); });
        const cs = document.getElementById('pop-custom-save');
        if (cs) cs.addEventListener('click', () => {
          const vi = (document.getElementById('pop-custom-vi').value || '').trim();
          if (!vi) return;
          store.addCustomVocab({ word: raw, meaning: vi, pos: 'n', topic: 'Reading Lookup', stageId: p.stageId || 3 });
          window.LexiApp.ui.toast(`Đã lưu "${raw}" vào kho cá nhân!`, 'success');
          window.LexiApp.ui.closeModal();
        });
      });

      panel.querySelectorAll('[data-ridx]').forEach((b) => b.addEventListener('click', () => {
        stopExtras(); readIdx = Number(b.getAttribute('data-ridx')); paintReading(panel);
      }));

      window.LexiApp.components.quizEngine.mount(panel.querySelector('#reading-quiz-mount'), {
        title: `Bài tập Đọc hiểu — Bài ${readIdx + 1} (Band ${p.band})`,
        subtitle: 'Câu sai tự động lưu vào Sổ tay lỗi sai (nhóm Đọc).',
        questions: p.questions,
        sourceLabel: `Đọc · GĐ ${p.stageId}`,
        stageId: p.stageId,
        passScore: 75,
        onComplete: (summary) => store.recordReadingResult(p.id, summary.percentage)
      });
    }

    function paintWriting(panel) {
      const prompts = data.writing;
      const theory = data.writingTheory || [];
      const wp = prompts[writeIdx] || prompts[0];
      const currentText = writeDraftMap[wp.id] || '';
      const words = countWords(currentText);
      const savedEssays = ((store.getState().skills && store.getState().skills.writingEssays) || []);

      panel.innerHTML = `
        <div class="flex-col gap-4">
          ${theory.length ? `
            <details class="card card-muted" id="write-theory-details" ${writingTheoryOpen ? 'open' : ''}>
              <summary class="font-bold text-sm" style="cursor:pointer;">📚 Lý thuyết &amp; Khung viết IELTS Writing Band 8.0 (${theory.length} chuyên đề)</summary>
              <div class="grid-2 mt-3">
                ${theory.map((t) => `
                  <div class="example-row text-sm">
                    <div class="font-bold text-success mb-1">${esc(t.title)}</div>
                    <div class="text-muted">${esc(t.summary)}</div>
                  </div>
                `).join('')}
              </div>
            </details>
          ` : ''}

          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-1 flex-wrap">
              ${prompts.map((item, i) => `<button type="button" class="btn btn-sm ${i === writeIdx ? 'btn-primary' : ''}" data-widx="${i}">Đề ${i + 1} (${esc(item.band)})</button>`).join('')}
            </div>
            <span class="badge badge-amber">${esc(wp.taskType)}</span>
          </div>

          <section class="card card-accent flex-col gap-3">
            <h3 class="card-title">${esc(wp.title)}</h3>
            <p class="text-sm" style="line-height:1.65;">${esc(wp.prompt)}</p>
            ${wp.dataTable ? `
              <div class="table-wrap">
                <table>
                  <thead><tr>${wp.dataTable.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>${wp.dataTable.rows.map((r) => `<tr>${r.map((c, ci) => `<td class="${ci === 0 ? 'font-semibold' : 'mono'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>
            ` : ''}
            ${wp.processSteps ? `
              <div class="process-flow">
                ${wp.processSteps.map((st) => `<div class="process-step">${esc(st)}</div>`).join('')}
              </div>
            ` : ''}
            <details class="distractor-details">
              <summary>Xem khung dàn ý chuẩn Band 8.0</summary>
              <ul class="mt-2" style="margin:0; padding-left:1.2rem; font-size:0.87rem;">
                ${wp.structureOutline.map((o) => `<li class="mb-1">${esc(o)}</li>`).join('')}
              </ul>
            </details>
            <div class="flex items-center gap-1 flex-wrap">
              <span class="text-xs text-muted">Cụm từ gợi ý (bấm để chèn):</span>
              ${wp.band8Phrases.map((ph) => `<button type="button" class="btn btn-sm btn-ghost" data-insert-phrase="${esc(ph)}">+ ${esc(ph)}</button>`).join('')}
            </div>
          </section>

          <section class="card flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <label class="card-title" for="wri-editor">Khu vực viết bài</label>
              <span id="wri-count-badge" class="badge ${words >= wp.minWords ? 'badge-green' : 'badge-amber'}">${words} / ${wp.minWords}+ từ</span>
            </div>
            <textarea id="wri-editor" class="textarea" style="min-height:200px; line-height:1.7;" placeholder="Viết bài của bạn tại đây, sau đó nhấn Kiểm tra nhanh chuẩn Band 8.0...">${esc(currentText)}</textarea>
            <div class="flex items-center justify-between flex-wrap gap-2">
              <button type="button" class="btn btn-sm" id="wri-analyze-btn">🔍 Phân tích nhanh</button>
              <button type="button" class="btn btn-sm btn-amber" id="wri-local-eval-btn">Chấm 4 tiêu chí IELTS</button>
              <button type="button" class="btn btn-primary" id="wri-save-btn">💾 Lưu bản nháp</button>
            </div>

            ${writeAnalysis ? `
              <div class="card card-muted flex-col gap-3 mt-1">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <h4 class="card-title text-sm">Phân tích tự động (Offline)</h4>
                  <div class="flex gap-2 flex-wrap">
                    <span class="badge badge-blue">Đa dạng từ vựng: ${writeAnalysis.lexicalDiversity}%</span>
                    <span class="badge badge-amber">${esc(writeAnalysis.readiness)}</span>
                  </div>
                </div>
                ${writeAnalysis.issues.length ? `
                  <div class="feedback-block wrong-box">
                    <div class="font-bold text-error mb-1">Cần sửa ngay (${writeAnalysis.issues.length}):</div>
                    <ul style="margin:0; padding-left:1.1rem; font-size:0.86rem;">
                      ${writeAnalysis.issues.map((x) => `<li>${x}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
                ${writeAnalysis.upgrades.length ? `
                  <div class="feedback-block tip-box">
                    <div class="font-bold mb-1">Gợi ý nâng cấp Band 8.0+ (${writeAnalysis.upgrades.length}):</div>
                    <ul style="margin:0; padding-left:1.1rem; font-size:0.86rem;">
                      ${writeAnalysis.upgrades.map((x) => `<li>${x}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
                ${writeAnalysis.strengths.length ? `
                  <div class="feedback-block correct-box">
                    <div class="font-bold text-success mb-1">Điểm mạnh ghi nhận:</div>
                    <ul style="margin:0; padding-left:1.1rem; font-size:0.86rem;">
                      ${writeAnalysis.strengths.map((x) => `<li>${x}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </section>

          <section class="grid-2">
            <div class="card card-muted flex-col gap-2">
              <span class="badge badge-amber" style="width:fit-content;">Bài mẫu Band 6.0</span>
              <p class="text-sm" style="white-space:pre-line; line-height:1.65;">${esc(wp.modelBand6)}</p>
            </div>
            <div class="card card-accent flex-col gap-2">
              <span class="badge badge-green" style="width:fit-content;">Bài mẫu Band 8.0+</span>
              <p class="text-sm" style="white-space:pre-line; line-height:1.65;">${esc(wp.modelBand8)}</p>
              <div class="text-xs text-muted mt-1">
                <strong>Điểm nâng cấp từ 6.0 → 8.0+:</strong>
                <ul style="margin:4px 0 0; padding-left:1.1rem;">
                  ${wp.upgradeNotes.map((u) => `<li>${esc(u)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </section>

          ${savedEssays.length ? `
            <section class="flex-col gap-2">
              <h3 class="card-title">Bài viết đã lưu (${savedEssays.length})</h3>
              ${savedEssays.slice(0, 8).map((e) => `
                <details class="card card-muted">
                  <summary class="flex items-center justify-between gap-2" style="cursor:pointer;">
                    <span class="font-semibold text-sm">${esc(e.title)}</span>
                    <span class="flex items-center gap-2">
                      <span class="badge badge-green">${e.wordCount} từ</span>
                      <span class="text-xs text-muted">${new Date(e.date).toLocaleDateString('vi-VN')}</span>
                    </span>
                  </summary>
                  <p class="text-sm mt-3" style="white-space:pre-line; line-height:1.65;">${esc(e.text)}</p>
                  <div class="flex justify-end mt-2">
                    <button type="button" class="btn btn-sm btn-ghost text-error" data-del-essay="${esc(e.id)}">Xóa bài</button>
                  </div>
                </details>
              `).join('')}
            </section>
          ` : ''}
        </div>
      `;

      const wtd = panel.querySelector('#write-theory-details');
      if (wtd) wtd.addEventListener('toggle', () => { writingTheoryOpen = wtd.open; });

      panel.querySelectorAll('[data-widx]').forEach((b) => b.addEventListener('click', () => {
        writeIdx = Number(b.getAttribute('data-widx')); writeAnalysis = null; paintWriting(panel);
      }));
      const editor = panel.querySelector('#wri-editor');
      const badge = panel.querySelector('#wri-count-badge');
      editor.addEventListener('input', () => {
        writeDraftMap[wp.id] = editor.value;
        const wc = countWords(editor.value);
        badge.textContent = `${wc} / ${wp.minWords}+ từ`;
        badge.className = `badge ${wc >= wp.minWords ? 'badge-green' : 'badge-amber'}`;
      });
      panel.querySelectorAll('[data-insert-phrase]').forEach((b) => b.addEventListener('click', () => {
        const phrase = b.getAttribute('data-insert-phrase');
        const cur = editor.value;
        editor.value = cur + (cur && !cur.endsWith(' ') ? ' ' : '') + phrase + ' ';
        writeDraftMap[wp.id] = editor.value; editor.focus(); editor.dispatchEvent(new Event('input'));
      }));
      panel.querySelector('#wri-analyze-btn').addEventListener('click', () => {
        writeDraftMap[wp.id] = editor.value; writeAnalysis = analyzeWriting(editor.value, wp.minWords); paintWriting(panel);
      });
      const wriAiBtn = panel.querySelector('#wri-local-eval-btn');
      if (wriAiBtn) wriAiBtn.addEventListener('click', async () => {
        writeDraftMap[wp.id] = editor.value;
        if (!editor.value.trim()) { window.LexiApp.ui.toast('Hãy viết ít nhất vài câu trước khi chấm.', 'error'); return; }
        window.LexiApp.ui.toast('Đang phân tích 4 tiêu chí IELTS...');
        const ev = await window.LexiApp.feedback.evaluateWriting(editor.value, wp);
        const txt = window.LexiApp.feedback.formatEvalText(ev);
        window.LexiApp.ui.openModal(`Chấm Writing 4 Tiêu chí (${ev.source})`, `<div class="text-sm" style="white-space:pre-wrap; line-height:1.65;">${esc(txt)}</div>`);
      });
      panel.querySelector('#wri-save-btn').addEventListener('click', () => {
        const text = editor.value.trim();
        if (!text) { window.LexiApp.ui.toast('Hãy nhập nội dung bài viết trước khi lưu.', 'error'); return; }
        store.saveWritingEssay({ promptId: wp.id, title: wp.title, stageId: wp.stageId, text, wordCount: countWords(text) });
        window.LexiApp.ui.toast('Đã lưu bài viết vào bộ nhớ riêng tư!', 'success');
        paintWriting(panel);
      });
      panel.querySelectorAll('[data-del-essay]').forEach((b) => b.addEventListener('click', () => {
        store.deleteWritingEssay(b.getAttribute('data-del-essay')); window.LexiApp.ui.toast('Đã xóa bài viết.'); paintWriting(panel);
      }));
    }

    function paintIelts8Lab(panel) {
      const pack = window.LexiApp.ENGLISH_MASTERY_PACK || {};
      const guide = pack.ieltsRubricGuide || { source: '', criteria: [], rewrites: [] };
      const dialogues = pack.shadowingDialogues || [];
      const ladder = window.LexiApp.ENGLISH_BAND_LADDER || { steps: [], evolutions: [] };
      const steps = ladder.steps || [];
      const evolutions = ladder.evolutions || [];
      if (shadowIdx >= dialogues.length) shadowIdx = 0;
      if (evIdx >= evolutions.length) evIdx = 0;

      const filteredRewrites = (guide.rewrites || []).filter((rw) => {
        if (rewriteFilter === 'Writing') return rw.task.toLowerCase().includes('writing');
        if (rewriteFilter === 'Speaking') return rw.task.toLowerCase().includes('speaking');
        return true;
      });
      const curDialogue = dialogues[shadowIdx] || null;
      const curEv = evolutions[evIdx] || null;

      const rungColors = ['#64748b', '#0891b2', '#2563eb', '#7c3aed', '#059669'];

      let subHtml = '';
      if (ielts8Sub === 'rubric') {
        subHtml = `
          <div class="flex-col gap-4">
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 class="card-title">🪜 Thang Nâng Band 5 Nấc: Từ Mất gốc (0.0) → IELTS 8.0+</h3>
                  <p class="text-xs text-muted mt-1">Đi từng nấc có Cổng kiểm tra (Exit Gate) rõ ràng — không nhảy cóc, không bỏ qua gốc rễ.</p>
                </div>
                <span class="badge badge-blue">6 Phase · 24 Chương</span>
              </div>

              <div class="flex-col gap-3">
                ${steps.map((st, idx) => {
                  const col = rungColors[idx % rungColors.length];
                  const targetStage = Array.isArray(st.phaseIds) && st.phaseIds.length ? st.phaseIds[0] : 0;
                  return `
                    <article class="card card-muted flex-col gap-2" style="border-left:4px solid ${col};">
                      <div class="flex items-center justify-between flex-wrap gap-2">
                        <div class="flex items-center gap-2 flex-wrap">
                          <span class="badge" style="background:${col};color:#fff;font-weight:700;">Nấc ${idx + 1} · ${esc(st.band)}</span>
                          <span class="badge badge-blue">${esc(st.cefr)}</span>
                          <span class="badge">${esc(st.phaseLabel)}</span>
                        </div>
                        <button type="button" class="btn btn-sm btn-primary" data-ladder-stage="${targetStage}">📘 Học Phase này →</button>
                      </div>
                      <h4 class="font-bold text-sm" style="margin:2px 0 0;">${esc(st.title)}</h4>
                      <p class="text-xs" style="line-height:1.65;"><strong>Trọng tâm:</strong> ${esc(st.focus)}</p>
                      <p class="text-xs text-muted" style="line-height:1.6;"><strong>4 Kỹ năng:</strong> ${esc(st.skills)}</p>
                      <div class="pcb-why-box text-xs"><strong>✅ ${esc(st.exitGate)}</strong></div>
                    </article>
                  `;
                }).join('')}
              </div>
            </section>

            <details class="reader-accordion card">
              <summary class="font-semibold text-sm" style="cursor:pointer;">📊 Bảng Rubric 4 Tiêu chí Chính thức IELTS (Band 6.0 → 7.0 → 8.0+) — ${esc(guide.source)}</summary>
              <div class="table-wrap mt-3">
                <table>
                  <thead>
                    <tr>
                      <th style="width:18%;">Tiêu chí</th>
                      <th style="width:26%;">Band 6.0 (Mức đạt cơ bản)</th>
                      <th style="width:26%;">Band 7.0 (Tốt)</th>
                      <th style="width:30%;">Band 8.0+ (Mục tiêu xuất sắc)</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(guide.criteria || []).map((c) => `
                      <tr>
                        <td><strong>${esc(c.code)}</strong><div class="text-xs text-muted">${esc(c.name)}</div></td>
                        <td class="text-xs">${fmtRich(c.b6)}</td>
                        <td class="text-xs">${fmtRich(c.b7)}</td>
                        <td class="text-xs" style="background:rgba(16,185,129,0.06);">${fmtRich(c.b8)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        `;
      } else if (ielts8Sub === 'rewrites') {
        const modeBar = `
          <div class="flex items-center justify-between flex-wrap gap-2">
            <div class="flex gap-1 flex-wrap">
              <button type="button" class="reader-tab-btn ${rewriteMode === 'ladder' ? 'active' : ''}" data-rw-mode="ladder">🪜 12 Chuỗi 5 Bậc (3.5 → 8.0+)</button>
              <button type="button" class="reader-tab-btn ${rewriteMode === '6to8' ? 'active' : ''}" data-rw-mode="6to8">🚀 12 Cặp nước rút (6.0 → 8.0+)</button>
            </div>
            <span class="text-xs text-muted">${rewriteMode === 'ladder' ? 'Cùng 1 ý Việt tiến hóa trực tiếp qua 5 mốc Band' : 'So sánh trực tiếp cách diễn đạt Band 6.0 và Band 8.0+'}</span>
          </div>
        `;

        if (rewriteMode === 'ladder' && curEv) {
          subHtml = `
            <div class="flex-col gap-3">
              ${modeBar}
              <div class="flex gap-1 flex-wrap">
                ${evolutions.map((ev, i) => `<button type="button" class="reader-tab-btn ${i === evIdx ? 'active' : ''}" data-ev-idx="${i}">#${i + 1}</button>`).join('')}
              </div>
              <section class="card flex-col gap-3">
                <div>
                  <span class="badge badge-blue">Chuỗi ${evIdx + 1} / ${evolutions.length}</span>
                  <h3 class="card-title mt-1">${esc(curEv.topic)}</h3>
                  <p class="text-xs text-muted mt-1"><strong>Ý tiếng Việt gốc:</strong> “${esc(curEv.viIdea)}”</p>
                </div>
                <div class="flex-col gap-2">
                  ${(curEv.rungs || []).map((r, rIdx) => {
                    const col = rungColors[rIdx % rungColors.length];
                    return `
                      <div class="example-row flex items-start justify-between gap-2" style="border-left:4px solid ${col};">
                        <div style="flex:1; min-width:0;">
                          <div class="flex items-center gap-2 flex-wrap mb-1">
                            <span class="badge" style="background:${col};color:#fff;font-weight:700;">Band ${esc(r.band)}</span>
                          </div>
                          <div class="text-sm font-semibold" lang="en" style="line-height:1.55;">${esc(r.text)}</div>
                          <div class="text-xs text-muted mt-1">↳ ${esc(r.note)}</div>
                        </div>
                        <button type="button" class="btn btn-sm btn-ghost btn-icon" data-i8-speak="${esc(r.text)}" title="Nghe câu Band ${esc(r.band)}">🔊</button>
                      </div>
                    `;
                  }).join('')}
                </div>
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <button type="button" class="btn btn-sm" data-ev-idx="${(evIdx - 1 + evolutions.length) % evolutions.length}">← Chuỗi trước</button>
                  <button type="button" class="btn btn-sm btn-primary" data-ev-idx="${(evIdx + 1) % evolutions.length}">Chuỗi tiếp theo →</button>
                </div>
              </section>
            </div>
          `;
        } else {
          subHtml = `
            <div class="flex-col gap-3">
              ${modeBar}
              <div class="flex gap-1 flex-wrap">
                ${['ALL', 'Writing', 'Speaking'].map((f) => `<button type="button" class="reader-tab-btn ${rewriteFilter === f ? 'active' : ''}" data-rw-filter="${f}">${f === 'ALL' ? `Tất cả (${(guide.rewrites || []).length})` : f}</button>`).join('')}
              </div>
              ${filteredRewrites.map((rw) => `
                <article class="card flex-col gap-3">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <span class="badge badge-blue">${esc(rw.task)}</span>
                    <button type="button" class="btn btn-sm btn-ghost" data-i8-speak="${esc(rw.band8)}">🔊 Nghe mẫu Band 8.0+</button>
                  </div>
                  <div class="ielts-compare-grid">
                    <div class="feedback-block wrong-box text-sm">
                      <div class="text-xs font-bold text-error mb-1">✕ MỨC BAND 6.0</div>
                      <div>${esc(rw.band6)}</div>
                    </div>
                    <div class="feedback-block right-box text-sm" style="background:var(--status-success-bg);border:1px solid var(--status-success-border);border-radius:var(--radius-sm);padding:0.75rem;">
                      <div class="text-xs font-bold text-success mb-1">✓ NÂNG CẤP BAND 8.0+</div>
                      <div>${esc(rw.band8)}</div>
                    </div>
                  </div>
                  <div class="pcb-why-box text-xs"><strong>Tại sao đạt Band 8.0+:</strong> ${fmtRich(rw.why)}</div>
                </article>
              `).join('')}
            </div>
          `;
        }
      } else if (curDialogue) {
        subHtml = `
          <div class="flex-col gap-4">
            <div class="flex gap-1 flex-wrap">
              ${dialogues.map((d, idx) => `<button type="button" class="reader-tab-btn ${idx === shadowIdx ? 'active' : ''}" data-sh-idx="${idx}">#${idx + 1} · ${esc(d.level)}</button>`).join('')}
            </div>
            <section class="card flex-col gap-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span class="badge badge-cyan">${esc(curDialogue.level)}</span>
                  <h3 class="card-title mt-1">${esc(curDialogue.title)}</h3>
                </div>
                <div class="flex gap-2 flex-wrap">
                  <button type="button" class="btn btn-sm ${shadowHideB ? 'btn-amber' : ''}" id="sh-hide-b-btn">${shadowHideB ? '👁 Hiện lời vai B' : '🙈 Ẩn lời vai B để tự nói'}</button>
                  <button type="button" class="btn btn-sm btn-primary" id="sh-play-all">🔊 Nghe cả hội thoại</button>
                </div>
              </div>
              <div class="flex-col gap-2">
                ${(curDialogue.turns || []).map((t) => {
                  const isB = t.role === 'B';
                  const hideText = isB && shadowHideB;
                  return `
                    <div class="example-row flex items-start justify-between gap-2" style="${isB ? 'border-left:3px solid var(--accent-primary);' : 'border-left:3px solid var(--accent-cyan);'}">
                      <div style="flex:1;">
                        <div class="text-xs font-bold mb-1">${isB ? '👤 Vai B (Bạn luyện nói)' : '🎙 Vai A (Giám khảo / Đồng nghiệp)'}</div>
                        <div class="text-sm font-semibold" style="${hideText ? 'filter:blur(6px);user-select:none;' : ''}">${esc(t.en)}</div>
                        <div class="text-xs text-muted mt-1">Gợi ý nghĩa: ${esc(t.vi)}</div>
                      </div>
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-i8-speak="${esc(t.en)}" title="Nghe câu này">🔊</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          </div>
        `;
      }

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="reader-stepper-bar">
            <div class="reader-chapter-tabs" role="tablist">
              <button type="button" class="reader-tab-btn ${ielts8Sub === 'rubric' ? 'active' : ''}" data-i8-sub="rubric">🪜 Thang 5 Nấc (0.0→8.0+)</button>
              <button type="button" class="reader-tab-btn ${ielts8Sub === 'rewrites' ? 'active' : ''}" data-i8-sub="rewrites">✨ Tiến hóa câu 5 Bậc (3.5→8.0+)</button>
              <button type="button" class="reader-tab-btn ${ielts8Sub === 'shadowing' ? 'active' : ''}" data-i8-sub="shadowing">🗣 10 Hội thoại Shadowing</button>
            </div>
            <button type="button" class="btn btn-sm btn-ghost" id="i8-goto-speech">🔊 Sang Nối âm &amp; 120 Chunks →</button>
          </div>
          ${subHtml}
        </div>
      `;

      panel.querySelectorAll('[data-i8-sub]').forEach((b) => b.addEventListener('click', () => { ielts8Sub = b.getAttribute('data-i8-sub'); paintIelts8Lab(panel); }));
      panel.querySelectorAll('[data-rw-mode]').forEach((b) => b.addEventListener('click', () => { rewriteMode = b.getAttribute('data-rw-mode'); paintIelts8Lab(panel); }));
      panel.querySelectorAll('[data-ev-idx]').forEach((b) => b.addEventListener('click', () => { evIdx = Number(b.getAttribute('data-ev-idx')); paintIelts8Lab(panel); }));
      panel.querySelectorAll('[data-rw-filter]').forEach((b) => b.addEventListener('click', () => { rewriteFilter = b.getAttribute('data-rw-filter'); paintIelts8Lab(panel); }));
      panel.querySelectorAll('[data-sh-idx]').forEach((b) => b.addEventListener('click', () => { shadowIdx = Number(b.getAttribute('data-sh-idx')); paintIelts8Lab(panel); }));
      panel.querySelectorAll('[data-ladder-stage]').forEach((b) => b.addEventListener('click', () => {
        window.LexiApp.navigate('roadmap', { stageId: Number(b.getAttribute('data-ladder-stage')) });
      }));
      panel.querySelectorAll('[data-i8-speak]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.speech) window.LexiApp.speech.speak(b.getAttribute('data-i8-speak'));
      }));
      const hideBtn = panel.querySelector('#sh-hide-b-btn');
      if (hideBtn) hideBtn.addEventListener('click', () => { shadowHideB = !shadowHideB; paintIelts8Lab(panel); });
      const playAllBtn = panel.querySelector('#sh-play-all');
      if (playAllBtn && curDialogue) {
        playAllBtn.addEventListener('click', () => {
          const joined = (curDialogue.turns || []).map((t) => t.en).join('. ');
          if (window.LexiApp.speech) window.LexiApp.speech.speak(joined, { rate: 0.95 });
        });
      }
      const goSpeech = panel.querySelector('#i8-goto-speech');
      if (goSpeech) goSpeech.addEventListener('click', () => window.LexiApp.navigate('grammar', { tab: 'speech' }));
    }

    function paintEngineeringEnglish(panel) {
      const bridge = window.LexiApp.DUAL_TRACK_BRIDGE || {};
      const dsLabs = bridge.datasheetReadingLabs || [];
      const commLabs = bridge.engineeringCommLabs || [];
      if (dsIdx >= dsLabs.length) dsIdx = 0;
      const curDs = dsLabs[dsIdx] || null;
      const doneCount = dsLabs.filter((d) => store.isDatasheetDone && store.isDatasheetDone(d.id)).length;

      let subHtml = '';
      if (engSub === 'datasheet' && curDs) {
        const isDone = store.isDatasheetDone && store.isDatasheetDone(curDs.id);
        subHtml = `
          <div class="flex-col gap-4">
            <div class="flex gap-1 flex-wrap">
              ${dsLabs.map((d, idx) => {
                const done = store.isDatasheetDone && store.isDatasheetDone(d.id);
                return `<button type="button" class="reader-tab-btn ${idx === dsIdx ? 'active' : ''}" data-ds-idx="${idx}">${done ? '✓ ' : ''}Lab ${idx + 1}</button>`;
              }).join('')}
            </div>

            <section class="card flex-col gap-3">
              <div class="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <div class="flex gap-2 flex-wrap">
                    <span class="badge badge-cyan">${esc(curDs.cefr)}</span>
                    <span class="badge badge-blue">${esc(curDs.source)}</span>
                  </div>
                  <h3 class="card-title mt-2">${esc(curDs.title)}</h3>
                </div>
                <div class="flex gap-2">
                  <button type="button" class="btn btn-sm" id="ds-speak-btn">🔊 Nghe đọc Datasheet</button>
                  <button type="button" class="btn btn-sm ${isDone ? 'btn-primary' : ''}" id="ds-done-toggle">${isDone ? '✓ Đã hoàn thành' : 'Đánh dấu đã hiểu'}</button>
                </div>
              </div>

              <div class="formula-box focus-prose" style="font-family:var(--font-sans);font-size:0.93rem;line-height:1.78;">
                ${esc(curDs.excerpt)}
              </div>

              <div>
                <div class="text-xs font-bold text-muted mb-2">📌 THUẬT NGỮ TRỌNG TÂM TRONG ĐOẠN TRÍCH</div>
                <div class="flex-col gap-1">
                  ${(curDs.glossary || []).map(([term, meaning]) => `
                    <div class="text-xs"><strong style="color:var(--accent-primary);">${esc(term)}</strong>: ${esc(meaning)}</div>
                  `).join('')}
                </div>
              </div>

              <div class="flex-col gap-3 mt-1">
                <div class="text-xs font-bold text-muted">✅ KIỂM TRA ĐỌC HIỂU THÔNG SỐ (${(curDs.questions || []).length} câu)</div>
                ${(curDs.questions || []).map((q, qIdx) => {
                  const key = `${curDs.id}-${qIdx}`;
                  const picked = dsAnswers[key];
                  const answered = picked !== undefined;
                  const correct = picked === q.ans;
                  return `
                    <div class="card flex-col gap-2" style="padding:0.85rem; background:var(--bg-surface-muted);">
                      <div class="font-semibold text-sm">Câu ${qIdx + 1}: ${esc(q.q)}</div>
                      <div class="flex-col gap-1">
                        ${(q.opts || []).map((opt, oIdx) => {
                          let cls = 'btn btn-sm';
                          if (answered && oIdx === q.ans) cls += ' btn-primary';
                          else if (answered && oIdx === picked && !correct) cls += ' btn-danger-outline';
                          return `<button type="button" class="${cls}" style="justify-content:flex-start;text-align:left;" data-ds-ans="${key}|${oIdx}">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`;
                        }).join('')}
                      </div>
                      ${answered ? `<div class="text-xs mt-1 ${correct ? 'text-success' : 'text-error'}"><strong>${correct ? '✓ Chính xác!' : '✕ Chưa đúng:'}</strong> ${esc(q.exp)}</div>` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          </div>
        `;
      } else {
        const cats = ['ALL', ...Array.from(new Set(commLabs.map((c) => c.cat)))];
        const filteredComm = commLabs.filter((c) => commCat === 'ALL' || c.cat === commCat);
        subHtml = `
          <div class="flex-col gap-4">
            <div class="flex gap-1 flex-wrap">
              ${cats.map((ct) => `<button type="button" class="reader-tab-btn ${commCat === ct ? 'active' : ''}" data-comm-cat="${esc(ct)}">${ct === 'ALL' ? `Tất cả (${commLabs.length})` : esc(ct)}</button>`).join('')}
            </div>
            <div class="flex-col gap-3">
              ${filteredComm.map((cm) => `
                <article class="card flex-col gap-3">
                  <div class="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <span class="badge badge-cyan">${esc(cm.cat)}</span>
                      <h3 class="card-title mt-1">${fmtRich(cm.title)}</h3>
                      <div class="text-xs text-muted">${esc(cm.situation)}</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-primary" data-comm-speak="${esc(cm.en)}">🔊 Nghe mẫu EN</button>
                  </div>
                  <div class="example-row focus-prose">
                    <div class="text-sm font-semibold">${esc(cm.en)}</div>
                    <div class="text-xs text-muted mt-2">${esc(cm.vi)}</div>
                  </div>
                  <div class="flex gap-1 flex-wrap">
                    ${(cm.keyChunks || []).map((k) => `<span class="badge badge-blue">${esc(k)}</span>`).join('')}
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        `;
      }

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="reader-stepper-bar">
            <div class="reader-chapter-tabs" role="tablist">
              <button type="button" class="reader-tab-btn ${engSub === 'datasheet' ? 'active' : ''}" data-eng-sub="datasheet">📄 8 Bài đọc Datasheet (${doneCount}/${dsLabs.length})</button>
              <button type="button" class="reader-tab-btn ${engSub === 'comm' ? 'active' : ''}" data-eng-sub="comm">💬 12 Kịch bản Giao tiếp Kỹ sư</button>
            </div>
            <button type="button" class="btn btn-sm btn-ghost" id="eng-goto-vocab">📘 Kho 183 Từ vựng Nhúng/PCB →</button>
          </div>
          ${subHtml}
        </div>
      `;

      panel.querySelectorAll('[data-eng-sub]').forEach((b) => b.addEventListener('click', () => { engSub = b.getAttribute('data-eng-sub'); paintEngineeringEnglish(panel); }));
      panel.querySelectorAll('[data-ds-idx]').forEach((b) => b.addEventListener('click', () => { dsIdx = Number(b.getAttribute('data-ds-idx')); paintEngineeringEnglish(panel); }));
      panel.querySelectorAll('[data-comm-cat]').forEach((b) => b.addEventListener('click', () => { commCat = b.getAttribute('data-comm-cat'); paintEngineeringEnglish(panel); }));
      panel.querySelectorAll('[data-comm-speak]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.speech) window.LexiApp.speech.speak(b.getAttribute('data-comm-speak'));
      }));
      const dsSpeak = panel.querySelector('#ds-speak-btn');
      if (dsSpeak && curDs) dsSpeak.addEventListener('click', () => { if (window.LexiApp.speech) window.LexiApp.speech.speak(curDs.excerpt, { rate: 0.92 }); });
      const dsDoneBtn = panel.querySelector('#ds-done-toggle');
      if (dsDoneBtn && curDs) {
        dsDoneBtn.addEventListener('click', () => {
          if (store.toggleDatasheetDone) store.toggleDatasheetDone(curDs.id);
          paintEngineeringEnglish(panel);
        });
      }
      panel.querySelectorAll('[data-ds-ans]').forEach((b) => b.addEventListener('click', () => {
        const [key, oIdxStr] = b.getAttribute('data-ds-ans').split('|');
        dsAnswers[key] = Number(oIdxStr);
        if (curDs && (curDs.questions || []).every((q, qi) => dsAnswers[`${curDs.id}-${qi}`] === q.ans)) {
          if (store.toggleDatasheetDone) store.toggleDatasheetDone(curDs.id, true);
        }
        paintEngineeringEnglish(panel);
      }));
      const goVocab = panel.querySelector('#eng-goto-vocab');
      if (goVocab) goVocab.addEventListener('click', () => window.LexiApp.navigate('embedded', { tab: 'english' }));
    }

    function paintPronunciationStudio(panel) {
      const pw = window.LexiApp.ENGLISH_PRON_WRITING_V36 || { minimalPairs: [], stressConnected: [] };
      const doneMap = (store.getLmsState && store.getLmsState().pronunciationDone) || {};
      let mediaRecorder = null;
      let chunks = [];

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="card flex-col gap-2" style="border-left:4px solid var(--accent-primary);">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title">🔊 Pronunciation Studio — 18 Minimal Pairs &amp; Connected Speech</h3>
                <p class="text-xs text-muted" style="margin:2px 0 0;">Luyện phân biệt các cặp âm người Việt hay nhầm nhất, trọng âm từ/câu, nối âm và tự ghi âm đối chiếu giọng chuẩn UK/US.</p>
              </div>
              <span class="badge badge-green">Đã luyện: ${Object.keys(doneMap).length}/${pw.minimalPairs.length + pw.stressConnected.length}</span>
            </div>
            <div class="flex items-center gap-2 flex-wrap pt-2" style="border-top:1px solid var(--border-subtle);">
              <button type="button" class="btn btn-sm btn-primary" id="pr-rec-start">🎙 Ghi âm tự nghe lại</button>
              <button type="button" class="btn btn-sm" id="pr-rec-stop" disabled>⏹ Dừng ghi</button>
              <audio id="pr-rec-audio" controls style="display:none;height:32px;"></audio>
              <span class="text-xs text-muted" id="pr-rec-note">Lưu ý trung thực: bản ghi âm cục bộ dùng để bạn tự nghe đối chiếu phát âm — ứng dụng không bịa điểm AI phát âm khi chưa có mô hình chấm âm vị chuẩn.</span>
            </div>
          </div>

          <h4 style="margin:0;font-size:0.95rem;font-weight:800;">1. 18 Cặp âm dễ nhầm (Minimal Pairs — Bấm từng từ để nghe so sánh)</h4>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:10px;">
            ${pw.minimalPairs.map((mp) => {
              const ok = Boolean(doneMap[mp.id]);
              return `
                <div class="card card-muted flex-col gap-2" style="padding:12px;border-color:${ok ? '#10b981' : 'var(--border-subtle)'};">
                  <div class="flex items-center justify-between gap-2">
                    <span class="badge badge-blue mono">${esc(mp.contrast)}</span>
                    <button type="button" class="btn btn-sm btn-ghost" data-pr-done="${esc(mp.id)}" data-pr-lbl="${esc(mp.a + ' vs ' + mp.b)}">${ok ? '✓ Đã luyện' : '○ Đánh dấu'}</button>
                  </div>
                  <div class="grid-2" style="gap:8px;">
                    <button type="button" class="btn btn-sm" data-pr-say="${esc(mp.a)}" style="flex-direction:column;height:auto;padding:7px;">
                      <strong>🔊 ${esc(mp.a)}</strong>
                      <span class="mono text-xs text-muted">${esc(mp.ipaA)}</span>
                      <span class="text-xs text-muted">${esc(mp.viA)}</span>
                    </button>
                    <button type="button" class="btn btn-sm" data-pr-say="${esc(mp.b)}" style="flex-direction:column;height:auto;padding:7px;">
                      <strong>🔊 ${esc(mp.b)}</strong>
                      <span class="mono text-xs text-muted">${esc(mp.ipaB)}</span>
                      <span class="text-xs text-muted">${esc(mp.viB)}</span>
                    </button>
                  </div>
                  <div class="text-xs text-muted">💡 ${esc(mp.tip)}</div>
                </div>
              `;
            }).join('')}
          </div>

          <h4 style="margin:6px 0 0;font-size:0.95rem;font-weight:800;">2. Trọng âm · Nối âm · Weak Forms &amp; Ngữ điệu (Connected Speech)</h4>
          <div class="flex-col gap-2">
            ${pw.stressConnected.map((sc) => {
              const ok = Boolean(doneMap[sc.id]);
              return `
                <div class="card card-muted flex-col gap-2" style="padding:12px;">
                  <div class="flex items-center justify-between flex-wrap gap-2">
                    <span class="badge badge-cyan">${esc(sc.type)}</span>
                    <div class="flex gap-1">
                      <button type="button" class="btn btn-sm" data-pr-say="${esc(sc.text.replace(/[_↗↘]/g, ' '))}">🔊 Nghe chuẩn</button>
                      <button type="button" class="btn btn-sm btn-ghost" data-pr-done="${esc(sc.id)}" data-pr-lbl="${esc(sc.type)}">${ok ? '✓ Đã luyện' : '○ Đánh dấu'}</button>
                    </div>
                  </div>
                  <div class="text-sm font-semibold" lang="en">${esc(sc.text)}</div>
                  <div class="text-xs" style="color:var(--accent-primary);"><strong>Trọng tâm:</strong> ${esc(sc.highlight)}</div>
                  <div class="text-xs text-muted">${esc(sc.note)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      panel.querySelectorAll('[data-pr-say]').forEach((b) => b.addEventListener('click', () => {
        if (window.LexiApp.speech) window.LexiApp.speech.speak(b.getAttribute('data-pr-say'));
      }));
      panel.querySelectorAll('[data-pr-done]').forEach((b) => b.addEventListener('click', () => {
        if (store.markPronunciationDone) store.markPronunciationDone(b.getAttribute('data-pr-done'), b.getAttribute('data-pr-lbl'));
        paintPronunciationStudio(panel);
      }));

      const recStart = panel.querySelector('#pr-rec-start');
      const recStop = panel.querySelector('#pr-rec-stop');
      const recAudio = panel.querySelector('#pr-rec-audio');
      if (recStart && recStop) {
        recStart.addEventListener('click', async () => {
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
            window.LexiApp.ui.toast('Trình duyệt hiện tại không hỗ trợ ghi âm MediaRecorder.', 'error');
            return;
          }
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            chunks = [];
            mediaRecorder = new MediaRecorder(stream);
            mediaRecorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
            mediaRecorder.onstop = () => {
              const blob = new Blob(chunks, { type: 'audio/webm' });
              recAudio.src = URL.createObjectURL(blob);
              recAudio.style.display = 'inline-block';
              stream.getTracks().forEach((t) => t.stop());
            };
            mediaRecorder.start();
            recStart.disabled = true;
            recStop.disabled = false;
            window.LexiApp.ui.toast('Đang ghi âm... hãy đọc cặp âm hoặc câu mẫu.');
          } catch (e) {
            window.LexiApp.ui.toast('Chưa có quyền truy cập micro trên trình duyệt.', 'error');
          }
        });
        recStop.addEventListener('click', () => {
          if (mediaRecorder && mediaRecorder.state !== 'inactive') mediaRecorder.stop();
          recStart.disabled = false;
          recStop.disabled = true;
        });
      }
    }

    let wlOutlineIdx = 0;
    let wlDraft = '';
    function paintWritingLab(panel) {
      const pw = window.LexiApp.ENGLISH_PRON_WRITING_V36 || { writingOutlines: [], analyzeWriting: null };
      const outlines = pw.writingOutlines || [];
      const cur = outlines[wlOutlineIdx] || outlines[0];
      const analysis = pw.analyzeWriting ? pw.analyzeWriting(wlDraft, cur ? cur.taskType : 'Task 2') : null;
      const revs = (store.getLmsState && store.getLmsState().writingRevisions) || [];

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="card flex-col gap-3" style="border-left:4px solid #7c3aed;">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title">📝 IELTS Writing Outline Builder &amp; Local Heuristic Analyzer</h3>
                <p class="text-xs text-muted" style="margin:2px 0 0;">Xây dàn ý chuẩn 4 đoạn, kiểm tra từ nối, lặp từ, bẫy ngữ pháp và so sánh lịch sử các bản sửa bài.</p>
              </div>
              <span class="badge badge-amber">⚠ Điểm luyện tập cục bộ — KHÔNG thay thế giám khảo IELTS</span>
            </div>
            <div class="flex gap-2 flex-wrap">
              ${outlines.map((o, i) => `<button type="button" class="btn btn-sm ${i === wlOutlineIdx ? 'btn-primary' : ''}" data-wl-idx="${i}">${esc(o.taskType)}: ${esc(o.title)}</button>`).join('')}
            </div>
            ${cur ? `
              <div class="card card-muted flex-col gap-2" style="padding:12px;">
                <div class="text-sm font-semibold" lang="en">Đề luyện mẫu: "${esc(cur.samplePrompt)}"</div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">
                  ${cur.sections.map((sec) => `
                    <div style="padding:8px 10px;border-radius:8px;background:var(--bg-surface);border:1px solid var(--border-subtle);">
                      <div class="text-xs font-semibold" style="color:var(--accent-primary);">${esc(sec.name)}</div>
                      <div class="text-xs text-muted mt-1">${esc(sec.guide)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <div class="card flex-col gap-3">
            <textarea id="wl-editor" class="input" rows="8" placeholder="Viết bài luận tiếng Anh theo dàn ý trên (tách đoạn bằng 1 dòng trống để bộ phân tích kiểm tra bố cục 4 đoạn)..." style="width:100%;font-size:0.95rem;line-height:1.6;">${esc(wlDraft)}</textarea>
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex gap-2 flex-wrap">
                <span class="badge ${analysis && analysis.wordCount >= analysis.minTarget ? 'badge-green' : 'badge-amber'}">Số từ: ${analysis ? analysis.wordCount : 0}/${analysis ? analysis.minTarget : 250}</span>
                <span class="badge">Số đoạn: ${analysis ? analysis.paragraphs : 0}</span>
                <span class="badge badge-blue">Từ nối học thuật: ${analysis ? analysis.foundCohesive.length : 0}</span>
                <span class="badge">Độ đa dạng từ vựng: ${analysis ? analysis.lexicalDiversity : 0}%</span>
              </div>
              <div class="flex gap-2">
                <button type="button" class="btn btn-sm btn-primary" id="wl-analyze-btn">🔍 Phân tích ngay</button>
                <button type="button" class="btn btn-sm" id="wl-save-rev">💾 Lưu bản sửa (Revision)</button>
              </div>
            </div>

            ${analysis && analysis.wordCount > 0 ? `
              <div class="card card-muted flex-col gap-2" style="padding:12px;">
                <div class="flex items-center justify-between flex-wrap gap-2">
                  <strong>Chỉ số hoàn thiện cấu trúc cục bộ: ${analysis.heuristicScore}/100</strong>
                  <span class="text-xs text-muted">Độ dài câu TB: ${analysis.avgSentLen} từ/câu · Cohesive: ${esc(analysis.foundCohesive.join(', ') || 'chưa có')}</span>
                </div>
                ${analysis.pitfalls.length ? `
                  <div class="feedback-block wrong-box text-xs">
                    <strong>⚠ Lỗi ngữ pháp/từ vựng phát hiện:</strong>
                    <ul style="margin:4px 0 0;padding-left:1.1rem;">${analysis.pitfalls.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
                  </div>
                ` : '<div class="text-xs text-success">✓ Không phát hiện lỗi bẫy ngữ pháp phổ biến trong danh sách kiểm tra cục bộ.</div>'}
                ${analysis.upgrades.length ? `
                  <div class="text-xs">
                    <strong>⬆ Gợi ý nâng cấp từ cơ bản lên Band 7.5–8.5:</strong>
                    ${analysis.upgrades.map((u) => `<span class="badge badge-amber" style="margin:2px;">"${esc(u.word)}" (×${u.count}) → ${esc(u.suggestion)}</span>`).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>

          ${revs.length ? `
            <div class="card flex-col gap-2">
              <h4 style="margin:0;font-size:0.92rem;font-weight:800;">📚 Lịch sử &amp; So sánh Bản sửa bài (Revision History · ${revs.length})</h4>
              <div class="flex-col gap-2">
                ${revs.slice(0, 6).map((r) => `
                  <div class="card card-muted flex items-center justify-between flex-wrap gap-2" style="padding:9px 12px;">
                    <div class="text-xs">
                      <strong>${esc(r.taskType)}</strong> · ${esc(r.promptTitle)} · <span class="text-muted">${new Date(r.createdAt).toLocaleString('vi-VN')}</span>
                    </div>
                    <div class="flex gap-2 items-center">
                      <span class="badge">${r.wordCount} từ</span>
                      <span class="badge badge-blue">Điểm cấu trúc: ${r.heuristicScore}/100</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;

      panel.querySelectorAll('[data-wl-idx]').forEach((b) => b.addEventListener('click', () => {
        wlOutlineIdx = Number(b.getAttribute('data-wl-idx')) || 0;
        paintWritingLab(panel);
      }));
      const ed = panel.querySelector('#wl-editor');
      if (ed) ed.addEventListener('input', () => { wlDraft = ed.value; });
      const anBtn = panel.querySelector('#wl-analyze-btn');
      if (anBtn) anBtn.addEventListener('click', () => { if (ed) wlDraft = ed.value; paintWritingLab(panel); });
      const svBtn = panel.querySelector('#wl-save-rev');
      if (svBtn) svBtn.addEventListener('click', () => {
        if (ed) wlDraft = ed.value;
        const a = pw.analyzeWriting ? pw.analyzeWriting(wlDraft, cur ? cur.taskType : 'Task 2') : { wordCount: 0, heuristicScore: 0 };
        if (a.wordCount < 20) {
          window.LexiApp.ui.toast('Hãy viết tối thiểu 20 từ trước khi lưu bản sửa bài.', 'error');
          return;
        }
        if (store.saveWritingRevision) {
          store.saveWritingRevision({
            promptTitle: cur ? cur.title : 'IELTS Essay',
            taskType: cur ? cur.taskType : 'Task 2',
            text: wlDraft,
            wordCount: a.wordCount,
            heuristicScore: a.heuristicScore
          });
        }
        window.LexiApp.ui.toast('Đã lưu bản sửa bài vào lịch sử Writing!', 'success');
        paintWritingLab(panel);
      });
    }

    function paint() {
      stopExtras();
      const bands = store.calculateSkillBands();

      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h2 class="section-heading">Luyện 4 Kỹ năng · Phát âm · Writing Analyzer · Thang Band A0 → 8.0+</h2>
              <p class="section-subtitle">Đi từng nấc từ Mất gốc (0.0) → 8.0+, luyện 18 cặp âm Minimal Pairs, kiểm tra bố cục bài viết cục bộ và đọc Datasheet thật.</p>
              <button type="button" class="btn btn-primary mt-2" id="fp-open">Chọn band và đề thi IELTS · TOEIC</button>
            </div>
            <div class="flex gap-2 flex-wrap">
              <span class="badge badge-blue">Nghe (ước lượng): ${bands.listening.toFixed(1)}</span>
              <span class="badge badge-amber">Nói: ${bands.speaking.toFixed(1)}</span>
              <span class="badge badge-green">Đọc: ${bands.reading.toFixed(1)}</span>
              <span class="badge">Viết: ${bands.writing.toFixed(1)}</span>
            </div>
          </div>

          <div class="tabs" role="tablist" aria-label="Kỹ năng Tiếng Anh A0 đến 8.0+">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'listening' ? 'active' : ''}" data-sk-tab="listening">🎧 Nghe (3 cấp)</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'speaking' ? 'active' : ''}" data-sk-tab="speaking">🎙 Nói (3 cấp)</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'pronunciation' ? 'active' : ''}" data-sk-tab="pronunciation">🔊 Phát âm &amp; Minimal Pairs</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'reading' ? 'active' : ''}" data-sk-tab="reading">📖 Đọc (${data.reading.length} bài)</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'writing' ? 'active' : ''}" data-sk-tab="writing">✍ Viết (${data.writing.length} đề)</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'writing-lab' ? 'active' : ''}" data-sk-tab="writing-lab">📝 Outline &amp; Analyzer</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'ielts8' ? 'active' : ''}" data-sk-tab="ielts8">🪜 Thang Band A0→8.0+</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'engineering' ? 'active' : ''}" data-sk-tab="engineering">⚙ Engineering English</button>
          </div>

          <div id="skills-panel"></div>
        </div>
      `;

      container.querySelector('#fp-open').onclick=()=>window.LexiApp.navigate('tests');
      container.querySelectorAll('[data-sk-tab]').forEach((b) => b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-sk-tab'); paint();
      }));

      const panel = container.querySelector('#skills-panel');
      if (activeTab === 'listening') paintListening(panel);
      else if (activeTab === 'speaking') paintSpeaking(panel);
      else if (activeTab === 'pronunciation') paintPronunciationStudio(panel);
      else if (activeTab === 'reading') paintReading(panel);
      else if (activeTab === 'writing-lab') paintWritingLab(panel);
      else if (activeTab === 'ielts8') paintIelts8Lab(panel);
      else if (activeTab === 'engineering') paintEngineeringEnglish(panel);
      else paintWriting(panel);
    }

    paint();
  }

  window.LexiApp.views.skills = { render, cleanup: stopExtras };
})();
