window.LexiApp = window.LexiApp || {};
window.LexiApp.components = window.LexiApp.components || {};

// MODULE 09 — FULL 4-SKILL IELTS ACADEMIC SIMULATION (Listening 30m -> Reading 60m -> Writing 60m -> Speaking -> Report)
(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function roundHalf(val) {
    return Math.min(9.0, Math.max(1.0, Math.round(val * 2) / 2));
  }

  function countWords(text) {
    const t = (text || '').trim();
    return t ? t.split(/\s+/).filter(Boolean).length : 0;
  }

  function mount(container, onExit) {
    const store = window.LexiApp.store;
    const ielts = window.LexiApp.IELTS_FULL || { listening: [], reading: [] };
    const sp = window.LexiApp.speech;

    let step = 'intro'; // 'intro' | 'listening' | 'reading' | 'writing' | 'speaking' | 'report'
    const sim = {
      lBand: 0, lRaw: 0, lTotal: ielts.listening.length || 40,
      rBand: 0, rRaw: 0, rTotal: ielts.reading.length || 40,
      wText1: '', wText2: '', wBand: 0, wEval1: null, wEval2: null,
      sText1: '', sText2: '', sText3: '', sBand: 0, sEval: null
    };
    let activeTimer = null;
    function stopTimer() { if (activeTimer) { clearInterval(activeTimer); activeTimer = null; } }
    function formatTime(sec) {
      const s = Math.max(0, Math.floor(sec));
      return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    }

    function renderStepper() {
      const steps = [
        ['listening', '1. Listening (30p)'],
        ['reading', '2. Reading (60p)'],
        ['writing', '3. Writing (60p)'],
        ['speaking', '4. Speaking'],
        ['report', '5. Kết quả Overall']
      ];
      return `
        <div class="sim-stepper mb-4">
          ${steps.map(([k, lbl]) => `<span class="sim-step ${step === k ? 'active' : ''}">${lbl}</span>`).join('')}
        </div>
      `;
    }

    function paintIntro() {
      stopTimer();
      const history = store.getState().ieltsFullSimHistory || [];
      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="card card-accent flex-col gap-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <span class="badge badge-cyan">IELTS Academic Full Simulation</span>
              <button type="button" class="btn btn-sm btn-ghost" id="sim-exit">← Quay lại Trung tâm Thi</button>
            </div>
            <h2 class="section-heading">Thi thử đầy đủ 4 Kỹ năng IELTS Academic (Tự biên soạn)</h2>
            <p class="text-sm text-muted">Quy trình thi liền mạch: <strong>Listening (40 câu · 30p)</strong> → <strong>Reading (40 câu · 60p)</strong> → <strong>Writing (Task 1 &amp; 2 · 60p)</strong> → <strong>Speaking (Part 1, 2, 3 · Đồng hồ chuẩn bị &amp; ghi âm)</strong> → <strong>Báo cáo Overall Band Score</strong>.</p>
            <p class="text-xs text-tertiary">Lưu ý: 100% đề thi tự biên soạn hợp pháp, không giả mạo đề bản quyền Cambridge. Điểm Writing &amp; Speaking do hệ thống ước tính luyện tập.</p>
            <div class="flex gap-2 flex-wrap mt-2">
              <button type="button" class="btn btn-primary btn-lg" id="sim-start-btn">🎓 Bắt đầu từ Listening →</button>
              <button type="button" class="btn" id="sim-skip-w">Nhảy thẳng Writing</button>
              <button type="button" class="btn" id="sim-skip-s">Nhảy thẳng Speaking</button>
            </div>
          </div>

          ${history.length ? `
            <section class="card flex-col gap-3">
              <h3 class="card-title">Lịch sử Thi thử 4 Kỹ năng (${history.length} lần)</h3>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Ngày thi</th><th>L</th><th>R</th><th>W (est)</th><th>S (est)</th><th>Overall</th></tr></thead>
                  <tbody>
                    ${history.slice(0, 10).map((h) => `
                      <tr>
                        <td class="text-xs">${new Date(h.date).toLocaleString('vi-VN')}</td>
                        <td class="mono">${Number(h.lBand).toFixed(1)}</td>
                        <td class="mono">${Number(h.rBand).toFixed(1)}</td>
                        <td class="mono">${Number(h.wBand).toFixed(1)}</td>
                        <td class="mono">${Number(h.sBand).toFixed(1)}</td>
                        <td><span class="badge badge-blue">Band ${Number(h.overall).toFixed(1)}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </section>
          ` : ''}
        </div>
      `;
      container.querySelector('#sim-exit').addEventListener('click', () => { stopTimer(); onExit(); });
      container.querySelector('#sim-start-btn').addEventListener('click', () => { step = 'listening'; paintListening(); });
      container.querySelector('#sim-skip-w').addEventListener('click', () => { step = 'writing'; paintWriting(); });
      container.querySelector('#sim-skip-s').addEventListener('click', () => { step = 'speaking'; paintSpeaking(); });
    }

    function paintListening() {
      stopTimer();
      container.innerHTML = `${renderStepper()}<div class="flex justify-end mb-2"><button type="button" class="btn btn-sm btn-ghost" id="sim-next-r">Bỏ qua Listening → Sang Reading</button></div><div id="sim-l-mount"></div>`;
      container.querySelector('#sim-next-r').addEventListener('click', () => { window.LexiApp.components.quizEngine.cleanup(); step = 'reading'; paintReading(); });
      window.LexiApp.components.quizEngine.mount(container.querySelector('#sim-l-mount'), {
        title: 'Simulation Phần 1: IELTS Listening (40 câu · 30 phút)',
        subtitle: '4 Sections đầy đủ kèm audio TTS. Hoàn tất để tự chuyển sang Reading.',
        questions: ielts.listening, sourceLabel: 'IELTS Sim Listening', examType: 'ielts-listening', mode: 'exam', timeLimitMins: 30, passScore: 70, testId: 'sim-l-temp',
        onComplete: (summary) => {
          sim.lRaw = summary.score;
          sim.lBand = window.LexiApp.components.quizEngine.ieltsRawToBand(summary.score, summary.total);
          step = 'reading';
          paintReading();
        },
        onExit: () => { step = 'intro'; paintIntro(); }
      });
    }

    function paintReading() {
      stopTimer();
      container.innerHTML = `${renderStepper()}<div class="flex justify-end mb-2"><button type="button" class="btn btn-sm btn-ghost" id="sim-next-w">Bỏ qua Reading → Sang Writing</button></div><div id="sim-r-mount"></div>`;
      container.querySelector('#sim-next-w').addEventListener('click', () => { window.LexiApp.components.quizEngine.cleanup(); step = 'writing'; paintWriting(); });
      window.LexiApp.components.quizEngine.mount(container.querySelector('#sim-r-mount'), {
        title: 'Simulation Phần 2: IELTS Reading (40 câu · 60 phút)',
        subtitle: '3 bài đọc học thuật dài [A]–[F]. Hoàn tất để chuyển sang Writing.',
        questions: ielts.reading, sourceLabel: 'IELTS Sim Reading', examType: 'ielts-reading', mode: 'exam', timeLimitMins: 60, passScore: 70, testId: 'sim-r-temp',
        onComplete: (summary) => {
          sim.rRaw = summary.score;
          sim.rBand = window.LexiApp.components.quizEngine.ieltsRawToBand(summary.score, summary.total);
          step = 'writing';
          paintWriting();
        },
        onExit: () => { step = 'intro'; paintIntro(); }
      });
    }

    function paintWriting() {
      stopTimer();
      let leftSecs = 60 * 60;
      container.innerHTML = `
        ${renderStepper()}
        <div class="flex-col gap-4">
          <div class="card flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 class="card-title">Simulation Phần 3: IELTS Academic Writing (60 phút)</h3>
              <p class="text-xs text-muted">Tự động lưu nháp khi gõ. Đề xuất: Task 1 ~20 phút (150+ từ), Task 2 ~40 phút (250+ từ).</p>
            </div>
            <span class="badge badge-amber mono">⏱ <span id="sim-w-timer">60:00</span></span>
          </div>

          <div class="card flex-col gap-2">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <span class="badge badge-blue">Task 1 (150+ từ)</span>
              <span id="sim-w1-cnt" class="text-xs text-muted">${countWords(sim.wText1)} từ</span>
            </div>
            <p class="text-sm font-semibold">The table compares annual urban cycling rates in three cities from 2015 to 2025: City A rose from 6% to 18%, City B moved from 14% to 21%, and City C climbed from 3% to 12%. Summarize the information and make comparisons where relevant.</p>
            <textarea id="sim-w1-ta" class="textarea" rows="6" placeholder="Write at least 150 words...">${esc(sim.wText1)}</textarea>
          </div>

          <div class="card flex-col gap-2">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <span class="badge badge-blue">Task 2 (250+ từ)</span>
              <span id="sim-w2-cnt" class="text-xs text-muted">${countWords(sim.wText2)} từ</span>
            </div>
            <p class="text-sm font-semibold">Some people argue that universities should focus strictly on practical job skills, while others believe broad academic education matters more. Discuss both views and give your own opinion.</p>
            <textarea id="sim-w2-ta" class="textarea" rows="8" placeholder="Write at least 250 words...">${esc(sim.wText2)}</textarea>
          </div>

          <div class="flex justify-end gap-2">
            <button type="button" class="btn btn-primary" id="sim-w-done">Chấm Writing (ước tính) &amp; Sang Speaking →</button>
          </div>
        </div>
      `;
      activeTimer = setInterval(() => {
        leftSecs -= 1;
        const el = container.querySelector('#sim-w-timer');
        if (el) el.textContent = formatTime(leftSecs);
        if (leftSecs <= 0) stopTimer();
      }, 1000);
      const t1 = container.querySelector('#sim-w1-ta');
      const t2 = container.querySelector('#sim-w2-ta');
      t1.addEventListener('input', () => { sim.wText1 = t1.value; container.querySelector('#sim-w1-cnt').textContent = `${countWords(t1.value)} từ`; });
      t2.addEventListener('input', () => { sim.wText2 = t2.value; container.querySelector('#sim-w2-cnt').textContent = `${countWords(t2.value)} từ`; });
      container.querySelector('#sim-w-done').addEventListener('click', async () => {
        stopTimer();
        sim.wText1 = t1.value; sim.wText2 = t2.value;
        sim.wEval1 = await window.LexiApp.feedback.evaluateWriting(sim.wText1, { minWords: 150, title: 'Task 1' });
        sim.wEval2 = await window.LexiApp.feedback.evaluateWriting(sim.wText2, { minWords: 250, title: 'Task 2' });
        sim.wBand = roundHalf((sim.wEval1.overall + sim.wEval2.overall * 2) / 3);
        step = 'speaking';
        paintSpeaking();
      });
    }

    function paintSpeaking() {
      stopTimer();
      let prepSecs = 60;
      let speakSecs = 120;
      container.innerHTML = `
        ${renderStepper()}
        <div class="flex-col gap-4">
          <div class="card flex-col gap-3">
            <h3 class="card-title">Simulation Phần 4: IELTS Speaking (Part 1 · Part 2 · Part 3)</h3>
            <p class="text-xs text-muted">Gõ hoặc bấm 🎙 Nói (Speech-to-Text) cho từng phần. Đồng hồ chuẩn bị 60s &amp; nói 120s cho Part 2.</p>

            <div class="card card-muted flex-col gap-2">
              <div class="flex items-center justify-between"><span class="badge badge-blue">Part 1 — Introduction</span><button type="button" class="btn btn-sm btn-ghost" data-sim-mic="1">🎙 Ghi lời nói</button></div>
              <p class="text-sm font-semibold">Where are you from, and what do you enjoy most about your daily routine?</p>
              <textarea id="sim-s1" class="textarea" rows="3" placeholder="Câu trả lời Part 1...">${esc(sim.sText1)}</textarea>
            </div>

            <div class="card card-muted flex-col gap-2">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <span class="badge badge-cyan">Part 2 — Cue Card</span>
                <div class="flex gap-2">
                  <button type="button" class="btn btn-sm" id="sim-s-prep">Chuẩn bị 60s (<span id="sim-prep-v">60</span>s)</button>
                  <button type="button" class="btn btn-sm btn-amber" id="sim-s-go">Nói 2 phút (<span id="sim-spk-v">120</span>s)</button>
                  <button type="button" class="btn btn-sm btn-ghost" data-sim-mic="2">🎙 Ghi lời nói</button>
                </div>
              </div>
              <p class="text-sm font-semibold">Describe a useful goal you achieved recently. Say what it was, how you prepared, what obstacles you overcame, and why it mattered.</p>
              <textarea id="sim-s2" class="textarea" rows="4" placeholder="Câu trả lời Part 2...">${esc(sim.sText2)}</textarea>
            </div>

            <div class="card card-muted flex-col gap-2">
              <div class="flex items-center justify-between"><span class="badge badge-blue">Part 3 — Discussion</span><button type="button" class="btn btn-sm btn-ghost" data-sim-mic="3">🎙 Ghi lời nói</button></div>
              <p class="text-sm font-semibold">Why do some people maintain self-discipline when learning online while others struggle?</p>
              <textarea id="sim-s3" class="textarea" rows="3" placeholder="Câu trả lời Part 3...">${esc(sim.sText3)}</textarea>
            </div>

            <div class="flex justify-end gap-2">
              <button type="button" class="btn btn-primary btn-lg" id="sim-finish-btn">🏁 Hoàn tất &amp; Tính Overall Band Score</button>
            </div>
          </div>
        </div>
      `;
      container.querySelector('#sim-s-prep').addEventListener('click', () => {
        stopTimer(); prepSecs = 60;
        activeTimer = setInterval(() => {
          prepSecs -= 1; const el = container.querySelector('#sim-prep-v');
          if (el) el.textContent = String(Math.max(0, prepSecs));
          if (prepSecs <= 0) { stopTimer(); window.LexiApp.ui.toast('Hết 60s chuẩn bị — Bắt đầu nói Part 2!'); }
        }, 1000);
      });
      container.querySelector('#sim-s-go').addEventListener('click', () => {
        stopTimer(); speakSecs = 120;
        activeTimer = setInterval(() => {
          speakSecs -= 1; const el = container.querySelector('#sim-spk-v');
          if (el) el.textContent = String(Math.max(0, speakSecs));
          if (speakSecs <= 0) { stopTimer(); window.LexiApp.ui.toast('Hết 2 phút nói Part 2!'); }
        }, 1000);
      });
      container.querySelectorAll('[data-sim-mic]').forEach((b) => b.addEventListener('click', () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { window.LexiApp.ui.toast('Trình duyệt không hỗ trợ Speech-to-Text.', 'error'); return; }
        const num = b.getAttribute('data-sim-mic');
        const rec = new SR(); rec.lang = 'en-US';
        rec.onresult = (e) => {
          const t = e.results && e.results[0] && e.results[0][0] ? e.results[0][0].transcript : '';
          const ta = container.querySelector(`#sim-s${num}`);
          if (ta && t) ta.value = (ta.value ? ta.value + ' ' : '') + t;
        };
        rec.start();
        window.LexiApp.ui.toast(`Đang ghi lời nói Part ${num}...`);
      }));
      container.querySelector('#sim-finish-btn').addEventListener('click', async () => {
        stopTimer();
        sim.sText1 = container.querySelector('#sim-s1').value;
        sim.sText2 = container.querySelector('#sim-s2').value;
        sim.sText3 = container.querySelector('#sim-s3').value;
        const combined = `${sim.sText1}\n${sim.sText2}\n${sim.sText3}`.trim();
        sim.sEval = await window.LexiApp.feedback.evaluateSpeaking(combined, { title: 'IELTS Speaking Full' });
        sim.sBand = sim.sEval.overall;
        const overall = roundHalf((sim.lBand + sim.rBand + sim.wBand + sim.sBand) / 4);
        store.recordIeltsFullSim({ lBand: sim.lBand, rBand: sim.rBand, wBand: sim.wBand, sBand: sim.sBand, overall });
        step = 'report';
        paintReport(overall);
      });
    }

    function paintReport(overall) {
      stopTimer();
      const weak = [['Listening', sim.lBand], ['Reading', sim.rBand], ['Writing', sim.wBand], ['Speaking', sim.sBand]].sort((a, b) => a[1] - b[1])[0];
      container.innerHTML = `
        ${renderStepper()}
        <div class="flex-col gap-5">
          <div class="card card-accent flex items-center justify-between flex-wrap gap-4">
            <div>
              <span class="badge badge-cyan">BÁO CÁO KẾT QUẢ THI THỬ 4 KỸ NĂNG</span>
              <h2 class="section-heading mt-2">Overall Band ước tính: ${overall.toFixed(1)}</h2>
              <p class="text-sm text-muted mt-1">Kỹ năng yếu nhất hiện tại: <strong>${weak[0]} (Band ${weak[1].toFixed(1)})</strong> — ưu tiên luyện mỗi ngày 20–30 phút ở mục 4 Kỹ năng.</p>
              <p class="text-xs text-tertiary mt-1">Lưu ý: Writing &amp; Speaking là ước tính tự động để luyện tập, không phải điểm IELTS chính thức.</p>
            </div>
            <div class="stat-value" style="color:var(--accent-primary); font-size:2.4rem;">${overall.toFixed(1)}</div>
          </div>

          <div class="grid-4">
            <div class="card"><div class="stat-label">Listening</div><div class="stat-value mt-1">${sim.lBand.toFixed(1)}</div><div class="text-xs text-muted">${sim.lRaw}/${sim.lTotal} câu</div></div>
            <div class="card"><div class="stat-label">Reading</div><div class="stat-value mt-1">${sim.rBand.toFixed(1)}</div><div class="text-xs text-muted">${sim.rRaw}/${sim.rTotal} câu</div></div>
            <div class="card"><div class="stat-label">Writing (ước tính)</div><div class="stat-value mt-1">${sim.wBand.toFixed(1)}</div><div class="text-xs text-muted">T1 + T2</div></div>
            <div class="card"><div class="stat-label">Speaking (ước tính)</div><div class="stat-value mt-1">${sim.sBand.toFixed(1)}</div><div class="text-xs text-muted">Part 1–3</div></div>
          </div>

          <div class="flex gap-2 flex-wrap">
            <button type="button" class="btn btn-primary" id="sim-again">Thi lại lần mới</button>
            <button type="button" class="btn" id="sim-back">Về Trung tâm Thi</button>
          </div>
        </div>
      `;
      container.querySelector('#sim-again').addEventListener('click', () => { step = 'intro'; paintIntro(); });
      container.querySelector('#sim-back').addEventListener('click', onExit);
    }

    paintIntro();
  }

  window.LexiApp.components.ieltsSim = { mount };
})();
