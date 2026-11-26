import { PARLIAMENT as P } from '../parliament';
import type { SystemTopic } from '../types';

export const systemTopics: readonly SystemTopic[] = [
  {
    id: 'levels',
    title: 'Ba cấp chính quyền',
    paragraphs: [
      'Úc có ba cấp chính quyền. Chính quyền liên bang (federal, còn gọi là Commonwealth) phụ trách các vấn đề quốc gia như quốc phòng, di trú, tiền tệ và Medicare.',
      'Mỗi tiểu bang (state) trong sáu tiểu bang và mỗi vùng lãnh thổ tự quản (territory) trong hai vùng lãnh thổ đều có quốc hội riêng, phụ trách các vấn đề như trường học, bệnh viện, cảnh sát và giao thông công cộng.',
      'Hội đồng địa phương (local council) lo các vấn đề của cộng đồng như đường sá địa phương, thu gom rác, công viên và thư viện. Quý vị bỏ phiếu riêng cho từng cấp.',
    ],
    facts: [
      { label: 'Liên bang', value: 'Quốc hội tại Canberra' },
      { label: 'Tiểu bang và vùng lãnh thổ', value: '6 tiểu bang, 2 vùng lãnh thổ' },
      { label: 'Địa phương', value: 'Hội đồng địa phương (councils và shires)' },
    ],
    sources: ['aecThreeLevels', 'peoThreeLevels'],
  },
  {
    id: 'parliament',
    title: 'Quốc hội Liên bang (Commonwealth Parliament)',
    paragraphs: [
      `Quốc hội liên bang có hai viện. Hạ viện (House of Representatives) có ${P.houseSeats} dân biểu, mỗi người do cử tri của một khu vực bầu ra, gọi là đơn vị bầu cử (electorate hoặc division). Dân biểu có nhiệm kỳ tối đa ${P.houseTermYears} năm.`,
      `Thượng viện (Senate) có ${P.senateSeats} thượng nghị sĩ: ${P.senatorsPerState} người từ mỗi tiểu bang và ${P.senatorsPerTerritory} người từ mỗi vùng lãnh thổ. Thượng nghị sĩ của các tiểu bang thường có nhiệm kỳ ${P.stateSenatorTermYears} năm, và một nửa số ghế được bầu ở mỗi kỳ bầu cử thông thường. Phần lớn các đạo luật phải được cả hai viện thông qua.`,
    ],
    facts: [
      { label: 'Hạ viện', value: `${P.houseSeats} ghế` },
      { label: 'Thượng viện', value: `${P.senateSeats} ghế` },
      {
        label: 'Thượng nghị sĩ mỗi tiểu bang / vùng lãnh thổ',
        value: `${P.senatorsPerState} / ${P.senatorsPerTerritory}`,
      },
    ],
    sources: ['aphHouse', 'aphSenate', 'aecTimetable'],
  },
  {
    id: 'government',
    title: 'Chính phủ được thành lập như thế nào',
    paragraphs: [
      `Đảng hoặc liên minh các đảng chiếm đa số ghế tại Hạ viện (House of Representatives), tức ít nhất ${P.houseMajority} trên ${P.houseSeats} ghế, sẽ thành lập chính phủ. Nếu không đảng nào chiếm đa số, một đảng vẫn có thể cầm quyền nhờ sự ủng hộ của các nghị sĩ độc lập (independents) hoặc các đảng nhỏ.`,
      'Thủ tướng (Prime Minister) không do cử tri bầu trực tiếp. Thủ tướng là lãnh đạo của đảng cầm quyền, do các nghị sĩ quốc hội của đảng đó chọn ra.',
      'Toàn quyền (Governor-General) là người đại diện cho Nhà Vua tại Úc. Theo thông lệ, Toàn quyền bổ nhiệm Thủ tướng và các bộ trưởng, và hành động theo đề nghị của chính phủ, chẳng hạn như khi công bố tổ chức bầu cử.',
    ],
    sources: ['aecFormingGovernment', 'aphSystemOfGovernment', 'governorGeneral'],
  },
  {
    id: 'compulsory',
    title: 'Bắt buộc ghi danh và bỏ phiếu',
    paragraphs: [
      `Công dân Úc từ ${P.enrolAge} tuổi trở lên phải ghi danh (enrol) và bỏ phiếu trong các cuộc bầu cử liên bang. Quý vị có thể ghi danh từ ${P.provisionalEnrolAge} tuổi để sẵn sàng bỏ phiếu khi tròn ${P.enrolAge} tuổi.`,
      'Nếu quý vị không bỏ phiếu và không có lý do chính đáng, Ủy ban Bầu cử Úc (AEC) có thể phạt tiền. Các tiểu bang và vùng lãnh thổ cũng có quy định tương tự cho các cuộc bầu cử của mình.',
    ],
    sources: ['aecCompulsoryVoting', 'aecEnrol'],
  },
  {
    id: 'counting',
    title: 'Phiếu bầu được kiểm như thế nào',
    paragraphs: [
      'Hạ viện (House of Representatives) dùng cách bỏ phiếu theo thứ tự ưu tiên (preferential voting). Quý vị đánh số tất cả ứng cử viên theo thứ tự mình chọn. Nếu không ứng cử viên nào có hơn một nửa số phiếu ưu tiên thứ nhất, người có ít phiếu nhất bị loại và các phiếu đó được chuyển sang lựa chọn ưu tiên kế tiếp. Việc này lặp lại cho đến khi có một ứng cử viên đạt đa số.',
      'Thượng viện (Senate) dùng chế độ đại diện theo tỷ lệ (proportional representation). Ứng cử viên trúng cử khi đạt hạn ngạch (quota), tức một tỷ lệ phiếu nhất định ở tiểu bang hoặc vùng lãnh thổ của họ. Số phiếu vượt hạn ngạch và phiếu của các ứng cử viên bị loại được chuyển tiếp theo thứ tự ưu tiên, nên Thượng viện phản ánh gần đúng tỷ lệ phiếu của mỗi đảng.',
    ],
    sources: ['aecPreferentialVoting', 'aecHouseCount', 'aecSenateCount'],
  },
];
