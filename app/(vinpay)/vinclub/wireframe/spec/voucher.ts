import type { WireScreen } from "../_wire"

/** V01–V10 — module Voucher. Bám nhịp bộ chuẩn S01–S09. */
export const voucher: WireScreen[] = [
  {
    id: "V01", title: "Danh mục ưu đãi", tab: true,
    purpose: "Tìm kiếm và lọc theo đối tác, địa điểm, điều kiện và quyền lợi được hưởng.",
    states: {
      "Có kết quả": [
        { k: "search", t: "Tìm đối tác hoặc ưu đãi" },
        { k: "chips", items: ["Tất cả", "Dành cho hạng GOLD", "Đối tác", "Địa điểm"], active: 0 },
        { k: "section", t: "Ưu đãi dành cho bạn", action: "Ví voucher → V05" },
        { k: "card", t: "Voucher PNJ", sub: "Đổi bằng VPoint · → V02", meta: "Còn lượt", img: true },
        { k: "section", t: "Tất cả ưu đãi" },
        { k: "list", rows: [
          { t: "Voucher Giovanni", sub: "→ V02", meta: "Còn lượt" },
          { t: "Voucher Vinpearl", sub: "→ V02", meta: "Hết lượt" },
        ] },
      ],
      "Không có kết quả": [
        { k: "search", t: "Tìm đối tác hoặc ưu đãi" },
        { k: "chips", items: ["Tất cả", "Dành cho hạng GOLD", "Đối tác", "Địa điểm"], active: 1 },
        { k: "empty", t: "Không tìm thấy ưu đãi", sub: "Thử bỏ bớt bộ lọc hoặc đổi từ khoá." },
        { k: "cta", items: [{ t: "Xoá bộ lọc", primary: true }] },
      ],
      "Lỗi tải": [
        { k: "empty", t: "Có lỗi xảy ra", sub: "Vui lòng thử lại sau." },
        { k: "cta", items: [{ t: "Tải lại danh mục", primary: true }, { t: "Mở ví voucher → V05" }] },
      ],
      "Không đủ điều kiện": [
        { k: "search", t: "Tìm đối tác hoặc ưu đãi" },
        { k: "chips", items: ["Tất cả", "Dành cho hạng GOLD", "Đối tác", "Địa điểm"], active: 1 },
        { k: "note", t: "Một số ưu đãi yêu cầu xác minh tư cách nhân viên hoặc hạng cao hơn. Danh mục vẫn mở để xem." },
        { k: "section", t: "Ưu đãi theo điều kiện của bạn" },
        { k: "list", rows: [
          { t: "Voucher Giovanni", sub: "Bạn đang được hưởng · → V02", meta: "Còn lượt" },
          { t: "Voucher Vinpearl", sub: "Chưa đủ điều kiện · → V02", meta: "Bị giới hạn" },
        ] },
        { k: "cta", items: [{ t: "Xem quyền lợi của tôi → M05", primary: true }] },
      ],
    },
  },
  {
    id: "V02", title: "Chi tiết & điều kiện",
    purpose: "Hiểu giá trị, giá đổi, hạn dùng, nơi dùng, điều kiện nhân viên/hạng và số lượng.",
    states: {
      "Còn lượt": [
        { k: "box", h: 160, t: "Ảnh ưu đãi · Voucher PNJ" },
        { k: "text", t: "Voucher PNJ", size: "title" },
        { k: "kv", rows: [
          ["Giá đổi", "{chờ data}"],
          ["Giá trị", "{chờ data}"],
          ["Hạn dùng", "{chờ data}"],
          ["Tình trạng phát hành", "Còn lượt"],
          ["Số lượt còn lại", "{chờ data}"],
        ] },
        { k: "section", t: "Điều kiện áp dụng" },
        { k: "list", rows: [
          { t: "Đối tượng", sub: "Hội viên hạng GOLD" },
          { t: "Nơi dùng", sub: "{chờ data}" },
          { t: "Cộng dồn và hoàn/hủy", sub: "{chờ data}" },
        ] },
        { k: "note", t: "Đổi để sở hữu voucher. Lần sử dụng là bước riêng, do đối tác xác nhận ở V07." },
        { k: "cta", items: [{ t: "Đổi voucher → V03", primary: true }, { t: "Xem ưu đãi khác → V01" }] },
      ],
      "Hết lượt": [
        { k: "box", h: 160, t: "Ảnh ưu đãi · Voucher Vinpearl" },
        { k: "text", t: "Voucher Vinpearl", size: "title" },
        { k: "kv", rows: [["Giá đổi", "{chờ data}"], ["Số lượt còn lại", "0"]] },
        { k: "note", t: "Ưu đãi đã hết lượt phát hành trong kỳ này. Không mở được bước đổi." },
        { k: "cta", items: [{ t: "Xem ưu đãi khác → V01", primary: true }, { t: "Mở ví voucher → V05" }] },
      ],
      "Chưa mở": [
        { k: "box", h: 160, t: "Ảnh ưu đãi · Voucher Giovanni" },
        { k: "text", t: "Voucher Giovanni", size: "title" },
        { k: "box", h: 72, t: "Mở đổi sau {chờ data}" },
        { k: "kv", rows: [
          ["Tình trạng phát hành", "Chưa mở đổi"],
          ["Giá đổi", "{chờ data}"],
          ["Số lượt dự kiến", "{chờ data}"],
        ] },
        { k: "note", t: "Chưa đến thời gian mở đổi. Điều kiện và quota được kiểm lại khi mở." },
        { k: "cta", items: [{ t: "Nhắc tôi khi mở", primary: true }] },
      ],
      "Đã kết thúc": [
        { k: "box", h: 160, t: "Ảnh ưu đãi · Voucher Giovanni" },
        { k: "text", t: "Voucher Giovanni", size: "title" },
        { k: "empty", t: "Ưu đãi đã kết thúc", sub: "Voucher đã sở hữu trước đó vẫn nằm trong ví voucher." },
        { k: "kv", rows: [
          ["Tình trạng phát hành", "Đã kết thúc"],
          ["Kết thúc lúc", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Mở ví voucher → V05", primary: true }] },
      ],
      "Bị giới hạn": [
        { k: "box", h: 160, t: "Ảnh ưu đãi · Voucher Vinpearl" },
        { k: "text", t: "Voucher Vinpearl", size: "title" },
        { k: "kv", rows: [["Giá đổi", "{chờ data}"], ["Yêu cầu", "{chờ data}"]] },
        { k: "note", t: "Ưu đãi này dành cho nhóm đối tượng khác. Bạn vẫn xem được điều kiện đầy đủ." },
        { k: "section", t: "Điều kiện chưa đạt" },
        { k: "list", rows: [
          { t: "Tư cách nhân viên", sub: "Chưa xác minh · M01", meta: "Chưa đạt" },
          { t: "Hạng hội viên", sub: "Yêu cầu: {chờ data}", meta: "Chưa đạt" },
        ] },
        { k: "cta", items: [{ t: "Xác minh nhân viên → M01", primary: true }, { t: "Xem quyền lợi của tôi → M05" }] },
      ],
    },
  },
  {
    id: "V03", title: "Xác nhận nhận / đổi",
    purpose: "Kiểm tra VPoint, quota và điều kiện trước khi xác nhận.",
    states: {
      "Đủ điều kiện": [
        { k: "section", t: "Ưu đãi đổi" },
        { k: "card", t: "Voucher PNJ", sub: "V02 · đổi để sở hữu voucher" },
        { k: "kv", rows: [
          ["Giá đổi", "{chờ data}"],
          ["Số dư VPoint", "300 VPoint"],
          ["Còn lại sau khi đổi", "{chờ data}"],
          ["Quota của bạn", "{chờ data}"],
        ] },
        { k: "note", t: "Điều kiện và quota được kiểm lại tại thời điểm xác nhận." },
        { k: "cta", items: [{ t: "Xác nhận đổi", primary: true }, { t: "Quay lại chi tiết → V02" }] },
      ],
      "Thiếu VPoint": [
        { k: "card", t: "Voucher PNJ", sub: "V02 · đổi để sở hữu voucher" },
        { k: "kv", rows: [["Giá đổi", "{chờ data}"], ["Số dư VPoint", "300 VPoint"], ["Còn thiếu", "{chờ data}"]] },
        { k: "note", t: "Số dư VPoint chưa đủ cho lần đổi này. Chưa có giao dịch nào được tạo. Tích thêm điểm qua nhiệm vụ rồi quay lại bước xác nhận." },
        { k: "cta", items: [
          { t: "Xem nhiệm vụ → G03", primary: true },
          { t: "Xem số dư và lịch sử điểm → S03" },
          { t: "Quay lại chi tiết → V02" },
        ] },
      ],
      "Hết quota": [
        { k: "card", t: "Voucher Vinpearl", sub: "V02 · đổi để sở hữu voucher" },
        { k: "empty", t: "Ưu đãi đã hết quota", sub: "VPoint của bạn không bị trừ." },
        { k: "cta", items: [{ t: "Về danh mục ưu đãi → V01", primary: true }] },
      ],
      "Giá thay đổi": [
        { k: "card", t: "Voucher PNJ", sub: "V02 · đổi để sở hữu voucher" },
        { k: "kv", rows: [
          ["Thay đổi", "Giá đã tăng"],
          ["Giá đổi lúc mở màn", "{chờ data}"],
          ["Giá đổi hiện tại", "{chờ data}"],
          ["Số dư VPoint", "300 VPoint"],
        ] },
        { k: "note", t: "Giá đổi đã thay đổi so với lúc bạn mở màn này. Xem lại trước khi xác nhận." },
        { k: "cta", items: [{ t: "Xác nhận theo giá hiện tại", primary: true }, { t: "Quay lại chi tiết → V02" }] },
      ],
      "Chờ xử lý": [
        { k: "box", h: 120, t: "Đang gửi yêu cầu đổi" },
        { k: "kv", rows: [["Mã giao dịch", "txn #2"], ["Trạng thái", "Chờ xử lý"]] },
        { k: "note", t: "Yêu cầu đang được xử lý. Giữ màn hình, không bấm đổi lại để tránh trùng giao dịch. Kết quả sẽ hiện ở V04." },
      ],
    },
  },
  {
    id: "V04", title: "Kết quả nhận / đổi",
    purpose: "Biết voucher đã được cấp hay đang xử lý, không nhận lặp khi bấm lại.",
    states: {
      "Thành công": [
        { k: "empty", t: "Đã cấp voucher", sub: "Voucher PNJ đã vào ví voucher của bạn." },
        { k: "kv", rows: [["Mã giao dịch", "txn #2"], ["VPoint đã trừ", "{chờ data}"], ["Voucher đã cấp", "Voucher PNJ"]] },
        { k: "note", t: "Sở hữu voucher chưa phải là đã dùng. Đối tác xác nhận khi bạn xuất trình ở V07." },
        { k: "cta", items: [{ t: "Mở voucher → V06", primary: true }, { t: "Về danh mục ưu đãi → V01" }] },
      ],
      "Đang xử lý": [
        { k: "box", h: 120, t: "Đang chờ kết quả · txn #2" },
        { k: "kv", rows: [["Mã giao dịch", "txn #2"], ["Trạng thái", "Đang xử lý"]] },
        { k: "note", t: "Giao dịch chưa có kết quả cuối. Chưa cấp voucher và chưa chốt trừ điểm." },
        { k: "cta", items: [{ t: "Kiểm tra lại trạng thái", primary: true }, { t: "Xem lịch sử đổi → V09" }] },
      ],
      "Thất bại": [
        { k: "empty", t: "Có lỗi xảy ra", sub: "Vui lòng thử lại sau." },
        { k: "kv", rows: [["Mã giao dịch", "txn #2"], ["VPoint", "Không bị trừ"]] },
        { k: "cta", items: [{ t: "Thử lại cùng mã giao dịch", primary: true }, { t: "Gửi yêu cầu hỗ trợ → V10" }] },
      ],
      "Đã nhận trước đó": [
        { k: "empty", t: "Voucher đã có trong ví", sub: "Lần bấm này không tạo giao dịch mới." },
        { k: "kv", rows: [["Mã giao dịch", "txn #2"], ["Voucher đã cấp", "Voucher PNJ"], ["Số lần cấp", "1"]] },
        { k: "note", t: "Giao dịch txn #2 đã được xử lý trước đó, không trừ thêm VPoint." },
        { k: "cta", items: [{ t: "Mở voucher đã có → V06", primary: true }] },
      ],
    },
  },
  {
    id: "V05", title: "Ví voucher",
    purpose: "Quản lý voucher khả dụng, đã dùng, hết hạn và đã hoàn/hủy.",
    states: {
      "Khả dụng": [
        { k: "tabs", items: ["Khả dụng", "Đã dùng", "Hết hạn", "Đã hoàn/hủy"], active: 0 },
        { k: "note", t: "Voucher từ đổi điểm, thưởng nhiệm vụ và quyền lợi hạng đều nằm chung ví này." },
        { k: "list", rows: [
          { t: "Voucher PNJ", sub: "→ V06", meta: "Còn hạn" },
          { t: "Voucher Giovanni", sub: "→ V06", meta: "Sắp hết hạn" },
        ] },
      ],
      "Đã dùng": [
        { k: "tabs", items: ["Khả dụng", "Đã dùng", "Hết hạn", "Đã hoàn/hủy"], active: 1 },
        { k: "list", rows: [
          { t: "Voucher Vinpearl", sub: "Đối tác xác nhận · → V08", meta: "Đã dùng" },
        ] },
        { k: "note", t: "Mỗi dòng ghi lại một lần sử dụng đã được đối tác xác nhận." },
      ],
      "Hết hạn": [
        { k: "tabs", items: ["Khả dụng", "Đã dùng", "Hết hạn", "Đã hoàn/hủy"], active: 2 },
        { k: "list", rows: [{ t: "Voucher Giovanni", sub: "Hết hạn {chờ data}", meta: "Hết hạn" }] },
        { k: "note", t: "Voucher hết hạn không còn xuất trình được và không tự hoàn điểm." },
        { k: "cta", items: [{ t: "Xem ưu đãi khác → V01", primary: true }, { t: "Gửi yêu cầu hỗ trợ → V10" }] },
      ],
      "Đã hoàn/hủy": [
        { k: "tabs", items: ["Khả dụng", "Đã dùng", "Hết hạn", "Đã hoàn/hủy"], active: 3 },
        { k: "list", rows: [{ t: "Voucher Vinpearl", sub: "Giao dịch {chờ data} · → V09", meta: "Đã hoàn" }] },
        { k: "section", t: "Khoản đã hoàn" },
        { k: "kv", rows: [["VPoint đã hoàn", "{chờ data}"], ["Theo giao dịch", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Đối chiếu số dư → S03", primary: true }, { t: "Xem lịch sử đổi → V09" }] },
      ],
      "Danh sách trống": [
        { k: "tabs", items: ["Khả dụng", "Đã dùng", "Hết hạn", "Đã hoàn/hủy"], active: 0 },
        { k: "empty", t: "Chưa có voucher", sub: "Voucher bạn nhận hoặc đổi sẽ xuất hiện tại đây." },
        { k: "cta", items: [{ t: "Xem danh mục ưu đãi → V01", primary: true }] },
      ],
    },
  },
  {
    id: "V06", title: "Chi tiết voucher sở hữu",
    purpose: "Xem mã, hạn dùng, quyền sở hữu, điều kiện và các điểm chấp nhận.",
    states: {
      "Sẵn sàng dùng": [
        { k: "text", t: "Voucher PNJ", size: "title" },
        { k: "kv", rows: [
          ["Chủ sở hữu", "Hội viên hạng GOLD"],
          ["Hạn dùng", "{chờ data}"],
          ["Nguồn", "Đổi bằng VPoint · txn #2"],
          ["Số lần sử dụng còn lại", "{chờ data}"],
          ["Điểm chấp nhận", "Cửa hàng PNJ"],
          ["Địa chỉ áp dụng", "{chờ data}"],
        ] },
        { k: "note", t: "Mã sử dụng chỉ mở ở màn xuất trình. Đối tác là bên xác nhận lần dùng." },
        { k: "cta", items: [{ t: "Xuất trình mã → V07", primary: true }, { t: "Xem điều kiện ưu đãi → V02" }] },
      ],
      "Sắp hết hạn": [
        { k: "text", t: "Voucher Giovanni", size: "title" },
        { k: "box", h: 72, t: "Còn {chờ data} đến hạn dùng" },
        { k: "kv", rows: [["Hạn dùng", "{chờ data}"], ["Số lần sử dụng còn lại", "{chờ data}"]] },
        { k: "note", t: "Sau hạn dùng, voucher không còn xuất trình được và không tự hoàn điểm." },
        { k: "cta", items: [{ t: "Xuất trình mã → V07", primary: true }, { t: "Nhắc tôi trước khi hết hạn" }] },
      ],
      "Hết hạn": [
        { k: "text", t: "Voucher Giovanni", size: "title" },
        { k: "empty", t: "Voucher đã hết hạn", sub: "Không còn xuất trình được." },
        { k: "kv", rows: [["Trạng thái", "Hết hạn"], ["Hết hạn lúc", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Xem ưu đãi khác → V01", primary: true }, { t: "Gửi yêu cầu hỗ trợ → V10" }] },
      ],
      "Đã dùng": [
        { k: "text", t: "Voucher Vinpearl", size: "title" },
        { k: "kv", rows: [
          ["Trạng thái", "Đã dùng"],
          ["Đối tác xác nhận lúc", "{chờ data}"],
          ["Nơi dùng", "{chờ data}"],
        ] },
        { k: "section", t: "Bản ghi lần dùng" },
        { k: "list", rows: [
          { t: "Kết quả chấp nhận của đối tác", sub: "→ V08" },
          { t: "Giao dịch liên quan", sub: "→ V09" },
        ] },
        { k: "cta", items: [{ t: "Về ví voucher → V05", primary: true }] },
      ],
      "Đã bị thu hồi": [
        { k: "text", t: "Voucher Vinpearl", size: "title" },
        { k: "empty", t: "Voucher đã bị thu hồi", sub: "Không còn xuất trình được." },
        { k: "kv", rows: [["Trạng thái", "Đã thu hồi"], ["Lý do", "{chờ data}"], ["Theo giao dịch", "{chờ data}"]] },
        { k: "note", t: "Lý do thu hồi và giao dịch liên quan được ghi theo cùng mã giao dịch." },
        { k: "cta", items: [{ t: "Gửi yêu cầu hỗ trợ → V10", primary: true }, { t: "Xem lịch sử đổi → V09" }] },
      ],
    },
  },
  {
    id: "V07", title: "Xuất trình / dùng voucher",
    purpose: "Chỉ hiển thị mã sử dụng từ voucher sở hữu; cảnh báo trước hành động không đảo ngược.",
    states: {
      "Mã còn hiệu lực": [
        { k: "code", t: "Mã sử dụng voucher", sub: "Voucher PNJ · V06 · không phải QR thẻ hội viên" },
        { k: "kv", rows: [["Hiệu lực mã", "{chờ data}"], ["Số lần dùng còn lại", "{chờ data}"]] },
        { k: "note", t: "Đưa mã cho đối tác quét. Lần sử dụng chỉ được ghi khi đối tác xác nhận và không thể đảo ngược." },
        { k: "cta", items: [{ t: "Làm mới mã", primary: true }, { t: "Về chi tiết voucher → V06" }] },
      ],
      "Mã hết hạn": [
        { k: "empty", t: "Mã đã hết hiệu lực", sub: "Hết hiệu lực lúc {chờ data}. Voucher chưa bị tiêu, lấy mã mới để xuất trình lại." },
        { k: "kv", rows: [["Voucher", "Voucher PNJ"], ["Trạng thái voucher", "Chưa bị tiêu"]] },
        { k: "cta", items: [{ t: "Lấy mã mới", primary: true }, { t: "Về chi tiết voucher → V06" }] },
      ],
      "Offline": [
        { k: "code", t: "Mã đã lưu trên máy", sub: "Voucher PNJ · chưa đồng bộ" },
        { k: "note", t: "Không có mạng. Mã vẫn xuất trình được, nhưng lần sử dụng chỉ ghi nhận sau khi đối tác xác nhận và máy kết nối lại." },
        { k: "kv", rows: [["Đồng bộ gần nhất", "{chờ data}"], ["Trạng thái ghi nhận", "Chưa đồng bộ"]] },
        { k: "section", t: "Khi có mạng trở lại" },
        { k: "list", rows: [
          { t: "Lần dùng được ghi theo xác nhận của đối tác", sub: "→ V08" },
          { t: "Ví voucher cập nhật lại trạng thái", sub: "→ V05" },
        ] },
        { k: "cta", items: [{ t: "Thử kết nối lại", primary: true }] },
      ],
      "Đang xác nhận": [
        { k: "box", h: 180, t: "Đang chờ đối tác xác nhận" },
        { k: "kv", rows: [["Voucher", "Voucher PNJ"], ["Trạng thái", "Đang xác nhận"]] },
        { k: "note", t: "Đối tác đang xác nhận lần sử dụng. Giữ màn hình, không xuất trình lại mã này. Kết quả sẽ hiện ở V08." },
      ],
      "Cần xác thực lại": [
        { k: "box", h: 180, t: "Mã bị che · cần xác thực" },
        { k: "note", t: "Cần xác thực lại trước khi mở mã sử dụng." },
        { k: "kv", rows: [["Voucher", "Voucher PNJ"], ["Lý do", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Xác thực để mở mã", primary: true }, { t: "Về chi tiết voucher → V06" }] },
      ],
    },
  },
  {
    id: "V08", title: "Kết quả chấp nhận",
    purpose: "Xác nhận từ merchant; người dùng biết đã dùng, bị từ chối hay cần chờ.",
    states: {
      "Đã chấp nhận": [
        { k: "empty", t: "Đối tác đã chấp nhận", sub: "Voucher PNJ đã được ghi nhận một lần sử dụng." },
        { k: "kv", rows: [
          ["Voucher", "Voucher PNJ"],
          ["Đối tác xác nhận lúc", "{chờ data}"],
          ["Nơi dùng", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Về ví voucher → V05", primary: true }] },
      ],
      "Bị từ chối": [
        { k: "empty", t: "Đối tác không chấp nhận", sub: "Voucher chưa bị tiêu. Lý do được ghi kèm bên dưới." },
        { k: "kv", rows: [["Voucher", "Voucher PNJ"], ["Lý do", "{chờ data}"], ["Trạng thái voucher", "Chưa bị tiêu"]] },
        { k: "section", t: "Bước tiếp theo" },
        { k: "text", t: "Xuất trình lại nếu đối tác đồng ý → V07." },
        { k: "cta", items: [{ t: "Gửi yêu cầu hỗ trợ → V10", primary: true }] },
      ],
      "Đã dùng trước đó": [
        { k: "empty", t: "Voucher đã dùng trước đó", sub: "Lần xuất trình mới không tạo thêm lần dùng." },
        { k: "kv", rows: [["Voucher", "Voucher Vinpearl"], ["Lần dùng đã ghi", "{chờ data}"], ["Số lần dùng còn lại", "0"]] },
        { k: "note", t: "Bản ghi lần dùng cũ giữ nguyên. Xem lịch sử nếu cần đối chiếu." },
        { k: "cta", items: [{ t: "Xem lịch sử đổi → V09", primary: true }, { t: "Về ví voucher → V05" }] },
      ],
      "Merchant timeout": [
        { k: "empty", t: "Chưa có xác nhận từ đối tác", sub: "Voucher chưa bị tiêu và chưa tính là đã dùng." },
        { k: "kv", rows: [["Voucher", "Voucher PNJ"], ["Trạng thái", "Chờ đối soát"], ["Trạng thái voucher", "Chưa bị tiêu"]] },
        { k: "note", t: "Kết quả cuối do đối tác xác nhận. Kiểm tra lại sau, hoặc gửi yêu cầu để đối soát." },
        { k: "cta", items: [{ t: "Kiểm tra lại trạng thái", primary: true }, { t: "Gửi yêu cầu hỗ trợ → V10" }] },
      ],
    },
  },
  {
    id: "V09", title: "Lịch sử & chi tiết đổi",
    purpose: "Truy vết VPoint đã trừ/hoàn, voucher đã cấp và trạng thái giao dịch.",
    states: {
      "Đã cấp": [
        { k: "tabs", items: ["Tất cả", "Chờ cấp", "Chờ hoàn", "Đã hoàn"], active: 0 },
        { k: "list", rows: [
          { t: "Đổi Voucher PNJ", sub: "txn #2 · đang xem chi tiết", meta: "Đã cấp" },
          { t: "Đổi Voucher Giovanni", sub: "Giao dịch {chờ data}", meta: "Chờ cấp" },
          { t: "Đổi Voucher Vinpearl", sub: "Giao dịch {chờ data}", meta: "Đã hoàn" },
        ] },
        { k: "section", t: "Chi tiết giao dịch txn #2" },
        { k: "kv", rows: [
          ["Mã giao dịch", "txn #2"],
          ["VPoint đã trừ", "{chờ data}"],
          ["Voucher đã cấp", "Voucher PNJ → V06"],
        ] },
        { k: "cta", items: [{ t: "Mở voucher → V06", primary: true }] },
      ],
      "Chờ cấp": [
        { k: "tabs", items: ["Tất cả", "Chờ cấp", "Chờ hoàn", "Đã hoàn"], active: 1 },
        { k: "list", rows: [{ t: "Đổi Voucher Giovanni", sub: "Giao dịch {chờ data}", meta: "Chờ cấp" }] },
        { k: "note", t: "Điểm đã được giữ nhưng voucher chưa cấp. Giao dịch chưa kết thúc." },
        { k: "cta", items: [{ t: "Kiểm tra lại trạng thái → V04", primary: true }] },
      ],
      "Chờ hoàn": [
        { k: "tabs", items: ["Tất cả", "Chờ cấp", "Chờ hoàn", "Đã hoàn"], active: 2 },
        { k: "list", rows: [{ t: "Đổi Voucher Vinpearl", sub: "Giao dịch {chờ data}", meta: "Chờ hoàn" }] },
        { k: "note", t: "Giao dịch đang được đối soát để hoàn điểm theo cùng mã giao dịch." },
        { k: "section", t: "Đang chờ đối soát" },
        { k: "list", rows: [
          { t: "Điểm chưa về số dư khả dụng", sub: "→ S03" },
          { t: "Voucher giữ nguyên trạng thái hiện tại", sub: "→ V06" },
        ] },
        { k: "cta", items: [{ t: "Gửi yêu cầu hỗ trợ → V10", primary: true }] },
      ],
      "Đã hoàn": [
        { k: "tabs", items: ["Tất cả", "Chờ cấp", "Chờ hoàn", "Đã hoàn"], active: 3 },
        { k: "list", rows: [{ t: "Đổi Voucher Vinpearl", sub: "Giao dịch {chờ data}", meta: "Đã hoàn" }] },
        { k: "note", t: "Điểm đã hoàn và voucher bị thu hồi đều ghi kèm lý do, theo cùng mã giao dịch." },
        { k: "kv", rows: [
          ["VPoint đã hoàn", "{chờ data}"],
          ["Voucher", "Đã thu hồi"],
          ["Lý do", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Đối chiếu số dư → S03", primary: true }, { t: "Xem ưu đãi khác → V01" }] },
      ],
    },
  },
  {
    id: "V10", title: "Hỗ trợ voucher",
    purpose: "Gửi yêu cầu theo đúng voucher và giao dịch gặp lỗi.",
    states: {
      "Có thể yêu cầu": [
        { k: "kv", rows: [["Voucher", "Voucher PNJ"], ["Giao dịch đổi", "txn #2"], ["Trạng thái lần dùng", "Chờ đối soát"]] },
        { k: "field", label: "Vấn đề gặp phải" },
        { k: "field", label: "Nội dung" },
        { k: "box", h: 96, t: "Đính kèm ảnh · tuỳ chọn" },
        { k: "cta", items: [{ t: "Gửi yêu cầu", primary: true }] },
      ],
      "Đã gửi": [
        { k: "empty", t: "Đã gửi yêu cầu", sub: "Yêu cầu được gắn với Voucher PNJ và txn #2." },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Gửi lúc", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Về ví voucher → V05", primary: true }] },
      ],
      "Đang xử lý": [
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Voucher", "Voucher PNJ"], ["Trạng thái", "Đang xử lý"]] },
        { k: "section", t: "Diễn biến" },
        { k: "kv", rows: [
          ["Đã tiếp nhận", "{chờ data}"],
          ["Đang đối soát với đối tác", "{chờ data}"],
        ] },
        { k: "note", t: "Trong lúc đối soát, voucher giữ nguyên trạng thái hiện tại." },
        { k: "cta", items: [{ t: "Về ví voucher → V05", primary: true }] },
      ],
      "Đã giải quyết": [
        { k: "kv", rows: [
          ["Mã yêu cầu", "{chờ data}"],
          ["Kết quả", "{chờ data}"],
          ["Áp dụng cho", "txn #2"],
          ["Voucher sau xử lý", "{chờ data} → V06"],
          ["VPoint sau xử lý", "{chờ data} → S03"],
        ] },
        { k: "note", t: "Thay đổi sau xử lý được ghi kèm lý do; số dư và trạng thái voucher cập nhật theo cùng mã giao dịch." },
        { k: "cta", items: [{ t: "Mở voucher → V06", primary: true }, { t: "Đối chiếu số dư → S03" }, { t: "Mở lại yêu cầu" }] },
      ],
    },
  },
]
