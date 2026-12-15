# VinClub — nguyên lý gốc, 100 UI và vòng lặp chấm điểm

Ngày 05/11/2026. Gallery mới: `/vinclub-home/ui-100`. Không dùng bộ 10×10 chỉnh texture trước đó để đại diện cho yêu cầu này.

## Nguyên lý gốc

**Giữ nguyên việc người dùng cần làm; tăng bản sắc, độ rõ và chất lượng cảm nhận của cách thể hiện.**

“WOW” có ý nghĩa khi người dùng nhận ra một ý tưởng thị giác có chủ đích, muốn chạm vào nội dung và thấy phản hồi thuyết phục. Số lượng hiệu ứng, độ bóng, số ảnh 3D hay mức lạ không tự chứng minh chất lượng.

Premium đến từ lựa chọn và sự kiểm soát: tỷ lệ, chữ, khoảng thở, ánh sáng/vật liệu, ảnh và phản hồi cùng phục vụ một ý tưởng. Nếu phải hy sinh khả năng đọc, nội dung hoặc luồng để có vẻ premium thì phương án chưa đạt.

## Hai tầng đánh giá

### Gate bắt buộc — không cộng điểm bù

1. IA: cùng nhóm nội dung, nhãn, thực thể, đích đến và luồng. Không thêm một danh mục hoặc tab để dễ thiết kế hơn.
2. Tính toàn vẹn: tài sản/hạng/đối tác/giá/điều kiện không bị bỏ, đổi nghĩa hoặc che. Còn trong DOM nhưng bị sheet che vẫn là lỗi.
3. Hành vi: các luồng đã hoạt động phải tiếp tục hoạt động; không thay một flow thật bằng sheet thông báo mới.
4. Motion: giữ thẻ bay/lật, shader, search morph, highlight điều hướng và reduced-motion. Phần bổ sung không tranh gesture hoặc làm thẻ nhảy khi bắt đầu chuyến bay.
5. Khả năng sử dụng: không lỗi chặn đọc, click, focus hoặc scroll. Các điểm chưa kiểm phải ghi “chưa kiểm”, không tự coi là pass.

Một gate thất bại → sửa hoặc loại. Tổng điểm 95 vẫn không đủ để bỏ qua gate. Quyết định “qua gate” trong công cụ review là ghi nhận của người đánh giá, không phải chứng nhận WCAG tự động.

### Điểm 100 — đánh giá có bằng chứng, không phải phép đo khách quan của cái đẹp

Mỗi tiêu chí từ 0–5. Điểm tổng = Σ(điểm / 5 × trọng số).

| Tiêu chí | Trọng số | Câu hỏi gốc | Căn cứ để chấm cao |
|---|---:|---|---|
| Bản sắc / WOW | 25 | Có một ý tưởng rõ, đáng nhớ và vẫn là VinClub? | Nhận diện ổn định, điểm nhấn có chủ đích, visual không giống template bất kỳ; reference được chuyển thể hợp ngữ cảnh |
| Visual craft | 25 | Mọi chi tiết có cùng độ hoàn thiện? | Typography, baseline, spacing, crop, shape, material, light và state thống nhất trên render thật |
| Phân cấp | 20 | Mắt đi đúng và khách hiểu đúng? | Hạng/tài sản/search/trải nghiệm phân biệt được; thông tin quyết định đọc được, không phải đoán |
| Motion | 15 | Chuyển động có giải thích và tạo cảm giác vật lý? | Đầu–giữa–cuối liên tục, spring hợp lý, không nhảy khi đảo chiều, không tranh scroll, reduced-motion hoạt động |
| Usability / accessibility | 15 | Tác vụ hoàn thành rõ ràng và ổn định? | Tương phản, target, keyboard, focus, trạng thái, tìm lại và hoàn tất được kiểm tra; user test dùng để xác nhận hiểu/hoàn thành |

Mốc chung:
- 0: có lỗi trực tiếp hoặc mâu thuẫn mục đích.
- 1: yếu, khó hiểu hoặc rời rạc.
- 2: dùng được nhưng còn nhiều đánh đổi chưa giải quyết.
- 3: tốt, có cơ sở, còn điểm phải cải thiện.
- 4: rất tốt, nhất quán và đã xem/kiểm ở các state liên quan.
- 5: xuất sắc có bằng chứng; không chấm vì “cảm thấy bóng hơn”.

Ghi rõ đánh giá do AI, designer hay người dùng. Điểm chuyên gia là ý kiến có lý do; không biến nó thành số liệu user research. Thiếu bằng chứng → để trống hoặc ghi giới hạn, không tự cho điểm tối đa.

Điều kiện vào vòng review sâu: **gate đã qua + tổng ≥85 + mọi tiêu chí ≥3**. Đây là quy tắc vận hành, không phải chuẩn quốc tế hay bằng chứng “world-class”. Khi có kết quả trái với cảm nhận, điều chỉnh nhận xét và tiêu chí; không sửa điểm để giữ một phương án yêu thích.

## 100 option khác UI hiện tại như thế nào

**20 composition × 5 art direction = 100 UI**, không phải 100 IA.

Composition thay đổi tỷ lệ hero, diện tích khám phá, tỉ lệ ảnh, vị trí headline/caption, footer nổi hoặc footer đứng, mức độ peek và nhịp rail. Ví dụ: panorama lounge, portrait gallery, editorial masthead, cover story, double feature, jewel membership, concierge compact, print caption, partner signature, grand billboard, framed photograph, typography first, triptych discovery, cinema strip, tall escape, gallery plaque, immersive window, pocket collection, monument card và floating invitation.

Art direction: Wine/Titanium; Champagne/Paper; Obsidian/Platinum; Pearl/Claret; Crystal/Graphite. Cùng ảnh, nội dung và dữ liệu để không đánh tráo việc đổi dữ liệu thành “UI tốt hơn”. Các lớp theme giữ dấu VinClub qua màu thương hiệu, asset hạng và điều hướng.

Gate khác biệt: mỗi option phải có tối thiểu hai thay đổi hình học đáng kể ở hero/poster so baseline trong phép đo 390px, ngoài khác biệt vật liệu/màu. Đây chỉ xác nhận có thay đổi thật, không xác nhận thay đổi đó tốt.

## NativeCook được dùng thật ở đâu

Tham chiếu: https://nativecook.dev/blocks/holo-cash-card/ và mã public:
https://github.com/Native-Cook/native-cook/tree/main/react-native/src/blocks/cards/holo-cash-card

Host là Next.js/web, nên chuyển thể cơ chế tương tác, không cài Skia/Reanimated của React Native vào dự án web.

`app/(vinclub)/vinclub-home/premium/page.tsx` tái sử dụng nguyên page gốc và thêm:
- perspective 700px; foil/ánh sáng bám vị trí con trỏ;
- spring theo mô hình stiffness 320, damping ratio .9 khi theo tay; 170/.32 khi thả, substep 240Hz để tích phân ổn định;
- biên độ nghiêng nhỏ hơn demo để giữ khả năng đọc và tương thích shared-element flight;
- reset pose trước khi click/drag gốc đo hình học; không xoay wrapper chuyến bay;
- không autoplay số dư, không tự tích tiền/điểm, không thêm tiếng hoặc chức năng tài chính giả;
- coarse/touch không tranh gesture lật thẻ; reduced-motion và tab ẩn dừng motion bổ sung.

`premium.css` hoàn thiện viền vật liệu, lớp paper, contrast ảnh, typography và footer; giữ asset và icon gốc. Candidate gallery chạy page này trong iframe, baseline vẫn chạy route gốc. Stylesheet từng option được áp riêng trong preview.

## Vòng lặp đã thực hiện

1. Đọc demo và hướng dẫn NativeCook, lấy mã motion public. Chọn cơ chế foil/spring phù hợp thay vì sao chép UI fintech khác thương hiệu.
2. Dựng lớp premium trên nguyên source. Render đối chiếu phát hiện nền nút giá quá nặng và highlight chưa bám đủ theo con trỏ. Sửa band ánh sáng, giữ vùng chạm 44px với nền nút nhỏ hơn.
3. Tạo 100 UI và render. Contact sheet phát hiện paper che hạng/chủ thẻ ở các hero thấp, và lớp footer nổi bị ảnh che. Sửa overlap và thứ tự paint; không xóa nội dung để làm ảnh trông sạch hơn.
4. Kiểm tra computed styles phát hiện selector theme nhóm chưa được scope đủ; sửa scope để paper tối thật sự được render đúng. Render lại cả bộ.
5. Thêm phép đo hit-testing nội dung thẻ hạng để bắt lỗi che mà fingerprint DOM không thể bắt. Kiểm tra luồng motion trên các mẫu khác composition/theme và reduced-motion.

Không coi bước render đủ 100 là đã đánh giá đủ 100 thiết kế. Các phép kiểm kỹ thuật phục vụ loại lỗi; review thị giác và thử tác vụ vẫn cần thiết để xếp hạng.

## Dùng điểm để lặp

Mỗi candidate lưu riêng: điểm 5 tiêu chí; gate; ghi chú bằng chứng/đánh đổi; lịch sử từng vòng. Công cụ không tự gán điểm ban đầu. Có sắp xếp theo điểm, shortlist và deep link.

Một vòng review:
1. Xem baseline và option ở cùng trạng thái, viewport, dữ liệu.
2. Chạy gate; ghi lỗi với ảnh/video hoặc trạng thái cụ thể.
3. Chấm tiêu chí với căn cứ; không chỉ viết “chưa premium”.
4. Chọn lỗi có tác động cao nhất; đề nghị một thay đổi có kiểm soát và nêu phần không được đổi.
5. Sửa, render lại và chạy lại flow liên quan ở normal/reduced-motion.
6. Ghi vòng đánh giá mới; so điểm từng tiêu chí và đánh đổi, không chỉ nhìn tổng.

Lọc 100 → khoảng 10 để review sâu → khoảng 3 để thử tác vụ → 1 hướng được chọn. Không bắt buộc phải có người thắng nếu không vượt baseline. Điểm ngang nhau phải được phân giải bằng mục tiêu tác vụ/nhận diện, không thêm hiệu ứng ngẫu nhiên.

## Chạy lại

Trong repo `vinclub-prototype` với server port 3300:

```sh
node scripts/vinclub-ui-100/catalog.cjs
node scripts/vinclub-ui-100/render.cjs
node scripts/vinclub-ui-100/visibility.cjs
node scripts/vinclub-ui-100/motion.cjs
node scripts/vinclub-ui-100/check.cjs
```

Có thể đặt `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` khi browser cache thuộc phiên bản khác. Output `public/vinclub-ui-100/`: catalog, 100 ảnh, report geometry/IA/visibility, video và runtime motion. Ảnh contact sheet trong `/Users/huykieu/Documents/vsp-ui/output/vinclub-premium-loop/`.

Giới hạn: kiểm tra browser không thay kiểm thử thiết bị thật; chưa có UT, conversion, FPS/GPU thực hoặc chứng nhận accessibility đầy đủ. Màu shader không khóa cùng phase trong mọi thumbnail, nên không dùng ảnh này để khẳng định pixel diff. Bản gốc không bị thay thế.

## Kết quả kiểm chứng của bản giao

- 100/100 option có ít nhất hai khác biệt hình học đủ ngưỡng so baseline trong phép đo hero/poster; fingerprint IA được giữ; không phát hiện tràn ngang ở vùng chính.
- Hit-test tên hạng, chủ thẻ và biểu tượng hạng: 100/100 không bị lớp khác che tại vị trí lấy mẫu.
- Không phát hiện footer text lấn vùng action trong phép đo hiện tại; đây không phải kiểm tra đầy đủ mọi chuỗi dài.
- Thực thi mở/đóng thẻ hạng và search tới answer ở C04-A05, C08-A03, C13-A02; thêm C04-A05 reduced-motion. Video và timing runtime được lưu.
- Kiểm thử công thức chấm, gate không được bù bằng điểm, ghi vòng review, lưu sau reload, reset điểm khi chuyển candidate, filter 100→5→1, stylesheet live và layout gallery 390/1500px.
- Production build đã thành công. `tsc --noEmit` còn lỗi ngoài phạm vi trong repo; lượt kiểm tra không báo lỗi tham chiếu các route mới.
- Điểm 80/90 trong harness chỉ là fixture kiểm tra phép tính; không được seed vào dữ liệu review của người dùng hoặc coi là điểm thiết kế thật.
