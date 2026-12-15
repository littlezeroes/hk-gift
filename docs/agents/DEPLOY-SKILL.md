---
name: deploy-dls
description: Deploy màn (prototype) hoặc khung Design Engine lên vcl-design.vercel.app mà luôn giữ chuẩn DLS — làm trên dls-refactor, kiểm (tsc, ds:check, token ratchet, 29 màn không vỡ), checkpoint merge main, Vercel tự audit rồi lên live, mở live xác nhận. Dùng khi user nói "deploy", "đẩy lên vercel", "lên live", "push", "merge main", hoặc sau khi sửa màn/DLS/comment xong cần đưa lên.
---

# Deploy DLS — luôn qua kiểm trước khi lên live

Hai thứ deploy riêng. Hỏi rõ đang sửa cái nào.

| Phần | Repo local | Lên live bằng |
|---|---|---|
| Màn + DLS (prototype) | `~/Documents/vsp-ui/prototype-dls` → GitHub `littlezeroes/vinclub-handoff` | push `main` → Vercel `vcl-utilities-source` tự build (buildCommand trong `vercel.json` chạy audit trước) |
| Khung Engine (hub, chart, comment) | `~/Documents/vsp-ui/vcl-design` → remote `engine` | deploy tay từ worktree sạch (bước B) |

## A. Màn + DLS

1. **Làm trên `dls-refactor`, không push thẳng `main`.** Nếu lane runner (`scripts/dls/lanes.mjs`) đang chạy thì KHÔNG sửa trong `prototype-dls` (gate `reset --hard`): tạo `git worktree add <scratchpad>/wt dls-refactor`, symlink `node_modules`.
   Đầu phiên: `scripts/git-checkpoint.sh resume`.
2. **Luật DLS** (CLAUDE.md "Repo sạch"): một DLS duy nhất `packages/tokens` + `packages/design-system`; màn dùng component DLS; màu/khoảng cách/bo góc/chữ là token `--vp-*`, không hex/px khi đã có token; Hugeicons; tiền `500.000đ`; không thêm ảnh không dùng; không file >20MB.
3. **Kiểm local (bắt buộc, dừng nếu fail):**
   - `npx tsc --noEmit -p .` → số lỗi ≤ `docs/ui/ci-baseline.json` `.tsc`
   - `npm run tokens:publish && npm run ds:ontology && npm run ds:check` → 0 fail, không còn file generated chưa commit
   - `node scripts/dls/ci-audit.mjs` → mọi dòng PASS (literal không tăng). Literal giảm → `node scripts/dls/ci-audit.mjs --update` và commit baseline.
   - Đụng code chạy lúc build/SSR (vd `window`, `innerWidth`): chạy `NODE_OPTIONS=--max-old-space-size=7168 npx next build --webpack` trước khi push.
   - Màn đổi: `ROUTES=<các route> PORT=<cổng dev riêng> node scripts/dls/route-shots.mjs <out> [<base>]` → không `BROKEN`; mở ảnh xem tận mắt màn đã sửa (cả `?brand=gsm`).
4. **Commit** ghi rõ đổi gì trong DS (token / component / luật / màn nào). Email commit phải là GitHub `littlezeroes` (đã đặt trong git config repo; nếu khác → Vercel BLOCKED `TEAM_ACCESS_REQUIRED`).
5. **Checkpoint:** `scripts/git-checkpoint.sh save "<đổi gì trong DS>"` (commit, tag, merge `dls-refactor` → `main`, push). Conflict → dừng, báo user gỡ; không tự gỡ.
6. **Theo dõi build Vercel** (token CLI ở `~/Library/Application Support/com.vercel.cli/auth.json`, project `prj_T7Uk8ZdFp8ue1LnRAdI6NT1XJu0z`, team `team_k5Yub7ytMY2NUPno4jvGe2Aq`):
   `GET https://api.vercel.com/v6/deployments?projectId=…&teamId=…&limit=3` → lấy deployment của commit → chờ `readyState` READY/ERROR (dùng `run_in_background`, không chuỗi `sleep`).
   - ERROR → `vercel inspect <url> --logs | grep -E "PASS|FAIL|rror"` → sửa → lặp từ bước 3. Live vẫn bản cũ, không sao.
   - BLOCKED → đọc `readyStateReason` / `seatBlock` ở `v13/deployments/<url>`.
7. **GitHub Actions** `design-ci.yml` chụp 29 màn × 2 brand: `gh run list -R littlezeroes/vinclub-handoff -L 3` → xem kết quả commit mình (`captures · failed 0 · broken 0`).
8. **Xác nhận trên live:** mở `https://vcl-design.vercel.app/...` (hoặc `https://vcl-utilities-source.vercel.app/<route>`) bằng Chrome, kiểm đúng thay đổi đã lên.

## B. Khung Design Engine

1. Thư mục chính `vcl-design` thường có file dở của phiên khác → **không deploy từ đó**. Tạo `git worktree add -b <tên> <scratchpad>/de-wt HEAD`, sửa ở worktree (nếu cần thấy ngay ở :3312 thì áp cùng patch vào thư mục chính, không commit hộ phiên khác).
2. Kiểm: `node --check public/*.js` cho file đã sửa; mở `localhost:3312` xem tận mắt; đo nếu là hiệu năng.
3. Commit trong worktree. Chép `.vercel/project.json` và `cloud-data/` từ thư mục chính vào worktree.
4. `vercel deploy --prod --yes --archive=tgz` (≥15000 file cần `--archive`). Dòng `Aliased: https://vcl-design.vercel.app` = xong.
5. Mở live xác nhận.

## Báo user (tiếng Việt, ngắn)
Đổi gì · kiểm gì đã qua (tsc / ds:check / audit / màn) · link live đã mở xem · còn gì chưa làm. Không nói "xong" khi chưa thấy READY và chưa mở live.

Liên quan: memory `auto-deploy-vercel-audit`, `design-cicd-git-flow`.
