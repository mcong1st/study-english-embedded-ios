window.LexiApp = window.LexiApp || {};
window.LexiApp.views = window.LexiApp.views || {};

(function () {
  function esc(str) {
    return window.LexiApp.components.quizEngine.escapeHtml(str);
  }

  function findChapter(chapterId) {
    const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
    for (const s of stages) {
      for (const ch of s.chapters) {
        if (ch.id === chapterId) return { stage: s, chapter: ch };
      }
    }
    return null;
  }

  const tips = [
  "see siː|green ɡriːn|Nâng phần trước lưỡi cao, môi hơi bè. Giữ âm dài hơn /ɪ/.",
  "sit sɪt|milk mɪlk|Thả lỏng môi, hạ lưỡi nhẹ so với /iː/. Phát ngắn.",
  "bed bed|ten ten|Mở hàm vừa phải, đưa phần trước lưỡi lên nhẹ.",
  "bag bæɡ|hand hænd|Hạ hàm rộng hơn /e/, giữ lưỡi thấp về phía trước.",
  "start stɑːt|calm kɑːm|Mở miệng rộng, lưỡi thấp và lùi sau, môi thả lỏng.",
  "clock klɒk|shop ʃɒp|Hạ hàm, tròn môi nhẹ và phát ngắn.",
  "door dɔː|talk tɔːk|Tròn môi, nâng phần sau lưỡi lên hơn /ɒ/ và giữ âm.",
  "good ɡʊd|foot fʊt|Môi tròn nhẹ, lưỡi thả lỏng. Đừng kéo thành /uː/.",
  "food fuːd|two tuː|Tròn môi, nâng lưỡi cao và giữ hơi đều.",
  "bus bʌs|love lʌv|Hạ hàm vừa, giữ lưỡi gần giữa miệng, môi không tròn.",
  "work wɜːk|learn lɜːn|Giữ lưỡi ở giữa, môi tự nhiên. Không thêm âm r cuối.",
  "sofa ˈsəʊfə|today təˈdeɪ|Thả lỏng hàm và lưỡi. Âm này thường rất ngắn trong âm tiết không nhấn.",
  "rain reɪn|late leɪt|Từ /e/ nâng lưỡi dần về /ɪ/, khép hàm nhẹ.",
  "time taɪm|my maɪ|Mở rộng miệng rồi đưa lưỡi lên phía trước về /ɪ/.",
  "toy tɔɪ|choice tʃɔɪs|Bắt đầu tròn môi rồi bè môi dần về /ɪ/.",
  "boat bəʊt|go ɡəʊ|Từ vị trí trung tâm, tròn môi dần về /ʊ/.",
  "out aʊt|house haʊs|Hạ hàm rộng rồi khép miệng và tròn môi dần.",
  "near nɪə|here hɪə|Từ /ɪ/ thả lỏng lưỡi về giữa miệng.",
  "care keə|bear beə|Bắt đầu ở /e/ rồi thả nhẹ về /ə/.",
  "cure kjʊə|tour tʊə|Từ /ʊ/ thả môi về /ə/. Nhiều giọng Anh hiện nay dùng /ɔː/ trong các từ này.",
  "park pɑːk|map mæp|Khép môi, tích hơi rồi bật ra. Cổ họng không rung.",
  "book bʊk|cab kæb|Khép hai môi như /p/ rồi bật nhẹ, có rung thanh quản.",
  "ten ten|cat kæt|Đặt đầu lưỡi ở lợi trên rồi nhả nhanh, không rung.",
  "dog dɒɡ|red red|Chạm lợi trên như /t/ rồi bật ra có rung.",
  "cold kəʊld|back bæk|Nâng phần sau lưỡi chạm ngạc mềm rồi bật hơi.",
  "game ɡeɪm|big bɪɡ|Giữ vị trí như /k/ và thêm rung thanh quản.",
  "five faɪv|leaf liːf|Răng trên chạm nhẹ môi dưới, thổi hơi liên tục.",
  "very ˈveri|love lʌv|Giữ khẩu hình /f/ và cảm nhận cổ họng rung.",
  "think θɪŋk|bath bɑːθ|Đầu lưỡi hơi nhô giữa hai hàm răng, thổi hơi không rung.",
  "they ðeɪ|mother ˈmʌðə|Đặt lưỡi như /θ/ rồi thêm rung thanh quản.",
  "see siː|bus bʌs|Đưa lưỡi sát lợi trên, giữ khe nhỏ để hơi rít ra.",
  "zero ˈzɪərəʊ|nose nəʊz|Giữ tiếng rít như /s/ và thêm rung.",
  "shop ʃɒp|fish fɪʃ|Lùi lưỡi nhẹ so với /s/, môi hơi tròn.",
  "measure ˈmeʒə|usual ˈjuːʒuəl|Giữ khẩu hình /ʃ/ và rung thanh quản.",
  "hand hænd|home həʊm|Hà hơi nhẹ qua thanh môn mở, không xát ở cuống lưỡi.",
  "cheap tʃiːp|watch wɒtʃ|Chặn hơi rồi nhả ngay thành /ʃ/ trong một nhịp.",
  "June dʒuːn|bridge brɪdʒ|Bật và xát liền nhau như /tʃ/, thêm rung.",
  "milk mɪlk|room ruːm|Khép môi, cho hơi đi qua mũi.",
  "name neɪm|ten ten|Đầu lưỡi chạm lợi trên, hơi thoát qua mũi.",
  "long lɒŋ|ring rɪŋ|Nâng phần sau lưỡi chặn đường miệng. Không bật thêm /ɡ/.",
  "light laɪt|leaf liːf|Chạm đầu lưỡi vào lợi trên và để hơi thoát hai bên.",
  "rain reɪn|right raɪt|Đưa đầu lưỡi gần phía sau lợi trên, không chạm và không rung đầu lưỡi.",
  "you juː|year jɪə|Nâng lưỡi như khi nói /iː/ rồi lướt nhanh sang nguyên âm.",
  "win wɪn|way weɪ|Tròn môi rồi mở nhanh. Răng trên không chạm môi dưới."
];
  let playing, timer, reading=false;
  function stopIpa(){
    clearTimeout(timer);
    if(playing){playing.onended=null;playing.pause();playing=null;}
    if(reading) window.LexiApp.speech.stop();
    reading=false;
  }
  function ipaPanel(activeGroup){
    let index=0;
    const groups = window.LexiApp.ipaGroups || [];
    const sel = activeGroup || 'all';
    const blocks = groups.map(([label,data], g) => {
      const startIdx = index;
      const items = data.split('|');
      index += items.length;
      if (sel !== 'all' && String(g) !== String(sel)) return '';
      return `<section class="sound-set">
        <h4>${label}</h4>
        <div class="ipa-grid">${items.map((row, j)=>{
          const sound=row.split(' ')[0];
          return `<button type="button" aria-pressed="false" data-index="${startIdx + j}" data-ipa="${sound}" aria-label="Nghe âm /${sound}/"><strong>/${sound}/</strong></button>`;
        }).join('')}</div>
        <div class="ipa-detail" aria-live="polite"></div>
      </section>`;
    }).join('');
    return `<section class="card flex-col gap-3">
      <h3 class="card-title">44 âm tiếng Anh · Anh–Anh</h3>
      <p>Chạm ký hiệu để nghe riêng từng âm. Nghe lại, đọc theo rồi thử với ba từ bên dưới. Dấu ː chỉ âm dài, ˈ đánh dấu trọng âm chính.</p>
      <div class="tabs sub-tabs" role="tablist" aria-label="Nhóm 44 âm IPA">
        <button type="button" role="tab" class="tab-btn ${sel==='all'?'active':''}" data-ipa-group="all">Tất cả 44 âm</button>
        ${groups.map(([label], g) => `<button type="button" role="tab" class="tab-btn ${String(sel)===String(g)?'active':''}" data-ipa-group="${g}">${esc(label)}</button>`).join('')}
      </div>
      ${blocks}
      <details><summary>Về bảng âm và nguồn thu</summary>
      <p>Hệ 44 âm RP truyền thống. Các bản thu IPA quốc tế minh họa vị trí âm, có thể khác giọng Anh trong từ. Một số phụ âm có đoạn chuyển tiếp ngắn. Khi luyện, tránh thêm “ơ” ở cuối.</p>
      <p>Âm đơn và phụ âm từ Wikimedia Commons qua <a href="https://github.com/Nico-Sanchez/schwa" target="_blank" rel="noopener">Schwa</a> (Denelson83, Peter Isotalo, Erutuon và các tác giả khác). Bản cắt và chỉnh âm lượng giữ giấy phép <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, riêng /dʒ/ thuộc phạm vi công cộng. Tám nguyên âm đôi được mô phỏng bằng cách thay đổi cộng hưởng âm thanh.</p>
      <a href="https://learnenglish.britishcouncil.org/apps/learnenglish-sounds-right" target="_blank" rel="noopener">British Council Sounds Right</a> · <a href="https://www.englishclub.com/pronunciation/phonemic-chart-guide.php" target="_blank" rel="noopener">EnglishClub</a></details>
    </section>`;
  }
  function bindIpa(container){
    const rows=window.LexiApp.ipaGroups.flatMap(([,data])=>data.split('|'));
    container.querySelectorAll('.sound-set').forEach(group=>{
      const detail=group.querySelector('.ipa-detail');
      const buttons=group.querySelectorAll('[data-ipa]');
      function choose(btn,play){
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
        const {ipa:s,index}=btn.dataset;
        const [src,file,artist]=window.LexiApp.ipaAudio[s];
        const [second,third,tip]=tips[index].split('|');
        const words=[rows[index].slice(s.length+1),second,third];
        const source=file?`<a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${file}">Bản thu · ${esc(artist||'Wikimedia')}</a>`:artist===undefined?'Âm mô phỏng':'Bản thu · Schwa';
        detail.innerHTML=`<div class="ipa-tools"><strong>/${s}/</strong>
          <button type="button" data-times="1">▶ Nghe âm</button>
          <button type="button" data-times="3">Lặp 3 lần</button>
          <button type="button" data-stop>Dừng</button>
          <small>${source}</small></div>
          <p>${tip}</p><small>Nghe trong từ · Giọng đọc của thiết bị</small>
          <div class="ipa-words">${words.map(row=>{
            const [word,ipa]=row.split(' ');
            return `<button type="button" data-word="${word}">▶ <b lang="en">${word}</b> /${ipa.replace(s,'<em>'+s+'</em>')}/</button>`;
          }).join('')}</div><small role="status"></small>`;
        const status=detail.querySelector('[role=status]');
        function listen(n){
          stopIpa();
          const clip=playing=new Audio(src);
          function run(){
            if(clip!==playing)return;
            clip.currentTime=0;
            clip.play().catch(()=>{if(clip===playing)status.textContent='Không phát được âm. Hãy thử bấm Nghe âm.';});
          }
          clip.onended=()=>{if(--n>0)timer=setTimeout(run,550);};
          run();
        }
        detail.querySelectorAll('[data-times]').forEach(b=>b.onclick=()=>listen(Number(b.dataset.times)));
        detail.querySelector('[data-stop]').onclick=stopIpa;
        detail.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>{
          stopIpa();
          reading=window.LexiApp.speech.speak(b.dataset.word,'en-GB',.85);
          if(!reading)status.textContent='Thiết bị không hỗ trợ đọc từ.';
        });
        if(play)listen(1);
      }
      buttons.forEach(btn=>btn.onclick=()=>choose(btn,true));
      choose(buttons[0],false);
    });
  }
  function renderOverview(container, highlightStageId, activeOverviewTab) {
    const store = window.LexiApp.store;
    const state = store.getState();
    const stages = (window.LexiApp.CURRICULUM && window.LexiApp.CURRICULUM.stages) || [];
    const totalChapters = stages.reduce((acc, s) => acc + s.chapters.length, 0);
    const currentStageId = window.LexiApp.roadmapPhase(state).id;

    let tab = activeOverviewTab || 'stages';
    let stageFilter = highlightStageId != null ? String(highlightStageId) : 'all';
    let tutorTrack = 'all';
    let ipaGroup = 'all';
    let csSearch = '';
    let csStage = 'all';


    function paintOverview() {stopIpa();
      window.LexiApp.components.quizEngine.cleanup();
      const visibleStages = stageFilter === 'all' ? stages : stages.filter((s) => String(s.id) === stageFilter);
      const stagesHtml = `
        <div class="flex-col gap-4">
          <div class="tabs sub-tabs" role="tablist" aria-label="Chọn nhanh giai đoạn">
            <button type="button" role="tab" class="tab-btn ${stageFilter === 'all' ? 'active' : ''}" data-stage-sub="all">Tất cả (${stages.length} Phase)</button>
            ${stages.map((s) => `<button type="button" role="tab" class="tab-btn ${stageFilter === String(s.id) ? 'active' : ''}" data-stage-sub="${s.id}">${esc(s.code)} · ${esc(s.cefr)}</button>`).join('')}
          </div>
          ${visibleStages.map((s) => {
            const bestTest = store.getBestTestScore(s.checkpointTest.id);
            const passedTest = bestTest && bestTest.percentage >= s.checkpointTest.passScore;
            const completedCount = s.chapters.filter((ch) => state.completedChapters[ch.id] && state.completedChapters[ch.id].completedAt).length;
            const stagePct = Math.round((completedCount / Math.max(1, s.chapters.length)) * 100);
            const isCurrent = s.id === currentStageId;

            return `
              <section class="card stage-card ${isCurrent ? 'card-accent' : ''}" id="stage-card-${s.id}">
                <div class="stage-header">
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="stage-index">${esc(s.code)} · ${esc(s.cefr)}</span>
                      <span class="badge badge-amber">${esc(s.bandRange)}</span>
                      ${isCurrent ? '<span class="badge badge-green">Giai đoạn hiện tại</span>' : ''}
                      ${passedTest ? `<span class="badge badge-green">✓ Đã đạt Test (${bestTest.percentage}%)</span>` : ''}
                    </div>
                    <h3 class="section-heading mt-2"><button type="button" class="open-stage" data-open-chapter="${(s.chapters.find(ch=>!state.completedChapters[ch.id]?.completedAt)||s.chapters[0]).id}">${esc(s.title)} <small>Vào học</small></button></h3>
                    <p class="text-sm text-muted mt-1">${esc(s.description)}</p>
                    ${s.exitGoal ? `<p class="text-xs text-tertiary mt-1"><strong>Mục tiêu đầu ra:</strong> ${esc(s.exitGoal)} · Chỉ tính hoàn thành khi đọc lý thuyết, ôn từ và đạt ≥ 60% bài kiểm tra chương.</p>` : ''}
                  </div>
                  <div class="flex-col items-start gap-2" style="min-width:170px;">
                    <span class="text-xs text-tertiary">Tiến độ: <strong>${completedCount}/${s.chapters.length} (${stagePct}%)</strong></span>
                    <div class="progress-track w-full"><div class="progress-fill" style="width:${stagePct}%"></div></div>
                    <button type="button" class="btn btn-sm ${passedTest ? '' : 'btn-amber'}" data-launch-test="${esc(s.checkpointTest.id)}">
                      ${bestTest ? `Làm lại Test (${bestTest.percentage}%)` : `Kiểm tra cuối ${esc(s.code)}`}
                    </button>
                  </div>
                </div>

                <div class="chapter-list">
                  ${s.chapters.map((ch) => {
                    const prog = state.completedChapters[ch.id] || {};
                    const scoreText = prog.bestQuizScore != null ? `Điểm cao nhất: ${prog.bestQuizScore}%` : 'Chưa làm bài tập';
                    return `
                      <button type="button" class="chapter-tile ${prog.completedAt ? 'completed' : ''}" data-open-chapter="${esc(ch.id)}">
                        <div class="flex items-center justify-between gap-2 w-full">
                          <span class="badge ${prog.completedAt ? 'badge-green' : ''}">${esc(ch.code)}</span>
                          <span class="text-xs text-tertiary">~${ch.estimatedMins || 25} phút</span>
                        </div>
                        <div class="font-bold">${esc(ch.title)}</div><span class="open-hint">Mở bài học</span>
                        <div class="flex items-center gap-2 flex-wrap text-xs text-muted">
                          <span class="${prog.grammarRead ? 'text-success font-semibold' : ''}">${prog.grammarRead ? '✓' : '○'} Lý thuyết</span>
                          <span class="${prog.vocabReviewed ? 'text-success font-semibold' : ''}">${prog.vocabReviewed ? '✓' : '○'} ${ch.vocab.length} từ vựng</span>
                          <span>· ${scoreText}</span>
                        </div>
                      </button>
                    `;
                  }).join('')}
                </div>
              </section>
            `;
          }).join('')}
        </div>
      `;

      const topics = stages.flatMap(stage=>stage.chapters.flatMap(ch=>ch.grammar.sections.map((item,n)=>({stage,ch,item,n}))));
      const filtered=topics.filter(({stage,ch,item})=>
        (csStage==='all'||csStage===String(stage.id)) &&
        [ch.title,item.title,item.formula,item.explanation,...item.examples.map(e=>e.en+' '+e.vi)].join(' ').toLowerCase().includes(csSearch.trim().toLowerCase()));
      const indexHtml=`<div class="flex-col gap-3">
        <div class="filter-bar">
          <input id="cs-search" class="input" type="search" aria-label="Tìm lý thuyết" placeholder="Tìm cấu trúc, ví dụ hoặc tên chương…" value="${esc(csSearch)}">
          <select id="cs-stage" class="select" aria-label="Giai đoạn"><option value="all">Tất cả giai đoạn</option>
          ${stages.map(s=>`<option value="${s.id}" ${String(s.id)===csStage?'selected':''}>${esc(s.code)} · ${esc(s.cefr)}</option>`).join('')}</select>
        </div>
        <p class="text-sm text-muted">${filtered.length} mục học · Chọn tên mục để xem lý thuyết và ví dụ.</p>
        ${filtered.map(({stage,ch,item,n})=>`<details class="card lesson-entry">
          <summary><small>${esc(stage.code)} · ${esc(ch.code)}</small> ${esc(item.title)}</summary>
          <p>${esc(item.explanation)}</p><div class="formula-box">${esc(item.formula)}</div>
          ${item.examples.map(ex=>`<div class="example-row"><strong>${esc(ex.en)}</strong><p>${esc(ex.vi)}</p></div>`).join('')}
          ${item.key?`<details class="self-check"><summary>Xem đáp án</summary>${esc(item.key)} · ${esc(item.why)}</details>`:''}
          <button type="button" class="btn btn-sm" data-open-chapter="${ch.id}">Mở chương ${esc(ch.code)}</button>
        </details>`).join('')}
        </div>`;
      const tutorPhases = (window.LexiApp.EMBEDDED_DATA && window.LexiApp.EMBEDDED_DATA.englishTutorPhases) || [];
      const visibleTutorPhases = tutorPhases.filter((tp) => tutorTrack === 'all' || tp.track === tutorTrack);
      const tutorPdf = (window.LexiApp.EMBEDDED_DATA && window.LexiApp.EMBEDDED_DATA.pdfUrl) || 'docs/Lo_Trinh_Tieng_Anh_va_Ky_Thuat_Nhung_A_den_B.pdf';
      const tutorHtml = `
        <div class="flex-col gap-4">
          <div class="tabs sub-tabs" role="tablist" aria-label="Lọc lộ trình Gia sư Tiếng Anh">
            <button type="button" role="tab" class="tab-btn ${tutorTrack === 'all' ? 'active' : ''}" data-tutor-track="all">Tất cả (A → B)</button>
            <button type="button" role="tab" class="tab-btn ${tutorTrack === 'A' ? 'active' : ''}" data-tutor-track="A">Hướng A: Giao tiếp &amp; TOEIC</button>
            <button type="button" role="tab" class="tab-btn ${tutorTrack === 'B' ? 'active' : ''}" data-tutor-track="B">Hướng B: IELTS 6.0–6.5+</button>
          </div>
          <section class="card card-accent flex-col gap-2">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 class="card-title" style="margin:0;">Lộ trình Gia sư Tiếng Anh Hướng A → Hướng B (1 giờ/ngày song song Nhúng)</h3>
                <p class="text-xs text-muted" style="margin:0.2rem 0 0 0;">Đi từ mất gốc → Phát âm IPA → 15 chủ đề Giao tiếp cơ bản → Đọc Datasheet Nhúng → TOEIC 4 Kỹ năng (Tháng 1–12) → Nâng cấp IELTS 6.0–6.5+ (Tháng 13–18).</p>
              </div>
              <a class="btn btn-sm btn-amber" href="${esc(tutorPdf)}" target="_blank" rel="noopener" download>⬇ Tải Cẩm nang PDF</a>
            </div>
            <div class="flex gap-2 flex-wrap mt-2">
              <button type="button" class="btn btn-sm btn-primary" data-go-embedded="english:comm">🗣 Mở 15 Chủ đề Giao tiếp Cơ bản</button>
              <button type="button" class="btn btn-sm" data-go-embedded="english:vocab">📘 Mở 60 Từ vựng Datasheet Nhúng</button>
              <button type="button" class="btn btn-sm btn-ghost" data-go-embedded="roadmap:">⚡ Sang Lộ trình Kỹ thuật Nhúng →</button>
            </div>
          </section>
          <div class="flex-col gap-3">
            ${visibleTutorPhases.map((tp) => `
              <section class="card flex-col gap-2" style="border-left:4px solid ${tp.track === 'B' ? '#6366f1' : 'var(--accent-amber)'};">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="badge ${tp.track === 'B' ? 'badge-blue' : 'badge-amber'}">${esc(tp.code)}</span>
                  <span class="badge">${tp.track === 'B' ? 'Nâng cấp Hướng B' : 'Trọng tâm Hướng A'}</span>
                </div>
                <h4 class="card-title" style="margin:0; font-size:1rem;">${esc(tp.title)}</h4>
                <p class="text-sm text-muted" style="margin:0; line-height:1.55;">${esc(tp.detail)}</p>
              </section>
            `).join('')}
          </div>
        </div>
      `;

      container.innerHTML=`<div class="flex-col gap-4">
        <header><h2 class="section-heading">Lộ trình học tiếng Anh</h2>
        <p class="section-subtitle">${stages.length} giai đoạn · ${totalChapters} chương. Chọn chương để học lý thuyết, ôn từ và làm bài tập.</p></header>
        <div class="tabs" role="tablist">
          <button class="tab-btn ${tab==='stages'?'active':''}" data-ov-tab="stages" role="tab" aria-selected="${tab==='stages'}">Lộ trình</button>
          <button class="tab-btn ${tab==='tutor'?'active':''}" data-ov-tab="tutor" role="tab" aria-selected="${tab==='tutor'}">Gia sư A → B (2–3h/ngày)</button>
          <button class="tab-btn ${tab==='theory'?'active':''}" data-ov-tab="theory" role="tab" aria-selected="${tab==='theory'}">Tra cứu lý thuyết (${topics.length})</button>
          <button class="tab-btn ${tab==='ipa'?'active':''}" data-ov-tab="ipa" role="tab" aria-selected="${tab==='ipa'}">44 âm IPA</button>
        </div>
        ${tab==='stages'?stagesHtml:tab==='tutor'?tutorHtml:tab==='ipa'?ipaPanel(ipaGroup):indexHtml}
      </div>`;
      bindIpa(container);
      container.querySelectorAll('[data-ov-tab]').forEach(btn=>btn.onclick=()=>{
        tab=btn.dataset.ovTab;paintOverview();
      });
      container.querySelectorAll('[data-stage-sub]').forEach((btn) => {
        btn.addEventListener('click', () => { stageFilter = btn.getAttribute('data-stage-sub'); paintOverview(); });
      });
      container.querySelectorAll('[data-tutor-track]').forEach((btn) => {
        btn.addEventListener('click', () => { tutorTrack = btn.getAttribute('data-tutor-track'); paintOverview(); });
      });
      container.querySelectorAll('[data-ipa-group]').forEach((btn) => {
        btn.addEventListener('click', () => { ipaGroup = btn.getAttribute('data-ipa-group'); paintOverview(); });
      });
      container.querySelectorAll('[data-go-embedded]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [etab, esub] = btn.getAttribute('data-go-embedded').split(':');
          window.LexiApp.navigate('embedded', { tab: etab || 'roadmap', sub: esub || undefined });
        });
      });
      container.querySelectorAll('[data-open-chapter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          renderChapter(container, btn.getAttribute('data-open-chapter'), 'grammar');
        });
      });

      container.querySelectorAll('[data-launch-test]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.LexiApp.navigate('tests', { launchTestId: btn.getAttribute('data-launch-test') });
        });
      });

      const csInp = container.querySelector('#cs-search');
      if (csInp) {
        csInp.addEventListener('input', (e) => {
          csSearch = e.target.value;
          paintOverview();
          const ref = container.querySelector('#cs-search');
          if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
        });
      }
      const csSel = container.querySelector('#cs-stage');
      if (csSel) {
        csSel.addEventListener('change', (e) => {
          csStage = e.target.value;
          paintOverview();
        });
      }
    }

    paintOverview();

    if (highlightStageId != null && tab === 'stages') {
      const el = container.querySelector(`#stage-card-${highlightStageId}`);
      if (el) requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
    }
  }

  function renderChapter(container, chapterId, initialTab) {
    window.LexiApp.components.quizEngine.cleanup();
    const found = findChapter(chapterId);
    if (!found) {
      renderOverview(container);
      return;
    }

    const { stage, chapter } = found;
    const store = window.LexiApp.store;
    const allChapters = window.LexiApp.CURRICULUM.stages.flatMap((s) => s.chapters);
    const flatIdx = allChapters.findIndex((c) => c.id === chapter.id);
    const prevCh = flatIdx > 0 ? allChapters[flatIdx - 1] : null;
    const nextCh = flatIdx < allChapters.length - 1 ? allChapters[flatIdx + 1] : null;

    let activeTab = initialTab || 'grammar';
    let chIpaGroup = 'all';

    function paint() {stopIpa();
      const prog = store.getState().completedChapters[chapter.id] || {};

      let tabBodyHtml = '';
      if (activeTab === 'grammar') {
        tabBodyHtml = `
          <div class="flex-col gap-4">
            <div class="card card-accent">
              <h3 class="card-title">Tổng quan trọng tâm</h3>
              <p class="mt-2 text-sm" style="line-height:1.7;">${esc(chapter.grammar.overview)}</p>
            </div>

            ${chapter.id==="ch0-1"?ipaPanel(chIpaGroup):""}
            ${chapter.grammar.sections.map((sec) => `
              <section class="grammar-section">
                <h3 class="card-title">${esc(sec.title)}</h3>
                <div class="formula-box">${esc(sec.formula)}</div>
                ${sec.key?`<details class="self-check"><summary>Kiểm tra đáp án</summary><strong>${esc(sec.key)}</strong><p>${esc(sec.why)}</p></details>`:""}
                <p class="text-sm text-muted">${esc(sec.explanation)}</p>
                <div class="flex-col gap-2">
                  ${sec.examples.map((ex) => `
                    <div class="example-row flex items-start justify-between gap-3">
                      <div>
                        <div class="example-en">${esc(ex.en)}</div>
                        <div class="example-vi">${esc(ex.vi)}</div>
                      </div>
                      <button type="button" class="btn btn-sm btn-ghost btn-icon" data-speak="${esc(ex.en)}" aria-label="Nghe ví dụ">🔊</button>
                    </div>
                  `).join('')}
                </div>
              </section>
            `).join('')}

            <div class="trap-box">
              <h3 class="card-title text-error mb-2">Bẫy người Việt thường mắc phải</h3>
              ${chapter.grammar.commonTraps.map((t) => `<div class="trap-item">${esc(t)}</div>`).join('')}
            </div>

            <div class="flex items-center justify-between flex-wrap gap-3">
              <button type="button" class="btn ${prog.grammarRead ? 'btn-ghost' : 'btn-primary'}" id="mark-grammar-btn">
                ${prog.grammarRead ? '✓ Đã đánh dấu đọc xong lý thuyết' : 'Đánh dấu đã hiểu lý thuyết'}
              </button>
              <button type="button" class="btn btn-primary" id="goto-vocab-tab-btn">Tiếp: Học từ vựng bài này →</button>
            </div>
          </div>
        `;
      } else if (activeTab === 'vocab') {
        tabBodyHtml = `
          <div class="flex-col gap-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <p class="text-sm text-muted">Các từ cốt lõi của <strong>${esc(chapter.code)}</strong>.</p>
              <button type="button" class="btn btn-sm ${prog.vocabReviewed ? '' : 'btn-primary'}" id="mark-vocab-btn">
                ${prog.vocabReviewed ? '✓ Đã ôn từ vựng' : 'Đánh dấu đã ôn bộ từ'}
              </button>
            </div>

            <div class="vocab-grid">
              ${chapter.vocab.map((w) => `
                <article class="vocab-card">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="flex items-baseline gap-2 flex-wrap">
                        <span class="vocab-word">${esc(w.word)}</span>
                        <span class="badge">${esc(w.pos)}</span>
                      </div>
                      <div class="vocab-ipa">${esc(w.ipa)}</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-icon" data-speak="${esc(w.word)}" aria-label="Phát âm từ ${esc(w.word)}">🔊</button>
                  </div>
                  <div class="font-semibold text-sm">${esc(w.meaning)}</div>
                  <div class="example-row">
                    <div class="example-en text-sm">${esc(w.example)}</div>
                    <div class="example-vi text-xs">${esc(w.exampleVi)}</div>
                  </div>
                  ${w.collocations && w.collocations.length ? `<div class="text-xs text-muted"><strong>Collocations:</strong> ${esc(w.collocations.join(' · '))}</div>` : ''}
                  ${stage.id>=4 && w.band8Upgrade ? `<div class="vocab-upgrade"><strong>Nâng cấp Band 8.0+:</strong> ${esc(w.band8Upgrade)}</div>` : ''}
                </article>
              `).join('')}
            </div>

            <div class="flex justify-end">
              <button type="button" class="btn btn-primary" id="goto-quiz-tab-btn">Tiếp: Làm bài tập thực hành →</button>
            </div>
          </div>
        `;
      } else {
        tabBodyHtml = `<div id="chapter-quiz-mount"></div>`;
      }

      container.innerHTML = `
        <div class="flex-col gap-5">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <button type="button" class="btn btn-sm btn-ghost" id="ch-back-btn">← Quay lại Lộ trình</button>
            <div class="flex items-center gap-2">
              <span class="badge badge-amber">${esc(stage.code)} · ${esc(stage.bandRange)}</span>
              ${prog.completedAt ? '<span class="badge badge-green">✓ Hoàn thành chương</span>' : ''}
            </div>
          </div>

          <div>
            <div class="text-xs text-tertiary font-semibold uppercase">${esc(chapter.code)}</div>
            <h2 class="section-heading mt-1">${esc(chapter.title)}</h2>
          </div>

          <div class="tabs" role="tablist" aria-label="Nội dung chương học">
            <button type="button" role="tab" class="tab-btn ${activeTab === 'grammar' ? 'active' : ''}" aria-selected="${activeTab === 'grammar'}" data-tab="grammar">1. Lý thuyết ${prog.grammarRead ? '✓' : ''}</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'vocab' ? 'active' : ''}" aria-selected="${activeTab === 'vocab'}" data-tab="vocab">2. Từ vựng (${chapter.vocab.length}) ${prog.vocabReviewed ? '✓' : ''}</button>
            <button type="button" role="tab" class="tab-btn ${activeTab === 'quiz' ? 'active' : ''}" aria-selected="${activeTab === 'quiz'}" data-tab="quiz">3. Bài tập thực hành (${chapter.quiz.length} câu)</button>
          </div>

          ${tabBodyHtml}

          <div class="flex items-center justify-between flex-wrap gap-3 pt-4" style="border-top:1px solid var(--border-subtle); padding-top:1rem;">
            ${prevCh ? `<button type="button" class="btn btn-sm" id="ch-prev-btn">← ${esc(prevCh.code)}: ${esc(prevCh.title.slice(0, 28))}...</button>` : '<span></span>'}
            ${stage.chapters.at(-1)===chapter && nextCh ? `<button class="btn btn-sm btn-amber" id="ch-stage-test-btn">Kiểm tra cuối ${esc(stage.code)}</button>` : ""}
            ${nextCh ? `<button type="button" class="btn btn-sm" id="ch-next-btn">${esc(nextCh.code)} →</button>` : `<button type="button" class="btn btn-sm btn-amber" id="ch-stage-test-btn">Làm kiểm tra cuối ${esc(stage.code)} →</button>`}
          </div>
        </div>
      `;

      bindIpa(container);
      container.scrollIntoView?.({block:"start"});
      container.querySelector('#ch-back-btn').addEventListener('click', () => {
        window.LexiApp.components.quizEngine.cleanup();
        renderOverview(container,stage.id);
      });

      container.querySelectorAll('[data-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.LexiApp.components.quizEngine.cleanup();
          activeTab = btn.getAttribute('data-tab');
          paint();
        });
      });
      container.querySelectorAll('[data-ipa-group]').forEach((btn) => {
        btn.addEventListener('click', () => {
          chIpaGroup = btn.getAttribute('data-ipa-group');
          paint();
        });
      });

      container.querySelectorAll('[data-speak]').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.LexiApp.speech.speak(btn.getAttribute('data-speak').replace(/\s*\([^)]*\)/g,''));
        });
      });

      const markG = container.querySelector('#mark-grammar-btn');
      if (markG) {
        markG.addEventListener('click', () => {
          store.markChapterPart(chapter.id, 'grammar');
          window.LexiApp.ui.toast('Đã lưu tiến độ đọc lý thuyết!', 'success');
          paint();
        });
      }
      const goVocab = container.querySelector('#goto-vocab-tab-btn');
      if (goVocab) {
        goVocab.addEventListener('click', () => {
          store.markChapterPart(chapter.id, 'grammar');
          activeTab = 'vocab';
          paint();
        });
      }
      const markV = container.querySelector('#mark-vocab-btn');
      if (markV) {
        markV.addEventListener('click', () => {
          store.markChapterPart(chapter.id, 'vocab');
          window.LexiApp.ui.toast('Đã đánh dấu ôn xong từ vựng bài học!', 'success');
          paint();
        });
      }
      const goQuiz = container.querySelector('#goto-quiz-tab-btn');
      if (goQuiz) {
        goQuiz.addEventListener('click', () => {
          store.markChapterPart(chapter.id, 'vocab');
          activeTab = 'quiz';
          paint();
        });
      }

      const prevBtn = container.querySelector('#ch-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', () => renderChapter(container, prevCh.id, 'grammar'));
      const nextBtn = container.querySelector('#ch-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', () => renderChapter(container, nextCh.id, 'grammar'));
      const stageTestBtn = container.querySelector('#ch-stage-test-btn');
      if (stageTestBtn) stageTestBtn.addEventListener('click', () => window.LexiApp.navigate('tests', { launchTestId: stage.checkpointTest.id }));

      if (activeTab === 'quiz') {
        const mountEl = container.querySelector('#chapter-quiz-mount');
        window.LexiApp.components.quizEngine.mount(mountEl, {
          title: `Thực hành ${chapter.code}`,
          subtitle: chapter.title,
          questions: chapter.quiz,
          sourceLabel: `${stage.code} · ${chapter.code}`,
          stageId: stage.id,
          chapterId: chapter.id,
          passScore: 60,
          onComplete: (summary) => {
            store.markChapterPart(chapter.id, 'quiz', summary.percentage);
          },
          onExit: () => {
            activeTab = 'grammar';
            paint();
          }
        });
      }
    }

    paint();
  }

  function render(container, params) {
    if (params && params.chapterId) {
      renderChapter(container, params.chapterId, params.tab || 'grammar');
      return;
    }
    renderOverview(container, params && params.stageId);
  }

  window.LexiApp.views.roadmap = { render, cleanup:stopIpa };
})();
