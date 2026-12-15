import { DEALS, type Deal } from "../../../_content"

export const voucherId = (deal: Deal) => deal.image.split("/").pop()!.replace(".png", "")
export const voucherPath = (deal: Deal) => `/driver-care/opt/h4/voucher/${voucherId(deal)}`
/** Ảnh cảnh graphic GSM (gen 20/10) — dùng CHUNG cho thumbnail Trang chủ và đầu trang chi tiết voucher để đồng bộ */
export const voucherScene = (deal: Deal) => `/driver-care/visuals/gsm-voucher-gsm/${voucherId(deal)}.webp`
const ICON_VOUCHERS = new Set(["di-chuyen", "sac-pin", "bao-duong", "mua-sam", "data"])
export function voucherArt(image: string) {
  const id = image.split("/").pop()!.replace(".png", "")
  const icon = ICON_VOUCHERS.has(id)
  return { id, icon, src: `/driver-care/visuals/${icon ? "gsm-voucher-icons" : "gsm-voucher-scenes"}/${id}.webp` }
}

/** channel: online = lấy mã áp dụng trên app đối tác (vd: app khách hàng Green SM); offline = đưa mã/QR cho nhân viên quét tại điểm. */
type Channel = "online" | "offline"
const PARTNERS: Record<string, { name: string; place: string; description: string; channel: Channel }> = {
  "di-chuyen": { name: "Green SM", place: "Ứng dụng khách hàng Green SM", description: "Lấy mã trên Driver Care để áp dụng khi bạn hoặc người thân đặt chuyến trên ứng dụng khách hàng Green SM.", channel: "online" },
  "ra-mat": { name: "Driver Care", place: "Đối tác trong chương trình chào bạn mới", description: "Một món quà dành cho những hành trình đầu tiên. Chọn cách dùng phù hợp và xuất trình mã khi thanh toán tại đối tác.", channel: "online" },
  "sac-pin": { name: "VinFast", place: "Trạm sạc và điểm đổi pin tham gia chương trình", description: "Tiếp thêm năng lượng cho xe, sẵn sàng cho chuyến tiếp theo. Sử dụng ưu đãi khi sạc hoặc đổi pin tại điểm áp dụng.", channel: "offline" },
  "bao-duong": { name: "Đối tác chăm sóc xe", place: "Xưởng dịch vụ tham gia chương trình", description: "Chăm sóc xe định kỳ để mỗi chuyến đi an tâm hơn. Xuất trình voucher trước khi xác nhận dịch vụ tại xưởng.", channel: "offline" },
  "mua-sam": { name: "Vincom", place: "Cửa hàng tham gia chương trình tại Vincom", description: "Dành một chút thời gian chọn món đồ bạn thích. Kiểm tra cửa hàng áp dụng và đưa mã cho nhân viên trước khi thanh toán.", channel: "offline" },
  "suc-khoe": { name: "Vinmec", place: "Cơ sở Vinmec tham gia chương trình", description: "Quan tâm sức khỏe để vững vàng trên mỗi hành trình. Liên hệ cơ sở áp dụng để xác nhận dịch vụ trước khi sử dụng voucher.", channel: "offline" },
  "nghi-duong": { name: "Vinpearl · VinWonders", place: "Điểm đến tham gia chương trình", description: "Dành thời gian nghỉ ngơi và trải nghiệm cùng người thân. Kiểm tra dịch vụ áp dụng trước khi đặt chỗ.", channel: "online" },
  "bua-an": { name: "Đối tác ăn uống", place: "Nhà hàng và quán ăn tham gia chương trình", description: "Nghỉ một chút, thưởng thức một bữa ăn ngon rồi tiếp tục hành trình. Đưa mã ưu đãi cho nhân viên trước khi thanh toán.", channel: "offline" },
  "data": { name: "Đối tác viễn thông", place: "Kênh đăng ký gói data của đối tác", description: "Giữ kết nối cho việc nhận chuyến và liên lạc. Sao chép mã để nhập tại bước áp dụng ưu đãi của đối tác.", channel: "online" },
}

// Prototype credentials only. Replace with issued voucher data and partner terms before launch.
export const VOUCHER_DETAILS = DEALS.map((deal, index) => ({
  ...deal, id: voucherId(deal), ...PARTNERS[voucherId(deal)],
  code: `DEMO-DC-${String(index + 1).padStart(2, "0")}-2026`,
  artwork: voucherArt(deal.image).src,
}))

export const USAGE_STEPS: Record<Channel, string[]> = {
  online: ["Nhấn Sử dụng ngay để mở mã voucher.", "Sao chép mã, mở ứng dụng của đối tác và nhập mã ở bước thanh toán.", "Kiểm tra ưu đãi đã được trừ trước khi xác nhận."],
  offline: ["Đến điểm áp dụng, nhấn Sử dụng ngay để mở mã QR.", "Đưa mã QR hoặc mã voucher cho nhân viên quét trước khi thanh toán.", "Kiểm tra ưu đãi đã được trừ trên hóa đơn."],
}
