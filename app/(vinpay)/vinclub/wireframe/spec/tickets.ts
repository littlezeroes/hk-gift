import type { WireScreen } from "../_wire"

/** Chrome đầu màn E01 cố định ở cả 5 state: cùng một bộ chip, luôn có "Tất cả".
 *  Thứ tự xếp sao cho chip đang chọn của mọi state đều nằm trong khung 390px. */
const eventChips = ["Tất cả", "Đã kết thúc", "Hà Nội", "Tuần này", "Có suất nhân viên"]

/** E01–E10 — module Bán vé. Order · payment · ticket · check-in là bốn trạng thái tách rời. */
export const tickets: WireScreen[] = [
  {
    id: "E01", title: "Danh sách sự kiện",
    purpose: "Tìm theo thời gian, địa điểm và quyền mua.",
    states: {
      "Đang bán": [
        { k: "search", t: "Tìm sự kiện" },
        { k: "chips", items: eventChips, active: 0 },
        { k: "section", t: "Đang bán" },
        { k: "list", rows: [
          { t: "8Wonder Winter Festival", sub: "→ E02 · {chờ data}", meta: "Đang bán" },
          { t: "Sự kiện khác", sub: "→ E02", meta: "Đang bán" },
        ] },
        { k: "note", t: "Quyền mua được kiểm lại ở bước giữ chỗ và đặt đơn." },
      ],
      "Sắp bán": [
        { k: "search", t: "Tìm sự kiện" },
        { k: "chips", items: eventChips, active: 0 },
        { k: "section", t: "Sắp mở bán" },
        { k: "list", rows: [
          { t: "8Wonder Winter Festival", sub: "→ E02 · Mở bán {chờ data}", meta: "Sắp bán" },
        ] },
        { k: "note", t: "Sự kiện chưa mở bán. Chưa chọn được vé cho tới giờ mở bán." },
        { k: "cta", items: [{ t: "Nhắc tôi khi mở bán", primary: true }] },
      ],
      "Hết vé": [
        { k: "search", t: "Tìm sự kiện" },
        { k: "chips", items: eventChips, active: 0 },
        { k: "section", t: "Sự kiện hết vé" },
        { k: "list", rows: [
          { t: "8Wonder Winter Festival", sub: "→ E02", meta: "Hết vé" },
        ] },
        { k: "note", t: "Sự kiện đã hết vé. Vé có thể mở lại nếu đơn chưa thanh toán bị hủy." },
        { k: "section", t: "Sự kiện còn vé" },
        { k: "list", rows: [{ t: "Sự kiện khác", sub: "→ E02", meta: "Đang bán" }] },
      ],
      "Đã kết thúc": [
        { k: "search", t: "Tìm sự kiện" },
        { k: "chips", items: eventChips, active: 1 },
        { k: "section", t: "Sự kiện đã kết thúc" },
        { k: "list", rows: [{ t: "8Wonder Winter Festival", sub: "Đã diễn ra {chờ data}", meta: "Đã kết thúc" }] },
        { k: "note", t: "Sự kiện đã kết thúc. Vé đã cấp vẫn xem được trong Vé của tôi." },
        { k: "cta", items: [{ t: "Xem vé của tôi → E06", primary: true }] },
      ],
      "Không kết quả": [
        { k: "search", t: "Tìm sự kiện" },
        { k: "chips", items: eventChips, active: 2 },
        { k: "empty", t: "Không có sự kiện phù hợp", sub: "Thử bỏ bớt bộ lọc hoặc đổi từ khóa." },
        { k: "cta", items: [{ t: "Xóa bộ lọc", primary: true }] },
      ],
    },
  },
  {
    id: "E02", title: "Chi tiết sự kiện",
    purpose: "Xem thông tin, lịch, địa điểm, sơ đồ, giá và điều kiện mua.",
    states: {
      "Đang bán": [
        { k: "box", h: 180, t: "Ảnh sự kiện" },
        { k: "text", t: "8Wonder Winter Festival", size: "title" },
        { k: "kv", rows: [["Thời gian", "{chờ data}"], ["Địa điểm", "{chờ data}"], ["Giá vé từ", "{chờ data}"]] },
        { k: "section", t: "Sơ đồ chỗ" },
        { k: "box", h: 160, t: "Sơ đồ khu · hạng vé" },
        { k: "section", t: "Điều kiện mua" },
        { k: "kv", rows: [["Suất mua nhân viên", "{chờ data}"], ["Giới hạn theo sự kiện", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Chọn vé → E03", primary: true }] },
      ],
      "Chưa đến giờ": [
        { k: "box", h: 180, t: "Ảnh sự kiện" },
        { k: "text", t: "8Wonder Winter Festival", size: "title" },
        { k: "kv", rows: [["Mở bán", "{chờ data}"], ["Địa điểm", "{chờ data}"]] },
        { k: "note", t: "Chưa đến giờ mở bán. Sơ đồ chỗ và giá sẽ hiển thị khi mở bán." },
        { k: "cta", items: [{ t: "Nhắc tôi khi mở bán", primary: true }, { t: "Về danh sách → E01" }] },
      ],
      "Hết vé": [
        { k: "box", h: 180, t: "Ảnh sự kiện" },
        { k: "text", t: "8Wonder Winter Festival", size: "title" },
        { k: "kv", rows: [["Thời gian", "{chờ data}"], ["Tình trạng vé", "Hết vé"]] },
        { k: "note", t: "Tất cả hạng vé đã bán hết. Không mở bước chọn vé." },
        { k: "section", t: "Gợi ý khác" },
        { k: "list", rows: [{ t: "Sự kiện khác", sub: "→ E02", meta: "Đang bán" }] },
        { k: "cta", items: [{ t: "Xem sự kiện khác → E01", primary: true }] },
      ],
      "Đã hủy": [
        { k: "box", h: 180, t: "Ảnh sự kiện" },
        { k: "text", t: "8Wonder Winter Festival", size: "title" },
        { k: "kv", rows: [["Trạng thái", "Đã hủy"], ["Lý do", "{chờ data}"], ["Xử lý vé đã mua", "{chờ data}"]] },
        { k: "note", t: "Sự kiện đã bị hủy bởi đơn vị tổ chức." },
        { k: "cta", items: [{ t: "Xem đơn và vé → E06", primary: true }, { t: "Điều kiện hoàn → E08" }] },
      ],
      "Giới hạn nhân viên/hạng": [
        { k: "box", h: 180, t: "Ảnh sự kiện" },
        { k: "text", t: "8Wonder Winter Festival", size: "title" },
        { k: "kv", rows: [["Điều kiện", "Hạng GOLD"], ["Hạng của bạn", "GOLD"], ["Suất đã dùng", "{chờ data}"]] },
        { k: "note", t: "Sự kiện này chỉ mở cho nhóm đối tượng nhất định. Quyền mua được kiểm lại ở bước giữ chỗ và đặt đơn." },
        { k: "section", t: "Suất dành cho bạn" },
        { k: "kv", rows: [["Suất theo hạng GOLD", "Còn suất"], ["Suất mua nhân viên", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Chọn vé theo suất → E03", primary: true }, { t: "Xem quyền lợi hạng → M05" }] },
      ],
    },
  },
  {
    id: "E03", title: "Chọn vé / ghế",
    purpose: "Chọn loại vé, số lượng hoặc vị trí; biết thời gian giữ chỗ.",
    states: {
      "Còn vé": [
        { k: "box", h: 160, t: "Sơ đồ chỗ · khu còn vé" },
        { k: "section", t: "Hạng vé" },
        { k: "list", rows: [
          { t: "Hạng vé A", sub: "{chờ data}", meta: "Còn vé" },
          { t: "Hạng vé B", sub: "{chờ data}", meta: "Còn vé" },
        ] },
        { k: "kv", rows: [["Đã chọn", "{chờ data}"], ["Tạm tính", "{chờ data}"]] },
        { k: "note", t: "Chỗ được giữ trong thời gian giới hạn. Hết thời gian giữ, chỗ trả lại cho người khác." },
        { k: "cta", items: [{ t: "Tiếp tục → E04", primary: true }] },
      ],
      "Ghế đã bán": [
        { k: "box", h: 160, t: "Sơ đồ chỗ · ghế {chờ data} đã bán, không chạm được" },
        { k: "note", t: "Ghế bạn chạm đã được bán nên không thêm được vào lựa chọn. Chưa có chỗ nào được giữ." },
        { k: "section", t: "Khu còn trống" },
        { k: "list", rows: [
          { t: "Khu A", sub: "Còn {chờ data} chỗ" },
          { t: "Khu B", sub: "Còn {chờ data} chỗ" },
        ] },
        { k: "cta", items: [{ t: "Mở khu còn trống", primary: true }] },
      ],
      "Vượt quota": [
        { k: "box", h: 160, t: "Sơ đồ chỗ" },
        { k: "note", t: "Số lượng vượt suất mua được áp cho sự kiện này." },
        { k: "kv", rows: [["Suất tối đa", "{chờ data}"], ["Đang chọn", "{chờ data}"], ["Suất đã dùng", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Giảm về đúng suất", primary: true }, { t: "Xem quyền lợi hạng → M05" }] },
      ],
      "Hết thời gian giữ": [
        { k: "empty", t: "Hết thời gian giữ chỗ", sub: "Chỗ đã được trả lại. Chưa có đơn nào được tạo." },
        { k: "kv", rows: [["Chỗ đã giữ", "{chờ data}"], ["Trạng thái", "Đã trả lại"]] },
        { k: "cta", items: [{ t: "Chọn lại chỗ", primary: true }, { t: "Về chi tiết sự kiện → E02" }] },
      ],
      "Ghế vừa có người mua": [
        { k: "box", h: 160, t: "Sơ đồ chỗ · ghế vừa mất" },
        { k: "note", t: "Một chỗ trong lựa chọn của bạn vừa được người khác mua. Phần còn lại vẫn đang được giữ." },
        { k: "section", t: "Chỗ trong lựa chọn" },
        { k: "kv", rows: [["Ghế khu A", "Vừa bị mua · đã bỏ"], ["Ghế khu B", "Vẫn đang giữ"]] },
        { k: "cta", items: [{ t: "Chọn thêm chỗ thay thế", primary: true }, { t: "Tiếp tục với chỗ còn giữ → E04" }] },
      ],
    },
  },
  {
    id: "E04", title: "Thông tin & xác nhận đơn",
    purpose: "Xác nhận người nhận, giá/phí, VPoint hoặc phương thức tiền và điều khoản.",
    states: {
      "Hợp lệ": [
        { k: "section", t: "Người nhận vé" },
        { k: "field", label: "Họ và tên", value: "{chờ data}" },
        { k: "field", label: "Số điện thoại", value: "{chờ data}" },
        { k: "section", t: "Chi phí" },
        { k: "kv", rows: [["Vé", "{chờ data}"], ["Phí", "{chờ data}"], ["VPoint khả dụng", "300 VPoint"]] },
        { k: "note", t: "Số tiền và VPoint hiển thị theo đơn vị riêng, không ngầm quy đổi. Chỗ vẫn đang được giữ. Tạo đơn chưa phải là đã thanh toán." },
        { k: "cta", items: [{ t: "Tạo đơn", primary: true }] },
      ],
      "Thông tin sai": [
        { k: "note", t: "Thông tin người nhận chưa hợp lệ. Vé cấp theo đúng người nhận nên cần sửa trước khi tạo đơn." },
        { k: "section", t: "Người nhận vé" },
        { k: "field", label: "Họ và tên", value: "{chờ data}" },
        { k: "field", label: "Số điện thoại · Cần sửa", value: "{chờ data}" },
        { k: "text", t: "Số điện thoại chưa hợp lệ. Nhập lại số nhận vé trước khi tạo đơn.", size: "caption" },
        { k: "section", t: "Chi phí" },
        { k: "kv", rows: [["Vé", "{chờ data}"], ["Phí", "{chờ data}"], ["VPoint khả dụng", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Lưu và tạo đơn", primary: true }] },
      ],
      "Thiếu điểm": [
        { k: "kv", rows: [["Cần thanh toán", "{chờ data}"], ["VPoint khả dụng", "300 VPoint"], ["Còn thiếu", "{chờ data}"]] },
        { k: "note", t: "Số dư VPoint không đủ cho đơn này. Có thể đổi sang phương thức tiền hoặc tích thêm điểm." },
        { k: "cta", items: [{ t: "Chọn phương thức tiền", primary: true }, { t: "Xem nhiệm vụ → G03" }, { t: "Xem VPoint → S03" }] },
      ],
      "Giá đổi": [
        { k: "note", t: "Giá đã thay đổi so với lúc bạn chọn vé. Xác nhận lại trước khi tạo đơn." },
        { k: "kv", rows: [["Giá lúc chọn", "{chờ data}"], ["Giá hiện tại", "{chờ data}"], ["Chỗ đang giữ", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Xác nhận giá hiện tại", primary: true }, { t: "Chọn lại vé → E03" }] },
      ],
      "Đơn đã tạo": [
        { k: "section", t: "Đơn vừa tạo" },
        { k: "list", rows: [{ t: "Đơn 8Wonder Winter Festival", sub: "Mã đơn {chờ data}", meta: "Chờ thanh toán" }] },
        { k: "kv", rows: [["Hạn thanh toán", "{chờ data}"], ["Chỗ đang giữ", "{chờ data}"]] },
        { k: "note", t: "Đơn đã được tạo. Bấm lại không tạo thêm đơn mới." },
        { k: "cta", items: [{ t: "Thanh toán → E05", primary: true }, { t: "Xem đơn của tôi → E06" }] },
      ],
    },
  },
  {
    id: "E05", title: "Thanh toán & kết quả",
    purpose: "Theo dõi một đơn xuyên redirect, timeout và mở lại ứng dụng.",
    states: {
      "Đang xử lý": [
        { k: "box", h: 140, t: "Đang chờ kết quả thanh toán" },
        { k: "kv", rows: [["Mã đơn", "{chờ data}"], ["Mã thanh toán", "{chờ data}"], ["Trạng thái", "Đang xử lý"]] },
        { k: "note", t: "Đang chờ xác nhận từ đơn vị thanh toán. Kết quả không suy ra từ đường dẫn quay lại ứng dụng." },
        { k: "cta", items: [{ t: "Xem đơn của tôi → E06" }] },
      ],
      "Thành công": [
        { k: "empty", t: "Thanh toán thành công", sub: "Vé sẽ xuất hiện trong Vé của tôi khi cấp xong." },
        { k: "kv", rows: [["Mã đơn", "{chờ data}"], ["Mã thanh toán", "{chờ data}"], ["Trạng thái thanh toán", "Thành công"], ["Trạng thái vé", "Chờ cấp vé"]] },
        { k: "note", t: "Thanh toán thành công chưa đồng nghĩa vé đã được cấp." },
        { k: "cta", items: [{ t: "Xem đơn và vé → E06", primary: true }] },
      ],
      "Thất bại": [
        { k: "empty", t: "Có lỗi xảy ra", sub: "Vui lòng thử lại sau." },
        { k: "kv", rows: [["Mã đơn", "{chờ data}"], ["Trạng thái thanh toán", "Thất bại"], ["Chỗ đang giữ", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Thử lại cùng mã đơn", primary: true }, { t: "Gửi hỗ trợ → E09" }] },
      ],
      "Người dùng hủy": [
        { k: "empty", t: "Bạn đã dừng bước thanh toán", sub: "Chưa có giao dịch nào được ghi cho đơn này." },
        { k: "section", t: "Đơn chờ thanh toán" },
        { k: "list", rows: [{ t: "Đơn 8Wonder Winter Festival", sub: "Mã đơn {chờ data}", meta: "Chờ thanh toán" }] },
        { k: "kv", rows: [["Hạn thanh toán", "{chờ data}"], ["Chỗ đang giữ", "{chờ data}"]] },
        { k: "note", t: "Đơn vẫn ở trạng thái chờ thanh toán cho tới hết hạn." },
        { k: "cta", items: [{ t: "Thanh toán lại", primary: true }, { t: "Hủy đơn → E08" }] },
      ],
      "Đã thanh toán trước đó": [
        { k: "empty", t: "Đơn này đã được thanh toán", sub: "Không tạo giao dịch thứ hai cho cùng mã đơn." },
        { k: "kv", rows: [["Mã đơn", "{chờ data}"], ["Mã thanh toán", "{chờ data}"], ["Thời điểm", "{chờ data}"], ["Trạng thái vé", "Đã cấp vé"]] },
        { k: "note", t: "Một mã đơn chỉ gắn một giao dịch thành công. Mở lại màn này không tạo giao dịch mới." },
        { k: "cta", items: [{ t: "Mở đơn → E06", primary: true }, { t: "Gửi hỗ trợ → E09" }] },
      ],
    },
  },
  {
    id: "E06", title: "Vé / đơn của tôi",
    purpose: "Phân biệt vé đã cấp với đơn đang chờ, hết hạn, hủy và hoàn.",
    states: {
      "Đã cấp": [
        { k: "tabs", items: ["Vé", "Đơn", "Hoàn"], active: 0 },
        { k: "list", rows: [
          { t: "8Wonder Winter Festival", sub: "→ E07 · Ghế {chờ data}", meta: "Đã cấp" },
        ] },
        { k: "note", t: "Vé đã cấp là tài sản riêng, tách khỏi trạng thái đơn và thanh toán." },
        { k: "cta", items: [{ t: "Xuất trình mã vé → E07", primary: true }] },
      ],
      "Chờ thanh toán": [
        { k: "tabs", items: ["Vé", "Đơn", "Hoàn"], active: 1 },
        { k: "list", rows: [{ t: "Đơn 8Wonder Winter Festival", sub: "Mã đơn {chờ data}", meta: "Chờ thanh toán" }] },
        { k: "kv", rows: [["Hạn thanh toán", "{chờ data}"], ["Chỗ đang giữ", "{chờ data}"]] },
        { k: "note", t: "Đơn hết hạn thanh toán sẽ tự hủy và chỗ được trả lại." },
        { k: "cta", items: [{ t: "Thanh toán → E05", primary: true }, { t: "Hủy đơn → E08" }] },
      ],
      "Chờ cấp vé": [
        { k: "tabs", items: ["Vé", "Đơn", "Hoàn"], active: 1 },
        { k: "list", rows: [{ t: "Đơn 8Wonder Winter Festival", sub: "Đã thanh toán {chờ data}", meta: "Chờ cấp vé" }] },
        { k: "note", t: "Đã thanh toán, vé đang được cấp. Nếu chờ lâu hơn dự kiến, mở hỗ trợ theo đúng mã đơn." },
        { k: "cta", items: [{ t: "Gửi hỗ trợ → E09", primary: true }] },
      ],
      "Đã hủy": [
        { k: "tabs", items: ["Vé", "Đơn", "Hoàn"], active: 1 },
        { k: "list", rows: [{ t: "Đơn 8Wonder Winter Festival", sub: "Mã đơn {chờ data}", meta: "Đã hủy" }] },
        { k: "kv", rows: [["Lý do hủy", "{chờ data}"], ["Chỗ đã giữ", "Đã trả lại"]] },
        { k: "cta", items: [{ t: "Mua lại → E02", primary: true }] },
      ],
      "Đã hoàn": [
        { k: "tabs", items: ["Vé", "Đơn", "Hoàn"], active: 2 },
        { k: "list", rows: [{ t: "Yêu cầu hoàn 8Wonder Winter Festival", sub: "Mã đơn {chờ data}", meta: "Đã hoàn" }] },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Khoản hoàn", "{chờ data}"]] },
        { k: "note", t: "Trạng thái hoàn theo dõi ở E08; số dư VPoint đối soát ở S03." },
        { k: "cta", items: [{ t: "Đối soát số dư → S03", primary: true }] },
      ],
      "Trống": [
        { k: "tabs", items: ["Vé", "Đơn", "Hoàn"], active: 0 },
        { k: "empty", t: "Chưa có vé hay đơn nào", sub: "Vé và đơn của bạn sẽ xuất hiện tại đây." },
        { k: "cta", items: [{ t: "Khám phá sự kiện → E01", primary: true }] },
      ],
    },
  },
  {
    id: "E07", title: "Chi tiết vé & check-in",
    purpose: "Xuất trình mã vé; xem người sở hữu, ghế và trạng thái check-in.",
    states: {
      "Chưa dùng": [
        { k: "code", t: "Mã vé", sub: "Mã vé riêng, không dùng thẻ hội viên M07 thay thế" },
        { k: "kv", rows: [["Sự kiện", "8Wonder Winter Festival"], ["Người sở hữu", "{chờ data}"], ["Ghế", "{chờ data}"], ["Check-in", "Chưa check-in"]] },
        { k: "note", t: "Đơn vị tổ chức xác nhận check-in. Mở mã không tự ghi nhận bạn đã vào." },
        { k: "cta", items: [{ t: "Xem vé khác → E06" }] },
      ],
      "Đã check-in": [
        { k: "code", t: "Mã vé không còn hiển thị", sub: "Vé đã được xác nhận nên không xuất trình lại" },
        { k: "kv", rows: [["Sự kiện", "8Wonder Winter Festival"], ["Ghế", "{chờ data}"], ["Check-in", "Đã check-in"], ["Thời điểm", "{chờ data}"]] },
        { k: "note", t: "Vé đã được đơn vị tổ chức xác nhận. Mã không còn hiển thị để xuất trình lại." },
        { k: "cta", items: [{ t: "Xem vé khác → E06", primary: true }] },
      ],
      "Vé hết hiệu lực": [
        { k: "kv", rows: [["Sự kiện", "8Wonder Winter Festival"], ["Trạng thái vé", "Hết hiệu lực"], ["Lý do", "{chờ data}"]] },
        { k: "note", t: "Vé không còn dùng để vào sự kiện. Nếu cho rằng đây là sai sót, gửi hỗ trợ theo mã vé." },
        { k: "cta", items: [{ t: "Gửi hỗ trợ → E09", primary: true }, { t: "Điều kiện hoàn → E08" }] },
      ],
      "Mã đang làm mới": [
        { k: "code", t: "Mã đang làm mới", sub: "Mã mới hiện khi chu kỳ làm mới xong" },
        { k: "kv", rows: [["Ghế", "{chờ data}"], ["Chu kỳ làm mới", "{chờ data}"]] },
        { k: "note", t: "Mã vé đổi theo chu kỳ để chống chụp lại. Giữ màn hình tới khi mã mới hiện." },
        { k: "cta", items: [{ t: "Xem vé khác → E06" }] },
      ],
      "Không có mạng": [
        { k: "code", t: "Mã lưu tạm", sub: "Chưa làm mới được · {chờ data}" },
        { k: "kv", rows: [["Ghế", "{chờ data}"], ["Lần làm mới gần nhất", "{chờ data}"]] },
        { k: "note", t: "Không có mạng nên mã chưa làm mới. Nhân viên soát vé có thể yêu cầu mã mới." },
        { k: "cta", items: [{ t: "Thử làm mới lại", primary: true }] },
      ],
    },
  },
  {
    id: "E08", title: "Hủy / hoàn / đổi lịch",
    purpose: "Biết điều kiện, số tiền/điểm hoàn và xử lý sự kiện thay đổi.",
    states: {
      "Đủ điều kiện": [
        { k: "kv", rows: [["Mã đơn", "{chờ data}"], ["Lý do", "Sự kiện đổi lịch"], ["Khoản hoàn dự kiến", "{chờ data}"]] },
        { k: "section", t: "Chọn cách xử lý" },
        { k: "list", rows: [
          { t: "Giữ vé theo lịch mới", sub: "Lịch mới {chờ data}" },
          { t: "Yêu cầu hoàn", sub: "Theo điều kiện của sự kiện" },
        ] },
        { k: "note", t: "Chọn một cách xử lý ở trên để mở bước xác nhận. Gửi yêu cầu chưa phải là đã hoàn — đơn vị xử lý xét rồi mới ghi khoản hoàn." },
        { k: "cta", items: [{ t: "Về đơn của tôi → E06" }] },
      ],
      "Không được hoàn": [
        { k: "text", t: "Đơn không được hoàn", size: "title" },
        { k: "kv", rows: [["Mã đơn", "{chờ data}"], ["Điều kiện hoàn", "{chờ data}"], ["Mốc hết quyền hoàn", "{chờ data}"]] },
        { k: "note", t: "Đơn này không thuộc diện được hoàn theo điều kiện của sự kiện." },
        { k: "cta", items: [{ t: "Gửi hỗ trợ → E09", primary: true }, { t: "Xem vé → E07" }] },
      ],
      "Yêu cầu bị từ chối": [
        { k: "text", t: "Yêu cầu hoàn bị từ chối", size: "title" },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Lý do từ chối", "{chờ data}"], ["Trạng thái vé", "{chờ data}"]] },
        { k: "section", t: "Diễn tiến yêu cầu" },
        { k: "kv", rows: [["Đã gửi yêu cầu", "{chờ data}"], ["Bị từ chối", "{chờ data}"]] },
        { k: "note", t: "Yêu cầu hoàn đã bị từ chối. Vé giữ nguyên trạng thái trước đó." },
        { k: "cta", items: [{ t: "Gửi hỗ trợ → E09", primary: true }, { t: "Về đơn của tôi → E06" }] },
      ],
      "Chờ hoàn": [
        { k: "text", t: "Yêu cầu hoàn đang được xử lý", size: "title" },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Trạng thái", "Chờ hoàn"]] },
        { k: "section", t: "Diễn tiến yêu cầu" },
        { k: "kv", rows: [["Đã tiếp nhận yêu cầu", "{chờ data}"], ["Đang xử lý khoản hoàn", "{chờ data}"]] },
        { k: "note", t: "Khoản hoàn chưa về số dư. Trạng thái thanh toán không dùng thay trạng thái hoàn." },
        { k: "cta", items: [{ t: "Về đơn của tôi → E06" }] },
      ],
      "Hoàn một phần": [
        { k: "text", t: "Đã hoàn một phần", size: "title" },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Trạng thái vé", "{chờ data}"]] },
        { k: "section", t: "Khoản được hoàn" },
        { k: "text", t: "{chờ data}", size: "title" },
        { k: "section", t: "Phần không hoàn" },
        { k: "kv", rows: [["Giá trị đơn", "{chờ data}"], ["Phần không hoàn", "{chờ data}"], ["Căn cứ không hoàn", "{chờ data}"]] },
        { k: "note", t: "Chỉ một phần giá trị đơn được hoàn theo điều kiện. Phần còn lại có nêu căn cứ." },
        { k: "cta", items: [{ t: "Xem VPoint → S03", primary: true }, { t: "Về đơn của tôi → E06" }] },
      ],
      "Hoàn thất bại/chờ đối soát": [
        { k: "text", t: "Khoản hoàn chưa thành công", size: "title" },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Mã tham chiếu", "{chờ data}"], ["Trạng thái", "Chờ đối soát"]] },
        { k: "note", t: "Đang đối soát với đơn vị thanh toán. Đối soát xong mới thử lại, dùng đúng mã tham chiếu để không hoàn hai lần." },
        { k: "cta", items: [{ t: "Xem VPoint → S03", primary: true }, { t: "Gửi hỗ trợ → E09" }] },
      ],
      "Đã hoàn": [
        { k: "text", t: "Đã hoàn xong", size: "title" },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Khoản hoàn", "{chờ data}"], ["Thời điểm", "{chờ data}"], ["Trạng thái vé", "Hết hiệu lực"]] },
        { k: "note", t: "Khoản hoàn đã được ghi nhận. Số dư VPoint xem ở sổ giao dịch." },
        { k: "cta", items: [{ t: "Xem VPoint → S03", primary: true }, { t: "Về đơn của tôi → E06" }] },
      ],
    },
  },
  {
    id: "E09", title: "Hỗ trợ đơn / vé",
    purpose: "Theo dõi khi đã thanh toán chưa nhận vé hoặc mã bị từ chối.",
    states: {
      "Đã gửi": [
        { k: "kv", rows: [["Mã case", "{chờ data}"], ["Mã đơn", "{chờ data}"], ["Mã vé", "{chờ data}"], ["Vấn đề", "Đã thanh toán chưa nhận vé"]] },
        { k: "section", t: "Diễn tiến yêu cầu" },
        { k: "kv", rows: [["Đã tiếp nhận", "{chờ data}"], ["Đang xử lý", "Chưa tới"], ["Kết quả", "Chưa tới"]] },
        { k: "note", t: "Yêu cầu đã gắn đúng mã đơn và mã vé nên không cần gửi lại." },
        { k: "cta", items: [{ t: "Xem đơn → E06" }] },
      ],
      "Chờ đối soát": [
        { k: "kv", rows: [["Mã case", "{chờ data}"], ["Mã thanh toán", "{chờ data}"], ["Trạng thái", "Chờ đối soát"]] },
        { k: "note", t: "Đang đối soát với đơn vị thanh toán. Chưa cấp vé hoặc ghi khoản hoàn khi chưa có kết quả." },
        { k: "field", label: "Thông tin bổ sung", value: "{chờ data}" },
        { k: "cta", items: [{ t: "Gửi bổ sung", primary: true }] },
      ],
      "Đã giải quyết": [
        { k: "kv", rows: [["Mã case", "{chờ data}"], ["Vấn đề", "Đã thanh toán chưa nhận vé"], ["Cách xử lý", "{chờ data}"]] },
        { k: "section", t: "Diễn tiến yêu cầu" },
        { k: "kv", rows: [["Đã tiếp nhận", "Xong"], ["Đang xử lý", "Xong"], ["Kết quả", "Đã giải quyết"]] },
        { k: "note", t: "Yêu cầu đã xử lý xong. Nếu kết quả chưa đúng, mở lại yêu cầu theo đúng mã case." },
        { k: "cta", items: [{ t: "Xem vé → E07", primary: true }, { t: "Mở lại yêu cầu" }] },
      ],
    },
  },
  {
    id: "E10", title: "Đăng ký & xác nhận",
    purpose: "Đăng ký sự kiện không thu phí theo eligibility; vẫn có mã đăng ký riêng.",
    states: {
      "Đủ điều kiện": [
        { k: "kv", rows: [["Sự kiện", "8Wonder Winter Festival"], ["Điều kiện", "Hạng GOLD"], ["Chỗ còn lại", "{chờ data}"]] },
        { k: "section", t: "Người tham dự" },
        { k: "field", label: "Họ và tên", value: "{chờ data}" },
        { k: "field", label: "Số điện thoại", value: "{chờ data}" },
        { k: "note", t: "Sự kiện không thu phí nên không có bước thanh toán. Mã đăng ký tách riêng với mã đơn thanh toán." },
        { k: "cta", items: [{ t: "Đăng ký", primary: true }] },
      ],
      "Đã đăng ký": [
        { k: "text", t: "Bạn đã đăng ký sự kiện này", size: "title" },
        { k: "kv", rows: [["Mã đăng ký", "{chờ data}"], ["Trạng thái", "Đã đăng ký"], ["Check-in", "Chưa check-in"]] },
        { k: "note", t: "Bấm lại không tạo thêm lượt đăng ký." },
        { k: "cta", items: [{ t: "Xem đăng ký → E06", primary: true }, { t: "Hủy đăng ký" }] },
      ],
      "Hết chỗ": [
        { k: "empty", t: "Đã hết chỗ đăng ký", sub: "Không ghi nhận đăng ký khi chỗ đã hết." },
        { k: "kv", rows: [["Sự kiện", "8Wonder Winter Festival"], ["Chỗ còn lại", "0"]] },
        { k: "cta", items: [{ t: "Xem sự kiện khác → E01", primary: true }] },
      ],
      "Đăng ký thành công": [
        { k: "code", t: "Mã đăng ký", sub: "Tách riêng mã đơn và mã thanh toán" },
        { k: "kv", rows: [["Sự kiện", "8Wonder Winter Festival"], ["Mã đăng ký", "{chờ data}"], ["Thời gian", "{chờ data}"]] },
        { k: "note", t: "Đơn vị tổ chức xác nhận check-in tại sự kiện." },
        { k: "cta", items: [{ t: "Xem trong Mã của tôi → S09", primary: true }] },
      ],
      "Hủy đăng ký": [
        { k: "note", t: "Hủy đăng ký sẽ trả chỗ lại cho người khác và vô hiệu mã đăng ký." },
        { k: "kv", rows: [["Mã đăng ký", "{chờ data}"], ["Hạn hủy", "{chờ data}"]] },
        { k: "field", label: "Lý do hủy", value: "{chờ data}" },
        { k: "cta", items: [{ t: "Xác nhận hủy đăng ký", primary: true }, { t: "Giữ đăng ký" }] },
      ],
    },
  },
]
