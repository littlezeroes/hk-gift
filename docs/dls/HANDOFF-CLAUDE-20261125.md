# Handoff cho Claude — refactor UI theo DLS

Cập nhật lúc 04:40, ngày 25/11/2026, giờ Việt Nam.

## Yêu cầu của Huy

Refactor toàn bộ source UI sang component và token DLS đã chốt, giữ nguyên UI VinPay và GSM. Không detach component, không hardcode spacing, radius hoặc màu. Spacing nếu chưa chuẩn thì dùng token với giá trị chẵn. Giữ consistency, hierarchy, alignment và tương tác. Khi UI khác DLS thì điều chỉnh DLS và map lại. Cần làm nhanh theo nhóm renderer/component dùng chung, kiểm bằng tương tác thực, báo tiến độ theo số màn refactor xong. Người dùng rất không hài lòng vì công việc kéo dài và các con số kiểm tra màn đã bị trình bày gây hiểu nhầm. Ưu tiên hoàn thành thực tế, tránh audit hoặc ảnh hàng loạt không cần thiết.

Đọc `AGENTS.md`, `docs/dls/HANDOFF.md`, `docs/dls/ARCHITECTURE.md`, `docs/dls/tasks/ds-fixes-design-2.md`, và `docs/ui/SCREEN-ARCHITECTURE.md`. Người dùng đã mở rộng phạm vi sang `app/`, `apps/`, `registry/`, supersede giới hạn DS-only trong AGENTS.md. Không push hay deploy nếu chưa được yêu cầu.

## Workspace và trạng thái Git

Repo thực là `/Users/huykieu/Documents/vsp-ui/prototype-dls`, branch `dls-refactor`. CWD của phiên có thể là workspace khác. Các commit local chính:

- `ae897d5b` kiến trúc màn và pilot Nạp tiền.
- `47f686a8` map source theo lô.
- `0325c283` map thêm DLS, component và token.
- `67b79d9a` sửa focus và nối nút icon vào DLS.

Worktree hiện còn **45 file đã sửa chưa commit**, chứa công việc đang làm dở. Không reset/revert hoặc ghi đè các thay đổi này. Xem `git status --short` và `git diff` trước khi làm. `docs/dls/tasks/ds-fixes-design-2.md` là file untracked có sẵn của người dùng, giữ nguyên, không tự ý add/xóa. Hai agent đã được dừng khi người dùng yêu cầu handoff, nên thay đổi chưa commit cần kiểm lại và hoàn tất trước khi commit.

## Quy mô và tiến độ thực tế

`app/` có 308 file `page.tsx` hoặc `page.ts`, gồm 196 Core, 66 VinClub và 46 VinPay. Đây là số route, bao gồm preview/tool, một route có thể có nhiều trạng thái. Registry có 139 nhóm màn, 1.315 trạng thái khai báo. Không có số đáng tin cậy cho tổng số màn đã refactor hoàn tất 100%. Việc mở được 139 nhóm màn và quét 2.352 URL trạng thái trên hai brand **không chứng minh 139 màn đã refactor xong**.

Ba màn mẫu và trạng thái kiểm gần nhất:

- Nạp tiền F01-S02: 23/23 control hiển thị có DLS slot theo audit runtime. Test `scripts/verify-topup-pilot.mjs` qua 7/7 mỗi brand trên snapshot 3381. Chưa audit hết token trong mọi component và overlay.
- OTP F01-S07: 19/19 control hiển thị có DLS slot. Trên snapshot 3381, hai brand nhập 1-2-3, xóa, nhập đủ sáu số và sang thành công, không pageerror. PinInput đạt 13/13 theo playbook. CSS scanner báo không có literal spacing/color trong phạm vi scanner, nhưng chưa kiểm từng token của mọi component. Các ví dụ PIN/OTP trên gallery vẫn có fixture cố định.
- Chuyển tiền F07-S09: 22/22 control hiển thị có DLS slot sau khi thêm `PaymentHeaderRecipient` trong ItemList. Trước khi chuyển CSS vào DLS, geometry/màu và click chọn người nhận đã khớp trên hai brand. Sau chuyển CSS vào DLS, cần đo và test lại trên snapshot mới vì dev 3366 timeout lúc hydrate. Không khẳng định token đầy đủ trước khi kiểm.

Các con số control trên chỉ tính trạng thái mặc định đã đo, không đồng nghĩa mọi state đã hoàn tất. Mỗi route có thể được tính xong khi đã đối chiếu component/token trên state cần thiết và test thao tác cả hai brand. Lập bảng theo route và báo người dùng số đã hoàn tất theo tiêu chí đó.

## Thay đổi chưa commit và việc cần chốt

1. `ItemList` và `_money-screens.tsx` chuyển recipient pill sang DLS, CSS đã chuyển từ `flows.module.css` vào component. Có dùng các semantic size hiện hữu cho bóng, cần rà ngữ nghĩa. ItemList từng đạt 13/13, cần kiểm lại geometry/click sau thay đổi cuối.
2. `SearchBar`, `transfer/entry/page.tsx`, `transfer/amount/page.tsx` chuyển các search dựng tay sang DLS. Đã so geometry/màu/type và test gõ/xóa trên ba state. Agent bị dừng khi đang sửa contract. Generated status hiện báo **SearchBar 11/13**, lỗi icon và contract. Rà icon Hugeicons và token, bảo toàn UI, chạy lại ontology/check.
3. `ServiceGrid`, `leather-wallet.css`, Sumeria client chuyển Bento markup và CSS vào DLS. Agent báo sau thêm exception token ServiceGrid đạt 13/13 và `ds:check` qua 72 test, một browser test optional skip. Baseline Bento y=487, snapshot y=485 do spacing cũ 22→20 được chuẩn hóa. Agent bị dừng trước lượt đo cuối sau publish, cần xác minh lại và review exception token có đúng chủ sở hữu/ngữ nghĩa.
4. Chip filter ở `approaches.tsx` và `approaches-more.tsx` đã chuyển sang DLS, click cập nhật feed trên hai brand. Padding 7→8 theo yêu cầu. Chip từng đạt 13/13.
5. `WalletActions` và Sumeria client chuyển shortcut Home. Agent báo bốn nút geometry/màu/type trùng và Nạp/Rút mở flow. Kiểm nhanh lại sau snapshot mới.
6. `apps/vinclub/dls/react/wallet-{layout-options,panel}.tsx` được gom vào renderer trong `packages/design-system/src/react-dom/`. Layout options đo 12 control trùng và toggle/dialog hoạt động. Wallet panel chưa tìm thấy caller thực để kiểm runtime, cần review tương thích API và import.
7. Skeleton spec đã bổ sung token các profile native, đạt 13/13. Cần regenerate ontology và Flutter handoff sau các thay đổi còn lại.

Các sửa focus đã commit `67b79d9a`: F18 sheet giữ focus, keyboard đúng vị trí và nút xóa hoạt động trên VinPay/GSM. F26-S14 autofocus sau hydrate, xóa hoạt động hai brand. User input được giữ khi đã focus chỗ khác. Test `/tmp/check-note-click.cjs`.

## Chạy nhanh và kiểm

Dev server `http://localhost:3366` đang chạy tại thời điểm handoff, nhưng có thể tự restart khi thiếu RAM. Playbook `http://localhost:3366/component-gallery#calendar`. Ba màn mẫu được link trong `docs/ui/SCREEN-ARCHITECTURE.md`.

Các kiểm tra trong repo:

```sh
node scripts/dls/check-screen-spacing.mjs
node scripts/dls/check-screen-colors.mjs
node scripts/verify/ui-controls.mjs
npm run tokens:publish
npm run ds:ontology
VSP_TYPOGRAPHY_BROWSER=1 npm run ds:check
npm run ds:handoff
PORT=3366 node scripts/verify-topup-pilot.mjs /tmp/topup-report.json
```

`check-screen-spacing` từng quét 2.148 file, 0 literal padding/margin/gap trong phạm vi script. `check-screen-colors` cũng báo 0 unresolved trong phạm vi quét, nhưng có phân loại riêng artwork, canvas/shader, nguồn generated và reference. Hai gate không chứng minh mọi token/component toàn source đã đúng. Inventory `ui-controls.mjs` đếm vị trí source, không phải số màn; số gần nhất trước thay đổi đang dở là 176 control Core, 117 VinPay, 383 VinClub và 3 registry còn khai báo trực tiếp, gồm cả preview/tool được phân loại theo đường dẫn. Cần xét vai trò thực tế thay vì thay thẻ hàng loạt bằng wrapper vô nghĩa.

Bản production snapshot `/tmp/vcl-latest-build` chạy port 3381 đã build đủ 304 route, nhưng được chụp **trước** một phần thay đổi chưa commit. Trước đó 8/8 luồng chính qua trên snapshot 3378. Baseline production port 3380 từ commit `60662292`. Các snapshot/port là tạm, không mặc định trùng source hiện tại. Để tránh dev HMR timeout, tạo snapshot mới và build trước khi so thay đổi cuối. Log đối chiếu `/tmp/vcl-every-state-probe.jsonl` có 38 flags, phần lớn do timestamp, nhãn accessibility và hydration. F18/F26 đã sửa. F14-S08 trống cả baseline và bản hiện tại, insurance maintenance hiển thị qua iframe.

Generated status lúc dừng báo `screen` 10/13 (px, legacy, contract), `search-bar` 11/13 (icons, contract), ItemList/ServiceGrid/PinInput/WalletActions/Chip 13/13. Chạy lại generator vì file có thể đã đổi sau kết quả này. Baseline TypeScript có 19 lỗi đã tồn tại, log `/tmp/vcl-types-active.log`; khi kiểm hãy phân biệt lỗi mới. Đừng thay đổi hoặc xóa các file chỉ để làm đẹp số lượng gate.

## Ưu tiên kế tiếp

Chốt các file chưa commit và ba màn mẫu, chạy kiểm tương tác VinPay/GSM và regenerate DLS/handoff. Commit local theo `AGENTS.md`. Sau đó tiếp tục nhóm renderer dùng chung, lập con số màn thực sự đạt thay vì đếm route mở được, báo tiến độ ngắn và chính xác. Người dùng yêu cầu làm liên tục, không cần hỏi lại về các lựa chọn kỹ thuật thông thường.
