import type { JurisdictionId } from '../dates';
import type { Content, JurisdictionText } from '../types';

export const jurisdictions: Record<JurisdictionId, JurisdictionText> = {
  federal: {
    name: 'Liên bang',
    election: 'Bầu cử Hạ viện và một nửa Thượng viện',
    rule: 'Không có ngày cố định. Thư viện Quốc hội (Parliamentary Library) tính ngày sớm nhất và muộn nhất có thể cho một cuộc bầu cử thông thường của cả hai viện.',
  },
  vic: {
    name: 'Victoria',
    election: 'Bầu cử tiểu bang Victoria',
    rule: 'Được luật ấn định vào thứ Bảy cuối cùng của tháng 11, bốn năm một lần.',
  },
  nsw: {
    name: 'New South Wales',
    election: 'Bầu cử tiểu bang NSW',
    rule: 'Thường vào thứ Bảy thứ tư của tháng 3, bốn năm một lần. Năm 2027 được dời sớm hai tuần để tránh Lễ Phục Sinh.',
  },
  sa: {
    name: 'Nam Úc (South Australia)',
    election: 'Bầu cử tiểu bang Nam Úc',
    rule: 'Được luật ấn định vào thứ Bảy thứ ba của tháng 3, bốn năm một lần.',
  },
  nt: {
    name: 'Lãnh thổ Bắc Úc (Northern Territory)',
    election: 'Bầu cử Hội đồng Lập pháp (Legislative Assembly) Lãnh thổ Bắc Úc',
    rule: 'Được luật ấn định vào thứ Bảy thứ tư của tháng 8, bốn năm một lần.',
  },
  act: {
    name: 'Lãnh thổ Thủ đô Úc (ACT)',
    election: 'Bầu cử Hội đồng Lập pháp (Legislative Assembly) ACT',
    rule: 'Được luật ấn định vào thứ Bảy thứ ba của tháng 10, bốn năm một lần.',
  },
  qld: {
    name: 'Queensland',
    election: 'Bầu cử tiểu bang Queensland',
    rule: 'Được luật ấn định vào thứ Bảy cuối cùng của tháng 10, bốn năm một lần.',
  },
  wa: {
    name: 'Tây Úc (Western Australia)',
    election: 'Bầu cử tiểu bang Tây Úc',
    rule: 'Được luật ấn định vào thứ Bảy thứ hai của tháng 3, bốn năm một lần.',
  },
  tas: {
    name: 'Tasmania',
    election: 'Bầu cử Hạ viện Tasmania (House of Assembly)',
    rule: 'Tasmania không có ngày bầu cử cố định. Nhiệm kỳ kéo dài tối đa bốn năm, và có thể tổ chức bầu cử sớm hơn.',
  },
};

export const federalProcess: Content['federalProcess'] = {
  steps: [
    {
      title: 'Ban hành lệnh bầu cử (writs)',
      detail:
        'Toàn quyền (Governor-General), theo đề nghị của Thủ tướng, giải tán Hạ viện và ban hành lệnh bầu cử (writs), tức là văn bản chính thức yêu cầu tổ chức bầu cử. Lệnh bầu cử phải được ban hành trong vòng 10 ngày sau khi giải tán Hạ viện.',
    },
    {
      title: 'Đóng danh sách cử tri',
      detail:
        'Danh sách cử tri (electoral roll) đóng lúc 8 giờ tối vào ngày thứ bảy sau khi lệnh bầu cử được ban hành. Hãy ghi danh hoặc cập nhật thông tin trước thời điểm đó để được bỏ phiếu.',
    },
    {
      title: 'Hết hạn đăng ký ứng cử',
      detail: 'Ứng cử viên phải đăng ký ra tranh cử (nominate) trong khoảng từ 10 đến 27 ngày sau khi lệnh bầu cử được ban hành.',
    },
    {
      title: 'Bắt đầu bỏ phiếu sớm',
      detail: 'Các trung tâm bỏ phiếu sớm (early voting centres) thường mở cửa 12 ngày trước ngày bầu cử.',
    },
    {
      title: 'Ngày bầu cử',
      detail: 'Ngày bầu cử luôn là thứ Bảy, ít nhất 33 ngày sau khi lệnh bầu cử được ban hành.',
    },
  ],
  sources: ['aecTimetable'],
};
