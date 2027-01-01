window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  // Gentle copyright-free Web Audio API Lo-Fi chord pad for learning songs
  let audioCtx = null;
  let chordInterval = null;
  let padGain = null;

  function stopBackingTrack() {
    if (chordInterval) {
      clearInterval(chordInterval);
      chordInterval = null;
    }
    if (padGain && audioCtx) {
      try { padGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.15); } catch (e) { /* ignore */ }
    }
  }

  function startBackingTrack(chords) {
    stopBackingTrack();
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor || !Array.isArray(chords) || !chords.length) return;
    try {
      if (!audioCtx) {
        audioCtx = new AudioCtor();
        padGain = audioCtx.createGain();
        padGain.gain.value = 0.04;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 720;
        padGain.connect(filter);
        filter.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      padGain.gain.setTargetAtTime(0.04, audioCtx.currentTime, 0.25);

      let ci = 0;
      const playChord = () => {
        if (!audioCtx || !padGain) return;
        const freqs = chords[ci % chords.length];
        ci += 1;
        const now = audioCtx.currentTime;
        freqs.forEach((f) => {
          const osc = audioCtx.createOscillator();
          const noteGain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = f;
          noteGain.gain.setValueAtTime(0.001, now);
          noteGain.gain.linearRampToValueAtTime(0.28, now + 0.35);
          noteGain.gain.exponentialRampToValueAtTime(0.001, now + 2.9);
          osc.connect(noteGain);
          noteGain.connect(padGain);
          osc.start(now);
          osc.stop(now + 3.0);
        });
      };
      playChord();
      chordInterval = setInterval(playChord, 2900);
    } catch (e) {
      // Gracefully skip synth if blocked by browser autoplay policy
    }
  }

  function parseYouTubeId(url) {
    if (!url) return '';
    const trimmed = url.trim();
    const m = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/);
    return m ? m[1] : '';
  }

  let customAudioObjectUrl = null;

  function cleanup() {
    stopBackingTrack();
    if (window.LexiApp.speech) window.LexiApp.speech.stop();
    if (window.LexiApp.components && window.LexiApp.components.quizEngine) {
      window.LexiApp.components.quizEngine.cleanup();
    }
  }

  function render(container, params) {
    cleanup();
    const store = window.LexiApp.store;
    const media = window.LexiApp.MEDIA_DATA || { songs: [], radio: [], podcasts: [] };

    let activeTab = (params && params.tab) || 'songs'; // 'songs' | 'radio' | 'podcast' | 'personal'
    let subtitleMode = 'bi'; // 'bi' | 'en' | 'off'
    let speed = 0.92;
    let lofiOn = true;

    let songIdx = 0;
    let songMode = 'listen'; // 'listen' | 'gapfill'
    let gapDrafts = {};
    let gapChecked = false;

    let radioIdx = 0;
    let podIdx = 0;
    let activeLineIdx = -1;

    let ytUrl = '';
    let localFileName = '';
    let localRate = 1.0;

    function subtitleSelectHtml() {
      return `
        <select class="select" id="media-sub-mode" style="width:auto; min-width:140px;" aria-label="Chế độ phụ đề">
          <option value="bi" ${subtitleMode === 'bi' ? 'selected' : ''}>Song ngữ Anh–Việt</option>
          <option value="en" ${subtitleMode === 'en' ? 'selected' : ''}>Chỉ phụ đề Anh</option>
          <option value="off" ${subtitleMode === 'off' ? 'selected' : ''}>Ẩn phụ đề (Luyện tai)</option>
        </select>
      `;
    }

    function speedButtonsHtml() {
      return `
        <div class="flex items-center gap-1">
          <span class="text-xs text-muted">Tốc độ:</span>
          ${[0.75, 0.92, 1.05, 1.2].map((sp) => `
            <button type="button" class="btn btn-sm ${speed === sp ? 'btn-amber' : 'btn-ghost'}" data-mspeed="${sp}">${sp}x</button>
          `).join('')}
        </div>
      `;
    }

    function paintSongs(panel) {
      const songs = media.songs || [];
      const song = songs[songIdx] || songs[0];
      if (!song) return;
      const doneMap = (store.getState().media && store.getState().media.completedIds) || {};

      const gapLines = song.lines.filter((l) => l.gapWord);
      let gapRight = 0;
      if (gapChecked) {
        gapLines.forEach((l, gi) => {
          const val = (gapDrafts[`${song.id}-${gi}`] || '').trim().toLowerCase();
          if (val === l.gapWord.toLowerCase()) gapRight += 1;
        });
      }

      const lyricsHtml = songMode === 'listen'
        ? song.lines.map((line, i) => `
            <button type="button" class="media-line ${i === activeLineIdx ? 'active' : ''}" data-play-line="${i}">
              <div class="flex items-start justify-between gap-2 w-full">
                <div style="text-align:left;">
                  ${subtitleMode !== 'off' ? `<div class="font-semibold text-sm">${esc(line.en)}</div>` : `<div class="text-sm text-tertiary">♪ Dòng ${i + 1} (Đang ẩn phụ đề — bấm để nghe lại)</div>`}
                  ${subtitleMode === 'bi' ? `<div class="text-xs text-muted mt-1">${esc(line.vi)}</div>` : ''}
                  ${subtitleMode === 'bi' && line.grammarNote ? `<div class="text-xs text-success mt-1">💡 ${esc(line.grammarNote)}</div>` : ''}
                </div>
                <span class="text-xs text-tertiary shrink-0">🔊</span>
              </div>
            </button>
          `).join('')
        : song.lines.map((line, i) => {
            if (!line.gapWord) {
              return `
                <div class="media-line">
                  <div class="font-semibold text-sm">${esc(line.en)}</div>
                  ${subtitleMode === 'bi' ? `<div class="text-xs text-muted mt-1">${esc(line.vi)}</div>` : ''}
                </div>
              `;
            }
            const gIdx = song.lines.slice(0, i).filter((x) => x.gapWord).length;
            const key = `${song.id}-${gIdx}`;
            const val = gapDrafts[key] || '';
            const isOk = gapChecked && val.trim().toLowerCase() === line.gapWord.toLowerCase();
            const isBad = gapChecked && !isOk;
            const masked = line.en.replace(new RegExp(`\\b${line.gapWord}\\b`, 'i'), '_____');

            return `
              <div class="media-line ${isOk ? 'active' : ''}">
                <div class="flex items-center justify-between gap-2 flex-wrap w-full">
                  <div class="text-sm font-semibold">${esc(masked)}</div>
                  <div class="flex items-center gap-2">
                    <input type="text" class="input gap-input ${isOk ? 'gap-ok' : isBad ? 'gap-bad' : ''}" data-gap-key="${key}" placeholder="Điền từ thiếu..." value="${esc(val)}" aria-label="Điền từ thiếu dòng ${i + 1}" />
                    <button type="button" class="btn btn-sm btn-ghost btn-icon" data-play-line="${i}" aria-label="Nghe dòng ${i + 1}">🔊</button>
                  </div>
                </div>
                ${subtitleMode === 'bi' ? `<div class="text-xs text-muted mt-1">${esc(line.vi)}</div>` : ''}
                ${gapChecked ? `
                  <div class="text-xs mt-1 ${isOk ? 'text-success' : 'text-error'}">
                    ${isOk ? `✓ Chính xác! "${esc(line.gapWord)}"` : `✕ Đáp án đúng: "${esc(line.gapWord)}"`} — <span class="text-muted">${esc(line.grammarNote)}</span>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('');

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="flex items-center gap-1 flex-wrap">
            ${songs.map((s, i) => `<button type="button" class="btn btn-sm ${i === songIdx ? 'btn-primary' : ''}" data-song-idx="${i}">♪ ${i + 1}. ${esc(s.band)}${doneMap[s.id] ? ' ✓' : ''}</button>`).join('')}
          </div>

          <section class="card card-accent flex-col gap-3">
            <div class="flex items-start justify-between flex-wrap gap-2">
              <div>
                <span class="badge badge-amber">${esc(song.style)}</span>
                <h3 class="section-heading mt-2" style="font-size:1.3rem;">🎵 ${esc(song.title)}</h3>
                <p class="text-xs text-muted mt-1">Trọng tâm ngữ pháp: <strong>${esc(song.grammarFocus)}</strong></p>
              </div>
              <div class="flex gap-1">
                <button type="button" class="btn btn-sm ${songMode === 'listen' ? 'btn-primary' : ''}" data-smode="listen">Xem lời &amp; nghe</button>
                <button type="button" class="btn btn-sm ${songMode === 'gapfill' ? 'btn-primary' : ''}" data-smode="gapfill">Điền từ lời nhạc</button>
              </div>
            </div>

            <div class="audio-bar">
              <button type="button" class="btn btn-primary btn-sm" id="song-play-btn">▶ Phát bài hát</button>
              <button type="button" class="btn btn-sm" id="song-stop-btn">⏹ Dừng</button>
              <button type="button" class="btn btn-sm ${lofiOn ? 'btn-amber' : ''}" id="song-lofi-btn">🎹 Nhạc nền Lo-fi: ${lofiOn ? 'Bật' : 'Tắt'}</button>
              ${speedButtonsHtml()}
              ${subtitleSelectHtml()}
            </div>

            <div class="flex-col gap-2">${lyricsHtml}</div>

            ${songMode === 'gapfill' ? `
              <div class="flex items-center justify-between flex-wrap gap-2 mt-1">
                <span class="text-sm font-semibold">${gapChecked ? `Kết quả điền từ: ${gapRight}/${gapLines.length} từ đúng` : `Điền đủ ${gapLines.length} từ khuyết rồi bấm kiểm tra.`}</span>
                <button type="button" class="btn btn-primary btn-sm" id="song-check-gap">Kiểm tra lời điền →</button>
              </div>
            ` : ''}
          </section>

          <section class="card flex-col gap-3">
            <h3 class="card-title">Cụm từ &amp; Phát âm nổi bật trong bài</h3>
            <div class="grid-2">
              ${song.highlights.map((h) => `
                <div class="example-row flex items-start justify-between gap-2">
                  <div>
                    <div class="font-bold text-sm">${esc(h.phrase)} <span class="vocab-ipa">${esc(h.ipa)}</span></div>
                    <div class="text-sm text-success font-semibold">${esc(h.meaning)}</div>
                    <div class="text-xs text-muted mt-1">${esc(h.note)}</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak-expr="${esc(h.phrase)}" aria-label="Nghe cụm từ">🔊</button>
                </div>
              `).join('')}
            </div>
          </section>
        </div>
      `;

      panel.querySelectorAll('[data-song-idx]').forEach((b) => b.addEventListener('click', () => {
        cleanup(); songIdx = Number(b.getAttribute('data-song-idx')); activeLineIdx = -1; gapChecked = false; paintSongs(panel);
      }));
      panel.querySelectorAll('[data-smode]').forEach((b) => b.addEventListener('click', () => {
        songMode = b.getAttribute('data-smode'); gapChecked = false; paintSongs(panel);
      }));
      panel.querySelector('#song-lofi-btn').addEventListener('click', () => {
        lofiOn = !lofiOn;
        if (!lofiOn) stopBackingTrack();
        paintSongs(panel);
      });
      panel.querySelector('#media-sub-mode').addEventListener('change', (e) => { subtitleMode = e.target.value; paintSongs(panel); });
      panel.querySelectorAll('[data-mspeed]').forEach((b) => b.addEventListener('click', () => { speed = Number(b.getAttribute('data-mspeed')); paintSongs(panel); }));

      panel.querySelector('#song-stop-btn').addEventListener('click', () => {
        cleanup(); activeLineIdx = -1; panel.querySelectorAll('.media-line').forEach((el) => el.classList.remove('active'));
      });
      panel.querySelector('#song-play-btn').addEventListener('click', () => {
        if (lofiOn) startBackingTrack(song.chords);
        const items = song.lines.map((l) => ({ text: l.en, pitch: 1.02 }));
        window.LexiApp.speech.speakDialogue(items, {
          rate: speed,
          pauseMs: 420,
          onLineStart: (idx) => {
            activeLineIdx = idx;
            panel.querySelectorAll('[data-play-line]').forEach((el, i) => el.classList.toggle('active', i === idx));
          },
          onComplete: () => {
            stopBackingTrack();
            activeLineIdx = -1;
            store.markMediaCompleted(song.id);
            panel.querySelectorAll('[data-play-line]').forEach((el) => el.classList.remove('active'));
          },
          onError: () => stopBackingTrack()
        });
      });
      panel.querySelectorAll('[data-play-line]').forEach((b) => b.addEventListener('click', () => {
        const line = song.lines[Number(b.getAttribute('data-play-line'))];
        if (line) window.LexiApp.speech.speak(line.en, null, speed);
      }));
      panel.querySelectorAll('[data-speak-expr]').forEach((b) => b.addEventListener('click', () => {
        window.LexiApp.speech.speak(b.getAttribute('data-speak-expr'), null, 0.9);
      }));
      panel.querySelectorAll('[data-gap-key]').forEach((inp) => inp.addEventListener('input', (e) => {
        gapDrafts[inp.getAttribute('data-gap-key')] = e.target.value;
      }));
      const checkBtn = panel.querySelector('#song-check-gap');
      if (checkBtn) checkBtn.addEventListener('click', () => {
        gapChecked = true;
        store.markMediaCompleted(song.id);
        paintSongs(panel);
      });
    }

    function paintRadio(panel) {
      const list = media.radio || [];
      const rad = list[radioIdx] || list[0];
      if (!rad) return;
      const doneMap = (store.getState().media && store.getState().media.completedIds) || {};

      function playFromIndex(startIdx, autoChain) {
        const r = list[startIdx];
        if (!r) return;
        radioIdx = startIdx;
        window.LexiApp.speech.speakDialogue(r.lines.map((l) => ({ text: l.en, pitch: 0.96 })), {
          rate: speed,
          pauseMs: 360,
          onLineStart: (idx) => {
            activeLineIdx = idx;
            panel.querySelectorAll('[data-rad-line]').forEach((el, i) => el.classList.toggle('active', i === idx));
          },
          onComplete: () => {
            store.markMediaCompleted(r.id);
            activeLineIdx = -1;
            if (autoChain && startIdx < list.length - 1) {
              radioIdx = startIdx + 1;
              paintRadio(panel);
              setTimeout(() => playFromIndex(startIdx + 1, true), 450);
            } else {
              panel.querySelectorAll('[data-rad-line]').forEach((el) => el.classList.remove('active'));
            }
          }
        });
      }

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="flex items-center gap-1 flex-wrap">
            ${list.map((r, i) => `<button type="button" class="btn btn-sm ${i === radioIdx ? 'btn-primary' : ''}" data-rad-idx="${i}">📻 Bản tin ${i + 1} (${esc(r.band)})${doneMap[r.id] ? ' ✓' : ''}</button>`).join('')}
          </div>

          <section class="card card-accent flex-col gap-3">
            <div class="flex items-start justify-between flex-wrap gap-2">
              <div>
                <span class="badge badge-blue">${esc(rad.channel)} · ${esc(rad.duration)} · Band ${esc(rad.band)}</span>
                <h3 class="section-heading mt-2" style="font-size:1.28rem;">${esc(rad.title)}</h3>
              </div>
              <button type="button" class="btn btn-sm btn-amber" id="rad-autoplay-btn">▶ Phát liên tục tất cả Radio</button>
            </div>

            <div class="audio-bar">
              <button type="button" class="btn btn-primary btn-sm" id="rad-play-btn">▶ Phát bản tin này</button>
              <button type="button" class="btn btn-sm" id="rad-stop-btn">⏹ Dừng</button>
              ${speedButtonsHtml()}
              ${subtitleSelectHtml()}
            </div>

            <div class="flex-col gap-2">
              ${rad.lines.map((line, i) => `
                <button type="button" class="media-line ${i === activeLineIdx ? 'active' : ''}" data-rad-line="${i}">
                  <div class="flex items-start justify-between gap-2 w-full">
                    <div style="text-align:left;">
                      <span class="badge">${esc(line.speaker)}</span>
                      ${subtitleMode !== 'off' ? `<span class="font-semibold text-sm"> ${esc(line.en)}</span>` : `<span class="text-sm text-tertiary"> Đoạn ${i + 1} (Đang ẩn phụ đề)</span>`}
                      ${subtitleMode === 'bi' ? `<div class="text-xs text-muted mt-1">${esc(line.vi)}</div>` : ''}
                      ${subtitleMode === 'bi' && line.vocabNote ? `<div class="text-xs text-amber mt-1"><strong>📌 ${esc(line.vocabNote)}</strong></div>` : ''}
                    </div>
                    <span class="text-xs text-tertiary shrink-0">🔊</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </section>

          <div id="rad-quiz-mount"></div>
        </div>
      `;

      panel.querySelectorAll('[data-rad-idx]').forEach((b) => b.addEventListener('click', () => {
        cleanup(); radioIdx = Number(b.getAttribute('data-rad-idx')); activeLineIdx = -1; paintRadio(panel);
      }));
      panel.querySelector('#media-sub-mode').addEventListener('change', (e) => { subtitleMode = e.target.value; paintRadio(panel); });
      panel.querySelectorAll('[data-mspeed]').forEach((b) => b.addEventListener('click', () => { speed = Number(b.getAttribute('data-mspeed')); paintRadio(panel); }));
      panel.querySelector('#rad-play-btn').addEventListener('click', () => playFromIndex(radioIdx, false));
      panel.querySelector('#rad-autoplay-btn').addEventListener('click', () => playFromIndex(radioIdx, true));
      panel.querySelector('#rad-stop-btn').addEventListener('click', () => {
        cleanup(); activeLineIdx = -1; panel.querySelectorAll('[data-rad-line]').forEach((el) => el.classList.remove('active'));
      });
      panel.querySelectorAll('[data-rad-line]').forEach((b) => b.addEventListener('click', () => {
        const line = rad.lines[Number(b.getAttribute('data-rad-line'))];
        if (line) window.LexiApp.speech.speak(line.en, null, speed);
      }));

      window.LexiApp.components.quizEngine.mount(panel.querySelector('#rad-quiz-mount'), {
        title: `Kiểm tra Nghe Radio — Bản tin ${radioIdx + 1}`,
        subtitle: 'Câu sai tự động lưu vào Sổ tay lỗi sai (nhóm Nghe).',
        questions: rad.questions,
        sourceLabel: `Radio · Band ${rad.band}`,
        stageId: rad.stageId,
        passScore: 67,
        onComplete: () => store.markMediaCompleted(rad.id)
      });
    }

    function paintPodcast(panel) {
      const eps = media.podcasts || [];
      const ep = eps[podIdx] || eps[0];
      if (!ep) return;
      const doneMap = (store.getState().media && store.getState().media.completedIds) || {};

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="flex items-center gap-1 flex-wrap">
            ${eps.map((p, i) => `<button type="button" class="btn btn-sm ${i === podIdx ? 'btn-primary' : ''}" data-pod-idx="${i}">🎙 Tập ${p.episodeNum} (${esc(p.band)})${doneMap[p.id] ? ' ✓' : ''}</button>`).join('')}
          </div>

          <section class="card card-accent flex-col gap-3">
            <div>
              <span class="badge badge-amber">LexiTalk Podcast · Tập ${ep.episodeNum} · Band ${esc(ep.band)}</span>
              <h3 class="section-heading mt-2" style="font-size:1.28rem;">${esc(ep.title)}</h3>
              <p class="text-sm text-muted mt-1">${esc(ep.summary)}</p>
            </div>

            <div class="audio-bar">
              <button type="button" class="btn btn-primary btn-sm" id="pod-play-btn">▶ Phát cuộc trò chuyện (2 host)</button>
              <button type="button" class="btn btn-sm" id="pod-stop-btn">⏹ Dừng</button>
              ${speedButtonsHtml()}
              ${subtitleSelectHtml()}
            </div>

            <div class="flex-col gap-2">
              ${ep.lines.map((line, i) => `
                <button type="button" class="media-line ${i === activeLineIdx ? 'active' : ''}" data-pod-line="${i}">
                  <div class="flex items-start justify-between gap-2 w-full">
                    <div style="text-align:left;">
                      <div class="flex items-center gap-2 mb-1">
                        <span class="badge ${line.speaker === 'Alex' ? 'host-badge-alex' : 'host-badge-maya'}">${esc(line.speaker)}</span>
                        <span class="mono text-xs text-tertiary">${esc(line.time)}</span>
                      </div>
                      ${subtitleMode !== 'off' ? `<div class="font-semibold text-sm">${esc(line.en)}</div>` : `<div class="text-sm text-tertiary">Lượt nói ${i + 1} (Đang ẩn phụ đề)</div>`}
                      ${subtitleMode === 'bi' ? `<div class="text-xs text-muted mt-1">${esc(line.vi)}</div>` : ''}
                      ${subtitleMode === 'bi' && line.note ? `<div class="text-xs text-success mt-1">💡 ${esc(line.note)}</div>` : ''}
                    </div>
                    <span class="text-xs text-tertiary shrink-0">🔊</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </section>

          <section class="card flex-col gap-3">
            <h3 class="card-title">Key Expressions trong tập ${ep.episodeNum}</h3>
            <div class="grid-2">
              ${ep.keyExpressions.map((k) => `
                <div class="example-row flex items-start justify-between gap-2">
                  <div>
                    <div class="font-bold text-sm">${esc(k.expr)} <span class="vocab-ipa">${esc(k.ipa)}</span></div>
                    <div class="text-sm text-success font-semibold">${esc(k.meaning)}</div>
                    <div class="text-xs text-muted mt-1">"${esc(k.example)}"</div>
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak-pod-expr="${esc(k.expr)}" aria-label="Nghe cụm từ">🔊</button>
                </div>
              `).join('')}
            </div>
          </section>

          <div id="pod-quiz-mount"></div>
        </div>
      `;

      panel.querySelectorAll('[data-pod-idx]').forEach((b) => b.addEventListener('click', () => {
        cleanup(); podIdx = Number(b.getAttribute('data-pod-idx')); activeLineIdx = -1; paintPodcast(panel);
      }));
      panel.querySelector('#media-sub-mode').addEventListener('change', (e) => { subtitleMode = e.target.value; paintPodcast(panel); });
      panel.querySelectorAll('[data-mspeed]').forEach((b) => b.addEventListener('click', () => { speed = Number(b.getAttribute('data-mspeed')); paintPodcast(panel); }));
      panel.querySelector('#pod-stop-btn').addEventListener('click', () => {
        cleanup(); activeLineIdx = -1; panel.querySelectorAll('[data-pod-line]').forEach((el) => el.classList.remove('active'));
      });
      panel.querySelector('#pod-play-btn').addEventListener('click', () => {
        const items = ep.lines.map((l) => ({ text: l.en, pitch: l.pitch || 1.0 }));
        window.LexiApp.speech.speakDialogue(items, {
          rate: speed,
          pauseMs: 360,
          onLineStart: (idx) => {
            activeLineIdx = idx;
            panel.querySelectorAll('[data-pod-line]').forEach((el, i) => el.classList.toggle('active', i === idx));
          },
          onComplete: () => {
            activeLineIdx = -1; store.markMediaCompleted(ep.id);
            panel.querySelectorAll('[data-pod-line]').forEach((el) => el.classList.remove('active'));
          }
        });
      });
      panel.querySelectorAll('[data-pod-line]').forEach((b) => b.addEventListener('click', () => {
        const line = ep.lines[Number(b.getAttribute('data-pod-line'))];
        if (line) window.LexiApp.speech.speak(line.en, null, speed);
      }));
      panel.querySelectorAll('[data-speak-pod-expr]').forEach((b) => b.addEventListener('click', () => {
        window.LexiApp.speech.speak(b.getAttribute('data-speak-pod-expr'), null, 0.9);
      }));

      window.LexiApp.components.quizEngine.mount(panel.querySelector('#pod-quiz-mount'), {
        title: `Kiểm tra Nghe Podcast — Tập ${ep.episodeNum}`,
        subtitle: 'Câu sai tự động lưu vào Sổ tay lỗi sai (nhóm Nghe).',
        questions: ep.questions,
        sourceLabel: `Podcast Tập ${ep.episodeNum}`,
        stageId: ep.stageId,
        passScore: 67,
        onComplete: () => store.markMediaCompleted(ep.id)
      });
    }

    let personalSubTab = 'player'; // 'player' | 'notes'

    function paintPersonal(panel) {
      const notes = ((store.getState().media && store.getState().media.customMediaNotes) || []);
      const ytId = parseYouTubeId(ytUrl);

      panel.innerHTML = `
        <div class="flex-col gap-4">
          <div class="tabs sub-tabs" role="tablist" aria-label="Mục con Media cá nhân">
            <button type="button" role="tab" class="tab-btn ${personalSubTab === 'player' ? 'active' : ''}" data-pm-sub="player">🎧 Trình phát MP3 &amp; YouTube</button>
            <button type="button" role="tab" class="tab-btn ${personalSubTab === 'notes' ? 'active' : ''}" data-pm-sub="notes">📝 Lưu câu &amp; Kho ghi chú (${notes.length})</button>
          </div>

          ${personalSubTab === 'player' ? `
            <div class="grid-2">
              <section class="card flex-col gap-3">
                <h3 class="card-title">🎵 Phát tệp MP3 / Audio trên máy (Riêng tư 100%)</h3>
                <p class="text-xs text-muted">Mở nhạc, file nghe IELTS Cambridge hoặc Podcast tải sẵn từ máy tính/điện thoại — không tải lên máy chủ.</p>
                <label class="btn btn-sm" for="pm-audio-file" style="width:fit-content; cursor:pointer;">
                  📂 Chọn file MP3 / M4A / WAV
                  <input id="pm-audio-file" type="file" accept="audio/*" class="sr-only" />
                </label>
                ${localFileName ? `<div class="text-xs font-semibold text-success">Đang mở: ${esc(localFileName)}</div>` : ''}
                ${customAudioObjectUrl ? `
                  <audio id="pm-audio-el" controls src="${customAudioObjectUrl}" style="width:100%;"></audio>
                  <div class="flex items-center gap-1 flex-wrap">
                    <span class="text-xs text-muted">Tốc độ:</span>
                    ${[0.75, 1.0, 1.25].map((r) => `<button type="button" class="btn btn-sm ${localRate === r ? 'btn-amber' : 'btn-ghost'}" data-local-rate="${r}">${r}x</button>`).join('')}
                  </div>
                ` : ''}
              </section>

              <section class="card flex-col gap-3">
                <h3 class="card-title">📺 Chèn video nhạc / Podcast YouTube</h3>
                <p class="text-xs text-muted">Dán link YouTube để xem song song khi ghi chú phụ đề Anh–Việt (dùng chế độ bảo mật <code>youtube-nocookie.com</code>).</p>
                <div class="flex gap-2">
                  <input id="pm-yt-input" class="input" placeholder="https://www.youtube.com/watch?v=..." value="${esc(ytUrl)}" />
                  <button type="button" class="btn btn-sm btn-primary" id="pm-yt-load">Mở</button>
                </div>
                ${ytId ? `
                  <div class="yt-embed-wrap">
                    <iframe src="https://www.youtube-nocookie.com/embed/${esc(ytId)}" title="YouTube player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                  </div>
                ` : (ytUrl ? `<p class="text-xs text-error">Link YouTube chưa hợp lệ. Hãy dán dạng youtube.com/watch?v=... hoặc youtu.be/...</p>` : '')}
              </section>
            </div>
          ` : `
            <section class="card flex-col gap-3">
              <h3 class="card-title">📝 Lưu câu hay &amp; phụ đề song ngữ cá nhân</h3>
              <form id="pm-note-form" class="flex-col gap-3">
                <div class="grid-2">
                  <div class="form-field">
                    <label class="form-label" for="pm-title">Tên bài hát / Podcast *</label>
                    <input id="pm-title" class="input" required placeholder="ví dụ: BBC 6 Minute English — Habits" />
                  </div>
                  <div class="form-field">
                    <label class="form-label" for="pm-url">Link tham khảo (tùy chọn)</label>
                    <input id="pm-url" class="input" placeholder="https://..." />
                  </div>
                </div>
                <div class="grid-2">
                  <div class="form-field">
                    <label class="form-label" for="pm-en">Câu tiếng Anh hay *</label>
                    <textarea id="pm-en" class="textarea" required placeholder="It takes discipline to build a lasting habit."></textarea>
                  </div>
                  <div class="form-field">
                    <label class="form-label" for="pm-vi">Phụ đề tiếng Việt &amp; giải thích *</label>
                    <textarea id="pm-vi" class="textarea" required placeholder="Cần có kỷ luật để xây một thói quen bền vững."></textarea>
                  </div>
                </div>
                <div class="flex justify-end">
                  <button type="submit" class="btn btn-primary btn-sm">Lưu ghi chú song ngữ</button>
                </div>
              </form>
            </section>

            <section class="flex-col gap-2">
              <h3 class="card-title">Kho câu Media đã lưu (${notes.length})</h3>
              ${notes.length === 0 ? `<div class="empty-state"><p class="text-sm text-muted">Chưa có ghi chú cá nhân nào. Khi nghe nhạc hay podcast ngoài, hãy lưu lại câu tâm đắc tại đây!</p></div>` : `
                <div class="grid-2">
                  ${notes.map((n) => `
                    <article class="card card-muted flex-col gap-2">
                      <div class="flex items-start justify-between gap-2">
                        <span class="badge badge-blue">${esc(n.title)}</span>
                        <div class="flex gap-1">
                          <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak-note="${esc(n.en)}" aria-label="Nghe câu">🔊</button>
                          <button type="button" class="btn btn-sm btn-ghost btn-icon text-error" data-del-note="${esc(n.id)}" aria-label="Xóa ghi chú">🗑</button>
                        </div>
                      </div>
                      <div class="font-semibold text-sm">${esc(n.en)}</div>
                      <div class="text-xs text-muted">${esc(n.vi)}</div>
                      ${n.url ? `<a href="${esc(n.url)}" target="_blank" rel="noopener noreferrer" class="text-xs">Mở nguồn →</a>` : ''}
                    </article>
                  `).join('')}
                </div>
              `}
            </section>
          `}
        </div>
      `;

      panel.querySelectorAll('[data-pm-sub]').forEach((b) => b.addEventListener('click', () => {
        personalSubTab = b.getAttribute('data-pm-sub');
        paintPersonal(panel);
      }));

      const audioInp = panel.querySelector('#pm-audio-file');
      if (audioInp) {
        audioInp.addEventListener('change', (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          if (customAudioObjectUrl) URL.revokeObjectURL(customAudioObjectUrl);
          customAudioObjectUrl = URL.createObjectURL(file);
          localFileName = file.name;
          paintPersonal(panel);
        });
      }
      const audioEl = panel.querySelector('#pm-audio-el');
      if (audioEl) audioEl.playbackRate = localRate;
      panel.querySelectorAll('[data-local-rate]').forEach((b) => b.addEventListener('click', () => {
        localRate = Number(b.getAttribute('data-local-rate'));
        if (audioEl) audioEl.playbackRate = localRate;
        paintPersonal(panel);
      }));

      const ytBtn = panel.querySelector('#pm-yt-load');
      if (ytBtn) {
        ytBtn.addEventListener('click', () => {
          ytUrl = panel.querySelector('#pm-yt-input').value.trim();
          paintPersonal(panel);
        });
      }

      const noteForm = panel.querySelector('#pm-note-form');
      if (noteForm) {
        noteForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const title = panel.querySelector('#pm-title').value.trim();
          const en = panel.querySelector('#pm-en').value.trim();
          const vi = panel.querySelector('#pm-vi').value.trim();
          if (!title || !en || !vi) return;
          store.saveCustomMediaNote({
            title,
            en,
            vi,
            url: panel.querySelector('#pm-url').value.trim()
          });
          window.LexiApp.ui.toast('Đã lưu ghi chú song ngữ!', 'success');
          paintPersonal(panel);
        });
      }
      panel.querySelectorAll('[data-speak-note]').forEach((b) => b.addEventListener('click', () => {
        window.LexiApp.speech.speak(b.getAttribute('data-speak-note'), null, 0.92);
      }));
      panel.querySelectorAll('[data-del-note]').forEach((b) => b.addEventListener('click', () => {
        store.deleteCustomMediaNote(b.getAttribute('data-del-note'));
        window.LexiApp.ui.toast('Đã xóa ghi chú.');
        paintPersonal(panel);
      }));
    }

    function paint() {
      cleanup();
      container.innerHTML = `
        <div class="flex-col gap-5">
          <div>
            <h2 class="section-heading">Nhạc · Radio · Podcast (Phụ đề Song ngữ Anh–Việt)</h2>
            <p class="section-subtitle">Tắm ngôn ngữ mỗi ngày từ mất gốc → Band 8.0+: lời bài hát có bài tập điền từ, bản tin Radio tự phát liên tục, Podcast 2 host và trình phát MP3/YouTube riêng tư.</p>
          </div>

          <div class="tabs" role="tablist" aria-label="Nguồn nghe giải trí học thuật">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'songs' ? 'active' : ''}" data-mtab="songs">🎵 Nhạc học (${(media.songs || []).length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'radio' ? 'active' : ''}" data-mtab="radio">📻 Radio (${(media.radio || []).length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'podcast' ? 'active' : ''}" data-mtab="podcast">🎙 Podcast (${(media.podcasts || []).length})</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'personal' ? 'active' : ''}" data-mtab="personal">🎬 Cá nhân (MP3 / YouTube)</button>
          </div>

          <div id="media-panel"></div>
        </div>
      `;

      container.querySelectorAll('[data-mtab]').forEach((b) => b.addEventListener('click', () => {
        activeTab = b.getAttribute('data-mtab'); activeLineIdx = -1; paint();
      }));

      const panel = container.querySelector('#media-panel');
      if (activeTab === 'songs') paintSongs(panel);
      else if (activeTab === 'radio') paintRadio(panel);
      else if (activeTab === 'podcast') paintPodcast(panel);
      else paintPersonal(panel);
    }

    paint();
  }

  window.LexiApp.views.media = { render, cleanup };
})();
