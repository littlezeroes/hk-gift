# Principle rút từ app (bản nháp để duyệt)

Ngày 2026-11-13. Rút từ 62 màn đã chốt: Home (13), Tiện ích + ví (8), Nạp/Rút (9), Chuyển tiền (13), Scan QR / Mã (8), Xác thực + Kết quả (11). Không gồm Mua sắm, VinCare, VAS, Bảo hiểm, Vay, Sinh lời.
Cách làm: đặt các màn cạnh nhau → gạch chân cái lặp lại → hỏi "vì sao" → đối chiếu lý thuyết (NN/g 10 heuristics, cognitive load, Gestalt, Hick, Fitts, peak-end, Doherty) → viết thành câu kiểm được (có/không). Mã trong ngoặc là case id trên Design Engine.

---

## 5 tầng — tầng nào được đổi khi sang công ty khác

| Tầng | Là gì | Sang công ty khác |
|---|---|---|
| 0. Triết lý | Linh hồn sản phẩm, một câu | **Viết lại** cho mỗi công ty |
| 1. Con người | Cách não người tiếp nhận — đúng ở mọi sản phẩm | **Giữ nguyên** |
| 2. Lĩnh vực | Luật riêng của tài chính / thanh toán | **Giữ** nếu cùng lĩnh vực, **đổi** nếu khác |
| 3. Ngôn ngữ thị giác | Cách sản phẩm trông và nói | **Đổi** theo thương hiệu |
| 4. Hệ thống | Token, component, lề, bo góc | **Đổi** theo DLS của công ty |

Tầng thấp phục vụ tầng cao. Khi hai luật đụng nhau: **tầng 1 thắng tầng 2 thắng tầng 3 thắng tầng 4**. Triết lý (tầng 0) dùng để quyết khi chưa có luật nào phủ.

---

## Tầng 0 · Triết lý

**"Yên tâm khi đưa tiền ra, sang trọng trong sự tĩnh lặng."**

Thấy ở: vật liệu thật (thẻ vàng/bạc/kim cương H-default, C-tier*), két sắt và tờ hoá đơn 3D (T-utilities), nhiều khoảng trắng, một nút đen, không màu thừa. Mọi màn tiền đều cho thấy đủ thông tin trước khi bấm và luôn có lối ra.

Câu hỏi dùng khi gặp màn mới: *"Màn này có làm người dùng yên tâm hơn không, và có giữ được sự tĩnh không?"*

---

## Tầng 1 · Con người (giữ nguyên ở mọi công ty)

| # | Principle | Cơ sở | Thấy ở | Câu kiểm |
|---|---|---|---|---|
| H1 | **Một màn, một việc, một nút chính** | Cognitive load; Hick's law | Mọi bước Chuyển tiền tách riêng: chọn ngân hàng → số tài khoản → số tiền (CD-bank-list → CD-account-empty → CD-amount-empty-wallet) | Màn có đúng 1 nút chính không? |
| H2 | **Luôn cho thấy chuyện gì đang xảy ra** | NN/g #1 Visibility of system status; Doherty | Đếm ngược "Mã còn hiệu lực 53s" (ND-otp-empty), "Thời gian còn lại 03:00" (ND-handoff-countdown), skeleton phí (CD-amount-fee-loading), "Đang tạo mã thanh toán…" (QD-pc-loading), khung mặt đỏ → xanh (DC-auth-face-*) | Mọi chờ > 1 giây có dấu hiệu đang chạy không? |
| H3 | **Không có ngõ cụt** | NN/g #3 User control & freedom; #9 Recover from errors | "Nạp thêm" khi thiếu tiền, "Tải ảnh lên" khi quét khó (QD-scan-default), "Mở cài đặt" (QD-scan-permission), "Gửi lại mã" (ND-otp-expired), "Tạo mã mới" (QD-pc-error), "Thử lại Face ID / Hủy" (DC-biometric-retry) | Mỗi trạng thái lỗi có ≥ 1 lối ra không? |
| H4 | **Ngăn lỗi trước khi phải báo lỗi** | NN/g #5 Error prevention | Nút tắt tới khi hợp lệ, tra tên người nhận trước khi nhập tiền (CD-account-save), nút Dán, mã tự điền (ND-code-autofill), mệnh giá gợi ý (QD-rc-add-min) | Có chặn được lỗi phổ biến nhất ngay từ đầu không? |
| H5 | **Nhận ra thay vì phải nhớ** | NN/g #6 Recognition over recall | Người nhận gần đây kèm "Hôm nay · VinPay · số" (CD-hub-recent-problem), lưới logo ngân hàng, avatar chữ cái, SĐT che một phần để đối chiếu (ND-otp-empty) | Người dùng có phải nhớ thông tin từ màn trước không? |
| H6 | **Nói bằng ngôn ngữ của người dùng** | NN/g #2 Match with the real world | "Chuyển tiền đến ___" như một câu nói dở chờ chọn (CD-hub-recent-problem), phím "000", "Hôm nay / Hôm qua", "Sắp ra mắt" | Có chữ nào là ngôn ngữ hệ thống thay vì lời người không? |
| H7 | **Giải thích trước khi xin** | Trust; priming | Dialog giải thích trước hộp thoại quyền danh bạ (CD-permission-ios-system), quyền camera kèm lý do | Mọi lần xin quyền có câu "để làm gì" trước không? |
| H8 | **Gom cái liên quan, tách cái khác nhau** | Gestalt: proximity, common region | Thẻ ví xếp chồng thành một khối (T-utilities), nguồn tiền thành một hàng, nhóm cài đặt trong hồ sơ (P-open) | Nhóm thị giác có khớp nhóm ý nghĩa không? |
| H9 | **Khép lại bằng một kết thúc rõ** | Peak-end rule; closure | Màn kết quả như biên nhận: trạng thái màu, số tiền, từ ai → tới ai, mã giao dịch (DC-result-nap-tien-success) | Mỗi flow kết thúc ở màn cho biết rõ kết quả và bước tiếp không? |
| H10 | **Mức độ báo lỗi theo mức độ nặng** | NN/g #9; interruption cost | Lỗi sửa được → chữ đỏ dưới ô (ND-deposit-min, CD-account-invalid); lỗi chặn đường → dialog (QD-scan-invalid, DC-biometric-retry) | Lỗi sửa được có bị bật dialog không? (không được) |

---

## Tầng 2 · Lĩnh vực tài chính (giữ nếu cùng lĩnh vực)

| # | Principle | Vì sao | Thấy ở | Câu kiểm |
|---|---|---|---|---|
| F1 | **Ai – Bao nhiêu – Từ đâu trước khi xác nhận** | Nỗi sợ lớn nhất: chuyển nhầm | Pill người nhận trên, số tiền giữa, nguồn dưới (CD-amount-*, QD-open-*) | Trước nút xác nhận có đủ 3 thứ không? |
| F2 | **Số tiền là nhân vật chính** | Hierarchy; Von Restorff | Số tiền to nhất màn ở mọi màn nhập và kết quả | Số tiền có là chữ lớn nhất màn không? |
| F3 | **Nút nói hậu quả** | Giảm bất ngờ | "Xác nhận giao dịch • 3.001.100đ" | Khi có phí, nút có tổng tiền không? |
| F4 | **Phí không giấu** | Minh bạch = tin | "Miễn phí giao dịch" / "Bao gồm phí 1.100đ" cạnh tổng (CD-amount-*), "Phí dịch vụ: Miễn phí" (ND-handoff-countdown) | Có dòng phí ở mọi màn có tiền ra không? |
| F5 | **Ma sát tỉ lệ với rủi ro** | Proportional friction | Face ID nhẹ → Smart OTP → chụp khuôn mặt cho giao dịch lớn (DC-*) | Bước xác thực có tăng theo số tiền/rủi ro không? |
| F6 | **Mọi giao dịch dùng chung một khung** | Jakob's law áp trong app | Header đen + tấm trắng + số tiền + nguồn + nút + bàn phím ở Nạp, Chuyển, QR | Màn giao dịch mới có dùng đúng khung không? |
| F7 | **Màu trạng thái có nghĩa cố định** | Consistency of semantics | Xanh lá = thành công/tiền tốt, xanh dương = đang xử lý, đỏ = lỗi (DC-result-*) | Có chỗ nào dùng màu trạng thái để trang trí không? |
| F8 | **Bảo mật nhìn thấy được nhưng không cản** | An toàn mà không phiền | Số dư che "*******" + mắt (DC-detail-*), SĐT che, chặn chụp mã thanh toán | Thông tin nhạy cảm có che mặc định và mở được không? |

---

## Tầng 3 · Ngôn ngữ thị giác (đổi theo thương hiệu)

| # | Principle | Thấy ở |
|---|---|---|
| V1 | **Đen là không gian, trắng là chỗ làm việc.** Header đen chứa ngữ cảnh (người nhận, Nạp/Rút), tấm trắng trồi lên cho việc chính | CD-amount-*, ND-deposit-*, DC-result-* |
| V2 | **Vật liệu thật thay cho minh hoạ phẳng.** Thẻ kim loại, két sắt, hoá đơn 3D: giá trị "sờ được" | H-default, C-tier*, T-utilities |
| V3 | **Một nút chính màu đen, một màu nhấn xanh** cho tiền tốt và hành động phụ (Dán, Xem hướng dẫn, Gửi lại mã) | khắp nơi |
| V4 | **Tiêu đề là câu nói**, chữ lớn canh trái: "Chuyển tiền đến", "Nhập mã xác thực OTP" | CD-hub, ND-otp |
| V5 | **Sang bằng khoảng trống**, không bằng trang trí | Tiện ích, Kết quả |
| V6 | **Đáy nổi**: thanh điều hướng nổi + nút QR tròn đen; tab dạng viên | H-default, QD-scan-default |

## Tầng 4 · Hệ thống (đổi theo DLS)

Lề 22/24, một kiểu nút chính, bàn phím số dùng chung, thẻ nguồn tiền, dòng danh sách có avatar, ô nhập gạch chân cho mã. Đã có trong DLS và `decisions.json` (R1–R19). Không lặp lại ở đây.

---

## Chỗ principle đang lệch nhau (cần mày quyết)

1. **Động từ trên nút chính** không thống nhất: "Xác thực giao dịch" (Nạp), "Xác nhận giao dịch" (Chuyển, QR), "Tiếp tục" (thông tin người nhận), "Xác thực" (Smart OTP, mã ngân hàng). → Cần luật: động từ = việc sẽ xảy ra khi bấm.
2. **Hai kiểu tiêu đề**: tiêu đề lớn dạng câu ("Chuyển tiền đến", "Chuyển tiền · Techcombank") và tiêu đề nhỏ trên thanh ("Chọn ngân hàng", "Thông tin người nhận"). Chưa có luật khi nào dùng kiểu nào.
3. **Ba "tâm trạng" thị giác**: Home tối sang trọng, Tiện ích sáng mờ kính, Thông báo trắng trơn. Có thể đúng (Home = thương hiệu, Tiện ích = công cụ) nhưng chưa ghi thành luật → nên có luật "tâm trạng theo ngữ cảnh".
4. **Ba hình thức báo lỗi** cho cùng mức nặng: chữ đỏ dưới ô, dialog, dải hồng trong thẻ (QD-pc-error). Cần bảng: mức nặng → hình thức.
5. **Số dư dưới số tiền**: Nạp có "Số dư ví", Chuyển vừa bỏ. → Cần một câu: "số dư chỉ hiện khi nó thay đổi quyết định".
6. **Tên gọi**: "QR thanh toán" (tiêu đề) / "Thanh toán" (tab) / "Mã thanh toán" (PRD). Cùng một thứ ba tên.
7. **Sheet nguồn tiền có "Quét QR"** như một nguồn (DC-amount-source-sheet): ngược H6 (ngôn ngữ người dùng) và PRD không có nguồn này.
8. **Khoảng trắng chết giữa màn số tiền** khi không cần bàn phím: hierarchy hổng (thấy rõ ở QR có số tiền).
9. **Tầng 0 còn mỏng ở khoảnh khắc thành công**: màn kết quả chỉ là thẻ; chưa có "đỉnh" cảm xúc cho peak-end.

---

## Bước tiếp theo

1. Mày đọc và gạch: cái nào đúng ý mày, cái nào tao suy diễn sai.
2. Quyết 9 chỗ lệch ở trên → mỗi quyết định thành một luật có số.
3. Chuyển các "Câu kiểm" thành gate: phần lớn kiểm được tự động (đếm nút chính, có dòng phí, có lối ra, lỗi sửa được không bật dialog).

---

## Bổ sung sau khi so với Revolut, Cash App, Monzo, Google Pay (13/11)

Trang so sánh: https://claude.ai/artifact/LEdZVWzoTkxUpaSeHLkxPD

| # | Principle | Tầng | Câu kiểm | Học từ |
|---|---|---|---|---|
| H11 | Màn nhập tiền tối đa 4 khối (số tiền, 1 dòng phụ, nguồn dạng 1 viên, nút) | 1 | Đếm khối ≤ 4? | Revolut, Cash App |
| H12 | Nút cuối là việc người ta hay làm tiếp, không mời lặp lại việc vừa xong | 1 | Có "Nạp thêm" ngay sau khi vừa nạp không? | Revolut |
| H13 | Chỉnh tại chỗ khi chỉ có 1–2 trường, không mở sheet | 1 | Sheet có dưới 3 trường? | Monzo |
| F9 | Nói khi nào tiền tới, trước khi xác nhận | 2 | Có mốc thời gian không? | Revolut |
| F10 | Đang xử lý = bước hiện tại + mốc dự kiến | 2 | Màn chờ có bước hoặc giờ? | Revolut |
| F11 | Báo trước đường dài khi luồng bắt buộc nhiều bước | 2 | Luồng ≥ 3 bước có báo số bước? | ngược với Revolut |
| V7 | Thành công có một khoảnh khắc ngắn, rồi mới tới biên nhận | 3 | Màn thành công khác màn biên nhận? | Fresha, Google Pay |

Tùy chọn tầng 0: "Tiền giữa người với người là cuộc trò chuyện" (Revolut chat) — chưa chốt.
