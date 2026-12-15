import type { WireScreen } from "../_wire"

/** S01–S09 — màn dùng chung. Đây là bộ chuẩn, các module khác bám theo nhịp này. */
export const shared: WireScreen[] = [
  {
    id: "S01", title: "Trang chủ", tab: true,
    purpose: "Tổng hợp hành động tiếp theo của cả bốn mảng; không tạo thêm module kinh doanh.",
    states: {
      "Có dữ liệu": [
        { k: "box", h: 132, t: "Thẻ thành viên · hạng · VPoint · tiến trình" },
        { k: "chips", items: ["VPoint", "Voucher", "Mã của tôi", "Hỗ trợ"] },
        { k: "section", t: "Việc cần làm", action: "Thử thách" },
        { k: "list", rows: [
          { t: "2 nhiệm vụ đang mở", sub: "G03", meta: "Đang làm" },
          { t: "1 phần thưởng chờ nhận", sub: "G06", meta: "Chờ nhận" },
          { t: "Chưa xác minh nhân viên", sub: "M01", meta: "Cần làm" },
        ] },
        { k: "section", t: "Ưu đãi dành cho bạn", action: "Xem tất cả" },
        { k: "card", t: "Ưu đãi nổi bật", sub: "V01 · V02", img: true },
        { k: "section", t: "Sự kiện", action: "Tất cả sự kiện" },
        { k: "box", h: 148, t: "Carousel sự kiện → E01" },
        { k: "section", t: "Khám phá hệ sinh thái" },
        { k: "box", h: 120, t: "Lưới dịch vụ · thương hiệu · tin tức" },
      ],
      "Chưa đủ điều kiện": [
        { k: "box", h: 132, t: "Thẻ thành viên · chưa xác minh" },
        { k: "chips", items: ["VPoint", "Voucher", "Mã của tôi", "Hỗ trợ"] },
        { k: "note", t: "Một số quyền lợi cần xác minh tư cách nhân viên. Không chặn phần còn lại của ứng dụng." },
        { k: "cta", items: [{ t: "Xác minh nhân viên → M01", primary: true }] },
        { k: "section", t: "Ưu đãi dành cho bạn", action: "Xem tất cả" },
        { k: "card", t: "Ưu đãi nổi bật", sub: "V01 · V02", img: true },
        { k: "section", t: "Sự kiện", action: "Tất cả sự kiện" },
        { k: "box", h: 148, t: "Carousel sự kiện → E01" },
        { k: "section", t: "Khám phá hệ sinh thái" },
        { k: "box", h: 120, t: "Lưới dịch vụ · thương hiệu · tin tức" },
      ],
      "Đang tải": [
        { k: "box", h: 132, t: "skeleton thẻ thành viên" },
        { k: "box", h: 72, t: "skeleton lối tắt" },
        { k: "box", h: 148, t: "skeleton khối nội dung" },
        { k: "box", h: 148, t: "skeleton khối nội dung" },
      ],
      "Lỗi từng khối": [
        { k: "box", h: 132, t: "Thẻ thành viên · tải được" },
        { k: "section", t: "Việc cần làm" },
        { k: "empty", t: "Có lỗi xảy ra", sub: "Vui lòng thử lại sau." },
        { k: "cta", items: [{ t: "Tải lại khối này", primary: true }] },
        { k: "section", t: "Ưu đãi dành cho bạn" },
        { k: "card", t: "Ưu đãi nổi bật", sub: "V01 · V02", img: true },
        { k: "note", t: "Lỗi chỉ giới hạn trong khối hỏng; các khối còn lại vẫn tải và dùng được." },
      ],
    },
  },
  {
    id: "S02", title: "Tài khoản / phiên đăng nhập",
    purpose: "Quản lý đăng nhập, liên kết và khôi phục phiên; giữ ý định khi quay lại.",
    states: {
      "Khách": [
        { k: "empty", t: "Bạn chưa đăng nhập", sub: "Đăng nhập để xem quyền lợi và tài sản của mình." },
        { k: "cta", items: [{ t: "Đăng nhập", primary: true }, { t: "Tiếp tục xem ưu đãi" }] },
      ],
      "Đã đăng nhập": [
        { k: "box", h: 96, t: "Hồ sơ · tên · hạng" },
        { k: "section", t: "Tài sản của tôi" },
        { k: "list", rows: [
          { t: "Voucher của tôi", sub: "V05" }, { t: "Vé và đơn", sub: "E06" }, { t: "Mã của tôi", sub: "S09" },
        ] },
        { k: "section", t: "Hồ sơ" },
        { k: "list", rows: [
          { t: "Tư cách nhân viên", sub: "M01 · M02" },
          { t: "Hoạt động và quyền riêng tư", sub: "S06" },
          { t: "Hỗ trợ", sub: "S05" },
        ] },
      ],
      "Hết phiên": [
        { k: "empty", t: "Phiên đăng nhập đã hết hạn", sub: "Việc bạn đang làm vẫn được giữ lại." },
        { k: "kv", rows: [["Việc đang giữ", "Đổi voucher → V03"], ["Giữ đến", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Đăng nhập lại và tiếp tục", primary: true }] },
      ],
      "Liên kết lại": [
        { k: "note", t: "Liên kết với nguồn nhân sự cần được xác nhận lại. Quyền lợi theo hạng tạm chưa hiển thị." },
        { k: "section", t: "Trạng thái liên kết" },
        { k: "list", rows: [
          { t: "Tài khoản VinClub", sub: "Đang hoạt động" },
          { t: "Nguồn nhân sự", sub: "Cần xác nhận lại", meta: "→ M01" },
        ] },
        { k: "kv", rows: [["Lần đồng bộ gần nhất", "{chờ data}"], ["Quyền lợi theo hạng", "Tạm ẩn"]] },
        { k: "cta", items: [{ t: "Liên kết lại → M01", primary: true }, { t: "Để sau" }] },
      ],
    },
  },
  {
    id: "S03", title: "VPoint & lịch sử",
    purpose: "Xem số dư khả dụng, đang giữ, đã dùng và đã hoàn theo giao dịch.",
    states: {
      "Có số dư": [
        { k: "box", h: 110, t: "Số dư khả dụng · đang giữ" },
        { k: "tabs", items: ["Tất cả", "Nhận", "Dùng", "Hoàn"] },
        { k: "list", rows: [
          { t: "Nhận thưởng nhiệm vụ", sub: "G06 · lần nhận #1", meta: "+200" },
          { t: "Đổi voucher", sub: "V03 · txn #2", meta: "−500" },
        ] },
      ],
      "Thiếu số dư": [
        { k: "box", h: 110, t: "Số dư khả dụng thấp hơn yêu cầu" },
        { k: "note", t: "Số dư không đủ cho giao dịch đang chờ. Tích thêm VPoint hoặc chọn ưu đãi khác." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ → G03", primary: true }] },
      ],
      "Chờ ghi có": [
        { k: "box", h: 110, t: "Số dư · phần chờ ghi có tách riêng" },
        { k: "note", t: "Điểm đang được ghi có. Chưa dùng được cho tới khi hoàn tất." },
        { k: "kv", rows: [["Khoản chờ ghi có", "Thưởng nhiệm vụ"], ["Mã tham chiếu", "lần nhận #1"], ["Trạng thái", "Chờ ghi có"]] },
      ],
      "Đã ghi có": [
        { k: "box", h: 110, t: "Số dư đã cập nhật" },
        { k: "kv", rows: [["Khoản vừa ghi có", "Thưởng nhiệm vụ"], ["Mã tham chiếu", "lần nhận #1"], ["Trạng thái", "Đã ghi có"]] },
      ],
      "Cấp điểm thất bại": [
        { k: "note", t: "Có lỗi xảy ra. Vui lòng thử lại sau." },
        { k: "kv", rows: [["Mã tham chiếu", "lần nhận #1"], ["Trạng thái", "Chưa ghi có"]] },
        { k: "cta", items: [{ t: "Thử lại cùng mã tham chiếu", primary: true }, { t: "Gửi yêu cầu hỗ trợ → S05" }] },
      ],
      "Chờ đối soát": [
        { k: "note", t: "Giao dịch đang được đối soát. Số dư cập nhật sau khi có kết quả." },
        { k: "kv", rows: [
          ["Khoản đang đối soát", "Hoàn điểm đơn vé"],
          ["Mã tham chiếu", "order #9"],
          ["Mở từ", "E08 Hủy / hoàn"],
          ["Dự kiến", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Gửi yêu cầu hỗ trợ → S05", primary: true }] },
      ],
      "Hết hạn điểm": [
        { k: "note", t: "Điểm hết hạn theo chính sách của kỳ, không phải bút toán điều chỉnh." },
        { k: "kv", rows: [
          ["Kỳ áp dụng", "{chờ data}"],
          ["Điểm đã hết hạn trong kỳ", "{chờ data}"],
          ["Điểm sắp hết hạn", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem nhiệm vụ → G03", primary: true }] },
      ],
      "Thu hồi/điều chỉnh": [
        { k: "note", t: "Mọi điều chỉnh đều có lý do và mã tham chiếu. Số dư không bị sửa ngầm." },
        { k: "kv", rows: [
          ["Loại bút toán", "Điều chỉnh"],
          ["Khoản bị thu hồi", "Thu hồi thưởng"],
          ["Lý do", "{chờ data}"],
          ["Tham chiếu", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Gửi yêu cầu hỗ trợ → S05", primary: true }] },
      ],
      "Lịch sử trống": [
        { k: "box", h: 110, t: "Số dư" },
        { k: "empty", t: "Chưa có giao dịch", sub: "Lịch sử VPoint sẽ xuất hiện tại đây." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ → G03", primary: true }] },
      ],
    },
  },
  {
    id: "S04", title: "Thông báo & deep link",
    purpose: "Mở đúng voucher, đơn vé, claim thưởng hoặc kỳ xét hạng.",
    states: {
      "Chưa đọc": [
        { k: "tabs", items: ["Tất cả", "Chưa đọc"], active: 1 },
        { k: "list", rows: [
          { t: "Voucher sắp hết hạn", sub: "→ V06", meta: "Mới" },
          { t: "Đơn vé đã có vé", sub: "→ E07", meta: "Mới" },
          { t: "Phần thưởng chờ nhận", sub: "→ G06", meta: "Mới" },
        ] },
        { k: "cta", items: [{ t: "Đánh dấu đã đọc tất cả" }] },
      ],
      "Đã đọc": [
        { k: "tabs", items: ["Tất cả", "Chưa đọc"], active: 0 },
        { k: "section", t: "Tuần này" },
        { k: "list", rows: [
          { t: "Voucher sắp hết hạn", sub: "→ V06" },
          { t: "Đơn vé đã có vé", sub: "→ E07" },
        ] },
        { k: "section", t: "Trước đó" },
        { k: "list", rows: [
          { t: "Phần thưởng chờ nhận", sub: "→ G06" },
          { t: "Kỳ xét hạng", sub: "→ M04" },
        ] },
        { k: "note", t: "Mở thông báo sẽ đi thẳng tới đúng voucher, đơn vé hoặc kỳ xét hạng." },
      ],
      "Đối tượng không còn tồn tại": [
        { k: "empty", t: "Nội dung không còn khả dụng", sub: "Voucher, đơn vé hoặc chương trình này đã kết thúc." },
        { k: "cta", items: [{ t: "Về danh sách thông báo", primary: true }] },
      ],
      "Cần đăng nhập": [
        { k: "note", t: "Đăng nhập để mở nội dung này." },
        { k: "kv", rows: [["Nội dung đang mở", "Voucher → V06"], ["Ý định được giữ", "Có"]] },
        { k: "cta", items: [{ t: "Đăng nhập", primary: true }] },
      ],
    },
  },
  {
    id: "S05", title: "Hỗ trợ theo đối tượng",
    purpose: "Giữ ngữ cảnh voucher/order/claim/member và theo dõi case.",
    states: {
      "Gửi mới": [
        { k: "kv", rows: [["Đối tượng", "{chờ data}"], ["Mở từ", "{chờ data}"]] },
        { k: "field", label: "Chủ đề" },
        { k: "field", label: "Nội dung" },
        { k: "cta", items: [{ t: "Gửi yêu cầu", primary: true }] },
      ],
      "Đang xử lý": [
        { k: "kv", rows: [["Mã case", "{chờ data}"], ["Trạng thái", "Đang xử lý"]] },
        { k: "section", t: "Tiến trình xử lý" },
        { k: "kv", rows: [["Đã gửi", "Xong"], ["Đã tiếp nhận", "Xong"], ["Đang xử lý", "Bước hiện tại"]] },
        { k: "note", t: "Dự kiến phản hồi {chờ data}." },
        { k: "cta", items: [{ t: "Gửi thông tin bổ sung", primary: true }] },
      ],
      "Cần bổ sung": [
        { k: "note", t: "Yêu cầu cần thêm thông tin để xử lý tiếp." },
        { k: "field", label: "Thông tin bổ sung" },
        { k: "cta", items: [{ t: "Gửi thông tin bổ sung", primary: true }] },
      ],
      "Đã giải quyết": [
        { k: "kv", rows: [["Mã case", "{chờ data}"], ["Kết quả", "Đã giải quyết"]] },
        { k: "cta", items: [{ t: "Mở lại yêu cầu" }] },
      ],
    },
  },
  {
    id: "S06", title: "Lịch sử hoạt động / quyền riêng tư",
    purpose: "Truy vết và giải thích thay đổi; quản lý đồng ý, liên kết và yêu cầu dữ liệu.",
    states: {
      "Có hoạt động": [
        { k: "tabs", items: ["Hoạt động", "Đồng ý", "Liên kết"] },
        { k: "list", rows: [
          { t: "Đổi voucher", sub: "V03 · txn #2", meta: "Hôm nay" },
          { t: "Xét hạng", sub: "M04", meta: "Kỳ trước" },
        ] },
      ],
      "Trống": [
        { k: "tabs", items: ["Hoạt động", "Đồng ý", "Liên kết"] },
        { k: "empty", t: "Chưa có hoạt động", sub: "Thay đổi về quyền lợi, hạng và tài sản sẽ được ghi lại tại đây." },
        { k: "cta", items: [{ t: "Xem quyền lợi → M05", primary: true }] },
      ],
      "Đã rút đồng ý": [
        { k: "tabs", items: ["Hoạt động", "Đồng ý", "Liên kết"], active: 1 },
        { k: "note", t: "Bạn đã rút đồng ý chia sẻ dữ liệu nhân sự. Một số quyền lợi tạm dừng." },
        { k: "kv", rows: [["Rút đồng ý lúc", "{chờ data}"], ["Quyền lợi tạm dừng", "{chờ data}"], ["Tài sản đã nhận", "Vẫn giữ"]] },
        { k: "cta", items: [{ t: "Đồng ý lại", primary: true }, { t: "Xem tài sản đã nhận → S09" }] },
      ],
      "Cần xác minh": [
        { k: "tabs", items: ["Hoạt động", "Đồng ý", "Liên kết"], active: 1 },
        { k: "note", t: "Yêu cầu dữ liệu cần xác minh danh tính trước khi xử lý." },
        { k: "kv", rows: [["Yêu cầu", "Bản sao dữ liệu"], ["Đã gửi", "{chờ data}"], ["Trạng thái", "Chờ xác minh"]] },
        { k: "cta", items: [{ t: "Xác minh danh tính", primary: true }] },
      ],
    },
  },
  {
    id: "S07", title: "Quét QR", tab: true,
    purpose: "Mở camera để quét, nhập mã hoặc chọn ảnh khi được hỗ trợ; tách rõ quét mã và xuất trình mã của tôi.",
    states: {
      "Chưa cấp quyền": [
        { k: "box", h: 280, t: "Vùng camera · chưa cấp quyền" },
        { k: "note", t: "Cần quyền camera để quét mã." },
        { k: "cta", items: [{ t: "Cho phép camera", primary: true }, { t: "Nhập mã thủ công" }, { t: "Mã của tôi → S09" }] },
      ],
      "Đang quét": [
        { k: "box", h: 280, t: "Khung ngắm · đang quét" },
        { k: "cta", items: [{ t: "Chọn ảnh" }, { t: "Nhập mã" }, { t: "Mã của tôi → S09" }] },
      ],
      "Quyền camera bị từ chối": [
        { k: "empty", t: "Quyền camera đang bị từ chối", sub: "Bật lại trong cài đặt, hoặc dùng cách khác dưới đây." },
        { k: "section", t: "Cách khác" },
        { k: "list", rows: [
          { t: "Nhập mã thủ công", sub: "Dành cho mã in trên giấy" },
          { t: "Chọn ảnh từ thư viện", sub: "Ảnh chụp mã QR" },
          { t: "Mã của tôi", sub: "Xuất trình thẻ, voucher hoặc vé", meta: "→ S09" },
        ] },
        { k: "cta", items: [{ t: "Mở cài đặt", primary: true }] },
      ],
      "Không có camera": [
        { k: "empty", t: "Thiết bị không có camera", sub: "Nhập mã hoặc chọn ảnh từ thư viện." },
        { k: "cta", items: [{ t: "Nhập mã", primary: true }, { t: "Chọn ảnh" }] },
      ],
      "Không đọc được mã": [
        { k: "box", h: 280, t: "Khung ngắm · không nhận được mã" },
        { k: "note", t: "Không đọc được mã. Vui lòng thử lại." },
        { k: "cta", items: [{ t: "Quét lại", primary: true }, { t: "Chọn ảnh" }, { t: "Nhập mã" }] },
      ],
      "Chọn ảnh/nhập mã": [
        { k: "field", label: "Mã" },
        { k: "box", h: 120, t: "Chọn ảnh từ thư viện" },
        { k: "cta", items: [{ t: "Kiểm tra mã", primary: true }] },
      ],
    },
  },
  {
    id: "S08", title: "Nhận diện QR & mở đúng tác vụ",
    purpose: "Xác thực loại mã, hạn dùng và quyền trước khi mở ưu đãi, sự kiện hoặc nhiệm vụ tương ứng.",
    states: {
      "Mã hợp lệ": [
        { k: "kv", rows: [["Loại mã", "Voucher"], ["Đối tượng", "{chờ data}"], ["Hiệu lực", "Còn hiệu lực"]] },
        { k: "note", t: "Quét mã không tự sử dụng voucher. Bước xác nhận vẫn do đối tác thực hiện." },
        { k: "cta", items: [{ t: "Mở ưu đãi → V02", primary: true }, { t: "Quét mã khác" }] },
      ],
      "Không hỗ trợ": [
        { k: "empty", t: "Mã không được hỗ trợ", sub: "Ứng dụng không mở liên kết ngoài từ mã lạ." },
        { k: "cta", items: [{ t: "Quét mã khác", primary: true }] },
      ],
      "Hết hạn": [
        { k: "kv", rows: [["Loại mã", "Voucher"], ["Hiệu lực", "Đã hết hạn"], ["Hết hạn lúc", "{chờ data}"]] },
        { k: "note", t: "Mã đã quá hạn nên không mở được tác vụ tương ứng." },
        { k: "cta", items: [{ t: "Quét mã khác", primary: true }, { t: "Xem ưu đãi khác → V01" }] },
      ],
      "Đã dùng": [
        { k: "kv", rows: [["Loại mã", "Voucher"], ["Trạng thái", "Đã dùng"], ["Lần dùng gần nhất", "V08 · {chờ data}"]] },
        { k: "note", t: "Mã này đã được đối tác xác nhận sử dụng nên không mở lại được." },
        { k: "cta", items: [{ t: "Quét mã khác", primary: true }, { t: "Xem toàn bộ lịch sử → V09" }] },
      ],
      "Không đủ quyền": [
        { k: "kv", rows: [["Kết quả", "Không đủ quyền"], ["Điều kiện của mã", "{chờ data}"], ["Tư cách của bạn", "{chờ data}"]] },
        { k: "note", t: "Mã này dành cho nhóm đối tượng khác." },
        { k: "cta", items: [{ t: "Xem quyền lợi của tôi → M05", primary: true }, { t: "Quét mã khác" }] },
      ],
      "Chờ xác minh mạng": [
        { k: "box", h: 120, t: "Đang xác minh mã" },
        { k: "note", t: "Đang kiểm tra mã. Vui lòng giữ màn hình." },
      ],
      "Cần đăng nhập": [
        { k: "note", t: "Đăng nhập để mở mã này. Ý định của bạn được giữ lại." },
        { k: "cta", items: [{ t: "Đăng nhập", primary: true }] },
      ],
    },
  },
  {
    id: "S09", title: "Mã của tôi",
    purpose: "Chọn xuất trình thẻ hội viên, voucher sở hữu hoặc vé đã cấp; mỗi loại giữ mã và điều kiện riêng.",
    states: {
      "Thẻ hội viên → M07": [
        { k: "tabs", items: ["Thẻ hội viên", "Voucher", "Vé"], active: 0 },
        { k: "code", t: "QR thẻ hội viên", sub: "M07 · không thay cho mã voucher hay vé" },
        { k: "kv", rows: [["Hạng", "GOLD"], ["Hiệu lực", "{chờ data}"]] },
      ],
      "Voucher sở hữu → V05/V07": [
        { k: "tabs", items: ["Thẻ hội viên", "Voucher", "Vé"], active: 1 },
        { k: "section", t: "Voucher khả dụng", action: "Ví voucher → V05" },
        { k: "list", rows: [
          { t: "Voucher PNJ", sub: "V06 · mở mã để xuất trình", meta: "→ V07" },
          { t: "Voucher Giovanni", sub: "V06 · mở mã để xuất trình", meta: "→ V07" },
        ] },
        { k: "note", t: "Đối tác xác nhận khi sử dụng. Mở mã không tự trừ voucher." },
      ],
      "Vé sự kiện → E06/E07": [
        { k: "tabs", items: ["Thẻ hội viên", "Voucher", "Vé"], active: 2 },
        { k: "kv", rows: [
          ["Sự kiện", "8Wonder Winter Festival"],
          ["Vé đã cấp", "E07"],
          ["Trạng thái check-in", "Chưa check-in"],
        ] },
        { k: "note", t: "Đơn vị tổ chức xác nhận check-in. Mở mã không tự check-in." },
        { k: "cta", items: [{ t: "Mở mã vé → E07", primary: true }] },
      ],
      "Chưa có mã": [
        { k: "tabs", items: ["Thẻ hội viên", "Voucher", "Vé"], active: 1 },
        { k: "empty", t: "Chưa có mã nào", sub: "Voucher của bạn sẽ xuất hiện tại đây." },
        { k: "cta", items: [{ t: "Khám phá ưu đãi → V01", primary: true }] },
      ],
      "Mã hết hiệu lực": [
        { k: "tabs", items: ["Thẻ hội viên", "Voucher", "Vé"], active: 0 },
        { k: "code", t: "Không hiển thị mã", sub: "Thẻ hội viên · mã đã hết hiệu lực" },
        { k: "kv", rows: [["Loại mã", "Thẻ hội viên"], ["Trạng thái", "Hết hiệu lực"], ["Lý do", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Yêu cầu điều chỉnh → M10", primary: true }] },
      ],
    },
  },
]
