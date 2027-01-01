(() => {
  const app=window.LexiApp;
  app.components.realEnglish=function(panel,state){
    const esc=app.components.quizEngine.escapeHtml;
    const units=app.realEnglish;
    const unit=units[state.index];
    const {topic,band,reading,terms,questions}=unit;
    const $=s=>panel.querySelector(s);
    const on=(s,fn)=>{const el=$(s);if(el)el.onclick=fn;};
    const speech=app.speech;
    const draw=()=>app.components.realEnglish(panel,state);
    function change(index){
      speech.stop();
      Object.assign(state,{index,role:'both',translate:false,answers:[],step:0,score:0});
      draw();
    }
    const score=app.store.getBestTestScore(unit.id);
    const blank=state.role||'both';
    const hide=n=>!reading&&blank===String(n%2);
    const showLine=(t,n)=>{
      const [start,end]=t.example.split(t.word);
      return `<article class="real-line">
        <button class="real-sound" aria-label="Nghe câu ${n+1}" data-hear="${n}">${reading?n+1:n%2?'B':'A'} ▶</button>
        <div>
          ${hide(n)?`<button class="btn btn-sm" data-answer="${n}">Tự trả lời rồi xem câu mẫu</button>`:''}
          <div id="real-en-${n}" ${hide(n)?'hidden':''} lang="en">${esc(start)}<button class="real-word" data-term="${n}" aria-expanded="false">${esc(t.word)}</button>${esc(end)}
          <div class="real-gloss" id="term-${n}" hidden>${esc(t.meaning)} <button class="btn btn-sm" data-say="${n}">Nghe từ</button></div></div>
          <details ${state.translate?'open':''}><summary>Dịch câu</summary>${esc(t.exampleVi)}</details>
        </div>
      </article>`;
    };
    panel.innerHTML=`<div class="real-wrap">
      <div class="real-pick">
        <div class="real-switch">${['Giao tiếp','Đọc tài liệu'].map((v,n)=>`<button data-kind="${n}" aria-pressed="${Number(reading)===n}">${v}</button>`).join('')}</div>
        <label>Band mục tiêu <select class="select" id="real-band">${units.filter(u=>u.reading===reading).map(u=>`<option value="${units.indexOf(u)}" ${unit===u?'selected':''}>${u.band} · ${esc(u.topic)}</option>`).join('')}</select></label>
      </div>
      <section class="card real-lesson">
        <div class="club-row"><span class="badge badge-blue">Mục tiêu ${band} · 6 từ và cụm từ</span>
        ${score?`<span class="badge badge-green">Cao nhất ${score.score}/7</span>`:''}</div>
        <h3>${esc(topic)}</h3>
        <p class="text-sm text-muted">${reading?'Đọc văn bản rồi trả lời câu hỏi về thông tin cần dùng.':'Nghe hội thoại hoặc chọn một vai để tập đáp lại.'} Chạm vào phần tô màu để tra nghĩa. Band dùng để chọn bài học.</p>
        <div class="real-actions">
          <button class="btn btn-sm btn-primary" id="real-play">Nghe toàn bài</button>
          <button class="btn btn-sm" id="real-stop">Dừng</button>
          ${reading?'':`<select class="select" id="real-role" aria-label="Chọn vai"><option value="both">Hiện cả hai vai</option><option value="0" ${blank==='0'?'selected':''}>Tôi nói vai A</option><option value="1" ${blank==='1'?'selected':''}>Tôi nói vai B</option></select>`}
          <button class="btn btn-sm" id="real-translate">${state.translate?'Ẩn bản dịch':'Dịch toàn bài'}</button>
          <button class="btn btn-sm" id="real-cards">Ôn 6 thẻ</button>
        </div>
        <div class="real-lines">${terms.map(showLine).join('')}</div>
        <section class="real-check" aria-live="polite"></section>
        <div class="club-row"><button class="btn btn-sm" id="real-prev" ${state.index<2?'disabled':''}>Bài dễ hơn</button>
        <button class="btn btn-sm" id="real-pair">${reading?'Giao tiếp':'Đọc tài liệu'} · ${band}</button>
        <button class="btn btn-sm" id="real-next" ${state.index>=units.length-2?'disabled':''}>Bài khó hơn</button></div>
      </section></div>`;
    panel.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>change(state.index-state.index%2+Number(b.dataset.kind)));
    $('#real-band').onchange=e=>change(Number(e.target.value));
    if(!reading)$('#real-role').onchange=e=>{speech.stop();state.role=e.target.value;draw();};
    on('#real-translate',()=>{state.translate=!state.translate;panel.querySelectorAll('.real-line details').forEach(d=>d.open=state.translate);$('#real-translate').textContent=state.translate?'Ẩn bản dịch':'Dịch toàn bài';});
    on('#real-play',()=>{
      const btn=$('#real-play');
      btn.textContent='Đang phát…';
      const stop=()=>{btn.textContent='Nghe toàn bài';panel.querySelectorAll('[data-hear]').forEach(b=>b.classList.remove('playing'));};
      speech.speakSequence(terms.map(t=>t.example),{rate:.86,onLineStart:n=>{panel.querySelectorAll('[data-hear]').forEach(b=>b.classList.toggle('playing',+b.dataset.hear===n));},onComplete:stop,onError:stop});
    });
    function stop(){speech.stop();$('#real-play').textContent='Nghe toàn bài';panel.querySelectorAll('[data-hear]').forEach(b=>b.classList.remove('playing'));}
    on('#real-stop',stop);
    panel.querySelectorAll('[data-hear]').forEach(b=>b.onclick=()=>{stop();speech.speak(terms[b.dataset.hear].example,null,.85);});
    panel.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>{stop();speech.speak(terms[b.dataset.say].word,null,.8);});
    panel.querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>{const g=$('#term-'+b.dataset.term);g.hidden=!g.hidden;b.setAttribute('aria-expanded',String(!g.hidden));});
    panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{b.hidden=true;$('#real-en-'+b.dataset.answer).hidden=false;});
    on('#real-prev',()=>change(state.index-2));on('#real-next',()=>change(state.index+2));
    on('#real-pair',()=>change(state.index+(reading?-1:1)));
    on('#real-cards',()=>app.navigate('club',{unitId:unit.id}));
    const box=$('.real-check');
    function paintQuestion(){
      const q=questions[state.step];
      if(!q){
        box.innerHTML=`<h4>Đúng ${state.score}/7 câu</h4><p>Điểm luyện tập của bài này không quy đổi thành band.</p><button class="btn" id="real-retry">Làm lại</button>`;
        on('#real-retry',()=>{state.step=state.score=0;state.answers=[];paintQuestion();});
        return;
      }
      const answered=state.answers?.[state.step];
      box.innerHTML=`<small>${state.step?'ĐIỀN TỪ':'HIỂU NỘI DUNG'} · ${state.step+1}/7</small><h4>${esc(q.prompt)}</h4>
        <div class="real-actions">${q.options.map((opt,n)=>`<button class="btn btn-sm" data-choice="${n}" ${answered!==undefined?'disabled':''}>${esc(opt)}</button>`).join('')}</div>
        ${answered===undefined?'':`<p><strong>${answered===q.correctIndex?'Chính xác!':'Đáp án đúng là '+esc(q.options[q.correctIndex])+'.'}</strong> ${esc(q.reason)}</p><button class="btn btn-primary" id="real-forward">${state.step===6?'Xem kết quả':'Câu tiếp theo'}</button>`}`;
      box.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
        if(state.answers[state.step]!==undefined)return;
        const value=Number(b.dataset.choice);
        state.answers[state.step]=value;
        if(value===q.correctIndex)state.score++;
        if(state.step===6){
          app.store.recordTestAttempt({testId:unit.id,testTitle:topic,mode:'practice',score:state.score,total:7,percentage:Math.round(state.score*100/7),scoreLabel:state.score+'/7',
            answers:questions.map((item,n)=>({questionId:unit.id+'-'+n,prompt:item.prompt,options:item.options,chosenIndex:state.answers[n],correctIndex:item.correctIndex,isCorrect:state.answers[n]===item.correctIndex,optionExplanations:item.options.map(()=>item.reason)}))});
        }
        paintQuestion();
      });
      on('#real-forward',()=>{state.step++;paintQuestion();});
    }
    paintQuestion();
  };
})();
