# Gate thông tin PRD · Mua sắm · Chi tiết sự kiện (11 state) · 2026-11-12

Nguồn kiểm: render thật `http://localhost:4518` (workspace `Mua-Sắm-Codex`), Playwright 393×852, domcontentloaded + 3,5 s, cuộn hết màn. Ảnh: `/private/tmp/claude-501/gate/*.png`.
PRD: `prd-mkp/docs/prd-mkp/text/PRD-MKP-02.txt`, `PRD-MKP-00.txt` §4.2, §4.5; PRD-MKP-06 EP_AEVT.US03. PO: `khue/mua-sam-review` (`detail.tsx`, `shows.ts`, `events.tsx`).

Nội dung nền PO dùng chung (không tính thừa): ảnh, badge "HOT · presale hội viên", "Trong T12/2026", "Đang mở bán · bản demo", "8Wonder Ocean City · Vinhomes Ocean Park 3 · Hà Nội", "Quy mô lớn", khối "Khu vực còn vé" (VVIP…CAT, giá), "Sơ đồ chỗ và giá minh họa · … · tối đa 2 vé/tài khoản.", "Line-up công bố sau…", Vietjet "28/11/2026", "Chưa cập nhật", "Số vé, giá và chi tiết sẽ cập nhật khi ban tổ chức công bố." (EP_EDIS.US02 AC05), "Giá chưa cập nhật" (AC05), "Thêm vào lịch" (EP_ERMD.US01 AC06), nút tim "Lưu" (ERMD AC05), "Quay lại".

Tên hạng: PRD dùng **Member / Gold / Platinum / Diamond** (PRD-MKP-00 dòng 115, EP_EQUE.US02 AC03). Không có "Bạch Kim" trong PRD → "Platinum" đúng tên PRD.

---

## 1. detail-soldout · `show:8wonder:soldout` · EP_EDIS.US02 AC04
| Phần tử | Nguồn |
|---|---|
| 5 hạng vé đều "Hết vé" | AC04 |
| CTA "Hết vé" (khóa) | AC04 [Giả định] |
| Eyebrow "ĐANG MỞ BÁN", Mở bán "Đang mở bán · bản demo" | PO:detail.tsx |

| AC yêu cầu | Thể hiện |
|---|---|
| Mọi hạng Hết vé → CTA "Hết vé" khóa | Có, `disabled` |

**PASS**

## 2. detail-paused · `show:8wonder:paused` · EP_EDIS.US02 AC02, EP_EDIS.US01 AC07
| Phần tử | Nguồn |
|---|---|
| Badge + eyebrow + dòng Mở bán "Tạm dừng bán" | EDIS.US02 AC02, PRD-00 §4.2 |
| CTA "Chọn khu vực" khóa | AC02 "nút mua bị khóa" |
| Khối khu vực Còn vé/Sắp hết | AC03 (§4.2: tạm dừng vẫn hiển thị) |

| AC | Thể hiện |
|---|---|
| Nhãn "Tạm dừng bán", nút mua khóa | Có |

**PASS**

## 3. detail-no-schedule · `show:vietjet:no-schedule` · EP_EDIS.US02 AC02
| Phần tử | Nguồn |
|---|---|
| Badge/eyebrow/Mở bán "Chưa có lịch mở bán" | AC02, US01 AC07 |
| Không CTA mua; chỉ "Thêm vào lịch" | AC02; ERMD AC06 (ngày cụ thể, chưa diễn ra) |

**PASS**

## 4. detail-sale-time-pending · `show:vietjet:sale-time-pending` · EP_EQUE.US02 AC01
| Phần tử | Nguồn |
|---|---|
| "SẮP MỞ BÁN" không kèm thời điểm | EDIS.US01 AC07 (không hiện thời điểm đã qua) |
| Mở bán "Thời điểm mở bán sẽ được cập nhật." | EDIS.US01 AC07 (câu chữ [TBU - Design]) · ghi chú `copy: chưa có trong PRD` |
| CTA "Nhắc tôi khi mở bán" + "Thêm vào lịch" | EDIS.US02 AC02, ERMD AC06 |

**PASS** (câu chữ → Cần user quyết)

## 5. detail-cancelled · `show:8wonder:cancelled` · EP_EDIS.US02 AC02, EP_ETIX.US02 AC04
| Phần tử | Nguồn |
|---|---|
| Badge đỏ "Đã hủy", eyebrow "ĐÃ HỦY", Mở bán "Đã hủy" | AC02 "nêu rõ sự kiện đã hủy" |
| Không CTA mua | AC02 |
| Khối "Khu vực còn vé" với VVIP **Sắp hết**, VIP/PREMIUM/GA/CAT **Còn vé** + giá | — mâu thuẫn |

| AC | Thể hiện |
|---|---|
| Không CTA mua, nêu rõ đã hủy | Có |
| §4.2/5.3: sự kiện hủy → mọi vé Hết hiệu lực | **SAI TRẠNG THÁI**: màn vẫn báo "Còn vé"/"Sắp hết" cho sự kiện đã hủy, ngược với thông điệp hủy. Đúng: ẩn khối khu vực (hoặc không hiện tình trạng vé) khi Đã hủy. |

**FAIL (1 sai trạng thái)**

## 6. detail-resume-hold · `show:8wonder:resume-hold` · EP_ESEL.US03 AC09
| Phần tử | Nguồn |
|---|---|
| CTA "Tiếp tục thanh toán · 07:57" | EDIS.US02 AC02, ESEL.US03 AC09 (mẫu "· mm:ss") |
| Đồng hồ bắt đầu 08:00 | ESEL.US03 AC03 / PRD-06 EP_AEVT.US03 AC03 "giá trị prototype, cần chốt: 8 phút" → có nguồn |
| Chạm → màn "Giỏ hàng" | AC09 |

**PASS**. Ghi kèm (ngoài 11 state): màn Giỏ hàng đích chỉ có tên, Diễn ra, Địa điểm, đồng hồ; thiếu dòng vé (số lượng, khu, chỗ) theo EP_EPAY.US01 AC01.

## 7. detail-tier-locked · `show:8wonder:tier-locked` · EP_EQUE.US02 AC06
| Phần tử | Nguồn |
|---|---|
| "Hạng tối thiểu của đợt: Platinum." | Tên tham số: AC06; tên hạng đúng PRD. **Giá trị Platinum không có nguồn cho tham số này** (PRD chỉ cho Platinum là ví dụ của "Hạng tối thiểu được chọn lại ngay" và nhóm vào ngay ở AC04). Có ghi chú `copy: chưa có trong PRD`. |
| CTA "Nhắc tôi khi mở bán", không có "Chọn khu vực"/"Vào phòng chờ" | AC06 "không vào được phòng chờ… được mời bật nhắc" |

| AC | Thể hiện |
|---|---|
| Thấy điều kiện | Có |
| Không vào phòng chờ | Có (không có CTA vào) |
| Mời bật nhắc | Có |
| EQUE.US02 AC01: chi tiết sự kiện liệt kê từng đợt (tên, nhãn thời điểm, trạng thái) | **THIẾU**: câu nói "của đợt" nhưng màn không nêu đợt nào (không có dòng đợt dưới "Mở bán"); khách không biết đợt nào bị khóa, đợt nào mình được vào. Đúng: hiện dòng đợt (vd. "Đợt 1 · Presale Platinum · <thời điểm> · Đang mở") và điều kiện gắn với đợt đó. |

**FAIL (1 thiếu)**

## 8. detail-zones-error · `show:8wonder:zones-error` · EP_EDIS.US02 AC07
| Phần tử | Nguồn |
|---|---|
| Trong khối "Khu vực còn vé": "Chưa tải được khu vực" + "Thử lại" | AC07 · `copy: chưa có trong PRD` |
| Phần còn lại (thông tin, Về sự kiện, CTA) giữ nguyên | AC07 "không làm trống phần còn lại", §4.5 |

**PASS**

## 9. detail-error · `show:8wonder:error` · EP_EDIS.US02 AC07
| Phần tử | Nguồn |
|---|---|
| "Chưa tải được sự kiện" + "Thử lại" | AC07 ("Thử lại" nguyên văn) · câu tiêu đề `copy: chưa có trong PRD` |
| Header: back + tim "Lưu" | PO (nền) |

**PASS (thông tin)**. Lỗi hiển thị kèm (không thuộc gate thông tin): phần dưới màn có dải tối (~y 758→852) thay vì nền trắng; nội dung trống phía dưới. Nút tim "Lưu" khi sự kiện chưa tải được: cân nhắc ẩn.

## 10. detail-remind-error · `show:vietjet:remind-error` · EP_ERMD.US01 AC02
| Phần tử | Nguồn |
|---|---|
| Toast lỗi "Chưa bật được nhắc." | AC02 "App báo lỗi" · `copy: chưa có trong PRD` |
| Nút trở lại "Nhắc tôi khi mở bán" (không thành "Đã bật nhắc") | AC02 "nút trở về trạng thái cũ" |
| Eyebrow "SẮP MỞ BÁN · 28/11/2026", Mở bán "28/11/2026" | PO:shows.ts |

**PASS**. Ghi kèm: toast nằm giữa màn đè lên khối thông tin; nút đóng toast aria-label tiếng Anh "Dismiss" (component dùng chung ToastBar).

## 11. detail-calendar-denied · `show:vietjet:calendar-denied` · EP_ERMD.US01 Corner Cases
| Phần tử | Nguồn |
|---|---|
| Toast "Chưa thêm được vào lịch." | Corner case "App báo chưa thêm được" (khớp ý, gần nguyên văn) · `copy: chưa có trong PRD` |
| Nút giữ "Thêm vào lịch" (không thành "Đã tải lịch") | Đúng |

**PASS**

---

## Cần user quyết
1. Câu chữ tự đặt (có ghi chú `copy: chưa có trong PRD`): "Thời điểm mở bán sẽ được cập nhật." · "Chưa tải được sự kiện" · "Chưa tải được khu vực" · "Chưa bật được nhắc." · "Chưa thêm được vào lịch." · "Hạng tối thiểu của đợt: Platinum.".
2. Giá trị "Platinum" cho Hạng tối thiểu của đợt: PRD không cho giá trị (tham số VinClub cấu hình, PRD-06 Q5). Cần chốt giá trị demo.
3. Tên hạng: PRD dùng tiếng Anh (Gold, Platinum…), nhưng phần host app hiển thị "Hạng Vàng". Khách hạng "Vàng" đọc "Platinum" khó so sánh; cần chốt một bộ tên.
4. Badge "HOT · presale hội viên" vẫn hiện trên sự kiện Đã hủy / Hết vé: giữ hay ẩn.

GATE THÔNG TIN: FAIL (2 mục: thừa 0 · thiếu 1 · lệch chữ 0 · sai trạng thái 1)
