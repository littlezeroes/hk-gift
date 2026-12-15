import type { WireScreen } from "../_wire"

/** M01–M10 — Hạng nhân viên. Tư cách · hạng · quyền lợi là ba đối tượng riêng. */
export const membership: WireScreen[] = [
  {
    id: "M01", title: "Liên kết / xác minh nhân viên",
    purpose: "Liên kết tài khoản với nguồn nhân sự/SSO được cấp quyền; chỉ thu thông tin cần thiết.",
    states: {
      "Chưa liên kết": [
        { k: "text", t: "Liên kết tài khoản với nguồn nhân sự để mở quyền lợi nhân viên.", size: "body" },
        { k: "section", t: "Phương thức xác minh" },
        { k: "list", rows: [
          { t: "Đăng nhập SSO nội bộ", sub: "{chờ data}" },
          { t: "Nhập mã nhân viên và xác minh", sub: "{chờ data}" },
        ] },
        { k: "section", t: "Thông tin được dùng" },
        { k: "kv", rows: [["Phạm vi", "{chờ data}"], ["Nơi lưu", "{chờ data}"]] },
        { k: "note", t: "Chỉ thu thập thông tin cần cho việc xác minh tư cách." },
        { k: "cta", items: [{ t: "Bắt đầu liên kết", primary: true }, { t: "Để sau" }] },
      ],
      "Đang xác minh": [
        { k: "box", h: 120, t: "Đang gửi tới nguồn nhân sự" },
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Gửi lúc", "{chờ data}"]] },
        { k: "note", t: "Nguồn nhân sự đang xác minh. Bạn không cần làm gì thêm ở bước này." },
        { k: "section", t: "Tiến trình xác minh" },
        { k: "kv", rows: [
          ["Đã gửi yêu cầu", "Xong"],
          ["Đối chiếu dữ liệu nhân sự", "Đang chạy"],
          ["Cấp tư cách nhân viên", "Chờ"],
        ] },
      ],
      "Đã xác minh": [
        { k: "note", t: "Tư cách đã xác minh. Hạng và quyền lợi được xét riêng theo chính sách." },
        { k: "kv", rows: [
          ["Tư cách", "Nhân viên"],
          ["Đơn vị liên kết", "{chờ data}"],
          ["Lần đồng bộ", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem hồ sơ → M02", primary: true }, { t: "Xem hạng → M03" }] },
      ],
      "Không khớp": [
        { k: "note", t: "Thông tin không khớp với dữ liệu nhân sự nên chưa cấp được tư cách nhân viên." },
        { k: "kv", rows: [["Trường không khớp", "{chờ data}"], ["Nguồn đối chiếu", "{chờ data}"]] },
        { k: "field", label: "Mã nhân viên", value: "{chờ data}" },
        { k: "cta", items: [{ t: "Sửa và xác minh lại", primary: true }, { t: "Gửi yêu cầu xem lại → M10" }] },
      ],
      "Không còn đủ điều kiện": [
        { k: "note", t: "Tài khoản này không thuộc đối tượng được hưởng quyền lợi nhân viên ở thời điểm xác minh." },
        { k: "kv", rows: [["Lý do", "{chờ data}"], ["Hiệu lực tới", "{chờ data}"]] },
        { k: "section", t: "Vẫn dùng được" },
        { k: "list", rows: [
          { t: "Khám phá ưu đãi", sub: "→ V01" },
          { t: "Voucher đã sở hữu", sub: "→ V05" },
        ] },
        { k: "cta", items: [{ t: "Gửi yêu cầu xem lại → M10", primary: true }] },
      ],
    },
  },
  {
    id: "M02", title: "Hồ sơ hội viên nhân viên",
    purpose: "Xem tư cách, đơn vị liên kết, trạng thái quyền lợi và lần đồng bộ; kiểm soát riêng tư.",
    states: {
      "Đang hoạt động": [
        { k: "box", h: 96, t: "Hồ sơ · tên · hạng GOLD" },
        { k: "kv", rows: [
          ["Tư cách", "Nhân viên · đang hoạt động"],
          ["Đơn vị liên kết", "{chờ data}"],
          ["Lần đồng bộ", "{chờ data}"],
        ] },
        { k: "section", t: "Quyền lợi" },
        { k: "list", rows: [
          { t: "Hạng hiện tại", sub: "→ M03", meta: "GOLD" },
          { t: "Quyền lợi theo hạng", sub: "→ M05" },
          { t: "Thẻ hội viên", sub: "→ M07" },
        ] },
        { k: "section", t: "Riêng tư" },
        { k: "list", rows: [
          { t: "Dữ liệu nhân sự được chia sẻ", sub: "→ S06" },
          { t: "Rút đồng ý liên kết", sub: "→ S06" },
        ] },
      ],
      "Cần xác minh lại": [
        { k: "box", h: 96, t: "Hồ sơ · cần xác minh lại" },
        { k: "note", t: "Dữ liệu liên kết đã quá kỳ đồng bộ. Xác minh lại trước khi nhận quyền lợi mới." },
        { k: "kv", rows: [["Lần đồng bộ", "{chờ data}"], ["Kỳ đồng bộ", "{chờ data}"]] },
        { k: "section", t: "Tài sản đã sở hữu vẫn giữ" },
        { k: "list", rows: [
          { t: "Voucher đã nhận", sub: "→ V05" },
          { t: "Vé đã cấp", sub: "→ E06" },
        ] },
        { k: "cta", items: [{ t: "Xác minh lại → M01", primary: true }] },
      ],
      "Tạm dừng": [
        { k: "note", t: "Quyền lợi nhân viên đang tạm dừng. Lịch sử giao dịch của bạn vẫn được giữ nguyên." },
        { k: "kv", rows: [["Trạng thái", "Tạm dừng"], ["Lý do", "{chờ data}"], ["Từ ngày", "{chờ data}"]] },
        { k: "section", t: "Trong thời gian tạm dừng" },
        { k: "list", rows: [
          { t: "Nhận quyền lợi theo hạng", sub: "→ M05", meta: "Tạm dừng" },
          { t: "Thẻ hội viên", sub: "→ M07", meta: "Tạm dừng" },
          { t: "Voucher đã sở hữu", sub: "→ V05", meta: "Vẫn dùng" },
        ] },
        { k: "cta", items: [{ t: "Xem lý do và hiệu lực → M09", primary: true }] },
      ],
      "Đã ngừng": [
        { k: "note", t: "Tư cách nhân viên đã ngừng. Voucher và vé đã nhận được xử lý theo chính sách, không thu hồi hàng loạt." },
        { k: "kv", rows: [["Ngừng từ", "{chờ data}"], ["Lý do", "{chờ data}"]] },
        { k: "section", t: "Tài sản đã phát sinh" },
        { k: "list", rows: [
          { t: "Voucher đã sở hữu", sub: "→ V05", meta: "Theo chính sách" },
          { t: "Vé đã cấp", sub: "→ E06", meta: "Theo chính sách" },
        ] },
        { k: "cta", items: [{ t: "Xem xử lý quyền lợi → M09", primary: true }, { t: "Gửi yêu cầu → M10" }] },
      ],
    },
  },
  {
    id: "M03", title: "Hạng hiện tại", tab: true,
    purpose: "Biết hạng, hiệu lực, kỳ xét và điều kiện giữ/nâng theo chính sách nhân viên.",
    states: {
      "Chưa liên kết → M01": [
        { k: "box", h: 132, t: "Thẻ hạng · chưa xác minh" },
        { k: "note", t: "Cần xác minh tư cách nhân viên để xét hạng. Phần còn lại của ứng dụng không bị chặn." },
        { k: "cta", items: [{ t: "Xác minh nhân viên → M01", primary: true }] },
        { k: "section", t: "Vẫn dùng được" },
        { k: "list", rows: [
          { t: "Ưu đãi", sub: "→ V01" },
          { t: "Vé và đơn của tôi", sub: "→ E06" },
          { t: "Mã của tôi", sub: "→ S09" },
        ] },
      ],
      "Không có hạng": [
        { k: "box", h: 132, t: "Thẻ hội viên · chưa có hạng" },
        { k: "empty", t: "Bạn chưa được xếp hạng", sub: "Tư cách đã xác minh nhưng kỳ xét đầu tiên chưa chạy." },
        { k: "kv", rows: [
          ["Tư cách", "Nhân viên · đã xác minh"],
          ["Kỳ xét gần nhất", "{chờ data}"],
          ["Kỳ xét kế tiếp", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem điều kiện xét hạng → M04", primary: true }] },
      ],
      "Không thuộc đối tượng": [
        { k: "note", t: "Chính sách hạng nhân viên chưa áp dụng cho nhóm đối tượng của bạn." },
        { k: "kv", rows: [["Đối tượng", "{chờ data}"], ["Nguồn chính sách", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Xem ưu đãi dành cho mọi hội viên → V01", primary: true }] },
      ],
      "Có hạng": [
        { k: "box", h: 132, t: "Thẻ hạng GOLD · hiệu lực · kỳ xét" },
        { k: "kv", rows: [
          ["Hạng", "GOLD"],
          ["Hiệu lực", "{chờ data}"],
          ["Kỳ xét", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem điều kiện giữ / nâng hạng → M04", primary: true }] },
        { k: "section", t: "Quyền lợi đang hưởng", action: "Tất cả" },
        { k: "list", rows: [
          { t: "Ưu đãi đối tác", sub: "→ M05", meta: "Đang mở" },
          { t: "Suất vé ưu tiên", sub: "→ M08", meta: "Đang mở" },
        ] },
        { k: "section", t: "Tài sản và mã" },
        { k: "list", rows: [
          { t: "Thẻ hội viên", sub: "→ M07" },
          { t: "Vé và đơn của tôi", sub: "→ E06" },
          { t: "Mã của tôi", sub: "→ S09" },
        ] },
      ],
      "Chờ xét": [
        { k: "box", h: 132, t: "Thẻ hạng GOLD · đang chờ kỳ xét" },
        { k: "note", t: "Hạng đang chờ kỳ xét. Hạng hiện tại vẫn có hiệu lực tới khi có kết quả." },
        { k: "kv", rows: [["Hạng đang giữ", "GOLD"], ["Kỳ xét", "{chờ data}"], ["Công bố kết quả", "{chờ data}"]] },
        { k: "section", t: "Tiến trình kỳ xét" },
        { k: "kv", rows: [
          ["Khóa số liệu kỳ xét", "Xong"],
          ["Đối soát dữ liệu nhân sự", "Đang chạy"],
          ["Công bố hạng kỳ mới", "Chờ"],
        ] },
        { k: "cta", items: [{ t: "Xem tiến trình xét hạng → M04", primary: true }] },
      ],
      "Sắp hết kỳ": [
        { k: "box", h: 132, t: "Thẻ hạng GOLD · sắp hết kỳ" },
        { k: "note", t: "Kỳ hiệu lực của hạng sắp kết thúc. Xem điều kiện giữ hạng trước khi kỳ xét mới chạy." },
        { k: "kv", rows: [["Hết kỳ", "{chờ data}"], ["Điều kiện giữ hạng", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Xem điều kiện giữ hạng → M04", primary: true }] },
      ],
      "Tạm dừng": [
        { k: "box", h: 132, t: "Thẻ hạng · tạm dừng" },
        { k: "note", t: "Hạng đang tạm dừng theo trạng thái tư cách nhân viên. Quyền lợi theo hạng chưa dùng được." },
        { k: "kv", rows: [["Hạng ghi nhận", "GOLD"], ["Trạng thái", "Tạm dừng"], ["Lý do", "{chờ data}"]] },
        { k: "section", t: "Đang tạm dừng" },
        { k: "list", rows: [
          { t: "Quyền lợi theo hạng", sub: "→ M05", meta: "Tạm dừng" },
          { t: "Thẻ hội viên", sub: "→ M07", meta: "Tạm dừng" },
        ] },
        { k: "cta", items: [{ t: "Xem thay đổi tư cách → M09", primary: true }, { t: "Gửi yêu cầu điều chỉnh → M10" }] },
      ],
      "Cần cập nhật": [
        { k: "box", h: 132, t: "Thẻ hạng · dữ liệu cũ" },
        { k: "note", t: "Dữ liệu hạng chưa được đồng bộ lần gần nhất nên có thể chưa đúng." },
        { k: "kv", rows: [["Lần đồng bộ", "{chờ data}"], ["Nguồn", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Đồng bộ lại", primary: true }, { t: "Gửi yêu cầu điều chỉnh → M10" }] },
      ],
    },
  },
  {
    id: "M04", title: "Điều kiện / tiến trình xét hạng",
    purpose: "Hiểu chỉ số đủ điều kiện, dữ liệu chờ duyệt và thời điểm cập nhật.",
    states: {
      "Đang tích lũy": [
        { k: "kv", rows: [["Hạng hiện tại", "GOLD"], ["Kỳ xét", "{chờ data}"], ["Cập nhật", "{chờ data}"]] },
        { k: "section", t: "Chỉ số xét hạng" },
        { k: "box", h: 88, t: "Tiến trình từng chỉ số · {chờ data}/{chờ data}" },
        { k: "kv", rows: [
          ["Chỉ số 1", "Đang tích lũy · {chờ data}"],
          ["Chỉ số 2", "Đang tích lũy · {chờ data}"],
        ] },
        { k: "note", t: "XP và điểm thử thách không tính vào chỉ số xét hạng." },
        { k: "cta", items: [{ t: "Xem điều kiện từng hạng → M06", primary: true }] },
      ],
      "Chờ đối soát": [
        { k: "note", t: "Một phần dữ liệu đang được đối soát nên chưa tính vào kỳ xét. Kết quả đối soát được ghi vào lịch sử hạng." },
        { k: "section", t: "Mục chờ đối soát" },
        { k: "kv", rows: [
          ["Chỉ số 1", "Chờ đối soát"],
          ["Nguồn dữ liệu", "{chờ data}"],
          ["Dự kiến xong", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem lịch sử hạng → M06", primary: true }] },
      ],
      "Đủ điều kiện": [
        { k: "note", t: "Bạn đã đạt điều kiện của kỳ xét. Hạng chỉ đổi khi kỳ xét được chốt." },
        { k: "kv", rows: [["Hạng hiện tại", "GOLD"], ["Kết quả dự kiến", "{chờ data}"], ["Chốt kỳ xét", "{chờ data}"]] },
        { k: "section", t: "Chỉ số xét hạng" },
        { k: "kv", rows: [
          ["Chỉ số 1", "Đạt · {chờ data}"],
          ["Chỉ số 2", "Đạt · {chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem điều kiện từng hạng → M06", primary: true }] },
      ],
      "Chưa đạt": [
        { k: "note", t: "Chưa đạt điều kiện của kỳ xét này. Chính sách giữ hoặc giảm hạng áp dụng khi chốt kỳ." },
        { k: "kv", rows: [
          ["Hạng hiện tại", "GOLD"],
          ["Chốt kỳ xét", "{chờ data}"],
          ["Chỉ số 1", "Chưa đạt · còn thiếu {chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem điều kiện từng hạng → M06", primary: true }] },
      ],
      "Cần giải thích": [
        { k: "note", t: "Bạn có thể yêu cầu giải thích vì sao một chỉ số chưa được ghi nhận." },
        { k: "kv", rows: [
          ["Chỉ số 1", "Không ghi nhận"],
          ["Thời điểm ghi nhận", "{chờ data}"],
        ] },
        { k: "field", label: "Chỉ số cần xem lại", value: "{chờ data}" },
        { k: "cta", items: [{ t: "Gửi yêu cầu điều chỉnh → M10", primary: true }] },
      ],
    },
  },
  {
    id: "M05", title: "Quyền lợi theo hạng",
    purpose: "Xem quyền lợi đang được hưởng, giới hạn và nơi sử dụng.",
    states: {
      "Đủ điều kiện": [
        { k: "kv", rows: [["Hạng", "GOLD"], ["Hiệu lực", "{chờ data}"]] },
        { k: "chips", items: ["Tất cả", "Ưu đãi", "Suất vé"], active: 0 },
        { k: "list", rows: [
          { t: "Ưu đãi PNJ", sub: "→ M08", meta: "Còn lượt" },
          { t: "Ưu đãi Giovanni", sub: "→ M08", meta: "Còn lượt" },
          { t: "Suất vé 8Wonder Winter Festival", sub: "→ M08", meta: "Còn lượt" },
        ] },
        { k: "note", t: "Quyền lợi được kiểm tra lại ở thời điểm nhận hoặc mua." },
      ],
      "Đã dùng quota": [
        { k: "kv", rows: [["Hạng", "GOLD"], ["Kỳ tính lượt", "{chờ data}"]] },
        { k: "list", rows: [
          { t: "Ưu đãi PNJ", sub: "Đã dùng {chờ data}/{chờ data}", meta: "Hết lượt" },
          { t: "Ưu đãi Giovanni", sub: "→ M08", meta: "Còn lượt" },
        ] },
        { k: "note", t: "Một số quyền lợi đã dùng hết lượt trong kỳ này. Lượt mới mở theo kỳ tính lượt." },
        { k: "cta", items: [{ t: "Xem voucher đã nhận → V05", primary: true }] },
      ],
      "Chưa mở": [
        { k: "kv", rows: [["Hạng", "GOLD"], ["Mở từ", "{chờ data}"]] },
        { k: "list", rows: [
          { t: "Ưu đãi Vinpearl", sub: "Mở từ {chờ data}", meta: "Chưa mở" },
          { t: "Suất vé 8Wonder Winter Festival", sub: "Mở từ {chờ data}", meta: "Chưa mở" },
        ] },
        { k: "note", t: "Quyền lợi chưa tới thời điểm mở nên chưa nhận được." },
      ],
      "Đã hết hiệu lực": [
        { k: "empty", t: "Không còn quyền lợi đang mở", sub: "Voucher đã nhận trước đó vẫn nằm trong ví của bạn." },
        { k: "kv", rows: [["Hạng", "GOLD"], ["Hết hiệu lực", "{chờ data}"], ["Kỳ xét tiếp theo", "{chờ data}"]] },
        { k: "note", t: "Kỳ hiệu lực của nhóm quyền lợi này đã kết thúc." },
        { k: "cta", items: [{ t: "Mở ví voucher → V05", primary: true }, { t: "Xem kỳ xét → M04" }] },
      ],
    },
  },
  {
    id: "M06", title: "So sánh / lịch sử hạng",
    purpose: "So điều kiện và giá trị thật; truy vết thay đổi hạng, hiệu lực và lý do.",
    states: {
      "Nâng hạng": [
        { k: "tabs", items: ["So sánh", "Lịch sử"], active: 1 },
        { k: "kv", rows: [["Thay đổi", "Nâng hạng"], ["Hạng mới", "GOLD"], ["Hiệu lực từ", "{chờ data}"]] },
        { k: "section", t: "Mốc trong lịch sử hạng" },
        { k: "kv", rows: [
          ["Nâng hạng lên GOLD", "Kỳ xét {chờ data}"],
          ["Hạng trước đó", "{chờ data}"],
        ] },
        { k: "note", t: "Quyền lợi của hạng GOLD mở từ ngày hiệu lực." },
        { k: "cta", items: [{ t: "Xem quyền lợi hạng GOLD → M05", primary: true }] },
      ],
      "Giữ hạng": [
        { k: "tabs", items: ["So sánh", "Lịch sử"], active: 0 },
        { k: "kv", rows: [["Kết quả kỳ xét", "Giữ hạng"], ["Hạng", "GOLD"], ["Kỳ tiếp theo", "{chờ data}"]] },
        { k: "section", t: "So điều kiện từng hạng" },
        { k: "box", h: 180, t: "Bảng so sánh điều kiện · quyền lợi · giới hạn · {chờ data}" },
        { k: "note", t: "Giá trị quyền lợi so theo chính sách, không quy đổi sang VPoint." },
        { k: "cta", items: [{ t: "Xem điều kiện xét hạng → M04", primary: true }] },
      ],
      "Điều chỉnh": [
        { k: "tabs", items: ["So sánh", "Lịch sử"], active: 1 },
        { k: "kv", rows: [
          ["Kết quả kỳ xét", "Điều chỉnh"],
          ["Lý do điều chỉnh", "{chờ data}"],
          ["Thời điểm", "{chờ data}"],
          ["Kết quả trước khi điều chỉnh", "GOLD"],
        ] },
        { k: "note", t: "Hạng đã được điều chỉnh sau đối soát. Bút toán điều chỉnh có lý do kèm theo." },
        { k: "cta", items: [{ t: "Yêu cầu xem lại → M10", primary: true }] },
      ],
      "Hết hiệu lực": [
        { k: "tabs", items: ["So sánh", "Lịch sử"], active: 1 },
        { k: "kv", rows: [
          ["Hạng gần nhất", "GOLD"],
          ["Kỳ xét gần nhất", "{chờ data}"],
          ["Hết hiệu lực", "{chờ data}"],
          ["Lý do", "{chờ data}"],
        ] },
        { k: "note", t: "Hạng hết hiệu lực không xóa voucher và vé đã sở hữu." },
        { k: "cta", items: [{ t: "Xem điều kiện xét hạng → M04", primary: true }] },
      ],
    },
  },
  {
    id: "M07", title: "Thẻ / mã hội viên",
    purpose: "Xuất trình đúng thẻ có hiệu lực; không dùng mã này thay voucher hoặc vé sự kiện.",
    states: {
      "Hoạt động": [
        { k: "code", t: "QR thẻ hội viên", sub: "Hạng GOLD · hiệu lực {chờ data}" },
        { k: "kv", rows: [["Tư cách", "Nhân viên"], ["Hạng", "GOLD"], ["Hiệu lực", "{chờ data}"]] },
        { k: "note", t: "Mã này chỉ xác nhận tư cách hội viên. Dùng voucher hay vé cần mã riêng." },
        { k: "cta", items: [{ t: "Mã của tôi → S09" }] },
      ],
      "Cần xác thực lại": [
        { k: "box", h: 180, t: "Mã bị che · chờ xác thực" },
        { k: "note", t: "Cần xác thực lại trước khi hiển thị mã thẻ hội viên." },
        { k: "kv", rows: [
          ["Phương thức xác thực", "{chờ data}"],
          ["Lần xác thực gần nhất", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xác thực lại", primary: true }] },
      ],
      "Tạm dừng": [
        { k: "box", h: 180, t: "Thẻ không hiển thị mã" },
        { k: "note", t: "Thẻ hội viên đang tạm dừng nên chưa xuất trình được." },
        { k: "kv", rows: [["Trạng thái", "Tạm dừng"], ["Lý do", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Yêu cầu khôi phục thẻ → M10", primary: true }, { t: "Xem lý do → M09" }] },
      ],
      "Đã ngừng": [
        { k: "empty", t: "Thẻ hội viên đã ngừng hiệu lực", sub: "Mã cũ không còn dùng được tại đối tác." },
        { k: "kv", rows: [["Ngừng từ", "{chờ data}"], ["Lý do", "{chờ data}"]] },
        { k: "section", t: "Mã khác của bạn" },
        { k: "list", rows: [
          { t: "Voucher sở hữu", sub: "→ V05" },
          { t: "Vé đã cấp", sub: "→ E06" },
        ] },
        { k: "cta", items: [{ t: "Yêu cầu khôi phục thẻ → M10", primary: true }] },
      ],
    },
  },
  {
    id: "M08", title: "Chi tiết quyền lợi",
    purpose: "Nhận ưu đãi hoặc suất vé với eligibility snapshot và dẫn tới module sở hữu.",
    states: {
      "Có thể nhận": [
        { k: "card", t: "Ưu đãi PNJ", sub: "Quyền lợi hạng GOLD", meta: "Còn lượt" },
        { k: "kv", rows: [
          ["Điều kiện", "Hạng GOLD"],
          ["Giới hạn", "{chờ data}"],
          ["Kiểm tra lúc", "{chờ data}"],
        ] },
        { k: "note", t: "Điều kiện được kiểm tra lại khi xác nhận nhận. Voucher nhận được vào ví chung → V05." },
        { k: "cta", items: [{ t: "Nhận ưu đãi → V03", primary: true }, { t: "Xem điều kiện ưu đãi → V02" }] },
      ],
      "Hết quota": [
        { k: "card", t: "Suất vé 8Wonder Winter Festival", sub: "Quyền lợi hạng GOLD", meta: "Hết lượt" },
        { k: "kv", rows: [["Lượt đã dùng", "{chờ data}/{chờ data}"], ["Kỳ tính lượt", "{chờ data}"]] },
        { k: "note", t: "Suất ưu tiên theo hạng đã hết. Bạn vẫn mua được theo đường thông thường nếu chính sách cho phép." },
        { k: "section", t: "Đường khác" },
        { k: "list", rows: [
          { t: "Quyền lợi còn lượt", sub: "→ M05" },
          { t: "Kỳ tính lượt kế tiếp", sub: "→ M04" },
        ] },
        { k: "cta", items: [{ t: "Mở sự kiện → E02", primary: true }] },
      ],
      "Đã nhận": [
        { k: "card", t: "Ưu đãi Giovanni", sub: "Quyền lợi hạng GOLD", meta: "Đã nhận" },
        { k: "kv", rows: [["Nhận lúc", "{chờ data}"], ["Mã giao dịch", "{chờ data}"]] },
        { k: "section", t: "Tài sản đã nhận" },
        { k: "list", rows: [
          { t: "Voucher Giovanni trong ví", sub: "→ V06", meta: "Còn hiệu lực" },
          { t: "Lịch sử đổi", sub: "→ V09" },
        ] },
        { k: "note", t: "Quyền lợi này đã nhận một lần. Bấm lại không cấp thêm voucher." },
        { k: "cta", items: [{ t: "Mở voucher của tôi → V05", primary: true }] },
      ],
      "Không còn đủ điều kiện": [
        { k: "card", t: "Ưu đãi Vinpearl", sub: "Quyền lợi hạng GOLD", meta: "Không đủ điều kiện" },
        { k: "note", t: "Tư cách hoặc hạng đã thay đổi so với lúc quyền lợi được hiển thị." },
        { k: "kv", rows: [
          ["Điều kiện yêu cầu", "{chờ data}"],
          ["Trạng thái hiện tại", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Kiểm tra tư cách → M02", primary: true }, { t: "Gửi yêu cầu điều chỉnh → M10" }] },
      ],
    },
  },
  {
    id: "M09", title: "Thay đổi tư cách / hiệu lực",
    purpose: "Giải thích quyền lợi khi đổi đơn vị, nghỉ việc hoặc dữ liệu nhân sự thay đổi.",
    states: {
      "Đổi đơn vị": [
        { k: "note", t: "Quyền lợi áp theo đơn vị mới từ ngày hiệu lực. Hạng được xét lại ở kỳ xét kế tiếp." },
        { k: "kv", rows: [
          ["Thay đổi", "Đổi đơn vị"],
          ["Đơn vị trước", "{chờ data}"],
          ["Đơn vị mới", "{chờ data}"],
          ["Hiệu lực từ", "{chờ data}"],
        ] },
        { k: "cta", items: [{ t: "Xem quyền lợi mới → M05", primary: true }] },
      ],
      "Chờ cập nhật": [
        { k: "box", h: 88, t: "Đang chờ dữ liệu nhân sự mới" },
        { k: "note", t: "Thay đổi đã ghi nhận, dữ liệu nhân sự chưa cập nhật xong. Quyền lợi giữ nguyên trong thời gian chờ." },
        { k: "section", t: "Tiến trình cập nhật" },
        { k: "kv", rows: [
          ["Nhận yêu cầu thay đổi", "Xong"],
          ["Cập nhật dữ liệu nhân sự", "Đang chờ"],
          ["Áp quyền lợi mới", "Chờ"],
        ] },
      ],
      "Tạm dừng": [
        { k: "note", t: "Tư cách đang tạm dừng nên quyền lợi mới chưa nhận được." },
        { k: "kv", rows: [["Tạm dừng từ", "{chờ data}"], ["Lý do", "{chờ data}"], ["Dự kiến xem lại", "{chờ data}"]] },
        { k: "section", t: "Trong thời gian tạm dừng" },
        { k: "list", rows: [
          { t: "Nhận quyền lợi theo hạng", sub: "→ M05", meta: "Tạm dừng" },
          { t: "Voucher đã sở hữu", sub: "→ V05", meta: "Vẫn dùng" },
        ] },
        { k: "cta", items: [{ t: "Gửi yêu cầu → M10", primary: true }] },
      ],
      "Ngừng tư cách": [
        { k: "note", t: "Tư cách nhân viên đã ngừng. Hạng và quyền lợi theo hạng không còn hiệu lực. Voucher và vé đã nhận được xử lý theo chính sách." },
        { k: "kv", rows: [["Ngừng từ", "{chờ data}"], ["Lý do", "{chờ data}"]] },
        { k: "section", t: "Đã ngừng theo tư cách" },
        { k: "list", rows: [
          { t: "Thẻ hội viên", sub: "→ M07", meta: "Ngừng" },
          { t: "Quyền lợi theo hạng", sub: "→ M05", meta: "Ngừng" },
        ] },
        { k: "section", t: "Tài sản đã sở hữu" },
        { k: "list", rows: [
          { t: "Voucher đã sở hữu", sub: "→ V05", meta: "Theo chính sách" },
          { t: "Vé đã cấp", sub: "→ E06", meta: "Theo chính sách" },
        ] },
        { k: "cta", items: [{ t: "Gửi yêu cầu → M10", primary: true }] },
      ],
      "Có quyền lợi đã sở hữu": [
        { k: "note", t: "Tài sản đã phát sinh được xử lý riêng với tư cách nhân viên, không thu hồi hàng loạt." },
        { k: "section", t: "Tài sản đang giữ" },
        { k: "list", rows: [
          { t: "Voucher PNJ", sub: "→ V06", meta: "Còn hiệu lực" },
          { t: "Vé 8Wonder Winter Festival", sub: "→ E07", meta: "Đã cấp" },
          { t: "300 VPoint", sub: "→ S03", meta: "Khả dụng" },
        ] },
        { k: "kv", rows: [["Cách xử lý tài sản", "{chờ data}"], ["Áp dụng từ", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Gửi yêu cầu → M10", primary: true }] },
      ],
    },
  },
  {
    id: "M10", title: "Yêu cầu điều chỉnh hạng / tư cách",
    purpose: "Gửi yêu cầu gắn hồ sơ và kỳ xét; theo dõi phản hồi.",
    states: {
      "Đã gửi": [
        { k: "kv", rows: [
          ["Mã yêu cầu", "{chờ data}"],
          ["Trạng thái", "Đã gửi"],
          ["Hồ sơ", "Nhân viên · GOLD"],
          ["Kỳ xét", "{chờ data}"],
        ] },
        { k: "field", label: "Nội dung yêu cầu", value: "{chờ data}" },
        { k: "note", t: "Yêu cầu đã gửi và được gắn với hồ sơ cùng kỳ xét của bạn." },
        { k: "cta", items: [{ t: "Theo dõi phản hồi", primary: true }] },
      ],
      "Chờ xử lý": [
        { k: "kv", rows: [["Mã yêu cầu", "{chờ data}"], ["Trạng thái", "Chờ xử lý"], ["Tiếp nhận", "{chờ data}"]] },
        { k: "section", t: "Tiến trình xử lý" },
        { k: "kv", rows: [
          ["Đã tiếp nhận", "Xong"],
          ["Đơn vị nhân sự xem xét", "Đang chờ"],
          ["Cập nhật hạng / tư cách", "Chờ"],
        ] },
        { k: "note", t: "Đơn vị xét hạng xử lý yêu cầu. Hạng chỉ đổi khi có kết quả." },
      ],
      "Cần bổ sung": [
        { k: "kv", rows: [
          ["Mã yêu cầu", "{chờ data}"],
          ["Trạng thái", "Cần bổ sung"],
          ["Mục còn thiếu", "{chờ data}"],
        ] },
        { k: "note", t: "Yêu cầu cần thêm thông tin để xem xét tiếp." },
        { k: "field", label: "Thông tin bổ sung", value: "{chờ data}" },
        { k: "box", h: 100, t: "Tệp đính kèm · {chờ data}" },
        { k: "cta", items: [{ t: "Gửi bổ sung", primary: true }] },
      ],
      "Đã giải quyết": [
        { k: "kv", rows: [
          ["Mã yêu cầu", "{chờ data}"],
          ["Trạng thái", "Đã giải quyết"],
          ["Kết quả xử lý", "{chờ data}"],
          ["Hiệu lực từ", "{chờ data}"],
        ] },
        { k: "note", t: "Yêu cầu đã được xử lý xong. Kết quả là quyết định chấp nhận hoặc từ chối của đơn vị xét hạng, kèm ngày bắt đầu hiệu lực." },
        { k: "section", t: "Thay đổi áp dụng" },
        { k: "list", rows: [
          { t: "Hạng hiện tại", sub: "→ M03" },
          { t: "Lịch sử hạng", sub: "→ M06" },
        ] },
        { k: "cta", items: [{ t: "Mở lại yêu cầu" }] },
      ],
    },
  },
]
