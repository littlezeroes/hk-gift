# DLS refactor · Tiến độ

Cập nhật bởi Claude. Nhánh chính: `dls-refactor` (GitHub `littlezeroes/vinclub-handoff`). UI không đổi ở mọi bước (kiểm bằng so pixel).

| Bước | Việc | Ai làm | Trạng thái | Kiểm |
|---|---|---|---|---|
| 0 | Nhánh + commit việc ngày 23/11 | Claude | ✅ Xong | — |
| 1 | Khung thư mục, schema, rules, decisions, lệnh publish | Codex | ✅ Xong (`192d9c1`) | 8/8 đạt |
| 2 | Spacing tokens + alias | Codex | ✅ Xong (`7c5356b`) | 8/8 đạt |
| 3a | Color tokens | Codex | ✅ Xong (`3587c69`) | Test, ổn định, pixel đạt |
| 3b | Typography tokens | Codex | ✅ Xong (`7be3690`) | Test, ổn định, pixel đạt |
| 3d | Radius (+14), size, shadow, layout | Codex | ✅ Xong (`6b8c968`) | 33 test, UI không đổi |
| 3e | Bậc màu theo lưới chuẩn, màu ngân hàng tách riêng | Codex | ✅ Xong (`4d82d19`) | 0 màu đổi giá trị |
| 3f | Dọn code sạch, dễ đọc | Codex | ✅ Xong (`4bd3647`) | 61 test, file sinh giống hệt |
| — | File VP Variables (giống Figma) | Claude | ✅ https://claude.ai/artifact/13c5PBS6GttTqWduoQMBwd | — |
| 4 | 3 component mẫu: Button, Header, FixedBottom | — | Chờ bạn chốt mục dưới | — |

## Kết quả kiểm kê (con số thật)

| Nhóm | Hiện trạng | Token mới |
|---|---|---|
| Spacing | 4 bộ token chồng nhau | 16 giá trị nền + 15 vai trò |
| Color | **1.815 tên màu cũ, 1.081 giá trị khác nhau** | palette + 131 vai trò (sáng/tối/GSM) |
| Typography | 22 kiểu chữ web + 23 kiểu native, lệch nhau ở vài chỗ | 45 kiểu (22 + 23) |

## Cần bạn chốt

**Color**
1. ✅ DS-20261123-03: giữ riêng các màu xám, không gộp.
2. ✅ DS-20261123-04: nền tối dùng xám.
3. ✅ DS-20261123-05: nhóm màu theo Figma: foreground, background, decor, disable.
   ✅ DS-20261123-06: **giá trị màu theo component (DLS), không theo Figma**. 14 màu DLS đã đổi khác Figma (xanh lá, đỏ, vàng, xanh dương đậm…), giữ nguyên. Figma cần cập nhật sau.

**Typography**
4. ✅ Đã chốt (DS-20261123-02): theo Figma, chỉ giữ bộ web; bỏ 23 kiểu native. Cần đối chiếu 22 kiểu web với Figma.
5. Kiểu chữ ở màn eKYC dùng font khác (`"VSP UI"`): giữ hay đưa về Inter?
