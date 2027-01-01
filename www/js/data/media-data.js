window.LexiApp = window.LexiApp || {};

// Bilingual English-Vietnamese Media Immersion Bank:
// - 6 original educational learning songs (100% copyright-safe, Web Audio API Lo-Fi chords + Lyrics Gap-Fill)
// - 5 English Radio bulletins (with 3 MCQ comprehension questions each)
// - 5 two-host conversational Podcasts (Alex & Maya, with pitch differentiation + Key Expressions + 3 MCQs each)
(function () {
  window.LexiApp.MEDIA_DATA = {
    songs: [
      {
        id: 'song-1',
        stageId: 1,
        band: '2.5',
        title: 'Morning Routine Melody',
        style: 'Lo-fi Acoustic · Hiện tại đơn & Mạo từ',
        grammarFocus: 'Present Simple, a/an/the, There is/are',
        chords: [[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]],
        lines: [
          { en: 'I wake up early and open the door.', vi: 'Tôi thức dậy sớm và mở cánh cửa.', gapWord: 'open', grammarNote: 'Hiện tại đơn diễn tả thói quen lặp lại mỗi ngày.' },
          { en: 'There is a quiet desk waiting on the floor.', vi: 'Có một chiếc bàn yên tĩnh đang chờ trên sàn.', gapWord: 'quiet', grammarNote: '"There is" đi với danh từ số ít "a quiet desk".' },
          { en: 'I wait for an hour until the sky turns blue.', vi: 'Tôi chờ một tiếng cho tới khi bầu trời xanh lại.', gapWord: 'hour', grammarNote: 'Dùng "an hour" vì chữ "h" bị câm (/ˈaʊər/).' },
          { en: 'I write down a habit that always stays true.', vi: 'Tôi viết xuống một thói quen luôn đúng.', gapWord: '', grammarNote: 'Trạng từ tần suất "always" đứng trước động từ thường "stays".' },
          { en: 'Every mistake gives a lesson to keep.', vi: 'Mỗi lỗi sai trao cho ta một bài học để ghi nhớ.', gapWord: 'lesson', grammarNote: '"Every + danh từ số ít" chia động từ số ít "gives".' },
          { en: 'I review my notes right before I sleep.', vi: 'Tôi ôn lại ghi chú ngay trước khi đi ngủ.', gapWord: '', grammarNote: 'Mệnh đề thời gian hiện tại đơn.' },
          { en: 'Small steps daily build confidence strong.', vi: 'Những bước nhỏ mỗi ngày xây sự tự tin vững vàng.', gapWord: '', grammarNote: 'Chủ ngữ số nhiều "Small steps" đi với động từ nguyên thể "build".' },
          { en: 'Sing out the rhythm and carry on.', vi: 'Hãy hát lên nhịp điệu ấy và tiếp tục bước.', gapWord: 'rhythm', grammarNote: 'Phrasal verb "carry on" = tiếp tục.' }
        ],
        highlights: [
          { phrase: 'wake up early', ipa: '/weɪk ʌp ˈɜː.li/', meaning: 'thức dậy sớm', note: 'Phrasal verb cơ bản cho Speaking Part 1.' },
          { phrase: 'for an hour', ipa: '/fɔːr ən ˈaʊər/', meaning: 'trong một tiếng', note: 'Âm "h" câm → bắt buộc dùng "an".' },
          { phrase: 'review my notes', ipa: '/rɪˈvjuː maɪ nəʊts/', meaning: 'ôn lại ghi chú', note: 'Collocation học tập rất tự nhiên.' },
          { phrase: 'carry on', ipa: '/ˈkær.i ɒn/', meaning: 'tiếp tục làm gì', note: 'Đồng nghĩa: keep going / continue.' }
        ]
      },
      {
        id: 'song-2',
        stageId: 2,
        band: '4.5',
        title: 'Since Last September',
        style: 'Warm Indie Pop · HTHT vs QKĐ',
        grammarFocus: 'Present Perfect (for/since), Past Simple, used to',
        chords: [[293.66, 349.23, 440.0], [233.08, 293.66, 349.23], [261.63, 329.63, 392.0], [220.0, 261.63, 329.63]],
        lines: [
          { en: 'I started this road three summers ago.', vi: 'Tôi bắt đầu con đường này ba mùa hè trước.', gapWord: 'started', grammarNote: 'Có mốc "ago" → bắt buộc chia Quá khứ đơn.' },
          { en: 'I used to hesitate when speaking slow.', vi: 'Trước đây tôi từng ngập ngừng khi nói chậm.', gapWord: 'used', grammarNote: '"used to + V" chỉ thói quen cũ nay đã thay đổi.' },
          { en: 'I have practiced daily since last September.', vi: 'Tôi đã luyện mỗi ngày từ tháng Chín năm ngoái.', gapWord: 'since', grammarNote: '"since" đi với mốc thời gian bắt đầu (last September).' },
          { en: 'Every new phrase is a gift I remember.', vi: 'Mỗi cụm từ mới là món quà tôi ghi nhớ.', gapWord: '', grammarNote: 'Mệnh đề quan hệ lược bỏ "that".' },
          { en: 'For many long months I have followed the plan.', vi: 'Suốt nhiều tháng dài tôi đã theo đúng kế hoạch.', gapWord: 'followed', grammarNote: '"for + khoảng thời gian" đi với HTHT.' },
          { en: 'I am getting used to saying I can.', vi: 'Tôi đang dần quen với việc tự nhủ mình làm được.', gapWord: 'saying', grammarNote: '"get used to + V-ing" (to là giới từ!).' },
          { en: 'We do not have to rush to cross the line.', vi: 'Ta không cần phải vội vàng để cán đích.', gapWord: '', grammarNote: '"do not have to" = không cần thiết (khác mustn\'t).' },
          { en: 'Steady consistency beats wasting time.', vi: 'Sự đều đặn bền bỉ đánh bại việc lãng phí thời gian.', gapWord: 'consistency', grammarNote: 'Danh từ không đếm được "consistency" làm chủ ngữ số ít.' }
        ],
        highlights: [
          { phrase: 'used to hesitate', ipa: '/juːst tə ˈhez.ɪ.teɪt/', meaning: 'từng ngập ngừng', note: 'Phát âm "used to" là /ˈjuːst.tə/.' },
          { phrase: 'since last September', ipa: '/sɪns lɑːst sepˈtem.bər/', meaning: 'từ tháng 9 năm ngoái', note: 'Mốc thời điểm → dùng since.' },
          { phrase: 'getting used to', ipa: '/ˈɡet.ɪŋ juːst tə/', meaning: 'dần quen với', note: 'Theo sau là danh từ hoặc V-ing.' },
          { phrase: 'do not have to', ipa: '/duː nɒt hæf tə/', meaning: 'không bắt buộc phải', note: 'Đừng nhầm với "mustn\'t" (cấm).' }
        ]
      },
      {
        id: 'song-3',
        stageId: 3,
        band: '6.0',
        title: 'If Only We Had Known',
        style: 'Soft Piano Ballad · Điều kiện & Wish',
        grammarFocus: 'Conditionals 2/3, Wish, Despite vs Although',
        chords: [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [261.63, 329.63, 392.0], [196.0, 246.94, 293.66]],
        lines: [
          { en: 'If I had listened closer to the sound.', vi: 'Giá như tôi đã lắng nghe kỹ hơn âm thanh ấy.', gapWord: 'listened', grammarNote: 'Điều kiện loại 3: If + had + V3/ed.' },
          { en: 'I would have caught the meaning that I found.', vi: 'Tôi hẳn đã bắt được ý nghĩa tôi đang tìm.', gapWord: 'caught', grammarNote: 'Vế chính loại 3: would have + V3 (catch → caught).' },
          { en: 'Despite the noise, we chose to stay and try.', vi: 'Mặc cho ồn ào, ta chọn ở lại và cố gắng.', gapWord: 'Despite', grammarNote: '"Despite" đi trực tiếp cụm danh từ, KHÔNG có "of".' },
          { en: 'Although the climb felt steep, we reached the sky.', vi: 'Dù con dốc có cao, ta vẫn chạm tới bầu trời.', gapWord: '', grammarNote: 'Đã có "Although" thì không thêm "but".' },
          { en: 'If time were ours, we would rewind the day.', vi: 'Nếu thời gian thuộc về ta, ta sẽ quay ngược ngày cũ.', gapWord: 'were', grammarNote: 'Điều kiện loại 2 trang trọng dùng "were" cho mọi ngôi.' },
          { en: 'Yet every fault prepares a wiser way.', vi: 'Nhưng mỗi lỗi lầm mở ra một lối đi khôn ngoan hơn.', gapWord: '', grammarNote: 'Liên từ "Yet" = nhưng/dẫu vậy.' },
          { en: 'The lessons learned are woven deep inside.', vi: 'Những bài học đã học được dệt sâu bên trong.', gapWord: 'woven', grammarNote: 'Bị động Hiện tại đơn + rút gọn mệnh đề ("learned").' },
          { en: 'They turn our doubts into a steady guide.', vi: 'Chúng biến hoài nghi thành kim chỉ nam vững vàng.', gapWord: '', grammarNote: '"turn A into B" = chuyển hóa A thành B.' }
        ],
        highlights: [
          { phrase: 'If I had listened', ipa: '/ɪf aɪ həd ˈlɪs.ənd/', meaning: 'Giá như tôi đã nghe', note: 'Điều kiện loại 3 tiếc nuối quá khứ.' },
          { phrase: 'despite the noise', ipa: '/dɪˈspaɪt ðə nɔɪz/', meaning: 'bất chấp tiếng ồn', note: 'Không bao giờ thêm "of" sau despite.' },
          { phrase: 'turn doubts into', ipa: '/tɜːn daʊts ˈɪn.tuː/', meaning: 'biến nghi ngờ thành', note: 'Cấu trúc hay cho Speaking Part 2.' },
          { phrase: 'rewind the day', ipa: '/ˌriːˈwaɪnd ðə deɪ/', meaning: 'quay ngược thời gian', note: 'Hình ảnh ẩn dụ tự nhiên.' }
        ]
      },
      {
        id: 'song-4',
        stageId: 4,
        band: '7.5',
        title: 'Not Only Do We Rise',
        style: 'Ambient Electronic · Đảo ngữ & C1',
        grammarFocus: 'Negative Inversion, Participle Clauses, C1 Verbs',
        chords: [[246.94, 293.66, 369.99], [196.0, 246.94, 293.66], [293.66, 369.99, 440.0], [220.0, 277.18, 329.63]],
        lines: [
          { en: 'Not only do we listen, we reflect with care.', vi: 'Không chỉ lắng nghe, chúng ta còn ngẫm nghĩ cẩn trọng.', gapWord: 'do', grammarNote: 'Đảo ngữ bắt buộc: "Not only + do + S + V".' },
          { en: 'Seldom does clarity arrive from thin air.', vi: 'Hiếm khi sự rõ ràng tự nhiên rơi từ trên trời xuống.', gapWord: 'does', grammarNote: 'Đảo ngữ với "Seldom" đầu câu.' },
          { en: 'Having reviewed the errors left behind,', vi: 'Sau khi đã xem lại những lỗi sai để lại,', gapWord: 'Having', grammarNote: 'Phân từ hoàn thành nhấn mạnh hành động xảy ra trước.' },
          { en: 'We foster sharper habits in the mind.', vi: 'Ta nuôi dưỡng những thói quen sắc bén hơn trong tâm trí.', gapWord: 'foster', grammarNote: 'Động từ C1 "foster" = nuôi dưỡng/thúc đẩy.' },
          { en: 'What hinders progress is the fear to fail.', vi: 'Điều cản trở tiến bộ chính là nỗi sợ thất bại.', gapWord: 'What', grammarNote: 'Câu chẻ Pseudo-cleft nhấn mạnh chủ đề.' },
          { en: 'While steady practice helps our aims prevail.', vi: 'Trong khi luyện đều giúp mục tiêu của ta chiến thắng.', gapWord: '', grammarNote: 'Động từ C1 "prevail" = chiến thắng, chiếm ưu thế.' },
          { en: 'Only by staying humble can we grow.', vi: 'Chỉ bằng cách khiêm tốn ta mới trưởng thành.', gapWord: 'can', grammarNote: 'Đảo ngữ ở mệnh đề chính sau "Only by + V-ing".' },
          { en: 'And turn each setback into what we know.', vi: 'Và biến mỗi trở ngại thành tri thức ta nắm giữ.', gapWord: '', grammarNote: 'Mệnh đề danh từ làm tân ngữ.' }
        ],
        highlights: [
          { phrase: 'foster sharper habits', ipa: '/ˈfɒs.tər ˈʃɑː.pər ˈhæb.ɪts/', meaning: 'nuôi dưỡng thói quen sắc bén', note: 'Thay cho "make better habits".' },
          { phrase: 'hinders progress', ipa: '/ˈhɪn.dəz ˈprəʊ.ɡres/', meaning: 'cản trở tiến bộ', note: 'Collocation chuẩn Writing Task 2.' },
          { phrase: 'from thin air', ipa: '/frəm θɪn eər/', meaning: 'từ hư không/tự nhiên có', note: 'Idiom tự nhiên Band 7.5+.' },
          { phrase: 'only by staying humble', ipa: '/ˈəʊn.li baɪ ˈsteɪ.ɪŋ ˈhʌm.bəl/', meaning: 'chỉ bằng cách khiêm tốn', note: 'Nhớ đảo modal "can we grow".' }
        ]
      },
      {
        id: 'song-5',
        stageId: 5,
        band: '8.0+',
        title: 'Albeit Quiet, We Endure',
        style: 'Cinematic Chill · Nhượng bộ C2 & Subjunctive',
        grammarFocus: 'Albeit, Much as, Subjunctive, C2 Lexis',
        chords: [[174.61, 220.0, 261.63], [196.0, 246.94, 293.66], [220.0, 261.63, 329.63], [261.63, 329.63, 392.0]],
        lines: [
          { en: 'Much as the summit hides behind the cloud,', vi: 'Dù đỉnh núi có ẩn mình sau tầng mây,', gapWord: 'Much', grammarNote: '"Much as + S + V" = nhượng bộ trang trọng C2.' },
          { en: 'Our steady craft stays quiet, albeit proud.', vi: 'Kỹ năng bền bỉ vẫn thầm lặng, dù đầy tự hào.', gapWord: 'albeit', grammarNote: '"albeit" chỉ đi với tính từ/cụm ngắn, KHÔNG + S+V.' },
          { en: 'Brief trends are ephemeral, fading out of sight.', vi: 'Xu hướng ngắn ngủi thật phù du, tan biến khỏi tầm mắt.', gapWord: 'ephemeral', grammarNote: 'Tính từ C2 "ephemeral" = chóng tàn, nhất thời.' },
          { en: 'Yet lucid reasoning retains its lasting light.', vi: 'Nhưng lập luận sáng rõ giữ mãi ánh sáng bền lâu.', gapWord: '', grammarNote: '"lucid reasoning" = lập luận rành mạch.' },
          { en: 'It is imperative that every word be true.', vi: 'Điều cấp thiết là mỗi lời nói đều chuẩn xác.', gapWord: 'be', grammarNote: 'Thức giả định (Subjunctive): dùng nguyên thể "be" (không "is").' },
          { en: 'Let nuance guide the argument right through.', vi: 'Hãy để sắc thái tinh tế dẫn dắt cả lập luận.', gapWord: 'nuance', grammarNote: 'Danh từ C2 "nuance" = sắc thái tinh tế.' },
          { en: 'Technology may complement the voice we earn.', vi: 'Công nghệ có thể bổ trợ cho tiếng nói ta rèn luyện.', gapWord: 'complement', grammarNote: '"complement" (E) = bổ trợ ≠ "compliment" (I) = khen.' },
          { en: 'While bold humility ensures we always learn.', vi: 'Còn sự khiêm tốn bản lĩnh đảm bảo ta luôn học hỏi.', gapWord: '', grammarNote: 'Nghịch hợp tinh tế (bold humility).' }
        ],
        highlights: [
          { phrase: 'albeit proud', ipa: '/ɔːlˈbiː.ɪt praʊd/', meaning: 'dù rằng tự hào', note: 'Albeit + Adj (không thêm S+V).' },
          { phrase: 'imperative that ... be', ipa: '/ɪmˈper.ə.tɪv/', meaning: 'cấp thiết rằng phải', note: 'Subjunctive chuẩn Band 8.5.' },
          { phrase: 'lucid reasoning', ipa: '/ˈluː.sɪd ˈriː.zən.ɪŋ/', meaning: 'lập luận sáng tỏ', note: 'Cặp từ vàng cho Task 2.' },
          { phrase: 'complement the voice', ipa: '/ˈkɒm.plɪ.ment/', meaning: 'bổ trợ cho giọng nói', note: 'Không nhầm với "compliment".' }
        ]
      },
      {
        id: 'song-6',
        stageId: 4,
        band: '7.0',
        title: 'Rhythm of Idioms',
        style: 'Smooth Lo-fi Beat · Thành ngữ IELTS Speaking',
        grammarFocus: 'Natural Idioms & Discourse Markers',
        chords: [[261.63, 311.13, 392.0], [233.08, 293.66, 349.23], [196.0, 233.08, 293.66], [207.65, 261.63, 311.13]],
        lines: [
          { en: 'Rome was not built in just a single day.', vi: 'Thành Rome đâu thể xây xong chỉ trong một ngày.', gapWord: 'single', grammarNote: 'Thành ngữ: thành tựu lớn cần thời gian tích lũy.' },
          { en: 'Slow down and learn the ropes along the way.', vi: 'Chậm lại và nắm vững cách làm trên hành trình.', gapWord: 'ropes', grammarNote: '"learn the ropes" = nắm vững quy trình/cách làm cơ bản.' },
          { en: 'At first the rules may feel a little tough.', vi: 'Ban đầu quy tắc có thể hơi khó nhằn.', gapWord: '', grammarNote: 'Hedging nhẹ nhàng bằng "may feel".' },
          { en: 'Go the extra mile when simple is not enough.', vi: 'Hãy nỗ lực thêm một bước khi mức cơ bản chưa đủ.', gapWord: 'mile', grammarNote: '"go the extra mile" = nỗ lực vượt kỳ vọng.' },
          { en: 'Do not throw in the towel after one low score.', vi: 'Đừng vội bỏ cuộc sau một lần điểm thấp.', gapWord: 'towel', grammarNote: '"throw in the towel" = bỏ cuộc/đầu hàng.' },
          { en: 'Just keep the ball rolling right out the door.', vi: 'Chỉ cần giữ đà tiến triển tiếp tục lăn đi.', gapWord: '', grammarNote: '"keep the ball rolling" = giữ vững đà công việc.' },
          { en: 'Before you know it, fluency feels bright.', vi: 'Chẳng mấy chốc, sự trôi chảy sẽ sáng rõ.', gapWord: '', grammarNote: '"before you know it" = chẳng mấy chốc (rất tự nhiên ở Speaking).' },
          { en: 'Every small milestone puts the goal in sight.', vi: 'Mỗi cột mốc nhỏ đưa mục tiêu vào trong tầm mắt.', gapWord: 'milestone', grammarNote: 'Danh từ "milestone" = cột mốc quan trọng.' }
        ],
        highlights: [
          { phrase: 'learn the ropes', ipa: '/lɜːn ðə rəʊps/', meaning: 'nắm vững cách làm', note: 'Dùng rất hay khi nói về công việc/kỹ năng mới.' },
          { phrase: 'go the extra mile', ipa: '/ɡəʊ ði ˈek.strə maɪl/', meaning: 'nỗ lực thêm hơn mức yêu cầu', note: 'Idiom điểm cao Speaking Part 2–3.' },
          { phrase: 'throw in the towel', ipa: '/θrəʊ ɪn ðə taʊəl/', meaning: 'bỏ cuộc', note: 'Tránh dùng trong Writing trang trọng; dùng trong Speaking!' },
          { phrase: 'keep the ball rolling', ipa: '/kiːp ðə bɔːl ˈrəʊ.lɪŋ/', meaning: 'giữ đà tiếp diễn', note: 'Rất tự nhiên khi kể về thói quen học.' }
        ]
      }
    ],

    radio: [
      {
        id: 'rad-1', stageId: 1, band: '3.5',
        channel: 'LexiFM 8.0 · Morning Bulletin',
        title: 'Bản tin Thời tiết & Giao thông Buổi sáng',
        duration: '01:05',
        lines: [
          { speaker: 'Anchor', en: 'Good morning, listeners. It is seven thirty on Tuesday, and this is your LexiFM morning update.', vi: 'Chào buổi sáng quý thính giả. Bây giờ là 7 giờ 30 sáng thứ Ba trên bản tin LexiFM.' },
          { speaker: 'Anchor', en: 'Today will stay dry and cool in the morning, with light rain expected after four p.m.', vi: 'Hôm nay buổi sáng khô ráo và mát mẻ, dự kiến mưa nhẹ sau 4 giờ chiều.', vocabNote: 'dry (khô ráo), light rain (mưa nhẹ).' },
          { speaker: 'Anchor', en: 'On the roads, heavy traffic is building near the Central Bridge because of road repairs.', vi: 'Trên đường, giao thông đang đông dần gần Cầu Trung tâm do sửa đường.' },
          { speaker: 'Anchor', en: 'The underground train line is running smoothly every six minutes, so commuters should leave cars at home.', vi: 'Tuyến tàu điện ngầm chạy êm 6 phút một chuyến, nên người đi làm nên để xe ở nhà.' },
          { speaker: 'Anchor', en: 'Finally, Central Library opens half an hour earlier than usual today, at eight a.m. sharp.', vi: 'Cuối cùng, Thư viện Trung tâm hôm nay mở sớm hơn thường lệ nửa tiếng, đúng 8 giờ sáng.' }
        ],
        questions: [
          {
            id: 'rad1-q1', category: 'listening', topic: 'Radio · Dự báo thời tiết',
            prompt: 'When is light rain expected to start?',
            options: ['At 7:30 a.m.', 'At noon', 'After 4:00 p.m.', 'On Wednesday morning'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: 7:30 là giờ phát sóng bản tin.',
              'Sai: Không nhắc buổi trưa.',
              'Đúng: Bản tin nói rõ "with light rain expected after four p.m.".',
              'Sai: Đang nói dự báo cho hôm nay (Tuesday).'
            ],
            ruleSummary: 'Phân biệt giờ hiện tại của bản tin vs giờ dự báo sự kiện.',
            ieltsTip: 'Luôn nghe động từ báo thì tương lai ("expected", "due to").'
          },
          {
            id: 'rad1-q2', category: 'listening', topic: 'Radio · Nguyên nhân kẹt xe',
            prompt: 'Why is traffic heavy near the Central Bridge?',
            options: ['A marathon event', 'Road repairs', 'Heavy snow', 'A bus strike'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nhắc giải chạy.',
              'Đúng: "...because of road repairs."',
              'Sai: Trời mát khô, không có tuyết.',
              'Sai: Không nhắc đình công.'
            ],
            ruleSummary: 'because of + cụm danh từ chỉ nguyên nhân trực tiếp.',
            ieltsTip: 'Trong Radio & Listening, "because of" thường đứng ngay trước đáp án.'
          },
          {
            id: 'rad1-q3', category: 'listening', topic: 'Radio · Giờ mở cửa đặc biệt',
            prompt: 'What time does Central Library open today?',
            options: ['8:00 a.m.', '8:30 a.m.', '9:00 a.m.', '7:30 a.m.'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: "opens half an hour earlier than usual today, at eight a.m. sharp."',
              'Sai: 8:30 là giờ thường lệ ("usual"), không phải hôm nay.',
              'Sai: Không nhắc 9 giờ.',
              'Sai: 7:30 là giờ phát sóng bản tin.'
            ],
            ruleSummary: 'at eight a.m. sharp = đúng 8 giờ sáng.',
            ieltsTip: 'Từ "sharp" nhấn mạnh giờ chính xác.'
          }
        ]
      },
      {
        id: 'rad-2', stageId: 2, band: '5.0',
        channel: 'LexiFM 8.0 · Education Desk',
        title: 'Bản tin Giáo dục: Vì sao học ngắn mỗi ngày hiệu quả hơn?',
        duration: '01:15',
        lines: [
          { speaker: 'Reporter', en: 'A new university survey followed two hundred adult learners over twelve weeks.', vi: 'Một khảo sát đại học mới đã theo dõi 200 người học trưởng thành suốt 12 tuần.' },
          { speaker: 'Reporter', en: 'Group A studied three hours every Sunday, while Group B studied just twenty-five minutes a day.', vi: 'Nhóm A học 3 tiếng mỗi Chủ nhật, còn nhóm B chỉ học 25 phút mỗi ngày.' },
          { speaker: 'Reporter', en: 'By the end of the trial, Group B remembered nearly forty percent more vocabulary than Group A.', vi: 'Đến cuối đợt thử nghiệm, nhóm B nhớ nhiều hơn nhóm A gần 40% từ vựng.', vocabNote: 'nearly forty percent more = gần 40% nhiều hơn.' },
          { speaker: 'Reporter', en: 'Researchers say sleep plays a key role because the brain strengthens new words overnight.', vi: 'Các nhà nghiên cứu cho biết giấc ngủ đóng vai trò then chốt vì não củng cố từ mới qua đêm.' },
          { speaker: 'Reporter', en: 'Their simple advice for listeners: protect a small daily slot rather than chasing exhausting weekend marathons.', vi: 'Lời khuyên đơn giản cho thính giả: giữ một khung giờ nhỏ mỗi ngày thay vì học dồn kiệt sức cuối tuần.' }
        ],
        questions: [
          {
            id: 'rad2-q1', category: 'listening', topic: 'Radio · So sánh nhóm học',
            prompt: 'How did Group B study during the twelve-week survey?',
            options: ['Three hours every Sunday', 'Twenty-five minutes a day', 'One hour on Mondays only', 'Five hours every weekend'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Đó là lịch học của Nhóm A.',
              'Đúng: "Group B studied just twenty-five minutes a day."',
              'Sai: Không nhắc chỉ thứ Hai.',
              'Sai: Không có con số 5 tiếng.'
            ],
            ruleSummary: 'Chú ý cặp đối lập "while" giữa hai nhóm nghiên cứu.',
            ieltsTip: 'Ghi nhanh "A = 3h Sun | B = 25m/day" khi nghe so sánh.'
          },
          {
            id: 'rad2-q2', category: 'listening', topic: 'Radio · Kết quả số liệu',
            prompt: 'How much more vocabulary did Group B retain?',
            options: ['About 12%', 'About 25%', 'Nearly 40%', 'Exactly 80%'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: 12 là số tuần khảo sát.',
              'Sai: 25 là số phút học mỗi ngày.',
              'Đúng: "remembered nearly forty percent more vocabulary".',
              'Sai: Không nhắc 80%.'
            ],
            ruleSummary: 'Paraphrase: "retain" = "remembered".',
            ieltsTip: 'Bẫy lặp số (12 weeks, 25 minutes, 40%) rất hay xuất hiện trong IELTS Listening.'
          },
          {
            id: 'rad2-q3', category: 'listening', topic: 'Radio · Vai trò giấc ngủ',
            prompt: 'Why did researchers highlight sleep?',
            options: ['It replaces all grammar study', 'The brain strengthens new words overnight', 'People speak faster when tired', 'Morning coffee stops memory'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không thay thế hoàn toàn ngữ pháp.',
              'Đúng: "because the brain strengthens new words overnight."',
              'Sai: Trái thực tế.',
              'Sai: Không nhắc cà phê.'
            ],
            ruleSummary: 'play a key role = đóng vai trò then chốt.',
            ieltsTip: 'Cụm "play a key/pivotal role" dùng được ở cả 4 kỹ năng IELTS.'
          }
        ]
      },
      {
        id: 'rad-3', stageId: 3, band: '6.5',
        channel: 'LexiFM 8.0 · Green Cities Report',
        title: 'Chuyển dịch Xanh: Xe buýt điện & Làn xe đạp được bảo vệ',
        duration: '01:25',
        lines: [
          { speaker: 'Correspondent', en: 'Three coastal cities have launched protected cycling networks alongside fully electric bus fleets.', vi: 'Ba thành phố ven biển vừa ra mắt mạng lưới làn xe đạp có rào chắn cùng đội xe buýt điện hoàn toàn.' },
          { speaker: 'Correspondent', en: 'Despite initial complaints from some shopkeepers about lost parking spaces, foot traffic actually rose by eighteen percent.', vi: 'Bất chấp phàn nàn ban đầu của vài chủ cửa hàng về mất chỗ đỗ xe, lượng khách đi bộ thực tế tăng 18%.', vocabNote: 'foot traffic = lượng khách đi bộ qua lại.' },
          { speaker: 'Correspondent', en: 'Air quality sensors also recorded a twenty-two percent drop in fine dust near primary schools.', vi: 'Cảm biến không khí cũng ghi nhận bụi mịn giảm 22% gần các trường tiểu học.' },
          { speaker: 'Correspondent', en: 'Transport officials now emphasise that safety barriers—not painted lines—determine whether families feel confident riding.', vi: 'Giới chức giao thông nay nhấn mạnh rào chắn an toàn — chứ không phải vạch sơn — mới quyết định các gia đình có yên tâm đạp xe.' }
        ],
        questions: [
          {
            id: 'rad3-q1', category: 'listening', topic: 'Radio · Nghịch lý thương mại',
            prompt: 'What actually happened to shop foot traffic after parking spaces were removed?',
            options: ['It dropped sharply', 'It rose by 18%', 'It stayed at zero', 'All shops closed'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Đó chỉ là nỗi lo ban đầu của chủ cửa hàng.',
              'Đúng: "foot traffic actually rose by eighteen percent."',
              'Sai: Không có số 0.',
              'Sai: Không đóng cửa.'
            ],
            ruleSummary: 'Chú ý cặp "Despite complaints..., actually rose...".',
            ieltsTip: '"actually" thường đứng ngay trước kết quả bất ngờ/đúng.'
          },
          {
            id: 'rad3-q2', category: 'listening', topic: 'Radio · Chỉ số môi trường',
            prompt: 'Where was the 22% drop in fine dust recorded?',
            options: ['Inside airports', 'Near primary schools', 'At industrial ports', 'Inside shopping malls'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nhắc sân bay.',
              'Đúng: "...near primary schools."',
              'Sai: Không nhắc cảng công nghiệp.',
              'Sai: Không nhắc trung tâm thương mại.'
            ],
            ruleSummary: 'fine dust = bụi mịn (PM2.5).',
            ieltsTip: 'Ghi nhớ từ vựng môi trường chuẩn IELTS Writing Task 2.'
          },
          {
            id: 'rad3-q3', category: 'listening', topic: 'Radio · Yếu tố quyết định',
            prompt: 'What encourages families to feel confident cycling?',
            options: ['Painted lines alone', 'Physical safety barriers', 'Higher bike prices', 'Wider car lanes'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Bị phủ định rõ ("not painted lines").',
              'Đúng: "safety barriers—not painted lines—determine whether families feel confident riding."',
              'Sai: Ngược nghĩa.',
              'Sai: Không nhắc làn xe hơi.'
            ],
            ruleSummary: 'Cấu trúc "X — not Y — determines..." nhấn mạnh X là đáp án.',
            ieltsTip: 'Nghe phần nằm ngoài dấu phủ định "not".'
          }
        ]
      },
      {
        id: 'rad-4', stageId: 4, band: '7.5',
        channel: 'LexiFM 8.0 · Health & Tech Hour',
        title: 'Giờ Sức khỏe & Công nghệ: Khoa học của "Nghỉ ngắn 5 phút"',
        duration: '01:30',
        lines: [
          { speaker: 'Host', en: 'Many professionals assume pushing through exhaustion yields higher output. Yet recent workplace trials indicate the opposite.', vi: 'Nhiều người đi làm cho rằng ráng làm xuyên qua cơn mệt sẽ ra nhiều kết quả hơn. Nhưng thử nghiệm gần đây chỉ ra điều ngược lại.' },
          { speaker: 'Host', en: 'Employees who stepped away from screens for five minutes each hour maintained accuracy significantly longer than nonstop workers.', vi: 'Nhân viên rời màn hình 5 phút mỗi giờ giữ độ chính xác lâu hơn đáng kể so với người làm liên tục.' },
          { speaker: 'Host', en: 'Crucially, however, scrolling mobile feeds failed to replenish attention; simple stretching and natural daylight worked best.', vi: 'Tuy nhiên quan trọng là lướt điện thoại không phục hồi sự chú ý; vươn vai đơn giản và ánh sáng tự nhiên hiệu quả nhất.', vocabNote: 'replenish attention = nạp lại năng lượng tập trung.' },
          { speaker: 'Host', en: 'As one researcher summed it up, sustainable focus depends not on endless willpower, but on rhythmic recovery.', vi: 'Như một nhà nghiên cứu tổng kết, tập trung bền vững không dựa vào ý chí vô hạn mà dựa vào hồi phục theo nhịp.' }
        ],
        questions: [
          {
            id: 'rad4-q1', category: 'listening', topic: 'Radio · Kết quả thử nghiệm',
            prompt: 'How did hourly five-minute breaks affect employees?',
            options: ['They reduced accuracy', 'They sustained accuracy longer', 'They caused insomnia', 'They doubled overtime'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Ngược nghĩa.',
              'Đúng: "...maintained accuracy significantly longer than nonstop workers."',
              'Sai: Không nhắc mất ngủ.',
              'Sai: Không nhắc làm thêm giờ.'
            ],
            ruleSummary: 'maintain = sustain (duy trì bền vững).',
            ieltsTip: 'Paraphrase học thuật quen thuộc trong Listening Section 4.'
          },
          {
            id: 'rad4-q2', category: 'listening', topic: 'Radio · Cách nghỉ KHÔNG hiệu quả',
            prompt: 'Which break habit FAILED to restore focus?',
            options: ['Simple stretching', 'Natural daylight', 'Scrolling mobile feeds', 'Stepping away from screens'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Vươn vai là cách hiệu quả nhất.',
              'Sai: Ánh sáng tự nhiên giúp phục hồi tốt.',
              'Đúng: "scrolling mobile feeds failed to replenish attention".',
              'Sai: Rời màn hình là hành động được khuyến khích.'
            ],
            ruleSummary: 'failed to + V = đã không thể làm được.',
            ieltsTip: 'Nhận diện các động từ phủ định ẩn: fail to, struggle to, rarely.'
          },
          {
            id: 'rad4-q3', category: 'listening', topic: 'Radio · Thông điệp kết',
            prompt: 'What does sustainable focus rely on according to the researcher?',
            options: ['Endless willpower', 'Rhythmic recovery', 'Skipping lunch', 'Multitasking constantly'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Bị phủ định ("not on endless willpower").',
              'Đúng: "but on rhythmic recovery."',
              'Sai: Không nhắc bỏ bữa trưa.',
              'Sai: Không nhắc đa nhiệm.'
            ],
            ruleSummary: 'not on X, but on Y → đáp án luôn nằm ở Y.',
            ieltsTip: 'Cấu trúc "depends not on X, but on Y" rất hay cho câu kết Writing Task 2!'
          }
        ]
      },
      {
        id: 'rad-5', stageId: 5, band: '8.0+',
        channel: 'LexiFM 8.0 · World Economy',
        title: 'Phân tích Kinh tế Thế giới: Nhu cầu phát sinh & Tăng trưởng Xanh',
        duration: '01:35',
        lines: [
          { speaker: 'Analyst', en: 'Governments frequently equate highway expansion with economic vitality. Yet empirical studies warn that extra lanes often induce additional driving.', vi: 'Chính phủ thường đồng nhất mở rộng cao tốc với sức sống kinh tế. Nhưng nghiên cứu thực nghiệm cảnh báo làn đường mới thường kích thích lái xe thêm.' },
          { speaker: 'Analyst', en: 'Within half a decade, congestion tends to revert to its prior peak—rendering enormous outlays disappointingly ephemeral.', vi: 'Chỉ trong nửa thập kỷ, kẹt xe thường quay về đỉnh cũ — khiến khoản chi khổng lồ trở nên ngắn ngủi đáng thất vọng.', vocabNote: 'half a decade = 5 năm; ephemeral = ngắn ngủi.' },
          { speaker: 'Analyst', en: 'Progressive cities instead deploy congestion pricing alongside high-capacity rail, decoupling urban prosperity from carbon output.', vi: 'Các thành phố tiến bộ thay vào đó áp dụng phí giờ cao điểm song song đường sắt sức chứa lớn, tách rời thịnh vượng khỏi khí thải.' },
          { speaker: 'Analyst', en: 'Political resistance remains real, albeit gradually receding once residents experience cleaner air and faster commutes.', vi: 'Sự phản kháng chính trị vẫn có thật, dù dần lắng xuống khi người dân trải nghiệm không khí sạch hơn và đi lại nhanh hơn.' }
        ],
        questions: [
          {
            id: 'rad5-q1', category: 'listening', topic: 'Radio C2 · Khoảng thời gian',
            prompt: 'What does "within half a decade" mean?',
            options: ['Within five months', 'Within five years', 'Within fifty years', 'Within two years'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: decade = 10 năm, không phải tháng.',
              'Đúng: half a decade = 5 năm.',
              'Sai: 50 năm = half a century.',
              'Sai: Sai phép tính.'
            ],
            ruleSummary: 'decade = 10 years | half a decade = 5 years | century = 100 years.',
            ieltsTip: 'Paraphrase thời gian là mẹo cực phổ biến trong Listening Band 8+.'
          },
          {
            id: 'rad5-q2', category: 'listening', topic: 'Radio C2 · Giải pháp thay thế',
            prompt: 'What policy pair helps separate prosperity from carbon emissions?',
            options: ['Free parking and wider highways', 'Congestion pricing and high-capacity rail', 'Removing all traffic lights', 'Cutting public bus lines'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Tăng kẹt xe và khí thải.',
              'Đúng: "deploy congestion pricing alongside high-capacity rail, decoupling urban prosperity from carbon output."',
              'Sai: Vô lý và không nhắc đến.',
              'Sai: Ngược nghĩa.'
            ],
            ruleSummary: 'decouple A from B = tách rời A khỏi B.',
            ieltsTip: 'Ghi nhớ từ C2 "decouple" cho chủ đề Môi trường & Kinh tế.'
          },
          {
            id: 'rad5-q3', category: 'listening', topic: 'Radio C2 · Thái độ công chúng',
            prompt: 'How does political resistance change after residents notice cleaner air?',
            options: ['It doubles instantly', 'It gradually recedes', 'It turns permanent', 'It disappears in one hour'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Ngược nghĩa.',
              'Đúng: "...albeit gradually receding once residents experience cleaner air and faster commutes."',
              'Sai: Không vĩnh viễn.',
              'Sai: Không biến mất trong 1 giờ.'
            ],
            ruleSummary: 'recede = withdraw / diminish gradually (lắng xuống, giảm dần).',
            ieltsTip: 'Bẫy từ cực đoan ("disappears in one hour") luôn sai ở bài suy luận C2.'
          }
        ]
      }
    ],

    podcasts: [
      {
        id: 'pod-1', stageId: 1, band: '3.5', episodeNum: 1,
        title: 'Ep 1: Starting English From Zero Without Burnout',
        summary: 'Hai host Alex và Maya trò chuyện cách bắt đầu lại tiếng Anh từ mất gốc một cách nhẹ nhàng, bền vững.',
        lines: [
          { time: '00:00', speaker: 'Alex', pitch: 0.92, en: 'Hey everyone, welcome back! Today we are talking about restarting English from zero.', vi: 'Chào mọi người! Hôm nay chúng ta bàn về việc bắt đầu lại tiếng Anh từ mất gốc.' },
          { time: '00:08', speaker: 'Maya', pitch: 1.12, en: 'Oh, I remember feeling totally lost at first. Every grammar chart looked scary!', vi: 'Ôi mình nhớ cảm giác hoàn toàn lạc lối ban đầu. Bảng ngữ pháp nào nhìn cũng đáng sợ!' },
          { time: '00:16', speaker: 'Alex', pitch: 0.92, en: 'So what changed for you, Maya?', vi: 'Vậy điều gì đã thay đổi với bạn vậy Maya?' },
          { time: '00:21', speaker: 'Maya', pitch: 1.12, en: 'I stopped trying to study three hours a day. Instead, I set a small daily target of ten words and one short lesson.', vi: 'Mình ngừng cố học 3 tiếng mỗi ngày. Thay vào đó mình đặt mục tiêu nhỏ: 10 từ và 1 bài ngắn.', note: 'set a small daily target = đặt mục tiêu nhỏ hằng ngày.' },
          { time: '00:32', speaker: 'Alex', pitch: 0.92, en: 'And whenever you made a mistake, you did not panic—you just wrote down why it happened.', vi: 'Và mỗi khi làm sai, bạn không hoảng — bạn chỉ ghi lại tại sao bị sai.' },
          { time: '00:41', speaker: 'Maya', pitch: 1.12, en: 'Exactly! That simple habit turned mistakes into my fastest teacher.', vi: 'Đúng rồi! Thói quen đơn giản đó biến lỗi sai thành người thầy nhanh nhất của mình.' }
        ],
        keyExpressions: [
          { expr: 'feel totally lost', ipa: '/fiːl ˈtəʊ.təl.i lɒst/', meaning: 'cảm thấy hoàn toàn lạc lối/bối rối', example: 'I felt totally lost during my first listening drill.' },
          { expr: 'set a small daily target', ipa: '/set ə smɔːl ˈdeɪ.li ˈtɑː.ɡɪt/', meaning: 'đặt mục tiêu nhỏ hằng ngày', example: 'Set a small daily target so you never skip a day.' },
          { expr: 'burnout', ipa: '/ˈbɜːn.aʊt/', meaning: 'sự kiệt sức vì quá tải', example: 'Unrealistic schedules quickly cause burnout.' },
          { expr: 'turn X into Y', ipa: '/tɜːn ... ˈɪn.tuː/', meaning: 'biến X thành Y', example: 'Turn mistakes into your fastest teacher.' }
        ],
        questions: [
          {
            id: 'pod1-q1', category: 'listening', topic: 'Podcast · Trải nghiệm ban đầu',
            prompt: 'How did Maya feel when she first started learning English?',
            options: ['Overconfident', 'Totally lost and scared of grammar charts', 'Bored because it was too easy', 'Ready for Band 8.5'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Ngược nghĩa hoàn toàn.',
              'Đúng: "feeling totally lost at first. Every grammar chart looked scary!"',
              'Sai: Không hề thấy quá dễ.',
              'Sai: Chưa thể sẵn sàng 8.5 ngay từ đầu.'
            ],
            ruleSummary: 'Nghe các tính từ miêu tả cảm xúc: lost, scary, confident.',
            ieltsTip: 'Podcast giúp bạn quen nhịp đối thoại tự nhiên cho Listening Section 1 & 3.'
          },
          {
            id: 'pod1-q2', category: 'listening', topic: 'Podcast · Mục tiêu mỗi ngày',
            prompt: 'What daily target worked best for Maya?',
            options: ['Three hours of grammar', 'Ten words and one short lesson', 'Fifty idioms a night', 'Only watching movies'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Đó là cách cũ cô ấy đã từ bỏ.',
              'Đúng: "ten words and one short lesson."',
              'Sai: Không nhắc 50 thành ngữ.',
              'Sai: Không nhắc chỉ xem phim.'
            ],
            ruleSummary: 'Chú ý cụm từ "Instead, ..." chỉ phương án mới.',
            ieltsTip: 'Rút ra mẹo học thật: nhất quán quan trọng hơn học dồn!'
          },
          {
            id: 'pod1-q3', category: 'listening', topic: 'Podcast · Xử lý lỗi sai',
            prompt: 'What did Maya call her "fastest teacher"?',
            options: ['Expensive software', 'Her mistakes', 'Long exams', 'Audio speed'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nhắc phần mềm đắt tiền.',
              'Đúng: "That simple habit turned mistakes into my fastest teacher."',
              'Sai: Không nhắc thi dài.',
              'Sai: Không nhắc tốc độ âm thanh.'
            ],
            ruleSummary: 'turn A into B.',
            ieltsTip: 'Câu nói cực hay có thể dùng làm ví dụ Speaking Part 2!'
          }
        ]
      },
      {
        id: 'pod-2', stageId: 2, band: '5.0', episodeNum: 2,
        title: 'Ep 2: Top Grammar Traps Vietnamese Learners Make',
        summary: 'Alex và Maya điểm tên 3 lỗi ngữ pháp kinh điển người Việt hay mắc nhất và cách sửa cực nhanh.',
        lines: [
          { time: '00:00', speaker: 'Alex', pitch: 0.92, en: 'Maya, if you could fix just three grammar errors overnight, which ones would you pick?', vi: 'Maya ơi, nếu được sửa 3 lỗi ngữ pháp ngay trong đêm, bạn sẽ chọn lỗi nào?' },
          { time: '00:09', speaker: 'Maya', pitch: 1.12, en: 'Number one has to be translating "có" as "have"—saying "my city have many parks" instead of "there are".', vi: 'Số một chắc chắn là dịch "có" thành "have" — nói "my city have many parks" thay vì "there are".', note: 'Sửa: There are many parks in my city.' },
          { time: '00:21', speaker: 'Alex', pitch: 0.92, en: 'Yes! And number two is adding "but" right after "although". Pick one, never both!', vi: 'Chuẩn! Và số hai là thêm "but" ngay sau "although". Chỉ chọn một thôi, đừng dùng cả hai!' },
          { time: '00:31', speaker: 'Maya', pitch: 1.12, en: 'My personal favourite trap is "despite of". Drop the "of"—it is simply "despite the rain".', vi: 'Cái bẫy mình hay gặp nhất là "despite of". Bỏ "of" đi — chỉ đơn giản là "despite the rain".' },
          { time: '00:42', speaker: 'Alex', pitch: 0.92, en: 'Clean up those three habits alone and your writing immediately sounds half a band stronger!', vi: 'Dọn sạch 3 thói quen đó thôi là bài viết nghe đã mạnh hơn hẳn nửa band rồi!' }
        ],
        keyExpressions: [
          { expr: 'fix an error overnight', ipa: '/fɪks ən ˈer.ər ˌəʊ.vəˈnaɪt/', meaning: 'sửa ngay một lỗi trong một đêm', example: 'No app fixes fluency overnight, but consistency does.' },
          { expr: 'drop the "of"', ipa: '/drɒp ði ɒv/', meaning: 'bỏ từ "of" đi', example: 'Always drop the "of" after "despite".' },
          { expr: 'clean up a habit', ipa: '/kliːn ʌp ə ˈhæb.ɪt/', meaning: 'loại bỏ/dọn sạch thói quen xấu', example: 'Clean up those three traps before exam day.' },
          { expr: 'half a band stronger', ipa: '/hɑːf ə bænd ˈstrɒŋ.ɡər/', meaning: 'tăng khoảng 0.5 band', example: 'Removing comma splices makes essays half a band stronger.' }
        ],
        questions: [
          {
            id: 'pod2-q1', category: 'listening', topic: 'Podcast · Bẫy số 1',
            prompt: 'What is the CORRECT way to replace "my city have many parks"?',
            options: ['In my city have many parks', 'There are many parks in my city', 'There is many parks in my city', 'My city are having many parks'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Vẫn mắc lỗi dùng "have".',
              'Đúng: "There are" đi với danh từ số nhiều "many parks".',
              'Sai: Sai số ít/số nhiều ("is" với "parks").',
              'Sai: Sai thì và ngữ nghĩa.'
            ],
            ruleSummary: 'There are + danh từ số nhiều.',
            ieltsTip: 'Ôn lại Chương 1.3 nếu bạn còn nhầm There is/are vs Have.'
          },
          {
            id: 'pod2-q2', category: 'listening', topic: 'Podcast · Bẫy số 2',
            prompt: 'What does Alex warn about using "although" and "but"?',
            options: ['Use both in every sentence', 'Never use both in the same sentence', 'Put "but" at the beginning', 'Only use them in poems'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Ngược hoàn toàn.',
              'Đúng: "Pick one, never both!"',
              'Sai: Không phải lời khuyên của Alex.',
              'Sai: Không liên quan.'
            ],
            ruleSummary: 'Although S+V, S+V  (hoặc)  S+V, but S+V.',
            ieltsTip: 'Lỗi cực kỳ dễ sửa nếu tập thói quen đọc lại câu sau khi viết.'
          },
          {
            id: 'pod2-q3', category: 'listening', topic: 'Podcast · Bẫy số 3',
            prompt: 'Which phrase is grammatically CORRECT?',
            options: ['Despite of the rain', 'Despite the rain', 'In spite the rain', 'Although the rain'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Thừa "of".',
              'Đúng: "Drop the \'of\'—it is simply \'despite the rain\'."',
              'Sai: "In spite" phải có "of" ("In spite of").',
              'Sai: "Although" cần mệnh đề S + V.'
            ],
            ruleSummary: 'Despite = In spite of (+ N / V-ing).',
            ieltsTip: 'Thuộc lòng: Despite KHÔNG có of.'
          }
        ]
      },
      {
        id: 'pod-3', stageId: 3, band: '6.5', episodeNum: 3,
        title: 'Ep 3: The Secret Power of a Mistake Journal',
        summary: 'Tại sao việc phân tích TẠI SAO mình sai giúp nhớ lâu gấp đôi so với làm tràn lan 50 đề.',
        lines: [
          { time: '00:00', speaker: 'Maya', pitch: 1.12, en: 'Alex, I know learners who finish twenty mock tests yet stay stuck at Band 6.0. Why does that happen?', vi: 'Alex này, mình biết nhiều bạn làm xong 20 đề thi thử mà vẫn kẹt ở Band 6.0. Sao lại thế?' },
          { time: '00:10', speaker: 'Alex', pitch: 0.92, en: 'Because checking a score tells you WHAT went wrong, not WHY your brain picked the distractor.', vi: 'Vì xem điểm chỉ cho biết bạn sai CÂU NÀO, chứ không nói TẠI SAO não bạn lại chọn đáp án bẫy.' },
          { time: '00:22', speaker: 'Maya', pitch: 1.12, en: 'That is why writing one short personal note next to each mistake is so transformative.', vi: 'Đó là lý do viết một ghi chú cá nhân ngắn cạnh mỗi lỗi sai lại tạo đột phá đến thế.' },
          { time: '00:32', speaker: 'Alex', pitch: 0.92, en: 'Exactly. Once you spot a recurring pattern—like confusing "for" and "since"—you catch it instantly next time.', vi: 'Chuẩn luôn. Một khi nhận ra mẫu lỗi lặp lại — như nhầm "for" với "since" — lần sau bạn phát hiện ngay.' },
          { time: '00:44', speaker: 'Maya', pitch: 1.12, en: 'So quality of review beats quantity of tests every single time.', vi: 'Vậy chất lượng xem lại luôn thắng số lượng đề làm mỗi lần!' }
        ],
        keyExpressions: [
          { expr: 'stay stuck at', ipa: '/steɪ stʌk æt/', meaning: 'bị kẹt mãi ở mức', example: 'Avoid staying stuck at Band 6.0.' },
          { expr: 'pick the distractor', ipa: '/pɪk ðə dɪˈstræk.tər/', meaning: 'chọn nhầm đáp án nhiễu/bẫy', example: 'Ask why you picked the distractor.' },
          { expr: 'recurring pattern', ipa: '/rɪˈkɜː.rɪŋ ˈpæt.ən/', meaning: 'mẫu lỗi lặp đi lặp lại', example: 'Tag every recurring pattern in your notebook.' },
          { expr: 'quality beats quantity', ipa: '/ˈkwɒl.ə.ti biːts ˈkwɒn.tə.ti/', meaning: 'chất lượng thắng số lượng', example: 'In IELTS prep, quality of review beats quantity.' }
        ],
        questions: [
          {
            id: 'pod3-q1', category: 'listening', topic: 'Podcast · Nguyên nhân kẹt Band',
            prompt: 'Why do some learners stay stuck at Band 6.0 even after 20 mock tests?',
            options: ['They only check scores without analyzing why they chose distractors', 'Mock tests have no audio', 'Band 6.0 is the maximum', 'They sleep too much'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: Alex giải thích rõ xem điểm chỉ nói WHAT, không chỉ ra WHY não chọn bẫy.',
              'Sai: Không nói đề thiếu audio.',
              'Sai: Vô lý.',
              'Sai: Ngược nghĩa.'
            ],
            ruleSummary: 'Analyze WHY, not just WHAT.',
            ieltsTip: 'Đó chính là triết lý cốt lõi của Sổ tay lỗi sai trong Study English!'
          },
          {
            id: 'pod3-q2', category: 'listening', topic: 'Podcast · Thói quen đột phá',
            prompt: 'What habit does Maya call "transformative"?',
            options: ['Doing five tests a day', 'Writing a short personal note next to each mistake', 'Never taking breaks', 'Deleting wrong answers'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không khuyến khích làm tràn lan.',
              'Đúng: "writing one short personal note next to each mistake is so transformative."',
              'Sai: Ngược lại.',
              'Sai: Xóa lỗi khiến mình lặp lại lỗi cũ.'
            ],
            ruleSummary: 'transformative = tạo ra sự thay đổi đột phá.',
            ieltsTip: 'Tận dụng ngay ô "Ghi chú cá nhân" trong Sổ tay lỗi sai.'
          },
          {
            id: 'pod3-q3', category: 'listening', topic: 'Podcast · Lợi ích dài hạn',
            prompt: 'According to Maya, what beats quantity of tests?',
            options: ['Expensive pens', 'Quality of review', 'Faster typing', 'Random guessing'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nhắc bút đắt tiền.',
              'Đúng: "quality of review beats quantity of tests every single time."',
              'Sai: Không nhắc gõ nhanh.',
              'Sai: Đoán bừa không cải thiện năng lực.'
            ],
            ruleSummary: 'beat = outperform (vượt trội hơn).',
            ieltsTip: 'Câu châm ngôn này cũng rất hợp để chèn vào Speaking Part 3 về học tập!'
          }
        ]
      },
      {
        id: 'pod-4', stageId: 4, band: '7.5', episodeNum: 4,
        title: 'Ep 4: AI Tools vs Independent Critical Thinking',
        summary: 'Thảo luận cân bằng về việc dùng công nghệ hỗ trợ học ngoại ngữ mà không đánh mất khả năng tự tư duy.',
        lines: [
          { time: '00:00', speaker: 'Alex', pitch: 0.92, en: 'AI tools are virtually ubiquitous now. Are they helping learners or making them complacent?', vi: 'Công cụ AI giờ gần như có mặt khắp nơi. Chúng đang giúp người học hay làm họ chủ quan ỷ lại?' },
          { time: '00:11', speaker: 'Maya', pitch: 1.12, en: 'Honestly, it hinges on how you deploy them. If AI drafts every essay for you, your reasoning muscles weaken.', vi: 'Thật lòng thì phụ thuộc cách bạn dùng. Nếu AI viết hộ mọi bài luận, cơ bắp tư duy của bạn sẽ yếu đi.', note: 'hinge on = phụ thuộc vào (Band 8.0).' },
          { time: '00:23', speaker: 'Alex', pitch: 0.92, en: 'Whereas if you write your own draft first and then scrutinise the feedback, progress accelerates.', vi: 'Trong khi nếu bạn tự viết bản nháp trước rồi soi kỹ phản hồi, tiến độ tăng vọt.' },
          { time: '00:34', speaker: 'Maya', pitch: 1.12, en: 'Precisely. Technology should complement your effort, never bypass the productive struggle of learning.', vi: 'Chính xác. Công nghệ nên bổ trợ nỗ lực của bạn, không bao giờ bỏ qua sự vật lộn tích cực khi học.' }
        ],
        keyExpressions: [
          { expr: 'hinges on', ipa: '/ˈhɪn.dʒɪz ɒn/', meaning: 'phụ thuộc cốt lõi vào', example: 'Success hinges on daily execution.' },
          { expr: 'reasoning muscles', ipa: '/ˈriː.zən.ɪŋ ˈmʌs.əlz/', meaning: 'tư duy lập luận (ẩn dụ)', example: 'Drafting alone strengthens your reasoning muscles.' },
          { expr: 'scrutinise the feedback', ipa: '/ˈskruː.tɪ.naɪz/', meaning: 'xem xét kỹ lưỡng phản hồi', example: 'Always scrutinise the feedback before moving on.' },
          { expr: 'productive struggle', ipa: '/prəˈdʌk.tɪv ˈstrʌɡ.əl/', meaning: 'sự cố gắng/vật lộn có ích khi học', example: 'Real retention emerges from productive struggle.' }
        ],
        questions: [
          {
            id: 'pod4-q1', category: 'listening', topic: 'Podcast C1 · Điều kiện sử dụng AI',
            prompt: 'According to Maya, what determines whether AI helps or weakens learners?',
            options: ['The price of the laptop', 'How learners choose to deploy the tools', 'Whether the room is cold', 'The color of the screen'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nhắc giá máy tính.',
              'Đúng: "it hinges on how you deploy them."',
              'Sai: Vô lý.',
              'Sai: Không nhắc màu màn hình.'
            ],
            ruleSummary: 'hinge on = depend crucially on.',
            ieltsTip: 'Từ vựng C1 này cực hợp cho IELTS Speaking Part 3.'
          },
          {
            id: 'pod4-q2', category: 'listening', topic: 'Podcast C1 · Quy trình đúng',
            prompt: 'What process accelerates progress according to Alex?',
            options: ['Copying AI essays straight away', 'Writing your own draft first, then scrutinising feedback', 'Skipping all writing practice', 'Translating word by word'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Làm yếu tư duy.',
              'Đúng: "write your own draft first and then scrutinise the feedback".',
              'Sai: Ngược nghĩa.',
              'Sai: Không nhắc dịch từng chữ.'
            ],
            ruleSummary: 'scrutinise = examine very carefully.',
            ieltsTip: 'Đúng với thiết kế mục Writing trong Study English!'
          },
          {
            id: 'pod4-q3', category: 'listening', topic: 'Podcast C1 · Cặp đối lập',
            prompt: 'What should technology NOT bypass?',
            options: ['Grammar books', 'The productive struggle of learning', 'Wifi passwords', 'Breakfast'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Không nhắc sách.',
              'Đúng: "...never bypass the productive struggle of learning."',
              'Sai: Không liên quan.',
              'Sai: Không liên quan.'
            ],
            ruleSummary: 'bypass = đi vòng qua, né tránh.',
            ieltsTip: 'Cụm "productive struggle" là collocation đẳng cấp Band 8.0!'
          }
        ]
      },
      {
        id: 'pod-5', stageId: 5, band: '8.0+', episodeNum: 5,
        title: 'Ep 5: Inside Band 8.5 — Nuance, Hedging & Flow',
        summary: 'Mổ xẻ điều thật sự phân biệt Band 7.0 với Band 8.5: không phải từ hiếm kỳ lạ, mà là sắc thái & liên kết tự nhiên.',
        lines: [
          { time: '00:00', speaker: 'Maya', pitch: 1.12, en: 'Alex, so many candidates think Band 8.5 requires obscure dictionary words. Is that really true?', vi: 'Alex ơi, rất nhiều thí sinh nghĩ Band 8.5 cần từ hiếm khó hiểu trong từ điển. Có đúng vậy không?' },
          { time: '00:11', speaker: 'Alex', pitch: 0.92, en: 'Not at all! In fact, forcing arcane vocabulary often backfires when the collocation feels unnatural.', vi: 'Hoàn toàn không! Thậm chí ép dùng từ cổ/lạ thường phản tác dụng khi kết hợp từ nghe gượng gạo.', note: 'arcane = bí hiểm/khó hiểu; backfire = phản tác dụng.' },
          { time: '00:23', speaker: 'Maya', pitch: 1.12, en: 'So what actually persuades examiners at Band 8.5?', vi: 'Vậy điều gì thật sự thuyết phục giám khảo ở Band 8.5?' },
          { time: '00:29', speaker: 'Alex', pitch: 0.92, en: 'Three things: nuanced arguments backed by hedging, effortless referencing instead of clunky linkers, and near-flawless grammar control.', vi: 'Ba điều: lập luận đa chiều có hedging, liên kết ẩn mượt thay cho từ nối cứng nhắc, và kiểm soát ngữ pháp gần như hoàn hảo.' },
          { time: '00:42', speaker: 'Maya', pitch: 1.12, en: 'It is imperative, then, that learners prize precision and clarity over showy complexity.', vi: 'Vậy điều cấp thiết là người học đề cao độ chính xác và rõ ràng hơn là sự phức tạp phô trương.' }
        ],
        keyExpressions: [
          { expr: 'obscure / arcane vocabulary', ipa: '/əbˈskjʊər / ɑːˈkeɪn/', meaning: 'từ hiếm khó hiểu, cổ lạ', example: 'Avoid cramming arcane vocabulary just to sound smart.' },
          { expr: 'clunky linkers', ipa: '/ˈklʌŋ.ki ˈlɪŋ.kəz/', meaning: 'từ nối cứng nhắc, máy móc', example: 'Replace clunky linkers with smooth referencing.' },
          { expr: 'nuanced arguments', ipa: '/ˈnjuː.ɑːnst ˈɑːɡ.jʊ.mənts/', meaning: 'lập luận tinh tế, đa chiều', example: 'Band 8.5 essays present nuanced arguments.' },
          { expr: 'prize precision over', ipa: '/praɪz prɪˈsɪʒ.ən/', meaning: 'đề cao sự chính xác hơn là', example: 'Prize precision and clarity over showy complexity.' }
        ],
        questions: [
          {
            id: 'pod5-q1', category: 'listening', topic: 'Podcast Band 8.5 · Hiểu lầm phổ biến',
            prompt: 'Why can forcing arcane vocabulary actually hurt a candidate\'s score?',
            options: ['Examiners forbid long words', 'Collocations can sound unnatural and backfire', 'It lowers speaking volume', 'It makes essays too short'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Giám khảo không cấm từ dài nếu dùng đúng.',
              'Đúng: "forcing arcane vocabulary often backfires when the collocation feels unnatural."',
              'Sai: Không liên quan âm lượng.',
              'Sai: Không liên quan độ dài.'
            ],
            ruleSummary: 'Collocational precision > obscure words.',
            ieltsTip: 'Đừng bao giờ dùng từ bạn chưa từng thấy trong ít nhất 2 câu ví dụ chuẩn!'
          },
          {
            id: 'pod5-q2', category: 'listening', topic: 'Podcast Band 8.5 · 3 trụ cột',
            prompt: 'Which of these is NOT one of Alex\'s three Band 8.5 pillars?',
            options: ['Nuanced arguments with hedging', 'Effortless referencing', 'Near-flawless grammar control', 'Using "Moreover" in every sentence'],
            correctIndex: 3,
            optionExplanations: [
              'Sai: Có nhắc trực tiếp.',
              'Sai: Có nhắc ("effortless referencing").',
              'Sai: Có nhắc ("near-flawless grammar control").',
              'Đúng: Alex khuyên thay các "clunky linkers" lặp lại bằng liên kết ẩn mượt mà.'
            ],
            ruleSummary: 'Cẩn thận câu hỏi phủ định "NOT one of...".',
            ieltsTip: 'Dùng "This shift / Such measures / The former & the latter" thay cho spam "Moreover".'
          },
          {
            id: 'pod5-q3', category: 'listening', topic: 'Podcast Band 8.5 · Subjunctive',
            prompt: 'What does Maya say learners should prize over "showy complexity"?',
            options: ['Precision and clarity', 'Speed and volume', 'Humor and slang', 'Memorised templates'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: "prize precision and clarity over showy complexity."',
              'Sai: Không nhắc tốc độ hay âm lượng.',
              'Sai: Không dùng slang bừa bãi trong bài học thuật.',
              'Sai: Mẫu học thuộc làm bài văn cứng nhắc.'
            ],
            ruleSummary: 'prize A over B = coi trọng A hơn B.',
            ieltsTip: 'Lưu ý cả câu của Maya dùng thức giả định: "It is imperative ... that learners prize...".'
          }
        ]
      }
    ]
  };
})();
