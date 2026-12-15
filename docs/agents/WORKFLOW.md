# Quy trình làm việc + deploy (bắt buộc)

## Repo, nhánh, nơi chạy
| Phần | Thư mục local | GitHub | Live |
|---|---|---|---|
| Màn + DLS (Next.js) | `~/Documents/vsp-ui/prototype-dls` (dev `npx next dev --webpack --port 3366`) | `littlezeroes/vinclub-handoff` | Vercel `vcl-utilities-source` |
| Khung Design Engine | `~/Documents/vsp-ui/vcl-design` (`node server.mjs`, :3312, đọc màn từ :3366) | `littlezeroes/vinclub-design-engine` (remote `engine`) | Vercel `vinclub-design-engine` → https://vcl-design.vercel.app |
- `~/Documents/vsp-ui/prototype` (:3355) = bản cũ trước DLS refactor, chỉ để đối chiếu / khôi phục. Không sửa.
- Không giữ source chính trong `~/orca/workspaces/*` (đã mất source 2 lần khi xoá workspace).
- Local phải đúng trước khi deploy: sửa, mở :3312 xem tận mắt, rồi mới đẩy.

## Git (Design CI/CD, user 26/11)
1. Đầu phiên: `scripts/git-checkpoint.sh resume` (pull `main` vào nhánh đang làm).
2. Làm trên **`dls-refactor`**. **Không `git push … main` trực tiếp.** Nhánh tạm xoá ngay sau merge; GitHub chỉ giữ `main` + `dls-refactor`.
3. Mỗi commit ghi rõ đã đổi gì trong design system (token / component / luật / màn nào).
4. Cuối phiên hoặc mỗi 2 giờ: `scripts/git-checkpoint.sh save "<đổi gì trong DS>"` (commit, tag `checkpoint/*`, merge vào `main`, push).
5. Conflict: dừng, báo user tự gỡ. User không gỡ → `git-checkpoint.sh revert` (chỉ khi user bảo): mọi nhánh về checkpoint trước, phần đổi dời sang nhánh `old_branch_to_merge_back`.
6. Email commit phải là GitHub `littlezeroes` (`<id>+littlezeroes@users.noreply.github.com`, đã đặt trong git config của repo). Email `huykieu.design@gmail.com` → Vercel chặn deploy (TEAM_ACCESS_REQUIRED).
7. Không dùng `git stash` trần (stash dùng chung các worktree). Việc dở: commit WIP.

## Kiểm trước khi merge vào main (dừng nếu fail)
- `npx tsc --noEmit -p .` → số lỗi ≤ `docs/ui/ci-baseline.json` `.tsc` (hiện 17).
- `npm run tokens:publish && npm run ds:ontology && npm run ds:check` → 0 fail, không còn file generated chưa commit.
- `node scripts/dls/ci-audit.mjs` → mọi dòng PASS (literal không tăng; **không có `var(--vp-*)` trỏ tới token chưa publish**). Literal giảm → `--update` rồi commit baseline.
- Code chạy lúc build/SSR (vd `window`, `innerWidth`) → `NODE_OPTIONS=--max-old-space-size=7168 npx next build --webpack` trước.
- Màn đã sửa: chụp cả 2 brand (`?brand=gsm`), mở ảnh xem; `ROUTES=… PORT=… node scripts/dls/route-shots.mjs <out> [<base>]` không `BROKEN`. So với bản trước (hoặc :3355) khi đụng Home / theme.

## Deploy
- **Chặn ở Vercel (`scripts/dls/main-guard.mjs`):** commit trên `main` mà không phải merge từ `dls-refactor` (`merge dls-refactor → main…`) hay `checkpoint:` thì build fail, không lên live. GitHub free không bảo vệ nhánh được nên đây là chốt chặn thật cho mọi agent.
- **Màn:** push `main` → Vercel tự build: `vercel.json` buildCommand = tokens:publish → ds:check → ci-audit → next build. Audit fail = không lên live. Theo dõi tới READY (API `v6/deployments?projectId=prj_T7Uk8ZdFp8ue1LnRAdI6NT1XJu0z&teamId=team_k5Yub7ytMY2NUPno4jvGe2Aq`; lỗi đọc `vercel inspect <url> --logs`; BLOCKED đọc `readyStateReason`). GitHub Actions `design-ci.yml` chụp 29 màn × 2 brand.
- **Engine:** deploy tay từ bản sạch (thư mục chính thường có việc dở của phiên khác): chép (rsync, bỏ `node_modules`, `.git`, `reports`) + `.vercel/project.json` + `cloud-data/`, rồi `vercel deploy --prod --yes --archive=tgz` (>15000 file). Xong khi thấy `Aliased: https://vcl-design.vercel.app`.
- Bản cloud lọc theo `public/catalog/bundle.json` → `engine.cloud` (`spaces`, `tree`, `catalogs`, `hiddenFlows`). Thêm khu/flow mới phải thêm ở đây, thử local bằng `?scope=cloud`.
- **Chưa thấy READY + chưa mở live xem thì không báo "xong".**

## Comment review (cloud vcl-design)
- Comment thật nằm trên https://vcl-design.vercel.app (`GET /__review/comments?case=<id>`, đếm `/__review/comment-counts`).
- Sửa xong → trả lời từng comment: `PATCH /__review/comments` body `{caseId,id,reply,asAgent:true}` (hiện tên "Đệ của Huy"). **Không tự resolve.**
- Comment chỉ nói "thiếu…" không kèm copy: dùng copy có sẵn ở luồng khác; không có thì để chữ tạm và ghi câu hỏi PO trong reply.

## Báo user
Tiếng Việt, ngắn: đổi gì · đã kiểm gì (tsc / ds:check / audit / ảnh) · link live đã mở · còn gì chưa làm. Nói rõ cái gì chưa kiểm.
