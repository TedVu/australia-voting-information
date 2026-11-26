import type { PartyId } from '../parties';
import type { Explainer, PartyText } from '../types';

/** Party names stay in English, as voters see them on ballot papers. Each summary glosses the name once. */
export const parties: Record<PartyId, PartyText> = {
  greens: {
    name: 'The Australian Greens',
    shortName: 'Greens',
    summary:
      'The Australian Greens (Đảng Xanh Úc) trở thành một đảng toàn quốc vào năm 1992, được hình thành từ các nhóm “xanh” ở cấp tiểu bang và địa phương. Đảng tranh cử ghế Hạ viện và Thượng viện ở mọi tiểu bang và vùng lãnh thổ, và liên tục có ghế tại Thượng viện từ thập niên 1990. Đảng tự mô tả là một đảng xây dựng trên các nguyên tắc về môi trường và công bằng xã hội.',
    coreValues: [
      'Phát triển bền vững về sinh thái',
      'Công bằng xã hội',
      'Dân chủ có sự tham gia từ cơ sở',
      'Hòa bình và bất bạo động',
    ],
  },
  labor: {
    name: 'Australian Labor Party',
    shortName: 'Labor',
    summary:
      'Australian Labor Party (Công Đảng Úc) có nguồn gốc từ phong trào lao động thập niên 1890 và là chính đảng lâu đời nhất của Úc. Đảng có mối liên hệ lâu đời với phong trào công đoàn. Công Đảng đã nhiều lần thành lập chính phủ liên bang, kể cả sau cuộc bầu cử liên bang tháng 5 năm 2025. Các chính sách của đảng được nêu trong Cương lĩnh Quốc gia (National Platform) do các đảng viên thông qua.',
    coreValues: [
      'Công bằng và “cơ hội công bằng” (a “fair go”) cho mọi người Úc',
      'Việc làm ổn định và lương công bằng',
      'Dịch vụ công cho mọi người, như Medicare',
      'Bình đẳng về cơ hội',
    ],
  },
  liberal: {
    name: 'Liberal Party of Australia',
    shortName: 'Liberal',
    summary:
      'Liberal Party of Australia (Đảng Tự do Úc) được thành lập năm 1944. Ở cấp liên bang, đảng thường hợp tác với đảng Nationals trong một liên minh gọi là Liên minh (Coalition), và Liên minh đã nhiều lần thành lập chính phủ. Đảng tự mô tả là đảng của tự do cá nhân và tự do kinh doanh. Đảng tranh cử ghế ở mọi tiểu bang và vùng lãnh thổ.',
    coreValues: [
      'Tự do cá nhân và tự do kinh doanh',
      'Chính phủ gọn nhẹ, hạn chế can thiệp vào đời sống hằng ngày',
      'Tự do tư tưởng, tín ngưỡng, ngôn luận và lập hội',
      'Tầm quan trọng của gia đình và pháp quyền',
    ],
  },
  nationals: {
    name: 'National Party of Australia',
    shortName: 'Nationals',
    summary:
      'National Party of Australia (Đảng Quốc gia Úc) ra đời năm 1920 với tên Country Party (Đảng Nông thôn) và tập trung vào các vùng miền, nông thôn và vùng xa của Úc. Ở cấp liên bang, đảng thường hợp tác với đảng Liberal trong Liên minh (Coalition). Tại Queensland, hai đảng đã sáp nhập thành Liberal National Party (Đảng Tự do Quốc gia), và các nghị sĩ liên bang của đảng này ngồi chung với một trong hai đảng.',
    coreValues: [
      'Đại diện mạnh mẽ cho các cộng đồng địa phương và vùng miền',
      'An ninh cho cộng đồng và gia đình',
      'Thành tựu cá nhân, quyền tự do lựa chọn và cơ hội công bằng (a “fair go”)',
      'Khen thưởng cho doanh nghiệp tư nhân',
    ],
  },
  'one-nation': {
    name: "Pauline Hanson's One Nation",
    shortName: 'One Nation',
    summary:
      'Pauline Hanson’s One Nation (đảng One Nation của bà Pauline Hanson) được thành lập năm 1997. Đảng đã có ghế tại Thượng viện và tại một số quốc hội tiểu bang, nhiều nhất là ở Queensland. Đảng tự mô tả là đảng đặt nước Úc và người Úc lên hàng đầu, tập trung vào chủ quyền quốc gia, giảm di dân và phản đối các chính sách phát thải ròng bằng không (net zero).',
    coreValues: [
      'Đặt nước Úc và người Úc lên hàng đầu',
      'Chủ quyền quốc gia',
      'Giảm di dân',
      'Chính phủ nhỏ hơn và thuế thấp hơn',
    ],
  },
};

export const independents: Explainer = {
  title: 'Nghị sĩ độc lập và các đảng nhỏ',
  paragraphs: [
    'Không phải nghị sĩ nào cũng thuộc một đảng lớn. Người độc lập (independents) không phải là thành viên của bất kỳ đảng nào đã đăng ký. Một số được các nhóm cộng đồng địa phương hậu thuẫn và thường được gọi là ứng cử viên độc lập cộng đồng (community independents).',
    'Nhiều đảng nhỏ hơn đã đăng ký với Ủy ban Bầu cử Úc (AEC), và một số có ghế tại Hạ viện hoặc Thượng viện. Các nghị sĩ không thuộc chính phủ và không thuộc phe đối lập chính thường được gọi là nhóm crossbench. Khi số ghế trong quốc hội sít sao, lá phiếu của họ có thể quyết định đảng nào thành lập chính phủ, hoặc một dự luật có được thông qua hay không.',
    'Những ứng cử viên độc lập và đảng nhỏ nào có tên trên lá phiếu của quý vị tùy thuộc vào nơi quý vị sống và những ai ra tranh cử trong mỗi kỳ bầu cử.',
  ],
  examples: [
    'Ứng cử viên độc lập cộng đồng, ra tranh cử tại từng đơn vị bầu cử',
    'Katter’s Australian Party, có trụ sở tại Queensland',
    'Jacqui Lambie Network, có trụ sở tại Tasmania',
    'Nhiều đảng khác có trong danh sách đăng ký chính đảng của AEC',
  ],
  sources: ['aecPartyRegister', 'aphMembers'],
};
