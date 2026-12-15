import type { WireScreen } from "../_wire"

/**
 * Mở Cửa Tết 2027 — wireframe trắng đen.
 *
 * Nguồn: poster chiến dịch + mục 1.3.2 PRD. Mỗi màn liệt kê ĐỦ trạng thái, kể cả
 * những trạng thái bản dựng đang thiếu (trước ngày mở, hết chiến dịch, lỗi, rỗng,
 * chuỗi đứt) — đây là chỗ chốt chữ trước khi phủ lớp hình lên.
 *
 * Cấu trúc rút từ bản复盘 của Kuaishou (sảnh 3 tầng: đỉnh lợi ích → giữa tiêu điểm
 * → đáy thao tác, tối đa 3 nút ở vùng đáy) và 回字布局 của Baidu MEUX (đúng một nút
 * primary). Nhiệm vụ, thể lệ, chi tiết cửa mở bằng half-sheet để mọi lối ≤ 2 bước,
 * nên chỉ có 3 trang thật: T01 sảnh · T02 màn chơi · T03 thanh mùa.
 *
 * Số chưa chốt ghi {chờ data}, không tự đặt.
 */

const FIVE_GATES = [
  { t: "01 Đủ Đầy", meta: "0/3", state: "open" as const },
  { t: "02 Lăn Bánh", meta: "22/01", state: "locked" as const },
  { t: "03 An Cư", meta: "29/01", state: "locked" as const },
  { t: "04 Vui Hội", meta: "05/02", state: "locked" as const },
  { t: "05 Du Xuân", meta: "12/02", state: "locked" as const },
]

const DOCK = [
  { t: "Túi Lộc", meta: "12 vật phẩm" },
  { t: "Mã dự thưởng", meta: "3/8" },
  { t: "Thể lệ", meta: "27 giải" },
]

export const tet: WireScreen[] = [
  {
    id: "T01",
    title: "Sảnh Tết",
    purpose: "Người chơi mở app, biết ngay mình đang ở cấp nào, còn mấy lượt, chuỗi còn giữ được không, rồi vào cửa của tuần.",
    states: {
      "Ngày thường": [
        { k: "text", t: "Mở Cửa Tết", size: "title" },
        { k: "text", t: "Khám phá 5 cửa · 15/01 – 25/02", size: "caption" },
        { k: "hud", items: [{ t: "Cấp 12", bar: 40 }, { t: "3 lượt" }, { t: "Chuỗi 4" }, { t: "Thẻ giữ chuỗi ×1" }] },
        { k: "hero", t: "Dê Lộc", say: "Cửa đề xuất: Đủ Đầy" },
        { k: "gates", items: FIVE_GATES },
        { k: "cta", items: [{ t: "Chơi hôm nay · 3 lượt", primary: true }] },
        { k: "dock", items: DOCK },
        { k: "note", t: "Bốn chip ở tầng đỉnh đều bấm được: cấp mở T03, lượt mở sheet thêm lượt, chuỗi mở sheet giải thích đóng băng, Băng Lộc mở xác nhận tiêu thẻ." },
      ],
      "Hết lượt": [
        { k: "hud", items: [{ t: "Cấp 12", bar: 40 }, { t: "0 lượt" }, { t: "Chuỗi 5" }, { t: "Thẻ giữ chuỗi ×1" }] },
        { k: "hero", t: "Dê Lộc", say: "Đã hết lượt hôm nay. Lượt chơi mới được cấp vào {chờ data}." },
        { k: "gates", items: FIVE_GATES },
        { k: "cta", items: [{ t: "Xem Thanh mùa Tết" }] },
        { k: "dock", items: DOCK },
      ],
      "Trước ngày mở": [
        { k: "text", t: "Mở Cửa Tết", size: "title" },
        { k: "hero", t: "Dê Lộc" },
        { k: "empty", t: "Chiến dịch bắt đầu ngày 15/01/2027", sub: "5 cửa mở dần theo tuần, mỗi cửa có 3 màn chơi." },
        { k: "cta", items: [{ t: "Xem thể lệ" }] },
      ],
      "Chuỗi đứt": [
        { k: "hud", items: [{ t: "Cấp 12", bar: 40 }, { t: "3 lượt" }, { t: "Chuỗi 0" }, { t: "Thẻ giữ chuỗi ×1" }] },
        { k: "hero", t: "Dê Lộc", say: "Chuỗi ngày chơi đã bị gián đoạn. Dùng 1 thẻ giữ chuỗi để nối lại, mỗi tuần chỉ được dùng 1 lần." },
        { k: "cta", items: [{ t: "Dùng thẻ giữ chuỗi", primary: true }, { t: "Để sau" }] },
        { k: "gates", items: FIVE_GATES },
        { k: "dock", items: DOCK },
      ],
      "Xong 5 cửa": [
        { k: "hud", items: [{ t: "Cấp 30", bar: 100 }, { t: "3 lượt" }, { t: "Chuỗi 21" }] },
        { k: "hero", t: "Dê Lộc", say: "Đã hoàn thành 5 cửa" },
        { k: "gates", items: FIVE_GATES.map(g => ({ ...g, meta: "3/3", state: "done" as const })) },
        { k: "note", t: "Đã hoàn thành 5 cửa. Quay thưởng ngày 26/02/2027." },
        { k: "cta", items: [{ t: "Xem mã dự thưởng", primary: true }] },
        { k: "dock", items: DOCK },
      ],
      "Đã kết thúc": [
        { k: "text", t: "Mở Cửa Tết", size: "title" },
        { k: "empty", t: "Chiến dịch đã kết thúc ngày 25/02/2027", sub: "Không thể tiếp tục chơi hoặc tích lũy mã dự thưởng." },
        { k: "cta", items: [{ t: "Xem mã dự thưởng", primary: true }, { t: "Xem kết quả quay thưởng" }] },
      ],
    },
  },

  {
    id: "T02",
    title: "Màn chơi",
    purpose: "Một việc duy nhất trong 2–3 phút: chọn đủ số mục rồi nhận Lộc.",
    states: {
      "Chọn từ mẫu": [
        { k: "text", t: "Giỏ Tết nhà bạn", size: "title" },
        { k: "text", t: "Chọn 3 món cho giỏ Tết", size: "body" },
        { k: "text", t: "Đã chọn 1/3", size: "caption" },
        { k: "chips", items: ["Bánh chưng", "Mứt gừng", "Trà sen", "Hạt dưa", "Giò lụa", "Rượu nếp"], active: 0 },
        { k: "cta", items: [{ t: "Chọn đủ 3 món" }] },
        { k: "note", t: "Hoàn thành màn này nhận {chờ data} Lộc và vật phẩm Giỏ Tết sơn mài." },
      ],
      "Tìm trên cảnh": [
        { k: "text", t: "Đi quanh sa bàn", size: "title" },
        { k: "text", t: "Tìm 4 khu trên sa bàn Đảo Ngọc", size: "body" },
        { k: "text", t: "Đã tìm 2/4", size: "caption" },
        { k: "box", h: 240, t: "cảnh sa bàn, 5 điểm chạm" },
        { k: "cta", items: [{ t: "Chọn đủ 4 khu" }] },
      ],
      "Đủ điều kiện": [
        { k: "text", t: "Giỏ Tết nhà bạn", size: "title" },
        { k: "text", t: "Đã chọn 3/3", size: "caption" },
        { k: "chips", items: ["Bánh chưng", "Trà sen", "Giò lụa"], active: 0 },
        { k: "cta", items: [{ t: "Nhận {chờ data} Lộc", primary: true }] },
      ],
      "Đang lưu": [
        { k: "text", t: "Đang lưu kết quả…", size: "title" },
        { k: "box", h: 160, t: "khóa thao tác, không rời màn" },
      ],
      Lỗi: [
        { k: "empty", t: "Có lỗi xảy ra", sub: "Vui lòng thử lại sau." },
        { k: "cta", items: [{ t: "Thử lại", primary: true }, { t: "Về sảnh" }] },
        { k: "note", t: "Không báo mất lượt hay mất quà khi chưa xác định được kết quả." },
      ],
    },
  },

  {
    id: "T03",
    title: "Thanh mùa Tết",
    purpose: "Xem tiến trình 30 cấp, mở các Hộp Lộc còn chờ, và biết còn thiếu điều kiện nào để lấy mã.",
    states: {
      "Đang tích": [
        { k: "hud", items: [{ t: "Cấp 12", bar: 40 }, { t: "40/100 Lộc tới cấp 13" }] },
        { k: "box", h: 56, t: "đường 30 cấp · 3 cổng vé ở cấp 10 · 20 · 30" },
        { k: "section", t: "Tiến trình 5 cửa" },
        { k: "list", rows: [
          { t: "01 Đủ Đầy", meta: "3/3" },
          { t: "02 Lăn Bánh", meta: "1/3" },
          { t: "03 An Cư", sub: "Mở 29/01", meta: "khoá" },
          { t: "04 Vui Hội", sub: "Mở 05/02", meta: "khoá" },
          { t: "05 Du Xuân", sub: "Mở 12/02", meta: "khoá" },
        ] },
        { k: "section", t: "Mốc trong mùa" },
        { k: "kv", rows: [["Cấp 10 · 20 · 30", "1/3 mã"], ["Hoàn thành 5 cửa", "Chưa hoàn thành"], ["Tổng Lộc đã tích", "1.140 Lộc"]] },
      ],
      "Có hộp chờ mở": [
        { k: "hud", items: [{ t: "Cấp 14", bar: 70 }] },
        { k: "note", t: "Có 2 Hộp Lộc chưa mở." },
        { k: "cta", items: [{ t: "Mở Hộp Lộc cấp 13", primary: true }, { t: "Mở Hộp Lộc cấp 14" }] },
        { k: "box", h: 56, t: "đường 30 cấp" },
      ],
      "Cấp 30": [
        { k: "hud", items: [{ t: "Cấp 30", bar: 100 }] },
        { k: "note", t: "Đã đạt cấp tối đa. Đã nhận đủ 3 mã dự thưởng từ mốc cấp." },
        { k: "cta", items: [{ t: "Xem mã dự thưởng", primary: true }] },
      ],
    },
  },

  {
    id: "T04",
    title: "Chi tiết cửa",
    purpose: "Xem 3 màn của cửa, bộ vật phẩm đang thiếu, và một hành động thật của thương hiệu.",
    states: {
      "Đang mở": [
        { k: "sheet", t: "T01 Sảnh Tết" },
        { k: "text", t: "01 Đủ Đầy · VinClub & VinPay", size: "title" },
        { k: "text", t: "Khám phá ưu đãi sắm Tết · 1/3 màn", size: "caption" },
        { k: "list", rows: [
          { t: "Quyền lợi của bạn", sub: "Mở 3 quyền lợi hội viên bạn đang có", meta: "Đã hoàn thành" },
          { t: "Giỏ Tết nhà bạn", sub: "Chọn 3 món cho giỏ Tết", meta: "+{chờ data} Lộc" },
          { t: "Trả bằng VPoint", sub: "Chọn cách thanh toán cho giỏ Tết", meta: "Khoá" },
        ] },
        { k: "section", t: "Vật phẩm trang trí của cửa" },
        { k: "chips", items: ["Phong bao Đủ Đầy", "Giỏ Tết sơn mài", "Thẻ lộc VinPay"], active: 0 },
        { k: "section", t: "Thông tin dịch vụ" },
        { k: "card", t: "Khám phá cách sử dụng VPoint", sub: "Không bắt buộc mua hàng. Phần thưởng trong game không phụ thuộc vào việc này.", cta: "Xem chi tiết" },
      ],
      "Cửa khoá": [
        { k: "sheet", t: "T01 Sảnh Tết" },
        { k: "text", t: "03 An Cư · Vinhomes", size: "title" },
        { k: "empty", t: "Cửa này chưa đến tuần mở", sub: "Mở ngày 29/01. Mỗi tuần mở thêm một cửa." },
        { k: "note", t: "Cửa khoá vẫn hiện trên sảnh để người chơi đọc được lộ trình 5 tuần." },
      ],
      "Xong cửa": [
        { k: "sheet", t: "T01 Sảnh Tết" },
        { k: "text", t: "01 Đủ Đầy · Đã hoàn thành", size: "title" },
        { k: "kv", rows: [["Màn chơi", "3/3"], ["Vật phẩm trang trí", "3/3"]] },
        { k: "cta", items: [{ t: "Sang cửa 02 Lăn Bánh", primary: true }] },
      ],
    },
  },

  {
    id: "T05",
    title: "Mở Hộp Lộc",
    purpose: "Khoảnh khắc nhận thưởng của mỗi lần lên cấp. Một nhịp chờ rồi hiện đúng một phần thưởng.",
    states: {
      "Chưa mở": [
        { k: "sheet", t: "T01 Sảnh Tết hoặc T03 Thanh mùa Tết" },
        { k: "text", t: "Hộp Lộc cấp 13", size: "title" },
        { k: "box", h: 180, t: "hộp đóng" },
        { k: "cta", items: [{ t: "Mở Hộp Lộc", primary: true }] },
      ],
      "Đang mở": [
        { k: "text", t: "Đang mở Hộp Lộc…", size: "title" },
        { k: "box", h: 180, t: "hộp đang mở" },
      ],
      "Ra voucher": [
        { k: "box", h: 180, t: "hộp mở" },
        { k: "text", t: "Voucher {chờ data}", size: "title" },
        { k: "text", t: "Voucher được cấp theo nhóm hội viên và hạn mức.", size: "body" },
        { k: "cta", items: [{ t: "Xem trong Túi Lộc", primary: true }, { t: "Về sảnh" }] },
      ],
      "Ra vật phẩm": [
        { k: "box", h: 180, t: "hộp mở" },
        { k: "text", t: "Đèn lồng sơn mài", size: "title" },
        { k: "text", t: "Vật phẩm trang trí · đã lưu vào Túi Lộc", size: "caption" },
        { k: "cta", items: [{ t: "Về sảnh", primary: true }] },
      ],
      Lỗi: [
        { k: "empty", t: "Có lỗi xảy ra", sub: "Vui lòng thử lại sau." },
        { k: "cta", items: [{ t: "Thử lại", primary: true }] },
        { k: "note", t: "Chưa trừ Hộp Lộc khi chưa xác định được kết quả mở." },
      ],
    },
  },

  {
    id: "T06",
    title: "Túi Lộc",
    purpose: "Nơi giữ vật phẩm trang trí và voucher đã nhận.",
    states: {
      "Có vật phẩm": [
        { k: "sheet", t: "T01 Sảnh Tết" },
        { k: "tabs", items: ["Vật phẩm trang trí", "Voucher"], active: 0 },
        { k: "chips", items: ["Phong bao Đủ Đầy", "Giỏ Tết sơn mài", "Mô hình xe mini", "Mảnh sa bàn"], active: 0 },
        { k: "section", t: "Bộ sưu tập theo cửa" },
        { k: "kv", rows: [["01 Đủ Đầy", "3/3"], ["02 Lăn Bánh", "1/3"], ["03 An Cư", "0/3"]] },
      ],
      "Tab voucher": [
        { k: "tabs", items: ["Vật phẩm trang trí", "Voucher"], active: 1 },
        { k: "list", rows: [
          { t: "Voucher {chờ data}", sub: "Hạn sử dụng {chờ data}", meta: "Chưa dùng" },
          { t: "Voucher {chờ data}", sub: "Nơi sử dụng {chờ data}", meta: "Đã sử dụng" },
        ] },
        { k: "note", t: "Voucher được cấp theo nhóm hội viên và hạn mức. Xem điều kiện và nơi sử dụng trong VinClub." },
      ],
      "Chưa có gì": [
        { k: "sheet", t: "T01 Sảnh Tết" },
        { k: "empty", t: "Chưa có vật phẩm trang trí", sub: "Tích Lộc để lên cấp và mở Hộp Lộc." },
        { k: "cta", items: [{ t: "Chơi hôm nay", primary: true }] },
      ],
    },
  },

  {
    id: "T07",
    title: "Mã dự thưởng",
    purpose: "Màn người chơi chụp màn hình gửi cho nhau: 8 ô vé, ô trống ghi rõ cách lấp.",
    states: {
      "Đang tích": [
        { k: "text", t: "3/8 mã dự thưởng", size: "title" },
        { k: "text", t: "Tối đa 8 mã một người. Quay thưởng ngày 26/02/2027.", size: "body" },
        { k: "box", h: 220, t: "8 ô vé · 4 nhóm nguồn" },
        { k: "section", t: "Điều kiện chưa hoàn thành" },
        { k: "kv", rows: [
          ["Hoàn thành toàn bộ màn chơi của 5 cửa", "Chưa hoàn thành"],
          ["Đạt cấp 20", "Còn 8 cấp"],
          ["Tuần thứ 4 hợp lệ", "Cần chơi đủ {chờ data} ngày"],
        ] },
        { k: "note", t: "Miễn phí tham gia. Mua hàng hay nạp tiền không làm tăng số mã." },
      ],
      "Chưa có mã": [
        { k: "empty", t: "Chưa có mã dự thưởng", sub: "Hoàn thành cửa, lên cấp hoặc giữ chuỗi để nhận mã." },
        { k: "cta", items: [{ t: "Xem điều kiện nhận mã", primary: true }] },
      ],
      "Đủ 8 mã": [
        { k: "text", t: "8/8 mã dự thưởng", size: "title" },
        { k: "note", t: "Đã nhận đủ 8 mã dự thưởng." },
        { k: "box", h: 220, t: "8 ô vé đã lấp" },
        { k: "cta", items: [{ t: "Xem giải thưởng", primary: true }] },
      ],
    },
  },

  {
    id: "T08",
    title: "Thể lệ và giải thưởng",
    purpose: "Trả lời đúng ba câu: trúng gì, lấy mã kiểu gì, có phải mua gì không.",
    states: {
      "Mặc định": [
        { k: "sheet", t: "T01 Sảnh Tết" },
        { k: "section", t: "27 giải lớn" },
        { k: "list", rows: [
          { t: "Nhà Vinhomes", sub: "Giá trị kế hoạch 5 tỷ đồng", meta: "1 giải" },
          { t: "Xe VinFast", sub: "Giá trị kế hoạch 500 triệu đồng/xe", meta: "6 giải" },
          { t: "Kỳ nghỉ Vinpearl", sub: "Giá trị kế hoạch 25 triệu đồng/gói", meta: "20 giải" },
        ] },
        { k: "section", t: "Cách nhận mã" },
        { k: "kv", rows: [
          ["Hoàn thành toàn bộ màn chơi của 5 cửa", "1 mã"],
          ["Đạt cấp 10 · 20 · 30", "3 mã"],
          ["Tuần hợp lệ thứ 2 · 4 · 6", "3 mã"],
          ["Tham gia trong cả tháng 1 và tháng 2", "1 mã"],
        ] },
        { k: "section", t: "Quyền lợi thật, nhu cầu thật" },
        { k: "list", rows: [
          { t: "Voucher theo nhóm hội viên và hạn mức", sub: "Xem điều kiện và nơi sử dụng trong VinClub." },
          { t: "Chỉ tư vấn khi bạn đồng ý", sub: "Chỉ chuyển nhu cầu khi bạn yêu cầu và đồng ý chia sẻ dữ liệu." },
          { t: "Không bắt buộc mua hàng", sub: "Miễn phí tham gia. Mua hàng hay nạp tiền không làm tăng số mã." },
        ] },
        { k: "section", t: "Lịch mở cửa" },
        { k: "kv", rows: [
          ["01 Đủ Đầy", "Từ 15/01"], ["02 Lăn Bánh", "Từ 22/01"], ["03 An Cư", "Từ 29/01"],
          ["04 Vui Hội", "Từ 05/02"], ["05 Du Xuân", "Từ 12/02"],
          ["Kết thúc", "25/02/2027"], ["Quay thưởng", "26/02/2027"],
        ] },
      ],
    },
  },

  {
    id: "T09",
    title: "Kết quả quay thưởng",
    purpose: "Sau 26/02: nói rõ đã quay chưa, trúng gì, nhận ở đâu.",
    states: {
      "Chưa công bố": [
        { k: "empty", t: "Kết quả quay thưởng chưa được công bố", sub: "Bạn mang 8 mã dự thưởng vào lượt quay ngày 26/02/2027." },
        { k: "cta", items: [{ t: "Xem mã của tôi", primary: true }] },
      ],
      "Đã công bố": [
        { k: "text", t: "Kết quả quay thưởng", size: "title" },
        { k: "card", t: "Kỳ nghỉ Vinpearl", sub: "Giá trị kế hoạch 25 triệu đồng/gói", meta: "Mã trúng {chờ data}", cta: "Xem cách nhận giải" },
        { k: "kv", rows: [["Số mã đã dùng", "8"], ["Hạn nhận giải", "{chờ data}"]] },
      ],
      "Không trúng": [
        { k: "empty", t: "Năm nay chưa trúng giải", sub: "Voucher và vật phẩm đã nhận vẫn dùng được trong Túi Lộc." },
        { k: "cta", items: [{ t: "Mở Túi Lộc", primary: true }] },
      ],
    },
  },
]
