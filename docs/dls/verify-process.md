# Quy trình kiểm tra (verify) một khu / một Draft

Chạy **mỗi khi** một khu được sửa (bởi Claude, Codex hay người), **trước khi** báo "xong", trả lời comment, hay đưa lên sitemap.
Người chạy: agent `verify-gate` (`.claude/agents/verify-gate.md`) hoặc chạy tay theo bảng dưới.
Không sửa code trong lúc kiểm. Lỗi thì ghi vào báo cáo và giao lại cho người sở hữu khu.

## Đầu vào
- **Khu**: tên Draft (`draft-vas`, `draft-deposit`, …), prefix (`VS`, `ND`, …), code nằm ở đâu (repo chính hay worktree).
- **Origin** (dev server của nơi chứa code):

  | Khu | Nơi chứa code | Origin |
  |---|---|---|
  | Core Wallet, Authen | repo chính | :3300 |
  | VAS | worktree VAS | :3317 |
  | Bảo hiểm | worktree Insurance | :3319 |
  | Cash Loan | worktree CashLoan | :3310 |
  | Sinh lời | worktree Earning | :3323, chạy `next dev --webpack` |

- **Quyết định của user**: `docs/dls/sync-round-2/decisions.json` (luật R1–R14 + mục đã duyệt), comment trên Design Engine, Figma trong catalog.

## 7 bước (theo thứ tự; bước nào FAIL thì dừng ghi lỗi, vẫn chạy tiếp để có bức tranh đủ)
| # | Kiểm gì | Lệnh / cách | PASS khi |
|---|---|---|---|
| 1 | **DLS lint** | `node scripts/dls-lint.mjs --scope <thư mục khu>`. Riêng Cash Loan chỉ scope `cash-loan/external`; với Sinh lời, liệt kê file đã sửa | 0 lỗi, hoặc ngoại lệ `dls-allow: <rule> — <lý do>` có lý do thật |
| 2 | **Render** | `node scripts/verify-draft.mjs --draft <id> --origin <origin>`: mở mọi state, ghi HTTP / pageerror / chữ giữ chỗ `{…}`, chụp ảnh, nhóm theo flow | Mọi state HTTP < 400, 0 pageerror, 0 placeholder |
| 3 | **Căn lề** | `node scripts/align-check.mjs --catalog "<Design Engine>/public/catalog/bundle.json" --prefix <XX> --origin <origin>`, hoặc truyền danh sách URL | 0 state lệch. Trang lỗi tính là FAIL, không có PASS giả |
| 4 | **Nhìn ảnh** | Mở `evidence/verify/<draft>/*.png`. So với Figma của state (`states[].figma`) và với chuẩn Core Wallet / DLS (`docs/dls/sync-standard.md`) | Không thấy lỗi bố cục / chữ / hình. Ghi từng lỗi kèm case id |
| 5 | **Flow** | Trong `result.json` → `flows[]`: đi từng flow theo thứ tự bước. Flow quan trọng thì bấm thật bằng Playwright (CTA chính → bước kế) | Mọi bước của flow render OK và dẫn đúng bước sau. Đủ kết quả Thành công / Đang xử lý / Thất bại nếu là luồng giao dịch |
| 6 | **Quyết định + comment** | (a) Mọi mục có status `ok` / note sửa trong `decisions.json` thuộc khu: đã có trên màn chưa. (b) Comment chưa resolve của prefix (`.data/comments.json`): màn đúng như Tony đã trả lời chưa | Không mục nào lệch. Thread chưa sửa thì trả lời dưới tên Tony (`PATCH /__review/comments` với `{caseId, id, reply, asAgent:true}`), không resolve |
| 7 | **Độ phủ Figma** | Agent `figma-coverage-gate` cho khu | Không sót state / flow / nhánh. Mục mơ hồ ghi "cần user quyết" |

## Đầu ra
`docs/dls/verify/<khu>-<yyyy-mm-dd>.md`:
- Bảng 7 bước: PASS / FAIL kèm số liệu.
- Danh sách lỗi: case · bước · mô tả · file nghi ngờ · người sở hữu.
- Flow: PASS / FAIL từng flow.
- Câu hỏi cho user.
- Đường dẫn ảnh (`evidence/verify/<draft>/`) và `result.json`.

Dòng cuối ghi **VERIFY: PASS** hoặc **VERIFY: FAIL (n lỗi)**.

## Luật
- **Không tin PASS giả**: trang có HTTP 500 hay pageerror thì mọi kết quả align / lint của trang đó đều không tính.
- **Máy đang tải nặng**: gọi trước mỗi URL một lần, timeout 60–120 giây, chạy theo lô nhỏ (`--batch 4`). Không mở thêm dev server khi khu đã có server.
- **Không sửa code, không commit.** Lỗi thì giao cho người sở hữu khu (xem `CODEX-MASTER.md` mục 1).
- **Draft lên sitemap**: file catalog giữ `stage: "draft"` và thêm `"sitemap": true`, như vậy vừa ở tab Draft vừa ở sitemap. Chỉ thêm cờ này khi VERIFY: PASS hoặc khi user bảo.
- Sau mỗi đợt sửa: chạy lại từ bước 1 cho phần đã đổi, và bước 5 cho flow có đi qua màn đó.
