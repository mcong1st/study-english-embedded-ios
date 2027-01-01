window.LexiApp = window.LexiApp || {};
window.LexiApp.IELTS_FULL = window.LexiApp.IELTS_FULL || { listening: [], reading: [] };

// IELTS Academic Full Listening — 40 questions (4 Sections × 10 questions · 30 minutes)
(function () {
  const L = window.LexiApp.IELTS_FULL.listening;
  function addSection(sectionNum, startNum, title, script, qs, stageLevel) {
    qs.forEach((q, i) => {
      L.push({
        id: `ielts-l-${startNum + i}`,
        section: sectionNum,
        category: 'listening',
        topic: `Section ${sectionNum} · ${title}`,
        audioScript: script,
        prompt: `[Câu ${startNum + i} · Section ${sectionNum} — ${title}] ${q.prompt}`,
        options: q.options,
        correctIndex: q.correctIndex,
        optionExplanations: q.exps,
        ruleSummary: q.rule,
        ieltsTip: q.tip,
        stageLevel
      });
    });
  }

  // SECTION 1 (Q1-Q10): University Student Housing & Gym Registration
  addSection(1, 1, 'Đăng ký Ký túc xá & Phòng Gym',
    `Advisor: Good morning, Oakridge University Housing Office. How can I help you?\nStudent: Hi, I’m an incoming master’s student, Daniel Brooks. I’d like to reserve a single quiet room in Maple Hall starting September 15.\nAdvisor: Let me pull up availability. Oh—Maple Hall’s en-suite rooms are full, but we still have a single room with a shared kitchen on floor three for £165 per week, including heating and Wi-Fi.\nStudent: £165 works well for my budget. Could I spell my email? It’s d.brooks88@oakridge.example. Wait, does the fee also cover the campus gym?\nAdvisor: No, gym membership is separate. It’s normally £30 a month, though postgraduate students receive a 20% discount, bringing it down to £24.\nStudent: Great! Are there any rules about overnight guests or quiet hours?\nAdvisor: Quiet hours run from 11:00 P.M. to 7:00 A.M. daily. Guests may stay up to two nights per week if registered at reception before 6:00 P.M. One last thing—your £350 security deposit is due by August 28 by bank transfer, not cash. Oh, and orientation check-in begins at 10:00 A.M. at Gate B, across from the library.`,
    [
      {
        prompt: 'What kind of room does Daniel originally ask for?',
        options: ['A twin room near the gym', 'A single quiet room in Maple Hall', 'A studio apartment downtown', 'A family townhouse'],
        correctIndex: 1,
        exps: ['Sai: không xin phòng đôi.', 'Đúng: "reserve a single quiet room in Maple Hall".', 'Sai: không xin studio ngoài trung tâm.', 'Sai: không xin nhà gia đình.'],
        rule: 'Section 1 kiểm tra thông tin cá nhân & yêu cầu cụ thể ngay mở đầu.',
        tip: 'Ghi nhanh loại phòng + tên tòa nhà (single quiet / Maple Hall).'
      },
      {
        prompt: 'What is Daniel’s move-in date?',
        options: ['August 28', 'September 1', 'September 15', 'October 1'],
        correctIndex: 2,
        exps: ['Sai: 28/8 là hạn đóng tiền đặt cọc.', 'Sai: không nhắc 1/9.', 'Đúng: "starting September 15".', 'Sai: không nhắc 1/10.'],
        rule: 'Tách biệt rõ ngày đóng cọc (Aug 28) và ngày nhận phòng (Sept 15).',
        tip: 'IELTS Section 1 cực hay gài 2 ngày tháng gần nhau để kiểm tra sự tập trung.'
      },
      {
        prompt: 'Why can’t Daniel get an en-suite room in Maple Hall?',
        options: ['It is under renovation', 'It is fully booked', 'It is only for undergraduates', 'It lacks Wi-Fi'],
        correctIndex: 1,
        exps: ['Sai: không nhắc sửa chữa.', 'Đúng: "en-suite rooms are full".', 'Sai: không cấm học viên cao học.', 'Sai: giá đã bao gồm Wi-Fi.'],
        rule: 'Paraphrase: full = fully booked / no vacancies.',
        tip: 'Nghe kỹ các câu bắt đầu bằng "Oh—... are full, but...".'
      },
      {
        prompt: 'How much is the weekly rent for the available room?',
        options: ['£145', '£165', '£240', '£350'],
        correctIndex: 1,
        exps: ['Sai: không nhắc £145.', 'Đúng: "£165 per week, including heating and Wi-Fi".', 'Sai: không nhắc £240.', 'Sai: £350 là tiền đặt cọc (deposit).'],
        rule: 'Phân biệt đơn vị thời gian: per week (£165) vs one-time deposit (£350).',
        tip: 'Viết ngay đơn vị kèm số (£165/wk) khi nghe.'
      },
      {
        prompt: 'Which utility is included in the weekly rent?',
        options: ['Gym membership', 'Laundry tokens', 'Heating and Wi-Fi', 'Meal plans'],
        correctIndex: 2,
        exps: ['Sai: gym trả riêng.', 'Sai: không nhắc giặt ủi.', 'Đúng: "including heating and Wi-Fi".', 'Sai: không nhắc suất ăn.'],
        rule: 'Từ "including" liệt kê trực tiếp các quyền lợi trọn gói.',
        tip: 'Cảnh giác câu hỏi phủ định nối tiếp ngay sau ("does it cover gym? — No").'
      },
      {
        prompt: 'How much will Daniel pay monthly for the campus gym?',
        options: ['£20', '£24', '£30', '£35'],
        correctIndex: 1,
        exps: ['Sai: 20 là % giảm giá, không phải tiền.', 'Đúng: giảm 20% từ £30 còn £24/tháng.', 'Sai: £30 là giá gốc chưa giảm.', 'Sai: không nhắc £35.'],
        rule: 'Bẫy tự sửa số trong Section 1: nghe giá gốc £30 → ưu đãi sinh viên sau đại học còn £24.',
        tip: 'Luôn chờ hết câu giảm giá trước khi chốt con số!'
      },
      {
        prompt: 'When are quiet hours in effect?',
        options: ['9:00 P.M. to 6:00 A.M.', '10:00 P.M. to 7:00 A.M.', '11:00 P.M. to 7:00 A.M.', 'Midnight to 8:00 A.M.'],
        correctIndex: 2,
        exps: ['Sai: không phải 9 P.M.', 'Sai: 10 A.M. là giờ check-in định hướng.', 'Đúng: "11:00 P.M. to 7:00 A.M. daily".', 'Sai: không phải nửa đêm.'],
        rule: 'Chú ý bắt chính xác cặp giờ bắt đầu – kết thúc.',
        tip: 'Tránh nhầm AM và PM khi ghi chép nhanh.'
      },
      {
        prompt: 'What is the rule for overnight guests?',
        options: ['No guests are permitted', 'Up to two nights weekly if registered before 6 P.M.', 'Up to five nights monthly', 'Only family members may visit'],
        correctIndex: 1,
        exps: ['Sai: vẫn cho phép khách qua đêm.', 'Đúng: "up to two nights per week if registered at reception before 6:00 P.M."', 'Sai: không phải 5 đêm/tháng.', 'Sai: không giới hạn chỉ gia đình.'],
        rule: 'Ghi đủ điều kiện đi kèm (số đêm + hạn đăng ký).',
        tip: 'Câu dài trong Section 1 thường giấu điều kiện ở mệnh đề "if...".'
      },
      {
        prompt: 'How must the £350 security deposit be paid?',
        options: ['By cash at Gate B', 'By bank transfer', 'By mailed check', 'By credit card on arrival'],
        correctIndex: 1,
        exps: ['Sai: nói rõ "not cash".', 'Đúng: "by bank transfer, not cash".', 'Sai: không nhắc séc.', 'Sai: hạn 28/8 trước khi tới.'],
        rule: 'Tín hiệu phủ định "not X" dùng để loại ngay phương án bẫy.',
        tip: 'Trong IELTS, nghe thấy "not cash" nghĩa là đáp án Cash chắc chắn SAI.'
      },
      {
        prompt: 'Where does orientation check-in take place?',
        options: ['Inside the campus gym', 'At Gate B across from the library', 'At Maple Hall floor three', 'In the Housing Office'],
        correctIndex: 1,
        exps: ['Sai: không ở phòng gym.', 'Đúng: "at Gate B, across from the library".', 'Sai: tầng 3 là phòng ở.', 'Sai: không ở văn phòng nhà ở.'],
        rule: 'Định vị vị trí bằng mốc tham chiếu (across from = đối diện).',
        tip: 'Chuẩn bị vốn từ chỉ đường/vị trí cho Section 1 & Map Labelling ở Section 2.'
      }
    ], 2
  );

  // SECTION 2 (Q11-Q20): Riverside Heritage Museum Orientation
  addSection(2, 11, 'Giới thiệu Bảo tàng Di sản Riverside',
    `Guide: Welcome, everyone, to the Riverside Heritage Museum, founded in 1924 as a riverfront wool warehouse. Before you explore, let me outline today’s highlights. On the ground floor, immediately to the left of the lobby, is the Maritime Gallery, featuring a restored 19th-century cargo barge. Note that the Textile Wing behind it is temporarily closed until Friday for lighting upgrades. Upstairs on the first floor, the City Life Hall displays interactive street maps showing how tramways reshaped the port in the 1930s. Every Tuesday and Thursday, admission to the museum is free for all visitors; on other days, standard tickets cost £12, or £8 for students and seniors. Free guided audio tours run hourly from 10:30 A.M. to 3:30 P.M.—just collect a headset from the blue kiosk beside the courtyard café. Please refrain from using flash photography inside the manuscript room on the top floor, as strong light damages medieval ink. Finally, lockable luggage lockers are free to use near the exit, and the rooftop terrace overlooks the historic stone bridge.`,
    [
      {
        prompt: 'What was the museum building originally used for?',
        options: ['A railway station', 'A wool warehouse', 'A city courthouse', 'A ship-building dock'],
        correctIndex: 1,
        exps: ['Sai: không phải nhà ga.', 'Đúng: "founded in 1924 as a riverfront wool warehouse".', 'Sai: không phải tòa án.', 'Sai: không phải xưởng đóng tàu.'],
        rule: 'Section 2 (monologue) thường mở đầu bằng lịch sử ngắn của địa điểm.',
        tip: 'Ghi nhanh năm (1924) + công năng gốc (wool warehouse).'
      },
      {
        prompt: 'Where is the Maritime Gallery located?',
        options: ['On the top floor', 'On the ground floor left of the lobby', 'Beside the rooftop terrace', 'Outside near the stone bridge'],
        correctIndex: 1,
        exps: ['Sai: tầng trên cùng là phòng bản thảo cổ.', 'Đúng: "ground floor, immediately to the left of the lobby".', 'Sai: sân thượng ở mái.', 'Sai: không ở ngoài cầu.'],
        rule: 'Chú ý cụm định hướng bản đồ: immediately to the left of.',
        tip: 'Rèn kỹ năng vẽ sơ đồ tinh thần khi nghe Section 2.'
      },
      {
        prompt: 'Why is the Textile Wing currently closed?',
        options: ['Water leakage', 'Lighting upgrades', 'Private corporate event', 'Lack of staff'],
        correctIndex: 1,
        exps: ['Sai: không nhắc dột nước.', 'Đúng: "temporarily closed until Friday for lighting upgrades".', 'Sai: không phải sự kiện riêng.', 'Sai: không thiếu nhân viên.'],
        rule: 'Thông tin tạm đóng cửa luôn kèm lý do và ngày mở lại.',
        tip: 'Temporarily = tạm thời.'
      },
      {
        prompt: 'What can visitors see in the City Life Hall?',
        options: ['A medieval ship', 'Interactive street maps of 1930s tramways', 'Ancient Roman coins', 'Modern oil paintings'],
        correctIndex: 1,
        exps: ['Sai: xà lan ở Maritime Gallery.', 'Đúng: "interactive street maps showing how tramways reshaped the port in the 1930s".', 'Sai: không nhắc tiền La Mã.', 'Sai: không nhắc tranh sơn dầu.'],
        rule: 'Khớp tên phòng (City Life Hall) với hiện vật đặc trưng.',
        tip: 'Chú ý niên đại 1930s gắn với mạng lưới tàu điện (tramways).'
      },
      {
        prompt: 'When is general admission free for everyone?',
        options: ['Every Monday and Wednesday', 'Every Tuesday and Thursday', 'Every weekend', 'Only on the first Sunday'],
        correctIndex: 1,
        exps: ['Sai: sai thứ.', 'Đúng: "Every Tuesday and Thursday, admission to the museum is free".', 'Sai: cuối tuần trả vé thường.', 'Sai: không nhắc Chủ nhật đầu tháng.'],
        rule: 'Nghe kỹ cặp thứ trong tuần đi kèm chữ "free".',
        tip: 'Cảnh giác nhầm giữa Tuesday và Thursday — luyện nghe âm đầu /t/ vs /θ/!'
      },
      {
        prompt: 'How much is a ticket for a university student on a Friday?',
        options: ['Free', '£8', '£12', '£16'],
        correctIndex: 1,
        exps: ['Sai: miễn phí chỉ vào Thứ Ba & Năm.', 'Đúng: "£8 for students and seniors".', 'Sai: £12 là giá vé chuẩn (người lớn thường).', 'Sai: không nhắc £16.'],
        rule: 'Phân loại mức giá theo đối tượng (standard vs students/seniors).',
        tip: 'Kiểm tra ngày trong câu hỏi (Friday → có thu phí).'
      },
      {
        prompt: 'What time does the last guided audio tour start?',
        options: ['10:30 A.M.', '1:30 P.M.', '3:30 P.M.', '5:00 P.M.'],
        correctIndex: 2,
        exps: ['Sai: 10:30 A.M. là chuyến đầu tiên.', 'Sai: không phải chuyến cuối.', 'Đúng: "hourly from 10:30 A.M. to 3:30 P.M."', 'Sai: không nhắc 5:00 P.M.'],
        rule: 'Cấu trúc "from A to B" → B là chuyến cuối cùng.',
        tip: 'Chú ý phân biệt "first" vs "last" trong câu hỏi.'
      },
      {
        prompt: 'Where do visitors pick up audio headsets?',
        options: ['At the main ticket desk', 'From the blue kiosk beside the courtyard café', 'Inside the Maritime Gallery', 'On the rooftop terrace'],
        correctIndex: 1,
        exps: ['Sai: không nhắc quầy vé chính.', 'Đúng: "blue kiosk beside the courtyard café".', 'Sai: không nhắc trong phòng trưng bày.', 'Sai: không trên mái.'],
        rule: 'Chi tiết màu sắc + vị trí (blue kiosk / beside café).',
        tip: 'Ghi tắt màu và địa danh liền kề.'
      },
      {
        prompt: 'Why is flash photography banned in the manuscript room?',
        options: ['It distracts tour guides', 'Strong light damages medieval ink', 'The glass cases reflect onto cameras', 'It drains building power'],
        correctIndex: 1,
        exps: ['Sai: không nhắc làm phiền hướng dẫn viên.', 'Đúng: "strong light damages medieval ink".', 'Sai: không nhắc phản quang.', 'Sai: không nhắc tốn điện.'],
        rule: 'Liên từ "as" = bởi vì (nêu cơ sở khoa học bảo tồn hiện vật).',
        tip: 'Refrain from = avoid / do not (cụm từ trang trọng Band 7.0+).'
      },
      {
        prompt: 'Where are the free luggage lockers located?',
        options: ['Next to the elevator on floor two', 'Near the exit', 'Inside the Textile Wing', 'Under the stone bridge'],
        correctIndex: 1,
        exps: ['Sai: không nhắc tầng hai.', 'Đúng: "lockable luggage lockers are free to use near the exit".', 'Sai: khu dệt đang đóng.', 'Sai: cầu ở ngoài bảo tàng.'],
        rule: 'Câu kết của bài giới thiệu thường nêu tiện ích (lockers, terrace, exit).',
        tip: 'Lockable = có thể khóa an toàn.'
      }
    ], 3
  );

  // SECTION 3 (Q21-Q30): Academic Discussion on Coastal Microplastics Study
  addSection(3, 21, 'Thảo luận học thuật: Vi nhựa ven biển',
    `Tutor: So, Emma and Liam, how is your joint research project on coastal microplastics coming along?\nEmma: We completed the field sampling across four beaches last week. Surprisingly, the quiet residential cove had twice as many plastic fibers per kilogram of sand as the busy tourist pier.\nLiam: Right—at first we assumed tourists were the primary source, but our lab microscope analysis showed most fibers were synthetic polyester from household laundry runoff rather than food wrappers.\nTutor: That’s a compelling finding. Did your sample size meet the module’s minimum requirement?\nLiam: Yes, we collected sixty sediment cores, well above the required forty. However, Emma pointed out that we lacked a winter baseline for comparison.\nEmma: Exactly. Heavy storms in winter might flush deeper plastics back up onto the shoreline, so we should note seasonal limitation clearly in the discussion section.\nTutor: Good instinct. What about your presentation visuals?\nLiam: We’re thinking of replacing the dense spreadsheet with a color-coded bar chart comparing fiber types by beach, plus a short map showing stormwater drain outlets.\nTutor: Much clearer! Just remember to submit your written draft by Friday at 4:00 P.M. via the online portal, because I won’t accept emailed attachments this term. Oh, and Emma, you should double-check the citation for the 2021 marine report—it appeared outdated in your outline.`,
    [
      {
        prompt: 'How many beaches did Emma and Liam sample?',
        options: ['Two', 'Three', 'Four', 'Six'],
        correctIndex: 2,
        exps: ['Sai: không phải 2.', 'Sai: không phải 3.', 'Đúng: "across four beaches last week".', 'Sai: 60 là số mẫu cát (sediment cores).'],
        rule: 'Section 3 thường xoáy vào quy trình nghiên cứu sinh viên (số điểm khảo sát, số mẫu).',
        tip: 'Phân biệt số địa điểm (4) vs số mẫu (60).'
      },
      {
        prompt: 'What surprised the students about the residential cove?',
        options: ['It had no plastic at all', 'It had twice as many fibers as the tourist pier', 'The sand was darker than expected', 'Storms washed away all markers'],
        correctIndex: 1,
        exps: ['Sai: vẫn có nhiều nhựa.', 'Đúng: "twice as many plastic fibers ... as the busy tourist pier".', 'Sai: không nhắc màu cát.', 'Sai: không nhắc mất cọc đánh dấu.'],
        rule: 'Từ "Surprisingly" báo hiệu kết quả ngược giả thuyết ban đầu.',
        tip: 'Twice as many = gấp đôi (2x).'
      },
      {
        prompt: 'What did microscope analysis identify as the main source of fibers?',
        options: ['Tourist food wrappers', 'Fishing nets', 'Polyester from household laundry runoff', 'Cargo ship paint'],
        correctIndex: 2,
        exps: ['Sai: giả thuyết sai ban đầu ("rather than food wrappers").', 'Sai: không nhắc lưới cá.', 'Đúng: "synthetic polyester from household laundry runoff".', 'Sai: không nhắc sơn tàu.'],
        rule: 'Cấu trúc bác bỏ giả thuyết cũ trong Section 3: "at first we assumed X, but ... Y".',
        tip: 'Nghe thấy "rather than X" → Y là đáp án chuẩn!'
      },
      {
        prompt: 'How many sediment cores did the students collect?',
        options: ['Twenty', 'Forty', 'Sixty', 'Eighty'],
        correctIndex: 2,
        exps: ['Sai: không nhắc 20.', 'Sai: 40 là mức tối thiểu yêu cầu.', 'Đúng: "collected sixty sediment cores, well above the required forty".', 'Sai: không nhắc 80.'],
        rule: 'Phân biệt mức thực tế đạt được (60) với ngưỡng tối thiểu (40).',
        tip: 'Well above = cao hơn hẳn ngưỡng.'
      },
      {
        prompt: 'What limitation do Emma and Liam plan to mention in their discussion?',
        options: ['Broken microscope lenses', 'Lack of a winter comparison baseline', 'Shortage of funding', 'Unreliable student volunteers'],
        correctIndex: 1,
        exps: ['Sai: không nhắc hỏng kính.', 'Đúng: "lacked a winter baseline for comparison".', 'Sai: không nhắc thiếu vốn.', 'Sai: không nhắc tình nguyện viên.'],
        rule: 'Section 3 rất hay hỏi về "limitation / weakness" trong nghiên cứu học thuật.',
        tip: 'Seasonal limitation = hạn chế do thiếu dữ liệu theo mùa.'
      },
      {
        prompt: 'Why might winter data differ according to Emma?',
        options: ['Fewer people wash clothes', 'Heavy storms may push buried plastics onto shore', 'Beaches freeze completely', 'Labs close in winter'],
        correctIndex: 1,
        exps: ['Sai: không nói người dân ít giặt đồ.', 'Đúng: "Heavy storms ... might flush deeper plastics back up onto the shoreline".', 'Sai: không nhắc đóng băng.', 'Sai: không nhắc phòng lab đóng.'],
        rule: 'Động từ suy luận "might flush" thể hiện giả thuyết khoa học cần kiểm chứng.',
        tip: 'Flush back up = đẩy trồi ngược lên bờ.'
      },
      {
        prompt: 'What visual improvement do the students plan for their presentation?',
        options: ['Removing all charts', 'Replacing a spreadsheet with a bar chart and drain map', 'Showing a 30-minute documentary', 'Handing out plastic bottles'],
        correctIndex: 1,
        exps: ['Sai: không bỏ hết biểu đồ.', 'Đúng: "replacing the dense spreadsheet with a color-coded bar chart ... plus a short map".', 'Sai: không chiếu phim 30 phút.', 'Sai: không phát chai nhựa.'],
        rule: 'Cụm "replacing A with B" → B là thay đổi mới.',
        tip: 'Dense spreadsheet = bảng tính dày đặc khó nhìn.'
      },
      {
        prompt: 'How must the students submit their written draft?',
        options: ['As an email attachment', 'In a printed binder', 'Via the online portal', 'On a USB drive'],
        correctIndex: 2,
        exps: ['Sai: giảng viên nói rõ "won’t accept emailed attachments".', 'Sai: không nộp bản in.', 'Đúng: "via the online portal".', 'Sai: không nhắc USB.'],
        rule: 'Bắt ngay điều khoản cấm: "won’t accept..." để loại bẫy email.',
        tip: 'Deadline nộp bài: Thứ Sáu 4:00 P.M.'
      },
      {
        prompt: 'When is the written draft due?',
        options: ['Wednesday at noon', 'Thursday at 2:00 P.M.', 'Friday at 4:00 P.M.', 'Monday morning'],
        correctIndex: 2,
        exps: ['Sai: sai thứ.', 'Sai: sai thứ.', 'Đúng: "by Friday at 4:00 P.M."', 'Sai: không nhắc thứ Hai.'],
        rule: 'Ghi nhanh hạn nộp kèm phương thức nộp.',
        tip: 'Cẩn thận bẫy nghe nhầm giờ với bài giảng khác.'
      },
      {
        prompt: 'What specific task does the tutor assign to Emma?',
        options: ['Collect more sand samples', 'Double-check a 2021 marine report citation', 'Redesign the bar chart colors', 'Book a larger lecture room'],
        correctIndex: 1,
        exps: ['Sai: không thu mẫu thêm.', 'Đúng: "double-check the citation for the 2021 marine report".', 'Sai: biểu đồ đã ổn.', 'Sai: không đặt phòng.'],
        rule: 'Yêu cầu cá nhân hóa gắn với tên sinh viên ở cuối hội thoại.',
        tip: 'Citation = trích dẫn tài liệu tham khảo.'
      }
    ], 4
  );

  // SECTION 4 (Q31-Q40): Academic Lecture on Urban Heat Islands & Biophilic Design
  addSection(4, 31, 'Bài giảng: Đảo nhiệt đô thị & Kiến trúc xanh',
    `Lecturer: Today we examine the urban heat island effect—a phenomenon in which metropolitan cores remain significantly warmer than surrounding rural areas, often by 3 to 5 degrees Celsius after sunset. Two primary mechanisms drive this gap. First, dark impermeable surfaces like asphalt and concrete exhibit low albedo, meaning they absorb solar radiation all afternoon and slowly re-radiate heat overnight. Second, reduced vegetation eliminates natural cooling through evapotranspiration, the process by which trees release water vapor into the air. Consequently, urban electricity demand climbs sharply during heatwaves as air-conditioning units run continuously, paradoxically releasing even more waste heat into street canyons. To counter these impacts, architects are turning to passive cooling strategies. Reflective "cool roofs" painted with pale mineral coatings can lower rooftop temperatures by up to 25 degrees. Meanwhile, bioswales and street-tree corridors restore shade and absorb stormwater simultaneously. Importantly, researchers warn that isolated pocket parks deliver minimal city-wide relief; cooling benefits multiply only when green spaces are woven into continuous networks across neighborhoods. Singapore’s biophilic high-rise policy offers a striking benchmark, requiring new towers to replace 100 percent of the ground-level greenery they displace through sky terraces and vertical gardens.`,
    [
      {
        prompt: 'By how much can city centers stay warmer than rural areas after sunset?',
        options: ['0.5 to 1°C', '3 to 5°C', '10 to 12°C', '20 to 25°C'],
        correctIndex: 1,
        exps: ['Sai: quá thấp.', 'Đúng: "often by 3 to 5 degrees Celsius after sunset".', 'Sai: không nhắc 10–12°C.', 'Sai: 25°C là mức giảm của mái phản quang (cool roofs).'],
        rule: 'Section 4 phân biệt rõ con số hiện tượng (3–5°C) và con số giải pháp (25°C).',
        tip: 'Không trộn số liệu ở đầu bài giảng với phần giải pháp cuối bài.'
      },
      {
        prompt: 'What does "low albedo" mean in the context of asphalt and concrete?',
        options: ['They reflect nearly all sunlight', 'They absorb solar radiation and re-radiate heat', 'They absorb rainwater rapidly', 'They crack easily in winter'],
        correctIndex: 1,
        exps: ['Sai: đó là high albedo.', 'Đúng: "absorb solar radiation all afternoon and slowly re-radiate heat overnight".', 'Sai: bài gọi đây là "impermeable" (không thấm nước).', 'Sai: không nhắc nứt vỡ mùa đông.'],
        rule: 'Bài giảng Section 4 luôn định nghĩa thuật ngữ học thuật ngay sau cụm "meaning...".',
        tip: 'Bắt tín hiệu định nghĩa: "meaning...", "the process by which...", "known as...".'
      },
      {
        prompt: 'How do trees naturally cool urban air?',
        options: ['By blocking wind entirely', 'Through evapotranspiration (releasing water vapor)', 'By absorbing concrete dust', 'By reflecting infrared waves downward'],
        correctIndex: 1,
        exps: ['Sai: không nhắc chặn gió.', 'Đúng: "natural cooling through evapotranspiration... release water vapor".', 'Sai: không nhắc hút bụi bê tông.', 'Sai: không nhắc phản xạ xuống đất.'],
        rule: 'Ghi nhớ từ học thuật Band 8.0: evapotranspiration (thoát hơi nước qua lá).',
        tip: 'Thuật ngữ kỹ thuật trong Section 4 thường có lời giải thích tiếng Anh bình dân ngay kế tiếp.'
      },
      {
        prompt: 'What paradox occurs during urban heatwaves?',
        options: ['People open fewer windows at night', 'Air conditioners cool indoors while dumping waste heat outdoors', 'Solar panels stop working', 'Rainfall doubles unexpectedly'],
        correctIndex: 1,
        exps: ['Sai: không nhắc mở cửa sổ.', 'Đúng: "paradoxically releasing even more waste heat into street canyons".', 'Sai: không nhắc pin mặt trời.', 'Sai: không nhắc mưa gấp đôi.'],
        rule: 'Trạng từ "paradoxically" (nghịch lý thay) báo hiệu câu hỏi đánh giá quan hệ nhân quả.',
        tip: 'Tín hiệu thái độ/logic trong IELTS Band 8: paradoxically, notably, crucially.'
      },
      {
        prompt: 'How do "cool roofs" lower rooftop temperatures?',
        options: ['By spraying river water continuously', 'Using pale reflective mineral coatings', 'Installing glass domes', 'Painting surfaces matte black'],
        correctIndex: 1,
        exps: ['Sai: không phun nước.', 'Đúng: "painted with pale mineral coatings".', 'Sai: không dùng mái kính.', 'Sai: màu đen hấp thụ nhiệt mạnh hơn.'],
        rule: 'Pale/reflective = high albedo (giảm nhiệt).',
        tip: 'Liên kết logic từ vựng xuyên suốt bài giảng.'
      },
      {
        prompt: 'By how much can reflective roofs reduce rooftop surface temperature?',
        options: ['Up to 5°C', 'Up to 10°C', 'Up to 18°C', 'Up to 25°C'],
        correctIndex: 3,
        exps: ['Sai: 3–5°C là chênh lệch ngày/đêm thành thị–nông thôn.', 'Sai: không nhắc 10°C.', 'Sai: không nhắc 18°C.', 'Đúng: "lower rooftop temperatures by up to 25 degrees".'],
        rule: 'Nghe chuẩn giới hạn "up to + number".',
        tip: 'Số liệu nhấn mạnh giải pháp thường xuất hiện ngay sau tên giải pháp.'
      },
      {
        prompt: 'What dual benefit do bioswales and street-tree corridors provide?',
        options: ['Noise barriers and free wifi', 'Shade and stormwater absorption', 'Parking space and street lighting', 'Subway ventilation and heating'],
        correctIndex: 1,
        exps: ['Sai: không nhắc wifi hay ồn.', 'Đúng: "restore shade and absorb stormwater simultaneously".', 'Sai: không nhắc đỗ xe.', 'Sai: không nhắc tàu điện ngầm.'],
        rule: 'Từ "simultaneously" (đồng thời) báo hiệu 2 lợi ích song song.',
        tip: 'Bioswale = rãnh sinh học thoát nước mưa đô thị.'
      },
      {
        prompt: 'Why do isolated pocket parks have limited city-wide impact?',
        options: ['They are locked at night', 'They are not connected into continuous green networks', 'They use too much concrete', 'They attract too many tourists'],
        correctIndex: 1,
        exps: ['Sai: không nhắc khóa ban đêm.', 'Đúng: "benefits multiply only when green spaces are woven into continuous networks".', 'Sai: không nhắc bê tông.', 'Sai: không nhắc du khách.'],
        rule: 'Cấu trúc điều kiện học thuật: "only when...".',
        tip: 'Chú ý tương phản giữa "isolated" (đơn lẻ) và "continuous networks" (mạng lưới liền mạch).'
      },
      {
        prompt: 'What does Singapore’s biophilic high-rise policy mandate?',
        options: ['Zero windows on south walls', 'Replacing 100% of displaced ground greenery via sky terraces or vertical gardens', 'Banning all skyscrapers downtown', 'Painting all buses green'],
        correctIndex: 1,
        exps: ['Sai: không cấm cửa sổ.', 'Đúng: "replace 100 percent of the ground-level greenery they displace".', 'Sai: vẫn xây nhà cao tầng.', 'Sai: không nhắc sơn xe buýt.'],
        rule: 'Ví dụ thực tiễn (case study: Singapore) gần cuối bài luôn là câu hỏi cuối Section 4.',
        tip: 'Biophilic = thiết kế hòa hợp sinh học / gắn kết thiên nhiên.'
      },
      {
        prompt: 'Which architectural features satisfy Singapore’s greenery requirement?',
        options: ['Underground garages and glass roofs', 'Sky terraces and vertical gardens', 'Concrete courtyards and marble lobbies', 'Reflective pools and steel balconies'],
        correctIndex: 1,
        exps: ['Sai: không có hầm xe.', 'Đúng: nêu trực tiếp "through sky terraces and vertical gardens".', 'Sai: sảnh đá cẩm thạch không phải cây xanh.', 'Sai: không nhắc hồ phản quang.'],
        rule: 'Chi tiết kết thúc bài giảng chốt lại ví dụ thực tế.',
        tip: 'Chúc mừng bạn đã hoàn thành trọn vẹn 40 câu IELTS Listening Full!'
      }
    ], 5
  );
})();
