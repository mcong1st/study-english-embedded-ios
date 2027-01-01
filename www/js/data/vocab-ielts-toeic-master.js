window.LexiApp = window.LexiApp || {};

// IELTS 7.0-8.5 (C1-C2), AWL & TOEIC 800-990 Master Pack — auto-deduplicated against existing VOCAB_BANK
(function () {
  const bank = (window.LexiApp.VOCAB_BANK = window.LexiApp.VOCAB_BANK || []);
  const seen = new Set(bank.map((w) => String(w.word || '').trim().toLowerCase()));
  let seq = 4000;

  function makeExample(word, pos, meaning, topic) {
    if (pos === 'v') {
      return {
        en: `Effective leaders ${word} complex risks before expanding ${topic.toLowerCase()} initiatives.`,
        vi: `Các nhà lãnh đạo giỏi sẽ "${meaning}" các rủi ro phức tạp trước khi mở rộng sáng kiến ${topic}.`
      };
    }
    if (pos === 'adj') {
      return {
        en: `Analysts described the policy shift as remarkably ${word} for long-term ${topic.toLowerCase()} stability.`,
        vi: `Giới phân tích đánh giá thay đổi chính sách này khá "${meaning}" cho sự ổn định lâu dài về ${topic}.`
      };
    }
    if (pos === 'adv') {
      return {
        en: `The evidence shifted ${word}, prompting researchers to revise their initial hypothesis.`,
        vi: `Bằng chứng đã thay đổi theo hướng "${meaning}", buộc giới nghiên cứu sửa lại giả thuyết ban đầu.`
      };
    }
    return {
      en: `A clear grasp of "${word}" strengthens academic writing and TOEIC/IELTS ${topic.toLowerCase()} comprehension.`,
      vi: `Nắm chắc "${word}" (${meaning}) giúp nâng cao bài viết học thuật và khả năng đọc hiểu chủ đề ${topic}.`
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
      const ex = makeExample(word, pos, meaning, topic);
      seq += 1;
      bank.push({
        id: 'im' + seq,
        stageId,
        band,
        topic,
        word,
        ipa: `(${pos})`,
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

  // STAGE 3-4: Academic Word List (AWL Core)
  loadGroup(3, '6.5', 'Academic Verbs', `
abandon|v|từ bỏ hoàn toàn|forsake / relinquish
abstract|adj|trừu tượng|conceptual / theoretical
accumulate|v|tích lũy dần|amass / accrue
acknowledge|v|thừa nhận, công nhận|recognize / concede
acquire|v|tiếp thu, mua lại|obtain / procure
adapt|v|thích nghi, điều chỉnh|adjust / acclimate
adequate|adj|đầy đủ, thỏa đáng|sufficient / satisfactory
adjust|v|điều chỉnh lại|calibrate / modify
administer|v|quản trị, thi hành|govern / oversee
advocate|v|ủng hộ mạnh mẽ|champion / endorse
affect|v|tác động, ảnh hưởng|influence / impact
allocate|v|phân bổ nguồn lực|apportion / earmark
alter|v|thay đổi một phần|modify / amend
amend|v|sửa đổi văn bản/luật|revise / rectify
analyze|v|phân tích kỹ|scrutinize / dissect
anticipate|v|dự đoán trước|foresee / envisage
apparent|adj|rõ ràng, hiển nhiên|evident / manifest
append|v|đính kèm, bổ sung|attach / annex
appreciate|v|đánh giá cao, trân trọng|value / acknowledge
approach|v|tiếp cận vấn đề|tackle / address
appropriate|adj|thích hợp, đúng mực|fitting / suitable
approximate|adj|xấp xỉ, gần đúng|estimated / rough
arbitrary|adj|tùy tiện, độc đoán|capricious / random
aspect|n|khía cạnh|facet / dimension
assemble|v|tập hợp, lắp ráp|compile / convene
assess|v|đánh giá chất lượng|evaluate / appraise
assign|v|phân công, giao việc|delegate / designate
assist|v|hỗ trợ|facilitate / aid
assume|v|giả định, đảm nhận|presume / presuppose
assure|v|cam đoan, bảo đảm|reassure / guarantee
attain|v|đạt được mục tiêu|achieve / accomplish
attribute|v|quy cho nguyên nhân|ascribe / credit
authorize|v|ủy quyền, phê duyệt|sanction / empower
automate|v|tự động hóa|mechanize
bias|n|sự thiên vị, thành kiến|prejudice / inclination
bond|n|sự gắn kết, trái phiếu|tie / alliance
bulk|n|phần lớn, số lượng lớn|majority / mass
capable|adj|có đủ năng lực|competent / proficient
capacity|n|sức chứa, năng lực|capability / volume
cease|v|chấm dứt, ngừng lại|halt / terminate
challenge|v|thách thức, chất vấn|contest / dispute
channel|v|hướng nguồn lực vào|direct / funnel
cite|v|trích dẫn nguồn|reference / quote
clarify|v|làm sáng tỏ|elucidate / illuminate
classical|adj|cổ điển, kinh điển|traditional
coherent|adj|mạch lạc, chặt chẽ|cohesive / lucid
coincide|v|trùng hợp đồng thời|correspond / concur
collapse|v|sụp đổ hoàn toàn|crumble / disintegrate
colleague|n|đồng nghiệp|counterpart / peer
commence|v|bắt đầu trang trọng|initiate / inaugurate
comment|v|nhận xét, bình luận|remark / observe
commission|v|ủy nhiệm, đặt làm|authorize / appoint
commit|v|cam kết thực hiện|pledge / dedicate
commodity|n|hàng hóa cơ bản|merchandise / staple
communicate|v|truyền đạt thông tin|convey / articulate
community|n|cộng đồng|populace / society
compatible|adj|tương thích, phù hợp|harmonious / aligned
compensate|v|bồi thường, bù đắp|offset / reimburse
compile|v|biên soạn, tổng hợp|assemble / collate
complement|v|bổ trợ hoàn hảo cho|supplement / enhance
complex|adj|phức tạp|intricate / multifaceted
component|n|thành phần cấu tạo|constituent / element
compound|v|làm trầm trọng thêm|exacerbate / aggravate
comprehensive|adj|toàn diện sâu rộng|exhaustive / thorough
comprise|v|bao gồm, cấu thành|consist of / encompass
compute|v|tính toán|calculate / quantify
conceive|v|hình dung, thai nghén ý tưởng|envision / devise
concentrate|v|tập trung cao độ|focus / converge
concept|n|khái niệm|notion / construct
conclude|v|kết luận|deduce / infer
concurrent|adj|diễn ra song song|simultaneous
conduct|v|tiến hành, thực hiện|execute / carry out
confer|v|trao tặng, hội ý|bestow / consult
confine|v|giới hạn trong phạm vi|restrict / constrain
confirm|v|xác nhận chắc chắn|corroborate / verify
conflict|n|mâu thuẫn, xung đột|friction / discord
conform|v|tuân thủ chuẩn mực|comply / adhere
consent|n|sự đồng thuận|approval / permission
consequent|adj|hệ quả tất yếu|resultant / ensuing
considerable|adj|đáng kể, lớn|substantial / sizable
consist|v|bao gồm|comprise / embody
constant|adj|liên tục không đổi|incessant / persistent
constitute|v|cấu thành, tạo nên|form / comprise
constrain|v|kìm hãm, hạn chế|curb / restrict
construct|v|xây dựng, kiến tạo|erect / formulate
consult|v|tham vấn chuyên gia|confer with
consume|v|tiêu thụ|expend / deplete
contemporary|adj|đương đại|modern / current
context|n|bối cảnh|circumstance / backdrop
contradict|v|mâu thuẫn trái ngược|refute / negate
contrary|adj|trái ngược hoàn toàn|opposing / antithetical
contrast|v|đối chiếu tương phản|juxtapose
contribute|v|đóng góp|furnish / facilitate
controversy|n|sự tranh cãi gay gắt|dispute / contention
convene|v|triệu tập cuộc họp|assemble / summon
converse|v|trò chuyện, đảo ngược|interact
convert|v|chuyển đổi hình thái|transform / adapt
convince|v|thuyết phục hoàn toàn|persuade / assure
cooperate|v|hợp tác|collaborate / synergize
coordinate|v|điều phối đồng bộ|orchestrate / synchronize
core|n|cốt lõi trung tâm|nucleus / crux
corporate|adj|thuộc tập đoàn|commercial / enterprise
correspond|v|tương ứng, trao đổi thư|align / match
create|v|sáng tạo, tạo ra|generate / forge
credit|v|ghi nhận công lao|attribute / ascribe
criteria|n|tiêu chí đánh giá|benchmarks / standards
crucial|adj|mang tính quyết định|pivotal / vital
currency|n|tiền tệ, sự lưu hành|medium of exchange
cycle|n|chu kỳ tuần hoàn|loop / sequence
debate|n|cuộc tranh luận|discourse / deliberation
decade|n|thập kỷ (10 năm)|ten-year span
decline|v|suy giảm, từ chối|dwindle / turn down
deduce|v|suy luận logic|infer / derive
define|v|định nghĩa rõ|delineate / specify
definite|adj|rõ ràng, dứt khoát|explicit / conclusive
demonstrate|v|chứng minh, minh họa|substantiate / exhibit
denote|v|biểu thị, mang nghĩa|signify / designate
deny|v|phủ nhận|refute / repudiate
depress|v|làm suy thoái, buồn|dampen / suppress
derive|v|bắt nguồn từ|stem from / originate
designate|v|chỉ định, bổ nhiệm|appoint / earmark
despite|prep|bất chấp|notwithstanding
detect|v|phát hiện tinh vi|discern / identify
deviate|v|đi chệch chuẩn|diverge / stray
devote|v|cống hiến hết mình|dedicate / commit
differentiate|v|phân biệt rõ ràng|distinguish / discern
dimension|n|chiều kích, khía cạnh|aspect / facet
diminish|v|thu nhỏ, suy giảm|dwindle / subside
discrete|adj|riêng biệt, rời rạc|distinct / separate
discriminate|v|phân biệt đối xử|marginalize
displace|v|thay thế, đẩy rời chỗ|supplant / uproot
display|v|trưng bày, thể hiện|exhibit / manifest
dispose|v|xử lý bỏ đi|discard / eliminate
distinct|adj|riêng biệt rõ nét|unmistakable
distort|v|bóp méo sự thật|misrepresent / skew
distribute|v|phân phối đều|disperse / allocate
diverse|adj|đa dạng phong phú|varied / heterogeneous
document|v|ghi chép lưu hồ sơ|chronicle / record
domain|n|lĩnh vực chuyên môn|sphere / realm
domestic|adj|trong nước, gia đình|internal / household
dominate|v|chi phối, thống lĩnh|prevail / command
draft|v|soạn thảo nháp|compose / outline
dramatic|adj|mạnh mẽ, đột ngột|striking / drastic
duration|n|khoảng thời gian diễn ra|span / timeframe
dynamic|adj|năng động, biến đổi|vibrant / evolving
`);

  // STAGE 4: TOEIC 800-990 Business & Corporate Mastery
  loadGroup(4, '7.0', 'TOEIC Business', `
acquisition|n|sự mua lại công ty|takeover / buyout
adjourn|v|tạm hoãn phiên họp|suspend / recess
affluent|adj|giàu có, sung túc|prosperous / wealthy
agenda|n|chương trình nghị sự|docket / itinerary
alliance|n|liên minh hợp tác|coalition / partnership
amortize|v|khấu hao dần khoản nợ|write off gradually
annual|adj|thường niên, hằng năm|yearly
appraisal|n|sự đánh giá năng lực|evaluation / assessment
arbitration|n|phân xử trọng tài|mediation
arrears|n|khoản nợ quá hạn|overdue balance
asset|n|tài sản giá trị|holding / resource
audit|n|cuộc kiểm toán|inspection / review
authorize|v|ủy quyền hợp pháp|approve / empower
backorder|n|đơn hàng đang nợ giao|pending shipment
balance sheet|n|bảng cân đối kế toán|financial statement
benchmark|n|chuẩn mực đối chiếu|yardstick / standard
bid|n|giá dự thầu|tender / proposal
billing|n|lập hóa đơn thanh toán|invoicing
binding|adj|ràng buộc pháp lý|enforceable
blueprint|n|bản thiết kế chi tiết|master plan
boardroom|n|phòng họp hội đồng|executive suite
bonus|n|tiền thưởng hiệu suất|incentive pay
bottleneck|n|điểm nghẽn tiến độ|choke point
branch|n|chi nhánh ngân hàng/công ty|subsidiary
breach|n|sự vi phạm hợp đồng|violation / infringement
break-even|adj|hòa vốn|cost-neutral
briefing|n|buổi họp phổ biến nhanh|debrief
broker|n|nhà môi giới|intermediary
buyout|n|thương vụ mua lại|acquisition
calibration|n|sự hiệu chỉnh chính xác|fine-tuning
capital|n|nguồn vốn kinh doanh|equity / funding
cargo|n|hàng hóa vận tải|freight / consignment
caterer|n|đơn vị phục vụ tiệc|food supplier
CEO|n|giám đốc điều hành|chief executive
clearance|n|giải phóng hàng, thanh lý|liquidation / approval
collateral|n|tài sản thế chấp|security pledge
commission|n|tiền hoa hồng|brokerage fee
compliance|n|sự tuân thủ quy định|adherence / conformity
concession|n|sự nhượng bộ|compromise
confidential|adj|bảo mật tuyệt đối|classified / restricted
conglomerate|n|tập đoàn đa ngành|holding group
consensus|n|sự đồng thuận tập thể|agreement / unanimity
consignment|n|lô hàng ký gửi|shipment
consolidate|v|hợp nhất, củng cố|merge / unify
consultant|n|chuyên gia tư vấn|advisor
contingency|n|kế hoạch dự phòng rủi ro|fallback plan
contractor|n|nhà thầu thi công|vendor / supplier
copyright|n|bản quyền tác giả|intellectual right
courtesy|n|sự lịch thiệp|civility / politeness
credential|n|chứng chỉ xác thực|qualification
customs|n|hải quan xuất nhập khẩu|border control
deficit|n|thâm hụt ngân sách|shortfall
delegate|v|ủy thác công việc|assign / entrust
depreciation|n|sự khấu hao tài sản|devaluation
deregulate|v|nới lỏng kiểm soát|liberalize
discrepancy|n|sự sai lệch số liệu|inconsistency
dispatch|v|điều phối giao đi|expedite / send out
dividend|n|cổ tức chia cho cổ đông|payout / return
downtime|n|thời gian ngừng vận hành|outage
downsizing|n|thu hẹp quy mô nhân sự|restructuring
due diligence|n|thẩm định kỹ lưỡng|thorough audit
earnings|n|thu nhập ròng|revenue / yield
eligible|adj|đủ điều kiện hưởng|qualified / entitled
endorse|v|xác nhận, ủng hộ|approve / back
entrepreneur|n|doanh nhân khởi nghiệp|founder / innovator
equity|n|vốn chủ sở hữu|stake / ownership
escrow|n|tài khoản ký quỹ trung gian|trust account
exempt|adj|được miễn trừ nghĩa vụ|excused / immune
expedite|v|đẩy nhanh tiến độ|accelerate / hasten
expenditure|n|khoản chi tiêu|outlay / spending
expertise|n|chuyên môn sâu|mastery / proficiency
expiration|n|ngày hết hạn|termination
facility|n|cơ sở vật chất|premises / plant
feasibility|n|tính khả thi|viability
fiscal|adj|thuộc tài khóa|financial / budgetary
flagship|adj|chủ lực, tiêu biểu|premier / leading
fluctuate|v|biến động lên xuống|oscillate / vary
forecast|n|bản dự báo|projection / outlook
franchise|n|nhượng quyền thương hiệu|license
freight|n|cước phí / hàng vận chuyển|cargo / shipping
fringe benefit|n|phúc lợi ngoài lương|perk
gross|adj|tổng trước khấu trừ|total / aggregate
headquarters|n|trụ sở chính|head office
honorarium|n|thù lao diễn giả|stipend / fee
incentive|n|động lực khuyến khích|stimulus / bonus
incumbent|adj|đương nhiệm|current holder
indemnify|v|bồi thường thiệt hại|compensate / insure
infrastructure|n|cơ sở hạ tầng|framework
insolvent|adj|mất khả năng trả nợ|bankrupt
installment|n|khoản trả góp|periodic payment
intangible|adj|vô hình (thương hiệu)|non-physical
inventory|n|hàng tồn kho|stockpile / stock
itinerary|n|lịch trình chuyến đi|travel schedule
joint venture|n|liên doanh hợp tác|partnership
jurisdiction|n|thẩm quyền pháp lý|authority
keynote|n|bài phát biểu chủ đạo|plenary address
launch|v|khởi chạy sản phẩm|inaugurate / debut
lease|n|hợp đồng thuê dài hạn|rental contract
ledger|n|sổ cái kế toán|account book
leverage|v|tận dụng tối đa đòn bẩy|harness / utilize
liability|n|nghĩa vụ nợ pháp lý|obligation / debt
liquidation|n|thanh lý giải thể|sell-off
logistics|n|hậu cần chuỗi cung ứng|supply operations
lucrative|adj|sinh lời cao|profitable / rewarding
mandatory|adj|bắt buộc thực hiện|compulsory / obligatory
margin|n|biên lợi nhuận|spread / profit gap
memo|n|bản ghi nhớ nội bộ|memorandum
merchandise|n|hàng hóa bán lẻ|goods / wares
merger|n|sự sáp nhập doanh nghiệp|consolidation
milestone|n|cột mốc quan trọng|landmark
minutes|n|biên bản cuộc họp|meeting notes
monopoly|n|sự độc quyền|exclusive control
mortgage|n|khoản vay thế chấp nhà|home loan
negotiable|adj|có thể thương lượng|flexible / open
net profit|n|lợi nhuận ròng|bottom line
non-disclosure|adj|bảo mật không tiết lộ|confidential
overhead|n|chi phí vận hành cố định|operating cost
overseas|adv|ở nước ngoài|abroad
patent|n|bằng sáng chế|exclusive right
payroll|n|bảng lương nhân viên|salary roll
penalty|n|tiền phạt vi phạm|fine / sanction
pending|adj|đang chờ xử lý|unresolved
perk|n|đặc quyền nhân viên|benefit
pipeline|n|quy trình dự án đang chạy|queue / channel
portfolio|n|danh mục đầu tư|holdings
premises|n|mặt bằng kinh doanh|site / property
procurement|n|công tác mua sắm vật tư|purchasing
projection|n|dự báo số liệu|estimate / forecast
prospectus|n|bản cáo bạch đầu tư|brochure / brief
protocol|n|quy trình chuẩn|procedure
quarterly|adj|hằng quý (3 tháng)|every quarter
quota|n|hạn ngạch chỉ tiêu|allocation / limit
ratify|v|phê chuẩn chính thức|confirm / approve
rebate|n|tiền hoàn lại chiết khấu|refund / discount
recession|n|suy thoái kinh tế|downturn / slump
reimburse|v|hoàn trả chi phí|compensate / refund
remittance|n|khoản tiền chuyển trả|payment
renewal|n|sự gia hạn hợp đồng|extension
restructure|v|tái cơ cấu tổ chức|reorganize
retainer|n|phí giữ chỗ tư vấn|advance fee
revenue|n|doanh thu bán hàng|turnover / income
royalty|n|tiền bản quyền định kỳ|licensing fee
shareholder|n|cổ đông doanh nghiệp|stockholder
shortlist|v|chọn vào danh sách rút gọn|screen / select
solicit|v|kêu gọi, tìm kiếm khách|request / seek
solvent|adj|đủ khả năng thanh toán|financially sound
stakeholder|n|bên liên quan lợi ích|interested party
stipend|n|trợ cấp định kỳ|allowance
streamline|v|tinh gọn quy trình|optimize / simplify
subsidiary|n|công ty con|affiliate
subsidy|n|khoản trợ cấp nhà nước|grant / aid
surcharge|n|phụ phí cộng thêm|extra fee
surplus|n|sự thặng dư|excess / oversupply
tariff|n|thuế quan nhập khẩu|duty / levy
tender|n|hồ sơ dự thầu|bid / offer
tenure|n|nhiệm kỳ công tác|term of office
turnover|n|doanh số / tỷ lệ nghỉ việc|revenue / attrition
underwrite|v|bảo lãnh phát hành/rủi ro|insure / guarantee
unanimous|adj|nhất trí 100%|consensual
vacant|adj|còn bỏ trống (phòng/ghế)|unoccupied
vendor|n|nhà cung cấp|supplier
waive|v|miễn trừ một khoản phí|forgo / exempt
warranty|n|chế độ bảo hành|guarantee
wholesale|adj|bán buôn số lượng lớn|bulk
yield|n|lợi suất thu về|return / output
`);

  // STAGE 4-5: Oxford 5000 & IELTS Band 7.5 - 8.5+ (C1-C2 Mastery)
  loadGroup(5, '8.0', 'Society', `
aberration|n|sự sai lệch bất thường|anomaly / deviation
abstain|v|kiêng khem, bỏ phiếu trắng|refrain
accolade|n|giải thưởng danh giá|honor / distinction
acquiesce|v|miễn cưỡng chấp thuận|comply reluctantly
acumen|n|sự nhạy bén sắc sảo|astuteness / insight
adverse|adj|bất lợi, có hại|unfavorable / detrimental
aesthetic|adj|thuộc mỹ học, thẩm mỹ|artistic
alleviate|v|làm giảm bớt nỗi đau/khó khăn|mitigate / ease
altruistic|adj|vị tha, vì người khác|selfless / benevolent
ambiguous|adj|mơ hồ nhiều nghĩa|equivocal / vague
ameliorate|v|cải thiện tình thế xấu|improve / rectify
anachronism|n|sự lỗi thời sai niên đại|relic
analogous|adj|tương đồng có thể so sánh|comparable / parallel
anomaly|n|hiện tượng bất thường|irregularity
antagonize|v|chọc tức, gây thù địch|provoke / alienate
apathy|n|sự thờ ơ lãnh đạm|indifference
appease|v|xoa dịu cơn giận|placate / pacify
arduous|adj|gian nan vất vả|strenuous / laborious
articulate|v|diễn đạt lưu loát sắc nét|express clearly
ascertain|v|xác minh chắc chắn|verify / establish
astute|adj|sắc sảo, tinh tường|shrewd / perceptive
atrocity|n|hành động tàn bạo|outrage / cruelty
attrition|n|sự hao mòn dần nhân lực|erosion / depletion
augment|v|tăng cường, bổ sung lớn|amplify / expand
auspicious|adj|đầy hứa hẹn thuận lợi|favorable / propitious
austere|adj|khắc khổ, giản dị tối đa|stark / frugal
authentic|adj|đích thực, nguyên bản|genuine / bona fide
autonomous|adj|tự chủ độc lập|self-governing
aversion|n|sự ghét bỏ né tránh|antipathy / distaste
banal|adj|sáo rỗng, nhàm chán|trite / commonplace
benevolent|adj|nhân từ hảo tâm|charitable / magnanimous
benign|adj|lành tính, ôn hòa|harmless / gentle
bolster|v|củng cố nâng đỡ|reinforce / fortify
brevity|n|sự ngắn gọn súc tích|conciseness
bureaucracy|n|bộ máy quan liêu rườm rà|red tape
candid|adj|thẳng thắn chân thành|forthright / frank
catalyst|n|chất xúc tác thúc đẩy|impetus / spark
censure|v|khiển trách gay gắt|reprimand / condemn
chronicle|v|ghi chép theo dòng thời gian|record / document
circumvent|v|lách luật, tránh né khéo|bypass / evade
clandestine|adj|lén lút, bí mật|covert / furtive
coalesce|v|hợp nhất thành một khối|merge / converge
coercive|adj|mang tính cưỡng ép|compulsory / forceful
cogent|adj|thuyết phục logic sắc bén|compelling / lucid
cohesion|n|sự gắn kết bền chặt|unity / solidarity
commensurate|adj|tương xứng với mức độ|proportionate
compelling|adj|hấp dẫn khó cưỡng|persuasive / riveting
complacent|adj|tự mãn chủ quan|smug / self-satisfied
concede|v|miễn cưỡng thừa nhận|acknowledge / yield
conciliatory|adj|mang tính hòa giải|pacifying / diplomatic
concise|adj|cô đọng súc tích|succinct / terse
condone|v|dung túng, làm ngơ lỗi|tolerate / overlook
conducive|adj|có lợi tạo điều kiện cho|favorable / helpful
conflate|v|đánh đồng hai khái niệm|merge erroneously
conscientious|adj|tận tâm tỉ mỉ|diligent / scrupulous
constrain|v|ràng buộc kìm hãm|curb / restrict
contentious|adj|gây tranh cãi gay gắt|controversial
contingent|adj|phụ thuộc điều kiện|dependent / conditional
convoluted|adj|rối rắm phức tạp|intricate / labyrinthine
corroborate|v|củng cố bằng chứng|substantiate / verify
corrosive|adj|ăn mòn phá hủy ngầm|erosive / destructive
credible|adj|đáng tin cậy|trustworthy / reliable
culminate|v|lên đến đỉnh điểm|peak / conclude
culpable|adj|có lỗi đáng trách|blameworthy / guilty
curb|v|kiềm chế ngăn chặn|restrain / check
cursory|adj|qua loa hời hợt|superficial / hasty
cynical|adj|hoài nghi cay đắng|skeptical / jaded
dearth|n|sự khan hiếm thiếu hụt|scarcity / paucity
debilitate|v|làm suy yếu nặng nề|weaken / cripple
deference|n|sự tôn kính nhường nhịn|respect / homage
deleterious|adj|gây hại nghiêm trọng|harmful / pernicious
delineate|v|phác họa phân định rõ|outline / define
denounce|v|lên án công khai|condemn / criticize
deplete|v|làm cạn kiệt tài nguyên|exhaust / drain
deplore|v|phản đối thương tiếc sâu sắc|lament / condemn
deprecated|adj|lỗi thời không khuyến dùng|obsolete / discouraged
deride|v|chế nhạo giễu cợt|mock / ridicule
deter|v|ngăn chặn răn đe|discourage / dissuade
detrimental|adj|có hại cho sức khỏe/kinh tế|damaging / adverse
dichotomy|n|sự phân đôi đối lập|division / split
didactic|adj|mang tính giáo huấn|instructive / moralizing
diligent|adj|chăm chỉ cần mẫn|industrious / assiduous
discern|v|nhận ra tinh tế|perceive / distinguish
discord|n|sự bất hòa chia rẽ|conflict / strife
discourse|n|diễn ngôn thảo luận sâu|dialogue / discussion
disparate|adj|khác biệt hoàn toàn|divergent / distinct
disseminate|v|phổ biến lan tỏa rộng|circulate / broadcast
divergent|adj|phân kỳ khác hướng|differing / disparate
dogmatic|adj|giáo điều bảo thủ|rigid / doctrinal
dubious|adj|đáng ngờ không chắc chắn|questionable / skeptical
eclectic|adj|đa dạng chiết trung|diverse / wide-ranging
efficacy|n|tính hiệu quả thực tiễn|effectiveness / potency
egalitarian|adj|đề cao bình đẳng xã hội|equitable / democratic
elicit|v|khơi gợi phản hồi/thông tin|evoke / draw out
eloquent|adj|hùng biện lưu loát|articulate / expressive
elucidate|v|làm sáng tỏ vấn đề khó|clarify / illuminate
emulate|v|noi gương bắt chước tốt|imitate / mirror
endemic|adj|đặc hữu phổ biến vùng|indigenous / pervasive
enigma|n|điều bí ẩn khó hiểu|mystery / puzzle
entrenched|adj|bám rễ ăn sâu khó đổi|ingrained / deep-seated
ephemeral|adj|phù du ngắn ngủi|fleeting / transient
equitable|adj|công bằng hợp lý|fair / impartial
equivocal|adj|nước đôi mập mờ|ambiguous / evasive
eradicate|v|xóa sổ tận gốc|eliminate / abolish
erode|v|xói mòn suy giảm dần|undermine / wear away
erratic|adj|thất thường khó đoán|unpredictable / fickle
esoteric|adj|cao siêu khó hiểu với số đông|arcane / obscure
exacerbate|v|làm trầm trọng thêm|aggravate / worsen
exemplary|adj|gương mẫu xuất sắc|model / commendable
exhaustive|adj|kỹ lưỡng cạn kiệt mọi mặt|comprehensive / thorough
exonerate|v|minh oan giải tội|absolve / acquit
expedient|adj|thực dụng có lợi trước mắt|pragmatic / convenient
explicit|adj|rõ ràng tường minh|unambiguous / overt
extrapolate|v|ngoại suy dự đoán|infer / project
facetious|adj|đùa cợt không đúng lúc|flippant / jocular
fallacy|n|ngụy biện sai lầm logic|misconception / error
fastidious|adj|kỹ tính cầu toàn|meticulous / finicky
fervent|adj|nồng nhiệt tha thiết|passionate / ardent
foster|v|nuôi dưỡng thúc đẩy|cultivate / nurture
frivolous|adj|phù phiếm thiếu nghiêm túc|trivial / superficial
frugal|adj|tiết kiệm giản dị|thrifty / economical
futile|adj|vô ích không kết quả|pointless / vain
galvanize|v|kích động thôi thúc hành động|spur / mobilize
garrulous|adj|nói nhiều dài dòng|loquacious / verbose
gregarious|adj|thích giao du hòa đồng|sociable / extroverted
hamper|v|cản trở gây khó khăn|impede / hinder
harbinger|n|điềm báo dấu hiệu sớm|precursor / omen
hegemony|n|quyền bá chủ thống trị|dominance / supremacy
heterogeneous|adj|không đồng nhất đa dạng|diverse / varied
hierarchy|n|hệ thống thứ bậc|ranking / ladder
holistic|adj|tổng thể toàn diện|integrated / comprehensive
homogeneous|adj|đồng nhất giống nhau|uniform / identical
hubris|n|sự ngạo mạn thái quá|arrogance / conceit
hypothetical|adj|mang tính giả thuyết|theoretical / speculative
idiosyncratic|adj|mang nét lập dị riêng biệt|quirky / distinctive
illuminate|v|soi sáng giải thích rõ|clarify / enlighten
immutable|adj|bất biến không thể thay đổi|unchangeable / fixed
impartial|adj|công tâm không thiên vị|unbiased / neutral
impede|v|cản trở kìm hãm|obstruct / hamper
imperative|adj|cấp bách thiết yếu|vital / mandatory
impermeable|adj|không thấm nước/chất lỏng|impenetrable
impetus|n|động lực thúc đẩy|catalyst / momentum
implicit|adj|ngầm hiểu không nói thẳng|implied / tacit
impoverished|adj|nghèo nàn kiệt quệ|destitute / deprived
incessant|adj|liên miên không dứt|relentless / ceaseless
incongruous|adj|khập khiễng lạc quẻ|incompatible / mismatched
indiscriminate|adj|bừa bãi không phân biệt|random / unselective
inevitable|adj|tất yếu không thể tránh|unavoidable / certain
inexorable|adj|không thể ngăn cản nổi|relentless / unstoppable
ingenious|adj|khéo léo tài tình sáng tạo|inventive / clever
inherent|adj|vốn có nội tại|intrinsic / innate
innate|adj|bẩm sinh sẵn có|inborn / inherent
innovative|adj|đổi mới sáng tạo|groundbreaking / novel
insidious|adj|âm thầm nguy hiểm khôn lường|subtle / treacherous
instigate|v|xúi giục khởi phát|provoke / initiate
intangible|adj|vô hình không chạm được|abstract / immaterial
integral|adj|không thể tách rời|essential / fundamental
integrity|n|sự chính trực toàn vẹn|probity / honesty
intermittent|adj|ngắt quãng không liên tục|sporadic / periodic
intractable|adj|nan giải cứng đầu khó trị|stubborn / unmanageable
intrinsic|adj|bản chất bên trong|inherent / innate
inundate|v|làm ngập lụt, tràn ngập|overwhelm / flood
ironic|adj|mỉa mai trớ trêu|paradoxical / wry
irrefutable|adj|không thể bác bỏ được|indisputable / conclusive
juxtapose|v|đặt cạnh nhau đối chiếu|contrast / compare
laconic|adj|ngắn gọn cực ít lời|terse / succinct
lament|v|than thở tiếc nuối|bemoan / mourn
latent|adj|tiềm ẩn chưa lộ rõ|dormant / concealed
legacy|n|di sản để lại|heritage / bequest
legitimate|adj|hợp pháp chính đáng|valid / lawful
lucid|adj|sáng sủa rõ ràng dễ hiểu|coherent / crystal-clear
magnanimous|adj|cao thượng độ lượng|generous / noble
malleable|adj|dễ uốn nắn ảnh hưởng|pliable / adaptable
mandate|n|mệnh lệnh quyền ủy thác|directive / decree
manifest|v|biểu lộ rõ rệt|demonstrate / exhibit
marginalize|v|đẩy ra bên lề xã hội|exclude / disenfranchise
melancholy|n|nỗi u sầu man mác|gloom / sorrow
meticulous|adj|tỉ mỉ cực kỳ cẩn thận|scrupulous / thorough
mitigate|v|giảm nhẹ hậu quả xấu|alleviate / lessen
monotonous|adj|đơn điệu nhàm chán|tedious / repetitive
multifaceted|adj|đa diện nhiều khía cạnh|complex / nuanced
mundane|adj|tầm thường đời thường|ordinary / prosaic
nascent|adj|mới hình thành chớm nở|emerging / fledgling
negligible|adj|không đáng kể|insignificant / trivial
nuance|n|sắc thái tinh tế|subtlety / shade
oblique|adj|gián tiếp xiên chéo|indirect / evasive
obsolete|adj|lỗi thời lạc hậu|outdated / archaic
opaque|adj|đục mờ khó hiểu|obscure / impenetrable
optimum|adj|tối ưu nhất|ideal / peak
orthodox|adj|chính thống truyền thống|conventional / accepted
ostensible|adj|bề ngoài có vẻ như|apparent / purported
ostracize|v|tẩy chay cô lập khỏi nhóm|exclude / shun
paradigm|n|mô hình chuẩn mực tư duy|framework / archetype
paradox|n|nghịch lý mâu thuẫn|contradiction / irony
paramount|adj|tối thượng quan trọng nhất|supreme / foremost
partisan|adj|thiên vị phe phái|biased / one-sided
paucity|n|sự khan hiếm ít ỏi|scarcity / shortage
pedagogical|adj|thuộc sư phạm giảng dạy|educational / instructional
pejorative|adj|mang nghĩa miệt thị xấu|derogatory / disparaging
penchant|n|sở thích thiên hướng mạnh|proclivity / fondness
pernicious|adj|độc hại phá hủy ngấm ngầm|harmful / insidious
perpetuate|v|duy trì kéo dài mãi|sustain / prolong
pervasive|adj|lan tỏa khắp mọi nơi|ubiquitous / widespread
phenomenon|n|hiện tượng đặc biệt|occurrence / marvel
plausible|adj|hợp lý có vẻ đúng|credible / believable
polarize|v|gây phân cực chia rẽ sâu|divide sharply
pragmatic|adj|thực tế thực dụng hiệu quả|practical / realistic
precarious|adj|bấp bênh nguy hiểm|unstable / perilous
precedent|n|tiền lệ làm mẫu trước|example / benchmark
preclude|v|ngăn cản loại trừ khả năng|prevent / rule out
predominant|adj|chiếm ưu thế vượt trội|dominant / prevailing
prevalent|adj|phổ biến rộng rãi|widespread / rampant
pristine|adj|nguyên sơ tinh khiết|unspoiled / immaculate
proclivity|n|khuynh hướng tự nhiên|tendency / inclination
profound|adj|sâu sắc uyên thâm|deep / far-reaching
proliferate|v|sinh sôi gia tăng nhanh|multiply / mushroom
prominent|adj|nổi bật lỗi lạc|eminent / notable
propensity|n|xu hướng dễ mắc/làm|inclination / tendency
prosaic|adj|tầm thường thiếu sáng tạo|mundane / ordinary
prototype|n|nguyên mẫu thử nghiệm|model / blueprint
prudent|adj|thận trọng khôn ngoan|judicious / cautious
quagmire|n|tình thế sa lầy khó thoát|predicament / impasse
qualitative|adj|thuộc định tính chất lượng|descriptive
quantitative|adj|thuộc định lượng số liệu|numerical / measurable
quintessential|adj|tiêu biểu điển hình nhất|archetypal / classic
ramification|n|hệ lụy kéo theo phức tạp|consequence / repercussion
rational|adj|hợp lý có lý trí|logical / reasoned
rebut|v|phản bác bằng chứng cứ|refute / disprove
reciprocal|adj|có đi có lại tương hỗ|mutual / shared
reconcile|v|hòa giải dung hòa|harmonize / resolve
redundant|adj|dư thừa không cần thiết|superfluous / excess
refute|v|bác bỏ hoàn toàn|disprove / debunk
relegate|v|hạ bậc đẩy xuống dưới|demote / consign
relinquish|v|từ bỏ giao lại quyền|surrender / cede
resilient|adj|kiên cường dễ phục hồi|adaptable / hardy
rhetoric|n|lời lẽ hoa mỹ thuyết phục|oratory / eloquence
rigorous|adj|nghiêm ngặt chuẩn xác|stringent / thorough
robust|adj|vững mạnh bền bỉ|sturdy / resilient
salient|adj|nổi bật quan trọng nhất|prominent / striking
sanction|v|trừng phạt / phê chuẩn|penalize / authorize
scrupulous|adj|cẩn trọng liêm chính|meticulous / principled
scrutinize|v|soi xét kiểm tra kỹ|examine closely
seminal|adj|có tầm ảnh hưởng mở đường|influential / pioneering
serendipity|n|sự tình cờ may mắn|good fortune
skeptical|adj|hoài nghi chưa tin|doubtful / dubious
solitary|adj|đơn độc một mình|isolated / lone
speculative|adj|mang tính suy đoán|conjectural / theoretical
sporadic|adj|rời rạc không đều đặn|intermittent / occasional
spurious|adj|giả mạo ngụy tạo|bogus / fabricated
stagnant|adj|trì trệ không tăng trưởng|sluggish / static
stringent|adj|nghiêm ngặt khắt khe|strict / rigorous
substantiate|v|chứng minh bằng dữ liệu|corroborate / validate
subtle|adj|tinh tế khó nhận ra|nuanced / delicate
succinct|adj|ngắn gọn súc tích|concise / pithy
superfluous|adj|dư thừa vô ích|redundant / excessive
suppress|v|đàn áp kìm nén|quell / curb
synergy|n|sức mạnh cộng hưởng|collaboration
tacit|adj|ngầm hiểu không nói ra|implicit / unspoken
tangible|adj|hữu hình rõ ràng|concrete / palpable
tenacious|adj|kiên trì bám trụ|persistent / resolute
tentative|adj|tạm thời chưa chốt hẳn|provisional / hesitant
terse|adj|cộc lốc ngắn gọn|curt / succinct
threshold|n|ngưỡng giới hạn|boundary / brink
thrive|v|phát triển hưng thịnh|flourish / prosper
transient|adj|thoáng qua ngắn ngủi|ephemeral / fleeting
transparent|adj|minh bạch rõ ràng|lucid / candid
trenchant|adj|sắc bén sâu sắc|incisive / biting
ubiquitous|adj|có mặt ở khắp mọi nơi|omnipresent / pervasive
unanimous|adj|đồng thuận tuyệt đối|united / agreed
undermine|v|làm suy yếu ngầm|erode / sabotage
unequivocal|adj|dứt khoát không mập mờ|unambiguous / clear
unprecedented|adj|chưa từng có tiền lệ|unparalleled / novel
utilitarian|adj|thực dụng đề cao công năng|pragmatic / functional
validate|v|xác nhận tính hợp lệ|verify / confirm
vehement|adj|mãnh liệt dữ dội|passionate / fierce
venerate|v|tôn kính ngưỡng mộ sâu|revere / esteem
verbose|adj|dài dòng rườm rà|wordy / garrulous
viability|n|khả năng tồn tại phát triển|feasibility / sustainability
vigilant|adj|cảnh giác theo dõi sát|watchful / alert
vindicate|v|minh oan chứng minh đúng|exonerate / justify
volatile|adj|biến động dữ dội bất ổn|unstable / capricious
vulnerable|adj|dễ bị tổn thương|susceptible / exposed
waning|adj|đang suy giảm dần|declining / ebbing
wary|adj|thận trọng dè chừng|cautious / guarded
whimsical|adj|kỳ quặc đầy tưởng tượng|fanciful / playful
zealous|adj|nhiệt thành hăng hái|fervent / ardent
zenith|n|đỉnh cao tột bậc|pinnacle / apex
`);
})();

// EXTRA UNIQUE EXPANSION (+500+ unique Oxford 5000 / IELTS / TOEIC terms -> clears 2,000+ unique words total)
(function () {
  const bank = (window.LexiApp.VOCAB_BANK = window.LexiApp.VOCAB_BANK || []);
  const seen = new Set(bank.map((w) => String(w.word || '').trim().toLowerCase()));
  let seq = 6000;

  function loadExtra(stageId, band, topic, rawLines) {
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
      seq += 1;
      bank.push({
        id: 'ix' + seq,
        stageId,
        band,
        topic,
        word,
        ipa: `(${pos})`,
        pos,
        meaning,
        enDef: meaning,
        example: `Mastering "${word}" helps you communicate accurately on ${topic.toLowerCase()} topics.`,
        exampleVi: `Nắm vững "${word}" (${meaning}) giúp bạn diễn đạt chuẩn xác chủ đề ${topic}.`,
        collocations: upgrade ? [upgrade] : [],
        band8Upgrade: upgrade,
        confusableNote: ''
      });
    });
  }

  loadExtra(3, '6.0', 'Environment', `
acid rain|n|mưa axit|acidic precipitation
afforestation|n|trồng rừng mới|reforestation
aquifer|n|tầng nước ngầm|groundwater reserve
arid|adj|khô cằn|parched / barren
biodiversity|n|đa dạng sinh học|ecological variety
biofuel|n|nhiên liệu sinh học|renewable fuel
biosphere|n|sinh quyển|living zone
biodegradable|adj|phân hủy sinh học|compostable
canopy|n|tán rừng|treetop cover
carbon footprint|n|dấu chân carbon|emissions impact
conservationist|n|nhà bảo tồn thiên nhiên|environmentalist
contaminate|v|làm ô nhiễm nguồn|pollute / taint
deforestation|n|nạn phá rừng|forest clearance
degradation|n|sự suy thoái môi trường|deterioration
desalination|n|khử mặn nước biển|water purification
drought|n|hạn hán kéo dài|dry spell
ecosystem|n|hệ sinh thái|biome
effluent|n|nước thải công nghiệp|discharge / runoff
emissions|n|khí thải|pollutants
endangered|adj|có nguy cơ tuyệt chủng|threatened
erosion|n|sự xói mòn đất|weathering
estuary|n|cửa sông|river mouth
extinction|n|sự tuyệt chủng|eradication
fauna|n|hệ động vật|wildlife
flora|n|hệ thực vật|vegetation
fossil fuel|n|nhiên liệu hóa thạch|coal and oil
geothermal|adj|địa nhiệt|earth-heat
glacier|n|sông băng|ice sheet
greenhouse|n|nhà kính, hiệu ứng nhà kính|heat-trapping
groundwater|n|nước ngầm|subsurface water
habitat|n|môi trường sống tự nhiên|ecosystem
hazardous|adj|nguy hại, độc hại|toxic / perilous
herbicide|n|thuốc diệt cỏ|weedkiller
humidity|n|độ ẩm không khí|moisture
hydroelectric|adj|thủy điện|water-powered
incinerate|v|đốt hủy rác thải|combust
indigenous|adj|bản địa gốc|native
irrigation|n|hệ thống tưới tiêu|watering
landfill|n|bãi chôn lấp rác|dump site
marine|adj|thuộc biển cả|oceanic
methane|n|khí mê-tan|greenhouse gas
migration|n|sự di cư động vật/dân cư|movement
monsoon|n|gió mùa mưa lớn|seasonal rain
nocturnal|adj|hoạt động ban đêm|night-active
ozone|n|tầng ô-zôn|atmospheric shield
pesticide|n|thuốc trừ sâu|chemical spray
photovoltaic|adj|quang điện mặt trời|solar-electric
poaching|n|săn bắt trộm|illegal hunting
pollutant|n|chất gây ô nhiễm|contaminant
precipitation|n|lượng mưa tuyết|rainfall
predator|n|động vật ăn thịt săn mồi|hunter
preservation|n|sự bảo tồn nguyên vẹn|conservation
reforestation|n|tái trồng rừng|regreening
reservoir|n|hồ chứa nước|basin
runoff|n|dòng chảy tràn mang chất thải|drainage
salinity|n|độ mặn|saltiness
sanctuary|n|khu bảo tồn thiên nhiên|refuge / reserve
scarcity|n|sự khan hiếm|shortage
sediment|n|trầm tích lắng đọng|silt / deposit
sewage|n|nước thải sinh hoạt|wastewater
smog|n|sương khói ô nhiễm|haze
soil fertility|n|độ phì nhiêu của đất|arability
stormwater|n|nước mưa đô thị|surface runoff
sustainable|adj|bền vững lâu dài|renewable / viable
temperate|adj|ôn hòa ôn đới|mild
terrain|n|địa hình|landscape
timber|n|gỗ xây dựng|lumber
topsoil|n|lớp đất mặt|surface earth
toxic|adj|độc hại nghiêm trọng|poisonous
tsunami|n|sóng thần|tidal wave
turbine|n|tua-bin phát điện|rotor
uninhabitable|adj|không thể cư trú được|barren / hostile
watershed|n|lưu vực thoát nước|drainage basin
wetland|n|vùng đất ngập nước|marsh / bog
wildfire|n|cháy rừng tự nhiên|bushfire
`);

  loadExtra(4, '7.0', 'Technology', `
actuator|n|bộ truyền động cơ học|mechanism
analytics|n|phân tích dữ liệu lớn|metrics insight
anomaly|n|điểm bất thường dữ liệu|outlier
API|n|giao diện lập trình ứng dụng|connector
architecture|n|kiến trúc hệ thống|blueprint
authentication|n|xác thực người dùng|verification
automation|n|tự động hóa quy trình|mechanization
bandwidth|n|băng thông truyền tải|throughput
biometrics|n|sinh trắc học|identity scan
blockchain|n|chuỗi khối phi tập trung|distributed ledger
broadband|n|mạng băng rộng|high-speed net
cache|n|bộ nhớ đệm tạm|buffer
chatbot|n|trợ lý đối thoại tự động|virtual agent
cipher|n|mã hóa văn bản|encryption code
compatibility|n|khả năng tương thích|interoperability
compiler|n|trình biên dịch mã|translator
compression|n|nén dung lượng tệp|data reduction
cryptography|n|mật mã học|cipher science
cybersecurity|n|an ninh mạng|infosec
dashboard|n|bảng điều khiển số liệu|control panel
debugging|n|dò và sửa lỗi mã|troubleshooting
decryption|n|giải mã dữ liệu|unscrambling
deployment|n|triển khai phần mềm|rollout
diagnostic|adj|dùng để chẩn đoán lỗi|analytical
digitize|v|số hóa tài liệu giấy|convert digitally
encryption|n|mã hóa bảo mật|encoding
firewall|n|tường lửa bảo vệ mạng|network shield
firmware|n|phần sụn thiết bị|embedded code
interface|n|giao diện tương tác|UI / front-end
latency|n|độ trễ mạng|delay / lag
malware|n|phần mềm độc hại|malicious code
metadata|n|siêu dữ liệu mô tả|data tags
microprocessor|n|bộ vi xử lý|CPU chip
middleware|n|phần mềm trung gian|bridge layer
migration|n|chuyển đổi hệ thống dữ liệu|transfer
nanotechnology|n|công nghệ na-nô|molecular tech
open-source|adj|mã nguồn mở|publicly editable
optimization|n|sự tối ưu hóa|refinement
outage|n|sự cố gián đoạn hệ thống|downtime
patch|n|bản vá lỗi phần mềm|hotfix
peripheral|n|thiết bị ngoại vi|accessory unit
phishing|n|tấn công lừa đảo mạng|credential scam
pixel|n|điểm ảnh hiển thị|dot unit
plugin|n|tiện ích mở rộng|add-on
processor|n|bộ xử lý trung tâm|core unit
protocol|n|giao thức truyền tin|standard rule
prototype|n|bản mẫu thử nghiệm|alpha build
quantum|adj|thuộc lượng tử|subatomic
ransomware|n|mã độc tống tiền|extortion virus
redundancy|n|dự phòng an toàn hệ thống|failover
render|v|kết xuất hình ảnh|generate visual
repository|n|kho lưu trữ mã nguồn|archive
resolution|n|độ phân giải màn hình|sharpness
scalability|n|khả năng mở rộng quy mô|expandability
semiconductor|n|chất bán dẫn|chip material
simulation|n|mô phỏng ảo|emulation
telemetry|n|đo lường dữ liệu từ xa|remote tracking
throughput|n|lưu lượng xử lý|capacity rate
topology|n|cấu trúc liên kết mạng|layout
uptime|n|thời gian hoạt động ổn định|availability
virtualization|n|ảo hóa máy chủ|containerization
wearable|adj|đeo được trên người|body-worn
workflow|n|luồng công việc tự động|process pipeline
`);

  loadExtra(3, '6.0', 'Health', `
aerobic|adj|tốt cho tim mạch hiếu khí|cardio
anesthesia|n|thuốc gây mê|sedation
antibiotic|n|thuốc kháng sinh|antimicrobial
anxiety|n|chứng lo âu|unease / distress
arthritis|n|viêm khớp|joint pain
asthma|n|bệnh hen suyễn|breathing disorder
biopsy|n|sinh thiết y khoa|tissue test
calorie|n|năng lượng calo|energy unit
cardiovascular|adj|thuộc tim mạch|heart-related
chronic|adj|mãn tính kéo dài|persistent
cognitive|adj|thuộc nhận thức trí óc|mental
contagious|adj|dễ lây nhiễm|infectious
dehydration|n|tình trạng mất nước|fluid loss
depression|n|chứng trầm cảm|melancholia
diabetes|n|bệnh tiểu đường|blood-sugar issue
diagnosis|n|sự chẩn đoán bệnh|identification
dosage|n|liều lượng dùng thuốc|quantity
epidemic|n|dịch bệnh bùng phát|outbreak
fatigue|n|sự mệt mỏi rã rời|exhaustion
fracture|n|vết gãy xương|break
genetics|n|di truyền học|heredity
hygiene|n|vệ sinh cá nhân|sanitation
immunity|n|hệ miễn dịch|resistance
incidence|n|tỷ lệ mắc bệnh mới|occurrence rate
inflammation|n|tình trạng viêm sưng|swelling
insomnia|n|chứng mất ngủ|sleeplessness
longevity|n|tuổi thọ cao|lifespan
malnutrition|n|suy dinh dưỡng|undernourishment
metabolism|n|quá trình trao đổi chất|energy burn
migraine|n|đau nửa đầu dữ dội|severe headache
mobility|n|khả năng vận động|agility
mortality|n|tỷ lệ tử vong|death rate
neuroscience|n|khoa học thần kinh|brain science
obesity|n|chứng béo phì|severe overweight
outpatient|n|bệnh nhân ngoại trú|clinic visitor
pandemic|n|đại dịch toàn cầu|global outbreak
pathogen|n|mầm bệnh gây hại|microbe
pediatric|adj|thuộc nhi khoa|child-care
placebo|n|giả dược kiểm chứng|dummy pill
posture|n|tư thế cơ thể|stance
prescription|n|đơn thuốc bác sĩ|medical order
preventive|adj|mang tính phòng ngừa|prophylactic
prognosis|n|tiên lượng bệnh|outcome forecast
psychiatry|n|tâm thần học|mental medicine
quarantine|n|cách ly y tế|isolation
rehabilitation|n|phục hồi chức năng|recovery therapy
resilience|n|sức chống chịu phục hồi|hardiness
sedative|n|thuốc an thần|calming agent
sedentary|adj|ít vận động ngồi nhiều|inactive
stamina|n|sức bền thể lực|endurance
sterile|adj|vô trùng sạch khuẩn|sanitized
stroke|n|đột quỵ não|vascular arrest
therapeutic|adj|có tính trị liệu|healing
trauma|n|chấn thương tâm lý/cơ thể|shock / injury
wellness|n|trạng thái khỏe mạnh toàn diện|well-being
`);

  loadExtra(4, '7.0', 'Society', `
accountability|n|trách nhiệm giải trình|answerability
activism|n|hoạt động xã hội tích cực|advocacy
affluence|n|sự giàu có sung túc|prosperity
alienation|n|sự xa lánh cô lập|estrangement
anonymity|n|sự ẩn danh|namelessness
autonomy|n|quyền tự chủ|independence
ballot|n|lá phiếu bầu cử|vote
censorship|n|sự kiểm duyệt thông tin|suppression
citizenship|n|quyền công dân|nationality
civic|adj|thuộc công dân đô thị|municipal / public
coalition|n|liên minh chính trị|alliance
commuter|n|người đi làm hằng ngày|daily traveler
conformity|n|sự tuân theo số đông|compliance
constituent|n|cử tri đại diện|voter
convention|n|quy ước, hội nghị lớn|accord / custom
corruption|n|tệ nạn tham nhũng|graft
demographics|n|nhân khẩu học|population stats
deregulation|n|giảm bớt quy định|liberalization
dissent|n|sự bất đồng chính kiến|objection
diversity|n|sự đa dạng văn hóa|pluralism
emigration|n|sự di cư ra nước ngoài|departure
empowerment|n|sự trao quyền chủ động|enablement
equity|n|sự công bằng xã hội|fairness
ethics|n|đạo đức học|morality
ethnicity|n|sắc tộc dân tộc|heritage
exclusion|n|sự loại trừ ra rìa|marginalization
exploitation|n|sự bóc lột lợi dụng|abuse
freedom|n|tự do cá nhân|liberty
gentrification|n|đô thị hóa đẩy giá nhà|urban renewal
governance|n|công tác quản trị|administration
grassroots|adj|từ cơ sở quần chúng|community-led
heritage|n|di sản văn hóa|legacy
homelessness|n|tình trạng vô gia cư|destitution
housing|n|nhà ở cư trú|accommodation
identity|n|bản sắc cá nhân/dân tộc|selfhood
immigration|n|sự nhập cư|resettlement
inequality|n|bất bình đẳng|disparity
integration|n|sự hội nhập cộng đồng|inclusion
journalism|n|nghề báo chí|reporting
justice|n|công lý pháp luật|fairness
legislation|n|hệ thống pháp luật|statutes
literacy|n|trình độ biết đọc viết|education level
lobbying|n|vận động hành lang|advocacy
loneliness|n|nỗi cô đơn xã hội|isolation
mandate|n|sự ủy nhiệm chính thức|authorization
meritocracy|n|chế độ trọng dụng nhân tài|ability-based rule
minority|n|nhóm thiểu số|subgroup
mobility|n|dịch chuyển xã hội|advancement
morality|n|chuẩn mực đạo đức|virtue
municipality|n|chính quyền đô thị|city council
neighborhood|n|khu dân cư láng giềng|district
neutrality|n|tính trung lập khách quan|impartiality
norm|n|chuẩn mực hành vi|standard
obligation|n|nghĩa vụ công dân|duty
oppression|n|sự áp bức|tyranny
participation|n|sự tham gia cộng đồng|engagement
philanthropy|n|hoạt động từ thiện lớn|charity
pluralism|n|sự đa nguyên văn hóa|diversity
policy|n|chính sách công|directive
poverty|n|sự nghèo đói|impoverishment
prejudice|n|định kiến thiên lệch|bias
privilege|n|đặc quyền xã hội|advantage
propaganda|n|tuyên truyền định hướng|spin
prosperity|n|sự thịnh vượng|affluence
protest|n|cuộc biểu tình phản đối|demonstration
referendum|n|trưng cầu dân ý|public vote
reform|n|sự cải cách hệ thống|overhaul
refugee|n|người tị nạn|asylum seeker
regulation|n|quy định pháp lý|rule
representation|n|sự đại diện|advocacy
segregation|n|sự phân tách cách ly|separation
solidarity|n|tinh thần đoàn kết|unity
sovereignty|n|chủ quyền quốc gia|autonomy
stereotype|n|khuôn mẫu định kiến|label
subsidy|n|khoản trợ giá xã hội|grant
surveillance|n|sự giám sát an ninh|monitoring
taxation|n|chính sách thuế khóa|levy
tolerance|n|sự khoan dung tôn trọng|acceptance
transparency|n|tính minh bạch|openness
urbanization|n|quá trình đô thị hóa|city expansion
welfare|n|phúc lợi xã hội|public aid
`);

  loadExtra(3, '6.0', 'Education', `
accreditation|n|sự kiểm định chất lượng|certification
alumnus|n|cựu sinh viên|graduate
aptitude|n|năng khiếu bẩm sinh|talent
assessment|n|sự đánh giá năng lực|evaluation
bachelor|n|cử nhân đại học|undergraduate degree
bilingual|adj|song ngữ thông thạo|dual-language
brainstorm|v|động não tìm ý tưởng|ideate
campus|n|khuôn viên học thuật|grounds
citation|n|trích dẫn học thuật|reference
cohort|n|nhóm học viên cùng khóa|class group
comprehension|n|khả năng đọc/nghe hiểu|understanding
compulsory|adj|bắt buộc học|mandatory
curriculum|n|chương trình giảng dạy|syllabus
dissertation|n|luận văn tiến sĩ|thesis
doctorate|n|bằng tiến sĩ|PhD
dropout|n|học sinh bỏ học giữa chừng|early leaver
enrollment|n|sự ghi danh nhập học|registration
evaluate|v|chấm điểm, thẩm định|appraise
extracurricular|adj|ngoại khóa ngoài giờ|co-curricular
faculty|n|khoa/đội ngũ giảng viên|academic staff
fellowship|n|học bổng nghiên cứu sinh|grant
fluency|n|sự lưu loát trôi chảy|proficiency
formative|adj|mang tính hình thành đánh giá|developmental
graduate|v|tốt nghiệp ra trường|complete degree
grant|n|tài trợ nghiên cứu|funding
humanities|n|khối khoa học nhân văn|liberal arts
illiterate|adj|mù chữ|uneducated
immersion|n|học đắm chìm ngôn ngữ|intensive exposure
inquiry|n|sự truy vấn khám phá|investigation
internship|n|kỳ thực tập doanh nghiệp|placement
kindergarten|n|trường mẫu giáo|preschool
literary|adj|thuộc văn chương|poetic
major|n|chuyên ngành chính|specialization
mentor|n|người cố vấn dẫn dắt|advisor
methodology|n|phương pháp nghiên cứu|framework
minor|n|chuyên ngành phụ|secondary field
module|n|học phần độc lập|unit
numeracy|n|kỹ năng tính toán số học|math literacy
orientation|n|buổi định hướng tân sinh viên|induction
outperform|v|đạt điểm vượt trội hơn|surpass
pedagogy|n|phương pháp sư phạm|teaching craft
plagiarism|n|hành vi đạo văn|copying
postgraduate|adj|sau đại học|master/doctoral
proficiency|n|trình độ thành thạo|mastery
remedial|adj|dùng để phụ đạo bổ sung|corrective
retention|n|khả năng ghi nhớ lâu|recall
rubric|n|tiêu chí chấm điểm|scoring guide
scholarship|n|học bổng toàn/bán phần|award
semester|n|học kỳ chính|term
seminar|n|buổi hội thảo nhỏ|workshop
syllabus|n|đề cương môn học|course outline
thesis|n|luận án tốt nghiệp|dissertation
transcript|n|bảng điểm chính thức|academic record
tuition|n|học phí đóng định kỳ|course fee
tutor|n|gia sư dạy kèm|coach
undergraduate|n|sinh viên hệ cử nhân|college student
vocational|adj|thuộc đào tạo nghề|practical / trade
`);

  loadExtra(5, '8.0', 'Academic Verbs', `
abridge|v|rút gọn sách/bài viết|condense
absolve|v|miễn tội tha thứ|exonerate
accentuate|v|nhấn mạnh làm nổi bật|highlight
accommodate|v|đáp ứng chứa đủ|house / adapt
accredit|v|công nhận chính thức|certify
accrue|v|tích lũy tăng thêm|accumulate
adhere|v|tuân thủ bám sát|comply with
affix|v|gắn vào đính kèm|attach
aggravate|v|làm nặng thêm trầm trọng|exacerbate
align|v|căn chỉnh đồng bộ|harmonize
allude|v|ám chỉ gián tiếp|hint / refer
amalgamate|v|hợp nhất sáp nhập|merge / fuse
amplify|v|khuếch đại phóng lớn|magnify
annex|v|sáp nhập phụ lục|append
appraise|v|định giá thẩm định|assess
ascribe|v|gán nguyên nhân cho|attribute
assimilate|v|đồng hóa tiếp thu sâu|integrate
attest|v|chứng thực làm chứng|verify
avert|v|ngăn ngừa tránh khỏi|prevent
beset|v|bủa vây làm khó|plague
bridge|v|thu hẹp khoảng cách|reconcile
broaden|v|mở rộng tầm nhìn|expand
calibrate|v|hiệu chỉnh chuẩn xác|adjust
capitalize|v|tận dụng triệt để cơ hội|exploit / leverage
catalyze|v|kích thích xảy ra nhanh|spark
circumscribe|v|khoanh vùng giới hạn|restrict
codify|v|hệ thống hóa thành luật|formalize
collaborate|v|cộng tác làm việc chung|cooperate
collate|v|tập hợp đối chiếu sắp xếp|compile
commemorate|v|tưởng niệm kỷ niệm|honor
compel|v|ép buộc thúc đẩy mạnh|force / urge
conceive|v|thai nghén ý tưởng|envision
condense|v|cô đọng ngắn lại|compress
confiscate|v|tịch thu theo luật|seize
consolidate|v|củng cố hợp nhất|strengthen
construe|v|diễn giải hiểu theo nghĩa|interpret
contemplate|v|suy ngẫm kỹ lưỡng|ponder
contend|v|lập luận khẳng định|argue / assert
correlate|v|có tương quan với nhau|link / match
counteract|v|chống lại trung hòa|offset
culminate|v|đạt đỉnh cao kết thúc|peak
curtail|v|cắt giảm đột ngột|reduce / restrict
decipher|v|giải mã đọc hiểu|decode
defer|v|trì hoãn hoãn lại|postpone
demystify|v|làm sáng tỏ điều bí ẩn|clarify
depict|v|mô tả phác họa bằng lời|portray
deprecate|v|phản đối ngừng khuyến dùng|disapprove
designate|v|chỉ định rõ vai trò|appoint
deteriorate|v|xuống cấp tồi tệ hơn|worsen
deviate|v|lệch khỏi chuẩn|diverge
devise|v|nghĩ ra sáng chế kế hoạch|invent / formulate
diagnose|v|xác định nguyên nhân bệnh/lỗi|identify
dictate|v|áp đặt quyết định|prescribe
dispel|v|xua tan nghi ngờ/hiểu lầm|dismiss
disprove|v|chứng minh là sai|refute
divert|v|chuyển hướng dòng chảy|redirect
dwarf|v|làm cho nhỏ bé mờ nhạt|overshadow
elevate|v|nâng tầm vị thế|raise / uplift
embody|v|hiện thân thể hiện rõ|exemplify
emphasize|v|nhấn mạnh tầm quan trọng|underscore
encapsulate|v|tóm gọn súc tích|summarize
encompass|v|bao quát toàn bộ|include / span
encroach|v|xâm lấn dần dần|intrude
engender|v|làm nảy sinh tạo ra|generate
enrich|v|làm phong phú sâu sắc|enhance
entail|v|kéo theo đòi hỏi|involve / require
enumerate|v|liệt kê từng mục một|list
envisage|v|mường tượng tương lai|envision
equate|v|đánh đồng ngang bằng|liken
eradicate|v|tiêu diệt tận gốc|eliminate
escalate|v|leo thang nghiêm trọng hơn|intensify
evade|v|né tránh khéo léo|elude
evoke|v|gợi lên cảm xúc ký ức|elicit
exemplify|v|minh họa điển hình|illustrate
exert|v|tạo ra áp lực/ảnh hưởng|exercise
expedite|v|xúc tiến nhanh hơn|accelerate
explicate|v|giải thích chi tiết rõ|explain
fabricate|v|bịa đặt ngụy tạo|invent / forge
facilitate|v|tạo điều kiện thuận lợi|enable / ease
fluctuate|v|dao động lên xuống|vary / oscillate
foreshadow|v|báo trước điềm báo|signal
formulate|v|xây dựng công thức/kế hoạch|devise
fortify|v|gia cố củng cố vững|strengthen
garner|v|thu thập giành được|gather / earn
gauge|v|đo lường ước định|measure / assess
generate|v|sản sinh tạo ra|produce
grapple|v|vật lộn giải quyết khó khăn|wrestle
halt|v|dừng hẳn lại|stop / cease
harness|v|khai thác tận dụng nguồn lực|utilize
heighten|v|làm tăng cao cảm xúc/mức độ|intensify
hinder|v|cản trở chậm tiến độ|impede
hypothesize|v|đưa ra giả thuyết|theorize
illustrate|v|minh họa rõ ràng|exemplify
immerse|v|nhúng chìm đắm chìm|absorb
impart|v|truyền đạt kiến thức|convey
implement|v|triển khai thực thi|execute
imply|v|ngụ ý nói bóng gió|suggest
inaugurate|v|khánh thành mở màn|launch
incentivize|v|khuyến khích tạo động lực|motivate
incorporate|v|kết hợp tích hợp vào|integrate
incur|v|gánh chịu chi phí/rủi ro|suffer / accrue
induce|v|gây ra kích hoạt|trigger / prompt
infer|v|suy ra từ dữ kiện|deduce
inhibit|v|ức chế kìm hãm|suppress
innovate|v|đổi mới sáng tạo|pioneer
inscribe|v|khắc ghi lưu dấu|engrave
integrate|v|hòa nhập gắn kết|combine
intensify|v|tăng cường độ dữ dội|escalate
intervene|v|can thiệp kịp thời|step in
invalidate|v|làm mất hiệu lực|nullify
jeopardize|v|gây nguy hiểm đe dọa|endanger
justify|v|biện minh chứng minh hợp lý|rationalize
magnify|v|phóng đại làm lớn|amplify
manipulate|v|thao túng điều khiển|exploit
maximize|v|tối đa hóa hiệu quả|optimize
mediate|v|làm trung gian hòa giải|arbitrate
mimic|v|bắt chước giống hệt|imitate
minimize|v|giảm thiểu tối đa|curtail
mobilize|v|huy động nguồn lực|rally
modify|v|sửa đổi điều chỉnh|alter
monopolize|v|chiếm giữ độc quyền|dominate
motivate|v|truyền cảm hứng thúc đẩy|inspire
negate|v|phủ định làm vô hiệu|nullify
nourish|v|nuôi dưỡng phát triển|nurture
nullify|v|hủy bỏ làm vô hiệu|cancel
nurture|v|chăm sóc nuôi dưỡng|foster
obscure|v|che khuất làm mơ hồ|cloud / blur
obstruct|v|chặn đứng cản trở|block
offset|v|bù trừ cân bằng|counterbalance
optimize|v|tối ưu hóa tối đa|refine
orchestrate|v|dàn dựng điều phối khéo|coordinate
originate|v|bắt nguồn từ|stem
outweigh|v|nặng hơn quan trọng hơn|surpass
overcome|v|vượt qua trở ngại|surmount
overhaul|v|đại tu cải tổ toàn bộ|revamp
oversee|v|giám sát điều hành|supervise
overshadow|v|làm lu mờ đi|eclipse
perceive|v|nhận thức cảm nhận|discern
permeate|v|thấm xuyên lan khắp|pervade
persist|v|kiên trì dai dẳng|endure
pinpoint|v|xác định đúng trọng tâm|identify
plummet|v|giảm thẳng đứng|plunge
ponder|v|suy tư cân nhắc|contemplate
portray|v|miêu tả khắc họa|depict
postulate|v|đưa ra tiên đề/giả định|posit
precede|v|diễn ra trước đó|come before
precipitate|v|đẩy nhanh xảy ra đột ngột|trigger
predict|v|dự báo tương lai|forecast
prescribe|v|kê đơn chỉ định rõ|mandate
prevail|v|chiến thắng thịnh hành|triumph
prioritize|v|ưu tiên hàng đầu|rank first
probe|v|điều tra thăm dò sâu|investigate
procure|v|thu mua sắm sửa|acquire
prolong|v|kéo dài thời gian|extend
prompt|v|thúc đẩy gợi ra|trigger
propagate|v|nhân giống lan truyền|spread
propose|v|đề xuất phương án|put forward
provoke|v|kích động khiêu khích|instigate
quantify|v|định lượng bằng số|measure
rationalize|v|hợp lý hóa biện minh|justify
reaffirm|v|tái khẳng định chắc chắn|restate
reallocate|v|tái phân bổ nguồn lực|redistribute
reassure|v|trấn an yên lòng|comfort
reclaim|v|đòi lại cải tạo lại|recover
reconsider|v|cân nhắc suy xét lại|rethink
rectify|v|chỉnh sửa sai sót|correct
redefine|v|định nghĩa lại|reshape
reenforce|v|tăng cường củng cố|fortify
refine|v|tinh chỉnh hoàn thiện|polish
regulate|v|điều tiết quản lý|govern
reinforce|v|củng cố làm bền|strengthen
reiterate|v|nhấn mạnh lặp lại|repeat
relieve|v|giảm nhẹ xoa dịu|ease
remedy|v|chữa trị khắc phục|rectify
renovate|v|cải tạo làm mới|refurbish
repel|v|đẩy lùi chống lại|ward off
replenish|v|bổ sung lấp đầy lại|refill
replicate|v|tái tạo sao chép lại|reproduce
repudiate|v|từ bỏ bác bỏ hoàn toàn|reject
reshape|v|định hình lại hoàn toàn|transform
resolve|v|giải quyết dứt điểm|settle
restore|v|khôi phục lại nguyên trạng|revive
restrain|v|kìm chế giữ lại|curb
revamp|v|cải tổ đổi mới mạnh|overhaul
revitalize|v|thổi luồng sinh khí mới|rejuvenate
revolutionize|v|cách mạng hóa toàn diện|transform
safeguard|v|bảo vệ an toàn tuyệt đối|protect
salvage|v|cứu vãn phần còn lại|rescue
saturate|v|làm bão hòa ngập tràn|drench
scrutinize|v|xem xét kỹ lưỡng|inspect
simulate|v|mô phỏng thử nghiệm|emulate
speculate|v|suy đoán phỏng đoán|conjecture
stabilize|v|ổn định hóa lại|steady
standardize|v|chuẩn hóa đồng bộ|unify
stimulate|v|kích thích phát triển|spur
strengthen|v|làm vững chắc thêm|bolster
submerge|v|nhấn chìm dưới nước|immerse
subsidize|v|trợ giá tài chính|fund
subvert|v|lật đổ phá ngầm|undermine
summarize|v|tóm lược ngắn gọn|synthesize
supervise|v|giám sát thực hiện|oversee
supplant|v|thay thế chiếm chỗ|replace
supplement|v|bổ sung thêm vào|augment
suppress|v|kìm nén ngăn chặn|quell
surmount|v|vượt qua khó khăn|overcome
surpass|v|vượt xa mong đợi|exceed
sustain|v|duy trì bền vững|maintain
synchronize|v|đồng bộ hóa thời gian|align
synthesize|v|tổng hợp thành thể mới|integrate
tackle|v|xử lý giải quyết thẳng|address
tailor|v|tùy chỉnh vừa vặn|customize
terminate|v|chấm dứt kết thúc|end
transform|v|chuyển đổi mạnh mẽ|convert
transmit|v|truyền tải phát đi|broadcast
trigger|v|kích hoạt gây ra|spark
uncover|v|khám phá phơi bày|reveal
underpin|v|làm nền tảng vững chắc|support
underscore|v|nhấn mạnh rõ nét|highlight
unify|v|thống nhất làm một|unite
unravel|v|tháo gỡ dần nút thắt|solve
unveil|v|công bố ra mắt lần đầu|launch
uphold|v|giữ vững bảo vệ nguyên tắc|defend
utilize|v|sử dụng hiệu quả|employ
verify|v|kiểm chứng xác thực|confirm
visualize|v|hình dung trực quan|picture
withstand|v|chịu đựng đứng vững trước|endure
`);
})();
