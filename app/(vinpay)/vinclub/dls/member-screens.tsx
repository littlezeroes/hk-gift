"use client"

import { useState } from "react"
import { Award, Bell, Check, ChevronRight, Coins, Crown, Headphones, HelpCircle, Mail, Phone, QrCode, Send, Ticket, UserRound, Users } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemList, ItemListItem } from "@vinpay/components/ui/item-list"
import { ImageFrame } from "@vinpay/components/ui/image-frame"
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { PaymentTab as Tab } from "@vsp/design-system/components/composite/tab/tab"
import { TextField } from "@vinpay/components/ui/text-field"
import { TextArea } from "@vinpay/components/ui/text-area"
import type { ScreenProps } from "./types"

const vouchers = [
  { id: "cinema", title: "Giảm 50% giá combo vé xem phim", brand: "Trang sức PNJ", image: "flash-voucher.png" },
  { id: "giovanni", title: "Đặc quyền phong cách Giovanni", brand: "Giovanni", image: "banner.png" },
  { id: "vinpearl", title: "Khám phá ưu đãi Vinpearl", brand: "Vinpearl", image: "brand-vinpearl.png" },
]

export function MemberScreens({ screen, item, go }: ScreenProps) {
  const [tab, setTab] = useState("available")
  const [read, setRead] = useState(false)
  const [sent, setSent] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const visibleVouchers = screen === "offers" && item ? vouchers.filter(v => v.id === item || (item === "pnj" && v.id === "cinema")) : vouchers

  if (screen === "account") return <>
    <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]">
      <Section variant="card" className="flex flex-row items-center gap-[var(--vp-space-item-gap)]"><UserRound size={40} strokeWidth={1.5} /><div><h1 className="typo-title-m">Trần Thanh Lịch</h1><p className="typo-body-s text-foreground-secondary">Thành viên Gold</p></div><Badge className="ml-auto"><Crown size={16} /></Badge></Section>
      <p className="typo-body-xs text-foreground-secondary">Bản trải nghiệm · thông tin và giao dịch minh họa.</p>
    </Section>
    <Section variant="page" title="Quyền lợi của bạn"><ItemList>
      {[{ label: "Mã thành viên", icon: QrCode, to: "qr" }, { label: "Voucher của tôi", icon: Ticket, to: "vouchers" }, { label: "VPoint", icon: Coins, to: "points" }, { label: "Vé sự kiện của tôi", icon: Ticket, to: "my-events" }, { label: "Hạng thành viên", icon: Crown, to: "rank" }, { label: "Giới thiệu bạn bè", icon: Users, to: "referral" }, { label: "Danh hiệu", icon: Award, to: "medals" }].map(({ label, icon: Icon, to }) => <ItemListItem key={to} label={label} prefix={<Icon size={22} />} showChevron onPress={() => go(to)} />)}
    </ItemList></Section>
    <Section variant="page" title="Luôn sẵn sàng hỗ trợ"><ItemListItem label="Trung tâm hỗ trợ" prefix={<Headphones size={24} />} showChevron onPress={() => go("support")} /></Section>
  </>

  if (screen === "qr") return <>
    <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]" data-source-node="24394:78966">
      <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]"><div><h1 className="typo-title-l">Trần Thanh Lịch</h1><p className="typo-body-s text-foreground-secondary">Mã định danh thành viên VinClub</p></div><Badge><Crown size={14} className="mr-[var(--vp-space-inline-xs)]" />GOLD</Badge></div>
      <Section variant="card" className="flex flex-col items-center gap-[var(--vp-space-section-gap)] bg-secondary">
        {/* Source membership code is a design fixture, not a live identity. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/vinclub/dls/member-barcode.png" alt="Mã vạch thành viên minh họa" className="h-[65px] w-full rounded-8 bg-code-background p-[var(--vp-space-detail-stack)] object-fill" />
        <div className="relative size-[228px] overflow-hidden rounded-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/vinclub/dls/member-qr.png" alt="Mã QR thành viên minh họa từ bản thiết kế" className="absolute -left-[16.23%] -top-[16.23%] size-[132.26%] max-w-none" />
        </div>
        <p className="w-full typo-body-m">Đưa mã này cho nhân viên tại quầy.</p>
        <p className="typo-body-xs text-foreground-secondary">Mã trong bản trải nghiệm không dùng để xác thực hoặc giao dịch.</p>
      </Section>
    </Section>
  </>

  if (screen === "rank") return <>
    <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]"><Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-lg)]"><Crown size={40} strokeWidth={1.5} /><span className="typo-caption-m text-foreground-secondary">HẠNG THÀNH VIÊN</span><h1 className="typo-heading-m">Gold</h1><p className="typo-body-m text-foreground-secondary">Hạng tiếp theo: Platinum</p><Button variant="secondary" onClick={() => go("qr")}>Xem mã thành viên<QrCode size={20} /></Button></Section></Section>
    <Section variant="page" title="Khám phá quyền lợi" contentClassName="gap-[var(--vp-space-inline-lg)]"><ItemListItem label="Ưu đãi thành viên" sublabel="Khám phá đặc quyền trong hệ sinh thái" prefix={<Ticket size={24} />} showChevron onPress={() => go("offers")} /><ItemListItem label="Danh hiệu VinClub" prefix={<Award size={24} />} showChevron onPress={() => go("medals")} /><p className="typo-body-s text-foreground-secondary">Điều kiện xét hạng và quyền lợi chi tiết được xác nhận theo hồ sơ thành viên trong ứng dụng chính thức.</p></Section>
  </>

  if (screen === "points") return <>
    <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]"><Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Coins size={32} strokeWidth={1.5} /><p className="typo-body-s text-foreground-secondary">VPoint khả dụng</p><h1 className="typo-heading-l">300 <span className="typo-title-s">VPoint</span></h1><p className="typo-body-xs text-foreground-secondary">Số dư minh họa theo bản thiết kế.</p><Button variant="primary" onClick={() => go("offers")}>Khám phá ưu đãi</Button></Section></Section>
    <Section variant="page" title="Sử dụng VPoint"><ItemListItem label="Voucher dành cho bạn" prefix={<Ticket size={24} />} showChevron onPress={() => go("vouchers")} /><ItemListItem label="Khám phá sự kiện" prefix={<Ticket size={24} />} showChevron onPress={() => go("events")} /></Section>
  </>

  if (["offers", "vouchers"].includes(screen)) return <>
    {screen === "vouchers" && <Tab tabs={[{ label: "Khả dụng (3)", value: "available" }, { label: "Đã sử dụng", value: "used" }, { label: "Hết hạn", value: "expired" }]} activeTab={tab} onTabChange={setTab} />}
    <Section variant="page" title={screen === "offers" ? "Ưu đãi dành cho bạn" : "Voucher của bạn"} contentClassName="gap-[var(--vp-space-item-gap)]">
      {screen === "offers" || tab === "available" ? visibleVouchers.map(voucher => <Section key={voucher.id} variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><ImageFrame src={`/vinclub/dls/${voucher.image}`} alt={voucher.title} ratio="2:1" radius="14" className={voucher.id === "vinpearl" ? "[&_img]:object-contain" : ""} /><p className="typo-caption-m text-foreground-secondary">{voucher.brand}</p><h2 className="typo-title-m">{voucher.title}</h2><Button variant="secondary" onClick={() => go("offer-detail", { item: voucher.id })}>Xem chi tiết<ChevronRight size={18} /></Button></Section>) : <Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Ticket size={32} strokeWidth={1.5} /><h2 className="typo-title-m">Chưa có voucher {tab === "used" ? "đã sử dụng" : "hết hạn"}</h2><p className="typo-body-s text-foreground-secondary">Các voucher của bạn sẽ xuất hiện tại đây.</p><Button variant="secondary" onClick={() => setTab("available")}>Xem voucher khả dụng</Button></Section>}
      {screen === "offers" && visibleVouchers.length === 0 && <Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Ticket size={32} /><h2 className="typo-title-m">Chưa có ưu đãi phù hợp</h2><p className="typo-body-s text-foreground-secondary">Khám phá thêm các ưu đãi khác dành cho thành viên VinClub.</p><Button variant="secondary" onClick={() => go("offers")}>Xem tất cả ưu đãi</Button></Section>}
    </Section>
  </>

  if (screen === "offer-detail") {
    const voucher = vouchers.find(v => v.id === item) ?? vouchers[0]
    return <>
      <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]"><ImageFrame src={`/vinclub/dls/${voucher.image}`} alt={voucher.title} ratio="2:1" radius="28" className={voucher.id === "vinpearl" ? "[&_img]:object-contain" : ""} /><Badge className="self-start">Đặc quyền thành viên</Badge><h1 className="typo-title-l">{voucher.title}</h1><p className="typo-body-m text-foreground-secondary">{voucher.brand}</p></Section>
      <Section variant="page" title="Thông tin ưu đãi" contentClassName="gap-[var(--vp-space-item-gap)]"><p className="typo-body-m">{voucher.id === "cinema" ? "Đặc quyền Member Day: mở khóa quyền mua voucher chỉ với 4 VPoint. Điều kiện áp dụng được xác nhận trước khi sử dụng." : "Khám phá thông tin và điều kiện áp dụng ưu đãi từ đối tác VinClub."}</p><p className="typo-body-s text-foreground-secondary">Đây là bản trải nghiệm. Chưa kết nối phát hành hoặc sử dụng voucher thật.</p><Button variant="primary" onClick={() => go("vouchers")}>Xem voucher của tôi</Button></Section>
    </>
  }

  if (screen === "notifications") return <Section variant="page" title="Thông báo" contentClassName="gap-[var(--vp-space-item-gap)]"><Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Bell size={28} strokeWidth={1.5} /><h2 className="typo-title-m">Chào mừng bạn đến với VinClub</h2><p className="typo-body-m text-foreground-secondary">Khám phá quyền lợi, thương hiệu và sự kiện dành cho thành viên.</p><Button variant="secondary" onClick={() => setRead(true)} disabled={read}>{read ? <><Check size={18} />Đã đọc</> : "Đánh dấu đã đọc"}</Button></Section></Section>

  if (screen === "support") return <Section variant="page" title="VinClub luôn bên bạn" contentClassName="gap-[var(--vp-space-item-gap)]" data-source-node="24394:79012"><Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Headphones size={40} strokeWidth={1.5} /><p className="typo-body-m text-foreground-secondary">Chọn cách liên hệ phù hợp để được hỗ trợ.</p><a href="tel:1900232389" className="flex min-h-[48px] items-start gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)] typo-title-s"><Phone size={24} /><span>1900 2323 89<span className="block typo-body-s text-foreground-secondary">Nhánh 2</span></span></a><a href="mailto:support@vinclub.vn" className="flex min-h-[48px] items-center gap-[var(--vp-space-inline-lg)] break-all typo-title-xs"><Mail size={24} className="shrink-0" />support@vinclub.vn</a></Section><ItemListItem label="Gửi yêu cầu hỗ trợ" prefix={<Send size={24} />} showChevron onPress={() => go("support-request")} /><ItemListItem label="Câu hỏi thường gặp" prefix={<HelpCircle size={24} />} showChevron onPress={() => go("faq")} /></Section>

  if (screen === "faq") return <Section variant="page" title="Câu hỏi thường gặp" contentClassName="gap-[var(--vp-space-item-gap)]">{[{ q: "Tôi tìm mã thành viên ở đâu?", a: "Chọn Mã QR tại Trang chủ để xem mã định danh thành viên." }, { q: "Tôi xem voucher ở đâu?", a: "Chọn Voucher trên thanh điều hướng hoặc mục Voucher của tôi trong Tài khoản." }, { q: "Tôi cần hỗ trợ về vé sự kiện?", a: "Mở Vé sự kiện của tôi trong Tài khoản hoặc liên hệ hotline 1900 2323 89 (nhánh 2)." }].map(({ q, a }) => <details key={q} className="rounded-28 bg-secondary p-[var(--vp-space-card-padding)]"><summary className="cursor-pointer typo-title-s">{q}</summary><p className="pt-[var(--vp-space-stack-md)] typo-body-m text-foreground-secondary">{a}</p></details>)}</Section>

  if (screen === "support-request") return <Section variant="page" title={sent ? "Đã lưu yêu cầu" : "Bạn cần hỗ trợ điều gì?"} contentClassName="gap-[var(--vp-space-item-gap)]">{sent ? <Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-lg)]"><Check size={40} /><p role="status" className="typo-body-m">Yêu cầu đã lưu trên thiết bị này, chưa gửi tới VinClub. Để nhận hỗ trợ, vui lòng gửi email tới support@vinclub.vn.</p><Button variant="secondary" onClick={() => go("support")}>Thông tin liên hệ</Button></Section> : <form className="flex flex-col gap-[var(--vp-space-stack-lg)]" onSubmit={event => { event.preventDefault(); if (!name.trim() || !email.trim() || message.trim().length < 10) { setError("Vui lòng nhập họ tên, email và nội dung ít nhất 10 ký tự."); return } try { localStorage.setItem("vinclub-dls-support", JSON.stringify({ name, email, message })) } catch { setError("Không thể lưu yêu cầu trên trình duyệt này. Vui lòng liên hệ qua email."); return } setSent(true); setError("") }}><TextField label="Họ và tên" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} /><TextField label="Email" autoComplete="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} /><TextArea aria-label="Nội dung cần hỗ trợ" label="Nội dung cần hỗ trợ" required value={message} onChange={setMessage} /><p className="typo-body-xs text-foreground-secondary">Yêu cầu chỉ lưu trên thiết bị trong bản trải nghiệm.</p>{error && <p role="alert" className="typo-body-s text-foreground-danger">{error}</p>}<Button variant="primary" type="submit">Lưu yêu cầu</Button></form>}</Section>
  return null
}
