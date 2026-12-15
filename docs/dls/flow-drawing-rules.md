# Cách xếp flow (R19) — dùng chung cho mọi khu

> Bản 2 · 2026-11-13 · user duyệt từng phần trên Nạp / Rút. Áp cho Chuyển tiền, Scan QR, VAS, Bảo hiểm, Cash Loan, Sinh lời, Lịch sử, Onboarding.
> Mẫu đã vẽ: `http://localhost:3312/draft.html?draft=draft-deposit&mode=flows` (dữ liệu: `~/orca/workspaces/Design Engine/Canva/public/r19-diagrams.js`).

Mục tiêu: **nhìn 1 sơ đồ là thấy hết một tính năng**: đi từ đâu vào, đi qua những gì, gặp lỗi gì, kết thúc ở đâu. Phần lặp lại vẽ một lần rồi dùng lại.

---

## 1. Thành phần

| Ký hiệu | Tên | Dùng khi | Ghi gì |
|---|---|---|---|
| ● | **Start** | Điểm người dùng bắt đầu flow | Chỉ ghi "Start" (nơi vào để ở tooltip / mô tả flow) |
| ◉ | **End** | Flow kết thúc | Chỉ ghi "End" (kết cục ghi trên mũi tên đi vào) |
| ▭ | **Màn** | Một màn hình (kèm ảnh state thật) | Tên màn · state |
| ◇ | **Decision** | Hệ thống hoặc người dùng rẽ nhánh | Câu hỏi kết thúc bằng "?" |
| ▣ | **Section** | Nhiều cách làm song song của **một** decision trong flow này | "Nhánh n · mô tả ngắn" |
| ▢ | **Module** | Một đoạn flow **dùng lại ở nhiều flow** | Tên module + nút "Mở module →" |
| ↩ | **Quay lại** | Nhánh trở về một bước đã có | Tên bước được quay về |
| ⬚ | **Chờ PD** | Nguồn (Figma/PRD) có nhắc nhưng chưa có màn | Việc còn thiếu + nguồn |

Nhãn trên mũi tên: **YES** (xanh lá) · **NO** (đỏ) · tên nhánh / thao tác người dùng ("Bấm Xác nhận", "Nhập đủ 8 số").

---

## 2. Quy trình xếp một flow (7 bước)

1. **Chốt mục tiêu.** Một câu: "Người dùng muốn …". Một mục tiêu = **một flow**. Không tách flow chỉ vì khác nhánh: 4 cách ngân hàng xác thực của Nạp tiền vẫn là **1 flow Nạp tiền**.
2. **Liệt kê Entry.** Mọi nơi người dùng có thể vào flow (Home, Tiện ích, deeplink, từ flow khác). Mỗi entry là một ● (hoặc 1 ● + ghi các nguồn vào).
3. **Vẽ happy path.** Một hàng ngang trái → phải, từ ● tới ◉ thành công. Chỉ màn và decision thật sự xảy ra.
4. **Gắn decision.** Mỗi chỗ rẽ là một ◇ có câu hỏi rõ ràng. Nhánh "đi tiếp" (YES) nằm trên hàng chính, nhánh lỗi (NO) rẽ **xuống dưới**.
5. **Chạy checklist edge case** (mục 5). Edge nào có nguồn thì thêm, edge chưa có màn thì vẽ ⬚ Chờ PD.
6. **Gom phần lặp.**
   - Đoạn dùng ở nhiều flow → **Module**.
   - Nhiều cách làm song song trong flow này → **Section**.
   - Xem mục 3.
7. **Đóng mọi nhánh.** Nhánh nào cũng phải tới ◉ hoặc ↩ về một bước đã có. Chạy checklist duyệt (mục 8).

---

## 3. Khi nào Module, khi nào Section, khi nào vẽ thẳng

| Câu hỏi | Có → | Ví dụ |
|---|---|---|
| Đoạn này xuất hiện ở **≥ 2 flow** khác nhau? | **Module** | Xác thực Smart OTP (Nạp, Rút, Chuyển, QR, VAS…), Kết quả giao dịch |
| Đoạn này là một **mục tiêu phụ** có Entry/Exit riêng, người dùng có thể làm độc lập? | **Module** | Kích hoạt Smart OTP, Chọn nguồn / Liên kết ngân hàng, Nhập mã PIN |
| Một decision rẽ thành **nhiều cách làm ngang hàng** (không phải lỗi), mỗi cách có ≥ 2 bước, chỉ dùng trong flow này? | **Section** | "Ngân hàng xác thực bằng gì?" → Nhánh 1 OTP / Nhánh 2 App / Nhánh 3 Mã / Nhánh 4 Kiểm tra số dư |
| Nhánh lỗi **1–2 bước** rồi kết thúc hoặc quay lại? | **Vẽ thẳng** | "Số tiền hợp lệ? NO" → lỗi dưới ô |
| Một nhánh lỗi **lặp ở nhiều flow** và có ≥ 3 bước? | **Module** | Sinh trắc thất bại (thử lại → sai lần 2 → Nhập mã PIN) |

Luật phụ:
- Module **không** chứa logic riêng của một flow. Ví dụ module Kết quả không biết là Nạp hay Rút, mà nhận "loại giao dịch" làm đầu vào.
- Section chỉ sống trong một flow. Nếu flow thứ hai cũng cần đúng section đó thì nâng lên thành Module.
- Không lồng module trong section quá 1 cấp. Sâu hơn thì tách flow.
- Đặt tên section là **câu mô tả việc người dùng làm**, không đặt tên kỹ thuật: "Nhánh 2 · Xác thực trên app ngân hàng", không đặt "Bank-app flow".

---

## 4. Entry và Exit

**Entry ●** (mỗi flow có đúng 1 ● chính)
- Ghi **nơi + thao tác**: "Bấm Nạp tiền ở Home".
- Có nhiều đường vào thì ghi tất cả ở nhãn ● hoặc ở phần mô tả flow: Home · Tiện ích · deeplink · từ flow X.
- Điều kiện trước khi vào (đã eKYC? đã kích hoạt Smart OTP? đã liên kết ngân hàng?) là **decision đầu tiên ngay sau ●**, không giấu trong màn.

**Exit ◉** (mỗi flow có ≥ 1 ◉, thường 3–5)

| Loại exit | Ví dụ |
|---|---|
| Thành công | "Đóng" sau Kết quả thành công |
| Làm tiếp | "Nạp thêm", "Chuyển thêm" (↩ về đầu flow) |
| Thất bại | "Đóng / Nạp lại" sau Kết quả thất bại |
| Người dùng huỷ | "Thoát" ở dialog "Chưa hoàn tất…", "Cho phép thoát" ở Kích hoạt |
| Chuyển flow khác | "Đi luồng eKYC", "Đi luồng Liên kết ngân hàng" (vẽ ▢ module hoặc ◉ có tên flow đích) |

**Module** cũng có ● và ◉ riêng. ◉ của module là **chỗ trả về flow gọi nó**: "Xác thực xong", "Quay lại với nguồn mới".

---

## 5. Checklist edge case (giao dịch tiền)

Đi hết danh sách này cho mỗi flow. Mục nào **có nguồn** (Figma/PRD) thì vẽ. Mục nào nguồn không nói thì **không vẽ**, mà ghi vào câu hỏi PD. Không tự bịa.

| Giai đoạn | Edge case cần hỏi |
|---|---|
| Trước khi vào | Chưa eKYC · chưa kích hoạt Smart OTP · chưa liên kết ngân hàng · tài khoản bị khoá |
| Nhập liệu | Chưa nhập (CTA tắt) · dưới tối thiểu · vượt tối đa / giao dịch · vượt hạn mức ngày · vượt hạn mức tháng · không đủ số dư · nguồn lỗi (R18: báo dưới ô) |
| Chọn nguồn / người nhận | Không có nguồn · nguồn không khả dụng · người nhận không hợp lệ · sai số tài khoản |
| Xác thực | Sinh trắc thất bại → thử lại → sai lần 2 → PIN · Smart OTP lỗi / hết hạn · cần chụp khuôn mặt (giao dịch loại C/D) |
| Bên thứ ba (ngân hàng / đối tác) | OTP sai · quá số lần thử · OTP hết hạn · hết giờ chờ app · ngân hàng không đủ số dư · đối tác không phản hồi |
| Kết quả | Thành công · Đang xử lý · Thất bại (đủ 3, kèm Chi tiết) |
| Rời giữa chừng | Bấm back / X ở mỗi bước (đi đâu? có dialog xác nhận không?) · app ra nền rồi quay lại · mất mạng |

---

## 6. Dùng lại (reuse)

**Thư viện module hiện có** (định nghĩa trong `r19-diagrams.js`, sau chuyển vào catalog `kind:"module"`)

| Module | Vào khi | Ra (◉) | Dùng ở |
|---|---|---|---|
| Xác thực Smart OTP | Bấm Xác nhận giao dịch | Xác thực xong | Nạp, Rút, Chuyển, QR, VAS, Bảo hiểm… |
| Sinh trắc thất bại | Face ID / vân tay không khớp | Vào Mã Smart OTP | mọi flow có Face ID |
| Kích hoạt Smart OTP | Smart OTP chưa kích hoạt | Quay lại giao dịch · Thoát | mọi flow giao dịch |
| Chọn nguồn / Liên kết ngân hàng | Bấm Xem tất cả | Quay lại với nguồn mới | Nạp, Rút, Chuyển, QR |
| Kết quả giao dịch | Sau xác thực | Đóng / Làm tiếp | mọi flow giao dịch |
| Nhập mã PIN | Sai sinh trắc lần 2 | Vào Mã Smart OTP | flow chung của app |

**Hợp đồng của một module** (ghi ở phần mô tả module):
1. **Vào khi:** điều kiện gọi module.
2. **Đầu vào:** những gì flow gọi truyền vào (loại giao dịch, số tiền, nguồn).
3. **Các ◉:** mỗi lối ra trả về đâu trong flow gọi.
4. **State sở hữu:** state nào thuộc module, để màn dùng chung chỉ dựng một lần.

**Dùng module trong flow mới:** đặt khối ▢ đúng chỗ, nối mũi tên vào và ra theo các ◉ của module. Không chép lại các bước bên trong. Sửa module là mọi flow đều nhận.

**State đúng ngữ cảnh:** ảnh của màn trong flow phải đúng flow đó. Ví dụ bước Face ID của Nạp phải là "Nạp: Face ID trên màn số tiền" (F01-S03), không dùng state Face ID của Chuyển tiền (F25-S01). Thiếu state đúng ngữ cảnh thì thêm state vào catalog.

---

## 7. Bố cục và màu

1. Happy path đi **một hàng ngang**. Nhánh NO / lỗi **rẽ xuống**.
2. Các section của cùng một decision **xếp thành cột** dưới decision. Khung section không chồng nhau.
3. **Không** để đường nối cắt qua node. **Không** để node / section chồng nhau. Mũi tên chạm đúng mép node đích.
4. Dialog / sheet / toast là **state trên màn cha**, không vẽ thành màn mới.
5. Màu: đường và nhãn thường xanh dương `#0a84ff` · YES xanh lá `#10a35a` · NO đỏ `#e8431f` · decision viền vàng · module viền đứt xanh dương + nút "Mở module →" · ● viền xanh lá · ◉ viền đỏ đôi · section là khung mảnh, tên dạng viên chữ 15px. Phẳng, **không shadow**.
6. Không ghi chú dài dưới node. Nguồn và luật để trong dữ liệu, không hiện trên sơ đồ.

---

## 8. Checklist duyệt trước khi đưa lên

- [ ] Có 1 ●, ghi đủ đường vào.
- [ ] Mọi nhánh tới ◉ hoặc ↩.
- [ ] Đủ 3 kết quả: Thành công / Đang xử lý / Thất bại.
- [ ] Đã chạy checklist edge case. Mục không có nguồn đã thành câu hỏi PD.
- [ ] Phần dùng ở ≥ 2 flow đã là module. Nhánh song song đã là section.
- [ ] Ảnh mỗi node đúng ngữ cảnh flow (không mượn màn của flow khác).
- [ ] Mỗi node có nguồn Figma (node id) hoặc PRD. Chỗ lệch Figma ↔ PRD theo R15 (PRD cho luật, Figma cho UI).
- [ ] Không đường cắt node, không chồng node / section. Kiểm tự động bằng script đo trên trang Draft.

---

## 9. Ví dụ: Nạp tiền

```
● Bấm Nạp tiền
 → ◇ Đã kích hoạt Smart OTP? ─NO→ ▢ Kích hoạt Smart OTP
 → ▭ Nạp · chưa nhập → ▭ Nạp · đã nhập ─Xem tất cả→ ▢ Chọn nguồn / Liên kết NH
 → ◇ Số tiền hợp lệ? ─NO→ ▭ Lỗi dưới ô
 → ▭ Face ID trên màn Nạp → ◇ Sinh trắc thành công? ─NO→ ▢ Sinh trắc thất bại
 → ▭ Mã Smart OTP → ◇ Ngân hàng xác thực bằng gì?
     ├ ▣ Nhánh 1 · Ngân hàng gửi OTP — nhập mã OTP
     ├ ▣ Nhánh 2 · Xác thực trên app ngân hàng
     ├ ▣ Nhánh 3 · Lấy mã trên app ngân hàng — nhập vào VinPay
     └ ▣ Nhánh 4 · Không cần xác thực thêm — kiểm tra số dư
 → ▢ Kết quả giao dịch → ◉ Đóng / Nạp thêm / Nạp lại
```

Nguồn: Figma k8O71 trang Nạp/Rút (OTP 184518, app bank 184679, mã từ bank 184776, Auto topup 185070); PRD Soft OTP (Nạp/Rút: FIDO → SOTP); PRD Nạp/rút GSM (ngân hàng phân loại giao dịch A/B/C/D).

---

## 10. Dữ liệu (catalog)

- `flows[]`: `{id, title, kind:"flow"|"module", start:{label}, ends:[{id,label}], steps:[…], branches:[…]}`.
- Bước gọi module: `{"id":"auth","module":"<module id>","title":"Xác thực Smart OTP"}`.
- Section: thêm `section:"Nhánh n · …"` vào bước đầu của nhánh.
- `branches[]`: `{from, label:"<Câu hỏi>? YES → …", to}`. Decision trước bước 1 dùng `from:"start"`. Nhánh về End dùng `to:"end:<id>"`.
- Bản thử hiện ở `public/r19-diagrams.js` (DSL `Start/S/D/M/Sec/End/Back/G`). Workspace và trang Draft cùng vẽ bằng `public/flow-diagrams.js`.

---

## 11. Áp dụng cho khu mới

- **Skill:** `.claude/skills/flow-r19/SKILL.md` (gọi bằng "vẽ flow cho khu X theo R19"). Skill gồm: gom nguồn → duyệt danh sách flow → xếp → viết dữ liệu (DSL + mẫu khung) → gate → báo.
- **Gate:** `node scripts/flow-check.mjs --draft <draft>`, kết quả ở `docs/dls/flow-check/<draft>.md`.
  - **A. Dữ liệu:** state có thật, module có định nghĩa, Start/End đủ, nhánh không bỏ lửng, đủ 3 kết quả.
  - **C. Vẽ:** không đường cắt, không chồng, mũi tên đúng mép.
  - **B. Độ phủ (gate thiếu state để hỏi):** state trong catalog chưa vào flow · Figma có mà chưa dựng · PRD chưa rõ hoặc luật PRD chưa áp. Mỗi mục là **câu hỏi**: vẽ thêm vào nhánh nào, dựng thêm, hay bỏ? Không tự thêm.
- **Lần chạy đầu trên Nạp / Rút (2026-11-13):** 0 lỗi · 4 cảnh báo (nhánh dừng ở màn chưa có End) · 71 câu hỏi độ phủ (29 state catalog chưa vào flow, 4 mục Figma chưa dựng, phần còn lại từ PRD).
