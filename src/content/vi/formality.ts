import { ABOVE_REQUIRED, BELOW_MINIMUM, BELOW_REQUIRED } from '../../ballot/formality';
import type { FormalityMessages } from '../types';

const aboveIgnored =
  ' Các số quý vị ghi phía trên đường kẻ không được tính, vì một lá phiếu hợp lệ phía dưới đường kẻ được ưu tiên.';
const belowIgnored =
  ' Các số quý vị ghi phía dưới đường kẻ không được tính, vì chúng không tạo thành một lá phiếu hợp lệ, nên phần quý vị bỏ phiếu phía trên đường kẻ được sử dụng.';

export const formality: FormalityMessages = {
  'house-empty': () => 'Lá phiếu đang để trống. Hãy ghi số 1 bên cạnh lựa chọn đầu tiên của quý vị, rồi tiếp tục đánh số.',
  'house-complete': ({ boxes }) =>
    `Tất cả các ô đều được đánh số từ 1 đến ${boxes}, không trùng và không thiếu số nào. Lá phiếu này được tính.`,
  'house-one-blank': ({ boxes }) =>
    `Có một ô để trống, nhưng các ô còn lại được đánh số từ 1 đến ${boxes - 1}. Lá phiếu này vẫn được tính, và ô trống được xem là lựa chọn ưu tiên cuối cùng của quý vị. Theo hướng dẫn, quý vị cần đánh số tất cả các ô.`,
  'house-out-of-range': ({ boxes }) => `Chỉ dùng số nguyên từ 1 đến ${boxes}.`,
  'house-duplicate': ({ number }) =>
    `Số ${number} được dùng nhiều hơn một lần. Mỗi số chỉ được dùng một lần, nên lá phiếu này sẽ không được tính.`,
  'house-too-many-blanks': ({ blanks }) =>
    `Có ${blanks} ô để trống. Hãy đánh số tất cả các ô, nếu không lá phiếu này sẽ không được tính.`,
  'house-missing': ({ number }) =>
    `Thiếu số ${number}. Các số phải liên tiếp theo thứ tự, không được bỏ sót, nên lá phiếu này sẽ không được tính.`,

  'senate-empty': () =>
    `Lá phiếu đang để trống. Hãy đánh số ít nhất ${ABOVE_REQUIRED} ô phía trên đường kẻ, hoặc ít nhất ${BELOW_REQUIRED} ô phía dưới đường kẻ.`,
  'senate-above-complete': ({ counted, otherLineIgnored }) =>
    `Quý vị đã đánh số ${counted} ô phía trên đường kẻ theo đúng thứ tự. Lá phiếu này được tính.` +
    (otherLineIgnored ? belowIgnored : ''),
  'senate-above-partial': ({ counted, otherLineIgnored }) =>
    (counted === 1
      ? 'Chỉ có lựa chọn ưu tiên thứ nhất phía trên đường kẻ là rõ ràng.'
      : `Các lựa chọn ưu tiên phía trên đường kẻ được tính từ 1 đến ${counted}.`) +
    ` Lá phiếu này vẫn được tính, nhưng theo hướng dẫn cần ít nhất từ 1 đến ${ABOVE_REQUIRED}, và mọi số sau chỗ bị ngắt quãng hoặc bị trùng sẽ không được tính.` +
    (otherLineIgnored ? belowIgnored : ''),
  'senate-above-no-first': () =>
    'Phía trên đường kẻ không có một số 1 duy nhất và rõ ràng. Hãy bắt đầu bằng số 1 cho lựa chọn đầu tiên, rồi tiếp tục đánh số.',
  'senate-below-complete': ({ counted, otherLineIgnored }) =>
    `Quý vị đã đánh số ${counted} ứng cử viên phía dưới đường kẻ theo đúng thứ tự. Lá phiếu này được tính.` +
    (otherLineIgnored ? aboveIgnored : ''),
  'senate-below-partial': ({ counted, otherLineIgnored }) =>
    `Các lựa chọn ưu tiên phía dưới đường kẻ được tính từ 1 đến ${counted}.` +
    (counted < BELOW_REQUIRED
      ? ` Lá phiếu này vẫn được tính vì có ít nhất từ 1 đến ${BELOW_MINIMUM}, nhưng theo hướng dẫn cần ít nhất từ 1 đến ${BELOW_REQUIRED}.`
      : ' Lá phiếu này được tính, nhưng các số sau chỗ bị ngắt quãng hoặc bị trùng sẽ không được tính.') +
    (otherLineIgnored ? aboveIgnored : ''),
  'senate-below-too-few': ({ counted, otherLineIgnored }) =>
    (counted === 0
      ? 'Phía dưới đường kẻ không có một số 1 duy nhất và rõ ràng.'
      : `Phía dưới đường kẻ chỉ có các số từ 1 đến ${counted} là liên tục, không bị ngắt quãng.`) +
    ` Lá phiếu phía dưới đường kẻ cần ít nhất từ 1 đến ${BELOW_MINIMUM} để được tính.` +
    (otherLineIgnored ? ' Các số phía trên đường kẻ của quý vị cũng không tạo thành một lá phiếu hợp lệ.' : ''),
};
