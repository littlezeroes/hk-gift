"use client";
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame";
import { illustrationVisualUrl, serviceVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual";

const ASSET="/ui-templates/sumeria/home";
export type Reminder = { art: string; title: string; sub: string; cta: string; src?: string }
export const REMINDERS: Reminder[] = [
  { art: "otp", title: "Kích hoạt Smart OTP", sub: "Để xác thực giao dịch", cta: "Bật ngay" },
  { art: "bank", title: "Liên kết ngân hàng", sub: "Nạp, rút tiền thuận tiện hơn", cta: "Liên kết" },
  { art: "bill", title: "Hóa đơn điện đến hạn", sub: "EVN Hà Nội · 15/11", cta: "Trả" },
  { art: "data", title: "Sắp hết data", sub: "Còn 500MB trong tháng", cta: "Nạp" },
  { art: "loan", title: "Khoản vay đến hạn", sub: "Kỳ thanh toán 20/11", cta: "Trả" },
  { art: "later", title: "Dư nợ trả sau", sub: "Thanh toán trước 25/11", cta: "Xem" },
  { art: "earn", title: "Lãi về hôm nay", sub: "Sinh lời đã cộng tiền lãi", cta: "Xem" },
  { art: "insure", title: "Bảo hiểm sắp hết hạn", sub: "Còn 7 ngày", cta: "Gia hạn" },
  { art: "offer", title: "Ưu đãi sắp hết hạn", sub: "Còn 2 ngày để dùng", cta: "Dùng" },
  { art: "water", title: "Hóa đơn nước đến hạn", sub: "Nước sạch Hà Nội · 28/11", cta: "Trả" },
]
/* Ảnh 3D của một reminder (dùng chung cho thẻ xếp chồng và slider gợi ý Tiện ích). */
export function reminderArt(reminder: Reminder) {
  const aliases: Record<string, string> = { bank: "bank", bill: "bill", data: "data", loan: "loan", later: "loan", earn: "saving-service", insure: "insurance", offer: "deals", water: "water" }
  const sharedSrc = reminder.art === "otp" ? illustrationVisualUrl("otp-setup") : aliases[reminder.art] ? serviceVisualUrl(aliases[reminder.art]) : undefined
  return reminder.src ?? sharedSrc
}
export function ReminderCard({ reminder }: { reminder: Reminder }) {
  const src = reminderArt(reminder)
  return <div className="vh-reminder">
    {src ? <ImageFrame className="vh-rem-3d" src={src} alt="" style={{ background: "transparent", borderRadius: 0 }} /> : <ImageFrame className="vh-rem-3d" src={`${ASSET}/icons/clear/${reminder.art}@3x.png`} alt="" style={{ background: "transparent", borderRadius: 0 }} />}
    <span><strong>{reminder.title}</strong><small>{reminder.sub}</small></span>
    <b>{reminder.cta}</b>
  </div>
}

