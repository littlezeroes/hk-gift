# VinClub / VinPay — Design system handoff

## Dev Flutter: bắt đầu ở đây
Đọc **[`docs/dls/handoff-flutter/README.md`](docs/dls/handoff-flutter/README.md)**:
- `tokens.json`: 1.274 token, giá trị theo 3 theme (`vspLight`, `vspDark`, `greenSm`) + tên Flutter.
- `components/*.md` + `*.png`: 55 component: phần, tham số, trạng thái, token từng phần, luật dùng, ảnh mọi biến thể.

Thư mục này được tạo tự động (`npm run ds:handoff`), không sửa tay.

## Nguồn
| Thư mục | Là gì |
|---|---|
| `packages/tokens/source/*.tokens.json` | Nguồn token duy nhất (palette → semantic → extra) |
| `packages/design-system/components/` | Component DLS (base, composite) |
| `packages/design-system/generated/playbook-*.json` | Dữ liệu playbook (token, contract, ontology) |
| `app/`, `apps/`, `registry/` | Prototype web (Next.js) dùng DLS, chỉ để tham chiếu |
| `docs/dls/ARCHITECTURE.md` | Kiến trúc token/component |


## Chạy prototype
```sh
npm ci
npm run dev
```

## Quy trình git (Design CI/CD)
`scripts/git-checkpoint.sh`: `resume` đầu phiên · `save "<đổi gì trong DS>"` cuối phiên / mỗi 2 giờ · `revert` khi conflict không gỡ.

## Changelog

### 2026-11-26 · Authen (mở ví, eKYC, kích hoạt VinPay trên VinClub)
Đưa phần Authen lên theo một DLS duy nhất (`@vsp/design-system`), không còn import từ `@core/components/ui`.

- **Màn trạng thái** theo FeedbackState status của DLS: ô hình 200px, cách chữ 32px (`screenContainerGap`). Áp cho Đang xác thực, Hoàn tất xác thực, Kích hoạt thành công, Đã mở ví, Đang xác thực thông tin, Chưa xác thực, Ví tạm khóa, Thiết bị chưa hỗ trợ NFC.
- **Mở ví (S04 + S05)**: icon ví 80px + card 3 USP (Nạp / Rút · Chuyển tiền · Sinh lời) bằng service icon 48px của thư viện ảnh; 3 ô đồng ý ở đáy màn.
- **Kích hoạt thành công / Đã mở ví**: cùng bố cục, 3 thẻ bay lên khỏi ví (`card-rise`). Bấm Tiếp tục: ví bay vào ô ví của Tiện ích, Tiện ích đổi sang đã kích hoạt tại chỗ (`vsp-activation-handoff` → `vsp-activation-target` → `vsp-activation-complete`).
- **Đang xác thực**: hình người bạc satin + khung quét, tia quét chạy lên xuống (`face-scan`, hằng số riêng `--x-face-scan-*`).
- **Đang chờ**: đồng hồ cát opal glass, cát navy (`hourglass-blue.webp`).
- **Nút**: "Để sau" là nút phụ trong `ButtonGroup` (phụ trái, chính phải); không dùng nút chữ.
- **Hướng dẫn eKYC**: thanh tiến trình giữ đầy ở bước đã xong.
- **Tiện ích**: thêm trạng thái lỗi tải ví (`?walletError=1`: "Chưa tải được số dư" + Thử lại); `LeatherWallet` nhận `fixedWidth` cho khung cố định.
- **Case mới cho chart**: `?state=consented` (đã tick đồng ý), `?onboardingState=exit` (hộp thoại Thoát xác thực); trang xem `/preview-embed/success-handoff` và `/preview-embed/utility-home` (Tiện ích có status bar và thanh VinClub). Animation bước 7 viết bằng React trong `/preview-embed/success-handoff` (không dùng file `.html` tĩnh vì Design Engine trên Vercel bật cleanUrls).
- **Chưa có trong repo**: ảnh của luồng kích hoạt cũ (`public/driver-care/activation`, 156MB) không đưa lên, nên hình minh hoạ eKYC và hình Rive thất bại/NFC không hiện khi chạy repo này; bản deploy vẫn có.
