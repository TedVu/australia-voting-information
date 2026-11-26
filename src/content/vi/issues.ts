import type { IssueId } from '../issues';
import type { PartyId } from '../parties';
import { PARTIES } from '../parties';
import type { IssueText, Stance } from '../types';

export const issues: Record<IssueId, IssueText> = {
  'cost-of-living': {
    label: 'Chi phí sinh hoạt',
    description: 'Các chi phí hằng ngày như thực phẩm, hóa đơn điện, xăng dầu và thuốc men.',
  },
  housing: { label: 'Nhà ở', description: 'Mua nhà, thuê nhà, và số lượng nhà được xây.' },
  'climate-energy': {
    label: 'Khí hậu và năng lượng',
    description: 'Các mục tiêu cắt giảm khí thải và nguồn điện đến từ đâu.',
  },
  health: { label: 'Y tế', description: 'Medicare, khám bác sĩ gia đình (GP), bệnh viện và thuốc men.' },
  'economy-tax': {
    label: 'Kinh tế và thuế',
    description: 'Thuế thu nhập, chi tiêu của chính phủ và ngân sách.',
  },
  immigration: {
    label: 'Di trú',
    description: 'Số lượng người nhập cư, thị thực (visa) và người xin tị nạn.',
  },
  education: { label: 'Giáo dục', description: 'Trường học, TAFE, đại học và dịch vụ giữ trẻ.' },
  'defence-foreign': {
    label: 'Quốc phòng và đối ngoại',
    description: 'Lực lượng quốc phòng, các liên minh và quan hệ với các nước khác.',
  },
};

/** Every stance cites the party's own policy page. */
const stated = (party: PartyId, summary: string): Stance => ({
  summary,
  source: PARTIES[party].policyPage,
});

/**
 * Each stance mirrors the English text: the party's own stated position at the May 2025
 * federal election, attributed to the party. "The party said it would" is "Đảng này cho biết sẽ",
 * "the party says" is "Đảng này cho rằng" or "cho biết", and every party gets the same wording.
 */
export const stances: Record<PartyId, Record<IssueId, Stance>> = {
  greens: {
    'cost-of-living': stated(
      'greens',
      'Đảng này cho biết sẽ đóng băng giá thuê nhà trong hai năm, đưa dịch vụ nha khoa miễn phí vào Medicare, và chia tách các chuỗi siêu thị đang chiếm lĩnh thị trường để hạ giá thực phẩm. Đảng cho biết các biện pháp này sẽ được tài trợ chủ yếu bằng việc tăng thuế đối với các tập đoàn lớn và các tỷ phú.',
    ),
    housing: stated(
      'greens',
      'Đảng này cho biết sẽ đóng băng giá thuê nhà rồi sau đó giới hạn mức tăng, thành lập một cơ quan nhà nước phát triển nhà ở để xây nhà cho thuê và để bán, và bãi bỏ dần chính sách negative gearing cùng mức giảm thuế lợi vốn (capital gains tax discount) dành cho nhà đầu tư bất động sản.',
    ),
    'climate-energy': stated(
      'greens',
      'Đảng này cho biết sẽ ngừng các dự án than và khí đốt mới, chấm dứt trợ cấp công cho nhiên liệu hóa thạch, và đẩy nhanh việc chuyển sang năng lượng tái tạo. Đảng phản đối điện hạt nhân và muốn có các mục tiêu cắt giảm khí thải mạnh hơn mục tiêu của chính phủ.',
    ),
    health: stated(
      'greens',
      'Đảng này cho biết sẽ đưa chăm sóc nha khoa và sức khỏe tâm thần vào Medicare, và tăng ngân sách để mọi lần khám bác sĩ gia đình (GP) đều có thể được tính thẳng cho Medicare (bulk billing), nghĩa là bệnh nhân không phải tự trả đồng nào.',
    ),
    'economy-tax': stated(
      'greens',
      'Đảng này cho biết sẽ áp dụng các loại thuế mới đối với tỷ phú và đối với lợi nhuận vượt mức của các tập đoàn lớn, đồng thời chấm dứt trợ cấp cho nhiên liệu hóa thạch. Đảng cho biết nguồn thu này sẽ được dùng để mở rộng các dịch vụ công như nha khoa, nhà ở và giáo dục.',
    ),
    immigration: stated(
      'greens',
      'Đảng này cho biết sẽ chấm dứt việc xử lý hồ sơ ở nước ngoài (offshore processing) và việc giam giữ người xin tị nạn, đồng thời tăng số người được Úc tiếp nhận theo diện nhân đạo. Đảng lập luận rằng áp lực về nhà ở nên được giải quyết bằng chính sách nhà ở thay vì bằng cách cắt giảm di dân.',
    ),
    education: stated(
      'greens',
      'Đảng này cho biết sẽ miễn học phí đại học công và TAFE, xóa các khoản nợ sinh viên hiện có, và cấp đủ ngân sách cho các trường công theo tiêu chuẩn tài trợ quốc gia đã được thỏa thuận, gọi là Schooling Resource Standard.',
    ),
    'defence-foreign': stated(
      'greens',
      'Đảng này phản đối thỏa thuận tàu ngầm AUKUS và cho rằng Úc nên theo đuổi một chính sách đối ngoại độc lập hơn, chú trọng hơn vào ngoại giao, viện trợ nước ngoài và gìn giữ hòa bình.',
    ),
  },
  labor: {
    'cost-of-living': stated(
      'labor',
      'Đảng này cho biết sẽ kéo dài khoản trợ giá hóa đơn năng lượng (energy bill rebates) đến cuối năm 2025, giảm mức thuế thu nhập thấp nhất qua hai đợt, và hạ giá tối đa của thuốc thuộc Chương trình Trợ cấp Dược phẩm (Pharmaceutical Benefits Scheme, PBS) xuống còn $25 mỗi toa.',
    ),
    housing: stated(
      'labor',
      'Đảng này cho biết sẽ cho phép tất cả người mua nhà lần đầu mua nhà với 5% tiền đặt cọc thông qua chương trình bảo lãnh mở rộng của chính phủ, và xây 100.000 căn nhà cho người mua nhà lần đầu. Đảng cũng công bố lệnh cấm trong hai năm đối với nhà đầu tư nước ngoài mua nhà đã xây sẵn.',
    ),
    'climate-energy': stated(
      'labor',
      'Đảng này cho biết sẽ giữ các mục tiêu cắt giảm 43% khí thải vào năm 2030 và đạt phát thải ròng bằng không (net zero) vào năm 2050, hướng tới 82% điện từ năng lượng tái tạo vào năm 2030, và trợ giá pin lưu trữ điện tại nhà. Đảng phản đối việc xây nhà máy điện hạt nhân.',
    ),
    health: stated(
      'labor',
      'Đảng này cho biết sẽ chi $8,5 tỷ để mở rộng các khoản khuyến khích bulk billing, để phần lớn các lần khám bác sĩ gia đình (GP) không tốn tiền túi, mở thêm các Phòng khám Cấp cứu Medicare (Medicare Urgent Care Clinics), và giới hạn giá thuốc PBS ở mức $25.',
    ),
    'economy-tax': stated(
      'labor',
      'Đảng này cho biết sẽ giảm mức thuế thu nhập thấp nhất từ 16% xuống 14% trước tháng 7 năm 2027, và áp dụng khoản khấu trừ thuế tức thì $1.000 cho các chi phí liên quan đến công việc.',
    ),
    immigration: stated(
      'labor',
      'Đảng này cho biết sẽ tiếp tục giảm mức di dân ròng từ nước ngoài so với mức đỉnh sau đại dịch, bao gồm việc hạn chế số du học sinh quốc tế nhập học mới, đồng thời duy trì chương trình di dân tay nghề tập trung vào các ngành đang thiếu nhân lực.',
    ),
    education: stated(
      'labor',
      'Đảng này cho biết sẽ duy trì vĩnh viễn chương trình TAFE miễn phí (Free TAFE), giảm 20% nợ sinh viên, và tăng ngân sách cho các trường công thông qua các thỏa thuận với các tiểu bang. Đảng cũng bảo đảm các gia đình có ít nhất ba ngày giữ trẻ được trợ giá mỗi tuần.',
    ),
    'defence-foreign': stated(
      'labor',
      'Đảng này ủng hộ thỏa thuận tàu ngầm AUKUS và cho biết sẽ nâng chi tiêu quốc phòng lên khoảng 2,3% GDP vào giữa thập niên 2030. Đảng cho biết mình muốn có quan hệ ổn định với Trung Quốc và quan hệ gần gũi hơn với các nước láng giềng ở Thái Bình Dương.',
    ),
  },
  liberal: {
    'cost-of-living': stated(
      'liberal',
      'Đảng này cho biết, cùng với đảng Nationals, sẽ giảm một nửa thuế tiêu thụ đặc biệt đối với nhiên liệu (fuel excise) trong 12 tháng, cấp một khoản giảm trừ thuế (tax offset) một lần lên đến $1.200 cho người có thu nhập thấp và trung bình, và dành thêm khí đốt cho thị trường trong nước để hạ giá năng lượng.',
    ),
    housing: stated(
      'liberal',
      'Đảng này cho biết sẽ cho phép người mua nhà mới xây lần đầu được khấu trừ tiền lãi vay mua nhà trong năm năm, cho phép dùng tối đa $50.000 từ quỹ hưu bổng (superannuation) để đặt cọc, và cấm nhà đầu tư nước ngoài mua nhà hiện có trong hai năm.',
    ),
    'climate-energy': stated(
      'liberal',
      'Đảng này cho biết sẽ bỏ lệnh cấm năng lượng hạt nhân của liên bang và xây các nhà máy điện hạt nhân thuộc sở hữu nhà nước tại bảy địa điểm từ giữa thập niên 2030, trong thời gian đó dùng thêm khí đốt. Đảng cho biết vẫn cam kết đạt phát thải ròng bằng không (net zero) vào năm 2050 nhưng không cam kết mục tiêu cho năm 2030.',
    ),
    health: stated(
      'liberal',
      'Đảng này cho biết sẽ đưa ra cam kết tương đương với cam kết $8,5 tỷ của chính phủ nhằm mở rộng bulk billing của Medicare và mức trần $25 cho giá thuốc PBS, đồng thời công bố thêm ngân sách cho các dịch vụ sức khỏe tâm thần, kể cả cho người trẻ.',
    ),
    'economy-tax': stated(
      'liberal',
      'Đảng này cho biết sẽ cắt giảm chi tiêu của chính phủ, bao gồm việc thu nhỏ dần quy mô ngành công vụ liên bang (Commonwealth public service). Đảng cho biết sẽ không tiếp tục các đợt giảm thuế thu nhập tiếp theo của chính phủ, và thay vào đó đưa ra khoản giảm trừ thuế tạm thời của mình.',
    ),
    immigration: stated(
      'liberal',
      'Đảng này cho biết sẽ cắt giảm chương trình di dân thường trú từ 185.000 xuống 140.000 suất trong hai năm, giảm mức di dân ròng từ nước ngoài, và siết chặt giới hạn số du học sinh quốc tế.',
    ),
    education: stated(
      'liberal',
      'Đảng này cho biết sẽ chú trọng hơn vào khả năng đọc viết, làm toán và chất lượng giáo viên ở trường học, và giới hạn số du học sinh quốc tế tại các trường đại học, điều mà đảng gắn với việc giảm áp lực về nhà ở.',
    ),
    'defence-foreign': stated(
      'liberal',
      'Đảng này ủng hộ thỏa thuận tàu ngầm AUKUS và cho biết sẽ nâng chi tiêu quốc phòng lên 2,5% GDP trong vòng năm năm và lên 3% trong vòng mười năm.',
    ),
  },
  nationals: {
    'cost-of-living': stated(
      'nationals',
      'Đảng này ủng hộ kế hoạch của Liên minh (Coalition) về việc giảm một nửa thuế tiêu thụ đặc biệt đối với nhiên liệu trong 12 tháng và khoản giảm trừ thuế một lần. Đảng cho rằng chi phí nhiên liệu, điện và vận chuyển cao ảnh hưởng nặng nhất đến người dân ở các vùng miền và nông thôn.',
    ),
    housing: stated(
      'nationals',
      'Đảng này ủng hộ kế hoạch nhà ở của Liên minh, bao gồm khoản khấu trừ tiền lãi vay cho người mua nhà mới xây lần đầu. Đảng cho rằng các vùng miền cần được đầu tư nhiều hơn vào nguồn nước, đường sá và các cơ sở hạ tầng khác để có thể xây nhà mới.',
    ),
    'climate-energy': stated(
      'nationals',
      'Đảng này ủng hộ kế hoạch của Liên minh về việc xây nhà máy điện hạt nhân và tăng nguồn cung khí đốt. Đảng đã nêu quan ngại về tác động của các dự án lớn về điện gió, điện mặt trời và đường dây truyền tải điện đối với đất nông nghiệp và các cộng đồng vùng miền.',
    ),
    health: stated(
      'nationals',
      'Đảng này ủng hộ các cam kết về Medicare của Liên minh và cho biết mình ưu tiên việc tiếp cận bác sĩ, bệnh viện và dịch vụ chuyên khoa ở các vùng nông thôn và vùng miền, nơi mà đảng cho rằng dịch vụ khó tiếp cận hơn.',
    ),
    'economy-tax': stated(
      'nationals',
      'Đảng này cho biết trọng tâm kinh tế của mình là nông nghiệp, tài nguyên, doanh nghiệp nhỏ và hạ tầng vùng miền. Đảng ủng hộ các kế hoạch của Liên minh về giảm chi tiêu của chính phủ và cắt giảm thuế tiêu thụ đặc biệt đối với nhiên liệu trong 12 tháng.',
    ),
    immigration: stated(
      'nationals',
      'Đảng này ủng hộ kế hoạch giảm di dân của Liên minh, đồng thời ủng hộ các diện thị thực riêng cho người lao động trong ngành nông nghiệp và các ngành khác ở vùng miền đang thiếu nhân lực.',
    ),
    education: stated(
      'nationals',
      'Đảng này cho biết mình ưu tiên việc tiếp cận trường học, TAFE và đại học cho học sinh, sinh viên ở các vùng miền và vùng xa, bao gồm hỗ trợ cho những người phải rời nhà để đi học.',
    ),
    'defence-foreign': stated(
      'nationals',
      'Đảng này ủng hộ chính sách quốc phòng của Liên minh, bao gồm ủng hộ thỏa thuận tàu ngầm AUKUS và tăng chi tiêu quốc phòng. Đảng cho rằng các thị trường xuất khẩu và quan hệ thương mại có vai trò quan trọng đối với kinh tế vùng miền.',
    ),
  },
  'one-nation': {
    'cost-of-living': stated(
      'one-nation',
      'Đảng này cho rằng giá năng lượng thấp hơn, di dân ít hơn và chính phủ chi tiêu ít hơn sẽ giảm bớt áp lực chi phí sinh hoạt. Đảng kêu gọi cắt giảm thuế tiêu thụ đặc biệt đối với nhiên liệu, và kêu gọi Úc rút khỏi thỏa thuận khí hậu Paris để giảm giá điện.',
    ),
    housing: stated(
      'one-nation',
      'Đảng này cho rằng di dân cao là nguyên nhân chính khiến chi phí nhà ở tăng. Đảng cho biết sẽ giảm mạnh di dân và cấm người nước ngoài sở hữu bất động sản nhà ở để giúp người dân dễ mua nhà hơn.',
    ),
    'climate-energy': stated(
      'one-nation',
      'Đảng này phản đối các mục tiêu phát thải ròng bằng không (net zero) và cho biết sẽ đưa Úc ra khỏi Thỏa thuận Paris. Đảng ủng hộ việc tiếp tục sử dụng than và khí đốt, và ủng hộ bỏ lệnh cấm điện hạt nhân của liên bang.',
    ),
    health: stated(
      'one-nation',
      'Đảng này kêu gọi thành lập một Ủy ban Hoàng gia điều tra (royal commission) về cách chính phủ ứng phó với COVID-19, và cho biết sẽ cải thiện việc tiếp cận bệnh viện và bác sĩ ở các vùng miền.',
    ),
    'economy-tax': stated(
      'one-nation',
      'Đảng này cho biết mình ủng hộ thuế thấp hơn và chính phủ nhỏ hơn, đồng thời phản đối việc nước ngoài sở hữu đất nông nghiệp, nguồn nước và các tài sản chiến lược khác của Úc. Đảng muốn giảm chi tiêu của chính phủ.',
    ),
    immigration: stated(
      'one-nation',
      'Đảng này cho biết sẽ cắt giảm mạnh di dân theo một chính sách mà đảng gọi là “di dân ròng bằng không” (net zero migration), trong đó số người đến sẽ xấp xỉ bằng số người rời đi, và siết chặt quy định đối với du học sinh quốc tế.',
    ),
    education: stated(
      'one-nation',
      'Đảng này cho rằng trường học nên tập trung vào các môn cốt lõi như đọc viết và làm toán, và phản đối điều mà đảng mô tả là nội dung mang tính ý thức hệ trong chương trình học.',
    ),
    'defence-foreign': stated(
      'one-nation',
      'Đảng này cho rằng Úc nên tăng cường năng lực quốc phòng của chính mình và đặt chủ quyền quốc gia lên hàng đầu, bao gồm hạn chế việc nước ngoài sở hữu tài sản chiến lược và thận trọng với các thỏa thuận quốc tế.',
    ),
  },
};
