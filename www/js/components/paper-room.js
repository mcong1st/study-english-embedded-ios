// Timed papers use separate section clocks and keep answers local to this browser.
(() => {
  const app=window.LexiApp;
  const names=['Đề 01 · City life','Đề 02 · Learning & nature','Đề 03 · Research & society','Đề 01 · At work'];
  const topics=['Ký túc xá, giao thông đô thị và trí nhớ','Thư viện, quy hoạch chống ngập và mùa hoa','Nghiên cứu thực địa, ngân hàng hạt giống và giao tiếp nhóm','Văn phòng, tuyển dụng, giao hàng và dịch vụ khách hàng'];
  const goals=['4.0 – 5.0','5.5 – 6.5','7.0 – 8.0+'];
  const parts=['Listening','Reading','Writing','Speaking'];
  const guidance=['Ưu tiên ghi đúng tên, số và từ khóa. Dành thời gian kiểm tra chính tả sau mỗi phần.','Đối chiếu cách diễn đạt lại trong câu hỏi với văn bản, chú ý các đáp án gây nhiễu.','Tập trung vào hàm ý và thái độ của tác giả. Kiểm tra lại giới hạn từ và chứng cứ cho mỗi đáp án.'];
  const escape=s=>app.components.quizEngine.escapeHtml(String(s??''));
  const count=s=>s.trim().split(/\s+/).filter(Boolean).length;
  const time=s=>Math.floor(s/60).toString().padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  const key=i=>'lp-paper-v1-'+i;
  const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
  function save(k,v){
    try{localStorage.setItem(k,JSON.stringify(v));return true}
    catch{const m=document.querySelector('#fp-save');if(m)m.textContent='Không thể lưu. Giữ trang này mở.';return false}
  }
  const clean=v=>String(v??'').toLowerCase().trim().replace(/\s+/g,' ');
  const correct=(q,v)=>q.key.some(x=>clean(x)===clean(v));
  const format=(q,v)=>v===undefined||v===''?'Bỏ trống':q.options?q.options[Number(v)]:v;
  let cleanup=()=>{};
  function mount(root,initial,showExercises){
    cleanup();
    const sets=app.fullPapers();
    let toeic=initial==='toeic',filter='all',target=1,index,data,state,timer,playing=null,chain;
    const $=s=>root.querySelector(s);
    const on=(sel,fn)=>{const b=$(sel);if(b)b.onclick=fn};
    const all=(sel,fn)=>root.querySelectorAll(sel).forEach(fn);
    const paint=html=>{root.innerHTML='<div class="fp">'+html+'</div>';window.scrollTo({top:0,behavior:'instant'})};
    const heading=()=> (toeic?'TOEIC L&R':'IELTS Academic')+' · '+names[index];
    const stopSound=()=>{app.speech.stop();clearTimeout(chain);playing=null};
    const stop=()=>{clearInterval(timer);stopSound()};
    cleanup=stop;
    const persist=()=>save(key(index),state);
    function hub(){
      stop();
      const ids=toeic?[3]:[0,1,2].filter(n=>filter==='all'||filter===n);
      paint(`
        <section class="fp-mast">
          <div><div class="fp-eyebrow">STUDY ENGLISH &nbsp; / &nbsp; PHÒNG THI</div>
            <h2>Thi thử theo mục tiêu</h2>
            <p>Chọn kỳ thi, mức điểm và mã đề. Mỗi kỹ năng có đồng hồ riêng.</p></div>
          <button class="btn" id="fp-exercises">Kho đề bổ trợ &amp; Theo Band</button>
        </section>
        <div class="fp-bar fp-type">
          <div class="fp-switch" aria-label="Kỳ thi">
            <button aria-pressed="${!toeic}" data-exam="ielts">IELTS Academic</button>
            <button aria-pressed="${toeic}" data-exam="toeic">TOEIC L&amp;R</button>
          </div>
          <a target="_blank" rel="noopener" href="${toeic?'https://www.ets.org/toeic/about/listening-reading.html':'https://ielts.org/take-a-test/test-types/ielts-academic-test'}">Cấu trúc chính thức</a>
        </div>
        <div class="fp-bar fp-goals"><strong>${toeic?'Điểm mục tiêu':'Band mục tiêu'}</strong>
          ${(toeic?['450+','650+','850+']:['Tất cả',...goals]).map((g,i)=>`<button type="button" data-goal="${toeic?i:i-1}" aria-pressed="${toeic?i===target:i-1===(filter==='all'?-1:filter)}">${g}</button>`).join('')}
        </div>
        <p class="text-sm text-muted">${toeic?['Ưu tiên câu hỏi phản hồi và hoàn thành câu.','Chú ý ý định của người nói và cách liên kết thông tin giữa các văn bản.','Kiểm tra ngụ ý, các tài liệu liên quan và phân bổ thời gian cho nhóm câu cuối.'][target]+' Cùng một đề 200 câu cho ba mục tiêu.': 'Mỗi nhóm có một mã đề riêng. Nếu mới bắt đầu, chọn đề 01. Band chỉ là gợi ý chọn bài.'}</p>
        <div class="fp-list">${ids.map(i=>{
          const draft=read(key(i)),last=read(key(i)+'-last');
          return `<article class="card fp-card"><div class="fp-bar"><span class="badge badge-blue">${toeic?['450+','650+','850+'][target]+' điểm':'Band '+goals[i]}</span>
             <span class="text-sm text-muted">${draft?'Đang làm · '+parts[draft.step]:last?'Đã nộp':'Chưa làm'}</span></div>
            <h3>${names[i]}</h3><p>${topics[i]}</p>
            <div class="fp-stats">${(toeic?[['Listening','100 câu · 45 phút'],['Reading','100 câu · 75 phút']]:[['Listening','40 câu · 30 phút'],['Reading','40 câu · 60 phút'],['Writing','2 bài · 60 phút'],['Speaking','3 phần · 12 phút']]).map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
            <div class="fp-actions"><button class="btn btn-primary" data-enter="${i}">${draft?'Tiếp tục làm bài':'Xem đề & bắt đầu'}</button>
            ${last?`<button class="btn" data-report="${i}">Xem kết quả gần nhất</button>`:''}</div>
            </article>`
        }).join('')}</div>
        <p class="text-sm text-muted">Đề mô phỏng do Study English biên soạn, dùng giọng đọc của trình duyệt. Kết quả chỉ tính số câu đúng. ${toeic?'Ảnh Part 1 được tạo để minh họa tình huống.':'Writing và Speaking có hướng dẫn tự đánh giá.'}</p>
        <div class="fp-bar"><a href="${toeic?'https://www.ets.org/pdfs/toeic/toeic-listening-reading-test-examinee-handbook.pdf':'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test'}" target="_blank" rel="noopener">Xem mẫu chính thức của ${toeic?'ETS':'IELTS'}</a><button class="btn" id="fp-words">Luyện nghe từ theo band</button></div>`);
      all('[data-exam]',b=>b.onclick=()=>{toeic=b.dataset.exam==='toeic';filter='all';hub()});
      all('[data-goal]',b=>b.onclick=()=>{if(toeic)target=+b.dataset.goal;else filter=+b.dataset.goal<0?'all':+b.dataset.goal;hub()});
      all('[data-enter]',b=>b.onclick=()=>{select(+b.dataset.enter);state=read(key(index));if(state){if(toeic)target=state.target;draw()}else intro()});
      all('[data-report]',b=>b.onclick=()=>{select(+b.dataset.report);report(read(key(index)+'-last'))});
      on('#fp-exercises',showExercises);
      on('#fp-words',()=>app.navigate('skills',{tab:'listening'}));
    }
    function select(i){
      index=i;toeic=i===3;data=sets[i];
      for(const k of ['l','r']){
        let num=toeic&&k==='r'?101:1;
        data[k].forEach(pg=>{pg.start=num;pg.items.forEach(q=>{q.num=num++;q.id=k+q.num})});
      }
    }
    function intro(){
      const sizes=toeic?['6 ảnh · 25 phản hồi · 39 hội thoại · 30 bài nói','30 hoàn thành câu · 16 điền đoạn văn · 54 đọc hiểu']:['4 phần × 10 câu · Phát mỗi phần một lần','3 bài đọc · 13 + 13 + 14 câu · '+count(data.r.map(g=>g.text).join(' '))+' từ','Task 1 mô tả bảng ≥ 150 từ · Task 2 nghị luận ≥ 250 từ','Phỏng vấn · Trình bày chủ đề · Thảo luận'];
      paint(`<div class="card fp-intro"><span class="badge badge-blue">${toeic?['450+','650+','850+'][target]:'Band '+goals[index]}</span>
        <h2>${heading()}</h2><p>${toeic?topics[index]:guidance[index]}</p>
        ${sizes.map((s,j)=>`<div class="fp-row"><b>${parts[j]} · ${(toeic?[45,75]:[30,60,60,12])[j]} phút</b><p>${s}</p></div>`).join('')}
        <p>Thử loa trước khi bắt đầu. Bấm phát để nghe lần lượt các đoạn trong phần Listening. Nộp xong một kỹ năng, bạn sẽ chuyển sang kỹ năng tiếp theo và không thể sửa phần đã nộp.</p>
        <p>Đáp án tự lưu trên trình duyệt này. Khi rời trang, thời gian của kỹ năng hiện tại vẫn chạy. Đồng hồ của kỹ năng tiếp theo bắt đầu khi bạn mở phần đó.</p>
        <div class="fp-actions"><button class="btn" id="fp-home">Danh sách đề</button><button class="btn" id="fp-test">Thử loa</button><button class="btn btn-primary" id="fp-begin">Bắt đầu Listening</button></div>
        <p id="fp-warn" role="status"></p></div>`);
      on('#fp-home',hub);on('#fp-test',()=>app.speech.speak('This is a sound check. Can you hear the instructions clearly?',toeic?'en-US':'en-GB'));
      on('#fp-begin',()=>{
        if(!app.speech.isSupported()){$('#fp-warn').textContent='Thiết bị thiếu giọng đọc. Hãy mở bằng trình duyệt hỗ trợ đọc tiếng Anh.';return}
        state={step:0,page:0,answers:{},heard:[],written:['',''],target:toeic?target:index};
        startSection();
      });
    }
    const pages=()=>state.step===0?data.l:data.r;
    const sectionQuestions=()=>pages().flatMap(p=>p.items);
    const answered=q=>clean(state.answers[q.id])!=='';
    function startSection(){
      stop();
      state.page=0;
      state.deadline=Date.now()+(toeic?[45,75]:[30,60,60,12])[state.step]*60000;
      persist();draw();
    }
    const seconds=()=>Math.max(0,Math.ceil((state.deadline-Date.now())/1000));
    function submit(){
      stop();state.step++;state.page=0;state.deadline=null;
      if(state.step===(toeic?2:4)){
        const result={...state,date:Date.now()};
        if(save(key(index)+'-last',result))try{localStorage.removeItem(key(index))}catch{}
        report(result);
      } else {persist();draw()}
    }
    function draw(){
      clearInterval(timer);
      if(!state.deadline){
        paint(`<div class="card fp-intro"><span class="badge badge-green">Đã nộp ${parts[state.step-1]}</span><h2>${heading()}</h2>
        <h3>Tiếp theo · ${parts[state.step]}</h3><p>${state.step===1?'Đọc toàn bộ tài liệu và trả lời các câu hỏi trong '+(toeic?'75':'60')+' phút.':state.step===2?'Hoàn thành cả hai bài trong 60 phút. Task 2 có trọng số gấp đôi Task 1.':'Hãy nói thành tiếng. Đồng hồ tự chuyển qua các phần. Không thu âm hay chấm giọng nói.'}</p>
        <div class="fp-actions"><button class="btn" id="fp-home">Lưu và thoát</button><button class="btn btn-primary" id="fp-begin">Bắt đầu ${parts[state.step]}</button></div></div>`);
        on('#fp-home',hub);on('#fp-begin',startSection);return;
      }
      if(!seconds()){submit();return}
      const skill=parts[state.step];
      paint(`<div class="fp-clock"><div><strong>${skill}</strong><small> · ${names[index].split(' · ')[0]}</small></div>
        <b id="fp-timer">${time(seconds())}</b><button class="btn btn-sm" id="fp-exit">Lưu và thoát</button></div>
        <div class="fp-bar"><span id="fp-progress"></span><small id="fp-save">Tự lưu trên máy</small></div>
        <div id="fp-work"></div>
        <div class="fp-bar fp-end"><button class="btn" id="fp-prev">Trang trước</button><button class="btn" id="fp-next">Trang tiếp</button><button class="btn btn-primary" id="fp-submit">Nộp ${skill}</button></div>
        <div id="fp-confirm"></div>`);
      on('#fp-exit',()=>{persist();hub()});
      on('#fp-submit',()=>{
        const missing=state.step<2?sectionQuestions().filter(q=>!answered(q)).length:0;
        $('#fp-confirm').innerHTML=`<div class="fp-confirm" role="alert"><p>${missing?'Còn '+missing+' câu trống. ':''}Nộp ${skill} và khóa câu trả lời?</p><div class="fp-actions"><button class="btn" id="fp-stay">Làm tiếp</button><button class="btn btn-primary" id="fp-send">Xác nhận nộp</button></div></div>`;
        on('#fp-stay',()=>$('#fp-confirm').innerHTML='');on('#fp-send',submit);
        $('#fp-stay').focus();
      });
      if(state.step<2)page();
      else{
        $('#fp-prev').remove();$('#fp-next').remove();
        if(state.step===2)writing();else speaking();
      }
      timer=setInterval(()=>{
        if(!seconds()){submit();return}
        $('#fp-timer').textContent=time(seconds());
        if(state.step===3)speaking();
      },500);
    }

    function progress(){
      const allQ=sectionQuestions(),n=allQ.filter(answered).length;
      $('#fp-progress').textContent='Đã trả lời '+n+' / '+allQ.length;
      all('[data-page]',b=>b.classList.toggle('done',pages()[+b.dataset.page].items.every(answered)));
    }
    function go(p){
      if(p<0||p>=pages().length)return;
      state.page=p;persist();page();$('#fp-confirm').innerHTML='';
      window.scrollTo({top:0,behavior:'instant'});
    }
    function visual(grid){
      if(!grid)return '';
      const [title,...cells]=grid;
      return '<div lang="en" class="fp-table card"><table><caption>'+escape(title)+'</caption>'+
        cells.map((val,i)=>i%2?'':'<tr><th>'+escape(val)+'</th><td>'+escape(cells[i+1])+'</td></tr>').join('')+'</table></div>';
    }
    function page(){
      const list=pages(),p=state.page,pg=list[p],listen=state.step===0;
      const label=toeic?'Part':listen?'Part':'Passage';
      const range=g=>g.start+(g.items.length>1?'–'+(g.start+g.items.length-1):'');
      const nav=toeic?
        `<label class="fp-select">Nhóm câu <select class="select" id="fp-jump">${list.map((g,j)=>`<option value="${j}" ${j===p?'selected':''}>Part ${g.part} · ${range(g)} ${g.items.every(answered)?'✓':''}</option>`).join('')}</select></label>`:
        list.map((g,j)=>`<button class="btn btn-sm" aria-pressed="${j===p}" data-page="${j}">${label} ${g.part} · ${range(g)}</button>`).join('');
      const body=pg.items.map((q,j)=>{
        const value=state.answers[q.id],opts=q.options;
        const type=q.match?'Which paragraph contains the following information? Write the correct letter A–H.':opts?
          opts[2]==='NOT GIVEN'?(opts[0]==='YES'?'Do the following statements agree with the views of the writer?':'Do the following statements agree with the information in the text?'):
          pg.blind?q.prompt:'Choose one answer.':
          listen?'Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.':'Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.';
        return `<fieldset class="fp-question"><legend><b>${q.num}</b> ${pg.blind?'':escape(q.prompt)}</legend>
          ${(j===0||!opts&&!pg.items[j-1].match&&pg.items[j-1].options||q.match||opts?.[2]==='NOT GIVEN'||pg.items[j-1]?.options?.[2]==='NOT GIVEN')?`<small>${type}</small>`:''}
          ${opts?`<div class="${pg.blind?'fp-letters':''}">${opts.map((o,k)=>`<label><input type="radio" name="${q.id}" value="${k}" ${value===String(k)?'checked':''}><strong>${String.fromCharCode(65+k)}</strong>${pg.blind?'':escape(o)}</label>`).join('')}</div>`:
          `<input aria-label="Answer ${q.num}" class="input" autocomplete="off" spellcheck="false" name="${q.id}" value="${escape(value)}" placeholder="${q.match?'A–H':'Answer'}">`}
          </fieldset>`;
      }).join('');
      $('#fp-work').innerHTML=`<div class="fp-pages">${nav}</div>
        <div class="fp-bar"><h3>${label} ${pg.part} · ${pg.title}</h3>${listen?'<button class="btn btn-primary" id="fp-play"></button>':''}</div>
        <div class="fp-layout ${listen&&!pg.photo&&!pg.grid?'fp-single':''}">
          ${visual(pg.grid)}
          ${pg.text?`<article class="card fp-text" lang="en">${escape(pg.text)}</article>`:''}
          ${pg.photo?`<div class="fp-photo" role="img" aria-label="Photograph ${pg.photo}" style="background-position:${(pg.photo-1)%2*100}% ${Math.floor((pg.photo-1)/2)*50}%"></div>`:''}
          <div class="card fp-answer" lang="en">${body}</div>
        </div>`;
      const prev=$('#fp-prev'),next=$('#fp-next');
      prev.disabled=p===0;next.disabled=p===list.length-1;
      prev.textContent=toeic?'Nhóm trước':label+' trước';next.textContent=toeic?'Nhóm tiếp':label+' tiếp';
      prev.onclick=()=>go(p-1);next.onclick=()=>go(p+1);
      if($('#fp-jump'))$('#fp-jump').onchange=e=>go(+e.target.value);
      all('[data-page]',b=>b.onclick=()=>go(+b.dataset.page));
      $('#fp-work').oninput=e=>{
        if(!e.target.name||!seconds())return;
        state.answers[e.target.name]=e.target.value;
        persist();progress();$('#fp-confirm').innerHTML='';
        if(toeic)$('#fp-jump').selectedOptions[0].textContent='Part '+pg.part+' · '+range(pg)+(pg.items.every(answered)?' ✓':'');
      };
      if(listen)audioButton();
      progress();
    }
    function audioButton(){
      const b=$('#fp-play');
      if(!b)return;
      const n=pages().findIndex((_,j)=>!state.heard.includes(j));
      b.disabled=playing!==null||n<0;
      b.textContent=playing!==null?'Đang phát · câu '+pages()[playing].start:n<0?'Đã phát hết':'Phát từ câu '+pages()[n].start;
      b.onclick=()=>play(n);
    }
    function play(n){
      if(state.step!==0||n<0||n>=data.l.length||!seconds())return;
      playing=n;
      if(n!==state.page)go(n);else audioButton();
      const pg=data.l[n];
      const voices=new Map(),segments=[];
      const script=pg.audio+(toeic&&pg.part>2?'\n'+pg.items.map(q=>'Number '+q.num+'. '+q.prompt).join(' '):'');
      for(let line of script.split(/\n+/)){
        const who=/^([A-Za-z ]{1,18}):\s*/.exec(line);
        if(who&&!voices.has(who[1]))voices.set(who[1],voices.size);
        const pitch=who?[1.06,.88,1.16][voices.get(who[1])%3]:1;
        const text=line.replace(/^[A-Za-z ]{1,18}:\s*/,'').replace(/\(([A-D])\)/g,' $1. ').replace(/\.\.+/g,'.');
        for(let sentence of text.split(/(?<=[.!?])\s+(?=[A-Z0-9])/)){
          for(const part of sentence.match(/.{1,180}(?:\s+|$)|\S+/g)||[])if(part.trim())segments.push({text:part.trim(),pitch});
        }
      }
      app.speech.speakDialogue(segments,{rate:.94,pauseMs:280,lang:toeic?'en-US':'en-GB',
        onError(){playing=null;audioButton();if($('#fp-play'))$('#fp-play').textContent='Lỗi phát âm · Thử lại'},
        onComplete(){
          state.heard.push(n);persist();
          if(n+1===data.l.length){playing=null;audioButton();return}
          if($('#fp-play'))$('#fp-play').textContent='Sắp phát câu '+data.l[n+1].start;
          chain=setTimeout(()=>play(n+1),toeic?(pg.part<=2?5400:21000):32000);
        }
      });
    }
    function writing(){
      const [table,essay]=data.tasks;
      $('#fp-work').innerHTML=`<div lang="en" class="card fp-intro"><h3>Writing Task 1</h3>
        <p>Summarise the information in the table by selecting and reporting the main features. Make comparisons where relevant. Write at least 150 words. Allow about 20 minutes.</p>
        <div class="fp-table"><table><caption>${table[0]}</caption>${[1,5,9,13,17].map((i,j)=>'<tr>'+table.slice(i,i+4).map((v,k)=>j&&k?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')}</table></div>
        <textarea spellcheck="false" aria-label="Writing Task 1" rows="10" class="input" data-write="0">${escape(state.written[0])}</textarea>
        <h3>Writing Task 2</h3><p><strong>${essay}</strong></p>
        <p>Give reasons for your answer and include relevant examples from your own knowledge or experience. Write at least 250 words. Allow about 40 minutes.</p>
        <textarea spellcheck="false" aria-label="Writing Task 2" rows="14" class="input" data-write="1">${escape(state.written[1])}</textarea></div>`;
      function wc(){$('#fp-progress').textContent='Task 1 · '+count(state.written[0])+'/150 từ   ·   Task 2 · '+count(state.written[1])+'/250 từ'}
      all('[data-write]',t=>t.oninput=()=>{if(seconds()){state.written[+t.dataset.write]=t.value;wc();persist()}});
      wc();
    }
    function speaking(){
      const [, ,cue,bullets,intro,discussion]=data.tasks;
      const left=seconds();
      const n=left>480?0:left>420?1:left>300?2:3;
      const info=['Part 1 · Interview','Part 2 · Preparation','Part 2 · Long turn','Part 3 · Discussion'];
      $('#fp-progress').textContent=info[n]+' · '+time(left-[480,420,300,0][n]);
      const work=$('#fp-work');
      if(work.dataset.phase===String(n))return;
      app.speech.stop();work.dataset.phase=n;
      const lines=(n===0?intro:n===3?discussion:bullets).split('|');
      work.innerHTML=`<div class="card fp-intro"><h3 lang="en">${n===1||n===2?cue:info[n]}</h3>
        <p>${['Trả lời lần lượt về chủ đề quen thuộc.','Bạn có một phút để chuẩn bị. Có thể ghi chú trên giấy.','Hãy nói liên tục từ một đến hai phút.','Hãy nêu quan điểm, giải thích và đưa ví dụ.'][n]}</p>
        ${lines.map((line,i)=>`<div class="fp-bar fp-row"><span lang="en">${escape(line)}</span>${n===0||n===3?`<button class="btn btn-sm" data-say="${i}">Nghe câu hỏi</button>`:''}</div>`).join('')}
        <small>Đồng hồ tự chuyển phần · Tự luyện nói, không thu âm.</small></div>`;
      all('[data-say]',b=>b.onclick=()=>app.speech.speak(lines[+b.dataset.say],'en-GB',.95));
    }

    function report(result){
      stop();
      const scores=['l','r'].map((k,j)=>{
        const qs=data[k].flatMap(g=>g.items);
        const total=qs.filter(q=>correct(q,result.answers[q.id])).length;
        return `<div><b>${parts[j]}</b><strong>${total} / ${qs.length}</strong></div>`;
      });
      const review=['l','r'].map((k,j)=>`<h3>${parts[j]}</h3>`+data[k].map(pg=>{
        const total=pg.items.filter(q=>correct(q,result.answers[q.id])).length;
        return `<details class="fp-detail"><summary>${pg.title} · Câu ${pg.start} · ${total}/${pg.items.length} đúng</summary>
          ${pg.photo?`<div class="fp-photo" style="background-position:${(pg.photo-1)%2*100}% ${Math.floor((pg.photo-1)/2)*50}%"></div>`:''}
          ${visual(pg.grid)}
          ${pg.text||pg.audio?`<details><summary>${pg.audio?'Lời thoại':'Văn bản'}</summary><div class="fp-text">${escape(pg.text||pg.audio)}</div></details>`:''}
          ${pg.items.map(q=>{
            const value=result.answers[q.id],ok=correct(q,value);
            return `<div class="fp-row"><b>${q.num}. ${escape(q.prompt)}</b>
              <p class="${ok?'text-success':'text-error'}">${ok?'Đúng':'Chưa đúng'} · ${escape(format(q,value))}</p>
              ${!ok?`<p>Đáp án · ${escape(q.options?format(q,q.key[0]):q.key.join(' / '))}</p>`:''}
              <small>${escape(q.explain||'')}</small></div>`
          }).join('')}</details>`;
      }).join('')).join('');
      paint(`<div class="card fp-intro"><div class="fp-bar"><h2>${heading()}</h2><button class="btn" id="fp-home">Danh sách đề</button></div>
        <span>${new Date(result.date).toLocaleString('vi-VN')} · ${toeic?['450+','650+','850+'][result.target]:'Band mục tiêu '+goals[index]}</span>
        <div class="fp-stats">${scores.join('')}</div>
        <p>Số câu đúng trên đề tự soạn. Không quy đổi sang điểm thi chính thức.</p>
        ${toeic?'':`<details class="fp-detail"><summary>Writing · ${result.written.map(s=>count(s)+' từ').join(' / ')}</summary>
          <p>Kiểm tra mức độ đáp ứng đề, cách tổ chức ý, vốn từ và độ chính xác ngữ pháp. Task 1 cần có tổng quan. Task 2 cần lập trường và dẫn chứng.</p>
          ${result.written.map((s,i)=>`<h4>Task ${i+1} · ${count(s)} / ${i?250:150} từ</h4><p class="fp-copy">${escape(s||'Chưa viết')}</p>`).join('')}</details>
        <details class="fp-detail"><summary>Speaking · Tự đánh giá</summary><p>${data.tasks[2]}</p><p>Nhìn lại độ trôi chảy và mạch lạc, độ linh hoạt của vốn từ, ngữ pháp và mức độ dễ hiểu khi phát âm. Ghi lại một ý còn ngập ngừng để tập nói lại.</p></details>`}
        ${review}</div>`);
      on('#fp-home',hub);
    }
    hub();
  }
  app.paperRoom={mount,cleanup:()=>cleanup()};
})();
