(() => {
  const app=window.LexiApp;
  let close=()=>{};
  const talks=[
    ['At the bakery','Mua bánh','Good morning. Could I have two bread rolls, please? We have plain rolls and cheese rolls. I would like one of each. Would you like a bag? No, thank you. I brought my own.','Chào buổi sáng. Cho tôi hai ổ bánh mì tròn nhé? Chúng tôi có bánh thường và bánh phô mai. Tôi muốn mỗi loại một chiếc. Bạn có cần túi không? Không, cảm ơn. Tôi mang túi theo rồi.'],
    ['Finding the library','Hỏi đường','Excuse me, is there a library near here? Yes, go straight past the supermarket. Turn left at the traffic lights. Is it next to the park? Yes, look for a building with a red door.','Xin lỗi, gần đây có thư viện không? Có, đi thẳng qua siêu thị. Rẽ trái ở đèn giao thông. Nó ở cạnh công viên à? Đúng rồi, hãy tìm tòa nhà có cửa màu đỏ.'],
    ['A change of plans','Đổi lịch hẹn','Are we still meeting at four? My class is running late. Could we meet half an hour later? That works for me. I will wait by the ticket office.','Mình vẫn gặp lúc bốn giờ chứ? Lớp mình tan muộn. Mình gặp trễ hơn nửa tiếng nhé? Mình thấy được đấy. Mình sẽ đợi bên quầy vé.'],
    ['A study partner','Học cùng bạn','I keep forgetting new words. How about learning them in pairs? We could take turns making up stories. Let us start with five expressions from the podcast. Tomorrow we can test each other.','Mình cứ quên từ mới. Hay là học theo cặp? Chúng mình có thể thay phiên nhau nghĩ ra câu chuyện. Hãy bắt đầu với năm cụm từ trong podcast. Ngày mai chúng mình kiểm tra nhau.'],
    ['The quiet carriage','Đi tàu','I booked a seat in the quiet carriage. The announcement asked passengers to silence their phones. When a call came in, I stepped outside. By the time I returned, the train was crossing a river.','Tôi đặt chỗ trên toa yên tĩnh. Thông báo yêu cầu hành khách tắt chuông điện thoại. Khi có cuộc gọi, tôi bước ra ngoài. Lúc tôi quay lại, tàu đang đi qua một con sông.']
  ];
  function render(root,params={}){
    close();
    const store=app.store, speech=app.speech, esc=app.components.quizEngine.escapeHtml;
    const playlists=talks.concat(app.bandSeries.map(u=>[u.topic,'Mục tiêu '+u.band,u.mixed[0].audioScript,'']));
    const units=[...(app.wordDecks||[]),...app.bandSeries,...app.realEnglish];
    let mode=params.mode||'cards',unit=Math.max(0,units.findIndex(u=>params.unitId?u.id===params.unitId:params.band&&u.band===params.band&&app.bandSeries.includes(u)));
    let list=units[unit].terms.slice(),pos=0,face=false,again=[],known=0;
    let track=0,line=0,rate=.9,playing=false,auto=false,show=true,draft='',result='',checked=false;
    let ctx,timer,gain,volume=.2;
    const $=s=>root.querySelector(s);
    const on=(s,fn,event='click')=>{const el=$(s);if(el)el.addEventListener(event,fn);};
    function quiet(){speech.stop();playing=false;}
    function musicOff(){clearInterval(timer);if(ctx)ctx.close();ctx=null;gain=null;}
    close=()=>{quiet();musicOff();};
    function music(){
      if(ctx){musicOff();$('#music').textContent='Bật nhạc';return;}
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio){app.ui.toast('Trình duyệt không hỗ trợ nhạc nền.');return;}
      ctx=new Audio(); ctx.resume();gain=ctx.createGain();gain.gain.value=volume;gain.connect(ctx.destination);
      let beat=0;
      const chords=[[48,55,59,64,67],[45,52,55,60,64],[41,48,52,57,60],[43,50,57,59,62]];
      function note(n,t,length,strength){
        const o=ctx.createOscillator(),g=ctx.createGain();
        o.frequency.value=440*2**((n-69)/12);
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(strength,t+.055);
        g.gain.exponentialRampToValueAtTime(.0001,t+length);
        o.connect(g);g.connect(gain);o.start(t);o.stop(t+length+.01);
      }
      function bar(){
        const t=ctx.currentTime+.03,c=chords[beat%4],step=.39;
        c.forEach((n,i)=>note(n,t+i*.045,3.7,.095));
        [2,4,3,1,3,2].forEach((j,i)=>note(c[j]+12,t+[0,1,2,4,5,7][i]*step,1.45,.095));
        beat++;
      }
      bar();timer=setInterval(bar,3120);$('#music').textContent='Tắt nhạc';
    }
    root.innerHTML=`<div class="club">
      <header class="club-head"><div><span class="club-kicker">STUDY ENGLISH / DAILY ENGLISH</span><h2>Góc học mỗi ngày</h2></div>
        <div class="club-music"><span aria-hidden="true">♫</span><button id="music" class="btn btn-sm">Bật nhạc</button><input type="range" min="0" max="0.6" step=".01" value=".2" aria-label="Âm lượng nhạc nền"></div>
      </header>
      <div class="club-modes">${[['cards','Flashcard'],['radio','Radio'],['write','Nghe chép']].map(([id,t])=>`<button data-mode="${id}">${t}</button>`).join('')}</div>
      <div id="workbench"></div>
      <div class="club-more"><strong>Thư viện nghe</strong>${[['songs','Bài hát'],['podcast','Podcast'],['radio','Bản tin'],['personal','MP3 / YouTube']].map(([id,t])=>`<button class="btn btn-sm" data-library="${id}">${t}</button>`).join('')}</div></div>`;
    on('#music',music);
    on('.club-music input',e=>{volume=Number(e.target.value);if(gain)gain.gain.value=volume;},'input');
    root.querySelectorAll('[data-library]').forEach(b=>b.onclick=()=>app.navigate('media',{tab:b.dataset.library}));
    root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{quiet();mode=b.dataset.mode;paint();});
    function reset(deck){quiet();list=deck.slice();pos=known=0;again=[];face=false;paint();}
    function cards(){
      const w=list[pos],difficult=store.getState().difficultVocab||{};
      const deck=unit==='due'?store.getDueSrsWords():unit==='star'?store.getAllVocab().filter(x=>difficult[x.id]):units[unit].terms;
      $('#workbench').innerHTML=`<div class="club-layout"><section class="card club-panel">
        <div class="club-row"><strong>${unit==='due'?'Đến hạn ôn':unit==='star'?'Từ khó':esc(units[unit].topic)}</strong><span>${pos} / ${list.length} thẻ</span></div>
        <progress max="${list.length||1}" value="${pos}"></progress>
        ${w?`<button id="flip" class="study-flip ${face?'back':''}">
          <small>${face?'NGHĨA TIẾNG VIỆT':'ENGLISH'} · ${esc(w.band||'Tự chọn')}</small>
          <strong>${esc(face?w.meaning:w.word)}</strong>
          <small>${!face&&w.ipa?.startsWith('/')?esc(w.ipa):''}</small><span>${esc(face?(w.exampleVi||w.word):(w.example||''))}</span>
          <small>Chạm để lật thẻ</small></button>
          <div class="club-row"><button class="btn btn-sm" id="say">Nghe từ</button><button class="btn btn-sm" id="sample">Nghe ví dụ</button><button class="btn btn-sm" id="star">${difficult[w.id]?'★ Đã lưu':'☆ Từ khó'}</button></div>
          <div class="club-ratings"><button class="btn" id="again">Cần ôn</button><button class="btn btn-primary" id="known">Đã nhớ</button></div>`:
          `<div class="study-flip"><strong>${list.length?'Đã xong lượt học':'Chưa có thẻ'}</strong><span>${list.length?'Đã nhớ '+known+' · Cần ôn '+again.length:'Chọn bộ khác hoặc đánh dấu sao cho từ khó.'}</span>
          ${again.length?'<button class="btn btn-primary" id="repeat">Ôn lại thẻ chưa nhớ</button>':''}${deck.length?'<button class="btn" id="restart">Học lại bộ này</button>':''}</div>`}
        </section><aside class="card club-panel"><h3>Bộ thẻ</h3>
        <div class="club-list">${[['due','Đến hạn ôn'],['star','Từ khó'],...units.map((u,i)=>[i,u.band+' · '+u.topic+' ('+u.terms.length+')'])].map(([key,title])=>`<button data-deck="${key}" aria-pressed="${key===unit}">${esc(title)}</button>`).join('')}</div>
        <button class="btn" id="shuffle">Trộn lại bộ thẻ</button></aside></div>`;
      root.querySelectorAll('[data-deck]').forEach(b=>b.onclick=()=>{
        const key=b.dataset.deck; unit=isNaN(+key)?key:+key;
        reset(unit==='due'?store.getDueSrsWords():unit==='star'?store.getAllVocab().filter(x=>difficult[x.id]):units[unit].terms);
      });
      on('#shuffle',()=>{const copy=deck.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}reset(copy);});
      on('#flip',()=>{face=!face;cards();$('#flip').focus({preventScroll:true});});
      on('#say',()=>speech.speak(w.word,null,.85));on('#sample',()=>speech.speak(w.example||w.word,null,.85));
      on('#star',()=>{store.toggleDifficultVocab(w.id);cards();});
      on('#repeat',()=>reset(again));on('#restart',()=>reset(deck));
      for(const id of ['again','known'])on('#'+id,()=>{
        quiet();store.reviewWord(w.id,id==='again'?'again':'good');
        if(id==='again')again.push(w);else known++;
        pos++;face=false;cards();
      });
    }
    const lines=()=>playlists[track][2].split(/(?<=[.!?])\s+/);
    function clearDraft(){draft=result='';checked=false;}
    function move(n){quiet();line=n;clearDraft();listen();}
    function play(one){
      quiet();const start=line;playing=true;$('#play').textContent='Dừng';
      speech.speakSequence(one?[lines()[line]]:lines().slice(start),{rate,
        onLineStart:n=>{line=start+n;$('#prev').disabled=line===0;$('#next').disabled=line===lines().length-1;root.querySelectorAll('[data-line]').forEach(b=>b.setAttribute('aria-current',String(+b.dataset.line===line)));$('#counter').textContent=(line+1)+' / '+lines().length;},
        onComplete:()=>{playing=false;if(!one&&auto&&track<playlists.length-1){track++;move(0);play(false);}else{if(!one)line=0;listen();}},
        onError:()=>{playing=false;listen();app.ui.toast('Không phát được giọng đọc. Kiểm tra giọng tiếng Anh trên thiết bị.');}
      });
    }
    function listen(){
      const [title,label,,vi]=playlists[track],text=lines(),write=mode==='write';
      $('#workbench').innerHTML=`<div class="club-layout"><section class="card club-panel">
        <div class="club-cover"><div class="record" aria-hidden="true"></div><div><small>${esc(label)}</small><h3>${esc(title)}</h3><span>Giọng đọc tổng hợp · Câu <b id="counter">${line+1} / ${text.length}</b></span></div></div>
        <div class="club-row"><button id="prev" class="btn btn-sm" ${line===0?'disabled':''}>Câu trước</button>
        <button id="play" class="btn btn-primary">${write?'Nghe câu':'Phát'}</button>
        <button id="next" class="btn btn-sm" ${line===text.length-1?'disabled':''}>Câu sau</button>
        <select class="select" id="rate" aria-label="Tốc độ đọc">${[.65,.8,.9,1,1.2].map(r=>`<option ${rate===r?'selected':''} value="${r}">${r}×</option>`).join('')}</select></div>
        ${write?`<label for="transcribe">Gõ câu bạn vừa nghe</label><textarea id="transcribe" lang="en" spellcheck="false" rows="4" class="input">${esc(draft)}</textarea>
        <div class="club-row"><button id="check" class="btn btn-primary">Kiểm tra</button><button id="reveal" class="btn">Xem câu gốc</button></div>
        <div aria-live="polite" class="club-answer">${esc(result)}${checked?'<p>'+esc(text[line])+'</p>':''}</div>`:
        `<div class="club-row"><label><input id="auto" type="checkbox" ${auto?'checked':''}> Phát liên tục</label><label><input id="show" type="checkbox" ${show?'checked':''}> Lời thoại</label></div>
        <div class="club-list" id="script" ${show?'':'hidden'}>${text.map((s,i)=>`<button data-line="${i}" aria-current="${i===line}">${esc(s)}</button>`).join('')}</div>
        ${vi?'<details><summary>Bản dịch tiếng Việt</summary><p>'+esc(vi)+'</p></details>':''}`}
        </section><aside class="card club-panel"><h3>Danh sách nghe</h3><div class="club-list">${playlists.map(([t,l],i)=>`<button data-track="${i}" aria-pressed="${track===i}"><small>${esc(l)}</small><br>${esc(t)}</button>`).join('')}</div></aside></div>`;
      on('#play',()=>{if(playing){quiet();listen();}else play(write);});
      on('#prev',()=>move(line-1));on('#next',()=>move(Math.min(line+1,text.length-1)));
      on('#rate',e=>{rate=Number(e.target.value);if(playing)play(write);},'change');
      on('#show',e=>{show=e.target.checked;$('#script').hidden=!show;},'change');
      on('#auto',e=>{auto=e.target.checked;},'change');
      on('#transcribe',e=>{draft=e.target.value;checked=false;result='';$('.club-answer').textContent='';},'input');
      const normal=s=>s.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
      on('#check',()=>{quiet();const ok=normal(draft)===normal(text[line]);checked=ok;result=ok?'Chính xác!':!draft.trim()?'Nhập câu trước khi kiểm tra.':'Chưa khớp. Hãy nghe lại hoặc xem câu gốc.';listen();});
      on('#reveal',()=>{quiet();checked=true;result='Câu gốc';listen();});
      root.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{track=Number(b.dataset.track);move(0);});
      root.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>{move(Number(b.dataset.line));play(true);});
    }
    function paint(){
      root.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
      if(mode==='cards')cards();else listen();
    }
    paint();
  }
  app.views.club={render,cleanup(){close();close=()=>{};}};
})();
