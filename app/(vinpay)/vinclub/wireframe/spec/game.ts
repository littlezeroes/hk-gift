import type { WireScreen } from "../_wire"

/** G01–G10 — Gamification. Bám nhịp bộ chuẩn S01–S09. */
export const game: WireScreen[] = [
  {
    id: "G01", title: "Trung tâm thử thách", tab: true,
    purpose: "Xem chương trình đang mở, nhiệm vụ tiếp theo và phần thưởng còn chờ.",
    states: {
      "Có chương trình": [
        { k: "box", h: 120, t: "Tiến trình chương trình đang tham gia" },
        { k: "chips", items: ["Đang mở", "Nhiệm vụ", "Phần thưởng", "Danh hiệu"], active: 0 },
        { k: "section", t: "Việc tiếp theo", action: "Tất cả nhiệm vụ" },
        { k: "list", rows: [
          { t: "Quét mã tại 8Wonder Winter Festival", sub: "→ G04", meta: "Đang làm" },
          { t: "Nhiệm vụ đã gửi bằng chứng", sub: "→ G04", meta: "Chờ xác minh" },
          { t: "1 phần thưởng chờ nhận", sub: "→ G06", meta: "Chờ nhận" },
        ] },
        { k: "section", t: "Chương trình đang mở", action: "Xem tất cả" },
        { k: "card", t: "8Wonder Winter Festival", sub: "→ G02", meta: "Thời gian {chờ data}", img: true },
        { k: "note", t: "Tiến trình và XP của chương trình không quy đổi sang VPoint hay hạng hội viên." },
      ],
      "Chưa có": [
        { k: "empty", t: "Chưa có chương trình nào", sub: "Chương trình mới sẽ xuất hiện tại đây." },
        { k: "note", t: "Trong lúc chờ, bạn vẫn xem được ưu đãi đang mở và danh hiệu đã đạt." },
        { k: "cta", items: [{ t: "Xem ưu đãi → V01", primary: true }, { t: "Danh hiệu đã đạt → G08" }] },
      ],
      "Chưa đủ điều kiện": [
        { k: "note", t: "Chương trình này dành cho nhóm đối tượng đã xác minh tư cách nhân viên. Phần còn lại của ứng dụng không bị chặn." },
        { k: "kv", rows: [["Điều kiện", "Đã xác minh tư cách nhân viên"], ["Trạng thái của bạn", "Chưa xác minh"]] },
        { k: "cta", items: [{ t: "Xác minh nhân viên → M01", primary: true }, { t: "Xem thể lệ → G02" }, { t: "Danh hiệu giới thiệu → G08" }] },
      ],
      "Chương trình kết thúc": [
        { k: "kv", rows: [["Chương trình", "8Wonder Winter Festival"], ["Trạng thái", "Đã kết thúc"], ["Thời gian", "{chờ data}"]] },
        { k: "note", t: "Chương trình đã kết thúc nên không nhận thêm nhiệm vụ. Phần thưởng đã cấp vẫn giữ trong kho phần thưởng." },
        { k: "cta", items: [{ t: "Kho phần thưởng → G07", primary: true }] },
        { k: "section", t: "Chương trình khác" },
        { k: "empty", t: "Chưa có chương trình đang mở", sub: "Theo dõi để biết chương trình mới" },
      ],
    },
  },
  {
    id: "G02", title: "Chi tiết chương trình",
    purpose: "Hiểu thời gian, điều kiện, cơ chế tham gia, giới hạn và phần thưởng.",
    states: {
      "Chưa bắt đầu": [
        { k: "card", t: "8Wonder Winter Festival", sub: "Chương trình thử thách", img: true },
        { k: "kv", rows: [["Thời gian", "{chờ data}"], ["Đối tượng", "{chờ data}"], ["Trạng thái", "Chưa bắt đầu"]] },
        { k: "section", t: "Phần thưởng dự kiến" },
        { k: "list", rows: [
          { t: "Voucher PNJ", sub: "Vào ví voucher → V05 khi được cấp" },
          { t: "300 VPoint", sub: "Ghi có ở S03 khi được cấp" },
        ] },
        { k: "note", t: "Chương trình chưa mở. Nhiệm vụ chỉ hiện khi tới thời gian tham gia." },
        { k: "cta", items: [{ t: "Nhắc tôi khi chương trình mở", primary: true }] },
      ],
      "Đang mở": [
        { k: "card", t: "8Wonder Winter Festival", sub: "Đang mở", meta: "Còn {chờ data}", img: true },
        { k: "section", t: "Cơ chế tham gia" },
        { k: "list", rows: [
          { t: "Hoàn thành nhiệm vụ", sub: "→ G03" },
          { t: "Hệ thống xác minh từng nhiệm vụ", sub: "Người dùng không tự xác nhận" },
          { t: "Nhận thưởng sau khi được duyệt", sub: "→ G06" },
        ] },
        { k: "section", t: "Giới hạn" },
        { k: "kv", rows: [["Giới hạn nhận", "Một lần mỗi thưởng"], ["Ngân sách thưởng", "Còn ngân sách"]] },
        { k: "cta", items: [{ t: "Xem nhiệm vụ → G03", primary: true }, { t: "Thể lệ đầy đủ" }] },
      ],
      "Đã kết thúc": [
        { k: "kv", rows: [["Trạng thái", "Đã kết thúc"], ["Thời gian", "{chờ data}"], ["Nhiệm vụ đã hoàn thành", "{chờ data}"], ["Phần thưởng", "Voucher PNJ · đã cấp"]] },
        { k: "note", t: "Không nhận thêm nhiệm vụ. Phần thưởng đã được duyệt vẫn cấp theo lịch." },
        { k: "cta", items: [{ t: "Kho phần thưởng → G07", primary: true }] },
      ],
      "Hết ngân sách thưởng": [
        { k: "box", h: 72, t: "Ngân sách thưởng · đã dùng hết" },
        { k: "kv", rows: [["Phần thưởng", "Voucher PNJ"], ["Lần nhận", "#1"], ["Trạng thái", "Đang cấp"]] },
        { k: "note", t: "Ngân sách thưởng của chương trình đã hết. Nhiệm vụ vẫn ghi nhận tiến trình nhưng không phát sinh thưởng mới. Phần thưởng đã duyệt trước khi hết ngân sách vẫn được cấp." },
        { k: "cta", items: [{ t: "Kho phần thưởng → G07", primary: true }, { t: "Hỏi về trường hợp của tôi → G10" }] },
      ],
    },
  },
  {
    id: "G03", title: "Danh sách nhiệm vụ",
    purpose: "Phân nhóm nhiệm vụ chưa làm, đang làm, chờ duyệt và đã xong.",
    states: {
      "Chưa làm": [
        { k: "tabs", items: ["Chưa làm", "Đang làm", "Chờ xác minh", "Hoàn thành", "Hết hạn"], active: 0 },
        { k: "list", rows: [
          { t: "Quét mã tại 8Wonder Winter Festival", sub: "→ G04", meta: "Bắt đầu" },
          { t: "Đổi một voucher trong kỳ", sub: "→ G04", meta: "Bắt đầu" },
          { t: "Xác minh tư cách nhân viên", sub: "→ M01", meta: "Bắt đầu" },
        ] },
        { k: "note", t: "Hoàn thành hành động chưa bằng được thưởng. Hệ thống xác minh trước khi mở phần thưởng." },
        { k: "cta", items: [{ t: "Bắt đầu nhiệm vụ đầu tiên → G04", primary: true }] },
      ],
      "Đang làm": [
        { k: "tabs", items: ["Chưa làm", "Đang làm", "Chờ xác minh", "Hoàn thành", "Hết hạn"], active: 1 },
        { k: "box", h: 72, t: "Thanh tiến trình nhiệm vụ đang làm" },
        { k: "list", rows: [{ t: "Quét mã tại 8Wonder Winter Festival", sub: "Còn bước cuối", meta: "Tiếp tục" }] },
        { k: "cta", items: [{ t: "Tiếp tục → G04", primary: true }, { t: "Xem tiến trình → G05" }] },
      ],
      "Chờ xác minh": [
        { k: "tabs", items: ["Chưa làm", "Đang làm", "Chờ xác minh", "Hoàn thành", "Hết hạn"], active: 2 },
        { k: "note", t: "Bằng chứng đã gửi, đang chờ hệ thống và đơn vị duyệt xác minh. Màn này không có nút tự xác nhận." },
        { k: "list", rows: [{ t: "Quét mã tại 8Wonder Winter Festival", sub: "Gửi lúc {chờ data}", meta: "Chờ duyệt" }] },
        { k: "kv", rows: [["Bằng chứng", "Đã gửi"], ["Dự kiến có kết quả", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Hỏi về tiến trình → G10" }] },
      ],
      "Hoàn thành": [
        { k: "tabs", items: ["Chưa làm", "Đang làm", "Chờ xác minh", "Hoàn thành", "Hết hạn"], active: 3 },
        { k: "list", rows: [{ t: "Quét mã tại 8Wonder Winter Festival", sub: "→ G04", meta: "Đã xác minh" }] },
        { k: "section", t: "Phần thưởng tương ứng" },
        { k: "list", rows: [{ t: "Voucher PNJ", sub: "→ G06", meta: "Chờ nhận" }] },
        { k: "cta", items: [{ t: "Nhận thưởng → G06", primary: true }] },
      ],
      "Hết hạn": [
        { k: "tabs", items: ["Chưa làm", "Đang làm", "Chờ xác minh", "Hoàn thành", "Hết hạn"], active: 4 },
        { k: "list", rows: [{ t: "Đổi một voucher trong kỳ", sub: "Hạn {chờ data}", meta: "Hết hạn" }] },
        { k: "kv", rows: [["Hạn nhiệm vụ", "{chờ data}"], ["Tiến trình đã xác minh", "Vẫn giữ"]] },
        { k: "note", t: "Nhiệm vụ quá hạn không ghi nhận tiến trình. Phần đã được xác minh trước đó vẫn giữ." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ đang mở", primary: true }, { t: "Khiếu nại tiến trình → G10" }] },
      ],
    },
  },
  {
    id: "G04", title: "Chi tiết nhiệm vụ",
    purpose: "Nêu hành động, bằng chứng cần thiết và nơi bắt đầu hoặc tiếp tục.",
    states: {
      "Sẵn sàng": [
        { k: "text", t: "Quét mã tại 8Wonder Winter Festival", size: "title" },
        { k: "kv", rows: [["Hành động", "Quét mã tại điểm sự kiện"], ["Bằng chứng", "Mã QR do đơn vị tổ chức cấp"], ["Hạn", "{chờ data}"]] },
        { k: "section", t: "Phần thưởng nếu được xác minh" },
        { k: "text", t: "300 VPoint · ghi có ở S03 sau khi được cấp" },
        { k: "note", t: "Hệ thống xác minh thời gian, địa điểm và quyền trước khi ghi nhận. Quét được mã chưa bằng hoàn thành nhiệm vụ." },
        { k: "cta", items: [{ t: "Bắt đầu · mở quét QR → S07", primary: true }] },
      ],
      "Đang làm": [
        { k: "box", h: 72, t: "Tiến trình nhiệm vụ" },
        { k: "list", rows: [
          { t: "Mở quét QR", sub: "S07", meta: "Xong" },
          { t: "Quét mã tại điểm sự kiện", sub: "S08", meta: "Đang làm" },
          { t: "Chờ hệ thống xác minh", meta: "Chưa tới" },
        ] },
        { k: "cta", items: [{ t: "Tiếp tục quét → S08", primary: true }, { t: "Để sau" }] },
      ],
      "Chờ duyệt": [
        { k: "kv", rows: [["Trạng thái", "Chờ duyệt"], ["Gửi lúc", "{chờ data}"], ["Mã nhiệm vụ", "{chờ data}"]] },
        { k: "box", h: 96, t: "Dòng thời gian xác minh" },
        { k: "note", t: "Bằng chứng đã gửi. Đơn vị duyệt xác minh rồi mới mở phần thưởng. Gửi lại không làm nhanh hơn và không tăng thưởng." },
        { k: "cta", items: [{ t: "Hỏi về tiến trình → G10" }] },
      ],
      "Bị từ chối": [
        { k: "kv", rows: [["Trạng thái", "Bị từ chối"], ["Lý do", "{chờ data}"]] },
        { k: "note", t: "Nhiệm vụ không được ghi nhận. Bạn có thể làm lại nếu chương trình còn hạn, hoặc gửi khiếu nại kèm bằng chứng." },
        { k: "cta", items: [{ t: "Làm lại nhiệm vụ → S07", primary: true }, { t: "Khiếu nại → G10" }] },
      ],
      "Hết hạn": [
        { k: "kv", rows: [["Trạng thái", "Hết hạn"], ["Hạn nhiệm vụ", "{chờ data}"]] },
        { k: "empty", t: "Nhiệm vụ đã hết hạn", sub: "Không gửi thêm bằng chứng cho nhiệm vụ này." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ khác → G03", primary: true }] },
      ],
    },
  },
  {
    id: "G05", title: "Tiến trình / hoạt động định kỳ",
    purpose: "Theo dõi cột mốc; điểm danh/challenge định kỳ chỉ bật nếu có rule được chốt.",
    states: {
      "Chưa ghi nhận": [
        { k: "box", h: 96, t: "Cột mốc · chưa có mốc nào đạt" },
        { k: "kv", rows: [["Chu kỳ", "{chờ data}"], ["Mốc gần nhất", "{chờ data}"]] },
        { k: "note", t: "Hiện chưa có mốc nào được ghi nhận. Hoạt động định kỳ chỉ bật khi chương trình công bố cách tính." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ → G03", primary: true }] },
      ],
      "Đã ghi nhận": [
        { k: "box", h: 96, t: "Cột mốc · có mốc đã đạt" },
        { k: "list", rows: [
          { t: "Mốc đã đạt", sub: "Hệ thống ghi nhận", meta: "Đã ghi nhận" },
          { t: "Mốc tiếp theo", sub: "Điều kiện {chờ data}", meta: "Chưa đạt" },
        ] },
        { k: "note", t: "Đạt mốc chưa bằng đã nhận thưởng. Phần thưởng mở ở G06 sau khi được duyệt." },
        { k: "cta", items: [{ t: "Xem phần thưởng → G06", primary: true }] },
      ],
      "Chờ đồng bộ": [
        { k: "note", t: "Tiến trình đang được đồng bộ nên có thể chưa phản ánh hành động vừa thực hiện. Không cần làm lại hành động." },
        { k: "list", rows: [
          { t: "Hành động vừa thực hiện", sub: "Chờ hệ thống đồng bộ", meta: "Chờ đồng bộ" },
          { t: "Mốc đang chờ cập nhật", sub: "Điều kiện {chờ data}", meta: "Chưa cập nhật" },
        ] },
        { k: "kv", rows: [["Lần đồng bộ gần nhất", "{chờ data}"], ["Chu kỳ đồng bộ", "{chờ data}"]] },
        { k: "cta", items: [{ t: "Tải lại", primary: true }, { t: "Hỏi về tiến trình → G10" }] },
      ],
      "Bỏ lỡ": [
        { k: "kv", rows: [["Kỳ trước", "Bỏ lỡ"], ["Hoạt động được ghi nhận", "Không có"]] },
        { k: "note", t: "Kỳ đã đóng nên không ghi nhận bù. Kỳ mới bắt đầu từ {chờ data}." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ kỳ này → G03", primary: true }] },
      ],
      "Cần giải thích": [
        { k: "kv", rows: [["Mốc", "{chờ data}"], ["Kỳ", "{chờ data}"], ["Hệ thống ghi nhận", "Chưa đủ điều kiện"]] },
        { k: "note", t: "Bạn có thể yêu cầu giải thích cho mốc chưa được ghi nhận." },
        { k: "cta", items: [{ t: "Gửi yêu cầu giải thích → G10", primary: true }] },
      ],
    },
  },
  {
    id: "G06", title: "Xác nhận nhận thưởng",
    purpose: "Xác nhận entitlement, loại thưởng và nơi nhận; không trả thưởng lại khi bấm trùng.",
    states: {
      "Có thể nhận": [
        { k: "kv", rows: [["Phần thưởng", "Voucher PNJ"], ["Nguồn", "Nhiệm vụ đã xác minh · G04"], ["Giới hạn nhận", "Một lần"], ["Nơi nhận", "Ví voucher"]] },
        { k: "note", t: "Mỗi phần thưởng chỉ nhận một lần. Bấm lại không phát sinh thưởng mới." },
        { k: "cta", items: [{ t: "Nhận thưởng", primary: true }, { t: "Để sau" }] },
      ],
      "Đã nhận": [
        { k: "kv", rows: [["Trạng thái", "Đã nhận"], ["Lần nhận", "#1"], ["Nơi nhận", "Ví voucher"]] },
        { k: "note", t: "Phần thưởng này đã được nhận trước đó. Hệ thống không cấp thêm cho cùng một lần nhận." },
        { k: "cta", items: [{ t: "Mở ví voucher → V05", primary: true }, { t: "Kho phần thưởng → G07" }] },
      ],
      "Đang cấp": [
        { k: "box", h: 96, t: "Đang cấp phần thưởng" },
        { k: "kv", rows: [["Lần nhận", "#1"], ["Trạng thái", "Đang cấp"]] },
        { k: "note", t: "Hệ thống đang cấp phần thưởng. Ví voucher có thể chưa thấy ngay; không bấm nhận lại." },
        { k: "cta", items: [{ t: "Kho phần thưởng → G07", primary: true }] },
      ],
      "Hết quota": [
        { k: "empty", t: "Hết suất phần thưởng", sub: "Voucher PNJ không còn suất trong chương trình này." },
        { k: "section", t: "Phần thưởng khác của bạn" },
        { k: "text", t: "300 VPoint · chờ nhận trong kho phần thưởng" },
        { k: "cta", items: [{ t: "Kho phần thưởng → G07", primary: true }, { t: "Hỏi về trường hợp của tôi → G10" }] },
      ],
      "Cần kiểm tra lại": [
        { k: "note", t: "Có lỗi xảy ra. Vui lòng thử lại sau." },
        { k: "kv", rows: [["Phần thưởng", "Voucher PNJ"], ["Lần nhận", "#1"], ["Lần thử gần nhất", "{chờ data}"], ["Kết quả", "Chưa rõ"]] },
        { k: "cta", items: [{ t: "Thử lại cùng lần nhận #1", primary: true }, { t: "Gửi yêu cầu → G10" }] },
      ],
    },
  },
  {
    id: "G07", title: "Kho / lịch sử phần thưởng",
    purpose: "Xem thưởng đã cấp, đang cấp, hết hạn và liên kết tới voucher/VPoint thực.",
    states: {
      "Chờ nhận": [
        { k: "tabs", items: ["Chờ nhận", "Đang cấp", "Đã cấp", "Hết hạn", "Thu hồi"], active: 0 },
        { k: "list", rows: [
          { t: "Voucher PNJ", sub: "Từ nhiệm vụ đã xác minh", meta: "Chờ nhận" },
          { t: "300 VPoint", sub: "Lần nhận #2", meta: "Chờ nhận" },
        ] },
        { k: "cta", items: [{ t: "Nhận thưởng → G06", primary: true }] },
      ],
      "Đang cấp": [
        { k: "tabs", items: ["Chờ nhận", "Đang cấp", "Đã cấp", "Hết hạn", "Thu hồi"], active: 1 },
        { k: "box", h: 72, t: "Đang cấp · chờ ví voucher đồng bộ" },
        { k: "list", rows: [{ t: "Voucher PNJ", sub: "Lần nhận #1 · ví chưa đồng bộ", meta: "Đang cấp" }] },
        { k: "note", t: "Thưởng đã duyệt nhưng ví chưa đồng bộ vẫn hiển thị đang cấp. Làm mới không cấp thêm voucher." },
        { k: "cta", items: [{ t: "Làm mới", primary: true }] },
      ],
      "Đã cấp": [
        { k: "tabs", items: ["Chờ nhận", "Đang cấp", "Đã cấp", "Hết hạn", "Thu hồi"], active: 2 },
        { k: "list", rows: [
          { t: "Voucher PNJ", sub: "→ V06", meta: "Đã cấp" },
          { t: "300 VPoint", sub: "→ S03", meta: "Đã ghi có" },
        ] },
        { k: "note", t: "Voucher thưởng đi vào cùng ví voucher; không có ví thưởng riêng." },
        { k: "cta", items: [{ t: "Mở ví voucher → V05", primary: true }] },
      ],
      "Hết hạn": [
        { k: "tabs", items: ["Chờ nhận", "Đang cấp", "Đã cấp", "Hết hạn", "Thu hồi"], active: 3 },
        { k: "list", rows: [{ t: "Voucher Giovanni", sub: "Hạn {chờ data}", meta: "Hết hạn" }] },
        { k: "note", t: "Phần thưởng hết hạn không được cấp lại. Lịch sử vẫn giữ để đối soát." },
        { k: "cta", items: [{ t: "Lịch sử đổi voucher → V09", primary: true }] },
      ],
      "Thu hồi": [
        { k: "tabs", items: ["Chờ nhận", "Đang cấp", "Đã cấp", "Hết hạn", "Thu hồi"], active: 4 },
        { k: "list", rows: [{ t: "300 VPoint", sub: "Lý do: {chờ data}", meta: "Thu hồi" }] },
        { k: "kv", rows: [["Bút toán đối soát", "S03"], ["Lần nhận", "#2"]] },
        { k: "note", t: "Thu hồi là bút toán có lý do và được đối soát ở S03. Số dư không bị sửa ngầm." },
        { k: "cta", items: [{ t: "Khiếu nại → G10", primary: true }] },
      ],
    },
  },
  {
    id: "G08", title: "Danh hiệu / bộ sưu tập",
    purpose: "Xem điều kiện, tiến trình và danh hiệu đã đạt.",
    states: {
      "Chưa đạt": [
        { k: "box", h: 120, t: "Lưới danh hiệu · phần lớn chưa mở" },
        { k: "section", t: "Điều kiện" },
        { k: "kv", rows: [["Danh hiệu", "{chờ data}"], ["Điều kiện", "{chờ data}"], ["Tiến trình", "Chưa đạt"]] },
        { k: "note", t: "Danh hiệu không quy đổi sang VPoint hay hạng hội viên." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ → G03", primary: true }] },
      ],
      "Có thể nhận": [
        { k: "box", h: 120, t: "Lưới danh hiệu · một danh hiệu đã sáng" },
        { k: "section", t: "Điều kiện" },
        { k: "kv", rows: [["Danh hiệu", "{chờ data}"], ["Điều kiện", "Đã đạt"], ["Tiến trình", "Đủ điều kiện nhận"]] },
        { k: "note", t: "Đủ điều kiện chưa bằng đã nhận. Hệ thống ghi nhận khi bạn nhận danh hiệu." },
        { k: "cta", items: [{ t: "Nhận danh hiệu", primary: true }] },
      ],
      "Đã nhận": [
        { k: "box", h: 120, t: "Lưới danh hiệu · đã mở" },
        { k: "section", t: "Danh hiệu đã nhận" },
        { k: "kv", rows: [["Chương trình", "8Wonder Winter Festival"], ["Trạng thái", "Đã mở trong bộ sưu tập"], ["Nhận lúc", "{chờ data}"], ["Quyền lợi kèm theo", "Không quy đổi VPoint"]] },
        { k: "cta", items: [{ t: "Xem bộ sưu tập", primary: true }, { t: "Chia sẻ danh hiệu" }] },
      ],
    },
  },
  {
    id: "G09", title: "Giới thiệu bạn bè",
    purpose: "Theo dõi mã, lượt giới thiệu hợp lệ và kết quả trong chương trình cho phép.",
    states: {
      "Có mã": [
        { k: "code", t: "Mã giới thiệu của bạn", sub: "Mã {chờ data}" },
        { k: "kv", rows: [["Chương trình", "8Wonder Winter Festival"], ["Đối tượng áp dụng", "{chờ data}"]] },
        { k: "note", t: "Chương trình giới thiệu chỉ bật khi cho phép đối tượng nhân viên." },
        { k: "cta", items: [{ t: "Chia sẻ mã", primary: true }, { t: "Thể lệ → G02" }] },
      ],
      "Đang chờ": [
        { k: "box", h: 96, t: "Tiến trình mốc giới thiệu" },
        { k: "kv", rows: [["Lượt giới thiệu", "Đang chờ"], ["Mốc tiếp theo", "{chờ data}"]] },
        { k: "note", t: "Lượt giới thiệu được xác minh trước khi tính vào mốc." },
        { k: "cta", items: [{ t: "Chia sẻ thêm", primary: true }] },
      ],
      "Hợp lệ": [
        { k: "kv", rows: [["Lượt giới thiệu", "Đã xác minh · hợp lệ"], ["Lượt hợp lệ", "{chờ data}"], ["Mốc tiếp theo", "{chờ data}"]] },
        { k: "note", t: "Lượt hợp lệ đã tính vào mốc. Thưởng mốc nhận ở G06." },
        { k: "cta", items: [{ t: "Xem mốc → G08", primary: true }] },
      ],
      "Không hợp lệ": [
        { k: "kv", rows: [["Lượt giới thiệu", "Không hợp lệ"], ["Lý do", "{chờ data}"]] },
        { k: "note", t: "Lượt không hợp lệ không tính vào mốc và không phát sinh thưởng." },
        { k: "cta", items: [{ t: "Hỏi về lượt này → G10", primary: true }] },
      ],
      "Đã đạt mốc": [
        { k: "box", h: 96, t: "Mốc đã đạt" },
        { k: "kv", rows: [["Mốc", "{chờ data}"], ["Thưởng mốc", "{chờ data}"]] },
        { k: "note", t: "Đạt mốc mở quyền nhận thưởng; hệ thống cấp sau khi duyệt." },
        { k: "cta", items: [{ t: "Nhận thưởng mốc → G06", primary: true }, { t: "Danh hiệu → G08" }] },
      ],
    },
  },
  {
    id: "G10", title: "Giải thích / khiếu nại tiến trình",
    purpose: "Hiểu vì sao chưa ghi nhận hoặc bị thu hồi; gắn nhiệm vụ/claim cụ thể.",
    states: {
      "Chờ xác minh": [
        { k: "kv", rows: [["Đối tượng", "Nhiệm vụ {chờ data}"], ["Trạng thái", "Chờ xác minh"]] },
        { k: "box", h: 96, t: "Dòng thời gian xác minh" },
        { k: "note", t: "Hệ thống đang xác minh. Khiếu nại chỉ mở khi đã có kết quả." },
        { k: "cta", items: [{ t: "Xem nhiệm vụ → G04" }, { t: "Kho phần thưởng → G07" }] },
      ],
      "Bị từ chối": [
        { k: "kv", rows: [["Đối tượng", "Lần nhận #1"], ["Kết quả", "Bị từ chối"], ["Lý do", "{chờ data}"]] },
        { k: "note", t: "Đơn vị vận hành chương trình quyết định kết quả. Bạn có thể gửi khiếu nại kèm bằng chứng." },
        { k: "cta", items: [{ t: "Gửi khiếu nại", primary: true }, { t: "Xem nhiệm vụ → G04" }] },
      ],
      "Có thể khiếu nại": [
        { k: "field", label: "Đối tượng khiếu nại", value: "Lần nhận #1" },
        { k: "field", label: "Mô tả" },
        { k: "box", h: 96, t: "Đính kèm bằng chứng" },
        { k: "cta", items: [{ t: "Gửi khiếu nại", primary: true }] },
      ],
      "Đã xử lý": [
        { k: "kv", rows: [["Mã case", "{chờ data}"], ["Kết quả", "Đã xử lý"]] },
        { k: "list", rows: [
          { t: "Tiến trình đã ghi nhận lại", sub: "→ G05" },
          { t: "Thưởng cấp theo cùng lần nhận", sub: "→ G07" },
        ] },
        { k: "cta", items: [{ t: "Kho phần thưởng → G07", primary: true }, { t: "Mở lại yêu cầu" }] },
      ],
    },
  },
]
