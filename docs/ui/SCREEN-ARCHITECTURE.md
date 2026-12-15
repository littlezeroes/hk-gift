# Kiến trúc UI screen

Áp dụng cho source UI tiêu thụ DLS, gồm route, feature, registry block và shared adapter. Một màn mẫu đại diện cho nhiều màn dùng cùng controller hoặc shared renderer. Ví dụ chạy được là [Nạp tiền F01](pilots/topup/screen.json).

## Tổ chức source

| Lớp | Sở hữu | Nguồn mẫu |
|---|---|---|
| Route và catalog | ID màn, trạng thái ban đầu, brand, lịch sử điều hướng | `app/(core)/(vsp)/core-wallet/flows/page.tsx`, registry hiện hành |
| Controller | Draft, điều kiện hiển thị, validation, tính phí, thời gian chờ, chuyển bước | `flows/_app.tsx`, `flows/_model.ts` |
| Screen | Thứ tự vùng, căn chỉnh, fill/hug, cuộn, safe area và binding giữa dữ liệu với component | `flows/_money-screens.tsx#MoneyScreen`, `flows/money-screen.module.css` |
| Shared component | Anatomy, variant, focus, trạng thái tương tác, màu, type, radius, khoảng cách nội bộ | `packages/design-system/components/{base,composite}/{id}` |
| Token | Vai trò Semantic và giá trị theo brand/theme; Exception nằm bên trong component sở hữu | `packages/tokens/source` và đầu ra `packages/tokens/generated` |

Route chọn brand một lần. Screen truyền dữ liệu, hành động và artwork qua props hoặc slot công khai. Component đọc Semantic token trong ngữ cảnh VinPay hoặc GSM. Controller giữ sự khác nhau về nghiệp vụ khi callback hoặc copy của hai brand khác nhau.

Widget Flutter và AI lấy role màu từ `packages/tokens/source/color.tokens.json`. Gallery giữ bảng màu tham chiếu của Shop, Sumeria và các nghiên cứu native trong `packages/tokens/source/profiles/reference-colors.json`. Theme của từng mẫu nối pigment với vai trò cục bộ, ví dụ `--sh-paper` cho nền Shop. Web publisher kiểm nguồn chung độc lập, sau đó ghép profile và kiểm tên trùng. Dùng `node scripts/dls/check-screen-colors.mjs` để rà cả CSS, style trong TypeScript và màu truyền qua model.

## Cách map từ UI hiện hành

1. Trace route, state và shared renderer. Nhóm các caller thực sự dùng cùng implementation để thay một lần tại nguồn.
2. Đối chiếu component, variant và slot với [playbook](http://localhost:3366/component-gallery#calendar) và `spec.json`. Giữ tên, nội dung, trạng thái, vị trí avatar/icon và thứ tự focus.
3. Khi UI đang chạy khác component chuẩn, kiểm token của hai brand. Sửa binding hoặc public variant tại DLS rồi nối lại screen. Adapter cũ có thể re-export implementation DLS cho caller hiện hữu.
4. Screen dùng Semantic token cho khoảng cách giữa các vùng. Chọn nhịp chẵn đã có trong DLS; kích thước hình, nét, tỷ lệ bảng, thời gian nghiệp vụ và safe area có ý nghĩa riêng. Kiểm màu chữ, nền và radius sau khi ánh xạ.
5. Dùng cùng fixture để mở hai brand, kiểm bố cục và thao tác chính. Với shared renderer, kiểm các entry khác chịu tác động. Khi đổi nguồn token, publish token trước khi chạy kiểm tra DLS và browser.

## Kiểm spacing trong source

Chạy `node scripts/dls/check-screen-spacing.mjs` để quét CSS, JSX style, utility và stylesheet nhúng trong source chạy được. Với khoảng cách co giãn theo cỡ chữ hoặc khung, lượng tử hóa trên `space-detail-gap` giữ nhịp 2 px. Tọa độ glyph SVG, tỷ lệ khung ảnh, safe area và số module của QR đi theo dữ liệu nguồn. Chạy `npm run ds:check` cho token và contract, rồi `node scripts/verify-topup-pilot.mjs` cho thao tác thật trên cả hai brand.

## Ba màn mẫu để duyệt

| Màn | VinPay | GSM |
|---|---|---|
| Nạp tiền · F01-S02 | [Mở VinPay](http://localhost:3366/core-wallet/flows?flow=F01&state=F01-S02&embedded=1&theme=light&brand=vsp) | [Mở GSM](http://localhost:3366/core-wallet/flows?flow=F01&state=F01-S02&embedded=1&theme=light&brand=gsm) |
| OTP ngân hàng · F01-S07 | [Mở VinPay](http://localhost:3366/core-wallet/flows?flow=F01&state=F01-S07&embedded=1&theme=light&brand=vsp) | [Mở GSM](http://localhost:3366/core-wallet/flows?flow=F01&state=F01-S07&embedded=1&theme=light&brand=gsm) |
| Chuyển tiền ngân hàng · F07-S09 | [Mở VinPay](http://localhost:3366/core-wallet/flows?flow=F07&state=F07-S09&embedded=1&theme=light&brand=vsp) | [Mở GSM](http://localhost:3366/core-wallet/flows?flow=F07&state=F07-S09&embedded=1&theme=light&brand=gsm) |

## Các vùng của màn Nạp tiền

| Vùng | DLS | Dữ liệu và hành vi |
|---|---|---|
| Header | Header, WalletIconButton, Tab với variant funding | Tab Nạp/Rút chuyển flow, nút Quay lại điều hướng về bước trước |
| Nội dung cuộn | PaymentAmount, Skeleton, FundingSummary | Số tiền định dạng VND, lỗi hạn mức, phí, số dư, toggle Sinh lời |
| Footer | PaymentSources, FixedBottom, Button, Keyboard | Nguồn đã chọn, CTA theo trạng thái, bàn phím số có phím 000 |
| Sheet nguồn | WalletBottomSheet, ItemList, BankLogo, Radio, Button | Chọn nguồn cập nhật draft và đóng sheet. Bấm lại nguồn đang chọn cũng đóng sheet |
| Sheet Sinh lời | WalletBottomSheet, FundingDetails, Button | Controller truyền lãi suất, shader và artwork. Đóng sheet giữ số tiền và trạng thái toggle |

Bản đồ chi tiết gồm token, giá trị prop, vị trí safe area, state và event trong [screen.json](pilots/topup/screen.json). Chuyển tiền ngân hàng F07 dùng cùng MoneyScreen, có thêm thông tin người nhận, PayBill và PaymentNote. OTP ngân hàng F01-S07 có renderer riêng trong `flows/_auth-screens.tsx`.

## Handoff Flutter và AI

Đọc theo thứ tự route/state → regions → component ID → spec → semantic role của brand. Mỗi region ghi hướng, căn chỉnh, fill/hug, vùng cuộn và bên sở hữu inset. Mỗi instance ghi nội dung, variant, trạng thái và callback. Với overlay, giữ semantics dialog, thứ tự focus và hành vi trả focus. Dùng token từ [Flutter handoff](../dls/handoff-flutter/README.md) cho widget tương ứng.

Nguồn chuẩn cấp component được mô tả trong [kiến trúc DLS](../dls/ARCHITECTURE.md). Kết quả runtime của màn mẫu được ghi tại [báo cáo Nạp tiền](pilots/topup/REPORT.md).
