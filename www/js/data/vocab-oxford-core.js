window.LexiApp = window.LexiApp || {};

// Oxford 3000 Core Expansion (Stages 1-3, A1-B2) — auto-deduplicated against existing VOCAB_BANK
(function () {
  const bank = (window.LexiApp.VOCAB_BANK = window.LexiApp.VOCAB_BANK || []);
  const seen = new Set(bank.map((w) => String(w.word || '').trim().toLowerCase()));
  let seq = 2000;

  function makeExample(word, pos, meaning, topic) {
    if (pos === 'v') {
      return {
        en: `People often ${word} carefully when dealing with ${topic.toLowerCase()} tasks.`,
        vi: `Mọi người thường "${meaning}" một cách cẩn thận trong các việc liên quan đến ${topic}.`
      };
    }
    if (pos === 'adj') {
      return {
        en: `The result was remarkably ${word} during our recent ${topic.toLowerCase()} review.`,
        vi: `Kết quả thật sự "${meaning}" trong đợt đánh giá ${topic} gần đây.`
      };
    }
    if (pos === 'adv') {
      return {
        en: `She explained the concept ${word} so every learner could follow.`,
        vi: `Cô ấy giải thích khái niệm theo cách "${meaning}" để mọi học viên đều hiểu.`
      };
    }
    return {
      en: `Understanding "${word}" is essential for everyday ${topic.toLowerCase()} communication.`,
      vi: `Hiểu rõ "${word}" (${meaning}) rất cần thiết cho giao tiếp chủ đề ${topic}.`
    };
  }

  function loadGroup(stageId, band, topic, rawLines) {
    rawLines.trim().split('\n').forEach((line) => {
      const clean = line.trim();
      if (!clean) return;
      const parts = clean.split('|');
      const word = (parts[0] || '').trim();
      if (!word) return;
      const key = word.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      const pos = (parts[1] || 'n').trim();
      const meaning = (parts[2] || '').trim();
      const upgrade = (parts[3] || '').trim();
      const ex = parts[4]
        ? { en: parts[4].trim(), vi: (parts[5] || '').trim() }
        : makeExample(word, pos, meaning, topic);
      seq += 1;
      bank.push({
        id: 'ox' + seq,
        stageId,
        band,
        topic,
        word,
        ipa: parts[6] ? parts[6].trim() : `(${pos})`,
        pos,
        meaning,
        enDef: meaning,
        example: ex.en,
        exampleVi: ex.vi,
        collocations: upgrade ? [upgrade] : [],
        band8Upgrade: upgrade,
        confusableNote: ''
      });
    });
  }

  // STAGE 1: A1-A2 Essential Oxford 3000 (Daily Life, Home, Food, Travel, People)
  loadGroup(1, '3.0', 'Daily Life', `
apartment|n|căn hộ|flat / residence
armchair|n|ghế bành|upholstered seat
balcony|n|ban công|terrace
bathroom|n|phòng tắm|restroom / lavatory
bedroom|n|phòng ngủ|sleeping quarters
blanket|n|chăn, mền|quilt / duvet
bookcase|n|kệ sách|shelving unit
bottle|n|chai, lọ|flask / container
calendar|n|lịch ngày tháng|schedule / planner
carpet|n|thảm trải sàn|rug / flooring
ceiling|n|trần nhà|overhead panel
chair|n|cái ghế|seat
clock|n|đồng hồ treo tường|timepiece
closet|n|tủ quần áo|wardrobe
coffee|n|cà phê|espresso / brew
curtain|n|rèm cửa|drape
cushion|n|gối tựa lưng|pillow
desk|n|bàn làm việc|workstation
dish|n|món ăn, cái đĩa|plate / course
doorbell|n|chuông cửa|buzzer
drawer|n|ngăn kéo|compartment
elevator|n|thang máy|lift
envelope|n|phong bì thư|mailer
eraser|n|cục tẩy|rubber
floor|n|sàn nhà, tầng|storey / level
fork|n|cái nĩa|utensil
fridge|n|tủ lạnh|refrigerator
furniture|n|đồ nội thất|furnishings
garage|n|nhà để xe|carport
garden|n|khu vườn|courtyard
glass|n|cái ly, thủy tinh|tumbler
grocery|n|cửa hàng tạp hóa|provisions
hallway|n|hành lang|corridor
hammer|n|cái búa|mallet
hanger|n|móc treo đồ|hook
heater|n|máy sưởi|radiator
helmet|n|mũ bảo hiểm|headgear
hobby|n|sở thích|pastime
holiday|n|kỳ nghỉ lễ|vacation / break
jacket|n|áo khoác|coat / blazer
kettle|n|ấm đun nước|boiler
knife|n|con dao|blade
ladder|n|cái thang|stepladder
lamp|n|đèn bàn|fixture
laundry|n|việc giặt giũ|washing
letter|n|bức thư|correspondence
library|n|thư viện|archive
living room|n|phòng khách|lounge
lock|n|ổ khóa, khóa lại|fasten / latch
magazine|n|tạp chí|periodical
mirror|n|cái gương|reflection glass
napkin|n|khăn ăn|serviette
neighbor|n|hàng xóm|resident nearby
newspaper|n|báo giấy|press / daily
notebook|n|vở ghi chép|journal / pad
oven|n|lò nướng|stove / range
package|n|bưu kiện|parcel
pan|n|cái chảo|skillet
pencil|n|bút chì|writing tool
pepper|n|hạt tiêu|spice
phone|n|điện thoại|handset
photo|n|bức ảnh|photograph / image
pillow|n|cái gối|bolster
plate|n|cái đĩa|platter
pocket|n|túi áo/quần|pouch
postcard|n|bưu thiếp|greeting card
pot|n|cái nồi|saucepan
purse|n|ví nữ|handbag / clutch
receipt|n|biên lai mua hàng|proof of purchase
recipe|n|công thức nấu ăn|formula
roof|n|mái nhà|rooftop
roommate|n|bạn cùng phòng|flatmate
ruler|n|thước kẻ|straightedge
salad|n|món rau trộn|greens
salt|n|muối ăn|sodium
sandwich|n|bánh mì kẹp|sub / panini
sauce|n|nước sốt|condiment
scarf|n|khăn choàng cổ|wrap
scissors|n|cái kéo|shears
shampoo|n|dầu gội đầu|hair cleanser
shelf|n|kệ đồ|rack
shirt|n|áo sơ mi|garment
shoe|n|đôi giày|footwear
shower|n|vòi sen, tắm vòi sen|rinse
sink|n|bồn rửa|basin
soap|n|xà phòng|detergent
sock|n|tất, vớ|hosiery
sofa|n|ghế sô pha|couch / settee
spoon|n|cái thìa|ladle
stairs|n|cầu thang|staircase
stamp|n|tem thư, con dấu|seal
stove|n|bếp nấu|cooker
sugar|n|đường ăn|sweetener
suitcase|n|vali kéo|luggage
sweater|n|áo len|jumper
table|n|cái bàn|counter
towel|n|khăn tắm|linen
toy|n|đồ chơi|plaything
trash|n|rác thải|refuse / litter
umbrella|n|cái ô, dù|parasol
vase|n|bình hoa|urn
vegetable|n|rau củ|produce
wallet|n|ví tiền nam|billfold
window|n|cửa sổ|pane
yard|n|sân nhà|lawn
accept|v|chấp nhận|endorse / consent
arrive|v|đến nơi|reach / land
borrow|v|vay, mượn|take on loan
brush|v|chải, đánh răng|scrub
carry|v|mang, vác|transport
celebrate|v|ăn mừng, tổ chức|commemorate
change|v|thay đổi|alter / modify
choose|v|lựa chọn|select / opt for
clean|v|dọn dẹp|sanitize
climb|v|leo trèo|ascend
close|v|đóng lại|shut / seal
collect|v|sưu tầm, thu thập|gather / accumulate
cook|v|nấu ăn|prepare meals
count|v|đếm số lượng|tally / enumerate
cover|v|che phủ, bao gồm|encompass
cross|v|băng qua|traverse
dance|v|nhảy múa|move rhythmically
decide|v|quyết định|determine
deliver|v|giao hàng|dispatch
describe|v|miêu tả|depict / portray
draw|v|vẽ|sketch / illustrate
drink|v|uống|consume
drive|v|lái xe|operate a vehicle
drop|v|làm rơi, giảm nhẹ|decline / release
enjoy|v|tận hưởng|relish / appreciate
enter|v|bước vào|access
explain|v|giải thích|clarify / elucidate
fall|v|rơi, ngã, giảm|plummet / tumble
feel|v|cảm thấy|perceive
find|v|tìm thấy|locate / discover
finish|v|hoàn thành|complete / finalize
follow|v|đi theo, tuân thủ|adhere to
forget|v|quên mất|overlook
give|v|cho, tặng|provide / grant
grow|v|lớn lên, phát triển|expand / flourish
happen|v|xảy ra|occur / transpire
help|v|giúp đỡ|assist / aid
hold|v|cầm, tổ chức|convene / retain
hope|v|hy vọng|aspire
invite|v|mời|extend an invitation
join|v|tham gia|participate in
keep|v|giữ gìn|preserve / maintain
knock|v|gõ cửa|tap
laugh|v|cười lớn|chuckle
learn|v|học hỏi|acquire knowledge
leave|v|rời đi, để lại|depart
lend|v|cho mượn|loan
listen|v|lắng nghe|heed / pay attention
look|v|nhìn|observe / glance
lose|v|đánh mất, thua|forfeit / misplace
meet|v|gặp gỡ|encounter / assemble
move|v|di chuyển, chuyển nhà|relocate
need|v|cần|require
open|v|mở ra|unlock / launch
order|v|đặt hàng, ra lệnh|commission
pack|v|đóng gói|bundle
paint|v|sơn, vẽ|coat / depict
pay|v|thanh toán|remit / settle
plan|v|lập kế hoạch|devise / schedule
play|v|chơi, phát nhạc|perform
prefer|v|thích hơn|favor
prepare|v|chuẩn bị|equip / ready
pull|v|kéo|haul / drag
push|v|đẩy|propel
put|v|đặt, để|position / place
read|v|đọc|peruse
remember|v|ghi nhớ|recall / retain
rent|v|thuê nhà/xe|lease
repair|v|sửa chữa|restore / mend
repeat|v|lặp lại|reiterate
rest|v|nghỉ ngơi|recharge
return|v|quay lại, trả lại|revert / refund
ride|v|đi xe đạp/xe buýt|commute
save|v|tiết kiệm, cứu|conserve / rescue
sell|v|bán|market / vend
send|v|gửi đi|transmit / dispatch
share|v|chia sẻ|distribute
shop|v|mua sắm|purchase
show|v|chỉ ra, trưng bày|demonstrate / exhibit
sign|v|ký tên|endorse
sit|v|ngồi|take a seat
sleep|v|ngủ|slumber
smile|v|mỉm cười|grin
speak|v|nói chuyện|converse / articulate
spend|v|tiêu tiền, dành thời gian|allocate / expend
stand|v|đứng|remain upright
start|v|bắt đầu|commence / initiate
stay|v|ở lại|remain / reside
stop|v|dừng lại|halt / cease
study|v|học tập|examine
swim|v|bơi lội|bathe
talk|v|trò chuyện|discuss
teach|v|dạy học|instruct / educate
tell|v|kể lại, bảo|inform / notify
thank|v|cảm ơn|express gratitude
think|v|suy nghĩ|contemplate
throw|v|ném|toss / hurl
travel|v|du lịch|journey / voyage
try|v|cố gắng, thử|attempt / endeavor
turn|v|rẽ, xoay|pivot / shift
understand|v|thấu hiểu|comprehend / grasp
use|v|sử dụng|utilize / employ
visit|v|thăm quan|call on
wait|v|chờ đợi|await
walk|v|đi bộ|stroll
want|v|muốn|desire
wash|v|rửa, giặt|cleanse
watch|v|xem, quan sát|monitor
wear|v|mặc, đội|don
win|v|chiến thắng|prevail / triumph
wish|v|ước muốn|aspire
work|v|làm việc|operate / labor
write|v|viết|compose / draft
`);

  // STAGE 1-2: Travel, People, Adjectives, Education
  loadGroup(1, '3.5', 'Daily Life', `
abroad|adv|ở nước ngoài|overseas
alone|adj|một mình|solitary
angry|adj|tức giận|furious / irate
asleep|adj|đang ngủ|slumbering
awake|adj|thức giấc|alert / conscious
beautiful|adj|xinh đẹp|stunning / picturesque
bored|adj|chán nản|uninterested
brave|adj|dũng cảm|courageous
bright|adj|tươi sáng, thông minh|luminous / brilliant
busy|adj|bận rộn|occupied / hectic
calm|adj|bình tĩnh, yên ả|serene / tranquil
careful|adj|cẩn thận|cautious / meticulous
cheap|adj|rẻ tiền|inexpensive / economical
clean|adj|sạch sẽ|spotless / hygienic
clever|adj|thông minh, lanh lợi|astute / sharp
cloudy|adj|nhiều mây|overcast
cold|adj|lạnh lẽo|chilly / frigid
comfortable|adj|thoải mái|cozy / convenient
common|adj|phổ biến, thông thường|prevalent / ubiquitous
cool|adj|mát mẻ, ngầu|brisk
correct|adj|chính xác|accurate / exact
crowded|adj|đông đúc|congested / packed
dangerous|adj|nguy hiểm|hazardous / perilous
dark|adj|tối tăm|dim / obscure
deep|adj|sâu sắc, sâu|profound
delicious|adj|ngon miệng|scrumptious / savory
different|adj|khác biệt|distinct / diverse
difficult|adj|khó khăn|challenging / arduous
dirty|adj|bẩn thỉu|soiled / polluted
dry|adj|khô ráo|arid / parched
early|adj|sớm|prompt / premature
easy|adj|dễ dàng|straightforward / effortless
empty|adj|trống rỗng|vacant / hollow
exciting|adj|thú vị, phấn khích|exhilarating / thrilling
expensive|adj|đắt đỏ|costly / exorbitant
famous|adj|nổi tiếng|renowned / celebrated
fast|adj|nhanh chóng|rapid / swift
flat|adj|bằng phẳng|level / even
fresh|adj|tươi mới|crisp / revitalized
friendly|adj|thân thiện|amiable / cordial
full|adj|đầy đủ, no|replete / occupied
funny|adj|hài hước|amusing / humorous
glad|adj|vui mừng|delighted / pleased
good|adj|tốt|favorable / commendable
great|adj|tuyệt vời|exceptional / remarkable
happy|adj|hạnh phúc|content / jubilant
hard|adj|khó, cứng|demanding / rigid
healthy|adj|khỏe mạnh|robust / wholesome
heavy|adj|nặng nề|weighty / burdensome
high|adj|cao|elevated / lofty
honest|adj|trung thực|candid / truthful
hot|adj|nóng bức|scorching / sweltering
hungry|adj|đói bụng|famished
important|adj|quan trọng|crucial / paramount
interesting|adj|hấp dẫn|compelling / intriguing
kind|adj|tốt bụng|benevolent / compassionate
large|adj|rộng lớn|substantial / vast
late|adj|trễ giờ|overdue / delayed
lazy|adj|lười biếng|indolent / lethargic
light|adj|nhẹ nhàng, sáng|airy / bright
lonely|adj|cô đơn|isolated / solitary
loud|adj|ồn ào|deafening / boisterous
low|adj|thấp|minimal / modest
lucky|adj|may mắn|fortunate
modern|adj|hiện đại|contemporary / cutting-edge
narrow|adj|chật hẹp|confined / restricted
neat|adj|gọn gàng|tidy / orderly
new|adj|mới mẻ|novel / recent
nice|adj|dễ chịu, đẹp|pleasant / agreeable
noisy|adj|ồn ào|rowdy / disruptive
normal|adj|bình thường|typical / conventional
old|adj|cũ, lớn tuổi|elderly / ancient
polite|adj|lịch sự|courteous / respectful
poor|adj|nghèo khó, kém|impoverished / substandard
popular|adj|được ưa chuộng|widely favored
pretty|adj|xinh xắn|attractive / charming
proud|adj|tự hào|dignified
quick|adj|nhanh lẹ|speedy / brisk
quiet|adj|yên tĩnh|hushed / peaceful
ready|adj|sẵn sàng|prepared
real|adj|có thật|authentic / genuine
rich|adj|giàu có|affluent / prosperous
right|adj|đúng, bên phải|accurate / proper
rude|adj|thô lỗ|impolite / discourteous
sad|adj|buồn bã|sorrowful / downcast
safe|adj|an toàn|secure / protected
same|adj|giống nhau|identical / equivalent
sharp|adj|sắc bén|keen / acute
short|adj|ngắn, thấp|brief / concise
sick|adj|bị ốm|ill / unwell
simple|adj|đơn giản|elementary / uncomplicated
slow|adj|chậm chạp|sluggish / gradual
small|adj|nhỏ bé|compact / modest
smart|adj|thông minh|intelligent / shrewd
soft|adj|mềm mại|tender / supple
sorry|adj|xin lỗi, tiếc nuối|apologetic / regretful
special|adj|đặc biệt|distinctive / unique
strong|adj|mạnh mẽ|sturdy / resilient
sunny|adj|có nắng|bright / radiant
sweet|adj|ngọt ngào|pleasant / sugary
tall|adj|cao lớn|towering
thick|adj|dày|dense
thin|adj|mỏng, gầy|slender / slim
thirsty|adj|khát nước|parched
tidy|adj|ngăn nắp|well-organized
tired|adj|mệt mỏi|exhausted / fatigued
true|adj|đúng sự thật|valid / factual
ugly|adj|xấu xí|unattractive / unsightly
useful|adj|hữu ích|practical / beneficial
warm|adj|ấm áp|mild / cordial
weak|adj|yếu ớt|fragile / feeble
wet|adj|ẩm ướt|damp / soaked
wide|adj|rộng rãi|broad / expansive
wild|adj|hoang dã|untamed
wise|adj|khôn ngoan|prudent / judicious
wonderful|adj|tuyệt diệu|magnificent
wrong|adj|sai lầm|erroneous / mistaken
young|adj|trẻ tuổi|youthful
`);

  // STAGE 2: Oxford 3000 B1 — Education, Health, Environment, Work
  loadGroup(2, '4.5', 'Education', `
ability|n|khả năng, năng lực|competence / aptitude
absent|adj|vắng mặt|away / missing
academic|adj|thuộc học thuật|scholarly
achieve|v|đạt được|accomplish / attain
advice|n|lời khuyên|guidance / counsel
answer|n|câu trả lời|response / solution
article|n|bài báo|piece / essay
assignment|n|bài tập lớn|task / coursework
attend|v|tham dự|participate in
beginner|n|người mới bắt đầu|novice
biology|n|sinh học|life science
board|n|bảng viết, ban giám đốc|panel / committee
campus|n|khuôn viên trường|grounds
certificate|n|chứng chỉ|credential
chapter|n|chương sách|section
chemistry|n|hóa học|chemical science
classroom|n|lớp học|lecture hall
coach|n|huấn luyện viên|mentor / instructor
college|n|trường cao đẳng, đại học|institution
concentrate|v|tập trung|focus intensely
course|n|khóa học|program / curriculum
degree|n|bằng cấp|qualification
dictionary|n|từ điển|lexicon
diploma|n|bằng tốt nghiệp|certification
discuss|v|thảo luận|deliberate
doubt|n|sự nghi ngờ|uncertainty / skepticism
educate|v|giáo dục|instruct / enlighten
elementary|adj|cơ bản, tiểu học|foundational
essay|n|bài tiểu luận|composition
exam|n|kỳ thi|assessment
example|n|ví dụ|illustration
fail|v|thất bại, trượt|fall short
geography|n|địa lý học|earth studies
grade|n|điểm số, cấp lớp|mark / evaluation
grammar|n|ngữ pháp|syntax
guide|n|hướng dẫn viên|manual / mentor
history|n|lịch sử|chronicle
homework|n|bài tập về nhà|assigned work
improve|v|cải thiện|enhance / refine
include|v|bao gồm|incorporate
information|n|thông tin|data / intelligence
instruction|n|sự chỉ dẫn|directive
knowledge|n|kiến thức|understanding / expertise
language|n|ngôn ngữ|tongue / idiom
lecture|n|bài giảng|seminar / address
lesson|n|bài học|module
level|n|trình độ, mức độ|tier / standard
literature|n|văn học|literary works
mark|n|dấu hiệu, điểm|score / grade
mathematics|n|toán học|numeracy
meaning|n|ý nghĩa|significance
memory|n|trí nhớ|recall / retention
method|n|phương pháp|approach / methodology
mistake|n|lỗi lầm|error / oversight
note|n|ghi chú|annotation
opinion|n|ý kiến, quan điểm|viewpoint / stance
pass|v|vượt qua, đỗ|succeed / clear
physics|n|vật lý học|physical science
practice|v|luyện tập|rehearse / drill
primary|adj|chính, tiểu học|principal / fundamental
problem|n|vấn đề|issue / dilemma
professor|n|giáo sư|academic scholar
progress|n|tiến bộ|advancement
project|n|dự án|initiative
pronounce|v|phát âm|articulate
pupil|n|học sinh|learner
qualification|n|trình độ chuyên môn|credential
question|n|câu hỏi|inquiry
reason|n|lý do|rationale
report|n|báo cáo|account / briefing
research|n|nghiên cứu|investigation
result|n|kết quả|outcome / consequence
review|v|ôn tập, xem lại|revise / assess
rule|n|quy tắc|regulation
school|n|trường học|academy
science|n|khoa học|empirical field
score|n|điểm số|rating
secondary|adj|phụ, trung học|subordinate
sentence|n|câu văn|clause
skill|n|kỹ năng|proficiency
solution|n|giải pháp|remedy / resolution
student|n|sinh viên|undergraduate
subject|n|môn học, chủ đề|discipline
succeed|v|thành công|thrive / prosper
summary|n|bản tóm tắt|synopsis
system|n|hệ thống|framework
task|n|nhiệm vụ|assignment
term|n|học kỳ, thuật ngữ|semester / expression
test|n|bài kiểm tra|evaluation
textbook|n|sách giáo khoa|coursebook
topic|n|chủ đề|theme
translate|v|dịch thuật|interpret / render
understand|v|hiểu rõ|comprehend
university|n|trường đại học|higher institution
vocabulary|n|từ vựng|lexicon
`);

  loadGroup(2, '4.5', 'Health', `
ache|n|cơn đau nhức|discomfort
allergy|n|dị ứng|hypersensitivity
ambulance|n|xe cứu thương|emergency vehicle
ankle|n|mắt cá chân|joint
appetite|n|cảm giác thèm ăn|craving
appointment|n|lịch hẹn khám|consultation
aspirin|n|thuốc giảm đau|painkiller
balance|n|sự cân bằng|equilibrium
bandage|n|băng gạc|dressing
blood|n|máu, huyết|circulation
bone|n|xương|skeleton
brain|n|não bộ|mind / cognition
breath|n|hơi thở|respiration
cancer|n|ung thư|malignancy
clinic|n|phòng khám|medical center
cough|v|ho|clear throat
cure|v|chữa khỏi|remedy / heal
dentist|n|nha sĩ|dental surgeon
diet|n|chế độ ăn|nutrition plan
disease|n|bệnh tật|illness / disorder
doctor|n|bác sĩ|physician
dose|n|liều thuốc|portion
drug|n|thuốc men|medication
energy|n|năng lượng|vitality / stamina
exercise|n|tập thể dục|physical activity
fever|n|cơn sốt|high temperature
fit|adj|khỏe khoắn, cân đối|athletic
flu|n|bệnh cúm|influenza
gym|n|phòng tập gym|fitness studio
habit|n|thói quen|routine
headache|n|đau đầu|migraine
health|n|sức khỏe|well-being
heart|n|trái tim|cardiac organ
hospital|n|bệnh viện|infirmary
hurt|v|làm đau, bị đau|injure
illness|n|căn bệnh|ailment
injury|n|chấn thương|trauma / wound
lung|n|phổi|respiratory organ
medicine|n|y học, thuốc|pharmaceutical
mental|adj|thuộc tinh thần|psychological
muscle|n|cơ bắp|tissue
nurse|n|y tá|caregiver
nutrition|n|dinh dưỡng|nourishment
pain|n|nỗi đau|agony / ache
patient|n|bệnh nhân|client
pharmacy|n|nhà thuốc|chemist
pill|n|viên thuốc|tablet / capsule
poison|n|chất độc|toxin
recover|v|hồi phục|recuperate
relax|v|thư giãn|unwind
risk|n|rủi ro|hazard
shoulder|n|bờ vai|upper back
skin|n|làn da|epidermis
sleep|n|giấc ngủ|slumber
smoke|v|hút thuốc|inhale
stomach|n|dạ dày|abdomen
stress|n|căng thẳng|pressure / strain
surgery|n|ca phẫu thuật|operation
symptom|n|triệu chứng|indication
therapy|n|liệu pháp|treatment
throat|n|cổ họng|pharynx
tiredness|n|sự mệt mỏi|fatigue
tooth|n|cái răng|molar
treatment|n|sự điều trị|intervention
vaccine|n|vắc-xin|immunization
virus|n|vi rút|pathogen
vitamin|n|vitamin, sinh tố|supplement
weight|n|cân nặng|mass
wound|n|vết thương|injury
`);

  loadGroup(2, '5.0', 'Environment', `
agriculture|n|nông nghiệp|farming
animal|n|động vật|fauna
atmosphere|n|bầu khí quyển|air layer
beach|n|bãi biển|shoreline
branch|n|cành cây, chi nhánh|bough / division
climate|n|khí hậu|weather pattern
cloud|n|đám mây|vapor
coal|n|than đá|fossil fuel
coast|n|bờ biển|seaboard
countryside|n|miền quê|rural area
crop|n|mùa màng, vụ mùa|harvest
desert|n|sa mạc|arid region
earth|n|trái đất, đất|planet / soil
energy|n|năng lượng|power
environment|n|môi trường|surroundings
farm|n|trang trại|estate
field|n|cánh đồng, lĩnh vực|meadow / domain
fire|n|lửa, đám cháy|blaze / inferno
flood|n|lũ lụt|inundation
flower|n|bông hoa|blossom
fog|n|sương mù|mist / haze
forest|n|khu rừng|woodland
fuel|n|nhiên liệu|propellant
gas|n|khí đốt|vapor / emissions
global|adj|toàn cầu|worldwide
grass|n|bãi cỏ|turf
ground|n|mặt đất|surface
hill|n|ngọn đồi|mound / ridge
ice|n|băng đá|frost
island|n|hòn đảo|isle
jungle|n|rừng nhiệt đới|rainforest
lake|n|cái hồ|lagoon
land|n|đất liền|terrain
leaf|n|chiếc lá|foliage
mountain|n|ngọn núi|peak / summit
nature|n|thiên nhiên|wilderness
ocean|n|đại dương|sea
oil|n|dầu mỏ|petroleum
plant|n|thực vật, nhà máy|flora / facility
plastic|n|nhựa|polymer
pollution|n|sự ô nhiễm|contamination
power|n|điện năng, quyền lực|electricity
protect|v|bảo vệ|safeguard / shield
rain|n|cơn mưa|rainfall / precipitation
recycle|v|tái chế|reprocess
resource|n|tài nguyên|asset / supply
river|n|dòng sông|waterway
rock|n|tảng đá|boulder
sand|n|cát|grain
save|v|tiết kiệm, bảo tồn|preserve
sea|n|biển cả|marine area
seed|n|hạt giống|kernel
shadow|n|bóng râm|shade
sky|n|bầu trời|heavens
snow|n|tuyết|snowfall
soil|n|đất trồng|earth / loam
solar|adj|thuộc mặt trời|photovoltaic
species|n|loài sinh vật|organism
stone|n|viên đá|pebble
storm|n|cơn bão|tempest
sunlight|n|ánh nắng|daylight
temperature|n|nhiệt độ|climate reading
tree|n|cái cây|timber
valley|n|thung lũng|basin
waste|n|rác thải, lãng phí|refuse / squander
water|n|nước|hydration
wave|n|con sóng|surge
weather|n|thời tiết|conditions
wind|n|cơn gió|breeze / gale
wood|n|gỗ|lumber
`);

  // STAGE 3: Oxford 3000 B2 — Work & Economy, Technology, Society
  loadGroup(3, '5.5', 'Work & Economy', `
account|n|tài khoản, báo cáo|ledger
accountant|n|kế toán viên|auditor
advertise|v|quảng cáo|promote / publicize
agency|n|công ty môi giới, cơ quan|bureau / firm
agreement|n|thỏa thuận|accord / contract
allowance|n|tiền phụ cấp|stipend
apply|v|ứng tuyển, áp dụng|submit an application
approve|v|phê duyệt|authorize / endorse
arrange|v|sắp xếp|coordinate
assist|v|hỗ trợ|facilitate
available|adj|có sẵn, rảnh|accessible
bankrupt|adj|phá sản|insolvent
benefit|n|lợi ích, phúc lợi|advantage / perk
bonus|n|tiền thưởng|incentive
borrow|v|vay vốn|obtain credit
boss|n|sếp, quản lý|supervisor
brand|n|thương hiệu|trademark
budget|n|ngân sách|financial plan
business|n|kinh doanh|enterprise
candidate|n|ứng viên|applicant
career|n|sự nghiệp|vocation
cash|n|tiền mặt|currency
client|n|khách hàng|patron
colleague|n|đồng nghiệp|associate / peer
company|n|công ty|corporation
compete|v|cạnh tranh|contend / rival
confirm|v|xác nhận|verify / validate
consumer|n|người tiêu dùng|buyer
contact|n|liên hệ|liaison
contract|n|hợp đồng|agreement
cost|n|chi phí|expense / outlay
credit|n|tín dụng|borrowing limit
currency|n|tiền tệ|tender
customer|n|khách hàng|clientele
deadline|n|hạn chót|due date
deal|n|thương vụ|transaction
debt|n|khoản nợ|liability
decision|n|quyết định|resolution
deliver|v|giao nhận|dispatch
demand|n|nhu cầu|appetite
department|n|phòng ban|division
deposit|n|tiền đặt cọc|down payment
discount|n|giảm giá|rebate / markdown
earn|v|kiếm tiền|generate income
economy|n|nền kinh tế|market system
employ|v|tuyển dụng|recruit / hire
employee|n|nhân viên|staff member
employer|n|nhà tuyển dụng|company
export|v|xuất khẩu|ship abroad
factory|n|nhà máy|manufacturing plant
fee|n|lệ phí|charge / tariff
finance|n|tài chính|capital management
fund|n|quỹ tiền|endowment
goal|n|mục tiêu|objective
goods|n|hàng hóa|merchandise
growth|n|sự tăng trưởng|expansion
hire|v|thuê nhân công|engage
import|v|nhập khẩu|bring in
income|n|thu nhập|earnings / revenue
industry|n|ngành công nghiệp|sector
inflation|n|lạm phát|price surge
insurance|n|bảo hiểm|coverage
invest|v|đầu tư|allocate capital
invoice|n|hóa đơn|bill / statement
issue|n|vấn đề, phát hành|matter / concern
job|n|công việc|occupation
launch|v|ra mắt|unveil / roll out
loan|n|khoản vay|advance
loss|n|thua lỗ|deficit
manage|v|quản lý|oversee / administer
manufacture|v|sản xuất|produce / fabricate
market|n|thị trường|commerce
meeting|n|cuộc họp|conference
money|n|tiền bạc|capital
negotiate|v|đàm phán|bargain / confer
offer|v|đề nghị|propose
office|n|văn phòng|workplace
order|n|đơn hàng|purchase request
owner|n|chủ sở hữu|proprietor
partner|n|đối tác|collaborator
payment|n|khoản thanh toán|remittance
percent|n|phần trăm|proportion
permission|n|sự cho phép|consent
price|n|giá cả|valuation
product|n|sản phẩm|commodity
profit|n|lợi nhuận|margin / yield
promote|v|thăng chức, quảng bá|advance / endorse
purchase|v|mua sắm|acquire
quality|n|chất lượng|caliber
raise|v|tăng lương, gây quỹ|elevate
rate|n|tỷ lệ, mức giá|ratio / tariff
receive|v|nhận được|obtain
reduce|v|cắt giảm|curtail / diminish
refund|n|hoàn tiền|reimbursement
register|v|đăng ký|enroll
rent|n|tiền thuê|lease fee
require|v|yêu cầu|necessitate
resign|v|từ chức|step down
retail|n|bán lẻ|consumer sales
retire|v|nghỉ hưu|step back
salary|n|tiền lương|compensation
sale|n|bán hàng, giảm giá|clearance
schedule|n|lịch trình|timetable
sell|v|bán ra|distribute
service|n|dịch vụ|offering
share|n|cổ phần|equity
staff|n|đội ngũ nhân viên|personnel
store|n|cửa hàng|outlet
strategy|n|chiến lược|blueprint
strike|n|cuộc đình công|walkout
success|n|thành công|accomplishment
supply|n|nguồn cung|provision
support|n|hỗ trợ|backing
target|n|chỉ tiêu|benchmark
tax|n|thuế|levy
team|n|đội nhóm|unit
trade|n|thương mại|commerce
train|v|đào tạo|coach / mentor
value|n|giá trị|worth
wage|n|tiền công theo giờ|pay
worker|n|người lao động|laborer
`);

  loadGroup(3, '6.0', 'Technology', `
access|n|quyền truy cập|entry
account|n|tài khoản số|profile
algorithm|n|thuật toán|computational rule
app|n|ứng dụng|software tool
attach|v|đính kèm file|append
backup|n|bản sao lưu|archive copy
battery|n|pin năng lượng|power cell
browser|n|trình duyệt web|navigator
bug|n|lỗi phần mềm|defect / glitch
button|n|nút bấm|control
cable|n|dây cáp|cord
camera|n|máy ảnh|lens device
charge|v|sạc pin|energize
chip|n|vi mạch|microchip
click|v|nhấp chuột|select
cloud|n|điện toán đám mây|remote storage
code|n|mã lập trình|script
connect|v|kết nối|link / couple
cursor|n|con trỏ|pointer
data|n|dữ liệu|dataset
database|n|cơ sở dữ liệu|repository
delete|v|xóa bỏ|erase / remove
device|n|thiết bị|gadget / apparatus
digital|adj|kỹ thuật số|electronic
download|v|tải xuống|retrieve
email|n|thư điện tử|electronic mail
engine|n|động cơ, bộ máy|motor
error|n|lỗi hệ thống|fault / anomaly
feature|n|tính năng|capability
file|n|tệp tin|document
folder|n|thư mục|directory
gadget|n|tiện ích công nghệ|device
hardware|n|phần cứng|equipment
icon|n|biểu tượng|symbol
install|v|cài đặt|deploy / set up
internet|n|mạng toàn cầu|web
keyboard|n|bàn phím|keypad
laptop|n|máy tính xách tay|notebook PC
link|n|đường dẫn liên kết|URL
login|n|đăng nhập|sign in
machine|n|máy móc|machinery
memory|n|bộ nhớ|storage
message|n|tin nhắn|dispatch
mobile|adj|di động|portable
monitor|n|màn hình|display
network|n|mạng lưới|infrastructure
online|adj|trực tuyến|connected
output|n|đầu ra|yield
password|n|mật khẩu|passcode
platform|n|nền tảng|ecosystem
plug|n|phích cắm|connector
printer|n|máy in|printing unit
privacy|n|quyền riêng tư|confidentiality
program|n|chương trình|application
reboot|v|khởi động lại|restart
robot|n|người máy|automaton
router|n|bộ định tuyến mạng|gateway
satellite|n|vệ tinh|orbiter
save|v|lưu trữ|store / preserve
scan|v|quét tài liệu|digitize
screen|n|màn hình hiển thị|panel
search|v|tìm kiếm|query
security|n|bảo mật|safeguard
sensor|n|cảm biến|detector
server|n|máy chủ|host
setting|n|cài đặt|configuration
signal|n|tín hiệu|transmission
site|n|trang web|portal
software|n|phần mềm|program suite
speaker|n|loa ngoài|audio unit
speed|n|tốc độ|velocity
storage|n|bộ nhớ lưu trữ|capacity
system|n|hệ điều hành|architecture
tablet|n|máy tính bảng|slate
tool|n|công cụ|utility
update|v|cập nhật|upgrade / patch
upload|v|tải lên|transmit
user|n|người dùng|consumer
version|n|phiên bản|edition
video|n|đoạn phim|clip / footage
virtual|adj|ảo, trực tuyến|simulated
website|n|trang thông tin|webpage
wireless|adj|không dây|cordless
`);
})();
