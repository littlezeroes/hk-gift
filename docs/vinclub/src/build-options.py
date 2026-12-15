# Build docs/vinclub/block-options.html — 11 block Home × 10 option mỗi block (04/11/2026)
import os
OUT = os.path.join(os.path.dirname(__file__), '..', 'block-options.html')

# (số, tên block, ai thấy, [(tiêu đề option, mô tả, nhóm user)])
BLOCKS = [
 (1, "Header", "Mọi user", [
  ("Tối giản", "Avatar, số dư + VPoint, chuông. Không chào hỏi.", "Hiện tại"),
  ("Từ lần trước", "Một dòng dưới số dư: \"+45 VPoint · 1 voucher mới · điện đến hạn 15/11\". Lý do mở app thật.", "Mọi user"),
  ("Số dư ẩn mặc định", "Chạm để hiện. Dùng ở quầy, trên xe không ngại người bên cạnh.", "Mọi user"),
  ("Thứ tự theo hạng", "Vàng trở lên: VPoint trước số dư. Thành viên/Bạc: số dư trước vì chưa có điểm.", "Theo hạng"),
  ("Huy hiệu thay avatar", "Miếng kim loại hạng nhỏ cạnh tên. Thẻ hạng lớn bên dưới có thể bỏ.", "Vàng+"),
  ("Chưa đăng ký", "\"Chào Minh, đây là VinClub\" + nút Đăng ký ngay trong header. Không có ô số dư trống.", "Chưa ĐK"),
  ("Chuông phân loại", "Đỏ = sắp mất (điểm, voucher, hóa đơn). Vàng = được tặng. Xám = tin.", "Mọi user"),
  ("Hạn gần nhất", "Ngay dưới VPoint: \"1.200 hết hạn 9/11\". Mất của mình đau hơn bỏ lỡ khuyến mãi.", "Vàng+"),
  ("Hai ô tách", "VinPay | VPoint, hai ô ngang, chạm ô nào mở đúng ví đó.", "Mọi user"),
  ("Theo dịp", "Nền Tết, sự kiện; nội dung và vị trí giữ nguyên.", "Mọi user"),
 ]),
 (2, "Thẻ hạng", "Đã đăng ký", [
  ("Thẻ kim loại, tiến độ %", "Mặt thẻ đúng hạng, tên chủ thẻ, \"Lên Vàng 55%\".", "Hiện tại"),
  ("Tiến độ bằng tiền", "\"Còn 4,5 triệu chi tiêu để lên Vàng\". Đơn vị của tôi, không phải của hệ thống.", "Mọi hạng"),
  ("Tiến độ bằng hành vi", "\"Còn 8 chuyến Xanh SM\" hoặc \"6 lần đi WinMart\". Tính từ thói quen thật.", "TV · Bạc"),
  ("Thu thành một dòng", "Thành viên/Bạc: huy hiệu + \"Lên Vàng · còn 4,5tr\" trên một dòng, nhường hero cho voucher.", "TV · Bạc"),
  ("Thẻ + quyền lợi đang dùng", "Dưới thẻ: \"Chuyên viên riêng · Ưu tiên đặt phòng · Sạc miễn phí\".", "BK · KC"),
  ("Thẻ lật", "Chạm lật: mặt sau là quyền lợi hạng, không cần sang màn khác.", "Mọi hạng"),
  ("Rolodex", "Thẻ hạng, thẻ xe VinFast, thẻ cư dân cuộn ngang. Một chỗ cho mọi thẻ Vin.", "BK · KC"),
  ("Giữ hạng", "\"Giữ Vàng đến 31/3/2027 · cần thêm 2 triệu\". Nhắc mất hạng trước khi mất.", "Vàng+"),
  ("Nhịp tháng", "\"Tháng này +320K, hơn tháng trước\". Thẻ có nhịp, không đứng im.", "Vàng+"),
  ("Ẩn khi đã quen", "User cũ: thẻ về header thành huy hiệu, chạm mở Trang hạng. Home nhẹ hơn 200 px.", "User cũ"),
 ]),
 (3, "Đăng ký VinClub", "Chưa đăng ký", [
  ("Card 3 bước", "Số điện thoại · CCCD · Khuôn mặt, khoảng 2 phút, một nút.", "Hiện tại"),
  ("Bỏ lỡ bằng dữ liệu thật", "\"12 chuyến Xanh SM tháng này = 240 VPoint nếu là Vàng\" + nút. Mất cụ thể thì mới đau.", "Chưa ĐK"),
  ("Số điện thoại trước, eKYC sau", "\"Nhận số hội viên, 10 giây\". eKYC chỉ khi cần nhận/chuyển tiền. Cần chốt với Joey.", "Chưa ĐK"),
  ("Quà cụ thể", "\"Đăng ký nhận voucher −30% Xanh SM\". Quà có tên, không phải \"ưu đãi hội viên\".", "Chưa ĐK"),
  ("Số đông", "\"1,2 triệu người đã dùng VinClub ở Xanh SM\". Giảm nghi ngại.", "Chưa ĐK"),
  ("Nút cố định đáy", "Nút Đăng ký ghim đáy màn, Home phía trên cho xem thoải mái.", "Chưa ĐK"),
  ("Hero là voucher mờ", "Thấy ưu đãi thật, chạm vào mới hỏi đăng ký. Giá trị trước, cam kết sau.", "Chưa ĐK"),
  ("Hỏi trước", "\"Bạn hay dùng gì ở Vingroup?\" → cá nhân hoá Home rồi mới mời đăng ký.", "Chưa ĐK"),
  ("Video 15 giây", "Điểm chạy khi đi Xanh SM, đổi lấy cà phê. Xem xong mới có nút.", "Chưa ĐK"),
  ("Từ app P&L", "Deeplink từ Xanh SM: \"Bạn vừa đi chuyến 42K, tích điểm cho chuyến này?\" Đúng khoảnh khắc.", "Chưa ĐK"),
 ]),
 (4, "Ví chưa xong eKYC", "Công tắc", [
  ("Bước 2/3 + nút", "Thông tin ✓ · CCCD đang dở · Khuôn mặt. \"Tiếp tục xác thực\".", "Hiện tại"),
  ("Có gì đang chờ", "\"50 VPoint đang chờ bạn, xác thực để nhận\". Lý do cụ thể hơn \"mở khóa\".", "Mọi hạng"),
  ("Chặn mềm tại chỗ", "Không chiếm Home; hiện khi chạm Nạp, Trả. Đúng lúc cần ví mới hỏi.", "Mọi hạng"),
  ("Thời gian còn lại", "\"Còn 1 bước, 30 giây\". Nhỏ, dễ làm, không phải \"xác thực\".", "Mọi hạng"),
  ("Gắn việc sắp làm", "\"Xác thực để trả Xanh SM chuyến sau, +12 VPoint\".", "Vàng+"),
  ("Thanh mỏng", "Dải mỏng đầu màn, bỏ qua được. Không phải card chiếm 120 px.", "Mọi hạng"),
  ("Lùi dần", "Bỏ qua lần 3 → thu vào chuông. Không nhắc mãi.", "Mọi hạng"),
  ("Đã chụp gì rồi", "Ảnh CCCD đã chụp làm mờ: \"đã xong, chỉ còn khuôn mặt\". Thấy tiến độ thật.", "Mọi hạng"),
  ("Một dòng bảo mật", "\"Ảnh chỉ dùng để xác thực, không chia sẻ\". Giảm ngại đưa mặt.", "Mọi hạng"),
  ("Hẹn giờ", "\"Để sau · nhắc tối nay\". Tôi chọn lúc rảnh.", "Mọi hạng"),
 ]),
 (5, "Hóa đơn đến hạn", "Công tắc", [
  ("Số tiền + còn N ngày + Trả", "Điện 850K, \"Còn 3 ngày\" đỏ, nút Trả.", "Hiện tại"),
  ("Gộp nhiều khoản", "Tổng 1,4 triệu · 3 khoản · \"Trả tất cả\". Mở rộng xem từng khoản.", "Mọi hạng"),
  ("Đã trả tự động", "\"Điện 850K đã trả tự động · xem biên lai\". Card báo tin, không đòi việc.", "BK · KC"),
  ("Dự đoán", "\"Điện tháng này thường ~900K, đến 15/11\". Biết trước khi hóa đơn về.", "Mọi hạng"),
  ("Lợi khi trả bằng VinPay", "Dòng \"+9 VPoint\" ngay trên nút Trả.", "Vàng+"),
  ("Trả một chạm", "Face ID ngay trên card, không vào màn khác.", "Mọi hạng"),
  ("Thiếu tiền", "\"Cần nạp thêm 200K\" + nút Nạp. Nói trước, không để thất bại ở bước cuối.", "Mọi hạng"),
  ("Biên lai 24 giờ", "Trả xong card đổi thành biên lai nhỏ, tự ẩn sau 24 giờ.", "Mọi hạng"),
  ("Khoản của cư dân, chủ xe", "Phí quản lý Vinhomes, sạc VinFast tách riêng, có lịch sử.", "BK · KC"),
  ("Dòng thời gian 30 ngày", "Các khoản sắp đến trên một trục, biết tháng này tốn bao nhiêu.", "Mọi hạng"),
 ]),
 (6, "Game hằng ngày", "Công tắc", [
  ("Điểm danh 7 ngày", "Chuỗi: voucher 10K → 30K, lượt cào, ngày 7 quà lớn.", "Hiện tại"),
  ("Cào thẻ", "1 lượt/ngày, ví dụ −20% WinMart, lưu vào ví voucher.", "Mọi hạng"),
  ("Chỉ hiện khi đã chơi", "Lần đầu mời qua chuông. Không chơi thì Home không có game.", "Mọi hạng"),
  ("Quà theo hạng", "Thành viên/Bạc nhận voucher; Vàng trở lên nhận VPoint. Tránh VPoint thành tiền chơi.", "Theo hạng"),
  ("Chip nhỏ", "\"Ngày 4/7 · nhận\" cạnh header thay vì card.", "Mọi hạng"),
  ("Gắn hành vi", "\"Đi Xanh SM hôm nay = 1 lượt cào\". Game thưởng cho việc thật.", "Mọi hạng"),
  ("Khôi phục chuỗi", "Mất chuỗi → \"Khôi phục bằng 20 VPoint\". Giữ người đã đầu tư.", "Vàng+"),
  ("Theo dịp", "Tết mở cửa, hè, sinh nhật VinClub thay cơ chế mỗi mùa.", "Mọi hạng"),
  ("Chuỗi nhóm", "Điểm danh cùng gia đình, bạn bè. Áp lực nhẹ từ người quen.", "Mọi hạng"),
  ("Tắt được", "Tắt trong cài đặt, Home không hiện nữa. Tôn trọng người không chơi.", "Mọi hạng"),
 ]),
 (7, "VPoint là gì?", "Chưa ĐK · TV · Bạc", [
  ("Card 3 ý", "Nhận khi được tặng · đổi voucher · lên Vàng để tích.", "Hiện tại"),
  ("Bỏ lỡ bằng dữ liệu", "\"Tháng này 12 chuyến Xanh SM. Nếu là Vàng: 240 VPoint ≈ 1 chuyến miễn phí\".", "Chưa ĐK · TV · Bạc"),
  ("Máy tính", "Kéo thanh chi tiêu/tháng → thấy VPoint và quy ra cà phê, chuyến xe.", "TV · Bạc"),
  ("Một tuần đời sống", "\"1 tuần Xanh SM + WinMart = 1 ly cà phê\". Ví dụ, không định nghĩa.", "TV · Bạc"),
  ("Hiện 3 lần đầu", "Sau đó vào Trợ giúp. Người đã hiểu không phải đọc lại.", "Mọi user"),
  ("Thay bằng Cách lên Vàng", "Thành viên/Bạc cần đường đi, không cần định nghĩa.", "TV · Bạc"),
  ("Thay bằng Sắp hết hạn", "Khi đã có điểm, card này thành \"1.200 VPoint hết hạn 9/11\".", "Vàng+"),
  ("Được tặng thế nào", "Thành viên/Bạc chỉ nhận qua tặng → nói cách nhận: ai tặng, cần eKYC.", "TV · Bạc"),
  ("Story 4 màn", "Lướt ngang 4 màn ngắn, có ảnh. Kiểu Instagram.", "Chưa ĐK"),
  ("Chip ? cạnh số", "Không card; dấu ? cạnh VPoint trong header mở giải thích.", "Mọi user"),
 ]),
 (8, "Ưu đãi dành cho bạn", "Mọi user", [
  ("Rail card pastel theo brand", "Mỗi P&L một màu, số ưu đãi, hình anodized, nút Lưu.", "Hiện tại"),
  ("Theo việc sắp làm", "\"Bạn hay đi Xanh SM lúc 18:00 → −30% chuyến tối nay\". Đúng khoảnh khắc trả tiền.", "Đã ĐK"),
  ("Tự áp hay cần lưu", "Ghi rõ trên card: \"Tự áp khi trả bằng VinPay\" / \"Cần lưu\". Tôi không muốn săn.", "Mọi user"),
  ("Sắp hết hạn lên đầu", "Đếm ngược đỏ, voucher đã lưu sắp hết hạn đứng trước voucher mới.", "Mọi user"),
  ("Một card to", "Chỉ ưu đãi tốt nhất, \"Xem 12 ưu đãi khác\". Bớt lướt.", "Mọi user"),
  ("Theo vị trí", "\"WinMart cách 300 m: −10%\". Cần quyền vị trí.", "Mọi user"),
  ("Dịch vụ thay giảm giá", "BK/KC: đặt lịch bảo dưỡng, ưu tiên phòng, chuyên viên riêng. Không −50%.", "BK · KC"),
  ("Người thân trước", "Nhân viên: Vinmec, Vinschool cho con lên đầu.", "Nhân viên"),
  ("Đã lưu / chưa lưu", "Hai hàng tách: của tôi và gợi ý. Không lẫn.", "Mọi user"),
  ("Đã tiết kiệm", "\"Tháng này bạn tiết kiệm 420K nhờ VinClub\". Bằng chứng để quay lại.", "Đã ĐK"),
 ]),
 (9, "Sự kiện dành cho bạn", "Đã đăng ký", [
  ("Poster + giá Từ", "Đêm nhạc, nghỉ dưỡng, lái thử. \"Từ 300.000 ₫\".", "Hiện tại"),
  ("Cuối tuần này gần bạn", "Lọc theo lịch và vị trí, không phải catalog.", "Mọi hạng"),
  ("Suất ưu tiên", "BK/KC: mở bán sớm, ghế tốt. Đặc quyền thật, không phải giảm giá.", "BK · KC"),
  ("Đã mua → vé", "Card đổi thành vé + đếm ngược, mã QR vào cổng.", "Mọi hạng"),
  ("Miễn phí lên trước", "Thành viên/Bạc: sự kiện miễn phí, lái thử, hội chợ đứng đầu.", "TV · Bạc"),
  ("Hành động trên card", "Lái thử VF 3: chọn giờ ngay trên card, không sang màn khác.", "Mọi hạng"),
  ("Bạn bè quan tâm", "\"Bạn và 3 người bạn đã quan tâm\". Đi cùng dễ quyết hơn.", "Mọi hạng"),
  ("Ẩn khi trống", "Không có sự kiện trong 30 ngày gần bạn → block biến mất.", "Mọi hạng"),
  ("Gộp vào Trải nghiệm", "Home chỉ giữ 1 card nổi bật, còn lại ở tab Trải nghiệm.", "Mọi hạng"),
  ("Giá bằng VPoint", "\"Từ 300.000 ₫ hoặc 3.000 VPoint\". Điểm có chỗ tiêu.", "Vàng+"),
 ]),
 (10, "Vingroup hôm nay", "Mọi user", [
  ("Tin tập đoàn", "VinFast, Vinhomes, Vinpearl, mỗi ngày một tin.", "Hiện tại"),
  ("Mới gần bạn", "WinMart mới mở cách 500 m, tuyến Xanh SM mới, trạm sạc mới. Cùng nguồn, khác góc kể.", "Mọi user"),
  ("Mới cho bạn", "Quyền lợi hạng thay đổi, voucher mới, cách tích mới.", "Đã ĐK"),
  ("Chỉ nhân viên", "Tin nội bộ cho nhân viên; người khác không thấy block.", "Nhân viên"),
  ("Một dòng không ảnh", "Dải mỏng \"VF 3 giao xe từ 15/11 ›\". Không chiếm 200 px.", "Mọi user"),
  ("Tạp chí cuối trang", "Giữ ảnh đẹp nhưng xuống cuối Home, không chen giữa việc của tôi.", "Mọi user"),
  ("Theo P&L bạn dùng", "Chỉ dùng Xanh SM, WinMart → chỉ tin hai bên đó.", "Đã ĐK"),
  ("Gắn hành động", "Tin VF 3 → nút \"Lái thử\". Tin Vinpearl → \"Xem giá\".", "Mọi user"),
  ("Tắt được", "\"Không hiện tin này nữa\". Tôn trọng người không đọc.", "Mọi user"),
  ("Bỏ khỏi Home", "Chuyển sang Thông báo hoặc VinCare. Home chỉ giữ việc của tôi.", "Mọi user"),
 ]),
 (11, "Thanh điều hướng + QR", "Mọi user", [
  ("4 tab + QR nổi", "Trang chủ · Tiện ích · Trải nghiệm · VinCare, QR nổi phải.", "Hiện tại"),
  ("Một mã hai việc", "QR mở ngay: cùng một mã vừa trả tiền vừa tích điểm hội viên.", "Đã ĐK"),
  ("Chưa ĐK xem được", "Tab mở bình thường, chỉ hành động (lưu, trả) mới hỏi đăng ký. Không bức tường.", "Chưa ĐK"),
  ("Nút game theo dịp", "Nút nổi thứ hai khi có Tết, sự kiện. Hết dịp tự ẩn.", "Mọi user"),
  ("Tab Của tôi", "Voucher đã lưu, điểm, thẻ. Chỗ cho \"của tôi\" tách khỏi khám phá.", "Đã ĐK"),
  ("Nhấn giữ QR", "Chọn: Thanh toán / Mã hội viên / Nhận tiền.", "Đã ĐK"),
  ("QR theo nơi", "Ở WinMart (geofence) QR mặc định hiện mã hội viên.", "Đã ĐK"),
  ("Ẩn khi cuộn", "Tab bar ẩn khi cuộn xuống, hiện khi cuộn lên. Thêm chỗ đọc.", "Mọi user"),
  ("Badge trên tab", "Chấm đỏ ở Trải nghiệm khi có voucher mới.", "Mọi user"),
  ("3 tab", "Trang chủ · Ưu đãi · Tài khoản + QR. Ít lựa chọn, rõ việc.", "Mọi user"),
 ]),
]

NAV = '<nav><a href="home-user-needs.html">Block × User × Nội dung</a><a href="visual-inventory.html">Visual theo vai trò</a><a href="user-needs.html">Là một user, tôi cần gì</a><a href="block-options.html" aria-current>11 block × 10 option</a></nav>'

def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

parts = []
for n, name, who, opts in BLOCKS:
    cards = ''.join(f'<div class="opt"{" data-now" if tag == "Hiện tại" else ""}><i>{i+1}</i><b>{esc(t)}</b><p>{esc(d)}</p><small>{esc(tag)}</small></div>' for i, (t, d, tag) in enumerate(opts))
    parts.append(f'<section id="b{n}"><h2><i>{n}</i>{esc(name)}<small>{esc(who)}</small></h2><div class="opts">{cards}</div></section>')
toc = ''.join(f'<a href="#b{n}">{n}. {esc(name)}</a>' for n, name, _, _ in BLOCKS)

html = f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>VinClub Home — 11 block × 10 option</title>
<style>
:root{{--ink:#1a1714;--sub:#6b655e;--bg:#f6f4f1;--card:#fff;--red:#911c2a}}
*{{box-sizing:border-box}}
html{{scroll-behavior:smooth}}
body{{margin:0;background:var(--bg);color:var(--ink);font:14px/1.5 -apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",sans-serif}}
.wrap{{max-width:1180px;margin:0 auto;padding:24px 24px 64px}}
nav{{display:flex;gap:8px;margin-bottom:24px;flex-wrap:wrap}}
nav a{{padding:8px 14px;border-radius:999px;background:#fff;color:var(--ink);text-decoration:none;font-size:13px;font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.05)}}
nav a[aria-current]{{background:var(--ink);color:#fff}}
h1{{font-size:28px;line-height:34px;letter-spacing:-.4px;margin:0}}
.lead{{margin:6px 0 16px;color:var(--sub);max-width:760px}}
.toc{{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}}
.toc a{{padding:4px 10px;border-radius:999px;background:#efece8;color:var(--ink);text-decoration:none;font-size:12px;font-weight:600}}
section{{margin-top:32px}}
h2{{display:flex;align-items:baseline;gap:10px;font-size:18px;line-height:24px;margin:0 0 10px;letter-spacing:-.2px}}
h2 i{{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:#fff;font-style:normal;font-size:12px;font-weight:700;align-self:center}}
h2 small{{font-size:12px;font-weight:500;color:var(--sub)}}
.opts{{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}}
.opt{{position:relative;background:var(--card);border-radius:16px;padding:12px 12px 10px;box-shadow:0 1px 2px rgba(0,0,0,.04);display:flex;flex-direction:column;gap:4px}}
.opt i{{font-style:normal;font-size:11px;font-weight:700;color:var(--sub)}}
.opt b{{font-size:14px;line-height:19px}}
.opt p{{margin:0;font-size:12px;line-height:17px;color:#3f3a35;flex:1}}
.opt small{{font-size:11px;font-weight:600;color:var(--sub)}}
.opt[data-now]{{box-shadow:inset 0 0 0 1.5px var(--ink)}}
.opt[data-now] small{{color:var(--ink)}}
@media (max-width:1000px){{.opts{{grid-template-columns:repeat(3,minmax(0,1fr))}}}}
@media (max-width:640px){{.opts{{grid-template-columns:repeat(2,minmax(0,1fr))}}}}
</style>
</head>
<body><div class="wrap">
{NAV}
<h1>11 block, mỗi block 10 option</h1>
<p class="lead">Option 1 (viền đen) là bản hiện tại. 9 option còn lại đi từ phân tích <a href="user-needs.html">Là một user, tôi cần gì</a>: ưu tiên "từ lần trước", "sắp mất gì", "vừa được gì", đơn vị của tôi, và không bức tường với khách chưa đăng ký. Nhãn nhỏ dưới mỗi option là nhóm user hưởng lợi.</p>
<div class="toc">{toc}</div>
{''.join(parts)}
</div></body></html>
'''
open(OUT, 'w').write(html)
print(OUT, sum(len(o) for *_, o in BLOCKS), 'options')
