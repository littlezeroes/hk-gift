# VinClub — quy trình đánh giá bảo toàn IA, visual và motion

Ngày: 05/11/2026. Thay thế kết luận của báo cáo `vinclub-home-refined.md` sau phản hồi của người dùng.

## Sửa sai về cách đánh giá

Bản `/vinclub-home/refined` đã đổi IA, dùng visual khác và bỏ các tương tác chuyển động đặc trưng. Build xanh, axe không báo lỗi và luồng mới chạy được không chứng minh bản đó đáp ứng mục tiêu. Bản này được giữ như phương án lệch yêu cầu để đối chiếu, không còn được xem là hướng cải tiến đã đạt.

Ràng buộc mới: **không thay IA**. Không thay các nhóm nội dung, thứ tự logic, nhãn điều hướng, đích đến, nội dung theo trạng thái người dùng và quan hệ Home–ví–hạng–Mua sắm–VinCare. Có thể thử hình học bố cục, chất liệu và asset trang trí trong khung thử nghiệm; phải ghi rõ tác động và không được làm mất motion gốc.

Nguồn chạy thật: repo `/Users/huykieu/Documents/vinclub-prototype`, port 3300. URL baseline `/vinclub-home?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member`. Gallery `/vinclub-home/explore`.

## 1. Khóa baseline trước khi phê bình

Mỗi buổi review phải ghi: URL đủ query, viewport, trạng thái storage, motion preference, trạng thái tải xong và thời điểm chụp. Phân biệt dữ liệu cấu hình persona với nội dung thực đang render: hiện tại source cấu hình nói đến nhiều khối nhưng nhánh `StackHome` đang render thẻ hạng và rail trải nghiệm. Không dùng cấu hình dự định để khẳng định khối đó có mặt trên màn.

Ghi riêng:
- **IA:** điều hướng Trang chủ / Tiện ích / Mua sắm / VinCare + Quét QR; hồ sơ và thông báo; tài sản; vào hạng từ thẻ; global search; rail các trải nghiệm và các đích có sẵn.
- **Visual:** nền shader đỏ rượu, card đen anodized và chip, biểu tượng hạng bạc, layer paper trắng, ảnh trải nghiệm có overlay chữ, footer đối tác và giá, thanh điều hướng kính; icon từ hệ source gốc. Mỗi phần cần ảnh và computed CSS cuối cùng.
- **Motion:** trigger, trạng thái đầu/cuối, vật thể chuyển động, đường đi, timing/easing, khả năng ngắt/đảo chiều, focus sau khi đóng và reduced-motion. Không coi screenshot tĩnh là bằng chứng motion.

## 2. Inventory motion từ source và runtime

| Hệ | Bằng chứng | Phải giữ | Phạm vi kiểm chứng hiện tại |
|---|---|---|---|
| Splash → Home | `page.tsx`: GlassLaunchPreview, revealHome; `vinclub-home.css`: vk-enter-* | Liên kết màn chào với việc lộ Home; entry không replay ngoài ý muốn | Source inspection; video có cold start, chưa đo đầy đủ timing splash |
| Shader | `vinpay-header-backdrop.tsx`: MeshGradient, media preference | Nền nhận diện và reduced-motion | Canvas còn hiện diện trong các lượt motion đại diện; chưa đo FPS/GPU trên thiết bị thật |
| Thẻ hạng | `december/home-content-tabs.tsx`: TierCard; `december/tier-detail.tsx` | Thẻ bay/lật vào trang chi tiết, trở lại vị trí gốc | Mở/đóng được; runtime WAAPI thẻ có duration 920ms trong 3 mẫu normal-motion |
| Global search | `siri-search.tsx`, `siri-search.css` | idle → open → thinking → answer; morph, streaming và đóng | Video và ảnh ở search/answer; runtime thu ss-rise, ss-expand-light, ss-field-in |
| Thanh điều hướng | `page.tsx`; `vinclub-home.css` | Nhãn, đích đến, highlight spring, haptic native | Tất cả 100 mẫu giữ computed transition 0.5s/0.2s; reduced-motion mẫu cho 0s. Haptic chưa kiểm thử thiết bị thật |
| Pull-to-refresh | `page.tsx`: THRESHOLD=64, transform sheet và spinner | Giữ thao tác kéo và phản hồi | Source được tái sử dụng, không override; chưa kiểm thử đầy đủ gesture vật lý |
| Giữ trạng thái khi đổi tab | `page.tsx`: data-keep-home và iframe warmed | Home không remount/replay tùy tiện, ví không reload không cần thiết | Tái sử dụng nguyên code; chưa khẳng định toàn bộ luồng ví qua kiểm thử |

Timing khai báo và timing thực có thể khác: source search có nhiều override. Dữ liệu runtime trong `public/vinclub-exploration/previews/report.json` ghi `--ss-dur=.56s`; không lấy dòng CSS đầu tiên 420ms làm kết luận.

## 3. Khám phá 100 phương án mà không đánh tráo số lượng

Ma trận **10 bố cục hình học × 10 visual/chất liệu = 100 tổ hợp**, trong đó L01-V01 là baseline. Không gọi đây là 100 IA hoặc 100 ý tưởng UX độc lập.

Bố cục: gốc, thẻ rộng, thẻ tập trung, header gọn, header thoáng, poster rộng, poster chọn nhanh, poster ngang, nhịp thoáng, nhịp gọn. Thứ tự và kiểu rail vẫn giữ; không chuyển rail thành list hay thay hệ điều hướng.

Visual: gốc, carbon mờ, platinum trầm, viền champagne, piano đen, oxblood, kính khói, titanium 3D, sculpture platinum 3D, sculpture phản quang. Giữ nền shader gốc và màu chữ gốc. V08–V10 sử dụng **2 ảnh render vật liệu 3D tạo bằng Imagegen**; các visual còn lại là CSS/gốc. Đây không phải 100 ảnh AI khác nhau, cũng không phải mesh 3D tương tác thời gian thực. Biểu tượng hạng, chip, icon và ảnh sự kiện gốc không bị thay.

Mỗi tổ hợp có ID, giả thuyết, CSS thử nghiệm, thumbnail render thật và live preview. Gallery chạy iframe của route gốc, chỉ chèn stylesheet vào tài liệu preview; không sửa JSX/DOM hoặc code motion của sản phẩm gốc. Chỉ hai iframe live tồn tại; 100 thumbnail là ảnh tĩnh để tránh chạy 100 shader.

## 4. Gate trước khi chấm đẹp

Các gate này độc lập; không được cộng điểm đẹp để bù lỗi IA hoặc lỗi thao tác:

1. **Bảo toàn IA:** so fingerprint nhãn/aria-current của navigation, nhãn section, ID/nội dung/ảnh sự kiện, chủ thẻ, nhãn vào hạng và search. Source/đích dùng cùng code gốc. Nếu khác ngoài phạm vi đã giao: loại, không polish tiếp.
2. **Bảo toàn nhận diện:** kiểm tra nền, card/chip/emblem, hệ icon, ảnh, chất liệu và thứ tự thị giác. Kiểm tra trên ảnh thực; không chỉ so tên token. Candidate có chủ ý khác chất liệu phải nêu rõ điều giữ và điều đổi.
3. **Bảo toàn motion:** không thêm rule animation/transition/transform để vô hiệu motion gốc. So video mở–đóng, trạng thái trung gian, timing và reduced-motion. Đường bay phải dùng hình học mới và không nhảy tại điểm hạ cánh.
4. **Đọc và thao tác:** kiểm tra chữ/giá/CTA chồng nhau, crop ảnh, tương phản trên ảnh và material, vùng chạm, focus, keyboard, scroll và trạng thái rỗng/lỗi của flow liên quan. Không chỉ kiểm tràn ngang.
5. **Chất lượng thị giác:** phân cấp, tỷ lệ, nhịp, alignment theo cấp nội dung, vật liệu, khoảng thở, consistency giữa thẻ và toàn màn. Ghi nhận xét có bằng chứng; không tự tạo điểm “95/100”.
6. **Usability thực:** cùng tác vụ, dữ liệu, viewport; thứ tự baseline/candidate luân phiên. Thử hiểu hạng, tìm tài sản, tìm trải nghiệm, mở search, trở lại và đổi tab. Chưa có user test thì chỉ được gọi là giả thuyết tốt hơn.

## 5. Những gì gate đã phát hiện

- Đã render đủ 100 thumbnail ở 390×844, motion preference `no-preference`.
- 100/100 giữ fingerprint IA trong phạm vi phép đo; không có tràn ngang vùng chính và không có runtime error trong lượt render.
- 100/100 giữ computed transition của thanh điều hướng và biến duration của search. Đây là bằng chứng giới hạn, không thay video hay test toàn bộ luồng.
- Đã quay video normal-motion cho L01-V01, L04-V09 và L08-V08; thêm L04-V09 ở reduced-motion. Thẻ hạng mở/đóng và search đi tới answer được thực thi.
- Phép đo **chữ footer tiến vào vùng giá/action** phát hiện vấn đề ở toàn bộ 10 tổ hợp L07. Gallery đánh dấu để review. Không sửa nhãn, giấu giá hoặc bỏ thẻ chỉ để biến kết quả thành xanh. Đây là một giả thuyết bố cục bị phản chứng.
- Gallery kiểm thử đủ 100 mục, lọc 10→1, lưu shortlist sau reload, đổi stylesheet live và không tràn ngang ở 390/1500px.
- `tsc --noEmit` vẫn có lỗi ngoài phạm vi đã có trong repo; không có lỗi tham chiếu route explore ở lượt kiểm tra. Production build cuối cùng đã chạy thành công.

Chưa có bằng chứng đủ để nói 90 tổ hợp còn lại đạt visual. Các gate ảnh, contrast, crop, cảm giác chuyển cảnh và usability vẫn cần review sâu. Hướng sculpture có thể cạnh tranh ánh sáng với chip; phải xem video và crop tại các kích thước khác nhau trước khi chọn.

## 6. Vòng lặp quyết định

**Baseline → inventory → giả thuyết → một thay đổi có kiểm soát → render + video → gate bảo toàn → critique → shortlist → thử tác vụ → sửa → kiểm lại.**

Mỗi issue phải ghi: ID và trạng thái; source/ảnh/video; quan sát hay giả thuyết; ảnh hưởng lên tác vụ; thay đổi đề nghị; thứ không được đổi; đánh đổi; phép thử; kết quả sau sửa. Mỗi thay đổi tạo version mới và đối chiếu cùng điều kiện. Không dùng preference hoặc build xanh làm bằng chứng conversion.

Giảm dần 100 → khoảng 10 để review sâu → khoảng 3 để thử tác vụ → 1 hướng được chọn, có thể không chọn phương án nào nếu không hơn baseline. Số lượng ở các vòng sau là giới hạn khối lượng review, không phải cam kết có sẵn người thắng.

Nhóm nên bắt đầu xem, chưa phải shortlist đã quyết: L01-V01 (mốc gốc), L04-V01 (thử tiết kiệm khoảng trống mà giữ vật liệu), L06-V04 (poster rộng/ánh rim), L08-V08 (poster gọn/material yên), L04-V09 (sculpture, cần kiểm tra cạnh tranh với chip). L07 cần xử lý va chạm footer trước khi cân nhắc tiếp.

## 7. Dùng công cụ và tìm bằng chứng

- Gallery: `/vinclub-home/explore`; deep link ví dụ `?concept=L04-V09`.
- Config: `public/vinclub-exploration/catalog.json`; generator `scripts/vinclub-exploration/catalog.cjs`.
- Render + IA measurements: `scripts/vinclub-exploration/render.cjs`; output `public/vinclub-exploration/previews/`.
- Video + runtime animations: `scripts/vinclub-exploration/motion.cjs`; output `public/vinclub-exploration/motion/`.
- Gate gallery và invariants: `scripts/vinclub-exploration/check.cjs`.
- Các script dùng `VINCLUB_BASE_URL` và tùy chọn `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` nếu Chromium trong máy thuộc phiên bản Playwright khác.
- Thumbnail không được khóa cùng phase shader nên không dùng để kết luận pixel diff. Khi shortlist, cần ghi các mốc thời gian tương ứng hoặc cố định phase cho phép so tĩnh riêng; vẫn kiểm tra normal-motion riêng.

Quy trình này giữ phần có giá trị của thiết kế hiện tại, cho phép khám phá và để phép thử loại giả thuyết. Nó không gọi việc render đủ 100 tổ hợp là đã hoàn tất đánh giá 100 thiết kế.
