import type { Content } from '../types';

export const voting: Content['voting'] = {
  enrolment: {
    paragraphs: [
      'Quý vị chỉ có thể bỏ phiếu nếu có tên trong danh sách cử tri (electoral roll). Hãy kiểm tra việc ghi danh (enrolment) của mình với Ủy ban Bầu cử Úc (AEC), và cập nhật mỗi khi chuyển nhà hoặc đổi tên.',
      'Danh sách cử tri cho một cuộc bầu cử liên bang đóng bảy ngày sau khi cuộc bầu cử được công bố, vì vậy hãy ghi danh sớm.',
    ],
    sources: ['aecCheckEnrolment', 'aecEnrol', 'aecTimetable'],
  },
  waysToVote: [
    {
      title: 'Vào ngày bầu cử',
      detail:
        'Bỏ phiếu trực tiếp tại bất kỳ địa điểm bỏ phiếu (polling place) nào trong tiểu bang hoặc vùng lãnh thổ của quý vị. Địa điểm bỏ phiếu thường là trường học, nhà thờ và hội trường cộng đồng.',
      source: 'aecWaysToVote',
    },
    {
      title: 'Bỏ phiếu sớm, trực tiếp',
      detail:
        'Nếu không thể đến địa điểm bỏ phiếu vào ngày bầu cử, quý vị có thể bỏ phiếu tại một trung tâm bỏ phiếu sớm (early voting centre) trong những ngày trước đó.',
      source: 'aecWaysToVote',
    },
    {
      title: 'Qua bưu điện',
      detail:
        'Nếu không thể đến địa điểm bỏ phiếu, hãy nộp đơn xin bỏ phiếu qua bưu điện (postal vote). Lá phiếu sẽ được gửi đến cho quý vị, và quý vị gửi lại qua bưu điện.',
      source: 'aecPostalVoting',
    },
  ],
  whatToBring: {
    items: [
      'Quý vị không cần xuất trình giấy tờ tùy thân để bỏ phiếu trong cuộc bầu cử liên bang. Nhân viên bầu cử sẽ hỏi họ tên đầy đủ, địa chỉ của quý vị, và quý vị đã bỏ phiếu trong cuộc bầu cử này chưa.',
      'Bút chì được cung cấp sẵn, nhưng quý vị có thể mang bút mực riêng.',
      'Thẻ hướng dẫn bỏ phiếu (how-to-vote cards) được phát gần các địa điểm bỏ phiếu là của các đảng và ứng cử viên. Quý vị không bắt buộc phải dùng. Quý vị tự quyết định thứ tự ưu tiên của mình.',
      'Bầu cử tiểu bang và vùng lãnh thổ có quy định riêng, vì vậy hãy kiểm tra với ủy ban bầu cử của quý vị trước khi đi.',
    ],
    sources: ['aecPollingPlaceFaq', 'aecWaysToVote'],
  },
};
