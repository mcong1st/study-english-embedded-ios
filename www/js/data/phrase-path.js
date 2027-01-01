(() => {
  const bank=window.LexiApp.VOCAB_BANK;
  const seen=new Set(bank.map(w=>w.word.toLowerCase()));
  const content=`get up|thức dậy|I get up at six.|Tôi dậy lúc sáu giờ.
brush my teeth|đánh răng|I brush my teeth after breakfast.|Tôi đánh răng sau bữa sáng.
have breakfast|ăn sáng|We have breakfast together.|Chúng tôi ăn sáng cùng nhau.
go to school|đi học|I go to school by bus.|Tôi đi học bằng xe buýt.
come home|về nhà|I come home at five.|Tôi về nhà lúc năm giờ.
go to bed|đi ngủ|I go to bed early.|Tôi đi ngủ sớm.
a glass of water|một cốc nước|Can I have a glass of water?|Cho tôi xin một cốc nước nhé?
next to|bên cạnh|I sit next to Lan.|Tôi ngồi cạnh Lan.
in front of|phía trước|Wait in front of the shop.|Hãy đợi trước cửa hàng.
right now|ngay bây giờ|I am busy right now.|Giờ tôi đang bận.
every day|mỗi ngày|I read every day.|Tôi đọc sách mỗi ngày.
ask for help|nhờ giúp đỡ|You can ask for help.|Bạn có thể nhờ giúp đỡ.

catch the bus|đón xe buýt|We leave early to catch the bus.|Chúng tôi đi sớm để đón xe buýt.
run out of|hết sạch|We often run out of milk.|Nhà tôi hay hết sữa.
take a break|nghỉ giải lao|Let's take a break.|Chúng ta nghỉ một chút nhé.
do the dishes|rửa bát|I do the dishes after dinner.|Tôi rửa bát sau bữa tối.
keep in touch|giữ liên lạc|We keep in touch by email.|Chúng tôi giữ liên lạc qua email.
get along with|hòa thuận với|I get along with my neighbours.|Tôi hòa thuận với hàng xóm.
save up for|tiết kiệm tiền để mua|I want to save up for a bike.|Tôi muốn để dành tiền mua xe đạp.
on the way|trên đường|We stopped on the way home.|Chúng tôi dừng lại trên đường về.
take turns|thay phiên nhau|We take turns cooking.|Chúng tôi thay phiên nhau nấu ăn.
look forward to|mong chờ|I look forward to seeing you.|Tôi mong được gặp bạn.
make plans|lên kế hoạch|We make plans for the weekend.|Chúng tôi lên kế hoạch cho cuối tuần.
once in a while|thỉnh thoảng|We eat out once in a while.|Thỉnh thoảng chúng tôi ăn ngoài.

take notes|ghi chép|I take notes during lectures.|Tôi ghi chép trong giờ giảng.
meet a deadline|hoàn thành đúng hạn|I need to meet a deadline today.|Hôm nay tôi phải hoàn thành công việc đúng hạn.
hand in|nộp|Please hand in your essay.|Hãy nộp bài luận.
fall behind|tụt lại|I fall behind when I miss class.|Tôi tụt lại khi nghỉ học.
catch up on|làm bù|I need to catch up on homework.|Tôi cần làm bù bài tập.
pay attention to|chú ý đến|Pay attention to word endings.|Hãy chú ý phần cuối từ.
make progress|tiến bộ|We make progress through practice.|Chúng ta tiến bộ nhờ luyện tập.
work out|tìm ra|Can you work out the answer?|Bạn tìm ra đáp án được không?
look up|tra cứu|I look up unfamiliar words.|Tôi tra những từ lạ.
give feedback|đưa ra nhận xét|Teachers give feedback on drafts.|Giáo viên nhận xét bản nháp.
set a goal|đặt mục tiêu|Set a goal for each week.|Hãy đặt mục tiêu cho từng tuần.
gain experience|tích lũy kinh nghiệm|Students gain experience through internships.|Sinh viên tích lũy kinh nghiệm qua thực tập.

play a role in|đóng vai trò trong|Parents play a role in education.|Cha mẹ đóng vai trò trong giáo dục.
lead to|dẫn đến|Delays can lead to higher costs.|Sự chậm trễ có thể làm tăng chi phí.
rely on|dựa vào|Many families rely on public transport.|Nhiều gia đình phụ thuộc vào giao thông công cộng.
in contrast|ngược lại|In contrast, rural rents fell.|Ngược lại, giá thuê ở nông thôn giảm.
account for|chiếm tỷ lệ|Buses account for half of all trips.|Xe buýt chiếm một nửa số chuyến đi.
a steady rise|mức tăng đều|The chart shows a steady rise in sales.|Biểu đồ cho thấy doanh số tăng đều.
level off|chững lại|Prices may level off in June.|Giá có thể chững lại vào tháng Sáu.
draw a conclusion|rút ra kết luận|We need more data to draw a conclusion.|Chúng ta cần thêm dữ liệu để kết luận.
raise concerns|gây lo ngại|These figures raise concerns about access.|Các số liệu này gây lo ngại về khả năng tiếp cận.
address a problem|giải quyết vấn đề|Research can help address a problem.|Nghiên cứu có thể giúp giải quyết vấn đề.
in the long run|về lâu dài|Repairs save money in the long run.|Về lâu dài, sửa chữa giúp tiết kiệm tiền.
weigh the benefits|cân nhắc lợi ích|We must weigh the benefits against the costs.|Ta phải cân nhắc lợi ích so với chi phí.

a growing body of evidence|ngày càng nhiều bằng chứng|A growing body of evidence supports this view.|Ngày càng nhiều bằng chứng ủng hộ quan điểm này.
to a lesser extent|ở mức độ thấp hơn|Costs rose in cities and, to a lesser extent, in villages.|Chi phí tăng ở thành phố và tăng ít hơn ở làng quê.
a plausible explanation|lời giải thích hợp lý|Seasonal work offers a plausible explanation.|Việc làm thời vụ là một cách giải thích hợp lý.
a causal link|mối quan hệ nhân quả|The study cannot establish a causal link.|Nghiên cứu chưa thể xác lập quan hệ nhân quả.
an underlying assumption|giả định nền tảng|An underlying assumption is that demand stays constant.|Một giả định nền tảng là nhu cầu không đổi.
a representative sample|mẫu đại diện|The survey requires a representative sample.|Khảo sát cần một mẫu đại diện.
pose a challenge|đặt ra thách thức|Rising rents pose a challenge for students.|Giá thuê tăng đặt ra thách thức cho sinh viên.
bridge the gap|thu hẹp khoảng cách|Mentors can bridge the gap between theory and practice.|Người hướng dẫn có thể thu hẹp khoảng cách giữa lý thuyết và thực hành.
allocate resources|phân bổ nguồn lực|Schools must allocate resources fairly.|Trường học phải phân bổ nguồn lực công bằng.
unintended consequences|hệ quả ngoài dự kiến|New rules can have unintended consequences.|Quy định mới có thể có hệ quả ngoài dự kiến.
shed light on|làm sáng tỏ|Interviews shed light on local needs.|Phỏng vấn làm rõ nhu cầu địa phương.
be interpreted with caution|cần được diễn giải thận trọng|These results should be interpreted with caution.|Cần thận trọng khi diễn giải các kết quả này.`;
  content.split('\n\n').forEach((group,i)=>group.split('\n').forEach(line=>{
    const [word,meaning,example,exampleVi]=line.split('|');
    if(seen.has(word)) return;
    seen.add(word);
    bank.push({id:'path-'+word.replaceAll(' ','-'),word,meaning,example,exampleVi,
      stageId:i+1,band:['3.5','5.0','6.5','7.5','8.0'][i],topic:'Cụm từ IELTS',
      ipa:'',pos:'phrase',enDef:meaning,collocations:[],band8Upgrade:'',confusableNote:''});
  }));
})();
