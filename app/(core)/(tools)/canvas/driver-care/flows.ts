import { FLOWS_RAW } from "./flows-raw"

/* Dữ liệu canvas Driver Care: Page → Section → Frame (giống Figma).
 * url: route thật trong app (không kèm brand — canvas tự thêm).
 * from: tên frame cùng page dẫn tới frame này → vẽ mũi tên prototype. */
export type CanvasFrame = { name: string; url: string; from?: string; note?: string }
export type CanvasSection = { title: string; brief?: string; frames: CanvasFrame[] }
export type CanvasPage = { id: string; title: string; sections: CanvasSection[] }

const H4 = "/driver-care/opt/h4"

export const PAGES: CanvasPage[] = [
  { id: "home-states", title: "Home · Trạng thái", sections: [
    { title: "0 · Timeline phát hành", brief: "Brief 12/10 + Chốt quyền lợi 15/10: 30/11 GĐ1 (Ví VinPay · Smart Earn · Quỹ dự phòng · NOXH) → T12 GĐ2 → T1/2027 Ứng lương → T3/2027 Trả góp", frames: [
      { name: "30/11/2026 · Giai đoạn 1", url: `${H4}?tier=D3&phase=t11` },
      { name: "12/2026 · Giai đoạn 2", url: `${H4}?tier=D3&phase=t12` },
      { name: "01/2027 · Ứng lương", url: `${H4}?tier=D3&phase=t1` },
      { name: "03/2027 · Trả góp", url: `${H4}?tier=D3&phase=t3` },
    ] },
    { title: "1 · Happy case — theo hạng", brief: "Home và các zone tải thành công", frames: [
      { name: "Xuất sắc", url: `${H4}?tier=D4` },
      { name: "Tốt", url: `${H4}?tier=D3` },
      { name: "Đạt", url: `${H4}?tier=D2` },
      { name: "Chưa có thứ hạng", url: `${H4}?tier=D2&z=rank:none` },
      { name: "Cần cải thiện", url: `${H4}?tier=D1` },
      { name: "Không đủ điều kiện xếp hạng", url: `${H4}?persona=12` },
      { name: "Xe ô tô (4W)", url: `${H4}?seg=4w-pf` },
    ] },
    { title: "1b · Entry point Ví VinPay", brief: "Brief 19/10 mục 4: chưa đăng ký → Đăng ký ví · đăng ký dở → Hoàn tất · đã kích hoạt → màn Ví", frames: [
      { name: "Ví · Chưa đăng ký/kích hoạt", url: `${H4}?tier=D2&lv=l0` },
      { name: "Ví · Đang đăng ký dở", url: `${H4}?tier=D2&lv=l1` },
      { name: "Ví · Đã kích hoạt", url: `${H4}?tier=D2&lv=l2` },
    ] },
    { title: "2 · Toàn trang", brief: "Không tải được Home · loading kéo dài · mất kết nối · tải lại thất bại", frames: [
      { name: "Đang tải", url: `${H4}?state=loading` },
      { name: "Tải lâu", url: `${H4}?state=slow` },
      { name: "Lỗi — Thử lại", url: `${H4}?state=error`, note: "Bấm Thử lại → tải → Home" },
      { name: "Tải lại thất bại", url: `${H4}?state=retry-fail`, note: "Thử lại lần 1 vẫn lỗi" },
      { name: "Mất kết nối", url: `${H4}?state=offline` },
      { name: "Mất kết nối, còn dữ liệu cũ", url: `${H4}?state=offline-cached` },
    ] },
    { title: "3 · Từng zone", brief: "Không tải được 1 zone: loading hoặc cho reload", frames: [
      { name: "Tất cả zone đang tải", url: `${H4}?z=all:loading` },
      { name: "Tất cả zone lỗi", url: `${H4}?z=all:error`, note: "Bấm Thử lại ở từng zone" },
      { name: "Ưu đãi lỗi, còn lại bình thường", url: `${H4}?z=offers:error` },
    ] },
    { title: "4 · Empty · 1 item · đủ item", brief: "Zone không có item → empty · 1 item → layout không để trống · đủ item → Xem thêm", frames: [
      { name: "Empty", url: `${H4}?z=offers:empty,offline:empty,eco:empty,rewards:empty` },
      { name: "1 item", url: `${H4}?tier=D4&z=all:one` },
      { name: "Đủ item", url: `${H4}?tier=D4` },
    ] },
    { title: "5 · Item lỗi", brief: "Ảnh không tải được hoặc nội dung hết hạn", frames: [
      { name: "Ảnh lỗi", url: `${H4}?item=img` },
      { name: "Hết hạn", url: `${H4}?item=expired` },
    ] },
  ] },
  /* PRD Ưu đãi Driver Care: toàn bộ frame dùng route minh họa thật. */
  { id: "uu-dai-vinclub", title: "Ưu đãi VinClub · PRD", sections: [
    { title: "0 · Lối vào & consent", brief: "SC_00 entry trên Green SM → Home Driver Care → lần đầu vào Ưu đãi: sheet consent (hạng GSM → VinPay, SĐT VinPay → VinClub) · chưa đạt US_DC_PRM_10 → khối Ưu đãi khóa", frames: [
      { name: "SC_00 · Entry Green SM", url: `${H4}/voucher/green-sm?vc=ok&tier=D3` },
      { name: "Home · khối Ưu đãi", url: `${H4}?tier=D3`, from: "SC_00 · Entry Green SM" },
      { name: "Sheet consent VinClub", url: `${H4}?tier=D3&vc=ask`, from: "Home · khối Ưu đãi", note: "Đồng ý → Ưu đãi · Để sau → ở lại Home" },
      { name: "SC_01 · Khối Ưu đãi khóa", url: `${H4}?vc=locked&lv=l0`, from: "Home · khối Ưu đãi", note: "Ví chưa Level 3 / bị khóa → CTA sang bước onboarding còn thiếu" },
      { name: "SC_01 · Cần xác thực", url: `${H4}?vc=locked&lv=l1` },
      { name: "SC_01 · Cần liên kết ngân hàng", url: `${H4}?vc=locked&lv=l1&missing=bank` },
    ] },
    { title: "1 · Danh sách ưu đãi (US_01 · US_03 · US_04)", brief: "SC_04: lọc theo 5 danh mục, chỉ voucher hạng × segment hiện tại; gom theo merchant; trống / lỗi", frames: [
      { name: "SC_04 · Ưu đãi", url: `${H4}/voucher?tier=D3&vc=ok`, from: "Sheet consent VinClub" },
      { name: "SC_04 · Lọc Ăn uống", url: `${H4}/voucher?tier=D3&vc=ok&sub=an-uong`, from: "SC_04 · Ưu đãi" },
      { name: "SC_04 · Theo merchant", url: `${H4}/voucher?vc=ok&group=merchant`, from: "SC_04 · Ưu đãi" },
      { name: "SC_04 · Danh mục trống", url: `${H4}/voucher?vc=ok&state=empty&sub=an-uong` },
      { name: "SC_04 · Lỗi tải (E-PRM-003)", url: `${H4}/voucher?vc=ok&state=error` },
    ] },
    { title: "2 · Chi tiết & sử dụng (US_05 · US_06)", brief: "SC_05: AVAILABLE có Dùng ngay → mã / QR · PREPARING khóa nút · USED/EXPIRED nhãn, ẩn nút · hạng kế tiếp chỉ xem", frames: [
      { name: "SC_05 · Dùng được", url: `${H4}/voucher/sac-pin?tier=D3&vc=ok`, from: "SC_04 · Ưu đãi" },
      { name: "SC_05 · Đang chuẩn bị", url: `${H4}/voucher/sac-pin?vc=ok&vs=preparing` },
      { name: "SC_05 · Đã dùng", url: `${H4}/voucher/sac-pin?vc=ok&vs=used` },
      { name: "SC_05 · Hết hạn", url: `${H4}/voucher/sac-pin?vc=ok&vs=expired` },
      { name: "SC_05 · Ưu đãi hạng kế tiếp", url: `${H4}/voucher/sac-pin?vc=ok&vs=next` },
    ] },
    { title: "3 · Quyền lợi hạng & Ví voucher (US_03 · US_07)", brief: "SC_03: hạng + hiệu lực, bộ ưu đãi theo danh mục, khối hạng kế tiếp, quy tắc đổi hạng · SC_07: Có thể dùng / Đã sử dụng", frames: [
      { name: "SC_03 · Hạng hiện tại", url: `${H4}/hang?tier=D3&vc=ok&vinclub=benefits` },
      { name: "SC_03 · Hạng kế tiếp", url: `${H4}/hang?vc=ok&vinclub=benefits&tier=D3#next-benefits`, from: "SC_03 · Hạng hiện tại" },
      { name: "SC_03 · Sheet quy tắc đổi hạng", url: `${H4}/hang?vc=ok&vinclub=benefits&tier=D3&sheet=rules`, from: "SC_03 · Hạng kế tiếp" },
      { name: "SC_07 · Ví voucher", url: `${H4}/voucher/cua-toi?vc=ok`, from: "SC_03 · Hạng kế tiếp" },
      { name: "SC_07 · Đã sử dụng", url: `${H4}/voucher/cua-toi?vc=ok&tab=used` },
      { name: "SC_07 · Ví trống", url: `${H4}/voucher/cua-toi?vc=ok&wallet=empty` },
      { name: "SC_03 · Hạng cao nhất", url: `${H4}/hang?vc=ok&vinclub=benefits&tier=D4` },
      { name: "SC_03 · Chưa thể lấy hạng (E-PRM-004)", url: `${H4}/hang?vc=ok&vinclub=benefits&state=rank-error` },
      { name: "SC_03 · Không đủ điều kiện xếp hạng", url: `${H4}/hang?persona=12&vc=ok` },
    ] },
    { title: "4 · Ngoài Driver Care", brief: "SC_08 banner trên trang Thu nhập / Tổng kết ca → SC_04 đúng danh mục", frames: [
      { name: "SC_08 · Banner Tổng kết ca", url: `${H4}/voucher/tong-ket-ca?vc=ok&tier=D3` },
    ] },
  ] },
  // Các flow còn lại: tách "Luồng chính" (mỗi route 1 màn + màn trên đường mũi tên) và "Trạng thái / biến thể"
  ...FLOWS_RAW.filter(f => f.id !== "home").map((f): CanvasPage => {
    // Biến thể = cùng pathname với 1 màn đã có ở luồng chính và không nằm trên đường mũi tên
    const linked = new Set(f.screens.flatMap(s => s.from ? [s.from, s.name] : []))
    const path = (u: string) => u.split("?")[0]
    const main: typeof f.screens = []
    for (const s of f.screens) if (linked.has(s.name) || !main.some(m => path(m.url) === path(s.url))) main.push(s)
    const rest = f.screens.filter(s => !main.includes(s))
    return { id: f.id, title: f.title, sections: [
      { title: "Luồng chính", brief: f.brief, frames: main },
      ...(rest.length ? [{ title: "Trạng thái / biến thể", brief: "Cùng màn ở trạng thái khác (query ?state=…)", frames: rest }] : []),
    ] }
  }),
]
