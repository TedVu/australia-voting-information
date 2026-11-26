import type { UiStrings } from '../types';

// Vietnamese nouns do not inflect for number, so "1 ngày" and "5 ngày" share one form.
const days = (n: number) => `${n} ngày`;

export const ui: UiStrings = {
  siteName: 'Cẩm nang Bầu cử Úc',
  skipToContent: 'Chuyển đến nội dung chính',
  languageLabel: 'Ngôn ngữ',
  navLabel: 'Các mục',
  nav: {
    system: 'Hệ thống',
    parties: 'Các đảng',
    'how-to-vote': 'Cách bỏ phiếu',
    dates: 'Ngày quan trọng',
    sources: 'Nguồn',
  },
  hero: {
    title: 'Bầu cử ở Úc diễn ra như thế nào',
    lede: 'Trang này giải thích quốc hội được bầu ra như thế nào, năm đảng đã nói gì trong cuộc bầu cử liên bang tháng 5 năm 2025, cách điền lá phiếu để lá phiếu của quý vị được tính, và khi nào có các cuộc bầu cử tiếp theo.',
    nonPartisan:
      'Trang này không thiên vị đảng phái nào. Trang chỉ giải thích và so sánh, không bao giờ khuyên quý vị nên bầu cho ai. Mỗi thông tin đều có đường dẫn đến nguồn.',
    notAffiliated:
      'Đây là tài liệu hướng dẫn độc lập, không liên kết với Ủy ban Bầu cử Úc (Australian Electoral Commission, AEC) hay bất kỳ đảng nào.',
    nextElection: (name, when) => `Cuộc bầu cử tiếp theo: ${name}, ${when}.`,
    ballotLabel: (boxes) => `Một lá phiếu Hạ viện (House of Representatives) với cả ${boxes} ô đã được đánh số bằng bút chì, từ 1 đến ${boxes}.`,
  },
  sections: {
    system: {
      title: 'Hệ thống vận hành như thế nào',
      intro: 'Ai làm luật ở Úc, quốc hội được bầu ra như thế nào và lá phiếu được kiểm ra sao.',
    },
    parties: {
      title: 'Các đảng',
      intro:
        'Năm đảng thường được nhắc đến nhiều nhất trên tin tức, theo cách các đảng tự mô tả, và vị trí của các ứng cử viên độc lập và đảng nhỏ.',
    },
    'how-to-vote': {
      title: 'Cách bỏ phiếu',
      intro: 'Những việc quý vị cần làm trước và trong ngày bầu cử, theo thứ tự.',
    },
    dates: {
      title: 'Ngày quan trọng',
      intro: 'Các cuộc bầu cử liên bang, tiểu bang và vùng lãnh thổ sắp tới, cuộc gần nhất ở trên cùng.',
    },
    sources: {
      title: 'Nguồn và tài liệu tham khảo',
      intro:
        'Tất cả các nguồn được trích dẫn trên trang này, xếp theo cơ quan phát hành. Phần lớn các trang này bằng tiếng Anh. Những trang có thông tin tiếng Việt được ghi rõ.',
    },
  },
  majorityFigure: (majority, seats) =>
    `Mỗi ô vuông là một ghế trong Hạ viện. ${majority} ô được tô đậm là số ghế ít nhất để chiếm đa số trong ${seats} ghế.`,
  parties: {
    founded: (year) => `Thành lập năm ${year}`,
    values: 'Những điều đảng cho biết mình theo đuổi',
    website: 'Trang web',
    policies: 'Chính sách',
    orderNote: 'Các đảng được liệt kê theo thứ tự chữ cái. Thứ tự này không nói lên quy mô, vị thế hay giá trị của đảng.',
    currentMembers:
      'Trang này không liệt kê lãnh đạo hay thành viên của các đảng, vì họ có thể thay đổi. Hãy xem danh sách hiện tại trên trang web của Quốc hội Úc (Parliament of Australia).',
    compareTitle: 'So sánh những gì các đảng đã nói',
    compareIntro: 'Xem tất cả các đảng về một vấn đề, hoặc hai đảng về mọi vấn đề.',
    stancesFraming: 'Theo những gì đã nêu trong cuộc bầu cử liên bang tháng 5 năm 2025',
    stancesNote:
      'Mỗi bản tóm tắt mô tả những gì đảng đã nói trong cuộc bầu cử liên bang tháng 5 năm 2025, bằng ngôn ngữ dễ hiểu. Các đảng có thể thay đổi chính sách, vì vậy hãy xem trang của đảng qua đường dẫn để biết lập trường hiện tại.',
    modeLabel: 'So sánh theo',
    modeByIssue: 'Một vấn đề, mọi đảng',
    modeTwoParties: 'Hai đảng, mọi vấn đề',
    issuePicker: 'Vấn đề',
    partyColumn: 'Đảng',
    stanceColumn: 'Những gì đảng đã nói',
    partyPicker: (slot) => (slot === 1 ? 'Đảng thứ nhất' : 'Đảng thứ hai'),
    source: 'Nguồn',
  },
  voting: {
    enrolTitle: 'Kiểm tra việc ghi danh',
    checkEnrolment: 'Kiểm tra ghi danh của tôi',
    enrol: 'Ghi danh hoặc cập nhật thông tin',
    waysTitle: 'Chọn cách bỏ phiếu',
    bringTitle: 'Tại địa điểm bỏ phiếu',
    practiceTitle: 'Tập điền lá phiếu',
    practiceIntro:
      'Nhập số vào các ô để xem lá phiếu của quý vị có được tính theo quy định liên bang hay không. Những gì quý vị nhập không rời khỏi trang này.',
    fictionalNote: 'Tất cả ứng cử viên và đảng trên các lá phiếu tập này đều là hư cấu.',
    houseTab: 'Hạ viện (House of Representatives)',
    senateTab: 'Thượng viện (Senate)',
    houseBallotTitle: 'Lá phiếu Hạ viện',
    houseInstruction: (boxes) => `Đánh số tất cả các ô từ 1 đến ${boxes} theo thứ tự lựa chọn của quý vị.`,
    senateBallotTitle: 'Lá phiếu Thượng viện',
    aboveTheLine: 'Phía trên đường kẻ (above the line)',
    aboveInstruction:
      'Đánh số ít nhất 6 ô trong số này theo thứ tự lựa chọn của quý vị, số 1 cho lựa chọn đầu tiên.',
    belowTheLine: 'Phía dưới đường kẻ (below the line)',
    belowInstruction:
      'Hoặc đánh số ít nhất 12 ô trong số này theo thứ tự lựa chọn của quý vị, số 1 cho lựa chọn đầu tiên.',
    group: (letter) => `Nhóm ${letter}`,
    preferenceFor: (name) => `Thứ tự ưu tiên cho ${name}`,
    clear: 'Xóa lá phiếu',
    fillExample: 'Điền thử một ví dụ',
    feedbackLabel: 'Lá phiếu này có được tính không?',
    status: {
      'meets-instructions': 'Đúng theo hướng dẫn',
      'formal-by-savings': 'Vẫn được tính (savings rule)',
      informal: 'Không hợp lệ (informal): sẽ không được tính',
    },
    officialPractice: 'Thử các lá phiếu tập chính thức của AEC',
  },
  dates: {
    today: 'hôm nay',
    inDays: (n) => `còn ${days(n)} nữa`,
    daysAgo: (n) => `${days(n)} trước`,
    windowOpens: (_date, n) => `sớm nhất là ${days(n)} nữa`,
    windowOpen: (latest) => `có thể được công bố bất cứ lúc nào, muộn nhất là ${latest}`,
    between: (earliest, latest) => `Từ ${earliest} đến ${latest}`,
    heldOn: (date) => `Đã diễn ra ${date}`,
    nextDue: (date) => `Lần tới: ${date}`,
    nextNotFixed: 'Chưa có ngày cố định cho lần tới',
    upcoming: 'Sắp diễn ra',
    todayMarker: 'Hôm nay',
    past: 'Vừa diễn ra',
    processTitle: 'Một cuộc bầu cử liên bang diễn ra như thế nào',
    processIntro:
      'Ngày bầu cử liên bang không cố định. Sau khi cuộc bầu cử được công bố, các bước sau diễn ra theo lịch do Hiến pháp và Đạo luật Bầu cử Liên bang (Commonwealth Electoral Act) quy định.',
    officialSite: 'Trang chính thức',
  },
  sourcesSection: {
    groups: {
      electoral: 'Ủy ban Bầu cử Úc (AEC)',
      parliament: 'Quốc hội và giáo dục công dân',
      state: 'Ủy ban bầu cử tiểu bang và vùng lãnh thổ',
      party: 'Trang web của các đảng',
    },
  },
  footer: {
    asOf: (date) => `Nội dung được kiểm tra lần cuối vào ${date}.`,
    checkAec:
      'Để có thông tin chính thức về ghi danh và bỏ phiếu, hãy xem trang của Ủy ban Bầu cử Úc (AEC) tại aec.gov.au, hoặc của ủy ban bầu cử tiểu bang hay vùng lãnh thổ nơi quý vị sống.',
    nonPartisan: 'Không thiên vị đảng phái và độc lập. Không liên kết với AEC hay bất kỳ chính đảng nào.',
  },
  sourcesLabel: 'Nguồn',
  sourceLink: (label) => `Nguồn: ${label}`,
  opensInNewTab: '(mở trong thẻ mới)',
};
