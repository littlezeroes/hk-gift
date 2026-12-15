# Kiểm kê hệ thống thiết kế

> Bản 1 · 2026-11-13 · chỉ liệt kê thứ đang có thật (mỗi dòng có đường dẫn file). Chỗ nào chưa chắc thì ghi "(chưa chắc)".
> Cách đọc cột **Mức dùng lại**: **Chung** = mang sang công ty khác dùng ngay · **Dính Vin** = chỉ có nghĩa ở VinClub/VinPay · **Lẫn** = ý tưởng dùng lại được nhưng bên trong có chi tiết của Vin, phải tách ra.
> Đường dẫn tương đối tính từ thư mục `vinclub-prototype/`. `DE/` = `~/orca/workspaces/Design Engine/Canva/`.

---

## 1. Hệ thống gồm 4 lớp

- **Principle (luật thiết kế):** những điều đã chốt "phải làm thế này", ví dụ cách viết số tiền, cách vẽ flow.
- **Skill (cách AI làm việc):** hướng dẫn để AI dựng màn, vẽ flow, sửa lỗi theo đúng luật.
- **Gate (kiểm tự động):** công cụ hoặc AI chấm bài, báo ĐẠT / CHƯA ĐẠT trước khi nói "xong".
- **Tool (Design Engine):** trang web để xem prototype, xem flow, comment, duyệt và bàn giao.

---

## 2. Bảng từng lớp

### 2.1 Principle — luật thiết kế

Nguồn chính: <sub>`docs/dls/sync-round-2/decisions.json`</sub> (R1–R19, mỗi luật có "chốt" và ghi chú của designer).

| Tên | Làm gì (1 câu) | Mức dùng lại | Chỗ dính Vin | Còn thiếu / nên sửa |
|---|---|---|---|---|
| R1 Ký hiệu tiền <sub>decisions.json</sub> | Mọi số tiền viết một kiểu, ví dụ 1.000.000đ. | Lẫn | Đồng Việt Nam, chữ "đ" | Tách thành "1 định dạng tiền cho cả app", còn ký hiệu là cài đặt riêng từng công ty. |
| R2 Chi tiết giao dịch <sub>decisions.json</sub> | Mọi khu dùng chung một màn Chi tiết giao dịch, chỉ khác dữ liệu. | Lẫn | Tên khu VAS, Bảo hiểm, Sinh lời, Mua sắm; màn của Core Wallet | Viết lại thành luật chung "một việc = một màn dùng chung". |
| R3 Màn kết quả <sub>decisions.json</sub> | Màn kết quả mỗi case giữ đúng Figma của khu đó. | Lẫn | Ví dụ Kết quả Rút / Chuyển tiền | Chốt "theo Figma" nhưng ghi chú lại viết "dùng chung luôn": cần nói rõ (chưa chắc). |
| R4 Tên ví hiển thị <sub>decisions.json</sub> | Ghi một tên ví thống nhất ở mọi khu. | Dính Vin | VinPay / V-Smart Pay | Phần mô tả còn ghi kiểu cũ (VAS ghi V-Smart Pay), mâu thuẫn với chốt "VinPay ở mọi khu". |
| R5 Header <sub>decisions.json</sub> | Một kiểu header duy nhất, tiêu đề căn trái. | Lẫn | Nút back ở x 22, tên component của Vin | Ghi chú nói "có thể đổi DLS": chưa chốt hẳn. |
| R6 Status bar trong Draft <sub>decisions.json</sub> | Thanh giờ 9:41 luôn hiện, một vị trí. | Chung | — | — |
| R7 Trạng thái trống <sub>decisions.json</sub> | Mọi màn trống dùng một khối hình + tiêu đề + mô tả. | Lẫn | Hình 3D "bộ Tiện ích" | — |
| R8 Bộ minh hoạ <sub>decisions.json</sub> | Cả app chỉ dùng một bộ hình minh hoạ. | Lẫn | Bộ 3D của trang Tiện ích | — |
| R9 Thẻ nhóm thông tin <sub>decisions.json</sub> | Một kiểu thẻ cho nhóm nhãn/giá trị. | Lẫn | Bo 16, kiểu Core Wallet | **Chưa chốt**: designer ghi "cần research rồi thống nhất ở meeting sau". |
| R10 Dialog <sub>decisions.json</sub> | Cảnh báo/lỗi có icon; muốn người dùng bấm thì nút dọc, lựa chọn 50/50 thì nút ngang. | Chung | — | Cột "chốt" để trống, luật nút dọc/ngang chỉ nằm ở ghi chú. Đã chép sang <sub>`docs/dls/sync-standard.md`</sub>. |
| R11 Toast <sub>decisions.json</sub> | Một kiểu thông báo nhỏ; làm xong dùng màu xanh "thành công". | Lẫn | Tên component ToastBar | — |
| R12 Sheet chỉ đọc <sub>decisions.json</sub> | Nút cuối của sheet thông tin. | Chung | — | Chốt "tùy case, theo Figma" = chưa thành luật. |
| R13 Kit cho Mua sắm <sub>decisions.json</sub> | Tab Mua sắm dùng kit riêng của VinClub. | Dính Vin | Nút tối chữ vàng, font Google Sans Flex | — |
| R14 Nền tảng chung <sub>decisions.json</sub> | Một bộ icon, một thang chữ, lề 22, nút icon và danh sách dùng component chung. | Lẫn | Hugeicons, lề 22 | Số lề, bộ icon nên là cài đặt từng công ty. |
| R15 PRD cho luật, Figma cho UI <sub>decisions.json</sub> | Khi tài liệu lệch nhau: luật nghiệp vụ theo PRD, giao diện theo Figma. | Chung | Đường dẫn PRD `~/Documents/` | Rất đáng giữ. Tách đường dẫn ra cài đặt. |
| R16 Nút màn Kết quả <sub>decisions.json</sub> | Nút ở màn kết quả theo Figma từng case. | Dính Vin | Chia sẻ / Nạp thêm / Đóng của ví | — |
| R17 Hub Chuyển tiền <sub>decisions.json</sub> | Giữ màn "Chuyển tiền đến" mới và nối lại flow. | Dính Vin | Hub, lưới ngân hàng, VinPay | Là quyết định sản phẩm, không phải luật — nên tách khỏi danh sách luật. |
| R18 Báo lỗi số tiền dưới ô <sub>decisions.json</sub> | Lỗi tối thiểu/tối đa/hạn mức/thiếu tiền báo ngay dưới ô, không bật dialog. | Chung | — | — |
| R19 Luật vẽ flow <sub>`docs/dls/flow-drawing-rules.md`</sub> | Một mục tiêu = một flow đủ nhánh, có Start/End, Module dùng lại, Section, edge case, mỗi bước có nguồn. | Lẫn | Thư viện module (Smart OTP, Nạp/Rút), checklist edge case cho giao dịch tiền, link localhost:3312 | Tách phần "cách vẽ" (chung) khỏi "thư viện module ví" (riêng Vin). |
| Quy trình DLS 7 bước <sub>`docs/dls/process.md`</sub> | Dựng màn → AI chấm DLS → thiếu thì mở phiếu → người giữ DLS quyết → thay lại. | Lẫn | Đường dẫn vsp-design-os, số đo x 22 | Quy trình rất đáng giữ; số đo nên chuyển sang cài đặt. |
| Quy trình kiểm 7 bước <sub>`docs/dls/verify-process.md`</sub> | Thứ tự kiểm một khu trước khi báo xong. | Lẫn | Bảng cổng chạy (:3300, :3317…) theo khu Vin | Còn ghi "R1–R14", chưa cập nhật tới R19. |
| Chuẩn đồng bộ <sub>`docs/dls/sync-standard.md`</sub> | Lấy một khu đã duyệt (Core Wallet) làm thước đo cho mọi khu khác. | Lẫn | Core Wallet, trang Tiện ích | Mục "Icon & illustration" mới có lời dặn, **chưa ghi chuẩn**. |
| Sổ lỗi lặp <sub>`docs/dls/recurring-errors.md`</sub> | Ghi mỗi lỗi review gặp lại và cách chặn. | Lẫn | Ví dụ đều từ Core Wallet | Ý tưởng rất chung; nên có bản "bài học" không kèm tên màn Vin. |
| Quy tắc UI Mua sắm <sub>`docs/dls/muasam-ui-rules.md`</sub> | Bố cục, bo góc, chữ cho tab Mua sắm. | Dính Vin | Hub Mua sắm, link :3300 | **Mâu thuẫn**: file này cấm góc "superellipse", skill design-for-vsf lại bảo dùng. |
| Hợp đồng banner <sub>`docs/dls/banner-contract.md`</sub> | Vùng an toàn cho chữ và hình trong banner. | Lẫn | Số đo Home V15 | Viết bằng tiếng Anh, khó đọc với designer. |
| Luật đưa màn lên catalog <sub>`DE/docs/catalog-rules.md`</sub> | Thế nào là 1 màn, 1 state, 1 flow; màn dùng chung chỉ có 1 lần. | Lẫn | Ví dụ Chuyển tiền, Nạp/Rút | Chung về ý; nằm trong thư mục tool, nên đưa về chỗ luật. |
| Luật chung VSP Kit <sub>`vsp-design-kit/pipeline/RULES.md`</sub> | 10 luật cho màn mới: dùng thư viện, Header→Nội dung→Nút cuối, 1 nút chính mỗi màn… | Lẫn | Mã file Figma VSP-DLS, lề 22/24, font | Trùng nhiều với process.md và design-for-vsf; nên gộp một chỗ. |

Không đưa vào bảng (là báo cáo/ghi chú một lần, không phải luật): `docs/dls/README.md`, `notifications.md`, `sync-round-1.md`, `cross-draft-review-2026-11-12.md`.

### 2.2 Skill — cách AI làm việc

Skill nằm ở <sub>`.claude/skills/<tên>/SKILL.md`</sub> (51 cái), trợ lý chuyên trách ("agent") ở <sub>`.claude/agents/<tên>.md`</sub>. Agent dạng "chấm bài" xếp ở lớp Gate.

| Tên | Làm gì (1 câu) | Mức dùng lại | Chỗ dính Vin | Còn thiếu / nên sửa |
|---|---|---|---|---|
| design-for-vsf <sub>`.claude/skills/design-for-vsf/SKILL.md`</sub> | Cửa vào chính: dựng/sửa/review UI theo VSP Design Kit, chọn đúng skill con. | Dính Vin | VinClub, V-Smart Pay, guide vsp-design-kit, font, lề 22/24 | Nên tách: phần "cách làm 5 bước" (chung) và phần "số đo VSP" (cài đặt). |
| flow-r19 <sub>`.claude/skills/flow-r19/SKILL.md`</sub> | Xếp và vẽ user flow theo R19, lấy nguồn Figma + PRD, chạy gate flow. | Lẫn | Tên khu (Nạp/Rút, Cash Loan…), PRD ở `~/Documents/PRD/`, Design Engine | Cách làm chung; chỉ cần đổi nơi để PRD/Figma. |
| Bộ vsp-* (8 skill) <sub>`.claude/skills/vsp-{alignment,background-images,build-screen,feedback-states,prompt-router,review-handoff,service-icons,token-bridge}/SKILL.md`</sub> | Từng việc nhỏ: căn lề, ảnh nền, dựng màn, trạng thái trống/lỗi, chọn skill, bàn giao, icon dịch vụ, token. | Lẫn | Trỏ vào VSP Design Kit, Home V15, lề 22 | Mỗi file chỉ ~14 dòng. vsp-prompt-router trùng việc với mục 0 của design-for-vsf. |
| Bộ motion (9) <sub>`.claude/skills/{animate,animate-expo,animation-performance,animation-vocabulary,choreograph,find-animation-opportunities,improve-animations,remove-animations,review-animations}`</sub> | Làm, soát, bỏ bớt và tăng tốc chuyển động. | Chung | — | Đồ của bên thứ ba; dùng lại được ngay. |
| Bộ "taste" (14) <sub>`.claude/skills/design-taste`, `taste-*` (13)</sub> | Gu thiết kế: màu, chữ, chữ viết UX, truy cập, review giao diện… | Chung | — | Trùng với emil-design-eng, apple-design; nhiều cái thiên về landing page. |
| Bộ phong cách (10) <sub>`.claude/skills/{brutalist-industrial,cinematic-motion,corporate-trust,dark-tech,editorial-minimal,japanese-minimal,neo-brutalism,playful-color,quiet-luxury,retro-print}`</sub> | Gói "phong cách" để thử hướng nhìn mới. | Chung | — | design-for-vsf dặn chỉ dùng quiet-luxury khi được yêu cầu. Ít dùng cho app ví. |
| Bộ tay nghề khác (8) <sub>`.claude/skills/{apple-design,emil-design-eng,mobile-native,break-ui,prototype,pick-ui-library,ask-sonner,write-swift}`</sub> | Độ tinh của UI, cảm giác app thật trên điện thoại, thử dữ liệu xấu nhất, làm nhiều phương án. | Chung | — | ask-sonner, write-swift, pick-ui-library là việc kỹ sư, có thể bỏ khỏi bộ của designer. |
| stealuxe <sub>`~/.claude/skills/stealuxe/SKILL.md`</sub> | Đo ảnh UI, rút token/component, dựng lại và so từng điểm ảnh. | Lẫn | Đường dẫn máy cá nhân (`~/Documents/Stealuxe`, vinclub-gam-voc) | Tool chung; đường dẫn cần cài đặt lại. |
| catalog-manager <sub>`.claude/agents/catalog-manager.md`</sub> | Đem màn/state/flow từ Figma vào "database màn" của Design Engine. | Lẫn | Figma Vin, khu Core Wallet | — |
| dls-steward <sub>`.claude/agents/dls-steward.md`</sub> | Xét phiếu xin thêm component: dùng lại / thêm biến thể / thêm mới / từ chối. | Lẫn | vsp-design-os, `apps/core/components/ui` | Vai trò rất đáng giữ ở công ty khác. |
| screen-grouper <sub>`.claude/agents/screen-grouper.md`</sub> | Quyết định "màn nào là 1 màn có nhiều state". | Lẫn | Ví dụ Nạp/Rút, Chuyển, QR | — |
| screen-redesigner <sub>`.claude/agents/screen-redesigner.md`</sub> | Thiết kế lại một màn từ PRD + chuẩn đã duyệt + mẫu Mobbin, viết brief cho Codex. | Lẫn | Chuẩn = Home, Tiện ích của VinClub | — |
| vinclub-home-feedback <sub>`.claude/agents/vinclub-home-feedback.md`</sub> | Góp ý độc lập cho Home VinClub, kiểm lại sau khi sửa. | Dính Vin | Home VinClub | Có thể đổi thành "home-feedback" chung. |

Ngoài ra `~/.claude/skills/synced/` có 13 skill chung của Anthropic (docx, pdf, pptx…) — không phải skill thiết kế nên không liệt kê.

### 2.3 Gate — kiểm tự động

| Tên | Làm gì (1 câu) | Mức dùng lại | Chỗ dính Vin | Còn thiếu / nên sửa |
|---|---|---|---|---|
| dls-lint <sub>`scripts/dls-lint.mjs`</sub> | Đọc code, bắt lỗi lặp: nút tự vẽ, icon sai bộ, màu cứng, header tự dựng… | Lẫn | Mặc định chỉ quét Core Wallet; Hugeicons, tên component Vin | Danh sách luật nên tách ra file cài đặt. |
| align-check <sub>`scripts/align-check.mjs`</sub> | Mở màn thật, đo nút back, lề nội dung, lề trong thẻ/sheet. | Lẫn | Số 22, khung 393×852, spec DLS Vin | Số đo phải là cài đặt từng công ty. |
| verify-draft <sub>`scripts/verify-draft.mjs`</sub> | Mở từng state của một Draft, chụp ảnh, báo lỗi trang và chữ giữ chỗ `{…}`. | Lẫn | Đọc catalog Design Engine | — |
| flow-check <sub>`scripts/flow-check.mjs`</sub> | Kiểm flow R19: dữ liệu đúng, vẽ không cắt/chồng, liệt kê state Figma có mà flow chưa có. | Lẫn | Đọc `DE/public/r19-diagrams.js`, `figma-flows/` | Hiện mới có dữ liệu cho vài khu (Nạp, Chuyển, QR). |
| utilities-parity <sub>`scripts/utilities-parity.mjs`</sub> | So màn cần kiểm với "trang chuẩn": chữ, màu, bo góc, bóng, icon nào lạ thì báo. | Lẫn | Trang chuẩn = Tiện ích VinClub | Ý tưởng "so với trang chuẩn" rất chung; chỉ cần đổi trang chuẩn. |
| banner-gate, token-parity, audit <sub>`scripts/dls/banner-gate.cjs`, `token-parity.cjs`, `audit.cjs`</sub> | Kiểm banner ở 4 cỡ màn, token khớp DLS, CSS Home lấy từ DLS. | Dính Vin | Home V15, link trang Tiện ích | Không có chú thích đầu file — mô tả ở đây là suy từ code (chưa chắc). |
| dls-guard <sub>`.claude/agents/dls-guard.md`</sub> | AI chấm một màn/flow có dùng đúng 100% DLS không; thiếu thì mở phiếu. | Lẫn | Ghi vào catalog Design Engine | — |
| dls-gate <sub>`.claude/agents/dls-gate.md`</sub> | Khi flow được đánh dấu Ready, đưa component mới vào "Chờ duyệt" trên DE. | Lẫn | Tên người duyệt (Tony), :3312 | Tên người nên là "người duyệt" trong cài đặt. |
| figma-coverage-gate <sub>`.claude/agents/figma-coverage-gate.md`</sub> | Bắt sót màn/state/nhánh so với Figma. | Chung | — | — |
| prd-info-gate <sub>`.claude/agents/prd-info-gate.md`</sub> | Bắt thông tin thừa/thiếu so với PRD. | Lẫn | Ví dụ Mua sắm, PR #15 | — |
| verify-gate <sub>`.claude/agents/verify-gate.md`</sub> | Chạy đủ 7 bước kiểm của verify-process.md. | Lẫn | Cổng chạy theo khu Vin | — |
| muasam-gates <sub>`.claude/agents/muasam-gates.md`</sub> | 4 cửa kiểm cho Mua sắm: DLS, giống Tiện ích, ảnh, đúng PRD. | Dính Vin | Tab Mua sắm | Trùng một phần với dls-guard + prd-info-gate + visual-gate. |
| visual-gate <sub>`.claude/agents/visual-gate.md`</sub> | Tạo và duyệt icon/hình theo hệ hình có kiểm. | Lẫn | Hệ hình VinClub | — |
| designops-check <sub>`.claude/agents/designops-check.md`</sub> | Chấm tổng một màn (DS, token, Figma, state, chuyển động). | Dính Vin | Chỉ Core Wallet (Nạp · Chuyển · Rút) | Trùng nhiều với verify-gate. |
| repeat-check <sub>`.claude/agents/repeat-check.md`</sub> | Sửa xong một lỗi thì tìm lỗi đó ở mọi màn và biến thành luật tự động. | Lẫn | Chỉ Core Wallet | Rất đáng giữ; mở rộng ra mọi khu. |

### 2.4 Tool — Design Engine

Thư mục <sub>`~/orca/workspaces/Design Engine/Canva/`</sub>. Mô tả lấy từ README và chú thích đầu file, chưa bấm thử từng tính năng.

| Tên | Làm gì (1 câu) | Mức dùng lại | Chỗ dính Vin | Còn thiếu / nên sửa |
|---|---|---|---|---|
| Workspace / Overview <sub>`DE/public/app.js` (dòng 171–247)</sub> | Trang tổng: chọn khu, mỗi thẻ khu báo việc cần để ý (comment mở, DLS mới đổi). | Lẫn | Tên khu Home, Authen, Tiện ích, Mua sắm, Vincare | — |
| App Review <sub>`DE/public/app.js` (dòng 318)</sub> | Chỉ xem prototype chạy thật trong khung điện thoại, bắt đầu ở Home. | Chung | — | — |
| Chế độ Prototype / Screen / Flow <sub>`DE/public/index.html`, `app.js`</sub> | Chuyển giữa bấm thử, xem từng màn + state, xem flow. | Chung | — | Chỉ thấy nhãn trong code, chưa kiểm cách chạy (chưa chắc). |
| Sơ đồ flow R19 + trang Draft <sub>`DE/public/r19-diagrams.js`, `flow-diagrams.js`, `draft-view.js`</sub> | Vẽ flow kiểu Figma (Start, quyết định, module bấm để mở) và trang màn nháp có comment. | Lẫn | Dữ liệu flow Nạp/Rút, Chuyển tiền viết thẳng trong code | Tách dữ liệu flow ra khỏi code tool. |
| Comment + trạng thái flow <sub>`DE/README.md`, `DE/flow-status.mjs`</sub> | Ghim comment lên màn; flow có 3 mức: Đang làm / PO review / Ready for dev; còn comment thì không cho Ready. | Chung | — | — |
| Spec card cho dev <sub>`DE/public/app.js` (dòng 623)</sub> | Một thẻ gom mọi thứ dev cần cho một state, chép ra được. | Chung | — | — |
| Inspect / Code / xuất file <sub>`DE/README.md`</sub> | Xem component, kích thước, token, file code; xuất JS/PNG. | Chung | — | — |
| Tab DLS + "Chờ duyệt" <sub>`DE/public/app.js` (dòng 326–336), `DE/server.mjs` (dòng 38)</sub> | Xem design system; component mới phải được duyệt ở đây mới vào DLS. | Lẫn | Nhúng DLS VSP | — |
| Database màn <sub>`DE/public/database-view.js`, `DE/public/catalog.js`, `DE/public/catalog/*.json`</sub> | Thẻ cho từng màn: ảnh, số state, dùng DS hay tự làm, kết quả DesignOps. | Lẫn | Chỉ Core Wallet; dữ liệu là màn Vin | — |
| Screen anatomy <sub>`DE/public/screen-anatomy.js`</sub> | Bàn giao: màn gồm component nào, cái nào của DLS, cái nào tự làm. | Chung | — | — |
| Chọn thiết bị + xem trên điện thoại <sub>`DE/public/devices.js`, README</sub> | Đổi cỡ màn; quét QR để mở đúng state trên điện thoại. | Chung | — | — |
| File case từng khu <sub>`DE/public/{cash-loan,insurance,transfer,vas,security-pin}-cases.js`, `cases.js`, `screens.js`</sub> | Danh sách state của từng khu Vin. | Dính Vin | Toàn bộ là dữ liệu Vin | Đây là dữ liệu, nên tách khỏi tool. |
| Bản online có mật khẩu <sub>`DE/README.md` (mục Vercel), `DE/api/`</sub> | Đưa lên mạng cho người review, có email + mật khẩu. | Lẫn | Proxy tới vinpay-all.vercel.app | — |
| Giao diện của tool <sub>`DE/public/vsp-dls.css`, `DE/docs/vsp-dls.md`</sub> | Màu, font của chính Design Engine. | Dính Vin | Màu DLS VSP, Google Sans Flex | Sang công ty khác sẽ mang màu Vin theo; nên có giao diện trung tính. |

---

## 3. Còn thiếu (đơn giản trước)

1. **Viết ra 4 luật đang chỉ nằm trong chat:** "nút trong nhóm không đổi độ rộng khi chọn", "mỗi tab chỉ hiện việc của tab đó", "một khu chỉ hiện việc của khu đó", "ít chữ, nói như người". Hiện không tìm thấy trong file nào.
2. **Dọn 4 luật chưa chốt / mâu thuẫn:** R9 (chưa chốt), R10 và R12 (cột chốt trống / "tùy case"), R4 (mô tả ngược với chốt), và superellipse (muasam-ui-rules cấm, design-for-vsf bảo dùng).
3. **Ghi chuẩn icon & hình** vào mục còn trống của `docs/dls/sync-standard.md`.
4. **Một file luật duy nhất**: hiện luật rải ở decisions.json, process.md, sync-standard.md, RULES.md, design-for-vsf — gộp về một chỗ, đánh số chung.
5. **Tách luật chung khỏi quyết định riêng của Vin**: R4, R13, R16, R17 là quyết định sản phẩm, không phải luật thiết kế.
6. **Một file cài đặt cho mỗi công ty**: tên sản phẩm, màu, font, lề (22/24), bộ icon, ký hiệu tiền, link Figma/PRD, tên người duyệt, cổng chạy. Mọi skill/gate đọc từ đó thay vì ghi cứng.
7. **Gộp skill trùng**: design-for-vsf + vsp-prompt-router (cùng việc chọn skill); bộ taste-* với emil-design-eng / apple-design; bỏ skill kỹ sư (write-swift, ask-sonner…) khỏi bộ designer.
8. **Gộp gate trùng**: designops-check ≈ verify-gate; muasam-gates ≈ dls-guard + prd-info-gate + visual-gate. Mở rộng repeat-check, designops-check ra mọi khu (đang chỉ Core Wallet).
9. **Tách dữ liệu khỏi Design Engine**: các file case và sơ đồ flow của Vin đang nằm trong code tool; giao diện tool đang mang màu VSP.
10. **Viết chú thích dễ đọc cho 3 gate không có mô tả** (banner-gate, token-parity, audit) và cập nhật verify-process.md từ "R1–R14" lên R19.

---

## 4. Bắt đầu từ đâu

1. **Viết 4 luật còn trong chat** (mục 3.1) thành 4 dòng trong một file mới `docs/system/principles.md`, mỗi dòng: luật · ví dụ đúng · ví dụ sai. Chỉ cần gõ chữ, không cần code.
2. **Đi qua R1–R19 và đánh dấu mỗi luật một nhãn**: "Chung", "Dính Vin" hay "Quyết định sản phẩm" (có thể dùng ngay cột *Mức dùng lại* ở trên), đồng thời chốt nốt R9, R10, R12 và chuyện superellipse.
3. **Lập danh sách "cài đặt công ty"** trên một trang giấy: tên sản phẩm, màu chính, font, lề màn, bộ icon, cách viết tiền, link Figma, link PRD, người duyệt. Danh sách này là đầu vào để sau này nhờ AI thay mọi chỗ ghi cứng.
