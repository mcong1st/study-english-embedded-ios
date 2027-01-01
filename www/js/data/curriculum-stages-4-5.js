window.LexiApp = window.LexiApp || {};
window.LexiApp.CURRICULUM = window.LexiApp.CURRICULUM || { stages: [] };

(function () {
  const stages4to5 = [
    {
      id: 4,
      code: 'GĐ 4',
      title: 'Học thuật Nâng cao',
      bandRange: 'Band 6.5 – 7.5',
      cefr: 'C1',
      description: 'Đưa câu văn lên chuẩn học thuật C1: Đảo ngữ (Inversion), Mệnh đề phân từ (Participle Clauses), Câu chẻ, Academic Collocations và Hedging.',
      chapters: [
        {
          id: 'ch-4-1',
          stageId: 4,
          code: 'Chương 4.1',
          title: 'Đảo ngữ (Inversion), Mệnh đề phân từ & Câu chẻ',
          estimatedMins: 35,
          grammar: {
            overview: 'Ngữ pháp Band 7.0–7.5 đòi hỏi bạn sử dụng cấu trúc nhấn mạnh một cách tự nhiên, không gượng gạo. Ba công cụ sắc bén nhất là Đảo ngữ với trạng từ phủ định, Mệnh đề phân từ rút gọn và Câu chẻ (Cleft Sentences).',
            sections: [
              {
                title: '1. Đảo ngữ nhấn mạnh (Negative Inversion)',
                formula: 'Trạng từ phủ định (Not only / Never / Seldom / Rarely / Only by + V-ing) + Trợ động từ + S + V',
                explanation: 'Khi đưa từ mang nghĩa phủ định/hạn chế lên đầu câu để nhấn mạnh, BẮT BUỘC phải đảo trợ động từ (do/does/did/has/have/can/will) lên trước chủ ngữ như câu hỏi!',
                examples: [
                  { en: 'Not only does reading build vocabulary, but it also sharpens critical thinking.', vi: 'Không chỉ việc đọc xây dựng vốn từ, nó còn mài giũa tư duy phản biện.' },
                  { en: 'Only by practicing daily can learners achieve fluency.', vi: 'Chỉ bằng cách luyện tập mỗi ngày người học mới đạt được sự trôi chảy.' }
                ]
              },
              {
                title: '2. Mệnh đề phân từ (Participle Clauses)',
                formula: 'Chủ động: V-ing, S + V   |   Bị động: V3/ed, S + V   |   Hoàn tất trước: Having + V3, S + V',
                explanation: 'Chỉ được rút gọn khi HAI mệnh đề có CÙNG CHỦ NGỮ! Nếu khác chủ ngữ sẽ gây lỗi "dangling modifier" (phân từ lơ lửng) rất mất điểm ở Writing C1.',
                examples: [
                  { en: 'Having mastered basic grammar, she moved on to academic essays.', vi: 'Sau khi đã làm chủ ngữ pháp cơ bản, cô ấy chuyển sang viết luận học thuật.' },
                  { en: 'Driven by rising demand, electric vehicle production surged.', vi: 'Được thúc đẩy bởi nhu cầu tăng cao, sản xuất xe điện tăng vọt.' }
                ]
              },
              {
                title: '3. Câu chẻ nhấn mạnh (Cleft Sentences)',
                formula: 'It is/was + [phần nhấn mạnh] + that/who + phần còn lại   |   What + S + V + is/was + [ý trọng tâm]',
                explanation: 'Dùng để nhấn mạnh đúng nguyên nhân, đối tượng hoặc giải pháp cốt lõi trong câu chủ đề của đoạn văn.',
                examples: [
                  { en: 'What hinders most beginners is the fear of making mistakes.', vi: 'Điều cản trở phần lớn người mới bắt đầu là nỗi sợ mắc lỗi.' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "Not only she speaks well, but also she writes accurately." → Đúng: "Not only does she speak well, but she also writes accurately." (Thiếu đảo trợ động từ "does").',
              'Sai: "Walking to school, the rain started." → Đúng: "While I was walking to school, it started to rain." (Cơn mưa không thể tự đi bộ đến trường — lỗi dangling modifier).'
            ]
          },
          vocab: [
            { word: 'foster', ipa: '/ˈfɒs.tər/', pos: 'v', meaning: 'nuôi dưỡng, thúc đẩy phát triển', example: 'Feedback fosters deeper understanding.', exampleVi: 'Phản hồi thúc đẩy sự hiểu biết sâu sắc hơn.', band8Upgrade: 'cultivate / nurture', collocations: ['foster creativity', 'foster growth'] },
            { word: 'hinder', ipa: '/ˈhɪn.dər/', pos: 'v', meaning: 'cản trở, gây trở ngại', example: 'Lack of sleep hinders concentration.', exampleVi: 'Thiếu ngủ cản trở sự tập trung.', band8Upgrade: 'impede / hamper / obstruct', collocations: ['hinder progress', 'severely hinder'] },
            { word: 'catalyst', ipa: '/ˈkæt.əl.ɪst/', pos: 'n', meaning: 'chất xúc tác, động lực thúc đẩy', example: 'Education is a catalyst for social mobility.', exampleVi: 'Giáo dục là động lực thúc đẩy sự dịch chuyển xã hội.', band8Upgrade: 'driving force / impetus', collocations: ['act as a catalyst', 'catalyst for change'] },
            { word: 'mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'v', meaning: 'giảm nhẹ (tác hại/rủi ro)', example: 'Green roofs help mitigate urban heat.', exampleVi: 'Mái nhà xanh giúp giảm nhẹ nhiệt độ đô thị.', band8Upgrade: 'alleviate / temper', collocations: ['mitigate risks', 'mitigate the impact'] },
            { word: 'predominantly', ipa: '/prɪˈdɒm.ɪ.nənt.li/', pos: 'adv', meaning: 'chủ yếu, phần lớn', example: 'The workforce is predominantly young.', exampleVi: 'Lực lượng lao động chủ yếu là người trẻ.', band8Upgrade: 'chiefly / largely', collocations: ['predominantly driven by'] },
            { word: 'inevitable', ipa: '/ɪˈnev.ɪ.tə.bəl/', pos: 'adj', meaning: 'không thể tránh khỏi', example: 'Some setbacks are inevitable when learning.', exampleVi: 'Một vài trở ngại là không thể tránh khỏi khi học.', band8Upgrade: 'unavoidable / inescapable', collocations: ['inevitable consequence', 'seem inevitable'] },
            { word: 'crucial', ipa: '/ˈkruː.ʃəl/', pos: 'adj', meaning: 'mang tính quyết định', example: 'Clear reasoning is crucial in Task 2.', exampleVi: 'Lập luận rõ ràng mang tính quyết định trong Task 2.', band8Upgrade: 'pivotal / paramount', collocations: ['play a crucial role', 'crucial factor'] },
            { word: 'retain', ipa: '/rɪˈteɪn/', pos: 'v', meaning: 'giữ lại, ghi nhớ lâu', example: 'Spaced repetition helps retain vocabulary.', exampleVi: 'Lặp lại ngắt quãng giúp ghi nhớ từ vựng lâu.', band8Upgrade: 'preserve / internalise', collocations: ['retain information', 'retain talent'] }
          ],
          quiz: [
            {
              id: 'q-4-1-1',
              category: 'grammar',
              topic: 'Đảo ngữ Not only',
              prompt: 'Not only _____ traffic congestion, but it also cuts carbon emissions.',
              options: [
                'public transit reduces',
                'does public transit reduce',
                'public transit does reduce',
                'is public transit reduced'
              ],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Khi "Not only" đứng đầu câu, bắt buộc phải đảo trợ động từ lên trước chủ ngữ ("public transit").',
                'Đúng: "Not only + does + S + V(nguyên thể)" là công thức đảo ngữ chuẩn với động từ thường "reduce".',
                'Sai: Trợ động từ "does" phải đứng TRƯỚC chủ ngữ "public transit".',
                'Sai: Sai thể bị động — giao thông công cộng là tác nhân chủ động làm giảm ùn tắc.'
              ],
              ruleSummary: 'Not only / Never / Rarely / Seldom + trợ động từ (do/does/did/has/can) + S + V.',
              ieltsTip: 'Dùng tối đa 1 câu đảo ngữ ở đoạn thân bài hoặc kết luận Task 2 sẽ giúp ấn tượng GRA đạt Band 7.5–8.0.'
            },
            {
              id: 'q-4-1-2',
              category: 'grammar',
              topic: 'Mệnh đề phân từ (Dangling modifier)',
              prompt: '_____ carefully by independent experts, the study gained widespread trust.',
              options: ['Reviewing', 'Reviewed', 'To review', 'Having reviewed'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "Reviewing" là chủ động — nghiên cứu (the study) không thể tự đánh giá chính nó.',
                'Đúng: Nghiên cứu "được đánh giá" (nghĩa bị động) → rút gọn bằng quá khứ phân từ "Reviewed".',
                'Sai: "To review" chỉ mục đích chủ động, không khớp chủ ngữ "the study".',
                'Sai: "Having reviewed" cũng là phân từ chủ động.'
              ],
              ruleSummary: 'Rút gọn mệnh đề trạng ngữ cùng chủ ngữ: V-ing (chủ động) | V3/ed (bị động).',
              ieltsTip: 'Luôn tự hỏi: chủ ngữ chính đứng sau dấu phẩy TỰ LÀM (V-ing) hay BỊ LÀM (V3/ed)?'
            },
            {
              id: 'q-4-1-3',
              category: 'grammar',
              topic: 'Đảo ngữ Only by',
              prompt: 'Only by analyzing your wrong answers _____ truly improve your accuracy.',
              options: ['you can', 'can you', 'you are able', 'you will'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "Only by + V-ing" đứng đầu câu bắt buộc phải đảo ngữ ở mệnh đề chính phía sau.',
                'Đúng: Đảo modal verb "can" lên trước chủ ngữ "you" → "can you truly improve".',
                'Sai: Thiếu "to" sau able và không đảo ngữ.',
                'Sai: Không đảo trợ động từ "will" lên trước "you".'
              ],
              ruleSummary: 'Only by / Only when / Only after + cụm/mệnh đề + Trợ động từ + S + V.',
              ieltsTip: 'Lưu ý: Đảo ngữ chỉ xảy ra ở MỆNH ĐỀ CHÍNH, không đảo ở mệnh đề phụ ngay sau "Only when / Only after".'
            },
            {
              id: 'q-4-1-4',
              category: 'grammar',
              topic: 'Câu chẻ (What-clause)',
              prompt: '_____ differentiates Band 8.0 writers from Band 6.5 writers is precision.',
              options: ['That', 'Which', 'What', 'How'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "That" không mang nghĩa "cái mà / điều mà" để làm chủ ngữ đứng đầu kiểu câu chẻ này.',
                'Sai: "Which" cần có danh từ đứng trước để thay thế.',
                'Đúng: "What + V + is + N" (= The thing that...) tạo câu chẻ nhấn mạnh cực kỳ học thuật.',
                'Sai: "How" mang nghĩa cách thức, không khớp cấu trúc chủ ngữ trực tiếp của "differentiates".'
              ],
              ruleSummary: 'What + (S) + V + is/was + [yếu tố nhấn mạnh].',
              ieltsTip: 'Câu chẻ với "What" tự nhiên hơn rất nhiều so với cố nhồi nhét đảo ngữ phức tạp.'
            },
            {
              id: 'q-4-1-5',
              category: 'vocab',
              topic: 'Academic Verbs (C1)',
              prompt: 'Strict urban planning can help _____ the adverse effects of rapid population growth.',
              options: ['foster', 'mitigate', 'hinder', 'retain'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "foster" nghĩa là thúc đẩy/nuôi dưỡng (không ai thúc đẩy tác hại tiêu cực).',
                'Đúng: "mitigate the adverse effects" là collocation C1 cực chuẩn nghĩa là "giảm nhẹ tác động tiêu cực".',
                'Sai: "hinder" nghĩa là cản trở (thường đi với progress, development, growth).',
                'Sai: "retain" nghĩa là giữ lại/duy trì, ngược nghĩa câu.'
              ],
              ruleSummary: 'mitigate adverse effects / alleviate poverty / foster innovation / hinder development.',
              ieltsTip: 'Học collocation theo cặp Động từ + Tân ngữ đặc thù là bí quyết nhảy từ Band 6.5 lên 8.0 Lexical.'
            }
          ]
        },
        {
          id: 'ch-4-2',
          stageId: 4,
          code: 'Chương 4.2',
          title: 'Academic Collocations & Hedging (Ngôn ngữ giảm nhẹ)',
          estimatedMins: 30,
          grammar: {
            overview: 'Văn phong học thuật tiếng Anh (đặc biệt IELTS Writing Task 2 & Reading C1) hiếm khi khẳng định tuyệt đối "Everyone knows..." hay "This always causes...". Thay vào đó, người đạt Band 7.5–8.0+ dùng **Hedging** (ngôn ngữ giảm nhẹ, thận trọng).',
            sections: [
              {
                title: '1. Kỹ thuật Hedging (Tránh khẳng định tuyệt đối)',
                formula: 'Thay "X always causes Y" → "X may / tends to / appears to / is likely to contribute to Y"',
                explanation: 'Hedging giúp lập luận của bạn khách quan, có tính khoa học và không bị giám khảo bắt bẻ vì khái quát hóa quá mức (overgeneralisation).',
                examples: [
                  { en: 'Excessive screen time is likely to impair sleep quality.', vi: 'Thời gian dùng màn hình quá mức có khả năng làm suy giảm chất lượng giấc ngủ.' },
                  { en: 'This policy appears to yield tangible benefits for rural youth.', vi: 'Chính sách này dường như mang lại lợi ích rõ rệt cho thanh niên nông thôn.' }
                ]
              },
              {
                title: '2. Collocations học thuật nâng tầm (B2 → C1)',
                formula: 'make worse → exacerbate  |  very big → substantial  |  solve problem → address the issue',
                explanation: 'Độ chuẩn của từ kết hợp quan trọng hơn từ "hiếm/lạ". Giám khảo IELTS chấm cao tính tự nhiên (collocational accuracy) hơn việc tra từ điển dùng từ cổ.',
                examples: [
                  { en: 'Rising living costs have exacerbated housing inequality.', vi: 'Chi phí sinh hoạt tăng cao đã làm trầm trọng thêm bất bình đẳng nhà ở.' }
                ]
              },
              {
                title: '3. Phân biệt "Affect" vs "Effect" & "Rise" vs "Raise"',
                formula: 'affect (v) / effect (n)   |   rise (nội động từ, không tân ngữ) / raise (ngoại động từ + tân ngữ)',
                explanation: 'Cả người bản xứ lẫn thí sinh C1 đôi khi vẫn nhầm các cặp từ này khi viết nhanh.',
                examples: [
                  { en: 'Climate change adversely affects agriculture. / It has an adverse effect on agriculture.', vi: 'Biến đổi khí hậu ảnh hưởng xấu tới nông nghiệp.' },
                  { en: 'Prices rose steadily. / Companies raised their prices.', vi: 'Giá cả tăng đều. / Các công ty tăng giá bán.' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "This problem effects society." → Đúng: "This problem affects society." (affect là động từ; effect thường là danh từ).',
              'Sai: "The government rose taxes." → Đúng: "The government raised taxes." (Có tân ngữ "taxes" phải dùng raise – raised – raised).'
            ]
          },
          vocab: [
            { word: 'exacerbate', ipa: '/ɪɡˈzæs.ə.beɪt/', pos: 'v', meaning: 'làm trầm trọng thêm', example: 'Traffic jams exacerbate air pollution.', exampleVi: 'Ùn tắc giao thông làm trầm trọng thêm ô nhiễm không khí.', band8Upgrade: 'aggravate / compound', collocations: ['exacerbate the problem', 'exacerbate inequality'] },
            { word: 'tangible', ipa: '/ˈtæn.dʒə.bəl/', pos: 'adj', meaning: 'hữu hình, rõ rệt', example: 'The campaign produced tangible results.', exampleVi: 'Chiến dịch tạo ra kết quả rõ rệt.', band8Upgrade: 'concrete / palpable', collocations: ['tangible benefits', 'tangible evidence'] },
            { word: 'detrimental', ipa: '/ˌdet.rɪˈmen.təl/', pos: 'adj', meaning: 'có hại, bất lợi (to)', example: 'Sedentary lifestyles are detrimental to health.', exampleVi: 'Lối sống ít vận động có hại cho sức khỏe.', band8Upgrade: 'deleterious / pernicious', collocations: ['detrimental to', 'detrimental impact'] },
            { word: 'plausible', ipa: '/ˈplɔː.zə.bəl/', pos: 'adj', meaning: 'hợp lý, đáng tin cậy', example: 'That is a plausible explanation for the trend.', exampleVi: 'Đó là lời giải thích hợp lý cho xu hướng này.', band8Upgrade: 'credible / tenable', collocations: ['plausible explanation', 'plausible scenario'] },
            { word: 'widespread', ipa: '/ˈwaɪd.spred/', pos: 'adj', meaning: 'lan rộng, phổ biến', example: 'There is widespread concern over privacy.', exampleVi: 'Có mối lo ngại rộng rãi về quyền riêng tư.', band8Upgrade: 'pervasive / ubiquitous', collocations: ['widespread adoption', 'widespread concern'] },
            { word: 'pose', ipa: '/pəʊz/', pos: 'v', meaning: 'đặt ra (mối đe dọa/thách thức)', example: 'Automation may pose a threat to low-skill jobs.', exampleVi: 'Tự động hóa có thể đặt ra mối đe dọa với việc làm kỹ năng thấp.', band8Upgrade: 'present a formidable challenge', collocations: ['pose a threat', 'pose a risk'] },
            { word: 'undermine', ipa: '/ˌʌn.dəˈmaɪn/', pos: 'v', meaning: 'làm suy yếu, phá hoại ngầm', example: 'Fake news undermines public trust.', exampleVi: 'Tin giả làm suy yếu niềm tin công chúng.', band8Upgrade: 'erode / compromise', collocations: ['undermine confidence', 'undermine authority'] },
            { word: 'viable', ipa: '/ˈvaɪ.ə.bəl/', pos: 'adj', meaning: 'khả thi', example: 'Nuclear power is debated as a viable option.', exampleVi: 'Điện hạt nhân được tranh luận như một lựa chọn khả thi.', band8Upgrade: 'feasible / workable', collocations: ['viable alternative', 'economically viable'] }
          ],
          quiz: [
            {
              id: 'q-4-2-1',
              category: 'vocab',
              topic: 'Cặp từ dễ nhầm affect / effect',
              prompt: 'Poor air quality can adversely _____ both children\'s lungs and academic focus.',
              options: ['effect', 'affect', 'affection', 'effective'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "effect" là danh từ (sự ảnh hưởng). Sau modal verb "can" và trạng từ "adversely" bắt buộc phải dùng ĐỘNG TỪ.',
                'Đúng: "affect" là động từ nghĩa là tác động/ảnh hưởng đến.',
                'Sai: "affection" là danh từ nghĩa là tình cảm trìu mến, sai hoàn toàn nghĩa và từ loại.',
                'Sai: "effective" là tính từ (hiệu quả), không thể đứng sau "can adversely".'
              ],
              ruleSummary: 'affect (động từ) = tác động đến. effect (danh từ) = sự ảnh hưởng (have an effect on).',
              ieltsTip: 'Ghi nhớ mẹo RA-VE: A = Action (affect là động từ), E = End result (effect là danh từ).'
            },
            {
              id: 'q-4-2-2',
              category: 'vocab',
              topic: 'Academic Collocation (C1)',
              prompt: 'Ignoring mental health at work may _____ employee burnout and turnover.',
              options: ['exacerbate', 'mitigate', 'foster', 'alleviate'],
              correctIndex: 0,
              optionExplanations: [
                'Đúng: "exacerbate" nghĩa là làm trầm trọng thêm vấn đề tiêu cực (burnout: kiệt sức).',
                'Sai: "mitigate" nghĩa là làm giảm nhẹ — trái ngược hoàn toàn với hành động "phớt lờ sức khỏe tinh thần".',
                'Sai: "foster" dùng cho yếu tố tích cực (creativity, cooperation), không dùng cho "burnout".',
                'Sai: "alleviate" nghĩa là xoa dịu/giảm bớt, ngược nghĩa.'
              ],
              ruleSummary: 'exacerbate = làm xấu/trầm trọng thêm | mitigate / alleviate = giảm nhẹ vấn đề.',
              ieltsTip: 'Cặp từ trái nghĩa exacerbate ↔ mitigate là vũ khí hàng đầu trong Writing Task 2.'
            },
            {
              id: 'q-4-2-3',
              category: 'vocab',
              topic: 'Rise vs Raise',
              prompt: 'The central bank decided to _____ interest rates to curb inflation.',
              options: ['rise', 'arise', 'raise', 'rose'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "rise" là nội động từ (tự tăng lên, không có tân ngữ). Ở đây có tân ngữ "interest rates".',
                'Sai: "arise" nghĩa là nảy sinh (vấn đề nảy sinh: problems arise), không đi với tân ngữ.',
                'Đúng: "raise" là ngoại động từ (làm tăng thứ gì đó) → "raise interest rates".',
                'Sai: "rose" là quá khứ của nội động từ "rise", vừa sai ngữ pháp sau "to" vừa sai loại động từ.'
              ],
              ruleSummary: 'rise – rose – risen (không tân ngữ) | raise – raised – raised (+ tân ngữ).',
              ieltsTip: 'Nhầm rise/raise là lỗi hay gặp ở Band 6.5–7.0 Writing Task 1 khi mô tả số liệu.'
            },
            {
              id: 'q-4-2-4',
              category: 'grammar',
              topic: 'Hedging trong văn học thuật',
              prompt: 'Which sentence demonstrates the MOST appropriate academic hedging?',
              options: [
                'Video games always make teenagers violent.',
                'Video games obviously destroy every student\'s grades.',
                'Excessive video gaming may contribute to reduced sleep among adolescents.',
                'Video games are 100% bad for young people.'
              ],
              correctIndex: 2,
              optionExplanations: [
                'Sai: Từ "always" khái quát hóa tuyệt đối, thiếu tính khách quan học thuật.',
                'Sai: "obviously" và "every" mang giọng điệu cảm tính, cực đoan.',
                'Đúng: Dùng "excessive" (giới hạn phạm vi), "may" (modal verb giảm nhẹ) và "contribute to" (tránh quy kết tuyệt đối).',
                'Sai: "100% bad" vừa quá suồng sã (informal) vừa tuyệt đối hóa.'
              ],
              ruleSummary: 'Hedging: may / might / tends to / appears to / is likely to / arguably / somewhat.',
              ieltsTip: 'Tiêu chí Task Response ở Band 8.0 đánh giá rất cao lập luận cân bằng, có mức độ (nuanced), không cực đoan.'
            },
            {
              id: 'q-4-2-5',
              category: 'vocab',
              topic: 'Collocation (pose a threat)',
              prompt: 'Unregulated AI content could _____ a serious threat to academic integrity.',
              options: ['make', 'pose', 'do', 'give'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Không dùng "make a threat" trong văn phong chuẩn để nói về nguy cơ/rủi ro.',
                'Đúng: Collocation chuẩn xác là "pose a threat / risk / challenge to".',
                'Sai: "do a threat" là sai hoàn toàn.',
                'Sai: "give a threat" không tự nhiên.'
              ],
              ruleSummary: 'pose a threat / risk / challenge to something.',
              ieltsTip: 'Tương tự, luôn đi với giới từ "to": a threat TO, detrimental TO, conducive TO.'
            }
          ]
        }
      ],
      checkpointTest: {
        id: 'test-stage-4',
        stageId: 4,
        title: 'Kiểm tra Giai đoạn 4: Học thuật Nâng cao (Band 6.5 → 7.5)',
        description: '8 câu tổng hợp đảo ngữ, mệnh đề phân từ, câu chẻ, hedging và collocations C1.',
        passScore: 75,
        timeLimitMins: 12,
        questions: [
          {
            id: 't4-q1',
            category: 'grammar',
            topic: 'Đảo ngữ với Seldom',
            prompt: 'Seldom _____ such rapid progress without structured daily review.',
            options: [
              'learners achieve',
              'do learners achieve',
              'learners do achieve',
              'achieved learners'
            ],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Thiếu đảo trợ động từ sau trạng từ phủ định "Seldom" ở đầu câu.',
              'Đúng: "Seldom + do + S + V" là công thức đảo ngữ đúng thì hiện tại đơn.',
              'Sai: Sai vị trí trợ động từ "do" (phải đứng trước "learners").',
              'Sai: Động từ thường không đảo trực tiếp lên trước chủ ngữ trong tiếng Anh hiện đại.'
            ],
            ruleSummary: 'Rarely / Seldom / Hardly ever / Never + trợ động từ + S + V.',
            ieltsTip: 'Đảo ngữ giúp tạo điểm nhấn sắc nét mà không cần lạm dụng dấu chấm than hay từ cảm xúc.'
          },
          {
            id: 't4-q2',
            category: 'grammar',
            topic: 'Mệnh đề phân từ hoàn thành',
            prompt: '_____ all the required chapters, Minh felt ready for the Stage 4 exam.',
            options: ['Completed', 'Having completed', 'To complete', 'Complete'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "Completed" là bị động — Minh không thể "bị hoàn thành".',
              'Đúng: "Having + V3" (phân từ hoàn thành) diễn tả hành động chủ động ĐÃ XONG TRƯỚC hành động ở mệnh đề chính.',
              'Sai: "To complete" chỉ mục đích, không khớp nghĩa đã học xong rồi mới tự tin.',
              'Sai: Động từ nguyên thể đứng đầu không tạo mệnh đề phân từ đúng.'
            ],
            ruleSummary: 'Having + V3/ed, S + V (nhấn mạnh trình tự trước – sau, cùng chủ ngữ).',
            ieltsTip: 'Cấu trúc "Having + V3" rất đẹp khi viết phần mở đầu ví dụ hoặc kể quá trình trong Speaking Part 2.'
          },
          {
            id: 't4-q3',
            category: 'grammar',
            topic: 'Câu chẻ',
            prompt: 'It was her daily mistake journal _____ enabled her to jump from Band 6.0 to 8.0.',
            options: ['who', 'what', 'that', 'where'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "who" chỉ dùng khi phần nhấn mạnh là con người; "journal" là đồ vật.',
              'Sai: Trong cấu trúc "It is/was X ...", không dùng "what".',
              'Đúng: "It was + [cụm vật/việc] + that + V..." là cấu trúc câu chẻ chuẩn.',
              'Sai: "journal" ở đây đóng vai trò chủ ngữ của "enabled", không phải trạng ngữ nơi chốn.'
            ],
            ruleSummary: 'It is/was + [trọng tâm] + that/who + phần còn lại.',
            ieltsTip: 'Dùng câu chẻ giúp nhấn mạnh luận điểm chính trong câu Topic Sentence.'
          },
          {
            id: 't4-q4',
            category: 'vocab',
            topic: 'Detrimental to',
            prompt: 'Long-term air pollution is severely _____ to public respiratory health.',
            options: ['tangible', 'plausible', 'detrimental', 'viable'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: "tangible" (hữu hình/rõ rệt) không hợp nghĩa tác hại và không đi tự nhiên với "to respiratory health".',
              'Sai: "plausible" (hợp lý) chỉ dùng cho lý lẽ/giải thích.',
              'Đúng: "detrimental to" = có hại đối với (cụm từ chuẩn C1).',
              'Sai: "viable" (khả thi) dùng cho giải pháp/kế hoạch.'
            ],
            ruleSummary: 'detrimental to / harmful to / adverse effect on.',
            ieltsTip: 'Ở Band 8.0+, có thể thay bằng "deleterious to".'
          },
          {
            id: 't4-q5',
            category: 'vocab',
            topic: 'Affect vs Effect',
            prompt: 'Digital distraction has a profound _____ on deep reading skills.',
            options: ['affect', 'effect', 'affected', 'effectively'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "affect" là động từ, không thể đứng sau mạo từ và tính từ ("a profound ...").',
              'Đúng: Sau "a profound" cần một DANH TỪ → "effect" (cụm "have a profound effect on").',
              'Sai: "affected" là phân từ/tính từ, không khớp cụm danh từ.',
              'Sai: "effectively" là trạng từ, sai vị trí.'
            ],
            ruleSummary: 'have a profound / significant / adverse EFFECT on.',
            ieltsTip: 'Phân biệt nhanh: "profoundly affect" (adv + v) vs "have a profound effect on" (adj + n).'
          },
          {
            id: 't4-q6',
            category: 'vocab',
            topic: 'Undermine',
            prompt: 'Spreading unverified claims can _____ citizens\' trust in journalism.',
            options: ['undermine', 'foster', 'implement', 'transform'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: "undermine trust" là collocation C1 cực tự nhiên nghĩa là "làm xói mòn/suy yếu niềm tin".',
              'Sai: "foster trust" nghĩa là nuôi dưỡng niềm tin — ngược nghĩa với "tin chưa kiểm chứng".',
              'Sai: "implement" đi với policy/strategy, không đi với trust.',
              'Sai: "transform trust" không tự nhiên và không thể hiện sắc thái tiêu cực.'
            ],
            ruleSummary: 'undermine / erode public trust / confidence / credibility.',
            ieltsTip: 'Từ "undermine" cực kỳ đa năng trong các chủ đề xã hội, giáo dục, công nghệ và truyền thông.'
          },
          {
            id: 't4-q7',
            category: 'vocab',
            topic: 'Viable alternative',
            prompt: 'Hydrogen fuel may become a _____ alternative to fossil fuels.',
            options: ['viable', 'detrimental', 'inevitable', 'predominant'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: "a viable alternative" (một giải pháp thay thế khả thi) là collocation đắt giá trong Writing Task 2.',
              'Sai: "detrimental" nghĩa là có hại, trái nghĩa.',
              'Sai: "inevitable" (không thể tránh khỏi) không kết hợp tự nhiên kiểu "an inevitable alternative".',
              'Sai: "predominant" (chiếm ưu thế) không đúng nghĩa "khả thi".'
            ],
            ruleSummary: 'a viable alternative / option / solution.',
            ieltsTip: 'Dùng "viable" thay cho "possible" ở bài viết trình độ C1/C2.'
          },
          {
            id: 't4-q8',
            category: 'grammar',
            topic: 'Only when (đảo ngữ mệnh đề chính)',
            prompt: 'Only when learners review errors systematically _____ long-term mastery.',
            options: [
              'do they achieve',
              'they achieve',
              'did they achieve',
              'do learners achieved'
            ],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: Mệnh đề phụ "Only when learners review..." giữ nguyên trật tự bình thường; mệnh đề chính phải đảo trợ động từ ở hiện tại đơn "do they achieve".',
              'Sai: Thiếu đảo ngữ ở mệnh đề chính.',
              'Sai: Mệnh đề "Only when" đang chia hiện tại ("review"), không thể tự dưng chuyển quá khứ "did".',
              'Sai: Đã có "do" thì động từ phải giữ nguyên thể ("achieve"), không thêm "-ed".'
            ],
            ruleSummary: 'Only when + [S + V bình thường], + [trợ động từ + S + V].',
            ieltsTip: 'Rất nhiều thí sinh đảo nhầm ở ngay mệnh đề "when" — hãy nhớ luôn đảo ở mệnh đề chính phía sau!'
          }
        ]
      }
    },
    {
      id: 5,
      code: 'GĐ 5',
      title: 'Chinh phục IELTS 8.0+',
      bandRange: 'Band 7.5 – 8.5',
      cefr: 'C1 – C2',
      description: 'Hoàn thiện độ sắc bén Band 8.0+: Subjunctive (Thức giả định), Mixed Conditionals, Nominalisation (Danh từ hóa), từ vựng sắc thái C2 và tránh bẫy Band 7.0.',
      chapters: [
        {
          id: 'ch-5-1',
          stageId: 5,
          code: 'Chương 5.1',
          title: 'Cấu trúc Band 8.0+: Subjunctive, Mixed Conditionals & Nominalisation',
          estimatedMins: 40,
          grammar: {
            overview: 'Sự khác biệt giữa Band 7.0 và 8.0–8.5 nằm ở sự súc tích và kiểm soát tuyệt đối cấu trúc câu: **Danh từ hóa (Nominalisation)** giúp văn cô đọng, **Thức giả định (Subjunctive)** tạo sắc thái trang trọng, và **Điều kiện hỗn hợp (Mixed Conditionals)** liên kết quá khứ với hiện tại một cách tinh tế.',
            sections: [
              {
                title: '1. Thức giả định (Mandative Subjunctive)',
                formula: 'It is imperative/vital/essential/crucial that + S + (should) + V(nguyên thể không chia)   |   insist/recommend/propose that + S + V(bare)',
                explanation: 'Ngay cả khi chủ ngữ là số ít (the government / he / she), động từ sau "that" vẫn GIỮ NGUYÊN THỂ (không thêm "s", không đổi "is" thành "was" — nếu bị động dùng "be + V3").',
                examples: [
                  { en: 'It is imperative that the government invest in preventive healthcare.', vi: 'Điều cấp thiết là chính phủ phải đầu tư vào y tế dự phòng. ("invest" không thêm s!)' },
                  { en: 'Experts recommend that strict standards be enforced immediately.', vi: 'Các chuyên gia khuyến nghị các tiêu chuẩn nghiêm ngặt phải được thực thi ngay. (dùng "be enforced")' }
                ]
              },
              {
                title: '2. Điều kiện hỗn hợp (Mixed Conditionals)',
                formula: 'Loại 3 → 2: If + had V3 (quá khứ), S + would + V (kết quả ở HIỆN TẠI)',
                explanation: 'Dùng khi nguyên nhân nằm ở quá khứ nhưng hậu quả vẫn tồn tại ngay lúc này (dấu hiệu: now, today, currently).',
                examples: [
                  { en: 'If cities had planned green belts decades ago, urban heat would be far milder today.', vi: 'Nếu các thành phố đã quy hoạch vành đai xanh từ nhiều thập kỷ trước, nắng nóng đô thị hôm nay đã dịu hơn nhiều.' }
                ]
              },
              {
                title: '3. Danh từ hóa (Nominalisation)',
                formula: 'Đổi cụm động từ rườm rà → cụm danh từ cô đọng (people consume more → rising consumption)',
                explanation: 'Đây là đặc trưng nổi bật nhất của văn bản học thuật C2 và các bài IELTS Writing Band 8.5.',
                examples: [
                  { en: 'The rapid proliferation of smartphones has reshaped human attention.', vi: 'Sự bùng nổ nhanh chóng của điện thoại thông minh đã tái định hình sự tập trung của con người.' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "It is vital that he submits the report." → Đúng: "It is vital that he submit the report." (Subjunctive không thêm -s).',
              'Sai: "If I hadn\'t missed the bus, I would have been here now." → Đúng: "If I hadn\'t missed the bus, I would be here now." (Có "now" ở kết quả hiện tại → dùng would + V).'
            ]
          },
          vocab: [
            { word: 'imperative', ipa: '/ɪmˈper.ə.tɪv/', pos: 'adj', meaning: 'cấp thiết, bắt buộc', example: 'It is imperative that action be taken promptly.', exampleVi: 'Điều cấp thiết là phải hành động kịp thời.', band8Upgrade: 'paramount / indispensable', collocations: ['it is imperative that', 'moral imperative'] },
            { word: 'proliferation', ipa: '/prəˌlɪf.əˈreɪ.ʃən/', pos: 'n', meaning: 'sự gia tăng/bùng nổ nhanh chóng', example: 'The proliferation of remote tools boosted flexibility.', exampleVi: 'Sự bùng nổ công cụ làm việc từ xa tăng tính linh hoạt.', band8Upgrade: 'rapid expansion', collocations: ['proliferation of technology'] },
            { word: 'nuanced', ipa: '/ˈnjuː.ɑːnst/', pos: 'adj', meaning: 'tinh tế, đa chiều, có sắc thái', example: 'A Band 8 essay requires a nuanced stance.', exampleVi: 'Một bài luận Band 8 đòi hỏi lập trường đa chiều.', band8Upgrade: 'measured / balanced', collocations: ['nuanced understanding', 'nuanced approach'] },
            { word: 'corroborate', ipa: '/kəˈrɒb.ə.reɪt/', pos: 'v', meaning: 'củng cố, xác thực (bằng chứng)', example: 'Recent data corroborates earlier findings.', exampleVi: 'Dữ liệu gần đây củng cố các phát hiện trước đó.', band8Upgrade: 'substantiate / validate', collocations: ['corroborate a claim', 'corroborate evidence'] },
            { word: 'ubiquitous', ipa: '/juːˈbɪk.wɪ.təs/', pos: 'adj', meaning: 'có mặt ở khắp mọi nơi', example: 'Smartphones have become ubiquitous in modern life.', exampleVi: 'Điện thoại thông minh đã có mặt khắp nơi trong đời sống hiện đại.', band8Upgrade: 'omnipresent / pervasive', collocations: ['ubiquitous presence', 'increasingly ubiquitous'] },
            { word: 'ameliorate', ipa: '/əˈmiː.li.ə.reɪt/', pos: 'v', meaning: 'cải thiện tình trạng xấu', example: 'Targeted grants help ameliorate housing stress.', exampleVi: 'Trợ cấp đúng mục tiêu giúp cải thiện áp lực nhà ở.', band8Upgrade: 'rectify / ease', collocations: ['ameliorate living conditions'] },
            { word: 'ramification', ipa: '/ˌræm.ɪ.fɪˈkeɪ.ʃən/', pos: 'n', meaning: 'hệ lụy sâu xa, phức tạp', example: 'Automation has profound social ramifications.', exampleVi: 'Tự động hóa mang lại những hệ lụy xã hội sâu xa.', band8Upgrade: 'far-reaching consequence', collocations: ['broader ramifications', 'economic ramifications'] },
            { word: 'unprecedented', ipa: '/ʌnˈpres.ɪ.den.tɪd/', pos: 'adj', meaning: 'chưa từng có tiền lệ', example: 'AI is evolving at an unprecedented pace.', exampleVi: 'AI đang phát triển với tốc độ chưa từng có tiền lệ.', band8Upgrade: 'unparalleled', collocations: ['unprecedented scale', 'unprecedented pace'] }
          ],
          quiz: [
            {
              id: 'q-5-1-1',
              category: 'grammar',
              topic: 'Mandative Subjunctive (Bị động)',
              prompt: 'Experts strongly recommend that all personal records _____ strictly protected.',
              options: ['are', 'be', 'were', 'being'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "are" là thì hiện tại thường; trong cấu trúc giả định sau "recommend that", động từ phải ở nguyên thể không chia ("be").',
                'Đúng: Thức giả định (Subjunctive) ở dạng bị động luôn là "be + V3/ed" ("be strictly protected"), không phụ thuộc số ít hay số nhiều.',
                'Sai: Không lùi thì quá khứ "were" trong mệnh đề kiến nghị hiện tại này.',
                'Sai: Không dùng "being" làm vị ngữ chính.'
              ],
              ruleSummary: 'recommend / insist / demand / imperative / vital + that + S + (should) + V(bare) / be + V3.',
              ieltsTip: 'Viết "...that measures be implemented" là một dấu ấn ngữ pháp C2 rất thanh lịch.'
            },
            {
              id: 'q-5-1-2',
              category: 'grammar',
              topic: 'Điều kiện hỗn hợp (Mixed Conditional)',
              prompt: 'If policymakers had invested in rail networks decades ago, road traffic _____ far less congested today.',
              options: ['would have been', 'will be', 'would be', 'was'],
              correctIndex: 2,
              optionExplanations: [
                'Sai: "would have been" chỉ kết quả TRONG QUÁ KHỨ. Ở đây có từ "today" chỉ kết quả hiện tại.',
                'Sai: "will be" là loại 1, sai với giả định không có thật trong quá khứ.',
                'Đúng: Mixed Conditional (3 → 2): nguyên nhân quá khứ ("had invested") → kết quả hiện tại ("today") dùng "would be".',
                'Sai: Thiếu "would" trong mệnh đề kết quả giả định.'
              ],
              ruleSummary: 'If + had V3 (quá khứ), S + would + V (kết quả hiện tại: now/today).',
              ieltsTip: 'Dùng Mixed Conditional khi phân tích hệ quả hiện tại từ các quyết định lịch sử trong Task 2.'
            },
            {
              id: 'q-5-1-3',
              category: 'grammar',
              topic: 'Thức giả định (Chủ động số ít)',
              prompt: 'It is imperative that every institution _____ transparent criteria.',
              options: ['publishes', 'publish', 'published', 'is publishing'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: Trong câu giả định "It is imperative that...", ngay cả chủ ngữ số ít "every institution" cũng KHÔNG thêm "-es/-s".',
                'Đúng: Thức giả định dùng động từ nguyên thể không chia: "publish".',
                'Sai: Không chia quá khứ đơn.',
                'Sai: Không dùng hiện tại tiếp diễn.'
              ],
              ruleSummary: 'It is imperative / crucial / essential that + S(bất kỳ) + V(nguyên thể).',
              ieltsTip: 'Người chấm Band 8.0–9.0 cực kỳ đánh giá cao việc kiểm soát chính xác thức giả định.'
            },
            {
              id: 'q-5-1-4',
              category: 'vocab',
              topic: 'Nominalisation & C2 Vocab',
              prompt: 'The rapid _____ of digital media has reshaped how young people consume news.',
              options: ['proliferate', 'proliferation', 'proliferating', 'prolific'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "proliferate" là động từ, không thể đứng giữa "The rapid" và "of".',
                'Đúng: Danh từ "proliferation" (sự bùng nổ/lan rộng nhanh chóng) giúp danh từ hóa câu văn súc tích.',
                'Sai: Dùng danh từ chuẩn "proliferation" tự nhiên và trang trọng hơn danh động từ "proliferating".',
                'Sai: "prolific" là tính từ (sáng tác nhiều / sung mãn), sai từ loại.'
              ],
              ruleSummary: 'The + Adj + Danh từ trừu tượng + of + N → kỹ thuật Nominalisation cốt lõi ở C2.',
              ieltsTip: 'Danh từ hóa giúp tăng mật độ thông tin (information density) đúng chất học thuật.'
            },
            {
              id: 'q-5-1-5',
              category: 'vocab',
              topic: 'C2 Academic Verbs',
              prompt: 'Independent surveys clearly _____ the ministry\'s claim about falling unemployment.',
              options: ['corroborate', 'ameliorate', 'undermine', 'hinder'],
              correctIndex: 0,
              optionExplanations: [
                'Đúng: "corroborate a claim" = củng cố / xác thực một tuyên bố bằng bằng chứng độc lập.',
                'Sai: "ameliorate" nghĩa là cải thiện tình huống xấu (như đói nghèo, điều kiện sống), không đi với "claim".',
                'Sai: "undermine" là làm suy yếu (ngược với ý xác thực của "clearly").',
                'Sai: "hinder" là cản trở, sai nghĩa.'
              ],
              ruleSummary: 'corroborate / substantiate a claim, hypothesis, finding.',
              ieltsTip: 'Động từ này xuất hiện dày đặc trong IELTS Reading Passage 3.'
            }
          ]
        },
        {
          id: 'ch-5-2',
          stageId: 5,
          code: 'Chương 5.2',
          title: 'Từ vựng sắc thái C2 & Tránh bẫy Band 7.0',
          estimatedMins: 35,
          grammar: {
            overview: 'Rất nhiều thí sinh kẹt ở Band 7.0 vì **cố dùng từ to tát sai ngữ cảnh** hoặc **lạm dụng linking words máy móc** (Firstly, Moreover, In conclusion ở đầu mọi câu). Band 8.0+ ưu tiên sự chính xác tuyệt đối về sắc thái (nuance) và liên kết tự nhiên (referencing).',
            sections: [
              {
                title: '1. Tránh bẫy đồng nghĩa sai ngữ cảnh',
                formula: 'big problem ≠ gigantic/colossal problem  |  good idea ≠ scrumptious idea  |  stop = curb (tệ nạn) vs halt (tiến trình)',
                explanation: 'Mỗi từ C2 đều có phạm vi kết hợp riêng (register & collocation). Ví dụ: "myriad" đi với danh từ số nhiều không cần "of" (hoặc "a myriad of"), "dearth of" chỉ dùng cho sự thiếu hụt trầm trọng, "deleterious" luôn mang nghĩa tác hại.',
                examples: [
                  { en: 'Cities face a dearth of affordable housing.', vi: 'Các thành phố đối mặt với sự khan hiếm nhà ở giá phải chăng.' },
                  { en: 'Governments must curb plastic consumption.', vi: 'Chính phủ phải kiềm chế tiêu thụ nhựa.' }
                ]
              },
              {
                title: '2. Liên kết ẩn (Referencing) thay vì nhồi nhét "Moreover / Furthermore"',
                formula: 'This trend...  |  Such measures...  |  The former ... the latter...  |  This, in turn, ...',
                explanation: 'Giám khảo Band 8.0 đánh giá Coherence & Cohesion qua khả năng nối câu bằng đại từ chỉ định ("this shift", "such policies") chứ không phải mật độ từ nối cơ học.',
                examples: [
                  { en: 'Tuition fees rose sharply. This trend, in turn, discouraged low-income applicants.', vi: 'Học phí tăng mạnh. Xu hướng này, đến lượt nó, đã làm nản lòng thí sinh thu nhập thấp.' }
                ]
              },
              {
                title: '3. Phân biệt "The former ... the latter" & "Complement vs Compliment"',
                formula: 'the former = cái nhắc trước  |  the latter = cái nhắc sau   |   complement (bổ sung cho hoàn hảo) vs compliment (lời khen)',
                explanation: 'Cặp "the former / the latter" cực gọn để tránh lặp danh từ dài ở Writing Task 2.',
                examples: [
                  { en: 'Both books and videos aid learning; the former builds depth, while the latter adds clarity.', vi: 'Cả sách lẫn video đều hỗ trợ học; cái trước xây chiều sâu, cái sau tăng sự rõ ràng.' }
                ]
              }
            ],
            commonTraps: [
              'Sai: "The government gave him a complement." → Đúng: "compliment" (lời khen). "Complement" nghĩa là bổ trợ cho nhau.',
              'Sai: "In my opinion, I think that..." → Đúng: Chỉ chọn 1: "In my opinion, ..." hoặc "I contend that..." (tránh lặp ý dư thừa).'
            ]
          },
          vocab: [
            { word: 'dearth', ipa: '/dɜːθ/', pos: 'n', meaning: 'sự khan hiếm, thiếu hụt', example: 'There is a dearth of reliable local data.', exampleVi: 'Đang có sự khan hiếm dữ liệu địa phương đáng tin cậy.', band8Upgrade: 'scarcity / paucity', collocations: ['a dearth of'] },
            { word: 'curb', ipa: '/kɜːb/', pos: 'v', meaning: 'kiềm chế, hạn chế điều xấu', example: 'High taxes may curb tobacco use.', exampleVi: 'Thuế cao có thể kiềm chế việc sử dụng thuốc lá.', band8Upgrade: 'restrain / rein in', collocations: ['curb inflation', 'curb emissions'] },
            { word: 'pragmatic', ipa: '/præɡˈmæt.ɪk/', pos: 'adj', meaning: 'thực tế, thực dụng theo hướng hiệu quả', example: 'We need a pragmatic solution, not slogans.', exampleVi: 'Chúng ta cần giải pháp thực tế, không phải khẩu hiệu.', band8Upgrade: 'grounded / practical', collocations: ['pragmatic approach', 'pragmatic compromise'] },
            { word: 'ephemeral', ipa: '/ɪˈfem.ər.əl/', pos: 'adj', meaning: 'phù du, chóng tàn, nhất thời', example: 'Viral fame is often ephemeral.', exampleVi: 'Sự nổi tiếng trên mạng thường chỉ nhất thời.', band8Upgrade: 'fleeting / transient', collocations: ['ephemeral trend', 'ephemeral nature'] },
            { word: 'complement', ipa: '/ˈkɒm.plɪ.ment/', pos: 'v / n', meaning: 'bổ sung, bổ trợ cho hoàn chỉnh', example: 'Audio drills complement written exercises.', exampleVi: 'Bài nghe bổ trợ cho bài tập viết.', band8Upgrade: 'reinforce / augment', collocations: ['complement each other'] },
            { word: 'pivotal', ipa: '/ˈpɪv.ə.təl/', pos: 'adj', meaning: 'then chốt, xoay chuyển cục diện', example: 'Early literacy plays a pivotal role in success.', exampleVi: 'Khả năng đọc viết sớm đóng vai trò then chốt.', band8Upgrade: 'cornerstone / decisive', collocations: ['pivotal role', 'pivotal moment'] },
            { word: 'pervasive', ipa: '/pəˈveɪ.sɪv/', pos: 'adj', meaning: 'lan tỏa sâu rộng (thường hơi tiêu cực)', example: 'Social media has a pervasive influence on youth.', exampleVi: 'Mạng xã hội có ảnh hưởng sâu rộng tới giới trẻ.', band8Upgrade: 'far-reaching / omnipresent', collocations: ['pervasive influence', 'pervasive issue'] },
            { word: 'bolster', ipa: '/ˈbəʊl.stər/', pos: 'v', meaning: 'củng cố, tăng cường mạnh mẽ', example: 'Clear examples bolster your main argument.', exampleVi: 'Ví dụ rõ ràng củng cố lập luận chính của bạn.', band8Upgrade: 'fortify / reinforce', collocations: ['bolster confidence', 'bolster the economy'] }
          ],
          quiz: [
            {
              id: 'q-5-2-1',
              category: 'vocab',
              topic: 'Cặp từ complement vs compliment',
              prompt: 'Online flashcards effectively _____ classroom instruction by reinforcing memory.',
              options: ['compliment', 'complement', 'compromise', 'complicate'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "compliment" (có chữ "i") nghĩa là khen ngợi ai đó.',
                'Đúng: "complement" (có chữ "e") nghĩa là bổ trợ cho nhau để hoàn chỉnh hơn.',
                'Sai: "compromise" là thỏa hiệp hoặc làm suy yếu.',
                'Sai: "complicate" là làm phức tạp hóa, trái nghĩa với ý hỗ trợ.'
              ],
              ruleSummary: 'complEment = completE (bổ sung cho hoàn chỉnh). complIment = I like (lời khen).',
              ieltsTip: 'Mẹo nhớ cực nhanh chữ E trong complement giống chữ E trong complete.'
            },
            {
              id: 'q-5-2-2',
              category: 'vocab',
              topic: 'Từ vựng C2 (dearth)',
              prompt: 'Despite rapid funding increases, remote schools still face a _____ of qualified teachers.',
              options: ['dearth', 'proliferation', 'surplus', 'catalyst'],
              correctIndex: 0,
              optionExplanations: [
                'Đúng: "a dearth of" nghĩa là sự thiếu hụt/khan hiếm nghiêm trọng — khớp với vế tương phản "Despite rapid funding increases".',
                'Sai: "proliferation" là sự bùng nổ/tăng nhanh — mâu thuẫn với từ "Despite".',
                'Sai: "surplus" nghĩa là sự dư thừa — trái nghĩa.',
                'Sai: "catalyst" là chất xúc tác, sai nghĩa và không đi kiểu này.'
              ],
              ruleSummary: 'a dearth / scarcity / paucity of = sự khan hiếm thiếu hụt.',
              ieltsTip: 'Thay "lack of" (lặp đi lặp lại) bằng "a dearth of" hoặc "a shortfall in" ở Band 8.0+.'
            },
            {
              id: 'q-5-2-3',
              category: 'grammar',
              topic: 'The former / the latter',
              prompt: 'Between passive reading and active recall, _____ yields far stronger long-term retention.',
              options: ['the former', 'the latter', 'each other', 'which'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "the former" chỉ đối tượng nhắc ĐẦU TIÊN ("passive reading" — cách học thụ động kém hiệu quả hơn).',
                'Đúng: "the latter" chỉ đối tượng nhắc THỨ HAI ("active recall" — gợi nhớ chủ động mới giúp nhớ lâu vượt trội).',
                'Sai: "each other" là đại từ tương hỗ (lẫn nhau), không làm chủ ngữ ở đây.',
                'Sai: "which" không tạo mệnh đề độc lập hoàn chỉnh.'
              ],
              ruleSummary: 'the former = cái thứ nhất | the latter = cái thứ hai (dùng khi có đúng 2 đối tượng).',
              ieltsTip: 'Dùng "the former / the latter" chỉ khi ngay trước đó có ĐÚNG 2 danh từ để tránh gây mơ hồ cho giám khảo.'
            },
            {
              id: 'q-5-2-4',
              category: 'vocab',
              topic: 'Sắc thái C2 (ephemeral)',
              prompt: 'Trends driven purely by social media hype tend to be _____, fading within weeks.',
              options: ['pivotal', 'ephemeral', 'pragmatic', 'ubiquitous'],
              correctIndex: 1,
              optionExplanations: [
                'Sai: "pivotal" là then chốt, quan trọng lâu dài — ngược với "fading within weeks".',
                'Đúng: "ephemeral" nghĩa là ngắn ngủi, chóng tàn — khớp chính xác với gợi ý "fading within weeks".',
                'Sai: "pragmatic" là thực tế, không miêu tả thời gian tồn tại.',
                'Sai: "ubiquitous" là có mặt khắp nơi, không nói về sự tan biến nhanh.'
              ],
              ruleSummary: 'ephemeral / fleeting / transient = ngắn ngủi, nhất thời.',
              ieltsTip: 'Đọc câu để bắt manh mối ngữ cảnh ("fading within weeks") là chiến thuật vàng ở IELTS Reading Passage 3.'
            },
            {
              id: 'q-5-2-5',
              category: 'vocab',
              topic: 'Collocation C2 (bolster)',
              prompt: 'Citing empirical case studies will significantly _____ the credibility of your essay.',
              options: ['bolster', 'curb', 'erode', 'neglect'],
              correctIndex: 0,
              optionExplanations: [
                'Đúng: "bolster credibility / argument / economy" nghĩa là củng cố mạnh mẽ độ tin cậy.',
                'Sai: "curb" nghĩa là kiềm chế/hạn chế (thường đi với điều tiêu cực).',
                'Sai: "erode" nghĩa là làm xói mòn (ngược nghĩa hoàn toàn).',
                'Sai: "neglect" nghĩa là bỏ bê, sai nghĩa.'
              ],
              ruleSummary: 'bolster / fortify / substantiate + argument / credibility / confidence.',
              ieltsTip: 'Thay "make stronger" bằng "bolster" hoặc "reinforce" để nâng cấp động từ chính.'
            }
          ]
        }
      ],
      checkpointTest: {
        id: 'test-stage-5',
        stageId: 5,
        title: 'Kiểm tra Giai đoạn 5: Chinh phục IELTS 8.0+ (Band 7.5 → 8.5)',
        description: '8 câu tổng hợp chuẩn C1–C2: Subjunctive, Mixed Conditionals, Nominalisation, Referencing & sắc thái từ vựng Band 8.0+.',
        passScore: 75,
        timeLimitMins: 12,
        questions: [
          {
            id: 't5-q1',
            category: 'grammar',
            topic: 'Mandative Subjunctive',
            prompt: 'The committee insisted that the final draft _____ submitted before Friday.',
            options: ['is', 'was', 'be', 'being'],
            correctIndex: 2,
            optionExplanations: [
              'Sai: Sau "insist that", thức giả định trang trọng không chia "is".',
              'Sai: Dù động từ chính là "insisted", thức giả định vẫn luôn dùng dạng nguyên thể "be".',
              'Đúng: "insist that + S + be + V3" là công thức chuẩn Subjunctive bị động.',
              'Sai: "being" không làm động từ chia trong mệnh đề "that".'
            ],
            ruleSummary: 'insist / demand / propose / urge + that + S + (should) + V(bare) / be V3.',
            ieltsTip: 'Sử dụng 1 lần chính xác trong Task 2 thể hiện trình độ ngữ pháp học thuật xuất sắc.'
          },
          {
            id: 't5-q2',
            category: 'grammar',
            topic: 'Mixed Conditional (3 → 2)',
            prompt: 'Had she not kept a detailed mistake log, she _____ Band 8.0 so confidently today.',
            options: ['wouldn\'t hold', 'won\'t hold', 'hadn\'t held', 'wouldn\'t have held'],
            correctIndex: 0,
            optionExplanations: [
              'Đúng: Đảo ngữ điều kiện loại 3 ở vế đầu ("Had she not kept" = "If she had not kept") kết hợp kết quả hiện tại ("today") → "wouldn\'t hold".',
              'Sai: "won\'t hold" sai loại câu điều kiện.',
              'Sai: Không dùng QKHT ở mệnh đề kết quả.',
              'Sai: Vế chính có từ "today" nên mang nghĩa kết quả hiện tại (loại 2), không phải quá khứ (loại 3).'
            ],
            ruleSummary: 'Đảo ngữ loại 3 → 2: Had + S + (not) V3, S + would + V (now/today).',
            ieltsTip: 'Đây là cấu trúc kết hợp Đảo ngữ + Điều kiện hỗn hợp chuẩn Band 8.5.'
          },
          {
            id: 't5-q3',
            category: 'vocab',
            topic: 'C2 Vocab (ubiquitous)',
            prompt: 'With cloud platforms becoming _____, private local-first apps stand out for privacy.',
            options: ['ephemeral', 'ubiquitous', 'pragmatic', 'unprecedented'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "ephemeral" (nhất thời/chóng tàn) không phù hợp mô tả sự phủ sóng của nền tảng đám mây.',
              'Đúng: "ubiquitous" nghĩa là có mặt ở khắp nơi (phổ biến toàn cầu).',
              'Sai: "pragmatic" là thực tế, sai nghĩa ở đây.',
              'Sai: "unprecedented" (chưa từng có tiền lệ) thường đi kèm danh từ sự kiện/tốc độ, kém chuẩn hơn "ubiquitous" khi nói sự phổ biến khắp nơi.'
            ],
            ruleSummary: 'ubiquitous = hiện diện khắp nơi (synonym: omnipresent, pervasive).',
            ieltsTip: 'Phân biệt: "ubiquitous" (khắp nơi, trung tính) vs "pervasive" (lan tỏa sâu, thường mang sắc thái tiêu cực).'
          },
          {
            id: 't5-q4',
            category: 'vocab',
            topic: 'Complement vs Compliment',
            prompt: 'Statistical rigor should _____ qualitative storytelling in research papers.',
            options: ['compliment', 'complement', 'curb', 'undermine'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "compliment" nghĩa là khen ngợi — vô nghĩa với số liệu thống kê.',
              'Đúng: "complement" nghĩa là bổ sung, hoàn thiện lẫn nhau.',
              'Sai: "curb" là kiềm chế điều xấu.',
              'Sai: "undermine" là làm suy yếu.'
            ],
            ruleSummary: 'complement (bổ trợ) ≠ compliment (lời khen).',
            ieltsTip: 'Rất hay xuất hiện trong các câu hỏi bẫy chính tả và từ vựng học thuật.'
          },
          {
            id: 't5-q5',
            category: 'vocab',
            topic: 'C2 Vocab (ameliorate)',
            prompt: 'Expanding public childcare can help _____ the financial strain on young families.',
            options: ['exacerbate', 'ameliorate', 'corroborate', 'proliferate'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "exacerbate" là làm trầm trọng thêm áp lực — ngược nghĩa với mở rộng dịch vụ giữ trẻ công cộng.',
              'Đúng: "ameliorate" nghĩa là cải thiện/giảm nhẹ một tình trạng khó khăn (tương tự alleviate).',
              'Sai: "corroborate" là xác thực bằng chứng/luận điểm.',
              'Sai: "proliferate" là nội động từ (tự bùng nổ), không nhận tân ngữ "strain".'
            ],
            ruleSummary: 'ameliorate = alleviate / ease (giảm nhẹ tình trạng xấu).',
            ieltsTip: 'Ghi nhớ nhóm từ đồng nghĩa giảm nhẹ: mitigate, alleviate, ameliorate.'
          },
          {
            id: 't5-q6',
            category: 'vocab',
            topic: 'C2 Vocab (dearth)',
            prompt: 'A persistent _____ of green spaces may compromise residents\' mental well-being.',
            options: ['proliferation', 'dearth', 'catalyst', 'ramification'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: Sự bùng nổ không gian xanh không thể làm hại sức khỏe tinh thần.',
              'Đúng: "a dearth of" (sự khan hiếm/thiếu hụt kéo dài) gây tổn hại đến sức khỏe tinh thần.',
              'Sai: "catalyst" là chất xúc tác.',
              'Sai: "ramification" là hệ quả phức tạp.'
            ],
            ruleSummary: 'dearth / scarcity / paucity of + N.',
            ieltsTip: 'Cặp "persistent dearth" + "compromise well-being" thể hiện collocation C2 tự nhiên.'
          },
          {
            id: 't5-q7',
            category: 'grammar',
            topic: 'Referencing (the former / the latter)',
            prompt: 'We weighed cost reduction against product durability; _____ proved far more vital to retention.',
            options: ['the former', 'the latter', 'what', 'which'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "the former" là "cost reduction" (giảm giá). Câu nhấn mạnh yếu tố giữ chân khách hàng lâu dài (durability).',
              'Đúng: "the latter" chỉ đối tượng nhắc thứ hai ("product durability" — độ bền sản phẩm).',
              'Sai: Sai chức năng ngữ pháp.',
              'Sai: Không dùng "which" đầu câu độc lập sau dấu chấm phẩy.'
            ],
            ruleSummary: 'A and B: the former (= A), the latter (= B).',
            ieltsTip: 'Giúp tránh lặp cụm danh từ dài và tăng điểm Coherence & Cohesion.'
          },
          {
            id: 't5-q8',
            category: 'vocab',
            topic: 'Pragmatic vs Ephemeral',
            prompt: 'Rather than chasing utopian ideals, policymakers must adopt a _____ approach.',
            options: ['ephemeral', 'pragmatic', 'detrimental', 'redundant'],
            correctIndex: 1,
            optionExplanations: [
              'Sai: "ephemeral" là ngắn ngủi, chóng tàn, không đối lập với "utopian ideals" (lý tưởng không tưởng).',
              'Đúng: "pragmatic" (thực tế, dựa trên hiệu quả khả thi) đối lập hoàn hảo với "utopian ideals".',
              'Sai: "detrimental" nghĩa là có hại.',
              'Sai: "redundant" nghĩa là dư thừa, không cần thiết.'
            ],
            ruleSummary: 'pragmatic approach / solution ↔ idealistic / utopian vision.',
            ieltsTip: 'Tạo độ tương phản rõ ràng trong câu mở đoạn giúp lập luận sắc bén ở Band 8.0–8.5.'
          }
        ]
      }
    }
  ];

  window.LexiApp.CURRICULUM.stages.push(...stages4to5);

  // 10-question progressive Placement Test (2 per stage, Band 1.0 → 8.5)
  window.LexiApp.PLACEMENT_TEST = {
    id: 'test-placement',
    title: 'Kiểm tra Đầu vào (Placement Test 0 → 8.5)',
    description: '10 câu phân tầng từ mất gốc (A1) đến nâng cao (C2) để ước tính Band hiện tại và gợi ý giai đoạn bắt đầu phù hợp nhất cho bạn.',
    passScore: 60,
    timeLimitMins: 12,
    questions: [
      {
        id: 'pl-1', stageLevel: 1, category: 'grammar', topic: 'Band 1.5 — To Be & Mạo từ',
        prompt: 'My uncle is _____ honest man and he _____ a small bakery.',
        options: ['a / own', 'an / owns', 'an / own', 'a / owns'],
        correctIndex: 1,
        optionExplanations: [
          'Sai: "honest" có chữ "h" câm nên phải dùng "an"; ngoài ra "he" cần chia "owns".',
          'Đúng: "honest" đọc /ˈɒn.ɪst/ (âm đầu nguyên âm → "an"), chủ ngữ số ít "he" → "owns".',
          'Sai: Thiếu "-s" cho động từ "owns" theo chủ ngữ số ít "he".',
          'Sai: "honest" bắt đầu bằng nguyên âm khi phát âm nên không dùng "a".'
        ],
        ruleSummary: 'Chọn a/an theo âm phát âm; Hiện tại đơn với He/She/It thêm -s/-es.',
        ieltsTip: 'Đây là bước kiểm tra nền móng A1 quan trọng nhất.'
      },
      {
        id: 'pl-2', stageLevel: 1, category: 'grammar', topic: 'Band 2.5 — Quá khứ đơn phủ định',
        prompt: 'She didn\'t _____ the email because her laptop broke.',
        options: ['sent', 'sends', 'send', 'sending'],
        correctIndex: 2,
        optionExplanations: [
          'Sai: Đã có trợ động từ "didn\'t" gánh thì quá khứ nên không dùng "sent".',
          'Sai: Không chia "-s" sau "didn\'t".',
          'Đúng: Cấu trúc phủ định quá khứ đơn: didn\'t + V(nguyên thể) → "send".',
          'Sai: Không dùng V-ing sau "didn\'t".'
        ],
        ruleSummary: 'S + didn\'t + V(nguyên thể).',
        ieltsTip: 'Đừng lặp quá khứ hai lần trong câu phủ định.'
      },
      {
        id: 'pl-3', stageLevel: 2, category: 'grammar', topic: 'Band 3.5 — Hiện tại hoàn thành',
        prompt: 'I have studied English _____ five years, and I still practice every evening.',
        options: ['since', 'ago', 'for', 'during'],
        correctIndex: 2,
        optionExplanations: [
          'Sai: "since" đi với mốc thời điểm bắt đầu (since 2021). "five years" là khoảng thời gian.',
          'Sai: "ago" đứng sau khoảng thời gian và dùng với Quá khứ đơn.',
          'Đúng: "for + khoảng thời gian" đi với thì Hiện tại hoàn thành.',
          'Sai: "during" không đi với tổng độ dài thời gian kiểu này.'
        ],
        ruleSummary: 'for + khoảng thời gian | since + mốc thời gian.',
        ieltsTip: 'Biết dùng "have + V3 + for/since" là mốc rõ rệt để bước lên Band 4.0+.'
      },
      {
        id: 'pl-4', stageLevel: 2, category: 'grammar', topic: 'Band 4.5 — Modal Verbs',
        prompt: 'The tickets are free, so students _____ pay anything.',
        options: ['mustn\'t', 'don\'t have to', 'can\'t', 'wouldn\'t'],
        correctIndex: 1,
        optionExplanations: [
          'Sai: "mustn\'t" nghĩa là bị cấm, sai nghĩa khi vé miễn phí.',
          'Đúng: "don\'t have to" = không cần thiết / không bắt buộc.',
          'Sai: "can\'t" nghĩa là không thể / không được phép.',
          'Sai: "wouldn\'t" diễn tả giả định, không hợp ngữ cảnh quy định hiện tại.'
        ],
        ruleSummary: 'mustn\'t (cấm) ≠ don\'t have to (không cần thiết).',
        ieltsTip: 'Phân biệt sắc thái động từ khuyết thiếu rất hữu ích trong Reading True/False/Not Given.'
      },
      {
        id: 'pl-5', stageLevel: 3, category: 'grammar', topic: 'Band 5.5 — Although vs Despite',
        prompt: '_____ the steep difficulty curve, he completed Stage 3 ahead of schedule.',
        options: ['Although', 'Even though', 'Despite', 'Despite of'],
        correctIndex: 2,
        optionExplanations: [
          'Sai: "Although" cần theo sau là mệnh đề (S + V).',
          'Sai: "Even though" cần theo sau là mệnh đề (S + V).',
          'Đúng: "Despite" đi trực tiếp với cụm danh từ "the steep difficulty curve" không có "of".',
          'Sai: Tuyệt đối không có cụm "Despite of".'
        ],
        ruleSummary: 'Despite + N/V-ing | Although + S + V.',
        ieltsTip: 'Lỗi sai "Despite of" là lỗi kinh điển của ngưỡng Band 5.0–6.0.'
      },
      {
        id: 'pl-6', stageLevel: 3, category: 'grammar', topic: 'Band 6.0 — Bị động & Nội động từ',
        prompt: 'The unexpected outage _____ early this morning before engineers arrived.',
        options: ['was happened', 'was occurred', 'occurred', 'has occurred'],
        correctIndex: 2,
        optionExplanations: [
          'Sai: "happen" là nội động từ, không chia bị động.',
          'Sai: "occur" là nội động từ, không chia bị động.',
          'Đúng: Mốc quá khứ đóng kín "early this morning" + động từ chủ động "occurred".',
          'Sai: Vế sau "before engineers arrived" khóa ngữ cảnh ở quá khứ đơn.'
        ],
        ruleSummary: 'Nội động từ (occur, happen, rise, fall) không bao giờ dùng bị động.',
        ieltsTip: 'Kiểm soát bị động là điều kiện bắt buộc để vượt ngưỡng Band 6.0.'
      },
      {
        id: 'pl-7', stageLevel: 4, category: 'grammar', topic: 'Band 6.5 — Đảo ngữ',
        prompt: 'Never before _____ such consistent effort in her language studies.',
        options: ['she has shown', 'has she shown', 'did she showed', 'she showed'],
        correctIndex: 1,
        optionExplanations: [
          'Sai: Thiếu đảo trợ động từ khi "Never before" đứng đầu câu.',
          'Đúng: "Never before + has + S + V3" là cấu trúc đảo ngữ hoàn chỉnh.',
          'Sai: Đã có "did" không được chia quá khứ "showed".',
          'Sai: Thiếu đảo ngữ.'
        ],
        ruleSummary: 'Never / Rarely / Seldom + trợ động từ + S + V.',
        ieltsTip: 'Dùng 1 câu đảo ngữ chuẩn xác làm sáng bừng đoạn văn Band 7.0–7.5.'
      },
      {
        id: 'pl-8', stageLevel: 4, category: 'vocab', topic: 'Band 7.0 — Academic Collocation',
        prompt: 'Rising tuition costs could _____ existing inequalities in higher education.',
        options: ['mitigate', 'exacerbate', 'foster', 'alleviate'],
        correctIndex: 1,
        optionExplanations: [
          'Sai: "mitigate" là giảm nhẹ — ngược nghĩa.',
          'Đúng: "exacerbate existing inequalities" = làm trầm trọng thêm bất bình đẳng hiện hữu.',
          'Sai: "foster" dùng cho điều tích cực (tăng trưởng, sáng tạo).',
          'Sai: "alleviate" là xoa dịu/giảm bớt, ngược nghĩa.'
        ],
        ruleSummary: 'exacerbate (làm trầm trọng thêm) ↔ mitigate / alleviate (giảm nhẹ).',
        ieltsTip: 'Từ vựng C1 đúng ngữ cảnh quyết định điểm Lexical Resource Band 7.0+.'
      },
      {
        id: 'pl-9', stageLevel: 5, category: 'grammar', topic: 'Band 8.0 — Mandative Subjunctive',
        prompt: 'The board urged that transparency guidelines _____ implemented across all departments.',
        options: ['are', 'were', 'be', 'being'],
        correctIndex: 2,
        optionExplanations: [
          'Sai: Không dùng "are" trong thức giả định sau "urge that".',
          'Sai: Không lùi thì quá khứ "were" trong mệnh đề giả định bị động.',
          'Đúng: "urge that + S + be + V3" là cấu trúc thức giả định chuẩn C2.',
          'Sai: "being" không làm động từ chính.'
        ],
        ruleSummary: 'urge / recommend / insist + that + S + V(bare) / be + V3.',
        ieltsTip: 'Cấu trúc hiếm và chính xác giúp mở khóa điểm Grammatical Range Band 8.0–9.0.'
      },
      {
        id: 'pl-10', stageLevel: 5, category: 'vocab', topic: 'Band 8.5 — C2 Precision',
        prompt: 'Short-lived viral slogans are largely _____, whereas structural reforms endure.',
        options: ['ephemeral', 'ubiquitous', 'pragmatic', 'pivotal'],
        correctIndex: 0,
        optionExplanations: [
          'Đúng: "ephemeral" (ngắn ngủi, chóng tàn) đối lập hoàn hảo với "endure" (tồn tại bền lâu).',
          'Sai: "ubiquitous" là có mặt khắp nơi, không đối lập với "endure".',
          'Sai: "pragmatic" là thực tế, không tương phản trực tiếp với "endure".',
          'Sai: "pivotal" là then chốt, không khớp với "short-lived".'
        ],
        ruleSummary: 'ephemeral (nhất thời) ↔ enduring (bền lâu).',
        ieltsTip: 'Hiểu sắc thái đối lập tinh tế là dấu ấn của thí sinh Band 8.5.'
      }
    ]
  };
})();
