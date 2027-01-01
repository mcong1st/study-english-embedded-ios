(() => {
  const {ieltsListening:L, ieltsReading:R} = window.LexiApp.EXAM_SET_2;
  function extend(list, part, title, source, start, rows) {
    const listening = list === L;
    rows.trim().split('\n').forEach((row,i)=>{
      const [question,answer,b,c,d,why] = row.split('|');
      const n = start+i;
      const correctIndex = [2,0,3,1,1,3,0,2,3,0,1,2,0,3][i];
      const options = [b,c,d];
      options.splice(correctIndex,0,answer);
      list.push({
        id:'ielts2-'+(listening?'l':'r')+'-extra-'+n,
        ...(listening ? {section:part,audioScript:source} : {passageNum:part,passage:source}),
        category:listening?'listening':'reading', stageLevel:5,
        topic:title, prompt:question, options, correctIndex,
        optionExplanations:options.map((_,j)=>(j===correctIndex?'Đúng. ':'Chưa đúng. ')+why),
        ruleSummary:why, ieltsTip:listening?'Chú ý khi người nói sửa lại thông tin.':'Đối chiếu phạm vi của nhận định với văn bản.'
      });
    });
  }
  extend(L,3,'Part 3 · Campus travel',`Maya: Our supervisor liked the idea of studying transport, but she said a city survey would take months. Shall we focus on how students get to campus?
Leo: Yes. I thought we'd count bikes outside the library. But that tells us nothing about why people choose to cycle. Let's interview students instead.
Maya: At the main gate? The cafe is quieter, but we'd miss everyone who brings lunch.
Leo: The gate, then. In the pilot we asked how often they travelled regularly. Some thought regularly meant daily and others said weekly. Let's ask about the last seven days.
Maya: Good. We had planned to start on Monday, but there's a rail strike. Tuesday is the first normal day. We can do mornings, though that misses evening students.
Leo: I'll cover the late shift. Could you check the consent form? We don't need names but we do need permission to record voices.
Maya: Sure. And how about comparing first years with final years?
Leo: Distance from home might explain more. Let's group them by distance instead. We can show the percentages in a bar chart and put the interview quotes on the last slide.
Maya: Before that, let's send our revised questions to our supervisor. She needs them by Friday, so I'll email them on Thursday.`,21,`
What is the revised scope?|Student journeys to campus|City traffic|Library visits|Rail travel nationwide|Maya thu hẹp phạm vi xuống việc đến trường.
Why reject bike counts?|They cannot explain motives|They cost too much|The library is closed|Bikes are banned|Đếm xe không cho biết lý do chọn xe đạp.
Where will interviews take place?|Main gate|Cafe|Library|Station|Cổng trường tiếp cận cả người mang cơm theo.
What confused pilot participants?|The word regularly|The map|The price scale|The consent form|Mỗi người hiểu tần suất thường xuyên khác nhau.
What period will the question cover?|Past week|Past month|Next week|Yesterday only|Seven days tương ứng một tuần.
When will interviews begin?|Tuesday|Monday|Thursday|Friday|Thứ Hai có đình công nên họ bắt đầu vào thứ Ba.
Who will interview evening students?|Leo|Maya|The supervisor|A volunteer|Leo nhận ca muộn.
What requires consent?|Voice recording|Counting bikes|Drawing charts|Checking dates|Leo cần xin phép ghi âm.
How will respondents be grouped?|Travel distance|Year of study|Lunch habits|Age|Leo chọn khoảng cách thay cho năm học.
What will Maya send on Thursday?|Revised questions|A final report|Recordings|Charts|Thứ Sáu là hạn chót để gửi câu hỏi đã sửa.`);
  extend(L,4,'Part 4 · Sound archives',`Today I'll describe our project to preserve the sounds of a changing port. The idea came from local residents, although a university later supplied equipment. We began with the ferry terminal because it was due to close, leaving the fish market for the following summer.
Our first recordings were disappointing. We blamed the wind until a technician found that vibrations from the metal railing were reaching our microphones. Mounting them on independent stands solved that problem. We then returned at the same hour each month to reduce variation caused by the daily timetable. At each visit we noted the tide as well as the date, since water depth affected the sound of waves under the pier.
Storage raised a different question. Compressed files were convenient for streaming, but for preservation we kept uncompressed originals. Each file had a numerical code. A separate catalogue linked the codes to locations. Volunteers checked these entries in pairs, catching several errors in place names.
We expected historians to be our main audience. In fact, music teachers made the most requests in the first year. They wanted short clips for rhythm exercises. Our next priority is to invite retired dock workers to identify unfamiliar machinery in older recordings. A travelling exhibition will have to wait until funding is confirmed.`,31,`
Who proposed the project?|Residents|Historians|Teachers|Technicians|Cư dân đề xuất ý tưởng, trường cung cấp thiết bị.
Why visit the terminal first?|It would soon close|It was quiet|It was free|It had new equipment|Bến phà sắp đóng cửa.
What spoiled the first recordings?|Railing vibrations|Wind|Birds|Traffic|Kỹ thuật viên phát hiện rung động từ lan can.
What solved the problem?|Separate stands|Software|New railings|Wind shields|Chân đỡ riêng cách ly micro khỏi lan can.
What stayed constant across monthly visits?|Time of day|Water depth|Weather|Passenger numbers|Same hour là cùng giờ trong ngày.
Why record the tide?|It altered wave sounds|It set ticket prices|It identified ships|It predicted wind|Mực nước làm thay đổi âm thanh sóng.
What was retained for preservation?|Uncompressed originals|Streaming copies|Written summaries|Edited clips|Bản gốc không nén được lưu trữ lâu dài.
What errors did volunteers catch?|Incorrect place names|Missing payments|Broken microphones|Wrong dates|Họ kiểm tra tên địa điểm trong danh mục.
Who requested the most material initially?|Music teachers|Historians|Dock workers|Tourists|Giáo viên âm nhạc yêu cầu nhiều nhất trong năm đầu.
What is planned next?|Identifying machines|Opening an exhibition|Building a pier|Selling equipment|Công nhân đã nghỉ hưu sẽ giúp nhận diện máy móc.`);
  extend(R,1,R[0].topic,R[0].passage,11,`
Which layer receives water beneath permeable paving?|Gravel|Asphalt|Clay|Metal|[B] Gravel beds là lớp sỏi dưới mặt đường.
Which household need may decline?|Air conditioning|Drinking water|Heating in winter|Lighting|[C] Cây xanh giúp giảm nhu cầu làm mát.
Which task helps maintain a bioswale?|Removing sediment|Adding asphalt|Blocking inlets|Freezing soil|[E] Cần dọn lá và trầm tích.`);
  extend(R,2,R[10].topic,R[10].passage,24,`
Which input is listed alongside land and labour?|Capital|Attention alone|Software|Electricity|[A] Vốn là yếu tố truyền thống thứ ba.
What behaviour earns informal praise?|Replying immediately|Muting alerts|Writing long reports|Taking breaks|[D] Trả lời nhanh được xem là tận tâm.
Which practice limits email checks?|Two daily windows|Weekly calls|A permanent ban|Hourly reminders|[E] Nhóm gom việc kiểm tra thư vào hai khung giờ.`);
  R.sort((a,b)=>a.passageNum-b.passageNum);
  extend(R,3,'Passage 3 · The missing flowers',`[A] When the fictional town of Mereford digitised a century of pressed plants, its museum promised a calendar of spring. Each sheet bore a date and a place name. Surely the earliest specimen of each species would reveal when it first flowered? A trial with wood violets exposed a flaw. Several sheets held only leaves. The team therefore restricted its analysis to specimens with open flowers.

[B] Even then, the earliest date reflected human habits. A retired teacher had visited the northern woods every Sunday for thirty years. Other collectors went there only during school holidays. The teacher was more likely to catch an unusually early bloom simply because she looked more often. Taking the middle date of all flowering samples in a season reduced the influence of a single exceptional visit. It also changed the question. The statistic described typical collection time, not the onset of flowering.

[C] Geography complicated matters further. A railway opened in 1950, making upland sites accessible to visitors from town. Since flowers generally appeared later at higher elevations, pooling all the sheets could make spring seem to arrive later even if flowering advanced at every individual site. The researchers compared records within narrow elevation bands and excluded sites represented in only one decade.

[D] To estimate what the archive missed, a second team monitored twelve plots daily for three years. On independent visits, volunteers collected a specimen only when they considered a plant worth displaying. Comparing the two records revealed that volunteers preferred plants carrying several blooms. In one species the gap between first flowering and collection varied greatly with rainfall. A single correction applied to every year would therefore introduce fresh errors.

[E] The museum published the images alongside a table of observations. When two readers disagreed over a faded label, both readings were retained and marked as uncertain. This allowed other analysts to repeat calculations without disputed entries. Exact coordinates of rare plants, however, were withheld from public files to prevent unauthorised collecting. Accredited researchers could request access.

[F] A local newspaper wanted a single date on which spring now began. The team declined. Its strongest finding was narrower: in repeatedly sampled lowland sites, the typical collection date of two species had shifted earlier. Whether pollinators had changed their schedules in parallel remained an open question. The museum has since invited residents to photograph visiting insects as well as flowers, including on days when the familiar plants appear unchanged.`,27,`
Why were some sheets excluded at first?|No open flowers|No place names|Wrong town|Missing dates|[A] Một số mẫu chỉ có lá.
What distinguished the teacher?|Regular visits|Rare equipment|Access to private land|Formal training|[B] Cô đến mỗi Chủ nhật suốt 30 năm.
Why use the middle date?|Reduce the impact of outliers|Find the first bloom|Increase visits|Recover lost labels|[B] Trung vị giảm ảnh hưởng của lần thu mẫu bất thường.
What does the revised measure describe?|Typical collection time|First flowering|Flower lifespan|Peak insect numbers|[B] Chỉ số phản ánh thời điểm thu mẫu điển hình.
What changed in 1950?|Access to high ground|Museum ownership|School holidays|Plant classification|[C] Đường sắt giúp tiếp cận vùng cao.
What might pooled data misleadingly suggest?|A later spring|Fewer collectors|Lower hills|Longer holidays|[C] Mẫu vùng cao nở muộn có thể làm lệch xu hướng chung.
Which sites were excluded in the geographical analysis?|Those recorded in a single decade|Every upland site|All railway sites|All lowland sites|[C] Địa điểm chỉ có dữ liệu trong một thập kỷ bị loại.
How often were the twelve plots monitored?|Daily|Weekly|Monthly|Annually|[D] Nhóm thứ hai theo dõi hằng ngày.
Which plants attracted volunteers?|Those with several blooms|Those with only leaves|The smallest plants|The tallest plants|[D] Tình nguyện viên thích cây có nhiều hoa.
Why avoid a fixed correction?|The delay varied with rain|Labels were printed|Plots moved annually|No dates existed|[D] Khoảng trễ thay đổi theo lượng mưa.
How were conflicting readings handled?|Both were flagged|Both were erased|The first was accepted|The later one was accepted|[E] Cả hai cách đọc đều được đánh dấu chưa chắc chắn.
Why restrict coordinates?|Protect rare plants|Reduce file sizes|Hide mistakes|Charge visitors|[E] Mục đích là ngăn việc lấy mẫu trái phép.
Which conclusion is supported?|Two species were collected earlier at selected sites|All species bloomed later|Insects arrived earlier|Spring has a fixed start|[F] Kết luận chỉ áp dụng cho hai loài tại các điểm vùng thấp được khảo sát nhiều lần.
What remains unresolved?|Whether pollinators shifted timing too|Whether the railway opened|Whether records exist|Whether labels faded|[F] Nhóm chưa biết lịch hoạt động của loài thụ phấn có thay đổi tương ứng không.`);
  R.forEach((q,i)=>{q.prompt='[Reading · '+(i+1)+'] '+q.prompt.replace(/^\[IELTS Đề 2 · Câu \d+\] /,'');});
})();
